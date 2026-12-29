// topics/constipacion/content.js - estreñimiento crónico del adulto, sus causas, sus urgencias y los problemas del ano que lo acompañan.
//
// FUENTES (base 1): 1 AGA-ACG 2023 (fármacos) · 2 Bharucha y Lacy 2020 · 3 Bharucha y Wald 2019 · 4 Bharucha 2026 (ano y recto) · 5 BDA 2025 (dieta)
//   6 Squeo 2024 (opioides) · 7 Portincasa 2025 (opioides) · 8 Bae 2024 (colitis estercorácea) · 9 Vanek 2023 (Ogilvie) · 10 WSES 2023 (vólvulo)
//   11 Xu 2022 (Parkinson) · 12 Mimura 2026 (adulto mayor) · 13 Kang 2021 (adulto mayor) · 14 Cochrane 2015 (embarazo) · 15 Salari 2024 (embarazo)
//   16 Ishibashi 2024 (embarazo) · 17 Cochrane 2020 (posparto)
//
// DISCREPANCIAS ENTRE FUENTES, y qué se eligió:
//   Estimulantes a largo plazo: [3] seguros, sin daño a los nervios del colon; [1] probablemente adecuado, faltan datos; [12] daño y tolerancia. Se dice que
//     no hay prueba de daño y que faltan estudios largos.
//   Disinergia: [2] (Roma IV) pide 2 de 4 pruebas; [4] acepta una. La calculadora muestra las dos lecturas.
//   Sen en el embarazo: [1] no lo recomienda (dato débil en animales); [14] los estimulantes funcionan mejor que la fibra, con más diarrea y dolor.
//   Fibra con opioides: [7] la contraindica en general; [6] acepta hasta 20 g al día. Se evita la fibra en polvo.
//   Agua: [2] no sirve beber más si no hay deshidratación; [5] pide acompañar la fibra con líquidos. No se contradicen.
//   Dosis: bisacodilo 5 mg [1] o 10 mg [3]; lactulosa 15 g [1] o 20 g [3]; sen 8,6 a 17,2 mg [1] o 17,2 a 34,4 mg [3]. Se usa la dosis inicial de [1].
//   Prevalencia: 8 a 12 % [1], cerca de 15 % [2], 16 % [3].
//
// HUECOS: no hay criterios validados para la colitis estercorácea [8]. No hay ensayos de osmóticos en el embarazo [14] ni datos firmes en el posparto [17].
// ERRORES VISTOS EN LAS FUENTES, sin copiar: [6] llama antraquinona al bisacodilo y [11] llama estimulante al polietilenglicol.
// NO SE DUPLICA: intestino irritable, estreñimiento por opioides en cáncer, y la imagen de Ogilvie y del vólvulo tienen su propio tema.

export const meta = { id: 'constipacion', titulo: 'Constipación', accent: '#6b5233' };

export const definicionText = `<p style="margin:0 0 14px;">Estar constipado o estreñido es <strong>evacuar poco o evacuar con dificultad</strong>: pujar mucho, heces duras o sentir que no se termina. Lo normal va de 3 veces al día a 3 por semana.</p>
<p style="margin:0 0 14px;">Es crónico cuando lleva al menos 6 meses. Afecta a cerca de 15 de cada 100 adultos, y a uno de cada tres mayores de 60 años.</p>
<p style="margin:0 0 14px;">Hay tres formas, y pueden juntarse: <strong>tránsito normal</strong>, <strong>tránsito lento</strong> y <strong>defecación disinérgica</strong>, en la que la persona aprieta el ano cuando debería relajarlo.</p>
<p style="margin:0;">Tres errores comunes: no hacer <strong>tacto rectal</strong>, subir laxantes sin buscar disinergia, y tomar por diarrea el escurrimiento de una <strong>impactación</strong>.</p>`;
export const definicionCite = [2, 3];

