// topics/electrocardiograma/content.js - cómo se toma, cómo se lee en orden y qué no se puede pasar por alto en un ECG de 12 derivaciones.
//
// Fuera: tratamiento de arritmias, marcapasos y puntuación del QT largo, en arritmias; del infarto, en cardiopatia-isquemica;
// de la hiperpotasemia, en sodio-potasio-acido-base; fármacos que alargan el QT, en interacciones-farmacologicas.
//
// Avisos de lectura:
//   - ST elevado: los cortes son los de [15], p. 19, y [16], p. 10. Los signos de oclusión sin esos cortes vienen de [17] a [20], casi todos del mismo grupo.
//   - ST descendido: [18] mira dónde es máximo (V1 a V4); [15] pide al menos 1 mm en 6 derivaciones más aVR o V1 para tronco o varios vasos.
//   - aVR: [23] presenta dos oclusiones completas del tronco sin elevación en aVR. [22] no lo encontró predictor independiente de muerte.
//   - Bloqueo de rama izquierda: [24] validó su regla en 107 pacientes; [15] pide tratar como infarto si la sospecha es alta, diga lo que diga la regla.
//   - QT con QRS ancho: [8] resta (QRS - 100). [34] usa otra fórmula y solo se probó en bloqueo bifascicular con estimulación.
//   - QT por niveles: normal por debajo de 450 y 460 ms en [44] y [43]; largo desde 470 y 480 en [8]; peligro por encima de 500. El corte de diagnóstico congénito es el de [35].
//   - PR: [43] recoge límites de 216 y 224 ms en nigerianos sanos. El de 200 ms es una convención.
//   - Hipertrofia: tres reglas con cortes distintos por sexo, [29] y [30]. Ninguna descarta.
//   - Morfología de las ramas: descrita con [12] (V1) y [9]. No hay guía abierta con los criterios completos.
//   - Orden de lectura en nueve pasos y consejos de comparación con el previo: elaboración propia sobre [1].
export const meta = {
  id: 'electrocardiograma',
  titulo: 'Electrocardiograma',
  accent: '#8a2f45'
};

export const definicionText = `<p style="margin:0 0 14px;">El electrocardiograma dibuja <strong>la electricidad del corazón</strong> vista desde doce ángulos. Tarda un minuto y cambia lo que haces en el siguiente.</p>
<p style="margin:0 0 14px;">No hay que saberse doscientos trazos. Hay que leer <strong>siempre en el mismo orden</strong> y conocer los pocos que no pueden esperar.</p>
<p style="margin:0;">Y tres reglas: míralo <strong>con el paciente enfrente</strong>, compáralo <strong>con el anterior</strong> y, si no te convence, <strong>repítelo</strong>.</p>`;
export const definicionCite = [1, 15];

