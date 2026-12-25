// topics/anorexia-nerviosa/content.js - Anorexia nerviosa.
// Fuentes (los números son los de bibliografia[]):
//   [1] APA 2023: leído el resumen ejecutivo con las 16 recomendaciones, que es el PDF disponible. La guía completa no se leyó.
//   [2] Hospitalización de adultos 2024, leída. De ahí salen los umbrales de ingreso de la APA, citados a través de esta revisión.
//   [3] Complicaciones médicas y su tratamiento 2015, leída.   [4] Cohorte de 281 adultos con anorexia extrema 2020, leída.
//   [5] Hueso y realimentación 2024, leída.   [6] Anorexia atípica 2022, leída.   [7] Inestabilidad en adolescentes 2023, leída (tabla 2: cortes MEED).
//   [8] Ensayo de realimentación 2021: solo el resumen (12 a 24 años).   [9] Olanzapina 2022, leída (no trae dosis).
//   [10] Realimentación AuSPEN 2025, la misma del tema `desnutricion-estado-nutricional`.   [11] ASAM/AAAP 2024, solo la contraindicación del bupropión.
//   [12] y [13] Conducta suicida, Brasil 2021, las mismas del tema `sueno-adicciones-suicidio`.
// Decisiones:
//   - Estrógenos y hueso: los anticonceptivos orales no sirven ([3], [5]); el estradiol transdérmico sí sube la densidad ([5]).
//   - Osteoporosis antes de la menopausia: [5] usa Z de -2.0 o menos; [4] usó -2.5 en su cohorte. Se enseña -2.0, por ser la más reciente.
//   - Calorías de inicio: [5] da de 1400 a 1800 para el adulto. Los 2000 de [8] son de 12 a 24 años y con 60 % o más del IMC mediano.
//   - Fósforo preventivo: [4] no lo da a todos. Se vigila y se repone.
//   - Los criterios del DSM-5-TR se explican con palabras propias, no se copian.
//   - No hay dosis de olanzapina, bisfosfonatos ni teriparatida: ninguna fuente leída las trae.
// El riesgo de realimentación general está en `desnutricion-estado-nutricional`, y el plan de seguridad en `sueno-adicciones-suicidio`.

export const meta = {
  id: 'anorexia-nerviosa',
  titulo: 'Anorexia nerviosa',
  accent: '#6a5570'
};

export const definicionText = `<p style="margin:0 0 14px;"><strong>Anorexia nerviosa</strong>: la persona come mucho menos de lo que necesita, llega a un peso demasiado bajo, tiene un miedo intenso a subir de peso y no ve su cuerpo como es, o no reconoce el peligro.</p>
<p style="margin:0 0 14px;">Casi nunca llega diciendo «no como». Llega con desmayos, estreñimiento, falta de menstruación, potasio bajo o una fractura. <strong>El internista suele ser el primero que puede reconocerla.</strong></p>
<p style="margin:0;">Es de los trastornos psiquiátricos que más matan, por las complicaciones médicas y por suicidio. La buena noticia: casi todas las complicaciones se corrigen al recuperar el peso. La excepción es <strong>el hueso</strong>.</p>`;
export const definicionCite = [5, 7];

