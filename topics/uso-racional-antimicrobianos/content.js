// topics/uso-racional-antimicrobianos/content.js - Uso racional de antimicrobianos y resistencia (Infectología, módulo 139).
// Fuentes, leídas en los pasajes que se citan (los números son los de bibliografia[]):
//   [1] Barlam 2016, IDSA/SHEA: las 28 recomendaciones del programa hospitalario y su tabla 2 de duraciones.
//   [2] Surviving Sepsis 2026: recomendaciones 7 (hemocultivos), 16 a 40 (cuándo empezar, cobertura, infusión, desescalada, duración).
//   [3] Tamma 2024, IDSA: "Suggested approach" de las preguntas 1.1 a 6.1 y la tabla 1 de dosis.
//   [4] Mo 2025: revisión de 315 ensayos de duración, con su tabla por síndrome.
//   [5] Harvey 2023 (BMJ Open) y [6] Harvey 2023 (J Clin Med): criterios de paso a vía oral; de [6], la tabla 5 (consenso final, 24 criterios).
//   [7] BALANCE 2025, solo el resumen. [8] Staicu 2020: etiqueta de alergia a la penicilina.
//   [9] GBD 2021 de resistencia. [10] y [11] Red INVIFAR, México 2020 y 2024. [12] Chansamouth 2024: grupos AWaRe. [13] OMS 2026.
//   [14] Bratzler 2013: profilaxis quirúrgica. [15] ATS 2026: duración en neumonía.
// Lo que el tema resuelve así:
//   - Primera revisión: [6] pide mirar el paso a vía oral desde las 48 horas y luego cada día; [5] encuentra 48 a 72. Se dice "a las 48 a 72 horas".
//   - Neumonía comunitaria: [4] resume 5 días; [15], más nueva, admite de 3 a 4 en la no grave y estable. Van las dos, igual que en `neumonia`.
//   - Aztreonam: [11] dice que no está disponible en México, y con él se cae el esquema preferido contra NDM. Se avisa.
//   - Reactividad cruzada entre penicilinas y cefalosporinas: [8] no da cifra, así que el tema no la da.

export const meta = {
  id: 'uso-racional-antimicrobianos',
  titulo: 'Uso racional de antimicrobianos y resistencia',
  accent: '#5a4a7a'
};

export const definicionText = `<p style="margin:0 0 14px;">Usar bien un antimicrobiano es dar <strong>el fármaco correcto, a la dosis correcta, por la vía correcta y durante el tiempo justo</strong>, y no darlo cuando no hace falta. Protege al paciente de hoy y conserva los fármacos para el de mañana.</p>
<p style="margin:0 0 14px;">La <strong>resistencia</strong> aparece cuando un microorganismo deja de responder al fármaco que lo trataba. En 2021 se asociaron a ella unos 4,71 millones de muertes en el mundo, y 1,14 millones se le atribuyeron de forma directa.</p>
<p style="margin:0;">Todo el tema cabe en cuatro preguntas: ¿hay una infección bacteriana y cuánto puedo esperar? ¿Qué cultivo tomo antes? ¿Qué cubro y qué no? Y a las <strong>48 a 72 horas</strong>: ¿suspendo, reduzco, paso a vía oral o cambio?</p>`;
export const definicionCite = [1, 9, 13];

