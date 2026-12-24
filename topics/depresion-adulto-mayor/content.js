// topics/depresion-adulto-mayor/content.js - Depresión en el adulto mayor.
// Fuentes, leídas completas salvo donde se dice (los números son los de bibliografia[]):
//   [1] Srifuengfung 2023: revisión de tratamiento en el mayor (dosis plena, cambio, potenciación, duración). Es la columna del tema.
//   [2] CANMAT 2023: guía de adultos. Se leyó lo de valoración, suicidio, elección, seguridad, mantenimiento, retirada, falta de respuesta y TEC.
//   [3] Guía de la Sociedad India de Psiquiatría para el mayor, 2018. Presentación, diferencial con demencia, depresión vascular, estudios, TEC.
//   [4] USPSTF 2023: tamizaje. Cortes del PHQ-2, PHQ-9 y GDS-15.   [5] Taylor, NEJM 2014: criterios DSM-5 y dosis de inicio.
//   [6] van Poelgeest 2021: antidepresivos y caídas.   [7] Atchison 2024: escalas en la demencia.   [8] Guía canadiense de soledad 2024.
//   [9] Beers 2023.   [10] Kroenke 2001: cortes del PHQ-9 (resumen).   [11] Erazo 2020: los 15 reactivos de la GDS-15.   [12] Acosta 2021: GDS-15 en México.
// Donde las fuentes difieren, se decidió así:
//   - Duración: CANMAT pide de 6 a 12 meses en adultos; las guías del mayor, al menos 1 año [1][3]. Se usa 1 año, y más con recurrencias.
//   - Escitalopram: Canadá sugiere no pasar de 10 mg en el mayor y la FDA admite 20 [1]. Se dicen los dos.
//   - GDS-15: 5 o más es el corte del USPSTF. El tema de valoración geriátrica usa 6 porque cita ONCODAGE. Se aclara en la ficha.
//   - Edad: 60 años o más [5]; el USPSTF usa 65.
// El número de la Línea de la Vida se confirmó en páginas de gob.mx (Conasama) el 23/12/2026. No lleva cita numerada porque no es una referencia clínica.

export const meta = {
  id: 'depresion-adulto-mayor',
  titulo: 'Depresión en el adulto mayor',
  accent: '#5a4e7c'
};

export const definicionText = `<p style="margin:0 0 14px;">Es la <strong>depresión mayor en una persona de 60 años o más</strong>. Puede ser la primera vez en la vida o el regreso de una depresión antigua. <strong>No es parte normal de envejecer</strong>, y se trata.</p>
<p style="margin:0 0 14px;">El diagnóstico pide <strong>cinco o más síntomas, casi todos los días, durante 2 semanas</strong>. Uno de ellos debe ser ánimo deprimido o pérdida de interés. En el mayor, la tristeza puede faltar: predominan la <strong>irritabilidad, la ansiedad, el cansancio, el dolor y las quejas de memoria</strong>. Por eso pasa inadvertida.</p>
<p style="margin:0;">Tres preguntas guían la consulta: <strong>¿hay riesgo de suicidio?</strong>, <strong>¿hay otra causa?</strong> (una enfermedad, un fármaco, una demencia) y <strong>¿qué tan grave es?</strong> Con eso se elige el tratamiento. La meta no es «mejorar algo», sino la <strong>remisión</strong>.</p>`;
export const definicionCite = [1, 3, 5];

