// topics/convulsiones-embarazo/content.js - Convulsiones y embarazo (Salud de la Mujer y Embarazo, módulo 140).
// Fuentes, leídas en los pasajes que se citan (los números son los de bibliografia[]):
//   [1] Guía AAN/AES/SMFM 2024: las 6 recomendaciones, la tabla de prevalencia de malformaciones por
//       fármaco, el folato, la vigilancia fetal y la mortalidad materna.
//   [2] MONEAD en NEJM 2020: la frecuencia de crisis no sube, pero la dosis se cambia en el 74 %.
//   [3] MONEAD en JAMA Neurol 2022: cuánto cae la concentración de cada fármaco durante el embarazo.
//   [4] Voinescu 2022: qué epilepsias empeoran (focal, frontal, politerapia, no libre de crisis).
//   [5] MacDonald 2015: mortalidad y morbilidad en la hospitalización del parto.
//   [6] Birnbaum 2020: concentraciones en el lactante amamantado.
//   [7] Meador 2020 (MONEAD): pérdida fetal y malformaciones frente a embarazadas sin epilepsia.
//   [8] Madley-Dowd 2024: neurodesarrollo del expuesto a topiramato y carbamazepina.
//   [9] Shaikh 2021: encefalopatía posterior reversible en la eclampsia.
//  [10] Revisión de alcance 2025: parto, vitamina K, puerperio y lactancia.
//  [11] US MEC 2024 (CDC): anticoncepción con antiepilépticos inductores y con lamotrigina.
//  [12] ACOG Practice Bulletin 222: el lado hipertensivo del diferencial de la convulsión.
// Lo que el tema resuelve así:
//   - El eje es el fármaco: el embarazo casi nunca empeora las crisis [2], pero la elección del
//     antiepiléptico decide el riesgo del niño [1], y esa decisión se toma antes de concebir.
//   - La tabla de prevalencia de [1] se convierte en calculadora y en figura, porque es lo que
//     el residente necesita tener a la mano en la consulta.
//   - La segunda mitad es farmacocinética: los niveles caen [3] y hay que subir la dosis, luego
//     bajarla rápido en el puerperio [10], que es donde aparece la toxicidad.
//   - La eclampsia y el magnesio viven en `complicaciones-embarazo`, y la clasificación de las
//     crisis y el manejo general del estado epiléptico en `estado-epileptico`: aquí solo se
//     nombran y se enlaza lo que cambia por el embarazo.

export const meta = {
  id: 'convulsiones-embarazo',
  titulo: 'Convulsiones y embarazo',
  accent: '#6b4f9a'
};

export const definicionText = `<p style="margin:0 0 14px;">Una mujer con epilepsia que quiere embarazarse plantea <strong>una sola pregunta grande</strong>: con qué fármaco, y a qué dosis, va a llegar al embarazo. Casi todo lo demás se desprende de ahí.</p>
<p style="margin:0 0 14px;">La buena noticia es firme: <strong>más del 80 % de estas mujeres no tiene más crisis por estar embarazada</strong>, y si llega libre de crisis lo más probable es que siga libre. La mala noticia también lo es: <strong>el valproato multiplica por tres o cuatro el riesgo de malformación mayor</strong> y baja el cociente intelectual del niño, y ese daño ya está hecho cuando la paciente llega con una prueba de embarazo positiva.</p>
<p style="margin:0;">De ahí la regla que ordena el tema: <strong>la decisión se toma antes de concebir</strong>, porque más de dos tercios de estos embarazos no son planeados. Y su reverso: <strong>una vez embarazada no se retira ni se cambia un fármaco que está controlando crisis tónico-clónicas</strong>. Hacerlo duplicó las crisis en el registro europeo sin quitar el riesgo, que ya ocurrió.</p>`;
export const definicionCite = [1, 2];

