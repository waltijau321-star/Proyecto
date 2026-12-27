// Tema: Sepsis posaborto (sección XV del temario, "Complicaciones médicas del embarazo").
//
// Lo que este tema NO repite, porque ya vive en otro:
//  - `sepsis`: SIRS, qSOFA, SOFA, SOFA-2, lactato, choque séptico, SDRA, lesión renal aguda,
//    coagulación intravascular diseminada y encefalopatía en el adulto general. Ese tema no
//    menciona embarazo ni una sola vez; aquí solo se trata lo que la gestación cambia.
//  - `infecciones-tracto-urinario`: la pielonefritis aguda, que es el diferencial principal.
//  - `salud-mujer-climaterio`: las tablas de elegibilidad anticonceptiva del US MEC 2024.
//  - `complicaciones-embarazo` y `convulsiones-embarazo`: el resto de la patología obstétrica.
//
// Fuente central: Wall y Yemane 2022 (Open Forum Infect Dis, CC BY-NC-ND), la única revisión
// dedicada por completo a las complicaciones infecciosas del aborto. La sepsis materna en
// general viene de Ali y Lamont 2019 (CC BY, PDF en Bibliografia/), la definición de la OMS de
// Bonet 2017 y la epidemiología global del estudio GLOSS.

export const meta = {
  id: 'sepsis-posaborto',
  titulo: 'Sepsis posaborto',
  accent: '#8c3a3f'
};

export const definicionText = `<p style="margin:0 0 14px;">El <strong>aborto séptico</strong> es la infección del útero y su contenido antes, durante o después de un aborto, espontáneo o inducido. No es una variante leve de la endometritis: es una infección que arranca dentro de un órgano que recibe cerca del <strong>20 % del gasto cardiaco</strong>, con tejido desvitalizado dentro, y que por eso produce <strong>bacteriemia hasta en el 60 % de los casos</strong>.</p>
<p style="margin:0 0 14px;">La <strong>sepsis materna</strong>, en cambio, es la definición de la OMS: <em>una condición que amenaza la vida, definida como disfunción orgánica resultante de una infección durante el embarazo, el parto, el posaborto o el puerperio</em>. Alinea la obstetricia con Sepsis-3: sin disfunción orgánica no hay sepsis, y el posaborto cuenta hasta el <strong>día 42</strong>.</p>
<p style="margin:0;">El tema importa por tres razones que se repiten en cada revisión de muerte materna: la paciente suele ser <strong>joven y sin comorbilidad</strong>, lo que invita a la complacencia; la mayoría estaba <strong>afebril</strong> cuando se pasó por alto; y el deterioro de corioamnionitis a choque séptico ocurre <strong>en horas</strong>, no en días.</p>`;
export const definicionCite = [1, 3];

