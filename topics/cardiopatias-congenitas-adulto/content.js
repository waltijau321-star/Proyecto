// topics/cardiopatias-congenitas-adulto/content.js - Cardiopatías congénitas en el adulto.
// Último ítem del bloque II (Sistema Cardiovascular) del temario.
//
// FUENTE (índice de compCites, base 1):
//   [1] Guía ACC/AHA/HRS/ISACHD/SCAI 2025 de cardiopatías congénitas del adulto (Gurvitz, Circulation
//       2026;153:e115-e251), en Bibliografia/I. Sistema Cardiovascular/Enfermedad valvular,
//       pericárdica y miocárdica/Gurvitz-2025-ACC-AHA-ACHD-guideline.pdf, con su texto en txt/. Sustituye
//       a la AHA/ACC 2018. Su aviso de permisos es el estándar de la AHA (no copias, modificación ni
//       distribución del documento) y NO tiene cláusula contra IA ni minería de texto. Se parafrasea y
//       se cita; no se reproduce ninguna tabla entera.
//   La ESC 2020 (Baumgartner) está en la misma carpeta pero NO se usa: su licencia de Oxford
//   University Press prohíbe expresamente el uso con IA.
//
// Leído: secciones 2 (clasificación AP, tablas 4 y 5), 3.2 (cirugía no cardíaca, tabla 8), 3.5
// (cianosis), 3.6.1 (insuficiencia cardíaca), 3.7 (síndromes genéticos, tabla 9), 3.8 (embarazo,
// tabla 10), 4.1 (cortocircuitos y tabla 11), 4.1.1 (CIA, tablas 12 y 13), 4.1.2 (CIV), 4.1.5
// (conducto), 4.2.6 (coartación, tablas 24 y 25), 4.3.1 (Ebstein), 4.3.5 (Fallot, tablas 32 y 33),
// 4.4.1.1 (switch auricular), 4.4.5 (Fontan) y 4.4.6 (Eisenmenger, tabla 43).
//
// PASAJES QUE SOSTIENEN LAS CITAS MÁS DELICADAS (frase de la fuente):
//   - Clasificación: "Patients are classified according to the 'highest' relevant anatomic or
//     physiological feature"; ejemplo de la guía: coartación reparada asintomática y normotensa, IIA;
//     con disfunción ventricular moderada, IIC.
//   - Cortocircuito significativo: "Qp:Qs >=1.5, with associated chamber enlargement".
//   - HAP: "Mean pulmonary artery pressure by right heart catheterization >=20 mm Hg and a pulmonary
//     capillary wedge pressure <=15 mm Hg; and pulmonary vascular resistance >=2 Wood units" (tabla 5);
//     en 4.1, ">20 mm Hg ... PVR >2 Wood units". El tema escribe "más de 20" y "más de 2", como 4.1.
//   - Flebotomía: "hematocrit >65%, and hyperviscosity symptoms that persist despite adequate
//     rehydration and treatment of iron deficiency, phlebotomy may be considered" (2b); "prophylactic
//     phlebotomy is not recommended" (3: sin beneficio).
//   - Eisenmenger: "should not be routinely prescribed oral anticoagulation" (3: sin beneficio);
//     "closure of any intracardiac or vascular shunt should not be performed" (3: daño); "advised
//     against pregnancy" (3: daño).
//   - Fontan: "imaging and laboratory evaluation of the liver should be performed at least annually";
//     "either aspirin or anticoagulation is recommended" sin rasgos de alto riesgo.
//   - Coartación: "the target systolic blood pressure should be <130 mm Hg".
//
// LO QUE NO SE ESCRIBE PORQUE LA GUÍA NO LO TRAE:
//   - Los soplos y la exploración clásica de cada lesión: la guía no los describe (solo los signos
//     de hipertensión pulmonar de la tabla 13).
//   - Las indicaciones de profilaxis de endocarditis: la guía remite a otras guías.
//   - La prevalencia global de las cardiopatías congénitas: la guía no da la cifra.

export const meta = {
  id: 'cardiopatias-congenitas-adulto',
  titulo: 'Cardiopatías congénitas en el adulto',
  subtitulo: 'Sistema Cardiovascular',
  accent: '#2f5d7c'
};

export const definicionText = `<p style="margin:0 0 14px;">Los adultos con cardiopatía congénita son cada vez más, y su número seguirá creciendo durante décadas. Muchos se <strong>pierden del seguimiento</strong> entre la infancia y la edad adulta y vuelven cuando ya tienen síntomas o complicaciones. Cada paciente se describe con la <strong>clasificación anatómica y fisiológica (AP)</strong>, que junta la complejidad de la anatomía (I simple, II moderada, III compleja) con su estado clínico (estadio A a D). Esa clase decide dónde, cuándo y con qué intensidad se le atiende.</p>
<p style="margin:0;">Los problemas que el internista ve se repiten: <strong>arritmias</strong>, <strong>insuficiencia cardíaca</strong>, <strong>hipertensión pulmonar</strong>, <strong>cianosis</strong> con sus efectos en todo el cuerpo, <strong>muerte súbita</strong> y el riesgo del <strong>embarazo</strong> y de la cirugía no cardíaca.</p>`;

