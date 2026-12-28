// topics/tanatologia-duelo/content.js - El final visto por quien muere, el duelo de quien se queda y cómo acompañarlos.
// Los síntomas de los últimos días están en `sintomas-final-vida`; cómo avisar una muerte, en `malas-noticias`; el riesgo suicida,
// en `sueno-adicciones-suicidio`.
// Fuentes (los números son los de bibliografia[]):
//   Texto o pasajes: [1], [2], [4], [5], [7], [8], [11], [12], [13], [14], [18], [19], [20] y [21].
//   Resumen: [3], [6], [9], [10], [15], [16], [17], [22] y [23].
// Avisos sobre las fuentes:
//   - El DSM-5-TR y la CIE-11 no se leyeron en su texto original: los plazos (12 y 6 meses) vienen de [2]. El DSM-5-TR pide además un
//     número mínimo de síntomas que ninguna fuente leída detalla; por eso la ficha no lo da.
//   - La versión mexicana de la PG-13-R [4] no tiene punto de corte. El de 30 es de la escala original y no se debe trasladar.
//   - Las recomendaciones de seguimiento [7] vienen de guías de países de altos ingresos, casi todas de calidad baja o aceptable.
//   - [1] usa el término «duelo complicado», anterior al diagnóstico actual.
//   - Las frases en español son propuesta del autor. No son citas.

