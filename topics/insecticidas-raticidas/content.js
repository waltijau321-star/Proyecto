// topics/insecticidas-raticidas/content.js - Intoxicación por insecticidas y raticidas (Farmacología Clínica y Toxicología, módulo 138).
// Fuentes, leídas en los pasajes que se citan (los números son los de bibliografia[]):
//   [1] Eddleston y Chowdhury 2016: revisión farmacológica (atropina, oximas, lo que se ensaya y no se ha probado).
//   [2] Eddleston 2008, Lancet: revisión del manejo, química de los grupos alquilo, envejecimiento y panel de tratamiento.
//   [3] Eddleston 2004, Crit Care: el protocolo de atropinización por dosis dobladas, con su hoja de observación.
//   [4] Konickx 2014: 1957 pacientes atropinizados sin oxígeno; 0,2 % de muerte cardiaca en 3 horas.
//   [5] Lamb 2016: 1288 intoxicados por carbamatos; letalidad por compuesto y ausencia de síndrome intermedio.
//   [6] Khanal 2026: predictores y manejo del síndrome intermedio. [7] Malaviya 2023: escala POP en 60 pacientes.
//   [8] Kim 2015 y [9] Silwal 2023: piretroides (hiperglucemia como predictor; prueba de reto con atropina).
//   [10] Juárez-Martínez 2023, Hospital Juárez de México: fosfuro de zinc. [11] Shukla 2024: insulina en fosfuro de aluminio.
//   [12] Kodali 2019: superwarfarinas. [13] Moreno-Godínez 2024: muertes por plaguicidas en México, 2000 a 2021.
// Lo que el tema resuelve así:
//   - La atropina se dosifica por respuesta, no por kilos: el protocolo de [3] con los cinco parámetros es el eje del tema.
//   - "Oxígeno antes que atropina" se dejó caer: [4] mide lo que esa frase costaba y [1] y [2] ya no la sostienen.
//   - Las oximas se presentan con su incertidumbre: [1] y [2] dan la dosis de la OMS y, a la vez, los ensayos que no hallaron beneficio.
//   - Carbamatos: no llevan oxima y su letalidad depende de la formulación, no del compuesto [5].
//   - Los fosfuros y las superwarfarinas no son colinérgicos y no llevan atropina: por eso el tema abre con el toxídrome, no con el frasco.
//   - Los números mexicanos (55 % intencional, pico a los 15 a 19 años) vienen de [13]; el fosfuro de zinc no está restringido en México [10].
//   - El paracetamol y los alcoholes tóxicos viven en otros temas; aquí solo se nombran como diagnóstico diferencial.

export const meta = {
  id: 'insecticidas-raticidas',
  titulo: 'Intoxicación por insecticidas y raticidas',
  accent: '#5a7a3a'
};

export const definicionText = `<p style="margin:0 0 14px;">Un plaguicida ingerido no se trata por su nombre comercial sino por el <strong>toxídrome</strong> que produce. Cuatro grupos cubren casi todo lo que llega a urgencias:</p>
<p style="margin:0 0 14px;"><strong>Organofosforados y carbamatos</strong> inhiben la acetilcolinesterasa y dan un síndrome colinérgico: pupilas puntiformes, sudor, broncorrea, bradicardia e insuficiencia respiratoria. <strong>Piretroides</strong> actúan sobre el canal de sodio y se parecen, pero no responden a la atropina. <strong>Fosfuros</strong> de zinc o de aluminio liberan fosfina y matan por choque cardiogénico, sin antídoto. <strong>Raticidas anticoagulantes</strong> de segunda generación sangran semanas después, con un INR altísimo.</p>
<p style="margin:0;">El orden de los primeros minutos en el cuadro colinérgico: <strong>vía aérea, atropina en dosis que se doblan, líquidos y oxima</strong>. La descontaminación va al final, cuando el paciente ya está estable.</p>`;
export const definicionCite = [3];