export const bibliografia = [
  'Crone C, Fochtmann LJ, Attia E, Boland R, Escobar J, Fornari V, et al. The American Psychiatric Association practice guideline for the treatment of patients with eating disorders. Am J Psychiatry. 2023;180(2):167-171. doi:10.1176/appi.ajp.23180001',
  'Toppino F, Martini M, Longo P, Caldas I, Delsedime N, Lavalle R, et al. Inpatient treatments for adults with anorexia nervosa: a systematic review of literature. Eat Weight Disord. 2024;29(1):38. doi:10.1007/s40519-024-01665-5',
  'Mehler PS, Krantz MJ, Sachs KV. Treatments of medical complications of anorexia nervosa and bulimia nervosa. J Eat Disord. 2015;3:15. doi:10.1186/s40337-015-0041-7',
  'Gibson D, Watters A, Cost J, Mascolo M, Mehler PS. Extreme anorexia nervosa: medical findings, outcomes, and inferences from a retrospective cohort. J Eat Disord. 2020;8:25. doi:10.1186/s40337-020-00303-6',
  'Gibson D, Filan Z, Westmoreland P, Mehler PS. Loss of bone density in patients with anorexia nervosa food that alone will not cure. Nutrients. 2024;16(21):3593. doi:10.3390/nu16213593',
  'Vo M, Golden N. Medical complications and management of atypical anorexia nervosa. J Eat Disord. 2022;10(1):196. doi:10.1186/s40337-022-00720-9',
  'Brennan C, Illingworth S, Cini E, Bhakta D. Medical instability in typical and atypical adolescent anorexia nervosa: a systematic review and meta-analysis. J Eat Disord. 2023;11(1):58. doi:10.1186/s40337-023-00779-y',
  'Garber AK, Cheng J, Accurso EC, Adams SH, Buckelew SM, Kapphahn CJ, et al. Short-term outcomes of the study of refeeding to optimize inpatient gains for patients with anorexia nervosa: a multicenter randomized clinical trial. JAMA Pediatr. 2021;175(1):19-27. doi:10.1001/jamapediatrics.2020.3359',
  'Han R, Bian Q, Chen H. Effectiveness of olanzapine in the treatment of anorexia nervosa: a systematic review and meta-analysis. Brain Behav. 2022;12(2):e2498. doi:10.1002/brb3.2498',
  'Matthews-Rensch K, Blackwood K, Lawlis D, Breik L, McLean C, Nguyen T, et al. The Australasian Society of Parenteral and Enteral Nutrition: consensus statements on refeeding syndrome. Nutr Diet. 2025;82(2):128-142. doi:10.1111/1747-0080.70003',
  'Clinical Guideline Committee (CGC) Members; ASAM Team; AAAP Team; IRETA Team. The ASAM/AAAP clinical practice guideline on the management of stimulant use disorder. J Addict Med. 2024;18(1S Suppl 1):1-56. doi:10.1097/ADM.0000000000001299',
  'Baldaçara L, Rocha GA, Leite VDS, Porto DM, Grudtner RR, Diaz AP, et al. Brazilian Psychiatric Association guidelines for the management of suicidal behavior. Part 1. Risk factors, protective factors, and assessment. Braz J Psychiatry. 2021;43(5):525-537. doi:10.1590/1516-4446-2020-0994',
  'Baldaçara L, Grudtner RR, Leite VDS, Porto DM, Robis KP, Fidalgo TM, et al. Brazilian Psychiatric Association guidelines for the management of suicidal behavior. Part 2. Screening, intervention, and prevention. Braz J Psychiatry. 2021;43(5):538-549. doi:10.1590/1516-4446-2020-1108'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que suele contar',
      tituloB: 'Lo que hay que preguntar',
      compensada: '«Me lleno con nada.» Estreñimiento, frío, mareo al pararse, cansancio, falta de menstruación, caída de cabello. A menudo lo trae la familia, y la persona dice que está bien.',
      descompensada: '¿Cuánto llegó a pesar y cuánto pesa hoy? ¿En cuánto tiempo bajó? ¿Qué alimentos dejó de comer? ¿Ha tenido atracones? ¿Vomita, usa laxantes, diuréticos o pastillas para bajar? ¿Cuánto ejercicio hace, y qué pasa si un día no puede? ¿Qué parte del día piensa en comida o en su cuerpo? ¿Ha pensado en morir?'
    },
    laboratorio: [
      { prueba: 'Biometría hemática', utilidad: 'Leucocitos, hemoglobina y plaquetas bajos por desnutrición. En la anorexia extrema: 64 %, 47 % y 20 %.' },
      { prueba: 'Sodio, potasio, magnesio y fósforo', utilidad: 'Potasio bajo con bicarbonato alto sugiere vómito o diuréticos. El fósforo se vuelve a medir a diario al alimentar.' },
      { prueba: 'Glucosa', utilidad: 'La hipoglucemia puede no dar síntomas.' },
      { prueba: 'AST y ALT', utilidad: 'Suben por la inanición. Más de 3 veces lo normal: buscar hipoglucemia.' },
      { prueba: 'Creatinina', utilidad: 'Con poco músculo, una creatinina «normal» puede ocultar daño renal.' },
      { prueba: 'Albúmina', utilidad: 'Suele ser normal, aun con desnutrición extrema. No tranquiliza.' }
    ],
    no_invasivos: [
      { metodo: 'Signos vitales acostado y de pie', interpretacion: 'Pulso, presión y temperatura. Son la mitad de la decisión de ingresar.', cutoff: 'Pulso menor de 50, presión menor de 90/60, temperatura menor de 36 °C' },
      { metodo: 'Peso con bata', interpretacion: 'Se compara con su peso más alto y el de hace 6 meses. El IMC solo no basta.', cutoff: 'Pérdida mayor de 10 % en 6 meses' },
      { metodo: 'Electrocardiograma', interpretacion: 'En quien restringe, en quien purga mucho y en quien toma fármacos que alargan el QT.', cutoff: 'QTc mayor de 450 ms' }
    ],
    imagen: [
      { modalidad: 'Densitometría', hallazgos: 'Con 6 a 12 meses de enfermedad activa o sin menstruar. Antes de la menopausia se lee la puntuación Z.' },
      { modalidad: 'Ultrasonido de hígado', hallazgos: 'Si las transaminasas suben al alimentar: distingue grasa en el hígado de daño por inanición.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Se describe por lo que hace la persona: <strong>tipo restrictivo</strong> (come poco, ayuna, hace mucho ejercicio) o <strong>con atracones y purgas</strong> (vómito, laxantes, diuréticos). El restrictivo da más hipoglucemia y daño hepático; el de purgas, más potasio y sodio bajos. La <strong>forma atípica</strong> cumple todo, pero el peso sigue siendo normal o alto. En adultos, un <strong>IMC menor de 15 es anorexia extrema</strong>, aunque el riesgo de hoy lo dan los signos vitales y la velocidad con que bajó.',
    escalas: [
      { nombre: 'Umbrales para valorar ingreso en el adulto (calculadora disponible)', componentes: 'Pulso · presión · temperatura · glucosa · QTc · pérdida de peso · IMC', formula: 'Pulso <50, presión <90/60, temperatura <36 °C, glucosa <60 mg/dL, QTc >450 ms, pérdida >10 % en 6 meses.', interpretacion: 'Uno basta para valorarlo hoy. El IMC <15 cuenta, pero nunca decide solo.' },
      { nombre: 'Riesgo médico en adolescentes (calculadora disponible)', componentes: '% del IMC mediano · kilos perdidos por semana · pulso · temperatura · QTc', formula: 'Alto: menos de 70 % del IMC mediano, 1 kg o más por semana, pulso <40 o temperatura <35.5 °C.', interpretacion: 'Manda el dato peor. Es un resumen de la guía británica MEED.' },
      { nombre: 'Ganancia de peso al realimentar (calculadora disponible)', componentes: 'Kilos ganados · días · edema', formula: 'Kilos ganados × 7 ÷ días', interpretacion: 'Meta en el hospital: de 0.5 a 1.4 kg por semana. Si sube mucho más, puede ser agua.' },
      { nombre: 'IMC mediano para la edad', componentes: 'IMC del adolescente · IMC mediano de su edad y sexo', formula: 'IMC actual ÷ IMC mediano × 100', interpretacion: 'Se usa antes de los 18 años, en lugar del IMC solo.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Anorexia nerviosa: reconocerla', color: '#6a5570',
      definicion: 'Come menos de lo que necesita, tiene un peso demasiado bajo, miedo intenso a engordar y una imagen alterada de su cuerpo.',
      fisiopatologia: 'No tiene una sola causa. Se suman genes, rasgos ansiosos y perfeccionistas, y presiones del entorno. Una vez que hay desnutrición, comer produce ansiedad en lugar de placer, y eso la mantiene.',
      epidemiologia: 'La tiene alguna vez cerca de 0.8 a 0.9 % de las personas o mujeres estudiadas en Estados Unidos. Es mucho más frecuente en mujeres. En los hombres se reconoce tarde.',
      factores_riesgo: ['Ansiedad, perfeccionismo, trastorno obsesivo compulsivo', 'Depresión', 'Abuso físico, sexual o emocional', 'Presión de los compañeros o del entorno', 'Familiares con trastornos de la conducta alimentaria', 'Diabetes tipo 1: puede omitir la insulina para bajar de peso'],
      clinica: 'Frío, mareo, estreñimiento, piel seca, vello fino en la cara y la espalda, manos moradas. Usa ropa holgada, evita comer con otros, corta la comida en trozos muy pequeños, hace ejercicio aunque esté lesionada.',
      criterios_dx: 'Es clínico y pide <strong>tres cosas</strong>: come tan poco que su peso es demasiado bajo para su edad y sexo; miedo intenso a subir de peso, o conductas para no subir; y una percepción alterada de su cuerpo, o no reconocer la gravedad. <strong>Ya no exige falta de menstruación ni un IMC fijo</strong>. En adultos suele ser de 17.5 o menos.',
      laboratorio: 'No confirma ni descarta. A todos: <strong>biometría, electrolitos, función renal y hepática</strong>. Unos análisis normales no significan que esté bien.',
      dx_diferencial: 'Hipertiroidismo, enfermedad celíaca, Crohn, diabetes, cáncer, infección crónica, depresión. En ellas, la persona suele estar preocupada por su pérdida de peso.',
      tx_medico: 'Tres metas al mismo tiempo: recuperar el peso, normalizar la forma de comer y tratar el miedo y la imagen corporal. En equipo: medicina, salud mental y nutriología.',
      tx_farmacologico: 'Ningún fármaco la cura. El tratamiento son <strong>la comida y la psicoterapia</strong>.',
      criterios_uci: 'Desmayo, pulso menor de 50, potasio bajo, confusión, ideas de suicidio.',
      criterios_tips: 'Preguntar sin juzgar: «A veces, cuando alguien baja de peso, la comida se vuelve una preocupación. ¿Te pasa?». Evitar elogiar el peso.',
      criterios_trasplante: 'Escribir en el expediente el peso más alto, el actual y la fecha. Cita en 1 semana si no se ingresa.',
      pronostico: 'Menos de un tercio se ha recuperado a los 9 años, y cerca de dos tercios a los 22. Recuperar todo el peso mejora el pronóstico. Recae cerca de 1 de cada 4.',
      algoritmo: ['¿Bajó de peso y no le preocupa?', 'Peso máximo, actual y tiempo', '¿Purga, ejercicio, atracones?', 'Signos vitales de pie y acostada', 'Laboratorio y electrocardiograma', '¿Criterios de ingreso?', 'Equipo y psicoterapia']
    },
    {
      nombre: 'Anorexia atípica: peso normal, mismo peligro', color: '#4f5f7a',
      definicion: 'Cumple todo lo de la anorexia nerviosa, pero su peso sigue en rango normal o alto porque empezó pesando más.',
      fisiopatologia: 'El cuerpo responde a cuánto y qué tan rápido bajó, no solo al número de la báscula. Quien pasó de 100 a 70 kg en 5 meses puede tener el pulso en 42.',
      epidemiologia: 'Son de 25 a 45 % de los ingresos en unidades de estabilización de jóvenes. Hay más varones que en la forma típica.',
      factores_riesgo: ['Obesidad o sobrepeso previos', 'Dieta estricta celebrada por otros', 'Pérdida rápida', 'Llegar tarde al diagnóstico: nadie lo sospecha'],
      clinica: 'Los mismos síntomas: mareo, frío, estreñimiento, falta de menstruación. Suele oír felicitaciones por haber bajado de peso.',
      criterios_dx: 'Los mismos criterios que la anorexia nerviosa, <strong>salvo el peso bajo</strong>, con una pérdida importante. No hay un corte de peso aceptado por todos. En adolescentes, de 29 a 42 % de quienes estaban inestables no tenía peso bajo.',
      laboratorio: 'El mismo estudio: electrolitos con fósforo y magnesio, función renal y hepática, biometría. Entre más peso perdió, más bajo puede estar el fósforo.',
      dx_diferencial: 'Pérdida de peso intencional y saludable (sin miedo ni reglas rígidas), fármacos para bajar de peso, cirugía bariátrica, enfermedad orgánica.',
      tx_medico: 'Igual: estabilizar, alimentar y vigilar electrolitos. La meta de peso es individual: la que normaliza los signos vitales y devuelve la menstruación. Puede quedar por arriba del promedio.',
      tx_farmacologico: 'No hay fármacos estudiados en la forma atípica. Si tiene atracones y purgas, la fluoxetina podría ayudar, por lo que se sabe en bulimia.',
      criterios_uci: 'Los mismos umbrales de ingreso. No esperar a que el IMC sea bajo.',
      criterios_tips: 'Nunca felicitar por bajar de peso sin preguntar cómo lo hizo.',
      criterios_trasplante: 'Seguir signos vitales y menstruación más que el IMC.',
      pronostico: 'Los daños médicos son parecidos y la preocupación por la comida puede ser mayor. Con peso normal, el riesgo se subestima.',
      algoritmo: ['¿Cuánto bajó y en cuánto tiempo?', '¿Miedo a subir, reglas rígidas?', 'Signos vitales aunque «se vea bien»', 'Electrolitos y electrocardiograma', 'Mismos criterios de ingreso', 'Meta de peso individual']
    },
    {
      nombre: 'No todo es anorexia: diferencial', color: '#5b6b4a',
      definicion: 'Otros trastornos de la conducta alimentaria y enfermedades médicas que bajan de peso o provocan vómito.',
      fisiopatologia: 'La pregunta que los separa es <strong>por qué no come</strong>: por miedo a engordar, por asco o miedo a atragantarse, por falta de hambre o porque el intestino no absorbe.',
      epidemiologia: 'A lo largo de la vida, en Estados Unidos: anorexia 0.8 %, bulimia 0.28 % y trastorno por atracón 0.85 %.',
      factores_riesgo: ['Diabetes, enfermedad inflamatoria intestinal u obesidad junto con un trastorno alimentario', 'Edad de inicio mayor de 40 años: buscar causa orgánica', 'Fiebre, diarrea o sangrado: buscar causa orgánica'],
      clinica: '<strong>Bulimia</strong>: atracones y luego vómito, laxantes o ayuno, con peso normal. <strong>Atracón</strong>: come sin control y no compensa. <strong>Evitación o restricción</strong>: come muy poco por asco, textura o miedo a atragantarse, sin que le importe su peso.',
      criterios_dx: 'Preguntar por <strong>atracones, conductas para compensar y miedo a subir de peso</strong>. Si hay peso muy bajo y además atracones y purgas, es anorexia con purgas, no bulimia.',
      laboratorio: 'TSH, glucosa, anticuerpos de enfermedad celíaca o calprotectina fecal <strong>solo si la historia lo sugiere</strong>. En la desnutrición la T3 baja: no es hipotiroidismo y no se trata con levotiroxina.',
      dx_diferencial: 'Hipertiroidismo, insuficiencia suprarrenal, celíaca, Crohn, cáncer, VIH, tuberculosis, depresión, consumo de estimulantes.',
      tx_medico: '<strong>Bulimia</strong> en adultos: terapia cognitivo-conductual dirigida a la alimentación. <strong>Atracón</strong>: la misma terapia o la interpersonal, individual o en grupo.',
      tx_farmacologico: '<strong>Bulimia</strong>: fluoxetina 60 mg al día, desde el inicio o si a las 6 semanas la terapia sola ayudó poco. <strong>Atracón</strong>: un antidepresivo o lisdexanfetamina, si prefiere fármaco o la terapia no bastó. Ninguno de estos esquemas vale para la anorexia.',
      criterios_uci: 'Vómito con potasio bajo, sangre en el vómito, peso que cae a pesar de comer.',
      criterios_tips: 'Un trastorno alimentario y una enfermedad médica pueden coexistir. Encontrar celiaquía no descarta anorexia.',
      criterios_trasplante: 'Si el estudio inicial es normal y hay miedo a subir de peso, no pedir más estudios: empezar a tratar.',
      pronostico: 'Las personas con anorexia grave suelen pasar por muchos estudios innecesarios antes del diagnóstico.',
      algoritmo: ['¿Miedo a subir de peso?', '¿Atracones?', '¿Compensa: vómito, laxantes, ejercicio?', '¿Peso muy bajo?', '¿Datos de enfermedad orgánica?', 'Estudios solo dirigidos']
    },
    {
      nombre: 'Primera evaluación médica', color: '#3d5a73',
      definicion: 'Lo que hay que saber el primer día: qué tan desnutrida está, qué hace para no subir de peso y si hoy corre peligro.',
      criterios_dx: 'Siempre: <strong>historia de peso, conducta alimentaria, purgas, ejercicio, tiempo que piensa en comida, tratamientos previos, antecedentes familiares y otros trastornos psiquiátricos</strong>. Exploración: temperatura, pulso y presión acostada y de pie, talla, peso, IMC y signos de desnutrición o de vómito.',
      laboratorio: '<strong>Biometría y panel metabólico con electrolitos, enzimas hepáticas y función renal</strong>. Añadir fósforo y magnesio antes de alimentar. Electrocardiograma si restringe, si purga mucho o si toma fármacos que alargan el QT.',
      clinica: 'Signos de vómito: callos en los nudillos, dientes erosionados, parótidas grandes. Signos de desnutrición: vello fino, manos moradas y frías, edema, músculo perdido.',
      dx_diferencial: 'Un pulso lento de atleta sube con el esfuerzo, y la persona come y pesa lo que debe. Un pulso de 45 con pérdida de peso no es «buena condición».',
      tx_medico: 'Decidir en la misma visita: ingreso, atención intensiva de día o consulta externa. Dejar por escrito un plan con metas de peso por semana, y quién hace qué.',
      tx_farmacologico: 'Revisar lo que ya toma: laxantes, diuréticos, pastillas para adelgazar, hormona tiroidea, y todo lo que alargue el QT. Suspender lo que daña.',
      criterios_uci: 'Cualquier umbral de ingreso alterado, o intención de suicidio.',
      criterios_tips: 'Pesar de espaldas a la báscula y con bata, después de orinar. Puede beber agua o cargar objetos para pesar más.',
      criterios_trasplante: 'Primera cita de control en días, no en meses.',
      pronostico: 'Un trastorno detectado temprano se trata mejor. La mayoría pasa años sin diagnóstico.',
      algoritmo: ['Hablar a solas', 'Peso máximo, actual y velocidad', 'Purgas y ejercicio', 'Signos vitales de pie y acostada', 'Análisis y electrocardiograma', 'Preguntar por suicidio', 'Decidir el lugar de atención']
    },
    {
      nombre: 'Cuándo hospitalizar', color: '#8c2e3a',
      figura: 'umbrales-ingreso',
      definicion: 'Se ingresa por peligro médico, por riesgo de suicidio o porque la consulta externa ya no basta. El peso es una razón más, no la única.',
      criterios_dx: 'En adultos, valorar ingreso con cualquiera: <strong>pulso menor de 50, presión menor de 90/60, temperatura menor de 36 °C, glucosa menor de 60 mg/dL, QTc mayor de 450 ms, electrolitos alterados o pérdida mayor de 10 % en 6 meses</strong>. También un IMC menor de 15, sin decidir solo por él. Con IMC <strong>menor de 14, la realimentación empieza en el hospital</strong>.',
      laboratorio: 'Glucosa capilar al llegar. Sodio, potasio, magnesio, fósforo, creatinina, AST, ALT y biometría. Electrocardiograma.',
      clinica: 'Otras razones: casi no come desde hace días, purgas que no puede detener, ejercicio compulsivo, ideas de suicidio, consumo de alcohol u otras sustancias, falta de apoyo en casa, fracaso de la consulta externa.',
      dx_diferencial: 'En adolescentes los cortes son otros: se usan el porcentaje del IMC mediano y los kilos por semana. Menos de 70 % o 1 kg por semana es riesgo alto.',
      tx_medico: 'Monitor cardiaco si el pulso es muy bajo, hay QTc largo o electrolitos alterados. Alimentar por la boca desde el primer día, con vigilancia. Prevenir caídas.',
      tx_farmacologico: 'Reponer potasio, magnesio y fósforo. Tiamina antes de alimentar o de dar glucosa. Suspender lo que alargue el QT.',
      criterios_uci: 'Sodio o potasio críticos, hipoglucemia que no cede, taquicardia ventricular o choque. En una unidad especializada, solo 7 % necesitó terapia intensiva.',
      criterios_tips: 'Los umbrales no son una regla de todo o nada. Alguien con IMC de 19 y pulso de 42 puede necesitar cama; alguien con IMC de 15.5 estable y con buen apoyo puede no necesitarla.',
      criterios_trasplante: 'El alta no es solo por peso: signos vitales estables, que coma lo indicado, análisis estables y un lugar acordado para seguir.',
      pronostico: 'De 281 adultos con anorexia extrema en una unidad especializada, ninguno murió durante la estabilización.',
      algoritmo: ['Signos vitales', 'Glucosa y electrolitos', 'QTc', '¿Más de 10 % en 6 meses?', '¿Suicidio? ¿Apoyo?', '¿Alguno alterado? Valorar ingreso', 'Alimentar desde el primer día']
    },
    {
      nombre: 'Corazón: pulso lento, presión baja y QT', color: '#9a4a3a',
      definicion: 'El cuerpo ahorra energía: baja el pulso, la presión y la masa del corazón. Casi todo se corrige al comer.',
      fisiopatologia: 'Falta de energía y más tono vagal hacen lento el pulso. El ventrículo se adelgaza, la válvula mitral queda grande para su tamaño y puede prolapsar.',
      epidemiologia: 'En adultos con anorexia extrema, 56 % llegó con pulso menor de 60. Un QTc mayor de 500 ms fue raro: 3 %.',
      factores_riesgo: ['Pérdida rápida de peso', 'Potasio o magnesio bajos', 'Vómito, laxantes, diuréticos', 'Antieméticos, antipsicóticos y otros fármacos que alargan el QT'],
      clinica: 'Mareo al ponerse de pie, desmayo, cansancio. De noche el pulso baja más. Puede haber derrame pericárdico, casi siempre sin síntomas.',
      criterios_dx: 'Pulso menor de 60; importa mucho por debajo de <strong>50</strong>. Presión menor de 90/60. <strong>La anorexia por sí sola no alarga el QT</strong>: si es largo, buscar potasio, magnesio o un fármaco.',
      laboratorio: 'Electrocardiograma, potasio, magnesio y calcio. Ecocardiograma si hay soplo, disnea o sospecha de derrame.',
      dx_diferencial: 'Pulso de atleta, hipotiroidismo, bloqueo auriculoventricular, betabloqueador, isquemia.',
      tx_medico: 'Alimentar es el tratamiento. Sin bloqueo de alto grado, el pulso lento rara vez necesita cardiólogo. Derrame: se drena solo si hay taponamiento.',
      tx_farmacologico: '<strong>Un pulso lento sin bloqueo no se trata con fármacos</strong>. QTc largo: reponer potasio y magnesio, y retirar el fármaco culpable. Líquidos intravenosos despacio si la presión baja da síntomas.',
      criterios_uci: 'Desmayo, bloqueo de alto grado, QTc mayor de 500 ms, arritmia ventricular.',
      criterios_tips: 'Un pulso que pasa de 45 a 90 «normales» en una persona muy desnutrida no es mejoría: buscar infección, realimentación o ansiedad.',
      criterios_trasplante: 'Electrocardiograma seriado hasta que se normalice. Repetir ecocardiograma si hubo prolapso o derrame.',
      pronostico: 'El pulso empieza a mejorar hacia el cuarto día de comer. La masa del corazón se recupera con el peso.',
      algoritmo: ['Pulso y presión, de pie y acostada', 'Electrocardiograma', '¿QTc largo? Potasio, magnesio, fármacos', 'Monitor si está inestable', 'Alimentar', 'Repetir el electrocardiograma']
    },
    {
      nombre: 'Purgas: potasio bajo y edema', color: '#a8562a',
      figura: 'circulo-purga',
      definicion: 'Vómito, laxantes y diuréticos quitan agua, sal y potasio. Al dejarlos de golpe, el cuerpo retiene agua y aparece edema.',
      fisiopatologia: 'La deshidratación sube la aldosterona. La aldosterona retiene sodio y tira potasio en la orina. Mientras falte volumen, <strong>el potasio que se da se pierde</strong>.',
      epidemiologia: 'Una tercera parte de los adultos con anorexia extrema llegó con potasio bajo. Las purgas más usadas: vómito 29 %, laxantes 15 %, diuréticos 2 %.',
      factores_riesgo: ['Vómito varias veces al día', 'Laxantes estimulantes a diario', 'Diuréticos', 'Suspender todo de un día para otro'],
      clinica: 'Debilidad, calambres, palpitaciones. Al dejar de purgar: piernas hinchadas y varios kilos en días, lo que asusta y hace que vuelva a purgar.',
      criterios_dx: 'Potasio bajo con <strong>bicarbonato alto</strong>: vómito o diuréticos. Con diarrea leve por laxantes, el bicarbonato puede estar bajo. Por cada 1 mEq/L menos de 4.5, faltan cerca de 100 mEq de potasio, si el riñón funciona.',
      laboratorio: 'Sodio, potasio, cloro, bicarbonato, magnesio, creatinina y electrocardiograma. Repetir el potasio el mismo día si es muy bajo.',
      dx_diferencial: 'Vómito por otra causa, diurético oculto, síndrome de Bartter, hiperaldosteronismo primario (con presión alta).',
      tx_medico: 'Corregir el volumen <strong>despacio</strong>: solución salina de 50 a 75 mL por hora, de 24 a 36 horas, hasta que el bicarbonato baje de 30. Rápido puede causar 5 a 10 kg de edema. Avisar antes que se va a hinchar y que se quita.',
      tx_farmacologico: 'Potasio oral o intravenoso, junto con el volumen. Al dejar las purgas: <strong>espironolactona 25 mg al día</strong> (rara vez hasta 200), por 2 a 3 semanas. Laxantes: suspender los estimulantes y pasar a polietilenglicol.',
      criterios_uci: 'Potasio muy bajo, sodio menor de 120, cambios en el electrocardiograma o debilidad intensa.',
      criterios_tips: 'Si el potasio no sube a pesar de reponerlo: falta volumen, falta magnesio o sigue purgando.',
      criterios_trasplante: 'Peso y electrolitos cada pocos días al inicio. Ir al dentista. Cepillar suave con pasta con flúor.',
      pronostico: 'El edema dura de días a semanas. Saberlo de antemano evita recaer en las purgas.',
      algoritmo: ['¿Potasio bajo y bicarbonato alto?', 'Electrocardiograma y magnesio', 'Salina lenta', 'Potasio a la vez', 'Suspender laxantes estimulantes', 'Espironolactona', 'Avisar del edema']
    },
    {
      nombre: 'Hipoglucemia e hígado', color: '#8a6a2e',
      definicion: 'Sin reservas de glucógeno, la glucosa cae. El hígado, sin energía, se consume a sí mismo y sube las transaminasas.',
      fisiopatologia: 'La inanición hace que las células del hígado digieran parte de sí mismas. Por eso las dos cosas van juntas: transaminasas muy altas avisan de hipoglucemia.',
      epidemiologia: 'En la anorexia extrema, 38 % tuvo glucosa menor de 60 mg/dL y 34 % transaminasas mayores de 3 veces lo normal.',
      factores_riesgo: ['Tipo restrictivo', 'IMC cercano a 12 o menor', 'Transaminasas mayores de 3 veces lo normal'],
      clinica: '<strong>Puede no avisar</strong>: no siempre hay temblor ni sudor. A veces lo primero es confusión, somnolencia o una convulsión.',
      criterios_dx: 'Glucosa menor de 60 mg/dL; grave, menor de 40. Transaminasas altas con bilirrubina y fosfatasa alcalina normales, en una persona muy desnutrida y sin otra causa.',
      laboratorio: 'Glucosa capilar frecuente los primeros días, también de madrugada. AST, ALT e INR. Las transaminasas suelen llegar al máximo hacia el día 4 o 5.',
      dx_diferencial: 'Hepatitis viral, fármacos, alcohol, paracetamol. Si suben <strong>después</strong> de empezar a comer: grasa en el hígado por exceso de carbohidratos. El ultrasonido ayuda.',
      tx_medico: 'Comer. Si las transaminasas altas son por inanición, <strong>frenar la alimentación empeora el problema</strong>. Colaciones por la noche.',
      tx_farmacologico: 'Glucosa oral si está despierta, o intravenosa si no lo está o no cede. <strong>Tiamina antes de la glucosa</strong>. Evitar paracetamol en dosis altas y todo fármaco que dañe el hígado.',
      criterios_uci: 'Hipoglucemia que se repite a pesar de glucosa, convulsión, INR que sube.',
      criterios_tips: 'El glucagón puede fallar: necesita glucógeno, y aquí casi no hay.',
      criterios_trasplante: 'Transaminasas cada pocos días hasta que bajen. No biopsiar de entrada.',
      pronostico: 'Las dos se corrigen con la alimentación. La última glucosa baja suele ocurrir en los primeros 2 días.',
      algoritmo: ['Glucosa capilar al llegar', '¿Menor de 60? Tratar', 'Tiamina', 'AST y ALT', '¿Altas antes de comer? Seguir alimentando', '¿Altas después? Ultrasonido', 'Glucosa de madrugada']
    },
    {
      nombre: 'Estómago e intestino', color: '#7a5a2e',
      definicion: 'El tubo digestivo se vuelve lento: se llena pronto, se distiende y se estriñe. Las molestias son reales, no un pretexto.',
      fisiopatologia: 'El estómago tarda en vaciarse y el colon en moverse. En casos raros, al perder la grasa que la separa de la aorta, la arteria mesentérica superior aplasta el duodeno.',
      epidemiologia: 'El vaciamiento lento es casi universal. El síndrome de la arteria mesentérica superior es raro.',
      factores_riesgo: ['Peso muy bajo', 'Laxantes estimulantes por meses', 'Exceso de fibra y de verduras', 'Potasio bajo'],
      clinica: 'Saciedad temprana, distensión, náusea, estreñimiento. Alarma: vómito con bilis y dolor después de comer, dificultad para tragar, dolor intenso con abdomen distendido.',
      criterios_dx: 'Es clínico. Si hay <strong>vómito persistente y dolor después de comer</strong>, tomografía o serie gastroduodenal para buscar compresión del duodeno.',
      laboratorio: 'Potasio y magnesio. Lipasa si el dolor es intenso: rara vez hay pancreatitis.',
      dx_diferencial: 'Celíaca, Crohn, obstrucción, úlcera, efecto de opioides. No achacar todo a la anorexia si hay fiebre, sangrado o diarrea nocturna.',
      tx_medico: 'Comidas pequeñas y frecuentes, suplementos líquidos, alimentos densos en energía y <strong>menos fibra</strong>. Compresión del duodeno: líquidos o sonda más allá de la obstrucción; se resuelve al recuperar peso.',
      tx_farmacologico: 'Metoclopramida <strong>2.5 mg antes de comer</strong>, por poco tiempo y con el QTc revisado. Estreñimiento: polietilenglicol o lactulosa. No usar laxantes estimulantes.',
      criterios_uci: 'Abdomen muy distendido y dolor intenso al empezar a comer: dilatación gástrica. Vómito con sangre.',
      criterios_tips: 'Decirle: «Te vas a sentir llena con poco. Es el estómago lento, y mejora justamente comiendo».',
      criterios_trasplante: 'Reflujo que no cede, dificultad para tragar o vómito con sangre repetido: endoscopia.',
      pronostico: 'El vaciamiento y el estreñimiento mejoran con el peso.',
      algoritmo: ['¿Alarma: bilis, sangre, distensión?', 'Comidas pequeñas y densas', 'Menos fibra', 'Polietilenglicol', 'Metoclopramida a dosis baja', '¿No cede? Imagen']
    },
    {
      nombre: 'Hueso: lo que no se recupera del todo', color: '#5a4e7c',
      definicion: 'Pérdida de hueso desde joven. Es la complicación que puede quedar para siempre.',
      fisiopatologia: 'Se forma menos hueso y se destruye más. Influyen el poco peso, la falta de estrógenos o testosterona, el cortisol alto y el IGF-1 bajo.',
      epidemiologia: 'La mitad de las mujeres adultas con anorexia activa tiene una puntuación Z menor de -2. El riesgo de fractura es cerca de 3 veces mayor.',
      factores_riesgo: ['IMC bajo', 'Más de 6 a 12 meses sin menstruar', 'Años de enfermedad', 'Vitamina D baja', 'Poco músculo', 'Ejercicio excesivo'],
      clinica: 'No duele hasta que se fractura. Sospechar fractura por estrés en quien corre a pesar del dolor.',
      criterios_dx: 'Densitometría si lleva <strong>más de 6 a 12 meses</strong> enferma o sin menstruar. Antes de la menopausia se usa la <strong>puntuación Z</strong>: de -2.0 o menos con anorexia ya es osteoporosis. Desde la menopausia, la T: -2.5 o menos.',
      laboratorio: 'Vitamina D (meta de 30 ng/mL o más), calcio, fósforo y fosfatasa alcalina. En hombres, testosterona.',
      dx_diferencial: 'Celíaca, hiperparatiroidismo, hipertiroidismo, corticoides, hipogonadismo de otra causa.',
      tx_medico: 'Recuperar el peso y la menstruación es lo que más ayuda. Evitar ejercicio intenso o de alto impacto hasta entonces.',
      tx_farmacologico: 'Calcio 1200 mg y vitamina D 800 UI al día, contando la dieta. <strong>Los anticonceptivos orales no protegen el hueso</strong> y ocultan la falta de menstruación; el estradiol transdérmico sí sube la densidad. Con osteoporosis, el especialista valora bisfosfonato, denosumab o teriparatida.',
      criterios_uci: 'Dolor de cadera al apoyar: descartar fractura antes de dejarla caminar.',
      criterios_tips: 'Bisfosfonatos: se quedan años en el hueso y preocupan en un embarazo futuro. El denosumab daña al feto y, al suspenderlo, aumentan las fracturas. En adolescentes, el alendronato no superó al placebo.',
      criterios_trasplante: 'Repetir la densitometría cuando el resultado pueda cambiar la conducta.',
      pronostico: 'Con el peso recuperado la pérdida se frena en un año, y después sube de 3 a 4 % por año. Muchas no llegan a lo normal.',
      algoritmo: ['¿6 a 12 meses de enfermedad?', 'Densitometría, puntuación Z', 'Calcio y vitamina D', 'Recuperar peso y menstruación', 'No anticonceptivos «para el hueso»', '¿Osteoporosis? Especialista']
    },
    {
      nombre: 'Menstruación, fertilidad y sangre', color: '#8a4f6a',
      definicion: 'El cuerpo apaga lo que no es urgente: ovarios o testículos, tiroides y médula ósea.',
      fisiopatologia: 'Con poca grasa baja la leptina y el hipotálamo deja de estimular a los ovarios o los testículos. La médula ósea pierde grasa y produce menos células.',
      epidemiologia: 'En la anorexia extrema, 64 % tiene leucocitos bajos, 47 % anemia y 20 % plaquetas bajas.',
      factores_riesgo: ['Pérdida de peso rápida', 'Poca grasa corporal', 'Ejercicio intenso', 'Tipo restrictivo'],
      clinica: 'Falta de menstruación, menos deseo sexual, frío. En hombres, menos erecciones. Las infecciones pueden cursar sin fiebre.',
      criterios_dx: 'La falta de menstruación <strong>ya no es requisito</strong> para el diagnóstico, y menstruar no lo descarta. Antes de atribuirla al peso: <strong>prueba de embarazo</strong>.',
      laboratorio: 'Prueba de embarazo, biometría, TSH. FSH, estradiol y prolactina si hay duda. En hombres, testosterona. T3 baja con TSH normal: es adaptación, no se trata.',
      dx_diferencial: 'Embarazo, prolactinoma, ovario poliquístico, falla ovárica, hipotiroidismo. Con leucocitos bajos: VIH, fármacos, leucemia si hay blastos o fiebre.',
      tx_medico: 'Recuperar el peso. La menstruación suele volver cerca de 90 % del peso esperado o del peso con el que se perdió. La sangre se normaliza sola: no necesita transfusión ni factor estimulante por rutina.',
      tx_farmacologico: '<strong>No dar anticonceptivos solo para «regular» la menstruación</strong>: dan sangrado, no salud, y quitan motivos para comer. Sí darlos si quiere evitar un embarazo: <strong>puede ovular sin menstruar</strong>. Hombre con testosterona baja: valorar reposición.',
      criterios_uci: 'Hipotermia, glucosa baja o confusión con leucocitos bajos: buscar infección aunque no haya fiebre.',
      criterios_tips: 'Un embarazo con anorexia activa tiene más hiperémesis, aborto y bajo peso al nacer. Hablar de anticoncepción siempre.',
      criterios_trasplante: 'Preguntar por la menstruación en cada cita: su regreso marca un peso suficiente.',
      pronostico: 'Lo hormonal y lo de la sangre se corrige con el peso. Algunas tendrán problemas de fertilidad después.',
      algoritmo: ['Prueba de embarazo', 'TSH, prolactina si hay duda', 'Biometría', 'Recuperar peso', 'Hablar de anticoncepción', 'No tratar la T3 baja']
    },
    {
      nombre: 'Volver a comer sin hacer daño', color: '#3f6b52',
      figura: 'plan-realimentacion',
      definicion: 'La comida es el fármaco: tiene dosis de inicio, aumentos, metas y efectos adversos.',
      fisiopatologia: 'Al llegar carbohidratos sube la insulina, y fósforo, potasio y magnesio entran a las células. Si caen mucho, fallan el corazón, los músculos y el cerebro.',
      epidemiologia: 'En la anorexia extrema, 35 % tuvo fósforo bajo al alimentarse, hacia el <strong>día 2</strong>. Influyó más el IMC bajo que las calorías que recibió.',
      factores_riesgo: ['IMC cercano a 12 o menor', 'Menos de 70 % del IMC mediano en adolescentes', 'Mucho peso perdido', 'Electrolitos bajos antes de empezar', 'Alcohol'],
      clinica: 'Edema, falta de aire, debilidad, confusión, palpitaciones en los primeros días de comer.',
      criterios_dx: 'Meta en el hospital: subir <strong>de 0.5 a 1.4 kg por semana</strong>, es decir, hasta unos 0.2 kg al día. Fósforo bajo: menos de 2.7 mg/dL; crítico: menos de 2.2.',
      laboratorio: 'Fósforo, potasio y magnesio <strong>antes de empezar y a diario</strong>, de 1 a 2 semanas si la desnutrición es grave. Glucosa capilar. Transaminasas cada pocos días.',
      dx_diferencial: 'Kilos que suben de golpe: agua, no nutrición. Falta de aire con edema: falla cardiaca por realimentación.',
      tx_medico: 'Adulto hospitalizado: empezar con <strong>1400 a 1800 kcal al día</strong> y subir 400 a 500 kcal cada 2 o 3 días, según el peso. Al final muchas necesitan 3000 kcal o más. Primero por la boca, con apoyo durante la comida; sonda si no lo logra; vía parenteral, solo como último recurso.',
      tx_farmacologico: '<strong>Tiamina antes de la primera comida</strong> o de la glucosa: 100 mg intravenosos, o de 100 a 300 mg al día por vía oral, por 7 a 10 días. Fósforo, potasio y magnesio según el resultado. El fósforo preventivo para todas no hace falta: puede dar diarrea.',
      criterios_uci: 'Fósforo crítico con síntomas, arritmia, falla cardiaca, confusión nueva.',
      criterios_tips: 'Empezar con 600 kcal «por seguridad» prolonga la desnutrición. En un ensayo de 12 a 24 años, iniciar con 2000 kcal estabilizó antes que con 1400, sin más alteraciones de electrolitos, y acortó 4 días la estancia. No se probó en mayores ni con desnutrición más extrema.',
      criterios_trasplante: 'Al salir: plan de comidas escrito, meta de peso por semana, quién acompaña y electrolitos en pocos días.',
      pronostico: 'El fósforo se corrige en unos 2 días con reposición. Un 44 % de las personas más graves nunca lo tuvo bajo.',
      algoritmo: ['Electrolitos y electrocardiograma', 'Tiamina', '1400 a 1800 kcal al día', 'Electrolitos a diario', 'Subir 400 a 500 cada 2 o 3 días', 'Meta: 0.5 a 1.4 kg por semana', 'Seguir en casa']
    },
    {
      nombre: 'Psicoterapia y familia', color: '#4a6b5d',
      definicion: 'Es el tratamiento de fondo. Recuperar peso sin tratar el miedo a engordar termina en recaída.',
      fisiopatologia: 'La inanición vuelve rígido el pensamiento. Al empezar a comer, la terapia avanza mejor. Las dos cosas van juntas, no una después de la otra.',
      epidemiologia: 'En adultos, ninguna de las terapias especializadas ha demostrado ser mejor que las otras.',
      factores_riesgo: ['Poca motivación para cambiar', 'Años de enfermedad', 'Aislamiento', 'Depresión, ansiedad o trauma sin tratar'],
      clinica: 'Lo habitual es que tenga dudas: quiere sentirse mejor y le aterra subir de peso. No es falta de voluntad ni ganas de llamar la atención.',
      criterios_dx: '<strong>Adultos</strong>: psicoterapia centrada en la alimentación, que normalice la comida, recupere el peso y trate el miedo y la imagen corporal. <strong>Adolescentes y adultos jóvenes con un cuidador que participe</strong>: terapia basada en la familia.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Una psicoterapia general de apoyo, sin trabajar la comida ni el peso, no es lo mismo.',
      tx_medico: 'En adultos: terapia cognitivo-conductual ampliada, modelo Maudsley para adultos o manejo clínico especializado de apoyo. En jóvenes: los padres se hacen cargo de la comida al inicio y la devuelven poco a poco.',
      tx_farmacologico: 'No sustituye a la psicoterapia. Se usa para lo que la acompaña: depresión, ansiedad u obsesiones que siguen al recuperar peso.',
      criterios_uci: 'Pierde peso a pesar de la terapia o aparece un umbral de ingreso.',
      criterios_tips: 'A la familia: no pelear en la mesa, no hablar de cuerpos ni de calorías, acompañar durante la comida y un rato después. No tienen la culpa, y su ayuda cambia el resultado.',
      criterios_trasplante: 'Si no hay terapeuta especializado cerca: buscar uno a distancia y mantener el control médico y nutricional.',
      pronostico: 'Muchos mejoran, aunque tarde años. Tener recaídas no significa que no pueda recuperarse.',
      algoritmo: ['¿Qué edad y con quién vive?', 'Joven con cuidador: familia', 'Adulto: terapia especializada', 'Peso cada semana', 'Tratar depresión y ansiedad', '¿No avanza? Más intensidad']
    },
    {
      nombre: 'Fármacos: ayudan poco', color: '#6b5a3a',
      definicion: 'No hay un fármaco aprobado para la anorexia nerviosa. Algunos ayudan en lo que la acompaña, y otros son peligrosos.',
      fisiopatologia: 'Con desnutrición se fabrica menos serotonina. Se cree que por eso los ISRS funcionan poco mientras el peso es bajo.',
      epidemiologia: 'Aun así se recetan mucho: más de un tercio de los hospitalizados recibe un ISRS.',
      factores_riesgo: ['QTc largo', 'Potasio o magnesio bajos', 'Peso muy bajo', 'Purgas', 'Varios psicofármacos a la vez'],
      clinica: 'Con olanzapina: sueño, estreñimiento, aumento de apetito y de peso. Hay que decirlo: muchos la rechazan por eso.',
      criterios_dx: 'Preguntarse <strong>para qué se da</strong>. Los ISRS no mejoran el peso, y con peso bajo tampoco el ánimo ni la ansiedad. La olanzapina, en adultos, subió el IMC <strong>0.67 puntos más</strong> que el placebo, en 2 a 4 meses.',
      laboratorio: 'Electrocardiograma, potasio y magnesio antes de un antipsicótico, y repetir el electrocardiograma después. Glucosa y lípidos si sigue con olanzapina.',
      dx_diferencial: 'Tristeza, irritabilidad e insomnio pueden venir de la desnutrición: volver a valorarlos al recuperar peso.',
      tx_medico: 'Primero comida y psicoterapia. Un fármaco a la vez, con una meta y una fecha para revisar si sirvió.',
      tx_farmacologico: '<strong>Olanzapina</strong>: opción en adultos que no avanzan, fuera de indicación y junto con lo demás. En adolescentes el beneficio no está claro. <strong>Bupropión: contraindicado</strong>, por riesgo de convulsiones. ISRS: para depresión o ansiedad que persisten con mejor peso.',
      criterios_uci: 'Desmayo, palpitaciones o QTc mayor de 500 ms después de iniciar un fármaco.',
      criterios_tips: 'Las fuentes de este tema no traen dosis de olanzapina: definirla con psiquiatría. No usar estimulantes ni hormona tiroidea.',
      criterios_trasplante: 'Revisar a las 8 a 12 semanas. Si no ayudó, retirarlo.',
      pronostico: 'El efecto de la olanzapina después de 2 a 4 meses no se conoce.',
      algoritmo: ['¿Comida y terapia en marcha?', '¿Qué síntoma quiero tratar?', 'QTc, potasio, magnesio', 'Nunca bupropión', 'Un solo fármaco', 'Revisar en 8 a 12 semanas']
    },
    {
      nombre: 'Suicidio, rechazo y seguimiento', color: '#8c3a4a',
      definicion: 'Las muertes son por complicaciones médicas y por suicidio. Por eso se preguntan las dos cosas en cada visita.',
      fisiopatologia: 'Dolor emocional, depresión, aislamiento y desnutrición se suman. El miedo a subir de peso puede ser más fuerte que el miedo a morir.',
      epidemiologia: 'Los intentos de suicidio son más frecuentes que en la población general, sobre todo si hay purgas. Recae cerca de 25 %.',
      factores_riesgo: ['Intento previo', 'Atracones y purgas', 'Depresión, trauma o abuso', 'Alcohol u otras sustancias', 'Alta reciente del hospital'],
      clinica: 'Desesperanza, sentirse una carga, hacerse daño. Puede ocultarlo para que no la ingresen.',
      criterios_dx: 'Preguntar con palabras directas por <strong>ideas, plan, intención e intentos previos</strong>. La anorexia nerviosa cuenta como factor de riesgo de suicidio por sí misma.',
      laboratorio: 'En el control: electrolitos y función renal, sobre todo si purga. Electrocardiograma si restringe, purga mucho o toma algo que alargue el QT. Si pudo tomar una sobredosis, también paracetamol.',
      dx_diferencial: 'Negarse a comer puede ser un deseo de morir, miedo a engordar o las dos cosas. Se pregunta.',
      tx_medico: 'Con intención de suicidio: no dejarla sola y psiquiatría hoy. Si rechaza el tratamiento con peligro para su vida: valorar con psiquiatría si puede decidir sobre esto, incluir a la familia y seguir la ley local para un ingreso involuntario.',
      tx_farmacologico: 'No hay un fármaco que quite el riesgo de suicidio en la anorexia. Tratar la depresión y <strong>dar pocas tabletas</strong> por receta: con peso bajo y potasio bajo, una sobredosis es más peligrosa.',
      criterios_uci: 'Intención o intento reciente. Rechazo total de comida o líquidos.',
      criterios_tips: 'La misma persona puede decidir bien sobre su trabajo y no sobre su alimentación. La capacidad se valora para cada decisión.',
      criterios_trasplante: 'Tras el alta, cita en pocos días y luego cada semana: peso, pulso, presión, purgas, ánimo. Línea de la Vida: 800 911 2000.',
      pronostico: 'Recuperarse es posible incluso después de muchos años. No dejar de ofrecer tratamiento.',
      algoritmo: ['Preguntar por suicidio', '¿Intención? No dejarla sola', '¿Puede decidir sobre esto?', 'Familia y plan escrito', 'Cita en días', 'Peso, pulso y ánimo cada semana']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres preguntas en cada visita: ¿cómo están su pulso y su peso?, ¿qué comió y qué hizo después?, ¿ha pensado en morir?',
    parametros: [
      'Peso con bata, a la misma hora y sin que vea el número si le angustia',
      'Pulso, presión de pie y acostada, y temperatura',
      'Fósforo, potasio y magnesio a diario al inicio, y con cada recaída de purgas',
      'Glucosa capilar los primeros días, también de madrugada',
      'Comidas completas, vómito, laxantes y ejercicio',
      'Edema: avisar antes de que aparezca',
      'Regreso de la menstruación',
      'Ideas de suicidio'
    ],
    criterios_uci_general: 'Arritmia, QTc mayor de 500 ms, hipoglucemia que no cede, sodio o potasio críticos, falla cardiaca al alimentar.',
    criterios_tips_general: 'Referir a un equipo especializado: todos los casos, si es posible. Con urgencia: peso que sigue bajando, embarazo, diabetes tipo 1, ideas de suicidio o rechazo del tratamiento.',
    criterios_trasplante_general: 'Una recaída no es un fracaso ni motivo de alta. Se busca qué pasó y se aumenta la intensidad del tratamiento.',
    prevencion: '<strong>Preguntar</strong> por la alimentación en la primera consulta de salud mental y cuando alguien baja de peso, se desmaya o deja de menstruar. <strong>No felicitar</strong> la pérdida de peso sin saber cómo ocurrió. <strong>Hueso</strong>: calcio, vitamina D y peso desde el inicio. <strong>Recaída</strong>: acordar por escrito qué peso o qué pulso obliga a volver antes.'
  }
};

export const compCites = {
  'Anorexia nerviosa: reconocerla': { definicion: [7], fisiopatologia: [5], epidemiologia: [1, 5], criterios_dx: [7, 9], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 5], pronostico: [4, 5] },
  'Anorexia atípica: peso normal, mismo peligro': { definicion: [6, 7], fisiopatologia: [6, 7], epidemiologia: [6], criterios_dx: [6, 7], laboratorio: [6], tx_medico: [6], tx_farmacologico: [6], pronostico: [6] },
  'No todo es anorexia: diferencial': { epidemiologia: [1], criterios_dx: [1], laboratorio: [6], tx_medico: [1], tx_farmacologico: [1], pronostico: [4] },
  'Primera evaluación médica': { criterios_dx: [1], laboratorio: [1, 5], tx_medico: [1], tx_farmacologico: [1, 3] },
  'Cuándo hospitalizar': { criterios_dx: [2, 5], laboratorio: [2, 4], clinica: [2], dx_diferencial: [7], tx_farmacologico: [3, 5, 10], criterios_uci: [4], criterios_tips: [2], pronostico: [4] },
  'Corazón: pulso lento, presión baja y QT': { fisiopatologia: [3, 6], epidemiologia: [4], factores_riesgo: [3], criterios_dx: [2, 4, 7], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3], pronostico: [3, 4] },
  'Purgas: potasio bajo y edema': { fisiopatologia: [3, 4], epidemiologia: [4], criterios_dx: [3], laboratorio: [3, 4], tx_medico: [3], tx_farmacologico: [3], criterios_trasplante: [3], pronostico: [3] },
  'Hipoglucemia e hígado': { fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [4, 10], pronostico: [4] },
  'Estómago e intestino': { fisiopatologia: [3], epidemiologia: [3], criterios_dx: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3], criterios_trasplante: [3], pronostico: [3] },
  'Hueso: lo que no se recupera del todo': { fisiopatologia: [5], epidemiologia: [3, 5], factores_riesgo: [5], criterios_dx: [5], laboratorio: [5], tx_medico: [5], tx_farmacologico: [3, 5], criterios_tips: [3, 5], criterios_trasplante: [5], pronostico: [5] },
  'Menstruación, fertilidad y sangre': { fisiopatologia: [3, 4, 5], epidemiologia: [4], criterios_dx: [3, 7], laboratorio: [5, 6], tx_medico: [3], tx_farmacologico: [3, 5], criterios_tips: [3], pronostico: [3] },
  'Volver a comer sin hacer daño': { fisiopatologia: [6], epidemiologia: [4], factores_riesgo: [4, 7], criterios_dx: [2, 4, 5], laboratorio: [5], tx_medico: [2, 5], tx_farmacologico: [4, 10], criterios_tips: [8], pronostico: [4] },
  'Psicoterapia y familia': { epidemiologia: [9], criterios_dx: [1], tx_medico: [1, 9], tx_farmacologico: [2] },
  'Fármacos: ayudan poco': { definicion: [5], fisiopatologia: [6], epidemiologia: [2], criterios_dx: [6, 9], laboratorio: [3], tx_farmacologico: [9, 11], pronostico: [9] },
  'Suicidio, rechazo y seguimiento': { definicion: [5], epidemiologia: [1, 5], criterios_dx: [12], laboratorio: [1], tx_medico: [13], tx_farmacologico: [13] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Bajó 20 kg y dice que está perfecta', p: 'Anorexia nerviosa', desc: 'En el cáncer o el hipertiroidismo, la pérdida de peso preocupa a la persona.' },
  { s: 'Pulso de 42 en una joven que «come sano»', p: 'Desnutrición, no condición física', desc: 'Preguntar cuánto pesaba hace 6 meses.' },
  { s: 'Callos en los nudillos y parótidas grandes', p: 'Vómito provocado', desc: 'Pedir potasio, bicarbonato y electrocardiograma.' },
  { s: 'Vello fino en la espalda y manos moradas y frías', p: 'Inanición', desc: 'Se quitan al recuperar peso. No necesitan tratamiento.' },
  { s: 'Subió 6 kg en 4 días al dejar los laxantes', p: 'Edema por aldosterona alta', desc: 'Es agua. Avisar antes, espironolactona y líquidos despacio.' },
  { s: 'Somnolienta en la madrugada del segundo día', p: 'Hipoglucemia', desc: 'Puede no temblar ni sudar. Glucosa capilar ya.' },
  { s: 'Albúmina normal en alguien con IMC de 13', p: 'No descarta desnutrición', desc: 'La albúmina baja con la inflamación, no con el hambre.' }
];