export const bibliografia = [
  'Srifuengfung M, Pennington BRT, Lenze EJ. Optimizing treatment for older adults with depression. Ther Adv Psychopharmacol. 2023;13:20451253231212327. doi:10.1177/20451253231212327',
  'Lam RW, Kennedy SH, Adams C, Bahji A, Beaulieu S, Bhat V, et al. Canadian Network for Mood and Anxiety Treatments (CANMAT) 2023 update on clinical guidelines for management of major depressive disorder in adults. Can J Psychiatry. 2024;69(9):641-687. doi:10.1177/07067437241245384',
  'Avasthi A, Grover S. Clinical practice guidelines for management of depression in elderly. Indian J Psychiatry. 2018;60(Suppl 3):S341-S362. doi:10.4103/0019-5545.224474',
  'US Preventive Services Task Force. Screening for depression and suicide risk in adults: US Preventive Services Task Force recommendation statement. JAMA. 2023;329(23):2057-2067. doi:10.1001/jama.2023.9297',
  'Taylor WD. Depression in the elderly. N Engl J Med. 2014;371(13):1228-1236. doi:10.1056/NEJMcp1402180',
  'van Poelgeest EP, Pronk AC, Rhebergen D, van der Velde N. Depression, antidepressants and fall risk: therapeutic dilemmas, a clinical review. Eur Geriatr Med. 2021;12(3):585-596. doi:10.1007/s41999-021-00475-7',
  'Atchison K, Nazir A, Wu P, Seitz D, Watt JA, Goodarzi Z. Depression detection in dementia: a diagnostic accuracy systematic review and meta analysis update. Health Sci Rep. 2024;7(11):e70058. doi:10.1002/hsr2.70058',
  'Conn DK, Billard T, Dupuis-Blanchard S, Freedman AK, Hoang PM, Levasseur M, et al. Canadian clinical guidelines on social isolation and loneliness in older adults. Can Geriatr J. 2024;27(4):531-538. doi:10.5770/cgj.27.772',
  'By the 2023 American Geriatrics Society Beers Criteria® Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria® for potentially inappropriate medication use in older adults. J Am Geriatr Soc. 2023;71(7):2052-2081. doi:10.1111/jgs.18372',
  'Kroenke K, Spitzer RL, Williams JB. The PHQ-9: validity of a brief depression severity measure. J Gen Intern Med. 2001;16(9):606-613. doi:10.1046/j.1525-1497.2001.016009606.x',
  'Erazo M, Fors M, Mullo S, González P, Viada C. Internal consistency of Yesavage Geriatric Depression Scale (GDS 15-item version) in Ecuadorian older adults. Inquiry. 2020;57:46958020971184. doi:10.1177/0046958020971184',
  'Acosta Quiroz CO, García-Flores R, Echeverría-Castro SB. The Geriatric Depression Scale (GDS-15): validation in Mexico and disorder in the state of knowledge. Int J Aging Hum Dev. 2021;93(3):854-863. doi:10.1177/0091415020957387'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que suele contar',
      tituloB: 'Lo que hay que preguntar',
      compensada: 'Cansancio, mal dormir, dolor sin causa clara, pérdida de peso, olvidos, irritabilidad o preocupación constante. Dejó de salir o de ver a sus amigos. Puede decir «no estoy triste» y, aun así, haber perdido el interés por todo.',
      descompensada: 'Directamente: ¿ha pensado que no vale la pena vivir? ¿Ha pensado en quitarse la vida? ¿Cómo? ¿Tiene con qué? También: episodios previos, manía o hipomanía, alcohol, duelos, con quién vive y todos los fármacos que toma. Hablar además con la familia.'
    },
    laboratorio: [
      { prueba: 'Biometría hemática', utilidad: 'La anemia causa cansancio y desánimo, y es tratable.' },
      { prueba: 'TSH', utilidad: 'El hipotiroidismo imita a la depresión.' },
      { prueba: 'Sodio', utilidad: 'Antes de iniciar un antidepresivo y en las primeras semanas. También si aparecen confusión, caídas o somnolencia.' },
      { prueba: 'Glucosa, función renal y hepática', utilidad: 'Buscan enfermedad de fondo y ayudan a elegir la dosis.' },
      { prueba: 'Vitamina B12 y folato', utilidad: 'La falta de B12 es más frecuente con la edad y puede contribuir.' }
    ],
    no_invasivos: [
      { metodo: 'PHQ-2', interpretacion: 'Dos preguntas: ánimo e interés en las últimas 2 semanas, de 0 a 3 cada una. Si es positivo, seguir con el PHQ-9.', cutoff: '2 o más' },
      { metodo: 'PHQ-9 (calculadora disponible)', interpretacion: 'Tamiza, mide la gravedad y sirve para el seguimiento. La pregunta 9 explora ideas de muerte.', cutoff: '10 o más' },
      { metodo: 'GDS-15 (calculadora disponible)', interpretacion: 'Preguntas de sí o no, sin síntomas físicos. Hecha para el adulto mayor. Pierde exactitud en la demencia.', cutoff: '5 o más' },
      { metodo: 'Escala de Cornell', interpretacion: 'Para la persona con demencia. Combina lo que dice el paciente con lo que ve su cuidador.', cutoff: '6 u 8 o más, según el estudio' }
    ],
    imagen: [
      { modalidad: 'Resonancia o tomografía de cráneo', hallazgos: 'No es de rutina. Considerarla en un primer episodio de inicio tardío, con signos neurológicos, deterioro cognitivo nuevo, un cambio brusco de conducta o falta de respuesta al tratamiento.' },
      { modalidad: 'Electrocardiograma', hallazgos: 'Con cardiopatía o si se usará un fármaco que prolonga el QT: citalopram, escitalopram o un tricíclico.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La gravedad y el riesgo deciden el tratamiento. <strong>Leve</strong>: psicoterapia primero. <strong>Moderada</strong>: psicoterapia o antidepresivo. <strong>Grave</strong>: los dos juntos. <strong>Con psicosis</strong>: antidepresivo más antipsicótico, o terapia electroconvulsiva. <strong>Con peligro para la vida</strong>: terapia electroconvulsiva como primera opción.',
    escalas: [
      { nombre: 'Criterios de depresión mayor (DSM-5)', componentes: 'Nueve síntomas durante 2 semanas', formula: 'Al menos uno: ánimo deprimido o pérdida de interés. Los demás: cambio de peso o apetito, de sueño, agitación o lentitud, cansancio, culpa o inutilidad, falta de concentración, ideas de muerte.', interpretacion: '5 o más, casi todos los días. El duelo no excluye el diagnóstico.' },
      { nombre: 'PHQ-9 (calculadora disponible)', componentes: '9 preguntas de 0 a 3 puntos', formula: 'Suma de 0 a 27.', interpretacion: '5 a 9: leve. 10 a 14: moderada. 15 a 19: moderadamente grave. 20 o más: grave. Remisión: 4 o menos.' },
      { nombre: 'GDS-15 (calculadora disponible)', componentes: '15 preguntas de sí o no', formula: '1 punto por cada «no» en las preguntas 1, 5, 7, 11 y 13, y por cada «sí» en las otras diez.', interpretacion: '5 o más: positiva. Sensibilidad de 94 % y especificidad de 81 %.' },
      { nombre: 'Elegir el antidepresivo (calculadora disponible)', componentes: 'Caídas · sodio · sangrado · QT · convulsiones · dolor · peso', formula: 'De entrada, sertralina o escitalopram. Los riesgos y los síntomas acompañantes cambian la elección.', interpretacion: 'Todos sirven de forma parecida. Se elige por los efectos adversos.' },
      { nombre: 'Siguiente paso del tratamiento (calculadora disponible)', componentes: 'Semanas con la dosis · mejoría · tolerancia · intentos', formula: 'Mejoría temprana: 20 % o más. Respuesta: 50 % o más. Remisión: PHQ-9 de 4 o menos.', interpretacion: 'Sin mejoría a las 4 semanas: subir la dosis. Dos fármacos adecuados sin remisión: depresión resistente.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Depresión mayor en el adulto mayor', color: '#5a4e7c',
      definicion: 'Cinco o más síntomas de depresión durante 2 semanas, en una persona de 60 años o más, con malestar o pérdida de función.',
      fisiopatologia: 'Se suman la predisposición, el daño vascular del cerebro, las enfermedades crónicas y las pérdidas. La relación va en los dos sentidos: la depresión empeora la enfermedad, y la enfermedad favorece la depresión.',
      epidemiologia: 'Hasta 5 % de los mayores que viven en la comunidad y de 5 a 10 % en atención primaria. Entre 8 y 16 % tiene síntomas importantes sin cumplir los criterios.',
      factores_riesgo: ['Enfermedad crónica y dolor', 'Pérdida de un ser querido', 'Soledad o poco apoyo', 'Deterioro cognitivo', 'Dependencia', 'Depresión previa', 'Hospitalización en terapia intensiva'],
      clinica: 'Pérdida de interés, irritabilidad, ansiedad, cansancio, insomnio, pérdida de peso y quejas de memoria. La tristeza puede no aparecer.',
      criterios_dx: '5 o más de los 9 síntomas, casi a diario por 2 semanas; al menos uno es ánimo deprimido o pérdida de interés. Antes de tratar, descartar trastorno bipolar: preguntar por épocas de euforia, poco sueño y gastos o conductas de riesgo.',
      laboratorio: 'Biometría, TSH, glucosa, electrolitos, función renal y hepática. B12 y folato son útiles a esta edad.',
      imagen: 'Solo con inicio tardío, signos neurológicos o deterioro cognitivo nuevo.',
      dx_diferencial: 'Duelo, demencia, delirium hipoactivo, hipotiroidismo, enfermedad de Parkinson, cáncer, apnea del sueño, alcohol, fármacos y trastorno bipolar.',
      tx_medico: 'Explicar que es una enfermedad y que mejora. Activar a la persona: caminar, salir, retomar lo que disfrutaba. Psicoterapia. Involucrar a la familia.',
      tx_farmacologico: 'Primera línea: sertralina o escitalopram, por tener pocas interacciones. Empezar bajo, pero <strong>llegar a la dosis plena</strong>: de 26 a 41 % de los mayores recibe una dosis insuficiente. Tarda de 4 a 6 semanas en notarse.',
      criterios_uci: 'Ideas de suicidio con plan, psicosis, o dejar de comer y beber: valoración psiquiátrica el mismo día.',
      criterios_tips: 'En mayores de 65 años los ISRS pueden ser algo menos eficaces, y los IRSN, como la duloxetina, algo más. Se empieza por un ISRS porque se tolera mejor.',
      criterios_trasplante: 'Revisar a las 4 a 6 semanas. Cada 1 a 2 semanas si es grave o hay ideas de suicidio. Repetir el PHQ-9 en cada visita.',
      pronostico: 'Cerca de la mitad no llega a la remisión con el primer fármaco. Es más crónica que en el joven, pero responde si se ajusta el tratamiento.',
      algoritmo: ['Síntomas por 2 semanas', '¿Riesgo de suicidio?', '¿Bipolar, demencia, fármaco o enfermedad?', 'Medir con PHQ-9', 'Leve: psicoterapia', 'Moderada: psicoterapia o ISRS', 'Grave: los dos', 'Revisar a las 4 a 6 semanas']
    },
    {
      nombre: 'Depresión sin tristeza', color: '#6b5a2e',
      definicion: 'Forma de presentación frecuente en el mayor: la persona niega estar triste, pero perdió el interés y tiene síntomas físicos o de memoria.',
      fisiopatologia: 'Muchos no reconocen el ánimo bajo, lo atribuyen a la edad o les da pena decirlo. El médico también lo atribuye a la edad.',
      epidemiologia: 'Se describe sobre todo en atención primaria. En atención primaria, hasta 60 % de las depresiones no se reconoce o se confunde con otra cosa.',
      factores_riesgo: ['Varias enfermedades crónicas', 'Vergüenza de hablar de salud mental', 'Dolor persistente', 'Síntomas atribuidos a «la edad»'],
      clinica: 'Apatía, cansancio, insomnio, dolores que no se explican, preocupación por la salud, irritabilidad o dejar de cuidarse. Ansiedad, hipocondría u obsesiones que aparecen por primera vez en la vejez.',
      criterios_dx: 'Los mismos criterios: la pérdida de interés basta como síntoma principal. En el enfermo crónico conviene contar todos los síntomas, aunque también los explique otra enfermedad, y buscar los que no son físicos: culpa, desesperanza, falta de placer.',
      laboratorio: 'El mismo estudio básico. No repetir estudios sin fin por cada síntoma si el cuadro completo apunta a depresión.',
      dx_diferencial: 'Apatía por demencia o Parkinson: no sufre por ello ni siente culpa. Cáncer oculto si hay pérdida de peso. Hipotiroidismo.',
      tx_medico: 'Validar los síntomas: son reales. Relacionarlos con el ánimo sin decir «es de los nervios».',
      tx_farmacologico: 'Igual que en la depresión mayor. Si predomina el dolor, la duloxetina trata ambos. Si predominan el insomnio y la pérdida de peso, la mirtazapina puede ayudar.',
      criterios_uci: 'Pérdida de peso con rechazo del alimento.',
      criterios_tips: 'Dos preguntas útiles: «¿Qué disfrutaba antes y ya no hace?» y «¿Qué espera con ganas esta semana?».',
      criterios_trasplante: 'Citar pronto y con fecha. Que los síntomas físicos mejoren también cuenta como respuesta.',
      pronostico: 'Si no se trata puede durar años y aumenta la dependencia.',
      algoritmo: ['Síntomas físicos sin explicación', 'Preguntar por el interés, no solo por la tristeza', 'PHQ-9 o GDS-15', 'Hablar con la familia', 'Estudio básico', 'Tratar como depresión mayor']
    },
    {
      nombre: 'Tamizaje y escalas', color: '#3d5a73',
      definicion: 'Buscar depresión con un cuestionario en quien no la ha mencionado. Un resultado positivo no es un diagnóstico: obliga a una entrevista.',
      fisiopatologia: 'Las escalas miden síntomas, no causas. Una enfermedad física puede elevar el PHQ-9, que pregunta por sueño, apetito y energía. La GDS-15 no los pregunta.',
      epidemiologia: 'El USPSTF recomienda tamizar a todos los adultos, incluidos los mayores (grado B). CANMAT lo limita a quien tiene factores de riesgo. Los dos piden que haya cómo atender a quien salga positivo.',
      factores_riesgo: ['Enfermedad crónica', 'Dolor', 'Duelo reciente', 'Depresión previa', 'Aislamiento', 'Insomnio', 'Alcohol'],
      clinica: 'Aplicarla en un lugar tranquilo. Leerla en voz alta si no ve bien o no sabe leer. Asegurarse de que oye.',
      criterios_dx: 'Positivos: PHQ-2 de 2 o más; PHQ-9 de 10 o más; GDS-15 de 5 o más. El PHQ-2 seguido del PHQ-9 mantiene la sensibilidad y mejora la especificidad.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Falso positivo por enfermedad física, duelo o ansiedad. Falso negativo por demencia o por ocultarlo.',
      tx_medico: 'Un tamizaje positivo se completa el mismo día: gravedad, riesgo de suicidio y función.',
      tx_farmacologico: 'No iniciar un antidepresivo solo por el puntaje de una escala.',
      criterios_uci: 'Cualquier respuesta distinta de «nunca» en la pregunta 9 del PHQ-9: preguntar por suicidio antes de que se vaya.',
      criterios_tips: 'En la valoración geriátrica integral verás la GDS-15 con un corte de 6: viene de un estudio en personas con cáncer. Para el tamizaje general se usa 5. No hay pruebas suficientes para tamizar solo el riesgo de suicidio.',
      criterios_trasplante: 'No se sabe cada cuánto repetirlo. Es razonable hacerlo una vez en todos y otra tras un duelo, un ingreso o un cambio importante.',
      pronostico: 'El tamizaje ayuda si va unido a un programa de atención. En los mayores, el beneficio medido es menor que en el adulto joven.',
      algoritmo: ['PHQ-2', '2 o más: PHQ-9', 'O GDS-15 de entrada', '¿Demencia? Escala de Cornell', 'Positivo: entrevista', 'Preguntar por suicidio', 'Tratar o dar seguimiento']
    },
    {
      nombre: 'Enfermedades y fármacos que la imitan', color: '#8a4a2e',
      definicion: 'Depresión causada o empeorada por otra enfermedad, una carencia o un medicamento.',
      fisiopatologia: 'Algunas enfermedades alteran el ánimo de forma directa, como el hipotiroidismo o un infarto cerebral. Otras lo hacen por el dolor, el insomnio o la dependencia.',
      epidemiologia: 'En el mayor con depresión, tener otra enfermedad es la regla y no la excepción.',
      factores_riesgo: ['Hipotiroidismo', 'Anemia o falta de B12', 'Evento cerebrovascular', 'Enfermedad de Parkinson', 'Cardiopatía', 'Cáncer', 'Dolor crónico', 'Alcohol'],
      clinica: 'Sospecharlo si es la primera depresión de su vida, si empezó tras un fármaco nuevo, o si hay signos que la depresión no explica.',
      criterios_dx: 'Relación en el tiempo entre la enfermedad o el fármaco y el ánimo. Las pruebas son firmes para corticoides e interferón. Con otros fármacos, la relación es menos segura de lo que se repite.',
      laboratorio: 'Biometría, TSH, glucosa, electrolitos, función renal y hepática, B12 y folato. Más estudios solo si la historia los pide.',
      imagen: 'Neuroimagen si hay signos focales, deterioro cognitivo nuevo o cambio brusco de conducta.',
      dx_diferencial: 'Delirium hipoactivo: empieza en horas o días, con falta de atención que va y viene. No es depresión, y es urgente.',
      tx_medico: 'Tratar la causa y la depresión a la vez. No esperar a «arreglar» la enfermedad para atender el ánimo.',
      tx_farmacologico: 'Retirar o cambiar el fármaco sospechoso si se puede. Retirar también benzodiacepinas y anticolinérgicos, que empeoran la memoria y las caídas.',
      criterios_uci: 'Confusión de inicio agudo o signos neurológicos nuevos.',
      criterios_tips: 'Pedir la caja de cada medicamento, también los de venta libre y los herbolarios. La hierba de San Juan con un ISRS puede causar síndrome serotoninérgico.',
      criterios_trasplante: 'Volver a medir el ánimo tras corregir la causa. Si sigue igual, tratar la depresión.',
      pronostico: 'Corregir una carencia o cambiar un fármaco a veces basta. La mayoría necesita además tratamiento propio.',
      algoritmo: ['Primer episodio tardío', 'Lista completa de fármacos', 'Exploración y estudio básico', '¿Signos neurológicos? Imagen', 'Tratar la causa', 'Tratar la depresión']
    },
    {
      nombre: 'Depresión o demencia', color: '#2e5c7a',
      figura: 'depresion-demencia',
      definicion: 'Las dos causan apatía, aislamiento y fallas de memoria. Pueden confundirse y también coexistir.',
      fisiopatologia: 'La depresión altera la atención y la función ejecutiva. También puede ser un factor de riesgo o el primer signo de una demencia.',
      epidemiologia: 'Cerca de 30 % de las personas con demencia tiene depresión mayor en los estudios.',
      factores_riesgo: ['Primera depresión después de los 60 años', 'Quejas de memoria', 'Enfermedad vascular', 'Función ejecutiva alterada'],
      clinica: 'A favor de depresión: inicio más rápido, ánimo peor por la mañana, orientación conservada, muchos «no sé», fallas que varían y angustia por ellas. En la demencia el inicio es lento y la persona suele restarles importancia.',
      criterios_dx: 'En la demencia, usar la escala de Cornell: sensibilidad de 83 % y especificidad de 81 % en su mejor corte. La GDS-15 baja a 65 % y 72 %. En el Alzheimer bastan 3 o más síntomas en 2 semanas, con ánimo deprimido o menos placer entre ellos.',
      laboratorio: 'El de todo deterioro cognitivo: biometría, TSH, B12, electrolitos y función renal y hepática.',
      dx_diferencial: 'Delirium, apatía sin depresión, efecto de anticolinérgicos o benzodiacepinas.',
      tx_medico: 'En la persona con demencia, primero actividades agradables, rutina, compañía y tratar el dolor. Apoyar al cuidador.',
      tx_farmacologico: 'En la demencia, los antidepresivos no han demostrado ser mejores que las medidas sin fármacos. Si se prueba uno por síntomas graves: ISRS, con una meta y una fecha para suspenderlo. Evitar paroxetina y tricíclicos.',
      criterios_uci: 'Rechazo del alimento, agitación con peligro o ideas de suicidio.',
      criterios_tips: 'No hacer pruebas neuropsicológicas largas en plena depresión: salen mal. Esperar a que mejore.',
      criterios_trasplante: 'Repetir la prueba de memoria cuando el ánimo mejore. Si las fallas siguen, estudiar demencia.',
      pronostico: 'La depresión se asocia con más riesgo de demencia a largo plazo, aunque remita.',
      algoritmo: ['Fallas de memoria y ánimo bajo', '¿Inicio en horas o días? Delirium', 'Historia con un familiar', 'Cornell si hay demencia', 'Tratar la depresión', 'Reevaluar la memoria al mejorar']
    },
    {
      nombre: 'Depresión vascular', color: '#7a3b2e',
      definicion: 'Depresión de inicio tardío en una persona con daño de vasos pequeños del cerebro. Es un concepto útil, pero no un diagnóstico del DSM-5.',
      fisiopatologia: 'Las lesiones de la sustancia blanca interrumpen los circuitos entre el lóbulo frontal y los núcleos profundos.',
      epidemiologia: 'Según los estudios con resonancia, podría explicar hasta la mitad de las depresiones del mayor.',
      factores_riesgo: ['Hipertensión', 'Otros factores de riesgo vascular', 'Cardiopatía', 'Primer episodio a los 65 años o más', 'Sin antecedentes familiares de depresión'],
      clinica: 'Lentitud, falta de iniciativa, dificultad para planear, poca conciencia del problema.',
      criterios_dx: 'Se sospecha por el conjunto: inicio tardío, factores vasculares, función ejecutiva alterada y lesiones de sustancia blanca en la resonancia. No hay un criterio único.',
      laboratorio: 'El estudio básico de toda depresión. Añadir glucosa y perfil de lípidos por el riesgo vascular.',
      imagen: 'Resonancia: hiperintensidades de la sustancia blanca. También son comunes en mayores sin depresión.',
      dx_diferencial: 'Deterioro cognitivo vascular, hidrocefalia, enfermedad de Parkinson, apatía tras un evento cerebrovascular.',
      tx_medico: 'Controlar los factores vasculares. La terapia de solución de problemas sirve en especial cuando falla la función ejecutiva: en un ensayo hubo más remisión que con terapia de apoyo (46 % y 28 % a las 12 semanas).',
      tx_farmacologico: 'El mismo esquema que en la depresión mayor. Responde peor a los antidepresivos: vigilar de cerca y ajustar pronto.',
      criterios_uci: 'Déficit neurológico de inicio súbito: código cerebro.',
      criterios_tips: 'Si hubo un evento cerebrovascular, preguntar por el ánimo en cada visita.',
      criterios_trasplante: 'Vigilar la memoria y la función cada 6 a 12 meses.',
      pronostico: 'Más resistencia al tratamiento y mayor riesgo de deterioro cognitivo.',
      algoritmo: ['Primer episodio tardío', 'Factores vasculares', 'Función ejecutiva', 'Resonancia si cambia la conducta', 'Terapia de solución de problemas', 'Antidepresivo y control vascular']
    },
    {
      nombre: 'Duelo, soledad y depresión menor', color: '#4f6b3a',
      definicion: 'Situaciones cercanas a la depresión mayor. El duelo es una reacción a la pérdida. La soledad es sentirse solo; el aislamiento, tener pocos contactos. La depresión menor tiene menos síntomas de los necesarios.',
      fisiopatologia: 'La pérdida de la pareja, la jubilación, la viudez, la sordera o dejar de conducir reducen el contacto con otros.',
      epidemiologia: 'La depresión menor es más frecuente que la mayor en la vejez y puede ser su antesala.',
      factores_riesgo: ['Vivir solo', 'Viudez', 'Pocos ingresos', 'Pérdida de vista u oído', 'Movilidad limitada', 'Ser cuidador', 'Edad muy avanzada'],
      clinica: 'En el duelo la tristeza viene en oleadas, ligada a los recuerdos, y se conserva la autoestima. En la depresión es continua, con culpa, inutilidad y falta de placer en todo.',
      criterios_dx: 'Si en un duelo se cumplen los criterios de depresión mayor, <strong>se diagnostica y se trata</strong>: el DSM-5 ya no lo excluye. Para la soledad, basta preguntar cada cuánto se siente solo.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Depresión mayor, trastorno de adaptación, ansiedad, demencia inicial.',
      tx_medico: 'Acompañar y citar de nuevo. Receta social: conectar con un grupo, un centro de día, una actividad o un voluntariado que le interese. Ejercicio en grupo. Corregir vista y oído. Psicoterapia si persiste.',
      tx_farmacologico: 'No dar fármacos para la soledad ni para un duelo sin depresión. En la depresión menor, la psicoterapia va primero. Evitar benzodiacepinas para «ayudar a pasar» el duelo.',
      criterios_uci: 'Deseo de morir para reunirse con quien falleció: explorar el riesgo de suicidio de inmediato.',
      criterios_tips: 'Anotar la soledad en el expediente, como un factor de riesgo más.',
      criterios_trasplante: 'Revisar en semanas, no en meses. Repetir la escala.',
      pronostico: 'La mayoría de los duelos se resuelve sin tratamiento.',
      algoritmo: ['Pérdida o aislamiento', '¿Cumple depresión mayor? Tratarla', '¿Ideas de suicidio?', 'No: acompañar', 'Receta social y ejercicio', 'Revisar en semanas']
    },
    {
      nombre: 'Riesgo de suicidio', color: '#8c2e3a',
      figura: 'suicidio-pasos',
      definicion: 'Pensamientos, planes o actos para quitarse la vida. Preguntarlo es parte obligada de toda valoración de depresión.',
      fisiopatologia: 'En el mayor hay menos avisos y más letalidad: vive solo, tiene menos reserva física y suele tener medios a la mano, como sus propios medicamentos.',
      epidemiologia: 'La depresión es el factor de riesgo más frecuente en el mayor. Los hombres mayores tienen las tasas más altas.',
      factores_riesgo: ['Intento previo', 'Plan o intención', 'Desesperanza', 'Ansiedad intensa', 'Psicosis', 'Alcohol', 'Dolor crónico', 'Vivir solo', 'Duelo, sobre todo en el hombre'],
      clinica: 'Puede ser indirecto: «ya estoy de más», «soy una carga». Regalar cosas, arreglar papeles, guardar pastillas o dejar de tomar el tratamiento.',
      criterios_dx: 'Preguntar en orden: deseo de morir, idea de suicidio, método, plan, intención, acceso a los medios e intentos previos. <strong>Riesgo alto</strong>: idea con intención o plan, o síntomas psicóticos. Las escalas solas no predicen bien.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Deseo de no prolongar la vida en una enfermedad terminal: hay que explorarlo, y descartar depresión y dolor sin tratar.',
      tx_medico: 'Riesgo alto: no dejarlo solo, valoración psiquiátrica urgente y, por lo común, hospitalizar. En los demás, un <strong>plan de seguridad</strong> por escrito: señales de alerta, qué hacer, a quién llamar y retirar medios (medicamentos de sobra, armas, plaguicidas).',
      tx_farmacologico: 'Tratar la depresión. A los 65 años o más, los antidepresivos <strong>reducen</strong> el riesgo de conducta suicida. Preferir un ISRS y evitar los tricíclicos: son letales en sobredosis. Recetar cantidades pequeñas y que las guarde un familiar.',
      tx_intervencionista: 'Terapia electroconvulsiva como primera opción si el riesgo es grave.',
      criterios_uci: 'Idea con plan o intención, intento reciente o psicosis: urgencias hoy.',
      criterios_tips: 'Preguntar no induce el suicidio. En México, la <strong>Línea de la Vida</strong> atiende gratis las 24 horas: 800 911 2000. Peligro inmediato: 911.',
      criterios_trasplante: 'Lo prudente es verlo o llamarlo en la primera semana. Vigilancia estrecha las primeras 4 semanas tras iniciar un antidepresivo y también después de suspenderlo.',
      pronostico: 'La crisis suele pasar si hay compañía y se quitan los medios. Un intento previo aumenta el riesgo a futuro.',
      algoritmo: ['Preguntar de forma directa', '¿Plan, intención o psicosis? Urgencias', 'No dejarlo solo', 'Retirar los medios', 'Plan de seguridad por escrito', 'Avisar a la familia', 'Verlo en la primera semana']
    },
    {
      nombre: 'Depresión psicótica y grave', color: '#7a3b4f',
      definicion: 'Depresión con delirios o alucinaciones, o tan intensa que la persona deja de comer, beber, moverse o cuidarse.',
      fisiopatologia: 'La inmovilidad y la falta de alimento causan deshidratación, trombosis, úlceras por presión y desnutrición en pocos días.',
      epidemiologia: 'La terapia electroconvulsiva logra remisión en 70 a 90 % en los estudios y de 30 a 50 % en la práctica diaria.',
      factores_riesgo: ['Depresión grave previa', 'Trastorno bipolar no reconocido', 'Aislamiento', 'Falta de tratamiento'],
      clinica: 'Delirios de ruina, de culpa, de enfermedad o de estar muerto por dentro. Lentitud extrema, mutismo o agitación.',
      criterios_dx: 'Criterios de depresión mayor más delirios o alucinaciones. Preguntar por ello: el paciente no suele contarlo. Descartar delirium, demencia con cuerpos de Lewy y trastorno bipolar.',
      laboratorio: 'Electrolitos, función renal, glucosa y biometría: buscar deshidratación y desnutrición. Si lleva días sin comer, vigilar potasio, fósforo y magnesio al realimentar.',
      imagen: 'Neuroimagen en un primer episodio psicótico a esta edad.',
      dx_diferencial: 'Delirium, demencia con psicosis, efecto de corticoides o de fármacos para el Parkinson, catatonia.',
      tx_medico: 'Hospitalizar. Hidratar, nutrir, prevenir trombosis y úlceras por presión. La psicoterapia estructurada se deja para cuando ceda la psicosis.',
      tx_farmacologico: 'Antidepresivo <strong>más</strong> un antipsicótico atípico. El antidepresivo solo no basta. Evitar los más anticolinérgicos: olanzapina y clozapina.',
      tx_intervencionista: 'Terapia electroconvulsiva: el tratamiento más eficaz. Primera opción con riesgo de suicidio grave, rechazo del alimento, catatonia o deterioro físico. La edad no es una contraindicación, tampoco después de los 80 años.',
      criterios_uci: 'Rechazo de líquidos, catatonia, intento de suicidio o deterioro físico.',
      criterios_tips: 'Terapia electroconvulsiva, con precaución y valorando caso por caso: infarto de miocardio reciente, tumor cerebral, aneurisma cerebral o insuficiencia cardiaca sin controlar.',
      criterios_trasplante: 'Tras la terapia electroconvulsiva recae de 40 a 50 % en 6 meses: continuar con un antidepresivo.',
      pronostico: 'Buena respuesta con el tratamiento correcto. La confusión y las fallas de memoria tras la terapia electroconvulsiva suelen ceder.',
      algoritmo: ['Delirios o no come', 'Hospitalizar', 'Descartar delirium y bipolar', 'Hidratar y nutrir con cuidado', '¿Peligro para la vida? Electroconvulsiva', 'Si no: antidepresivo más antipsicótico', 'Mantener el tratamiento']
    },
    {
      nombre: 'Psicoterapia, ejercicio y apoyo', color: '#3f6b52',
      definicion: 'Tratamientos con eficacia demostrada. En la depresión leve van primero. En la moderada valen tanto como un antidepresivo.',
      fisiopatologia: 'Rompen el círculo de inactividad, aislamiento y pensamientos negativos.',
      epidemiologia: 'Se usan poco, en parte por la creencia errónea de que a esa edad ya no sirven. Los mayores abandonan menos que los jóvenes.',
      factores_riesgo: ['De que cueste más: deterioro cognitivo', 'Mala audición', 'Transporte difícil', 'Falta de terapeutas'],
      clinica: 'Elegirla sobre todo si hay pérdidas, conflictos familiares, poco apoyo, o si no quiere o no tolera los fármacos.',
      criterios_dx: 'Leve y con riesgo bajo: psicoterapia sola. Moderada: psicoterapia o antidepresivo, según lo que prefiera y lo que haya. Grave: los dos. Con psicosis: esperar a que ceda.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Si no mejora en 4 a 8 semanas, revisar el diagnóstico y considerar un antidepresivo.',
      tx_medico: 'Primera línea: terapia cognitivo-conductual, terapia interpersonal y activación conductual. De 12 a 16 sesiones, al menos una por semana. Con función ejecutiva alterada, terapia de solución de problemas. Ejercicio supervisado de intensidad baja a moderada, de 30 a 40 minutos, 3 a 4 veces por semana.',
      tx_farmacologico: 'La combinación con un antidepresivo es más eficaz que cada uno por separado y reduce las recaídas.',
      criterios_uci: 'La psicoterapia sola no es suficiente si hay plan de suicidio, psicosis o rechazo del alimento.',
      criterios_tips: 'Si no hay psicoterapeuta: una actividad agradable al día, por escrito, con hora y con alguien. Es la base de la activación conductual.',
      criterios_trasplante: 'Sesiones de refuerzo tras la mejoría: ayudan a prevenir recaídas.',
      pronostico: 'El efecto puede durar más que el de los fármacos una vez terminado el tratamiento.',
      algoritmo: ['Leve o moderada', '¿Qué prefiere y qué hay?', 'Terapia semanal, 12 a 16 sesiones', 'Ejercicio y actividades', 'Medir a las 4 a 8 semanas', 'Sin mejoría: añadir antidepresivo']
    },
    {
      nombre: 'Elegir el antidepresivo', color: '#2e6b6b',
      figura: 'elegir-antidepresivo',
      definicion: 'La eficacia es parecida entre todos. Se elige por los efectos adversos, las interacciones, los otros síntomas y el costo.',
      fisiopatologia: 'El mayor elimina más despacio muchos fármacos y es más sensible a los anticolinérgicos, a la sedación y a la caída de la presión.',
      epidemiologia: 'En los estudios grandes, responde de 35 a 60 % con un ISRS, frente a 26 a 40 % con placebo.',
      factores_riesgo: ['Que cambian la elección: caídas', 'Sodio bajo o diurético', 'Sangrado o AINE', 'QT largo', 'Convulsiones', 'Hipertensión sin control', 'Insuficiencia renal'],
      clinica: 'Preguntar qué tomó antes y si le sirvió, qué le sirvió a su familia y qué efecto adverso teme más.',
      criterios_dx: 'Antes de recetar: descartar bipolaridad, revisar interacciones, sodio, función renal y, si hay cardiopatía o fármacos que prolongan el QT, electrocardiograma.',
      laboratorio: 'Sodio antes de iniciar y en las primeras semanas. Duloxetina: evitar con depuración menor de 30 mL/min.',
      dx_diferencial: 'Insomnio o dolor sin depresión: tienen su propio tratamiento.',
      tx_medico: 'Explicar que tarda de 4 a 6 semanas, que no causa adicción y que no debe suspenderlo de golpe.',
      tx_farmacologico: '<strong>Sertralina</strong>: 25 mg al día, subir a 50 y, si hace falta, a 100 o más (máximo 200). <strong>Escitalopram</strong>: 5 a 10 mg; Canadá sugiere no pasar de 10 mg en el mayor y la FDA admite 20. <strong>Mirtazapina</strong>: 15 mg por la noche, hasta 45, si hay insomnio y pérdida de peso. <strong>Duloxetina</strong>: 20 a 30 mg, hasta 60, si hay dolor. <strong>Venlafaxina</strong>: 37,5 mg, hasta 225; vigilar la presión. <strong>Bupropión</strong>: 150 mg, hasta 300 a 450; no con riesgo de convulsiones. Evitar <strong>paroxetina</strong> y <strong>amitriptilina</strong>.',
      criterios_uci: 'Agitación, fiebre, temblor, clonus y diarrea tras combinar fármacos: síndrome serotoninérgico, urgencia.',
      criterios_tips: 'Fluoxetina, paroxetina y fluvoxamina tienen muchas interacciones. Ejemplo: paroxetina con metoprolol puede causar bradicardia y síncope.',
      criterios_trasplante: 'Verlo a las 4 a 6 semanas, o cada 1 a 2 si es grave. Subir la dosis si tolera y no ha remitido.',
      pronostico: 'La remisión con el primer fármaco es de alrededor de la mitad o menos. Quedarse en la dosis de inicio es un error frecuente.',
      algoritmo: ['Descartar bipolaridad', 'Revisar interacciones, sodio y QT', 'Sertralina o escitalopram', 'Empezar bajo', 'Subir hasta la dosis plena', 'PHQ-9 a las 4 a 6 semanas', '¿Remisión? Mantener al menos 1 año']
    },
    {
      nombre: 'Hiponatremia, sangrado y caídas', color: '#a8562a',
      definicion: 'Los tres daños del antidepresivo que más importan en el mayor. Se previenen si se buscan.',
      fisiopatologia: 'La serotonina favorece la secreción inadecuada de hormona antidiurética, reduce la función de las plaquetas y altera el equilibrio. La hipotensión al ponerse de pie se suma, sobre todo con tricíclicos.',
      epidemiologia: 'La hiponatremia por ISRS ocurre en 10 a 15 % de los mayores en algunas series. El riesgo de caída sube cerca de 57 %. La depresión sin tratar también aumenta las caídas (63 %).',
      factores_riesgo: ['Diurético, sobre todo tiazida', 'Mujer de peso bajo', 'Sodio en el límite bajo', 'AINE, aspirina o anticoagulante', 'Úlcera previa', 'Otros sedantes', 'Caídas previas'],
      clinica: 'Hiponatremia: confusión, somnolencia, náusea o una caída, en las primeras semanas. Sangrado: heces negras o moretones. Mareo al levantarse.',
      criterios_dx: 'Sodio menor de 135 mEq/L tras iniciar o subir la dosis. Caída de 20 mmHg en la sistólica o 10 en la diastólica al ponerse de pie. Buscarlos en las primeras semanas, cuando el riesgo es mayor.',
      laboratorio: 'Sodio antes y en las primeras semanas, y otra vez con vómito, diarrea o poca ingesta. Biometría si sospecha sangrado.',
      dx_diferencial: 'Hiponatremia por la tiazida, insuficiencia cardiaca, hipotiroidismo o tumor. Caída por otra causa.',
      tx_medico: 'Medir la presión de pie en cada visita. Retirar otros sedantes. Ejercicio de equilibrio.',
      tx_farmacologico: 'Hiponatremia: suspender el antidepresivo y revisar la tiazida; el tratamiento depende de los síntomas. Después, preferir mirtazapina y vigilar igual. ISRS con un AINE: retirar el AINE o añadir un IBP. No combinar ISRS con tramadol sin vigilar.',
      criterios_uci: 'Convulsiones, coma o confusión con sodio bajo. Sangrado digestivo. Caída con golpe en la cabeza.',
      criterios_tips: 'Con caídas previas, Beers pide evitar ISRS, IRSN y tricíclicos si hay una opción más segura. Pero una depresión mayor sin tratar también hace caer: decidirlo con el paciente.',
      criterios_trasplante: 'Preguntar por caídas y mareo en cada visita. Si ya no hay indicación, retirar el antidepresivo.',
      pronostico: 'La hiponatremia suele corregirse al suspender el fármaco.',
      algoritmo: ['Sodio y presión de pie antes de iniciar', '¿Tiazida? Vigilar más o cambiarla', '¿AINE? Retirarlo o dar IBP', 'Sodio en las primeras semanas', 'Confusión o caída: sodio hoy', 'Menor de 135: suspender y revisar']
    },
    {
      nombre: 'Sin respuesta al tratamiento', color: '#8a6a2e',
      figura: 'escalera-tratamiento',
      definicion: 'No llegar a la remisión con una dosis y un tiempo adecuados. Se llama <strong>resistente</strong> cuando fallan dos antidepresivos bien usados.',
      fisiopatologia: 'Influyen el daño vascular, la función ejecutiva alterada, las enfermedades y, muchas veces, una dosis baja o que no se toma.',
      epidemiologia: 'Cerca de la mitad no remite con el primer fármaco. En un ensayo con 742 mayores, añadir aripiprazol logró la remisión en 29 %, añadir bupropión en 28 % y cambiar a bupropión en 19 %.',
      factores_riesgo: ['Dosis insuficiente', 'No tomarlo', 'Bipolaridad no vista', 'Alcohol', 'Dolor o apnea sin tratar', 'Ansiedad', 'Deterioro ejecutivo'],
      clinica: 'Sigue igual, o mejoró a medias: duerme mejor, pero no disfruta.',
      criterios_dx: 'Mejoría menor de 20 % a las 4 semanas: poca probabilidad de responder; actuar. Sin remisión tras 8 semanas con la dosis máxima tolerada: cambiar. Resistente: dos fármacos adecuados sin remisión.',
      laboratorio: 'Repetir TSH, B12 y sodio si no son recientes. Litio: niveles, función renal, calcio y TSH.',
      dx_diferencial: 'Trastorno bipolar, demencia, hipotiroidismo, apnea del sueño, duelo complicado, enfermedad de Parkinson.',
      tx_medico: 'Contar las pastillas. Preguntar por alcohol. Añadir psicoterapia. Revisar el diagnóstico desde el principio.',
      tx_farmacologico: '1) Llevar a la dosis plena. 2) Sin nada de respuesta o mala tolerancia: cambiar, por ejemplo de ISRS a un IRSN. 3) Respuesta parcial y buena tolerancia: añadir. En la resistente, aripiprazol a dosis baja (2 a 5 mg) es la opción preferida; añadir bupropión causó más caídas. 4) Después: litio o nortriptilina, con remisión de 19 a 22 %.',
      tx_intervencionista: 'Terapia electroconvulsiva o estimulación magnética transcraneal antes de seguir probando fármacos.',
      criterios_uci: 'Empeoramiento con ideas de suicidio, psicosis o rechazo del alimento.',
      criterios_tips: 'Con aripiprazol vigilar inquietud motora (acatisia), rigidez y peso. En la demencia, los antipsicóticos aumentan el riesgo de muerte.',
      criterios_trasplante: 'Tras cada cambio, medir de nuevo a las 4 semanas. Referir a psiquiatría si fallan dos fármacos.',
      pronostico: 'Medir con una escala en cada visita aumenta la probabilidad de remisión (OR 1,83).',
      algoritmo: ['¿Lo toma? ¿Qué dosis?', 'Revisar el diagnóstico', 'Subir a la dosis plena', '8 semanas sin remisión', 'Nada de respuesta: cambiar', 'Respuesta parcial: añadir', 'Dos fallos: aripiprazol o psiquiatría', 'Electroconvulsiva o magnética']
    },
    {
      nombre: 'Mantener y retirar', color: '#4f5f7a',
      definicion: 'Seguir con la <strong>misma dosis</strong> que logró la remisión y, cuando toque, retirarla poco a poco.',
      fisiopatologia: 'La depresión puede volver si se suspende pronto. La retirada brusca causa síntomas propios, distintos de la recaída.',
      epidemiologia: 'En el mayor vuelve en 50 a 90 % en 2 a 3 años sin tratamiento de mantenimiento. Mantener el fármaco reduce las recaídas a la mitad.',
      factores_riesgo: ['De recaída: síntomas que quedan', 'Episodios previos', 'Episodio grave o largo', 'Otras enfermedades', 'Poco apoyo', 'Estrés que continúa'],
      clinica: 'Retirada: aparece en días, con mareo, náusea, insomnio, sensación de «descargas» e irritabilidad; cede en semanas o al volver a la dosis. Recaída: vuelve el ánimo bajo, a lo largo de semanas.',
      criterios_dx: 'Primer episodio: al menos 1 año después de la remisión. Segundo: de 1 a 2 años. Tres o más, o episodio grave: 3 años o más, a veces de por vida.',
      laboratorio: 'Sodio y función renal al menos una vez al año, y si cambia algún fármaco.',
      dx_diferencial: 'Distinguir la retirada de la recaída evita dar tratamiento de por vida sin necesidad.',
      tx_medico: 'Elegir un momento tranquilo, sin duelos ni mudanzas. Psicoterapia durante la retirada. Enseñar a la familia las señales de recaída.',
      tx_farmacologico: 'Bajar poco a poco, durante varias semanas o meses, con pasos más largos al final. La fluoxetina no lo necesita. Paroxetina y venlafaxina dan más síntomas: bajarlas más despacio. Si son intensos, volver a la dosis previa y bajar más lento.',
      criterios_uci: 'Ideas de suicidio al bajar o suspender: el primer mes es de mayor riesgo.',
      criterios_tips: 'No bajar la dosis «de mantenimiento» en cuanto se sienta bien: es la que lo mantiene bien.',
      criterios_trasplante: 'Tras suspender, verlo al mes y luego cada 2 o 3 meses durante el primer año.',
      pronostico: 'Si recae, volver al fármaco y a la dosis que funcionaron.',
      algoritmo: ['Remisión: anotar la fecha', 'Misma dosis', '1 año, 2 o más según los episodios', '¿Buen momento? Acordar el plan', 'Bajar en semanas o meses', '¿Síntomas en días? Retirada', '¿Ánimo bajo en semanas? Recaída']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La depresión se mide en cada visita, igual que la presión arterial. Sin un número, es fácil creer que «va mejor» y dejarlo a medias.',
    parametros: [
      'PHQ-9 cada 2 a 4 semanas hasta la remisión, y después en cada control',
      'Ideas de suicidio: en todas las visitas, con más atención las primeras 4 semanas',
      'Sodio antes de iniciar y en las primeras semanas',
      'Presión sentado y de pie, y caídas',
      'Peso, apetito y sueño',
      'Si toma de verdad el tratamiento, y qué efectos nota',
      'Memoria: repetir la prueba cuando el ánimo mejore'
    ],
    criterios_uci_general: 'Plan o intención de suicidio, psicosis, catatonia, rechazo de alimento o líquidos, o confusión aguda.',
    criterios_tips_general: 'Referir a psiquiatría: dos fármacos sin remisión, sospecha de trastorno bipolar, psicosis, riesgo de suicidio o duda con una demencia.',
    criterios_trasplante_general: 'Una cita a las 4 a 6 semanas de iniciar o cambiar el fármaco. Es la que decide si se sube la dosis.',
    prevencion: '<strong>Contacto</strong>: preguntar por la soledad y conectar con un grupo. <strong>Movimiento</strong>: ejercicio regular, mejor acompañado. <strong>Sentidos</strong>: corregir vista y oído. <strong>Dolor y sueño</strong>: tratarlos. <strong>Alcohol</strong>: preguntar siempre. <strong>Fármacos</strong>: retirar benzodiacepinas y anticolinérgicos. <strong>Tras una pérdida o un ingreso</strong>: volver a tamizar.'
  }
};

export const compCites = {
  'Depresión mayor en el adulto mayor': { definicion: [5], fisiopatologia: [3, 5], epidemiologia: [5], factores_riesgo: [2, 3, 5], clinica: [3, 5], criterios_dx: [3, 5], laboratorio: [2, 3, 5], imagen: [2, 3], tx_medico: [3, 5], tx_farmacologico: [1, 5], criterios_tips: [1, 2], criterios_trasplante: [1], pronostico: [1], algoritmo: [1, 2] },
  'Depresión sin tristeza': { definicion: [3], fisiopatologia: [3], epidemiologia: [2, 3], factores_riesgo: [3], clinica: [3], criterios_dx: [3, 5], laboratorio: [2, 3], tx_farmacologico: [1], pronostico: [6] },
  'Tamizaje y escalas': { definicion: [2, 4], fisiopatologia: [12], epidemiologia: [2, 4], clinica: [3], criterios_dx: [2, 4], tx_medico: [4], tx_farmacologico: [4, 5], criterios_tips: [4], criterios_trasplante: [4], pronostico: [4] },
  'Enfermedades y fármacos que la imitan': { definicion: [3], epidemiologia: [3], factores_riesgo: [3, 5], criterios_dx: [3], laboratorio: [2, 3, 5], imagen: [2], tx_farmacologico: [1, 3], criterios_tips: [2] },
  'Depresión o demencia': { definicion: [3], fisiopatologia: [5], epidemiologia: [7], clinica: [3], criterios_dx: [3, 7], laboratorio: [2, 3, 5], tx_medico: [6], tx_farmacologico: [6, 9], criterios_tips: [5], criterios_trasplante: [5], pronostico: [5] },
  'Depresión vascular': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], imagen: [3], tx_medico: [5], tx_farmacologico: [3, 5], pronostico: [3] },
  'Duelo, soledad y depresión menor': { definicion: [3, 8], epidemiologia: [3], factores_riesgo: [8], criterios_dx: [5, 8], tx_medico: [8], tx_farmacologico: [3, 8], criterios_tips: [8] },
  'Riesgo de suicidio': { epidemiologia: [3, 5], factores_riesgo: [2, 3], criterios_dx: [2, 3], tx_medico: [2, 3], tx_farmacologico: [2], tx_intervencionista: [2], criterios_trasplante: [2] },
  'Depresión psicótica y grave': { epidemiologia: [5], criterios_dx: [2, 3], laboratorio: [3], tx_medico: [2], tx_farmacologico: [2, 9], tx_intervencionista: [2, 3], criterios_tips: [3], criterios_trasplante: [5], pronostico: [5] },
  'Psicoterapia, ejercicio y apoyo': { definicion: [2, 3], epidemiologia: [3, 6], clinica: [3], criterios_dx: [2], dx_diferencial: [3], tx_medico: [2, 5], tx_farmacologico: [2, 3], criterios_trasplante: [2], pronostico: [2] },
  'Elegir el antidepresivo': { definicion: [1, 3], fisiopatologia: [3], epidemiologia: [5], factores_riesgo: [1, 3, 9], clinica: [3], criterios_dx: [2, 3, 6], laboratorio: [6, 9], tx_farmacologico: [1, 3, 5, 9], criterios_tips: [2, 6], criterios_trasplante: [1], pronostico: [1] },
  'Hiponatremia, sangrado y caídas': { fisiopatologia: [3, 6], epidemiologia: [6], factores_riesgo: [2, 3, 6], clinica: [3, 6], criterios_dx: [6], laboratorio: [3, 6], tx_farmacologico: [2, 6, 9], criterios_tips: [6, 9], criterios_trasplante: [6] },
  'Sin respuesta al tratamiento': { definicion: [1, 3], fisiopatologia: [3], epidemiologia: [1], factores_riesgo: [2, 3], criterios_dx: [1, 2], laboratorio: [2, 3], tx_medico: [2, 3], tx_farmacologico: [1, 2, 5], tx_intervencionista: [1], criterios_tips: [2, 5, 9], pronostico: [1], algoritmo: [1, 2] },
  'Mantener y retirar': { definicion: [1, 3], epidemiologia: [2, 3], factores_riesgo: [2], clinica: [2], criterios_dx: [1], laboratorio: [2, 6], tx_medico: [2, 6], tx_farmacologico: [2, 3, 6], criterios_uci: [2], pronostico: [3], algoritmo: [1, 2] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: '«No estoy triste, pero ya nada me interesa»', p: 'Depresión sin tristeza', desc: 'La pérdida de interés basta como síntoma principal.' },
  { s: 'Responde «no sé» a casi todo y le angustia olvidar', p: 'Más depresión que demencia', desc: 'Tratar el ánimo y repetir la prueba después.' },
  { s: '«Soy una carga para mis hijos»', p: 'Riesgo de suicidio', desc: 'Preguntar de forma directa, hoy.' },
  { s: 'Confusión 2 semanas después de iniciar sertralina, con hidroclorotiazida', p: 'Hiponatremia', desc: 'Medir el sodio el mismo día.' },
  { s: 'Dice que está en la ruina o que sus órganos no funcionan', p: 'Depresión psicótica', desc: 'Hospitalizar. El antidepresivo solo no basta.' },
  { s: 'Lleva un año con 25 mg de sertralina y sigue mal', p: 'Dosis insuficiente', desc: 'Subir la dosis antes de decir que no funcionó.' },
  { s: 'Mareo y «descargas» 3 días después de dejar venlafaxina', p: 'Síntomas de retirada', desc: 'No es una recaída: volver a la dosis y bajar más lento.' }
];

