// topics/polifarmacia-deprescripcion/content.js - Polifarmacia y deprescripción en el adulto mayor.
// Fuentes, leídas completas (los números son los de bibliografia[]):
//   [1] Criterios de Beers, AGS 2023. Tabla 2 (evitar), 3 (por enfermedad), 4 (con cautela), 5 (interacciones), 6 (riñón), 7 (anticolinérgicos).
//   [2] Alternativas a los fármacos de Beers, AGS 2025, con su corrección de 2026 (jgs.70688: clonidina es agonista alfa central, no «alfa-1»).
//   [3] Guía australiana de deprescripción, resumen de 2026: qué retirar, cómo bajar y cada cuánto vigilar. Todo es consenso: no hay evidencia moderada ni alta.
//   [4] STOPP/START versión 3, 2023: solo el artículo. La lista de los 190 criterios está en un anexo que no se usó.
//   [5] a [8] Guías canadienses: IBP 2017, benzodiacepinas 2018, antipsicóticos 2018 y antihiperglucemiantes 2017. [9] Estatinas 2026.
//   [10] Cockcroft y Gault 1976: la fórmula de la calculadora renal. [11] Guía conjunta de 2025 para bajar benzodiacepinas.
// Lo que el tema resuelve así:
//   - Benzodiacepinas: ritmo de [11], de 5 a 10 % cada 2 a 4 semanas. [11] excluye a los hipnóticos Z: para ellos sigue [6], 25 % cada 2 semanas.
//   - IBP: [5] revisa desde las 4 semanas sin síntomas; [1] pide no pasar de 8 sin un motivo. Se dicen los dos plazos.
//   - Glucosa: [8] acepta HbA1c por debajo de 8,5 % en el mayor frágil. El tema de diabetes usa <8 %: ambas son metas laxas y se individualizan.
//   - Estatinas: [9] sugiere continuarlas fuera del final de la vida, aun en prevención primaria. No se presentan como fármaco que sobra por la edad.
//   - Los fármacos y las caídas tienen su ficha en `caidas-fragilidad-sarcopenia`; aquí se trata la lista completa.

export const meta = {
  id: 'polifarmacia-deprescripcion',
  titulo: 'Polifarmacia y deprescripción',
  accent: '#4f5f7a'
};

export const definicionText = `<p style="margin:0 0 14px;"><strong>Polifarmacia</strong> es, en la práctica, tomar <strong>cinco o más medicamentos</strong> a la vez. El número solo es una alarma. Lo que importa es si cada fármaco sigue siendo útil para <em>esta</em> persona, <em>hoy</em>. Hay listas de diez fármacos bien indicados y listas de tres que hacen daño.</p>
<p style="margin:0 0 14px;"><strong>Deprescribir</strong> es retirar, de forma planeada y junto con el paciente, un medicamento que daña o que ya no hace falta. No es abandonar el tratamiento ni «quitar pastillas»: tiene un motivo, un plan para bajar la dosis y una fecha de revisión.</p>
<p style="margin:0;">Un fármaco se puede retirar por cuatro razones: <strong>no tiene indicación</strong> clara, <strong>hace más daño que bien</strong>, <strong>el síntoma ya se resolvió</strong> o <strong>previene algo</strong> que es poco probable que llegue a ocurrir. Y la revisión va en los dos sentidos: también busca lo que <strong>falta</strong>.</p>`;
export const definicionCite = [3, 4];

