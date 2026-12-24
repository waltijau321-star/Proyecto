// topics/depresion-ansiedad/content.js - Depresión y ansiedad en el adulto.
// Fuentes (los números son los de bibliografia[]):
//   [1] CANMAT 2023, leída: valoración, suicidio, elección, dosis (tabla 3.3, vista en la página), seguridad, mantenimiento, retirada, falta de respuesta.
//   [2] Guía alemana de ansiedad 2022, leída completa.   [3] Guía canadiense de ansiedad 2014, leída por secciones: criterios DSM-5 y tablas de fármacos.
//   [4] Guía conjunta de retiro de benzodiacepinas 2025 (ASAM).   [7] CANMAT perinatal 2024.   [8] CANMAT/ISBD bipolar 2018, leído lo de diagnóstico y depresión.
//   [5] Cochrane 2025, [10] USPSTF de ansiedad 2023, [11] GAD-7 original y [12] PHQ-9: solo el resumen.   [6] GAD-7 en español, leído.   [9] USPSTF de depresión 2023, leído.
// Donde las fuentes difieren, se decidió así:
//   - Pregabalina: Canadá 2014 la pone en primera línea; Alemania 2022, no como primera opción ni si hay abuso de sustancias. Se sigue la más reciente.
//   - Sertralina en ansiedad generalizada: primera línea en Canadá; en Alemania no está autorizada para eso. Se dicen las dos.
//   - Duración en ansiedad: de 6 a 12 meses (Alemania) o de 12 a 24 (Canadá). Se dicen las dos.
//   - Tamizaje de depresión: el USPSTF, a todos; CANMAT, a quien tiene factores de riesgo.
// La depresión a partir de los 60 años tiene su propio tema (`depresion-adulto-mayor`), con otras dosis y otra duración.
// El número de la Línea de la Vida se confirmó en páginas de gob.mx (Conasama) el 23/12/2026. No lleva cita numerada porque no es una referencia clínica.

export const meta = {
  id: 'depresion-ansiedad',
  titulo: 'Depresión y ansiedad',
  accent: '#4a5d7e'
};

export const definicionText = `<p style="margin:0 0 14px;"><strong>Depresión mayor</strong>: cinco o más síntomas, casi todos los días, durante 2 semanas. Uno de ellos es el ánimo deprimido o la pérdida de interés. <strong>Trastorno de ansiedad</strong>: miedo o preocupación desproporcionados, que persisten y limitan la vida. Sentir tristeza o nervios ante un problema no es ninguno de los dos.</p>
<p style="margin:0 0 14px;">Suelen ir juntas: <strong>de 40 a 60 %</strong> de las personas con depresión tiene además un trastorno de ansiedad. En la consulta de medicina interna casi nunca se presentan con su nombre: llegan como <strong>dolor, cansancio, insomnio, palpitaciones o falta de aire</strong>.</p>
<p style="margin:0;">Antes de recetar, cuatro preguntas: <strong>¿hay riesgo de suicidio?</strong>, <strong>¿ha tenido manía?</strong>, <strong>¿lo causa una enfermedad o una sustancia?</strong> y <strong>¿está embarazada o podría estarlo?</strong> Cada una cambia el tratamiento.</p>`;
export const definicionCite = [1, 3];

