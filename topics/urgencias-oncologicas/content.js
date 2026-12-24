// topics/urgencias-oncologicas/content.js - Lisis tumoral, compresión medular y síndrome de vena cava superior: reconocer, primeras horas y a quién llamar.
// La neutropenia febril está en `infecciones-neutropenico-trasplantado`; la hipercalcemia, en `metabolismo-oseo-mineral`; la hipertensión intracraneal, en `neoplasias-snc-hipertension-intracraneal`.
// El detalle por tumor está en `leucemia-aguda`, `linfomas`, `leucemia-linfocitica-cronica` y `nodulo-cancer-pulmon`.
// Fuentes (los números son los de bibliografia[]):
//   [1] Perissinotti 2023, consenso Delphi de EUA, PDF de Bibliografia/: tablas 1, 3 y 4. Lo financió Sanofi, que vende rasburicasa.
//   [2] Lupușoru 2022, texto completo: criterios de Cairo-Bishop (tabla 1) y ajustes de Howard. [3] Akanda 2023, texto completo.
//   [4] CEPO de Quebec 2012, [5] ASTRO 2024 y [13] Patchell 2005: SOLO EL RESUMEN. [6] Cochrane 2015 y [7] SCORAD 2019: resumen estructurado.
//   [8] Skeoch 2017, texto completo. [9] Lee 2021: tabla 1, puntos de la escala SINS.
//   [10] Patriarcheas 2022, texto completo: tabla 2, grados de Yu. [11] Aung 2022, metaanálisis, resumen. [12] Shah 2023: marcapasos y corticoides.
// NICE NG234 (compresión medular) está en Bibliografia/ y NO se usó: sus términos piden permiso para este uso.
// Discrepancias que el tema dice en voz alta:
//   - Rasburicasa preventiva en el adulto de alto riesgo: la guía británica, citada en [2], la da a todos (3 mg); [1] la reserva para casos seleccionados. `leucemia-aguda` y `linfomas` la dan en riesgo alto.
//   - Diálisis por fósforo: [2] la indica con producto calcio por fósforo >70; [1] no la usa por el fósforo solo.
//   - Dexametasona: `linfomas` dice "dosis altas"; [4], [6] y [8] apoyan 16 mg al día y desaconsejan los bolos de 96 a 100 mg.
//   - Gluconato de calcio: [1] da 1 g en 30 minutos; `sodio-potasio-acido-base` da 30 mL al 10 % en 10 minutos si hay cambios en el electrocardiograma.
//   - Tabla 1 de [1]: dos renglones de LLC con venetoclax se enciman (ganglio de 5 a <10 cm con linfocitos altos sale intermedio y alto). Se toma el más prudente.
//   - Tabla 1 de [2]: imprime el potasio en mg/dL; son mmol/L, como en [1].

export const meta = {
  id: 'urgencias-oncologicas',
  titulo: 'Urgencias oncológicas',
  accent: '#7a2e3d'
};

export const definicionText = `<p style="margin:0 0 14px;">Tres urgencias del cáncer que el internista ve primero. En la <strong>lisis tumoral</strong>, el tumor se rompe de golpe y vacía potasio, fósforo y ácido úrico en la sangre. En la <strong>compresión medular</strong>, una metástasis aprieta la médula. En el <strong>síndrome de vena cava superior</strong>, la sangre de la cabeza y los brazos no puede volver al corazón.</p>
<p style="margin:0 0 14px;">No todas corren igual. La lisis tumoral se <strong>previene antes</strong> de la quimioterapia. La compresión medular se trata <strong>el mismo día</strong>: quien llega caminando suele seguir caminando. La vena cava superior asusta, pero casi siempre <strong>da tiempo a tomar una biopsia</strong>.</p>
<p style="margin:0;">Las dos últimas pueden ser el primer aviso de un cáncer que nadie conocía.</p>`;
export const definicionCite = [1, 3, 10];