export const escalaRefs = {
  'Criterios de depresión mayor (DSM-5)': [5],
  'PHQ-9 (calculadora disponible)': [2, 4, 10],
  'GDS-15 (calculadora disponible)': [4, 11, 12],
  'Elegir el antidepresivo (calculadora disponible)': [1, 2, 6, 9],
  'Siguiente paso del tratamiento (calculadora disponible)': [1, 2]
};
export const escalaCalc = {
  'PHQ-9 (calculadora disponible)': 'phq9',
  'GDS-15 (calculadora disponible)': 'gds15',
  'Elegir el antidepresivo (calculadora disponible)': 'antidepElegir',
  'Siguiente paso del tratamiento (calculadora disponible)': 'antidepPaso'
};

export const compGroups = [
  { title: 'Reconocerla', items: ['Depresión mayor en el adulto mayor', 'Depresión sin tristeza', 'Tamizaje y escalas'] },
  { title: 'Con qué se confunde', items: ['Enfermedades y fármacos que la imitan', 'Depresión o demencia', 'Depresión vascular', 'Duelo, soledad y depresión menor'] },
  { title: 'Lo urgente', items: ['Riesgo de suicidio', 'Depresión psicótica y grave'] },
  { title: 'Tratarla', items: ['Psicoterapia, ejercicio y apoyo', 'Elegir el antidepresivo', 'Hiponatremia, sangrado y caídas', 'Sin respuesta al tratamiento', 'Mantener y retirar'] }
];

