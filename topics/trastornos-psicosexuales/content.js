// topics/trastornos-psicosexuales/content.js - Trastornos psicosexuales para el internista.
// Fuentes (los números son los de bibliografia[]), todas leídas:
//   [1] Guía canadiense de disfunción eréctil 2021 (dosis en tabla 4, causa en tabla 1).   [2] Comparación de once guías, 2026.
//   [3] Erección e insuficiencia cardiaca.   [4] Guía ACC/AHA 2025 de síndromes coronarios: intervalos entre nitratos e inhibidores de PDE5.
//   [5] Endocrine Society 2018, testosterona.   [6] y [7] Eyaculación precoz.   [8] Eyaculación retardada.   [9] Priapismo.
//   [10] y [11] Testosterona en la mujer.   [12] Dolor.   [13] Función sexual femenina tras cáncer.   [14] y [15] Antidepresivos y antipsicóticos.
//   [16] y [19] Propuestas del grupo de la CIE-11.   [17] Frecuencia.   [18] y [20] Conducta compulsiva y trastorno pedofílico.
//   [21] y [22] Ley y norma mexicanas (artículo 12; apartados 5.10, 6.4.1, 6.4 y 6.5).   [23] Himen (resumen).   [24] Prolactina al usar antipsicóticos, la misma guía de `esquizofrenia`.
// Decisiones:
//   - El consenso Princeton IV y la guía WFSBP 2020 no son abiertos: lo que se dice de ellos sale de [2] y [20], que los resumen.
//   - ADA 2027 se excluyó por su cláusula contra la minería de texto. Diabetes se apoya en [1] y [2].
//   - No se copian cuestionarios con permiso (IIEF, SHIM, FSFI); solo se nombran.
//   - Discrepancias que el texto cuenta: testosterona para todos ([2], seis guías) o solo si se sospecha ([1]); ISRS diario ([7]) o
//     dapoxetina a demanda ([6]) en eyaculación precoz.
//   - Fenilefrina: [9] da la concentración que piden las guías y también una mezcla (10 mg/mL en 19 mL). Aquí solo la concentración.
//   - Sin cita, por criterio clínico: hipotensión tras nitrato e inhibidor, «poppers», estudios de infección tras una agresión, cambio de conducta después
//     de los 50 años, causas de priapismo salvo la inyección y los antipsicóticos, y avisos de «Cuándo es urgente».
// La incongruencia de género ya no es un trastorno mental en la CIE-11: se aclara y no tiene ficha.

export const meta = {
  id: 'trastornos-psicosexuales',
  titulo: 'Trastornos psicosexuales',
  accent: '#7a4a63'
};

export const definicionText = `<p style="margin:0 0 14px;">Un problema sexual es un <strong>trastorno</strong> cuando se repite durante <strong>meses</strong>, ocurre casi siempre y <strong>a la persona le causa malestar</strong>. No hay una cantidad «normal» de sexo: si la persona está satisfecha, no hay trastorno.</p>
<p style="margin:0 0 14px;">Son muy frecuentes y casi nadie los menciona. Con un antidepresivo, más de la mitad tiene cambios, pero solo 15 a 20 % lo cuenta sin que le pregunten.</p>
<p style="margin:0;">Tu trabajo como internista: <strong>preguntar</strong>, buscar diabetes, enfermedad del corazón, hormonas y fármacos, tratar lo tratable y <strong>no juzgar</strong>.</p>`;
export const definicionCite = [14, 16];