export const bibliografia = [
  'Eddleston M, Chowdhury FR. Pharmacological treatment of organophosphorus insecticide poisoning: the old and the (possible) new. Br J Clin Pharmacol. 2016;81(3):462-470. doi:10.1111/bcp.12784',
  'Eddleston M, Buckley NA, Eyer P, Dawson AH. Management of acute organophosphorus pesticide poisoning. Lancet. 2008;371(9612):597-607. doi:10.1016/S0140-6736(07)61202-1',
  'Eddleston M, Dawson A, Karalliedde L, et al. Early management after self-poisoning with an organophosphorus or carbamate pesticide: a treatment protocol for junior doctors. Crit Care. 2004;8(6):R391-R397. doi:10.1186/cc2953',
  'Konickx LA, Bingham K, Eddleston M. Is oxygen required before atropine administration in organophosphorus or carbamate pesticide poisoning? A cohort study. Clin Toxicol (Phila). 2014;52(5):531-537. doi:10.3109/15563650.2014.915411',
  'Lamb T, Selvarajah LR, Mohamed F, et al. High lethality and minimal variation after acute self-poisoning with carbamate insecticides in Sri Lanka: implications for global suicide prevention. Clin Toxicol (Phila). 2016;54(8):624-631. doi:10.1080/15563650.2016.1187735',
  'Khanal K, Poudel S. Predictors of intermediate syndrome after organophosphorus poisoning and its management in Nepal. Acute Crit Care. 2026;41(2):262-269. doi:10.4266/acc.002825',
  'Malaviya NB, Parikh R, Pancholi K, Belim OB. Assessment of the Peradeniya Organophosphorus Poisoning Scale as a severity and prognostic marker in patients with acute organophosphorus poisoning presenting to an emergency medicine department. Cureus. 2023;15(6):e40277. doi:10.7759/cureus.40277',
  'Kim D, Moon J, Chun B. The initial hyperglycemia in acute type II pyrethroid poisoning. J Korean Med Sci. 2015;30(4):365-370. doi:10.3346/jkms.2015.30.4.365',
  'Silwal P, Adhikari R, Yadav B, et al. Lambda-cyhalothrin ingestion: an infrequent yet concerning presentation of pyrethroid poisoning. Ann Med Surg (Lond). 2023;85(10):5250-5254. doi:10.1097/MS9.0000000000001246',
  'Juarez-Martinez A, Madrigal-Anaya JDC, Rodriguez-Torres YP, et al. Zinc phosphide poisoning: from A to Z. Toxics. 2023;11(7):555. doi:10.3390/toxics11070555',
  'Shukla R, Lamichhane K, Pandey D, Gupta CK, Shukla S. Insulin in aluminum phosphide poisoning: a systematic review of the current literature. Medicine (Baltimore). 2024;103(42):e40066. doi:10.1097/MD.0000000000040066',
  'Kodali S, Rajendran T, Richard IN, et al. Superwarfarin exposure: an important uncommon cause of painless bleeding. J Hematol. 2019;8(4):155-159. doi:10.14740/jh538',
  'Moreno-Godinez ME, Flores-Alfaro E, Parra-Rojas I, et al. Trends on deaths from acute pesticide poisoning in Mexico, 2000-2021. Rev Bras Epidemiol. 2024;27:e240001. doi:10.1590/1980-549720240001'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Apunta a colinérgico',
      tituloB: 'Apunta a otro grupo',
      compensada: '<strong>Pupilas puntiformes y sudor abundante</strong>, con broncorrea, sibilancias, bradicardia o hipotensión. Esos dos signos, en una zona donde estos plaguicidas circulan, bastan para dar atropina sin esperar nada más.',
      descompensada: 'Taquicardia y midriasis con temblor, parestesias o convulsión, sin sudor ni broncorrea: <strong>piretroide</strong>. Vómito, dolor epigástrico, acidosis con lactato alto y choque que no cede: <strong>fosfuro</strong>. Sangrado indoloro con INR muy alto semanas después: <strong>raticida anticoagulante</strong>.'
    },
    laboratorio: [
      { prueba: 'Butirilcolinesterasa plasmática', utilidad: 'Confirma la exposición a un inhibidor de colinesterasas, pero <strong>no mide la gravedad</strong>: muchos organofosforados la inhiben más que a la acetilcolinesterasa. Su recuperación diaria, cerca de 7 %, sirve para saber que el tóxico ya se eliminó.' },
      { prueba: 'Acetilcolinesterasa eritrocitaria', utilidad: 'Sí refleja la función sináptica. Por debajo de 10 % del valor normal hay debilidad marcada y gran necesidad de atropina; con 30 % o más, la función muscular es normal. La muestra debe diluirse y enfriarse en minutos o el resultado no sirve.' },
      { prueba: 'Gasometría y lactato', utilidad: 'Guían la ventilación. En el fosfuro, la acidosis con lactato alto y el lactato que no baja marcan la gravedad.' },
      { prueba: 'Electrolitos, glucosa y función renal', utilidad: 'Hipopotasemia e hipomagnesemia agravan la debilidad. La glucosa alta al llegar predice complicaciones en el piretroide tipo II.' },
      { prueba: 'Creatina cinasa y troponina', utilidad: 'La creatina cinasa sube con el daño muscular del síndrome intermedio. La troponina se eleva en cerca de un tercio de los intoxicados por organofosforados, a las 15 horas de mediana.' },
      { prueba: 'Tiempo de protrombina e INR', utilidad: 'En todo sangrado sin causa clara: el raticida anticoagulante da INR y tiempo parcial de tromboplastina largos, con corrección en la prueba de mezclas y pruebas hepáticas normales.' },
      { prueba: 'Electrocardiograma', utilidad: 'Taquicardia sinusal y cambios del segmento ST en el fosfuro; prolongación discreta del QT en el organofosforado.' }
    ],
    no_invasivos: [
      { metodo: 'Los cinco parámetros de la atropinización', interpretacion: 'Entrada de aire en los pulmones, frecuencia cardiaca, presión arterial, sudor y tamaño pupilar. Se anotan en una hoja cada 5 minutos mientras se carga la atropina. Mandan los tres primeros.', cutoff: 'Cada 5 min' },
      { metodo: 'Fuerza de flexión del cuello', interpretacion: 'Se pide levantar la cabeza de la cama contra resistencia en la frente. La debilidad avisa del síndrome intermedio antes que la gasometría.', cutoff: 'Cada turno' },
      { metodo: 'Prueba de reto con atropina', interpretacion: '1 a 1,2 mg intravenosos cuando el plaguicida es desconocido. Si la frecuencia sube más de 20 a 30 % y la piel se enrojece, la prueba es negativa y no hay un cuadro colinérgico significativo.', cutoff: 'Plaguicida desconocido' },
      { metodo: 'Volumen corriente o capacidad vital', interpretacion: 'Volumen corriente menor de 5 mL/kg o capacidad vital menor de 15 mL/kg: intubar.', cutoff: '5 mL/kg' }
    ],
    imagen: [
      { modalidad: 'Radiografía de tórax', hallazgos: 'Busca broncoaspiración, que es frecuente y confunde: da estertores focales que no responden a la atropina. En el fosfuro, edema pulmonar.' },
      { modalidad: 'Ecocardiograma', hallazgos: 'En el fosfuro, para ver la función ventricular y decidir el soporte. No es rutina en el cuadro colinérgico.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Dentro de los organofosforados, la química cambia el pronóstico. Los <strong>dimetil</strong> (dimetoato, monocrotofos) envejecen la enzima con vida media cercana a 3 horas: a las 12 horas la oxima ya casi no sirve. Los <strong>dietil</strong> (paratión, clorpirifos, quinalfos) envejecen en unas 33 horas y responden mejor. Los de enlace <strong>S-alquilo</strong> (profenofos) envejecen en menos de una hora: la oxima no sirve. Los <strong>liposolubles</strong> como el fentión se guardan en la grasa y recaen durante días o semanas.',
    escalas: [
      { nombre: 'Atropinización por dosis dobladas (calculadora disponible)', componentes: 'Conciencia · entrada de aire · frecuencia · presión · sudor · pupilas', formula: 'Bolo inicial de 1,8 a 3 mg si está inconsciente, o 0,6 a 1 mg si el cuadro no es claro. Si a los 3 a 5 minutos no hay mejoría pareja, se dobla la dosis, y se vuelve a doblar cada vez.', interpretacion: 'Atropinizado: pulmones limpios, frecuencia mayor de 80, presión sistólica mayor de 80 mmHg, axilas secas y pupilas que ya no son puntiformes.' },
      { nombre: 'Infusión de mantenimiento (calculadora disponible)', componentes: 'Dosis total de carga', formula: 'Del 10 al 20 % de la dosis total de carga, por hora. Rara vez hace falta más de 3 a 5 mg por hora.', interpretacion: 'Si reaparecen los signos, nuevo bolo y se sube la infusión. Si hay toxicidad por atropina, se suspende 30 minutos y se reinicia al 70 a 80 %.' },
      { nombre: 'Oximas (calculadora disponible)', componentes: 'Peso · oxima disponible · tiempo desde la ingesta', formula: 'Pralidoxima: carga de 30 mg/kg en 10 a 20 minutos y luego 8 a 10 mg/kg por hora. Obidoxima: 250 mg y luego 750 mg cada 24 horas.', interpretacion: 'No se usan en carbamatos. Su beneficio clínico es incierto y depende del compuesto y de la rapidez.' },
      { nombre: 'Escala de Peradeniya, POP (calculadora disponible)', componentes: 'Pupilas · frecuencia respiratoria · frecuencia cardiaca · fasciculaciones · conciencia · convulsiones', formula: 'Seis parámetros, de 0 a 11 puntos. Leve 0 a 3, moderada 4 a 7, grave 8 a 11.', interpretacion: 'Orienta la necesidad de ventilación y de cama de terapia intensiva. No sustituye la vigilancia: un paciente leve puede agravarse en minutos.' }
    ]
  },
  complicaciones: [
    {
      nombre: '¿Es un síndrome colinérgico?', color: '#5a7a3a',
      definicion: 'La primera decisión no es qué plaguicida fue, sino si hay exceso de acetilcolina. De eso depende dar atropina o no darla.',
      fisiopatologia: 'El organofosforado fosforila la acetilcolinesterasa de la sinapsis y la acetilcolina se acumula: receptores muscarínicos del sistema parasimpático, nicotínicos del simpático y de la unión neuromuscular, y receptores del sistema nervioso central.',
      epidemiologia: 'Los organofosforados matan cerca de <strong>200 000 personas al año</strong> en el mundo, casi todas por intoxicación voluntaria en zonas rurales. La letalidad hospitalaria va de 15 a 30 %.',
      factores_riesgo: ['Trabajo agrícola y acceso al frasco en casa', 'Intento suicida', 'Alcohol ingerido junto con el plaguicida', 'Desconocer qué compuesto fue', 'Llegar tarde al hospital'],
      clinica: 'Cinco signos se usan en la cabecera: <strong>miosis, sudor excesivo, mala entrada de aire por broncorrea y broncoespasmo, bradicardia e hipotensión</strong>. El paciente grave llega empapado en sudor, con pupilas puntiformes y respiración laboriosa. La frecuencia cardiaca puede ser normal o rápida.',
      criterios_dx: 'Es clínico. <strong>Pupilas puntiformes más sudor excesivo</strong> indican que se trata de un organofosforado o un carbamato y bastan para dar atropina. Si no hay ninguno de los cinco signos, todavía no hay cuadro colinérgico y no se da atropina, pero se vigila: puede aparecer horas después.',
      laboratorio: 'La butirilcolinesterasa o la acetilcolinesterasa eritrocitaria confirman la exposición, pero el tratamiento no espera al resultado.',
      dx_diferencial: 'Piretroide, que imita el cuadro y no responde a la atropina. También opioides (miosis y depresión respiratoria, sin sudor ni broncorrea), fosfuro, alcoholes tóxicos y neumonía por aspiración.',
      tx_medico: 'Vía aérea, posición lateral izquierda con la cabeza baja para reducir la aspiración, oxígeno en cuanto se tenga y dos vías intravenosas: una para líquidos y otra para la atropina.',
      tx_farmacologico: 'Atropina de inmediato en el paciente inconsciente con signos colinérgicos. Si el cuadro no es claro, 0,6 a 1 mg como prueba: una subida de más de 20 a 25 latidos con rubor dice que no hay intoxicación colinérgica significativa.',
      criterios_uci: 'Coma, apnea, convulsión o necesidad de más de unos pocos miligramos de atropina por hora.',
      criterios_tips: 'El olor del frasco no distingue nada: los solventes de los piretroides y de los organofosforados huelen igual.',
      criterios_trasplante: 'El cuadro puede aparecer tarde con los compuestos que necesitan activarse en el hígado o con los liposolubles. Vigilar aunque llegue asintomático.',
      algoritmo: ['Vía aérea y posición lateral', '¿Miosis y sudor?', 'Sí: atropina ya', 'No: reto con atropina si no se sabe el tóxico', 'Dos vías y líquidos', 'Oxígeno en cuanto haya']
    },
    {
      nombre: 'Oxígeno y atropina: el orden real', color: '#8c2e3a',
      definicion: 'Durante décadas los textos pedían oxígeno <strong>antes</strong> de la atropina, por miedo a la fibrilación ventricular en el paciente hipóxico. Esa regla no se sostiene y cuesta vidas.',
      fisiopatologia: 'La atropina seca las secreciones y abre el bronquio: dada pronto, <em>mejora</em> la oxigenación. Retrasarla deja al paciente con broncorrea, broncoespasmo, bradicardia e hipotensión.',
      epidemiologia: 'En una revisión se hallaron 28 publicaciones con ese consejo; solo 2 aportaban algún dato, y ninguna una asociación convincente. En una cohorte de <strong>1957 pacientes</strong> atropinizados sin oxígeno disponible, la muerte por paro cardiaco primario en las primeras 3 horas fue de <strong>0,2 %</strong>.',
      factores_riesgo: ['Hospital sin oxígeno a la mano', 'Creer que la cianosis contraindica la atropina', 'Esperar el electrocardiograma antes de tratar'],
      clinica: 'El caso que ilustra el daño: una mujer de 17 años con diclorvos a quien se le negó la atropina por falta de oxígeno; estuvo hipóxica 3 días e inconsciente 8, y egresó el día 31.',
      criterios_dx: 'No aplica.',
      laboratorio: 'La hipoxemia, la acidosis y las alteraciones electrolíticas sí favorecen arritmias, pero ninguna serie las ligó a la dosis de atropina.',
      dx_diferencial: 'La taquicardia también la causan hipoxia, agitación, abstinencia de alcohol, neumonía, hipovolemia y la oxima administrada rápido. No contraindica la atropina.',
      tx_medico: 'Dar oxígeno a todo intoxicado moderado o grave en cuanto se consiga, pero <strong>no retrasar ni suspender la atropina</strong> por no tenerlo.',
      tx_farmacologico: 'Atropina por la vía que haya, en bolo rápido dentro de un goteo que corra bien.',
      criterios_uci: 'Si el paciente llega en paro, el protocolo es el habitual de reanimación, con atropina en cuanto haya acceso.',
      criterios_tips: 'La atropina aumenta la frecuencia cardiaca: no hay que buscar 120 a 140 por minuto. Eso ya es toxicidad, y en el paciente mayor con cardiopatía puede provocar un infarto.',
      criterios_trasplante: 'Revisar los protocolos locales que todavía copien la frase antigua.',
      algoritmo: ['Signos colinérgicos', '¿Hay oxígeno a la mano?', 'Sí: darlo y atropinizar a la vez', 'No: atropinizar igual', 'Pedir oxígeno mientras tanto', 'Monitor si lo hay']
    },
    {
      nombre: 'Atropina: cargar doblando la dosis', color: '#a8562a',
      definicion: 'La carga se hace por respuesta clínica, no por kilos. La dosis se dobla cada vez que no hay mejoría pareja en los cinco parámetros.',
      fisiopatologia: 'La atropina bloquea los receptores muscarínicos. No actúa sobre los nicotínicos, de modo que no corrige la debilidad ni las fasciculaciones.',
      epidemiologia: 'Una revisión de 2004 encontró <strong>más de 30 regímenes</strong> distintos, algunos de los cuales tardaban horas en dar la carga completa. Un ensayo en Bangladesh comparó el régimen de dosis dobladas con el de bolos fijos: la atropinización pasó de 152 a <strong>24 minutos</strong> y la mortalidad de 22,5 a 8 %.',
      factores_riesgo: ['Repetir 3 mg en vez de doblar', 'Guiarse por las pupilas', 'Dejar de vigilar una vez estabilizado'],
      clinica: 'Metas: <strong>pulmones limpios sin sibilancias, frecuencia mayor de 80 por minuto, presión sistólica mayor de 80 mmHg con buena diuresis, axilas secas y pupilas que ya no son puntiformes</strong>. Se exige mejoría en la mayoría, no en uno solo.',
      criterios_dx: 'Se registran los cinco parámetros cada 3 a 5 minutos en una hoja. Los que mandan son la entrada de aire, la frecuencia cardiaca y la presión arterial.',
      laboratorio: 'Ninguno guía la carga. La acetilcolinesterasa eritrocitaria se correlaciona con la necesidad de atropina, pero no llega a tiempo.',
      dx_diferencial: 'Pupilas que no dilatan porque el plaguicida se salpicó en el ojo, y estertores focales por aspiración y no por broncorrea. Las sibilancias difusas son mejor señal de falta de atropina.',
      tx_medico: 'Sonda vesical temprana en el paciente inconsciente, para medir diuresis y detectar retención.',
      tx_farmacologico: '<strong>Bolo inicial</strong> de 1,8 a 3 mg intravenosos (de tres a cinco ámpulas de 0,6 mg) en el inconsciente. <strong>Doblar</strong> cada 3 a 5 minutos hasta atropinizar; algunos pacientes necesitan decenas o cientos de miligramos y en menos de 30 minutos pueden llegar a 70 mg. Cuando mejora, dejar de doblar y usar dosis iguales o menores. <strong>Infusión</strong> con el 10 a 20 % de la carga total por hora; si la carga pasó de 30 mg, suele bastar menos.',
      criterios_uci: 'Infusión mayor de 3 a 5 mg por hora, o reaparición frecuente de los signos.',
      criterios_tips: 'Las pupilas tardan en dilatar y nadie muere por miosis: se puede esperar mientras los otros parámetros mejoran.',
      criterios_trasplante: 'Revisar cada 15 minutos hasta estabilizar, luego cada hora durante 6 horas y después cada 2 a 3 horas.',
      algoritmo: ['Bolo de 1,8 a 3 mg', 'Anotar los cinco parámetros', '¿Mejoría pareja a los 5 min?', 'No: doblar la dosis', 'Sí: pasar a infusión del 10 al 20 %', 'Revalorar cada 15 min']
    },
    {
      nombre: 'Toxicidad por atropina', color: '#8a6a2e',
      definicion: 'El efecto adverso que importa es el delirio anticolinérgico por dosis excesiva, junto con íleo, retención urinaria e hipertermia.',
      fisiopatologia: 'El bloqueo muscarínico central da confusión y agitación; el periférico detiene el intestino, la vejiga y la sudoración. Sin sudor, el paciente no puede perder calor.',
      factores_riesgo: ['Sala caliente y húmeda', 'Paciente atado y agitado', 'No revalorar la infusión al bajar el requerimiento', 'Abstinencia de alcohol concurrente'],
      clinica: 'Tres datos juntos bastan: <strong>confusión, fiebre y ausencia de ruidos intestinales</strong>, con o sin retención urinaria. La taquicardia sola no sirve, porque tiene muchas causas.',
      criterios_dx: 'La confusión o la fiebre <strong>con ausencia de ruidos intestinales</strong> apuntan a exceso de atropina y ceden al bajar el ritmo de infusión.',
      laboratorio: 'Ninguno lo confirma. Conviene medir glucosa y descartar hipoxia, neumonía y abstinencia antes de atribuirlo todo a la atropina.',
      dx_diferencial: 'Abstinencia alcohólica, encefalopatía hipóxica, sepsis e hipoglucemia.',
      tx_medico: 'Suspender la infusión y revisar a los 30 minutos. Cuando cede, reiniciar al 70 a 80 % del ritmo previo. Enfriamiento activo con toalla mojada y ventilador en axilas e ingles.',
      tx_farmacologico: '<strong>Diazepam</strong> 10 mg intravenosos lentos, repetibles hasta 30 a 40 mg en 24 horas en el adulto agitado. Se prefiere al haloperidol, que no seda, altera la termorregulación, prolonga el QT y baja el umbral convulsivo.',
      criterios_uci: 'Hipertermia que no cede: hay riesgo real de paro cardiaco por hipertermia.',
      criterios_tips: 'Atar a un paciente agitado sin sedarlo genera calor contra las ataduras y se ha asociado a muertes.',
      criterios_trasplante: 'Si hay sonda vesical, la retención urinaria ya no sirve como marcador y quedan la confusión, la fiebre y el íleo.',
      algoritmo: ['Confusión o fiebre', '¿Ruidos intestinales ausentes?', 'Suspender la infusión 30 min', 'Enfriar y sedar con diazepam', 'Reiniciar al 70 a 80 %', 'Vigilar que no vuelvan los signos colinérgicos']
    },
    {
      nombre: 'Oximas: lo que sí y lo que no se sabe', color: '#2e5c7a',
      definicion: 'Las oximas reactivan la acetilcolinesterasa quitando el grupo fosfato. Pralidoxima y obidoxima son las disponibles.',
      fisiopatologia: 'Solo funcionan antes del <strong>envejecimiento</strong>: la enzima inhibida pierde un grupo alquilo y entonces ninguna oxima la recupera. La vida media del envejecimiento es de unas 3 horas con los dimetil, 33 horas con los dietil y menos de una hora con los S-alquilo.',
      epidemiologia: 'Una revisión Cochrane con dos ensayos no encontró evidencia clara de beneficio ni de daño. Un ensayo en Baramati con dosis muy altas de pralidoxima en intoxicación moderada halló menos mortalidad (1 frente a 8 %) y menos neumonía (8 frente a 35 %); dos ensayos previos en Vellore sugirieron daño con infusiones de dosis baja.',
      factores_riesgo: ['Llegar tarde, sobre todo con un dimetil', 'Dosis ingerida enorme, que vuelve a inhibir lo reactivado', 'Compuesto S-alquilo', 'Complicaciones ya establecidas: aspiración o daño cerebral hipóxico'],
      clinica: 'No sustituyen a la atropina ni corrigen por sí solas el cuadro. Administradas rápido en bolo producen vómito, taquicardia e hipertensión diastólica.',
      criterios_dx: 'La Organización Mundial de la Salud recomienda darlas a todo paciente sintomático que necesita atropina. <strong>No se usan en carbamatos</strong>, porque la enzima se reactiva sola.',
      laboratorio: 'Incubar una alícuota de sangre con oxima en exceso muestra cuánta enzima no ha envejecido, y podría decir si vale la pena seguir. No está disponible en la cabecera.',
      dx_diferencial: 'Si el cuadro no responde, revisar primero si es un carbamato, un piretroide o si la atropina es insuficiente.',
      tx_medico: 'Pasar la carga en 10 a 30 minutos, nunca en bolo rápido, y seguir con infusión continua.',
      tx_farmacologico: '<strong>Pralidoxima</strong>: carga de 30 mg/kg (o 2 g en el adulto) en 10 a 20 minutos, luego 8 a 10 mg/kg por hora. Se mantiene hasta 12 a 24 horas después de que ya no se necesita atropina y el paciente está extubado. <strong>Obidoxima</strong>: 250 mg de carga y 750 mg cada 24 horas. La sal cloruro rinde 1,5 veces más principio activo por gramo que la yoduro, y la yoduro en dosis altas y prolongadas da toxicidad tiroidea.',
      criterios_uci: 'Mientras se requiera atropina en infusión, el paciente está en área monitorizada.',
      criterios_tips: 'Un paciente que ingirió un dimetil y llega a las 12 horas tiene ya cerca de 94 % de la enzima envejecida: la oxima casi no aporta.',
      criterios_trasplante: 'Suspender cuando pasen 12 a 24 horas sin atropina y el paciente esté extubado.',
      algoritmo: ['¿Organofosforado sintomático?', 'Carbamato: no dar oxima', 'Carga lenta de pralidoxima', 'Infusión continua', 'Vigilar vómito e hipertensión', 'Suspender 12 a 24 h tras la última atropina']
    },
    {
      nombre: 'Convulsiones, agitación e hipertermia', color: '#8c2e3a',
      definicion: 'El diazepam cubre tres problemas distintos del mismo paciente: convulsión, agitación y la hipertermia que la agitación provoca.',
      fisiopatologia: 'La agitación tiene varias causas a la vez: el plaguicida, la atropina, la hipoxia, el alcohol coingerido y las complicaciones médicas. Las convulsiones son más propias de los agentes nerviosos de guerra que de los plaguicidas.',
      epidemiologia: 'Las convulsiones son poco frecuentes en el paciente bien oxigenado. Con carbamatos aparecieron en 14 de 1288 casos, es decir 1,1 %, y fueron más comunes con el compuesto más liposoluble.',
      factores_riesgo: ['Hipoxia', 'Toxicidad por atropina', 'Abstinencia de alcohol', 'Compuesto liposoluble'],
      clinica: 'Agitación que impide tratar, convulsión franca, o fiebre con piel seca en una sala caliente.',
      criterios_dx: 'Convulsión presenciada, o agitación que exige sedación para poder continuar el tratamiento.',
      laboratorio: 'Glucosa capilar siempre, sobre todo si hubo alcohol.',
      dx_diferencial: 'Hipoglucemia, hiponatremia, encefalopatía hipóxica, abstinencia y retención urinaria dolorosa, que a veces cede con solo poner la sonda.',
      tx_medico: 'Enfriamiento activo y, en el paciente intubado, sedación suficiente para tolerar el tubo. La atropina en el febril se usa en la dosis mínima que controle los signos muscarínicos.',
      tx_farmacologico: '<strong>Diazepam</strong> 10 a 20 mg intravenosos; en el agitado, 10 mg lentos repetibles hasta 30 a 40 mg al día. Es el fármaco de primera línea en la convulsión. En animales reduce el daño neuronal y la insuficiencia respiratoria central, y en el paciente con alcohol coingerido hay que reponer tiamina y vigilar la glucosa.',
      criterios_uci: 'Convulsión que se repite o que requiere dosis altas: vía aérea asegurada.',
      criterios_tips: 'No se usa haloperidol: en el paciente que recibe atropina harían falta dosis altas, y el perfil del fármaco empeora el cuadro.',
      criterios_trasplante: 'La hipertermia es prioridad: se enfría antes de seguir discutiendo la causa.',
      algoritmo: ['Agitación o convulsión', 'Glucosa capilar', 'Diazepam intravenoso', 'Buscar hipoxia, atropina en exceso y retención', 'Enfriar si hay fiebre', 'Reponer tiamina si hubo alcohol']
    },
    {
      nombre: 'Descontaminación: después, no antes', color: '#5a4a7a',
      definicion: 'Lavado gástrico y carbón activado son lo primero que muchos pacientes reciben, a veces en lugar de la reanimación. El orden correcto es el inverso.',
      fisiopatologia: 'La absorción intestinal del organofosforado parece rápida, de minutos, de modo que la ventana útil del lavado es corta. El carbón fija el plaguicida en el laboratorio, pero eso no se ha traducido en beneficio clínico.',
      epidemiologia: 'Un ensayo aleatorizado en Sri Lanka con más de 1000 intoxicados por plaguicidas no encontró beneficio del carbón en dosis única ni múltiple frente a placebo.',
      factores_riesgo: ['Paciente agitado o somnoliento sin intubar', 'Volúmenes grandes de agua, que empujan el tóxico al intestino delgado', 'Emesis forzada previa'],
      clinica: 'El paciente que ya recibió emesis forzada suele llegar con el estómago lleno de líquido.',
      criterios_dx: 'Considerar el lavado solo si el plaguicida es muy tóxico y el paciente llega en la primera o segunda hora, ya estabilizado y, si hace falta, intubado.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Los estertores que aparecen después pueden ser por aspiración durante el procedimiento, no por broncorrea.',
      tx_medico: 'Sonda nasogástrica para descomprimir y aspirar el contenido. Si se lava, alícuotas de 300 mL de agua o solución salina, retirando antes de dar la siguiente y midiendo lo que sale. <strong>El jarabe de ipecacuana está contraindicado.</strong>',
      tx_farmacologico: 'Una dosis de carbón activado se puede dejar al final del lavado, sabiendo que no hay evidencia de beneficio. En el fosfuro el carbón sí se recomienda en la primera hora.',
      criterios_uci: 'No hacer lavado en el paciente inestable, somnoliento o no cooperador sin vía aérea protegida: se han descrito muertes.',
      criterios_tips: 'En líquidos no hace falta sonda orogástrica gruesa; basta la nasogástrica salvo que la obstruya comida.',
      criterios_trasplante: 'El papel de los corticoides y los antibióticos tras la aspiración no se conoce: lo inicial es neumonitis química, no neumonía. Se tratan si la fiebre pasa de 48 horas o hay consolidación.',
      algoritmo: ['Reanimar y atropinizar primero', '¿Estable y en la primera hora?', 'No: no lavar', 'Sí: intubar si está somnoliento', 'Alícuotas de 300 mL', 'Nunca ipecacuana']
    },
    {
      nombre: 'Insuficiencia respiratoria y síndrome intermedio', color: '#8c2e3a',
      definicion: 'La causa principal de muerte es respiratoria. Hay dos momentos: la insuficiencia temprana del cuadro colinérgico y el <strong>síndrome intermedio</strong>, que aparece de 24 a 96 horas después, cuando los síntomas colinérgicos ya cedieron.',
      fisiopatologia: 'Inhibición prolongada de la acetilcolinesterasa en la unión neuromuscular, con desensibilización del receptor nicotínico. Los compuestos liposolubles como fentión y dimetoato forman complejos estables que resisten la reactivación.',
      epidemiologia: 'Afecta a cerca del <strong>20 %</strong> de los expuestos por vía oral; en el sur de Asia se reportan cifras de hasta 65 % y en países desarrollados de 15 a 20 %. La mortalidad asociada va de 10 a 20 %.',
      factores_riesgo: ['Cuadro inicial grave, con fasciculaciones profusas, convulsión o coma', 'Acetilcolinesterasa eritrocitaria menor de 10 a 20 % al llegar', 'Antídoto tardío o insuficiente', 'Compuestos liposolubles', 'Hipopotasemia e hipomagnesemia', 'Edad avanzada y desnutrición'],
      clinica: 'Empieza por <strong>debilidad para flexionar el cuello</strong>: el paciente no levanta la cabeza de la almohada. Siguen el uso de músculos accesorios, aleteo nasal, taquipnea, parálisis de pares craneales y debilidad proximal con fuerza distal conservada.',
      criterios_dx: 'Es clínico, por la debilidad proximal y de pares craneales 24 a 96 horas después, con el cuadro colinérgico ya resuelto. La estimulación nerviosa repetitiva a 3 a 5 Hz muestra respuesta decremental antes que los síntomas.',
      laboratorio: 'Acetilcolinesterasa eritrocitaria seriada, creatina cinasa, potasio y magnesio. La inhibición persistente más allá de 24 horas eleva el riesgo.',
      dx_diferencial: 'Miastenia, Guillain-Barré, parálisis por hipopotasemia y neuropatía retardada por organofosforados, que aparece semanas después y es distal.',
      tx_medico: 'Vigilancia en terapia intensiva 72 a 96 horas en el caso grave, con fuerza de cuello y volumen corriente cada turno. Ventilación no invasiva en el compromiso temprano; intubación y ventilación en el establecido, que puede durar días o semanas. <strong>Evitar succinilcolina</strong>: con la colinesterasa plasmática baja el efecto es impredecible. Se usan relajantes no despolarizantes de acción intermedia a la dosis mínima, con tren de cuatro.',
      tx_farmacologico: 'Una vez instalado el síndrome intermedio, la atropina ya no hace falta salvo que reaparezcan signos colinérgicos, y la oxima no mejora la supervivencia e incluso puede prolongar la debilidad. Se corrigen potasio y magnesio. El sulfato de magnesio, 4 g intravenosos en 24 horas, estabiliza la unión neuromuscular en ensayos pequeños, con evidencia todavía limitada.',
      criterios_uci: 'Volumen corriente menor de 5 mL/kg, capacidad vital menor de 15 mL/kg, apneas, o PaO<sub>2</sub> menor de 60 mmHg con FiO<sub>2</sub> mayor de 60 %.',
      criterios_tips: 'No todo el que tiene debilidad de cuello llega a necesitar ventilación, pero todos están en riesgo y se revisan seguido.',
      criterios_trasplante: 'Después, rehabilitación para recuperar fuerza y evitar contracturas, y seguimiento por la neuropatía retardada.',
      algoritmo: ['Cuadro colinérgico resuelto, 24 a 96 h', 'Pedir levantar la cabeza', 'Débil: medir volumen corriente', 'No invasiva si el compromiso es temprano', 'Intubar si no alcanza el volumen', 'Corregir potasio y magnesio']
    },
    {
      nombre: 'Carbamatos', color: '#6a5a2e',
      definicion: 'Inhiben la misma enzima, pero de forma reversible: la acetilcolinesterasa se reactiva sola. Carbofurano, carbosulfán y fenobucarb son los más usados.',
      fisiopatologia: 'No necesitan activarse en el hígado, de modo que el cuadro puede empezar muy pronto. El carbosulfán es un pro-tóxico que el citocromo P450 3A4 convierte en carbofurano.',
      epidemiologia: 'En 1288 pacientes de Sri Lanka, 14,2 % requirió intubación y <strong>5,5 % murió</strong>. La letalidad dependió de la formulación: carbofurano en polvo al 3 %, 2,2 %; carbosulfán líquido al 25 %, <strong>11,1 %</strong>; fenobucarb líquido al 50 %, 6,3 %. No son menos tóxicos que los organofosforados de la misma clase.',
      factores_riesgo: ['Formulación líquida concentrada', 'Carbosulfán, por su conversión a carbofurano', 'Glasgow bajo al llegar'],
      clinica: 'Clínicamente indistinguible del organofosforado. La mediana de tiempo hasta la muerte fue de 21 a 42 horas y 63 % de las muertes ocurrió en las primeras 48 horas. <strong>No produce síndrome intermedio</strong>: casi nadie se agrava después de las 12 horas y la duración de la ventilación no cambia según cuándo se intubó.',
      criterios_dx: 'Por el antecedente y el cuadro colinérgico. Un Glasgow de 15 al llegar es buen signo, con una excepción: 30 % de las muertes por carbosulfán ocurrió en pacientes que llegaron conscientes.',
      laboratorio: 'La butirilcolinesterasa detecta la exposición, pero se recupera pronto. La medición del compuesto en plasma solo existe en investigación.',
      dx_diferencial: 'Organofosforado, del que no se distingue en la cabecera.',
      tx_medico: 'Igual que el organofosforado: reanimación, atropina titulada, líquidos y soporte ventilatorio. La mediana de intubación en los que sobrevivieron fue de 68 horas.',
      tx_farmacologico: 'Atropina por los mismos cinco parámetros. <strong>Sin oximas</strong>: no se recomiendan porque la enzima se reactiva espontáneamente.',
      criterios_uci: 'Glasgow menor de 15, sobre todo con carbosulfán, y toda necesidad de ventilación.',
      criterios_tips: 'Cambiar en el campo un organofosforado de clase II por un carbamato líquido concentrado no reduce las muertes: lo que las reduce es pasar de líquido concentrado a polvo diluido.',
      criterios_trasplante: 'Las intubaciones largas, más de una semana en 17 % de los casos, se debieron a neumonía y sepsis, no a la toxina.',
      algoritmo: ['Cuadro colinérgico', 'Antecedente de carbamato', 'Atropina titulada', 'No dar oxima', 'Vigilar 24 a 48 h', 'Alta antes si no hay complicación pulmonar']
    },
    {
      nombre: 'No todos los organofosforados son iguales', color: '#a8562a',
      definicion: 'La química del compuesto decide cuántos llegan vivos al hospital, qué tan graves llegan, si la oxima sirve y si habrá recaídas.',
      fisiopatologia: 'Tres variables: el <strong>grupo alquilo</strong> (dimetil, dietil o S-alquilo) determina la velocidad de envejecimiento; la <strong>necesidad de activación</strong> de los tioatos a oxón en el hígado retrasa el inicio; y la <strong>liposolubilidad</strong> decide si el tóxico se guarda en la grasa.',
      epidemiologia: 'La letalidad hospitalaria va de 1,85 % en un centro de Hanói a 40 % en una terapia intensiva alemana. La clasificación de toxicidad de la Organización Mundial de la Salud se basa en la dosis letal media en ratas y predice mal lo que pasa en personas.',
      factores_riesgo: ['Formulación concentrada', 'Almacenamiento en calor, que genera productos más tóxicos', 'Solvente del producto', 'Alcohol coingerido, en el dimetoato'],
      clinica: '<strong>Paratión</strong> se convierte tan rápido a paraoxón que el paciente puede estar inconsciente en 20 minutos. <strong>Dimetoato</strong> da choque distributivo que mata pronto pese a todo. <strong>Fentión</strong> empieza leve y recae durante días o semanas, con insuficiencia respiratoria periférica frecuente.',
      criterios_dx: 'Preguntar el nombre del producto y, si se puede, pedir el frasco: cambia la expectativa de recaída y la utilidad de la oxima.',
      laboratorio: 'La butirilcolinesterasa seriada distingue los dos patrones: con dimetoato sube a los dos días porque el tóxico se eliminó; con fentión sigue inhibida muchos días.',
      dx_diferencial: 'Una recaída con un compuesto liposoluble se confunde con una segunda ingesta o con sepsis.',
      tx_medico: 'Planear la estancia según el compuesto: el liposoluble no se egresa pronto aunque haya mejorado.',
      tx_farmacologico: 'La oxima se espera útil en los dietil, poco en los dimetil y nada en los S-alquilo. En el liposoluble puede seguir sirviendo varios días, porque el envejecimiento solo empieza después de la inhibición. La atropina se retitula en cada recaída.',
      criterios_uci: 'Dimetoato con hipotensión: choque que no responde solo a atropina.',
      criterios_tips: 'El dimetoato sin formular no reproduce en cerdos la toxicidad del producto agrícola: el solvente, ciclohexanona, es parte del veneno.',
      criterios_trasplante: 'Advertir al egreso sobre la posibilidad de recaída si el compuesto fue liposoluble.',
      algoritmo: ['Identificar el producto', '¿Dimetil, dietil o S-alquilo?', 'Ajustar la expectativa de la oxima', '¿Liposoluble? Estancia larga', 'Butirilcolinesterasa seriada', 'Retitular atropina en cada recaída']
    },
    {
      nombre: 'Colinesterasas y escalas de gravedad', color: '#2e5c7a',
      definicion: 'Dos pruebas con el mismo nombre coloquial miden cosas distintas, y una escala clínica de seis puntos ordena a quién vigilar más de cerca.',
      fisiopatologia: 'La butirilcolinesterasa es plasmática y hepática; su inhibición no produce síntomas. La acetilcolinesterasa está en la sinapsis y en la membrana del eritrocito, y su inhibición es la que enferma.',
      epidemiologia: 'En un estudio de 60 pacientes con la escala de Peradeniya, 78,3 % resultó leve y 21,7 % moderado; aun así, 61,7 % de los leves necesitó ventilación. Murieron 11 de 60, y la mortalidad fue de 15 % en los leves y 31 % en los moderados.',
      factores_riesgo: ['Confiar en una butirilcolinesterasa "normal"', 'Dar por tranquilo a un paciente con puntaje bajo', 'Muestras de acetilcolinesterasa mal procesadas'],
      clinica: 'La escala de Peradeniya usa pupilas, frecuencia respiratoria, frecuencia cardiaca, fasciculaciones, conciencia y convulsiones.',
      criterios_dx: 'La escala se aplica al ingreso: 0 a 3 leve, 4 a 7 moderada, 8 a 11 grave. La acetilcolinesterasa eritrocitaria por debajo de 10 % se asocia a función muscular muy alterada y altas necesidades de atropina; con 30 % o más, la función es normal.',
      laboratorio: 'La butirilcolinesterasa varía con el ensayo comercial, la concentración del sustrato y la temperatura, lo que dificulta comparar estudios. La acetilcolinesterasa exige diluir 20 veces junto a la cama y congelar en 5 minutos, porque la reacción continúa en el tubo.',
      dx_diferencial: 'Una colinesterasa baja también aparece en hepatopatía, desnutrición y variantes genéticas.',
      tx_medico: 'Usar la escala para priorizar camas cuando no alcanzan, no para relajar la vigilancia.',
      tx_farmacologico: 'Ninguno depende del resultado: la atropina se titula por clínica.',
      criterios_uci: 'Puntaje moderado o grave, o cualquier puntaje con compromiso ventilatorio.',
      criterios_tips: 'La escala de gravedad de intoxicaciones del programa internacional está diseñada para uso retrospectivo, y un puntaje bajo inicial puede dar falsa tranquilidad en un paciente que se agrava en minutos.',
      criterios_trasplante: 'La butirilcolinesterasa diaria, que sube cerca de 7 % al día, sirve para saber cuándo se eliminó el tóxico.',
      algoritmo: ['Aplicar la escala al ingreso', 'Pedir colinesterasa si hay', 'Priorizar cama por puntaje', 'Vigilar igual al leve', 'Butirilcolinesterasa diaria', 'Decidir el destete con la clínica']
    },
    {
      nombre: 'Piretroides', color: '#8a6a2e',
      definicion: 'Insecticidas de uso doméstico y agrícola, de baja toxicidad en mamíferos. Los de <strong>tipo II</strong>, con grupo ciano (cipermetrina, deltametrina, lambda-cialotrina), son los que intoxican.',
      fisiopatologia: 'Modifican el canal de sodio dependiente de voltaje y dejan la membrana hiperexcitable. También actúan sobre canales de cloro y calcio y sobre receptores asociados al GABA. El solvente hidrocarbonado del producto aporta buena parte del cuadro.',
      epidemiologia: 'En 104 intoxicados por tipo II, la tasa de complicaciones fue de <strong>26,9 %</strong> y la mortalidad de 2,9 %. La complicación más frecuente fue la insuficiencia respiratoria, 21,2 %, seguida de acidosis e hipotensión.',
      factores_riesgo: ['Diabetes: 63,6 % de complicaciones frente a 22,6 % en no diabéticos', 'Glucosa mayor de 200 mg/dL al llegar', 'Glasgow de 13 o menos', 'Volumen ingerido grande', 'Alcohol coingerido'],
      clinica: 'Náusea, vómito, dolor abdominal, temblor, parestesias, hipersalivación, convulsiones y somnolencia. Puede haber bradicardia, salivación y lagrimeo, es decir, parecerse al cuadro colinérgico.',
      criterios_dx: 'Antecedente y clínica. Cuando el plaguicida es desconocido, la ausencia de signos colinérgicos y una <strong>prueba de reto con atropina negativa</strong> (la frecuencia sube más de 20 a 30 % o más de 30 latidos con 1 a 1,2 mg) apuntan a un compuesto no colinérgico.',
      laboratorio: '<strong>Glucosa al llegar</strong>: por encima de 200 mg/dL fue predictor independiente de complicaciones en el no diabético, con razón de momios de 16,6. La colinesterasa plasmática es normal, y eso ayuda a descartar el organofosforado. Vigilar lactato y transaminasas.',
      dx_diferencial: 'Organofosforado y carbamato, de los que hay que separarlo porque la atropina no es el tratamiento.',
      tx_medico: 'Soporte: retirar la ropa, lavar la piel con agua y jabón, líquidos y vigilancia. No hay antídoto.',
      tx_farmacologico: 'Carbón activado 50 a 100 g en el adulto si llega dentro de la primera hora. <strong>Atropina</strong> 0,6 a 1,2 mg intravenosos solo si hay hipersalivación. <strong>Diazepam</strong> 5 a 10 mg intravenosos si convulsiona. Dar atropina a ciegas es peligroso: en una serie china ocho pacientes desarrollaron toxicidad por atropina y uno murió tras recibir 510 mg por un diagnóstico equivocado.',
      criterios_uci: 'Convulsión, coma, edema pulmonar o hipotensión. Todas las complicaciones aparecieron en las primeras 24 horas.',
      criterios_tips: 'Los piretroides no son inocuos solo porque "son de uso doméstico": un tercio de los pacientes requiere hospitalización.',
      criterios_trasplante: 'Si a las 24 horas no hay complicación, el riesgo es bajo. Valoración psiquiátrica antes del alta si la ingesta fue voluntaria.',
      algoritmo: ['Temblor, parestesias, vómito', 'Buscar signos colinérgicos', 'Reto con atropina si hay duda', 'Negativo: soporte, sin atropina', 'Glucosa al llegar', 'Vigilar 24 h']
    },
    {
      nombre: 'Fosfuros: zinc y aluminio', color: '#8c2e3a',
      definicion: 'Raticidas y fumigantes de grano que, al contacto con el ácido del estómago, liberan <strong>fosfina</strong>. Son de los venenos más letales que llegan a urgencias.',
      fisiopatologia: 'La fosfina bloquea de forma no competitiva la citocromo c oxidasa del complejo IV: se detiene la fosforilación oxidativa, se agota el ATP y se producen radicales libres. El miocardio es el órgano que más sufre.',
      epidemiologia: 'Para el fosfuro de zinc se propone una dosis letal media de <strong>80 mg/kg</strong> y un rango tóxico de 4 a 5 g. La letalidad reportada va de 30 a 100 %. <strong>En México el fosfuro de zinc no está prohibido ni restringido</strong> para importación, fabricación, comercialización ni uso.',
      factores_riesgo: ['Acceso libre al producto', 'Dosis mayor de 4 a 5 g', 'Llegada tardía', 'Alcohol coingerido'],
      clinica: 'Los síntomas empiezan en los primeros <strong>15 minutos</strong>: náusea, vómito, dolor epigástrico y disnea. Siguen hipotensión refractaria, arritmias, insuficiencia cardiaca, acidosis metabólica grave y choque cardiogénico. La mayoría de las muertes ocurre en las primeras <strong>12 a 24 horas</strong> por colapso cardiovascular. La cianosis que no responde al oxígeno sugiere metahemoglobinemia.',
      criterios_dx: 'Antecedente más el cuadro: vómito temprano, acidosis con lactato alto y choque. No hay prueba confirmatoria en la cabecera.',
      laboratorio: 'Gasometría con lactato seriado, electrolitos, magnesio, glucosa, función renal y hepática, y metahemoglobina cuando la cianosis no mejora con oxígeno. El electrocardiograma muestra taquicardia sinusal y cambios del ST y la T en las primeras 3 a 6 horas.',
      dx_diferencial: 'Choque séptico, infarto, intoxicación por cianuro y otros inhibidores de la cadena respiratoria.',
      tx_medico: '<strong>Protección del personal</strong>: la fosfina se libera al ambiente, así que mascarilla con presión positiva, guantes y bata, habitación ventilada, y retirar y embolsar la ropa. <strong>No lavar con agua</strong>, que favorece la formación de fosfina: se usa aceite de coco con bicarbonato. Líquidos medidos, no a chorro, porque el edema pulmonar es fácil. Hemodiálisis si hay sobrecarga o falla renal; oxigenación por membrana extracorpórea en el choque refractario.',
      tx_farmacologico: 'No hay antídoto. Carbón activado en dosis única, 1 g/kg, en la primera hora. <strong>Noradrenalina o adrenalina</strong> antes que dopamina o dobutamina, que son más arritmogénicas. Bicarbonato limitado a pH menor de 7,0. Azul de metileno 2 mg/kg en 5 minutos si hay metahemoglobinemia. <strong>N-acetilcisteína</strong>, 140 mg/kg de carga y 70 mg/kg por 17 dosis. <strong>Sulfato de magnesio</strong>, por ejemplo 1 g de carga, 1 g por hora durante 24 horas y luego 1 g cada 6 horas. <strong>Insulina a dosis altas con euglucemia</strong>: bolo de 1 UI/kg e infusión de 0,2 a 1 UI/kg por hora, con glucosa de 0,5 g/kg por hora, glucemia entre 100 y 250 mg/dL y potasio entre 2,8 y 4,5 mmol/L. El permanganato de potasio <strong>no</strong> se recomienda: oxida la fosfina pero provoca hemólisis y metahemoglobinemia.',
      criterios_uci: 'Todos. Monitorización hemodinámica y ecocardiograma para guiar el soporte.',
      criterios_tips: 'La evidencia de casi todo lo anterior son series y casos. La revisión sistemática de la insulina en fosfuro de aluminio halló 4 estudios: la mortalidad bajó entre 22,7 y 31,5 puntos en todos, pero sin ensayos de buena calidad que lo confirmen.',
      criterios_trasplante: 'Vigilar hipoglucemia, hiperglucemia e hipopotasemia mientras dure la insulina, y retirar la glucosa de 24 a 48 horas después de suspenderla.',
      algoritmo: ['Protección del personal y área ventilada', 'Retirar y embolsar la ropa', 'Lavado con aceite de coco y bicarbonato, nunca agua', 'Carbón en la primera hora', 'Líquidos medidos y noradrenalina', 'Magnesio, N-acetilcisteína e insulina a dosis altas']
    },
    {
      nombre: 'Raticidas anticoagulantes', color: '#5a4a7a',
      definicion: 'Las <strong>superwarfarinas</strong> de segunda generación, brodifacoum, bromadiolona y difenacoum, se crearon cuando las ratas se hicieron resistentes a la warfarina.',
      fisiopatologia: 'Inhiben la vitamina K 2,3-epóxido reductasa, de modo que la vitamina K no se recicla y no se carboxilan los factores II, VII, IX y X ni las proteínas C y S. Son unas <strong>100 veces más potentes</strong> que la warfarina y su vida media va de <strong>16 a 36 días</strong>, con casos de hasta 62.',
      epidemiologia: 'El brodifacoum es el principio activo de más de 90 % de los raticidas en Estados Unidos, donde se reportaron más de 8000 exposiciones en un año.',
      factores_riesgo: ['Intento suicida', 'Envenenamiento intencional por un tercero', 'Exposición accidental, por inhalación o contacto', 'Mala adherencia al tratamiento, que lleva a resangrado'],
      clinica: '<strong>Sangrado indoloro</strong> semanas después: epistaxis, sangrado de encías, hematuria, melena, hemorragia pulmonar y hemartrosis. El caso típico llega sin antecedente de anticoagulación.',
      criterios_dx: 'Sospecharlo ante todo alargamiento inexplicado del tiempo de protrombina. La <strong>prueba de mezclas corrige</strong>, lo que indica deficiencia de factores; los factores II, VII, IX y X están bajos con V y VIII normales, y las pruebas hepáticas son normales. Se confirma midiendo el compuesto en suero.',
      laboratorio: 'Tiempo de protrombina, tiempo parcial de tromboplastina e INR, prueba de mezclas, actividad de factores y detección de brodifacoum, que en Estados Unidos solo está disponible como prueba cualitativa.',
      dx_diferencial: 'Anticoagulante oral tomado a escondidas, hepatopatía, coagulación intravascular diseminada, deficiencia de vitamina K por desnutrición o antibióticos, e inhibidor adquirido, que no corrige en la mezcla.',
      tx_medico: 'Controlar el sangrado con concentrado de complejo protrombínico de cuatro factores o plasma fresco congelado en el paciente que sangra. El seguimiento dura meses y la adherencia es el punto frágil: conviene observar la toma.',
      tx_farmacologico: '<strong>Vitamina K1 (fitomenadiona)</strong> en dosis altas: se han reportado de 15 a 300 mg al día. En el caso descrito se subió a 100 mg al día y se egresó con 50 mg diarios, con reducción a lo largo de 5 meses. Es la forma más potente y duradera, y la dosificación diaria basta porque su efecto en estado estable dura cerca de 24 horas.',
      criterios_uci: 'Hemorragia que compromete la vida, o INR muy alto con sangrado activo.',
      criterios_tips: 'No se suspende la vitamina K porque el INR se normalizó: el tóxico sigue en el cuerpo semanas y el resangrado puede ser profuso.',
      criterios_trasplante: 'Punto final: INR estable sin vitamina K, con vigilancia por meses, o concentración de brodifacoum por debajo de 10 µg/L donde se pueda medir.',
      algoritmo: ['Sangrado indoloro con INR alto', 'Prueba de mezclas: ¿corrige?', 'Factores II, VII, IX y X bajos', 'Plasma o complejo protrombínico si sangra', 'Vitamina K1 en dosis altas', 'Seguimiento por meses']
    },
    {
      nombre: 'México, prevención y el después', color: '#3f6b52', figura: 'muertes-mexico',
      definicion: 'La mayoría de estas intoxicaciones son intentos suicidas con un producto que estaba en casa. La atención no termina cuando el paciente deja de necesitar atropina.',
      fisiopatologia: 'No aplica.',
      epidemiologia: 'En México se registraron <strong>7984 muertes</strong> por intoxicación aguda por plaguicidas entre 2000 y 2021: <strong>55 % intencionales</strong> y 32 % accidentales, con 65,2 % en hombres y el pico de tasa entre los <strong>15 y 19 años</strong>. Chiapas y Guerrero tuvieron las tasas más altas. La tendencia baja 4,4 % al año desde 2012. Se notifican cerca de 3500 intoxicaciones anuales y el metamidofos es de los más usados; 46 % de los ingredientes activos registrados en el país son altamente peligrosos.',
      factores_riesgo: ['Vivir en zona agrícola', 'Guardar el plaguicida en casa, sin candado y fuera de su envase', 'Adolescencia', 'Trastorno mental no tratado', 'Alcohol'],
      clinica: 'No aplica.',
      criterios_dx: 'No aplica.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Al alta: valoración y seguimiento por salud mental en toda ingesta voluntaria, y retirar el acceso al producto en casa. Educación sobre equipo de protección en el trabajo agrícola y sobre no guardar plaguicidas en envases de refresco. Rehabilitación física tras un síndrome intermedio.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'La medida que más muertes ha evitado en el mundo no es un fármaco: es retirar del campo los plaguicidas más tóxicos y reformular los líquidos concentrados.',
      criterios_trasplante: 'Notificar según la norma local. Avisar al centro toxicológico cuando el producto sea raro o el manejo esté en duda.',
      algoritmo: ['Estabilizado y sin antídoto', 'Valoración de salud mental', 'Retirar el acceso en casa', 'Rehabilitación si hubo debilidad', 'Educación del trabajo agrícola', 'Notificar']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres preguntas cada vez que se entra al cuarto: ¿están limpios los pulmones?, ¿puede levantar la cabeza?, ¿sobra o falta atropina?',
    parametros: [
      'Los cinco parámetros: entrada de aire, frecuencia cardiaca, presión, sudor y pupilas',
      'Confusión, fiebre y ruidos intestinales, para la toxicidad por atropina',
      'Fuerza de flexión del cuello y volumen corriente',
      'Diuresis horaria y balance de líquidos',
      'Temperatura, con enfriamiento activo si sube',
      'Potasio, magnesio y glucosa',
      'Butirilcolinesterasa diaria, donde esté disponible',
      'Ritmo de infusión de atropina y de oxima, revisado en cada visita'
    ],
    criterios_uci_general: 'Coma, apnea o volumen corriente menor de 5 mL/kg, convulsión repetida, infusión de atropina mayor de 3 a 5 mg por hora, choque, o cualquier intoxicación por fosfuro.',
    criterios_tips_general: 'Para el alta: 12 a 24 horas sin atropina, extubado, comiendo, sin debilidad de cuello y con valoración de salud mental hecha. Por escrito: qué producto fue, la posibilidad de recaída si era liposoluble y a dónde acudir.',
    criterios_trasplante_general: 'Centro toxicológico ante un producto raro o un manejo dudoso. Salud mental en toda ingesta voluntaria. Rehabilitación tras el síndrome intermedio. Hematología en la intoxicación por superwarfarina.',
    prevencion: '<strong>En casa</strong>: el plaguicida vive bajo llave, en su envase original, nunca en botellas de bebida, y fuera del alcance de niños y adolescentes. Tras un intento suicida se retira del domicilio. <strong>En el trabajo</strong>: guantes, careta, ropa de manga larga y baño al terminar; no comer ni fumar mientras se aplica. <strong>En el hospital</strong>: el personal que atiende un cuadro colinérgico no necesita precauciones especiales, porque nunca se ha documentado inhibición de colinesterasas en trabajadores de salud por esta causa; basta con precauciones estándar y buena ventilación, y los síntomas que refieren suelen deberse al solvente. <strong>El fosfuro es la excepción</strong>: ahí sí hace falta protección respiratoria y un área ventilada.'
  }
};

export const compCites = {
  '¿Es un síndrome colinérgico?': { definicion: [3], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2, 3], clinica: [3], criterios_dx: [3], laboratorio: [2], dx_diferencial: [9], tx_medico: [2, 3], tx_farmacologico: [3], criterios_tips: [9], criterios_trasplante: [3] },
  'Oxígeno y atropina: el orden real': { definicion: [4], fisiopatologia: [2, 4], epidemiologia: [4], factores_riesgo: [4], clinica: [4], laboratorio: [4], dx_diferencial: [3], tx_medico: [4], tx_farmacologico: [4], criterios_tips: [3] },
  'Atropina: cargar doblando la dosis': { definicion: [3], fisiopatologia: [1], epidemiologia: [1, 4], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [2], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [2, 3], criterios_uci: [3], criterios_tips: [3], criterios_trasplante: [3] },
  'Toxicidad por atropina': { definicion: [1, 3], fisiopatologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [3], criterios_uci: [3], criterios_tips: [3], criterios_trasplante: [3] },
  'Oximas: lo que sí y lo que no se sabe': { definicion: [2], fisiopatologia: [2], epidemiologia: [1, 2], factores_riesgo: [1, 2], clinica: [2], criterios_dx: [2, 5], laboratorio: [2], tx_medico: [2], tx_farmacologico: [1, 2], criterios_tips: [2], criterios_trasplante: [2] },
  'Convulsiones, agitación e hipertermia': { definicion: [1, 3], fisiopatologia: [2], epidemiologia: [2, 5], factores_riesgo: [2, 3], criterios_dx: [2], laboratorio: [3], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [1, 2, 3], criterios_tips: [3], criterios_trasplante: [3] },
  'Descontaminación: después, no antes': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2, 3], clinica: [3], criterios_dx: [2, 3], dx_diferencial: [3], tx_medico: [2, 3], tx_farmacologico: [2, 10], criterios_uci: [3], criterios_tips: [3], criterios_trasplante: [3] },
  'Insuficiencia respiratoria y síndrome intermedio': { definicion: [6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [6], clinica: [2, 3], criterios_dx: [6], laboratorio: [6], dx_diferencial: [1], tx_medico: [6], tx_farmacologico: [6], criterios_uci: [2], criterios_tips: [3], criterios_trasplante: [6] },
  'Carbamatos': { definicion: [5], fisiopatologia: [5], epidemiologia: [5], factores_riesgo: [5], clinica: [5], criterios_dx: [5], laboratorio: [5], dx_diferencial: [2], tx_medico: [5], tx_farmacologico: [3, 5], criterios_uci: [5], criterios_tips: [5], criterios_trasplante: [5] },
  'No todos los organofosforados son iguales': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [1, 2], clinica: [1, 2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [2] },
  'Colinesterasas y escalas de gravedad': { definicion: [2, 7], fisiopatologia: [2], epidemiologia: [7], factores_riesgo: [2], clinica: [7], criterios_dx: [2, 7], laboratorio: [2], tx_medico: [7], tx_farmacologico: [2], criterios_uci: [7], criterios_tips: [3], criterios_trasplante: [2] },
  'Piretroides': { definicion: [8], fisiopatologia: [8, 9], epidemiologia: [8], factores_riesgo: [8, 9], clinica: [8, 9], criterios_dx: [9], laboratorio: [8, 9], dx_diferencial: [9], tx_medico: [9], tx_farmacologico: [9], criterios_uci: [8], criterios_tips: [8], criterios_trasplante: [9] },
  'Fosfuros: zinc y aluminio': { definicion: [10], fisiopatologia: [10], epidemiologia: [10, 11], factores_riesgo: [10], clinica: [10], criterios_dx: [10], laboratorio: [10], dx_diferencial: [10], tx_medico: [10], tx_farmacologico: [10, 11], criterios_uci: [10], criterios_tips: [11], criterios_trasplante: [10, 11] },
  'Raticidas anticoagulantes': { definicion: [12], fisiopatologia: [12], epidemiologia: [12], factores_riesgo: [12], clinica: [12], criterios_dx: [12], laboratorio: [12], dx_diferencial: [12], tx_medico: [12], tx_farmacologico: [12], criterios_uci: [12], criterios_tips: [12], criterios_trasplante: [12] },
  'México, prevención y el después': { definicion: [13], epidemiologia: [13], factores_riesgo: [13], tx_medico: [6, 13], criterios_tips: [5], criterios_trasplante: [13] }
};