export const bibliografia = [
  'Pack AM, Oskoui M, Williams Roberson S, et al. Teratogenesis, perinatal, and neurodevelopmental outcomes after in utero exposure to antiseizure medication: practice guideline from the American Academy of Neurology, American Epilepsy Society, and Society for Maternal-Fetal Medicine. Neurology. 2024;102(11):e209279. doi:10.1212/WNL.0000000000209279',
  'Pennell PB, French JA, May RC, et al. Changes in seizure frequency and antiepileptic therapy during pregnancy. N Engl J Med. 2020;383(26):2547-2556. doi:10.1056/NEJMoa2008663',
  'Pennell PB, Karanam A, Meador KJ, et al. Antiseizure medication concentrations during pregnancy: results from the Maternal Outcomes and Neurodevelopmental Effects of Antiepileptic Drugs (MONEAD) study. JAMA Neurol. 2022;79(4):370-379. doi:10.1001/jamaneurol.2021.5487',
  'Voinescu PE, Ehlert AN, Bay CP, Allien S, Pennell PB. Variations in seizure frequency during pregnancy and postpartum by epilepsy type. Neurology. 2022;98(8):e802-e807. doi:10.1212/WNL.0000000000013056',
  'MacDonald SC, Bateman BT, McElrath TF, Hernandez-Diaz S. Mortality and morbidity during delivery hospitalization among pregnant women with epilepsy in the United States. JAMA Neurol. 2015;72(9):981-988. doi:10.1001/jamaneurol.2015.1017',
  'Birnbaum AK, Meador KJ, Karanam A, et al. Antiepileptic drug exposure in infants of breastfeeding mothers with epilepsy. JAMA Neurol. 2020;77(4):441-450. doi:10.1001/jamaneurol.2019.4443',
  'Meador KJ, Pennell PB, May RC, et al. Fetal loss and malformations in the MONEAD study of pregnant women with epilepsy. Neurology. 2020;94(14):e1502-e1511. doi:10.1212/WNL.0000000000008687',
  'Madley-Dowd P, Ahlqvist VH, Forbes H, et al. Antiseizure medication use during pregnancy and childhood neurodevelopmental outcomes: population based cohort study. Nat Commun. 2024;15(1):9640. doi:10.1038/s41467-024-53813-1',
  'Shaikh N, Nawaz S, Ummunisa F, et al. Eclampsia and posterior reversible encephalopathy syndrome (PRES): a retrospective review of risk factors and outcomes. Qatar Med J. 2021;2021(1):4. doi:10.5339/qmj.2021.4',
  'Siqin L, Jia S, Shiming H, et al. Pre-pregnancy fertility guidance for women of childbearing age with epilepsy: a scoping review. Int J Nurs Stud Adv. 2025;8:100276. doi:10.1016/j.ijnsa.2024.100276',
  'Nguyen AT, Curtis KM, Tepper NK, et al. U.S. medical eligibility criteria for contraceptive use, 2024. MMWR Recomm Rep. 2024;73(4):1-126. doi:10.15585/mmwr.rr7304a1',
  'American College of Obstetricians and Gynecologists. Gestational hypertension and preeclampsia. ACOG Practice Bulletin No. 222. Obstet Gynecol. 2020;135(6):e237-e260. doi:10.1097/AOG.0000000000003891'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Embarazo que va bien',
      tituloB: 'Embarazo que se complica',
      compensada: 'Llega libre de crisis desde antes de concebir, con <strong>un solo fármaco</strong> de los de menor riesgo, folato desde antes del embarazo y un nivel sérico basal preconcepcional registrado. Refiere apego diario y duerme bien. Este es el escenario de más de ocho de cada diez pacientes.',
      descompensada: '<strong>Crisis en los meses previos</strong>, politerapia, epilepsia focal, sueño roto, vómito que impide tomar el fármaco, o una paciente que suspendió el tratamiento por miedo al daño fetal. Cualquiera de ellos anuncia crisis en el embarazo, y la suspensión por miedo es la causa evitable más frecuente de muerte materna por epilepsia.'
    },
    laboratorio: [
      { prueba: 'Nivel sérico preconcepcional del antiepiléptico', utilidad: 'Es <strong>la prueba más útil del tema</strong> y casi nadie la pide. Sin ese valor basal, los niveles del embarazo no se pueden interpretar: no existe un rango terapéutico poblacional que sirva, sino el nivel con el que esa mujer estaba libre de crisis.' },
      { prueba: 'Nivel sérico durante el embarazo', utilidad: 'Se repite al menos <strong>una vez por trimestre</strong>, y mensual con lamotrigina o levetiracetam. Caer por debajo del <strong>65 % del basal</strong> se asocia a empeoramiento de las crisis.' },
      { prueba: 'Fracción libre cuando aplica', utilidad: 'Fenitoína, valproico y carbamazepina circulan muy unidas a albúmina, que baja en el embarazo. El nivel total puede verse falsamente bajo; con esos tres <strong>se pide la fracción libre</strong>.' },
      { prueba: 'Biometría, creatinina y pruebas hepáticas', utilidad: 'Base para interpretar cambios y vigilar la toxicidad del fármaco. Ninguna de ellas decide el tratamiento por sí sola.' },
      { prueba: 'Alfafetoproteína sérica materna', utilidad: 'Complementa al ultrasonido en la expuesta a valproico, por el riesgo de defecto del tubo neural. No sustituye al ultrasonido anatómico detallado.' },
      { prueba: 'Niveles al nacer y en el puerperio', utilidad: 'El aclaramiento vuelve a lo normal en días. Se mide al nacimiento y luego <strong>cada 4 a 5 días durante 2 a 3 semanas</strong>, que es cuando aparece la intoxicación si no se bajó la dosis.' },
      { prueba: 'Prueba de embarazo y perfil hormonal ante falla anticonceptiva', utilidad: 'Un embarazo no planeado con fármaco inductor obliga a revisar el método: no es falla de apego, es interacción.' },
      { prueba: 'Plaquetas, creatinina, transaminasas, DHL y proteinuria', utilidad: 'No son del estudio de la epilepsia: separan la <strong>eclampsia</strong> de una crisis epiléptica cuando la convulsión aparece después de la semana 20.' }
    ],
    no_invasivos: [
      { metodo: 'Interrogatorio del tipo de crisis y de la última', interpretacion: 'Decide más que cualquier estudio. Lo que importa es si hubo crisis tónico-clónicas y cuándo fue la última, no el diagnóstico sindromático fino.', cutoff: '9 meses' },
      { metodo: 'Electroencefalograma', interpretacion: 'Mismas indicaciones que fuera del embarazo. No se repite de rutina por estar embarazada, y un trazo normal no excluye epilepsia.', cutoff: 'Sin cambio' },
      { metodo: 'Registro de crisis y de sueño', interpretacion: 'Un diario simple, con horas de sueño y dosis tomadas, explica la mayoría de los empeoramientos antes de pensar en farmacocinética.', cutoff: 'Diario' },
      { metodo: 'Ultrasonido anatómico detallado', interpretacion: 'A <strong>toda</strong> expuesta a cualquier antiepiléptico, entre las semanas 18 y 22. La guía lo recomienda sin distinguir fármaco.', cutoff: '18 a 22 sem' },
      { metodo: 'Ecocardiograma fetal', interpretacion: 'Cuando la exposición fue a <strong>fenobarbital</strong>, por una prevalencia de cardiopatía del 4,4 %.', cutoff: 'Fenobarbital' },
      { metodo: 'Ultrasonido de crecimiento seriado', interpretacion: 'Con <strong>valproico o topiramato</strong>, por riesgo de pequeño para la edad gestacional.', cutoff: 'Cada 3 a 4 sem' }
    ],
    imagen: [
      { modalidad: 'Resonancia de cráneo sin gadolinio', hallazgos: 'Es segura en el embarazo y es el estudio de elección cuando la convulsión es nueva, focal, deja déficit o no cede: busca encefalopatía posterior reversible, trombosis venosa cerebral, hemorragia o lesión estructural.' },
      { modalidad: 'Tomografía de cráneo', hallazgos: 'Cuando la resonancia no está disponible a tiempo. La dosis fetal de una tomografía de cráneo con abdomen protegido es despreciable, y ninguna urgencia neurológica se posterga por el embarazo.' },
      { modalidad: 'Venografía por resonancia', hallazgos: 'Ante convulsión con cefalea progresiva o déficit en el tercer trimestre o el puerperio: la trombosis venosa cerebral se concentra en ese periodo y se confunde con eclampsia.' },
      { modalidad: 'Imagen de la encefalopatía posterior reversible', hallazgos: 'Edema vasogénico simétrico de predominio parietooccipital. Aparece en cerca del <strong>16 %</strong> de las eclampsias, más cuando las crisis se repiten o cuando la eclampsia es posparto.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Los antiepilépticos se ordenan por <strong>prevalencia de malformación mayor en monoterapia</strong>, que es el dato duro de la guía. En la población general esa prevalencia es del <strong>2,4 al 2,9 %</strong>. <strong>Abajo</strong>, con más de mil exposiciones estudiadas y cifras cercanas a la población general: lamotrigina (3,1 %), oxcarbazepina (3,1 %) y levetiracetam (3,5 %). <strong>En medio</strong>, entre 4 y 5 %: carbamazepina, topiramato, zonisamida y fenitoína. <strong>Arriba</strong>: fenobarbital (6,0 %), valproico (9,7 %) y primidona (10,2 %). El segundo eje es el <strong>patrón</strong> del defecto, porque decide qué se vigila: tubo neural con valproico, cardiopatía con fenobarbital, hendidura oral con fenobarbital y topiramato. El tercero es el <strong>neurodesarrollo</strong>, donde el valproico vuelve a quedar solo en el extremo malo. La dosis importa: el riesgo del valproico y del topiramato es dependiente de la dosis.',
    escalas: [
      { nombre: 'Riesgo de malformación por fármaco (calculadora disponible)', componentes: 'Fármaco · monoterapia o politerapia · dosis diaria', formula: 'Devuelve la prevalencia por 1000 de la tabla de la guía, la compara con la población general y nombra el patrón de defecto que se vigila.', interpretacion: 'Es la herramienta de la consulta preconcepcional: convierte la discusión en un número que la paciente puede entender.' },
      { nombre: 'Caída esperada del nivel sérico (calculadora disponible)', componentes: 'Fármaco · nivel preconcepcional · nivel actual', formula: 'Compara el nivel actual con el basal y con la caída esperada de ese fármaco en el embarazo.', interpretacion: 'Por debajo del 65 % del basal hay que subir la dosis; también avisa cuando la caída es mayor de la esperada y hay que pensar en apego o vómito.' },
      { nombre: 'Riesgo de empeoramiento de crisis (calculadora disponible)', componentes: 'Tipo de epilepsia · lóbulo · politerapia · libre de crisis antes de concebir', formula: 'Reúne los cuatro factores asociados a empeoramiento en el estudio de cohorte.', interpretacion: 'Separa a la paciente que solo necesita vigilancia trimestral de la que necesita niveles mensuales y plan de rescate.' },
      { nombre: 'Lista preconcepcional (calculadora disponible)', componentes: 'Fármaco · politerapia · folato · meses libre de crisis · anticoncepción', formula: 'Revisa los cinco puntos que la guía pide cerrar antes de concebir y devuelve los que faltan.', interpretacion: 'Cada punto pendiente es una acción concreta, no un consejo general.' },
      { nombre: 'Anticoncepción con antiepilépticos (calculadora disponible)', componentes: 'Fármaco · método deseado', formula: 'Cruza el fármaco con la categoría de elegibilidad del método.', interpretacion: 'Resuelve las dos interacciones que importan: el inductor que baja la eficacia del método y el estrógeno que baja el nivel de lamotrigina.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Lo que cambia el embarazo', color: '#6b4f9a',
      definicion: 'El punto de partida, y el que corrige la creencia más extendida: <strong>estar embarazada no hace, por sí misma, que una epilepsia controlada se descontrole</strong>.',
      fisiopatologia: 'Cambian tres cosas a la vez y en direcciones contrarias. El volumen de distribución crece, la albúmina baja y el aclaramiento renal y hepático aumenta, sobre todo por inducción de la glucuronidación: eso baja la concentración del fármaco. En sentido contrario, el estradiol es proconvulsivante y la progesterona anticonvulsivante, y su relación cambia a lo largo del embarazo. El resultado neto en la mayoría de las pacientes es nulo, siempre que la dosis se ajuste.',
      epidemiologia: 'En el estudio MONEAD, la frecuencia de crisis con alteración de la conciencia aumentó en el <strong>23 % de 299 embarazadas</strong> frente al <strong>25 % de 93 mujeres no embarazadas</strong> con epilepsia, sin diferencia (razón de momios 0,93). Lo que sí cambió fue el tratamiento: la dosis se modificó al menos una vez en el <strong>74 %</strong> de las embarazadas frente al 31 % de los controles.',
      factores_riesgo: ['Crisis en los 9 meses previos a la concepción', 'Politerapia', 'Epilepsia focal, sobre todo frontal', 'Privación de sueño', 'Vómito del primer trimestre que impide tomar el fármaco', 'Suspensión del tratamiento por miedo al daño fetal'],
      clinica: 'La paciente suele preguntar primero si el embarazo le va a empeorar las crisis y segundo si el fármaco daña al niño. La respuesta honesta invierte el orden de la preocupación: lo primero casi nunca ocurre, lo segundo depende de cuál fármaco.',
      criterios_dx: 'No hay criterio diagnóstico que agregar: la epilepsia ya está diagnosticada. Lo que se documenta antes de concebir es el <strong>tipo de crisis</strong>, la <strong>fecha de la última</strong> y el <strong>nivel sérico basal</strong>, que son los tres datos con los que se tomarán todas las decisiones del embarazo.',
      laboratorio: 'Nivel sérico preconcepcional del antiepiléptico, que es el valor de referencia de todo lo que sigue, y biometría con pruebas hepáticas y renales como base.',
      dx_diferencial: 'Crisis psicógenas no epilépticas, síncope por el descenso fisiológico de la presión en la primera mitad del embarazo, y eclampsia después de la semana 20.',
      tx_medico: 'Mantener el fármaco que funciona, ajustar la dosis por niveles, proteger el sueño y planear el embarazo. Ese es todo el manejo en la mayoría de los casos.',
      tx_farmacologico: 'No se suspende ni se cambia un antiepiléptico eficaz por el hecho del embarazo. La recomendación de la guía es <strong>minimizar las crisis convulsivas</strong>, porque el riesgo de una crisis tónico-clónica supera al del fármaco que la evita.',
      criterios_uci: 'Estado epiléptico, crisis repetidas con hipoxia materna o traumatismo mayor por caída.',
      criterios_tips: 'Lo que mejor predice el embarazo que viene es el año anterior: estar libre de crisis 9 meses antes de concebir hace muy probable seguir libre de crisis durante el embarazo.',
      criterios_trasplante: 'Neurología y medicina materno-fetal desde antes de concebir, no desde la primera consulta prenatal.',
      algoritmo: ['Mujer con epilepsia en edad reproductiva', 'Documentar tipo de crisis, última crisis y nivel basal', '¿Desea embarazo? Revisar el fármaco ahora', '¿No lo desea? Revisar la anticoncepción ahora', 'En ambos casos: folato desde hoy']
    },
    {
      nombre: 'Quién empeora y quién no', color: '#7a5aa8',
      definicion: 'Si el promedio no empeora pero una de cada cinco pacientes sí, la pregunta útil es <strong>cuál de las cinco</strong>. Hay cuatro factores con respuesta.',
      fisiopatologia: 'Las epilepsias focales, y en particular las frontales, dependen más del sueño y del nivel sérico que las generalizadas genéticas, que suelen responder a dosis amplias de valproico o levetiracetam. La politerapia multiplica las vías de interacción y hace que la caída del nivel de un fármaco no sea compensada por el otro.',
      epidemiologia: 'En una cohorte de mujeres con epilepsia, empeoró el <strong>21,1 % de las focales</strong> frente al <strong>5,3 % de las generalizadas</strong> (razón de momios 4,70). Dentro de las focales, el origen frontal tuvo razón de momios de <strong>8,00</strong>; la politerapia, <strong>8,36</strong>; y no estar libre de crisis antes de concebir, <strong>6,42</strong>.',
      factores_riesgo: ['Epilepsia focal', 'Origen frontal', 'Politerapia', 'Crisis en los 9 meses previos a la concepción', 'Sueño fragmentado', 'Apego irregular'],
      clinica: 'El empeoramiento se concentra en el primer trimestre y en el puerperio temprano, los dos momentos en que coinciden el cambio farmacocinético y la privación de sueño.',
      criterios_dx: 'Se habla de empeoramiento cuando la frecuencia de crisis durante el embarazo <strong>supera a la del periodo basal preconcepcional</strong> de la misma paciente, no cuando supera a un promedio poblacional.',
      laboratorio: 'Nivel sérico en cada trimestre, y mensual en la paciente con cualquiera de los cuatro factores de riesgo.',
      dx_diferencial: 'Antes de atribuir el empeoramiento a la farmacocinética hay que descartar lo barato: falta de sueño, vómito, olvido de dosis y uso de un medicamento nuevo que interactúa.',
      tx_medico: 'A la paciente de riesgo alto se le ofrece vigilancia mensual de niveles, plan escrito de rescate y consulta con neurología en cada trimestre. A la de riesgo bajo, vigilancia trimestral.',
      tx_farmacologico: 'El ajuste se hace <strong>subiendo la dosis del fármaco que ya toma</strong> para sostener el nivel basal, no agregando un segundo fármaco. Agregar uno durante el embarazo suma riesgo teratogénico sin resolver la causa, que es una concentración caída.',
      criterios_uci: 'Crisis en racimo o estado epiléptico, que en el embarazo se maneja igual que fuera de él y sin retraso.',
      criterios_tips: 'El riesgo no se reparte parejo en el embarazo: el primer trimestre y la primera semana del puerperio concentran los empeoramientos.',
      criterios_trasplante: 'Revaloración por neurología en cada trimestre, y antes si hay una sola crisis nueva.',
      algoritmo: ['¿Epilepsia focal o frontal?', '¿Politerapia?', '¿Hubo crisis en los 9 meses previos?', 'Uno o más: niveles mensuales y plan de rescate', 'Ninguno: niveles por trimestre']
    },
    {
      nombre: 'La consulta preconcepcional', color: '#8a6ab0',
      definicion: 'La intervención con más impacto del tema, y la que casi nunca ocurre a tiempo: <strong>más del 65 % de los embarazos en mujeres con epilepsia no son planeados</strong>.',
      fisiopatologia: 'El cierre del tubo neural ocurre entre los días 21 y 28 tras la concepción, antes de que la mayoría de las mujeres sepa que está embarazada. Por eso la elección del fármaco y el folato no pueden esperar a la primera consulta prenatal: para entonces la ventana ya se cerró.',
      epidemiologia: 'En el registro estadounidense de anticoncepción y epilepsia, con 1 114 mujeres, <strong>más de dos tercios de los embarazos fueron no planeados</strong>. La mortalidad materna en mujeres con epilepsia es de <strong>5 a 12 veces</strong> la de la población general, y en la revisión británica de muertes maternas por epilepsia casi todas eran muerte súbita, todas las que tenían datos previos tenían crisis no controladas y cinco habían suspendido el fármaco.',
      factores_riesgo: ['Edad reproductiva sin método anticonceptivo eficaz', 'Fármaco inductor que reduce la eficacia del anticonceptivo', 'Ausencia de consulta neurológica en el último año', 'Valproico o politerapia vigentes', 'Creencia de que el fármaco debe suspenderse al embarazarse'],
      clinica: 'La consulta se vuelve concreta con cinco preguntas: cuál fármaco, a qué dosis, cuántos fármacos, cuándo fue la última crisis y qué método anticonceptivo usa.',
      criterios_dx: 'No hay diagnóstico que hacer. La guía plantea la consulta como un <strong>balance explícito</strong>: se discute con la paciente el riesgo de malformación y de alteración del neurodesarrollo de su fármaco frente al riesgo de las crisis, y la decisión se documenta.',
      laboratorio: 'Nivel sérico basal del antiepiléptico con la paciente libre de crisis, que será la meta de todo el embarazo.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Cinco acciones: cambiar el fármaco de riesgo alto si es posible y con tiempo, simplificar la politerapia a monoterapia, usar la dosis eficaz más baja, iniciar folato, y asegurar el método anticonceptivo mientras se hace todo lo anterior. El cambio de fármaco se hace <strong>antes</strong> de concebir y se confirma que el control se mantiene varios meses.',
      tx_farmacologico: 'Si hay que cambiar, el destino son <strong>lamotrigina, levetiracetam u oxcarbazepina</strong>, que son los de menor prevalencia de malformación con más de mil exposiciones estudiadas. El cambio se hace con traslape y con nivel sérico de la nueva meta, nunca de golpe.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Cada visita de una mujer con epilepsia en edad reproductiva es una oportunidad preconcepcional, porque el embarazo suele llegar sin aviso.',
      criterios_trasplante: 'Neurología y medicina materno-fetal, idealmente en la misma consulta.',
      algoritmo: ['¿Toma valproico o politerapia?', 'Sí: plantear cambio ahora, con tiempo y traslape', '¿Folato iniciado?', '¿Nivel basal registrado?', '¿Anticoncepción eficaz mientras tanto?']
    },
    {
      nombre: 'Ácido fólico', color: '#9878bb',
      definicion: 'Se indica a toda mujer con epilepsia en edad reproductiva, pero <strong>por una razón distinta a la que casi todos creen</strong>.',
      fisiopatologia: 'Los antiepilépticos interfieren con el metabolismo del folato por varias vías, entre ellas la inducción enzimática y la inhibición de la absorción intestinal. El folato participa en la metilación del ácido desoxirribonucleico durante la neurogénesis, que es la vía por la que se explica el efecto sobre el desarrollo cognitivo.',
      epidemiologia: 'Con al menos <strong>0,4 mg diarios desde antes de concebir</strong>, los hijos expuestos mostraron <strong>menos rasgos autistas a los 3 años</strong> y alrededor de <strong>6 puntos más de cociente intelectual global a los 6 años</strong>. En cambio, <strong>no se ha demostrado</strong> que el folato reduzca las malformaciones mayores en esta población.',
      factores_riesgo: ['Fármaco inductor enzimático', 'Politerapia', 'Dieta sin alimentos fortificados', 'Inicio del folato después de la concepción, cuando ya no sirve para el tubo neural'],
      clinica: 'La paciente suele llegar tomando folato porque alguien se lo indicó, sin saber desde cuándo ni para qué. Conviene revisar la dosis y, sobre todo, la fecha de inicio.',
      criterios_dx: 'No aplica.',
      laboratorio: 'No se mide folato sérico ni eritrocitario de rutina para decidir la dosis.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Iniciarlo <strong>antes de concebir</strong> y mantenerlo durante todo el embarazo. La fortificación de la harina no basta en esta población.',
      tx_farmacologico: 'Al menos <strong>0,4 mg al día</strong>, que es lo que la guía respalda. Dosis más altas, de 1 a 4 mg, se usan ampliamente y son razonables en la expuesta a valproico o con antecedente de defecto del tubo neural, pero la guía no demuestra beneficio adicional de la dosis alta y señala que la evidencia no permite recomendar un número por encima de 0,4 mg.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'El folato aquí protege el desarrollo cognitivo, no se ha demostrado que proteja contra la malformación. Decirlo bien evita la falsa seguridad de "ya tomo folato, el valproico no importa".',
      criterios_trasplante: 'Tamizaje del neurodesarrollo del niño expuesto, que la guía recomienda para todos.',
      algoritmo: ['¿Mujer con epilepsia en edad reproductiva?', 'Iniciar al menos 0,4 mg al día desde hoy', 'Mantener durante todo el embarazo', 'No usarlo como argumento para conservar el valproico']
    },
    {
      nombre: 'Valproico: el que se evita', color: '#8c2e3a',
      definicion: 'El fármaco con el peor perfil del grupo en los tres desenlaces que importan: <strong>malformación, crecimiento y neurodesarrollo</strong>. La guía lo dice con su nivel de evidencia más alto.',
      fisiopatologia: 'Inhibe la histona desacetilasa y altera la expresión génica durante la organogénesis, interfiere con el metabolismo del folato y genera estrés oxidativo. El efecto es dependiente de la dosis y de la concentración.',
      epidemiologia: 'Prevalencia de malformación mayor en monoterapia: <strong>9,7 %</strong> (96,7 por 1000), frente al 2,4 a 2,9 % de la población general. Por tipo de defecto: <strong>defecto del tubo neural 1,4 %</strong>, urogenital 1,2 % y renal 1,4 %, las tres cifras más altas del grupo. En neurodesarrollo es el único con evidencia de clase alta de <strong>autismo y cociente intelectual bajo</strong>.',
      factores_riesgo: ['Dosis diaria alta', 'Politerapia que lo incluye', 'Antecedente de hijo con defecto del tubo neural', 'Ausencia de folato preconcepcional'],
      clinica: 'Lo difícil no es el dato sino la conversación: muchas pacientes con epilepsia generalizada genética solo han estado libres de crisis con valproico, y cambiarlo tiene un costo real.',
      criterios_dx: 'No aplica.',
      laboratorio: 'Si se conserva, nivel sérico para usar la <strong>dosis eficaz más baja</strong> y alfafetoproteína materna junto con el ultrasonido anatómico detallado.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Evitarlo en la mujer que pueda embarazarse, planteando el cambio <strong>antes</strong> de concebir. Si no hay alternativa que controle la epilepsia, se conserva a la dosis más baja posible, con folato, con anticoncepción eficaz y con la decisión documentada tras discutirla.',
      tx_farmacologico: 'La guía recomienda <strong>evitar el valproico</strong> por malformaciones mayores, por riesgo de pequeño para la edad gestacional y por autismo y cociente intelectual bajo. Las alternativas son lamotrigina, levetiracetam u oxcarbazepina.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'El reverso de la regla importa tanto como la regla: si la paciente ya está embarazada tomando valproico y está controlada de crisis tónico-clónicas, <strong>no se retira</strong>. El riesgo teratogénico ya ocurrió y retirarlo solo agrega crisis.',
      criterios_trasplante: 'Ultrasonido anatómico detallado, vigilancia del crecimiento fetal y tamizaje del neurodesarrollo del niño.',
      algoritmo: ['Mujer en edad reproductiva con valproico', '¿Puede cambiarse con tiempo? Cambiar antes de concebir', '¿No puede? Dosis mínima eficaz, folato y anticoncepción', '¿Ya está embarazada y controlada? No retirarlo']
    },
    {
      nombre: 'Topiramato y fenobarbital', color: '#a34a52',
      definicion: 'Los dos del escalón intermedio que la guía nombra aparte, cada uno por un defecto específico que obliga a vigilar algo concreto.',
      fisiopatologia: 'El fenobarbital es un barbitúrico con efecto sobre la proliferación y la apoptosis neuronal y sobre la morfogénesis cardiaca. El topiramato inhibe la anhidrasa carbónica, lo que se ha relacionado con la hendidura oral y con la restricción del crecimiento.',
      epidemiologia: 'Fenobarbital: malformación mayor <strong>6,0 %</strong> (60,3 por 1000), <strong>cardiopatía 4,4 %</strong> y <strong>hendidura oral 2,2 %</strong>, las dos cifras más altas en su categoría. Topiramato: malformación mayor <strong>4,5 %</strong> (44,5 por 1000) y <strong>hendidura oral 1,4 %</strong>. La primidona, que se metaboliza a fenobarbital, tiene la prevalencia más alta de la tabla (101,5 por 1000), aunque con menos exposiciones estudiadas.',
      factores_riesgo: ['Dosis alta, sobre todo con topiramato', 'Politerapia', 'Uso del topiramato por migraña u obesidad en una mujer que puede embarazarse'],
      clinica: 'El topiramato es el que más veces aparece fuera de la epilepsia, indicado por migraña o para bajar de peso, y es ahí donde la indicación se revisa primero.',
      criterios_dx: 'No aplica.',
      laboratorio: 'Nivel sérico si se conservan, para mantener la dosis eficaz más baja.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Vigilancia dirigida al defecto de cada uno: <strong>ecocardiograma fetal</strong> con fenobarbital, y <strong>ultrasonido de crecimiento seriado</strong> con topiramato. Ambos van además del ultrasonido anatómico detallado que recibe toda expuesta.',
      tx_farmacologico: 'La guía recomienda <strong>evitar el fenobarbital</strong> por cardiopatía, y <strong>evitar fenobarbital y topiramato</strong> por hendidura oral, frente a los fármacos de menor riesgo. El topiramato también se evita por pequeño para la edad gestacional.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'El topiramato es además el fármaco con la señal más clara de discapacidad intelectual en las cohortes poblacionales grandes, por encima de la carbamazepina.',
      criterios_trasplante: 'Cardiología pediátrica si el ecocardiograma fetal es anormal; cirugía maxilofacial ante hendidura.',
      algoritmo: ['¿Fenobarbital o primidona? Plantear cambio y pedir ecocardiograma fetal', '¿Topiramato? Plantear cambio y vigilar crecimiento', '¿Topiramato por migraña u obesidad? Suspenderlo, no cambiarlo', 'Ultrasonido anatómico detallado en ambos casos']
    },
    {
      nombre: 'Los tres de menor riesgo', color: '#2f6b5a',
      definicion: 'Lamotrigina, levetiracetam y oxcarbazepina: los únicos con <strong>más de mil exposiciones estudiadas y prevalencia cercana a la población general</strong>. Son el destino de casi todo cambio preconcepcional.',
      fisiopatologia: 'Ninguno comparte los mecanismos teratogénicos descritos para el valproico o los barbitúricos. La lamotrigina y la oxcarbazepina se eliminan por glucuronidación, que el embarazo induce con fuerza, y el levetiracetam por hidrólisis y excreción renal, que también aumenta: por eso son los tres que más bajan de nivel.',
      epidemiologia: 'Malformación mayor en monoterapia: lamotrigina <strong>3,1 %</strong> (30,7 por 1000), oxcarbazepina <strong>3,1 %</strong> (31,3 por 1000) y levetiracetam <strong>3,5 %</strong> (34,8 por 1000), frente al 2,4 a 2,9 % de la población general. En cohortes poblacionales de más de tres millones de niños, la lamotrigina no mostró señal de autismo ni de discapacidad intelectual.',
      factores_riesgo: ['Caída pronunciada del nivel sérico en el embarazo, que es su desventaja', 'Politerapia que los combina con un inductor', 'Uso de anticonceptivo con estrógeno, que baja el nivel de lamotrigina'],
      clinica: 'La ventaja teratogénica se paga en farmacocinética: son los que más vigilancia de niveles exigen, y la paciente debe saberlo desde el principio.',
      criterios_dx: 'No aplica.',
      laboratorio: 'Nivel sérico <strong>mensual</strong> con lamotrigina y levetiracetam, por la magnitud de la caída.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Son los fármacos de elección cuando hay que elegir o cambiar antes de concebir, y el cambio se hace con traslape y confirmando el control durante varios meses antes del embarazo.',
      tx_farmacologico: 'La guía recomienda <strong>considerar lamotrigina, levetiracetam u oxcarbazepina</strong> frente a los de riesgo alto, cuando la epilepsia de esa paciente puede controlarse con ellos. Eficacia primero: un fármaco con mejor perfil fetal que no controla las crisis no es la opción más segura.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'La carbamazepina, con 4,4 %, no es de este grupo pero tampoco del malo; su problema está en el neurodesarrollo, donde sí mostró señal de autismo y de discapacidad intelectual.',
      criterios_trasplante: 'Ultrasonido anatómico detallado, igual que con cualquier otro antiepiléptico.',
      algoritmo: ['Hay que elegir fármaco antes de concebir', '¿La epilepsia responde a lamotrigina, levetiracetam u oxcarbazepina?', 'Sí: cambiar con traslape y confirmar control varios meses', 'No: conservar el que funciona a dosis mínima', 'En ambos casos: nivel basal y folato']
    },
    {
      nombre: 'El desarrollo del niño expuesto', color: '#3f5f8a',
      definicion: 'El desenlace que más preocupa a las pacientes y el que menos se mide: <strong>no es lo mismo una malformación que una diferencia cognitiva</strong>, y el fármaco que las produce no es el mismo.',
      fisiopatologia: 'La organogénesis ocurre en el primer trimestre, pero la sinaptogénesis, la mielinización y la migración neuronal siguen hasta después del nacimiento. Por eso un fármaco puede ser inocuo para la forma del órgano y no serlo para su función.',
      epidemiologia: 'El valproico es el único con evidencia de clase alta de <strong>autismo y cociente intelectual bajo</strong>, de forma dependiente de la dosis. En una cohorte poblacional de 3 182 773 niños, con 17 495 expuestos, el <strong>topiramato multiplicó por 2,5 la discapacidad intelectual</strong> y la <strong>carbamazepina por 1,25 el autismo y por 1,30 la discapacidad intelectual</strong>; la lamotrigina no mostró señal.',
      factores_riesgo: ['Valproico, y a mayor dosis mayor efecto', 'Topiramato', 'Carbamazepina', 'Politerapia', 'Ausencia de folato preconcepcional'],
      clinica: 'Las diferencias aparecen años después del nacimiento, cuando nadie las relaciona con el embarazo: de ahí que el tamizaje del desarrollo deba quedar escrito desde el principio.',
      criterios_dx: 'No aplica.',
      laboratorio: 'No hay prueba de laboratorio que lo prediga.',
      dx_diferencial: 'Antes de atribuir un retraso del desarrollo al fármaco hay que considerar lo demás: prematuridad, hipoxia por crisis durante el embarazo, factores genéticos propios de la epilepsia materna y entorno.',
      tx_medico: 'Dos acciones concretas: <strong>folato desde antes de concebir</strong>, que se asoció a menos rasgos autistas y a mejor cociente intelectual, y <strong>tamizaje del neurodesarrollo a todo niño expuesto</strong>, que la guía recomienda sin excepción.',
      tx_farmacologico: 'En la elección del fármaco, este desenlace pesa igual que la malformación: el valproico se evita también por esto, y la carbamazepina y el topiramato pierden terreno frente a la lamotrigina por la misma razón.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'En el estudio MONEAD, el desenlace fetal adverso grave fue del 7,9 % en embarazadas con epilepsia frente al 1,9 % en embarazadas sin ella, sin que la pérdida fetal ni las malformaciones alcanzaran significación por separado.',
      criterios_trasplante: 'Pediatría del neurodesarrollo o estimulación temprana ante cualquier hallazgo del tamizaje.',
      algoritmo: ['Niño expuesto a cualquier antiepiléptico in utero', 'Dejar escrito el tamizaje del desarrollo en el egreso', '¿Hallazgo anormal? Derivar a neurodesarrollo', 'Revisar si hubo folato y qué fármaco fue']
    },
    {
      nombre: 'Lo que no se hace una vez embarazada', color: '#8c2e3a',
      definicion: 'La paciente ya está embarazada y tomando un fármaco de riesgo alto. La reacción intuitiva, suspenderlo o cambiarlo, es <strong>la que más daño hace</strong>.',
      fisiopatologia: 'Cuando la paciente se entera del embarazo, la organogénesis sensible ya ocurrió: el tubo neural se cerró en la cuarta semana y el corazón en la octava. Retirar el fármaco no deshace esa exposición, pero sí deja desprotegida a una paciente cuyo riesgo de crisis tónico-clónica sube de inmediato.',
      epidemiologia: 'En el registro europeo, retirar o cambiar el valproico al inicio del embarazo <strong>duplicó la probabilidad de crisis tónico-clónicas</strong>. La mortalidad materna en epilepsia es de 5 a 12 veces la de la población general, y en la revisión británica de muertes por epilepsia, cinco de las pacientes con datos disponibles habían suspendido el tratamiento.',
      factores_riesgo: ['Miedo de la paciente al daño fetal', 'Indicación apresurada de suspender por parte de un médico que ve la lista de riesgos', 'Vómito del primer trimestre que impide tomar el fármaco', 'Politerapia que se simplifica en pleno embarazo'],
      clinica: 'Suele llegar a urgencias con una crisis tónico-clónica después de haber suspendido el fármaco por su cuenta al ver la prueba positiva. La conducta es reiniciarlo, no confirmar su temor.',
      criterios_dx: 'No aplica.',
      laboratorio: 'Nivel sérico al momento de la consulta, para saber desde dónde se reinicia o se ajusta.',
      dx_diferencial: 'Una crisis en una embarazada que suspendió el fármaco sigue obligando a descartar eclampsia si pasó la semana 20, y abstinencia si también suspendió benzodiacepinas o alcohol.',
      tx_medico: 'Reiniciar y ajustar por niveles, explicar que la exposición ya ocurrió y que ahora el objetivo es evitar crisis, y agendar la vigilancia fetal que corresponda al fármaco.',
      tx_farmacologico: 'La guía recomienda <strong>no retirar ni sustituir</strong> un antiepiléptico que está logrando el control de las crisis tónico-clónicas en una mujer ya embarazada, por el riesgo de que esas crisis reaparezcan. Lo que sí se hace es usar la dosis eficaz más baja y evitar agregar un segundo fármaco.',
      criterios_uci: 'Estado epiléptico tras la suspensión, que es el desenlace que esta conducta produce.',
      criterios_tips: 'La frase que ordena la consulta: antes de concebir se cambia el fármaco, después de concebir se cambia la dosis.',
      criterios_trasplante: 'Neurología el mismo día, y medicina materno-fetal para la vigilancia dirigida.',
      algoritmo: ['Embarazada con fármaco de riesgo alto', '¿Está controlada de crisis tónico-clónicas? No retirar', '¿Suspendió por su cuenta? Reiniciar hoy', 'Nivel sérico y dosis eficaz más baja', 'Programar ultrasonido anatómico y vigilancia dirigida']
    },
    {
      nombre: 'Niveles séricos y ajuste de dosis', color: '#4a6fa5',
      definicion: 'La parte del tema que se maneja mal con más frecuencia: la dosis que funcionaba antes del embarazo <strong>deja de alcanzar</strong>, y la caída es distinta para cada fármaco.',
      fisiopatologia: 'El embarazo induce la uridina difosfato glucuronosiltransferasa, que glucuronida a la lamotrigina y a la oxcarbazepina, y aumenta la filtración glomerular, que elimina al levetiracetam. El volumen de distribución crece y la albúmina baja, lo que cambia la fracción libre de los fármacos muy unidos a proteína.',
      epidemiologia: 'Caída de la concentración normalizada por dosis frente al posparto: <strong>lamotrigina 56,1 %</strong>, lacosamida 39,9 %, <strong>levetiracetam 36,8 %</strong>, oxcarbazepina 32,6 %, zonisamida 29,8 % y carbamazepina 17,3 %. El topiramato no mostró cambio significativo.',
      factores_riesgo: ['Lamotrigina y levetiracetam, los que más caen', 'Ausencia de nivel basal preconcepcional', 'Vómito del primer trimestre', 'Inicio o suspensión de un anticonceptivo con estrógeno'],
      clinica: 'El aviso clínico de que el nivel cayó suele ser una crisis, y por eso el ajuste se hace por medición programada y no por síntomas.',
      criterios_dx: 'El umbral que se usa es el <strong>65 % del nivel preconcepcional</strong>: por debajo de esa proporción aumentan las crisis. La meta no es un rango de laboratorio, es <strong>el nivel propio de esa paciente</strong> cuando estaba libre de crisis.',
      laboratorio: 'Nivel sérico al menos una vez por trimestre, y <strong>mensual</strong> con lamotrigina o levetiracetam. Fracción libre con fenitoína, valproico y carbamazepina. Nivel al nacimiento y luego cada 4 a 5 días durante 2 a 3 semanas.',
      dx_diferencial: 'Un nivel bajo puede ser farmacocinética del embarazo, falta de apego, vómito o una interacción nueva. Las tres últimas se preguntan antes de subir la dosis.',
      tx_medico: 'Subir la dosis para sostener el nivel basal, no para alcanzar un rango de libro. Y dejar escrito desde el embarazo el plan de descenso del puerperio, porque es ahí donde aparece la toxicidad.',
      tx_farmacologico: 'La guía recomienda <strong>vigilar los niveles durante el embarazo</strong> y <strong>ajustar la dosis</strong> cuando caen, para reducir el riesgo de crisis. El ajuste es del fármaco que ya toma y en incrementos guiados por la medición.',
      criterios_uci: 'Crisis en racimo por caída del nivel, o intoxicación en el puerperio por no haber bajado la dosis.',
      criterios_tips: 'Un nivel total normal con albúmina baja puede esconder una fracción libre alta: con fenitoína, valproico y carbamazepina se pide la libre.',
      criterios_trasplante: 'Neurología para cada ajuste, y una cita puerperal temprana específicamente para bajar la dosis.',
      algoritmo: ['Nivel basal preconcepcional registrado', 'Medir cada trimestre, o mensual si es lamotrigina o levetiracetam', '¿Menor del 65 % del basal? Subir dosis', 'Repetir hasta recuperar el nivel basal', 'Dejar escrito el descenso del puerperio'],
      figura: 'caida-niveles'
    },
    {
      nombre: 'Vigilancia fetal del expuesto', color: '#3f7a6a',
      definicion: 'Qué estudios se piden, a quién y cuándo. La guía es inusualmente concreta aquí, y lo que pide <strong>depende del fármaco</strong>.',
      fisiopatologia: 'Cada fármaco tiene su ventana y su órgano blanco: el tubo neural se cierra en la cuarta semana, el tabique cardiaco hacia la octava y el paladar entre la octava y la duodécima. El crecimiento fetal, en cambio, se afecta durante todo el embarazo.',
      epidemiologia: 'Las prevalencias que justifican cada estudio: cardiopatía 4,4 % con fenobarbital, hendidura oral 2,2 % con fenobarbital y 1,4 % con topiramato, defecto del tubo neural 1,4 % con valproico, y pequeño para la edad gestacional con valproico y topiramato.',
      factores_riesgo: ['Fenobarbital o primidona', 'Topiramato', 'Valproico', 'Politerapia', 'Dosis alta'],
      clinica: 'La vigilancia no cambia el riesgo ya creado: cambia que el hallazgo llegue a tiempo para preparar el nacimiento en el lugar correcto.',
      criterios_dx: 'La guía recomienda <strong>ultrasonido anatómico detallado a toda embarazada expuesta</strong> a cualquier antiepiléptico, <strong>ecocardiograma fetal cuando la exposición fue a fenobarbital</strong>, y <strong>vigilancia seriada del crecimiento con valproico o topiramato</strong>.',
      laboratorio: 'Alfafetoproteína sérica materna como complemento del ultrasonido en la expuesta a valproico.',
      dx_diferencial: 'Una malformación hallada no siempre es del fármaco: la epilepsia materna, la consanguinidad y las causas genéticas siguen en la lista.',
      tx_medico: 'Programar los tres estudios según el fármaco y anotar en el expediente cuál se pidió y por qué. El hallazgo mayor cambia el sitio del nacimiento, no la indicación del antiepiléptico.',
      tx_farmacologico: 'No se modifica el fármaco por el resultado del ultrasonido: para cuando el estudio se hace, la exposición de la organogénesis ya terminó.',
      criterios_uci: 'Cardiopatía ductodependiente diagnosticada en el ecocardiograma fetal: nacimiento en centro con cardiología y cirugía pediátrica.',
      criterios_tips: 'El ultrasonido anatómico detallado se pide por igual a la expuesta a lamotrigina: la guía no distingue por fármaco en esa recomendación.',
      criterios_trasplante: 'Medicina materno-fetal para todas, cardiología pediátrica con fenobarbital, y cirugía maxilofacial ante hendidura.',
      algoritmo: ['Toda expuesta: ultrasonido anatómico detallado entre la 18 y la 22', '¿Fenobarbital? Agregar ecocardiograma fetal', '¿Valproico o topiramato? Agregar crecimiento seriado', '¿Valproico? Agregar alfafetoproteína materna']
    },
    {
      nombre: 'Una convulsión en el embarazo', color: '#9a4f6a',
      definicion: 'La urgencia del tema: una embarazada convulsionó. <strong>La pregunta no es qué antiepiléptico darle, sino qué está convulsionando.</strong>',
      fisiopatologia: 'Después de la semana 20 compiten tres mecanismos distintos. La eclampsia es una encefalopatía hipertensiva por falla de la autorregulación cerebral. La encefalopatía posterior reversible es su correlato radiológico, con edema vasogénico parietooccipital. La trombosis venosa cerebral es protrombótica, y el embarazo y el puerperio son el estado protrombótico por excelencia.',
      epidemiologia: 'La encefalopatía posterior reversible apareció en <strong>25 de 151 pacientes con eclampsia (16 %)</strong>, más cuando las crisis se repetían y cuando la eclampsia era posparto; la mortalidad materna entre quienes la desarrollaron fue del 4 %. La eclampsia puede presentarse <strong>sin hipertensión ni proteinuria previas</strong>, lo que la vuelve el diferencial obligado de cualquier convulsión después de la semana 20.',
      factores_riesgo: ['Más de 20 semanas de gestación o puerperio', 'Hipertensión, proteinuria o cefalea que no cede', 'Primera convulsión de la vida', 'Déficit neurológico focal posterior a la crisis', 'Crisis que se repiten pese al tratamiento'],
      clinica: 'Tres cuadros que se parecen. <strong>Epilepsia conocida</strong>: crisis igual a las previas, sin hipertensión, con nivel sérico caído o dosis olvidada. <strong>Eclampsia</strong>: cifras altas, cefalea, escotomas, dolor epigástrico, aunque hasta un tercio no tiene cifras altas previas. <strong>Trombosis venosa o encefalopatía posterior</strong>: cefalea progresiva de días, déficit focal, papiledema, crisis que no ceden.',
      criterios_dx: 'La primera convulsión después de la semana 20 <strong>es eclampsia hasta demostrar lo contrario</strong> y se trata como tal mientras se estudia. Se pide imagen de cráneo cuando la crisis es focal, deja déficit, no cede al magnesio o se repite, y venografía si hay cefalea progresiva o datos de hipertensión intracraneal.',
      laboratorio: 'Plaquetas, creatinina, transaminasas, DHL y proteinuria para la eclampsia; nivel sérico del antiepiléptico si la paciente ya tiene epilepsia; glucosa, sodio, calcio y magnesio, y tamizaje toxicológico si el contexto lo sugiere.',
      dx_diferencial: 'Eclampsia, encefalopatía posterior reversible, trombosis venosa cerebral, hemorragia intracraneal, infección del sistema nervioso central, hipoglucemia, hiponatremia, abstinencia, intoxicación y crisis psicógena no epiléptica.',
      tx_medico: 'Vía aérea, decúbito lateral izquierdo, oxígeno y glucemia capilar, igual que en cualquier crisis. En paralelo, medir la presión y mandar el laboratorio que separa la eclampsia. La imagen se pide sin demora cuando está indicada: el embarazo no la contraindica.',
      tx_farmacologico: 'Si el cuadro es eclampsia, el fármaco es <strong>sulfato de magnesio</strong>, que es anticonvulsivante en ese escenario y no es antiepiléptico. Si es una crisis epiléptica, el rescate es una <strong>benzodiacepina</strong> y después se corrige el nivel del antiepiléptico de base. Confundir los dos caminos cuesta: el magnesio no controla una crisis epiléptica y la benzodiacepina no trata la preeclampsia.',
      criterios_uci: 'Crisis repetidas, estado epiléptico, déficit focal nuevo, hipertensión severa que no cede o compromiso respiratorio.',
      criterios_tips: 'En la eclampsia típica no se pide imagen de cráneo. Se pide cuando algo no encaja, y es entonces cuando aparecen la encefalopatía posterior reversible y la trombosis venosa.',
      criterios_trasplante: 'Neurología y medicina materno-fetal a la vez. Terapia intensiva si hay crisis repetidas o compromiso de órgano.',
      algoritmo: ['Embarazada con convulsión', '¿Más de 20 semanas o puerperio? Tratar como eclampsia mientras se estudia', 'Presión, plaquetas, creatinina, transaminasas, DHL y proteinuria', '¿Focal, con déficit, que no cede o se repite? Imagen de cráneo', '¿Epilepsia conocida con crisis habitual? Nivel sérico y ajuste']
    },
    {
      nombre: 'Estado epiléptico en la embarazada', color: '#5c2d4a',
      definicion: 'El escenario de mayor mortalidad del tema. <strong>Se trata igual que fuera del embarazo</strong>, y el error es tratarlo distinto por miedo a los fármacos.',
      fisiopatologia: 'La crisis tónico-clónica produce acidosis láctica materna, hipoxia e hipoperfusión uteroplacentaria. La frecuencia cardiaca fetal se enlentece durante 2,5 a 5 minutos tras una crisis, y el útero contraído suma el componente mecánico. El feto tolera mal una crisis prolongada, pero tolera mucho peor que la madre quede sin tratamiento.',
      epidemiologia: 'La mortalidad materna en mujeres con epilepsia es de <strong>5 a 12 veces</strong> la de la población general, y la mayoría de las muertes son súbitas en pacientes con crisis no controladas. En la hospitalización del parto, la muerte ocurrió en <strong>80 por cada 100 000</strong> mujeres con epilepsia frente a <strong>6 por 100 000</strong> sin ella (razón de momios ajustada 11,46).',
      factores_riesgo: ['Suspensión del antiepiléptico', 'Nivel sérico caído sin ajuste de dosis', 'Privación de sueño del trabajo de parto', 'Politerapia mal ajustada', 'Infección intercurrente'],
      clinica: 'Crisis continuas o sin recuperación de la conciencia entre ellas. En el trabajo de parto se suman hiperventilación, dolor, falta de sueño y aumento de la presión abdominal, que bajan el umbral.',
      criterios_dx: 'Mismo criterio que fuera del embarazo: crisis de <strong>5 minutos o más</strong>, o dos crisis sin recuperación de la conciencia entre ellas. Una crisis tónico-clónica durante el parto se maneja como estado epiléptico.',
      laboratorio: 'Glucemia capilar inmediata, electrolitos con calcio y magnesio, gasometría, nivel del antiepiléptico, y el laboratorio de preeclampsia si pasó la semana 20.',
      dx_diferencial: 'Eclampsia con crisis repetidas, que lleva magnesio además del manejo de la crisis, y encefalopatía posterior reversible, que suele requerir control de la presión.',
      tx_medico: 'Vía aérea, oxígeno, decúbito lateral izquierdo, dos accesos, monitoreo fetal continuo y aviso a obstetricia. El nacimiento se considera si el estado no cede o si la frecuencia cardiaca fetal no se recupera, pero no sustituye al tratamiento de la crisis.',
      tx_farmacologico: 'Primero <strong>benzodiacepina</strong>, sin reducir la dosis por el embarazo. Luego el antiepiléptico de segunda línea intravenoso, siendo el levetiracetam el de perfil más favorable. Si la paciente ya tomaba un antiepiléptico, se mantiene, por vía parenteral si no tolera la oral. El sulfato de magnesio se agrega solo si hay eclampsia: no es tratamiento del estado epiléptico.',
      criterios_uci: 'Todo estado epiléptico. Intubación si no cede a la segunda línea o si hay compromiso respiratorio.',
      criterios_tips: 'El detalle que se olvida en el parto: el antiepiléptico se sigue dando durante todo el trabajo de parto, y si la paciente no tolera la vía oral se cambia a parenteral, no se omite.',
      criterios_trasplante: 'Terapia intensiva, neurología y obstetricia al mismo tiempo. El manejo detallado por líneas vive en el tema de estado epiléptico.',
      algoritmo: ['Crisis de 5 minutos o más en embarazada', 'Vía aérea, oxígeno, decúbito lateral izquierdo, glucemia', 'Benzodiacepina a dosis plena', 'Segunda línea intravenosa y monitoreo fetal continuo', '¿Después de la semana 20 con hipertensión? Agregar magnesio', '¿No cede o el feto no se recupera? Valorar nacimiento']
    },
    {
      nombre: 'Parto, anestesia y vitamina K', color: '#5a7a4a',
      definicion: 'Tres decisiones del final del embarazo que suelen tomarse por costumbre y no por evidencia. <strong>La epilepsia no es indicación de cesárea.</strong>',
      fisiopatologia: 'El trabajo de parto baja el umbral convulsivo por hiperventilación, dolor, falta de sueño y aumento de la presión abdominal. Los inductores enzimáticos aceleran el metabolismo hepático de los factores dependientes de vitamina K, de donde viene la preocupación por el sangrado neonatal.',
      epidemiologia: 'En la hospitalización del parto, las mujeres con epilepsia tuvieron más <strong>preeclampsia</strong> (razón de momios ajustada 1,59), <strong>parto pretérmino</strong> (1,54), <strong>óbito</strong> (1,27) y <strong>cesárea</strong> (1,40), y estancia mayor de 6 días con razón de momios de 2,13 tras cesárea y 2,60 tras parto vaginal.',
      factores_riesgo: ['Crisis frecuentes o no controladas', 'Fármaco inductor enzimático', 'Privación de sueño durante el trabajo de parto', 'Suspensión del antiepiléptico por ayuno'],
      clinica: 'La paciente controlada tiene un parto normal. El riesgo se concentra en quien llega con crisis activas o en quien deja de recibir su fármaco por el ayuno del trabajo de parto.',
      criterios_dx: 'La <strong>vía vaginal es la ruta por defecto</strong>, y la cesárea se indica por causa obstétrica o por crisis frecuentes y persistentes. Durante el trabajo de parto, una crisis tónico-clónica o crisis que se repiten se manejan como estado epiléptico. Si la frecuencia cardiaca fetal no se recupera en 5 minutos tras una crisis, se considera terminar el parto.',
      laboratorio: 'Nivel del antiepiléptico al ingreso si lleva tiempo sin medirse, y nivel al nacimiento como punto de partida del ajuste puerperal.',
      dx_diferencial: 'Una convulsión intraparto obliga a reconsiderar eclampsia antes de atribuirla a la epilepsia.',
      tx_medico: 'Proteger el sueño, analgesia adecuada, evitar el ayuno prolongado y mantener el fármaco. La <strong>anestesia neuroaxial es la preferida</strong> para la cesárea; no hay recomendación específica sobre la técnica, pero las guías se inclinan por la peridural. Al recién nacido expuesto a inductores se le aplica <strong>1 mg de vitamina K1 intramuscular</strong> al nacer, que en la práctica recibe todo recién nacido.',
      tx_farmacologico: 'El antiepiléptico <strong>se mantiene durante todo el trabajo de parto</strong>, por vía parenteral si no tolera la oral. La vitamina K1 oral materna, de 10 a 20 mg al día en el tercer trimestre con fármacos inductores, aparece en guías antiguas con evidencia débil y no está respaldada por la guía actual; lo que no se discute es la dosis intramuscular al recién nacido. Con inductores también se mencionan corticoides prenatales 12 a 24 horas antes del nacimiento para la maduración pulmonar, cuando el nacimiento es pretérmino.',
      criterios_uci: 'Estado epiléptico intraparto o complicación hipertensiva grave.',
      criterios_tips: 'La epilepsia por sí sola no indica inducción ni cesárea: el modo de nacimiento lo deciden la obstetricia y el control de las crisis.',
      criterios_trasplante: 'Anestesiología desde antes del trabajo de parto, y neonatología si hubo exposición a fármaco de riesgo alto.',
      algoritmo: ['¿Crisis controladas y sin causa obstétrica? Parto vaginal', 'Mantener el antiepiléptico, parenteral si no tolera oral', 'Proteger sueño y analgesia', '¿Crisis intraparto? Manejo de estado epiléptico y monitoreo fetal', 'Vitamina K1 1 mg intramuscular al recién nacido']
    },
    {
      nombre: 'El puerperio', color: '#7a5aa8',
      definicion: 'La ventana donde aparece la <strong>intoxicación</strong>, por la razón más previsible: la dosis quedó alta cuando el aclaramiento volvió a la normalidad.',
      fisiopatologia: 'La inducción de la glucuronidación y el aumento de la filtración glomerular revierten en días a pocas semanas tras el nacimiento. Si la dosis se quedó en el valor del tercer trimestre, el nivel sube por encima del basal y aparecen mareo, diplopía, ataxia y somnolencia, justo cuando la madre tiene que cuidar a un recién nacido.',
      epidemiologia: 'Los empeoramientos de crisis se concentran en el primer trimestre y en el <strong>puerperio temprano</strong>, donde además coinciden el sueño roto y el cambio farmacocinético. Entre las mujeres con epilepsia, la depresión perinatal se asocia a politerapia, a crisis tónico-clónicas durante el embarazo y a dificultades con la lactancia.',
      factores_riesgo: ['Dosis de tercer trimestre sin plan de descenso', 'Lamotrigina y levetiracetam, los que más subieron de dosis', 'Privación de sueño', 'Antecedente de depresión'],
      clinica: 'Mareo, visión doble, ataxia y somnolencia en las primeras dos o tres semanas tras el nacimiento, que se confunden con el cansancio del puerperio.',
      criterios_dx: 'No hay criterio formal. La referencia es el <strong>nivel preconcepcional</strong>, al que se vuelve bajando la dosis de forma escalonada en las primeras 2 a 3 semanas, con la medición como guía.',
      laboratorio: 'Nivel sérico al nacimiento y <strong>cada 4 a 5 días durante 2 a 3 semanas</strong>, ajustando la dosis con cada resultado.',
      dx_diferencial: 'La somnolencia y el mareo del puerperio también pueden ser anemia, hipotiroidismo posparto, depresión o simple falta de sueño.',
      tx_medico: 'Bajar la dosis de forma programada, proteger al menos un bloque de sueño continuo con ayuda de la pareja o la familia, tamizar depresión, y dar consejo de seguridad para el cuidado del bebé: cambiarlo en el piso, bañarlo acompañada y no cargarlo en escaleras si hay crisis con alteración de la conciencia.',
      tx_farmacologico: 'El descenso es escalonado y guiado por niveles hasta volver a la dosis preconcepcional, no de un solo paso. En las pacientes que subieron mucho la dosis, sobre todo con lamotrigina, el descenso empieza en los primeros días tras el nacimiento.',
      criterios_uci: 'Intoxicación grave con compromiso del estado de alerta, o crisis en racimo por el descenso demasiado rápido.',
      criterios_tips: 'La cita puerperal de estas pacientes no es a las 6 semanas: es en la primera o segunda, y su motivo principal es la dosis.',
      criterios_trasplante: 'Neurología en las primeras dos semanas, salud mental si el tamizaje de depresión es positivo.',
      algoritmo: ['Nacimiento: medir nivel sérico', 'Bajar la dosis de forma escalonada hacia la preconcepcional', 'Repetir nivel cada 4 a 5 días por 2 a 3 semanas', 'Proteger un bloque de sueño continuo', 'Tamizar depresión y dar consejo de seguridad']
    },
    {
      nombre: 'Lactancia', color: '#2f6b5a',
      definicion: 'La respuesta es sí, y con pocos matices: <strong>se amamanta</strong>. La pregunta que hay que desarmar es la de siempre, si el fármaco pasa a la leche.',
      fisiopatologia: 'Todos los antiepilépticos pasan a la leche en alguna medida, pero lo que llega al lactante depende de la unión a proteínas, la liposolubilidad y, sobre todo, de su propia capacidad de eliminarlo. La exposición por leche es un orden de magnitud menor que la exposición in utero, que ya ocurrió.',
      epidemiologia: 'En lactantes amamantados por madres con epilepsia, <strong>el 49 % de las concentraciones estuvo por debajo del límite de cuantificación</strong>, y la mediana del porcentaje respecto a la concentración materna fue del <strong>0,3 % al 44,2 %</strong> según el fármaco. El estudio concluye que estos hallazgos apoyan amamantar.',
      factores_riesgo: ['Fenobarbital y primidona, por sedación del lactante', 'Prematuridad', 'Politerapia', 'Lactante que gana poco peso o duerme en exceso'],
      clinica: 'Lo que se vigila es el lactante, no el nivel: somnolencia excesiva, desinterés por la alimentación, poco aumento de peso o irritabilidad con llanto inconsolable.',
      criterios_dx: 'No aplica.',
      laboratorio: 'No se miden niveles en el lactante de rutina. Se consideran solo si aparecen datos de sedación o de mal incremento ponderal.',
      dx_diferencial: 'Antes de culpar al fármaco, la succión ineficaz, el frenillo, la infección y la ictericia explican la mayoría de los problemas de alimentación del recién nacido.',
      tx_medico: 'Recomendar la lactancia de forma activa, apoyar la técnica, y organizar el sueño de forma que amamantar no cueste la noche entera: un biberón de leche extraída en la toma nocturna permite dormir un bloque continuo, que es lo que protege de las crisis.',
      tx_farmacologico: 'No se cambia ni se suspende el antiepiléptico para amamantar. Con fenobarbital o primidona se vigila más de cerca al lactante por sedación, y si aparece somnolencia marcada con poco aumento de peso se suspende la lactancia mientras se valora.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'El consejo de no amamantar por tomar un antiepiléptico sigue siendo frecuente y es incorrecto: priva al niño del beneficio de la leche por una exposición mucho menor que la que ya recibió en el útero.',
      criterios_trasplante: 'Consejería en lactancia, y pediatría si el lactante presenta sedación o escaso incremento ponderal.',
      algoritmo: ['¿Madre con epilepsia que desea amamantar? Sí se amamanta', 'Vigilar sedación, alimentación y peso del lactante', 'Organizar un bloque de sueño con leche extraída', '¿Sedación marcada con poco peso? Valorar con pediatría']
    },
    {
      nombre: 'Anticoncepción con antiepilépticos', color: '#4a6fa5',
      definicion: 'El cierre del círculo: si dos tercios de estos embarazos no son planeados, <strong>la anticoncepción es parte del tratamiento de la epilepsia</strong>. Y la interacción va en los dos sentidos.',
      fisiopatologia: 'Los inductores enzimáticos aceleran el metabolismo de los esteroides anticonceptivos y bajan su eficacia. En sentido contrario, el etinilestradiol induce la glucuronidación de la lamotrigina y baja su concentración, con riesgo de crisis al iniciarlo y de intoxicación en la semana de descanso. No son los progestágenos los responsables, es el estrógeno.',
      epidemiologia: 'Los fármacos con esta interacción son <strong>fenitoína, carbamazepina, barbitúricos, primidona, topiramato y oxcarbazepina</strong>. El levetiracetam, la lamotrigina y el valproico no son inductores relevantes de los anticonceptivos, aunque la lamotrigina sí sufre el efecto del estrógeno.',
      factores_riesgo: ['Inductor enzimático y anticonceptivo hormonal combinado a la vez', 'Lamotrigina en monoterapia con un anticonceptivo con estrógeno', 'Inicio o suspensión del anticonceptivo sin medir el nivel', 'Confiar la anticoncepción a la pastilla de progestina sola con un inductor'],
      clinica: 'La falla anticonceptiva con un inductor se presenta como un embarazo no planeado en una paciente que tomaba su método correctamente: no es falta de apego.',
      criterios_dx: 'Los criterios de elegibilidad son claros. Con un <strong>inductor</strong>: el <strong>DIU de cobre y el de levonorgestrel son categoría 1</strong>, y el <strong>inyectable de depósito también es categoría 1</strong> porque su eficacia no baja. Los <strong>combinados son categoría 3</strong>, y reducen también la eficacia de la pastilla de progestina sola y del implante de etonogestrel. Con <strong>lamotrigina en monoterapia</strong>, los combinados son <strong>categoría 3</strong>, por la caída del nivel de lamotrigina; eso no aplica si además toma valproico u otro no inductor.',
      laboratorio: 'Nivel sérico de lamotrigina al iniciar o suspender un anticonceptivo con estrógeno, porque la dosis casi siempre hay que moverla.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Con un inductor, el método de elección es el <strong>dispositivo intrauterino</strong>, de cobre o de levonorgestrel, porque su eficacia no depende del metabolismo hepático. El inyectable de depósito es la alternativa. Si pese a todo se elige un combinado, debe llevar al menos <strong>30 microgramos de etinilestradiol</strong>.',
      tx_farmacologico: 'Si la paciente toma lamotrigina y se inicia un combinado, el nivel baja y hay que <strong>subir la dosis de lamotrigina</strong>; al suspenderlo, hay que bajarla, porque el nivel rebota. La anticoncepción de emergencia con progestina pierde eficacia con inductores, de modo que el dispositivo de cobre es la opción más confiable en ese escenario.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'La interacción se olvida en los dos sentidos: el inductor baja la eficacia del método, y el estrógeno baja el nivel de la lamotrigina. Las dos cosas producen daño y las dos se previenen preguntando.',
      criterios_trasplante: 'Planificación familiar, idealmente en la misma consulta de neurología.',
      algoritmo: ['¿Toma un inductor? DIU de cobre o de levonorgestrel', 'Alternativa: inyectable de depósito', '¿Insiste en combinado? Mínimo 30 microgramos de etinilestradiol', '¿Toma lamotrigina y se inicia estrógeno? Medir nivel y subir dosis', '¿Se suspende el estrógeno? Bajar la dosis de lamotrigina']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres preguntas en cada visita, desde la consulta preconcepcional hasta el puerperio: ¿el fármaco es el correcto para esta etapa?, ¿el nivel sérico sostiene el basal?, ¿está protegido el sueño?',
    parametros: [
      'Fecha de la última crisis y tipo de crisis, en cada visita',
      'Nivel sérico por trimestre, y mensual con lamotrigina o levetiracetam',
      'Apego, vómito y medicamentos nuevos que interactúen, preguntados antes de subir la dosis',
      'Horas de sueño continuo',
      'Dosis de ácido fólico y fecha en que se inició',
      'Vigilancia fetal programada según el fármaco: ultrasonido anatómico, ecocardiograma o crecimiento',
      'Presión arterial y proteinuria, por el riesgo aumentado de preeclampsia',
      'En el puerperio: nivel cada 4 a 5 días por 2 a 3 semanas y descenso escalonado de la dosis',
      'Tamizaje de depresión perinatal y plan de anticoncepción antes del alta'
    ],
    criterios_uci_general: 'Estado epiléptico, crisis en racimo, convulsión con déficit focal nuevo, sospecha de trombosis venosa cerebral o hemorragia, eclampsia con crisis repetidas y compromiso respiratorio o traumatismo mayor por caída.',
    criterios_tips_general: 'Para el alta del puerperio: dosis ya en descenso con nivel documentado, cita de neurología en las primeras dos semanas, método anticonceptivo elegido y compatible con el fármaco, lactancia establecida, tamizaje del neurodesarrollo anotado para el niño expuesto, e instrucciones escritas de seguridad en el cuidado del bebé.',
    criterios_trasplante_general: 'Neurología y medicina materno-fetal desde antes de concebir y en cada trimestre. Anestesiología antes del trabajo de parto. Neonatología si hubo exposición a fármaco de riesgo alto. Cardiología pediátrica con fenobarbital. Planificación familiar antes del alta. Terapia intensiva ante estado epiléptico. Salud mental si el tamizaje de depresión es positivo.',
    prevencion: '<strong>Antes de concebir</strong>: elegir el fármaco de menor riesgo que controle esa epilepsia, simplificar a monoterapia, usar la dosis eficaz más baja, registrar el nivel sérico basal con la paciente libre de crisis, iniciar al menos 0,4 mg de ácido fólico al día y asegurar un método anticonceptivo compatible mientras tanto. <strong>Durante</strong>: no retirar ni cambiar un fármaco que controla crisis tónico-clónicas, vigilar niveles y ajustar la dosis, proteger el sueño, y programar el ultrasonido anatómico detallado a toda expuesta más el ecocardiograma o la vigilancia del crecimiento que corresponda. <strong>Después</strong>: bajar la dosis de forma escalonada con niveles seriados, amamantar, tamizar depresión, dejar la anticoncepción resuelta y anotar el tamizaje del neurodesarrollo del niño. La intervención con más impacto de toda la lista es la <strong>consulta preconcepcional</strong>, porque más de dos tercios de estos embarazos llegan sin planearse.'
  }
};

export const compCites = {
  'Lo que cambia el embarazo': { definicion: [1, 2], fisiopatologia: [1, 3], epidemiologia: [2], factores_riesgo: [1, 4], clinica: [1], criterios_dx: [1, 3], laboratorio: [3], dx_diferencial: [1, 12], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1, 4], criterios_trasplante: [1] },
  'Quién empeora y quién no': { definicion: [4], fisiopatologia: [3, 4], epidemiologia: [4], factores_riesgo: [4], clinica: [4], criterios_dx: [4], laboratorio: [1, 3], dx_diferencial: [4], tx_medico: [1, 4], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [4], criterios_trasplante: [1] },
  'La consulta preconcepcional': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 11], clinica: [1], criterios_dx: [1], laboratorio: [1, 3], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Ácido fólico': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Valproico: el que se evita': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Topiramato y fenobarbital': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [8], criterios_trasplante: [1] },
  'Los tres de menor riesgo': { definicion: [1], fisiopatologia: [1, 3], epidemiologia: [1, 8], factores_riesgo: [3, 11], clinica: [3], laboratorio: [3], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1, 8], criterios_trasplante: [1] },
  'El desarrollo del niño expuesto': { definicion: [1], fisiopatologia: [1], epidemiologia: [1, 8], factores_riesgo: [1, 8], clinica: [1], laboratorio: [1], dx_diferencial: [1, 7], tx_medico: [1], tx_farmacologico: [1, 8], criterios_tips: [7], criterios_trasplante: [1] },
  'Lo que no se hace una vez embarazada': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], laboratorio: [3], dx_diferencial: [12], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Niveles séricos y ajuste de dosis': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3, 11], clinica: [3], criterios_dx: [1, 3], laboratorio: [3, 10], dx_diferencial: [3], tx_medico: [1, 10], tx_farmacologico: [1], criterios_uci: [1, 10], criterios_tips: [3], criterios_trasplante: [10] },
  'Vigilancia fetal del expuesto': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1] },
  'Una convulsión en el embarazo': { definicion: [12], fisiopatologia: [9, 12], epidemiologia: [9, 12], factores_riesgo: [9, 12], clinica: [9, 12], criterios_dx: [12], laboratorio: [12], dx_diferencial: [9, 12], tx_medico: [12], tx_farmacologico: [12], criterios_uci: [12], criterios_tips: [9, 12], criterios_trasplante: [12] },
  'Estado epiléptico en la embarazada': { definicion: [10], fisiopatologia: [10], epidemiologia: [1, 5], factores_riesgo: [1, 10], clinica: [10], criterios_dx: [10], laboratorio: [10, 12], dx_diferencial: [12], tx_medico: [10], tx_farmacologico: [10], criterios_uci: [10], criterios_tips: [10], criterios_trasplante: [10] },
  'Parto, anestesia y vitamina K': { definicion: [10], fisiopatologia: [10], epidemiologia: [5], factores_riesgo: [10], clinica: [10], criterios_dx: [10], laboratorio: [10], dx_diferencial: [12], tx_medico: [10], tx_farmacologico: [10], criterios_uci: [10], criterios_tips: [10], criterios_trasplante: [10] },
  'El puerperio': { definicion: [10], fisiopatologia: [3, 10], epidemiologia: [4, 10], factores_riesgo: [3, 10], clinica: [10], criterios_dx: [3, 10], laboratorio: [10], dx_diferencial: [10], tx_medico: [10], tx_farmacologico: [10], criterios_uci: [10], criterios_tips: [10], criterios_trasplante: [10] },
  'Lactancia': { definicion: [6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [6, 10], clinica: [10], laboratorio: [6], dx_diferencial: [10], tx_medico: [10], tx_farmacologico: [6, 10], criterios_tips: [6], criterios_trasplante: [10] },
  'Anticoncepción con antiepilépticos': { definicion: [1, 11], fisiopatologia: [11], epidemiologia: [11], factores_riesgo: [11], clinica: [11], criterios_dx: [11], laboratorio: [11], tx_medico: [11], tx_farmacologico: [11], criterios_tips: [11], criterios_trasplante: [11] }
};

