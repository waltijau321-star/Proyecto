// topics/biologia-envejecimiento/content.js - Biología del envejecimiento.
// Fuentes (los números son los de bibliografia[]):
//   [1] López-Otín 2023: los 12 sellos. Leída completa. Es la columna de los mecanismos.
//   [2] Strait y Lakatta 2012: corazón y arterias.   [3] Denic 2016: riñón.   [4] Delanaye 2019: propuesta de umbrales de TFG por edad.
//   [5] Sharma y Goodwin 2006: pulmón.   [6] Hooper 2015: osmolaridad calculada en mayores de 65.   [7] Harada 2013: cognición normal.
//   [8] Izquierdo 2025: consenso ICFSR de ejercicio.   [9] Pawelec 2020: inmunosenescencia.   [10] Levine 2018: edad fenotípica (PhenoAge).
//   [11] Mangoni y Jackson 2004: farmacocinética, farmacodinamia, sed y riñón.
//   [12] High 2009 (IDSA): solo se leyó el resumen; de ahí sale «sin fiebre típica en más de la mitad».
//   [13] Stone 2012: umbrales de fiebre en residencias, que copia de la guía IDSA.   [14] McNeil 2018 (ASPREE): resumen.
// Decisiones:
//   - ERC: KDIGO usa 60 a cualquier edad. Los umbrales por edad (75, 60 y 45) son una propuesta de autores [4], no una guía. Se dicen los dos.
//   - Umbrales de fiebre: se validaron en residencias. En la comunidad son orientativos, y así se dice.
//   - No hay calculadora de PhenoAge: sus autores no la proponen para sustituir a los marcadores clínicos y no cambia una conducta.
//   - Fried, FRAIL, sarcopenia y caídas ya están en su tema; fármacos inapropiados, en polifarmacia. Aquí solo se remite.

export const meta = {
  id: 'biologia-envejecimiento',
  titulo: 'Biología del envejecimiento',
  accent: '#4a6b5d'
};

export const definicionText = `<p style="margin:0 0 14px;">Envejecer es <strong>perder reserva poco a poco</strong>. Con los años se acumula daño en las células, y cada órgano pierde unidades que funcionan: nefronas, alvéolos, células del marcapasos. <strong>En reposo casi no se nota. Se nota ante una infección, una cirugía o un fármaco nuevo</strong>.</p>
<p style="margin:0 0 14px;">Hoy se describen <strong>12 mecanismos, o sellos, del envejecimiento</strong>. Explican por qué la edad es el terreno común de la enfermedad cardiovascular, el cáncer y la demencia.</p>
<p style="margin:0;">Para la consulta importa una pregunta: <strong>¿esto es la edad o es una enfermedad?</strong> Culpar a la edad retrasa diagnósticos. Tratar la edad como enfermedad lleva a estudios y fármacos que sobran. Este tema recorre los mecanismos, lo esperable en cada órgano y lo que sí ayuda.</p>`;
export const definicionCite = [1, 11];