export const estigmasTitulo = 'Pistas en la cabecera';
export const estigmas = [
  { s: 'Pupilas puntiformes y sudor abundante', p: 'Organofosforado o carbamato', desc: 'Basta para dar atropina.' },
  { s: 'Temblor y parestesias, sin sudor ni broncorrea', p: 'Piretroide', desc: 'La atropina no es el tratamiento.' },
  { s: 'Vómito en los primeros 15 minutos y lactato alto', p: 'Fosfuro', desc: 'Sin antídoto; proteger al personal.' },
  { s: 'Sangrado indoloro con INR mayor de 10', p: 'Raticida anticoagulante', desc: 'Vitamina K1 en dosis altas, por meses.' },
  { s: 'No levanta la cabeza de la almohada al tercer día', p: 'Síndrome intermedio', desc: 'Medir volumen corriente.' },
  { s: 'Confusión, fiebre y vientre silencioso', p: 'Exceso de atropina', desc: 'Suspender 30 minutos.' },
  { s: 'Mejoró y a los 6 días vuelve el cuadro colinérgico', p: 'Organofosforado liposoluble', desc: 'Fentión: recae desde la grasa.' },
  { s: 'Cianosis que no cede con oxígeno en un fosfuro', p: 'Metahemoglobinemia', desc: 'Azul de metileno 2 mg/kg.' }
];