export const bibliografia = [
  'Chang L, Chey WD, Imdad A, Almario CV, Bharucha AE, Diem S, et al. American Gastroenterological Association-American College of Gastroenterology Clinical Practice Guideline: Pharmacological Management of Chronic Idiopathic Constipation. Gastroenterology. 2023;164(7):1086-1106. doi:10.1053/j.gastro.2023.03.214',
  'Bharucha AE, Lacy BE. Mechanisms, Evaluation, and Management of Chronic Constipation. Gastroenterology. 2020;158(5):1232-1249.e3. doi:10.1053/j.gastro.2019.12.034',
  'Bharucha AE, Wald A. Chronic Constipation. Mayo Clin Proc. 2019;94(11):2340-2357. doi:10.1016/j.mayocp.2019.01.031',
  'Bharucha AE, Knowles CH, Malcolm A. An Evidence-Based Practical Review on Common Benign Anorectal Disorders: Hemorrhoids, Anal Fissure, Dyssynergic Defecation, and Fecal Incontinence. Gastroenterology. 2026;170(1):50-69. doi:10.1053/j.gastro.2025.07.031',
  'Dimidi E, van der Schoot A, Barrett K, Farmer AD, Lomer MC, Scott SM, et al. British Dietetic Association Guidelines for the Dietary Management of Chronic Constipation in Adults. J Hum Nutr Diet. 2025;38(5):e70133. doi:10.1111/jhn.70133',
  'Squeo F, Celiberto F, Ierardi E, Russo F, Riezzo G, D\'Attoma B, et al. Opioid-induced Constipation: Old and New Concepts in Diagnosis and Treatment. J Neurogastroenterol Motil. 2024;30(2):131-142. doi:10.5056/jnm23144',
  'Portincasa P, Luglio CV, Sozzi S, Conforti C, Bitonto G, Papavero M, et al. Opioid-induced constipation in internal medicine: recognition and management pathways. Intern Emerg Med. 2025;20(6):1695-1704. doi:10.1007/s11739-025-04091-2',
  'Bae E, Tran J, Shah K. Stercoral colitis in the emergency department: a review of the literature. Int J Emerg Med. 2024;17(1):3. doi:10.1186/s12245-023-00578-x',
  'Vanek P, Urban O, Falt P. Percutaneous endoscopic cecostomy for management of Ogilvie\'s syndrome: a case series and literature review with an update on current guidelines (with video). Surg Endosc. 2023;37(10):8144-8153. doi:10.1007/s00464-023-10281-w',
  'Tian BWCA, Vigutto G, Tan E, van Goor H, Bendinelli C, Abu-Zidan F, et al. WSES consensus guidelines on sigmoid volvulus management. World J Emerg Surg. 2023;18(1):34. doi:10.1186/s13017-023-00502-x',
  'Xu J, Wang L, Chen X, Le W. New Understanding on the Pathophysiology and Treatment of Constipation in Parkinson\'s Disease. Front Aging Neurosci. 2022;14:917499. doi:10.3389/fnagi.2022.917499',
  'Mimura S, Morishita A, Kitaoka A, Sasaki K, Tai H, Yano R, et al. Constipation in Older Adults: Pathophysiology, Clinical Impact, and Management Strategies. Geriatrics (Basel). 2026;11(2):47. doi:10.3390/geriatrics11020047',
  'Kang SJ, Cho YS, Lee TH, Kim SE, Ryu HS, Kim JW, et al. Medical Management of Constipation in Elderly Patients: Systematic Review. J Neurogastroenterol Motil. 2021;27(4):495-512. doi:10.5056/jnm20210',
  'Rungsiprakarn P, Laopaiboon M, Sangkomkamhang US, Lumbiganon P, Pratt JJ. Interventions for treating constipation in pregnancy. Cochrane Database Syst Rev. 2015;2015(9):CD011448. doi:10.1002/14651858.CD011448.pub2',
  'Salari N, Mohamadi S, Hemmati M, Fallahi A, Rasoulpoor S, Zarei H, et al. Global prevalence of constipation during pregnancy: a systematic review and meta-analysis. BMC Pregnancy Childbirth. 2024;24(1):836. doi:10.1186/s12884-024-07057-y',
  'Ishibashi M, Hashimoto F, Kouchi Y, Imaizumi K, Ito F, Yasuda S. Evaluation and treatment of constipation in pregnancy: Examination using the Japanese version of the constipation evaluation scale. Fukushima J Med Sci. 2024;70(1):35-47. doi:10.5387/fms.2023-25',
  'Turawa EB, Musekiwa A, Rohwer AC. Interventions for preventing postpartum constipation. Cochrane Database Syst Rev. 2020;(8):CD011625. doi:10.1002/14651858.CD011625.pub3'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Se puede tratar sin más estudios',
      tituloB: 'Alarma o urgencia',
      compensada: 'Lleva años igual, sin sangre ni pérdida de peso, con exploración y biometría normales. Preguntar por el <strong>aspecto</strong> de las heces: orienta mejor que el número. Preguntar también si puja, si se ayuda con los dedos y qué fármacos toma.',
      descompensada: 'Sangre, anemia, pérdida de más de 10 % del peso, cambio reciente en mayores de 50 años o familiar con cáncer de colon: colonoscopia. <strong>Vómito, distensión y no expulsar gases</strong>: obstrucción hasta demostrar lo contrario.'
    },
    laboratorio: [
      { prueba: 'Biometría hemática', utilidad: 'La única que se pide a todos. La anemia obliga a colonoscopia.' },
      { prueba: 'TSH, calcio, glucosa, potasio y creatinina', utilidad: 'Solo si algo lo sugiere: piel seca, sed, diuréticos, enfermedad renal. Pedidos a todos casi nunca encuentran la causa.' },
      { prueba: 'Lactato y gasometría', utilidad: 'En la urgencia con dolor o distensión. Un lactato normal no descarta isquemia.' }
    ],
    no_invasivos: [
      { metodo: 'Tacto rectal', interpretacion: 'Busca heces impactadas, fisura, masa y rectocele. Al pujar, el ano debe relajarse y el periné bajar.', cutoff: 'El periné baja de 2 a 4 cm' },
      { metodo: 'Expulsión del balón', interpretacion: 'Se llena con 50 mL de agua y se expulsa sentado, en privado. Si tarda, apoya disinergia.', cutoff: 'Más de 1 minuto. Con sonda Foley: más de 2' },
      { metodo: 'Manometría del recto y el ano', interpretacion: 'Mide la fuerza del recto y si el ano se relaja al pujar.', cutoff: 'Se lee junto con el balón' },
      { metodo: 'Marcadores radiopacos', interpretacion: 'Mide el tránsito del colon. Se pide <strong>después</strong> de descartar disinergia.', cutoff: 'Lento: quedan 5 o más de 24 al quinto día' }
    ],
    imagen: [
      { modalidad: 'Colonoscopia', hallazgos: 'Solo con alarma o si le toca el tamizaje. El estreñimiento sin alarma no la necesita.' },
      { modalidad: 'Placa de abdomen', hallazgos: 'Útil en la urgencia y para contar marcadores. No sirve para diagnosticar el estreñimiento común.' },
      { modalidad: 'Defecografía', hallazgos: 'Cuando el balón y la manometría no coinciden, o se sospecha rectocele grande o prolapso.' },
      { modalidad: 'Tomografía con contraste', hallazgos: 'Ante dolor, fiebre, distensión o hipotensión: colitis estercorácea, vólvulo, obstrucción.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Cuatro preguntas, en este orden. <strong>¿Es una urgencia?</strong> Obstrucción, impactación o colon dilatado. <strong>¿Hay alarma?</strong> Colonoscopia. <strong>¿Hay una causa que quitar?</strong> Fármacos, tiroides, calcio, Parkinson. <strong>¿Ya falló el laxante?</strong> Entonces se estudian el recto y el ano, y al final el tránsito del colon.',
    escalas: [
      { nombre: 'Criterios de Roma IV (calculadora disponible)', componentes: 'Seis síntomas · tiempo · dolor · opioides', formula: '2 o más síntomas, con inicio hace 6 meses y presentes en los últimos 3.', interpretacion: 'Si además hay dolor cada semana ligado a evacuar, es intestino irritable.' },
      { nombre: 'El siguiente paso del tratamiento (calculadora disponible)', componentes: 'Lo que ya probó · opioides · riñón · embarazo · alarma', formula: 'Fibra, osmótico, estimulante, y después pruebas.', interpretacion: 'Obstrucción e impactación cambian el orden.' },
      { nombre: 'Defecación disinérgica (calculadora disponible)', componentes: 'Balón · manometría · defecografía · electromiografía', formula: 'Roma IV: 2 de 4 alteradas, con síntomas.', interpretacion: 'Una sola alterada: probable. Completar el estudio.' },
      { nombre: 'Tránsito del colon con marcadores (calculadora disponible)', componentes: 'Marcadores que quedan en la placa', formula: '5 o más de 24 al quinto día: lento.', interpretacion: 'Con tres tomas de 24: lento si quedan más de 68 sumando los días 4 y 7.' },
      { nombre: 'Índice de función intestinal (calculadora disponible)', componentes: 'Dificultad · vaciado incompleto · juicio de la persona', formula: 'Promedio de tres respuestas de 0 a 100.', interpretacion: '30 o más: hay estreñimiento por opioides que tratar. Bajar 12 puntos es mejoría real.' },
      { nombre: 'Colon dilatado sin obstrucción (calculadora disponible)', componentes: 'Diámetro del ciego · horas · peritonitis', formula: 'Más de 12 cm: descomprimir.', interpretacion: 'Con 12 cm o menos y sin isquemia: medidas generales por 48 a 72 horas.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Estreñimiento crónico: el primer estudio',
      color: '#6b5233',
      figura: 'heces-bristol',
      definicion: 'Dos o más de estos síntomas: pujar, heces duras, vaciado incompleto, bloqueo, ayudarse con los dedos o menos de 3 evacuaciones por semana.',
      fisiopatologia: 'El colon guarda y seca las heces. Después el recto empuja mientras el ano se relaja. Falla el avance, el vaciado o los dos.',
      epidemiologia: 'Cerca de 15 de cada 100 adultos. Es más común en mujeres: 1,5 por cada hombre.',
      factores_riesgo: ['Edad mayor', 'Mujer', 'Fármacos', 'Poca movilidad', 'Depresión', 'Enfermedad neurológica'],
      clinica: 'Preguntar qué entiende la persona por estreñimiento. El dolor que mejora o cambia al evacuar orienta a intestino irritable. El tacto rectal va siempre, salvo que haya un dolor que lo impida.',
      criterios_dx: 'Roma IV: 2 o más síntomas en más de 1 de cada 4 evacuaciones, con inicio hace 6 meses y presentes en los últimos 3. Sin heces blandas espontáneas y sin criterios de intestino irritable.',
      laboratorio: 'Biometría hemática. Lo demás, solo si algo lo sugiere: TSH, calcio, potasio, glucosa y creatinina.',
      imagen: 'Colonoscopia con alarma o si le toca el tamizaje.',
      dx_diferencial: 'Intestino irritable con estreñimiento: ver «Enfermedad inflamatoria intestinal e intestino irritable». Las dos se parecen mucho: 9 de cada 10 personas con intestino irritable cumplen también criterios de estreñimiento funcional.',
      tx_medico: 'Revisar fármacos. Ir al baño después de comer, sin prisa. Quien no está deshidratado no mejora solo por beber más agua.',
      tx_farmacologico: 'Fibra soluble o polietilenglicol, sin esperar más estudios si no hay alarma.',
      criterios_uci: 'Vómito, distensión, dolor intenso o fiebre.',
      criterios_tips: 'Los síntomas no distinguen el tránsito lento de la disinergia. Un tacto normal ayuda a descartar disinergia; uno anormal se confirma.',
      criterios_trasplante: 'Citar en 4 semanas. Si no mejoró, pasar al siguiente escalón.',
      pronostico: 'No acorta la vida, pero sí la calidad de vida. Un tercio cambia de diagnóstico entre funcional e intestino irritable.',
      algoritmo: ['Alarma y obstrucción', 'Fármacos y enfermedades', 'Tacto rectal', 'Biometría', 'Fibra o polietilenglicol', 'Revisar en 4 semanas']
    },
    {
      nombre: 'Tratamiento paso a paso',
      color: '#3f6b52',
      figura: 'escalera-laxantes',
      definicion: 'Orden para tratar el estreñimiento funcional: fibra, osmótico, estimulante y, si no basta, fármaco de receta.',
      fisiopatologia: 'La fibra soluble y los osmóticos retienen agua. Los estimulantes mueven el colon. Los secretagogos (lubiprostona, linaclotida, plecanatida) hacen que el intestino suelte líquido. La prucaloprida activa receptores de serotonina.',
      factores_riesgo: ['Fibra subida de golpe', 'Laxante tomado solo a ratos', 'Disinergia sin diagnosticar', 'Fármaco que estriñe y no se retiró'],
      clinica: 'Preguntar por la dosis real y los días. Muchas fallas son dosis bajas o tomas salteadas.',
      criterios_dx: 'Se prueba cada fármaco por 4 semanas antes de decir que falló.',
      laboratorio: 'Creatinina antes de dar magnesio. Electrolitos si el laxante causa diarrea.',
      tx_medico: 'Kiwi, 2 o 3 al día por 4 semanas: funciona como el psilio y molesta menos. La ciruela pasa también sirve. Los probióticos se pueden probar 4 semanas, sin cepa preferida.',
      tx_farmacologico: '<strong>1.</strong> Psilio: 5 g al día, subir cada semana hasta 10 a 15 g, con agua. <strong>2.</strong> Polietilenglicol, 17 g al día. Otras opciones: lactulosa 15 g u óxido de magnesio 400 a 500 mg. <strong>3.</strong> Bisacodilo, 5 mg al día, máximo 10; o sen, 8,6 a 17,2 mg al día. <strong>4.</strong> De receta: linaclotida 72 a 145 µg, plecanatida 3 mg, prucaloprida 2 mg al día, o lubiprostona 24 µg cada 12 horas.',
      criterios_uci: 'Magnesio con riñón enfermo: debilidad, somnolencia, bradicardia. Fosfato de sodio: daño renal, calcio bajo. Con obstrucción, ninguno.',
      criterios_tips: 'El docusato funciona menos que el psilio. La prucaloprida baja a 1 mg si la depuración es menor de 30 mL/min, y no se da en Crohn, colitis ulcerosa ni obstrucción: vigilar el ánimo. No se ha demostrado que los estimulantes dañen los nervios del colon, aunque faltan estudios largos.',
      criterios_trasplante: 'Si fallan el osmótico y el estimulante juntos: manometría y balón, no un quinto fármaco.',
      pronostico: 'Para que mejore una persona se trata a 2 con psilio, a 3 con polietilenglicol y a 6 con linaclotida o prucaloprida.',
      algoritmo: ['Quitar fármacos que estriñen', 'Psilio o kiwi, 4 semanas', 'Polietilenglicol diario', 'Sumar bisacodilo o sen', 'Pruebas del recto y el ano', 'Fármaco de receta']
    },
    {
      nombre: 'Defecación disinérgica',
      color: '#5a4a7a',
      figura: 'disinergia',
      definicion: 'Al pujar, el recto empuja poco o el ano no se relaja. Es un problema de coordinación, no del colon.',
      fisiopatologia: 'El músculo puborrectal debe soltarse para enderezar el paso. Si se contrae, la salida queda cerrada. Hasta la mitad tiene además tránsito lento, que suele mejorar al corregir la salida.',
      epidemiologia: 'Cerca de 19 casos nuevos por cada 100 000 personas al año. Es cinco veces más común en mujeres.',
      factores_riesgo: ['Mujer', 'Aguantar las ganas', 'Pujar mucho por años'],
      clinica: 'Pujo largo, sensación de bloqueo, ayuda con los dedos. Incluso las heces blandas cuestan trabajo. Los síntomas orientan, pero no bastan.',
      criterios_dx: 'Síntomas de estreñimiento más pruebas alteradas. Roma IV pide 2 de 4: balón, manometría, defecografía o electromiografía. Una revisión de 2026 acepta una sola.',
      laboratorio: 'No aplica',
      imagen: 'Defecografía si las otras pruebas no coinciden. Un rectocele menor de 4 cm es común en personas sanas. Importa el que mide más y no se vacía.',
      dx_diferencial: 'Rectocele grande, prolapso, cáncer de recto, fisura y tránsito lento.',
      tx_medico: 'Ir al baño 30 minutos después del desayuno, no más de 10 minutos. El banquito para los pies no tiene evidencia firme, pero tampoco daña.',
      tx_farmacologico: 'Laxante solo como apoyo. La biorretroalimentación fue mejor que el polietilenglicol y que el diazepam.',
      tx_intervencionista: '<strong>Biorretroalimentación</strong>, al menos 6 sesiones: se aprende a coordinar el pujo viendo la presión en una pantalla. No se recomiendan la toxina botulínica ni el estimulador del nervio sacro.',
      criterios_uci: 'No es una urgencia. Sí lo es la impactación que puede causar.',
      criterios_tips: 'Sospéchala antes de subir laxantes por tercera vez. No operar el colon sin haberla tratado.',
      criterios_trasplante: 'Reevaluar a los 3 meses de terapia.',
      pronostico: 'Mejoran de 70 a 80 de cada 100 con biorretroalimentación.',
      algoritmo: ['Falla el laxante', 'Tacto: ¿relaja al pujar?', 'Manometría y balón', 'No coinciden: defecografía', 'Biorretroalimentación, 6 sesiones', 'Si persiste: tránsito del colon']
    },
    {
      nombre: 'Tránsito lento',
      color: '#7a5a2e',
      definicion: 'El colon avanza despacio y no hay disinergia que lo explique.',
      fisiopatologia: 'Hay menos nervios y células marcapaso en el colon. Disminuyen las ondas que empujan y la respuesta a la comida.',
      factores_riesgo: ['Mujer joven', 'Opioides y anticolinérgicos', 'Diabetes', 'Parkinson', 'Esclerodermia'],
      clinica: 'Pocas ganas de evacuar, evacuaciones muy espaciadas y distensión. Responde poco a la fibra.',
      criterios_dx: 'Quedan 5 o más de 24 marcadores en la placa del quinto día. Con el método de tres tomas: más de 68, sumando los días 4 y 7. Antes hay que descartar disinergia.',
      laboratorio: 'TSH, calcio, potasio y glucosa si hay datos que los sugieran.',
      imagen: 'Placa simple para contar marcadores. Suspender antes los fármacos que mueven o frenan el colon.',
      dx_diferencial: 'Disinergia, fármacos, hipotiroidismo y pseudoobstrucción crónica.',
      tx_medico: 'No insistir con más fibra: aumenta la distensión.',
      tx_farmacologico: 'Osmótico diario y un estimulante. Si no basta: linaclotida, plecanatida, lubiprostona o prucaloprida.',
      tx_intervencionista: 'Quitar el colon y unir el íleon al recto, solo en casos muy escogidos: sin disinergia, con todo lo demás probado y sin que el dolor sea lo principal.',
      criterios_uci: 'Distensión con vómito.',
      criterios_tips: 'La biorretroalimentación normaliza el tránsito en 65 % si hay disinergia, y solo en 8 % si no la hay.',
      criterios_trasplante: 'Centro con experiencia antes de operar. Informar que puede quedar diarrea, dolor o distensión.',
      pronostico: 'Tras la cirugía, 86 % mejora al año. Se complica de 20 a 30 %, y 18 % sigue estreñido.',
      algoritmo: ['Descartar disinergia', 'Suspender fármacos', 'Marcadores', 'Osmótico y estimulante', 'Fármaco de receta', 'Cirugía: excepción']
    },
    {
      nombre: 'Estreñimiento que no mejora',
      color: '#a8562a',
      definicion: 'Sigue igual después de 4 semanas con cada fármaco, bien tomado, o de 3 meses de terapia del piso pélvico.',
      fisiopatologia: 'Lo más común es una disinergia que no se buscó, un fármaco que sigue estriñendo o dosis cortas.',
      factores_riesgo: ['Disinergia sin estudiar', 'Opioides', 'Dosis bajas', 'Ansiedad o depresión', 'Trastorno alimentario'],
      clinica: 'Repasar qué tomó, cuánto y por cuántos días. Repetir el tacto rectal: puede haber impactación.',
      criterios_dx: 'Se confirma con pruebas, en orden: manometría y balón, defecografía si no coinciden, y tránsito del colon al final.',
      laboratorio: 'Biometría. TSH, calcio y electrolitos si no se han medido y hay sospecha.',
      imagen: 'Colonoscopia si apareció alarma. Defecografía si se sospecha rectocele o prolapso.',
      dx_diferencial: 'Intestino irritable, trastorno alimentario, pseudoobstrucción crónica y Hirschsprung del adulto. Un reflejo normal entre recto y ano descarta Hirschsprung.',
      tx_medico: 'Irrigación por el recto en casa: dos de cada tres quedan satisfechos.',
      tx_farmacologico: 'Combinar fármacos que actúan distinto, por ejemplo osmótico con prucaloprida o con linaclotida. Supositorio de bisacodilo 30 minutos después del desayuno.',
      tx_intervencionista: 'No se recomiendan el estimulador del nervio sacro ni la toxina botulínica.',
      criterios_uci: 'Dolor continuo, vómito o distensión.',
      criterios_tips: 'Si el dolor o la distensión son lo principal, la cirugía no los quita.',
      criterios_trasplante: 'Gastroenterología con laboratorio de motilidad.',
      pronostico: 'Depende de la causa: la disinergia tratada tiene el mejor.',
      algoritmo: ['Revisar dosis y apego', 'Tacto rectal', 'Manometría y balón', 'Tránsito', 'Combinar fármacos', 'Centro de motilidad']
    },
    {
      nombre: 'Estreñimiento por enfermedades',
      color: '#3d5a73',
      definicion: 'El estreñimiento es síntoma de otra cosa: una obstrucción, una hormona, un electrolito, un nervio o un músculo.',
      fisiopatologia: 'Se tapa el paso, se frena el músculo o se pierde la señal del nervio.',
      epidemiologia: 'Es mucho menos común que el funcional. Por eso no se busca a ciegas.',
      factores_riesgo: ['Diuréticos: potasio y magnesio bajos', 'Calcio alto', 'Enfermedad renal', 'Diabetes de años', 'Lesión de médula, esclerosis múltiple, infarto cerebral', 'Esclerodermia y amiloidosis'],
      clinica: 'Piel seca y cansancio (tiroides). Sed y confusión (calcio). Debilidad (potasio). Anestesia en silla de montar o retención de orina (médula o cola de caballo). Heces delgadas de inicio reciente con anemia (cáncer).',
      criterios_dx: 'Dos datos: una enfermedad que lo explica y un inicio que coincide. La obstrucción se descarta primero.',
      laboratorio: 'Dirigido: TSH, calcio, potasio, magnesio, glucosa y creatinina.',
      imagen: 'Colonoscopia con alarma. Resonancia de columna urgente si hay datos de médula.',
      dx_diferencial: 'Cáncer de colon, estrechez por divertículos o isquemia, compresión desde fuera.',
      tx_medico: 'Tratar la causa. Mientras, el mismo laxante que en cualquier persona.',
      tx_farmacologico: 'Polietilenglicol diario. Con enfermedad renal, ni magnesio ni fosfato de sodio.',
      criterios_uci: 'Calcio muy alto, compresión de médula u obstrucción.',
      criterios_tips: 'Pedir TSH y calcio a todos casi nunca encuentra la causa. Con un dato que lo sugiera, sí.',
      criterios_trasplante: 'Repetir la evaluación al corregir la causa.',
      pronostico: 'Mejora si la causa se corrige. En las enfermedades neurológicas suele quedarse.',
      algoritmo: ['Descartar obstrucción', 'Buscar pistas', 'Laboratorio dirigido', 'Tratar la causa', 'Laxante mientras tanto']
    },
    {
      nombre: 'Estreñimiento por fármacos',
      color: '#8a6a2e',
      definicion: 'Empezó o empeoró después de un fármaco nuevo o de subir una dosis.',
      fisiopatologia: 'Los anticolinérgicos y opioides frenan el músculo. Los diuréticos quitan agua y potasio. El calcioantagonista relaja el colon.',
      factores_riesgo: ['Opioides', 'Antidepresivos tricíclicos y otros anticolinérgicos', 'Verapamilo y otros calcioantagonistas', 'Hierro oral', 'Antiácidos con calcio o aluminio', 'Ondansetrón', 'Anticonvulsivos', 'Antiparkinsonianos', 'Colestiramina', 'Diuréticos'],
      clinica: 'Anotar la fecha de cada fármaco y la del síntoma. Preguntar por lo que se compra sin receta: hierro, antiácidos, antihistamínicos.',
      criterios_dx: 'El tiempo coincide y mejora al suspender o cambiar el fármaco.',
      laboratorio: 'Potasio y magnesio si toma diuréticos.',
      dx_diferencial: 'La enfermedad por la que toma el fármaco: Parkinson, depresión, dolor por cáncer.',
      tx_medico: 'Suspender, cambiar o bajar la dosis. Una misma persona suele tomar varios: ver «Polifarmacia y deprescripción».',
      tx_farmacologico: 'Si no se puede suspender: polietilenglicol diario, y un estimulante si no basta. La fibra ayuda poco aquí.',
      criterios_uci: 'Distensión con anticolinérgicos u opioides: puede ser pseudoobstrucción.',
      criterios_tips: 'Evita la cascada: un laxante para el efecto de un fármaco que ya no hace falta.',
      criterios_trasplante: 'Revisar toda la lista en cada consulta.',
      pronostico: 'Bueno si se puede retirar.',
      algoritmo: ['Lista completa con fechas', '¿Se puede suspender?', 'Cambiar por otro', 'Laxante si debe seguir']
    },
    {
      nombre: 'Estreñimiento por opioides',
      color: '#6b4a2e',
      definicion: 'Aparece o empeora al empezar, cambiar o subir un opioide. No se crea tolerancia: sigue mientras siga el opioide.',
      fisiopatologia: 'El opioide actúa en los receptores del intestino: frena el avance, seca las heces y aprieta el esfínter.',
      epidemiologia: 'Entre 40 y 90 de cada 100 personas que toman opioides, según la serie.',
      factores_riesgo: ['Dosis alta', 'Edad mayor', 'Reposo', 'Otros fármacos que estriñen'],
      clinica: 'Preguntarlo en cada visita: mucha gente deja el opioide por esto y no lo dice.',
      criterios_dx: 'Dos o más síntomas de estreñimiento ligados al opioide, sin esperar 6 meses. Índice de función intestinal de 30 o más.',
      laboratorio: 'Los análisis casi nunca ayudan. Calcio, TSH y electrolitos si se sospecha otra causa.',
      imagen: 'Solo si se sospecha obstrucción o hay alarma.',
      dx_diferencial: 'Impactación, obstrucción por tumor, calcio alto y disinergia.',
      tx_medico: 'Dar el laxante desde el primer día. Buprenorfina, tapentadol y fentanilo en parche estriñen menos.',
      tx_farmacologico: 'Polietilenglicol o un estimulante, a diario. No responde: antagonista periférico. <strong>Naloxegol</strong> 25 mg al día (12,5 mg con daño renal moderado o grave), <strong>naldemedina</strong> 0,2 mg al día, o <strong>metilnaltrexona</strong> subcutánea, 8 mg al día hasta 62 kg y 12 mg al día de más de 62 a 114 kg.',
      criterios_uci: 'Dolor intenso tras el antagonista periférico: pensar en perforación.',
      criterios_tips: 'El antagonista periférico está prohibido si hay obstrucción o tumor que pueda causarla. Al iniciarlo, suspender o bajar el laxante. El naloxegol y la naldemedina chocan con inhibidores potentes de CYP3A4, como claritromicina o ketoconazol. La fibra en polvo puede empeorar la distensión.',
      criterios_trasplante: 'Revisar a la semana, luego cada 2 semanas, y decidir a las 4 si sirve. En cáncer, ver «Cuidados de soporte y control de síntomas en cáncer».',
      pronostico: 'Bajar 12 puntos en el índice es una mejoría que la persona nota.',
      algoritmo: ['Laxante desde el día 1', 'Índice a las 2 semanas', 'Tacto y descartar obstrucción', 'Osmótico más estimulante', 'Antagonista periférico', 'Reevaluar a las 4 semanas']
    },
    {
      nombre: 'Enfermedad de Parkinson',
      color: '#4f5f7a',
      definicion: 'El estreñimiento es uno de sus síntomas más comunes y puede aparecer 10 años antes que el temblor.',
      fisiopatologia: 'La enfermedad daña también los nervios del intestino. Se suman la disinergia, el poco movimiento y los fármacos.',
      epidemiologia: 'Afecta a más de 80 de cada 100 personas con Parkinson.',
      factores_riesgo: ['Enfermedad avanzada', 'Anticolinérgicos', 'Poca actividad', 'Beber poco'],
      clinica: 'Heces duras, pujo y vaciado incompleto. Si la levodopa «ya no hace efecto», preguntar por el estreñimiento.',
      criterios_dx: 'Los mismos criterios de Roma IV. Buscar siempre disinergia, porque es frecuente.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Efecto de los fármacos, pseudoobstrucción y vólvulo.',
      tx_medico: 'Movimiento, líquidos con la fibra y horario fijo para ir al baño. Retirar anticolinérgicos si se puede.',
      tx_farmacologico: 'Los mismos laxantes que en otras personas: polietilenglicol primero. Si no basta, lubiprostona o prucaloprida.',
      criterios_uci: 'Distensión rápida: vólvulo o pseudoobstrucción.',
      criterios_tips: 'El intestino lento retrasa la absorción de la levodopa. Tratar el estreñimiento puede mejorar el movimiento.',
      criterios_trasplante: 'Revisarlo en cada consulta. Si hay náusea, no dar metoclopramida: empeora el Parkinson.',
      pronostico: 'Es para toda la vida, pero se controla.',
      algoritmo: ['Preguntar en cada visita', 'Quitar anticolinérgicos', 'Polietilenglicol diario', 'Buscar disinergia', 'Fármaco de receta']
    },
    {
      nombre: 'Adulto mayor y persona hospitalizada',
      color: '#5a4e7c',
      definicion: 'Aquí el estreñimiento puede mostrarse como confusión, falta de apetito, agitación o retención de orina.',
      fisiopatologia: 'Se juntan reposo, fármacos, menos fuerza para pujar, menos sed y baños difíciles de alcanzar. Evacuar acostado en el cómodo endereza mal el paso.',
      epidemiologia: 'Cerca de 33 de cada 100 personas de 60 años o más.',
      factores_riesgo: ['Más de 48 horas en cama', 'Opioides y anticolinérgicos', 'Sarcopenia', 'Demencia', 'Depender de alguien para ir al baño', 'Comer y beber poco'],
      clinica: 'Quien tiene demencia quizá no se queje. Revisar el registro de evacuaciones y hacer tacto rectal ante todo cambio de conducta.',
      criterios_dx: 'Los mismos de Roma IV si puede contestar. Si no: días sin evacuar, heces duras y tacto rectal.',
      laboratorio: 'Biometría. Creatinina antes de dar magnesio. Calcio, potasio y TSH si algo lo sugiere.',
      imagen: 'Tomografía si hay dolor, fiebre o distensión: el abdomen puede engañar.',
      dx_diferencial: 'Impactación, pseudoobstrucción, vólvulo y delirium de otra causa.',
      tx_medico: 'Sentarlo en el inodoro o en una silla con cómodo, después del desayuno, con los pies apoyados y en privado. Levantarlo cada día.',
      tx_farmacologico: 'Polietilenglicol: el mejor estudiado, seguro al menos 6 meses. Evitar magnesio con riñón enfermo y enemas de fosfato.',
      criterios_uci: 'Fiebre, hipotensión o abdomen distendido: colitis estercorácea hasta demostrar lo contrario.',
      criterios_tips: 'Anotar las evacuaciones en la hoja de enfermería. Si se inicia un opioide, se inicia un laxante.',
      criterios_trasplante: 'Dejar el plan de laxantes en la nota de alta.',
      pronostico: 'Se asocia a delirium y a más reingresos en 90 días.',
      algoritmo: ['Registrar evacuaciones', 'Tacto rectal', 'Quitar fármacos', 'Sentarlo y levantarlo', 'Polietilenglicol', 'Dolor o fiebre: tomografía']
    },
    {
      nombre: 'Embarazo y posparto',
      color: '#a0455a',
      definicion: 'Muy frecuente en el embarazo y en las primeras semanas después del parto.',
      fisiopatologia: 'La progesterona frena el intestino, el útero comprime, y se suman el hierro oral y el reposo. Después del parto pesan el dolor y el miedo a evacuar.',
      epidemiologia: 'Cerca de 32 de cada 100 embarazadas, y más en el segundo trimestre.',
      factores_riesgo: ['Hierro oral', 'Poca fibra', 'Reposo', 'Hemorroides', 'Desgarro o episiotomía'],
      clinica: 'Vigilar hemorroides y fisura. El dolor intenso, el vómito o el sangrado abundante no se atribuyen al estreñimiento.',
      criterios_dx: 'Por síntomas, con los mismos de Roma IV, sin esperar 6 meses para tratar.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Obstrucción, vólvulo, apendicitis y trabajo de parto prematuro.',
      tx_medico: 'Más fibra en la comida: suma cerca de 2 evacuaciones por semana. Agua y caminar.',
      tx_farmacologico: 'Fibra soluble primero. Si no basta, lactulosa, 15 g al día. El polietilenglicol y el óxido de magnesio se usan: en 211 embarazadas no hubo diferencias en los resultados del bebé. Los estimulantes funcionan mejor que la fibra, pero dan más dolor y diarrea.',
      criterios_uci: 'Dolor continuo, vómito, fiebre o contracciones.',
      criterios_tips: 'La guía AGA-ACG no recomienda el sen en el embarazo, por datos débiles en animales. El magnesio, con cuidado. Los ensayos son pocos y pequeños.',
      criterios_trasplante: 'Preguntar en la visita posparto. Para prevenirlo después del parto no hay evidencia suficiente de ningún laxante; el sen dio más cólicos.',
      pronostico: 'Suele ceder después del parto.',
      algoritmo: ['Descartar urgencia', 'Fibra y agua', 'Revisar el hierro', 'Lactulosa', 'Estimulante: solo de rescate']
    },
    {
      nombre: 'Impactación fecal',
      color: '#8c2e3a',
      definicion: 'Una masa de heces duras que la persona no puede expulsar, casi siempre en el recto.',
      fisiopatologia: 'Las heces líquidas de arriba se cuelan alrededor de la masa y salen solas. Parece diarrea.',
      epidemiologia: 'En asilos, casi la mitad de los residentes ha tenido una.',
      factores_riesgo: ['Asilo o cama', 'Demencia', 'Opioides', 'Anticolinérgicos y antipsicóticos', 'Lesión de médula', 'Exceso de fibra con opioides'],
      clinica: 'Escurrimiento de heces líquidas, incontinencia nueva, confusión, retención de orina, náusea o distensión.',
      criterios_dx: 'Tacto rectal con heces duras que llenan el recto. Un recto vacío no la descarta: la masa puede estar más arriba.',
      laboratorio: 'Biometría y lactato si hay dolor, fiebre o hipotensión, para buscar colitis estercorácea.',
      imagen: 'Tomografía si hay dolor, fiebre, distensión, o si el recto está vacío y la sospecha sigue.',
      dx_diferencial: 'Diarrea infecciosa, cáncer de recto, obstrucción y pseudoobstrucción.',
      tx_medico: 'Desimpactación con el dedo, con lubricante, por partes y con analgesia. Ayunar si hay dolor abdominal.',
      tx_farmacologico: 'Enema o supositorio para lo que quede, y después polietilenglicol diario. No dar loperamida.',
      tx_intervencionista: 'Extracción por endoscopia o en quirófano si no se logra.',
      criterios_uci: 'Peritonitis, sepsis o sangrado abundante.',
      criterios_tips: 'Toda «diarrea» nueva en una persona encamada lleva tacto rectal. No usar enemas de fosfato con riñón enfermo ni en adultos mayores frágiles.',
      criterios_trasplante: 'Laxante diario y revisión de fármacos desde ese día: vuelve con frecuencia.',
      pronostico: 'Bueno si se resuelve a tiempo. La complicación grave es la colitis estercorácea.',
      algoritmo: ['Tacto rectal', '¿Fiebre o dolor? Tomografía', 'Extracción con el dedo', 'Enema', 'Polietilenglicol diario', 'Quitar la causa']
    },
    {
      nombre: 'Colitis estercorácea',
      color: '#7a2e2e',
      definicion: 'La masa de heces aprieta la pared del colon, le quita sangre y la ulcera. Puede perforarla.',
      fisiopatologia: 'La presión dentro del colon supera la de los capilares. La lesión aparece sobre todo en el sigmoides y en su unión con el recto.',
      epidemiologia: 'Mediana de 76 años. También ocurre en jóvenes con enfermedades que los predisponen.',
      factores_riesgo: ['Estreñimiento crónico', 'Encamado o en asilo', 'Demencia', 'Opioides', 'Impactación previa'],
      clinica: '<strong>El 60 % no refiere dolor</strong>, y más de una cuarta parte no tiene dolor al palpar. Puede llegar con confusión, distensión o sepsis.',
      criterios_dx: 'No hay criterios validados. Se diagnostica con tomografía: masa de heces, colon dilatado, pared gruesa y grasa inflamada alrededor.',
      laboratorio: 'Biometría, lactato y cultivos. Muchos no tienen fiebre ni leucocitos altos: no la descartan.',
      imagen: 'Tomografía con contraste. Aire libre o absceso indican perforación. La placa solo muestra el aire en 3 de cada 10.',
      dx_diferencial: 'Diverticulitis, isquemia del colon, cáncer perforado y pseudoobstrucción.',
      tx_medico: 'Ayuno, líquidos y desimpactación con el dedo, con enema o por endoscopia. Suspender opioides.',
      tx_farmacologico: 'Antibiótico si hay fiebre, leucocitos o lactato altos. Con perforación: amplio espectro, contra gramnegativos y anaerobios.',
      tx_intervencionista: 'Perforación: cirugía urgente, por lo común quitar el segmento y dejar colostomía (Hartmann).',
      criterios_uci: 'Perforación, sepsis o hipotensión.',
      criterios_tips: 'Llamar pronto a cirugía, aunque parezca leve.',
      criterios_trasplante: 'Laxante diario al alta y revisar los fármacos.',
      pronostico: 'Con perforación muere cerca de uno de cada tres. Menos si se opera (32 %) que si no (47 %).',
      algoritmo: ['Sospechar en encamados', 'Tomografía con contraste', 'Líquidos y ayuno', 'Desimpactar si no hay perforación', 'Antibiótico si hay sepsis', 'Perforación: quirófano']
    },
    {
      nombre: 'Pseudoobstrucción aguda del colon (Ogilvie)',
      color: '#4a5a6a',
      definicion: 'El colon se dilata y se detiene sin nada que lo tape, casi siempre en personas ya hospitalizadas.',
      fisiopatologia: 'Se desequilibran los nervios que mueven el colon. El ciego es lo que más se estira y donde se perfora.',
      epidemiologia: 'Cerca de 100 por cada 100 000 ingresos.',
      factores_riesgo: ['Cirugía o trauma reciente', 'Opioides y anticolinérgicos', 'Potasio o magnesio bajos', 'Infección grave', 'Parkinson'],
      clinica: 'Distensión grande con dolor, náusea y vómito. Puede haber heces líquidas.',
      criterios_dx: 'Colon dilatado en la tomografía, sin obstrucción mecánica. Medir el ciego. Ver también «Radiografía de abdomen y tomografía básica».',
      laboratorio: 'Potasio, calcio, magnesio, creatinina, biometría y lactato: buscan una causa que se pueda corregir.',
      imagen: 'Tomografía al inicio. Después, placas seriadas para seguir el diámetro.',
      dx_diferencial: 'Obstrucción mecánica, vólvulo y megacolon tóxico por <em>Clostridioides difficile</em>.',
      tx_medico: 'Ciego de 12 cm o menos y sin isquemia: 48 a 72 horas de ayuno, sondas nasogástrica y rectal, corregir electrolitos, cambios de posición y quitar fármacos.',
      tx_farmacologico: 'Neostigmina, 2 a 5 mg por vena en una dosis, con monitor y atropina a la mano. No dar si hay obstrucción intestinal o urinaria. Al resolver: polietilenglicol para que no vuelva.',
      tx_intervencionista: 'Colonoscopia para sacar el aire si el ciego mide más de 12 cm, si pasan de 4 a 6 días o si falla lo anterior. Cirugía con isquemia o perforación.',
      criterios_uci: 'Ciego de más de 12 cm, peritonitis o necesidad de neostigmina.',
      criterios_tips: 'No dar laxantes ni preparación oral mientras el colon está dilatado.',
      criterios_trasplante: 'Vigilar después de descomprimir: puede volver hasta en la mitad.',
      pronostico: 'Depende de actuar antes de la isquemia.',
      algoritmo: ['Tomografía sin obstrucción', '¿Peritonitis? Cirugía', 'Medidas generales 48 a 72 h', 'Neostigmina con monitor', 'Colonoscopia', 'Polietilenglicol al resolver']
    },
    {
      nombre: 'Vólvulo de sigmoides',
      color: '#7a4363',
      definicion: 'El sigmoides gira sobre sí mismo, se cierra y puede perder el riego.',
      fisiopatologia: 'Un sigmoides largo y lleno, con base estrecha, gira con facilidad. El estreñimiento de años lo alarga.',
      factores_riesgo: ['Edad mayor', 'Estreñimiento crónico', 'Enfermedad neurológica o psiquiátrica', 'Vivir en asilo', 'Vólvulo previo'],
      clinica: 'Dolor, estreñimiento y distensión. El vómito es tardío. Hasta 4 de cada 10 cuentan episodios previos.',
      criterios_dx: 'Placa con imagen de grano de café. Si hay duda o se sospecha isquemia: tomografía. La imagen está en «Radiografía de abdomen y tomografía básica».',
      laboratorio: 'Biometría, electrolitos, función renal, gasometría y lactato. Un lactato normal no descarta isquemia.',
      imagen: 'Placa primero. La tomografía confirma y muestra el remolino del mesenterio.',
      dx_diferencial: 'Pseudoobstrucción, cáncer de sigmoides y vólvulo del ciego.',
      tx_medico: 'Ayuno, sonda nasogástrica si vomita y corregir electrolitos.',
      tx_farmacologico: 'Líquidos por vena de inmediato. Antibiótico de amplio espectro si se sospecha isquemia. Los laxantes no lo resuelven.',
      tx_intervencionista: 'Sin isquemia ni perforación: destorcer con endoscopio flexible y dejar una sonda. Funciona de 60 a 95 %. Después, quitar el sigmoides en el mismo ingreso.',
      criterios_uci: 'Peritonitis, choque o mucosa negra en la endoscopia: cirugía inmediata.',
      criterios_tips: 'Destorcer no es curar: sin cirugía vuelve en 43 a 75 %.',
      criterios_trasplante: 'No dar de alta sin plan con cirugía.',
      pronostico: 'Bueno si se destuerce antes de la isquemia.',
      algoritmo: ['Placa', 'Tomografía si hay duda', '¿Isquemia? Cirugía', 'Destorcer con endoscopio', 'Dejar sonda', 'Operar en el mismo ingreso']
    },
    {
      nombre: 'Fisura anal',
      color: '#8a4a5e',
      definicion: 'Una herida en la orilla del ano. Es aguda si lleva menos de 6 semanas.',
      fisiopatologia: 'La heces dura la abre. El esfínter se aprieta por el dolor, llega menos sangre y no cierra.',
      factores_riesgo: ['Heces duras', 'Diarrea', 'Embarazo y parto', 'Enfermedad inflamatoria intestinal'],
      clinica: 'Dolor intenso al evacuar, como un corte, que puede durar horas. Poca sangre roja en el papel. La persona aguanta las ganas y empeora.',
      criterios_dx: 'Se ve al separar los glúteos: 85 a 90 % está en la línea media de atrás y 10 a 15 % en la de adelante. No insistir con el tacto ni la anoscopia si duele.',
      laboratorio: 'Fuera de la línea media, buscar causa: VIH, sífilis y tuberculosis.',
      dx_diferencial: 'Hemorroide trombosada, absceso, Crohn, leucemia y cáncer del ano.',
      tx_medico: 'Ablandar las heces y baños de asiento tibios, 15 minutos dos veces al día.',
      tx_farmacologico: 'Crónica: pomada de diltiazem o nifedipino, dos veces al día por 8 semanas. La nitroglicerina en pomada cicatriza a 60 de cada 100, pero duele la cabeza en más de la mitad.',
      tx_intervencionista: 'Si falla a las 8 semanas: toxina botulínica o cortar parte del esfínter interno, que cicatriza cerca de 90 %. La fisura aguda no se opera.',
      criterios_uci: 'Fiebre con dolor continuo: buscar un absceso.',
      criterios_tips: 'Fisura fuera de la línea media, múltiple o que no duele: biopsia.',
      criterios_trasplante: 'Seguir con fibra después de sanar: vuelve en 16 %, contra 60 % sin ella.',
      pronostico: 'La mayoría de las agudas sana solo con ablandar las heces.',
      algoritmo: ['Mirar, sin forzar el tacto', '¿Línea media?', 'Ablandar heces y asientos', 'Pomada 8 semanas', 'Toxina o cirugía', 'Fibra para siempre']
    },
    {
      nombre: 'Hemorroides',
      color: '#a04040',
      definicion: 'Cojines de vasos del ano que se agrandan, sangran o se salen.',
      fisiopatologia: 'El pujo repetido estira lo que los sostiene. Las internas no duelen. Las externas duelen si se trombosan.',
      factores_riesgo: ['Pujar', 'Estar mucho tiempo en el inodoro', 'Embarazo', 'Edad mayor'],
      clinica: 'Sangre roja al final de la evacuación, sin dolor. Bulto, humedad o comezón. Dolor intenso: trombosis externa, estrangulación u otra causa, como fisura.',
      criterios_dx: 'Se ven en la inspección o con anoscopia. Grado I: sangra y no sale. II: sale y regresa sola. III: hay que meterla. IV: no regresa.',
      laboratorio: 'No aplica',
      imagen: 'Colonoscopia si hay alarma, anemia o tamizaje pendiente.',
      dx_diferencial: 'Cáncer colorrectal, fisura, prolapso del recto y várices del recto en la cirrosis.',
      tx_medico: 'Fibra, no pujar y no quedarse sentado en el inodoro. Baños de asiento para la molestia.',
      tx_farmacologico: 'Fibra soluble: baja los síntomas y el sangrado. Las pomadas alivian, con poca evidencia.',
      tx_intervencionista: 'Grado I y II que sigue sangrando: ligadura con banda. Grado III y IV: cirugía. Trombosada externa con dolor intenso: extirparla en las primeras 48 a 72 horas; después, medidas generales.',
      criterios_uci: 'Estrangulada, o fiebre y retención de orina después de una ligadura.',
      criterios_tips: 'No culpar a las hemorroides del sangrado sin pensar en cáncer. No poner bandas a quien toma warfarina o tiene hipertensión portal. La trombosada se extirpa, no solo se abre.',
      criterios_trasplante: 'Cirugía si sangra pese a la fibra y las bandas.',
      pronostico: 'La cirugía duele más que la banda, pero vuelven menos.',
      algoritmo: ['Mirar y tacto', '¿Alarma? Colonoscopia', 'Fibra y no pujar', 'Banda en grado I y II', 'Cirugía en grado III y IV']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el hospital se previene desde el ingreso. En la consulta se revisa cada 4 semanas hasta controlarlo.',
    parametros: [
      'Evacuaciones anotadas cada día, con su aspecto',
      'Tacto rectal si pasan 3 días sin evacuar o hay escurrimiento',
      'Lista de fármacos: opioides, anticolinérgicos, hierro, calcioantagonistas',
      'Potasio, magnesio y creatinina si usa laxantes a diario y está frágil',
      'Con opioides: índice de función intestinal a las 2 semanas',
      'Con colon dilatado: diámetro del ciego con placas seriadas'
    ],
    criterios_uci_general: 'Peritonitis, hipotensión, ciego de más de 12 cm, vólvulo o datos de isquemia. No dar laxantes hasta descartar obstrucción.',
    criterios_tips_general: 'Antes de cambiar de fármaco, tres preguntas: ¿tomó la dosis completa por 4 semanas?, ¿sigue con algo que estriñe?, ¿ya se buscó disinergia?',
    criterios_trasplante_general: 'Gastroenterología: falla del osmótico con estimulante, sospecha de disinergia o alarma. Cirugía: vólvulo, perforación, hemorroides grado III y IV.',
    prevencion: 'Iniciar un laxante junto con todo opioide. Levantar pronto a quien está en cama. Subir la fibra poco a poco y con agua. Ir al baño después del desayuno y no aguantar las ganas.'
  }
};

export const compCites = {
  'Estreñimiento crónico: el primer estudio': { definicion: [2], epidemiologia: [2], factores_riesgo: [2, 3], clinica: [2], criterios_dx: [2], laboratorio: [2, 3], imagen: [2], dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [1, 2], criterios_tips: [2], pronostico: [2], algoritmo: [2, 3] },
  'Tratamiento paso a paso': { fisiopatologia: [1], criterios_dx: [2], laboratorio: [1], tx_medico: [5], tx_farmacologico: [1, 2], criterios_uci: [2], criterios_tips: [1, 2, 3], criterios_trasplante: [2], pronostico: [2], algoritmo: [1, 2, 5] },
  'Defecación disinérgica': { definicion: [2, 4], fisiopatologia: [2], epidemiologia: [4], clinica: [2, 4], criterios_dx: [2, 4], imagen: [2, 4], tx_medico: [4], tx_farmacologico: [2], tx_intervencionista: [2, 4], criterios_tips: [2], pronostico: [4], algoritmo: [2, 4] },
  'Tránsito lento': { fisiopatologia: [2], criterios_dx: [2, 3], laboratorio: [2], imagen: [2], tx_medico: [2], tx_farmacologico: [1, 2], tx_intervencionista: [2], criterios_tips: [2], pronostico: [2], algoritmo: [2] },
  'Estreñimiento que no mejora': { definicion: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], dx_diferencial: [3], tx_medico: [2], tx_farmacologico: [2, 3], tx_intervencionista: [2, 3, 4], criterios_tips: [2], algoritmo: [2] },
  'Estreñimiento por enfermedades': { factores_riesgo: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [2], tx_farmacologico: [1, 2], criterios_tips: [3] },
  'Estreñimiento por fármacos': { factores_riesgo: [6], criterios_dx: [2, 6], laboratorio: [2], tx_farmacologico: [1, 2] },
  'Estreñimiento por opioides': { definicion: [6], fisiopatologia: [6, 7], epidemiologia: [3, 7], criterios_dx: [6], laboratorio: [6], imagen: [6], tx_medico: [6, 7], tx_farmacologico: [6, 7], criterios_uci: [6], criterios_tips: [6, 7], criterios_trasplante: [7], pronostico: [6], algoritmo: [7] },
  'Enfermedad de Parkinson': { definicion: [11], fisiopatologia: [11], epidemiologia: [11], criterios_dx: [2, 11], tx_medico: [11], tx_farmacologico: [11], criterios_tips: [11] },
  'Adulto mayor y persona hospitalizada': { definicion: [12], fisiopatologia: [12], epidemiologia: [3, 12], factores_riesgo: [12], criterios_dx: [2, 12], laboratorio: [1, 2], tx_medico: [12], tx_farmacologico: [2, 12, 13], pronostico: [12] },
  'Embarazo y posparto': { epidemiologia: [15], criterios_dx: [2], tx_medico: [14], tx_farmacologico: [1, 14, 16], criterios_tips: [1, 14], criterios_trasplante: [17] },
  'Impactación fecal': { epidemiologia: [8], factores_riesgo: [6, 8], criterios_dx: [2, 8], laboratorio: [8], imagen: [8], tx_medico: [8], tx_farmacologico: [2, 8], tx_intervencionista: [8], criterios_tips: [2], pronostico: [8] },
  'Colitis estercorácea': { definicion: [8], fisiopatologia: [8], epidemiologia: [8], factores_riesgo: [8], clinica: [8], criterios_dx: [8], laboratorio: [8], imagen: [8], tx_medico: [8], tx_farmacologico: [8], tx_intervencionista: [8], criterios_tips: [8], pronostico: [8], algoritmo: [8] },
  'Pseudoobstrucción aguda del colon (Ogilvie)': { definicion: [9], epidemiologia: [9], criterios_dx: [9], laboratorio: [9], tx_medico: [9], tx_farmacologico: [9], tx_intervencionista: [9], criterios_tips: [9], criterios_trasplante: [9], algoritmo: [9] },
  'Vólvulo de sigmoides': { clinica: [10], criterios_dx: [10], laboratorio: [10], imagen: [10], tx_farmacologico: [10], tx_intervencionista: [10], criterios_uci: [10], criterios_tips: [10], algoritmo: [10] },
  'Fisura anal': { definicion: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], dx_diferencial: [4], tx_medico: [4], tx_farmacologico: [4], tx_intervencionista: [4], criterios_tips: [4], criterios_trasplante: [4], pronostico: [4], algoritmo: [4] },
  'Hemorroides': { clinica: [4], criterios_dx: [4], imagen: [4], dx_diferencial: [4], tx_medico: [4], tx_farmacologico: [4], tx_intervencionista: [4], criterios_tips: [4], pronostico: [4], algoritmo: [4] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: '«Diarrea» que mancha la ropa en una persona encamada', p: 'Impactación fecal', desc: 'Tacto rectal antes de dar loperamida.' },
  { s: 'Puja mucho aunque las heces sean blandas', p: 'Defecación disinérgica', desc: 'Manometría y expulsión del balón.' },
  { s: 'El ano se aprieta al pedirle que puje', p: 'Defecación disinérgica', desc: 'Dato del tacto rectal. Confirmar con pruebas.' },
  { s: 'Dolor como un corte al evacuar', p: 'Fisura anal', desc: 'Se ve al separar los glúteos. No forzar el tacto.' },
  { s: 'Piel seca, cansancio y estreñimiento nuevo', p: 'Hipotiroidismo', desc: 'Aquí sí se pide TSH.' },
  { s: 'Encamado con confusión, distensión e hipotensión', p: 'Colitis estercorácea', desc: 'Tomografía con contraste, aunque no se queje de dolor.' }
];

