// topics/enfermedad-renal-poliquistica/content.js - Enfermedad renal poliquística autosómica dominante, vista por un internista.
//
// Alcance: a quién buscarla, cómo confirmarla con ecografía, quién avanza rápido, meta de presión, tolvaptán, complicaciones de los
//   quistes, aneurisma intracraneal, hígado, embarazo y trasplante. Se enlaza, sin repetirlo, con enfermedad-renal-cronica (estadios y
//   preparación para diálisis), enfermedad-cerebrovascular (hemorragia subaracnoidea ya ocurrida), gota-cristales (tratamiento de la gota),
//   infecciones-tracto-urinario (cistitis y pielonefritis) y complicaciones-embarazo (preeclampsia).
//
// Fuentes: [1] KDIGO 2025, [2] situación en México 2026, [3] comentario canadiense 2026, [4] nefrectomía ERA 2025, [5] embarazo 2020.
//   Las cinco permiten el uso de su texto con cita.
//
// Avisos de lectura:
//   - La ecografía de las figuras 3 y 4 de [1] se leyó en la página: mayores de 60 años tienen criterio para confirmar, no para descartar.
//   - Meta de presión ≤110/75 (18 a 49 años, G1 y G2): recomendación 1D, medida en casa. Entre 18 y 49 años con filtrado menor de 60,
//     [1] no fija una meta propia; se cita lo que toleró el ensayo HALT-PKD B.
//   - 50 años o más: [1] sugiere sistólica <120 (2C). [3] recuerda que Hypertension Canada usa <130 y pide decidirlo con la persona.
//   - iSGLT2: [1] no los recomienda para frenar esta enfermedad y solo los acepta por insuficiencia cardiaca; [3] suma la nefropatía
//     diabética. Se escriben las dos posturas.
//   - Tolvaptán: no disponible en México según [2] (junio de 2026). Se enseña porque define a quién referir y puede cambiar.
//   - Aneurisma: la búsqueda dirigida es 1D; [3] la considera el mínimo que se debe ofrecer.
export const meta = {
  id: 'enfermedad-renal-poliquistica',
  titulo: 'Enfermedad renal poliquística',
  accent: '#3b6a7d'
};

export const definicionText = `<p style="margin:0 0 14px;">Es una enfermedad <strong>hereditaria</strong> en la que los dos riñones se llenan de quistes que crecen toda la vida. Cada hijo tiene <strong>50 %</strong> de riesgo. En cerca de 1 de cada 5 casos no hay antecedente familiar, porque la variante es nueva.</p>
<p style="margin:0 0 14px;">Casi siempre se debe a los genes <strong>PKD1</strong>, más grave, o <strong>PKD2</strong>, más leve. El filtrado se mantiene normal por décadas mientras el riñón crece. Por eso <strong>una creatinina normal no la descarta ni tranquiliza</strong>.</p>
<p style="margin:0;">La regla del tema: <strong>confirmar con ecografía, medir qué tan rápido avanza y controlar la presión desde joven</strong>. Y preguntar siempre por aneurismas en la familia.</p>`;
export const definicionCite = [1];