export const bibliografia = [
  'Wall LL, Yemane A. Infectious Complications of Abortion. Open Forum Infect Dis. 2022;9(11):ofac553. doi:10.1093/ofid/ofac553.',
  'Ali A, Lamont RF. Recent advances in the diagnosis and management of sepsis in pregnancy. F1000Res. 2019;8(F1000 Faculty Rev):1546. doi:10.12688/f1000research.18736.1.',
  'Bonet M, Nogueira Pileggi V, Rijken MJ, et al. Towards a consensus definition of maternal sepsis: results of a systematic review and expert consultation. Reprod Health. 2017;14(1):67. doi:10.1186/s12978-017-0321-6.',
  'WHO Global Maternal Sepsis Study (GLOSS) Research Group. Frequency and management of maternal infection in health facilities in 52 countries (GLOSS): a 1-week inception cohort study. Lancet Glob Health. 2020;8(5):e661-e671. doi:10.1016/S2214-109X(20)30109-1.',
  'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Intensive Care Med. 2026. doi:10.1007/s00134-026-08361-1.',
  'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801-810.',
  'Silva TM, Araujo MAG, Simoes ACZ, et al. Efficacy, Safety, and Acceptability of Misoprostol in the Treatment of Incomplete Miscarriage: A Systematic Review and Meta-analysis. Rev Bras Ginecol Obstet. 2023;45(12):e808-e817. doi:10.1055/s-0043-1776029.',
  'Nayak AH, Khade SA. Obstetric Sepsis: A Review Article. J Obstet Gynaecol India. 2022;72(6):470-478. doi:10.1007/s13224-022-01706-y.',
  'Pumtako M, Pumtako C. Septic pulmonary embolism caused by postpartum ovarian vein thrombophlebitis: A case report. Case Rep Womens Health. 2022;36:e00445. doi:10.1016/j.crwh.2022.e00445.',
  'Elkbuli A, Diaz B, Ehrhardt JD, et al. Survival from Clostridium toxic shock syndrome: Case report and review of the literature. Int J Surg Case Rep. 2018;50:64-67. doi:10.1016/j.ijscr.2018.07.020.',
  'Nguyen AT, Curtis KM, Tepper NK, et al. U.S. Medical Eligibility Criteria for Contraceptive Use, 2024. MMWR Recomm Rep. 2024;73(4):1-126. doi:10.15585/mmwr.rr7304a1.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'La que todavía se maneja en piso',
      tituloB: 'La que ya es una urgencia de minutos',
      compensada: 'Fiebre, dolor pélvico, sangrado y flujo de mal olor tras un aborto, con <strong>presión y estado mental normales</strong>, lactato normal y diuresis conservada. Aquí hay infección uterina, no sepsis: cultivos, antibiótico intravenoso de amplio espectro y evacuación uterina programada en las horas siguientes. La vigilancia sigue siendo estrecha porque este es el cuadro que, sin tratar el foco, se convierte en el siguiente.',
      descompensada: '<strong>Hipotensión, taquipnea o alteración del estado mental</strong>, lactato elevado, oliguria, sangrado activo, o cualquier dato de choque tóxico: exantema, diarrea y vómito. También la paciente <strong>afebril</strong> con qSOFA de 2, porque la fiebre falta en la mayoría de las que mueren. Aquí el antibiótico y la evacuación uterina dejan de ser un plan para mañana: el retraso de más de una hora en el antibiótico apareció en cerca del 60 % de las muertes.'
    },
    laboratorio: [
      { prueba: 'Lactato sérico', utilidad: 'Es la prueba que decide el nivel de cuidado. Cada <strong>1 mmol/L</strong> de aumento multiplica por <strong>2,34</strong> el riesgo de necesitar terapia intensiva en la paciente obstétrica. Un valor de <strong>2 mmol/L o más</strong> con vasopresor define choque séptico.' },
      { prueba: 'Hemocultivos, dos sets, antes del antibiótico', utilidad: 'La bacteriemia llega al <strong>60 %</strong> de los abortos sépticos, así que el rendimiento es alto. Se toman antes del antibiótico, pero <strong>nunca lo retrasan</strong>: en GLOSS, menos de la mitad de las mujeres tuvo cultivo y solo dos tercios se tomó antes del antibiótico.' },
      { prueba: 'Cultivo cervical y uterino, aerobio y anaerobio', utilidad: 'La infección es polimicrobiana y asciende desde el tracto genital inferior. Se piden junto con el tamizaje de gonococo, clamidia y tricomonas.' },
      { prueba: 'Cultivo de los restos evacuados y estudio histopatológico', utilidad: 'Se envía siempre lo que sale del útero. Es donde aparecen el clostridio y el estreptococo del grupo A, y la histología confirma que los restos eran de embarazo.' },
      { prueba: 'Urocultivo y examen general de orina', utilidad: 'Obligados, porque la <strong>pielonefritis aguda es la infección grave más frecuente del embarazo</strong>, se presenta igual y también progresa a choque. Omitirla es el error diagnóstico clásico.' },
      { prueba: 'Biometría hemática', utilidad: 'Leucocitosis o leucopenia. Cuidado con el valor normal: el embarazo eleva la cuenta de leucocitos de base, así que una cifra de 16 000 ya es anormal en una mujer de 17 semanas y fue justo el dato ignorado en el caso de Savita Halappanavar.' },
      { prueba: 'Pruebas de coagulación, plaquetas y fibrinógeno', utilidad: 'La coagulación intravascular diseminada complica cerca del <strong>31 %</strong> de los abortos sépticos que llegan a terapia intensiva. Plaquetas en descenso con tiempos prolongados y fibrinógeno bajo es el cuadro, y hay que buscarlo antes de que sangre.' },
      { prueba: 'Creatinina, electrolitos y gasometría', utilidad: 'La lesión renal aguda es la disfunción más frecuente: <strong>73 %</strong> en la serie de 63 pacientes en terapia intensiva. La acidosis metabólica con brecha aniónica elevada acompaña al lactato.' },
      { prueba: 'Grupo sanguíneo, Rh y pruebas cruzadas', utilidad: 'Dos motivos: el sangrado acompaña al <strong>58 %</strong> de los abortos con desenlace materno grave, y el estado Rh define si hace falta inmunoglobulina anti-D.' },
      { prueba: 'Prueba de embarazo y gonadotropina coriónica cuantitativa', utilidad: 'Confirma el embarazo y, en seguimiento, documenta que la evacuación fue completa. Un descenso que se estanca obliga a pensar en restos o en enfermedad trofoblástica.' }
    ],
    no_invasivos: [
      { metodo: 'Signos vitales completos, los cinco', interpretacion: 'Temperatura, pulso, presión, frecuencia respiratoria y saturación. La <strong>frecuencia respiratoria</strong> es la que más se omite y la que más temprano se altera. En GLOSS solo el <strong>63,9 %</strong> de las mujeres con infección tenía el juego completo registrado el día del diagnóstico.', cutoff: 'Los cinco, siempre' },
      { metodo: 'qSOFA', interpretacion: 'Frecuencia respiratoria de 22 o más, presión sistólica de 100 mmHg o menos, y alteración del estado mental. <strong>Dos de tres</strong> predicen mortalidad del 24 %. En la embarazada se interpreta con cautela: la taquipnea y la hipotensión fisiológicas del segundo y tercer trimestre se solapan con dos de los tres criterios.', cutoff: '2 de 3' },
      { metodo: 'MEOWS, la tabla de alerta obstétrica', interpretacion: 'Dos disparadores amarillos o uno rojo obligan a llamar al obstetra y al anestesiólogo de mayor jerarquía. Sensibilidad del <strong>89 %</strong> y especificidad del <strong>79 %</strong> para morbilidad materna en su validación.', cutoff: '1 rojo o 2 amarillos' },
      { metodo: 'Exploración con espejo vaginal', interpretacion: 'Busca lo que ninguna prueba sustituye: trauma del cérvix o la vagina, <strong>cuerpos extraños</strong>, flujo de mal olor y restos visibles en el orificio. La exploración con pinza de anillos confirma la retención.', cutoff: 'Siempre' },
      { metodo: 'Tacto bimanual con tacto rectal', interpretacion: 'Dolor a la movilización cervical, útero doloroso y blando, masas anexiales. El tacto rectal busca el absceso del fondo de saco que el abdominal no alcanza.', cutoff: 'Dirigido' },
      { metodo: 'Diuresis horaria', interpretacion: 'Menos de <strong>0,5 mL/kg/h</strong> marca hipoperfusión renal. Es el quinto elemento del paquete británico de las seis medidas y cuesta nada medirlo.', cutoff: '0,5 mL/kg/h' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido pélvico', hallazgos: 'Es la primera imagen y responde la pregunta que gobierna el tratamiento: <strong>¿hay restos dentro del útero?</strong> Material heterogéneo en la cavidad, vascularidad en el Doppler, colecciones anexiales o líquido libre.' },
      { modalidad: 'Radiografía simple de abdomen', hallazgos: 'Barata y rápida para dos cosas: <strong>aire libre subdiafragmático</strong>, que indica perforación, y <strong>gas en el miometrio</strong>, que es la señal de infección clostridial.' },
      { modalidad: 'Tomografía de abdomen y pelvis con contraste', hallazgos: 'Cuando el ultrasonido no explica el cuadro o la paciente no mejora: perforación, absceso pélvico, gas en la pared uterina, tromboflebitis de la vena ovárica y extensión a partes blandas.' },
      { modalidad: 'Radiografía o tomografía de tórax', hallazgos: 'Dos indicaciones: el síndrome de dificultad respiratoria aguda, que aparece en el <strong>13 %</strong> de las que llegan a terapia intensiva, y los émbolos sépticos pulmonares de la tromboflebitis pélvica.' },
      { modalidad: 'Ecocardiografía', hallazgos: 'En choque que no responde: miocardiopatía séptica, dilatación del ventrículo derecho, y valoración de la respuesta a volumen.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Dos clasificaciones distintas se cruzan en esta paciente y conviene no confundirlas. <strong>La primera es obstétrica</strong> y nombra el estado del embarazo: <em>amenaza de aborto</em> (sangrado sin dilatación), <em>aborto inevitable</em> (membranas rotas o cérvix dilatado), <em>aborto incompleto</em> (quedan restos dentro, y es el que más mata por infección), <em>aborto completo</em> (ya salió todo), <em>aborto diferido</em> (el embrión murió y aún no hay sangrado) y <em>aborto séptico</em> (cualquiera de los anteriores, infectado). <strong>La segunda es de gravedad</strong> y sigue a Sepsis-3: <em>infección</em> sin disfunción orgánica, <em>sepsis</em> cuando hay disfunción (aumento del SOFA de 2 puntos o más), y <em>choque séptico</em> cuando hace falta vasopresor para una presión arterial media de 65 mmHg y el lactato es de 2 mmol/L o más pese a la reanimación. Sepsis-3 borró el término <strong>sepsis grave</strong>, que ya no se usa. La clasificación obstétrica dice <strong>qué hay que sacar</strong>; la de gravedad dice <strong>dónde se atiende</strong>. El dato que une las dos es el de Grimes: la razón de muertes por caso en el aborto incompleto es <strong>más de 50 veces</strong> la de quien recibió una evacuación adecuada.',
    escalas: [
      { nombre: 'qSOFA obstétrico (calculadora disponible)', componentes: 'Frecuencia respiratoria · presión sistólica · estado mental', formula: 'Un punto por cada criterio: FR de 22 o más, PAS de 100 mmHg o menos, Glasgow menor de 15.', interpretacion: '2 o más indica riesgo alto de mortalidad (24 %). En la embarazada se interpreta junto a la fisiología del trimestre, nunca solo.' },
      { nombre: 'MEOWS, alerta obstétrica temprana (calculadora disponible)', componentes: 'Temperatura · presión · frecuencia cardiaca · frecuencia respiratoria · saturación · dolor · respuesta neurológica', formula: 'Cada parámetro cae en zona normal, amarilla o roja según la tabla del RCOG.', interpretacion: 'Un disparador rojo o dos amarillos obligan a escalar. Sensibilidad 89 %, pero el valor predictivo positivo para sepsis de estas escalas ronda el 7 %: sirven para no pasar de largo, no para confirmar.' },
      { nombre: 'Paquete de la primera hora (calculadora disponible)', componentes: 'Peso · presión arterial · lactato', formula: 'Cinco acciones en 60 minutos: lactato, hemocultivos, antibiótico de amplio espectro, 30 mL/kg de cristaloide si hay hipotensión o lactato de 4 mmol/L o más, y vasopresor para una PAM de 65 mmHg.', interpretacion: 'Calcula el volumen exacto que toca por peso y dice cuáles de los cinco pasos aplican a esta paciente.' },
      { nombre: 'Antibiótico empírico del aborto séptico (calculadora disponible)', componentes: 'Peso · alergia a penicilina · función renal · sospecha de choque tóxico', formula: 'Traduce el esquema triple a dosis concretas y ajusta por peso y por depuración.', interpretacion: 'Da las dosis de ampicilina, gentamicina y clindamicina o metronidazol, con las alternativas de la alérgica y el añadido de la sospecha de toxina.' },
      { nombre: 'Urgencia del control del foco (calculadora disponible)', componentes: 'Restos en el útero · horas desde el deterioro · gas en miometrio · aire libre · respuesta al tratamiento', formula: 'Combina los hallazgos para devolver la conducta quirúrgica y su plazo.', interpretacion: 'Distingue la aspiración que puede esperar al quirófano de la que se hace ahora, y la que ya no es aspiración sino laparotomía o histerectomía.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Aborto séptico', color: '#8c3a3f',
      definicion: 'Infección del útero y su contenido antes, durante o después de un aborto, espontáneo o inducido. El término no gradúa gravedad: una endometritis febril y un choque tóxico mortal llevan el mismo nombre, y por eso la gravedad se clasifica aparte.',
      fisiopatologia: 'Las bacterias del tracto genital inferior ascienden a una cavidad que tiene tres cosas a su favor: <strong>tejido desvitalizado</strong> donde los anaerobios prosperan, <strong>líquido amniótico</strong>, que es un medio de cultivo, y una <strong>vascularidad enorme</strong>. El útero no grávido recibe cerca del 2 % del gasto cardiaco; a término, casi el <strong>20 %</strong>. Por eso la bacteriemia alcanza el <strong>60 %</strong> de los casos y lo que empieza como corioamnionitis se vuelve falla multiorgánica en horas.',
      epidemiologia: 'En el mundo, cerca de <strong>45 %</strong> de los abortos inducidos son inseguros y el <strong>97 %</strong> de ellos ocurre en países de recursos limitados. El aborto inseguro mata a cerca de <strong>50 000 mujeres al año</strong>, por hemorragia, infección o ambas, y representa del <strong>8 al 13 %</strong> de las muertes maternas del mundo. En GLOSS, el posaborto fue el 9,5 % de las mujeres con infección materna pero el <strong>22,1 %</strong> de las infecciones que se complicaron: está sobrerrepresentado en la gravedad.',
      factores_riesgo: ['Aborto inseguro: realizado por alguien sin la pericia necesaria o en un entorno sin los estándares mínimos', 'Retención de restos de la concepción, que es el factor de riesgo más poderoso de muerte por infección', 'Instrumentación uterina previa o intento de interrupción con objetos o sustancias', 'Rotura prematura de membranas pretérmino, con riesgo que crece cada hora que pasa sin evacuar', 'Infección del tracto genital inferior no tratada', 'Anemia, presente en el 51 % de las mujeres con desenlace materno grave en GLOSS', 'Demora en acudir, por miedo a consecuencias legales'],
      clinica: 'Fiebre o escalofríos, dolor abdominal y pélvico, sangrado prolongado, <strong>flujo vaginal de mal olor</strong> y dolor a la movilización cervical. Tres síntomas desvían el diagnóstico hacia una infección por toxinas y cambian la urgencia: <strong>diarrea y vómito</strong> (choque tóxico), <strong>exantema</strong> (estreptococo) y <strong>dolor desproporcionado</strong> a lo que se palpa.',
      criterios_dx: 'El diagnóstico es clínico: embarazo confirmado o reciente, más datos de infección uterina. No hay prueba que lo defina. Lo que sí hay que documentar siempre: <strong>edad gestacional</strong>, instrumentación previa, duración del sangrado, sospecha de rotura de membranas y días de fiebre.',
      laboratorio: 'Hemocultivos, cultivo cervical y uterino, urocultivo, biometría, lactato, coagulación, función renal, grupo y Rh. Todo se toma a la vez y <strong>nada retrasa el antibiótico</strong>.',
      dx_diferencial: '<strong>Pielonefritis aguda</strong>, que es la infección grave más frecuente del embarazo y se presenta igual; apendicitis; enfermedad pélvica inflamatoria; embarazo ectópico roto e infectado; corioamnionitis sin aborto; y, fuera de lo infeccioso, el síndrome de HELLP y el hígado graso agudo del embarazo, que también dan dolor, hipotensión y coagulopatía.',
      tx_medico: 'Cuatro acciones, en este orden y sin esperar a la siguiente para empezar la anterior: <strong>reconocerlo</strong>, <strong>antibiótico intravenoso de amplio espectro</strong>, <strong>evacuación uterina bajo cobertura antibiótica</strong> y <strong>participación temprana de terapia intensiva y ginecología</strong>.',
      tx_farmacologico: 'Esquema triple intravenoso: <strong>ampicilina 2 g cada 4 horas</strong>, <strong>gentamicina 5 mg/kg/día</strong> y <strong>clindamicina 900 mg cada 8 horas</strong>; el metronidazol 500 mg cada 8 horas es alternativa razonable a la clindamicina. Se suspenden cuando la paciente lleva tiempo afebril y asintomática: <strong>no hace falta completar 10 días por vía oral</strong>.',
      criterios_uci: 'Lactato de 2 mmol/L o más, necesidad de vasopresor, qSOFA de 2, oliguria, alteración del estado mental o cualquier dato de choque tóxico. La necesidad de vasopresor se asoció con una razón de momios de <strong>26,4</strong> de morir.',
      criterios_tips: 'La mayoría de las mujeres que mueren de aborto séptico <strong>no tiene comorbilidad</strong>: son jóvenes y sanas, y eso es precisamente lo que adormece al clínico. El informe de la SMFM de 2019 encontró que la mayoría estaba <strong>afebril</strong> y que el <strong>73 %</strong> recibió antibióticos con cobertura inadecuada.',
      criterios_trasplante: 'Ginecología y obstetricia desde el primer minuto, porque el tratamiento definitivo es quirúrgico. Terapia intensiva ante cualquier disfunción orgánica. Infectología, que la SMFM recomienda llamar temprano porque acelera el tratamiento correcto.',
      algoritmo: ['Embarazo o aborto reciente con fiebre y dolor pélvico', 'Signos vitales completos y lactato ahora', 'Hemocultivos y cultivos genitourinarios, sin retrasar el antibiótico', 'Antibiótico triple intravenoso en la primera hora', 'Ultrasonido: ¿hay restos?', 'Evacuación uterina bajo cobertura antibiótica', 'Si no mejora: buscar perforación, gas en miometrio o absceso'],
      figura: 'utero-foco'
    },
    {
      nombre: 'Sepsis materna: la definición que cambió', color: '#8c3a3f',
      definicion: 'La OMS la define, desde 2017, como <em>una condición que amenaza la vida, definida como disfunción orgánica resultante de una infección durante el embarazo, el parto, el posaborto o el puerperio</em>. El posaborto y el puerperio se cuentan hasta el <strong>día 42</strong>.',
      fisiopatologia: 'La definición se alineó a propósito con Sepsis-3: la sepsis es disfunción orgánica por una respuesta desregulada del huésped, no una respuesta inflamatoria sistémica. Lo que el cambio hace en obstetricia es claro: deja de contarse como sepsis la fiebre puerperal sin disfunción, y pasa a contarse la paciente afebril con hipotensión y confusión.',
      epidemiologia: 'La infección es la causa subyacente de cerca del <strong>11 % de las muertes maternas</strong> del mundo y la tercera causa directa. Por región: <strong>9,7 %</strong> en África, <strong>11,6 %</strong> en Asia y <strong>7,7 %</strong> en América Latina y el Caribe, con el máximo en Asia meridional (13,7 %). El UKOSS midió una incidencia de sepsis grave de <strong>4,7 por 10 000 maternidades</strong>.',
      factores_riesgo: ['Primiparidad', 'Pertenecer a una minoría étnica', 'Enfermedad previa: insuficiencia cardiaca, hepatopatía o nefropatía crónica, VIH, lupus, diabetes', 'Fiebre o uso de antibióticos en las dos semanas previas', 'Nivel socioeconómico bajo, con gradiente progresivo', 'Cesárea, sobre todo después de iniciado el trabajo de parto', 'Cerclaje, rotura prolongada de membranas, antecedente de infección pélvica, amniocentesis'],
      clinica: 'Lo que define el cuadro no son los síntomas de la infección sino los de la <strong>disfunción orgánica</strong>: confusión o somnolencia, taquipnea, hipotensión, oliguria, ictericia, petequias. La paciente con fiebre alta y signos vitales normales no tiene sepsis; la que está fría, confusa y afebril, sí.',
      criterios_dx: 'Infección sospechada o confirmada <strong>más</strong> disfunción orgánica. La disfunción se objetiva con un aumento del <strong>SOFA de 2 puntos o más</strong> sobre el basal. Fuera de terapia intensiva se tamiza con <strong>qSOFA</strong>, y la OMS propuso un abordaje de dos pasos: primero identificar a la mujer con posible infección grave para actuar ya, y después confirmar la sepsis para poder comparar entre hospitales.',
      laboratorio: 'Lactato, creatinina y pH arterial son los tres que los expertos de la consulta de la OMS consideraron marcadores importantes de gravedad pese a preferir, en general, los signos clínicos sobre el laboratorio, porque la definición tenía que servir también donde no hay laboratorio.',
      dx_diferencial: 'Las otras causas de disfunción orgánica del embarazo: preeclampsia con criterios de gravedad, síndrome de HELLP, hígado graso agudo, microangiopatías trombóticas, embolia de líquido amniótico y hemorragia obstétrica. Varias coexisten con la infección, y la causalidad inversa complica la atribución.',
      tx_medico: 'Lo mismo que en el adulto no gestante, con una diferencia de criterio: la sospecha se mantiene más baja y la escalada se hace antes, porque el margen fisiológico de la embarazada se agota sin avisar.',
      tx_farmacologico: 'Antibiótico de amplio espectro en la primera hora. Ningún antibiótico se omite por el embarazo cuando la vida de la madre está en juego: el riesgo fetal de un fármaco nunca supera al de una madre en choque.',
      criterios_uci: 'Disfunción de cualquier órgano. En GLOSS, el <strong>49,3 %</strong> de las mujeres con desenlace materno grave necesitó terapia intensiva o cuidados de alta dependencia.',
      criterios_tips: 'Los criterios clínicos se aplican con cuidado en la obstétrica: a veces hay <strong>uno solo de los hallazgos, o ninguno</strong>, pese a una infección grave. Por eso la definición de la OMS no se operacionaliza con una sola herramienta.',
      criterios_trasplante: 'Terapia intensiva obstétrica donde exista. Donde no, el traslado se decide temprano: en GLOSS, el 26,8 % de las mujeres con desenlace grave venía trasladada de otra unidad.',
      algoritmo: ['¿Hay infección sospechada o confirmada?', '¿Hay disfunción orgánica?', 'Sí a las dos: es sepsis materna', '¿Necesita vasopresor con lactato de 2 o más? Es choque séptico', 'Cuente el día del posaborto: la ventana llega al día 42']
    },
    {
      nombre: 'Por qué el embarazo esconde la sepsis', color: '#8c3a3f',
      definicion: 'La adaptación fisiológica del embarazo imita los signos de la sepsis y, al mismo tiempo, borra el margen que permitiría detectarla. Es el motivo de fondo de casi todos los retrasos documentados.',
      fisiopatologia: 'El volumen circulante sube del <strong>30 al 50 %</strong> hacia la semana 28 y la circulación se vuelve hiperdinámica: vasodilatación con caída de la presión y taquicardia sinusal compensadora. La progesterona eleva la frecuencia respiratoria. La reserva de oxígeno disminuye. Hay hipercoagulabilidad basal. El resultado es que la mujer séptica parece embarazada y la embarazada parece séptica.',
      epidemiologia: 'Salvo la temperatura, <strong>todos los demás componentes del SIRS se solapan</strong> con los parámetros fisiológicos de la embarazada sana del segundo y tercer trimestre y del trabajo de parto. El qSOFA comparte el mismo problema en dos de sus tres criterios.',
      factores_riesgo: ['Segundo y tercer trimestre, cuando el solapamiento es máximo', 'Trabajo de parto, donde el esfuerzo materno altera todos los parámetros', 'Hemorragia concomitante, que explica la taquicardia por otra vía', 'Analgesia y anestesia, que enmascaran el dolor que orientaría al foco', 'Juventud y ausencia de comorbilidad, que sostienen la presión hasta que claudica de golpe'],
      clinica: 'La consecuencia práctica: <strong>la ausencia de fiebre no descarta nada</strong> y una presión "normal baja" puede ser la hipotensión de esta paciente. Lo que no engaña es la <strong>tendencia</strong>: una frecuencia que sube visita tras visita, una presión que baja, una diuresis que cae.',
      criterios_dx: 'No hay criterio distinto: hay un umbral de sospecha distinto. La lectura correcta es comparar contra el <strong>basal de esa mujer</strong>, no contra la tabla del adulto, y volver a medir en una hora en vez de aceptar un valor aislado.',
      laboratorio: 'La fisiología mueve también el laboratorio: leucocitos más altos de base, creatinina y bilirrubina más bajas, PaO₂ distinta. Una creatinina de 1,0 mg/dL es anormal en el embarazo. El lactato, en cambio, conserva su valor y por eso pesa tanto aquí.',
      dx_diferencial: 'Antes de atribuir la taquicardia y la taquipnea a la fisiología hay que descartar lo que las explica de verdad: anemia, hemorragia, tromboembolia pulmonar, miocardiopatía periparto, ansiedad y dolor.',
      tx_medico: 'Medir los cinco signos vitales completos y repetirlos. Usar una tabla de alerta obstétrica con umbrales propios. Documentar la tendencia, no el valor aislado. Escalar ante el primer disparador rojo.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'Cualquier parámetro en zona roja de la tabla obstétrica, aunque los otros estén normales y la paciente "se vea bien".',
      criterios_tips: 'El caso que mejor enseña esto: una mujer de 31 años, sana, ingresada a las 17 semanas con membranas abombadas y <strong>16 900 leucocitos</strong>. El dato se ignoró porque estaba afebril. Murió cuatro días después por choque séptico con bacteriemia por <em>E. coli</em>.',
      criterios_trasplante: 'Revisión por el obstetra y el anestesiólogo de mayor jerarquía ante el primer disparador, que es exactamente lo que la tabla MEOWS obliga a hacer.',
      algoritmo: ['Tome los cinco signos vitales, incluida la frecuencia respiratoria', 'Compare contra el basal de esta mujer, no contra la tabla general', 'Aplique la tabla obstétrica, no la del adulto', '¿Un rojo o dos amarillos? Escale ahora', 'Repita en una hora y documente la tendencia'],
      figura: 'semaforo-meows'
    },
    {
      nombre: 'El reconocimiento tardío', color: '#8c3a3f',
      definicion: 'No es una complicación biológica sino el mecanismo por el que mueren estas pacientes. Aparece en todas las revisiones de muerte materna por sepsis, siempre con la misma forma: retraso en reconocer, retraso en tratar, retraso en escalar.',
      fisiopatologia: 'Cada hora de retraso del antibiótico tras el inicio de la hipotensión resta <strong>7,6 % de supervivencia</strong>. El retraso del control del foco pesa igual o más: el tejido infectado sigue sembrando bacterias y toxina mientras se espera una opinión más.',
      epidemiologia: 'En una cohorte obstétrica de terapia intensiva, cerca del <strong>60 %</strong> de las que murieron había tenido más de una hora de retraso en el antibiótico tras el diagnóstico. La SMFM encontró que la mayoría de las que murieron tuvo retraso en la atención <strong>y</strong> en la escalada, que la mayoría estaba afebril, y que el <strong>73 %</strong> empezó con antibióticos de cobertura inadecuada.',
      factores_riesgo: ['Paciente joven y sin comorbilidad, que sostiene la presión hasta el final', 'Ausencia de fiebre, que retrasa el reconocimiento', 'Fin de semana, cambio de turno o unidad sin obstetra en el sitio', 'Pedir más opiniones en vez de tratar el foco', 'Entorno legal restrictivo, que paraliza la decisión de interrumpir el embarazo', 'Ausencia de un protocolo escrito con disparadores explícitos'],
      clinica: 'El patrón reconocible: una mujer que "no se ve tan mal" pero cuyos números empeoran, una nota tras otra que registra el deterioro sin actuar, y una decisión quirúrgica que se aplaza a la espera de que alguien más la autorice.',
      criterios_dx: 'Se reconoce auditando, no explorando. Los indicadores que se miden son el tiempo del diagnóstico al antibiótico, el tiempo del deterioro al control del foco, la proporción de pacientes con los cinco signos vitales registrados y la proporción con cobertura antibiótica adecuada.',
      laboratorio: 'El lactato seriado es el que más temprano delata que la trayectoria va mal pese a una exploración tranquilizadora. En el caso de Savita Halappanavar, el primer lactato se tomó y <strong>se perdió</strong>.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Protocolos simplificados. El paquete británico de las seis medidas aumentó el cumplimiento de todos los elementos del paquete de la campaña y redujo la mortalidad <strong>hasta un 50 %</strong>. Las herramientas de disparo aumentan el registro de signos vitales y mejoran el manejo.',
      tx_farmacologico: 'Antibiótico de amplio espectro dentro de la primera hora, intravenoso, antes de la evacuación uterina y sin esperar los cultivos.',
      criterios_uci: 'El criterio aquí es el inverso del habitual: ante la duda, se escala. La paciente que preocupa y no se puede explicar ya cumple criterio de vigilancia estrecha.',
      criterios_tips: 'Savita Halappanavar murió en Irlanda en 2012 por un aborto séptico de 17 semanas. La investigación concluyó que hubo <em>un énfasis excesivo en no intervenir hasta que el corazón fetal se detuviera, y un énfasis insuficiente en vigilar y tratar el riesgo de infección y sepsis en la madre</em>. El estándar internacional en ese escenario es evacuar el feto previable para salvar la vida de la mujer, exista o no latido.',
      criterios_trasplante: 'Llamar temprano a infectología y a terapia intensiva no es ceder el caso: es el único cambio de proceso que la SMFM señala como acelerador del tratamiento correcto.',
      algoritmo: ['Reloj al diagnóstico de sepsis', 'Antibiótico antes de los 60 minutos', 'Control del foco en las horas siguientes, no al día siguiente', 'Si pide una opinión, trate mientras llega', 'Audite después: tiempos, cobertura y signos vitales registrados'],
      figura: 'reloj-primera-hora'
    },
    {
      nombre: 'Antibióticos empíricos', color: '#a04b3a',
      definicion: 'La elección inicial es empírica y <strong>tiene que ser de amplio espectro</strong>, porque la infección es polimicrobiana, asciende de la flora vaginal y suele incluir anaerobios. Se estrecha después, con el cultivo en la mano.',
      fisiopatologia: 'La cobertura necesaria se deduce del origen: grampositivos del tracto genital, gramnegativos entéricos y anaerobios del tejido desvitalizado. La clindamicina añade algo que no es cobertura: <strong>inhibe la producción de exotoxinas</strong> del estreptococo del grupo A, que es lo que mata en el choque tóxico.',
      epidemiologia: 'Entre las mujeres que murieron de sepsis en la revisión de la SMFM, el <strong>73 %</strong> había iniciado antibióticos que no cubrían el germen. El problema no fue la demora sino el espectro.',
      factores_riesgo: ['Elegir un esquema estrecho por "no sobretratar" a una paciente joven', 'Omitir la cobertura anaerobia cuando hay restos retenidos', 'Alergia a penicilina mal documentada, que empuja a esquemas peores', 'Infección adquirida en el hospital o instrumentación previa, con enterobacterias resistentes', 'Zonas con alta prevalencia de productoras de betalactamasa de espectro extendido o de carbapenemasas'],
      clinica: 'Antes de prescribir hay que preguntar tres cosas que cambian el esquema: alergias reales y qué pasó, antibióticos recibidos en las dos semanas previas, y si hubo instrumentación u hospitalización reciente.',
      criterios_dx: 'La indicación de antibiótico empírico se establece con la <strong>sospecha</strong>, no con la confirmación. Se administra por vía intravenosa, en la primera hora, después de tomar hemocultivos y <strong>antes</strong> de la evacuación uterina, porque el legrado genera bacteriemia.',
      laboratorio: 'Hemocultivos antes de la primera dosis, cultivo de los restos evacuados, y después antibiograma para estrechar. La concentración de gentamicina y la función renal guían el ajuste.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Reevaluar el esquema a las 48 a 72 horas con el cultivo. Suspenderlo cuando la paciente esté afebril y asintomática, sin arrastrar una tanda oral que no hace falta.',
      tx_farmacologico: 'Esquema triple: <strong>ampicilina 2 g IV cada 4 horas</strong> + <strong>gentamicina 5 mg/kg/día IV</strong> + <strong>clindamicina 900 mg IV cada 8 horas</strong>. El <strong>metronidazol 500 mg IV cada 8 horas</strong> es alternativa a la clindamicina, pero si se sospecha toxina estreptocócica o clostridial, la clindamicina es la que conviene. En la alérgica a penicilina se sustituye el betalactámico y se mantiene la cobertura anaerobia; ante resistencia conocida se escala a piperacilina-tazobactam o a un carbapenémico. La <strong>inmunoglobulina intravenosa</strong> para neutralizar exotoxinas está recomendada por el RCOG en el choque tóxico.',
      criterios_uci: 'Si tras 48 horas de antibiótico adecuado la paciente no mejora, el problema casi nunca es el antibiótico: es el <strong>foco no controlado</strong>. Antes de cambiar el esquema hay que volver a buscar restos, perforación o absceso.',
      criterios_tips: 'Las dosis de este esquema se dan completas desde la primera: en sepsis se subdosifica por miedo y la paciente obstétrica tiene un volumen de distribución aumentado, lo que empeora el problema.',
      criterios_trasplante: 'Infectología temprano, sobre todo ante alergia, resistencia conocida o falta de respuesta. La guía del RCOG lo recomienda de forma explícita.',
      algoritmo: ['Hemocultivos ya', 'Ampicilina + gentamicina + clindamicina o metronidazol, intravenosos', 'Primera dosis antes de los 60 minutos', '¿Sospecha de toxina? Clindamicina, e inmunoglobulina si hay choque tóxico', 'Evacuación uterina con el antibiótico ya puesto', 'A las 48 a 72 horas: estrechar por cultivo o buscar el foco no controlado']
    },
    {
      nombre: 'Control del foco: la evacuación uterina', color: '#a04b3a',
      definicion: 'Es el pilar del tratamiento. Los antibióticos no esterilizan tejido desvitalizado dentro de una cavidad: mientras los restos sigan ahí, la paciente sigue sembrando bacterias al torrente.',
      fisiopatologia: 'El tejido retenido es el nido. Sin él no hay infección sostenida, y con él no hay antibiótico que baste. Esa es la razón de que la mortalidad del aborto incompleto sea tan distinta de la del evacuado.',
      epidemiologia: 'La cifra que ordena la conducta es la de Grimes: la razón de muertes por caso en el aborto incompleto es <strong>más de 50 veces</strong> la de quien recibió una evacuación adecuada, y la mortalidad comparativa, unas <strong>18 veces</strong> mayor. En GLOSS, las mujeres con desenlace grave habían recibido <strong>menos</strong> procedimientos de control del foco, no más.',
      factores_riesgo: ['Aborto incompleto, que es la situación de riesgo por definición', 'Edad gestacional avanzada, con más tejido que retirar', 'Demora quirúrgica mientras se piden opiniones', 'Entorno legal que condiciona la evacuación a la ausencia de latido fetal', 'Falta de quirófano o de anestesia disponible'],
      clinica: 'El ultrasonido responde la pregunta, pero la exploración también: restos visibles en el orificio cervical, o palpables con pinza de anillos, bastan para indicar la evacuación sin esperar imagen.',
      criterios_dx: 'Indicación: <strong>todo aborto séptico con restos en la cavidad</strong>. Se hace bajo cobertura antibiótica intravenosa ya iniciada, porque el procedimiento provoca bacteriemia. Si la paciente está en choque, se estabiliza y se opera: la evacuación es parte de la reanimación, no algo posterior a ella.',
      laboratorio: 'Se envía a cultivo y a histopatología todo lo evacuado. Es la muestra con mayor rendimiento para identificar clostridio o estreptococo del grupo A.',
      dx_diferencial: 'Un útero vacío en el ultrasonido con una paciente que empeora obliga a buscar el foco en otro sitio: absceso tuboovárico, perforación con peritonitis, tromboflebitis pélvica séptica, pielonefritis o una infección de partes blandas.',
      tx_medico: 'Se prefiere la <strong>aspiración por succión con anestesia</strong>. La <strong>aspiración manual endouterina</strong> puede hacerse en la cama si la paciente está estable, lo que la vuelve especialmente útil donde los recursos escasean. El <strong>legrado cortante aumenta el riesgo de bacteriemia y se evita</strong> cuando hay alternativa.',
      tx_farmacologico: 'El misoprostol sirve en el aborto incompleto <strong>no complicado</strong>: en el metaanálisis frente a aspiración, la aspiración logra más evacuaciones completas (razón de momios 0,16 a favor de la aspiración) y menos hemorragia, aunque con más dolor y con satisfacción semejante. <strong>En el aborto séptico el manejo médico no sustituye a la evacuación</strong>: la indicación aquí es control de foco, no vaciamiento programado.',
      criterios_uci: 'No posponer la evacuación por inestabilidad hemodinámica, cuando el útero es el foco. El retraso de <strong>19 horas</strong> en un caso publicado se calificó como la oportunidad perdida de salvar a la paciente.',
      criterios_tips: 'El quirófano no es el único sitio: la aspiración manual endouterina con anestesia local resuelve muchos casos y evita la espera de una sala, un anestesiólogo y un ayuno.',
      criterios_trasplante: 'Ginecología de inmediato. Donde no haya, el traslado se activa junto con el antibiótico, no después de ver si responde.',
      algoritmo: ['¿Hay restos en el útero?', 'Antibiótico intravenoso puesto', 'Aspiración por succión, o manual si está estable', 'Evitar el legrado cortante', 'Todo lo evacuado va a cultivo e histopatología', '¿No mejora en 48 horas? Replantear: perforación, gas o absceso']
    },
    {
      nombre: 'La reanimación de la primera hora', color: '#a04b3a',
      definicion: 'El paquete de cinco acciones que la campaña de supervivencia a la sepsis sitúa dentro de los primeros 60 minutos desde el reconocimiento. En la obstétrica se aplica igual, con dos matices de meta.',
      fisiopatologia: 'La hipoperfusión tisular sostenida es lo que convierte la infección en falla orgánica. El lactato la mide, el volumen la corrige en parte, y el vasopresor sostiene la presión de perfusión mientras el antibiótico y el control del foco actúan.',
      epidemiologia: 'El cumplimiento de los paquetes de una y de tres horas se asocia con menor mortalidad en el adulto. Los protocolos simplificados aumentaron el cumplimiento de todos los elementos y redujeron la mortalidad hasta un 50 % en su implantación.',
      factores_riesgo: ['Reanimación con volumen insuficiente por miedo al edema pulmonar', 'Exceso de volumen en quien ya tiene permeabilidad alterada', 'Retrasar el vasopresor esperando a tener vía central', 'No repetir el lactato, con lo que se pierde la única medida de respuesta'],
      clinica: 'Las metas se vigilan en la cabecera: estado mental, llenado capilar, diuresis horaria y presión arterial media. En la embarazada se añade la posición en <strong>decúbito lateral izquierdo</strong> para evitar la compresión de la cava por el útero.',
      criterios_dx: 'Se activa con el reconocimiento, no con el diagnóstico confirmado. Choque séptico: vasopresor para una presión arterial media de <strong>65 mmHg</strong> más lactato de <strong>2 mmol/L o más</strong> pese a la reanimación con volumen.',
      laboratorio: 'Lactato al inicio y repetido para medir el aclaramiento. Gasometría, electrolitos y función renal. El aclaramiento de lactato es la medida de respuesta que la calculadora de `sepsis` ya resuelve.',
      dx_diferencial: 'La hipotensión del embarazo tiene otras causas que se corrigen distinto: hemorragia (volumen y sangre), compresión aortocava (posición), embolia de líquido amniótico y bloqueo neuroaxial.',
      tx_medico: 'Cinco pasos: <strong>lactato</strong>, <strong>hemocultivos antes del antibiótico</strong>, <strong>antibiótico de amplio espectro</strong>, <strong>30 mL/kg de cristaloide</strong> si hay hipotensión o lactato de 4 mmol/L o más, y <strong>vasopresor</strong> para una PAM de 65 mmHg. El esquema británico añade oxígeno y medición de la diuresis.',
      tx_farmacologico: 'Cristaloide balanceado a <strong>30 mL/kg</strong> en la hipotensión o el lactato alto, y noradrenalina como vasopresor de primera línea, que puede iniciarse por vía periférica mientras se consigue la central. En la paciente ventilada con síndrome de dificultad respiratoria aguda: volumen corriente de <strong>6 mL/kg</strong> y presión meseta de hasta <strong>30 cmH₂O</strong>.',
      criterios_uci: 'Necesidad de vasopresor, lactato que no aclara, hipoxemia progresiva o alteración del estado mental. La posición prono se contempla con PaO₂/FiO₂ menor de 150 y se ha usado en el embarazo con mejoría de la oxigenación.',
      criterios_tips: 'Dos metas cambian en la embarazada, para proteger la oxigenación fetal y la perfusión placentaria: mantener la <strong>PaO₂ por encima de 70 mmHg</strong> y la <strong>PaCO₂ por debajo de 60 a 70 mmHg</strong>.',
      criterios_trasplante: 'Terapia intensiva ante el primer vasopresor. La oxigenación por membrana extracorpórea es rescate viable en el embarazo: en las series, supervivencia materna del <strong>80 %</strong> y fetal del <strong>70 %</strong>, sin aumento significativo de hemorragia.',
      algoritmo: ['Reloj a cero al reconocer la sepsis', 'Lactato', 'Hemocultivos', 'Antibiótico de amplio espectro', '30 mL/kg si hipotensión o lactato de 4 o más', 'Noradrenalina para PAM de 65 mmHg', 'Decúbito lateral izquierdo y oxígeno', 'Repita el lactato'],
      figura: 'reloj-primera-hora'
    },
    {
      nombre: 'Cuándo deja de bastar la aspiración', color: '#a04b3a',
      definicion: 'Un grupo de pacientes no mejora con antibiótico y evacuación, y necesita cirugía mayor: laparotomía exploradora, resección de tejido necrótico o histerectomía.',
      fisiopatologia: 'Cuando la infección atraviesa el miometrio o lo necrosa, ya no hay nada que aspirar: el órgano entero es el foco. Es el caso típico de la infección clostridial, que produce gas y necrosis en la pared uterina.',
      epidemiologia: 'En GLOSS se practicaron <strong>55 histerectomías</strong>, el 1,9 % del total, y <strong>todas</strong> ocurrieron en el grupo de desenlace materno grave, donde fueron el 14,4 %. La laparotomía con lavado se hizo en el 23,6 % de ese mismo grupo.',
      factores_riesgo: ['Instrumentación con objetos o inyección de sustancias en la cavidad', 'Inyección de jabón o desinfectante, que produce necrosis uterina extensa', 'Infección clostridial', 'Perforación uterina durante el procedimiento', 'Demora prolongada de la evacuación inicial'],
      clinica: 'La paciente que no responde: fiebre que persiste, vasopresor que sube, acidosis que no cede pese a antibiótico adecuado y a una evacuación que se consideró completa. Abdomen con rebote, enfisema subcutáneo o secreción fétida con burbujas.',
      criterios_dx: 'Indicaciones de laparotomía: <strong>evidencia de perforación de órgano</strong> o de <strong>necrosis tisular</strong>. La <strong>presencia de gas en el miometrio</strong> en el estudio radiológico sugiere con fuerza infección clostridial y suele obligar a histerectomía para retirar el nido de tejido infectado.',
      laboratorio: 'Lactato que no aclara, acidosis persistente, leucocitosis extrema con reacción leucemoide, hemólisis y coagulopatía progresiva. La reacción leucemoide es el dato que acompaña al choque tóxico clostridial.',
      dx_diferencial: 'Antes de llevar al quirófano hay que descartar lo que también explica la falta de respuesta y no necesita cirugía: tromboflebitis pélvica séptica, absceso drenable por vía percutánea, germen resistente al esquema y foco extrauterino.',
      tx_medico: 'La decisión es de tiempo, no de técnica: intervenir pronto puede salvar la vida y demorar puede ser fatal. En la práctica significa fijar un plazo de reevaluación en horas, no en días, y operar si no mejora.',
      tx_farmacologico: 'Se mantiene el esquema de amplio espectro con cobertura anaerobia. Ante sospecha de clostridio o de estreptococo, la <strong>clindamicina</strong> es la que inhibe la producción de toxina y no se retira al escalar.',
      criterios_uci: 'Toda paciente que va a laparotomía por aborto séptico va después a terapia intensiva. Falla multiorgánica, necesidad de dos vasopresores o coagulopatía que impide operar son los puntos de mayor riesgo.',
      criterios_tips: 'La histerectomía en una mujer joven es una decisión difícil que, pospuesta, se vuelve una autopsia. Conviene que la conversación con la paciente y la familia ocurra <strong>antes</strong>, cuando aún se puede consentir con calma.',
      criterios_trasplante: 'Cirugía general además de ginecología cuando hay perforación intestinal o afección de partes blandas. Anestesiología en el sitio. Banco de sangre avisado.',
      algoritmo: ['¿No mejora en 48 horas con antibiótico y evacuación?', 'Busque perforación, necrosis y gas en miometrio', 'Gas en miometrio: piense en clostridio y prepare histerectomía', 'Aire libre o necrosis: laparotomía', 'Absceso accesible: drenaje percutáneo primero', 'Decida en horas, no en días']
    },
    {
      nombre: 'Estreptococo del grupo A y choque tóxico', color: '#8c3a3f',
      definicion: 'El <em>Streptococcus pyogenes</em> es el germen de la sepsis puerperal clásica y el que peor evoluciona. Es capaz de invadir epitelio intacto y de producir un choque tóxico por superantígenos.',
      fisiopatologia: 'Sus proteínas de superficie, el ácido lipoteicoico y las proteínas M, le permiten adherirse e invadir células epiteliales sanas. La cápsula de ácido hialurónico lo protege de la fagocitosis. Las <strong>exotoxinas pirogénicas</strong> actúan como superantígenos: activan linfocitos T sin necesidad de célula presentadora, lo que desata una tormenta de citocinas y falla multiorgánica.',
      epidemiologia: 'En el Reino Unido, el repunte de muertes maternas por sepsis de 2006 a 2008 se atribuyó a este germen, responsable del <strong>50 % de las muertes maternas directas</strong> de ese trienio. Cerca del <strong>50 %</strong> de las infecciones comprobadas progresa a choque séptico, y más rápido que con otros gérmenes. La puérpera tiene <strong>20 veces</strong> más probabilidad de infección por estreptococo del grupo A que la no embarazada.',
      factores_riesgo: ['Contacto estrecho con niños pequeños: las 13 mujeres que murieron en ese trienio trabajaban o habían trabajado con ellos', 'Faringitis estreptocócica en la familia', 'Los meses de diciembre a abril, pico estacional de la faringitis y de las muertes maternas', 'Lesión de piel o mucosa que sirva de puerta, aunque también invade epitelio intacto'],
      clinica: 'Deterioro muy rápido, <strong>dolor desproporcionado</strong> a los hallazgos, <strong>exantema macular eritematoso generalizado</strong>, vómito y diarrea, e hipotensión temprana. La fascitis necrosante y la miositis son presentaciones posibles.',
      criterios_dx: 'El diagnóstico se confirma aislando el germen en un sitio estéril, pero el tratamiento <strong>no espera el cultivo</strong>. La tríada que obliga a actuar es exantema con diarrea y vómito en una puérpera o posaborto con hipotensión.',
      laboratorio: 'Hemocultivos, cultivo del tracto genital y de los restos evacuados. Leucocitosis con desviación a la izquierda, creatinina elevada, creatina cinasa alta si hay miositis, y coagulopatía.',
      dx_diferencial: 'Choque tóxico estafilocócico, infección clostridial, dengue y otras arbovirosis con exantema, reacción farmacológica grave y, en la puérpera, el síndrome de HELLP.',
      tx_medico: 'Antibiótico inmediato, control quirúrgico del foco, y desbridamiento amplio si hay fascitis. La rapidez del deterioro es el motivo de que las guías internacionales insistan en la primera hora.',
      tx_farmacologico: 'Betalactámico más <strong>clindamicina</strong>, que inhibe la producción de exotoxinas y mejora el desenlace clínico. La <strong>inmunoglobulina intravenosa</strong>, para neutralizar las exotoxinas, está recomendada por el RCOG en el choque tóxico.',
      criterios_uci: 'Prácticamente todas. La progresión a choque es rápida y la necesidad de vasopresor aparece temprano.',
      criterios_tips: 'En prevención quirúrgica obstétrica, añadir <strong>azitromicina intravenosa a la cefazolina</strong> reduce de forma significativa la infección posoperatoria, la endometritis y la infección de herida frente a la cefazolina sola.',
      criterios_trasplante: 'Infectología, cirugía para desbridamiento, y aviso a salud pública donde haya vigilancia de enfermedad invasiva por estreptococo del grupo A, por el contacto familiar.',
      algoritmo: ['Posaborto con exantema, diarrea y vómito: piense en toxina', 'Hemocultivos y cultivo genital', 'Betalactámico + clindamicina ahora', 'Inmunoglobulina intravenosa si hay choque tóxico', 'Control del foco y desbridamiento si hay fascitis', 'Terapia intensiva']
    },
    {
      nombre: 'Infección clostridial', color: '#8c3a3f',
      definicion: 'Las especies de <em>Clostridium</em> y <em>Paeniclostridium sordellii</em> causan un choque tóxico de curso fulminante tras el parto, el aborto o la pérdida gestacional. Es raro y casi siempre mortal.',
      fisiopatologia: 'Son anaerobios formadores de esporas que prosperan en el tejido desvitalizado de la cavidad uterina. <em>P. sordellii</em> produce la <strong>toxina letal TcsL</strong>, emparentada con la toxina B de <em>Clostridioides difficile</em>. El resultado es un choque refractario con hemoconcentración, derrames y reacción leucemoide.',
      epidemiologia: 'De 16 casos ginecológicos de <em>C. sordellii</em> publicados en la literatura mundial, la mortalidad documentada fue del <strong>87,5 %</strong>: solo dos pacientes sobrevivieron. Las mujeres en edad reproductiva están en riesgo aumentado porque el germen causa infección intrauterina tras el parto, el óbito o el aborto.',
      factores_riesgo: ['Tejido desvitalizado retenido en la cavidad uterina', 'Instrumentación con material no estéril', 'Parto, óbito o aborto reciente', 'Inyección de sustancias en la cavidad'],
      clinica: 'El cuadro que delata: dolor abdominal intenso, <strong>ausencia o escasez de fiebre</strong>, hipotensión que no responde a volumen, edema generalizado, derrames y, en el laboratorio, hemoconcentración con una <strong>reacción leucemoide</strong> llamativa. La evolución se mide en horas.',
      criterios_dx: 'La <strong>presencia de gas en el miometrio</strong> en la radiografía o la tomografía es la pista radiológica que sugiere con fuerza infección clostridial y, en el contexto, basta para indicar cirugía sin esperar el cultivo.',
      laboratorio: 'Hemocultivos y cultivo anaerobio de los restos uterinos. Leucocitosis extrema (reacción leucemoide), hematocrito alto por hemoconcentración, acidosis láctica, y coagulopatía.',
      dx_diferencial: 'Choque tóxico estreptocócico y estafilocócico, sepsis por gramnegativos, embolia de líquido amniótico y hemorragia oculta. La ausencia de fiebre con reacción leucemoide es lo que orienta al clostridio.',
      tx_medico: '<strong>Cirugía agresiva y pronta</strong>: el único de los dos supervivientes documentados pasó por seis procedimientos y 25 días de hospital. La histerectomía retira el nido de tejido infectado y, cuando hay gas en el miometrio, suele ser necesaria.',
      tx_farmacologico: 'Cobertura anaerobia completa con <strong>clindamicina</strong>, que inhibe la producción de toxina, dentro de un esquema de amplio espectro. No existe antitoxina disponible para uso clínico: la investigación con anticuerpos y con inhibidores diseñados sigue siendo experimental y no cambia hoy la conducta.',
      criterios_uci: 'Todas. Choque refractario, falla multiorgánica y necesidad de soporte avanzado desde el ingreso.',
      criterios_tips: 'Un caso de la literatura ilustra la trampa: la <strong>ausencia de fiebre</strong> en una mujer con dolor abdominal 17 días después de una cesárea retrasó el diagnóstico. En el choque tóxico clostridial, la temperatura normal no tranquiliza: alarma.',
      criterios_trasplante: 'Cirugía, terapia intensiva e infectología desde el primer momento, y banco de sangre avisado.',
      algoritmo: ['Posaborto con dolor intenso, sin fiebre y con hipotensión refractaria', 'Biometría: ¿reacción leucemoide y hemoconcentración?', 'Imagen: ¿gas en el miometrio?', 'Clindamicina dentro del esquema de amplio espectro', 'Cirugía ahora; histerectomía si hay gas en la pared', 'Terapia intensiva']
    },
    {
      nombre: 'Escherichia coli y enterobacterias', color: '#8c3a3f',
      definicion: 'Es el germen más frecuente de la sepsis materna y el principal de las infecciones del tracto genital, aunque evoluciona mejor que el estreptococo del grupo A.',
      fisiopatologia: 'Asciende desde el periné y la vagina, o llega por vía urinaria. Sus endotoxinas y, en algunas cepas, toxinas específicas, dañan pulmón, riñón, corazón y coagulación a distancia del foco.',
      epidemiologia: 'En una revisión prospectiva de <strong>150 043 embarazos</strong>, <em>E. coli</em> fue el patógeno más frecuente, con el <strong>37 %</strong> de los casos de sepsis materna y predominio en el periodo anteparto. De esos casos, el <strong>55 %</strong> fueron infecciones urinarias y el <strong>45 %</strong> genitales, y el <strong>27 %</strong> terminó en muerte fetal, sobre todo por corioamnionitis tras rotura prematura de membranas.',
      factores_riesgo: ['Infección urinaria previa o recurrente', 'Rotura prematura de membranas pretérmino', 'Instrumentación urinaria o uterina', 'Hospitalización o antibióticos recientes, que seleccionan resistencia', 'Entorno con alta prevalencia de betalactamasas de espectro extendido o de carbapenemasas'],
      clinica: 'Puede ser indistinguible del resto: fiebre, dolor, flujo fétido. Lo que orienta es el antecedente urinario y la presencia de dolor en el ángulo costovertebral, que apunta a pielonefritis como foco real.',
      criterios_dx: 'Lo definen los cultivos, y por eso el urocultivo es obligatorio: si el foco es renal y se trata como uterino, se evacua un útero sano y no se resuelve nada.',
      laboratorio: 'Hemocultivos, urocultivo y cultivo genital con antibiograma. La resistencia manda en este germen: hay series de sepsis materna donde más del 90 % de las <em>Klebsiella pneumoniae</em> aisladas eran multirresistentes.',
      dx_diferencial: 'Pielonefritis frente a aborto séptico, y la coexistencia de ambos. Otras enterobacterias, enterococos, anaerobios y, en la paciente hospitalizada, gérmenes nosocomiales.',
      tx_medico: 'Cobertura de gramnegativos desde el inicio y estrechamiento guiado por antibiograma. La resistencia local es la que decide si el esquema inicial basta.',
      tx_farmacologico: 'La gentamicina del esquema triple cubre el gramnegativo habitual. Ante antecedente de resistencia, infección nosocomial o falta de respuesta, se escala a <strong>piperacilina-tazobactam</strong> o a un <strong>carbapenémico</strong>; en las cepas resistentes a carbapenémicos se han usado combinaciones con amikacina o tigeciclina, decisión que pertenece a infectología y al mapa microbiológico local.',
      criterios_uci: 'Choque, hipoxemia o coagulopatía. En el caso medicolegal citado por Ali y Lamont, el hemocultivo creció <em>E. coli</em> productora de betalactamasa de espectro extendido y la paciente murió pese al cambio tardío de esquema.',
      criterios_tips: 'El antibiótico que cubría ayer puede no cubrir hoy: conviene conocer el mapa de resistencia del propio hospital antes de necesitarlo, no mientras se decide una dosis.',
      criterios_trasplante: 'Infectología ante resistencia conocida o falta de respuesta, y nefrología si la lesión renal progresa.',
      algoritmo: ['Urocultivo siempre, no solo hemocultivo', 'Esquema triple con cobertura de gramnegativos', '¿Antecedente de resistencia o infección nosocomial? Escale', 'Antibiograma a las 48 a 72 horas', 'Estreche o escale según el resultado y la evolución']
    },
    {
      nombre: 'Tétanos posaborto', color: '#8c3a3f',
      definicion: 'Complicación rara y de mortalidad muy alta del aborto inseguro, por contaminación de la cavidad uterina con esporas de <em>Clostridium tetani</em>. Donde el aborto es clandestino, sigue existiendo.',
      fisiopatologia: 'Las esporas germinan en el tejido desvitalizado y producen tetanospasmina, que bloquea la liberación de neurotransmisores inhibidores en la médula y el tronco. El resultado es rigidez y espasmos generalizados con conciencia conservada.',
      epidemiologia: 'Los casos publicados son aislados y casi siempre mortales. El caso nigeriano de 2026 describe a una adolescente de 18 años que murió <strong>tres horas después del ingreso</strong>, un mes después de una interrupción quirúrgica en un puesto de venta de medicamentos.',
      factores_riesgo: ['Interrupción realizada fuera del sistema de salud', 'Esquema de vacunación antitetánica desconocido o incompleto', 'Instrumentación con material contaminado', 'Demora en acudir por el entorno legal'],
      clinica: '<strong>Trismo</strong>, rigidez muscular generalizada, <strong>opistótonos</strong>, espasmos desencadenados por estímulos, dificultad para hablar, y fiebre. La conciencia permanece clara, lo que vuelve el cuadro especialmente cruel.',
      criterios_dx: 'Es <strong>clínico</strong>: no hay prueba que lo confirme a tiempo. Basta el cuadro neuromuscular característico con el antecedente de instrumentación o herida y un estado vacunal no documentado.',
      laboratorio: 'No existe prueba diagnóstica útil. En el caso publicado había leucocitosis de 20 000 células/mm³ y anemia leve, hallazgos inespecíficos.',
      dx_diferencial: 'Reacción distónica por antieméticos, hipocalcemia, intoxicación por estricnina, meningitis, encefalitis, rabia y eclampsia, que en la puérpera es el diferencial obligado de toda convulsión.',
      tx_medico: 'Ambiente de estímulo mínimo, vía aérea asegurada, control de espasmos y soporte en terapia intensiva. El desbridamiento del foco uterino forma parte del tratamiento.',
      tx_farmacologico: '<strong>Inmunoglobulina antitetánica humana</strong>, <strong>toxoide tetánico</strong> (porque la enfermedad no deja inmunidad), antibiótico parenteral con cobertura anaerobia, e infusión de <strong>diazepam</strong> para los espasmos, además de analgesia.',
      criterios_uci: 'Todos. Espasmo laríngeo, insuficiencia respiratoria e inestabilidad autonómica exigen vía aérea protegida y vigilancia continua.',
      criterios_tips: 'La prevención es la medicina real aquí: acceso a anticoncepción, atención posaborto, servicios amigables para adolescentes y revisión del estado vacunal en toda mujer que llega tras una instrumentación fuera del sistema.',
      criterios_trasplante: 'Terapia intensiva, infectología, ginecología y, en adolescentes, trabajo social y pediatría.',
      algoritmo: ['Trismo y rigidez tras instrumentación uterina: es tétanos hasta demostrar lo contrario', 'Vía aérea y ambiente de estímulo mínimo', 'Inmunoglobulina antitetánica y toxoide', 'Antibiótico con cobertura anaerobia', 'Diazepam en infusión para los espasmos', 'Terapia intensiva y desbridamiento del foco']
    },
    {
      nombre: 'Falla multiorgánica del aborto séptico', color: '#6f4a7a',
      definicion: 'El conjunto de disfunciones que acompañan al aborto séptico grave. Importa conocer sus frecuencias porque dicen qué hay que buscar activamente desde el primer día.',
      fisiopatologia: 'Endotoxinas y toxinas bacterianas dañan a distancia los sistemas pulmonar, renal, cardiaco y de la coagulación. La bacteriemia del 60 % explica por qué la siembra es tan amplia.',
      epidemiologia: 'En una serie de <strong>63 pacientes</strong> ingresadas a terapia intensiva por aborto séptico: <strong>73 %</strong> lesión renal aguda, <strong>48 %</strong> falla multiorgánica, <strong>32 %</strong> choque séptico, <strong>31 %</strong> coagulación intravascular diseminada y <strong>13 %</strong> lesión pulmonar aguda o síndrome de dificultad respiratoria aguda. El <strong>92 %</strong> de las que murieron había desarrollado choque séptico.',
      factores_riesgo: ['Retraso del antibiótico y del control del foco', 'Infección por gérmenes productores de toxina', 'Anemia y hemorragia concomitantes', 'Reanimación insuficiente o tardía'],
      clinica: 'Oliguria, taquipnea con hipoxemia, sangrado por sitios de punción, ictericia, confusión. El sangrado por el catéter urinario fue el primer signo de coagulopatía en uno de los casos publicados.',
      criterios_dx: 'Se usan los mismos criterios que en el adulto, que viven en `sepsis`: <strong>definición de Berlín</strong> para el síndrome de dificultad respiratoria aguda, <strong>KDIGO</strong> para la lesión renal aguda y la puntuación de la ISTH para la coagulación intravascular diseminada. Lo que cambia es el umbral de normalidad de la embarazada.',
      laboratorio: 'Seguimiento seriado: creatinina y diuresis, plaquetas, tiempos, fibrinógeno y dímero D, bilirrubina, y gasometría con la relación PaO₂/FiO₂.',
      dx_diferencial: 'La coagulopatía del embarazo tiene varios orígenes además de la sepsis: síndrome de HELLP, hígado graso agudo, desprendimiento de placenta, embolia de líquido amniótico y la coagulopatía por hemorragia masiva.',
      tx_medico: 'Soporte orgánico mientras el antibiótico y el control del foco actúan: ventilación protectora, terapia de reemplazo renal, hemoderivados guiados por el sangrado y el laboratorio.',
      tx_farmacologico: 'El tratamiento de la coagulación intravascular diseminada es el de su causa, más hemoderivados cuando hay sangrado: plasma fresco congelado, crioprecipitado y plaquetas. El síndrome de dificultad respiratoria aguda en la gestante tiene una mortalidad del <strong>23 % anteparto</strong> y del <strong>50 % posparto</strong>, y se ventila con volumen corriente de 6 mL/kg y presión meseta de hasta 30 cmH₂O.',
      criterios_uci: 'Cualquiera de estas disfunciones. La combinación de choque con coagulopatía es la que peor pronóstico tiene y la que limita la cirugía.',
      criterios_tips: 'La paciente obstétrica parte de una reserva mejor y por eso aguanta más antes de claudicar, pero cuando claudica lo hace de golpe. Por eso las frecuencias de esta serie se buscan desde el ingreso y no cuando aparecen los síntomas.',
      criterios_trasplante: 'Terapia intensiva, nefrología, hematología. La oxigenación por membrana extracorpórea se considera en la hipoxemia refractaria.',
      algoritmo: ['Busque las cinco disfunciones desde el ingreso', 'Diuresis horaria y creatinina: la renal es la más frecuente', 'Plaquetas y tiempos: la coagulopatía precede al sangrado', 'PaO₂/FiO₂ y radiografía de tórax', 'Soporte orgánico mientras el foco se controla']
    },
    {
      nombre: 'Tromboflebitis pélvica séptica', color: '#6f4a7a',
      definicion: 'Trombosis infectada de las venas pélvicas, en dos formas: la <strong>tromboflebitis de la vena ovárica</strong> y la <strong>tromboflebitis pélvica séptica profunda</strong>. Es la causa de la fiebre que no cede pese a un tratamiento correcto.',
      fisiopatologia: 'La infección del endometrio se extiende al endotelio venoso en un territorio ya hipercoagulable por el embarazo y con estasis posparto o posaborto. El trombo infectado mantiene la bacteriemia y puede embolizar al pulmón.',
      epidemiologia: 'Rara: alrededor del <strong>0,01 al 0,02 %</strong> de los partos vaginales y el <strong>0,1 %</strong> de las cesáreas. Las series hospitalarias son de dos o tres casos en varios años.',
      factores_riesgo: ['Endometritis posparto o posaborto', 'Cesárea', 'Hemorragia posparto grave e histerectomía', 'Hematoma de la herida quirúrgica', 'Trombofilia conocida'],
      clinica: 'El patrón es inconfundible cuando se conoce: <strong>fiebre que persiste tras 72 horas de antibiótico adecuado</strong> para endometritis, con la paciente por lo demás no tan mal. Puede haber dolor en el flanco o una masa palpable en el trayecto de la vena ovárica, y disnea si ya embolizó.',
      criterios_dx: 'Es un diagnóstico de exclusión apoyado en la imagen: la <strong>tomografía con contraste</strong> o la resonancia muestran el trombo en la vena ovárica, pero en la forma profunda la imagen suele ser <strong>negativa</strong> y el diagnóstico queda clínico. La <strong>respuesta a la anticoagulación</strong>, con desaparición de la fiebre, respalda el diagnóstico de forma retrospectiva.',
      laboratorio: 'Leucocitosis que no cede, hemocultivos a menudo negativos bajo antibiótico. No hay marcador específico.',
      dx_diferencial: 'Absceso pélvico, restos retenidos, infección de herida, tromboembolia pulmonar no infecciosa, fiebre medicamentosa y los focos extrapélvicos.',
      tx_medico: 'Continuar el antibiótico de amplio espectro y añadir anticoagulación. La duración de la anticoagulación se individualiza según la extensión del trombo y los factores de riesgo de la paciente.',
      tx_farmacologico: '<strong>Anticoagulación a dosis terapéutica</strong>, habitualmente con heparina de bajo peso molecular, junto con el antibiótico de amplio espectro. En los casos publicados se usaron carbapenémicos cuando el cuadro era grave y se continuó con anticoagulación oral.',
      criterios_uci: 'Embolia pulmonar séptica con compromiso respiratorio, o choque. La embolia séptica puede ser la forma de presentación.',
      criterios_tips: 'La regla práctica: si la fiebre no cede a las <strong>72 horas</strong> de un tratamiento correcto para endometritis, hay que buscar restos, buscar absceso y <strong>pensar en esto</strong>, en ese orden.',
      criterios_trasplante: 'Hematología para la anticoagulación, radiología intervencionista si hay que drenar, y neumología o terapia intensiva ante embolia.',
      algoritmo: ['¿Fiebre pese a 72 horas de antibiótico correcto?', 'Descarte restos y absceso', 'Tomografía con contraste de abdomen y pelvis', '¿Trombo en vena ovárica? Anticoagule', '¿Imagen negativa y nada más explica la fiebre? Anticoagule igual y observe la respuesta']
    },
    {
      nombre: 'Prevención del aborto séptico', color: '#2f6b5a',
      definicion: 'Casi todo el riesgo de este tema es prevenible, y la prevención no empieza en el hospital: empieza en el acceso a un aborto seguro y a una atención posaborto oportuna.',
      fisiopatologia: 'La cadena causal es corta: embarazo no deseado sin acceso a un procedimiento seguro, procedimiento inseguro, retención de restos, infección ascendente, bacteriemia, choque. Cortarla en cualquier eslabón evita el siguiente.',
      epidemiologia: 'Los datos históricos son contundentes. En Rumanía, 23 años de prohibición llevaron la mortalidad materna a <strong>159 por 100 000 nacidos vivos</strong>, la más alta de Europa, con el <strong>87 %</strong> de esas muertes atribuidas al aborto inseguro y al menos <strong>10 000 mujeres</strong> muertas. Al legalizarse de nuevo en 1990, la mortalidad materna cayó a la mitad en un año. Y donde el procedimiento es seguro, la comparación es esta: en Estados Unidos, entre 1998 y 2005, la mortalidad asociada al embarazo que terminó en nacido vivo fue de <strong>8,8 por 100 000</strong> frente a <strong>0,6 por 100 000</strong> abortos inducidos, unas <strong>14 veces</strong> menos.',
      factores_riesgo: ['Falta de acceso a anticoncepción', 'Restricción legal del aborto, que lo vuelve clandestino sin reducir su frecuencia', 'Ausencia de servicios de atención posaborto', 'Demora en evacuar un embarazo previable con membranas rotas', 'Falta de profilaxis antibiótica en procedimientos uterinos'],
      clinica: 'En la consulta, la prevención se concreta en preguntas: ¿necesita anticoncepción?, ¿sabe a dónde acudir si sangra o tiene fiebre?, ¿está completo su esquema de vacunación antitetánica?',
      criterios_dx: 'No aplica.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Tres medidas con efecto medible: <strong>acceso a anticoncepción</strong>, <strong>evacuación oportuna</strong> del embarazo previable con membranas rotas, y <strong>atención posaborto</strong> disponible sin barreras. A ellas se suma la profilaxis antibiótica antes de la instrumentación uterina.',
      tx_farmacologico: 'Profilaxis antibiótica antes del procedimiento uterino. Un método anticonceptivo puede iniciarse <strong>inmediatamente después</strong> de un aborto: el US MEC 2024 clasifica en <strong>categoría 1</strong> el dispositivo de cobre y el de levonorgestrel tras un aborto del primer trimestre, y la fertilidad regresa en unas dos semanas. La anti-D se administra según el estado Rh.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Hacer ilegal el aborto no reduce su frecuencia: lo vuelve inseguro. Esa es la primera de las cinco conclusiones de la revisión que sostiene este tema, y la que explica por qué el internista verá más de estos casos en contextos restrictivos.',
      criterios_trasplante: 'Planificación familiar antes del alta, trabajo social en adolescentes y en situaciones de violencia, y salud mental cuando hace falta.',
      prevencion: 'Antes de que la paciente salga del hospital: método anticonceptivo elegido e iniciado, anti-D si corresponde, esquema antitetánico al día, señales de alarma explicadas por escrito y una cita de control con fecha.',
      algoritmo: ['Ofrezca anticoncepción antes del alta, no en la próxima cita', 'Inicie el método el mismo día: el dispositivo es categoría 1', 'Anti-D según el Rh', 'Revise el esquema antitetánico', 'Explique las señales de alarma y dé cita con fecha']
    },
    {
      nombre: 'Después del alta', color: '#2f6b5a',
      definicion: 'El aborto séptico deja secuelas que no se ven en el expediente del ingreso: infertilidad, adherencias, dolor pélvico crónico y la pérdida del útero cuando hubo histerectomía.',
      fisiopatologia: 'La infección y la instrumentación dañan el endometrio y las trompas. Las adherencias intrauterinas y la obstrucción tubárica son el mecanismo de la infertilidad posterior.',
      epidemiologia: 'En la Rumanía de Ceausescu se estimó que el <strong>20 % de las mujeres</strong> quedó estéril por complicaciones infecciosas y de otro tipo de esas prácticas inseguras. La estancia hospitalaria mediana de las mujeres con desenlace materno grave en GLOSS fue de <strong>9 días</strong>, frente a 5 en las infecciones leves.',
      factores_riesgo: ['Legrado cortante repetido', 'Infección grave o prolongada', 'Retraso del tratamiento', 'Histerectomía', 'Episodios previos de enfermedad pélvica inflamatoria'],
      clinica: 'En el control se pregunta por el patrón menstrual (la amenorrea o la hipomenorrea sugieren adherencias), el dolor pélvico, la dispareunia y el deseo reproductivo. Y se pregunta por el ánimo: la pérdida gestacional con una complicación casi mortal deja huella.',
      criterios_dx: 'La gonadotropina coriónica que no desciende como debe orienta a restos o a enfermedad trofoblástica. El síndrome de Asherman se sospecha ante amenorrea o hipomenorrea tras la instrumentación y se confirma por <strong>histeroscopia</strong>.',
      laboratorio: 'Gonadotropina coriónica seriada hasta negativizar cuando hubo duda sobre la evacuación, y biometría para comprobar la recuperación de la anemia.',
      dx_diferencial: 'Amenorrea por lactancia o por anticonceptivo, disfunción hipotálamo-hipofisaria, embarazo nuevo, y la amenorrea de la insuficiencia ovárica.',
      tx_medico: 'Cita de control con fecha, no "si algo pasa". Revisión del método anticonceptivo, de la anemia y del estado emocional. Derivación a reproducción si hay deseo gestacional y sospecha de daño.',
      tx_farmacologico: 'Hierro para la anemia, método anticonceptivo elegido con la paciente, y tratamiento de la salud mental cuando lo necesite. No hay antibiótico profiláctico de mantenimiento tras el alta.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'La conversación que más agradecen las pacientes es la que nadie tiene: qué pasó, por qué pasó, qué significa para un embarazo futuro y qué no fue culpa suya.',
      criterios_trasplante: 'Ginecología para histeroscopia ante sospecha de adherencias, medicina reproductiva ante infertilidad, y salud mental cuando el duelo o el trauma dominan.',
      algoritmo: ['Cita de control con fecha antes del alta', 'Pregunte por el patrón menstrual: amenorrea sugiere adherencias', 'Gonadotropina coriónica hasta negativizar si hubo duda', 'Corrija la anemia', 'Revise el método anticonceptivo', 'Pregunte por el ánimo y derive si hace falta']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Mientras la paciente está ingresada, el seguimiento se organiza en torno a una sola pregunta que se repite cada pocas horas: ¿está mejorando como debería? Si la respuesta es no, el problema suele ser el foco, no el antibiótico.',
    parametros: [
      'Los cinco signos vitales completos, con la frecuencia respiratoria incluida, en cada turno',
      'Diuresis horaria, con meta de 0,5 mL/kg/h o más',
      'Lactato seriado hasta que aclare',
      'Dosis de vasopresor y su tendencia, que es la medida real de la respuesta',
      'Curva térmica: la fiebre que persiste a las 72 horas obliga a replantear el foco',
      'Plaquetas, tiempos y fibrinógeno diarios mientras haya riesgo de coagulopatía',
      'Creatinina y electrolitos diarios',
      'Resultado de los cultivos y ajuste del esquema a las 48 a 72 horas',
      'Sangrado vaginal: cantidad, olor y presencia de restos',
      'Estado Rh y administración de anti-D si corresponde',
      'Esquema de vacunación antitetánica',
      'Método anticonceptivo elegido antes del alta'
    ],
    criterios_uci_general: 'Ingresa a terapia intensiva toda paciente con necesidad de vasopresor, lactato que no aclara, hipoxemia progresiva, oliguria que no responde, coagulopatía con sangrado o alteración del estado mental. También la que va a laparotomía por aborto séptico. El umbral es deliberadamente bajo: la necesidad de vasopresor se asoció con una razón de momios de 26,4 de morir, y el 92 % de las que mueren ya tenía choque séptico.',
    criterios_tips_general: 'Antes de dar de alta: la paciente lleva al menos 24 a 48 horas afebril y asintomática, el útero está vacío, la anemia está corregida o en tratamiento, tiene método anticonceptivo iniciado, conoce las señales de alarma y tiene cita con fecha. Los antibióticos se suspenden al cumplir esas condiciones, sin arrastrar una tanda oral de diez días que la evidencia no respalda.',
    criterios_trasplante_general: 'Ginecología y obstetricia desde el primer minuto, porque el tratamiento definitivo es suyo. Terapia intensiva ante cualquier disfunción orgánica. Infectología temprano, que la SMFM señala como el cambio que acelera el tratamiento correcto. Cirugía general ante perforación o afección de partes blandas. Hematología ante coagulopatía o anticoagulación. Trabajo social y salud mental, sobre todo en adolescentes y en contextos de violencia.',
    prevencion: '<strong>La prevención de este cuadro es casi toda previa al hospital.</strong> Acceso a anticoncepción, acceso a un procedimiento seguro, atención posaborto sin barreras y evacuación oportuna del embarazo previable con membranas rotas. Dentro del hospital quedan tres medidas: profilaxis antibiótica antes de la instrumentación uterina, un protocolo escrito con disparadores explícitos que obligue a escalar, y la auditoría de los tiempos (del diagnóstico al antibiótico, del deterioro al control del foco), que es lo único que demuestra si el protocolo se cumple. Y antes del alta, la prevención del siguiente episodio: método anticonceptivo iniciado el mismo día, anti-D si corresponde, esquema antitetánico al día y una cita con fecha.'
  }
};

export const compCites = {
  'Aborto séptico': { definicion: [1], fisiopatologia: [1], epidemiologia: [1, 4], factores_riesgo: [1, 4], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1] },
  'Sepsis materna: la definición que cambió': { definicion: [3], fisiopatologia: [3, 6], epidemiologia: [2, 3], factores_riesgo: [2], clinica: [3], criterios_dx: [3, 6], laboratorio: [3], dx_diferencial: [4], tx_medico: [2], tx_farmacologico: [2], criterios_uci: [4], criterios_tips: [3], criterios_trasplante: [4], algoritmo: [3, 6] },
  'Por qué el embarazo esconde la sepsis': { definicion: [2], fisiopatologia: [2, 3], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2, 3], laboratorio: [3], dx_diferencial: [2], tx_medico: [2], criterios_uci: [2], criterios_tips: [1], criterios_trasplante: [2], algoritmo: [2] },
  'El reconocimiento tardío': { definicion: [1], fisiopatologia: [2], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [4], laboratorio: [1], tx_medico: [2], tx_farmacologico: [1, 2], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1, 2] },
  'Antibióticos empíricos': { definicion: [1], fisiopatologia: [1, 2], epidemiologia: [1], factores_riesgo: [1], clinica: [2], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 2], criterios_uci: [1], criterios_tips: [2], criterios_trasplante: [2], algoritmo: [1, 2] },
  'Control del foco: la evacuación uterina': { definicion: [1], fisiopatologia: [1], epidemiologia: [1, 4], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [7], criterios_uci: [2], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1] },
  'La reanimación de la primera hora': { definicion: [2, 5], fisiopatologia: [5], epidemiologia: [2, 4], factores_riesgo: [5], clinica: [2], criterios_dx: [6], laboratorio: [2, 5], dx_diferencial: [2], tx_medico: [2, 5], tx_farmacologico: [2, 5], criterios_uci: [2], criterios_tips: [2], criterios_trasplante: [2], algoritmo: [2, 5] },
  'Cuándo deja de bastar la aspiración': { definicion: [1], fisiopatologia: [1], epidemiologia: [4], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [10], dx_diferencial: [9], tx_medico: [1], tx_farmacologico: [1, 2], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1] },
  'Estreptococo del grupo A y choque tóxico': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [1], dx_diferencial: [1], tx_medico: [2], tx_farmacologico: [2], criterios_uci: [2], criterios_tips: [2], criterios_trasplante: [2], algoritmo: [1, 2] },
  'Infección clostridial': { definicion: [10], fisiopatologia: [10], epidemiologia: [10], factores_riesgo: [1], clinica: [10], criterios_dx: [1], laboratorio: [10], dx_diferencial: [10], tx_medico: [10], tx_farmacologico: [1, 2], criterios_uci: [10], criterios_tips: [10], criterios_trasplante: [1], algoritmo: [1, 10] },
  'Escherichia coli y enterobacterias': { definicion: [2], fisiopatologia: [1], epidemiologia: [2], factores_riesgo: [2], clinica: [1], criterios_dx: [1], laboratorio: [8], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1, 8], criterios_uci: [2], criterios_tips: [8], criterios_trasplante: [2], algoritmo: [1] },
  'Tétanos posaborto': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [3], criterios_dx: [3], laboratorio: [3], dx_diferencial: [3], tx_medico: [1], tx_farmacologico: [3], criterios_uci: [1], criterios_tips: [4], criterios_trasplante: [1], algoritmo: [1, 3] },
  'Falla multiorgánica del aborto séptico': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [2], criterios_dx: [6], laboratorio: [1], dx_diferencial: [2], tx_medico: [2, 5], tx_farmacologico: [2], criterios_uci: [1], criterios_tips: [2], criterios_trasplante: [2], algoritmo: [1] },
  'Tromboflebitis pélvica séptica': { definicion: [9], fisiopatologia: [9], epidemiologia: [9], factores_riesgo: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], dx_diferencial: [9], tx_medico: [9], tx_farmacologico: [9], criterios_uci: [9], criterios_tips: [9], criterios_trasplante: [9], algoritmo: [9] },
  'Prevención del aborto séptico': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 4], clinica: [11], tx_medico: [1, 4], tx_farmacologico: [11], criterios_tips: [1], criterios_trasplante: [1], prevencion: [1, 11], algoritmo: [11] },
  'Después del alta': { definicion: [1], fisiopatologia: [1], epidemiologia: [1, 4], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [11], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1] }
};