export const estigmasTitulo = 'Pistas en la consulta';
export const estigmas = [
  { s: 'Prueba de embarazo positiva y fármaco suspendido por la paciente', p: 'Reiniciarlo hoy', desc: 'La exposición ya ocurrió; retirarlo solo agrega crisis.' },
  { s: 'Lamotrigina y una crisis en el segundo trimestre', p: 'Nivel sérico caído', desc: 'Es la que más baja: hasta 56 % respecto al posparto.' },
  { s: 'Mareo y diplopía en la segunda semana del puerperio', p: 'Dosis que quedó alta', desc: 'El aclaramiento volvió a lo normal y nadie bajó la dosis.' },
  { s: 'Embarazo no planeado en paciente con carbamazepina', p: 'Falla por interacción', desc: 'El inductor bajó la eficacia del anticonceptivo, no el apego.' },
  { s: 'Primera convulsión de la vida después de la semana 20', p: 'Eclampsia hasta demostrar lo contrario', desc: 'Hasta un tercio no tiene hipertensión ni proteinuria previas.' },
  { s: 'Convulsión con cefalea de días y déficit focal en el puerperio', p: 'Trombosis venosa cerebral', desc: 'Venografía por resonancia, no solo magnesio.' },
  { s: 'Topiramato indicado por migraña en una mujer joven', p: 'Revisar la indicación, no el fármaco', desc: 'Fuera de la epilepsia, se suspende.' },
  { s: 'Ácido fólico iniciado al saberse embarazada', p: 'Llegó tarde para el tubo neural', desc: 'Sirve al neurodesarrollo; el cierre fue en la cuarta semana.' }
];