export const bibliografia = [
  'López-Otín C, Blasco MA, Partridge L, Serrano M, Kroemer G. Hallmarks of aging: an expanding universe. Cell. 2023;186(2):243-278. doi:10.1016/j.cell.2022.11.001',
  'Strait JB, Lakatta EG. Aging-associated cardiovascular changes and their relationship to heart failure. Heart Fail Clin. 2012;8(1):143-164. doi:10.1016/j.hfc.2011.08.011',
  'Denic A, Glassock RJ, Rule AD. Structural and functional changes with the aging kidney. Adv Chronic Kidney Dis. 2016;23(1):19-28. doi:10.1053/j.ackd.2015.08.004',
  'Delanaye P, Jager KJ, Bökenkamp A, Christensson A, Dubourg L, Eriksen BO, et al. CKD: a call for an age-adapted definition. J Am Soc Nephrol. 2019;30(10):1785-1805. doi:10.1681/ASN.2019030238',
  'Sharma G, Goodwin J. Effect of aging on respiratory system physiology and immunology. Clin Interv Aging. 2006;1(3):253-260. doi:10.2147/ciia.2006.1.3.253',
  'Hooper L, Abdelhamid A, Ali A, Bunn DK, Jennings A, John WG, et al. Diagnostic accuracy of calculated serum osmolarity to predict dehydration in older people: adding value to pathology laboratory reports. BMJ Open. 2015;5(10):e008846. doi:10.1136/bmjopen-2015-008846',
  'Harada CN, Natelson Love MC, Triebel KL. Normal cognitive aging. Clin Geriatr Med. 2013;29(4):737-752. doi:10.1016/j.cger.2013.07.002',
  'Izquierdo M, de Souto Barreto P, Arai H, Bischoff-Ferrari HA, Cadore EL, Cesari M, et al. Global consensus on optimal exercise recommendations for enhancing healthy longevity in older adults (ICFSR). J Nutr Health Aging. 2025;29(1):100401. doi:10.1016/j.jnha.2024.100401',
  'Pawelec G. The human immunosenescence phenotype: does it exist? Semin Immunopathol. 2020;42(5):537-544. doi:10.1007/s00281-020-00810-3',
  'Levine ME, Lu AT, Quach A, Chen BH, Assimes TL, Bandinelli S, et al. An epigenetic biomarker of aging for lifespan and healthspan. Aging (Albany NY). 2018;10(4):573-591. doi:10.18632/aging.101414',
  'Mangoni AA, Jackson SH. Age-related changes in pharmacokinetics and pharmacodynamics: basic principles and practical applications. Br J Clin Pharmacol. 2004;57(1):6-14. doi:10.1046/j.1365-2125.2003.02007.x',
  'High KP, Bradley SF, Gravenstein S, Mehr DR, Quagliarello VJ, Richards C, et al. Clinical practice guideline for the evaluation of fever and infection in older adult residents of long-term care facilities: 2008 update by the Infectious Diseases Society of America. Clin Infect Dis. 2009;48(2):149-171. doi:10.1086/595683',
  'Stone ND, Ashraf MS, Calder J, Crnich CJ, Crossley K, Drinka PJ, et al. Surveillance definitions of infections in long-term care facilities: revisiting the McGeer criteria. Infect Control Hosp Epidemiol. 2012;33(10):965-977. doi:10.1086/667743',
  'McNeil JJ, Woods RL, Nelson MR, Reid CM, Kirpach B, Wolfe R, et al. Effect of aspirin on disability-free survival in the healthy elderly. N Engl J Med. 2018;379(16):1499-1508. doi:10.1056/NEJMoa1800722'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Suele ser la edad',
      tituloB: 'No es la edad: estudiarlo',
      compensada: 'Empezó hace años y avanza muy despacio. No le impide hacer su vida. Ejemplos: tarda en recordar un nombre, rinde menos en las subidas, tiene menos sed.',
      descompensada: 'Empezó en días o semanas, o le quita independencia. Ejemplos: confusión, dejar de manejar su dinero o sus medicinas, disnea en reposo, fibrilación auricular, albuminuria.'
    },
    laboratorio: [
      { prueba: 'Creatinina', utilidad: 'Sola engaña: puede ser normal con una filtración baja, porque hay menos músculo. Calcular siempre la filtración.' },
      { prueba: 'Albuminuria', utilidad: 'Separa la pérdida esperada de la enfermedad renal. La edad por sí sola no la explica.' },
      { prueba: 'Sodio, potasio, glucosa y urea', utilidad: 'Con ellos se calcula la osmolaridad para buscar deshidratación. El sodio solo no basta.' },
      { prueba: 'Osmolalidad medida', utilidad: 'Es la prueba de referencia para la deshidratación por falta de agua: más de 300 mOsm/kg.' },
      { prueba: 'Leucocitos y PCR', utilidad: 'Una inflamación leve es común con la edad. Más de 14,000 leucocitos no lo es: buscar infección.' }
    ],
    no_invasivos: [
      { metodo: 'Osmolaridad en el mayor (calculadora disponible)', interpretacion: 'Tamiza deshidratación desde los 65 años con cuatro valores de rutina. Un resultado alto se confirma con la osmolalidad medida.', cutoff: 'más de 295 mOsm/L' },
      { metodo: 'Filtración y edad (calculadora disponible)', interpretacion: 'Compara la definición de KDIGO con la propuesta de umbrales por edad.', cutoff: '60 mL/min/1.73 m² en KDIGO' },
      { metodo: '¿Edad o enfermedad? (calculadora disponible)', interpretacion: 'Dice si un hallazgo es esperable y qué hacer con él.', cutoff: 'Inicio rápido o pérdida de función: estudiar' }
    ],
    imagen: [
      { modalidad: 'Ecocardiograma', hallazgos: 'Esperable: pared algo más gruesa, aurícula izquierda más grande y llenado temprano más lento, con fracción de expulsión normal en reposo. No esperable: fracción de expulsión baja.' },
      { modalidad: 'Riñón', hallazgos: 'Esperable: corteza más delgada, riñones más pequeños después de los 50 años y más quistes.' },
      { modalidad: 'Cerebro', hallazgos: 'La sustancia gris disminuye desde los 20 años, sobre todo en la corteza prefrontal. Una atrofia leve no diagnostica demencia.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Un mecanismo es un <strong>sello del envejecimiento</strong> si cumple tres condiciones: <strong>aparece con la edad</strong>, <strong>aumentarlo acelera el envejecimiento</strong> y <strong>corregirlo lo frena</strong>. Los 12 se ordenan en tres grupos: los <strong>primarios</strong> causan el daño, los <strong>antagonistas</strong> son respuestas útiles que se vuelven dañinas, y los <strong>integradores</strong> aparecen cuando el daño ya no se compensa.',
    escalas: [
      { nombre: 'Los 12 sellos del envejecimiento', componentes: '5 primarios, 3 antagonistas y 4 integradores', formula: 'Primarios: genoma inestable, telómeros cortos, cambios epigenéticos, proteínas mal plegadas, autofagia baja. Antagonistas: detección de nutrientes, mitocondrias, senescencia. Integradores: células madre agotadas, comunicación alterada, inflamación crónica, disbiosis.', interpretacion: 'Eran 9 en 2013. En 2023 se sumaron la autofagia, la inflamación crónica y la disbiosis.' },
      { nombre: '¿Edad o enfermedad? (calculadora disponible)', componentes: 'Hallazgo · velocidad · pérdida de función', formula: 'Lento y sin afectar la vida diaria: puede ser la edad. Rápido o con pérdida de función: es enfermedad hasta demostrar lo contrario.', interpretacion: 'Lo esperable tampoco se ignora: cambia dosis y precauciones.' },
      { nombre: 'Filtración y edad (calculadora disponible)', componentes: 'Edad · filtración · albuminuria · duración', formula: 'KDIGO: menos de 60 por 3 meses o más, a cualquier edad. Propuesta por edad: menos de 75 antes de los 40, menos de 60 entre 40 y 65, menos de 45 después de los 65.', interpretacion: 'KDIGO es la definición vigente. La propuesta ayuda a no alarmar a un mayor sano.' },
      { nombre: 'Osmolaridad en el mayor (calculadora disponible)', componentes: 'Sodio · potasio · glucosa · urea', formula: '1.86 × (Na + K) + 1.15 × glucosa + urea + 14, todo en mmol/L', interpretacion: 'Más de 295: sensibilidad de 85 % y especificidad de 59 %. Confirmar con la osmolalidad medida.' },
      { nombre: 'Plan de ejercicio (calculadora disponible)', componentes: 'Aeróbico · fuerza · equilibrio', formula: '150 minutos moderados o 75 intensos por semana, más fuerza 2 días o más.', interpretacion: 'El equilibrio va primero si hay caídas o inestabilidad.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Envejecer no es enfermar', color: '#4a6b5d',
      figura: 'reserva',
      definicion: 'Pérdida gradual de unidades funcionales y de la capacidad de volver al equilibrio ante una agresión. A esa capacidad se le llama <strong>reserva homeostática</strong>.',
      fisiopatologia: 'Cada órgano pierde sus unidades pequeñas, como las nefronas, los alvéolos o las neuronas. También se pierde la coordinación entre órganos. La función alcanza en reposo, pero no cuando el cuerpo exige más.',
      epidemiologia: 'Las diferencias entre personas aumentan con la edad. Dos pacientes de 80 años pueden tener reservas muy distintas.',
      factores_riesgo: ['Edad avanzada', 'Sedentarismo', 'Varias enfermedades crónicas', 'Muchos fármacos', 'Hospitalización'],
      clinica: 'Un problema pequeño causa un cuadro grande en otro órgano. Una infección urinaria se presenta como confusión. Un diurético nuevo, como una caída.',
      criterios_dx: 'No hay una prueba. Orientan a la edad: inicio lento, avance de años y vida diaria intacta. Orientan a enfermedad: inicio en días o semanas, pérdida de independencia o un solo órgano muy afectado.',
      laboratorio: 'Un valor normal en reposo no garantiza reserva. La creatinina normal es el mejor ejemplo.',
      dx_diferencial: 'Fragilidad: es un síndrome que se mide, no un sinónimo de vejez. Se explica en el tema de caídas, fragilidad y sarcopenia.',
      tx_medico: 'Reducir las agresiones evitables: deshidratación, reposo en cama, fármacos de más. Aumentar la reserva con ejercicio antes de necesitarla.',
      tx_farmacologico: 'Un cambio a la vez, a dosis baja, y revisar pronto. Ningún fármaco está aprobado para tratar el envejecimiento.',
      criterios_uci: 'Confusión, caída o pérdida de función de inicio agudo: buscar la causa el mismo día.',
      criterios_tips: 'Preguntar siempre: «¿Cómo estaba hace un mes?». Ese es su punto de partida, no la edad.',
      criterios_trasplante: 'Anotar en el expediente qué hace solo: caminar, bañarse, manejar dinero y medicinas. Sirve para comparar.',
      pronostico: 'La reserva predice mejor que los años cómo tolerará una cirugía o una infección. Con ejercicio, parte de ella se recupera.',
      algoritmo: ['Síntoma nuevo en un mayor', '¿Cómo estaba hace un mes?', '¿Inicio en días o semanas? Estudiar', '¿Perdió independencia? Estudiar', 'Lento y sin afectar su vida: puede ser la edad', 'Ajustar dosis y precauciones']
    },
    {
      nombre: 'Edad biológica y relojes', color: '#5a5a7c',
      definicion: 'Estimar qué tan envejecido está el cuerpo, y no cuántos años ha vivido. Se usan marcas químicas del ADN (relojes epigenéticos) o análisis de sangre.',
      fisiopatologia: 'La metilación del ADN cambia con la edad de forma bastante regular. No está demostrado que esos cambios causen el envejecimiento.',
      epidemiologia: 'La «edad fenotípica» combina la edad con 9 análisis de sangre. Cada año de más se asoció con 9 % más de mortalidad.',
      factores_riesgo: ['Tabaquismo', 'Sedentarismo', 'Enfermedad crónica', 'Inflamación persistente'],
      clinica: 'El paciente llega con una prueba comprada: «Tengo 60 años, pero mi edad biológica es de 68».',
      criterios_dx: 'Ningún reloj diagnostica una enfermedad. Sus autores aclaran que no sustituye a los marcadores clínicos conocidos.',
      laboratorio: 'La edad fenotípica usa albúmina, creatinina, glucosa, PCR, linfocitos, volumen corpuscular medio, amplitud eritrocitaria, fosfatasa alcalina y leucocitos. Un valor alterado se estudia por sí mismo.',
      tx_medico: 'Explicar que es un riesgo de grupo, no un destino. Volver a lo que sí cambia el pronóstico: presión, tabaco, glucosa, ejercicio y peso.',
      tx_farmacologico: 'No iniciar fármacos ni suplementos por el resultado de un reloj.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'La velocidad de la marcha, la fuerza y la función dicen más del paciente y no cuestan.',
      criterios_trasplante: 'No hay motivo para repetir la prueba como control.',
      pronostico: 'Los relojes son útiles en investigación: permiten probar tratamientos sin esperar décadas.',
      algoritmo: ['Trae una prueba de edad biológica', '¿Algún análisis alterado? Estudiarlo', 'Explicar el límite de la prueba', 'Medir función y riesgo cardiovascular', 'Plan de ejercicio y hábitos']
    },
    {
      nombre: 'Los que causan el daño', color: '#8c4a3a',
      figura: 'sellos',
      definicion: 'Cinco sellos <strong>primarios</strong>. Son dañinos desde el principio y se acumulan: genoma inestable, telómeros cortos, cambios epigenéticos, proteínas mal plegadas y autofagia baja.',
      fisiopatologia: '<strong>Genoma</strong>: se acumulan mutaciones y la reparación pierde eficacia. <strong>Telómeros</strong>: se acortan en cada división hasta que la célula se detiene. <strong>Epigenética</strong>: se encienden y apagan genes fuera de lugar. <strong>Proteínas</strong>: se pliegan mal y se agregan. <strong>Autofagia</strong>: la célula recicla menos sus desechos.',
      epidemiologia: 'Ocurre en todas las personas, a distinta velocidad.',
      factores_riesgo: ['Radiación y tóxicos', 'Tabaco', 'Variantes genéticas', 'Células que se dividen mucho'],
      clinica: 'Relación con la clínica: el daño del genoma favorece el cáncer, y los agregados de proteínas se ven en el Alzheimer y el Parkinson.',
      criterios_dx: 'No se miden en la consulta. La excepción es la sospecha de una enfermedad de telómeros o de una progeria.',
      laboratorio: 'Hematopoyesis clonal (mutaciones en <em>DNMT3A</em> o <em>TET2</em> sin cáncer): es un hallazgo de la edad ligado a inflamación y a enfermedad cardiovascular.',
      tx_medico: 'Reducir el daño evitable: tabaco, sol y radiación innecesaria.',
      tx_farmacologico: 'Nada aprobado para frenarlos en personas sanas. Casi todas las pruebas son en ratones.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Un telómero corto no es una medida de longevidad para el paciente. Solo importa si hay fibrosis pulmonar, aplasia medular o antecedentes familiares.',
      criterios_trasplante: 'No requieren seguimiento propio.',
      pronostico: 'Explican por qué el cáncer y la neurodegeneración aumentan con los años.',
      algoritmo: ['Daño al ADN y a las proteínas', 'Reparación y reciclaje menos eficaces', 'El daño se acumula', 'La célula se detiene, muere o se vuelve maligna']
    },
    {
      nombre: 'Las respuestas que se vuelven dañinas', color: '#8a6a2e',
      figura: 'senescencia',
      definicion: 'Tres sellos <strong>antagonistas</strong>. En poca cantidad protegen y en exceso dañan: detección de nutrientes alterada, mitocondrias que fallan y senescencia celular.',
      fisiopatologia: '<strong>Senescencia</strong>: una célula dañada deja de dividirse. Eso evita un cáncer y ayuda a cicatrizar. Si las defensas no la retiran, se queda y libera sustancias inflamatorias, como la IL-6. <strong>Nutrientes</strong>: la vía de la insulina, el IGF-1 y mTOR favorece crecer en la juventud y acelera el envejecimiento después. <strong>Mitocondrias</strong>: producen menos energía y más señales de inflamación.',
      epidemiologia: 'Las células senescentes son de 2 a 20 veces más frecuentes después de los 65 años que antes de los 35, según el tejido.',
      factores_riesgo: ['Exceso de calorías', 'Sedentarismo', 'Quimioterapia y radiación', 'Inflamación crónica'],
      clinica: 'Contribuyen a la fibrosis, la resistencia a la insulina y la pérdida de músculo.',
      criterios_dx: 'No hay prueba clínica. En investigación se miden p16 y p21, y una enzima (beta galactosidasa).',
      laboratorio: 'No hay un análisis útil en la consulta. Medir IGF-1 u hormona de crecimiento «por la edad» no tiene indicación: el IGF-1 baja de forma normal desde la segunda década.',
      tx_medico: 'El ejercicio actúa sobre varias de estas vías. Restringir 14 % de las calorías durante 2 años mejoró marcadores inmunes en adultos, pero no se ha probado que alargue la vida.',
      tx_farmacologico: '<strong>Senolíticos</strong> (dasatinib con quercetina, fisetina): estudios pequeños de fase temprana. <strong>Inhibidores de mTOR</strong>: mejoraron la respuesta a la vacuna de influenza en mayores. <strong>Metformina</strong>: sin prueba de que alargue la vida sana. Ninguno se indica contra el envejecimiento.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'En una persona mayor y delgada, restringir calorías puede quitarle músculo. No es un consejo general.',
      criterios_trasplante: 'Si toma suplementos «antienvejecimiento», anotarlos y revisar interacciones.',
      pronostico: 'Es el campo con más ensayos en marcha.',
      algoritmo: ['Daño celular', 'La célula se detiene: protege', 'Las defensas la retiran', 'Si no la retiran: inflamación', 'Daña a las células vecinas']
    },
    {
      nombre: 'Cuando el daño ya no se compensa', color: '#3d5a73',
      definicion: 'Cuatro sellos <strong>integradores</strong>: células madre agotadas, comunicación alterada entre células, inflamación crónica y disbiosis. Son los que más se ven en la clínica.',
      fisiopatologia: 'Los tejidos se reparan menos. Circulan más señales inflamatorias sin infección, lo que en inglés llaman <em>inflammaging</em>. La microbiota pierde diversidad y la barrera intestinal se vuelve más permeable.',
      epidemiologia: 'La IL-6 y la PCR suben con la edad. Una IL-6 alta se asocia con mayor mortalidad por cualquier causa.',
      factores_riesgo: ['Obesidad', 'Sedentarismo', 'Mal sueño', 'Infección por citomegalovirus', 'Hematopoyesis clonal'],
      clinica: 'Cicatrización lenta, recuperación lenta tras una enfermedad, anorexia y pérdida de músculo.',
      criterios_dx: 'Es un mecanismo, no un diagnóstico, y no tiene criterios clínicos. Una PCR claramente alta, la fiebre, la anemia o la pérdida de peso no se atribuyen a la edad.',
      laboratorio: 'No pedir IL-6 ni estudios de microbiota de rutina: no cambian la conducta.',
      dx_diferencial: 'Infección oculta, cáncer, polimialgia reumática y arteritis de células gigantes.',
      tx_medico: 'Ejercicio, dormir bien, peso adecuado y salud bucal.',
      tx_farmacologico: 'Canakinumab redujo los infartos repetidos en pacientes con PCR alta, pero no se usa contra el envejecimiento. <strong>Aspirina en mayores sanos</strong>: no prolongó la vida sin discapacidad y aumentó las hemorragias mayores (3.8 % contra 2.8 %).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Los probióticos no han demostrado frenar el envejecimiento en personas.',
      criterios_trasplante: 'Si la PCR sale alta sin causa, repetirla y completar el estudio.',
      pronostico: 'La inflamación persistente une a la aterosclerosis, la sarcopenia y la fragilidad.',
      algoritmo: ['Daño acumulado', 'Menos reparación', 'Inflamación persistente', 'Pérdida de músculo y de función', 'Fragilidad']
    },
    {
      nombre: 'Envejecimiento prematuro', color: '#7a3b5c',
      definicion: 'Enfermedades genéticas que aceleran un solo mecanismo. Muestran que ese mecanismo importa en el envejecimiento normal.',
      fisiopatologia: '<strong>Progeria de Hutchinson-Gilford</strong>: mutación en <em>LMNA</em> que produce progerina y deforma el núcleo. <strong>Enfermedades de telómeros</strong>: falta de telomerasa, con telómeros muy cortos en médula, pulmón y piel.',
      epidemiologia: 'Las progerias son muy raras. Las enfermedades de telómeros pueden aparecer en el adulto como fibrosis pulmonar o aplasia medular.',
      factores_riesgo: ['Familiar con fibrosis pulmonar', 'Familiar con aplasia medular', 'Canas muy tempranas en la familia'],
      clinica: 'En el adulto, sospechar telómeros cortos ante fibrosis pulmonar o citopenias sin causa, sobre todo si hay familiares afectados. La disqueratosis congénita afecta médula y piel.',
      criterios_dx: 'La combinación de fibrosis pulmonar, aplasia medular o disqueratosis congénita, en el paciente o su familia, orienta a una falta de telomerasa. Se confirma en un centro especializado.',
      laboratorio: 'La aplasia medular se busca con una biometría y un frotis. El estudio de telómeros y genes se pide en el centro de referencia.',
      imagen: 'Tomografía de tórax de alta resolución si hay disnea o estertores.',
      dx_diferencial: 'Fibrosis pulmonar idiopática, síndrome mielodisplásico, aplasia por fármacos.',
      tx_medico: 'Referir a genética, hematología y neumología. Ofrecer consejo a la familia.',
      tx_farmacologico: 'En la progeria hay un tratamiento aprobado que inhibe la farnesiltransferasa. Para los telómeros cortos no hay uno establecido en las fuentes de este tema.',
      criterios_uci: 'Pancitopenia con fiebre o sangrado.',
      criterios_tips: 'Medir telómeros en una persona sana «para saber cómo envejece» no sirve.',
      criterios_trasplante: 'Seguimiento por el especialista, con vigilancia de médula y pulmón.',
      pronostico: 'Depende del órgano afectado.',
      algoritmo: ['Fibrosis pulmonar o citopenias sin causa', '¿Familiares afectados?', 'Biometría, frotis y tomografía', 'Referir', 'Estudio de telómeros y genes']
    },
    {
      nombre: 'Corazón y arterias', color: '#8c2e3a',
      definicion: 'Arterias más rígidas y un ventrículo que se relaja más lento. La fuerza en reposo se conserva; la reserva para el esfuerzo disminuye.',
      fisiopatologia: 'La elastina se rompe y aumenta el colágeno: sube la presión sistólica y se ensancha la presión de pulso. El ventrículo tarda en llenarse y depende más de la aurícula. Responde menos a la adrenalina, así que la frecuencia máxima baja.',
      epidemiologia: 'El consumo máximo de oxígeno baja cerca de 10 % por década: 50 % entre los 20 y los 80 años. A los 75 años queda menos de 10 % de las células del marcapasos.',
      factores_riesgo: ['Hipertensión', 'Sedentarismo', 'Diabetes', 'Tabaco'],
      clinica: '<strong>Esperable</strong>: rendir menos en el esfuerzo máximo, extrasístoles aisladas. <strong>No esperable</strong>: disnea en reposo, edema, síncope, dolor. En el mayor, la insuficiencia cardiaca puede mostrarse como cansancio o confusión.',
      criterios_dx: 'Electrocardiograma esperable: PR un poco más largo (de 159 a 172 ms en promedio) y eje a la izquierda. <strong>No es edad</strong>: fibrilación auricular ni bloqueo de rama izquierda. Los dos anuncian más riesgo y se estudian.',
      laboratorio: 'Si hay síntomas, péptido natriurético, biometría, TSH y función renal: anemia, infección y tiroides descompensan a un corazón con poca reserva.',
      imagen: 'Ecocardiograma: relación E/A más baja, con fracción de expulsión normal. Una fracción de expulsión baja es enfermedad.',
      dx_diferencial: 'Insuficiencia cardiaca con fracción de expulsión conservada, estenosis aórtica, amiloidosis.',
      tx_medico: 'Ejercicio aeróbico: mejora el consumo de oxígeno también en el mayor.',
      tx_farmacologico: 'La hipertensión sistólica aislada es frecuente, y se trata. Con arterias rígidas, un poco de diurético baja mucho la presión: empezar bajo y medir de pie. Los betabloqueadores hacen menos efecto sobre la frecuencia.',
      criterios_uci: 'Síncope, disnea en reposo o frecuencia menor de 40.',
      criterios_tips: 'Si pierde la contracción de la aurícula, como en la fibrilación auricular, el ventrículo rígido se llena mal. Por eso la tolera peor que un joven.',
      criterios_trasplante: 'Tomar el pulso en cada consulta. Medir la presión sentado y de pie.',
      pronostico: 'La insuficiencia cardiaca se duplica por década de vida y llega a cerca de 10 % después de los 80 años.',
      algoritmo: ['Rinde menos', '¿Disnea en reposo, edema o síncope? Estudiar', 'Pulso y electrocardiograma', '¿Fibrilación o bloqueo izquierdo? Estudiar', 'Normal: ejercicio gradual']
    },
    {
      nombre: 'Pulmón', color: '#2e6b6b',
      definicion: 'Tórax más rígido, pulmón menos elástico y músculos respiratorios más débiles. El intercambio de gases alcanza en reposo, con menos margen.',
      fisiopatologia: 'Los espacios aéreos se agrandan sin destruirse, lo que se llamaba «enfisema senil». Las vías pequeñas se cierran antes y queda más aire atrapado. Aumentan el volumen residual y la capacidad residual funcional; la capacidad total no cambia.',
      epidemiologia: 'El VEF1 baja de 25 a 30 mL por año desde los 35 a 40 años, y hasta 60 mL por año después de los 70.',
      factores_riesgo: ['Tabaco: acelera la caída', 'Sedentarismo', 'Desnutrición', 'Cifosis'],
      clinica: '<strong>Esperable</strong>: menor capacidad en el esfuerzo máximo. <strong>No esperable</strong>: disnea en reposo o al vestirse, tos crónica, sibilancias.',
      criterios_dx: 'La espirometría se interpreta con valores de referencia para su edad, sexo y talla. Una obstrucción por debajo de lo esperado para su edad es enfermedad.',
      laboratorio: 'Gasometría si la saturación es baja o hay somnolencia. La respuesta a la falta de oxígeno cae cerca de 50 %, y al exceso de CO2, cerca de 40 %: puede estar grave sin verse agitado.',
      dx_diferencial: 'EPOC, asma de inicio tardío, insuficiencia cardiaca, fibrosis pulmonar, anemia.',
      tx_medico: 'Dejar de fumar, vacunas, ejercicio. Tras una cirugía o una neumonía, sentarlo y movilizarlo pronto.',
      tx_farmacologico: 'Precaución con opioides y benzodiacepinas: la respuesta a la falta de oxígeno ya es menor, y las benzodiacepinas sedan más.',
      criterios_uci: 'Saturación baja aunque «se vea tranquilo», somnolencia o frecuencia respiratoria alta.',
      criterios_tips: '<strong>Percibe menos la falta de aire.</strong> Por eso llega tarde con una crisis de asma o una neumonía. Medir la saturación, no solo preguntar.',
      criterios_trasplante: 'Repetir la espirometría si hay síntomas nuevos o tabaquismo, no por la edad.',
      pronostico: 'Sin enfermedad, la función alcanza toda la vida. El problema aparece cuando se suma una neumonía o una cirugía.',
      algoritmo: ['Se cansa más', '¿En reposo o al vestirse? Estudiar', 'Saturación y exploración', 'Espirometría con valores para su edad', 'Normal: ejercicio']
    },
    {
      nombre: 'Riñón', color: '#6b4a7c',
      figura: 'tfg-edad',
      definicion: 'Pérdida lenta de nefronas y de filtración, sin albuminuria. No es lo mismo que una enfermedad renal que avanza.',
      fisiopatologia: 'Los glomérulos se cierran por completo y las arterias pequeñas se engruesan (nefroesclerosis). Las nefronas que quedan apenas compensan, a diferencia de lo que pasa en la diabetes o la obesidad, donde trabajan de más.',
      epidemiologia: 'En donadores sanos, la filtración baja 6.3 mL/min/1.73 m² por década. En un estudio, la mitad de los mayores de 70 años tenía menos de 60.',
      factores_riesgo: ['Hipertensión', 'Diabetes', 'Obesidad', 'AINE', 'Lesión renal aguda previa'],
      clinica: 'No da síntomas. Se descubre por un análisis o cuando un fármaco se acumula.',
      criterios_dx: '<strong>KDIGO</strong>: menos de 60 mL/min/1.73 m², o albuminuria, durante 3 meses o más, a cualquier edad. <strong>Propuesta por edad</strong>: en mayores de 65 años sin albuminuria ni otro daño, usar menos de 45. Es la opinión de un grupo de expertos y no cambia la definición vigente.',
      laboratorio: 'Creatinina con filtración calculada, albuminuria y examen de orina. La creatinina puede ser normal porque hay menos músculo.',
      imagen: 'Ultrasonido si hay albuminuria, hematuria, caída rápida o sospecha de obstrucción. Unos quistes simples son esperables.',
      dx_diferencial: 'Obstrucción por próstata, nefropatía diabética, mieloma, enfermedad renovascular, AINE.',
      tx_medico: 'Explicarlo sin alarmar: entre 45 y 59, sin albuminuria, menos de 1 % llega a diálisis en 5 años. Evitar deshidratación.',
      tx_farmacologico: 'Ajustar los fármacos que elimina el riñón: digoxina, litio, aminoglucósidos y otros. Precaución con AINE y medios de contraste. El ajuste se hace con la filtración real, aunque la baja sea «por la edad».',
      criterios_uci: 'Caída de la filtración en días o semanas, potasio alto o no orinar.',
      criterios_tips: 'La filtración esperable para la edad <strong>no protege</strong>: hay menos reserva y más lesión renal aguda.',
      criterios_trasplante: 'Creatinina, filtración y albuminuria una vez al año, y tras cada enfermedad aguda o fármaco nuevo de riesgo.',
      pronostico: 'Después de los 65 años, la mortalidad empieza a subir con claridad por debajo de 45. Antes de los 55, por debajo de 75.',
      algoritmo: ['Filtración menor de 60', '¿Aguda? Buscar causa hoy', 'Repetir a los 3 meses', 'Albuminuria y orina', 'Con albuminuria: enfermedad renal', 'Sin ella y de 45 a 59: vigilar y ajustar fármacos', 'Menor de 45: estudiar']
    },
    {
      nombre: 'Sed, agua y deshidratación', color: '#2e5c7a',
      definicion: 'Falta de agua por beber poco. En el mayor es fácil de causar y difícil de ver.',
      fisiopatologia: 'La sed es menor aunque suba la osmolalidad. El riñón concentra menos la orina y tarda más en ahorrar sodio. Además hay menos agua corporal total.',
      epidemiologia: 'En los estudios que evaluaron la fórmula, 19 % de los mayores estaba deshidratado, y solo 4 % tenía el sodio alto.',
      factores_riesgo: ['Demencia', 'Dependencia para beber', 'Miedo a la incontinencia', 'Diuréticos', 'Fiebre, vómito o diarrea', 'Calor'],
      clinica: 'Confusión, cansancio, mareo, caída o estreñimiento. Muchas veces no dice que tiene sed.',
      criterios_dx: 'Osmolalidad medida: <strong>295 a 300 mOsm/kg, inminente; más de 300, deshidratación</strong>. Si no se puede medir, calcular la osmolaridad: más de 295 mOsm/L es sospechosa.',
      laboratorio: 'Sodio, potasio, glucosa, urea y creatinina. <strong>No confiar</strong> en el pliegue de la piel, el color de la orina ni la relación urea/creatinina: fallan a esta edad. Un sodio normal no la descarta.',
      dx_diferencial: 'Pérdida de volumen por hemorragia, diarrea o diuréticos: se pierde agua con sal, y la osmolalidad puede ser normal. Hiperglucemia.',
      tx_medico: 'Ofrecer bebidas que le gusten, varias veces al día, sin esperar a que las pida. Ayudarle a beber. Revisar por qué evita el agua.',
      tx_farmacologico: 'Revisar los diuréticos: el riñón mayor concentra menos la orina y tarda más en ahorrar sodio, así que lo deshidratan antes. Revisar también los laxantes. Si no puede beber o está grave, líquidos por vía intravenosa o subcutánea, según el sodio y el corazón.',
      criterios_uci: 'Confusión, hipotensión, no puede beber, o sodio de 150 o más.',
      criterios_tips: 'La fórmula detecta 85 de cada 100 deshidratados, pero también marca a 41 de cada 100 que no lo están. Un resultado alto pide confirmar, no tratar a ciegas.',
      criterios_trasplante: 'Repetir electrolitos en 24 a 72 horas según la gravedad. En casa, un plan de bebidas por horario.',
      pronostico: 'Es una causa evitable de confusión, caídas y hospitalización.',
      algoritmo: ['Confusión, caída o poca ingesta', 'Sodio, potasio, glucosa y urea', 'Calcular la osmolaridad', '295 o menos: poco probable', 'Más de 295: medir la osmolalidad', 'Más de 300: tratar y buscar la causa']
    },
    {
      nombre: 'Memoria y cerebro', color: '#5a4e7c',
      figura: 'memoria-normal',
      definicion: 'Cambios leves y lentos que <strong>no quitan independencia</strong>. Si la quitan, no es envejecimiento normal.',
      fisiopatologia: 'El cerebro procesa más lento. Cuesta más atender dos cosas a la vez y recuperar un recuerdo sin pista. Lo que ya se aprendió se conserva. La corteza prefrontal es la que más volumen pierde.',
      epidemiologia: 'La mayoría de los mayores de 65 años nunca tendrá demencia. De 20 a 30 % de los adultos sin síntomas tiene amiloide en el cerebro.',
      factores_riesgo: ['Fármacos sedantes', 'Depresión', 'Sordera o mala vista sin corregir', 'Poca actividad física o mental', 'Poca escolaridad'],
      clinica: '<strong>Se conserva</strong>: vocabulario, reconocer, hábitos aprendidos. <strong>Baja</strong>: velocidad, atención dividida, recordar nombres, fluidez.',
      criterios_dx: 'Preguntar por las actividades complejas: dinero, medicinas, transporte, cocinar. Si falla en ellas sin otra explicación, estudiar demencia. Recordar con una pista es buena señal.',
      laboratorio: 'Ninguno si solo hay cambios normales. No pedir biomarcadores de Alzheimer a quien no tiene deterioro: muchos sanos tienen amiloide. Si hay deterioro: biometría, TSH, B12, electrolitos, función renal y hepática.',
      dx_diferencial: 'Deterioro cognitivo leve, demencia, delirium, depresión, sedantes y anticolinérgicos, pérdida auditiva.',
      tx_medico: 'Ejercicio, vida social, actividades que exijan aprender. El entrenamiento cognitivo de 10 sesiones frenó la pérdida de función a los 5 años. Usar listas y calendarios.',
      tx_farmacologico: 'No se indica ningún fármaco para los cambios normales. Si hay fallas nuevas, buscar primero un fármaco que las cause: benzodiacepinas, anticolinérgicos y otros sedantes.',
      criterios_uci: 'Confusión que empezó en horas o días: es delirium y es urgente.',
      criterios_tips: 'Preguntar por la conducción. Los cambios normales bastan para volverla menos segura en algunas personas.',
      criterios_trasplante: 'Si hay queja sin deterioro, repetir la valoración en 6 a 12 meses, o antes si la familia nota cambios.',
      pronostico: 'Los cambios normales son pequeños y no progresan a dependencia por sí solos.',
      algoritmo: ['Queja de memoria', '¿Horas o días? Delirium', '¿Maneja dinero y medicinas?', 'No: estudiar demencia', 'Sí: revisar fármacos, ánimo y oído', 'Tranquilizar y repetir']
    },
    {
      nombre: 'Defensas e infección sin fiebre', color: '#a8562a',
      definicion: 'Las defensas responden más lento a gérmenes nuevos. La infección puede presentarse sin fiebre y con síntomas en otro órgano.',
      fisiopatologia: 'El timo se reduce y quedan menos linfocitos T vírgenes, los que reconocen gérmenes nuevos. Años de citomegalovirus ocupan parte del sistema con células de memoria.',
      epidemiologia: 'En residencias, más de la mitad de los residentes con una infección grave no tiene la fiebre típica.',
      factores_riesgo: ['Vivir en una residencia', 'Desnutrición', 'Diabetes', 'Sondas', 'Vacunas incompletas'],
      clinica: 'Confusión, caída, dejar de comer o debilidad súbita. Puede no haber tos ni disuria.',
      criterios_dx: '<strong>Fiebre en residencias</strong>: una toma oral mayor de 37.8 °C; tomas repetidas mayores de 37.2 °C por vía oral o de 37.5 °C por vía rectal; o más de 1.1 °C sobre su temperatura habitual. Fuera de ellas sirven de orientación.',
      laboratorio: 'Biometría: más de 14,000 leucocitos, o más de 6 % de bandas, apoya la infección. Un valor normal no la descarta. No pedir perfiles de linfocitos ni citomegalovirus para medir «la edad inmune»: no hay ninguno útil en la clínica.',
      dx_diferencial: 'Deshidratación, fármacos, infarto, retención urinaria, estreñimiento.',
      tx_medico: 'Vacunas al día: influenza, neumococo, herpes zóster y las demás de su edad. La respuesta es menor, pero protege.',
      tx_farmacologico: 'Tratar la infección demostrada, con dosis según la función renal. <strong>No tratar una bacteriuria sin síntomas</strong>: la confusión sola, sin síntomas urinarios, la mayoría de las veces no se debe a la orina.',
      criterios_uci: 'Hipotensión, frecuencia respiratoria alta, saturación baja o confusión aguda, aunque no haya fiebre.',
      criterios_tips: 'Anotar su temperatura habitual cuando está sano. Es la mejor referencia para saber si 37.4 °C es fiebre.',
      criterios_trasplante: 'Revisar a las 24 a 48 horas si se dejó en casa sin foco claro.',
      pronostico: 'La fiebre ausente retrasa el diagnóstico, y eso empeora el resultado.',
      algoritmo: ['Confusión, caída o no come', 'Temperatura: comparar con la habitual', 'Signos vitales y saturación', 'Buscar foco: pulmón, orina, piel, abdomen', '¿Solo bacteriuria? Buscar otra causa', 'Tratar el foco']
    },
    {
      nombre: 'Composición del cuerpo y fármacos', color: '#7a5c2e',
      definicion: 'Menos agua y músculo, más grasa, y menos eliminación por hígado y riñón. La misma dosis llega a más, dura más y hace más efecto.',
      fisiopatologia: '<strong>Fármacos que se disuelven en agua</strong> (digoxina, gentamicina, alcohol): se reparten en menos espacio y su nivel sube. <strong>En grasa</strong> (diazepam): se acumulan y duran más. El hígado recibe menos sangre y depura menos. El riñón filtra menos.',
      epidemiologia: 'Los cambios son de todos, pero su tamaño varía mucho entre personas.',
      factores_riesgo: ['Bajo peso', 'Filtración baja', 'Varios fármacos', 'Desnutrición'],
      clinica: 'Sedación, caídas, sangrado o confusión con una dosis «normal» de adulto.',
      criterios_dx: 'Se anticipa, no se diagnostica: con el mismo nivel en sangre, el diazepam seda más y la warfarina anticoagula más que en un joven. Un síntoma nuevo tras iniciar o subir un fármaco se atribuye primero al fármaco.',
      laboratorio: 'Filtración calculada antes de recetar. Niveles de digoxina y litio, e INR con warfarina.',
      dx_diferencial: 'Una enfermedad nueva. Evitar la cascada: tratar con otro fármaco el efecto adverso del primero.',
      tx_medico: 'Revisar la lista completa en cada visita. El método para retirar fármacos está en el tema de polifarmacia.',
      tx_farmacologico: '<strong>Más efecto</strong>: benzodiacepinas, opioides (analgesia), warfarina, verapamilo. <strong>Menos efecto</strong>: betabloqueadores, salbutamol y furosemida. <strong>Digoxina</strong>: bajar la carga cerca de 20 % y ajustar el mantenimiento al riñón. Las dosis bajas al inicio no excusan quedarse cortos después.',
      criterios_uci: 'Somnolencia, bradicardia o sangrado tras un fármaco nuevo.',
      criterios_tips: 'El estado estable de la digoxina tarda cerca de 12 días en el mayor, y 7 en el joven. Un nivel temprano engaña.',
      criterios_trasplante: 'Revisar una o dos semanas después de cada cambio.',
      pronostico: 'La mayoría de estos efectos se puede prevenir.',
      algoritmo: ['¿Lo necesita?', 'Peso y filtración', 'Dosis inicial baja', 'Un cambio a la vez', 'Revisar en 1 a 2 semanas', 'Subir si falta efecto']
    },
    {
      nombre: 'Envejecer mejor: lo que funciona', color: '#3f6b52',
      definicion: 'Medidas que alargan los años con independencia. La que tiene más pruebas es el ejercicio.',
      fisiopatologia: 'El ejercicio mejora fuerza, consumo de oxígeno, equilibrio, glucosa y ánimo. También actúa sobre varios de los sellos, como la inflamación y las mitocondrias.',
      epidemiologia: 'La OMS pide en mayores de 65 años 150 minutos moderados o 75 intensos por semana, más fuerza 2 días o más.',
      factores_riesgo: ['Barreras: miedo a caer', 'Dolor', 'No tener con quién', 'Creer que «a mi edad ya no»'],
      clinica: 'Preguntar cuántos minutos camina por semana, si hace fuerza, y si puede levantarse de una silla sin usar los brazos.',
      criterios_dx: 'Caminar y aumentar poco a poco no exige consulta previa en una persona sana. Con enfermedad cardiovascular, renal o metabólica, o síntomas de ellas, valorar antes. Contraindican por ahora: isquemia inestable, arritmia sin control y sepsis.',
      laboratorio: 'Ninguno de rutina en la persona sana que empieza poco a poco. Con diabetes o enfermedad cardiaca o renal, los estudios que pida su enfermedad.',
      tx_medico: '<strong>Fuerza</strong>: 2 o 3 días, de 1 a 3 series de 8 a 12 repeticiones, desde 50 % de su máximo hasta 70 a 80 %. <strong>Aeróbico</strong>: de 3 a 7 días, de 20 a 60 minutos; puede empezar con 5 a 10. <strong>Equilibrio</strong>: de 1 a 7 días, y primero si es inestable.',
      tx_farmacologico: 'Ningún fármaco sustituye al ejercicio ni revierte la fragilidad. No indicar aspirina, metformina, hormona de crecimiento ni senolíticos «contra la edad».',
      criterios_uci: 'Detener y valorar: dolor de pecho, síncope o disnea desproporcionada.',
      criterios_tips: 'La persona frágil no necesita esperar a «estar más fuerte» para hacer fuerza. Es quien más gana. En el hospital, a diario si está estable.',
      criterios_trasplante: 'Subir la carga cada 2 a 4 semanas. Tras una pausa por enfermedad, retomar pronto: se recupera.',
      pronostico: 'Nunca es tarde: también mejora la persona frágil. A mejor condición física, menor mortalidad, incluso después de los 80 años.',
      algoritmo: ['¿Qué hace hoy?', '¿Enfermedad cardiaca, renal o diabetes? Valorar antes', '¿Cae o es inestable? Equilibrio primero', 'Fuerza 2 o 3 días', 'Caminar y sumar minutos', 'Subir cada 2 a 4 semanas']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Hospitalizar a un mayor le quita reserva en pocos días. Estos puntos evitan perder lo que después cuesta meses recuperar.',
    parametros: [
      'Cómo estaba hace un mes: caminar, bañarse, dinero y medicinas',
      'Temperatura comparada con la habitual, no con 38 °C',
      'Saturación y frecuencia respiratoria, aunque diga que respira bien',
      'Bebidas por horario, y electrolitos',
      'Filtración calculada antes de cada fármaco nuevo',
      'Presión sentado y de pie',
      'Levantarlo a diario si está estable: el reposo cuesta músculo'
    ],
    criterios_uci_general: 'Confusión aguda, hipotensión, saturación baja o caída rápida de la función renal. No esperar a que haya fiebre o dolor.',
    criterios_tips_general: 'Referir a geriatría: pérdida de función sin causa clara, varias enfermedades que se estorban, o duda entre la edad y una enfermedad.',
    criterios_trasplante_general: 'En la consulta anual: función, marcha, memoria, ánimo, vista y oído, fármacos, filtración con albuminuria y vacunas.',
    prevencion: '<strong>Fuerza y caminata</strong>: toda la vida, también en la persona frágil. <strong>Tabaco</strong>: dejarlo ayuda a cualquier edad. <strong>Presión y glucosa</strong>: tratarlas. <strong>Vacunas</strong>: completas. <strong>Agua</strong>: por horario, no por sed. <strong>Mente</strong>: aprender y convivir. <strong>Sentidos</strong>: corregir vista y oído. <strong>Productos «antiedad»</strong>: ninguno ha demostrado alargar la vida sana.'
  }
};

export const compCites = {
  'Envejecer no es enfermar': { definicion: [11], fisiopatologia: [11], epidemiologia: [11], criterios_dx: [7, 11], laboratorio: [11], tx_medico: [8], tx_farmacologico: [1, 11], pronostico: [8] },
  'Edad biológica y relojes': { definicion: [1, 10], fisiopatologia: [1], epidemiologia: [10], criterios_dx: [10], laboratorio: [10], tx_farmacologico: [1, 10], pronostico: [1] },
  'Los que causan el daño': { definicion: [1], fisiopatologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], criterios_tips: [1], pronostico: [1] },
  'Las respuestas que se vuelven dañinas': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1, 8], tx_farmacologico: [1], algoritmo: [1] },
  'Cuando el daño ya no se compensa': { definicion: [1], fisiopatologia: [1], epidemiologia: [1, 9], factores_riesgo: [1, 9], criterios_dx: [1], laboratorio: [9], tx_farmacologico: [1, 14], pronostico: [1] },
  'Envejecimiento prematuro': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1] },
  'Corazón y arterias': { definicion: [2], fisiopatologia: [2, 11], epidemiologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], tx_medico: [2, 8], tx_farmacologico: [2, 11], criterios_tips: [2, 11], pronostico: [2] },
  'Pulmón': { definicion: [5], fisiopatologia: [5], epidemiologia: [5], criterios_dx: [5], laboratorio: [5], tx_farmacologico: [5, 11], criterios_tips: [5], pronostico: [5] },
  'Riñón': { definicion: [3, 4], fisiopatologia: [3, 4], epidemiologia: [3], criterios_dx: [4], laboratorio: [3, 4, 11], imagen: [3], tx_medico: [4], tx_farmacologico: [3, 11], criterios_tips: [3], pronostico: [4] },
  'Sed, agua y deshidratación': { fisiopatologia: [11], epidemiologia: [6], criterios_dx: [6], laboratorio: [6], tx_farmacologico: [11], criterios_tips: [6], algoritmo: [6] },
  'Memoria y cerebro': { definicion: [7], fisiopatologia: [7], epidemiologia: [7], clinica: [7], criterios_dx: [7], laboratorio: [7], tx_medico: [7, 8], tx_farmacologico: [7], criterios_tips: [7], pronostico: [7] },
  'Defensas e infección sin fiebre': { fisiopatologia: [1, 9], epidemiologia: [12], criterios_dx: [13], laboratorio: [9, 13], tx_farmacologico: [13] },
  'Composición del cuerpo y fármacos': { definicion: [11], fisiopatologia: [11], criterios_dx: [11], laboratorio: [11], tx_farmacologico: [11], criterios_tips: [11] },
  'Envejecer mejor: lo que funciona': { definicion: [8], fisiopatologia: [1, 8], epidemiologia: [8], criterios_dx: [8], laboratorio: [8], tx_medico: [8], tx_farmacologico: [1, 8, 14], criterios_tips: [8], criterios_trasplante: [8], pronostico: [8] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Olvida un nombre y lo recuerda con una pista', p: 'Envejecimiento normal', desc: 'Conserva lo aprendido. Lo que falla es la búsqueda.' },
  { s: 'Pagó dos veces la luz y dejó de tomar sus medicinas', p: 'Posible demencia', desc: 'Perder función no es la edad. Estudiarlo.' },
  { s: 'Creatinina de 1.0 en una mujer de 85 años y 45 kg', p: 'Filtración baja escondida', desc: 'Poco músculo, poca creatinina. Calcular la filtración.' },
  { s: 'Pulso irregular en una revisión de rutina', p: 'Fibrilación auricular', desc: 'No es la edad. Electrocardiograma.' },
  { s: '37.6 °C en quien suele tener 36.2 °C, y está confuso', p: 'Fiebre para él', desc: 'Subió más de 1.1 °C: buscar infección.' },
  { s: 'Satura 86 % y dice que respira bien', p: 'Percibe menos la falta de aire', desc: 'Medir la saturación siempre.' },
  { s: 'No pide agua y el sodio es normal', p: 'Puede estar deshidratado', desc: 'Calcular la osmolaridad.' }
];

