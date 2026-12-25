// topics/sindromes-somatomorfos/content.js - Síndromes somatomorfos.
// Fuentes (los números son los de bibliografia[]):
//   [1] Henningsen 2018, leída.   [2] Guía alemana de 32 sociedades, 2019, leída.   [3] Trastorno de síntomas somáticos 2022, leída.
//   [4] Trastorno neurológico funcional 2025, [5] 2020 y [6] 2021, leídas (tabla de signos con sensibilidad y especificidad en [4]).
//   [7] Ansiedad por enfermedad 2024 y [8] su mortalidad 2024, leídas.   [9] Trastorno facticio 2020, leída.
//   [10] Cochrane 2014 de fármacos: solo el resumen.   [11] y [12] Conducta suicida, Brasil 2021, las mismas de `sueno-adicciones-suicidio`.
// Decisiones:
//   - Los criterios del DSM-5-TR se explican con palabras propias. PHQ-15, SSS-8, SSD-12 y Whitley se nombran, no se copian.
//   - Mortalidad: [2] dice que la esperanza de vida no baja con síntomas funcionales, salvo por conducta suicida; [8] la encontró aumentada
//     en hipocondría. Son poblaciones distintas y así se explica.
//   - No hay dosis de antidepresivos: ninguna fuente leída las trae.
//   - Tratar como epiléptica una crisis dudosa, y el péptido C en la insulina oculta, son criterio clínico: no llevan cita.
// Fibromialgia está en `fibromialgia-partes-blandas`, pánico y depresión en `depresion-ansiedad`, y el plan de seguridad en `sueno-adicciones-suicidio`.

export const meta = {
  id: 'sindromes-somatomorfos',
  titulo: 'Síndromes somatomorfos',
  accent: '#5a6480'
};

export const definicionText = `<p style="margin:0 0 14px;"><strong>Síndromes somatomorfos</strong> es el nombre antiguo de un grupo de trastornos con síntomas del cuerpo o miedo a estar enfermo que causan sufrimiento real y limitan la vida.</p>
<p style="margin:0 0 14px;">Hoy se llaman <strong>trastorno de síntomas somáticos, ansiedad por enfermedad y trastorno neurológico funcional</strong>. El cambio importante: ya no se diagnostican porque «los estudios salieron normales», sino por <strong>datos positivos</strong> que se ven y se preguntan.</p>
<p style="margin:0;">La persona <strong>no finge</strong>. Fingir a propósito es otra cosa: trastorno facticio o simulación. Tu trabajo es buscar lo peligroso una vez y bien, explicar lo que sí tiene y no hacer daño con estudios y fármacos de más.</p>`;
export const definicionCite = [1, 3, 6];