export const estigmasTitulo = 'Señales que cambian la conducta';
export const estigmas = [
  { s: 'Flujo vaginal de mal olor tras un aborto', p: 'Foco uterino', desc: 'Infección uterina hasta demostrar lo contrario. Suele aparecer antes que la fiebre y basta para indicar el estudio del foco.' },
  { s: 'Gas en el miometrio en la radiografía o la tomografía', p: 'Quirófano', desc: 'Sugiere con fuerza infección clostridial. Casi siempre obliga a histerectomía, y la decisión no espera al cultivo.' },
  { s: 'Exantema con diarrea y vómito en una puérpera o posaborto', p: 'Toxina', desc: 'Choque tóxico, estreptocócico o estafilocócico. Clindamicina dentro del esquema e inmunoglobulina intravenosa si hay choque.' },
  { s: 'Reacción leucemoide con hematocrito alto y sin fiebre', p: 'Clostridio', desc: 'Es el retrato del choque tóxico clostridial. La ausencia de fiebre aquí no tranquiliza: alarma.' },
  { s: 'Fiebre que persiste a las 72 horas de antibiótico correcto', p: 'Foco no controlado', desc: 'Restos, absceso o tromboflebitis pélvica séptica. Antes de cambiar el antibiótico, vuelva a buscar el foco.' },
  { s: 'Paciente afebril con qSOFA de 2', p: 'Es sepsis', desc: 'La mayoría de las mujeres que mueren de sepsis materna estaba afebril cuando se pasó por alto.' },
  { s: 'Leucocitosis en una gestante sin fiebre', p: 'No es normal', desc: 'El embarazo eleva la cuenta basal, así que 16 900 ya es anormal. Fue el dato ignorado en el caso que llevó a cambiar la ley irlandesa.' },
  { s: 'Sangrado por el sitio de punción o por la sonda', p: 'Coagulopatía', desc: 'Coagulación intravascular diseminada, presente en cerca del 31 % de los abortos sépticos que llegan a terapia intensiva.' },
  { s: 'Aire libre subdiafragmático', p: 'Laparotomía', desc: 'Perforación de víscera. La indicación es cirugía abierta, no aspiración.' },
  { s: 'Dolor desproporcionado a los hallazgos', p: 'Horas, no días', desc: 'Infección por toxinas: estreptococo del grupo A o clostridio. El deterioro se mide en horas.' }
];

