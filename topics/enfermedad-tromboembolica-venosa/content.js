// topics/enfermedad-tromboembolica-venosa/content.js - Enfermedad tromboembolica venosa. Cuarto tema
// del bloque II (Sistema Cardiovascular), segun .claude/cardiovascular-fuentes.md. Cubre dos items
// del temario: "Trombosis venosa profunda y tromboembolia pulmonar" y "Tromboflebitis superficial".
//
// FUENTES:
//   [1] AHA/ACC 2026 de TEP agudo (Creager), en Bibliografia/I. Sistema Cardiovascular/Hipertension
//       arterial y enfermedad tromboembolica/. Sostiene el TEP: diagnostico, categorias clinicas A a E
//       (Figura 2, leida como imagen), escalas (Tabla 6), manejo por categoria (Figura 3, leida como
//       imagen), anticoagulacion, terapias avanzadas, duracion (Tabla 9, leida como imagen) y
//       seguimiento. La guia lleva la licencia habitual de la AHA; la clausula "text and data mining,
//       AI training" aparece SOLO al pie de su Tabla 3, como material adaptado de Klok 2008 (JAMA),
//       que es la escala de Ginebra revisada simplificada. Por eso el tema NO transcribe la escala de
//       Ginebra; si usa Wells (referencia 28 de la guia) y PERC (referencia 21), que no son ese material.
//   [2] CHEST 2021, segunda actualizacion (Stevens), en la misma carpeta. Sostiene la TVP, la TVP
//       distal aislada, el TEP subsegmentario e incidental, el cancer, el SAF, las fases del
//       tratamiento, la fase extendida y la trombosis venosa superficial (recomendaciones 18 a 20).
//       Ojo: el texto extraido trae ligaduras ("superﬁcial"); sin normalizarlas, un grep da cero.
//   [3] SVS/AVF/AVLS 2023 de varices, parte II (Gloviczki), en acceso abierto en PubMed Central
//       (PMC11523430); NO esta en Bibliografia/. Se usa SOLO en la trombosis venosa superficial, para
//       lo que la CHEST no precisa: la distancia de 3 cm a la union safenofemoral, la longitud de 5 cm,
//       y no usar HBPM ni AINE en los troncos safenos. Revisada buscando clausulas contra la IA: no
//       la tiene. Su tabla resumen dice ">5 cm" y su texto "5 cm o mas": se escribe "al menos 5 cm".
//
// PASAJES QUE SOSTIENEN LAS CITAS MAS DELICADAS (frase de la fuente):
//   - Categorias, [1] Figura 2: B y C se separan por "PESI <=85 or sPESI =0 or Bova <= 4"; D1
//     "Transient hypotension"; D2 "Normotensive shock"; E1 "Recurrent or persistent hypotension with
//     cardiogenic shock"; E2 "Refractory cardiogenic shock or cardiac arrest".
//   - Anticoagulante inicial, [1] Figura 3: "Initiate DOAC" en A y B (1); "Initiate LMWH" de C1 a E1
//     (1); "LMWH or UFH" en E2 (1). Tabla de recomendaciones: LMWH sobre UFH en C1-E1 (1 B-R).
//   - Trombolisis, [1] 4.4.1: E1-2 "reasonable" (2a C-LD); D1-2 "may be considered" (2b); C3
//     "uncertain" (2b); A1-C2 "should not be used" (3: Harm B-R).
//   - Duracion, [1] 5.2 y [2] 21-27: factor mayor reversible, parar a los 3-6 meses (1 B-NR); sin
//     factor, fase extendida (1 A); apixaban o rivaroxaban a media dosis en la extendida (1 A).
//   - Superficial, [2] 18: "at increased risk of clot progression ... anticoagulation for 45 days"
//     (debil); [3] 12.1.1 fondaparinux 2,5 mg 45 dias (1 A) y 12.1.2 a 3 cm o menos de la union,
//     anticoagulacion completa al menos 6 semanas (consenso).
//
// LO QUE NO SE ESCRIBE PORQUE NO ESTA EN LAS FUENTES: las dosis de las heparinas de bajo peso
// molecular, el Wells para TVP y el algoritmo diagnostico de la TVP (ninguna de las tres lo trae;
// la AHA solo dice que la ecografia duplex es la preferida para detectar la TVP).
//
// JERARQUIA DE LAS FICHAS, segun el esquema universal de enfermedad: las DIEZ primeras son la
// enfermedad, sus formas y su tratamiento (campos completos); las DOS ultimas son complicaciones,
// y su `definicion` arranca diciendo de que ficha dependen. La HP tromboembolica cronica establecida
// vive en `hipertension-pulmonar`, el choque obstructivo en `estado-de-choque`, el estudio de
// trombofilia en `coagulacion-trombofilias` y la trombosis de senos venosos en
// `enfermedad-cerebrovascular`.
//
// Texto sin acentos en los comentarios; todo el texto visible va acentuado.

export const meta = {
  id: 'enfermedad-tromboembolica-venosa',
  titulo: 'Enfermedad Tromboembólica Venosa',
  subtitulo: 'Medicina Interna',
  accent: '#355c7d'
};

export const definicionText = `<p style="margin:0 0 14px;">La enfermedad tromboembólica venosa reúne la <strong>trombosis venosa profunda</strong> y la <strong>tromboembolia pulmonar</strong>, que son dos caras del mismo proceso: cuando se confirma un TEP, la ecografía encuentra trombosis venosa profunda en el 44 a 71% de los pacientes. El TEP es difícil de reconocer porque sus síntomas son inespecíficos: los más frecuentes son el dolor torácico pleurítico y la disnea, y menos del 10% de los pacientes en quienes se sospecha acaba teniéndolo. Por eso el diagnóstico empieza con una probabilidad clínica y un dímero D, y solo después con la imagen.</p>
<p style="margin:0 0 14px;">La AHA/ACC 2026 sustituyó las viejas etiquetas de TEP masivo y submasivo por <strong>cinco categorías clínicas, de la A a la E</strong>: subclínico, sintomático con escala de gravedad baja, sintomático con escala elevada, insuficiencia cardiopulmonar incipiente e insuficiencia cardiopulmonar, con subcategorías y un modificador respiratorio. La categoría decide casi todo lo demás: con qué anticoagulante se empieza, qué biomarcadores e imagen pedir, si interviene el equipo de respuesta al TEP y cuándo se plantea la trombólisis o una terapia por catéter.</p>
<p style="margin:0 0 14px;">El tratamiento tiene tres fases: un <strong>inicio</strong> de 5 a 21 días, una <strong>fase de tratamiento</strong> de 3 meses y una posible <strong>fase extendida</strong> sin fecha de fin. Lo que decide si se prolonga es el factor que provocó el evento: con un factor mayor y reversible se para, y sin factor identificable o con uno persistente se ofrece la fase extendida, a menudo con media dosis de apixabán o rivaroxabán. Los anticoagulantes directos se prefieren a la warfarina salvo en el síndrome antifosfolípido, el embarazo y otras excepciones. Y la <strong>trombosis venosa superficial</strong> no es benigna: si tiene riesgo de progresar, se anticoagula 45 días.</p>`;

// Pasajes leidos el 22 dic 2026. Creager 2026, p. 7 (sintomas, menos del 10%), 11 (TVP en 44 a 71%) y 13 (categorias A a E). Fases: Stevens 2021, p. 5.
export const definicionCite = [1, 2];