export const escalaRefs = {
  'Criterios de Roma IV (calculadora disponible)': [2, 6],
  'El siguiente paso del tratamiento (calculadora disponible)': [1, 2, 5, 6],
  'Defecación disinérgica (calculadora disponible)': [2, 4],
  'Tránsito del colon con marcadores (calculadora disponible)': [2, 3],
  'Índice de función intestinal (calculadora disponible)': [6, 7],
  'Colon dilatado sin obstrucción (calculadora disponible)': [9]
};
export const escalaCalc = {
  'Criterios de Roma IV (calculadora disponible)': 'cstRoma',
  'El siguiente paso del tratamiento (calculadora disponible)': 'cstPaso',
  'Defecación disinérgica (calculadora disponible)': 'cstPiso',
  'Tránsito del colon con marcadores (calculadora disponible)': 'cstTransito',
  'Índice de función intestinal (calculadora disponible)': 'cstFuncion',
  'Colon dilatado sin obstrucción (calculadora disponible)': 'cstOgilvie'
};

export const compGroups = [
  { title: 'El estudio y el tratamiento', items: ['Estreñimiento crónico: el primer estudio', 'Tratamiento paso a paso', 'Defecación disinérgica', 'Tránsito lento', 'Estreñimiento que no mejora'] },
  { title: 'Con una causa detrás', items: ['Estreñimiento por enfermedades', 'Estreñimiento por fármacos', 'Estreñimiento por opioides', 'Enfermedad de Parkinson'] },
  { title: 'Según la persona', items: ['Adulto mayor y persona hospitalizada', 'Embarazo y posparto'] },
  { title: 'Urgencias', items: ['Impactación fecal', 'Colitis estercorácea', 'Pseudoobstrucción aguda del colon (Ogilvie)', 'Vólvulo de sigmoides'] },
  { title: 'Problemas del ano', items: ['Fisura anal', 'Hemorroides'] }
];