export const bibliografia = [
  'Lam RW, Kennedy SH, Adams C, Bahji A, Beaulieu S, Bhat V, et al. Canadian Network for Mood and Anxiety Treatments (CANMAT) 2023 update on clinical guidelines for management of major depressive disorder in adults. Can J Psychiatry. 2024;69(9):641-687. doi:10.1177/07067437241245384',
  'Bandelow B, Werner AM, Kopp I, Rudolf S, Wiltink J, Beutel ME. The German Guidelines for the treatment of anxiety disorders: first revision. Eur Arch Psychiatry Clin Neurosci. 2022;272(4):571-582. doi:10.1007/s00406-021-01324-1',
  'Katzman MA, Bleau P, Blier P, Chokka P, Kjernisted K, Van Ameringen M, et al. Canadian clinical practice guidelines for the management of anxiety, posttraumatic stress and obsessive-compulsive disorders. BMC Psychiatry. 2014;14(Suppl 1):S1. doi:10.1186/1471-244X-14-S1-S1',
  'Brunner E, Chen CA, Klein T, Maust D, Mazer-Amirshahi M, Mecca M, et al. Joint clinical practice guideline on benzodiazepine tapering: considerations when risks outweigh benefits. J Gen Intern Med. 2025;40(12):2814-2859. doi:10.1007/s11606-025-09499-2',
  'Aktürk Z, Hapfelmeier A, Fomenko A, Dümmler D, Eck S, Olm M, et al. Generalized Anxiety Disorder 7-item (GAD-7) and 2-item (GAD-2) scales for detecting anxiety disorders in adults. Cochrane Database Syst Rev. 2025;3(3):CD015455. doi:10.1002/14651858.CD015455',
  'García-Campayo J, Zamorano E, Ruiz MA, Pardo A, Pérez-Páramo M, López-Gómez V, et al. Cultural adaptation into Spanish of the generalized anxiety disorder-7 (GAD-7) scale as a screening tool. Health Qual Life Outcomes. 2010;8:8. doi:10.1186/1477-7525-8-8',
  'Vigod SN, Frey BN, Clark CT, Grigoriadis S, Barker LC, Brown HK, et al. Canadian Network for Mood and Anxiety Treatments 2024 clinical practice guideline for the management of perinatal mood, anxiety, and related disorders. Can J Psychiatry. 2025;70(6):429-489. doi:10.1177/07067437241303031',
  'Yatham LN, Kennedy SH, Parikh SV, Schaffer A, Bond DJ, Frey BN, et al. Canadian Network for Mood and Anxiety Treatments (CANMAT) and International Society for Bipolar Disorders (ISBD) 2018 guidelines for the management of patients with bipolar disorder. Bipolar Disord. 2018;20(2):97-170. doi:10.1111/bdi.12609',
  'US Preventive Services Task Force. Screening for depression and suicide risk in adults: US Preventive Services Task Force recommendation statement. JAMA. 2023;329(23):2057-2067. doi:10.1001/jama.2023.9297',
  'US Preventive Services Task Force. Screening for anxiety disorders in adults: US Preventive Services Task Force recommendation statement. JAMA. 2023;329(24):2163-2170. doi:10.1001/jama.2023.9301',
  'Spitzer RL, Kroenke K, Williams JB, Löwe B. A brief measure for assessing generalized anxiety disorder: the GAD-7. Arch Intern Med. 2006;166(10):1092-1097. doi:10.1001/archinte.166.10.1092',
  'Kroenke K, Spitzer RL, Williams JB. The PHQ-9: validity of a brief depression severity measure. J Gen Intern Med. 2001;16(9):606-613. doi:10.1046/j.1525-1497.2001.016009606.x'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que suele contar',
      tituloB: 'Lo que hay que preguntar',
      compensada: 'Depresión: cansancio, mal dormir, dolor, ya nada le interesa, no se concentra. Ansiedad: tensión muscular, preocupación que no para, palpitaciones, nudo en la garganta, crisis de miedo. A menudo ya tiene varios estudios normales.',
      descompensada: 'Directamente: ¿ha pensado en quitarse la vida? ¿Cómo? ¿Tiene con qué? Después: ¿ha tenido épocas de mucha energía durmiendo poco? ¿Alcohol, café, otras sustancias? ¿Qué fármacos toma? ¿Embarazo o parto reciente? ¿Vive violencia? ¿Qué dejó de hacer por esto?'
    },
    laboratorio: [
      { prueba: 'Biometría hemática', utilidad: 'Anemia como causa de cansancio y palpitaciones.' },
      { prueba: 'TSH', utilidad: 'El hipotiroidismo imita a la depresión, y el hipertiroidismo, a la ansiedad.' },
      { prueba: 'Glucosa y electrolitos', utilidad: 'Hipoglucemia que parece crisis de pánico. Sodio de base si toma un diurético y se dará un ISRS.' },
      { prueba: 'Enzimas hepáticas', utilidad: 'Alcohol, y antes de usar duloxetina o agomelatina.' },
      { prueba: 'Toxicología en orina', utilidad: 'Solo si hay sospecha de sustancias.' }
    ],
    no_invasivos: [
      { metodo: 'PHQ-2 y PHQ-9', interpretacion: 'Depresión. PHQ-2 de 2 o más: completar el PHQ-9. La pregunta 9 explora ideas de muerte.', cutoff: 'PHQ-9 de 10 o más' },
      { metodo: 'GAD-7 (calculadora disponible)', interpretacion: 'Ansiedad. Con 10 o más detecta 64 % de los casos de ansiedad generalizada y descarta bien (91 %). Un resultado bajo no la excluye.', cutoff: '10 o más' },
      { metodo: 'Escala de Edimburgo (EPDS)', interpretacion: 'Embarazo y posparto. Pregunta menos por síntomas físicos.', cutoff: '11 o más' }
    ],
    imagen: [
      { modalidad: 'Neuroimagen', hallazgos: 'No es de rutina. Sí con signos neurológicos, deterioro cognitivo nuevo o cambio brusco de conducta o personalidad.' },
      { modalidad: 'Electrocardiograma', hallazgos: 'No es de rutina en la depresión. Sí con cardiopatía si se dará un fármaco que prolonga el QT, y en la crisis con dolor torácico o palpitaciones.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'En la <strong>depresión</strong>, la gravedad decide. <strong>Leve</strong>: psicoterapia primero. <strong>Moderada</strong>: psicoterapia o antidepresivo. <strong>Grave</strong>: los dos. <strong>Con psicosis</strong>: antidepresivo más antipsicótico. <strong>Con peligro para la vida</strong>: terapia electroconvulsiva. En la <strong>ansiedad</strong>, decide de qué tipo es: qué teme y cuándo aparece.',
    escalas: [
      { nombre: 'Criterios de depresión mayor (DSM-5)', componentes: 'Nueve síntomas durante 2 semanas', formula: 'Al menos uno: ánimo deprimido o pérdida de interés. Los demás: apetito o peso, sueño, agitación o lentitud, cansancio, culpa o inutilidad, concentración, ideas de muerte.', interpretacion: '5 o más, casi todos los días, con malestar o pérdida de función.' },
      { nombre: 'GAD-7 (calculadora disponible)', componentes: '7 preguntas de 0 a 3 puntos', formula: 'Suma de 0 a 21.', interpretacion: '5 a 9: leve. 10 a 14: moderada. 15 o más: grave. Mide síntomas: no dice qué tipo de ansiedad es.' },
      { nombre: 'Tratamiento inicial de la depresión (calculadora disponible)', componentes: 'Gravedad · peligro · manía · embarazo · tratamiento previo', formula: 'Primero se descarta lo que cambia todo. Después manda la gravedad.', interpretacion: 'Con preferencia parecida, se elige lo que la persona prefiera y lo que tenga a su alcance.' },
      { nombre: 'Tratamiento inicial de la ansiedad (calculadora disponible)', componentes: 'Tipo de ansiedad · edad · embarazo · sustancias', formula: 'Terapia cognitivo-conductual, un ISRS o un IRSN, según el tipo.', interpretacion: 'Empezar con la mitad de la dosis.' },
      { nombre: 'Retiro de benzodiacepinas (calculadora disponible)', componentes: 'Días por semana · tiempo · dosis', formula: 'Convierte a diazepam: 10 mg equivalen a 0.5 de clonazepam, 2 de lorazepam o 1 de alprazolam.', interpretacion: 'Con riesgo de abstinencia: bajar de 5 a 10 % cada 2 a 4 semanas.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Depresión mayor', color: '#5a4e7c',
      definicion: 'Episodio de 2 semanas o más con cinco o más síntomas, que cambia a la persona y la limita.',
      fisiopatologia: 'No hay una causa única. Se suman la herencia, el maltrato en la infancia, el estrés, las enfermedades, el alcohol y el mal dormir.',
      epidemiologia: 'Es más frecuente en la mujer durante la juventud y la edad media. Hasta 60 % no se reconoce en atención primaria. En quien tiene diabetes, cardiopatía u otra enfermedad crónica, la frecuencia es de 10 a 30 %.',
      factores_riesgo: ['Familiares con depresión', 'Maltrato en la infancia', 'Enfermedad crónica', 'Trastorno de ansiedad', 'Alcohol u otras sustancias', 'Insomnio o trabajo nocturno', 'Embarazo, posparto y perimenopausia', 'Duelo, acoso o estrés laboral'],
      clinica: 'Ánimo bajo o nada le interesa. Duerme mal o de más, come menos o de más, está cansado, lento o inquieto, se siente culpable, no se concentra, piensa en morir. En la consulta médica suele quejarse de dolor o cansancio.',
      criterios_dx: '5 o más de 9 síntomas por 2 semanas; al menos uno es ánimo deprimido o pérdida de interés. PHQ-9 de 10 o más: tamizaje positivo, que se confirma con la entrevista. Si dura más de 2 años, se llama depresión persistente.',
      laboratorio: 'Biometría y TSH en la primera valoración. Lo demás, según la historia. Neuroimagen y electroencefalograma no son de rutina.',
      dx_diferencial: 'Trastorno bipolar, hipotiroidismo, anemia, apnea del sueño, alcohol, duelo, demencia en el mayor. Desde los 60 años, ver el tema «Depresión en el adulto mayor».',
      tx_medico: 'Explicar qué es y que mejora. Psicoterapia, sueño regular, ejercicio, menos alcohol. Citar pronto.',
      tx_farmacologico: 'Leve: psicoterapia primero. Moderada: psicoterapia o antidepresivo, según lo que prefiera. Grave: los dos juntos.',
      criterios_uci: 'Ideas de suicidio con plan o intención, psicosis, catatonia, o dejar de comer y beber.',
      criterios_tips: 'El USPSTF recomienda tamizar a todos los adultos. CANMAT, a quien tiene factores de riesgo. Los dos piden tener cómo atender a quien salga positivo.',
      criterios_trasplante: 'Repetir el PHQ-9 cada 2 a 4 semanas hasta la remisión: 4 puntos o menos.',
      pronostico: 'Con el primer antidepresivo, cerca de la mitad mejora a las 8 semanas y un tercio llega a la remisión. De 20 a 30 % de los episodios dura más de 2 años.',
      algoritmo: ['PHQ-2 y PHQ-9', 'Entrevista: 5 síntomas, 2 semanas', '¿Suicidio?', '¿Manía previa?', 'Biometría y TSH', 'Gravedad', 'Tratar y medir cada 2 a 4 semanas']
    },
    {
      nombre: 'Bipolaridad que parece depresión', color: '#7a3b2e',
      figura: 'unipolar-bipolar',
      definicion: 'Depresión en una persona que ha tenido manía (tipo I) o hipomanía (tipo II), aunque no lo cuente.',
      fisiopatologia: 'El trastorno suele empezar con una depresión. La persona recuerda sus épocas altas como «cuando estaba bien».',
      epidemiologia: 'Afecta a 2 o 3 % de la población. El diagnóstico tarda hasta 10 años, y el error más frecuente es llamarlo depresión mayor.',
      factores_riesgo: ['Familiar con trastorno bipolar', 'Primera depresión antes de los 25 años', 'Cinco episodios o más', 'Psicosis durante la depresión', 'Depresión o psicosis posparto', 'Manía al tomar un antidepresivo'],
      clinica: 'Durante la depresión duerme y come de más, siente el cuerpo pesado, está irritable o con pensamientos acelerados. En la manía casi no duerme y no lo resiente, habla sin parar, se siente grandioso, gasta o se arriesga.',
      criterios_dx: '<strong>Manía</strong>: 1 semana o más (o cualquier duración si se hospitaliza) con 3 síntomas o más, y daño importante, hospitalización o psicosis. <strong>Hipomanía</strong>: 4 días seguidos o más, otros lo notan, sin ese daño ni psicosis.',
      laboratorio: 'No hay prueba que lo confirme. Pedir TSH y, si se sospecha, toxicología: los estimulantes imitan la manía.',
      dx_diferencial: 'Depresión mayor, trastorno límite de la personalidad, déficit de atención, sustancias, hipertiroidismo.',
      tx_medico: 'Preguntar también a la familia. No recetar en la duda: referir a psiquiatría.',
      tx_farmacologico: '<strong>No dar un antidepresivo solo</strong> en el trastorno bipolar tipo I. Primera línea en la depresión bipolar I: quetiapina, litio, lamotrigina o lurasidona. Lo inicia el psiquiatra. Si aparece manía con un antidepresivo, suspenderlo.',
      criterios_uci: 'Manía, psicosis o depresión con ideas de suicidio: valoración psiquiátrica el mismo día.',
      criterios_tips: 'Pregunta útil: «¿Ha tenido varios días durmiendo 3 o 4 horas, sin cansarse, con más energía de lo normal?». Los cuestionarios fallan mucho: no sustituyen la entrevista.',
      criterios_trasplante: 'Si inicia un antidepresivo con duda razonable, verlo a la semana o dos y avisar a la familia qué vigilar.',
      pronostico: 'Es de por vida y recurrente, pero controlable. El riesgo de suicidio es alto. El litio ayuda a prevenirlo.',
      algoritmo: ['Depresión', '¿Días de mucha energía con poco sueño?', '¿Familiar bipolar? ¿Inicio joven?', 'Hablar con la familia', 'Sospecha: no recetar el antidepresivo', 'Psiquiatría']
    },
    {
      nombre: 'Ansiedad generalizada', color: '#3d5a73',
      figura: 'que-ansiedad',
      definicion: 'Preocupación excesiva por muchas cosas, la mayoría de los días, durante 6 meses o más, que la persona no logra controlar.',
      fisiopatologia: 'El sistema de alarma queda encendido sin un peligro real. La tensión constante produce los síntomas del cuerpo.',
      epidemiologia: 'Cerca de 2 % de los adultos en un año. Es el doble de frecuente en la mujer.',
      factores_riesgo: ['Ser mujer', 'Familiares con ansiedad', 'Depresión u otra ansiedad', 'Maltrato o trauma en la infancia', 'Enfermedad crónica'],
      clinica: 'Tensión muscular, cansancio, mal dormir, irritabilidad, no se concentra. De 60 a 94 % tiene dolores de cabeza, espalda o pecho, y por eso consulta.',
      criterios_dx: 'Preocupación la mayoría de los días por 6 meses, difícil de controlar, con 3 o más de 6: inquietud, cansancio, mala concentración, irritabilidad, tensión muscular, mal dormir. Que cause malestar o limite, y no la explique una sustancia ni una enfermedad.',
      laboratorio: 'Según los síntomas: biometría, glucosa, TSH, electrolitos y enzimas hepáticas.',
      dx_diferencial: 'Hipertiroidismo, exceso de cafeína, abstinencia de alcohol o de benzodiacepinas, depresión, otros trastornos de ansiedad.',
      tx_medico: 'Terapia cognitivo-conductual: es la psicoterapia con más pruebas. Explicar el círculo entre preocupación y síntomas. Reducir cafeína y alcohol. Ejercicio como apoyo.',
      tx_farmacologico: 'Al día: <strong>escitalopram</strong> de 10 a 20 mg, <strong>duloxetina</strong> de 60 a 120 mg, <strong>venlafaxina</strong> de 75 a 225 mg o paroxetina de 20 a 50 mg. Canadá incluye la sertralina en primera línea; en Alemania no está autorizada para esto. Pregabalina, de 150 a 600 mg: no es la primera opción, y se evita si hay abuso de sustancias.',
      criterios_uci: 'Ideas de suicidio: la ansiedad sola también aumenta el riesgo de intentos.',
      criterios_tips: 'Propranolol y benzodiacepinas no son tratamiento de fondo.',
      criterios_trasplante: 'Cada 2 semanas las primeras 6, y luego cada mes. Repetir el GAD-7.',
      pronostico: 'Suele ser crónica, con altas y bajas. Mejora con tratamiento, y se mantiene al menos de 6 a 12 meses después de la remisión.',
      algoritmo: ['Preocupación por casi todo, 6 meses', '3 de 6 síntomas', 'Descartar tiroides, cafeína y abstinencia', '¿Depresión? ¿Suicidio?', 'Terapia cognitivo-conductual o fármaco', 'Revisar en 2 semanas']
    },
    {
      nombre: 'Trastorno de pánico y agorafobia', color: '#8c2e3a',
      definicion: '<strong>Pánico</strong>: crisis de miedo repetidas que llegan sin aviso, y el temor a que vuelvan. <strong>Agorafobia</strong>: evitar lugares de donde sería difícil salir o recibir ayuda.',
      fisiopatologia: 'La persona interpreta una sensación normal del cuerpo, como un latido fuerte, como señal de peligro. El miedo aumenta la sensación, y el círculo se cierra.',
      epidemiologia: 'El pánico, con o sin agorafobia, afecta a cerca de 6 % de los adultos en un año. Es más frecuente en la mujer.',
      factores_riesgo: ['Ser mujer', 'Depresión', 'Otro trastorno de ansiedad', 'Alcohol u otras sustancias'],
      clinica: 'Palpitaciones, sudor, temblor, ahogo, dolor de pecho, náusea, mareo, hormigueo, miedo a morir o a perder el control. Llega a su máximo en minutos. Entre crisis, evita salir solo, el transporte o las multitudes.',
      criterios_dx: '<strong>Crisis</strong>: 4 o más de 13 síntomas, con máximo en minutos. <strong>Trastorno</strong>: crisis inesperadas repetidas y 1 mes o más de temor a otra, o de cambios en la conducta. <strong>Agorafobia</strong>: miedo a 2 o más de 5 situaciones, por 6 meses o más: transporte, espacios abiertos, espacios cerrados, filas o multitudes, estar solo fuera de casa.',
      laboratorio: 'Una vez, y dirigido: electrocardiograma, biometría, glucosa y TSH. No repetirlos en cada crisis.',
      dx_diferencial: 'Arritmia, síndrome coronario, embolia pulmonar, asma, hipoglucemia, hipertiroidismo, crisis epiléptica, cafeína, estimulantes, broncodilatadores.',
      tx_medico: 'Terapia cognitivo-conductual con exposición: aprende que la sensación no es peligrosa y vuelve a los lugares que evita.',
      tx_farmacologico: 'Al día: <strong>sertralina</strong> de 50 a 150 mg, <strong>escitalopram</strong> de 10 a 20, citalopram de 20 a 40, paroxetina de 20 a 50 o <strong>venlafaxina</strong> de 75 a 225. Empezar con la mitad: al inicio puede aumentar la inquietud. Clomipramina de 75 a 250 mg, si fallan los anteriores.',
      criterios_uci: 'Síncope, dolor torácico de esfuerzo, saturación baja o electrocardiograma anormal: no es una crisis de pánico hasta demostrarlo.',
      criterios_tips: 'Tener una crisis aislada no es tener el trastorno. No enseñar a respirar en una bolsa.',
      criterios_trasplante: 'Cada 2 semanas las primeras 6. Preguntar qué lugares volvió a visitar: importa más que contar crisis.',
      pronostico: 'Bueno con tratamiento. Sin él, la evitación puede dejar a la persona en casa.',
      algoritmo: ['Crisis con máximo en minutos', 'Descartar causa médica una vez', '¿Inesperadas y con temor de 1 mes?', '¿Qué evita?', 'Terapia con exposición o ISRS', 'Empezar con media dosis']
    },
    {
      nombre: 'Ansiedad social y fobias', color: '#4f6b3a',
      definicion: '<strong>Ansiedad social</strong>: miedo a que otros lo observen y lo juzguen. <strong>Fobia específica</strong>: miedo a algo concreto, como animales, alturas, sangre o volar.',
      fisiopatologia: 'Evitar alivia de inmediato, y por eso el miedo se mantiene: la persona nunca comprueba que no pasaba nada.',
      epidemiologia: 'En un año, la fobia específica afecta a cerca de 10 % y la ansiedad social a cerca de 3 %. La fobia suele empezar en la infancia.',
      factores_riesgo: ['Inicio en la infancia', 'Ser mujer', 'Depresión', 'Condición visible, como temblor o tartamudeo'],
      clinica: 'Se sonroja, tiembla o suda al hablar en público, comer frente a otros o conocer gente. Falta al trabajo o a la escuela. Puede beber para tolerarlo.',
      criterios_dx: 'Miedo desproporcionado que aparece casi siempre ante la situación, que evita o soporta con mucho malestar, por 6 meses o más, y que limita su vida. En la social, el temor es a ser juzgado.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Timidez, pánico (teme a la crisis, no al avión), autismo, depresión, temblor esencial.',
      tx_medico: 'Terapia de exposición: acercarse poco a poco a lo que teme, en la vida real y sin huir. En la fobia específica es el tratamiento de elección.',
      tx_farmacologico: 'Ansiedad social, al día: escitalopram de 10 a 20 mg, sertralina de 50 a 150, paroxetina de 20 a 50 o venlafaxina de 75 a 225. Fobia específica: sin fármacos de fondo. El betabloqueador solo sirve, según la experiencia clínica, para una presentación puntual en público.',
      criterios_uci: 'Ideas de suicidio o consumo de alcohol para poder salir de casa.',
      criterios_tips: 'La fobia a sangre y agujas importa en el hospital: hace que la persona evite análisis, vacunas y cirugías.',
      criterios_trasplante: 'Acordar metas concretas: pedir la palabra en una junta, subir a un elevador.',
      pronostico: 'La fobia específica responde muy bien a la exposición. La ansiedad social suele durar años si no se trata.',
      algoritmo: ['¿Qué situación teme?', '¿Teme el juicio de otros? Social', '¿Un objeto concreto? Fobia', '6 meses y limita', 'Exposición', 'Social: valorar ISRS']
    },
    {
      nombre: 'Obsesiones y estrés postraumático', color: '#6b5a2e',
      definicion: '<strong>Trastorno obsesivo-compulsivo</strong>: ideas que se imponen y rituales para calmarlas. <strong>Estrés postraumático</strong>: revivir un hecho grave durante más de 1 mes. El DSM-5 ya no los llama trastornos de ansiedad, pero se confunden con ellos.',
      fisiopatologia: 'En el obsesivo, el ritual alivia por un momento y refuerza la idea. En el postraumático, el recuerdo se activa como si el hecho estuviera pasando otra vez.',
      epidemiologia: 'Muchas personas esconden sus síntomas por vergüenza. Se detectan solo si se pregunta.',
      factores_riesgo: ['Violencia, accidente o abuso', 'Haber visto una muerte violenta', 'Depresión', 'Posparto, para las obsesiones', 'Tics'],
      clinica: 'Obsesivo: lavarse hasta lastimarse, revisar la puerta muchas veces, contar o rezar en silencio. Postraumático: pesadillas, recuerdos que irrumpen, sobresaltos, evita el lugar, irritable, no duerme.',
      criterios_dx: '<strong>Obsesivo-compulsivo</strong>: obsesiones, compulsiones o ambas, que ocupan más de 1 hora al día o limitan. <strong>Postraumático</strong>: hecho traumático más 1 síntoma de intrusión, 1 de evitación, 2 de ánimo o ideas negativas y 2 de alerta, por más de 1 mes. Antes del mes puede ser estrés agudo.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Psicosis (en la obsesión, la persona suele reconocer la idea como excesiva), ansiedad generalizada, trastorno de adaptación, traumatismo craneal.',
      tx_medico: 'Referir a psicoterapia: exposición con prevención del ritual en el obsesivo, y terapia centrada en el trauma en el postraumático. Preguntar si hoy está a salvo.',
      tx_farmacologico: 'Obsesivo-compulsivo: un ISRS (escitalopram, fluoxetina, fluvoxamina, paroxetina o sertralina). Postraumático: sertralina, fluoxetina, paroxetina o venlafaxina. <strong>Alprazolam y clonazepam no se recomiendan en el postraumático</strong>, ni clonazepam en el obsesivo.',
      criterios_uci: 'Riesgo de suicidio o violencia que continúa.',
      criterios_tips: 'Preguntas útiles: «¿Hay ideas que no puede sacar de su mente?» y «¿Vivió algo que vuelve en sueños?». Una madre con ideas intrusivas de dañar a su bebé, que la horrorizan, suele tener obsesiones y no psicosis.',
      criterios_trasplante: 'Referir a psiquiatría. Mientras tanto, citar cada 2 a 4 semanas.',
      pronostico: 'En el obsesivo, responde de 40 a 60 % con un ISRS, frente a menos de 20 % con placebo.',
      algoritmo: ['Ansiedad que no encaja', '¿Ideas y rituales?', '¿Un hecho traumático?', '¿Está a salvo?', 'ISRS, no benzodiacepinas', 'Psicoterapia especializada']
    },
    {
      nombre: 'Enfermedades y sustancias que la imitan', color: '#8a4a2e',
      definicion: 'Síntomas de depresión o ansiedad causados por otra enfermedad, un fármaco, una droga o su abstinencia.',
      fisiopatologia: 'El exceso de adrenalina, la falta de oxígeno o la hipoglucemia producen las mismas sensaciones que el miedo.',
      epidemiologia: 'Quien tiene ansiedad padece con más frecuencia hipertensión, enfermedad tiroidea, respiratoria y digestiva. Encontrar una no descarta la otra.',
      factores_riesgo: ['Inicio sin historia previa ni motivo', 'Fármaco nuevo', 'Alcohol diario', 'Mucho café o bebidas energéticas', 'Broncodilatadores', 'Suspender una benzodiacepina'],
      clinica: 'Sospecharlo con pérdida de peso, temblor, fiebre, síncope, crisis durante el sueño o el esfuerzo, o alteración de la conciencia.',
      criterios_dx: 'Relación en el tiempo con la enfermedad o la sustancia, y mejoría al corregirla. Imitan el pánico: tiroides, hipoglucemia, crisis epilépticas y cardiopatía. También descongestivos, estimulantes, broncodilatadores y cafeína.',
      laboratorio: 'Biometría, glucosa, TSH, electrolitos y enzimas hepáticas. Toxicología si hay sospecha.',
      dx_diferencial: 'Feocromocitoma si hay crisis con presión muy alta, cefalea y sudor. Apnea del sueño si el cansancio va con ronquido. Abstinencia de alcohol si hay temblor y dejó de beber.',
      tx_medico: 'Tratar la causa y volver a valorar. Si la ansiedad o la depresión siguen, tratarlas también.',
      tx_farmacologico: 'Completar la exploración y el laboratorio antes de iniciar un antidepresivo. Cambiar el fármaco sospechoso si se puede. En la abstinencia de alcohol, ver el tema «Supresión alcohólica»: ahí las benzodiacepinas sí son el tratamiento.',
      criterios_uci: 'Delirium, convulsión, signos vitales inestables o intoxicación.',
      criterios_tips: 'No es «orgánico o de los nervios»: a menudo son las dos cosas.',
      criterios_trasplante: 'Citar en 2 a 4 semanas tras corregir la causa, con PHQ-9 y GAD-7.',
      pronostico: 'Depende de la causa. Tratar la ansiedad mejora también el control de la enfermedad crónica.',
      algoritmo: ['Datos que no encajan', 'Lista de fármacos, café y alcohol', 'Exploración y signos vitales', 'Estudios dirigidos', 'Tratar la causa', 'Repetir las escalas']
    },
    {
      nombre: 'Riesgo de suicidio en la consulta', color: '#8c2e3a',
      definicion: 'Ideas, planes o actos para quitarse la vida. Se pregunta siempre, a solas y con palabras claras. Preguntar no «mete la idea».',
      fisiopatologia: 'Suele ser una crisis que pasa. Ganar tiempo y alejar los medios salva vidas.',
      epidemiologia: 'Tener un trastorno de ansiedad multiplica por 1.7 a 2.5 el riesgo de intentos. Con depresión además, sube más.',
      factores_riesgo: ['Plan elaborado o intención', 'Desesperanza', 'Ansiedad', 'Impulsividad', 'Psicosis', 'Alcohol u otras sustancias', 'Estrés postraumático', 'Insomnio', 'Dolor crónico', 'Violencia o deudas'],
      clinica: '«Estarían mejor sin mí.» Despedidas, regalar cosas, comprar o juntar pastillas. A veces, una calma repentina tras semanas de angustia.',
      criterios_dx: 'Preguntar en orden: deseo de morir, ideas, método, plan, intención, acceso a los medios, intentos previos. <strong>Riesgo alto</strong>: ideas con intención, o síntomas psicóticos. Las escalas no predicen bien: ayudan, pero no deciden.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Autolesión sin intención de morir: también requiere valoración.',
      tx_medico: 'Riesgo alto: no dejarlo solo, psiquiatría el mismo día y, a menudo, hospitalizar. En los demás, <strong>plan de seguridad por escrito</strong>: señales de alerta, qué le ayuda, con quién distraerse, a quién pedir ayuda, qué profesional llamar y cómo hacer segura la casa. En México, Línea de la Vida: 800 911 2000, las 24 horas.',
      tx_farmacologico: 'Preferir un ISRS y evitar los tricíclicos: son letales en sobredosis. Recetar para pocos días. En menores de 25 años los antidepresivos pueden aumentar las ideas suicidas; entre los 25 y los 65 no cambian el riesgo. Vigilar más el primer mes y el mes después de suspenderlos.',
      criterios_uci: 'Plan o intención, intento reciente, psicosis, o nadie que lo acompañe.',
      criterios_tips: 'Pedir a la familia que guarde medicamentos, armas y plaguicidas. El primer mes del tratamiento es el de más cuidado.',
      criterios_trasplante: 'Llamada o cita en menos de 1 semana. Revisar el plan en cada visita.',
      pronostico: 'La mayoría de quienes sobreviven a una crisis no muere por suicidio después. Tratar la depresión reduce el riesgo.',
      algoritmo: ['Preguntar a solas', 'Ideas, método, plan, intención', '¿Intención o psicosis? No dejarlo solo', 'Psiquiatría hoy', 'Si no: plan de seguridad', 'Alejar los medios', 'Cita en menos de 1 semana']
    },
    {
      nombre: 'Crisis de pánico en urgencias', color: '#a8562a',
      definicion: 'Miedo súbito con síntomas físicos intensos, que llega a su máximo en minutos y cede solo.',
      fisiopatologia: 'La descarga de adrenalina acelera el corazón y la respiración. Al respirar de más baja el CO₂, y eso causa mareo y hormigueo.',
      epidemiologia: 'Las crisis también ocurren en la depresión, en otros trastornos de ansiedad y en personas sin ninguno.',
      factores_riesgo: ['Crisis previas', 'Cafeína o estimulantes', 'Dejar una benzodiacepina o el alcohol', 'Estrés reciente'],
      clinica: 'Ahogo con saturación normal, palpitaciones, opresión de pecho, manos dormidas, sensación de muerte.',
      criterios_dx: 'Crisis: 4 o más de 13 síntomas, con máximo en minutos. En urgencias, el diagnóstico exige exploración, signos vitales y electrocardiograma normales, sin datos de otra causa.',
      laboratorio: 'Electrocardiograma y glucosa capilar. Troponina, dímero D o gases solo si la historia lo justifica. TSH después, en la consulta.',
      dx_diferencial: 'Síndrome coronario, embolia pulmonar, taquicardia supraventricular, asma, hipoglucemia, abstinencia, intoxicación por estimulantes.',
      tx_medico: 'Sentarse con la persona y explicar con calma qué pasa: con eso suele bastar. Respirar más despacio. No decir «no tiene nada».',
      tx_farmacologico: 'La mayoría no necesita fármacos. Si es grave y no cede: <strong>lorazepam, 1 a 2.5 mg</strong>, una sola vez. No enviar a casa con una receta abierta de benzodiacepinas.',
      criterios_uci: 'Síncope, hipoxemia, taquicardia que no baja, dolor torácico típico o alteración de la conciencia.',
      criterios_tips: 'La saturación normal no descarta una embolia. Un primer episodio después de los 40 años merece más estudio.',
      criterios_trasplante: 'Cita en 1 o 2 semanas para buscar trastorno de pánico, depresión y consumo de sustancias.',
      pronostico: 'La crisis cede sola. Sin explicación ni seguimiento, muchos vuelven a urgencias.',
      algoritmo: ['Signos vitales y electrocardiograma', '¿Algo anormal? Estudiarlo', 'Normal: explicar con calma', 'Grave: lorazepam una vez', 'Preguntar por suicidio', 'Cita en 1 a 2 semanas']
    },
    {
      nombre: 'Embarazo y posparto', color: '#7e4a6a',
      definicion: 'Depresión o ansiedad durante el embarazo o los meses después del parto. No es la tristeza leve de los primeros días.',
      fisiopatologia: 'Se juntan los cambios hormonales, el mal dormir, la falta de apoyo y la predisposición previa.',
      epidemiologia: 'Tras el parto, cerca de 7 % tiene depresión mayor y hasta 19 %, síntomas importantes. La ansiedad llega a 20 %. La psicosis posparto es rara: 1 o 2 de cada 1000 partos.',
      factores_riesgo: ['Depresión o ansiedad previas', 'Suspender el tratamiento al saberse embarazada', 'Poco apoyo', 'Violencia', 'Trastorno bipolar', 'Psicosis posparto previa'],
      clinica: '<strong>Tristeza posparto</strong>: llanto fácil y cambios de ánimo leves, en 40 a 80 % de las madres; cede sola en poco tiempo. <strong>Depresión</strong>: persiste, le impide disfrutar o cuidar. <strong>Psicosis</strong>: en general la primera semana, con delirios, confusión, agitación.',
      criterios_dx: 'Escala de Edimburgo de 11 o más, o PHQ-9 de 10 o más, y confirmar con la entrevista. Preguntar siempre por manía previa y por ideas de dañarse o de dañar al bebé.',
      laboratorio: 'TSH, y biometría o ferritina: la tiroiditis y la anemia posparto son frecuentes.',
      dx_diferencial: 'Tristeza posparto, trastorno bipolar, tiroiditis, anemia, obsesiones sobre el bebé.',
      tx_medico: 'Leve o moderada: psicoterapia, apoyo en casa, ejercicio y proteger el sueño, con alguien que cubra una toma nocturna.',
      tx_farmacologico: 'Embarazo y lactancia: <strong>sertralina, escitalopram o citalopram</strong>. Si ya respondió a otro, puede ser el mejor para ella. No suspenderlo cerca del parto. <strong>Evitar ácido valproico</strong> en cualquier mujer que pueda embarazarse. Doxepina no se recomienda en la lactancia.',
      criterios_uci: '<strong>Psicosis posparto</strong>: urgencia por riesgo de suicidio y de infanticidio. No dejarla sola con el bebé. Hospitalizar.',
      criterios_tips: 'Los ISRS casi no aumentan el riesgo de malformaciones. Hasta 30 % de los recién nacidos expuestos tiene irritabilidad o temblor, que ceden en 2 o 3 días. No tratar la depresión también daña.',
      criterios_trasplante: 'Cada 1 a 3 semanas mientras haya síntomas. Coordinar con obstetricia y pediatría.',
      pronostico: 'Buena respuesta al tratamiento. Vigilar el siguiente embarazo.',
      algoritmo: ['Escala de Edimburgo', '¿Manía previa?', '¿Ideas de daño? ¿Psicosis? Urgencias', 'TSH y ferritina', 'Leve o moderada: psicoterapia', 'Grave: sertralina o escitalopram', 'Cita en 1 a 3 semanas']
    },
    {
      nombre: 'Psicoterapia y ejercicio', color: '#3f6b52',
      definicion: 'Tratamientos sin fármacos con eficacia demostrada. No son «echarle ganas» ni platicar.',
      fisiopatologia: 'La terapia cognitivo-conductual cambia cómo se interpreta y qué se hace. La activación conductual recupera las actividades que daban sentido.',
      epidemiologia: 'En la depresión leve y moderada, la psicoterapia y los fármacos funcionan parecido. A los 6 a 12 meses, la psicoterapia protege algo más.',
      factores_riesgo: ['Barreras: costo', 'Pocos terapeutas', 'Lista de espera', 'Creer que es solo platicar'],
      clinica: 'Conviene cuando la depresión es leve o moderada, hay ansiedad, un problema concreto que resolver, embarazo o la persona no quiere fármacos.',
      criterios_dx: 'Primera línea en la depresión: cognitivo-conductual, interpersonal y activación conductual, de 12 a 16 sesiones. En la ansiedad: cognitivo-conductual, con exposición si hay pánico o fobias.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Depresión grave o con psicosis: la psicoterapia sola no alcanza.',
      tx_medico: '<strong>Ejercicio</strong>: 30 a 40 minutos, 3 o 4 veces por semana, durante 9 semanas o más. En la depresión leve puede ser el único tratamiento; en la moderada, un apoyo. En la depresión de invierno, luz brillante por la mañana.',
      tx_farmacologico: 'Combinar psicoterapia y antidepresivo en la depresión grave o recurrente. La hierba de San Juan ayuda en la leve, pero <strong>interactúa con muchos fármacos</strong> (induce la CYP3A4) y no se mezcla con un ISRS.',
      criterios_uci: 'Riesgo de suicidio, psicosis o no comer: no esperar una cita de psicoterapia.',
      criterios_tips: 'Si no hay terapeuta: programas guiados en línea, grupos, y recetar una actividad agradable al día con hora fija.',
      criterios_trasplante: 'Preguntar a las 4 semanas si fue, cuántas sesiones lleva y si hace las tareas.',
      pronostico: 'Lo aprendido dura después de terminar. Añadir psicoterapia ayuda a dejar el antidepresivo.',
      algoritmo: ['¿Leve o moderada?', 'Preguntar qué prefiere', '¿Hay terapeuta?', 'Sí: cognitivo-conductual', 'No: programa guiado y ejercicio', 'Medir a las 4 semanas']
    },
    {
      nombre: 'Elegir el antidepresivo', color: '#2e6b6b',
      definicion: 'La eficacia es parecida entre los de primera línea. Se elige por efectos adversos, interacciones, costo y lo que ya le funcionó.',
      fisiopatologia: 'Los <strong>ISRS</strong> aumentan la serotonina. Los <strong>IRSN</strong>, también la noradrenalina, y ayudan en el dolor. Bupropión actúa sobre dopamina y noradrenalina.',
      epidemiologia: 'En los metaanálisis responden algo mejor escitalopram, sertralina, paroxetina, venlafaxina, mirtazapina, bupropión, vortioxetina y agomelatina. La diferencia es pequeña.',
      factores_riesgo: ['Lo que cambia la elección:', 'Embarazo', 'Dolor crónico', 'Problemas sexuales', 'Peso', 'Insomnio', 'Convulsiones', 'Otros fármacos'],
      clinica: 'Preguntar qué efecto toleraría peor: subir de peso, perder el deseo sexual o el sueño durante el día. Eso predice si lo seguirá tomando.',
      criterios_dx: 'Al día: sertralina de 50 a 200 mg, escitalopram de 10 a 20, citalopram de 20 a 40, fluoxetina de 20 a 60, paroxetina de 20 a 50. Venlafaxina de 75 a 225, duloxetina de 60 a 120, desvenlafaxina de 50 a 100. Mirtazapina de 30 a 60, bupropión de 150 a 450, vortioxetina de 10 a 20.',
      laboratorio: 'Sodio de base con diurético o edad avanzada. Presión arterial con un IRSN. Pruebas hepáticas con agomelatina.',
      dx_diferencial: 'Si ansiedad y depresión van juntas, un ISRS o un IRSN trata las dos.',
      tx_medico: 'Decidir con la persona. Explicar que los efectos adversos llegan antes que la mejoría y que no crea adicción.',
      tx_farmacologico: 'De entrada: <strong>sertralina o escitalopram</strong>. Con dolor: duloxetina. Con insomnio y bajo peso: mirtazapina. Si le preocupa la función sexual: bupropión, mirtazapina o vortioxetina. <strong>Menos convenientes para empezar</strong>: paroxetina (peso, retirada, interacciones), fluvoxamina (interacciones). Tricíclicos: segunda línea.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'El bupropión no es un tratamiento de primera línea para la ansiedad. Las pruebas genéticas de rutina no se recomiendan para elegir.',
      criterios_trasplante: 'Preguntar por efectos adversos en las primeras 2 semanas. Medir con la escala a las 2 a 4 semanas.',
      pronostico: 'Mejorar 20 % o más a las 2 a 4 semanas predice que seguirá mejorando.',
      algoritmo: ['¿Qué le funcionó antes?', '¿Embarazo? ¿Manía previa?', 'Revisar interacciones', '¿Dolor, sueño, peso, sexo?', 'Sertralina o escitalopram si nada pesa', 'Cita en 2 semanas']
    },
    {
      nombre: 'Seguridad de los antidepresivos', color: '#8a6a2e',
      definicion: 'Efectos adversos e interacciones que el internista debe prever: sangrado, sodio bajo, QT, presión, serotonina.',
      fisiopatologia: 'Los ISRS quitan serotonina a las plaquetas y pueden causar retención de agua. Fluoxetina y paroxetina bloquean la CYP2D6. Fluvoxamina, la 1A2, la 2C19 y la 3A4.',
      epidemiologia: 'Sangrado digestivo, sodio bajo, daño hepático y QT largo son más importantes desde los 65 años.',
      factores_riesgo: ['AINE, antiagregante o anticoagulante', 'Diurético', 'Más de 65 años', 'Cardiopatía', 'Hipertensión sin control', 'Tramadol, triptanos o linezolid', 'Epilepsia, con bupropión'],
      clinica: '<strong>Exceso de serotonina</strong>: horas después de añadir o subir un fármaco, con agitación, temblor, sudor, diarrea, reflejos muy vivos y, en lo grave, fiebre y rigidez. <strong>Sodio bajo</strong>: confusión, náusea, caídas.',
      criterios_dx: 'Relación en el tiempo con el fármaco. Lo más peligroso es combinar un IMAO con otro serotoninérgico: dejar <strong>2 semanas</strong> entre ellos, y <strong>5</strong> si el anterior era fluoxetina.',
      laboratorio: 'Sodio si hay confusión, náusea o caídas. Electrocardiograma con cardiopatía y un fármaco que prolonga el QT. Presión arterial con los IRSN.',
      dx_diferencial: 'Síndrome neuroléptico maligno, abstinencia de alcohol, tirotoxicosis, infección del sistema nervioso, síntomas de retirada.',
      tx_medico: 'Preguntar por fármacos sin receta y herbolarios. Avisar de náusea y dolor de cabeza los primeros días.',
      tx_farmacologico: 'Con AINE: retirarlo o añadir un inhibidor de la bomba de protones. Con diurético: medir el sodio, o elegir otro. Citalopram alarga el QT; en la práctica el riesgo es bajo.',
      criterios_uci: 'Fiebre con rigidez, convulsión, arritmia o sobredosis de un tricíclico.',
      criterios_tips: 'Fluoxetina y paroxetina restan efecto a tamoxifeno, codeína y tramadol, que dependen de la CYP2D6. Los efectos sexuales se callan: hay que preguntarlos.',
      criterios_trasplante: 'Presión arterial y peso en cada visita con los fármacos que los elevan.',
      pronostico: 'La náusea y la inquietud del inicio suelen ceder en 1 o 2 semanas. Los efectos sexuales suelen persistir.',
      algoritmo: ['Lista completa de fármacos', '¿IMAO, linezolid, tramadol?', '¿AINE o anticoagulante?', '¿Diurético? Sodio', '¿Cardiopatía? Electrocardiograma', 'Revisar a las 2 semanas']
    },
    {
      nombre: 'Cuando no mejora', color: '#a8562a',
      figura: 'linea-respuesta',
      definicion: 'Menos de 20 % de mejoría a las 4 semanas, o síntomas que quedan después de un tratamiento completo.',
      fisiopatologia: 'Lo más común no es un cerebro «resistente», sino dosis baja, pastillas olvidadas, alcohol o un diagnóstico incompleto.',
      epidemiologia: 'A las 8 semanas, la mitad responde y un tercio remite con el primer fármaco. De quienes no remiten, solo uno de cada cuatro lo logra con el segundo.',
      factores_riesgo: ['No tomarlo a diario', 'Dosis insuficiente', 'Bipolaridad no vista', 'Alcohol', 'Apnea del sueño', 'Hipotiroidismo o anemia', 'Violencia o deudas que continúan'],
      clinica: 'Duerme mejor, pero no disfruta. O todo sigue igual. O está peor y más inquieto.',
      criterios_dx: '<strong>Respuesta</strong>: baja 50 % o más el puntaje. <strong>Remisión</strong>: PHQ-9 de 4 o menos. Mejoría menor de 20 % a las 4 semanas con dosis adecuada: hay que cambiar algo.',
      laboratorio: 'Biometría y TSH si no se hicieron. Con aripiprazol u otro antipsicótico: peso, glucosa y lípidos.',
      dx_diferencial: 'Trastorno bipolar, estrés postraumático, sustancias, apnea, trastorno de la personalidad, enfermedad médica.',
      tx_medico: 'Confirmar que lo toma. Revisar el diagnóstico. Añadir psicoterapia.',
      tx_farmacologico: '1) Subir la dosis hasta el máximo tolerado. 2) Sin mejoría o mala tolerancia: <strong>cambiar</strong>. 3) Mejoría parcial y buena tolerancia: <strong>añadir</strong> aripiprazol, de 2 a 10 mg al día, o brexpiprazol, de 0.5 a 2 mg. En ansiedad: cambiar si no hay respuesta a las 4 a 6 semanas; subir si es parcial.',
      tx_intervencionista: 'Estimulación magnética transcraneal o terapia electroconvulsiva, desde psiquiatría.',
      criterios_uci: 'Empeoramiento con ideas de suicidio, psicosis o agitación de inicio reciente.',
      criterios_tips: 'Con aripiprazol, la inquietud de piernas (acatisia) parece ansiedad: preguntar si no puede quedarse quieto.',
      criterios_trasplante: 'Tras cada cambio, escala en 2 a 4 semanas. Referir a psiquiatría si fallan dos fármacos bien usados.',
      pronostico: 'La probabilidad de remisión baja con cada fármaco que falla. Por eso no conviene pasar meses con una dosis que no sirve.',
      algoritmo: ['¿Lo toma? ¿Qué dosis?', '¿Bipolar, alcohol, apnea, tiroides?', 'Subir la dosis', 'Nada de mejoría: cambiar', 'Mejoría parcial: añadir', 'Dos fallos: psiquiatría']
    },
    {
      nombre: 'Benzodiacepinas: uso y retiro', color: '#7a5a2e',
      figura: 'retiro-bzd',
      definicion: 'Calman en minutos, pero no tratan la depresión ni curan la ansiedad. Con uso diario, el cuerpo se acostumbra y suspenderlas de golpe es peligroso.',
      fisiopatologia: 'Potencian al GABA. El cerebro se adapta en semanas. Si se retiran de golpe, queda sobreexcitado.',
      epidemiologia: 'La mitad de quienes las reciben las toma 2 meses o más. La dependencia puede aparecer en semanas, antes con alprazolam.',
      factores_riesgo: ['Uso diario por más de 1 mes', 'Dosis alta', 'Alprazolam y otras de acción corta', 'Convulsión previa', 'Alcohol u opioides', 'Más de 65 años'],
      clinica: 'Abstinencia: ansiedad, insomnio, sudor, temblor, náusea, palpitaciones, molestia con la luz y el ruido. Grave: convulsiones, delirium, psicosis.',
      criterios_dx: 'Riesgo de abstinencia según días y tiempo. <strong>3 días por semana o menos</strong>: no. <strong>4 días o más, menos de 1 mes</strong>, o hasta 3 meses con dosis baja: posible, pero menor. <strong>3 meses o más</strong>, con cualquier dosis: sí. Dosis baja: 10 mg de diazepam o menos (0.5 de clonazepam, 2 de lorazepam, 1 de alprazolam).',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Regreso de la ansiedad (aparece poco a poco y se queda), abstinencia de alcohol, crisis de pánico, hipertiroidismo.',
      tx_medico: 'Acordar el plan con la persona. Terapia cognitivo-conductual, también para el insomnio, durante el retiro. No cambiar a zolpidem o similares: tienen riesgos parecidos.',
      tx_farmacologico: '<strong>Uso</strong>: solo casos excepcionales, corto, y como apoyo mientras actúa el ISRS (menos de 8 semanas, con el retiro incluido). <strong>Retiro</strong>: bajar <strong>de 5 a 10 % cada 2 a 4 semanas</strong>, sin pasar de 25 % cada 2 semanas. Si hay síntomas, pausar o ir más lento. Se puede pasar a una de acción larga, salvo daño hepático; en mayores, conviene menos.',
      criterios_uci: 'Convulsión, delirium o psicosis al suspender. Hospitalizar el retiro si tuvo convulsiones por abstinencia o si no puede hacerse seguro en casa.',
      criterios_tips: 'No usar flumazenil para «limpiar»: puede causar convulsiones y arritmias. Con opioides, el riesgo es dejar de respirar: ofrecer naloxona. En la mayoría de los mayores de 65 años, retirarla.',
      criterios_trasplante: 'Cita antes de cada reducción. Si se inicia una, escribir en la receta la fecha para suspenderla.',
      pronostico: 'Puede tardar de meses a más de un año. Bajar la dosis ya es un logro, aunque no llegue a cero.',
      algoritmo: ['¿Cuántos días por semana? ¿Desde cuándo?', 'Convertir a diazepam', '¿Convulsiones, alcohol, opioides?', 'Acordar el plan', 'Bajar 5 a 10 % cada 2 a 4 semanas', '¿Síntomas? Pausar', 'Tratar la ansiedad de fondo']
    },
    {
      nombre: 'Mantener y retirar el antidepresivo', color: '#4f5f7a',
      definicion: 'Seguir con la dosis que funcionó después de la remisión, y suspender poco a poco cuando toque.',
      fisiopatologia: 'El cerebro se ajusta al fármaco. Si se quita de golpe, aparecen síntomas aunque la depresión no haya vuelto.',
      epidemiologia: 'Hay más síntomas de retirada con paroxetina y venlafaxina. Menos con fluoxetina, bupropión, mirtazapina, vortioxetina y agomelatina.',
      factores_riesgo: ['De recaída: síntomas que quedan', 'Maltrato en la infancia', 'Episodios previos, graves o largos', 'Otra enfermedad', 'Poco apoyo', 'Estrés que continúa'],
      clinica: '<strong>Retirada</strong>: en días, con malestar parecido a la gripe, insomnio, náusea, mareo, «descargas» e inquietud. <strong>Recaída</strong>: en semanas o meses, con ánimo bajo y pérdida de interés.',
      criterios_dx: 'Depresión: de <strong>6 a 12 meses</strong> después de la remisión; <strong>2 años o más</strong> si hay factores de recaída. Ansiedad: de 6 a 12 meses según Alemania, y de 12 a 24 según Canadá. Desde los 60 años, al menos 1 año.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Retirada, recaída, trastorno bipolar que aparece al suspender, ansiedad por el cambio.',
      tx_medico: 'Elegir un momento tranquilo. Añadir psicoterapia antes o durante la retirada. Enseñar las señales de recaída.',
      tx_farmacologico: 'Bajar durante semanas o meses, con pasos más lentos al final. Con menos de 4 semanas de uso, basta con 2 semanas o menos. La fluoxetina no suele necesitarlo. Si los síntomas son intensos, volver a la dosis previa y bajar más despacio.',
      criterios_uci: 'Ideas de suicidio: el mes después de suspender es de más riesgo.',
      criterios_tips: 'Preguntar por olvidos: dos días sin venlafaxina bastan para sentir «descargas».',
      criterios_trasplante: 'Cita al mes de suspender y luego cada 2 o 3 meses durante el primer año.',
      pronostico: 'Cada episodio aumenta la probabilidad de otro. Si recae, volver al fármaco que funcionó.',
      algoritmo: ['Remisión: anotar la fecha', 'Misma dosis', '6 a 12 meses, o 2 años', 'Acordar cuándo', 'Bajar en semanas o meses', '¿Síntomas en días? Retirada', '¿En semanas? Recaída']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Medir con la misma escala en cada visita. Sin un número, es fácil dejar el tratamiento a medias.',
    parametros: [
      'PHQ-9 o GAD-7 cada 2 a 4 semanas hasta la remisión',
      'Ideas de suicidio en todas las visitas, sobre todo el primer mes y el mes tras suspender',
      'Efectos adversos en las primeras 2 semanas, incluidos los sexuales',
      'Si lo toma a diario',
      'Presión arterial con un IRSN. Peso con mirtazapina, paroxetina o un antipsicótico',
      'Sodio si toma un diurético, es mayor o está confuso',
      'Qué actividades recuperó: trabajo, familia, salir'
    ],
    criterios_uci_general: 'Plan o intención de suicidio, psicosis, manía, catatonia, rechazo de alimento, o abstinencia con convulsión o delirium.',
    criterios_tips_general: 'Referir a psiquiatría: sospecha de trastorno bipolar, psicosis, riesgo de suicidio, dos fármacos sin remisión, trastorno obsesivo-compulsivo o estrés postraumático, y embarazo con un cuadro grave.',
    criterios_trasplante_general: 'Una cita a las 2 semanas de iniciar evita que la mayoría abandone por los efectos del principio. La de las 4 semanas decide si se cambia algo.',
    prevencion: '<strong>Tamizaje</strong>: depresión y ansiedad en adultos, si hay cómo atender. Para la ansiedad, el USPSTF lo recomienda hasta los 64 años; desde los 65 no hay pruebas suficientes. <strong>Movimiento</strong>: ejercicio regular. <strong>Sueño</strong>: horario fijo. <strong>Alcohol y café</strong>: preguntar siempre. <strong>Embarazo</strong>: no suspender el tratamiento sin un plan. <strong>Benzodiacepinas</strong>: recetarlas con fecha de fin.'
  }
};

export const compCites = {
  'Depresión mayor': { epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1, 9, 12], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1, 9], criterios_trasplante: [1], pronostico: [1], algoritmo: [1] },
  'Bipolaridad que parece depresión': { definicion: [8], fisiopatologia: [8], epidemiologia: [7, 8], factores_riesgo: [8], clinica: [8], criterios_dx: [8], laboratorio: [1, 3], tx_farmacologico: [8], criterios_tips: [8], pronostico: [8] },
  'Ansiedad generalizada': { definicion: [3], epidemiologia: [2], factores_riesgo: [3], clinica: [2, 3], criterios_dx: [3], laboratorio: [3], tx_medico: [2, 3], tx_farmacologico: [2, 3], criterios_uci: [3], criterios_tips: [2, 3], criterios_trasplante: [3], pronostico: [2, 3] },
  'Trastorno de pánico y agorafobia': { definicion: [3], epidemiologia: [2], clinica: [3], criterios_dx: [3], laboratorio: [3], dx_diferencial: [3], tx_medico: [2, 3], tx_farmacologico: [2], criterios_trasplante: [3] },
  'Ansiedad social y fobias': { definicion: [3], epidemiologia: [2, 3], criterios_dx: [3], dx_diferencial: [3], tx_medico: [2, 3], tx_farmacologico: [2, 3], pronostico: [3] },
  'Obsesiones y estrés postraumático': { definicion: [3], clinica: [3], criterios_dx: [3], tx_farmacologico: [3], criterios_tips: [7], pronostico: [3] },
  'Enfermedades y sustancias que la imitan': { epidemiologia: [3], criterios_dx: [3], laboratorio: [3], tx_farmacologico: [3] },
  'Riesgo de suicidio en la consulta': { epidemiologia: [3], factores_riesgo: [1], criterios_dx: [1], tx_medico: [1], tx_farmacologico: [1] },
  'Crisis de pánico en urgencias': { definicion: [3], epidemiologia: [3], criterios_dx: [3], laboratorio: [3], dx_diferencial: [3], tx_medico: [2], tx_farmacologico: [2] },
  'Embarazo y posparto': { definicion: [7], epidemiologia: [7], factores_riesgo: [7], clinica: [7], criterios_dx: [7], laboratorio: [7], tx_medico: [7], tx_farmacologico: [7], criterios_uci: [7], criterios_tips: [7], criterios_trasplante: [7] },
  'Psicoterapia y ejercicio': { epidemiologia: [1], criterios_dx: [1, 2], tx_medico: [1], tx_farmacologico: [1], pronostico: [1] },
  'Elegir el antidepresivo': { definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], criterios_tips: [1, 3], criterios_trasplante: [1], pronostico: [1] },
  'Seguridad de los antidepresivos': { fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1] },
  'Cuando no mejora': { definicion: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 2], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1] },
  'Benzodiacepinas: uso y retiro': { epidemiologia: [4], factores_riesgo: [4], clinica: [4], criterios_dx: [4], tx_medico: [4], tx_farmacologico: [2, 3, 4], criterios_uci: [4], criterios_tips: [4], pronostico: [4], algoritmo: [4] },
  'Mantener y retirar el antidepresivo': { epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1, 2, 3], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Tercera visita a urgencias por ahogo, con todo normal', p: 'Trastorno de pánico', desc: 'Preguntar si teme otra crisis y qué ha dejado de hacer.' },
  { s: '«Me preocupo por todo, desde siempre», con dolor de cuello', p: 'Ansiedad generalizada', desc: 'GAD-7 y los 6 síntomas acompañantes.' },
  { s: 'Deprimido, pero el año pasado durmió 3 horas por una semana y gastó sus ahorros', p: 'Trastorno bipolar', desc: 'No dar un antidepresivo solo.' },
  { s: 'Dejó el alprazolam hace 2 días: tiembla y no duerme', p: 'Abstinencia de benzodiacepinas', desc: 'Volver a la dosis y planear el retiro.' },
  { s: 'Cinco días después del parto, dice que el bebé está poseído', p: 'Psicosis posparto', desc: 'Urgencia: no dejarla sola con el bebé.' },
  { s: 'Agitación, sudor y diarrea horas después de añadir tramadol a la sertralina', p: 'Exceso de serotonina', desc: 'Suspender los dos y vigilar temperatura y rigidez.' },
  { s: 'Mareo y «descargas» tras olvidar dos dosis de venlafaxina', p: 'Síntomas de retirada', desc: 'No es una recaída.' }
];