export const bibliografia = [
  'Creager MA, Barnes GD, Giri J, Mukherjee D, Jones WS, Burnett AE, et al. 2026 AHA/ACC/ACCP/ACEP/CHEST/SCAI/SHM/SIR/SVM/SVN Guideline for the Evaluation and Management of Acute Pulmonary Embolism in Adults: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2026;153. doi:10.1161/CIR.0000000000001415.',
  'Stevens SM, Woller SC, Baumann Kreuziger L, Bounameaux H, Doerschug K, Geersing GJ, et al. Antithrombotic Therapy for VTE Disease: Second Update of the CHEST Guideline and Expert Panel Report. Chest. 2021;160(6):e545-e608. doi:10.1016/j.chest.2021.07.055.',
  'Gloviczki P, Lawrence PF, Wasan SM, Meissner MH, Almeida J, Brown KR, et al. The 2023 Society for Vascular Surgery, American Venous Forum, and American Vein and Lymphatic Society clinical practice guidelines for the management of varicose veins of the lower extremities. Part II. J Vasc Surg Venous Lymphat Disord. 2024;12(1):101670. doi:10.1016/j.jvsv.2023.08.011.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Sospecha de TEP: síntomas inespecíficos y probabilidad clínica',
      tituloB: 'TEP con compromiso: hipotensión, hipoperfusión o insuficiencia respiratoria',
      compensada: 'Los síntomas más frecuentes son el dolor torácico pleurítico y la disnea; la hemoptisis, el síncope y el choque son menos comunes. En la exploración, la taquicardia y la hipotensión indican compromiso hemodinámico, y la taquipnea y la hipoxemia una alteración importante del intercambio gaseoso. Otros signos que buscar: murmullo vesicular disminuido, roce pleural, ingurgitación yugular, segundo ruido pulmonar acentuado, latido paraesternal, y una pierna hinchada y dolorosa que sugiera trombosis venosa profunda. Con todo eso, más los factores de riesgo, se estima la probabilidad clínica con una herramienta validada como el Wells o con el juicio clínico (1 A).',
      descompensada: 'La AHA/ACC 2026 llama insuficiencia cardiopulmonar incipiente (categoría D) a la hipotensión transitoria, de menos de 15 minutos o que responde a líquidos, y al choque normotenso: hipoperfusión sin hipotensión, con lactato de más de 2 mmol/L, lesión renal aguda, oliguria, alteración mental o índice cardiaco por debajo de 2,2. La insuficiencia cardiopulmonar (categoría E) es la hipotensión recurrente o persistente con choque cardiogénico, o el choque refractario y la parada. El modificador respiratorio "R" se añade cuando hay hipoxemia o taquipnea importantes: desde saturación por debajo de 90% o frecuencia de 30 o más en la C, hasta la necesidad de ventilación en la E. Los inestables no se trasladan a otro centro antes de estabilizarlos (3: daño).'
    },
    laboratorio: [
      { prueba: 'Dímero D ajustado por edad', utilidad: 'Con probabilidad clínica baja o intermedia (menos de 50%), un valor por debajo de edad × 10 µg/L (ensayos en unidades de fibrinógeno equivalente) excluye el TEP sin imagen (2a B-R). Los estudios excluyeron a los pacientes ya anticoagulados.' },
      { prueba: 'Dímero D con el algoritmo YEARS', utilidad: 'Corte de 500 µg/L si hay al menos uno de los tres criterios YEARS (signos de TVP, hemoptisis o TEP como diagnóstico más probable) y de 1000 µg/L si no hay ninguno (2a B-R). En la gestante, la versión adaptada al embarazo (2b B-NR).' },
      { prueba: 'Troponina y péptido natriurético', utilidad: 'En la categoría C, al menos un biomarcador cardiaco para estratificar el riesgo (1 B-NR). La troponina elevada multiplica por 4,3 la mortalidad y el BNP elevado por 6,6.' },
      { prueba: 'Lactato venoso o arterial', utilidad: 'En las categorías C a E, siempre que se midan los biomarcadores cardiacos (1 B-NR): elevado, multiplica por 5 la mortalidad y señala hipoperfusión subclínica en el normotenso.' },
      { prueba: 'Niveles anti-Xa', utilidad: 'No de rutina con heparina de bajo peso molecular ajustada al peso (3: sin beneficio A). Su beneficio no está establecido con más de 150 kg o IMC de más de 40, ni en la UCI (2b).' },
      { prueba: 'Función renal y hepática', utilidad: 'Deciden el anticoagulante: en la enfermedad renal de estadio 2 a 3 se prefiere el directo; en la cirrosis Child-Pugh C, el directo no se recomienda (3: daño).' }
    ],
    no_invasivos: [
      { metodo: 'Probabilidad clínica con Wells (calculadora disponible)', interpretacion: 'Puntuación de 0 a 12,5: baja por debajo de 2, moderada de 2 a 6 y alta por encima de 6; en dos niveles, TEP probable con más de 4. Con probabilidad alta, imagen directa (1 A).', cutoff: '2 y 6; o 4 en dos niveles' },
      { metodo: 'Criterios PERC', interpretacion: 'Solo si la probabilidad clínica es de menos de 15% (por ejemplo, Wells por debajo de 2): si se cumplen los ocho criterios, la probabilidad de TEP es baja y no hacen falta más pruebas.', cutoff: 'Los ocho criterios' },
      { metodo: 'Escalas de gravedad: PESI, sPESI y Hestia (calculadora disponible)', interpretacion: 'Recomendadas en las categorías A y B para identificar el bajo riesgo (1 B-R) y decidir el tratamiento ambulatorio (2a B-R). Separan la categoría B de la C: PESI de 85 o menos, sPESI de 0 o Bova de 4 o menos es gravedad baja.', cutoff: 'PESI 85; sPESI 0' },
      { metodo: 'Presión arterial media', interpretacion: 'En la categoría C3, una presión media por debajo de 80 mmHg puede ayudar a identificar a quien necesitará escalar el tratamiento (2a B-NR).', cutoff: '80 mmHg' }
    ],
    imagen: [
      { modalidad: 'Angio-TC de arterias pulmonares', hallazgos: 'Preferida a la gammagrafía para confirmar el TEP (1 B-R); positiva, basta para el diagnóstico (1 A). Debe informar el cociente VD/VI numérico (1 B-R): con un corte de 1,0, sensibilidad de 85% y especificidad de 72% para el mal pronóstico. Los rasgos crónicos (membranas, retracción o dilatación de la arteria pulmonar, arterias bronquiales dilatadas, hipertrofia del VD, aplanamiento septal) pueden anunciar una enfermedad crónica (2b).' },
      { modalidad: 'Gammagrafía de ventilación-perfusión', hallazgos: 'Una gammagrafía de alta probabilidad basta para el diagnóstico (1 A). Con SPECT mejor que la planar (2a), y preferible a la angio-RM cuando no se puede hacer angio-TC (2a). En la gestante con radiografía normal, la angio-TC de baja dosis es razonable antes que la gammagrafía de perfusión (2a B-NR).' },
      { modalidad: 'Ecocardiograma', hallazgos: 'No sirve para confirmar ni descartar el TEP (3: sin beneficio), pero en el TEP confirmado debe informar la función del VD (1 B-NR): cociente VD/VI de más de 0,9, diámetro diastólico del VD de más de 30 mm, TAPSE por debajo de 1,6 cm, signo de McConnell, velocidad tricuspídea de más de 2,6 m/s, movimiento septal paradójico y colapso de la vena cava. Es la imagen preferida para estratificar en las categorías C y D (2a).' },
      { modalidad: 'Ecografía dúplex venosa', hallazgos: 'Preferida a la venografía por TC para detectar la TVP. En el TEP confirmado, puede valer la pena si hay signos de TVP o si su hallazgo cambia el manejo (2b); tras una angio-TC negativa no aporta (3: sin beneficio), y la venografía por TC rutinaria tampoco (3).' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas de este tema contestan preguntas distintas y en orden. <strong>¿Hago una prueba de imagen?</strong>, que son el Wells, el PERC y el dímero D ajustado por edad o con YEARS. <strong>¿Es un TEP de bajo riesgo?</strong>, que son el PESI, el sPESI y el Hestia. <strong>¿En qué categoría está?</strong>, que es la clasificación AHA/ACC 2026 y decide el tratamiento. <strong>¿Cuánto tiempo anticoagulo?</strong>, que es el factor de riesgo que provocó el evento. Y <strong>¿anticoagulo esta trombosis superficial?</strong>, que son su extensión y su distancia a la unión safenofemoral.',
    escalas: [
      { nombre: 'Wells para TEP (calculadora disponible)', componentes: 'Signos clínicos de TVP (3), TEP más probable que otros diagnósticos (3), frecuencia de más de 100 (1,5), inmovilización de 3 días o más o cirugía en las 4 semanas previas (1,5), TVP o TEP previos (1,5), hemoptisis (1), cáncer (1).', formula: 'Suma de 0 a 12,5.', interpretacion: 'En tres niveles: baja por debajo de 2, moderada de 2 a 6, alta por encima de 6. En dos niveles: TEP probable con más de 4, improbable con 4 o menos. Con probabilidad alta o un dímero D elevado se recomienda la imagen (1 A).' },
      { nombre: 'Criterios PERC', componentes: 'Edad por debajo de 50 años, frecuencia por debajo de 100, saturación de 95% o más, sin hemoptisis, sin estrógenos, sin TVP ni TEP previos, sin edema unilateral de la pierna, sin cirugía ni traumatismo con ingreso en las 4 semanas previas.', formula: 'Se cumplen todos o no.', interpretacion: 'Solo se aplican si la probabilidad clínica es de menos de 15% (por ejemplo, Wells por debajo de 2). Si se cumplen los ocho, la probabilidad de TEP es baja y no hacen falta más pruebas.' },
      { nombre: 'Dímero D ajustado por edad y algoritmo YEARS', componentes: 'Edad, probabilidad clínica y tres criterios YEARS: signos de TVP, hemoptisis, TEP como diagnóstico más probable.', formula: 'Ajustado por edad: edad × 10 µg/L a partir de los 50 años. YEARS: 500 µg/L con al menos un criterio, 1000 µg/L sin ninguno.', interpretacion: 'Con probabilidad baja o intermedia, un dímero D por debajo del corte ajustado por edad excluye el TEP sin imagen (2a B-R), con un fallo a 3 meses de 0,3% en mayores de 50 entre el corte estándar y el ajustado. El YEARS también puede usarse (2a B-R) y redujo más la imagen. Los dos se estudiaron en pacientes no anticoagulados; el umbral de seguridad aceptado es un fallo de 2%.' },
      { nombre: 'PESI y sPESI (calculadora disponible)', componentes: 'PESI: edad en años, varón (10), cáncer (30), insuficiencia cardiaca (10), enfermedad pulmonar crónica (10), frecuencia de 110 o más (20), sistólica por debajo de 100 (30), frecuencia respiratoria de 30 o más (20), temperatura por debajo de 36 °C (20), alteración mental (60), saturación por debajo de 90% (20). sPESI: edad de más de 80, cáncer, enfermedad cardiopulmonar crónica, sistólica por debajo de 100, frecuencia de 110 o más, saturación por debajo de 90%, un punto cada uno.', formula: 'PESI: clase I hasta 65, II de 66 a 85, III de 86 a 105, IV de 106 a 125, V de 126 o más. sPESI: 0 o 1 o más.', interpretacion: 'PESI de 85 o menos (clases I y II) o sPESI de 0 es gravedad baja, la de la categoría B; por encima, la C. Identifican bien al paciente de bajo riesgo apto para el tratamiento ambulatorio; ninguna escala predice con fuerza quién se deteriorará.' },
      { nombre: 'Criterios de Hestia', componentes: 'Once preguntas: inestabilidad hemodinámica; necesidad de trombólisis o embolectomía; sangrado activo o alto riesgo; oxígeno más de 24 horas para mantener la saturación por encima de 90%; TEP diagnosticado durante la anticoagulación; dolor que requiere analgesia intravenosa más de 24 horas; motivos médicos o sociales para ingresar más de 24 horas; aclaramiento por debajo de 30 mL/min; hepatopatía grave; embarazo; trombocitopenia inducida por heparina previa.', formula: 'Todas "no": regla negativa. Alguna "sí": positiva.', interpretacion: 'Negativa: considerar el tratamiento ambulatorio. Positiva: considerar el ingreso. En el ensayo HOME-PE, guiar el alta con Hestia o con sPESI dio resultados parecidos a 30 días, y los médicos se apartaron más a menudo del sPESI.' },
      { nombre: 'Categorías clínicas del TEP agudo de la AHA/ACC 2026 (calculadora disponible)', componentes: 'Síntomas, escala de gravedad, extensión, VD, biomarcadores, presión, perfusión y oxigenación.', formula: 'A, B1-B2, C1-C3, D1-D2, E1-E2, con modificador "R".', interpretacion: 'A: subclínico, incidental y asintomático. B: sintomático con gravedad baja; B1 subsegmentario, B2 no subsegmentario. C: sintomático con gravedad elevada; C1 VD y biomarcadores normales, C2 VD anormal o un biomarcador alterado, C3 VD anormal y al menos un biomarcador alterado. D: insuficiencia cardiopulmonar incipiente; D1 hipotensión transitoria, D2 choque normotenso. E: insuficiencia cardiopulmonar; E1 hipotensión recurrente o persistente con choque cardiogénico, E2 choque refractario o parada. Se elige por el indicador más grave, y el paciente puede cambiar de categoría al reevaluarlo.' },
      { nombre: 'Disfunción del VD en el ecocardiograma', componentes: 'Tabla 4 de la AHA/ACC 2026.', formula: 'Cada parámetro con su corte.', interpretacion: 'Diámetro diastólico del VD de más de 30 mm (o basal de más de 42 mm); cociente VD/VI de más de 0,9; TAPSE por debajo de 1,6 cm; tiempo de aceleración pulmonar por debajo de 90 ms o gradiente VD-aurícula de más de 30 mmHg; velocidad tricuspídea de más de 2,6 m/s. La sensibilidad y la especificidad mejoran cuando hay más de un parámetro alterado.' },
      { nombre: 'Factores de riesgo y duración de la anticoagulación (calculadora disponible)', componentes: 'Tabla 9 de la AHA/ACC 2026 y definiciones de la CHEST 2021.', formula: 'Mayor reversible, menor reversible, persistente o sin factor.', interpretacion: 'MAYOR REVERSIBLE (en los 3 meses previos): cirugía con anestesia general de 30 minutos o más, ingreso por enfermedad aguda de 72 horas o más encamado, cesárea, fractura de miembro inferior. MENOR REVERSIBLE (en los 2 meses previos): cirugía de menos de 30 minutos, ingreso de menos de 72 horas, enfermedad aguda fuera del hospital encamado 72 horas o más, estrógenos, embarazo o periparto, traumatismo con movilidad reducida 72 horas o más. PERSISTENTE: cáncer activo, enfermedad autoinmune, enfermedad inflamatoria intestinal, inmovilidad crónica, síndrome antifosfolípido. El sexo, la trombofilia hereditaria o la edad no cuentan como factor persistente.' },
      { nombre: 'Trombosis venosa superficial: cuándo anticoagular (calculadora disponible)', componentes: 'Extensión, localización, distancia a la unión safenofemoral y factores de riesgo.', formula: 'Más de 3 cm de la unión y al menos 5 cm: fondaparinux 45 días. A 3 cm o menos: anticoagulación completa.', interpretacion: 'La CHEST 2021 sugiere anticoagular 45 días si hay riesgo de progresar a TVP o TEP: trombosis extensa, por encima de la rodilla y sobre todo cerca de la unión safenofemoral, síntomas intensos, afectación de la safena mayor, TEV o trombosis superficial previas, cáncer activo o cirugía reciente. La SVS 2023 concreta: tronco safeno o tributaria por encima de la rodilla, a más de 3 cm de la unión y de al menos 5 cm, fondaparinux 2,5 mg al día 45 días (1 A); a 3 cm o menos, anticoagulación completa al menos 6 semanas (consenso).' }
    ]
  },
  complicaciones: [
    {
      nombre: 'TEP agudo: sospecha y diagnóstico',
      color: '#355c7d',
      definicion: 'Obstrucción aguda de las arterias pulmonares por trombos. Con la trombosis venosa profunda forma la enfermedad tromboembólica venosa: en el TEP confirmado, la ecografía encuentra TVP en el 44 a 71%. Su espectro va del hallazgo asintomático al choque cardiogénico y la parada.',
      fisiopatologia: 'El trombo aumenta la poscarga del ventrículo derecho: su dilatación y su disfunción son las que marcan el pronóstico, y en los casos graves llevan al choque. La taquicardia y la hipotensión traducen el compromiso hemodinámico, y la taquipnea y la hipoxemia la alteración del intercambio gaseoso.',
      epidemiologia: 'Menos del 10% de los pacientes en quienes se sospecha un TEP acaba teniéndolo, y por eso la imagen se reserva para quien la necesita según la probabilidad clínica y el dímero D. Causa hasta el 11% de las muertes relacionadas con el embarazo en Estados Unidos.',
      factores_riesgo: [
        'Cirugía reciente, ingreso por enfermedad médica e inmovilidad',
        'Embarazo, estrógenos y tratamiento hormonal',
        'Traumatismo',
        'Cáncer',
        'Enfermedades inflamatorias',
        'Trombofilias hereditarias y adquiridas',
        'Enfermedad cardiovascular aterosclerótica, enfermedad pulmonar y enfermedad venosa crónica'
      ],
      clinica: 'Dolor torácico pleurítico y disnea, los más frecuentes; hemoptisis, síncope y choque, menos. Taquicardia e hipotensión por compromiso hemodinámico; taquipnea e hipoxemia por el intercambio gaseoso. Murmullo disminuido, roce pleural, ingurgitación yugular, segundo ruido pulmonar acentuado, latido paraesternal y signos de TVP en la pierna.',
      criterios_dx: 'Historia y exploración dirigidas para estimar la probabilidad previa (1 A). Con probabilidad baja o intermedia, un dímero D ajustado por edad por debajo del corte excluye el TEP (2a B-R), o el algoritmo YEARS (2a B-R). Con probabilidad alta o dímero D elevado, imagen (1 A). Una angio-TC positiva o una gammagrafía de alta probabilidad bastan para el diagnóstico (1 A), y la angio-TC se prefiere (1 B-R).',
      laboratorio: 'Dímero D en unidades de fibrinógeno equivalente: corte de edad × 10 µg/L a partir de los 50 años, o de 500 y 1000 µg/L con YEARS. No vale en el paciente ya anticoagulado, que los estudios excluyeron. En entornos de prevalencia alta estas estrategias podrían dejar pasar algún TEP.',
      imagen: 'Angio-TC pulmonar como prueba de elección, informando el cociente VD/VI numérico (1 B-R). Gammagrafía V/Q, mejor con SPECT (2a), si no se puede hacer angio-TC. En la gestante con radiografía normal, angio-TC de baja dosis (2a). El ecocardiograma no confirma ni descarta el TEP (3: sin beneficio).',
      complementarios: 'Ecografía dúplex venosa si hay signos de TVP o su hallazgo cambia el manejo (2b); no tras una angio-TC negativa (3: sin beneficio). La venografía por TC rutinaria no se recomienda (3: sin beneficio).',
      dx_diferencial: 'Las demás causas cardiopulmonares de disnea y dolor torácico: la historia, la exploración y la probabilidad clínica orientan su estudio, y la angio-TC tiene la ventaja de poder mostrar un diagnóstico alternativo.',
      tx_medico: 'Estabilizar según la gravedad mientras se confirma, y estratificar en cuanto se confirma (ver la ficha de estratificación).',
      tx_farmacologico: 'Anticoagulación en todo TEP sin contraindicación absoluta (1 B-R). Con sospecha de TEP de categoría C2 o mayor y riesgo hemorrágico bajo, si la imagen se retrasa, puede valer la pena anticoagular antes de confirmarlo (2a C-EO).',
      tx_intervencionista: 'No aplica en el diagnóstico: ver la ficha de reperfusión.',
      criterios_uci: 'Hipotensión, hipoperfusión o insuficiencia respiratoria: categorías D y E.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Estratificación inmediata tras el diagnóstico.',
      seguimiento_ambulatorio: 'No aplica: el seguimiento depende de la categoría y del tratamiento.',
      pronostico: 'Los pacientes con TVP sintomática concomitante tienen más mortalidad total y por TEP que los que no la tienen.',
      algoritmo: [
        'Síntomas sugestivos: historia, exploración y factores de riesgo',
        'Probabilidad clínica con Wells o juicio clínico; PERC si es de menos de 15%',
        'Baja o intermedia: dímero D ajustado por edad o YEARS; por debajo del corte, sin imagen',
        'Alta o dímero D elevado: angio-TC pulmonar',
        'Confirmado: anticoagular y estratificar por categoría'
      ]
    },
    {
      nombre: 'TEP agudo: estratificación del riesgo y lugar de tratamiento',
      color: '#2e5c7a',
      definicion: 'Clasificación del TEP confirmado en las cinco categorías clínicas de la AHA/ACC 2026, que integran la clínica, el laboratorio y la imagen. Sustituyen a la de 2011 (bajo riesgo, submasivo y masivo) y a la de la ESC 2019 (bajo, intermedio-bajo, intermedio-alto y alto), y deciden dónde y cómo se trata.',
      fisiopatologia: 'La disfunción del VD y el daño miocárdico separan al paciente estable que puede deteriorarse. El choque normotenso es hipoperfusión sin hipotensión, y las primeras 24 a 72 horas son el periodo crítico en que aparecen el colapso hemodinámico o los cambios analíticos.',
      epidemiologia: 'La troponina elevada multiplica por 4,3 la mortalidad, el BNP elevado por 6,6 y el lactato elevado por 5,1. La disfunción del VD en el ecocardiograma duplica la mortalidad total y multiplica por 4 la debida al TEP. En el tratamiento ambulatorio del bajo riesgo, la mortalidad a 30 días fue de 0,30%, la recurrencia de 0,57% y el sangrado mayor de 0,45%.',
      factores_riesgo: [
        'Edad, sexo masculino, cáncer, insuficiencia cardiaca y enfermedad pulmonar crónica',
        'Frecuencia cardiaca de 110 o más',
        'Sistólica por debajo de 100 mmHg',
        'Frecuencia respiratoria de 30 o más y saturación por debajo de 90%',
        'Temperatura por debajo de 36 °C y alteración mental',
        'VD dilatado o disfuncionante, troponina o BNP elevados, lactato elevado'
      ],
      clinica: 'A: hallazgo incidental en un paciente asintomático. B: síntomas con escala de gravedad baja. C: síntomas con escala elevada, con VD y biomarcadores normales (C1), uno de los dos alterado (C2) o ambos (C3). D: hipotensión transitoria (D1) o choque normotenso (D2). E: choque cardiogénico (E1) o choque refractario o parada (E2).',
      criterios_dx: 'Hestia, PESI o sPESI en las categorías A y B para identificar el bajo riesgo (1 B-R). En el estable de las categorías C y D, una escala validada específica del TEP es razonable (2a B-NR), y el NEWS2 una alternativa (2b). Al menos un biomarcador cardiaco en la C (1 B-NR), lactato de la C a la E (1 B-NR) e imagen del VD en la C y la D (1 A), mejor con ecocardiograma (2a). En la D2, buscar el choque normotenso (2a); en la C3, una presión media por debajo de 80 mmHg puede anunciar la necesidad de escalar (2a). Cuantificar la carga de trombo no sirve para estratificar (3: sin beneficio).',
      laboratorio: 'Troponina o BNP en la categoría C (1 B-NR) y lactato venoso o arterial de la C a la E (1 B-NR), con el corte de elevación del ensayo local.',
      imagen: 'VD por ecocardiograma o TC en las categorías C y D (1 A), preferiblemente ecocardiograma (2a B-NR); la ecografía a pie de cama es una alternativa si no hay ecocardiograma formal. En la TC, el cociente VD/VI de 1,0 o más.',
      complementarios: 'PESI, sPESI, Hestia o Bova; NEWS2 o índice de choque como alternativas generales.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Tratamiento ambulatorio razonable en pacientes seleccionados de las categorías A y B, con una herramienta de decisión (2a B-R), acceso inmediato al anticoagulante y seguimiento rápido; la CHEST 2021 lo recomienda en el TEP de bajo riesgo si hay medicación, acceso a consulta y domicilio adecuados (fuerte). Equipo de respuesta al TEP (PERT) en las categorías C a E (1 B-NR). Traslado a un centro con terapias avanzadas en la C3 y la D (2b); nunca antes de estabilizar en la E (3: daño).',
      tx_farmacologico: 'Anticoagulante directo para empezar en las categorías A y B (1). Heparina de bajo peso molecular, mejor que la no fraccionada, de la C1 a la E1 (1 B-R); heparina de bajo peso molecular o no fraccionada en la E2 (1).',
      tx_intervencionista: 'Según la categoría: ver la ficha de reperfusión.',
      criterios_uci: 'Categorías D y E, y vigilancia estrecha de la C3 en las primeras 24 a 72 horas.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Reevaluar la categoría: el paciente puede pasar de una a otra. En la C3, vigilancia en las primeras 24 a 72 horas; una presión media de más de 80 mmHg marca bajo riesgo de descompensación.',
      seguimiento_ambulatorio: 'El que sale de urgencias necesita el anticoagulante en la mano y un seguimiento rápido y fiable.',
      pronostico: 'Las escalas aciertan sobre todo al identificar el bajo riesgo; ninguna predice con fuerza qué paciente estable se deteriorará.',
      algoritmo: [
        'TEP confirmado: ¿síntomas? Sin síntomas, categoría A',
        'Escala de gravedad: PESI de 85 o menos o sPESI de 0, categoría B',
        'Elevada: biomarcador, lactato e imagen del VD; categoría C1 a C3',
        'Hipotensión transitoria o hipoperfusión: D; choque o parada: E',
        'A y B: considerar el alta; C a E: PERT y anticoagulación parenteral'
      ]
    },
    {
      nombre: 'Anticoagulación de la TEV: fármaco y poblaciones especiales',
      color: '#3d5a73',
      definicion: 'La anticoagulación es la base del tratamiento de la TVP y el TEP. La CHEST 2021 la divide en un inicio de 5 a 21 días, una fase de tratamiento de 3 meses y una posible fase extendida; la AHA/ACC 2026 habla de una fase inicial de 3 a 6 meses y de una extendida de más de 6.',
      fisiopatologia: 'La anticoagulación previene la recurrencia y la extensión del trombo; con heparina sola mejora la obstrucción pulmonar y se reduce la dilatación del VD en el ecocardiograma.',
      epidemiologia: 'En el primer ensayo, de 1960, hubo 5 muertes sin anticoagulación y ninguna con ella. Alrededor del 2% de los pacientes tratados sufre una recurrencia con el anticoagulante: 2,4% con los directos y 2,6% con la antivitamina K.',
      factores_riesgo: [
        'Obesidad con IMC de más de 30 o de más de 40',
        'Síndrome antifosfolípido trombótico',
        'Tumor cerebral primario o metastásico',
        'Enfermedad renal crónica',
        'Embarazo y lactancia',
        'Hepatopatía crónica según su clase Child-Pugh',
        'Cáncer (ver su ficha)'
      ],
      clinica: 'No aplica: es una decisión terapéutica.',
      criterios_dx: 'Indicación: todo TEP sin contraindicación absoluta (1 B-R), y toda TEV durante al menos la fase de tratamiento de 3 meses (CHEST, fuerte). El fármaco depende de la categoría del TEP y de la población.',
      laboratorio: 'Función renal y hepática para elegir y ajustar el fármaco. Sin niveles anti-Xa de rutina con heparina de bajo peso molecular ajustada al peso (3: sin beneficio A).',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Deambulación precoz mejor que el reposo en cama (2a A). Decisión compartida en las poblaciones especiales.',
      tx_farmacologico: 'ANTICOAGULANTE DIRECTO antes que antivitamina K si no hay contraindicación (AHA/ACC 1 B-R; CHEST, fuerte). Inicio: apixabán 10 mg cada 12 h 7 días, rivaroxabán 15 mg cada 12 h 21 días, al menos 5 días de anticoagulante parenteral antes del dabigatrán o el edoxabán, o heparina de bajo peso molecular con antivitamina K hasta un INR de 2 o más. PARENTERAL: heparina de bajo peso molecular mejor que no fraccionada de la C1 a la E1 (1 B-R). OBESIDAD: directo antes que antivitamina K con IMC de más de 30 (2a); con IMC de más de 40, reducir la heparina de bajo peso molecular puede ser razonable (2b). SÍNDROME ANTIFOSFOLÍPIDO trombótico: antivitamina K antes que directo (AHA/ACC 1 A; CHEST, INR objetivo de 2,5); con un solo anticuerpo, el directo puede ser razonable (2b). TUMOR CEREBRAL: directo mejor que heparina de bajo peso molecular para reducir la hemorragia intracraneal (2b). ENFERMEDAD RENAL de estadio 2 a 3: directo (1 A); de estadio 4 a 5 o diálisis, no se sabe si el apixabán sangra menos que la antivitamina K (2b). EMBARAZO: heparina de bajo peso molecular o no fraccionada (1); directos y warfarina, daño (3). LACTANCIA: heparinas o warfarina antes que un directo (1). HEPATOPATÍA: directo razonable en Child-Pugh A (2a), puede serlo en B (2b) y no en C (3: daño).',
      tx_intervencionista: 'Ver la ficha de reperfusión y, para el filtro de vena cava, la de TVP.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Visita en la primera semana tras el alta para educación, adherencia y sangrado (1 C-LD), y a los 3 meses para decidir la duración (1 C-EO). En la fase extendida, reevaluación periódica (1 B-NR): en un sistema de vigilancia, el 13% de los pacientes con directos tuvo alertas críticas por dosis o interacciones.',
      pronostico: 'Los directos previenen la recurrencia como la antivitamina K y sangran menos.',
      algoritmo: [
        'Sin contraindicación absoluta: anticoagular',
        'Categorías A y B: anticoagulante directo; de la C1 a la E1: heparina de bajo peso molecular',
        'Síndrome antifosfolípido trombótico: antivitamina K',
        'Embarazo: heparinas; lactancia: heparinas o warfarina',
        'Child-Pugh C o estadio 4 a 5: individualizar',
        'Ver la semana 1 y a los 3 meses'
      ]
    },
    {
      nombre: 'TEP con insuficiencia cardiopulmonar: reperfusión y soporte',
      color: '#8c2e2e',
      definicion: 'TEP de las categorías D (insuficiencia cardiopulmonar incipiente: hipotensión transitoria o choque normotenso) y E (choque cardiogénico, o choque refractario y parada), y el de la C3 que se deteriora. Es donde se plantean la trombólisis, las terapias por catéter, la cirugía y el soporte circulatorio.',
      fisiopatologia: 'La sobrecarga aguda del VD lleva al bajo gasto y al choque. La trombólisis evita el colapso cardiovascular a costa de más sangrado mayor e intracraneal: en el ensayo PEITHO, con 1006 pacientes con disfunción del VD y troponina positiva, los beneficios y los daños quedaron muy equilibrados, y la trombólisis de rescate sirvió en quienes se colapsaron con la anticoagulación.',
      epidemiologia: 'En el PEITHO, el colapso o la necesidad de escalar llegaron hacia el día 1,5 a 1,8. En un registro de trombectomía en el riesgo intermedio, el 34% tenía hipoperfusión aislada. El trombo en tránsito en las cavidades derechas aparece en el 2 a 4% de los TEP.',
      factores_riesgo: [
        'Lactato de más de 2 mmol/L',
        'Lesión renal aguda u oliguria',
        'Alteración mental',
        'Índice cardiaco por debajo de 2,2 L/min/m²',
        'Presión arterial media por debajo de 60 mmHg',
        'Estadio SCAI de choque o puntuación CPES elevados'
      ],
      clinica: 'D1: sistólica por debajo de 90 o caída de más de 40 mmHg durante menos de 15 minutos, o que responde a líquidos, sin hipoperfusión. D2: hipoperfusión o daño orgánico con presión normal. E1: hipotensión recurrente o persistente con choque cardiogénico. E2: choque refractario (SCAI D a E) o parada sin recuperar la circulación tras 30 minutos.',
      criterios_dx: 'Choque normotenso (D2): hipoperfusión sin hipotensión con lactato de más de 2 mmol/L, diuresis de menos de 720 mL en 24 horas, aumento de creatinina de 0,3 o más en 24 horas o índice cardiaco de 2,2 o menos; buscarlo puede ser útil (2a B-NR). El respiratorio "R" en la D es necesitar más de 6 L de oxígeno por cánula o mascarilla con reservorio, y en la E, ventilación no invasiva o invasiva.',
      laboratorio: 'Lactato (1 B-NR), troponina y BNP; función renal y diuresis como marcadores de hipoperfusión.',
      imagen: 'Ecocardiograma para el VD y para el trombo en tránsito en la aurícula o el ventrículo derechos.',
      complementarios: 'Estadio SCAI del choque.',
      dx_diferencial: 'Las otras causas de choque, sobre todo el cardiogénico de otro origen (ver el tema de Estado de choque).',
      tx_medico: 'PERT para decidir (1 B-NR). Con sospecha de precarga baja en la D, puede considerarse una carga de 500 a 1000 mL de suero salino (2b).',
      tx_farmacologico: 'Vasopresores o inotrópicos en el choque, de la D2 a la E2 (1 C-LD). Vasodilatadores pulmonares inhalados pueden considerarse de la C2 a la E (2b). TROMBÓLISIS SISTÉMICA con riesgo hemorrágico aceptable: razonable en la E1 y la E2 (2a C-LD), puede considerarse en la D1 y la D2 (2b), incierta en la C3 (2b) y dañina de la A1 a la C2 (3: daño B-R). La dosis habitual es alteplasa 100 mg en 2 horas; dosis menores (25 a 50 mg) pueden considerarse para sangrar menos (2b). La CHEST 2021 la sugiere con hipotensión (débil), la desaconseja sin ella en la mayoría (fuerte) y la sugiere si se deteriora sin llegar a la hipotensión (débil).',
      tx_intervencionista: 'TROMBÓLISIS DIRIGIDA POR CATÉTER: razonable en la E1 (2a), puede considerarse en la D (2b), dudosa en la C2 y C3 (2b), no en la A a C1 (3: sin beneficio); frente a la sistémica, puede preferirse para sangrar menos (2b). TROMBECTOMÍA MECÁNICA: razonable en la E1 (2a B-NR), puede considerarse en la D (2b), no en la A a C1. EMBOLECTOMÍA QUIRÚRGICA: razonable en la E1 (2a), puede considerarse en la D (2b), no en la A a C3 ni en la E2 sin soporte circulatorio (3: sin beneficio). Trombo en tránsito de la C3 a la E2: terapia avanzada mejor que anticoagular solo (2a). La CHEST sugiere la extracción por catéter si hay riesgo hemorrágico alto, fracaso de la trombólisis o un choque que mataría antes de que actúe.',
      criterios_uci: 'Todas las categorías D y E. Los de la E no se trasladan antes de estabilizarlos (3: daño).',
      criterios_tips: 'Traslado a un centro con terapias avanzadas en la C3 y la D (2b). Filtro de vena cava en quien recibe terapias avanzadas: beneficio incierto (2b).',
      criterios_trasplante: 'ECMO venoarterial razonable en el choque refractario de la E2 si hay recursos (2a B-NR), manteniendo la anticoagulación parenteral (1 B-NR); sumar otras terapias avanzadas en ECMO tiene utilidad incierta (2b).',
      seguimiento_hospitalario: 'Presión media, lactato, diuresis, oxigenación y sangrado tras la reperfusión.',
      seguimiento_ambulatorio: 'Puede ser razonable evitar los viajes largos durante 4 semanas en las categorías C2 a E (2b).',
      pronostico: 'El choque normotenso tiene más mortalidad intrahospitalaria que la hipotensión sola; una presión media de más de 80 mmHg se asocia a mejor evolución.',
      algoritmo: [
        'Categoría D o E: PERT y heparina de bajo peso molecular o no fraccionada',
        'Choque: vasopresores o inotrópicos',
        'E1 con riesgo hemorrágico aceptable: trombólisis sistémica, catéter, trombectomía o cirugía',
        'E2 refractario: trombólisis sistémica o ECMO venoarterial',
        'D: considerar terapia avanzada caso a caso',
        'Sin trombólisis de la A1 a la C2'
      ]
    },
    {
      nombre: 'Trombosis venosa profunda de miembros inferiores',
      color: '#4a3d73',
      definicion: 'Trombosis de las venas profundas de la pierna. Se distingue la proximal de la distal aislada (venas de la pantorrilla sin afectación proximal), que tiene ficha propia.',
      fisiopatologia: 'La trombosis distal puede extenderse a las venas proximales, y la proximal puede embolizar: en el TEP confirmado hay TVP en el 44 a 71%.',
      epidemiologia: 'La TVP sintomática concomitante en el TEP se asocia a más mortalidad total y por TEP.',
      factores_riesgo: [
        'Mayores reversibles: cirugía con anestesia general de 30 minutos o más, ingreso de 72 horas o más encamado, cesárea, fractura de miembro inferior',
        'Menores reversibles: cirugía corta, ingreso corto, estrógenos, embarazo o periparto, traumatismo con movilidad reducida',
        'Persistentes: cáncer activo, enfermedad autoinmune o inflamatoria intestinal, inmovilidad crónica, síndrome antifosfolípido'
      ],
      clinica: 'Pierna hinchada y dolorosa a la palpación.',
      criterios_dx: 'La ecografía dúplex venosa es la preferida para detectar la TVP: frente a ella, la venografía por TC tiene buen valor predictivo negativo (93%) pero poco positivo (67%) y más radiación.',
      laboratorio: 'Función renal y hepática para elegir el anticoagulante. En la TVP distal, un dímero D positivo inclina a anticoagular.',
      imagen: 'Ecografía dúplex venosa; en la distal tratada con vigilancia, ecografías seriadas.',
      complementarios: 'No aplica.',
      dx_diferencial: 'La trombosis venosa superficial por encima de la rodilla, en la que la ecografía sirve para descartar una TVP proximal.',
      tx_medico: 'Las medias de compresión rutinarias no se sugieren para prevenir el síndrome postrombótico (débil): en el ensayo SOX no redujeron el dolor a 3 meses ni el síndrome a 6 y 24 meses, aunque pueden aliviar los síntomas agudos o crónicos.',
      tx_farmacologico: 'Anticoagulante directo (apixabán, dabigatrán, edoxabán o rivaroxabán) antes que antivitamina K en la fase de tratamiento (fuerte), durante 3 meses (fuerte), y valorar entonces la fase extendida. En la TVP asociada al cáncer, un inhibidor oral del factor Xa (ver su ficha).',
      tx_intervencionista: 'Anticoagulación sola mejor que el tratamiento trombolítico, mecánico o farmacomecánico (débil). Sin filtro de vena cava añadido a la anticoagulación (fuerte); con TVP proximal y contraindicación para anticoagular, filtro de vena cava (fuerte).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'El filtro solo si no se puede anticoagular, y retirarlo en cuanto se pueda anticoagular.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica: la mayoría se trata de forma ambulatoria.',
      seguimiento_ambulatorio: 'Al terminar los 3 meses, todo paciente se evalúa para la fase extendida (ver la ficha de duración).',
      pronostico: 'Depende del factor que la provocó, que decide el riesgo de recurrencia.',
      algoritmo: [
        'Sospecha clínica: ecografía dúplex venosa',
        'Proximal: anticoagulante directo 3 meses',
        'Distal aislada: vigilancia ecográfica o anticoagulación (ver su ficha)',
        'Contraindicación para anticoagular con TVP proximal: filtro de vena cava',
        'A los 3 meses: decidir la fase extendida'
      ]
    },
    {
      nombre: 'TVP distal aislada y TEP subsegmentario o incidental',
      color: '#5c6b8c',
      definicion: 'Tres formas limitadas en las que anticoagular no es automático: la TVP distal aislada de la pierna, el TEP subsegmentario aislado (sin afectación de arterias más proximales ni TVP proximal) y el TEP hallado incidentalmente en un paciente asintomático, la categoría A.',
      fisiopatologia: 'La TVP distal puede extenderse a las venas proximales. En el TEP subsegmentario, una parte de los hallazgos son falsos positivos de la angio-TC.',
      epidemiologia: 'En la TVP distal, anticoagular redujo un 6% la TVP recurrente, con efectos indeseables triviales. En el TEP subsegmentario sin TVP proximal, unos 60 pacientes no anticoagulados de series retrospectivas no tuvieron recurrencias, aunque en otra serie su recurrencia con anticoagulación fue como la del TEP más proximal.',
      factores_riesgo: [
        'TVP distal: dímero D positivo, trombo extenso (más de 5 cm, varias venas, más de 7 mm), cercano a las proximales',
        'TVP distal: sin factor reversible, cáncer activo, TEV previa, paciente ingresado, COVID-19, síntomas intensos',
        'TEP subsegmentario: ingreso o movilidad reducida, cáncer activo, sin factor reversible, embarazo'
      ],
      clinica: 'Síntomas de TVP o TEP de intensidad variable; el TEP incidental aparece, por ejemplo, en una TC de estadificación de un cáncer.',
      criterios_dx: 'TVP DISTAL: sin síntomas intensos ni factores de extensión, ecografías seriadas 2 semanas mejor que anticoagular (débil); con ellos, anticoagular (débil). En la vigilancia: sin extensión, no anticoagular (fuerte); extensión distal, anticoagular (débil); extensión proximal, anticoagular (fuerte). TEP SUBSEGMENTARIO: con bajo riesgo de recurrencia, vigilancia clínica (débil); con alto riesgo, anticoagular (débil). TEP INCIDENTAL: el mismo tratamiento que el sintomático (débil).',
      laboratorio: 'Un dímero D elevado, sobre todo si es muy alto y sin otra explicación, apoya un TEP subsegmentario verdadero y una TVP distal que merece anticoagulación.',
      imagen: 'Ecografía semanal durante 2 semanas, o antes si empeoran los síntomas, en la TVP distal vigilada. En el TEP subsegmentario, rasgos de verdadero positivo: angio-TC de buena calidad, varios defectos, en las subsegmentarias más proximales, visibles en más de una imagen y proyección, rodeados de contraste; y ecografía para descartar TVP proximal.',
      complementarios: 'Ecografías venosas seriadas.',
      dx_diferencial: 'El falso positivo de la angio-TC en el TEP subsegmentario: sin los rasgos de verdadero positivo, es más probable.',
      tx_medico: 'Vigilancia clínica o ecográfica; quien no se anticoagula debe volver si los síntomas persisten o empeoran.',
      tx_farmacologico: 'Si se anticoagula una TVP distal, la misma pauta que en la proximal. El TEP incidental se trata con el mismo inicio y fase de tratamiento que el sintomático comparable (débil).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Ecografía a la semana y a las 2 semanas en la TVP distal vigilada.',
      pronostico: 'La mayoría de las TVP distales vigiladas no se extiende; el alto riesgo hemorrágico favorece la vigilancia.',
      algoritmo: [
        'TVP distal sin síntomas intensos ni factores de extensión: ecografía seriada 2 semanas',
        'Se extiende a las proximales: anticoagular',
        'TEP subsegmentario: ¿verdadero positivo? ¿TVP proximal? ¿riesgo de recurrencia?',
        'Bajo riesgo: vigilancia; alto riesgo: anticoagular',
        'TEP incidental: tratar como el sintomático'
      ]
    },
    {
      nombre: 'Duración de la anticoagulación y fase extendida',
      color: '#6b4a2e',
      definicion: 'La decisión, al terminar la fase de tratamiento de 3 meses (o la inicial de 3 a 6 meses), de parar o de seguir en una fase extendida sin fecha de fin. La dicta el factor que provocó el evento.',
      fisiopatologia: 'El riesgo de recurrencia depende de que hubiera un factor de riesgo y de que se haya resuelto: bajo si fue mayor y reversible, alto si no hubo ninguno o si persiste.',
      epidemiologia: 'Sin factor identificable, la recurrencia tras parar es de alrededor del 30 a 40% a 10 años, y la fase extendida la reduce un 80% (2,75 frente a 13,54 eventos por 100 pacientes-año) sin aumentar significativamente el sangrado mayor. Con un factor quirúrgico, menos de 1% al año. Las enfermedades autoinmunes multiplican por 1,7 la recurrencia.',
      factores_riesgo: [
        'Mayor reversible en los 3 meses previos: cirugía de 30 minutos o más, ingreso de 72 horas o más encamado, cesárea, fractura de miembro inferior',
        'Menor reversible en los 2 meses previos: cirugía corta, ingreso corto, estrógenos, embarazo o puerperio, encamamiento domiciliario, lesión con movilidad reducida, viaje prolongado',
        'Persistente: cáncer activo, síndrome antifosfolípido, enfermedad autoinmune o inflamatoria intestinal, inmovilidad crónica',
        'Sin factor: TEV no provocada'
      ],
      clinica: 'No aplica: es una decisión a los 3 meses.',
      criterios_dx: 'Clasificar el evento: provocado por un factor mayor transitorio, por uno menor transitorio, por uno persistente, o no provocado. El sexo, la trombofilia hereditaria, el grupo sanguíneo, la talla o la edad no son factores persistentes.',
      laboratorio: 'Trombofilia: sin factor mayor reversible, con historia familiar o menos de 55 años, puede ser razonable estudiarla si va a cambiar el manejo (2b C-LD). Cáncer oculto en el TEP sin factor: historia, exploración y cribado por edad (1 A), sin TC ni PET rutinarias (3: sin beneficio A).',
      imagen: 'Sin angio-TC ni gammagrafía de control si los síntomas se resolvieron y la sospecha de enfermedad crónica es baja (3: sin beneficio).',
      complementarios: 'Reevaluar la fase extendida al menos una vez al año y cuando cambie la salud del paciente.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Decisión compartida, con las preferencias del paciente y su riesgo de recurrencia y de sangrado.',
      tx_farmacologico: 'Fase de tratamiento de 3 meses en todos (CHEST, fuerte). FACTOR MAYOR REVERSIBLE: parar a los 3 a 6 meses (AHA/ACC 1 B-NR; CHEST, fuerte contra la extendida). MENOR REVERSIBLE: decisión compartida (2a B-NR); la CHEST sugiere no extender (débil). PERSISTENTE: fase extendida razonable (1 C-LD). SIN FACTOR: fase extendida (AHA/ACC 1 A; CHEST, fuerte con un directo). En la extendida, directo antes que antivitamina K (1 A), y media dosis de apixabán (2,5 mg cada 12 h) o rivaroxabán (10 mg al día) para sangrar menos (AHA/ACC 1 A; CHEST, débil). Con cáncer, directo o heparina de bajo peso molecular (1 A). Si no puede tomar un directo, antivitamina K antes que aspirina (1 B-R). Si rechaza o no puede anticoagularse, aspirina a dosis baja mejor que nada (2a B-R), aunque la CHEST no la considera una alternativa para quien quiere tratamiento extendido.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Visita a los 3 meses para decidir la duración (1 C-EO); preguntar por síntomas y limitación funcional en cada visita durante al menos un año (1 C-LD); reevaluar periódicamente la fase extendida (1 B-NR). Consejo anticonceptivo a quien puede quedar embarazada (1 C-EO).',
      pronostico: 'Los estudios de fase extendida siguieron a los pacientes 2 a 4 años; más allá, el balance de seguir es incierto.',
      figura: 'fases-tratamiento',
      algoritmo: [
        'A los 3 meses: ¿qué provocó el evento?',
        'Factor mayor reversible: parar',
        'Factor menor: decisión compartida, en general parar',
        'Persistente o no provocado: fase extendida con media dosis de apixabán o rivaroxabán',
        'Reevaluar cada año'
      ]
    },
    {
      nombre: 'Trombosis asociada al cáncer',
      color: '#7a1f3d',
      definicion: 'TEV en un paciente con cáncer activo, que es un factor de riesgo persistente y cambia la elección del anticoagulante y la duración.',
      fisiopatologia: 'El cáncer activo mantiene el riesgo de recurrencia mientras está activo, y se asocia a recurrencia incluso con anticoagulación; algunos cánceres digestivos aumentan además el sangrado con ciertos anticoagulantes directos.',
      epidemiologia: 'El edoxabán y el rivaroxabán parecen asociarse a más sangrado digestivo mayor que la heparina de bajo peso molecular en los tumores digestivos luminales; el apixabán no.',
      factores_riesgo: [
        'Cáncer metastásico o en quimioterapia',
        'Tumor digestivo luminal (riesgo de sangrado)',
        'Tumor cerebral primario o metastásico (riesgo de hemorragia intracraneal)'
      ],
      clinica: 'Con frecuencia el TEP se descubre en una TC de estadificación, en un paciente asintomático.',
      criterios_dx: 'Los mismos criterios que fuera del cáncer; el TEP incidental se trata como el sintomático (débil).',
      laboratorio: 'Función renal y hepática, que deciden el anticoagulante y su reevaluación periódica.',
      imagen: 'La TC de estadificación puede mostrar un TEP incidental.',
      complementarios: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Decisiones compartidas con oncología, considerando el riesgo de sangrado del tumor.',
      tx_farmacologico: 'Inhibidor oral del factor Xa (apixabán, edoxabán o rivaroxabán) antes que heparina de bajo peso molecular en el inicio y la fase de tratamiento (CHEST, fuerte); en los tumores digestivos luminales, apixabán o heparina de bajo peso molecular. En la fase extendida, directo o heparina de bajo peso molecular antes que antivitamina K (1 A). Con tumor cerebral, el directo puede preferirse a la heparina de bajo peso molecular (2b). Si recurre pese a la heparina de bajo peso molecular, subir su dosis un 20 a 25% es razonable (2a B-NR).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Fase extendida mientras persista el cáncer como factor de riesgo (1 C-LD), reevaluando el sangrado.',
      pronostico: 'El cáncer y los anticuerpos antifosfolípido son los factores identificados de recurrencia durante la anticoagulación.',
      algoritmo: [
        'TEV con cáncer activo, sintomática o incidental: anticoagular',
        'Inhibidor oral del factor Xa',
        'Tumor digestivo luminal: apixabán o heparina de bajo peso molecular',
        'Fase extendida mientras el cáncer siga activo',
        'Recurrencia con heparina de bajo peso molecular: subir la dosis un 20 a 25%'
      ]
    },
    {
      nombre: 'Tromboembolia venosa en el embarazo y la lactancia',
      color: '#8a4a7a',
      definicion: 'TEV durante el embarazo, que es un factor de riesgo adquirido e independiente, o en el puerperio y la lactancia, donde cambian el diagnóstico por imagen y los anticoagulantes permitidos.',
      fisiopatologia: 'El embarazo aumenta el riesgo de TEV; la cesárea es un factor mayor reversible y el periparto uno menor.',
      epidemiologia: 'El TEP causa hasta el 11% de las muertes relacionadas con el embarazo en Estados Unidos. Solo el 4,1% de las angio-TC hechas a gestantes en urgencias fue positivo.',
      factores_riesgo: [
        'Cesárea',
        'Periparto',
        'TEV previa'
      ],
      clinica: 'La del TEP o la TVP; los síntomas de la pierna orientan el diagnóstico.',
      criterios_dx: 'Algoritmo YEARS adaptado al embarazo (2b B-NR): con síntomas en la pierna y ecografía de compresión positiva se puede anticoagular sin angio-TC, lo que evitó el 65% de las angio-TC en el primer trimestre. Si hace falta imagen y la radiografía es normal, angio-TC de baja dosis mejor que gammagrafía de perfusión (2a B-NR).',
      laboratorio: 'Dímero D dentro del YEARS adaptado, que en las gestantes de bajo riesgo usa un corte de 1000 µg/L.',
      imagen: 'Radiografía de tórax, ecografía de compresión y angio-TC de baja dosis, con mucha menos radiación que en series antiguas.',
      complementarios: 'Ecografía de compresión de la pierna.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Si una mujer con TEP previo se embaraza, puede ser útil un equipo especializado en complicaciones trombóticas (2a C-EO).',
      tx_farmacologico: 'EMBARAZO: heparina de bajo peso molecular o no fraccionada (1 C-LD); los anticoagulantes directos y la warfarina son potencialmente dañinos, con riesgo de aborto o malformaciones (3: daño). LACTANCIA: heparinas o warfarina antes que un directo, por el sangrado del lactante (1 C-LD).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Los de cualquier TEP según su categoría.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Consejo sobre anticoncepción y sobre los anticoagulantes en un futuro embarazo (1 C-EO). Iniciar o mantener estrógenos solo si sigue anticoagulada y el balance es favorable (2b).',
      pronostico: 'Las estrategias con dímero D en gestantes de probabilidad baja o intermedia fueron seguras, con fallos a 3 meses de 0 a 0,21%.',
      algoritmo: [
        'Sospecha en la gestante: YEARS adaptado',
        'Síntomas en la pierna: ecografía de compresión; positiva, anticoagular',
        'Si hace falta imagen torácica con radiografía normal: angio-TC de baja dosis',
        'Tratamiento: heparina de bajo peso molecular',
        'Lactancia: heparinas o warfarina, no directos'
      ]
    },
    {
      nombre: 'Trombosis venosa superficial (tromboflebitis)',
      color: '#2e6b6b',
      definicion: 'Trombosis de una vena superficial, casi siempre de las piernas y a menudo varicosa. Se tenía por benigna, pero puede progresar a TVP o TEP, sobre todo cuando afecta al tronco de la safena.',
      fisiopatologia: 'Se asocia a insuficiencia venosa crónica, cáncer, trombofilia, embarazo o estrógenos, obesidad, escleroterapia, viajes largos y TEV previa, y también puede ser no provocada. La que afecta al tronco safeno es la que más se asocia a TEV.',
      epidemiologia: 'Es más frecuente que la TVP. En 3002 pacientes con trombosis de la safena mayor de más de 5 cm sin anticoagular, el 5,9% tuvo extensión sintomática o TVP o TEP a los 77 días. Según la SVS, progresa a TVP en el 6 a 44%, y hay TEP sintomático en el 2 a 13%.',
      factores_riesgo: [
        'Insuficiencia venosa crónica y varices',
        'Cáncer y trombofilia',
        'Embarazo o estrógenos',
        'Obesidad, escleroterapia y viajes largos',
        'TEV o trombosis superficial previas'
      ],
      clinica: 'Suele afectar a las piernas y a una vena varicosa. Si la presentación clínica es dudosa, la ecografía ayuda a confirmarla.',
      criterios_dx: 'Ecografía si se sospecha por encima de la rodilla, para descartar una TVP proximal. Lo que inclina a anticoagular según la CHEST: trombosis extensa, por encima de la rodilla y sobre todo cerca de la unión safenofemoral, síntomas intensos, safena mayor, TEV o trombosis superficial previas, cáncer activo o cirugía reciente. La SVS concreta la extensión: a más de 3 cm de la unión safenofemoral y de al menos 5 cm de longitud.',
      laboratorio: 'No aplica.',
      imagen: 'Ecografía dúplex: extensión, distancia a la unión safenofemoral y TVP asociada.',
      complementarios: 'No aplica.',
      dx_diferencial: 'La TVP proximal, sobre todo con trombosis por encima de la rodilla cerca de la unión safenofemoral.',
      tx_medico: 'Las medias de compresión, los antiinflamatorios y la cirugía buscan aliviar el dolor y la inflamación; de los antiinflamatorios se sabe que pueden reducir los síntomas. En el tronco safeno, la SVS no recomienda la heparina de bajo peso molecular ni los AINE, que reducen el dolor y la extensión pero no previenen la TEV (1 A); si se usan AINE en una trombosis distal corta, hay que vigilar con ecografía. La flebectomía es una alternativa en la trombosis limitada a tributarias varicosas (2 B).',
      tx_farmacologico: 'Con riesgo de progresar, anticoagulación 45 días (CHEST, débil), con fondaparinux 2,5 mg al día mejor que la heparina de bajo peso molecular (débil), o rivaroxabán 10 mg al día si no puede usar inyecciones (débil). La SVS la recomienda en el tronco safeno o una tributaria por encima de la rodilla, a más de 3 cm de la unión y de al menos 5 cm (1 A); a 3 cm o menos de la unión, anticoagulación completa durante al menos 6 semanas (consenso).',
      tx_intervencionista: 'Flebectomía en casos seleccionados (2 B). Si hay reflujo patológico, ablación cuando se haya resuelto la inflamación (consenso).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica: es un manejo ambulatorio.',
      seguimiento_ambulatorio: 'Ecografía de vigilancia si no se anticoagula una trombosis corta tratada con AINE.',
      pronostico: 'En el ensayo con fondaparinux frente a placebo, la anticoagulación redujo la TVP o el TEP, la extensión y la recurrencia, con sangrado mayor infrecuente.',
      algoritmo: [
        'Trombosis superficial de la pierna: ecografía si está por encima de la rodilla',
        'TVP asociada: tratarla como TVP',
        'A 3 cm o menos de la unión safenofemoral: anticoagulación completa al menos 6 semanas',
        'Más de 3 cm y al menos 5 cm, o factores de riesgo: fondaparinux 2,5 mg 45 días',
        'Corta y distal sin riesgo: tratamiento sintomático y vigilancia'
      ]
    },
    {
      nombre: 'TEP recurrente pese a la anticoagulación',
      color: '#8c3a34',
      definicion: 'Complicación del tratamiento anticoagulante (ver la ficha de anticoagulación): un nuevo TEP documentado en un vaso o segmento antes no afectado mientras el paciente está anticoagulado.',
      fisiopatologia: 'No repite el mecanismo del TEP. Lo propio: mala adherencia, dosis subterapéutica o fuera de indicación, interacciones con inductores de la glicoproteína P y del CYP3A4, rivaroxabán de 15 o 20 mg tomado sin comida, cirugía digestiva que altera la absorción, cáncer, anticuerpos antifosfolípido, vasculitis, hemoglobinuria paroxística nocturna, embarazo o compresión vascular; con heparina, trombocitopenia inducida o déficit de antitrombina.',
      epidemiologia: 'Alrededor del 2% de los pacientes tratados sufre una recurrencia con el anticoagulante.',
      factores_riesgo: [
        'Mala adherencia o dosis subterapéutica',
        'Interacciones farmacológicas',
        'Cáncer',
        'Anticuerpos antifosfolípido'
      ],
      clinica: 'Síntomas nuevos sugestivos de TEP en un paciente anticoagulado.',
      criterios_dx: 'Confirmar o descartar con angio-TC o gammagrafía V/Q (1 C-EO), comparando con la imagen previa: la recurrencia es un vaso o segmento antes no afectado. Buscar los factores clínicos y farmacológicos que la expliquen (1 C-LD).',
      laboratorio: 'Un dímero D negativo apoya descartar la recurrencia en el anticoagulado, pero uno elevado no basta para diagnosticarla. Con heparina, plaquetas para la trombocitopenia inducida, antitrombina y niveles del fármaco.',
      imagen: 'Angio-TC, salvo que haya una gammagrafía basal con la que comparar.',
      complementarios: 'Revisar la prescripción, la dispensación y el tiempo en rango.',
      dx_diferencial: 'Los defectos residuales del TEP previo, por eso la comparación con la imagen anterior.',
      tx_medico: 'Si la causa es la mala adherencia o la toma incorrecta, puede bastar con educación y más vigilancia.',
      tx_farmacologico: 'Recurrencia con anticoagulación terapéutica y buena adherencia: cambiar a otra clase de fármaco es razonable (2a C-EO), en general a uno parenteral. Recurrencia con media dosis de un directo en la fase extendida: volver a la dosis completa del mismo fármaco (2a C-EO). Con cáncer y heparina de bajo peso molecular: subir la dosis un 20 a 25% (2a B-NR).',
      tx_intervencionista: 'Filtro de vena cava si recurre pese a una anticoagulación óptima, en las categorías B a E (2b C-LD).',
      criterios_uci: 'Según la categoría del nuevo TEP.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Vigilar la adherencia y las interacciones del nuevo tratamiento.',
      pronostico: 'Depende de la causa: la que se debe a la adherencia se corrige; la del cáncer o el síndrome antifosfolípido es más difícil.',
      algoritmo: [
        'Síntomas nuevos en un anticoagulado: angio-TC comparada con la previa',
        'Confirmada: buscar adherencia, dosis, interacciones y enfermedades asociadas',
        'Terapéutico y adherente: cambiar de clase',
        'Media dosis: volver a la completa',
        'Cáncer con heparina: subir la dosis 20 a 25%'
      ]
    },
    {
      nombre: 'Enfermedad tromboembólica pulmonar crónica tras el TEP',
      color: '#5c2e2e',
      definicion: 'Complicación del TEP (ver la ficha de diagnóstico): síntomas persistentes con obstrucción vascular pulmonar residual y limitación al ejercicio por enfermedad vascular pulmonar, con o sin hipertensión pulmonar en reposo; con hipertensión pulmonar es la HP tromboembólica crónica, que se maneja en el tema de Hipertensión pulmonar.',
      fisiopatologia: 'No repite el mecanismo del TEP. Lo propio: alrededor de la mitad de los pacientes conserva defectos de perfusión, muchos sin síntomas, y la obstrucción no cambia a partir de los 3 meses, por eso esperar más solo retrasa el diagnóstico.',
      epidemiologia: 'Hasta la mitad de los pacientes tiene disnea o limitación funcional pese a 3 meses de anticoagulación. La forma con hipertensión pulmonar aparece en alrededor del 3% tras un TEP (1,6 a 3,2% en los estudios más grandes); la forma sin ella se cree al menos igual de frecuente.',
      factores_riesgo: [
        'Rasgos crónicos en la angio-TC del diagnóstico: membranas intravasculares, retracción o dilatación de la arteria pulmonar',
        'Arterias bronquiales dilatadas, hipertrofia del VD o aplanamiento septal',
        'Tres o más de esos rasgos se correlacionan con fuerza con la enfermedad crónica'
      ],
      clinica: 'Disnea y limitación funcional persistentes, por las que se pregunta en cada visita durante al menos un año (1 C-LD). Ansiedad y depresión, que pueden cribarse con cuestionarios (2a).',
      criterios_dx: 'Con disnea o limitación tras al menos 3 meses de anticoagulación, evaluación diagnóstica de enfermedad crónica (1 B-NR): ecocardiograma y gammagrafía de perfusión mejor que el ecocardiograma solo (2a B-NR), y ergoespirometría razonable para descartarla (2a). Sin síntomas y con baja sospecha, sin angio-TC ni gammagrafía de control (3: sin beneficio).',
      laboratorio: 'El NT-proBNP formó parte, con una escala clínica y el electrocardiograma, del algoritmo del estudio InShape II para identificar pronto la forma con hipertensión pulmonar.',
      imagen: 'Gammagrafía V/Q, cuyo valor predictivo negativo se acerca al 100%; el ecocardiograma solo no basta, porque un tercio de los pacientes con la forma con hipertensión pulmonar lo tenía normal.',
      complementarios: 'Prueba de marcha si sigue con síntomas a los 3 a 6 meses (2b); ergoespirometría.',
      dx_diferencial: 'Las otras causas de disnea y limitación tras el TEP; si se descarta la enfermedad crónica y persisten los síntomas, rehabilitación pulmonar.',
      tx_medico: 'Rehabilitación pulmonar si se descartó la enfermedad crónica y sigue con disnea o limitación tras 3 meses de anticoagulación (1 B-R). Derivación a un centro experto si tiene hipertensión pulmonar (1 C-LD), y puede beneficiar también sin ella (2a).',
      tx_farmacologico: 'Mantener la anticoagulación hasta completar la evaluación, salvo riesgo hemorrágico alto (1 B-NR).',
      tx_intervencionista: 'En el centro experto: endarterectomía o angioplastia con balón, según el tema de Hipertensión pulmonar.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Evaluar a los 3 meses del TEP: la mayoría de las formas con hipertensión pulmonar se diagnostican en los 4 primeros meses si se buscan.',
      pronostico: 'Buscarla de forma sistemática a los 3 meses acorta el tiempo hasta el diagnóstico.',
      algoritmo: [
        'Tras un TEP: preguntar por disnea y limitación en cada visita',
        'Síntomas a los 3 meses: ecocardiograma y gammagrafía de perfusión',
        'Mantener la anticoagulación durante la evaluación',
        'Enfermedad crónica con hipertensión pulmonar: centro experto',
        'Descartada con síntomas: rehabilitación pulmonar'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El TEP se vigila según su categoría: las primeras 24 a 72 horas son las de riesgo de deterioro, y el paciente puede pasar de una categoría a otra. La TVP y la trombosis superficial se tratan casi siempre de forma ambulatoria, y lo que importa es el seguimiento: la primera semana, los 3 meses y el primer año.',
    parametros: [
      'Presión arterial, presión media y frecuencia cardiaca',
      'Frecuencia respiratoria, saturación y oxígeno necesario',
      'Lactato, diuresis, creatinina y estado mental',
      'Troponina, BNP y función del VD',
      'Sangrado, sobre todo tras la trombólisis o con terapias por catéter',
      'Plaquetas con heparina'
    ],
    criterios_uci_general: 'Categorías D y E, y la C3 que necesita vigilancia estrecha; equipo de respuesta al TEP de la C a la E.',
    criterios_tips_general: 'Filtro de vena cava solo si no se puede anticoagular: recuperable mejor que permanente (1 B-R), retirarlo en cuanto se pueda (1 C-LD), con un programa de seguimiento (2a); nunca de rutina en el anticoagulado (3: daño A).',
    criterios_trasplante_general: 'ECMO venoarterial en el choque refractario (E2) si hay recursos (2a).',
    prevencion: 'Deambulación precoz tras el TEP (2a A). En viajes de 5 horas o más tras un TEP, medias de compresión (2a B-R), y si el TEP se debió a un viaje o a la inmovilidad y ya no se anticoagula, puede ser razonable una dosis única profiláctica de anticoagulante el día del viaje (2b). Consejo anticonceptivo a quien puede quedar embarazada (1 C-EO), y ante un sangrado uterino anómalo, tratarlo antes que suspender la anticoagulación (2a).'
  }
};

// Presentación
export const compCites = {
  'TEP agudo: sospecha y diagnóstico': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_farmacologico: [1], criterios_uci: [1], pronostico: [1]
  },
  'TEP agudo: estratificación del riesgo y lugar de tratamiento': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], tx_medico: [1, 2],
    tx_farmacologico: [1], criterios_uci: [1], seguimiento_hospitalario: [1], seguimiento_ambulatorio: [1],
    pronostico: [1]
  },
  'Anticoagulación de la TEV: fármaco y poblaciones especiales': {
    definicion: [1, 2], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1, 2],
    laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 2], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'TEP con insuficiencia cardiopulmonar: reperfusión y soporte': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1], tx_farmacologico: [1, 2],
    tx_intervencionista: [1, 2], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Trombosis venosa profunda de miembros inferiores': {
    definicion: [2], fisiopatologia: [1, 2], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [1],
    criterios_dx: [1], laboratorio: [1, 2], dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [2],
    tx_intervencionista: [2], seguimiento_ambulatorio: [2]
  },
  'TVP distal aislada y TEP subsegmentario o incidental': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [1, 2],
    criterios_dx: [2], laboratorio: [2], imagen: [2], dx_diferencial: [2], tx_medico: [2],
    tx_farmacologico: [2], seguimiento_ambulatorio: [2]
  },
  'Duración de la anticoagulación y fase extendida': {
    definicion: [1, 2], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 2], criterios_dx: [2],
    laboratorio: [1], imagen: [1], complementarios: [2], tx_farmacologico: [1, 2], seguimiento_ambulatorio: [1],
    pronostico: [2]
  },
  'Trombosis asociada al cáncer': {
    definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [2], clinica: [1], criterios_dx: [2],
    laboratorio: [1], tx_farmacologico: [1, 2], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Tromboembolia venosa en el embarazo y la lactancia': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1],
    imagen: [1], tx_medico: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Trombosis venosa superficial (tromboflebitis)': {
    definicion: [2, 3], fisiopatologia: [2, 3], epidemiologia: [2, 3], factores_riesgo: [2], clinica: [2],
    criterios_dx: [2, 3], imagen: [2, 3], dx_diferencial: [2], tx_medico: [2, 3], tx_farmacologico: [2, 3],
    tx_intervencionista: [3], seguimiento_ambulatorio: [3], pronostico: [2, 3]
  },
  'TEP recurrente pese a la anticoagulación': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1],
    imagen: [1], complementarios: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1]
  },
  'Enfermedad tromboembólica pulmonar crónica tras el TEP': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], tx_medico: [1],
    tx_farmacologico: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar ante la sospecha de TEV';