export const bibliografia = [
  'Gurvitz M, Krieger EV, Fuller S, Davis LL, Kittleson MM, Aboulhosn JA, et al. 2025 ACC/AHA/HRS/ISACHD/SCAI Guideline for the Management of Adults With Congenital Heart Disease: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2026;153(8):e115-e251. doi:10.1161/CIR.0000000000001402.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuándo pensar en ella',
      tituloB: 'Qué revisar en cada visita',
      compensada: 'En un adulto con una cardiopatía congénita conocida, operada o no, que dejó de ir a revisiones: muchos vuelven solo cuando aparecen los síntomas. Y en un adulto sin diagnóstico previo con dilatación de cavidades derechas, hipertensión pulmonar, embolia paradójica, cianosis o hipertensión arterial con gradiente de presión entre brazos y piernas. Los síndromes genéticos ayudan: el 22q11.2, el Down, el Turner, el Noonan o el Holt-Oram llevan cardiopatía con frecuencia.',
      descompensada: 'La anatomía y las cirugías previas, con sus secuelas; el estadio fisiológico (síntomas, clase NYHA, saturación en reposo, arritmias, función ventricular y valvular, cortocircuitos e hipertensión pulmonar); y los rasgos de alto riesgo de la tabla de cirugía no cardíaca: cianosis, anatomía compleja, fragilidad, insuficiencia cardíaca e hipertensión pulmonar. Más de un tercio de los mayores de 40 años tiene fragilidad y deterioro cognitivo.'
    },
    laboratorio: [
      { prueba: 'Saturación de oxígeno por pulsioximetría en reposo', utilidad: 'Hipoxemia con 92% o menos; grave con 85% o menos. Entre 86 y 92% es estadio C; 85% o menos, estadio D. La cianosis se ve con 5 g/dl o más de hemoglobina desaturada y puede faltar con anemia.' },
      { prueba: 'BNP o NT-proBNP', utilidad: 'Un valor de 2 veces el límite alto o más es estadio C. Señala peor pronóstico, y en el Fontan su medida seriada ayuda a detectar el deterioro.' },
      { prueba: 'Hierro (ferritina, saturación de transferrina) en la cardiopatía cianótica', utilidad: 'Cribado al menos anual: la eritrocitosis agota el hierro de la médula, y la ferropenia aparece aunque el hematocrito sea normal o alto. Tratarla mejora el ejercicio.' },
      { prueba: 'Hematocrito', utilidad: 'Más de 65% con síntomas de hiperviscosidad que persisten tras hidratar y corregir el hierro: puede considerarse la flebotomía. Al medir el INR en la cianosis hay que ajustar el anticoagulante del tubo.' },
      { prueba: 'Laboratorio hepático y hemograma en el Fontan', utilidad: 'Anual: hígado (fibrosis, cirrosis, carcinoma hepatocelular), plaquetas (la trombocitopenia sugiere hepatopatía), albúmina (enteropatía perdedora de proteínas) y función renal, mejor con cistatina C.' }
    ],
    no_invasivos: [
      { metodo: 'Clasificación AP (anatomía + estadio fisiológico)', interpretacion: 'Anatomía I simple, II moderada o III compleja; estadio A (sin síntomas ni secuelas) a D (hospitalización por insuficiencia cardíaca, Eisenmenger, NYHA III-IV, hipoxemia grave). Se clasifica por el rasgo más grave.', cutoff: 'Decide quién necesita equipo experto en la cirugía no cardíaca y en el embarazo' },
      { metodo: 'Prueba de esfuerzo cardiopulmonar', interpretacion: 'Muchos pacientes se dicen asintomáticos pese a una capacidad de ejercicio reducida en la medida objetiva; la capacidad de ejercicio se asocia al pronóstico. En la coartación, busca la hipertensión inducida por el ejercicio.', cutoff: 'Capacidad reducida para su diagnóstico: impide el estadio A' },
      { metodo: 'Presión arterial en brazos y piernas', interpretacion: 'En toda coartación, en cada visita, para cribar la hipertensión y la recoartación. La monitorización ambulatoria es razonable para diagnosticar la hipertensión y vigilar el tratamiento.', cutoff: 'Gradiente sistólico de más de 20 mm Hg: coartación significativa' }
    ],
    imagen: [
      { modalidad: 'Ecocardiograma transtorácico', hallazgos: 'La base del seguimiento: tamaño y función de ambos ventrículos, válvulas, cortocircuitos residuales y presión del ventrículo derecho. Signos de hipertensión pulmonar: VD y aurícula derecha dilatados, septo aplanado, velocidad de insuficiencia tricuspídea de más de 2,9 m/s, TAPSE de menos de 18 mm.' },
      { modalidad: 'RM cardíaca', hallazgos: 'Cuantifica volúmenes, función, regurgitación y el Qp:Qs sin radiación. En el Fallot reparado decide el reemplazo valvular pulmonar (fracción regurgitante, volúmenes del VD, fibrosis).' },
      { modalidad: 'Ecocardiograma transesofágico y TC cardíaca', hallazgos: 'En la CIA no reparada definen tamaño, bordes y conexiones de las venas pulmonares, que el transtorácico del adulto no ve completas. La TC decide si un tracto de salida nativo admite una válvula percutánea.' },
      { modalidad: 'Imagen de sección de la aorta (RM o TC)', hallazgos: 'En la coartación, nativa o reparada: gravedad, recoartación, aneurismas de raíz y aorta ascendente, pseudoaneurismas, disección y fractura del stent. Cociente del istmo de menos de 0,5 a 0,7 y colaterales indican significación.' },
      { modalidad: 'Imagen cerebral urgente en la cianosis', hallazgos: 'Ante un déficit neurológico nuevo o que empeora, o una cefalea nueva, para excluir el absceso cerebral y el ictus.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas contestan preguntas en orden. <strong>¿Cuánto riesgo tiene y dónde se atiende?</strong>: la clasificación AP. <strong>¿Cierro este defecto?</strong>: el cortocircuito y la resistencia vascular pulmonar. <strong>¿Qué hipertensión pulmonar tiene?</strong>: los cuatro subtipos de la tabla 11. <strong>¿La coartación es significativa?</strong>: el gradiente y la imagen. <strong>¿Cuándo cambio la válvula pulmonar del Fallot?</strong>: síntomas, volúmenes y función. <strong>¿Puede embarazarse?</strong>: las lesiones de alto riesgo.',
    escalas: [
      { nombre: 'Clasificación anatómica y fisiológica AP (calculadora disponible)', componentes: 'Tablas 4 y 5. Anatomía I simple (CIA ostium secundum, conducto, CIV, estenosis pulmonar), II moderada (coartación, Fallot, Ebstein, canal AV, válvula aórtica o mitral congénitas, seno venoso, switch arterial y otras) y III compleja (Fontan, ventrículo único, switch auricular o Rastelli, TGA congénitamente corregida, tronco, atresia pulmonar, cianótica no reparada).', formula: 'A: sin síntomas, secuelas, arritmias sostenidas, con ejercicio y presión pulmonar normales. B: arritmia sin cambios en 12 meses, disfunción valvular o ventricular leve, dilatación leve, dispositivo sin descargas, cortocircuito pequeño. C: BNP 2 veces o más el límite, cortocircuito significativo, saturación de 86 a 92%, valvulopatía o disfunción ventricular moderada, HAP de riesgo bajo, taquiarritmia tratada en 12 meses. D: hospitalización por insuficiencia cardíaca o endocarditis en 12 meses, Eisenmenger, NYHA III-IV, arritmias refractarias, saturación de 85% o menos, HAP de riesgo intermedio o alto.', interpretacion: 'Se clasifica por el rasgo más grave, y con varias lesiones manda la más compleja. El Fontan, el VD sistémico y el tronco nunca son estadio A. Una clase más alta tiene más mortalidad y más complicaciones en la cirugía y el embarazo.' },
      { nombre: 'Cierre de una CIA, una CIV o un conducto (calculadora disponible)', componentes: 'Recomendaciones de 4.1.1, 4.1.2 y 4.1.5. Cortocircuito significativo: Qp:Qs de 1,5 o más con dilatación de la cámara (VD en la CIA, VI en la CIV, cavidades izquierdas en el conducto). Resistencia vascular pulmonar (RVP) por cateterismo.', formula: 'RVP de 2 UW o menos: cerrar (1). Más de 2 y menos de 5: razonable (2a). De 5 a 8: solo si con tratamiento de la HAP baja a menos de 5 (2a en la CIA, 2b en la CIV y el conducto). Eisenmenger: no cerrar (3: daño), ni el conducto con RVP de más de 10.', interpretacion: 'Además, en la CIA: embolia paradójica (1) y no cerrar con enfermedad significativa del VI. En la CIV: insuficiencia aórtica progresiva (2a) o endocarditis reciente (2b); sin Qp:Qs de 1,5 y sin otra indicación, no cerrar (3: sin beneficio).' },
      { nombre: 'Hipertensión pulmonar asociada a cortocircuitos', componentes: 'Tabla 11. Hipertensión arterial pulmonar: presión media de más de 20 mm Hg, RVP de más de 2 UW y enclavamiento de 15 mm Hg o menos.', formula: 'A, síndrome de Eisenmenger: defecto grande, cianosis habitual. B, cortocircuito izquierda-derecha prevalente con RVP alta, sin llegar a Eisenmenger: defecto moderado a grande. C, defecto pequeño coincidente con RVP alta. D, defecto ya corregido con RVP alta.', interpretacion: 'En B, C y D el riesgo se estima con los modelos de 3 y 4 estratos y el tratamiento sigue al de la HAP idiopática. El cierre con HAP depende de la magnitud del cortocircuito y de cuánto ha avanzado la enfermedad vascular: con inversión del cortocircuito, cerrar es catastrófico.' },
      { nombre: 'Coartación significativa', componentes: 'Tabla 25.', formula: 'Gradiente de presión sistólica entre brazos y piernas de más de 20 mm Hg. Ecocardiografía con gradiente medio de más de 20 mm Hg y cola diastólica en la aorta descendente. Gradiente pico a pico de más de 20 mm Hg en el cateterismo. Cociente del istmo de menos de 0,5 a 0,7 o colaterales en la angiografía por RM o TC.', interpretacion: 'Los gradientes pueden ser menores con disfunción del VI, estenosis aórtica grave o muchas colaterales. Coartación significativa, nativa o reparada: stent percutáneo o cirugía (1). Hipertensión sin coartación significativa: tratamiento antihipertensivo, objetivo sistólico de menos de 130 mm Hg.' },
      { nombre: 'Reemplazo valvular pulmonar en el Fallot reparado (calculadora disponible)', componentes: 'Recomendaciones de 4.3.5 y figura 6. Disfunción valvular pulmonar: insuficiencia moderada (fracción regurgitante de 25% o más en la RM) o presión del VD de más de 2/3 de la sistémica por obstrucción.', formula: 'Con síntomas: reemplazo (1). Asintomático con 2 o más de: volumen telesistólico indexado del VD de más de 80 ml/m², volumen telediastólico del VD 2 veces o más el del VI, FEVD de 46% o menos, FEVI de 50% o menos, caída progresiva del ejercicio: reemplazo razonable (2a). Disfunción ventricular progresiva (2a).', interpretacion: 'Insuficiencia tricuspídea funcional progresiva con VD dilatado (2b), y taquiarritmia ventricular tratada con insuficiencia pulmonar moderada (2b). El reemplazo puede ser quirúrgico o percutáneo.' },
      { nombre: 'Riesgo de muerte súbita en el Fallot reparado', componentes: 'Tablas 32 y 33.', formula: 'Factores establecidos: QRS de 180 ms o más, disfunción moderada o mayor del VI o del VD, ventriculotomía previa, reparación tardía, taquicardia ventricular no sostenida sintomática, fragmentación del QRS y arritmia sostenida inducible en el estudio electrofisiológico.', interpretacion: 'Hay tres puntuaciones publicadas (PREVENTION-ACHD, Brompton y PACES). Con riesgo alto por marcadores clínicos o por puntuación, el DAI es razonable (2a); con riesgo moderado, el estudio electrofisiológico invasivo (2a).' },
      { nombre: 'Embarazo de alto riesgo', componentes: 'Tabla 10, adaptada de la clasificación modificada de la OMS.', formula: 'Lesiones: obstrucción izquierda grave y sintomática (estenosis mitral, subaórtica o aórtica), coartación grave nativa o recoartación, cardiopatía cianótica o Eisenmenger, Fontan, VD sistémico con función al menos moderadamente deprimida. Otros: NYHA III-IV, evento cardíaco en un embarazo previo, HAP, fracción de eyección de menos de 30%, aorta de más de 5 cm o con conectivopatía, válvula mecánica, arritmias ventriculares refractarias.', interpretacion: 'Aconsejar evitar el embarazo con anticoncepción eficaz (1), y en la embarazada de alto riesgo hablar de la opción de interrumpirlo (1). El riesgo también se estima con la OMS modificada y el CARPREG 2. Eisenmenger: no embarazarse (3: daño).' },
      { nombre: 'Tratamiento de la HAP en el síndrome de Eisenmenger', componentes: 'Recomendaciones de 4.4.6 y tabla 43. Para FEVI de más de 40%.', formula: 'Sintomático o con capacidad de ejercicio reducida: monoterapia inicial con un antagonista de la endotelina o un inhibidor de la fosfodiesterasa 5 (1). Si sigue sintomático: doble terapia con ambos (1). Riesgo alto o progresión rápida: prostaciclina inhalada o subcutánea (2b).', interpretacion: 'Riesgo alto: clase funcional OMS 3 o 4, caminata de 6 minutos de menos de 165 m, TAPSE de menos de 16 mm o NT-proBNP de más de 1400 pg/ml. Riociguat: sin recomendación por falta de datos. Sotatercept: sin datos en Eisenmenger.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Cardiopatía congénita del adulto',
      color: '#2f5d7c',
      definicion: 'Adulto con una malformación cardíaca presente desde el nacimiento, reparada, paliada o nunca intervenida. Se describe con la clasificación AP: la complejidad anatómica (I simple, II moderada, III compleja) y el estadio fisiológico (A a D), que se asigna por el rasgo más grave (ACC/AHA 2025).',
      fisiopatologia: 'Los cortocircuitos izquierda-derecha sobrecargan de volumen las cámaras y los vasos que reciben el flujo; si la resistencia pulmonar sube hasta invertirlos, aparece la cianosis. Las obstrucciones sobrecargan de presión. Con los años se suman las secuelas de las cirugías, las cicatrices que generan arritmias y la disfunción del ventrículo, sobre todo cuando el que sostiene la circulación sistémica es el derecho o un ventrículo único (ACC/AHA 2025).',
      epidemiologia: 'El número de adultos sigue creciendo y lo hará durante décadas. Una gran parte se pierde del seguimiento antes de llegar a la edad adulta, y solo una pequeña fracción se atiende en un centro especializado. La muerte súbita causa hasta 25% de la mortalidad, con un riesgo de 25 a 100 veces el de la población general. Más de un tercio de los mayores de 40 años tiene fragilidad y deterioro cognitivo (ACC/AHA 2025).',
      factores_riesgo: [
        'Síndrome 22q11.2: 60 a 80% con cardiopatía (conotruncal en 70%)',
        'Síndrome de Down: 40 a 50%, sobre todo canal AV, CIA, CIV y Fallot',
        'Síndrome de Noonan: 80%, estenosis pulmonar y CIA',
        'Síndrome de Turner: 30%, aorta bicúspide y coartación',
        'Síndrome de Holt-Oram: 75%, CIA y CIV',
        'Un progenitor con cardiopatía congénita: más riesgo en los hijos'
      ],
      clinica: 'Muchos se dicen asintomáticos pese a una capacidad de ejercicio objetivamente reducida. Lo que lleva a consultar: intolerancia al esfuerzo, insuficiencia cardíaca, palpitaciones por arritmias auriculares o ventriculares, cianosis, embolia paradójica y síntomas de hipertensión pulmonar (disnea, fatiga, presíncope, congestión derecha). Las arritmias pueden ser a la vez causa y consecuencia del deterioro hemodinámico (ACC/AHA 2025).',
      criterios_dx: 'El diagnóstico anatómico se confirma con imagen y se codifica con la nomenclatura internacional. Para decidir el seguimiento y los procedimientos se asigna la clase AP: la anatomía más compleja y el estadio del rasgo fisiológico más grave (por ejemplo, una coartación reparada sin síntomas y normotensa es IIA; con disfunción ventricular moderada, IIC) (ACC/AHA 2025).',
      laboratorio: 'Saturación en reposo (hipoxemia con 92% o menos, grave con 85% o menos), BNP o NT-proBNP (2 veces el límite alto o más es estadio C), y en la cianosis, hierro al menos una vez al año. Con hipertensión pulmonar, cateterismo derecho: presión media de más de 20 mm Hg, RVP de más de 2 UW y enclavamiento de 15 mm Hg o menos (ACC/AHA 2025).',
      imagen: 'Ecocardiograma transtorácico en el seguimiento, con la periodicidad que marca el estadio. RM cardíaca para cuantificar volúmenes, función, regurgitación y cortocircuitos sin radiación; TC o transesofágico cuando hace falta definir anatomía (ACC/AHA 2025).',
      complementarios: 'Prueba de esfuerzo cardiopulmonar para medir la capacidad real. Cribado del síndrome 22q11.2 en las lesiones conotruncales (2a) y consejo genético antes de buscar un embarazo (2a). Ecocardiograma fetal si cualquiera de los progenitores tiene cardiopatía congénita (1) (ACC/AHA 2025).',
      dx_diferencial: 'Un adulto de 80 años con una CIA pequeña e insuficiencia cardíaca con fracción preservada, enfermedad renal, diabetes y estenosis aórtica se sigue por las guías de esas enfermedades adquiridas, no por la clase AP de su CIA, aunque hay que tener presente la carga hemodinámica del defecto (ACC/AHA 2025).',
      tx_medico: 'Seguimiento de por vida en un programa de cardiopatías congénitas del adulto, con educación estructurada para la transición desde la pediatría (1) y políticas que reduzcan la pérdida del seguimiento (1). Antes de un procedimiento no cardíaco, consultar al cardiólogo especializado (1). Consejería anticonceptiva y preconcepcional para todos en edad fértil (1) (ACC/AHA 2025).',
      tx_farmacologico: 'Insuficiencia cardíaca con disfunción sistólica del VI sistémico y circulación biventricular: el tratamiento médico de la insuficiencia cardíaca es razonable (2a); el sacubitrilo-valsartán y los iSGLT2 se toleran bien. Los anticonceptivos con estrógenos pueden ser dañinos con alto riesgo trombótico (3: daño) (ACC/AHA 2025).',
      tx_intervencionista: 'Resincronización (2a) y DAI de prevención primaria (2a) en la insuficiencia cardíaca con VI sistémico y circulación biventricular que cumple los criterios habituales. Las intervenciones propias de cada lesión las hace un equipo con experiencia en cardiopatías congénitas (ACC/AHA 2025).',
      criterios_uci: 'Cirugía no cardíaca: tras el procedimiento, cuidado junto con el cardiólogo especializado en las clases IC-D, IIB-D y IIIA-D (1), y anestesia por un anestesiólogo con experiencia en IC-D, IIC-D y IIIA-D (1). Más riesgo con cianosis, anatomía compleja, fragilidad, insuficiencia cardíaca, hipertensión pulmonar, cirugía respiratoria o neurológica, y urgencias (ACC/AHA 2025).',
      criterios_tips: 'En la cianosis: filtros de aire en las vías venosas para evitar la embolia paradójica, y ajustar el anticoagulante del tubo de las pruebas de coagulación. Revisar el acceso venoso y arterial (la anatomía puede ser anómala), la bradiarritmia, la profilaxis de endocarditis y de trombosis venosa, y la anticoagulación periprocedimiento (ACC/AHA 2025).',
      criterios_trasplante: 'La insuficiencia cardíaca es una causa importante de morbimortalidad y de muerte súbita. En el VD sistémico que no responde y en el fracaso del Fontan, derivar a un programa de insuficiencia cardíaca y trasplante con experiencia en cardiopatías congénitas (1) (ACC/AHA 2025).',
      seguimiento_ambulatorio: 'Intervalos según el estadio fisiológico; en la CIA, por ejemplo, el cardiólogo cada 36 a 60 meses en el estadio A, 12 a 24 en el B, 6 a 12 en el C y 3 a 6 en el D. Los intervalos son orientativos, no recomendaciones de clase, y se adaptan al paciente (ACC/AHA 2025).',
      pronostico: 'Una clase AP más alta se asocia a más mortalidad a corto y largo plazo, y el estadio añade valor pronóstico a la anatomía. El NT-proBNP, la hospitalización por insuficiencia cardíaca y la endocarditis reciente identifican peor pronóstico (ACC/AHA 2025).',
      algoritmo: [
        'Adulto con cardiopatía congénita: anatomía, cirugías y secuelas',
        'Clase AP: anatomía más compleja y rasgo fisiológico más grave',
        'Saturación, BNP, ecocardiograma, RM y prueba de esfuerzo',
        'Buscar hipertensión pulmonar, arritmias y disfunción ventricular',
        'Seguimiento de por vida, con la frecuencia del estadio',
        'Cirugía no cardíaca y embarazo: equipo experto según la clase'
      ]
    },
    {
      nombre: 'Comunicación interauricular',
      color: '#3d6b8c',
      definicion: 'Defecto del tabique interauricular. Por su localización: ostium secundum (80%), ostium primum (15%, que es un canal AV parcial), seno venoso superior (5%) o inferior (menos de 1%) y seno coronario sin techo (1%). La lesión asociada más común es el drenaje venoso pulmonar anómalo parcial (ACC/AHA 2025).',
      fisiopatologia: 'El cortocircuito izquierda-derecha dilata las cavidades derechas y puede llevar a disfunción del VD. Una minoría desarrolla hipertensión arterial pulmonar, cortocircuito derecha-izquierda o embolia paradójica. Con enfermedad del VI y presión auricular izquierda alta, el defecto sirve de válvula de escape (ACC/AHA 2025).',
      epidemiologia: 'La ostium secundum es el 80% de las CIA aisladas. Las arritmias auriculares son más frecuentes cuando se cierra tarde en la vida (ACC/AHA 2025).',
      factores_riesgo: [
        'Cierre tardío: más arritmias auriculares',
        'Síndrome de Down, Holt-Oram, Noonan o Klinefelter',
        'Trombofilia, cáncer, enfermedad renal o conectivopatía: más embolia paradójica'
      ],
      clinica: 'Puede no dar síntomas en reposo aunque haya hipertensión pulmonar oculta, que a veces solo se ve como desaturación con el ejercicio. Con el tiempo: dilatación derecha, arritmias auriculares, embolia paradójica y signos de hipertensión pulmonar (segundo ruido acentuado, ingurgitación yugular, edema) (ACC/AHA 2025).',
      criterios_dx: 'Defecto confirmado por imagen. Toda CIA no reparada se evalúa en busca de hipertensión arterial pulmonar (1): historia, exploración, prueba de esfuerzo, ECG y ecocardiograma, y si se sospecha, cateterismo. Es significativa con Qp:Qs de 1,5 o más y dilatación del VD (ACC/AHA 2025).',
      laboratorio: 'BNP o NT-proBNP elevados sugieren hipertensión pulmonar. El cateterismo la confirma: presión media de más de 20 mm Hg, RVP de más de 2 UW y enclavamiento de 15 mm Hg o menos (ACC/AHA 2025).',
      imagen: 'RM, ecocardiograma transesofágico o TC para definir tamaño, morfología, bordes y conexiones venosas pulmonares (1): el transtorácico del adulto no ve completo el tabique ni las venas. La RM además cuantifica el cortocircuito sin radiación (ACC/AHA 2025).',
      complementarios: 'Prueba de oclusión con balón antes del cierre, de utilidad incierta (2b): sobreestima la presión de enclavamiento. Estudio electrofisiológico previo al cierre si hay arritmias auriculares (ACC/AHA 2025).',
      tx_farmacologico: 'Con hipertensión arterial pulmonar: estratificación del riesgo y tratamiento dirigido junto con especialistas en hipertensión pulmonar (1). Con RVP de 5 a 8 UW, el tratamiento puede bajarla a menos de 5 y permitir el cierre («tratar y reparar»), y suele mantenerse después (ACC/AHA 2025).',
      tx_intervencionista: 'Cierre con Qp:Qs de 1,5 o más, VD dilatado, RVP de 2 UW o menos y sin enfermedad significativa del VI (1), y con embolia paradójica (1). Con RVP de más de 2 y menos de 5, razonable (2a). En la ostium secundum aislada se prefiere el percutáneo (1). Con Eisenmenger, no cerrar (3: daño) (ACC/AHA 2025).',
      criterios_tips: 'Enfermedad significativa del VI (presión auricular izquierda crónica de 15 mm Hg o más): cerrar sin fenestración puede empeorar los síntomas. Con hipertensión pulmonar e indicación de cierre, puede considerarse el cierre fenestrado (2b). El seno venoso superior puede cerrarse por vía percutánea si es técnicamente posible (2b) (ACC/AHA 2025).',
      seguimiento_ambulatorio: 'Cardiólogo, ECG y ecocardiograma cada 36 a 60 meses en el estadio A y cada 12 a 24 en el B. En el C y el D, ECG y ecocardiograma cada 12 meses, y el cardiólogo cada 6 a 12 (C) o 3 a 6 meses (D) (ACC/AHA 2025).',
      pronostico: 'El cierre mejora la capacidad funcional y reduce la morbimortalidad, sobre todo a partir de los 40 años. El cierre percutáneo tiene menos mortalidad, menos complicaciones y estancias más cortas que el quirúrgico (ACC/AHA 2025).',
      algoritmo: [
        'VD dilatado o embolia paradójica en un adulto',
        'Transesofágico, RM o TC: tipo, bordes y venas pulmonares',
        'Buscar HAP; si se sospecha, cateterismo con RVP',
        'Qp:Qs 1,5 o más, VD dilatado y RVP de 2 UW o menos: cerrar',
        'RVP de 5 a 8: tratar la HAP y reevaluar; Eisenmenger, no cerrar'
      ]
    },
    {
      nombre: 'Comunicación interventricular',
      color: '#4a6f99',
      definicion: 'Defecto del tabique interventricular. En el adulto: defectos pequeños restrictivos de presión y volumen, con gradiente de más de 64 mm Hg y cortocircuito pequeño; moderados restrictivos de presión pero no de volumen (Qp:Qs de 1,5 a menos de 2); grandes no restrictivos, que suelen acabar en Eisenmenger; y defectos ya cerrados con fugas (ACC/AHA 2025).',
      fisiopatologia: 'Según el tamaño del cortocircuito y la relación de resistencias, sobrecarga de volumen al corazón izquierdo, con dilatación progresiva y luego disfunción del VI. Las CIV de salida o perimembranosas pueden dejar prolapsar la cúspide coronaria derecha y causar insuficiencia aórtica o un aneurisma del seno de Valsalva (ACC/AHA 2025).',
      epidemiologia: 'Es la cardiopatía congénita más frecuente después de las de la válvula aórtica. La mayoría de las CIV no reparadas del adulto son restrictivas, sin sobrecarga del VI (ACC/AHA 2025).',
      factores_riesgo: [
        'Defecto grande no restrictivo: Eisenmenger',
        'CIV de salida o perimembranosa: insuficiencia aórtica',
        'Defecto residual o no reparado: endocarditis',
        'Síndrome de Down o 22q11.2'
      ],
      clinica: 'Los defectos pequeños no dan síntomas. Los moderados pueden llevar a dilatación del VI o hipertensión pulmonar. La endocarditis no es rara y, en los restrictivos, puede afectar la tricúspide y dar émbolos sépticos pulmonares (ACC/AHA 2025).',
      criterios_dx: 'Defecto confirmado por ecocardiograma, que define tamaño, localización y lesiones asociadas. Toda CIV no reparada se evalúa en busca de hipertensión pulmonar (1), confirmada con cateterismo. En la perimembranosa que se va a reparar, descartar obstrucción del tracto de salida del VD o VD de doble cámara (1) (ACC/AHA 2025).',
      laboratorio: 'Cateterismo para confirmar la hipertensión pulmonar y medir la RVP, que decide el cierre; la utilidad de las pruebas de vasorreactividad es controvertida (ACC/AHA 2025).',
      imagen: 'Ecocardiograma transtorácico y, si hace falta, transesofágico: tamaño, localización, prolapso o aneurisma del seno de Valsalva, insuficiencia aórtica y VD de doble cámara; orienta entre cierre quirúrgico y percutáneo (ACC/AHA 2025).',
      tx_farmacologico: 'Con hipertensión pulmonar, seguimiento por especialistas en cardiopatías congénitas e hipertensión pulmonar (1). Con RVP de 5 a 8 UW, al menos 3 meses de tratamiento de la HAP antes de pensar en el cierre, y continuarlo después (ACC/AHA 2025).',
      tx_intervencionista: 'Cierre con Qp:Qs de 1,5 o más, VI dilatado y RVP de 2 UW o menos (1); con RVP de más de 2 y menos de 5 (2a); con insuficiencia aórtica progresiva moderada o mayor (2a); tras una endocarditis reciente (2b). Sin Qp:Qs de 1,5 ni otra indicación, no cerrar (3: sin beneficio); con Eisenmenger, tampoco (3: daño) (ACC/AHA 2025).',
      criterios_tips: 'Prevenir la endocarditis no es indicación de cierre si nunca la hubo. La CIV perimembranosa cerrada por vía percutánea tiene riesgo de bloqueo AV completo. Con RVP de más de 10 UW, la cirugía con circulación extracorpórea tiene un riesgo prohibitivo (ACC/AHA 2025).',
      seguimiento_ambulatorio: 'En la CIV restrictiva sin complicaciones, revisión cada 3 a 5 años. Tras el cierre, vigilancia periódica de la hipertensión pulmonar tardía y de los trastornos de la conducción (ACC/AHA 2025).',
      pronostico: 'La supervivencia con CIV restrictiva es excelente, aunque no igual a la de la población general, por las intervenciones y la endocarditis (ACC/AHA 2025).',
      algoritmo: [
        'CIV en el ecocardiograma: tamaño, localización y válvula aórtica',
        'Buscar HAP; cateterismo con RVP',
        'Qp:Qs 1,5 o más, VI dilatado y RVP de 2 UW o menos: cerrar',
        'Insuficiencia aórtica progresiva o endocarditis: valorar cierre',
        'Restrictiva sin sobrecarga: no cerrar, revisar cada 3 a 5 años'
      ]
    },
    {
      nombre: 'Conducto arterioso persistente',
      color: '#5a7fa3',
      definicion: 'Persistencia en el adulto del conducto fetal que une la aorta descendente con la arteria pulmonar principal; puede ser aislado o acompañar a otras lesiones (ACC/AHA 2025).',
      fisiopatologia: 'Su efecto depende del cortocircuito hacia la pulmonar, que depende del tamaño, la forma y la relación de resistencias. Los grandes sobrecargan de volumen el corazón izquierdo y causan hipertensión pulmonar por hiperflujo (ACC/AHA 2025).',
      epidemiologia: 'Aparece en 0,3 a 0,8% de los recién nacidos a término, quizá más en mujeres. Muchos se cierran en la infancia y algunos siguen abiertos en la edad adulta (ACC/AHA 2025).',
      clinica: 'Los pequeños pueden no oírse y no dar dilatación ni hipertensión pulmonar. Los grandes dilatan las cavidades izquierdas y pueden dar hipertensión pulmonar y, al final, Eisenmenger (ACC/AHA 2025).',
      criterios_dx: 'Conducto confirmado por imagen. Se evalúa la hipertensión pulmonar en todo conducto no reparado (1) y la función y el tamaño de las cavidades izquierdas por ecocardiograma o RM (1) (ACC/AHA 2025).',
      laboratorio: 'Con hipertensión pulmonar, cateterismo; la oclusión de prueba con balón puede servir para cuantificar bien la RVP y elegir candidatos al cierre (2a) (ACC/AHA 2025).',
      imagen: 'Ecocardiograma o RM para el tamaño de las cavidades izquierdas y la función del VI (ACC/AHA 2025).',
      tx_farmacologico: 'Con hipertensión pulmonar, manejo por especialistas en cardiopatías congénitas y en hipertensión pulmonar (1); con RVP de 5 a 8 UW, el tratamiento puede bajarla y abrir la puerta al cierre (ACC/AHA 2025).',
      tx_intervencionista: 'Cierre con dilatación izquierda atribuible al conducto, cortocircuito neto izquierda-derecha y RVP de 2 UW o menos (1); con RVP de más de 2 y menos de 5 (2a); con RVP de 5 a 8 que baja a menos de 5 con tratamiento (2b). Con Eisenmenger o RVP de más de 10 UW, no cerrar (3: daño) (ACC/AHA 2025).',
      criterios_tips: 'Adulto asintomático sin dilatación de la aurícula ni del ventrículo izquierdos y sin endarteritis previa: cerrar no aporta beneficio (3: sin beneficio) (ACC/AHA 2025).',
      seguimiento_ambulatorio: 'Cardiólogo, ECG y ecocardiograma cada 36 a 60 meses en el estadio A y cada 12 a 60 en el B. En el C y el D, ECG y ecocardiograma cada 12 meses, y el cardiólogo cada 6 a 12 (C) o 3 a 6 meses (D) (ACC/AHA 2025).',
      algoritmo: [
        'Conducto en el adulto: tamaño de cavidades izquierdas y HAP',
        'Dilatación izquierda, cortocircuito neto y RVP de 2 UW o menos: cerrar',
        'RVP de 5 a 8: tratar la HAP y reevaluar',
        'Sin dilatación ni endarteritis: no cerrar',
        'Eisenmenger o RVP de más de 10: no cerrar'
      ]
    },
    {
      nombre: 'Coartación de aorta',
      color: '#8c3a34',
      definicion: 'Estenosis del istmo aórtico, a veces con hipoplasia del arco, aorta bicúspide, enfermedad del tracto de salida del VI (estenosis subaórtica) o del tracto de entrada (estenosis mitral o supravalvular, válvula mitral en paracaídas) (ACC/AHA 2025).',
      fisiopatologia: 'Las lesiones anatómicas sobrecargan de presión el VI, que se remodela (hipertrofia, fibrosis, peor relajación y contractilidad). A eso se suman la disfunción endotelial, la reactividad anómala del músculo liso y la hiperactividad simpática, que endurecen la aorta y agravan el remodelado (ACC/AHA 2025).',
      epidemiologia: 'Es anatomía de complejidad moderada (II). Se asocia a enfermedad coronaria prematura, más riesgo de ictus y, en series de pacientes mayores e hipertensos, a más aneurismas intracraneales (ACC/AHA 2025).',
      factores_riesgo: [
        'Hipertensión arterial, frecuente y a veces solo ambulatoria o con el ejercicio',
        'Aorta bicúspide y obstrucción del tracto de salida del VI',
        'Síndrome de Turner',
        'Factores de riesgo aterosclerótico, muy prevalentes en esta población'
      ],
      clinica: 'Hipertensión arterial con gradiente de presión entre brazos y piernas. El remodelado del VI empieza con disfunción diastólica y sistólica asintomática y puede llegar a insuficiencia cardíaca (sobre todo con fracción preservada), hipertensión pulmonar y fibrilación auricular. Angina o disnea de esfuerzo por enfermedad coronaria (ACC/AHA 2025).',
      criterios_dx: 'Coartación significativa: gradiente sistólico entre brazos y piernas de más de 20 mm Hg, gradiente medio en el Doppler de más de 20 mm Hg con cola diastólica en la aorta descendente, gradiente pico a pico de más de 20 mm Hg en el cateterismo, o cociente del istmo de menos de 0,5 a 0,7 o colaterales en la angiografía (ACC/AHA 2025).',
      laboratorio: 'No hay un marcador propio: el diagnóstico es de presión e imagen. Los gradientes pueden ser menores con disfunción del VI, estenosis aórtica grave o muchas colaterales, y en la coartación reparada el Doppler puede sobreestimarlos (ACC/AHA 2025).',
      imagen: 'Imagen de sección (RM o TC) en la coartación no reparada para medir la gravedad y la anatomía de la aorta torácica (1), y de forma periódica en la reparada para cribar recoartación, aneurismas, pseudoaneurismas, disección y fractura del stent (1). Cribado de aneurismas intracraneales con angio-RM o angio-TC (2b) (ACC/AHA 2025).',
      complementarios: 'Presión arterial en brazos y piernas en cada visita (1); monitorización ambulatoria para diagnosticar la hipertensión y vigilar el tratamiento (2a); prueba de esfuerzo para la hipertensión del ejercicio (2a); estudio de enfermedad coronaria si hay síntomas de esfuerzo (2a) (ACC/AHA 2025).',
      tx_farmacologico: 'Con hipertensión sin coartación significativa, tratamiento antihipertensivo según las guías para mantener controlada la presión en reposo y ambulatoria (1), de forma intensiva y con objetivo sistólico de menos de 130 mm Hg (ACC/AHA 2025).',
      tx_intervencionista: 'Stent percutáneo o cirugía en la coartación anatómica y hemodinámicamente significativa, nativa o reparada, para evitar la disfunción irreversible del VI (1). La técnica se elige según la anatomía, el riesgo y la experiencia del centro, y la hacen operadores con experiencia en cardiopatías congénitas (ACC/AHA 2025).',
      criterios_tips: 'La presión en consulta puede subestimar la sistólica: de ahí la ambulatoria y la de esfuerzo. La coartación grave nativa o la recoartación son lesiones de alto riesgo en el embarazo (ACC/AHA 2025).',
      seguimiento_ambulatorio: 'Cardiólogo, ECG y ecocardiograma cada 24 meses en los estadios A y B, cada 12 en el C, y el cardiólogo y el ECG cada 6 meses en el D (ACC/AHA 2025).',
      pronostico: 'Aun reparada, la coartación deja una vasculopatía que favorece la hipertensión, la insuficiencia cardíaca, la enfermedad coronaria prematura y el ictus, de ahí el seguimiento de por vida (ACC/AHA 2025).',
      algoritmo: [
        'Hipertensión en un joven: presión en brazos y piernas',
        'Gradiente de más de 20 mm Hg: RM o TC de la aorta',
        'Coartación significativa: stent o cirugía',
        'Sin coartación significativa: antihipertensivo, sistólica de menos de 130',
        'De por vida: imagen periódica, MAPA y prueba de esfuerzo'
      ]
    },
    {
      nombre: 'Tetralogía de Fallot reparada',
      color: '#7a3b6b',
      definicion: 'Adulto operado de tetralogía de Fallot en la infancia. Al menos 15% de quienes nacen con Fallot tiene atresia pulmonar y necesita un conducto del VD a la pulmonar que hay que recambiar con los años. Las recomendaciones son para la tetralogía reparada; la no reparada en el adulto es rara (ACC/AHA 2025).',
      fisiopatologia: 'La secuela más común es la disfunción del tracto de salida del VD: insuficiencia pulmonar, estenosis o las dos. La infundibulotomía y el parche transanular dejan zonas discinéticas con cicatriz. La insuficiencia pulmonar dilata el VD y puede deprimirlo. Las cicatrices sobre una miocardiopatía dan taquicardia ventricular monomorfa y muerte súbita (ACC/AHA 2025).',
      epidemiologia: 'Es una de las cardiopatías congénitas más frecuentes. Hasta 20% de los adultos tiene disfunción del VI. La muerte súbita ocurre en 1,5 por 1000 pacientes-año, con un riesgo bajo en la infancia que se acelera en la tercera y cuarta décadas (ACC/AHA 2025).',
      factores_riesgo: [
        'QRS de 180 ms o más',
        'Disfunción moderada o mayor del VI o del VD',
        'Ventriculotomía previa y reparación tardía',
        'Taquicardia ventricular no sostenida sintomática',
        'Fragmentación del QRS',
        'Arritmia ventricular sostenida inducible'
      ],
      clinica: 'Intolerancia al esfuerzo y síntomas derechos por la insuficiencia pulmonar y el VD dilatado. Palpitaciones por flutter auricular (alrededor de la atriotomía o del anillo tricuspídeo), fibrilación auricular, que se asocia a menos supervivencia, y taquicardia ventricular. Otras secuelas: CIV residual, insuficiencia tricuspídea y dilatación de la raíz aórtica (ACC/AHA 2025).',
      criterios_dx: 'Ecocardiograma para la función de las válvulas pulmonar y tricúspide, el tamaño auricular, el tamaño y la función ventriculares, las CIV residuales y la presión del VD (1). Con secuelas, RM para cuantificar la insuficiencia pulmonar, los volúmenes, el flujo de las ramas, los cortocircuitos y la fibrosis (1). Insuficiencia pulmonar moderada: fracción regurgitante de 25% o más (ACC/AHA 2025).',
      laboratorio: 'Cateterismo con angiografía cuando los datos no invasivos no bastan ante arritmia, insuficiencia cardíaca, disfunción inexplicada, sospecha de hipertensión pulmonar o cianosis (2a). Estudio electrofisiológico invasivo en el riesgo moderado de taquicardia ventricular o muerte súbita (2a) (ACC/AHA 2025).',
      imagen: 'RM con gadolinio y TC para caracterizar el sustrato de la taquicardia ventricular (2b). Antes de una válvula percutánea en el tracto nativo, TC para ver si es adecuado (1), y antes de un stent o una válvula con balón, valorar la compresión coronaria (1) (ACC/AHA 2025).',
      tx_intervencionista: 'Reemplazo valvular pulmonar, quirúrgico o percutáneo: con síntomas y disfunción valvular moderada o mayor (1); asintomático con 2 de los 5 criterios de remodelado o función (2a); con disfunción ventricular progresiva (2a). DAI con riesgo alto de muerte súbita (2a), y ablación coadyuvante si el DAI trata una taquicardia monomorfa (2a) (ACC/AHA 2025).',
      criterios_tips: 'Hay muchas descargas inapropiadas con los DAI de prevención primaria en el Fallot. En casos escogidos con taquicardia monomorfa bien tolerada y un istmo anatómico definido, la ablación sola puede sustituir al DAI en un centro experto (2b) (ACC/AHA 2025).',
      seguimiento_ambulatorio: 'Vigilancia de por vida con ecocardiograma y RM: volúmenes y función del VD y del VI, insuficiencia pulmonar y tricuspídea, raíz aórtica, QRS y capacidad de ejercicio, para no llegar tarde al reemplazo valvular (ACC/AHA 2025).',
      pronostico: 'El riesgo de arritmia ventricular y muerte súbita es dinámico y crece con la edad. El reemplazo valvular a tiempo, en el asintomático con remodelado, busca bajar las arritmias y la muerte (ACC/AHA 2025).',
      algoritmo: [
        'Fallot reparado: ecocardiograma y, con secuelas, RM',
        'Disfunción valvular pulmonar moderada: ¿síntomas?',
        'Sintomático: reemplazo valvular pulmonar',
        'Asintomático con 2 de 5 criterios: reemplazo razonable',
        'Estratificar la muerte súbita: QRS, función, puntuaciones; DAI si riesgo alto'
      ]
    },
    {
      nombre: 'Anomalía de Ebstein',
      color: '#5b6b2f',
      definicion: 'Malformación de la válvula tricúspide que hoy se entiende como una miocardiopatía propia del VD, que puede extenderse al VI. Puede acompañarse de CIA, CIV y estenosis pulmonar; un foramen oval permeable puede cambiar mucho la fisiología (ACC/AHA 2025).',
      fisiopatologia: 'La insuficiencia tricuspídea y la miocardiopatía del VD reducen el gasto. Con un defecto auricular, la presión derecha puede invertir el cortocircuito y dar cianosis y embolia paradójica. Las vías accesorias, a veces múltiples, son frecuentes (ACC/AHA 2025).',
      epidemiologia: 'Es poco frecuente: alrededor de 1 por 1000 nacidos vivos en las series actuales (ACC/AHA 2025).',
      factores_riesgo: [
        'Vías accesorias múltiples o de alto riesgo: muerte súbita',
        'CIA o foramen oval: cianosis y embolia paradójica',
        'Disfunción grave del VD'
      ],
      clinica: 'Insuficiencia cardíaca, caída de la capacidad de ejercicio, cianosis por cortocircuito auricular derecha-izquierda, arritmias recurrentes y preexcitación ventricular, y embolia paradójica (ACC/AHA 2025).',
      criterios_dx: 'Imagen multimodal: morfología valvular, tamaño de cavidades derechas, función del VD y cortocircuito auricular. La RM define la anatomía, las dimensiones y la función del VD para planificar la cirugía (2a), y el transesofágico, la válvula si el transtorácico no basta (2a) (ACC/AHA 2025).',
      laboratorio: 'Pulsioximetría para la cianosis. Estudio electrofisiológico con arritmia sintomática o preexcitación asintomática para buscar vías accesorias (1), y antes de la cirugía tricuspídea (2a) (ACC/AHA 2025).',
      imagen: 'Ecocardiograma transtorácico y RM; cateterismo diagnóstico si la disfunción del VD es grave y se duda de que sostenga todo el gasto (2b) (ACC/AHA 2025).',
      tx_intervencionista: 'Cirugía con insuficiencia tricuspídea al menos moderada e insuficiencia cardíaca, caída del ejercicio o disfunción progresiva del VD (1). Ablación de vías accesorias de alto riesgo o múltiples (1). En el asintomático con VD que crece, desaturación, arritmias o embolia paradójica, la cirugía puede ser beneficiosa (2a) (ACC/AHA 2025).',
      criterios_tips: 'Con VD muy deprimido, puede añadirse una anastomosis cavopulmonar bidireccional (Glenn) a la cirugía tricuspídea para descargarlo (2b). Con CIA o foramen oval y cianosis o embolia, el cierre aislado tras evaluar la hemodinámica (2b) (ACC/AHA 2025).',
      seguimiento_ambulatorio: 'Imagen multimodal, ritmo, pulsioximetría y prueba de esfuerzo, con la frecuencia que marca el estadio (ACC/AHA 2025).',
      algoritmo: [
        'Insuficiencia tricuspídea con VD grande, cianosis o preexcitación',
        'Ecocardiograma y RM; estudio electrofisiológico si hay arritmia o preexcitación',
        'Vías de alto riesgo: ablación',
        'Insuficiencia moderada con síntomas o VD que empeora: cirugía'
      ]
    },
    {
      nombre: 'Transposición con switch auricular (VD sistémico)',
      color: '#6b4a8c',
      definicion: 'Dextrotransposición de las grandes arterias operada con un switch auricular (Mustard o Senning), que redirige la sangre venosa con túneles dentro de las aurículas. El ventrículo que sostiene la circulación sistémica es el derecho, y la válvula AV sistémica, la tricúspide. Es anatomía compleja (III) y nunca estadio A (ACC/AHA 2025).',
      fisiopatologia: 'El VD sistémico tiende a la disfunción sistólica progresiva, y la tricúspide sistémica, a la insuficiencia. Los túneles pueden estenosarse (congestión venosa pulmonar o sistémica, congestión hepática) o tener fugas (cortocircuito, cianosis, embolia paradójica). La cicatriz auricular extensa genera arritmias (ACC/AHA 2025).',
      epidemiologia: 'El switch arterial lo sustituyó hace más de 3 décadas, pero queda una gran población que envejece con morbimortalidad creciente: 42,8% con disfunción moderada o grave del VD a una mediana de 29 años, un cuarto con insuficiencia tricuspídea moderada o grave e insuficiencia cardíaca o intolerancia al ejercicio en 44% a los 45 años (ACC/AHA 2025).',
      factores_riesgo: [
        'Disfunción progresiva del VD sistémico',
        'Insuficiencia tricuspídea sistémica',
        'Estenosis o fugas de los túneles (fugas hasta en 65%)',
        'Arritmias auriculares (28,9%) y pérdida del ritmo sinusal (24,9%)'
      ],
      clinica: 'Intolerancia al esfuerzo e insuficiencia cardíaca, por la disfunción ventricular o valvular, la incompetencia cronotrópica, la obstrucción o fuga de los túneles, las arritmias o la hipertensión pulmonar (casi siempre poscapilar). Arritmias ventriculares en 5,8% y muerte súbita de 0,63% al año (ACC/AHA 2025).',
      criterios_dx: 'Con intolerancia progresiva o insuficiencia cardíaca: ecocardiograma y RM para la función ventricular y valvular, los túneles y las vías (1), prueba de esfuerzo cardiopulmonar (1) y evaluación hemodinámica invasiva para buscar lesiones tratables (1) (ACC/AHA 2025).',
      laboratorio: 'Biomarcadores y puntuaciones validadas para identificar el riesgo alto de eventos y derivar a tiempo a un centro de trasplante (2a). ECG y monitorización ambulatoria del ritmo ante síntomas nuevos de insuficiencia cardíaca (2a) (ACC/AHA 2025).',
      imagen: 'Antes de un marcapasos o un DAI, imagen previa y venografía con contraste durante el procedimiento para detectar estenosis o fugas del túnel (1) (ACC/AHA 2025).',
      tx_farmacologico: 'Con arritmias auriculares se prefiere el control del ritmo al de la frecuencia (1). Anticoagulación oral con arritmias por reentrada intraauricular o fibrilación auricular sostenidas (2a). Con insuficiencia cardíaca y VD deprimido, el tratamiento de la insuficiencia con fracción reducida puede ser razonable (2b) (ACC/AHA 2025).',
      tx_intervencionista: 'Cerrar la fuga del túnel que da síntomas (1) y tratar la estenosis de la vía venosa sistémica o pulmonar sintomática (1). Corregir fugas u obstrucciones antes de un electrodo transvenoso (2a). Resincronización con QRS de más de 150 ms por estimulación ventricular crónica (2b) (ACC/AHA 2025).',
      criterios_trasplante: 'Intolerancia al ejercicio, insuficiencia cardíaca o arritmia refractarias que empeoran: derivar a un programa de insuficiencia cardíaca para valorar asistencia mecánica y trasplante (1) (ACC/AHA 2025).',
      seguimiento_ambulatorio: 'Vigilancia de la función del VD sistémico, la tricúspide, los túneles y el ritmo, con puntuaciones de riesgo para decidir un DAI de prevención primaria (2b) (ACC/AHA 2025).',
      algoritmo: [
        'Switch auricular: VD sistémico que se deteriora con los años',
        'Síntomas: eco, RM, prueba de esfuerzo y cateterismo',
        'Fuga o estenosis del túnel: cerrarla o dilatarla',
        'Arritmia auricular: control del ritmo y anticoagulación',
        'Refractario: programa de insuficiencia cardíaca y trasplante'
      ]
    },
    {
      nombre: 'Circulación de Fontan',
      color: '#2f6b6b',
      definicion: 'Paliación del ventrículo único: la sangre venosa sistémica llega a las arterias pulmonares sin pasar por un ventrículo subpulmonar. La define la hipertensión venosa sistémica obligada con gasto bajo. Es anatomía compleja (III) y nunca estadio A (ACC/AHA 2025).',
      fisiopatologia: 'Años de presión venosa alta y gasto bajo acaban en una enfermedad multisistémica: distintos fenotipos de fracaso de la circulación y daño de otros órganos, sobre todo el hígado (enfermedad hepática asociada al Fontan, cirrosis, carcinoma hepatocelular), además de enteropatía perdedora de proteínas y trombosis (ACC/AHA 2025).',
      epidemiologia: 'El riesgo de cirrosis y carcinoma hepatocelular es mayor sobre todo a partir de 10 años del Fontan. Es una de las lesiones de alto riesgo en el embarazo (ACC/AHA 2025).',
      factores_riesgo: [
        'Fontan atriopulmonar: más arritmias y trombosis',
        'Antecedente de tromboembolia',
        'Flutter o fibrilación auricular sostenidos',
        'Más de 10 años desde el Fontan: más hepatopatía'
      ],
      clinica: 'Intolerancia al esfuerzo, arritmias auriculares, hipoxemia, hipotensión y fracaso de otros órganos. La hepatopatía da trombocitopenia e hipertensión portal; la enteropatía perdedora de proteínas, hipoalbuminemia y linfopenia (ACC/AHA 2025).',
      criterios_dx: 'Con fracaso progresivo de la circulación, valoración por un cardiólogo de insuficiencia cardíaca y trasplante con experiencia en Fontan (1). Ante síntomas nuevos, hipoxemia, caída funcional o daño de otro órgano, cateterismo (1). Con hipoxemia o hipotensión nuevas, imagen avanzada para descartar trombo o émbolos (1) (ACC/AHA 2025).',
      laboratorio: 'Laboratorio anual para el daño de órganos y las alteraciones hematológicas (1): hígado, plaquetas, eritrocitosis, linfopenia, albúmina (con alfa-1 antitripsina en heces de 24 horas si hace falta), NT-proBNP seriado, hierro y función renal con cistatina C (ACC/AHA 2025).',
      imagen: 'Imagen y laboratorio del hígado al menos una vez al año para cribar el carcinoma hepatocelular y la progresión de la hepatopatía (1). La angio-TC para buscar trombos se hace con protocolos propios del Fontan para no dar falsos positivos ni negativos (1) (ACC/AHA 2025).',
      complementarios: 'Hepatología junto con el cardiólogo especializado (2a). Biopsia hepática para medir la fibrosis antes del trasplante (2a) (ACC/AHA 2025).',
      tx_farmacologico: 'Anticoagulación con trombo, Fontan atriopulmonar, tromboembolia previa o flutter o fibrilación sostenidos (1). Sin esos rasgos ni contraindicación hemorrágica, aspirina o anticoagulación (1). Los vasodilatadores pulmonares pueden mejorar la capacidad de ejercicio (2b) (ACC/AHA 2025).',
      tx_intervencionista: 'Cardioversión pronta, farmacológica o eléctrica, del flutter o la fibrilación de inicio reciente (1). Marcapasos auricular que minimice la estimulación ventricular en la disfunción sinusal (1). Ablación de la taquicardia supraventricular recurrente (2a), stent de las estenosis del circuito (2a) y cierre de colaterales aortopulmonares (2a) (ACC/AHA 2025).',
      criterios_tips: 'El tratamiento médico con eficacia demostrada casi se limita a la tromboprofilaxis. El ejercicio y la rehabilitación cardíaca mejoran la capacidad funcional (2a). Antes de un cateterismo, puede ser razonable excluir un trombo del circuito (2b) (ACC/AHA 2025).',
      criterios_trasplante: 'Con fracaso de la circulación, derivación temprana a un programa de trasplante con experiencia en Fontan, con revisión por un comité multidisciplinario (1) (ACC/AHA 2025).',
      seguimiento_ambulatorio: 'Cardiológico rutinario y vigilancia anual del hígado y los demás órganos, con hepatología y otras especialidades según haga falta (ACC/AHA 2025).',
      algoritmo: [
        'Fontan: presión venosa alta y gasto bajo de por vida',
        'Cada año: hígado (cáncer), plaquetas, albúmina, riñón',
        'Arritmia auricular nueva: cardioversión pronta y buscar trombo',
        'Aspirina o anticoagulación; anticoagular si hay alto riesgo',
        'Fracaso de la circulación: trasplante con equipo experto'
      ]
    },
    {
      nombre: 'Síndrome de Eisenmenger',
      color: '#5c2f3a',
      definicion: 'Cortocircuito intracardíaco o extracardíaco izquierda-derecha que ha llevado a una resistencia vascular pulmonar alta con cortocircuito bidireccional o invertido. Es estadio fisiológico D (ACC/AHA 2025).',
      fisiopatologia: 'La cianosis crónica, las cargas anómalas y la perfusión alterada de los dos circuitos producen disfunción de varios órganos, disfunción diastólica y sistólica, arritmias y muerte súbita (ACC/AHA 2025).',
      epidemiologia: 'Su aparición depende de los síndromes asociados, la anatomía, el tamaño del cortocircuito, los genes y el ambiente. Está entre los pacientes con peor tolerancia al ejercicio y peor calidad de vida. En el síndrome de Down hay más apnea del sueño y disfunción tiroidea (ACC/AHA 2025).',
      factores_riesgo: [
        'Defecto grande no restrictivo no cerrado a tiempo',
        'Síndrome de Down',
        'Clase funcional OMS 3 o 4, caminata de menos de 165 m, TAPSE de menos de 16 mm o NT-proBNP de más de 1400 pg/ml: riesgo alto'
      ],
      clinica: 'Cianosis, acropaquias, intolerancia al esfuerzo y signos de hipertensión pulmonar. Las complicaciones de la cianosis: eritrocitosis, ferropenia, hiperviscosidad, hemorragia (hemoptisis, epistaxis), trombosis, ictus y absceso cerebral (ACC/AHA 2025).',
      criterios_dx: 'Ante la sospecha, cateterismo para confirmarlo y excluir otra causa que contribuya al cortocircuito derecha-izquierda o a la hipertensión pulmonar (1). Manejo por especialistas en cardiopatías congénitas e hipertensión pulmonar (1) (ACC/AHA 2025).',
      laboratorio: 'Hierro al menos una vez al año, hematocrito, BNP o NT-proBNP y función renal; la caminata de 6 minutos refleja peor la gravedad en el síndrome de Down (ACC/AHA 2025).',
      imagen: 'Ecocardiograma con TAPSE para estratificar el riesgo; imagen cerebral urgente ante un déficit neurológico (ACC/AHA 2025).',
      tx_farmacologico: 'Con FEVI de más de 40% y síntomas o ejercicio reducido: monoterapia con un antagonista de la endotelina o un inhibidor de la fosfodiesterasa 5 (1); si persisten, la doble terapia (1); en riesgo alto, prostaciclina inhalada o subcutánea (2b). No anticoagular de rutina (3: sin beneficio); considerarla con arritmia auricular, trombosis pulmonar o tromboembolia previa y bajo riesgo de sangrado (2b) (ACC/AHA 2025).',
      tx_intervencionista: 'Restaurar y mantener pronto el ritmo sinusal en las arritmias auriculares (1). No cerrar ningún cortocircuito (3: daño). Con indicación de marcapasos o DAI y cortocircuito intracardíaco, los electrodos endocárdicos pueden ser dañinos por el riesgo de embolia sistémica (3: daño) (ACC/AHA 2025).',
      criterios_tips: 'Evitar la altura prolongada, el embarazo (3: daño), el calor o la humedad extremos, los nefrotóxicos, el ejercicio extremo y los cambios bruscos de volumen. El oxígeno, individualizado y sin buscar normalizar la saturación. Antes de volar, puede usarse una prueba de simulación de altura. Ejercicio regular junto con el tratamiento (2a) (ACC/AHA 2025).',
      criterios_trasplante: 'Riesgo alto con síntomas pese al mejor tratamiento: valorar trasplante. Los cuidados paliativos y la planificación anticipada importan, porque la supervivencia en la UCI es mala (ACC/AHA 2025).',
      pronostico: 'El tratamiento de la hipertensión pulmonar mejora síntomas y hemodinámica, y datos retrospectivos sugieren que también la supervivencia (ACC/AHA 2025).',
      algoritmo: [
        'Cianosis con defecto grande e hipertensión pulmonar',
        'Cateterismo para confirmar; equipo de congénitas e HAP',
        'Antagonista de endotelina o inhibidor de la PDE5; luego doble terapia',
        'No cerrar el defecto, no anticoagular de rutina, no embarazarse',
        'Cuidar el hierro, la hidratación y evitar la altura'
      ]
    },
    {
      nombre: 'Cardiopatía cianótica: eritrocitosis e hiperviscosidad',
      color: '#4a3a7a',
      definicion: 'Complicaciones de la hipoxemia crónica por cortocircuito derecha-izquierda: eritrocitosis secundaria, ferropenia, hiperviscosidad, alteraciones de la coagulación y daño de varios órganos. Depende de la ficha de cardiopatía congénita del adulto y del síndrome de Eisenmenger (ACC/AHA 2025).',
      fisiopatologia: 'La hipoxemia crónica aumenta la masa eritrocitaria, una respuesta fisiológica que agota el hierro de la médula y produce anemia ferropénica, que a su vez empeora el transporte de oxígeno. La coagulación se altera en los dos sentidos: más sangrado y más trombosis. La hipoxemia crónica probablemente hace proliferar las células cromafines (ACC/AHA 2025).',
      epidemiologia: 'La ferropenia y la hiperuricemia son frecuentes en estos pacientes, y los feocromocitomas y paragangliomas son más prevalentes que en la población general (ACC/AHA 2025).',
      factores_riesgo: [
        'Flebotomías repetidas: agotan el hierro y suben el riesgo de ictus',
        'Síndrome de Eisenmenger: más ictus y absceso cerebral'
      ],
      clinica: 'Hiperviscosidad: cefalea y alteraciones visuales, que pueden imitar un ictus o un AIT. Ferropenia: intolerancia al ejercicio, AIT, ictus e isquemia miocárdica. Hemoptisis y epistaxis; ictus y embolia pulmonar. Además, disfunción renal, osteoartropatía hipertrófica, gota y crisis hipertensivas por feocromocitoma (ACC/AHA 2025).',
      criterios_dx: 'Síndrome de hiperviscosidad: síntomas con hematocrito muy alto (más de 65%), una vez que la imagen cerebral excluyó un evento neurológico agudo (ACC/AHA 2025).',
      laboratorio: 'Hierro al menos una vez al año (1), porque la ferropenia aparece aunque el hematocrito sea normal o alto. Ácido úrico con dolor articular recurrente (2a). Metanefrinas fraccionadas en plasma y orina de 24 horas con hipertensión o taquicardia recurrentes sin causa (2a). Ajustar el anticoagulante del tubo para medir el INR (ACC/AHA 2025).',
      imagen: 'Imagen cerebral urgente ante un déficit neurológico persistente, nuevo o que empeora, para excluir absceso o ictus (1) (ACC/AHA 2025).',
      tx_medico: 'Con síntomas de hiperviscosidad, hidratación oral o intravenosa (1); la mayoría responde a hidratar y a corregir el hierro. Oxígeno durante el ejercicio para mejorar la capacidad (2b) (ACC/AHA 2025).',
      tx_farmacologico: 'Tratar la ferropenia (1): es seguro y mejora el ejercicio y la calidad de vida. Evitar los anticonceptivos con estrógenos, que aumentan la trombosis venosa y arterial. La tromboprofilaxis no tiene un papel claro y se individualiza (ACC/AHA 2025).',
      tx_intervencionista: 'Flebotomía de 250 a 500 ml con reposición de igual volumen de solución isotónica: solo con hematocrito de más de 65% y síntomas que persisten tras hidratar y corregir el hierro (2b). La flebotomía profiláctica no se recomienda (3: sin beneficio) (ACC/AHA 2025).',
      criterios_tips: 'Embarazo en la cianosis: seguimiento todo el embarazo por un equipo cardioobstétrico (1) y consejería anticonceptiva previa (1). Antes de una cirugía con hematocrito de más de 65%, la flebotomía puede servir para autotransfusión (ACC/AHA 2025).',
      algoritmo: [
        'Cefalea o visión borrosa en un paciente cianótico',
        'Imagen cerebral: excluir absceso e ictus',
        'Hidratar y corregir la ferropenia',
        'Hematocrito de más de 65% y síntomas persistentes: flebotomía',
        'Nunca flebotomía profiláctica'
      ]
    },
    {
      nombre: 'Embarazo en la cardiopatía congénita',
      color: '#8c5a7a',
      definicion: 'Embarazo en una paciente con cardiopatía congénita: riesgo de complicaciones maternas cardíacas y obstétricas y fetales, que crece con la complejidad y es mayor con cianosis. Depende de la ficha de cardiopatía congénita del adulto (ACC/AHA 2025).',
      fisiopatologia: 'Los grandes cambios de volumen, gasto cardíaco y resistencia vascular sistémica del embarazo pueden descompensar a quien tiene poca reserva. Las complicaciones más comunes son las arritmias y la insuficiencia cardíaca (ACC/AHA 2025).',
      epidemiologia: 'En 1315 embarazos de mujeres con cardiopatía, 3,6% tuvo un evento cardíaco materno grave, y 49% de ellos se juzgaron prevenibles. La mortalidad materna ha subido en las últimas décadas (ACC/AHA 2025).',
      factores_riesgo: [
        'Obstrucción izquierda grave y sintomática',
        'Coartación grave nativa o recoartación',
        'Cianosis o Eisenmenger, y Fontan',
        'VD sistémico con función al menos moderadamente deprimida',
        'NYHA III-IV, evento en un embarazo previo, HAP o fracción de eyección de menos de 30%',
        'Aorta de más de 5 cm, válvula mecánica o arritmias ventriculares refractarias'
      ],
      clinica: 'Muchas toleran bien el embarazo. Las que se descompensan lo hacen sobre todo con arritmias o insuficiencia cardíaca, a veces mortales (ACC/AHA 2025).',
      criterios_dx: 'El riesgo se estima con la anatomía, la fisiología y la clase funcional, con la clasificación modificada de la OMS y el CARPREG 2, y con la clase AP, que decide quién necesita un equipo cardioobstétrico (IB-D, IIA-D, IIIA-D) (ACC/AHA 2025).',
      laboratorio: 'Ecocardiograma fetal de cribado, en el segundo trimestre si es posible, cuando cualquiera de los progenitores tiene cardiopatía congénita (1) (ACC/AHA 2025).',
      tx_medico: 'Consejería anticonceptiva (1) y preconcepcional con el cardiólogo especializado (1), incluido el ajuste de fármacos teratógenos. Consejo genético razonable (2a). Plan individualizado documentado (vía del parto, monitorización y anestesia) en las clases IB-D, IIA-D y IIIA-D (1), con un equipo cardioobstétrico (1) (ACC/AHA 2025).',
      tx_farmacologico: 'Con alto riesgo de trombosis, los anticonceptivos con estrógenos pueden ser dañinos (3: daño). La anticoagulación de las válvulas mecánicas en el embarazo se remite a sus guías propias (ACC/AHA 2025).',
      criterios_tips: 'La cesárea de rutina sin indicación obstétrica ni cardíaca de alto riesgo no aporta beneficio y puede dañar (3: sin beneficio). Con alto riesgo materno: aconsejar evitar el embarazo con anticoncepción eficaz (1) y, si ya está embarazada, hablar de la opción de interrumpirlo (1). Eisenmenger: no embarazarse (3: daño) (ACC/AHA 2025).',
      seguimiento_ambulatorio: 'Vigilancia durante el embarazo y después del parto por el equipo cardioobstétrico. Los efectos hemodinámicos del embarazo a largo plazo no se conocen (ACC/AHA 2025).',
      algoritmo: [
        'Antes de buscar el embarazo: consejería con el cardiólogo especializado',
        'Riesgo: lesión, clase funcional, OMS modificada, CARPREG 2 y clase AP',
        'Alto riesgo: evitar el embarazo; anticoncepción sin estrógenos si hay riesgo trombótico',
        'Embarazada: plan documentado y equipo cardioobstétrico',
        'Ecocardiograma fetal; parto vaginal salvo indicación'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La cardiopatía congénita del adulto se sigue de por vida en la consulta, con la frecuencia que marca el estadio fisiológico. Al hospital llega con arritmias, insuficiencia cardíaca, una complicación de la cianosis, un embarazo o una cirugía no cardíaca.',
    parametros: [
      'Clase AP y su cambio: el estadio sube con una arritmia nueva',
      'Saturación en reposo, clase NYHA y capacidad de ejercicio',
      'BNP o NT-proBNP, función ventricular y valvular',
      'Hierro al menos una vez al año en la cianosis',
      'Hígado y laboratorio anual en el Fontan',
      'Presión en brazos y piernas en la coartación'
    ],
    criterios_uci_general: 'Cirugía no cardíaca: consultar antes al cardiólogo especializado (1); cuidado posoperatorio conjunto en IC-D, IIB-D y IIIA-D, y anestesia experta en IC-D, IIC-D y IIIA-D. En la cianosis, filtros de aire en las vías y ajuste del tubo para la coagulación. En el Eisenmenger, la supervivencia en la UCI es mala.',
    criterios_tips_general: 'Arritmia auricular nueva en el Fontan o el Eisenmenger: restaurar pronto el ritmo sinusal. Déficit neurológico en un cianótico: imagen cerebral urgente. Síntomas de hiperviscosidad: hidratar antes de pensar en la flebotomía.',
    criterios_trasplante_general: 'Insuficiencia cardíaca refractaria en el VD sistémico, fracaso del Fontan o Eisenmenger de alto riesgo: programa de insuficiencia cardíaca y trasplante con experiencia en cardiopatías congénitas.',
    prevencion: 'Lo que se previene es la pérdida del seguimiento: educación para la transición, programas que reduzcan las barreras y vuelta al cuidado de quien se perdió. Y las complicaciones evitables: el embarazo de alto riesgo sin planificar, los estrógenos con riesgo trombótico y las flebotomías innecesarias.'
  }
};

export const compCites = {
  'Cardiopatía congénita del adulto': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1],
    criterios_tips: [1], criterios_trasplante: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Comunicación interauricular': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], tx_farmacologico: [1],
    tx_intervencionista: [1], criterios_tips: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Comunicación interventricular': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], tx_farmacologico: [1], tx_intervencionista: [1],
    criterios_tips: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Conducto arterioso persistente': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1],
    laboratorio: [1], imagen: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1],
    seguimiento_ambulatorio: [1]
  },
  'Coartación de aorta': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], tx_farmacologico: [1],
    tx_intervencionista: [1], criterios_tips: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Tetralogía de Fallot reparada': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], tx_intervencionista: [1],
    criterios_tips: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Anomalía de Ebstein': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], tx_intervencionista: [1],
    criterios_tips: [1], seguimiento_ambulatorio: [1]
  },
  'Transposición con switch auricular (VD sistémico)': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], tx_farmacologico: [1], tx_intervencionista: [1],
    criterios_trasplante: [1], seguimiento_ambulatorio: [1]
  },
  'Circulación de Fontan': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], tx_farmacologico: [1],
    tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1], seguimiento_ambulatorio: [1]
  },
  'Síndrome de Eisenmenger': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], tx_farmacologico: [1], tx_intervencionista: [1],
    criterios_tips: [1], criterios_trasplante: [1], pronostico: [1]
  },
  'Cardiopatía cianótica: eritrocitosis e hiperviscosidad': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1], tx_farmacologico: [1],
    tx_intervencionista: [1], criterios_tips: [1]
  },
  'Embarazo en la cardiopatía congénita': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1],
    seguimiento_ambulatorio: [1]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar en un adulto con cardiopatía congénita';