export const escalaRefs = {
  'Atropinización por dosis dobladas (calculadora disponible)': [3],
  'Infusión de mantenimiento (calculadora disponible)': [2, 3],
  'Oximas (calculadora disponible)': [1, 2],
  'Escala de Peradeniya, POP (calculadora disponible)': [7]
};
export const escalaCalc = {
  'Atropinización por dosis dobladas (calculadora disponible)': 'atropinaCarga',
  'Infusión de mantenimiento (calculadora disponible)': 'atropinaCarga',
  'Oximas (calculadora disponible)': 'oximaDosis',
  'Escala de Peradeniya, POP (calculadora disponible)': 'popEscala'
};

export const compGroups = [
  { title: 'Los primeros minutos', items: ['¿Es un síndrome colinérgico?', 'Oxígeno y atropina: el orden real', 'Atropina: cargar doblando la dosis', 'Toxicidad por atropina'] },
  { title: 'El resto del tratamiento', items: ['Oximas: lo que sí y lo que no se sabe', 'Convulsiones, agitación e hipertermia', 'Descontaminación: después, no antes', 'Insuficiencia respiratoria y síndrome intermedio'] },
  { title: 'Según el compuesto', items: ['Carbamatos', 'No todos los organofosforados son iguales', 'Colinesterasas y escalas de gravedad', 'Piretroides'] },
  { title: 'Raticidas y después', items: ['Fosfuros: zinc y aluminio', 'Raticidas anticoagulantes', 'México, prevención y el después'] }
];

