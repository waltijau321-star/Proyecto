// topics/erge-trastornos-esofagicos/content.js - reflujo, Barrett, esofagitis, trastornos motores y urgencias del esófago.
//
// FUENTES (los números son los de bibliografia[]):
//   [1] Katz 2022, guía ACG de ERGE (en el repo): prueba con IBP de 8 semanas, alarmas, fármacos, refractaria, extraesofágica, cirugía.
//   [2] Lyon 2.0, 2024: qué hallazgos confirman la ERGE. LA B, C y D, Barrett y estenosis péptica; exposición ácida >6 %.
//   [3] VNAGE 2026: odinofagia y vómito como alarma, alginato, 4 a 8 semanas en la forma sin erosiones, vonoprazan 20 mg por 4 semanas.
//   [4] Metaanálisis en red 2026: dosis estudiadas de IBP y vonoprazan; curación a 8 semanas y mantenimiento a 24.
//   [5] Shaheen 2022, guía ACG de Barrett: a quién buscarlo, biopsias e intervalos (tabla 5).
//   [6] Guía brasileña 2025 de esofagitis eosinofílica: 15 eosinófilos por campo, 6 biopsias, dosis.
//   [7] Vaezi 2020, guía ACG de acalasia. [8] Chicago 4.0, 2021: criterios de manometría.
//   [9] WSES 2019: cuerpo extraño, cáusticos y perforación. [13] WSES 2015: qué no hacer tras un cáustico.
//   [10] Abdi 2022: esofagitis por fármacos. [11] Hsieh 2019: definición de los grados de Los Ángeles. [12] Tustumi 2023: puntos de Eckardt.
//
// HUECOS Y DIFERENCIAS (se dicen en la app):
//   - El grado B: la ACG 2022 pide además síntomas típicos y respuesta al IBP; Lyon 2.0 lo da por concluyente.
//   - Ninguna de estas fuentes fija un fármaco ni una dosis para el espasmo esofágico.
//   - La WSES no define un esquema antibiótico para la perforación.
// NO SE DUPLICA: retiro de IBP (polifarmacia-deprescripcion), sangrado (hemorragia-digestiva), Candida (candidosis). Disfagia es entrada propia.

