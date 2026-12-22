// topics/lupus-eritematoso-sistemico/content.js - Lupus eritematoso sistemico.
// Primer tema del bloque de Reumatologia (modulo 111 de .claude/reumatologia-fuentes.md).
// Cubre dos items del temario: "Lupus eritematoso sistemico" (Reumatologia) y "Lupus eritematoso y
// embarazo" (Salud de la mujer y embarazo), porque la ficha de embarazo se escribe completa con la
// EULAR 2017 de salud de la mujer: consejo preconcepcional, anticoncepcion, fertilidad, farmacos en la
// gestacion, aspirina y heparina, vigilancia fetal y anti-Ro.
//
// FUENTES (indices de compCites, base 1):
//   [1] EULAR de manejo del LES, "2023 update", publicada en 2024 (Fanouriakis, Ann Rheum Dis
//       2024;83:15-29), en Bibliografia/VIII. Reumatologia/Enfermedades autoinmunes sistemicas/.
//       "No commercial re-use. See rights and permissions"; sin clausula de mineria ni de IA
//       (comprobado el 5 dic 2026). Las figuras 1 y 2 (escalones de tratamiento) son imagen y se
//       leyeron renderizadas.
//   [2] Criterios de clasificacion EULAR/ACR 2019 (Aringer, Arthritis Rheumatol 2019;71(9):1400-12).
//       NO esta en el repo: es el manuscrito de autor de PubMed Central (PMC6827566), leido completo.
//       La regla "al menos un criterio clinico" solo esta en la figura 2, que es imagen: se leyo en
//       la figura de PMC el 5 dic 2026 ("SLE classification requires at least one clinical
//       criterion and >=10 points").
//   [3] KDIGO 2021 de enfermedades glomerulares, capitulo 10 (nefritis lupica), en Bibliografia/IV.
//       Nefrologia/Funcion renal/. LIMITE DECLARADO: existe una actualizacion KDIGO 2024 de la
//       nefritis lupica que NO esta en el repo; el tema lo dice en pantalla.
//   [4] EULAR 2017 de salud de la mujer, planificacion familiar y embarazo en el LES y el SAF
//       (Andreoli, Ann Rheum Dis 2017;76:476-85), en Bibliografia/XI. Medicina Interna Ambulatoria/
//       Salud de la mujer y embarazo/. CC BY-NC 4.0.
//   [5] EULAR 2019 de manejo del sindrome antifosfolipido en adultos (Tektonidou, Ann Rheum Dis
//       2019;78:1296-304), misma carpeta que [1].
//
// PASAJES QUE SOSTIENEN LAS CITAS MAS DELICADAS (frase de la fuente):
//   - Hidroxicloroquina, EULAR rec. 1: "recommended for all patients (1b/A), unless contraindicated,
//     at a target dose of 5 mg/kg real body weight/day (2b/B)"; mayor riesgo retiniano en "kidney
//     disease, preexisting macular or retinal disease, tamoxifen use"; dosis inicial mayor en la
//     enfermedad moderada o grave "but not exceeding 400 mg/day". DISCREPANCIA: la KDIGO 2021 da
//     "6.5 mg/kg ideal weight/d or 400 mg/d" y luego "4 to 5 mg/kg/d", y con filtrado de menos de 30
//     "reduced by >=25%". El tema usa la EULAR y nombra la KDIGO.
//   - Glucocorticoides, EULAR rec. 2: mantenimiento "<=5 mg/day (prednisone equivalent) (2a/B)",
//     pulsos de metilprednisolona "125-1000 mg/day, for 1-3 days (3b/C)".
//   - Escalon, EULAR rec. 3 y figura 1: MTX (1b/B), AZA (2b/C), MMF (2a/B), belimumab y anifrolumab
//     (1a/A), sin exigir fracaso previo de un inmunosupresor convencional; en el NP grave, "anifrolumab
//     and belimumab are not recommended".
//   - Nefritis, EULAR rec. 8: ciclofosfamida IV a dosis baja (Euro-Lupus) "(1a/A) or mycophenolate
//     (1a/A)" con glucocorticoides; combinacion con belimumab o con voclosporina o tacrolimus "(1b/A)
//     should be considered". KDIGO 10.2.3.1.1: glucocorticoides "plus either low-dose intravenous
//     cyclophosphamide or MPAA (1B)". Clase V: corte de proteinuria para inmunosuprimir "remains
//     1 g/day" (texto de la EULAR 2024).
//   - Respuesta, EULAR rec. 9: "reduction in proteinuria >=25% and 50% at 3 and 6 months,
//     respectively, and below 500-700 mg/day at 12 months, all with GFR within 10% from baseline".
//   - Biopsia, KDIGO figura 85 (imagen): tira de 2+ o mas, 1+ con densidad baja, o cociente
//     proteina/creatinina ">500 mg/g", con o sin sedimento activo; "Is 24-hour proteinuria
//     >=500 mg/d? ... Consider kidney biopsy".
//   - SAF, EULAR rec. 12: antivitamina K "after the first arterial or unprovoked venous thrombotic
//     event (1b/B)"; aspirina 75-100 mg "in patients with SLE/without APS with high-risk aPL profile
//     (2a/B)"; metaanalisis de ACOD frente a AVK: trombosis arterial "OR: 5.43", ictus "OR: 10.74".
//   - Microangiopatia trombotica, KDIGO figura 97 (imagen). El corte de la escala PLASMIC que imprime
//     la figura (">5" frente a "0-4") deja fuera el 5; el tema dice "riesgo intermedio o alto" y no da
//     el numero.
//   - Fiebre, Aringer: "infections have to be suspected first in any patient with (potential) SLE,
//     particularly when CRP is elevated".
//
// LO QUE NO SE ESCRIBE PORQUE NO HAY FUENTE EN EL REPO:
//   - Lupus inducido por farmacos, lupus neonatal mas alla de la ecocardiografia fetal, y la
//     frecuencia de cada manifestacion organica.
//   - Mecanismo de accion del anifrolumab y del belimumab: la EULAR solo dice que es distinto.
//   - Los criterios de Sydney del SAF: estan en `coagulacion-trombofilias`; el SAF como enfermedad
//     propia es el modulo 114.
//
// JERARQUIA DE LAS FICHAS, segun el esquema universal de enfermedad: la primera es la enfermedad con
// los campos completos; las cinco siguientes, la afectacion por organos; dos de situaciones
// especiales; y las SEIS ultimas son complicaciones, y su `definicion` dice de que ficha dependen.

export const meta = {
  id: 'lupus-eritematoso-sistemico',
  titulo: 'Lupus eritematoso sistémico',
  subtitulo: 'Reumatología',
  accent: '#8a3b5c'
};