export const estigmas = [
  { s: 'Pierna hinchada y dolorosa a la palpación', p: 'TVP', desc: 'Suma 3 puntos en el Wells y es un criterio YEARS; en el TEP confirmado, si hay signos de TVP, la ecografía puede cambiar el manejo.' },
  { s: 'Disnea y dolor pleurítico con taquicardia', p: 'Sospecha de TEP', desc: 'Son los síntomas más frecuentes, pero inespecíficos: menos del 10% de los pacientes en quienes se sospecha tiene un TEP. Se estima la probabilidad clínica antes de pedir pruebas.' },
  { s: 'Hemoptisis', p: 'Criterio YEARS', desc: 'Suma en el Wells y en el YEARS, e invalida el PERC.' },
  { s: 'Hipotensión transitoria o que responde a líquidos', p: 'Categoría D1', desc: 'Insuficiencia cardiopulmonar incipiente: equipo de respuesta al TEP y valorar terapias avanzadas caso a caso.' },
  { s: 'Lactato alto, oliguria o confusión con presión normal', p: 'Choque normotenso (D2)', desc: 'Hipoperfusión sin hipotensión, con más mortalidad que la hipotensión sola; vasopresores o inotrópicos si hay choque.' },
  { s: 'Ingurgitación yugular, segundo ruido pulmonar fuerte, latido paraesternal', p: 'Sobrecarga del VD', desc: 'Signos de sobrecarga derecha; el ecocardiograma la cuantifica y es la imagen preferida para estratificar en las categorías C y D.' },
  { s: 'Cordón doloroso en una vena superficial por encima de la rodilla', p: 'Trombosis superficial', desc: 'Ecografía para descartar una TVP proximal y medir la distancia a la unión safenofemoral, que decide la anticoagulación.' }
];