export const meta = {
  id: 'erge-trastornos-esofagicos',
  titulo: 'ERGE y trastornos esofágicos',
  accent: '#a8562a'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>enfermedad por reflujo gastroesofágico (ERGE)</strong> es el paso del contenido del estómago al esófago cuando causa <strong>síntomas molestos o lesión</strong>. Tener reflujo de vez en cuando es normal.</p>
<p style="margin:0 0 14px;">Con pirosis y regurgitación, sin datos de alarma, puedes tratar sin endoscopia: <strong>un inhibidor de la bomba de protones (IBP) al día, antes de comer, por 8 semanas</strong>. Si mejora, intenta suspenderlo.</p>
<p style="margin:0;">Si algo no cuadra, deja de subir la dosis y busca otra cosa. La <strong>disfagia</strong> pide endoscopia. Y la acalasia, la esofagitis eosinofílica, una pastilla atorada o el corazón <strong>pueden parecer reflujo</strong>.</p>`;
export const definicionCite = [1, 3, 7];

export const bibliografia = [
  'Katz PO, Dunbar KB, Schnoll-Sussman FH, Greer KB, Yadlapati R, Spechler SJ. ACG clinical guideline for the diagnosis and management of gastroesophageal reflux disease. Am J Gastroenterol. 2022;117(1):27-56. doi:10.14309/ajg.0000000000001538',
  'Gyawali CP, Yadlapati R, Fass R, Katzka D, Pandolfino J, Savarino E, et al. Updates to the modern diagnosis of GERD: Lyon consensus 2.0. Gut. 2024;73(2):361-371. doi:10.1136/gutjnl-2023-330616',
  'Dao HV, Mai BH, Dao LV, Tran HV, Tran MK, Quach DT, et al. Vietnam Association of Gastroenterology (VNAGE) guideline on the management of gastroesophageal reflux disease. Front Med (Lausanne). 2026;13:1890726. doi:10.3389/fmed.2026.1890726',
  'Al Hayek M, Lucendo AJ, Barberio B, Yadlapati R, Nounou MV, Beshr MS, et al. Comparative efficacy and safety of potassium-competitive acid blockers and proton pump inhibitors for erosive esophagitis: a network meta-analysis of randomized controlled trials. EClinicalMedicine. 2026;93:103807. doi:10.1016/j.eclinm.2026.103807',
  'Shaheen NJ, Falk GW, Iyer PG, Souza RF, Yadlapati RH, Sauer BG, et al. Diagnosis and management of Barrett\'s esophagus: an updated ACG guideline. Am J Gastroenterol. 2022;117(4):559-587. doi:10.14309/ajg.0000000000001680',
  'Domingues G, Moraes-Filho JPP, Chinzon D, Delgado A, FBG advisors. Brazilian Gastroenterology Federation (FBG) clinical guideline: diagnosis and treatment of eosinophilic esophagitis in adults and adolescents. Arq Gastroenterol. 2025;62:e25079. doi:10.1590/s0004-2803.24612025-079',
  'Vaezi MF, Pandolfino JE, Yadlapati RH, Greer KB, Kavitt RT. ACG clinical guidelines: diagnosis and management of achalasia. Am J Gastroenterol. 2020;115(9):1393-1411. doi:10.14309/ajg.0000000000000731',
  'Yadlapati R, Kahrilas PJ, Fox MR, Bredenoord AJ, Prakash Gyawali C, Roman S, et al. Esophageal motility disorders on high-resolution manometry: Chicago classification version 4.0. Neurogastroenterol Motil. 2021;33(1):e14058. doi:10.1111/nmo.14058',
  'Chirica M, Kelly MD, Siboni S, Aiolfi A, Riva CG, Asti E, et al. Esophageal emergencies: WSES guidelines. World J Emerg Surg. 2019;14:26. doi:10.1186/s13017-019-0245-2',
  'Abdi S, Masbough F, Nazari M, Abbasinazari M. Drug-induced esophagitis and helpful management for healthcare providers. Gastroenterol Hepatol Bed Bench. 2022;15(3):219-224. doi:10.22037/ghfbb.v15i3.2591',
  'Hsieh YH, Wu MF, Yang PY, Liao WC, Hsieh YH, Chang YJ, et al. What is the impact of metabolic syndrome and its components on reflux esophagitis? A cross-sectional study. BMC Gastroenterol. 2019;19(1):33. doi:10.1186/s12876-019-0950-z',
  'Tustumi F, Szachnowicz S, Andreollo NA, Seguro FCBDC, Bianchi ET, Duarte AF, et al. Management of symptoms recurrence after myotomy for achalasia. A practical approach. Arq Bras Cir Dig. 2023;36:e1780. doi:10.1590/0102-672020230062e1780',
  'Bonavina L, Chirica M, Skrobic O, Kluger Y, Andreollo NA, Contini S, et al. Foregut caustic injuries: results of the world society of emergency surgery consensus conference. World J Emerg Surg. 2015;10:44. doi:10.1186/s13017-015-0039-0'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Suena a reflujo',
      tituloB: 'Obliga a estudiar',
      compensada: 'Pirosis y regurgitación, peores después de comer o al acostarse. Pregunta por peso, tabaco, cenas tardías y si el síntoma mejora con un IBP. Tos, ronquera o dolor de pecho solos no bastan para decir que es reflujo.',
      descompensada: 'Disfagia, odinofagia, pérdida de peso, sangrado, anemia o vómito persistente: endoscopia pronto. Dolor de pecho: primero el corazón. Dolor intenso tras vomitar: piensa en perforación. No poder tragar ni la saliva es una urgencia.'
    },
    laboratorio: [
      { prueba: 'Biometría hemática', utilidad: 'La anemia es un dato de alarma y pide endoscopia.' },
      { prueba: 'Electrocardiograma y troponina', utilidad: 'En el dolor de pecho, antes de culpar al esófago.' },
      { prueba: 'Biopsias del esófago', utilidad: 'Sirven para la esofagitis eosinofílica y el Barrett. No confirman la ERGE.' },
      { prueba: 'Pepsina en saliva', utilidad: 'No se recomienda: no distingue a los enfermos de los sanos.' }
    ],
    no_invasivos: [
      { metodo: 'Prueba con IBP', interpretacion: 'Una dosis al día, 30 a 60 minutos antes de comer. Útil con síntomas típicos y sin alarma, pero no es perfecta: sensibilidad de 78 % y especificidad de 54 %.', cutoff: '8 semanas' },
      { metodo: 'Medición del reflujo (pH o impedancia)', interpretacion: 'Se hace sin IBP si la ERGE no está demostrada. Con IBP, si ya se demostró y los síntomas siguen.', cutoff: 'Exposición ácida mayor de 6 %: confirma. Menor de 4 % todos los días: va en contra' },
      { metodo: 'Manometría de alta resolución', interpretacion: 'No diagnostica ERGE. Confirma la acalasia y es obligada antes de una cirugía antirreflujo.', cutoff: 'Acalasia: el esfínter no se relaja y no hay peristalsis normal' }
    ],
    imagen: [
      { modalidad: 'Endoscopia', hallazgos: 'Primera prueba si hay alarma, disfagia o varios factores de riesgo de Barrett. Sin IBP de 2 a 4 semanas si se puede: tomarlo oculta la esofagitis y la forma eosinofílica. Una endoscopia normal no descarta ERGE.' },
      { modalidad: 'Esofagograma con bario', hallazgos: 'No sirve para diagnosticar ERGE. Ayuda en la acalasia: esófago dilatado que termina en pico de ave.' },
      { modalidad: 'Tomografía con contraste', hallazgos: 'La prueba de elección en la sospecha de perforación y, en el adulto, tras ingerir un cáustico.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Tres preguntas ordenan casi todo. <strong>¿Hay alarma?</strong> Endoscopia. <strong>¿La ERGE está demostrada?</strong> Si no, mide el reflujo antes de años de IBP o de una cirugía. <strong>¿El problema es tragar?</strong> Entonces busca obstrucción, eosinófilos o un trastorno motor.',
    escalas: [
      { nombre: '¿Por dónde empiezo? (calculadora disponible)', componentes: 'Síntomas · alarma · riesgo de Barrett', formula: 'Alarma: endoscopia. Típicos sin alarma: IBP 8 semanas. Solo tos o ronquera: medir el reflujo antes del IBP.', interpretacion: 'El dolor de pecho se estudia primero como cardiaco.' },
      { nombre: 'Los Ángeles: esofagitis erosiva', componentes: 'Tamaño y extensión de las erosiones', formula: 'A: hasta 5 mm. B: más de 5 mm, sin unir dos pliegues. C: une pliegues, pero ocupa menos de 75 % de la circunferencia. D: 75 % o más.', interpretacion: 'A no basta para confirmar ERGE. C y D son graves: IBP sin fecha de fin o cirugía, y repetir la endoscopia.' },
      { nombre: '¿La ERGE está demostrada? (calculadora disponible)', componentes: 'Endoscopia · exposición ácida · episodios · impedancia basal', formula: 'Confirman: Los Ángeles B, C o D, Barrett con biopsia, estenosis péptica o exposición ácida mayor de 6 %.', interpretacion: 'Entre 4 y 6 % es dudoso y se apoya en los demás datos. En el grado B, la guía estadounidense pide además síntomas típicos y respuesta al IBP.' },
      { nombre: 'Barrett: ¿cuándo la próxima endoscopia? (calculadora disponible)', componentes: 'Longitud · displasia', formula: 'Sin displasia: cada 5 años si mide menos de 3 cm, cada 3 años si mide 3 cm o más.', interpretacion: 'Displasia de alto grado: tratamiento endoscópico, no vigilancia.' },
      { nombre: 'Eckardt: síntomas de acalasia (calculadora disponible)', componentes: 'Disfagia · regurgitación · dolor · peso perdido', formula: 'Cada uno de 0 a 3 puntos. Total de 0 a 12.', interpretacion: 'Más de 3 después del tratamiento: resultado insuficiente.' },
      { nombre: 'Acalasia: tipos por manometría', componentes: 'Relajación del esfínter · contracciones · presión en el esófago', formula: 'I: sin contracciones. II: sin contracciones, pero todo el esófago se presuriza en 20 % o más de los tragos. III: espasmos en 20 % o más.', interpretacion: 'El II es el que mejor responde. El III necesita una miotomía larga.' },
      { nombre: 'Algo atorado: ¿cuánta prisa hay? (calculadora disponible)', componentes: 'Qué es · si obstruye por completo', formula: 'Pilas, imanes, objetos con punta u obstrucción completa: antes de 2 horas, máximo 6. Lo demás en el esófago: antes de 24 horas.', interpretacion: 'Si sospechas perforación, tomografía primero.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Reflujo típico sin datos de alarma', color: '#8a6a2e',
      definicion: 'Pirosis y regurgitación que molestan, sin disfagia, sangrado, anemia ni pérdida de peso.',
      fisiopatologia: 'El esfínter esofágico inferior se relaja cuando no debe o está débil. La hernia hiatal y la presión del abdomen lo empeoran.',
      epidemiologia: 'En la endoscopia, lo más frecuente es que la mucosa se vea normal.',
      factores_riesgo: ['Sobrepeso y obesidad', 'Hernia hiatal', 'Tabaquismo', 'Cenar y acostarse', 'Embarazo'],
      clinica: 'Ardor detrás del esternón que sube y líquido ácido en la boca, sobre todo después de comer o al agacharse.',
      criterios_dx: 'Síntomas típicos y sin alarma: se trata sin endoscopia. Si no responde a 8 semanas de IBP, o si el síntoma regresa al suspenderlo, se hace endoscopia, de preferencia tras 2 a 4 semanas sin IBP.',
      laboratorio: 'Ninguno de rutina. Biometría si sospechas anemia.',
      dx_diferencial: 'Cardiopatía isquémica, acalasia, esofagitis eosinofílica, úlcera péptica y pirosis funcional.',
      tx_medico: 'Bajar de peso si hay sobrepeso: es la medida con mejor apoyo. No cenar 2 a 3 horas antes de acostarse, elevar la cabecera si el síntoma es nocturno y dejar de fumar. Quitar solo los alimentos que a esa persona le caen mal.',
      tx_farmacologico: 'IBP una vez al día, 30 a 60 minutos antes de comer, por 8 semanas. Dosis habituales: omeprazol, 20 mg; lansoprazol, 30 mg; pantoprazol, 40 mg; rabeprazol, 20 mg; esomeprazol, 40 mg. Si mejora, se intenta suspender. Si recae y no tiene erosiones, puede tomarlo solo cuando haya síntomas. Antiácido o alginato para el alivio rápido.',
      criterios_uci: 'Dolor de pecho, disfagia, sangrado o pérdida de peso: deja de ser un reflujo sin alarma.',
      criterios_tips: 'Tomarlo antes de dormir funciona peor. Pregunta a qué hora lo toma antes de decir que no sirve.',
      criterios_trasplante: 'Revisar a las 8 semanas: suspender, bajar la dosis o estudiar. No dejar el IBP «por si acaso».',
      pronostico: 'Dos de cada tres personas sin erosiones recaen al suspender el IBP. Se usa la dosis más baja que las controle.',
      algoritmo: ['Pirosis y regurgitación', '¿Alarma? Endoscopia', 'No: IBP antes de comer, 8 semanas', 'Mejora: intentar suspender', 'Recae o no mejora: endoscopia sin IBP']
    },
    {
      nombre: 'Esofagitis erosiva', color: '#a8562a',
      figura: 'grados-los-angeles',
      definicion: 'Heridas de la mucosa del esófago por el reflujo, visibles en la endoscopia. Se gradúan de A a D.',
      fisiopatologia: 'El ácido y la pepsina rompen la mucosa. Mientras más tiempo pasa el ácido en el esófago, más alto suele ser el grado.',
      epidemiologia: 'El grado A aparece en 5 a 7,5 % de personas sanas. Por eso no confirma nada por sí solo.',
      factores_riesgo: ['Hernia hiatal grande', 'Obesidad', 'Suspender el IBP en un grado C o D'],
      clinica: 'Pirosis, odinofagia o anemia. A veces ningún síntoma.',
      criterios_dx: 'Endoscopia con clasificación de Los Ángeles. C y D confirman la ERGE. B también según Lyon 2.0; la guía estadounidense pide además síntomas típicos y respuesta al IBP. A no la confirma.',
      laboratorio: 'Biometría. Las biopsias no confirman el reflujo: se toman para buscar otra causa, como la esofagitis eosinofílica.',
      dx_diferencial: 'Esofagitis por píldora, por Candida, herpes o citomegalovirus en el inmunosuprimido, y eosinofílica. En el hospitalizado, un grado D puede no deberse a ERGE.',
      tx_medico: 'Las mismas medidas que en el reflujo típico.',
      tx_farmacologico: 'IBP por 8 semanas: cura mejor que los antihistamínicos H2. Con grado C o D, mantenerlo sin fecha de fin, o cirugía. Alternativa: vonoprazan, 20 mg al día para curar y 10 mg al día para mantener. Su ventaja es más clara en los grados C y D, y a largo plazo faltan datos.',
      tx_intervencionista: 'Funduplicatura con un cirujano experto si la enfermedad es grave, hay una hernia grande o los síntomas siguen. Antes, manometría.',
      criterios_uci: 'Hematemesis o melena: ver Hemorragia digestiva alta y baja.',
      criterios_tips: 'En un grado C, las erosiones pueden volver 1 a 2 semanas después de suspender el IBP.',
      criterios_trasplante: 'Grado C o D: repetir la endoscopia después del tratamiento. Comprueba que sanó y busca un Barrett que las erosiones tapaban.',
      pronostico: 'Sin mantenimiento, casi 100 % de los grados C recae en 6 meses.',
      algoritmo: ['Endoscopia: grado A, B, C o D', 'IBP 8 semanas', 'A o B: bajar a la dosis mínima', 'C o D: nueva endoscopia', 'C o D: IBP indefinido o cirugía']
    },
    {
      nombre: 'Reflujo que no responde al IBP', color: '#8c2e3a',
      definicion: 'Pirosis o regurgitación que siguen tras 8 semanas de IBP a dosis doble.',
      fisiopatologia: 'Hay cuatro caminos: el ácido sigue subiendo, el esófago siente demasiado un reflujo normal, hay otra enfermedad, o el síntoma es funcional.',
      epidemiologia: 'Hasta 40 % de quienes toman un IBP sigue con síntomas.',
      factores_riesgo: ['Tomar mal el IBP', 'Diagnóstico hecho sin pruebas', 'Regurgitación como síntoma principal', 'Síntomas fuera del esófago'],
      clinica: 'Separa los síntomas: la pirosis responde mejor al IBP que la regurgitación, la tos o la ronquera.',
      criterios_dx: 'Endoscopia con biopsias tras 2 a 4 semanas sin IBP. Si la ERGE no está demostrada, medir el reflujo sin IBP. Si ya lo estaba, medir impedancia y pH con el IBP dos veces al día. Si todo es normal, manometría.',
      laboratorio: 'Biopsias del esófago aunque la mucosa se vea normal: buscan esofagitis eosinofílica.',
      dx_diferencial: 'Acalasia, esofagitis eosinofílica, gastroparesia, rumiación, cardiopatía, hipersensibilidad al reflujo y pirosis funcional.',
      tx_medico: 'Primero corregir la toma: antes de comer y todos los días.',
      tx_farmacologico: 'Optimizar el IBP: revisar la toma, subir a dos veces al día o cambiar de IBP una sola vez. Antihistamínico H2 al acostarse, solo a ratos, si hay síntomas nocturnos: pierde efecto en un mes. Baclofeno, 5 a 20 mg tres veces al día, solo con reflujo demostrado. No dar sucralfato, ni metoclopramida sin gastroparesia.',
      tx_intervencionista: 'Cirugía o funduplicatura por endoscopia si lo que queda es regurgitación y el reflujo está demostrado.',
      criterios_uci: 'Disfagia nueva, pérdida de peso o anemia: endoscopia sin esperar.',
      criterios_tips: 'Si la medición sin IBP sale normal, suspéndelo, salvo que tenga otra indicación. En un estudio, 42 % lo siguió tomando pese a pruebas negativas.',
      criterios_trasplante: 'Escribe en el expediente si la ERGE quedó demostrada o descartada. Evita repetir el ciclo.',
      pronostico: 'Bueno cuando se encuentra la causa. Operar una acalasia creyendo que es reflujo causa una disfagia devastadora.',
      algoritmo: ['¿Lo toma antes de comer y a diario?', 'Endoscopia sin IBP y con biopsias', '¿ERGE demostrada? No: medir sin IBP', 'Sí: medir con IBP dos veces al día', 'Normal: manometría y suspender el IBP']
    },
    {
      nombre: 'Tos, ronquera o asma atribuidas al reflujo', color: '#5a4a7d',
      definicion: 'Síntomas de garganta o pulmón que podrían deberse al reflujo. Se llaman extraesofágicos.',
      fisiopatologia: 'El reflujo puede irritar la laringe o provocar un reflejo de tos. Pero muchos de estos síntomas tienen otra causa.',
      epidemiologia: 'En un estudio, 86 % de los voluntarios sanos tenía cambios en la laringe que se atribuyen al reflujo.',
      factores_riesgo: ['Pirosis asociada', 'Índice de masa corporal mayor de 25', 'Hernia hiatal'],
      clinica: 'Tos crónica, carraspeo, ronquera, sensación de bulto en la garganta o asma difícil.',
      criterios_dx: 'Busca primero otras causas. Sin pirosis ni regurgitación, mide el reflujo antes de dar un IBP. La laringoscopia y la endoscopia no bastan para culpar al reflujo.',
      laboratorio: 'No pedir pepsina en saliva: no distingue enfermos de sanos.',
      dx_diferencial: 'Asma, goteo posnasal, inhibidor de la enzima convertidora de angiotensina, tabaco, tensión muscular de la voz y cáncer de laringe.',
      tx_medico: 'Tratar la causa encontrada. Otorrinolaringología si la ronquera persiste.',
      tx_farmacologico: 'Con pirosis o regurgitación además: IBP dos veces al día, de 8 a 12 semanas. Si no mejora, endoscopia y medir el reflujo. Sin síntomas típicos, no empezar un IBP a ciegas.',
      tx_intervencionista: 'Cirugía solo con reflujo demostrado, y advirtiendo que funciona peor que en la pirosis.',
      criterios_uci: 'Ronquera persistente en quien fuma: ver la laringe antes de tratar reflujo.',
      criterios_tips: 'En el asma, dos ensayos con IBP dos veces al día no mejoraron el control.',
      pronostico: 'Variable. Insistir con el IBP retrasa el diagnóstico correcto.',
      algoritmo: ['Tos, ronquera o asma', 'Buscar otras causas', '¿También hay pirosis?', 'Sí: IBP dos veces al día, 8 a 12 semanas', 'No: medir el reflujo antes del IBP']
    },
    {
      nombre: 'Reflujo en el embarazo', color: '#8a4a5e',
      definicion: 'Pirosis que aparece o empeora en el embarazo.',
      fisiopatologia: 'El esfínter pierde tono y el útero aumenta la presión del abdomen.',
      epidemiologia: 'Afecta a cerca de dos de cada tres embarazadas, en cualquier trimestre.',
      factores_riesgo: ['Reflujo previo', 'Ganar mucho peso'],
      clinica: 'Pirosis después de comer y al acostarse.',
      criterios_dx: 'Por los síntomas. La endoscopia y la medición del pH casi nunca hacen falta.',
      dx_diferencial: 'Preeclampsia y síndrome HELLP, colecistitis y pancreatitis.',
      tx_medico: 'Comidas pequeñas, no acostarse después de cenar y elevar la cabecera.',
      tx_farmacologico: 'Primero, antiácidos con aluminio, calcio o magnesio, alginato o sucralfato. Si no basta, un antihistamínico H2 o un IBP. La guía estadounidense señala al omeprazol como el IBP con la categoría menos favorable en el embarazo.',
      criterios_uci: 'Dolor en la boca del estómago en la segunda mitad del embarazo: medir la presión y pedir plaquetas, transaminasas y proteína en orina antes de llamarlo reflujo.',
      criterios_tips: 'Es la única situación del reflujo en la que la guía acepta el sucralfato.',
      criterios_trasplante: 'Revisar después del parto y suspender el tratamiento.',
      pronostico: 'Suele quitarse después del parto. Ganar mucho peso aumenta el riesgo de seguir con reflujo un año después.',
      algoritmo: ['Pirosis en el embarazo', '¿Presión normal?', 'Medidas generales', 'Antiácido, alginato o sucralfato', 'No basta: H2 o IBP', 'Suspender tras el parto']
    },
    {
      nombre: 'Esófago de Barrett', color: '#6b3d2e',
      definicion: 'La mucosa normal del esófago se cambia por una de tipo intestinal, por años de reflujo. Puede volverse cáncer.',
      fisiopatologia: 'El camino es metaplasia, displasia y adenocarcinoma. Pocas personas lo recorren.',
      epidemiologia: 'El riesgo anual de cáncer con metaplasia intestinal fue de 0,38 %. Es menor en los segmentos de menos de 3 cm.',
      factores_riesgo: ['Reflujo crónico: cada semana por 5 años o más', 'Sexo masculino', 'Más de 50 años', 'Obesidad', 'Tabaquismo', 'Padre, madre o hermano con Barrett o adenocarcinoma', 'Ser blanco, en los estudios disponibles'],
      clinica: 'No da síntomas propios. Se busca en quien tiene reflujo.',
      criterios_dx: 'Mucosa de color salmón de 1 cm o más en el esófago y metaplasia intestinal en la biopsia. Si la línea Z es normal o sube menos de 1 cm, no se toman biopsias. El segmento se mide con la clasificación de Praga.',
      laboratorio: 'Al menos 8 biopsias. En segmentos de más de 4 cm, protocolo de Seattle. Toda displasia la confirma un segundo patólogo.',
      dx_diferencial: 'Línea Z irregular y hernia hiatal. Las erosiones C o D lo pueden ocultar.',
      tx_medico: 'Bajar de peso y dejar de fumar.',
      tx_farmacologico: 'IBP al menos una vez al día, sin fecha de fin, aunque no haya síntomas. Si la biopsia dice «indefinida para displasia», subir a dos veces al día y repetir la endoscopia antes de 6 meses.',
      tx_intervencionista: 'Displasia de alto grado o cáncer intramucoso: resección de lo visible y ablación por endoscopia. En bajo grado, ablación o vigilancia estrecha: se decide con la persona. La cirugía antirreflujo no se hace para prevenir cáncer.',
      criterios_uci: 'Disfagia o pérdida de peso en quien tiene Barrett: endoscopia pronto.',
      criterios_tips: 'La búsqueda es una sola endoscopia, en quien tiene reflujo crónico y 3 factores más.',
      criterios_trasplante: 'Sin displasia: cada 5 años si mide menos de 3 cm y cada 3 si mide 3 cm o más. Bajo grado en vigilancia: a los 6 meses, a los 12 y luego cada año. Dejar de vigilar cuando ya no podría tratarse.',
      pronostico: 'La mayoría nunca tendrá cáncer. Con displasia, el riesgo sube.',
      algoritmo: ['Reflujo crónico y 3 factores más', 'Endoscopia: ¿1 cm o más?', 'Biopsias: metaplasia y displasia', 'Sin displasia: 5 o 3 años', 'Alto grado: tratar por endoscopia']
    },
    {
      nombre: 'Esofagitis eosinofílica', color: '#b0506a',
      definicion: 'Inflamación alérgica crónica del esófago. Es la causa principal de comida atorada en urgencias de endoscopia.',
      fisiopatologia: 'Un alimento dispara una respuesta de tipo 2. Los eosinófilos inflaman la pared y, con los años, la fibrosis la estrecha.',
      epidemiologia: 'Tres de cada cuatro pacientes tienen otra enfermedad alérgica.',
      factores_riesgo: ['Asma, rinitis o dermatitis atópica', 'Alergia a alimentos'],
      clinica: 'Disfagia con sólidos en un adulto joven. Mastica mucho, toma agua en cada bocado y evita la carne.',
      criterios_dx: 'Síntomas de disfunción del esófago y 15 eosinófilos o más por campo de gran aumento, sin otra causa. En la endoscopia: anillos, surcos, exudado, edema o estenosis. Puede verse normal.',
      laboratorio: 'Seis biopsias o más, de esófago alto, medio y bajo, aunque se vea normal. Las pruebas de alergia no guían la dieta.',
      dx_diferencial: 'ERGE, anillo de Schatzki, acalasia, esofagitis por píldora y otras enfermedades con eosinófilos.',
      tx_medico: 'Dieta sin uno o dos alimentos (leche de vaca y trigo) como primer paso. Quitar seis funcionó en 72 %, pero es difícil de sostener.',
      tx_farmacologico: 'IBP a dosis doble por 8 a 12 semanas y biopsias de control. Si no responde o es grave, un corticoide que se traga: budesonida bucodispersable, 1 mg dos veces al día. En casos resistentes, dupilumab, 300 mg por vía subcutánea cada semana. Después, mantenimiento. No usar corticoides sistémicos.',
      tx_intervencionista: 'Dilatación si hay estenosis. Un diámetro de 16 mm se considera suficiente. No quita la inflamación.',
      criterios_uci: 'Comida atorada que no pasa: endoscopia urgente. Dolor intenso tras vomitar: perforación.',
      criterios_tips: 'Si tomaba un IBP, las biopsias pueden salir normales: no la descartan.',
      criterios_trasplante: 'Endoscopia con biopsias de control, aunque no haya síntomas. Al suspender el tratamiento, suele volver en 3 a 6 meses.',
      pronostico: 'Crónica, pero controlable. Sin tratamiento, el esófago se estrecha.',
      algoritmo: ['Disfagia con sólidos o comida atorada', 'Endoscopia y 6 biopsias', '15 eosinófilos o más', 'IBP, dieta o budesonida', 'Biopsias de control y mantenimiento']
    },
    {
      nombre: 'Acalasia', color: '#3d5a73',
      definicion: 'El esfínter esofágico inferior no se relaja y el esófago pierde la peristalsis. La comida se queda arriba.',
      fisiopatologia: 'Se pierden las neuronas que relajan el esfínter. No se conoce la causa. No tiene cura: el tratamiento abre el paso.',
      epidemiologia: 'Es rara: hasta 1,6 casos nuevos por 100 000 personas al año. Igual en mujeres y hombres, sobre todo de los 30 a los 60 años.',
      factores_riesgo: ['La causa se desconoce', 'Los opioides se asocian con el tipo III'],
      clinica: 'Disfagia con sólidos y líquidos, regurgitación, dolor de pecho y pérdida de peso. También pirosis: muchos pasan años con un IBP.',
      criterios_dx: 'Manometría de alta resolución: el esfínter no se relaja y no hay peristalsis normal. Antes, endoscopia para descartar un tumor. El bario muestra un esófago dilatado en pico de ave.',
      imagen: 'Bario cronometrado: mide cuánto queda a 1, 2 y 5 minutos. Tomografía o ultrasonido endoscópico si sospechas un tumor.',
      dx_diferencial: 'Tumor de la unión gastroesofágica (pseudoacalasia), sobre todo en un adulto mayor que bajó de peso rápido. ERGE con estenosis, esclerosis sistémica y enfermedad de Chagas.',
      tx_medico: 'Comer despacio, sentado, y no acostarse después. Riesgo de aspiración: avisar antes de cualquier sedación.',
      tx_farmacologico: 'Solo si no puede recibir un tratamiento definitivo. Primero, toxina botulínica por endoscopia, 100 U: mejora a casi 79 % en el primer mes, pero solo a 41 % al año. Si falla, nifedipino, 10 a 30 mg sublingual, o dinitrato de isosorbida, 5 mg sublingual, antes de comer. Alivian poco y pueden bajar la presión.',
      tx_intervencionista: 'Tipos I y II: dilatación neumática, miotomía de Heller o miotomía por endoscopia (POEM), con resultados parecidos. Tipo III: miotomía larga, por POEM o Heller.',
      criterios_uci: 'Dolor o enfisema tras una dilatación: perforación, en cerca de 2 %. Neumonía por aspiración o desnutrición: ingresar.',
      criterios_tips: 'Pirosis que no mejora con un IBP: piensa en acalasia. Una cirugía antirreflujo en este paciente le cierra el paso.',
      criterios_trasplante: 'Eckardt y bario cronometrado. Tras una POEM puede necesitar un IBP de por vida. No se recomienda la endoscopia de rutina para buscar cáncer, aunque el riesgo de carcinoma epidermoide sea mayor.',
      pronostico: 'Bueno, sobre todo en el tipo II. Puede volver y requerir otro tratamiento.',
      algoritmo: ['Disfagia con sólidos y líquidos', 'Endoscopia: descartar tumor', 'Manometría: tipo I, II o III', 'I y II: dilatar, Heller o POEM', 'III: miotomía larga']
    },
    {
      nombre: 'Espasmo esofágico y esófago hipercontráctil', color: '#4a6a8a',
      definicion: 'Contracciones que llegan antes de tiempo (espasmo) o demasiado fuertes (hipercontráctil).',
      fisiopatologia: 'Falla la inhibición que ordena la peristalsis. Una obstrucción puede causar el mismo trazo.',
      factores_riesgo: ['Obstrucción del esófago distal'],
      clinica: 'Disfagia intermitente y dolor de pecho que puede confundirse con angina.',
      criterios_dx: 'Manometría más síntomas. Espasmo: 20 % o más de contracciones prematuras. Hipercontráctil: 20 % o más de tragos con una fuerza mayor de 8 000 mmHg·s·cm. El trazo sin disfagia ni dolor no es enfermedad.',
      laboratorio: 'Electrocardiograma y troponina en el dolor de pecho.',
      dx_diferencial: 'Cardiopatía isquémica, acalasia tipo III, ERGE y obstrucción mecánica.',
      tx_medico: 'Explicar que no viene del corazón, una vez que se descartó. Buscar y tratar el reflujo.',
      tx_farmacologico: 'Las fuentes de este tema no fijan un fármaco ni una dosis. En el esófago hipercontráctil, el consenso de Chicago pide tratamiento médico conservador antes de un procedimiento.',
      criterios_uci: 'Dolor de pecho con cambios en el electrocardiograma: síndrome coronario.',
      criterios_tips: 'Que el dolor ceda con nitroglicerina no distingue el esófago del corazón.',
      algoritmo: ['Dolor de pecho o disfagia', 'Descartar corazón', 'Endoscopia: descartar obstrucción', 'Manometría', 'Tratar el reflujo si lo hay']
    },
    {
      nombre: 'Esofagitis por una pastilla', color: '#6b5a2e',
      definicion: 'Úlcera del esófago porque una pastilla se quedó pegada y se disolvió ahí.',
      fisiopatologia: 'El fármaco quema la mucosa por contacto. Ocurre al tragarlo con poca agua o acostado.',
      epidemiologia: 'Los casos notificados han aumentado.',
      factores_riesgo: ['Poca agua', 'Tomarla acostado', 'Edad avanzada', 'Boca seca', 'Acalasia o estenosis'],
      clinica: 'Dolor al tragar y dolor detrás del esternón, de inicio súbito, poco después de empezar el fármaco.',
      criterios_dx: 'La historia y la endoscopia: úlcera de bordes claros, casi siempre en el esófago medio. Fármacos típicos: doxiciclina, clindamicina, alendronato, antiinflamatorios, cloruro de potasio y hierro.',
      laboratorio: 'Ninguno específico. En el inmunosuprimido, biopsias: los inmunosupresores y la quimioterapia también favorecen el herpes y la Candida.',
      dx_diferencial: 'Candidosis esofágica (ver Candidosis), herpes, citomegalovirus, ERGE y síndrome coronario.',
      tx_medico: 'Suspender el fármaco o cambiar a una forma líquida. Evitar cítricos y alcohol unos días.',
      tx_farmacologico: 'Alivio de síntomas con IBP, antiácido, sucralfato o anestésico local. La fuente no fija dosis. Lo que cura es quitar la pastilla.',
      criterios_uci: 'Hematemesis, no poder beber, o fiebre con dolor intenso.',
      criterios_tips: 'Prevenir es fácil: un vaso de agua (unos 180 mL), sentado o de pie, y no acostarse. Tras el alendronato, al menos 30 minutos.',
      pronostico: 'Se cura sola al suspender el fármaco si no hay complicaciones.',
      algoritmo: ['Dolor súbito al tragar', '¿Pastilla nueva? ¿Poca agua?', 'Suspender o cambiar a líquido', 'Grave o no mejora: endoscopia', 'Enseñar cómo tomarla']
    },
    {
      nombre: 'Comida u objeto atorado', color: '#a8562a',
      definicion: 'Un bocado o un objeto se detiene en el esófago.',
      fisiopatologia: 'Se atora donde el esófago es más estrecho o donde hay una lesión previa.',
      epidemiologia: 'De 80 a 90 % de lo que se traga pasa solo. Hasta 1 de cada 4 atorados tiene una enfermedad del esófago detrás.',
      factores_riesgo: ['Esofagitis eosinofílica', 'Estenosis o anillo de Schatzki', 'Acalasia', 'Tumor', 'Demencia, intoxicación o trastorno psiquiátrico'],
      clinica: 'Disfagia súbita, dolor y babeo. Si no traga ni la saliva, la obstrucción es completa. Tos o estridor: vía aérea.',
      criterios_dx: 'La historia y la exploración. La radiografía de cuello, tórax y abdomen ayuda si el objeto es opaco, pero falla hasta en 85 % con comida, huesos finos, madera o vidrio. Si los síntomas siguen, endoscopia aunque salga normal.',
      laboratorio: 'Biometría, proteína C reactiva, gases y lactato.',
      imagen: 'Tomografía si puede haber perforación o si tragó un hueso y la radiografía es normal. No dar bario: riesgo de aspiración y tapa la vista en la endoscopia.',
      dx_diferencial: 'Cuerpo extraño en la vía aérea y síndrome coronario.',
      tx_medico: 'Sentado y en ayuno. Proteger la vía aérea antes de la endoscopia: con frecuencia requiere intubación.',
      tx_farmacologico: 'Ninguno sustituye a la endoscopia: es el tratamiento de primera línea si el objeto sigue ahí.',
      tx_intervencionista: 'Endoscopia flexible antes de 2 horas, máximo 6, si obstruye por completo o es una pila, un imán o algo con punta. Lo demás, antes de 24 horas. El bolo se empuja con suavidad al estómago; si no pasa, se extrae. Cirugía si hay perforación o no se puede sacar.',
      criterios_uci: 'Estridor, enfisema en el cuello, fiebre o dolor intenso.',
      criterios_tips: 'Tomar biopsias del esófago: hasta 9 % tiene una esofagitis eosinofílica que nadie conocía.',
      criterios_trasplante: 'Nadie se va sin un plan para buscar la causa.',
      pronostico: 'Bueno. De 1 a 3 % necesita cirugía.',
      algoritmo: ['¿Respira bien?', '¿Traga su saliva?', 'Fiebre o enfisema: tomografía', 'Pila, imán, punta o saliva: antes de 2 a 6 horas', 'Lo demás: antes de 24 horas', 'Biopsias']
    },
    {
      nombre: 'Ingesta de un cáustico', color: '#7a1f2e',
      definicion: 'Quemadura química del tubo digestivo por un ácido o un álcali fuerte, como la sosa.',
      fisiopatologia: 'Los líquidos pasan rápido y queman esófago y estómago. Los sólidos dañan más la boca y la faringe. Puede necrosar toda la pared.',
      epidemiologia: 'En niños suele ser accidental y leve. En adultos suele ser un intento de suicidio y grave.',
      factores_riesgo: ['Ingesta voluntaria: mayor cantidad', 'Ácido o álcali concentrado', 'Producto guardado en una botella de refresco'],
      clinica: 'Dolor, babeo y disfagia. No tener dolor ni lesiones en la boca no descarta una lesión mortal.',
      criterios_dx: 'Identificar el producto, la cantidad y la intención. En el adulto, tomografía con contraste de cuello, tórax y abdomen, 3 a 6 horas después. La pared que no capta contraste está necrosada.',
      laboratorio: 'Biometría, electrolitos, calcio, magnesio, creatinina, pruebas hepáticas, gases, lactato, alcohol y prueba de embarazo. Acidosis, lactato alto o plaquetas bajas orientan a necrosis. Que salgan normales al inicio no la descarta: repetir.',
      imagen: 'Grado I: pared normal. IIa: edema con mucosa que capta. IIb: la mucosa ya no capta. III: ninguna capa capta.',
      dx_diferencial: 'Otros tóxicos ingeridos a la vez. Preguntar siempre.',
      tx_medico: 'Vía aérea primero. Avisar a toxicología. No provocar el vómito, no lavar el estómago, no neutralizar, no dar agua ni leche y no poner una sonda nasogástrica. Grado I: puede comer y salir en 24 a 48 horas.',
      tx_farmacologico: 'Analgesia y antiemético. No se da antibiótico de rutina. Los corticoides se reservan para la afección de la vía aérea.',
      tx_intervencionista: 'Grado III: cirugía de inmediato. La endoscopia urgente queda para niños, si no hay tomografía o si esta es dudosa. La estenosis se dilata a las 3 a 6 semanas.',
      criterios_uci: 'Estridor, choque, abdomen rígido, acidosis o grado III.',
      criterios_tips: 'El cloro de casa suele causar lesiones leves. La sosa y los ácidos para drenaje, no.',
      criterios_trasplante: 'Psiquiatría antes del alta en todos. Grado II: revisión a los 4 a 6 meses, porque para entonces ya apareció la mayoría de las estenosis.',
      pronostico: 'Estenosis: nula en el grado I, menos de 20 % en el IIa y más de 80 % en el IIb.',
      algoritmo: ['Vía aérea y nada por la boca', '¿Qué, cuánto y por qué?', 'Laboratorio y repetir', 'Tomografía a las 3 a 6 horas', 'Grado III: cirugía', 'Psiquiatría antes del alta']
    },
    {
      nombre: 'Perforación del esófago', color: '#5a1f2e',
      definicion: 'Rotura de toda la pared. Si ocurre tras vomitar con fuerza se llama síndrome de Boerhaave.',
      fisiopatologia: 'El contenido digestivo pasa al mediastino. Sin tratamiento, termina en sepsis.',
      epidemiologia: 'Cerca de 60 % ocurre durante una endoscopia. El síndrome de Boerhaave es 15 %.',
      factores_riesgo: ['Dilatación u otro procedimiento endoscópico', 'Vómito intenso', 'Cuerpo extraño con punta', 'Cáustico', 'Tumor'],
      clinica: 'Dolor intenso de pecho o abdomen tras vomitar o tras una endoscopia. Después, fiebre, disnea y enfisema en el cuello. Al inicio puede no haber nada típico: más de la mitad se diagnostica tarde.',
      criterios_dx: 'Tomografía con contraste y esofagografía por tomografía: sensibilidad de 92 a 100 %. Muestra aire o líquido en el mediastino. La radiografía puede enseñar derrame, neumotórax o neumomediastino.',
      laboratorio: 'Biometría, electrolitos, creatinina, pruebas hepáticas, gases y lactato. No hay un patrón específico al principio.',
      dx_diferencial: 'Infarto, disección aórtica, embolia pulmonar, neumotórax, pancreatitis y úlcera perforada. El desgarro de Mallory-Weiss sangra, pero no atraviesa la pared.',
      tx_medico: 'Ayuno, líquidos, oxígeno y llamar a cirugía de inmediato. Nutrición temprana, por sonda colocada por endoscopia o por vena.',
      tx_farmacologico: 'Antibiótico de amplio espectro que cubra aerobios y anaerobios, más un IBP. La guía no define un esquema único ni la duración: usar el de tu hospital.',
      tx_intervencionista: 'Cirugía cuanto antes, salvo fuga contenida, menos de 24 horas, sin sepsis y con vigilancia experta. Si se detecta durante una endoscopia, se cierra ahí mismo con clips o una prótesis.',
      criterios_uci: 'Todos necesitan vigilancia estrecha y un equipo quirúrgico disponible.',
      criterios_tips: 'Vómito y luego dolor de pecho: pide la tomografía aunque el electrocardiograma sea normal.',
      pronostico: 'Muere menos de 10 % si se trata antes de 24 horas y cerca de 30 % después.',
      algoritmo: ['Dolor tras vomitar o tras endoscopia', 'Ayuno, líquidos y antibiótico', 'Tomografía con contraste', 'Cirugía presente', '¿Contenida, temprana y sin sepsis?', 'No: operar de inmediato']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El reflujo se revisa a las 8 semanas, no cada año con la misma receta. En cada visita, contesta dos preguntas: ¿está demostrado? y ¿todavía necesita el IBP?',
    parametros: [
      'Semana 8: ¿mejoró? Intentar suspender o bajar la dosis',
      'Hora de la toma: 30 a 60 minutos antes de comer',
      'Datos de alarma en cada visita: disfagia, sangrado, anemia y peso',
      'Grado C o D: endoscopia después del tratamiento',
      'Barrett sin displasia: endoscopia cada 3 o 5 años',
      'Esofagitis eosinofílica: biopsias de control',
      'Acalasia: puntaje de Eckardt y bario cronometrado'
    ],
    criterios_uci_general: 'No traga ni la saliva, dolor intenso tras vomitar, enfisema en el cuello, estridor o choque.',
    criterios_tips_general: 'El IBP se retira si ya no hace falta. No se retira en grado C o D ni en Barrett. La calculadora para decidirlo está en Polifarmacia y deprescripción.',
    criterios_trasplante_general: 'Enviar a gastroenterología: alarma, falla del IBP bien tomado, Barrett, grado C o D, disfagia o antes de pensar en cirugía.',
    prevencion: 'Bajar de peso, no fumar y no cenar tarde. Tomar las pastillas con un vaso de agua y sentado. Guardar los cáusticos en su envase y lejos de los niños. Con un IBP de largo plazo no hace falta medir densidad ósea, vitamina B12 ni creatinina si no hay otro factor de riesgo; en estudios de buena calidad, el único riesgo que aumentó de forma clara fue el de infección intestinal.'
  }
};

export const compCites = {
  'Reflujo típico sin datos de alarma': { fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1, 7], tx_medico: [1], tx_farmacologico: [1, 3, 4], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1], algoritmo: [1] },
  'Esofagitis erosiva': { fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [1], criterios_dx: [1, 2, 11], laboratorio: [1, 2], dx_diferencial: [1], tx_farmacologico: [1, 3, 4], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1], algoritmo: [1] },
  'Reflujo que no responde al IBP': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1], algoritmo: [1] },
  'Tos, ronquera o asma atribuidas al reflujo': { epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1], algoritmo: [1] },
  'Reflujo en el embarazo': { epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], pronostico: [1], algoritmo: [1] },
  'Esófago de Barrett': { definicion: [5], fisiopatologia: [5], epidemiologia: [5], factores_riesgo: [5], criterios_dx: [5], laboratorio: [5], dx_diferencial: [5], tx_farmacologico: [5], tx_intervencionista: [5], criterios_tips: [5], criterios_trasplante: [5], pronostico: [5], algoritmo: [5] },
  'Esofagitis eosinofílica': { definicion: [6], fisiopatologia: [6], epidemiologia: [6], criterios_dx: [6], laboratorio: [6], tx_medico: [6], tx_farmacologico: [6], tx_intervencionista: [6], criterios_uci: [6, 9], criterios_tips: [1], criterios_trasplante: [6], pronostico: [6], algoritmo: [6] },
  'Acalasia': { definicion: [7], fisiopatologia: [7], epidemiologia: [7], factores_riesgo: [7, 8], clinica: [7], criterios_dx: [7, 8], imagen: [7], dx_diferencial: [7], tx_farmacologico: [7], tx_intervencionista: [7], criterios_uci: [7], criterios_tips: [1, 7], criterios_trasplante: [7], pronostico: [7], algoritmo: [7] },
  'Espasmo esofágico y esófago hipercontráctil': { definicion: [8], fisiopatologia: [8], clinica: [8], criterios_dx: [8], laboratorio: [1], tx_farmacologico: [8] },
  'Esofagitis por una pastilla': { fisiopatologia: [10], epidemiologia: [10], factores_riesgo: [10], clinica: [10], criterios_dx: [10], laboratorio: [10], tx_medico: [10], tx_farmacologico: [10], criterios_tips: [10], pronostico: [10], algoritmo: [10] },
  'Comida u objeto atorado': { fisiopatologia: [9], epidemiologia: [9], factores_riesgo: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], imagen: [9], tx_medico: [9], tx_farmacologico: [9], tx_intervencionista: [9], criterios_tips: [9], pronostico: [9], algoritmo: [9] },
  'Ingesta de un cáustico': { fisiopatologia: [9], epidemiologia: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], imagen: [9], tx_medico: [9, 13], tx_farmacologico: [13], tx_intervencionista: [9], criterios_tips: [9], criterios_trasplante: [9], pronostico: [9], algoritmo: [9] },
  'Perforación del esófago': { definicion: [9], fisiopatologia: [9], epidemiologia: [9], factores_riesgo: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], tx_medico: [9], tx_farmacologico: [9], tx_intervencionista: [9], pronostico: [9], algoritmo: [9] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Disfagia con sólidos y líquidos desde el inicio', p: 'Trastorno motor', desc: 'Piensa en acalasia. Endoscopia y manometría.' },
  { s: 'Disfagia que empezó con sólidos y avanza', p: 'Obstrucción', desc: 'Estenosis o tumor. Endoscopia pronto.' },
  { s: 'Adulto joven con asma al que se le atora la carne', p: 'Esofagitis eosinofílica', desc: 'Pide 6 biopsias aunque se vea normal.' },
  { s: 'Dolor al tragar días después de empezar doxiciclina', p: 'Esofagitis por píldora', desc: 'Pregunta con cuánta agua la toma.' },
  { s: 'Vómito y después dolor de pecho intenso', p: 'Perforación', desc: 'Tomografía. Cada hora cuenta.' },
  { s: 'No puede tragar ni su saliva', p: 'Obstrucción completa', desc: 'Endoscopia antes de 2 a 6 horas.' },
  { s: 'Despierta con comida de la cena en la almohada', p: 'Acalasia', desc: 'La comida nunca llegó al estómago.' }
];

export const escalaRefs = {
  '¿Por dónde empiezo? (calculadora disponible)': [1, 3, 5],
  'Los Ángeles: esofagitis erosiva': [1, 2, 11],
  '¿La ERGE está demostrada? (calculadora disponible)': [1, 2],
  'Barrett: ¿cuándo la próxima endoscopia? (calculadora disponible)': [5],
  'Eckardt: síntomas de acalasia (calculadora disponible)': [7, 12],
  'Acalasia: tipos por manometría': [7, 8],
  'Algo atorado: ¿cuánta prisa hay? (calculadora disponible)': [9]
};
export const escalaCalc = {
  '¿Por dónde empiezo? (calculadora disponible)': 'ergeInicio',
  '¿La ERGE está demostrada? (calculadora disponible)': 'ergeDemostrada',
  'Barrett: ¿cuándo la próxima endoscopia? (calculadora disponible)': 'barrettVigilancia',
  'Eckardt: síntomas de acalasia (calculadora disponible)': 'eckardt',
  'Algo atorado: ¿cuánta prisa hay? (calculadora disponible)': 'esofagoAtorado'
};

export const compGroups = [
  { title: 'Reflujo', items: ['Reflujo típico sin datos de alarma', 'Esofagitis erosiva', 'Reflujo que no responde al IBP', 'Tos, ronquera o asma atribuidas al reflujo', 'Reflujo en el embarazo', 'Esófago de Barrett'] },
  { title: 'Cuando no es reflujo', items: ['Esofagitis eosinofílica', 'Acalasia', 'Espasmo esofágico y esófago hipercontráctil', 'Esofagitis por una pastilla'] },
  { title: 'Urgencias del esófago', items: ['Comida u objeto atorado', 'Ingesta de un cáustico', 'Perforación del esófago'] }
];

export const complicacionesIntro = 'Trece fichas en tres grupos. Primero, el reflujo: el típico, el que hiere, el que no responde y el que cambia la mucosa. Luego, lo que se le parece. Al final, las tres urgencias.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Escucha primero. Pirosis y regurgitación sin alarma se tratan de entrada. Disfagia, sangrado, anemia o pérdida de peso piden endoscopia.';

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
  root: { title: 'Esófago', color: '#a8562a', target: 'definicion' },
  branches: [
    { title: '¿Arde?', sub: 'Pirosis y regurgitación', color: '#8a6a2e', target: 'diagnostico', leaves: [
      { title: 'Sin alarma', sub: 'IBP por 8 semanas', color: '#3f6b52', target: 'complicaciones' },
      { title: 'No responde', sub: 'Demostrar el reflujo', color: '#8c2e3a', target: 'clasificacion' },
      { title: 'Barrett', sub: 'Vigilar cada 3 o 5 años', color: '#6b3d2e', target: 'complicaciones' }
    ] },
    { title: '¿No pasa?', sub: 'Endoscopia', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'Eosinofílica', sub: 'Seis biopsias', color: '#b0506a', target: 'complicaciones' },
      { title: 'Acalasia', sub: 'Manometría', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: '¿Urgente?', sub: 'Horas, no días', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Atorado', sub: 'De 2 a 24 horas', color: '#a8562a', target: 'clasificacion' },
      { title: 'Perforación', sub: 'Tomografía y cirugía', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 3, 9], laboratorio: [1, 5, 6], no_invasivos: [1, 2, 8], imagen: [1, 7, 9] };
export const clasificacionCite = [1, 2, 7];
export const seguimientoCite = [1, 5, 6, 7];
export const figurasDefinicion = ['primer-paso'];
export const figurasClasificacion = ['tipos-acalasia'];

// Dibujo propio, en 480 de ancho: a 390 px el texto sigue siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', NARANJA = '#a8562a', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;

// Esófago visto por dentro: un círculo con cuatro pliegues y las erosiones en rojo.
const punto = (cx, a, d) => [(cx + d * Math.cos(a * Math.PI / 180)).toFixed(1), (70 + d * Math.sin(a * Math.PI / 180)).toFixed(1)];
const linea = (cx, a, d1, d2, extra) => { const [x1, y1] = punto(cx, a, d1), [x2, y2] = punto(cx, a, d2); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`; };
const raya = (cx, a, largo) => linea(cx, a, 30 - largo, 30 + largo, `stroke="${ROJO}" stroke-width="7" stroke-linecap="round"`);
const arco = (cx, a, b) => { const [x1, y1] = punto(cx, a, 30), [x2, y2] = punto(cx, b, 30); return `<path d="M${x1} ${y1} A30 30 0 ${b - a > 180 ? 1 : 0} 1 ${x2} ${y2}" fill="none" stroke="${ROJO}" stroke-width="9" stroke-linecap="round"/>`; };
const luz = (cx, letra, t1, t2, dano) => `
  <circle cx="${cx}" cy="70" r="46" fill="var(--panel)" stroke="var(--ink-dim)" stroke-width="2"/>
  <circle cx="${cx}" cy="70" r="13" fill="var(--ink)" opacity="0.5"/>
  ${[45, 135, 225, 315].map(a => linea(cx, a, 16, 43, 'stroke="var(--ink-dim)" stroke-width="1.5"')).join('')}
  ${dano}
  <text x="${cx}" y="140" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">${letra}</text>
  <text x="${cx}" y="160" text-anchor="middle" font-size="13" fill="var(--ink)">${t1}</text>
  <text x="${cx}" y="177" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${t2}</text>`;

