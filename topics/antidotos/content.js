// topics/antidotos/content.js - Antídotos y su uso, en adultos. Guía de consulta rápida.
// Los antídotos que ya tienen tema propio no repiten aquí su dosis: se remite a ese tema, para que no haya dos cifras que se contradigan.
// Fuentes (los números son los de bibliografia[]). Todas son de acceso abierto y se leyó el pasaje de cada dosis.
//   [1] revisión amplia y desigual: se usa para octreotido, glucagón, carnitina, piridoxina, fisostigmina, azul de Prusia y límite de lípidos.
//   [2] tablas 1 a 3. [4] consenso de digoxina. [5] consenso de calcioantagonistas. [7] QRS ancho. [11] guía alemana de monóxido.
// Desacuerdos entre las fuentes:
//   - Digoxina: [2] da 10 viales si no se sabe cuánto tomó. [4], más reciente, da 5 en el paro y 1 o 2 si hay peligro sin paro. Se sigue [4].
//   - Insulina: [5] llega a 10 U/kg/h; [6], a 4 U/kg/h. Se arranca igual (1 U/kg) y se dice de quién es cada tope.
//   - Azul de metileno: [1] pone 1 mg/kg con máximo de 100 mg; [9] y [12], de 1 a 2 mg/kg. Se usa [12], con su total de 7 mg/kg.
//   - Octreotido: [1] vigila 8 horas tras la última dosis; [13], al menos 12. Se sigue la más prudente.
//   - Oxígeno hiperbárico: [11] lo recomienda en casos graves, con voto particular en contra de varias sociedades.
// Sin fuente abierta con la dosis: deferoxamina en la intoxicación aguda por hierro. Se deja sin cifra y se dice.
// Andexanet: la FDA informó el 18 dic 2025 que dejaba de venderse en Estados Unidos [17].

export const meta = {
  id: 'antidotos',
  titulo: 'Antídotos y su uso',
  accent: '#2f6b5a'
};

export const definicionText = `<p style="margin:0 0 14px;">Un antídoto es un fármaco que <strong>contrarresta el efecto de un tóxico</strong>: lo atrapa, le quita su sitio, frena lo que produce o compensa el daño.</p>
<p style="margin:0 0 14px;">Muy pocos tóxicos tienen uno: <strong>menos de 2 de cada 100</strong>. Por eso, lo que salva a la mayoría es abrir la vía aérea, ventilar y sostener la presión.</p>
<p style="margin:0;">Esta guía responde cuatro preguntas junto a la cama: <strong>qué antídoto toca, cuándo darlo, cuánto y cuándo no sirve</strong>.</p>`;
export const definicionCite = [2];