export const bibliografia = [
  'Domes T, Najafabadi BT, Roberts M, Campbell J, Flannigan R, Bach P, et al. Canadian Urological Association guideline: Erectile dysfunction. Can Urol Assoc J. 2021;15(10):310-322. doi:10.5489/cuaj.7572',
  'Gillman N, Chung E. Guideline of guidelines: a scoping review on comparison of major clinical guidelines for erectile dysfunction. Transl Androl Urol. 2026;15(7):254. doi:10.21037/tau-2026-1-0168',
  'Carella MC, Forleo C, Stanca A, Carulli E, Basile P, Carbonara U, et al. Heart Failure and Erectile Dysfunction: a Review of the Current Evidence and Clinical Implications. Curr Heart Fail Rep. 2023;20(6):530-541. doi:10.1007/s11897-023-00632-y',
  'Rao SV, O’Donoghue ML, Ruel M, Rab T, Tamis-Holland JE, Alexander JH, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation. 2025;151. doi:10.1161/CIR.0000000000001309',
  'Bhasin S, Brito JP, Cunningham GR, Hayes FJ, Hodis HN, Matsumoto AM, et al. Testosterone Therapy in Men With Hypogonadism: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2018;103(5):1715-1744. doi:10.1210/jc.2018-00229',
  'Hackett GI, Kirby M, Schartau P, Ossei-Gerning N, David J, Lee WG. British Society for Sexual Medicine (BSSM) Position Statement on Premature Ejaculation. World J Mens Health. 2025;43(3):510-522. doi:10.5534/wjmh.240262',
  'Chang J, Zhao W, Ma L, Zhao J, Li Q, Wang X, et al. Management of male premature ejaculation: from past to future. Front Endocrinol (Lausanne). 2025;16:1718109. doi:10.3389/fendo.2025.1718109',
  'Abdel-Hamid IA, Ali OI. Delayed Ejaculation: Pathophysiology, Diagnosis, and Treatment. World J Mens Health. 2018;36(1):22-40. doi:10.5534/wjmh.17051',
  'Kalkanli A, Sönmez SZ, Guvel M, Aglamis E, Araz S, Asfuroglu A, et al. Management of Priapism: Results of a Nationwide Survey and Comparison with International Guidelines. Urol Res Pract. 2023;49(4):225-232. doi:10.5152/tud.2023.22209',
  'Parish SJ, Simon JA, Davis SR, Giraldi A, Goldstein I, Goldstein SW, et al. International Society for the Study of Women’s Sexual Health Clinical Practice Guideline for the Use of Systemic Testosterone for Hypoactive Sexual Desire Disorder in Women. J Womens Health (Larchmt). 2021;30(4):474-491. doi:10.1089/jwh.2021.29037',
  'Davis SR, Baber R, Panay N, Bitzer J, Perez SC, Islam RM, et al. Global Consensus Position Statement on the Use of Testosterone Therapy for Women. J Clin Endocrinol Metab. 2019;104(10):4660-4666. doi:10.1210/jc.2019-01603',
  'Dias-Amaral A, Marques-Pinto A. Female Genito-Pelvic Pain/Penetration Disorder: Review of the Related Factors and Overall Approach. Rev Bras Ginecol Obstet. 2018;40(12):787-793. doi:10.1055/s-0038-1675805',
  'Arthur SS, Dorfman CS, Massa LA, Shelby RA. Managing female sexual dysfunction. Urol Oncol. 2022;40(8):359-365. doi:10.1016/j.urolonc.2021.06.006',
  'Montejo AL, Prieto N, de Alarcón R, Casado-Espada N, de la Iglesia J, Montejo L. Management Strategies for Antidepressant-Related Sexual Dysfunction: A Clinical Approach. J Clin Med. 2019;8(10):1640. doi:10.3390/jcm8101640',
  'Montejo AL, de Alarcón R, Prieto N, Acosta JM, Buch B, Montejo L. Management Strategies for Antipsychotic-Related Sexual Dysfunction: A Clinical Approach. J Clin Med. 2021;10(2):308. doi:10.3390/jcm10020308',
  'Reed GM, Drescher J, Krueger RB, Atalla E, Cochran SD, First MB, et al. Disorders related to sexuality and gender identity in the ICD-11: revising the ICD-10 classification based on current scientific evidence, best clinical practices, and human rights considerations. World Psychiatry. 2016;15(3):205-221. doi:10.1002/wps.20354',
  'McCabe MP, Sharlip ID, Lewis R, Atalla E, Balon R, Fisher AD, et al. Incidence and Prevalence of Sexual Dysfunction in Women and Men: A Consensus Statement from the Fourth International Consultation on Sexual Medicine 2015. J Sex Med. 2016;13(2):144-152. doi:10.1016/j.jsxm.2015.12.034',
  'Briken P, Bőthe B, Carvalho J, Coleman E, Giraldi A, Kraus SW, et al. Assessment and treatment of compulsive sexual behavior disorder: a sexual medicine perspective. Sex Med Rev. 2024;12(3):355-370. doi:10.1093/sxmrev/qeae014',
  'Krueger RB, Reed GM, First MB, Marais A, Kismodi E, Briken P. Proposals for Paraphilic Disorders in the International Classification of Diseases and Related Health Problems, Eleventh Revision (ICD-11). Arch Sex Behav. 2017;46(5):1529-1545. doi:10.1007/s10508-017-0944-2',
  'Landgren V, Savard J, Dhejne C, Jokinen J, Arver S, Seto MC, et al. Pharmacological Treatment for Pedophilic Disorder and Compulsive Sexual Behavior Disorder: A Review. Drugs. 2022;82(6):663-681. doi:10.1007/s40265-022-01696-1',
  'Cámara de Diputados del H. Congreso de la Unión. Ley General de los Derechos de Niñas, Niños y Adolescentes. México: Diario Oficial de la Federación; 4 de diciembre de 2014, y sus reformas. Artículo 12.',
  'Secretaría de Salud. Norma Oficial Mexicana NOM-046-SSA2-2005. Violencia familiar, sexual y contra las mujeres. Criterios para la prevención y atención. México: Diario Oficial de la Federación; 16 de abril de 2009, modificada en 2016.',
  'Mishori R, Ferdowsian H, Naimer K, Volpellier M, McHale T. The little tissue that couldn’t - dispelling myths about the Hymen’s role in determining sexual history and assault. Reprod Health. 2019;16(1):74. doi:10.1186/s12978-019-0731-8',
  'Suetani S, Dark F, Every-Palmer S, Galletly C, O’Donoghue B, Halstead S, et al. Australian and New Zealand Journal of Psychiatry Grading of Recommendations, Assessment, Development and Evaluations (GRADE) guidelines for the management of schizophrenia. Aust N Z J Psychiatry. 2026;60(4):367-404. doi:10.1177/00048674251406058'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Orienta a causa psicológica o de pareja',
      tituloB: 'Orienta a causa del cuerpo o de un fármaco',
      compensada: 'Empezó tras un estrés reciente. Cambia mucho según la situación o la pareja. Conserva las erecciones de la mañana y funciona bien a solas. Hay ansiedad por el desempeño.',
      descompensada: 'Avanza poco a poco y ocurre en toda situación. Disminuyen también las erecciones de la mañana. Hay diabetes, hipertensión, tabaquismo, cirugía de pelvis o un fármaco nuevo. Muchas veces hay <strong>de las dos</strong>.'
    },
    laboratorio: [
      { prueba: 'Glucosa o HbA1c, y lípidos', utilidad: 'En todo hombre con disfunción eréctil. Puede ser la primera señal de diabetes o de enfermedad arterial.' },
      { prueba: 'Testosterona total', utilidad: 'En ayuno y por la mañana, en 2 días distintos. Si hay poco deseo, diabetes o el fármaco de erección no funcionó. Seis de once guías la piden en todos.' },
      { prueba: 'Prolactina', utilidad: 'Testosterona baja de origen central, antipsicóticos o pérdida del deseo sin explicación.' },
      { prueba: 'TSH', utilidad: 'Hipertiroidismo con eyaculación precoz; hipotiroidismo con eyaculación retardada o deseo bajo.' },
      { prueba: 'Biometría', utilidad: 'La anemia cansa y baja el deseo. El hematocrito es obligado antes de dar testosterona.' },
      { prueba: 'pH vaginal', utilidad: 'Dolor con la penetración. Se mide durante la exploración.' }
    ],
    no_invasivos: [
      { metodo: 'Presión, peso y pulsos femorales', interpretacion: 'En toda disfunción eréctil.', cutoff: 'Busca enfermedad arterial' },
      { metodo: 'Exploración genital', interpretacion: 'Placas, fimosis, testículos pequeños, vello escaso o mamas aumentadas en el hombre. En la mujer, mapa del dolor y tono del piso pélvico.', cutoff: 'Con permiso, y con acompañante si lo desea' },
      { metodo: 'Riesgo cardiovascular a 10 años', interpretacion: 'Si la causa parece arterial y aún no hay enfermedad conocida.', cutoff: 'Desde 7.5 %: riesgo intermedio' }
    ],
    imagen: [
      { modalidad: 'Doppler de pene o registro nocturno', hallazgos: 'Casi nunca hacen falta. Se reservan para inicio muy joven, trauma de pelvis, enfermedad de Peyronie, fracaso del tratamiento o antes de cirugía.' },
      { modalidad: 'Ultrasonido pélvico', hallazgos: 'En dolor profundo, para buscar endometriosis u otra causa.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Dos preguntas ordenan casi todo. <strong>¿Desde cuándo?</strong> De toda la vida o adquirido. <strong>¿Cuándo ocurre?</strong> Siempre o solo en ciertas situaciones. Un problema <strong>adquirido y en toda situación</strong> obliga a buscar enfermedad o fármaco. Después se ubica en la respuesta sexual: deseo y excitación, orgasmo, eyaculación o dolor.',
    escalas: [
      { nombre: 'Disfunción eréctil: ¿de dónde viene? (calculadora disponible)', componentes: 'Erección matutina · a solas · inicio · estrés · factores de riesgo', formula: 'Cuenta los datos de la guía canadiense a favor de cada lado.', interpretacion: 'Orienta; no es una escala validada. En los dos casos se piden glucosa y lípidos.' },
      { nombre: '¿Ya se puede dar un nitrato? (calculadora disponible)', componentes: 'Fármaco · horas desde la última toma', formula: 'Avanafilo 12 h, sildenafilo o vardenafilo 24 h, tadalafilo 48 h.', interpretacion: 'Son los tiempos de la guía ACC/AHA 2025.' },
      { nombre: 'Testosterona: ¿es baja de verdad? (calculadora disponible)', componentes: 'Síntomas · 2 muestras de la mañana · SHBG · contraindicaciones', formula: 'Baja: menos de 264 ng/dL (9.2 nmol/L) dos veces, con síntomas.', interpretacion: 'Entre 200 y 400 ng/dL, o si cambia la SHBG, medir testosterona libre.' },
      { nombre: 'Efecto sexual de un psicofármaco (calculadora disponible)', componentes: 'Fármaco · queja · estabilidad del ánimo o de la psicosis', formula: 'Dosis, cambio, añadido o tratamiento de la erección.', interpretacion: 'La enfermedad de base estable va primero.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Abrir la conversación', color: '#7a4a63',
      definicion: 'Preguntar por la vida sexual es parte de la historia clínica, igual que preguntar por el sueño. Si tú no preguntas, casi nadie lo dirá.',
      epidemiologia: 'Entre 40 y 50 % de las mujeres tiene al menos una disfunción sexual; lo más común es el deseo bajo. En el hombre dominan la eyaculación precoz y la disfunción eréctil.',
      clinica: '<strong>Empieza por normalizar</strong>: «Muchas personas con diabetes notan cambios en su vida sexual. ¿A usted le ha pasado?». <strong>Con un fármaco nuevo</strong>: «¿Cómo ha sido su vida sexual desde que empezó el medicamento? ¿Algún cambio le preocupa?».',
      criterios_dx: 'Es trastorno si se repite por <strong>meses</strong>, ocurre con frecuencia y <strong>causa malestar</strong>. No lo es: desear menos que la pareja, no responder a un estímulo insuficiente ni tener poco sexo y estar contento. El DSM-5 pide 6 meses en varios de ellos.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Depresión, conflicto de pareja, violencia, dolor, falta de información, efecto de un fármaco o de una sustancia.',
      tx_medico: '<strong>Cinco pasos</strong>. Preguntar: «es común, ¿le ha pasado?». Avisar que tiene solución. Evaluar con pocas preguntas concretas. Ayudar con información o envío. Acordar una cita.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'Violencia sexual, menor en riesgo o ideas de suicidio: se atiende hoy.',
      criterios_tips: 'Di «pareja», no «esposo» o «novia». Usa palabras claras y pide permiso: «¿puedo preguntarle algo más íntimo?». Habla un momento a solas, aunque venga acompañado.',
      criterios_trasplante: 'Retomar el tema en la siguiente visita. Eso le dice a la persona que importa.',
      pronostico: 'Muchas quejas mejoran con información y con corregir una causa simple.',
      algoritmo: ['Normalizar y pedir permiso', '¿Qué cambió y desde cuándo?', '¿Siempre o solo a veces?', '¿Cuánto le molesta?', '¿Se siente segura con su pareja?', 'Fármacos y enfermedades', 'Plan y cita']
    },
    {
      nombre: 'Qué explorar y qué pedir', color: '#5d5678',
      definicion: 'Con historia, exploración dirigida y pocos estudios basta en casi todos.',
      factores_riesgo: ['Diabetes, hipertensión, colesterol alto', 'Obesidad, sedentarismo y tabaco', 'Depresión, ansiedad o trauma', 'Cirugía o radioterapia de pelvis', 'Antidepresivos, antipsicóticos, opioides', 'Alcohol y otras drogas', 'Menopausia y posparto'],
      clinica: 'Ubica la falla: <strong>¿tiene ganas?, ¿se excita?, ¿llega al orgasmo?, ¿le duele?</strong> Puede haber más de una, y la segunda suele venir de la primera: a quien le duele, deja de desear.',
      criterios_dx: 'Anota cuatro datos: de siempre o adquirido; en toda situación o solo en alguna; cuánto malestar causa; y qué lo explica: enfermedad o cirugía, fármaco o sustancia, falta de información, lo psicológico, la relación o la cultura. Pueden sumarse varios.',
      laboratorio: 'Hombre con disfunción eréctil: <strong>glucosa o HbA1c y lípidos</strong>; testosterona de la mañana si hay síntomas, diabetes o falló el tratamiento. Mujer con deseo bajo: según la historia, prolactina, TSH y biometría.',
      dx_diferencial: 'La incongruencia de género <strong>no es un trastorno mental ni sexual</strong>: la CIE-11 la sacó de ese capítulo. La orientación sexual tampoco es un diagnóstico.',
      tx_medico: 'Ejercicio, dejar de fumar y dormir mejor sirven en casi todos. En la disfunción eréctil, el ejercicio mejora de forma medible la erección.',
      tx_farmacologico: 'No aplica.',
      criterios_tips: 'Revisa la lista completa de medicamentos, también los de venta libre y los «potenciadores» comprados por internet.',
      criterios_trasplante: 'Enviar: a urología, por trauma de pelvis, deformidad o fracaso del tratamiento; a ginecología, por dolor; a terapia sexual, temprano y con la pareja si ambos quieren.',
      pronostico: 'Encontrar una causa tratable cambia más que cualquier pastilla.',
      algoritmo: ['Ubicar la fase que falla', 'De siempre o adquirido', 'Siempre o según la situación', 'Fármacos y sustancias', 'Presión, peso, pulsos, genitales', 'Glucosa, lípidos, hormonas si toca']
    },
    {
      nombre: 'Disfunción eréctil: buscar la causa', color: '#3d5a73',
      figura: 'origen-ereccion',
      definicion: 'No lograr o no mantener una erección suficiente para una relación satisfactoria, de forma constante o repetida.',
      fisiopatologia: 'La excitación libera óxido nítrico, el músculo del cuerpo cavernoso se relaja y entra sangre. Si la arteria está dañada, no se llena. La adrenalina de la ansiedad contrae ese músculo y también la frena.',
      epidemiologia: 'Cerca de 40 % de los hombres en sus cuarentas tiene algún grado, y sube 10 puntos por década. En diabetes tipo 2 es 3.5 veces más frecuente y responde menos.',
      factores_riesgo: ['Edad', 'Diabetes', 'Hipertensión y colesterol alto', 'Obesidad y sedentarismo', 'Tabaco', 'Prostatectomía o radioterapia', 'Diuréticos, betabloqueadores, espironolactona'],
      clinica: '<strong>Psicológica</strong>: empieza con estrés, varía según la situación, conserva la erección matutina y a solas. <strong>Orgánica</strong>: igual en toda situación, con pérdida también de la erección matutina. <strong>Mixta</strong>: datos de los dos lados.',
      criterios_dx: 'La historia hace el diagnóstico. En la exploración: presión, peso, pulsos femorales, placas o fimosis, testículos, vello y mamas. Preguntar además por eyaculación precoz: a menudo van juntas.',
      laboratorio: '<strong>Glucosa o HbA1c y lípidos</strong>. Testosterona total de la mañana si hay deseo bajo, diabetes o falló el fármaco. Prolactina, si la testosterona es baja. Doppler y registro nocturno, solo en casos especiales.',
      dx_diferencial: 'Deseo bajo, eyaculación precoz, enfermedad de Peyronie, depresión, efecto de un fármaco.',
      tx_medico: 'Tratar los factores de riesgo, moverse más y dejar el tabaco. Revisar fármacos: si el corazón lo permite, puede valorarse otro con menos efecto sexual.',
      tx_farmacologico: 'No esperar a corregir todo para tratar. Un inhibidor de la fosfodiesterasa 5 sirve <strong>también si la causa es psicológica</strong>, junto con apoyo.',
      criterios_uci: 'Dolor de pecho con el esfuerzo sexual: es cardiología, no urología.',
      criterios_tips: 'No se ha mostrado con claridad que ver pornografía cause disfunción eréctil. No suspendas un betabloqueador que protege su corazón sin hablar con quien lo indicó.',
      criterios_trasplante: 'Revalorar en semanas. Si no mejora, revisar cómo toma el fármaco antes de cambiarlo.',
      pronostico: 'Es una señal temprana de enfermedad arterial: puede adelantarse 2 a 5 años.',
      algoritmo: ['¿Erección por la mañana o a solas?', '¿Inicio súbito o gradual?', 'Fármacos, tabaco, ánimo', 'Presión, pulsos, genitales', 'HbA1c y lípidos', 'Riesgo cardiovascular', '¿Usa nitratos? Tratar si no']
    },
    {
      nombre: 'Disfunción eréctil: tratar bien', color: '#3f6b52',
      definicion: 'El tratamiento va de lo simple a lo invasivo, y la persona elige.',
      clinica: 'Preguntar qué espera, cada cuánto tiene relaciones y si prefiere planear o no. Eso decide el fármaco más que la potencia.',
      criterios_dx: 'Antes de recetar, dos preguntas: <strong>¿usa nitratos, aunque sea a veces?</strong> y <strong>¿su corazón está estable?</strong> No llames fracaso hasta tener al menos <strong>4 intentos bien hechos</strong>.',
      laboratorio: 'Función renal y hepática orientan la dosis. Si falla a dosis máxima bien usada, pedir testosterona de la mañana.',
      dx_diferencial: 'Falso fracaso: lo tomó con comida grasosa, sin esperar, sin estímulo sexual o a dosis baja. De 56 a 81 % de los fracasos vienen de un mal uso.',
      tx_medico: 'Educar, incluir a la pareja y enviar pronto a terapia sexual si hay ansiedad por el desempeño. <strong>Bomba de vacío</strong>: el anillo no debe quedar más de 30 minutos.',
      tx_farmacologico: '<strong>Sildenafilo</strong> 25, 50 o 100 mg, una hora antes; la comida grasosa lo retrasa. <strong>Tadalafilo</strong> 5, 10 o 20 mg, 2 horas antes, o 2.5 a 5 mg diarios; dura más y no le afecta la comida. <strong>Vardenafilo</strong> 5, 10 o 20 mg. <strong>Dosis baja</strong> si tiene más de 65 años, daño hepático, depuración menor de 30 o usa ritonavir o eritromicina. Después: alprostadil inyectado o en uretra, y al final prótesis.',
      criterios_uci: 'Erección de más de 4 horas, dolor de pecho o síncope tras tomarlo. Avisar siempre a urgencias qué tomó y a qué hora.',
      criterios_tips: '<strong>Prohibido con nitratos</strong>, regulares u ocasionales. Causa cefalea, rubor, congestión nasal y acidez; sildenafilo y vardenafilo cambian la visión del color; tadalafilo da dolor muscular. No provoca deseo.',
      criterios_trasplante: 'Si falló, reeducar: rescata entre 24 y 59 %. Las ondas de choque no se recomiendan de rutina, y el plasma rico en plaquetas y las células madre son experimentales.',
      pronostico: 'Con inyección responde hasta 94 %, pero muchos la abandonan. Agregar testosterona a un inhibidor bien usado no mejora más la erección.',
      algoritmo: ['¿Nitratos? No dar', '¿Corazón estable?', 'Explicar hora, comida y estímulo', '4 intentos a buena dosis', '¿Falló? Reeducar', 'Testosterona de la mañana', 'Vacío, alprostadil, prótesis']
    },
    {
      nombre: 'Erección y corazón: nitratos', color: '#8c2e3a',
      figura: 'nitrato-espera',
      definicion: 'La disfunción eréctil y la enfermedad coronaria son la misma enfermedad en arterias de distinto tamaño.',
      fisiopatologia: 'El nitrato aumenta el GMP cíclico y el inhibidor de la fosfodiesterasa 5 impide que se destruya. Juntos dilatan sin freno y la presión cae.',
      epidemiologia: 'La disfunción eréctil predice infarto y muerte por sí sola, y aparece <strong>2 a 5 años antes</strong> que los síntomas del corazón.',
      factores_riesgo: ['Diabetes', 'Tabaco', 'Hipertensión', 'Colesterol alto', 'Insuficiencia cardiaca', 'Nitroglicerina «por si acaso» en el bolsillo'],
      clinica: 'Preguntar por dolor de pecho o falta de aire al subir escaleras. En urgencias, a todo hombre <strong>y a toda mujer</strong> con dolor de pecho: «¿tomó algo para la erección o para la presión pulmonar?».',
      criterios_dx: '<strong>Riesgo bajo</strong>: puede tratarse. <strong>Intermedio</strong>: prueba de esfuerzo o cardiología antes. <strong>Alto</strong>: cardiología primero. Sin enfermedad conocida, calcular el riesgo a 10 años: menos de 5 % bajo, 5 a 7.4 % limítrofe, 7.5 a 19.9 % intermedio, 20 % o más alto. El calcio coronario ayuda en los de en medio.',
      laboratorio: 'Glucosa o HbA1c y lípidos en todos.',
      dx_diferencial: 'Betabloqueadores, diuréticos y espironolactona también contribuyen. No todo es la arteria.',
      tx_medico: 'Tratar presión, lípidos, azúcar y tabaco con la misma energía que en quien ya tuvo un infarto.',
      tx_farmacologico: '<strong>Si ya tomó el inhibidor, espera antes de dar un nitrato</strong>: avanafilo 12 horas, sildenafilo o vardenafilo 24 horas, <strong>tadalafilo 48 horas</strong>. En insuficiencia cardiaca leve a moderada (NYHA I o II), el inhibidor es la primera opción, si no usa nitratos.',
      criterios_uci: 'Hipotensión después de combinarlos: acostarlo, suspender el nitrato, líquidos y vigilancia. Los «poppers» son nitritos: el mismo peligro.',
      criterios_tips: 'Quien usa nitratos tiene otras opciones: bomba de vacío o alprostadil. No lo dejes con un «no se puede».',
      criterios_trasplante: 'Escribir en el expediente «usa sildenafilo» o «usa nitrato», para que lo vea quien lo reciba en urgencias.',
      pronostico: 'Detectarla a tiempo da años de ventaja para prevenir un infarto.',
      algoritmo: ['Disfunción eréctil', 'Riesgo cardiovascular', '¿Dolor con el esfuerzo?', '¿Nitratos?', 'Bajo: tratar', 'Intermedio: esfuerzo', 'Alto: cardiología']
    },
    {
      nombre: 'Testosterona baja en el hombre', color: '#8a6a2e',
      definicion: 'Hipogonadismo es tener <strong>síntomas y testosterona baja comprobada</strong>. Una cifra sola no basta.',
      fisiopatologia: 'Falla el testículo (LH y FSH altas) o falla la orden desde la hipófisis (LH y FSH bajas o normales). La obesidad, los opioides, los corticosteroides y una enfermedad aguda la bajan sin dañar el eje para siempre.',
      factores_riesgo: ['Obesidad y diabetes', 'Opioides y corticosteroides', 'Anabólicos usados antes', 'Apnea del sueño', 'Cirrosis, insuficiencia renal', 'Quimioterapia o radiación', 'Tumor de hipófisis', 'Hemocromatosis'],
      clinica: '<strong>Más sugerentes</strong>: menos deseo, menos erecciones matutinas, disfunción eréctil, testículos muy pequeños, pérdida de vello. <strong>Poco específicos</strong>: cansancio, desánimo, mala concentración.',
      criterios_dx: 'Síntomas más testosterona total <strong>menor de 264 ng/dL (9.2 nmol/L)</strong>, en ayuno y por la mañana, <strong>en 2 días distintos</strong>. No medir durante una enfermedad aguda. No se busca en hombres sin síntomas.',
      laboratorio: 'Testosterona <strong>libre</strong> si la total está cerca del límite (200 a 400 ng/dL) o si hay obesidad, diabetes, cirrosis, VIH o edad avanzada. Confirmada: <strong>LH y FSH</strong>. Si son bajas o normales: prolactina, hierro y valorar imagen de hipófisis.',
      dx_diferencial: 'Depresión, apnea del sueño, hipotiroidismo, anemia, efecto de opioides.',
      tx_medico: 'Bajar de peso, tratar la apnea y revisar opioides antes de pensar en hormona.',
      tx_farmacologico: 'Enantato o cipionato 150 a 200 mg intramuscular cada 2 semanas, o 75 a 100 mg cada semana; o gel al 1 %, 50 a 100 mg al día. <strong>No dar</strong> si busca hijos pronto, o tiene cáncer de próstata o mama, nódulo de próstata, PSA mayor de 4, hematocrito alto, apnea grave sin tratar, síntomas urinarios graves, insuficiencia cardiaca descontrolada, infarto o EVC en 6 meses, o trombofilia.',
      criterios_uci: 'Cefalea con pérdida de visión y testosterona baja: tumor o sangrado de hipófisis, hoy.',
      criterios_tips: '<strong>La testosterona frena la producción de espermatozoides.</strong> Pregunta siempre si quiere hijos. Tampoco es tratamiento para la diabetes. El gel se pasa por contacto a la pareja y a los niños.',
      criterios_trasplante: 'Testosterona a los 3 a 6 meses. Hematocrito al inicio, a los 3 a 6 meses y luego cada año: <strong>si pasa de 54 %, suspender</strong>. Urología si el PSA sube más de 1.4 en un año o pasa de 4.',
      pronostico: 'Mejora el deseo y algo la erección si de verdad estaba baja. Si era normal, no ayuda.',
      algoritmo: ['¿Síntomas?', 'Total de la mañana, en ayuno', 'Repetir otro día', '¿Límite u obesidad? Libre', 'LH y FSH', '¿Quiere hijos? ¿Próstata?', 'Hematocrito y PSA']
    },
    {
      nombre: 'Eyaculación precoz', color: '#5d5678',
      definicion: 'Eyacular casi siempre antes o cerca de <strong>1 minuto</strong> de la penetración, sin poder retrasarlo, con malestar o evitando el sexo.',
      fisiopatologia: 'La de toda la vida se relaciona con la serotonina. La adquirida suele tener causa: disfunción eréctil, prostatitis, hipertiroidismo, ansiedad.',
      epidemiologia: 'Entre 8 y 30 % de los hombres, según cómo se defina.',
      factores_riesgo: ['Disfunción eréctil: un tercio de los casos adquiridos', 'Hipertiroidismo', 'Prostatitis o dolor pélvico crónico', 'Diabetes mal controlada', 'Ansiedad y estrés'],
      clinica: 'Preguntar cuánto tarda, si siente control, cuánto le molesta y si antes era distinto. Con la masturbación suele durar más.',
      criterios_dx: 'Tres datos: <strong>poco tiempo, poco control y malestar</strong>. Durar menos de lo que uno quisiera, sin lo demás, no es enfermedad. Separar la de siempre de la adquirida.',
      laboratorio: 'Casi nunca hacen falta. Con disfunción eréctil: HbA1c y testosterona. TSH, si hay datos de tiroides.',
      dx_diferencial: 'Disfunción eréctil: algunos se apresuran por miedo a perder la erección. Si coexisten, <strong>esa se trata primero</strong>.',
      tx_medico: 'Técnica de parar y seguir, compresión, ejercicios de piso pélvico y terapia sexual. Funcionan mejor sumados al fármaco.',
      tx_farmacologico: '<strong>Dapoxetina</strong> 30 a 60 mg, 30 a 60 minutos antes: es la única hecha para esto y su registro cambia por país. <strong>Lidocaína con prilocaína</strong> en aerosol, 3 disparos 5 minutos antes. <strong>Paroxetina, sertralina o fluoxetina</strong> diarias, fuera de indicación. Clomipramina, segunda línea. Con disfunción eréctil: tadalafilo 5 mg diarios.',
      criterios_uci: 'Síncope con dapoxetina, o ideas de suicidio al iniciar un antidepresivo en un joven.',
      criterios_tips: 'Antes de dapoxetina, medir presión de pie. No darla con manía, depresión grave, síncope o enfermedad cardiaca importante. El anestésico también adormece a la pareja: usar condón. El tramadol no se recomienda por riesgo de dependencia.',
      criterios_trasplante: 'Las guías no coinciden: unas aceptan un antidepresivo diario; la británica prefiere dapoxetina a demanda, por los efectos sexuales del uso diario. Decidir con la persona.',
      pronostico: 'Suele regresar al suspender el fármaco. La cirugía no se recomienda de rutina.',
      algoritmo: ['Tiempo, control, malestar', '¿De siempre o nueva?', '¿Falla la erección? Tratarla', 'Tiroides y próstata', 'Técnicas y pareja', 'Tópico o dapoxetina', 'Antidepresivo diario']
    },
    {
      nombre: 'Eyaculación retardada o ausente', color: '#6f5a4a',
      definicion: 'Tardar mucho o no lograr eyacular en casi todas las relaciones, por 6 meses o más, sin desearlo y con malestar.',
      epidemiologia: 'La menos frecuente en el hombre: de 1 a 5 %. Los ISRS multiplican por 7 el riesgo.',
      factores_riesgo: ['ISRS, tricíclicos y antipsicóticos', 'Opioides y alcohol', 'Bloqueadores alfa y 5-alfa reductasa', 'Diabetes y lesión medular', 'Cirugía o radiación de pelvis', 'Hipotiroidismo', 'Edad'],
      clinica: 'Lo primero: <strong>¿tiene orgasmo?</strong> Orgasmo sin semen sugiere <strong>eyaculación retrógrada</strong> (hacia la vejiga) u obstrucción. Si a solas sí eyacula, orienta a lo psicológico o a una técnica difícil de reproducir en pareja.',
      criterios_dx: 'Retraso marcado o ausencia en <strong>75 % o más</strong> de las relaciones, por 6 meses, con malestar. Los expertos usan más de 20 a 25 minutos como referencia, no como límite estricto.',
      laboratorio: 'Según la historia: glucosa, TSH, prolactina y testosterona.',
      dx_diferencial: 'Eyaculación retrógrada, disfunción eréctil, deseo bajo, efecto de un fármaco, conflicto de pareja.',
      tx_medico: 'Ajustar el fármaco culpable, terapia sexual, reentrenar la estimulación. La vibración ayudó a 72 % en un estudio.',
      tx_farmacologico: '<strong>No hay un fármaco aprobado.</strong> Si es por antidepresivo: bajar la dosis o cambiar, por ejemplo a bupropión, con quien lo indicó.',
      criterios_tips: 'Antes de una cirugía o radiación de pelvis, hablar de guardar semen si quiere hijos.',
      criterios_trasplante: 'Urología o fertilidad si busca embarazo: hay forma de obtener espermatozoides.',
      pronostico: 'Si viene de lesión nerviosa, suele ser irreversible. Si viene de un fármaco, mejora al ajustarlo.',
      algoritmo: ['¿Hay orgasmo?', '¿Sale semen?', '¿A solas también?', 'Fármacos', 'Diabetes, tiroides, nervio', 'Terapia y ajuste', '¿Busca hijos? Fertilidad']
    },
    {
      nombre: 'Deseo, excitación y orgasmo en la mujer', color: '#7a4a63',
      definicion: 'Perder el interés, no excitarse o no llegar al orgasmo, de forma sostenida y <strong>con malestar</strong>. Sin malestar no se trata.',
      fisiopatologia: 'Intervienen hormonas, ánimo, dolor, cansancio, relación y la historia de cada quien. Al faltar el estrógeno hay menos riego y lubricación, y aparece dolor.',
      epidemiologia: 'El deseo bajo sube con la edad, de 11 a 53 %, pero el malestar baja de 65 a 22 %. Por eso el trastorno se mantiene entre 6 y 13 %.',
      factores_riesgo: ['Dolor con la penetración', 'Depresión y ansiedad', 'ISRS y otros fármacos', 'Bochornos y mal dormir', 'Anemia y enfermedad de tiroides', 'Conflicto o violencia de pareja', 'Cáncer y su tratamiento'],
      clinica: 'Preguntar qué cambió, si hay dolor o resequedad, cómo duerme, cómo está su relación y si se siente segura. El deseo puede llegar <strong>después</strong> de empezar a excitarse; eso es normal.',
      criterios_dx: 'Es clínico, con evaluación del cuerpo, el ánimo y la relación. <strong>Ninguna cifra de testosterona lo diagnostica.</strong> El DSM-5 junta deseo y excitación en un solo trastorno.',
      laboratorio: 'Según la historia: TSH, prolactina, biometría y estradiol. Testosterona total y SHBG solo si se va a tratar con ella.',
      dx_diferencial: 'Depresión, dolor, efecto de un antidepresivo, diferencia de deseo con la pareja, violencia.',
      tx_medico: 'Quitar primero lo que estorba: dolor, bochornos, fármaco, insomnio. Lubricante o humectante sin parabenos, glicerina ni propilenglicol. Terapia sexual, individual o en pareja.',
      tx_farmacologico: '<strong>Estrógeno vaginal</strong> si hay atrofia y no hay cáncer sensible a hormonas. <strong>Testosterona en la piel</strong>: única indicación con pruebas, el deseo bajo con malestar <strong>después de la menopausia</strong>, a cerca de una décima parte de la dosis del hombre (unos 300 microgramos al día).',
      criterios_uci: 'Violencia o depresión con ideas de suicidio.',
      criterios_tips: 'Nada de implantes, inyecciones, pastillas ni mezclas magistrales de testosterona. No darla con acné grave o exceso de andrógenos, posible embarazo, enfermedad del hígado o colesterol muy alto. Cáncer sensible a hormonas: solo con oncología.',
      criterios_trasplante: 'Medir testosterona al inicio, a las 3 a 6 semanas y luego cada 4 a 6 meses. <strong>Sin beneficio a los 6 meses, suspender.</strong> No hay datos de seguridad más allá de 24 meses.',
      pronostico: 'El beneficio de la testosterona es modesto: cerca de un encuentro satisfactorio más al mes.',
      algoritmo: ['¿Le causa malestar?', '¿Hay dolor?', 'Ánimo, sueño, relación', 'Fármacos', 'TSH, prolactina, biometría', 'Terapia sexual', '¿Posmenopausia? Valorar testosterona']
    },
    {
      nombre: 'Dolor con la penetración', color: '#b5654f',
      figura: 'circulo-dolor',
      definicion: 'Dolor, miedo o tensión del piso pélvico que dificulta la penetración, por 6 meses o más. Junta lo que antes se llamaba dispareunia y vaginismo.',
      fisiopatologia: 'Un círculo: duele, se teme, el músculo se aprieta, hay menos lubricación y duele más. Se corta en cualquiera de sus puntos.',
      epidemiologia: 'De 14 a 34 % antes de la menopausia, y hasta 45 % después. La mitad tiene además otro dolor crónico.',
      factores_riesgo: ['Falta de estrógeno: menopausia, lactancia', 'Infecciones y dermatosis de la vulva', 'Endometriosis', 'Parto, cirugía o radiación', 'Ansiedad y depresión', 'Violencia física, sexual o emocional'],
      clinica: '<strong>Superficial</strong> (a la entrada): resequedad, infección, liquen, irritantes, vulvodinia. <strong>Profundo</strong>: endometriosis, enfermedad inflamatoria pélvica, intestino irritable, piso pélvico.',
      criterios_dx: 'Al menos uno, por 6 meses y con malestar: dificultad para la penetración, dolor, miedo al dolor o tensión del piso pélvico. <strong>La exploración es obligada</strong>, con calma y permiso: mapa del dolor, piel y tono muscular.',
      laboratorio: '<strong>pH vaginal</strong> a la cabecera. Biopsia o ultrasonido, solo si la historia y la exploración lo piden.',
      dx_diferencial: 'Liquen escleroso o plano, herpes, candidosis, cistitis intersticial, cáncer, prolapso.',
      tx_medico: 'Tratar la causa. <strong>Fisioterapia de piso pélvico</strong>, dilatadores progresivos, terapia cognitivo-conductual y ejercicios de caricias sin penetración. Lubricante de base acuosa. Mientras duela, no forzar.',
      tx_farmacologico: 'Estrógeno vaginal si hay atrofia. Los tricíclicos y anticonvulsivos a dosis baja <strong>no han demostrado servir</strong>.',
      criterios_uci: 'Violencia sexual reciente, dolor pélvico agudo con fiebre o sangrado abundante.',
      criterios_tips: 'Avisar qué harás antes de tocar y parar cuando lo pida. «Relájese» no es un tratamiento. El dolor es real aunque la exploración sea normal.',
      criterios_trasplante: 'Ginecología y fisioterapia. Cirugía del vestíbulo solo si falla lo demás.',
      pronostico: 'Mejora con trabajo de varios frentes. La cirugía, en casos elegidos, ayuda a 60 a 90 %.',
      algoritmo: ['¿Entrada o profundo?', '¿Se siente segura?', 'Exploración con permiso', 'pH, piel, tono', 'Tratar la causa', 'Fisioterapia y terapia', 'Ginecología']
    },
    {
      nombre: 'Antidepresivos y vida sexual', color: '#3d5a73',
      definicion: 'Cambio en deseo, orgasmo, erección o lubricación que empieza con el antidepresivo o al subirlo.',
      fisiopatologia: 'Más serotonina frena la dopamina y el óxido nítrico. Por eso los más serotoninérgicos afectan más.',
      epidemiologia: 'De <strong>50 a 70 %</strong> con ISRS cuando se pregunta. Solo 15 a 20 % lo dice por iniciativa propia.',
      factores_riesgo: ['ISRS y venlafaxina', 'Clomipramina', 'Dosis alta', 'Problema sexual previo', 'Otros fármacos con el mismo efecto'],
      clinica: 'Lo más común: menos deseo y orgasmo tardío. Preguntar <strong>antes</strong> de iniciar, para tener con qué comparar, y otra vez en semanas.',
      criterios_dx: 'Coincide en el tiempo con el fármaco y no lo explica mejor la depresión, que también quita el deseo.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Depresión activa, diabetes, testosterona baja, alcohol, conflicto de pareja.',
      tx_medico: 'Preguntar cuánto le importa y decidir juntos. Esperar no suele servir: 80 % sigue igual a los 6 meses.',
      tx_farmacologico: '<strong>1. Bajar la dosis</strong>, si el ánimo está estable. <strong>2. Cambiar</strong> a bupropión, mirtazapina o agomelatina; o a desvenlafaxina 50 mg o vortioxetina menos de 15 mg. <strong>3. Añadir</strong> bupropión. <strong>Erección</strong>: un inhibidor de la fosfodiesterasa 5 ayuda a 69 %, pero no al deseo ni al orgasmo.',
      criterios_uci: 'Ideas de suicidio tras suspender el antidepresivo por su cuenta.',
      criterios_tips: 'Cambiar un ISRS por otro casi no ayuda. Suspender 48 a 72 horas antes del sexo solo sirve para el orgasmo, no con fluoxetina, y puede causar síntomas por retiro o enseñar a dejarlo.',
      criterios_trasplante: 'Revisar ánimo y vida sexual a las pocas semanas de cada cambio.',
      pronostico: 'Bajar la dosis a la mitad ayudó a 3 de cada 4. Si no se atiende, muchos dejan el tratamiento.',
      algoritmo: ['Preguntar antes de iniciar', 'Preguntar a las semanas', '¿Ánimo estable?', 'Bajar la dosis', 'Cambiar', 'Añadir', 'Vigilar recaída']
    },
    {
      nombre: 'Antipsicóticos y vida sexual', color: '#4a5f7a',
      definicion: 'Bajo deseo, disfunción eréctil, falta de orgasmo o cambios de la regla por un antipsicótico.',
      fisiopatologia: 'Al bloquear la dopamina sube la prolactina, y esta baja la testosterona y el estrógeno. El bloqueo alfa explica problemas de eyaculación y, rara vez, priapismo.',
      epidemiologia: 'De 40 a 60 % cuando se pregunta.',
      factores_riesgo: ['Risperidona, paliperidona, amisulprida', 'Antipsicóticos clásicos', 'Dosis altas', 'Varios psicofármacos juntos'],
      clinica: 'Preguntar también por reglas ausentes, salida de leche y crecimiento de mamas. A muchos les da pena y prefieren dejar de tomarlo.',
      criterios_dx: 'Coincide con el inicio o el aumento del fármaco. Los síntomas negativos y la depresión también quitan el deseo.',
      laboratorio: 'Prolactina, comparada con la de antes del fármaco. Además, HbA1c y lípidos, que se vigilan de todos modos.',
      dx_diferencial: 'Síntomas negativos, depresión, diabetes, tumor de hipófisis si la prolactina es muy alta.',
      tx_medico: 'Elegir bien desde el inicio si la vida sexual le importa. No esperar que ceda solo.',
      tx_farmacologico: 'Con psiquiatría: <strong>cambiar a aripiprazol</strong> o añadirlo. Otras opciones: quetiapina menos de 400 mg, olanzapina menos de 15 mg o ziprasidona. Disfunción eréctil: inhibidor de la fosfodiesterasa 5.',
      criterios_uci: 'Erección de más de 4 horas. Regreso de voces o delirios tras bajar la dosis.',
      criterios_tips: '<strong>En la esquizofrenia no se hacen pausas de fin de semana.</strong> Bajar la dosis puede ayudar, pero con riesgo de recaída.',
      criterios_trasplante: 'Vigilar síntomas psicóticos, prolactina y peso tras cada cambio.',
      pronostico: 'Casi siempre es reversible. Es una causa frecuente y callada de abandono.',
      algoritmo: ['Preguntar sin pena', 'Prolactina', '¿Psicosis estable?', 'Llamar a psiquiatría', 'Cambiar o añadir aripiprazol', 'Tratar la erección', 'Vigilar recaída']
    },
    {
      nombre: 'Priapismo: erección que no cede', color: '#8c2e3a',
      figura: 'priapismo-tiempo',
      definicion: 'Erección de <strong>más de 4 horas</strong> sin estímulo sexual o que sigue después de él. Es una urgencia.',
      fisiopatologia: 'En 95 % es <strong>isquémico</strong>: la sangre entra y no sale. Falta oxígeno, el tejido se vuelve ácido y se cicatriza.',
      factores_riesgo: ['Inyección en el pene para la erección', 'Antipsicóticos', 'Anemia de células falciformes', 'Cáncer que invade el pene', 'Drogas'],
      clinica: '<strong>Isquémico</strong>: rígido y muy doloroso. <strong>No isquémico</strong>: tras un golpe, poco dolor, semirrígido; no es urgente. <strong>Intermitente</strong>: se repite y cede solo.',
      criterios_dx: 'Hora de inicio exacta, fármacos y drogas. La <strong>gasometría de la sangre del pene</strong> distingue: en el isquémico hay poco oxígeno, mucho dióxido de carbono y acidosis.',
      laboratorio: 'Gasometría del cuerpo cavernoso y biometría. Según el caso, estudio de células falciformes y Doppler.',
      dx_diferencial: 'Trauma perineal, prótesis de pene, infiltración por cáncer.',
      tx_medico: 'Llamar a urología <strong>al llegar</strong>. Analgesia. No perder horas con hielo o ejercicio.',
      tx_farmacologico: '<strong>Aspirar y lavar</strong> con solución salina, y <strong>fenilefrina en el cuerpo cavernoso</strong>: diluida a 100 a 500 microgramos por mL, 1 mL cada 3 a 5 minutos, hasta una hora. Con vigilancia de presión y pulso. Si falla: cirugía de derivación.',
      criterios_uci: 'Toda erección dolorosa de más de 4 horas es urgente, aunque la persona haya tardado en venir por pena.',
      criterios_tips: 'Dilo al recetar un fármaco o una inyección para la erección: «si dura más de 4 horas, venga de inmediato». En células falciformes, tratar también la crisis, sin retrasar la aspiración.',
      criterios_trasplante: 'Buscar la causa y cambiar el fármaco culpable. Preguntar por la erección en las semanas siguientes.',
      pronostico: 'El tiempo decide: con 24 a 48 horas, más de la mitad queda con disfunción eréctil permanente. Con más de 48, casi todos.',
      algoritmo: ['¿Más de 4 horas?', '¿Duele y está rígido?', 'Urología ya', 'Gasometría cavernosa', 'Aspirar y lavar', 'Fenilefrina con monitor', 'Cirugía si falla']
    },
    {
      nombre: 'Conducta sexual compulsiva', color: '#6a5a86',
      definicion: 'No poder controlar impulsos sexuales repetidos, por <strong>6 meses o más</strong>, con daño claro en la vida. La CIE-11 la llama trastorno del control de impulsos, <strong>no adicción</strong>. El DSM-5 no la incluye.',
      epidemiologia: 'Muchas personas con conducta sexual muy frecuente no tienen ningún problema: son de 3 a 6 veces más que quienes sí.',
      factores_riesgo: ['Ansiedad: 46 a 96 %', 'Trastorno del ánimo: 39 a 81 %', 'Uso de sustancias: 46 a 71 %', 'TDAH: cerca de 19 %', 'Fármacos dopaminérgicos'],
      clinica: 'El sexo ocupa el centro de su vida, descuida salud y deberes, ha intentado parar y no puede, y sigue aunque ya no lo disfrute.',
      criterios_dx: 'Lo define la <strong>pérdida de control con daño</strong>, no la cantidad. <strong>El malestar que nace solo de culpa moral o religiosa no basta.</strong> Antes hay que descartar manía, demencia, sustancias y fármacos.',
      laboratorio: 'No aplica.',
      dx_diferencial: '<strong>Manía</strong>, daño del lóbulo frontal como en algunas demencias, anfetaminas durante el sexo, agonistas de dopamina (Parkinson, prolactinoma), deseo alto sin daño.',
      tx_medico: 'Terapia cognitivo-conductual es la base. La meta es una vida sexual satisfactoria y con control, <strong>no la abstinencia</strong>. Tratar ansiedad, ánimo y consumo.',
      tx_farmacologico: 'Fuera de indicación y con psiquiatría: un <strong>ISRS</strong> (por ejemplo, escitalopram) o <strong>naltrexona</strong>. Si no basta, los dos. Las pruebas son pocas.',
      criterios_uci: 'Ideas de suicidio, manía o riesgo de dañar a otra persona.',
      criterios_tips: 'Si empezó tras pramipexol, cabergolina u otro dopaminérgico, el tratamiento es ajustar ese fármaco. La orientación sexual no es un síntoma y no se trata.',
      criterios_trasplante: 'Preguntar por infecciones de transmisión sexual y ofrecer prevención. Psiquiatría o psicología.',
      pronostico: 'Mejora más cuando se trata también lo que la acompaña.',
      algoritmo: ['¿Perdió el control?', '¿Hay daño real?', '¿O es culpa moral?', 'Manía, fármacos, drogas', 'Suicidio e infecciones', 'Terapia', 'ISRS o naltrexona']
    },
    {
      nombre: 'Trastornos parafílicos', color: '#4a4a5e',
      definicion: 'Excitación <strong>intensa, sostenida y atípica</strong> hacia personas que <strong>no pueden o no quieren consentir</strong>, cuando la persona actuó o sufre mucho por ello.',
      clinica: 'Casi nunca se menciona de entrada. Puede llegar como ansiedad, depresión o ideas de suicidio. La vergüenza retrasa la ayuda.',
      criterios_dx: 'La propuesta de la CIE-11 nombra: exhibicionista, voyeurista, pedofílico, sádico sexual coercitivo y frotteurista. <strong>Entre adultos que consienten</strong>, solo es trastorno si hay malestar propio (no por rechazo de otros) o riesgo de lesión grave o muerte, como al restringir la respiración.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Un delito sexual por sí solo <strong>no prueba</strong> un trastorno: puede haber manía, demencia, intoxicación u oportunidad. Un cambio de conducta sexual después de los 50 años obliga a pensar en demencia frontotemporal.',
      tx_medico: 'Escuchar sin aprobar la conducta ni humillar. Enviar a psiquiatría con experiencia; el tratamiento es psicoterapia y manejo del riesgo.',
      tx_farmacologico: 'Solo especialistas. Los fármacos que bajan la testosterona reducen la conducta en el trastorno pedofílico, con pocas pruebas. Causan pérdida de hueso, aumento de peso y riesgo cardiovascular.',
      criterios_uci: 'Un menor en riesgo, plan de actuar o ideas de suicidio: hoy.',
      criterios_tips: 'Tener una fantasía no es un trastorno. Fetichismo, travestismo y prácticas sadomasoquistas consentidas salieron de la lista de enfermedades. La orientación sexual nunca es un diagnóstico.',
      criterios_trasplante: 'Tú vigilas el hueso, el peso, la presión y la glucosa de quien toma estos fármacos.',
      pronostico: 'Pedir ayuda a tiempo protege a posibles víctimas y a la propia persona.',
      algoritmo: ['¿Hay alguien en riesgo?', '¿La otra persona consiente?', '¿Actuó o sufre por ello?', 'Manía, demencia, sustancias', 'Ideas de suicidio', 'Psiquiatría especializada']
    },
    {
      nombre: 'Violencia sexual: atender y proteger', color: '#8c2e3a',
      definicion: 'La violación es una <strong>urgencia médica</strong>, y así la define la norma mexicana. En México, proteger a un menor es obligación de cualquier persona, no solo del médico. En otro país, revisa la ley local y a quién se avisa.',
      factores_riesgo: ['Menor de edad', 'Discapacidad', 'Violencia de pareja', 'Dependencia económica', 'Consumo de sustancias', 'Personas mayores dependientes'],
      clinica: '<strong>Pistas</strong>: relato que no concuerda, acompañante que no la deja sola, lesiones repetidas, infección de transmisión sexual o embarazo en una niña, miedo a la exploración.',
      criterios_dx: '<strong>Creer, escuchar y anotar con sus palabras.</strong> No interrogar ni pedir pruebas. En un menor basta la sospecha: quien conozca el caso debe <strong>avisar de inmediato a las autoridades</strong>.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'El himen no sirve para probar ni descartar una agresión.',
      tx_medico: 'Lugar privado, atender lesiones, no dejarla sola y preguntar si es seguro volver a casa. Explicarle su derecho a denunciar y los servicios de apoyo.',
      tx_farmacologico: '<strong>Anticoncepción de emergencia de inmediato y hasta 120 horas</strong> después, y prevención de VIH según el riesgo. Cuanto antes, mejor.',
      criterios_uci: 'Todo caso reciente se atiende hoy: lesiones, riesgo de suicidio, agresor en casa.',
      criterios_tips: 'En México, el establecimiento avisa al Ministerio Público con el formato de la norma; esa tarea es de su responsable, no solo tuya. <strong>La atención no espera a la denuncia.</strong>',
      criterios_trasplante: 'Prueba de embarazo, VIH, sífilis y hepatitis al inicio, y repetirlas según tu protocolo. Cita en días y apoyo psicológico. Trabajo social desde el primer contacto.',
      pronostico: 'Una primera respuesta que cree y no juzga cambia la recuperación.',
      algoritmo: ['Lugar seguro y privado', 'Lesiones', 'Anticoncepción hasta 120 h', 'Prevención de VIH e infecciones', '¿Es menor? Avisar ya', 'Aviso legal (en México, Ministerio Público)', 'Apoyo y cita']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el hospital también se pregunta. Tres momentos no se pueden pasar: antes de un nitrato, antes de cirugía de pelvis y al alta de un infarto.',
    parametros: [
      '¿Usa fármacos para la erección? Cuál y a qué hora fue la última toma',
      '¿Usa nitratos, aunque sea a veces?',
      'Psicofármacos: ¿cambió algo en su vida sexual?',
      'HbA1c y lípidos en toda disfunción eréctil',
      'Testosterona: nunca durante la enfermedad aguda',
      'Hematocrito y PSA en quien recibe testosterona',
      'Erección dolorosa de más de 4 horas',
      '¿Se siente seguro en casa?'
    ],
    criterios_uci_general: 'Hipotensión por nitrato con inhibidor de la fosfodiesterasa 5, priapismo, violencia sexual reciente, menor en riesgo, ideas de suicidio.',
    criterios_tips_general: 'Urología: priapismo, trauma, deformidad, fracaso del tratamiento. Ginecología: dolor. Psiquiatría: conducta compulsiva, parafilias, ajuste de psicofármacos. Cardiología: riesgo intermedio o alto.',
    criterios_trasplante_general: 'Al alta tras un infarto: decir cuándo puede volver a tener relaciones y qué fármacos no debe juntar. Si nadie lo dice, muchos dejan el sexo o el medicamento.',
    prevencion: '<strong>Preguntar antes de iniciar</strong> un antidepresivo o antipsicótico. <strong>Hablar de fertilidad</strong> antes de testosterona, quimioterapia o cirugía de pelvis. <strong>Ejercicio, no fumar y controlar la glucosa</strong> protegen la erección y el corazón. <strong>No recomendar suplementos</strong> de contenido desconocido.'
  }
};

export const compCites = {
  'Abrir la conversación': { epidemiologia: [17], clinica: [14], criterios_dx: [8, 12, 16], tx_medico: [13] },
  'Qué explorar y qué pedir': { factores_riesgo: [1, 8, 12], criterios_dx: [16], laboratorio: [1, 2, 10], dx_diferencial: [16, 19], tx_medico: [1], criterios_trasplante: [1, 2] },
  'Disfunción eréctil: buscar la causa': { definicion: [1], fisiopatologia: [3], epidemiologia: [1, 2], factores_riesgo: [1, 3], clinica: [1], criterios_dx: [1, 2, 6], laboratorio: [1, 2, 5], tx_medico: [1, 3], tx_farmacologico: [1], criterios_tips: [1], pronostico: [2] },
  'Disfunción eréctil: tratar bien': { criterios_dx: [1, 2], laboratorio: [1], dx_diferencial: [2], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1, 2], pronostico: [1, 2, 5] },
  'Erección y corazón: nitratos': { fisiopatologia: [3], epidemiologia: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [3], tx_farmacologico: [3, 4], criterios_tips: [1], pronostico: [2] },
  'Testosterona baja en el hombre': { definicion: [5], fisiopatologia: [5], factores_riesgo: [5], clinica: [5], criterios_dx: [5], laboratorio: [5], tx_farmacologico: [5], criterios_tips: [5], criterios_trasplante: [5], pronostico: [5] },
  'Eyaculación precoz': { definicion: [6], fisiopatologia: [6], epidemiologia: [17], factores_riesgo: [6], clinica: [6], criterios_dx: [6, 7], laboratorio: [6], dx_diferencial: [6], tx_medico: [6, 7], tx_farmacologico: [6, 7], criterios_tips: [6], criterios_trasplante: [6, 7], pronostico: [6, 7] },
  'Eyaculación retardada o ausente': { definicion: [8], epidemiologia: [8], factores_riesgo: [8], clinica: [8], criterios_dx: [8], laboratorio: [8], dx_diferencial: [8], tx_medico: [8], tx_farmacologico: [8, 14], criterios_tips: [8], criterios_trasplante: [8], pronostico: [8] },
  'Deseo, excitación y orgasmo en la mujer': { fisiopatologia: [10], epidemiologia: [10], factores_riesgo: [10, 13], criterios_dx: [10, 11], laboratorio: [10], tx_medico: [10, 13], tx_farmacologico: [10, 11, 13], criterios_tips: [10, 11], criterios_trasplante: [10, 11], pronostico: [11] },
  'Dolor con la penetración': { definicion: [12], fisiopatologia: [12], epidemiologia: [12], factores_riesgo: [12, 13], clinica: [12], criterios_dx: [12], laboratorio: [12], dx_diferencial: [12], tx_medico: [12, 13], tx_farmacologico: [12, 13], criterios_trasplante: [12], pronostico: [12] },
  'Antidepresivos y vida sexual': { epidemiologia: [14], factores_riesgo: [14], clinica: [14], criterios_dx: [14], tx_medico: [14], tx_farmacologico: [14], criterios_tips: [14], pronostico: [14] },
  'Antipsicóticos y vida sexual': { fisiopatologia: [15], epidemiologia: [15], factores_riesgo: [15], clinica: [15], criterios_dx: [15], laboratorio: [24], tx_medico: [15], tx_farmacologico: [15], criterios_tips: [15], pronostico: [15] },
  'Priapismo: erección que no cede': { definicion: [9], fisiopatologia: [9], factores_riesgo: [1, 15], clinica: [9], criterios_dx: [9], laboratorio: [9], tx_farmacologico: [9], pronostico: [9] },
  'Conducta sexual compulsiva': { definicion: [18], epidemiologia: [18], factores_riesgo: [18, 20], clinica: [18], criterios_dx: [18], dx_diferencial: [18, 20], tx_medico: [18], tx_farmacologico: [18, 20], criterios_uci: [18], criterios_tips: [20], criterios_trasplante: [18] },
  'Trastornos parafílicos': { definicion: [19], criterios_dx: [19], dx_diferencial: [19], tx_farmacologico: [20], criterios_tips: [19], criterios_trasplante: [20] },
  'Violencia sexual: atender y proteger': { definicion: [21, 22], criterios_dx: [21, 22], dx_diferencial: [23], tx_medico: [22], tx_farmacologico: [22], criterios_tips: [22] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Erección normal al despertar, pero no con su pareja', p: 'Causa psicológica probable', desc: 'La arteria y el nervio funcionan. De todos modos, pedir glucosa y lípidos.' },
  { s: 'Hombre de 48 años, disfunción eréctil gradual, fuma', p: 'Enfermedad arterial', desc: 'El corazón puede avisar 2 a 5 años después. Actuar hoy.' },
  { s: 'Hipotensión tras nitroglicerina en urgencias', p: 'Tomó un inhibidor de la fosfodiesterasa 5', desc: 'Preguntar antes de dar el nitrato: cuál y a qué hora.' },
  { s: 'Testículos muy pequeños y poco vello', p: 'Hipogonadismo', desc: 'Testosterona de la mañana, dos veces, y después LH y FSH.' },
  { s: 'Orgasmo sin salida de semen', p: 'Eyaculación retrógrada', desc: 'Diabetes, cirugía de próstata o bloqueadores alfa.' },
  { s: 'Salida de leche y sin regla con risperidona', p: 'Prolactina alta', desc: 'Llamar a psiquiatría para cambiar o añadir aripiprazol.' },
  { s: 'Juego y sexo sin freno tras iniciar pramipexol', p: 'Efecto dopaminérgico', desc: 'Ajustar el fármaco; no es un problema de carácter.' },
  { s: 'Erección dolorosa desde hace 6 horas', p: 'Priapismo isquémico', desc: 'Urología ya. Cada hora cuesta función.' }
];

export const escalaRefs = {
  'Disfunción eréctil: ¿de dónde viene? (calculadora disponible)': [1],
  '¿Ya se puede dar un nitrato? (calculadora disponible)': [4],
  'Testosterona: ¿es baja de verdad? (calculadora disponible)': [5],
  'Efecto sexual de un psicofármaco (calculadora disponible)': [14, 15]
};
export const escalaCalc = {
  'Disfunción eréctil: ¿de dónde viene? (calculadora disponible)': 'ereccionOrigen',
  '¿Ya se puede dar un nitrato? (calculadora disponible)': 'nitratoEspera',
  'Testosterona: ¿es baja de verdad? (calculadora disponible)': 'testosteronaLectura',
  'Efecto sexual de un psicofármaco (calculadora disponible)': 'farmacoSexual'
};

export const compGroups = [
  { title: 'Preguntar bien', items: ['Abrir la conversación', 'Qué explorar y qué pedir'] },
  { title: 'Problemas frecuentes', items: ['Disfunción eréctil: buscar la causa', 'Disfunción eréctil: tratar bien', 'Eyaculación precoz', 'Eyaculación retardada o ausente', 'Deseo, excitación y orgasmo en la mujer', 'Dolor con la penetración'] },
  { title: 'Lo que ve el internista', items: ['Erección y corazón: nitratos', 'Testosterona baja en el hombre', 'Antidepresivos y vida sexual', 'Antipsicóticos y vida sexual', 'Priapismo: erección que no cede'] },
  { title: 'Psiquiatría y protección', items: ['Conducta sexual compulsiva', 'Trastornos parafílicos', 'Violencia sexual: atender y proteger'] }
];

export const complicacionesIntro = 'Dieciséis fichas en cuatro grupos: preguntar, problemas frecuentes, lo que ve el internista y psiquiatría. Si solo hay tiempo para una, «Erección y corazón: nitratos».';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Se diagnostica conversando. Los estudios son pocos y buscan lo que un internista sí puede cambiar: azúcar, arterias, hormonas y fármacos.';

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
  root: { title: 'Problema sexual', color: '#7a4a63', target: 'definicion' },
  branches: [
    { title: '¿Le causa malestar?', sub: 'Meses, casi siempre', color: '#5d5678', target: 'definicion', leaves: [
      { title: 'No', sub: 'Informar y tranquilizar', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Sí', sub: '¿Qué fase falla?', color: '#5d5678', target: 'clasificacion' }
    ] },
    { title: '¿Hay causa del cuerpo?', sub: 'O un fármaco', color: '#3d5a73', target: 'diagnostico', leaves: [
      { title: 'Arteria y azúcar', sub: 'HbA1c y lípidos', color: '#3d5a73', target: 'diagnostico' },
      { title: 'Fármaco', sub: 'Dosis o cambio', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: '¿Es urgente?', sub: 'Preguntar siempre', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Más de 4 horas', sub: 'Priapismo', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Violencia o menor', sub: 'Atender y avisar', color: '#b5654f', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1], laboratorio: [1, 2, 5, 6, 10, 12], no_invasivos: [1, 2, 12], imagen: [1, 2, 12] };
export const clasificacionCite = [16];
export const seguimientoCite = [1, 5, 9];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Cuatro figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab';
const flecha = (x1, y1, x2, y2, c = 'var(--ink-dim)', w = 1.8) => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(0.5)} L${x2} ${y2} L${p(-0.5)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
};
const caja = (x, y, w, h, t, s, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <text x="${x + w / 2}" y="${y + (s ? h / 2 - 4 : h / 2 + 5)}" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  ${s ? `<text x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${s}</text>` : ''}`;
const fila = (i, dato, izq, der) => {
  const y = 50 + i * 40;
  return `
  ${i % 2 ? '' : `<rect x="4" y="${y}" width="472" height="40" fill="var(--line)" opacity="0.35"/>`}
  <text x="12" y="${y + 25}" font-size="13" font-weight="700" fill="var(--ink)">${dato}</text>
  <text x="238" y="${y + 25}" text-anchor="middle" font-size="13" fill="var(--ink)">${izq}</text>
  <text x="398" y="${y + 25}" text-anchor="middle" font-size="13" fill="var(--ink)">${der}</text>`;
};
// 6.7 px por hora: 48 h llegan a x = 451.
const barra = (i, nombre, horas, color) => {
  const y = 34 + i * 54, w = horas * 6.7;
  return `
  <text x="130" y="${y + 24}" text-anchor="end" font-size="14" font-weight="700" fill="var(--ink)">${nombre}</text>
  <rect x="140" y="${y}" width="${w}" height="38" rx="6" fill="${color}" opacity="0.34" stroke="${color}" stroke-width="2"/>
  <text x="${140 + w / 2}" y="${y + 25}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${horas} h</text>`;
};

export const figuras = {
  'nitrato-espera': {
    titulo: 'Cuánto esperar antes de dar un nitrato',
    fuente: 'Guía ACC/AHA de síndromes coronarios agudos, 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="ne-title ne-desc">
      <title id="ne-title">Horas de espera antes de un nitrato según el fármaco para la erección</title>
      <desc id="ne-desc">Avanafilo 12 horas. Sildenafilo 24 horas. Vardenafilo 24 horas. Tadalafilo 48 horas.</desc>
      <text x="140" y="20" font-size="13" fill="var(--ink-dim)">Última toma</text>
      <line x1="140" y1="26" x2="140" y2="252" stroke="var(--ink-dim)" stroke-width="1.8"/>
      ${barra(0, 'Avanafilo', 12, VERDE)}
      ${barra(1, 'Sildenafilo', 24, AMBAR)}
      ${barra(2, 'Vardenafilo', 24, AMBAR)}
      ${barra(3, 'Tadalafilo', 48, ROJO)}
      <text x="240" y="278" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Dentro de la barra: no dar nitrato</text>
    </svg>`
  },
  'origen-ereccion': {
    titulo: '¿Psicológica u orgánica?',
    fuente: 'Guía canadiense de disfunción eréctil, 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="oe-title oe-desc">
      <title id="oe-title">Datos que separan la disfunción eréctil psicológica de la orgánica</title>
      <desc id="oe-desc">Psicológica: erección matutina presente, a solas presente, cambia mucho según la situación, estrés reciente y ansiedad marcados. Orgánica: erección matutina y a solas disminuidas, casi no cambia, poco estrés y poca ansiedad. A las dos se les piden glucosa y lípidos.</desc>
      <rect x="158" y="6" width="160" height="38" rx="8" fill="${AZUL}" opacity="0.3" stroke="${AZUL}" stroke-width="2"/>
      <text x="238" y="30" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Psicológica</text>
      <rect x="324" y="6" width="150" height="38" rx="8" fill="${ROJO}" opacity="0.3" stroke="${ROJO}" stroke-width="2"/>
      <text x="398" y="30" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Orgánica</text>
      ${fila(0, 'Al despertar', 'se conserva', 'disminuye')}
      ${fila(1, 'A solas', 'se conserva', 'disminuye')}
      ${fila(2, 'Según situación', 'cambia mucho', 'casi igual')}
      ${fila(3, 'Estrés reciente', 'marcado', 'poco')}
      ${fila(4, 'Ansiedad', 'marcada', 'poca')}
      <text x="240" y="282" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">En las dos: glucosa, lípidos y corazón</text>
    </svg>`
  },
  'circulo-dolor': {
    titulo: 'El círculo del dolor y dónde cortarlo',
    fuente: 'Dias-Amaral y Marques-Pinto, 2018 (dibujo propio).',
    html: `<svg viewBox="0 0 480 330" role="img" aria-labelledby="cd-title cd-desc">
      <title id="cd-title">Círculo de dolor, miedo, tensión muscular y resequedad</title>
      <desc id="cd-desc">El dolor lleva al miedo, el miedo a tensión del piso pélvico, la tensión a menos lubricación y esta a más dolor. Se corta tratando la causa, con terapia, con fisioterapia y con lubricante o estrógeno vaginal.</desc>
      ${caja(150, 8, 180, 58, 'Dolor', 'tratar la causa', ROJO)}
      ${caja(312, 132, 162, 58, 'Miedo', 'terapia', AMBAR)}
      ${caja(130, 252, 220, 58, 'Músculo apretado', 'fisioterapia, dilatadores', AZUL)}
      ${caja(6, 132, 162, 58, 'Resequedad', 'lubricante, estrógeno', VERDE)}
      ${flecha(334, 50, 392, 126)}
      ${flecha(392, 194, 348, 248)}
      ${flecha(132, 248, 88, 194)}
      ${flecha(88, 128, 146, 50)}
      <text x="240" y="152" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Cortar en</text>
      <text x="240" y="172" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">cualquier punto</text>
    </svg>`
  },
  'priapismo-tiempo': {
    titulo: 'Priapismo: el tiempo decide',
    fuente: 'Kalkanli y colaboradores, 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 250" role="img" aria-labelledby="pt-title pt-desc">
      <title id="pt-title">Horas de priapismo isquémico y daño</title>
      <desc id="pt-desc">Desde las 4 horas es urgencia: aspirar y fenilefrina. De 24 a 48 horas, más de la mitad queda con disfunción eréctil permanente. Con más de 48 horas, casi todos.</desc>
      <rect x="10" y="60" width="150" height="70" rx="8" fill="${AMBAR}" opacity="0.32" stroke="${AMBAR}" stroke-width="2"/>
      <rect x="165" y="60" width="150" height="70" rx="8" fill="${ROJO}" opacity="0.3" stroke="${ROJO}" stroke-width="2"/>
      <rect x="320" y="60" width="150" height="70" rx="8" fill="${ROJO}" opacity="0.55" stroke="${ROJO}" stroke-width="2"/>
      <text x="85" y="46" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Desde 4 h</text>
      <text x="240" y="46" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">24 a 48 h</text>
      <text x="395" y="46" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Más de 48 h</text>
      <text x="85" y="91" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Urgencia</text>
      <text x="85" y="113" text-anchor="middle" font-size="13" fill="var(--ink)">aún se salva</text>
      <text x="240" y="91" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Más de la mitad</text>
      <text x="240" y="113" text-anchor="middle" font-size="13" fill="var(--ink)">daño permanente</text>
      <text x="395" y="91" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Casi todos</text>
      <text x="395" y="113" text-anchor="middle" font-size="13" fill="var(--ink)">daño permanente</text>
      <text x="240" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Rígido y doloroso: urología al llegar</text>
      <text x="240" y="194" text-anchor="middle" font-size="13.5" fill="var(--ink)">Gasometría, aspirar, lavar y fenilefrina</text>
      <text x="240" y="220" text-anchor="middle" font-size="13.5" fill="var(--ink)">Preguntar siempre la hora de inicio</text>
    </svg>`
  }
};
