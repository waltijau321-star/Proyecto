// topics/acido-peptica-h-pylori/content.js - dispepsia, úlcera péptica, H. pylori y lo que se les parece.
//
// FUENTES (los números son los de bibliografia[]):
//   [1] Chey 2024, guía ACG de H. pylori (en el repo): a quién buscarlo (tabla 4), esquemas de 14 días, rescate y prueba de curación.
//   [2] JSGE 2026: úlcera por AINE y aspirina, protección, úlcera idiopática, riñón. Sus esquemas de 7 días con dosis bajas NO se adoptan.
//   [3] V consenso brasileño 2026: biopsias, esquemas sin bismuto, QT, alergia, MALT. [12] Su errata: los anti-H2 se suspenden 72 horas antes, no 2.
//   [4] BSG 2022: dispepsia funcional. [5] WSES 2020: úlcera perforada. [6] ACG 2025: atrofia, metaplasia y displasia.
//   [7] Jensen 2025: Zollinger-Ellison. [8] Amer 2026: profilaxis de la úlcera por estrés. [9] JSGE 2020: úlcera por AINE, idiopática y posoperatoria.
//   [10] Tringali 2019: obstrucción al vaciamiento gástrico. [11] Pertiwi 2026: revisión de úlcera péptica. [13] Chen 2025: definición de úlcera refractaria.
//
// HUECOS Y DIFERENCIAS (se dicen en la app):
//   - La edad para hacer endoscopia de entrada en la dispepsia no coincide: 60 años (ACG), 40 a 45 (Brasil), 55 si hay pérdida de peso (BSG).
//   - Los anti-H2 antes de la prueba: la ACG los permite; Brasil pide 72 horas.
//   - Ninguna fuente fija una dosis de IBP para el gastrinoma ni un antibiótico único para la perforación.
//   - Ninguna fuente abierta sostiene repetir la endoscopia en toda úlcera gástrica: se dice como decisión del endoscopista.
// NO SE DUPLICA: la úlcera que sangra (hemorragia-digestiva), MEN1 (neoplasia-endocrina-multiple), retiro de IBP (polifarmacia-deprescripcion), ERGE.

