// topics/nefropatia-tubulointersticial/content.js - Nefropatía túbulo-intersticial, vista por un internista.
//
// Alcance: nefritis intersticial aguda (sospecha, biopsia, fármacos, infección, corticoide, inmunoterapia), causas autoinmunes (TINU,
//   Sjögren, IgG4), formas crónicas (litio, ácido aristolóquico, nefropatía mesoamericana, hereditarias) y tubulopatías con acidosis.
//   Se enlaza, sin repetirlo, con lesion-renal-aguda (estadios y diálisis), equilibrio-acido-base (anión gap urinario y tipos de
//   acidosis tubular), antifosfolipido-sjogren (diagnóstico de Sjögren), sarcoidosis, zoonosis-bacterianas-clasicas (leptospirosis),
//   enfermedad-renal-cronica y enfermedad-renal-poliquistica (HNF1B). El contraste, la vancomicina y los demás tóxicos van en su propio tema.
//
// Fuentes: [1] revisión sistemática de tratamiento 2025, [2] nefritis o daño tubular 2019, [3] infección o antibiótico 2024,
//   [4] IBP 2014, [5] inmunoterapia 2023, [6] TINU 2025, [7] Sjögren 2021, [8] IgG4 2026, [9] litio 2023, [10] ácido aristolóquico 2017,
//   [11] nefropatía mesoamericana 2020, [12] hereditaria 2022, [13] acidosis distal 2021, [14] acidosis proximal 2019,
//   [15] duración del corticoide 2018. De [15] solo se leyó el resumen, y solo se citan datos que están en él.
//
// Avisos de lectura:
//   - Corticoide: [1] reúne 23 estudios, solo 3 aleatorizados, con certeza muy baja. Se escribe como decisión, no como obligación.
//   - Latencias (8 a 15, 76 y 234 días): son de [2]. [3] escribe 7 a 10 días para antibióticos. Ninguna descarta.
//   - [7] escribe "urine pH < 5.5" al definir la acidosis distal: es una errata, lo contrario de lo que dicen [13] y [14]. No se usa.
//   - [13] pide pH urinario mayor de 6 con acidemia; equilibrio-acido-base usa 5.3 (Palmer 2021). Se dicen los dos.
//   - Inmunoterapia: los grados y dosis son los de ASCO tal como los resume [5].
//   - Mesoamericana: criterios de la tabla 1 de [11], que son una propuesta. Los autores aceptan una sola medición para sospechar.
export const meta = {
  id: 'nefropatia-tubulointersticial',
  titulo: 'Nefropatía túbulo-intersticial',
  accent: '#3b6a7d'
};

export const definicionText = `<p style="margin:0 0 14px;">Es el daño que empieza en los <strong>túbulos y el tejido que los rodea</strong>, no en el glomérulo. Por eso hay poca proteína en la orina, pocos hematíes y, muchas veces, ningún síntoma.</p>
<p style="margin:0 0 14px;">La forma <strong>aguda</strong> es una inflamación, casi siempre por un <strong>fármaco</strong>. La forma <strong>crónica</strong> deja cicatriz: litio, hierbas, calor extremo en el campo o genes. Algunas fallan de otra manera: el filtrado es normal y se pierden potasio, bicarbonato o fosfato.</p>
<p style="margin:0;">La regla del tema: <strong>creatinina que sube sin explicación, revisar todos los fármacos de los últimos meses</strong>. Retirar pronto al culpable es lo que más protege al riñón.</p>`;
export const definicionCite = [2, 3, 12];