export const bibliografia = [
  'Barlam TF, Cosgrove SE, Abbo LM, et al. Implementing an antibiotic stewardship program: guidelines by the Infectious Diseases Society of America and the Society for Healthcare Epidemiology of America. Clin Infect Dis. 2016;62(10):e51-e77. doi:10.1093/cid/ciw118',
  'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Intensive Care Med. 2026. doi:10.1007/s00134-026-08361-1',
  'Tamma PD, Heil EL, Justo JA, Mathers AJ, Satlin MJ, Bonomo RA. Infectious Diseases Society of America 2024 guidance on the treatment of antimicrobial-resistant gram-negative infections. Clin Infect Dis. 2024. doi:10.1093/cid/ciae403',
  'Mo Y, et al. Antibiotic duration for common bacterial infections: a systematic review. JAC Antimicrob Resist. 2025. doi:10.1093/jacamr/dlae215',
  'Harvey EJ, McLeod M, De Brún C, Ashiru-Oredope D. Criteria to achieve safe antimicrobial intravenous-to-oral switch in hospitalised adult populations: a systematic rapid review. BMJ Open. 2023;13(7):e068299. doi:10.1136/bmjopen-2022-068299',
  'Harvey EJ, Hand K, et al. Development of national antimicrobial intravenous-to-oral switch criteria and decision aid. J Clin Med. 2023;12(6):2086. doi:10.3390/jcm12062086',
  'BALANCE Investigators, Daneman N, et al. Antibiotic treatment for 7 versus 14 days in patients with bloodstream infections. N Engl J Med. 2025. doi:10.1056/NEJMoa2404991',
  'Staicu ML, Vyles D, Shenoy ES, et al. Penicillin allergy delabeling: a multidisciplinary opportunity. J Allergy Clin Immunol Pract. 2020;8(9):2858-2868.e16. doi:10.1016/j.jaip.2020.04.059',
  'GBD 2021 Antimicrobial Resistance Collaborators. Global burden of bacterial antimicrobial resistance 1990-2021: a systematic analysis with forecasts to 2050. Lancet. 2024. PMID: 39299261',
  'Garza-González E, Bocanegra-Ibarias P, Bobadilla-Del-Valle M, et al. Drug resistance phenotypes and genotypes in Mexico in representative gram-negative species: results from the INVIFAR network. PLoS One. 2021;16(3):e0248614. doi:10.1371/journal.pone.0248614',
  'Colín-Castro CA, López-Jácome LE, et al. The ongoing antibiotic resistance and carbapenemase encoding genotypes surveillance. The first quarter report of the INVIFAR network for 2024. PLoS One. 2025. doi:10.1371/journal.pone.0319441',
  'Chansamouth V, Inlorkham P, et al. Implementing the WHO AWaRe antibiotic book guidance in lower-resource settings: the case of the Lao PDR. JAC Antimicrob Resist. 2024. doi:10.1093/jacamr/dlae004',
  'World Health Organization. Draft updated global action plan on antimicrobial resistance 2026-2036. Seventy-ninth World Health Assembly, A79/5 Add.2. 2026.',
  'Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195-283. doi:10.2146/ajhp120568',
  'Jones BE, Ramirez JA, Oren E, et al. Diagnosis and management of community-acquired pneumonia: an official American Thoracic Society clinical practice guideline. Am J Respir Crit Care Med. 2026.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Se puede esperar e investigar',
      tituloB: 'No se espera',
      compensada: 'Paciente estable, sin choque, con baja probabilidad de infección: se difiere el antibiótico y se vigila de cerca. Si hay sospecha de sepsis pero no es clara, y no hay choque, hay <strong>hasta 3 horas</strong> para una investigación rápida.',
      descompensada: 'Choque séptico posible, probable o confirmado; o sepsis probable aunque no haya choque: antimicrobiano <strong>de inmediato, idealmente en la primera hora</strong>. Los cultivos se toman antes, pero no lo retrasan.'
    },
    laboratorio: [
      { prueba: 'Hemocultivos', utilidad: 'En toda sospecha de sepsis, cuanto antes e idealmente antes del antimicrobiano. En un estudio, la positividad bajó de 31,4 a 19,4 % a los 70 minutos de la primera dosis. El volumen importa: 10 ml por frasco.' },
      { prueba: 'Cultivo del sitio', utilidad: 'Orina, líquido, absceso, tejido o secreción respiratoria, según el foco. Sin cultivo es más difícil reducir el espectro después.' },
      { prueba: 'Antibiograma del paciente', utilidad: 'Buscar los cultivos de los últimos 12 meses y los antibióticos de los últimos 3 meses: orientan la elección empírica.' },
      { prueba: 'Antibiograma acumulado del hospital', utilidad: 'Porcentaje de resistencia por germen. Mejor si está separado por sitio de atención o por grupo de edad: revela diferencias que el global esconde.' },
      { prueba: 'Procalcitonina', utilidad: '<strong>No</strong> para decidir si se empieza. Sí, junto con la clínica, para decidir cuándo suspender si el foco está controlado y la duración es dudosa.' },
      { prueba: 'Pruebas virales rápidas', utilidad: 'En la infección respiratoria ayudan a evitar antibióticos innecesarios.' },
      { prueba: 'Pruebas rápidas en el hemocultivo positivo', utilidad: 'Identifican el germen o su gen de resistencia antes. Sirven si alguien recibe el resultado y ajusta el tratamiento.' }
    ],
    no_invasivos: [
      { metodo: 'Concentraciones del fármaco', interpretacion: 'Aminoglucósidos: con un programa de ajuste. Vancomicina: también. Otros, en casos seleccionados de sepsis.', cutoff: 'Según fármaco' },
      { metodo: 'Interrogatorio de la alergia', interpretacion: 'Qué pasó, cuándo, cuánto tardó, qué tratamiento necesitó y si después toleró amoxicilina.', cutoff: 'A todos' }
    ],
    imagen: [
      { modalidad: 'Imagen dirigida al foco', hallazgos: 'Absceso, obstrucción urinaria o biliar, empiema, perforación o tejido necrótico. Lo que debe drenarse se drena pronto: en la sepsis, idealmente en las 6 horas siguientes al diagnóstico.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La OMS separa los antibióticos en tres grupos (<strong>AWaRe</strong>): <strong>Acceso</strong>, para la mayoría de las infecciones comunes; <strong>Vigilancia</strong>, con más riesgo de seleccionar resistencia; y <strong>Reserva</strong>, para gérmenes multirresistentes. Conviene saber en qué grupo está lo que se receta.',
    escalas: [
      { nombre: '¿Empiezo ya y qué cubro? (calculadora disponible)', componentes: 'Choque · probabilidad de infección · riesgo de multirresistente · riesgo de anaerobios', formula: 'Choque o sepsis probable: primera hora. Sepsis posible sin choque: hasta 3 horas. Probabilidad baja sin choque: diferir y vigilar.', interpretacion: 'Se cubre un multirresistente concreto solo si hay riesgo de ese germen. Lo mismo vale para los anaerobios.' },
      { nombre: '¿Paso a vía oral? (calculadora disponible)', componentes: 'Mejoría · signos vitales · vía digestiva · opción oral · tipo de infección', formula: 'Mejora clínica + temperatura de 36 a 38 °C por 24 horas + signos vitales mejorando + tolera y absorbe + hay un fármaco oral adecuado.', interpretacion: 'Bacteriemia, endocarditis, meningitis, hueso, articulación, empiema, absceso sin drenar y necrosis piden un plan con infectología; no lo prohíben de forma absoluta.' },
      { nombre: 'Duración por síndrome (calculadora disponible)', componentes: 'Síndrome · días ya dados · condiciones', formula: 'Neumonía 5 · cistitis 1, 3 o 5 · pielonefritis 5 a 7 con quinolona · celulitis 5 · abdomen con foco controlado 4 · bacteriemia no complicada 7.', interpretacion: 'Las cifras valen si hay buena respuesta y foco controlado. S. aureus en sangre: al menos 14 días.' },
      { nombre: 'Etiqueta de alergia a la penicilina (calculadora disponible)', componentes: 'Qué pasó · gravedad · tolerancia posterior', formula: 'Toleró amoxicilina después, o solo náusea o dolor de cabeza: se retira la etiqueta. Reacción cutánea grave o de órgano: no se vuelve a exponer.', interpretacion: 'Menos de 10 % de las etiquetas se confirma.' },
      { nombre: 'Gramnegativo resistente: qué usar (calculadora disponible)', componentes: 'Germen o mecanismo · sitio de la infección', formula: 'BLEE fuera de la orina: carbapenémico. AmpC: cefepima. NDM: ceftazidima-avibactam con aztreonam, o cefiderocol.', interpretacion: 'Tratamiento dirigido, con sensibilidad demostrada. No sirve para elegir el esquema empírico.' }
    ]
  },
  complicaciones: [
    {
      nombre: '¿Empezar ahora o investigar?', color: '#8c2e3a',
      definicion: 'La primera decisión no es qué antibiótico, sino si hace falta y con qué prisa. La marcan dos cosas: el choque y la probabilidad de infección.',
      fisiopatologia: 'En la sepsis verdadera el retraso cuesta vidas. Fuera de ella, un antibiótico innecesario solo suma daño: toxicidad, C. difficile y selección de resistencia.',
      factores_riesgo: ['Hipotensión o lactato elevado', 'Foco evidente con disfunción de órgano', 'Inmunodepresión', 'Edad avanzada: cuadros poco claros'],
      clinica: 'Fiebre, leucocitosis o una proteína C reactiva alta no equivalen a infección bacteriana. Un virus, una trombosis, un fármaco o una pancreatitis pueden dar lo mismo.',
      criterios_dx: '<strong>Choque</strong>, con infección posible, probable o confirmada: primera hora. <strong>Sepsis probable o confirmada sin choque</strong>: primera hora. <strong>Sepsis posible sin choque</strong>: investigación rápida y, si la duda persiste, antes de 3 horas. <strong>Probabilidad baja sin choque</strong>: diferir y vigilar.',
      laboratorio: 'Hemocultivos y cultivo del foco antes de la primera dosis. No usar procalcitonina para decidir si se empieza.',
      dx_diferencial: 'Embolia pulmonar, insuficiencia cardiaca, pancreatitis, reacción a fármacos, crisis suprarrenal, infección viral.',
      tx_medico: 'Buscar el foco y controlarlo, idealmente en 6 horas cuando hay sepsis. Volver a valorar al paciente en el que se decidió esperar, con hora fijada.',
      tx_farmacologico: 'Esquema empírico según el foco, el riesgo de resistencia y el antibiograma local. Anotar desde la primera dosis: <strong>indicación, fecha de revisión y duración prevista</strong>.',
      criterios_uci: 'Hipotensión, lactato en ascenso o disfunción de órgano: el antibiótico no espera a la imagen.',
      criterios_tips: 'Diferir no es olvidar: es una decisión que exige volver a la cama del paciente.',
      criterios_trasplante: 'Si aparece otra causa que lo explique, suspender el antibiótico el mismo día.',
      algoritmo: ['¿Hay choque?', 'Sí: cultivos y antimicrobiano en la primera hora', 'No: ¿qué tan probable es la infección?', 'Probable: primera hora', 'Posible: investigar, máximo 3 horas', 'Baja: diferir y vigilar']
    },
    {
      nombre: 'Cultivos antes de tratar', color: '#2e5c7a',
      definicion: 'Tomar la muestra correcta antes de la primera dosis. Es lo que permite reducir el espectro dos días después.',
      fisiopatologia: 'El antibiótico esteriliza la muestra en poco tiempo. En pacientes con sepsis e hipotensión o lactato alto, la positividad del hemocultivo bajó de 31,4 a 19,4 % con una mediana de 70 minutos tras la dosis.',
      epidemiologia: 'En la sepsis se identifica un germen en 60 a 70 % de los casos, pero el hemocultivo es positivo solo en 10 a 20 %. En el choque séptico la probabilidad de bacteriemia llega a 50 % o más.',
      clinica: 'Un cultivo positivo no siempre es infección. Orina con bacterias sin síntomas, secreción traqueal colonizada o un hemocultivo contaminado llevan a tratar de más.',
      criterios_dx: 'Distinguir <strong>colonización de infección</strong> antes de tratar: ¿hay síntomas o signos del sitio de donde salió la muestra? Es clave con <em>Acinetobacter</em>, <em>Pseudomonas</em> y <em>Stenotrophomonas</em> en la vía respiratoria.',
      laboratorio: 'Hemocultivos: 10 ml por frasco, con técnica limpia, en general de dos sitios. Una guía alemana de 2025 propone un solo sitio con buen volumen. El frasco anaerobio y el número de tomas se individualizan.',
      dx_diferencial: 'Contaminación, colonización, infección verdadera.',
      tx_medico: 'No pedir urocultivo sin síntomas. La bacteriuria asintomática se busca y se trata en el embarazo y antes de cirugía urológica con sangrado de mucosa; el detalle está en el tema de infección urinaria.',
      tx_farmacologico: 'Una colonización no se trata con antibiótico sistémico.',
      criterios_uci: 'Con choque, si el cultivo tarda, se da el antimicrobiano primero.',
      criterios_tips: 'Escribir en la solicitud el foco sospechado y el antibiótico previo.',
      criterios_trasplante: 'Revisar los cultivos a las 48 horas y otra vez al resultado final.',
      algoritmo: ['Sospecha de infección', 'Muestra del foco y hemocultivos', 'Primera dosis', 'Resultado: ¿concuerda con la clínica?', 'No concuerda: colonización o contaminación', 'Concuerda: dirigir el tratamiento']
    },
    {
      nombre: 'Elegir el esquema empírico', color: '#5a4a7a',
      definicion: 'Cubrir los gérmenes probables del foco en ese paciente y en ese hospital, no todos los posibles.',
      fisiopatologia: 'Cada antibiótico elimina la flora sensible y deja lugar a la resistente. Por eso la exposición previa es una pista de lo que se va a encontrar.',
      epidemiologia: 'México, red INVIFAR 2024 (muestra voluntaria de laboratorios): en sangre, 71,5 % de <em>E. coli</em> y 52,3 % de <em>K. pneumoniae</em> producían BLEE; 15 % de <em>S. aureus</em> era resistente a meticilina. En la consulta externa, 38,1 % de <em>E. coli</em> tenía BLEE.',
      factores_riesgo: ['Colonización por el multirresistente en el último año', 'Infección por él en el último año', 'Antibiótico de amplio espectro prolongado', 'Estancia prolongada en una unidad donde es frecuente'],
      clinica: 'Preguntar siempre: antibióticos en los últimos 3 meses, cultivos en los últimos 12, hospitalizaciones, sondas o catéteres y viajes.',
      criterios_dx: '<strong>Riesgo alto de un multirresistente concreto</strong>: cubrirlo. <strong>Riesgo bajo</strong>: no cubrirlo. <strong>Anaerobios</strong>: solo con foco abdominal, ginecológico u obstétrico profundo, necrosis de tejidos blandos, cabeza y cuello, absceso cerebral o empiema.',
      laboratorio: 'Cultivos previos del paciente y antibiograma acumulado del servicio. Si está separado por unidad o por edad, es más útil.',
      tx_medico: 'Elegir el espectro más estrecho que cubra lo probable. Buscar el grupo AWaRe: preferir <strong>Acceso</strong> cuando sirve, justificar <strong>Vigilancia</strong> y consultar antes de usar <strong>Reserva</strong>.',
      tx_farmacologico: 'Acceso: cefazolina, clindamicina, nitrofurantoína, trimetoprima-sulfametoxazol. Vigilancia: cefuroxima, piperacilina-tazobactam, vancomicina. Reserva: ceftazidima-avibactam, cefiderocol, colistina, linezolid, tigeciclina. En sepsis sin riesgo especial no se añade antifúngico empírico.',
      criterios_uci: 'Cuanto más grave, menos margen para fallar: el riesgo de no cubrir pesa más en el choque.',
      criterios_tips: 'Piperacilina-tazobactam y los carbapenémicos ya cubren anaerobios: sumar metronidazol suele sobrar.',
      criterios_trasplante: 'Fecha y hora de la revisión, escrita en la nota de ingreso.',
      algoritmo: ['Foco probable', 'Gérmenes habituales de ese foco', '¿Riesgo de multirresistente?', '¿Riesgo de anaerobios?', 'Alergias, riñón e interacciones', 'Esquema más estrecho que los cubra']
    },
    {
      nombre: 'Alergia a la penicilina: ¿es cierta?', color: '#a8562a',
      definicion: 'Una etiqueta en el expediente que casi nunca se comprueba y que empuja hacia antibióticos peores.',
      fisiopatologia: 'La reacción inmediata depende de IgE. Muchas etiquetas son otra cosa: náusea, un exantema por el virus que se estaba tratando, o un recuerdo de la infancia.',
      epidemiologia: 'La refieren de 10 a 15 % de los hospitalizados. Al estudiarla, se confirma en menos de 10 %. Quien lleva la etiqueta tiene más <em>C. difficile</em>, más <em>S. aureus</em> resistente a meticilina y más enterococo resistente a vancomicina.',
      clinica: 'Preguntar qué pasó, a los cuántos minutos o días, hace cuántos años, si hubo que ir a urgencias y si después tomó amoxicilina sin problema.',
      criterios_dx: '<strong>Se retira por historia</strong>: toleró una penicilina después, o solo tuvo síntomas no inmunológicos (náusea, dolor de cabeza, cansancio). <strong>Se prueba</strong>: reacción leve, antigua o desconocida, con provocación oral; sospecha de IgE, con prueba cutánea. <strong>No se vuelve a exponer</strong>: Stevens-Johnson, DRESS, anemia hemolítica, daño hepático o renal.',
      laboratorio: 'Prueba cutánea a la penicilina: valor predictivo negativo de 97 a 100 %. La provocación da una dosis completa en 1 o 2 pasos, con vigilancia.',
      dx_diferencial: 'Efecto adverso, exantema viral, exantema por amoxicilina en la mononucleosis.',
      tx_medico: 'Corregir la etiqueta en el expediente, y explicarlo y dejarlo por escrito al paciente. Si no, vuelve a aparecer.',
      tx_farmacologico: 'Si la penicilina es imprescindible y la alergia inmediata es real: <strong>desensibilización</strong>, unas 10 dosis crecientes cada 15 a 30 minutos, en un sitio con vigilancia. Es temporal: se pierde al suspender el fármaco.',
      criterios_uci: 'La provocación y la desensibilización se hacen donde se pueda tratar una anafilaxia.',
      criterios_tips: 'Una reacción cutánea grave no se resuelve con desensibilización: el fármaco queda prohibido.',
      criterios_trasplante: 'Alergología, sobre todo si se esperan muchos antibióticos: cáncer, trasplante o cirugía.',
      algoritmo: ['¿Qué pasó exactamente?', '¿Piel grave u órgano dañado? No reexponer', '¿Toleró amoxicilina después? Retirar', '¿Solo náusea o cefalea? Retirar', '¿Leve o dudosa? Provocación', '¿Sugiere IgE? Prueba cutánea']
    },
    {
      nombre: 'Dosis y forma de administración', color: '#2e5c7a',
      definicion: 'El mismo fármaco cura o fracasa según cuánto se dé y cómo se infunda.',
      fisiopatologia: 'Los betalactámicos dependen del <strong>tiempo</strong> por encima de la concentración inhibitoria: conviene una infusión larga. Los aminoglucósidos dependen del <strong>pico</strong>: conviene una dosis alta y espaciada.',
      factores_riesgo: ['Sepsis: cambian el volumen y la eliminación', 'Depuración renal aumentada', 'Lesión renal aguda', 'Albúmina baja', 'Obesidad', 'Terapia de reemplazo renal'],
      clinica: 'Pensar en dosis insuficiente si el germen es sensible, el foco está controlado y el paciente no mejora. Pensar en exceso si hay confusión, mioclonías o crisis con un betalactámico.',
      criterios_dx: 'Antes de decir «falló el antibiótico», revisar: dosis, intervalo, peso, función renal, vía, interacciones y foco sin drenar.',
      laboratorio: 'Concentraciones de aminoglucósidos y de vancomicina con un programa de ajuste. En la sepsis, medir otros fármacos solo en casos seleccionados. Creatinina seriada.',
      tx_medico: 'No reducir por riñón la <strong>primera dosis</strong>: la carga depende del volumen, no de la eliminación.',
      tx_farmacologico: 'En sepsis y choque: dosis de carga y después <strong>infusión prolongada</strong> de betalactámicos. Ejemplos contra gérmenes resistentes, con riñón normal: cefepima 2 g cada 8 horas en 3 horas; meropenem 2 g cada 8 horas en 3 horas. En la pielonefritis, si se usa un aminoglucósido: amikacina 15 mg/kg o gentamicina 7 mg/kg, y después según concentraciones.',
      criterios_uci: 'La función renal del paciente crítico cambia de un día a otro. La dosis también.',
      criterios_tips: 'Ertapenem no es buena opción en el paciente crítico o con albúmina menor de 2,5 g/dL: preferir meropenem o imipenem.',
      criterios_trasplante: 'Recalcular la dosis con cada creatinina nueva y al salir de la fase aguda.',
      algoritmo: ['Carga completa', 'Betalactámico: infusión prolongada', 'Aminoglucósido: una dosis alta espaciada', 'Mantenimiento según el riñón de hoy', 'Concentraciones si el fármaco lo pide']
    },
    {
      nombre: 'La revisión de las 48 a 72 horas', color: '#5a4a7a', figura: 'tiempo-antibiotico',
      definicion: 'Una pausa programada para volver a decidir con datos: clínica, cultivos, imagen y diagnóstico final.',
      fisiopatologia: 'El esquema inicial es amplio porque no se sabe el germen. Cuando se sabe, mantenerlo amplio solo añade daño.',
      factores_riesgo: ['Cultivo no tomado o no revisado', 'Cambio de equipo o de servicio', 'Miedo a reducir en quien va bien', 'Indicación sin fecha de fin'],
      clinica: '¿Mejora la fiebre, la presión y la función de los órganos? ¿Sigue siendo una infección bacteriana el diagnóstico más probable?',
      criterios_dx: 'Cinco salidas: <strong>suspender</strong> (otro diagnóstico), <strong>reducir</strong> (germen conocido, o cultivos negativos y mejoría), <strong>pasar a vía oral</strong>, <strong>continuar</strong> con fecha de fin, o <strong>ampliar</strong> (empeora: buscar foco, resistencia o dosis baja).',
      laboratorio: 'Resultado del cultivo con sensibilidades. Con cultivos finales negativos también se sugiere reducir.',
      dx_diferencial: 'Si no mejora: foco sin drenar, germen no cubierto, dosis insuficiente, fiebre por fármaco, infección nueva, diagnóstico equivocado.',
      tx_medico: 'Escribir la decisión en la nota. Retirar primero lo que ya no tiene indicación: el segundo gramnegativo, la vancomicina sin germen que la necesite, el anaerobicida sin foco.',
      tx_farmacologico: 'Reducir es quitar fármacos o estrechar el espectro. Ejemplo: <em>E. coli</em> sensible a ceftriaxona en un paciente que recibía meropenem: cambiar a ceftriaxona.',
      criterios_uci: 'En la sepsis la guía recomienda reducir al tener germen y sensibilidades (recomendación fuerte).',
      criterios_tips: 'Que el paciente mejore no es motivo para seguir igual: es la mejor ocasión para reducir.',
      criterios_trasplante: 'Repetir la pregunta cada día.',
      algoritmo: ['48 a 72 horas', '¿Sigue pareciendo infección bacteriana?', 'No: suspender', 'Sí: ¿hay germen?', 'Estrechar', '¿Puede tomar vía oral?', 'Fijar fecha de fin']
    },
    {
      nombre: 'Paso de vía intravenosa a oral', color: '#3f6b52',
      definicion: 'Cambiar a un fármaco oral en cuanto el paciente mejora y absorbe. No es un tratamiento menor.',
      fisiopatologia: 'Algunos fármacos se absorben casi por completo: clindamicina, linezolid y metronidazol pasan de 90 % de biodisponibilidad. Con ellos la vena no aporta más.',
      epidemiologia: 'En una encuesta británica, los frenos más citados fueron la falta de tiempo para revisar (40 %) y la falta de acuerdo del médico responsable (39 %).',
      factores_riesgo: ['Catéter venoso: infección y flebitis', 'Más días de hospital', 'Menos movilidad', 'Más carga de enfermería y más costo'],
      clinica: 'Signos de infección en mejoría, sin vómito en las últimas 24 horas y con deglución segura o sonda enteral.',
      criterios_dx: 'Consenso británico: mejoría clínica; temperatura de 36 a 38 °C durante 24 horas; signos vitales mejorando; tubo digestivo que funciona y absorbe; fármaco oral adecuado, sin interacción ni alergia; y sin dudas de adherencia.',
      laboratorio: 'Leucocitos hacia lo normal y proteína C reactiva en descenso. No hace falta que se normalicen, y los corticoides los alteran.',
      tx_medico: 'Valorarlo desde las 48 horas y repetirlo cada día. Enfermería y farmacia pueden avisar de quién ya cumple.',
      tx_farmacologico: 'Con cultivo: un oral al que el germen sea sensible. Requieren un <strong>plan con infectología</strong>: bacteriemia, endocarditis, meningitis, osteomielitis, artritis séptica, empiema, absceso sin drenar e infección necrosante.',
      criterios_uci: 'Vómito, íleo, malabsorción o inestabilidad: mantener la vía intravenosa y volver a mirar mañana.',
      criterios_tips: 'La lista de infecciones especiales no prohíbe la vía oral. En endocarditis y en hueso hay ensayos con paso temprano en pacientes seleccionados.',
      criterios_trasplante: 'Quitar el catéter venoso si ya no se usa.',
      algoritmo: ['¿Mejora?', '¿36 a 38 °C por 24 horas?', '¿Traga, absorbe y no vomita?', '¿Hay fármaco oral útil?', '¿Infección especial? Infectología', 'Cambiar hoy']
    },
    {
      nombre: 'Duración: la más corta que funciona', color: '#3f6b52', figura: 'duraciones',
      definicion: 'Se cuenta desde el primer día de tratamiento activo o desde que se controló el foco. La fecha de fin se escribe al inicio.',
      fisiopatologia: 'La exposición prolongada favorece la resistencia, la toxicidad y <em>C. difficile</em>. Más días no protegen más.',
      epidemiologia: 'En una revisión de 315 ensayos, 85 % concluyó que el curso corto no era inferior. En la bacteriemia, BALANCE (3608 pacientes) comparó 7 con 14 días: mortalidad a 90 días de 14,5 y 16,1 %.',
      factores_riesgo: ['Alargan: foco sin controlar', 'Material protésico', 'Inmunodepresión grave', '<em>S. aureus</em> en sangre', 'Respuesta lenta'],
      clinica: 'Decidir por la respuesta del paciente, no por completar una caja. Tos o cansancio residuales no son infección activa.',
      criterios_dx: '<strong>Neumonía comunitaria</strong>: 5 días; en la no grave y estable, se admite 3 o 4. <strong>Neumonía por ventilador</strong>: 7. <strong>Celulitis</strong>: 5. <strong>Abdomen con foco controlado</strong>: 4. <strong>Pielonefritis</strong>: 5 a 7 con quinolona, 14 con trimetoprima-sulfametoxazol. <strong>Cistitis en la mujer</strong>: nitrofurantoína 5, trimetoprima-sulfametoxazol 3, fosfomicina una dosis. <strong>Exacerbación de EPOC</strong>: 5.',
      laboratorio: 'Procalcitonina con la clínica si la duración es dudosa: en la neumonía por ventilador redujo de 13 a 11 días. En la bacteriemia por <em>S. aureus</em>, hemocultivos de control a los 2 a 4 días.',
      tx_medico: 'Un germen resistente no pide más días que uno sensible: la duración depende del sitio y de la respuesta.',
      tx_farmacologico: '<strong>Más largos</strong>: <em>S. aureus</em> en sangre no complicado, al menos 14 días; complicado, 4 a 6 semanas. Meningitis: meningococo 7, neumococo 10 a 14, <em>Listeria</em> 21 o más. Osteomielitis vertebral: 6 semanas. Bacteriemia por enterobacterias no complicada: 7.',
      criterios_uci: 'BALANCE excluyó inmunodepresión grave, focos que piden tratamiento prolongado y <em>S. aureus</em>. Ahí no se aplica.',
      criterios_tips: 'El curso corto no sirve en todo: en la prótesis articular infectada, 6 semanas fue peor que 12.',
      criterios_trasplante: 'Al alta: indicar cuántos días faltan, no solo el nombre del antibiótico.',
      algoritmo: ['Síndrome', '¿Foco controlado?', '¿Buena respuesta en 2 a 3 días?', 'Sí: duración corta', 'No: buscar la causa antes de alargar']
    },
    {
      nombre: 'Profilaxis quirúrgica', color: '#8a6a2e',
      definicion: 'Una dosis antes de cortar para que haya fármaco en el tejido durante la cirugía. No trata una infección.',
      fisiopatologia: 'Lo que protege es la concentración en el tejido entre la incisión y el cierre. Después del cierre no se ha visto beneficio en la mayoría de las cirugías.',
      factores_riesgo: ['Cirugía larga', 'Sangrado abundante', 'Obesidad', 'Dosis fuera de tiempo'],
      clinica: 'Está indicada según el tipo de cirugía. Un drenaje o un catéter que se queda no justifica continuar.',
      criterios_dx: 'Cuatro datos: <strong>fármaco</strong>, <strong>hora</strong> (en los 60 minutos previos a la incisión; vancomicina y quinolonas, dentro de los 120), <strong>dosis por peso</strong> y <strong>fin</strong> (dosis única o menos de 24 horas).',
      laboratorio: 'No aplica.',
      tx_medico: 'Lista de verificación en el quirófano. Confirmar si la alergia a la penicilina es real: los sustitutos se asocian a más infección de la herida.',
      tx_farmacologico: 'Cefazolina 2 g, o 3 g con 120 kg o más. Repetir a las 4 horas si la cirugía sigue, o si hay sangrado excesivo.',
      criterios_tips: 'Si encuentras una infección durante la cirugía, ya no es profilaxis: es tratamiento, con su propia duración.',
      criterios_trasplante: 'Al salir del quirófano, revisar que no quede una indicación abierta.',
      algoritmo: ['¿Esta cirugía la necesita?', 'Cefazolina por peso', 'En la hora previa', 'Repetir a las 4 horas', 'Suspender al terminar o antes de 24 horas']
    },
    {
      nombre: 'Enterobacterias con BLEE', color: '#a8562a', figura: 'mapa-resistencia',
      definicion: 'Betalactamasas de espectro extendido: inactivan la mayoría de las penicilinas, las cefalosporinas y el aztreonam. Respetan los carbapenémicos.',
      fisiopatologia: 'El gen viaja en plásmidos junto con otros. Por eso suele haber resistencia añadida a quinolonas, aminoglucósidos y trimetoprima-sulfametoxazol.',
      epidemiologia: 'Sobre todo <em>E. coli</em>, <em>Klebsiella</em> y <em>Proteus mirabilis</em>. En México predomina CTX-M-15, y ya es frecuente en la comunidad.',
      factores_riesgo: ['Aislamiento previo con BLEE', 'Antibióticos en los últimos 3 meses', 'Hospitalización prolongada', 'Sonda urinaria'],
      clinica: 'La infección es igual a la de un germen sensible. La sospecha nace del antecedente o de la falta de respuesta.',
      criterios_dx: 'Resistencia a ceftriaxona, con concentración inhibitoria de 2 µg/mL o más, en <em>E. coli</em>, <em>Klebsiella pneumoniae</em>, <em>K. oxytoca</em> o <em>P. mirabilis</em>. Es una señal indirecta, con falsos positivos.',
      laboratorio: 'Antibiograma con opciones orales. «Sensible a piperacilina-tazobactam» no es fiable aquí.',
      tx_medico: 'Si la cistitis mejoró con un fármaco que resultó inactivo, no hace falta cambiarlo ni alargarlo.',
      tx_farmacologico: '<strong>Cistitis</strong>: nitrofurantoína o trimetoprima-sulfametoxazol. <strong>Pielonefritis</strong>: trimetoprima-sulfametoxazol, ciprofloxacino o levofloxacino si es sensible; si no, carbapenémico. <strong>Fuera de la orina</strong>: meropenem, imipenem o ertapenem; en el crítico o con albúmina baja, meropenem o imipenem. Después, paso a oral si es sensible.',
      criterios_uci: 'Fuera de la orina no usar piperacilina-tazobactam ni cefepima, aunque el antibiograma diga sensible.',
      criterios_tips: 'Nitrofurantoína y fosfomicina oral son para la vejiga. No tratan el riñón ni la sangre.',
      criterios_trasplante: 'Anotar el aislamiento en el expediente: cuenta para el tratamiento empírico durante un año.',
      algoritmo: ['Resistente a ceftriaxona', '¿Colonización o infección?', 'Cistitis: nitrofurantoína', 'Riñón: oral si es sensible', 'Otro sitio: carbapenémico', 'Mejora: paso a oral']
    },
    {
      nombre: 'AmpC inducible', color: '#8a6a2e',
      definicion: 'Enterobacterias que traen el gen de una cefalosporinasa y pueden producirla en exceso durante el tratamiento.',
      fisiopatologia: 'El informe inicial dice «sensible a ceftriaxona». Con el fármaco, el germen sube la producción de la enzima y el tratamiento falla días después.',
      epidemiologia: 'Riesgo clínico moderado en tres: <em>Enterobacter cloacae</em>, <em>Klebsiella aerogenes</em> y <em>Citrobacter freundii</em>. En <em>Serratia</em> el riesgo es bajo.',
      clinica: 'Mejoría inicial y recaída con ceftriaxona en una bacteriemia, un absceso o una neumonía.',
      criterios_dx: 'Lo da la <strong>especie</strong>, no el antibiograma: con cualquiera de esas tres en una infección invasiva, evitar ceftriaxona aunque salga sensible.',
      laboratorio: 'Identificación de la especie. Las siglas clásicas, como SPACE o SPICE, juntan gérmenes de riesgo muy distinto.',
      tx_medico: 'Controlar el foco: a mayor carga bacteriana, más oportunidad de que aparezca la resistencia.',
      tx_farmacologico: '<strong>Cefepima</strong>, 2 g cada 8 horas en infusión de 3 horas, con riñón normal. No usar ceftriaxona, ceftazidima ni piperacilina-tazobactam en infecciones invasivas. En la <strong>cistitis</strong> no complicada, ceftriaxona es razonable si es sensible.',
      criterios_tips: 'Los inhibidores nuevos (ceftazidima-avibactam y similares) se guardan para la resistencia a carbapenémicos.',
      criterios_trasplante: 'Si recae, repetir cultivo y sensibilidades antes de cambiar.',
      algoritmo: ['¿Qué especie es?', 'E. cloacae, K. aerogenes, C. freundii', '¿Cistitis? Ceftriaxona si es sensible', '¿Invasiva? Cefepima', 'Controlar el foco']
    },
    {
      nombre: 'Enterobacterias resistentes a carbapenémicos', color: '#8c2e3a',
      definicion: 'Resistentes al menos a un carbapenémico, o productoras de carbapenemasa. Saber <strong>cuál</strong> enzima decide el tratamiento.',
      fisiopatologia: 'Dos caminos. Con carbapenemasa: KPC, metalobetalactamasas (NDM, VIM, IMP) u OXA-48. Sin ella: otra betalactamasa más pérdida de porinas.',
      epidemiologia: 'En México la carbapenemasa más frecuente es <strong>NDM</strong>: 81,5 % de las enterobacterias estudiadas en 2020 y 59 % de <em>E. coli</em> en 2024. KPC, la dominante en Estados Unidos, es poco común aquí.',
      factores_riesgo: ['Colonización o infección previa', 'Carbapenémico reciente', 'Terapia intensiva', 'Estancia prolongada'],
      clinica: 'Bacteriemia, neumonía asociada a ventilador, infección urinaria o abdominal en un paciente hospitalizado.',
      criterios_dx: 'Resistencia a ertapenem, meropenem o imipenem en una enterobacteria. Pedir al laboratorio la <strong>prueba de carbapenemasa</strong> antes de elegir.',
      laboratorio: 'Prueba fenotípica o molecular (KPC, NDM, VIM, IMP, OXA-48) y sensibilidad a los inhibidores nuevos.',
      tx_medico: 'Precauciones de contacto y aviso a control de infecciones. Consulta con infectología.',
      tx_farmacologico: '<strong>KPC</strong>: meropenem-vaborbactam, ceftazidima-avibactam o imipenem-relebactam. <strong>NDM</strong>: ceftazidima-avibactam <strong>con</strong> aztreonam, o cefiderocol. <strong>OXA-48</strong>: ceftazidima-avibactam. <strong>Sin carbapenemasa y sensible a meropenem</strong>: meropenem en infusión prolongada. La colistina no se sugiere, salvo como alternativa en la cistitis.',
      criterios_uci: 'Ceftazidima-avibactam sola no sirve contra NDM: el avibactam no la inhibe.',
      criterios_tips: 'El informe mexicano de 2024 señala que el aztreonam no está disponible en el país. Confirmar con farmacia qué hay antes de prometer un esquema.',
      criterios_trasplante: 'Con un betalactámico activo confirmado, no se sugiere añadir un segundo fármaco.',
      pronostico: 'Depende de la gravedad, del foco y de cuánto tarda en llegar un fármaco activo.',
      algoritmo: ['Resistente a un carbapenémico', '¿Infección o colonización?', 'Prueba de carbapenemasa', 'KPC, NDM u OXA-48', 'Fármaco según la enzima', 'Aislamiento de contacto']
    },
    {
      nombre: 'Pseudomonas, Acinetobacter y Stenotrophomonas', color: '#8c2e3a',
      definicion: 'No fermentadores de hospital, con resistencia propia y adquirida. Colonizan con facilidad y no siempre causan la enfermedad.',
      fisiopatologia: '<em>Pseudomonas</em> suma mecanismos: pierde porinas, expulsa el fármaco con bombas y produce betalactamasas. <em>Acinetobacter</em> usa sobre todo carbapenemasas tipo OXA (en México, OXA-24).',
      epidemiologia: 'INVIFAR 2024: 67,9 % de <em>A. baumannii</em> y 27,5 % de <em>P. aeruginosa</em> eran multirresistentes. En terapia intensiva, <em>Acinetobacter</em> era resistente a meropenem en 78 %.',
      factores_riesgo: ['Ventilación mecánica', 'Terapia intensiva', 'Antibióticos de amplio espectro previos', 'Bronquiectasias', 'Heridas y quemaduras'],
      clinica: 'En la secreción traqueal, preguntar: ¿hay infiltrado nuevo, fiebre, más secreción o peor oxigenación? Si no, probablemente es colonización.',
      criterios_dx: '<strong>Pseudomonas de difícil tratamiento</strong>: no sensible a ninguno de ocho: piperacilina-tazobactam, ceftazidima, cefepima, aztreonam, meropenem, imipenem, ciprofloxacino y levofloxacino.',
      laboratorio: 'Sensibilidad a los betalactámicos nuevos. En <em>Pseudomonas</em>, buscar metalobetalactamasa si también es resistente a ellos.',
      tx_medico: 'Controlar el foco, retirar el dispositivo y no tratar la colonización.',
      tx_farmacologico: '<strong>Pseudomonas sensible</strong>: piperacilina-tazobactam, ceftazidima o cefepima antes que un carbapenémico. <strong>De difícil tratamiento</strong>: ceftolozano-tazobactam, ceftazidima-avibactam o imipenem-relebactam; si produce metalobetalactamasa, cefiderocol. <strong>Acinetobacter resistente</strong>: sulbactam-durlobactam con carbapenémico; si no hay, ampicilina-sulbactam en dosis alta (9 g de sulbactam al día) con otro fármaco activo. <strong>Stenotrophomonas</strong>: dos entre cefiderocol, minociclina, trimetoprima-sulfametoxazol y levofloxacino; o ceftazidima-avibactam con aztreonam.',
      criterios_uci: 'Los esquemas empíricos habituales no cubren <em>Acinetobacter</em> resistente ni <em>Stenotrophomonas</em>.',
      criterios_tips: 'No se sugieren antibióticos nebulizados para <em>Acinetobacter</em>, ni meropenem solo contra <em>Stenotrophomonas</em>.',
      criterios_trasplante: 'La resistencia puede aparecer durante el tratamiento: si empeora, repetir cultivo y sensibilidades.',
      algoritmo: ['Cultivo positivo', '¿Colonización? No tratar', '¿Infección? Sensibilidades completas', 'Preferir el betalactámico clásico', 'Resistente: agente nuevo con infectología']
    },
    {
      nombre: 'El programa del hospital y sus daños por evitar', color: '#3f6b52',
      definicion: 'Un equipo, con médico y farmacéutico, que ayuda a prescribir mejor. En español suele llamarse PROA.',
      fisiopatologia: 'Menos presión de antibióticos, menos selección. En un estudio, pedir autorización previa subió la sensibilidad de <em>Pseudomonas</em> a imipenem en terapia intensiva de 65 a 83 %.',
      epidemiologia: 'En 2021 las muertes por resistencia bajaron en los niños pequeños, pero en los mayores de 70 años subieron más de 80 % desde 1990.',
      factores_riesgo: ['Riesgo alto de <em>C. difficile</em>: clindamicina', 'Cefalosporinas de amplio espectro', 'Fluoroquinolonas', 'Cursos largos'],
      clinica: 'Diarrea nueva durante o después de un antibiótico: pensar en <em>C. difficile</em> y suspender el que no sea necesario.',
      criterios_dx: 'Dos intervenciones con recomendación fuerte: <strong>autorización previa</strong> de ciertos antibióticos, y <strong>auditoría con retroalimentación</strong> al que prescribe. Dar clases, sin más, no basta.',
      laboratorio: 'Antibiograma acumulado. Informe selectivo: que el laboratorio muestre primero los fármacos de espectro estrecho. Consumo medido en <strong>días de terapia</strong>, mejor que en dosis diaria definida.',
      tx_medico: 'Guías locales por síndrome, paso a vía oral, duración corta, revisión de alergias y pausas programadas. En el paciente terminal, ayudar a decidir si el antibiótico aporta algo.',
      tx_farmacologico: 'Restringir los fármacos con más riesgo de <em>C. difficile</em>. No se sugiere rotar antibióticos por calendario para frenar la resistencia.',
      criterios_uci: 'Brote de un multirresistente: control de infecciones y programa trabajan juntos.',
      criterios_tips: 'La higiene de manos y las vacunas también son uso racional: la infección que no ocurre no necesita antibiótico.',
      criterios_trasplante: 'Medir y devolver los datos a cada servicio.',
      algoritmo: ['Guía local', 'Autorización o auditoría', 'Revisión a las 48 a 72 horas', 'Medir días de terapia', 'Devolver los datos']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Todo antibiótico en curso debe poder responder tres preguntas en el pase de visita: para qué es, qué día va y cuándo termina.',
    parametros: [
      'Indicación y foco, escritos',
      'Día de tratamiento y fecha de fin',
      'Cultivos: pendientes, preliminares y finales',
      'Temperatura, signos vitales y función de los órganos',
      '¿Puede pasar a vía oral hoy?',
      'Creatinina de hoy y dosis que le corresponde',
      'Diarrea, exantema, citopenias o confusión nuevas',
      '¿Sigue necesitando el catéter o la sonda?'
    ],
    criterios_uci_general: 'Empeora con tratamiento: buscar foco sin drenar, germen no cubierto, dosis insuficiente u otro diagnóstico. Ampliar sin buscar la causa retrasa la solución.',
    criterios_tips_general: 'Al alta: fármaco, dosis, días que faltan y fecha exacta de fin. Cultivos pendientes, con un responsable de revisarlos.',
    criterios_trasplante_general: 'Infectología: <em>S. aureus</em> en sangre, endocarditis, germen resistente a carbapenémicos, material protésico, falta de respuesta o tratamiento de semanas.',
    prevencion: '<strong>Evitar la infección</strong>: higiene de manos, vacunas al día y retirar catéteres y sondas. <strong>Evitar el antibiótico inútil</strong>: no tratar virus, colonización ni bacteriuria asintomática. <strong>Con el paciente</strong>: explicar por qué no lo necesita, qué signos obligan a volver, y que no guarde ni comparta sobrantes.'
  }
};

export const compCites = {
  '¿Empezar ahora o investigar?': { definicion: [2], fisiopatologia: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [1, 2, 3], criterios_trasplante: [2] },
  'Cultivos antes de tratar': { fisiopatologia: [2], epidemiologia: [2], criterios_dx: [3], laboratorio: [2], tx_farmacologico: [3] },
  'Elegir el esquema empírico': { epidemiologia: [11], factores_riesgo: [2], clinica: [3], criterios_dx: [2], laboratorio: [1, 3], tx_medico: [12], tx_farmacologico: [2, 12], criterios_uci: [2], criterios_tips: [2] },
  'Alergia a la penicilina: ¿es cierta?': { epidemiologia: [1, 8], clinica: [8], criterios_dx: [8], laboratorio: [1, 8], tx_medico: [8], tx_farmacologico: [8], criterios_tips: [8] },
  'Dosis y forma de administración': { fisiopatologia: [2], factores_riesgo: [2], criterios_dx: [2, 3], laboratorio: [1, 2], tx_farmacologico: [2, 3], criterios_tips: [3] },
  'La revisión de las 48 a 72 horas': { fisiopatologia: [2], criterios_dx: [1, 2, 5], laboratorio: [2], tx_farmacologico: [2], criterios_uci: [2] },
  'Paso de vía intravenosa a oral': { fisiopatologia: [5], epidemiologia: [6], factores_riesgo: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], tx_medico: [6], tx_farmacologico: [3, 6], criterios_tips: [5, 6] },
  'Duración: la más corta que funciona': { definicion: [3, 4], fisiopatologia: [2, 4], epidemiologia: [4, 7], criterios_dx: [4, 15], laboratorio: [2, 4], tx_medico: [3], tx_farmacologico: [4], criterios_uci: [7], criterios_tips: [4] },
  'Profilaxis quirúrgica': { fisiopatologia: [14], factores_riesgo: [14], clinica: [14], criterios_dx: [14], tx_medico: [8], tx_farmacologico: [14] },
  'Enterobacterias con BLEE': { definicion: [3], fisiopatologia: [3], epidemiologia: [3, 10, 11], criterios_dx: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3], criterios_uci: [3], criterios_trasplante: [2, 3] },
  'AmpC inducible': { epidemiologia: [3], criterios_dx: [3], laboratorio: [3], tx_farmacologico: [3], criterios_tips: [3] },
  'Enterobacterias resistentes a carbapenémicos': { definicion: [3], fisiopatologia: [3], epidemiologia: [3, 10, 11], criterios_dx: [3], laboratorio: [3, 11], tx_farmacologico: [3], criterios_uci: [3], criterios_tips: [11], criterios_trasplante: [3] },
  'Pseudomonas, Acinetobacter y Stenotrophomonas': { fisiopatologia: [3, 11], epidemiologia: [11], criterios_dx: [3], laboratorio: [3], tx_farmacologico: [3], criterios_uci: [3], criterios_tips: [3], criterios_trasplante: [3] },
  'El programa del hospital y sus daños por evitar': { fisiopatologia: [1], epidemiologia: [9], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [13] }
};

