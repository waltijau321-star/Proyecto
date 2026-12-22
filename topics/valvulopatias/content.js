// topics/valvulopatias/content.js - Valvulopatias nativas y protesicas, fiebre reumatica y cardiopatia
// reumatica. Septimo tema del bloque II (Sistema Cardiovascular), segun .claude/cardiovascular-fuentes.md.
// Cubre dos items del temario: "Valvulopatias nativas y protesicas" y "Cardiopatia reumatica".
//
// FUENTES (indices de compCites, base 1):
//   [1] ESC/EACTS 2021 de valvulopatias (Vahanian, Beyersdorf), en Bibliografia/I. Sistema
//       Cardiovascular/Enfermedad valvular, pericardica y miocardica/. Es la version anticipada del
//       articulo (72 paginas, "Downloaded from ... advance-article ... on 28 August 2021"); la pagina
//       del PDF coincide con la impresa. Se cita con la referencia definitiva del volumen.
//       LIMITE DECLARADO: existe una ESC/EACTS 2025 de valvulopatias y NO esta en el repo. Todo el tema
//       sigue la de 2021; donde la de 2025 haya cambiado un umbral o una clase, este tema no lo sabe.
//   [2] OMS 2024 de prevencion y diagnostico de la fiebre reumatica y la cardiopatia reumatica, misma
//       carpeta. Licencia CC BY-NC-SA 3.0 IGO. La pagina impresa es la del PDF menos 20.
//   La ESC dice "for personal use only"; ninguna de las dos trae clausula de mineria de texto ni de IA
//   (comprobado el 4 dic 2026).
//
// PASAJES QUE SOSTIENEN LAS CITAS MAS DELICADAS (frase de la fuente):
//   - Estenosis aortica grave de alto gradiente, p21: "mean gradient >=40 mmHg, peak velocity
//     >=4.0 m/s and valve area <=1 cm2 (or <=0.6 cm2/m2)". Figura 3 (p22, leida como imagen): reserva
//     de flujo ">20% increase in stroke volume in response to low-dose dobutamine"; seudograve
//     "AVA >1.0 cm2 with increased flow"; calcio "men >3000, women >1600 = highly likely; men >2000,
//     women >1200 = likely; men <1600, women <800 = unlikely".
//   - BNP en la estenosis aortica asintomatica, tabla de p26: "Markedly elevated BNP levels (>3x age-
//     and sex-corrected normal range) confirmed by repeated measurements and without other
//     explanation" (IIa B).
//   - Modo de intervenir, p26: SAVR "<75 years and STS-PROM/EuroSCORE II <4%" o no aptos para TAVI
//     transfemoral (I B); TAVI ">=75 years" o "STS-PROM/EuroSCORE II >8%" o no aptos para cirugia (I A).
//   - Insuficiencia aortica, p19: "Ascending aortic surgery should be considered ... >=55 mm in all
//     patients. >=45 mm in the presence of Marfan syndrome and additional risk factors or patients with
//     a TGFBR1 or TGFBR2 mutation ... >=50 mm in the presence of a bicuspid valve with additional risk
//     factors or coarctation" (IIa C). p20: IECA y dihidropiridinas "not recommended" para retrasar la
//     cirugia.
//   - Insuficiencia mitral secundaria, p31: el tratamiento de la IC "should be the first and essential
//     step ... sacubitril/valsartan, sodium-glucose co-transporter 2 inhibitors and/or ivabradine";
//     p32: "Valve intervention is generally not an option when LVEF is <15%".
//   - Estenosis mitral, p35: con FA y estenosis moderada a grave, antivitamina K y no anticoagulantes
//     directos (III C).
//   - INR, p41 y Tabla 10; p42: "In asymptomatic patients with INR >10, the VKA must be stopped and
//     oral vitamin K (2.5-5 mg) prescribed"; entre 4,5 y 10 "a small dose of oral vitamin K (1-2 mg)
//     can be considered on an individual basis". Sangrado mayor, p41: "10 mg vitamin K ... slow i.v.
//     infusion and repeated every 12 h if needed", INR "at 30 min and every 4-6 h".
//   - Embarazo, p49: "<5 mg/day warfarin, oral anticoagulants throughout pregnancy and a change to UFH
//     before delivery"; anti-Xa "0.8-1.2 IU/mL, aortic ... 1.0-1.2 IU/mL, mitral and right sided".
//   - Profilaxis secundaria, ESC p18: "benzathine benzyl penicillin 1.2 MUI every 3 to 4 weeks over 10
//     years. Lifelong prophylaxis should be considered in high-risk patients".
//   - Criterios de Jones, OMS Tabla 1 (p18, leida como imagen). LA TABLA SE CONTRADICE CON SU TEXTO:
//     entre los menores de la poblacion de riesgo moderado o alto escribe "Monoarthritis", que ya es
//     criterio MAYOR en esa misma columna, mientras el texto de 4.5.1 dice "monoarthralgia and
//     low-grade fever are considered minor criteria in moderate- or high-risk populations". El tema y
//     la calculadora siguen al texto en la monoartralgia. La fiebre queda en ">=38.5 C", que es lo
//     unico que la tabla da con numero; la calculadora lo dice en una nota.
//   - Suspension de la profilaxis en ninos, OMS p30: "it may be reasonable to discontinue antibiotic
//     prophylaxis in children with normal echocardiography after 1 to 2 years" (insuficiencias leves
//     aisladas).
//
// LO QUE NO SE ESCRIBE PORQUE NO HAY FUENTE EN EL REPO:
//   - La semiologia (soplos, pulsos, frémitos): ninguna de las dos guias la describe. Se enlaza a
//     `exploracion-cardiovascular`, que ya la tiene.
//   - Dosis del antibiotico de la faringitis: la OMS remite a la lista AWaRe, que no esta.
//   - Duracion de la profilaxis secundaria segun la OMS: no la fija y remite a las guias nacionales o
//     a la WHF; la cifra de 10 anos es de la ESC.
//   - Criterios ecocardiograficos de la WHF 2023 para la cardiopatia reumatica: la OMS los menciona y
//     no los reproduce.
//   - Profilaxis de la endocarditis: la tiene `endocarditis-infecciosa` (ESC 2023); aqui solo se nombra.
//
// JERARQUIA DE LAS FICHAS, segun el esquema universal de enfermedad: las ONCE primeras son las
// valvulopatias, la fiebre y la cardiopatia reumaticas, las protesis y el embarazo (campos completos);
// las CUATRO ultimas son complicaciones, y su `definicion` arranca diciendo de que fichas dependen.

export const meta = {
  id: 'valvulopatias',
  titulo: 'Valvulopatías',
  subtitulo: 'Medicina Interna',
  accent: '#6b4c2e'
};

export const definicionText = `<p style="margin:0 0 14px;">Una valvulopatía se estudia con tres preguntas: <strong>qué lesión es, cuánto pesa y qué le está haciendo al corazón</strong>. El ecocardiograma contesta las tres: confirma el diagnóstico, la causa y el mecanismo, mide la gravedad integrando varios parámetros y muestra las consecuencias (dilatación y función de los ventrículos, tamaño de la aurícula, presión pulmonar).</p>
<p style="margin:0 0 14px;">La indicación de intervenir llega por dos caminos. Uno son los <strong>síntomas</strong>, que en el anciano pueden estar escondidos detrás de una actividad reducida y que la prueba de esfuerzo desenmascara. El otro son los <strong>marcadores de daño en el asintomático</strong>: la FEVI, los diámetros del ventrículo, la aurícula, la presión pulmonar y la FA. Cómo intervenir (cirugía, TAVI, reparación borde a borde, comisurotomía) lo decide un Heart Team con la edad, el riesgo quirúrgico y la anatomía.</p>
<p style="margin:0;">El tema sigue la <strong>ESC/EACTS 2021</strong> (existe una edición de 2025 que no está en la bibliografía del sitio) y, para la fiebre reumática, la <strong>OMS 2024</strong>. Cierra con las prótesis: cuál elegir, cómo anticoagularlas y qué complicaciones dan.</p>`;

// Pasajes leidos el 22 dic 2026. Vahanian 2021, p. 6 (Heart Team), 14 (preguntas esenciales y ecocardiograma) y 15 (prueba de esfuerzo).
export const definicionCite = [1];