export const bibliografia = [
  'Kobylarz D, Noga M, Frydrych A, Milan J, Morawiec A, Glaca A, et al. Antidotes in clinical toxicology: critical review. Toxics. 2023;11(9):723. doi:10.3390/toxics11090723',
  'Chacko B, Peter JV. Antidotes in poisoning. Indian J Crit Care Med. 2019;23(Suppl 4):S241-S249. doi:10.5005/jp-journals-10071-23310',
  'Chandran J, Krishna B. Initial management of poisoned patient. Indian J Crit Care Med. 2019;23(Suppl 4):S234-S240. doi:10.5005/jp-journals-10071-23307',
  'Andrews P, Anseeuw K, Kotecha D, Lapostolle F, Thanacoody R. Diagnosis and practical management of digoxin toxicity: a narrative review and consensus. Eur J Emerg Med. 2023;30(6):395-401. doi:10.1097/MEJ.0000000000001065',
  'St-Onge M, Anseeuw K, Cantrell FL, Gilchrist IC, Hantson P, Bailey B, et al. Experts consensus recommendations for the management of calcium channel blocker poisoning in adults. Crit Care Med. 2017;45(3):e306-e315. doi:10.1097/CCM.0000000000002087',
  'Hamzić J, Raos D, Radulović B. High-dose insulin euglycemic therapy. Acta Clin Croat. 2022;61(Suppl 1):73-77. doi:10.20471/acc.2022.61.s1.12',
  'Yates C, Manini AF. Utility of the electrocardiogram in drug overdose and poisoning: theoretical considerations and clinical implications. Curr Cardiol Rev. 2012;8(2):137-151. doi:10.2174/157340312801784961',
  'Antel R, Ingelmo P. Local anesthetic systemic toxicity. CMAJ. 2022;194(37):E1288. doi:10.1503/cmaj.220835',
  'Hon KL, Hui WF, Leung AK. Antidotes for childhood toxidromes. Drugs Context. 2021;10:2020-11-4. doi:10.7573/dic.2020-11-4',
  'Jin WY, Huang DC, Guo J, Jin D, Ying AF. Evidence for hydroxocobalamin in cyanide toxicity caused by smoke inhalation: an updated systematic review. Emerg Med Int. 2025;2025:1779752. doi:10.1155/emmi/1779752',
  'Jüttner B, Busch HJ, Callies A, Dormann H, Janisch T, Kaiser G, et al. S2k guideline diagnosis and treatment of carbon monoxide poisoning. Ger Med Sci. 2021;19:Doc13. doi:10.3205/000300',
  'Cefalu JN, Joshi TV, Spalitta MJ, Kadi CJ, Diaz JH, Eskander JP, et al. Methemoglobinemia in the operating room and intensive care unit: early recognition, pathophysiology, and management. Adv Ther. 2020;37(5):1714-1723. doi:10.1007/s12325-020-01282-5',
  'Gunaratne K, Austin E, Wu PE. Unintentional sulfonylurea toxicity due to a drug-drug interaction: a case report. BMC Res Notes. 2018;11(1):331. doi:10.1186/s13104-018-3404-8',
  'Dilrukshi MDSA, Ratnayake CAP, Gnanathasan CA. Oral pyridoxine can substitute for intravenous pyridoxine in managing patients with severe poisoning with isoniazid and rifampicin fixed dose combination tablets: a case report. BMC Res Notes. 2017;10(1):370. doi:10.1186/s13104-017-2678-6',
  'Blackstone NG, Olson A, Ainapurapu B. Physostigmine in anticholinergic poisoning: an old antidote with resurgence. Cureus. 2020;12(11):e11739. doi:10.7759/cureus.11739',
  'Milling TJ, Pollack CV. A review of guidelines on anticoagulation reversal across different clinical scenarios: is there a general consensus? Am J Emerg Med. 2020;38(9):1890-1903. doi:10.1016/j.ajem.2020.05.086',
  'U.S. Food and Drug Administration. Update on the safety of Andexxa. 18 de diciembre de 2025.',
  'Beaulieu J, St-Onge M. Antidote use for cardiac arrest or hemodynamic instability due to cardiac glycoside poisoning: a narrative review. Resusc Plus. 2024;19:100690. doi:10.1016/j.resplu.2024.100690',
  'Al-Taweel D, Koshy S, Al-Ansari S, Al-Haqan A, Qabazard B. Expert consensus for a national essential antidote list: E-Delphi method. PLoS One. 2022;17(6):e0269456. doi:10.1371/journal.pone.0269456'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Pistas que piden un antídoto',
      tituloB: 'Alarmas que no esperan',
      compensada: 'Pupilas, piel, reflejos, glucosa y electrocardiograma orientan al tipo de tóxico. Preguntar qué tomó, cuánto, a qué hora y qué más había en casa. Pedir las cajas.',
      descompensada: 'Paro, choque, convulsiones, QRS ancho, bloqueo AV, potasio alto con digoxina o coma tras un incendio. Aquí se trata por sospecha y los niveles se piden al mismo tiempo.'
    },
    laboratorio: [
      { prueba: 'Glucosa capilar', utilidad: 'Es lo primero ante cualquier confusión. Alta con choque y bradicardia orienta a calcioantagonista. Baja orienta a sulfonilurea, insulina o betabloqueante.' },
      { prueba: 'Gasometría con lactato', utilidad: 'Una acidosis láctica grave tras un incendio obliga a pensar en cianuro.' },
      { prueba: 'Cooximetría', utilidad: 'Mide carboxihemoglobina y metahemoglobina. El oxímetro de dedo no distingue la carboxihemoglobina.' },
      { prueba: 'Potasio y creatinina', utilidad: 'En la digoxina, el potasio alto mide la gravedad. Un riñón que falla explica muchas intoxicaciones crónicas.' },
      { prueba: 'Nivel de digoxina', utilidad: 'Es confiable a partir de 6 horas de la última toma. Después de dar anticuerpos sale falsamente alto durante semanas.' },
      { prueba: 'Nivel de paracetamol', utilidad: 'Pedirlo en toda sobredosis intencional: al inicio no da síntomas y sí tiene antídoto.' }
    ],
    no_invasivos: [
      { metodo: 'Electrocardiograma', interpretacion: 'Medir PR, QRS y QT, y mirar si hay R alta en aVR. Repetirlo después de cada dosis.', cutoff: 'QRS de más de 100 ms: probar bicarbonato' },
      { metodo: 'Saturación que no cuadra', interpretacion: 'Cianosis que no mejora con oxígeno y saturación cercana a 85 %.', cutoff: 'Pensar en metahemoglobina' },
      { metodo: 'Ecocardiograma a la cabecera', interpretacion: 'Separa el corazón que no contrae de los vasos dilatados.', cutoff: 'Mala contracción: insulina en dosis alta' }
    ],
    imagen: [
      { modalidad: 'Tomografía de cráneo', hallazgos: 'Si hay signos focales, golpe o un coma que el tóxico no explica.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Los antídotos actúan de <strong>cuatro formas</strong>: atrapan el tóxico, le quitan su sitio, frenan lo que produce o compensan el daño. Saber cuál es ayuda a prever cuánto dura y cuándo ya es tarde.',
    escalas: [
      { nombre: 'Buscador de antídotos (calculadora disponible)', componentes: 'Tóxico sospechado', formula: 'Antídoto, cuándo darlo, dosis y error frecuente.', interpretacion: 'Si el tóxico tiene tema propio, te dice en cuál está la dosis.' },
      { nombre: 'Digoxina: cuántos viales (calculadora disponible)', componentes: 'Paro · datos de peligro · nivel · peso', formula: 'Sin peligro inmediato: nivel (ng/mL) × peso (kg) × 0,005, redondeado al vial de arriba.', interpretacion: 'Paro: 5 viales. Peligro sin paro: 1 o 2 y repetir según la respuesta.' },
      { nombre: 'Insulina en dosis alta (calculadora disponible)', componentes: 'Peso · glucosa', formula: 'Bolo de 1 U/kg y después 1 U/kg por hora.', interpretacion: 'Para choque por calcioantagonista o betabloqueante, sobre todo si el corazón contrae mal.' },
      { nombre: 'QRS ancho: bicarbonato (calculadora disponible)', componentes: 'QRS · peso · pH', formula: 'Bolo de 1 a 2 mEq/kg.', interpretacion: 'Se repite el electrocardiograma. Evitar un pH mayor de 7,55.' },
      { nombre: 'Azul de metileno (calculadora disponible)', componentes: 'Metahemoglobina · síntomas · peso · contraindicaciones', formula: 'De 1 a 2 mg/kg en 5 minutos, sin pasar de 7 mg/kg en total.', interpretacion: 'Desde 20 % con síntomas o 30 % sin ellos. Antes si hay anemia o enfermedad del corazón o del pulmón.' },
      { nombre: 'Emulsión lipídica al 20 % (calculadora disponible)', componentes: 'Peso magro', formula: 'Bolo de 1,5 mL/kg y luego 0,25 mL/kg por minuto.', interpretacion: 'Límite aproximado de 10 a 12 mL/kg en los primeros 30 minutos.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Antes del antídoto: sostener al paciente', color: '#8c2e3a',
      figura: 'cuatro-formas',
      definicion: 'El antídoto acompaña al soporte, no lo sustituye. En la intoxicación grave se hacen los dos a la vez.',
      epidemiologia: 'Hay antídoto para menos de 2 % de los tóxicos. Casi toda la evidencia viene de series de casos y de animales.',
      clinica: 'Vía aérea, respiración, pulso, presión, temperatura, pupilas, piel y glucosa capilar.',
      criterios_dx: 'Se da antídoto si el cuadro encaja con el tóxico, el daño es importante y el beneficio supera su propio riesgo.',
      laboratorio: 'Glucosa, gasometría, potasio, creatinina y electrocardiograma. Paracetamol si fue intencional.',
      tx_medico: 'Ventilar, dar líquidos y tratar las convulsiones. Llamar pronto al centro de toxicología.',
      tx_farmacologico: 'Si hay peligro inmediato y la sospecha es alta, no esperar el nivel del tóxico.',
      criterios_tips: 'No dar varios antídotos «por si acaso». Cada uno puede dañar: el flumazenil, por ejemplo, puede provocar convulsiones.',
      algoritmo: ['Vía aérea y ventilación', 'Presión y ritmo', 'Glucosa', 'Electrocardiograma', '¿Qué tóxico encaja?', '¿Hay antídoto y lo necesita?']
    },
    {
      nombre: 'Tabla rápida: tóxico y antídoto', color: '#2f6b5a',
      figura: 'tabla-rapida',
      modalLabels: { criterios_dx: 'Cómo elegir' },
      definicion: 'Los pares más útiles en urgencias. La dosis está en la ficha de cada uno o en el buscador.',
      criterios_dx: 'Elegir por el cuadro clínico y la historia. El nombre en la caja ayuda, pero puede haber tomado varias cosas.',
      dx_diferencial: 'Dos tóxicos a la vez cambian la decisión. Ejemplo: benzodiacepina con tricíclico contraindica el flumazenil.',
      tx_medico: 'Guardar los antídotos de minutos en urgencias, no en un almacén lejano: naloxona, atropina, calcio, bicarbonato, glucosa y emulsión lipídica.',
      criterios_tips: 'No buscar un antídoto que no existe. Si no hay, el soporte es el tratamiento.',
      prevencion: 'Tener una lista de antídotos esenciales con su lugar, su caducidad y el teléfono de toxicología. Un consenso de expertos incluyó hidroxocobalamina, azul de metileno y anticuerpos contra digoxina.',
      algoritmo: ['¿Qué signos tiene?', '¿Qué pudo tomar?', 'Buscar el par', 'Revisar contraindicaciones', 'Pedirlo ya']
    },
    {
      nombre: 'Antídotos que ya tienen su propio tema', color: '#4a5a8c',
      modalLabels: { criterios_dx: 'Dónde buscar cada uno' },
      definicion: 'Seis intoxicaciones frecuentes se explican completas en otra parte de la app, con dosis y calculadora.',
      criterios_dx: 'Opioides, benzodiacepinas y alcohol: «Intoxicación por depresores del SNC». Organofosforados y raticidas: «Intoxicación por insecticidas y raticidas». Metanol y etilenglicol: «Intoxicación por alcoholes tóxicos». Aspirina: «Intoxicación por salicilatos». Paracetamol: «Daño hepático por fármacos (DILI)». Metotrexato: «Nefrotoxicidad por fármacos».',
      tx_farmacologico: 'Opioide: naloxona. Benzodiacepina: flumazenil, casi nunca. Organofosforado: atropina. Metanol: fomepizol o etanol. Paracetamol: acetilcisteína. Metotrexato: ácido folínico y glucarpidasa.',
      criterios_tips: 'El flumazenil no se da si hay epilepsia, uso crónico de benzodiacepinas, QRS ancho o una mezcla desconocida.',
      algoritmo: ['Identificar el tóxico', 'Abrir su tema', 'Usar su calculadora', 'Volver aquí si hay mezcla']
    },
    {
      nombre: 'Carbón activado: útil pocas veces', color: '#4b4b4b',
      modalLabels: { criterios_dx: 'A quién', laboratorio: 'Laboratorio' },
      definicion: 'Atrapa el tóxico en el intestino antes de que se absorba. No es rutina.',
      criterios_dx: 'Considerarlo en la primera hora de una dosis tóxica, con el paciente despierto o la vía aérea protegida. Puede servir más tarde con liberación prolongada, anticolinérgicos u opioides.',
      dx_diferencial: 'No atrapa ácidos, álcalis, alcoholes, hierro, litio, potasio ni plomo.',
      tx_medico: 'Con paquetes de droga en el intestino o tabletas de liberación prolongada, valorar irrigación intestinal con polietilenglicol. No usarla si hay íleo u obstrucción.',
      tx_farmacologico: 'Una dosis de 25 a 100 g por boca o sonda. Las dosis repetidas se reservan para ingestas graves de carbamazepina, dapsona, fenobarbital, quinina o teofilina.',
      criterios_tips: 'No darlo a un paciente somnoliento sin proteger la vía aérea: si lo aspira, causa neumonitis.',
      pronostico: 'Los ensayos no mostraron beneficio al darlo a todos.',
      algoritmo: ['¿Menos de 1 hora?', '¿El carbón lo atrapa?', '¿Vía aérea segura?', 'Una dosis', 'Si duda: no darlo']
    },
    {
      nombre: 'Digoxina: anticuerpos Fab', color: '#5a3a6b',
      figura: 'digoxina',
      definicion: 'Los fragmentos Fab atrapan la digoxina libre y la sacan del corazón. Son el tratamiento de la toxicidad que pone en peligro la vida.',
      factores_riesgo: ['Falla renal', 'Potasio o magnesio bajos', 'Calcio alto', 'Persona mayor con dosis sin ajustar', 'Plantas con glucósidos, como la adelfa'],
      clinica: 'Náusea, confusión, visión alterada y casi cualquier arritmia. La forma crónica empieza con síntomas vagos.',
      criterios_dx: 'Dar Fab de inmediato con uno de estos: taquicardia o fibrilación ventricular, asistolia, bloqueo AV alto con síntomas, potasio mayor de 6,5 mmol/L o hipotensión con daño de órganos.',
      laboratorio: 'Potasio, magnesio, calcio, creatinina y electrocardiogramas seriados. El nivel se interpreta desde las 6 horas de la última toma, mejor entre 8 y 12.',
      tx_medico: 'Suspender la digoxina y monitorizar. Si es leve y crónica, suele bastar con suspender. La diálisis no la elimina bien.',
      tx_farmacologico: 'Paro: 5 viales de 40 mg y otros 5 a los 30 minutos si no responde. Peligro sin paro: 1 o 2 viales y repetir según la respuesta. Sin peligro, pero con nivel mayor de 12 ng/mL o síntomas molestos: nivel × peso × 0,005.',
      tx_intervencionista: 'Sin Fab a la mano: lidocaína o magnesio en la arritmia ventricular y atropina en la bradicardia. El marcapasos lo coloca un equipo experto.',
      criterios_tips: 'No usar adrenalina ni isoprenalina para la bradicardia: pueden provocar fibrilación ventricular. No guiarse por el nivel después de dar Fab. El calcio no mejoró los resultados.',
      pronostico: 'El potasio puede caer en las primeras 6 horas. También puede volver la insuficiencia cardiaca o la fibrilación rápida, porque se pierde el efecto de la digoxina.',
      algoritmo: ['¿Paro o peligro?', 'Fab sin esperar el nivel', 'Repetir electrocardiograma', 'Potasio por 6 horas', '¿Todavía necesita digoxina?']
    },
    {
      nombre: 'Calcioantagonistas: calcio e insulina', color: '#a8562a',
      figura: 'calcioantagonistas',
      definicion: 'El verapamilo y el diltiazem frenan el corazón. El amlodipino sobre todo dilata los vasos, aunque en dosis muy altas hace las dos cosas.',
      clinica: 'Hipotensión, bradicardia y bloqueo AV, a veces con el paciente todavía despierto. Glucosa alta sin diabetes.',
      criterios_dx: 'Más de una dosis terapéutica obliga a observar en el hospital cerca de 24 horas, aunque no tenga síntomas.',
      laboratorio: 'Glucosa, potasio, lactato, calcio y electrocardiograma. Ecocardiograma para ver si contrae.',
      dx_diferencial: 'Betabloqueante: glucosa normal o baja. Digoxina: potasio alto y arritmias.',
      tx_medico: 'Líquidos si responde a ellos. Norepinefrina si los vasos están dilatados; epinefrina o dobutamina si contrae mal.',
      tx_farmacologico: 'Calcio por vena: cloruro al 10 %, de 10 a 20 mL, o gluconato al 10 %, de 30 a 60 mL, cada 10 a 20 minutos. Insulina regular: bolo de 1 U/kg y luego 1 U/kg por hora, con glucosa. Bradicardia con síntomas: atropina, 0,5 mg cada 3 a 5 minutos.',
      tx_intervencionista: 'Si el choque no cede: subir la insulina hasta 10 U/kg por hora y emulsión lipídica. Marcapasos en la bradicardia inestable que contrae bien. Oxigenación extracorpórea si el choque es cardiogénico.',
      criterios_uci: 'Todo paciente con hipotensión, bradicardia o bloqueo.',
      criterios_tips: 'No usar dopamina ni vasopresina sola. No esperar al choque terminal para iniciar la insulina: tarda en actuar.',
      pronostico: 'La evidencia es muy baja en todas las medidas. El orden viene de un consenso de expertos.',
      algoritmo: ['Líquidos y calcio', 'Norepinefrina o epinefrina', 'Insulina en dosis alta', 'Ecocardiograma', 'Lípidos si no responde', 'Oxigenación extracorpórea']
    },
    {
      nombre: 'Betabloqueantes: insulina y glucagón', color: '#3d5a73',
      definicion: 'Frenan el pulso y la fuerza del corazón. El propranolol además ensancha el QRS y provoca convulsiones.',
      clinica: 'Bradicardia, hipotensión, somnolencia y glucosa baja. Con propranolol, delirium y convulsiones.',
      criterios_dx: 'Bradicardia con hipotensión en alguien con acceso al fármaco. Casi siempre aparece en las primeras 8 horas; con liberación prolongada puede tardar 24.',
      laboratorio: 'Glucosa, potasio, lactato y electrocardiograma, con atención al QRS.',
      dx_diferencial: 'Calcioantagonista: la glucosa suele estar alta. En la duda, el inicio del tratamiento es el mismo.',
      tx_medico: 'Líquidos y epinefrina o norepinefrina. El vasopresor no debe retrasarse por esperar glucagón.',
      tx_farmacologico: 'Insulina en dosis alta si contrae mal: bolo de 1 U/kg y luego de 0,5 a 1 U/kg por hora. Glucagón, segunda línea: de 5 a 10 mg por vena.',
      criterios_uci: 'Hipotensión, bradicardia sostenida o QRS ancho.',
      criterios_tips: 'El glucagón provoca vómito: cuidar la vía aérea. Además, pocos hospitales tienen suficiente para mantenerlo.',
      pronostico: 'La respuesta al glucagón es variable y hay fracasos publicados.',
      algoritmo: ['Líquidos', 'Vasopresor', 'Glucosa y electrocardiograma', '¿Contrae mal? Insulina', 'Glucagón si hay', 'QRS ancho: bicarbonato']
    },
    {
      nombre: 'Insulina en dosis alta: cómo se vigila', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Antes de empezar' },
      definicion: 'Son dosis unas diez veces mayores que las de una cetoacidosis. Mejoran la fuerza del corazón, no la glucosa.',
      criterios_dx: 'Choque por calcioantagonista o betabloqueante. Funciona mejor cuando el corazón contrae mal que cuando solo hay vasos dilatados.',
      laboratorio: 'Glucosa cada 15 a 30 minutos al inicio, con meta de 110 a 220 mg/dL. Potasio cada 30 minutos y después más espaciado. Sodio si recibe mucha glucosa al 5 %.',
      tx_medico: 'Bomba propia y otra vía para la glucosa. Una persona dedicada a medir. Catéter central si la glucosa es al 25 % o más.',
      tx_farmacologico: 'Si la glucosa es menor de 200 mg/dL, dar 25 g de glucosa junto con el bolo de insulina. Mantener infusión de glucosa mientras dure la insulina y según lo que marque el glucómetro.',
      criterios_uci: 'Todos los que la reciben.',
      criterios_tips: 'Avisar a todo el turno que la dosis es intencional: es fácil que alguien la «corrija». No suspender la glucosa al mismo tiempo que la insulina.',
      pronostico: 'La hipoglucemia aparece en cerca de 16 %. Hay que dar más glucosa cuando el paciente mejora.',
      algoritmo: ['Segunda persona confirma la dosis', '¿Glucosa menor de 200? 25 g', 'Bolo de 1 U/kg', '1 U/kg por hora', 'Glucosa cada 15 a 30 min', 'Potasio cada 30 min']
    },
    {
      nombre: 'QRS ancho: bicarbonato', color: '#7a1f2e',
      definicion: 'Los tricíclicos, la cocaína y otros fármacos bloquean los canales de sodio del corazón. El bicarbonato compensa ese bloqueo.',
      clinica: 'Somnolencia, convulsiones, hipotensión y taquicardia. Los tricíclicos suman pupilas grandes y piel seca.',
      criterios_dx: 'QRS de más de 100 ms con sospecha de tóxico. También una R alta en aVR, de 3 mm o más.',
      laboratorio: 'Gasometría, potasio y electrocardiograma antes y después de cada bolo.',
      dx_diferencial: 'Potasio alto y bloqueo de rama previo. Buscar un electrocardiograma antiguo.',
      tx_medico: 'Vía aérea y monitor. Tratar las convulsiones con benzodiacepina: la acidosis empeora el corazón.',
      tx_farmacologico: 'Bicarbonato de sodio, de 1 a 2 mEq/kg en bolo. Repetir si la respuesta es dudosa. Si el QRS se estrecha, seguir con infusión.',
      criterios_uci: 'QRS ancho, arritmia, convulsión o hipotensión.',
      criterios_tips: 'No dar fisostigmina ni flumazenil si puede haber un tricíclico. No pasar de un pH de 7,55. Reponer el potasio: baja y alarga el QT.',
      pronostico: 'En una serie clásica de tricíclicos, un tercio de los que pasaron de 100 ms convulsionó. Las arritmias ventriculares aparecieron por encima de 160 ms.',
      algoritmo: ['Medir el QRS', '¿Más de 100 ms?', 'Bolo de bicarbonato', 'Repetir electrocardiograma', 'Infusión si se estrecha', 'Potasio y pH']
    },
    {
      nombre: 'Anestésico local: emulsión lipídica', color: '#6b5a2e',
      definicion: 'La grasa por vena atrapa el anestésico y lo aleja del corazón y del cerebro. Su uso mejor aceptado es este.',
      factores_riesgo: ['Bupivacaína', 'Dosis mayor que la máxima', 'Inyección dentro de un vaso', 'Zona muy irrigada'],
      clinica: 'Sabor metálico, zumbidos y hormigueo alrededor de la boca. Después, convulsiones, arritmia y paro.',
      criterios_dx: 'Síntomas neurológicos o cardiacos minutos después de infiltrar o bloquear con un anestésico local.',
      tx_medico: 'Dejar de inyectar, pedir ayuda, asegurar la vía aérea y frenar las convulsiones.',
      tx_farmacologico: 'Emulsión lipídica al 20 %: bolo de 1,5 mL/kg y luego 0,25 mL/kg por minuto durante 30 a 60 minutos. Se puede repetir el bolo una o dos veces si sigue en colapso.',
      criterios_uci: 'Arritmia, hipotensión o convulsión.',
      criterios_tips: 'Límite aproximado: de 10 a 12 mL/kg en los primeros 30 minutos. En otros fármacos liposolubles es una medida de rescate, no de entrada.',
      prevencion: 'Calcular la dosis máxima antes: lidocaína, 5 mg/kg sin epinefrina; bupivacaína, 2 mg/kg. Aspirar y pasar lento.',
      algoritmo: ['Dejar de inyectar', 'Vía aérea', 'Benzodiacepina si convulsiona', 'Bolo de lípidos', 'Infusión', 'Repetir si sigue en colapso']
    },
    {
      nombre: 'Cianuro: hidroxocobalamina', color: '#8c2e3a',
      figura: 'gases',
      definicion: 'El cianuro impide que la célula use el oxígeno. En la ciudad, la causa más común es el humo de un incendio.',
      clinica: 'Rescatado de un incendio en lugar cerrado, con hollín en la boca, confusión, convulsiones, hipotensión o paro.',
      criterios_dx: 'Se decide por sospecha: humo o exposición, más coma, choque o acidosis láctica grave. El nivel de cianuro casi nunca llega a tiempo.',
      laboratorio: 'Lactato, gasometría y cooximetría, tomados antes del antídoto. La hidroxocobalamina altera después la creatinina y el oxímetro.',
      dx_diferencial: 'Monóxido de carbono, que suele acompañarlo. Tratar los dos si el paciente viene de un incendio.',
      tx_medico: 'Oxígeno al 100 %, vía aérea temprana y vasopresor.',
      tx_farmacologico: 'Hidroxocobalamina: 5 g por vena. Puede repetirse; el máximo total es de 10 g. El tiosulfato de sodio, 12,5 g en 30 minutos, actúa más lento.',
      criterios_uci: 'Todos los casos sospechosos con síntomas.',
      criterios_tips: 'Evitar el nitrito de sodio si hubo humo: forma metahemoglobina y, con monóxido, empeora la falta de oxígeno.',
      pronostico: 'En víctimas de humo no se ha demostrado que baje la mortalidad: los estudios son retrospectivos. La piel y la orina pueden quedar rojas por un tiempo.',
      algoritmo: ['¿Humo en lugar cerrado?', 'Oxígeno al 100 %', 'Lactato y cooximetría', '¿Coma, choque o acidosis?', 'Hidroxocobalamina, 5 g', 'Valorar otra dosis']
    },
    {
      nombre: 'Monóxido de carbono: oxígeno', color: '#a0522d',
      definicion: 'Ocupa el lugar del oxígeno en la hemoglobina. El antídoto es el oxígeno, tan concentrado y tan pronto como se pueda.',
      clinica: 'Dolor de cabeza, náusea y mareo en varias personas de la misma casa. Preguntar por calentador, brasero, estufa o motor encendido.',
      criterios_dx: 'Síntomas más exposición probable. Una carboxihemoglobina normal no lo descarta si la historia es clara.',
      laboratorio: 'Cooximetría, lactato, pH, troponina y electrocardiograma. Prueba de embarazo si aplica.',
      dx_diferencial: 'Se confunde con migraña, gastroenteritis e influenza.',
      tx_medico: 'Sacarlo del lugar. Oxígeno al 100 % de inmediato con mascarilla de reservorio, presión positiva o tubo, sin importar lo que marque el oxímetro.',
      tx_farmacologico: 'La vida media del gas baja de unos 320 minutos con aire a unos 74 con oxígeno al 100 %.',
      tx_intervencionista: 'Cámara hiperbárica: una guía alemana la recomienda con inconsciencia que persiste, acidosis, falla respiratoria, isquemia cardiaca o embarazo. Iniciarla en 6 horas; no después de 24. Varias sociedades no apoyaron esa recomendación.',
      criterios_tips: 'No confiar en el oxímetro común: puede marcar 100 %. No regresar a nadie a la casa sin revisar la fuente.',
      prevencion: 'Detector de monóxido y revisión del calentador. Avisar a protección civil si hay más personas expuestas.',
      algoritmo: ['Sacarlo y pedir ayuda', 'Oxígeno al 100 %', 'Cooximetría y electrocardiograma', '¿Datos graves o embarazo?', 'Hablar con la cámara', 'Buscar más afectados']
    },
    {
      nombre: 'Metahemoglobinemia: azul de metileno', color: '#3a4f8c',
      definicion: 'El hierro de la hemoglobina se oxida y ya no lleva oxígeno. El azul de metileno lo devuelve a su estado normal.',
      factores_riesgo: ['Benzocaína o lidocaína tópicas', 'Dapsona', 'Nitritos y nitratos', 'Óxido nítrico inhalado', 'Fosfuro de aluminio'],
      clinica: 'Cianosis que no mejora con oxígeno, sangre color chocolate y saturación fija cerca de 85 %.',
      criterios_dx: 'Cooximetría. Tratar desde 20 % con síntomas o 30 % sin ellos. Si hay anemia o enfermedad del corazón o del pulmón, desde 10 %.',
      laboratorio: 'Metahemoglobina seriada, gasometría y biometría. Preguntar por deficiencia de G6PD antes de tratar.',
      dx_diferencial: 'Hipoxemia por pulmón o corazón: ahí la PaO2 está baja. En la metahemoglobinemia suele estar normal.',
      tx_medico: 'Retirar el oxidante y dar oxígeno.',
      tx_farmacologico: 'Azul de metileno al 1 %: de 1 a 2 mg/kg por vena en 5 minutos. Repetir a los 30 a 60 minutos si hace falta. Total máximo de 7 mg/kg.',
      tx_intervencionista: 'Ácido ascórbico o exanguinotransfusión si el azul de metileno no se puede usar o no funciona.',
      criterios_tips: 'No darlo en la deficiencia de G6PD: destruye los glóbulos rojos. Con un antidepresivo serotoninérgico puede causar síndrome serotoninérgico: pesar el riesgo.',
      pronostico: 'Puede recaer hasta 18 horas después, sobre todo con benzocaína. La orina sale verde azulada.',
      algoritmo: ['Cianosis que no cede', 'Cooximetría', 'Retirar el oxidante', '¿G6PD o antidepresivo?', '1 a 2 mg/kg en 5 min', 'Repetir la medición']
    },
    {
      nombre: 'Sulfonilurea: octreotido', color: '#3f6b52',
      definicion: 'La glibenclamida y otras obligan al páncreas a soltar insulina. El octreotido frena esa salida.',
      factores_riesgo: ['Falla renal', 'Persona mayor que come poco', 'Fluconazol, voriconazol u otro inhibidor de CYP2C9', 'Tableta de otra persona'],
      clinica: 'Hipoglucemia que regresa después de cada ámpula de glucosa.',
      criterios_dx: 'Hipoglucemia que se repite en alguien que toma una sulfonilurea o tiene acceso a ella.',
      laboratorio: 'Glucosa capilar frecuente, creatinina y potasio. Insulina y péptido C si la causa no está clara, tomados con la glucosa baja.',
      dx_diferencial: 'Insulina inyectada, falla hepática, sepsis, alcohol e insuficiencia suprarrenal.',
      tx_medico: 'Glucosa por vena para corregir y después comida con carbohidratos complejos. Hospitalizar.',
      tx_farmacologico: 'Octreotido: de 50 a 100 microgramos bajo la piel cada 6 a 12 horas, según las recaídas.',
      criterios_tips: 'No dejar solo una infusión de glucosa: estimula más insulina y mantiene el ciclo. No dar de alta porque una glucosa salió bien.',
      pronostico: 'En un ensayo de 40 pacientes, el octreotido redujo las recaídas en las primeras 8 horas. Vigilar al menos 12 horas después de la última dosis.',
      algoritmo: ['Corregir con glucosa', 'Dar de comer', '¿Recae?', 'Octreotido', 'Buscar riñón e interacción', '12 horas sin recaer']
    },
    {
      nombre: 'Isoniazida: piridoxina', color: '#6b4a2e',
      definicion: 'La isoniazida agota la vitamina B6 y, con ella, el freno natural de las convulsiones.',
      clinica: 'Vómito, habla lenta y visión borrosa. Luego convulsiones repetidas, acidosis grave y coma.',
      criterios_dx: 'Convulsiones que no ceden con benzodiacepina en alguien con tratamiento para tuberculosis en casa. Más de 20 mg/kg ya es una dosis peligrosa.',
      laboratorio: 'Gasometría, lactato, glucosa y pruebas de función hepática seriadas.',
      dx_diferencial: 'Meningitis tuberculosa, hipoglucemia y otros tóxicos que convulsionan.',
      tx_medico: 'Vía aérea, corregir la acidosis y dar benzodiacepina junto con la piridoxina.',
      tx_farmacologico: 'Piridoxina por vena: un gramo por cada gramo de isoniazida. Si no se sabe cuánto tomó, 5 g. Pasarla a cerca de 1 g por minuto.',
      criterios_uci: 'Convulsiones, coma o acidosis.',
      criterios_tips: 'Si no hay presentación intravenosa, triturar tabletas y darlas por sonda. La evidencia son reportes de casos, pero es mejor que no dar nada.',
      prevencion: 'El hospital que trata tuberculosis debe saber dónde hay piridoxina suficiente.',
      algoritmo: ['¿Isoniazida en casa?', 'Benzodiacepina', 'Piridoxina gramo por gramo', 'Dosis desconocida: 5 g', 'Vigilar el hígado']
    },
    {
      nombre: 'Anticolinérgicos: fisostigmina', color: '#8a5a2e',
      definicion: 'Atropina, difenhidramina y toloache bloquean la acetilcolina. La fisostigmina la aumenta, también en el cerebro.',
      clinica: 'Piel seca y roja, pupilas grandes, fiebre, retención de orina, abdomen callado y delirium con murmullos.',
      criterios_dx: 'Delirium moderado o grave con signos en el cuerpo y un electrocardiograma normal. La mayoría mejora con soporte y no la necesita.',
      laboratorio: 'Electrocardiograma antes de la primera dosis. CK, potasio, creatinina y glucosa.',
      dx_diferencial: 'Tricíclico, síndrome serotoninérgico, abstinencia y sepsis. La piel sudada va en contra de un anticolinérgico.',
      tx_medico: 'Lugar tranquilo, enfriar, sonda urinaria y benzodiacepina.',
      tx_farmacologico: 'Fisostigmina: de 1 a 2 mg por vena en 5 minutos. Se puede añadir de 0,5 a 1 mg cada 5 minutos hasta que ceda el delirium. Atropina a la mano y monitor.',
      criterios_uci: 'Hipertermia, convulsiones, arritmia o infusión de fisostigmina.',
      criterios_tips: 'No darla si pudo tomar un tricíclico, si hay QRS ancho o bloqueo: se han descrito asistolias. No dar haloperidol para calmarlo.',
      pronostico: 'En una revisión de 2299 pacientes, el tratamiento fue seguro en general. Es difícil de conseguir en muchos hospitales.',
      algoritmo: ['¿Piel seca y abdomen callado?', 'Electrocardiograma', 'Benzodiacepina', '¿Tricíclico posible? No darla', 'Dosis lenta con monitor']
    },
    {
      nombre: 'Anticoagulantes: qué revierte a cada uno', color: '#7a3d5a',
      definicion: 'Se revierte cuando el sangrado amenaza la vida o la cirugía no puede esperar. En lo demás suele bastar con suspender y comprimir.',
      criterios_dx: 'Preguntar cuál toma, la última dosis y si el riñón funciona. Esos tres datos deciden.',
      laboratorio: 'INR para warfarina y TTPa para heparina. Con anticoagulantes directos, un INR normal no descarta efecto.',
      tx_medico: 'Suspender, comprimir, transfundir si hace falta y buscar el sitio del sangrado.',
      tx_farmacologico: 'Warfarina: vitamina K, 10 mg por vena, con complejo protrombínico. Dabigatrán: idarucizumab, 5 g por vena en dos dosis. Apixabán o rivaroxabán: complejo protrombínico, 50 UI/kg en la hemorragia cerebral. Heparina: protamina, lenta, en 10 a 15 minutos.',
      criterios_tips: 'La vitamina K sola tarda horas. La protamina revierte solo en parte las heparinas de bajo peso y puede causar anafilaxia. Revertir expone a trombosis.',
      pronostico: 'El andexanet dejó de venderse en Estados Unidos en diciembre de 2025: la FDA consideró que sus riesgos, entre ellos la trombosis, superan el beneficio.',
      algoritmo: ['¿Amenaza la vida?', '¿Cuál y a qué hora?', 'Suspender y comprimir', 'Reversor específico', 'Repetir pruebas', 'Cuándo volver a anticoagular']
    },
    {
      nombre: 'Valproato, hierro y metales', color: '#5a6b2e',
      definicion: 'Son antídotos poco frecuentes. Conviene saber que existen y llamar a toxicología antes de darlos.',
      clinica: 'Valproato: somnolencia con amonio alto. Hierro: vómito, diarrea con sangre y choque. Talio: caída del pelo y dolor en los pies.',
      criterios_dx: 'Valproato: daño hepático o somnolencia. Hierro: datos de gravedad y hierro sérico alto. Metales: exposición más nivel en sangre u orina.',
      laboratorio: 'Amonio y valproato. Hierro sérico, gasometría y función hepática. Orina de 24 horas para arsénico y mercurio.',
      tx_medico: 'El carbón no atrapa hierro ni otros metales. Retirar la fuente de exposición.',
      tx_farmacologico: 'Valproato: carnitina, 100 mg/kg por vena y después un máximo de 3 g cada 8 horas. Talio o cesio: azul de Prusia. Arsénico, mercurio u oro: dimercaprol intramuscular. Hierro: deferoxamina, con la dosis que indique toxicología.',
      criterios_tips: 'En la intoxicación por plomo, el dimercaprol va antes que el edetato de calcio. Al revés, el plomo puede pasar al cerebro.',
      algoritmo: ['Sospechar', 'Tomar el nivel', 'Llamar a toxicología', 'Quelante según el metal']
    },
    {
      nombre: 'Después de la dosis: vigilar la recaída', color: '#3d6b6b',
      figura: 'duracion',
      modalLabels: { criterios_dx: 'Cuándo repetir' },
      definicion: 'Muchos antídotos duran menos que el tóxico. El paciente despierta, parece curado y vuelve a caer.',
      criterios_dx: 'Repetir o dejar infusión si vuelve el mismo signo que motivó la primera dosis.',
      laboratorio: 'Potasio tras los anticuerpos contra digoxina y con la insulina. Metahemoglobina tras el azul de metileno. Glucosa tras el octreotido.',
      tx_medico: 'Anotar la hora de la dosis y la hora hasta la que se debe vigilar. Entregarlo así al siguiente turno.',
      tx_farmacologico: 'Naloxona: de 20 a 90 minutos. Flumazenil: cerca de una hora. Con opioides o benzodiacepinas de acción larga puede hacer falta una infusión.',
      criterios_trasplante: 'Psiquiatría antes del alta si fue intencional. Toxicología si recae o si hay más de un tóxico.',
      criterios_tips: 'No dar el alta por una mejoría de minutos. Tampoco retirar el monitor justo después de la dosis.',
      algoritmo: ['Anotar la hora', '¿El tóxico dura más?', 'Vigilar el mismo signo', 'Repetir o infundir', 'Alta solo sin recaída']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El riesgo mayor está en las horas que siguen a la mejoría. Se vigila el efecto del tóxico y también el del antídoto.',
    parametros: [
      'Conciencia, respiración y saturación',
      'Pulso, presión y ritmo',
      'Electrocardiograma después de cada dosis: PR, QRS y QT',
      'Glucosa si recibió insulina, octreotido o una sulfonilurea',
      'Potasio si recibió anticuerpos, insulina o bicarbonato',
      'Lactato y gasometría',
      'Hora de cada dosis y hora en que deja de actuar'
    ],
    criterios_uci_general: 'Choque, arritmia, QRS ancho, convulsiones, coma, vía aérea en riesgo, insulina en dosis alta o antídoto en infusión.',
    criterios_tips_general: 'No sustituir el soporte por el antídoto, no mezclar antídotos sin una razón y no dar el alta en cuanto mejora.',
    criterios_trasplante_general: 'Centro de toxicología desde el inicio. Terapia intensiva si hay choque o arritmia. Psiquiatría si fue intencional.',
    prevencion: '<strong>En el hospital</strong>, revisar cada mes existencias y caducidad de los antídotos. <strong>Al alta</strong>, retirar de casa los fármacos sobrantes y explicar qué síntomas obligan a volver.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [2]: "In a small proportion (<2%) of toxins, antidotes have been identified"; "the antidote is only an adjunct to supportive treatment".
  'Antes del antídoto: sostener al paciente': { definicion: [2], epidemiologia: [2], criterios_dx: [2], laboratorio: [2, 3, 7], tx_medico: [2, 3], tx_farmacologico: [4], criterios_tips: [2] },
  // [19]: hidroxocobalamina, azul de metileno y Fab, 100 % de acuerdo.
  'Tabla rápida: tóxico y antídoto': { criterios_dx: [2, 3], dx_diferencial: [2], prevencion: [19] },
  // [2], tablas 2 y 3. Contraindicaciones del flumazenil: "unknown or mixed overdose, benzodiazepine tolerance, seizure disorders, or a prolonged QRS".
  'Antídotos que ya tienen su propio tema': { criterios_dx: [2], tx_farmacologico: [2], criterios_tips: [2] },
  // [2], tabla 1: 25 a 100 g; "should not be administered routinely"; lista de lo que no adsorbe. [3]: irrigación intestinal.
  'Carbón activado: útil pocas veces': { definicion: [2], criterios_dx: [2], dx_diferencial: [2], tx_medico: [3], tx_farmacologico: [2], criterios_tips: [2], pronostico: [2] },
  // [4], tablas 1 y 2 y texto (>12 ng/ml). [18]: calcio sin mejores resultados. [2]: nivel falso durante al menos 3 semanas.
  'Digoxina: anticuerpos Fab': { definicion: [2, 4], factores_riesgo: [4], criterios_dx: [4], laboratorio: [4], tx_medico: [4], tx_farmacologico: [4], tx_intervencionista: [4], criterios_tips: [2, 4, 18], pronostico: [4] },
  // [5]: cloruro 10-20 mL, gluconato 30-60 mL; 1 U/kg y 1 U/kg/h; hasta 10; atropina 0,5 mg; dopamina no; vasopresina sola no.
  'Calcioantagonistas: calcio e insulina': { definicion: [6], clinica: [6], criterios_dx: [5], laboratorio: [5, 6], dx_diferencial: [4, 6], tx_medico: [5], tx_farmacologico: [5], tx_intervencionista: [5], criterios_tips: [5], pronostico: [5] },
  // [6]: bolo de 1 U/kg y 0,5-1 U/kg/h; síntomas en 8 h o 24 h. [1]: glucagón 5-10 mg, "second-line treatment".
  'Betabloqueantes: insulina y glucagón': { definicion: [6], clinica: [6], criterios_dx: [6], laboratorio: [6, 7], dx_diferencial: [6], tx_medico: [1, 6], tx_farmacologico: [1, 6], criterios_tips: [1], pronostico: [1] },
  // [6]: <11,1 mmol/L, 25 g; rango de 6 a 12 mmol/L (108 a 216 mg/dL); glucosa cada 15-30 min y potasio cada 30; 16 %.
  'Insulina en dosis alta: cómo se vigila': { definicion: [5, 6], criterios_dx: [5, 6], laboratorio: [6], tx_medico: [6], tx_farmacologico: [5, 6], pronostico: [6] },
  // [7]: "trial of sodium bicarbonate therapy for any patient with wide QRS (>100 ms)"; 1-2 mEq/kg; pH >7,55; R en aVR de 3 mm.
  'QRS ancho: bicarbonato': { definicion: [7], criterios_dx: [7], laboratorio: [7], tx_farmacologico: [7, 9], criterios_tips: [2, 7, 15], pronostico: [7] },
  // [8]: 1,5 mL/kg y 0,25 mL/kg/min 30-60 min; dosis máximas. [1]: repetir una o dos veces; 10-12 mL/kg en 30 min.
  'Anestésico local: emulsión lipídica': { definicion: [2], factores_riesgo: [8], criterios_dx: [8], tx_medico: [8], tx_farmacologico: [1, 8], criterios_tips: [1, 5], prevencion: [8] },
  // [9]: 5 g en adultos; tiosulfato, máximo de 12,5 g. [2]: 12,5 g en 30 min. [1]: máximo de 10 g. [10]: mortalidad, pruebas alteradas, nitrito y humo.
  'Cianuro: hidroxocobalamina': { definicion: [1], criterios_dx: [10], laboratorio: [10], tx_farmacologico: [1, 2, 9], criterios_tips: [10], pronostico: [10] },
  // [11]: oxígeno sin importar la SpO2; COHb negativa no descarta; hiperbárica en 6 h, no tras 24 h; voto particular. [1]: 320 y 74 min.
  'Monóxido de carbono: oxígeno': { definicion: [1, 11], clinica: [11], criterios_dx: [11], laboratorio: [11], tx_medico: [11], tx_farmacologico: [1], tx_intervencionista: [11], criterios_tips: [11] },
  // [12]: 1-2 mg/kg en 5 min, no más de 7 mg/kg; 20 y 30 %; 10 % con comorbilidad; rebote hasta 18 h; G6PD e ISRS.
  'Metahemoglobinemia: azul de metileno': { definicion: [12], factores_riesgo: [9, 12], clinica: [12], criterios_dx: [12], laboratorio: [12], dx_diferencial: [12], tx_farmacologico: [9, 12], tx_intervencionista: [12], criterios_tips: [12], pronostico: [9, 12] },
  // [13]: 50-100 µg cada 6-12 h; "minimum of 12-h after the last octreotide dose"; ensayo de 40 pacientes. [1], tabla 1: misma dosis.
  'Sulfonilurea: octreotido': { definicion: [1, 13], criterios_dx: [13], laboratorio: [1], tx_medico: [13], tx_farmacologico: [1, 13], criterios_tips: [13], pronostico: [13] },
  // [14]: >20 mg/kg con convulsiones; 1 g/min; oral como alternativa. [1]: gramo por gramo; 5 g si no se conoce.
  'Isoniazida: piridoxina': { definicion: [1, 14], clinica: [14], criterios_dx: [14], laboratorio: [14], tx_farmacologico: [1, 14], criterios_tips: [14] },
  // [1]: 1-2 mg en 5 min y 0,5-1 mg cada 5 min. [15]: tricíclico, asistolia, atropina a la mano, 2299 pacientes. [9]: bloqueo, QT, epilepsia.
  'Anticolinérgicos: fisostigmina': { definicion: [1, 9], criterios_dx: [9], laboratorio: [9, 15], tx_farmacologico: [1, 15], criterios_tips: [9, 15], pronostico: [15] },
  // [16]: vitamina K 10 mg IV; idarucizumab 5 g en dos dosis; complejo 50 UI/kg en hemorragia intracraneal. [1]: protamina. [17]: andexanet.
  'Anticoagulantes: qué revierte a cada uno': { criterios_dx: [16], laboratorio: [1, 16], tx_medico: [16], tx_farmacologico: [1, 16], criterios_tips: [1, 16], pronostico: [17] },
  // [1]: carnitina 100 mg/kg y máximo de 3 g cada 8 h; azul de Prusia. [2], tabla 1: dimercaprol y orden con el edetato; el carbón no sirve en metales.
  // [3], tabla 4: hierro y deferoxamina, sin dosis.
  'Valproato, hierro y metales': { criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [2], tx_farmacologico: [1, 2, 3], criterios_tips: [2] },
  // [2]: naloxona 20-90 min; flumazenil 0,7-1 h; infusión si reaparece.
  'Después de la dosis: vigilar la recaída': { definicion: [2], criterios_dx: [2], laboratorio: [4, 6, 12, 13], tx_farmacologico: [2] }
};

export const estigmasTitulo = 'Signos que sugieren el antídoto';
export const estigmas = [
  { s: 'Pupilas como punta de alfiler', p: 'Opioide', desc: 'Con respiración lenta: ventilar y naloxona. Si además hay baba, sudor y diarrea, pensar en organofosforado.' },
  { s: 'Piel seca, roja y caliente', p: 'Anticolinérgico', desc: 'Con pupilas grandes y abdomen callado. Electrocardiograma antes de pensar en fisostigmina.' },
  { s: 'Sangre color chocolate', p: 'Metahemoglobinemia', desc: 'No se pone roja al contacto con el aire. Pedir cooximetría.' },
  { s: 'Hollín en nariz y boca', p: 'Humo de incendio', desc: 'Con coma o choque: monóxido y cianuro a la vez.' },
  { s: 'Glucosa alta con choque y pulso lento', p: 'Calcioantagonista', desc: 'En el betabloqueante la glucosa suele estar normal o baja.' },
  { s: 'Hipoglucemia que regresa', p: 'Sulfonilurea', desc: 'Vuelve tras cada ámpula de glucosa. Pensar en octreotido.' },
  { s: 'Convulsiones que no ceden', p: 'Isoniazida', desc: 'Preguntar por tratamiento de tuberculosis en casa. Falta piridoxina.' }
];

export const escalaRefs = {
  'Buscador de antídotos (calculadora disponible)': [1, 2],
  'Digoxina: cuántos viales (calculadora disponible)': [4],
  'Insulina en dosis alta (calculadora disponible)': [5, 6],
  'QRS ancho: bicarbonato (calculadora disponible)': [7],
  'Azul de metileno (calculadora disponible)': [12],
  'Emulsión lipídica al 20 % (calculadora disponible)': [1, 8]
};
export const escalaCalc = {
  'Buscador de antídotos (calculadora disponible)': 'buscadorAntidotos',
  'Digoxina: cuántos viales (calculadora disponible)': 'fabDigoxina',
  'Insulina en dosis alta (calculadora disponible)': 'insulinaDosisAlta',
  'QRS ancho: bicarbonato (calculadora disponible)': 'bicarbonatoQrs',
  'Azul de metileno (calculadora disponible)': 'azulMetileno',
  'Emulsión lipídica al 20 % (calculadora disponible)': 'emulsionLipidica'
};

export const compGroups = [
  { title: 'Lo primero', items: ['Antes del antídoto: sostener al paciente', 'Tabla rápida: tóxico y antídoto', 'Antídotos que ya tienen su propio tema', 'Carbón activado: útil pocas veces'] },
  { title: 'Corazón y presión', items: ['Digoxina: anticuerpos Fab', 'Calcioantagonistas: calcio e insulina', 'Betabloqueantes: insulina y glucagón', 'Insulina en dosis alta: cómo se vigila', 'QRS ancho: bicarbonato', 'Anestésico local: emulsión lipídica'] },
  { title: 'Oxígeno que no llega', items: ['Cianuro: hidroxocobalamina', 'Monóxido de carbono: oxígeno', 'Metahemoglobinemia: azul de metileno'] },
  { title: 'Cerebro y glucosa', items: ['Sulfonilurea: octreotido', 'Isoniazida: piridoxina', 'Anticolinérgicos: fisostigmina'] },
  { title: 'Sangre, metales y después', items: ['Anticoagulantes: qué revierte a cada uno', 'Valproato, hierro y metales', 'Después de la dosis: vigilar la recaída'] }
];

export const complicacionesIntro = 'Diecinueve fichas ordenadas por el problema que ves en el paciente. Todas las dosis son para adultos. Los antídotos con tema propio remiten a ese tema.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Qué lo provoca o lo favorece',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cuándo darlo',
  laboratorio: 'Laboratorio',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Antídoto y dosis',
  tx_intervencionista: 'Si no basta',
  criterios_uci: 'Terapia intensiva',
  criterios_tips: 'Errores que evitar',
  criterios_trasplante: 'A quién llamar',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Casi siempre se decide sin saber con certeza qué tomó. Sirven tres cosas: <strong>la exploración, el electrocardiograma y la glucosa</strong>. El nivel del tóxico rara vez llega a tiempo.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Reconocer' },
  { id: 'clasificacion', label: 'Buscador y dosis' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Paciente intoxicado', color: '#2f6b5a', target: 'definicion' },
  branches: [
    { title: 'Primero, sostener', sub: 'Vía aérea, presión, glucosa', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Electrocardiograma', sub: 'QRS mayor de 100 ms: bicarbonato', color: '#7a1f2e', target: 'diagnostico' },
      { title: 'Carbón', sub: 'Primera hora y despierto', color: '#4b4b4b', target: 'complicaciones' }
    ] },
    { title: '¿Tiene antídoto?', sub: 'Buscador por tóxico', color: '#2f6b5a', target: 'clasificacion', leaves: [
      { title: 'Corazón', sub: 'Fab, calcio, insulina', color: '#5a3a6b', target: 'complicaciones' },
      { title: 'Oxígeno', sub: 'Cianuro, monóxido, metahemoglobina', color: '#3a4f8c', target: 'complicaciones' },
      { title: 'Cerebro y glucosa', sub: 'Piridoxina, octreotido', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Después de la dosis', sub: 'Puede volver a caer', color: '#3d6b6b', target: 'seguimiento', leaves: [
      { title: 'Anotar la hora', sub: '¿Cuánto dura el tóxico?', color: '#3d5a73', target: 'seguimiento' }
    ] }
  ]
};

export const diagCites = { laboratorio: [4, 6, 10, 11], no_invasivos: [5, 7, 12] };
export const clasificacionCite = [2];
export const seguimientoCite = [2, 4, 6];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', NARANJA = '#a8562a', MORADO = '#5a3a6b';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const cuadro = (y, t, color, a, b) => `
  <rect x="6" y="${y}" width="468" height="76" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="76" rx="2" fill="${color}"/>
  <text x="22" y="${y + 22}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="22" y="${y + 44}" font-size="13.5" fill="var(--ink)">${a}</text>
  <text x="22" y="${y + 64}" font-size="13.5" fill="var(--ink)">${b}</text>`;
const par = (i, a, b) => `
  ${i % 2 ? '' : `<rect x="6" y="${50 + i * 30}" width="468" height="30" fill="var(--panel)"/>`}
  <text x="16" y="${70 + i * 30}" font-size="14" fill="var(--ink)">${a}</text>
  <text x="238" y="${70 + i * 30}" font-size="14" font-weight="700" fill="var(--ink)">${b}</text>`;
const cabeza = (x, w, t, color) => `
  <rect x="${x}" y="8" width="${w}" height="36" rx="7" fill="${color}"/>
  <text x="${x + w / 2}" y="31" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`;
const barra = (y, t, ancho, dura, color) => `
  <text x="8" y="${y}" font-size="14" font-weight="700" fill="var(--ink)">${t}</text>
  <rect x="8" y="${y + 8}" width="464" height="16" rx="5" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="8" y="${y + 8}" width="${ancho}" height="16" rx="5" fill="${color}"/>
  <text x="472" y="${y}" font-size="13.5" text-anchor="end" fill="var(--ink)">${dura}</text>`;

const PARES = [
  ['Opioide', 'Naloxona'], ['Organofosforado', 'Atropina'], ['Paracetamol', 'Acetilcisteína'], ['Metanol, etilenglicol', 'Fomepizol o etanol'],
  ['Digoxina', 'Anticuerpos Fab'], ['Calcioantagonista', 'Calcio e insulina'], ['Betabloqueante', 'Insulina, glucagón'], ['Tricíclico, QRS ancho', 'Bicarbonato'],
  ['Anestésico local', 'Emulsión lipídica'], ['Cianuro, humo', 'Hidroxocobalamina'], ['Monóxido de carbono', 'Oxígeno al 100 %'], ['Metahemoglobina', 'Azul de metileno'],
  ['Sulfonilurea', 'Octreotido'], ['Isoniazida', 'Piridoxina']
];

export const figuras = {
  'cuatro-formas': {
    titulo: 'Las cuatro formas de actuar',
    fuente: 'Adaptado de Chacko 2019 (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="cf-title cf-desc">
      <title id="cf-title">Cuatro formas en que actúa un antídoto</title>
      <desc id="cf-desc">Atrapa el tóxico: anticuerpos contra digoxina, hidroxocobalamina. Le quita su sitio: naloxona, fomepizol. Frena lo que produce: acetilcisteína, tiosulfato. Compensa el daño: atropina, piridoxina, insulina.</desc>
      ${caja(6, 58, 'Atrapa el tóxico', 'Anticuerpos Fab, hidroxocobalamina, lípidos', MORADO)}
      ${caja(72, 58, 'Le quita su sitio', 'Naloxona, flumazenil, fomepizol', AZUL)}
      ${caja(138, 58, 'Frena lo que produce', 'Acetilcisteína, tiosulfato', VERDE)}
      ${caja(204, 58, 'Compensa el daño', 'Atropina, piridoxina, insulina', NARANJA)}
    </svg>`
  },
  'tabla-rapida': {
    titulo: 'Tóxico y antídoto, de un vistazo',
    fuente: 'Chacko 2019 y Kobylarz 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 ${56 + PARES.length * 30}" role="img" aria-labelledby="tr-title tr-desc">
      <title id="tr-title">Tabla de tóxicos y sus antídotos</title>
      <desc id="tr-desc">${PARES.map(([a, b]) => `${a}: ${b}`).join('. ')}.</desc>
      ${cabeza(6, 222, 'Tóxico', ROJO)}
      ${cabeza(232, 242, 'Antídoto', '#2f6b5a')}
      ${PARES.map(([a, b], i) => par(i, a, b)).join('')}
    </svg>`
  },
  'digoxina': {
    titulo: 'Digoxina: cuántos viales',
    fuente: 'Andrews 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 288" role="img" aria-labelledby="dg-title dg-desc">
      <title id="dg-title">Dosis de anticuerpos contra digoxina según la gravedad</title>
      <desc id="dg-desc">Paro: 5 viales y otros 5 a los 30 minutos si no responde. Peligro sin paro, por arritmia ventricular, bloqueo alto, potasio mayor de 6,5 o hipotensión con daño: 1 o 2 viales y repetir. Sin peligro, con nivel mayor de 12 o síntomas molestos: nivel por peso por 0,005.</desc>
      ${cuadro(6, 'Paro', ROJO, '5 viales ya', 'Otros 5 a los 30 minutos si no responde')}
      ${cuadro(90, 'Peligro, sin paro', NARANJA, 'Arritmia, bloqueo, potasio mayor de 6,5 o choque', '1 o 2 viales; repetir según la respuesta')}
      ${cuadro(174, 'Sin peligro, muy alto o con síntomas', AMBAR, 'Nivel (ng/mL) × peso (kg) × 0,005', 'Redondear al vial de arriba')}
      <text x="8" y="276" font-size="13.5" fill="var(--ink)">Cada vial tiene 40 mg.</text>
    </svg>`
  },
  'calcioantagonistas': {
    titulo: 'Calcioantagonista con choque: el orden',
    fuente: 'St-Onge 2017 (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="ca-title ca-desc">
      <title id="ca-title">Escalones de tratamiento en la intoxicación por calcioantagonistas</title>
      <desc id="ca-desc">Primero, calcio, vasopresor e insulina de 1 unidad por kilo. Si no responde y contrae mal, subir la insulina hasta 10 unidades por kilo por hora. Después, emulsión lipídica. Al final, oxigenación extracorpórea si el choque es cardiogénico.</desc>
      ${caja(6, 58, '1. Calcio, vasopresor e insulina', 'Insulina: 1 U/kg y luego 1 U/kg por hora', AZUL)}
      ${caja(72, 58, '2. ¿Contrae mal y no responde?', 'Subir la insulina, hasta 10 U/kg por hora', AMBAR)}
      ${caja(138, 58, '3. Sigue en choque', 'Emulsión lipídica al 20 %', NARANJA)}
      ${caja(204, 58, '4. Choque cardiogénico refractario', 'Oxigenación extracorpórea, si está disponible', ROJO)}
    </svg>`
  },
  'gases': {
    titulo: 'Tres causas de oxígeno que no llega',
    fuente: 'Jüttner 2021, Jin 2025 y Cefalu 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 256" role="img" aria-labelledby="gs2-title gs2-desc">
      <title id="gs2-title">Diferencias entre cianuro, monóxido de carbono y metahemoglobinemia</title>
      <desc id="gs2-desc">Cianuro: humo con coma, choque y lactato muy alto; hidroxocobalamina. Monóxido: varias personas con dolor de cabeza y oxímetro que engaña; oxígeno al 100 por ciento. Metahemoglobina: cianosis que no cede y saturación cercana a 85; azul de metileno.</desc>
      ${cuadro(6, 'Cianuro', ROJO, 'Humo, coma o choque, lactato muy alto', 'Hidroxocobalamina, 5 g')}
      ${cuadro(90, 'Monóxido de carbono', NARANJA, 'Varios en casa con cefalea; el oxímetro engaña', 'Oxígeno al 100 % de inmediato')}
      ${cuadro(174, 'Metahemoglobina', AZUL, 'Azul que no cede con oxígeno, saturación de 85 %', 'Azul de metileno, 1 a 2 mg/kg')}
    </svg>`
  },
  'duracion': {
    titulo: 'Cuánto vigilar después',
    fuente: 'Chacko 2019, Andrews 2023, Gunaratne 2018 y Cefalu 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 256" role="img" aria-labelledby="du-title du-desc">
      <title id="du-title">Tiempo de vigilancia después de cada antídoto</title>
      <desc id="du-desc">Flumazenil: su efecto dura cerca de 1 hora. Naloxona: de 20 a 90 minutos. Anticuerpos contra digoxina: vigilar el potasio 6 horas. Octreotido: vigilar la glucosa al menos 12 horas. Azul de metileno: puede recaer hasta 18 horas.</desc>
      ${barra(20, 'Flumazenil: el efecto pasa', 26, 'cerca de 1 hora', ROJO)}
      ${barra(70, 'Naloxona: el efecto pasa', 39, '20 a 90 min', ROJO)}
      ${barra(120, 'Fab: vigilar el potasio', 155, '6 horas', AMBAR)}
      ${barra(170, 'Octreotido: vigilar la glucosa', 309, '12 horas o más', AZUL)}
      ${barra(220, 'Azul de metileno: puede recaer', 464, 'hasta 18 horas', MORADO)}
    </svg>`
  }
};