export const bibliografia = [
  'Henningsen P, Zipfel S, Sattel H, Creed F. Management of functional somatic syndromes and bodily distress. Psychother Psychosom. 2018;87(1):12-31. doi:10.1159/000484413',
  'Roenneberg C, Sattel H, Schaefert R, Henningsen P, Hausteiner-Wiehle C. Functional somatic symptoms. Dtsch Arztebl Int. 2019;116(33-34):553-560. doi:10.3238/arztebl.2019.0553',
  'Löwe B, Levenson J, Depping M, Hüsing P, Kohlmann S, Lehmann M, et al. Somatic symptom disorder: a scoping review on the empirical evidence of a new diagnosis. Psychol Med. 2022;52(4):632-648. doi:10.1017/S0033291721004177',
  'Dworetzky BA, Baslet G. Functional neurological disorder: practical management. Neurotherapeutics. 2025;22(4):e00612. doi:10.1016/j.neurot.2025.e00612',
  'Gilmour GS, Nielsen G, Teodoro T, Yogarajah M, Coebergh JA, Dilley MD, et al. Management of functional neurological disorder. J Neurol. 2020;267(7):2164-2172. doi:10.1007/s00415-020-09772-w',
  'Bennett K, Diamond C, Hoeritzauer I, Gardiner P, McWhirter L, Carson A, et al. A practical review of functional neurological disorder (FND) for the general physician. Clin Med (Lond). 2021;21(1):28-36. doi:10.7861/clinmed.2020-0987',
  'Kikas K, Werner-Seidler A, Upton E, Newby J. Illness anxiety disorder: a review of the current research and future directions. Curr Psychiatry Rep. 2024;26(7):331-339. doi:10.1007/s11920-024-01507-2',
  'Mataix-Cols D, Isomura K, Sidorchuk A, Rautio D, Ivanov VZ, Rück C, et al. All-cause and cause-specific mortality among individuals with hypochondriasis. JAMA Psychiatry. 2024;81(3):284-291. doi:10.1001/jamapsychiatry.2023.4744',
  'Hausteiner-Wiehle C, Hungerer S. Factitious disorders in everyday clinical practice. Dtsch Arztebl Int. 2020;117(26):452-459. doi:10.3238/arztebl.2020.0452',
  'Kleinstäuber M, Witthöft M, Steffanowski A, van Marwijk H, Hiller W, Lambert MJ. Pharmacological interventions for somatoform disorders in adults. Cochrane Database Syst Rev. 2014;2014(11):CD010628. doi:10.1002/14651858.CD010628.pub2',
  'Baldaçara L, Rocha GA, Leite VDS, Porto DM, Grudtner RR, Diaz AP, et al. Brazilian Psychiatric Association guidelines for the management of suicidal behavior. Part 1. Risk factors, protective factors, and assessment. Braz J Psychiatry. 2021;43(5):525-537. doi:10.1590/1516-4446-2020-0994',
  'Baldaçara L, Grudtner RR, Leite VDS, Porto DM, Robis KP, Fidalgo TM, et al. Brazilian Psychiatric Association guidelines for the management of suicidal behavior. Part 2. Screening, intervention, and prevention. Braz J Psychiatry. 2021;43(5):538-549. doi:10.1590/1516-4446-2020-1108'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que suele contar',
      tituloB: 'Lo que hay que preguntar',
      compensada: 'Dolor, cansancio, mareo, palpitaciones, malestar digestivo o debilidad desde hace meses. Muchos estudios, varios médicos y la sensación de que nadie le cree.',
      descompensada: '¿Qué otras molestias tiene? ¿Qué cree que es? ¿Qué le da más miedo? ¿Cuánto tiempo al día piensa en eso? ¿Qué dejó de hacer? ¿Qué hace para aliviarlo? ¿Se revisa el cuerpo o busca en internet? ¿Cómo va el sueño, el ánimo, el alcohol y las pastillas? ¿Ha pensado en morir?'
    },
    laboratorio: [
      { prueba: 'Estudios básicos según el síntoma', utilidad: 'No hay un perfil único. Se piden una vez, pensados y explicados antes: «lo más probable es que salgan normales».' },
      { prueba: 'Un dato de alarma', utilidad: 'Sangre en heces, fiebre, sudor nocturno, pérdida de peso: cambia el plan. Se estudia lo orgánico.' },
      { prueba: 'Estudios repetidos «para tranquilizar»', utilidad: 'No se recomiendan. La calma dura poco y aparecen hallazgos sin importancia que asustan.' }
    ],
    no_invasivos: [
      { metodo: 'Exploración física completa', interpretacion: 'Busca enfermedad y también signos positivos de función alterada. Repetirla de vez en cuando.', cutoff: 'Si el signo positivo no está, el diagnóstico tampoco' },
      { metodo: 'Signo de Hoover', interpretacion: 'La pierna débil recupera la fuerza cuando la persona empuja con la otra.', cutoff: 'Especificidad de 86 a 100 %' },
      { metodo: 'Video del evento', interpretacion: 'Un teléfono puede bastar para reconocer una crisis funcional. El video con electroencefalograma es la prueba de referencia.', cutoff: 'Debe grabar un evento habitual' }
    ],
    imagen: [
      { modalidad: 'Resonancia de encéfalo y columna', hallazgos: 'Razonable en la debilidad funcional de una pierna: busca otra enfermedad que coexista. Una resonancia normal no hace el diagnóstico.' },
      { modalidad: 'Hallazgos incidentales', hallazgos: 'Los discos gastados son lo común después de los 40 años. Explicarlos como lo que son.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Dos preguntas ordenan casi todo: <strong>¿la persona produce el síntoma a propósito?</strong> y, si es así, <strong>¿busca algo externo, como dinero o una incapacidad?</strong> Si no lo produce: síntomas somáticos, ansiedad por enfermedad o neurológico funcional. Si lo produce sin un beneficio externo claro: facticio. Si busca un beneficio externo: simulación, que <strong>no es una enfermedad mental</strong>.',
    escalas: [
      { nombre: '¿Síntomas somáticos o ansiedad por enfermedad? (calculadora disponible)', componentes: 'Cuánto molesta el síntoma · pensamientos, miedo o tiempo excesivos · 6 meses', formula: 'Síntoma que molesta + preocupación excesiva = síntomas somáticos. Sin síntoma, o muy leve = ansiedad por enfermedad.', interpretacion: 'Se puede tener una enfermedad médica y además uno de estos trastornos.' },
      { nombre: 'Crisis: ¿funcional o epiléptica? (calculadora disponible)', componentes: 'Duración · ojos · movimientos · recuerdo · respiración · confusión posterior', formula: 'Cuenta los datos que apuntan a cada lado. No es una escala validada.', interpretacion: 'Ningún signo decide solo. Cerca de 1 de cada 5 personas con crisis funcionales también tiene epilepsia.' },
      { nombre: 'Intensidad de la atención (calculadora disponible)', componentes: 'Alarmas · función · factores de mal curso', formula: 'Leve: explicar y dar cita. Moderada: citas fijas y plan. Grave: equipo y psicoterapia.', interpretacion: 'Resume la guía alemana de 2019 y Henningsen, 2018.' },
      { nombre: 'Cuestionarios: PHQ-15, SSS-8, SSD-12, Whitley', componentes: 'Carga de síntomas y miedo a la enfermedad', formula: 'Los llena la persona.', interpretacion: 'Miden cuánto, no hacen el diagnóstico. Solos, cuentan casos de más.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Qué es un síntoma funcional', color: '#5a6480',
      definicion: 'Un síntoma real que viene de un cambio en cómo funciona el cuerpo y en cómo el cerebro lee sus señales, no de una lesión que se vea.',
      fisiopatologia: 'El cerebro predice todo el tiempo cómo debe sentirse el cuerpo. Si espera dolor o debilidad con mucha fuerza, esa predicción pesa más que la señal real. El miedo, vigilar el cuerpo y dejar de moverse lo mantienen.',
      epidemiologia: 'Los tiene cerca de 10 % de la población. En consulta general, de 20 a 50 % de los pacientes.',
      factores_riesgo: ['Adversidad en la infancia: hasta 4 veces más probabilidad', 'Una infección, lesión o enfermedad reciente', 'Estrés en el trabajo o en la familia', 'Ansiedad o depresión', 'Herencia: explica hasta 30 %', 'Estudios y tratamientos innecesarios'],
      clinica: 'Dolor, cansancio, mareo, palpitaciones, diarrea, debilidad. <strong>El número de síntomas</strong> predice la discapacidad mejor que la intensidad de uno solo.',
      criterios_dx: 'No basta «no le encontré nada». Se reconoce por <strong>el patrón, los signos positivos y la forma de vivir el síntoma</strong>. Una enfermedad orgánica no lo descarta: las dos pueden coexistir.',
      laboratorio: 'Una evaluación inicial completa encuentra enfermedad orgánica en <strong>hasta 8 %</strong> de quienes llegan con esta etiqueta. Después de estudiarlos bien, el diagnóstico cambia solo en <strong>0.5 %</strong>.',
      dx_diferencial: 'Depresión, ansiedad, efectos de fármacos, hipotiroidismo, anemia, apnea del sueño, enfermedad autoinmune o cáncer en etapa temprana.',
      tx_medico: 'Creerle, explicar cómo ocurre el síntoma y ayudar a recuperar actividad. Lo activo (moverse, terapia) sirve más que lo pasivo (inyecciones, reposo).',
      tx_farmacologico: 'Solo como alivio temporal o para tratar depresión, ansiedad o ciertos dolores. <strong>Opioides, cannabis y benzodiazepinas no están indicados</strong> para síntomas puramente funcionales.',
      criterios_uci: 'Cualquier dato de alarma o ideas de suicidio.',
      criterios_tips: 'No decir «no tiene nada». Decir «lo que tiene es frecuente, tiene nombre y se puede tratar».',
      criterios_trasplante: 'Si no hay alarmas, cita en 2 a 4 semanas si la necesita.',
      pronostico: 'De 50 a 75 % mejora con el tiempo. De 10 a 30 % empeora.',
      algoritmo: ['Escuchar todos los síntomas', 'Explorar completo', '¿Alarmas?', 'Estudios una vez y pensados', '¿Signos positivos?', 'Explicar lo que sí tiene', 'Cita de control']
    },
    {
      nombre: 'La primera consulta', color: '#3d5a73',
      definicion: 'La visita que más cambia el curso: aquí la persona decide si le creen o si sigue buscando.',
      criterios_dx: 'Preguntar por <strong>el síntoma principal, los otros síntomas, cómo los vive, cuánto le limitan y qué hace para aliviarlos</strong>. Después, exploración física completa. Buscar desde el inicio alarmas y datos de mal curso.',
      laboratorio: 'Pedir solo lo que cambie la conducta y <strong>avisar antes que quizá salga normal</strong>. Revisar los estudios que ya trae antes de pedir otros.',
      clinica: 'Datos de mal curso: muchos síntomas, pensar siempre en lo peor, evitar actividades, depresión o ansiedad, no poder trabajar, mala relación con sus médicos.',
      dx_diferencial: 'El estrés reciente no prueba que el síntoma sea funcional, y su ausencia no lo descarta. Muchas personas dicen que no tienen estrés, y es verdad.',
      tx_medico: 'Dejar hablar sin interrumpir, explorar con cuidado, resumir lo que entendiste y explicar. Ir despacio ahorra consultas después.',
      tx_farmacologico: 'Revisar lo que toma: es común llegar con demasiados fármacos. <strong>Reducir con un plan opioides, gabapentinoides y benzodiazepinas</strong> que no ayudan.',
      criterios_uci: 'Sangre en heces, fiebre, pérdida de peso, déficit neurológico nuevo, ideas de suicidio.',
      criterios_tips: 'Dos preguntas que abren la consulta: «¿Qué cree usted que es?» y «¿Qué es lo que más le preocupa?».',
      criterios_trasplante: 'Citas fijas en el calendario, no solo «si se siente mal».',
      pronostico: 'Una explicación clara y tranquila mejora los síntomas y reduce consultas.',
      algoritmo: ['Todos los síntomas, no solo uno', 'Qué cree y qué teme', 'Qué dejó de hacer', 'Exploración completa', 'Alarmas y mal curso', 'Fármacos que sobran', 'Resumen y plan']
    },
    {
      nombre: 'Estudios: cuáles y cuándo parar', color: '#8c2e3a',
      definicion: 'La meta es descartar lo peligroso y saber si hay que actuar, no encontrar una causa para cada síntoma.',
      fisiopatologia: 'Cada estudio de más tiene un costo: hallazgos sin importancia, otra cirugía, más miedo. A eso se le llama daño causado por la atención médica.',
      factores_riesgo: ['Muchos médicos sin uno que coordine', 'Repetir estudios para calmar a la persona o al médico', 'Procedimientos invasivos sin indicación clara', 'No haber explicado los resultados previos'],
      clinica: '<strong>Alarmas</strong>: sangre en heces, fiebre, sudor nocturno, pérdida de peso, déficit neurológico, un síntoma nuevo distinto a los de siempre.',
      criterios_dx: 'Parar cuando ya se descartó lo grave y <strong>otro resultado no cambiaría la conducta</strong>. Volver a estudiar si aparece una alarma o un síntoma nuevo. Tener un trastorno funcional no protege de enfermar.',
      laboratorio: 'Según el síntoma y una sola vez. <strong>No repetir estudios, sobre todo invasivos, solo para tranquilizar</strong>. Explicar los hallazgos normales y los incidentales con palabras sencillas.',
      dx_diferencial: 'Enfermedades que tardan en mostrarse: esclerosis múltiple, lupus, enfermedad celíaca, insuficiencia suprarrenal, miastenia, porfiria, cáncer de ovario.',
      tx_medico: 'Si un estudio no hace falta, decirlo y explicar por qué. Un solo médico coordina y guarda la lista de lo que ya se hizo.',
      tx_farmacologico: 'No dar un fármaco «de prueba» para cerrar la consulta. Mejorar con él <strong>no confirma</strong> que hubiera una enfermedad orgánica: el efecto placebo es común.',
      criterios_uci: 'También alarma un síntoma que despierta de noche. Se estudia el mismo día o en pocos días, aunque la persona tenga un diagnóstico funcional previo.',
      criterios_tips: 'Antes de pedirlo, pregúntate: si sale normal, ¿qué haré?, y si sale alterado, ¿qué haré? Si la respuesta es igual, no lo pidas.',
      criterios_trasplante: 'Volver a explorar de vez en cuando para detectar algo nuevo.',
      pronostico: 'En una clínica de neurología, solo 4 de 1030 personas tuvieron otro diagnóstico neurológico que lo explicara mejor a los 18 meses.',
      algoritmo: ['¿Hay alarma? Estudiar', 'Revisar estudios previos', '¿Cambia la conducta? Pedirlo', 'Avisar que puede salir normal', 'Explicar el resultado', 'Parar', '¿Síntoma nuevo? Reevaluar']
    },
    {
      nombre: 'Trastorno de síntomas somáticos', color: '#6a5a86',
      definicion: 'Uno o más síntomas del cuerpo que molestan o limitan, más una preocupación desproporcionada por ellos, durante más de 6 meses.',
      fisiopatologia: 'Síntoma, miedo, revisar el cuerpo, más síntoma. Dejar de moverse baja la condición física y todo cuesta más.',
      epidemiologia: 'Cerca de 13 % en encuestas de población, una cifra <strong>inflada</strong> porque usa cuestionarios. Se espera más en consulta general y en especialidades.',
      factores_riesgo: ['Miedo a la salud y pensar en lo peor', 'Verse a sí mismo como «débil»', 'Conductas de enfermo: tomar medicinas, evitar', 'Depresión o ansiedad'],
      clinica: 'Dolor, cansancio, mareo o molestias digestivas. Consulta mucho y se siente mal atendido. En un estudio, pensaban en sus síntomas unas 4 horas al día.',
      criterios_dx: 'Tres partes: <strong>síntoma que molesta o limita</strong>; <strong>pensamientos, miedo o tiempo excesivos</strong> dedicados a él (basta uno); y <strong>más de 6 meses</strong>, aunque el síntoma cambie. <strong>Ya no pide que sea «inexplicable»</strong>: puede haber diabetes, cáncer o insuficiencia cardiaca y además este trastorno.',
      laboratorio: 'Ninguno lo confirma. Se estudia el síntoma. Los cuestionarios miden la carga, pero <strong>no hacen el diagnóstico</strong>.',
      dx_diferencial: 'Ansiedad por enfermedad (casi sin síntomas), pánico (ataques de minutos), depresión, ansiedad generalizada (preocupación por muchas cosas), fibromialgia, trastorno neurológico funcional.',
      tx_medico: 'Un médico de cabecera, citas fijas, metas pequeñas y actividad gradual. Terapia cognitivo-conductual si limita o dura.',
      tx_farmacologico: 'Un antidepresivo si hay <strong>depresión, ansiedad o dolor predominante</strong>. Para el síntoma solo, la evidencia es de calidad muy baja y dura hasta 12 semanas.',
      criterios_uci: 'Ideas de suicidio, no poder comer o levantarse, uso peligroso de fármacos.',
      criterios_tips: 'No confundir con «exagerado». Lo excesivo es el tiempo y el miedo, no el dolor.',
      criterios_trasplante: 'Medir la función, no el dolor: ¿volvió a trabajar, a caminar, a salir?',
      pronostico: 'En un grupo con mareo, 18 % ya no lo tenía al año. Pensar menos en lo peor se asoció a recuperarse.',
      algoritmo: ['¿Síntoma que limita?', '¿Miedo, ideas o tiempo excesivos?', '¿Más de 6 meses?', '¿Depresión o ansiedad?', 'Explicar', 'Citas fijas y actividad', 'Terapia si limita']
    },
    {
      nombre: 'Ansiedad por enfermedad', color: '#7a5a3a',
      definicion: 'Miedo intenso a tener o contraer una enfermedad grave, con síntomas muy leves o sin ellos, por 6 meses o más. Antes: hipocondría.',
      fisiopatologia: 'Interpreta sensaciones normales como peligro. Revisarse o buscar en internet calma por un rato y refuerza el miedo.',
      epidemiologia: 'De 2 a 13 % de la población tiene ansiedad por la salud en algún grado, y de 7 a 20 % de quienes acuden a consulta. Afecta por igual a hombres y mujeres.',
      factores_riesgo: ['Enfermedad en la infancia', 'Padres con mucho miedo a enfermar', 'Trauma en la infancia', 'Muerte o enfermedad de alguien cercano', 'Ansiedad generalizada o pánico'],
      clinica: 'Hay quien pide consultas y estudios una y otra vez, y quien <strong>evita al médico por miedo</strong>. En un estudio, 61 % alternaba entre las dos.',
      criterios_dx: 'Miedo a una enfermedad grave, <strong>síntomas ausentes o leves</strong>, alarma fácil por su salud, conductas excesivas (revisarse, buscar) o evitación, y 6 meses o más. Si el síntoma es moderado o intenso, se llama trastorno de síntomas somáticos.',
      laboratorio: 'Solo lo que corresponda a su edad y a sus factores de riesgo. <strong>Más estudios no quitan el miedo</strong>, y suelen ser contraproducentes.',
      dx_diferencial: 'Trastorno obsesivo compulsivo, ansiedad generalizada, pánico, depresión, delirio somático (convicción total, sin duda posible).',
      tx_medico: '<strong>Terapia cognitivo-conductual</strong>, en persona o por internet, con resultados parecidos. El beneficio se mantiene de 12 a 18 meses.',
      tx_farmacologico: 'Hay pocos estudios, todos en hipocondría: <strong>fluoxetina</strong>, sola o con terapia, y <strong>paroxetina</strong>. Ninguno con el diagnóstico actual.',
      criterios_uci: 'Ideas de suicidio. No darlas por «otra preocupación más».',
      criterios_tips: 'Acordar: «no pediremos más estudios por ahora; nos vemos en 3 semanas y me cuenta cómo le fue sin revisarse». A quien evita, asegurarle los tamizajes que le tocan.',
      criterios_trasplante: 'Citas fijas y cortas. Medir cuánto se revisa y cuánto busca en internet.',
      pronostico: 'Sin tratamiento suele durar años. En Suecia murieron más que la población general: <strong>1.7 veces más por cualquier causa y 4 veces más por suicidio</strong>.',
      algoritmo: ['¿Miedo a algo grave?', '¿Síntomas leves o ninguno?', '¿Busca o evita al médico?', 'Tamizajes que le tocan', 'Preguntar por depresión y suicidio', 'Terapia', 'Citas fijas']
    },
    {
      nombre: 'Debilidad funcional: el signo de Hoover', color: '#3f6b7a',
      figura: 'signo-hoover',
      definicion: 'Trastorno neurológico funcional con debilidad de un brazo o una pierna. La fuerza existe, pero no sale cuando la persona la intenta usar.',
      fisiopatologia: 'Falla la red que une la intención con el movimiento. Prestar atención lo empeora y distraerse lo mejora. No es voluntario: en resonancia funcional se ve distinto de fingir.',
      epidemiologia: 'Todas las formas juntas suman de 10 a 22 casos nuevos por 100 000 al año. Hay 3 mujeres por cada hombre. En unidades de ictus de Londres, 8 % de los ingresos por sospecha tenía un cuadro funcional.',
      factores_riesgo: ['Dolor, lesión o cirugía reciente', 'Migraña o ataque de pánico', 'Otra enfermedad neurológica: cerca de 20 %', 'Adversidad en la infancia, aunque muchos no la tienen'],
      clinica: 'Casi siempre de un lado y de inicio súbito. «Siento que la pierna no es mía». La arrastra detrás con el pie girado hacia afuera.',
      criterios_dx: '<strong>Hoover positivo</strong>: la extensión de la cadera es débil al pedirla y normal cuando empuja hacia arriba con la otra pierna. También el <strong>signo del abductor</strong>, la debilidad que cede de golpe (sin dolor) y arrastrar la pierna. El diagnóstico se apoya en estos signos, no en el estrés.',
      laboratorio: 'Resonancia de encéfalo y columna completa en la debilidad de una pierna, <strong>aunque los signos sean claros</strong>: busca otra enfermedad. Avisar que lo esperado es que salga normal.',
      dx_diferencial: 'Ictus, esclerosis múltiple, mielopatía, Guillain-Barré, miastenia. Hoover puede engañar con dolor de cadera, falta de comprensión o lesión del lóbulo parietal o del área motora suplementaria.',
      tx_medico: '<strong>Fisioterapia especializada</strong>: movimientos automáticos, música, caminar hacia atrás o en banda, poca ayuda con las manos. Con un programa intensivo de 5 días, 72 % mejoró, contra 28 % con fisioterapia habitual.',
      tx_farmacologico: 'Ningún fármaco trata la debilidad funcional. Se tratan <strong>migraña, dolor, depresión o ansiedad</strong> si existen.',
      criterios_uci: 'Debilidad súbita: <strong>activar código ictus primero</strong>. Hoover se busca sin retrasar la imagen ni el tratamiento.',
      criterios_tips: 'Enseñarle su propio Hoover: «¿vio que la pierna empujó con fuerza? El cable está bien; falla la señal».',
      criterios_trasplante: 'Cita de control siempre: comprobar qué entendió antes de enviarlo a fisioterapia.',
      pronostico: 'Más de un tercio sigue con síntomas en la mayoría de los estudios. Empezar pronto ayuda.',
      algoritmo: ['¿Inicio súbito? Código ictus', 'Fuerza a petición', 'Hoover y abductor', 'Marcha, también hacia atrás', 'Imagen si hace falta', 'Mostrarle el signo', 'Fisioterapia especializada']
    },
    {
      nombre: 'Crisis funcionales: parecen epilepsia', color: '#9a4a3a',
      figura: 'crisis-comparadas',
      definicion: 'Episodios de movimientos o desconexión que parecen epilepsia o síncope, sin descarga eléctrica anormal en el cerebro. No son fingidos.',
      fisiopatologia: 'Sensación desagradable que crece, parecida al pánico, y el cerebro se «desconecta». Con el tiempo se vuelve un reflejo que aparece incluso en reposo.',
      epidemiologia: 'Cerca de 20 % también tiene epilepsia. Es frecuente llegar con antiepilépticos que no necesita.',
      factores_riesgo: ['Epilepsia', 'Pánico, depresión o estrés postraumático', 'Discapacidad intelectual', 'Despertar de una anestesia'],
      clinica: 'Un tercio parece síncope: cae y queda inmóvil con los ojos cerrados más de un minuto.',
      criterios_dx: 'A favor de funcional: <strong>ojos cerrados, más de 90 segundos, intensidad que sube y baja, cabeza o cuerpo de lado a lado, movimientos desincronizados, llanto y recordar el evento</strong>. A favor de epilepsia: <strong>confusión posterior y respiración ruidosa</strong>. Orinarse o lastimarse no distingue bien. Se confirma con video y electroencefalograma.',
      laboratorio: '<strong>Video con electroencefalograma</strong> de un evento habitual. Un electroencefalograma normal entre crisis no aclara nada, y en la epilepsia frontal puede ser normal durante la crisis.',
      dx_diferencial: 'Epilepsia (sobre todo frontal), síncope, arritmia, hipoglucemia, pánico, parasomnias.',
      tx_medico: 'Explicar el diagnóstico: cerca de la mitad reduce o deja de tener crisis. Reconocer el aviso, enfocar la atención en el entorno y <strong>terapia cognitivo-conductual</strong>. Plan por escrito para la escuela o el trabajo.',
      tx_farmacologico: '<strong>Retirar los antiepilépticos si no hay epilepsia</strong>, con neurología. Tratarlas como estado epiléptico puede hacer daño. Sertralina no fue mejor que placebo para reducirlas.',
      criterios_uci: 'Si no está claro, se maneja como epiléptica hasta saber. Una crisis larga con baja oxigenación, embarazo, fiebre o hipoglucemia no se atribuye a causa funcional.',
      criterios_tips: 'Mejorar con un antiepiléptico no prueba epilepsia: 40 % de las personas con crisis funcionales también dijo mejorar.',
      criterios_trasplante: 'Pedir a la familia que grabe un evento. Anotar en el expediente cómo son sus crisis, para el próximo médico de urgencias.',
      pronostico: 'El ensayo más grande no redujo el número de crisis a los 12 meses, pero sí mejoró la calidad de vida y el funcionamiento.',
      algoritmo: ['Glucosa, oxígeno, vía aérea', 'Mirar ojos, duración, movimientos', '¿Dudas? Tratar como epiléptica', 'Video con electroencefalograma', 'Explicar el diagnóstico', 'Retirar lo que no necesita', 'Terapia']
    },
    {
      nombre: 'Temblor, mareo y memoria funcionales', color: '#4f6b52',
      definicion: 'Otras formas del trastorno neurológico funcional. Cada una tiene su propio signo positivo.',
      fisiopatologia: 'La atención puesta en el cuerpo interfiere con lo que antes era automático: como pensar en cada pie al subir una escalera.',
      epidemiologia: 'En clínicas de memoria, hasta 24 % puede tener un trastorno cognitivo funcional.',
      factores_riesgo: ['Vértigo, caída o golpe en la cabeza reciente', 'Migraña', 'Miedo a la demencia', 'Fármacos que afectan la atención'],
      clinica: '<strong>Distonía funcional</strong>: pie torcido hacia adentro o dedos doblados, fijos desde el inicio. <strong>Mareo persistente</strong>: no gira; empeora de pie, al moverse y en lugares con mucho estímulo visual.',
      criterios_dx: '<strong>Temblor</strong>: cambia de ritmo o se detiene cuando copia otro ritmo con la mano sana. <strong>Memoria</strong>: cuenta sus olvidos con mucho detalle, llega solo a la consulta y su vida diaria no concuerda con la prueba.',
      laboratorio: 'Dirigido a lo que se parece: TSH y fármacos en el temblor; en la memoria, buscar <strong>causas tratables, como fármacos, apnea del sueño o depresión</strong>.',
      dx_diferencial: 'Parkinson (puede empezar con temblor funcional encima), temblor esencial, vértigo posicional, enfermedad vestibular, Alzheimer, depresión.',
      tx_medico: 'Temblor: fisioterapia con distracción. Mareo: rehabilitación vestibular suave y gradual. Memoria: explicar que olvidar es normal, y tratar ánimo y sueño.',
      tx_farmacologico: 'En el mareo persistente hay evidencia inicial a favor de los <strong>ISRS o IRSN</strong>, incluso sin depresión. En temblor y memoria, ninguno. Quitar los que empeoran la memoria.',
      criterios_uci: 'Inicio súbito con déficit neurológico, marcha imposible o dolor de cabeza intenso: imagen urgente.',
      criterios_tips: 'Un cuadro raro no es un cuadro funcional. Sin signo positivo, se dice «todavía no lo sé» y se vuelve a ver.',
      criterios_trasplante: 'Volver a explorar en meses: otra enfermedad puede hacerse visible.',
      pronostico: 'Variable. Dura más si pasó mucho tiempo sin diagnóstico.',
      algoritmo: ['¿Qué síntoma?', 'Buscar su signo positivo', 'Fármacos y sueño', 'Estudio dirigido', 'Rehabilitación específica', 'Reevaluar']
    },
    {
      nombre: 'Trastorno facticio', color: '#8c3a4a',
      figura: 'a-proposito',
      definicion: 'La persona inventa, exagera o se provoca una enfermedad a escondidas, sin un beneficio externo que lo explique. Es un trastorno mental y puede ser mortal.',
      fisiopatologia: 'No se conoce la causa. Se piensa en trauma temprano y en la necesidad de recibir cuidado. <strong>Lo que hace es consciente; por qué lo hace, casi nunca</strong>.',
      epidemiologia: 'Cerca de 1 % en poblaciones clínicas. Lo más frecuente es una mujer joven. El caso de película, que va de hospital en hospital, es solo 10 %. De 22 a 66 % tiene formación sanitaria.',
      factores_riesgo: ['Trabajo en salud', 'Trauma, abandono o pérdidas tempranas', 'Trastorno de personalidad, de alimentación o adicción', 'Muchas hospitalizaciones en la infancia'],
      clinica: 'Heridas que no cierran, anemia que va y viene, fiebre sin causa, hipoglucemia. Empeora justo antes del alta. Insiste en procedimientos invasivos y no deja hablar con la familia.',
      criterios_dx: 'Hace falta <strong>evidencia de engaño</strong> y que no lo explique un beneficio externo. Señales fuertes: resultados imposibles o contradictorios, bacterias inusuales en una herida, jeringas o fármacos escondidos, alguien que lo vio. <strong>Ninguna señal lo prueba por sí sola</strong>.',
      laboratorio: 'Buscar <strong>resultados que se contradicen</strong>: anemia que cambia sin explicación, flora fecal en una herida, niveles de un fármaco que nadie indicó.',
      dx_diferencial: 'Enfermedad rara todavía sin diagnóstico, trastorno funcional, simulación, autolesión abierta, psicosis. De 20 a 68 % tiene además una enfermedad real.',
      tx_medico: 'Reunión de todo el equipo y una sola postura. Hablar en privado, sin acusar ni exigir una confesión, ofreciendo seguir atendiéndolo. Psiquiatría pronto.',
      tx_farmacologico: 'Ninguno lo trata. <strong>No dar opioides, benzodiazepinas ni cirugías sin una indicación comprobada</strong>.',
      criterios_uci: 'Sepsis, hipoglucemia, sangrado o intoxicación provocados. Cerca de 14 % tiene ideas de suicidio.',
      criterios_tips: 'Hipoglucemia con insulina alta y péptido C bajo: insulina inyectada. No revisar sus pertenencias sin permiso; pedir apoyo al comité de ética o al área legal.',
      criterios_trasplante: 'Un médico fijo y un plan escrito. Cuidado menos invasivo, no abandono.',
      pronostico: 'En un estudio de 93 personas, se habló con 71 y solo 16 lo admitieron. Muchos lo niegan, pero dejan de hacerlo.',
      algoritmo: ['Datos que no cuadran', 'Buscar enfermedad real', 'Reunir al equipo', 'Frenar lo invasivo', 'Hablar sin acusar', 'Psiquiatría y suicidio', 'Seguir atendiendo']
    },
    {
      nombre: 'Simulación: no es una enfermedad', color: '#5b5b66',
      definicion: 'Fingir o exagerar a propósito para obtener algo concreto: una incapacidad, dinero, fármacos o evitar la cárcel. Es una conducta, no un diagnóstico psiquiátrico.',
      epidemiologia: 'Predomina en seguros, juicios, trámites laborales y servicio militar. En la consulta habitual, fingir es raro.',
      factores_riesgo: ['Trámite legal o de pensión abierto', 'Lo que cuenta no concuerda con lo que se observa', 'No coopera con el estudio ni con el tratamiento', 'Pide un fármaco específico'],
      clinica: 'El problema suele desaparecer cuando cree que nadie lo ve. Rara vez se hace daño, y si lo hace es leve.',
      criterios_dx: 'Dos cosas juntas: <strong>engaño intencional y un beneficio externo claro</strong>. Tener un juicio abierto no lo prueba: las personas con enfermedades reales también demandan. Hoover o distraer un temblor <strong>no detectan simulación</strong>; detectan un trastorno funcional.',
      laboratorio: 'Los hallazgos suelen ser <strong>normales, o leves en quien exagera</strong>. No hay una prueba que la confirme.',
      dx_diferencial: 'Trastorno facticio (sin beneficio externo claro), trastorno funcional (no es a propósito), dependencia de opioides, enfermedad real mal estudiada.',
      tx_medico: 'Describir hechos en el expediente («camina sin apoyo al salir»), no intenciones. Decir con calma qué se encontró y qué no se va a indicar, incluido el fármaco que pide si no lo necesita.',
      criterios_uci: 'Amenaza de suicidio: se valora en serio, aunque se sospeche simulación.',
      criterios_tips: 'Escribir «simulador» en el expediente es una acusación grave y difícil de borrar. Basta con los hallazgos.',
      criterios_trasplante: 'La incapacidad se decide por lo que puede y no puede hacer, con hallazgos objetivos.',
      pronostico: 'Suele terminar cuando se resuelve el trámite.',
      algoritmo: ['¿Hay beneficio externo?', '¿Hay engaño comprobado?', 'Descartar enfermedad y trastorno funcional', 'Describir hechos', 'No indicar lo que no toca']
    },
    {
      nombre: 'Cómo explicar el diagnóstico', color: '#3f6b52',
      definicion: 'Explicar bien es el primer tratamiento. Se dice lo que tiene, no solo lo que no tiene.',
      fisiopatologia: 'Lo que la persona espera cambia lo que siente. Una explicación que quita miedo modifica el síntoma.',
      criterios_dx: 'Seis pasos: <strong>darle nombre, decir que es frecuente, decir que le crees, mostrar cómo lo supiste, explicar cómo ocurre y decir que hay tratamiento</strong>. Mencionarlo desde que se sospecha, no al final de todos los estudios.',
      laboratorio: 'Enseñar los resultados y qué significan. Los hallazgos sin importancia se explican como <strong>cambios propios de la edad</strong>, no como enfermedad.',
      clinica: '<strong>Ayuda</strong>: «es un problema de programa, no de máquina». «Es como un piano desafinado». <strong>Daña</strong>: «no tiene nada», «es psicológico», «está en su cabeza», «son sus nervios».',
      dx_diferencial: 'Que no acepte el diagnóstico no lo invalida. Tampoco lo confirma. Preguntar qué parte no le convence.',
      tx_medico: 'Hablar del estrés como algo que <strong>puede aumentar</strong> el síntoma, no como «la causa». Invitar a la familia. Dar la explicación por escrito.',
      tx_farmacologico: 'Si se indica un fármaco, decir para qué es: ánimo, dolor o sueño. <strong>Empezar con dosis bajas y subir despacio</strong>, avisando efectos: el miedo a un fármaco también da síntomas.',
      criterios_uci: 'Si durante la explicación habla de morir, se cambia de tema: primero el riesgo.',
      criterios_tips: 'Terminar con: «cuénteme con sus palabras qué entendió».',
      criterios_trasplante: 'Segunda cita para dudas, antes de enviar a terapia. Una hoja o una página web no reemplazan esa cita.',
      pronostico: 'En adolescentes, cuando la familia aceptó el diagnóstico, la recuperación completa fue casi 20 veces más probable.',
      algoritmo: ['Nombre', 'Es frecuente', 'Le creo', 'Así lo supe', 'Así ocurre', 'Tiene tratamiento', '¿Qué entendió?']
    },
    {
      nombre: 'Plan según la gravedad', color: '#4a6b8a',
      definicion: 'Tres niveles. Se sube de nivel cuando el síntoma dura o limita, y lo del nivel anterior se mantiene.',
      criterios_dx: '<strong>Leve</strong>: pocos síntomas y vida casi normal. <strong>Moderado</strong>: dura, limita o hay varios síntomas. <strong>Grave</strong>: no puede trabajar ni hacer su vida, varios sistemas, otro trastorno mental o conflicto constante con sus médicos.',
      laboratorio: 'En todos los niveles, pensar primero <strong>en qué cambia el resultado</strong>. En el moderado se revisan a la vez lo físico y lo psicosocial.',
      clinica: 'Buen pronóstico: sigue activa, tiene apoyo, confía en su médico y no hay depresión.',
      dx_diferencial: 'Si no avanza, revisar: ¿depresión, trauma, violencia en casa, alcohol, apnea del sueño, un litigio, un diagnóstico equivocado?',
      tx_medico: '<strong>Leve</strong>: explicar, ejercicio, sueño y cita en 2 a 4 semanas si hace falta. <strong>Moderado</strong>: citas fijas, metas pequeñas, actividad gradual y autoayuda. <strong>Grave</strong>: equipo con psicoterapia, fisioterapia y un médico que coordine.',
      tx_farmacologico: 'Analgésico simple u otro alivio <strong>por tiempo corto</strong> y con fecha para suspender. Antidepresivo solo si predomina el dolor o hay depresión.',
      criterios_uci: 'Desnutrición, inmovilidad, autolesión, o riesgo por tratamientos sin indicación.',
      criterios_tips: 'Actividad por tiempo, no por dolor: 10 minutos diarios, y cada semana un poco más. Evita el ciclo de hacer de más y caer en cama.',
      criterios_trasplante: 'Enviar a psicoterapia <strong>y además</strong> dar cita contigo. Si no, se siente como un abandono.',
      pronostico: 'La meta es recuperar la vida, no llegar a cero síntomas.',
      algoritmo: ['Alarmas primero', '¿Cuánto limita?', 'Leve: explicar', 'Moderado: citas fijas y metas', 'Grave: equipo', '¿No avanza? Buscar qué falta']
    },
    {
      nombre: 'Psicoterapia y rehabilitación', color: '#56704a',
      definicion: 'Lo que más ayuda cuando el síntoma dura o limita. Empieza por el cuerpo, no por la infancia.',
      fisiopatologia: 'Actúa sobre lo que mantiene el síntoma: miedo, evitación, vigilar el cuerpo, falta de movimiento.',
      criterios_dx: 'Indicada si hay <strong>mucha limitación, estrés importante, depresión o ansiedad, una explicación que la perjudica, o conflicto repetido con sus médicos</strong>. No se necesita que la persona crea que su problema es «psicológico».',
      clinica: 'Terapia cognitivo-conductual, psicodinámica o hipnosis: todas tienen respaldo. El efecto es de pequeño a mediano.',
      dx_diferencial: 'Señales de que aún no es el momento: duda por completo del diagnóstico, consumo activo de sustancias, psicosis o suicidio agudos. Se atiende eso primero.',
      tx_medico: '<strong>Síntomas somáticos y ansiedad por enfermedad</strong>: terapia cognitivo-conductual. <strong>Debilidad, marcha y temblor</strong>: fisioterapia especializada. <strong>Crisis</strong>: psicoterapia, de 12 a 15 sesiones. <strong>Voz y deglución</strong>: terapia de lenguaje. <strong>Vida diaria</strong>: terapia ocupacional.',
      tx_farmacologico: 'No sustituye a la terapia. Tratar <strong>depresión, pánico o estrés postraumático</strong> puede ser necesario para que la aproveche.',
      criterios_uci: 'Riesgo de suicidio durante la terapia: valoración el mismo día.',
      criterios_tips: 'Forma de proponerla: «no lo envío porque crea que lo imagina; esta terapia le enseña al cerebro a leer mejor las señales».',
      criterios_trasplante: 'Regreso gradual al trabajo o la escuela, con ajustes, mejor que una incapacidad sin fecha.',
      pronostico: 'La motivación importa: una conversación previa para reforzarla mejoró la asistencia y las crisis en un ensayo.',
      algoritmo: ['¿Entiende el diagnóstico?', '¿Qué limita más?', 'Terapia según el síntoma', 'Metas de función', 'Regreso gradual', 'Cita con su médico']
    },
    {
      nombre: 'Fármacos: poco y con una meta', color: '#8a6a2e',
      definicion: 'Ningún fármaco cura estos trastornos. Sirven para lo que los acompaña o para aliviar por un tiempo.',
      fisiopatologia: 'Los efectos adversos pueden aumentar los síntomas en quien ya vigila su cuerpo.',
      epidemiologia: 'En los ensayos con antidepresivos, de 0 a 32 % los dejó por efectos adversos.',
      factores_riesgo: ['Muchos fármacos a la vez', 'Un fármaco nuevo para cada síntoma', 'Subir la dosis muy rápido', 'Dependencia de opioides o benzodiazepinas'],
      clinica: 'Preguntar qué toma sin receta: analgésicos diarios, suplementos, hierbas, pastillas para dormir.',
      criterios_dx: 'Antes de recetar, escribir <strong>qué síntoma se quiere mejorar y cuándo se revisa</strong>. Los antidepresivos nuevos mejoraron los síntomas a corto plazo, con evidencia de <strong>calidad muy baja</strong>. Los tricíclicos no superaron al placebo en síntomas en general.',
      dx_diferencial: 'Mareo, cansancio, náusea o temblor pueden ser efectos de lo que ya toma, o de haberlo suspendido de golpe.',
      tx_medico: 'Quitar es también tratar. Un cambio a la vez, con fecha y con explicación.',
      tx_farmacologico: '<strong>Sí</strong>: tratar depresión, ansiedad, migraña o un dolor específico, como fibromialgia, según su propia guía. <strong>No</strong>: opioides, cannabis ni benzodiazepinas. Antipsicóticos, solo en crisis o si hay otra indicación.',
      criterios_uci: 'Retirar de golpe una benzodiazepina puede causar convulsiones. Dejar opioides de golpe, abstinencia.',
      criterios_tips: 'Las fuentes de este tema no traen dosis. Las de depresión y ansiedad están en «Depresión y ansiedad», y las de fibromialgia en su tema.',
      criterios_trasplante: 'Revisar en la fecha acordada. Si no ayudó, retirarlo; no sumar otro.',
      pronostico: 'Los ensayos duraron de 2 a 12 semanas. No se sabe qué pasa después.',
      algoritmo: ['¿Qué toma ya?', '¿Qué sobra?', '¿Depresión, ansiedad, migraña?', 'Una meta y una fecha', 'Dosis baja y lenta', 'Si no ayuda, retirar']
    },
    {
      nombre: 'Suicidio y seguimiento', color: '#8c2e3a',
      definicion: 'Sufrir años sin que nadie le crea es peligroso. Por eso se pregunta por el suicidio aunque la consulta sea por dolor o mareo.',
      fisiopatologia: 'Dolor, depresión, aislamiento, pérdida del trabajo y rechazo médico se acumulan.',
      epidemiologia: 'Con síntomas funcionales, de 24 a 34 % ha tenido ideas de suicidio y de 13 a 18 % ya lo intentó alguna vez.',
      factores_riesgo: ['Depresión o ansiedad', 'Intento previo', 'Dolor persistente', 'Alcohol, opioides o sedantes', 'Haber sido hospitalizado', 'Ansiedad intensa por la salud'],
      clinica: 'Desesperanza: «si nadie puede ayudarme, ¿para qué sigo?».',
      criterios_dx: 'Preguntar con palabras directas por <strong>ideas, plan, intención e intentos previos</strong>. No lo provoca. Buscar depresión en todos.',
      laboratorio: 'Ninguno mide el riesgo. Si pudo tomar una sobredosis: <strong>glucosa, electrocardiograma y paracetamol</strong>.',
      dx_diferencial: 'Miedo a morir y deseo de morir pueden coexistir: la persona con hipocondría también se suicida.',
      tx_medico: 'Con intención o plan: no dejarla sola, retirar medios peligrosos y psiquiatría hoy. Sin intención: plan de seguridad escrito y cita en días.',
      tx_farmacologico: 'Tratar la depresión. <strong>Recetar pocas tabletas</strong> y revisar lo que tiene guardado en casa.',
      criterios_uci: 'Intención, plan o intento reciente.',
      criterios_tips: 'Despedir a alguien con «no tiene nada, ya no venga» puede ser el momento de más riesgo. Línea de la Vida: 800 911 2000.',
      criterios_trasplante: 'En cada cita: función, ánimo, fármacos, alarmas nuevas e ideas de suicidio.',
      pronostico: 'Los síntomas funcionales no acortan la vida por sí mismos. La hipocondría sí se asoció a más muertes, muchas de ellas prevenibles.',
      algoritmo: ['Preguntar directo', '¿Plan o intención?', 'Sí: no dejarla sola', 'No: plan de seguridad', 'Tratar depresión', 'Cita en días']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres preguntas en cada visita: ¿qué pudo hacer desde la última vez?, ¿hay algo nuevo o distinto?, ¿cómo está su ánimo?',
    parametros: [
      'Función: trabajo, escuela, caminar, salir',
      'Síntoma nuevo o dato de alarma',
      'Exploración física breve, repetida de vez en cuando',
      'Fármacos: qué se quitó y qué se puede quitar',
      'Visitas a urgencias y estudios hechos en otro lugar',
      'Asistencia a terapia o fisioterapia',
      'Depresión, alcohol, sueño',
      'Ideas de suicidio'
    ],
    criterios_uci_general: 'Déficit neurológico súbito, crisis que no cede, alarma orgánica, ideas de suicidio con plan o intención.',
    criterios_tips_general: 'Referir: a neurología, toda sospecha de trastorno neurológico funcional; a salud mental, si limita, dura o hay depresión; a psiquiatría pronto, si se sospecha trastorno facticio.',
    criterios_trasplante_general: 'Una recaída no obliga a repetir todos los estudios. Explorar, buscar alarmas, preguntar qué cambió y retomar lo que funcionó.',
    prevencion: '<strong>Hablar bien desde el inicio</strong>: nunca «no tiene nada». <strong>No dañar</strong>: ni estudios repetidos ni cirugías sin indicación. <strong>Un médico que coordine</strong>. <strong>Actividad temprana</strong> después de una lesión o infección, no reposo largo.'
  }
};

export const compCites = {
  'Qué es un síntoma funcional': { definicion: [1, 2], fisiopatologia: [1], epidemiologia: [2], factores_riesgo: [1, 2], clinica: [1], criterios_dx: [1, 6], laboratorio: [1], tx_medico: [1, 2], tx_farmacologico: [2], criterios_trasplante: [2], pronostico: [2] },
  'La primera consulta': { criterios_dx: [2], laboratorio: [2], clinica: [2], dx_diferencial: [4, 5, 6], tx_medico: [1, 2], tx_farmacologico: [5, 6], criterios_trasplante: [1, 2], pronostico: [2] },
  'Estudios: cuáles y cuándo parar': { definicion: [2], fisiopatologia: [2], clinica: [2], criterios_dx: [2, 5], laboratorio: [1, 2], tx_medico: [2], tx_farmacologico: [4, 6], criterios_trasplante: [2], pronostico: [6] },
  'Trastorno de síntomas somáticos': { definicion: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], dx_diferencial: [3], tx_medico: [1, 2], tx_farmacologico: [1, 2, 10], pronostico: [3] },
  'Ansiedad por enfermedad': { definicion: [7], fisiopatologia: [7], epidemiologia: [7], factores_riesgo: [7], clinica: [7], criterios_dx: [7], laboratorio: [8], tx_medico: [7], tx_farmacologico: [7], pronostico: [7, 8] },
  'Debilidad funcional: el signo de Hoover': { fisiopatologia: [4, 5, 6], epidemiologia: [4, 6], factores_riesgo: [5, 6], clinica: [4, 6], criterios_dx: [4, 6], laboratorio: [6], dx_diferencial: [4, 6], tx_medico: [4, 6], tx_farmacologico: [4, 6], criterios_trasplante: [6], pronostico: [5] },
  'Crisis funcionales: parecen epilepsia': { definicion: [4, 5], fisiopatologia: [6], epidemiologia: [5, 6], factores_riesgo: [4, 5, 6], clinica: [6], criterios_dx: [4, 5, 6], laboratorio: [4, 5, 6], tx_medico: [5], tx_farmacologico: [4, 5, 6], criterios_tips: [6], pronostico: [4, 6] },
  'Temblor, mareo y memoria funcionales': { fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [4, 5, 6], clinica: [5, 6], criterios_dx: [4, 6], laboratorio: [5], dx_diferencial: [6], tx_medico: [5, 6], tx_farmacologico: [5], criterios_tips: [6] },
  'Trastorno facticio': { definicion: [9], fisiopatologia: [9], epidemiologia: [9], factores_riesgo: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], dx_diferencial: [9], tx_medico: [9], tx_farmacologico: [9], criterios_uci: [9], pronostico: [9] },
  'Simulación: no es una enfermedad': { definicion: [9], epidemiologia: [6, 9], clinica: [9], criterios_dx: [6, 9], laboratorio: [9], dx_diferencial: [9] },
  'Cómo explicar el diagnóstico': { fisiopatologia: [1], criterios_dx: [4], laboratorio: [2], clinica: [4, 6], tx_medico: [2, 4, 6], tx_farmacologico: [4], criterios_tips: [6], criterios_trasplante: [5, 6], pronostico: [3] },
  'Plan según la gravedad': { criterios_dx: [1, 2], laboratorio: [2], clinica: [2], dx_diferencial: [1], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_uci: [2], criterios_trasplante: [1], pronostico: [1, 4] },
  'Psicoterapia y rehabilitación': { criterios_dx: [2], clinica: [2, 4], dx_diferencial: [4], tx_medico: [2, 4, 7], tx_farmacologico: [6], criterios_trasplante: [4], pronostico: [4] },
  'Fármacos: poco y con una meta': { fisiopatologia: [10], epidemiologia: [10], criterios_dx: [10], tx_farmacologico: [2], pronostico: [10] },
  'Suicidio y seguimiento': { epidemiologia: [2], criterios_dx: [11], laboratorio: [11], tx_medico: [12], tx_farmacologico: [12], pronostico: [2, 8] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'La pierna débil empuja con fuerza al levantar la otra', p: 'Signo de Hoover', desc: 'Debilidad funcional. No significa que finja.' },
  { s: 'Crisis de 6 minutos con los ojos cerrados', p: 'Crisis funcional probable', desc: 'En la epilepsia suelen estar abiertos. Confirmar con video y electroencefalograma.' },
  { s: 'El temblor cambia de ritmo al copiar otro ritmo', p: 'Temblor funcional', desc: 'Pedirle que toque con la mano sana el ritmo que le marcas.' },
  { s: 'Estudios normales, y el miedo vuelve en días', p: 'Ansiedad por enfermedad', desc: 'Otro estudio repite el ciclo.' },
  { s: 'La herida empeora la noche antes del alta', p: 'Pensar en trastorno facticio', desc: 'También buscar infección, isquemia y cuerpo extraño.' },
  { s: 'Trae una lista detallada de sus olvidos', p: 'Memoria funcional', desc: 'En la demencia suele ser la familia quien los cuenta.' },
  { s: 'Hoover positivo y además signo de Babinski', p: 'Dos enfermedades a la vez', desc: 'Un signo funcional no descarta la lesión. Resonancia ya.' }
];