export const bibliografia = [
  'Vahanian A, Beyersdorf F, Praz F, Milojevic M, Baldus S, Bauersachs J, et al. 2021 ESC/EACTS Guidelines for the management of valvular heart disease. Developed by the Task Force for the management of valvular heart disease of the European Society of Cardiology (ESC) and the European Association for Cardio-Thoracic Surgery (EACTS). Eur Heart J. 2022;43(7):561-632. doi:10.1093/eurheartj/ehab395.',
  'World Health Organization. WHO guideline on the prevention and diagnosis of rheumatic fever and rheumatic heart disease. Geneva: World Health Organization; 2024. Licence: CC BY-NC-SA 3.0 IGO.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Valvulopatía asintomática',
      tituloB: 'Valvulopatía sintomática o aguda',
      compensada: 'El ecocardiograma es la prueba clave: confirma el diagnóstico, la causa, el mecanismo, la gravedad y el pronóstico. Muchos pacientes «asintomáticos» han reducido su actividad sin advertirlo; la prueba de esfuerzo desenmascara los síntomas y es segura en ellos. En el asintomático, el momento de intervenir lo marcan la FEVI, los diámetros del ventrículo, la aurícula, la presión pulmonar, la FA y, en algunos casos, los péptidos natriuréticos. La semiología de cada soplo está en Exploración cardiovascular.',
      descompensada: 'Con síntomas, la valvulopatía grave tiene en general indicación de intervenir, y el modo lo decide el Heart Team según la edad, el riesgo quirúrgico, la fragilidad y la anatomía. Las formas agudas, como la insuficiencia mitral aguda grave o la trombosis obstructiva de una prótesis, necesitan cirugía urgente. Solo se renuncia a intervenir cuando la comorbilidad hace improbable que mejoren la calidad de vida o la supervivencia.'
    },
    laboratorio: [
      { prueba: 'Péptidos natriuréticos (BNP, NT-proBNP)', utilidad: 'En el asintomático ayudan a decidir el momento de intervenir. En la estenosis aórtica, un BNP de más de 3 veces lo normal para la edad y el sexo, confirmado y sin otra explicación, apoya la intervención (IIa B); en la insuficiencia mitral primaria, un BNP bajo se asocia a baja mortalidad.' },
      { prueba: 'Pruebas de hemólisis', utilidad: 'Forman parte del seguimiento rutinario de los portadores de prótesis: la hemólisis orienta a una fuga paravalvular.' },
      { prueba: 'INR', utilidad: 'Guía la antivitamina K de por vida de la prótesis mecánica, con un objetivo (mediana, no rango) según la Tabla 10. Por encima de 4,5, el sangrado crece de forma exponencial.' },
      { prueba: 'Anti-Xa', utilidad: 'En la embarazada con prótesis mecánica tratada con heparina de bajo peso molecular: 0,8 a 1,2 UI/mL en la aórtica y 1,0 a 1,2 UI/mL en la mitral o derecha.' },
      { prueba: 'VSG y PCR', utilidad: 'Criterio menor de Jones: VSG de 60 mm/h o más en población de bajo riesgo, de 30 o más en la de riesgo moderado o alto, o PCR de 3,0 mg/dL o más (por encima del límite normal del laboratorio).' }
    ],
    no_invasivos: [
      { metodo: 'Ecocardiograma transtorácico', interpretacion: 'Prueba clave en toda valvulopatía: diagnóstico, causa, mecanismo, gravedad y pronóstico. La gravedad se establece integrando varios parámetros, no con uno solo. En la estenosis aórtica se mide con la presión arterial controlada.', cutoff: 'Umbrales en la figura de gravedad' },
      { metodo: 'Ecocardiograma transesofágico', interpretacion: 'Si el transtorácico es subóptimo o se sospecha trombosis, disfunción protésica o endocarditis. Antes de la comisurotomía mitral, para descartar trombo en la aurícula izquierda.', cutoff: 'Trombo en la aurícula: contraindica la comisurotomía' },
      { metodo: 'Prueba de esfuerzo', interpretacion: 'Desenmascara los síntomas en el «asintomático», sobre todo en la estenosis aórtica, y es segura en él. NO se usa para buscar enfermedad coronaria en la valvulopatía grave: aporta poco y es arriesgada en la estenosis aórtica sintomática.', cutoff: 'Estenosis aórtica: caída de la presión de más de 20 mmHg' },
      { metodo: 'Eco de estrés con dobutamina a dosis bajas', interpretacion: 'En la estenosis aórtica de bajo flujo y bajo gradiente con FEVI reducida: demuestra la reserva de flujo y distingue la estenosis grave de la seudograve.', cutoff: 'Reserva: aumento del volumen latido de más de 20%' }
    ],
    imagen: [
      { modalidad: 'Resonancia cardiaca', hallazgos: 'Si el ecocardiograma es inadecuado o discordante. Es la referencia para los volúmenes y la función del VD, y en la insuficiencia mitral para los volúmenes del VI y de la aurícula.' },
      { modalidad: 'TC cardiaca', hallazgos: 'Aorta de más de 40 mm; calcio valvular en la estenosis aórtica de bajo flujo con FEVI conservada; prueba de elección para planear la TAVI; extensión del calcio en la estenosis mitral degenerativa; trombo frente a pannus en una prótesis.' },
      { modalidad: 'Coronariografía', hallazgos: 'Antes de la cirugía valvular en la valvulopatía grave con antecedentes cardiovasculares, sospecha de isquemia, disfunción sistólica del VI, varón de más de 40 años o mujer posmenopáusica, o un factor de riesgo cardiovascular (I C), y en la insuficiencia mitral secundaria grave (I C). Angio-TC coronaria si la probabilidad de enfermedad coronaria es baja (IIa C).' },
      { modalidad: 'Cinefluoroscopia', hallazgos: 'Movilidad de los elementos de una prótesis mecánica cuando se sospecha trombosis o pannus, junto con el ecocardiograma o la TC.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas de este tema contestan preguntas distintas. <strong>¿Es grave?</strong>: los umbrales ecocardiográficos de cada lesión, que se integran y nunca se leen por separado. <strong>¿Hay que intervenir?</strong>: las tablas de recomendaciones de la ESC/EACTS 2021, que separan al sintomático del asintomático con marcadores de daño. <strong>¿Cómo?</strong>: edad, riesgo quirúrgico (STS-PROM, EuroSCORE II, fragilidad) y anatomía, en el Heart Team. Y para las prótesis y la fiebre reumática: el INR objetivo, la elección de la prótesis y los criterios de Jones de la OMS.',
    escalas: [
      { nombre: 'Gravedad de la estenosis aórtica (calculadora disponible)', componentes: 'Velocidad máxima, gradiente medio, área valvular, índice de volumen latido, FEVI, reserva de flujo con dobutamina y calcio valvular por TC (Figura 3 de la ESC/EACTS 2021).', formula: 'Alto gradiente: gradiente medio de 40 mmHg o más o velocidad de 4 m/s o más. Bajo gradiente con área de 1 cm² o menos: medir el flujo (bajo con un índice de volumen latido de 35 mL/m² o menos).', interpretacion: 'Alto gradiente: grave sea cual sea la FEVI o el flujo, salvo un flujo alto reversible (anemia, hipertiroidismo, fístula arteriovenosa), que obliga a reevaluar. Bajo flujo con FEVI reducida: dobutamina; con reserva, grave si el área sigue en 1,0 cm² o menos y seudograve si la supera. Sin reserva o con FEVI conservada: calcio por TC (varones más de 3000, mujeres más de 1600 UA: muy probable; más de 2000 y 1200: probable; menos de 1600 y 800: improbable). Flujo normal con gradiente bajo: grave improbable. Moderada: área de 1,0 a 1,5 cm² o gradiente medio de 25 a 40 mmHg.' },
      { nombre: 'Estenosis aórtica: indicación y modo de intervenir (calculadora disponible)', componentes: 'Tabla de recomendaciones de la sección 5.2 y Figura 4 de la ESC/EACTS 2021.', formula: 'Síntomas, tipo de estenosis grave, FEVI, prueba de esfuerzo, marcadores de riesgo, edad, STS-PROM o EuroSCORE II y vía transfemoral.', interpretacion: 'Sintomática de alto gradiente o de bajo flujo con FEVI reducida y reserva: I B. Asintomática con FEVI de menos de 50% sin otra causa: I B; síntomas en el esfuerzo: I C. Modo: SAVR con menos de 75 años y riesgo de menos de 4% (I B); TAVI con 75 años o más, riesgo de más de 8% o no apto para cirugía (I A); el resto, una u otra (I B). No intervenir si la comorbilidad impide ganar calidad de vida o supervivencia más allá de 1 año (III C).' },
      { nombre: 'Insuficiencia aórtica: gravedad y cirugía (calculadora disponible)', componentes: 'Tabla 5 y tabla de recomendaciones de la sección 4.2 de la ESC/EACTS 2021.', formula: 'Grave: vena contracta de más de 6 mm, tiempo de hemipresión de menos de 200 ms, orificio regurgitante de 30 mm² o más, volumen regurgitante de 60 mL o más, inversión holodiastólica en la aorta descendente (más de 20 cm/s) y dilatación del VI.', interpretacion: 'Cirugía: sintomática (I B); asintomática con diámetro telesistólico de más de 50 mm o de más de 25 mm/m², o FEVI de 50% o menos (I B). Aorta: Marfan con 50 mm o más (I C); 55 mm o más en todos, 45 con Marfan y factores de riesgo o mutación TGFBR, 50 con bicúspide y factores de riesgo o coartación, y 45 si ya se opera la válvula (IIa C).' },
      { nombre: 'Insuficiencia mitral grave: criterios ecocardiográficos', componentes: 'Tabla 7 de la ESC/EACTS 2021.', formula: 'Vena contracta de 7 mm o más (8 en biplano); orificio regurgitante de 40 mm² o más; volumen regurgitante de 60 mL o más; fracción regurgitante de 50% o más; inversión sistólica en las venas pulmonares; onda E de más de 1,2 m/s; chorro que ocupa más de la mitad de la aurícula.', interpretacion: 'En la secundaria, el umbral baja: orificio de 30 mm² o más (orificio elíptico) y volumen de 45 mL o más con bajo flujo, siempre medidos bajo tratamiento óptimo de la insuficiencia cardiaca. Consecuencias: aurícula de 55 mm o más (60 mL/m²) y, en la primaria, diámetro telesistólico de 40 mm o más.' },
      { nombre: 'Cirugía en la insuficiencia mitral primaria (calculadora disponible)', componentes: 'Tabla de recomendaciones de la sección 6.1 y Figura 5 de la ESC/EACTS 2021.', formula: 'Síntomas, FEVI, diámetro telesistólico, FA, presión pulmonar sistólica, aurícula y riesgo quirúrgico.', interpretacion: 'Sintomática operable (I B). Asintomática con FEVI de 60% o menos o diámetro telesistólico de 40 mm o más (I B); con FA o presión pulmonar de más de 50 mmHg (IIa B); con riesgo bajo, aurícula dilatada y reparación durable probable (IIa B). La reparación es la técnica de elección (I B); TEER en el inoperable o de riesgo alto (IIb B).' },
      { nombre: 'Estenosis mitral: contraindicaciones de la comisurotomía percutánea', componentes: 'Tabla 8 de la ESC/EACTS 2021.', formula: 'Área de más de 1,5 cm²; trombo en la aurícula izquierda; insuficiencia mitral más que leve; calcificación grave o bicomisural; ausencia de fusión comisural; valvulopatía aórtica grave o estenosis e insuficiencia tricuspídeas graves que requieren cirugía; enfermedad coronaria que requiere bypass.', interpretacion: 'Con cualquiera de ellas, la comisurotomía no se hace y el tratamiento es quirúrgico. Además pesan en contra la edad avanzada, una comisurotomía previa, la clase NYHA IV, la FA permanente, la hipertensión pulmonar grave y una puntuación ecocardiográfica alta.' },
      { nombre: 'Insuficiencia tricuspídea grave', componentes: 'Tabla 9 de la ESC/EACTS 2021.', formula: 'Vena contracta de más de 7 mm; radio PISA de más de 9 mm; inversión sistólica del flujo en las venas hepáticas; onda E de 1 m/s o más; orificio regurgitante de 40 mm² o más; volumen regurgitante de 45 mL o más; dilatación del VD, la aurícula derecha y la cava inferior.', interpretacion: 'Por encima de grave están los grados masivo y torrencial. La estenosis tricuspídea es significativa con un gradiente medio de 5 mmHg o más a frecuencia normal. Un TAPSE de menos de 17 mm empeora el pronóstico.' },
      { nombre: 'INR objetivo de la prótesis mecánica (calculadora disponible)', componentes: 'Tabla 10 de la ESC/EACTS 2021: trombogenicidad de la prótesis y factores del paciente (prótesis mitral o tricuspídea, tromboembolia previa, FA, estenosis mitral de cualquier grado, FEVI de menos de 35%).', formula: 'Baja trombogenicidad: 2,5 sin factores, 3,0 con alguno. Media: 3,0 o 3,5. Alta: 3,5 o 4,0.', interpretacion: 'Es una mediana, no un rango. Antivitamina K de por vida; los anticoagulantes directos están contraindicados (III B). El autocontrol del INR reduce las complicaciones (I B).' },
      { nombre: 'Elección de la prótesis por edad y posición', componentes: 'Tabla de recomendaciones de la sección 11.1 de la ESC/EACTS 2021.', formula: 'Mecánica: menos de 60 años en aórtica o 65 en mitral (IIa B). Biológica: más de 65 en aórtica o 70 en mitral (IIa C).', interpretacion: 'Entre 60 y 65 años (aórtica) y 65 y 70 (mitral) hay una zona gris en que decide el conjunto. Por encima de la edad pesan la preferencia informada del paciente (I C), la posibilidad de anticoagular, el riesgo de degeneración acelerada, el deseo de embarazo y el riesgo de una reintervención.' },
      { nombre: 'Criterios de Jones revisados (calculadora disponible)', componentes: 'Tabla 1 de la OMS 2024, adaptada de la revisión de 2015. Siempre con evidencia de infección previa por estreptococo del grupo A.', formula: 'Primer episodio: 2 mayores, o 1 mayor y 2 menores. Recurrencia: 2 mayores, 1 mayor y 2 menores, o 3 menores.', interpretacion: 'Mayores: carditis clínica o subclínica, artritis (en bajo riesgo solo poliartritis; en riesgo moderado o alto también monoartritis y poliartralgia), corea, eritema marginado y nódulos subcutáneos. Menores: poliartralgia en bajo riesgo y monoartralgia en riesgo moderado o alto, fiebre, VSG o PCR elevadas y PR prolongado (salvo que la carditis ya sea mayor). Una manifestación articular cuenta como mayor o como menor, no como las dos.' },
      { nombre: 'Riesgo quirúrgico: STS-PROM, EuroSCORE II y fragilidad', componentes: 'Sección 3.6 de la ESC/EACTS 2021.', formula: 'STS-PROM y EuroSCORE II estiman la mortalidad operatoria; la fragilidad se mide con herramientas objetivas, no a simple vista.', interpretacion: 'No están validados en la cirugía tricuspídea aislada ni incluyen la fragilidad ni la aorta en porcelana. Un riesgo de menos de 4% con menos de 75 años inclina a la cirugía de la estenosis aórtica; de más de 8%, a la TAVI. Un filtrado de menos de 30 mL/min aumenta la mortalidad.' },
      { nombre: 'Profilaxis secundaria de la fiebre reumática', componentes: 'Sección 3.8 de la ESC/EACTS 2021 y recomendaciones de la OMS 2024.', formula: 'Penicilina benzatínica 1,2 millones de UI IM cada 3 a 4 semanas.', interpretacion: 'A toda persona con fiebre reumática o cardiopatía reumática (OMS, fuerte). La ESC la mantiene 10 años y de por vida en el de alto riesgo según la gravedad de la valvulopatía y la exposición al estreptococo; la OMS no fija la duración. Penicilina oral como alternativa aceptable; macrólidos si la alergia está confirmada.' },
      { nombre: 'Coronariografía antes de la cirugía valvular', componentes: 'Tabla de recomendaciones de la sección 3.7 de la ESC/EACTS 2021.', formula: 'Valvulopatía grave con cualquiera de: antecedentes cardiovasculares, sospecha de isquemia, disfunción sistólica del VI, varón de más de 40 años o mujer posmenopáusica, uno o más factores de riesgo cardiovascular (I C).', interpretacion: 'También en la insuficiencia mitral secundaria grave (I C). Angio-TC coronaria si la probabilidad es baja (IIa C). Estenosis coronaria de 70% o más: bypass junto con la cirugía valvular (I C); de 50 a 70%, considerarlo (IIa C).' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Estenosis aórtica',
      color: '#7a3b2e',
      definicion: 'Obstrucción a la salida del VI por una válvula aórtica que no abre bien. Es la valvulopatía primaria que más a menudo requiere cirugía o intervención transcatéter en Europa y Norteamérica. La grave de alto gradiente se define por un gradiente medio de 40 mmHg o más, una velocidad máxima de 4 m/s o más y un área de 1 cm² o menos (0,6 cm²/m² o menos).',
      fisiopatologia: 'La válvula calcificada impone una sobrecarga de presión al VI. El gradiente depende del flujo: con un volumen latido bajo (índice de 35 mL/m² o menos), una estenosis grave puede dar un gradiente bajo, ya sea por disfunción sistólica (FEVI de menos de 50%) o, con FEVI conservada, por un VI pequeño e hipertrófico, típico del anciano hipertenso. A la inversa, un flujo alto (anemia, hipertiroidismo, fístula arteriovenosa) eleva el gradiente sin que la estenosis sea más grave. La fibrosis miocárdica es un motor importante de la descompensación.',
      epidemiologia: 'Su prevalencia crece rápidamente con el envejecimiento de la población. En el anciano se asocia a menudo a amiloidosis cardiaca (incidencia de 9 a 15%). Las mujeres tienen más mortalidad que los varones por un diagnóstico, una valoración especializada y una derivación más tardíos.',
      factores_riesgo: [
        'Edad avanzada',
        'Calcificación valvular grave',
        'Velocidad máxima alta y progresión de 0,3 m/s al año o más',
        'Aumento del gradiente medio de más de 20 mmHg con el esfuerzo',
        'Hipertrofia grave del VI',
        'Péptidos natriuréticos o troponina elevados'
      ],
      clinica: 'Las guías no describen la semiología: el soplo, el pulso parvus et tardus y el frémito están en Exploración cardiovascular. Lo que decide la conducta son los síntomas, y pueden ser sutiles: muchos pacientes «asintomáticos» han limitado su actividad, y la prueba de esfuerzo los desenmascara. Con síntomas, el pronóstico es sombrío.',
      criterios_dx: 'Ecocardiograma con la presión arterial controlada. Grave de alto gradiente: gradiente medio de 40 mmHg o más, velocidad de 4 m/s o más y área de 1 cm² o menos; es grave sea cual sea la FEVI o el flujo. Con gradiente bajo y área de 1 cm² o menos, medir el flujo: si es bajo y la FEVI está reducida, eco con dobutamina (reserva: más de 20% de aumento del volumen latido; seudograve si el área pasa de 1,0 cm²); si la FEVI es normal, calcio por TC (varones más de 3000, mujeres más de 1600 UA: muy probable). Un cociente de velocidades de menos de 0,25 apoya la gravedad.',
      laboratorio: 'Los péptidos natriuréticos predicen la supervivencia sin síntomas. Un BNP de más de 3 veces lo normal para la edad y el sexo, confirmado con mediciones repetidas y sin otra explicación, apoya la intervención en el asintomático (IIa B). La troponina elevada también se asocia a peor evolución.',
      imagen: 'Ecocardiograma: diagnóstico, gravedad, calcificación, FEVI, grosor parietal y otras valvulopatías o enfermedad aórtica. TC: calcio valvular en el bajo flujo con FEVI conservada y prueba preferida para planear la TAVI. Resonancia para la fibrosis; gammagrafía con difosfonatos o resonancia si se sospecha amiloidosis por la clínica (neuropatía, datos hematológicos).',
      complementarios: 'Prueba de esfuerzo para estratificar al asintomático con estenosis grave. Coronariografía antes de la TAVI y de la cirugía. El cateterismo retrógrado no se hace salvo síntomas con pruebas no invasivas no concluyentes.',
      dx_diferencial: 'Seudoestenosis grave: el área pasa de 1,0 cm² cuando la dobutamina aumenta el flujo, y lo que hay es una miocardiopatía. Flujo alto reversible (anemia, hipertiroidismo, fístula arteriovenosa) que infla el gradiente. Miocardiopatía hipertrófica obstructiva, que también da flujo alto. Errores de medida que subestiman el gradiente, el flujo o el área.',
      tx_medico: 'Ningún tratamiento médico cambia la historia natural. La hipertensión se trata, ajustando los vasodilatadores para evitar la hipotensión. La insuficiencia cardiaca se trata según sus guías en quien no puede intervenirse. Al asintomático hay que educarlo para que consulte ante cualquier síntoma.',
      tx_farmacologico: 'Las estatinas no frenan la progresión. Los IECA son seguros si se vigila la presión arterial. La seudoestenosis grave recibe el tratamiento de la insuficiencia cardiaca.',
      tx_intervencionista: 'Sintomática de alto gradiente: intervenir (I B); también la de bajo flujo y bajo gradiente con FEVI reducida y reserva de flujo (I B); la de bajo flujo con FEVI normal, confirmada como grave (IIa C); y la de FEVI reducida sin reserva, sobre todo si el calcio confirma la gravedad (IIa C). Modo: SAVR con menos de 75 años y STS-PROM o EuroSCORE II de menos de 4%, o si no es apto para la vía transfemoral (I B); TAVI con 75 años o más, riesgo de más de 8% o no apto para cirugía (I A); el resto, una u otra según el Heart Team (I B). SAVR si se hace a la vez bypass, cirugía aórtica o de otra válvula (I C).',
      criterios_uci: 'Estenosis aórtica grave con inestabilidad hemodinámica: la valvuloplastia con balón puede considerarse como puente a la intervención definitiva (IIb C).',
      criterios_tips: 'Cirugía no cardiaca: si es urgente, se hace con monitorización estrecha; si es electiva y hay síntomas, primero la válvula; en el asintomático, la de riesgo bajo o intermedio es segura, pero si implica grandes cambios de volumen, primero la válvula. Valvuloplastia con balón como puente ante una cirugía no cardiaca urgente de alto riesgo (IIb C). Embarazo: se desaconseja y se trata antes la grave sintomática o la asintomática con FEVI de menos de 50% o prueba de esfuerzo anormal. Estenosis moderada (área de 1,0 a 1,5 cm² o gradiente medio de 25 a 40 mmHg) en cirugía de bypass: cambiar la válvula (IIa C).',
      criterios_trasplante: 'No se interviene si una comorbilidad grave hace improbable que la intervención mejore la calidad de vida o prolongue la supervivencia más de 1 año (III C). La estenosis de bajo flujo con FEVI conservada solo se interviene con síntomas y obstrucción significativa.',
      seguimiento_hospitalario: 'Tras la TAVI son más frecuentes las complicaciones vasculares, los trastornos de conducción que piden marcapasos y la fuga paravalvular; tras la cirugía, el sangrado, la lesión renal aguda y la FA nueva. Eso es lo que se vigila después de cada técnica.',
      seguimiento_ambulatorio: 'Grave asintomática: al menos cada 6 meses, con péptidos natriuréticos si se considera útil. Moderada: al menos anual. Leve en el joven sin calcificación significativa: cada 2 a 3 años. Tras una bioprótesis, quirúrgica o TAVI, eco a los 30 días como basal, al año y después anual.',
      pronostico: 'La estenosis grave sintomática tiene un pronóstico sombrío, y la intervención temprana está indicada en todos salvo comorbilidad grave o supervivencia esperada de menos de 1 año. En el asintomático predicen la evolución la edad, el calcio, la velocidad máxima y su progresión, el aumento del gradiente con el esfuerzo, la hipertrofia grave y los biomarcadores. La amiloidosis y la fibrosis persisten tras la intervención y empeoran el pronóstico a largo plazo.',
      algoritmo: [
        'Ecocardiograma con la presión arterial controlada',
        '¿Gradiente medio de 40 o más, o velocidad de 4 o más? Grave',
        'Gradiente bajo con área de 1 cm² o menos: medir el flujo',
        'Flujo bajo con FEVI reducida: dobutamina; con FEVI normal: calcio por TC',
        '¿Síntomas, o FEVI de menos de 50% sin otra causa? Intervenir',
        'Heart Team: SAVR o TAVI por edad, riesgo y acceso transfemoral'
      ]
    },
    {
      nombre: 'Insuficiencia aórtica',
      color: '#8a6a2e',
      definicion: 'Regurgitación diastólica de la aorta al VI por enfermedad primaria de las valvas, por alteración de la raíz y de la geometría de la aorta ascendente, o por ambas. Es grave con vena contracta de más de 6 mm, tiempo de hemipresión de menos de 200 ms, orificio regurgitante de 30 mm² o más, volumen regurgitante de 60 mL o más, o flujo holodiastólico invertido en la aorta descendente (velocidad telediastólica de más de 20 cm/s).',
      fisiopatologia: 'La regurgitación sobrecarga de volumen al VI, que se dilata; la dilatación del VI es uno de los criterios de gravedad. El ecocardiograma define el mecanismo y la anatomía de la raíz, porque de ellos depende si la válvula se puede reparar o preservar. Cuando la raíz está dilatada, la aorta se convierte en una indicación quirúrgica por sí misma.',
      epidemiologia: 'En los países de ingresos altos, la degenerativa sobre válvula tricúspide o bicúspide explica unas dos terceras partes de los casos (registro EURObservational II). Otras causas son la endocarditis infecciosa y la reumática. La aguda grave se debe sobre todo a endocarditis y, con menos frecuencia, a disección aórtica.',
      factores_riesgo: [
        'Válvula aórtica bicúspide',
        'Degeneración valvular',
        'Dilatación de la raíz o de la aorta ascendente',
        'Síndrome de Marfan y mutaciones TGFBR1 o TGFBR2 (Loeys-Dietz)',
        'Endocarditis infecciosa',
        'Cardiopatía reumática'
      ],
      clinica: 'La semiología (pulso celer, soplo diastólico en el foco de Erb) está en Exploración cardiovascular. La crónica puede no dar síntomas durante años mientras el VI se dilata, y por eso al asintomático se le opera por los diámetros y la FEVI, no por esperar a los síntomas.',
      criterios_dx: 'Ecocardiograma (Tabla 5): grave con vena contracta de más de 6 mm, tiempo de hemipresión de menos de 200 ms, orificio regurgitante de 30 mm² o más, volumen regurgitante de 60 mL o más, inversión holodiastólica en la aorta descendente de más de 20 cm/s y dilatación del VI. Se miden además la raíz y la aorta ascendente, que pueden indicar cirugía por sí solas.',
      laboratorio: 'No hay un biomarcador propio. En la valvulopatía asintomática en general, los péptidos natriuréticos ayudan a decidir el momento de intervenir.',
      imagen: 'Ecocardiograma para las valvas, el mecanismo y la raíz; resonancia si no es concluyente o hay discordancia. TC o resonancia si la aorta mide más de 40 mm. Ecocardiograma a los familiares de primer grado de quien tiene una válvula bicúspide.',
      complementarios: 'Coronariografía antes de la cirugía valvular con antecedentes, sospecha de isquemia, disfunción del VI, varón de más de 40 años o mujer posmenopáusica, o un factor de riesgo cardiovascular (I C); angio-TC coronaria si la probabilidad es baja (IIa C).',
      dx_diferencial: 'Enfermedad primaria de las valvas frente a dilatación de la raíz o de la aorta ascendente: la segunda cambia la cirugía (sustitución de la raíz, con preservación valvular en el joven). En la forma aguda, endocarditis frente a disección aórtica.',
      tx_medico: 'Revisión clínica y ecocardiográfica periódica del asintomático. En el Marfan, el betabloqueante es la base del tratamiento antes y después de la cirugía, para reducir el estrés de cizallamiento y el crecimiento de la aorta. En la válvula bicúspide con aorta dilatada se aconseja en la práctica betabloqueante o ARA-II, aunque sin estudios que lo respalden.',
      tx_farmacologico: 'IECA o dihidropiridinas pueden aliviar los síntomas en la grave crónica cuando la cirugía no es factible; no se recomiendan para retrasar la cirugía en el asintomático. Marfan: betabloqueante; ARA-II como alternativa si no se tolera. Tras la cirugía, si persisten la insuficiencia cardiaca o la hipertensión: IECA, ARA-II y betabloqueantes.',
      tx_intervencionista: 'Cirugía en la grave sintomática, con cualquier FEVI (I B). Asintomática: diámetro telesistólico de más de 50 mm o de más de 25 mm/m², o FEVI de 50% o menos (I B); de más de 20 mm/m² o FEVI de 55% o menos si el riesgo quirúrgico es bajo (IIb C). Durante un bypass, cirugía aórtica o de otra válvula (I C). Aorta: Marfan con 50 mm o más (I C); 55 mm o más en todos (IIa C); 45 mm con Marfan y factores de riesgo o mutación TGFBR (IIa C); 50 mm con bicúspide y factores de riesgo o coartación (IIa C); 45 mm o más si ya se opera la válvula (IIa C). Sustitución de la raíz con preservación valvular en el joven, en centros con experiencia (I B).',
      criterios_uci: 'La forma aguda grave se debe sobre todo a endocarditis infecciosa y menos a disección aórtica: su manejo está en Endocarditis infecciosa y en Síndrome aórtico agudo.',
      criterios_tips: 'Cirugía no cardiaca: segura en el asintomático con FEVI conservada; con FEVI de menos de 30% o presión pulmonar sistólica de más de 50 a 60 mmHg, solo si es estrictamente necesaria y tras optimizar el tratamiento. Embarazo: se desaconseja con Marfan y aorta de más de 45 mm, con bicúspide y más de 50 mm (27 mm/m²), con Turner y más de 25 mm/m², y en el Ehlers-Danlos vascular.',
      criterios_trasplante: 'Sin opción quirúrgica, el tratamiento es sintomático. La TAVI puede considerarse en el no candidato a cirugía, en centros con experiencia.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Grave asintomática con función normal: al menos anual; cada 3 a 6 meses si es el primer diagnóstico o si los diámetros o la FEVI cambian o se acercan a los umbrales. Leve a moderada: revisión anual y ecocardiograma cada 2 años. Aorta de más de 40 mm: TC o resonancia.',
      pronostico: 'El diámetro telesistólico y la FEVI, más que los síntomas, marcan el momento de operar al asintomático. En el Marfan, tras la cirugía de la aorta ascendente, persiste el riesgo de disección del resto de la aorta.',
      algoritmo: [
        'Ecocardiograma: gravedad, mecanismo y raíz',
        '¿Síntomas? Cirugía',
        'Asintomático: diámetro telesistólico y FEVI',
        '¿Aorta dilatada? Umbral según Marfan, bicúspide o ninguno',
        'Sin indicación: revisión anual',
        'Sin opción quirúrgica: IECA o dihidropiridina para los síntomas'
      ]
    },
    {
      nombre: 'Insuficiencia mitral primaria',
      color: '#3d5a73',
      definicion: 'Regurgitación por enfermedad de la propia válvula (valvas, cuerdas o músculos papilares). En los países occidentales predomina la degenerativa (deficiencia fibroelástica y enfermedad de Barlow); en los de ingresos bajos, la reumática. Es grave con vena contracta de 7 mm o más (8 en biplano), orificio regurgitante de 40 mm² o más, volumen regurgitante de 60 mL o más o fracción regurgitante de 50% o más.',
      fisiopatologia: 'La sobrecarga de volumen dilata la aurícula y el ventrículo izquierdos. Los marcadores de que ese remodelado ya hace daño, y que llevan a operar aun sin síntomas, son la FEVI de 60% o menos, el diámetro telesistólico de 40 mm o más, la aurícula dilatada (60 mL/m² o más, o 55 mm o más), la presión pulmonar sistólica de más de 50 mmHg y la FA. La disyunción del anillo mitral se asocia a arritmias ventriculares.',
      epidemiologia: 'Es la segunda valvulopatía más frecuente en Europa. Las mujeres siguen teniendo más insuficiencia mitral reumática y por radiación, que calcifican el aparato y dificultan la reparación, y presentan con más frecuencia insuficiencia cardiaca posoperatoria, probablemente por una derivación más tardía.',
      factores_riesgo: [
        'Enfermedad de Barlow (degeneración mixomatosa)',
        'Deficiencia fibroelástica',
        'Cardiopatía reumática',
        'Radioterapia torácica',
        'Rotura de cuerdas o de músculo papilar (forma aguda)'
      ],
      clinica: 'El soplo está en Exploración cardiovascular. La crónica puede no dar síntomas durante años mientras dilata las cavidades. La aguda grave, por rotura de cuerdas o de músculo papilar, necesita cirugía urgente.',
      criterios_dx: 'Ecocardiograma transtorácico, integrando parámetros (Tabla 7): vena contracta de 7 mm o más (8 en biplano), orificio regurgitante de 40 mm² o más, volumen regurgitante de 60 mL o más, fracción regurgitante de 50% o más, inversión sistólica en las venas pulmonares, onda E de más de 1,2 m/s, chorro que ocupa más de la mitad de la aurícula, aurícula de 55 mm o más (60 mL/m²) y diámetro telesistólico del VI de 40 mm o más. Ya con un orificio de 20 mm² hay exceso de mortalidad.',
      laboratorio: 'Un BNP bajo se asocia a baja mortalidad y ayuda a identificar al asintomático que puede seguir en vigilancia.',
      imagen: 'Ecocardiograma transtorácico de primera elección; transesofágico si el transtorácico no basta. Resonancia si los parámetros no concuerdan; es la referencia para los volúmenes del VI y de la aurícula.',
      complementarios: 'Cateterismo derecho para confirmar la hipertensión pulmonar cuando es el único criterio para operar. Coronariografía previa a la cirugía según el riesgo (I C). En la disyunción del anillo mitral, buscar arritmias ventriculares.',
      dx_diferencial: 'Insuficiencia mitral secundaria, con valvas y cuerdas normales, que se trata primero como insuficiencia cardiaca. Valvulopatía mixta con estenosis por calcificación del aparato (reumática o por radiación), que hace improbable una reparación durable.',
      tx_medico: 'En la crónica con FEVI conservada no hay tratamiento médico que retrase la cirugía. Si aparece insuficiencia cardiaca, se trata según sus guías mientras se decide la intervención.',
      tx_farmacologico: 'En la aguda: nitratos y diuréticos para la congestión; nitroprusiato para reducir la poscarga; inotrópicos (y balón de contrapulsación) si hay hipotensión. En la crónica con función conservada no hay evidencia para dar vasodilatadores de forma profiláctica.',
      tx_intervencionista: 'La reparación es la técnica de elección cuando se espera durable (I B); si no, sustitución preservando el aparato subvalvular. Sintomático operable sin riesgo alto (I B). Asintomático con FEVI de 60% o menos o diámetro telesistólico de 40 mm o más (I B); con FA o presión pulmonar sistólica de más de 50 mmHg (IIa B); con riesgo bajo, FEVI de más de 60%, diámetro de menos de 40 mm y aurícula dilatada, si se espera una reparación durable en un centro con experiencia (IIa B). Reparación borde a borde transcatéter (TEER) en el sintomático inoperable o de riesgo alto con anatomía favorable (IIb B).',
      criterios_uci: 'Insuficiencia mitral aguda grave: cirugía urgente; la rotura de músculo papilar suele requerir sustitución. Mientras tanto, nitratos, diuréticos, nitroprusiato, e inotrópicos o balón de contrapulsación si hay hipotensión.',
      criterios_tips: 'Cirugía no cardiaca: segura en el asintomático con FEVI conservada; con FEVI de menos de 30% o presión pulmonar alta, solo si es estrictamente necesaria. En la mujer, la etiología reumática o por radiación, más frecuente, hace menos probable la reparación.',
      criterios_trasplante: 'Si el Heart Team juzga fútil la intervención, cuidados paliativos. Si la anatomía no permite la TEER, tratamiento ampliado de la insuficiencia cardiaca: resincronización, asistencia ventricular o trasplante.',
      seguimiento_hospitalario: 'Tras la reparación mitral, antivitamina K los primeros 3 meses (IIa C).',
      seguimiento_ambulatorio: 'Grave asintomática con FEVI de más de 60%: cada 6 meses. Moderada: revisión anual y ecocardiograma cada 1 a 2 años.',
      pronostico: 'La reparación da mejor supervivencia que la sustitución. El exceso de mortalidad aparece desde un orificio regurgitante de 20 mm² y crece por encima de 40 mm²; un BNP bajo se asocia a baja mortalidad.',
      algoritmo: [
        'Eco: ¿primaria? ¿grave? Integrar los parámetros',
        '¿Síntomas? Cirugía, reparando si se puede',
        'Asintomático: FEVI de 60% o menos o diámetro de 40 mm o más',
        'FA, presión pulmonar de más de 50 o aurícula grande: considerar',
        'Inoperable con anatomía favorable: TEER',
        'Sin indicación: revisión cada 6 meses'
      ]
    },
    {
      nombre: 'Insuficiencia mitral secundaria',
      color: '#2f5d62',
      definicion: 'Insuficiencia con valvas y cuerdas estructuralmente normales, por un desequilibrio entre las fuerzas de cierre y de tracción secundario a cambios de la geometría del VI y de la aurícula. Se ve sobre todo en la miocardiopatía dilatada o isquémica, incluso tras un infarto inferobasal aislado con VI casi normal, y en la FA de larga evolución (forma auricular).',
      fisiopatologia: 'El VI dilatado y la tracción de los músculos papilares impiden la coaptación; tras un infarto inferobasal, la valva posterior queda traccionada. La FEVI engaña sobre la función real. El grado de insuficiencia varía con la carga y el tratamiento, y por eso se cuantifica siempre bajo tratamiento médico óptimo.',
      epidemiologia: 'Es la forma habitual en la miocardiopatía dilatada y en la isquémica. La FA de larga evolución la produce por dilatación de la aurícula y del anillo, sin disfunción del VI.',
      factores_riesgo: [
        'Miocardiopatía dilatada',
        'Cardiopatía isquémica, incluido el infarto inferobasal',
        'FA de larga evolución (forma auricular)',
        'VI muy dilatado con FEVI reducida'
      ],
      clinica: 'La de la insuficiencia cardiaca de base. Lo que importa es si los síntomas persisten una vez optimizado su tratamiento, porque eso abre la puerta a intervenir la válvula.',
      criterios_dx: 'Ecocardiograma con el paciente en tratamiento médico óptimo. Probablemente grave con un orificio regurgitante de 30 mm² o más (el orificio suele ser elíptico) y un volumen regurgitante de 45 mL o más en situación de bajo flujo; el resto de los criterios de la Tabla 7 se integran igual.',
      laboratorio: 'No aplica.',
      imagen: 'Ecocardiograma: mecanismo, geometría del VI y de la aurícula, y anatomía para la TEER. Resonancia si el eco no es concluyente.',
      complementarios: 'Coronariografía en la insuficiencia mitral secundaria grave (I C), porque la cardiopatía isquémica es una causa frecuente y la revascularización cambia el plan.',
      dx_diferencial: 'Insuficiencia mitral primaria, con valvas o cuerdas enfermas. Dentro de la secundaria, la ventricular (miocardiopatía, infarto) frente a la auricular, que acompaña a la FA de larga evolución.',
      tx_medico: 'El tratamiento médico óptimo de la insuficiencia cardiaca es el primer paso esencial, con la resincronización cuando está indicada. Si los síntomas persisten, el Heart Team valora la intervención pronto, antes de que el VI se deteriore más.',
      tx_farmacologico: 'Tratamiento de la insuficiencia cardiaca según sus guías, que incluye cambiar el IECA o el ARA-II por sacubitrilo-valsartán, inhibidores de SGLT2 o ivabradina cuando están indicados.',
      tx_intervencionista: 'Solo en el que sigue sintomático pese al tratamiento óptimo, incluida la resincronización, con decisión del Heart Team (I B). Con bypass u otra cirugía cardiaca: cirugía valvular (I B). Con enfermedad coronaria tratable por angioplastia o TAVI: hacerla y después considerar la TEER (IIa C). Sin enfermedad que requiera revascularización: TEER en pacientes seleccionados con los criterios de COAPT (IIa B); cirugía aislada (IIb C) o TEER fuera de esos criterios (IIb C) solo en casos escogidos.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Dos ensayos dividen a los pacientes: COAPT incluyó insuficiencias más graves con VI menos dilatado (orificio medio de 41 mm²) y mostró beneficio de la TEER; MITRA-FR (31 mm²) no. La insuficiencia «desproporcionada» al tamaño del VI es la que responde. Con un orificio de menos de 30 mm² y VI muy dilatado, el beneficio pronóstico no está demostrado.',
      criterios_trasplante: 'Con FEVI de menos de 15%, la intervención valvular en general no es una opción. Con insuficiencia terminal del VI o del VD sin opción de revascularización, el trasplante o la asistencia ventricular pueden servir mejor.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Revalorar la gravedad tras optimizar el tratamiento y la resincronización, porque es entonces cuando se cuantifica.',
      pronostico: 'La cirugía aislada no ha demostrado beneficio de supervivencia. La TEER lo mostró en pacientes seleccionados con los criterios de COAPT.',
      algoritmo: [
        'Optimizar el tratamiento de la insuficiencia cardiaca y la resincronización',
        'Cuantificar la insuficiencia bajo ese tratamiento',
        '¿Persisten los síntomas? Heart Team',
        'Con bypass: cirugía valvular',
        'Sin él: TEER si cumple los criterios de COAPT',
        'FEVI de menos de 15%: no intervenir la válvula'
      ]
    },
    {
      nombre: 'Estenosis mitral',
      color: '#6b2e45',
      definicion: 'Obstrucción al llenado del VI por una válvula mitral que no abre bien. Es clínicamente significativa con un área de 1,5 cm² o menos. La reumática, por fusión de las comisuras, es la causa más común en el mundo; la degenerativa, por calcificación del anillo, es una entidad distinta del anciano.',
      fisiopatologia: 'En la reumática, la fusión comisural estrecha el orificio. En la degenerativa no hay fusión sino calcio difuso del anillo, y por eso no responde a la comisurotomía. El gradiente medio y la presión pulmonar reflejan las consecuencias de la obstrucción y tienen valor pronóstico.',
      epidemiologia: 'La fiebre reumática es la causa más común en el mundo: su prevalencia ha bajado mucho en los países industrializados, pero sigue siendo un problema en los países en desarrollo y afecta a jóvenes. La degenerativa aumenta con la edad: entre el 9 y el 15% de la población general tiene calcificación del anillo, el 40% de los ancianos y casi la mitad de los candidatos a TAVI. Las dos formas son más frecuentes en mujeres.',
      factores_riesgo: [
        'Fiebre reumática previa',
        'Edad avanzada (calcificación del anillo)',
        'Sexo femenino',
        'Radioterapia torácica',
        'Cardiopatía carcinoide',
        'Enfermedades metabólicas hereditarias'
      ],
      clinica: 'El retumbo diastólico se oye con la campana en decúbito lateral izquierdo (ver Exploración cardiovascular). Si no hay síntomas o no concuerdan con la gravedad, la prueba de esfuerzo los aclara. Con un área de menos de 1,5 cm², el embarazo se tolera mal.',
      criterios_dx: 'Ecocardiograma: área por planimetría bidimensional, que es la referencia; significativa con 1,5 cm² o menos. El gradiente medio y la presión pulmonar dan las consecuencias y el pronóstico. La anatomía (puntuación ecocardiográfica, calcificación, fusión comisural, Tabla 8) decide si sirve la comisurotomía. En la degenerativa, la planimetría es menos fiable y el gradiente medio tiene valor pronóstico.',
      laboratorio: 'No aplica.',
      imagen: 'Transtorácico para el diagnóstico; transesofágico antes de la comisurotomía o tras una embolia, para descartar trombo en la aurícula. Eco de esfuerzo, mejor que el de dobutamina, si hay discordancia. TC en la degenerativa, para el grado y la localización del calcio.',
      complementarios: 'Prueba de esfuerzo si no hay síntomas o no concuerdan con la gravedad.',
      dx_diferencial: 'Reumática (fusión comisural, apta para comisurotomía) frente a degenerativa por calcificación del anillo (sin fusión, no apta). Formas raras sin fusión: radiación torácica, cardiopatía carcinoide y enfermedades metabólicas hereditarias.',
      tx_medico: 'No se hace cardioversión ni aislamiento de las venas pulmonares antes de la intervención. Tras una intervención con éxito, la FA reciente con aurícula moderadamente dilatada se cardiovierte pronto.',
      tx_farmacologico: 'Diuréticos, betabloqueantes, digoxina, calcioantagonistas no dihidropiridínicos e ivabradina mejoran los síntomas. Con FA: antivitamina K con INR de 2 a 3; los anticoagulantes orales directos NO se usan en la estenosis moderada a grave (III C). En ritmo sinusal se anticoagula tras una embolia o con trombo en la aurícula, y se considera con contraste espontáneo denso o aurícula de más de 50 mm (60 mL/m²). La amiodarona es la más eficaz para mantener el ritmo sinusal tras la intervención.',
      tx_intervencionista: 'Comisurotomía mitral percutánea en el sintomático sin características desfavorables (I B), o con contraindicación o riesgo quirúrgico alto (I C); cirugía en el sintomático no apto para comisurotomía (I C). La comisurotomía puede ser el primer tratamiento con anatomía subóptima si la clínica es favorable (IIa C), y en el asintomático con riesgo tromboembólico alto (embolia previa, contraste denso, FA nueva o paroxística) o de descompensación (presión pulmonar sistólica de más de 50 mmHg en reposo, cirugía mayor no cardiaca, deseo de embarazo) (IIa C). Contraindicaciones en la Tabla 8.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Embarazo: con área de menos de 1,5 cm² (sobre todo de menos de 1,0) se desaconseja y se trata antes. Si se descompensa durante el embarazo (NYHA III a IV o presión pulmonar de más de 50 mmHg pese al tratamiento), comisurotomía después de la semana 20. Cirugía no cardiaca: segura con área de más de 1,5 cm² o en la significativa asintomática con presión pulmonar de menos de 50 mmHg; con síntomas o presión de más de 50 y cirugía de alto riesgo, corregir antes la válvula.',
      criterios_trasplante: 'Reestenosis sintomática: casi siempre sustitución; nueva comisurotomía solo si la reestenosis es por refusión de las comisuras. En la degenerativa del anciano, cualquier técnica es de alto riesgo y no hay ensayos.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Significativa asintomática: revisión anual. Moderada: cada 2 a 3 años.',
      pronostico: 'La comisurotomía percutánea es el tratamiento estándar de la estenosis reumática grave con anatomía favorable. La degenerativa tiene mal pronóstico por la edad, la comorbilidad y la dificultad técnica que impone el calcio.',
      algoritmo: [
        'Eco: área por planimetría; ¿1,5 cm² o menos?',
        '¿Síntomas? Si no son claros, prueba de esfuerzo',
        'Anatomía y Tabla 8: ¿apta para comisurotomía?',
        'Apta: comisurotomía percutánea; no apta: cirugía',
        'FA: antivitamina K, nunca anticoagulante directo',
        'Asintomática: revisión anual'
      ]
    },
    {
      nombre: 'Valvulopatía tricuspídea',
      color: '#3f6b52',
      definicion: 'La insuficiencia tricuspídea es secundaria en el 90% o más (dilatación del VD por sobrecarga de presión o de volumen, y de la aurícula y el anillo por la FA) o primaria (endocarditis en usuarios de drogas inyectadas, reumática, carcinoide, mixomatosa, fibrosis endomiocárdica, Ebstein, traumatismo, iatrogenia). La estenosis tricuspídea es casi siempre reumática, acompaña a la estenosis mitral y es significativa con un gradiente medio de 5 mmHg o más.',
      fisiopatologia: 'En la secundaria, la dilatación del VD y del anillo separa unas valvas sanas. Los cables de marcapasos y desfibrilador pueden interferir con las valvas: la insuficiencia progresa en el 20 a 30% de los portadores. La estenosis casi siempre coexiste con insuficiencia.',
      epidemiologia: 'La insuficiencia tricuspídea moderada o grave afecta al 0,55% de la población y al 4% de los de 75 años o más. Se opera poco y tarde.',
      factores_riesgo: [
        'FA (dilatación de la aurícula y del anillo)',
        'Hipertensión pulmonar y sobrecarga del VD',
        'Valvulopatía izquierda',
        'Cables de marcapasos o desfibrilador',
        'Endocarditis en usuarios de drogas inyectadas',
        'Cardiopatía reumática o carcinoide'
      ],
      clinica: 'Se manifiesta como insuficiencia cardiaca derecha, que se trata con diuréticos. Los signos del pulso venoso yugular están en Exploración cardiovascular.',
      criterios_dx: 'Insuficiencia grave (Tabla 9): vena contracta de más de 7 mm, radio PISA de más de 9 mm, inversión sistólica del flujo en las venas hepáticas, onda E de 1 m/s o más, orificio regurgitante de 40 mm² o más, volumen regurgitante de 45 mL o más y dilatación del VD, la aurícula derecha y la cava inferior; por encima están los grados masivo y torrencial. Estenosis significativa: gradiente medio de 5 mmHg o más a frecuencia normal.',
      laboratorio: 'No aplica.',
      imagen: 'Ecocardiograma; resonancia como prueba preferida para el tamaño y la función del VD. En la insuficiencia grave el Doppler puede subestimar la presión pulmonar, que se confirma por cateterismo.',
      complementarios: 'TAPSE: por debajo de 17 mm, peor pronóstico. Cateterismo derecho para la hemodinámica pulmonar cuando el Doppler no es fiable.',
      dx_diferencial: 'Secundaria frente a primaria, porque cambia la indicación. Dentro de la secundaria, la ventricular por sobrecarga del VD frente a la auricular por FA.',
      tx_medico: 'Control del ritmo en la FA crónica y tratamiento específico de la hipertensión pulmonar cuando está indicado. Ningún tratamiento debe retrasar la derivación mientras no haya disfunción avanzada del VD ni hipertensión pulmonar grave.',
      tx_farmacologico: 'Diuréticos en la insuficiencia cardiaca derecha; puede considerarse un antagonista de la aldosterona. En la estenosis, los diuréticos tienen una eficacia limitada.',
      tx_intervencionista: 'Insuficiencia secundaria grave en cirugía izquierda: operar la tricúspide (I B); leve o moderada con anillo de 40 mm o más (21 mm/m²) en cirugía izquierda (IIa B); grave sintomática o con VD dilatado, sin disfunción grave del VD ni hipertensión pulmonar grave (IIa B). Primaria grave en cirugía izquierda (I C) o aislada sintomática sin disfunción grave del VD (I C); moderada en cirugía izquierda (IIa C); grave asintomática con VD dilatado (IIa C). Estenosis grave sintomática o en cirugía izquierda (I C). La anuloplastia con anillo es preferible a la sustitución; si se sustituye, bioprótesis. Transcatéter en el inoperable (IIb C).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Casi siempre acompaña a una valvulopatía izquierda. En la valvulopatía múltiple, la decisión se guía por la lesión predominante; si están equilibradas, por los síntomas y las consecuencias, no por los índices de cada una.',
      criterios_trasplante: 'Con disfunción avanzada del VD o hipertensión pulmonar grave, la cirugía pierde beneficio: por eso no hay que esperar a ese punto para derivar.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'La cirugía se infrautiliza y se indica tarde, cuando el VD ya falla. Un TAPSE de menos de 17 mm se asocia a peor pronóstico.',
      algoritmo: [
        '¿Primaria o secundaria?',
        'Gravedad por la Tabla 9; VD por resonancia',
        '¿Cirugía izquierda programada? Operar la tricúspide si es grave o el anillo está dilatado',
        'Aislada: síntomas o VD dilatado sin disfunción grave',
        'Diuréticos en la insuficiencia derecha',
        'Inoperable: transcatéter'
      ]
    },
    {
      nombre: 'Fiebre reumática aguda',
      color: '#8c3a34',
      definicion: 'Reacción autoinmune que aparece de 10 a 21 días después de una infección por estreptococo del grupo A, sobre todo faríngea (posiblemente también cutánea). Afecta al corazón, a las articulaciones grandes, al sistema nervioso central (corea), a la piel (eritema marginado) y al tejido subcutáneo (nódulos).',
      fisiopatologia: 'La lesión no la produce la infección sino la respuesta autoinmune que la sigue. Uno o varios episodios dejan cambios estructurales y funcionales crónicos, sobre todo valvulares: la cardiopatía reumática.',
      epidemiologia: 'El primer episodio suele darse entre los 5 y los 14 años, y las recurrencias se concentran en el primer año. La OMS define como población de bajo riesgo la que tiene una incidencia de 2 o menos por 100 000 escolares, o una prevalencia de cardiopatía reumática de 1 o menos por 1000.',
      factores_riesgo: [
        'Faringitis por estreptococo del grupo A no tratada',
        'Edad de 5 a 14 años',
        'Población de riesgo moderado o alto',
        'Episodio previo de fiebre reumática (recurrencia, sobre todo el primer año)'
      ],
      clinica: 'Carditis (clínica, o subclínica cuando solo la ve el ecocardiograma), artritis de articulaciones grandes, corea, eritema marginado y nódulos subcutáneos, con fiebre. En la fase inicial puede no haber signos claros, y eso explica tanto el infradiagnóstico como el sobrediagnóstico.',
      criterios_dx: 'Criterios de Jones revisados en 2015 (recomendación fuerte de la OMS), siempre con evidencia de infección previa por estreptococo del grupo A. Primer episodio: 2 mayores, o 1 mayor y 2 menores. Recurrencia: 2 mayores, 1 mayor y 2 menores, o 3 menores. Cambian según el riesgo de la población: en la de riesgo moderado o alto, la monoartritis y la poliartralgia son mayores, la monoartralgia es menor y la VSG de 30 mm/h ya cuenta. Una manifestación articular cuenta como mayor o como menor, nunca como las dos.',
      laboratorio: 'VSG de 60 mm/h o más (bajo riesgo) o de 30 o más (riesgo moderado o alto), o PCR de 3,0 mg/dL o más y por encima del límite normal del laboratorio; se usa el pico de la VSG, que cambia a lo largo del episodio. Además, la evidencia de infección previa por estreptococo del grupo A, que los criterios exigen.',
      imagen: 'Ecocardiograma: es el patrón de referencia para la carditis y la valvulopatía, superior a la auscultación, y el único que detecta la carditis subclínica. Donde no hay ecocardiograma convencional, uno portátil (recomendación fuerte). Sin ecocardiograma, los criterios pierden sensibilidad.',
      complementarios: 'ECG: el PR prolongado para la edad es un criterio menor, salvo que la carditis ya cuente como mayor.',
      dx_diferencial: 'La poliartralgia solo cuenta como criterio mayor en población de riesgo moderado o alto y después de excluir otras causas. El eritema marginado y los nódulos subcutáneos rara vez aparecen solos.',
      tx_medico: 'Educación sanitaria (recomendación condicional) y profilaxis secundaria en toda persona con fiebre reumática (recomendación fuerte), que se detalla en la ficha de cardiopatía reumática.',
      tx_farmacologico: 'Prevención primaria: antibiótico en la faringitis con prueba positiva para estreptococo del grupo A (fuerte, certeza moderada); en niños y adolescentes de poblaciones de riesgo moderado o alto con sospecha clínica (fiebre, sin rinorrea ni tos, o con exudado), aunque no haya prueba disponible (fuerte, certeza muy baja). Penicilina IM u oral como primera línea (condicional); la OMS remite las dosis a la lista AWaRe. Sobre la aspirina, los AINE, los corticoides o la inmunoglobulina para prevenir la progresión a cardiopatía, la OMS no hace recomendación.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'En el adulto con faringitis y sin prueba disponible no hay evidencia para tratar de forma empírica. No hay una regla de predicción clínica recomendada para la faringitis estreptocócica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Profilaxis secundaria continua y ecocardiograma de seguimiento de la valvulopatía (ver la ficha de cardiopatía reumática).',
      pronostico: 'En las zonas de alta prevalencia, entre el 2,5 y el 5% de quienes no cumplen los criterios de Jones progresan a cardiopatía reumática. Más del 85% de las cardiopatías reumáticas se diagnostican ya avanzadas.',
      algoritmo: [
        '¿Faringitis estreptocócica? Tratar con penicilina',
        'Cuadro compatible 10 a 21 días después',
        'Riesgo de la población: elige la columna de Jones',
        'Evidencia de infección + criterios mayores y menores',
        'Ecocardiograma para la carditis',
        'Iniciar la profilaxis secundaria'
      ]
    },
    {
      nombre: 'Cardiopatía reumática crónica y profilaxis secundaria',
      color: '#6b4c2e',
      definicion: 'Cambios estructurales y funcionales crónicos del corazón, sobre todo de las válvulas, que dejan uno o varios episodios de fiebre reumática. La profilaxis secundaria es la administración continua de antibiótico a quien ya tuvo fiebre reumática o tiene cardiopatía reumática, para evitar las recurrencias.',
      fisiopatologia: 'Cada recurrencia de fiebre reumática añade daño valvular, y la profilaxis secundaria busca impedirlas. La fiebre reumática es la primera causa de estenosis mitral en el mundo, y la estenosis tricuspídea reumática suele acompañarla.',
      epidemiologia: 'En 2021 vivían con cardiopatía reumática 55 millones de personas, con un pico de prevalencia entre los 20 y los 29 años y más en mujeres. Más del 85% se diagnostica en fase avanzada.',
      factores_riesgo: [
        'Fiebre reumática previa',
        'Recurrencias de fiebre reumática',
        'Exposición continua al estreptococo (contacto con niños)',
        'Mala adherencia a la profilaxis',
        'Población de riesgo moderado o alto'
      ],
      clinica: 'Desde la carditis subclínica, que solo detecta el ecocardiograma de cribado, hasta la estenosis o la insuficiencia valvular avanzada con insuficiencia cardiaca. Los estadios de la Federación Mundial del Corazón (A y B leves, C y D avanzados) ordenan la conducta.',
      criterios_dx: 'Ecocardiograma: es el patrón de referencia y supera a la auscultación. Cribado ecocardiográfico en niños y adolescentes de 5 a 19 años de zonas endémicas (fuerte, certeza alta) y en embarazadas (condicional). La OMS remite a los criterios de la Federación Mundial del Corazón de 2023, que no reproduce.',
      laboratorio: 'No aplica.',
      imagen: 'Ecocardiograma convencional o portátil; donde no hay convencional, la OMS recomienda el portátil (fuerte).',
      complementarios: 'Alergia referida a la penicilina: no hacer pruebas de alergia sin una historia compatible. Con historia de alergia leve (sin anafilaxia, angioedema, Stevens-Johnson ni necrólisis epidérmica tóxica), dosis oral de prueba (condicional).',
      dx_diferencial: 'Valvulopatía degenerativa del anciano (calcio del anillo sin fusión comisural) frente a la reumática, con fusión. Tras la inyección, reacción vasovagal frente a anafilaxia en la cardiopatía grave.',
      tx_medico: 'Apoyo a la adherencia (fuerte, certeza baja): recibir más del 80% de las inyecciones se asocia a menor mortalidad. Anestésico local para reducir el dolor de la inyección (condicional). Equipo para anafilaxia donde se administre la penicilina benzatínica.',
      tx_farmacologico: 'Profilaxis secundaria en toda fiebre reumática o cardiopatía reumática (OMS, fuerte, certeza moderada). De elección, penicilina benzatínica IM (fuerte): la ESC indica 1,2 millones de UI cada 3 a 4 semanas durante 10 años, y de por vida en el paciente de alto riesgo según la gravedad y la exposición; la OMS no fija la duración. Penicilina oral como alternativa aceptable (condicional); macrólidos si la alergia está confirmada. En la valvulopatía grave (estenosis mitral o aórtica grave, FEVI baja) puede considerarse la vía oral por el riesgo de eventos cardiacos graves con la inyección.',
      tx_intervencionista: 'La valvulopatía reumática se interviene según la lesión; la estenosis mitral grave con anatomía favorable, por comisurotomía percutánea (ver Estenosis mitral).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Cribado positivo: profilaxis en niños y adolescentes (fuerte) y en adultos de 20 años o más (condicional). Cardiopatía avanzada: profilaxis en niños (fuerte); en adultos, decisión compartida (condicional), pesando el contacto con niños, el tiempo desde la última fiebre reumática, el número de recurrencias y el acceso a la cirugía. En niños con insuficiencia aórtica o mitral leve aislada y ecocardiograma normal tras 1 a 2 años, puede ser razonable suspenderla.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Inyección de penicilina benzatínica cada 3 a 4 semanas (cada 4, la pauta más eficaz según la OMS) y ecocardiograma de seguimiento; duración de 10 años, o de por vida si el riesgo es alto (ESC).',
      pronostico: 'Las reacciones alérgicas a la penicilina benzatínica ocurren en el 3,2% de las administraciones y la anafilaxia en el 0,2%. Entre el 5 y el 15% refiere alergia, pero más del 95% de ellos no la tiene. En la cardiopatía grave, una reacción vasovagal puede confundirse con anafilaxia y llegar a ser mortal.',
      algoritmo: [
        'Fiebre reumática o cardiopatía reumática: profilaxis',
        'Penicilina benzatínica IM cada 3 a 4 semanas',
        'Alergia referida: historia; dosis oral de prueba si fue leve',
        'Alergia confirmada: macrólido',
        'Valvulopatía grave: valorar la vía oral',
        'Duración: 10 años, o de por vida si el riesgo es alto (ESC)'
      ]
    },
    {
      nombre: 'Elección de la prótesis valvular',
      color: '#4a4a6a',
      definicion: 'Decisión entre la prótesis mecánica, que dura pero exige anticoagulación de por vida, y la biológica, que evita esa anticoagulación pero se degenera. Se toma con el paciente informado, pesando la esperanza de vida, el estilo de vida, los riesgos de sangrado y de tromboembolia y el de una reintervención.',
      fisiopatologia: 'La mecánica es trombogénica y obliga a la antivitamina K. La biológica sufre deterioro estructural, más rápido en el menor de 40 años, en el hiperparatiroidismo y en la hemodiálisis.',
      epidemiologia: 'No aplica.',
      factores_riesgo: [
        'Edad de menos de 40 años (degeneración acelerada de la bioprótesis)',
        'Hiperparatiroidismo',
        'Hemodiálisis',
        'Contraindicación o mala calidad esperada de la anticoagulación',
        'Deseo de embarazo'
      ],
      clinica: 'No aplica.',
      criterios_dx: 'Mecánica: deseo informado sin contraindicación a la anticoagulación (I C); riesgo de degeneración acelerada (menos de 40 años, hiperparatiroidismo, hemodiálisis) (I C); ya anticoagulado por una mecánica en otra posición (IIa C); menos de 60 años en aórtica o 65 en mitral (IIa B); reintervención de alto riesgo (IIa C). Biológica: deseo informado (I C); anticoagulación improbable, contraindicada o esperanza de vida menor que la durabilidad de la prótesis (I C); reoperación por trombosis de una mecánica pese a buen control (I C); reintervención futura de bajo riesgo (IIa C); mujer joven que planea un embarazo (IIa C); más de 65 años en aórtica o 70 en mitral (IIa C).',
      laboratorio: 'No aplica.',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Informar al paciente de lo que implica cada prótesis: la anticoagulación de por vida con la mecánica y la reintervención probable con la biológica. Entre 60 y 65 años (aórtica) y 65 y 70 (mitral) hay una zona gris en la que decide el conjunto.',
      tx_farmacologico: 'Mecánica: antivitamina K de por vida; los anticoagulantes directos están contraindicados (III B). Biológica: antiagregación o anticoagulación los primeros 3 meses, salvo otra indicación (ver la ficha de tratamiento antitrombótico). El paciente ya tratado con un anticoagulante directo por otra causa puede inclinarse por la biológica (IIb B).',
      tx_intervencionista: 'En posición tricuspídea se prefiere la bioprótesis, por el riesgo de trombosis de la mecánica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Embarazo: la mecánica conlleva un riesgo materno y fetal alto, sobre todo en posición mitral, y con la biológica hay menos tromboembolia. Por eso la bioprótesis se considera en la mujer joven que desea un embarazo (IIa C).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Tras implantar una mecánica, antivitamina K desde el primer día del posoperatorio, con puente de heparina no fraccionada o de bajo peso molecular hasta alcanzar un INR terapéutico estable durante 24 horas.',
      seguimiento_ambulatorio: 'De por vida: revisión clínica anual y ecocardiograma ante síntomas nuevos o complicaciones. Tras una bioprótesis (quirúrgica o TAVI), ecocardiograma a los 30 días como basal, al año y después anual.',
      pronostico: 'El riesgo tromboembólico de la mecánica es máximo el primer mes tras el implante y sigue alto hasta los 6 meses.',
      algoritmo: [
        'Paciente informado: su preferencia',
        '¿Puede y quiere anticoagularse de por vida?',
        'Menos de 60 (aórtica) o 65 (mitral): mecánica; más de 65 o 70: biológica',
        'Degeneración acelerada (joven, diálisis, hiperparatiroidismo): mecánica',
        'Deseo de embarazo: biológica',
        'Tricúspide: biológica'
      ]
    },
    {
      nombre: 'Tratamiento antitrombótico de las prótesis',
      color: '#5c4a32',
      figura: 'antitrombotico-protesis',
      definicion: 'Pauta antitrombótica según el tipo de prótesis, su posición, el tiempo desde el implante y los factores del paciente. La mecánica lleva antivitamina K de por vida con un INR objetivo que depende de su trombogenicidad y de los factores de riesgo; la biológica, un tratamiento limitado a los primeros meses salvo otra indicación de anticoagular.',
      fisiopatologia: 'El riesgo de trombosis depende del diseño de la prótesis (las de bola y casi todas las de disco basculante son más trombogénicas que las bivalvas; la Medtronic Hall, de disco, está entre las de baja), de su posición (mitral y tricuspídea más que aórtica) y del paciente (FA, tromboembolia previa, estenosis mitral, FEVI baja).',
      epidemiologia: 'En la TC tras una bioprótesis, el engrosamiento hipoatenuado de las valvas apareció en el 12,4% de los pacientes anticoagulados frente al 32,4% de los tratados con doble antiagregación.',
      factores_riesgo: [
        'Prótesis mitral o tricuspídea',
        'Tromboembolia previa',
        'FA',
        'Estenosis mitral de cualquier grado',
        'FEVI de menos de 35%'
      ],
      clinica: 'No aplica.',
      criterios_dx: 'INR objetivo (mediana) de la Tabla 10. Trombogenicidad baja (Carbomedics, Medtronic Hall, ATS, Medtronic Open-Pivot, St Jude Medical, Sorin Bicarbon): 2,5, o 3,0 con algún factor del paciente. Media (otras bivalvas con datos insuficientes): 3,0 o 3,5. Alta (Lillehei-Kaster, Omniscience, Starr-Edwards, Björk-Shiley y otras de disco basculante): 3,5 o 4,0.',
      laboratorio: 'INR: se apunta a la mediana, no a un rango; el autocontrol reduce las complicaciones (I B). La farmacogenética no se recomienda para ajustar la dosis. El sangrado aumenta de forma exponencial por encima de 4,5.',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Procedimientos menores (dentales, cataratas, piel): no interrumpir la anticoagulación. Cirugía mayor: suspender la antivitamina K para llegar a un INR de menos de 1,5 (I C) y, en la prótesis mecánica, hacer puente (I C) con heparina no fraccionada o de bajo peso molecular a dosis terapéuticas (I B); reiniciar la antivitamina K el primer día del posoperatorio (I C) y la heparina a las 12 a 24 horas (I C). Mantener la aspirina en el perioperatorio (I C).',
      tx_farmacologico: 'Mecánica: antivitamina K de por vida (I B); anticoagulantes directos contraindicados (III B). Añadir aspirina (75 a 100 mg) tras una tromboembolia pese a un INR adecuado (IIa C), o con aterosclerosis y riesgo bajo de sangrado (IIb C). Bioprótesis quirúrgica sin otra indicación: aspirina o antivitamina K durante 3 meses en la aórtica (IIa B); antivitamina K 3 meses en la mitral o tricuspídea (IIa B). Con FA, anticoagulante directo en vez de antivitamina K a partir de los 3 meses (IIa B). TAVI: antiagregante único de por vida (I A); anticoagulación de rutina, no (III B); con otra indicación, anticoagulación de por vida (I B). Reparación mitral o tricuspídea: antivitamina K 3 meses (IIa C).',
      tx_intervencionista: 'Angioplastia en un paciente anticoagulado: aspirina hasta 1 semana y después anticoagulante con clopidogrel hasta 6 meses (12 en el síndrome coronario agudo) (I B), suspendiendo el antiagregante a los 12 meses (I B). Con antivitamina K, el INR en la parte baja del objetivo y un tiempo en rango de más de 65 a 70% (IIa B).',
      criterios_uci: 'Sangrado mayor o cirugía urgente: suspender la antivitamina K y revertir con vitamina K IV y concentrado de complejo protrombínico o plasma (ver la ficha de INR excesivo).',
      criterios_tips: 'Embarazo con prótesis mecánica: si basta con menos de 5 mg de warfarina al día, anticoagulante oral todo el embarazo y heparina no fraccionada antes del parto; con dosis mayores, heparina de bajo peso molecular el primer trimestre con anti-Xa vigilado y oral después (ver Valvulopatía en el embarazo).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Tras implantar una mecánica, puente de heparina hasta que el INR esté en rango de forma estable durante 24 horas.',
      seguimiento_ambulatorio: 'Control del INR o, mejor, autocontrol (I B).',
      pronostico: 'El riesgo tromboembólico es máximo el primer mes tras el implante y sigue alto hasta los 6 meses; el de sangrado crece de forma exponencial con un INR de más de 4,5.',
      algoritmo: [
        '¿Mecánica? Antivitamina K de por vida, sin anticoagulantes directos',
        'INR objetivo: trombogenicidad y factores del paciente',
        '¿Bioprótesis quirúrgica? 3 meses de aspirina o antivitamina K',
        '¿TAVI? Antiagregante único de por vida',
        '¿Otra indicación de anticoagular? Anticoagulación',
        'Cirugía mayor: INR de menos de 1,5 y puente'
      ]
    },
    {
      nombre: 'Valvulopatía en el embarazo',
      color: '#7a4a62',
      definicion: 'Situaciones en que una valvulopatía o una prótesis ponen en riesgo a la madre y al feto. La guía desaconseja el embarazo, y recomienda tratar antes, en la estenosis mitral con área de menos de 1,5 cm² (sobre todo de menos de 1,0), la estenosis aórtica grave sintomática o asintomática con FEVI de menos de 50% o prueba de esfuerzo anormal, el Marfan con aorta de más de 45 mm, la válvula bicúspide con más de 50 mm (27 mm/m²), el Turner con más de 25 mm/m² y el Ehlers-Danlos vascular.',
      fisiopatologia: 'Las lesiones estenóticas graves se toleran mal en el embarazo; la estenosis mitral de menos de 1,5 cm² es el ejemplo típico. Las prótesis mecánicas conllevan un riesgo materno y fetal alto, sobre todo en posición mitral.',
      epidemiologia: 'La cirugía cardiaca con circulación extracorpórea durante el embarazo tiene una mortalidad fetal del 15 al 56%.',
      factores_riesgo: [
        'Estenosis mitral con área de menos de 1,5 cm²',
        'Estenosis aórtica grave',
        'Prótesis mecánica, sobre todo mitral',
        'Aortopatía: Marfan, bicúspide, Turner, Ehlers-Danlos vascular',
        'Hipertensión pulmonar grave'
      ],
      clinica: 'La estenosis mitral significativa puede descompensarse durante el embarazo hasta la clase NYHA III a IV o con hipertensión pulmonar.',
      criterios_dx: 'Ecocardiograma antes del embarazo: área mitral, gravedad de la estenosis aórtica, FEVI y diámetro de la aorta en las aortopatías. En la estenosis aórtica grave asintomática, prueba de esfuerzo: si es anormal, la válvula se trata antes del embarazo.',
      laboratorio: 'Prótesis mecánica tratada con heparina de bajo peso molecular: anti-Xa de 0,8 a 1,2 UI/mL en la aórtica y de 1,0 a 1,2 UI/mL en la mitral o derecha, con vigilancia estricta.',
      imagen: 'Ecocardiograma; en la aortopatía, medir la aorta antes del embarazo.',
      complementarios: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Cesárea si hay estenosis mitral o aórtica grave, aorta de más de 45 mm o hipertensión pulmonar grave, o si el parto empieza con antivitamina K o menos de 2 semanas después de suspenderla.',
      tx_farmacologico: 'Prótesis mecánica: si basta con menos de 5 mg de warfarina al día, anticoagulante oral todo el embarazo y cambio a heparina no fraccionada antes del parto. Con dosis mayores, heparina de bajo peso molecular durante el primer trimestre con anti-Xa vigilado, anticoagulante oral después y heparina no fraccionada antes del parto.',
      tx_intervencionista: 'Estenosis mitral con NYHA III a IV o presión pulmonar sistólica de más de 50 mmHg pese al tratamiento: comisurotomía percutánea, después de la semana 20.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Mujer joven con deseo de embarazo que necesita una prótesis: considerar la biológica (IIa C), con la que hay menos tromboembolia en el embarazo.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'La prótesis mecánica conlleva un riesgo materno y fetal alto, sobre todo en posición mitral, y ninguna pauta de anticoagulación es ideal: hay que equilibrar el riesgo materno y el fetal.',
      algoritmo: [
        'Antes del embarazo: ecocardiograma y, en la aórtica, prueba de esfuerzo',
        '¿Lesión que lo desaconseja? Tratarla antes',
        'Mecánica: pauta según la dosis de warfarina',
        'Estenosis mitral descompensada: comisurotomía tras la semana 20',
        'Parto: cesárea si la lesión es grave o la antivitamina K reciente'
      ]
    },
    {
      nombre: 'Trombosis de la prótesis',
      color: '#5a2e2e',
      definicion: 'Complicación de las prótesis valvulares (ver Elección de la prótesis y Tratamiento antitrombótico de las prótesis). Trombo sobre la prótesis, obstructivo o no, mucho más frecuente en las mecánicas. En la bioprótesis, el engrosamiento hipoatenuado de las valvas en la TC es su forma subclínica.',
      fisiopatologia: 'Suele seguir a una anticoagulación inadecuada reciente. En la bioprótesis, la obstrucción temprana sugiere desajuste paciente-prótesis y la tardía, trombosis.',
      epidemiologia: 'Se da sobre todo en las prótesis mecánicas; en las biológicas es a menudo subclínica y responde a la anticoagulación.',
      factores_riesgo: [
        'Anticoagulación inadecuada reciente',
        'Prótesis mecánica',
        'Prótesis de alta trombogenicidad',
        'Posición mitral o tricuspídea',
        'FA'
      ],
      clinica: 'Se sospecha en cualquier portador de prótesis con disnea reciente o un evento embólico.',
      criterios_dx: 'Ecocardiograma transtorácico y transesofágico, cinefluoroscopia o TC confirman el diagnóstico; la TC distingue el trombo del pannus. Se clasifica en obstructiva o no obstructiva, y la no obstructiva por el tamaño del trombo (10 mm o más) y por la embolia.',
      laboratorio: 'INR y calidad de la anticoagulación reciente: una anticoagulación inadecuada es el primer dato del algoritmo de la Figura 10.',
      imagen: 'Ecocardiograma transtorácico y transesofágico; cinefluoroscopia; TC para distinguir trombo de pannus.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Pannus (crecimiento fibroso), desajuste paciente-prótesis y endocarditis.',
      tx_medico: 'No obstructiva con trombo pequeño y sin embolia: optimizar la anticoagulación y repetir la imagen.',
      tx_farmacologico: 'Obstructiva sin cirugía disponible, con riesgo quirúrgico muy alto o en prótesis derecha: fibrinólisis (IIa B) con rtPA 10 mg en bolo más 90 mg en 90 minutos con heparina no fraccionada, o estreptocinasa 1 500 000 U en 60 minutos sin heparina. Heparina no fraccionada IV, con o sin aspirina, mientras se decide. Bioprótesis: antivitamina K o heparina no fraccionada antes de reintervenir (I C); anticoagulación si hay engrosamiento con movilidad reducida y gradientes elevados (IIa B), y considerarla indefinida tras un episodio.',
      tx_intervencionista: 'Obstructiva crítica: sustitución urgente o de emergencia (I B). No obstructiva con trombo de más de 10 mm y embolia: cirugía (IIa C).',
      criterios_uci: 'La trombosis obstructiva es una emergencia: cirugía o fibrinólisis según la disponibilidad y el riesgo quirúrgico.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Tras un episodio en una bioprótesis, considerar la anticoagulación indefinida.',
      pronostico: 'No aplica.',
      algoritmo: [
        'Disnea reciente o embolia en un portador de prótesis',
        'ETT, ETE, cinefluoroscopia o TC',
        '¿Obstructiva? Cirugía urgente; fibrinólisis si no hay cirugía o el riesgo es muy alto',
        '¿No obstructiva? Trombo de más de 10 mm con embolia: cirugía',
        'Si no: optimizar la anticoagulación',
        'Bioprótesis: antivitamina K o heparina primero'
      ]
    },
    {
      nombre: 'Disfunción de la bioprótesis',
      color: '#5a2e2e',
      definicion: 'Complicación de las bioprótesis quirúrgicas y transcatéter (ver Elección de la prótesis valvular). Incluye el deterioro estructural de las valvas, la trombosis, el desajuste paciente-prótesis y la endocarditis; antes de atribuirla al deterioro hay que excluir las causas reversibles.',
      fisiopatologia: 'La obstrucción temprana sugiere desajuste paciente-prótesis (una prótesis pequeña para el paciente); la tardía, trombosis o deterioro estructural. El deterioro es más rápido en el menor de 40 años, en el hiperparatiroidismo y en la hemodiálisis.',
      epidemiologia: 'No aplica.',
      factores_riesgo: [
        'Edad de menos de 40 años',
        'Hiperparatiroidismo',
        'Hemodiálisis',
        'Prótesis pequeña para el paciente (desajuste)'
      ],
      clinica: 'Insuficiencia cardiaca o síntomas nuevos tras la cirugía. Hay que buscar deterioro de la prótesis, desajuste, fallo de la reparación, disfunción del VI u otra valvulopatía, además de enfermedad coronaria, hipertensión o arritmias.',
      criterios_dx: 'Ecocardiograma con aumento significativo del gradiente o regurgitación grave respecto al estudio basal, una vez excluidas la trombosis y la endocarditis.',
      laboratorio: 'No aplica.',
      imagen: 'Ecocardiograma transtorácico comparado con el basal de los 30 días; transesofágico si se sospecha disfunción, sobre todo mitral, o endocarditis; TC si se sospecha trombo.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Trombosis de la bioprótesis (responde a la anticoagulación), endocarditis y desajuste paciente-prótesis.',
      tx_medico: 'Prevenir el desajuste paciente-prótesis en el momento del implante, porque reduce la supervivencia.',
      tx_farmacologico: 'Si se sospecha trombosis, antivitamina K o heparina no fraccionada antes de reintervenir (I C).',
      tx_intervencionista: 'Reoperación en la sintomática con aumento significativo del gradiente o regurgitación grave (I C), y en la asintomática con disfunción significativa y riesgo bajo (IIa C). Valve-in-valve transcatéter transfemoral en la aórtica (IIa B) y en la mitral o tricuspídea (IIb B), según el riesgo. Evitar la valvuloplastia con balón en las bioprótesis izquierdas estenóticas.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Ecocardiograma a los 30 días, al año y después anual, para detectarla a tiempo.',
      pronostico: 'El desajuste paciente-prótesis disminuye la supervivencia.',
      algoritmo: [
        'Síntomas o gradiente nuevo en una bioprótesis',
        'Excluir trombosis y endocarditis',
        '¿Temprana? Desajuste; ¿tardía? Deterioro o trombo',
        'Si se sospecha trombo: anticoagular primero',
        'Reoperación o valve-in-valve según el riesgo'
      ]
    },
    {
      nombre: 'Fuga paravalvular y hemólisis',
      color: '#5a2e2e',
      definicion: 'Complicación de las prótesis valvulares (ver Elección de la prótesis valvular). Regurgitación por fuera del anillo protésico, que puede causar anemia hemolítica e insuficiencia cardiaca; la endocarditis es una de sus causas.',
      fisiopatologia: 'El chorro paravalvular puede producir una hemólisis lo bastante intensa como para requerir transfusiones repetidas, y la regurgitación, insuficiencia cardiaca.',
      epidemiologia: 'Es más frecuente tras la TAVI que tras la cirugía.',
      factores_riesgo: [
        'TAVI',
        'Endocarditis sobre la prótesis'
      ],
      clinica: 'Anemia hemolítica, a veces con necesidad de transfusiones repetidas, e insuficiencia cardiaca.',
      criterios_dx: 'Pruebas de hemólisis y ecocardiograma; el transesofágico es el que define la fuga paravalvular mitral.',
      laboratorio: 'Pruebas de hemólisis, que forman parte del seguimiento rutinario de todo portador de prótesis.',
      imagen: 'Ecocardiograma transesofágico, sobre todo para la fuga mitral.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Endocarditis sobre la prótesis, causa de fuga que obliga a reoperar.',
      tx_medico: 'No aplica.',
      tx_farmacologico: 'En la anemia hemolítica grave cuando el cierre está contraindicado: hierro, betabloqueantes y eritropoyetina.',
      tx_intervencionista: 'Reoperación si la fuga se relaciona con endocarditis o causa hemólisis con transfusiones repetidas o insuficiencia cardiaca grave (I C). Cierre transcatéter en el paciente de riesgo quirúrgico alto con anatomía favorable (IIa B).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Revisión clínica anual con pruebas de hemólisis.',
      pronostico: 'No aplica.',
      algoritmo: [
        'Anemia o insuficiencia cardiaca en un portador de prótesis',
        'Pruebas de hemólisis y ETE',
        '¿Endocarditis? Reoperación',
        'Hemólisis transfusional o IC grave: reoperar o cierre transcatéter',
        'Cierre contraindicado: hierro, betabloqueante, eritropoyetina'
      ]
    },
    {
      nombre: 'INR excesivo o sangrado con antivitamina K',
      color: '#5a2e2e',
      definicion: 'Complicación del tratamiento antitrombótico de las prótesis (ver esa ficha). INR por encima del objetivo, con o sin sangrado. Por encima de 4,5, el riesgo de sangrado crece de forma exponencial.',
      fisiopatologia: 'No aplica.',
      epidemiologia: 'En ensayos con INR entre 4,5 y 10 sin sangrado, la vitamina K no redujo los sangrados frente a placebo; por eso, en ese tramo, no se da de rutina.',
      factores_riesgo: [
        'INR objetivo alto (prótesis de alta trombogenicidad)',
        'Antivitamina K combinada con antiagregantes'
      ],
      clinica: 'Desde el INR alto asintomático hasta el sangrado mayor o con riesgo vital.',
      criterios_dx: 'Se ordena por el sangrado y el INR: sangrado mayor o cirugía urgente; INR de más de 10 sin sangrado; de 4,5 a 10 sin sangrado; por encima del objetivo pero por debajo de 4,5.',
      laboratorio: 'En el sangrado mayor, INR a los 30 minutos de revertir y después cada 4 a 6 horas hasta normalizarse. Con INR de más de 10 sin sangrado, INR diario durante 2 semanas.',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Sin sangrado NO se da concentrado de complejo protrombínico ni plasma. En todos los portadores de mecánica, la antivitamina K se reanuda cuando el INR vuelve al rango o queda ligeramente alto.',
      tx_farmacologico: 'Sangrado mayor o cirugía urgente: suspender la antivitamina K, vitamina K 10 mg IV en infusión lenta (repetible cada 12 horas) y concentrado de complejo protrombínico o plasma según el peso y el INR previo. INR de más de 10 sin sangrado: suspender y vitamina K oral 2,5 a 5 mg. INR de 4,5 a 10: suspender temporalmente; vitamina K oral 1 a 2 mg a criterio individual. Por debajo de 4,5: bajar la dosis u omitir una o más tomas.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Sangrado mayor o con riesgo vital en un portador de prótesis mecánica: reversión inmediata y control del INR a los 30 minutos y cada 4 a 6 horas.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Considerar el autocontrol del INR, que reduce las complicaciones (I B).',
      pronostico: 'No aplica.',
      algoritmo: [
        '¿Sangrado mayor o cirugía urgente? Vitamina K IV y concentrado o plasma',
        'INR de más de 10 sin sangrado: suspender y vitamina K oral 2,5 a 5 mg',
        'INR de 4,5 a 10: suspender; vitamina K oral 1 a 2 mg individual',
        'Por debajo de 4,5: bajar u omitir dosis',
        'Reanudar al volver al rango'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Lo que se vigila depende de la lesión y del momento. Antes de intervenir: los síntomas, la congestión, el ritmo y, en la estenosis aórtica, la presión arterial. Tras la cirugía o la TAVI: el sangrado, la función renal, la FA nueva, los trastornos de conducción y la anticoagulación de la prótesis.',
    parametros: [
      'Síntomas y signos de congestión',
      'Ritmo cardiaco: FA y trastornos de conducción tras la TAVI',
      'Presión arterial, evitando la hipotensión con vasodilatadores en la estenosis aórtica',
      'INR o anti-Xa en las prótesis mecánicas',
      'Hemoglobina y pruebas de hemólisis',
      'Función renal tras la cirugía'
    ],
    criterios_uci_general: 'Insuficiencia mitral aguda grave, trombosis obstructiva de una prótesis, sangrado mayor con antivitamina K y estenosis aórtica grave inestable que necesita valvuloplastia como puente.',
    criterios_tips_general: 'Cirugía no cardiaca: ecocardiograma y capacidad funcional en toda valvulopatía que va a operarse; control de la frecuencia en la estenosis mitral y del volumen en la aórtica. Valvulopatía múltiple: se decide por la lesión predominante o, si están equilibradas, por los síntomas y las consecuencias.',
    criterios_trasplante_general: 'Insuficiencia mitral secundaria con disfunción terminal del VI: con FEVI de menos de 15% la válvula en general no se interviene, y el trasplante o la asistencia ventricular pueden servir mejor.',
    prevencion: 'Prevención primaria de la fiebre reumática tratando la faringitis estreptocócica, y secundaria con penicilina benzatínica. Profilaxis antibiótica de la endocarditis en los portadores de prótesis o de reparación con material protésico y tras una endocarditis, ante procedimientos dentales de alto riesgo (ver Endocarditis infecciosa). Anticoagulación bien controlada de las prótesis mecánicas, con autocontrol del INR. Diagnóstico y derivación tempranos, sobre todo en las mujeres, que hoy llegan más tarde.'
  }
};

export const compCites = {
  'Estenosis aórtica': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1],
    criterios_tips: [1], criterios_trasplante: [1], seguimiento_hospitalario: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Insuficiencia aórtica': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1],
    criterios_tips: [1], criterios_trasplante: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Insuficiencia mitral primaria': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1],
    criterios_tips: [1], criterios_trasplante: [1], seguimiento_hospitalario: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Insuficiencia mitral secundaria': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1],
    criterios_dx: [1], imagen: [1], complementarios: [1], dx_diferencial: [1], tx_medico: [1],
    tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Estenosis mitral': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], imagen: [1], complementarios: [1], dx_diferencial: [1], tx_medico: [1],
    tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Valvulopatía tricuspídea': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], imagen: [1], complementarios: [1], dx_diferencial: [1], tx_medico: [1],
    tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1],
    pronostico: [1]
  },
  'Fiebre reumática aguda': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2],
    criterios_dx: [2], laboratorio: [2], imagen: [2], complementarios: [2], dx_diferencial: [2],
    tx_medico: [2], tx_farmacologico: [2], criterios_tips: [2], seguimiento_ambulatorio: [2, 1],
    pronostico: [2]
  },
  'Cardiopatía reumática crónica y profilaxis secundaria': {
    definicion: [2], fisiopatologia: [2, 1], epidemiologia: [2], factores_riesgo: [2], clinica: [2],
    criterios_dx: [2], imagen: [2], complementarios: [2], dx_diferencial: [1, 2], tx_medico: [2],
    tx_farmacologico: [1, 2], tx_intervencionista: [1], criterios_tips: [2],
    seguimiento_ambulatorio: [1, 2], pronostico: [2]
  },
  'Elección de la prótesis valvular': {
    definicion: [1], fisiopatologia: [1], factores_riesgo: [1], criterios_dx: [1], tx_medico: [1],
    tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1],
    seguimiento_hospitalario: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Tratamiento antitrombótico de las prótesis': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1],
    laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1],
    criterios_uci: [1], criterios_tips: [1], seguimiento_hospitalario: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Valvulopatía en el embarazo': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1], tx_farmacologico: [1],
    tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Trombosis de la prótesis': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1],
    laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1],
    tx_intervencionista: [1], criterios_uci: [1], seguimiento_ambulatorio: [1]
  },
  'Disfunción de la bioprótesis': {
    definicion: [1], fisiopatologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1],
    imagen: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1],
    tx_intervencionista: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Fuga paravalvular y hemólisis': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1],
    laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_farmacologico: [1],
    tx_intervencionista: [1], seguimiento_ambulatorio: [1]
  },
  'INR excesivo o sangrado con antivitamina K': {
    definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1],
    tx_farmacologico: [1], criterios_uci: [1], seguimiento_ambulatorio: [1]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar ante una valvulopatía';