export const bibliografia = [
  'Kidney Disease: Improving Global Outcomes (KDIGO) ADPKD Work Group. KDIGO 2025 Clinical Practice Guideline for the Evaluation, Management, and Treatment of Autosomal Dominant Polycystic Kidney Disease (ADPKD). Kidney Int. 2025;107(2S):S1-S239.',
  'Zavala-Miranda MF, Ramírez-Sandoval JC. Global Perspectives in Autosomal Dominant Polycystic Kidney Disease: Mexico. Kidney360. 2026;7(11):2604-2606. doi:10.34067/KID.0000001380',
  'Lanktree MB, Ashawasega N, Bevilacqua M, Bichet DG, Bollée G, Brown PA, et al. Canadian Society of Nephrology Commentary on the 2025 Kidney Disease Improving Global Outcomes Clinical Practice Guidelines for Autosomal Dominant Polycystic Kidney Disease. Can J Kidney Health Dis. 2026;13:20543581261455635. doi:10.1177/20543581261455635',
  'Geertsema P, Gansevoort RT, Arici M, Capasso G, Cornec-Le Gall E, Furlano M, et al. Nephrectomy in autosomal dominant polycystic kidney disease: a consensus statement of the ERA Genes & Kidney Working Group. Nephrol Dial Transplant. 2025;40(5):1032-1054. doi:10.1093/ndt/gfaf019',
  'McBride L, Wilkinson C, Jesudason S. Management of Autosomal Dominant Polycystic Kidney Disease (ADPKD) During Pregnancy: Risks and Challenges. Int J Womens Health. 2020;12:409-422. doi:10.2147/IJWH.S204997'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Consulta normal',
      tituloB: 'No espera',
      compensada: 'Familiar sano que quiere saber si la tiene, presión alta antes de los 30 años, quistes vistos por casualidad, dolor sordo en el flanco u orina roja sin dolor ni fiebre que cede sola.',
      descompensada: 'Cefalea que llega a su máximo en menos de un minuto: urgencias ahora. Fiebre con dolor en el flanco o en el hígado, dolor cólico con fiebre u orina escasa, sangrado que no cede, o hernia dolorosa que no se reduce.'
    },
    laboratorio: [
      { prueba: 'Creatinina con filtrado estimado', utilidad: 'Es normal por décadas. Sirve más la pendiente de varios años que un valor aislado.' },
      { prueba: 'Albuminuria o proteinuria', utilidad: 'Suele ser baja. Si es alta, buscar otra enfermedad renal además de esta.' },
      { prueba: 'Examen de orina', utilidad: 'Los leucocitos sin síntomas son frecuentes y no significan infección.' },
      { prueba: 'Prueba genética', utilidad: 'No hace falta en el caso típico. Ayuda si la imagen es dudosa, si no hay familia afectada o si un familiar quiere donar.' },
      { prueba: 'Enzimas hepáticas', utilidad: 'No se siguen por tener quistes en el hígado. Son obligatorias si toma tolvaptán.' }
    ],
    no_invasivos: [
      { metodo: 'Ecografía renal', interpretacion: 'Primer estudio en el adulto con un familiar afectado. Se cuentan los quistes según la edad.', cutoff: '3 o más en total entre los 15 y 39 años' },
      { metodo: 'Presión en casa', interpretacion: 'Se prefiere a la del consultorio solo. En la enfermedad temprana la meta se midió así.', cutoff: 'Alta: más de 130/85 de los 18 a los 49 años' },
      { metodo: 'Ecocardiograma', interpretacion: 'Con presión difícil, soplo, síntomas cardiacos o aneurisma de aorta torácica en la familia.', cutoff: 'No es rutina' },
      { metodo: 'Tabaco y antecedentes de aneurisma', interpretacion: 'Preguntar por aneurisma, hemorragia cerebral o muerte súbita en la familia.', cutoff: 'En todos' }
    ],
    imagen: [
      { modalidad: 'Resonancia abdominal sin contraste', hallazgos: 'Aclara la ecografía dudosa y mide el volumen renal. En familiares de 16 a 40 años, 10 quistes o más confirman.' },
      { modalidad: 'Tomografía', hallazgos: 'Alternativa para el volumen; no necesita contraste. Sin contraste es la mejor para buscar cálculos.' },
      { modalidad: 'Angiorresonancia cerebral sin gadolinio', hallazgos: 'Busca aneurismas en quien tiene riesgo. No en todos de rutina.' },
      { modalidad: 'PET con FDG', hallazgos: 'Localiza un quiste infectado cuando hace falta confirmarlo.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Se ordena por <strong>qué tan rápido avanza</strong>, no por la creatinina de hoy. La clasificación de <strong>Mayo</strong> usa el volumen renal, la talla y la edad: de <strong>1A</strong>, lenta, a <strong>1E</strong>, muy rápida. Desde <strong>1C</strong> se habla de riesgo de avance rápido.',
    escalas: [
      { nombre: 'Ecografía en el familiar en riesgo (calculadora disponible)', componentes: 'Edad · quistes en cada riñón · antecedente familiar', formula: 'El número de quistes cambia con la edad.', interpretacion: 'Confirma, descarta o pide resonancia.' },
      { nombre: 'Volumen renal por elipsoide (calculadora disponible)', componentes: 'Largo · ancho · profundidad de cada riñón', formula: 'Volumen = π/6 × largo × ancho × profundidad.', interpretacion: 'Da el volumen total para la clasificación de Mayo.' },
      { nombre: 'Clasificación de Mayo (calculadora disponible)', componentes: 'Volumen renal total · talla · edad', formula: 'Crecimiento anual desde 150 mL/m al nacer.', interpretacion: 'De 1A a 1E, con el riesgo de falla renal a 10 años.' },
      { nombre: 'Puntaje PROPKD (calculadora disponible)', componentes: 'Sexo · presión y evento urológico antes de los 35 · variante', formula: '0 a 9 puntos.', interpretacion: 'Más de 6: avance rápido.' },
      { nombre: '¿Candidato a tolvaptán? (calculadora disponible)', componentes: 'Filtrado · avance · contraindicaciones', formula: 'Filtrado de 25 o más y avance rápido.', interpretacion: 'Dice a quién referir para valorarlo.' },
      { nombre: '¿Buscar aneurisma cerebral? (calculadora disponible)', componentes: 'Síntoma · antecedente propio y familiar · situación', formula: 'Un antecedente basta.', interpretacion: 'Separa urgencia, búsqueda recomendada y decisión compartida.' },
      { nombre: 'Fiebre y dolor: ¿quiste infectado? (calculadora disponible)', componentes: 'Fiebre, dolor e inflamación · datos de cuatro categorías', formula: '2 datos de 2 categorías distintas.', interpretacion: 'Orienta si es probable un quiste infectado.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Familiar en riesgo: buscarla bien', color: '#3b6a7d',
      figura: 'eco',
      definicion: 'Hijo o hermano de una persona afectada. Tiene 50 % de riesgo, aunque se sienta bien.',
      epidemiologia: 'En México causa cerca de 2 % de la falla renal registrada, frente a 5 a 10 % en Estados Unidos y Europa. Parte de la diferencia puede ser falta de diagnóstico. Aquí se descubre cerca de los 40 años.',
      factores_riesgo: ['Padre, madre o hermano afectado', 'Familiar en diálisis sin causa conocida', 'Hipertensión antes de los 30 años'],
      clinica: 'Preguntar qué quiere saber y para qué. Explicar antes del estudio lo que un resultado positivo cambia, incluidos los seguros.',
      criterios_dx: 'Con familiar afectado, la ecografía confirma si hay: 15 a 39 años, 3 quistes o más en total; 40 a 59 años, 2 o más en cada riñón; 60 años o más, 4 o más en cada riñón.',
      laboratorio: 'Creatinina, examen de orina y albuminuria si se confirma. La prueba genética no hace falta en el caso típico.',
      imagen: 'Ecografía primero. Descarta si no hay ningún quiste entre los 30 y 39 años, o si hay menos de 2 entre los 40 y 59. Antes de los 30 una ecografía limpia no basta: acierta 91 % de las veces, y 84 % si el gen es PKD2.',
      dx_diferencial: 'Quistes simples, que aumentan con la edad y no agrandan el riñón.',
      tx_medico: 'Si es dudosa, resonancia: 10 quistes o más confirman y menos de 5 descartan entre los 16 y 40 años. Si se confirma, medir presión y riesgo de avance.',
      criterios_tips: 'No dar de alta a un joven de 22 años por una ecografía limpia. No pedir creatinina como tamizaje: es normal por décadas.',
      criterios_trasplante: 'Familiar que quiere donar un riñón, sobre todo si tiene menos de 30 años: resonancia y genética antes de aceptarlo.',
      seguimiento_ambulatorio: 'Con imagen dudosa y sin genética que la aclare, repetir en unos 2 años. En niños en riesgo, medir la presión cada año; un solo quiste antes de los 15 años es muy sospechoso.',
      algoritmo: ['Hablar antes del estudio', 'Ecografía', 'Contar quistes según la edad', 'Duda: resonancia o genética', 'Confirmada: presión y volumen']
    },
    {
      nombre: 'Quistes sin familiares afectados', color: '#5a6b2e',
      definicion: 'Quistes en los dos riñones sin antecedente conocido. Puede ser una variante nueva o una enfermedad distinta.',
      epidemiologia: 'Cerca de 20 % de los casos no tiene antecedente. En series mexicanas fue 25 %.',
      clinica: '¿Los riñones están grandes? ¿Hay quistes en el hígado? ¿De qué murieron los abuelos? Buscar convulsiones, lesiones en la piel de la cara, neumotórax, diabetes temprana o gota juvenil.',
      criterios_dx: 'Riñones grandes con muchos quistes en los dos lados y quistes en el hígado la hacen probable. Los conteos por edad solo valen con un familiar afectado.',
      laboratorio: 'Genética, sobre todo si la imagen es atípica. Un resultado negativo no la descarta cuando el cuadro es típico.',
      imagen: 'Resonancia o tomografía. Una ecografía de los padres puede resolver la duda.',
      dx_diferencial: 'Quistes simples. Enfermedad quística adquirida: riñones pequeños en falla renal, con riesgo de cáncer. Esclerosis tuberosa: angiomiolipomas y epilepsia. Von Hippel-Lindau: tumores de riñón, páncreas y cerebelo. HNF1B: diabetes temprana y magnesio bajo. UMOD: riñón normal o chico con gota juvenil.',
      criterios_tips: 'No aplicar los conteos de ecografía a quien no tiene familiares afectados.',
      criterios_trasplante: 'Nefrología y genética si es unilateral, si los riñones no están grandes o si hay datos fuera del riñón.',
      algoritmo: ['Quistes bilaterales', '¿Riñón grande? ¿Hígado?', 'Datos de otro síndrome', 'Ecografía a los padres', 'Genética si hay duda']
    },
    {
      nombre: '¿Qué tan rápido avanza?', color: '#8a6a2e',
      figura: 'mayo',
      definicion: 'El riñón crece años antes de que baje el filtrado. El volumen, ajustado por talla y edad, predice quién perderá la función.',
      epidemiologia: 'La falla renal llega en promedio cerca de los 60 años: a los 58 con PKD1 y entre los 75 y 80 con PKD2. En cohortes mexicanas, la mediana fue de 57 años.',
      factores_riesgo: ['PKD1, sobre todo variante truncante', 'Sexo masculino', 'Hipertensión u orina roja antes de los 35 años', 'Falla renal en la familia antes de los 60', 'Obesidad', 'Mucha sal'],
      criterios_dx: 'Avance rápido: clase de Mayo 1C, 1D o 1E, o una caída del filtrado de 3 mL/min o más por año, sostenida en varios años y sin otra causa. Un puntaje PROPKD mayor de 6 lo apoya.',
      laboratorio: 'Varias creatininas en 3 a 5 años para trazar la pendiente. Una caída brusca obliga a buscar otra causa.',
      imagen: 'Resonancia o tomografía, sin contraste. Con ecografía se puede estimar, pero subestima el volumen cerca de 11 %.',
      tx_medico: 'Usar la clase para planear: presión, dieta, referencia y donador vivo con tiempo.',
      criterios_tips: 'La clasificación no sirve en enfermedad atípica: de un solo lado, asimétrica o con riñón atrófico. Tampoco con genes distintos de PKD1 y PKD2.',
      criterios_trasplante: 'Nefrología desde el diagnóstico si es 1C o más, o si el filtrado baja rápido.',
      seguimiento_ambulatorio: 'Creatinina y presión en cada visita. Repetir la imagen solo si el resultado cambia una decisión.',
      pronostico: 'Falla renal a 10 años por clase: 1A, 2.4 %; 1B, 11 %; 1C, 38 %; 1D, 47 %; 1E, 67 %.',
      algoritmo: ['Volumen renal total', 'Dividir entre la talla', 'Clase de Mayo', 'Pendiente del filtrado', '1C o más: referir']
    },
    {
      nombre: 'Presión arterial', color: '#8c2e3a',
      definicion: 'Es la manifestación más temprana y la que más se puede cambiar. La mayoría la tiene antes de los 30 años, con filtrado normal.',
      epidemiologia: 'En el ensayo HALT-PKD A, con 558 personas de 18 a 49 años, la meta baja frenó el crecimiento del riñón (5.6 % frente a 6.6 % al año) y redujo la masa del ventrículo y la albuminuria. La caída del filtrado no cambió de forma clara.',
      criterios_dx: 'Metas. De 18 a 49 años con filtrado de 60 o más y presión mayor de 130/85: hasta 110/75 en casa, si la tolera. Con 50 años o más: sistólica menor de 120 en consultorio, con técnica estandarizada.',
      laboratorio: 'Creatinina y potasio al iniciar o subir el bloqueador, como en toda enfermedad renal. Más de 1 g de proteínas al día pide buscar otra nefropatía.',
      complementarios: 'Presión en casa cada semana al ajustar y cada mes ya estable. Medirla también de pie.',
      tx_medico: 'Menos de 5 g de sal al día, peso sano, ejercicio y dejar de fumar.',
      tx_farmacologico: 'Primero un inhibidor de la enzima convertidora o un antagonista del receptor de angiotensina, nunca los dos juntos. Después se agrega un segundo fármaco según la persona.',
      criterios_tips: 'No forzar 110/75 si hay mareo. No aplicar esa meta con filtrado menor de 60: ahí un ensayo usó 110 a 130 de sistólica y se toleró bien.',
      criterios_trasplante: 'Si necesita 3 fármacos o más, buscar otra causa de hipertensión.',
      seguimiento_ambulatorio: 'En mayores de 50 años, Canadá acepta menos de 130 como alternativa. La meta se decide con la persona.',
      algoritmo: ['Medir en casa', 'Bajar la sal', 'IECA o ARA II', 'Meta según edad y filtrado', 'Revisar de pie', '3 fármacos: otra causa']
    },
    {
      nombre: 'Tolvaptán', color: '#4a5a8a',
      figura: 'tolva',
      definicion: 'Bloquea el receptor V2 de la vasopresina y frena los quistes. Es el único fármaco que ha demostrado hacer más lenta esta enfermedad.',
      epidemiologia: 'Reduce la caída del filtrado cerca de 1.3 mL/min por año. Se calcula un año de retraso de la diálisis por cada 3 o 4 de tratamiento. A junio de 2026 no estaba disponible en México.',
      clinica: 'Lo que más se nota es orinar mucho, de 3 a 7 litros más al día, y tener sed. Preguntar por su trabajo, los baños a la mano y si puede beber de noche.',
      criterios_dx: 'Adulto con filtrado de 25 o más y avance rápido: clase 1C a 1E, o caída de 3 mL/min o más por año. Después de los 55 años el beneficio es menos claro y se decide caso por caso.',
      laboratorio: 'Enzimas hepáticas y bilirrubina antes de iniciar, cada mes por 18 meses y luego cada 3 meses. Sodio y creatinina al subir la dosis.',
      dx_diferencial: 'La creatinina sube un poco al empezar y mejora al suspenderlo. No es daño renal.',
      tx_medico: 'Beber agua antes de tener sed y poca sal. Llevar un plan de día enfermo por escrito.',
      tx_farmacologico: 'Iniciar con 45 mg al despertar y 15 mg 8 horas después. Subir a 60 y 30, y luego a 90 y 30, con al menos una semana entre pasos. No usar una tiazida para reducir la orina.',
      criterios_uci: 'Ictericia, náusea o dolor bajo las costillas derechas: suspender y medir enzimas ese día.',
      criterios_tips: 'Contraindicado en embarazo y lactancia, falta de sed o de acceso a agua, sodio alto, obstrucción urinaria, daño hepático que no sea por quistes, y con claritromicina, ketoconazol, itraconazol o ritonavir.',
      seguimiento_ambulatorio: 'Enzimas mayores de 2 veces lo normal: suspender y repetir en 48 a 72 horas. Con 3 veces o más: suspender en definitiva, salvo que haya otra explicación ya resuelta. Vómito, diarrea, fiebre o ayuno: saltar dosis.',
      pronostico: 'Las enzimas suben a más de 3 veces lo normal en cerca de 5 %, casi siempre en los primeros 18 meses. Un daño grave ocurre en 0.06 %.',
      algoritmo: ['¿Avance rápido?', '¿Filtrado de 25 o más?', 'Contraindicaciones', 'Enzimas basales', '45 y 15 mg', 'Enzimas cada mes']
    },
    {
      nombre: 'Agua, dieta y lo que no funciona', color: '#2f6673',
      definicion: 'Los hábitos ayudan a la presión, a los cálculos y al corazón. Varios fármacos que parecían prometedores no sirvieron.',
      epidemiologia: 'En una cohorte mexicana, el riñón creció casi 3 veces más rápido en personas con sobrepeso. Con más sal, el volumen crece más y el filtrado cae antes.',
      criterios_dx: 'Calcular el peso sin los órganos: peso medido, menos el volumen de riñones e hígado en litros, más el peso normal de esos órganos (cerca de 1.9 kg en hombres y 1.5 kg en mujeres).',
      tx_medico: 'Beber 2 a 3 litros de agua repartidos en el día si el filtrado es de 30 o más. Menos de 5 g de sal, 0.8 a 1 g/kg de proteínas y 150 minutos de actividad por semana. No fumar.',
      tx_farmacologico: 'Para frenar los quistes no se usan sirolimus ni everolimus, metformina, estatinas ni análogos de somatostatina. Estatina y metformina sí se usan por sus indicaciones habituales. Los inhibidores de SGLT2 no se recomiendan para esta enfermedad: la guía solo los justifica por insuficiencia cardiaca, y Canadá suma la nefropatía diabética.',
      criterios_tips: 'No pedir más agua a quien tiene filtrado menor de 30, insuficiencia cardiaca o sodio bajo. No indicar dieta cetogénica. No usar desmopresina en niños que mojan la cama. Evitar AINE de forma crónica.',
      algoritmo: ['Agua si el filtrado lo permite', 'Poca sal', 'Peso ajustado', 'Ejercicio', 'No fumar', 'Fármacos solo con indicación']
    },
    {
      nombre: 'Dolor crónico del flanco', color: '#7a5a2e',
      definicion: 'Dolor de más de 3 meses por estiramiento de la cápsula o del pedículo renal. No depende mucho del tamaño del riñón.',
      clinica: 'Separar lo muscular de la espalda, los cálculos, la infección de bajo grado y el dolor del hígado. Preguntar por ánimo y sueño.',
      criterios_dx: 'Se atribuye a los quistes después de descartar columna, cálculo, infección y cáncer.',
      imagen: 'Ecografía o tomografía sin contraste si cambió el dolor. Buscar un quiste dominante.',
      tx_medico: 'Empezar sin fármacos: calor o frío, ejercicio suave, postura, faja de soporte y terapia psicológica.',
      tx_farmacologico: 'Paracetamol primero, y gabapentina o un tricíclico como apoyo. Después tramadol. Un opioide fuerte solo por poco tiempo y con dosis ajustada; evitar meperidina. Los AINE, solo pocos días en dolor agudo y con función estable.',
      tx_intervencionista: 'Quiste dominante: aspirar con esclerosis o destechar. Dolor visceral rebelde: bloqueo celiaco o denervación renal. La nefrectomía es el último recurso.',
      criterios_tips: 'No dejar un AINE de base. No operar sin un quiste que explique el dolor.',
      criterios_trasplante: 'Centro con experiencia y clínica del dolor si no cede. Buscar depresión.',
      algoritmo: ['Descartar otra causa', 'Medidas físicas', 'Paracetamol', 'Adyuvante', '¿Quiste dominante?', 'Referir']
    },
    {
      nombre: 'Orina roja y quiste que sangra', color: '#a83232',
      definicion: 'Un quiste se rompe hacia la vía urinaria y tiñe la orina, o sangra hacia dentro y solo duele.',
      factores_riesgo: ['Riñones grandes', 'Hipertensión', 'Ejercicio intenso o golpe', 'Enfermedad renal avanzada'],
      clinica: '¿Duele? ¿Hay fiebre? ¿Pasa coágulos? ¿Toma anticoagulante? ¿Puede orinar? El quiste que sangra por dentro duele y puede no teñir la orina.',
      criterios_dx: 'Orina roja sin fiebre en alguien ya diagnosticado. Cede sola en 2 a 7 días.',
      laboratorio: 'Hemoglobina, creatinina y examen de orina. Urocultivo si hay fiebre o síntomas.',
      dx_diferencial: 'Cálculo, cistitis, nefropatía por IgA y cáncer de riñón, vejiga o próstata.',
      tx_medico: 'Reposo, líquidos y paracetamol.',
      tx_farmacologico: 'Sin antibiótico si no hay infección comprobada. El ácido tranexámico se ha usado en sangrado grave, con poca evidencia y riesgo de coágulos que obstruyen.',
      tx_intervencionista: 'Embolización si el sangrado es grave o no cede. La nefrectomía es excepcional.',
      criterios_uci: 'Presión baja, hemoglobina que cae o no poder orinar por coágulos.',
      criterios_tips: 'No tratar como infección la orina roja sin fiebre.',
      criterios_trasplante: 'Si dura más de una semana, se repite mucho o hay pérdida de peso, buscar cáncer. En esta enfermedad, el cáncer renal puede dar fiebre y salir en los dos riñones.',
      pronostico: 'Orina roja antes de los 30 años anuncia un avance más rápido.',
      algoritmo: ['¿Fiebre?', '¿Coágulos o retención?', 'Reposo y líquidos', 'Sin antibiótico', 'Más de una semana: estudiar']
    },
    {
      nombre: 'Fiebre: quiste infectado', color: '#b0562a',
      definicion: 'Infección dentro de un quiste del riñón o del hígado. La mayoría de los antibióticos entra mal, por eso el tratamiento es largo.',
      factores_riesgo: ['Infección urinaria reciente', 'Instrumentación urinaria o biliar', 'Diálisis o inmunosupresión', 'Quiste infectado previo'],
      clinica: 'Fiebre mayor de 38 °C con dolor en el flanco o en el hígado. El urocultivo puede ser negativo.',
      criterios_dx: 'Sospecha: fiebre, dolor abdominal agudo y proteína C reactiva de 50 mg/L o más, o leucocitos mayores de 11 000. Es probable con al menos 2 datos de 2 categorías distintas: clínica, cultivo, imagen y respuesta al antibiótico.',
      laboratorio: 'Urocultivo y hemocultivos antes del antibiótico. Biometría, proteína C reactiva y creatinina.',
      imagen: 'Ecografía, tomografía o resonancia para excluir otra causa: quiste nuevo complejo, gas o pared gruesa. PET con FDG si se necesita confirmar.',
      dx_diferencial: 'Quiste que sangró: duele, pero sin fiebre y con proteína C reactiva normal. También cálculo infectado, colangitis y apendicitis.',
      tx_medico: 'Buscar obstrucción: un cálculo que tapa un riñón infectado se drena de urgencia.',
      tx_farmacologico: 'Quiste renal: fluoroquinolona o trimetoprim con sulfametoxazol, que penetran mejor, por 4 a 6 semanas y según cultivo. Quiste hepático: cefalosporina de tercera generación intravenosa, con o sin fluoroquinolona, por al menos 4 semanas. Las quinolonas pueden dañar aorta y tendones.',
      tx_intervencionista: 'En el riñón, el drenaje se necesita pocas veces. En el hígado se valora si no mejora en 48 a 72 horas, o antes de 48 horas si hay sepsis, inmunosupresión, germen resistente o un quiste mayor de 8 cm.',
      criterios_uci: 'Sepsis, vómito que impide tomar el antibiótico, un solo riñón u obstrucción.',
      criterios_tips: 'No tratar bacterias ni leucocitos en la orina sin síntomas, salvo en el embarazo. No dar 7 días a un quiste infectado.',
      seguimiento_ambulatorio: 'Si recae: buscar cálculo o un quiste mal drenado, con infectología.',
      algoritmo: ['Cultivos', 'Imagen: ¿obstrucción?', '2 datos de 2 categorías', 'Antibiótico que penetre', '4 a 6 semanas', 'Sin mejoría en 72 h: repetir imagen']
    },
    {
      nombre: 'Cálculos y gota', color: '#6b5a3a',
      definicion: 'Los quistes deforman la vía urinaria y la orina se estanca. Los cálculos son 1.8 veces más frecuentes que en los familiares sanos.',
      epidemiologia: 'Los de ácido úrico son más comunes que en la población general.',
      clinica: 'El cólico se parece al dolor de un quiste. Preguntar por cálculos previos y pedir que guarde el que expulse.',
      criterios_dx: 'Tomografía sin contraste y de baja dosis: la ecografía falla, porque las calcificaciones de los quistes confunden.',
      laboratorio: 'Con cálculos conocidos: orina de 24 horas y análisis del cálculo. Ácido úrico en sangre.',
      tx_medico: 'Líquidos para orinar al menos 2.5 litros al día, menos sal y menos carne roja.',
      tx_farmacologico: 'El ácido úrico alto sin ataques no se trata con fármacos. Si ya hay gota, alopurinol en dosis baja que se sube poco a poco.',
      tx_intervencionista: 'El cálculo que obstruye es más difícil de tratar aquí: urología con experiencia. Con fiebre, primero drenar.',
      criterios_uci: 'Cólico con fiebre, un solo riñón o falta de orina.',
      criterios_tips: 'Gota en la adolescencia con quistes: pensar en otra enfermedad, la tubulointersticial por UMOD.',
      seguimiento_ambulatorio: 'El tratamiento de la gota está en su tema.',
      algoritmo: ['Tomografía sin contraste', '¿Fiebre u obstrucción?', 'Orina de 24 horas', '2.5 litros de orina', 'Prevención según el cálculo']
    },
    {
      nombre: 'Aneurisma intracraneal', color: '#6a3f73',
      figura: 'aneurisma',
      definicion: 'Dilatación de una arteria del cerebro. Es más frecuente aquí, pero la mayoría nunca se rompe.',
      epidemiologia: 'Lo tiene cerca de 13 % de las personas con esta enfermedad, frente a 3 % de la población. Se rompe en 0.57 de cada 1000 por año, cerca de 7 veces más que en la población, y a una edad menor, alrededor de los 41 años.',
      factores_riesgo: ['Aneurisma o hemorragia en la familia: 4 veces más', 'Hemorragia subaracnoidea previa', 'Tabaco', 'Presión sin control', 'Sexo femenino y mayor edad'],
      clinica: 'Preguntar por aneurisma, hemorragia cerebral o muerte súbita sin explicar en la familia. Enseñar a reconocer la cefalea en trueno: la peor de su vida, máxima en menos de un minuto.',
      criterios_dx: 'Se recomienda buscarlo si tuvo una hemorragia subaracnoidea o si un familiar tuvo aneurisma, hemorragia o muerte súbita, siempre que pueda recibir tratamiento. Se comenta si no conoce su historia familiar, antes de un trasplante o cirugía mayor, y antes de un embarazo con esos antecedentes.',
      imagen: 'Angiorresonancia de tiempo de vuelo, sin gadolinio. Angiotomografía si no se puede. Detectan bien los de 5 mm o más.',
      tx_medico: 'Dejar de fumar y controlar la presión: lo único que reduce el riesgo en todos.',
      tx_intervencionista: 'Lo decide un centro con volumen alto. Tratar un aneurisma sin romper se complica en 5 a 8 %, así que muchos pequeños solo se vigilan.',
      criterios_uci: 'Cefalea en trueno: urgencias y tomografía de cráneo, aunque ya haya cedido.',
      criterios_tips: 'No buscarlo sin explicar antes qué pasaría si aparece uno. No se busca de rutina en niños.',
      criterios_trasplante: 'Quien no tiene riesgo alto, pero lo pide ya informado, puede hacerse el estudio. Canadá sugiere ofrecer esa conversación a todos.',
      seguimiento_ambulatorio: 'Con riesgo alto y estudio negativo, repetir cada 5 a 10 años.',
      algoritmo: ['Cefalea en trueno: urgencias', 'Antecedente propio y familiar', 'Hablar de ventajas y límites', 'Angiorresonancia sin gadolinio', 'Tabaco y presión', 'Repetir en 5 a 10 años']
    },
    {
      nombre: 'Hígado, corazón y hernias', color: '#3f6b52',
      definicion: 'Los quistes del hígado son la manifestación más común fuera del riñón. Más de 80 % los tiene a los 30 años y casi nunca dañan la función hepática.',
      epidemiologia: 'Da síntomas en menos de 5 %, sobre todo mujeres. El prolapso mitral se encuentra en 3 a 26 %.',
      clinica: 'Llenarse pronto, reflujo, falta de aire o vientre grande. Revisar hernias y auscultar soplos.',
      criterios_dx: 'Ver el hígado en la misma imagen del riñón. Es grave cuando el volumen da síntomas que quitan calidad de vida, no por las enzimas.',
      laboratorio: 'Las enzimas hepáticas no se vigilan solo por los quistes.',
      imagen: 'Ecocardiograma si hay soplo, presión difícil o aneurisma torácico en la familia. La aorta se busca solo con antecedente familiar.',
      tx_medico: 'Con hígado grande, vigilar desnutrición y masa muscular.',
      tx_farmacologico: 'Análogo de somatostatina de acción prolongada si el hígado es muy grande y da síntomas graves. Se revisa a los 6 a 12 meses y se suspende si no ayuda. El ácido ursodesoxicólico no sirve.',
      tx_intervencionista: 'Destechar o aspirar quistes grandes, resecar una parte o trasplantar el hígado en casos extremos.',
      criterios_uci: 'Hernia dolorosa que no se reduce, ictericia o ascitis nueva.',
      criterios_tips: 'Evitar estrógenos si hay muchos quistes en el hígado: pueden hacerlos crecer.',
      criterios_trasplante: 'Centro con experiencia si hay síntomas. Con filtrado menor de 30 y necesidad de trasplante hepático, se valora hígado y riñón.',
      algoritmo: ['Ver el hígado en la imagen', '¿Síntomas por volumen?', 'Sin estrógenos', 'Referir', 'Revisar hernias y soplos']
    },
    {
      nombre: 'Embarazo y anticoncepción', color: '#a0526b',
      definicion: 'La mayoría de los embarazos llega a buen fin. El riesgo sube con hipertensión previa, proteinuria o filtrado bajo.',
      epidemiologia: 'En una serie, 16 % desarrolló hipertensión nueva y 11 % preeclampsia. Con hipertensión previa, la preeclampsia llegó a 54 %.',
      clinica: 'Hablarlo antes del embarazo, también con los hombres. Revisar presión, función renal, fármacos y antecedente de aneurisma.',
      criterios_dx: 'Meta de presión en el embarazo: menos de 135/85, medida de preferencia en casa. No se usa la meta de 110/75.',
      laboratorio: 'Cada mes: creatinina, proteínas en orina y examen con cultivo. La bacteriuria sin síntomas sí se trata.',
      imagen: 'Ecografía o resonancia si hay dolor abdominal. Una ecografía fetal normal no descarta la enfermedad.',
      tx_medico: 'Consejo genético: 50 % de riesgo en cada embarazo. Con la variante conocida se puede ofrecer diagnóstico antes de implantar.',
      tx_farmacologico: 'Suspender tolvaptán al menos 4 semanas antes, y el IECA o ARA II antes de buscar el embarazo. Labetalol, nifedipino de acción prolongada o metildopa. Aspirina de 75 a 150 mg al día de la semana 12 a la 36. En la lactancia se puede usar enalapril o captopril si hace falta.',
      criterios_uci: 'Cefalea intensa, presión de 160/110 o más, o dolor en el vientre alto.',
      criterios_tips: 'No indicar cesárea solo por los quistes. Con quistes en el hígado, preferir dispositivo intrauterino o progestágeno solo.',
      criterios_trasplante: 'Embarazo de alto riesgo con obstetricia y nefrología.',
      seguimiento_ambulatorio: 'Revisión de nefrología antes de los 6 meses después del parto. La preeclampsia está en su tema.',
      algoritmo: ['Consulta antes del embarazo', 'Cambiar fármacos', '¿Buscar aneurisma?', 'Aspirina desde la semana 12', 'Control cada mes', 'Nefrología tras el parto']
    },
    {
      nombre: 'Enfermedad avanzada y trasplante', color: '#4a4a6a',
      definicion: 'El trasplante es el mejor tratamiento de la falla renal en esta enfermedad, de preferencia con donador vivo y antes de la diálisis.',
      epidemiologia: 'En una serie mexicana, 40 % recibió el riñón de un familiar vivo, y solo 4 % necesitó que le quitaran un riñón antes.',
      clinica: 'Preguntar desde el estadio 4 quién podría donar. Los familiares donadores deben estudiarse para no trasplantar un riñón con la misma enfermedad.',
      criterios_dx: 'Se piensa en quitar un riñón propio solo por infección grave o repetida, sangrado que se repite, cálculos con síntomas, dolor intratable, sospecha de cáncer, hernia o falta de espacio para el injerto.',
      laboratorio: 'Hemoglobina: tratar la anemia para no transfundir, porque la transfusión sensibiliza. Después del trasplante puede haber exceso de glóbulos rojos.',
      imagen: 'Valorar resonancia o tomografía de los riñones propios en el año previo al trasplante, y la búsqueda de aneurisma.',
      tx_medico: 'Hemodiálisis o diálisis peritoneal, según la persona. La peritoneal es viable; se piensa dos veces con riñones o hígado enormes, y las hernias se reparan antes.',
      tx_farmacologico: 'La inmunosupresión es la misma que en otros trasplantes. Los inhibidores de HIF para la anemia no se usan antes de la diálisis.',
      tx_intervencionista: 'Si hay que quitar un riñón: uno, no los dos, y durante o después del trasplante, no antes, siempre que se pueda.',
      criterios_tips: 'No quitar los riñones de rutina: se pierde orina y se adelanta la diálisis. No calcular el índice de masa corporal sin restar el peso de los quistes.',
      criterios_trasplante: 'Centro de trasplante antes de necesitar diálisis.',
      pronostico: 'Los resultados del trasplante son parecidos a los de otras causas y mejores que en la nefropatía diabética.',
      algoritmo: ['Referir antes de la diálisis', 'Buscar donador vivo', 'Estudiar al familiar donador', 'Evitar transfusiones', 'Nefrectomía solo con indicación']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Cuando alguien con esta enfermedad se interna, casi siempre es por fiebre, dolor o sangrado. Tres preguntas ordenan el caso: ¿hay obstrucción?, ¿hay infección?, ¿la cefalea fue súbita?',
    parametros: [
      'Temperatura, dolor y respuesta al antibiótico a las 48 a 72 horas',
      'Color de la orina, coágulos y volumen',
      'Hemoglobina, creatinina y potasio',
      'Sodio y balance si toma tolvaptán: suspenderlo en ayuno, vómito o cirugía',
      'Presión de pie si se ajustó el tratamiento',
      'Interacciones: claritromicina, azoles y diltiazem con tolvaptán'
    ],
    criterios_uci_general: 'Cefalea en trueno, sepsis, obstrucción con fiebre, sangrado con presión baja o retención por coágulos.',
    criterios_tips_general: 'No dar AINE de base. No tratar leucocitos en la orina sin síntomas. No cortar el antibiótico de un quiste infectado a los 7 días. No sumar IECA y ARA II.',
    criterios_trasplante_general: 'Hoy: cefalea en trueno, obstrucción con fiebre. En semanas: clase 1C o más, filtrado que baja 3 o más por año, dolor que no cede. Antes de la diálisis: centro de trasplante.',
    prevencion: '<strong>Familia:</strong> ofrecer estudio a hermanos e hijos adultos. <strong>Presión:</strong> medirla en casa desde joven. <strong>Tabaco:</strong> dejarlo protege también al cerebro. <strong>Riñón:</strong> poca sal, agua suficiente y sin AINE. <strong>Embarazo:</strong> planearlo.'
  }
};

export const compCites = {
  'Familiar en riesgo: buscarla bien': { definicion: [1], epidemiologia: [2], factores_riesgo: [1], clinica: [1, 3], criterios_dx: [1], laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_medico: [1], criterios_trasplante: [1], seguimiento_ambulatorio: [1] },
  'Quistes sin familiares afectados': { epidemiologia: [1, 2], criterios_dx: [1], laboratorio: [1], imagen: [1], dx_diferencial: [1], criterios_tips: [1] },
  '¿Qué tan rápido avanza?': { definicion: [1], epidemiologia: [1, 2], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], imagen: [1, 3], criterios_tips: [1], pronostico: [1] },
  'Presión arterial': { definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], complementarios: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1], seguimiento_ambulatorio: [3] },
  'Tolvaptán': { definicion: [1], epidemiologia: [1, 2], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], seguimiento_ambulatorio: [1], pronostico: [1] },
  'Agua, dieta y lo que no funciona': { epidemiologia: [1, 2], criterios_dx: [1], tx_medico: [1], tx_farmacologico: [1, 3], criterios_tips: [1] },
  'Dolor crónico del flanco': { definicion: [1], criterios_dx: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_trasplante: [1] },
  'Orina roja y quiste que sangra': { definicion: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_trasplante: [1], pronostico: [1] },
  'Fiebre: quiste infectado': { definicion: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], seguimiento_ambulatorio: [1] },
  'Cálculos y gota': { definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1] },
  'Aneurisma intracraneal': { epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], imagen: [1], tx_medico: [1], tx_intervencionista: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1, 3], seguimiento_ambulatorio: [1, 3] },
  'Hígado, corazón y hernias': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Embarazo y anticoncepción': { definicion: [5], epidemiologia: [5], criterios_dx: [1, 5], laboratorio: [1], imagen: [1], tx_medico: [1, 5], tx_farmacologico: [1, 5], criterios_tips: [1, 5], seguimiento_ambulatorio: [1] },
  'Enfermedad avanzada y trasplante': { definicion: [1], epidemiologia: [2], criterios_dx: [1, 4], laboratorio: [1], imagen: [1], tx_medico: [1, 3], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1, 4], pronostico: [1] }
};