export const bibliografia = [
  'Yu Y, Biros E, Chang X, Mallett AJ. A Systematic Review of Treatment for Acute Interstitial Nephritis. Kidney Int Rep. 2025;10(8):2575-2584. doi:10.1016/j.ekir.2025.05.009',
  'Moledina DG, Parikh CR. Differentiating Acute Interstitial Nephritis from Acute Tubular Injury: A Challenge for Clinicians. Nephron. 2019;143(3):211-216. doi:10.1159/000501207',
  'Muhammad A, Zhang Y, Huang L, Yuan Q, Wang W, Pu J, et al. The diagnosis of acute interstitial nephritis caused by infection versus antibiotic-induced interstitial nephritis: a narrative review. Clin Kidney J. 2024;17(4):sfae054. doi:10.1093/ckj/sfae054',
  'Blank ML, Parkin L, Paul C, Herbison P. A nationwide nested case-control study indicates an increased risk of acute interstitial nephritis with proton pump inhibitor use. Kidney Int. 2014;86(4):837-844. doi:10.1038/ki.2014.74',
  'Rao Ullur A, Côté G, Pelletier K, Kitchlu A. Immunotherapy in oncology and the kidneys: a clinical review of the evaluation and management of kidney immune-related adverse events. Clin Kidney J. 2023;16(6):939-951. doi:10.1093/ckj/sfad014',
  'Bograd A, Heiligenhaus A, Reuter S, Tappeiner C. A Comprehensive Review of Tubulointerstitial Nephritis and Uveitis (TINU) Syndrome. Biomedicines. 2025;13(2):300. doi:10.3390/biomedicines13020300',
  'Aiyegbusi O, McGregor L, McGeoch L, Kipgen D, Geddes CC, Stevens KI. Renal Disease in Primary Sjögren\'s Syndrome. Rheumatol Ther. 2021;8(1):63-80. doi:10.1007/s40744-020-00264-x',
  'El-Feghi M, Cornell LD, Geldenhuys L, Finkle H, Murray T, Sunil A, et al. IgG4-Related Kidney Disease and IgG4-Related Retroperitoneal Fibrosis: An Update on Diagnosis and Treatment. Kidney Int Rep. 2026;11(8):106630. doi:10.1016/j.ekir.2026.106630',
  'Gitlin M, Bauer M. Key questions on the long term renal effects of lithium: a review of pertinent data. Int J Bipolar Disord. 2023;11(1):35. doi:10.1186/s40345-023-00316-5',
  'Jadot I, Declèves AE, Nortier J, Caron N. An Integrated View of Aristolochic Acid Nephropathy: Update of the Literature. Int J Mol Sci. 2017;18(2):297. doi:10.3390/ijms18020297',
  'Sanchez Polo V, Garcia-Trabanino R, Rodriguez G, Madero M. Mesoamerican Nephropathy (MeN): What We Know so Far. Int J Nephrol Renovasc Dis. 2020;13:261-272. doi:10.2147/IJNRD.S270709',
  'Econimo L, Schaeffer C, Zeni L, Cortinovis R, Alberici F, Rampoldi L, et al. Autosomal Dominant Tubulointerstitial Kidney Disease: An Emerging Cause of Genetic CKD. Kidney Int Rep. 2022;7(11):2332-2344. doi:10.1016/j.ekir.2022.08.012',
  'Giglio S, Montini G, Trepiccione F, Gambaro G, Emma F. Distal renal tubular acidosis: a systematic approach from diagnosis to treatment. J Nephrol. 2021;34(6):2073-2083. doi:10.1007/s40620-021-01032-y',
  'Kashoor I, Batlle D. Proximal renal tubular acidosis with and without Fanconi syndrome. Kidney Res Clin Pract. 2019;38(3):267-281. doi:10.23876/j.krcp.19.056',
  'Fernandez-Juarez G, Perez JV, Caravaca-Fontán F, Quintana L, Shabaka A, Rodriguez E, et al. Duration of Treatment with Corticosteroids and Recovery of Kidney Function in Acute Interstitial Nephritis. Clin J Am Soc Nephrol. 2018;13(12):1851-1858. doi:10.2215/CJN.01390118'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuadro habitual',
      tituloB: 'No espera',
      compensada: 'Creatinina que sube en semanas, sin síntomas o con cansancio y náusea. Orina con leucocitos y cultivo negativo. Un fármaco nuevo en los últimos meses. Calambres, debilidad o litiasis si el problema es tubular.',
      descompensada: 'Orina escasa, potasio alto, parálisis por potasio bajo, ojo rojo con dolor y creatinina alta, fiebre con choque, o creatinina que se triplica durante la inmunoterapia.'
    },
    laboratorio: [
      { prueba: 'Creatinina y su historia', utilidad: 'Comparar con valores de 3 a 12 meses antes. En más de 90 % sube en menos de 3 meses, pero solo en la mitad lo hace en 7 días.' },
      { prueba: 'Examen de orina', utilidad: 'Leucocitos sin bacterias lo apoyan. Una orina normal no lo descarta.' },
      { prueba: 'Proteína en orina', utilidad: 'Suele ser poca. Si es de rango nefrótico, pensar en glomérulo.' },
      { prueba: 'Eosinófilos en orina', utilidad: 'No pedirlos: sensibilidad de 31 % y especificidad de 68 %.' },
      { prueba: 'Potasio, bicarbonato, fosfato, ácido úrico', utilidad: 'Bajos en conjunto señalan al túbulo.' }
    ],
    no_invasivos: [
      { metodo: 'Lista completa de fármacos', interpretacion: 'Con fecha de inicio. Incluye omeprazol, analgésicos sin receta, hierbas y suplementos.', cutoff: 'Últimos 12 meses' },
      { metodo: 'Trabajo y lugar', interpretacion: 'Campo, caña, ladrilleras o calor extremo en tierra baja.', cutoff: 'En todo joven con enfermedad renal' },
      { metodo: 'Familia', interpretacion: 'Diálisis o gota juvenil en varias generaciones.', cutoff: 'Tres generaciones' },
      { metodo: 'Lámpara de hendidura', interpretacion: 'Busca uveítis, aunque no haya molestias.', cutoff: 'Si no hay fármaco claro' }
    ],
    imagen: [
      { modalidad: 'Ecografía renal', hallazgos: 'Descarta obstrucción. Riñones chicos indican daño crónico.' },
      { modalidad: 'Tomografía', hallazgos: 'Lesiones redondas o en cuña que captan poco: pensar en IgG4. Calcio en la médula: acidosis distal.' },
      { modalidad: 'Biopsia renal', hallazgos: 'Es la que confirma. Muestra la inflamación y cuánta cicatriz hay.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Se ordena por <strong>tiempo</strong> y por <strong>causa</strong>. Aguda: fármacos, infección, autoinmune. Crónica: litio, hierbas, mesoamericana, hereditaria. Y por <strong>lo que falla</strong>: el filtrado, el ácido o la reabsorción.',
    escalas: [
      { nombre: '¿Cuadra el tiempo con el fármaco? (calculadora disponible)', componentes: 'Fármaco · días de uso · datos clínicos', formula: 'Compara con la latencia descrita.', interpretacion: 'Apoya o hace dudar. No descarta.' },
      { nombre: '¿Biopsia renal? (calculadora disponible)', componentes: 'Mejoría al retirar · datos glomerulares · causa clara · riesgo', formula: 'Orientación propia, no escala validada.', interpretacion: 'Observar, biopsiar o hablar hoy con nefrología.' },
      { nombre: 'Corticoide en la nefritis por fármaco (calculadora disponible)', componentes: 'Mejoría · infección · cicatriz · peso', formula: 'Prednisona 0.8 a 1 mg/kg al día, hasta 60 mg.', interpretacion: 'Cuándo valorarlo y qué dosis.' },
      { nombre: 'Grado de daño renal por inmunoterapia (calculadora disponible)', componentes: 'Creatinina basal y actual · diálisis', formula: 'Veces la creatinina basal.', interpretacion: 'Grado 1 a 4, con conducta.' },
      { nombre: 'Litio y riñón (calculadora disponible)', componentes: 'Filtrado hoy y hace un año · litio · orina', formula: 'Filtrado menor de 60 o caída mayor de 5 en un año.', interpretacion: 'Seguir igual, vigilar más o referir.' },
      { nombre: 'Nefropatía mesoamericana: ¿caso sospechoso? (calculadora disponible)', componentes: 'Filtrado · albúmina · potasio y ácido úrico · exclusiones', formula: 'Criterios propuestos en 2020.', interpretacion: 'Sospechoso, probable u otra causa.' },
      { nombre: 'Bicarbonato que se pierde en la orina (calculadora disponible)', componentes: 'Bicarbonato y creatinina, en sangre y orina', formula: 'Excreción fraccional de bicarbonato.', interpretacion: '15 % o más: acidosis proximal.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Sospechar la nefritis intersticial aguda', color: '#3b6a7d',
      definicion: 'Inflamación aguda del tejido entre los túbulos. Sube la creatinina y suele pasar sin síntomas.',
      epidemiologia: 'Está en 10 a 30 % de las biopsias hechas por enfermedad renal aguda. Entre 40 y 60 % queda con enfermedad renal crónica.',
      factores_riesgo: ['Fármaco nuevo en los últimos meses', 'Varios fármacos a la vez', 'Mayor de 60 años con omeprazol', 'Inmunoterapia contra el cáncer', 'Enfermedad autoinmune'],
      clinica: 'Preguntar por todo lo que toma, con fechas. Fiebre, exantema, dolor articular, ojo rojo, boca seca. La orina escasa aparece en la mitad.',
      criterios_dx: 'Creatinina que sube sin otra explicación, más un fármaco, infección o enfermedad autoinmune. La tríada de fiebre, exantema y eosinofilia falta en 90 % o más: su ausencia no descarta.',
      laboratorio: 'Creatinina previa, examen de orina, cultivo, biometría y electrolitos. Los leucocitos con cultivo negativo orientan.',
      imagen: 'Ecografía para descartar obstrucción.',
      dx_diferencial: 'Daño tubular por choque o tóxicos. Deshidratación. Obstrucción. Glomerulonefritis: hematíes deformes, cilindros hemáticos y proteína alta.',
      tx_medico: 'Retirar hoy el fármaco sospechoso. Si son varios, retirar todos los que se puedan cambiar. Repetir la creatinina en 2 a 3 días.',
      criterios_uci: 'Potasio alto con cambios en el electrocardiograma, edema pulmonar, acidosis grave o síntomas de uremia.',
      criterios_tips: 'No esperar el exantema para pensarla. No atribuir la creatinina a la edad sin ver valores previos.',
      criterios_trasplante: 'Nefrología si no mejora en pocos días, si la creatinina se duplica o si no hay causa clara.',
      seguimiento_ambulatorio: 'Creatinina hasta que se estabilice, y a los 3 meses para saber si quedó daño crónico.',
      algoritmo: ['Creatinina que sube', 'Fármacos con fechas', 'Orina y ecografía', 'Retirar al sospechoso', 'Repetir en 2 a 3 días']
    },
    {
      nombre: 'Confirmar: qué sirve y cuándo biopsiar', color: '#5a6b2e',
      figura: 'pruebas',
      definicion: 'No hay un análisis que la confirme. Los datos clínicos aciertan apenas más que el azar.',
      epidemiologia: 'Antes de la biopsia, el juicio clínico tuvo un área bajo la curva de 0.58. Los cilindros leucocitarios aparecen en 3 a 15 %.',
      criterios_dx: 'La biopsia renal confirma: infiltrado entre los túbulos, edema y glomérulos conservados. No siempre dice cuál es la causa.',
      laboratorio: 'Los eosinófilos en orina no sirven. El sedimento no la separa bien del daño tubular. Las citocinas en orina siguen en investigación.',
      complementarios: 'Antes de biopsiar: presión controlada, plaquetas, coagulación y revisión de anticoagulantes.',
      dx_diferencial: 'Hasta los patólogos difieren entre sí (kappa de 0.35). El resultado se lee junto con la historia.',
      tx_medico: 'Biopsiar cuando el resultado cambia la conducta: no mejora al retirar el fármaco, no hay causa clara, hay datos glomerulares, o se piensa dar corticoide.',
      criterios_tips: 'No pedir eosinófilos en orina. No descartarla por una orina limpia. No retrasar el retiro del fármaco por esperar la biopsia.',
      criterios_trasplante: 'Nefrología decide la biopsia. El sangrado mayor ocurre en cerca de 2 %.',
      pronostico: 'La cicatriz en más de la mitad de la muestra es el dato que peor pronóstico anuncia.',
      algoritmo: ['Retirar el fármaco', '¿Mejora en días?', 'No mejora o hay duda', 'Preparar la biopsia', 'Leer con la historia']
    },
    {
      nombre: 'Fármacos: quién y cuándo', color: '#8a6a2e',
      figura: 'latencia',
      definicion: 'Es una reacción inmune. No depende de la dosis y puede aparecer con cualquier fármaco.',
      epidemiologia: 'Los fármacos causan 70 a 90 % de los casos en países de ingreso alto. En una serie con biopsia: antibióticos 35 %, inhibidores de la bomba de protones 35 % y AINE 20 %.',
      factores_riesgo: ['Betalactámicos, sulfas, quinolonas y rifampicina', 'Omeprazol y similares', 'AINE, también sin receta', 'Inmunoterapia', 'Haber reaccionado antes al mismo fármaco'],
      clinica: 'Antibiótico: puede dar fiebre y exantema. Omeprazol: casi nunca da alergia y empieza meses después.',
      criterios_dx: 'Tiempo promedio desde el inicio: 8 a 15 días con antibióticos, 76 con AINE y 234 con inhibidores de la bomba. Con una reexposición es más corto.',
      laboratorio: 'Creatinina basal y cada pocos días tras retirarlo. La eosinofilia en sangre está en 23 a 36 %.',
      dx_diferencial: 'Los AINE también dañan al bajar el flujo del riñón, y eso mejora en días. Si hay exantema extenso con fiebre y ganglios, pensar en DRESS.',
      tx_medico: 'Retirar y anotar la reacción en el expediente. Buscar un sustituto de otro grupo: entre betalactámicos puede haber reacción cruzada. El aztreonam no la ha mostrado con las penicilinas.',
      tx_farmacologico: 'El retiro es el tratamiento. El corticoide se valora aparte.',
      criterios_tips: 'No reiniciar el fármaco para comprobar. No sumar otro del mismo grupo. No dejar omeprazol sin una indicación vigente.',
      seguimiento_ambulatorio: 'Con omeprazol el riesgo de cada persona es bajo: unos 12 casos por 100 000 al año, y 20 desde los 60 años. Importa porque lo toma mucha gente.',
      pronostico: 'En cerca de 30 % no se logra saber cuál fue. Entonces hay más recaídas y menos recuperación.',
      algoritmo: ['Lista con fechas', 'Comparar el tiempo', 'Retirar', 'Sustituir por otro grupo', 'Registrar la reacción']
    },
    {
      nombre: 'Infección o antibiótico', color: '#8c2e3a',
      definicion: 'Paciente con infección y antibiótico al que le sube la creatinina. Las dos cosas pueden inflamar el riñón y piden conductas opuestas.',
      epidemiologia: 'Hoy predominan los fármacos. La infección sigue contando: pielonefritis, Legionella, leptospira, Salmonella, estreptococo y brucela.',
      clinica: '¿La creatinina ya estaba alta antes del antibiótico? ¿Subió cuando la infección mejoraba? ¿Hay exantema nuevo?',
      criterios_dx: 'Apoya infección: subió antes del antibiótico, cultivo positivo, sin exantema y muchos neutrófilos en la biopsia. Apoya fármaco: subió tras 7 a 15 días, exantema, eosinofilia y eosinófilos en la biopsia. Ningún dato es definitivo.',
      laboratorio: 'Urocultivo y hemocultivos. Un cultivo de orina negativo no excluye la infección, porque el infiltrado suele ser estéril. Antígeno urinario de Legionella o serología según la historia.',
      dx_diferencial: 'Daño tubular por choque séptico, y toxicidad por vancomicina o aminoglucósido.',
      tx_medico: 'Si la causa es la infección: seguir el antibiótico y completar el tratamiento. Si es el antibiótico: cambiar a otro grupo que cubra el germen. En la duda, cambiar el sospechoso sin dejar la infección sin tratar.',
      tx_farmacologico: 'El corticoide se difiere hasta controlar la infección activa.',
      criterios_uci: 'Choque, falla de varios órganos o necesidad de diálisis.',
      criterios_tips: 'No suspender todo el antibiótico en una infección grave. No dar corticoide a ciegas en alguien con sepsis.',
      criterios_trasplante: 'Nefrología e infectología juntas cuando no está claro. La biopsia ayuda.',
      algoritmo: ['¿Antes o después del antibiótico?', 'Cultivos', 'Exantema y eosinófilos', 'Cambiar de grupo si hay duda', 'Biopsia si no se aclara']
    },
    {
      nombre: '¿Corticoide sí o no?', color: '#6a3f73',
      figura: 'corticoide',
      definicion: 'Es la parte más discutida del tema. Se usa mucho, pero la evidencia es de certeza muy baja.',
      epidemiologia: 'Una revisión de 2025 reunió 23 estudios: solo 3 fueron ensayos aleatorizados. Ocho hallaron beneficio en la función renal y ocho no.',
      factores_riesgo: ['Diabetes', 'Infección activa', 'Hipertensión mal controlada', 'Osteoporosis', 'Antecedente de psicosis'],
      criterios_dx: 'Se valora si la creatinina no mejora en días tras retirar la causa, la infección está descartada y, de preferencia, hay biopsia con inflamación y poca cicatriz.',
      laboratorio: 'Glucosa, potasio y biometría antes de iniciar. Hepatitis B y tuberculosis según el riesgo.',
      complementarios: 'Omeprazol no es un protector inocente aquí: puede ser el culpable. Si se necesita protección gástrica, elegir otra opción.',
      tx_medico: 'Explicar a la persona lo que se sabe y lo que no. Si la función ya mejora sola, no hace falta.',
      tx_farmacologico: 'Prednisona 0.8 a 1 mg/kg al día, y luego descenso. En casos graves se ha usado metilprednisolona IV 250 a 500 mg al día por 3 días. La vía IV no ha mostrado ventaja sobre la oral. Micofenolato: solo con nefrología, si no responde o no tolera.',
      criterios_tips: 'No alargar la dosis alta: más de 3 semanas, o más de 8 semanas en total, no mejoró la recuperación. No darlo cuando la biopsia es casi toda cicatriz.',
      criterios_trasplante: 'Nefrología antes de iniciarlo, siempre que se pueda. Si se decide darlo, no conviene retrasarlo.',
      seguimiento_ambulatorio: 'Glucosa, presión y creatinina cada semana al inicio. Los efectos más informados fueron infección, diabetes, molestias gástricas e hipertensión.',
      pronostico: 'El retraso en iniciarlo se asoció con peor recuperación, y también la fibrosis mayor de 50 %. Son estudios de observación: asociación, no prueba.',
      algoritmo: ['Retirar la causa', '¿Mejora en días?', 'Descartar infección', 'Biopsia si es posible', 'Decidir y revisar en 2 semanas']
    },
    {
      nombre: 'Inmunoterapia contra el cáncer', color: '#3d5a73',
      definicion: 'Los inhibidores de puntos de control (nivolumab, pembrolizumab, ipilimumab) pueden inflamar el riñón. La lesión más común es la nefritis intersticial.',
      epidemiologia: 'Aparece con una mediana de 16 semanas. Cerca de 70 % tomaba además otro fármaco que causa nefritis, sobre todo omeprazol.',
      factores_riesgo: ['Omeprazol o similares', 'AINE', 'Dos inmunoterapias juntas', 'Otro efecto inmune: colitis, tiroiditis o exantema'],
      clinica: 'Casi siempre sin síntomas. Buscar diarrea, exantema, disnea o cansancio, que pueden ser otros efectos inmunes.',
      criterios_dx: 'Creatinina de 1.5 veces la basal o más, sin otra causa probable. La apoyan los leucocitos en orina sin infección, otro efecto inmune reciente y los eosinófilos en sangre de 500 o más.',
      laboratorio: 'Creatinina antes de cada dosis. Al subir: examen de orina, proteína en orina y proteína C reactiva.',
      dx_diferencial: 'Deshidratación por colitis, obstrucción por tumor, contraste, platino y glomerulonefritis.',
      tx_medico: 'Grado 1: valorar una pausa. Grado 2: pausar. En todos: suspender omeprazol y AINE.',
      tx_farmacologico: 'Grado 2: prednisona 0.5 a 1 mg/kg al día. Grado 3 o 4: 1 a 2 mg/kg al día. Al mejorar a grado 1, bajar en al menos 4 semanas. Si no responde, otro inmunosupresor con nefrología y oncología.',
      criterios_uci: 'Creatinina mayor de 6 veces la basal, diálisis, o debilidad con disnea por miastenia o miocarditis.',
      criterios_tips: 'No suspender el tratamiento del cáncer sin hablar con oncología. No olvidar el omeprazol en la lista.',
      criterios_trasplante: 'Biopsia si hay hematíes con cilindros, síndrome nefrótico, datos de otra enfermedad sistémica o falta de respuesta al corticoide.',
      seguimiento_ambulatorio: 'ASCO pide suspenderla en definitiva desde el grado 3. Reiniciarla se decide caso por caso: cerca de 1 de cada 4 vuelve a tener daño renal.',
      algoritmo: ['Creatinina contra la basal', 'Quitar omeprazol y AINE', 'Orina y otros órganos', 'Pausa y corticoide por grado', 'Oncología decide el reinicio']
    },
    {
      nombre: 'Nefritis con uveítis (TINU)', color: '#6a3f73',
      definicion: 'Nefritis intersticial y uveítis en la misma persona, sin otra enfermedad que lo explique. Es de origen autoinmune.',
      epidemiologia: 'Es más común en adolescentes, pero se ha visto entre los 9 y 74 años. Suele descubrirla el oftalmólogo.',
      factores_riesgo: ['Edad joven', 'Infección o fármaco reciente', 'Predisposición genética (HLA)'],
      clinica: 'Fiebre, pérdida de peso y cansancio por semanas. Ojo rojo, dolor y molestia con la luz, en general en los dos. El ojo puede enfermar antes, durante o meses después que el riñón.',
      criterios_dx: 'Definitivo: nefritis por biopsia, o con todos los criterios clínicos, más uveítis típica (anterior y en ambos ojos). Siempre tras excluir otras enfermedades.',
      laboratorio: 'Creatinina y examen de orina en todo joven con uveítis anterior en ambos ojos. La beta-2 microglobulina en orina apoya. Pruebas para sarcoidosis, sífilis, tuberculosis, lupus y Sjögren.',
      imagen: 'Radiografía de tórax: busca los ganglios de la sarcoidosis.',
      dx_diferencial: 'Sarcoidosis, sífilis, tuberculosis, Behçet, lupus, Sjögren, IgG4 y vasculitis por ANCA.',
      tx_medico: 'Oftalmología y nefrología juntas. La inflamación del riñón a menudo cede sola; el ojo recae más.',
      tx_farmacologico: 'Corticoide tópico en el ojo y prednisona 1 mg/kg al día, con descenso según respuesta. Si recae: metotrexato, micofenolato, azatioprina o un anti-TNF, por especialistas. No hay ensayos aleatorizados.',
      criterios_uci: 'Dolor ocular intenso o pérdida de visión: oftalmología el mismo día.',
      criterios_tips: 'No dar corticoide sistémico sin descartar infección. No dar de alta al ojo porque no duele: la mitad no tiene síntomas.',
      seguimiento_ambulatorio: 'Revisión ocular con lámpara de hendidura durante el primer año, aunque no haya molestias, y creatinina periódica.',
      pronostico: 'El riñón suele recuperarse en 6 a 12 meses. Queda daño renal permanente en cerca de 15 % y uveítis crónica hasta en 33 %.',
      algoritmo: ['Uveítis y creatinina alta', 'Excluir infección y sarcoidosis', 'Lámpara de hendidura', 'Corticoide', 'Vigilar un año']
    },
    {
      nombre: 'Riñón en el síndrome de Sjögren', color: '#5a6b2e',
      definicion: 'Los linfocitos invaden el tejido entre los túbulos, igual que en las glándulas. Predomina la nefritis intersticial.',
      epidemiologia: 'Afecta cerca de 5 %, aunque varía mucho entre estudios. A veces el riñón avisa antes que la sequedad.',
      clinica: 'Debilidad o parálisis por potasio bajo, cálculos que se repiten, sed y nicturia. Preguntar por ojo y boca secos, caries y parótidas grandes.',
      criterios_dx: 'Potasio bajo, acidosis con anión gap normal y orina poco ácida en alguien con anti-Ro o sequedad. Con función conservada se asume nefritis intersticial y no suele hacer falta biopsia.',
      laboratorio: 'Creatinina, potasio, bicarbonato, fosfato, examen de orina con pH, y proteína en orina. C3 y C4 bajos o crioglobulinas orientan a glomérulo.',
      dx_diferencial: 'Enfermedad por IgG4, sarcoidosis, lupus y acidosis distal por fármacos.',
      tx_medico: 'Corregir el potasio y la acidosis con potasio y álcali.',
      tx_farmacologico: 'Corticoide en la nefritis activa, con nefrología. El micofenolato se usa si no se tolera o no responde. Los datos son de series pequeñas y contradictorios. Si la biopsia ya es cicatriz, no suele servir.',
      criterios_uci: 'Potasio menor de 2.5, parálisis o dificultad para respirar.',
      criterios_tips: 'No atribuir la parálisis a ansiedad sin medir el potasio. El tratamiento inmune no siempre corrige la acidosis.',
      criterios_trasplante: 'Nefrología si hay daño renal agudo, proteína alta, hematíes en la orina o filtrado menor de 30. Ahí sí se piensa en biopsia.',
      seguimiento_ambulatorio: 'En todo paciente con Sjögren: creatinina, presión, examen de orina y proteína en orina cada año.',
      pronostico: 'La forma intersticial evoluciona mejor que la glomerular.',
      algoritmo: ['Potasio bajo con acidosis', 'pH urinario', 'Sequedad y anti-Ro', 'Potasio y álcali', 'Proteína alta: biopsia']
    },
    {
      nombre: 'Enfermedad por IgG4', color: '#3f6b52',
      definicion: 'Enfermedad inmune que inflama y cicatriza varios órganos. En el riñón da nefritis con muchas células plasmáticas, o lo obstruye desde fuera.',
      epidemiologia: 'El riñón participa en cerca de 20 %. Es típica del hombre mayor de 60 años, y cerca de 80 % tiene además otro órgano afectado.',
      clinica: 'Parótidas o glándulas lagrimales grandes sin dolor, ictericia por pancreatitis autoinmune, ganglios, dolor en el flanco. La fiebre la hace poco probable.',
      criterios_dx: 'Se juntan clínica, imagen, IgG4 en sangre (135 mg/dL o más) y biopsia. La IgG4 es normal en cerca de un tercio. Alta tampoco basta: también sube en otras enfermedades.',
      laboratorio: 'IgG4, electroforesis, C3 y C4, examen de orina y proteína. El complemento bajo aparece en la mitad de los casos con nefritis. ANCA, anti-Ro y anti-ADN para excluir otras.',
      imagen: 'Tomografía: lesiones redondas o en cuña que captan poco, en ambos riñones. Tejido alrededor de la aorta o los uréteres.',
      dx_diferencial: 'Cáncer renal, linfoma, vasculitis por ANCA (también puede tener células con IgG4), Sjögren y Castleman.',
      tx_medico: 'Tomar biopsia antes de tratar: puede parecer cáncer. Tratar pronto aunque ya haya fibrosis.',
      tx_farmacologico: 'Prednisona 30 a 40 mg al día por 2 a 4 semanas, y descenso gradual. Si recae: rituximab o inebilizumab, por especialistas.',
      tx_intervencionista: 'Catéter ureteral o nefrostomía si la fibrosis obstruye.',
      criterios_tips: 'No diagnosticarla solo por la IgG4 en sangre. No quitar un riñón por una masa sin pensar en ella cuando hay otros órganos afectados.',
      criterios_trasplante: 'Reumatología y nefrología en todos. Urología si hay hidronefrosis.',
      seguimiento_ambulatorio: 'Creatinina, complemento e imagen. Las recaídas son frecuentes al bajar el corticoide.',
      algoritmo: ['Varios órganos hinchados', 'IgG4 y complemento', 'Tomografía', 'Biopsia', 'Prednisona y vigilar recaída']
    },
    {
      nombre: 'Litio de largo plazo', color: '#3d5a73',
      definicion: 'El litio entra al túbulo colector. Primero impide concentrar la orina; tras años puede dejar cicatriz.',
      epidemiologia: 'La poliuria afecta de 20 a 87 % según el estudio. El daño crónico suele verse tras 10 a 20 años. Muy pocos llegan a diálisis.',
      factores_riesgo: ['Años de uso', 'Episodios de intoxicación', 'Niveles altos', 'Diabetes e hipertensión', 'Edad'],
      clinica: 'Sed, orina abundante y levantarse de noche. Preguntar si puede beber libremente: el peligro es el ayuno o una cirugía.',
      criterios_dx: 'Diabetes insípida por litio: 3 L de orina o más en 24 horas. Daño importante: caída del filtrado mayor de 5 en un año o de 10 en cinco años.',
      laboratorio: 'Filtrado antes de iniciar. Después, cada 3 a 12 meses, junto con el nivel de litio. Si baja de 60, cada 3 a 6 meses.',
      dx_diferencial: 'Otras causas de enfermedad renal: diabetes, hipertensión, obstrucción. Polidipsia primaria.',
      tx_medico: 'Una sola toma al día, sobre todo en los primeros 5 años. Meta de 0.6 a 0.8 mEq/L, medido 12 horas después de la dosis. Evitar AINE, tiazidas sin ajuste y deshidratación.',
      tx_farmacologico: 'Si la poliuria molesta: amilorida. La tiazida también sirve, pero sube el litio y obliga a bajar la dosis.',
      criterios_uci: 'Temblor grueso, vómito, marcha inestable o confusión: intoxicación. Sodio alto si no puede beber.',
      criterios_tips: 'No suspender el litio de golpe por una creatinina. No suspenderlo sin psiquiatría: protege de recaídas y de suicidio.',
      criterios_trasplante: 'Nefrología si el filtrado baja de 60 o cae rápido. Con 45 a 50 o menos, decidir juntos si continúa.',
      seguimiento_ambulatorio: 'Si se decide cambiarlo, primero ajustar el nuevo estabilizador y luego bajar el litio despacio.',
      pronostico: 'Con filtrado conservado, al retirarlo se detiene o mejora. Con daño avanzado puede seguir cayendo.',
      algoritmo: ['Filtrado basal', 'Una toma al día', 'Nivel de 0.6 a 0.8', 'Filtrado cada 3 a 12 meses', 'Decidir con psiquiatría']
    },
    {
      nombre: 'Hierbas con ácido aristolóquico', color: '#8a6a2e',
      definicion: 'Plantas del género Aristolochia, usadas en remedios y productos para adelgazar. Causan cicatriz renal rápida y cáncer de vías urinarias.',
      epidemiologia: 'Se describió en Bélgica con pastillas para adelgazar: 70 % de los intoxicados llegó a falla renal. En los Balcanes venía en la harina contaminada.',
      factores_riesgo: ['Remedios herbales sin etiqueta clara', 'Productos para adelgazar', 'Dosis acumulada alta'],
      clinica: 'Preguntar sin juzgar: «¿Toma tés, cápsulas o remedios naturales?». Pedir que traiga el frasco. Suele haber cansancio y palidez.',
      criterios_dx: 'Falla renal que avanza en meses, poca proteína, anemia desproporcionada y uso de hierbas. La biopsia muestra mucha fibrosis y pocas células.',
      laboratorio: 'Creatinina, biometría, glucosa y proteína en orina. La anemia es más grave de lo esperado para el filtrado.',
      imagen: 'Ecografía: riñones chicos. Si hay sangre en la orina, estudiar toda la vía urinaria.',
      dx_diferencial: 'Nefritis intersticial aguda, nefropatía mesoamericana y mieloma.',
      tx_medico: 'Suspender el producto de por vida y avisar a la familia que lo comparte. Reportarlo a farmacovigilancia. Manejo habitual de la enfermedad renal crónica.',
      criterios_tips: 'No dar por seguro un producto por ser «natural». No atribuir a una infección la sangre en la orina de estas personas.',
      criterios_trasplante: 'Nefrología y urología. Antes de un trasplante se discute quitar riñones y uréteres por el riesgo de cáncer.',
      seguimiento_ambulatorio: 'Vigilar cáncer urotelial de por vida, también en diálisis o con trasplante.',
      algoritmo: ['Preguntar por remedios', 'Ver el frasco', 'Suspender', 'Nefrología', 'Vigilar la vía urinaria']
    },
    {
      nombre: 'Nefropatía mesoamericana', color: '#8c2e3a',
      figura: 'mesoamericana',
      definicion: 'Enfermedad renal crónica en jóvenes que trabajan con calor extremo, sin diabetes ni hipertensión que la expliquen.',
      epidemiologia: 'Va de la costa del Pacífico del sur de México a Centroamérica, en tierras a menos de 300 m de altura. También se describió un posible foco en Veracruz. Afecta al hombre 2.5 a 4 veces más.',
      factores_riesgo: ['Corte de caña y otros trabajos del campo', 'Ladrilleras y construcción con calor', 'Deshidratación repetida', 'AINE sin receta', 'Familiar con enfermedad renal'],
      clinica: 'Preguntar en qué trabaja, cuántas horas al sol y qué bebe. Calambres, debilidad, nicturia, ardor al orinar con cultivo negativo. La presión suele ser normal y no hay edema.',
      criterios_dx: 'Sospechoso: filtrado menor de 60, albúmina mayor de 30 mg/g o proteína mayor de 150 mg/g, sin hipertensión, diabetes ni daño agudo. Probable: además potasio bajo o ácido úrico alto, sin otra causa. Se repite a las 12 semanas. Más de 2 g/g de proteína la excluye.',
      laboratorio: 'Creatinina, potasio, sodio, ácido úrico, examen de orina y albúmina en orina. Puede haber cristales de urato.',
      imagen: 'Ecografía: riñones de tamaño normal al inicio y más blancos, sin obstrucción.',
      dx_diferencial: 'Glomerulonefritis, obstrucción, lupus, leptospirosis, hierbas y enfermedad hereditaria.',
      tx_medico: 'Agua, sombra y descanso. Sin AINE, sin hierbas y con menos bebidas azucaradas y alcohol. Manejo de la enfermedad renal crónica. Ayudar con el cambio de puesto o de horario.',
      tx_farmacologico: 'Ningún fármaco ha demostrado frenarla. Potasio si está bajo. IECA o ARA II: con cautela, porque la deshidratación aumenta el riesgo de daño agudo.',
      criterios_uci: 'Potasio menor de 2.5 o mayor de 6.5, uremia o golpe de calor.',
      criterios_tips: 'No dar diuréticos de rutina: suelen estar deshidratados. No culpar solo a los plaguicidas ni solo al trabajador: la causa no está cerrada.',
      criterios_trasplante: 'Nefrología desde el primer dato. Muchos llegan ya necesitando diálisis.',
      seguimiento_ambulatorio: 'Creatinina y potasio cada 3 a 6 meses. Buscar casos en compañeros y familiares.',
      algoritmo: ['Joven con creatinina alta', 'Trabajo y calor', 'Potasio y ácido úrico', 'Excluir otras causas', 'Agua, sombra, descanso']
    },
    {
      nombre: 'Hereditaria: UMOD y MUC1', color: '#5a4a6b',
      definicion: 'Enfermedad renal crónica que pasa de padres a hijos, con orina casi normal y sin quistes grandes. Cada hijo tiene 50 % de riesgo.',
      epidemiologia: 'La forma UMOD es la más frecuente y MUC1 la segunda. Se confunde durante años con enfermedad renal «de causa desconocida».',
      factores_riesgo: ['Diálisis en varias generaciones', 'Gota antes de los 30 años', 'Creatinina alta en un adulto joven con orina normal'],
      clinica: 'Preguntar por gota juvenil, diálisis y muertes por riñón en tres generaciones. Anemia, presión baja y potasio alto desde la infancia orientan a REN.',
      criterios_dx: 'Familia afectada, filtrado que cae lento, orina sin sangre y poca proteína. Lo confirma la genética.',
      laboratorio: 'Ácido úrico, creatinina y examen de orina. El panel genético habitual detecta UMOD, pero no MUC1, que necesita una prueba especial.',
      imagen: 'Ecografía normal o con riñones chicos. Puede haber algún quiste.',
      dx_diferencial: 'Enfermedad poliquística (riñón grande), Alport (sangre en orina y sordera), nefropatía mesoamericana y HNF1B (diabetes temprana y magnesio bajo).',
      tx_medico: 'Manejo habitual de la enfermedad renal crónica y consejo genético.',
      tx_farmacologico: 'Alopurinol para prevenir la gota. No está demostrado que frene el daño renal. En la forma REN, la anemia, la presión baja y el potasio alto se tratan con eritropoyetina y fludrocortisona.',
      criterios_tips: 'Un panel genético negativo no la descarta. La biopsia no la identifica: solo muestra fibrosis.',
      criterios_trasplante: 'Buenos candidatos a trasplante: no reaparece en el riñón nuevo. Un familiar que quiera donar se estudia antes con genética.',
      seguimiento_ambulatorio: 'Creatinina y ácido úrico periódicos. Ofrecer estudio a hermanos e hijos adultos.',
      pronostico: 'La falla renal llega en promedio a los 46 años con UMOD y a los 36 con MUC1 en los registros, con mucha variación aun dentro de una familia.',
      algoritmo: ['Árbol familiar', 'Orina casi normal', 'Ácido úrico', 'Panel genético', 'Negativo: pedir MUC1']
    },
    {
      nombre: 'Acidosis tubular distal', color: '#3d5a73',
      figura: 'tubulo',
      definicion: 'El túbulo distal no logra sacar ácido. La sangre se acidifica y la orina no.',
      epidemiologia: 'En el adulto suele ser adquirida, y la causa más común es Sjögren.',
      factores_riesgo: ['Sjögren y lupus', 'Anfotericina B, foscarnet y litio', 'Obstrucción urinaria', 'Trasplante renal', 'Cirrosis', 'Anemia de células falciformes'],
      clinica: 'Debilidad, calambres, cálculos que se repiten y dolor de huesos. Sordera desde la infancia sugiere forma genética.',
      criterios_dx: 'Acidosis con anión gap normal, y orina con pH mayor de 6 pese a la acidemia. Hay autores que usan 5.3. El filtrado debe estar conservado y no haber infección urinaria. El anión gap urinario positivo la apoya.',
      laboratorio: 'Gasometría, potasio (bajo), cloro (alto), pH urinario en muestra fresca, calcio y citrato en orina. El anión gap urinario engaña si hay cetonas u otros aniones en la orina.',
      imagen: 'Ecografía o tomografía: calcio en la médula de ambos riñones.',
      dx_diferencial: 'Diarrea: anión gap urinario negativo. Proximal: la orina sí se acidifica cuando el bicarbonato ya cayó. Tipo 4: potasio alto.',
      tx_medico: 'Buscar la causa. El álcali suele ser para siempre si no se puede quitar.',
      tx_farmacologico: 'Álcali: en una cohorte la mediana fue de 1.9 mEq/kg al día. Se prefiere citrato de potasio si el potasio es bajo. Mucho sodio aumenta el calcio en la orina.',
      criterios_uci: 'Potasio menor de 2.5, parálisis o arritmia. Reponer primero el potasio: el bicarbonato lo baja más.',
      criterios_tips: 'No medir el pH en orina vieja o infectada: sale alto de forma falsa.',
      criterios_trasplante: 'Nefrología en todos. Genética si empezó en la infancia o hay sordera.',
      seguimiento_ambulatorio: 'Bicarbonato, potasio, calcio en orina, y ecografía periódica.',
      algoritmo: ['Acidosis con anión gap normal', 'Potasio y pH urinario', 'Buscar Sjögren', 'Citrato de potasio', 'Ecografía']
    },
    {
      nombre: 'Acidosis proximal y Fanconi', color: '#8a6a2e',
      figura: 'tubulo',
      definicion: 'El túbulo proximal deja escapar bicarbonato. Si además se van fosfato, glucosa, ácido úrico y aminoácidos, se llama síndrome de Fanconi.',
      epidemiologia: 'La causa adquirida más frecuente son los fármacos. Le siguen las cadenas ligeras del mieloma.',
      factores_riesgo: ['Tenofovir disoproxilo', 'Ifosfamida y platinos', 'Aminoglucósidos y deferasirox', 'Mieloma y otras gammapatías', 'Acetazolamida y topiramato: solo bicarbonato'],
      clinica: 'Dolor de huesos, debilidad, fracturas por estrés. Revisar tratamiento de VIH, hepatitis B, cáncer y migraña.',
      criterios_dx: 'Glucosa en la orina con glucemia normal, fosfato bajo y ácido úrico bajo: Fanconi. Excreción fraccional de bicarbonato de 15 % o más con bicarbonato en sangre normal: acidosis proximal. Con 5 % puede bastar si el cuadro es claro.',
      laboratorio: 'Fosfato, ácido úrico, potasio, bicarbonato, glucosa en orina y en sangre, vitamina D. En mayores de 40 años sin fármaco: electroforesis y cadenas ligeras.',
      dx_diferencial: 'Glucosuria por un inhibidor de SGLT2, diabetes y acidosis distal.',
      tx_medico: 'Suspender el fármaco cuando se pueda. Con tenofovir disoproxilo, cambiar el esquema con infectología; la alafenamida daña menos, aunque hay un caso publicado.',
      tx_farmacologico: 'Fosfato y vitamina D si faltan. Bicarbonato en dosis altas, de 5 a 15 mEq/kg al día, repartido. La tiazida reduce la dosis necesaria, pero ambos bajan el potasio: vigilarlo y reponerlo.',
      criterios_uci: 'Potasio menor de 2.5 o fosfato menor de 1 mg/dL con debilidad.',
      criterios_tips: 'No tratar como diabetes una glucosuria con glucemia normal. No vigilar el tenofovir solo con creatinina: el fosfato puede bajar antes.',
      criterios_trasplante: 'Nefrología. Hematología si hay proteína monoclonal.',
      seguimiento_ambulatorio: 'Fosfato, potasio, bicarbonato y creatinina. Suele mejorar al quitar el fármaco, pero puede persistir.',
      algoritmo: ['Glucosuria sin hiperglucemia', 'Fosfato y ácido úrico', 'Revisar fármacos', 'Buscar mieloma', 'Suspender y reponer']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el paciente internado, la creatinina sube y hay cinco fármacos posibles. Tres preguntas ordenan el caso: ¿qué se inició y cuándo?, ¿hay infección activa?, ¿hay datos de glomérulo u obstrucción?',
    parametros: [
      'Creatinina, potasio y bicarbonato cada día',
      'Volumen de orina y balance',
      'Fecha de inicio y de retiro de cada fármaco, a la vista en el expediente',
      'Fiebre, exantema, ojo rojo y ganglios',
      'Si recibe prednisona: glucosa y presión cada día',
      'Dosis de los demás fármacos ajustada al filtrado'
    ],
    criterios_uci_general: 'Potasio alto con cambios en el electrocardiograma, parálisis por potasio bajo, edema pulmonar, acidosis grave o uremia.',
    criterios_tips_general: 'No pedir eosinófilos en orina. No reiniciar el fármaco sospechoso. No dar corticoide con infección sin controlar. No dejar omeprazol sin indicación.',
    criterios_trasplante_general: 'Hoy: orina escasa, creatinina que se duplica o datos glomerulares. En días: no mejora al retirar el fármaco. En semanas: enfermedad crónica sin causa en un joven, familia afectada o acidosis que persiste.',
    prevencion: '<strong>Fármacos:</strong> cada omeprazol y cada AINE con indicación y fecha de fin. <strong>Expediente:</strong> anotar la reacción para no repetirla. <strong>Trabajo con calor:</strong> agua, sombra y descanso. <strong>Hierbas:</strong> preguntar en cada consulta. <strong>Sjögren y litio:</strong> creatinina programada.'
  }
};

export const compCites = {
  'Sospechar la nefritis intersticial aguda': { definicion: [1, 3], epidemiologia: [1, 2, 3], factores_riesgo: [2, 4, 5], clinica: [3], criterios_dx: [2, 3], laboratorio: [2, 3], dx_diferencial: [2], tx_medico: [3] },
  'Confirmar: qué sirve y cuándo biopsiar': { definicion: [2], epidemiologia: [2, 3], criterios_dx: [1, 2, 3], laboratorio: [2], dx_diferencial: [2], criterios_trasplante: [7], pronostico: [15] },
  'Fármacos: quién y cuándo': { definicion: [3], epidemiologia: [3], factores_riesgo: [2, 3], clinica: [2], criterios_dx: [2, 3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [1, 3], seguimiento_ambulatorio: [4], pronostico: [3, 15] },
  'Infección o antibiótico': { definicion: [3], epidemiologia: [3], criterios_dx: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3] },
  '¿Corticoide sí o no?': { definicion: [1], epidemiologia: [1], criterios_dx: [1, 3, 15], laboratorio: [1], tx_farmacologico: [1, 15], criterios_tips: [15], seguimiento_ambulatorio: [1], pronostico: [15] },
  'Inmunoterapia contra el cáncer': { definicion: [5], epidemiologia: [5], factores_riesgo: [5], criterios_dx: [5], laboratorio: [5], dx_diferencial: [5], tx_medico: [5], tx_farmacologico: [5], criterios_trasplante: [5], seguimiento_ambulatorio: [5] },
  'Nefritis con uveítis (TINU)': { definicion: [6], epidemiologia: [6], factores_riesgo: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], dx_diferencial: [6], tx_medico: [6], tx_farmacologico: [6], criterios_tips: [6], pronostico: [6] },
  'Riñón en el síndrome de Sjögren': { definicion: [7], epidemiologia: [7], criterios_dx: [7, 13], laboratorio: [7], dx_diferencial: [7, 8], tx_medico: [7], tx_farmacologico: [7], criterios_tips: [7], criterios_trasplante: [7], seguimiento_ambulatorio: [7], pronostico: [7] },
  'Enfermedad por IgG4': { definicion: [8], epidemiologia: [8], clinica: [8], criterios_dx: [8], laboratorio: [8], imagen: [8], dx_diferencial: [8], tx_medico: [8], tx_farmacologico: [8], tx_intervencionista: [8], seguimiento_ambulatorio: [8] },
  'Litio de largo plazo': { definicion: [9], epidemiologia: [9], factores_riesgo: [9], criterios_dx: [9], laboratorio: [9], dx_diferencial: [9], tx_medico: [9], tx_farmacologico: [9], criterios_trasplante: [9], seguimiento_ambulatorio: [9], pronostico: [9] },
  'Hierbas con ácido aristolóquico': { definicion: [10], epidemiologia: [10], factores_riesgo: [10], criterios_dx: [10], laboratorio: [10], criterios_trasplante: [10] },
  'Nefropatía mesoamericana': { definicion: [11], epidemiologia: [11], factores_riesgo: [11], clinica: [11], criterios_dx: [11], laboratorio: [11], imagen: [11], tx_medico: [11], tx_farmacologico: [11], criterios_tips: [11], criterios_trasplante: [11] },
  'Hereditaria: UMOD y MUC1': { definicion: [12], epidemiologia: [12], factores_riesgo: [12], clinica: [12], criterios_dx: [12], laboratorio: [12], imagen: [12], tx_medico: [12], tx_farmacologico: [12], criterios_tips: [12], criterios_trasplante: [12], pronostico: [12] },
  'Acidosis tubular distal': { definicion: [13], epidemiologia: [13], factores_riesgo: [13], clinica: [13], criterios_dx: [13], laboratorio: [13], imagen: [13], dx_diferencial: [13, 14], tx_farmacologico: [13], criterios_trasplante: [13] },
  'Acidosis proximal y Fanconi': { definicion: [14], epidemiologia: [14], factores_riesgo: [14], criterios_dx: [14], laboratorio: [14], tx_medico: [14], tx_farmacologico: [14], seguimiento_ambulatorio: [14] }
};

export const estigmasTitulo = 'Frases que orientan';
export const estigmas = [
  { s: '«Tomo omeprazol desde hace años, no sé por qué»', p: 'Nefritis por fármaco', desc: 'Medir creatinina, compararla con la previa y retirarlo si no hay indicación.' },
  { s: '«El ojo rojo empezó un mes después de que me fallara el riñón»', p: 'Nefritis con uveítis', desc: 'Oftalmología esta semana, o hoy si duele o ve menos.' },
  { s: '«Se me fueron las fuerzas de las piernas, y tengo la boca seca»', p: 'Sjögren con acidosis tubular', desc: 'Potasio ahora. Después, gasometría y pH urinario.' },
  { s: '«Corto caña y a varios de la cuadrilla les falla el riñón»', p: 'Nefropatía mesoamericana', desc: 'Creatinina, potasio, ácido úrico y orina, a él y a sus compañeros.' },
  { s: '«Tomé unas cápsulas naturales para bajar de peso»', p: 'Ácido aristolóquico', desc: 'Pedir el frasco, suspender y medir creatinina.' },
  { s: '«A mi papá, a mi tía y a mi abuelo les dio gota joven y diálisis»', p: 'Enfermedad por UMOD', desc: 'Árbol familiar, ácido úrico y genética.' }
];

export const escalaRefs = {
  '¿Cuadra el tiempo con el fármaco? (calculadora disponible)': [2, 3, 5],
  '¿Biopsia renal? (calculadora disponible)': [2, 5],
  'Corticoide en la nefritis por fármaco (calculadora disponible)': [1, 5, 15],
  'Grado de daño renal por inmunoterapia (calculadora disponible)': [5],
  'Litio y riñón (calculadora disponible)': [9],
  'Nefropatía mesoamericana: ¿caso sospechoso? (calculadora disponible)': [11],
  'Bicarbonato que se pierde en la orina (calculadora disponible)': [14]
};
export const escalaCalc = {
  '¿Cuadra el tiempo con el fármaco? (calculadora disponible)': 'ntTiempo',
  '¿Biopsia renal? (calculadora disponible)': 'ntBiopsia',
  'Corticoide en la nefritis por fármaco (calculadora disponible)': 'ntCorti',
  'Grado de daño renal por inmunoterapia (calculadora disponible)': 'ntInmuno',
  'Litio y riñón (calculadora disponible)': 'ntLitio',
  'Nefropatía mesoamericana: ¿caso sospechoso? (calculadora disponible)': 'ntMeso',
  'Bicarbonato que se pierde en la orina (calculadora disponible)': 'ntBicar'
};
export const compGroups = [
  { title: 'Nefritis aguda', items: ['Sospechar la nefritis intersticial aguda', 'Confirmar: qué sirve y cuándo biopsiar', 'Fármacos: quién y cuándo', 'Infección o antibiótico', '¿Corticoide sí o no?', 'Inmunoterapia contra el cáncer'] },
  { title: 'De origen autoinmune', items: ['Nefritis con uveítis (TINU)', 'Riñón en el síndrome de Sjögren', 'Enfermedad por IgG4'] },
  { title: 'Daño crónico', items: ['Litio de largo plazo', 'Hierbas con ácido aristolóquico', 'Nefropatía mesoamericana', 'Hereditaria: UMOD y MUC1'] },
  { title: 'Cuando falla el túbulo', items: ['Acidosis tubular distal', 'Acidosis proximal y Fanconi'] }
];

export const complicacionesIntro = 'Quince fichas en cuatro grupos. Si solo hay tiempo para tres: sospechar la nefritis aguda, los fármacos y la nefropatía mesoamericana.';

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
export const diagnosticoIntro = 'El diagnóstico empieza con la lista de fármacos y el trabajo de la persona. El laboratorio orienta y la biopsia confirma.';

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
  root: { title: 'Riñón con orina casi normal', color: '#3b6a7d', target: 'definicion' },
  branches: [
    { title: 'Creatinina que sube', sub: 'Días a semanas', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Fármaco reciente', sub: 'Retirar hoy', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Sin fármaco', sub: 'Infección o autoinmune', color: '#6a3f73', target: 'complicaciones' }
    ] },
    { title: 'Daño crónico', sub: 'Meses a años', color: '#8a6a2e', target: 'clasificacion', leaves: [
      { title: 'Trabajo, litio, hierbas', sub: 'Quitar la causa', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Familia afectada', sub: 'Genética', color: '#5a4a6b', target: 'complicaciones' }
    ] },
    { title: 'Potasio o fosfato bajo', sub: 'Con acidosis', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'Orina poco ácida', sub: 'Distal: Sjögren', color: '#3d5a73', target: 'complicaciones' },
      { title: 'Glucosa en orina', sub: 'Proximal: fármacos', color: '#3f6b52', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [2, 3], laboratorio: [2, 3], no_invasivos: [2, 6, 11, 12], imagen: [2, 8, 13] };
export const clasificacionCite = [2, 3, 5];
export const seguimientoCite = [3];
export const figurasDefinicion = ['tubulo'];
export const figurasClasificacion = ['latencia'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#6a3f73';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const tubo = (d, color) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="butt" stroke-linejoin="round" opacity=".55"/>`;
const marca = (x, y, n, color) => `<circle cx="${x}" cy="${y}" r="12" fill="var(--panel)" stroke="${color}" stroke-width="2.5"/><text x="${x}" y="${y + 5}" font-size="14" font-weight="700" fill="var(--ink)" text-anchor="middle">${n}</text>`;
const tramo = (y, n, t1, t2, color) => `${marca(256, y, n, color)}<text x="276" y="${y - 2}" font-size="14.5" font-weight="700" fill="var(--ink)">${t1}</text><text x="276" y="${y + 16}" font-size="13" fill="var(--ink-dim)">${t2}</text>`;
export const figuras = {
  'tubulo': {
    titulo: 'Qué falla según el tramo del túbulo',
    fuente: 'Kashoor 2019, Giglio 2021, Econimo 2022 y Gitlin 2023 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="nt-t-t nt-t-d">
      <title id="nt-t-t">Qué falla según el tramo del túbulo</title>
      <desc id="nt-t-d">Una nefrona con cuatro tramos. Uno, túbulo proximal: se pierden bicarbonato y fosfato; tenofovir y mieloma. Dos, asa ascendente: formas hereditarias UMOD y MUC1. Tres, túbulo distal: no saca ácido; Sjögren. Cuatro, colector: no concentra la orina; litio. La nefritis intersticial inflama el tejido que rodea a todos.</desc>
      <rect x="6" y="6" width="226" height="288" rx="14" fill="${ROJO}" opacity=".07"/>
      ${tubo('M62 62 C92 34 112 60 92 78 C72 96 104 112 106 128', AMBAR)}
      ${tubo('M106 128 L106 236 C106 262 142 262 142 236 L142 128 C142 104 120 92 142 74', MORADO)}
      ${tubo('M142 74 C154 60 168 82 178 62 C184 50 200 54 200 72', AZUL)}
      ${tubo('M200 72 L200 272', VERDE)}
      <circle cx="46" cy="72" r="25" fill="var(--panel)" stroke="${AMBAR}" stroke-width="4"/>
      <path d="M36 62 q10 -9 18 1 q9 9 -3 13 q-14 2 -9 9 q9 7 17 -3 M33 72 q6 5 5 12" fill="none" stroke="${ROJO}" stroke-width="3.5" stroke-linecap="round"/>
      ${marca(78, 112, 1, AMBAR)}${marca(124, 178, 2, MORADO)}${marca(166, 98, 3, AZUL)}${marca(200, 212, 4, VERDE)}
      ${tramo(34, 1, 'Proximal', 'Pierde bicarbonato y fosfato', AMBAR)}
      <text x="276" y="67" font-size="13" fill="var(--ink-dim)">Tenofovir, mieloma</text>
      ${tramo(104, 2, 'Asa ascendente', 'Hereditaria: UMOD, MUC1', MORADO)}
      ${tramo(156, 3, 'Distal', 'No saca ácido: Sjögren', AZUL)}
      ${tramo(208, 4, 'Colector', 'No concentra: litio', VERDE)}
      <rect x="244" y="246" width="230" height="46" rx="7" fill="${ROJO}" opacity=".1"/>
      <text x="254" y="265" font-size="14" font-weight="700" fill="var(--ink)">Tejido que los rodea</text>
      <text x="254" y="283" font-size="13" fill="var(--ink-dim)">Aquí ocurre la nefritis</text>
    </svg>`
  },
  'latencia': {
    titulo: 'Tiempo entre el fármaco y la nefritis',
    fuente: 'Moledina 2019 y Rao Ullur 2023 (dibujo propio). Son promedios o medianas de series: hay casos fuera de rango.',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="nt-l-t nt-l-d">
      <title id="nt-l-t">Tiempo entre el fármaco y la nefritis</title>
      <desc id="nt-l-d">Antibióticos: 8 a 15 días. AINE: 76 días. Inmunoterapia: 16 semanas. Omeprazol y similares: 234 días.</desc>
      ${[['Antibióticos', '8 a 15 días', 15, ROJO], ['AINE', '76 días', 76, AMBAR], ['Inmunoterapia', '16 semanas', 112, MORADO], ['Omeprazol y similares', '234 días', 234, AZUL]].map(([n, t, d, c], i) => `
      <text x="8" y="${22 + i * 54}" font-size="14.5" font-weight="700" fill="var(--ink)">${n}</text>
      <rect x="8" y="${30 + i * 54}" width="${Math.round(d * 1.45)}" height="16" rx="4" fill="${c}"/>
      <text x="${16 + Math.round(d * 1.45)}" y="${43 + i * 54}" font-size="14" fill="var(--ink)">${t}</text>`).join('')}
      <text x="8" y="230" font-size="13.5" fill="var(--ink-dim)">Preguntar por lo iniciado en los últimos 12 meses</text>
    </svg>`
  },
  'pruebas': {
    titulo: 'Qué ayuda y qué no',
    fuente: 'Moledina 2019 y Muhammad 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 246" role="img" aria-labelledby="nt-p-t nt-p-d">
      <title id="nt-p-t">Qué ayuda y qué no en la nefritis intersticial</title>
      <desc id="nt-p-d">Confirma: biopsia renal. Orienta: lista de fármacos con fechas y leucocitos en orina con cultivo negativo. No sirve: eosinófilos en orina, con sensibilidad de 31 por ciento y especificidad de 68 por ciento. No descarta: ausencia de fiebre y exantema u orina normal.</desc>
      ${caja(4, 54, 'Confirma', 'Biopsia renal', VERDE)}
      ${caja(64, 54, 'Orienta', 'Fármacos con fechas, leucocitos con cultivo negativo', AZUL)}
      ${caja(124, 54, 'No sirve', 'Eosinófilos en orina: detectan 31 %', ROJO)}
      ${caja(184, 54, 'No descarta', 'Orina normal, o que no haya fiebre ni exantema', AMBAR)}
    </svg>`
  },
  'corticoide': {
    titulo: 'Decidir el corticoide en la nefritis por fármaco',
    fuente: 'Yu 2025, Fernandez-Juarez 2018 y Muhammad 2024 (esquema propio). Evidencia de certeza muy baja.',
    html: `<svg viewBox="0 0 480 306" role="img" aria-labelledby="nt-c-t nt-c-d">
      <title id="nt-c-t">Decidir el corticoide en la nefritis por fármaco</title>
      <desc id="nt-c-d">Retirar el fármaco. Si mejora en días: no hace falta. Si hay infección activa: tratarla primero. Si no mejora: biopsia si es posible. Inflamación con poca cicatriz: valorar prednisona 0.8 a 1 miligramo por kilo. Casi toda cicatriz: no darlo.</desc>
      ${caja(4, 54, 'Retirar el fármaco: mejora en días', 'No hace falta corticoide', VERDE)}
      ${caja(64, 54, 'Infección activa', 'Tratarla primero y diferir', ROJO)}
      ${caja(124, 54, 'No mejora: biopsia si se puede', 'Nefrología decide', AZUL)}
      ${caja(184, 54, 'Inflamación y poca cicatriz', 'Valorar prednisona 0.8 a 1 mg/kg al día', AMBAR)}
      ${caja(244, 54, 'Casi todo es cicatriz', 'No darlo: solo agrega efectos adversos', MORADO)}
    </svg>`
  },
  'mesoamericana': {
    titulo: 'Nefropatía mesoamericana: de la sospecha a la prevención',
    fuente: 'Sanchez Polo 2020, tablas 1 y 2 (dibujo propio).',
    html: `<svg viewBox="0 0 480 246" role="img" aria-labelledby="nt-m-t nt-m-d">
      <title id="nt-m-t">Nefropatía mesoamericana: de la sospecha a la prevención</title>
      <desc id="nt-m-d">Sospechoso: filtrado menor de 60 o albúmina alta, sin diabetes ni hipertensión. Probable: además potasio bajo o ácido úrico alto, sin otra causa. Repetir a las 12 semanas. Prevenir: agua, sombra y descanso, sin AINE.</desc>
      ${caja(4, 54, 'Sospechoso', 'Filtrado menor de 60 o albúmina alta, sin diabetes ni HTA', AMBAR)}
      ${caja(64, 54, 'Probable', 'Además, potasio bajo o ácido úrico alto', ROJO)}
      ${caja(124, 54, 'Repetir a las 12 semanas', 'La biopsia confirma, si se puede hacer', AZUL)}
      ${caja(184, 54, 'Agua, sombra y descanso', 'Sin AINE ni hierbas. Revisar a compañeros y familia', VERDE)}
    </svg>`
  }
};
