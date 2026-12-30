// topics/terapias-reemplazo-renal-continuas/content.js - Terapia renal continua en el paciente crítico.
//
// Alcance: cuándo iniciar, qué modalidad, dosis, catéter, líquido a extraer, citrato y heparina, filtro que se coagula, electrolitos,
//   temperatura, nutrición, antibióticos y cuándo suspender.
//   Fuera, porque tienen su tema: causas y estadios de la lesión renal aguda, diálisis crónica, intoxicaciones y sepsis.
//
// Fuentes: [1] guía alemana y austriaca 2026, [2] KDIGO 2012, [3] guía china de citrato 2023, [4] consenso Delphi de citrato 2026,
//   [5] prescripción 2020, [6] momento de inicio 2021, [7] extracción neta 2019, [8] extracción neta 2023, [9] ensayo RELIEVE-AKI 2026,
//   [10] antimicrobianos 2020, [11] meropenem y piperacilina 2025, [12] vancomicina 2026, [13] electrolitos 2022,
//   [14] presiones del circuito 2026, [15] recirculación 2025, [16] hipotermia 2024, [17] temperatura e infección 2023, [18] nutrición 2025.
//
// Avisos de lectura:
//   - KDIGO 2012 sigue siendo la edición final vigente. El borrador de 2026 no se usa.
//   - Lesión cerebral: KDIGO sugiere la continua; [1] acepta otras si se cuida la osmolalidad. Se dicen las dos.
//   - Citrato: KDIGO y [3] lo ponen primero; [1] lo prefiere si hay riesgo de sangrado o el filtro dura poco, sin ventaja en mortalidad.
//   - Relación de calcio: [3] avisa desde 2.25 y subiendo; [4] habla de acumulación desde 2.5. No es prueba única.
//   - Extracción neta: los cortes de 1.01 y 1.75 mL/kg/h son observacionales. El ensayo [9] fue de factibilidad y no los confirma.
//   - Dosis de meropenem y piperacilina: simulación farmacocinética para el paciente sin orina con 20 a 25 mL/kg/h.
//   - Reglas de potasio y fósforo del líquido: protocolo de un centro, descrito en [13]. Prevenir con la bolsa y reponer por vena son dos cosas: el corte por vena (sintomas o <1 mg/dL) es de [19], una revision de cuidados intensivos en general, no de terapia continua.
export const meta = {
  id: 'terapias-reemplazo-renal-continuas',
  titulo: 'Terapias de reemplazo renal continuas',
  accent: '#35607a'
};

export const definicionText = `<p style="margin:0 0 14px;">Es una diálisis lenta, pensada para funcionar <strong>las 24 horas</strong>. Saca líquido y toxinas poco a poco, y por eso se prefiere en el paciente grave con presión inestable. No ha demostrado salvar más vidas que la hemodiálisis intermitente.</p>
<p style="margin:0 0 14px;">Se inicia por una <strong>urgencia que no cede</strong>: potasio, acidosis, líquido o uremia. Si no hay urgencia, iniciar antes no mejora la supervivencia.</p>
<p style="margin:0;">Ya conectado, tres cuidados. <strong>Dosis entregada de 20 a 25 mL/kg/h</strong>, no solo prescrita. <strong>Calcio total e iónico</strong> si usa citrato. <strong>Antibiótico con dosis inicial completa</strong>: quedarse corto es un riesgo real.</p>`;
export const definicionCite = [1, 2, 4];