export const bibliografia = [
  'By the 2023 American Geriatrics Society Beers Criteria® Update Expert Panel. American Geriatrics Society 2023 updated AGS Beers Criteria® for potentially inappropriate medication use in older adults. J Am Geriatr Soc. 2023;71(7):2052-2081. doi:10.1111/jgs.18372',
  'American Geriatrics Society Beers Criteria® Alternatives Panel, Steinman MA, Semla TP, Akgün KM, et al. Alternative treatments to selected medications in the 2023 American Geriatrics Society Beers Criteria®. J Am Geriatr Soc. 2025;73(9):2657-2677. doi:10.1111/jgs.19500',
  'Quek HW, Reus Perello X, Lee K, Abraham A, Adams LA, Almeida OP, et al. Deprescribing in older people: a clinical practice guideline summary. Med J Aust. 2026;224(4):e70174. doi:10.5694/mja2.70174',
  'O\'Mahony D, Cherubini A, Guiteras AR, Denkinger M, Beuscart JB, Onder G, et al. STOPP/START criteria for potentially inappropriate prescribing in older people: version 3. Eur Geriatr Med. 2023;14(4):625-632. doi:10.1007/s41999-023-00777-y',
  'Farrell B, Pottie K, Thompson W, Boghossian T, Pizzola L, Rashid FJ, et al. Deprescribing proton pump inhibitors: evidence-based clinical practice guideline. Can Fam Physician. 2017;63(5):354-364. PMC5429051',
  'Pottie K, Thompson W, Davies S, Grenier J, Sadowski CA, Welch V, et al. Deprescribing benzodiazepine receptor agonists: evidence-based clinical practice guideline. Can Fam Physician. 2018;64(5):339-351. PMC5951648',
  'Bjerre LM, Farrell B, Hogel M, Graham L, Lemay G, McCarthy L, et al. Deprescribing antipsychotics for behavioural and psychological symptoms of dementia and insomnia: evidence-based clinical practice guideline. Can Fam Physician. 2018;64(1):17-27. PMC5962971',
  'Farrell B, Black C, Thompson W, McCarthy L, Rojas-Fernandez C, Lochnan H, et al. Deprescribing antihyperglycemic agents in older persons: evidence-based clinical practice guideline. Can Fam Physician. 2017;63(11):832-843. PMC5685444',
  'Thompson W, Barry AR, McCarthy LM, Pan J, Peixoto C, Lemay G, et al. Deprescribing statins for adults 65 years of age and older: evidence-based clinical practice guideline. Can Fam Physician. 2026;72(9):534-545. doi:10.46747/cfp.7209534',
  'Cockcroft DW, Gault MH. Prediction of creatinine clearance from serum creatinine. Nephron. 1976;16(1):31-41. doi:10.1159/000180580',
  'Brunner E, Chen CA, Klein T, Maust D, Mazer-Amirshahi M, Mecca M, et al. Joint clinical practice guideline on benzodiazepine tapering: considerations when risks outweigh benefits. J Gen Intern Med. 2025;40(12):2814-2859. doi:10.1007/s11606-025-09499-2'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Qué preguntar',
      tituloB: 'Cuándo sospechar un efecto del fármaco',
      compensada: 'Pedir que traiga <strong>todo</strong> lo que toma: cajas, gotas, parches, remedios sin receta y suplementos. De cada uno: para qué es, desde cuándo, quién lo indicó, cómo lo toma en realidad y si le sirve. Preguntar qué le preocupa y qué espera de sus medicinas.',
      descompensada: 'Todo síntoma nuevo en un adulto mayor puede ser un fármaco. Sobre todo: caída, confusión, somnolencia, mareo al ponerse de pie, estreñimiento, retención de orina, sangrado o hipoglucemia. Antes de añadir un medicamento para ese síntoma, revisar la lista.'
    },
    laboratorio: [
      { prueba: 'Creatinina y depuración calculada', utilidad: 'Imprescindible. Una creatinina «normal» en una persona de 85 años y poco peso puede esconder una depuración menor de 30 mL/min.' },
      { prueba: 'Sodio', utilidad: 'Al iniciar o cambiar la dosis de antidepresivos, diuréticos, carbamazepina, oxcarbazepina, antipsicóticos o tramadol: pueden causar hiponatremia.' },
      { prueba: 'Potasio', utilidad: 'Con dos fármacos que lo suben. Ejemplo: trimetoprima-sulfametoxazol más un IECA, un ARA-II o sacubitrilo con valsartán, con la función renal baja.' },
      { prueba: 'Glucosa y HbA1c', utilidad: 'Si toma insulina o una sulfonilurea. La HbA1c puede engañar con anemia por falta de hierro, B12 o folato, y salir falsamente baja en la insuficiencia renal.' },
      { prueba: 'INR', utilidad: 'Con warfarina, vigilarlo de cerca al añadir amiodarona, ciprofloxacino, un macrólido (salvo azitromicina), trimetoprima-sulfametoxazol o un ISRS.' },
      { prueba: 'Litio en sangre', utilidad: 'Si se combina con un IECA, un ARA-II, sacubitrilo con valsartán o un diurético de asa. Lo mejor es evitar la combinación.' }
    ],
    no_invasivos: [
      { metodo: 'Criterios de Beers 2023', interpretacion: 'Lista de fármacos que conviene evitar a los 65 años o más, en general o según la enfermedad, las interacciones y el riñón. No se aplican en cuidados paliativos ni al final de la vida. «Evitar» no significa «prohibido».', cutoff: '65 años o más' },
      { metodo: 'STOPP/START versión 3', interpretacion: 'Revisa en los dos sentidos: 133 criterios de lo que sobra (STOPP) y 57 de lo que falta (START), ordenados por aparatos.', cutoff: '190 criterios' },
      { metodo: 'Suma de sedantes y anticolinérgicos (calculadora disponible)', interpretacion: 'Cuenta los fármacos activos en el sistema nervioso central y los anticolinérgicos fuertes, y avisa de las parejas peligrosas.', cutoff: '3 o más en el SNC' }
    ],
    imagen: [
      { modalidad: 'No hay un estudio de imagen para esto', hallazgos: 'El diagnóstico se hace con la lista completa de medicamentos, la función renal y una conversación.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Para cada medicamento de la lista, cuatro preguntas. Si alguna respuesta es mala, es candidato a retirarse. Después se elige <strong>por cuál empezar</strong>: el de más daño, menos beneficio y retirada más sencilla, y el que más le moleste al paciente.',
    escalas: [
      { nombre: 'Las cuatro razones para retirar', componentes: 'Indicación · daño · síntoma · prevención', formula: '1) Sin indicación clara, con una contraindicación, o parte de una cascada de prescripción. 2) El daño o una interacción pesan más que el beneficio. 3) Era para un síntoma que ya se resolvió y es poco probable que vuelva. 4) Es para prevenir, y el beneficio es incierto o no llegará a verse.', interpretacion: 'Basta una. Si ninguna se cumple y coincide con lo que el paciente quiere, se continúa.' },
      { nombre: 'Sedantes y anticolinérgicos juntos (calculadora disponible)', componentes: 'Fármacos activos en el SNC · anticolinérgicos fuertes · opioide', formula: 'Evitar: 3 o más activos en el SNC; opioide con benzodiacepina; opioide con gabapentina o pregabalina; 2 anticolinérgicos.', interpretacion: 'Excepción: al pasar de un opioide a un gabapentinoide, o al usarlo para bajar la dosis del opioide, y con cautela.' },
      { nombre: 'Fármacos según la función renal (calculadora disponible)', componentes: 'Edad · peso · sexo · creatinina', formula: 'Depuración (mL/min) = (140 − edad) × peso ÷ (72 × creatinina), × 0,85 en la mujer.', interpretacion: 'Beers usa la depuración de creatinina, no la filtración estimada, para casi todos sus cortes. La excepción es el baclofeno.' },
      { nombre: 'Plan de retirada (calculadora disponible)', componentes: 'Tipo de fármaco · dosis', formula: 'Benzodiacepina: bajar de 5 a 10 % cada 2 a 4 semanas. Hipnótico Z: 25 % cada 2 semanas y 12,5 % al final. Antipsicótico en demencia: 75, 50 y 25 %, cada 2 semanas. Otros con riesgo de retirada: la mitad cada 2 a 4 semanas.', interpretacion: 'Son puntos de partida. Si aparecen síntomas, se mantiene la dosis y se sigue más despacio.' },
      { nombre: '¿Sigue haciendo falta el IBP? (calculadora disponible)', componentes: 'Motivo · semanas · síntomas · AINE y factores de riesgo', formula: 'Continúa: esófago de Barrett, esofagitis grave (C o D), úlcera que sangró, hipersecreción o AINE con riesgo. Los demás: bajar la dosis o tomarlo a demanda.', interpretacion: 'Revisar los síntomas a las 4 y a las 12 semanas.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Polifarmacia', color: '#4f5f7a',
      figura: 'cuatro-preguntas',
      definicion: 'Uso simultáneo de cinco o más medicamentos. Es <strong>inapropiada</strong> cuando alguno no tiene indicación, daña más de lo que ayuda o no encaja con lo que el paciente quiere.',
      fisiopatologia: 'Con la edad baja la función renal y aumenta la sensibilidad a los sedantes y anticolinérgicos. El daño no viene solo de cada fármaco, sino de lo que hacen juntos.',
      epidemiologia: 'Las guías rara vez dicen cuándo suspender un medicamento, así que muchos se renuevan por años sin que nadie los revise.',
      factores_riesgo: ['Edad muy avanzada', 'Varias enfermedades', 'Fragilidad', 'Deterioro cognitivo o físico', 'Insuficiencia renal', 'Varios médicos que recetan', 'Alta reciente del hospital'],
      clinica: 'Puede no dar síntomas. O dar los de siempre: caídas, confusión, mareo, estreñimiento, falta de apetito, o dejar de tomar las medicinas porque son demasiadas.',
      criterios_dx: 'Cinco o más medicamentos a la vez. Después, revisar cada uno con las cuatro razones para retirar. El número no decide: decide la revisión.',
      laboratorio: 'Creatinina con depuración calculada en todos. Lo demás, según la lista: sodio, potasio, glucosa, INR o niveles.',
      dx_diferencial: 'Polifarmacia apropiada: varios fármacos, todos indicados, bien tolerados y acordes con las metas del paciente. Aquí no se retira nada; se vigila.',
      tx_medico: 'Ofrecer una revisión periódica de la medicación. Reservar una consulta solo para eso. Decidir con el paciente y su familia, y avisar a los demás médicos.',
      tx_farmacologico: 'No añadir un fármaco sin preguntar si alguno de la lista explica el síntoma. Al retirar uno, revisar los que quedan: puede cambiar su riesgo o su dosis.',
      criterios_uci: 'Hipoglucemia, sangrado, depresión respiratoria, bradicardia grave o confusión aguda por fármacos: urgencias.',
      criterios_tips: 'En los ensayos, deprescribir no cambió la mortalidad (OR 0,97) ni las caídas, los ingresos o las fracturas. Sí hubo más síntomas de retirada (OR 1,98). Es decir: parece seguro si se hace con plan, y su beneficio principal es aliviar la carga del tratamiento. La certeza es baja.',
      criterios_trasplante: 'Revisar en cada renovación, tras cada ingreso y cuando cambien la salud o las prioridades.',
      pronostico: 'Bueno si la revisión es periódica. Si solo se añaden medicinas, el riesgo sube con cada una.',
      algoritmo: ['Reunir todo lo que toma', 'Creatinina y depuración', 'Cuatro preguntas por fármaco', '¿Falta algo indicado?', 'Elegir por cuál empezar, con el paciente', 'Retirar uno a la vez, con plan', 'Revisar cada 2 semanas']
    },
    {
      nombre: 'Revisión con Beers y STOPP/START', color: '#3d5a73',
      definicion: 'Uso de una lista validada para detectar fármacos potencialmente inapropiados y omisiones. Es el inicio de la conversación, no una orden de suspender.',
      fisiopatologia: 'Beers señala lo que conviene evitar. STOPP/START añade lo que falta: anticoagular una fibrilación auricular persistente, por ejemplo.',
      epidemiologia: 'En el ensayo OPERAM, más de la mitad de las sugerencias que dio el programa no se consideraron relevantes para ese paciente. La lista no sustituye al juicio.',
      factores_riesgo: ['65 años o más', 'Cinco o más medicamentos', 'Ingreso hospitalario', 'Vivir en una residencia', 'Caídas o confusión recientes'],
      clinica: 'Se usa en la consulta, el hospital y la residencia. Beers no se aplica en cuidados paliativos ni al final de la vida.',
      criterios_dx: 'Comparar la lista con las tablas de Beers: evitar en general; evitar por la enfermedad (caídas, demencia, delirium, Parkinson, insuficiencia cardiaca); usar con cautela; interacciones, y función renal. Leer el motivo y las excepciones de cada criterio.',
      laboratorio: 'Depuración de creatinina antes de abrir la tabla renal.',
      dx_diferencial: 'Un fármaco de la lista puede ser la mejor opción para una persona concreta. Ejemplo: una benzodiacepina en la abstinencia de alcohol.',
      tx_medico: 'Antes de cambiar una pastilla por otra, buscar la alternativa sin fármacos. A veces la mejor alternativa es ninguna.',
      tx_farmacologico: 'Cambios frecuentes: difenhidramina o clorfenamina por loratadina, cetirizina o fexofenadina. Relajante muscular por paracetamol o diclofenaco en gel. Doxazosina como antihipertensivo por una tiazida, un calcioantagonista, un IECA o un ARA-II. Nifedipino de liberación inmediata por amlodipino.',
      criterios_uci: 'Una interacción grave no espera a la próxima consulta: opioide con benzodiacepina, o warfarina con un antibiótico que la potencia.',
      criterios_tips: 'Beers se hizo con los fármacos de Estados Unidos. Los que salieron de sus tablas porque allá casi no se usan siguen siendo inapropiados: metildopa y clorpropamida, entre otros.',
      criterios_trasplante: 'Repetir la revisión en cada cambio de sitio: ingreso, alta o entrada a una residencia.',
      pronostico: 'Estas listas reducen los fármacos inapropiados. Está menos claro que mejoren por sí solas los resultados del paciente.',
      algoritmo: ['Lista completa', 'Beers: ¿qué conviene evitar?', 'STOPP/START: ¿qué sobra y qué falta?', 'Leer el motivo de cada aviso', '¿Aplica a esta persona?', 'Decidir con ella']
    },
    {
      nombre: 'Cascada de prescripción', color: '#6b5a2e',
      figura: 'cascada',
      definicion: 'Un fármaco causa un síntoma, el síntoma se toma por una enfermedad nueva y se receta otro fármaco para tratarlo.',
      fisiopatologia: 'El segundo fármaco tapa el efecto del primero y añade los suyos. La salida es quitar el primero, no sumar un tercero.',
      epidemiologia: 'Una cascada inapropiada es, por sí sola, motivo para deprescribir.',
      factores_riesgo: ['Cinco o más medicamentos', 'Varios médicos', 'Síntoma nuevo poco después de iniciar o subir un fármaco', 'Síntomas que se achacan a la edad'],
      clinica: 'Ejemplos: un AINE sube la presión y se añade un antihipertensivo. La metoclopramida causa parkinsonismo y se añade trihexifenidilo. Un diurético por la noche causa nicturia y se añade un anticolinérgico para la vejiga.',
      criterios_dx: 'Ordenar la lista por fecha de inicio. Sospecharla si un fármaco se añadió para un síntoma que apareció después de empezar otro. Se confirma si el síntoma cede al retirar el primero.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Una enfermedad nueva de verdad. Si no mejora al retirar el fármaco, estudiarla.',
      tx_medico: 'Ante todo síntoma nuevo, la primera pregunta es: ¿qué fármaco empezó o cambió antes?',
      tx_farmacologico: 'Retirar primero el que inició la cascada y después el que se añadió para taparlo. El trihexifenidilo no se recomienda para prevenir ni tratar los síntomas extrapiramidales por antipsicóticos.',
      criterios_uci: 'Rigidez, inmovilidad o imposibilidad de tragar en quien toma un antipsicótico o metoclopramida: valoración urgente.',
      criterios_tips: 'Diurético de noche y nicturia: basta con cambiar la hora antes de pensar en otro fármaco.',
      criterios_trasplante: 'Anotar en el expediente la reacción, para que nadie lo vuelva a indicar.',
      pronostico: 'Suele resolverse al retirar el primer fármaco. La discinesia tardía puede persistir.',
      algoritmo: ['Síntoma nuevo', '¿Qué fármaco empezó o cambió antes?', '¿Lo explica?', 'Retirar o bajar el primero', 'Retirar el que se añadió', 'Si no mejora, buscar otra causa']
    },
    {
      nombre: 'El plan de retirada', color: '#3f6b52',
      figura: 'escalones-retirada',
      definicion: 'Acuerdo por escrito con el paciente: qué se retira, por qué, cómo se baja, qué puede sentir, cuándo se revisa y en qué caso se reinicia.',
      fisiopatologia: 'Bajar despacio da tiempo a que el cuerpo se readapte y permite hallar la dosis mínima que funciona.',
      epidemiologia: 'Muchos pacientes aceptan retirar un fármaco si se lo propone su médico, si entienden el motivo y si saben que se puede reiniciar.',
      factores_riesgo: ['De síntomas de retirada: dosis alta', 'Uso prolongado', 'Vida media corta', 'Epilepsia, con benzodiacepinas', 'Ansiedad o malestar psicológico'],
      clinica: 'Se retira uno a la vez. Hasta tres juntos si no dan síntomas de retirada, o si se puede distinguir cuál causa qué.',
      criterios_dx: 'Bajar poco a poco si hay riesgo de síntomas de retirada o de que la enfermedad vuelva. Los fármacos de vida media larga pueden no necesitarlo.',
      laboratorio: 'Según el fármaco: glucosa en 1 o 2 semanas al bajar un hipoglucemiante; presión arterial al retirar un antihipertensivo.',
      dx_diferencial: 'Retirada: empieza en días y cede en semanas. Recurrencia de la enfermedad: vuelve el síntoma original y persiste.',
      tx_medico: 'Explicar el motivo con palabras del paciente. Dar el plan por escrito a él, a la familia y a los demás médicos. Decir que se puede volver atrás.',
      tx_farmacologico: 'Regla general: reducir a la mitad cada 2 a 4 semanas, hasta la mitad de la dosis más baja que se vende, y suspender. Pasos más pequeños si la dosis es alta. Si no lo tolera: mantener la dosis reducida, o reiniciar con cerca de 75 % de la última dosis tolerada o con la original.',
      criterios_uci: 'Convulsiones, delirium o síntomas intensos al suspender una benzodiacepina: hospital.',
      criterios_tips: 'En las combinaciones fijas, separar los componentes para poder bajar solo uno.',
      criterios_trasplante: 'Revisar cada 2 semanas tras cada cambio y hasta 4 semanas después de suspender. Luego cada mes durante 3 meses y después cada 6 meses.',
      pronostico: 'Bajar la dosis ya es un logro, aunque no se llegue a suspender.',
      algoritmo: ['Acordar el motivo y la meta', 'Elegir un solo fármaco', '¿Riesgo de retirada? Bajar poco a poco', 'Revisar cada 2 semanas', 'Síntomas: mantener la dosis y seguir más lento', 'Suspender y seguir revisando', 'Documentar']
    },
    {
      nombre: 'Carga anticolinérgica', color: '#8a6a2e',
      definicion: 'Suma del efecto anticolinérgico de todos los fármacos. Ninguno parece fuerte por separado; juntos sí lo son.',
      fisiopatologia: 'Al bloquear la acetilcolina se afectan la memoria, la atención, el intestino, la vejiga y la saliva. Con la edad se eliminan más despacio.',
      epidemiologia: 'La exposición acumulada se asocia con más riesgo de caídas, delirium y demencia.',
      factores_riesgo: ['Dos o más anticolinérgicos', 'Demencia o deterioro cognitivo', 'Delirium previo', 'Crecimiento prostático', 'Estreñimiento'],
      clinica: 'Boca seca, estreñimiento, retención de orina, visión borrosa, confusión y somnolencia.',
      criterios_dx: 'Dos o más fármacos con efecto anticolinérgico. Los fuertes: amitriptilina, imipramina, paroxetina, difenhidramina, clorfenamina, hidroxizina, oxibutinina, tolterodina, solifenacina, escopolamina (hioscina), trihexifenidilo, olanzapina, clozapina y ciclobenzaprina.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Delirium por infección, demencia que avanza, estreñimiento por otra causa.',
      tx_medico: 'Vejiga: entrenamiento y ejercicios del piso pélvico. Insomnio: terapia cognitivo-conductual. Alergia nasal: lavado con solución salina.',
      tx_farmacologico: 'Reducir el número al mínimo. Cambios: antihistamínico de segunda generación en vez de clorfenamina; un agonista beta-3 en vez de oxibutinina; un corticoide nasal para la rinitis. En dolor neuropático, un IRSN o un gabapentinoide en vez de amitriptilina, con cautela si hay caídas.',
      criterios_uci: 'Confusión aguda o retención de orina: retirar el fármaco el mismo día.',
      criterios_tips: 'Un anticolinérgico y un anticolinesterásico (donepezilo, rivastigmina) tienen efectos opuestos: si toma los dos, revisar cuál sobra.',
      criterios_trasplante: 'Repetir la suma cada vez que se añada un fármaco, también los de venta libre.',
      pronostico: 'La boca seca y el estreñimiento mejoran al retirarlo. El efecto sobre la memoria a largo plazo es incierto.',
      algoritmo: ['Sumar los anticolinérgicos', '¿Dos o más, o hay demencia?', 'Retirar el menos necesario', 'Sustituir solo si hace falta', 'Revisar memoria, intestino y vejiga']
    },
    {
      nombre: 'Varios sedantes a la vez', color: '#8c2e3a',
      definicion: 'Tres o más fármacos activos en el sistema nervioso central, o parejas de alto riesgo: opioide con benzodiacepina, u opioide con gabapentina o pregabalina.',
      fisiopatologia: 'La sedación se suma y la respiración se deprime. La marcha y los reflejos se vuelven lentos.',
      epidemiologia: 'La recomendación de evitar tres o más tiene evidencia de calidad alta, por caídas y fracturas.',
      factores_riesgo: ['Caídas o fracturas previas', 'Dolor crónico', 'Insomnio', 'Demencia', 'Insuficiencia renal: se acumulan gabapentina, pregabalina y tramadol'],
      clinica: 'Somnolencia, marcha inestable, caídas y confusión. En lo grave, respiración lenta y coma.',
      criterios_dx: 'Contar: antidepresivos (ISRS, IRSN y tricíclicos), antipsicóticos, antiepilépticos con los gabapentinoides, benzodiacepinas, hipnóticos Z, opioides y relajantes musculares. Tres o más: evitar.',
      laboratorio: 'Depuración de creatinina: con menos de 60 mL/min se reducen gabapentina y pregabalina; con menos de 30, tramadol.',
      dx_diferencial: 'Hematoma subdural tras una caída, infección, hipoglucemia, hiponatremia, retención de dióxido de carbono.',
      tx_medico: 'Tratar el dolor con ejercicio, fisioterapia y fármacos tópicos. Tratar el insomnio sin hipnóticos.',
      tx_farmacologico: 'Evitar un opioide con una benzodiacepina: retirar poco a poco el que menos aporte. Opioide con gabapentinoide solo durante un cambio de uno a otro o para bajar el opioide. No suspender de golpe una benzodiacepina ni un antiepiléptico.',
      criterios_uci: 'Somnolencia profunda o respiración lenta con un opioide: urgencia.',
      criterios_tips: 'Las benzodiacepinas de acción corta no son más seguras que las de acción larga para las caídas.',
      criterios_trasplante: 'Pasar de tres a dos ya reduce el riesgo. Revisar la marcha en cada visita.',
      pronostico: 'Mejora al reducir el número. Lo peor es la combinación, no cada fármaco.',
      algoritmo: ['Contar los activos en el SNC', '¿Opioide con benzodiacepina? Actuar hoy', '¿Tres o más? Elegir cuál retirar', 'Ajustar al riñón', 'Bajar poco a poco', 'Revisar marcha y estado de alerta']
    },
    {
      nombre: 'Benzodiacepinas e hipnóticos Z', color: '#5a4e7c',
      definicion: 'Uso de una benzodiacepina, zolpidem, eszopiclona o zaleplón para dormir. A los 65 años o más se ofrece retirarlos, sin importar cuánto tiempo los haya tomado.',
      fisiopatologia: 'El efecto para dormir puede perderse en 4 semanas por cambios en los receptores. El efecto sobre la memoria persiste.',
      epidemiologia: 'Con un plan de retirada, de 60 a 80 % lo logra. Con la atención habitual, de 10 a 20 %.',
      factores_riesgo: ['De que cueste más: dosis alta', 'Uso por años', 'Malestar psicológico', 'Mala salud general'],
      clinica: 'Somnolencia, falta de equilibrio, caídas, fracturas, fallas de memoria, dependencia y accidentes de tránsito.',
      criterios_dx: 'Cualquier duración de uso a los 65 años o más, para insomnio sin otra causa o con la causa ya tratada. No se aplica si hay ansiedad o depresión sin tratar, u otro trastorno del sueño: primero eso.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Lo que quita el sueño: apnea, piernas inquietas, dolor, nicturia, depresión, cafeína, alcohol y otros fármacos.',
      tx_medico: 'Terapia cognitivo-conductual para el insomnio: es la primera línea en el insomnio crónico, también en formato digital. La higiene del sueño sola no basta.',
      tx_farmacologico: '<strong>Benzodiacepina</strong>: bajar de 5 a 10 % cada 2 a 4 semanas, sin pasar de 25 % cada 2 semanas. Con dosis alta por más de un año, empezar con 5 % y seguir cada 6 a 8 semanas. Con síntomas, pausar o dar pasos más pequeños. <strong>Hipnótico Z</strong>: 25 % cada 2 semanas y 12,5 % al final. No hace falta cambiar a diazepam: no reduce los síntomas ni mejora el éxito. Si aún necesita algo para dormir y por poco tiempo: doxepina de 3 a 6 mg, un antagonista de la orexina o ramelteón.',
      criterios_uci: 'Convulsión o delirium tras suspender de golpe una dosis alta: hospital.',
      criterios_tips: 'Sí pueden ser apropiadas en epilepsia, abstinencia de alcohol o de benzodiacepinas, trastorno de conducta del sueño REM, ansiedad generalizada grave y anestesia.',
      criterios_trasplante: 'A los 3 meses pueden dormir algo peor que quien no la dejó. A los 12 meses ya no hay diferencia: conviene decirlo desde el inicio.',
      pronostico: 'Los síntomas de retirada (insomnio, irritabilidad, sudor, molestias digestivas, ansiedad) suelen ser leves y duran de días a unas 4 semanas.',
      algoritmo: ['¿Para qué la toma?', '¿Epilepsia, alcohol o ansiedad grave? No aplicar', 'Tratar la causa del insomnio', 'Explicar y acordar el plan', 'Benzodiacepina: 5 a 10 % cada 2 a 4 semanas', '¿Síntomas? Pausar o ir más lento', 'Terapia cognitivo-conductual']
    },
    {
      nombre: 'Antipsicóticos en demencia o insomnio', color: '#7a3b4f',
      definicion: 'Antipsicótico para la conducta en la demencia o para dormir. Tras 3 meses con los síntomas estables, o sin respuesta, se retira. Para el insomnio no tienen lugar.',
      fisiopatologia: 'Bloquean la dopamina. No actúan sobre deambular, acumular cosas, repetir o vestirse mal: ahí no sirven.',
      epidemiologia: 'En la demencia aumentan el riesgo de muerte de 1,5 a 2 veces y el de evento cerebrovascular cerca de 2 veces.',
      factores_riesgo: ['De recaída al retirar: síntomas intensos al inicio (NPI de 15 o más)', 'Dosis alta para lograr el control', 'Uso prolongado', 'Dolor no tratado'],
      clinica: 'Somnolencia, rigidez, caídas, aumento de peso y pérdida de función.',
      criterios_dx: 'Demencia con síntomas de conducta, tratada 3 meses o más, con síntomas controlados o sin respuesta. O insomnio, con cualquier duración. <strong>No retirar</strong> si es por esquizofrenia, trastorno bipolar u otra psicosis.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Si la agitación vuelve: buscar dolor, estreñimiento, retención de orina, infección, un cambio de rutina u otro fármaco.',
      tx_medico: 'Primera línea, sin fármacos: contacto social, música, actividades con horario, tratar el dolor. Incluir a la familia y al personal en el plan.',
      tx_farmacologico: 'En demencia: 75, 50 y 25 % de la dosis inicial, un escalón cada 2 semanas, y suspender. Si es para dormir y lleva menos de 6 semanas, suspender de una vez; si lleva más, considerar bajarlo antes. Si los síntomas vuelven y hay peligro, reiniciar la dosis mínima e intentar de nuevo a los 3 meses.',
      criterios_uci: 'Peligro real para el paciente u otros, tras fallar las medidas sin fármacos: es la única razón para iniciarlo en la demencia o el delirium.',
      criterios_tips: 'En la enfermedad de Parkinson se evitan todos salvo clozapina, pimavanserina y quetiapina.',
      criterios_trasplante: 'Revisar cada 1 a 2 semanas mientras se baja.',
      pronostico: 'En quien está estable, retirarlo poco a poco no empeora los síntomas frente a continuarlo.',
      algoritmo: ['¿Para qué se inició?', 'Psicosis primaria: no retirar', '¿3 meses estable o sin respuesta?', 'Medidas sin fármacos', '75, 50 y 25 %, cada 2 semanas', 'Si recae: buscar dolor e infección', 'Reiniciar la dosis mínima solo si hay peligro']
    },
    {
      nombre: 'Inhibidores de la bomba de protones', color: '#2e6b6b',
      definicion: 'Omeprazol y similares que se toman por más tiempo del necesario. Se revisan tras 4 semanas de tratamiento, si ya no hay síntomas.',
      fisiopatologia: 'Al retirarlos puede haber más acidez por un tiempo. En la práctica cuesta distinguirla de la enfermedad de fondo.',
      epidemiologia: 'De 40 a 65 % de los pacientes que los toman no tienen una buena razón para hacerlo.',
      factores_riesgo: ['Daños asociados: infección por Clostridioides difficile', 'Neumonía', 'Fracturas y pérdida de hueso', 'Falta de vitamina B12', 'Falta de magnesio'],
      clinica: 'Casi siempre sin síntomas. El paciente suele no recordar por qué lo toma.',
      criterios_dx: 'Se puede retirar: reflujo o esofagitis leve (A o B) ya tratados y sin síntomas, úlcera no complicada ya tratada, Helicobacter erradicado o profilaxis que empezó en terapia intensiva. <strong>No retirar</strong>: esófago de Barrett, esofagitis C o D, úlcera que sangró, hipersecreción o AINE con riesgo de úlcera.',
      laboratorio: 'No hace falta ninguno para retirarlo. Si los síntomas vuelven una y otra vez, buscar Helicobacter pylori.',
      dx_diferencial: 'Acidez de rebote o reflujo que vuelve. Dolor torácico: descartar primero la causa cardiaca.',
      tx_medico: 'Bajar de peso, no cenar en las 2 a 3 horas antes de dormir, elevar la cabecera y evitar lo que lo provoca.',
      tx_farmacologico: 'Bajar la dosis, o suspender y usarlo solo a demanda. Bajar la dosis no aumentó las recaídas; tomarlo a demanda, sí (riesgo relativo 1,71). Para molestias ocasionales: un antiácido o un alginato; por la noche, famotidina, con cautela si hay delirium o la depuración es menor de 50 mL/min.',
      criterios_uci: 'Vómito con sangre, heces negras, dificultad para tragar o pérdida de peso: no retirar, estudiar.',
      criterios_tips: 'Beers pide no pasar de 8 semanas sin un motivo. Los AINE o corticoides orales de uso crónico son un motivo.',
      criterios_trasplante: 'Revisar los síntomas a las 4 y a las 12 semanas.',
      pronostico: 'Muchos quedan con una dosis menor o a demanda.',
      algoritmo: ['¿Por qué lo toma?', 'Barrett, C o D, úlcera que sangró: continuar', '¿AINE con riesgo? Continuar', '4 semanas y sin síntomas: bajar la dosis', 'A demanda o suspender', 'Revisar a las 4 y 12 semanas']
    },
    {
      nombre: 'Antiinflamatorios no esteroideos', color: '#a8562a',
      definicion: 'Uso diario de un AINE oral. Se evita el uso crónico, salvo que nada más funcione y se dé un gastroprotector.',
      fisiopatologia: 'Dañan la mucosa del estómago, retienen sodio, suben la presión y reducen el flujo renal. El riesgo sube con la dosis y el tiempo.',
      epidemiologia: 'Causan úlcera, sangrado o perforación en cerca de 1 % a los 3 a 6 meses y de 2 a 4 % al año.',
      factores_riesgo: ['Más de 75 años', 'Úlcera previa', 'Corticoide', 'Anticoagulante', 'Antiagregante', 'Insuficiencia cardiaca', 'Depuración menor de 30 mL/min'],
      clinica: 'Anemia, heces negras, edema, presión que ya no se controla o creatinina que sube.',
      criterios_dx: 'Evitar: uso crónico sin gastroprotección; depuración menor de 30 mL/min; insuficiencia cardiaca con síntomas; úlcera previa; y el uso pautado, aunque sea breve, junto con un corticoide, un anticoagulante o un antiagregante.',
      laboratorio: 'Creatinina, potasio y biometría hemática en quien lo toma a diario.',
      dx_diferencial: 'Otras causas de anemia o de creatinina alta. No atribuirlas al AINE sin estudiarlas.',
      tx_medico: 'Ejercicio, fisioterapia y calor local. La meta es que la persona haga más, no solo que el número del dolor baje.',
      tx_farmacologico: 'Primero, paracetamol y diclofenaco en gel. Si un AINE oral es imprescindible: poco tiempo y dosis baja. Riesgo moderado de úlcera (1 o 2 factores): añadir un IBP, o usar celecoxib. Riesgo alto (3 o más, o una úlcera complicada): celecoxib más un IBP. Evitar indometacina y ketorolaco. El celecoxib tampoco sirve con insuficiencia cardiaca con síntomas ni con depuración menor de 30 mL/min.',
      criterios_uci: 'Heces negras, vómito con sangre u orina muy escasa: urgencias.',
      criterios_tips: 'El IBP reduce el riesgo de úlcera, pero no lo elimina, y no protege el riñón ni el corazón.',
      criterios_trasplante: 'Al retirar el AINE, preguntar si el IBP y algún antihipertensivo siguen haciendo falta.',
      pronostico: 'La presión y la función renal suelen mejorar al suspenderlo.',
      algoritmo: ['¿Lo toma a diario?', '¿Riñón, corazón, úlcera o anticoagulante? Suspender', 'Paracetamol y gel', 'Si es imprescindible: gastroprotección', 'Presión, creatinina y biometría']
    },
    {
      nombre: 'Fármacos para la glucosa', color: '#8a4a2e',
      definicion: 'Tratamiento de la diabetes más intenso de lo que conviene a una persona mayor, sobre todo con insulina o una sulfonilurea.',
      fisiopatologia: 'El beneficio de un control estricto tarda de 5 a 10 años. La hipoglucemia daña hoy: caídas, fracturas, confusión y muerte.',
      epidemiologia: 'La insulina y las sulfonilureas de acción larga son las que más causan hipoglucemia.',
      factores_riesgo: ['Hipoglucemia previa o que no nota', 'Fragilidad o demencia', 'Insuficiencia renal', 'Insulina, glibenclamida o glimepirida', 'Poca esperanza de vida'],
      clinica: 'En el mayor la hipoglucemia se ve como mareo, debilidad o confusión, más que como sudor y temblor.',
      criterios_dx: 'Bajar el tratamiento si hay hipoglucemia o riesgo de tenerla, efectos adversos, o un beneficio incierto por fragilidad, demencia o poca esperanza de vida. En el frágil se aceptan glucosas de 90 a 216 mg/dL en ayuno y antes de comer, que equivalen a una HbA1c menor de 8,5 % (el tema de Diabetes mellitus usa menor de 8 %, la meta de la ADA).',
      laboratorio: 'Glucosa más seguida 1 a 2 semanas tras cada cambio. La HbA1c tarda meses en moverse. Creatinina para ajustar las dosis.',
      dx_diferencial: 'Confusión por otra causa. Hipoglucemia por una interacción, o por haber suspendido un fármaco que subía la glucosa sin ajustar la insulina.',
      tx_medico: 'Acordar una meta que evite la hipoglucemia y los síntomas de glucosa alta, no una cifra perfecta.',
      tx_farmacologico: 'Primero la sulfonilurea y la insulina prandial: bajar o suspender. Evitar la insulina «por escala» sola. No usar sulfonilureas en primera ni segunda línea; si hay que usar una, de acción corta y no glibenclamida. Alternativas: metformina, inhibidores de SGLT2, agonistas de GLP-1 o inhibidores de DPP-4. Cambios cada 1 a 4 semanas, o de una vez si la HbA1c está bajo la meta o el riesgo es alto.',
      criterios_uci: 'Hipoglucemia grave, o por una sulfonilurea de acción larga: puede repetirse, observar en el hospital.',
      criterios_tips: 'Los inhibidores de SGLT2 se usan con cautela: infecciones genitales, sobre todo en mujeres el primer mes, y cetoacidosis con glucosa casi normal.',
      criterios_trasplante: 'Volver a subir si la glucosa se mantiene por encima de 216 a 270 mg/dL o si hay sed y mucha orina.',
      pronostico: 'En residencias, suspender fármacos no produjo aumentos importantes de la HbA1c, con evidencia muy limitada.',
      algoritmo: ['¿Insulina o sulfonilurea?', '¿Hipoglucemia, fragilidad o demencia?', 'Fijar una meta más laxa', 'Bajar primero lo que causa hipoglucemia', 'Glucosa 1 a 2 semanas', 'Reiniciar si hay síntomas']
    },
    {
      nombre: 'Anticoagulantes, aspirina y corazón', color: '#8c3a34',
      definicion: 'Fármacos cardiovasculares que Beers pide evitar o vigilar. Aquí el error va en dos sentidos: usar el que sangra más, o quitar el que protege.',
      fisiopatologia: 'Con la edad sube el riesgo de sangrado, pero también el de infarto y embolia. Por eso se cambia de fármaco más veces de las que se suspende.',
      epidemiologia: 'La aspirina en prevención primaria no muestra un beneficio neto si se inicia en la vejez.',
      factores_riesgo: ['Sangrado previo', 'Insuficiencia renal', 'AINE, corticoide o ISRS a la vez', 'Peso bajo', 'Caídas al ponerse de pie'],
      clinica: 'Moretones, anemia, mareo al levantarse, pulso lento, náusea o falta de apetito por digoxina.',
      criterios_dx: 'Revisar: aspirina sin enfermedad cardiovascular; warfarina que se va a iniciar; rivaroxabán a largo plazo; digoxina de más de 0,125 mg al día; doxazosina o clonidina para la presión; y nifedipino de liberación inmediata.',
      laboratorio: 'Biometría hemática, creatinina con depuración, potasio e INR si toma warfarina.',
      dx_diferencial: 'Aspirina en prevención <strong>secundaria</strong> (infarto, stent, evento cerebrovascular): esa sí está indicada. No confundirlas.',
      tx_medico: 'Medir la presión sentado y de pie. Corregir lo que haga sangrar antes de quitar un anticoagulante necesario.',
      tx_farmacologico: 'Aspirina en prevención primaria: no iniciar y considerar retirarla. Al iniciar un anticoagulante, preferir uno directo, como apixabán, a la warfarina. Quien lleva años con warfarina y buen control (INR en rango más de 70 % del tiempo) puede seguir. Digoxina: no como primera línea, y no más de 0,125 mg al día.',
      criterios_uci: 'Sangrado mayor, síncope o bradicardia con síntomas: urgencias.',
      criterios_tips: 'No retirar la digoxina sin pensarlo en la insuficiencia cardiaca con fracción de expulsión reducida: algunos empeoran al dejarla.',
      criterios_trasplante: 'Una caída no es, por sí sola, razón para suspender el anticoagulante. Se decide con el riesgo de embolia y de sangrado.',
      pronostico: 'Todos los anticoagulantes directos causan menos hemorragia intracraneal que la warfarina.',
      algoritmo: ['¿Prevención primaria o secundaria?', 'Primaria: retirar la aspirina', '¿Anticoagulante? Revisar cuál y su dosis', 'Quitar AINE y otros que hagan sangrar', 'Presión de pie', 'Biometría y función renal']
    },
    {
      nombre: 'Estatinas en el adulto mayor', color: '#5a6b2e',
      definicion: 'Decidir si continúa una estatina que ya toma y tolera. La edad sola no es motivo para suspenderla.',
      fisiopatologia: 'En prevención primaria, el beneficio tarda unos 2,5 años en verse. Por eso pesa la esperanza de vida.',
      epidemiologia: 'En estudios de observación, suspenderla se asoció con unos 9 eventos cardiovasculares más por cada 1000 personas al año en prevención primaria y 13 en secundaria. La certeza es muy baja.',
      factores_riesgo: ['Para conversar sobre retirarla: fragilidad avanzada', 'Demencia', 'Poca esperanza de vida', 'Muchos medicamentos', 'Que el paciente lo pida'],
      clinica: 'Dolor muscular en algunos. Mucho de lo que se le atribuye es efecto nocebo.',
      criterios_dx: '<strong>Sugerir retirarla</strong> al final de la vida: cuando no sorprendería que muriera en el próximo año. <strong>Sugerir continuarla</strong> en los demás, en prevención primaria o secundaria. La fragilidad sola no obliga a suspender, pero sí a conversarlo.',
      laboratorio: 'No aplica.',
      dx_diferencial: 'Intolerancia real: el dolor cede al bajar o suspender, tras probar al menos dos estatinas.',
      tx_medico: 'Explicar qué gana y qué arriesga con cada opción, y preguntar qué prefiere. La decisión se puede revisar.',
      tx_farmacologico: 'Si se decide retirarla, se suspende: la guía no halló estudios sobre bajar la dosis. Ante molestias musculares: bajar la dosis, hacer una pausa o cambiar de estatina, y ver si mejoran.',
      criterios_uci: 'Dolor muscular intenso con orina oscura: descartar rabdomiólisis (menos de 0,1 %).',
      criterios_tips: 'Suspender no es lo mismo que no iniciar: son decisiones distintas y con pruebas distintas.',
      criterios_trasplante: 'Volver a hablarlo si cambia la salud, el lugar donde vive o lo que prefiere.',
      pronostico: 'Al final de la vida, suspenderla probablemente no cambió la mortalidad a 60 días y quizá mejoró la calidad de vida.',
      algoritmo: ['¿Está al final de la vida? Sugerir retirarla', '¿No? Sugerir continuarla', '¿Fragilidad, demencia o muchas pastillas? Conversarlo', 'Decidir con el paciente', 'Revisar si algo cambia']
    },
    {
      nombre: 'Dosis y función renal', color: '#2e5c7a',
      definicion: 'Fármacos que se evitan o se reducen según la depuración de creatinina. Es el error de dosis más fácil de prevenir.',
      fisiopatologia: 'Con la edad hay menos músculo y menos creatinina en sangre: el valor parece normal con un riñón que filtra poco.',
      epidemiologia: 'En la tabla renal de Beers el corte que más se repite es 30 mL/min.',
      factores_riesgo: ['Más de 80 años', 'Peso bajo', 'Deshidratación o diuréticos', 'AINE', 'Insuficiencia renal conocida'],
      clinica: 'Confusión, somnolencia, sangrado, potasio alto o arritmia sin otra causa.',
      criterios_dx: 'Calcular la depuración con Cockcroft-Gault. Menos de 30 mL/min: evitar nitrofurantoína, dabigatrán, fondaparinux, espironolactona, duloxetina y AINE. Menos de 60: reducir gabapentina y pregabalina, y evitar baclofeno (aquí el corte es la filtración estimada).',
      laboratorio: 'Creatinina y peso actuales. Potasio si toma espironolactona, un IECA, un ARA-II o trimetoprima-sulfametoxazol.',
      dx_diferencial: 'Lesión renal aguda: la creatinina está cambiando y la fórmula no es válida.',
      tx_medico: 'Anotar la depuración junto a la lista de medicamentos y repetirla en cada enfermedad aguda.',
      tx_farmacologico: 'Con menos de 30 mL/min, reducir: ciprofloxacino, enoxaparina, colchicina y tramadol de liberación inmediata. Trimetoprima-sulfametoxazol: reducir de 15 a 29 y evitar por debajo de 15. Rivaroxabán: reducir de 15 a 50 y evitar por debajo de 15. Edoxabán: igual, y evitar también por encima de 95. Levetiracetam: reducir con 80 o menos.',
      criterios_uci: 'Potasio alto con cambios en el electrocardiograma, o encefalopatía por baclofeno: hospital.',
      criterios_tips: 'El apixabán salió de la tabla renal de Beers en 2023: hay datos de seguridad con función renal muy baja.',
      criterios_trasplante: 'Recalcular al menos en cada revisión de la medicación.',
      pronostico: 'La mayoría de estos daños se evita con una cuenta que toma un minuto.',
      algoritmo: ['Creatinina, peso, edad y sexo', 'Cockcroft-Gault', '¿Creatinina estable? Si no, no usar la fórmula', 'Menos de 60: revisar la lista', 'Menos de 30: evitar o reducir', 'Repetir si enferma']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El ingreso y el alta son los momentos de más riesgo y también la mejor oportunidad. Todo fármaco que se inicia en el hospital debe salir con un motivo y una fecha para suspenderlo.',
    parametros: [
      'Al ingreso: lista completa y verificada con la familia o la farmacia',
      'Depuración de creatinina, y repetirla si enferma',
      'Suspender lo que se inició solo para la estancia: IBP de profilaxis, antipsicótico por delirium, hipnóticos',
      'Al alta: lista única, con lo que se inició, se cambió y se retiró, y por qué',
      'Tras cada cambio de dosis: revisión cada 2 semanas, hasta 4 semanas después de suspender',
      'Después: cada mes durante 3 meses y luego cada 6 meses'
    ],
    criterios_uci_general: 'Somnolencia profunda, sangrado, hipoglucemia grave, convulsión o bradicardia con síntomas.',
    criterios_tips_general: 'Entregar por escrito el plan de retirada: dosis de cada semana, qué puede sentir y a quién llamar.',
    criterios_trasplante_general: 'Volver a revisar toda la lista en cada renovación de receta, en cada ingreso y cuando cambien la salud o las prioridades.',
    prevencion: '<strong>Al recetar</strong>: anotar para qué es y cuándo se revisa. <strong>Empezar uno a la vez</strong>, para saber qué causa qué. <strong>Síntoma nuevo</strong>: pensar primero en un fármaco. <strong>Una sola lista</strong>, que lleve siempre consigo. <strong>Venta libre</strong>: preguntar por antigripales, remedios para dormir y antiinflamatorios. <strong>También lo que falta</strong>: buscar tratamientos indicados que nadie ha iniciado.'
  }
};

export const compCites = {
  'Polifarmacia': { definicion: [3], fisiopatologia: [1], epidemiologia: [3], factores_riesgo: [1], criterios_dx: [3], laboratorio: [1], tx_medico: [3], tx_farmacologico: [2, 3], criterios_tips: [3], algoritmo: [3] },
  'Revisión con Beers y STOPP/START': { definicion: [1, 4], fisiopatologia: [1, 4], epidemiologia: [4], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1, 2], tx_farmacologico: [2], criterios_tips: [1], pronostico: [4] },
  'Cascada de prescripción': { epidemiologia: [3], clinica: [1, 2], criterios_dx: [3], tx_farmacologico: [1, 3], criterios_tips: [2] },
  'El plan de retirada': { definicion: [3], epidemiologia: [3], factores_riesgo: [3, 6], clinica: [3], criterios_dx: [3], laboratorio: [8], tx_medico: [3], tx_farmacologico: [3], criterios_uci: [6], criterios_tips: [3], criterios_trasplante: [3], algoritmo: [3] },
  'Carga anticolinérgica': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], tx_medico: [2], tx_farmacologico: [1, 2] },
  'Varios sedantes a la vez': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [2], tx_farmacologico: [1, 6], criterios_tips: [1] },
  'Benzodiacepinas e hipnóticos Z': { definicion: [1, 6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [6], clinica: [1, 6], criterios_dx: [6], dx_diferencial: [2, 6], tx_medico: [2], tx_farmacologico: [2, 6, 11], criterios_uci: [6], criterios_tips: [1], criterios_trasplante: [6], pronostico: [6], algoritmo: [6, 11] },
  'Antipsicóticos en demencia o insomnio': { definicion: [7], fisiopatologia: [7], epidemiologia: [7], factores_riesgo: [7], clinica: [7], criterios_dx: [7], dx_diferencial: [2, 7], tx_medico: [2, 7], tx_farmacologico: [7], criterios_uci: [1, 2], criterios_tips: [1], criterios_trasplante: [7], pronostico: [7], algoritmo: [7] },
  'Inhibidores de la bomba de protones': { definicion: [5], fisiopatologia: [5], epidemiologia: [5], factores_riesgo: [1, 5], criterios_dx: [1, 5], laboratorio: [5], tx_medico: [2, 5], tx_farmacologico: [1, 2, 5], criterios_tips: [1], criterios_trasplante: [5], algoritmo: [1, 5] },
  'Antiinflamatorios no esteroideos': { definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [2], tx_farmacologico: [1, 2, 5], criterios_tips: [1] },
  'Fármacos para la glucosa': { definicion: [8], fisiopatologia: [8], epidemiologia: [1, 8], factores_riesgo: [8], clinica: [8], criterios_dx: [8], laboratorio: [8], dx_diferencial: [8], tx_medico: [8], tx_farmacologico: [1, 2, 8], criterios_tips: [1], criterios_trasplante: [8], pronostico: [8], algoritmo: [8] },
  'Anticoagulantes, aspirina y corazón': { epidemiologia: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1, 2], criterios_tips: [1], pronostico: [1] },
  'Estatinas en el adulto mayor': { definicion: [9], fisiopatologia: [9], epidemiologia: [9], factores_riesgo: [9], clinica: [9], criterios_dx: [9], dx_diferencial: [9], tx_medico: [9], tx_farmacologico: [9], criterios_uci: [9], criterios_tips: [9], criterios_trasplante: [9], pronostico: [9], algoritmo: [9] },
  'Dosis y función renal': { definicion: [1], epidemiologia: [1], criterios_dx: [1, 10], laboratorio: [1, 10], tx_farmacologico: [1], criterios_tips: [1], algoritmo: [1, 10] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Confusión nueva tras empezar un remedio para la gripe o para dormir', p: 'Efecto anticolinérgico', desc: 'Buscar clorfenamina o difenhidramina.' },
  { s: 'Rigidez y lentitud en quien toma metoclopramida', p: 'Parkinsonismo por fármaco', desc: 'Retirarla antes de tratar un Parkinson.' },
  { s: 'Presión que ya no se controla y toma naproxeno a diario', p: 'Cascada de prescripción', desc: 'Suspender el AINE antes de sumar otro antihipertensivo.' },
  { s: 'Confusión a media mañana con glibenclamida', p: 'Hipoglucemia', desc: 'Medir la glucosa. Puede repetirse.' },
  { s: '«Creatinina normal» a los 88 años y 45 kg', p: 'Depuración baja', desc: 'Calcularla antes de dar la dosis.' },
  { s: 'Nadie sabe por qué toma omeprazol', p: 'Fármaco sin indicación', desc: 'Buscar Barrett o sangrado previo; si no, bajarlo.' },
  { s: 'Muy dormido con tramadol, clonazepam y pregabalina', p: 'Suma de sedantes', desc: 'Vigilar la respiración. Actuar hoy.' }
];