export const escalaRefs = {
  'Los 12 sellos del envejecimiento': [1],
  '¿Edad o enfermedad? (calculadora disponible)': [2, 3, 5, 7],
  'Filtración y edad (calculadora disponible)': [4],
  'Osmolaridad en el mayor (calculadora disponible)': [6],
  'Plan de ejercicio (calculadora disponible)': [8]
};
export const escalaCalc = {
  '¿Edad o enfermedad? (calculadora disponible)': 'edadEnfermedad',
  'Filtración y edad (calculadora disponible)': 'tfgEdad',
  'Osmolaridad en el mayor (calculadora disponible)': 'osmMayor',
  'Plan de ejercicio (calculadora disponible)': 'ejercicioMayor'
};

export const compGroups = [
  { title: 'Qué es envejecer', items: ['Envejecer no es enfermar', 'Edad biológica y relojes'] },
  { title: 'Los mecanismos', items: ['Los que causan el daño', 'Las respuestas que se vuelven dañinas', 'Cuando el daño ya no se compensa', 'Envejecimiento prematuro'] },
  { title: 'Lo esperable en cada órgano', items: ['Corazón y arterias', 'Pulmón', 'Riñón', 'Sed, agua y deshidratación', 'Memoria y cerebro', 'Defensas e infección sin fiebre', 'Composición del cuerpo y fármacos'] },
  { title: 'Qué hacer', items: ['Envejecer mejor: lo que funciona'] }
];