export const estigmas = [
  { s: 'Cianosis central con acropaquias y una saturación en reposo de 85% o menos', p: 'Hipoxemia grave', desc: 'Estadio fisiológico D. Buscar Eisenmenger o una cardiopatía cianótica no reparada; hierro al menos una vez al año.' },
  { s: 'Segundo ruido acentuado, ingurgitación yugular y edema en un adulto con un defecto no reparado', p: 'Hipertensión arterial pulmonar', desc: 'Confirmarla con cateterismo: presión media de más de 20 mm Hg, RVP de más de 2 UW y enclavamiento de 15 mm Hg o menos. Decide si el defecto se puede cerrar.' },
  { s: 'Presión sistólica en el brazo más de 20 mm Hg por encima de la de la pierna', p: 'Coartación significativa', desc: 'RM o TC de la aorta; stent o cirugía. Medir la presión en brazos y piernas en cada visita.' },
  { s: 'Embolia sistémica en un adulto joven con una CIA', p: 'Embolia paradójica', desc: 'Indicación de cierre de la CIA (1) en ausencia de hipertensión pulmonar significativa o enfermedad del VI.' },
  { s: 'Cefalea y visión borrosa en un paciente cianótico con hematocrito muy alto', p: 'Hiperviscosidad', desc: 'Primero imagen cerebral para excluir absceso o ictus; luego hidratar y corregir el hierro. La flebotomía, solo si persisten los síntomas con hematocrito de más de 65%.' },
  { s: 'QRS de 180 ms o más en un Fallot operado', p: 'Riesgo de muerte súbita', desc: 'Factor establecido de taquicardia ventricular y muerte súbita; estratificar el riesgo y valorar el DAI.' },
  { s: 'Preexcitación en el ECG de un paciente con insuficiencia tricuspídea y VD grande', p: 'Anomalía de Ebstein', desc: 'Estudio electrofisiológico: las vías accesorias, a veces múltiples o de alto riesgo, se ablacionan.' },
  { s: 'Trombocitopenia e hipoalbuminemia en un adulto con Fontan', p: 'Hepatopatía y enteropatía perdedora de proteínas', desc: 'Imagen y laboratorio hepático al menos una vez al año por el riesgo de cirrosis y carcinoma hepatocelular.' }
];

