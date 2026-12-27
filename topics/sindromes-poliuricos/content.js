// topics/sindromes-poliuricos/content.js - Poliuria, deficiencia y resistencia a la vasopresina (antes diabetes insípida), polidipsia primaria e hipernatremia.
// Fuentes (los números son los de bibliografia[]):
//   [1] Newell-Price 2025, abordaje de la poliuria hipotónica.   [2] Tomkins 2022, deficiencia en adultos.   [3] Society for Endocrinology 2018, hospitalizados.
//   [4] Refardt 2024.   [5] Christ-Crain 2025.   [6] Ensayo de 2018 y [7] ensayo de 2023: copeptina (solo resumen).
//   [8] Yun 2023, hipernatremia.   [9] Feigin 2023, ritmo de corrección.   [10] Flynn 2024.   [11] Davis 2018 y [12] Gitlin 2023, litio.
//   [13] Almalki 2021, posoperatorio.   [14] Ahmadi 2020, polidipsia.   [15] Ensayo de dulaglutida 2021 (solo resumen).
//   [16] Christ-Crain 2021, enfermedad aguda.   [17] Arshad 2025, dosis omitidas en el hospital.   [18] Dalan 2019, deficiencia sin sed.
// Decisiones aprobadas por Walter el 26/12/2026:
//   - NOMBRE: «deficiencia» y «resistencia a la vasopresina», con el nombre antiguo al lado.
//   - PRUEBA: la restricción hídrica va primero porque la copeptina puede no estar disponible; se dice que acierta en 70 a 77 %.
//   - SODIO ALTO crónico: no más de 10 mmol/L en 24 horas, de [3], aclarando que el respaldo en adultos es débil ([8] y [9]).
//   - SODIO BAJO por desmopresina: no suspenderla de golpe en el uso crónico [5]; en la segunda fase posoperatoria sí se detiene [2, 13].
// No accesibles y por eso no citados: consenso de resistencia congénita (10.1038/s41581-024-00897-z) y la puntuación diagnóstica de 2025 (10.1016/S2213-8587(25)00053-1).
// Sin cita, por criterio clínico: la mayoría de «Cuándo es urgente» y de los diagnósticos diferenciales, evitar la restricción hídrica en el embarazo
//   y buscar ahí preeclampsia e hígado graso agudo, y la tarjeta de alerta para el paciente.

export const meta = {
  id: 'sindromes-poliuricos',
  titulo: 'Síndromes poliúricos (diabetes insípida)',
  accent: '#3d6a7a'
};

export const definicionText = `<p style="margin:0 0 14px;">Poliuria es orinar de más: <strong>3 litros o más al día</strong>, o más de 40 mL por kg. Ir muchas veces al baño con poca orina es otra cosa. Cuando la orina sale <strong>diluida</strong>, el riñón está dejando ir agua, y hay tres explicaciones: falta la vasopresina, el riñón no la obedece o la persona bebe más de lo que necesita.</p>
<p style="margin:0 0 14px;">Desde 2022 la «diabetes insípida» cambió de nombre: la central se llama <strong>deficiencia de vasopresina</strong> y la nefrogénica, <strong>resistencia a la vasopresina</strong>. No es un capricho. Al oír «diabetes», hubo personal que les midió la glucosa y les omitió la desmopresina, con muertes.</p>
<p style="margin:0;">Con sed y agua a la mano, el paciente se defiende solo. El peligro empieza <strong>cuando no puede beber</strong>: ayuno, sedación, vómito o confusión.</p>`;
export const definicionCite = [1, 4, 5];