export const complicacionesIntro = 'Catorce fichas en cuatro grupos. Primero, la idea central: la reserva. Después, los 12 mecanismos en lenguaje sencillo. Luego, qué es esperable en cada órgano y qué no. Al final, lo que ayuda a envejecer mejor y lo que no lo ha demostrado.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Dos preguntas separan la edad de la enfermedad: ¿qué tan rápido empezó? y ¿qué dejó de hacer? Los análisis se leen con la edad en mente, porque un valor «normal» puede engañar.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: '¿Edad o enfermedad?' },
  { id: 'clasificacion', label: 'Los sellos y las herramientas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Cambio en un mayor', color: '#4a6b5d', target: 'definicion' },
  branches: [
    { title: '¿Cómo empezó?', sub: 'Compararlo con hace un mes', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Días o semanas', sub: 'Enfermedad: estudiar', color: '#8c2e3a', target: 'diagnostico' },
      { title: 'Años', sub: 'Puede ser la edad', color: '#3f6b52', target: 'diagnostico' }
    ] },
    { title: '¿Qué dejó de hacer?', sub: 'Dinero, medicinas, caminar', color: '#5a4e7c', target: 'diagnostico', leaves: [
      { title: 'Perdió función', sub: 'Estudiar', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Vida intacta', sub: 'Vigilar', color: '#3f6b52', target: 'seguimiento' }
    ] },
    { title: '¿Qué hago con lo esperable?', sub: 'No se ignora', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Ajustar', sub: 'Dosis y precauciones', color: '#7a5c2e', target: 'complicaciones' },
      { title: 'Entrenar', sub: 'Fuerza y caminata', color: '#3f6b52', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [2, 5, 7, 11], laboratorio: [3, 4, 6, 11, 13], no_invasivos: [4, 6], imagen: [2, 3, 7] };
export const clasificacionCite = [1];
export const seguimientoCite = [8, 13];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Cinco figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#8c4a3a', AMBAR = '#8a6a2e', VERDE = '#3f6b52', AZUL = '#3d5a73', MORADO = '#5a4e7c';
const grupo = (y, h, titulo, sub, color, a, b) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="1.8"/>
  <rect x="6" y="${y}" width="8" height="${h}" rx="4" fill="${color}"/>
  <text x="26" y="${y + 23}" font-size="15" font-weight="700" fill="var(--ink)">${titulo}</text>
  <text x="26" y="${y + 42}" font-size="13.5" fill="var(--ink-dim)">${sub}</text>
  ${a.map((t, i) => `<text x="30" y="${y + 66 + i * 21}" font-size="13.5" fill="var(--ink)">&#8226; ${t}</text>`).join('')}
  ${b.map((t, i) => `<text x="252" y="${y + 66 + i * 21}" font-size="13.5" fill="var(--ink)">&#8226; ${t}</text>`).join('')}`;
const fila = (y, a, b) => `
  <rect x="6" y="${y}" width="230" height="40" rx="6" fill="var(--panel)" stroke="${VERDE}"/>
  <text x="121" y="${y + 25}" text-anchor="middle" font-size="13" fill="var(--ink)">${a}</text>
  <rect x="244" y="${y}" width="230" height="40" rx="6" fill="var(--panel)" stroke="${ROJO}"/>
  <text x="359" y="${y + 25}" text-anchor="middle" font-size="13" fill="var(--ink)">${b}</text>`;
const caja = (x, y, w, t, s, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="54" rx="7" fill="var(--panel)" stroke="${color}" stroke-width="1.8"/>
  <text x="${x + w / 2}" y="${y + 23}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="${x + w / 2}" y="${y + 42}" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${s}</text>`;
// Eje de la figura de filtración: x de 20 a 90 años, y de 0 a 120 mL/min.
const gx = e => 52 + (e - 20) * 5.9;
const gy = f => 262 - f * 2;

export const figuras = {
  reserva: {
    titulo: 'La misma infección, dos resultados',
    fuente: 'Concepto de reserva según Mangoni y Jackson, 2004 (dibujo propio, sin escala).',
    html: `<svg viewBox="0 0 480 286" role="img" aria-labelledby="rv-title rv-desc">
      <title id="rv-title">Reserva homeostática en el joven y en el mayor</title>
      <desc id="rv-desc">Dos líneas de función a lo largo del tiempo. La misma agresión baja a las dos. La del joven se mantiene por encima del umbral de dependencia y se recupera pronto. La del mayor parte más abajo, cruza el umbral y se recupera despacio e incompleta.</desc>
      <line x1="40" y1="20" x2="40" y2="240" stroke="var(--ink-dim)"/><line x1="40" y1="240" x2="470" y2="240" stroke="var(--ink-dim)"/>
      <text x="255" y="264" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Tiempo</text>
      <text x="22" y="130" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)" transform="rotate(-90 22 130)">Función</text>
      <line x1="40" y1="180" x2="470" y2="180" stroke="${ROJO}" stroke-width="1.6" stroke-dasharray="6 5"/>
      <text x="464" y="228" text-anchor="end" font-size="13.5" fill="var(--ink)">Debajo de la línea: dependencia</text>
      <line x1="150" y1="34" x2="150" y2="240" stroke="var(--ink-dim)" stroke-dasharray="3 4"/>
      <text x="156" y="30" font-size="13.5" font-weight="700" fill="var(--ink)">Infección</text>
      <path d="M40 56 L150 56 C165 56 170 92 185 92 C205 92 215 56 245 56 L470 56" fill="none" stroke="var(--ink)" stroke-width="3.2"/>
      <path d="M40 134 L150 134 C165 134 172 206 195 206 C240 206 300 158 380 152 L470 150" fill="none" stroke="#b08a3e" stroke-width="3.2"/>
      <text x="300" y="48" font-size="14" font-weight="700" fill="var(--ink)">Joven: se recupera</text>
      <text x="300" y="140" font-size="14" font-weight="700" fill="var(--ink)">Mayor: tarda y pierde</text>
    </svg>`
  },
  sellos: {
    titulo: 'Los 12 sellos del envejecimiento',
    fuente: 'López-Otín y colaboradores, Cell 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 416" role="img" aria-labelledby="se-title se-desc">
      <title id="se-title">Los doce sellos del envejecimiento en tres grupos</title>
      <desc id="se-desc">Primarios, causan el daño: genoma inestable, telómeros cortos, cambios epigenéticos, proteínas mal plegadas y autofagia baja. Antagonistas, protegen y luego dañan: detección de nutrientes, mitocondrias y senescencia celular. Integradores, el daño ya no se compensa: células madre agotadas, comunicación alterada, inflamación crónica y disbiosis.</desc>
      ${grupo(4, 122, '1. Primarios', 'Causan el daño', ROJO, ['Genoma inestable', 'Telómeros cortos', 'Cambios epigenéticos'], ['Proteínas mal plegadas', 'Autofagia baja'])}
      <path d="M240 130 v14 m-6 -5 l6 6 l6 -6" fill="none" stroke="var(--ink-dim)" stroke-width="2"/>
      ${grupo(152, 102, '2. Antagonistas', 'Protegen al principio y dañan en exceso', AMBAR, ['Detección de nutrientes', 'Mitocondrias que fallan'], ['Senescencia celular'])}
      <path d="M240 258 v14 m-6 -5 l6 6 l6 -6" fill="none" stroke="var(--ink-dim)" stroke-width="2"/>
      ${grupo(280, 102, '3. Integradores', 'El daño ya no se compensa', AZUL, ['Células madre agotadas', 'Comunicación alterada'], ['Inflamación crónica', 'Disbiosis'])}
      <text x="240" y="406" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Resultado: menos reserva y más enfermedad</text>
    </svg>`
  },
  senescencia: {
    titulo: 'La célula senescente: protege o daña',
    fuente: 'López-Otín y colaboradores, Cell 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 292" role="img" aria-labelledby="sn-title sn-desc">
      <title id="sn-title">Destino de la célula senescente</title>
      <desc id="sn-desc">Una célula dañada deja de dividirse. Eso evita un cáncer y ayuda a cicatrizar. Si las defensas la retiran, el tejido se repara. Si no la retiran, como ocurre más con la edad, libera sustancias inflamatorias y daña a las células vecinas.</desc>
      ${caja(130, 4, 220, 'Célula dañada', 'ADN, telómeros, estrés', ROJO)}
      <path d="M240 62 v12 m-6 -5 l6 6 l6 -6" fill="none" stroke="var(--ink-dim)" stroke-width="2"/>
      ${caja(110, 80, 260, 'Deja de dividirse', 'Evita un cáncer, ayuda a cicatrizar', AMBAR)}
      <path d="M180 138 L121 156 m1 -7 l-3 8 l9 2" fill="none" stroke="var(--ink-dim)" stroke-width="2"/>
      <path d="M300 138 L359 156 m-1 -7 l3 8 l-9 2" fill="none" stroke="var(--ink-dim)" stroke-width="2"/>
      ${caja(6, 162, 226, 'Las defensas la retiran', 'Más común en el joven', VERDE)}
      ${caja(248, 162, 226, 'Se queda en el tejido', 'Más común con la edad', ROJO)}
      <path d="M119 220 v12 m-6 -5 l6 6 l6 -6" fill="none" stroke="var(--ink-dim)" stroke-width="2"/>
      <path d="M361 220 v12 m-6 -5 l6 6 l6 -6" fill="none" stroke="var(--ink-dim)" stroke-width="2"/>
      <text x="119" y="258" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">El tejido se repara</text>
      <text x="361" y="258" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Libera IL-6 y otras</text>
      <text x="361" y="278" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Inflama a sus vecinas</text>
    </svg>`
  },
  'tfg-edad': {
    titulo: 'La filtración según la edad y los dos umbrales',
    fuente: 'Umbrales: Delanaye, 2019. La línea oscura se trazó con la media a los 20 a 30 años (107) y una baja de 6.3 por década en donadores sanos (Denic, 2016). Dibujo propio.',
    html: `<svg viewBox="0 0 480 356" role="img" aria-labelledby="te-title te-desc">
      <title id="te-title">Filtración glomerular según la edad, umbral de KDIGO y umbrales propuestos por edad</title>
      <desc id="te-desc">En donadores sanos la filtración media baja de unos 107 a los 25 años a unos 76 a los 75. KDIGO usa 60 a cualquier edad. La propuesta por edad usa 75 antes de los 40 años, 60 entre 40 y 65, y 45 después de los 65.</desc>
      ${[0, 30, 60, 90, 120].map(f => `<line x1="52" y1="${gy(f)}" x2="466" y2="${gy(f)}" stroke="var(--line)"/><text x="44" y="${gy(f) + 5}" text-anchor="end" font-size="13" fill="var(--ink-dim)">${f}</text>`).join('')}
      ${[20, 40, 65, 90].map(e => `<text x="${gx(e)}" y="282" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${e}</text>`).join('')}
      <text x="259" y="300" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Edad en años. Filtración en mL/min/1.73 m²</text>
      <line x1="${gx(25)}" y1="${gy(107)}" x2="${gx(75)}" y2="${gy(75.5)}" stroke="var(--ink)" stroke-width="3.4"/>
      <text x="${gx(50) + 8}" y="${gy(97)}" font-size="13.5" font-weight="700" fill="var(--ink)">Media aproximada en sanos</text>
      <line x1="52" y1="${gy(60)}" x2="466" y2="${gy(60)}" stroke="#b5654f" stroke-width="2.4" stroke-dasharray="7 5"/>
      <path d="M52 ${gy(75)} H${gx(40)} V${gy(60)} H${gx(65)} V${gy(45)} H466" fill="none" stroke="#5b9477" stroke-width="3.2"/>
      <text x="${gx(66.5)}" y="${gy(66)}" font-size="13" fill="var(--ink)">De 45 a 59</text>
      <line x1="60" y1="322" x2="90" y2="322" stroke="#b5654f" stroke-width="2.4" stroke-dasharray="7 5"/><text x="98" y="327" font-size="13.5" fill="var(--ink)">KDIGO: 60 a cualquier edad (vigente)</text>
      <line x1="60" y1="344" x2="90" y2="344" stroke="#5b9477" stroke-width="3.2"/><text x="98" y="349" font-size="13.5" fill="var(--ink)">Propuesta por edad: 75, 60 y 45</text>
    </svg>`
  },
  'memoria-normal': {
    titulo: 'Olvidos: ¿la edad o algo más?',
    fuente: 'Harada y colaboradores, 2013 (dibujo propio).',
    html: `<svg viewBox="0 0 480 274" role="img" aria-labelledby="mn-title mn-desc">
      <title id="mn-title">Olvidos esperables y olvidos que se estudian</title>
      <desc id="mn-desc">Esperable: tarda en recordar un nombre, recuerda con una pista, piensa más lento, le cuesta hacer dos cosas a la vez, vive de forma independiente. Estudiar: la pista no ayuda, no maneja su dinero, confunde sus medicinas, se pierde en lugares conocidos, necesita ayuda nueva.</desc>
      <text x="121" y="18" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Esperable</text>
      <text x="359" y="18" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Estudiar</text>
      ${fila(28, 'Tarda en recordar un nombre', 'La pista no le ayuda')}
      ${fila(74, 'Lo recuerda con una pista', 'Ya no maneja su dinero')}
      ${fila(120, 'Piensa más despacio', 'Confunde sus medicinas')}
      ${fila(166, 'Le cuesta hacer dos cosas', 'Se pierde donde conoce')}
      ${fila(212, 'Vive sin ayuda', 'Necesita ayuda nueva')}
    </svg>`
  }
};