export const escalaRefs = {
  'Criterios de depresión mayor (DSM-5)': [1],
  'GAD-7 (calculadora disponible)': [5, 6, 11],
  'Tratamiento inicial de la depresión (calculadora disponible)': [1, 7, 8],
  'Tratamiento inicial de la ansiedad (calculadora disponible)': [2, 3, 7],
  'Retiro de benzodiacepinas (calculadora disponible)': [4]
};
export const escalaCalc = {
  'GAD-7 (calculadora disponible)': 'gad7',
  'Tratamiento inicial de la depresión (calculadora disponible)': 'depInicio',
  'Tratamiento inicial de la ansiedad (calculadora disponible)': 'ansInicio',
  'Retiro de benzodiacepinas (calculadora disponible)': 'bzdRetiro'
};

export const compGroups = [
  { title: 'Reconocerlas', items: ['Depresión mayor', 'Bipolaridad que parece depresión', 'Ansiedad generalizada', 'Trastorno de pánico y agorafobia', 'Ansiedad social y fobias', 'Obsesiones y estrés postraumático'] },
  { title: 'Lo que no se puede pasar por alto', items: ['Enfermedades y sustancias que la imitan', 'Riesgo de suicidio en la consulta', 'Crisis de pánico en urgencias', 'Embarazo y posparto'] },
  { title: 'Tratarlas', items: ['Psicoterapia y ejercicio', 'Elegir el antidepresivo', 'Seguridad de los antidepresivos', 'Cuando no mejora', 'Benzodiacepinas: uso y retiro', 'Mantener y retirar el antidepresivo'] }
];