export const estigmas = [
  { s: 'Anciano con estenosis aórtica grave «asintomática» que ya no sale a caminar', p: 'Síntomas escondidos', desc: 'Muchos asintomáticos han reducido su actividad. La prueba de esfuerzo desenmascara los síntomas: si aparecen con el esfuerzo, la intervención está indicada (I C).' },
  { s: 'Gradiente aórtico bajo con área de 1 cm² o menos y FEVI baja', p: 'Bajo flujo, bajo gradiente', desc: 'Eco con dobutamina a dosis bajas: con reserva de flujo, grave si el área sigue en 1,0 cm² o menos; seudograve si la supera, y entonces el problema es la miocardiopatía.' },
  { s: 'FA en una estenosis mitral moderada o grave', p: 'Anticoagular con antivitamina K', desc: 'INR de 2 a 3. Los anticoagulantes orales directos no se usan en esta situación (III C), ni en la prótesis mecánica (III B).' },
  { s: 'Disnea reciente o embolia en un portador de prótesis mecánica', p: 'Trombosis de la prótesis', desc: 'Sobre todo tras una anticoagulación inadecuada. ETT y ETE, cinefluoroscopia o TC; la obstructiva crítica es una emergencia quirúrgica.' },
  { s: 'Anemia que pide transfusiones en un portador de prótesis', p: 'Fuga paravalvular con hemólisis', desc: 'Pruebas de hemólisis y ETE. La hemólisis transfusional es indicación de reoperación o de cierre transcatéter.' },
  { s: 'Poliartritis y fiebre semanas después de una faringitis en un escolar', p: 'Fiebre reumática aguda', desc: 'Aparece de 10 a 21 días tras la infección estreptocócica. Criterios de Jones según el riesgo de la población, y ecocardiograma para la carditis subclínica.' },
  { s: 'Síncope o hipotensión tras la inyección de penicilina benzatínica en una valvulopatía reumática grave', p: 'Reacción vasovagal', desc: 'Puede confundirse con anafilaxia y llegar a ser mortal. En la estenosis grave o la FEVI baja puede considerarse la vía oral.' },
  { s: 'Embarazada con estenosis mitral que pasa a NYHA III pese al tratamiento', p: 'Descompensación en el embarazo', desc: 'Con área de menos de 1,5 cm² se tolera mal; si no responde, comisurotomía percutánea después de la semana 20.' }
];