export const estigmasTitulo = 'Pistas en el pase de visita';
export const estigmas = [
  { s: 'Antibiótico en el día 9, sin fecha de fin', p: 'Nadie lo ha revisado', desc: 'Preguntar para qué es y cerrarlo hoy.' },
  { s: '«Alérgico a la penicilina: le dio náusea»', p: 'No es alergia', desc: 'Retirar la etiqueta del expediente.' },
  { s: 'Urocultivo positivo en quien no tiene síntomas', p: 'Bacteriuria asintomática', desc: 'No tratar, salvo embarazo o cirugía urológica.' },
  { s: 'Come, camina y sigue con antibiótico intravenoso', p: 'Candidato a vía oral', desc: 'Revisar los criterios hoy.' },
  { s: 'Meropenem más metronidazol', p: 'Doble cobertura de anaerobios', desc: 'Quitar el metronidazol.' },
  { s: 'Enterobacter en sangre, «sensible a ceftriaxona»', p: 'AmpC inducible', desc: 'Cambiar a cefepima.' },
  { s: 'Profilaxis quirúrgica en su tercer día', p: 'Profilaxis prolongada', desc: 'Suspender: el drenaje no la justifica.' },
  { s: 'Diarrea nueva tras clindamicina', p: 'Clostridioides difficile', desc: 'Pedir la prueba y suspender lo innecesario.' }
];