export const meta = {
  id: 'tanatologia-duelo',
  titulo: 'Tanatología y duelo',
  accent: '#5a4a7d'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>tanatología</strong> estudia el proceso de morir y lo que vive quien se queda.</p>
<p style="margin:0 0 14px;">El <strong>duelo</strong> es la respuesta a la muerte de alguien importante. Duele, va y viene, y <strong>no es una enfermedad</strong>. La mayoría sale adelante con su familia, sus amigos y tiempo.</p>
<p style="margin:0;">Tu trabajo es acompañar bien a todos y reconocer a los pocos que necesitan tratamiento.</p>`;
export const definicionCite = [1, 7];

export const bibliografia = [
  'Zisook S, Shear K. Grief and bereavement: what psychiatrists need to know. World Psychiatry. 2009;8(2):67-74. doi:10.1002/j.2051-5545.2009.tb00217.x',
  'Manevich A, Prigerson HG, Killikelly C. Prolonged grief disorder as a public health priority: addressing knowledge gaps and barriers to clinical integration. EClinicalMedicine. 2026;102:104332. doi:10.1016/j.eclinm.2026.104332',
  'Nafarieh K, Krüger S, Deutscher K, Schreiter S, Mundt AP, Jung A, et al. The prevalence of prolonged grief disorder according to the international classification of diseases 11: a scoping review. Eur Arch Psychiatry Clin Neurosci. 2026;276(5):2239-2250. doi:10.1007/s00406-025-02046-4',
  'Sánchez-Román S, Balderas-Pliego M, Olivera-Aguilar M, Balderas-Ramírez MT, Galindo-Vázquez O, Ramos-Lopez WA, et al. Validation of an assessment of prolonged grief disorder among Mexican mourners. Palliat Support Care. 2026;24:e86. doi:10.1017/s1478951526102041',
  'LaPlante CD, Saviano SC, Hardt MM, Pain K, Kolla S, Lee C, et al. Pharmacological treatment of bereavement-related distress: a systematic review. Eur J Psychotraumatol. 2026;17(1):2748196. doi:10.1080/20008066.2026.2748196',
  'Shear MK, Reynolds CF, Simon NM, Zisook S, Wang Y, Mauro C, et al. Optimizing Treatment of Complicated Grief: A Randomized Clinical Trial. JAMA Psychiatry. 2016;73(7):685-694. doi:10.1001/jamapsychiatry.2016.0892',
  'Coelho A, Albuquerque S, Neto DD. Bereavement support guidelines for caregivers in palliative care: a scoping review. Front Psychol. 2025;16:1541783. doi:10.3389/fpsyg.2025.1541783',
  'Wu Q, Zhang J, Xu L, Ma X, Liu B, Li X. Application of the dual process model in end-of-life and bereavement interventions: a scoping review. Front Public Health. 2026;14:1943201. doi:10.3389/fpubh.2026.1943201',
  'Sanderson EAM, Humphreys S, Walker F, Harris D, Carduff E, McPeake J, et al. Risk factors for complicated grief among family members bereaved in intensive care unit settings: A systematic review. PLoS One. 2022;17(3):e0264971. doi:10.1371/journal.pone.0264971',
  'Showler L, Rait L, Chan M, Tondello M, George A, Tascone B, et al. Communication with bereaved family members after death in the ICU: the CATHARTIC randomised clinical trial. Crit Care Resusc. 2022;24(2):116-127. doi:10.51893/2022.2.oa2',
  'Foran S, Rukh M, Knapp A, O\'Brien JM, Brons C, Glessman J, et al. Bereavement interventions for families in the ICU: a scoping review informed by a core outcome set. Ann Intensive Care. 2025;15(1):146. doi:10.1186/s13613-025-01557-6',
  'Soetioso VB, Fithriyah I. Grief in Children and Adolescents: A Developmentally Informed Clinical Review With Illustrative Cases. J Korean Acad Child Adolesc Psychiatry. 2026;37(1):44-50. doi:10.5765/jkacap.250036',
  'Pitman AL, Osborn DP, Rantell K, King MB. Bereavement by suicide as a risk factor for suicide attempt: a cross-sectional national UK-wide study of 3432 young bereaved adults. BMJ Open. 2016;6(1):e009948. doi:10.1136/bmjopen-2015-009948',
  'Wyllie JM, Robb KA, Sandford D, Etherson ME, Belkadi N, O\'Connor RC. Suicide-related stigma and its relationship with help-seeking, mental health, suicidality and grief: scoping review. BJPsych Open. 2025;11(2):e60. doi:10.1192/bjo.2024.857',
  'Sloth MMB, Hruza J, Mortensen LH, Bhatt S, Katsiferis A. Cause-specific mortality after spousal bereavement in a Danish register-based cohort. Sci Rep. 2025;15(1):6240. doi:10.1038/s41598-025-90657-1',
  'Mergl R, Quaatz SM, Edeler LM, Allgaier AK. Grief in women with previous miscarriage or stillbirth: a systematic review of cross-sectional and longitudinal prospective studies. Eur J Psychotraumatol. 2022;13(2):2108578. doi:10.1080/20008066.2022.2108578',
  'Rodriguez Colmenares NA, Alvarez L, Gilbreath J, Markaki A, Schexnayder J, Puga F. Anticipatory grief among caregivers of people living with dementia: A scoping review. Palliat Support Care. 2026;24:e130. doi:10.1017/s1478951526102478',
  'Pearce C, Wong G, Wong G, Kuhn I, Barclay S. Supporting bereavement and complicated grief in primary care: a realist review. BJGP Open. 2021;5(3):BJGPO.2021.0008. doi:10.3399/bjgpo.2021.0008',
  'Erickson JA, O\'Brien BC, Nouri S. How Primary Care Clinicians Process Patient Death: Logistics, Emotions, and Opportunities for Structural Support. J Gen Intern Med. 2024;39(12):2277-2283. doi:10.1007/s11606-024-08702-0',
  'Brown TL, Chown P, Solomon S, Gore G, De Groot JM, MacKinnon CJ, et al. Psychosocial Correlates of Death Anxiety in Advanced Cancer: A Scoping Review. Psychooncology. 2025;34(1):e70068. doi:10.1002/pon.70068',
  'Yanez RJV, de Freitas Corpes E, Sixsmith J, Fernandes AFC, de Souza Aquino P, Castro RCMB, et al. Use of dignity therapy in palliative care: a comprehensive scoping review. BMC Palliat Care. 2025;24(1):177. doi:10.1186/s12904-025-01812-4',
  'Mori M, Morita T, Imai K, Yamauchi T, Miwa S, Okamoto S, et al. Unfinished Business and Experiences of Bereaved Families of Patients with Cancer: A Cross-Sectional Survey. Palliat Med Rep. 2026;7:26892820261428901. doi:10.1177/26892820261428901',
  'Damy T, Provenchère S, Pochard F, Dickason R, Flécher E. Emotional Impact of Patient Death and Associated Psychological Distress in Cardiac Physicians. JACC Adv. 2026;5(7):102861. doi:10.1016/j.jacadv.2026.102861'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Duelo que avanza',
      tituloB: 'Algo no va bien',
      compensada: 'Llora por oleadas, pero también ríe al recordar. Poco a poco vuelve a comer, a salir y a hacer planes.',
      descompensada: 'Meses después sigue detenido en la muerte, no puede con su vida diaria, se siente inútil o piensa en morir.'
    },
    laboratorio: [],
    no_invasivos: [
      { metodo: '¿Cómo era él? ¿Cómo era ella?', interpretacion: 'Abre la plática mejor que «¿cómo está?».', cutoff: 'Al empezar' },
      { metodo: '¿Qué ha sido lo más difícil?', interpretacion: 'Muestra si pesa la culpa, la soledad, el dinero o la forma en que murió.', cutoff: 'Siempre' },
      { metodo: '¿Cómo están su sueño, su comida y su trabajo?', interpretacion: 'Dice cuánto afecta su vida diaria.', cutoff: 'En cada visita' },
      { metodo: '¿Con quién cuenta?', interpretacion: 'Vivir solo aumenta el riesgo.', cutoff: 'Siempre' },
      { metodo: '¿Ha pensado en morir o en quitarse la vida?', interpretacion: 'Se pregunta directo. Si dice que sí, se evalúa ese mismo día.', cutoff: 'Siempre' }
    ],
    imagen: []
  },
  clasificacion: {
    compensada_descompensada: 'El tiempo solo no basta para llamarlo enfermedad. Cuenta también <strong>cuánto le impide vivir</strong> y lo que se acostumbra en su cultura.',
    escalas: [
      { nombre: '¿Es un duelo esperable? (calculadora disponible)', componentes: 'Meses · añoranza · vida diaria · ánimo · ideas de morir', formula: 'Sin puntaje: ordena lo que encontraste.', interpretacion: 'Orienta entre acompañar, evaluar o actuar hoy. No sustituye la entrevista.' },
      { nombre: '¿Quién necesita más apoyo? (calculadora disponible)', componentes: 'La persona · cómo fue la muerte · con quién cuenta', formula: 'Sin puntaje: es una lista.', interpretacion: 'Señala a quién buscar tú, sin esperar a que pida ayuda.' },
      { nombre: '¿Qué le digo? (calculadora disponible)', componentes: 'Lo que la familia pregunta o dice', formula: 'Sin puntaje.', interpretacion: 'Propone una frase, qué hacer y qué evitar.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Cómo vive su propio final', color: '#2f6b6b',
      definicion: 'Cada quien teme algo distinto: el dolor, ser una carga, dejar a los hijos o lo que viene después.',
      epidemiologia: 'En cáncer avanzado, el miedo a morir se asocia con depresión y con menos bienestar espiritual.',
      clinica: '«Cuando piensa en lo que viene, ¿qué es lo que más le preocupa?»',
      criterios_dx: 'Busca más allá del miedo: tristeza, desesperanza, enojo con su fe o sentir que nada tiene sentido.',
      tx_medico: 'Escuchar sin corregir. Tratar el dolor y la depresión. Ofrecer apoyo espiritual, si lo quiere.',
      criterios_tips: 'No contestar «no piense en eso». Le cierra la puerta.',
      criterios_trasplante: 'Cuidados paliativos, psicología y su guía espiritual.'
    },
    {
      nombre: 'Las «cinco etapas» no son una regla', color: '#2f6b6b',
      figura: 'vaiven',
      definicion: 'Negación, enojo, negociación, depresión y aceptación no ocurren en orden ni en todos.',
      clinica: '«No hay una manera correcta de vivir esto. Lo que siente hoy puede cambiar mañana.»',
      criterios_dx: 'Lo habitual es un vaivén: ratos de dolor y ratos de resolver la vida. Los dos hacen falta.',
      tx_medico: 'Preguntar cómo está hoy, no en qué etapa va. Dar permiso tanto de llorar como de distraerse.',
      criterios_tips: 'No escribir «en etapa de negación» ni apurar la aceptación.',
      pronostico: 'Ninguna teoría de etapas explica cómo se adapta la gente a una pérdida.'
    },
    {
      nombre: 'Despedirse y dejar algo', color: '#2f6b6b',
      definicion: 'Muchos quieren decir gracias, perdón o te quiero, o dejar una carta. A veces nadie se los ofrece.',
      epidemiologia: 'En un hospicio de Japón, 54 % de las familias sintió que algo quedó pendiente. Tenían más síntomas de depresión y de duelo.',
      clinica: '«¿Hay algo que quiera decirle a alguien, o algo que le gustaría dejar?»',
      criterios_dx: 'Ofrécelo pronto, mientras tenga fuerza y esté lúcido.',
      tx_medico: 'Facilitar visitas, videollamadas, una carta o un audio. La terapia de dignidad recoge su historia por escrito para la familia.',
      criterios_tips: 'No forzar una reconciliación que no quiere.',
      pronostico: 'La terapia de dignidad parece aliviar, pero los estudios no coinciden.'
    },
    {
      nombre: 'El duelo empieza antes', color: '#2f6b6b',
      definicion: 'La familia ya pierde cosas durante la enfermedad: la plática, los planes, a la persona de antes.',
      epidemiologia: 'En quienes cuidan a alguien con demencia, este duelo se asocia con depresión. Pesa más en la pareja y en quien cuida más horas.',
      clinica: '«A veces uno extraña a alguien que todavía está aquí. ¿Le ha pasado?»',
      criterios_dx: 'Piensa en esto si el cuidador llora, se culpa por estar cansado o dice que ya lo perdió.',
      tx_medico: 'Nombrarlo, quitar la culpa, repartir el cuidado y buscarle descanso.',
      criterios_tips: 'No decir «aproveche que aún lo tiene».'
    },
    {
      nombre: 'Preparar a la familia', color: '#2f6b6b',
      figura: 'preparar',
      definicion: 'Saber qué va a pasar ayuda a estar presente, y a despedirse.',
      clinica: '«Creo que le quedan pocos días. ¿Quiere que le cuente qué puede ver?»',
      criterios_dx: 'Está preparada si sabe que la muerte está cerca, qué señales verá y a quién llamar.',
      tx_medico: 'Explicar las señales, preguntar quién quiere estar, qué ritos desean y ver los trámites con trabajo social.',
      dx_diferencial: 'Que asienta no significa que entendió. Pídele que te lo cuente.',
      criterios_tips: 'No prometer que estará presente en el último momento. Puede ocurrir al salir por un café.',
      pronostico: 'Los niños de la casa también cuentan: identifica quiénes son y quién les va a explicar.'
    },
    {
      nombre: 'Duelo esperable', color: '#3f6b52',
      figura: 'duelos',
      definicion: 'Al inicio, el dolor llena todo. Con los meses se vuelve una tristeza que acompaña y deja vivir.',
      clinica: 'Llanto, insomnio, poca hambre, distracción, enojo, culpa y también alivio. Llega en oleadas, muchas veces por un recuerdo.',
      criterios_dx: 'Es esperable si las oleadas se espacian, hay momentos buenos y poco a poco retoma su vida.',
      dx_diferencial: 'No llorar tampoco es anormal. No significa que vaya a «explotar» después.',
      tx_medico: 'Escuchar, explicar que es normal y asegurar que tenga compañía. No necesita terapia por norma.',
      criterios_tips: 'No poner fecha: «ya debería estar mejor».',
      pronostico: 'Puede volver con fuerza en aniversarios, fiestas o con otra pérdida. No es una recaída.'
    },
    {
      nombre: '«Lo oí llamarme»', color: '#3f6b52',
      definicion: 'Sentir, oír o ver a quien murió es común en el duelo reciente. Muchos no lo cuentan por miedo a parecer locos.',
      clinica: '«A mucha gente le pasa después de una muerte. ¿Qué sintió usted?»',
      criterios_dx: 'Es parte del duelo si se trata de la persona que murió, reconoce que ya no está y sigue ubicado.',
      dx_diferencial: 'Delirium, demencia, psicosis o abstinencia: confusión, voces que ordenan, otras alucinaciones o ideas extrañas.',
      tx_medico: 'Tranquilizar y preguntar si lo consuela o lo asusta.',
      criterios_tips: 'No dar un antipsicótico solo por esto.',
      pronostico: 'Guardar su ropa, hablarle o visitar la tumba también es normal. El vínculo cambia, no se borra.'
    },
    {
      nombre: 'Duelo prolongado', color: '#8c2e3a',
      figura: 'plazos',
      definicion: 'El dolor no cede con el tiempo y le impide vivir. Es un trastorno con diagnóstico propio.',
      epidemiologia: 'Con criterios de la CIE-11 se encontró en 1,5 a 15,3 % de los adultos en duelo. Es más frecuente tras una muerte violenta.',
      clinica: 'Añora todo el día, no puede creerlo, evita lo que se lo recuerda, siente que una parte suya murió o que la vida no tiene sentido.',
      criterios_dx: 'Añoranza intensa o pensar siempre en esa persona, con dolor fuerte, que afecta su vida y rebasa lo usual en su cultura. Al menos <strong>6 meses</strong> según la CIE-11 y <strong>12 meses</strong> en adultos según el DSM-5-TR.',
      dx_diferencial: 'Depresión y estrés postraumático. Pueden estar juntos.',
      tx_medico: 'Psicoterapia dirigida al duelo: hablar de la muerte, volver a lo que evita y recuperar metas. En un ensayo respondió 83 %, contra 55 % con placebo.',
      criterios_uci: 'Si piensa en quitarse la vida, evaluación el mismo día.',
      criterios_tips: 'No esperar a que «el tiempo lo cure» si lleva más de un año detenido.',
      pronostico: 'La escala PG-13-R ya está adaptada a México. Todavía no tiene un punto de corte mexicano.'
    },
    {
      nombre: '¿Duelo o depresión?', color: '#8c2e3a',
      figura: 'depresion',
      definicion: 'Se parecen y pueden ir juntos. La depresión no se deja sin tratar por haber una muerte reciente.',
      epidemiologia: 'En estudios de personas viudas, entre 14 y 16 % cumplía criterios de depresión uno o dos años después.',
      criterios_dx: 'En el duelo, la tristeza va y viene, y se centra en quien murió. En la depresión es constante, nada alegra y se siente sin valor.',
      dx_diferencial: 'Hipotiroidismo, anemia, alcohol, medicamentos y demencia en el mayor.',
      tx_medico: 'Tratarla como cualquier depresión. Si es leve, sin episodios previos y reciente, se puede vigilar de cerca unas semanas.',
      tx_farmacologico: 'Antidepresivo si la depresión es intensa, dura o no mejora con apoyo. Dosis en el tema «Depresión y ansiedad».',
      criterios_uci: 'Ideas suicidas, dejar de comer o no poder cuidarse.',
      criterios_tips: 'No decir «es normal, con lo que le pasó» sin haber preguntado.'
    },
    {
      nombre: '«Dele algo para que no sufra»', color: '#8c2e3a',
      definicion: 'Ningún medicamento ha demostrado quitar el duelo.',
      epidemiologia: 'En una revisión de 33 estudios, ningún estudio con grupo de control redujo los síntomas del duelo con fármacos.',
      clinica: '«Ojalá hubiera una pastilla para esto. Lo que sí puedo hacer es acompañarlo y ayudarle a dormir mejor.»',
      criterios_dx: 'Pregunta qué busca quien lo pide: dormir, que deje de llorar o que aguante el funeral.',
      tx_medico: 'Horarios fijos, menos alcohol y café, comer algo y alguien que lo acompañe por la noche.',
      tx_farmacologico: 'Nada para el duelo en sí. Las benzodiacepinas no mejoraron el sueño. En duelo prolongado, el citalopram no superó al placebo; ayudó a los síntomas depresivos cuando se sumó a la terapia.',
      criterios_tips: 'No sedar a alguien para que «no se entere».'
    },
    {
      nombre: 'Su salud también se resiente', color: '#8c2e3a',
      definicion: 'Quien enviuda puede dejar de comer, de dormir y de tomar sus medicinas.',
      epidemiologia: 'En Dinamarca, a 3 años de enviudar, hubo 8 muertes cardiovasculares más por cada 1000 hombres y 5 más por cada 1000 mujeres.',
      clinica: '«Usted cuidó a su esposa mucho tiempo. ¿Quién lo está cuidando a usted?»',
      criterios_dx: 'Revisa peso, sueño, alcohol, presión, glucosa, medicinas que dejó y dolor de pecho.',
      dx_diferencial: 'No todo es tristeza. Un dolor de pecho se estudia como en cualquier persona.',
      tx_medico: 'Cita pronto, retomar su tratamiento y atender lo que descuidó mientras cuidaba.',
      criterios_tips: 'No atribuir cada síntoma al duelo.'
    },
    {
      nombre: 'Las primeras horas', color: '#8a6a2e',
      definicion: 'La familia va a recordar cómo la trataron ese día.',
      clinica: '«Lo siento mucho. Pueden quedarse con él el tiempo que necesiten.»',
      criterios_dx: 'Pregunta tres cosas: ¿quieren verlo?, ¿falta alguien por llegar?, ¿hay algún rito que quieran hacer?',
      tx_medico: 'Cuarto tranquilo, cuerpo limpio y cubierto, monitores apagados. Tiempo para despedirse. Una sola persona explica los trámites, por escrito.',
      criterios_uci: 'Si alguien se desmaya, tiene dolor de pecho o dice que quiere morirse, atiéndelo ahí mismo.',
      criterios_tips: 'No apurar por la cama ni entregar sus cosas en una bolsa de basura.',
      pronostico: 'Ofrece que puedan volver otro día a preguntar lo que no entendieron.'
    },
    {
      nombre: 'Qué decir y qué callar', color: '#8a6a2e',
      figura: 'frases',
      definicion: 'No hay una frase que quite el dolor. Estar presente ayuda más que explicar.',
      clinica: '«Siento mucho la muerte de su mamá.» <em>Silencio.</em> «¿Me quiere contar de ella?»',
      criterios_dx: 'Vas bien si la persona habla más que tú.',
      tx_medico: 'Decir su nombre. Usar la palabra «murió». Preguntar cómo ha sido para ella. Ofrecer algo concreto: «Le llamo el jueves».',
      criterios_tips: 'No decir «sé lo que siente», «ya descansó», «sea fuerte» ni «al menos vivió muchos años».',
      pronostico: 'Si ella dice que ya descansó, respétalo. Es distinto a que se lo digas tú.'
    },
    {
      nombre: 'Seguir en contacto', color: '#8a6a2e',
      figura: 'contacto',
      definicion: 'Unas semanas después las visitas se acaban y empieza la soledad.',
      epidemiologia: 'Muchas personas en duelo esperan que su médico las busque. Si no llaman, el médico supone que están bien.',
      criterios_dx: 'En la llamada pregunta por sueño, ánimo, apoyo, otras pérdidas recientes, dudas sobre la muerte e ideas de morir.',
      tx_medico: 'Lo que proponen las guías: carta a las 2 semanas, llamada entre las 6 y las 12, y valoración formal a los 6 meses si había riesgo.',
      dx_diferencial: 'La carta y la llamada son cortesía. No está probado que prevengan depresión.',
      criterios_trasplante: 'Psicología si el riesgo es medio o alto. Psiquiatría si hay riesgo suicida o depresión grave.',
      criterios_tips: 'No dejar todo en «llámeme si necesita algo».'
    },
    {
      nombre: 'Murió en terapia intensiva', color: '#5a4a7d',
      definicion: 'Tubos, alarmas y horarios cortos hacen más difícil despedirse.',
      epidemiologia: 'El riesgo de un duelo complicado fue mayor en la pareja, en quien vive solo, si murió intubado, si hubo mala comunicación o si no se pudo despedir.',
      criterios_dx: 'Esa lista se puede cambiar en parte: la comunicación y la despedida dependen del equipo.',
      tx_medico: 'Dejar entrar, permitir tocarlo y hablarle, avisar a tiempo y ofrecer una reunión después para aclarar dudas.',
      dx_diferencial: 'La carta de condolencias del equipo de terapia tuvo resultados mixtos. En un estudio hubo más depresión y estrés postraumático.',
      criterios_tips: 'No poner sobre la familia el peso de «desconectarlo». La decisión médica la explica el equipo.'
    },
    {
      nombre: 'Niños y adolescentes', color: '#5a4a7d',
      figura: 'ninos',
      definicion: 'Sí viven el duelo, aunque jueguen a los diez minutos.',
      clinica: '«El corazón de tu abuelo dejó de funcionar y murió. No fue tu culpa. Tu tía te va a cuidar.»',
      criterios_dx: 'Piensa en duelo si hay dolor de panza, malas calificaciones, berrinches, se orina en la cama, se aísla o corre riesgos.',
      dx_diferencial: 'Se confunde con déficit de atención, mala conducta o enfermedad física.',
      tx_medico: 'Decir la verdad con palabras claras, corregir si cree que tuvo la culpa, mantener su rutina y avisar a la escuela.',
      criterios_trasplante: 'Psicología infantil si no puede con la escuela o los amigos por mucho tiempo, si está siempre enojado o si vio una muerte violenta.',
      criterios_tips: 'No decir «se quedó dormido» ni «se fue de viaje».',
      pronostico: 'Puede volver a dolerle al crecer, cuando entienda más. Es normal.'
    },
    {
      nombre: 'Muerte repentina o violenta', color: '#5a4a7d',
      definicion: 'No hubo tiempo de prepararse. A la tristeza se suman imágenes, miedo y enojo.',
      epidemiologia: 'En algunos estudios, hasta 49 % tuvo duelo prolongado después de una muerte violenta o no natural.',
      criterios_dx: 'Busca pesadillas, sobresaltos, imágenes que regresan y evitar el lugar: puede haber estrés postraumático.',
      tx_medico: 'Contestar lo que pregunte sobre cómo murió, con la verdad y sin detalles que no pidió. Seguimiento más cercano.',
      criterios_trasplante: 'Psicología con experiencia en trauma. Trabajo social si interviene el Ministerio Público.',
      criterios_tips: 'No obligar a relatar lo ocurrido ni a ver el cuerpo.'
    },
    {
      nombre: 'Muerte por suicidio', color: '#5a4a7d',
      definicion: 'Además del dolor hay culpa, vergüenza y la pregunta «¿por qué no me di cuenta?».',
      epidemiologia: 'En 3432 adultos jóvenes del Reino Unido, quienes perdieron a alguien por suicidio intentaron suicidarse más que tras una muerte natural repentina (OR 1,65).',
      clinica: '«Siento mucho la muerte de Luis. No es culpa suya. ¿Cómo está usted?»',
      criterios_dx: 'Pregunta directo por ideas suicidas a familiares, <strong>pareja y amigos</strong>. El riesgo no depende del parentesco.',
      tx_medico: 'Nombrar la muerte sin juzgar, dar información, ofrecer una cita y conectar con un grupo de personas que pasaron por lo mismo.',
      criterios_uci: 'Si tiene un plan, no lo dejes solo. Línea de la Vida: 800 911 2000. Emergencias: 911.',
      criterios_tips: 'No decir «cometió suicidio», «fue egoísta» ni pedir que se oculte.',
      pronostico: 'El estigma explica parte del riesgo. Un trato normal y cercano también protege.'
    },
    {
      nombre: 'Pérdida de un embarazo', color: '#5a4a7d',
      definicion: 'También es la muerte de alguien esperado, a cualquier edad del embarazo.',
      epidemiologia: 'En 17 de 21 estudios hubo un duelo marcado después de un aborto espontáneo o de una muerte fetal. En la mayoría disminuyó con el tiempo.',
      clinica: '«Siento mucho la muerte de su bebé. ¿Le habían puesto nombre?»',
      criterios_dx: 'Pregunta por tristeza, culpa y sueño en cada consulta posterior. No des por hecho que una pérdida temprana duele menos.',
      tx_medico: 'Ofrecer verlo, cargarlo o guardar un recuerdo, sin obligar. Incluir a la pareja. Lejos de los cuneros, si se puede.',
      criterios_tips: 'No decir «es joven, puede tener otro».'
    },
    {
      nombre: 'Cuando muere tu paciente', color: '#3f6b52',
      definicion: 'Tristeza, culpa, alivio o no sentir nada. Todo es posible y le pasa también a los adscritos.',
      epidemiologia: 'En una encuesta a 747 médicos de cardiología de Francia, 26 % calificó el impacto con 8 o más de 10. En ese grupo, 52 % tenía síntomas de ansiedad.',
      clinica: '«Me quedé pensando en la señora Elena. ¿Tienes cinco minutos?»',
      criterios_dx: 'Pide ayuda si no duermes, evitas a otros enfermos graves, bebes más o repasas el caso sin parar.',
      tx_medico: 'Hablarlo con el equipo ese día, preguntar qué se hizo bien y qué se aprende, y dar el pésame a la familia si te nace.',
      criterios_uci: 'Si piensas en hacerte daño, dilo hoy a alguien de confianza. Línea de la Vida: 800 911 2000.',
      criterios_tips: 'No irte directo al siguiente ingreso como si nada, si puedes tomar unos minutos.',
      pronostico: 'Las muertes de jóvenes, las inesperadas y las que se podían evitar pesan más.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El acompañamiento empieza antes de la muerte y sigue después del funeral.',
    parametros: [
      'Quién cuida y quién vive solo',
      'Niños en la familia y quién les va a explicar',
      'Ritos y deseos para la despedida',
      'Cómo fue la muerte y quién estaba',
      'Depresión, pérdidas o intentos de suicidio previos',
      'A quién llamar después y si dio permiso'
    ],
    criterios_uci_general: 'Ideas de suicidio, autolesión, psicosis o dejar de comer y beber: valoración por psiquiatría el mismo día.',
    criterios_tips_general: 'No recetar sedantes para el duelo. No diagnosticar duelo prolongado en las primeras semanas.',
    criterios_trasplante_general: 'Psicología si hay riesgo medio o alto. Trabajo social para trámites, dinero o niños sin cuidador. Grupo de apoyo si se siente solo.',
    prevencion: '<strong>Antes</strong>: avisar a tiempo, tratar los síntomas y facilitar la despedida. <strong>Después</strong>: buscar tú a la familia, sin esperar a que llame.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [20]: depresión, bienestar espiritual y apego, los correlatos más estudiados; "religious struggle", "demoralization". [7], 3.19: explorar lo espiritual.
  'Cómo vive su propio final': { epidemiologia: [20], criterios_dx: [20], tx_medico: [7, 20], criterios_trasplante: [7] },
  // [1]: "no grief stage theory has been able to account for how people cope with loss". [8]: "dynamic oscillation between loss-oriented and restoration-oriented". [18]: "outdated stage models".
  'Las «cinco etapas» no son una regla': { definicion: [1, 18], criterios_dx: [1, 8], tx_medico: [8], pronostico: [1] },
  // [22]: 53,9 %; PHQ-2 1,73 contra 1,13. [21]: documento de legado; "some findings regarding its effectiveness remain inconclusive". [7], 3.4 y 3.12: asuntos pendientes.
  'Despedirse y dejar algo': { epidemiologia: [22], criterios_dx: [7, 21], tx_medico: [7, 21], pronostico: [21] },
  // [17]: "being a spousal caregiver and greater caregiving involvement"; "consistently associated with depressive symptoms". [7], 3.5, 3.8 y 3.13.
  'El duelo empieza antes': { definicion: [17], epidemiologia: [17], criterios_dx: [7, 17], tx_medico: [7] },
  // [7], 4.2 a 4.7: señales, grado de preparación, ritos, trámites; 2.7: menores afectados.
  'Preparar a la familia': { definicion: [7], criterios_dx: [7], tx_medico: [7], pronostico: [7] },
  // [1]: oleadas, emociones positivas, duelo agudo e integrado, "little empirical validation" del duelo ausente, "do fine without treatment".
  'Duelo esperable': { definicion: [1], clinica: [1], criterios_dx: [1], dx_diferencial: [1], tx_medico: [1, 7], pronostico: [1] },
  // [1]: "Auditory or visual hallucinations of the deceased person are often seen during acute grief"; objetos, tumba, hablarle.
  '«Lo oí llamarme»': { definicion: [1], criterios_dx: [1], tx_medico: [1], pronostico: [1] },
  // [2]: síntomas nucleares, 12 y 6 meses. [3]: 1,5 a 15,3 %. [4]: síntomas de la PG-13-R, muerte violenta, sin punto de corte. [6]: 82,5 contra 54,8 %. [1]: componentes de la terapia.
  'Duelo prolongado': { definicion: [2], epidemiologia: [3, 4], clinica: [2, 4], criterios_dx: [2], dx_diferencial: [2], tx_medico: [1, 6], criterios_uci: [7], pronostico: [4] },
  // [1]: oleadas ligadas a recuerdos contra ánimo bajo persistente; 16 % a 13 meses y 14 % a 25; "treating bereavement related major depression as seriously".
  '¿Duelo o depresión?': { definicion: [1], epidemiologia: [1], criterios_dx: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1, 7], criterios_tips: [1] },
  // [5]: 33 estudios; "No medications reduced grief symptomatology across any controlled studies"; benzodiacepinas sin mejoría del sueño. [6]: citalopram. [18]: piden que se les escuche.
  '«Dele algo para que no sufra»': { definicion: [5], epidemiologia: [5], criterios_dx: [18], tx_farmacologico: [5, 6] },
  // [15]: 8 y 5 por 1000 a 3 años. [1]: insomnio, menos peso, más alcohol y tranquilizantes. [7], 6.8: empeoramiento de enfermedades previas. [18]: temor a que sus quejas se atribuyan al duelo.
  'Su salud también se resiente': { definicion: [1, 7], epidemiologia: [15], criterios_dx: [1, 7], dx_diferencial: [18], tx_medico: [7] },
  // [7], 5.3 a 5.6 y 5.10: tiempo para despedirse, ritos, trato digno del cuerpo y sus pertenencias, volver a preguntar.
  'Las primeras horas': { criterios_dx: [7], tx_medico: [7], criterios_tips: [7], pronostico: [7] },
  // [1]: apoyo empático e información que valide. [4]: "murió" en lugar de "perdió" para no confundir. [18]: "sought a listening ear".
  'Qué decir y qué callar': { definicion: [1], criterios_dx: [18], tx_medico: [1, 4] },
  // [7], 5.9, 6.6, 6.8, 6.9, 6.4 y 6.13. [18]: esperan contacto; se supone que están bien. [10]: carta y llamada sin diferencia a 6 meses.
  'Seguir en contacto': { definicion: [7], epidemiologia: [18], criterios_dx: [7], tx_medico: [7], dx_diferencial: [10], criterios_trasplante: [7] },
  // [9]: "living alone, partner, dying while intubated, problematic communication, and not having the opportunity to say goodbye". [11]: carta con más depresión y estrés postraumático en un estudio.
  'Murió en terapia intensiva': { epidemiologia: [9], criterios_dx: [9], tx_medico: [7, 9, 11], dx_diferencial: [11] },
  // [12]: tabla 1 por edades; enuresis en el caso 3; "clear and emotionally honest ways"; "regrieving".
  'Niños y adolescentes': { definicion: [12], criterios_dx: [12], dx_diferencial: [12], tx_medico: [12], criterios_trasplante: [12], pronostico: [12] },
  // [4]: hasta 49 % (Djelantik 2020). [12]: hipervigilancia, sobresalto y recuerdos intrusivos. [7], 5.8 y 6.4.
  'Muerte repentina o violenta': { epidemiologia: [4], criterios_dx: [7, 12], tx_medico: [7], criterios_trasplante: [7] },
  // [13]: OR 1,65 (1,12 a 2,42), igual con o sin parentesco, y sin significancia al ajustar por estigma. [14]: culpa, vergüenza, secreto. [1]: ofrecer reunión y grupos.
  'Muerte por suicidio': { definicion: [14], epidemiologia: [13], criterios_dx: [13], tx_medico: [1, 14], pronostico: [13, 14] },
  // [16]: 17 de 21 estudios (81 %); disminuye con el tiempo; sin diferencia clara entre aborto espontáneo y muerte fetal.
  'Pérdida de un embarazo': { definicion: [16], epidemiologia: [16], criterios_dx: [16] },
  // [19]: tristeza, culpa, alivio; "Did I miss something?"; hablar con colegas, pésame. [23]: 747 médicos, 26 % con 8 o más, 52 % con ansiedad, conflictos y sustancias. [7], 6.1 y 6.2.
  'Cuando muere tu paciente': { definicion: [19], epidemiologia: [23], criterios_dx: [19, 23], tx_medico: [7, 19], pronostico: [19] }
};

export const estigmasTitulo = 'Frases que conviene cambiar';
export const estigmas = [
  { s: '«Sé lo que siente»', p: 'No lo sabemos', desc: 'Mejor: «No me imagino lo difícil que es. Aquí estoy».' },
  { s: '«Sea fuerte por sus hijos»', p: 'Prohíbe llorar', desc: 'Mejor: «Puede llorar con ellos. No les hace daño».' },
  { s: '«Ya está en un lugar mejor»', p: 'No todos creen igual', desc: 'Mejor: «¿Qué le ayuda en estos momentos?».' },
  { s: '«Perdimos al paciente»', p: 'Se presta a confusión', desc: 'Mejor: «Su papá murió».' },
  { s: '«Tiene que cerrar el ciclo»', p: 'El vínculo no se cierra', desc: 'Mejor: «Puede seguir queriéndolo y seguir con su vida».' },
  { s: '«Llámeme si necesita algo»', p: 'Casi nadie llama', desc: 'Mejor: «Le marco el jueves para saber cómo sigue».' }
];

export const escalaRefs = {
  '¿Es un duelo esperable? (calculadora disponible)': [1, 2],
  '¿Quién necesita más apoyo? (calculadora disponible)': [1, 4, 9, 18],
  '¿Qué le digo? (calculadora disponible)': [1, 5, 12, 14]
};
export const escalaCalc = {
  '¿Es un duelo esperable? (calculadora disponible)': 'dueloEsperable',
  '¿Quién necesita más apoyo? (calculadora disponible)': 'riesgoDuelo',
  '¿Qué le digo? (calculadora disponible)': 'queLeDigo'
};

export const compGroups = [
  { title: 'El final de la vida', items: ['Cómo vive su propio final', 'Las «cinco etapas» no son una regla', 'Despedirse y dejar algo', 'El duelo empieza antes', 'Preparar a la familia'] },
  { title: 'Lo que es normal', items: ['Duelo esperable', '«Lo oí llamarme»'] },
  { title: 'Lo que se debe tratar', items: ['Duelo prolongado', '¿Duelo o depresión?', '«Dele algo para que no sufra»', 'Su salud también se resiente'] },
  { title: 'Acompañar a la familia', items: ['Las primeras horas', 'Qué decir y qué callar', 'Seguir en contacto'] },
  { title: 'Pérdidas que piden más cuidado', items: ['Murió en terapia intensiva', 'Niños y adolescentes', 'Muerte repentina o violenta', 'Muerte por suicidio', 'Pérdida de un embarazo'] },
  { title: 'Tú también', items: ['Cuando muere tu paciente'] }
];

export const complicacionesIntro = 'Veinte fichas breves, desde los últimos días hasta un año después.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  clinica: 'Cómo se ve o cómo decirlo',
  criterios_dx: 'Cómo darte cuenta',
  laboratorio: 'Mediciones',
  imagen: 'Imagen',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo actuar de inmediato',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién pedir ayuda',
  pronostico: 'Para recordar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué anotar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Cinco preguntas para una persona en duelo. Caben en una consulta corta.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Qué preguntar' },
  { id: 'clasificacion', label: 'Guías prácticas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Alguien va a morir o acaba de morir', color: '#5a4a7d', target: 'definicion' },
  branches: [
    { title: 'Antes', sub: 'Preparar y despedirse', color: '#2f6b6b', target: 'complicaciones', leaves: [
      { title: '¿Qué le preocupa?', sub: 'A la persona', color: '#2f6b6b', target: 'complicaciones' },
      { title: '¿Sabe qué va a pasar?', sub: 'A la familia', color: '#2f6b6b', target: 'complicaciones' }
    ] },
    { title: 'Los primeros días', sub: 'Presencia y verdad', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: '¿Qué le digo?', sub: 'Frases que ayudan', color: '#8a6a2e', target: 'clasificacion' },
      { title: '¿Hay niños?', sub: 'Palabras claras', color: '#5a4a7d', target: 'complicaciones' }
    ] },
    { title: 'Meses después', sub: 'Buscar a quien no mejora', color: '#8c2e3a', target: 'seguimiento', leaves: [
      { title: 'Va mejorando', sub: 'Acompañar', color: '#3f6b52', target: 'diagnostico' },
      { title: 'Sigue detenido', sub: 'Evaluar y tratar', color: '#8c2e3a', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { no_invasivos: [1, 7, 9] };
export const clasificacionCite = [2];
export const seguimientoCite = [7];

// Figuras: dibujo propio, 480 de ancho para que en el teléfono el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#2f6b6b', MORADO = '#5a4a7d';
const caja = (x, y, w, h, t1, t2, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 16}" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 16}" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const pila = (id, titulo, desc, filas) => `<svg viewBox="0 0 480 ${filas.length * 64 + 4}" role="img" aria-labelledby="${id}-title ${id}-desc">
      <title id="${id}-title">${titulo}</title>
      <desc id="${id}-desc">${desc}</desc>
      ${filas.map(([a, b, c], i) => caja(6, 4 + i * 64, 468, 56, a, b, c)).join('')}
    </svg>`;
// Dos columnas que se comparan renglón por renglón.
const dos = (id, titulo, desc, [ta, ca], [tb, cb], filas) => `<svg viewBox="0 0 480 ${filas.length * 42 + 48}" role="img" aria-labelledby="${id}-title ${id}-desc">
      <title id="${id}-title">${titulo}</title>
      <desc id="${id}-desc">${desc}</desc>
      <rect x="6" y="4" width="230" height="${filas.length * 42 + 40}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
      <rect x="244" y="4" width="230" height="${filas.length * 42 + 40}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
      <rect x="6" y="4" width="230" height="5" rx="2" fill="${ca}"/><rect x="244" y="4" width="230" height="5" rx="2" fill="${cb}"/>
      <text x="18" y="32" font-size="15" font-weight="700" fill="var(--ink)">${ta}</text>
      <text x="256" y="32" font-size="15" font-weight="700" fill="var(--ink)">${tb}</text>
      ${filas.map(([a, b], i) => `<text x="18" y="${66 + i * 42}" font-size="14" fill="var(--ink)">${a}</text><text x="256" y="${66 + i * 42}" font-size="14" fill="var(--ink)">${b}</text>${i ? `<line x1="18" x2="224" y1="${40 + i * 42}" y2="${40 + i * 42}" stroke="var(--line)"/><line x1="256" x2="462" y1="${40 + i * 42}" y2="${40 + i * 42}" stroke="var(--line)"/>` : ''}`).join('')}
    </svg>`;

export const figuras = {
  'vaiven': {
    titulo: 'El duelo va y viene',
    fuente: 'Modelo de proceso dual, según Wu y colaboradores 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 214" role="img" aria-labelledby="tv-title tv-desc">
      <title id="tv-title">Vaivén entre el dolor y la vida diaria</title>
      <desc id="tv-desc">Una línea ondulada pasa una y otra vez entre dos lados: el dolor, con llanto y recuerdos, y la vida diaria, con trámites, trabajo y descanso. Los dos son necesarios.</desc>
      <rect x="6" y="6" width="468" height="78" rx="7" fill="var(--panel)" stroke="var(--line)"/>
      <rect x="6" y="130" width="468" height="78" rx="7" fill="var(--panel)" stroke="var(--line)"/>
      <text x="20" y="30" font-size="15" font-weight="700" fill="var(--ink)">El dolor</text>
      <text x="20" y="49" font-size="13.5" fill="var(--ink-dim)">Llorar, recordar, extrañar</text>
      <text x="20" y="178" font-size="15" font-weight="700" fill="var(--ink)">La vida diaria</text>
      <text x="20" y="197" font-size="13.5" fill="var(--ink-dim)">Trámites, trabajo, comer, distraerse</text>
      <path d="M20 72 C60 72 60 146 100 146 S140 72 180 72 S220 146 260 146 S300 72 340 72 S380 146 420 146 S444 128 460 107" fill="none" stroke="${MORADO}" stroke-width="4" stroke-linecap="round"/>
    </svg>`
  },
  'preparar': {
    titulo: 'Antes de la muerte: lo que la familia necesita',
    fuente: 'Coelho y colaboradores 2025 (dibujo propio).',
    html: pila('tp', 'Cómo preparar a la familia', 'Decir que está cerca, explicar las señales, preguntar quién quiere estar, hablar de ritos y dejar claro a quién llamar.', [
      ['1. Dilo con claridad', '«Creo que le quedan pocos días»', ROJO],
      ['2. Explica qué verá', 'Más sueño, manos frías, respiración irregular', AZUL],
      ['3. Pregunta quién quiere estar', 'Y si falta despedirse de alguien', MORADO],
      ['4. Habla de ritos y trámites', 'Religión, funeral, papeles', AMBAR],
      ['5. Deja un teléfono', 'A quién llamar de día y de noche', VERDE]
    ])
  },
  'duelos': {
    titulo: 'Dos caminos del duelo',
    fuente: 'Zisook y Shear 2009 (esquema propio, sin datos numéricos).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="td-title td-desc">
      <title id="td-title">Cómo cambia el dolor con los meses</title>
      <desc id="td-desc">En el duelo esperable el dolor empieza alto, baja en oleadas y sube un poco en los aniversarios. En el duelo prolongado sigue alto después de un año.</desc>
      <line x1="34" x2="34" y1="14" y2="196" stroke="var(--ink-dim)"/><line x1="34" x2="470" y1="196" y2="196" stroke="var(--ink-dim)"/>
      <text x="20" y="150" font-size="13" fill="var(--ink-dim)" transform="rotate(-90 20 150)">Dolor</text>
      <path d="M36 34 C60 20 80 60 110 44 S160 40 200 50 S270 34 310 48 S380 40 464 46" fill="none" stroke="${ROJO}" stroke-width="4"/>
      <path d="M36 34 C56 24 62 92 84 70 S112 128 136 104 S168 158 194 136 S230 172 262 164 S300 176 340 172 C356 168 362 124 376 124 S396 176 464 180" fill="none" stroke="${VERDE}" stroke-width="4"/>
      <text x="352" y="114" font-size="13" fill="var(--ink-dim)">Aniversario</text>
      <text x="100" y="214" font-size="13" fill="var(--ink-dim)">Semanas</text><text x="246" y="214" font-size="13" fill="var(--ink-dim)">6 meses</text><text x="376" y="214" font-size="13" fill="var(--ink-dim)">1 año</text>
      <rect x="34" y="232" width="18" height="5" fill="${VERDE}"/><text x="60" y="240" font-size="14" fill="var(--ink)">Duelo esperable</text>
      <rect x="244" y="232" width="18" height="5" fill="${ROJO}"/><text x="270" y="240" font-size="14" fill="var(--ink)">Duelo prolongado</text>
    </svg>`
  },
  'plazos': {
    titulo: '¿Cuándo pensar en duelo prolongado?',
    fuente: 'Plazos de la CIE-11 y del DSM-5-TR, según Manevich y colaboradores 2026 (dibujo propio).',
    html: pila('tl', 'Plazos para el diagnóstico de duelo prolongado', 'Antes de seis meses no se diagnostica. De seis a doce meses, solo con la CIE-11. Desde doce meses, con las dos clasificaciones. Siempre debe afectar su vida.', [
      ['Menos de 6 meses', 'Aún no se diagnostica. Acompañar y vigilar', VERDE],
      ['De 6 a 12 meses', 'Posible con la CIE-11', AMBAR],
      ['12 meses o más', 'Posible con la CIE-11 y el DSM-5-TR', ROJO],
      ['En cualquier momento', 'Ideas suicidas o depresión: se atienden ya', ROJO]
    ])
  },
  'depresion': {
    titulo: 'Duelo y depresión, lado a lado',
    fuente: 'Zisook y Shear 2009 (dibujo propio).',
    html: dos('tx', 'Comparación entre duelo y depresión', 'En el duelo la tristeza llega en oleadas, extraña a la persona, puede reír y conserva su valor. En la depresión la tristeza es constante, nada le importa, no disfruta y se siente inútil.', ['Duelo', VERDE], ['Depresión', ROJO], [
      ['Tristeza en oleadas', 'Tristeza todo el día'],
      ['«Lo extraño»', '«Nada me importa»'],
      ['Puede reír al recordar', 'Nada le alegra'],
      ['Se siente triste', 'Se siente inútil'],
      ['Mejora con los meses', 'No mejora sin tratarla']
    ])
  },
  'frases': {
    titulo: 'Lo que ayuda y lo que lastima',
    fuente: 'Frases propias.',
    html: dos('tf', 'Frases que ayudan y frases que lastiman', 'Ayuda decir lo siento mucho, cuénteme de él, no hay prisa, le llamo el jueves. Lastima decir sé lo que siente, ya descansó, sea fuerte, llámeme si necesita.', ['Ayuda', VERDE], ['Lastima', ROJO], [
      ['«Lo siento mucho»', '«Sé lo que siente»'],
      ['«Cuénteme de él»', '«Ya descansó»'],
      ['«No hay prisa»', '«Sea fuerte»'],
      ['«Le llamo el jueves»', '«Llámeme si necesita»']
    ])
  },
  'contacto': {
    titulo: 'Después del funeral',
    fuente: 'Recomendaciones de guías revisadas por Coelho y colaboradores 2025 (dibujo propio).',
    html: pila('tc', 'Calendario de contacto con la familia', 'Carta a las dos semanas, llamada entre las seis y las doce semanas, valoración a los seis meses si había riesgo y llamada al año.', [
      ['2 semanas', 'Carta breve, con su nombre y un recuerdo', AZUL],
      ['6 a 12 semanas', 'Llamada: sueño, ánimo, apoyo y dudas', AMBAR],
      ['6 meses', 'Valoración formal si había riesgo', ROJO],
      ['12 meses', 'Llamada: ¿necesita algo más?', VERDE]
    ])
  },
  'ninos': {
    titulo: 'Qué entiende un niño de la muerte',
    fuente: 'Soetioso y Fithriyah 2026, con frases propias (dibujo propio).',
    html: pila('tn', 'Lo que entiende un niño según su edad', 'Antes de los siete años cree que puede volver. De siete a once entiende que es para siempre. El adolescente entiende como adulto, pero puede callar.', [
      ['Menos de 7 años', 'Cree que va a volver o que fue su culpa', AMBAR],
      ['Qué decirle', '«Murió. No va a volver. No fue tu culpa»', AMBAR],
      ['De 7 a 11 años', 'Sabe que es para siempre. Pregunta detalles', AZUL],
      ['Qué decirle', 'Contesta lo que pregunte, con la verdad', AZUL],
      ['Adolescente', 'Entiende todo. Puede callar o arriesgarse', MORADO],
      ['Qué decirle', '«No tienes que ser fuerte por nosotros»', MORADO]
    ])
  }
};