export const bibliografia = [
  'Perissinotti AJ, Bishop MR, Bubalo J, Geyer MB, Goodrich A, Howard SC, et al. Expert consensus guidelines for the prophylaxis and management of tumor lysis syndrome in the United States: results of a modified Delphi panel. Cancer Treat Rev. 2023;120:102603. doi:10.1016/j.ctrv.2023.102603',
  'Lupușoru G, Ailincăi I, Frățilă G, Ungureanu O, Andronesi A, Lupușoru M, et al. Tumor lysis syndrome: an endless challenge in onco-nephrology. Biomedicines. 2022;10(5):1012. doi:10.3390/biomedicines10051012',
  'Akanda ZZ, McKay MJ. Narrative review: diagnosing and managing malignant epidural spinal cord compression: an evidence-based approach. Ann Transl Med. 2023;11(11):386. doi:10.21037/atm-22-3076',
  'L\'Espérance S, Vincent F, Gaudreault M, Ouellet JA, Li M, Tosikyan A, et al. Treatment of metastatic spinal cord compression: CEPO review and clinical recommendations. Curr Oncol. 2012;19(6):e478-e490. doi:10.3747/co.19.1128',
  'Alcorn S, Cortés ÁA, Bradfield L, Brennan M, Dennis K, Diaz DA, et al. External beam radiation therapy for palliation of symptomatic bone metastases: an ASTRO clinical practice guideline. Pract Radiat Oncol. 2024;14(5):377-397. doi:10.1016/j.prro.2024.04.018',
  'George R, Jeba J, Ramkumar G, Chacko AG, Tharyan P. Interventions for the treatment of metastatic extradural spinal cord compression in adults. Cochrane Database Syst Rev. 2015;2015(9):CD006716. doi:10.1002/14651858.CD006716.pub3',
  'Hoskin PJ, Hopkins K, Misra V, Holt T, McMenemin R, Dubois D, et al. Effect of single-fraction vs multifraction radiotherapy on ambulatory status among patients with spinal canal compression from metastatic cancer: the SCORAD randomized clinical trial. JAMA. 2019;322(21):2084-2094. doi:10.1001/jama.2019.17913',
  'Skeoch GD, Tobin MK, Khan S, Linninger AA, Mehta AI. Corticosteroid treatment for metastatic spinal cord compression: a review. Global Spine J. 2017;7(3):272-279. doi:10.1177/2192568217699189',
  'Lee CH, Hong JT, Lee SH, Yi S, Sohn MJ, Kim SH, et al. Is the Spinal Instability Neoplastic Score accurate and reliable in predicting vertebral compression fractures for spinal metastasis? A systematic review and qualitative analysis. J Korean Neurosurg Soc. 2021;64(1):4-12. doi:10.3340/jkns.2020.0105',
  'Patriarcheas V, Grammoustianou M, Ptohis N, Thanou I, Kostis M, Gkiozos I, et al. Malignant superior vena cava syndrome: state of the art. Cureus. 2022;14(1):e20924. doi:10.7759/cureus.20924',
  'Aung EY, Khan M, Williams N, Raja U, Hamady M. Endovascular stenting in superior vena cava syndrome: a systematic review and meta-analysis. Cardiovasc Intervent Radiol. 2022;45(9):1236-1254. doi:10.1007/s00270-022-03178-z',
  'Shah RP, Bolaji O, Duhan S, Ariaga AC, Keisham B, Paul T, et al. Superior vena cava syndrome: an umbrella review. Cureus. 2023;15(7):e42227. doi:10.7759/cureus.42227',
  'Patchell RA, Tibbs PA, Regine WF, Payne R, Saris S, Kryscio RJ, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer: a randomised trial. Lancet. 2005;366(9486):643-648. doi:10.1016/S0140-6736(05)66954-1'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que cuenta el paciente',
      tituloB: 'Lo que hay que explorar',
      compensada: 'Lisis: náusea, calambres, hormigueo, palpitaciones u orina escasa, en los días que siguen a la quimioterapia o antes de ella. Médula: dolor de espalda nuevo, peor de noche o acostado, piernas débiles, problemas para orinar. Vena cava: cara y cuello hinchados, cabeza pesada, falta de aire, peor al inclinarse.',
      descompensada: 'Lisis: ritmo cardiaco, tetania, diuresis y volumen. Médula: marcha, fuerza, nivel sensitivo, tono anal y vejiga llena; percutir la columna. Vena cava: venas dilatadas en cuello y tórax, edema de brazos, estridor, estado de alerta y presión arterial.'
    },
    laboratorio: [
      { prueba: 'Potasio, fósforo, calcio y ácido úrico', utilidad: 'Antes de la quimioterapia en todo paciente con riesgo de lisis, y después cada 4 a 24 horas según el riesgo.' },
      { prueba: 'Creatinina, nitrógeno ureico y diuresis', utilidad: 'El daño renal convierte la lisis de laboratorio en lisis clínica.' },
      { prueba: 'Deshidrogenasa láctica y biometría', utilidad: 'Estiman la carga del tumor. Más de 2 veces lo normal o leucocitos altos suben el riesgo.' },
      { prueba: 'Glucosa', utilidad: 'Antes y durante la dexametasona.' },
      { prueba: 'Marcadores tumorales y electroforesis', utilidad: 'Si el cáncer aún no se conoce. No deben retrasar la imagen ni el tratamiento.' }
    ],
    no_invasivos: [
      { metodo: 'Criterios de Cairo-Bishop (calculadora disponible)', interpretacion: 'Dos o más: ácido úrico alto, potasio alto, fósforo alto o calcio bajo.', cutoff: 'Úrico 8 mg/dL, potasio 6 mmol/L, fósforo 4,5 mg/dL, calcio 7 mg/dL' },
      { metodo: 'Riesgo de lisis tumoral (calculadora disponible)', interpretacion: 'Depende del tumor, su tamaño, el tratamiento y el riñón.', cutoff: 'Bajo <1 %, intermedio 1 a 5 %, alto >5 %' },
      { metodo: 'Escala SINS de inestabilidad (calculadora disponible)', interpretacion: 'Dice si la columna aguanta el peso.', cutoff: '7 o más: opinión de cirugía de columna' },
      { metodo: 'Gravedad de la obstrucción de vena cava (calculadora disponible)', interpretacion: 'De 0 a 5. Separa lo urgente de lo que puede esperar la biopsia.', cutoff: 'Grado 4: amenaza la vida' },
      { metodo: 'Electrocardiograma', interpretacion: 'Con potasio de 6 mmol/L o más, y con daño renal por lisis.', cutoff: 'Monitor continuo' }
    ],
    imagen: [
      { modalidad: 'Resonancia de toda la columna', hallazgos: 'El estudio de elección en la compresión medular. Hasta en 30 % hay más de un nivel comprimido.' },
      { modalidad: 'Tomografía con contraste del tórax', hallazgos: 'El estudio más útil en la vena cava superior: muestra el sitio, las colaterales y si la causa es masa o trombo.' },
      { modalidad: 'Radiografía de tórax', hallazgos: 'Mediastino ancho, masa o derrame. Orienta, pero no confirma.' },
      { modalidad: 'Ultrasonido Doppler de brazos', hallazgos: 'Busca trombo en las venas subclavia, axilar y braquiocefálica, sobre todo si hay catéter. La vena cava no se ve.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Lo que manda es <strong>cuánto tiempo hay</strong>. <strong>Minutos:</strong> potasio alto con cambios en el electrocardiograma; estridor o confusión por obstrucción de la vena cava. <strong>Horas:</strong> compresión medular con debilidad; lisis con daño renal. <strong>Días:</strong> vena cava superior sin edema laríngeo ni cerebral, donde primero se obtiene la biopsia.',
    escalas: [
      { nombre: 'Cairo-Bishop: lisis de laboratorio (calculadora disponible)', componentes: 'Ácido úrico · potasio · fósforo · calcio', formula: 'Dos o más en 24 horas: úrico ≥8 mg/dL, potasio ≥6 mmol/L, fósforo ≥4,5 mg/dL, calcio ≤7 mg/dL. También un cambio de 25 %, si el valor queda fuera de lo normal o da síntomas.', interpretacion: 'En la primera semana de tratamiento. También puede estar presente desde el diagnóstico.' },
      { nombre: 'Cairo-Bishop: lisis clínica (calculadora disponible)', componentes: 'Lisis de laboratorio · órgano dañado', formula: 'Lisis de laboratorio más uno: daño renal, arritmia, convulsión, hipocalcemia con síntomas o muerte súbita.', interpretacion: 'Es la que mata. Vigilancia con monitor y nefrología.' },
      { nombre: 'Riesgo de lisis antes de tratar (calculadora disponible)', componentes: 'Tumor · tamaño · leucocitos · riñón', formula: 'Alto: Burkitt, leucemia linfoblástica con ≥100 000 leucocitos, mieloide con ≥25 000, linfoma voluminoso con deshidrogenasa alta. Bajo: la mayoría de los tumores sólidos.', interpretacion: 'El nivel decide el agua, los fármacos y cada cuánto se toman muestras.' },
      { nombre: 'SINS (calculadora disponible)', componentes: 'Sitio · dolor · lesión · alineación · colapso · elementos posteriores', formula: 'Suma de 0 a 18.', interpretacion: '0 a 6: estable. 7 a 12: posible inestabilidad. 13 a 18: inestable.' },
      { nombre: 'Grados de la vena cava superior (calculadora disponible)', componentes: 'Edema · laringe · cerebro · circulación', formula: '0: sin síntomas. 1: edema o plétora. 2: con molestia al tragar, toser o ver. 3: edema cerebral o laríngeo leve a moderado. 4: confusión, estridor o choque. 5: muerte.', interpretacion: 'La mitad de los casos es grado 2. Solo cerca de 5 % es grado 4.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Lisis tumoral: reconocerla', color: '#8a5a1f',
      figura: 'lisis',
      definicion: 'Muchas células del tumor mueren a la vez y vacían su contenido en la sangre, más rápido de lo que el riñón puede eliminar.',
      fisiopatologia: 'El potasio daña el ritmo del corazón. El fósforo se une al calcio y lo baja. El ácido úrico y el fosfato de calcio se depositan en los túbulos del riñón. Con el riñón dañado, todo sube más.',
      epidemiologia: 'Suele aparecer de 12 a 72 horas después de iniciar la quimioterapia. También ocurre sola, antes de cualquier tratamiento.',
      clinica: 'Náusea, vómito, cansancio, calambres, hormigueo o tetania. Después: poca orina, arritmia, convulsión o muerte súbita. Al principio puede no haber síntomas.',
      criterios_dx: 'De laboratorio: dos o más en 24 horas entre ácido úrico ≥8 mg/dL, potasio ≥6 mmol/L, fósforo ≥4,5 mg/dL y calcio ≤7 mg/dL. Clínica: lo anterior más daño renal, arritmia, convulsión o hipocalcemia con síntomas.',
      laboratorio: 'Potasio, fósforo, calcio, ácido úrico, creatinina, nitrógeno ureico y deshidrogenasa láctica. Medir también el calcio ionizado.',
      complementarios: 'Electrocardiograma. Monitor continuo con potasio de 6 mmol/L o más, o con daño renal.',
      dx_diferencial: 'Sepsis, obstrucción urinaria, deshidratación o fármacos que dañan el riñón. Las alteraciones deben ocurrir juntas: un calcio bajo aislado puede ser por sepsis. La muestra hemolizada sube el potasio.',
      tx_medico: 'Si cumple criterios, tratar de inmediato aunque se vea bien. Avisar a nefrología cuando haya daño renal o el potasio no baje.',
      pronostico: 'La arritmia aumenta la mortalidad: 32 % contra 21 % en pacientes hospitalizados con lisis. El error común es pedir electrolitos sin fósforo ni ácido úrico.',
      algoritmo: ['Tumor de riesgo o quimioterapia reciente', 'Úrico, potasio, fósforo, calcio y creatinina', '¿Dos o más alterados en 24 horas?', 'Electrocardiograma', '¿Riñón, corazón o convulsión? Es clínica', 'Tratar ya y repetir en 4 a 6 horas']
    },
    {
      nombre: 'Lisis tumoral: quién tiene riesgo', color: '#6b5a2e',
      definicion: 'El riesgo se calcula antes de la primera dosis. Depende del tumor, de cuánto hay, de qué tan sensible es al tratamiento y del riñón.',
      epidemiologia: 'En leucemia aguda y linfoma no Hodgkin, cerca de 19 % tiene lisis de laboratorio y 5 % lisis clínica.',
      factores_riesgo: ['Tumor voluminoso o de más de 10 cm', 'Leucocitos mayores de 25 000', 'Deshidrogenasa láctica mayor de 2 veces lo normal', 'Ácido úrico mayor de 7,5 mg/dL antes de tratar', 'Filtrado menor de 90, y más si es menor de 30', 'Deshidratación o hipotensión', 'Tumor en médula ósea, hígado, bazo o riñón', 'Edad mayor de 65 años'],
      criterios_dx: 'Alto (>5 %): Burkitt; leucemia linfoblástica con ≥100 000 leucocitos; mieloide con ≥25 000; crisis blástica; linfoma difuso B voluminoso con deshidrogenasa alta. Intermedio (1 a 5 %): las demás leucemias agudas, linfomas agresivos, células germinales y pulmón de células pequeñas. Bajo (<1 %): Hodgkin, folicular, mieloma y la mayoría de los tumores sólidos.',
      laboratorio: 'Basales en todos, también con riesgo bajo: potasio, fósforo, calcio, ácido úrico, creatinina y deshidrogenasa láctica.',
      dx_diferencial: 'Riesgo bajo no es riesgo cero. Hay casos descritos en cáncer de colon, riñón y leucemia crónica con tratamientos dirigidos.',
      tx_medico: 'Repetir el cálculo si cambia el tratamiento. Venetoclax en leucemia linfocítica crónica es el que más preocupa: por eso se sube la dosis poco a poco.',
      criterios_uci: 'Ingreso para tratar: riesgo alto o lisis ya presente. Con riesgo intermedio se decide por persona, según distancia, laboratorio disponible y apoyo en casa.',
      pronostico: 'Quien empieza en riesgo bajo o intermedio y sube el ácido úrico se trata como riesgo alto.',
      algoritmo: ['Tipo de tumor y leucocitos', 'Tamaño y deshidrogenasa láctica', 'Riñón y ácido úrico', 'Asignar nivel: bajo, intermedio o alto', 'Escribir el plan antes de la primera dosis']
    },
    {
      nombre: 'Lisis tumoral: prevenirla', color: '#3f6b52',
      definicion: 'Agua suficiente, un fármaco que baje el ácido úrico y muestras a tiempo. Se empieza antes de la quimioterapia.',
      criterios_dx: 'Todo paciente con riesgo intermedio o alto. Con riesgo bajo bastan líquidos por la boca y análisis diarios.',
      laboratorio: 'Riesgo bajo: una vez al día. Intermedio: cada 8 a 12 horas; el consenso no logró acuerdo. Alto: cada 6 horas. Revisar la hidratación cada 6 a 8 horas.',
      tx_medico: 'Líquidos: 2 a 3 L/m² al día, por la boca en riesgo bajo e intravenosos en intermedio y alto, hasta el día siguiente del tratamiento. Meta de orina: 80 a 100 mL/m² por hora. Suspender antiinflamatorios, inhibidores de la enzima convertidora y antagonistas de angiotensina. Evitar contraste y alimentos ricos en potasio.',
      tx_farmacologico: 'Alopurinol 2 a 3 días antes, si se puede; como mínimo, 24 horas. No retrasar un tratamiento urgente por esperar. Rasburicasa en casos seleccionados: ácido úrico mayor de 7,5 mg/dL con riesgo alto, creatinina en ascenso, tumor voluminoso o leucemia con leucocitos muy altos.',
      dx_diferencial: 'Las guías no coinciden. La británica da rasburicasa preventiva a todo adulto de riesgo alto. El consenso estadounidense de 2023 la reserva para casos seleccionados.',
      criterios_tips: 'No alcalinizar la orina: favorece los depósitos de fosfato de calcio. No dar calcio preventivo.',
      pronostico: 'En insuficiencia cardiaca, oliguria o edema, el volumen se ajusta a la persona. La furosemida se usa cuando ya hay volumen suficiente y orina poco, o si se sobrecarga.',
      algoritmo: ['Nivel de riesgo', 'Líquidos antes de la primera dosis', 'Alopurinol, o rasburicasa si está indicada', 'Quitar fármacos que dañan el riñón o suben el potasio', 'Muestras según el riesgo', 'Seguir hasta que el tumor baje y los análisis sean normales']
    },
    {
      nombre: 'Lisis establecida: tratarla', color: '#8c2e3a',
      definicion: 'Lo primero es el potasio. Después, el volumen, el ácido úrico y el fósforo.',
      criterios_dx: 'Lisis de laboratorio o clínica, con o sin síntomas. El tratamiento se hace en el hospital.',
      laboratorio: 'Cada 4 a 6 horas: potasio, fósforo, calcio, ácido úrico y creatinina, hasta que se normalicen.',
      tx_medico: 'Bolo de solución salina y después 2 a 3 L/m² al día. No usar Ringer lactato, porque aporta potasio y calcio. Dieta sin exceso de fósforo ni potasio. Monitor si el potasio llega a 6 mmol/L.',
      tx_farmacologico: 'Potasio con cambios en el electrocardiograma: gluconato de calcio. Para bajarlo: 25 g de glucosa e insulina rápida 0,1 U/kg, máximo 10 U; salbutamol inhalado 10 mg si no cede. Bicarbonato solo con acidosis. Calcio bajo con síntomas: gluconato de calcio 1 g en 30 minutos, la menor dosis que los quite. Fósforo: quelante, como sevelámero 0,8 a 1,6 g con cada comida. Ácido úrico: rasburicasa.',
      tx_intervencionista: 'Diálisis: potasio que no cede, sobrecarga de líquidos o daño renal que empeora. Puede ser diaria o continua, porque el tumor sigue liberando fósforo y potasio. La diálisis peritoneal no es adecuada.',
      dx_diferencial: 'El fósforo solo divide a las fuentes: una propone dializar si el calcio por el fósforo pasa de 70; el consenso de 2023 espera a que haya otra razón.',
      criterios_uci: 'Arritmia, cambios en el electrocardiograma, convulsión, oliguria o necesidad de diálisis urgente.',
      criterios_tips: 'No tratar un calcio bajo sin síntomas: el calcio extra se deposita en riñón y corazón. La excepción es el potasio alto con cambios en el electrocardiograma.',
      pronostico: 'La dosis de calcio para proteger el corazón está en el tema de sodio, potasio y equilibrio ácido-base.',
      algoritmo: ['Electrocardiograma y monitor', 'Potasio: calcio si hay cambios, insulina con glucosa', 'Solución salina, no Ringer lactato', 'Rasburicasa, si no hay contraindicación', 'Calcio solo si hay síntomas', 'Llamar a nefrología temprano', 'Repetir análisis en 4 a 6 horas']
    },
    {
      nombre: 'Alopurinol y rasburicasa', color: '#5a4a7a',
      definicion: 'El alopurinol evita que se forme más ácido úrico. La rasburicasa destruye el que ya existe.',
      criterios_dx: 'Alopurinol: prevención en riesgo intermedio y alto. Rasburicasa: lisis establecida, o ácido úrico mayor de 7,5 mg/dL con riesgo alto, daño renal, tumor voluminoso o leucocitos muy altos.',
      laboratorio: 'Antes de la rasburicasa: glucosa-6-fosfato deshidrogenasa. Después: la muestra de ácido úrico viaja en hielo y se procesa en menos de 4 horas, porque el fármaco sigue actuando en el tubo y da valores falsamente bajos.',
      tx_farmacologico: 'Alopurinol: 200 a 400 mg/m² al día en 1 a 3 tomas, máximo 800 mg. Tarda de 24 a 72 horas. Rasburicasa en adultos: 3 mg en dosis única, en 30 minutos; repetir según el ácido úrico. La dosis de la etiqueta es 0,2 mg/kg al día hasta por 5 días. Baja el ácido úrico en 4 horas. Febuxostat: alternativa si hay alergia al alopurinol.',
      dx_diferencial: 'Ajuste renal del alopurinol: 200 a 300 mg al día con filtrado de 20 a 50; 100 a 200 mg con 10 a 20. Parte de los expertos no lo reduce en la lisis, porque el uso es corto.',
      criterios_tips: 'Rasburicasa contraindicada con deficiencia de glucosa-6-fosfato deshidrogenasa: causa hemólisis y metahemoglobinemia. Tampoco en embarazo, lactancia ni con reacción grave previa.',
      complementarios: 'El alopurinol sube los niveles de azatioprina y mercaptopurina: hay que bajarlas de 65 a 75 %. Vigilar exantema y fiebre: puede causar reacciones cutáneas graves.',
      tx_medico: 'Sin rasburicasa disponible: líquidos, alopurinol y nefrología desde el inicio. Decidir pronto si hay que trasladar.',
      pronostico: '3 mg no bastan para todos. Con peso de 100 kg o más, o ácido úrico mayor de 15 mg/dL, algunos expertos empiezan con 4,5 a 6 mg.',
      algoritmo: ['¿Prevenir o tratar?', 'Prevenir: alopurinol antes de la quimioterapia', 'Tratar: rasburicasa', 'Descartar deficiencia de la enzima', 'Medir ácido úrico en hielo', 'Repetir la dosis si vuelve a subir']
    },
    {
      nombre: 'Compresión medular: sospecharla', color: '#3d5a73',
      definicion: 'Una metástasis en la columna crece hacia el canal y comprime la médula o la cola de caballo.',
      fisiopatologia: 'El tumor o el hueso roto aprietan la médula y las venas que la rodean. Aparece edema, que es reversible. Si la presión sigue, la médula se infarta.',
      epidemiologia: 'Ocurre en 5 a 10 % de las personas con cáncer. Pulmón, mama y próstata suman más de la mitad. Hasta 70 % está en la columna torácica.',
      clinica: 'Dolor de espalda o cuello, el primer síntoma en 94 %. Es peor de noche y al acostarse, o corre como cinturón. Llega unas 7 semanas antes que la debilidad. Después: piernas débiles, piel dormida, retención de orina y estreñimiento.',
      criterios_dx: 'Dolor de espalda nuevo en una persona con cáncer: metástasis hasta demostrar lo contrario. Con debilidad, nivel sensitivo o cambios al orinar: compresión medular, y la imagen se hace ese día.',
      laboratorio: 'Ningún análisis la confirma ni la descarta. Los marcadores y la electroforesis ayudan solo si el cáncer no se conoce.',
      dx_diferencial: 'Hernia de disco, absceso epidural (fiebre, uso de drogas inyectadas), fractura por osteoporosis y tuberculosis vertebral. La columna torácica es sitio raro de dolor mecánico común.',
      tx_medico: 'Explorar marcha, fuerza, sensibilidad, reflejos y tono anal. Medir la orina residual. Escribir la hora y si camina: es el dato que más pesa.',
      criterios_uci: 'Urgencia del mismo día si hay cualquier signo neurológico. Solo dolor: estudio en pocos días, con aviso de volver si aparece debilidad.',
      pronostico: 'Una vez que aparece un signo neurológico, 22 % queda parapléjico en 48 horas. A los 6 meses vive 71 % de quienes caminaban antes de tratarse y 30 % de quienes no.',
      algoritmo: ['Cáncer y dolor de espalda nuevo', 'Explorar piernas, sensibilidad y vejiga', '¿Signo neurológico? Imagen hoy', 'Dexametasona sin esperar la imagen', 'Resonancia de toda la columna', 'Llamar a radioterapia y a cirugía de columna']
    },
    {
      nombre: 'Compresión medular: las primeras horas', color: '#2e5a6b',
      figura: 'medula',
      definicion: 'Dexametasona, resonancia completa y dos llamadas. Todo el mismo día.',
      criterios_dx: 'Se confirma con resonancia: el tumor desplaza o comprime la médula. Los síntomas por sí solos no dan el nivel exacto.',
      laboratorio: 'Glucosa basal y durante el corticoide, sobre todo en personas con diabetes.',
      imagen: 'Resonancia de toda la columna: hasta 30 % tiene varios niveles, y cambia el campo de radioterapia en la mitad. Si no se puede, mielografía con tomografía. La tomografía muestra bien el hueso roto.',
      tx_farmacologico: 'Dexametasona 16 mg al día, por ejemplo 4 mg cada 6 horas, desde la sospecha si hay síntomas neurológicos. Añadir un inhibidor de la bomba de protones. Bajar la dosis en unas 2 semanas, después de iniciar la radioterapia o de operar.',
      dx_diferencial: 'Los bolos de 96 a 100 mg no ayudan a caminar más y causan daño grave en 14 a 17 %: perforación, sangrado e infecciones.',
      tx_medico: 'Analgesia suficiente, también con opioides. Sonda vesical si hay retención. Movilizar con cuidado hasta saber si la columna es estable. Cuidar piel, intestino y riesgo de trombosis.',
      criterios_tips: 'No pedir solo la radiografía ni solo el segmento que duele. No esperar la biopsia para dar el corticoide si ya hay déficit.',
      pronostico: 'Más de 3 semanas de dexametasona dan efectos adversos en 76 %; menos de 3 semanas, en 5 %. Si se sospecha linfoma y no hay déficit, hablar con hematología antes: el corticoide puede borrar el diagnóstico.',
      algoritmo: ['Dexametasona y protector gástrico', 'Resonancia de toda la columna', 'Radioterapia y cirugía de columna al teléfono', 'Calcular SINS', 'Decidir tratamiento en horas', 'Bajar el corticoide en 2 semanas']
    },
    {
      nombre: 'Compresión medular: radioterapia o cirugía', color: '#4a4a7a',
      definicion: 'La radioterapia es el tratamiento de la mayoría. La cirugía, seguida de radioterapia, es para personas seleccionadas.',
      criterios_dx: 'Pensar en cirugía: un solo nivel comprimido, columna inestable o hueso dentro del canal, buen estado general, parálisis de menos de 48 horas, vida esperada mayor de 3 a 6 meses, tumor que resiste la radioterapia, o falta de diagnóstico.',
      laboratorio: 'El tipo de tumor orienta más que cualquier análisis: mama, próstata, mieloma y linfoma tienen mejor pronóstico. Si no se conoce, la cirugía puede dar el tejido.',
      tx_intervencionista: 'Radioterapia, según la guía de ASTRO 2024 para quien no puede operarse: 8 Gy en una sesión, 16 en 2, 20 en 5 o 30 en 10. Con vida corta, un esquema breve. Con mejor pronóstico, uno más largo, porque controla el tumor por más tiempo.',
      epidemiologia: 'En el ensayo SCORAD, caminaban a las 8 semanas 69 % con una sesión y 73 % con cinco. No alcanzó a demostrar que fueran equivalentes, aunque la diferencia fue pequeña.',
      tx_medico: 'Mieloma, linfoma y células germinales: suelen responder a corticoide, quimioterapia y radioterapia sin cirugía, si la columna es estable y no hay hueso en el canal.',
      dx_diferencial: 'Quitar solo la lámina vertebral, sin fijar, no mejora los resultados de la radioterapia y puede hacer inestable la columna.',
      criterios_tips: 'Con parálisis completa de varios días o pocas semanas de vida, el objetivo es quitar el dolor. Una sesión puede bastar.',
      criterios_trasplante: 'Radioterapia y cirugía de columna se avisan a la vez, no una después de la otra. Sumar cuidados paliativos y rehabilitación desde el inicio.',
      pronostico: 'En el ensayo que comparó ambas, caminaban 84 % con cirugía más radioterapia y 57 % con radioterapia sola. El beneficio se vio en menores de 65 años. La vida media tras la compresión es de 3 a 4 meses.',
      algoritmo: ['¿Columna inestable o hueso en el canal?', '¿Un solo nivel y buen estado general?', 'Sí: cirugía y después radioterapia', 'No: radioterapia pronto', 'Vida corta: esquema breve', 'Rehabilitación y paliativos desde hoy']
    },
    {
      nombre: 'Columna inestable: la escala SINS', color: '#5a5a5a',
      definicion: 'Seis datos que dicen si la columna con metástasis aguanta el peso o necesita fijarse. La radioterapia no arregla una columna rota.',
      clinica: 'Dolor que aparece al levantarse, cargar o moverse, y se quita al acostarse. Es dolor mecánico.',
      criterios_dx: 'Se suma: sitio (0 a 3), dolor (0 a 3), tipo de lesión (0 a 2), alineación (0 a 4), colapso (0 a 3) y elementos posteriores (0 a 3). De 0 a 6, estable; de 7 a 12, dudosa; de 13 a 18, inestable.',
      laboratorio: 'No interviene. La escala usa el dolor y la imagen.',
      imagen: 'La tomografía muestra mejor el hueso: si la lesión es lítica, el colapso y si afecta los pedículos.',
      dx_diferencial: 'El dolor nocturno que mejora con antiinflamatorios viene del tumor. El que corre por una costilla o una pierna viene de la raíz nerviosa. Pueden coincidir.',
      tx_medico: 'Con 7 puntos o más: opinión de cirugía de columna antes de la radioterapia, y movilización con cuidado mientras llega.',
      criterios_tips: 'SINS mide estabilidad, no compresión. Una columna estable puede tener la médula comprimida, y al revés.',
      pronostico: 'El dolor mecánico responde mal a la radioterapia sola.',
      algoritmo: ['¿Duele al moverse o al cargar?', 'Tomografía del nivel', 'Sumar los seis datos', '7 o más: cirugía de columna', 'Menos de 7: radioterapia, si está indicada']
    },
    {
      nombre: 'Vena cava superior: reconocerla', color: '#3d5a8c',
      definicion: 'Un tumor, un trombo o ambos cierran la vena que recoge la sangre de cabeza, cuello y brazos.',
      fisiopatologia: 'La vena tiene pared delgada y baja presión, así que se colapsa fácil. En semanas se abren venas colaterales. La intensidad depende del nivel, de la rapidez del cierre y de cuántas colaterales haya.',
      epidemiologia: 'Cerca de 70 % es por cáncer: pulmón primero, después linfoma no Hodgkin y metástasis. El resto se debe sobre todo a catéteres y marcapasos.',
      clinica: 'Cara y cuello hinchados, sensación de cabeza llena, falta de aire, tos, brazos hinchados y venas visibles en el tórax. Empeora al inclinarse o acostarse. Alarma: estridor, ronquera, confusión o desmayo.',
      criterios_dx: 'Clínica compatible más imagen que muestre la obstrucción. Las colaterales en la tomografía la apoyan con sensibilidad de 92 % y especificidad de 96 %.',
      laboratorio: 'Ninguno la confirma: hace falta imagen. Qué cáncer es lo dice el tejido, no los análisis.',
      imagen: 'Tomografía de tórax con contraste. La venografía es el patrón de referencia y se reserva para cuando se va a tratar. Con alergia al contraste: resonancia.',
      dx_diferencial: 'Angioedema, síndrome nefrótico, insuficiencia cardiaca, taponamiento e hipotiroidismo. En ellos no suele haber colaterales en el tórax.',
      tx_medico: 'Cabecera elevada desde el inicio. Preferir las venas de la pierna para administrar el tratamiento.',
      pronostico: 'La esperanza de vida depende del tumor, no de la obstrucción: cerca de 6 meses en promedio. Tenerla no quita la posibilidad de curar un linfoma.',
      algoritmo: ['Cara hinchada y venas en el tórax', '¿Estridor, confusión o choque?', 'Elevar la cabecera', 'Tomografía con contraste', '¿Masa, trombo o ambos?', 'Graduar y decidir']
    },
    {
      nombre: 'Vena cava superior: qué tan urgente es', color: '#8c4a2e',
      figura: 'cava',
      definicion: 'El grado, no el aspecto, decide la prisa. Casi todos los casos permiten uno o varios días para llegar al diagnóstico.',
      criterios_dx: 'Grado 4: confusión o estupor, estridor, desmayo sin causa, hipotensión o daño renal. Grado 3: cefalea o mareo por edema cerebral, edema laríngeo leve a moderado, o desmayo al inclinarse. Grado 2: tos, dificultad leve para tragar o párpados que no abren bien. Grado 1: edema, venas visibles o plétora.',
      epidemiologia: 'Grado 2 en 50 %, grado 1 en 25 %, grado 3 en 10 % y grado 4 en 5 %.',
      laboratorio: 'El grado es clínico. La creatinina cuenta: el daño renal por falta de retorno venoso es dato de grado 4.',
      tx_medico: 'Grado 4: vía aérea, oxígeno y recanalización urgente, antes que la biopsia. Grados 1 a 3: tomografía, biopsia y tratamiento del tumor.',
      tx_farmacologico: 'Corticoide: útil en linfoma o timoma, y para prevenir el edema si se va a radiar una laringe ya inflamada. No sirve para todos. Los diuréticos no tienen eficacia demostrada: el problema es un tapón, no exceso de agua.',
      dx_diferencial: 'La cara muy hinchada impresiona, pero sin datos laríngeos, cerebrales ni circulatorios no es grado 4.',
      criterios_uci: 'Todo grado 4. Avisar a anestesiología antes de sedar o acostar a la persona: puede perder la vía aérea.',
      criterios_tips: 'No radiar a ciegas. Después de radiar, la biopsia puede no dar diagnóstico hasta en 42 %.',
      pronostico: 'Muere menos de 1 % por la obstrucción misma.',
      algoritmo: ['Buscar estridor, confusión e hipotensión', 'Presentes: vía aérea y stent urgente', 'Ausentes: tomografía y biopsia', 'Corticoide solo si hay una razón', 'Revisar el grado cada día']
    },
    {
      nombre: 'Vena cava superior: tratarla', color: '#2e6b5a',
      definicion: 'Se alivia la vena y se trata el tumor. El orden depende de la gravedad y del tipo de cáncer.',
      criterios_dx: 'Stent primero: síntomas graves, tumor que responde lento o recaída después de otro tratamiento. Quimioterapia primero: linfoma, pulmón de células pequeñas o células germinales, sin datos de gravedad.',
      laboratorio: 'El tejido decide el tratamiento. Tomarlo del sitio más accesible: ganglio o nódulo periférico, broncoscopia, o médula ósea si se sospecha enfermedad hematológica.',
      tx_intervencionista: 'Stent: alivia en 0 a 72 horas. Funciona en más de 90 %, con complicaciones en cerca de 6 % y nueva intervención en 9 %. Las graves son raras: taponamiento, rotura, embolia o migración. Radioterapia: ayuda hasta a 80 %, pero puede tardar 2 semanas.',
      tx_farmacologico: 'Quimioterapia: alivia en 1 a 2 semanas hasta a 80 % en linfoma y pulmón de células pequeñas. Si la vena sigue cerrada, administrarla por una vena de la pierna. Anticoagulación completa solo si hay trombo, de 3 a 6 meses.',
      tx_medico: 'Decidir en grupo: oncología, radiología intervencionista, radioterapia y neumología o hematología.',
      dx_diferencial: 'Después del stent sin trombo no hay acuerdo: unos anticoagulan y otros dan antiagregante. Se decide por riesgo de sangrado.',
      criterios_trasplante: 'Sin radiología intervencionista en el hospital: enviar todo grado 3 o 4, y el grado 2 que empeora.',
      pronostico: 'El stent no impide la quimioterapia ni la radioterapia posteriores. Más de 90 % sigue abierto durante el primer año.',
      algoritmo: ['¿Grave? Stent', '¿Sin diagnóstico? Biopsia primero', 'Linfoma, células pequeñas o germinales: quimioterapia', 'Otros tumores con síntomas: stent y tratamiento del tumor', 'Trombo: anticoagular de 3 a 6 meses']
    },
    {
      nombre: 'Vena cava superior por catéter o trombo', color: '#6b3d5a',
      definicion: 'El catéter, el puerto o los cables del marcapasos lesionan la vena y forman un trombo. Puede ocurrir con cáncer o sin él.',
      epidemiologia: 'Los dispositivos causan hasta 30 % de los casos.',
      clinica: 'Brazo hinchado del lado del catéter, cuello doloroso, catéter que no permite extraer sangre y, después, cara hinchada.',
      criterios_dx: 'Trombo visto en ultrasonido Doppler o tomografía. El ultrasonido no ve la vena cava: si es normal y la sospecha sigue, tomografía.',
      laboratorio: 'Ninguno la confirma. Revisar plaquetas y riesgo de sangrado antes de anticoagular o de dar un trombolítico.',
      tx_farmacologico: 'Heparina de bajo peso molecular o anticoagulante oral directo por 3 a 6 meses, si no hay contraindicación.',
      tx_intervencionista: 'Con síntomas importantes: trombólisis dirigida por catéter o extracción del trombo, y stent si queda estrechez. Si sangrar es un riesgo alto, extracción mecánica.',
      dx_diferencial: 'Trombo y tumor juntos: la tomografía los distingue y el tratamiento cambia.',
      criterios_tips: 'Con marcapasos: no poner un stent sobre los cables sin hablar antes con cardiología.',
      tx_medico: 'Preguntar si el catéter todavía se necesita y si funciona. Las dosis y la elección del anticoagulante en cáncer están en el tema de enfermedad tromboembólica venosa.',
      pronostico: 'El trombo puede volver si el dispositivo se queda y se suspende el anticoagulante.',
      algoritmo: ['Brazo o cara hinchados y catéter', 'Doppler, y tomografía si es normal', 'Anticoagular', '¿Síntomas graves? Radiología intervencionista', 'Decidir si el catéter se retira']
    },
    {
      nombre: 'Cuando el cáncer aún no tiene nombre', color: '#4a5a3d',
      definicion: 'La urgencia es la primera señal del cáncer. Hay que tratarla y, a la vez, conseguir un tejido que diga qué es.',
      epidemiologia: 'Hasta 60 % de las obstrucciones de vena cava por tumor aparecen sin cáncer conocido. En la compresión medular no hay tumor conocido en 10 a 20 %.',
      clinica: 'Preguntar por tabaco, peso, sudores y sangrados. Explorar ganglios, mamas, próstata, testículos, tiroides y piel.',
      criterios_dx: 'El tejido manda. Elegir el sitio más accesible: un ganglio del cuello o un nódulo superficial antes que el mediastino o la vértebra.',
      laboratorio: 'Biometría, calcio, creatinina, deshidrogenasa láctica y electroforesis de proteínas. Antígeno prostático en hombres; alfafetoproteína y gonadotropina coriónica en jóvenes con masa mediastínica.',
      imagen: 'Tomografía de tórax, abdomen y pelvis, sin retrasar el tratamiento urgente.',
      tx_medico: 'Con déficit neurológico o grado 4, primero se trata. Sin ellos, primero la biopsia. La cirugía de columna resuelve las dos cosas: descomprime y da tejido.',
      dx_diferencial: 'No todo es cáncer: absceso epidural, tuberculosis vertebral, fibrosis mediastínica, bocio o aneurisma.',
      criterios_trasplante: 'Oncología o hematología el mismo día, aunque falte la patología.',
      pronostico: 'Linfoma, células germinales y mieloma pueden responder muy bien. Vale la pena buscarlos.',
      algoritmo: ['¿Hay peligro inmediato? Tratar ya', 'Buscar el sitio más fácil para biopsia', 'Tomografía completa', 'Marcadores según edad y sexo', 'Avisar a oncología hoy']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Cada urgencia tiene su propio reloj. Escribir la hora de inicio, el dato que se vigila y quién decide si empeora.',
    parametros: [
      'Lisis: análisis cada 4 a 6 horas y diuresis cada hora, hasta que se normalicen',
      'Lisis: monitor mientras el potasio sea de 6 mmol/L o más',
      'Médula: fuerza, marcha y nivel sensitivo cada turno; avisar si cambian',
      'Médula: glucosa, dolor, orina residual, evacuaciones y piel cada día',
      'Vena cava: estridor, alerta y edema cada turno',
      'Stent: si la cara vuelve a hincharse, repetir la tomografía',
      'Dexametasona: fecha de reducción escrita desde el primer día'
    ],
    criterios_uci_general: 'Arritmia o potasio que no baja, diálisis urgente, estridor, confusión por obstrucción de la vena cava o debilidad respiratoria por compresión cervical.',
    criterios_tips_general: 'Si el cáncer está muy avanzado, preguntar qué quiere la persona. Quitar el dolor y la falta de aire también es un plan completo.',
    criterios_trasplante_general: 'Hospital sin resonancia, radioterapia, diálisis ni radiología intervencionista: iniciar el tratamiento y pedir el traslado en la primera hora, no después de tener todos los estudios.',
    prevencion: '<strong>Riesgo de lisis escrito</strong> antes de la primera dosis. <strong>Explicar el dolor de espalda de alarma</strong> a toda persona con cáncer de mama, próstata, pulmón o mieloma. <strong>Catéteres solo el tiempo necesario.</strong> <strong>Un teléfono</strong> para llamar si no puede caminar, no orina o se le hincha la cara.'
  }
};

export const compCites = {
  'Lisis tumoral: reconocerla': { definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [1], clinica: [1], criterios_dx: [1, 2], laboratorio: [1], complementarios: [1], dx_diferencial: [2], pronostico: [1] },
  'Lisis tumoral: quién tiene riesgo': { definicion: [1], epidemiologia: [2], factores_riesgo: [1, 2], criterios_dx: [1], laboratorio: [1], dx_diferencial: [2], tx_medico: [1], criterios_uci: [1], pronostico: [1] },
  'Lisis tumoral: prevenirla': { criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [1, 2], tx_farmacologico: [1, 2], dx_diferencial: [1, 2], criterios_tips: [1, 2], pronostico: [1] },
  'Lisis establecida: tratarla': { criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 2], tx_intervencionista: [1, 2], dx_diferencial: [1, 2], criterios_tips: [1] },
  'Alopurinol y rasburicasa': { definicion: [1, 2], criterios_dx: [1, 2], laboratorio: [2], tx_farmacologico: [1, 2], dx_diferencial: [1, 2], criterios_tips: [1, 2], complementarios: [2], pronostico: [1] },
  'Compresión medular: sospecharla': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], clinica: [3, 8], criterios_dx: [3], laboratorio: [3], pronostico: [3] },
  'Compresión medular: las primeras horas': { criterios_dx: [3], laboratorio: [3, 8], imagen: [3], tx_farmacologico: [3, 4, 8], dx_diferencial: [6, 8], pronostico: [8] },
  'Compresión medular: radioterapia o cirugía': { definicion: [3, 5], criterios_dx: [3, 4, 6], laboratorio: [3], tx_intervencionista: [3, 4, 5], epidemiologia: [7], tx_medico: [4], dx_diferencial: [3, 6], pronostico: [3, 6, 13] },
  'Columna inestable: la escala SINS': { definicion: [3, 9], clinica: [3], criterios_dx: [9], laboratorio: [9], imagen: [3], dx_diferencial: [3], tx_medico: [3, 9], pronostico: [3] },
  'Vena cava superior: reconocerla': { definicion: [10], fisiopatologia: [10], epidemiologia: [10], clinica: [10], criterios_dx: [10], laboratorio: [10], imagen: [10], tx_medico: [10], pronostico: [10] },
  'Vena cava superior: qué tan urgente es': { definicion: [10], criterios_dx: [10], epidemiologia: [10], laboratorio: [10], tx_medico: [10], tx_farmacologico: [10, 12], criterios_tips: [10], pronostico: [10] },
  'Vena cava superior: tratarla': { definicion: [10], criterios_dx: [10], laboratorio: [10], tx_intervencionista: [10, 11], tx_farmacologico: [10], tx_medico: [10], dx_diferencial: [10], pronostico: [10, 11] },
  'Vena cava superior por catéter o trombo': { definicion: [10], epidemiologia: [10], criterios_dx: [10], laboratorio: [10], tx_farmacologico: [10], tx_intervencionista: [10], criterios_tips: [12] },
  'Cuando el cáncer aún no tiene nombre': { epidemiologia: [3, 10], criterios_dx: [10], laboratorio: [3], imagen: [3], tx_medico: [3, 10] }
};