export const complicacionesIntro = 'Quince fichas: los cuatro pasos del primer cuarto de hora, el resto del tratamiento, lo que cambia según el compuesto, y los dos raticidas que no son colinérgicos.';

export const modalLabels = {
  itemName: 'Ficha',
  fisiopatologia: 'Cómo ocurre',
  epidemiologia: 'Los números',
  factores_riesgo: 'Qué lo favorece',
  clinica: 'En la cabecera',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  dx_diferencial: 'Qué más puede ser',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  criterios_uci: 'Alarma',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  algoritmo: 'Paso a paso',
  monitorizacionTitulo: 'La visita diaria',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El diagnóstico es clínico y se hace en minutos: dos signos, miosis y sudor, deciden la atropina. Las colinesterasas confirman la exposición, no la gravedad, y casi nunca llegan a tiempo.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Reconocerlo' },
  { id: 'clasificacion', label: 'Dosificar' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Visita diaria' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Plaguicida ingerido', color: '#5a7a3a', target: 'definicion' },
  branches: [
    { title: 'Colinérgico', sub: 'Miosis y sudor', color: '#a8562a', target: 'diagnostico', leaves: [
      { title: 'Atropina doblando', sub: 'Hasta pulmones limpios', color: '#a8562a', target: 'complicaciones' },
      { title: 'Oxima', sub: 'Organofosforado, no carbamato', color: '#2e5c7a', target: 'complicaciones' }
    ] },
    { title: 'No colinérgico', sub: 'Reto con atropina negativo', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Piretroide', sub: 'Soporte y glucosa', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Fosfuro', sub: 'Choque; proteger al personal', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Sangra después', sub: 'INR muy alto', color: '#5a4a7a', target: 'complicaciones', leaves: [
      { title: 'Superwarfarina', sub: 'Vitamina K1 por meses', color: '#5a4a7a', target: 'complicaciones' },
      { title: 'Prueba de mezclas', sub: 'Corrige: faltan factores', color: '#2e5c7a', target: 'diagnostico' }
    ] }
  ]
};