export const bibliografia = [
  'Newell-Price J, Drummond JB, Gurnell M, Levy M, McCormack A, Cooper D, et al. Approach to the Patient With Suspected Hypotonic Polyuria. J Clin Endocrinol Metab. 2025;110(2):e506-e514. doi:10.1210/clinem/dgae565',
  'Tomkins M, Lawless S, Martin-Grace J, Sherlock M, Thompson CJ. Diagnosis and Management of Central Diabetes Insipidus in Adults. J Clin Endocrinol Metab. 2022;107(10):2701-2715. doi:10.1210/clinem/dgac381',
  'Baldeweg SE, Ball S, Brooke A, Gleeson HK, Levy MJ, Prentice M, et al. Society for Endocrinology clinical guidance: inpatient management of cranial diabetes insipidus. Endocr Connect. 2018;7(7):G8-G11. doi:10.1530/EC-18-0154',
  'Refardt J, Atila C, Christ-Crain M. New insights on diagnosis and treatment of AVP deficiency. Rev Endocr Metab Disord. 2024;25(3):639-649. doi:10.1007/s11154-023-09862-w',
  'Christ-Crain M. Arginine Vasopressin (AVP) Deficiency: Diagnosis and Treatment - An Update. Indian J Endocrinol Metab. 2025;29(6):603-609. doi:10.4103/ijem.ijem_995_25',
  'Fenske W, Refardt J, Chifu I, Schnyder I, Winzeler B, Drummond J, et al. A Copeptin-Based Approach in the Diagnosis of Diabetes Insipidus. N Engl J Med. 2018;379(5):428-439. doi:10.1056/NEJMoa1803760',
  'Refardt J, Atila C, Chifu I, Ferrante E, Erlic Z, Drummond JB, et al. Arginine or Hypertonic Saline-Stimulated Copeptin to Diagnose AVP Deficiency. N Engl J Med. 2023;389(20):1877-1887. doi:10.1056/NEJMoa2306263',
  'Yun G, Baek SH, Kim S. Evaluation and management of hypernatremia in adults: clinical perspectives. Korean J Intern Med. 2023;38(3):290-302. doi:10.3904/kjim.2022.346',
  'Feigin E, Feigin L, Ingbir M, Ben-Bassat OK, Shepshelovich D. Rate of Correction and All-Cause Mortality in Patients With Severe Hypernatremia. JAMA Netw Open. 2023;6(9):e2335415. doi:10.1001/jamanetworkopen.2023.35415',
  'Flynn K, Hatfield J, Brown K, Vietor N, Hoang T. Central and nephrogenic diabetes insipidus: updates on diagnosis and management. Front Endocrinol (Lausanne). 2024;15:1479764. doi:10.3389/fendo.2024.1479764',
  'Davis J, Desmond M, Berk M. Lithium and nephrotoxicity: a literature review of approaches to clinical management and risk stratification. BMC Nephrol. 2018;19(1):305. doi:10.1186/s12882-018-1101-4',
  'Gitlin M, Bauer M. Key questions on the long term renal effects of lithium: a review of pertinent data. Int J Bipolar Disord. 2023;11(1):35. doi:10.1186/s40345-023-00316-5',
  'Almalki MH, Ahmad MM, Brema I, Almehthel M, AlDahmani KM, Mahzari M, et al. Management of Diabetes Insipidus following Surgery for Pituitary and Suprasellar Tumours. Sultan Qaboos Univ Med J. 2021;21(3):354-364. doi:10.18295/squmj.4.2021.010',
  'Ahmadi L, Goldman MB. Primary polydipsia: Update. Best Pract Res Clin Endocrinol Metab. 2020;34(5):101469. doi:10.1016/j.beem.2020.101469',
  'Winzeler B, Sailer CO, Coynel D, Zanchi D, Vogt DR, Urwyler SA, et al. A randomized controlled trial of the GLP-1 receptor agonist dulaglutide in primary polydipsia. J Clin Invest. 2021;131(20):e151800. doi:10.1172/JCI151800',
  'Christ-Crain M, Hoorn EJ, Sherlock M, Thompson CJ, Wass J. Endocrinology in the time of COVID-19-2021 updates: the management of diabetes insipidus and hyponatraemia. Eur J Endocrinol. 2021;185(4):G35-G42. doi:10.1530/EJE-21-0596',
  'Arshad MF, Solanki S, Dancyger-Stevens L, Karunanayaka M, Loh EW, Htoon KN, et al. Desmopressin prescription safety in adult inpatients: a real-world tertiary centre experience. Endocr Connect. 2025;14(3):e240441. doi:10.1530/EC-24-0441',
  'Dalan R, Chin H, Hoe J, Chen A, Tan H, Boehm BO, et al. Adipsic Diabetes Insipidus-The Challenging Combination of Polyuria and Adipsia: A Case Report and Review of Literature. Front Endocrinol (Lausanne). 2019;10:630. doi:10.3389/fendo.2019.00630'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Orienta a falta o falla de la vasopresina',
      tituloB: 'Orienta a beber de más',
      compensada: 'Inicio <strong>de un día para otro</strong>, se levanta varias veces en la noche a orinar y a beber, sodio en el límite alto. Antecedente de cirugía o golpe en la cabeza, tumor de la hipófisis, sarcoidosis o litio.',
      descompensada: 'Inicio gradual, orina mucho de día y <strong>poco de noche</strong>, sodio en el límite bajo. Puede haber psicosis, ansiedad o la idea de que beber mucho «limpia». Ojo: los síntomas psiquiátricos también son frecuentes en la deficiencia de vasopresina.'
    },
    laboratorio: [
      { prueba: 'Orina de 24 horas con osmolalidad', utilidad: '<strong>Es el primer estudio.</strong> Confirma el volumen y dice si sale agua (300 mOsm/kg o menos) o solutos.' },
      { prueba: 'Sodio y osmolalidad en sangre', utilidad: 'Más de 145 mmol/L sin agua suficiente apunta a deficiencia o resistencia. Menos de 135 apunta a que bebe de más.' },
      { prueba: 'Glucosa, calcio, potasio y creatinina', utilidad: 'La glucosa alta arrastra agua. El calcio alto y el potasio bajo vuelven sordo al riñón.' },
      { prueba: 'Copeptina basal', utilidad: 'Es el espejo estable de la vasopresina. <strong>21.4 pmol/L o más, sin restringir agua, indica resistencia.</strong>' },
      { prueba: 'Hormonas de la hipófisis anterior', utilidad: 'Si hay deficiencia. Sobre todo cortisol: su falta puede esconder la poliuria.' }
    ],
    no_invasivos: [
      { metodo: 'Restricción de agua y desmopresina', interpretacion: 'La más disponible. Acierta en 70 a 77 %.', cutoff: 'Orina menor de 300 que sube más de 50 % con desmopresina: deficiencia completa' },
      { metodo: 'Salina al 3 % con copeptina', interpretacion: 'La más exacta, cerca de 95 %. Solo en un centro con sodio cada 30 minutos.', cutoff: '4.9 pmol/L o menos: deficiencia' },
      { metodo: 'Arginina con copeptina', interpretacion: 'Más sencilla, menos exacta: 74 %.', cutoff: '3.0 o menos: deficiencia. Más de 5.2: polidipsia primaria' }
    ],
    imagen: [
      { modalidad: 'Resonancia de hipófisis con contraste', hallazgos: 'En toda deficiencia de vasopresina: busca tumor, inflamación o tallo grueso.' },
      { modalidad: 'Punto brillante de la hipófisis posterior', hallazgos: 'Su ausencia ayuda poco: también falta en sanos y en quien bebe de más. Verlo no descarta la deficiencia.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Tres preguntas, en este orden: <strong>¿de verdad es poliuria?</strong>, <strong>¿sale agua o salen solutos?</strong> y, si es agua, <strong>¿falta la hormona, falla el riñón o sobra lo que bebe?</strong> Las dos primeras se contestan con una orina de 24 horas bien juntada.',
    escalas: [
      { nombre: '¿Es poliuria, y de qué tipo? (calculadora disponible)', componentes: 'Volumen de 24 horas · peso · osmolalidad urinaria · sodio · glucosa', formula: 'Solutos al día = osmolalidad urinaria × litros en 24 horas.', interpretacion: 'Dice si hay poliuria y si es de agua, de solutos o intermedia.' },
      { nombre: 'Restricción de agua y copeptina (calculadora disponible)', componentes: 'Osmolalidad antes y después de desmopresina · copeptina basal o estimulada', formula: 'Cambio con desmopresina = (después − antes) ÷ antes × 100.', interpretacion: 'Lee la prueba que tengas y avisa cuando el resultado no alcanza para decidir.' },
      { nombre: 'Sodio alto: agua que falta (calculadora disponible)', componentes: 'Sodio · peso · sexo y edad · tiempo de evolución', formula: 'Déficit = agua corporal × (sodio ÷ 140 − 1).', interpretacion: 'Litros que faltan, lo que toca en las primeras 24 horas y el límite para no correr.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Poliuria: confirmarla antes de estudiarla', color: '#3d6a7a',
      figura: 'camino-poliuria',
      definicion: 'Orina de 3 litros o más en 24 horas, o más de 40 mL por kg. Algunos autores piden 50.',
      fisiopatologia: 'Se orina de más por dos vías: el riñón deja ir agua (orina diluida) o un soluto arrastra agua consigo (orina cargada).',
      epidemiologia: 'Cerca de <strong>15 %</strong> de los enviados por poliuria orina un volumen normal: tienen urgencia, infección, próstata o vejiga irritable.',
      factores_riesgo: ['Litio', 'Cirugía o golpe en la cabeza', 'Diabetes sin control', 'Calcio alto o potasio bajo', 'Diuréticos e iSGLT2', 'Embarazo'],
      clinica: 'Muchas idas al baño <strong>con mucha orina cada vez</strong>, y sed. Levantarse de noche a beber agua pesa más que levantarse solo a orinar.',
      criterios_dx: '<strong>Volumen de 24 horas: 3 litros o más, o más de 40 mL por kg.</strong> Con menos de 2.5 litros no se estudia más por esta vía. Osmolalidad de la orina de <strong>300 o menos: sale agua</strong>. De 800 o más: salen solutos. Entre 300 y 800 puede ser una forma parcial.',
      laboratorio: 'En la misma visita: sodio, potasio, calcio, creatinina, glucosa, osmolalidad en sangre y osmolalidad de la orina de 24 horas.',
      dx_diferencial: 'Poliuria solo nocturna (más de 20 a 33 % del total al dormir), infección urinaria, hiperplasia prostática, vejiga hiperactiva.',
      tx_medico: 'Diario de 24 a 48 horas de lo que bebe y lo que orina. Corregir calcio, potasio y glucosa antes de hacer pruebas.',
      tx_farmacologico: '<strong>No dar desmopresina «para probar»</strong> sin una causa cerebral evidente. Si en realidad bebe de más, retiene el agua y el sodio puede caer a niveles peligrosos.',
      criterios_uci: 'Sodio alto o bajo con confusión, convulsión o somnolencia.',
      criterios_tips: 'Pregunta <strong>«¿se levanta a tomar agua?»</strong> y pide una jarra medidora. Esos dos datos ahorran muchas pruebas.',
      criterios_trasplante: 'Si el volumen fue normal, urología o manejo de la vejiga, según los síntomas.',
      pronostico: 'Depende de la causa.',
      algoritmo: ['Orina de 24 horas', '¿3 litros o más?', 'Glucosa, calcio, potasio', 'Osmolalidad urinaria', '300 o menos: agua', '800 o más: solutos']
    },
    {
      nombre: 'Diuresis osmótica: cuando salen solutos', color: '#a8562a',
      definicion: 'Un soluto que el riñón no recupera arrastra agua. La vasopresina trabaja bien y no tiene la culpa.',
      fisiopatologia: 'La glucosa, la urea, el manitol o el sodio retienen agua dentro del túbulo.',
      epidemiologia: 'La causa más común es la glucosa alta. En el hospital se suman la nutrición con mucha proteína, el suero salino en exceso y la recuperación tras una obstrucción.',
      factores_riesgo: ['Diabetes sin control', 'iSGLT2 y diuréticos', 'Manitol', 'Sonda o nutrición parenteral con mucha proteína', 'Corticoides en dosis alta', 'Obstrucción urinaria recién resuelta'],
      clinica: 'Poliuria con pérdida de peso y datos de deshidratación. A diferencia de la pérdida de agua pura, <strong>también se pierde sodio</strong>.',
      criterios_dx: '<strong>Más de 750 a 1000 mOsm al día en la orina.</strong> Se calcula multiplicando la osmolalidad por los litros. Una orina de 500 mOsm/kg con 4 litros son 2000 mOsm: sobran solutos.',
      laboratorio: 'Glucosa en sangre y orina, urea, sodio urinario y osmolalidad. Sodio urinario mayor de 20 mmol/L con volumen bajo: el riñón lo está perdiendo.',
      dx_diferencial: 'Deficiencia parcial de vasopresina: también da orinas de 300 a 800 mOsm/kg. Los solutos al día las separan.',
      tx_medico: 'Tratar la causa: glucosa, menos proteína en la fórmula, reducir el suero. Tras una obstrucción, reponer solo una parte de lo que orina para no perpetuarla.',
      tx_farmacologico: 'No lleva desmopresina. Revisar <strong>iSGLT2, diuréticos y manitol</strong>. Con choque o presión baja: cristaloide isotónico primero, aunque el sodio esté alto.',
      criterios_uci: 'Estado hiperosmolar, choque o sodio que sube a pesar del suero.',
      criterios_tips: 'Un paciente que orina 5 litros en terapia intensiva puede estar <strong>orinando el suero que le pusieron</strong>. Haz el balance antes de pedir copeptina.',
      criterios_trasplante: 'Volumen, sodio y potasio cada 6 a 12 horas mientras siga la poliuria.',
      pronostico: 'Cede al retirar el soluto.',
      algoritmo: ['Glucosa', 'Osmolalidad × litros', '¿Más de 1000 al día?', 'Buscar el soluto', 'Reponer volumen', 'Quitar la causa']
    },
    {
      nombre: 'Restricción de agua: cómo se hace y se lee', color: '#8a6a2e',
      definicion: 'Se retira el agua con vigilancia para ver si el riñón concentra. Al final se da desmopresina para saber si obedece.',
      fisiopatologia: 'Sin agua sube el sodio y se libera vasopresina. Si la orina no se concentra, falta la hormona o falla el riñón. La desmopresina distingue cuál.',
      epidemiologia: 'Acierta en <strong>70 a 77 %</strong>. Falla sobre todo al separar la deficiencia parcial de quien bebe de más.',
      factores_riesgo: ['Riesgo mayor en la deficiencia completa', 'Paciente sin sed', 'Sodio ya alto', 'Beber a escondidas durante la prueba'],
      clinica: 'Sed intensa. Quien bebe de más la pasa mal; quien tiene deficiencia completa puede deshidratarse en horas.',
      criterios_dx: 'Orina que sigue <strong>por debajo de 300</strong>: si sube <strong>más de 50 %</strong> con desmopresina, deficiencia completa; si no responde, resistencia. Entre <strong>300 y 800</strong>: sube más de 9 %, deficiencia parcial; 9 % o menos, polidipsia primaria. Esta segunda parte es la <strong>menos confiable</strong>: dos de cada tres con polidipsia también suben más de 10 %.',
      laboratorio: 'Peso al inicio y <strong>cada 2 horas</strong>. Osmolalidad de cada orina y sodio en sangre. <strong>Suspender si pierde 3 % del peso</strong> o el sodio sube de lo normal. Una orina en ayunas mayor de 800 descarta la deficiencia; mayor de 600 la vuelve poco probable.',
      dx_diferencial: 'Un riñón «lavado» por años de beber mucho concentra mal aunque la hormona sea normal.',
      tx_medico: 'Hacerla en el hospital, con alguien presente. <strong>No empezar si el sodio ya está alto</strong>: esa orina diluida con sodio alto ya es la respuesta, y solo falta la desmopresina.',
      tx_farmacologico: 'Al terminar: <strong>desmopresina 2 a 4 µg subcutánea o intravenosa</strong>, no nasal. Después, beber con medida: agua libre más desmopresina puede bajar el sodio.',
      criterios_uci: 'Pérdida de 5 % del peso, sodio mayor de 150 o confusión: suspender y rehidratar.',
      criterios_tips: 'La versión de toda la noche en casa sirve <strong>solo si la sospecha es baja</strong>. Quien orina 10 litros no debe pasar la noche sin agua.',
      criterios_trasplante: 'Si no concluye, enviar a un centro con copeptina en lugar de repetir la misma prueba.',
      pronostico: 'Bien vigilada es segura.',
      algoritmo: ['Sodio normal al inicio', 'Peso cada 2 horas', 'Osmolalidad de la orina', 'Suspender con 3 % menos', 'Desmopresina 2 a 4 µg', 'Comparar antes y después']
    },
    {
      nombre: 'Copeptina: qué cifra decide', color: '#5d5678',
      definicion: 'Fragmento que se libera junto con la vasopresina, en igual cantidad. Es estable y se puede medir.',
      fisiopatologia: 'Si el riñón no obedece, sobra hormona y la copeptina está alta. Si falta la hormona, no sube aunque se la estimule.',
      epidemiologia: 'Con salina al 3 % acierta en <strong>95.6 %</strong>; con arginina, en <strong>74.4 %</strong>. 72 % de los pacientes prefirió la arginina.',
      factores_riesgo: ['Dolor, náusea o estrés la suben', 'Beber agua antes la baja', 'Filtrado menor de 50 la sube', 'Un método ELISA no es comparable'],
      clinica: 'La salina al 3 % da sed intensa, dolor de cabeza y náusea.',
      criterios_dx: '<strong>Basal de 21.4 pmol/L o más: resistencia</strong>, sin más pruebas. Con salina, cuando el sodio pasa de 149: <strong>4.9 o menos, deficiencia</strong>; más de 4.9, polidipsia primaria. Con arginina a los 60 minutos: <strong>3.0 o menos, deficiencia; más de 5.2, polidipsia</strong>. En medio no decide.',
      laboratorio: 'Salina al 3 %: sodio <strong>cada 30 minutos</strong>. Arginina: 0.5 g/kg en 30 minutos y copeptina a los 60. La basal, en reposo y sin restringir agua.',
      dx_diferencial: 'Una basal normal o baja no separa la deficiencia de la polidipsia: se enciman.',
      tx_medico: 'Al terminar la salina hay que beber o recibir agua hasta normalizar el sodio. Evitarla en epilepsia o insuficiencia cardiaca.',
      tx_farmacologico: 'Omitir la desmopresina el día de la prueba, <strong>solo bajo vigilancia</strong>. Si vomita durante la arginina, una copeptina alta no cuenta: el vómito la eleva.',
      criterios_uci: 'Convulsión, confusión o sodio que sigue subiendo durante la salina.',
      criterios_tips: '¿No hay copeptina en tu hospital? No detiene el estudio. La restricción de agua, bien hecha, <strong>resuelve las formas completas</strong>.',
      criterios_trasplante: 'Usar los cortes del ensayo con el que se validó.',
      pronostico: 'Un diagnóstico correcto evita años de tratamiento equivocado.',
      algoritmo: ['Copeptina basal', '21.4 o más: resistencia', 'Si no, estimular', 'Salina: corte de 4.9', 'Arginina: 3.0 y 5.2', 'En medio: hacer salina']
    },
    {
      nombre: 'Deficiencia de vasopresina: buscar la causa', color: '#7a4a63',
      definicion: 'Antes «diabetes insípida central». El hipotálamo o la hipófisis posterior no producen suficiente vasopresina.',
      fisiopatologia: 'Sin la hormona, el túbulo colector no recupera agua. En la forma completa se pueden orinar más de 10 litros al día.',
      epidemiologia: 'La causa más frecuente es la cirugía de la región. Hoy solo <strong>10 a 30 %</strong> queda sin causa: muchos casos «idiopáticos» son autoinmunes.',
      factores_riesgo: ['Cirugía o golpe en la cabeza', 'Craneofaringioma, germinoma', 'Metástasis de mama o pulmón', 'Sarcoidosis, histiocitosis', 'Hipofisitis', 'Hemorragia subaracnoidea', 'Síndrome de Sheehan'],
      clinica: 'Inicio súbito, sed de día y de noche, preferencia por agua fría.',
      criterios_dx: 'Orina diluida con <strong>sodio mayor de 145 y sin resistencia</strong>, o prueba de restricción o copeptina compatible. Después, resonancia de hipófisis siempre.',
      laboratorio: 'Cortisol, T4 libre, prolactina, IGF-1 y hormonas sexuales. Según el caso: enzima convertidora, IgG4 o marcadores de germinoma.',
      dx_diferencial: 'Un <strong>adenoma de hipófisis casi nunca debuta así</strong>. Tumor en la silla más poliuria: pensar en craneofaringioma, germinoma, metástasis o inflamación.',
      tx_medico: 'Tratar la causa. Si la resonancia es normal, repetirla: un germinoma o una hipofisitis pueden tardar en verse.',
      tx_farmacologico: 'Desmopresina (ver la ficha siguiente). <strong>Si además falta cortisol, al reponerlo puede aparecer la poliuria</strong> que estaba oculta: avisar y vigilar la orina.',
      criterios_uci: 'Sodio de 160 o más, somnolencia o choque.',
      criterios_tips: 'Un cortisol bajo impide eliminar agua. Por eso alguien con hipófisis dañada empieza a orinar a chorros <strong>al día siguiente de la hidrocortisona</strong>.',
      criterios_trasplante: 'Clínica y hormonas cada año. Nueva resonancia si aparece otra falla hormonal o cefalea.',
      pronostico: 'Bueno con tratamiento. La calidad de vida puede quedar afectada: preguntar por ánimo y ansiedad.',
      algoritmo: ['Confirmar la deficiencia', 'Resonancia', 'Cortisol y demás hormonas', 'Buscar tumor o inflamación', 'Desmopresina', 'Repetir imagen si es normal']
    },
    {
      nombre: 'Desmopresina: empezar y ajustar', color: '#3f6b52',
      definicion: 'Copia de la vasopresina que dura más y casi no sube la presión. Es el tratamiento de la deficiencia.',
      fisiopatologia: 'Actúa sobre el receptor V2 del riñón. Mientras hace efecto, <strong>todo lo que se bebe se queda</strong>.',
      epidemiologia: 'La tableta es la vía que más prefieren los pacientes. Su efecto dura de 6 a 12 horas.',
      factores_riesgo: ['Mayores: la eliminan más lento', 'Mujeres', 'Beber por costumbre', 'Rinitis, si usa la vía nasal', 'Tomarla con alimentos: se absorbe menos'],
      clinica: 'Meta: dormir la noche completa y orinar 1.5 a 2 litros al día, con sodio normal.',
      criterios_dx: 'Se inicia con el diagnóstico confirmado. La <strong>prueba terapéutica</strong> solo es razonable si hay una causa cerebral conocida. Cuenta como respuesta que la osmolalidad de la orina suba más de 50 % en 24 a 72 horas.',
      laboratorio: '<strong>Sodio a las 24 y 72 horas</strong>, y a la primera y segunda semana. Ya estable: sodio y creatinina cada año, y ante cualquier dolor de cabeza con náusea.',
      dx_diferencial: 'Si no responde: revisar la toma, la vía nasal congestionada, un diagnóstico equivocado o resistencia.',
      tx_medico: 'Beber <strong>solo con sed</strong>. Dejar pasar una dosis una o dos veces por semana hasta que vuelva la orina abundante deja salir el agua retenida.',
      tx_farmacologico: '<strong>Primera dosis al acostarse: tableta de 0.05 mg.</strong> Agregar una de día si hace falta; total habitual de 0.1 a 0.8 mg al día. Otras vías, dosis inicial: sublingual 60 µg, nasal 10 µg, inyectable 1 µg. <strong>No son intercambiables miligramo por miligramo.</strong>',
      criterios_uci: 'Convulsión o confusión: medir sodio de inmediato.',
      criterios_tips: 'Cuidado con las unidades: 0.1 mg son <strong>100 µg por boca, y 1 µg inyectado</strong> ya es una dosis inicial. Confundir la vía es un error de cien veces.',
      criterios_trasplante: 'Sodio después de cada cambio de dosis o de vía.',
      pronostico: 'Controla los síntomas en casi todos.',
      algoritmo: ['Confirmar diagnóstico', '0.05 mg al acostarse', 'Beber solo con sed', 'Sodio a 24 y 72 horas', 'Agregar dosis de día', 'Una pausa por semana']
    },
    {
      nombre: 'Resistencia a la vasopresina', color: '#4a5a6b',
      definicion: 'Antes «diabetes insípida nefrogénica». La hormona está y el riñón no la obedece.',
      fisiopatologia: 'Falla el receptor V2 o el canal de agua (acuaporina 2). El calcio alto y el potasio bajo también bloquean la señal.',
      epidemiologia: 'En el adulto casi siempre es adquirida, y el <strong>litio</strong> es la primera causa. La hereditaria suele notarse en la infancia; cerca de 90 % es ligada al cromosoma X.',
      factores_riesgo: ['Litio', 'Calcio alto', 'Potasio bajo', 'Cisplatino, anfotericina B, aminoglucósidos', 'Amiloidosis, mieloma, Sjögren', 'Obstrucción urinaria', 'Riñón poliquístico', 'Drepanocitosis'],
      clinica: 'Poliuria y sed. Riesgo alto si queda en ayuno: <strong>la desmopresina no lo protege</strong>.',
      criterios_dx: '<strong>Copeptina basal de 21.4 pmol/L o más</strong>. Sin copeptina: orina menor de 300 que sube menos de 10 % con desmopresina. Las formas parciales pueden subir hasta 45 %.',
      laboratorio: 'Calcio, potasio, creatinina y nivel de litio. Ultrasonido renal: busca obstrucción y quistes.',
      dx_diferencial: 'Deficiencia parcial y polidipsia de muchos años, que «lava» el riñón.',
      tx_medico: 'Quitar la causa. Agua siempre a la mano. <strong>Menos sal (sodio hasta 2.3 g al día) y proteína hasta 1 g/kg</strong>: con menos solutos se orina menos.',
      tx_farmacologico: '<strong>Hidroclorotiazida</strong>, con vigilancia de potasio, o <strong>amilorida 2.5 a 10 mg al día</strong>. Los antiinflamatorios reducen la orina, pero dañan el riñón: solo con nefrología. En formas parciales, desmopresina en dosis altas puede ayudar.',
      criterios_uci: 'Ayuno sin agua ni suero: el sodio sube en horas.',
      criterios_tips: 'Un diurético para quien orina de más parece un error. Funciona: al bajar un poco el volumen, el riñón recupera más agua <strong>antes de llegar al túbulo que falla</strong>.',
      criterios_trasplante: 'Sodio, potasio y creatinina. Ultrasonido si la poliuria es de años, por dilatación de la vía urinaria.',
      pronostico: 'La causada por calcio, potasio u obstrucción suele revertir. La del litio, no siempre.',
      algoritmo: ['Copeptina o desmopresina', 'Calcio y potasio', 'Revisar litio', 'Ultrasonido', 'Menos sal y proteína', 'Tiazida o amilorida']
    },
    {
      nombre: 'Litio y poliuria', color: '#8b5a7a',
      definicion: 'El litio entra en las células del túbulo colector y apaga los canales de agua.',
      fisiopatologia: 'Entra por el canal de sodio ENaC, el mismo que bloquea la amilorida. Al principio es un daño de función; con los años deja cicatriz.',
      epidemiologia: 'La poliuria es su efecto adverso más común. La resistencia franca aparece en <strong>3 a 17 %</strong>.',
      factores_riesgo: ['Años de tratamiento', 'Niveles altos', 'Intoxicaciones previas', 'Varias dosis al día', 'Antipsicóticos a la vez'],
      clinica: 'Sed, levantarse a orinar, sueño cortado. Muchos lo ven como «normal» y no lo cuentan.',
      criterios_dx: 'Orina de <strong>más de 3 litros al día con menos de 300 mOsm/kg</strong> en quien toma litio. El defecto puede empezar a los 2 a 4 meses. La percepción del paciente engaña: juntar la orina.',
      laboratorio: 'Nivel de litio, creatinina, sodio y calcio. Con vómito, diarrea o fiebre, <strong>repetir litio y creatinina pronto</strong>.',
      dx_diferencial: 'Polidipsia primaria (también frecuente en psiquiatría), diabetes por antipsicóticos, hipercalcemia por litio.',
      tx_medico: '<strong>Decidir con psiquiatría.</strong> El litio protege contra el suicidio y suspenderlo tiene su propio riesgo. Opciones: el nivel útil más bajo y una sola toma al día.',
      tx_farmacologico: '<strong>Amilorida</strong> es la mejor respaldada, sobre todo en daño leve a moderado. La <strong>tiazida sube el nivel de litio</strong>: bajar la dosis y medirlo. Evitar antiinflamatorios.',
      criterios_uci: 'Temblor grueso, marcha inestable, confusión o sodio alto: intoxicación o deshidratación.',
      criterios_tips: 'Antes de una cirugía, escribe en la hoja: <strong>«toma litio, no concentra la orina»</strong>. Una noche en ayuno con solución salina puede subirle el sodio.',
      criterios_trasplante: 'Creatinina y litio periódicos. Nefrología si el filtrado cae.',
      pronostico: 'Suele revertir en los primeros <strong>2 a 6 años</strong>. Después puede quedarse, aun sin litio.',
      algoritmo: ['Juntar orina de 24 horas', 'Litio, calcio, creatinina', 'Hablar con psiquiatría', 'Una toma al día', 'Amilorida', 'Plan para ayunos']
    },
    {
      nombre: 'Polidipsia primaria', color: '#b0792e',
      definicion: 'Bebe más de lo que necesita. La hormona y el riñón funcionan y solo responden al exceso de agua.',
      fisiopatologia: 'El agua baja el sodio, la vasopresina se apaga y la orina sale diluida. Si además algo eleva la vasopresina, el agua ya no sale y el sodio cae.',
      epidemiologia: 'Afecta a <strong>11 a 20 %</strong> de las personas con esquizofrenia crónica. También crece en gente sana que bebe por salud.',
      factores_riesgo: ['Esquizofrenia', 'Ansiedad, trastorno obsesivo', 'Anorexia nerviosa', 'Boca seca por anticolinérgicos', 'Hábito de «beber para limpiar»', 'Lesión del hipotálamo'],
      clinica: 'Con psicosis rara vez habla de sed: trae siempre un vaso y toma de cualquier llave. Bebe poco de noche.',
      criterios_dx: 'Poliuria diluida con sodio normal o bajo. <strong>Sodio menor de 135: la apoya con fuerza.</strong> Copeptina estimulada con salina mayor de 4.9, o que la orina se concentre al restringir agua.',
      laboratorio: 'Sodio, y repetirlo por la tarde: es cuando más baja. Potasio y osmolalidad.',
      dx_diferencial: 'Deficiencia parcial. La ansiedad y la depresión <strong>también son frecuentes en la deficiencia</strong>: no bastan para etiquetar.',
      tx_medico: 'Reducir el agua poco a poco, con terapia conductual y metas de volumen. En instituciones: <strong>peso en la mañana y en la tarde</strong>; si sube mucho, 1 a 3 horas sin agua bastan.',
      tx_farmacologico: '<strong>La desmopresina está contraindicada en general.</strong> Con psicosis y sodio bajo repetido, la clozapina puede ayudar, con sus riesgos. En un ensayo, dulaglutida redujo la bebida unos <strong>490 mL en 8 horas</strong>: todavía no es tratamiento habitual.',
      criterios_uci: 'Náusea, marcha inestable, confusión o convulsión tras beber mucho: <strong>intoxicación por agua</strong>.',
      criterios_tips: 'No le quites el agua de golpe a quien ya tiene el sodio bajo. Al frenar la bebida orina rápido, y <strong>el sodio puede subir demasiado aprisa</strong>.',
      criterios_trasplante: 'Sodio y volumen cada pocas semanas al inicio. Ultrasonido si lleva años.',
      pronostico: 'Variable. En esquizofrenia se asocia con muerte más temprana.',
      algoritmo: ['Poliuria diluida', 'Sodio normal o bajo', 'Copeptina o restricción', 'No dar desmopresina', 'Reducir poco a poco', 'Peso mañana y tarde']
    },
    {
      nombre: 'Poliuria en el embarazo', color: '#a5566f',
      definicion: 'La placenta produce una enzima que destruye la vasopresina. Suele aparecer en el segundo o tercer trimestre y ceder tras el parto.',
      fisiopatologia: 'La vasopresinasa acelera la destrucción de la hormona. Puede revelar una deficiencia parcial que nadie conocía.',
      epidemiologia: 'Poco frecuente.',
      factores_riesgo: ['Embarazo múltiple', 'Deficiencia parcial previa', 'Hipofisitis linfocítica', 'Enfermedad del hígado en el embarazo'],
      clinica: 'Sed intensa y litros de orina, distinto de la frecuencia urinaria habitual del embarazo.',
      criterios_dx: 'Poliuria diluida <strong>que inicia en el segundo o tercer trimestre</strong>, sin glucosa alta. El sodio normal del embarazo es unos <strong>5 mmol/L más bajo</strong>, así que uno de 142 ya no tranquiliza.',
      laboratorio: 'Sodio, osmolalidad en sangre y orina, glucosa y calcio. Interpretar el sodio con el límite del embarazo.',
      dx_diferencial: 'Diabetes gestacional, infección urinaria. Buscar <strong>preeclampsia e hígado graso agudo</strong>: presión, plaquetas y transaminasas.',
      tx_medico: 'Agua libre y obstetricia. Conviene evitar la restricción de agua como prueba.',
      tx_farmacologico: '<strong>Desmopresina: la enzima de la placenta no la destruye.</strong> Dosis igual o un poco mayor que fuera del embarazo. Se puede continuar en la lactancia.',
      criterios_uci: 'Sodio alto, vómito que impide beber, dolor en el hipocondrio derecho o confusión.',
      criterios_tips: 'Tras el parto, <strong>reduce la desmopresina a tiempo</strong>. La enzima desaparece en 4 a 6 semanas y la misma dosis puede bajar el sodio.',
      criterios_trasplante: 'Retirarla en los primeros 2 meses. Si la poliuria sigue, resonancia de hipófisis.',
      pronostico: 'Bueno. Puede repetirse en otro embarazo.',
      algoritmo: ['Orina de 24 horas', 'Glucosa y sodio', 'Presión e hígado', 'Desmopresina', 'Reducir tras el parto', 'Si sigue: resonancia']
    },
    {
      nombre: 'Tras cirugía de hipófisis: las tres fases', color: '#8c2e3a',
      figura: 'tres-fases',
      definicion: 'La deficiencia aparece en los primeros días. Casi siempre es pasajera; pocas veces sigue un patrón de tres fases.',
      fisiopatologia: '<strong>1:</strong> la hipófisis aturdida no libera vasopresina. <strong>2:</strong> las células que mueren sueltan la que guardaban. <strong>3:</strong> se agota la reserva.',
      epidemiologia: 'Las tres fases completas ocurren en <strong>1.1 a 3.4 %</strong>. Tras un craneofaringioma, la deficiencia llega a 90 %.',
      factores_riesgo: ['Craneofaringioma', 'Tumor grande', 'Edad joven', 'Traumatismo craneal', 'Hemorragia subaracnoidea'],
      clinica: 'Orina abundante y clara 12 a 48 horas después de operar. Hacia el día 7, dolor de cabeza y náusea: puede ser la <strong>segunda fase</strong>.',
      criterios_dx: 'Más de <strong>2 mL/kg por hora</strong> de orina menor de 300 mOsm/kg con sodio alto o que sube. <strong>No necesita restricción de agua ni copeptina.</strong> Antes, descartar glucosa, manitol y el suero de la cirugía.',
      laboratorio: 'Sodio y osmolalidad de la orina frecuentes, balance de cada hora. <strong>Si el sodio baja y el balance es positivo, empezó la segunda fase.</strong>',
      dx_diferencial: 'Eliminar el líquido de la cirugía, curación de una acromegalia, diuresis osmótica, falta de cortisol.',
      tx_medico: 'Si está despierto y con sed, que beba lo que pida. Si no, suero hipotónico según lo que orina.',
      tx_farmacologico: '<strong>Desmopresina por dosis sueltas, no en horario fijo.</strong> Empezar con 0.5 µg subcutánea o intravenosa; otras fuentes usan 1 a 2 µg. Repetir solo si regresa la orina abundante. <strong>En la segunda fase: detenerla y restringir líquidos.</strong>',
      criterios_uci: 'Sodio mayor de 155 o menor de 125, somnolencia o convulsión.',
      criterios_tips: 'La segunda fase llega cuando el paciente <strong>ya está en su casa</strong>. Cita con sodio hacia el día 7 y una regla simple: dolor de cabeza y náusea, a urgencias.',
      criterios_trasplante: 'Probar sin desmopresina antes del alta. Revaluar a los 3 a 6 meses.',
      pronostico: 'De las formas pasajeras, la mitad cede en 7 días y 80 % en 3 meses.',
      algoritmo: ['Orina de más de 2 mL/kg por hora', 'Descartar glucosa y suero', 'Sodio', 'Una dosis de desmopresina', 'Vigilar que no baje el sodio', 'Sodio hacia el día 7']
    },
    {
      nombre: 'Deficiencia sin sed', color: '#6b4a3a',
      definicion: 'Además de faltar la vasopresina, falta la sed. Pierde agua y no lo sabe.',
      fisiopatologia: 'Se dañan los sensores de osmolalidad, en la parte anterior del hipotálamo.',
      epidemiologia: 'Rara: menos de cien casos graves publicados en cuatro décadas. Es de lo más difícil de tratar en endocrinología.',
      factores_riesgo: ['Craneofaringioma', 'Aneurisma de la comunicante anterior operado', 'Hemorragia subaracnoidea', 'Tumor o cirugía del hipotálamo'],
      clinica: '<strong>Sodio alto en alguien despierto que no pide agua.</strong> Puede haber obesidad hipotalámica y apnea del sueño.',
      criterios_dx: 'Escala de sed del 1 al 10 <strong>cuando la osmolalidad está alta</strong>: si no llega a la parte alta, la sed está dañada.',
      laboratorio: 'Sodio frecuente, en el laboratorio o con equipo portátil. Medirlo <strong>ante cualquier cambio de conducta</strong>, aunque el peso esté estable.',
      dx_diferencial: 'Demencia, falta de acceso al agua, depresión grave.',
      tx_medico: '<strong>Agua fija y peso diario.</strong> Se define un peso con sodio normal. Si baja 1 kg, un litro más en las siguientes 24 horas; si sube 1 kg, un litro menos.',
      tx_farmacologico: 'Desmopresina en <strong>dosis y horario fijos</strong>. Si se deshidrata con sodio alto: <strong>heparina de bajo peso en dosis de prevención</strong>, por riesgo de trombosis.',
      criterios_uci: 'Sodio mayor de 155, trombosis, somnolencia.',
      criterios_tips: 'Aquí no vale «beba cuando tenga sed». La familia necesita <strong>una báscula, una tabla y un teléfono</strong>.',
      criterios_trasplante: 'Peso diario. Revisión frecuente con endocrinología. La sed a veces se recupera: volver a medirla.',
      pronostico: 'Ingresos repetidos por sodio alto y bajo.',
      algoritmo: ['Escala de sed', 'Peso meta', 'Desmopresina fija', 'Agua fija', '1 kg = 1 litro', 'Sodio si cambia la conducta']
    },
    {
      nombre: 'En el hospital con deficiencia ya conocida', color: '#c0563a',
      definicion: 'La situación donde más daño evitable ocurre. La desmopresina es un medicamento <strong>crítico</strong>, no uno que se revisa mañana.',
      fisiopatologia: 'En ayuno, con vómito o sedado, pierde su única defensa: beber.',
      epidemiologia: 'En un hospital británico, la primera dosis tardó una mediana de <strong>14 horas</strong> y se omitió 1 de cada 10. El sodio salió bajo en casi un tercio de los ingresos.',
      factores_riesgo: ['Ayuno', 'Confusión o sedación', 'Sin sed', 'Varios traslados', 'No puede tomar solo su medicina', 'Vómito o diarrea'],
      clinica: 'Puede <strong>no orinar mucho</strong> si ya está deshidratado. No esperar la poliuria para actuar.',
      criterios_dx: 'Se identifica <strong>al ingreso</strong>: pregunta por «diabetes insípida», cirugía de hipófisis y desmopresina en casa.',
      laboratorio: 'Sodio al ingreso. <strong>Cada 24 horas</strong> si recibe suero; <strong>cada 12</strong> si no controla lo que bebe; <strong>cada 4</strong> durante la reanimación.',
      dx_diferencial: 'Que lo confundan con diabetes mellitus. La glucosa capilar no vigila esta enfermedad.',
      tx_medico: 'Si puede beber: agua junto a la cama. Si no, mantenimiento habitual con su desmopresina. Con choque: salina al 0.9 % primero. Avisar a endocrinología.',
      tx_farmacologico: '<strong>Continuar la desmopresina.</strong> Si no puede por boca: <strong>1 a 2 µg</strong> intravenosa o intramuscular, y repetir cuando vuelva la orina abundante y diluida. Si también usa corticoide, dosis de estrés.',
      criterios_uci: 'Sodio alto: manejar como urgencia en una unidad con vigilancia estrecha.',
      criterios_tips: 'Tres renglones en la nota de ingreso: <strong>dosis de casa, hora de la última y qué hacer si no puede tragar</strong>.',
      criterios_trasplante: 'Alta con su dosis, fecha del próximo sodio y una tarjeta de alerta.',
      pronostico: 'Excelente si no se omite el tratamiento. Hay muertes documentadas por omitirlo.',
      algoritmo: ['Identificarlo al ingreso', 'Desmopresina prescrita ya', 'Sodio', 'Agua a la mano', '¿No traga? 1 a 2 µg', 'Endocrinología']
    },
    {
      nombre: 'Sodio alto: reponer agua sin correr', color: '#b5472f',
      definicion: 'Sodio mayor de 145 mmol/L. Casi siempre significa que falta agua, no que sobra sal.',
      fisiopatologia: 'El agua sale de las células y el cerebro se encoge. En dos días se adapta; por eso, si se corrige muy rápido, puede hincharse.',
      epidemiologia: 'Hasta 10 % en terapia intensiva. Solo persiste en quien <strong>no puede beber o no siente sed</strong>.',
      factores_riesgo: ['Edad avanzada', 'Sedación o intubación', 'Demencia', 'Fiebre o diarrea', 'Diuresis osmótica', 'Dosis omitida de desmopresina'],
      clinica: 'Sed, debilidad, somnolencia, confusión. Convulsión o coma si subió rápido.',
      criterios_dx: 'Corregir el sodio si la glucosa es alta. Osmolalidad de la orina: <strong>más de 800, el riñón ahorra agua</strong> (pérdidas por piel o intestino, o no bebió); <strong>menos de 300, deficiencia o resistencia</strong>; en medio, diuresis osmótica o forma parcial.',
      laboratorio: 'Sodio, potasio, calcio, glucosa, urea y creatinina. Sodio cada <strong>4 horas</strong> al inicio y después al menos cada 12.',
      dx_diferencial: 'Exceso de sodio: bicarbonato, salina al 3 %, ingesta de sal.',
      tx_medico: '<strong>Con choque, primero cristaloide isotónico.</strong> Luego, agua: por boca o sonda siempre que se pueda. Déficit = agua corporal × (sodio ÷ 140 − 1). Dar <strong>cerca de la mitad en 24 horas, más lo que sigue perdiendo</strong>.',
      tx_farmacologico: 'Por vena: <strong>glucosado al 5 %</strong>, con control de glucosa. Crónica o de duración desconocida: bajar hasta <strong>0.5 mmol/L por hora y 10 al día</strong>. Aguda (menos de 48 horas) con síntomas: más rápido al inicio y en terapia intensiva. Deficiencia conocida que orina diluido: desmopresina 1 a 2 µg.',
      criterios_uci: 'Sodio de 160 o más, convulsión, coma o choque.',
      criterios_tips: 'El límite de 10 viene de niños; en adultos el respaldo es débil. En un estudio de más de 4000 adultos, quienes se corrigieron más rápido murieron menos, aunque eso no prueba la causa. <strong>Quedarse corto tampoco es seguro.</strong> Si bajó de más, no hace falta volver a subirlo.',
      criterios_trasplante: 'Averiguar por qué no bebió y dejar resuelto el acceso al agua.',
      pronostico: 'Mortalidad alta, sobre todo por la enfermedad de fondo.',
      algoritmo: ['¿Choque? Isotónico', 'Osmolalidad de la orina', 'Calcular el déficit', 'Agua enteral o glucosado', 'Sumar las pérdidas', 'Sodio cada 4 horas']
    },
    {
      nombre: 'Sodio bajo por desmopresina', color: '#5b4a8a',
      definicion: 'El efecto adverso principal. El fármaco retiene agua aunque el sodio ya esté bajo.',
      fisiopatologia: 'En una persona sana, beber apaga la vasopresina. Con desmopresina ese apagador no existe.',
      epidemiologia: '27 % tiene un sodio de 131 a 134 en algún control, y 15 % llega a <strong>130 o menos</strong>.',
      factores_riesgo: ['Edad avanzada', 'Mujer', 'Inicio o aumento reciente', 'Beber sin sed', 'Suero hipotónico', 'Diagnóstico equivocado: polidipsia primaria'],
      clinica: 'Dolor de cabeza, náusea, hinchazón, aumento de peso. Después, confusión y convulsión.',
      criterios_dx: 'Sodio menor de 135 en quien usa desmopresina, con orina concentrada. Preguntar cuánto bebe y la hora de la última dosis.',
      laboratorio: 'Sodio de inmediato y <strong>cada 2 a 4 horas</strong> al corregir. Osmolalidad de la orina y volumen cada hora: si de pronto orina mucho y claro, el sodio va a subir rápido.',
      dx_diferencial: 'Falta de cortisol o de hormona tiroidea, tiazidas, vómito. En los primeros 14 días tras cirugía: segunda fase.',
      tx_medico: 'Leve: restringir líquidos y ajustar la dosis con endocrinología. Prevención: beber con sed y <strong>una pausa semanal</strong>.',
      tx_farmacologico: '<strong>Uso crónico: no suspenderla de golpe.</strong> Al irse el efecto sale toda el agua junta y el sodio sube demasiado rápido. Con síntomas graves: <strong>salina al 3 %, bolo de 100 a 150 mL</strong>, y no subir más de <strong>8 mmol/L en 24 horas</strong>.',
      criterios_uci: 'Convulsión, coma o vómito con sodio menor de 125.',
      criterios_tips: 'Son dos escenarios opuestos. <strong>Uso crónico: se mantiene</strong> y se corrige con cuidado. <strong>Segunda fase tras cirugía: se detiene</strong>, porque el cuerpo está soltando su propia hormona.',
      criterios_trasplante: 'Sodio a los pocos días de cualquier ajuste. Repasar la pausa semanal.',
      pronostico: 'Bueno si se detecta. La corrección excesiva puede dejar daño permanente.',
      algoritmo: ['Sodio ya', '¿Convulsiona? Salina al 3 %', '¿Cirugía reciente?', 'Crónico: no suspender', 'Restringir líquidos', 'Máximo 8 en 24 horas']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres errores repetidos: omitir la desmopresina porque «no es urgente», dar desmopresina sin saber si el paciente solo bebe de más y dejar en ayuno, sin suero adecuado, a quien no concentra la orina.',
    parametros: [
      'Volumen de orina: cada hora en el posoperatorio, por turno en los demás',
      'Sodio cada 4, 12 o 24 horas según el riesgo',
      'Peso diario, a la misma hora',
      'Lo que bebe y el suero que recibe',
      'Sed del 1 al 10',
      'Hora de la última desmopresina',
      'Dolor de cabeza, náusea o cambio de conducta'
    ],
    criterios_uci_general: 'Sodio de 160 o más, o menor de 125 con síntomas; convulsión, coma, choque o poliuria masiva en quien no puede beber.',
    criterios_tips_general: 'Endocrinología en toda deficiencia hospitalizada. Nefrología si es resistencia. Psiquiatría antes de tocar el litio y en la polidipsia con psicosis.',
    criterios_trasplante_general: 'Al alta: nombre correcto del diagnóstico, dosis y vía de la desmopresina, qué hacer con vómito o ayuno, y fecha del próximo sodio.',
    prevencion: '<strong>Escribir «deficiencia de vasopresina», no «DI».</strong> <strong>Desmopresina disponible las 24 horas</strong> en el piso. <strong>Beber solo con sed.</strong> <strong>Con vómito o diarrea, acudir temprano</strong>: no retiene ni el agua ni la tableta.'
  }
};

export const compCites = {
  'Poliuria: confirmarla antes de estudiarla': { definicion: [1, 5], epidemiologia: [2], factores_riesgo: [1], criterios_dx: [1, 2], laboratorio: [1, 5], dx_diferencial: [1, 2], tx_farmacologico: [1] },
  'Diuresis osmótica: cuando salen solutos': { epidemiologia: [1, 8], factores_riesgo: [1, 8], clinica: [8], criterios_dx: [8], laboratorio: [8], tx_farmacologico: [1, 8] },
  'Restricción de agua: cómo se hace y se lee': { fisiopatologia: [2], epidemiologia: [1, 4], criterios_dx: [1, 4], laboratorio: [1, 2, 5], dx_diferencial: [1, 2], tx_medico: [2], tx_farmacologico: [10], criterios_uci: [2], criterios_tips: [1] },
  'Copeptina: qué cifra decide': { definicion: [1, 4], epidemiologia: [7], factores_riesgo: [1, 4], clinica: [1, 4], criterios_dx: [1, 6, 7], laboratorio: [1, 4], dx_diferencial: [1, 4], tx_medico: [1, 5], tx_farmacologico: [1, 4] },
  'Deficiencia de vasopresina: buscar la causa': { fisiopatologia: [3], epidemiologia: [2, 5], factores_riesgo: [1, 5], criterios_dx: [1, 5], laboratorio: [1, 2], dx_diferencial: [2], tx_farmacologico: [1, 2, 3], criterios_tips: [2, 3], pronostico: [4] },
  'Desmopresina: empezar y ajustar': { fisiopatologia: [2, 4], epidemiologia: [2, 4], factores_riesgo: [1, 2], criterios_dx: [1], laboratorio: [1, 4], tx_medico: [4, 5], tx_farmacologico: [4, 5] },
  'Resistencia a la vasopresina': { fisiopatologia: [1, 8], epidemiologia: [1, 11], factores_riesgo: [1, 8], clinica: [16], criterios_dx: [1, 5, 10], laboratorio: [1, 8], tx_medico: [10], tx_farmacologico: [1, 8, 10], criterios_tips: [10], pronostico: [10] },
  'Litio y poliuria': { fisiopatologia: [1, 11], epidemiologia: [12], factores_riesgo: [11, 12], criterios_dx: [11, 12], laboratorio: [11, 12], tx_medico: [11, 12], tx_farmacologico: [11, 12], pronostico: [12] },
  'Polidipsia primaria': { epidemiologia: [14], factores_riesgo: [1, 14], clinica: [14], criterios_dx: [1, 5], laboratorio: [14], dx_diferencial: [1, 4], tx_medico: [1, 14], tx_farmacologico: [14, 15], pronostico: [14] },
  'Poliuria en el embarazo': { definicion: [2], fisiopatologia: [2], criterios_dx: [2], laboratorio: [2], tx_farmacologico: [2, 13], criterios_tips: [2, 13], criterios_trasplante: [2] },
  'Tras cirugía de hipófisis: las tres fases': { fisiopatologia: [2, 13], epidemiologia: [13], clinica: [2, 13], criterios_dx: [2, 13], laboratorio: [2, 13], dx_diferencial: [2, 13], tx_medico: [2], tx_farmacologico: [2, 13, 16], criterios_trasplante: [2], pronostico: [13] },
  'Deficiencia sin sed': { fisiopatologia: [1], epidemiologia: [18], factores_riesgo: [1, 18], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 16] },
  'En el hospital con deficiencia ya conocida': { epidemiologia: [17], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], dx_diferencial: [1, 4], tx_medico: [3], tx_farmacologico: [3], criterios_uci: [3], pronostico: [3, 17] },
  'Sodio alto: reponer agua sin correr': { fisiopatologia: [8], epidemiologia: [8], criterios_dx: [8], laboratorio: [3, 8], tx_medico: [3, 4, 8], tx_farmacologico: [3, 4, 8], criterios_tips: [8, 9], pronostico: [8, 9] },
  'Sodio bajo por desmopresina': { fisiopatologia: [4, 5], epidemiologia: [16], factores_riesgo: [1], clinica: [4, 5], criterios_dx: [5, 16], laboratorio: [5], tx_medico: [4, 5], tx_farmacologico: [5], criterios_tips: [2, 5, 13] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Duerme con una jarra junto a la cama', p: 'Deficiencia de vasopresina', desc: 'Beber de noche pesa más que orinar de noche.' },
  { s: 'Recuerda el día exacto en que empezó la sed', p: 'Deficiencia de vasopresina', desc: 'El inicio súbito es típico. Pedir resonancia.' },
  { s: 'Va diez veces al baño y orina poco cada vez', p: 'No es poliuria', desc: 'Pensar en vejiga, próstata o infección.' },
  { s: 'Empezó a orinar a chorros tras la hidrocortisona', p: 'Deficiencia que estaba oculta', desc: 'Sin cortisol no se elimina bien el agua.' },
  { s: 'Toma litio y lleva siempre una botella', p: 'Resistencia a la vasopresina', desc: 'Orina de 24 horas, litio, calcio y creatinina.' },
  { s: 'Vaso en la mano, psicosis y sodio de 128', p: 'Polidipsia primaria', desc: 'Peso en la mañana y en la tarde. No dar desmopresina.' },
  { s: 'Sodio de 158, despierto y sin pedir agua', p: 'Deficiencia sin sed', desc: 'Buscar lesión del hipotálamo.' },
  { s: 'Día 7 de la cirugía, náusea y dolor de cabeza', p: 'Segunda fase', desc: 'Sodio urgente y detener la desmopresina.' }
];

export const escalaRefs = {
  '¿Es poliuria, y de qué tipo? (calculadora disponible)': [1, 2, 8],
  'Restricción de agua y copeptina (calculadora disponible)': [1, 5, 7],
  'Sodio alto: agua que falta (calculadora disponible)': [3, 4, 8]
};
export const escalaCalc = {
  '¿Es poliuria, y de qué tipo? (calculadora disponible)': 'poliuriaTipo',
  'Restricción de agua y copeptina (calculadora disponible)': 'pruebaVasopresina',
  'Sodio alto: agua que falta (calculadora disponible)': 'aguaHipernatremia'
};

export const compGroups = [
  { title: 'Ordenar la poliuria', items: ['Poliuria: confirmarla antes de estudiarla', 'Diuresis osmótica: cuando salen solutos', 'Restricción de agua: cómo se hace y se lee', 'Copeptina: qué cifra decide'] },
  { title: 'Falta la hormona', items: ['Deficiencia de vasopresina: buscar la causa', 'Desmopresina: empezar y ajustar', 'Poliuria en el embarazo'] },
  { title: 'Falla el riñón o sobra el agua', items: ['Resistencia a la vasopresina', 'Litio y poliuria', 'Polidipsia primaria'] },
  { title: 'Donde está el peligro', items: ['Tras cirugía de hipófisis: las tres fases', 'Deficiencia sin sed', 'En el hospital con deficiencia ya conocida', 'Sodio alto: reponer agua sin correr', 'Sodio bajo por desmopresina'] }
];

export const complicacionesIntro = 'Quince fichas en cuatro grupos. Si solo hay tiempo para dos: «Poliuria: confirmarla antes de estudiarla» y «En el hospital con deficiencia ya conocida».';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Empieza por una orina de 24 horas. Sin volumen y osmolalidad, todo lo demás es adivinar.';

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
  root: { title: '¿Qué sale en la orina?', color: '#3d6a7a', target: 'definicion' },
  branches: [
    { title: 'Agua', sub: '300 mOsm/kg o menos', color: '#3d6a7a', target: 'diagnostico', leaves: [
      { title: 'Falta la hormona', sub: 'Deficiencia: desmopresina', color: '#7a4a63', target: 'complicaciones' },
      { title: 'El riñón no obedece', sub: 'Litio, calcio, potasio', color: '#4a5a6b', target: 'complicaciones' },
      { title: 'Bebe de más', sub: 'Sin desmopresina', color: '#b0792e', target: 'complicaciones' }
    ] },
    { title: 'Solutos', sub: 'Más de 1000 mOsm al día', color: '#a8562a', target: 'clasificacion', leaves: [
      { title: 'Glucosa, urea, sal', sub: 'Quitar la causa', color: '#a8562a', target: 'complicaciones' }
    ] },
    { title: '¿Puede beber?', sub: 'Ayuno, sedación, sin sed', color: '#8c2e3a', target: 'seguimiento', leaves: [
      { title: 'No puede', sub: 'Sodio, agua y desmopresina hoy', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2, 4, 5], laboratorio: [1, 4, 5, 8], no_invasivos: [1, 4, 7], imagen: [1, 2, 5] };
export const clasificacionCite = [1, 2, 8];
export const seguimientoCite = [2, 3, 16];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Dos figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab', MORADO = '#8d7bab';
const caja = (x, y, w, t, l1, l2, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="80" rx="8" fill="${color}" opacity="0.18" stroke="${color}" stroke-width="2"/>
  <text x="${x + w / 2}" y="${y + 25}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="${x + w / 2}" y="${y + 47}" text-anchor="middle" font-size="13" fill="var(--ink)">${l1}</text>
  <text x="${x + w / 2}" y="${y + 66}" text-anchor="middle" font-size="13" fill="var(--ink)">${l2}</text>`;
const linea = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="var(--ink-dim)" stroke-width="2" fill="none"/>`;
const fase = (i, n, cuando, t, l1, l2, color) => {
  const y = 8 + i * 104;
  return `
  <rect x="4" y="${y}" width="128" height="92" rx="8" fill="${color}" opacity="0.3" stroke="${color}" stroke-width="2"/>
  <text x="68" y="${y + 36}" text-anchor="middle" font-size="18" font-weight="700" fill="var(--ink)">${n}</text>
  <text x="68" y="${y + 62}" text-anchor="middle" font-size="13.5" fill="var(--ink)">${cuando}</text>
  <rect x="140" y="${y}" width="336" height="92" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <text x="154" y="${y + 28}" font-size="16" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="154" y="${y + 53}" font-size="13.5" fill="var(--ink)">${l1}</text>
  <text x="154" y="${y + 75}" font-size="13.5" font-weight="700" fill="var(--ink)">${l2}</text>`;
};
export const figuras = {
  'camino-poliuria': {
    titulo: 'De la queja al diagnóstico',
    fuente: 'Newell-Price y colaboradores, 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 404" role="img" aria-labelledby="pol-title pol-desc">
      <title id="pol-title">Camino diagnóstico de la poliuria</title>
      <desc id="pol-desc">Primero, orina de 24 horas: 3 litros o más, o más de 40 mililitros por kilo. Si la osmolalidad es de 800 o más salen solutos. Si es de 300 o menos sale agua, y hay tres causas: deficiencia de vasopresina, resistencia a la vasopresina y polidipsia primaria. Entre 300 y 800 puede ser una forma parcial.</desc>
      ${caja(80, 4, 320, 'Orina de 24 horas', '3 litros o más, o más de 40 mL por kg', 'Si es menos: buscar en la vejiga', AZUL)}
      ${linea(160, 84, 120, 112)}${linea(320, 84, 360, 112)}
      ${caja(4, 114, 232, '300 o menos: agua', 'Orina diluida', 'Entre 300 y 800: ¿parcial?', VERDE)}
      ${caja(244, 114, 232, '800 o más: solutos', 'Glucosa, urea, sal, manitol', 'Quitar la causa', AMBAR)}
      ${linea(80, 194, 78, 248)}${linea(120, 194, 238, 248)}${linea(160, 194, 398, 248)}
      <text x="468" y="222" text-anchor="end" font-size="13.5" font-weight="700" fill="var(--ink)">Restricción o copeptina</text>
      ${caja(4, 250, 150, 'Deficiencia', 'Falta la hormona', 'Sube con desmopr.', MORADO)}
      ${caja(163, 250, 150, 'Resistencia', 'El riñón no obedece', 'No responde', AZUL)}
      ${caja(322, 250, 154, 'Polidipsia', 'Bebe de más', 'Sodio normal o bajo', AMBAR)}
      <text x="79" y="352" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">Desmopresina</text>
      <text x="238" y="352" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">Menos sal, tiazida</text>
      <text x="399" y="352" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">Reducir el agua</text>
      <text x="240" y="390" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Osmolalidad de la orina en mOsm/kg</text>
    </svg>`
  },
  'tres-fases': {
    titulo: 'Las tres fases tras la cirugía',
    fuente: 'Almalki y colaboradores, 2021 (dibujo propio). Los días son aproximados y la mayoría solo tiene la primera fase.',
    html: `<svg viewBox="0 0 480 346" role="img" aria-labelledby="fas-title fas-desc">
      <title id="fas-title">Respuesta de tres fases tras cirugía de hipófisis</title>
      <desc id="fas-desc">Primera fase, días 1 a 7: falta vasopresina, orina abundante y sodio alto; desmopresina en dosis sueltas. Segunda fase, desde el día 7 u 8 y hasta por 14 días: sobra vasopresina, poca orina y sodio bajo; detener la desmopresina y restringir líquidos. Tercera fase, después: vuelve a faltar y puede ser permanente; desmopresina de base.</desc>
      ${fase(0, '1', 'Días 1 a 7', 'Falta vasopresina', 'Mucha orina clara, el sodio sube', 'Desmopresina en dosis sueltas', AZUL)}
      ${fase(1, '2', 'Desde el día 7', 'Se suelta la que quedaba', 'Poca orina, el sodio baja (2 a 14 días)', 'Detener desmopresina y restringir agua', ROJO)}
      ${fase(2, '3', 'Después', 'Se agotó la reserva', 'Regresa la orina abundante', 'Desmopresina de base', MORADO)}
      <text x="240" y="336" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Pedir sodio hacia el día 7, aunque esté en casa</text>
    </svg>`
  }
};