export const escalaRefs = {
  'Las cuatro razones para retirar': [3],
  'Sedantes y anticolinérgicos juntos (calculadora disponible)': [1],
  'Fármacos según la función renal (calculadora disponible)': [1, 10],
  'Plan de retirada (calculadora disponible)': [3, 6, 7, 11],
  '¿Sigue haciendo falta el IBP? (calculadora disponible)': [1, 5]
};
export const escalaCalc = {
  'Sedantes y anticolinérgicos juntos (calculadora disponible)': 'cargaSedantes',
  'Fármacos según la función renal (calculadora disponible)': 'farmacosRinonMayor',
  'Plan de retirada (calculadora disponible)': 'planRetirada',
  '¿Sigue haciendo falta el IBP? (calculadora disponible)': 'ibpSeguir'
};

export const compGroups = [
  { title: 'Cómo se hace', items: ['Polifarmacia', 'Revisión con Beers y STOPP/START', 'Cascada de prescripción', 'El plan de retirada'] },
  { title: 'Lo que afecta al cerebro', items: ['Carga anticolinérgica', 'Varios sedantes a la vez', 'Benzodiacepinas e hipnóticos Z', 'Antipsicóticos en demencia o insomnio'] },
  { title: 'Lo que más se receta', items: ['Inhibidores de la bomba de protones', 'Antiinflamatorios no esteroideos', 'Fármacos para la glucosa', 'Anticoagulantes, aspirina y corazón', 'Estatinas en el adulto mayor'] },
  { title: 'Antes de dar la dosis', items: ['Dosis y función renal'] }
];