export const estigmasTitulo = 'Frases que orientan';
export const estigmas = [
  { s: '«Mi papá se dializa y nadie sabe por qué»', p: 'Enfermedad hereditaria sin diagnóstico', desc: 'Preguntar por quistes y ofrecer ecografía.' },
  { s: '«Tengo 26 años y ya me sube la presión»', p: 'Hipertensión temprana', desc: 'Pensar en los riñones: palpar, preguntar por la familia y pedir ecografía.' },
  { s: '«Me dio el dolor de cabeza más fuerte de mi vida, de golpe»', p: 'Hemorragia subaracnoidea', desc: 'Urgencias, aunque ya se le haya quitado.' },
  { s: '«Tomé 7 días de antibiótico y volvió la fiebre»', p: 'Quiste infectado', desc: 'Cultivos, imagen y 4 a 6 semanas de un antibiótico que penetre.' },
  { s: '«Oriné rojo después de correr, sin dolor ni fiebre»', p: 'Quiste que se rompió', desc: 'Líquidos y reposo. Cede en 2 a 7 días y no necesita antibiótico.' },
  { s: '«Me lleno con dos bocados y mi vientre crece»', p: 'Hígado poliquístico', desc: 'Ver el volumen del hígado y revisar si toma estrógenos.' }
];