export const escalaRefs = {
  'qSOFA obstétrico': [2, 6],
  'MEOWS': [2],
  'Paquete de la primera hora': [2, 5],
  'Antibiótico empírico': [1, 2],
  'Urgencia del control del foco': [1]
};
export const escalaCalc = {
  'qSOFA obstétrico': 'qsofa-obstetrico',
  'MEOWS': 'meows',
  'Paquete de la primera hora': 'paquete-hora',
  'Antibiótico empírico': 'antibiotico-septico',
  'Urgencia del control del foco': 'control-foco'
};

export const compGroups = [
  { label: 'Qué es y por qué mata', items: ['Aborto séptico', 'Sepsis materna: la definición que cambió', 'Por qué el embarazo esconde la sepsis', 'El reconocimiento tardío'] },
  { label: 'Las tres acciones que salvan', items: ['Antibióticos empíricos', 'Control del foco: la evacuación uterina', 'La reanimación de la primera hora', 'Cuándo deja de bastar la aspiración'] },
  { label: 'Los gérmenes que matan rápido', items: ['Estreptococo del grupo A y choque tóxico', 'Infección clostridial', 'Escherichia coli y enterobacterias', 'Tétanos posaborto'] },
  { label: 'Cuando ya hay daño', items: ['Falla multiorgánica del aborto séptico', 'Tromboflebitis pélvica séptica'] },
  { label: 'Antes y después', items: ['Prevención del aborto séptico', 'Después del alta'] }
];