export const escalaRefs = {
  '¿Empiezo ya y qué cubro? (calculadora disponible)': [2],
  '¿Paso a vía oral? (calculadora disponible)': [5, 6],
  'Duración por síndrome (calculadora disponible)': [4, 7, 15],
  'Etiqueta de alergia a la penicilina (calculadora disponible)': [8],
  'Gramnegativo resistente: qué usar (calculadora disponible)': [3]
};
export const escalaCalc = {
  '¿Empiezo ya y qué cubro? (calculadora disponible)': 'inicioAntimicrobiano',
  '¿Paso a vía oral? (calculadora disponible)': 'pasoViaOral',
  'Duración por síndrome (calculadora disponible)': 'duracionAntibiotico',
  'Etiqueta de alergia a la penicilina (calculadora disponible)': 'alergiaPenicilina',
  'Gramnegativo resistente: qué usar (calculadora disponible)': 'gramnegativoResistente'
};

export const compGroups = [
  { title: 'Antes de la primera dosis', items: ['¿Empezar ahora o investigar?', 'Cultivos antes de tratar', 'Elegir el esquema empírico', 'Alergia a la penicilina: ¿es cierta?', 'Dosis y forma de administración'] },
  { title: 'Revisar y terminar', items: ['La revisión de las 48 a 72 horas', 'Paso de vía intravenosa a oral', 'Duración: la más corta que funciona', 'Profilaxis quirúrgica'] },
  { title: 'Resistencia', items: ['Enterobacterias con BLEE', 'AmpC inducible', 'Enterobacterias resistentes a carbapenémicos', 'Pseudomonas, Acinetobacter y Stenotrophomonas'] },
  { title: 'En el hospital', items: ['El programa del hospital y sus daños por evitar'] }
];