export const escalaRefs = {
  'Gravedad de la estenosis aórtica (calculadora disponible)': [1],
  'Estenosis aórtica: indicación y modo de intervenir (calculadora disponible)': [1],
  'Insuficiencia aórtica: gravedad y cirugía (calculadora disponible)': [1],
  'Insuficiencia mitral grave: criterios ecocardiográficos': [1],
  'Cirugía en la insuficiencia mitral primaria (calculadora disponible)': [1],
  'Estenosis mitral: contraindicaciones de la comisurotomía percutánea': [1],
  'Insuficiencia tricuspídea grave': [1],
  'INR objetivo de la prótesis mecánica (calculadora disponible)': [1],
  'Elección de la prótesis por edad y posición': [1],
  'Criterios de Jones revisados (calculadora disponible)': [2],
  'Riesgo quirúrgico: STS-PROM, EuroSCORE II y fragilidad': [1],
  'Profilaxis secundaria de la fiebre reumática': [1, 2],
  'Coronariografía antes de la cirugía valvular': [1]
};

export const escalaCalc = {
  'Gravedad de la estenosis aórtica (calculadora disponible)': 'gravedadEstenosisAortica',
  'Estenosis aórtica: indicación y modo de intervenir (calculadora disponible)': 'intervencionEstenosisAortica',
  'Insuficiencia aórtica: gravedad y cirugía (calculadora disponible)': 'cirugiaInsuficienciaAortica',
  'Cirugía en la insuficiencia mitral primaria (calculadora disponible)': 'cirugiaInsuficienciaMitral',
  'INR objetivo de la prótesis mecánica (calculadora disponible)': 'inrProtesisMecanica',
  'Criterios de Jones revisados (calculadora disponible)': 'criteriosJones'
};