export const complicacionesIntro = 'Dieciséis fichas en cinco bloques: qué es el cuadro y por qué una mujer joven y sana muere de él, las tres acciones que de verdad cambian el desenlace, los cuatro gérmenes que lo convierten en una urgencia de minutos, el daño orgánico que hay que buscar desde el ingreso, y lo que se hace antes y después de que todo esto ocurra.';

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
  criterios_trasplante: 'A quién llamar',
  algoritmo: 'Paso a paso',
  monitorizacionTitulo: 'Mientras está ingresada',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El estudio de esta paciente se hace todo a la vez y nada de él retrasa el antibiótico. Dos pruebas mandan: el lactato, que decide dónde se atiende, y el ultrasonido, que decide qué hay que sacar. El urocultivo es el que evita el error diagnóstico clásico, porque la pielonefritis aguda se presenta igual y es la infección grave más frecuente del embarazo.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Qué se estudia' },
  { id: 'clasificacion', label: 'Clasificación' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Mientras está ingresada' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Fiebre o deterioro tras un aborto', color: '#8c3a3f', target: 'definicion' },
  branches: [
    {
      title: '¿Hay disfunción orgánica?', sub: 'Lactato, presión, estado mental, diuresis', color: '#8c3a3f', target: 'diagnostico',
      leaves: [
        { title: 'No', sub: 'Infección uterina: antibiótico intravenoso y evacuación programada, con vigilancia estrecha', color: '#2f6b5a' },
        { title: 'Sí', sub: 'Es sepsis materna: paquete de la primera hora y terapia intensiva', color: '#8c2e3a' },
        { title: 'Vasopresor con lactato de 2 o más', sub: 'Choque séptico: razón de momios de 26,4 de morir', color: '#8c2e3a' }
      ]
    },
    {
      title: '¿Hay restos en el útero?', sub: 'Ultrasonido y exploración con espejo', color: '#a04b3a', target: 'complicaciones',
      leaves: [
        { title: 'Sí', sub: 'Evacuación bajo cobertura antibiótica: aspiración por succión o manual, nunca legrado cortante si hay alternativa', color: '#a04b3a' },
        { title: 'No, y empeora', sub: 'Busque el foco fuera: absceso, perforación, pielonefritis, tromboflebitis pélvica', color: '#4a6fa5' },
        { title: 'Gas en el miometrio', sub: 'Clostridio: histerectomía, y clindamicina en el esquema', color: '#8c2e3a' }
      ]
    },
    {
      title: '¿Hay datos de toxina?', sub: 'Exantema, diarrea, vómito, dolor desproporcionado', color: '#6f4a7a', target: 'complicaciones',
      leaves: [
        { title: 'Exantema con diarrea y vómito', sub: 'Estreptococo del grupo A: clindamicina e inmunoglobulina intravenosa', color: '#8c2e3a' },
        { title: 'Sin fiebre, reacción leucemoide', sub: 'Clostridio: cirugía ahora', color: '#8c2e3a' },
        { title: 'Trismo y rigidez', sub: 'Tétanos: inmunoglobulina, toxoide y terapia intensiva', color: '#8c2e3a' }
      ]
    },
    {
      title: '¿Mejora a las 72 horas?', sub: 'Curva térmica, lactato, vasopresor', color: '#4a6fa5', target: 'seguimiento',
      leaves: [
        { title: 'Sí', sub: 'Suspenda antibióticos al quedar afebril y asintomática; no hace falta tanda oral de 10 días', color: '#2f6b5a' },
        { title: 'No', sub: 'El problema casi nunca es el antibiótico: es el foco. Busque restos, absceso y tromboflebitis', color: '#8c2e3a' },
        { title: 'Antes del alta', sub: 'Anticoncepción iniciada, anti-D, toxoide, señales de alarma y cita con fecha', color: '#2f6b5a' }
      ]
    }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [1, 2], no_invasivos: [1, 2, 4], imagen: [1] };