export const estigmasTitulo = 'Frases que obligan a actuar';
export const estigmas = [
  { s: '«La espalda me duele más acostado»', p: 'Posible metástasis vertebral', desc: 'Con cáncer conocido: explorar piernas y vejiga, y pedir resonancia.' },
  { s: '«Se me doblan las piernas desde ayer»', p: 'Compresión medular', desc: 'Dexametasona y resonancia de toda la columna hoy.' },
  { s: '«No me cierra el cuello de la camisa»', p: 'Vena cava superior', desc: 'Buscar venas en el tórax y pedir tomografía con contraste.' },
  { s: '«Me mareo al agacharme»', p: 'Retorno venoso obstruido', desc: 'Cefalea, mareo o desmayo al inclinarse son datos de grado 3.' },
  { s: '«Desde la quimio tengo calambres»', p: 'Posible lisis tumoral', desc: 'Electrocardiograma, potasio, calcio, fósforo y ácido úrico.' },
  { s: '«Casi no he orinado»', p: 'Lisis o retención', desc: 'Medir la vejiga: riñón dañado y médula comprimida se parecen.' }
];

export const escalaRefs = {
  'Cairo-Bishop: lisis de laboratorio (calculadora disponible)': [1, 2],
  'Cairo-Bishop: lisis clínica (calculadora disponible)': [2],
  'Riesgo de lisis antes de tratar (calculadora disponible)': [1],
  'SINS (calculadora disponible)': [9],
  'Grados de la vena cava superior (calculadora disponible)': [10]
};
export const escalaCalc = {
  'Cairo-Bishop: lisis de laboratorio (calculadora disponible)': 'lisisTumoral',
  'Cairo-Bishop: lisis clínica (calculadora disponible)': 'lisisTumoral',
  'Riesgo de lisis antes de tratar (calculadora disponible)': 'riesgoLisis',
  'SINS (calculadora disponible)': 'sinsColumna',
  'Grados de la vena cava superior (calculadora disponible)': 'gradoVenaCava'
};