export const escalaRefs = {
  'Ecografía en el familiar en riesgo (calculadora disponible)': [1],
  'Volumen renal por elipsoide (calculadora disponible)': [1],
  'Clasificación de Mayo (calculadora disponible)': [1],
  'Puntaje PROPKD (calculadora disponible)': [1],
  '¿Candidato a tolvaptán? (calculadora disponible)': [1, 2],
  '¿Buscar aneurisma cerebral? (calculadora disponible)': [1, 3],
  'Fiebre y dolor: ¿quiste infectado? (calculadora disponible)': [1]
};
export const escalaCalc = {
  'Ecografía en el familiar en riesgo (calculadora disponible)': 'pqEco',
  'Volumen renal por elipsoide (calculadora disponible)': 'pqVol',
  'Clasificación de Mayo (calculadora disponible)': 'pqMayo',
  'Puntaje PROPKD (calculadora disponible)': 'pqPropkd',
  '¿Candidato a tolvaptán? (calculadora disponible)': 'pqTolva',
  '¿Buscar aneurisma cerebral? (calculadora disponible)': 'pqAneu',
  'Fiebre y dolor: ¿quiste infectado? (calculadora disponible)': 'pqQuiste'
};

export const compGroups = [
  { title: 'Reconocer', items: ['Familiar en riesgo: buscarla bien', 'Quistes sin familiares afectados', '¿Qué tan rápido avanza?'] },
  { title: 'Frenar el daño', items: ['Presión arterial', 'Tolvaptán', 'Agua, dieta y lo que no funciona'] },
  { title: 'Problemas de los quistes', items: ['Dolor crónico del flanco', 'Orina roja y quiste que sangra', 'Fiebre: quiste infectado', 'Cálculos y gota'] },
  { title: 'Fuera del riñón y a largo plazo', items: ['Aneurisma intracraneal', 'Hígado, corazón y hernias', 'Embarazo y anticoncepción', 'Enfermedad avanzada y trasplante'] }
];