export const bibliografia = [
  'Meersch-Dini M, Abu-Tair M, Bayer M, Brinkmann A, Bellmann R, Brunkhorst F, et al. Multidisciplinary guidelines on renal replacement therapy in intensive care medicine. Crit Care. 2026;30(1):46. doi:10.1186/s13054-025-05817-6',
  'Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO clinical practice guideline for acute kidney injury. Kidney Int Suppl. 2012;2(1):1-138.',
  'Liu SY, Xu SY, Yin L, Yang T, Jin K, Zhang QB, et al. Management of regional citrate anticoagulation for continuous renal replacement therapy: guideline recommendations from Chinese emergency medical doctor consensus. Mil Med Res. 2023;10(1):23. doi:10.1186/s40779-023-00457-9',
  'Jacobs R, Schneider A, Hoste E, Verbrugghe W, Bagshaw S, Bell M, et al. Metabolic complications of citrate anticoagulation in continuous renal replacement therapy (CRRT): a Delphi consensus on indications, monitoring and management. Crit Care. 2026;30(1). doi:10.1186/s13054-026-06066-x',
  'Karkar A, Ronco C. Prescription of CRRT: a pathway to optimize therapy. Ann Intensive Care. 2020;10(1):32. doi:10.1186/s13613-020-0648-y',
  'Cove ME, MacLaren G, Brodie D, Kellum JA. Optimising the timing of renal replacement therapy in acute kidney injury. Crit Care. 2021;25(1):184. doi:10.1186/s13054-021-03614-5',
  'Murugan R, Kerti SJ, Chang CH, Gallagher M, Clermont G, Palevsky PM, et al. Association of Net Ultrafiltration Rate With Mortality Among Critically Ill Adults With Acute Kidney Injury Receiving Continuous Venovenous Hemodiafiltration. JAMA Netw Open. 2019;2(6):e195418. doi:10.1001/jamanetworkopen.2019.5418',
  'Murugan R, Kashani K, Palevsky PM. Precision net ultrafiltration dosing in continuous kidney replacement therapy: a practical approach. Intensive Care Med Exp. 2023;11(1):83. doi:10.1186/s40635-023-00566-8',
  'Murugan R, Talisa V, Chang CH, Nikravangolsefid N, Singh W, Butcher BW, et al. Alternative net ultrafiltration rate strategies in acute kidney injury: a feasibility randomized clinical trial. Crit Care. 2026;30(1). doi:10.1186/s13054-026-06040-7',
  'Li L, Li X, Xia Y, Chu Y, Zhong H, Li J, et al. Recommendation of Antimicrobial Dosing Optimization During Continuous Renal Replacement Therapy. Front Pharmacol. 2020;11:786. doi:10.3389/fphar.2020.00786',
  'Roberts JA, Ulldemolins M, Liu X, Baptista JP, Bilgrami I, Boidin C, et al. Meropenem and piperacillin/tazobactam optimised dosing regimens for critically ill patients receiving renal replacement therapy. Intensive Care Med. 2025;51(9):1628-1640. doi:10.1007/s00134-025-08067-w',
  'Ulldemolins M, Lipman J, Liu X, Abdul-Aziz MH, Baptista JP, Bilgrami I, et al. Vancomycin optimised dosing regimens for critically ill patients receiving renal replacement therapy. Crit Care. 2026;30(1). doi:10.1186/s13054-026-06226-z',
  'Baeg SI, Lee K, Jeon J, Jang HR. Management for Electrolytes Disturbances during Continuous Renal Replacement Therapy. Electrolyte Blood Press. 2022;20(2):64-75. doi:10.5049/EBP.2022.20.2.64',
  'Hu Y, Hu Z, Li C, Yang X, Ge Y, Gong D. Prediction of filter clotting using longitudinal trends of circuit pressure parameters during continuous renal replacement therapy (CRRT): an exploratory study. Sci Rep. 2026;16(1). doi:10.1038/s41598-026-48433-2',
  'Neo SH, Liew ZH, Kaushik M. Access recirculation in continuous kidney replacement therapy with regional citrate anticoagulation: a case report and diagnostic insights. BMC Nephrol. 2025;26(1):642. doi:10.1186/s12882-025-04559-5',
  'Pornsirirat T, Kasemvilawan N, Pattanacharoenwong P, Arpibanwana S, Kondon H, Naorungroj T. Incidence of hypothermia in critically ill patients receiving continuous renal replacement therapy in Siriraj Hospital, Thailand. Acute Crit Care. 2024;39(3):379-389. doi:10.4266/acc.2024.00038',
  'Challener DW, Gao X, Tehranian S, Kashani KB, O\'Horo JC. Body temperature and infection in critically ill patients on continuous kidney replacement therapy. BMC Nephrol. 2023;24(1):161. doi:10.1186/s12882-023-03225-y',
  'Sinatra N, Maniaci A, Cuttone G, Senussi Testa T, Tutino S, Paternò DS, et al. Personalized Parenteral Nutrition in Critically Ill Patients Undergoing Continuous Renal Replacement Therapy: A Comprehensive Framework for Clinical Practice. J Pers Med. 2025;15(11):545. doi:10.3390/jpm15110545',
  'Geerse DA, Bindels AJ, Kuiper MA, Roos AN, Spronk PE, Schultz MJ. Treatment of hypophosphatemia in the intensive care unit: a review. Crit Care. 2010;14(4):R147. doi:10.1186/cc9215'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Todavía se puede esperar',
      tituloB: 'Terapia renal ahora',
      compensada: 'Urea o creatinina altas, sin urgencia. Potasio y acidosis que responden al tratamiento. Líquido que sale con diurético. La orina empieza a aumentar.',
      descompensada: 'Potasio de más de 6 que no baja. pH menor de 7.2 que no mejora. Edema pulmonar que no responde al diurético. Alteración de la conciencia por uremia.'
    },
    laboratorio: [
      { prueba: 'Potasio', utilidad: 'Cada 4 a 8 horas durante la terapia. Al inicio decide la urgencia.' },
      { prueba: 'Gasometría y lactato', utilidad: 'Acidosis antes de iniciar. Con citrato, un lactato que sube avisa de acumulación.' },
      { prueba: 'Calcio iónico y total', utilidad: 'Con citrato: iónico al menos cada 6 horas. Los dos juntos, a diario; cada 6 horas si el riesgo es alto.' },
      { prueba: 'Fósforo y magnesio', utilidad: 'Bajan con los días. El fósforo baja en hasta 65 % de los pacientes si el líquido no lo contiene.' },
      { prueba: 'Sodio', utilidad: 'Si inicia muy alto o muy bajo: vigilarlo seguido, para no corregir de más.' },
      { prueba: 'Niveles de antibiótico', utilidad: 'Betalactámicos, vancomicina y aminoglucósidos, donde se pueda.' }
    ],
    no_invasivos: [
      { metodo: 'Dosis entregada (efluente)', interpretacion: 'Lo que de verdad pasó por el filtro, con las pausas descontadas.', cutoff: '20 a 25 mL/kg/h' },
      { metodo: 'Líquido neto extraído', interpretacion: 'Lo que sale menos lo que entra por la vena.', cutoff: 'Zona de menor mortalidad: 1.01 a 1.75 mL/kg/h' },
      { metodo: 'Calcio total entre calcio iónico', interpretacion: 'Con citrato, busca acumulación. Los dos en mmol/L.', cutoff: 'Aviso: más de 2.25 y subiendo. Sospecha: 2.5 o más' },
      { metodo: 'Fracción de filtración', interpretacion: 'Qué tanto se espesa la sangre en el filtro.', cutoff: 'No pasar de 20 a 25 %' },
      { metodo: 'Prueba de furosemida', interpretacion: '1 mg/kg por vena, o 1.5 mg/kg si ya la usaba. Predice progresión; sola no obliga a iniciar.', cutoff: 'Menos de 200 mL en 2 horas' }
    ],
    imagen: [
      { modalidad: 'Ecografía para el catéter', hallazgos: 'Siempre al puncionar.' },
      { modalidad: 'Radiografía de tórax', hallazgos: 'Tras un catéter yugular o subclavio, antes de usarlo.' },
      { modalidad: 'Ecografía a pie de cama', hallazgos: 'Confirmar que sobra líquido antes de extraerlo, y repetirla durante la extracción.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Hay <strong>tres ritmos</strong>. Intermitente: 4 a 6 horas. Prolongada: 6 a 12 horas. Continua: 24 horas. La continua puede limpiar por <strong>difusión</strong> (hemodiálisis), por <strong>arrastre</strong> (hemofiltración) o por las dos (hemodiafiltración). En los estudios dan resultados similares.',
    escalas: [
      { nombre: '¿Iniciar ya la terapia renal? (calculadora disponible)', componentes: 'Potasio · pH · líquido · conciencia · horas con poca orina · BUN', formula: 'Guía 2026, KDIGO y ensayos de inicio.', interpretacion: 'Ahora, sin más demora o esperar vigilando.' },
      { nombre: 'Dosis entregada (calculadora disponible)', componentes: 'Efluente · peso · horas reales', formula: 'mL/h entre kg, por horas de funcionamiento entre 24.', interpretacion: 'Meta entregada: 20 a 25 mL/kg/h.' },
      { nombre: 'Líquido neto por hora (calculadora disponible)', componentes: 'Extracción · infusiones · peso', formula: '(Extracción - infusiones) / kg.', interpretacion: 'Más de 1.75 mL/kg/h se asoció con más muertes.' },
      { nombre: 'Acumulación de citrato (calculadora disponible)', componentes: 'Calcio total · calcio iónico · datos de alarma', formula: 'Calcio total / calcio iónico, en mmol/L.', interpretacion: '2.5 o más: sospechar, con el resto de los datos.' },
      { nombre: '¿Se puede suspender? (calculadora disponible)', componentes: 'Orina · diurético · potasio · pH · líquido', formula: 'Guía 2026.', interpretacion: 'Probar sin máquina o continuar.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Cuándo iniciar', color: '#35607a',
      definicion: 'Con peligro de vida, se inicia de inmediato. Sin él, se trata con medicinas y se vuelve a valorar.',
      epidemiologia: 'En los ensayos, de 38 a 49 % de quienes esperaron nunca necesitó la terapia. Iniciar antes no redujo la mortalidad.',
      criterios_dx: 'Potasio de más de 6, pH menor de 7.2, sobrecarga de líquido o uremia con alteración de la conciencia, si no ceden con tratamiento.',
      laboratorio: 'Potasio, gasometría y urea en serie. Importa la tendencia, no un valor aislado de urea o creatinina.',
      tx_medico: 'Preguntar primero si la terapia va de acuerdo con lo que el paciente quiere. Si no es urgente: tratar la causa y revalorar cada pocas horas. Una prueba de furosemida negativa ayuda a prever, no obliga a iniciar.',
      criterios_uci: 'No esperar sin límite. Tras 72 horas con poca orina o BUN de más de 112 mg/dL, aplazar hasta 140 se asoció con más muertes.',
      criterios_tips: 'No iniciar para «acelerar» la recuperación del riñón. Con inicio temprano hubo más dependencia de diálisis a 90 días (10.4 contra 6.0 %).',
      algoritmo: ['¿Peligro de vida?', 'Sí: iniciar ya', 'No: tratar y revalorar', '¿72 horas o BUN de más de 112?', 'No aplazar más']
    },
    {
      nombre: '¿Continua, prolongada o intermitente?', color: '#3d5a73',
      figura: 'ritmos',
      definicion: 'La mortalidad es similar. Se elige por la presión, la urgencia y lo que tu hospital hace bien.',
      epidemiologia: 'En 30 ensayos con 3,774 pacientes, la mortalidad fue casi igual con la continua que con la intermitente (riesgo relativo de 1.04).',
      criterios_dx: 'Presión inestable: continua o prolongada. Estable: cualquiera. El mismo paciente puede pasar de una a otra.',
      complementarios: 'En estudios sin sorteo, el riñón se recuperó más con la continua. Los ensayos no lo confirman.',
      tx_medico: 'Si no hay terapia continua, la prolongada de 6 a 12 horas es buena opción. No retrasar el tratamiento por esperar una máquina.',
      criterios_tips: 'No dejar en cama a un paciente solo por estar conectado. Puede movilizarse, incluso con catéter femoral.',
      algoritmo: ['¿Presión inestable?', 'Continua o prolongada', '¿Potasio que amenaza la vida?', 'Intermitente', 'Cambiar al mejorar']
    },
    {
      nombre: 'Situaciones que cambian la elección', color: '#6b4e7d',
      definicion: 'Cuatro casos en los que la modalidad sí importa: potasio muy alto, cerebro inflamado, intoxicación y sodio extremo.',
      criterios_dx: '<strong>Potasio que amenaza la vida:</strong> intermitente con flujo alto. <strong>Presión alta en el cráneo:</strong> KDIGO sugiere la continua. <strong>Sodio muy alto o muy bajo:</strong> la continua permite corregir despacio.',
      laboratorio: 'Con lesión cerebral: osmolalidad, sodio, urea y glucosa de forma regular. Lo que daña es el cambio rápido.',
      tx_medico: 'Potasio alto sin hemodiálisis disponible: continua con líquido sin potasio y dosis más alta al inicio. Dar calcio si hay cambios eléctricos.',
      tx_intervencionista: 'Intoxicación: suele preferirse la intermitente, porque limpia más rápido. Ver los temas Salicilatos y Alcoholes tóxicos.',
      dx_diferencial: 'Potasio que no baja con la máquina funcionando: destrucción de tejido, hemólisis, pausas o recirculación en el catéter.',
      criterios_tips: 'Rabdomiólisis: no iniciar para «limpiar» la mioglobina. Se inicia si hay lesión renal con indicación.',
      algoritmo: ['Potasio: intermitente', 'Cerebro: sin cambios bruscos', 'Tóxico: intermitente', 'Sodio: despacio', 'Revisar cada caso']
    },
    {
      nombre: 'Las modalidades', color: '#4b5a8a',
      figura: 'modos',
      definicion: 'Difusión: las toxinas pasan a un líquido del otro lado de la membrana. Arrastre: el agua sale a presión y se las lleva; se repone con líquido limpio.',
      complementarios: '<strong>HDVVC:</strong> difusión. <strong>HVVC:</strong> arrastre. <strong>HDFVVC:</strong> las dos. <strong>Ultrafiltración lenta:</strong> saca líquido y casi no limpia.',
      criterios_dx: 'Difusión y arrastre dan resultados similares, también en sepsis. Usar la que tu equipo domina.',
      tx_medico: 'El líquido debe llevar bicarbonato, no lactato, sobre todo en choque o falla hepática.',
      tx_intervencionista: 'Reposición antes del filtro: lo hace durar más, pero limpia menos. Después del filtro: limpia más y se coagula más.',
      criterios_tips: 'No usar más de 50 mL/kg/h para «limpiar» la sepsis: no mejora la supervivencia. No usar citrato en la ultrafiltración lenta.',
      algoritmo: ['¿Solo líquido?', 'Ultrafiltración lenta', '¿También toxinas?', 'La que domina el equipo', 'Bicarbonato siempre']
    },
    {
      nombre: 'Dosis', color: '#3f6b52',
      definicion: 'Es el líquido que sale por el filtro cada hora, dividido entre el peso. Se llama efluente.',
      criterios_dx: 'Entregar de 20 a 25 mL/kg/h. Para lograrlo, prescribir de 25 a 30, porque siempre hay pausas.',
      epidemiologia: 'Dosis de 35 a 40 no salvaron más vidas que 20 a 25 en dos ensayos grandes. Sí bajaron más el fósforo.',
      laboratorio: 'Urea, potasio y bicarbonato para ver si basta. Si no mejoran, revisar primero las horas reales de funcionamiento.',
      tx_medico: 'Revisar la dosis a diario. Sumar las pausas: filtro coagulado, estudios, quirófano, alarmas y cambio de bolsas.',
      criterios_tips: 'No subir la dosis si el problema son las pausas. Subirla saca más fósforo, potasio y antibiótico.',
      algoritmo: ['Prescribir 25 a 30', 'Contar horas reales', 'Entregar 20 a 25', 'Corregir las pausas', 'Revisar a diario']
    },
    {
      nombre: 'Catéter', color: '#8c2e3a',
      definicion: 'Catéter temporal de doble luz. Si no da flujo, falla todo lo demás: dosis, filtro y laboratorio.',
      criterios_dx: 'Orden de preferencia: yugular derecha, femoral, yugular izquierda y, al final, subclavia del lado dominante.',
      imagen: 'Ecografía al puncionar. Radiografía tras yugular o subclavia, antes de usarlo.',
      tx_intervencionista: 'Largo: yugular derecha 12 a 15 cm, yugular izquierda 15 a 20 cm, femoral 19 a 24 cm. La punta debe quedar en una vena grande.',
      dx_diferencial: 'Urea o potasio que no mejoran sin ninguna alarma: pensar en recirculación. La sangre limpia vuelve a entrar al circuito.',
      tx_medico: 'Con alarma de presión: revisar acodadura, posición del paciente y coágulos. Si no se corrige pronto, cambiarlo.',
      criterios_tips: 'No poner antibiótico en la piel ni sellos de antibiótico de rutina. No dejar la sangre detenida mientras suenan las alarmas.',
      algoritmo: ['Yugular derecha', 'Ecografía', 'Largo correcto', 'Radiografía', 'Vigilar flujo y presiones']
    },
    {
      nombre: 'Cuánto líquido sacar', color: '#8a6a2e',
      figura: 'liquido',
      definicion: 'Es lo que sale menos lo que entra por la vena. Se prescribe por kilo y por hora, como un fármaco.',
      epidemiologia: 'En 1,434 pacientes, sacar más de 1.75 mL/kg/h se asoció con más muertes que sacar menos de 1.01. No hay ensayos que prueben la causa.',
      criterios_dx: 'Extraer cuando ya está estable y de verdad le sobra líquido. Confirmarlo con ecografía u otro método.',
      complementarios: 'Ejemplo: la máquina saca 160 mL/h y recibe 80 mL/h por vena. Con 80 kg, el neto es 1 mL/kg/h.',
      tx_medico: 'Primero quitar sueros innecesarios y concentrar las infusiones. Empezar con 0.5 mL/kg/h y subir según tolere, por lo general entre 1 y 1.75.',
      clinica: 'Baja la presión o sube el vasopresor: el agua sale más rápido de lo que regresa a la sangre. Reducir o parar la extracción.',
      criterios_uci: 'Edema pulmonar que no responde: puede justificar una velocidad mayor, con vigilancia estrecha.',
      criterios_tips: 'No programar la extracción en mL/h sin ver el peso: 100 mL/h es 1 mL/kg/h con 100 kg, y 2 con 50 kg.',
      algoritmo: ['¿Le sobra líquido?', '¿Está estable?', 'Restar lo que entra', '1 a 1.75 mL/kg/h', 'Revalorar cada hora']
    },
    {
      nombre: 'Anticoagulación con citrato', color: '#2f6f73',
      figura: 'circuito',
      definicion: 'El citrato atrapa el calcio dentro del circuito y la sangre no se coagula ahí. Al volver, se repone el calcio y el paciente queda sin anticoagular.',
      epidemiologia: 'Frente a la heparina, menos sangrado (riesgo relativo de 0.32) y filtros que duran más. La mortalidad es igual.',
      criterios_dx: 'Preferirlo con riesgo de sangrado o filtros que duran poco. KDIGO lo sugiere como primera opción en la continua, si no hay contraindicación.',
      laboratorio: 'Calcio iónico del paciente: 0.9 a 1.1 mmol/L. Después del filtro: 0.25 a 0.35, hasta 0.40. Medir a los 30 minutos, luego cada 2 horas y, ya estable, cada 6.',
      tx_farmacologico: 'Inicio con ACD-A: mL/h = flujo de sangre (mL/min) por 1.8. Con 150 mL/min, 270 mL/h. Calcio por vía central, nunca periférica. Seguir el protocolo local.',
      tx_medico: 'Calcio posfiltro alto: subir el citrato. Calcio del paciente bajo: subir el calcio. Son dos perillas distintas.',
      dx_diferencial: 'Alcalosis: es lo más común; bajar el bicarbonato o subir el efluente. Sodio alto: pensar en citrato trisódico concentrado. Magnesio bajo: reponer.',
      criterios_uci: 'Calcio iónico menor de 0.8 mmol/L: bolo de calcio y subir la infusión.',
      criterios_tips: 'Si se detiene la terapia, detener también el citrato y el calcio. No usar líquido con calcio, salvo que el protocolo lo contemple.',
      algoritmo: ['Citrato antes del filtro', 'Medir posfiltro', 'Calcio al volver', 'Medir al paciente', 'Relación a diario']
    },
    {
      nombre: 'Acumulación de citrato', color: '#8c5a2e',
      definicion: 'El cuerpo no alcanza a metabolizar el citrato. El calcio queda atrapado: sube el total y baja el iónico.',
      epidemiologia: 'Es rara: cerca de 2 % en una serie de 1,059 pacientes, y 6 % con lactato de 4 mmol/L o más. En falla hepática, de 5 a 12 %.',
      factores_riesgo: ['Lactato alto que no baja: el dato que mejor predice', 'Falla hepática grave', 'Choque con mala perfusión'],
      criterios_dx: 'Relación de calcio total entre iónico de 2.5 o más, con calcio iónico bajo, más necesidad de calcio o acidosis. Más de 2.25 y subiendo ya es aviso.',
      laboratorio: 'Calcio total e iónico cada 6 horas si el riesgo es alto. Lactato y gasometría. Las pruebas hepáticas predicen mal.',
      tx_medico: 'Bajar el citrato: menos flujo de sangre o más efluente. Mejorar la perfusión. Reponer calcio según el iónico.',
      tx_farmacologico: 'Si persiste, suspender el citrato. Seguir sin anticoagulante o con heparina, según el sangrado.',
      dx_diferencial: 'Acidosis sin acumulación: falta bicarbonato o se pierde demasiado citrato. La relación de calcio será normal.',
      criterios_uci: 'Acidosis láctica grave que avanza, con choque y falla hepática: evitar el citrato.',
      criterios_tips: 'El choque o la falla hepática, solos, no lo prohíben: obligan a vigilar más. No interpretar la relación sin ver el iónico y la acidosis.',
      algoritmo: ['Relación de 2.25 y sube', '¿Iónico bajo o acidosis?', 'Bajar el citrato', '¿No cede?', 'Suspenderlo']
    },
    {
      nombre: 'Heparina, trombocitopenia o nada', color: '#7a3d4f',
      definicion: 'Tres salidas cuando no hay citrato: heparina, un inhibidor directo o trabajar sin anticoagulante.',
      criterios_dx: 'Sin anticoagulante: coagulopatía importante o falla hepática grave. Heparina: sin riesgo de sangrado. Si ya necesita anticoagulante por otra causa, usar el que esa causa requiere.',
      laboratorio: 'Heparina no fraccionada: TTPa entre 35 y 45 segundos y plaquetas en serie. La de bajo peso se acumula y requiere medir anti-Xa.',
      tx_farmacologico: 'Preferir la no fraccionada: dura menos y es más fácil de vigilar. Trombocitopenia por heparina: suspender toda heparina y usar argatrobán, 0.1 a 0.5 µg/kg/min en el crítico o con falla hepática.',
      tx_medico: 'Sin anticoagulante: buen catéter, reposición antes del filtro y evitar pausas.',
      criterios_tips: 'Ante sospecha de trombocitopenia por heparina, revisar también sellos y lavados del catéter. No usar heparina regional con protamina si hay riesgo de sangrado.',
      algoritmo: ['¿Puede citrato?', '¿Riesgo de sangrado?', 'Sin anticoagulante', '¿Sin riesgo?', 'Heparina no fraccionada']
    },
    {
      nombre: 'El filtro se coagula', color: '#a0522d',
      definicion: 'Es la causa más común de que la terapia se detenga antes de tiempo. Se pierde sangre y no se entrega la dosis.',
      factores_riesgo: ['Catéter que no da flujo', 'Anticoagulación insuficiente', 'Fracción de filtración de más de 20 a 25 %', 'Pausas por alarmas'],
      clinica: '<strong>Presión de entrada o de retorno fuera de rango:</strong> catéter o línea. <strong>Presión en el filtro que sube con las horas:</strong> se está tapando.',
      criterios_dx: 'La caída de presión en el filtro y la presión transmembrana suben con las horas. También cambian con el flujo: comparar con los mismos ajustes.',
      tx_medico: 'Revisar primero el catéter. Después bajar la fracción de filtración: más flujo de sangre, menos extracción, o reposición antes del filtro.',
      tx_farmacologico: 'Con citrato: calcio posfiltro de más de 0.40 mmol/L, subir el citrato. Sin anticoagulante: valorar citrato.',
      criterios_tips: 'No cambiar el filtro una y otra vez sin revisar el catéter. Si va a taparse, devolver la sangre antes de perderla.',
      algoritmo: ['¿Qué presión sube?', 'Catéter', 'Fracción de filtración', 'Anticoagulante', 'Cambio programado']
    },
    {
      nombre: 'Sodio, potasio y fósforo', color: '#5a6b2f',
      definicion: 'La máquina iguala la sangre con el líquido de las bolsas. Si no se cambia la bolsa, corrige de más.',
      epidemiologia: 'Fósforo bajo en hasta 65 % con líquido sin fósforo. Potasio bajo en hasta 24 %, a veces desde el primer día.',
      clinica: 'Fósforo bajo: debilidad para respirar, arritmias y un corazón que contrae peor.',
      criterios_dx: 'Fósforo, potasio, magnesio y calcio al menos a diario, y el potasio cada 4 a 8 horas.',
      laboratorio: 'Regla de un centro para el potasio de la bolsa: 4 mmol/L si el paciente tiene 4.5 o menos; 0 si tiene más de 5; entre los dos, 2 o 4.',
      tx_farmacologico: '<strong>Para prevenir</strong> (regla de un centro): bolsa con fosfato desde que el fósforo está en 3.5 mg/dL o menos. <strong>Por vena, para tratar</strong>: si hay síntomas o está en menos de 1 mg/dL. Un esquema es fosfato de sodio, 15 mmol en 4 horas, 2 o 3 veces al día. Medir fósforo y calcio antes de repetir.',
      tx_medico: 'Sodio muy bajo: bajar la dosis y pasar glucosa al 5 % por otra vía. Sodio muy alto: líquido con sodio 5 a 10 mmol/L menor que el del paciente.',
      criterios_tips: 'No dejar bolsas sin potasio cuando ya se corrigió. Límites de corrección del sodio: ver el tema Sodio, potasio y ácido-base.',
      algoritmo: ['Ver qué trae la bolsa', 'Medir seguido', 'Cambiar la bolsa', 'Reponer fósforo', 'Magnesio también']
    },
    {
      nombre: 'Frío, fiebre oculta y nutrición', color: '#5b6b7a',
      definicion: 'La sangre se enfría fuera del cuerpo y el filtro también saca nutrientes. Las dos cosas pasan sin alarma.',
      epidemiologia: 'En un estudio, 23.7 % bajó de 36 °C el primer día, unas 3 horas después de iniciar.',
      factores_riesgo: ['Más de 70 años', 'Peso bajo', 'Dosis alta', 'Balance muy positivo el día previo'],
      criterios_dx: 'La temperatura normal no descarta infección: en 587 pacientes conectados fue igual con infección y sin ella.',
      laboratorio: 'Ante un deterioro sin fiebre, buscar infección igual: cultivos y revisión de los catéteres. No esperar los 38 °C.',
      tx_medico: 'Usar el calentador del equipo y mantas. Proteína: una meta práctica es cerca de 2 g/kg al día. Se pierden de 14 a 22 g de aminoácidos diarios.',
      tx_farmacologico: 'Vitaminas hidrosolubles y oligoelementos: se pierden y suelen reponerse, por ejemplo tiamina 100 mg al día. Contar las calorías del citrato y del propofol.',
      criterios_tips: 'No restringir la proteína para «cuidar el riñón» en el paciente conectado.',
      algoritmo: ['Medir temperatura', 'Calentar', 'Buscar infección sin fiebre', 'Proteína alta', 'Vitaminas']
    },
    {
      nombre: 'Antibióticos', color: '#4f3d7a',
      definicion: 'Dos errores opuestos: ajustar como si no hubiera riñón y quedarse corto, o no revisar la dosis y acumular.',
      epidemiologia: 'De 20 a 50 % queda con niveles bajos con las dosis habituales. Con piperacilina, niveles de más de 96 mg/L se asociaron con más muertes.',
      criterios_dx: 'La dosis depende de tres cosas: orina que queda, dosis de la máquina y horas reales. Si una cambia, se vuelve a calcular.',
      laboratorio: 'Niveles de betalactámicos, vancomicina y aminoglucósidos. Vancomicina: área bajo la curva de 400 a menos de 700.',
      tx_farmacologico: 'Primera dosis completa, sin reducir. Sin orina y con 20 a 25 mL/kg/h, en infusión continua: meropenem 2 g al día, o piperacilina con tazobactam 8/1 a 10/1.25 g al día.',
      complementarios: 'No suelen requerir cambio: ceftriaxona, linezolid, moxifloxacino, clindamicina, tigeciclina, voriconazol, caspofungina y anfotericina B.',
      tx_medico: 'Betalactámicos en infusión larga o continua. Avisar a farmacia si la máquina se detiene varias horas o si vuelve la orina.',
      criterios_tips: 'No usar la columna de «depuración menor de 10»: no es lo mismo que estar conectado. No olvidar cambiar la dosis al suspender la terapia.',
      algoritmo: ['Primera dosis completa', 'Orina residual', 'Dosis de la máquina', 'Infusión larga', 'Medir niveles']
    },
    {
      nombre: 'Cuándo suspender', color: '#3f6b52',
      definicion: 'Se suspende cuando el riñón ya alcanza, o cuando seguir ya no va de acuerdo con las metas del paciente.',
      criterios_dx: 'Orina espontánea de 300 a 600 mL al día orienta a probar. Con 400 o más, cerca de 80 % de éxito. Con diurético se necesitan unos 2,300 mL para predecir lo mismo.',
      laboratorio: 'Antes de probar: potasio de 5.5 o menos, pH de 7.3 o más y sin sobrecarga de líquido.',
      tx_medico: 'Suspender y vigilar. Si en 7 días hay que volver a conectar, fue un intento fallido, no un error. Si solo falta tiempo, pasar a intermitente.',
      tx_farmacologico: 'Los diuréticos aumentan la orina, pero no la recuperación del riñón. Usarlos solo para manejar el líquido.',
      criterios_tips: 'No suspender solo porque bajó la creatinina: la baja la máquina. No olvidar ajustar los antibióticos ese día.',
      criterios_trasplante: 'Nefrología al alta si no recuperó su función. Si no va de acuerdo con sus metas: cuidados paliativos y retiro planeado.',
      algoritmo: ['¿Orina de 400 mL?', 'Corregir potasio, pH y líquido', 'Suspender', 'Vigilar 7 días', 'Ajustar fármacos']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Lista breve para el pase de visita con un paciente conectado. Casi todo lo que sale mal se ve en estos datos.',
    parametros: [
      'Horas que funcionó en las últimas 24 y dosis entregada',
      'Balance de líquido, vasopresor y presión',
      'Potasio, sodio, fósforo, magnesio y bicarbonato',
      'Con citrato: calcio iónico, calcio total y lactato',
      'Presiones del circuito y horas del filtro',
      'Temperatura y sitio del catéter',
      'Antibióticos: dosis según la máquina de hoy',
      'Orina: ¿ya se puede probar sin la terapia?'
    ],
    criterios_uci_general: 'Calcio iónico menor de 0.8 mmol/L. Relación de calcio de 2.5 o más con acidosis. Presión que cae al extraer. Potasio que sube pese a la máquina.',
    criterios_tips_general: 'No perseguir la dosis sin contar las pausas. No dejar la misma bolsa todo el día sin ver el potasio. No confiar en la temperatura para descartar infección.',
    criterios_trasplante_general: 'Revisar cada día si la terapia sigue de acuerdo con las metas del paciente. Nefrología al alta de terapia intensiva.',
    prevencion: '<strong>Pausas:</strong> agrupar estudios y procedimientos. <strong>Filtro:</strong> buen catéter y poca hemoconcentración. <strong>Fósforo:</strong> cambiar a bolsa con fosfato antes de que falte. <strong>Fármacos:</strong> revisar dosis cuando algo cambie.'
  }
};

export const compCites = {
  'Cuándo iniciar': { definicion: [1, 2], epidemiologia: [1, 6], criterios_dx: [1], laboratorio: [1, 2], tx_medico: [1, 6], criterios_uci: [1, 6], criterios_tips: [1] },
  '¿Continua, prolongada o intermitente?': { definicion: [1, 2], epidemiologia: [1], criterios_dx: [1, 2], complementarios: [1], tx_medico: [1], criterios_tips: [1] },
  'Situaciones que cambian la elección': { criterios_dx: [1, 2, 13], laboratorio: [1], tx_medico: [13], tx_intervencionista: [2], dx_diferencial: [13], criterios_tips: [1] },
  'Las modalidades': { complementarios: [2, 3], criterios_dx: [1], tx_medico: [2], tx_intervencionista: [1], criterios_tips: [1, 3, 5] },
  'Dosis': { definicion: [5], epidemiologia: [1, 5], criterios_dx: [2, 5], laboratorio: [13], tx_medico: [2, 5], criterios_tips: [5] },
  'Catéter': { definicion: [5], criterios_dx: [2, 5], imagen: [2], tx_intervencionista: [2], dx_diferencial: [15], tx_medico: [5], criterios_tips: [2, 5] },
  'Cuánto líquido sacar': { definicion: [8], epidemiologia: [7, 9], criterios_dx: [8], complementarios: [8], tx_medico: [8, 9], clinica: [8], criterios_uci: [8], criterios_tips: [8] },
  'Anticoagulación con citrato': { definicion: [3, 5], epidemiologia: [1], criterios_dx: [1, 2], laboratorio: [3, 4], tx_farmacologico: [3], tx_medico: [3], dx_diferencial: [3, 4], criterios_uci: [3], criterios_tips: [4] },
  'Acumulación de citrato': { definicion: [4], epidemiologia: [1, 4], factores_riesgo: [4], criterios_dx: [3, 4], laboratorio: [3, 4], tx_medico: [3, 4], tx_farmacologico: [4], dx_diferencial: [3, 4], criterios_uci: [1], criterios_tips: [1, 4] },
  'Heparina, trombocitopenia o nada': { criterios_dx: [2, 4], laboratorio: [2, 5], tx_farmacologico: [1], tx_medico: [1, 5], criterios_tips: [2] },
  'El filtro se coagula': { definicion: [5], factores_riesgo: [5], clinica: [5, 14], criterios_dx: [14], tx_medico: [1, 5], tx_farmacologico: [3, 4] },
  'Sodio, potasio y fósforo': { epidemiologia: [13], clinica: [13], criterios_dx: [13], laboratorio: [13], tx_farmacologico: [13, 19], tx_medico: [13] },
  'Frío, fiebre oculta y nutrición': { definicion: [16, 18], epidemiologia: [16], factores_riesgo: [16], criterios_dx: [17], laboratorio: [17], tx_medico: [18], tx_farmacologico: [18] },
  'Antibióticos': { epidemiologia: [1], criterios_dx: [1, 11, 12], laboratorio: [1, 12], tx_farmacologico: [1, 11], complementarios: [10], tx_medico: [1, 11] },
  'Cuándo suspender': { definicion: [2], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 2] }
};

export const estigmasTitulo = 'Lo que te dicen en el turno';
export const estigmas = [
  { s: '«Le subo el calcio y el iónico no sube»', p: 'Acumulación de citrato', desc: 'Pedir calcio total, lactato y gasometría ahora.' },
  { s: '«Es el tercer filtro del día»', p: 'Catéter que no da flujo', desc: 'Revisar el catéter antes de cambiar el anticoagulante.' },
  { s: '«Le bajó la presión desde que subimos la extracción»', p: 'Extracción demasiado rápida', desc: 'Reducirla y calcular el neto por kilo.' },
  { s: '«La máquina funciona bien, pero el potasio no baja»', p: 'Recirculación, pausas o tejido que se destruye', desc: 'Contar horas reales y revisar el catéter.' },
  { s: '«No tiene fiebre, pero lo veo peor»', p: 'Infección oculta por el circuito', desc: 'Cultivos sin esperar la fiebre.' },
  { s: '«No logramos quitarle el ventilador»', p: 'Fósforo bajo', desc: 'Medirlo y reponerlo.' }
];

export const escalaRefs = {
  '¿Iniciar ya la terapia renal? (calculadora disponible)': [1, 2, 6],
  'Dosis entregada (calculadora disponible)': [2, 5],
  'Líquido neto por hora (calculadora disponible)': [7, 8],
  'Acumulación de citrato (calculadora disponible)': [3, 4],
  '¿Se puede suspender? (calculadora disponible)': [1]
};
export const escalaCalc = {
  '¿Iniciar ya la terapia renal? (calculadora disponible)': 'trcInicio',
  'Dosis entregada (calculadora disponible)': 'trcDosis',
  'Líquido neto por hora (calculadora disponible)': 'trcNeto',
  'Acumulación de citrato (calculadora disponible)': 'trcCitrato',
  '¿Se puede suspender? (calculadora disponible)': 'trcSuspender'
};
export const compGroups = [
  { title: 'Decidir', items: ['Cuándo iniciar', '¿Continua, prolongada o intermitente?', 'Situaciones que cambian la elección'] },
  { title: 'Prescribir', items: ['Las modalidades', 'Dosis', 'Catéter', 'Cuánto líquido sacar'] },
  { title: 'Que no se coagule', items: ['Anticoagulación con citrato', 'Acumulación de citrato', 'Heparina, trombocitopenia o nada', 'El filtro se coagula'] },
  { title: 'Vigilar y terminar', items: ['Sodio, potasio y fósforo', 'Frío, fiebre oculta y nutrición', 'Antibióticos', 'Cuándo suspender'] }
];

export const complicacionesIntro = 'Quince fichas en cuatro grupos. Si solo hay tiempo para tres: cuándo iniciar, acumulación de citrato y antibióticos.';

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
export const diagnosticoIntro = 'Primero, si hay una urgencia que ya no cede con medicinas. En quien ya está conectado: horas reales, calcio, potasio y fósforo.';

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
  root: { title: 'Lesión renal aguda en terapia intensiva', color: '#35607a', target: 'definicion' },
  branches: [
    { title: '¿Iniciar?', sub: 'Urgencia que no cede', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Sí', sub: 'Potasio, pH, líquido, uremia', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'No', sub: 'Tratar y revalorar', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Prescribir', sub: 'Entregar 20 a 25 mL/kg/h', color: '#35607a', target: 'clasificacion', leaves: [
      { title: 'Citrato', sub: 'Calcio total e iónico', color: '#2f6f73', target: 'complicaciones' },
      { title: 'Líquido neto', sub: 'Por kilo y por hora', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Cada día', sub: 'Fósforo, dosis y fármacos', color: '#5a6b2f', target: 'seguimiento', leaves: [
      { title: 'Antibiótico', sub: 'Primera dosis completa', color: '#4f3d7a', target: 'complicaciones' },
      { title: '¿Suspender?', sub: 'Orina de 400 mL al día', color: '#3f6b52', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1], laboratorio: [1, 3, 4, 13], no_invasivos: [1, 2, 3, 4, 5, 7], imagen: [2, 8] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [1, 3, 4, 5, 13, 17];
export const figurasDefinicion = ['ritmos'];
export const figurasClasificacion = ['modos'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', TURQ = '#2f6f73';
export const figuras = {
  'ritmos': {
    titulo: 'Tres ritmos para el mismo trabajo',
    fuente: 'Guía alemana y austriaca 2026 y KDIGO 2012 (dibujo propio).',
    html: `<svg viewBox="0 0 480 252" role="img" aria-labelledby="trc-r-t trc-r-d">
      <title id="trc-r-t">Tres ritmos para el mismo trabajo</title>
      <desc id="trc-r-d">Intermitente, de 4 a 6 horas: potasio que amenaza la vida, tóxicos y paciente estable. Prolongada, de 6 a 12 horas: presión inestable cuando no hay continua. Continua, 24 horas: presión inestable o cerebro inflamado.</desc>
      ${[['Intermitente', '4 a 6 horas', 'Potasio grave, tóxicos, estable', 6 / 24, ROJO], ['Prolongada', '6 a 12 horas', 'Inestable, si no hay continua', 12 / 24, AMBAR], ['Continua', '24 horas', 'Inestable o cerebro inflamado', 1, AZUL]].map(([n, h, u, p, c], i) => `
      <text x="10" y="${24 + i * 76}" font-size="16" font-weight="700" fill="var(--ink)">${n}</text>
      <text x="470" y="${24 + i * 76}" font-size="14.5" fill="var(--ink-dim)" text-anchor="end">${h}</text>
      <rect x="10" y="${32 + i * 76}" width="460" height="14" rx="7" fill="var(--line)" opacity=".5"/>
      <rect x="10" y="${32 + i * 76}" width="${460 * p}" height="14" rx="7" fill="${c}"/>
      <text x="10" y="${66 + i * 76}" font-size="14" fill="var(--ink-dim)">${u}</text>`).join('')}
      <text x="240" y="244" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">La mortalidad es similar en las tres</text>
    </svg>`
  },
  'modos': {
    titulo: 'Difusión y arrastre',
    fuente: 'Dibujo propio, esquemático.',
    html: `<svg viewBox="0 0 480 270" role="img" aria-labelledby="trc-m-t trc-m-d">
      <title id="trc-m-t">Difusión y arrastre</title>
      <desc id="trc-m-d">En la difusión, las toxinas cruzan la membrana hacia un líquido que corre en sentido contrario. En el arrastre, el agua sale a presión y se lleva las toxinas; después se repone con líquido limpio.</desc>
      <line x1="240" y1="8" x2="240" y2="262" stroke="var(--line)" stroke-width="2"/>
      ${[[0, 'Difusión', 'Pasan por diferencia', 'de concentración'], [240, 'Arrastre', 'El agua las empuja;', 'luego se repone']].map(([x, t, a, b]) => `
      <text x="${x + 120}" y="26" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      <rect x="${x + 30}" y="44" width="80" height="150" rx="8" fill="${ROJO}" fill-opacity=".16" stroke="${ROJO}" stroke-width="1.5"/>
      <rect x="${x + 130}" y="44" width="80" height="150" rx="8" fill="${AZUL}" fill-opacity=".14" stroke="${AZUL}" stroke-width="1.5"/>
      <line x1="${x + 120}" y1="44" x2="${x + 120}" y2="194" stroke="var(--ink)" stroke-width="3" stroke-dasharray="7 6"/>
      <text x="${x + 70}" y="64" font-size="14" fill="var(--ink)" text-anchor="middle">sangre</text>
      <text x="${x + 170}" y="64" font-size="14" fill="var(--ink)" text-anchor="middle">líquido</text>
      <text x="${x + 120}" y="222" font-size="14" fill="var(--ink-dim)" text-anchor="middle">${a}</text>
      <text x="${x + 120}" y="242" font-size="14" fill="var(--ink-dim)" text-anchor="middle">${b}</text>`).join('')}
      ${[[50, 90], [78, 104], [56, 126], [88, 140], [62, 164], [90, 176], [158, 112], [180, 150]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="${AMBAR}"/>`).join('')}
      <path d="M100 122 L144 122 M136 116 L146 122 L136 128" fill="none" stroke="${AMBAR}" stroke-width="2.5"/>
      ${[92, 128, 164].map(y => `<path d="M300 ${y} L420 ${y} M408 ${y - 8} L422 ${y} L408 ${y + 8}" fill="none" stroke="${AZUL}" stroke-width="6" stroke-opacity=".75"/><circle cx="330" cy="${y}" r="5" fill="${AMBAR}"/><circle cx="388" cy="${y}" r="5" fill="${AMBAR}"/>`).join('')}
    </svg>`
  },
  'circuito': {
    titulo: 'Citrato a la entrada, calcio a la salida',
    fuente: 'Guía china 2023 y consenso de 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="trc-c-t trc-c-d">
      <title id="trc-c-t">Citrato a la entrada, calcio a la salida</title>
      <desc id="trc-c-d">La sangre sale del paciente y recibe citrato antes del filtro. Después del filtro, el calcio iónico debe estar entre 0.25 y 0.35 milimoles por litro, hasta 0.40. Antes de volver al paciente se repone calcio. En el paciente, el calcio iónico debe estar entre 0.9 y 1.1.</desc>
      <path d="M120 96 L330 96" fill="none" stroke="${ROJO}" stroke-width="5"/>
      <path d="M330 232 L120 232" fill="none" stroke="${ROJO}" stroke-width="5" stroke-dasharray="10 5"/>
      <path d="M262 86 L278 96 L262 106 M222 222 L206 232 L222 242" fill="none" stroke="${ROJO}" stroke-width="3"/>
      <rect x="10" y="80" width="110" height="168" rx="12" fill="${AMBAR}" fill-opacity=".14" stroke="${AMBAR}" stroke-width="2"/>
      <text x="65" y="118" font-size="15.5" font-weight="700" fill="var(--ink)" text-anchor="middle">Paciente</text>
      <text x="65" y="156" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Calcio iónico</text>
      <text x="65" y="178" font-size="16" font-weight="700" fill="${VERDE}" text-anchor="middle">0.9 a 1.1</text>
      <text x="65" y="198" font-size="13" fill="var(--ink-dim)" text-anchor="middle">mmol/L</text>
      <rect x="330" y="80" width="140" height="168" rx="12" fill="${AZUL}" fill-opacity=".14" stroke="${AZUL}" stroke-width="2"/>
      <text x="400" y="118" font-size="15.5" font-weight="700" fill="var(--ink)" text-anchor="middle">Filtro</text>
      <text x="400" y="156" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Calcio al salir</text>
      <text x="400" y="178" font-size="16" font-weight="700" fill="${ROJO}" text-anchor="middle">0.25 a 0.35</text>
      <text x="400" y="198" font-size="13" fill="var(--ink-dim)" text-anchor="middle">hasta 0.40</text>
      <path d="M180 48 L180 88 M173 78 L180 90 L187 78" fill="none" stroke="${TURQ}" stroke-width="3.5"/>
      <text x="180" y="38" font-size="15.5" font-weight="700" fill="var(--ink)" text-anchor="middle">Citrato</text>
      <path d="M180 278 L180 242 M173 252 L180 240 L187 252" fill="none" stroke="${VERDE}" stroke-width="3.5"/>
      <text x="180" y="295" font-size="15.5" font-weight="700" fill="var(--ink)" text-anchor="middle">Calcio</text>
      <text x="225" y="160" font-size="14" fill="var(--ink)" text-anchor="middle">Dentro no coagula.</text>
      <text x="225" y="180" font-size="14" fill="var(--ink)" text-anchor="middle">El paciente, normal.</text>
    </svg>`
  },
  'liquido': {
    titulo: 'Líquido neto que se saca por hora',
    fuente: 'Estudio de 2019 en 1,434 pacientes (dibujo propio). Datos observacionales.',
    html: `<svg viewBox="0 0 480 180" role="img" aria-labelledby="trc-l-t trc-l-d">
      <title id="trc-l-t">Líquido neto que se saca por hora</title>
      <desc id="trc-l-d">Menos de 1.01 mililitros por kilo por hora: lento. De 1.01 a 1.75: la zona de menor mortalidad en los estudios. Más de 1.75: asociado con más muertes.</desc>
      <rect x="20" y="50" width="140" height="42" fill="${AMBAR}"/><rect x="160" y="50" width="140" height="42" fill="${VERDE}"/><rect x="300" y="50" width="160" height="42" fill="${ROJO}"/>
      <text x="90" y="36" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Lento</text>
      <text x="230" y="36" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Zona útil</text>
      <text x="380" y="36" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Más muertes</text>
      <text x="160" y="114" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">1.01</text>
      <text x="300" y="114" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">1.75</text>
      <text x="410" y="114" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">mL/kg/h</text>
      <text x="240" y="146" font-size="14" fill="var(--ink)" text-anchor="middle">Con 70 kg: de 71 a 122 mL netos por hora</text>
      <text x="240" y="168" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Falta un ensayo que confirme estos cortes</text>
    </svg>`
  }
};