export const compGroups = [
  { title: 'Lisis tumoral', items: ['Lisis tumoral: reconocerla', 'Lisis tumoral: quién tiene riesgo', 'Lisis tumoral: prevenirla', 'Lisis establecida: tratarla', 'Alopurinol y rasburicasa'] },
  { title: 'Compresión medular', items: ['Compresión medular: sospecharla', 'Compresión medular: las primeras horas', 'Compresión medular: radioterapia o cirugía', 'Columna inestable: la escala SINS'] },
  { title: 'Vena cava superior', items: ['Vena cava superior: reconocerla', 'Vena cava superior: qué tan urgente es', 'Vena cava superior: tratarla', 'Vena cava superior por catéter o trombo'] },
  { title: 'Primer aviso de un cáncer', items: ['Cuando el cáncer aún no tiene nombre'] }
];

export const complicacionesIntro = 'Catorce fichas en cuatro grupos. La neutropenia febril, la hipercalcemia y la hipertensión intracraneal tienen su propio tema. El detalle de cada tumor está en leucemia aguda, linfomas y cáncer de pulmón.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  fisiopatologia: 'Por qué ocurre',
  epidemiologia: 'Datos que orientan',
  clinica: 'Qué buscar',
  criterios_dx: 'Cómo se define o a quién se aplica',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Además',
  dx_diferencial: 'No confundir, o dónde hay desacuerdo',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Dónde atenderlo',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién llamar',
  pronostico: 'Pronóstico y detalles que cambian el plan',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Las tres se sospechan con la historia y la exploración. La lisis se confirma con cinco análisis; la compresión medular, con resonancia de toda la columna; la vena cava superior, con tomografía de tórax con contraste.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Criterios y escalas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Urgencias oncológicas', color: '#7a2e3d', target: 'definicion' },
  branches: [
    { title: 'Lisis tumoral', sub: 'Prevenir antes de tratar', color: '#8a5a1f', target: 'complicaciones', leaves: [
      { title: 'Riesgo', sub: 'Tumor, tamaño y riñón', color: '#6b5a2e', target: 'clasificacion' },
      { title: 'Prevención', sub: 'Líquidos y alopurinol', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Establecida', sub: 'Primero el potasio', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Compresión medular', sub: 'El mismo día', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'Sospecha', sub: 'Dolor de espalda nuevo', color: '#3d5a73', target: 'diagnostico' },
      { title: 'Primeras horas', sub: 'Dexametasona 16 mg', color: '#2e5a6b', target: 'complicaciones' },
      { title: 'Tratamiento', sub: 'Radioterapia o cirugía', color: '#4a4a7a', target: 'complicaciones' }
    ] },
    { title: 'Vena cava superior', sub: 'Casi siempre hay tiempo', color: '#3d5a8c', target: 'complicaciones', leaves: [
      { title: 'Gravedad', sub: 'Laringe, cerebro, presión', color: '#8c4a2e', target: 'clasificacion' },
      { title: 'Biopsia', sub: 'Antes de radiar', color: '#4a5a3d', target: 'complicaciones' },
      { title: 'Alivio', sub: 'Stent o quimioterapia', color: '#2e6b5a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 3, 10], laboratorio: [1, 2, 3], no_invasivos: [1, 2, 3, 9, 10], imagen: [3, 10] };
export const clasificacionCite = [1, 3, 10];
export const seguimientoCite = [1, 3, 10];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const ion = (x, y, nombre, corte, efecto, sube, color) => `
  <rect x="${x}" y="${y}" width="228" height="84" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <path d="${sube ? `M${x + 24} ${y + 58} V${y + 28} M${x + 14} ${y + 40} L${x + 24} ${y + 27} L${x + 34} ${y + 40}` : `M${x + 24} ${y + 26} V${y + 56} M${x + 14} ${y + 44} L${x + 24} ${y + 57} L${x + 34} ${y + 44}`}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="${x + 50}" y="${y + 26}" font-size="15" font-weight="700" fill="var(--ink)">${nombre}</text>
  <text x="${x + 50}" y="${y + 47}" font-size="13.5" fill="var(--ink)">${corte}</text>
  <text x="${x + 50}" y="${y + 68}" font-size="13.5" fill="var(--ink-dim)">${efecto}</text>`;

export const figuras = {
  'lisis': {
    titulo: 'Tres suben y uno baja',
    fuente: 'Criterios de Cairo-Bishop, en Lupușoru 2022 y Perissinotti 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 254" role="img" aria-labelledby="li-title li-desc">
      <title id="li-title">Alteraciones de la lisis tumoral</title>
      <desc id="li-desc">Suben el potasio, a 6 milimoles por litro o más, con riesgo de arritmia; el fósforo, a 4,5 miligramos por decilitro o más, con daño renal; y el ácido úrico, a 8 o más, con daño renal. Baja el calcio, a 7 o menos, con calambres y convulsión. Dos o más en 24 horas: lisis de laboratorio.</desc>
      ${ion(6, 6, 'Potasio', '6 mmol/L o más', 'Arritmia', true, ROJO)}
      ${ion(246, 6, 'Fósforo', '4,5 mg/dL o más', 'Daño renal', true, AMBAR)}
      ${ion(6, 98, 'Ácido úrico', '8 mg/dL o más', 'Daño renal', true, AMBAR)}
      ${ion(246, 98, 'Calcio', '7 mg/dL o menos', 'Tetania, convulsión', false, AZUL)}
      ${caja(190, 58, 'Dos o más en 24 horas: lisis de laboratorio', 'Con daño renal, arritmia o convulsión: lisis clínica', ROJO)}
    </svg>`
  },
  'medula': {
    titulo: 'Compresión medular: todo el mismo día',
    fuente: 'Akanda 2023, guía de Quebec 2012 y ASTRO 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 322" role="img" aria-labelledby="me-title me-desc">
      <title id="me-title">Ruta de la compresión medular</title>
      <desc id="me-desc">Primero, cáncer con dolor de espalda nuevo y debilidad, piel dormida o retención de orina. Segundo, dexametasona 16 miligramos al día sin esperar la imagen. Tercero, resonancia de toda la columna. Cuarto, llamar a radioterapia y a cirugía de columna, y calcular la escala SINS. Quinto, radioterapia, o cirugía seguida de radioterapia en personas seleccionadas.</desc>
      ${caja(6, 56, '1. Sospechar', 'Dolor nuevo y debilidad, piel dormida o retención', ROJO)}
      ${caja(70, 56, '2. Dexametasona, 16 mg al día', 'Sin esperar la imagen. No usar bolos de 100 mg', ROJO)}
      ${caja(134, 56, '3. Resonancia de toda la columna', 'Hasta 30 % tiene más de un nivel comprimido', AMBAR)}
      ${caja(198, 56, '4. Dos llamadas y la escala SINS', 'Radioterapia y cirugía de columna, a la vez', AMBAR)}
      ${caja(262, 56, '5. Tratar', 'Radioterapia, o cirugía y después radioterapia', VERDE)}
    </svg>`
  },
  'cava': {
    titulo: 'Vena cava superior: la gravedad decide la prisa',
    fuente: 'Grados de Yu, en Patriarcheas 2022 (dibujo propio). Porcentaje de casos en cada grado.',
    html: `<svg viewBox="0 0 480 258" role="img" aria-labelledby="ca-title ca-desc">
      <title id="ca-title">Gravedad del síndrome de vena cava superior</title>
      <desc id="ca-desc">Grado 1, 25 por ciento: edema y venas visibles; biopsia y tratamiento del tumor. Grado 2, 50 por ciento: tos o molestia al tragar; biopsia y tratamiento del tumor. Grado 3, 10 por ciento: cefalea, mareo o edema laríngeo leve; valorar stent pronto. Grado 4, 5 por ciento: estridor, confusión o hipotensión; vía aérea y stent urgente.</desc>
      ${caja(6, 56, 'Grado 1 (25 %): cara hinchada, venas visibles', 'Tomografía y biopsia. Tratar el tumor', VERDE)}
      ${caja(70, 56, 'Grado 2 (50 %): además tos o molestia al tragar', 'Tomografía y biopsia. Stent si molesta mucho', VERDE)}
      ${caja(134, 56, 'Grado 3 (10 %): cefalea, mareo o edema laríngeo', 'Biopsia rápida y valorar stent pronto', AMBAR)}
      ${caja(198, 56, 'Grado 4 (5 %): estridor, confusión, choque', 'Vía aérea y stent urgente, antes de la biopsia', ROJO)}
    </svg>`
  }
};