export const bibliografia = [
  'Meek S, Morris F. Introduction. I: Leads, rate, rhythm, and cardiac axis. BMJ. 2002;324(7334):415-418. doi:10.1136/bmj.324.7334.415',
  'Rolskov Bojsen S, Räder SB, Holst AG, Kayser L, Ringsted C, Hastrup Svendsen J, et al. The acquisition and retention of ECG interpretation skills after a standardized web-based ECG tutorial: a randomised study. BMC Med Educ. 2015;15:36. doi:10.1186/s12909-015-0319-0',
  'Esomonye TC, Makawi A, Azees R, Ghali JK, Burgess K, Udongwo N, et al. A Burst-Learning Electrocardiogram Curriculum for Internal Medicine Residents: A Single-Center Quality Improvement Initiative. JACC Case Rep. 2026;31(31):108886. doi:10.1016/j.jaccas.2026.108886',
  'Ramadurai S, Varadarajan V, Lasrado AA, Vignesh RKB, Venkatesan R, Gopalan S. A Study of the Frequency of Lead Reversal at a Tertiary Care Institution. Cureus. 2025;17(9):e92345. doi:10.7759/cureus.92345',
  'Rjoob K, Bond R, Finlay D, McGilligan V, Leslie SJ, Rababah A, et al. Reliable Deep Learning-Based Detection of Misplaced Chest Electrodes During Electrocardiogram Recording: Algorithm Development and Validation. JMIR Med Inform. 2021;9(4):e25347. doi:10.2196/25347',
  'Rehman M, Rehman NU. Precordial ECG Lead Mispositioning: Its Incidence and Estimated Cost to Healthcare. Cureus. 2020;12(7):e9040. doi:10.7759/cureus.9040',
  'Deutsch A, Poroksy K, Westafer L, Visintainer P, Mader T. Validity of Computer-interpreted "Normal" and "Otherwise Normal" ECG in Emergency Department Triage Patients. West J Emerg Med. 2024;25(1):3-8. doi:10.5811/westjem.58464',
  'Alqarawi W, Allwaim M. Prevalence and predictors of false positive QTc prolongation by the automated measurement. Front Cardiovasc Med. 2024;11:1465264. doi:10.3389/fcvm.2024.1465264',
  'Rankinen J, Haataja P, Lyytikäinen LP, Huhtala H, Lehtimäki T, Kähönen M, et al. Long-term outcome of intraventricular conduction delays in the general population. Ann Noninvasive Electrocardiol. 2021;26(1):e12788. doi:10.1111/anec.12788',
  'Elizari MV. Fascicular Blocks: Update 2019. Curr Cardiol Rev. 2021;17(1):31-40. doi:10.2174/1573403x16666200708111928',
  'Glikson M, Nielsen JC, Kronborg MB, Michowitz Y, Auricchio A, Barbash IM, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427-3520. doi:10.1093/eurheartj/ehab364',
  'Abedin Z. Differential diagnosis of wide QRS tachycardia: A review. J Arrhythm. 2021;37(5):1162-1172. doi:10.1002/joa3.12599',
  'Van Gelder IC, Rienstra M, Bunting KV, Casado-Arroyo R, Caso V, Crijns HJGM, et al. 2024 ESC Guidelines for the management of atrial fibrillation. Eur Heart J. 2024;45(36):3314-3414. doi:10.1093/eurheartj/ehae176',
  'Teixeira CM, Pereira TA, Lebreiro AM, Carvalho SA. Accuracy of the Electrocardiogram in Localizing the Accessory Pathway in Patients with Wolff-Parkinson-White Pattern. Arq Bras Cardiol. 2016;107(4):331-338. doi:10.5935/abc.20160132',
  'Byrne RA, Rossello X, Coughlan JJ, Barbato E, Berry C, Chieffo A, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J. 2023;44(38):3720-3826. doi:10.1093/eurheartj/ehad191',
  'Rao SV, O’Donoghue ML, Ruel M, Rab T, Tamis-Holland JE, Alexander JH, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation. 2025;151. doi:10.1161/CIR.0000000000001309',
  'Pendell Meyers H, Bracey A, Lee D, Lichtenheld A, Li WJ, Singer DD, et al. Accuracy of OMI ECG findings versus STEMI criteria for diagnosis of acute coronary occlusion myocardial infarction. Int J Cardiol Heart Vasc. 2021;33:100767. doi:10.1016/j.ijcha.2021.100767',
  'Meyers HP, Bracey A, Lee D, Lichtenheld A, Li WJ, Singer DD, et al. Ischemic ST-Segment Depression Maximal in V1-V4 (Versus V5-V6) of Any Amplitude Is Specific for Occlusion Myocardial Infarction (Versus Nonocclusive Ischemia). J Am Heart Assoc. 2021;10(23):e022866. doi:10.1161/JAHA.121.022866',
  'Meyers HP, Simančík F, Herman R, Rafajdus A, Frick WH, Nunes de Alencar J, et al. Hyperacute T Waves Are Specific for Occlusion Myocardial Infarction, Even Without Diagnostic ST-Segment Elevation. JACC Adv. 2025;4(10 Pt 2):102120. doi:10.1016/j.jacadv.2025.102120',
  'Zhan ZQ, Li Y, Han LH, Nikus KC, Birnbaum Y, Baranchuk A. The de Winter ECG pattern: Distribution and morphology of ST depression. Ann Noninvasive Electrocardiol. 2020;25(5):e12783. doi:10.1111/anec.12783',
  'Zhou L, Gong X, Dong T, Cui HH, Chen H, Li H. Wellens\' syndrome: incidence, characteristics, and long-term clinical outcomes. BMC Cardiovasc Disord. 2022;22(1):176. doi:10.1186/s12872-022-02560-6',
  'Wang A, Singh V, Duan Y, Su X, Su H, Zhang M, et al. Prognostic implications of ST-segment elevation in lead aVR in patients with acute coronary syndrome: A meta-analysis. Ann Noninvasive Electrocardiol. 2021;26(1):e12811. doi:10.1111/anec.12811',
  'González-Bravo DH, Escabí-Mendoza J. Electrocardiographic Recognition of Unprotected Left Main ST-Segment Elevation Myocardial Infarction: Looking Beyond aVR. JACC Case Rep. 2021;3(5):754-759. doi:10.1016/j.jaccas.2021.02.014',
  'Di Marco A, Rodriguez M, Cinca J, Bayes-Genis A, Ortiz-Perez JT, Ariza-Solé A, et al. New Electrocardiographic Algorithm for the Diagnosis of Acute Myocardial Infarction in Patients With Left Bundle Branch Block. J Am Heart Assoc. 2020;9(14):e015573. doi:10.1161/JAHA.119.015573',
  'Schulz-Menger J, Collini V, Gröschel J, Adler Y, Brucato A, Christian V, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Eur Heart J. 2025. doi:10.1093/eurheartj/ehaf192',
  'Elenizi K. Prevalence and Clinical Significance of Early Repolarization in Athletes: A Systematic Review. Ann Noninvasive Electrocardiol. 2025;30(1):e70032. doi:10.1111/anec.70032',
  'Frangieh AH, Obeid S, Ghadri JR, Imori Y, D\'Ascenzo F, Kovac M, et al. ECG Criteria to Differentiate Between Takotsubo (Stress) Cardiomyopathy and Myocardial Infarction. J Am Heart Assoc. 2016;5(6):e003418. doi:10.1161/JAHA.116.003418',
  'Bacharova L, Chevalier P, Gorenek B, Jons C, Li YG, Locati ET, et al. ISE/ISHNE expert consensus statement on the ECG diagnosis of left ventricular hypertrophy: The change of the paradigm. Ann Noninvasive Electrocardiol. 2024;29(1):e13097. doi:10.1111/anec.13097',
  'Park JK, Shin JH, Kim SH, Lim YH, Kim KS, Kim SG, et al. A comparison of Cornell and Sokolow-Lyon electrocardiographic criteria for left ventricular hypertrophy in Korean patients. Korean Circ J. 2012;42(9):606-613. doi:10.4070/kcj.2012.42.9.606',
  'Tavares CAM, Samesima N, Hajjar LA, Godoy LC, Padrão EMH, Lazar Neto F, et al. Clinical applicability and diagnostic performance of electrocardiographic criteria for left ventricular hypertrophy diagnosis in older adults. Sci Rep. 2021;11(1):11516. doi:10.1038/s41598-021-91083-9',
  'Blyth KG, Kinsella J, Hakacova N, McLure LE, Siddiqui AM, Wagner GS, et al. Quantitative estimation of right ventricular hypertrophy using ECG criteria in patients with pulmonary hypertension: A comparison with cardiac MRI. Pulm Circ. 2011;1(4):470-474. doi:10.4103/2045-8932.93546',
  'Krintratun S, Srichuachom W, Wongtanasarasin W. Prevalence of Electrocardiographic Abnormalities in Patients with Acute Pulmonary Embolism: A Systematic Review and Meta-Analysis. J Clin Med. 2025;14(13):4750. doi:10.3390/jcm14134750',
  'De Oliveira Neto NR, De Oliveira WS, Campos Pinto GD, De Oliveira ESR, Da Silveira Barros MDND. A Practical Method for QTc Interval Measurement. Cureus. 2020;12(12):e12122. doi:10.7759/cureus.12122',
  'Erkapic D, Frommeyer G, Brettner N, Sözener K, Crijns HJGM, Seyfarth M, et al. QTc interval evaluation in patients with right bundle branch block or bifascicular blocks. Clin Cardiol. 2020;43(9):957-962. doi:10.1002/clc.23389',
  'Zeppenfeld K, Tfelt-Hansen J, de Riva M, Winkel BG, Behr ER, Blom NA, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. Eur Heart J. 2022;43(40):3997-4126. doi:10.1093/eurheartj/ehac262',
  'Durfey N, Lehnhof B, Bergeson A, Durfey SNM, Leytin V, McAteer K, et al. Severe Hyperkalemia: Can the Electrocardiogram Risk Stratify for Short-term Adverse Events? West J Emerg Med. 2017;18(5):963-971. doi:10.5811/westjem.2017.6.33033',
  'Quintero JA, Medina CA, Penagos F, Montesdeoca JA, Orozco GA, Saavedra-Castrillón J, et al. Electrocardiographic Abnormalities in Patients with Hyperkalemia: A Retrospective Study in an Emergency Department in Colombia. Open Access Emerg Med. 2024;16:133-144. doi:10.2147/OAEM.S455159',
  'Ryuge A, Nomura A, Shimizu H, Fujita Y. Warning: The ECG May Be Normal in Severe Hyperkalemia. Intern Med. 2017;56(16):2243-2244. doi:10.2169/internalmedicine.6895-15',
  'Tse G, Li KHC, Cheung CKY, Letsas KP, Bhardwaj A, Sawant AC, et al. Arrhythmogenic Mechanisms in Hypokalaemia: Insights From Pre-clinical Models. Front Cardiovasc Med. 2021;8:620539. doi:10.3389/fcvm.2021.620539',
  'Swe T, Dogar MH. Type 1 Brugada pattern electrocardiogram induced by hypokalemia. J Family Med Prim Care. 2016;5(3):709-711. doi:10.4103/2249-4863.197295',
  'Khatiwada P, Clark L, Khunger A, Rijal BB, Ritter J. A Case Report of Flecainide Toxicity With Review of Literature. Cureus. 2022;14(2):e22261. doi:10.7759/cureus.22261',
  'Maeda S, Abe I, Zaizen H, Takahashi N. J-wave change during rewarming therapy for accidental hypothermia. Acute Med Surg. 2021;8(1):e628. doi:10.1002/ams2.628',
  'Egharevba JE, Uche CN, Egwim CN, Grace A, Olwit G, Pitua I, et al. Sex and Age Differences in Electrocardiographic Parameters Among Adults With Normal ECGs at a Single Diagnostic Centre in Owerri, Nigeria: A Retrospective Cross-Sectional Study. Ann Noninvasive Electrocardiol. 2026;31(6):e70257. doi:10.1111/anec.70257',
  'Khatib R, Sabir FRN, Omari C, Pepper C, Tayebjee MH. Managing drug-induced QT prolongation in clinical practice. Postgrad Med J. 2021;97(1149):452-458. doi:10.1136/postgradmedj-2020-138661'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puede esperar unos minutos',
      tituloB: 'Actúa ya',
      compensada: 'Paciente estable, sin dolor de pecho, trazo igual al anterior. Léelo completo, en orden, y anota lo que encontraste.',
      descompensada: 'Dolor de pecho con ST elevado. QRS ancho y rápido. Pausas o pulso muy lento con síncope. QRS que se ensancha en un paciente renal. Aquí el ECG y el tratamiento van juntos.'
    },
    laboratorio: [
      { prueba: 'Potasio', utilidad: 'Pedirlo ante T picudas, QRS ancho sin explicación o pulso lento. El ECG no lo sustituye en ningún sentido.' },
      { prueba: 'Troponina', utilidad: 'Confirma daño. No se espera el resultado para actuar si el ST está elevado y hay dolor.' },
      { prueba: 'Magnesio y calcio', utilidad: 'Con QT largo o arritmia ventricular.' }
    ],
    no_invasivos: [
      { metodo: 'PR', interpretacion: 'Del inicio de la P al inicio del QRS. Largo: bloqueo de primer grado. Corto: buscar onda delta.', cutoff: '120 a 200 ms (3 a 5 cuadritos)' },
      { metodo: 'QRS', interpretacion: 'Ancho: bloqueo de rama, ritmo ventricular, preexcitación, marcapasos, potasio alto o un fármaco.', cutoff: 'Ancho: 120 ms o más (3 cuadritos)' },
      { metodo: 'QTc', interpretacion: 'Del inicio del QRS al final de la T, corregido por la frecuencia.', cutoff: 'Prolongado: 450 ms o más en hombres, 460 en mujeres. Largo: 470 y 480. Riesgo alto: más de 500' },
      { metodo: 'Eje', interpretacion: 'Hacia dónde va el QRS. Se saca con I, II y III.', cutoff: '-30° a 90°' }
    ],
    imagen: [
      { modalidad: 'V7 a V9', hallazgos: 'En la espalda. Si el ST está descendido en V1 a V3 o sospechas de la circunfleja.' },
      { modalidad: 'V3R y V4R', hallazgos: 'En el lado derecho del tórax. En todo infarto inferior.' },
      { modalidad: 'Ecocardiograma', hallazgos: 'Cuando el ECG no aclara: movimiento de la pared, tamaño del ventrículo derecho, líquido en el pericardio.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las seis herramientas hacen la cuenta. <strong>Lo que midas lo decides tú</strong>: si el punto J está mal puesto o el QT mal medido, el resultado también.',
    escalas: [
      { nombre: 'Frecuencia (calculadora disponible)', componentes: 'Cuadros grandes o chicos · o QRS en 10 segundos', formula: '300 ÷ cuadros grandes; 1500 ÷ cuadros chicos; QRS en 10 s × 6.', interpretacion: 'Si el ritmo es irregular, solo sirve contar los QRS en 10 segundos.' },
      { nombre: 'Eje eléctrico (calculadora disponible)', componentes: 'QRS en I, II y III', formula: '¿Positivo o negativo?', interpretacion: 'Normal, izquierdo, derecho o extremo. Avisa si la combinación es imposible.' },
      { nombre: 'QT corregido (calculadora disponible)', componentes: 'QT · frecuencia · QRS · sexo', formula: 'Bazett, Fridericia y Hodges.', interpretacion: 'Bazett exagera con la frecuencia alta. Con QRS ancho descuenta lo que sobra.' },
      { nombre: '¿El ST está elevado? (calculadora disponible)', componentes: 'Sexo · edad · mm en el punto J', formula: 'Dos derivaciones vecinas.', interpretacion: 'Compara con los cortes de 2023 y recuerda qué más buscar si no se cumplen.' },
      { nombre: 'Infarto con bloqueo de rama izquierda (calculadora disponible)', componentes: 'ST en la misma dirección del QRS · ST en QRS pequeños', formula: 'Algoritmo BARCELONA.', interpretacion: 'Positivo con uno de los dos. Negativo no descarta si la sospecha es alta.' },
      { nombre: 'Hipertrofia del ventrículo izquierdo (calculadora disponible)', componentes: 'Milímetros de R y S · sexo', formula: 'Sokolow-Lyon, Cornell y Peguero-Lo Presti.', interpretacion: 'Si es positiva, orienta. Si es negativa, no descarta.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Un orden fijo', color: '#8a2f45', figura: 'cuadros',
      definicion: 'Leer siempre igual evita quedarse con <strong>lo primero que salta a la vista</strong>.',
      criterios_dx: 'El papel corre a <strong>25 mm por segundo</strong>. Un cuadrito son 0.04 s y uno grande, 0.2 s. De alto, 10 mm son 1 mV.',
      complementarios: '<strong>Antes de leer:</strong> nombre, hora, si había dolor, velocidad y calibración. A 50 mm por segundo todo se ve al doble de ancho.',
      tx_medico: 'Al final, una frase: «ritmo sinusal a 80, eje normal, sin cambios de isquemia, igual al de marzo».',
      criterios_tips: 'No escribir «ECG normal» sin haberlo comparado con el previo, si existe.',
      algoritmo: ['Nombre, hora y calibración', 'Frecuencia', 'Ritmo', 'Eje', 'PR', 'QRS', 'ST', 'Onda T y QT', 'Comparar con el previo']
    },
    {
      nombre: 'Dónde va cada electrodo', color: '#3d5a73', figura: 'electrodos',
      definicion: 'Un electrodo fuera de lugar puede <strong>inventar un infarto o esconderlo</strong>.',
      criterios_dx: '<strong>V1:</strong> cuarto espacio, borde derecho del esternón. <strong>V2:</strong> igual, a la izquierda. <strong>V4:</strong> quinto espacio, línea media clavicular. <strong>V3:</strong> entre V2 y V4. <strong>V5 y V6:</strong> a la altura de V4, línea axilar anterior y media.',
      dx_diferencial: 'V1 y V2 demasiado altos pueden simular un patrón de Brugada o un infarto.',
      epidemiologia: 'En un estudio, los médicos reconocieron el electrodo mal puesto solo el 60 % de las veces. En otro, 1 de cada 10 trazos podía parecer infarto por la forma en que crecía la R.',
      tx_medico: 'Palpar el ángulo del esternón: ahí está la segunda costilla. Contar desde ahí, no a ojo.',
      algoritmo: ['Palpar el ángulo del esternón', 'Bajar al cuarto espacio', 'V1 y V2', 'V4', 'V3, V5 y V6']
    },
    {
      nombre: 'Cables cambiados', color: '#a0622d',
      definicion: 'Pasa en cerca de <strong>1 de cada 70 trazos</strong>.',
      criterios_dx: '<strong>Brazos cambiados:</strong> I de cabeza y aVR positiva. <strong>Brazo izquierdo con pierna izquierda:</strong> III de cabeza y aVR sigue negativa; es el más frecuente y el que menos se nota.',
      clinica: 'Un cambio llamativo en un paciente que está igual que ayer.',
      dx_diferencial: 'Dextrocardia: I también está de cabeza, pero la R no crece hacia V6.',
      tx_medico: 'Revisar los cables y repetirlo antes de tratar el papel.',
      algoritmo: ['¿aVR positiva?', '¿I de cabeza?', 'Revisar los cables', 'Repetir']
    },
    {
      nombre: 'Lo que dice la máquina', color: '#5a4a7a',
      definicion: 'La lectura automática es <strong>una segunda opinión</strong>, no el diagnóstico.',
      criterios_dx: 'En un estudio de 2,275 trazos de urgencias, cuando la máquina dijo «normal» <strong>ninguno era un infarto con ST elevado</strong>. Fue un solo hospital y una sola marca.',
      epidemiologia: 'Cuando dijo «QT largo», acertó en 1 de cada 3. Cuando dijo que no era largo, casi siempre tuvo razón.',
      criterios_tips: 'No mandar a casa a alguien con dolor porque el papel dice «normal». Un ECG normal no descarta un síndrome coronario.',
      tx_medico: 'Leer primero sin ver la interpretación. Después comparar.'
    },
    {
      nombre: 'Rápido o lento', color: '#3d5a73',
      definicion: 'La frecuencia sale de <strong>contar cuadros entre dos R</strong>.',
      criterios_dx: '<strong>Regular:</strong> 300 entre los cuadros grandes. <strong>Irregular:</strong> contar los QRS en 10 segundos y multiplicar por 6. Taquicardia: más de 100. Bradicardia: menos de 60.',
      complementarios: 'Para aprenderse: 1 cuadro 300, 2 cuadros 150, 3 cuadros 100, 4 cuadros 75, 5 cuadros 60.',
      dx_diferencial: 'Menos de 60 es normal en jóvenes, deportistas y durante el sueño.',
      tx_medico: 'Lo que urge no es el número. Es si hay hipotensión, síncope, dolor de pecho o confusión.',
      algoritmo: ['¿Regular?', 'Sí: 300 entre cuadros', 'No: QRS en 10 s por 6', '¿Cómo está el paciente?']
    },
    {
      nombre: '¿Es ritmo sinusal?', color: '#3f6b52',
      definicion: 'El impulso nace donde debe y <strong>baja uno a uno</strong>.',
      criterios_dx: 'P positiva en <strong>I y II</strong>, y cada P seguida de un QRS. La frecuencia va de 60 a 99.',
      complementarios: 'Se busca en II, donde mejor se ve la P. Si no aparece, mirar V1.',
      dx_diferencial: 'La arritmia sinusal sube al inspirar y baja al espirar. Es normal en jóvenes.',
      pronostico: 'En personas sanas también puede haber bradicardia, primer grado, Wenckebach y ritmo de la unión.',
      algoritmo: ['¿Hay P?', '¿Positiva en I y II?', '¿Una por cada QRS?', '¿El PR es constante?']
    },
    {
      nombre: 'Irregular y sin ondas P', color: '#8c2e3a',
      definicion: 'Lo más probable es <strong>fibrilación auricular</strong>.',
      criterios_dx: 'Sin ondas P que se repitan y con distancias entre R que no siguen ningún patrón. Basta un ECG de 12 derivaciones, o una tira de <strong>30 segundos o más</strong>.',
      dx_diferencial: 'Con extrasístoles sí hay P entre los latidos adelantados. El temblor simula fibrilación: tocar el pulso.',
      complementarios: 'Si es muy rápida, el QRS es ancho y cambia de forma, pensar en una vía accesoria.',
      tx_medico: 'Anticoagulación y control de la frecuencia: ver Fibrilación Auricular.',
      algoritmo: ['Tomar el pulso', '¿Hay P?', '¿Irregular sin patrón?', '¿QRS angosto?']
    },
    {
      nombre: 'El eje', color: '#4a5a8a', figura: 'eje',
      definicion: 'La <strong>dirección general</strong> en que avanza el QRS.',
      criterios_dx: '<strong>Normal:</strong> I y II positivas. <strong>Izquierdo:</strong> I positiva, II y III negativas. <strong>Derecho:</strong> I negativa, III positiva. El normal va de -30° a 90°.',
      complementarios: 'Más fino: buscar la derivación donde el QRS sube y baja lo mismo. El eje está a 90° de ella.',
      dx_diferencial: '<strong>Izquierdo:</strong> hemibloqueo anterior, infarto inferior. <strong>Derecho:</strong> ventrículo derecho cargado, hemibloqueo posterior, brazos cambiados.',
      tx_medico: 'Un eje que cambió desde ayer importa más que uno raro de siempre.',
      algoritmo: ['Mirar I', 'Mirar II', 'Mirar III', '¿Es nuevo?']
    },
    {
      nombre: 'PR largo y latidos que faltan', color: '#8c2e3a', figura: 'bloqueos',
      definicion: 'El impulso tarda en pasar a los ventrículos, <strong>se pierde a veces o no pasa nunca</strong>.',
      criterios_dx: '<strong>Primer grado:</strong> PR de más de 200 ms, todas pasan. <strong>Wenckebach:</strong> el PR crece hasta que una P no pasa. <strong>Mobitz II:</strong> una P no pasa y el PR no había cambiado. <strong>Alto grado:</strong> 3 P o más por cada QRS. <strong>Completo:</strong> P y QRS van cada quien por su lado.',
      dx_diferencial: 'Extrasístole auricular que no pasa: la P bloqueada viene adelantada. No es bloqueo.',
      epidemiologia: 'El límite de 200 ms es una convención. En nigerianos sanos llegó a 216 en hombres y 224 en mujeres.',
      pronostico: 'Wenckebach suele ser benigno. Mobitz II, alto grado y completo pueden terminar en pausas largas y muerte súbita.',
      criterios_uci: 'Mobitz II, alto grado o completo: monitor, buscar una causa reversible y llamar a cardiología. Ver Arritmias.',
      algoritmo: ['Marcar todas las P', '¿Alguna no pasa?', '¿El PR crecía antes?', '¿Síntomas?', '¿Fármacos o potasio?']
    },
    {
      nombre: 'Bloqueos de rama', color: '#5a4a7a', figura: 'ramas',
      definicion: 'Un ventrículo se activa tarde y el QRS se hace <strong>ancho: 120 ms o más</strong>.',
      criterios_dx: 'Mirar V1. <strong>Rama derecha:</strong> termina hacia arriba, casi siempre con dos picos. <strong>Rama izquierda:</strong> hacia abajo en V1, y ancho y con muesca en I y V6.',
      complementarios: 'En la rama izquierda, el ST y la T van al revés del QRS. Es lo esperado y no significa infarto.',
      dx_diferencial: 'Marcapasos, ritmo ventricular, preexcitación, potasio alto y fármacos que bloquean el sodio.',
      pronostico: 'En población general, el de rama derecha aislado no aumentó la mortalidad al ajustar por edad y sexo. El de rama izquierda sí se asoció con más muerte cardiovascular.',
      criterios_uci: 'Bloqueo de rama que alterna entre derecha e izquierda: necesita marcapasos aunque no haya síntomas.',
      algoritmo: ['¿120 ms o más?', '¿Hacia dónde va V1?', '¿Es nuevo?', '¿Hay síncope?']
    },
    {
      nombre: 'Hemibloqueos', color: '#4a5a8a',
      definicion: 'Falla <strong>una de las dos divisiones</strong> de la rama izquierda. Cambia el eje, no el ancho.',
      criterios_dx: '<strong>Anterior:</strong> eje entre -30° y -90°, rS en II, III y aVF, qR en aVL, QRS de menos de 120 ms. <strong>Posterior:</strong> eje de más de 120°, rS en I y qR en II, III y aVF.',
      dx_diferencial: 'Antes de decir hemibloqueo posterior hay que descartar ventrículo derecho grande y corazón vertical.',
      complementarios: 'Rama derecha más un hemibloqueo es <strong>bloqueo bifascicular</strong>. Si además hubo síncope, sospechar pausas.',
      pronostico: 'El anterior aislado no empeoró el pronóstico en población general.',
      algoritmo: ['¿Eje desviado?', '¿QRS angosto?', '¿Otra causa del eje?', '¿También rama derecha?']
    },
    {
      nombre: 'QRS ancho y rápido', color: '#8c2e3a',
      definicion: 'Es <strong>taquicardia ventricular hasta demostrar lo contrario</strong>.',
      criterios_dx: '<strong>A favor de ventricular:</strong> infarto previo, P que no tienen relación con el QRS, latidos de captura o fusión, QRS de más de 140 ms, V1 a V6 todos hacia el mismo lado, y R dominante en aVR.',
      dx_diferencial: 'Supraventricular con bloqueo de rama: forma típica de rama, igual a la de su ECG previo.',
      complementarios: 'Ningún signo la descarta si falta. Menos del 20 % tiene todas las precordiales hacia el mismo lado.',
      tx_medico: 'Paciente inestable: cardioversión, sin terminar de analizar el trazo.',
      criterios_tips: 'No dar verapamilo a una taquicardia de QRS ancho sin causa clara.',
      algoritmo: ['¿Estable?', 'No: descarga sincronizada', 'Sí: ECG de 12 derivaciones', '¿Infarto previo?', 'Duda: tratar como ventricular']
    },
    {
      nombre: 'PR corto y onda delta', color: '#a0622d', figura: 'delta',
      definicion: 'Un camino extra lleva el impulso al ventrículo <strong>sin la espera normal</strong>. Es la preexcitación, o Wolff-Parkinson-White si da arritmias.',
      criterios_dx: 'PR corto, <strong>inicio del QRS arrastrado</strong> (onda delta) y QRS ancho.',
      dx_diferencial: 'La delta negativa en II, III y aVF imita una Q de infarto inferior.',
      tx_farmacologico: 'Fibrilación auricular con preexcitación e inestable: <strong>cardioversión eléctrica</strong>. Evitar lo que frena el nodo (betabloqueador, verapamilo, diltiazem, digoxina) y también amiodarona. En el estable, la guía europea acepta ibutilida o flecainida.',
      complementarios: 'Hay reglas para ubicar el camino con el ECG, pero no coinciden siempre. Lo confirma el estudio electrofisiológico.',
      criterios_trasplante: 'Todo patrón nuevo va a cardiología, aunque no tenga síntomas.',
      algoritmo: ['¿PR corto?', '¿Delta?', '¿Palpitaciones o síncope?', 'Cardiología']
    },
    {
      nombre: '¿El ST está elevado?', color: '#8c2e3a', figura: 'st',
      definicion: 'Se mide en el <strong>punto J</strong>, donde termina el QRS, y en al menos <strong>dos derivaciones vecinas</strong>.',
      criterios_dx: '<strong>V2 y V3:</strong> 2.5 mm en hombres de menos de 40 años, 2 mm en hombres de 40 o más, 1.5 mm en mujeres. <strong>Las demás:</strong> 1 mm. No aplica con hipertrofia o bloqueo de rama izquierda.',
      complementarios: '<strong>Vecinas:</strong> II, III y aVF (inferior); V1 a V4 (anterior); I, aVL, V5 y V6 (lateral). El descenso en la cara opuesta apoya el infarto.',
      dx_diferencial: 'Pericarditis, repolarización temprana, hipertrofia, bloqueo de rama izquierda, Brugada, takotsubo y potasio alto.',
      tx_medico: 'ECG en los <strong>primeros 10 minutos</strong>. Si el dolor sigue y no es claro, repetir. En un estudio, 8 % mostró el infarto en uno posterior, con mediana de 12 minutos.',
      criterios_uci: 'Se cumple y hay dolor: activar la reperfusión sin esperar la troponina. Ver Cardiopatía Isquémica.',
      algoritmo: ['Buscar el punto J', 'Medir', '¿Dos vecinas?', '¿Descenso opuesto?', 'Activar o repetir']
    },
    {
      nombre: 'Infarto inferior', color: '#8c2e3a',
      definicion: 'ST elevado en <strong>II, III y aVF</strong>. Siempre hay que preguntar por el ventrículo derecho.',
      criterios_dx: 'Con infarto inferior, tomar <strong>V3R y V4R</strong>. Si ahí el ST está elevado, el ventrículo derecho también sufre.',
      clinica: 'Hipotensión, cuello con venas llenas y pulmones limpios.',
      dx_diferencial: 'Pericarditis: el ST sube en muchas caras y no baja en aVL.',
      criterios_tips: 'Con el ventrículo derecho afectado, los nitratos y diuréticos pueden desplomar la presión.',
      tx_medico: 'Vigilar bloqueos: son frecuentes en el infarto inferior. Ver Cardiopatía Isquémica.',
      algoritmo: ['ST en II, III, aVF', 'Mirar aVL', 'V3R y V4R', 'Mirar V1 a V3', 'Reperfusión']
    },
    {
      nombre: 'Infarto posterior', color: '#8c2e3a',
      definicion: 'Ninguna derivación mira la espalda. El infarto se ve <strong>al revés: ST descendido en V1 a V4</strong>.',
      criterios_dx: 'ST descendido en V1 a V3, sobre todo si la T termina hacia arriba. Tomar <strong>V7, V8 y V9</strong>: ahí el ST se ve elevado.',
      complementarios: 'En pacientes de alto riesgo, el descenso máximo en V1 a V4 tuvo 97 % de especificidad y 37 % de sensibilidad para una arteria cerrada.',
      dx_diferencial: 'Isquemia sin oclusión: el descenso es mayor en V5 y V6. También rama derecha y potasio bajo.',
      epidemiologia: 'Más de la mitad de las oclusiones de la circunfleja no se abre a tiempo.',
      criterios_tips: 'No rotularlo «isquemia anterior» y dejarlo para mañana.',
      algoritmo: ['Descenso en V1 a V3', '¿Dónde es mayor?', 'V7 a V9', 'Llamar a hemodinamia']
    },
    {
      nombre: 'Arteria cerrada sin ST elevado', color: '#a0622d', figura: 'ocultos',
      definicion: 'Los milímetros <strong>dejan fuera a muchos</strong>. En un estudio, el criterio clásico detectó 41 % de las arterias cerradas.',
      criterios_dx: '<strong>T hiperaguda:</strong> ancha, simétrica y enorme para el tamaño de su QRS. <strong>de Winter:</strong> ST descendido en las precordiales que sube hacia una T alta y simétrica. <strong>Posterior:</strong> descenso máximo en V1 a V4.',
      complementarios: 'Dos lectores entrenados que buscaban estos signos detectaron 80 a 86 %, con especificidad parecida. Casi todos esos estudios son del mismo grupo.',
      dx_diferencial: 'T picuda por potasio: angosta, puntiaguda y en muchas derivaciones.',
      tx_medico: 'Dolor que no cede con un trazo dudoso: repetir el ECG y <strong>hablar con hemodinamia</strong>. La isquemia que persiste es motivo de cateterismo inmediato aunque el ST no llegue al corte.',
      algoritmo: ['¿Sigue el dolor?', '¿T enorme para su QRS?', '¿Descenso en V1 a V4?', 'Repetir', 'Llamar']
    },
    {
      nombre: 'Wellens: ya no le duele', color: '#5a4a7a',
      definicion: 'La descendente anterior <strong>estuvo a punto de cerrarse</strong> y puede volver a hacerlo.',
      criterios_dx: 'Dolor reciente que <strong>ya se quitó</strong>, y en V2 y V3 una T que sube y baja (tipo A) o invertida y profunda (tipo B). Sin Q, con R conservada, ST casi plano y troponina normal o poco elevada.',
      epidemiologia: 'Cerca de 6 % de los síndromes coronarios que llegaron a angioplastia. El tipo B es el doble de frecuente.',
      dx_diferencial: 'Hipertrofia, embolia pulmonar, bloqueo de rama derecha y un evento cerebral también invierten la T.',
      criterios_tips: 'No darlo de alta porque ya no le duele. Tampoco pedir prueba de esfuerzo.',
      tx_medico: 'Ingresar y avisar a cardiología para coronariografía.',
      algoritmo: ['¿Hubo dolor?', 'T en V2 y V3', '¿R conservada?', 'Ingresar', 'Cardiología']
    },
    {
      nombre: 'aVR elevado con descenso en todo lo demás', color: '#8c2e3a',
      definicion: 'A <strong>todo el corazón</strong> le falta sangre.',
      criterios_dx: 'Descenso del ST de 1 mm o más en <strong>6 derivaciones o más</strong>, con elevación en aVR o V1. Sugiere enfermedad del tronco o de varios vasos, sobre todo si el paciente está chocado.',
      dx_diferencial: 'Hemorragia, anemia, taquicardia muy rápida, choque o sepsis: el corazón pide más de lo que recibe. Se corrige la causa y se repite el ECG.',
      complementarios: 'Se han publicado oclusiones completas del tronco <strong>sin</strong> elevación en aVR. Que falte no descarta.',
      pronostico: 'Con aVR elevado murieron más en el hospital, aunque al ajustar por otros factores la diferencia no fue clara.',
      algoritmo: ['Contar derivaciones con descenso', 'Mirar aVR y V1', '¿Sangra o está chocado?', 'Cardiología']
    },
    {
      nombre: 'Dolor de pecho y rama izquierda bloqueada', color: '#5a4a7a',
      definicion: 'El bloqueo ya mueve el ST. <strong>No sirven los cortes de siempre</strong>.',
      criterios_dx: 'Sospechar infarto si el ST se mueve 1 mm o más <strong>hacia el mismo lado que el QRS</strong>, en cualquier derivación. También si se mueve 1 mm o más al lado contrario donde el QRS mide 6 mm o menos.',
      complementarios: 'Esa regla (BARCELONA) detectó 93 a 95 %, con especificidad de 89 a 94 %. Se validó en 107 pacientes.',
      dx_diferencial: 'Un ST contrario a un QRS grande es lo esperado.',
      tx_medico: 'Con sospecha alta se maneja <strong>como infarto con ST elevado</strong>, sea nuevo o viejo el bloqueo. Lo mismo con rama derecha o marcapasos.',
      algoritmo: ['¿Sospecha alta?', 'Sí: reperfusión', '¿ST hacia el lado del QRS?', '¿ST en QRS pequeño?', 'Repetir']
    },
    {
      nombre: 'Pericarditis', color: '#3f6b52',
      definicion: 'Dolor que <strong>mejora al sentarse</strong> y ST elevado que no respeta territorios.',
      criterios_dx: 'ST elevado <strong>en casi todas las derivaciones</strong> y PR descendido. Puede faltar: el ECG es solo uno de los criterios, junto con el frote, el líquido y la proteína C reactiva.',
      dx_diferencial: '<strong>Es infarto hasta aclararlo</strong> si hay descenso en la cara opuesta, forma convexa, Q nuevas o cambios de un trazo al siguiente.',
      complementarios: 'El pericardio no produce electricidad. Si el ECG cambia, el miocardio también está inflamado: pedir troponina.',
      tx_medico: 'Ver Pericarditis y Miocarditis.',
      algoritmo: ['¿Difuso?', '¿PR descendido?', '¿Descenso opuesto?', 'Troponina', 'Ecocardiograma']
    },
    {
      nombre: 'Repolarización temprana', color: '#3f6b52',
      definicion: 'Una variante <strong>casi siempre normal</strong> en jóvenes y deportistas.',
      criterios_dx: 'Punto J elevado <strong>1 mm o más</strong> en dos derivaciones vecinas inferiores o laterales.',
      epidemiologia: 'Alrededor de 3 de cada 10 deportistas. Más en hombres y en deportes de resistencia. No se ha demostrado que mueran más.',
      dx_diferencial: 'Es estable de un ECG a otro. Si cambia, o duele, no es repolarización temprana.',
      criterios_trasplante: 'Enviar si hubo <strong>síncope o un familiar con muerte súbita joven</strong>, o si la onda J pasa de 2 mm con ST horizontal o descendente.',
      algoritmo: ['¿Le duele?', '¿Igual al previo?', '¿Síncope o familiar?', 'Tranquilizar o enviar']
    },
    {
      nombre: 'Takotsubo', color: '#4a5a8a',
      definicion: 'El corazón se aturde tras un estrés fuerte e <strong>imita un infarto</strong>.',
      criterios_dx: 'Con ST elevado, <strong>el ST descendido en aVR</strong> apoya takotsubo: especificidad de 95 %, sensibilidad de 43 %. El descenso en otras derivaciones apoya infarto.',
      epidemiologia: '9 de cada 10 son mujeres, casi siempre después de la menopausia.',
      criterios_tips: 'No diagnosticarlo con el ECG. Con ST elevado se estudian <strong>las coronarias primero</strong>.',
      tx_medico: 'Vigilar el QT los días siguientes: la T se invierte en muchas derivaciones.',
      algoritmo: ['Tratar como infarto', 'Coronariografía', 'Ecocardiograma', 'Vigilar el QT']
    },
    {
      nombre: 'Ventrículo izquierdo grande', color: '#4a5a8a',
      definicion: 'Más músculo da <strong>ondas más altas</strong>, aunque no siempre.',
      criterios_dx: '<strong>Sokolow-Lyon:</strong> S en V1 más R en V5 o V6, 35 mm o más. <strong>Cornell:</strong> R en aVL más S en V3, más de 28 mm en hombres y más de 20 en mujeres. <strong>Peguero-Lo Presti:</strong> la S más profunda más la S de V4, 28 mm en hombres y 23 en mujeres.',
      complementarios: 'En mayores de 70 años detectaron 28, 35 y 52 %. <strong>Un ECG normal no la descarta.</strong>',
      dx_diferencial: 'En jóvenes delgados el voltaje alto es normal. La obesidad, el enfisema y el líquido en el pericardio lo bajan.',
      pronostico: 'Verla en el ECG se asocia con más muerte y más ictus, también al tomar en cuenta el ecocardiograma.',
      tx_medico: 'Pedir ecocardiograma y revisar la presión. No diagnosticar infarto por su ST.',
      algoritmo: ['Medir', '¿Cumple alguna regla?', '¿Hipertenso?', 'Ecocardiograma']
    },
    {
      nombre: 'Ventrículo derecho y embolia pulmonar', color: '#3d5a73',
      definicion: 'El ECG <strong>no confirma ni descarta</strong> una embolia. Puede hacer que la pienses.',
      criterios_dx: 'Lo más frecuente en la embolia es la <strong>taquicardia sinusal (31 %)</strong>. Después, T invertida en V1 a V3 (18 %), S1Q3T3 (15 %) y rama derecha (14 %).',
      complementarios: '<strong>Ventrículo derecho crónico:</strong> eje a la derecha, R alta en V1 y S profunda en V6.',
      dx_diferencial: 'T invertida en V1 a V4: puede ser embolia o isquemia. Lo aclaran la historia, el ecocardiograma y la troponina en serie.',
      criterios_tips: 'No descartar embolia porque falte el S1Q3T3: falta en 85 %.',
      tx_medico: 'Estimar la probabilidad y seguir el camino de Enfermedad Tromboembólica Venosa.',
      algoritmo: ['¿Disnea sin causa?', '¿Taquicardia sinusal?', '¿T en V1 a V3?', 'Probabilidad clínica']
    },
    {
      nombre: 'QT largo', color: '#8a3d5a',
      definicion: 'Los ventrículos tardan en recargarse. El riesgo es la <strong>torsade de pointes</strong>.',
      criterios_dx: '<strong>Prolongado</strong>: 450 ms o más en hombres, 460 en mujeres. <strong>Largo</strong>: 470 y 480. <strong>Riesgo alto</strong>: más de 500. Medir en II o V5 hasta donde la bajada de la T, prolongada con una tangente, corta la línea de base. No incluir la onda U.',
      laboratorio: 'Potasio, magnesio y calcio. El QTc de 480 ms o más <strong>en ECG repetidos</strong>, sin otra causa, diagnostica QT largo congénito.',
      complementarios: 'Con frecuencia alta, Bazett exagera: usar Fridericia o Hodges. Con QRS ancho, descontar lo que pasa de 100 ms.',
      dx_diferencial: 'QT corto: pensar en <strong>calcio alto</strong>.',
      tx_farmacologico: 'Prolongado: revisar qué fármacos toma antes de sumar otro que lo alargue. Con más de <strong>500 ms</strong>, suspender el fármaco que lo alarga. Torsade: <strong>magnesio intravenoso</strong>, aunque el magnesio sea normal.',
      algoritmo: ['Medir a mano', 'Corregir', '¿Desde 450 o 460? Revisar fármacos y electrolitos', '¿Más de 500? Suspender el fármaco', 'Potasio y magnesio']
    },
    {
      nombre: 'Potasio alto', color: '#8c2e3a', figura: 'potasio',
      definicion: 'Puede matar en minutos, y <strong>el ECG puede ser normal</strong>.',
      criterios_dx: 'Orden clásico: T picuda, PR largo, P que desaparece, <strong>QRS que se ensancha</strong>, onda sinusoidal y paro. No todos lo siguen.',
      laboratorio: 'Hacen falta los dos: potasio y ECG. En urgencias de Colombia, 4 de cada 10 pacientes con potasio alto tenían el ECG sin cambios.',
      pronostico: 'Con potasio de 6.5 o más, anunciaron problemas en 6 horas: <strong>frecuencia menor de 50, ritmo de la unión y QRS ancho</strong>. La T picuda sola, no.',
      tx_medico: 'Con cambios en el ECG, calcio intravenoso sin esperar la repetición. Dosis en Sodio, Potasio y Equilibrio Ácido-Base.',
      criterios_tips: 'No tranquilizarse con un ECG normal si el potasio es muy alto.',
      algoritmo: ['¿Riñón o fármacos?', 'ECG ya', '¿QRS ancho o lento?', 'Calcio', 'Bajar el potasio']
    },
    {
      nombre: 'Potasio bajo', color: '#a0622d',
      definicion: 'La T se aplana y aparece otra onda detrás: <strong>la U</strong>.',
      criterios_dx: 'ST descendido, T plana, <strong>onda U</strong>, QT que parece largo y extrasístoles ventriculares.',
      laboratorio: 'Pedir también magnesio.',
      dx_diferencial: 'El descenso del ST se confunde con isquemia. La U sola puede ser normal en jóvenes. Raro: patrón de Brugada que se quita al corregirlo.',
      tx_medico: 'Corregir potasio y magnesio con monitor si hay arritmia. Ver Sodio, Potasio y Equilibrio Ácido-Base.',
      algoritmo: ['¿T plana con U?', '¿Diurético, vómito, diarrea?', 'Potasio y magnesio', 'Repetir el ECG']
    },
    {
      nombre: 'Patrón de Brugada', color: '#8a3d5a', figura: 'brugada',
      definicion: 'Un ST en <strong>V1 y V2 que cae como una rampa</strong>. Puede causar muerte súbita con el corazón sano.',
      criterios_dx: '<strong>Tipo 1:</strong> punto J elevado 2 mm o más, ST en cúpula y T negativa, en al menos una de V1 o V2, en el segundo, tercer o cuarto espacio.',
      factores_riesgo: ['Fiebre', 'Fármacos que bloquean el sodio', 'Potasio alto o bajo', 'Cocaína'],
      dx_diferencial: 'Rama derecha bloqueada, V1 y V2 demasiado altos, infarto anterior y las causas pasajeras de la lista.',
      tx_medico: 'Bajar la fiebre, retirar el fármaco, corregir el potasio y repetir. Ver Arritmias.',
      criterios_uci: 'Síncope, o fiebre con patrón tipo 1: monitor y cardiología hoy.',
      algoritmo: ['Mirar V1 y V2', '¿Rampa y T negativa?', '¿Fiebre o fármaco?', '¿Síncope?', 'Cardiología']
    },
    {
      nombre: 'Fármacos y frío', color: '#3d5a73',
      definicion: 'Un QRS ancho en un intoxicado <strong>es una pista, y es tratable</strong>.',
      criterios_dx: '<strong>Bloqueo del sodio</strong> (tricíclicos, flecainida): PR, QRS y QT largos, con pulso lento o rápido. <strong>Hipotermia:</strong> una joroba al final del QRS, la onda J o de Osborn.',
      tx_farmacologico: 'Flecainida o tricíclicos con QRS ancho: <strong>bicarbonato de sodio</strong>. Dosis en Antídotos.',
      dx_diferencial: 'Potasio alto: también ensancha el QRS. Pedirlo siempre.',
      complementarios: 'La onda J se hace más chica al recalentar. En un caso desapareció a los 32 °C.',
      algoritmo: ['¿QRS ancho?', '¿Qué tomó?', 'Potasio', 'Bicarbonato', 'Repetir el ECG']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Hábitos que evitan los errores más caros.',
    parametros: [
      'Dolor de pecho: ECG en los primeros 10 minutos y que alguien con experiencia lo vea en ese momento',
      'Si el dolor sigue, repetirlo. El primero puede ser normal',
      'Pedir el anterior: un cambio nuevo vale más que un corte en milímetros',
      'Cambio raro en un paciente estable: revisar los cables antes de tratar',
      'Fármaco que alarga el QT: ECG, potasio y magnesio antes, y otro ECG después',
      'Paciente renal débil o con pulso lento: ECG antes de que llegue el laboratorio',
      'Escribir la hora, si había dolor y con cuál se comparó',
      'Practicar: lo aprendido en un curso se pierde en semanas si no se repite'
    ],
    criterios_uci_general: 'ST elevado con dolor, QRS ancho y rápido, Mobitz II, alto grado o bloqueo completo, QTc de más de 500 ms con síncope, o potasio alto con QRS ancho. No se dejan para el pase de visita.'
  }
};

export const compCites = {
  'Un orden fijo': { criterios_dx: [1], complementarios: [1] },
  'Dónde va cada electrodo': { criterios_dx: [1], dx_diferencial: [5], epidemiologia: [5, 6] },
  'Cables cambiados': { definicion: [4], criterios_dx: [4] },
  'Lo que dice la máquina': { criterios_dx: [7], epidemiologia: [8], criterios_tips: [16] },
  'Rápido o lento': { criterios_dx: [1], dx_diferencial: [1] },
  '¿Es ritmo sinusal?': { criterios_dx: [1], dx_diferencial: [1], pronostico: [1] },
  'Irregular y sin ondas P': { criterios_dx: [13] },
  'El eje': { criterios_dx: [1], complementarios: [1], dx_diferencial: [1, 10] },
  'PR largo y latidos que faltan': { criterios_dx: [11, 36], epidemiologia: [43], pronostico: [11], criterios_uci: [11] },
  'Bloqueos de rama': { criterios_dx: [9, 12], pronostico: [9], criterios_uci: [11] },
  'Hemibloqueos': { criterios_dx: [9], dx_diferencial: [10], pronostico: [9] },
  'QRS ancho y rápido': { criterios_dx: [12], dx_diferencial: [12], complementarios: [12] },
  'PR corto y onda delta': { criterios_dx: [14], tx_farmacologico: [13], complementarios: [14] },
  '¿El ST está elevado?': { criterios_dx: [15, 16], tx_medico: [15, 16] },
  'Infarto inferior': { criterios_dx: [15] },
  'Infarto posterior': { criterios_dx: [15, 16], complementarios: [18], dx_diferencial: [18], epidemiologia: [18] },
  'Arteria cerrada sin ST elevado': { definicion: [17], criterios_dx: [18, 19, 20], complementarios: [17], tx_medico: [15] },
  'Wellens: ya no le duele': { criterios_dx: [21], epidemiologia: [21] },
  'aVR elevado con descenso en todo lo demás': { criterios_dx: [15], complementarios: [23], pronostico: [22] },
  'Dolor de pecho y rama izquierda bloqueada': { criterios_dx: [24], complementarios: [24], tx_medico: [15] },
  'Pericarditis': { criterios_dx: [25], complementarios: [25] },
  'Repolarización temprana': { criterios_dx: [35], epidemiologia: [26], criterios_trasplante: [26, 35] },
  'Takotsubo': { criterios_dx: [27], epidemiologia: [27] },
  'Ventrículo izquierdo grande': { criterios_dx: [29, 30], complementarios: [30], dx_diferencial: [1], pronostico: [28] },
  'Ventrículo derecho y embolia pulmonar': { criterios_dx: [32], complementarios: [31], criterios_tips: [32] },
  'QT largo': { criterios_dx: [8, 33, 44], laboratorio: [35], complementarios: [8, 34, 43], tx_farmacologico: [35, 44] },
  'Potasio alto': { criterios_dx: [36], laboratorio: [37, 38], pronostico: [36] },
  'Potasio bajo': { criterios_dx: [39], laboratorio: [35], dx_diferencial: [1, 40] },
  'Patrón de Brugada': { criterios_dx: [35], factores_riesgo: [35, 40], dx_diferencial: [5, 35] },
  'Fármacos y frío': { criterios_dx: [41, 42], tx_farmacologico: [41], complementarios: [42] }
};

export const estigmasTitulo = 'Siete trazos que no esperan';
export const estigmas = [
  { s: 'ST elevado en dos vecinas', p: 'Infarto', desc: 'Con dolor, activar la reperfusión sin esperar la troponina.' },
  { s: 'ST descendido en V1 a V4', p: 'Infarto posterior', desc: 'Tomar V7 a V9 y llamar.' },
  { s: 'QRS ancho y rápido', p: 'Taquicardia ventricular', desc: 'Inestable: descarga. Duda: tratar como ventricular.' },
  { s: 'P que no pasan', p: 'Bloqueo avanzado', desc: 'Mobitz II, alto grado o completo: monitor y cardiología.' },
  { s: 'QRS que se ensancha', p: 'Potasio alto o fármaco', desc: 'Calcio o bicarbonato según la causa.' },
  { s: 'QT de más de 500 ms', p: 'Riesgo de torsade', desc: 'Suspender el fármaco, potasio y magnesio.' },
  { s: 'T rara en V2 y V3 sin dolor', p: 'Wellens', desc: 'No se va a casa.' }
];

export const escalaRefs = {
  'Frecuencia (calculadora disponible)': [1],
  'Eje eléctrico (calculadora disponible)': [1],
  'QT corregido (calculadora disponible)': [8, 33, 44],
  '¿El ST está elevado? (calculadora disponible)': [15, 16],
  'Infarto con bloqueo de rama izquierda (calculadora disponible)': [24, 15],
  'Hipertrofia del ventrículo izquierdo (calculadora disponible)': [29, 30]
};
export const escalaCalc = {
  'Frecuencia (calculadora disponible)': 'ecgFrec',
  'Eje eléctrico (calculadora disponible)': 'ecgEje',
  'QT corregido (calculadora disponible)': 'ecgQtc',
  '¿El ST está elevado? (calculadora disponible)': 'ecgSt',
  'Infarto con bloqueo de rama izquierda (calculadora disponible)': 'ecgRama',
  'Hipertrofia del ventrículo izquierdo (calculadora disponible)': 'ecgHvi'
};
export const compGroups = [
  { title: 'Antes de leer', items: ['Un orden fijo', 'Dónde va cada electrodo', 'Cables cambiados', 'Lo que dice la máquina'] },
  { title: 'Ritmo y conducción', items: ['Rápido o lento', '¿Es ritmo sinusal?', 'Irregular y sin ondas P', 'El eje', 'PR largo y latidos que faltan', 'Bloqueos de rama', 'Hemibloqueos', 'QRS ancho y rápido', 'PR corto y onda delta'] },
  { title: 'Infarto', items: ['¿El ST está elevado?', 'Infarto inferior', 'Infarto posterior', 'Arteria cerrada sin ST elevado', 'Wellens: ya no le duele', 'aVR elevado con descenso en todo lo demás', 'Dolor de pecho y rama izquierda bloqueada'] },
  { title: 'Parece infarto', items: ['Pericarditis', 'Repolarización temprana', 'Takotsubo'] },
  { title: 'Pistas de otra enfermedad', items: ['Ventrículo izquierdo grande', 'Ventrículo derecho y embolia pulmonar', 'QT largo', 'Potasio alto', 'Potasio bajo', 'Patrón de Brugada', 'Fármacos y frío'] }
];

export const complicacionesIntro = 'Treinta fichas cortas en cinco grupos. Primero cómo se toma y se lee; después, los trazos que cambian lo que haces.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'La idea',
  epidemiologia: 'Con números',
  factores_riesgo: 'Qué lo provoca',
  clinica: 'Cómo está el paciente',
  criterios_dx: 'Qué buscar',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Además',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimiento',
  criterios_uci: 'Si es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'Cuándo enviar',
  seguimiento_ambulatorio: 'Después',
  pronostico: 'Qué significa',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'En la guardia',
  prevencion: 'Prevención'
};
export const diagnosticoIntro = 'Las medidas normales, qué pedir junto con el ECG y qué derivaciones agregar.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Lo básico' },
  { id: 'clasificacion', label: 'Herramientas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'En la guardia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const arbol = {
  root: { title: '¿Qué ves?', color: '#8a2f45', target: 'definicion' },
  branches: [
    { title: 'Le duele el pecho', sub: 'Primero el ST', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'ST elevado', sub: 'Dos vecinas', color: '#8c2e3a', target: 'clasificacion' },
      { title: 'ST descendido', sub: '¿V1 a V4?', color: '#a0622d', target: 'complicaciones' }
    ] },
    { title: 'Va muy rápido', sub: '¿QRS ancho?', color: '#a0622d', target: 'complicaciones', leaves: [
      { title: 'Ancho', sub: 'Ventricular', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Irregular', sub: 'Fibrilación', color: '#a0622d', target: 'complicaciones' }
    ] },
    { title: 'Va muy lento', sub: 'Marca las P', color: '#4a5a8a', target: 'complicaciones', leaves: [
      { title: 'Faltan QRS', sub: 'Bloqueo AV', color: '#4a5a8a', target: 'complicaciones' },
      { title: '¿Potasio?', sub: 'QRS ancho', color: '#8a3d5a', target: 'complicaciones' }
    ] },
    { title: 'Quiero medir', sub: 'Seis cuentas', color: '#3f6b52', target: 'clasificacion', leaves: [
      { title: 'QT', sub: 'Corregido', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Eje', sub: 'I, II y III', color: '#3d5a73', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [15], laboratorio: [15, 38], no_invasivos: [1, 8, 43], imagen: [15, 16] };
export const clasificacionCite = [1];
export const seguimientoCite = [2, 3, 15, 16];
export const figurasDefinicion = [];

// Figuras: dibujo propio, 480 de ancho. Trazos esquemáticos, no registros de pacientes.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const pie = (y, t) => `<text x="240" y="${y}" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>`;
const tr = (d, c = 'var(--ink)', w = 2.2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Cuadrícula: g es el lado del cuadro grande.
const papel = (x, y, w, h, g) => {
  let o = '';
  for (let i = 0; i * g / 5 <= w + 0.01; i++) o += `<path d="M${x + i * g / 5} ${y} V${y + h}" stroke="${ROJO}" stroke-opacity="${i % 5 ? 0.16 : 0.42}" stroke-width="1"/>`;
  for (let i = 0; i * g / 5 <= h + 0.01; i++) o += `<path d="M${x} ${y + i * g / 5} H${x + w}" stroke="${ROJO}" stroke-opacity="${i % 5 ? 0.16 : 0.42}" stroke-width="1"/>`;
  return o;
};
// Tira para bloqueos: ps son las P y rs los QRS, en x. Se suman punto a punto: una P puede caer sobre una T, como en la realidad.
const COMPLEJO = [[0, 0], [3, 5], [8, -38], [13, 9], [16, 0]];
const altura = (x, ps, rs) => {
  let h = 0;
  for (const p of ps) if (x > p && x < p + 16) h -= 8 * Math.sin(Math.PI * (x - p) / 16);
  for (const q of rs) {
    const d = x - q;
    for (let i = 1; i < COMPLEJO.length; i++) {
      const [a, ya] = COMPLEJO[i - 1], [b, yb] = COMPLEJO[i];
      if (d >= a && d < b) h += ya + (yb - ya) * (d - a) / (b - a);
    }
    if (d > 22 && d < 48) h -= 10 * Math.sin(Math.PI * (d - 22) / 26);
  }
  return h;
};
const tira = (y, ps, rs) => tr(Array.from({ length: 461 }, (_, i) => `${i ? 'L' : 'M'}${10 + i} ${(y + altura(10 + i, ps, rs)).toFixed(1)}`).join(' '))
  + ps.map(x => `<circle cx="${x + 8}" cy="${y + 17}" r="3.5" fill="${AZUL}"/>`).join('');
const base = (x, y, w) => `<path d="M${x} ${y} H${x + w}" stroke="var(--ink)" stroke-opacity=".35" stroke-width="1" stroke-dasharray="4 4"/>`;

export const figuras = {
  'cuadros': {
    titulo: 'Un latido sobre el papel',
    fuente: 'Medidas de Meek y Morris, 2002 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="ecg-c-t ecg-c-d">
      <title id="ecg-c-t">Un latido sobre el papel</title>
      <desc id="ecg-c-d">Un latido con onda P, QRS y T sobre cuadrícula. Un cuadro grande son 0.2 segundos y cinco milímetros. Debajo se marcan el PR, el QRS y el QT.</desc>
      ${papel(20, 14, 440, 200, 40)}
      ${tr('M20 134 L92 134 Q104 112 116 134 L148 134 L153 142 L160 38 L168 156 L174 134 L214 134 Q244 86 272 134 L460 134', 'var(--ink)', 2.8)}
      ${rot(104, 104, 'P', 'middle', true)}${rot(178, 48, 'R', 'start', true)}${rot(244, 98, 'T', 'middle', true)}
      <circle cx="174" cy="134" r="5" fill="${ROJO}"/>${rot(184, 158, 'Punto J')}
      ${tr('M92 226 H148', AZUL, 4)}${rot(118, 246, 'PR', 'middle')}
      ${tr('M150 226 H174', ROJO, 4)}${rot(172, 246, 'QRS', 'middle')}
      ${tr('M150 256 H272', VERDE, 4)}${rot(284, 261, 'QT')}
      ${tr('M340 226 H380', 'var(--ink)', 4)}${rot(360, 246, '0.2 s', 'middle')}
      ${pie(290, 'Cuadro chico 0.04 s · cuadro grande 0.2 s')}
    </svg>`
  },
  'electrodos': {
    titulo: 'Los seis electrodos del pecho',
    fuente: 'Posiciones de Meek y Morris, 2002 (dibujo propio).',
    html: `<svg viewBox="0 0 480 320" role="img" aria-labelledby="ecg-e-t ecg-e-d">
      <title id="ecg-e-t">Los seis electrodos del pecho</title>
      <desc id="ecg-e-d">V1 y V2 a cada lado del esternón en el cuarto espacio. V4 en el quinto espacio, en la línea media clavicular. V3 entre V2 y V4. V5 y V6 a la misma altura que V4.</desc>
      <path d="M90 40 Q160 20 200 16 L280 16 Q320 20 390 40 Q412 130 398 280 L82 280 Q68 130 90 40 Z" fill="var(--ink)" fill-opacity=".05" stroke="var(--ink)" stroke-width="1.8"/>
      <rect x="226" y="40" width="28" height="170" rx="10" fill="var(--ink)" fill-opacity=".12" stroke="var(--ink)" stroke-width="1.3"/>
      <path d="M222 78 H258" stroke="${AMBAR}" stroke-width="3.5"/>${rot(216, 62, 'Ángulo', 'end')}
      ${[0, 1, 2, 3, 4].map(i => `<path d="M224 ${78 + i * 32} Q160 ${72 + i * 32} 104 ${102 + i * 32} M256 ${78 + i * 32} Q320 ${72 + i * 32} 376 ${102 + i * 32}" fill="none" stroke="var(--ink)" stroke-opacity=".28" stroke-width="7" stroke-linecap="round"/>`).join('')}
      <path d="M316 30 V280" stroke="var(--ink)" stroke-opacity=".5" stroke-dasharray="5 5"/>
      ${[[210, 158, 1], [270, 158, 2], [293, 176, 3], [316, 194, 4], [350, 194, 5], [384, 194, 6]].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="15" fill="${n < 3 ? ROJO : AZUL}"/><text x="${x}" y="${y + 5}" font-size="14.5" font-weight="700" fill="#fff" text-anchor="middle">V${n}</text>`).join('')}
      ${rot(322, 262, 'Media')}${rot(96, 178, '4.º espacio')}${rot(96, 210, '5.º espacio')}
      ${pie(308, 'V1 y V2 en el cuarto espacio, no más arriba')}
    </svg>`
  },
  'eje': {
    titulo: 'El eje en tres derivaciones',
    fuente: 'Meek y Morris, 2002 (dibujo propio).',
    html: `<svg viewBox="0 0 480 330" role="img" aria-labelledby="ecg-j-t ecg-j-d">
      <title id="ecg-j-t">El eje en tres derivaciones</title>
      <desc id="ecg-j-d">Círculo con cuatro zonas: normal de menos 30 a 90 grados, izquierdo de menos 30 a menos 90, derecho de 90 a 180 y extremo en el resto.</desc>
      <path d="M240 156 L353.4 90.5 A131 131 0 0 1 240 287 Z" fill="${VERDE}" fill-opacity=".28" stroke="${VERDE}" stroke-width="1.8"/>
      <path d="M240 156 L240 25 A131 131 0 0 1 353.4 90.5 Z" fill="${AMBAR}" fill-opacity=".28" stroke="${AMBAR}" stroke-width="1.8"/>
      <path d="M240 156 L240 287 A131 131 0 0 1 109 156 Z" fill="${AZUL}" fill-opacity=".28" stroke="${AZUL}" stroke-width="1.8"/>
      <path d="M240 156 L109 156 A131 131 0 0 1 240 25 Z" fill="${ROJO}" fill-opacity=".22" stroke="${ROJO}" stroke-width="1.8"/>
      ${rot(298, 196, 'Normal', 'middle', true)}${rot(298, 216, 'I+ y II+', 'middle')}
      ${rot(280, 72, 'Izquierdo', 'middle', true)}${rot(272, 92, 'I+ II-', 'middle')}
      ${rot(182, 206, 'Derecho', 'middle', true)}${rot(182, 226, 'I- III+', 'middle')}
      ${rot(184, 104, 'Extremo', 'middle', true)}${rot(188, 124, 'Los tres -', 'middle')}
      ${rot(378, 161, '0° (I)')}${rot(361, 88, '-30°')}${rot(240, 304, '90° (aVF)', 'middle')}${rot(240, 18, '-90°', 'middle')}${rot(102, 161, '180°', 'end')}
      ${pie(326, 'Positivo: el QRS sube más de lo que baja')}
    </svg>`
  },
  'bloqueos': {
    titulo: 'Busca las P (puntos azules)',
    fuente: 'Trazos esquemáticos (dibujo propio).',
    html: `<svg viewBox="0 0 480 440" role="img" aria-labelledby="ecg-b-t ecg-b-d">
      <title id="ecg-b-t">Cuatro bloqueos auriculoventriculares</title>
      <desc id="ecg-b-d">Primer grado: PR largo y fijo. Wenckebach: el PR crece hasta que falta un QRS. Mobitz dos: falta un QRS sin que el PR cambie. Completo: P y QRS a ritmos distintos.</desc>
      ${rot(10, 18, 'Primer grado: PR largo, todas pasan', 'start', true)}${tira(72, [20, 130, 240, 350], [70, 180, 290, 400])}
      ${rot(10, 122, 'Wenckebach: el PR crece y una no pasa', 'start', true)}${tira(176, [14, 98, 182, 266, 350], [40, 136, 232, 376])}
      ${rot(10, 226, 'Mobitz II: una no pasa, sin aviso', 'start', true)}${tira(280, [20, 105, 190, 275, 360], [48, 133, 303, 388])}
      ${rot(10, 330, 'Completo: cada quien por su lado', 'start', true)}${tira(384, [14, 76, 138, 200, 262, 324, 386, 448], [58, 220, 382])}
      ${pie(430, 'Mobitz II y completo: monitor y cardiología')}
    </svg>`
  },
  'ramas': {
    titulo: 'V1 dice de qué rama es',
    fuente: 'Trazos esquemáticos (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="ecg-r-t ecg-r-d">
      <title id="ecg-r-t">V1 dice de qué rama es</title>
      <desc id="ecg-r-d">En la rama derecha, V1 termina hacia arriba con dos picos y V6 tiene una S ancha. En la rama izquierda, V1 es negativa y V6 es ancha y con muesca.</desc>
      ${rot(150, 22, 'V1', 'middle', true)}${rot(360, 22, 'V6', 'middle', true)}
      ${rot(10, 48, 'Rama derecha', 'start', true)}${base(40, 110, 420)}
      ${tr('M60 110 L112 110 L120 84 L130 128 L146 54 L164 110 L178 110 Q194 136 210 110 L240 110')}
      ${tr('M280 110 L324 110 L328 116 L338 50 L346 110 Q356 146 372 110 L386 110 Q402 90 418 110 L450 110')}
      ${rot(10, 172, 'Rama izquierda', 'start', true)}${base(40, 212, 420)}
      ${tr('M60 212 L112 212 L116 206 L136 266 L160 212 Q170 206 180 204 Q196 176 214 212 L240 212')}
      ${tr('M280 212 L320 212 L334 160 L342 170 L352 158 L368 212 Q376 218 384 220 Q400 244 416 212 L450 212')}
      ${pie(292, 'QRS de 3 cuadritos o más en las dos')}
    </svg>`
  },
  'delta': {
    titulo: 'La rampa al inicio del QRS',
    fuente: 'Trazos esquemáticos (dibujo propio).',
    html: `<svg viewBox="0 0 480 226" role="img" aria-labelledby="ecg-d-t ecg-d-d">
      <title id="ecg-d-t">La rampa al inicio del QRS</title>
      <desc id="ecg-d-d">A la izquierda un latido normal con una pausa entre la P y el QRS. A la derecha, preexcitación: sin pausa, con una subida lenta al inicio del QRS.</desc>
      ${rot(120, 24, 'Normal', 'middle', true)}${rot(360, 24, 'Preexcitación', 'middle', true)}
      ${tr('M20 150 L56 150 Q66 128 76 150 L104 150 L108 156 L116 54 L124 164 L130 150 L160 150 Q178 114 196 150 L220 150')}
      ${tr('M260 150 L296 150 Q306 128 316 150')}${tr('M316 150 L340 118', ROJO, 4)}${tr('M340 118 L350 54 L362 164 L370 150 L390 150 Q406 176 424 150 L460 150')}
      ${rot(300, 104, 'Delta', 'middle', true)}
      ${tr('M56 178 H104', AZUL, 4)}${rot(80, 197, 'PR', 'middle')}${tr('M296 178 H316', AZUL, 4)}${rot(306, 197, 'PR corto', 'middle')}
      ${pie(219, 'No hay pausa: el impulso entra por otro camino')}
    </svg>`
  },
  'st': {
    titulo: 'Tres formas de ST elevado',
    fuente: 'Trazos esquemáticos (dibujo propio).',
    html: `<svg viewBox="0 0 480 240" role="img" aria-labelledby="ecg-s-t ecg-s-d">
      <title id="ecg-s-t">Tres formas de ST elevado</title>
      <desc id="ecg-s-d">Infarto: ST convexo que se une con la T. Pericarditis: ST cóncavo con PR descendido. Repolarización temprana: pequeña muesca al final del QRS y ST cóncavo.</desc>
      ${rot(80, 22, 'Infarto', 'middle', true)}${rot(240, 22, 'Pericarditis', 'middle', true)}${rot(400, 22, 'Rep. temprana', 'middle', true)}
      ${base(10, 160, 460)}
      ${tr('M12 160 L26 160 Q34 144 42 160 L56 160 L60 168 L66 92 L72 116 Q92 78 116 104 Q132 124 140 160 L150 160', ROJO, 2.8)}
      ${tr('M172 160 L186 160 Q194 144 202 166 L216 166 L220 170 L227 80 L234 142 Q250 146 266 118 Q280 128 288 160 L308 160', VERDE, 2.8)}
      ${tr('M332 160 L346 160 Q354 144 362 160 L376 160 L380 166 L387 56 L393 136 L398 130 L402 144 Q418 146 432 106 Q446 128 454 160 L468 160', AZUL, 2.8)}
      ${rot(80, 194, 'Convexo', 'middle')}${rot(240, 194, 'Difuso, PR bajo', 'middle')}${rot(400, 194, 'Muesca en J', 'middle')}
      ${pie(228, 'La forma ayuda. El dolor y los cambios deciden')}
    </svg>`
  },
  'ocultos': {
    titulo: 'Cuatro que no llegan al corte',
    fuente: 'Descripciones de Meyers (2021 y 2025), Zhan (2020) y Zhou (2022) (dibujo propio).',
    html: `<svg viewBox="0 0 480 360" role="img" aria-labelledby="ecg-o-t ecg-o-d">
      <title id="ecg-o-t">Cuatro que no llegan al corte</title>
      <desc id="ecg-o-d">T hiperaguda ancha y alta. De Winter: ST descendido que sube a una T alta. Posterior: ST descendido horizontal en V1 a V4. Wellens: T que sube y baja en V2 y V3.</desc>
      ${rot(120, 20, 'T hiperaguda', 'middle', true)}${base(20, 130, 200)}
      ${tr('M24 130 L48 130 Q56 116 64 130 L80 130 L84 134 L90 88 L98 138 L102 128 Q118 122 134 66 Q152 54 168 130 L214 130')}
      ${rot(360, 20, 'de Winter', 'middle', true)}${base(260, 130, 200)}
      ${tr('M264 130 L288 130 Q296 116 304 130 L320 130 L326 92 L334 152 L340 146 Q356 118 368 52 Q384 40 396 130 L454 130')}
      ${rot(120, 196, 'Posterior (V1 a V4)', 'middle', true)}${base(20, 276, 200)}
      ${tr('M24 276 L48 276 Q56 262 64 276 L80 276 L88 222 L98 304 L104 296 L132 296 Q148 240 164 276 L214 276')}
      ${rot(360, 196, 'Wellens tipo A', 'middle', true)}${base(260, 276, 200)}
      ${tr('M264 276 L288 276 Q296 262 304 276 L320 276 L326 234 L334 306 L340 276 L354 274 Q366 244 376 276 Q386 312 400 276 L454 276')}
      ${rot(120, 170, 'Enorme para su QRS', 'middle')}${rot(360, 170, 'Baja y sube a la T', 'middle')}
      ${rot(120, 326, 'Es un infarto al revés', 'middle')}${rot(360, 326, 'Ya no le duele', 'middle')}
      ${pie(352, 'Con dolor o recién quitado: llamar')}
    </svg>`
  },
  'potasio': {
    titulo: 'Potasio alto: el orden clásico',
    fuente: 'Secuencia descrita por Durfey, 2017 (dibujo propio).',
    html: `<svg viewBox="0 0 480 256" role="img" aria-labelledby="ecg-k-t ecg-k-d">
      <title id="ecg-k-t">Potasio alto: el orden clásico</title>
      <desc id="ecg-k-d">Cuatro trazos: normal, T picuda, sin P con QRS ancho, y onda sinusoidal. No siempre siguen este orden.</desc>
      ${rot(62, 22, 'Normal', 'middle', true)}${rot(182, 22, 'T picuda', 'middle', true)}${rot(302, 22, 'QRS ancho', 'middle', true)}${rot(418, 22, 'Sinusoidal', 'middle', true)}
      ${base(6, 150, 468)}
      ${tr('M8 150 L18 150 Q26 134 34 150 L44 150 L48 156 L54 70 L60 162 L64 150 L78 150 Q92 120 106 150 L116 150')}
      ${tr('M128 150 L136 150 Q144 138 152 150 L164 150 L168 156 L174 74 L180 162 L184 150 L196 150 L209 58 L222 150 L236 150', AMBAR, 2.6)}
      ${tr('M248 150 L262 150 L276 78 L294 190 L308 150 L330 74 L348 150 L356 150', ROJO, 2.6)}
      ${tr('M364 150 Q378 60 392 150 T420 150 T448 150 T474 150', ROJO, 2.8)}
      ${rot(302, 216, 'Sin P', 'middle')}${rot(418, 216, 'Casi paro', 'middle')}
      ${pie(246, 'Puede saltarse pasos, o verse normal')}
    </svg>`
  },
  'brugada': {
    titulo: 'La rampa en V1 y V2',
    fuente: 'Definición de la guía europea de 2022 (dibujo propio).',
    html: `<svg viewBox="0 0 480 226" role="img" aria-labelledby="ecg-g-t ecg-g-d">
      <title id="ecg-g-t">La rampa en V1 y V2</title>
      <desc id="ecg-g-d">A la izquierda V1 normal. A la derecha patrón de Brugada tipo 1: el QRS termina alto, el ST cae como rampa y la T es negativa.</desc>
      ${rot(120, 24, 'V1 normal', 'middle', true)}${rot(350, 24, 'Brugada tipo 1', 'middle', true)}${base(10, 130, 460)}
      ${tr('M20 130 L52 130 Q60 118 68 130 L86 130 L92 112 L102 176 L110 130 L136 130 Q152 146 168 130 L220 130')}
      ${tr('M256 130 L284 130 Q292 118 300 130 L316 130 L322 112 L330 150 L340 60', 'var(--ink)', 2.4)}${tr('M340 60 Q366 74 384 130', ROJO, 4)}${tr('M384 130 Q402 176 424 130 L464 130', 'var(--ink)', 2.4)}
      ${rot(376, 82, '2 mm o más')}${rot(404, 178, 'T negativa', 'middle')}
      ${pie(216, 'Con fiebre: bajarla y repetir el ECG')}
    </svg>`
  }
};