export const diagCites = { clinica: [3, 9], laboratorio: [2, 8, 12], no_invasivos: [2, 3, 9], imagen: [3, 10] };
export const clasificacionCite = [2, 3];
export const seguimientoCite = [3, 6];
export const figurasDefinicion = ['toxidromes-plaguicidas'];
export const figurasClasificacion = ['escalera-atropina'];

// Figuras propias en 480 de ancho: a 390 px el texto sigue siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#2e5c7a', NARANJA = '#a8562a', MORADO = '#5a4a7a';
const fila = (y, t, s, a, b, color) => `
  <rect x="6" y="${y}" width="468" height="54" rx="7" fill="var(--panel)" stroke="${color}" stroke-width="1.6"/>
  <rect x="6" y="${y}" width="8" height="54" rx="4" fill="${color}"/>
  <text x="24" y="${y + 23}" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="24" y="${y + 42}" font-size="13" fill="var(--ink-dim)">${s}</text>
  <text x="206" y="${y + 23}" font-size="13.5" font-weight="700" fill="var(--ink)">${a}</text>
  <text x="206" y="${y + 42}" font-size="13" fill="var(--ink-dim)">${b}</text>`;
const barra = (y, t, pct, etq, color) => `
  <text x="150" y="${y + 17}" text-anchor="end" font-size="13.5" fill="var(--ink)">${t}</text>
  <rect x="160" y="${y + 2}" width="${Math.max(pct * 2.6, 2)}" height="20" rx="3" fill="${color}"/>
  <text x="${160 + Math.max(pct * 2.6, 2) + 8}" y="${y + 18}" font-size="13.5" font-weight="700" fill="var(--ink)">${etq}</text>`;

