// topics/neoplasias-pancreas-biliar/content.js - cáncer de páncreas, quistes del páncreas, colangiocarcinoma, vesícula y ámpula.
//
// FUENTES (base 1): 1 ESMO adaptada para Asia, páncreas 2025 · 2 ESMO metastásico 2025 · 3 Japón, páncreas 2022 · 4 REDISCOVER 2024
//   5 BSG colangiocarcinoma 2023 · 6 ESMO adaptada para Asia, vía biliar 2024 · 7 ESMO vía biliar 2025 · 8 SEOM vía biliar 2025
//   9 Brasil, vesícula incidental 2020 · 10 Urgencias con stent biliar 2020 · 11 Europea de quistes 2018 · 12 Hong Kong, quistes 2025
//   13 Comentario de las guías de Kioto 2025 · 14 Italia, obstrucción distal 2024 · 15 Asia-Pacífico, obstrucción hiliar 2024
//   16 Insuficiencia exocrina 2025 · 17 CAPS, riesgo familiar 2020 · 18 END-PAC 2018 · 19 Lesiones ampulares 2023
//   20 Polonia, quistes 2025 · 21 AHA/ACC embolia pulmonar 2026 (ya leída para «Tromboembolia venosa»)
//   La NCCN de páncreas del repo NO se usó: su cláusula excluye este uso.
//
// DISCREPANCIAS ENTRE FUENTES, y qué se eligió:
//   Metástasis, primera línea: [2] pone FOLFIRINOX y NALIRIFOX por delante de gemcitabina con nab-paclitaxel; [1] los pone a la par. Se dicen las tres opciones.
//   Drenar antes de operar: [1] pide bilirrubina mayor de 250 µmol/L con colangitis o espera de más de 2 semanas; [14] basta colangitis, ictericia grave, neoadyuvancia o retraso;
//     [5] agrega prurito intratable. Se sigue a [14] y [5], con la cifra de [1] como referencia de ictericia grave.
//   IPMN que crece: [11] 5 mm o más al año; [13] 2.5 mm o más al año; [12] 5 mm en 2 años. Quiste grande: [11] 40 mm; [12] 30 mm. La calculadora avisa con el corte menor.
//   IPMN estable: [11] vigilar mientras pueda operarse; [13] se puede parar a los 5 años si es pequeño y no cambia. Se dicen las dos.
//   PET en colangiocarcinoma: [5] lo recomienda para ganglios y metástasis; [6] y [8] solo si hay duda. Se dice «si hay duda».
//   Trasplante en el perihiliar: [5] indicación establecida en casos escogidos; [6] no es estándar. Se dice «casos muy escogidos, en centros con programa».
//   Sitios de los trócares en vesícula: [6] se puede considerar si se rompió; [9] no mejora la supervivencia. No de rutina.
//
// HUECOS: [13] es un comentario: la guía de Kioto original no está abierta. Las guías no describen los síntomas del cáncer de páncreas: van sin cita.
//   Resecabilidad: se usa la categoría que da la TAC; los cortes en grados de contacto vienen de una guía que no se puede usar.
// NO SE DUPLICA: neuroendocrinos («Neoplasias del esófago, estómago y colon-recto» y «Neoplasia endocrina múltiple»), colangitis esclerosante, Mirizzi y pólipo de vesícula
//   («Colestasis y vía biliar»), pancreatitis autoinmune, enzimas y diabetes pancreatogénica («Pancreatitis»), colangitis por cálculo («Abdomen agudo»).

export const meta = { id: 'neoplasias-pancreas-biliar', titulo: 'Neoplasias del páncreas y vía biliar', accent: '#5b5a2c' };

export const definicionText = `<p style="margin:0 0 14px;">Son los cánceres del páncreas, de los conductos biliares, de la vesícula y del ámpula. Comparten el sitio y la forma de presentarse: <strong>tapan la salida de la bilis</strong>.</p>
<p style="margin:0 0 14px;">El más común del páncreas es el <strong>adenocarcinoma ductal</strong>. Cerca de la mitad de los pacientes ya tiene metástasis al diagnóstico, y solo 1 de cada 10 vive a los 5 años.</p>
<p style="margin:0 0 14px;">El cáncer de los conductos se llama <strong>colangiocarcinoma</strong>. Según el sitio es intrahepático, perihiliar o distal, y cada uno se opera distinto. También hay <strong>quistes del páncreas</strong>: la mayoría nunca será cáncer, pero algunos sí.</p>
<p style="margin:0;">Tres errores frecuentes: poner un stent antes de la TAC, operar o dar quimioterapia sin un equipo que revise el caso, y olvidar el dolor, las enzimas y la trombosis.</p>`;
export const definicionCite = [1, 5, 12];