export const escalaRefs = {
  'Riesgo de malformación por fármaco (calculadora disponible)': [1],
  'Caída esperada del nivel sérico (calculadora disponible)': [3],
  'Riesgo de empeoramiento de crisis (calculadora disponible)': [4],
  'Lista preconcepcional (calculadora disponible)': [1],
  'Anticoncepción con antiepilépticos (calculadora disponible)': [11]
};
export const escalaCalc = {
  'Riesgo de malformación por fármaco (calculadora disponible)': 'riesgoMalformacionFAE',
  'Caída esperada del nivel sérico (calculadora disponible)': 'nivelFAEEmbarazo',
  'Riesgo de empeoramiento de crisis (calculadora disponible)': 'riesgoCrisisEmbarazo',
  'Lista preconcepcional (calculadora disponible)': 'planPreconcepcional',
  'Anticoncepción con antiepilépticos (calculadora disponible)': 'anticoncepcionFAE'
};

export const compGroups = [
  { title: 'Antes de concebir', items: ['Lo que cambia el embarazo', 'Quién empeora y quién no', 'La consulta preconcepcional', 'Ácido fólico'] },
  { title: 'Elegir el antiepiléptico', items: ['Valproico: el que se evita', 'Topiramato y fenobarbital', 'Los tres de menor riesgo', 'El desarrollo del niño expuesto', 'Lo que no se hace una vez embarazada'] },
  { title: 'Durante el embarazo', items: ['Niveles séricos y ajuste de dosis', 'Vigilancia fetal del expuesto', 'Una convulsión en el embarazo', 'Estado epiléptico en la embarazada'] },
  { title: 'Parto, puerperio y después', items: ['Parto, anestesia y vitamina K', 'El puerperio', 'Lactancia', 'Anticoncepción con antiepilépticos'] }
];