export const complicacionesIntro = 'Catorce fichas en cuatro grupos. Primero, el método: reconocer la polifarmacia, revisar la lista, detectar cascadas y planear la retirada. Después, los fármacos que afectan al cerebro. Siguen los que más se recetan, con lo que se retira y lo que se conserva. Al final, la función renal, que cambia la dosis de muchos de ellos.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La herramienta principal es la lista completa de lo que la persona toma en realidad. Después, la función renal, y una pregunta por cada fármaco: ¿sigue siendo útil para ella? Beers y STOPP/START ayudan a no olvidar nada, pero la decisión se toma con el paciente.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Cómo revisar' },
  { id: 'clasificacion', label: 'Criterios y escalas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Cinco o más fármacos', color: '#4f5f7a', target: 'definicion' },
  branches: [
    { title: 'Sobra', sub: 'Una de cuatro razones', color: '#8c2e3a', target: 'clasificacion', leaves: [
      { title: 'Riesgo al suspender', sub: 'Bajar poco a poco', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Sin ese riesgo', sub: 'Suspender y revisar', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Sirve', sub: 'Se conserva', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Ajustar', sub: 'Dosis según el riñón', color: '#2e5c7a', target: 'complicaciones' },
      { title: 'Cambiar', sub: 'Por otro más seguro', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: 'Falta', sub: 'Indicado y no lo toma', color: '#5a4e7c', target: 'complicaciones', leaves: [
      { title: 'START', sub: '57 criterios de omisión', color: '#5a4e7c', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 3], laboratorio: [1, 8], no_invasivos: [1, 4] };
export const clasificacionCite = [1, 3];
export const seguimientoCite = [3];
export const figurasDefinicion = ['cuatro-preguntas'];
export const figurasClasificacion = ['escalones-retirada'];

// Las tres figuras son dibujo propio, en 480 de ancho: a 390 px el texto sigue siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const pregunta = (y, k, t, s) => `
  <rect x="6" y="${y}" width="468" height="56" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <circle cx="32" cy="${y + 28}" r="14" fill="${AZUL}"/><text x="32" y="${y + 33}" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">${k}</text>
  <text x="58" y="${y + 24}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="58" y="${y + 43}" font-size="13.5" fill="var(--ink-dim)">${s}</text>`;
const barra = (x, base, pct, t, color) => `
  <rect x="${x}" y="${base - pct * 1.1}" width="54" height="${pct * 1.1}" rx="3" fill="${color}" opacity="0.85"/>
  <text x="${x + 27}" y="${base - pct * 1.1 - 6}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${String(pct).replace('.', ',')} %</text>
  <text x="${x + 27}" y="${base + 17}" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${t}</text>`;
const eslabon = (y, a, b, c) => [a, b, c].map((t, i) => `
  <rect x="${6 + i * 162}" y="${y}" width="144" height="58" rx="7" fill="var(--panel)" stroke="${[ROJO, AMBAR, AZUL][i]}" stroke-width="1.6"/>
  <text x="${78 + i * 162}" y="${y + 25}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${t[0]}</text>
  <text x="${78 + i * 162}" y="${y + 44}" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${t[1]}</text>
  ${i < 2 ? `<path d="M${152 + i * 162} ${y + 29} h12 m-5 -5 l5 5 l-5 5" fill="none" stroke="var(--ink-dim)" stroke-width="1.8"/>` : ''}`).join('');

export const figuras = {
  'cuatro-preguntas': {
    titulo: 'Cuatro preguntas para cada medicamento',
    fuente: 'Quek et al. Guía australiana de deprescripción, 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 362" role="img" aria-labelledby="cp-title cp-desc">
      <title id="cp-title">Cuatro preguntas para cada medicamento</title>
      <desc id="cp-desc">Uno: ¿tiene una indicación clara? Dos: ¿ayuda más de lo que daña? Tres: ¿el síntoma sigue ahí? Cuatro: si es para prevenir, ¿llegará a ver el beneficio? Un solo no lo hace candidato a retirarse. Todo sí: se conserva, con la dosis adecuada.</desc>
      ${pregunta(4, 1, '¿Tiene una indicación clara?', 'No: nadie sabe para qué es, o trata el efecto de otro')}
      ${pregunta(68, 2, '¿Ayuda más de lo que daña?', 'No: caídas, confusión, sangrado o interacciones')}
      ${pregunta(132, 3, '¿El síntoma sigue ahí?', 'No: ya se resolvió y es poco probable que vuelva')}
      ${pregunta(196, 4, 'Si previene, ¿llegará a ver el beneficio?', 'No: el beneficio es incierto o tarda demasiado')}
      <rect x="6" y="268" width="228" height="88" rx="7" fill="var(--panel)" stroke="${ROJO}" stroke-width="1.8"/>
      <text x="22" y="294" font-size="15" font-weight="700" fill="var(--ink)">Un solo «no»</text>
      <text x="22" y="316" font-size="13.5" fill="var(--ink-dim)">Candidato a retirarse:</text>
      <text x="22" y="335" font-size="13.5" fill="var(--ink-dim)">hacer un plan con él</text>
      <rect x="246" y="268" width="228" height="88" rx="7" fill="var(--panel)" stroke="${VERDE}" stroke-width="1.8"/>
      <text x="262" y="294" font-size="15" font-weight="700" fill="var(--ink)">Todo «sí»</text>
      <text x="262" y="316" font-size="13.5" fill="var(--ink-dim)">Se conserva. Ajustar</text>
      <text x="262" y="335" font-size="13.5" fill="var(--ink-dim)">la dosis al riñón</text>
    </svg>`
  },
  'escalones-retirada': {
    titulo: 'Cómo se baja la dosis, por semanas',
    fuente: 'Brunner et al. 2025, Pottie et al. 2018 y Bjerre et al. 2018 (dibujo propio). Son esquemas de partida: se alargan si aparecen síntomas.',
    html: `<svg viewBox="0 0 480 584" role="img" aria-labelledby="er-title er-desc">
      <title id="er-title">Escalones para retirar una benzodiacepina, un hipnótico Z y un antipsicótico</title>
      <desc id="er-desc">Benzodiacepina: bajar de 5 a 10 por ciento cada 2 a 4 semanas. Con pasos de 10 por ciento, la dosis queda en 90, 81, 73 y 66 por ciento, y se sigue así por meses. Hipnótico Z: 75, 50, 25 y 12,5 por ciento, dos semanas cada escalón, y se suspende. Antipsicótico en demencia: 75, 50 y 25 por ciento, dos semanas cada escalón, y se suspende.</desc>
      <text x="6" y="20" font-size="15" font-weight="700" fill="var(--ink)">Benzodiacepina: 5 a 10 % cada 2 a 4 semanas</text>
      <text x="6" y="40" font-size="13" fill="var(--ink-dim)">Ejemplo con pasos de 10 % de la dosis que toma</text>
      ${barra(10, 178, 100, 'Hoy', '#5a4e7c')}${barra(88, 178, 90, 'Paso 1', '#5a4e7c')}${barra(166, 178, 81, 'Paso 2', '#5a4e7c')}${barra(244, 178, 73, 'Paso 3', '#5a4e7c')}${barra(322, 178, 66, 'Paso 4', '#5a4e7c')}
      <line x1="6" y1="178" x2="474" y2="178" stroke="var(--line)"/>
      <text x="430" y="152" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">Seguir</text>
      <text x="430" y="170" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">por meses</text>
      <line x1="6" y1="208" x2="474" y2="208" stroke="var(--line)" stroke-dasharray="3 4"/>
      <text x="6" y="232" font-size="15" font-weight="700" fill="var(--ink)">Hipnótico Z (zolpidem y similares)</text>
      ${barra(10, 368, 100, 'Hoy', '#3d5a73')}${barra(88, 368, 75, 'Sem 1-2', '#3d5a73')}${barra(166, 368, 50, 'Sem 3-4', '#3d5a73')}${barra(244, 368, 25, 'Sem 5-6', '#3d5a73')}${barra(322, 368, 12.5, 'Sem 7-8', '#3d5a73')}
      <line x1="6" y1="368" x2="474" y2="368" stroke="var(--line)"/>
      <text x="430" y="362" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">Suspender</text>
      <line x1="6" y1="398" x2="474" y2="398" stroke="var(--line)" stroke-dasharray="3 4"/>
      <text x="6" y="422" font-size="15" font-weight="700" fill="var(--ink)">Antipsicótico en demencia</text>
      ${barra(10, 558, 100, 'Hoy', '#7a3b4f')}${barra(88, 558, 75, 'Sem 1-2', '#7a3b4f')}${barra(166, 558, 50, 'Sem 3-4', '#7a3b4f')}${barra(244, 558, 25, 'Sem 5-6', '#7a3b4f')}
      <line x1="6" y1="558" x2="474" y2="558" stroke="var(--line)"/>
      <text x="350" y="552" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">Suspender</text>
    </svg>`
  },
  'cascada': {
    titulo: 'Tres cascadas de prescripción',
    fuente: 'Efectos descritos en los criterios de Beers 2023 y sus alternativas de 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="ca-title ca-desc">
      <title id="ca-title">Tres cascadas de prescripción</title>
      <desc id="ca-desc">Un antiinflamatorio sube la presión y se añade un antihipertensivo. La metoclopramida causa rigidez y se añade trihexifenidilo. Un diurético por la noche causa nicturia y se añade oxibutinina. La salida es corregir el primer fármaco.</desc>
      <text x="78" y="18" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Primer fármaco</text>
      <text x="240" y="18" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Síntoma nuevo</text>
      <text x="402" y="18" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Se añade</text>
      ${eslabon(28, ['Naproxeno', 'a diario'], ['Presión alta', 'retiene sodio'], ['Amlodipino', 'otro más'])}
      ${eslabon(100, ['Metoclopramida', 'por meses'], ['Rigidez', 'parece Parkinson'], ['Trihexifenidilo', 'confunde'])}
      ${eslabon(172, ['Diurético', 'por la noche'], ['Nicturia', 'no lo deja dormir'], ['Oxibutinina', 'confunde'])}
      <text x="240" y="256" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">La salida: corregir el primero, no sumar un tercero</text>
    </svg>`
  }
};