export const escalaRefs = {
  'Clasificación anatómica y fisiológica AP (calculadora disponible)': [1],
  'Cierre de una CIA, una CIV o un conducto (calculadora disponible)': [1],
  'Hipertensión pulmonar asociada a cortocircuitos': [1],
  'Coartación significativa': [1],
  'Reemplazo valvular pulmonar en el Fallot reparado (calculadora disponible)': [1],
  'Riesgo de muerte súbita en el Fallot reparado': [1],
  'Embarazo de alto riesgo': [1],
  'Tratamiento de la HAP en el síndrome de Eisenmenger': [1]
};

export const escalaCalc = {
  'Clasificación anatómica y fisiológica AP (calculadora disponible)': 'clasificacionAp',
  'Cierre de una CIA, una CIV o un conducto (calculadora disponible)': 'cierreCortocircuito',
  'Reemplazo valvular pulmonar en el Fallot reparado (calculadora disponible)': 'reemplazoPulmonarFallot'
};

export const compGroups = [
  { title: 'La enfermedad', items: ['Cardiopatía congénita del adulto'] },
  { title: 'Cortocircuitos simples', items: ['Comunicación interauricular', 'Comunicación interventricular', 'Conducto arterioso persistente'] },
  { title: 'Lesiones de complejidad moderada', items: ['Coartación de aorta', 'Tetralogía de Fallot reparada', 'Anomalía de Ebstein'] },
  { title: 'Circulaciones complejas', items: ['Transposición con switch auricular (VD sistémico)', 'Circulación de Fontan'] },
  { title: 'Complicaciones y situaciones especiales', items: ['Síndrome de Eisenmenger', 'Cardiopatía cianótica: eritrocitosis e hiperviscosidad', 'Embarazo en la cardiopatía congénita'] }
];