export const definicionText = `<p style="margin:0 0 14px;">El lupus eritematoso sistémico (LES) es una <strong>enfermedad autoinmune</strong> de manifestaciones muy variables en la que múltiples autoanticuerpos forman inmunocomplejos que se depositan en los tejidos. Afecta sobre todo a mujeres en edad fértil. Va de formas leves, cutáneas y articulares, a afectación renal, neurológica o hematológica que amenaza el órgano o la vida. El diagnóstico se sigue retrasando: una mediana de <strong>2 años</strong> desde los primeros síntomas.</p>
<p style="margin:0 0 14px;">Los criterios <strong>EULAR/ACR 2019</strong> exigen ANA positivos a 1:80 o más al menos una vez y suman pesos en siete dominios clínicos y tres inmunológicos: con <strong>10 puntos y al menos un criterio clínico</strong>, el paciente se clasifica. Son criterios para estudios, no para diagnosticar, y nunca para negar un tratamiento. La <strong>nefritis</strong> es un hito mayor en la historia de la enfermedad y retrasar su diagnóstico empeora mucho el pronóstico: se busca en cada visita, sobre todo los primeros años.</p>
<p style="margin:0;">El tratamiento tiene dos pilares fijos: <strong>hidroxicloroquina para todos</strong> y glucocorticoides solo como puente, bajados a <strong>5 mg/día o menos</strong>. El tema sigue la EULAR 2024 de manejo (su título dice «2023 update»), los criterios EULAR/ACR 2019, el capítulo de nefritis lúpica de la KDIGO 2021 (existe una actualización de 2024 que no está en la bibliografía del sitio), la EULAR 2017 de embarazo y la EULAR 2019 de síndrome antifosfolípido.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 2, introducción (enfermedad autoinmune de clínica variable, autoanticuerpos e inmunocomplejos), y 1, p. 4 (retraso, mediana de 2 años).
export const definicionCite = [1, 2];
export const bibliografia = [
  'Fanouriakis A, Kostopoulou M, Andersen J, Aringer M, Arnaud L, Bae SC, et al. EULAR recommendations for the management of systemic lupus erythematosus: 2023 update. Ann Rheum Dis. 2024;83:15-29. doi:10.1136/ard-2023-224762.',
  'Aringer M, Costenbader K, Daikh D, Brinks R, Mosca M, Ramsey-Goldman R, et al. 2019 European League Against Rheumatism/American College of Rheumatology Classification Criteria for Systemic Lupus Erythematosus. Arthritis Rheumatol. 2019;71(9):1400-1412. doi:10.1002/art.40930.',
  'Kidney Disease: Improving Global Outcomes (KDIGO) Glomerular Diseases Work Group. KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases. Kidney Int. 2021;100(4S):S1-S276.',
  'Andreoli L, Bertsias GK, Agmon-Levin N, Brown S, Cervera R, Costedoat-Chalumeau N, et al. EULAR recommendations for women\'s health and the management of family planning, assisted reproduction, pregnancy and menopause in patients with systemic lupus erythematosus and/or antiphospholipid syndrome. Ann Rheum Dis. 2017;76:476-485. doi:10.1136/annrheumdis-2016-209770.',
  'Tektonidou MG, Andreoli L, Limper M, Amoura Z, Cervera R, Costedoat-Chalumeau N, et al. EULAR recommendations for the management of antiphospholipid syndrome in adults. Ann Rheum Dis. 2019;78:1296-1304. doi:10.1136/annrheumdis-2019-215213.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuándo sospecharlo',
      tituloB: 'Qué buscar en cada visita',
      compensada: 'En el LES temprano, frente a los cuadros que lo imitan, la fiebre es más frecuente (34,5 frente a 13,7%) y las artralgias y el cansancio, menos: la artralgia sola no orienta. Más de la mitad de los pacientes tiene lesiones mucocutáneas el primer año. Las pistas se agrupan en siete dominios: fiebre, citopenias, manifestaciones neuropsiquiátricas, piel y mucosas, serosas, articulaciones y riñón. Ningún dato se cuenta si otra causa lo explica mejor, y ante fiebre con PCR alta hay que pensar primero en una infección.',
      descompensada: 'La actividad se mide en cada visita con un instrumento validado (SLEDAI-2K o BILAG) y el daño acumulado al menos una vez al año. La afectación renal puede ser silenciosa durante mucho tiempo: creatinina, tira y sedimento, cociente proteína/creatinina, anti-dsDNA y complemento al diagnóstico y ante cualquier sospecha de brote. Y se revisa la adherencia, porque no tomar el tratamiento es una causa principal de fracaso.'
    },
    laboratorio: [
      { prueba: 'ANA por inmunofluorescencia en células HEp-2', utilidad: 'Criterio de entrada: título de 1:80 o más al menos una vez, o una prueba equivalente. Sensibilidad de 97,8%; con ANA negativos repetidos, el LES es improbable, aunque existe un subgrupo seronegativo que los criterios no clasifican.' },
      { prueba: 'Anti-dsDNA y anti-Sm', utilidad: 'Los anticuerpos específicos del LES: cualquiera de los dos suma 6 puntos. El anti-dsDNA cuenta solo con un ensayo de especificidad de 90% o más frente a controles con otras enfermedades.' },
      { prueba: 'C3 y C4', utilidad: 'Uno de los dos bajo suma 3 puntos; los dos bajos, 4. Junto con el anti-dsDNA, marcan la actividad y se vigilan en el embarazo.' },
      { prueba: 'Anticuerpos antifosfolípido', utilidad: 'Anticardiolipina IgA, IgG o IgM a título medio o alto (más de 40 unidades o por encima del percentil 99), anti-β2-glicoproteína I o anticoagulante lúpico. Definen el riesgo trombótico y obstétrico.' },
      { prueba: 'Hemograma, reticulocitos, haptoglobina, bilirrubina, LDH y prueba de Coombs directa', utilidad: 'Leucopenia de menos de 4000/mm³, trombocitopenia de menos de 100 000/mm³ y hemólisis autoinmune (hemólisis más Coombs directo positivo).' },
      { prueba: 'Creatinina, tira y sedimento de orina, cociente proteína/creatinina', utilidad: 'Cribado de la nefritis al diagnóstico y en cada sospecha de brote. Tira de 2+ o más, o cociente de más de 500 mg/g, o sedimento con hematíes dismórficos de 5% o más o cilindros: cuantificar la proteinuria.' }
    ],
    no_invasivos: [
      { metodo: 'SLEDAI-2K o BILAG', interpretacion: 'Índices validados de actividad, en cada visita; el daño irreversible se valora al menos una vez al año porque tiene valor pronóstico.', cutoff: 'Remisión: SLEDAI clínico 0 con 5 mg/día o menos de prednisona; baja actividad: SLEDAI de 4 o menos' },
      { metodo: 'Electrocardiograma', interpretacion: 'Elevación difusa del ST o descenso del PR nuevos: uno de los cuatro datos de la pericarditis aguda.', cutoff: 'Pericarditis: 2 de 4 datos' },
      { metodo: 'Proteinuria de 24 horas', interpretacion: 'Cuantifica la proteinuria cuando la tira o el cociente son anormales.', cutoff: '500 mg/día o más: considerar biopsia renal' }
    ],
    imagen: [
      { modalidad: 'Ecografía, radiografía, TC o RM de tórax', hallazgos: 'Derrame pleural o pericárdico, o ambos: dominio seroso (5 puntos).' },
      { modalidad: 'Ecocardiograma', hallazgos: 'Derrame pericárdico nuevo o que aumenta, uno de los datos de la pericarditis aguda.' },
      { modalidad: 'Biopsia renal', hallazgos: 'Clase ISN/RPS e índices de actividad (0 a 24) y cronicidad (0 a 12): separan lesiones activas, reversibles con inmunosupresión, del daño crónico que ya no lo es.' },
      { modalidad: 'Ecografía Doppler y biometría fetal', hallazgos: 'En la embarazada con LES o SAF, sobre todo en el tercer trimestre: insuficiencia placentaria y feto pequeño para la edad gestacional.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas del tema contestan preguntas en orden. <strong>¿Se clasifica como LES?</strong>: los criterios EULAR/ACR 2019. <strong>¿Cuánto de grave es fuera del riñón?</strong>: leve, moderado o grave según la figura 1 de la EULAR 2024, y eso decide el escalón de tratamiento. <strong>¿Hay que biopsiar el riñón?</strong>: el algoritmo de la KDIGO. <strong>¿Qué dice la biopsia?</strong>: la clase ISN/RPS y los índices de actividad y cronicidad. <strong>¿Responde?</strong>: los objetivos a los 3, 6 y 12 meses. Y dos que acompañan siempre: la dosis de hidroxicloroquina y el perfil de antifosfolípidos.',
    escalas: [
      { nombre: 'Criterios de clasificación EULAR/ACR 2019 (calculadora disponible)', componentes: 'Criterio de entrada (ANA de 1:80 o más alguna vez) y criterios aditivos en 7 dominios clínicos y 3 inmunológicos. Figura 2 y Tablas 1 y 2 de Aringer 2019.', formula: 'Constitucional: fiebre de más de 38,3 °C, 2. Hematológico: leucopenia 3, trombocitopenia 4, hemólisis autoinmune 4. Neuropsiquiátrico: delirium 2, psicosis 3, convulsión 5. Mucocutáneo: alopecia sin cicatriz 2, úlceras orales 2, lupus subagudo o discoide 4, lupus cutáneo agudo 6. Seroso: derrame pleural o pericárdico 5, pericarditis aguda 6. Musculoesquelético: afectación articular 6. Renal: proteinuria de más de 0,5 g/24 h 4, nefritis clase II o V 8, clase III o IV 10. Antifosfolípidos 2. Complemento: C3 o C4 bajo 3, C3 y C4 bajos 4. Anti-dsDNA o anti-Sm 6.', interpretacion: 'En cada dominio cuenta solo el criterio de más peso. Basta con que cada criterio haya ocurrido una vez y no tienen que coincidir en el tiempo. Ninguno se cuenta si otra causa lo explica mejor. Se clasifica con 10 puntos o más y al menos un criterio clínico: sensibilidad de 96,1% y especificidad de 93,4% en la validación. No sirve para diagnosticar ni para negar tratamiento.' },
      { nombre: 'Gravedad del LES extrarrenal y escalón de tratamiento (calculadora disponible)', componentes: 'Figura 1 de la EULAR 2024.', formula: 'Leve: síntomas constitucionales, artritis leve, exantema de 9% o menos de la superficie corporal, plaquetas de 50 a 100 × 10⁹/L, SLEDAI de 6 o menos. Moderado: artritis moderada a grave (como una artritis reumatoide), exantema de 9 a 18%, plaquetas de 20 a 50 × 10⁹/L, serositis, SLEDAI de 7 a 12. Grave: afectación de órgano mayor (cerebritis, mielitis, neumonitis, vasculitis mesentérica), plaquetas de menos de 20 × 10⁹/L, cuadro tipo púrpura trombótica o síndrome hemofagocítico agudo, exantema de más de 18%, SLEDAI de más de 12.', interpretacion: 'Todos: hidroxicloroquina y glucocorticoide solo si hace falta, bajado a 5 mg/día o menos. Leve: el metotrexato, la azatioprina, el micofenolato, el belimumab y el anifrolumab son segunda línea. Moderado: los mismos pasan a primera línea, más los inhibidores de la calcineurina. Grave: micofenolato, ciclofosfamida IV o rituximab; el belimumab y el anifrolumab solo en la enfermedad extensa de piel y articulaciones sin órgano mayor, y nunca en el neuropsiquiátrico grave. El orden de la lista no indica preferencia.' },
      { nombre: 'Cuándo biopsiar el riñón (calculadora disponible)', componentes: 'Figura 85 de la KDIGO 2021.', formula: 'Creatinina, tira y sedimento de orina, cociente proteína/creatinina y serología (anti-dsDNA y complemento), al diagnóstico y ante sospecha de brote.', interpretacion: 'Proteinuria anormal (tira de 2+ o más, 1+ con densidad baja, o cociente de más de 500 mg/g), con o sin sedimento activo (hematíes dismórficos de 5% o más, cilindros hemáticos o leucocitarios): cuantificar. Con 500 mg/día o más en 24 h, considerar biopsia; con menos, repetir y seguir. Filtrado bajo o que cae sin otra causa: repetir y, si se confirma, considerar biopsia. La proteinuria puede parecer poca en una nefritis grave activa: valorar el conjunto.' },
      { nombre: 'Clases ISN/RPS de la nefritis lúpica', componentes: 'Clasificación ISN/RPS 2003, con las definiciones de la Tabla 1 de Aringer 2019 y el capítulo 10 de la KDIGO 2021.', formula: 'II, mesangial proliferativa: hipercelularidad o matriz mesangial con depósitos mesangiales. III, focal: glomerulonefritis endo o extracapilar en menos de 50% de los glomérulos, con depósitos subendoteliales focales. IV, difusa: lo mismo en 50% o más, con depósitos subendoteliales difusos, incluidas las «asas de alambre». V, membranosa: depósitos subepiteliales globales o segmentarios. La VI es la manifestación terminal y no cuenta en los criterios.', interpretacion: 'La III y la IV, con o sin componente membranoso, son las proliferativas, las que se tratan con inducción: con ANA positivos bastan para clasificar el LES (10 puntos). La II o la V suman 8. En la I o la II, la inmunosupresión la deciden las manifestaciones extrarrenales, salvo síndrome nefrótico, que obliga a buscar una podocitopatía lúpica.' },
      { nombre: 'Índices de actividad y cronicidad de la biopsia (NIH)', componentes: 'Figura 86 de la KDIGO 2021.', formula: 'Actividad (0 a 24): hipercelularidad endocapilar, neutrófilos o cariorrexis, necrosis fibrinoide (× 2), depósitos hialinos, semilunas celulares o fibrocelulares (× 2) e inflamación intersticial, cada uno de 0 a 3. Cronicidad (0 a 12): glomeruloesclerosis total, semilunas fibrosas, fibrosis intersticial y atrofia tubular, cada uno de 0 a 3.', interpretacion: 'La actividad es lo reversible con inmunosupresión y la cronicidad, lo que ya no lo es. Una actividad de 0 en una biopsia repetida es la remisión histológica, que solo alcanza alrededor de 20% al final de la inducción. Fuera de los índices: podocitopatía lúpica, glomerulopatía colapsante y lesiones vasculares, entre ellas la microangiopatía trombótica.' },
      { nombre: 'Respuesta al tratamiento de la nefritis (calculadora disponible)', componentes: 'Figura 95 de la KDIGO 2021 y recomendación 9 de la EULAR 2024.', formula: 'Proteinuria (cociente proteína/creatinina o 24 h) y filtrado frente a los basales, y meses desde el inicio.', interpretacion: 'KDIGO: completa, proteinuria de menos de 0,5 g/g con función renal estable (± 10 a 15%) en 6 a 12 meses; parcial, descenso de 50% o más y a menos de 3 g/g; sin respuesta, ninguna de las dos en 6 a 12 meses. EULAR: descenso de 25% o más a los 3 meses, de 50% o más a los 6 y menos de 0,5 a 0,7 g/día a los 12, con el filtrado dentro del 10% del basal.' },
      { nombre: 'Dosis de hidroxicloroquina (calculadora disponible)', componentes: 'Recomendación 1 de la EULAR 2024 y recomendación 10.2.1.1 de la KDIGO 2021.', formula: 'Peso real, filtrado glomerular y factores de riesgo de retinopatía.', interpretacion: 'Objetivo de 5 mg/kg de peso real al día (EULAR 2b/B), ajustado al riesgo de brote y de toxicidad retiniana; en la enfermedad moderada o grave puede empezarse algo más alto sin pasar de 400 mg/día. Con filtrado de menos de 30, reducir 25% o más (KDIGO). Fondo de ojo basal y anual, sobre todo tras 5 años; más estrecho con enfermedad renal, maculopatía previa o tamoxifeno.' },
      { nombre: 'Perfil de antifosfolípidos de alto riesgo', componentes: 'Principio general 1 de la EULAR 2019 de SAF y recomendación 12 de la EULAR 2024.', formula: 'Anticoagulante lúpico, positividad doble (dos cualesquiera de anticoagulante lúpico, anticardiolipina y anti-β2-glicoproteína I) o triple, o títulos altos persistentes.', interpretacion: 'LES sin trombosis con perfil de alto riesgo: aspirina a dosis baja, 75 a 100 mg/día (2a/B); con perfil de bajo riesgo, puede considerarse (2b/C). Tras una trombosis: antivitamina K a largo plazo; el rivaroxabán no se usa en la triple positividad.' },
      { nombre: 'Pautas de inducción de la nefritis proliferativa', componentes: 'Figuras 89, 90 y 91 de la KDIGO 2021 y recomendación 8 de la EULAR 2024.', formula: 'Glucocorticoide: pulsos de metilprednisolona (250 a 1000 mg/día de 1 a 3 días, EULAR) y prednisona oral. Ciclofosfamida IV a dosis baja (Euro-Lupus): 500 mg cada 2 semanas, 6 dosis. Micofenolato de mofetilo: 2 a 3 g/día. Ciclofosfamida IV a dosis alta (NIH): 0,5 a 1 g/m² al mes durante 6 meses (KDIGO).', interpretacion: 'Euro-Lupus o micofenolato, con glucocorticoide (EULAR 1a/A; KDIGO 1B). Belimumab (10 mg/kg IV cada 2 semanas 3 dosis y luego cada 4) o un inhibidor de la calcineurina con micofenolato pueden sumarse desde el inicio (EULAR 1b/A). La dosis alta de ciclofosfamida, en quien tiene alto riesgo de fallo renal.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Lupus eritematoso sistémico',
      color: '#8a3b5c',
      definicion: 'Enfermedad autoinmune compleja, de manifestaciones clínicas variables, asociada a múltiples autoanticuerpos, con formación y depósito de inmunocomplejos y otros procesos inmunitarios (EULAR/ACR 2019). Su gravedad va de formas leves de piel y articulaciones, que pueden bastar con hidroxicloroquina, a enfermedad que amenaza un órgano o la vida (EULAR).',
      fisiopatologia: 'Es ante todo una enfermedad de autoanticuerpos: los ANA son positivos en casi todos (99,5% en una cohorte de LES temprano), y las manifestaciones se asocian a los autoanticuerpos, a la formación y el depósito de inmunocomplejos y a otros procesos inmunitarios (EULAR/ACR 2019). Los síntomas se dividen en dos tipos: los inflamatorios (tipo 1), que responden a la inmunosupresión, y el cansancio, el dolor no inflamatorio, la alteración del ánimo y la disfunción cognitiva (tipo 2), que no responden a ella y dominan a menudo lo que el paciente refiere (EULAR).',
      epidemiologia: 'Afecta sobre todo a mujeres en edad fértil (EULAR 2017). El diagnóstico se retrasa una mediana de 2 años desde los síntomas (EULAR). La nefritis aparece a lo largo de la vida en 20 a 60% según la población, más en ascendencia asiática, africana o afrocaribeña e hispana, y es más frecuente y grave cuando el LES empieza en la infancia. La mortalidad supera a la de la población de igual edad y sexo: las muertes tempranas se deben a infecciones y actividad, y las tardías, a enfermedad cardiovascular, neoplasias e insuficiencia renal (KDIGO).',
      factores_riesgo: [
        'Mujer en edad fértil',
        'Ascendencia asiática, africana o afrocaribeña, o hispana: más nefritis',
        'Inicio en la infancia: nefritis más frecuente y más grave',
        'Tabaquismo: reduce la eficacia de los antipalúdicos y del belimumab',
        'Exposición solar, por la fotosensibilidad característica',
        'Falta de adherencia: causa principal de fracaso del tratamiento'
      ],
      clinica: 'Muy variable. En el LES temprano, la fiebre es más frecuente que en los cuadros que lo imitan (34,5 frente a 13,7%), y la artralgia y el cansancio, menos (EULAR/ACR 2019). En una encuesta a pacientes, el primer año hubo cansancio en 89%, dolor articular en 87%, fiebre en 54% y lesiones mucocutáneas en más de la mitad. Las manifestaciones se agrupan en siete dominios: constitucional, hematológico, neuropsiquiátrico, mucocutáneo, seroso, musculoesquelético y renal. La afectación renal puede estar silente mucho tiempo (KDIGO).',
      criterios_dx: 'El diagnóstico es clínico y lo hace un médico entrenado; los criterios EULAR/ACR 2019 son de clasificación. Entrada: ANA de 1:80 o más en HEp-2 al menos una vez. Después, criterios ponderados en 7 dominios clínicos y 3 inmunológicos, contando en cada dominio solo el de más peso y ninguno que otra causa explique mejor: se clasifica con 10 puntos o más y al menos un criterio clínico (sensibilidad 96,1%, especificidad 93,4%). La nefritis clase III o IV en la biopsia con ANA positivos basta por sí sola. Los criterios no clasifican el LES con ANA persistentemente negativos, que existe, y no deben usarse para negar un tratamiento (EULAR/ACR 2019). El diagnóstico temprano, con estudio serológico, es uno de los pilares del manejo (EULAR).',
      laboratorio: 'ANA por inmunofluorescencia en HEp-2 (sensibilidad de 97,8% a 1:80); anti-dsDNA en un ensayo de especificidad de 90% o más, o anti-Sm; C3 y C4; anticardiolipina, anti-β2-glicoproteína I y anticoagulante lúpico; hemograma (leucopenia de menos de 4000/mm³, plaquetas de menos de 100 000/mm³) y estudio de hemólisis con Coombs directo (EULAR/ACR 2019). Riñón, al diagnóstico y ante cada sospecha de brote: creatinina, tira y sedimento, cociente proteína/creatinina, anti-dsDNA y complemento (KDIGO). Fiebre con PCR alta: buscar antes una infección (EULAR/ACR 2019).',
      imagen: 'Ecografía, radiografía, TC o RM para el derrame pleural o pericárdico, y ecocardiograma para el derrame pericárdico de una pericarditis (EULAR/ACR 2019). El resto, según el órgano afectado.',
      complementarios: 'Índices validados de actividad (SLEDAI-2K o BILAG) en cada visita y valoración del daño al menos una vez al año (EULAR). Biopsia renal si la proteinuria llega a 500 mg/día o el filtrado cae sin otra causa (KDIGO). Biopsia de piel si hay dudas: debe mostrar los cambios típicos para contar el criterio (EULAR/ACR 2019).',
      dx_diferencial: 'Los cuadros que más lo imitaron en la validación de los criterios: síndrome de Sjögren, esclerosis sistémica, artritis reumatoide, síndrome antifosfolípido primario, miopatías inflamatorias, enfermedad indiferenciada y mixta del tejido conectivo, vasculitis, nefropatía membranosa, enfermedad de Behçet, enfermedad de Still del adulto e infecciones virales. Y, ante la fiebre, la infección: es una causa principal de muerte en el LES (EULAR/ACR 2019).',
      tx_medico: 'Manejo multidisciplinar e individualizado, con educación del paciente y decisiones compartidas. Medidas no farmacológicas: protección solar, dejar de fumar, dieta equilibrada, ejercicio regular y cuidado del hueso. Objetivo: remisión (definición DORIS) o, si no es posible, baja actividad (LLDAS), que reducen el daño. Vigilar la adherencia (EULAR).',
      tx_farmacologico: 'Hidroxicloroquina a todos salvo contraindicación (EULAR 1b/A), con objetivo de 5 mg/kg de peso real al día (2b/B). Glucocorticoide solo si hace falta, a la dosis que pida el órgano afectado (2b/C), bajado a 5 mg/día o menos de prednisona (2a/B) y retirado si es posible; en la enfermedad moderada o grave, pulsos de metilprednisolona de 125 a 1000 mg/día de 1 a 3 días (3b/C). Si no responde a la hidroxicloroquina o no se puede bajar el glucocorticoide: añadir un inmunosupresor (metotrexato 1b/B, azatioprina 2b/C o micofenolato 2a/B), un biológico (belimumab o anifrolumab, 1a/A) o ambos, sin exigir antes el fracaso de un inmunosupresor convencional. Enfermedad que amenaza un órgano o la vida: ciclofosfamida IV (2b/C); refractaria: rituximab (2b/C) (EULAR).',
      tx_intervencionista: 'En la enfermedad que no responde a nada de lo anterior: plasmaféresis, trasplante de progenitores hematopoyéticos o terapias experimentales, como las células CAR-T, con resultados iniciales alentadores en 5 pacientes (EULAR).',
      criterios_uci: 'Enfermedad grave que amenaza un órgano mayor: cerebritis, mielitis, neumonitis o vasculitis mesentérica; plaquetas de menos de 20 × 10⁹/L; cuadro tipo púrpura trombótica trombocitopénica o síndrome hemofagocítico agudo (EULAR). Sepsis: su identificación y manejo tempranos son esenciales (EULAR).',
      criterios_tips: 'Embarazo: ver su ficha. Los criterios no se validaron bien en el LES pediátrico, en el de predominio cutáneo, en varones ni en pacientes negros, hispanos o asiáticos, poco representados; la leucopenia de menos de 4000/mm³ es más frecuente en afroamericanos, lo que puede alterar el rendimiento de los criterios (EULAR/ACR 2019). El paciente negro con nefritis puede responder mejor al micofenolato que a la ciclofosfamida (EULAR).',
      criterios_trasplante: 'El reumatólogo es quien lleva al paciente, con nefrólogo, dermatólogo y otros especialistas según el órgano (EULAR). La nefritis que no responde en 3 a 6 meses o que recae: consulta experta (EULAR).',
      seguimiento_hospitalario: 'Con inmunosupresión potente (glucocorticoide a dosis altas, ciclofosfamida, rituximab), vigilancia de infecciones oportunistas (EULAR).',
      seguimiento_ambulatorio: 'Actividad en cada visita, con una frecuencia que decide el médico: de días en la nefritis activa a 6 meses en la enfermedad quiescente de larga evolución. Daño, al menos cada año. Cribado renal regular, sobre todo los primeros años. Con remisión mantenida, bajar el tratamiento poco a poco empezando por el glucocorticoide (2a/B); la hidroxicloroquina no se suspende salvo efectos adversos inaceptables (EULAR). Vacunas, hueso, riesgo cardiovascular y cribado de neoplasias (5/D).',
      pronostico: 'La remisión y la baja actividad reducen el daño y otros desenlaces adversos, y el daño acumulado tiene valor pronóstico. La hidroxicloroquina mejora la supervivencia y su retirada aumenta los brotes (EULAR). La nefritis es un hito mayor en la historia natural (EULAR); las muertes tempranas son por infección y actividad, y las tardías, cardiovasculares, por neoplasias e insuficiencia renal (KDIGO).',
      algoritmo: [
        'Sospecha: fiebre, artritis, lesiones de piel o mucosas, citopenias, serositis, proteinuria',
        'ANA en HEp-2: positivos a 1:80 en casi todos; negativos repetidos, LES improbable',
        'Anti-dsDNA, anti-Sm, C3 y C4, antifosfolípidos, hemograma, creatinina, sedimento y cociente',
        'Gravedad y órganos afectados, empezando por el riñón',
        'Hidroxicloroquina a todos; glucocorticoide solo si hace falta y bajado a 5 mg o menos',
        'Ahorrador de glucocorticoide: convencional o biológico, según la gravedad',
        'Objetivo: remisión o baja actividad; actividad en cada visita y daño cada año'
      ]
    },
    {
      nombre: 'Lupus cutáneo y mucoso',
      color: '#a34a5e',
      definicion: 'Afectación de piel y mucosas del LES (dominio mucocutáneo de los criterios): lupus cutáneo agudo (eritema malar o exantema maculopapular generalizado), lupus cutáneo subagudo (erupción anular o papuloescamosa, psoriasiforme, habitualmente fotodistribuida), lupus discoide (lesiones eritematovioláceas con cicatriz atrófica, alteración del pigmento y tapones foliculares), alopecia sin cicatriz y úlceras orales (EULAR/ACR 2019).',
      fisiopatologia: 'En la biopsia, dermatitis de interfase vacuolar con infiltrado linfohistiocitario perivascular y, a menudo, mucina dérmica; en el discoide el infiltrado es también perianexial, con tapones de queratina foliculares en la piel cabelluda, y en el agudo puede haber neutrófilos perivasculares al principio (EULAR/ACR 2019). La fotosensibilidad es característica (EULAR).',
      epidemiologia: 'Más de la mitad de los pacientes refiere lesiones mucocutáneas el primer año (EULAR/ACR 2019). Alrededor de 40% no responde a la primera línea de tratamiento (EULAR).',
      factores_riesgo: [
        'Exposición a la luz ultravioleta',
        'Tabaquismo: interfiere con la eficacia de los antipalúdicos'
      ],
      clinica: 'Eritema malar o exantema maculopapular generalizado en el agudo; placas anulares o psoriasiformes en zonas expuestas en el subagudo; placas eritematovioláceas que dejan cicatriz atrófica, discromía y, en la piel cabelluda, alopecia cicatricial en el discoide. Además, alopecia sin cicatriz y úlceras orales. Pesos en los criterios: agudo 6, subagudo o discoide 4, alopecia 2, úlceras 2 (EULAR/ACR 2019).',
      criterios_dx: 'Lesión observada por un clínico, en la exploración o en una fotografía. Si se hace biopsia, debe mostrar los cambios típicos de cada forma (EULAR/ACR 2019). La extensión del exantema gradúa la gravedad: 9% de la superficie o menos, leve; 9 a 18%, moderado; más de 18%, grave (EULAR).',
      laboratorio: 'No hay un marcador propio de la piel en estas fuentes. Los inmunológicos del LES (ANA, anti-dsDNA o anti-Sm, complemento) dicen si la lesión forma parte de una enfermedad sistémica (EULAR/ACR 2019).',
      imagen: 'No aplica.',
      complementarios: 'Biopsia cutánea cuando hay dudas: dermatitis de interfase vacuolar con infiltrado linfohistiocitario y mucina (EULAR/ACR 2019). La respuesta se mide con el índice CLASI, que usó el programa de ensayos del anifrolumab (EULAR).',
      dx_diferencial: 'El lupus cutáneo sin enfermedad sistémica: buena parte de la evidencia del tratamiento viene de él (EULAR), y los criterios de clasificación no se validaron en la enfermedad de predominio cutáneo (EULAR/ACR 2019). La forma subaguda es psoriasiforme y anular, y el discoide deja alopecia cicatricial, a diferencia de la alopecia sin cicatriz.',
      tx_medico: 'Protección solar y dejar de fumar (EULAR); protector solar de amplio espectro y limitar la exposición a la luz ultravioleta (KDIGO).',
      tx_farmacologico: 'Primera línea: tópicos (glucocorticoides o inhibidores de la calcineurina, 2b/B), antipalúdicos (hidroxicloroquina o cloroquina, 1a/A) y glucocorticoide sistémico si hace falta (4/C). Segunda línea: anifrolumab (1a/A), belimumab (1a/B), metotrexato (1b/B) o micofenolato (4/C); el metotrexato y el micofenolato logran respuestas parecidas (alrededor de 65%) en el refractario. La quinacrina (mepacrina) se suma a la hidroxicloroquina si la respuesta es insuficiente o la sustituye si hay retinopatía tóxica. Otras opciones: dapsona, retinoides, inhibidores de la calcineurina, azatioprina, ciclofosfamida y rituximab. La talidomida y la lenalidomida, solo tras fracasar varios fármacos y con extrema cautela en la mujer en edad fértil (EULAR).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'La cloroquina puede ser más tóxica para la retina que la hidroxicloroquina; se usa donde esta falta o es cara. La lenalidomida da menos polineuropatía que la talidomida. El belimumab llevó la letra B en la fuerza de la recomendación porque midió la piel con índices generales y no con el CLASI (EULAR).',
      criterios_trasplante: 'Segunda y tercera línea, idealmente con dermatólogos con experiencia en lupus cutáneo (EULAR).',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Valorar la respuesta a la primera línea: alrededor de 40% necesitará una segunda (EULAR). Fondo de ojo con los antipalúdicos (ver Retinopatía por hidroxicloroquina).',
      pronostico: 'El discoide deja cicatriz atrófica y, en la piel cabelluda, alopecia cicatricial permanente (EULAR/ACR 2019). En el refractario, metotrexato y micofenolato responden en alrededor de 65% (EULAR).',
      algoritmo: [
        'Lesión observada: aguda, subaguda, discoide, alopecia o úlceras',
        'Biopsia si hay duda; estudio inmunológico del LES',
        'Fotoprotección y dejar de fumar',
        'Tópicos más hidroxicloroquina, y glucocorticoide sistémico si hace falta',
        'Sin respuesta: anifrolumab, belimumab, metotrexato o micofenolato'
      ]
    },
    {
      nombre: 'Artritis y serositis lúpicas',
      color: '#7a4a6b',
      definicion: 'Afectación musculoesquelética y serosa del LES. Articular: sinovitis de 2 o más articulaciones con tumefacción o derrame, o dolor a la presión en 2 o más con al menos 30 minutos de rigidez matinal. Serosa: derrame pleural o pericárdico demostrado por imagen, o pericarditis aguda con 2 o más de dolor pericárdico, roce, ECG con elevación difusa del ST o descenso del PR nuevos, y derrame pericárdico nuevo o que aumenta (EULAR/ACR 2019).',
      fisiopatologia: 'Son manifestaciones inflamatorias de tipo 1, que responden a la inmunosupresión, a diferencia del dolor no inflamatorio de tipo 2, que no responde a ella (EULAR).',
      epidemiologia: 'El dolor articular es casi universal: 87% de los pacientes lo refiere el primer año. Pero en el LES temprano la artralgia es menos frecuente que en los cuadros que lo imitan (20,3 frente a 42,7%), y por eso los criterios exigen sinovitis o dolor con rigidez (EULAR/ACR 2019).',
      factores_riesgo: [
        'Actividad lúpica: son manifestaciones inflamatorias de tipo 1'
      ],
      clinica: 'Artritis leve, o moderada a grave como una artritis reumatoide; dolor pericárdico típicamente agudo, que empeora al inspirar y mejora inclinado hacia delante, roce y derrames. Pesos en los criterios: afectación articular 6, pericarditis aguda 6, derrame 5 (EULAR/ACR 2019; EULAR).',
      criterios_dx: 'Las definiciones de los criterios: sinovitis de 2 o más articulaciones, o dolor en 2 o más con rigidez matinal de 30 minutos o más; derrame por imagen; pericarditis con 2 de 4 datos. Ninguno se cuenta si otra causa lo explica mejor (EULAR/ACR 2019). La artritis moderada a grave y la serositis hacen moderado el LES (EULAR).',
      laboratorio: 'Los inmunológicos del LES encuadran la manifestación: ANA, anti-dsDNA o anti-Sm y complemento. Con fiebre y PCR alta, descartar antes una infección (EULAR/ACR 2019).',
      imagen: 'Ecografía, radiografía, TC o RM para el derrame pleural o pericárdico; ecocardiograma para el pericárdico (EULAR/ACR 2019).',
      complementarios: 'ECG: elevación difusa del ST o descenso del PR nuevos (EULAR/ACR 2019).',
      dx_diferencial: 'Artritis reumatoide, artritis psoriásica, espondiloartritis, síndrome de Sjögren y enfermedad mixta del tejido conectivo, todas entre los cuadros que imitaron al LES en la validación; fibromialgia en el dolor sin sinovitis; infección viral (EULAR/ACR 2019).',
      tx_medico: 'Las medidas generales del LES. El dolor de tipo 2 (no inflamatorio) no mejora con inmunosupresión y pide otros enfoques (EULAR).',
      tx_farmacologico: 'Artritis leve: hidroxicloroquina y glucocorticoide breve si hace falta; segunda línea, metotrexato, azatioprina o micofenolato, o belimumab o anifrolumab. Artritis moderada a grave o serositis (LES moderado): esos mismos fármacos pasan a primera línea, junto con los inhibidores de la calcineurina (figura 1 de la EULAR). Metotrexato 1b/B, azatioprina 2b/C, micofenolato 2a/B, belimumab y anifrolumab 1a/A (EULAR).',
      tx_intervencionista: 'El taponamiento se maneja como en Pericarditis y miocarditis.',
      criterios_uci: 'Taponamiento cardiaco: ver Pericarditis y miocarditis.',
      criterios_tips: 'El belimumab y el anifrolumab pueden ser primera línea incluso en el LES grave cuando lo extenso es la piel y las articulaciones, sin órgano mayor (EULAR).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Actividad en cada visita con SLEDAI o BILAG; objetivo de remisión o baja actividad con 5 mg/día o menos de prednisona (EULAR).',
      pronostico: 'No aplica.',
      algoritmo: [
        'Dolor articular: buscar sinovitis o rigidez de 30 minutos',
        'Dolor torácico: ECG, imagen del derrame',
        'Descartar infección si hay fiebre con PCR alta',
        'Leve: hidroxicloroquina más glucocorticoide breve',
        'Moderada o serositis: añadir metotrexato, azatioprina, micofenolato o un biológico'
      ]
    },
    {
      nombre: 'Nefritis lúpica',
      color: '#6b2e3f',
      figura: 'tratamiento-nefritis-lupica',
      definicion: 'Glomerulonefritis mediada por inmunocomplejos en el contexto del LES (KDIGO), clasificada por la biopsia según la ISN/RPS: clase II mesangial, III focal (menos de 50% de los glomérulos), IV difusa (50% o más) y V membranosa (EULAR/ACR 2019).',
      fisiopatologia: 'Los inmunocomplejos se depositan en el mesangio (clase II), en el subendotelio con proliferación endo o extracapilar (III y IV, las proliferativas) o en el subepitelio (V, membranosa) (EULAR/ACR 2019). La biopsia separa las lesiones activas, reversibles con inmunosupresión, del daño crónico, que ya no lo es. Hay además lesiones fuera de los índices: podocitopatía lúpica, glomerulopatía colapsante y lesiones vasculares, entre ellas la microangiopatía trombótica (KDIGO), presente en hasta 20% de las biopsias, sobre todo con antifosfolípidos (EULAR).',
      epidemiologia: 'Aparece a lo largo de la vida en 20 a 60% de los pacientes con LES según la población; es más frecuente en ascendencia asiática, africana o afrocaribeña e hispana, y más frecuente y grave cuando el LES empieza en la infancia. Aumenta la mortalidad, sobre todo si progresa a insuficiencia renal (KDIGO). Con el tratamiento estándar, la respuesta completa a 1 o 2 años en los ensayos recientes es baja, de 20 a 30% (EULAR).',
      factores_riesgo: [
        'Ascendencia asiática, africana o afrocaribeña, o hispana',
        'LES de inicio en la infancia',
        'Primeros años de la enfermedad: vigilancia más estrecha',
        'Anticuerpos antifosfolípido: más microangiopatía trombótica en la biopsia',
        'Falta de adherencia al tratamiento'
      ],
      clinica: 'Puede estar silente o sin síntomas mucho tiempo (KDIGO). Proteinuria, desde poca hasta síndrome nefrótico; sedimento activo con hematíes dismórficos o cilindros; HTA; filtrado bajo o que cae. La proteinuria puede parecer poca aun en una nefritis grave activa (KDIGO).',
      criterios_dx: 'Estudio al diagnóstico del LES y ante cada sospecha de brote: creatinina, tira y sedimento, cociente proteína/creatinina, anti-dsDNA y complemento. Proteinuria anormal (tira de 2+ o más, 1+ con densidad baja, o cociente de más de 500 mg/g), con o sin sedimento activo: cuantificar; con 500 mg/día o más, considerar biopsia. Filtrado bajo o que cae sin otra causa: repetir y, si se confirma, biopsia. La biopsia confirma, da la clase ISN/RPS y los índices de actividad y cronicidad, y la lee un nefropatólogo con experiencia (KDIGO). En los criterios de clasificación: clase III o IV, 10 puntos; II o V, 8; proteinuria de más de 0,5 g/24 h, 4 (EULAR/ACR 2019).',
      laboratorio: 'Creatinina y filtrado; tira y sedimento (hematíes dismórficos de 5% o más, cilindros hemáticos o leucocitarios); cociente proteína/creatinina y proteinuria de 24 h; anti-dsDNA y complemento (KDIGO). Antifosfolípidos y, si se sospecha microangiopatía trombótica, actividad y anticuerpos de ADAMTS13 (KDIGO). Antes de inmunosuprimir: VHB, VHC, VIH y antecedentes de tuberculosis y herpes zóster (KDIGO).',
      imagen: 'No aplica.',
      complementarios: 'Biopsia renal con clase ISN/RPS, índice de actividad (0 a 24) y de cronicidad (0 a 12); la microscopía electrónica, donde la haya, precisa el daño del podocito y dónde están los depósitos (KDIGO). Nueva biopsia si se sospecha cronicidad u otro diagnóstico (KDIGO); antes de retirar la inmunosupresión puede considerarse (EULAR).',
      dx_diferencial: 'Podocitopatía lúpica (clase I o II con síndrome nefrótico, que se trata como un cambio mínimo), microangiopatía trombótica y nefropatía del SAF (KDIGO); nefropatía membranosa primaria, que imitó al LES en la validación de los criterios (EULAR/ACR 2019); toxicidad renal de los inhibidores de la calcineurina con el uso prolongado (EULAR).',
      tx_medico: 'Bloqueo del sistema renina-angiotensina salvo intolerancia, con PA por debajo de 130/80 mmHg (EULAR); dieta sin exceso de sodio, control de lípidos y del peso (KDIGO). Puede considerarse un iSGLT2 sobre el IECA o ARA-II en el mantenimiento si el filtrado es de menos de 60 a 90 o la proteinuria de más de 0,5 a 1 g/día (EULAR).',
      tx_farmacologico: 'Hidroxicloroquina a todos (KDIGO 1C). Proliferativa activa (III o IV, con o sin V): pulsos de metilprednisolona (250 a 1000 mg/día de 1 a 3 días) y luego prednisona de 0,3 a 0,5 mg/kg/día bajada a 5 mg/día o menos lo antes posible, más ciclofosfamida IV a dosis baja (Euro-Lupus, 500 mg cada 2 semanas, 6 dosis) o micofenolato (EULAR 1a/A; KDIGO 1B), este de 2 a 3 g/día (KDIGO). Debe considerarse desde el inicio la combinación con belimumab o con un inhibidor de la calcineurina (voclosporina o tacrolimus) más micofenolato (EULAR 1b/A); la voclosporina, con filtrado de 45 o más (KDIGO). Alto riesgo de fallo renal (filtrado bajo, semilunas celulares, necrosis fibrinoide o inflamación intersticial grave): ciclofosfamida IV a dosis alta (NIH) con pulsos de metilprednisolona (EULAR 1a/A). Mantenimiento de 3 años o más (EULAR 2b/B): se sigue con el micofenolato, solo o con su combinación, y la ciclofosfamida se cambia por micofenolato o azatioprina (EULAR 1a/A; KDIGO 1B). Clase V: inmunosupresión si la proteinuria es de 1 g/día o más (EULAR), con glucocorticoide y otro fármaco si hay síndrome nefrótico (KDIGO).',
      tx_intervencionista: 'Insuficiencia renal: hemodiálisis, diálisis peritoneal o trasplante, preferido a la diálisis prolongada (KDIGO). Plasmaféresis en la microangiopatía trombótica tipo púrpura trombótica (ver su ficha).',
      criterios_uci: 'Microangiopatía trombótica con riesgo intermedio o alto en la escala PLASMIC: plasmaféresis y glucocorticoide sin esperar los resultados (KDIGO).',
      criterios_tips: 'Micofenolato preferido si hay riesgo alto de infertilidad, exposición previa moderada o alta a ciclofosfamida, o ascendencia asiática, hispana o africana; ciclofosfamida IV si se teme la falta de adherencia a un fármaco oral (KDIGO). El belimumab funcionó mejor con proteinuria de menos de 3 g/día, y la voclosporina baja la proteinuria rápido, útil en el rango nefrótico (EULAR). Embarazo: ver su ficha; la azatioprina sustituye al micofenolato si se planea (KDIGO).',
      criterios_trasplante: 'Respuesta insuficiente a los 3 a 6 meses o brote: añadir belimumab o voclosporina si no se combinó al inicio, y consulta experta (EULAR).',
      seguimiento_hospitalario: 'Durante la inducción con dosis altas: vigilancia de infecciones, profilaxis de Pneumocystis valorada caso a caso (KDIGO), y control de la PA, el potasio y el filtrado con el bloqueo del SRA.',
      seguimiento_ambulatorio: 'Objetivos (EULAR): descenso de la proteinuria de 25% o más a los 3 meses, de 50% o más a los 6 y menos de 0,5 a 0,7 g/día a los 12, con el filtrado dentro del 10% del basal. Respuesta insatisfactoria (KDIGO): comprobar la adherencia, los niveles del fármaco o el registro de infusiones, nueva biopsia si se sospecha cronicidad u otro diagnóstico, cambiar a otra primera línea, y en el refractario combinar micofenolato con un inhibidor de la calcineurina, añadir rituximab u otro biológico, o prolongar la ciclofosfamida. Brote: la misma pauta que logró la respuesta u otra primera línea recomendada (KDIGO). Retirar la inmunosupresión solo tras 3 a 5 años de tratamiento y 2 o más en remisión (EULAR); el glucocorticoide puede retirarse tras 12 meses o más de respuesta completa (KDIGO).',
      pronostico: 'Retrasar su diagnóstico tiene consecuencias pronósticas profundas, y lleva a pérdida gradual de nefronas y ERC (EULAR). Al final de la inducción solo 10 a 40% alcanza la respuesta clínica completa y alrededor de 20% la remisión histológica (KDIGO). En un análisis posterior del BLISS-LN, el belimumab redujo los brotes renales en 55% y preservó mejor el filtrado (EULAR).',
      algoritmo: [
        'Cribado en cada visita: creatinina, sedimento, cociente proteína/creatinina, anti-dsDNA, complemento',
        'Proteinuria de 500 mg/día o más, o filtrado que cae: biopsia renal',
        'Clase III o IV activa: glucocorticoide más Euro-Lupus o micofenolato',
        'Considerar desde el inicio belimumab o voclosporina o tacrolimus',
        'IECA o ARA-II, PA de menos de 130/80, hidroxicloroquina',
        'Objetivos a 3, 6 y 12 meses; mantenimiento de 3 años o más'
      ]
    },
    {
      nombre: 'Lupus neuropsiquiátrico',
      color: '#4f4a7a',
      definicion: 'Manifestaciones neurológicas o psiquiátricas atribuidas al LES. La EULAR separa las inflamatorias de las aterotrombóticas o relacionadas con los antifosfolípidos (EULAR). Los criterios cuentan tres: delirium, psicosis y convulsión (EULAR/ACR 2019).',
      fisiopatologia: 'Dos mecanismos con tratamientos distintos: la inflamación (mielopatía, estado confusional agudo) y la trombosis ligada a la aterosclerosis o a los antifosfolípidos, como el ictus isquémico (EULAR).',
      epidemiologia: 'Las fuentes del tema no dan su frecuencia. Los pacientes con formas graves activas se excluyeron de los ensayos del anifrolumab y del belimumab (EULAR). La mononeuropatía y la neuropatía craneal se quitaron de los criterios porque aportaban poco a la clasificación (EULAR/ACR 2019).',
      factores_riesgo: [
        'Anticuerpos antifosfolípido: manifestaciones aterotrombóticas, como el ictus isquémico',
        'Perfil de antifosfolípidos de alto riesgo'
      ],
      clinica: 'Delirium: alteración de la conciencia con menor capacidad de atención, instaurada en horas a menos de 2 días, fluctuante, con cambio cognitivo o de conducta. Psicosis: delirios o alucinaciones sin conciencia de enfermedad y sin delirium. Convulsión generalizada o focal (EULAR/ACR 2019). Además, mielopatía, estado confusional agudo e ictus (EULAR).',
      criterios_dx: 'Atribuir una manifestación al LES es difícil: el enfoque es el de la población general con la misma manifestación, y en los casos dudosos pueden usarse modelos de atribución publicados (EULAR). En los criterios: delirium 2, psicosis 3 y convulsión 5, con las definiciones de la Tabla 1, y solo si nada lo explica mejor (EULAR/ACR 2019).',
      laboratorio: 'Anticuerpos antifosfolípido (anticardiolipina, anti-β2-glicoproteína I, anticoagulante lúpico) para separar lo trombótico de lo inflamatorio (EULAR/ACR 2019; EULAR). El resto, como en la población general con esa manifestación (EULAR).',
      imagen: 'Neuroimagen como en la población general con la misma manifestación (EULAR).',
      complementarios: 'Los de la manifestación concreta, como en la población general (EULAR).',
      dx_diferencial: 'Toda causa de la población general de delirium, psicosis, convulsión o ictus; la psicosis exige que no haya delirium (EULAR/ACR 2019). Y la infección en el inmunodeprimido (ver su ficha).',
      tx_medico: 'Tratamiento sintomático de cada manifestación, como en la población general (EULAR).',
      tx_farmacologico: 'Inflamatorio: glucocorticoides e inmunosupresores (EULAR 1b/A); en las formas graves (mielopatía, estado confusional agudo), ciclofosfamida o rituximab. Aterotrombótico o por antifosfolípidos: antiagregantes o anticoagulantes (2b/C); la anticoagulación se indica sobre todo en la enfermedad cerebrovascular, como el ictus isquémico con antifosfolípidos. En el neuropsiquiátrico grave no se recomiendan el anifrolumab ni el belimumab (EULAR).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Cerebritis o mielitis: LES grave que amenaza un órgano mayor (EULAR).',
      criterios_tips: 'Sin datos nuevos desde 2019, la recomendación no cambió en la EULAR 2024 (EULAR).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'No aplica.',
      algoritmo: [
        'Manifestación neuropsiquiátrica en un paciente con LES',
        'Estudiarla como en la población general; descartar otras causas',
        'Antifosfolípidos: ¿trombótica o inflamatoria?',
        'Inflamatoria: glucocorticoide más inmunosupresor; grave, ciclofosfamida o rituximab',
        'Trombótica con antifosfolípidos: anticoagulación'
      ]
    },
    {
      nombre: 'Citopenias autoinmunes del LES',
      color: '#7a3b3b',
      definicion: 'Afectación hematológica del LES: leucopenia de menos de 4000/mm³, trombocitopenia de menos de 100 000/mm³ y hemólisis autoinmune, con datos de hemólisis (reticulocitosis, haptoglobina baja, bilirrubina indirecta y LDH altas) y prueba de Coombs directa positiva (EULAR/ACR 2019).',
      fisiopatologia: 'Destrucción autoinmune de las células sanguíneas, como en la trombocitopenia inmune primaria, en la que el rituximab y el micofenolato también han mostrado eficacia (EULAR).',
      epidemiologia: 'La leucopenia de menos de 4000/mm³ es más frecuente en afroamericanos, lo que puede alterar el rendimiento de los criterios (EULAR/ACR 2019). La linfopenia no se aceptó como criterio, para no perder especificidad (EULAR/ACR 2019).',
      factores_riesgo: [
        'Haber recibido solo glucocorticoide en el primer episodio: más recaídas'
      ],
      clinica: 'Sangrado mucocutáneo con trombocitopenia grave; anemia con ictericia en la hemólisis. La gravedad la marcan las plaquetas: 50 a 100 × 10⁹/L, leve; 20 a 50, moderada; menos de 20, grave (EULAR).',
      criterios_dx: 'Definiciones de los criterios: leucopenia de menos de 4000/mm³ (3 puntos), plaquetas de menos de 100 000/mm³ (4), hemólisis autoinmune con Coombs directo positivo (4) (EULAR/ACR 2019). Se trata por debajo de 20 000 a 30 000 plaquetas/mm³ (EULAR).',
      laboratorio: 'Hemograma con frotis, reticulocitos, haptoglobina, bilirrubina indirecta, LDH y prueba de Coombs directa (EULAR/ACR 2019). Antifosfolípidos antes de un agonista de trombopoyetina (EULAR).',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Cuadro tipo púrpura trombótica trombocitopénica y síndrome hemofagocítico agudo, ambos de LES grave (EULAR); citopenia por fármacos inmunosupresores; la leucopenia más frecuente en afroamericanos (EULAR/ACR 2019).',
      tx_medico: 'Indicar tratamiento por debajo de 20 000 a 30 000 plaquetas/mm³ (EULAR).',
      tx_farmacologico: 'Fase aguda de la trombocitopenia grave: glucocorticoide a dosis alta, con pulsos de metilprednisolona y luego 0,5 a 0,7 mg/kg/día de prednisona en descenso (4/C), con o sin inmunoglobulina IV (4/C), rituximab (2b/B) o ciclofosfamida IV a dosis alta (4/C), solos o combinados. Mantenimiento: rituximab (2b/B), azatioprina (2b/C), micofenolato (2b/C) o ciclosporina (4/C), sin jerarquía. Refractaria: agonistas del receptor de trombopoyetina antes que esplenectomía, evitándolos si hay antifosfolípidos por el riesgo trombótico. La anemia hemolítica se trata igual, salvo los agonistas de trombopoyetina (EULAR).',
      tx_intervencionista: 'Esplenectomía en la trombocitopenia refractaria, después de los agonistas de trombopoyetina (EULAR).',
      criterios_uci: 'Plaquetas de menos de 20 × 10⁹/L con sangrado; cuadro tipo púrpura trombótica (EULAR).',
      criterios_tips: 'El fostamatinib está aprobado en la trombocitopenia inmune crónica, pero no se ha probado en el LES (EULAR).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Plaquetas y signos de sangrado durante la fase aguda.',
      seguimiento_ambulatorio: 'Inmunosupresor ahorrador de glucocorticoide desde el principio (EULAR).',
      pronostico: 'En un estudio retrospectivo pequeño, quienes recayeron habían recibido con menos frecuencia un inmunosupresor tras el primer episodio (EULAR).',
      algoritmo: [
        'Citopenia en un LES: frotis, reticulocitos, Coombs, LDH',
        'Plaquetas de menos de 20 000 a 30 000: tratar',
        'Glucocorticoide a dosis alta con o sin inmunoglobulina IV; rituximab precoz',
        'Mantenimiento: rituximab, azatioprina, micofenolato o ciclosporina',
        'Refractaria: agonista de trombopoyetina (sin antifosfolípidos) y luego esplenectomía'
      ]
    },
    {
      nombre: 'LES con anticuerpos antifosfolípido',
      color: '#2e4a6b',
      definicion: 'LES con anticuerpos antifosfolípido positivos (anticardiolipina IgA, IgG o IgM a título medio o alto, anti-β2-glicoproteína I o anticoagulante lúpico) (EULAR/ACR 2019), con o sin síndrome antifosfolípido trombótico u obstétrico asociado. Es un endotipo del lupus de manejo difícil (EULAR).',
      fisiopatologia: 'Los antifosfolípidos predisponen a la trombosis arterial y venosa y a la morbilidad obstétrica (EULAR 2019 SAF). La hidroxicloroquina tiene efectos antitrombóticos potenciales y puede bajar los títulos (EULAR).',
      epidemiologia: 'Las fuentes del tema no dan su prevalencia en el LES. El SAF primario fue uno de los cuadros que más imitaron al LES en la validación de los criterios (EULAR/ACR 2019).',
      factores_riesgo: [
        'Perfil de alto riesgo: anticoagulante lúpico, positividad doble o triple, o títulos altos persistentes',
        'Trombosis o complicaciones obstétricas previas',
        'Factores de riesgo cardiovascular tradicionales',
        'Cirugía, hospitalización, inmovilización prolongada y puerperio',
        'Interrupciones de la anticoagulación o INR bajo'
      ],
      clinica: 'Trombosis venosa o arterial (ictus, otras arteriales), complicaciones obstétricas y, raras veces, el síndrome catastrófico (EULAR 2019 SAF).',
      criterios_dx: 'Antifosfolípidos positivos según la definición de los criterios del LES (2 puntos) (EULAR/ACR 2019). El SAF se define por los criterios internacionales de consenso (EULAR 2017), que están en el tema de Coagulación y trombofilias. Estratificar el riesgo con el perfil de anticuerpos, las trombosis y complicaciones obstétricas previas, la coexistencia de LES y los factores cardiovasculares (EULAR 2019 SAF).',
      laboratorio: 'Anticardiolipina IgA, IgG o IgM (más de 40 unidades o por encima del percentil 99), anti-β2-glicoproteína I IgA, IgG o IgM y anticoagulante lúpico (EULAR/ACR 2019); el perfil de alto riesgo se valora en mediciones repetidas (EULAR 2019 SAF).',
      imagen: 'La de cada trombosis.',
      complementarios: 'No aplica.',
      dx_diferencial: 'SAF primario sin LES (EULAR/ACR 2019); trombofilias hereditarias (ver Coagulación y trombofilias).',
      tx_medico: 'Control estricto de los factores de riesgo cardiovascular (dejar de fumar, HTA, dislipemia, diabetes, ejercicio), heparina de bajo peso molecular en las situaciones de alto riesgo (cirugía, hospitalización, inmovilización, puerperio) y educación sobre la adherencia, el INR y los anticonceptivos (EULAR 2019 SAF).',
      tx_farmacologico: 'SAF trombótico asociado al LES: antivitamina K a largo plazo tras la primera trombosis arterial o venosa no provocada (EULAR 1b/B). Venosa: INR de 2 a 3 (1b/B). Arterial: INR de 2 a 3 o de 3 a 4 según el riesgo de sangrado y de recurrencia (1b/B), o INR de 2 a 3 más aspirina (4/C). Venosa provocada: la duración de quien no tiene SAF (5/D). El rivaroxabán no se usa en la triple positividad (1b/B), y los ACOD no se recomiendan tras una trombosis arterial: en un metaanálisis aumentaron la trombosis arterial (OR 5,43) y el ictus (OR 10,74). Sin trombosis: aspirina de 75 a 100 mg/día con perfil de alto riesgo (2a/B), y puede considerarse con perfil de bajo riesgo (2b/C). Hidroxicloroquina, especialmente recomendada (EULAR; EULAR 2019 SAF).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Síndrome antifosfolípido catastrófico: ver su ficha.',
      criterios_tips: 'Embarazo: ver su ficha. Los anticonceptivos combinados se reservan para el LES estable con antifosfolípidos negativos; con antifosfolípidos, los de solo progestágeno se sopesan frente al riesgo trombótico (EULAR 2017).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Heparina de bajo peso molecular en cirugía, hospitalización e inmovilización, y puente perioperatorio en quien toma anticoagulantes orales (EULAR 2019 SAF).',
      seguimiento_ambulatorio: 'INR frecuentes. Trombosis venosa recurrente pese a la antivitamina K: revisar la adherencia y, si el INR de 2 a 3 estaba en rango, añadir aspirina, subir el INR a 3 a 4 o pasar a heparina de bajo peso molecular (4-5/D) (EULAR 2019 SAF).',
      pronostico: 'Con ACOD en vez de antivitamina K, más trombosis arteriales e ictus (EULAR).',
      algoritmo: [
        'Antifosfolípidos en todo LES',
        'Perfil de alto riesgo sin trombosis: aspirina de 75 a 100 mg',
        'Primera trombosis arterial o venosa no provocada: antivitamina K a largo plazo',
        'Nada de rivaroxabán en la triple positividad ni ACOD tras trombosis arterial',
        'Hidroxicloroquina y control cardiovascular en todos'
      ]
    },
    {
      nombre: 'Embarazo y planificación familiar en el LES',
      color: '#3f6b52',
      definicion: 'Planificación familiar, anticoncepción, fertilidad, embarazo y menopausia en la mujer con LES o SAF. La mayoría puede tener embarazos con éxito y hay medidas que reducen los riesgos maternos y fetales; el cambio de mentalidad que pide la EULAR es pasar de desaconsejar el embarazo a acompañarlo, hablándolo desde la primera consulta (EULAR 2017).',
      fisiopatologia: 'La actividad lúpica, la nefritis, la HTA y los antifosfolípidos favorecen la preeclampsia, la insuficiencia placentaria, la pérdida fetal y el parto prematuro. Los anti-Ro/SSA y anti-La/SSB se asocian al bloqueo cardiaco congénito (EULAR 2017).',
      epidemiologia: 'En el LES, con o sin SAF, la prematuridad ronda 25 a 35%, la preeclampsia 10 a 15% y la eclampsia o el HELLP 1,0 a 1,5%. En el SAF, 25 a 35%, 10 a 20% y 3,0 a 5,0% (EULAR 2017).',
      factores_riesgo: [
        'LES activo o en brote, en los 6 a 12 meses previos o al concebir',
        'Nefritis activa o antecedente de nefritis',
        'Antifosfolípidos o SAF, sobre todo el perfil de alto riesgo',
        'HTA',
        'Prednisona de 10 a 20 mg/día o más',
        'Suspender la hidroxicloroquina',
        'Complicaciones obstétricas o trombosis previas'
      ],
      clinica: 'Brotes lúpicos durante el embarazo y el puerperio, preeclampsia, HELLP, pérdida fetal, crecimiento intrauterino restringido y parto prematuro. Los brotes en los 6 a 12 meses previos multiplican el riesgo de brote gestacional (RR 2,1), y la nefritis, el de brote renal (RR 9,0) (EULAR 2017).',
      criterios_dx: 'Estratificación preconcepcional: actividad y brotes en los 6 a 12 meses previos, nefritis, actividad serológica (C3, C4, anti-dsDNA), complicaciones obstétricas y trombosis previas, perfil de antifosfolípidos, HTA, fármacos y anti-Ro/La (EULAR 2017). Evitar el embarazo con nefritis activa, con fármacos teratógenos y hasta 6 meses después de que la nefritis se inactive (KDIGO).',
      laboratorio: 'Durante el embarazo: actividad de la enfermedad (1/A), función renal (2/B) y marcadores serológicos, C3, C4 y anti-dsDNA (2/B), para vigilar los brotes y las complicaciones obstétricas. Antes: perfil de antifosfolípidos y anti-Ro/SSA y anti-La/SSB (EULAR 2017).',
      imagen: 'Vigilancia fetal adicional con Doppler y biometría, sobre todo en el tercer trimestre (3/D), para la insuficiencia placentaria y el feto pequeño. Ecocardiografía fetal si se sospecha arritmia o miocarditis fetal, sobre todo con anti-Ro o anti-La (2/C) (EULAR 2017).',
      complementarios: 'Medición de la PA en todas (EULAR 2017).',
      dx_diferencial: 'Brote lúpico frente a complicación obstétrica, como la preeclampsia: la actividad, la función renal y la serología sirven para diagnosticar los brotes y vigilar las complicaciones obstétricas (EULAR 2017).',
      tx_medico: 'Anticoncepción eficaz según la actividad y el riesgo trombótico: DIU para todas sin contraindicación ginecológica (1/A); anticonceptivos combinados en el LES estable o inactivo con antifosfolípidos negativos (1/A); con antifosfolípidos, los de solo progestágeno se sopesan frente al riesgo trombótico (2/B). Fertilidad: la edad y los alquilantes la reducen; análogos de GnRH antes de un alquilante (2/B). Reproducción asistida, segura con LES estable (3/C), anticoagulando o con aspirina si hay antifosfolípidos (3/D) (EULAR 2017).',
      tx_farmacologico: 'Hidroxicloroquina antes de concebir y durante todo el embarazo (2/B). Para prevenir o tratar brotes pueden usarse hidroxicloroquina (1/B), glucocorticoide oral, azatioprina, ciclosporina y tacrolimus (3/C); los brotes moderados a graves, con pulsos IV de glucocorticoide, inmunoglobulina IV o plasmaféresis (3/C). Evitar micofenolato, ciclofosfamida, leflunomida y metotrexato. Aspirina a dosis baja si hay riesgo de preeclampsia, sobre todo con nefritis o antifosfolípidos (2/C), empezada antes de la semana 16 (KDIGO). SAF: aspirina más heparina (1/A); con SAF trombótico, aspirina a dosis baja más heparina a dosis terapéutica (EULAR 2019 SAF, 4/C). Calcio, vitamina D y ácido fólico como en la población general (EULAR 2017).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Preeclampsia grave, eclampsia o HELLP.',
      criterios_tips: 'Menopausia: el tratamiento hormonal sustitutivo puede usarse para los síntomas vasomotores graves con LES estable y antifosfolípidos negativos (1/A). Cribado de neoplasias como en la población general, con vigilancia de lesiones premalignas del cuello uterino si hay inmunosupresores (2/B). Vacuna del papiloma con la enfermedad estable (3/D) (EULAR 2017).',
      criterios_trasplante: 'Manejo conjunto con obstetricia y, si hay nefritis, con nefrología.',
      seguimiento_hospitalario: 'SAF obstétrico tratado con heparina profiláctica: mantenerla 6 semanas tras el parto (4/C) (EULAR 2019 SAF).',
      seguimiento_ambulatorio: 'Actividad, función renal y serología durante la gestación; vigilancia fetal, sobre todo en el tercer trimestre (EULAR 2017).',
      pronostico: 'La mayoría de los embarazos llegan a buen término con planificación. Los hijos seguidos a largo plazo están sanos, salvo algunos casos de alteraciones del neurodesarrollo pendientes de confirmar (EULAR 2017).',
      algoritmo: [
        'Hablar de planificación familiar desde la primera consulta',
        'Concebir con el LES inactivo 6 a 12 meses y la nefritis inactiva 6 meses',
        'Cambiar micofenolato, metotrexato o leflunomida por fármacos compatibles',
        'Mantener la hidroxicloroquina; aspirina antes de la semana 16 si hay riesgo',
        'Antifosfolípidos: aspirina más heparina según el perfil',
        'Serología y función renal en la gestación; Doppler fetal en el tercer trimestre'
      ]
    },
    {
      nombre: 'Infección grave en el paciente con LES',
      color: '#5a2e2e',
      definicion: 'Complicación del LES y de su tratamiento (ver Lupus eritematoso sistémico): las infecciones son una causa principal de muerte en el LES (EULAR/ACR 2019) y, con la actividad, la causa de las muertes tempranas (KDIGO).',
      fisiopatologia: 'La inmunosupresión potente (glucocorticoide a dosis altas, ciclofosfamida, rituximab) aumenta el riesgo de infecciones comunes y oportunistas (EULAR). En el ensayo ALMS, la mayoría de las muertes del grupo de micofenolato fueron por infección, atribuidas a la exposición alta al micofenolato con glucocorticoide a dosis altas (KDIGO).',
      epidemiologia: 'Infecciones, complicaciones cardiovasculares y ERC son las principales causas de muerte (KDIGO). El herpes zóster es una carga importante en el LES (EULAR).',
      factores_riesgo: [
        'Glucocorticoide a dosis altas',
        'Ciclofosfamida o rituximab',
        'Micofenolato a dosis altas con glucocorticoide a dosis altas',
        'Nefritis lúpica en inducción'
      ],
      clinica: 'Fiebre, que en el LES también puede ser actividad: la fiebre solo se atribuye al LES si nada la explica mejor (EULAR/ACR 2019).',
      criterios_dx: 'En todo paciente con LES y fiebre, sospechar primero una infección, sobre todo si la PCR está alta (EULAR/ACR 2019). Vigilancia de infecciones oportunistas en quien recibe glucocorticoide a dosis altas, ciclofosfamida o rituximab (EULAR).',
      laboratorio: 'PCR: alta con fiebre orienta a infección (EULAR/ACR 2019). Antes de inmunosuprimir: serología de VHB, VHC y VIH, y antecedentes de tuberculosis y herpes zóster (KDIGO).',
      imagen: 'La que pida el foco.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Brote lúpico con fiebre; la fiebre de más de 38,3 °C es un criterio del LES solo si no hay mejor explicación (EULAR/ACR 2019).',
      tx_medico: 'Identificar y tratar pronto la infección y la sepsis (EULAR).',
      tx_farmacologico: 'Prevención: vacunas frente a herpes zóster, papiloma, gripe, COVID-19 y neumococo (EULAR 5/D); la recombinante del zóster es más eficaz que la atenuada y ambas parecen seguras en el LES (EULAR). Vacuna de la hepatitis B, y profilaxis de Pneumocystis valorada caso a caso con trimetoprim-sulfametoxazol, porque su papel con glucocorticoide a dosis altas fuera del VIH es controvertido (KDIGO).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Sepsis o choque séptico (ver Sepsis).',
      criterios_tips: 'Las infecciones desencadenan el SAF catastrófico: se tratan pronto en todo paciente con antifosfolípidos (EULAR 2019 SAF).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Vigilancia de infecciones oportunistas durante la inducción con dosis altas (EULAR).',
      seguimiento_ambulatorio: 'Calendario de vacunas al día (EULAR).',
      pronostico: 'Causa principal de muerte temprana en el LES (KDIGO).',
      algoritmo: [
        'Fiebre en un paciente con LES',
        'PCR alta: infección hasta demostrar lo contrario',
        'Cultivos y foco; tratar pronto',
        'Prevención: vacunas, cribado de VHB, VHC, VIH y tuberculosis'
      ]
    },
    {
      nombre: 'Daño por glucocorticoides',
      color: '#6b5a2e',
      definicion: 'Complicación del tratamiento del LES (ver Lupus eritematoso sistémico): daño acumulado por la exposición crónica a glucocorticoides, que es la que confiere el riesgo mayor (EULAR).',
      fisiopatologia: 'El daño depende sobre todo de la exposición crónica. Los pulsos IV de metilprednisolona aprovechan los efectos no genómicos inmediatos, permiten bajar antes la dosis oral y no se han asociado a algunos daños clásicos, como la necrosis avascular (EULAR).',
      epidemiologia: 'Numerosos estudios asociaron distintos umbrales de prednisona diaria a desenlaces adversos, y la mayoría apuntó a 5 mg/día (EULAR). En el LES no renal, empezar con más de 30 mg/día se asoció a más daño sin mejor control al año (EULAR).',
      factores_riesgo: [
        'Mantenimiento de más de 5 mg/día de prednisona',
        'Dosis inicial alta mantenida en el LES no renal',
        'Duración prolongada'
      ],
      clinica: 'Daño óseo (osteoporosis, fracturas, necrosis avascular), entre otros efectos de la exposición prolongada (EULAR; KDIGO).',
      criterios_dx: 'No hay criterios propios en estas fuentes: se vigila la dosis acumulada y el daño con un índice validado al menos una vez al año (EULAR), y se valoran la densidad mineral ósea y el riesgo de fractura (KDIGO).',
      laboratorio: 'No aplica.',
      imagen: 'Densitometría ósea (KDIGO).',
      complementarios: 'Valoración del riesgo de fractura (KDIGO).',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Usar el glucocorticoide solo como puente, a la menor dosis y el menor tiempo posibles, y retirarlo si se puede (EULAR).',
      tx_farmacologico: 'Mantenimiento de 5 mg/día o menos de prednisona (EULAR 2a/B), con un ahorrador de glucocorticoide iniciado pronto; pulsos IV para bajar antes la dosis oral (EULAR). Calcio, vitamina D y bisfosfonatos cuando proceda (KDIGO).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Embarazo: la prednisona de 10 a 20 mg/día o más se asocia a parto prematuro (OR 3,5) (EULAR 2017). Con remisión mantenida, el glucocorticoide es lo primero que se retira (EULAR 2a/B).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Bajar poco a poco hasta retirar: en un ensayo, suspender de golpe 5 mg estables aumentó los brotes, pero la retirada gradual no los aumentó en estudios observacionales (EULAR).',
      pronostico: 'Limitar la exposición reduce el daño acumulado, que tiene valor pronóstico (EULAR).',
      algoritmo: [
        'Glucocorticoide solo si hace falta, como puente',
        'Pulsos IV en la enfermedad moderada o grave para bajar antes la oral',
        'Ahorrador de glucocorticoide desde pronto',
        'Mantenimiento de 5 mg/día o menos; retirar si se puede',
        'Densitometría, calcio, vitamina D y bisfosfonatos'
      ]
    },
    {
      nombre: 'Retinopatía por hidroxicloroquina',
      color: '#2f5d62',
      definicion: 'Complicación del tratamiento con antipalúdicos (ver Lupus eritematoso sistémico): toxicidad retiniana, más frecuente de lo que se creía cuando se busca con técnicas más sensibles (EULAR).',
      fisiopatologia: 'Depende de la dosis por kilo y de los años de exposición: por eso la dosis se ajusta al peso real y el cribado se intensifica tras 5 años (EULAR; KDIGO).',
      epidemiologia: 'Su riesgo es mayor de lo que se pensaba con los métodos de cribado más sensibles; por eso la EULAR fijó en 2019 el límite de 5 mg/kg de peso real al día (EULAR).',
      factores_riesgo: [
        'Dosis por encima del objetivo de 5 mg/kg de peso real al día',
        'Más de 5 años de uso',
        'Enfermedad renal',
        'Enfermedad macular o retiniana previa',
        'Tamoxifeno',
        'Cloroquina en vez de hidroxicloroquina'
      ],
      clinica: 'Alteración o pérdida de la visión (KDIGO); se busca antes de que dé síntomas.',
      criterios_dx: 'Cribado: fondo de ojo basal y luego anual, sobre todo tras 5 años de uso (KDIGO); seguimiento oftalmológico más estrecho con enfermedad renal, maculopatía previa o tamoxifeno (EULAR).',
      laboratorio: 'Filtrado glomerular: con menos de 30 mL/min/1,73 m², reducir la dosis 25% o más (KDIGO). Niveles de hidroxicloroquina en sangre total, donde existan, para ajustar la dosis y comprobar la adherencia (EULAR).',
      imagen: 'Exploración oftalmológica con las técnicas sensibles de cribado.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Enfermedad macular o retiniana previa, que conviene documentar en el examen basal (EULAR).',
      tx_medico: 'Ajustar la dosis al peso real y al filtrado; no superar 400 mg/día (EULAR).',
      tx_farmacologico: 'Con retinopatía tóxica, la quinacrina (mepacrina) es la alternativa para la piel (EULAR). Fuera de un efecto adverso inaceptable, la hidroxicloroquina no se suspende, porque su retirada aumenta los brotes (EULAR).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Otro efecto de la exposición prolongada o de dosis acumuladas altas: cardiotoxicidad, con insuficiencia cardiaca o trastornos de la conducción. En varones de ascendencia africana, asiática o de Oriente Medio se prefiere medir la G6PD antes de empezar, por el riesgo de hemólisis (KDIGO).',
      criterios_trasplante: 'Oftalmología, con frecuencia mayor si hay factores de riesgo (EULAR).',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Fondo de ojo anual, sobre todo tras 5 años (KDIGO).',
      pronostico: 'El objetivo de dosis busca el equilibrio: con 5 mg/kg/día o menos, el riesgo de brote casi se duplicó en un estudio observacional, y por encima aumenta el riesgo retiniano (EULAR).',
      algoritmo: [
        'Examen oftalmológico basal',
        'Dosis de 5 mg/kg de peso real; menos si el filtrado es de menos de 30',
        'Fondo de ojo anual, sobre todo tras 5 años',
        'Retinopatía tóxica: quinacrina como alternativa para la piel'
      ]
    },
    {
      nombre: 'Toxicidad de la ciclofosfamida',
      color: '#8c3a34',
      definicion: 'Complicación del tratamiento de la nefritis y del LES grave (ver esas fichas): toxicidad inmediata (gastrointestinal, infecciones) y tardía, con fallo gonadal, neoplasias hematológicas y mielofibrosis, dependientes de la dosis acumulada (KDIGO).',
      fisiopatologia: 'Alquilante: daña las gónadas y la médula. La pauta Euro-Lupus, de dosis baja IV, tiene el perfil de toxicidad inmediata más favorable de las tres pautas (KDIGO).',
      epidemiologia: 'Por su toxicidad gonadal, la dosis alta IV se reserva para los casos graves (EULAR).',
      factores_riesgo: [
        'Dosis acumulada: más de 36 g para la neoplasia hematológica, más de 80 g para la mielofibrosis',
        'Edad más dosis acumulada para el fallo ovárico (300 mg/kg en el adulto)',
        'Pauta de dosis alta (NIH) frente a Euro-Lupus',
        'Ciclofosfamida oral prolongada'
      ],
      clinica: 'Amenorrea y fallo ovárico prematuro, infertilidad; citopenias; neoplasias tardías (KDIGO).',
      criterios_dx: 'No hay criterios propios en estas fuentes: se vigila la exposición acumulada frente a los umbrales de riesgo, más de 36 g para la neoplasia hematológica, más de 80 g para la mielofibrosis y 300 mg/kg en el adulto para el fallo ovárico prematuro (KDIGO).',
      laboratorio: 'No aplica.',
      imagen: 'No aplica.',
      complementarios: 'Registro de las infusiones, para la dosis acumulada y la adherencia (KDIGO).',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Elegir la pauta de menor exposición que baste: Euro-Lupus o micofenolato; micofenolato si el riesgo de infertilidad es alto o ya hubo exposición moderada o alta (KDIGO).',
      tx_farmacologico: 'Considerar análogos de GnRH (como la leuprorelina) antes de un alquilante en toda mujer que menstrúa (EULAR 2017, 2/B; KDIGO). Limitar la exposición de toda la vida a menos de 36 g (KDIGO).',
      tx_intervencionista: 'Criopreservación de semen u ovocitos (KDIGO).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'El micofenolato no causa fallo gonadal ni neoplasias hematológicas, pero en el ALMS dio efectos adversos parecidos a la ciclofosfamida (KDIGO). La ciclofosfamida está contraindicada en el embarazo (EULAR 2017).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Hemograma e infecciones durante la inducción.',
      seguimiento_ambulatorio: 'Cribado de neoplasias por edad y vigilancia de lesiones del cuello uterino (KDIGO; EULAR 2017).',
      pronostico: 'El riesgo tardío depende de la dosis acumulada de toda la vida (KDIGO).',
      algoritmo: [
        'Antes de la ciclofosfamida: hablar de fertilidad',
        'Análogo de GnRH o criopreservación',
        'Preferir Euro-Lupus o micofenolato',
        'Sumar la dosis acumulada: no pasar de 36 g en la vida'
      ]
    },
    {
      nombre: 'Síndrome antifosfolípido catastrófico',
      color: '#5a1f2e',
      definicion: 'Complicación rara del SAF (ver LES con anticuerpos antifosfolípido): trombosis simultáneas o sucesivas en 3 o más órganos (EULAR).',
      fisiopatologia: 'Trombosis multiorgánica, a veces con rasgos de microangiopatía trombótica mediada por complemento (anemia hemolítica microangiopática, trombocitopenia, lesión renal aguda) (EULAR).',
      epidemiologia: 'Raro; no hay estudios de calidad de su tratamiento en el LES (EULAR).',
      factores_riesgo: [
        'Infecciones',
        'Interrupción de la anticoagulación o INR bajo',
        'Gangrena o neoplasia'
      ],
      clinica: 'Afectación trombótica de 3 o más órganos, a menudo con microangiopatía: anemia hemolítica, trombocitopenia y lesión renal aguda (EULAR).',
      criterios_dx: 'Trombosis simultáneas o sucesivas en 3 o más órganos en un paciente con antifosfolípidos (EULAR).',
      laboratorio: 'Antifosfolípidos; hemograma, frotis, LDH y haptoglobina por la microangiopatía; creatinina (EULAR).',
      imagen: 'La de cada territorio afectado.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Púrpura trombótica trombocitopénica asociada al LES y otras microangiopatías (ver Microangiopatía trombótica en la nefritis lúpica).',
      tx_medico: 'Buscar y tratar con energía los desencadenantes, sobre todo las infecciones (EULAR; EULAR 2019 SAF).',
      tx_farmacologico: 'Primera línea: triple terapia con anticoagulación plena, glucocorticoide a dosis altas y plasmaféresis o inmunoglobulina IV (EULAR 2019 SAF, 5/D). Refractario: rituximab o inhibición del complemento con eculizumab (4/D), este prometedor con rasgos de microangiopatía mediada por complemento (EULAR).',
      tx_intervencionista: 'Plasmaféresis, dentro de la triple terapia (EULAR 2019 SAF).',
      criterios_uci: 'Siempre: es un fallo multiorgánico trombótico.',
      criterios_tips: 'Prevención: tratar pronto las infecciones en todo paciente con antifosfolípidos y evitar interrupciones de la anticoagulación (4/D) (EULAR 2019 SAF).',
      criterios_trasplante: 'Centro con experiencia en SAF.',
      seguimiento_hospitalario: 'Anticoagulación, plaquetas y función de órganos en la UCI.',
      seguimiento_ambulatorio: 'Antivitamina K a largo plazo tras superar el episodio.',
      pronostico: 'Grave; los datos de tratamiento son escasos (EULAR).',
      algoritmo: [
        'Trombosis en 3 o más órganos con antifosfolípidos',
        'Tratar el desencadenante, sobre todo la infección',
        'Anticoagulación plena, glucocorticoide a dosis altas y plasmaféresis o inmunoglobulina',
        'Refractario: rituximab o eculizumab'
      ]
    },
    {
      nombre: 'Microangiopatía trombótica en la nefritis lúpica',
      color: '#4a2e5a',
      definicion: 'Complicación de la nefritis lúpica (ver esa ficha): lesión de microangiopatía trombótica en la biopsia, presente en hasta 20% de las nefritis, sobre todo con antifosfolípidos, y de peor pronóstico (EULAR).',
      fisiopatologia: 'Tres causas con tratamientos distintos: púrpura trombótica trombocitopénica asociada al LES (ADAMTS13 de menos de 10%), microangiopatía mediada por complemento y nefropatía del SAF (KDIGO).',
      epidemiologia: 'Hasta 20% de las biopsias de nefritis lúpica (EULAR).',
      factores_riesgo: [
        'Anticuerpos antifosfolípido',
        'Nefritis lúpica activa'
      ],
      clinica: 'Anemia hemolítica microangiopática, trombocitopenia y lesión renal aguda (EULAR).',
      criterios_dx: 'Ante la sospecha: actividad y anticuerpos de ADAMTS13 y antifosfolípidos, y riesgo de púrpura trombótica con la escala PLASMIC. ADAMTS13 de menos de 10%: púrpura trombótica asociada al LES. ADAMTS13 normal con antifosfolípidos negativos: buscar otras causas, entre ellas la mediada por complemento. ADAMTS13 normal con antifosfolípidos positivos: nefropatía del SAF (KDIGO).',
      laboratorio: 'Actividad y anticuerpos de ADAMTS13, antifosfolípidos, hemograma con frotis, LDH, haptoglobina y creatinina (KDIGO).',
      imagen: 'No aplica.',
      complementarios: 'Biopsia renal: la microangiopatía trombótica es una lesión vascular que no entra en los índices de actividad ni de cronicidad (KDIGO).',
      dx_diferencial: 'Las tres causas entre sí; y el SAF catastrófico si hay trombosis en otros órganos (EULAR).',
      tx_medico: 'Riesgo intermedio o alto en la escala PLASMIC: empezar plasmaféresis y glucocorticoide en el adulto sin esperar los resultados (KDIGO).',
      tx_farmacologico: 'Púrpura trombótica asociada al LES: plasmaféresis, glucocorticoide y rituximab, con o sin caplacizumab. Mediada por complemento: considerar eculizumab. Nefropatía del SAF: anticoagulación, con o sin plasmaféresis (KDIGO). La EULAR añade la evidencia emergente del eculizumab en la nefritis con microangiopatía en la biopsia (EULAR).',
      tx_intervencionista: 'Plasmaféresis (KDIGO).',
      criterios_uci: 'Púrpura trombótica con riesgo intermedio o alto: plasmaféresis urgente (KDIGO).',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'Hematología y nefrología, en un centro con plasmaféresis.',
      seguimiento_hospitalario: 'Plaquetas, LDH y creatinina durante la plasmaféresis.',
      seguimiento_ambulatorio: 'La de la nefritis lúpica.',
      pronostico: 'Empeora el pronóstico renal (EULAR).',
      algoritmo: [
        'Nefritis con anemia hemolítica, trombocitopenia o lesión renal aguda',
        'ADAMTS13 (actividad y anticuerpos), antifosfolípidos, PLASMIC',
        'Riesgo intermedio o alto: plasmaféresis y glucocorticoide ya',
        'ADAMTS13 bajo: añadir rituximab; complemento: eculizumab; SAF: anticoagular'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El LES se lleva en la consulta, y entra en el hospital por cuatro puertas: la inducción de una nefritis o de un LES grave, la citopenia grave, la complicación trombótica (SAF catastrófico, microangiopatía) y la infección del inmunodeprimido.',
    parametros: [
      'Temperatura y PCR: la fiebre con PCR alta es infección hasta demostrar lo contrario',
      'Creatinina, potasio, proteinuria y PA durante la inducción de la nefritis',
      'Plaquetas y signos de sangrado en la trombocitopenia grave',
      'Hemólisis, plaquetas y creatinina si se sospecha microangiopatía trombótica',
      'Glucemia y PA con los pulsos de metilprednisolona',
      'Anticoagulación e INR en el SAF'
    ],
    criterios_uci_general: 'LES que amenaza un órgano mayor (cerebritis, mielitis, neumonitis, vasculitis mesentérica), plaquetas de menos de 20 × 10⁹/L con sangrado, cuadro tipo púrpura trombótica o síndrome hemofagocítico, SAF catastrófico y sepsis.',
    criterios_tips_general: 'Embarazo: hidroxicloroquina, azatioprina, inhibidores de la calcineurina y glucocorticoide son compatibles; micofenolato, ciclofosfamida, metotrexato y leflunomida, no. Antifosfolípidos: nada de ACOD tras una trombosis arterial ni de rivaroxabán en la triple positividad.',
    criterios_trasplante_general: 'Reumatología siempre; nefrología en la nefritis, dermatología en el lupus cutáneo refractario y consulta experta en la nefritis que no responde o recae.',
    prevencion: 'No hay prevención primaria del LES. Lo que se previene es el daño: diagnóstico temprano, cribado renal en cada visita, hidroxicloroquina para todos, glucocorticoide mínimo, vacunas (zóster, papiloma, gripe, COVID-19, neumococo), hueso, riesgo cardiovascular, nefroprotección y cribado de neoplasias (EULAR 5/D), fotoprotección y dejar de fumar.'
  }
};

export const compCites = {
  'Lupus eritematoso sistémico': {
    definicion: [2, 1], fisiopatologia: [2, 1], epidemiologia: [4, 1, 3], factores_riesgo: [4, 3, 1],
    clinica: [2, 3], criterios_dx: [2, 1], laboratorio: [2, 3], imagen: [2], complementarios: [1, 3, 2],
    dx_diferencial: [2], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1],
    criterios_uci: [1], criterios_tips: [2, 1], criterios_trasplante: [1], seguimiento_hospitalario: [1],
    seguimiento_ambulatorio: [1], pronostico: [1, 3]
  },
  'Lupus cutáneo y mucoso': {
    definicion: [2], fisiopatologia: [2, 1], epidemiologia: [2, 1], factores_riesgo: [1, 3], clinica: [2],
    criterios_dx: [2, 1], laboratorio: [2], complementarios: [2, 1], dx_diferencial: [1, 2],
    tx_medico: [1, 3], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1],
    seguimiento_ambulatorio: [1], pronostico: [2, 1]
  },
  'Artritis y serositis lúpicas': {
    definicion: [2], fisiopatologia: [1], epidemiologia: [2], factores_riesgo: [1], clinica: [2, 1], criterios_dx: [2, 1],
    laboratorio: [2], imagen: [2], complementarios: [2], dx_diferencial: [2], tx_medico: [1],
    tx_farmacologico: [1], criterios_tips: [1], seguimiento_ambulatorio: [1]
  },
  'Nefritis lúpica': {
    definicion: [3, 2], fisiopatologia: [2, 3, 1], epidemiologia: [3, 1], factores_riesgo: [3, 1],
    clinica: [3], criterios_dx: [3, 2], laboratorio: [3], complementarios: [3, 1], dx_diferencial: [3, 2, 1],
    tx_medico: [1, 3], tx_farmacologico: [1, 3], tx_intervencionista: [3], criterios_uci: [3],
    criterios_tips: [3, 1], criterios_trasplante: [1], seguimiento_hospitalario: [3],
    seguimiento_ambulatorio: [1, 3], pronostico: [1, 3]
  },
  'Lupus neuropsiquiátrico': {
    definicion: [1, 2], fisiopatologia: [1], epidemiologia: [1, 2], factores_riesgo: [1, 5], clinica: [2, 1],
    criterios_dx: [1, 2], laboratorio: [2, 1], imagen: [1], complementarios: [1], dx_diferencial: [2],
    tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1]
  },
  'Citopenias autoinmunes del LES': {
    definicion: [2], fisiopatologia: [1], epidemiologia: [2], factores_riesgo: [1], clinica: [1],
    criterios_dx: [2, 1], laboratorio: [2, 1], dx_diferencial: [1, 2], tx_medico: [1], tx_farmacologico: [1],
    tx_intervencionista: [1], criterios_uci: [1], criterios_tips: [1], seguimiento_ambulatorio: [1],
    pronostico: [1]
  },
  'LES con anticuerpos antifosfolípido': {
    definicion: [2, 1], fisiopatologia: [5, 1], epidemiologia: [2], factores_riesgo: [5], clinica: [5],
    criterios_dx: [2, 4, 5], laboratorio: [2, 5], dx_diferencial: [2], tx_medico: [5],
    tx_farmacologico: [1, 5], criterios_tips: [4], seguimiento_hospitalario: [5],
    seguimiento_ambulatorio: [5], pronostico: [1]
  },
  'Embarazo y planificación familiar en el LES': {
    definicion: [4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [4],
    criterios_dx: [4, 3], laboratorio: [4], imagen: [4], complementarios: [4], dx_diferencial: [4],
    tx_medico: [4], tx_farmacologico: [4, 3, 5], criterios_tips: [4],
    seguimiento_hospitalario: [5], seguimiento_ambulatorio: [4], pronostico: [4]
  },
  'Infección grave en el paciente con LES': {
    definicion: [2, 3], fisiopatologia: [1, 3], epidemiologia: [3, 1], clinica: [2], criterios_dx: [2, 1],
    laboratorio: [2, 3], dx_diferencial: [2], tx_medico: [1], tx_farmacologico: [1, 3], criterios_tips: [5],
    seguimiento_hospitalario: [1], seguimiento_ambulatorio: [1], pronostico: [3]
  },
  'Daño por glucocorticoides': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1, 3],
    criterios_dx: [1, 3], imagen: [3], complementarios: [3], tx_medico: [1], tx_farmacologico: [1, 3],
    criterios_tips: [4, 1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Retinopatía por hidroxicloroquina': {
    definicion: [1], fisiopatologia: [1, 3], epidemiologia: [1], factores_riesgo: [1, 3], clinica: [3],
    criterios_dx: [3, 1], laboratorio: [3, 1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1],
    criterios_tips: [3], criterios_trasplante: [1], seguimiento_ambulatorio: [3], pronostico: [1]
  },
  'Toxicidad de la ciclofosfamida': {
    definicion: [3], fisiopatologia: [3], epidemiologia: [1], factores_riesgo: [3], clinica: [3],
    criterios_dx: [3], complementarios: [3], tx_medico: [3], tx_farmacologico: [4, 3],
    tx_intervencionista: [3], criterios_tips: [3, 4], seguimiento_ambulatorio: [3, 4], pronostico: [3]
  },
  'Síndrome antifosfolípido catastrófico': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [5], clinica: [1],
    criterios_dx: [1], laboratorio: [1], tx_medico: [1, 5], tx_farmacologico: [5, 1],
    tx_intervencionista: [5], criterios_tips: [5], pronostico: [1]
  },
  'Microangiopatía trombótica en la nefritis lúpica': {
    definicion: [1], fisiopatologia: [3], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [3], laboratorio: [3], complementarios: [3], dx_diferencial: [1], tx_medico: [3],
    tx_farmacologico: [3, 1], tx_intervencionista: [3], criterios_uci: [3], pronostico: [1]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar en un paciente con LES o con sospecha de LES';
export const estigmas = [
  { s: 'Fiebre en un paciente con LES y PCR alta', p: 'Infección', desc: 'Se sospecha primero una infección: la fiebre solo cuenta como LES si nada la explica mejor, y las infecciones son una causa principal de muerte.' },
  { s: 'Tira de orina con proteínas 2+ o cociente proteína/creatinina de más de 500 mg/g', p: 'Nefritis lúpica', desc: 'Cuantificar: con 500 mg/día o más en 24 h, considerar biopsia renal. Puede ser silente durante mucho tiempo.' },
  { s: 'Eritema malar o exantema maculopapular generalizado', p: 'Lupus cutáneo agudo', desc: 'El criterio mucocutáneo de más peso (6 puntos). Fotoprotección, tópicos e hidroxicloroquina.' },
  { s: 'Placas eritematovioláceas con cicatriz atrófica y tapones foliculares en la piel cabelluda', p: 'Lupus discoide', desc: 'Deja alopecia cicatricial permanente; suma 4 puntos, como el subagudo.' },
  { s: 'Ictus isquémico en una mujer joven con LES', p: 'Antifosfolípidos', desc: 'Anticoagulación con antivitamina K a largo plazo; los ACOD aumentan la trombosis arterial y el ictus.' },
  { s: 'Plaquetas de menos de 20 000 en un LES', p: 'Trombocitopenia autoinmune grave', desc: 'Glucocorticoide a dosis alta con o sin inmunoglobulina IV, rituximab precoz y un inmunosupresor de mantenimiento.' },
  { s: 'Embarazada con anti-Ro/SSA', p: 'Bloqueo cardiaco congénito', desc: 'Ecocardiografía fetal si se sospecha arritmia o miocarditis fetal.' },
  { s: 'Años de hidroxicloroquina y alteración visual', p: 'Retinopatía tóxica', desc: 'Fondo de ojo basal y anual, sobre todo tras 5 años; más estrecho con enfermedad renal, maculopatía o tamoxifeno.' }
];

export const escalaRefs = {
  'Criterios de clasificación EULAR/ACR 2019 (calculadora disponible)': [2],
  'Gravedad del LES extrarrenal y escalón de tratamiento (calculadora disponible)': [1],
  'Cuándo biopsiar el riñón (calculadora disponible)': [3],
  'Clases ISN/RPS de la nefritis lúpica': [2, 3],
  'Índices de actividad y cronicidad de la biopsia (NIH)': [3],
  'Respuesta al tratamiento de la nefritis (calculadora disponible)': [3, 1],
  'Dosis de hidroxicloroquina (calculadora disponible)': [1, 3],
  'Perfil de antifosfolípidos de alto riesgo': [5, 1],
  'Pautas de inducción de la nefritis proliferativa': [3, 1]
};

export const escalaCalc = {
  'Criterios de clasificación EULAR/ACR 2019 (calculadora disponible)': 'criteriosLes2019',
  'Gravedad del LES extrarrenal y escalón de tratamiento (calculadora disponible)': 'gravedadLesExtrarrenal',
  'Cuándo biopsiar el riñón (calculadora disponible)': 'biopsiaRenalLes',
  'Respuesta al tratamiento de la nefritis (calculadora disponible)': 'respuestaNefritisLupica',
  'Dosis de hidroxicloroquina (calculadora disponible)': 'dosisHidroxicloroquina'
};

export const compGroups = [
  { title: 'La enfermedad', items: ['Lupus eritematoso sistémico'] },
  { title: 'Afectación por órganos', items: ['Lupus cutáneo y mucoso', 'Artritis y serositis lúpicas', 'Nefritis lúpica', 'Lupus neuropsiquiátrico', 'Citopenias autoinmunes del LES'] },
  { title: 'Situaciones especiales', items: ['LES con anticuerpos antifosfolípido', 'Embarazo y planificación familiar en el LES'] },
  { title: 'Complicaciones', items: ['Infección grave en el paciente con LES', 'Daño por glucocorticoides', 'Retinopatía por hidroxicloroquina', 'Toxicidad de la ciclofosfamida', 'Síndrome antifosfolípido catastrófico', 'Microangiopatía trombótica en la nefritis lúpica'] }
];

export const complicacionesIntro = 'Las fichas van en niveles. La primera es la enfermedad, con los campos completos. Las cinco siguientes son la afectación por órganos, y la nefritis, hito mayor de la enfermedad, se desarrolla entera. Dos más son situaciones especiales: los antifosfolípidos y el embarazo. Las SEIS últimas son complicaciones, de la enfermedad o de su tratamiento: su definición dice de qué ficha dependen. El tema no repite lo que ya está en otros: la nefritis dentro de las glomerulopatías en Glomerulopatías y síndromes glomerulares, los criterios de laboratorio del SAF en Coagulación y trombofilias, y el taponamiento en Pericarditis y miocarditis.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo derivar',
  monitorizacionTitulo: 'Vigilancia en el hospital',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El diagnóstico del LES es clínico y se apoya en la serología. Los ANA son la puerta de entrada (positivos en casi todos), y los anti-dsDNA, los anti-Sm y el complemento bajo son lo específico. El riñón se criba siempre, con creatinina, sedimento y cociente proteína/creatinina, porque la nefritis puede no dar síntomas. La imagen confirma los derrames y la biopsia renal clasifica la nefritis y decide el tratamiento.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y criterios' },
  { id: 'complicaciones', label: 'Órganos y complicaciones' },
  { id: 'seguimiento', label: 'Vigilancia y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'LUPUS ERITEMATOSO SISTÉMICO', color: '#8a3b5c', target: 'definicion' },
  branches: [
    { title: 'Clasificación', sub: 'EULAR/ACR 2019: ANA y 10 puntos', color: '#8a3b5c', target: 'clasificacion' },
    { title: 'Órganos', sub: 'Piel, articulaciones, sangre, cerebro', color: '#7a4a6b', target: 'complicaciones' },
    { title: 'Nefritis', sub: 'Biopsia, clase y respuesta', color: '#6b2e3f', target: 'complicaciones', leaves: [
      { title: 'Biopsia', sub: 'Proteinuria de 500 mg/día', color: '#7a3b4b', target: 'clasificacion' },
      { title: 'Inducción', sub: 'Euro-Lupus o micofenolato', color: '#5a2e3f', target: 'complicaciones' },
      { title: 'Objetivos', sub: '3, 6 y 12 meses', color: '#3f6b52', target: 'clasificacion' }
    ] },
    { title: 'Tratamiento', sub: 'Hidroxicloroquina y 5 mg o menos', color: '#2f5d62', target: 'clasificacion' },
    { title: 'Antifosfolípidos y embarazo', sub: 'Aspirina, antivitamina K, planificación', color: '#2e4a6b', target: 'complicaciones' },
    { title: 'Prevención', sub: 'Infecciones, hueso, retina', color: '#3d5a73', target: 'seguimiento' }
  ]
};

export const diagCites = { laboratorio: [2, 3], no_invasivos: [1, 2, 3], imagen: [2, 3, 4] };
export const clasificacionCite = [2, 1, 3];
export const seguimientoCite = [1, 3, 4];
export const figurasDefinicion = [];
export const figurasClasificacion = ['criterios-eular-acr-2019'];

export const figuras = {
  'criterios-eular-acr-2019': {
    titulo: 'Criterios de clasificación del LES EULAR/ACR 2019',
    fuente: 'Aringer M, et al. 2019 European League Against Rheumatism/American College of Rheumatology Classification Criteria for Systemic Lupus Erythematosus. Arthritis Rheumatol 2019, figura 2 y Tablas 1 y 2.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Dominio</th><th>Criterio</th><th>Puntos</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Entrada</td><td>ANA de 1:80 o más en HEp-2, o prueba equivalente, alguna vez</td><td><span class="figure-tag dys">Obligatorio</span></td></tr>
            <tr><td class="figure-org">Constitucional</td><td>Fiebre de más de 38,3 °C</td><td>2</td></tr>
            <tr><td class="figure-org">Hematológico</td><td>Leucopenia de menos de 4000/mm³ · Trombocitopenia de menos de 100 000/mm³ · Hemólisis autoinmune</td><td>3 · 4 · 4</td></tr>
            <tr><td class="figure-org">Neuropsiquiátrico</td><td>Delirium · Psicosis · Convulsión</td><td>2 · 3 · 5</td></tr>
            <tr><td class="figure-org">Mucocutáneo</td><td>Alopecia sin cicatriz · Úlceras orales · Lupus subagudo o discoide · Lupus cutáneo agudo</td><td>2 · 2 · 4 · 6</td></tr>
            <tr><td class="figure-org">Seroso</td><td>Derrame pleural o pericárdico · Pericarditis aguda</td><td>5 · 6</td></tr>
            <tr><td class="figure-org">Musculoesquelético</td><td>Afectación articular</td><td>6</td></tr>
            <tr><td class="figure-org">Renal</td><td>Proteinuria de más de 0,5 g/24 h · Nefritis clase II o V · Nefritis clase III o IV</td><td>4 · 8 · 10</td></tr>
            <tr><td class="figure-org">Antifosfolípidos</td><td>Anticardiolipina, anti-β2-glicoproteína I o anticoagulante lúpico</td><td>2</td></tr>
            <tr><td class="figure-org">Complemento</td><td>C3 o C4 bajo · C3 y C4 bajos</td><td>3 · 4</td></tr>
            <tr><td class="figure-org">Específicos</td><td>Anti-dsDNA o anti-Sm</td><td>6</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box"><strong>Se clasifica con 10 puntos o más y al menos un criterio clínico.</strong> En cada dominio cuenta solo el criterio de más peso; basta con que haya ocurrido una vez, no tienen que coincidir en el tiempo, y ninguno cuenta si otra causa lo explica mejor. Son criterios de clasificación: no sirven para diagnosticar ni para negar un tratamiento.</div>`
  },
  'tratamiento-nefritis-lupica': {
    titulo: 'Nefritis lúpica proliferativa: inducción, mantenimiento y objetivos',
    fuente: 'Fanouriakis A, et al. EULAR recommendations for the management of systemic lupus erythematosus: 2023 update. Ann Rheum Dis 2024, recomendaciones 8 a 10 y figura 2; KDIGO 2021 Glomerular Diseases, figuras 89, 91 y 95.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Fase</th><th>Qué se da</th><th>Detalle</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Todos</td><td>Hidroxicloroquina; IECA o ARA-II con PA de menos de 130/80</td><td>Considerar un iSGLT2 en el mantenimiento con filtrado bajo o proteinuria persistente</td></tr>
            <tr><td class="figure-org">Glucocorticoide</td><td>Pulsos de metilprednisolona, luego prednisona oral</td><td>0,3 a 0,5 mg/kg/día, bajada a 5 mg/día o menos lo antes posible</td></tr>
            <tr><td class="figure-org">Inducción</td><td>Euro-Lupus o micofenolato</td><td>Ciclofosfamida 500 mg IV cada 2 semanas, 6 dosis; o micofenolato de mofetilo 2 a 3 g/día</td></tr>
            <tr><td class="figure-org">Combinación</td><td>Más belimumab, o micofenolato más voclosporina o tacrolimus</td><td>Considerar desde el inicio; voclosporina con filtrado de 45 o más</td></tr>
            <tr><td class="figure-org">Alto riesgo renal</td><td>Ciclofosfamida IV a dosis alta (NIH)</td><td>Filtrado bajo, semilunas celulares, necrosis fibrinoide o inflamación intersticial grave</td></tr>
            <tr><td class="figure-org">Mantenimiento</td><td>Micofenolato (o azatioprina), con el belimumab si se usó</td><td>3 años o más; la ciclofosfamida no se mantiene</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box"><strong>Objetivos (EULAR):</strong> proteinuria 25% menor a los 3 meses, 50% menor a los 6 y de menos de 0,5 a 0,7 g/día a los 12, con el filtrado dentro del 10% del basal. <strong>Si no se alcanzan (KDIGO):</strong> comprobar la adherencia y las dosis, repetir la biopsia si se sospecha cronicidad u otro diagnóstico, y cambiar de pauta.</div>`
  }
};