export const clasificacionCite = [1, 6];
export const seguimientoCite = [1, 2, 5];
export const figurasDefinicion = ['utero-foco'];
export const figurasClasificacion = ['escalera-deterioro'];

export const figuras = {
  'utero-foco': {
    titulo: 'Por qué el útero grávido infectado siembra tan rápido',
    fuente: 'Elaborada con los datos de Wall y Yemane 2022.',
    html: `<svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparación del flujo uterino fuera y dentro del embarazo, y la bacteriemia resultante" style="width:100%;height:auto;">
  <text x="230" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">El mismo órgano, dos irrigaciones distintas</text>

  <g>
    <text x="100" y="46" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">Útero no grávido</text>
    <rect x="40" y="56" width="120" height="26" rx="4" fill="none" stroke="var(--line)" stroke-width="1.5"/>
    <rect x="40" y="56" width="2.4" height="26" fill="#4a6fa5"/>
    <text x="100" y="98" text-anchor="middle" font-size="11" fill="var(--ink)">2 % del gasto cardiaco</text>
  </g>

  <g>
    <text x="330" y="46" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">Útero a término</text>
    <rect x="270" y="56" width="120" height="26" rx="4" fill="none" stroke="var(--line)" stroke-width="1.5"/>
    <rect x="270" y="56" width="24" height="26" fill="#8c3a3f"/>
    <text x="330" y="98" text-anchor="middle" font-size="11" fill="var(--ink)">casi 20 % del gasto cardiaco</text>
  </g>

  <line x1="30" y1="118" x2="430" y2="118" stroke="var(--line)" stroke-width="1"/>

  <text x="230" y="140" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">Lo que hay dentro cuando se infecta</text>
  <g font-size="10" fill="var(--ink)">
    <rect x="34" y="152" width="124" height="38" rx="5" fill="none" stroke="var(--line)" stroke-width="1.2"/>
    <text x="96" y="168" text-anchor="middle">Tejido desvitalizado</text>
    <text x="96" y="182" text-anchor="middle" font-size="9">los anaerobios prosperan</text>

    <rect x="168" y="152" width="124" height="38" rx="5" fill="none" stroke="var(--line)" stroke-width="1.2"/>
    <text x="230" y="168" text-anchor="middle">Líquido amniótico</text>
    <text x="230" y="182" text-anchor="middle" font-size="9">medio de cultivo</text>

    <rect x="302" y="152" width="124" height="38" rx="5" fill="none" stroke="var(--line)" stroke-width="1.2"/>
    <text x="364" y="168" text-anchor="middle">Lechos vasculares</text>
    <text x="364" y="182" text-anchor="middle" font-size="9">15 m² de intercambio</text>
  </g>

  <path d="M230 194 L230 208" stroke="var(--ink)" stroke-width="1.4" marker-end="url(#fl-utero)"/>
  <defs><marker id="fl-utero" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="var(--ink)"/></marker></defs>

  <rect x="120" y="210" width="220" height="30" rx="5" fill="none" stroke="#8c3a3f" stroke-width="2"/>
  <text x="230" y="229" text-anchor="middle" font-size="12" font-weight="700" fill="#8c3a3f">Bacteriemia hasta en el 60 %</text>
</svg>`
  },
  'escalera-deterioro': {
    titulo: 'De corioamnionitis a choque, y lo que se mide en cada escalón',
    fuente: 'Construida con las definiciones de Sepsis-3 y los datos de Wall 2022 y Ali y Lamont 2019.',
    html: `<svg viewBox="0 0 470 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Escalones del deterioro desde la infección uterina hasta el choque séptico" style="width:100%;height:auto;">
  <text x="235" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">El deterioro se mide en horas, no en días</text>

  <g>
    <rect x="22" y="196" width="100" height="44" rx="5" fill="none" stroke="#2f6b5a" stroke-width="1.8"/>
    <text x="72" y="214" text-anchor="middle" font-size="10.5" font-weight="600" fill="#2f6b5a">Infección uterina</text>
    <text x="72" y="228" text-anchor="middle" font-size="9" fill="var(--ink)">sin disfunción</text>
  </g>
  <g>
    <rect x="134" y="152" width="100" height="44" rx="5" fill="none" stroke="#a04b3a" stroke-width="1.8"/>
    <text x="184" y="170" text-anchor="middle" font-size="10.5" font-weight="600" fill="#a04b3a">Sepsis materna</text>
    <text x="184" y="184" text-anchor="middle" font-size="9" fill="var(--ink)">SOFA sube 2 o más</text>
  </g>
  <g>
    <rect x="246" y="108" width="100" height="44" rx="5" fill="none" stroke="#8c3a3f" stroke-width="1.8"/>
    <text x="296" y="126" text-anchor="middle" font-size="10.5" font-weight="600" fill="#8c3a3f">Choque séptico</text>
    <text x="296" y="140" text-anchor="middle" font-size="9" fill="var(--ink)">vasopresor + lactato 2</text>
  </g>
  <g>
    <rect x="358" y="64" width="100" height="44" rx="5" fill="none" stroke="#8c2e3a" stroke-width="2.2"/>
    <text x="408" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8c2e3a">Falla multiorgánica</text>
    <text x="408" y="96" text-anchor="middle" font-size="9" fill="var(--ink)">48 % en la serie de UCI</text>
  </g>

  <path d="M122 206 L134 186" stroke="var(--line)" stroke-width="1.6" marker-end="url(#fl-esc)"/>
  <path d="M234 162 L246 142" stroke="var(--line)" stroke-width="1.6" marker-end="url(#fl-esc)"/>
  <path d="M346 118 L358 98" stroke="var(--line)" stroke-width="1.6" marker-end="url(#fl-esc)"/>
  <defs><marker id="fl-esc" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="var(--line)"/></marker></defs>

  <g font-size="9.5" fill="var(--ink)">
    <text x="22" y="256">Lo que frena la escalera en cada escalón:</text>
    <text x="196" y="256" fill="#a04b3a" font-weight="600">antibiótico y evacuación del foco</text>
  </g>

  <g font-size="9" fill="var(--ink)" opacity="0.85">
    <text x="22" y="46">92 % de las que mueren</text>
    <text x="22" y="58">ya tenían choque séptico</text>
    <text x="22" y="76">La necesidad de vasopresor:</text>
    <text x="22" y="88" font-weight="700" fill="#8c2e3a">razón de momios de 26,4 de morir</text>
  </g>
</svg>`
  },
  'reloj-primera-hora': {
    titulo: 'Los cinco pasos de la primera hora',
    fuente: 'Paquete de la campaña de supervivencia a la sepsis, con el añadido del esquema británico.',
    html: `<svg viewBox="0 0 440 268" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Las cinco acciones del paquete de la primera hora en la sepsis" style="width:100%;height:auto;">
  <text x="220" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">60 minutos desde el reconocimiento</text>

  <circle cx="90" cy="120" r="56" fill="none" stroke="var(--line)" stroke-width="1.6"/>
  <path d="M90 64 A56 56 0 0 1 146 120" fill="none" stroke="#8c3a3f" stroke-width="5"/>
  <line x1="90" y1="120" x2="90" y2="76" stroke="var(--ink)" stroke-width="2"/>
  <line x1="90" y1="120" x2="124" y2="120" stroke="#8c3a3f" stroke-width="2.4"/>
  <circle cx="90" cy="120" r="3.5" fill="var(--ink)"/>
  <text x="90" y="194" text-anchor="middle" font-size="11" font-weight="600" fill="#8c3a3f">1 hora</text>

  <g font-size="10.5" fill="var(--ink)">
    <rect x="176" y="40" width="246" height="30" rx="5" fill="none" stroke="var(--line)" stroke-width="1.2"/>
    <text x="188" y="59" font-weight="700" fill="#8c3a3f">1</text>
    <text x="204" y="59">Lactato sérico</text>

    <rect x="176" y="76" width="246" height="30" rx="5" fill="none" stroke="var(--line)" stroke-width="1.2"/>
    <text x="188" y="95" font-weight="700" fill="#8c3a3f">2</text>
    <text x="204" y="95">Hemocultivos antes del antibiótico</text>

    <rect x="176" y="112" width="246" height="30" rx="5" fill="none" stroke="#8c3a3f" stroke-width="2"/>
    <text x="188" y="131" font-weight="700" fill="#8c3a3f">3</text>
    <text x="204" y="131" font-weight="600">Antibiótico de amplio espectro</text>

    <rect x="176" y="148" width="246" height="30" rx="5" fill="none" stroke="var(--line)" stroke-width="1.2"/>
    <text x="188" y="167" font-weight="700" fill="#8c3a3f">4</text>
    <text x="204" y="167">30 mL/kg si PAS baja o lactato 4</text>

    <rect x="176" y="184" width="246" height="30" rx="5" fill="none" stroke="var(--line)" stroke-width="1.2"/>
    <text x="188" y="203" font-weight="700" fill="#8c3a3f">5</text>
    <text x="204" y="203">Vasopresor para PAM de 65 mmHg</text>
  </g>

  <line x1="18" y1="226" x2="422" y2="226" stroke="var(--line)" stroke-width="1"/>
  <g font-size="9.5" fill="var(--ink)">
    <text x="18" y="242">El esquema británico añade oxígeno y diuresis horaria, y en la gestante se agrega</text>
    <text x="18" y="256" font-weight="600" fill="#8c3a3f">decúbito lateral izquierdo. Cada hora de retraso del antibiótico resta 7,6 % de supervivencia.</text>
  </g>
</svg>`
  },
  'semaforo-meows': {
    titulo: 'La tabla de alerta obstétrica: qué es rojo y qué es amarillo',
    fuente: 'Parámetros del MEOWS recogidos por Ali y Lamont 2019.',
    html: `<svg viewBox="0 0 470 266" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Disparadores rojos y amarillos de la tabla de alerta obstétrica temprana" style="width:100%;height:auto;">
  <text x="235" y="16" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">Un rojo o dos amarillos: llame al obstetra y al anestesiólogo</text>

  <g font-size="9.5" fill="var(--ink)">
    <text x="16" y="40" font-weight="700">Parámetro</text>
    <text x="206" y="40" font-weight="700" fill="#c08a1e">Amarillo</text>
    <text x="340" y="40" font-weight="700" fill="#8c2e3a">Rojo</text>
    <line x1="16" y1="46" x2="454" y2="46" stroke="var(--line)" stroke-width="1"/>

    <text x="16" y="64">Temperatura (°C)</text><text x="206" y="64">35 a 36</text><text x="340" y="64">menos de 35 o más de 38</text>
    <text x="16" y="82">Sistólica (mmHg)</text><text x="206" y="82">150-160 o 90-100</text><text x="340" y="82">menos de 90 o más de 160</text>
    <text x="16" y="100">Diastólica (mmHg)</text><text x="206" y="100">90 a 100</text><text x="340" y="100">más de 100</text>
    <text x="16" y="118">Frecuencia cardiaca</text><text x="206" y="118">100-120 o 40-50</text><text x="340" y="118">menos de 40 o más de 120</text>
    <text x="16" y="136">Frecuencia respiratoria</text><text x="206" y="136">21 a 30</text><text x="340" y="136">menos de 10 o más de 30</text>
    <text x="16" y="154">Saturación (%)</text><text x="206" y="154">no aplica</text><text x="340" y="154">menos de 95</text>
    <text x="16" y="172">Dolor</text><text x="206" y="172">2 a 3 de 10</text><text x="340" y="172">no aplica</text>
    <text x="16" y="190">Respuesta neurológica</text><text x="206" y="190">responde a la voz</text><text x="340" y="190">solo al dolor o no responde</text>
  </g>

  <rect x="196" y="52" width="130" height="146" fill="#c08a1e" opacity="0.08"/>
  <rect x="330" y="52" width="124" height="146" fill="#8c2e3a" opacity="0.08"/>

  <line x1="16" y1="210" x2="454" y2="210" stroke="var(--line)" stroke-width="1"/>
  <g font-size="9.5" fill="var(--ink)">
    <text x="16" y="228">Sensibilidad 89 % y especificidad 79 % para morbilidad materna, pero el valor predictivo</text>
    <text x="16" y="242">positivo de estas escalas para sepsis ronda el 7 %: sirven para no pasar de largo,</text>
    <text x="16" y="256" font-weight="600" fill="#8c3a3f">no para confirmar. La identificación sigue siendo individual.</text>
  </g>
</svg>`
  }
};