export const compGroups = [
  { title: 'Valvulopatías aórticas', items: ['Estenosis aórtica', 'Insuficiencia aórtica'] },
  { title: 'Valvulopatías mitrales', items: ['Insuficiencia mitral primaria', 'Insuficiencia mitral secundaria', 'Estenosis mitral'] },
  { title: 'Valvulopatía derecha', items: ['Valvulopatía tricuspídea'] },
  { title: 'Fiebre y cardiopatía reumáticas', items: ['Fiebre reumática aguda', 'Cardiopatía reumática crónica y profilaxis secundaria'] },
  { title: 'Prótesis y embarazo', items: ['Elección de la prótesis valvular', 'Tratamiento antitrombótico de las prótesis', 'Valvulopatía en el embarazo'] },
  { title: 'Complicaciones', items: ['Trombosis de la prótesis', 'Disfunción de la bioprótesis', 'Fuga paravalvular y hemólisis', 'INR excesivo o sangrado con antivitamina K'] }
];

export const complicacionesIntro = 'Las fichas van en dos niveles. Las ONCE primeras son las valvulopatías, la fiebre y la cardiopatía reumáticas, las prótesis y el embarazo, con los campos completos. Las CUATRO últimas son complicaciones de las prótesis: su definición dice de qué fichas dependen. Este tema no repite lo que ya está en otros: la semiología de los soplos y los pulsos en Exploración cardiovascular, la endocarditis y su profilaxis en Endocarditis infecciosa, la anticoagulación de la FA sin valvulopatía en Fibrilación auricular y la insuficiencia cardiaca en Insuficiencia cardiaca.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo no intervenir',
  monitorizacionTitulo: 'Vigilancia en el hospital',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Ante un soplo o una valvulopatía conocida, el ecocardiograma contesta casi todo: qué lesión es, por qué mecanismo, cuánto pesa y qué está haciendo a los ventrículos, la aurícula y la circulación pulmonar. La gravedad se establece integrando varios parámetros, nunca con uno solo. Después, la pregunta es si hay síntomas, y si no los hay, si hay marcadores de daño que obliguen a intervenir igual. La prueba de esfuerzo, la TC, la resonancia y la coronariografía resuelven los casos dudosos y preparan la intervención.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y criterios' },
  { id: 'complicaciones', label: 'Valvulopatías, prótesis y complicaciones' },
  { id: 'seguimiento', label: 'Vigilancia y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'VALVULOPATÍAS', color: '#6b4c2e', target: 'definicion' },
  branches: [
    { title: 'Estenosis aórtica', sub: 'Gradiente, área y flujo', color: '#7a3b2e', target: 'clasificacion', leaves: [
      { title: 'Sintomática', sub: 'SAVR o TAVI', color: '#8c2e2e', target: 'complicaciones' },
      { title: 'Asintomática', sub: 'FEVI y esfuerzo', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Insuficiencias', sub: 'Diámetros y FEVI', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'Aórtica', sub: 'VI y aorta', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Mitral', sub: 'Primaria o secundaria', color: '#2f5d62', target: 'complicaciones' }
    ] },
    { title: 'Estenosis mitral', sub: 'Comisurotomía', color: '#6b2e45', target: 'complicaciones' },
    { title: 'Reumática', sub: 'Jones y penicilina', color: '#8c3a34', target: 'clasificacion' },
    { title: 'Prótesis', sub: 'Elección e INR', color: '#4a4a6a', target: 'complicaciones' },
    { title: 'Prevención', sub: 'Faringitis, INR, endocarditis', color: '#3d5a73', target: 'seguimiento' }
  ]
};