export const escalaRefs = {
  'Umbrales para valorar ingreso en el adulto (calculadora disponible)': [2],
  'Riesgo médico en adolescentes (calculadora disponible)': [7],
  'Ganancia de peso al realimentar (calculadora disponible)': [2, 5],
  'IMC mediano para la edad': [7]
};
export const escalaCalc = {
  'Umbrales para valorar ingreso en el adulto (calculadora disponible)': 'anorexiaIngreso',
  'Riesgo médico en adolescentes (calculadora disponible)': 'anorexiaAdolescente',
  'Ganancia de peso al realimentar (calculadora disponible)': 'anorexiaGanancia'
};

export const compGroups = [
  { title: 'Reconocer y decidir', items: ['Anorexia nerviosa: reconocerla', 'Anorexia atípica: peso normal, mismo peligro', 'No todo es anorexia: diferencial', 'Primera evaluación médica', 'Cuándo hospitalizar'] },
  { title: 'Complicaciones médicas', items: ['Corazón: pulso lento, presión baja y QT', 'Purgas: potasio bajo y edema', 'Hipoglucemia e hígado', 'Estómago e intestino', 'Hueso: lo que no se recupera del todo', 'Menstruación, fertilidad y sangre'] },
  { title: 'Tratamiento', items: ['Volver a comer sin hacer daño', 'Psicoterapia y familia', 'Fármacos: ayudan poco', 'Suicidio, rechazo y seguimiento'] }
];