export const escalaRefs = {
  '¿Síntomas somáticos o ansiedad por enfermedad? (calculadora disponible)': [3, 7],
  'Crisis: ¿funcional o epiléptica? (calculadora disponible)': [4, 5, 6],
  'Intensidad de la atención (calculadora disponible)': [1, 2],
  'Cuestionarios: PHQ-15, SSS-8, SSD-12, Whitley': [3, 7]
};
export const escalaCalc = {
  '¿Síntomas somáticos o ansiedad por enfermedad? (calculadora disponible)': 'somaticoTipo',
  'Crisis: ¿funcional o epiléptica? (calculadora disponible)': 'crisisFuncional',
  'Intensidad de la atención (calculadora disponible)': 'somaticoNivel'
};

export const compGroups = [
  { title: 'Reconocer sin dañar', items: ['Qué es un síntoma funcional', 'La primera consulta', 'Estudios: cuáles y cuándo parar'] },
  { title: 'Los cuadros', items: ['Trastorno de síntomas somáticos', 'Ansiedad por enfermedad', 'Debilidad funcional: el signo de Hoover', 'Crisis funcionales: parecen epilepsia', 'Temblor, mareo y memoria funcionales', 'Trastorno facticio', 'Simulación: no es una enfermedad'] },
  { title: 'Tratar', items: ['Cómo explicar el diagnóstico', 'Plan según la gravedad', 'Psicoterapia y rehabilitación', 'Fármacos: poco y con una meta', 'Suicidio y seguimiento'] }
];