// Tipos de acalasia: el esófago como un tubo que termina en un esfínter cerrado.
const tubo = (cx, t, s1, s2, dentro) => `
  <path d="M${cx - 18} 14 C${cx - 34} 60 ${cx - 34} 110 ${cx - 6} 142 V160 M${cx + 18} 14 C${cx + 34} 60 ${cx + 34} 110 ${cx + 6} 142 V160" fill="none" stroke="var(--ink-dim)" stroke-width="3"/>
  ${dentro}
  <rect x="${cx - 17}" y="142" width="11" height="17" rx="3" fill="${ROJO}"/><rect x="${cx + 6}" y="142" width="11" height="17" rx="3" fill="${ROJO}"/>
  <text x="${cx}" y="188" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="${cx}" y="208" text-anchor="middle" font-size="13" fill="var(--ink)">${s1}</text>
  <text x="${cx}" y="226" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${s2}</text>`;

export const figuras = {
  'primer-paso': {
    titulo: 'El primer paso, según el síntoma',
    fuente: 'Katz et al. ACG 2022 (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="pp-title pp-desc">
      <title id="pp-title">Qué hacer según los síntomas</title>
      <desc id="pp-desc">Pirosis o regurgitación sin alarma: inhibidor de la bomba de protones por 8 semanas. Con disfagia, sangrado, anemia o pérdida de peso: endoscopia. Dolor de pecho: primero el corazón. Solo tos o ronquera: buscar otras causas y medir el reflujo.</desc>
      ${caja(4, 58, 'Pirosis o regurgitación, sin alarma', 'IBP antes de comer, por 8 semanas', VERDE)}
      ${caja(70, 58, 'Disfagia, sangrado, anemia o pierde peso', 'Endoscopia, sin probar antes un IBP', ROJO)}
      ${caja(136, 58, 'Dolor de pecho', 'Primero el corazón. Después, endoscopia o medir el reflujo', NARANJA)}
      ${caja(202, 58, 'Solo tos, ronquera o carraspeo', 'Otras causas primero. Medir el reflujo antes del IBP', AZUL)}
    </svg>`
  },
  'grados-los-angeles': {
    titulo: 'Los grados de Los Ángeles',
    fuente: 'Definiciones de Hsieh et al. 2019; conducta de Katz et al. ACG 2022 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="la-title la-desc">
      <title id="la-title">Esofagitis de grado A a D</title>
      <desc id="la-desc">Cuatro vistas del interior del esófago. A: erosión de hasta 5 milímetros. B: erosión mayor de 5 milímetros, sin unir dos pliegues. C: la erosión une pliegues y ocupa menos de 75 por ciento de la circunferencia. D: ocupa 75 por ciento o más. A y B: dosis mínima después de 8 semanas. C y D: repetir la endoscopia y mantener el tratamiento.</desc>
      ${luz(62, 'A', 'Hasta 5 mm', 'No confirma', raya(62, 315, 3))}
      ${luz(181, 'B', 'Más de 5 mm', 'Sin unir pliegues', raya(181, 315, 10) + raya(181, 135, 9))}
      ${luz(299, 'C', 'Une pliegues', 'Menos de 75 %', arco(299, 215, 330))}
      ${luz(418, 'D', '75 % o más', 'Casi todo', arco(418, 20, 330))}
      <rect x="6" y="194" width="230" height="60" rx="7" fill="var(--panel)" stroke="${AMBAR}"/>
      <text x="121" y="219" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">IBP por 8 semanas</text>
      <text x="121" y="239" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Después, la dosis mínima</text>
      <rect x="244" y="194" width="230" height="60" rx="7" fill="var(--panel)" stroke="${ROJO}"/>
      <text x="359" y="219" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Repetir la endoscopia</text>
      <text x="359" y="239" text-anchor="middle" font-size="13" fill="var(--ink-dim)">IBP sin fecha de fin, o cirugía</text>
    </svg>`
  },
  'tipos-acalasia': {
    titulo: 'Acalasia: tres tipos, un esfínter que no abre',
    fuente: 'Vaezi et al. ACG 2020 y Chicago 4.0, 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 296" role="img" aria-labelledby="ta-title ta-desc">
      <title id="ta-title">Los tres tipos de acalasia</title>
      <desc id="ta-desc">En los tres el esfínter no se relaja. Tipo I: el esófago no se contrae. Tipo II: no se contrae, pero la presión sube en todo el esófago. Tipo III: hay espasmos. En I y II sirven la dilatación, la miotomía de Heller o la miotomía por endoscopia. En III, una miotomía larga.</desc>
      ${tubo(80, 'Tipo I', 'No se contrae', 'De 20 a 40 %', '')}
      ${tubo(240, 'Tipo II', 'Toda la presión sube', 'De 50 a 70 %', `<path d="M226 30 C214 64 214 104 234 130 H246 C266 104 266 64 254 30 Z" fill="${AZUL}" opacity="0.45"/>`)}
      ${tubo(400, 'Tipo III', 'Espasmos', 'Cerca de 5 %', [44, 72, 100].map(y => `<path d="M374 ${y} l14 7 l-14 7 M426 ${y} l-14 7 l14 7" fill="none" stroke="${NARANJA}" stroke-width="4"/>`).join(''))}
      <rect x="6" y="240" width="308" height="50" rx="7" fill="var(--panel)" stroke="${VERDE}"/>
      <text x="160" y="270" text-anchor="middle" font-size="14" fill="var(--ink)">Dilatar, Heller o POEM</text>
      <rect x="326" y="240" width="148" height="50" rx="7" fill="var(--panel)" stroke="${NARANJA}"/>
      <text x="400" y="270" text-anchor="middle" font-size="14" fill="var(--ink)">Miotomía larga</text>
    </svg>`
  }
};