export const complicacionesIntro = 'Quince fichas en tres grupos: reconocerla y decidir dónde tratarla, sus complicaciones médicas y el tratamiento. Si solo hay tiempo para una, «Cuándo hospitalizar».';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Se diagnostica con la historia. Los análisis no la confirman: sirven para saber si hoy corre peligro. Hablar un rato a solas, sin la familia.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Tipos y umbrales' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Bajó de peso y tiene miedo a subir', color: '#6a5570', target: 'definicion' },
  branches: [
    { title: '¿Corre peligro hoy?', sub: 'Signos vitales, glucosa, QTc', color: '#8c2e3a', target: 'clasificacion', leaves: [
      { title: 'Un umbral alterado', sub: 'Valorar ingreso', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Ideas de suicidio', sub: 'No dejarla sola', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: '¿Purga?', sub: 'Vómito, laxantes, diuréticos', color: '#a8562a', target: 'diagnostico', leaves: [
      { title: 'Sí', sub: 'Potasio y líquidos lentos', color: '#a8562a', target: 'complicaciones' },
      { title: 'No, restringe', sub: 'Glucosa e hígado', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Tratar', sub: 'Todo a la vez', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Comida', sub: 'Con electrolitos a diario', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Psicoterapia', sub: 'Con la familia si es joven', color: '#4a6b5d', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 4], no_invasivos: [1, 2], imagen: [3, 5] };
export const clasificacionCite = [4, 6, 7];
export const seguimientoCite = [1, 3, 4, 5];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Tres figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab';
const caja = (x, y, w, h, t, s, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <text x="${x + w / 2}" y="${y + (s ? h / 2 - 4 : h / 2 + 5)}" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  ${s ? `<text x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${s}</text>` : ''}`;
const umbral = (i, valor, nombre) => {
  const x = 8 + (i % 3) * 157, y = 40 + Math.floor(i / 3) * 84;
  return `
  <rect x="${x}" y="${y}" width="150" height="74" rx="8" fill="var(--panel)" stroke="${ROJO}" stroke-width="1.8"/>
  <text x="${x + 75}" y="${y + 33}" text-anchor="middle" font-size="19" font-weight="700" fill="var(--ink)">${valor}</text>
  <text x="${x + 75}" y="${y + 57}" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${nombre}</text>`;
};
const flecha = (x1, y1, x2, y2, c = 'var(--ink-dim)') => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 8 * Math.cos(a + d)).toFixed(1)} ${(y2 - 8 * Math.sin(a + d)).toFixed(1)}`;
  return `<path d="M${x1} ${y1} L${x2} ${y2} M${p(0.5)} L${x2} ${y2} L${p(-0.5)}" fill="none" stroke="${c}" stroke-width="1.8"/>`;
};
const paso = (y, cuando, que, detalle, color) => `
  <rect x="6" y="${y}" width="116" height="62" rx="8" fill="${color}" opacity="0.28" stroke="${color}" stroke-width="2"/>
  <text x="64" y="${y + 36}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${cuando}</text>
  <rect x="128" y="${y}" width="346" height="62" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="1.6"/>
  <text x="142" y="${y + 26}" font-size="14" font-weight="700" fill="var(--ink)">${que}</text>
  <text x="142" y="${y + 47}" font-size="13" fill="var(--ink-dim)">${detalle}</text>`;

export const figuras = {
  'umbrales-ingreso': {
    titulo: 'Umbrales para valorar el ingreso de un adulto',
    fuente: 'Umbrales de la APA, tomados de Toppino y colaboradores, 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="ui-title ui-desc">
      <title id="ui-title">Seis umbrales para valorar el ingreso en anorexia nerviosa</title>
      <desc id="ui-desc">Pulso menor de 50, presión menor de 90 sobre 60, temperatura menor de 36 grados, glucosa menor de 60, QTc mayor de 450 milisegundos y pérdida mayor de 10 por ciento en 6 meses. Uno basta para valorarlo.</desc>
      <text x="240" y="24" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Con uno basta para valorarlo hoy</text>
      ${umbral(0, '&lt; 50', 'pulso por minuto')}
      ${umbral(1, '&lt; 90/60', 'presión, mmHg')}
      ${umbral(2, '&lt; 36 °C', 'temperatura')}
      ${umbral(3, '&lt; 60', 'glucosa, mg/dL')}
      ${umbral(4, '&gt; 450 ms', 'QTc')}
      ${umbral(5, '&gt; 10 %', 'de peso en 6 meses')}
      <text x="240" y="229" text-anchor="middle" font-size="13.5" fill="var(--ink)">También: electrolitos alterados, riesgo de suicidio</text>
      <text x="240" y="253" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">El IMC menor de 15 cuenta, pero no decide solo</text>
    </svg>`
  },
  'circulo-purga': {
    titulo: 'Por qué el potasio no sube si falta volumen',
    fuente: 'Mehler y colaboradores, 2015 (dibujo propio).',
    html: `<svg viewBox="0 0 480 316" role="img" aria-labelledby="cp-title cp-desc">
      <title id="cp-title">Cómo las purgas bajan el potasio y luego causan edema</title>
      <desc id="cp-desc">Las purgas quitan agua y sal. La aldosterona sube. El riñón retiene sodio y pierde potasio. La salina lenta y la espironolactona frenan a la aldosterona. Si las purgas se detienen de golpe, el sodio retenido produce edema.</desc>
      ${caja(130, 6, 220, 52, 'Vómito, laxantes, diuréticos', 'se pierden agua y sal', ROJO)}
      ${flecha(240, 60, 240, 82)}
      ${caja(130, 86, 220, 52, 'Sube la aldosterona', 'el cuerpo quiere guardar agua', AMBAR)}
      ${flecha(200, 140, 122, 166)}
      ${flecha(280, 140, 358, 166)}
      ${caja(8, 170, 226, 52, 'El riñón tira potasio', 'se pierde el que se repone', ROJO)}
      ${caja(246, 170, 226, 52, 'El riñón retiene sodio', 'edema al dejar de purgar', AZUL)}
      <rect x="8" y="240" width="464" height="70" rx="8" fill="${VERDE}" opacity="0.2" stroke="${VERDE}" stroke-width="2"/>
      <text x="240" y="268" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Salina lenta (50 a 75 mL/h) + potasio</text>
      <text x="240" y="293" text-anchor="middle" font-size="13.5" fill="var(--ink)">Espironolactona 25 mg al día, 2 a 3 semanas</text>
    </svg>`
  },
  'plan-realimentacion': {
    titulo: 'Los primeros días de volver a comer (adulto hospitalizado)',
    fuente: 'Gibson y colaboradores, 2020 y 2024; AuSPEN, 2025; Toppino y colaboradores, 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 346" role="img" aria-labelledby="pr-title pr-desc">
      <title id="pr-title">Plan de realimentación por etapas</title>
      <desc id="pr-desc">Antes: electrolitos, electrocardiograma y tiamina. Día 1: 1400 a 1800 kilocalorías. Días 1 a 3: es cuando cae el fósforo. Cada 2 o 3 días: subir 400 a 500 kilocalorías. Cada semana: ganar de 0.5 a 1.4 kilogramos.</desc>
      ${paso(6, 'Antes', 'Fósforo, potasio, magnesio, QTc', 'Tiamina antes de la primera comida', AZUL)}
      ${paso(74, 'Día 1', '1400 a 1800 kcal al día', 'Por la boca, con acompañamiento', VERDE)}
      ${paso(142, 'Días 1 a 3', 'Aquí suele caer el fósforo', 'Medirlo a diario y reponerlo', ROJO)}
      ${paso(210, '2 a 3 días', 'Subir 400 a 500 kcal cada vez', 'Muchas llegan a 3000 o más', VERDE)}
      ${paso(278, 'Semana', 'Ganar de 0.5 a 1.4 kg', 'Si sube mucho más, buscar edema', AMBAR)}
    </svg>`
  }
};