export const escalaRefs = {
  'Wells para TEP (calculadora disponible)': [1],
  'Criterios PERC': [1],
  'Dímero D ajustado por edad y algoritmo YEARS': [1],
  'PESI y sPESI (calculadora disponible)': [1],
  'Criterios de Hestia': [1],
  'Categorías clínicas del TEP agudo de la AHA/ACC 2026 (calculadora disponible)': [1],
  'Disfunción del VD en el ecocardiograma': [1],
  'Factores de riesgo y duración de la anticoagulación (calculadora disponible)': [1, 2],
  'Trombosis venosa superficial: cuándo anticoagular (calculadora disponible)': [2, 3]
};

export const escalaCalc = {
  'Wells para TEP (calculadora disponible)': 'sospechaTep',
  'PESI y sPESI (calculadora disponible)': 'gravedadTep',
  'Categorías clínicas del TEP agudo de la AHA/ACC 2026 (calculadora disponible)': 'categoriaTep',
  'Factores de riesgo y duración de la anticoagulación (calculadora disponible)': 'duracionTev',
  'Trombosis venosa superficial: cuándo anticoagular (calculadora disponible)': 'trombosisSuperficial'
};

export const compGroups = [
  { title: 'Tromboembolia pulmonar', items: ['TEP agudo: sospecha y diagnóstico', 'TEP agudo: estratificación del riesgo y lugar de tratamiento', 'TEP con insuficiencia cardiopulmonar: reperfusión y soporte'] },
  { title: 'Trombosis venosa', items: ['Trombosis venosa profunda de miembros inferiores', 'TVP distal aislada y TEP subsegmentario o incidental', 'Trombosis venosa superficial (tromboflebitis)'] },
  { title: 'Tratamiento y poblaciones especiales', items: ['Anticoagulación de la TEV: fármaco y poblaciones especiales', 'Duración de la anticoagulación y fase extendida', 'Trombosis asociada al cáncer', 'Tromboembolia venosa en el embarazo y la lactancia'] },
  { title: 'Complicaciones', items: ['TEP recurrente pese a la anticoagulación', 'Enfermedad tromboembólica pulmonar crónica tras el TEP'] }
];