export const complicacionesIntro = 'Dieciséis fichas en tres grupos. Primero, cómo reconocer cada trastorno. Después, lo que cambia la conducta del día: otra enfermedad, el suicidio, la crisis en urgencias y el embarazo. Al final, el tratamiento, desde la primera elección hasta la retirada.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El diagnóstico se hace en la entrevista. Las escalas ayudan a buscar y a medir. El laboratorio es corto y dirigido: repetir estudios normales no tranquiliza a nadie y retrasa el tratamiento.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Criterios y escalas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Ánimo bajo o ansiedad', color: '#4a5d7e', target: 'definicion' },
  branches: [
    { title: '¿Hay peligro?', sub: 'Suicidio, psicosis, manía', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Sí', sub: 'Psiquiatría, hoy', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'No', sub: 'Plan de seguridad', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: '¿Otra causa?', sub: 'Antes de recetar', color: '#8a4a2e', target: 'diagnostico', leaves: [
      { title: 'Enfermedad o sustancia', sub: 'Corregirla', color: '#8a4a2e', target: 'complicaciones' },
      { title: 'Embarazo o posparto', sub: 'Cambia la elección', color: '#7e4a6a', target: 'complicaciones' }
    ] },
    { title: '¿Qué predomina?', sub: 'PHQ-9 y GAD-7', color: '#4a5d7e', target: 'clasificacion', leaves: [
      { title: 'Depresión', sub: 'Según la gravedad', color: '#5a4e7c', target: 'complicaciones' },
      { title: 'Ansiedad', sub: 'Según el tipo', color: '#3d5a73', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 3], no_invasivos: [1, 5, 7, 9], imagen: [1] };
export const clasificacionCite = [1, 3];
export const seguimientoCite = [1, 2, 3, 10];
export const figurasDefinicion = [];
export const figurasClasificacion = ['que-ansiedad'];

// Cuatro figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab', MORADO = '#8d7fb5';
const tipo = (y, a, b, c, color) => `
  <rect x="6" y="${y}" width="232" height="44" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <text x="16" y="${y + 19}" font-size="13.5" fill="var(--ink)">${a}</text>
  <text x="16" y="${y + 36}" font-size="13" fill="var(--ink-dim)">${b}</text>
  <path d="M242 ${y + 22} h10 m-5 -5 l5 5 l-5 5" fill="none" stroke="var(--ink-dim)" stroke-width="1.8"/>
  <rect x="258" y="${y}" width="216" height="44" rx="6" fill="var(--panel)" stroke="${color}" stroke-width="1.8"/>
  <text x="366" y="${y + 27}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${c}</text>`;
const fila = (y, tema, a, b) => `
  <text x="6" y="${y + 22}" font-size="13.5" font-weight="700" fill="var(--ink)">${tema}</text>
  <rect x="92" y="${y}" width="188" height="36" rx="6" fill="var(--panel)" stroke="${AZUL}" stroke-width="1.5"/>
  <text x="186" y="${y + 23}" text-anchor="middle" font-size="13" fill="var(--ink)">${a}</text>
  <rect x="286" y="${y}" width="188" height="36" rx="6" fill="var(--panel)" stroke="${ROJO}" stroke-width="1.5"/>
  <text x="380" y="${y + 23}" text-anchor="middle" font-size="13" fill="var(--ink)">${b}</text>`;
const hito = (y, k, t, s, color) => `
  <circle cx="44" cy="${y + 27}" r="29" fill="var(--panel)" stroke="${color}" stroke-width="2.4"/>
  <text x="44" y="${y + 24}" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${k}</text>
  <text x="44" y="${y + 40}" text-anchor="middle" font-size="13" fill="var(--ink-dim)">semanas</text>
  <text x="90" y="${y + 21}" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="90" y="${y + 41}" font-size="13.5" fill="var(--ink-dim)">${s}</text>`;
// Cada escalón es 10 % menos que el anterior: 100, 90, 81, 73, 66, 59, 53.
const ESCALON = [100, 90, 81, 73, 66, 59, 53];
const barras = ESCALON.map((p, i) => `
  <rect x="${20 + i * 65}" y="${166 - p * 1.3}" width="50" height="${p * 1.3}" rx="4" fill="${i ? AMBAR : ROJO}" opacity="0.85"/>
  <text x="${45 + i * 65}" y="${159 - p * 1.3}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${p}</text>
  <text x="${45 + i * 65}" y="184" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${i ? 'Paso ' + i : 'Inicio'}</text>`).join('');

export const figuras = {
  'que-ansiedad': {
    titulo: '¿A qué le teme? Eso dice qué ansiedad es',
    fuente: 'Criterios del DSM-5 en la guía canadiense de 2014 (dibujo propio). Se pueden tener varias a la vez.',
    html: `<svg viewBox="0 0 480 338" role="img" aria-labelledby="qa-title qa-desc">
      <title id="qa-title">Tipo de ansiedad según el temor principal</title>
      <desc id="qa-desc">Se preocupa por todo durante 6 meses: ansiedad generalizada. Crisis sin aviso y teme otra: trastorno de pánico. Evita lugares sin salida fácil: agorafobia. Teme que lo juzguen: ansiedad social. Teme a algo concreto: fobia específica. Ideas y rituales por más de 1 hora al día: obsesivo-compulsivo. Revive un hecho grave por más de 1 mes: estrés postraumático.</desc>
      ${tipo(4, 'Se preocupa por casi todo', '6 meses o más', 'Generalizada', AZUL)}
      ${tipo(52, 'Crisis sin aviso, y teme otra', '1 mes o más', 'Pánico', ROJO)}
      ${tipo(100, 'Lugares sin salida fácil', 'Dos situaciones o más', 'Agorafobia', ROJO)}
      ${tipo(148, 'Que lo observen y lo juzguen', 'Hablar o comer ante otros', 'Social', VERDE)}
      ${tipo(196, 'Algo concreto', 'Alturas, sangre, animales', 'Fobia específica', VERDE)}
      ${tipo(244, 'Ideas que calma con rituales', 'Más de 1 hora al día', 'Obsesivo-compulsivo', AMBAR)}
      ${tipo(292, 'Revive un hecho grave', 'Más de 1 mes', 'Estrés postraumático', AMBAR)}
    </svg>`
  },
  'unipolar-bipolar': {
    titulo: 'Depresión: ¿mayor o bipolar?',
    fuente: 'CANMAT e ISBD, 2018 (dibujo propio). Son tendencias: lo que decide es haber tenido manía o hipomanía.',
    html: `<svg viewBox="0 0 480 270" role="img" aria-labelledby="ub-title ub-desc">
      <title id="ub-title">Diferencias entre depresión mayor y depresión bipolar</title>
      <desc id="ub-desc">Depresión mayor: empieza después de los 25 años, insomnio, menos apetito, un episodio de más de 6 meses, sin familiar bipolar. Depresión bipolar: empieza antes de los 25, duerme de más, come de más, 5 episodios o más, con familiar bipolar.</desc>
      <text x="186" y="18" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Más depresión mayor</text>
      <text x="380" y="18" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Más bipolar</text>
      ${fila(28, 'Inicio', 'Después de los 25', 'Antes de los 25')}
      ${fila(68, 'Sueño', 'Insomnio', 'Duerme de más')}
      ${fila(108, 'Apetito', 'Come menos', 'Come de más')}
      ${fila(148, 'Episodios', 'Uno, de más de 6 meses', 'Cinco o más')}
      ${fila(188, 'Familia', 'Sin bipolaridad', 'Con bipolaridad')}
      <text x="240" y="250" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Preguntar por días de mucha energía y poco sueño</text>
    </svg>`
  },
  'linea-respuesta': {
    titulo: 'Qué revisar y cuándo, tras iniciar un antidepresivo',
    fuente: 'CANMAT 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 334" role="img" aria-labelledby="lr-title lr-desc">
      <title id="lr-title">Calendario de seguimiento de la depresión en el adulto</title>
      <desc id="lr-desc">A las 2 semanas, preguntar efectos adversos y suicidio. A las 4 semanas, si mejoró menos de 20 por ciento, subir la dosis o cambiar. A las 8 semanas, si no hay remisión, cambiar o añadir. Con PHQ-9 de 4 o menos, mantener de 6 a 12 meses, o 2 años si hay riesgo de recaída.</desc>
      <line x1="44" y1="30" x2="44" y2="199" stroke="var(--line)" stroke-width="3"/>
      ${hito(4, '2', 'Efectos adversos y suicidio', 'Que no lo abandone por la náusea', AZUL)}
      ${hito(88, '4', '¿Mejoró al menos 20 %?', 'Si no: subir la dosis o cambiar', AMBAR)}
      ${hito(172, '8', '¿Remisión? PHQ-9 de 4 o menos', 'Si no: cambiar, o añadir si mejoró algo', ROJO)}
      <rect x="6" y="256" width="468" height="72" rx="8" fill="var(--panel)" stroke="${VERDE}" stroke-width="2"/>
      <text x="240" y="284" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Remisión: misma dosis de 6 a 12 meses</text>
      <text x="240" y="308" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">2 años o más si hay riesgo de recaída</text>
    </svg>`
  },
  'retiro-bzd': {
    titulo: 'Retiro gradual de una benzodiacepina',
    fuente: 'Guía conjunta de retiro de benzodiacepinas, 2025 (dibujo propio). Ejemplo con pasos de 10 % sobre la dosis anterior.',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="rb-title rb-desc">
      <title id="rb-title">Escalones del retiro de una benzodiacepina</title>
      <desc id="rb-desc">Porcentaje de la dosis inicial en cada paso de 2 a 4 semanas: 100, 90, 81, 73, 66, 59 y 53. Tras seis pasos se ha bajado cerca de la mitad. Si hay síntomas, pausar. No suspender de golpe.</desc>
      ${barras}
      <text x="240" y="212" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Cada paso dura de 2 a 4 semanas</text>
      <text x="240" y="234" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Porcentaje de la dosis inicial. Seis pasos: cerca de la mitad</text>
      <text x="240" y="255" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">¿Síntomas? Pausar o ir más lento. Nunca de golpe</text>
    </svg>`
  }
};