export const complicacionesIntro = 'Catorce fichas en el orden en que se toman las decisiones: antes de la primera dosis, la revisión y el cierre, los gramnegativos resistentes y el programa del hospital.';

export const modalLabels = {
  itemName: 'Ficha',
  fisiopatologia: 'Por qué importa',
  epidemiologia: 'Los números',
  factores_riesgo: 'Qué lo favorece',
  clinica: 'En la cabecera',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio y pruebas',
  dx_diferencial: 'Qué más puede ser',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Antimicrobiano',
  criterios_uci: 'Cuidado con',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  algoritmo: 'Paso a paso',
  monitorizacionTitulo: 'La visita diaria',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Antes de elegir un antibiótico hay que saber si hace falta. Pesan más el estado del paciente y la probabilidad de infección que cualquier biomarcador. El cultivo se toma primero, porque de él depende todo lo que se pueda simplificar después.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Antes de tratar' },
  { id: 'clasificacion', label: 'Criterios y duración' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Visita diaria' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: '¿Antimicrobiano?', color: '#5a4a7a', target: 'definicion' },
  branches: [
    { title: 'Empezar', sub: 'Choque y probabilidad', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Primera hora', sub: 'Choque o sepsis probable', color: '#8c2e3a', target: 'clasificacion' },
      { title: 'Investigar', sub: 'Hasta 3 horas, sin choque', color: '#8a6a2e', target: 'clasificacion' }
    ] },
    { title: 'Revisar', sub: 'A las 48 a 72 horas', color: '#5a4a7a', target: 'complicaciones', leaves: [
      { title: 'Suspender o reducir', sub: 'Con cultivo y clínica', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Vía oral y fecha de fin', sub: 'La duración más corta', color: '#3f6b52', target: 'clasificacion' }
    ] },
    { title: 'Germen resistente', sub: 'Según el mecanismo', color: '#a8562a', target: 'complicaciones', leaves: [
      { title: 'BLEE y AmpC', sub: 'Carbapenémico o cefepima', color: '#a8562a', target: 'complicaciones' },
      { title: 'Carbapenemasas', sub: 'Primero, saber cuál', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [2], laboratorio: [1, 2, 3], no_invasivos: [1, 2, 8], imagen: [2] };
export const clasificacionCite = [2, 12];
export const seguimientoCite = [1, 2, 6];
export const figurasDefinicion = ['tiempo-antibiotico'];
export const figurasClasificacion = ['duraciones'];

// Figuras propias en 480 de ancho: a 390 px el texto sigue siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#2e5c7a', NARANJA = '#a8562a', TEMA = '#5a4a7a';
const paso = (y, t, s, s2, color) => `
  <circle cx="20" cy="${y + 26}" r="8" fill="${color}"/>
  <rect x="42" y="${y}" width="432" height="54" rx="7" fill="var(--panel)" stroke="${color}" stroke-width="1.6"/>
  <text x="56" y="${y + 22}" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="56" y="${y + 42}" font-size="13" fill="var(--ink-dim)">${s}</text>
  <text x="462" y="${y + 22}" text-anchor="end" font-size="13.5" font-weight="700" fill="var(--ink-dim)">${s2}</text>`;
const barra = (y, t, dias, etiqueta, color) => `
  <text x="196" y="${y + 16}" text-anchor="end" font-size="13.5" fill="var(--ink)">${t}</text>
  <rect x="206" y="${y + 2}" width="${dias * 13}" height="19" rx="3" fill="${color}"/>
  <text x="${206 + dias * 13 + 8}" y="${y + 17}" font-size="13.5" font-weight="700" fill="var(--ink)">${etiqueta}</text>`;
const fila = (y, t, s, a, b, color) => `
  <rect x="6" y="${y}" width="468" height="54" rx="7" fill="var(--panel)" stroke="${color}" stroke-width="1.6"/>
  <rect x="6" y="${y}" width="8" height="54" rx="4" fill="${color}"/>
  <text x="24" y="${y + 23}" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="24" y="${y + 42}" font-size="13" fill="var(--ink-dim)">${s}</text>
  <text x="196" y="${y + 23}" font-size="13.5" font-weight="700" fill="var(--ink)">${a}</text>
  <text x="196" y="${y + 42}" font-size="13" fill="var(--ink-dim)">${b}</text>`;

export const figuras = {
  'tiempo-antibiotico': {
    titulo: 'La vida de un antibiótico: cuatro momentos',
    fuente: 'Surviving Sepsis 2026, IDSA/SHEA 2016 y consenso británico 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="ta-title ta-desc">
      <title id="ta-title">La vida de un antibiótico: cuatro momentos</title>
      <desc id="ta-desc">Uno: antes de la dosis, cultivos y foco. Dos: primera dosis, en la primera hora si hay choque o sepsis probable, hasta 3 horas si es posible y sin choque. Tres: a las 48 a 72 horas, suspender, reducir, pasar a vía oral, continuar o ampliar. Cuatro: fecha de fin, con la duración más corta que funciona.</desc>
      <line x1="20" y1="30" x2="20" y2="236" stroke="var(--line)" stroke-width="3"/>
      ${paso(4, 'Cultivos y foco', '¿Hay infección bacteriana? ¿Qué hay que drenar?', 'Antes', AZUL)}
      ${paso(70, 'Primera dosis, completa', 'Choque o sepsis probable: 1 h. Posible, sin choque: 3 h', 'Hora 0', ROJO)}
      ${paso(136, 'Volver a decidir', 'Suspender, reducir, vía oral, continuar o ampliar', '48 a 72 h', TEMA)}
      ${paso(202, 'Terminar', 'La duración más corta que funciona, escrita al inicio', 'Fecha de fin', VERDE)}
    </svg>`
  },
  'duraciones': {
    titulo: 'Cuántos días bastan',
    fuente: 'Mo 2025, BALANCE 2025 y ATS 2026 (dibujo propio). Con buena respuesta y foco controlado.',
    html: `<svg viewBox="0 0 480 296" role="img" aria-labelledby="du-title du-desc">
      <title id="du-title">Cuántos días bastan</title>
      <desc id="du-desc">Cistitis con trimetoprima-sulfametoxazol, 3 días. Abdomen con foco controlado, 4. Neumonía comunitaria, 5. Celulitis, 5. Pielonefritis con quinolona, de 5 a 7. Neumonía por ventilador, 7. Bacteriemia no complicada, 7. Staphylococcus aureus en sangre, 14 o más.</desc>
      ${barra(6, 'Cistitis (TMP-SMX)', 3, '3', VERDE)}
      ${barra(36, 'Abdomen, foco resuelto', 4, '4', VERDE)}
      ${barra(66, 'Neumonía comunitaria', 5, '5', VERDE)}
      ${barra(96, 'Celulitis', 5, '5', VERDE)}
      ${barra(126, 'Pielonefritis (quinolona)', 7, '5 a 7', AZUL)}
      ${barra(156, 'Neumonía por ventilador', 7, '7', AZUL)}
      ${barra(186, 'Bacteriemia*', 7, '7', AZUL)}
      ${barra(216, 'S. aureus en sangre', 14, '14 o más', ROJO)}
      <text x="6" y="264" font-size="13" fill="var(--ink-dim)">*No complicada, sin S. aureus ni inmunodepresión grave.</text>
      <text x="6" y="284" font-size="13" fill="var(--ink-dim)">Días. TMP-SMX: trimetoprima-sulfametoxazol, en la mujer.</text>
    </svg>`
  },
  'mapa-resistencia': {
    titulo: 'Enterobacterias resistentes: del mecanismo al fármaco',
    fuente: 'IDSA 2024 (dibujo propio). Infección fuera de la orina, con sensibilidad demostrada.',
    html: `<svg viewBox="0 0 480 334" role="img" aria-labelledby="mr-title mr-desc">
      <title id="mr-title">Enterobacterias resistentes: del mecanismo al fármaco</title>
      <desc id="mr-desc">BLEE: carbapenémico. AmpC inducible: cefepima. KPC: meropenem-vaborbactam, ceftazidima-avibactam o imipenem-relebactam. NDM: ceftazidima-avibactam con aztreonam, o cefiderocol. OXA-48: ceftazidima-avibactam.</desc>
      <text x="24" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Mecanismo</text>
      <text x="196" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Tratamiento preferido</text>
      ${fila(26, 'BLEE', 'Resiste ceftriaxona', 'Carbapenémico', 'Ni cefepima ni piperacilina-tazobactam', NARANJA)}
      ${fila(88, 'AmpC inducible', 'Tres especies', 'Cefepima', 'Ceftriaxona puede fallar aunque sea «S»', AMBAR)}
      ${fila(150, 'KPC', 'Carbapenemasa', 'Meropenem-vaborbactam', 'o ceftazidima-avibactam, o imi-relebactam', ROJO)}
      ${fila(212, 'NDM', 'Predomina en México', 'Ceftazidima-avibactam + aztreonam', 'o cefiderocol', ROJO)}
      ${fila(274, 'OXA-48', 'Carbapenemasa', 'Ceftazidima-avibactam', 'Alternativa: cefiderocol', ROJO)}
    </svg>`
  }
};