export const complicacionesIntro = 'Catorce fichas en cuatro grupos. Primero, cómo reconocerla cuando no parece depresión. Después, con qué se confunde. Luego lo urgente: el suicidio y la depresión grave. Al final, el tratamiento, desde la primera elección hasta la retirada.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El diagnóstico es clínico: una entrevista con tiempo, a solas y luego con la familia. Las escalas ayudan a buscar y a medir, no diagnostican. El laboratorio sirve para no pasar por alto otra causa y para tratar con seguridad.';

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
  root: { title: 'Sospecha de depresión', color: '#5a4e7c', target: 'definicion' },
  branches: [
    { title: '¿Hay peligro?', sub: 'Suicidio, psicosis, no come', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Sí', sub: 'Urgencias, hoy', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'No', sub: 'Plan de seguridad', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: '¿Otra causa?', sub: 'Antes de tratar', color: '#8a4a2e', target: 'diagnostico', leaves: [
      { title: 'Fármaco o enfermedad', sub: 'Corregirla', color: '#8a4a2e', target: 'complicaciones' },
      { title: 'Demencia', sub: 'Escala de Cornell', color: '#2e5c7a', target: 'complicaciones' }
    ] },
    { title: '¿Qué tan grave?', sub: 'PHQ-9', color: '#5a4e7c', target: 'clasificacion', leaves: [
      { title: 'Leve', sub: 'Psicoterapia', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Moderada o grave', sub: 'ISRS, psicoterapia o ambos', color: '#2e6b6b', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [2, 3, 5], laboratorio: [2, 3, 5, 6], no_invasivos: [2, 4, 7], imagen: [2, 3, 6] };
export const clasificacionCite = [2];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = [];
export const figurasClasificacion = ['escalera-tratamiento'];

// Cuatro figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#8c2e3a', AMBAR = '#8a6a2e', VERDE = '#3f6b52', AZUL = '#3d5a73', MORADO = '#5a4e7c';
const fila = (y, tema, a, b) => `
  <text x="6" y="${y + 22}" font-size="13.5" font-weight="700" fill="var(--ink)">${tema}</text>
  <rect x="100" y="${y}" width="184" height="36" rx="6" fill="var(--panel)" stroke="${MORADO}"/>
  <text x="192" y="${y + 23}" text-anchor="middle" font-size="13" fill="var(--ink)">${a}</text>
  <rect x="290" y="${y}" width="184" height="36" rx="6" fill="var(--panel)" stroke="${AZUL}"/>
  <text x="382" y="${y + 23}" text-anchor="middle" font-size="13" fill="var(--ink)">${b}</text>`;
const paso = (y, h, k, t, s, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="${color}" stroke-width="1.6"/>
  <circle cx="32" cy="${y + h / 2}" r="14" fill="${color}"/><text x="32" y="${y + h / 2 + 5}" text-anchor="middle" font-size="14.5" font-weight="700" fill="#ffffff">${k}</text>
  <text x="58" y="${y + 24}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="58" y="${y + 43}" font-size="13.5" fill="var(--ink-dim)">${s}</text>`;
const flecha = y => `<path d="M240 ${y} v9 m-5 -4 l5 5 l5 -5" fill="none" stroke="var(--ink-dim)" stroke-width="1.8"/>`;
const opcion = (y, si, usa) => `
  <rect x="6" y="${y}" width="226" height="42" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <text x="18" y="${y + 26}" font-size="13.5" fill="var(--ink)">${si}</text>
  <path d="M236 ${y + 21} h10 m-5 -5 l5 5 l-5 5" fill="none" stroke="var(--ink-dim)" stroke-width="1.8"/>
  <rect x="252" y="${y}" width="222" height="42" rx="6" fill="var(--panel)" stroke="${VERDE}"/>
  <text x="264" y="${y + 26}" font-size="13.5" font-weight="700" fill="var(--ink)">${usa}</text>`;

export const figuras = {
  'depresion-demencia': {
    titulo: 'Fallas de memoria: ¿depresión o demencia?',
    fuente: 'Avasthi y Grover, 2018 (dibujo propio). Son tendencias: ninguna basta por sí sola, y pueden coexistir.',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="dd-title dd-desc">
      <title id="dd-title">Diferencias entre depresión y demencia</title>
      <desc id="dd-desc">Depresión: inicio en semanas, fallas que varían, orientación conservada, responde no sé, le angustia olvidar, ánimo peor por la mañana. Demencia: inicio en meses o años, fallas constantes, orientación que se pierde, contesta con errores, les resta importancia, sin patrón fijo.</desc>
      <text x="192" y="18" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Depresión</text>
      <text x="382" y="18" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Demencia</text>
      ${fila(28, 'Inicio', 'Semanas', 'Meses o años')}
      ${fila(68, 'Fallas', 'Varían de un día a otro', 'Constantes, progresan')}
      ${fila(108, 'Orientación', 'Conservada', 'Se va perdiendo')}
      ${fila(148, 'Responde', '«No sé»', 'Intenta y se equivoca')}
      ${fila(188, 'Sus olvidos', 'Le angustian', 'Les resta importancia')}
      <text x="240" y="250" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Tratar la depresión y repetir la prueba de memoria</text>
    </svg>`
  },
  'suicidio-pasos': {
    titulo: 'Qué preguntar, en orden, y qué hacer',
    fuente: 'CANMAT 2023 y Avasthi y Grover, 2018 (dibujo propio).',
    html: `<svg viewBox="0 0 480 392" role="img" aria-labelledby="sp-title sp-desc">
      <title id="sp-title">Preguntas sobre suicidio y conducta</title>
      <desc id="sp-desc">Primero, ¿ha pensado que estaría mejor muerto? Segundo, ¿ha pensado en quitarse la vida? Tercero, ¿ha pensado cómo y tiene con qué? Cuarto, ¿piensa hacerlo? Si hay plan, intención o psicosis: no dejarlo solo y urgencias. Si no: plan de seguridad, retirar medios y verlo en una semana.</desc>
      ${paso(4, 54, 1, '¿Ha pensado que estaría mejor muerto?', 'Deseo de morir', AZUL)}
      ${flecha(60)}
      ${paso(74, 54, 2, '¿Ha pensado en quitarse la vida?', 'Idea de suicidio', AMBAR)}
      ${flecha(130)}
      ${paso(144, 54, 3, '¿Ha pensado cómo? ¿Tiene con qué?', 'Método y acceso a los medios', ROJO)}
      ${flecha(200)}
      ${paso(214, 54, 4, '¿Piensa hacerlo? ¿Lo ha intentado antes?', 'Intención e intentos previos', ROJO)}
      <rect x="6" y="284" width="230" height="102" rx="7" fill="var(--panel)" stroke="${ROJO}" stroke-width="2"/>
      <text x="20" y="308" font-size="14" font-weight="700" fill="var(--ink)">Plan, intención o psicosis</text>
      <text x="20" y="330" font-size="13.5" fill="var(--ink-dim)">No dejarlo solo</text>
      <text x="20" y="350" font-size="13.5" fill="var(--ink-dim)">Psiquiatría hoy</text>
      <text x="20" y="370" font-size="13.5" fill="var(--ink-dim)">Casi siempre, hospitalizar</text>
      <rect x="244" y="284" width="230" height="102" rx="7" fill="var(--panel)" stroke="${VERDE}" stroke-width="2"/>
      <text x="258" y="308" font-size="14" font-weight="700" fill="var(--ink)">Idea sin plan ni intención</text>
      <text x="258" y="330" font-size="13.5" fill="var(--ink-dim)">Plan de seguridad escrito</text>
      <text x="258" y="350" font-size="13.5" fill="var(--ink-dim)">Retirar medios</text>
      <text x="258" y="370" font-size="13.5" fill="var(--ink-dim)">Verlo en una semana</text>
    </svg>`
  },
  'elegir-antidepresivo': {
    titulo: 'Qué cambia la elección del antidepresivo',
    fuente: 'Srifuengfung 2023, van Poelgeest 2021, Taylor 2014 y Beers 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 356" role="img" aria-labelledby="ea-title ea-desc">
      <title id="ea-title">Elección del antidepresivo según el problema acompañante</title>
      <desc id="ea-desc">Sin nada especial, sertralina o escitalopram. Insomnio y pérdida de peso, mirtazapina. Dolor crónico, duloxetina. Sodio bajo o diurético, mirtazapina y vigilar sodio. QT largo, sertralina y evitar citalopram. Riesgo de convulsiones, evitar bupropión. En todos, evitar paroxetina y amitriptilina.</desc>
      <text x="119" y="17" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Si tiene…</text>
      <text x="363" y="17" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Pensar en…</text>
      ${opcion(26, 'Nada especial', 'Sertralina o escitalopram')}
      ${opcion(74, 'Insomnio y pérdida de peso', 'Mirtazapina')}
      ${opcion(122, 'Dolor crónico', 'Duloxetina')}
      ${opcion(170, 'Sodio bajo o diurético', 'Mirtazapina y vigilar')}
      ${opcion(218, 'QT largo o cardiopatía', 'Sertralina')}
      ${opcion(266, 'Riesgo de convulsiones', 'Cualquiera, no bupropión')}
      <text x="240" y="338" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">En todos: evitar paroxetina y amitriptilina</text>
    </svg>`
  },
  'escalera-tratamiento': {
    titulo: 'Del primer fármaco a la remisión',
    fuente: 'Srifuengfung 2023 y CANMAT 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 336" role="img" aria-labelledby="et-title et-desc">
      <title id="et-title">Pasos del tratamiento con antidepresivos</title>
      <desc id="et-desc">Uno: sertralina o escitalopram a dosis baja. Dos: a las 4 a 6 semanas, subir a la dosis plena si no hay remisión. Tres: tras 8 semanas con la dosis máxima tolerada, cambiar a otro. Cuatro: tras dos fallos, añadir aripiprazol y referir. Cinco: terapia electroconvulsiva o estimulación magnética. Con la remisión, mantener la misma dosis al menos un año.</desc>
      ${paso(4, 52, 1, 'Sertralina o escitalopram', 'Empezar bajo. Psicoterapia si es posible', VERDE)}
      ${paso(62, 52, 2, 'Subir a la dosis plena', 'A las 4 a 6 semanas, si no ha remitido', VERDE)}
      ${paso(120, 52, 3, 'Cambiar a otro: IRSN o mirtazapina', '8 semanas con la dosis máxima tolerada', AMBAR)}
      ${paso(178, 52, 4, 'Añadir aripiprazol a dosis baja', 'Dos fármacos sin remisión. Referir', ROJO)}
      ${paso(236, 52, 5, 'Electroconvulsiva o magnética', 'Antes, si hay peligro para la vida o psicosis', ROJO)}
      <text x="240" y="318" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Con la remisión: misma dosis, al menos 1 año</text>
    </svg>`
  }
};