export const bibliografia = [
  'Tai D, Conroy T, Lee JJX, Chee CE, Hao CY, Wijaya I, et al. Pan-Asian adapted ESMO Clinical Practice Guidelines for the diagnosis, treatment and follow-up of patients with pancreatic cancer. ESMO Open. 2025;10:105826. doi:10.1016/j.esmoop.2025.105826',
  'Conroy T, Ducreux M. ESMO Clinical Practice Guideline Express Update on the management of metastatic pancreatic cancer. ESMO Open. 2025;10:104528. doi:10.1016/j.esmoop.2025.104528',
  'Okusaka T, Nakamura M, Yoshida M, Kitano M, Ito Y, Mizuno N, et al. Clinical Practice Guidelines for Pancreatic Cancer 2022 from the Japan Pancreas Society: a synopsis. Int J Clin Oncol. 2023;28:493-511. doi:10.1007/s10147-023-02317-x',
  'Boggi U, Kauffmann E, Napoli N, Barreto SG, Besselink MG, Fusai GK, et al. REDISCOVER International Guidelines on the Perioperative Care of Surgical Patients With Borderline-resectable and Locally Advanced Pancreatic Cancer. Ann Surg. 2024;280:56-65. doi:10.1097/SLA.0000000000006248',
  'Rushbrook SM, Kendall TJ, Zen Y, Albazaz R, Manoharan P, Pereira SP, et al. British Society of Gastroenterology guidelines for the diagnosis and management of cholangiocarcinoma. Gut. 2023;73:16-46. doi:10.1136/gutjnl-2023-330029',
  'Chen LT, Vogel A, Hsu C, Chen MH, Fang W, Pangarsa EA, et al. Pan-Asian adapted ESMO Clinical Practice Guidelines for the diagnosis, treatment and follow-up of patients with biliary tract cancer. ESMO Open. 2024;9:103647. doi:10.1016/j.esmoop.2024.103647',
  'Vogel A, Ducreux M. ESMO Clinical Practice Guideline interim update on the management of biliary tract cancer. ESMO Open. 2025;10:104003. doi:10.1016/j.esmoop.2024.104003',
  'Macarulla T, Adeva J, Cano Osuna MT, Ruiz Casado A, Jiménez Gordo AM, Lamarca A, et al. SEOM-GEMCAD-TTD clinical guidelines for biliary tract cancer (2025). Clin Transl Oncol. 2025;27:3293-3306. doi:10.1007/s12094-025-03916-y',
  'Coimbra FJF, Torres OJM, Alikhanov R, Agarwal A, Pessaux P, Fernandes ESM, et al. Brazilian consensus on incidental gallbladder carcinoma. Arq Bras Cir Dig. 2020;33:e1496. doi:10.1590/0102-672020190001e1496',
  'Iyer RV, Acquisto SG, Bridgewater JA, Choti MA, Hong TS, Kis B, et al. Guidelines for Management of Urgent Symptoms in Patients with Cholangiocarcinoma and Biliary Stents or Catheters using the Modified RAND/UCLA Delphi Process. Cancers (Basel). 2020;12:2375. doi:10.3390/cancers12092375',
  'European Study Group on Cystic Tumours of the Pancreas. European evidence-based guidelines on pancreatic cystic neoplasms. Gut. 2018;67:789-804. doi:10.1136/gutjnl-2018-316027',
  'Chatterjee A, Garg R, Chahal P. A practical approach for the diagnosis and management of pancreatic cystic lesions-the Hong Kong consensus recommendations. Hepatobiliary Surg Nutr. 2025;14:337-341. doi:10.21037/hbsn-2025-69',
  'Sperti C, Belluzzi A. International evidence-based Kyoto guidelines for the management of intraductal papillary mucinous neoplasm of the pancreas: what is the breaking news? Hepatobiliary Surg Nutr. 2025;14:155-158. doi:10.21037/hbsn-2024-662',
  'Marzioni M, Crinò SF, Lisotti A, Fuccio L, Vanella G, Amato A, et al. Biliary drainage in patients with malignant distal biliary obstruction: results of an Italian consensus conference. Surg Endosc. 2024;38:6207-6226. doi:10.1007/s00464-024-11245-4',
  'Angsuwatcharakon P, Kulpatcharapong S, Chuncharunee A, Khor C, Devereaux B, Moon JH, et al. The updated Asia-Pacific consensus statement on the role of endoscopic management in malignant hilar biliary obstruction. Endosc Int Open. 2024;12:E1065-E1074. doi:10.1055/a-2366-7302',
  'Dominguez-Muñoz JE, Vujasinovic M, de la Iglesia D, Cahen D, Capurso G, Gubergrits N, et al. European guidelines for the diagnosis and treatment of pancreatic exocrine insufficiency: UEG, EPC, EDS, ESPEN, ESPGHAN, ESDO, and ESPCG evidence-based recommendations. United European Gastroenterol J. 2025;13:125-172. doi:10.1002/ueg2.12674',
  'Goggins M, Overbeek KA, Brand R, Syngal S, Del Chiaro M, Bartsch DK, et al. Management of patients with increased risk for familial pancreatic cancer: updated recommendations from the International Cancer of the Pancreas Screening (CAPS) Consortium. Gut. 2020;69:7-17. doi:10.1136/gutjnl-2019-319352',
  'Sharma A, Kandlakunta H, Nagpal SJS, Feng Z, Hoos W, Petersen GM, et al. Model to Determine Risk of Pancreatic Cancer in Patients With New-Onset Diabetes. Gastroenterology. 2018;155:730-739.e3. doi:10.1053/j.gastro.2018.05.023',
  'Maselli R, de Sire R, Fugazza A, Spadaccini M, Colombo M, Capogreco A, et al. Updates on the Management of Ampullary Neoplastic Lesions. Diagnostics (Basel). 2023;13:3138. doi:10.3390/diagnostics13193138',
  'Durko Ł, Lipiński M, Adrych K, Daniluk J, Dąbrowski A, Durczyński A, et al. Diagnostic and therapeutic guidelines for pancreatic cystic tumors: recommendations of Polish Pancreatic Club experts. Prz Gastroenterol. 2025;20:223-240. doi:10.5114/pg.2025.154686',
  'Creager MA, Barnes GD, Giri J, Mukherjee D, Jones WS, Burnett AE, et al. 2026 AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN Guideline for the Evaluation and Management of Acute Pulmonary Embolism in Adults: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2026;153. doi:10.1161/CIR.0000000000001415.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Con ictericia',
      tituloB: 'Sin ictericia',
      compensada: '<strong>Ojos amarillos, orina oscura, heces pálidas y comezón</strong>, muchas veces sin dolor. A veces se palpa la vesícula grande. Sugiere cabeza del páncreas, conducto biliar o ámpula. Primero la TAC; el stent, después.',
      descompensada: '<strong>Dolor en la boca del estómago que va a la espalda, pérdida de peso</strong>, diabetes nueva, heces con grasa, trombosis sin causa o una pancreatitis que no se explica. Sugiere cuerpo o cola del páncreas, o un tumor dentro del hígado.'
    },
    laboratorio: [
      { prueba: 'Bilirrubinas, fosfatasa alcalina y GGT', utilidad: 'Muestran que la bilis no sale. La cifra decide si se puede dar quimioterapia.' },
      { prueba: 'CA 19-9', utilidad: 'No diagnostica. Sirve para medir la carga del tumor y la respuesta. La ictericia lo sube aunque no haya cáncer: conviene repetirlo ya drenado.' },
      { prueba: 'IgG4', utilidad: 'Si la imagen puede ser pancreatitis autoinmune o colangitis por IgG4: se parecen al cáncer y se tratan con esteroide.' },
      { prueba: 'Tiempo de protrombina', utilidad: 'La falta de bilis impide absorber vitamina K. Medirlo antes de una biopsia o un stent.' },
      { prueba: 'Glucosa o HbA1c', utilidad: 'La diabetes nueva puede ser el primer dato.' },
      { prueba: 'BRCA1 y BRCA2 en sangre', utilidad: 'En todo adenocarcinoma del páncreas: cambia el tratamiento y avisa a la familia.' }
    ],
    no_invasivos: [
      { metodo: 'Ultrasonido de abdomen', interpretacion: 'Primer paso si hay ictericia: ve conductos dilatados y cálculos. No descarta un tumor del páncreas.', cutoff: 'Si es dudoso o negativo: TAC' },
      { metodo: 'Ultrasonido endoscópico con aguja', interpretacion: 'El más sensible para masas pequeñas. Toma la biopsia del páncreas y del líquido de un quiste.', cutoff: 'ACE en el líquido de 192 ng/mL o más: quiste mucinoso' },
      { metodo: 'CPRE', interpretacion: 'Sirve para tomar células y drenar. No es el primer estudio: puede causar pancreatitis y estropea la imagen.', cutoff: 'Siempre después de la TAC' }
    ],
    imagen: [
      { modalidad: 'TAC de tórax, abdomen y pelvis en varias fases', hallazgos: 'El estudio central. Muestra el tumor, los vasos y las metástasis. Debe tener menos de 4 semanas al empezar el tratamiento.' },
      { modalidad: 'Resonancia con colangiografía', hallazgos: 'La mejor para quistes y para el tumor perihiliar o dentro del hígado. Antes de operar un páncreas, busca metástasis pequeñas en el hígado.' },
      { modalidad: 'PET-TC', hallazgos: 'No sirve para diagnosticar el tumor primario. Ayuda si hay duda de metástasis.' },
      { modalidad: 'Laparoscopia', hallazgos: 'En casos escogidos, para buscar metástasis del peritoneo que la TAC no ve.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Cuatro preguntas, en este orden. <strong>¿Hay infección o ictericia grave?</strong> Eso se resuelve primero. <strong>¿Dónde está el tumor?</strong> Páncreas, conducto, vesícula o ámpula. <strong>¿Se puede quitar completo?</strong> Lo decide un equipo con experiencia. <strong>¿Cómo está el paciente?</strong> Quien pasa más de medio día en cama no tolera la quimioterapia intensa.',
    escalas: [
      { nombre: 'END-PAC: diabetes nueva y cáncer de páncreas (calculadora disponible)', componentes: 'Cambio de peso · cambio de glucosa · edad', formula: 'Se suman las tres partes. Desde los 50 años.', interpretacion: '3 o más: estudiar el páncreas. 0 o menos: riesgo muy bajo.' },
      { nombre: 'Cáncer de páncreas: ¿se puede operar? (calculadora disponible)', componentes: 'Informe de la TAC · CA 19-9 · ganglios · estado general', formula: 'Anatomía, biología y condición del paciente.', interpretacion: 'Un dato biológico o un mal estado lo vuelve «en el límite» aunque la TAC sea favorable.' },
      { nombre: 'Páncreas con metástasis: primera línea (calculadora disponible)', componentes: 'ECOG · Karnofsky · bilirrubina · BRCA', formula: 'El estado general y la bilirrubina mandan.', interpretacion: 'ECOG 3 o 4: tratar los síntomas.' },
      { nombre: 'Ictericia por tumor: ¿drenar ya? (calculadora disponible)', componentes: 'Sitio · colangitis · plan · espera · bilirrubina', formula: '250 µmol/L equivale a 14.6 mg/dL.', interpretacion: 'Si se opera pronto y sin infección: no drenar de rutina.' },
      { nombre: 'Stent biliar con fiebre o ictericia (calculadora disponible)', componentes: 'Bilirrubina · fiebre · leucocitos · dilatación', formula: 'Bilirrubina alta: revisar el stent.', interpretacion: 'Fiebre: antibiótico en el hospital.' },
      { nombre: 'IPMN: ¿operar o vigilar? (calculadora disponible)', componentes: 'Conducto · nódulo · tamaño · crecimiento · síntomas', formula: 'Conducto de 10 mm o más, nódulo de 5 mm o más, ictericia, masa o citología positiva.', interpretacion: 'Uno solo de estos: cirugía si está apto.' },
      { nombre: 'Quiste del páncreas según su tipo (calculadora disponible)', componentes: 'Tipo · tamaño · síntomas · nódulo', formula: 'Mucinoso: 40 mm.', interpretacion: 'El seroso casi nunca se opera. El sólido pseudopapilar, siempre.' },
      { nombre: 'Bismuth-Corlette: tumor perihiliar (calculadora disponible)', componentes: 'Conducto común · unión · derecho · izquierdo', formula: 'Tipos I, II, IIIa, IIIb y IV.', interpretacion: 'Dice qué lado del hígado se podría conservar.' },
      { nombre: 'Cáncer de vesícula en la pieza (calculadora disponible)', componentes: 'Profundidad · margen del cístico · metástasis', formula: 'T1a: mucosa. T1b: músculo.', interpretacion: 'T1b o más: volver a operar.' },
      { nombre: 'Vía biliar avanzada: qué línea sigue (calculadora disponible)', componentes: 'Línea · estado general · alteraciones del tumor', formula: 'Primero quimioterapia con inmunoterapia.', interpretacion: 'Después, según la alteración que se encuentre.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Sospecha de cáncer de páncreas',
      color: '#8c3a34',
      definicion: 'El adenocarcinoma ductal es de 85 a 90 % de los tumores del páncreas. La mayoría está en la cabeza.',
      fisiopatologia: 'El tumor de la cabeza comprime el conducto biliar y avisa con ictericia. El de cuerpo o cola crece callado y duele cuando ya llegó a los nervios.',
      epidemiologia: 'Cerca de la mitad tiene metástasis al diagnóstico. La supervivencia a 5 años es de alrededor de 10 %.',
      factores_riesgo: ['Tabaco: el principal que se puede evitar', 'Diabetes, obesidad y alcohol en exceso', 'Pancreatitis crónica', 'Familiares con cáncer de páncreas o variantes heredadas'],
      clinica: 'Ictericia sin dolor, pérdida de peso, dolor que va a la espalda, diabetes nueva, esteatorrea. Una pancreatitis aguda sin causa clara en un mayor obliga a buscar un tumor.',
      criterios_dx: 'TAC en varias fases con conducto y vasos bien vistos. Si no aclara, resonancia o ultrasonido endoscópico. La biopsia es obligada antes de la quimioterapia; no hace falta antes de operar si la imagen es típica.',
      laboratorio: 'Bilirrubinas y CA 19-9 de base. BRCA1 y BRCA2 en sangre si es adenocarcinoma. KRAS en el tumor si no se puede operar.',
      imagen: 'La TAC va antes del stent. El metal y la inflamación estorban para ver los vasos.',
      dx_diferencial: 'Pancreatitis autoinmune, pancreatitis crónica con masa, colangiocarcinoma distal, tumor del ámpula, neuroendocrino, linfoma. Pedir IgG4 si la glándula se ve «en salchicha».',
      tx_medico: 'Presentar el caso en un centro con experiencia. Desde el primer día: dolor, nutrición y enzimas.',
      tx_farmacologico: 'No aplica',
      criterios_uci: 'Fiebre con ictericia: colangitis. No esperar la biopsia para drenar.',
      criterios_tips: 'Un CA 19-9 normal no descarta cáncer. Uno alto con ictericia no lo confirma.',
      algoritmo: ['Ictericia sin dolor o dolor con pérdida de peso.', 'TAC en varias fases de tórax, abdomen y pelvis.', 'Si no aclara: resonancia o ultrasonido endoscópico.', '¿Metástasis? Biopsia de lo más accesible.', 'Sin metástasis: decidir en equipo si se opera.']
    },
    {
      nombre: 'Diabetes nueva como pista de cáncer de páncreas',
      color: '#8c3a34',
      definicion: 'Diabetes que aparece, o se descontrola, meses antes de que el tumor dé la cara.',
      fisiopatologia: 'En la diabetes tipo 2 la glucosa sube despacio, durante años, y el paciente suele ganar peso. En la del cáncer la glucosa sube rápido mientras el paciente adelgaza.',
      epidemiologia: 'Después de los 50 años, cerca de 1 % de las diabetes nuevas esconde un cáncer de páncreas dentro de los siguientes 3 años.',
      clinica: 'Mayor de 50 años que pierde peso sin buscarlo mientras la glucosa se dispara.',
      criterios_dx: 'El puntaje END-PAC suma cambio de peso, cambio de glucosa y edad. Con 3 o más, el riesgo sube a 3.6 %: estudiar el páncreas. Con 0 o menos es casi nulo.',
      laboratorio: 'Glucosa en ayunas o HbA1c actual y la de hace un año. Con la HbA1c se calcula la glucosa promedio: 28.7 por HbA1c, menos 46.7.',
      imagen: 'TAC del páncreas o ultrasonido endoscópico si el puntaje es alto.',
      dx_diferencial: 'Diabetes por corticoides, otra enfermedad que hace adelgazar, diabetes autoinmune del adulto, pancreatitis crónica.',
      tx_medico: 'Tratar la diabetes como corresponde y no perder de vista el peso en las siguientes consultas.',
      tx_farmacologico: 'No aplica',
      criterios_tips: 'De cada 100 puntajes altos, más de 95 no tienen cáncer de páncreas. Antes de pedir la TAC, descartar corticoides y otra causa evidente.'
    },
    {
      nombre: 'Riesgo familiar de cáncer de páncreas',
      color: '#8c3a34',
      definicion: 'Personas sanas con familia afectada o con una variante heredada. A ellas sí se les vigila; a la población general no.',
      fisiopatologia: 'Genes que reparan el ADN o frenan el crecimiento: BRCA2, ATM, PALB2, BRCA1, CDKN2A, STK11 y los del síndrome de Lynch.',
      epidemiologia: 'De 5 a 10 % de los pacientes sin familia afectada también tiene una variante. Con dos familiares de primer grado, el riesgo a lo largo de la vida ronda 8 %.',
      factores_riesgo: ['Tres o más familiares del mismo lado, al menos uno de primer grado', 'Dos familiares de primer grado entre sí, uno de ellos de primer grado del paciente', 'Peutz-Jeghers (STK11) o CDKN2A, aun sin familia afectada', 'BRCA2, PALB2, ATM, BRCA1 o Lynch con un familiar de primer grado afectado', 'Pancreatitis hereditaria'],
      criterios_dx: 'Edad de inicio. Solo por familia: 50 a 55 años, o 10 antes del familiar más joven. CDKN2A y Peutz-Jeghers: 40. BRCA2, ATM, PALB2, BRCA1 o Lynch: 45 a 50. Pancreatitis hereditaria: 40, o 20 años después del primer ataque.',
      laboratorio: 'Estudio genético en sangre con consejo previo. Glucosa en ayunas o HbA1c de forma periódica.',
      imagen: 'Resonancia con colangiografía o ultrasonido endoscópico cada 12 meses si todo está normal. A los 3 a 6 meses si hay un cambio que preocupa y no se opera.',
      tx_medico: 'Dejar de fumar. La vigilancia se hace en un centro con experiencia y solo si la persona aceptaría una cirugía.',
      tx_farmacologico: 'No aplica',
      criterios_uci: 'Diabetes nueva en alguien de alto riesgo: estudiar el páncreas de inmediato, a cualquier edad.',
      criterios_tips: 'Preguntar por cáncer de mama, ovario y melanoma en la familia: son los mismos genes.'
    },
    {
      nombre: 'Cáncer de páncreas que se puede operar',
      color: '#3d5a73',
      definicion: 'Sin metástasis y con los vasos libres o apenas tocados. Es la única forma con posibilidad de cura.',
      criterios_dx: 'Se mira la anatomía en la TAC, y también la biología y al paciente. CA 19-9 mayor de 500 U/mL, un ganglio positivo o un ECOG de 2 o más lo pasan a la categoría «en el límite».',
      laboratorio: 'CA 19-9 ya sin ictericia, bilirrubina, tiempo de protrombina, albúmina y glucosa.',
      imagen: 'TAC de menos de 4 semanas y resonancia del hígado antes de operar.',
      tx_medico: 'Ejercicio y nutrición antes de la cirugía. No drenar la bilis de rutina.',
      tx_farmacologico: 'Heparina alrededor de la cirugía. Después, 6 meses de quimioterapia: mFOLFIRINOX si está en buen estado, o S-1 donde se tenga. Alternativa: gemcitabina con capecitabina. En el que se puede operar, la quimioterapia previa no es de rutina.',
      tx_intervencionista: 'Cabeza: operación de Whipple. Cuerpo y cola: se quita ese lado con el bazo. Revisar 16 ganglios o más.',
      criterios_uci: 'Después de operar: fiebre, sangre por el drenaje o por la sonda. Puede ser una fuga o un sangrado de la arteria.',
      criterios_tips: 'La radioterapia después de la cirugía no se recomienda fuera de estudios.',
      criterios_trasplante: 'Revisiones periódicas con síntomas, peso, CA 19-9 y TAC. Vigilar diabetes e insuficiencia de enzimas.',
      pronostico: 'Aun operado, la recaída es frecuente. Por eso la quimioterapia posterior importa tanto como la cirugía.'
    },
    {
      nombre: 'Cáncer de páncreas en el límite o localmente avanzado',
      color: '#3d5a73',
      definicion: '<strong>En el límite</strong>: toca los vasos, o la biología o el paciente lo hacen arriesgado. <strong>Localmente avanzado</strong>: rodea las arterias o una vena que no se puede reparar. Ninguno tiene metástasis.',
      criterios_dx: 'Tres motivos para estar «en el límite»: A, anatomía; B, biología (CA 19-9 mayor de 500 o ganglio positivo); C, condición (ECOG de 2 o más). El caso se discute en equipo.',
      laboratorio: 'CA 19-9 al inicio y en cada revisión: su caída es la mejor señal.',
      imagen: 'TAC de control cada 2 a 3 meses. Después de la quimioterapia la TAC engaña: la cicatriz se ve igual que el tumor.',
      tx_medico: 'Biopsia antes de empezar. Si hay ictericia, stent metálico, porque pasarán meses antes de operar.',
      tx_farmacologico: 'Quimioterapia de inducción: FOLFIRINOX, mFOLFIRINOX o gemcitabina con nab-paclitaxel. En el localmente avanzado, hasta 6 meses.',
      tx_intervencionista: 'Se explora para operar si no creció, bajó el CA 19-9 y el paciente mejoró. Quitar arterias solo se considera en centros con mucha experiencia.',
      criterios_tips: 'Que la TAC no cambie no significa que no haya respuesta. Cuentan el CA 19-9 y el estado del paciente.',
      criterios_trasplante: 'El equipo revisa si ya se puede operar cada 2 a 3 meses.'
    },
    {
      nombre: 'Cáncer de páncreas con metástasis',
      color: '#5a4a7a',
      definicion: 'Lo más común: hígado, peritoneo y pulmón.',
      criterios_dx: 'Biopsia de una metástasis o del primario. KRAS en el tumor. Si KRAS es normal, buscar MSI, NTRK y otras fusiones. BRCA en sangre a todos.',
      laboratorio: 'La bilirrubina debe estar por debajo de 1.5 veces el límite normal para los esquemas intensos: drenar antes si hace falta. CA 19-9 en cada revisión.',
      imagen: 'TAC cada 8 a 12 semanas durante el tratamiento.',
      tx_medico: 'Paliativos desde el inicio, junto con la quimioterapia. Hablar pronto de lo que el paciente quiere.',
      tx_farmacologico: 'ECOG 0 o 1: FOLFIRINOX o NALIRIFOX; gemcitabina con nab-paclitaxel es la otra opción. ECOG 2: gemcitabina con nab-paclitaxel si el Karnofsky es de 70 o más; si no, gemcitabina sola. ECOG 3 o 4: solo síntomas. BRCA: esquema con platino y, si responde, olaparib de mantenimiento. Segunda línea: la que no se usó antes. MSI alta: pembrolizumab tras la primera línea.',
      criterios_uci: 'Fiebre durante la quimioterapia: pensar en neutropenia y en colangitis a la vez.',
      criterios_tips: 'FOLFIRINOX no se da con ictericia: el irinotecán se elimina por la bilis.',
      criterios_trasplante: 'Revisar clínica, CA 19-9 e imagen cada 8 a 12 semanas.',
      pronostico: 'Mediana de vida: 11.1 meses con FOLFIRINOX, 11.1 con NALIRIFOX y de 8.7 a 9.2 con gemcitabina y nab-paclitaxel.'
    },
    {
      nombre: 'Ictericia por un tumor: a quién drenar',
      color: '#a8562a',
      definicion: 'Obstrucción <strong>distal</strong> (páncreas, conducto bajo, ámpula) o <strong>hiliar</strong> (donde se juntan los conductos del hígado). Se drenan distinto.',
      fisiopatologia: 'La bilis detenida daña el hígado, impide absorber grasa y vitamina K, y se infecta con facilidad cuando se instrumenta.',
      clinica: 'Ictericia, coluria, acolia y prurito. La comezón puede ser lo que más sufre el paciente.',
      criterios_dx: 'Primero TAC, y resonancia con colangiografía si es alta. Drenar antes de operar solo si hay colangitis, ictericia grave (bilirrubina mayor de 250 µmol/L, unos 14.6 mg/dL), prurito intratable, quimioterapia previa o más de 2 semanas de espera.',
      laboratorio: 'Bilirrubinas, tiempo de protrombina, creatinina y biometría. Hemocultivos si hay fiebre.',
      imagen: 'No instrumentar un tumor hiliar sin el mapa de los conductos: lo que se contamina y no se drena, se infecta.',
      tx_medico: 'Vitamina K si el tiempo de protrombina está alargado. Para la comezón: el stent es lo que más ayuda.',
      tx_farmacologico: 'Antibiótico si hay colangitis. Prurito mientras se drena: colestiramina o rifampicina. El ácido ursodesoxicólico no evita que el stent se tape.',
      tx_intervencionista: 'Distal que no se operará: stent metálico cubierto por CPRE. Si la CPRE falla, drenaje guiado por ultrasonido endoscópico antes que por la piel. Hiliar: drenar más de la mitad del hígado que sirve.',
      criterios_uci: 'Fiebre, hipotensión o confusión con ictericia: colangitis. Antibiótico y drenaje pronto.',
      criterios_tips: 'Drenar «por si acaso» antes de una cirugía cercana no baja la mortalidad y puede traer infección o pancreatitis.',
      algoritmo: ['TAC antes de tocar la vía biliar.', '¿Colangitis? Antibiótico y drenar.', '¿Se opera en menos de 2 semanas? No drenar de rutina.', '¿Quimioterapia o paliación? Stent metálico.', '¿Hiliar? Resonancia y equipo antes de instrumentar.']
    },
    {
      nombre: 'Fiebre o ictericia con un stent biliar',
      color: '#a8562a',
      definicion: 'El stent se tapó, se movió o se infectó. Es la urgencia más frecuente de estos pacientes.',
      fisiopatologia: 'El stent comunica el duodeno con la bilis. Se llena de lodo, bacterias o tumor. Los de plástico se tapan antes que los metálicos.',
      clinica: 'Fiebre, escalofrío, vuelve lo amarillo o el dolor. En quien recibe quimioterapia puede haber solo decaimiento.',
      criterios_dx: 'Bilirrubina, fiebre, leucocitos y si la vía biliar se dilató más. <strong>Bilirrubina alta: hay que revisar el stent.</strong> Con bilirrubina normal se revisa si hay fiebre, dilatación nueva y buen estado general.',
      laboratorio: 'Biometría con diferencial, bilirrubinas, hemocultivos, creatinina y lactato.',
      imagen: 'TAC antes de volver a instrumentar: puede haber progresión, absceso o un segmento sin drenar.',
      dx_diferencial: 'Neutropenia febril, absceso hepático, colecistitis, progresión del tumor.',
      tx_medico: 'Hospitalizar si hay fiebre. Avisar al endoscopista desde el inicio.',
      tx_farmacologico: 'Fiebre: antibiótico intravenoso en el hospital que cubra bacilos gramnegativos y anaerobios. Sin fiebre y con leucocitos normales: no dar antibiótico, aunque la bilirrubina esté alta.',
      tx_intervencionista: 'Cambiar o limpiar el stent por CPRE. Si no se llega: ultrasonido endoscópico o por la piel.',
      criterios_uci: 'Hipotensión, confusión, lactato alto o neutropenia: drenar el mismo día.',
      criterios_tips: 'Antes del alta, decirle al paciente cuánto dura su stent y qué síntomas obligan a volver.',
      criterios_trasplante: 'Tener una ruta clara para reingresar. Los de plástico se cambian de forma programada.'
    },
    {
      nombre: 'Vómito por obstrucción del duodeno',
      color: '#a8562a',
      definicion: 'El tumor cierra la salida del estómago o el duodeno.',
      clinica: 'Vómito de comida de horas antes, sin bilis, saciedad temprana y deshidratación.',
      criterios_dx: 'TAC con estómago lleno y duodeno estrecho. Endoscopia para confirmar. Ver si además la vía biliar está tapada: la doble obstrucción cambia el orden.',
      tx_medico: 'Ayuno, sonda si vomita mucho y líquidos con potasio. El vómito da alcalosis con potasio y cloro bajos: medirlos junto con la creatinina.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Stent duodenal o unión del estómago con el intestino guiada por ultrasonido endoscópico, donde haya experiencia. Cirugía de derivación si se espera una vida más larga y el estado es bueno.',
      criterios_uci: 'Aspiración, choque por deshidratación o potasio muy bajo.',
      criterios_tips: 'La metoclopramida no sirve si la obstrucción es completa y puede aumentar el cólico.',
      algoritmo: ['Descomprimir y corregir líquidos.', 'TAC y endoscopia.', '¿También está tapada la bilis? Resolverla primero o en el mismo tiempo.', 'Stent, unión endoscópica o cirugía según pronóstico y experiencia.']
    },
    {
      nombre: 'Dolor en el cáncer de páncreas',
      color: '#a8562a',
      definicion: 'Dolor en el epigastrio que va a la espalda, peor acostado y mejor inclinado hacia delante.',
      fisiopatologia: 'El tumor invade el plexo celíaco. Por eso tiene un componente de nervio que responde mal a un solo analgésico.',
      criterios_dx: 'Medir la intensidad en cada consulta. Un dolor nuevo o distinto pide imagen: obstrucción, trombosis, pancreatitis o fractura.',
      tx_medico: 'Pedir pronto apoyo de una clínica del dolor. No esperar a que falle todo.',
      tx_farmacologico: 'Analgésicos no opioides y opioides, sin retrasar los segundos. Laxante desde la primera dosis de opioide. Neuropatía por quimioterapia: duloxetina o pregabalina. Ver las dosis en «Soporte y control de síntomas en el paciente con cáncer».',
      tx_intervencionista: 'Bloqueo de los nervios (plexo celíaco) si el dolor sigue o los opioides hacen daño. Radioterapia paliativa en metástasis dolorosas.',
      criterios_uci: 'Dolor súbito con abdomen duro, o dolor que no cede con dosis repetidas.',
      criterios_tips: 'Revisar riñón e hígado antes de elegir el opioide. Con la función del riñón baja, evitar morfina.'
    },
    {
      nombre: 'Mala digestión y pérdida de peso',
      color: '#8a6a2e',
      definicion: 'Faltan enzimas porque el tumor tapa el conducto o porque se quitó parte del páncreas. Es muy frecuente y se trata poco.',
      epidemiologia: 'Tras quitar todo el páncreas la tiene 100 %; tras un Whipple, cerca de 92 %; tras quitar cuerpo o cola, de 10 a 80 %.',
      fisiopatologia: 'Sin enzimas la grasa no se absorbe. Se pierden peso, músculo y vitaminas A, D, E y K.',
      clinica: 'Heces pálidas, con grasa y mal olor; gases, cólico después de comer y pérdida de peso a pesar de comer.',
      criterios_dx: 'Con tumor en la cabeza o después de un Whipple no hacen falta pruebas: si hay síntomas o pierde peso, se trata. La elastasa en heces no sirve después de un Whipple.',
      laboratorio: 'Albúmina, prealbúmina, magnesio, zinc, vitaminas D, A, E y B12, y tiempo de protrombina. Glucosa o HbA1c.',
      tx_medico: 'Comidas pequeñas y frecuentes, con grasa normal. No quitar la grasa: quita calorías. Medir peso y fuerza en cada consulta.',
      tx_farmacologico: 'Enzimas con la comida: 40,000 a 50,000 unidades de lipasa en las comidas fuertes y la mitad en las colaciones. Si no basta, subir al doble o al triple y agregar un inhibidor de la bomba. Tras quitar el páncreas puede hacer falta más desde el inicio.',
      criterios_tips: 'Las cápsulas se toman durante la comida, no antes ni al final. Es la causa más común de que «no sirvan».',
      criterios_trasplante: 'Peso, síntomas y vitaminas periódicos. La diabetes que aparece después de la cirugía da hipoglucemias: ver «Pancreatitis aguda y crónica».'
    },
    {
      nombre: 'Trombosis en el cáncer de páncreas',
      color: '#8a6a2e',
      definicion: 'Trombosis venosa profunda, embolia pulmonar o trombosis de la vena porta o esplénica.',
      epidemiologia: 'Aparece en 20 a 25 % de los pacientes. Es más frecuente con metástasis.',
      fisiopatologia: 'El tumor activa la coagulación. Se suman la compresión de las venas, la quimioterapia, el reposo y los catéteres.',
      clinica: 'Pierna hinchada, disnea o ascitis nueva. La trombosis puede salir antes que el tumor.',
      criterios_dx: 'Pierna hinchada: ultrasonido. Disnea con probabilidad alta: angiotomografía directa. Ver «Tromboembolia venosa».',
      laboratorio: 'Función renal y hepática: deciden el anticoagulante. Un dímero D normal solo descarta la embolia si la probabilidad es baja o intermedia.',
      tx_medico: 'Caminar, retirar catéteres que no se usan.',
      tx_farmacologico: 'Prevención: se puede considerar en enfermedad avanzada con quimioterapia, si no hay contraindicación. Bajó la trombosis de 12 a 5 %, sin más sangrados mayores claros. Heparina en toda cirugía. El tratamiento está en «Tromboembolia venosa».',
      criterios_uci: 'Hipotensión o saturación baja: embolia pulmonar grave.',
      criterios_tips: 'Un tumor que sangra hacia el duodeno cambia la elección del anticoagulante: decidirlo con oncología.'
    },
    {
      nombre: 'Quiste del páncreas encontrado por casualidad',
      color: '#3f6b52',
      definicion: 'Quiste visto en una TAC o resonancia pedida por otra cosa. Puede ser <strong>mucinoso</strong> (IPMN o neoplasia mucinosa quística), que puede volverse cáncer, o <strong>no mucinoso</strong> (seroso, seudoquiste), que casi nunca.',
      epidemiologia: 'Se encuentran de 2 a 45 % según la edad y el estudio. Aumentan con los años.',
      clinica: 'Casi siempre sin síntomas. Preguntar por ictericia, pancreatitis previa, diabetes nueva y familia con cáncer.',
      criterios_dx: 'Resonancia con colangiografía: muestra si el quiste se comunica con el conducto y si hay nódulos. Ultrasonido endoscópico si hay un dato que preocupa. La aguja se usa solo si el resultado cambia la conducta.',
      laboratorio: 'CA 19-9 si se sospecha que se volvió maligno. En el líquido: ACE, lipasa y citología juntos. ACE de 192 ng/mL o más sugiere mucinoso; no dice si es maligno.',
      imagen: 'La TAC ayuda si hay calcificaciones o si se piensa en un tumor sólido.',
      dx_diferencial: 'Seudoquiste (hubo pancreatitis), neuroendocrino quístico (borde que brilla en la fase arterial), quiste simple.',
      tx_medico: 'Explicar que la mayoría no se vuelve cáncer. Si la persona no aceptaría o no toleraría una cirugía, no vigilar.',
      tx_farmacologico: 'No aplica',
      criterios_tips: 'La pregunta que ordena todo: «¿se comunica con el conducto?». Si sí, es un IPMN hasta demostrar lo contrario.',
      criterios_trasplante: 'Depende del tipo: ver las tres fichas siguientes.'
    },
    {
      nombre: 'IPMN: neoplasia mucinosa papilar intraductal',
      color: '#3f6b52',
      definicion: 'Lesión que produce moco dentro de los conductos. De <strong>conducto principal</strong>, de <strong>rama</strong> o mixta. La de conducto principal es la más peligrosa.',
      fisiopatologia: 'Puede pasar de displasia leve a grave y a cáncer invasor. Además, el resto del páncreas tiene más riesgo de adenocarcinoma.',
      clinica: 'La mayoría sin síntomas. El moco puede tapar el conducto y dar pancreatitis.',
      criterios_dx: '<strong>Operar</strong> con uno solo: ictericia, nódulo que brilla de 5 mm o más, masa sólida, citología positiva o conducto principal de 10 mm o más. <strong>Preocupan</strong>: conducto de 5 a 9.9 mm, quiste de 40 mm o más, nódulo menor de 5 mm, crecimiento rápido, CA 19-9 alto sin ictericia, diabetes nueva o pancreatitis.',
      laboratorio: 'CA 19-9: preocupa por arriba de 37 U/mL sin ictericia. Glucosa o HbA1c en cada revisión.',
      imagen: 'Resonancia para el control. Ultrasonido endoscópico con contraste para ver si un nódulo tiene vasos o es solo moco.',
      tx_medico: 'Sin datos de alarma: vigilar.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Cirugía con ganglios si hay una indicación absoluta. Con datos relativos se pesa cuántos hay, la edad y el riesgo de operar. El de conducto principal se opera en toda persona apta.',
      criterios_uci: 'Ictericia nueva en un IPMN conocido: ya es indicación de cirugía.',
      criterios_tips: 'El crecimiento que preocupa cambia según la guía: 5 mm al año en la europea y 2.5 mm al año en la de Kioto, más reciente.',
      criterios_trasplante: 'A los 6 meses y luego cada año. Con datos relativos y sin operar: cada 6 meses. La europea vigila mientras la persona pueda operarse; la de Kioto permite parar a los 5 años si es pequeño y no cambió. Después de operar también se vigila.'
    },
    {
      nombre: 'Neoplasia mucinosa quística',
      color: '#3f6b52',
      definicion: 'Quiste con moco que no se comunica con el conducto. Hasta 34 % es maligno.',
      epidemiologia: 'Unas 20 mujeres por cada hombre, casi siempre antes de la menopausia. Suele estar en el cuerpo o la cola.',
      criterios_dx: 'Quiste único de pared gruesa, sin comunicación con el conducto, con ACE alto en el líquido. Se opera con 40 mm o más, con síntomas o con nódulo de cualquier tamaño.',
      laboratorio: 'ACE en el líquido. No distingue entre esta y un IPMN: eso lo hace la imagen.',
      imagen: 'Resonancia o ultrasonido endoscópico.',
      tx_medico: 'Menor de 40 mm, sin nódulo ni síntomas: vigilar es seguro.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Se quita el cuerpo o la cola. Con ganglios y bazo si la imagen sugiere cáncer.',
      criterios_tips: 'En una mujer que planea embarazo conviene hablarlo antes: algunas crecen en el embarazo.',
      criterios_trasplante: 'Cada 6 meses el primer año y luego cada año, mientras la persona pueda operarse.'
    },
    {
      nombre: 'Cistadenoma seroso',
      color: '#3f6b52',
      definicion: 'Quiste benigno, con aspecto de panal. El riesgo de morir por él es casi cero.',
      epidemiologia: 'Tres mujeres por cada hombre, cerca de los 60 años. En 60 % no cambia de tamaño; el resto crece despacio.',
      criterios_dx: 'Muchos quistes pequeños en panal, a veces con cicatriz central calcificada. Sin comunicación con el conducto.',
      laboratorio: 'Si se tomó líquido: ACE bajo.',
      dx_diferencial: 'Neuroendocrino quístico: los dos pueden brillar en la fase arterial.',
      tx_medico: 'Tranquilizar. No operar por el tamaño ni porque crece.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Solo si comprime el conducto biliar, el estómago, el duodeno o la vena porta y da síntomas.',
      criterios_tips: 'El error habitual es operarlo por miedo.',
      criterios_trasplante: 'Un control al año. Después, solo si hay síntomas.'
    },
    {
      nombre: 'Neoplasia sólida pseudopapilar',
      color: '#3f6b52',
      definicion: 'Tumor poco común, con partes sólidas y quísticas. Crece lento, pero puede dar metástasis.',
      epidemiologia: 'Casi siempre en mujeres jóvenes.',
      clinica: 'Dolor vago o masa. A veces se descubre tras un golpe en el abdomen.',
      criterios_dx: 'Lesión con partes sólidas y quísticas en la resonancia. El ultrasonido endoscópico con aguja ayuda si hay duda.',
      laboratorio: 'No aplica',
      tx_medico: 'Enviar a un centro con experiencia.',
      tx_farmacologico: 'La quimioterapia antes de operar no se recomienda de rutina: no hay estudios que la apoyen.',
      tx_intervencionista: 'Operar siempre. También si está avanzada o hay metástasis, si se puede quitar todo.',
      pronostico: 'Muy bueno después de quitarla completa.'
    },
    {
      nombre: 'Colangiocarcinoma: sospecha y estadio',
      color: '#5a4a7a',
      definicion: 'Cáncer de los conductos biliares. <strong>Intrahepático</strong>: dentro del hígado, menos de 20 %. <strong>Perihiliar</strong>: donde se unen los conductos, de 50 a 60 %. <strong>Distal</strong>: en el conducto bajo.',
      fisiopatologia: 'Nace donde hay inflamación crónica y bilis detenida.',
      factores_riesgo: ['Colangitis esclerosante primaria: el más conocido en Occidente', 'Quistes del colédoco y enfermedad de Caroli', 'Cálculos en los conductos', 'Cirrosis, hepatitis B y C', 'Duela del hígado, en el sureste de Asia', 'La mayoría no tiene ninguno'],
      clinica: 'Perihiliar y distal: ictericia y comezón. Intrahepático: dolor vago, pérdida de peso o un hallazgo en la imagen.',
      criterios_dx: 'TAC en varias fases a todos. Resonancia con colangiografía si es perihiliar o intrahepático. Tejido antes de cualquier tratamiento que no sea cirugía. Una estenosis sin causa es maligna en más de 80 %.',
      laboratorio: 'Pruebas hepáticas, hepatitis B y C, IgG4 si puede ser benigna. CA 19-9: ayuda al pronóstico, no al diagnóstico.',
      imagen: 'PET-TC si hay duda de ganglios o metástasis.',
      dx_diferencial: 'Colangitis por IgG4, Mirizzi, estenosis de la colangitis esclerosante, cálculos, sarcoidosis, colangiopatía isquémica.',
      tx_medico: 'Presentar cada caso en un centro hepatobiliar. Anotar el subtipo: cambia la cirugía y las mutaciones que se buscan.',
      tx_farmacologico: 'No aplica',
      criterios_uci: 'Colangitis.',
      criterios_tips: 'El cepillado de la CPRE falla mucho. Un resultado negativo no descarta cáncer: combinar cepillado con biopsia del conducto.',
      algoritmo: ['TAC en varias fases, antes de la CPRE.', 'Resonancia si es alto o dentro del hígado.', 'Descartar causas benignas.', 'Equipo hepatobiliar: ¿se puede quitar?', 'Tejido y estudio molecular si no se operará.']
    },
    {
      nombre: 'Colangiocarcinoma intrahepático',
      color: '#5a4a7a',
      definicion: 'Masa dentro del hígado que nace de un conducto pequeño o grande.',
      criterios_dx: 'Biopsia de la masa por la piel, ya discutido el caso en equipo. En un hígado con cirrosis hay que distinguirlo del hepatocarcinoma. T1a: único de hasta 5 cm; T1b: mayor de 5; T2: invade vasos o hay varios.',
      laboratorio: 'Alfafetoproteína, hepatitis B y C, y función del hígado. En el tumor: IDH1, FGFR2, HER2, BRAF y MSI.',
      imagen: 'Brilla en el borde y se llena hacia el centro con el tiempo. El hepatocarcinoma brilla entero y se lava.',
      dx_diferencial: 'Metástasis de colon, páncreas o estómago; hepatocarcinoma; tumor mixto.',
      tx_medico: 'Medir cuánto hígado quedaría antes de operar.',
      tx_farmacologico: 'Después de operar: capecitabina por 6 meses, o S-1 donde se tenga.',
      tx_intervencionista: 'Quitarlo con margen libre y ganglios. Si no se puede operar y mide 3 cm o menos: ablación. Solo en el hígado y no operable: tratamiento por la arteria junto con quimioterapia.',
      criterios_tips: 'IDH1 y FGFR2 se encuentran casi solo en este subtipo: pedir el estudio molecular desde el inicio.',
      pronostico: 'Solo de 20 a 30 % de los cánceres de la vía biliar se puede operar al diagnóstico.'
    },
    {
      nombre: 'Colangiocarcinoma perihiliar (tumor de Klatskin)',
      color: '#5a4a7a',
      definicion: 'Nace donde se juntan los conductos derecho e izquierdo. Es el más frecuente.',
      clinica: 'Ictericia sin dolor. La vesícula no se palpa, porque el tapón está por encima.',
      criterios_dx: 'Resonancia con colangiografía para el mapa. Bismuth-Corlette: I, conducto común; II, la unión; IIIa, derecho; IIIb, izquierdo; IV, los dos. No puncionar la masa con aguja si se puede operar o trasplantar: puede sembrar el tumor.',
      laboratorio: 'Pruebas hepáticas. IgG4 si la imagen deja duda: la colangitis por IgG4 es la gran imitadora.',
      imagen: 'Los conductos del hígado dilatados con el colédoco normal señalan el sitio.',
      dx_diferencial: 'Mirizzi, colangitis por IgG4, cáncer de vesícula que invade el hilio.',
      tx_medico: 'Ningún stent hasta que lo vea un centro hepatobiliar.',
      tx_farmacologico: 'Tras operar: capecitabina por 6 meses, o S-1. Con margen positivo se puede sumar radioterapia en casos escogidos.',
      tx_intervencionista: 'Quitar el conducto con parte del hígado. Antes: drenar el lado que va a quedar y, si es pequeño, tapar la vena porta del otro lado para que crezca. No operable: drenar más de la mitad del hígado útil.',
      criterios_uci: 'Colangitis después de una CPRE: suele haber un segmento contaminado sin drenar.',
      criterios_tips: 'El stent mal puesto quita opciones. Es el tumor en que más pesa enviar al paciente antes de instrumentar.',
      criterios_trasplante: 'Trasplante: solo casos muy escogidos, de menos de 3 cm, sin enfermedad fuera del hígado, en centros con programa.'
    },
    {
      nombre: 'Colangiocarcinoma distal',
      color: '#5a4a7a',
      definicion: 'Nace en el colédoco, entre la entrada del cístico y el ámpula. Se comporta y se opera como un tumor de la cabeza del páncreas.',
      clinica: 'Ictericia sin dolor. Se puede palpar la vesícula.',
      criterios_dx: 'TAC en varias fases; la resonancia añade poco. Con ictericia: ultrasonido endoscópico y CPRE para tener tejido. Sin ictericia: ultrasonido endoscópico solo, para evitar la pancreatitis de la CPRE.',
      laboratorio: 'Pruebas hepáticas y CA 19-9. IgG4 si hay duda.',
      dx_diferencial: 'Cáncer de páncreas, tumor del ámpula, pancreatitis autoinmune, cálculo.',
      tx_medico: 'Si la cirugía será pronto y no hay colangitis: no drenar.',
      tx_farmacologico: 'Después de operar: capecitabina por 6 meses, o S-1. La quimioterapia previa no es de rutina.',
      tx_intervencionista: 'Operación de Whipple. Si no se opera: stent metálico cubierto, no de plástico.',
      criterios_tips: 'A veces se opera sin confirmación de cáncer. Hay que decirle antes al paciente que la pieza puede salir benigna.'
    },
    {
      nombre: 'Cáncer de la vía biliar avanzado',
      color: '#5a4a7a',
      definicion: 'Colangiocarcinoma o cáncer de vesícula que no se puede quitar, o con metástasis.',
      criterios_dx: 'Biopsia con tejido suficiente. Estudio molecular desde que empieza la primera línea: IDH1, FGFR2, HER2, BRAF V600E, MSI, NTRK y RET.',
      laboratorio: 'Bilirrubina baja antes de tratar, creatinina, audición si se dará cisplatino. CA 19-9 o ACE para seguir la respuesta, si estaban altos.',
      imagen: 'TAC o resonancia cada 8 a 12 semanas.',
      tx_medico: 'Drenar primero. Paliativos desde el inicio.',
      tx_farmacologico: 'Primera línea: cisplatino y gemcitabina con durvalumab o pembrolizumab. Riñón u oído dañados: oxaliplatino o carboplatino en lugar de cisplatino. ECOG 2: gemcitabina sola. Segunda línea: FOLFOX, o el fármaco de la alteración encontrada: ivosidenib (IDH1), pemigatinib o futibatinib (FGFR2), dabrafenib con trametinib (BRAF), trastuzumab deruxtecán o zanidatamab (HER2), pembrolizumab (MSI) si no recibió inmunoterapia.',
      tx_intervencionista: 'Si responde bien, volver a preguntar en equipo si ya se puede operar.',
      criterios_uci: 'Fiebre: colangitis o neutropenia. Diarrea o disnea con inmunoterapia: pensar en toxicidad inmune.',
      criterios_tips: 'Cerca de 45 % tiene una alteración que se puede atacar. Pedir el estudio tarde es perder la segunda línea.',
      criterios_trasplante: 'Revisión cada 8 a 12 semanas durante el tratamiento.',
      pronostico: 'Mediana de vida de alrededor de un año con el tratamiento actual.'
    },
    {
      nombre: 'Cáncer de vesícula encontrado tras la colecistectomía',
      color: '#8a5a1e',
      definicion: 'La vesícula se quitó por cálculos y patología encontró un cáncer. Es la forma más común donde este cáncer es raro: 55 a 70 % de los casos.',
      epidemiologia: 'De 0.19 a 2.3 % de las colecistectomías. Más frecuente en Chile, Japón y el norte de India.',
      criterios_dx: 'La profundidad decide. <strong>Tis o T1a</strong> (mucosa): basta la colecistectomía. <strong>T1b</strong> (músculo) <strong>o más</strong>: volver a operar si está apto y sin metástasis.',
      laboratorio: 'Pedir a patología: profundidad, margen del cístico, grado, y si la vesícula se rompió. Pruebas hepáticas y CA 19-9 de base.',
      imagen: 'TAC de tórax y abdomen, o resonancia. Laparoscopia antes de reoperar desde T1b.',
      tx_medico: 'Leer la nota quirúrgica: ¿se perforó?, ¿se usó bolsa? La bilis derramada aumenta el riesgo de siembra.',
      tx_farmacologico: 'T2 o más: capecitabina por 6 meses después de la cirugía. T1a y T1b quitados completos: sin quimioterapia.',
      tx_intervencionista: 'Reoperar pronto, de 2 a 4 semanas después si ya se completó el estudio: lecho hepático o segmentos IVb y V, con 6 ganglios o más. El conducto biliar solo se quita si el margen del cístico es positivo. Los sitios de los trócares no se quitan de rutina.',
      criterios_tips: 'Toda vesícula se manda a patología y alguien debe leer el resultado. Ahí se pierde la cura.',
      criterios_trasplante: 'Si el paciente llega tarde, después de 2 meses, la reoperación sigue indicada desde T1b.',
      pronostico: 'A 5 años vive hasta 99 % en T1a sin ganglios y 70 % en T2 sin ganglios.'
    },
    {
      nombre: 'Cáncer de vesícula sospechado o avanzado',
      color: '#8a5a1e',
      definicion: 'Masa en la vesícula, pared gruesa irregular o invasión del hígado, vistas antes de operar.',
      epidemiologia: 'Más frecuente en mujeres. Más de un tercio tiene metástasis al diagnóstico; a 5 años vive de 5 a 15 %.',
      factores_riesgo: ['Cálculos biliares e inflamación crónica', 'Vesícula de porcelana', 'Infección crónica por <em>Salmonella</em>', 'Síndrome de Mirizzi', 'Pólipo grande: ver «Colestasis y vía biliar»'],
      clinica: 'Dolor en el lado derecho que cambió, pérdida de peso. La ictericia es menos común que en los otros tumores y suele indicar enfermedad avanzada.',
      criterios_dx: 'TAC de tórax, abdomen y pelvis. Si se puede operar, no puncionar: se siembra el peritoneo. Si no, biopsia con estudio molecular.',
      laboratorio: 'Pruebas hepáticas. HER2 en el tumor: está presente hasta en 20 %.',
      dx_diferencial: 'Colecistitis xantogranulomatosa, adenomiomatosis, colecistitis crónica, metástasis.',
      tx_medico: 'Enviar a un centro hepatobiliar antes de quitar la vesícula.',
      tx_farmacologico: 'Operado: capecitabina por 6 meses o S-1. No operable: cisplatino y gemcitabina con inmunoterapia, igual que en la vía biliar.',
      tx_intervencionista: 'Vesícula en bloque con parte del hígado y ganglios. En el infundíbulo puede hacer falta quitar el conducto biliar.',
      criterios_uci: 'Colangitis o ictericia por invasión del hilio.',
      criterios_tips: 'Si el cirujano sospecha cáncer durante una laparoscopia, es mejor parar y referir que abrir la vesícula.'
    },
    {
      nombre: 'Tumor del ámpula de Vater',
      color: '#8a5a1e',
      definicion: 'Nace donde el colédoco y el conducto pancreático llegan al duodeno. Puede ser adenoma o cáncer.',
      fisiopatologia: 'Sigue el camino de adenoma a cáncer, como en el colon. Avisa pronto porque tapa la bilis siendo pequeño.',
      epidemiologia: 'Menos de 1 caso por 100,000 al año. En la poliposis adenomatosa familiar el riesgo es unas 120 veces mayor.',
      clinica: 'Ictericia que puede subir y bajar, pancreatitis, colangitis, anemia por sangrado.',
      criterios_dx: 'Duodenoscopia de visión lateral con biopsia. La biopsia falla: puede leer adenoma donde hay cáncer hasta en 30 %. Ultrasonido endoscópico para medir la profundidad.',
      laboratorio: 'Pruebas hepáticas, para ver la obstrucción. Biometría si hay melena.',
      dx_diferencial: 'Cálculo en el ámpula, cáncer de páncreas, colangiocarcinoma distal, papila normal prominente.',
      tx_medico: 'Colonoscopia si es adenoma: descartar poliposis familiar.',
      tx_farmacologico: 'Cáncer operado: se incluye en los estudios de quimioterapia posterior de la vía biliar. Capecitabina o S-1, según el subtipo y el equipo.',
      tx_intervencionista: 'Adenoma: papilectomía endoscópica. Cirugía si entra más de 20 mm en el conducto, mide más de 4 cm, queda margen positivo o es un cáncer invasor.',
      criterios_uci: 'Tras la papilectomía: pancreatitis (12 %) y sangrado (11 %).',
      criterios_tips: 'Una papila normal en la biopsia con ictericia sin explicación no cierra el caso: repetir.',
      criterios_trasplante: 'Endoscopias de control después de la papilectomía; de por vida en la poliposis familiar.',
      pronostico: 'El mejor de este grupo: a 5 años vive cerca de 48 %.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el hospital la meta es quitar la infección y la ictericia sin estropear la cirugía. En la consulta, cuidar el dolor, el peso y el ánimo desde el primer día.',
    parametros: [
      'Temperatura, bilirrubinas y leucocitos si tiene stent',
      'Fecha y tipo del stent, y cuándo toca cambiarlo',
      'TAC en varias fases hecha antes de instrumentar',
      'Biopsia: fecha, resultado y quién le da seguimiento',
      'Dolor medido cada día y laxante si usa opioide',
      'Peso, enzimas con cada comida y glucosa',
      'Pierna hinchada o disnea: buscar trombosis',
      'BRCA y estudio molecular pedidos'
    ],
    criterios_uci_general: 'Colangitis con hipotensión o confusión, embolia pulmonar grave, sangrado después de la cirugía o neutropenia con fiebre.',
    criterios_tips_general: 'Antes del alta: ¿sabe qué síntomas del stent obligan a volver?, ¿lleva enzimas y analgésico?, ¿tiene cita con el equipo?, ¿a qué familiar hay que estudiar?',
    criterios_trasplante_general: 'Equipo hepatobiliar: todos, antes del stent. Genética: todo adenocarcinoma del páncreas. Clínica del dolor y nutrición: temprano. Paliativos: enfermedad avanzada, desde el inicio.',
    prevencion: 'Dejar de fumar. Peso sano y poco alcohol. Vacuna contra hepatitis B y tratar la hepatitis C. Vigilar a quien tiene riesgo familiar. Mandar toda vesícula a patología.'
  }
};

export const compCites = {
  'Sospecha de cáncer de páncreas': { definicion: [1], epidemiologia: [1], factores_riesgo: [1, 3, 17], criterios_dx: [1, 3], laboratorio: [1], imagen: [1], tx_medico: [1] },
  'Diabetes nueva como pista de cáncer de páncreas': { fisiopatologia: [18], epidemiologia: [18], criterios_dx: [18], laboratorio: [18], imagen: [3], criterios_tips: [18] },
  'Riesgo familiar de cáncer de páncreas': { epidemiologia: [17], factores_riesgo: [17], criterios_dx: [17], laboratorio: [1, 17], imagen: [17], tx_medico: [1, 17], criterios_uci: [17] },
  'Cáncer de páncreas que se puede operar': { criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [3, 14], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Cáncer de páncreas en el límite o localmente avanzado': { definicion: [4], criterios_dx: [1, 4], laboratorio: [1, 4], imagen: [1, 4], tx_medico: [3, 4], tx_farmacologico: [1], tx_intervencionista: [1, 4], criterios_tips: [4], criterios_trasplante: [1] },
  'Cáncer de páncreas con metástasis': { criterios_dx: [1], laboratorio: [1, 2], imagen: [1], tx_medico: [3], tx_farmacologico: [1, 2], criterios_trasplante: [1], pronostico: [1, 2] },
  'Ictericia por un tumor: a quién drenar': { criterios_dx: [1, 5, 14], laboratorio: [5, 10], imagen: [5, 15], tx_medico: [5], tx_farmacologico: [5, 6, 14], tx_intervencionista: [1, 5, 14, 15], criterios_uci: [6], criterios_tips: [1, 14] },
  'Fiebre o ictericia con un stent biliar': { criterios_dx: [10], laboratorio: [10], imagen: [5], tx_medico: [10], tx_farmacologico: [10], tx_intervencionista: [15], criterios_tips: [6], criterios_trasplante: [5, 15] },
  'Vómito por obstrucción del duodeno': { criterios_dx: [14], tx_intervencionista: [1, 3, 14] },
  'Dolor en el cáncer de páncreas': { criterios_dx: [5], tx_medico: [1], tx_farmacologico: [3], tx_intervencionista: [3, 5] },
  'Mala digestión y pérdida de peso': { epidemiologia: [16], fisiopatologia: [16], criterios_dx: [16], tx_farmacologico: [16], laboratorio: [16], tx_medico: [16] },
  'Trombosis en el cáncer de páncreas': { epidemiologia: [1], tx_farmacologico: [1], criterios_dx: [21], laboratorio: [21] },
  'Quiste del páncreas encontrado por casualidad': { definicion: [12], epidemiologia: [12], criterios_dx: [11, 12], laboratorio: [11], imagen: [11], dx_diferencial: [11], tx_medico: [11, 12] },
  'IPMN: neoplasia mucinosa papilar intraductal': { definicion: [11, 12], fisiopatologia: [11, 13], criterios_dx: [11], laboratorio: [11, 13], imagen: [11], tx_medico: [11], tx_intervencionista: [11], criterios_tips: [11, 13], criterios_trasplante: [11, 13] },
  'Neoplasia mucinosa quística': { definicion: [12, 20], criterios_dx: [11, 20], laboratorio: [11], imagen: [11], tx_medico: [11], tx_intervencionista: [11], criterios_trasplante: [11], epidemiologia: [20], criterios_tips: [11] },
  'Cistadenoma seroso': { definicion: [11, 20], epidemiologia: [11, 20], dx_diferencial: [11], tx_medico: [11], tx_intervencionista: [11], criterios_trasplante: [11], criterios_dx: [20], laboratorio: [11] },
  'Neoplasia sólida pseudopapilar': { definicion: [12], tx_farmacologico: [11], tx_intervencionista: [11], pronostico: [11], criterios_dx: [11, 12] },
  'Colangiocarcinoma: sospecha y estadio': { definicion: [5], fisiopatologia: [5], factores_riesgo: [5], criterios_dx: [5, 6], laboratorio: [5, 6, 8], imagen: [5, 6, 8], dx_diferencial: [5], tx_medico: [5], criterios_tips: [5, 15] },
  'Colangiocarcinoma intrahepático': { criterios_dx: [5, 8], laboratorio: [7, 8], dx_diferencial: [5], tx_farmacologico: [5, 6, 8], tx_intervencionista: [5, 6], criterios_tips: [8], pronostico: [8] },
  'Colangiocarcinoma perihiliar (tumor de Klatskin)': { definicion: [5], criterios_dx: [5, 8], tx_medico: [5], tx_farmacologico: [5, 6], tx_intervencionista: [5, 6, 15], criterios_uci: [15], criterios_tips: [5], criterios_trasplante: [5, 6, 8], laboratorio: [5, 8] },
  'Colangiocarcinoma distal': { definicion: [5, 8], criterios_dx: [5], tx_medico: [5, 14], tx_farmacologico: [5, 6], tx_intervencionista: [5], criterios_tips: [5], laboratorio: [5, 8] },
  'Cáncer de la vía biliar avanzado': { criterios_dx: [6, 7, 8], laboratorio: [6], imagen: [6], tx_medico: [5, 6], tx_farmacologico: [6, 7], tx_intervencionista: [6, 8], criterios_tips: [8], criterios_trasplante: [6], pronostico: [7, 8] },
  'Cáncer de vesícula encontrado tras la colecistectomía': { definicion: [9], epidemiologia: [9], criterios_dx: [6, 9], laboratorio: [9], imagen: [9], tx_medico: [9], tx_farmacologico: [9], tx_intervencionista: [6, 9], criterios_tips: [9], criterios_trasplante: [9], pronostico: [9] },
  'Cáncer de vesícula sospechado o avanzado': { epidemiologia: [8, 9], factores_riesgo: [8], clinica: [8], criterios_dx: [6, 8], laboratorio: [8], tx_farmacologico: [6, 8, 9], tx_intervencionista: [6] },
  'Tumor del ámpula de Vater': { definicion: [8, 19], fisiopatologia: [19], epidemiologia: [19], clinica: [19], criterios_dx: [19], dx_diferencial: [19], tx_farmacologico: [8], tx_intervencionista: [19], criterios_uci: [19], criterios_trasplante: [19], pronostico: [8], laboratorio: [8, 19] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Amarillo, con comezón y sin dolor', p: 'Tumor de la cabeza del páncreas, del conducto o del ámpula', desc: 'TAC en varias fases antes de cualquier stent.' },
  { s: 'Vesícula grande y sin dolor en un paciente amarillo', p: 'Obstrucción baja (signo de Courvoisier)', desc: 'Un cálculo rara vez lo da: la vesícula ya está rígida.' },
  { s: 'Duerme sentado porque acostado le duele la espalda', p: 'Cáncer del cuerpo del páncreas', desc: 'TAC, aunque el ultrasonido sea normal.' },
  { s: 'Diabetes nueva a los 70 y pantalón flojo', p: 'Cáncer de páncreas escondido', desc: 'Calcular END-PAC y pedir TAC si da 3 o más.' },
  { s: 'Escalofrío a las dos semanas del stent', p: 'Colangitis por stent tapado', desc: 'Antibiótico y revisar el stent. No esperar a que suba la bilirrubina.' },
  { s: 'Las heces flotan y dejan grasa en la taza', p: 'Faltan enzimas', desc: 'Enzimas con cada comida, sin esperar pruebas.' },
  { s: 'Trombosis tras trombosis sin causa', p: 'Cáncer oculto; el páncreas es clásico', desc: 'Preguntar por peso, dolor y diabetes nueva.' }
];

export const escalaRefs = {
  'END-PAC: diabetes nueva y cáncer de páncreas (calculadora disponible)': [18],
  'Cáncer de páncreas: ¿se puede operar? (calculadora disponible)': [1, 4],
  'Páncreas con metástasis: primera línea (calculadora disponible)': [1, 2],
  'Ictericia por tumor: ¿drenar ya? (calculadora disponible)': [1, 5, 14],
  'Stent biliar con fiebre o ictericia (calculadora disponible)': [10],
  'IPMN: ¿operar o vigilar? (calculadora disponible)': [11, 13],
  'Quiste del páncreas según su tipo (calculadora disponible)': [11],
  'Bismuth-Corlette: tumor perihiliar (calculadora disponible)': [5, 8],
  'Cáncer de vesícula en la pieza (calculadora disponible)': [6, 9],
  'Vía biliar avanzada: qué línea sigue (calculadora disponible)': [6, 7]
};
export const escalaCalc = {
  'END-PAC: diabetes nueva y cáncer de páncreas (calculadora disponible)': 'panEndpac',
  'Cáncer de páncreas: ¿se puede operar? (calculadora disponible)': 'panOperar',
  'Páncreas con metástasis: primera línea (calculadora disponible)': 'panMetastasis',
  'Ictericia por tumor: ¿drenar ya? (calculadora disponible)': 'panDrenaje',
  'Stent biliar con fiebre o ictericia (calculadora disponible)': 'panStent',
  'IPMN: ¿operar o vigilar? (calculadora disponible)': 'panIpmn',
  'Quiste del páncreas según su tipo (calculadora disponible)': 'panQuiste',
  'Bismuth-Corlette: tumor perihiliar (calculadora disponible)': 'panBismuth',
  'Cáncer de vesícula en la pieza (calculadora disponible)': 'panVesicula',
  'Vía biliar avanzada: qué línea sigue (calculadora disponible)': 'panBiliar'
};

export const compGroups = [
  { title: 'Páncreas: sospechar a tiempo', items: ['Sospecha de cáncer de páncreas', 'Diabetes nueva como pista de cáncer de páncreas', 'Riesgo familiar de cáncer de páncreas'] },
  { title: 'Páncreas: tratamiento según el estadio', items: ['Cáncer de páncreas que se puede operar', 'Cáncer de páncreas en el límite o localmente avanzado', 'Cáncer de páncreas con metástasis'] },
  { title: 'Problemas que se atienden en el hospital', items: ['Ictericia por un tumor: a quién drenar', 'Fiebre o ictericia con un stent biliar', 'Vómito por obstrucción del duodeno', 'Dolor en el cáncer de páncreas', 'Mala digestión y pérdida de peso', 'Trombosis en el cáncer de páncreas'] },
  { title: 'Quistes del páncreas', items: ['Quiste del páncreas encontrado por casualidad', 'IPMN: neoplasia mucinosa papilar intraductal', 'Neoplasia mucinosa quística', 'Cistadenoma seroso', 'Neoplasia sólida pseudopapilar'] },
  { title: 'Conductos biliares', items: ['Colangiocarcinoma: sospecha y estadio', 'Colangiocarcinoma intrahepático', 'Colangiocarcinoma perihiliar (tumor de Klatskin)', 'Colangiocarcinoma distal', 'Cáncer de la vía biliar avanzado'] },
  { title: 'Vesícula y ámpula', items: ['Cáncer de vesícula encontrado tras la colecistectomía', 'Cáncer de vesícula sospechado o avanzado', 'Tumor del ámpula de Vater'] }
];

export const complicacionesIntro = 'Veinticinco fichas en seis grupos. Si hay fiebre con ictericia, empezar por «problemas que se atienden en el hospital». Los tumores neuroendocrinos están en «Neoplasias del esófago, estómago y colon-recto» y en «Neoplasia endocrina múltiple». Los fármacos contra el cáncer los indica y ajusta oncología.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Primero la imagen, después el stent. Ningún marcador en sangre sustituye la biopsia.';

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
  root: { title: 'Sospecha de tumor del páncreas o la vía biliar', color: '#5b5a2c', target: 'definicion' },
  branches: [
    { title: 'Con ictericia', sub: 'TAC antes del stent', color: '#a8562a', target: 'diagnostico', leaves: [
      { title: '¿Fiebre?', sub: 'Antibiótico y drenar', color: '#8c3a34', target: 'complicaciones' },
      { title: '¿Alta o baja?', sub: 'Hiliar o distal', color: '#5a4a7a', target: 'clasificacion' }
    ] },
    { title: 'Masa del páncreas', sub: '¿Se puede operar?', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'BRCA a todos', sub: 'Biopsia antes de quimioterapia', color: '#3d5a73', target: 'diagnostico' }
    ] },
    { title: 'Quiste del páncreas', sub: '¿Se comunica con el conducto?', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Operar o vigilar', sub: 'Conducto, nódulo y tamaño', color: '#3f6b52', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [5, 19], laboratorio: [1, 5, 8], no_invasivos: [3, 5, 11], imagen: [1, 3, 5, 11] };
export const clasificacionCite = [1, 6, 14];
export const seguimientoCite = [1, 5, 10];
export const figurasDefinicion = ['mapa'];
export const figurasClasificacion = ['bismuth', 'ipmn'];

// Dibujo propio, en 480 de ancho: a 375 px el texto sigue siendo legible.
const ROJO = '#8c3a34', NARANJA = '#a8562a', AZUL = '#3d5a73', MORADO = '#5a4a7a', AMBAR = '#8a6a2e', VERDE = '#3f6b52';
const disco = (x, y, color, t) => `<circle cx="${x}" cy="${y}" r="13" fill="${color}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${t}</text>`;
const fila = (y, color, n, a, b) => `${disco(22, y, color, n)}
      <text x="44" y="${y - 2}" font-size="14.5" font-weight="700" fill="var(--ink)">${a}</text>
      <text x="44" y="${y + 16}" font-size="13.5" fill="var(--ink)">${b}</text>`;
// Árbol biliar en Y; la parte invadida va en color grueso.
const ye = (x, y, t, comun, union, der, izq) => {
  const s = (d, on) => `<path d="${d}" fill="none" stroke="${on ? ROJO : 'var(--ink-dim)'}" stroke-width="${on ? 11 : 5}" stroke-linecap="round"/>`;
  return s(`M${x} ${y + 50} V${y + 84}`, comun) + s(`M${x} ${y + 44} V${y + 50}`, union || comun) + s(`M${x} ${y + 44} L${x - 26} ${y + 14}`, der) + s(`M${x} ${y + 44} L${x + 26} ${y + 14}`, izq)
    + (union ? `<circle cx="${x}" cy="${y + 44}" r="8" fill="${ROJO}"/>` : '') + `<text x="${x}" y="${y + 108}" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">${t}</text>`;
};

export const figuras = {
  'mapa': {
    titulo: 'Dónde está el tumor: siete sitios',
    fuente: 'Rushbrook et al. 2023; Macarulla et al. 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 474" role="img" aria-labelledby="pb-mt pb-md">
      <title id="pb-mt">Sitios de los tumores del páncreas y de la vía biliar</title>
      <desc id="pb-md">Uno, intrahepático, dentro del hígado. Dos, perihiliar, donde se juntan los conductos. Tres, vesícula. Cuatro, conducto distal. Cinco, ámpula. Seis, cabeza del páncreas. Siete, cuerpo y cola.</desc>
      <path d="M20 34 C70 2 250 4 330 34 C340 60 300 78 262 84 C226 98 196 112 150 124 C96 138 40 128 26 96 Z" fill="${NARANJA}" opacity=".16" stroke="var(--ink-dim)"/>
      <text x="36" y="58" font-size="13.5" fill="var(--ink-dim)">Hígado</text>
      <path d="M150 52 L204 92 M262 48 L204 92 M204 92 V236 M168 152 C180 142 192 140 204 142" fill="none" stroke="${VERDE}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="146" cy="168" rx="20" ry="33" transform="rotate(28 146 168)" fill="${VERDE}" opacity=".35" stroke="${VERDE}" stroke-width="2"/>
      <path d="M150 192 C108 196 108 300 152 304 C178 306 206 304 222 300" fill="none" stroke="var(--ink-dim)" stroke-width="22" stroke-linecap="round" opacity=".28"/>
      <path d="M176 240 C186 202 246 198 292 206 C340 212 396 190 446 178 C464 176 466 198 450 206 C404 228 344 248 290 244 C258 242 246 282 206 284 C178 284 170 264 176 240 Z" fill="${AMBAR}" opacity=".32" stroke="${AMBAR}"/>
      <text x="336" y="262" font-size="13.5" fill="var(--ink-dim)">Páncreas</text>
      <text x="56" y="254" font-size="13.5" fill="var(--ink-dim)">Duodeno</text>
      <path d="M204 236 C200 250 176 254 160 254" fill="none" stroke="${VERDE}" stroke-width="7" stroke-linecap="round"/>
      ${disco(128, 42, MORADO, '1')}${disco(204, 92, MORADO, '2')}${disco(138, 172, AMBAR, '3')}${disco(204, 178, MORADO, '4')}${disco(156, 256, NARANJA, '5')}${disco(222, 256, ROJO, '6')}${disco(370, 214, ROJO, '7')}
      ${fila(336, MORADO, '1', 'Intrahepático', 'Masa, sin ictericia')}
      ${fila(380, MORADO, '2', 'Perihiliar', 'Ictericia; vesícula vacía')}
      ${fila(424, AMBAR, '3', 'Vesícula', 'Suele salir en la pieza')}
      <g transform="translate(236 0)">${fila(336, MORADO, '4', 'Distal', 'Como el de la cabeza')}
      ${fila(380, NARANJA, '5', 'Ámpula', 'Avisa pronto')}
      ${fila(424, ROJO, '6', 'Cabeza: ictericia', '')}
      ${fila(458, ROJO, '7', 'Cuerpo y cola: dolor', '')}</g>
    </svg>`
  },
  'bismuth': {
    titulo: 'Bismuth-Corlette: hasta dónde llega el tumor perihiliar',
    fuente: 'Macarulla et al. 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 214" role="img" aria-labelledby="pb-bt pb-bd">
      <title id="pb-bt">Clasificación de Bismuth-Corlette</title>
      <desc id="pb-bd">Tipo uno: conducto hepático común. Tipo dos: llega a la unión. Tipo tres a: además el conducto derecho. Tipo tres b: además el izquierdo. Tipo cuatro: los dos.</desc>
      ${ye(52, 14, 'I', 1, 0, 0, 0)}${ye(146, 14, 'II', 1, 1, 0, 0)}${ye(240, 14, 'IIIa', 1, 1, 1, 0)}${ye(334, 14, 'IIIb', 1, 1, 0, 1)}${ye(428, 14, 'IV', 1, 1, 1, 1)}
      <rect x="6" y="140" width="468" height="66" rx="8" fill="var(--panel)" stroke="var(--line)"/>
      <text x="20" y="166" font-size="14.5" font-weight="700" fill="var(--ink)">Se dibuja como lo ve el médico:</text>
      <text x="20" y="188" font-size="14" fill="var(--ink)">el conducto derecho del paciente está a la izquierda.</text>
    </svg>`
  },
  'ipmn': {
    titulo: 'IPMN: el conducto principal marca el riesgo',
    fuente: 'European Study Group 2018 (dibujo propio).',
    html: `<svg viewBox="0 0 480 296" role="img" aria-labelledby="pb-it pb-id">
      <title id="pb-it">Diámetro del conducto pancreático principal en un IPMN</title>
      <desc id="pb-id">Menos de 5 milímetros sin otros datos: vigilar. De 5 a 9.9: preocupa, pedir ultrasonido endoscópico y valorar cirugía. De 10 o más: operar si está apto. También se opera con ictericia, nódulo de 5 milímetros o más, masa sólida o citología positiva.</desc>
      ${[[52, 4, VERDE, 'Menos de 5 mm', 'Vigilar', 'A los 6 meses, luego cada año'], [118, 13, AMBAR, 'De 5 a 9.9 mm', 'Preocupa', 'Ultrasonido endoscópico; valorar cirugía'], [184, 26, ROJO, '10 mm o más', 'Operar', 'Si el paciente está apto']].map(([y, w, c, a, b, d]) => `<rect x="6" y="${y - 32}" width="468" height="58" rx="8" fill="var(--panel)" stroke="var(--line)"/>
      <path d="M22 ${y - 3} H110" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>
      <text x="138" y="${y - 8}" font-size="14.5" fill="var(--ink)">${a}: <tspan font-weight="700">${b}</tspan></text>
      <text x="138" y="${y + 13}" font-size="13.5" fill="var(--ink)">${d}</text>`).join('')}
      <text x="8" y="240" font-size="14.5" font-weight="700" fill="var(--ink)">Se opera también, sin importar el conducto, con:</text>
      <text x="8" y="262" font-size="13.5" fill="var(--ink)">ictericia, nódulo que brilla de 5 mm o más,</text>
      <text x="8" y="281" font-size="13.5" fill="var(--ink)">masa sólida o citología positiva.</text>
    </svg>`
  }
};