export const complicacionesIntro = 'Diecisiete fichas, en el orden en que se toman las decisiones: lo que cambia el embarazo y a quién, la consulta que hay que hacer antes de concebir, la elección del fármaco con sus números, el manejo de la urgencia y el parto, y un puerperio donde la dosis sobra tanto como faltaba el mes anterior.';

export const modalLabels = {
  itemName: 'Ficha',
  fisiopatologia: 'Cómo ocurre',
  epidemiologia: 'Los números',
  factores_riesgo: 'Qué lo favorece',
  clinica: 'En la consulta',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  dx_diferencial: 'Qué más puede ser',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  criterios_uci: 'Alarma',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  algoritmo: 'Paso a paso',
  monitorizacionTitulo: 'La visita de control',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Aquí el estudio no busca un diagnóstico: busca tres datos con los que se toman todas las decisiones del embarazo. El tipo de crisis, la fecha de la última y el nivel sérico de la paciente cuando estaba libre de crisis.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Reconocerlo' },
  { id: 'clasificacion', label: 'Elegir el fármaco' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Visita de control' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Mujer con epilepsia que puede embarazarse', color: '#6b4f9a', target: 'definicion' },
  branches: [
    {
      title: 'No está embarazada',
      sub: 'Aquí se cambia el fármaco',
      color: '#2f6b5a',
      target: 'La consulta preconcepcional',
      leaves: [
        { title: 'Simplificar a monoterapia de riesgo bajo', sub: 'Lamotrigina, levetiracetam u oxcarbazepina', target: 'Los tres de menor riesgo' },
        { title: 'Folato desde hoy', sub: 'Al menos 0,4 mg al día', target: 'Ácido fólico' },
        { title: 'Nivel sérico basal y anticoncepción', sub: 'DIU si toma un inductor', target: 'Anticoncepción con antiepilépticos' }
      ]
    },
    {
      title: 'Ya está embarazada',
      sub: 'Aquí se cambia la dosis, no el fármaco',
      color: '#8c2e3a',
      target: 'Lo que no se hace una vez embarazada',
      leaves: [
        { title: 'Niveles por trimestre, o mensual', sub: 'Meta: el 100 % del nivel basal', target: 'Niveles séricos y ajuste de dosis' },
        { title: 'Ultrasonido anatómico a toda expuesta', sub: 'Más ecocardiograma o crecimiento según el fármaco', target: 'Vigilancia fetal del expuesto' },
        { title: 'Parto vaginal por defecto', sub: 'Mantener el fármaco durante el trabajo de parto', target: 'Parto, anestesia y vitamina K' }
      ]
    },
    {
      title: 'Convulsionó',
      sub: 'Primero decidir qué está convulsionando',
      color: '#9a4f6a',
      target: 'Una convulsión en el embarazo',
      leaves: [
        { title: 'Después de la semana 20', sub: 'Eclampsia hasta demostrar lo contrario', target: 'Una convulsión en el embarazo' },
        { title: 'Focal, con déficit o que no cede', sub: 'Imagen: encefalopatía posterior o trombosis venosa', target: 'Una convulsión en el embarazo' },
        { title: 'Cinco minutos o más', sub: 'Estado epiléptico, tratado igual que fuera del embarazo', target: 'Estado epiléptico en la embarazada' }
      ]
    },
    {
      title: 'Ya nació',
      sub: 'La dosis que faltaba ahora sobra',
      color: '#4a6fa5',
      target: 'El puerperio',
      leaves: [
        { title: 'Bajar la dosis en 2 a 3 semanas', sub: 'Nivel cada 4 a 5 días', target: 'El puerperio' },
        { title: 'Amamantar', sub: 'El 49 % de las concentraciones no es cuantificable', target: 'Lactancia' },
        { title: 'Tamizaje del neurodesarrollo del niño', sub: 'Para todo expuesto, sin excepción', target: 'El desarrollo del niño expuesto' }
      ]
    }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [1, 3], no_invasivos: [1, 4], imagen: [9, 12] };
export const clasificacionCite = [1];
export const seguimientoCite = [1, 3, 10];
export const figurasDefinicion = ['tres-caminos-convulsion'];
export const figurasClasificacion = ['escalera-malformaciones'];

export const figuras = {
  'escalera-malformaciones': {
    titulo: 'Malformación mayor en monoterapia, por fármaco',
    fuente: 'Prevalencias de la guía AAN/AES/SMFM 2024, en porcentaje. La línea punteada es la población general.',
    html: `<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;">
  <text x="8" y="18" font-size="12" font-weight="700" fill="var(--ink)">Prevalencia de malformación mayor (%)</text>
  <line x1="92" y1="34" x2="92" y2="268" stroke="var(--line)" stroke-width="1"/>
  <line x1="92" y1="268" x2="452" y2="268" stroke="var(--line)" stroke-width="1"/>
  <line x1="196" y1="34" x2="196" y2="268" stroke="var(--ink-dim)" stroke-width="1" stroke-dasharray="4 3" opacity="0.7"/>
  <text x="200" y="46" font-size="9" fill="var(--ink-dim)">2,9 % población general</text>
  <g font-size="10" fill="var(--ink)">
    <text x="88" y="66" text-anchor="end">Lamotrigina</text>
    <text x="88" y="86" text-anchor="end">Oxcarbazepina</text>
    <text x="88" y="106" text-anchor="end">Levetiracetam</text>
    <text x="88" y="126" text-anchor="end">Zonisamida</text>
    <text x="88" y="146" text-anchor="end">Carbamazepina</text>
    <text x="88" y="166" text-anchor="end">Topiramato</text>
    <text x="88" y="186" text-anchor="end">Fenitoína</text>
    <text x="88" y="206" text-anchor="end">Fenobarbital</text>
    <text x="88" y="226" text-anchor="end">Valproico</text>
    <text x="88" y="246" text-anchor="end">Primidona</text>
  </g>
  <g>
    <rect x="92" y="56" width="107" height="13" fill="#2f6b5a" opacity="0.85"/>
    <rect x="92" y="76" width="110" height="13" fill="#2f6b5a" opacity="0.85"/>
    <rect x="92" y="96" width="122" height="13" fill="#2f6b5a" opacity="0.85"/>
    <rect x="92" y="116" width="137" height="13" fill="#b08a2e" opacity="0.85"/>
    <rect x="92" y="136" width="153" height="13" fill="#b08a2e" opacity="0.85"/>
    <rect x="92" y="156" width="156" height="13" fill="#b08a2e" opacity="0.85"/>
    <rect x="92" y="176" width="180" height="13" fill="#b08a2e" opacity="0.85"/>
    <rect x="92" y="196" width="211" height="13" fill="#8c2e3a" opacity="0.9"/>
    <rect x="92" y="216" width="338" height="13" fill="#8c2e3a" opacity="0.9"/>
    <rect x="92" y="236" width="355" height="13" fill="#8c2e3a" opacity="0.9"/>
  </g>
  <g font-size="9" fill="var(--ink)" font-weight="700">
    <text x="205" y="66">3,1</text>
    <text x="208" y="86">3,1</text>
    <text x="220" y="106">3,5</text>
    <text x="235" y="126">3,9</text>
    <text x="251" y="146">4,4</text>
    <text x="254" y="166">4,5</text>
    <text x="278" y="186">5,1</text>
    <text x="309" y="206">6,0</text>
    <text x="336" y="226" fill="#fff">9,7</text>
    <text x="353" y="246" fill="#fff">10,2</text>
  </g>
  <text x="8" y="288" font-size="9" fill="var(--ink-dim)">Los tres primeros tienen más de 1000 exposiciones estudiadas. La primidona se metaboliza a fenobarbital.</text>
</svg>`
  },
  'caida-niveles': {
    titulo: 'Cuánto cae la concentración durante el embarazo',
    fuente: 'Caída de la concentración normalizada por dosis frente al posparto, estudio MONEAD.',
    html: `<svg viewBox="0 0 440 250" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;">
  <text x="8" y="18" font-size="12" font-weight="700" fill="var(--ink)">Caída del nivel sérico respecto al posparto (%)</text>
  <line x1="118" y1="34" x2="118" y2="212" stroke="var(--line)" stroke-width="1"/>
  <line x1="118" y1="212" x2="430" y2="212" stroke="var(--line)" stroke-width="1"/>
  <line x1="313" y1="34" x2="313" y2="212" stroke="#8c2e3a" stroke-width="1" stroke-dasharray="4 3" opacity="0.8"/>
  <text x="246" y="46" font-size="9" fill="var(--ink-dim)">35 % de caída: umbral de alarma</text>
  <g font-size="10" fill="var(--ink)">
    <text x="114" y="68" text-anchor="end">Lamotrigina</text>
    <text x="114" y="94" text-anchor="end">Lacosamida</text>
    <text x="114" y="120" text-anchor="end">Levetiracetam</text>
    <text x="114" y="146" text-anchor="end">Oxcarbazepina</text>
    <text x="114" y="172" text-anchor="end">Zonisamida</text>
    <text x="114" y="198" text-anchor="end">Carbamazepina</text>
  </g>
  <g>
    <rect x="118" y="58" width="300" height="14" fill="#6b4f9a" opacity="0.9"/>
    <rect x="118" y="84" width="213" height="14" fill="#6b4f9a" opacity="0.75"/>
    <rect x="118" y="110" width="197" height="14" fill="#6b4f9a" opacity="0.75"/>
    <rect x="118" y="136" width="174" height="14" fill="#6b4f9a" opacity="0.6"/>
    <rect x="118" y="162" width="159" height="14" fill="#6b4f9a" opacity="0.6"/>
    <rect x="118" y="188" width="93" height="14" fill="#6b4f9a" opacity="0.45"/>
  </g>
  <g font-size="9" fill="var(--ink)" font-weight="700">
    <text x="410" y="69" text-anchor="end" fill="#fff">56,1</text>
    <text x="337" y="95">39,9</text>
    <text x="321" y="121">36,8</text>
    <text x="298" y="147">32,6</text>
    <text x="283" y="173">29,8</text>
    <text x="217" y="199">17,3</text>
  </g>
  <text x="8" y="232" font-size="9" fill="var(--ink-dim)">El topiramato no mostró cambio significativo. La meta no es un rango de laboratorio: es el nivel</text>
  <text x="8" y="244" font-size="9" fill="var(--ink-dim)">preconcepcional de esa paciente, y por debajo del 65 % de ese valor aumentan las crisis.</text>
</svg>`
  },
  'tres-caminos-convulsion': {
    titulo: 'Convulsión en el embarazo: tres caminos',
    fuente: 'Construida con los criterios de la ACOG 222 y los datos de encefalopatía posterior reversible en eclampsia.',
    html: `<svg viewBox="0 0 460 290" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;">
  <rect x="150" y="10" width="160" height="34" rx="6" fill="#6b4f9a" opacity="0.9"/>
  <text x="230" y="32" font-size="12" font-weight="700" fill="#fff" text-anchor="middle">Embarazada que convulsiona</text>
  <line x1="230" y1="44" x2="230" y2="60" stroke="var(--line)" stroke-width="1.5"/>
  <line x1="78" y1="60" x2="382" y2="60" stroke="var(--line)" stroke-width="1.5"/>
  <line x1="78" y1="60" x2="78" y2="78" stroke="var(--line)" stroke-width="1.5"/>
  <line x1="230" y1="60" x2="230" y2="78" stroke="var(--line)" stroke-width="1.5"/>
  <line x1="382" y1="60" x2="382" y2="78" stroke="var(--line)" stroke-width="1.5"/>

  <rect x="12" y="78" width="132" height="40" rx="5" fill="var(--accent-fg)" opacity="0.12" stroke="#2f6b5a"/>
  <text x="78" y="94" font-size="10" font-weight="700" fill="var(--ink)" text-anchor="middle">Epilepsia conocida</text>
  <text x="78" y="110" font-size="9" fill="var(--ink-dim)" text-anchor="middle">Crisis igual a las previas</text>

  <rect x="164" y="78" width="132" height="40" rx="5" fill="#9a4f6a" opacity="0.18" stroke="#9a4f6a"/>
  <text x="230" y="94" font-size="10" font-weight="700" fill="var(--ink)" text-anchor="middle">Después de la semana 20</text>
  <text x="230" y="110" font-size="9" fill="var(--ink-dim)" text-anchor="middle">Eclampsia hasta lo contrario</text>

  <rect x="316" y="78" width="132" height="40" rx="5" fill="#4a6fa5" opacity="0.18" stroke="#4a6fa5"/>
  <text x="382" y="94" font-size="10" font-weight="700" fill="var(--ink)" text-anchor="middle">Focal, déficit o no cede</text>
  <text x="382" y="110" font-size="9" fill="var(--ink-dim)" text-anchor="middle">Cefalea de días, papiledema</text>

  <line x1="78" y1="118" x2="78" y2="138" stroke="var(--line)" stroke-width="1.5"/>
  <line x1="230" y1="118" x2="230" y2="138" stroke="var(--line)" stroke-width="1.5"/>
  <line x1="382" y1="118" x2="382" y2="138" stroke="var(--line)" stroke-width="1.5"/>

  <rect x="12" y="138" width="132" height="54" rx="5" fill="none" stroke="var(--line)"/>
  <text x="78" y="155" font-size="9" fill="var(--ink)" text-anchor="middle">Nivel sérico, apego</text>
  <text x="78" y="169" font-size="9" fill="var(--ink)" text-anchor="middle">Benzodiacepina si sigue</text>
  <text x="78" y="183" font-size="9" fill="var(--ink)" text-anchor="middle">Subir la dosis de base</text>

  <rect x="164" y="138" width="132" height="54" rx="5" fill="none" stroke="var(--line)"/>
  <text x="230" y="155" font-size="9" fill="var(--ink)" text-anchor="middle">Presión, plaquetas,</text>
  <text x="230" y="169" font-size="9" fill="var(--ink)" text-anchor="middle">creatinina, AST, DHL</text>
  <text x="230" y="183" font-size="9" font-weight="700" fill="var(--ink)" text-anchor="middle">Sulfato de magnesio</text>

  <rect x="316" y="138" width="132" height="54" rx="5" fill="none" stroke="var(--line)"/>
  <text x="382" y="155" font-size="9" fill="var(--ink)" text-anchor="middle">Resonancia sin gadolinio</text>
  <text x="382" y="169" font-size="9" fill="var(--ink)" text-anchor="middle">Venografía si hay cefalea</text>
  <text x="382" y="183" font-size="9" fill="var(--ink)" text-anchor="middle">progresiva o déficit</text>

  <rect x="12" y="206" width="436" height="34" rx="5" fill="#8c2e3a" opacity="0.12" stroke="#8c2e3a"/>
  <text x="230" y="222" font-size="10" font-weight="700" fill="var(--ink)" text-anchor="middle">Los dos caminos se cruzan: la eclampsia puede no tener hipertensión previa,</text>
  <text x="230" y="235" font-size="10" fill="var(--ink)" text-anchor="middle">y el 16 % de las eclampsias desarrolla encefalopatía posterior reversible.</text>

  <text x="12" y="262" font-size="9" fill="var(--ink-dim)">El magnesio no controla una crisis epiléptica y la benzodiacepina no trata la preeclampsia:</text>
  <text x="12" y="276" font-size="9" fill="var(--ink-dim)">confundir los caminos cuesta las dos cosas. Si dura 5 minutos o más, es estado epiléptico.</text>
</svg>`
  }
};