export const complicacionesIntro = 'Catorce fichas en cuatro grupos. Si solo hay tiempo para tres: la presión, el quiste infectado y el aneurisma.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Otras medidas',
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
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'El diagnóstico sale de tres cosas: la historia familiar, la edad y el número de quistes en la ecografía.';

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
  root: { title: 'Riñones con quistes', color: '#3b6a7d', target: 'definicion' },
  branches: [
    { title: 'Familiar afectado', sub: 'Ecografía', color: '#3b6a7d', target: 'diagnostico', leaves: [
      { title: 'Cumple el conteo', sub: 'Confirmada', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Dudosa', sub: 'Resonancia o genética', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Enfermedad confirmada', sub: '¿Avanza rápido?', color: '#8a6a2e', target: 'clasificacion', leaves: [
      { title: 'Mayo 1A y 1B', sub: 'Presión y hábitos', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Mayo 1C a 1E', sub: 'Nefrología pronto', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Aneurisma en la familia', sub: 'Angiorresonancia', color: '#6a3f73', target: 'complicaciones' }
    ] },
    { title: 'Síntoma nuevo', sub: 'Fiebre, sangre o cefalea', color: '#a83232', target: 'complicaciones', leaves: [
      { title: 'Fiebre y dolor', sub: 'Quiste infectado', color: '#b0562a', target: 'complicaciones' },
      { title: 'Cefalea en trueno', sub: 'Urgencias', color: '#a83232', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1], laboratorio: [1], no_invasivos: [1], imagen: [1, 3] };
export const clasificacionCite = [1];
export const seguimientoCite = [1];
export const figurasDefinicion = ['rinones'];
export const figurasClasificacion = ['mayo'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#6a3f73';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;

// Riñón en corte. Los quistes son círculos translúcidos.
const CORTEZA = '#b5654f', MEDULA = '#8f4436', PELVIS = '#ecd9a6', QUISTE = '#bcd6df', BORDEQ = '#6f97a6';
const rinon = `<path d="M8 -52 C44 -56 56 -22 54 4 C52 36 34 58 6 54 C-10 51 -8 34 -14 22 C-20 10 -20 -8 -14 -20 C-8 -32 -10 -48 8 -52 Z" fill="${CORTEZA}" stroke="${MEDULA}" stroke-width="2"/>
  <path d="M12 -34 L36 -30 L20 -14 Z M24 -8 L44 -2 L24 6 Z M18 14 L38 24 L14 34 Z" fill="${MEDULA}"/>
  <path d="M-16 -14 Q6 -16 16 -26 Q12 -8 26 -1 Q12 6 14 24 Q4 12 -16 12 Z" fill="${PELVIS}"/>`;
const quistes = [[6, -45, 8.5], [22, -43, 9.5], [38, -33, 9], [-4, -34, 6.5], [11, -29, 7], [26, -26, 8], [47, -17, 8.5], [36, -13, 6.5], [-11, -21, 7], [20, -11, 7.5], [50, 0, 7.5], [33, 3, 8.5], [16, 5, 6], [48, 16, 8.5], [30, 20, 7.5], [-11, 21, 7], [16, 19, 6], [41, 33, 8.5], [24, 35, 8], [6, 32, 8], [27, 48, 7.5], [10, 48, 8.5], [-5, 41, 7]]
  .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${QUISTE}" stroke="${BORDEQ}" stroke-width="1"/><path d="M${x - r * 0.5} ${y - r * 0.3} Q${x - r * 0.25} ${y - r * 0.7} ${x + r * 0.15} ${y - r * 0.68}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".85"/>`).join('');

// Clasificación de Mayo: volumen = 150 x (1 + tasa)^edad, en eje logarítmico.
const mx = e => 62 + (e - 20) * 5.6;
const my = v => 268 - Math.log(v / 150) / Math.log(100) * 236;
const mv = (a, e) => 150 * Math.pow(1 + a / 100, e);
const banda = (a, b, c) => {
  const arr = [], ab = [];
  for (let e = 20; e <= 80; e += 5) { arr.push(`${mx(e).toFixed(1)} ${my(Math.min(mv(b, e), 15000)).toFixed(1)}`); ab.unshift(`${mx(e).toFixed(1)} ${my(Math.min(mv(a, e), 15000)).toFixed(1)}`); }
  return `<path d="M${arr.join(' L')} L${ab.join(' L')} Z" fill="${c}" opacity=".5"/>`;
};

export const figuras = {
  'rinones': {
    titulo: 'Riñón normal y riñón poliquístico',
    fuente: 'Guía KDIGO 2025 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="pq-r-t pq-r-d">
      <title id="pq-r-t">Riñón normal y riñón poliquístico</title>
      <desc id="pq-r-d">A la izquierda, un riñón normal en corte. A la derecha, un riñón mucho más grande lleno de quistes. El filtrado puede seguir normal por décadas mientras el riñón crece.</desc>
      <g transform="translate(108 112) scale(.8)">${rinon}</g>
      <g transform="translate(326 106) scale(1.72)">${rinon}${quistes}</g>
      <text x="126" y="222" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Normal</text>
      <text x="126" y="243" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Largo de 10 a 12 cm</text>
      <text x="358" y="222" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Poliquístico</text>
      <text x="358" y="243" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Crece años antes de fallar</text>
    </svg>`
  },
  'eco': {
    titulo: 'Con un familiar afectado: ¿cuántos quistes?',
    fuente: 'Guía KDIGO 2025, figuras 3 y 4 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="pq-e-t pq-e-d">
      <title id="pq-e-t">Conteo de quistes por edad en la ecografía</title>
      <desc id="pq-e-d">15 a 29 años: confirma con 3 o más en total; sin quistes no descarta del todo. 30 a 39 años: confirma con 3 o más; descarta con ninguno. 40 a 59 años: confirma con 2 o más en cada riñón; descarta con menos de 2 en total. 60 años o más: confirma con 4 o más en cada riñón.</desc>
      <text x="16" y="20" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Edad</text>
      <text x="116" y="20" font-size="13.5" font-weight="700" fill="${ROJO}">Confirma</text>
      <text x="302" y="20" font-size="13.5" font-weight="700" fill="${VERDE}">Descarta</text>
      ${[['15 a 29', '3 o más en total', 'Cero: no es seguro'], ['30 a 39', '3 o más en total', 'Cero'], ['40 a 59', '2 o más por riñón', 'Menos de 2 en total'], ['60 o más', '4 o más por riñón', 'Sin criterio']].map(([a, b, c], i) => `
      <rect x="6" y="${30 + i * 48}" width="468" height="42" rx="7" fill="var(--panel)" stroke="var(--line)"/>
      <text x="16" y="${56 + i * 48}" font-size="15" font-weight="700" fill="var(--ink)">${a}</text>
      <text x="116" y="${56 + i * 48}" font-size="14.5" fill="var(--ink)">${b}</text>
      <text x="302" y="${56 + i * 48}" font-size="14.5" fill="var(--ink)">${c}</text>`).join('')}
      <text x="16" y="246" font-size="13.5" fill="var(--ink-dim)">Entre los dos: resonancia o prueba genética</text>
    </svg>`
  },
  'mayo': {
    titulo: 'Clasificación de Mayo',
    fuente: 'Guía KDIGO 2025, figura 8 (gráfica propia calculada con la misma fórmula).',
    html: `<svg viewBox="0 0 480 326" role="img" aria-labelledby="pq-m-t pq-m-d">
      <title id="pq-m-t">Clases 1A a 1E según edad y volumen renal</title>
      <desc id="pq-m-d">El volumen renal dividido entre la talla se compara con la edad. Crecimiento anual menor de 1.5 por ciento: 1A. De 1.5 a 3: 1B. De 3 a 4.5: 1C. De 4.5 a 6: 1D. Más de 6: 1E. A los 40 años, 1C empieza cerca de 490 mililitros por metro.</desc>
      ${banda(0, 1.5, '#3f6b52')}${banda(1.5, 3, '#8fae6a')}${banda(3, 4.5, '#d9b24a')}${banda(4.5, 6, '#d08345')}${banda(6, 60, '#b0483f')}
      <path d="M62 32 V268 H398" fill="none" stroke="var(--ink-dim)" stroke-width="1.5"/>
      ${[150, 500, 1500, 5000, 15000].map(v => `<path d="M58 ${my(v).toFixed(1)} H398" stroke="var(--line)" stroke-dasharray="3 4"/><text x="54" y="${(my(v) + 5).toFixed(1)}" font-size="13" fill="var(--ink-dim)" text-anchor="end">${v >= 1000 ? String(v).replace(/(\d{3})$/, ' $1') : v}</text>`).join('')}
      ${[20, 30, 40, 50, 60, 70, 80].map(e => `<text x="${mx(e)}" y="286" font-size="13" fill="var(--ink-dim)" text-anchor="middle">${e}</text>`).join('')}
      <text x="230" y="310" font-size="13.5" fill="var(--ink)" text-anchor="middle">Edad en años</text>
      <text x="8" y="16" font-size="13.5" fill="var(--ink)">Volumen renal ÷ talla (mL/m)</text>
      ${[['1E', 6, 16, ROJO], ['1D', 4.5, 6, '#a85f24'], ['1C', 3, 4.5, AMBAR], ['1B', 1.5, 3, '#5f7d3c'], ['1A', 0, 1.5, VERDE]].map(([n, a, b, c]) => `<text x="408" y="${((my(mv(a, 80)) + my(Math.min(mv(b, 80), 15000))) / 2 + (n === '1E' ? -8 : 5)).toFixed(1)}" font-size="15" font-weight="700" fill="${c}">${n}</text>`).join('')}
      <text x="434" y="${(my(mv(5.25, 80)) + 5).toFixed(1)}" font-size="13" fill="var(--ink-dim)">47 %</text>
      <text x="434" y="${(my(mv(3.75, 80)) + 5).toFixed(1)}" font-size="13" fill="var(--ink-dim)">38 %</text>
      <text x="434" y="${(my(mv(2.25, 80)) + 5).toFixed(1)}" font-size="13" fill="var(--ink-dim)">11 %</text>
      <text x="434" y="${(my(mv(0.75, 80)) + 5).toFixed(1)}" font-size="13" fill="var(--ink-dim)">2 %</text>
      <text x="434" y="${((my(mv(6, 80)) + my(15000)) / 2 - 8).toFixed(1)}" font-size="13" fill="var(--ink-dim)">67 %</text>
      <text x="472" y="306" font-size="12.5" fill="var(--ink-dim)" text-anchor="end">%: falla a 10 años</text>
    </svg>`
  },
  'tolva': {
    titulo: 'Tolvaptán: dosis y vigilancia',
    fuente: 'Guía KDIGO 2025, figuras 28 a 30 (dibujo propio).',
    html: `<svg viewBox="0 0 480 296" role="img" aria-labelledby="pq-t-t pq-t-d">
      <title id="pq-t-t">Dosis de tolvaptán y vigilancia del hígado</title>
      <desc id="pq-t-d">Dosis al despertar y 8 horas después: 45 y 15 miligramos, luego 60 y 30, luego 90 y 30, con al menos una semana entre pasos. Enzimas hepáticas antes de iniciar, cada mes por 18 meses y luego cada 3 meses. Más de 2 veces lo normal: suspender y repetir en 48 a 72 horas. 3 veces o más: suspender en definitiva.</desc>
      ${[['45 + 15 mg', 'Inicio', 6, 92], ['60 + 30 mg', 'Segundo paso', 166, 66], ['90 + 30 mg', 'Meta', 326, 40]].map(([d, t, x, y]) => `
      <rect x="${x}" y="${y}" width="148" height="${134 - y}" rx="6" fill="var(--panel)" stroke="${AZUL}" stroke-width="1.5"/>
      <text x="${x + 74}" y="${y - 8}" font-size="15.5" font-weight="700" fill="var(--ink)" text-anchor="middle">${d}</text>
      <text x="${x + 74}" y="${124}" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">${t}</text>`).join('')}
      <text x="6" y="16" font-size="13.5" fill="var(--ink-dim)">Al despertar + 8 horas después. Una semana o más por paso</text>
      ${caja(146, 46, 'Enzimas hepáticas', 'Antes, cada mes por 18 meses y luego cada 3 meses', VERDE)}
      ${caja(198, 46, 'Más de 2 veces lo normal', 'Suspender y repetir en 48 a 72 horas', AMBAR)}
      ${caja(250, 44, '3 veces o más', 'Suspender en definitiva, salvo otra causa resuelta', ROJO)}
    </svg>`
  },
  'aneurisma': {
    titulo: '¿A quién buscarle un aneurisma?',
    fuente: 'Guía KDIGO 2025 y comentario canadiense 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 246" role="img" aria-labelledby="pq-a-t pq-a-d">
      <title id="pq-a-t">Decisión sobre la búsqueda de aneurisma cerebral</title>
      <desc id="pq-a-d">Cefalea en trueno: urgencias. Hemorragia previa o familiar con aneurisma, hemorragia o muerte súbita: se recomienda. Historia familiar desconocida, trasplante o cirugía mayor: se comenta. Sin riesgo: se informa y se respeta su decisión.</desc>
      ${caja(4, 54, 'Cefalea en trueno', 'Urgencias. No es tamizaje', ROJO)}
      ${caja(64, 54, 'Antecedente propio o familiar', 'Se recomienda: angiorresonancia sin gadolinio', MORADO)}
      ${caja(124, 54, 'Familia desconocida, trasplante, cirugía mayor', 'Se comenta y se decide', AMBAR)}
      ${caja(184, 54, 'Sin factores de riesgo', 'Se informa. Si lo pide ya informado, se puede', VERDE)}
    </svg>`
  }
};