export const complicacionesIntro = 'Las fichas van en niveles. La primera es la cardiopatía congénita del adulto en general, con los campos completos. Siguen las lesiones, ordenadas por la complejidad anatómica de la clasificación AP: tres cortocircuitos simples, tres lesiones de complejidad moderada y dos circulaciones complejas. Las TRES últimas son complicaciones o situaciones que atraviesan las lesiones: el Eisenmenger, la cianosis y el embarazo.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cirugía no cardíaca',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Insuficiencia avanzada y trasplante',
  monitorizacionTitulo: 'El seguimiento de por vida',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El diagnóstico anatómico se hace con imagen: el ecocardiograma transtorácico es la base, y la RM, la TC o el transesofágico completan lo que el transtorácico del adulto no ve. Lo que decide el manejo es la clase AP: la anatomía más compleja y el rasgo fisiológico más grave. En todo defecto no reparado se busca la hipertensión arterial pulmonar, porque la resistencia vascular pulmonar decide si se puede cerrar.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y tratamiento' },
  { id: 'complicaciones', label: 'Lesiones y complicaciones' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'CARDIOPATÍAS CONGÉNITAS DEL ADULTO', color: '#2f5d7c', target: 'definicion' },
  branches: [
    { title: 'Clasificación AP', sub: 'Anatomía I-III y estadio A-D', color: '#2f5d7c', target: 'clasificacion' },
    { title: 'Cortocircuitos', sub: 'CIA, CIV y conducto', color: '#3d6b8c', target: 'complicaciones', leaves: [
      { title: 'Cerrar', sub: 'Qp:Qs 1,5 y RVP de 2 UW o menos', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Tratar y reparar', sub: 'RVP de 5 a 8 que baja de 5', color: '#8a6a2e', target: 'clasificacion' },
      { title: 'No cerrar', sub: 'Eisenmenger', color: '#8c3a34', target: 'complicaciones' }
    ] },
    { title: 'Complejidad moderada', sub: 'Coartación, Fallot y Ebstein', color: '#7a3b6b', target: 'complicaciones' },
    { title: 'Circulaciones complejas', sub: 'VD sistémico y Fontan', color: '#2f6b6b', target: 'complicaciones' },
    { title: 'Cianosis', sub: 'Hierro, hidratación, no flebotomía', color: '#4a3a7a', target: 'complicaciones' },
    { title: 'Embarazo y cirugía', sub: 'Equipo experto según la clase', color: '#8c5a7a', target: 'seguimiento' }
  ]
};

export const diagCites = { laboratorio: [1], no_invasivos: [1], imagen: [1] };
export const clasificacionCite = [1];
export const seguimientoCite = [1];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