export const complicacionesIntro = 'Quince fichas en tres grupos: reconocerlos sin dañar, los cuadros y cómo tratarlos. Si solo hay tiempo para una, «Cómo explicar el diagnóstico».';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Se diagnostican con la historia y con signos positivos, no por descarte. Los estudios sirven para no perder otra enfermedad.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Tipos y niveles' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Síntoma sin causa clara', color: '#5a6480', target: 'definicion' },
  branches: [
    { title: '¿Hay alarmas?', sub: 'Peso, fiebre, sangre, déficit', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Sí', sub: 'Estudiar lo orgánico', color: '#8c2e3a', target: 'diagnostico' },
      { title: 'No', sub: 'Estudios una vez', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: '¿Qué datos positivos hay?', sub: 'Miedo, signos, conducta', color: '#6a5a86', target: 'clasificacion', leaves: [
      { title: 'No es a propósito', sub: 'Somático, ansiedad, neurológico', color: '#3f6b7a', target: 'complicaciones' },
      { title: 'Es a propósito', sub: 'Facticio o simulación', color: '#8c3a4a', target: 'complicaciones' }
    ] },
    { title: 'Tratar', sub: 'Según cuánto limita', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Explicar', sub: 'Lo que sí tiene', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Activar', sub: 'Terapia y movimiento', color: '#56704a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 2], no_invasivos: [4, 5, 6], imagen: [6] };
export const clasificacionCite = [3, 7, 9];
export const seguimientoCite = [1, 2, 4, 6];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Tres figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab';
const caja = (x, y, w, h, t, s, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <text x="${x + w / 2}" y="${y + (s ? h / 2 - 4 : h / 2 + 5)}" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  ${s ? `<text x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${s}</text>` : ''}`;
const flecha = (x1, y1, x2, y2, c = 'var(--ink-dim)', w = 1.8) => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(0.5)} L${x2} ${y2} L${p(-0.5)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
};
// Persona acostada vista de lado: cabeza a la izquierda. `sana` es la altura a la que sube el pie de la pierna sana.
const acostada = (y, sana, color) => `
  <line x1="20" y1="${y + 34}" x2="460" y2="${y + 34}" stroke="var(--line)" stroke-width="3"/>
  <circle cx="58" cy="${y + 12}" r="17" fill="none" stroke="var(--ink)" stroke-width="3"/>
  <line x1="78" y1="${y + 18}" x2="216" y2="${y + 18}" stroke="var(--ink)" stroke-width="13" stroke-linecap="round" opacity="0.75"/>
  <line x1="216" y1="${y + 14}" x2="388" y2="${y + 14 - sana}" stroke="${AZUL}" stroke-width="9" stroke-linecap="round"/>
  <line x1="216" y1="${y + 23}" x2="396" y2="${y + 23}" stroke="${color}" stroke-width="9" stroke-linecap="round"/>`;
const fila = (i, dato, izq, der) => {
  const y = 50 + i * 40;
  return `
  ${i % 2 ? '' : `<rect x="4" y="${y}" width="472" height="40" fill="var(--line)" opacity="0.35"/>`}
  <text x="12" y="${y + 25}" font-size="13" font-weight="700" fill="var(--ink)">${dato}</text>
  <text x="222" y="${y + 25}" text-anchor="middle" font-size="13" fill="var(--ink)">${izq}</text>
  <text x="392" y="${y + 25}" text-anchor="middle" font-size="13" fill="var(--ink)">${der}</text>`;
};

export const figuras = {
  'signo-hoover': {
    titulo: 'Signo de Hoover, paso a paso',
    fuente: 'Bennett y colaboradores, 2021; Dworetzky y Baslet, 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 356" role="img" aria-labelledby="ho-title ho-desc">
      <title id="ho-title">Cómo se busca el signo de Hoover</title>
      <desc id="ho-desc">Persona acostada boca arriba, con tu mano bajo el talón débil. Paso 1: le pides empujar ese talón hacia abajo y casi no hay fuerza. Paso 2: le pides levantar la pierna sana contra tu resistencia, y el talón débil empuja con fuerza normal. Eso es Hoover positivo.</desc>
      <text x="12" y="22" font-size="14.5" font-weight="700" fill="var(--ink)">1. «Empuje el talón débil hacia abajo»</text>
      ${acostada(66, 0, ROJO)}
      <rect x="376" y="102" width="48" height="10" rx="5" fill="${AMBAR}"/>
      <text x="400" y="130" text-anchor="middle" font-size="13" fill="var(--ink-dim)">tu mano</text>
      <text x="230" y="130" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Casi no empuja</text>
      <line x1="12" y1="146" x2="468" y2="146" stroke="var(--line)" stroke-width="1.5"/>
      <text x="12" y="172" font-size="14.5" font-weight="700" fill="var(--ink)">2. «Levante la pierna sana», y tú la resistes</text>
      ${acostada(244, 44, ROJO)}
      ${flecha(386, 172, 386, 200, AMBAR, 3)}
      ${flecha(426, 248, 426, 277, ROJO, 4)}
      <rect x="376" y="280" width="48" height="10" rx="5" fill="${AMBAR}"/>
      <text x="292" y="222" text-anchor="middle" font-size="13" fill="var(--ink)">sana</text>
      <text x="456" y="266" text-anchor="middle" font-size="13" fill="var(--ink)">débil</text>
      <text x="230" y="306" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Ahora el talón débil empuja fuerte</text>
      <text x="240" y="334" text-anchor="middle" font-size="13.5" fill="var(--ink)">Hay fuerza: la debilidad es funcional</text>
    </svg>`
  },
  'crisis-comparadas': {
    titulo: 'Crisis funcional o epiléptica: qué mirar',
    fuente: 'Bennett y colaboradores, 2021; Dworetzky y Baslet, 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 372" role="img" aria-labelledby="cr-title cr-desc">
      <title id="cr-title">Datos que orientan a crisis funcional o a crisis epiléptica</title>
      <desc id="cr-desc">Funcional: ojos cerrados, más de 90 segundos, intensidad que sube y baja, cabeza de lado a lado, suele recordar, poca confusión después. Epiléptica: ojos abiertos, por lo general más corta, curso continuo, movimientos sincronizados, no recuerda, confusión y respiración ruidosa después. Orinarse o lastimarse no distingue.</desc>
      <rect x="138" y="6" width="168" height="38" rx="8" fill="${VERDE}" opacity="0.3" stroke="${VERDE}" stroke-width="2"/>
      <text x="222" y="30" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Funcional</text>
      <rect x="312" y="6" width="164" height="38" rx="8" fill="${ROJO}" opacity="0.3" stroke="${ROJO}" stroke-width="2"/>
      <text x="394" y="30" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">Epiléptica</text>
      ${fila(0, 'Ojos', 'cerrados', 'abiertos')}
      ${fila(1, 'Duración', 'más de 90 segundos', 'casi siempre menos')}
      ${fila(2, 'Intensidad', 'sube y baja', 'continua')}
      ${fila(3, 'Movimientos', 'de lado a lado', 'sincronizados')}
      ${fila(4, 'Recuerdo', 'puede recordar', 'no recuerda')}
      ${fila(5, 'Después', 'poca confusión', 'confusión, ronquido')}
      <text x="240" y="318" text-anchor="middle" font-size="13.5" fill="var(--ink)">Orinarse o lastimarse no distingue bien</text>
      <text x="240" y="342" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">Ningún dato decide solo. Puede tener las dos</text>
      <text x="240" y="364" text-anchor="middle" font-size="13" fill="var(--ink-dim)">Las crisis frontales pueden parecer funcionales</text>
    </svg>`
  },
  'a-proposito': {
    titulo: '¿Lo hace a propósito? ¿Para qué?',
    fuente: 'Hausteiner-Wiehle y Hungerer, 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 318" role="img" aria-labelledby="ap-title ap-desc">
      <title id="ap-title">Cómo separar trastorno funcional, facticio y simulación</title>
      <desc id="ap-desc">Primera pregunta: produce el síntoma a propósito. Si no, es un trastorno funcional, de síntomas somáticos o ansiedad por enfermedad. Si sí, segunda pregunta: hay un beneficio externo claro. Si no, trastorno facticio. Si sí, simulación.</desc>
      ${caja(110, 6, 260, 46, '¿Produce el síntoma a propósito?', '', AMBAR)}
      ${flecha(180, 54, 104, 92)}
      ${flecha(300, 54, 352, 92)}
      <text x="112" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">No</text>
      <text x="350" y="74" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Sí</text>
      <rect x="6" y="96" width="196" height="112" rx="8" fill="${VERDE}" opacity="0.2" stroke="${VERDE}" stroke-width="2"/>
      <text x="104" y="124" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">No finge</text>
      <text x="104" y="148" text-anchor="middle" font-size="13" fill="var(--ink)">Síntomas somáticos</text>
      <text x="104" y="170" text-anchor="middle" font-size="13" fill="var(--ink)">Ansiedad por enfermedad</text>
      <text x="104" y="192" text-anchor="middle" font-size="13" fill="var(--ink)">Neurológico funcional</text>
      ${caja(224, 96, 250, 46, '¿Hay un beneficio externo?', '', AMBAR)}
      ${flecha(300, 144, 284, 222)}
      ${flecha(390, 144, 408, 222)}
      <text x="272" y="180" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">No</text>
      <text x="420" y="180" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Sí</text>
      ${caja(206, 226, 136, 56, 'Facticio', 'enfermedad mental', ROJO)}
      ${caja(350, 226, 124, 56, 'Simulación', 'no es enfermedad', AZUL)}
      <text x="240" y="308" text-anchor="middle" font-size="13.5" fill="var(--ink)">Lo más frecuente, por mucho, es que no finja</text>
    </svg>`
  }
};
