// topics/enfermedad-inflamatoria-intestinal-sii/content.js - colitis ulcerosa, enfermedad de Crohn y síndrome de intestino irritable.
//
// FUENTES. Los números de compCites son base 1 sobre bibliografia[].
//   [1] ACG 2025, colitis ulcerosa. [2] ACG 2025, enfermedad de Crohn. [3] ACG 2021, intestino irritable (las tres en Bibliografia/III).
//   [4] Primer consenso centroamericano y del Caribe de intestino irritable, 2023 (abierto, en español).
//   [5] Consenso de Seúl 2025, intestino irritable: dosis de rifaximina y de antiespasmódicos.
//   [6] BSG 2025, vigilancia de cáncer colorrectal. [7] Kedia 2019, Crohn o tuberculosis intestinal.
//   [8] Consenso chino 2026, manifestaciones extraintestinales. [9] KASID 2026, embarazo (texto en coreano).
//   [10] AGA 2024, reservoritis.
//
// DISCREPANCIAS ENTRE FUENTES.
//   Antiespasmódicos: la ACG sugiere no usarlos (con los que hay en Estados Unidos); el consenso centroamericano los recomienda para el dolor.
//   Vigilancia de cáncer: la ACG de Crohn vigila desde los 8 años si toma más de 30 % del colon; la BSG 2025 ajusta el intervalo por riesgo.
//   Proctitis: la guía [1] da 15 cm en la tabla y 18 cm en un concepto clave. Se usa «solo el recto».
//   Dieta baja en FODMAP: 2 a 6 semanas en la ACG, 4 a 6 en el consenso centroamericano.
//   Mirikizumab: la guía [2] escribe la inducción como subcutánea en un ensayo; es intravenosa. No se da esa dosis.
//
// HUECOS. Las dosis de los biológicos distintos del infliximab no se detallan: los inicia gastroenterología.
//   La pauta de la tuberculosis está en Tuberculosis; C. difficile, en Shigelosis y otras diarreas bacterianas invasivas.
//
// NO SE DUPLICA: enfermedad celiaca y colitis microscópica (irán en diarrea crónica), sangrado (hemorragia-digestiva),
//   colon dilatado en la placa (radiografia-abdomen-tomografia), espondiloartritis, eritema nodoso y pioderma (eritemas-reactivos).