export const complicacionesIntro = 'Las fichas van en dos niveles. Las DIEZ primeras son la enfermedad, sus formas y su tratamiento, con los campos completos. Las DOS últimas son complicaciones: su definición dice de qué ficha dependen y su fisiopatología solo explica lo propio. La HP tromboembólica crónica establecida se trata en Hipertensión pulmonar, el choque obstructivo en Estado de choque, el estudio de trombofilia en Coagulación y trombofilias, y la trombosis de senos venosos en Enfermedad cerebrovascular.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_tips: 'Procedimientos y dispositivos',
  criterios_trasplante: 'Soporte avanzado',
  monitorizacionTitulo: 'Vigilancia en el hospital',
  prevencion: 'Prevención de la recurrencia'
};

export const diagnosticoIntro = 'Ante la sospecha de TEP no se empieza por la imagen: se empieza por la probabilidad clínica. Con probabilidad baja o intermedia, un dímero D por debajo del corte ajustado por edad, o del corte del YEARS, lo excluye sin radiación. Con probabilidad alta o dímero D elevado, angio-TC. Confirmado el TEP, todo gira alrededor de su categoría clínica.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y categorías' },
  { id: 'complicaciones', label: 'Formas, tratamiento y complicaciones' },
  { id: 'seguimiento', label: 'Vigilancia y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'ENFERMEDAD TROMBOEMBÓLICA VENOSA', color: '#355c7d', target: 'definicion' },
  branches: [
    { title: 'Sospecha de TEP', sub: 'Probabilidad y dímero D', color: '#3d5a73', target: 'diagnostico', leaves: [
      { title: 'Baja o intermedia', sub: 'Dímero D por edad o YEARS', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Alta', sub: 'Angio-TC', color: '#8a6a1f', target: 'diagnostico' }
    ] },
    { title: 'Categoría', sub: 'A a E', color: '#8c2e2e', target: 'clasificacion', leaves: [
      { title: 'A y B', sub: 'Directo, valorar alta', color: '#3f6b52', target: 'complicaciones' },
      { title: 'C', sub: 'Heparina, biomarcadores, VD', color: '#8a6a1f', target: 'complicaciones' },
      { title: 'D y E', sub: 'PERT y reperfusión', color: '#8c2e2e', target: 'complicaciones' }
    ] },
    { title: 'TVP', sub: 'Ecografía dúplex', color: '#4a3d73', target: 'complicaciones' },
    { title: 'Duración', sub: '3 meses y después', color: '#6b4a2e', target: 'clasificacion' },
    { title: 'Superficial', sub: 'Fondaparinux 45 días', color: '#2e6b6b', target: 'complicaciones' },
    { title: 'Seguimiento', sub: 'Semana 1, mes 3, año 1', color: '#5c2e2e', target: 'seguimiento' }
  ]
};

export const diagCites = { laboratorio: [1], no_invasivos: [1], imagen: [1] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1];
export const figurasDefinicion = [];
export const figurasClasificacion = ['categorias-tep'];

export const figuras = {
  'categorias-tep': {
    titulo: 'Categorías clínicas del TEP agudo y lo que se hace en cada una',
    fuente: 'Creager MA, et al. 2026 AHA/ACC Guideline for the Evaluation and Management of Acute Pulmonary Embolism in Adults. Circulation 2026;153, Figuras 2 y 3 y Tablas de recomendaciones 4.2.1 y 4.4.1.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Categoría</th><th>Qué la define</th><th>Qué se hace</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">A</td><td>Subclínico: incidental y asintomático</td><td>Anticoagulante directo (1); Hestia, PESI o sPESI (1); valorar el alta (2a)</td></tr>
            <tr><td class="figure-org">B1 / B2</td><td>Sintomático, gravedad baja; subsegmentario o no</td><td>Anticoagulante directo (1); valorar el alta con una herramienta de decisión (2a)</td></tr>
            <tr><td class="figure-org">C1 / C2 / C3</td><td>Gravedad elevada; VD y biomarcadores normales, uno alterado o ambos</td><td>Heparina de bajo peso molecular (1); biomarcador, lactato e imagen del VD (1); PERT (1); <span class="figure-tag fail">sin trombólisis hasta la C2</span></td></tr>
            <tr><td class="figure-org">D1 / D2</td><td>Hipotensión transitoria; choque normotenso</td><td>Heparina de bajo peso molecular y PERT (1); vasopresores en la D2 (1); <span class="figure-tag dys">terapia avanzada, 2b</span></td></tr>
            <tr><td class="figure-org">E1</td><td>Hipotensión persistente con choque cardiogénico</td><td>Heparina de bajo peso molecular y vasopresores (1); <span class="figure-tag">trombólisis, catéter, trombectomía o cirugía, 2a</span></td></tr>
            <tr><td class="figure-org">E2</td><td>Choque refractario o parada</td><td>Heparina de bajo peso molecular o no fraccionada (1); <span class="figure-tag">trombólisis sistémica o ECMO, 2a</span></td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">La categoría se elige por el <strong>indicador más grave</strong>, y se añade una <strong>"R"</strong> si hay compromiso respiratorio: saturación por debajo de 90% o frecuencia de 30 o más en la C, más de 6 L de oxígeno en la D, ventilación en la E. Y es dinámica: un C3 puede pasar a D en las primeras 24 a 72 horas, que es cuando más se deteriora.</div>`
  },
  'fases-tratamiento': {
    titulo: 'Las fases de la anticoagulación y lo que decide cada una',
    fuente: 'Stevens SM, et al. Chest 2021;160(6):e545-e608, recomendaciones 15 y 21 a 28. Creager MA, et al. Circulation 2026;153, sección 5.2 y Tabla 9.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Fase</th><th>Cuánto dura</th><th>Qué se da</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Inicio</td><td><span class="figure-tag">5 a 21 días</span></td><td>Apixabán 10 mg cada 12 h 7 días; rivaroxabán 15 mg cada 12 h 21 días; o al menos 5 días de parenteral antes de dabigatrán o edoxabán</td></tr>
            <tr><td class="figure-org">Tratamiento</td><td><span class="figure-tag">3 meses</span></td><td>Anticoagulante directo a dosis plena antes que antivitamina K (fuerte)</td></tr>
            <tr><td class="figure-org">Extendida</td><td><span class="figure-tag dys">sin fecha de fin</span></td><td>Sin factor o con uno persistente: directo, con media dosis de apixabán (2,5 mg cada 12 h) o rivaroxabán (10 mg al día)</td></tr>
            <tr><td class="figure-org">Parar</td><td><span class="figure-tag fail">a los 3 a 6 meses</span></td><td>Si el factor fue mayor y reversible; con uno menor, decisión compartida</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">La pregunta de los 3 meses no es "¿cómo está el trombo?" sino <strong>"¿qué lo provocó?"</strong>. Una cirugía larga se resolvió y el riesgo de recurrencia queda por debajo de 1% al año; sin causa, ronda el 30 a 40% a 10 años. Y la fase extendida se <strong>reevalúa cada año</strong>, porque el balance entre recurrencia y sangrado cambia.</div>`
  }
};