export const figuras = {
  'toxidromes-plaguicidas': {
    titulo: 'Cuatro grupos, cuatro conductas',
    fuente: 'Eddleston 2004 y 2008, Kim 2015, Juárez-Martínez 2023 y Kodali 2019 (dibujo propio). Orientan; el antecedente y la clínica deciden.',
    html: `<svg viewBox="0 0 480 272" role="img" aria-labelledby="tp-title tp-desc">
      <title id="tp-title">Cuatro grupos, cuatro conductas</title>
      <desc id="tp-desc">Organofosforado y carbamato: miosis, sudor y broncorrea; atropina doblando la dosis, y oxima solo en el organofosforado. Piretroide: temblor y parestesias; soporte, sin atropina. Fosfuro: vómito temprano, acidosis y choque; sin antídoto, proteger al personal. Raticida anticoagulante: sangrado indoloro semanas después; vitamina K1 en dosis altas.</desc>
      <text x="24" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Lo que se ve</text>
      <text x="206" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Qué hacer</text>
      ${fila(26, 'Miosis y sudor', 'Broncorrea, bradicardia', 'Atropina doblando', 'Oxima solo si es organofosforado', NARANJA)}
      ${fila(88, 'Temblor, parestesias', 'Sin sudor ni broncorrea', 'Soporte, sin atropina', 'Glucosa al llegar', AMBAR)}
      ${fila(150, 'Vómito a los 15 min', 'Acidosis y choque', 'Sin antídoto', 'Proteger al personal', ROJO)}
      ${fila(212, 'Sangrado indoloro', 'Semanas después', 'Vitamina K1 en dosis altas', 'Tratamiento por meses', MORADO)}
    </svg>`
  },
  'escalera-atropina': {
    titulo: 'Atropina: doblar hasta atropinizar',
    fuente: 'Eddleston 2004, protocolo y hoja de observación (dibujo propio). Las metas son clínicas, no una dosis fija.',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="ea-title ea-desc">
      <title id="ea-title">Atropina: doblar hasta atropinizar</title>
      <desc id="ea-desc">Del bolo inicial de 1,8 a 3 miligramos se dobla cada 3 a 5 minutos mientras no haya mejoría pareja: 3, 6, 12, 24 miligramos. Al atropinizar se pasa a infusión con el 10 al 20 por ciento de la dosis total de carga por hora. Metas: pulmones limpios, frecuencia mayor de 80, sistólica mayor de 80, axilas secas y pupilas no puntiformes.</desc>
      <text x="8" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Cada 3 a 5 min, si no hay mejoría pareja</text>
      <rect x="10" y="150" width="86" height="40" rx="6" fill="var(--panel)" stroke="${NARANJA}" stroke-width="1.6"/>
      <text x="53" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">3 mg</text>
      <text x="53" y="184" text-anchor="middle" font-size="12.5" fill="var(--ink-dim)">bolo inicial</text>
      <rect x="104" y="116" width="86" height="40" rx="6" fill="var(--panel)" stroke="${NARANJA}" stroke-width="1.6"/>
      <text x="147" y="134" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">6 mg</text>
      <text x="147" y="150" text-anchor="middle" font-size="12.5" fill="var(--ink-dim)">se dobla</text>
      <rect x="198" y="82" width="86" height="40" rx="6" fill="var(--panel)" stroke="${ROJO}" stroke-width="1.6"/>
      <text x="241" y="100" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">12 mg</text>
      <text x="241" y="116" text-anchor="middle" font-size="12.5" fill="var(--ink-dim)">se dobla</text>
      <rect x="292" y="48" width="86" height="40" rx="6" fill="var(--panel)" stroke="${ROJO}" stroke-width="1.6"/>
      <text x="335" y="66" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">24 mg</text>
      <text x="335" y="82" text-anchor="middle" font-size="12.5" fill="var(--ink-dim)">se dobla</text>
      <rect x="386" y="48" width="86" height="74" rx="6" fill="var(--panel)" stroke="${VERDE}" stroke-width="1.8"/>
      <text x="429" y="70" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">Infusión</text>
      <text x="429" y="88" text-anchor="middle" font-size="12.5" fill="var(--ink-dim)">10 a 20 %</text>
      <text x="429" y="106" text-anchor="middle" font-size="12.5" fill="var(--ink-dim)">de la carga/h</text>
      <path d="M96 165 L104 140" stroke="var(--line)" stroke-width="1.6" fill="none"/>
      <path d="M190 131 L198 106" stroke="var(--line)" stroke-width="1.6" fill="none"/>
      <path d="M284 97 L292 72" stroke="var(--line)" stroke-width="1.6" fill="none"/>
      <path d="M378 68 L386 68" stroke="${VERDE}" stroke-width="2" fill="none"/>
      <text x="10" y="216" font-size="13.5" font-weight="700" fill="var(--ink)">Atropinizado</text>
      <text x="10" y="236" font-size="13" fill="var(--ink-dim)">Pulmones limpios · frecuencia mayor de 80 · sistólica mayor de 80</text>
      <text x="10" y="256" font-size="13" fill="var(--ink-dim)">Axilas secas · pupilas que ya no son puntiformes</text>
    </svg>`
  },
  'muertes-mexico': {
    titulo: 'Muertes por plaguicidas en México, 2000 a 2021',
    fuente: 'Moreno-Godínez 2024, 7984 defunciones (dibujo propio).',
    html: `<svg viewBox="0 0 480 150" role="img" aria-labelledby="mm-title mm-desc">
      <title id="mm-title">Muertes por plaguicidas en México, 2000 a 2021</title>
      <desc id="mm-desc">De 7984 defunciones, 55 por ciento intencionales y 32 por ciento accidentales; 65,2 por ciento en hombres; la tasa más alta entre los 15 y los 19 años; descenso de 4,4 por ciento al año desde 2012.</desc>
      ${barra(6, 'Intencionales', 55, '55 %', ROJO)}
      ${barra(38, 'Accidentales', 32, '32 %', NARANJA)}
      ${barra(70, 'Hombres', 65.2, '65,2 %', AZUL)}
      <text x="10" y="128" font-size="13" fill="var(--ink-dim)">Tasa más alta: 15 a 19 años. Desciende 4,4 % al año desde 2012.</text>
      <text x="10" y="146" font-size="13" fill="var(--ink-dim)">Chiapas y Guerrero, las tasas estatales más altas.</text>
    </svg>`
  }
};