export const meta = {
  id: 'enfermedad-inflamatoria-intestinal-sii',
  titulo: 'Enfermedad inflamatoria intestinal e intestino irritable',
  accent: '#5a4a7a'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>enfermedad inflamatoria intestinal</strong> daña el intestino. Son dos: la <strong>colitis ulcerosa</strong> y la <strong>enfermedad de Crohn</strong>. El <strong>síndrome de intestino irritable</strong> duele y cambia las evacuaciones, pero no inflama ni deja daño.</p><p style="margin:0 0 14px;">La colitis ulcerosa casi siempre empieza en el recto, sube sin dejar huecos y solo toca el colon. El Crohn puede afectar cualquier parte del tubo digestivo, salta tramos y atraviesa la pared: por eso estrecha el intestino, forma fístulas y hace abscesos.</p><p style="margin:0 0 14px;">Ante una diarrea crónica, la pregunta es una: <strong>¿hay inflamación?</strong> La sangre, la anemia, el despertar por la noche y la pérdida de peso dicen que quizá sí. La <strong>calprotectina</strong> en heces ayuda cuando no hay ninguna de esas señales.</p>`;
export const definicionCite = [1, 2, 3];

export const bibliografia = [
  'Rubin DT, Ananthakrishnan AN, Siegel CA, Barnes EL, Long MD. ACG Clinical Guideline Update: Ulcerative Colitis in Adults. Am J Gastroenterol. 2025;120(6):1187-1224. doi:10.14309/ajg.0000000000003463',
  'Lichtenstein GR, Loftus EV, Afzali A, Long MD, Barnes EL, Isaacs KL, et al. ACG Clinical Guideline: Management of Crohn\'s Disease in Adults. Am J Gastroenterol. 2025;120(6):1225-1264. doi:10.14309/ajg.0000000000003465',
  'Lacy BE, Pimentel M, Brenner DM, Chey WD, Keefer LA, Long MD, et al. ACG Clinical Guideline: Management of Irritable Bowel Syndrome. Am J Gastroenterol. 2021;116(1):17-44. doi:10.14309/ajg.0000000000001036',
  'Galdámez Estrada JA, Aguilar Paiz L, Blanco GM, Chaves Monge S, Cantillo LM, Navarro Castillo P, et al. Primer consenso centroamericano y del Caribe del síndrome de intestino irritable. Acta Gastroenterol Latinoam. 2023;53(2):137-163. doi:10.52787/agl.v53i2.272',
  'Choi Y, Youn YH, Kang SJ, Shin JE, Cho YS, Jung YS, et al. 2025 Seoul Consensus on Clinical Practice Guidelines for Irritable Bowel Syndrome. J Neurogastroenterol Motil. 2025;31(2):133-169. doi:10.5056/jnm25007',
  'East JE, Gordon M, Nigam GB, Sinopoulou V, Bateman AC, Din S, et al. British Society of Gastroenterology guidelines on colorectal surveillance in inflammatory bowel disease. Gut. 2025;75(3). doi:10.1136/gutjnl-2025-335023',
  'Kedia S, Das P, Madhusudhan KS, Dattagupta S, Sharma R, Sahni P, et al. Differentiating Crohn\'s disease from intestinal tuberculosis. World J Gastroenterol. 2019;25(4):418-432. doi:10.3748/wjg.v25.i4.418',
  'Liang J, Zhao L, Shen J, Yang H, He Y, Liu L, et al. Chinese expert consensus on extraintestinal manifestations of inflammatory bowel disease. Intest Res. 2026;24(4):612-634. doi:10.5217/ir.2026.00147',
  'Song EM, Yoon J, Kim SE, Kim DH, Yang YJ, Shin SY, et al. KASID Guidelines for Sexuality, Fertility, Pregnancy, and Lactation in Inflammatory Bowel Disease: 2026. Korean J Gastroenterol. 2026;86(4):406-454. doi:10.4166/kjg.2026.094',
  'Barnes EL, Agrawal M, Syal G, Ananthakrishnan AN, Cohen BL, Haydek JP, et al. AGA Clinical Practice Guideline on the Management of Pouchitis and Inflammatory Pouch Disorders. Gastroenterology. 2024;166(1):59-85. doi:10.1053/j.gastro.2023.10.015'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puede ser intestino irritable',
      tituloB: 'Busca inflamación u otra causa',
      compensada: 'Dolor de abdomen al menos un día por semana, que cambia al evacuar o se acompaña de cambios en las heces. Lleva meses, va y viene. No hay sangre, anemia ni pérdida de peso.',
      descompensada: 'Sangre en las heces, anemia, pérdida de peso, fiebre, diarrea que despierta por la noche, fístula o absceso junto al ano. También si empieza después de los 50 años, o si un familiar tiene enfermedad inflamatoria o cáncer de colon.'
    },
    laboratorio: [
      { prueba: 'Biometría y proteína C reactiva', utilidad: 'Buscan anemia e inflamación. Una proteína C reactiva normal no descarta: hasta uno de cada cuatro pacientes con colitis activa la tiene normal.' },
      { prueba: '<em>C. difficile</em> en heces', utilidad: 'A toda persona con sospecha de colitis ulcerosa y en cada recaída.' },
      { prueba: 'Estudio de infección intestinal', utilidad: 'Antes de llamar «colitis ulcerosa» a una diarrea con sangre. En México, pensar también en amebas.' },
      { prueba: 'Anticuerpos contra transglutaminasa IgA, con IgA total', utilidad: 'Buscan enfermedad celiaca en el intestino irritable con diarrea.' },
      { prueba: 'pANCA y ASCA', utilidad: 'No se usan para diagnosticar ni para dar pronóstico.' }
    ],
    no_invasivos: [
      { metodo: 'Calprotectina fecal', interpretacion: 'Alta: hay inflamación en el intestino, no dice de qué tipo. La suben también las infecciones y los antiinflamatorios.', cutoff: 'Orienta a inflamación con más de 50 a 100 µg/g' },
      { metodo: 'Proteína C reactiva en la diarrea sin alarma', interpretacion: 'Baja: la enfermedad inflamatoria es poco probable, cerca de 1 %.', cutoff: '0,5 mg/dL o menos (5 mg/L)' },
      { metodo: 'Ultrasonido intestinal', interpretacion: 'Mide el grosor de la pared y sirve para vigilar la respuesta. No ve bien el recto y detecta poco la colitis leve.', cutoff: 'Pared de más de 3 mm' }
    ],
    imagen: [
      { modalidad: 'Colonoscopia con revisión del íleon', hallazgos: 'Es la prueba central. Se toman biopsias de lo enfermo y de lo sano. En la colitis: inflamación continua desde el recto. En el Crohn: úlceras profundas, tramos sanos entre los enfermos y estrecheces.' },
      { modalidad: 'Resonancia o tomografía del intestino delgado', hallazgos: 'En todo Crohn al diagnóstico, aunque el íleon se vea bien. En jóvenes se prefiere la resonancia, para evitar radiación.' },
      { modalidad: 'Cápsula endoscópica', hallazgos: 'Útil si la sospecha es alta y lo demás sale normal. Antes hay que descartar una estrechez: la cápsula se puede atorar.' },
      { modalidad: 'Resonancia de pelvis', hallazgos: 'Dibuja las fístulas y los abscesos junto al ano antes de operar o de dar un biológico.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Cuatro preguntas ordenan el tema. <strong>¿Hay inflamación?</strong> Calprotectina o colonoscopia. <strong>¿Es una colitis grave?</strong> Seis evacuaciones o más con sangre y un dato de toxicidad: hospital. <strong>¿Hay infección o un absceso?</strong> Se resuelve antes de inmunosuprimir. <strong>¿No hay inflamación?</strong> Tratar el intestino irritable según lo que predomina.',
    escalas: [
      { nombre: 'Diarrea crónica: ¿irritable o inflamación? (calculadora disponible)', componentes: 'Alarma · edad · calprotectina · proteína C reactiva', formula: 'Alarma o marcador alto: colonoscopia. Sin alarma y con marcadores normales: tratar como intestino irritable.', interpretacion: 'Una prueba normal no le gana a la alarma.' },
      { nombre: 'Intestino irritable: Roma IV y subtipo (calculadora disponible)', componentes: 'Dolor · relación con evacuar · frecuencia · forma · tiempo', formula: 'Dolor 1 día por semana o más en los últimos 3 meses, con 2 de 3 datos, y síntomas desde hace 6 meses.', interpretacion: 'El subtipo sale de la forma de las heces en los días malos y sin fármacos que la cambien.' },
      { nombre: 'Colitis ulcerosa: ¿qué tan grave? (calculadora disponible)', componentes: 'Evacuaciones · sangre · pulso · fiebre · hemoglobina · sedimentación', formula: 'Seis o más con un dato de toxicidad: colitis aguda grave.', interpretacion: 'La colitis aguda grave se trata en el hospital, siempre.' },
      { nombre: 'Colitis aguda grave: día 3 de esteroide (calculadora disponible)', componentes: 'Evacuaciones del día 3 · proteína C reactiva · albúmina', formula: 'Más de 8, o de 3 a 8 con proteína C reactiva mayor de 45 mg/L: el esteroide falló.', interpretacion: 'Con ese dato, 85 % terminó en cirugía en el estudio original.' },
      { nombre: 'Antes de un biológico (calculadora disponible)', componentes: 'Tuberculosis · hepatitis B · absceso · corazón · vacunas · embarazo', formula: 'Cada punto pendiente se resuelve o se planea antes de la primera dosis.', interpretacion: 'Si la colitis es grave no se puede esperar semanas: decidir el mismo día con gastroenterología.' },
      { nombre: 'Vigilancia de cáncer de colon (calculadora disponible)', componentes: 'Años con síntomas · extensión · inflamación · colangitis · familia', formula: 'Primera colonoscopia a los 8 años. Después: 1, 3 o 10 años según el riesgo.', interpretacion: 'Con colangitis esclerosante: desde el diagnóstico y cada año.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Diarrea crónica: ¿irritable o inflamación?',
      color: '#5a4a7a',
      figura: 'colitis-crohn',
      definicion: 'La primera decisión: a quién se le hace una colonoscopia y a quién se le puede dar un diagnóstico de intestino irritable sin más estudios.',
      fisiopatologia: 'La inflamación rompe la mucosa: salen sangre, proteínas y calprotectina. En el intestino irritable la mucosa se ve sana; lo que cambia es el movimiento y la sensibilidad.',
      epidemiologia: 'El intestino irritable afecta a cerca de 4 a 5 de cada 100 adultos. En Centroamérica fueron 7 de cada 100. La enfermedad inflamatoria es mucho menos común.',
      factores_riesgo: ['Familiar con enfermedad inflamatoria', 'Haber dejado de fumar hace poco, para la colitis ulcerosa', 'Infección intestinal reciente, para el intestino irritable'],
      clinica: 'Inflamación: sangre, urgencia, evacuar de noche, fiebre, pérdida de peso. Irritable: dolor que cambia al evacuar, días buenos y malos, sin daño del estado general.',
      criterios_dx: 'Con alarma: colonoscopia con biopsias. Sin alarma y con diarrea: calprotectina, proteína C reactiva y prueba de enfermedad celiaca. Si son normales y cumple Roma IV, el diagnóstico es intestino irritable. No hace falta descartar todo.',
      laboratorio: 'Calprotectina, proteína C reactiva, biometría, anticuerpos contra transglutaminasa IgA con IgA total. Coprocultivo de rutina, no; <em>Giardia</em> si hay riesgo.',
      imagen: 'Colonoscopia si hay alarma o marcadores altos. Sin alarma y con menos de 45 años, no se recomienda de rutina.',
      dx_diferencial: 'Enfermedad celiaca, colitis microscópica (mujer de 60 años o más con diarrea acuosa), amebas y <em>Giardia</em>, tuberculosis intestinal, cáncer de colon, diarrea por ácidos biliares, hipertiroidismo y fármacos.',
      tx_medico: 'Explicar qué se busca y por qué. Revisar los fármacos: metformina, antiinflamatorios, laxantes, magnesio.',
      tx_farmacologico: 'No dar esteroide «para probar» antes de la colonoscopia y de descartar infección. Loperamida solo si no hay sangre ni fiebre.',
      criterios_uci: 'Seis evacuaciones o más con sangre al día, fiebre, taquicardia, abdomen distendido o dolor intenso.',
      criterios_tips: 'Los antiinflamatorios y las infecciones suben la calprotectina. Si está poco elevada y no hay alarma, es razonable suspender el antiinflamatorio y repetirla.',
      criterios_trasplante: 'Reabrir el diagnóstico si aparece sangre, anemia o pérdida de peso.',
      pronostico: 'El intestino irritable no se convierte en enfermedad inflamatoria ni en cáncer, pero puede afectar mucho la vida diaria.',
      algoritmo: ['Preguntar por la alarma', 'Con alarma: colonoscopia', 'Sin alarma: calprotectina, proteína C reactiva y celiaca', 'Marcador alto: colonoscopia', 'Todo normal: tratar como intestino irritable y dar cita']
    },
    {
      nombre: '¿Crohn o tuberculosis intestinal?',
      color: '#2e5a5a',
      figura: 'crohn-tuberculosis',
      definicion: 'Las dos enferman el íleon y el ciego, y las dos forman granulomas. Confundirlas es peligroso: el esteroide o el anti-TNF pueden diseminar la tuberculosis.',
      fisiopatologia: 'La tuberculosis intestinal tiene pocos bacilos. Por eso las pruebas salen negativas con frecuencia, y un resultado negativo no la descarta.',
      epidemiologia: 'Donde la tuberculosis es común, como en México, esta duda es parte del diagnóstico de todo Crohn de íleon y ciego.',
      factores_riesgo: ['Contacto con tuberculosis', 'VIH u otra inmunosupresión', 'Radiografía de tórax anormal', 'Vivir en zona con mucha tuberculosis'],
      clinica: 'A favor de Crohn: diarrea, sangre, enfermedad junto al ano, manifestaciones fuera del intestino. A favor de tuberculosis: fiebre, sudor nocturno, ascitis, daño en el pulmón.',
      criterios_dx: 'Confirman tuberculosis: necrosis caseosa en la biopsia, bacilos en la tinción, cultivo o prueba molecular positivos. También los ganglios con centro necrótico en la imagen. En la endoscopia, las úlceras transversales y la válvula ileocecal abierta sugieren tuberculosis; las longitudinales, el empedrado y los tramos sanos sugieren Crohn.',
      laboratorio: 'Biopsias múltiples para patología, tinción, cultivo y prueba molecular. La tinción detecta de 3 a 38 % y el cultivo de 19 a 70 %. Ni IGRA ni tuberculina confirman o descartan.',
      imagen: 'Tomografía de abdomen y <strong>también de tórax</strong>. Ganglios necróticos: tuberculosis. Tramo largo y vasos en peine: Crohn.',
      dx_diferencial: 'Linfoma, <em>Yersinia</em>, histoplasmosis, cáncer de ciego, amebiasis y enfermedad de Behçet.',
      tx_medico: 'Pedir las biopsias para cultivo desde la primera colonoscopia: repetirla retrasa todo.',
      tx_farmacologico: '<strong>Si la duda no se resuelve, no dar esteroide.</strong> Se da el tratamiento antituberculoso completo como prueba y se mide la respuesta a los 2 a 3 meses. Las pautas están en Tuberculosis.',
      criterios_uci: 'Obstrucción o perforación.',
      criterios_tips: 'Mejorar con el antituberculoso no basta: hasta 38 % de los pacientes con Crohn también mejoró en una serie. Lo que confirma es la mucosa sana en la colonoscopia a los 6 meses.',
      criterios_trasplante: 'Sin mejoría a los 2 a 3 meses: repetir endoscopia o imagen y pensar en Crohn, o en tuberculosis resistente.',
      pronostico: 'A los 6 meses, la mucosa sanó en todos los casos de tuberculosis de una serie, y en menos de 5 % de los Crohn.',
      algoritmo: ['Biopsias para patología, cultivo y prueba molecular', 'Tomografía de tórax y abdomen', '¿Un dato confirma? Tratar tuberculosis', 'Sigue la duda: prueba antituberculosa', 'Valorar a los 2 a 3 meses', 'Colonoscopia a los 6 meses']
    },
    {
      nombre: 'Colitis ulcerosa leve a moderada',
      color: '#a8562a',
      definicion: 'Colitis activa sin datos de toxicidad. En la forma leve hay menos de 4 evacuaciones al día, sangre ocasional y hemoglobina normal.',
      fisiopatologia: 'La inflamación toca solo la capa superficial del colon. Empieza en el recto y sube de forma continua.',
      epidemiologia: 'Aparece sobre todo entre los 20 y los 30 años. Con el tiempo, la proctitis se extiende hasta en 46 %, y la colitis izquierda, hasta en 70 %.',
      factores_riesgo: ['Dejar el tratamiento', 'Antiinflamatorios', 'Infección intestinal, sobre todo por <em>C. difficile</em>', 'Haber dejado de fumar hace poco'],
      clinica: 'Sangre con las heces, urgencia, ganas de evacuar sin lograrlo. La urgencia molesta más de lo que se cuenta: pregúntala.',
      criterios_dx: 'Síntomas, colonoscopia con inflamación continua desde el recto y biopsias compatibles, después de descartar infección. Anotar hasta dónde llega: solo recto, lado izquierdo o más allá del ángulo esplénico.',
      laboratorio: '<em>C. difficile</em>, biometría, proteína C reactiva, albúmina y calprotectina. Esa calprotectina inicial servirá para comparar.',
      imagen: 'Colonoscopia con íleon y biopsias de las zonas enfermas y sanas. El recto casi siempre está enfermo; si está sano en un adulto sin tratamiento, pensar en Crohn.',
      dx_diferencial: 'Infección, amebas, Crohn, colitis isquémica, proctitis por infección de transmisión sexual y colitis por fármacos.',
      tx_medico: 'Suspender antiinflamatorios. Preguntar si de verdad toma la mesalazina: dejarla es una causa común de recaída, y se puede corregir. No hay prueba suficiente para probióticos ni para trasplante de heces.',
      tx_farmacologico: '<strong>Recto:</strong> mesalazina rectal 1 g al día. <strong>Izquierda:</strong> enema de 1 g al día más mesalazina oral de 2 g o más. <strong>Extensa:</strong> oral de 2 g o más; hasta 4,8 g si es moderada. Una sola toma al día funciona. <strong>Si no basta:</strong> budesonida de liberación en colon (MMX) 9 mg al día por 8 semanas. <strong>Si tampoco:</strong> prednisona 40 a 60 mg al día, con descenso en 8 a 12 semanas.',
      criterios_uci: 'Seis evacuaciones o más con fiebre, taquicardia o anemia: es una colitis aguda grave.',
      criterios_tips: 'El supositorio llega al recto y el enema al lado izquierdo; la pastilla sola llega mal al recto. Si la diarrea empeora justo al empezar la mesalazina, puede ser intolerancia.',
      criterios_trasplante: 'Valorar a las 8 semanas. Mantener con mesalazina rectal 1 g al día en la proctitis, u oral de 1,5 g o más en el resto. El esteroide nunca es mantenimiento.',
      pronostico: 'La mayoría responde. Necesitar esteroides una y otra vez indica que hay que subir de escalón.',
      algoritmo: ['Descartar infección', 'Definir hasta dónde llega', 'Mesalazina por la vía que llega', 'Revisar a las 8 semanas', 'Sin respuesta: budesonida MMX o prednisona', 'Necesita esteroide otra vez: tratar como moderada a grave']
    },
    {
      nombre: 'Colitis ulcerosa moderada a grave',
      color: '#8c2e3a',
      definicion: 'Colitis con más de 6 evacuaciones, sangre frecuente, anemia o úlceras en la colonoscopia. También la que depende del esteroide o no responde a él. Esta ficha es para quien no necesita hospital.',
      fisiopatologia: 'La inflamación es más intensa. Las señales que la mantienen (TNF, interleucinas 12 y 23, JAK, integrinas) son los blancos de los fármacos.',
      epidemiologia: 'Mal pronóstico: diagnóstico antes de los 40 años, colitis extensa, úlceras profundas, hospitalización previa, proteína C reactiva alta o albúmina baja.',
      factores_riesgo: ['Diagnóstico antes de los 40 años', 'Colitis extensa', 'Hospitalización previa', 'Necesidad repetida de esteroide'],
      clinica: 'Sangre en casi todas las evacuaciones, urgencia, despertar nocturno, cansancio y pérdida de peso.',
      criterios_dx: 'Síntomas más colonoscopia: enrojecimiento marcado, erosiones o úlceras (Mayo endoscópico 2 o 3). Cuenta también el curso: hospitalizaciones, esteroides y fármacos que fallaron.',
      laboratorio: 'Biometría, albúmina, proteína C reactiva, calprotectina y <em>C. difficile</em>. Tuberculosis y hepatitis B desde ahora: retrasan el biológico si se piden tarde.',
      imagen: 'Colonoscopia o sigmoidoscopia. Ver la mucosa evita tratar como recaída una infección o un intestino irritable agregado.',
      dx_diferencial: '<em>C. difficile</em>, citomegalovirus, abandono del tratamiento, Crohn del colon, intestino irritable sobre una colitis controlada.',
      tx_medico: 'Vacunar, corregir la anemia y la desnutrición. Acordar la meta: sin síntomas, sin esteroide y con la mucosa curada.',
      tx_farmacologico: 'Prednisona 40 a 60 mg al día como puente, no como plan. A la vez, elegir uno: <strong>infliximab</strong> (5 mg/kg; semanas 0, 2 y 6, y luego cada 8), mejor junto con azatioprina; otro anti-TNF; <strong>vedolizumab</strong>, ustekinumab o un anti-interleucina 23; un inhibidor de JAK o un modulador de S1P. Ni azatioprina ni metotrexato solos para controlar el brote.',
      criterios_uci: 'Seis evacuaciones o más con fiebre, taquicardia, hemoglobina menor de 10,5 g/dL o sedimentación mayor de 30 mm/h: hospital.',
      criterios_tips: 'En un ensayo cara a cara, el vedolizumab superó al adalimumab. En Estados Unidos, los inhibidores de JAK se reservan para después de un anti-TNF, por el riesgo cardiovascular y de trombosis. El ozanimod no se da con cardiopatía importante ni con trastornos de la conducción.',
      criterios_trasplante: 'Valorar la respuesta cada 3 meses con síntomas y calprotectina. Si pierde respuesta: medir el nivel del fármaco y sus anticuerpos. Nivel bueno y sin respuesta: cambiar de clase.',
      pronostico: 'Curar la mucosa se asocia con menos recaídas, hospitalizaciones y cirugías.',
      algoritmo: ['Descartar infección', '¿Cumple criterios de hospital?', 'Prednisona como puente', 'Tuberculosis, hepatitis B y vacunas', 'Elegir el fármaco avanzado con gastroenterología', 'Revisar cada 3 meses']
    },
    {
      nombre: 'Colitis aguda grave',
      color: '#5a1f2e',
      figura: 'ruta-colitis-grave',
      definicion: 'Urgencia médica. Son <strong>6 evacuaciones o más al día</strong> con al menos un dato de toxicidad: taquicardia, fiebre, hemoglobina menor de 10,5 g/dL o inflamación alta (sedimentación mayor de 30 mm/h).',
      fisiopatologia: 'La inflamación profunda paraliza el colon. Se dilata, las bacterias pasan a la sangre y puede perforarse. Por las heces se pierden agua, potasio, albúmina y hasta el propio infliximab.',
      epidemiologia: 'Hasta una de cada cuatro personas con colitis ulcerosa tendrá un episodio. Cerca de 67 % responde al esteroide por vena.',
      factores_riesgo: ['Colitis extensa', 'Infección por <em>C. difficile</em> o citomegalovirus', 'Antiinflamatorios', 'Suspender el tratamiento', 'Opioides y anticolinérgicos, que favorecen la dilatación'],
      clinica: 'Diarrea con sangre de día y de noche, fiebre, taquicardia, debilidad. <strong>Menos evacuaciones con más distensión no es mejoría</strong>: puede ser megacolon. El esteroide puede ocultar una peritonitis.',
      criterios_dx: 'Los criterios de la definición, radiografía de abdomen y sigmoidoscopia en las primeras 72 horas, y mejor en 24. Tomar biopsias para citomegalovirus. No hace falta la colonoscopia completa.',
      laboratorio: '<em>C. difficile</em> el primer día. Biometría, potasio, magnesio, creatinina y albúmina. Proteína C reactiva en serie. Desde el ingreso: tuberculosis y hepatitis B, para no retrasar el rescate.',
      imagen: 'Radiografía de abdomen: preocupa un colon transverso de más de 5,5 cm. Tomografía si hay dolor intenso, defensa o sospecha de perforación.',
      dx_diferencial: 'Infección bacteriana, amebas, <em>C. difficile</em>, citomegalovirus, colitis isquémica y Crohn del colon.',
      tx_medico: 'Líquidos y potasio. Dieta si la tolera: el ayuno y la nutrición por vena no curan la colitis. Suspender mesalazina, antiinflamatorios, opioides y anticolinérgicos. El antibiótico no se da de rutina.',
      tx_farmacologico: '<strong>Metilprednisolona</strong> 60 mg al día por vena, o <strong>hidrocortisona</strong> 100 mg cada 6 a 8 horas. <strong>Heparina de bajo peso molecular a dosis de prevención, aunque sangre</strong>. Si no mejora al día 3: <strong>infliximab</strong> 5 mg/kg (valorar 10 mg/kg si la albúmina es menor de 2,5 g/dL) o <strong>ciclosporina</strong> 2 mg/kg al día en infusión, con niveles de 200 a 400 ng/mL.',
      tx_intervencionista: 'Cirugía por perforación, megacolon tóxico, hemorragia que no cede o falla del tratamiento. Se quita el colon y se deja una ileostomía. El recto se resuelve después.',
      criterios_uci: 'Megacolon, abdomen con defensa, choque, hemorragia masiva o confusión. Llamar a cirugía ya.',
      criterios_tips: 'El día 3 es el día de decidir. Falla quien tiene más de 8 evacuaciones, o de 3 a 8 con proteína C reactiva mayor de 45 mg/L. Pasar de 7 días solo con esteroide no ayuda.',
      criterios_trasplante: 'Si respondió al esteroide: pasar a prednisona y dejar decidido el mantenimiento antes del alta. Si respondió al infliximab: seguir con él. Si fue a la ciclosporina: azatioprina o vedolizumab.',
      pronostico: 'Retrasar la cirugía cuando ya hace falta aumenta las complicaciones. Cirugía debe conocer al paciente a más tardar el día 3.',
      algoritmo: ['Hospitalizar y buscar <em>C. difficile</em>', 'Radiografía y sigmoidoscopia con biopsias', 'Esteroide por vena y heparina', 'Pedir tuberculosis y hepatitis B', 'Día 3: ¿responde?', 'No: infliximab o ciclosporina, y cirugía al tanto', 'Rescate sin efecto, megacolon o perforación: operar']
    },
    {
      nombre: 'Infección sobre la colitis',
      color: '#6b5a2e',
      definicion: 'Infección que imita o dispara una recaída. Las dos que más cambian la conducta son <em>C. difficile</em> y citomegalovirus.',
      fisiopatologia: '<em>C. difficile</em> puede infectar el colon inflamado sin que haya habido antibiótico. El citomegalovirus despierta en el tejido inflamado, sobre todo con esteroide.',
      epidemiologia: 'El citomegalovirus aparece hasta en un tercio de las colitis agudas graves que no responden al esteroide.',
      factores_riesgo: ['Esteroide o azatioprina', 'Hospitalización', 'Antibiótico reciente', 'Colitis que no responde'],
      clinica: 'Igual a una recaída. Sospéchala siempre, y más si el esteroide no funciona.',
      criterios_dx: '<em>C. difficile</em>: prueba en heces en cada recaída, sin esperar seudomembranas. Citomegalovirus: inmunohistoquímica o PCR en las biopsias. La tinción común lo pasa por alto.',
      laboratorio: 'Prueba de <em>C. difficile</em>, estudio de infección bacteriana y búsqueda de amebas. La carga viral en sangre no reemplaza a la biopsia.',
      imagen: 'Sigmoidoscopia con biopsias. Radiografía si hay distensión.',
      dx_diferencial: 'Recaída sin infección, abandono del tratamiento, colitis isquémica.',
      tx_medico: 'Aislamiento de contacto y lavado de manos con agua y jabón. Revisar si el antibiótico previo aún hace falta.',
      tx_farmacologico: '<em>C. difficile</em>: <strong>vancomicina oral</strong> o <strong>fidaxomicina</strong>. Citomegalovirus en colitis que no responde: <strong>ganciclovir</strong> por 14 días. Las dosis de <em>C. difficile</em> están en Shigelosis y otras diarreas bacterianas invasivas.',
      criterios_uci: 'Colon dilatado, choque, leucocitos muy altos o lactato elevado.',
      criterios_tips: 'Un antibiótico «por si acaso» no mejora la colitis aguda grave, y sí favorece a <em>C. difficile</em>.',
      criterios_trasplante: 'Si tras tratar la infección la colitis sigue activa, tratar la colitis: las dos pueden coexistir.',
      pronostico: 'La infección alarga la estancia y aumenta el riesgo de cirugía.',
      algoritmo: ['Toda recaída: <em>C. difficile</em>', 'Grave o sin respuesta: biopsias para citomegalovirus', 'Tratar lo que salga', 'Revisar el esteroide y el inmunosupresor con gastroenterología']
    },
    {
      nombre: 'Reservoritis',
      color: '#3d5a73',
      definicion: 'Inflamación del reservorio de íleon que se construye después de quitar el colon por colitis ulcerosa.',
      fisiopatologia: 'No se conoce del todo. Las bacterias dentro del reservorio parecen tener un papel central: por eso casi siempre responde a antibióticos.',
      epidemiologia: 'Es la complicación más común de esa cirugía.',
      factores_riesgo: ['Reservorio de íleon por colitis ulcerosa', 'Episodios previos'],
      clinica: 'Más evacuaciones, urgencia, cólicos bajos o molestia en la pelvis. Con un reservorio sano se evacua de 4 a 8 veces al día y de 1 a 2 por la noche.',
      criterios_dx: 'Primer episodio típico: basta la clínica para tratar. Endoscopia del reservorio si es frecuente, atípico o no responde. Hablan de una forma parecida al Crohn: fístula más de 12 meses después de la cirugía, estrechez o inflamación del íleon de arriba.',
      laboratorio: 'La calprotectina sube con la inflamación, pero no se usa de rutina. Si no responde, buscar otras causas, como <em>C. difficile</em>.',
      imagen: 'Endoscopia del reservorio. Resonancia si hay fístula o dolor pélvico.',
      dx_diferencial: 'Infección, estrechez de la unión, inflamación del recto restante, forma parecida al Crohn e intestino irritable.',
      tx_medico: 'Hidratación. No dar antibiótico de forma preventiva a quien nunca ha tenido un episodio.',
      tx_farmacologico: '<strong>Ciprofloxacino</strong> 500 mg cada 12 horas, o <strong>metronidazol</strong> 500 mg cada 8 a 12 horas, por 2 semanas (hasta 4). Si uno solo falla, combinarlos. Si recae al suspender: la dosis más baja que controle, o un biológico. Si no responde: un fármaco avanzado, como el vedolizumab.',
      criterios_uci: 'Fiebre alta, fístula, obstrucción o deshidratación.',
      criterios_tips: 'El ciprofloxacino puede dañar tendones, y el metronidazol prolongado, los nervios. Anotar cuántos ciclos lleva.',
      criterios_trasplante: 'Episodios frecuentes o recaída al suspender: gastroenterología con endoscopia.',
      pronostico: 'La mayoría mejora con un ciclo corto. La forma que no responde a antibióticos puede obligar a quitar el reservorio.',
      algoritmo: ['Síntomas típicos: antibiótico 2 semanas', 'Responde: observar', 'Recae seguido o no responde: endoscopia', 'Descartar otras causas', 'Antibiótico a dosis baja o fármaco avanzado']
    },
    {
      nombre: 'Enfermedad de Crohn leve',
      color: '#8a6a2e',
      definicion: 'Crohn con pocos síntomas, sin fiebre, sin pérdida de peso importante, sin fístulas ni estrechez, y con úlceras superficiales.',
      fisiopatologia: 'La inflamación atraviesa toda la pared y salta tramos. Los síntomas engañan: alguien sin dolor puede tener úlceras profundas.',
      epidemiologia: 'Al inicio, un tercio tiene enfermedad en el íleon, un tercio en íleon y colon, y un tercio en el colon. Solo de 20 a 30 % sigue un curso tranquilo.',
      factores_riesgo: ['Tabaco', 'Familiar con Crohn', 'Antiinflamatorios, que pueden activarlo'],
      clinica: 'Dolor en la fosa iliaca derecha, a veces después de comer, diarrea crónica y cansancio. Muchos no tienen sangre.',
      criterios_dx: 'Colonoscopia con íleon y biopsias, más imagen del intestino delgado. Úlceras profundas o alineadas, tramos sanos, recto respetado. El granuloma ayuda, pero aparece en 33 % o menos.',
      laboratorio: 'Biometría, hierro, vitamina B12, albúmina, proteína C reactiva y calprotectina. La proteína C reactiva puede ser normal hasta en 40 % de los casos leves.',
      imagen: 'Resonancia o tomografía del intestino delgado en todos, al diagnóstico.',
      dx_diferencial: 'Tuberculosis intestinal, <em>Yersinia</em>, apendicitis, daño por antiinflamatorios, linfoma, isquemia y enfermedad celiaca.',
      tx_medico: '<strong>Dejar de fumar</strong>: baja las recaídas y la necesidad de esteroide. Evitar antiinflamatorios. Reponer hierro y B12.',
      tx_farmacologico: 'Íleon y ciego: <strong>budesonida de liberación en íleon</strong> 9 mg al día, solo para salir del brote. Colon con actividad leve: sulfasalazina 3 a 6 g al día. <strong>La mesalazina oral no se recomienda en el Crohn.</strong> La budesonida no sirve como mantenimiento.',
      criterios_uci: 'Vómito con distensión, fiebre, masa dolorosa o absceso junto al ano.',
      criterios_tips: 'Observar sin fármaco solo se justifica con bajo riesgo, y con calprotectina y colonoscopia programadas.',
      criterios_trasplante: 'Colonoscopia o imagen para confirmar que la mucosa sana, no solo que el dolor se fue.',
      pronostico: 'Hasta la mitad tendrá una estrechez, un absceso o una fístula a los 20 años.',
      algoritmo: ['Confirmar con colonoscopia e imagen', '¿Tuberculosis?', 'Medir el riesgo', 'Dejar de fumar y suspender antiinflamatorios', 'Budesonida si es de íleon', 'Revisar con objetivos, no solo con síntomas']
    },
    {
      nombre: 'Enfermedad de Crohn moderada a grave',
      color: '#7a1f2e',
      definicion: 'Crohn con fiebre, pérdida de peso, dolor, anemia, úlceras profundas o complicaciones. También el que no responde al tratamiento inicial.',
      fisiopatologia: 'La inflamación mantenida deja cicatriz. Tratar pronto busca llegar antes de la estrechez y de la fístula, que los fármacos deshacen mal.',
      epidemiologia: 'En el ensayo PROFILE, empezar pronto con infliximab e inmunomodulador logró 79 % de remisión sin esteroide ni cirugía a las 48 semanas. Subir por pasos logró 15 %.',
      factores_riesgo: ['Diagnóstico en jóvenes', 'Enfermedad extensa', 'Úlceras profundas', 'Enfermedad perianal', 'Estrechez o fístula'],
      clinica: 'Dolor, diarrea, fiebre, pérdida de peso, masa en la fosa iliaca derecha, náusea o desnutrición.',
      criterios_dx: 'Síntomas más daño visible en la colonoscopia o en la imagen. Antes de tratar, contestar dos preguntas: ¿hay un absceso? ¿puede ser tuberculosis?',
      laboratorio: 'Lo del Crohn leve, más tuberculosis, hepatitis B y función hepática. Antes de azatioprina: actividad de TPMT y, si se puede, NUDT15.',
      imagen: 'Resonancia o tomografía del intestino delgado. Resonancia de pelvis si hay síntomas junto al ano.',
      dx_diferencial: 'Absceso, tuberculosis intestinal, <em>C. difficile</em>, linfoma y diarrea por ácidos biliares si ya le quitaron íleon.',
      tx_medico: 'Nutrición, hierro, vacunas, dejar de fumar. Prevención de trombosis si se hospitaliza.',
      tx_farmacologico: '<strong>Empezar un fármaco avanzado sin exigir que falle lo convencional.</strong> Opciones: infliximab (mejor con azatioprina), adalimumab, vedolizumab, ustekinumab o un anti-interleucina 23. El upadacitinib, después de un anti-TNF. Prednisona 40 a 60 mg al día como puente, por menos de 3 meses. Azatioprina 1,5 a 2,5 mg/kg al día: mantiene, no controla el brote.',
      criterios_uci: 'Obstrucción, peritonitis, absceso, choque o síntomas que siguen a pesar del esteroide: hospital. Descartado el absceso, metilprednisolona 40 a 60 mg al día por vena, y cirugía al tanto.',
      criterios_tips: 'Tras falla de un anti-TNF, el risankizumab superó al ustekinumab. El metotrexato, 25 mg por semana inyectado, causa malformaciones: exige anticoncepción segura.',
      criterios_trasplante: 'Medir con calprotectina, proteína C reactiva y colonoscopia o imagen, no solo con síntomas. Si pierde respuesta: nivel del fármaco. Metas mínimas: infliximab 5 µg/mL y adalimumab 7,5 µg/mL.',
      pronostico: 'Mejora con el tratamiento temprano, aunque muchos llegan a necesitar una cirugía.',
      algoritmo: ['¿Absceso? ¿Tuberculosis?', 'Tuberculosis latente, hepatitis B y vacunas', 'Fármaco avanzado temprano', 'Esteroide corto como puente', 'Medir la respuesta con datos objetivos', 'Falla: nivel, imagen y cambio de clase']
    },
    {
      nombre: 'Crohn perianal',
      color: '#8a4a5e',
      definicion: 'Fístulas, abscesos, fisuras o estrechez alrededor del ano por enfermedad de Crohn.',
      fisiopatologia: 'La inflamación perfora la pared del recto y abre un trayecto hacia la piel. Si el trayecto se cierra por fuera, el pus se acumula.',
      epidemiologia: 'Aparece hasta en uno de cada cuatro pacientes. Puede ser la primera señal del Crohn, y anuncia un curso más difícil.',
      factores_riesgo: ['Crohn con daño en el recto', 'Enfermedad de larga evolución'],
      clinica: 'Dolor, salida de pus, orificios en la piel, fiebre si hay absceso. Mucho dolor y poca salida: absceso hasta demostrar lo contrario.',
      criterios_dx: 'Exploración, resonancia de pelvis o ultrasonido endoscópico, y revisión bajo anestesia. Las tres se complementan. Ver el recto por endoscopia: si está inflamado, cambia el plan.',
      laboratorio: 'Biometría, proteína C reactiva, tuberculosis y hepatitis B antes del biológico.',
      imagen: 'Resonancia de pelvis: muestra el trayecto y las colecciones.',
      dx_diferencial: 'Fístula común sin Crohn, tuberculosis, hidradenitis, infección de transmisión sexual, actinomicosis y cáncer del canal anal.',
      tx_medico: 'Baños de asiento, analgesia y cuidado de la piel.',
      tx_farmacologico: 'Primero drenar. Después, <strong>infliximab</strong> 5 mg/kg en las semanas 0, 2 y 6: es el que tiene mejor prueba. Agregar metronidazol 10 a 20 mg/kg al día o ciprofloxacino 500 mg cada 12 horas, por 4 a 8 semanas. En una fístula simple se puede iniciar solo con antibiótico.',
      tx_intervencionista: 'Drenar el absceso y dejar un <strong>sedal</strong>, un hilo que mantiene abierto el trayecto, antes del biológico.',
      criterios_uci: 'Fiebre, dolor que crece, piel negra o crepitación: infección necrotizante. Cirugía inmediata.',
      criterios_tips: 'Dar infliximab con un absceso cerrado puede causar sepsis.',
      criterios_trasplante: 'Resonancia para confirmar el cierre: la piel cierra antes que el trayecto. En fístulas de muchos años, un cambio de los síntomas obliga a biopsia, por el riesgo de cáncer.',
      pronostico: 'Las recaídas son comunes. Va mejor cuando cirugía y gastroenterología tratan juntas.',
      algoritmo: ['¿Absceso? Drenar', 'Resonancia y revisión bajo anestesia', 'Sedal', 'Infliximab con antibiótico', 'Resonancia de control']
    },
    {
      nombre: 'Estenosis y absceso en el Crohn',
      color: '#6b3d2e',
      definicion: 'Las dos formas en que el Crohn llega a urgencias: un intestino estrecho que se obstruye, o una fístula que termina en absceso dentro del abdomen.',
      fisiopatologia: 'Una estrechez puede ser por inflamación, que se puede desinflamar, o por cicatriz, que no. Muchas tienen de las dos.',
      epidemiologia: 'La obstrucción por una estrechez del intestino delgado es la causa más común de operar un Crohn. La segunda es la fístula o el absceso.',
      factores_riesgo: ['Enfermedad en el íleon', 'Años de evolución', 'Retraso del tratamiento'],
      clinica: 'Estrechez: cólico después de comer, distensión y vómito. Absceso: fiebre, masa dolorosa, dolor al extender la cadera si toca el psoas.',
      criterios_dx: 'Tomografía o resonancia. El realce y el edema de la pared hablan de inflamación. La dilatación por arriba con poca inflamación habla de cicatriz. En el colon, toda estrechez se biopsia: puede ser cáncer.',
      laboratorio: 'Biometría, proteína C reactiva, electrolitos, creatinina, albúmina, y hemocultivos si hay fiebre.',
      imagen: 'Tomografía o resonancia del intestino: detectan abscesos con más de 90 % de exactitud. No usar cápsula.',
      dx_diferencial: 'Adherencias, cáncer, tuberculosis, apendicitis y diverticulitis.',
      tx_medico: 'Obstrucción: ayuno, líquidos y sonda si vomita. Mejorar la nutrición antes de operar, si hay tiempo.',
      tx_farmacologico: 'Absceso de más de 2 cm: <strong>antibiótico y drenaje, sin inmunosupresión hasta drenarlo</strong>. Estrechez con inflamación: anti-TNF; hay ensayo con adalimumab. Con cicatriz, los fármacos no la abren.',
      tx_intervencionista: 'Absceso: drenaje guiado por imagen o cirugía. Estrechez con cicatriz: dilatación con endoscopio, ampliar la zona estrecha o quitar el tramo.',
      criterios_uci: 'Peritonitis, choque, obstrucción con dolor continuo o lactato alto.',
      criterios_tips: 'El esteroide baja la fiebre y esconde el absceso. Con fiebre o masa, primero la imagen.',
      criterios_trasplante: 'Tras drenar: repetir la imagen y decidir entre cirugía y biológico.',
      pronostico: 'Tras el drenaje muchos necesitan cirugía, pero algunos se controlan solo con fármacos.',
      algoritmo: ['Imagen urgente', 'Absceso: antibiótico y drenar', 'Obstrucción: sonda y líquidos', '¿Inflamación o cicatriz?', 'Inflamación: fármacos', 'Cicatriz: dilatar u operar']
    },
    {
      nombre: 'Crohn después de la cirugía',
      color: '#4a5a3a',
      definicion: 'Quitar el tramo enfermo no cura el Crohn. Tras la cirugía hay que prevenir que regrese y buscarlo antes de que dé síntomas.',
      fisiopatologia: 'Suele volver justo arriba de la unión del intestino. Primero hay úlceras sin síntomas y, meses después, dolor.',
      epidemiologia: 'A los 5 años, cerca de la mitad tiene síntomas otra vez. En la endoscopia vuelve en casi 90 %.',
      factores_riesgo: ['Seguir fumando', 'Fístula, absceso o perforación previos', 'Dos cirugías o más'],
      clinica: 'Al principio, nada. Diarrea sin inflamación tras quitar íleon: pensar en ácidos biliares.',
      criterios_dx: 'Colonoscopia con íleon a los <strong>6 a 12 meses</strong>, aunque se sienta bien. Se gradúa de i0 a i4 (Rutgeerts). Con i2b o más, intensificar el tratamiento.',
      laboratorio: 'Calprotectina para vigilar entre colonoscopias. Vitamina B12 si se quitó íleon.',
      imagen: 'Resonancia o tomografía si la unión no se alcanza con el endoscopio.',
      dx_diferencial: 'Diarrea por ácidos biliares, sobrecrecimiento bacteriano, adherencias y estrechez de la unión.',
      tx_medico: 'Dejar de fumar: es el factor que sí se puede cambiar.',
      tx_farmacologico: 'Riesgo bajo: observar y hacer la colonoscopia. Riesgo alto: <strong>anti-TNF</strong>, o vedolizumab. El metronidazol, 1 a 2 g al día, puede ayudar con riesgo bajo, pero se tolera mal.',
      criterios_uci: 'Fiebre, dolor intenso o distensión en las primeras semanas: fuga de la unión.',
      criterios_tips: 'Esperar los síntomas es llegar tarde: la mucosa se daña antes.',
      criterios_trasplante: 'Si la primera colonoscopia es normal, seguir con calprotectina y repetirla según el riesgo.',
      pronostico: 'De i0 a i2a, 85 % o más sigue sin síntomas a 2 años.',
      algoritmo: ['Medir el riesgo antes del alta', 'Alto: anti-TNF', 'Bajo: observar', 'Colonoscopia a los 6 a 12 meses', 'i2b o más: subir el tratamiento']
    },
    {
      nombre: 'Manifestaciones fuera del intestino',
      color: '#7a5a2e',
      definicion: 'La enfermedad inflamatoria intestinal también enferma articulaciones, piel, ojos, hígado y vías biliares.',
      fisiopatologia: 'Unas siguen al intestino y mejoran cuando este se controla. Otras van por su cuenta.',
      epidemiologia: 'Las tiene de 20 a 50 % de los pacientes, más en el Crohn. La enfermedad también favorece la trombosis: el riesgo es de 2 a 3 veces mayor, y más durante un brote.',
      factores_riesgo: ['Crohn', 'Diagnóstico en la juventud', 'Más de 10 años de enfermedad'],
      clinica: '<strong>Siguen al intestino:</strong> artritis de pocas articulaciones grandes, eritema nodoso, epiescleritis y aftas. <strong>Van por su cuenta:</strong> espondiloartritis y artritis de muchas articulaciones. <strong>Relación incierta:</strong> uveítis, pioderma gangrenoso y colangitis esclerosante.',
      criterios_dx: 'Dolor de espalda que empieza antes de los 40 años y mejora al moverse: imagen de sacroiliacas. Ojo rojo con dolor o visión borrosa: oftalmología pronto. Fosfatasa alcalina y GGT altas y persistentes: colangiorresonancia.',
      laboratorio: 'Transaminasas, fosfatasa alcalina, GGT y bilirrubina de forma periódica.',
      imagen: 'Colangiorresonancia para la vía biliar. Resonancia de sacroiliacas.',
      dx_diferencial: 'Efecto de los fármacos: psoriasis por anti-TNF, pancreatitis por azatioprina o mesalazina, dolor articular al bajar el esteroide.',
      tx_medico: 'Tratar el intestino primero cuando la manifestación lo sigue. Enviar temprano a la especialidad que toca.',
      tx_farmacologico: 'Espondiloartritis: anti-TNF o inhibidor de JAK. Artritis periférica: controlar el intestino y anti-TNF. Pioderma: esteroide, y anti-TNF si no cede. Uveítis anterior: esteroide en gotas, indicado por oftalmología. Colangitis: el ácido ursodesoxicólico no cambia el curso. <strong>Evitar los antiinflamatorios comunes con enfermedad activa</strong>; si hacen falta, celecoxib o etoricoxib, a dosis baja y por pocos días.',
      criterios_uci: 'Ojo rojo doloroso con baja visión, fiebre con ictericia, úlcera de piel que crece en días, o pierna hinchada con falta de aire.',
      criterios_tips: 'No desbridar un pioderma gangrenoso: empeora. Ver Eritema nodoso y otros eritemas reactivos, y Espondiloartritis.',
      criterios_trasplante: 'La colangitis esclerosante necesita hepatología, y colonoscopia cada año desde que se diagnostica.',
      pronostico: 'La colangitis es la que más pesa: puede llevar a cirrosis, a cáncer de vía biliar y a trasplante.',
      algoritmo: ['Preguntar por espalda, articulaciones, piel, ojos y picazón', '¿Sigue al intestino? Tratar el intestino', 'Ojo rojo doloroso: oftalmología', 'Fosfatasa alta: colangiorresonancia', 'Elegir un fármaco que cubra las dos cosas']
    },
    {
      nombre: 'Vigilancia de cáncer de colon',
      color: '#3f6b52',
      definicion: 'Colonoscopias programadas para encontrar displasia antes de que sea cáncer. No es el tamizaje de la población general.',
      fisiopatologia: 'La inflamación mantenida durante años daña el ADN de la mucosa. Curar la mucosa es la mejor prevención.',
      epidemiologia: 'El riesgo es de 1,4 a 1,7 veces el de la población. Crece con los años: 0,8 % en los primeros 10, y 4,5 % después de 20.',
      factores_riesgo: ['Inflamación que persiste', 'Colangitis esclerosante', 'Enfermedad extensa y de muchos años', 'Displasia previa', 'Estrechez del colon', 'Padre, madre o hermano con cáncer colorrectal'],
      clinica: 'No da síntomas. Un cambio después de años estable obliga a mirar.',
      criterios_dx: 'Primera revisión a los <strong>8 años de iniciados los síntomas</strong>; con colangitis esclerosante, al diagnóstico. Después: <strong>cada año</strong> con inflamación moderada, displasia previa, colangitis o estrechez; <strong>cada 3 años</strong> con inflamación leve, enfermedad extensa, pólipos inflamatorios o familiar cercano con cáncer; <strong>cada 10 años</strong> si no hay nada de eso.',
      laboratorio: 'Ningún análisis reemplaza a la colonoscopia: los biomarcadores aún no están listos para este uso.',
      imagen: 'Colonoscopio de alta definición, de preferencia con tinte sobre la mucosa, y en remisión: la inflamación imita displasia.',
      dx_diferencial: 'Pólipo común fuera de la zona enferma: se trata como en cualquier persona.',
      tx_medico: 'Controlar la inflamación, no fumar y no faltar a la cita.',
      tx_farmacologico: 'No hay un fármaco que se dé solo para prevenir el cáncer. Lo que protege es mantener la mucosa sana con el tratamiento que ya necesita.',
      tx_intervencionista: 'La displasia visible se reseca y se vigila. Displasia invisible de alto grado o en varios sitios, confirmada: hablar de quitar el colon.',
      criterios_uci: 'No es una urgencia. Displasia de alto grado o estrechez nueva: valoración en semanas, no en meses.',
      criterios_tips: 'Solo proctitis, o Crohn solo del intestino delgado: tamizaje común. La guía estadounidense de Crohn vigila cuando el daño toma más de 30 % del colon.',
      criterios_trasplante: 'Recalcular el riesgo cada año y después de cada colonoscopia. A los 75 años, hablar de si vale la pena seguir.',
      pronostico: 'Vigilar cada 3 años o menos se asocia con un tercio menos de cáncer y dos tercios menos de muertes por cáncer.',
      algoritmo: ['¿Colon enfermo más allá del recto?', 'A los 8 años: colonoscopia en remisión', '¿Colangitis? Desde hoy y cada año', 'Clasificar: 1, 3 o 10 años', 'Displasia: segundo patólogo y sesión conjunta']
    },
    {
      nombre: 'Embarazo y enfermedad inflamatoria',
      color: '#8a4a7a',
      definicion: 'Lo que hace daño en el embarazo es la enfermedad activa, no la mayoría de los fármacos.',
      fisiopatologia: 'La inflamación afecta el crecimiento del bebé. Los biológicos que son anticuerpos cruzan la placenta, sobre todo al final, y siguen en la sangre del bebé durante meses.',
      epidemiologia: 'Con enfermedad activa sube el riesgo de parto antes de tiempo (razón de momios 2,4) y de peso bajo al nacer (3,8).',
      factores_riesgo: ['Concebir durante un brote', 'Suspender el tratamiento por miedo', 'Embarazo no planeado'],
      clinica: 'Un brote se parece al de siempre. No atribuir al embarazo la sangre ni la diarrea nocturna.',
      criterios_dx: 'Calprotectina para vigilar. Si hace falta imagen: ultrasonido intestinal, o resonancia sin gadolinio. La endoscopia se hace si va a cambiar la conducta, idealmente en el segundo trimestre.',
      laboratorio: 'Calprotectina, biometría y hierro. La hemoglobina y la albúmina bajan solas en el embarazo, y la proteína C reactiva puede subir un poco: no bastan para medir un brote.',
      imagen: 'Ultrasonido intestinal como primera opción.',
      dx_diferencial: 'Hiperémesis, apendicitis, infección intestinal, desprendimiento de placenta.',
      tx_medico: 'Planear el embarazo en remisión. Ácido fólico, sobre todo si toma sulfasalazina. Con enfermedad activa, preferir anticonceptivos sin estrógenos: estos suman riesgo de trombosis.',
      tx_farmacologico: '<strong>Seguir:</strong> mesalazina, sulfasalazina, azatioprina, anti-TNF, vedolizumab, ustekinumab y anti-interleucina 23. <strong>Suspender:</strong> metotrexato, al menos 3 meses antes de buscar el embarazo; inhibidores de JAK y moduladores de S1P. <strong>Brote:</strong> esteroide; si no basta, un anti-TNF. No empezar azatioprina sola en pleno brote.',
      criterios_uci: 'Colitis aguda grave: hospital que tenga obstetricia. No retrasar el tratamiento por el embarazo.',
      criterios_tips: '<strong>BCG del recién nacido: esperar al menos 6 meses</strong> si la madre recibió un anti-TNF en el embarazo. En México la BCG se aplica al nacer: avísalo por escrito. Las vacunas inactivadas van a su tiempo.',
      criterios_trasplante: 'La enfermedad sola no obliga a cesárea. Sí se sugiere con enfermedad activa junto al ano. Con reservorio, se decide caso por caso.',
      pronostico: 'En remisión, el resultado se acerca al de cualquier embarazo. Puede amamantar con casi todos los fármacos; no con metotrexato, inhibidores de JAK ni moduladores de S1P.',
      algoritmo: ['Preguntar por planes de embarazo en cada consulta', 'Metotrexato, JAK o S1P: cambiar antes', 'Concebir en remisión', 'No suspender lo que funciona', 'Calprotectina durante el embarazo', 'Avisar a pediatría sobre la BCG']
    },
    {
      nombre: 'Antes y durante un biológico',
      color: '#3d5a73',
      definicion: 'Lo que hay que revisar antes de bajar las defensas, y lo que se vigila después. Se empieza al sospechar que hará falta, no el día de la dosis.',
      fisiopatologia: 'El TNF mantiene encerrado al bacilo de la tuberculosis. Bloquearlo lo libera. La inmunosupresión también despierta al virus de la hepatitis B.',
      epidemiologia: 'Con anti-HBc positivo, la hepatitis B se reactivó en 3,6 % en un metaanálisis.',
      factores_riesgo: ['Contacto con tuberculosis', 'Infección por hepatitis B', 'Insuficiencia cardiaca, para los anti-TNF', 'Enfermedad desmielinizante, para los anti-TNF', 'Linfoma o cáncer previo, para los anti-TNF'],
      clinica: 'Fiebre en alguien con biológico es infección hasta demostrar lo contrario, y puede dar pocos síntomas.',
      criterios_dx: 'Tuberculosis: historia, IGRA o tuberculina, y radiografía de tórax. Se prefiere IGRA si recibió BCG. Hepatitis B: antígeno de superficie, anti-HBc y anti-HBs. Si el anti-HBc es positivo y el antígeno negativo: ADN viral.',
      laboratorio: 'IGRA, serología de hepatitis B, biometría y función hepática. TPMT antes de la azatioprina. Una prueba de tuberculosis negativa bajo inmunosupresión puede ser falsa: valorar repetirla.',
      imagen: 'Radiografía de tórax. Resonancia o tomografía si puede haber un absceso.',
      dx_diferencial: 'No aplica: es una lista de revisión.',
      tx_medico: 'Vacunas: influenza inactivada, neumococo, hepatitis A y B, VPH, COVID-19 y zóster. <strong>Las vivas no se ponen ya con inmunosupresión.</strong>',
      tx_farmacologico: 'Tuberculosis latente: empezar el tratamiento varias semanas antes del anti-TNF. Antígeno de hepatitis B positivo: antiviral antes del biológico y durante todo el tratamiento. Sin inmunidad a hepatitis B: vacunar.',
      criterios_uci: 'Fiebre con hipotensión o falta de aire. Ictericia o transaminasas muy altas.',
      criterios_tips: 'Los inhibidores de JAK aumentan el zóster y suben los lípidos: vacunar antes. En una colitis aguda grave estas pruebas se piden el primer día, para no retrasar el rescate.',
      criterios_trasplante: 'Biometría y función hepática periódicas. Volver a preguntar por contactos con tuberculosis en cada consulta.',
      pronostico: 'La revisión previa evita la mayoría de las reactivaciones.',
      algoritmo: ['Tuberculosis', 'Hepatitis B', 'Absceso', 'Corazón, nervios y cáncer previos', 'Vacunas', 'Planes de embarazo', 'Elegir el fármaco']
    },
    {
      nombre: 'Intestino irritable con diarrea',
      color: '#4a6a7a',
      definicion: 'Intestino irritable en el que más de 25 % de las evacuaciones anormales son blandas o líquidas, y menos de 25 % son duras.',
      fisiopatologia: 'Se combinan un intestino rápido, nervios muy sensibles, cambios de las bacterias y, en algunos, ácidos biliares de más. Cerca de 1 de cada 10 personas queda con intestino irritable después de una infección intestinal.',
      epidemiologia: 'Más común en mujeres y en adultos jóvenes.',
      factores_riesgo: ['Infección intestinal previa', 'Ansiedad o depresión', 'Sexo femenino'],
      clinica: 'Dolor que cambia al evacuar, urgencia, evacuaciones sueltas sobre todo en la mañana o al comer. No despierta por la noche.',
      criterios_dx: 'Roma IV: dolor 1 día por semana o más en los últimos 3 meses, con 2 de estos 3: se relaciona con evacuar, cambia la frecuencia, cambia la forma. Inicio hace 6 meses o más. Sin alarma, y con calprotectina y prueba celiaca normales.',
      laboratorio: 'Calprotectina, proteína C reactiva, anticuerpos contra transglutaminasa con IgA total. No pedir pruebas de alergia a alimentos de rutina.',
      imagen: 'Ninguna de rutina. Colonoscopia si hay alarma, si le toca por edad o si es mujer de 60 años o más con diarrea que no cede.',
      dx_diferencial: 'Enfermedad celiaca, colitis microscópica, intolerancia a la lactosa, diarrea por ácidos biliares, <em>Giardia</em>, enfermedad inflamatoria, metformina.',
      tx_medico: 'Explicar el diagnóstico con seguridad. Ejercicio de 3 a 5 días por semana. Dieta baja en FODMAP por 2 a 6 semanas y después <strong>reintroducir</strong>: no es para siempre. Mejor con nutrición.',
      tx_farmacologico: '<strong>Loperamida</strong> 2 a 4 mg, hasta 16 mg al día: mejora la diarrea, no el dolor. <strong>Rifaximina</strong> 550 mg cada 8 horas por 14 días; se puede repetir hasta 2 veces si recae. <strong>Amitriptilina</strong> 10 mg por la noche, con aumento lento, si predomina el dolor. Alosetrón y eluxadolina: no se consiguen en muchos países.',
      criterios_uci: 'Sangre, fiebre, deshidratación o pérdida de peso: no es solo intestino irritable.',
      criterios_tips: 'La eluxadolina no se da a quien no tiene vesícula: riesgo de pancreatitis. La guía estadounidense no recomienda probióticos ni secuestradores biliares de rutina.',
      criterios_trasplante: 'Revisar a las 4 a 8 semanas. Cambiar una sola cosa a la vez y anotar qué funcionó.',
      pronostico: 'Va y viene durante años. No acorta la vida.',
      algoritmo: ['Roma IV sin alarma', 'Calprotectina y celiaca', 'Explicar y ajustar la dieta', 'Diarrea: loperamida', 'Sigue: rifaximina', 'Dolor: amitriptilina a dosis baja']
    },
    {
      nombre: 'Intestino irritable con estreñimiento',
      color: '#5a6a3a',
      definicion: 'Intestino irritable en el que más de 25 % de las evacuaciones anormales son duras, y menos de 25 % son blandas. A diferencia del estreñimiento funcional, el dolor es lo principal.',
      fisiopatologia: 'El colon se mueve lento solo en 10 a 20 % de los pacientes. En otros, los músculos del piso pélvico se cierran al pujar en lugar de abrirse.',
      epidemiologia: 'Como todo intestino irritable, es más común en mujeres.',
      factores_riesgo: ['Sexo femenino', 'Opioides, anticolinérgicos y hierro oral, que lo empeoran', 'Poca actividad física'],
      clinica: 'Dolor y distensión que mejoran al evacuar, heces en bolitas, esfuerzo y sensación de evacuación incompleta.',
      criterios_dx: 'Roma IV con heces de Bristol 1 o 2 en más de 25 %. <strong>Tacto rectal</strong> pidiendo que puje: si el ano se cierra, sospechar disinergia y pedir manometría.',
      laboratorio: 'Biometría. Pruebas de tiroides solo si hay datos de hipotiroidismo.',
      imagen: 'Ninguna de rutina. Colonoscopia con alarma o si le toca tamizaje.',
      dx_diferencial: 'Estreñimiento funcional, fármacos, hipotiroidismo, cáncer de colon y disinergia del piso pélvico.',
      tx_medico: 'Fibra <strong>soluble</strong> (psyllium), con aumento lento. El salvado y otras fibras insolubles pueden empeorar los síntomas. Ejercicio, y horario para evacuar.',
      tx_farmacologico: '<strong>Polietilenglicol</strong>: ablanda las heces, pero no quita el dolor. Si no basta, donde haya: <strong>linaclotida</strong> 290 µg al día, plecanatida 3 mg al día, o lubiprostona 8 µg cada 12 horas en mujeres. Disinergia: terapia de biorretroalimentación, no más laxantes.',
      criterios_uci: 'Vómito, distensión y falta de gases: obstrucción.',
      criterios_tips: 'La lactulosa puede dar distensión, dolor y gases; el polietilenglicol se tolera mejor. Los tricíclicos empeoran el estreñimiento: si hacen falta por dolor, dosis bajas y laxante junto.',
      criterios_trasplante: 'Tacto anormal o sin respuesta al tratamiento: pruebas de función anorrectal.',
      pronostico: 'Crónico y benigno. Mejora más cuando se trata también el dolor.',
      algoritmo: ['Roma IV y revisar fármacos', 'Tacto rectal con esfuerzo', 'Psyllium', 'Polietilenglicol', 'Linaclotida o similar', 'Sin respuesta: manometría']
    },
    {
      nombre: 'Intestino irritable: dolor que no cede',
      color: '#6a4a5a',
      definicion: 'Dolor o distensión que sigue a pesar de ordenar la dieta y las evacuaciones.',
      fisiopatologia: 'El cerebro y el intestino se comunican en los dos sentidos. Cuando el dolor dura, el sistema nervioso amplifica señales normales. El dolor es real.',
      epidemiologia: 'Muchos pacientes tienen también ansiedad, depresión, fibromialgia o dispepsia funcional.',
      factores_riesgo: ['Ansiedad o depresión sin tratar', 'Miedo a un cáncer no hablado', 'Estudios repetidos sin explicación', 'Opioides'],
      clinica: 'Dolor casi diario, faltas al trabajo, dieta cada vez más restringida.',
      criterios_dx: 'Volver a preguntar por la alarma <strong>una vez</strong>, bien. Si nada cambió, no repetir la colonoscopia. Buscar ansiedad, depresión y un trastorno de la conducta alimentaria.',
      laboratorio: 'Solo lo que falte de la evaluación inicial.',
      imagen: 'Ninguna si no hay datos nuevos.',
      dx_diferencial: 'Endometriosis, dolor de la pared abdominal, efecto de opioides, porfiria, obstrucción intermitente por una estrechez.',
      tx_medico: 'Una sola persona a cargo y citas programadas. <strong>Terapia cognitivo-conductual</strong> o hipnoterapia dirigidas al intestino: funcionan, no son «el último recurso».',
      tx_farmacologico: '<strong>Amitriptilina</strong> o imipramina desde 10 mg por la noche, con aumento lento: hay que tratar a 4 o 5 para que mejore uno. <strong>Aceite de menta</strong>: ayuda al dolor; puede dar agruras. <strong>Antiespasmódicos</strong>, como pinaverio (dosis habitual 150 mg al día) o trimebutina (300 mg al día), repartidos en tres tomas: aquí las guías no coinciden.',
      criterios_uci: 'Ideas de suicidio, desnutrición, o dolor nuevo e intenso.',
      criterios_tips: 'El consenso centroamericano recomienda los antiespasmódicos. La guía estadounidense sugiere no usarlos, pero evaluó los que hay allá. <strong>Los opioides empeoran el dolor</strong>: no darlos. Los tricíclicos no se dan con QT largo ni con bloqueo de rama.',
      criterios_trasplante: 'El tricíclico tarda semanas: no juzgarlo a los pocos días.',
      pronostico: 'Una buena relación con el médico mejora el resultado y evita estudios.',
      algoritmo: ['Escuchar y nombrar el miedo', 'Revisar la alarma una vez', 'Antiespasmódico o menta por unas semanas', 'Amitriptilina a dosis baja', 'Terapia psicológica dirigida al intestino', 'Mismo médico, citas fijas']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La enfermedad inflamatoria se sigue con datos, no solo con síntomas. El intestino irritable, al revés: se sigue con lo que la persona siente.',
    parametros: [
      'Colitis aguda grave: contar evacuaciones todos los días y repetir la proteína C reactiva',
      'Día 3 del esteroide: decidir si hace falta rescate',
      'Tras un cambio de tratamiento: valorar cada 3 meses, con calprotectina',
      'Remisión: sin síntomas, mucosa sana y cero esteroide',
      'Crohn operado: colonoscopia a los 6 a 12 meses',
      'Ocho años de síntomas: primera colonoscopia de vigilancia',
      'Intestino irritable: revisar en 4 a 8 semanas, un cambio a la vez'
    ],
    criterios_uci_general: 'Seis evacuaciones o más con sangre y fiebre o taquicardia, abdomen distendido, vómito que no cede, dolor junto al ano con fiebre.',
    criterios_tips_general: 'Antes de decir «recaída», pedir C. difficile. Antes de dar un esteroide, pensar en absceso y en tuberculosis.',
    criterios_trasplante_general: 'Gastroenterología: todo Crohn, colitis que necesita esteroide, fosfatasa alcalina alta, planes de embarazo o duda con tuberculosis.',
    prevencion: 'No fumar, sobre todo en el Crohn. Evitar antiinflamatorios. No dejar la mesalazina ni el biológico al sentirse bien. Vacunas antes de la inmunosupresión. En el hospital, heparina preventiva. Cuidar el hueso si recibe esteroide repetido.'
  }
};

export const compCites = {
  'Diarrea crónica: ¿irritable o inflamación?': { epidemiologia: [3, 4], factores_riesgo: [1, 4], criterios_dx: [1, 3], laboratorio: [3], imagen: [3], dx_diferencial: [3, 4], tx_farmacologico: [1, 3], criterios_tips: [1], algoritmo: [3] },
  '¿Crohn o tuberculosis intestinal?': { definicion: [7], fisiopatologia: [7], clinica: [7], criterios_dx: [7], laboratorio: [7], imagen: [7], tx_farmacologico: [7], criterios_tips: [7], criterios_trasplante: [7], pronostico: [7], algoritmo: [7] },
  'Colitis ulcerosa leve a moderada': { definicion: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1] },
  'Colitis ulcerosa moderada a grave': { definicion: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1, 2], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1] },
  'Colitis aguda grave': { definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1] },
  'Infección sobre la colitis': { fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], criterios_tips: [1], algoritmo: [1] },
  'Reservoritis': { definicion: [10], epidemiologia: [10], clinica: [10], criterios_dx: [10], laboratorio: [10], tx_medico: [10], tx_farmacologico: [10], criterios_trasplante: [10], algoritmo: [10] },
  'Enfermedad de Crohn leve': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], tx_medico: [2], tx_farmacologico: [2], criterios_trasplante: [2], pronostico: [2], algoritmo: [2] },
  'Enfermedad de Crohn moderada a grave': { definicion: [2], epidemiologia: [2], criterios_dx: [2, 7], laboratorio: [2], imagen: [2], tx_farmacologico: [2], criterios_uci: [2], criterios_tips: [2], criterios_trasplante: [2], algoritmo: [2] },
  'Crohn perianal': { epidemiologia: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], tx_farmacologico: [2], tx_intervencionista: [2], criterios_trasplante: [2, 6], algoritmo: [2] },
  'Estenosis y absceso en el Crohn': { epidemiologia: [2], criterios_dx: [2, 6], laboratorio: [2], imagen: [2], tx_farmacologico: [2], tx_intervencionista: [2], pronostico: [2], algoritmo: [2] },
  'Crohn después de la cirugía': { epidemiologia: [2], factores_riesgo: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], pronostico: [2], algoritmo: [2] },
  'Manifestaciones fuera del intestino': { fisiopatologia: [8], epidemiologia: [8, 9], factores_riesgo: [8], clinica: [8], criterios_dx: [8], laboratorio: [8], imagen: [8], dx_diferencial: [8], tx_farmacologico: [8], criterios_trasplante: [6, 8], algoritmo: [8] },
  'Vigilancia de cáncer de colon': { epidemiologia: [6], factores_riesgo: [6], criterios_dx: [6], laboratorio: [6], imagen: [6], tx_medico: [6], tx_farmacologico: [6], tx_intervencionista: [6], criterios_tips: [2, 6], criterios_trasplante: [6], pronostico: [6], algoritmo: [6] },
  'Embarazo y enfermedad inflamatoria': { definicion: [9], epidemiologia: [9], criterios_dx: [9], laboratorio: [9], imagen: [9], tx_medico: [9], tx_farmacologico: [9], criterios_tips: [9], criterios_trasplante: [9], pronostico: [9], algoritmo: [9] },
  'Antes y durante un biológico': { epidemiologia: [2], factores_riesgo: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], criterios_tips: [1], algoritmo: [2] },
  'Intestino irritable con diarrea': { definicion: [3, 4], fisiopatologia: [3, 4], factores_riesgo: [4], criterios_dx: [3, 4], laboratorio: [3, 4], imagen: [3], dx_diferencial: [3, 4], tx_medico: [3, 4], tx_farmacologico: [3, 4, 5], criterios_tips: [3], algoritmo: [3, 4] },
  'Intestino irritable con estreñimiento': { definicion: [3, 4], fisiopatologia: [4], epidemiologia: [4], criterios_dx: [3, 4], laboratorio: [4], tx_medico: [3, 4], tx_farmacologico: [3, 4], criterios_tips: [4], criterios_trasplante: [4], algoritmo: [3, 4] },
  'Intestino irritable: dolor que no cede': { criterios_dx: [3], laboratorio: [3], tx_medico: [3, 4], tx_farmacologico: [3, 4, 5], criterios_tips: [3, 4], algoritmo: [3, 4] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Menos evacuaciones, pero el abdomen crece', p: 'Megacolon tóxico', desc: 'No es mejoría. Radiografía y cirugía hoy.' },
  { s: 'Dolor junto al ano que no deja sentarse', p: 'Absceso perianal', desc: 'Primero drenar. El biológico, después.' },
  { s: 'Fiebre, sudor nocturno y daño en íleon y ciego', p: 'Tuberculosis intestinal', desc: 'Biopsia para cultivo y tomografía de tórax antes del esteroide.' },
  { s: 'Úlcera en la pierna, dolorosa, de borde violáceo', p: 'Pioderma gangrenoso', desc: 'No desbridar. Preguntar por diarrea y sangre.' },
  { s: 'Ojo rojo con dolor y visión borrosa', p: 'Uveítis', desc: 'Oftalmología pronto. No basta con gotas lubricantes.' },
  { s: 'Se despierta de noche a evacuar', p: 'Rara vez es intestino irritable', desc: 'Buscar inflamación u otra causa.' }
];

export const escalaRefs = {
  'Diarrea crónica: ¿irritable o inflamación? (calculadora disponible)': [2, 3],
  'Intestino irritable: Roma IV y subtipo (calculadora disponible)': [3, 4],
  'Colitis ulcerosa: ¿qué tan grave? (calculadora disponible)': [1],
  'Colitis aguda grave: día 3 de esteroide (calculadora disponible)': [1],
  'Antes de un biológico (calculadora disponible)': [2],
  'Vigilancia de cáncer de colon (calculadora disponible)': [6]
};
export const escalaCalc = {
  'Diarrea crónica: ¿irritable o inflamación? (calculadora disponible)': 'eiiDiarreaCronica',
  'Intestino irritable: Roma IV y subtipo (calculadora disponible)': 'siiRomaIV',
  'Colitis ulcerosa: ¿qué tan grave? (calculadora disponible)': 'cucGravedad',
  'Colitis aguda grave: día 3 de esteroide (calculadora disponible)': 'cucDiaTres',
  'Antes de un biológico (calculadora disponible)': 'eiiPreBiologico',
  'Vigilancia de cáncer de colon (calculadora disponible)': 'eiiVigilancia'
};

export const compGroups = [
  { title: 'El diagnóstico', items: ['Diarrea crónica: ¿irritable o inflamación?', '¿Crohn o tuberculosis intestinal?'] },
  { title: 'Colitis ulcerosa', items: ['Colitis ulcerosa leve a moderada', 'Colitis ulcerosa moderada a grave', 'Colitis aguda grave', 'Infección sobre la colitis', 'Reservoritis'] },
  { title: 'Enfermedad de Crohn', items: ['Enfermedad de Crohn leve', 'Enfermedad de Crohn moderada a grave', 'Crohn perianal', 'Estenosis y absceso en el Crohn', 'Crohn después de la cirugía'] },
  { title: 'Más allá del intestino', items: ['Manifestaciones fuera del intestino', 'Vigilancia de cáncer de colon', 'Embarazo y enfermedad inflamatoria', 'Antes y durante un biológico'] },
  { title: 'Intestino irritable', items: ['Intestino irritable con diarrea', 'Intestino irritable con estreñimiento', 'Intestino irritable: dolor que no cede'] }
];

export const complicacionesIntro = 'Diecinueve fichas en cinco grupos: el diagnóstico, la colitis ulcerosa, el Crohn, lo que va más allá del intestino y el intestino irritable.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Primero la alarma. Sin alarma, la calprotectina ayuda a decidir quién necesita una colonoscopia. Antes de decir «colitis ulcerosa», descarta infección; antes de decir «Crohn», piensa en tuberculosis.';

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
  root: { title: 'Diarrea y dolor crónicos', color: '#5a4a7a', target: 'definicion' },
  branches: [
    { title: 'Colitis ulcerosa', sub: 'Continua, desde el recto', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Leve', sub: 'Mesalazina', color: '#a8562a', target: 'complicaciones' },
      { title: 'Aguda grave', sub: 'Hospital, día 3', color: '#5a1f2e', target: 'clasificacion' }
    ] },
    { title: 'Crohn', sub: 'Salta y atraviesa', color: '#7a5a2e', target: 'complicaciones', leaves: [
      { title: '¿Tuberculosis?', sub: 'Antes del esteroide', color: '#2e5a5a', target: 'complicaciones' },
      { title: '¿Absceso?', sub: 'Drenar primero', color: '#8a4a5e', target: 'complicaciones' },
      { title: 'Fármaco avanzado', sub: 'Temprano', color: '#3d5a73', target: 'clasificacion' }
    ] },
    { title: 'Intestino irritable', sub: 'Sin inflamación', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Roma IV', sub: 'Diagnóstico positivo', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Subtipo', sub: 'Guía el tratamiento', color: '#4a6a7a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2, 3, 4], laboratorio: [1, 3], no_invasivos: [1, 2, 3], imagen: [1, 2] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2, 6];
export const figurasDefinicion = ['colitis-crohn'];
export const figurasClasificacion = ['ruta-colitis-grave'];

// Dibujo propio, en 480 de ancho: a 390 px el texto sigue siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', NARANJA = '#a8562a', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const paso = (y, n, t1, t2, color) => `
  <circle cx="30" cy="${y}" r="17" fill="${color}"/>
  <text x="30" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${n}</text>
  <text x="62" y="${y - 4}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="62" y="${y + 16}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;

// Marco del colon visto de frente: ciego, ascendente, transverso, descendente, sigmoides y recto. dx mueve el dibujo.
const COLON = 'M48 150 V74 Q48 52 70 52 H150 Q172 52 172 74 V142 Q172 166 148 168 Q116 170 116 192 V214';
const ILEON = 'M48 142 Q74 146 80 128 Q86 110 104 120';
const colon = (dx, extra) => `<g transform="translate(${dx} 0)">
  <path d="${COLON}" fill="none" stroke="var(--ink-dim)" stroke-width="27" stroke-linejoin="round"/>
  <path d="${ILEON}" fill="none" stroke="var(--ink-dim)" stroke-width="15" stroke-linecap="round"/>
  <path d="${COLON}" fill="none" stroke="var(--panel)" stroke-width="22" stroke-linejoin="round"/>
  <path d="${ILEON}" fill="none" stroke="var(--panel)" stroke-width="10" stroke-linecap="round"/>
  ${extra}</g>`;

// Fila de la tabla Crohn / tuberculosis.
const fila = (y, dato, a, b) => `
  <line x1="6" y1="${y - 21}" x2="474" y2="${y - 21}" stroke="var(--line)"/>
  <text x="10" y="${y}" font-size="13.5" font-weight="700" fill="var(--ink)">${dato}</text>
  <text x="112" y="${y}" font-size="13.5" fill="var(--ink)">${a}</text>
  <text x="290" y="${y}" font-size="13.5" fill="var(--ink)">${b}</text>`;

export const figuras = {
  'colitis-crohn': {
    titulo: 'Dónde inflama cada una',
    fuente: 'Rubin et al. y Lichtenstein et al. ACG 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 306" role="img" aria-labelledby="cc-title cc-desc">
      <title id="cc-title">Colitis ulcerosa y enfermedad de Crohn en el colon</title>
      <desc id="cc-desc">A la izquierda, colitis ulcerosa: inflamación continua que empieza en el recto y sube por el lado izquierdo del colon. A la derecha, enfermedad de Crohn: el íleon final y tramos separados del colon, con zonas sanas entre ellos y el recto sano.</desc>
      <text x="110" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">Colitis ulcerosa</text>
      <text x="356" y="24" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">Crohn</text>
      <line x1="236" y1="10" x2="236" y2="296" stroke="var(--line)"/>
      ${colon(0, `<path d="M172 76 V142 Q172 166 148 168 Q116 170 116 192 V214" fill="none" stroke="${ROJO}" stroke-width="22" stroke-linejoin="round"/>`)}
      ${colon(246, `<path d="${ILEON}" fill="none" stroke="${ROJO}" stroke-width="10" stroke-linecap="round"/>
        <path d="M48 150 V122" fill="none" stroke="${ROJO}" stroke-width="22"/>
        <path d="M96 52 H124" fill="none" stroke="${ROJO}" stroke-width="22"/>
        <path d="M172 96 V120" fill="none" stroke="${ROJO}" stroke-width="22"/>`)}
      <text x="110" y="248" text-anchor="middle" font-size="13.5" fill="var(--ink)">Empieza en el recto y sube</text>
      <text x="110" y="269" text-anchor="middle" font-size="13.5" fill="var(--ink)">sin dejar huecos</text>
      <text x="110" y="290" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Capa superficial</text>
      <text x="356" y="248" text-anchor="middle" font-size="13.5" fill="var(--ink)">Íleon y tramos salteados</text>
      <text x="356" y="269" text-anchor="middle" font-size="13.5" fill="var(--ink)">Recto muchas veces sano</text>
      <text x="356" y="290" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Toda la pared</text>
    </svg>`
  },
  'ruta-colitis-grave': {
    titulo: 'Colitis aguda grave: los primeros días',
    fuente: 'Rubin et al. ACG 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="rg-title rg-desc">
      <title id="rg-title">Pasos de la colitis aguda grave desde el ingreso hasta la decisión</title>
      <desc id="rg-desc">Uno: al ingreso, prueba de C. difficile y radiografía de abdomen. Dos: el mismo día, esteroide por vena y heparina preventiva. Tres: antes de 72 horas, sigmoidoscopia con biopsias para citomegalovirus. Cuatro: día 3, si no responde, infliximab o ciclosporina. Cinco: si el rescate falla, o hay megacolon o perforación, cirugía.</desc>
      <line x1="30" y1="30" x2="30" y2="270" stroke="var(--line)" stroke-width="4"/>
      ${paso(30, 1, 'Ingreso', 'C. difficile, radiografía, tuberculosis y hepatitis B', AZUL)}
      ${paso(90, 2, 'El mismo día', 'Esteroide por vena y heparina, aunque sangre', NARANJA)}
      ${paso(150, 3, 'Antes de 72 horas', 'Sigmoidoscopia y biopsias (citomegalovirus)', AMBAR)}
      ${paso(210, 4, 'Día 3: ¿responde?', 'No: infliximab o ciclosporina, y avisar a cirugía', ROJO)}
      ${paso(270, 5, 'Rescate sin efecto, megacolon o perforación', 'Operar. No esperar otra semana', '#5a1f2e')}
    </svg>`
  },
  'crohn-tuberculosis': {
    titulo: '¿Crohn o tuberculosis intestinal?',
    fuente: 'Kedia et al. World J Gastroenterol 2019 (dibujo propio).',
    html: `<svg viewBox="0 0 480 326" role="img" aria-labelledby="ct-title ct-desc">
      <title id="ct-title">Datos que orientan a Crohn o a tuberculosis intestinal</title>
      <desc id="ct-desc">Crohn: diarrea y sangre, lesiones junto al ano, úlceras a lo largo, tramos salteados y granulomas pequeños. Tuberculosis: fiebre y sudor nocturno, ascitis o daño pulmonar, úlceras transversales, válvula ileocecal abierta y granulomas grandes. Confirman tuberculosis: necrosis caseosa, bacilo o ganglios con centro necrótico.</desc>
      <text x="112" y="24" font-size="15" font-weight="700" fill="var(--ink)">Crohn</text>
      <text x="290" y="24" font-size="15" font-weight="700" fill="var(--ink)">Tuberculosis</text>
      ${fila(56, 'Síntomas', 'Diarrea y sangre', 'Fiebre, sudor nocturno')}
      ${fila(90, 'Además', 'Lesión junto al ano', 'Ascitis, pulmón')}
      ${fila(124, 'Úlceras', 'A lo largo', 'Transversales')}
      ${fila(158, 'Colon', 'Tramos salteados', 'Válvula abierta')}
      ${fila(192, 'Granuloma', 'Pequeño y aislado', 'Grande y unido')}
      <rect x="6" y="216" width="468" height="104" rx="7" fill="var(--panel)" stroke="${VERDE}" stroke-width="2"/>
      <text x="22" y="242" font-size="15" font-weight="700" fill="var(--ink)">Esto sí confirma tuberculosis</text>
      <text x="22" y="265" font-size="13.5" fill="var(--ink)">Necrosis caseosa o bacilo en la biopsia</text>
      <text x="22" y="286" font-size="13.5" fill="var(--ink)">Ganglios con centro necrótico en la tomografía</text>
      <text x="22" y="308" font-size="13.5" fill="var(--ink-dim)">Que falten no la descarta.</text>
    </svg>`
  }
};