export const meta = {
  id: 'acido-peptica-h-pylori',
  titulo: 'Enfermedad ácido-péptica y H. pylori',
  accent: '#7a4a2e'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>úlcera péptica</strong> es una herida del estómago o el duodeno que atraviesa la mucosa. Aparece cuando el ácido y la pepsina ganan a las defensas. Casi siempre hay uno de dos culpables: <strong><em>Helicobacter pylori</em></strong> o un <strong>antiinflamatorio no esteroideo (AINE)</strong>, incluida la aspirina.</p>
<p style="margin:0 0 14px;">Por eso, ante una úlcera, haz siempre dos preguntas: <strong>¿tiene la bacteria?</strong> y <strong>¿qué pastillas toma?</strong> El inhibidor de la bomba de protones (IBP) cierra la herida. Quitar la causa evita que vuelva.</p>
<p style="margin:0;">Buscar <em>H. pylori</em> obliga a tratarlo. Y tratarlo obliga a <strong>comprobar que se fue</strong>. El esquema de entrada es la <strong>cuádruple con bismuto por 14 días</strong>.</p>`;
export const definicionCite = [1, 2, 11];

export const bibliografia = [
  'Chey WD, Howden CW, Moss SF, Morgan DR, Greer KB, Grover S, Shah SC. ACG clinical guideline: treatment of Helicobacter pylori infection. Am J Gastroenterol. 2024;119(9):1730-1753. doi:10.14309/ajg.0000000000002968',
  'Sugimoto M, Kamada T, Ito M, Iwamoto J, Okimoto T, Ono S, et al. Evidence-based clinical practice guidelines for peptic ulcer disease 2026. J Gastroenterol. 2026;61(10):1361-1381. doi:10.1007/s00535-026-02504-3',
  'Coelho LGV, Sanches BSF, Maguilnik I, Marinho JR, Chaves SR, Ramos AFP, et al. Vth Brazilian consensus conference on Helicobacter pylori infection. Arq Gastroenterol. 2026;63:e26043. doi:10.1590/S0004-2803.24612026-043',
  'Black CJ, Paine PA, Agrawal A, Aziz I, Eugenicos MP, Houghton LA, et al. British Society of Gastroenterology guidelines on the management of functional dyspepsia. Gut. 2022;71(9):1697-1723. doi:10.1136/gutjnl-2022-327737',
  'Tarasconi A, Coccolini F, Biffl WL, Tomasoni M, Ansaloni L, Picetti E, et al. Perforated and bleeding peptic ulcer: WSES guidelines. World J Emerg Surg. 2020;15:3. doi:10.1186/s13017-019-0283-9',
  'Morgan DR, Corral JE, Li D, Montgomery EA, Riquelme A, Kim JJ, et al. ACG clinical guideline: diagnosis and management of gastric premalignant conditions. Am J Gastroenterol. 2025;120(4):709-737. doi:10.14309/ajg.0000000000003350',
  'Jensen RT, Ramos-Alvarez I, Norton JA. Current medical controversies in Zollinger-Ellison syndrome. Biomedicines. 2025;13(12):3051. doi:10.3390/biomedicines13123051',
  'Amer M, Alhazzani W, Alshamsi F, Granholm A, Arabi YM, Olkkola KT, et al. Stress ulcer prophylaxis guideline. Acta Anaesthesiol Scand. 2026;70(3):e70201. doi:10.1111/aas.70201',
  'Kamada T, Satoh K, Itoh T, Ito M, Iwamoto J, Okimoto T, et al. Evidence-based clinical practice guidelines for peptic ulcer disease 2020. J Gastroenterol. 2021;56(4):303-322. doi:10.1007/s00535-021-01769-0',
  'Tringali A, Giannetti A, Adler DG. Endoscopic management of gastric outlet obstruction disease. Ann Gastroenterol. 2019;32(4):330-337. doi:10.20524/aog.2019.0390',
  'Pertiwi R, Wilar G, Sumiwi SA, Levita J. Review of peptic ulcer disease: insights from pathophysiology, mechanisms, pharmacotherapy, phytotherapy, and case reports. Drug Des Devel Ther. 2026;20:619642. doi:10.2147/DDDT.S619642',
  'Erratum: Vth Brazilian consensus conference on Helicobacter pylori infection. Arq Gastroenterol. 2026;63. doi:10.1590/S0004-2803.24612026-E43',
  'Chen ZM, Li WF, Yu XQ, Tang X, Yang QH, Wei XL. Research progress on hyperbaric oxygen therapy for refractory peptic ulcer disease. Front Med (Lausanne). 2025;12:1708973. doi:10.3389/fmed.2025.1708973'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puede esperar una prueba',
      tituloB: 'No puede esperar',
      compensada: 'Dolor o ardor en la boca del estómago, llenura o saciedad temprana, sin alarma. Pregunta por antiinflamatorios y aspirina, incluso los que compra sin receta. Muchas úlceras no duelen: la primera señal puede ser una complicación.',
      descompensada: 'Vómito persistente, sangrado, anemia por falta de hierro o pérdida de peso: endoscopia. Dolor súbito e intenso en el abdomen: perforación. Melena o hematemesis: ver Hemorragia digestiva alta y baja.'
    },
    laboratorio: [
      { prueba: 'Biometría hemática', utilidad: 'Busca anemia. La guía británica la pide desde los 55 años en toda dispepsia.' },
      { prueba: 'Antígeno fecal de H. pylori', utilidad: 'Detecta infección activa. Sirve para diagnosticar y para comprobar la curación.' },
      { prueba: 'Anticuerpos en sangre', utilidad: 'No se recomiendan: siguen positivos después de curarse.' },
      { prueba: 'Serología para enfermedad celiaca', utilidad: 'Si la dispepsia se acompaña de síntomas de intestino irritable.' },
      { prueba: 'Gastrina en ayuno', utilidad: 'Solo si sospechas un gastrinoma. El IBP y la gastritis atrófica también la suben.' }
    ],
    no_invasivos: [
      { metodo: 'Prueba del aliento con urea', interpretacion: 'Detecta infección activa. En la gastritis autoinmune puede dar un falso positivo. En el embarazo no se usa la que lleva carbono 14.', cutoff: 'Sin IBP 2 semanas y sin antibiótico ni bismuto 4 semanas' },
      { metodo: 'Antihistamínico H2 antes de la prueba', interpretacion: 'Las guías no coinciden: la estadounidense permite tomarlo y la brasileña pide suspenderlo.', cutoff: '72 horas, según Brasil' }
    ],
    imagen: [
      { modalidad: 'Endoscopia', hallazgos: 'Es la prueba de referencia para ver la úlcera. Toda úlcera gástrica se biopsia para descartar cáncer. Para buscar la bacteria: al menos 4 biopsias, 2 del antro y 2 del cuerpo.' },
      { modalidad: 'Tomografía', hallazgos: 'La primera prueba si sospechas perforación. Sale normal hasta en 12 %: si la sospecha sigue, dar contraste hidrosoluble.' },
      { modalidad: 'Radiografía de tórax de pie', hallazgos: 'Solo si no hay tomografía. Muestra aire libre en 30 a 85 %: que no se vea no descarta nada.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Cuatro preguntas ordenan el tema. <strong>¿Hay alarma?</strong> Endoscopia. <strong>¿Tiene H. pylori?</strong> Tratar y comprobar. <strong>¿Toma un antiinflamatorio o aspirina?</strong> Quitar o proteger. <strong>¿Ninguna de las dos?</strong> Repite las preguntas antes de buscar causas raras.',
    escalas: [
      { nombre: 'Dispepsia: ¿por dónde empiezo? (calculadora disponible)', componentes: 'Alarma · edad · familia · fármacos', formula: 'Alarma: endoscopia. Joven sin alarma: buscar H. pylori y tratarlo. Si sale negativo: IBP a dosis baja.', interpretacion: 'La edad para hacer endoscopia de entrada cambia según la guía: 60 años en Estados Unidos, 40 en Brasil.' },
      { nombre: 'H. pylori: ¿qué esquema? (calculadora disponible)', componentes: 'Esquema previo · alergia · bismuto · sensibilidad', formula: 'Primera vez: cuádruple con bismuto. Ya la recibió bien dada: rifabutina. Siempre 14 días.', interpretacion: 'Claritromicina o levofloxacino solo si se comprobó que la bacteria es sensible.' },
      { nombre: 'H. pylori: ¿la prueba de curación vale? (calculadora disponible)', componentes: 'Tipo de prueba · semanas sin antibiótico · días sin IBP', formula: 'Vale con 4 semanas o más sin antibiótico ni bismuto, y 2 semanas sin IBP.', interpretacion: 'Un negativo tomado antes de tiempo no demuestra la curación.' },
      { nombre: 'Antiinflamatorio o aspirina: ¿proteger? (calculadora disponible)', componentes: 'Fármaco · úlcera o sangrado previos · combinaciones', formula: 'Con sangrado previo: celecoxib más IBP. Aspirina más AINE: celecoxib más IBP.', interpretacion: 'La mejor protección es no dar el antiinflamatorio.' },
      { nombre: 'Atrofia y metaplasia: ¿vigilar? (calculadora disponible)', componentes: 'Tipo · extensión · familia', formula: 'Alto riesgo: cada 3 años. Completa, solo en el antro y sin otros factores: no se vigila.', interpretacion: 'Displasia: se reseca o se repite con un experto. No se espera 3 años.' },
      { nombre: 'Terapia intensiva: ¿profilaxis? (calculadora disponible)', componentes: 'Coagulopatía · choque · hepatopatía crónica', formula: 'Un factor: IBP o antihistamínico H2 a dosis baja.', interpretacion: 'Sin factores y comiendo por sonda: no se da. Al resolverse el factor: se suspende.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Dispepsia sin estudiar', color: '#8a6a2e',
      definicion: 'Dolor o ardor en la boca del estómago, llenura después de comer o saciedad temprana, sin una causa conocida todavía.',
      fisiopatologia: 'Es un síntoma. Detrás puede haber una úlcera, H. pylori, un fármaco o, casi siempre, ninguna lesión visible.',
      epidemiologia: 'Afecta a cerca de una de cada cinco personas.',
      factores_riesgo: ['H. pylori', 'Antiinflamatorios y aspirina', 'Tabaquismo'],
      clinica: 'Pregunta por vómito, sangrado, pérdida de peso, disfagia y familiares con cáncer gástrico. Revisa todos los fármacos.',
      criterios_dx: 'Con alarma, endoscopia. Sin alarma y en una persona joven, buscar H. pylori sin endoscopia. Las guías ponen el límite de edad en distintos lugares: 60 años en Estados Unidos, o 45 a 50 si el riesgo de cáncer gástrico es alto. En Brasil, endoscopia desde los 40 años, o desde los 30 si un familiar tuvo cáncer gástrico.',
      laboratorio: 'Antígeno fecal o prueba del aliento. Biometría desde los 55 años. No pedir anticuerpos en sangre.',
      dx_diferencial: 'Reflujo, cólico biliar, pancreatitis, enfermedad celiaca, cardiopatía isquémica y cáncer de estómago o páncreas.',
      tx_medico: 'Suspender antiinflamatorios si se puede.',
      tx_farmacologico: 'H. pylori positivo: tratarlo. Negativo: IBP a la dosis más baja que controle los síntomas.',
      criterios_uci: 'Dolor súbito e intenso, vómito que no cede o sangrado. Dolor abdominal con pérdida de peso desde los 60 años: tomografía, por el páncreas.',
      criterios_tips: 'Un IBP o un antibiótico recientes vuelven negativa la prueba de H. pylori. Pregunta antes de pedirla.',
      criterios_trasplante: 'Revisar al terminar el tratamiento. Si el síntoma sigue, endoscopia o tratar como dispepsia funcional.',
      pronostico: 'Bueno. La mayoría termina con el diagnóstico de dispepsia funcional.',
      algoritmo: ['Dispepsia', '¿Alarma o edad de riesgo? Endoscopia', 'No: buscar H. pylori', 'Positivo: tratar y comprobar', 'Negativo: IBP a dosis baja']
    },
    {
      nombre: 'Dispepsia funcional', color: '#5a4a7d',
      definicion: 'Dolor o ardor en el epigastrio, saciedad temprana o llenura después de comer, que molestan por más de 8 semanas y sin una lesión que los explique.',
      fisiopatologia: 'Falla la comunicación entre el intestino y el cerebro. El estómago siente de más o no se acomoda bien al comer.',
      epidemiologia: 'Cerca de 7 % de la población.',
      factores_riesgo: ['Síndrome de intestino irritable', 'H. pylori'],
      clinica: 'Dos patrones que pueden juntarse: dolor en el epigastrio, o llenura y saciedad al comer.',
      criterios_dx: 'Uno o más de esos síntomas, por más de 8 semanas y sin datos de alarma. No hace falta una endoscopia en todos. No pedir de rutina vaciamiento gástrico ni medición del pH.',
      laboratorio: 'Prueba de H. pylori en todos. Biometría desde los 55 años. Serología celiaca si hay síntomas de intestino irritable.',
      dx_diferencial: 'Úlcera, reflujo, enfermedad celiaca, gastroparesia y trastornos de la conducta alimentaria.',
      tx_medico: 'Explicar que es real y que no es peligrosa. Ejercicio aeróbico regular. Ninguna dieta especial tiene pruebas suficientes: evita que coma cada vez menos.',
      tx_farmacologico: 'Primero, erradicar H. pylori si lo tiene. Si no, IBP a la dosis más baja que funcione: subirla no ayuda más. El antihistamínico H2 es otra opción. Segunda línea: amitriptilina, 10 mg al día, subiendo de 10 en 10 hasta 30 o 50 mg. No usar opioides.',
      tx_intervencionista: 'Ninguno. No se recomienda cirugía.',
      criterios_uci: 'Pérdida de peso, vómito o anemia: ya no es funcional hasta demostrarlo.',
      criterios_tips: 'Los inhibidores de recaptura de serotonina no sirven para el síntoma. La amitriptilina sí: explica que se da por el intestino y no por depresión.',
      criterios_trasplante: 'Revisar a las pocas semanas. Si mejora, intentar suspender. Enviar si es grave o no responde.',
      pronostico: 'Va y viene. No acorta la vida. Se tratan 14 personas con H. pylori para que una se cure de la dispepsia.',
      algoritmo: ['Más de 8 semanas y sin alarma', 'Probar H. pylori y tratarlo', 'IBP a dosis baja', 'No mejora: amitriptilina', 'Sigue: enviar']
    },
    {
      nombre: 'Úlcera gástrica o duodenal sin complicaciones', color: '#a8562a',
      definicion: 'Herida que pasa la mucosa y llega a la submucosa o más hondo, sin sangrado, perforación ni obstrucción.',
      fisiopatologia: 'En la duodenal, H. pylori inflama el antro y sube el ácido. En la gástrica, la mucosa está débil y se hiere con menos ácido.',
      epidemiologia: 'De 5 a 10 % de las personas tendrá una en la vida. H. pylori está detrás de 70 a 80 % de las gástricas benignas, y de más en las duodenales.',
      factores_riesgo: ['H. pylori', 'Antiinflamatorios y aspirina', 'Tabaquismo', 'Alcohol en exceso'],
      clinica: 'Ardor o dolor en el epigastrio, náusea y saciedad. Puede no dar síntomas hasta que sangra o se perfora.',
      criterios_dx: 'Endoscopia. La gástrica se biopsia siempre: un cáncer puede parecer una úlcera benigna. Aprovecha para buscar H. pylori con biopsias de zonas sin úlcera.',
      laboratorio: 'Prueba de H. pylori en todos, y biometría. Si salió negativa mientras sangraba o con IBP, repetirla.',
      dx_diferencial: 'Cáncer gástrico, linfoma, dispepsia funcional, enfermedad de Crohn y gastrinoma.',
      tx_medico: 'Suspender el antiinflamatorio. Dejar de fumar y moderar el alcohol.',
      tx_farmacologico: 'IBP como primera opción: cierra más úlceras que un antihistamínico H2. Los ensayos que los comparan miden la curación a las 8 semanas. Con H. pylori, además, 14 días de tratamiento. El vonoprazan es una alternativa.',
      criterios_uci: 'Melena, vómito con sangre, dolor súbito o vómito de todo lo que come.',
      criterios_tips: 'Si no tratas H. pylori, vuelve cerca de 52 % de las gástricas y 64 % de las duodenales.',
      criterios_trasplante: 'Comprobar que H. pylori se fue. Repetir la endoscopia en la úlcera gástrica lo decide el endoscopista según su aspecto y las biopsias: ninguna fuente de este tema lo pide en todas.',
      pronostico: 'Bueno al quitar la causa. Sin cerrar tras 8 a 12 semanas de tratamiento, se llama refractaria: revisar la toma, H. pylori, antiinflamatorios ocultos y cáncer.',
      algoritmo: ['Úlcera en la endoscopia', 'Gástrica: biopsias', '¿H. pylori? ¿Antiinflamatorio?', 'IBP y quitar la causa', 'Comprobar la curación']
    },
    {
      nombre: 'Infección por H. pylori', color: '#6b5a2e',
      figura: 'ruta-h-pylori',
      definicion: 'Bacteria que vive en el estómago y lo inflama. Se adquiere en la infancia y dura toda la vida si no se trata.',
      fisiopatologia: 'Causa una gastritis crónica en todos. Con los años, algunos pasan por atrofia, metaplasia y cáncer. Otros tienen úlcera.',
      epidemiologia: 'Cerca de 43 % de los adultos del mundo la tiene. De 75 a 89 % de los cánceres gástricos fuera del cardias se le atribuye.',
      factores_riesgo: ['Vivir con una persona infectada', 'Nacer en una región con mucha infección', 'Pobreza y hacinamiento en la infancia'],
      clinica: 'La mayoría no siente nada. Se busca por lo que puede causar.',
      criterios_dx: 'A quién buscarla: úlcera actual o previa, dispepsia, linfoma MALT, anemia por falta de hierro sin causa, trombocitopenia inmune, atrofia o metaplasia, familiar de primer grado con cáncer gástrico, quien vive con un infectado, y quien toma antiinflamatorios por mucho tiempo o va a empezar aspirina. Si la buscas, la tratas.',
      laboratorio: 'Prueba del aliento, antígeno fecal o biopsia. Antes: 2 semanas sin IBP y 4 sin antibiótico ni bismuto. Los anticuerpos en sangre no distinguen infección activa de pasada.',
      dx_diferencial: 'Gastritis por fármacos, autoinmune o por reflujo de bilis.',
      tx_medico: 'Explicar el esquema por escrito. Más de la mitad tendrá náusea, diarrea o heces negras, pero solo cerca de 5 % lo deja. Dejar de fumar ayuda a que funcione.',
      tx_farmacologico: 'Cuádruple con bismuto, 14 días: IBP dos veces al día, 30 a 60 minutos antes de comer; subcitrato de bismuto, 120 a 300 mg, o subsalicilato, 300 mg, cuatro veces al día; tetraciclina, 500 mg cuatro veces al día; y metronidazol, 500 mg tres o cuatro veces al día. Sin bismuto: vonoprazan, 20 mg dos veces al día, con amoxicilina, 1 g tres veces al día, por 14 días. Otra opción: omeprazol, 40 mg, amoxicilina, 1 g, y rifabutina, 50 mg, los tres cada 8 horas.',
      criterios_uci: 'Embarazo, enfermedad renal o arritmia: no copies el esquema. Revisa cada fármaco antes.',
      criterios_tips: 'No cambies la tetraciclina por doxiciclina: cura menos (70 contra 87 % a 14 días). Y no uses claritromicina a ciegas: si la bacteria es resistente, la triple cura a menos de una de cada tres personas.',
      criterios_trasplante: 'Prueba de curación en todos, 4 semanas o más después del antibiótico. Que se sienta bien no demuestra que se curó.',
      pronostico: 'Una vez curada, vuelve en cerca de 1 % al año. Erradicarla baja 46 % el riesgo de cáncer gástrico.',
      algoritmo: ['¿Hay razón para buscarla?', 'Prueba válida: aliento, heces o biopsia', 'Cuádruple con bismuto, 14 días', 'Esperar 4 semanas', 'Comprobar la curación']
    },
    {
      nombre: 'H. pylori que persiste tras el tratamiento', color: '#8c2e3a',
      definicion: 'La prueba de curación, bien hecha, sale positiva.',
      fisiopatologia: 'Casi siempre por resistencia al antibiótico o porque no se completó el esquema. También por poca supresión del ácido.',
      epidemiologia: 'En Norteamérica, 31,5 % de las cepas resiste a la claritromicina y cerca de 40 % al levofloxacino.',
      factores_riesgo: ['Macrólido o quinolona en años previos', 'Dejar el tratamiento', 'Tabaquismo'],
      clinica: 'No la distinguen los síntomas. Pregunta qué tomó, cuántos días y qué pastillas dejó.',
      criterios_dx: 'Aliento, antígeno fecal o biopsia positivos, 4 semanas o más después del antibiótico. Si falla dos veces y solo el aliento sale positivo, piensa en un falso positivo por gastritis autoinmune y confirma con otra prueba.',
      laboratorio: 'Prueba de sensibilidad si está disponible, antes de usar claritromicina o levofloxacino.',
      dx_diferencial: 'Prueba falsa positiva, reinfección en casa y mala adherencia.',
      tx_medico: 'Averiguar por qué falló antes de recetar otra vez.',
      tx_farmacologico: 'Si no recibió la cuádruple con bismuto a dosis completas, esa es la que sigue, 14 días. Si ya la recibió bien: rifabutina, 150 mg dos veces al día o 300 mg una vez, con amoxicilina, 1 g dos o tres veces al día, e IBP dos veces al día, 14 días. Levofloxacino, 500 mg al día, solo con sensibilidad demostrada.',
      criterios_uci: 'Úlcera que sangró y la bacteria sigue: no dejarlo sin IBP mientras se resuelve.',
      criterios_tips: 'No repitas el mismo esquema. La excepción es la cuádruple con bismuto si la primera vez se dio incompleta o a dosis bajas.',
      criterios_trasplante: 'Prueba de curación después de cada intento. Tras dos fracasos, enviar a gastroenterología.',
      pronostico: 'En un ensayo con al menos dos fracasos previos, la rifabutina y la cuádruple curaron a cerca de 89 % cada una.',
      algoritmo: ['¿La prueba fue válida?', '¿Qué tomó y cuántos días?', 'Sin cuádruple completa: darla', 'Ya la tuvo: rifabutina', 'Dos fracasos: sensibilidad y enviar']
    },
    {
      nombre: 'H. pylori con alergia a la penicilina', color: '#b0506a',
      definicion: 'Persona con H. pylori que dice ser alérgica a la penicilina.',
      fisiopatologia: 'Muchas reacciones de la infancia fueron exantemas virales o efectos adversos, no alergia.',
      epidemiologia: 'Cerca de 10 % de la gente se dice alérgica. Menos de 5 % de ellos lo es de verdad.',
      clinica: 'Pregunta qué pasó, cuánto tardó, cómo se trató y si después tomó amoxicilina sin problema.',
      criterios_dx: 'Riesgo moderado o alto: urticaria, anafilaxia, reacción cada vez que la toma, prueba cutánea positiva o alergia a varios betalactámicos. En ellos, pruebas o alergología.',
      laboratorio: 'La misma prueba de H. pylori que en los demás. Prueba cutánea con el alergólogo si la historia lo amerita.',
      dx_diferencial: 'Diarrea o náusea por el antibiótico: es un efecto adverso, no una alergia.',
      tx_medico: 'Corregir el expediente si la alergia se descarta.',
      tx_farmacologico: 'Cuádruple con bismuto, 14 días: no lleva penicilina. Si no la puede recibir, valoración por alergología para confirmar o desensibilizar, porque las otras opciones llevan amoxicilina.',
      criterios_uci: 'Anafilaxia previa: no probar amoxicilina en casa.',
      criterios_tips: 'Alergia a la aspirina o a los salicilatos: no usar subsalicilato de bismuto. El subcitrato sí se puede.',
      criterios_trasplante: 'Prueba de curación, como en todos.',
      pronostico: 'Igual que en los demás si recibe la cuádruple completa.',
      algoritmo: ['Dice ser alérgico', '¿Qué reacción tuvo?', 'Cuádruple con bismuto', '¿No se puede? Alergología', 'Comprobar la curación']
    },
    {
      nombre: 'Úlcera por antiinflamatorios', color: '#a8562a',
      definicion: 'Úlcera en quien toma un antiinflamatorio no esteroideo.',
      fisiopatologia: 'El fármaco bloquea la ciclooxigenasa 1 y baja las prostaglandinas. El estómago pierde moco, bicarbonato y flujo de sangre.',
      factores_riesgo: ['Úlcera o sangrado previos', 'H. pylori', 'Aspirina o anticoagulante a la vez', 'Corticoide a la vez', 'Enfermedad grave asociada'],
      clinica: 'A veces ningún dolor antes de sangrar. Pregunta por ketorolaco, diclofenaco, naproxeno y mezclas para la gripe.',
      criterios_dx: 'Úlcera en la endoscopia y uso del fármaco. Buscar H. pylori aunque el antiinflamatorio parezca explicarlo todo.',
      laboratorio: 'Biometría y prueba de H. pylori.',
      dx_diferencial: 'Úlcera por H. pylori, cáncer, isquemia y enfermedad de Crohn.',
      tx_medico: 'Suspender el antiinflamatorio: con eso solo, muchas cierran. Buscar otro analgésico.',
      tx_farmacologico: 'IBP o vonoprazan. Si no puede dejar el antiinflamatorio, el IBP es la primera elección y cierra más úlceras a las 8 semanas que un antihistamínico H2. Después, si aún lo necesita: celecoxib más IBP cuando ya sangró.',
      criterios_uci: 'Melena, mareo o dolor súbito.',
      criterios_tips: 'Erradicar H. pylori ayuda antes de empezar el antiinflamatorio. En quien ya lo toma y sangró, no sustituye al IBP.',
      criterios_trasplante: 'En cada consulta, preguntar si todavía necesita el antiinflamatorio.',
      pronostico: 'Bueno si se retira. Si vuelve a tomarlo sin protección, recae.',
      algoritmo: ['Úlcera y antiinflamatorio', 'Suspenderlo', 'IBP', 'Buscar H. pylori', '¿Lo necesita? Celecoxib más IBP']
    },
    {
      nombre: 'Aspirina, antiagregantes y anticoagulantes', color: '#7a1f2e',
      definicion: 'Úlcera o riesgo de úlcera en quien necesita un antitrombótico.',
      fisiopatologia: 'La aspirina hiere la mucosa. El anticoagulante no la hiere, pero hace que sangre más.',
      factores_riesgo: ['Úlcera o sangrado previos', 'Dos antiagregantes', 'Aspirina más antiinflamatorio', 'H. pylori'],
      clinica: 'Anemia o melena en alguien con un infarto o una fibrilación auricular.',
      criterios_dx: 'Endoscopia si hay úlcera probable o anemia. Buscar H. pylori antes de empezar aspirina por tiempo largo.',
      laboratorio: 'Biometría, prueba de H. pylori y creatinina si toma un anticoagulante directo.',
      dx_diferencial: 'Cáncer digestivo y angiodisplasia. El antitrombótico destapa lesiones que ya estaban.',
      tx_medico: 'No suspender la aspirina de prevención secundaria por una úlcera que no sangra.',
      tx_farmacologico: 'Úlcera por aspirina: seguir la aspirina y dar un IBP. Dos antiagregantes: IBP o vonoprazan. Aspirina más antiinflamatorio inevitable: celecoxib más IBP. Anticoagulante con riesgo alto de sangrar: se sugiere un IBP. El IBP protege mejor que un antihistamínico H2.',
      criterios_uci: 'Sangrado activo: ver Hemorragia digestiva alta y baja, donde está cuándo reiniciar cada fármaco.',
      criterios_tips: 'El IBP protege el estómago y el duodeno. No protege el resto del intestino.',
      criterios_trasplante: 'El IBP dura lo mismo que el antitrombótico de riesgo. Al suspender uno, revisa el otro.',
      algoritmo: ['Necesita un antitrombótico', '¿Úlcera o sangrado previos?', 'Buscar H. pylori', 'IBP mientras dure el riesgo', 'Quitar el antiinflamatorio']
    },
    {
      nombre: 'Úlcera sin causa clara', color: '#4a6a8a',
      definicion: 'Úlcera sin H. pylori ni antiinflamatorios. Se llama idiopática cuando ya se descartó lo demás.',
      fisiopatologia: 'Participan más ácido, defensas débiles y enfermedades graves asociadas.',
      factores_riesgo: ['Enfermedad grave', 'Estrés físico o psicológico intenso', 'Inmunoterapia contra el cáncer'],
      clinica: 'Úlceras que tardan en cerrar o que vuelven.',
      criterios_dx: 'Es un diagnóstico de descarte. Repetir H. pylori con otra prueba, sin IBP ni antibióticos. Volver a preguntar por aspirina y mezclas con antiinflamatorio. Después: Crohn, gastrinoma, cáncer, infecciones, gastroenteritis eosinofílica e isquemia.',
      laboratorio: 'Segunda prueba de H. pylori. Gastrina en ayuno si las úlceras son varias, están después del bulbo o hay diarrea. Biopsias de la úlcera.',
      dx_diferencial: 'H. pylori con prueba falsa negativa: es lo primero que hay que descartar.',
      tx_medico: 'Dejar de fumar y tratar la enfermedad de fondo.',
      tx_farmacologico: 'IBP o vonoprazan para cerrarla. Después, mantenimiento con IBP o con un antihistamínico H2.',
      criterios_uci: 'Isquemia: dolor después de comer, pérdida de peso y enfermedad vascular.',
      criterios_tips: 'A las 12 semanas de IBP cierra 77 %, contra 95 % de las debidas a H. pylori.',
      criterios_trasplante: 'Seguimiento de años: vuelve en 13 % al año y en 16 a 42 % a los 5 a 7 años.',
      algoritmo: ['Úlcera sin H. pylori ni AINE', 'Repetir la prueba y la pregunta', 'Biopsias', 'Varias o con diarrea: gastrina', 'IBP y mantenimiento']
    },
    {
      nombre: 'Síndrome de Zollinger-Ellison', color: '#3d5a73',
      definicion: 'Un tumor que produce gastrina (gastrinoma) hace que el estómago fabrique demasiado ácido.',
      fisiopatologia: 'La gastrina multiplica las células que producen ácido. En promedio, el estómago fabrica cuatro veces lo normal.',
      epidemiologia: 'Raro. De 20 a 30 % tiene neoplasia endocrina múltiple tipo 1.',
      factores_riesgo: ['Neoplasia endocrina múltiple tipo 1'],
      clinica: 'Úlceras que no ceden, varias o en lugares raros, reflujo grave y diarrea que mejora con un IBP.',
      criterios_dx: 'Gastrina en ayuno más de 10 veces lo normal con pH del estómago de 2 o menos, sin IBP. Si sube menos de 10 veces: prueba de secretina. Un aumento de 120 pg/mL o más apoya el diagnóstico (sensibilidad de 94 %, especificidad de 100 %).',
      laboratorio: 'Gastrina en ayuno: alta en más de 99 %, pero no es específica. También la suben el IBP, la gastritis atrófica y H. pylori. Por eso se mide el pH. Buscar MEN1: ver Neoplasia endocrina múltiple.',
      imagen: 'Endoscopia, ultrasonido endoscópico, tomografía o resonancia, y un estudio de receptores de somatostatina.',
      dx_diferencial: 'IBP crónico, gastritis atrófica, H. pylori y antro retenido tras una cirugía.',
      tx_medico: 'Atención en un centro con experiencia.',
      tx_farmacologico: 'IBP por tiempo largo, con dosis ajustada a cada persona. Con frecuencia necesita dosis altas y la fuente no fija una sola. La mayoría lo toma de por vida.',
      tx_intervencionista: 'Cirugía del tumor si puede curarse. Con MEN1, la operación habitual cura a menos de 5 %.',
      criterios_uci: 'No suspendas el IBP de golpe para medir la gastrina: hay informes de complicaciones graves. El retiro lo dirige el especialista.',
      criterios_tips: 'Una gastrina muy alta sola no hace el diagnóstico. Con pH alto, es la respuesta normal a la falta de ácido.',
      criterios_trasplante: 'Con IBP de muchos años, vigilar vitamina B12 y magnesio.',
      pronostico: 'El ácido se controla bien. A largo plazo manda el tumor: 25 % de los esporádicos creció de forma agresiva en un estudio.',
      algoritmo: ['Úlceras raras y diarrea', 'Gastrina en ayuno', 'pH del estómago', 'Dudoso: secretina', 'Localizar el tumor y buscar MEN1']
    },
    {
      nombre: 'Gastritis atrófica y metaplasia intestinal', color: '#6b3d2e',
      figura: 'sitios-biopsia',
      definicion: 'La mucosa del estómago pierde sus glándulas (atrofia) o cambia a una de tipo intestinal (metaplasia). Aumenta el riesgo de cáncer.',
      fisiopatologia: 'H. pylori inicia el camino: gastritis, atrofia, metaplasia, displasia y cáncer. La gastritis autoinmune daña el cuerpo del estómago.',
      epidemiologia: 'Con metaplasia, cerca de 1,6 % tendrá cáncer gástrico en 10 años.',
      factores_riesgo: ['H. pylori', 'Familiar de primer grado con cáncer gástrico', 'Tabaquismo', 'Metaplasia incompleta o que llega al cuerpo', 'Emigrar de una región con mucho cáncer gástrico'],
      clinica: 'No da síntomas propios. La forma autoinmune puede causar anemia por falta de hierro o de vitamina B12.',
      criterios_dx: 'Endoscopia de alta definición con biopsias por zonas (protocolo de Sydney): antro, incisura y cuerpo, en frascos separados. El patólogo debe decir si la metaplasia es completa o incompleta, dónde está y qué tan grave es.',
      laboratorio: 'Prueba de H. pylori que no sea serología. En la forma autoinmune: biometría, hierro, vitamina B12, y anticuerpos contra célula parietal y factor intrínseco.',
      dx_diferencial: 'Cambios por reflujo de bilis y displasia.',
      tx_medico: 'Dejar de fumar.',
      tx_farmacologico: 'Erradicar H. pylori y comprobar la curación. No hay un fármaco que revierta la metaplasia con certeza. En la autoinmune, reponer hierro o vitamina B12.',
      tx_intervencionista: 'Displasia con bordes visibles: resección por endoscopia, en un centro con experiencia. Sin bordes visibles: repetir con un endoscopista experto.',
      criterios_uci: 'Displasia, úlcera o pérdida de peso: no esperar a la próxima vigilancia.',
      criterios_tips: 'No repitas la endoscopia antes de 12 meses solo para clasificar el riesgo, salvo que la primera fuera de mala calidad.',
      criterios_trasplante: 'Cada 3 años si es incompleta, llega al cuerpo, es de moderada a grave, hay un familiar con cáncer o H. pylori no se pudo erradicar. Si es completa, solo en el antro y sin factores, no se vigila. Con atrofia extensa y familiar con cáncer, Brasil propone cada 1 o 2 años.',
      pronostico: 'La mayoría no tendrá cáncer. El riesgo depende del tipo y la extensión.',
      algoritmo: ['Metaplasia o atrofia en la biopsia', 'Erradicar H. pylori', '¿Tipo, extensión y familia?', 'Alto riesgo: cada 3 años', 'Bajo riesgo: no vigilar', 'Displasia: experto']
    },
    {
      nombre: 'Linfoma MALT del estómago', color: '#5a4a7d',
      definicion: 'Linfoma de células B de bajo grado que nace en el tejido linfoide del estómago.',
      fisiopatologia: 'H. pylori estimula a los linfocitos sin parar. Al quitar la bacteria, muchos tumores desaparecen.',
      epidemiologia: 'Hasta 90 % se asocia con H. pylori, aunque la proporción está bajando.',
      factores_riesgo: ['H. pylori'],
      clinica: 'Dispepsia, úlcera o pliegues gruesos. A veces, anemia.',
      criterios_dx: 'Biopsias de la lesión y del resto del estómago, con inmunohistoquímica.',
      laboratorio: 'Buscar H. pylori siempre. Si la biopsia no lo muestra, confirmar con aliento o antígeno fecal.',
      dx_diferencial: 'Linfoma difuso de células grandes, linfoma del manto y cáncer gástrico.',
      tx_medico: 'Hematología y gastroenterología desde el inicio.',
      tx_farmacologico: 'Erradicar H. pylori, en cualquier etapa. En etapa temprana logra la remisión en 75 %. Si no se encuentra la bacteria, también puede intentarse, con menos probabilidad de respuesta.',
      criterios_uci: 'Sangrado, obstrucción o crecimiento rápido.',
      criterios_tips: 'No corras a la quimioterapia: si la endoscopia mejora y solo queda enfermedad microscópica, se puede esperar 12 meses o más.',
      criterios_trasplante: 'Primera endoscopia de control 3 a 6 meses después de erradicar. Luego, vigilancia regular.',
      pronostico: 'Bueno en etapa temprana.',
      algoritmo: ['Linfoma MALT en la biopsia', 'Buscar H. pylori con dos métodos', 'Erradicar y comprobar', 'Endoscopia a los 3 a 6 meses', 'Sin respuesta o progresa: hematología']
    },
    {
      nombre: 'Úlcera perforada', color: '#5a1f2e',
      definicion: 'La úlcera atraviesa toda la pared y el contenido del estómago cae al peritoneo.',
      fisiopatologia: 'Primero hay una irritación química. En horas, una peritonitis con bacterias.',
      epidemiologia: 'Complica de 2 a 14 % de las úlceras.',
      factores_riesgo: ['Antiinflamatorios', 'H. pylori', 'Tabaquismo'],
      clinica: 'Dolor súbito e intenso en el abdomen. El abdomen rígido falta en un tercio de los casos.',
      criterios_dx: 'Tomografía en cuanto la sospechas. Si no hay, radiografía. Si la tomografía no muestra aire y la sospecha sigue, contraste hidrosoluble por boca o sonda.',
      laboratorio: 'Biometría, química, gases y lactato. La albúmina baja es el mejor predictor de muerte.',
      dx_diferencial: 'Pancreatitis, infarto, colecistitis, isquemia intestinal y aneurisma aórtico roto.',
      tx_medico: 'Ayuno, sonda nasogástrica, oxígeno y líquidos. Metas: presión media de 65 mmHg o más, orina de 0,5 mL/kg/h o más y lactato normal. Llamar a cirugía de inmediato.',
      tx_farmacologico: 'IBP y antibiótico de amplio espectro cuanto antes: gramnegativos, grampositivos y anaerobios. Un betalactámico con inhibidor de betalactamasa puede ser la primera opción. Duración: 3 a 5 días o hasta que bajen los marcadores de inflamación. Antifúngico solo si hay riesgo alto, como inmunosupresión o estancia larga en terapia intensiva.',
      tx_intervencionista: 'Cirugía cuanto antes. Estable: laparoscopia. Inestable: abierta. Menos de 2 cm: cierre primario. Sin operar, solo si un estudio con contraste muestra que está sellada y no hay peritonitis ni sepsis; con más cautela después de los 70 años.',
      criterios_uci: 'Choque, lactato alto o falla de un órgano.',
      criterios_tips: 'Cada hora de retraso para operar baja la supervivencia 2,4 %.',
      criterios_trasplante: 'Buscar H. pylori, tratarlo y comprobar la curación. Sin antiinflamatorios. Si fue gástrica, pensar en cáncer: está detrás de 10 a 16 % de las perforaciones gástricas.',
      pronostico: 'Es responsable de cerca de 40 % de las muertes por úlcera. Peor con edad avanzada, choque o más de 24 horas de retraso.',
      algoritmo: ['Dolor súbito e intenso', 'Líquidos, IBP y antibiótico', 'Tomografía', 'Cirugía cuanto antes', 'Después: H. pylori y antiinflamatorios']
    },
    {
      nombre: 'Obstrucción de la salida del estómago', color: '#6b5a2e',
      definicion: 'El píloro o el duodeno se cierran por inflamación o cicatriz de una úlcera.',
      fisiopatologia: 'La hinchazón cierra el paso y puede ceder. La cicatriz es fija.',
      epidemiologia: 'Cada vez más rara por úlcera. Hoy, de 50 a 80 % de las obstrucciones se debe a cáncer.',
      factores_riesgo: ['Úlcera crónica del píloro o el duodeno', 'Antiinflamatorios', 'H. pylori'],
      clinica: 'Vómito después de comer, saciedad, distensión y pérdida de peso.',
      criterios_dx: 'Endoscopia para ver la estrechez y tomar biopsias. La tomografía mide el grosor del antro y ayuda a buscar cáncer.',
      laboratorio: 'Prueba de H. pylori. Electrolitos y creatinina por el vómito.',
      dx_diferencial: 'Cáncer de estómago o páncreas, gastroparesia, Crohn, estenosis por un cáustico y pancreatitis.',
      tx_medico: 'Ayuno, sonda nasogástrica si vomita, líquidos y nutrición. Suspender antiinflamatorios.',
      tx_farmacologico: 'IBP y erradicar H. pylori si lo tiene. Es el primer paso.',
      tx_intervencionista: 'Si no cede, dilatación con balón: de 70 a 80 % tiene una respuesta duradera y se perfora de 3 a 6 %. Si vuelve tras dilatar o no se puede dilatar, cirugía.',
      criterios_uci: 'Deshidratación, alcalosis o falla renal.',
      criterios_tips: 'Piensa en cáncer hasta que las biopsias digan otra cosa.',
      criterios_trasplante: 'Vigilar peso y síntomas. Necesitar dos o más dilataciones anuncia cirugía.',
      algoritmo: ['Vómito después de comer', 'Líquidos y electrolitos', 'Endoscopia con biopsias', 'IBP y erradicar H. pylori', 'No cede: dilatar', 'Recae: cirugía']
    },
    {
      nombre: 'Úlcera por estrés en terapia intensiva', color: '#8a4a5e',
      definicion: 'Erosiones y úlceras del estómago en un paciente crítico.',
      fisiopatologia: 'Baja el flujo de sangre a la mucosa y fallan sus defensas.',
      factores_riesgo: ['Coagulopatía: plaquetas menores de 50 000, INR mayor de 1,5 o tiempo de protrombina mayor de 20 segundos', 'Choque', 'Enfermedad hepática crónica'],
      clinica: 'Sangre por la sonda, melena o una caída de la hemoglobina.',
      criterios_dx: 'La profilaxis se decide por los factores de riesgo. Si sangra de forma importante, endoscopia.',
      laboratorio: 'Biometría, plaquetas, tiempos de coagulación y lactato: definen el riesgo.',
      dx_diferencial: 'Úlcera por H. pylori, várices y lesión por la sonda.',
      tx_medico: 'Tratar el choque. La nutrición enteral también protege.',
      tx_farmacologico: 'Con un factor de riesgo, IBP o antihistamínico H2 a dosis baja, por vena o por sonda. Baja: hasta 40 mg al día de omeprazol, esomeprazol o pantoprazol, o hasta 40 mg al día de famotidina. No usar sucralfato. Una dosis más alta no protege más.',
      criterios_uci: 'Sangrado con inestabilidad: ver Hemorragia digestiva alta y baja.',
      criterios_tips: 'Sin factores de riesgo y con nutrición enteral, no se sugiere dar profilaxis.',
      criterios_trasplante: 'Suspender cuando desaparece el factor o al salir de terapia intensiva. Revisa el alta: muchos IBP se quedan sin motivo.',
      pronostico: 'El IBP reduce cerca de la mitad los sangrados importantes. No cambia la mortalidad.',
      algoritmo: ['Paciente crítico', '¿Coagulopatía, choque o hepatopatía?', 'Sí: dosis baja', 'No: no dar', 'Riesgo resuelto: suspender']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La úlcera se cierra en semanas. Lo que se olvida es comprobar que la bacteria se fue y revisar las pastillas.',
    parametros: [
      'Día 14: ¿completó el esquema? Anota qué recibió y cuántos días',
      'Semana 4 o más tras el antibiótico: prueba de curación',
      'Dos semanas antes de la prueba: suspender el IBP, si es seguro',
      'Antiinflamatorios y aspirina: preguntar en cada consulta',
      'Úlcera gástrica: revisar el resultado de las biopsias',
      'Metaplasia de alto riesgo: endoscopia cada 3 años',
      'IBP: ¿todavía hay una razón?'
    ],
    criterios_uci_general: 'Dolor súbito e intenso, abdomen rígido, melena o vómito con sangre, vómito que no cede o choque.',
    criterios_tips_general: 'Si la úlcera sangró o necesita un antitrombótico, no suspendas el IBP sin un plan. Un antihistamínico H2 puede cubrir esas dos semanas.',
    criterios_trasplante_general: 'Enviar a gastroenterología: alarma, dos fracasos contra H. pylori, úlcera que no cierra, úlceras múltiples, displasia o linfoma.',
    prevencion: 'Usar antiinflamatorios a la menor dosis y por pocos días. Buscar H. pylori antes de un antiinflamatorio prolongado o de la aspirina. Tratar también a los adultos infectados que viven en la misma casa. No fumar. Para retirar un IBP que ya no hace falta, ver Polifarmacia y deprescripción.'
  }
};

export const compCites = {
  'Dispepsia sin estudiar': { fisiopatologia: [4], epidemiologia: [3], criterios_dx: [1, 3, 4], laboratorio: [1, 4], tx_farmacologico: [1, 4], criterios_uci: [4], criterios_tips: [1, 3], pronostico: [4], algoritmo: [1, 4] },
  'Dispepsia funcional': { definicion: [4], fisiopatologia: [4], epidemiologia: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], tx_medico: [4], tx_farmacologico: [4], tx_intervencionista: [4], criterios_tips: [4], pronostico: [1], algoritmo: [4] },
  'Úlcera gástrica o duodenal sin complicaciones': { definicion: [11], fisiopatologia: [3], epidemiologia: [3, 5], factores_riesgo: [3, 11], criterios_dx: [3, 11], laboratorio: [1, 3], tx_medico: [9, 11], tx_farmacologico: [1, 9], criterios_tips: [3], criterios_trasplante: [1], pronostico: [13], algoritmo: [1, 9] },
  'Infección por H. pylori': { definicion: [1], fisiopatologia: [1, 3], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1, 3], tx_medico: [1, 3], tx_farmacologico: [1], criterios_uci: [1, 2, 3], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1], algoritmo: [1] },
  'H. pylori que persiste tras el tratamiento': { fisiopatologia: [1, 3], epidemiologia: [1], factores_riesgo: [1, 3], criterios_dx: [1, 2], laboratorio: [1], tx_medico: [3], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1], algoritmo: [1] },
  'H. pylori con alergia a la penicilina': { epidemiologia: [3], criterios_dx: [3], laboratorio: [1, 3], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1, 3] },
  'Úlcera por antiinflamatorios': { fisiopatologia: [11], factores_riesgo: [2], criterios_dx: [1, 2], laboratorio: [1], tx_medico: [9], tx_farmacologico: [2, 9], criterios_tips: [9], algoritmo: [2, 9] },
  'Aspirina, antiagregantes y anticoagulantes': { factores_riesgo: [2], criterios_dx: [1], laboratorio: [1], tx_medico: [2], tx_farmacologico: [2], algoritmo: [2] },
  'Úlcera sin causa clara': { fisiopatologia: [2, 9], factores_riesgo: [2], criterios_dx: [2, 9], laboratorio: [2, 7], tx_farmacologico: [2, 9], criterios_uci: [9], criterios_tips: [9], criterios_trasplante: [2], algoritmo: [2] },
  'Síndrome de Zollinger-Ellison': { definicion: [7], fisiopatologia: [7], epidemiologia: [7], factores_riesgo: [7], clinica: [7], criterios_dx: [7], laboratorio: [7], imagen: [7], dx_diferencial: [7], tx_farmacologico: [7], tx_intervencionista: [7], criterios_uci: [7], criterios_tips: [7], pronostico: [7], algoritmo: [7] },
  'Gastritis atrófica y metaplasia intestinal': { definicion: [6], fisiopatologia: [6], epidemiologia: [1], factores_riesgo: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], tx_farmacologico: [6], tx_intervencionista: [6], criterios_tips: [6], criterios_trasplante: [3, 6], algoritmo: [6] },
  'Linfoma MALT del estómago': { definicion: [1, 3], epidemiologia: [3], factores_riesgo: [3], criterios_dx: [3], laboratorio: [3], tx_farmacologico: [1, 3], criterios_tips: [3], criterios_trasplante: [3], algoritmo: [3] },
  'Úlcera perforada': { epidemiologia: [11], clinica: [5], criterios_dx: [5], laboratorio: [5], tx_medico: [5], tx_farmacologico: [5], tx_intervencionista: [5], criterios_tips: [5], criterios_trasplante: [1, 5], pronostico: [5, 11], algoritmo: [5] },
  'Obstrucción de la salida del estómago': { epidemiologia: [10], clinica: [10], criterios_dx: [10], laboratorio: [10], dx_diferencial: [10], tx_medico: [10], tx_farmacologico: [10], tx_intervencionista: [10], criterios_trasplante: [10], algoritmo: [10] },
  'Úlcera por estrés en terapia intensiva': { factores_riesgo: [8], criterios_dx: [8], laboratorio: [8], tx_medico: [8], tx_farmacologico: [8], criterios_tips: [8], criterios_trasplante: [8], pronostico: [8], algoritmo: [8] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Dolor súbito en el epigastrio que recuerda la hora exacta', p: 'Perforación', desc: 'Tomografía y cirugía. No esperes al abdomen rígido.' },
  { s: 'Vomita comida de horas antes', p: 'Obstrucción de la salida', desc: 'Líquidos, endoscopia y biopsias. Piensa en cáncer.' },
  { s: 'Úlceras múltiples y diarrea crónica', p: 'Zollinger-Ellison', desc: 'Gastrina en ayuno. No quites el IBP de golpe.' },
  { s: 'Heces negras durante el tratamiento de H. pylori', p: 'Bismuto', desc: 'Es esperable. Si hay mareo o taquicardia, descarta un sangrado.' },
  { s: 'Anemia por falta de hierro sin causa', p: 'H. pylori o gastritis autoinmune', desc: 'Busca la bacteria. También un sangrado.' },
  { s: 'Dolor de rodilla y «unas pastillas» del mercado', p: 'Antiinflamatorio oculto', desc: 'Pide que traiga la caja.' }
];

export const escalaRefs = {
  'Dispepsia: ¿por dónde empiezo? (calculadora disponible)': [1, 3, 4],
  'H. pylori: ¿qué esquema? (calculadora disponible)': [1, 3],
  'H. pylori: ¿la prueba de curación vale? (calculadora disponible)': [1, 3, 12],
  'Antiinflamatorio o aspirina: ¿proteger? (calculadora disponible)': [2, 9],
  'Atrofia y metaplasia: ¿vigilar? (calculadora disponible)': [6],
  'Terapia intensiva: ¿profilaxis? (calculadora disponible)': [8]
};
export const escalaCalc = {
  'Dispepsia: ¿por dónde empiezo? (calculadora disponible)': 'dispepsiaInicio',
  'H. pylori: ¿qué esquema? (calculadora disponible)': 'hpEsquema',
  'H. pylori: ¿la prueba de curación vale? (calculadora disponible)': 'hpControl',
  'Antiinflamatorio o aspirina: ¿proteger? (calculadora disponible)': 'gastroproteccion',
  'Atrofia y metaplasia: ¿vigilar? (calculadora disponible)': 'metaplasiaVigilancia',
  'Terapia intensiva: ¿profilaxis? (calculadora disponible)': 'profilaxisEstres'
};

export const compGroups = [
  { title: 'El síntoma y la úlcera', items: ['Dispepsia sin estudiar', 'Dispepsia funcional', 'Úlcera gástrica o duodenal sin complicaciones'] },
  { title: 'H. pylori', items: ['Infección por H. pylori', 'H. pylori que persiste tras el tratamiento', 'H. pylori con alergia a la penicilina', 'Gastritis atrófica y metaplasia intestinal', 'Linfoma MALT del estómago'] },
  { title: 'Fármacos y otras causas', items: ['Úlcera por antiinflamatorios', 'Aspirina, antiagregantes y anticoagulantes', 'Úlcera sin causa clara', 'Síndrome de Zollinger-Ellison', 'Úlcera por estrés en terapia intensiva'] },
  { title: 'Complicaciones', items: ['Úlcera perforada', 'Obstrucción de la salida del estómago'] }
];

export const complicacionesIntro = 'Quince fichas en cuatro grupos: el síntoma y la úlcera, la bacteria, los fármacos y otras causas, y las complicaciones. La úlcera que sangra está en Hemorragia digestiva alta y baja.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Busca primero la alarma. Si no la hay, pregunta por antiinflamatorios y haz la prueba de H. pylori. Una prueba mal preparada engaña más que no tenerla.';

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
  root: { title: 'Úlcera y H. pylori', color: '#7a4a2e', target: 'definicion' },
  branches: [
    { title: '¿Alarma?', sub: 'Endoscopia', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Perforada', sub: 'Tomografía y cirugía', color: '#5a1f2e', target: 'complicaciones' },
      { title: 'Obstruida', sub: 'Biopsias y dilatación', color: '#6b5a2e', target: 'complicaciones' }
    ] },
    { title: '¿H. pylori?', sub: 'Tratar y comprobar', color: '#6b5a2e', target: 'complicaciones', leaves: [
      { title: 'Esquema', sub: 'Cuádruple, 14 días', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Curación', sub: 'A las 4 semanas', color: '#3d5a73', target: 'clasificacion' },
      { title: 'Metaplasia', sub: '¿Cada 3 años?', color: '#6b3d2e', target: 'clasificacion' }
    ] },
    { title: '¿Fármacos?', sub: 'Quitar o proteger', color: '#a8562a', target: 'complicaciones', leaves: [
      { title: 'Antiinflamatorio', sub: 'Suspender', color: '#a8562a', target: 'complicaciones' },
      { title: 'Aspirina', sub: 'Seguir con un IBP', color: '#7a1f2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 5, 11], laboratorio: [1, 4, 7], no_invasivos: [1, 2, 3, 12], imagen: [3, 5, 11] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2, 6];
export const figurasDefinicion = ['dos-culpables'];
export const figurasClasificacion = ['ruta-h-pylori'];

// Dibujo propio, en 480 de ancho: a 390 px el texto sigue siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', NARANJA = '#a8562a', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;

// Paso de la ruta: un punto numerado sobre la línea del tiempo y su texto a la derecha.
const paso = (y, n, t1, t2, color) => `
  <circle cx="30" cy="${y}" r="17" fill="${color}"/>
  <text x="30" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${n}</text>
  <text x="62" y="${y - 4}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="62" y="${y + 16}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;

// Sitio de biopsia en el estómago.
const sitio = (x, y, n, color) => `<circle cx="${x}" cy="${y}" r="13" fill="${color}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${n}</text>`;

export const figuras = {
  'dos-culpables': {
    titulo: 'Ante una úlcera, dos preguntas',
    fuente: 'Chey et al. ACG 2024 y Sugimoto et al. JSGE 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="dc-title dc-desc">
      <title id="dc-title">Qué hacer según la causa de la úlcera</title>
      <desc id="dc-desc">Con H. pylori: tratar 14 días y comprobar la curación. Con antiinflamatorio: suspenderlo; si no se puede, dar un inhibidor de la bomba de protones. Con aspirina que sí necesita: seguirla y dar un inhibidor. Sin ninguna: repetir la prueba y la pregunta.</desc>
      ${caja(4, 58, 'Tiene H. pylori', 'Tratar 14 días y comprobar que se fue', VERDE)}
      ${caja(70, 58, 'Toma un antiinflamatorio', 'Suspenderlo. Si no se puede, IBP mientras lo tome', NARANJA)}
      ${caja(136, 58, 'Toma aspirina y la necesita', 'No quitarla: agregar un IBP', ROJO)}
      ${caja(202, 58, 'Parece que ninguna de las dos', 'Repetir la prueba sin IBP y volver a preguntar', AZUL)}
    </svg>`
  },
  'ruta-h-pylori': {
    titulo: 'H. pylori: la ruta completa',
    fuente: 'Chey et al. ACG 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="rh-title rh-desc">
      <title id="rh-title">Pasos para diagnosticar, tratar y comprobar la curación de H. pylori</title>
      <desc id="rh-desc">Uno: preparar la prueba, dos semanas sin inhibidor de la bomba de protones y cuatro sin antibiótico ni bismuto. Dos: prueba de aliento, heces o biopsia. Tres: tratamiento por 14 días. Cuatro: esperar cuatro semanas o más; las dos últimas sin inhibidor. Cinco: prueba de curación.</desc>
      <line x1="30" y1="30" x2="30" y2="270" stroke="var(--line)" stroke-width="4"/>
      ${paso(30, 1, 'Preparar la prueba', '2 semanas sin IBP y 4 sin antibiótico ni bismuto', AMBAR)}
      ${paso(90, 2, 'Aliento, heces o biopsia', 'Anticuerpos en sangre, no', AZUL)}
      ${paso(150, 3, 'Tratar 14 días', 'IBP, bismuto, tetraciclina y metronidazol', NARANJA)}
      ${paso(210, 4, 'Esperar 4 semanas o más', 'Las 2 últimas, sin IBP', AMBAR)}
      ${paso(270, 5, 'Comprobar la curación', 'En todos, aunque ya no tengan síntomas', VERDE)}
    </svg>`
  },
  'sitios-biopsia': {
    titulo: 'Dónde se toman las biopsias',
    fuente: 'Protocolo de Sydney, según Morgan et al. ACG 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 310" role="img" aria-labelledby="sb-title sb-desc">
      <title id="sb-title">Cinco sitios de biopsia del estómago</title>
      <desc id="sb-desc">Dibujo del estómago con cinco sitios: curvatura menor y mayor del antro, incisura, y curvatura menor y mayor del cuerpo. El antro y la incisura van en un frasco. El cuerpo va en otro.</desc>
      <path d="M128 8 V38 C142 16 182 14 204 44 C240 84 238 160 204 198 C176 230 132 236 92 226 C74 222 62 232 50 244 L28 222 C46 200 66 188 92 188 C114 188 128 180 134 160 C140 134 108 96 106 60 V8 Z" fill="var(--panel)" stroke="var(--ink-dim)" stroke-width="2.5" stroke-linejoin="round"/>
      ${sitio(84, 190, 1, NARANJA)}${sitio(104, 224, 2, NARANJA)}${sitio(133, 168, 3, NARANJA)}${sitio(124, 106, 4, AZUL)}${sitio(222, 112, 5, AZUL)}
      <rect x="262" y="28" width="212" height="86" rx="7" fill="var(--panel)" stroke="${AZUL}"/>
      <text x="276" y="54" font-size="15" font-weight="700" fill="var(--ink)">Frasco del cuerpo</text>
      <text x="276" y="77" font-size="13.5" fill="var(--ink)">4 Curvatura menor</text>
      <text x="276" y="98" font-size="13.5" fill="var(--ink)">5 Curvatura mayor</text>
      <rect x="262" y="128" width="212" height="108" rx="7" fill="var(--panel)" stroke="${NARANJA}"/>
      <text x="276" y="154" font-size="15" font-weight="700" fill="var(--ink)">Frasco del antro</text>
      <text x="276" y="177" font-size="13.5" fill="var(--ink)">1 Curvatura menor</text>
      <text x="276" y="198" font-size="13.5" fill="var(--ink)">2 Curvatura mayor</text>
      <text x="276" y="219" font-size="13.5" fill="var(--ink)">3 Incisura</text>
      <text x="240" y="276" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">De 1 a 2 biopsias en cada sitio.</text>
      <text x="240" y="297" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Lo que se vea anormal va en un frasco aparte.</text>
    </svg>`
  }
};