export const diagCites = { laboratorio: [1, 2], no_invasivos: [1], imagen: [1] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = [];
export const figurasClasificacion = ['gravedad-valvulopatias'];

export const figuras = {
  'gravedad-valvulopatias': {
    titulo: 'Umbrales ecocardiográficos de gravedad de cada valvulopatía',
    fuente: 'Vahanian A, et al. 2021 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J 2022, Figura 3 y Tablas 5, 7 y 9.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Lesión</th><th>Grave cuando</th><th>Lo que obliga a mirar</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Estenosis aórtica</td><td>Gradiente medio de 40 mmHg o más, velocidad de 4 m/s o más, área de 1 cm² o menos (0,6 cm²/m²)</td><td>Con gradiente bajo, el flujo: <span class="figure-tag dys">índice de volumen latido de 35 mL/m² o menos</span></td></tr>
            <tr><td class="figure-org">Insuficiencia aórtica</td><td>Vena contracta de más de 6 mm, hemipresión de menos de 200 ms, orificio de 30 mm² o más, volumen de 60 mL o más</td><td>Inversión holodiastólica en la aorta descendente (más de 20 cm/s) y la raíz</td></tr>
            <tr><td class="figure-org">Insuficiencia mitral primaria</td><td>Vena contracta de 7 mm o más, orificio de 40 mm² o más, volumen de 60 mL o más, fracción de 50% o más</td><td>Diámetro telesistólico de 40 mm o más y aurícula de 60 mL/m² o más</td></tr>
            <tr><td class="figure-org">Insuficiencia mitral secundaria</td><td>Orificio de 30 mm² o más, volumen de 45 mL o más con bajo flujo</td><td><span class="figure-tag dys">Medirla con el tratamiento de la IC optimizado</span></td></tr>
            <tr><td class="figure-org">Estenosis mitral</td><td>Área de 1,5 cm² o menos por planimetría</td><td>Gradiente medio, presión pulmonar y anatomía para la comisurotomía</td></tr>
            <tr><td class="figure-org">Insuficiencia tricuspídea</td><td>Vena contracta de más de 7 mm, orificio de 40 mm² o más, volumen de 45 mL o más, radio PISA de más de 9 mm</td><td>Inversión sistólica en las venas hepáticas; VD por resonancia</td></tr>
            <tr><td class="figure-org">Estenosis tricuspídea</td><td>Gradiente medio de 5 mmHg o más a frecuencia normal</td><td>Casi siempre con estenosis mitral reumática</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">Ningún número basta solo: la gravedad se establece <strong>integrando</strong> los parámetros con la anatomía y las consecuencias. En la estenosis aórtica, medir con la <strong>presión arterial controlada</strong> y descartar los errores que subestiman el gradiente, el flujo o el área antes de llamarla de bajo gradiente.</div>`
  },
  'antitrombotico-protesis': {
    titulo: 'Tratamiento antitrombótico según la prótesis',
    fuente: 'Vahanian A, et al. 2021 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J 2022, Tabla 10, Figura 9 y secciones 11.3.1 a 11.3.4.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Prótesis</th><th>Pauta</th><th>Clase</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Mecánica</td><td>Antivitamina K de por vida; INR objetivo por trombogenicidad: baja 2,5 (3,0 con factores), media 3,0 (3,5), alta 3,5 (4,0)</td><td><span class="figure-tag">I B</span></td></tr>
            <tr><td class="figure-org">Mecánica</td><td>Anticoagulantes orales directos</td><td><span class="figure-tag fail">III B</span></td></tr>
            <tr><td class="figure-org">Bioprótesis aórtica quirúrgica, sin otra indicación</td><td>Aspirina 75 a 100 mg o antivitamina K, 3 meses</td><td><span class="figure-tag dys">IIa B</span></td></tr>
            <tr><td class="figure-org">Bioprótesis mitral o tricuspídea quirúrgica</td><td>Antivitamina K, 3 meses</td><td><span class="figure-tag dys">IIa B</span></td></tr>
            <tr><td class="figure-org">Bioprótesis quirúrgica con FA</td><td>Anticoagulante directo en vez de antivitamina K pasados 3 meses</td><td><span class="figure-tag dys">IIa B</span></td></tr>
            <tr><td class="figure-org">TAVI sin otra indicación</td><td>Un antiagregante de por vida; anticoagulación de rutina, no (III B)</td><td><span class="figure-tag">I A</span></td></tr>
            <tr><td class="figure-org">Reparación mitral o tricuspídea</td><td>Antivitamina K, 3 meses</td><td><span class="figure-tag dys">IIa C</span></td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box"><strong>Factores del paciente</strong> que suben el INR objetivo: prótesis mitral o tricuspídea, tromboembolia previa, FA, estenosis mitral de cualquier grado y FEVI de menos de 35%. <strong>INR alto sin sangrado</strong>: de más de 10, suspender y vitamina K oral 2,5 a 5 mg; de 4,5 a 10, suspender y valorar 1 a 2 mg; por debajo de 4,5, bajar u omitir dosis. <strong>Sangrado mayor</strong>: vitamina K 10 mg IV lenta más concentrado de complejo protrombínico o plasma.</div>`
  }
};