export const complicacionesIntro = 'Diecisiete fichas en cinco grupos: el estudio y el tratamiento, las causas, la persona, las urgencias y los problemas del ano.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Interrogatorio, lista de fármacos, tacto rectal y biometría: con eso basta para empezar a tratar a la mayoría. Las demás pruebas se piden cuando hay alarma o cuando el laxante falló.';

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
  root: { title: 'Evacúa poco o con dificultad', color: '#6b5233', target: 'definicion' },
  branches: [
    { title: 'Urgencia', sub: 'Vómito, distensión, fiebre', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Recto lleno', sub: 'Impactación', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Colon dilatado', sub: 'Ogilvie o vólvulo', color: '#4a5a6a', target: 'clasificacion' }
    ] },
    { title: 'Alarma', sub: 'Sangre, anemia, peso', color: '#a8562a', target: 'diagnostico', leaves: [
      { title: 'Colonoscopia', sub: 'Y biometría', color: '#a8562a', target: 'diagnostico' }
    ] },
    { title: 'Sin alarma', sub: 'Quitar causas y tratar', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Laxante por pasos', sub: 'Fibra, osmótico, estimulante', color: '#3f6b52', target: 'clasificacion' },
      { title: 'No mejora', sub: 'Balón y manometría', color: '#5a4a7a', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [2, 3], laboratorio: [2, 3, 10], no_invasivos: [2, 3], imagen: [2, 8] };
export const clasificacionCite = [2, 3];
export const seguimientoCite = [2, 7, 9, 12];
export const figurasDefinicion = ['disinergia'];
export const figurasClasificacion = ['escalera-laxantes'];

// Dibujo propio, en 480 de ancho: a 375 px el texto sigue siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#5a4a7a', CAFE = '#7a5a2e';

// Una fila de la escala de Bristol: número, dibujo y texto.
const fila = (y, n, dibujo, texto) => `
  <text x="22" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">${n}</text>
  <g transform="translate(44 ${y})">${dibujo}</g>
  <text x="206" y="${y + 5}" font-size="14.5" fill="var(--ink)">${texto}</text>`;
const bola = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${CAFE}"/>`;

const escalon = (i, color, titulo, linea1, linea2) => {
  const y = 262 - i * 64, x = 6 + i * 26, w = 468 - i * 26;
  return `<rect x="${x}" y="${y}" width="${w}" height="58" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="32" height="58" rx="7" fill="${color}"/>
  <text x="${x + 16}" y="${y + 36}" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">${i + 1}</text>
  <text x="${x + 44}" y="${y + 19}" font-size="15" font-weight="700" fill="var(--ink)">${titulo}</text>
  <text x="${x + 44}" y="${y + 36}" font-size="13" fill="var(--ink)">${linea1}</text>
  <text x="${x + 44}" y="${y + 52}" font-size="13" fill="var(--ink-dim)">${linea2}</text>`;
};

// Recto y ano de lado. abierto: el puborrectal suelta y el paso queda recto.
const salida = (x, abierto) => `<g transform="translate(${x} 0)">
  <path d="${abierto ? 'M64 50 C64 100 84 128 92 176' : 'M64 50 C64 96 124 104 104 176'}" fill="none" stroke="${CAFE}" stroke-width="42" stroke-linecap="butt" opacity=".28"/>
  <path d="${abierto ? 'M92 176 L99 218' : 'M104 176 L92 218'}" fill="none" stroke="${abierto ? VERDE : ROJO}" stroke-width="${abierto ? 26 : 7}" opacity=".6"/>
  <ellipse cx="${abierto ? 74 : 80}" cy="${abierto ? 104 : 92}" rx="13" ry="24" transform="rotate(${abierto ? -16 : -34} ${abierto ? 74 : 80} ${abierto ? 104 : 92})" fill="${CAFE}"/>
  <path d="${abierto ? 'M190 128 Q146 160 118 170' : 'M190 128 Q160 134 128 138'}" fill="none" stroke="${MORADO}" stroke-width="${abierto ? 7 : 12}" stroke-linecap="round"/>
  <path d="M64 12 V36 M57 29 L64 38 L71 29" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
</g>`;

export const figuras = {
  'disinergia': {
    titulo: 'Al pujar: lo normal y la disinergia',
    fuente: 'Bharucha y Lacy 2020; Bharucha et al. 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 316" role="img" aria-labelledby="ds-title ds-desc">
      <title id="ds-title">Pujo normal y defecación disinérgica</title>
      <desc id="ds-desc">En el pujo normal, el recto empuja, el músculo puborrectal se suelta y el ano se abre. En la disinergia, el recto empuja pero el puborrectal se aprieta, el paso queda doblado y el ano sigue cerrado.</desc>
      <line x1="240" y1="8" x2="240" y2="270" stroke="var(--line)"/>
      ${salida(16, true)}${salida(256, false)}
      <text x="112" y="24" font-size="15.5" font-weight="700" fill="var(--ink)">Normal</text>
      <text x="352" y="24" font-size="15.5" font-weight="700" fill="var(--ink)">Disinergia</text>
      <text x="226" y="112" text-anchor="end" font-size="13" fill="${'var(--ink-dim)'}">Puborrectal</text>
      <text x="470" y="112" text-anchor="end" font-size="13" fill="${'var(--ink-dim)'}">Puborrectal</text>
      <text x="120" y="244" text-anchor="middle" font-size="14" fill="var(--ink)">El músculo se suelta</text>
      <text x="120" y="263" text-anchor="middle" font-size="14" fill="var(--ink)">y el ano se abre</text>
      <text x="360" y="244" text-anchor="middle" font-size="14" fill="var(--ink)">El músculo se aprieta</text>
      <text x="360" y="263" text-anchor="middle" font-size="14" fill="var(--ink)">y el ano sigue cerrado</text>
      <text x="240" y="300" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Se corrige con biorretroalimentación</text>
    </svg>`
  },
  'heces-bristol': {
    titulo: 'El aspecto de las heces (escala de Bristol)',
    fuente: 'Escala de Bristol, según Bharucha y Lacy 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 336" role="img" aria-labelledby="hb-title hb-desc">
      <title id="hb-title">Los siete tipos de heces de la escala de Bristol</title>
      <desc id="hb-desc">Tipos 1 y 2: duras, sugieren tránsito lento. Tipos 3 a 5: habituales. Tipos 6 y 7: blandas o líquidas. Si alguien estreñido tiene tipo 7, hay que descartar impactación.</desc>
      <rect x="4" y="4" width="472" height="84" rx="8" fill="${AMBAR}" opacity=".14"/>
      <rect x="4" y="92" width="472" height="124" rx="8" fill="${VERDE}" opacity=".14"/>
      <rect x="4" y="220" width="472" height="84" rx="8" fill="${AZUL}" opacity=".16"/>
      ${fila(26, 1, bola(16, 0, 9) + bola(44, 2, 8) + bola(72, -1, 9) + bola(102, 1, 8), 'Bolitas duras separadas')}
      ${fila(66, 2, [14, 32, 50, 68, 86, 104].map((x, i) => bola(x, i % 2 ? 2 : -2, 12)).join(''), 'Alargada, con bultos')}
      ${fila(114, 3, `<rect x="4" y="-10" width="118" height="20" rx="10" fill="${CAFE}"/>` + [28, 52, 78, 100].map(x => `<path d="M${x} -9 l5 7 l-4 6" fill="none" stroke="var(--panel)" stroke-width="2"/>`).join(''), 'Alargada, con grietas')}
      ${fila(154, 4, `<path d="M8 4 C34 -14 58 14 84 0 S112 -4 122 2" fill="none" stroke="${CAFE}" stroke-width="16" stroke-linecap="round"/>`, 'Alargada, lisa y blanda')}
      ${fila(194, 5, `<ellipse cx="20" cy="0" rx="15" ry="9" fill="${CAFE}"/><ellipse cx="60" cy="1" rx="16" ry="9" fill="${CAFE}"/><ellipse cx="100" cy="0" rx="15" ry="9" fill="${CAFE}"/>`, 'Trozos blandos, borde nítido')}
      ${fila(242, 6, `<path d="M6 4 q8 -16 20 -8 q12 -10 24 0 q14 -8 24 2 q16 -10 26 2 q12 0 16 8 q-14 8 -30 4 q-16 8 -34 2 q-18 6 -30 0 q-12 0 -16 -10z" fill="${CAFE}" opacity=".85"/>`, 'Trozos pastosos, borde roto')}
      ${fila(282, 7, `<path d="M4 4 q30 -12 60 -4 t60 0 q4 10 -20 10 h-84 q-18 0 -16 -6z" fill="${CAFE}" opacity=".6"/>`, 'Líquida')}
      <text x="466" y="80" text-anchor="end" font-size="13.5" font-weight="700" fill="var(--ink)">Estreñimiento</text>
      <text x="466" y="138" text-anchor="end" font-size="13.5" font-weight="700" fill="var(--ink)">Habitual</text>
      <text x="466" y="262" text-anchor="end" font-size="13.5" font-weight="700" fill="var(--ink)">Diarrea</text>
      <text x="240" y="327" text-anchor="middle" font-size="13.5" fill="var(--ink)">Tipo 7 en alguien estreñido: tacto rectal, puede ser impactación</text>
    </svg>`
  },
  'escalera-laxantes': {
    titulo: 'El tratamiento, paso a paso',
    fuente: 'AGA-ACG 2023; Bharucha y Lacy 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 352" role="img" aria-labelledby="el-title el-desc">
      <title id="el-title">Escalera de tratamiento del estreñimiento funcional</title>
      <desc id="el-desc">Paso 1: fibra soluble, psilio 5 a 15 gramos al día. Paso 2: polietilenglicol 17 gramos al día. Paso 3: sumar bisacodilo 5 a 10 miligramos o sen. Paso 4: manometría y expulsión del balón. Paso 5: linaclotida, plecanatida, lubiprostona o prucaloprida.</desc>
      ${escalon(0, VERDE, 'Fibra soluble', 'Psilio: de 5 g a 10 o 15 g al día', 'O 2 a 3 kiwis al día')}
      ${escalon(1, AZUL, 'Osmótico', 'Polietilenglicol, 17 g al día', 'O lactulosa. Magnesio, no con riñón enfermo')}
      ${escalon(2, AMBAR, 'Sumar un estimulante', 'Bisacodilo, 5 a 10 mg, o sen', 'A diario o de rescate')}
      ${escalon(3, MORADO, 'Buscar disinergia', 'Manometría y expulsión del balón', 'Si la hay: biorretroalimentación')}
      ${escalon(4, ROJO, 'Fármaco de receta', 'Linaclotida, plecanatida,', 'lubiprostona o prucaloprida')}
      <text x="240" y="341" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Se sube un paso si no mejora en 4 semanas</text>
    </svg>`
  }
};
