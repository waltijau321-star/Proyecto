// topics/hta-secundaria/content.js - Hipertension arterial secundaria e hiperaldosteronismo primario.
// Octavo tema del bloque II (Sistema Cardiovascular), segun .claude/cardiovascular-fuentes.md.
// Cubre dos items del temario: "HTA secundaria" (bloque II) e "Hiperaldosteronismo primario"
// (bloque VII, Endocrinologia), porque la ficha del hiperaldosteronismo se escribe completa: cribado,
// confirmacion, subtipo, tratamiento, posoperatorio y dano de organo.
//
// FUENTES (indices de compCites, base 1):
//   [1] ESC 2024 de presion arterial elevada e hipertension (McEvoy), en Bibliografia/I. Sistema
//       Cardiovascular/Hipertension arterial y enfermedad tromboembolica/. Version anticipada de 107
//       paginas; la pagina del PDF coincide con la impresa. "For personal and educational use only",
//       sin clausula de mineria ni de IA (comprobado el 5 dic 2026).
//   [2] AHA/ACC 2025 de presion arterial alta (Jones), misma carpeta. Es la copublicacion de JACC
//       (2025;86(18):1567-1678), y se cita asi, no con el numero de Circulation que usa el tema de
//       hipertension-arterial. "Multiple copies, modification ... are not permitted"; sin clausula de IA.
//   [3] Endocrine Society 2016 de hiperaldosteronismo primario (Funder), en Bibliografia/V.
//       Endocrinologia y Metabolismo/Eje suprarrenal e hipofisario/.
//       LIMITE DECLARADO: existe una guia de la Endocrine Society de 2025 sobre el hiperaldosteronismo
//       y NO esta en el repo. Donde haya cambiado un umbral, este tema no lo sabe; los cambios de
//       criterio que si recogen la ESC 2024 y la AHA/ACC 2025 (cribar sin suspender la mayoria de los
//       farmacos, ampliar a quien se criba) se citan a ellas.
//   [4] ESE 2023 de incidentaloma suprarrenal (Fassnacht), misma carpeta. CC BY 4.0.
//   [5] Pituitary Society 2021 de la enfermedad de Cushing (Fleseriu), misma carpeta. Manuscrito de
//       autor de PMC.
//   [6] KDIGO 2021 de presion arterial en la ERC, en Bibliografia/IV. Nefrologia/Funcion renal/.
//
// PASAJES QUE SOSTIENEN LAS CITAS MAS DELICADAS (frase de la fuente; los signos < y > de la guia de
// 2016 se perdieron al extraer el texto y se leyeron en las paginas renderizadas como imagen):
//   - Cribado del hiperaldosteronismo, AHA/ACC p1593: "screening for primary aldosteronism is
//     recommended in the presence of any of the following conditions ... resistant hypertension
//     (regardless of whether hypokalemia is present), hypokalemia (spontaneous or diuretic induced),
//     OSA, incidentally discovered adrenal mass, family history of early-onset hypertension, or stroke
//     at a young age (<40 years)" (1 C-EO); estadio 2, "may be considered" (2b C-EO). ESC p43:
//     "should be considered in all adults with confirmed hypertension (BP >=140/90 mmHg)" (IIa B).
//   - Cociente, AHA/ACC p1594: renina "suppressed ... (<1 ng/mL/h)"; aldosterona "at least 10 ng/dL";
//     "The most commonly used cutoff value ... is 30 ... although some data support alternative
//     thresholds (20 or 40)"; antagonista mineralocorticoide "withdrawn for at least 4 weeks". Y
//     "continue most antihypertensive medications (other than [MRAs])" (1 C-EO).
//   - Sin prueba de confirmacion, Endocrine Society p1890 (leida como imagen): "spontaneous
//     hypokalemia, plasma renin below detection levels plus [PAC] >20 ng/dL (550 pmol/L)" (debil).
//   - Pruebas de confirmacion, Tabla 7 p1899 (leida como imagen): sobrecarga oral, aldosterona urinaria
//     "<10 ug/24 h" improbable, ">12 ug/24 h ... at the Mayo Clinic; >14 ... at the Cleveland Clinic"
//     muy probable; infusion salina "<5 ng/dL ... unlikely ... >10 ng/dL ... very probable", 5 a 10
//     indeterminado; infusion sentado ">6 ng/dL"; fludrocortisona ">6 ng/dL ... provided PRA is
//     <1 ng/mL/h"; captopril, normalmente suprime la aldosterona ">30%".
//   - Cateterismo de venas suprarrenales, p1901 (leida como imagen): con cosintropina "more than 4:1
//     to indicate unilateral aldosterone excess; a ratio of <3:1 is suggestive of bilateral"; sin
//     cateterismo en "younger than 35 years with marked PA (eg, spontaneous hypokalemia; PAC >30 ng/dL)
//     and solitary unilateral apparent adenoma".
//   - Espironolactona: DISCREPANCIA ENTRE FUENTES. Endocrine Society p1907: "starting dose ... 12.5 to
//     25 mg/d ... to a maximum dose of 100 mg/d"; ESC p71: "usually 50-100 mg once daily, can be
//     titrated up to 300-400 mg". El tema da las dos, atribuidas.
//   - Posoperatorio, Endocrine Society p1906: retirar el potasio "on postoperative day 1",
//     "generous sodium diet to avoid the hyperkalemia", fludrocortisona "in up to 5%".
//   - Renovascular, ESC p71 (Recommendation Table 31): angioplastia sin stent en la displasia (IIa C);
//     con stent en la aterosclerotica "stenosis of 70%-99%, or 50%-69% with post-stenotic dilatation
//     and/or significant trans-stenotic pressure gradient" con IC recurrente, angina inestable o edema
//     pulmonar subito, HTA resistente, rinon pequeno unilateral o ERC, o estenosis bilateral o de rinon
//     unico (IIb C). AHA/ACC p1595: tratamiento medico (1 A), revascularizar si fracasa (2a C-EO),
//     displasia (2b C-LD).
//   - Feocromocitoma, ESC p72: preparacion con "doxazosin or terazosin, followed by a beta-blocker";
//     hipotension "particularly right after tumour excision". LA ESC ESCRIBE PARA EL LABETALOL "i.v.
//     (1-2 mg/kg) twice weekly as a bolus", que no tiene sentido clinico: el tema nombra el farmaco y
//     NO da esa dosis.
//   - Apnea, ESC p40: indice de apnea-hipopnea ">5" confirma; "mild: AHI <15; moderate: AHI of 15-30;
//     severe: AHI >30". AHA/ACC p1596: CPAP en la resistente con apnea moderada a grave (2a B-R).
//   - Embarazo, ESC p66: "The most common cause of secondary hypertension during pregnancy is CKD".
//
// LO QUE NO SE ESCRIBE PORQUE NO HAY FUENTE EN EL REPO:
//   - Guia propia de feocromocitoma y paraganglioma (Endocrine Society 2014): no esta. Ni dosis de la
//     preparacion alfa, ni puntos de corte de las metanefrinas, ni pautas de fenoxibenzamina.
//   - Coartacion de aorta: la ESC 2020 de cardiopatias congenitas del adulto lleva una clausula contra
//     la IA (ver .claude/cardiovascular-fuentes.md). La ficha se queda en lo que dicen las dos guias de
//     HTA: pistas, prueba de cribado y derivacion.
//   - Tratamiento del Cushing y de la acromegalia: fuera del alcance; la ESC deriva a centros
//     especializados.
//   - El cuestionario STOP-Bang puntuado y el manejo completo de la apnea: los tiene `apnea-sueno`.
//
// JERARQUIA DE LAS FICHAS, segun el esquema universal de enfermedad: las ONCE primeras son el abordaje
// general y las causas (campos completos); las CINCO ultimas son complicaciones, y su `definicion`
// arranca diciendo de que ficha dependen.

export const meta = {
  id: 'hta-secundaria',
  titulo: 'HTA secundaria',
  subtitulo: 'Medicina Interna',
  accent: '#4f3d6b'
};

export const definicionText = `<p style="margin:0 0 14px;">La HTA secundaria es la que tiene una <strong>causa identificable y a menudo tratable</strong>. Es más frecuente de lo que se creía: según la definición y la cohorte, del 10 al 35% de los hipertensos según la ESC 2024, y hasta la mitad de los resistentes. La causa más frecuente es el <strong>hiperaldosteronismo primario</strong>, y la mayoría de los que lo tienen nunca se criban.</p>
<p style="margin:0 0 14px;">El estudio no se hace a ciegas. Se busca ante <strong>pistas</strong>: HTA resistente, inicio antes de los 40 años, inicio brusco o pérdida del control, hipopotasemia, daño de órgano desproporcionado, crisis paroxísticas, ronquido. Cada causa tiene su <strong>prueba de cribado</strong> y su <strong>prueba de confirmación</strong>, y casi todas acaban en manos de un especialista. Cuanto antes se encuentra la causa, más probable es curar la HTA: un diagnóstico tardío deja remodelado vascular y HTA residual.</p>
<p style="margin:0;">El tema sigue la <strong>ESC 2024</strong> y la <strong>AHA/ACC 2025</strong> de hipertensión y, para el hiperaldosteronismo, la <strong>Endocrine Society 2016</strong> (existe una edición de 2025 que no está en la bibliografía del sitio). La HTA esencial, resistente y las crisis están en Hipertensión arterial; la apnea del sueño, la ERC, la tiroides y la paratiroides, en sus propios temas.</p>`;

// Pasajes leidos el 22 dic 2026. McEvoy 2024, p. 39: 10 a 35% de los hipertensos y hasta 50% de los resistentes.
export const definicionCite = [1];

export const bibliografia = [
  'McEvoy JW, McCarthy CP, Bruno RM, Brouwers S, Canavan MD, Ceconi C, et al. 2024 ESC Guidelines for the management of elevated blood pressure and hypertension. Eur Heart J. 2024;45(38):3912-4018. doi:10.1093/eurheartj/ehae178.',
  'Jones DW, Ferdinand KC, Taler SJ, Johnson HM, Shimbo D, Abdalla M, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults. J Am Coll Cardiol. 2025;86(18):1567-1678. doi:10.1016/j.jacc.2025.05.007.',
  'Funder JW, Carey RM, Mantero F, Murad MH, Reincke M, Shibata H, et al. The Management of Primary Aldosteronism: Case Detection, Diagnosis, and Treatment: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2016;101(5):1889-1916. doi:10.1210/jc.2015-4061.',
  'Fassnacht M, Tsagarakis S, Terzolo M, Tabarin A, Sahdev A, Newell-Price J, et al. European Society of Endocrinology clinical practice guidelines on the management of adrenal incidentalomas, in collaboration with the European Network for the Study of Adrenal Tumors. Eur J Endocrinol. 2023;189(1):G1-G42. doi:10.1093/ejendo/lvad066.',
  'Fleseriu M, Auchus R, Bancos I, Ben-Shlomo A, Bertherat J, Biermasz NR, et al. Consensus on diagnosis and management of Cushing\'s disease: a guideline update. Lancet Diabetes Endocrinol. 2021;9(12):847-875. doi:10.1016/S2213-8587(21)00235-7.',
  'Kidney Disease: Improving Global Outcomes (KDIGO) Blood Pressure Work Group. KDIGO 2021 Clinical Practice Guideline for the Management of Blood Pressure in Chronic Kidney Disease. Kidney Int. 2021;99(3S):S1-S87.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuándo sospecharla',
      tituloB: 'Cuándo cribar sin esperar pistas',
      compensada: 'La mayoría de las causas no da síntomas propios: el hiperaldosteronismo es casi siempre asintomático y solo la mitad o menos tiene hipopotasemia. Las pistas son HTA resistente, de grado 2, de inicio antes de los 30 años (AHA/ACC) o diagnosticada antes de los 40 (ESC), de inicio brusco o que pierde el control, HTA diastólica en el anciano y daño de órgano desproporcionado a la duración o la gravedad. Luego, las de cada causa: ronquido y somnolencia, crisis con cefalea, sudoración y palpitaciones, soplo abdominal, pulsos femorales ausentes, estigmas de Cushing, fármacos.',
      descompensada: 'Hay grupos en que se criba aunque no haya pistas. El hiperaldosteronismo, en toda HTA resistente con o sin hipopotasemia (AHA/ACC 1 B-NR), y la ESC propone considerarlo en todo adulto con HTA confirmada (IIa B). Por debajo de 40 años, cribado completo de las causas principales, salvo en el joven obeso, en quien se empieza por la apnea del sueño (ESC I B). El cribado no obliga a suspender la mayoría de los antihipertensivos.'
    },
    laboratorio: [
      { prueba: 'Creatinina, sodio, potasio y filtrado glomerular', utilidad: 'Básicos en todo hipertenso. La hipopotasemia, espontánea o por diuréticos, orienta al hiperaldosteronismo; la creatinina alta, a la enfermedad renal.' },
      { prueba: 'Tira reactiva de orina y cociente albúmina/creatinina', utilidad: 'Sangre y proteínas en la orina, y albuminuria: cribado de la enfermedad del parénquima renal (ESC).' },
      { prueba: 'Cociente aldosterona/renina', utilidad: 'Cribado del hiperaldosteronismo. Positivo con un cociente de 30 o más (aldosterona en ng/dL, actividad de renina en ng/mL/h), aldosterona de 10 ng/dL o más y renina suprimida (menos de 1 ng/mL/h). Se interpreta con el potasio y los fármacos que toma.' },
      { prueba: 'Metanefrinas libres en plasma o fraccionadas en orina de 24 h', utilidad: 'Cribado del feocromocitoma y el paraganglioma; preferidas a las catecolaminas porque se secretan de forma continua. En plasma, en decúbito y con una cánula IV ya colocada.' },
      { prueba: 'Supresión con 1 mg de dexametasona, cortisol libre urinario o salival nocturno', utilidad: 'Cribado del síndrome de Cushing. Tras 1 mg a las 23 h, un cortisol de menos de 1,8 µg/dL (50 nmol/L) a las 8 h es una respuesta normal.' },
      { prueba: 'TSH, calcio, fósforo y PTH', utilidad: 'Disfunción tiroidea e hiperparatiroidismo, causas poco frecuentes.' }
    ],
    no_invasivos: [
      { metodo: 'MAPA de 24 h', interpretacion: 'Confirma la HTA y descarta la bata blanca. Un patrón sin descenso nocturno o con ascenso orienta a la apnea del sueño, sobre todo en el obeso.', cutoff: 'Sin descenso nocturno: pensar en apnea' },
      { metodo: 'Cuestionarios STOP-Bang o de Berlín y oximetría nocturna', interpretacion: 'Cribado de la apnea obstructiva (AHA/ACC). Su ausencia de síntomas no la descarta.', cutoff: 'Positivos: poligrafía o polisomnografía' },
      { metodo: 'Poligrafía o polisomnografía nocturna', interpretacion: 'Confirma la apnea y gradúa su gravedad con el índice de apnea-hipopnea.', cutoff: 'Más de 5 por hora: apnea; 15 a 30, moderada; más de 30, grave' },
      { metodo: 'Ecocardiograma', interpretacion: 'Cribado de la coartación de aorta en el adulto joven hipertenso, además del daño de órgano.', cutoff: 'Sospecha de coartación: angio-TC o angio-RM' }
    ],
    imagen: [
      { modalidad: 'Ecografía renal', hallazgos: 'Enfermedad del parénquima renal y riñones grandes de la poliquistosis; riñón pequeño o asimetría sin explicar, que orientan a la estenosis de la arteria renal.' },
      { modalidad: 'Eco-Doppler de arterias renales, angio-TC o angio-RM abdominal', hallazgos: 'HTA renovascular. En la displasia fibromuscular, angio-TC o angio-RM de la cabeza a la pelvis, porque es sistémica. La angiografía renal selectiva confirma.' },
      { modalidad: 'TC suprarrenal', hallazgos: 'En todo hiperaldosteronismo confirmado: descarta una masa grande que pueda ser un carcinoma y guía al cirujano; no basta para lateralizar. En el incidentaloma, una densidad de 10 UH o menos sin contraste indica adenoma benigno y hace casi nula la probabilidad de feocromocitoma.' },
      { modalidad: 'TC o RM de abdomen y pelvis, y PET/TC con Ga-DOTATATE', hallazgos: 'Localizan el feocromocitoma o el paraganglioma tras un cribado positivo.' },
      { modalidad: 'Angio-TC o angio-RM torácica y abdominal', hallazgos: 'Confirma la coartación de aorta.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas de este tema contestan preguntas en orden. <strong>¿A quién estudiar y con qué?</strong>: las pistas y la prueba de cribado de cada causa, de las tablas 13 de la ESC y 10 de la AHA/ACC. <strong>¿Es un hiperaldosteronismo?</strong>: el cociente aldosterona/renina, leído con el potasio y los fármacos, y después una prueba de supresión. <strong>¿De qué lado?</strong>: la TC y el cateterismo de venas suprarrenales. Y para la renovascular, <strong>¿revascularizar?</strong>: casi nunca en la aterosclerótica, casi siempre en la displasia.',
    escalas: [
      { nombre: '¿A quién estudiar y con qué prueba? (calculadora disponible)', componentes: 'Tabla 13 y Recommendation Tables 13 y 21 de la ESC 2024; Tabla 10 y recomendaciones de la sección 3.2.3 de la AHA/ACC 2025.', formula: 'Pistas clínicas de cada causa, edad, obesidad, HTA resistente, hipopotasemia, incidentaloma, apnea, antecedentes familiares.', interpretacion: 'Con pistas, cribado dirigido (ESC I B; AHA/ACC 1 C-EO). Menos de 40 años: cribado completo, empezando por la apnea en el obeso (ESC I B). Hiperaldosteronismo: resistente (AHA/ACC 1 B-NR), hipopotasemia, apnea, incidentaloma o familia con HTA temprana o ictus antes de los 40 (1 C-EO); estadio 2 (2b C-EO); todo hipertenso confirmado (ESC IIa B). Un positivo va al especialista (AHA/ACC 2a C-EO).' },
      { nombre: 'Cociente aldosterona/renina (calculadora disponible)', componentes: 'Aldosterona plasmática, renina (actividad o concentración directa), potasio y fármacos. AHA/ACC 2025, sección 3.2.3.1; Endocrine Society 2016, Tablas 4 y 6; ESC 2024, Tabla 12.', formula: 'Cociente = aldosterona / renina. Corte más usado: 30 con aldosterona en ng/dL y actividad de renina en ng/mL/h (otros, 20 o 40); 750 con aldosterona en pmol/L. Con concentración directa de renina en mU/L: 3,7 (ng/dL) o 91 (pmol/L).', interpretacion: 'Positivo si además la aldosterona es de 10 ng/dL o más y la renina está suprimida (menos de 1 ng/mL/h). Falsos positivos: betabloqueantes, agonistas alfa-2, AINE, drospirenona, edad de 65 o más, insuficiencia renal. Falsos negativos: IECA, ARA-II, diuréticos, hipopotasemia, restricción de sodio. Sin prueba de confirmación si hay hipopotasemia espontánea, renina indetectable y aldosterona de más de 20 ng/dL (Endocrine Society, débil).' },
      { nombre: 'Pruebas de confirmación del hiperaldosteronismo (calculadora disponible)', componentes: 'Tabla 7 de la Endocrine Society 2016.', formula: 'Sobrecarga oral de sodio (aldosterona urinaria de 24 h), infusión de 2 L de suero fisiológico en 4 h (aldosterona plasmática), supresión con fludrocortisona y prueba de captopril.', interpretacion: 'Sobrecarga oral: menos de 10 µg/24 h, improbable; más de 12 (Mayo) o 14 (Cleveland), muy probable. Infusión en decúbito: menos de 5 ng/dL, improbable; más de 10, muy probable; 5 a 10, indeterminado. Infusión sentado o fludrocortisona: más de 6 ng/dL confirma. Captopril: la aldosterona normal baja más de 30%. No hacerlas con HTA grave no controlada, insuficiencia renal, arritmia o hipopotasemia grave.' },
      { nombre: 'Cateterismo de venas suprarrenales: lateralización', componentes: 'Sección 3.2 de la Endocrine Society 2016.', formula: 'Cociente aldosterona/cortisol de cada vena (corrige la dilución), del lado alto frente al bajo.', interpretacion: 'Con cosintropina en infusión continua: más de 4:1, exceso unilateral; menos de 3:1, bilateral; entre 3 y 4, interpretar con la clínica y la TC o repetir. Sin cosintropina, algunos aceptan más de 2:1. Puede omitirse en el menor de 35 años con hipopotasemia espontánea, aldosterona de más de 30 ng/dL y un único adenoma típico en la TC.' },
      { nombre: 'Fármacos y factores que alteran el cociente', componentes: 'Tabla 12 de la ESC 2024 y Tabla 4 de la Endocrine Society 2016.', formula: 'Efecto sobre la aldosterona, la renina y el cociente.', interpretacion: 'Retirar al menos 4 semanas: espironolactona, eplerenona, amilorida, triamtereno, diuréticos que eliminan potasio y regaliz. Si el resultado no es diagnóstico y la PA lo permite, 2 semanas: betabloqueantes, agonistas alfa-2, AINE, IECA, ARA-II y dihidropiridinas. No interfieren: verapamilo de liberación lenta, hidralazina, prazosina, doxazosina, terazosina. Corregir la hipopotasemia y no restringir la sal. La ESC y la AHA/ACC aceptan cribar sin cambiar el tratamiento e interpretar el resultado con los fármacos.' },
      { nombre: 'Revascularización de la estenosis de la arteria renal (calculadora disponible)', componentes: 'Recommendation Table 31 de la ESC 2024 y recomendaciones de la sección 3.2.3.2 de la AHA/ACC 2025.', formula: 'Causa (aterosclerosis o displasia fibromuscular), grado de la estenosis y situación clínica.', interpretacion: 'Displasia significativa: angioplastia sin stent (ESC IIa C; AHA/ACC 2b C-LD). Aterosclerótica: tratamiento médico (AHA/ACC 1 A); stent si es significativa (70 a 99%, o 50 a 69% con dilatación posestenótica o gradiente) y hay IC recurrente, angina inestable o edema pulmonar súbito pese al tratamiento máximo, HTA resistente, riñón pequeño unilateral o ERC, o estenosis bilateral o de riñón único (ESC IIb C).' },
      { nombre: 'Gravedad de la apnea por el índice de apnea-hipopnea', componentes: 'Sección 7.6.4 de la ESC 2024.', formula: 'Número medio de apneas e hipopneas por hora de sueño en la poligrafía o la polisomnografía.', interpretacion: 'Más de 5: apnea. Leve, menos de 15: pérdida de peso e higiene del sueño. Moderada, 15 a 30, y grave, más de 30: CPAP. El tema Apnea del sueño trae la calculadora del índice y la del STOP-Bang.' },
      { nombre: 'Supresión con 1 mg de dexametasona', componentes: 'Pituitary Society 2021 y ESE 2023 de incidentaloma.', formula: '1 mg de dexametasona entre las 23 h y la medianoche; cortisol sérico a las 8 h.', interpretacion: 'Menos de 1,8 µg/dL (50 nmol/L): normal; descarta el Cushing y la secreción autónoma del incidentaloma. Más de 1,8 sin signos de Cushing manifiesto en un incidentaloma: secreción autónoma leve de cortisol (ESE). Más de 5 µg/dL (138 nmol/L) suele indicar un Cushing manifiesto del incidentaloma (Pituitary Society).' }
    ]
  },
  complicaciones: [
    {
      nombre: 'HTA secundaria: sospecha y cribado',
      color: '#4f3d6b',
      definicion: 'HTA con una causa identificable, a menudo tratable. Según la definición y la cohorte, afecta al 10 a 35% de los hipertensos y hasta al 50% de los resistentes (ESC), o se identifica en el 5 a 25% de los adultos hipertensos (AHA/ACC). Si la causa se diagnostica y se trata bien, el control de la PA mejora y el riesgo cardiovascular baja.',
      fisiopatologia: 'Cada causa sube la PA por su mecanismo: exceso de aldosterona con renina suprimida, activación del sistema renina-angiotensina por hipoperfusión renal, obstrucción intermitente de la vía aérea durante el sueño, catecolaminas, cortisol o enfermedad del parénquima renal. Si el diagnóstico se retrasa, el remodelado vascular y el daño renal pueden dejar HTA residual aunque se elimine la causa: la curación es más probable cuanto antes se diagnostica.',
      epidemiologia: 'Prevalencias de la Tabla 10 de la AHA/ACC: apnea del sueño 25 a 50%, hiperaldosteronismo 5 a 25%, fármacos o alcohol 2 a 20%, ERC 14%, renovascular 0,1 a 5%; hipo e hipertiroidismo menos de 1%, feocromocitoma menos de 0,6%, coartación 0,1%, Cushing menos de 0,1%. En el adulto joven hipertenso, 15 a 30% en centros de referencia (ESC). Se criba muy poco: el hiperaldosteronismo, en alrededor de 2% de los resistentes y 4% de los hipopotasémicos que deberían estudiarse (ESC).',
      factores_riesgo: [
        'HTA resistente',
        'HTA de grado o estadio 2',
        'Inicio antes de los 30 años (AHA/ACC) o diagnóstico antes de los 40 (ESC)',
        'Inicio brusco, o pérdida del control en una HTA antes controlada',
        'HTA diastólica en el anciano',
        'Daño de órgano desproporcionado a la duración o la gravedad',
        'Hipopotasemia espontánea o por diuréticos'
      ],
      clinica: 'Casi siempre sin síntomas propios. Las pistas están en la historia (fármacos y sustancias, ronquido, crisis paroxísticas, antecedentes familiares), en la exploración (soplo abdominal sistólico-diastólico, pulsos femorales ausentes o PA más alta en los brazos que en las piernas, estigmas de Cushing, manchas café con leche, riñones palpables) y en el laboratorio básico (hipopotasemia, creatinina, sedimento).',
      criterios_dx: 'Ante signos, síntomas o antecedentes sugestivos, cribado dirigido de la causa (ESC I B; AHA/ACC 1 C-EO). Antes de los 40 años, cribado completo de las causas principales, salvo el joven obeso, en quien se empieza por la apnea (ESC I B). Hiperaldosteronismo: en la HTA resistente con o sin hipopotasemia (AHA/ACC 1 B-NR); la ESC propone considerarlo en todo adulto con HTA confirmada de 140/90 o más (IIa B). Cada cribado positivo se confirma con su prueba específica, idealmente con un especialista en esa forma (AHA/ACC 2a C-EO).',
      laboratorio: 'Básico: creatinina, sodio y potasio, filtrado glomerular, tira reactiva de orina para sangre y proteínas y cociente albúmina/creatinina. Según la sospecha: cociente aldosterona/renina; metanefrinas libres en plasma o fraccionadas en orina de 24 h; cortisol libre urinario de 24 h o supresión con dexametasona; TSH; PTH, calcio y fósforo.',
      imagen: 'Ecografía renal para el parénquima; eco-Doppler de arterias renales, angio-TC o angio-RM abdominal para la renovascular; ecocardiograma y angio-TC de aorta para la coartación; TC suprarrenal tras confirmar un hiperaldosteronismo.',
      complementarios: 'Poligrafía o polisomnografía nocturna si se sospecha apnea, con cuestionarios validados (STOP-Bang, Berlín) u oximetría como cribado. MAPA: confirma la HTA, y un patrón sin descenso nocturno orienta a apnea.',
      dx_diferencial: 'Seudorresistencia: mala adherencia, bata blanca, técnica de medida deficiente, calcificación braquial marcada (fenómeno de Osler) e inercia terapéutica (dosis bajas, combinaciones inadecuadas). Resistencia sin causa secundaria: obesidad, sedentarismo, exceso de sodio y de alcohol. Y la estenosis renal «espectadora» de un hipertenso esencial, que no causa su HTA.',
      tx_medico: 'Tratar la causa cuando se encuentra. La PA se sigue tratando durante el estudio: para cribar el hiperaldosteronismo se mantienen la mayoría de los antihipertensivos, salvo los antagonistas mineralocorticoides (AHA/ACC 1 C-EO). Un cribado positivo se deriva para confirmar y tratar (AHA/ACC 2a C-EO); las formas raras, a un centro especializado (ESC).',
      tx_farmacologico: 'Según la causa: antagonista mineralocorticoide en el hiperaldosteronismo bilateral; bloqueo alfa y después beta antes de operar un feocromocitoma; bloqueadores del SRA en la renovascular no revascularizada, vigilando la función renal; retirada del fármaco causante. Si hay que cambiar fármacos para un cribado limpio del hiperaldosteronismo, los calcioantagonistas de acción larga y los alfabloqueantes no interfieren con el cociente (ESC).',
      tx_intervencionista: 'Suprarrenalectomía laparoscópica en el hiperaldosteronismo unilateral y en el feocromocitoma; angioplastia sin stent en la displasia fibromuscular y, en casos seleccionados, con stent en la estenosis aterosclerótica; CPAP en la apnea moderada o grave.',
      criterios_uci: 'Emergencia hipertensiva por una crisis adrenérgica de feocromocitoma y edema pulmonar súbito por estenosis de la arteria renal (síndrome de Pickering): ver esas fichas.',
      criterios_tips: 'Adulto joven: las causas principales son los fármacos (anticonceptivos combinados, antigripales), el hiperaldosteronismo, igual de frecuente a cualquier edad, la displasia fibromuscular en la mujer joven y, en el obeso, la apnea. Embarazo: la causa secundaria más frecuente es la ERC; una HTA que aparece en el primer trimestre obliga a pensar en hiperaldosteronismo.',
      criterios_trasplante: 'HTA resistente: considerar la derivación a un centro con experiencia en hipertensión (ESC IIa B). Cribado positivo de cualquier forma: al especialista (AHA/ACC 2a C-EO). Formas raras (genéticas, Cushing, tiroides, paratiroides, coartación, acromegalia): centro especializado (ESC).',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Tras tratar la causa, seguir midiendo la PA: el remodelado vascular de un diagnóstico tardío puede dejar HTA residual.',
      pronostico: 'Bien diagnosticada y tratada, la HTA secundaria mejora su control y reduce el riesgo cardiovascular. La curación es más probable cuanto antes se encuentra la causa.',
      algoritmo: [
        '¿Pista? Resistente, joven, inicio brusco, hipopotasemia, daño desproporcionado',
        'Descartar seudorresistencia y fármacos o sustancias presoras',
        'Cribado dirigido con la prueba de cada causa',
        'Positivo: confirmar con la prueba específica y un especialista',
        'Tratar la causa y seguir midiendo la PA'
      ]
    },
    {
      nombre: 'Hiperaldosteronismo primario',
      color: '#6b3d5a',
      figura: 'algoritmo-hiperaldosteronismo',
      definicion: 'Grupo de trastornos en que la producción de aldosterona es inapropiadamente alta para el estado de sodio y volumen, relativamente autónoma de sus reguladores (angiotensina II y potasio) y no se suprime por completo con la sobrecarga de sodio (AHA/ACC). Es la causa más frecuente de HTA secundaria (síndrome de Conn).',
      fisiopatologia: 'La aldosterona expande el volumen intravascular, retiene sodio, aumenta la eliminación de potasio y suprime la renina; además daña el corazón, los vasos y el riñón más allá de lo que explica la PA. En dos tercios se debe a hiperplasia suprarrenal bilateral; en un tercio, a producción unilateral (adenoma productor de aldosterona, menos a menudo hiperplasia unilateral y rara vez carcinoma). Formas familiares: el tipo 1, remediable con glucocorticoides, y el tipo 3, por mutaciones de KCNJ5.',
      epidemiologia: '5 a 10% de los hipertensos y 20% de los resistentes (AHA/ACC). Su prevalencia crece con la gravedad: 5 a 10% en el estadio 1 y 11 a 22% en el estadio 2, y hasta 12% con PA de más de 180/110 (ESC). Es igual de frecuente en todas las edades. Se criba en una minoría ínfima de quienes deberían estudiarse.',
      factores_riesgo: [
        'HTA resistente, con o sin hipopotasemia',
        'Hipopotasemia espontánea o inducida por diuréticos',
        'Apnea obstructiva del sueño',
        'Incidentaloma suprarrenal',
        'Antecedente familiar de HTA temprana o ictus antes de los 40 años',
        'Familiar de primer grado hipertenso de un paciente con hiperaldosteronismo',
        'FA o daño de órgano desproporcionado'
      ],
      clinica: 'Casi siempre asintomático. La hipopotasemia lo sugiere mucho, pero solo aparece en el 20 a 50% (AHA/ACC): una potasemia normal no lo descarta. Puede haber debilidad muscular, calambres o tetania, arritmias por la hipopotasemia (sobre todo FA) y daño de órgano desproporcionado a la PA.',
      criterios_dx: 'Tres pasos. 1) Cribado con aldosterona, renina y su cociente (AHA/ACC 1 C-LD; Endocrine Society, fuerte): positivo con cociente de 30 o más (aldosterona en ng/dL, actividad de renina en ng/mL/h; otros usan 20 o 40), aldosterona de 10 ng/dL o más y renina suprimida (menos de 1 ng/mL/h). 2) Confirmación con una o más pruebas de supresión: sobrecarga oral de sodio, infusión salina, fludrocortisona o captopril (Endocrine Society, fuerte); se puede omitir con hipopotasemia espontánea, renina indetectable y aldosterona de más de 20 ng/dL (débil). 3) Subtipo: TC suprarrenal en todos y cateterismo de venas suprarrenales si se plantea la cirugía.',
      laboratorio: 'Cociente por la mañana, tras al menos 2 horas levantado y 5 a 15 minutos sentado, con el potasio corregido (la hipopotasemia da falsos negativos) y sin restricción de sal. Falsos positivos: betabloqueantes, agonistas alfa-2, AINE, drospirenona, 65 años o más e insuficiencia renal. Falsos negativos: IECA, ARA-II, diuréticos, hipopotasemia y restricción de sodio. Los antagonistas mineralocorticoides se retiran idealmente 4 semanas antes (AHA/ACC). Infusión de 2 L de suero fisiológico en 4 h: aldosterona final de menos de 5 ng/dL, improbable; de más de 10, muy probable.',
      imagen: 'TC suprarrenal en todos los confirmados (Endocrine Society, fuerte): descarta una masa grande que pueda ser un carcinoma (más de 4 cm o con aspecto sospechoso) y orienta al radiólogo y al cirujano. La TC no decide el lado: lo decide el cateterismo de venas suprarrenales.',
      complementarios: 'Cateterismo de venas suprarrenales por un radiólogo experto si la cirugía es factible y deseada (Endocrine Society, fuerte): con cosintropina, un cociente aldosterona/cortisol de más de 4:1 entre los dos lados indica exceso unilateral, y de menos de 3:1, bilateral. La ESC admite como alternativa la imagen funcional con trazadores. Estudio genético del tipo 1 si empieza antes de los 20 años o hay antecedentes familiares de hiperaldosteronismo o ictus antes de los 40 (débil).',
      dx_diferencial: 'HTA con hipopotasemia y aldosterona y renina bajas: hiperplasia suprarrenal congénita y otros excesos de mineralocorticoide, como el síndrome de Liddle o el regaliz (ver Formas monogénicas). Con renina alta, pensar en otra cosa: una renina muy elevada orienta a la HTA renovascular, y los diuréticos la suben.',
      tx_medico: 'Controlar la PA y la hipopotasemia antes de operar, aunque obligue a retrasar la cirugía y añadir un antagonista mineralocorticoide. Si el cribado es positivo y el paciente no puede o no quiere seguir estudiándose, se trata con antagonista mineralocorticoide (Endocrine Society, fuerte).',
      tx_farmacologico: 'Bilateral, o unilateral que no se opera: antagonista del receptor mineralocorticoide (Endocrine Society, fuerte), con espironolactona de primera elección y eplerenona como alternativa. La dosis de espironolactona difiere entre las fuentes: la Endocrine Society empieza con 12,5 a 25 mg/día y sube despacio hasta 100 mg; la ESC da 50 a 100 mg como dosis eficaz habitual, ampliable a 300 a 400 mg. Su ginecomastia depende de la dosis (6,9% con 50 mg o menos; 52% con 150 mg o más). Eplerenona: 25 mg cada 12 horas, menos potente y con menos efectos sexuales. Con filtrado de menos de 60, con precaución por la hiperpotasemia; en el estadio 4, evitarlos. Tipo 1: la dosis más baja de glucocorticoide que normalice la PA y el potasio.',
      tx_intervencionista: 'Suprarrenalectomía laparoscópica unilateral en el hiperaldosteronismo unilateral documentado, adenoma o hiperplasia (Endocrine Society, fuerte). Sin cateterismo puede operarse el menor de 35 años con hipopotasemia espontánea, exceso marcado de aldosterona y un adenoma unilateral típico en la TC (débil). En la bilateral la cirugía no es una opción (ESC).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Edad avanzada o comorbilidad importante: la cirugía del unilateral suele dejarse de lado y se trata con fármacos (ESC). Embarazo: el tipo 1 se trata con dexametasona a dosis bajas, sin efectos glucocorticoides y segura en la gestación (ESC). Incidentaloma con HTA o hipopotasemia sin explicar: cociente aldosterona/renina (ESE).',
      criterios_trasplante: 'Cribado positivo, o sospecha que persiste por una renina suprimida o un daño de órgano desproporcionado: derivar al especialista en hipertensión o al endocrinólogo (AHA/ACC 1 C-EO).',
      seguimiento_hospitalario: 'Tras la suprarrenalectomía: aldosterona y renina poco después (la renina puede tardar en caer); retirar el potasio el primer día, suspender la espironolactona y reducir los antihipertensivos; sueros sin cloruro potásico salvo potasio de menos de 3,0 mmol/L (ver Hiperpotasemia tras la suprarrenalectomía).',
      seguimiento_ambulatorio: 'La PA se normaliza o mejora al máximo entre 1 y 6 meses tras la cirugía y puede seguir bajando hasta un año. La curación bioquímica puede comprobarse con una prueba de supresión a partir de los 3 meses. Con tratamiento médico, vigilar potasio y función renal: tratar la enfermedad desenmascara a menudo un filtrado más bajo que la hiperfiltración ocultaba.',
      pronostico: 'Tras la cirugía, la PA y el potasio mejoran en casi el 100%, y la HTA se cura (menos de 140/90 sin fármacos) en alrededor de la mitad (35 a 80%). La persistencia se debe sobre todo a una HTA esencial coexistente, la edad y la HTA de larga evolución. Un metaanálisis observacional sugiere menos eventos cardiovasculares y mortalidad con la cirugía que con fármacos (AHA/ACC).',
      algoritmo: [
        'Indicación: resistente, hipopotasemia, apnea, incidentaloma, familia',
        'Cociente aldosterona/renina sin suspender la mayoría de los fármacos',
        'Positivo: prueba de supresión (salvo K bajo, renina indetectable y aldosterona >20)',
        'TC suprarrenal; cateterismo de venas si se plantea cirugía',
        'Unilateral: suprarrenalectomía; bilateral: espironolactona'
      ]
    },
    {
      nombre: 'HTA renovascular',
      color: '#3d5a73',
      definicion: 'HTA causada por una estenosis u oclusión de la arteria renal que baja la presión de perfusión renal hasta activar el sistema renina-angiotensina-aldosterona (ESC). Una estenosis es hemodinámicamente significativa cuando restringe el flujo, en general en más de 75% (AHA/ACC).',
      fisiopatologia: 'La hipoperfusión renal activa el sistema renina-angiotensina-aldosterona y sube la PA. La aterosclerosis causa alrededor del 90% de las estenosis, sobre todo en el mayor. La displasia fibromuscular, enfermedad sistémica no aterosclerótica de las arterias musculares medianas, predomina en jóvenes y mujeres. Una estenosis puede ser «espectadora» en un hipertenso esencial sin ser la causa de su HTA.',
      epidemiologia: 'Hay enfermedad renovascular aterosclerótica en el 14 a 40% de los hipertensos, pero solo una fracción pequeña (0,1 a 5%) es hemodinámicamente significativa. La displasia fibromuscular afecta en 90% a mujeres, con edad media de 53 años, y casi con la misma frecuencia a las arterias renales y a las carótidas.',
      factores_riesgo: [
        'Aterosclerosis en varios territorios',
        'Más de 60 años con un cambio agudo de la PA (aterosclerosis)',
        'Menos de 40 años, sobre todo mujer (displasia fibromuscular)',
        'HTA resistente, de inicio o empeoramiento brusco',
        'Riñón pequeño o asimetría renal sin explicar'
      ],
      clinica: 'HTA resistente, de inicio o empeoramiento bruscos o cada vez más difícil de controlar; edema pulmonar súbito (aterosclerosis); soplo abdominal sistólico-diastólico o soplos carotídeos o femorales; caída aguda del filtrado al iniciar un bloqueador del SRA. En la displasia: migraña, acúfeno pulsátil, disecciones o aneurismas arteriales.',
      criterios_dx: 'Imagen: eco-Doppler de arterias renales con el índice de resistencia de ambos lados, angio-TC o angio-RM abdominal (ESC); la angiografía renal selectiva confirma (AHA/ACC). Para la ESC es significativa una estenosis de 70 a 99%, o de 50 a 69% con dilatación posestenótica o gradiente translesional significativo. En la displasia, angio-TC o angio-RM de la cabeza a la pelvis, porque es sistémica (ESC).',
      laboratorio: 'Electrolitos (sodio, potasio, cloro y bicarbonato) y creatinina (AHA/ACC). Una renina muy elevada orienta a la renovascular, aunque es poco sensible (ESC). Filtrado y albuminuria: la ausencia de albuminuria grave se asocia a mejores resultados tras la intervención (AHA/ACC).',
      imagen: 'Eco-Doppler renal como primera prueba, que muestra además el tamaño y la asimetría; angio-TC o angio-RM abdominal; angiografía selectiva para confirmar.',
      complementarios: 'En la displasia, buscar lesiones en las carótidas, las coronarias y otras arterias grandes, que pueden disecarse si la PA no se controla.',
      dx_diferencial: 'Estenosis «espectadora» en una HTA esencial. Hiperaldosteronismo, que suprime la renina en lugar de elevarla. Otras arteriopatías no ateroscleróticas, como la arteritis de Takayasu.',
      tx_medico: 'Aterosclerótica: tratamiento médico de entrada (AHA/ACC 1 A), con el enfoque del ensayo CORAL: antihipertensivos que incluyan un bloqueador del SRA, estatina de alta intensidad, dejar de fumar, control de la HbA1c en el diabético y antiagregante. Ningún ensayo ha demostrado ventaja clara de revascularizar sobre este tratamiento.',
      tx_farmacologico: 'Bloqueadores del SRA como fármacos de elección cuando no se revasculariza, vigilando la función renal a lo largo del tiempo: pueden causar insuficiencia renal aguda con estenosis bilateral apretada o en un riñón único funcionante (ESC). En la aterosclerótica, además, estatina de alta intensidad y antiagregante (AHA/ACC).',
      tx_intervencionista: 'Displasia fibromuscular con estenosis significativa: angioplastia sin stent (ESC IIa C; AHA/ACC 2b C-LD), que puede curar la HTA, sobre todo si es reciente o resistente. Aterosclerótica significativa: stent si fracasa el tratamiento médico, con IC recurrente, angina inestable o edema pulmonar súbito, HTA resistente, riñón pequeño unilateral sin explicar o ERC, o estenosis bilateral o de un riñón único viable (ESC IIb C); la AHA/ACC lo considera razonable con HTA resistente, empeoramiento renal o IC aguda (2a C-EO). Siempre en centros con experiencia, por el riesgo de reestenosis.',
      criterios_uci: 'Edema pulmonar súbito y recurrente (síndrome de Pickering): ver esa ficha.',
      criterios_tips: 'Mujer joven hipertensa: pensar en displasia fibromuscular (ESC). Más de 60 años con aterosclerosis y un cambio agudo de la PA o edema pulmonar súbito: pensar en estenosis aterosclerótica.',
      criterios_trasplante: 'La angioplastia y el stent se hacen en centros con experiencia (ESC).',
      seguimiento_hospitalario: 'Tras iniciar o subir un IECA o ARA-II, creatinina, potasio y PA en 2 a 4 semanas (KDIGO); en la estenosis bilateral o de riñón único, vigilancia estrecha de la función renal (ESC).',
      seguimiento_ambulatorio: 'Función renal a largo plazo mientras se usen bloqueadores del SRA. Tras el stent, vigilar la reestenosis.',
      pronostico: 'La estenosis aterosclerótica significativa conlleva un riesgo cardiovascular y renal muy alto; sin control puede llevar a HTA no controlada, edema pulmonar recurrente y enfermedad renal terminal (ESC). En la displasia, la angioplastia puede curar la HTA (AHA/ACC).',
      algoritmo: [
        'Pista: resistente, brusca, edema pulmonar súbito, soplo, asimetría renal, mujer joven',
        'Eco-Doppler renal; angio-TC o angio-RM',
        'Displasia: angioplastia sin stent',
        'Aterosclerosis: bloqueador del SRA, estatina y antiagregante',
        'Fracaso (resistente, deterioro renal, IC): stent en centro experto'
      ]
    },
    {
      nombre: 'Apnea obstructiva del sueño',
      color: '#2f5d62',
      definicion: 'Obstrucción intermitente de la vía aérea superior durante el sueño, con hipoxia y sueño fragmentado; causa frecuente de HTA secundaria. Se confirma con un índice de apnea-hipopnea de más de 5 por hora: leve hasta 15, moderada de 15 a 30 y grave por encima de 30 (ESC). El diagnóstico y el tratamiento completos están en Apnea del sueño.',
      fisiopatologia: 'La obstrucción repetida de la vía aérea en el sueño se asocia a HTA nocturna y a HTA resistente, con pérdida del descenso nocturno de la PA. La obesidad es su principal factor de riesgo.',
      epidemiologia: '25 a 50% de los hipertensos (AHA/ACC), y hasta 60% de los resistentes tiene rasgos de apnea (ESC). La moderada a grave se asocia a más HTA, eventos cardiovasculares y mortalidad (AHA/ACC).',
      factores_riesgo: [
        'Obesidad',
        'Cuello ancho (más de 17 pulgadas en el varón, 16 en la mujer)',
        'Mallampati 3 o 4',
        'HTA resistente',
        'Patrón sin descenso nocturno o con ascenso en el MAPA',
        'FA'
      ],
      clinica: 'Ronquido, apneas presenciadas, atragantamiento o jadeo durante el sueño, sueño inquieto con despertares, somnolencia diurna, fatiga y falta de concentración. La ausencia de síntomas no la descarta (ESC).',
      criterios_dx: 'Sospecharla en el hipertenso con síntomas, en todo resistente y con un patrón sin descenso nocturno en el MAPA, sobre todo si es obeso (ESC). En el joven obeso hipertenso, el estudio de causa secundaria empieza por la apnea (ESC I B). Cribado con cuestionarios validados (STOP-Bang, Berlín) u oximetría nocturna; confirmación con poligrafía o polisomnografía: índice de apnea-hipopnea de más de 5 (ESC; AHA/ACC).',
      laboratorio: 'La apnea es en sí una indicación de cribar el hiperaldosteronismo con el cociente aldosterona/renina (AHA/ACC 1 C-EO; Endocrine Society).',
      imagen: 'No aplica.',
      complementarios: 'Poligrafía o polisomnografía, que da el índice y la posición en que ocurren las apneas; polisomnografía en vez de estudio domiciliario si se sospecha un trastorno del sueño no respiratorio, como la narcolepsia.',
      dx_diferencial: 'Trastornos del sueño no respiratorios, como la narcolepsia, que piden polisomnografía (AHA/ACC). Hiperaldosteronismo, que se asocia con frecuencia y debe cribarse.',
      tx_medico: 'Apnea leve: pérdida de peso y consejos de higiene del sueño (ESC). En el hipertenso con sobrepeso u obesidad, la pérdida de peso combinada con CPAP baja la sistólica unos 8 mmHg (AHA/ACC 2a B-R).',
      tx_farmacologico: 'Los antihipertensivos tratan la HTA del paciente con apnea (AHA/ACC). En la obesidad con apnea moderada a grave, la tirzepatida bajó la PA frente a placebo a las 48 semanas (SURMOUNT-OSA).',
      tx_intervencionista: 'CPAP en la moderada y la grave: suele mejorar el control y ayuda a resolver la HTA resistente (ESC); baja la PA 2 a 5 mmHg y es útil en la resistente con apnea moderada a grave (AHA/ACC 2a B-R). No ha demostrado prevenir eventos cardiovasculares ni muerte. Si no se tolera, valoración por otorrinolaringología con endoscopia del sueño inducido, como paso a una cirugía correctora (ESC); la cirugía y la estimulación del hipogloso no han mostrado beneficio sobre la PA en ensayos grandes (AHA/ACC).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'La HTA de la apnea suele ser nocturna, y el MAPA la descubre. El joven obeso hipertenso empieza por aquí antes que por otras causas.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Revisar la adherencia a la CPAP, de la que depende el beneficio: en HIPARCO-2, quienes la usaban 4 horas o más por noche bajaron la PA de 24 horas y la nocturna frente a los no adherentes.',
      pronostico: 'La apnea moderada a grave se asocia a más HTA, eventos cardiovasculares y mortalidad; la CPAP baja la PA pero no ha demostrado reducir los eventos.',
      algoritmo: [
        'Hipertenso con ronquido, somnolencia, obesidad, resistencia o patrón sin descenso',
        'STOP-Bang, Berlín u oximetría nocturna',
        'Poligrafía o polisomnografía: índice de apnea-hipopnea',
        'Leve: peso e higiene del sueño; moderada o grave: CPAP',
        'Cribar también el hiperaldosteronismo'
      ]
    },
    {
      nombre: 'Enfermedad renal parenquimatosa',
      color: '#3f6b52',
      definicion: 'HTA causada o agravada por una enfermedad del parénquima renal. Es de las causas secundarias frecuentes (14% en la Tabla 10 de la AHA/ACC) y la más frecuente durante el embarazo (ESC). El manejo completo de la ERC está en Enfermedad renal crónica.',
      fisiopatologia: 'No aplica.',
      epidemiologia: '14% de los hipertensos en la tabla de causas de la AHA/ACC. En el embarazo, la ERC es la causa secundaria más frecuente (ESC).',
      factores_riesgo: [
        'Diabetes',
        'Obstrucción urinaria',
        'Hematuria',
        'Abuso de analgésicos',
        'Antecedente familiar de poliquistosis renal'
      ],
      clinica: 'Frecuencia urinaria, nocturia e incontinencia; masa abdominal o riñones grandes palpables en la poliquistosis; palidez (AHA/ACC).',
      criterios_dx: 'Cribado (ESC): creatinina, sodio y potasio, filtrado glomerular, tira reactiva de orina para sangre y proteínas, cociente albúmina/creatinina y ecografía renal. La AHA/ACC añade cloro y bicarbonato, sedimento y cistatina C. Después, las pruebas que buscan la causa de la ERC.',
      laboratorio: 'Creatinina y filtrado, electrolitos (sodio, potasio, cloro, bicarbonato), tira reactiva y sedimento, cociente albúmina/creatinina y cistatina C.',
      imagen: 'Ecografía renal: tamaño, asimetría, quistes, obstrucción.',
      complementarios: 'Pruebas dirigidas a la causa de la ERC.',
      dx_diferencial: 'HTA renovascular: asimetría renal, soplo abdominal y caída del filtrado con los bloqueadores del SRA.',
      tx_medico: 'Objetivo de sistólica de menos de 120 mmHg si se tolera, con la PA medida de forma estandarizada (KDIGO, 2B); menos intensivo con esperanza de vida muy limitada o hipotensión postural sintomática.',
      tx_farmacologico: 'IECA o ARA-II a la dosis más alta tolerada si hay albuminuria: grave sin diabetes (KDIGO 1B), moderada sin diabetes (2C), moderada a grave con diabetes (1B). No combinar IECA, ARA-II e inhibidor directo de la renina (1B). Mantenerlos salvo que la creatinina suba más de 30% en 4 semanas. Los antagonistas mineralocorticoides son eficaces en la HTA refractaria, con riesgo de hiperpotasemia y de caída reversible del filtrado.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Embarazo: es la causa secundaria más frecuente de HTA en la gestante (ESC).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Creatinina, potasio y PA en 2 a 4 semanas tras iniciar o subir un IECA o ARA-II (KDIGO). El resto del seguimiento está en Enfermedad renal crónica.',
      pronostico: 'No aplica.',
      algoritmo: [
        'Hipertenso con creatinina alta, albuminuria, hematuria o riñones anormales',
        'Filtrado, cociente albúmina/creatinina, sedimento y ecografía renal',
        'Buscar la causa de la ERC',
        'Sistólica de menos de 120 si se tolera',
        'IECA o ARA-II si hay albuminuria; nunca combinados'
      ]
    },
    {
      nombre: 'Feocromocitoma y paraganglioma',
      color: '#8c3a34',
      definicion: 'Tumores productores de catecolaminas: el feocromocitoma, suprarrenal, y el paraganglioma, extrasuprarrenal (menos de 10%), derivado de nervios simpáticos y no simpáticos (ESC). Forma rara de HTA secundaria: menos de 0,2% de los hipertensos (ESC) o menos de 0,6% (AHA/ACC).',
      fisiopatologia: 'Los simpáticos suelen ser secretores y dan HTA crónica, episódica o lábil; las crisis adrenérgicas causan emergencias hipertensivas. La secreción de catecolaminas es muy variable, mientras que la de metanefrinas es continua, y por eso se prefieren para el cribado. Hay hipovolemia periférica por redistribución del volumen hacia el territorio cardiopulmonar.',
      epidemiologia: 'Más de 35% de los no sindrómicos se deben a mutaciones germinales, y algunas, como las de la succinato deshidrogenasa B, conllevan riesgo de tumor maligno. Suelen descubrirse de forma incidental (ESC).',
      factores_riesgo: [
        'Antecedente familiar de feocromocitoma o paraganglioma',
        'Portador de una mutación germinal predisponente',
        'Síndromes asociados, como la neurofibromatosis',
        'Incidentaloma suprarrenal sin rasgos de adenoma benigno'
      ],
      clinica: 'Presentación muy heterogénea: HTA paroxística o crisis sobre una HTA mantenida, «crisis» con cefalea, sudoración, palpitaciones y piloerección, labilidad de la PA, HTA resistente e hipotensión ortostática. En la piel, manchas café con leche o neurofibromas (AHA/ACC).',
      criterios_dx: 'Sospecharlo ante síntomas de exceso de catecolaminas, formas sindrómicas, antecedentes familiares o portadores de una mutación (ESC). Cribado con metanefrina y normetanefrina libres en plasma o fraccionadas en orina de 24 h; las plasmáticas, en condiciones estándar: en decúbito y con una cánula IV ya colocada (AHA/ACC). Localización con TC o RM de abdomen y pelvis y PET/TC con Ga-DOTATATE.',
      laboratorio: 'Metanefrinas libres en plasma o fraccionadas en orina de 24 h, preferidas a las catecolaminas (ESC; AHA/ACC). En un incidentaloma se miden si la lesión no tiene rasgos típicos de adenoma benigno (más de 10 UH en la TC sin contraste): con 10 UH o menos, la probabilidad de feocromocitoma es casi nula (ESE R3.9).',
      imagen: 'TC o RM de abdomen y pelvis; PET/TC con Ga-DOTATATE (AHA/ACC). La mutación germinal, si existe, orienta también la elección de la imagen funcional (ESC).',
      complementarios: 'Estudio genético: más de 35% de los no sindrómicos son germinales, y el hallazgo cambia el manejo del paciente y de su familia (ESC).',
      dx_diferencial: 'Cuadros adrenérgicos por sustancias: cocaína, anfetaminas, efedrina, IMAO, retirada brusca de clonidina (AHA/ACC). En la masa suprarrenal, el adenoma no funcionante o productor de otra hormona (ESE).',
      tx_medico: 'Un tumor identificado se extirpa tras una preparación farmacológica adecuada, porque los secretores pueden causar eventos mortales sin aviso. Los líquidos se manejan con cuidado por la hipovolemia periférica (ESC).',
      tx_farmacologico: 'Preparación: doxazosina o terazosina y después un betabloqueante, que suelen controlar la PA y las crisis (ESC). Crisis adrenérgica: alfabloqueante IV, como la fentolamina, o labetalol IV (ver Crisis adrenérgica).',
      tx_intervencionista: 'Extirpación quirúrgica tras la preparación (ESC). La suprarrenalectomía es el estándar del tumor suprarrenal con exceso hormonal clínicamente significativo (ESE R4.1).',
      criterios_uci: 'Crisis adrenérgica con emergencia hipertensiva, e hipotensión profunda justo después de extirpar el tumor (ESC).',
      criterios_tips: 'Incidentaloma con más de 10 UH sin contraste: descartarlo antes de biopsiar u operar la masa (ESE). Embarazo: es muy raro (0,002% de los embarazos) pero muy grave (ESC).',
      criterios_trasplante: 'Derivar a quien tenga experiencia en esta forma de HTA para el diagnóstico y el tratamiento (AHA/ACC).',
      seguimiento_hospitalario: 'Tras la extirpación, riesgo de hipotensión profunda por la hipovolemia periférica: los líquidos se administran con cuidado (ESC).',
      seguimiento_ambulatorio: 'Con mutación germinal, el resultado guía el seguimiento del paciente y de su familia; algunas mutaciones (succinato deshidrogenasa B) conllevan riesgo de tumor maligno (ESC).',
      pronostico: 'Los tumores secretores pueden causar eventos mortales sin aviso; de ahí que un tumor identificado se extirpe siempre tras prepararlo.',
      algoritmo: [
        'Crisis, labilidad, HTA resistente, familia, mutación o incidentaloma de más de 10 UH',
        'Metanefrinas en plasma (decúbito, con cánula) u orina de 24 h',
        'Positivo: TC o RM y PET con Ga-DOTATATE; estudio genético',
        'Doxazosina o terazosina, y después betabloqueante',
        'Cirugía; vigilar la hipotensión tras la extirpación'
      ]
    },
    {
      nombre: 'HTA por fármacos y sustancias',
      color: '#8a6a2e',
      definicion: 'Elevación de la PA, o pérdida de su control en un hipertenso, causada por fármacos con o sin receta, drogas, productos herbales o alimentos (AHA/ACC). Es de las causas principales de HTA secundaria en el joven (ESC).',
      fisiopatologia: 'Además del efecto propio de cada sustancia, la PA puede cambiar por interacciones entre fármacos o entre un fármaco y un alimento, como la tiramina con los IMAO (AHA/ACC).',
      epidemiologia: '2 a 20% de los hipertensos (AHA/ACC). Los anticonceptivos combinados de estrógeno y progestágeno están entre las causas más frecuentes de HTA farmacológica en la mujer joven, y los inhibidores del VEGF suben la PA en el 80 a 90% de los tratados (ESC).',
      factores_riesgo: [
        'Anticonceptivos con estrógenos',
        'AINE sistémicos',
        'Descongestionantes (fenilefrina, seudoefedrina)',
        'Corticoides sistémicos',
        'Ciclosporina y tacrolimus',
        'Inhibidores del VEGF, de tirosina cinasas y del proteasoma',
        'Estimulantes (anfetaminas, metilfenidato) y antidepresivos (IMAO, IRSN, tricíclicos)',
        'Alcohol, cocaína, metanfetamina, regaliz negro, efedra'
      ],
      clinica: 'A menudo nada propio. Temblor fino, taquicardia y sudoración con la cocaína, la efedrina o los IMAO; dolor abdominal agudo con la cocaína (AHA/ACC).',
      criterios_dx: 'Historia cuidadosa de fármacos con receta y sin ella, drogas, suplementos, bebidas energéticas y productos herbales (ESC; AHA/ACC). Cribado de drogas en orina. Se confirma por la respuesta de la PA a la retirada del agente sospechoso (AHA/ACC).',
      laboratorio: 'Cribado de drogas ilegales en orina (AHA/ACC).',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Feocromocitoma, ante un cuadro adrenérgico por cocaína, anfetaminas, IMAO o retirada de clonidina. Otras causas de HTA secundaria si la PA no baja tras retirar el agente.',
      tx_medico: 'Reducir o suspender el agente y usar alternativas cuando se pueda (AHA/ACC). Anticonceptivos: la ESC no usa los combinados en la hipertensa salvo que no haya otro método aceptable y considera seguros los de solo progestágeno; la AHA/ACC admite dosis bajas de etinilestradiol (20 a 30 µg) y los evita con la HTA no controlada. Si el fármaco es imprescindible, se mantiene y se intensifica el antihipertensivo.',
      tx_farmacologico: 'Alternativas de la Tabla 11 de la AHA/ACC: evitar los AINE sistémicos (AINE tópicos, paracetamol por debajo de 4 g/día); descongestionantes el menor tiempo posible, o suero salino o corticoide nasal; con IMAO o IRSN, considerar un ISRS; con ciclosporina, considerar tacrolimus; evitar la clonidina oral como antihipertensivo y retirarla de forma gradual; cafeína por debajo de 300 mg/día. La HTA por antineoplásicos se trata como en la población general (ESC).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Cáncer: la HTA por inhibidores del VEGF, de tirosina cinasas o del proteasoma suele limitar la dosis y puede revertir al interrumpirlos; manejo conjunto con oncología, cardiología y nefrología (ESC). Joven: preguntar por drogas, suplementos y bebidas energéticas (ESC). La retirada brusca de clonidina o tizanidina eleva la PA (AHA/ACC).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Comprobar la respuesta de la PA a la retirada del agente sospechoso, que es lo que confirma el diagnóstico (AHA/ACC).',
      pronostico: 'La HTA por antineoplásicos puede revertir al interrumpir o suspender el tratamiento (ESC).',
      algoritmo: [
        'Historia de fármacos, drogas, suplementos y productos herbales',
        'Cribado de drogas en orina si procede',
        'Retirar o sustituir el agente sospechoso',
        'Si es imprescindible: mantenerlo e intensificar el antihipertensivo',
        'Si la PA no baja al retirarlo: buscar otra causa'
      ]
    },
    {
      nombre: 'Síndrome de Cushing',
      color: '#6b4c2e',
      definicion: 'Exceso de cortisol; causa rara de HTA secundaria (menos de 0,1% en la Tabla 10 de la AHA/ACC). El diagnóstico se retrasa a menudo años por lo insidioso del cuadro (Pituitary Society).',
      fisiopatologia: 'Las pruebas de cribado buscan tres alteraciones del eje: la pérdida del ritmo circadiano (cortisol salival nocturno), la falta de supresión por glucocorticoides (dexametasona) y el aumento del cortisol biodisponible (cortisol libre urinario) (Pituitary Society).',
      epidemiologia: 'Menos de 0,1% de los hipertensos (AHA/ACC). En el incidentaloma, la secreción autónoma leve de cortisol sin Cushing manifiesto aumenta la morbilidad y la mortalidad, sobre todo por debajo de 65 años (ESE).',
      factores_riesgo: [
        'Aumento rápido de peso de distribución central',
        'Hiperglucemia o diabetes de difícil control',
        'Debilidad muscular proximal',
        'Incidentaloma suprarrenal'
      ],
      clinica: 'Aumento rápido de peso central, cara de luna, almohadillas grasas dorsal y supraclavicular, estrías violáceas anchas (de 1 cm), hirsutismo, debilidad muscular proximal, depresión e hiperglucemia (AHA/ACC).',
      criterios_dx: 'Cribado con supresión nocturna con 1 mg de dexametasona, cortisol libre urinario de 24 h o cortisol salival nocturno (ESC; AHA/ACC). No hay una prueba preferida; si se sospecha un tumor suprarrenal, se empieza por la dexametasona (Pituitary Society). Tras 1 mg entre las 23 h y la medianoche, un cortisol de menos de 1,8 µg/dL (50 nmol/L) a las 8 h es una respuesta normal. El cortisol urinario y el salival, en 2 o 3 muestras.',
      laboratorio: 'Falsos positivos de la dexametasona: absorción rápida o malabsorción, inductores del CYP3A4 (fenobarbital, carbamazepina, hipérico) y globulina transportadora alta por estrógenos orales o embarazo. Falsos negativos: fluoxetina, cimetidina, diltiazem. El cortisol urinario es poco fiable con aclaramiento de menos de 60 mL/min o poliuria de más de 5 L; el salival no sirve en el trabajador nocturno (Pituitary Society).',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Hipercortisolismo no neoplásico (seudo-Cushing): trastornos psiquiátricos, alcoholismo, síndrome de ovario poliquístico y obesidad; el cortisol urinario casi siempre queda por debajo de 3 veces lo normal (Pituitary Society). Secreción autónoma leve del incidentaloma: cortisol de más de 1,8 µg/dL tras dexametasona sin signos de Cushing manifiesto (ESE).',
      tx_medico: 'En la secreción autónoma leve, buscar y tratar las comorbilidades atribuibles al cortisol, como la HTA y la diabetes tipo 2 (ESE). El tratamiento del Cushing se hace en un centro especializado (ESC).',
      tx_farmacologico: 'La HTA y la diabetes que acompañan al exceso de cortisol se tratan como corresponde mientras se decide el tratamiento de la causa (ESE).',
      tx_intervencionista: 'Suprarrenalectomía en el tumor suprarrenal unilateral con exceso de cortisol clínicamente significativo (ESE R4.1). En la secreción autónoma leve, puede considerarse si hay comorbilidades relevantes, de forma individualizada.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Trabajador nocturno o con horarios irregulares: la dexametasona es preferible al cortisol salival (Pituitary Society).',
      criterios_trasplante: 'Derivar a un centro especializado (ESC).',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'La secreción autónoma leve de cortisol se asocia a más morbilidad y mortalidad, sobre todo en menores de 65 años (ESE).',
      algoritmo: [
        'Hipertenso con aumento de peso central, estrías, debilidad proximal o hiperglucemia',
        'Dexametasona 1 mg, cortisol libre urinario o salival nocturno',
        'Tumor suprarrenal sospechado: empezar por la dexametasona',
        'Descartar seudo-Cushing y errores de la prueba',
        'Positivo: centro especializado'
      ]
    },
    {
      nombre: 'Coartación de aorta',
      color: '#5c4a32',
      definicion: 'Estrechamiento de la aorta, sin diagnosticar o ya reparado, que causa HTA. Rara: 0,1% en la Tabla 10 de la AHA/ACC.',
      fisiopatologia: 'No aplica.',
      epidemiologia: '0,1% de los hipertensos (AHA/ACC). Se busca en el adulto joven hipertenso, de menos de 30 años.',
      factores_riesgo: [
        'Adulto joven hipertenso (menos de 30 años)',
        'Coartación reparada en la infancia'
      ],
      clinica: 'PA más alta en los brazos que en las piernas, pulsos femorales ausentes, soplo continuo en la espalda o el tórax, o soplo abdominal, y cicatriz de toracotomía izquierda si ya se operó (AHA/ACC).',
      criterios_dx: 'Cribado con ecocardiograma; confirmación con angio-TC de aorta (ESC) o angio-TC o angio-RM torácica y abdominal (AHA/ACC).',
      laboratorio: 'No aplica.',
      imagen: 'Ecocardiograma; angio-TC o angio-RM de aorta torácica y abdominal.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Otras causas de HTA en el joven: fármacos, hiperaldosteronismo, displasia fibromuscular.',
      tx_medico: 'Derivar a un centro especializado para el tratamiento (ESC).',
      tx_farmacologico: 'No aplica.',
      tx_intervencionista: 'Reparación en un centro especializado (ESC).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'La Tabla 10 de la AHA/ACC la incluye tanto sin diagnosticar como ya reparada: en un hipertenso joven, una cicatriz de toracotomía izquierda es una pista.',
      criterios_trasplante: 'Centro especializado (ESC).',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'No aplica.',
      algoritmo: [
        'Hipertenso joven: medir la PA en brazos y piernas y palpar los femorales',
        'Ecocardiograma',
        'Angio-TC o angio-RM de aorta',
        'Centro especializado'
      ]
    },
    {
      nombre: 'Tiroides, paratiroides y acromegalia',
      color: '#3d6b6b',
      definicion: 'Causas endocrinas poco frecuentes de HTA: hipotiroidismo e hipertiroidismo (menos de 1% cada uno), hiperparatiroidismo primario y acromegalia (raros) (AHA/ACC). Cada una tiene su tema: Hipotiroidismo, Hipertiroidismo y tiroiditis, y Metabolismo óseo y mineral.',
      fisiopatologia: 'No aplica.',
      epidemiologia: 'Hipotiroidismo e hipertiroidismo, menos de 1% de los hipertensos cada uno; hiperparatiroidismo primario y acromegalia, raros (AHA/ACC).',
      factores_riesgo: [
        'Bocio o nódulo tiroideo',
        'Hipercalcemia',
        'Rasgos acromegálicos'
      ],
      clinica: 'Hipotiroidismo: piel seca y fría, intolerancia al frío, estreñimiento, ronquera, aumento de peso, reflejo aquíleo lento, edema periorbitario, movimientos lentos, bocio. Hipertiroidismo: piel caliente y húmeda, intolerancia al calor, nerviosismo, temblor fino, palpitaciones, insomnio, pérdida de peso, diarrea, debilidad proximal, retracción palpebral. Hiperparatiroidismo: hipercalcemia, habitualmente sin hallazgos. Acromegalia: rasgos acrales, manos y pies grandes, prominencia frontal, aumento de la talla de zapato, guante o sombrero, cefalea, alteraciones visuales y diabetes (AHA/ACC).',
      criterios_dx: 'Tiroides: TSH (ESC); TSH y T4 libre, con captación y gammagrafía de yodo para el hipertiroidismo (AHA/ACC). Paratiroides: calcio sérico, y PTH para confirmar (AHA/ACC); la ESC pide PTH, calcio y fósforo. Acromegalia: hormona de crecimiento durante la sobrecarga oral de glucosa, IGF-1 para la edad y el sexo y RM hipofisaria (AHA/ACC).',
      laboratorio: 'TSH y T4 libre; calcio, fósforo y PTH; hormona de crecimiento tras sobrecarga de glucosa e IGF-1.',
      imagen: 'Gammagrafía tiroidea con captación de yodo en el hipertiroidismo; RM hipofisaria en la acromegalia (AHA/ACC).',
      complementarios: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Tratar la enfermedad de base (ver sus temas). Las formas raras se derivan a un centro especializado (ESC).',
      tx_farmacologico: 'No aplica.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'Centro especializado para las formas raras: hiperparatiroidismo y acromegalia (ESC).',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'No aplica.',
      algoritmo: [
        'Datos de disfunción tiroidea, hipercalcemia o rasgos acromegálicos',
        'TSH y T4 libre; calcio y PTH; GH tras glucosa e IGF-1',
        'Tratar la causa en su tema o en un centro especializado'
      ]
    },
    {
      nombre: 'Formas monogénicas y otros excesos de mineralocorticoides',
      color: '#5a3d6b',
      definicion: 'Causas raras de HTA, a menudo temprana y con alteraciones del potasio: hiperaldosteronismo familiar tipo 1 (remediable con glucocorticoides), síndrome de Liddle, exceso de regaliz, hiperplasia suprarrenal congénita por déficit de 11-beta o de 17-alfa hidroxilasa y otros excesos de mineralocorticoide con aldosterona y renina bajas (ESC; AHA/ACC).',
      fisiopatologia: 'En la hiperplasia suprarrenal congénita, la desoxicorticosterona (DOC) acumulada actúa como mineralocorticoide, con aldosterona y renina bajas o normales (AHA/ACC). En el familiar tipo 1, la aldosterona depende de la ACTH, y por eso un glucocorticoide que baja la ACTH la corrige (Endocrine Society).',
      epidemiologia: 'Raras (ESC; AHA/ACC). El familiar tipo 1 se sospecha en el hiperaldosteronismo antes de los 20 años o con antecedentes familiares de hiperaldosteronismo o de ictus temprano (Endocrine Society).',
      factores_riesgo: [
        'HTA de inicio temprano',
        'Antecedente familiar de HTA temprana o ictus antes de los 40 años',
        'Consumo de regaliz negro'
      ],
      clinica: 'HTA temprana o resistente con hipopotasemia (a veces hiperpotasemia) y arritmias por la hipopotasemia. Déficit de 11-beta: virilización. Déficit de 17-alfa: masculinización incompleta en el varón y amenorrea primaria en la mujer (AHA/ACC).',
      criterios_dx: 'HTA con hipopotasemia y aldosterona y renina bajas: metabolitos urinarios del cortisol y estudio genético. Hiperplasia congénita: 11-beta con DOC, 11-desoxicortisol y andrógenos altos; 17-alfa con andrógenos y estrógenos bajos y DOC y corticosterona altos (AHA/ACC). Familiar tipo 1: estudio genético si el hiperaldosteronismo empieza antes de los 20 años o hay antecedentes familiares de hiperaldosteronismo o ictus antes de los 40 (Endocrine Society, débil).',
      laboratorio: 'Potasio, aldosterona y renina (el patrón de ambas bajas separa estas formas del hiperaldosteronismo primario); DOC, 11-desoxicortisol, andrógenos y estrógenos en la hiperplasia congénita; metabolitos urinarios del cortisol (AHA/ACC).',
      imagen: 'No aplica.',
      complementarios: 'Estudio genético (AHA/ACC; Endocrine Society).',
      dx_diferencial: 'Hiperaldosteronismo primario (aldosterona alta con renina suprimida) y síndrome de Cushing.',
      tx_medico: 'Evitar el regaliz (AHA/ACC). Las formas genéticas se derivan a un centro especializado (ESC).',
      tx_farmacologico: 'Familiar tipo 1: la dosis más baja de glucocorticoide que normalice la PA y el potasio (Endocrine Society, fuerte), por ejemplo dexametasona a dosis bajas, sin efectos glucocorticoides y segura en el embarazo (ESC); si la PA no se normaliza, añadir un antagonista mineralocorticoide.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'En el niño, la dosis de glucocorticoide se ajusta a la edad y el peso, y el objetivo de PA se toma de las tablas normativas por edad y sexo (Endocrine Society).',
      criterios_trasplante: 'Centro especializado (ESC).',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'No aplica.',
      algoritmo: [
        'HTA temprana con alteración del potasio',
        'Aldosterona y renina: ¿las dos bajas?',
        'Preguntar por regaliz; DOC, andrógenos y metabolitos del cortisol',
        'Estudio genético',
        'Tipo 1: glucocorticoide a la dosis más baja eficaz'
      ]
    },
    {
      nombre: 'Daño cardiovascular y renal del hiperaldosteronismo',
      color: '#7a4363',
      definicion: 'Complicación del hiperaldosteronismo primario (ver esa ficha): daño de órgano mayor que el de una HTA esencial con la misma PA, por efecto tóxico directo de la aldosterona sobre los tejidos (AHA/ACC). Sus eventos cardiovasculares son en parte independientes de la PA (ESC).',
      fisiopatologia: 'La aldosterona daña el corazón, los vasos y el riñón más allá de la PA. Su exceso causa además hiperfiltración glomerular, que oculta la pérdida real de filtrado (Endocrine Society).',
      epidemiologia: 'Frente a la HTA esencial emparejada: 2,0 veces más IC, 2,8 veces más ictus, 1,7 veces más enfermedad coronaria y 4,0 veces más FA, además de más daño renal (AHA/ACC).',
      factores_riesgo: [
        'Diagnóstico tardío del hiperaldosteronismo',
        'Hipopotasemia'
      ],
      clinica: 'FA, hipertrofia del VI y albuminuria; daño de órgano desproporcionado a la PA.',
      criterios_dx: 'Un daño de órgano desproporcionado o una FA en el hipertenso son motivo para cribar el hiperaldosteronismo (ESC; AHA/ACC). Con renina suprimida o daño desproporcionado aunque el cribado no sea concluyente, derivar al especialista (AHA/ACC 1 C-EO).',
      laboratorio: 'Albuminuria y filtrado. Tratar el hiperaldosteronismo, con cirugía o con un antagonista mineralocorticoide, desenmascara a menudo un filtrado más bajo que la hiperfiltración ocultaba (Endocrine Society).',
      imagen: 'Ecocardiograma: masa e hipertrofia del VI, que la suprarrenalectomía reduce (Endocrine Society).',
      complementarios: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Tratamiento específico del hiperaldosteronismo, no solo de la PA: el exceso de aldosterona se bloquea con la suprarrenalectomía unilateral o con un antagonista mineralocorticoide (AHA/ACC).',
      tx_farmacologico: 'Antagonista mineralocorticoide, que controla la PA y protege los órganos con independencia de su efecto sobre ella (Endocrine Society).',
      tx_intervencionista: 'La suprarrenalectomía reduce la masa del VI y mejora la disfunción diastólica, revierte el aumento del grosor íntima-media carotídeo y de la rigidez arterial, y la albuminuria al año (Endocrine Society).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Vigilar el filtrado tras iniciar el tratamiento específico, porque puede caer al corregirse la hiperfiltración (Endocrine Society).',
      pronostico: 'Con tratamiento (cirugía o antagonista mineralocorticoide), un gran estudio de casos y controles mostró una mortalidad similar a la de la HTA esencial (Endocrine Society).',
      algoritmo: [
        'FA o daño de órgano desproporcionado en un hipertenso',
        'Cribar el hiperaldosteronismo',
        'Tratamiento específico: cirugía o antagonista mineralocorticoide',
        'Vigilar el filtrado al tratar'
      ]
    },
    {
      nombre: 'Hiperpotasemia tras la suprarrenalectomía',
      color: '#5a2e2e',
      definicion: 'Complicación del tratamiento quirúrgico del hiperaldosteronismo (ver esa ficha): hipoaldosteronismo por la supresión crónica de la suprarrenal contralateral, con riesgo de hiperpotasemia en las primeras semanas (Endocrine Society).',
      fisiopatologia: 'Años de exceso de aldosterona del lado enfermo dejan suprimida la suprarrenal contralateral, que tarda en recuperarse tras quitar el adenoma.',
      epidemiologia: 'Hasta 5% de los operados tiene un hipoaldosteronismo persistente que requiere fludrocortisona (Endocrine Society).',
      factores_riesgo: [
        'Filtrado bajo o creatinina alta antes de operar',
        'Creatinina alta o microalbuminuria después de operar'
      ],
      clinica: 'Hiperpotasemia en las primeras semanas tras la cirugía.',
      criterios_dx: 'Potasio sérico elevado tras la suprarrenalectomía unilateral; aldosterona y renina poco después de la cirugía como indicador temprano de la respuesta bioquímica (Endocrine Society).',
      laboratorio: 'Potasio y creatinina en el posoperatorio; aldosterona y renina tras la cirugía (la renina puede tardar en caer) (Endocrine Society).',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Retirar el suplemento de potasio el primer día del posoperatorio, suspender la espironolactona y reducir los antihipertensivos si procede; sueros de suero fisiológico sin cloruro potásico salvo potasio de menos de 3,0 mmol/L; dieta generosa en sodio las primeras semanas (Endocrine Society).',
      tx_farmacologico: 'Fludrocortisona si el hipoaldosteronismo persiste, lo que ocurre en hasta 5% (Endocrine Society).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Potasio en los primeros días tras la cirugía, sobre todo con filtrado bajo previo.',
      seguimiento_ambulatorio: 'Vigilar el potasio en las primeras semanas mientras se recupera la suprarrenal contralateral.',
      pronostico: 'Casi siempre transitoria; persistente en hasta 5% (Endocrine Society).',
      algoritmo: [
        'Día 1: retirar el potasio y la espironolactona',
        'Sueros sin cloruro potásico salvo K de menos de 3,0',
        'Dieta generosa en sodio las primeras semanas',
        'Hipoaldosteronismo persistente: fludrocortisona'
      ]
    },
    {
      nombre: 'Edema pulmonar súbito (síndrome de Pickering)',
      color: '#2e4a6b',
      definicion: 'Complicación de la HTA renovascular aterosclerótica (ver esa ficha): edema pulmonar de instauración brusca, a menudo bilateral y recurrente (ESC).',
      fisiopatologia: 'No aplica.',
      epidemiologia: 'Pista de estenosis aterosclerótica sobre todo en el mayor de 60 años con aterosclerosis en varios territorios (ESC). Los pacientes con deterioro renal progresivo o edema pulmonar súbito no estuvieron representados en los ensayos que no mostraron beneficio de revascularizar (AHA/ACC).',
      factores_riesgo: [
        'Estenosis aterosclerótica bilateral o de un riñón único',
        'Más de 60 años con aterosclerosis multiterritorial'
      ],
      clinica: 'Edema pulmonar súbito y recurrente, con HTA no controlada y a menudo deterioro de la función renal (ESC).',
      criterios_dx: 'Edema pulmonar súbito en un paciente con estenosis aterosclerótica de la arteria renal hemodinámicamente significativa, demostrada con eco-Doppler, angio-TC o angio-RM (ESC).',
      laboratorio: 'Filtrado glomerular y albuminuria; una renina elevada apoya el origen renovascular (ESC).',
      imagen: 'Eco-Doppler renal, angio-TC o angio-RM abdominal.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Edema pulmonar por IC de otra causa (isquémica, valvular, hipertensiva).',
      tx_medico: 'El edema agudo se trata como en Insuficiencia cardiaca. Lo propio de esta ficha es reconocer la causa renovascular y revascularizar si recurre pese al tratamiento médico.',
      tx_farmacologico: 'Tratamiento médico máximo tolerado de la HTA y la IC; que el edema recurra pese a él es lo que lleva a revascularizar (ESC).',
      tx_intervencionista: 'Angioplastia con stent de la estenosis aterosclerótica significativa con edema pulmonar súbito pese al tratamiento médico máximo tolerado (ESC IIb C); la AHA/ACC considera razonable revascularizar cuando fracasa el tratamiento médico con IC aguda (2a C-EO).',
      criterios_uci: 'Edema pulmonar agudo con insuficiencia respiratoria: manejo como en Insuficiencia cardiaca.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Tras el stent, vigilar la reestenosis.',
      pronostico: 'Sin control, la estenosis aterosclerótica significativa puede llevar a edemas recurrentes, HTA no controlada y enfermedad renal terminal (ESC).',
      algoritmo: [
        'Edema pulmonar súbito y recurrente en un hipertenso con aterosclerosis',
        'Eco-Doppler, angio-TC o angio-RM renal',
        'Estenosis significativa: tratamiento médico máximo',
        'Recurre pese a él: stent en centro experto'
      ]
    },
    {
      nombre: 'Lesión renal aguda por bloqueo del SRA',
      color: '#6b5a2e',
      definicion: 'Complicación del tratamiento de la HTA renovascular (ver esa ficha): los IECA y ARA-II pueden causar insuficiencia renal aguda con una estenosis bilateral apretada o en la de un riñón único funcionante (ESC).',
      fisiopatologia: 'Con una estenosis apretada, el filtrado depende del sistema renina-angiotensina; al bloquearlo, cae.',
      epidemiologia: 'No aplica.',
      factores_riesgo: [
        'Estenosis bilateral apretada de las arterias renales',
        'Estenosis de un riñón único funcionante'
      ],
      clinica: 'Caída aguda del filtrado al iniciar un bloqueador del SRA, que es a la vez una pista de estenosis renal (ESC).',
      criterios_dx: 'Subida de la creatinina tras iniciar o aumentar un IECA o ARA-II. Fuera de la estenosis, la KDIGO mantiene el fármaco salvo que la creatinina suba más de 30% en las 4 semanas siguientes; una caída aguda del filtrado debe hacer pensar en estenosis renal (ESC).',
      laboratorio: 'Creatinina, potasio y PA en 2 a 4 semanas tras iniciar o subir la dosis (KDIGO).',
      imagen: 'Eco-Doppler renal, angio-TC o angio-RM para buscar la estenosis.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Descenso esperable y tolerable del filtrado al iniciar el bloqueo del SRA (menos de 30%); hipovolemia; otras causas de lesión renal aguda.',
      tx_medico: 'Ver Lesión renal aguda para el manejo general.',
      tx_farmacologico: 'Reducir o suspender el IECA o ARA-II si la creatinina sube más de 30% en 4 semanas, hay hipotensión sintomática o hiperpotasemia no controlable (KDIGO); en la estenosis, vigilancia estrecha de la función renal a largo plazo (ESC).',
      tx_intervencionista: 'La estenosis bilateral o de un riñón único viable es una de las situaciones en que puede considerarse la angioplastia con stent (ESC IIb C).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Función renal periódica mientras se mantenga el bloqueo del SRA (ESC).',
      pronostico: 'No aplica.',
      algoritmo: [
        'Creatinina que sube al iniciar un IECA o ARA-II',
        'Más de 30% en 4 semanas: reducir o suspender',
        'Buscar estenosis bilateral o de riñón único',
        'Valorar revascularización'
      ]
    },
    {
      nombre: 'Crisis adrenérgica',
      color: '#8c2e2e',
      definicion: 'Complicación del feocromocitoma y el paraganglioma (ver esa ficha): descarga de catecolaminas que causa una emergencia hipertensiva (ESC).',
      fisiopatologia: 'Secreción brusca de catecolaminas por un tumor secretor; puede ser mortal sin aviso previo (ESC).',
      epidemiologia: 'No aplica.',
      factores_riesgo: [
        'Feocromocitoma o paraganglioma secretor no diagnosticado o sin preparar'
      ],
      clinica: 'Crisis hipertensiva sobre una HTA mantenida o paroxística, con cefalea, sudoración, palpitaciones y piloerección (AHA/ACC).',
      criterios_dx: 'Emergencia hipertensiva con clínica adrenérgica en un paciente con feocromocitoma conocido o sospechado; la causa se confirma con metanefrinas y la imagen (ver la ficha del feocromocitoma) (ESC; AHA/ACC).',
      laboratorio: 'Metanefrinas libres en plasma o fraccionadas en orina de 24 h para confirmar la causa (ESC; AHA/ACC).',
      imagen: 'No aplica.',
      complementarios: 'No aplica.',
      dx_diferencial: 'Cocaína, anfetaminas, IMAO con tiramina y retirada brusca de clonidina (AHA/ACC).',
      tx_medico: 'Tratamiento IV titulable según la PA, con monitorización.',
      tx_farmacologico: 'Alfabloqueante IV, como la fentolamina, o labetalol IV; el labetalol, que también bloquea los receptores alfa, permite ajustar la infusión según la PA y evita la taquicardia por su efecto betabloqueante (ESC).',
      tx_intervencionista: 'Extirpación del tumor tras la preparación, una vez superada la crisis (ESC).',
      criterios_uci: 'Emergencia hipertensiva que requiere tratamiento IV titulable (ESC).',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Tras la crisis, preparación con doxazosina o terazosina y después betabloqueante antes de la cirugía (ESC).',
      seguimiento_ambulatorio: 'No aplica.',
      pronostico: 'Puede ser mortal sin aviso; por eso un tumor identificado se extirpa tras prepararlo (ESC).',
      algoritmo: [
        'Emergencia hipertensiva con cefalea, sudoración y palpitaciones',
        'Fentolamina o labetalol IV titulables',
        'Confirmar con metanefrinas e imagen',
        'Preparar con bloqueo alfa y después beta',
        'Cirugía'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Casi toda la HTA secundaria se estudia y se trata de forma ambulatoria. El hospital entra en tres momentos: la emergencia hipertensiva (crisis adrenérgica, edema pulmonar súbito), el posoperatorio de una suprarrenalectomía y el inicio del bloqueo del SRA en una estenosis renal apretada.',
    parametros: [
      'PA y frecuencia cardiaca durante el tratamiento IV de una crisis adrenérgica',
      'Volemia y PA tras extirpar un feocromocitoma: riesgo de hipotensión profunda',
      'Potasio, aldosterona y renina tras la suprarrenalectomía por hiperaldosteronismo',
      'Creatinina y potasio tras iniciar o subir un IECA o ARA-II',
      'Signos de congestión pulmonar en la estenosis renal aterosclerótica'
    ],
    criterios_uci_general: 'Crisis adrenérgica con emergencia hipertensiva, hipotensión profunda tras la extirpación de un feocromocitoma y edema pulmonar súbito con insuficiencia respiratoria.',
    criterios_tips_general: 'Joven: fármacos, hiperaldosteronismo y displasia fibromuscular; en el obeso, apnea. Embarazo: ERC, y una HTA del primer trimestre hace pensar en hiperaldosteronismo. Incidentaloma: cociente aldosterona/renina si hay HTA o hipopotasemia, metanefrinas si la densidad es de más de 10 UH y dexametasona en todos.',
    criterios_trasplante_general: 'HTA resistente (ESC IIa B), cualquier cribado positivo (AHA/ACC 2a C-EO) y las formas raras se derivan a un centro con experiencia en hipertensión o al endocrinólogo.',
    prevencion: 'No hay prevención primaria de la mayoría de las causas; lo que se previene es el daño de un diagnóstico tardío. Cribar a quien tiene pistas, y el hiperaldosteronismo en todo resistente; evitar o sustituir los fármacos presores; tratar la obesidad, que alimenta la apnea; y estudiar a los familiares hipertensos de un paciente con hiperaldosteronismo o con una mutación de feocromocitoma.'
  }
};

export const compCites = {
  'HTA secundaria: sospecha y cribado': {
    definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [2, 1], factores_riesgo: [2, 1],
    clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], imagen: [1, 2, 3],
    complementarios: [1, 2], dx_diferencial: [1], tx_medico: [2, 1], tx_farmacologico: [1, 2, 3],
    tx_intervencionista: [1, 2, 3], criterios_uci: [1], criterios_tips: [1],
    criterios_trasplante: [1, 2], seguimiento_ambulatorio: [1], pronostico: [1, 2]
  },
  'Hiperaldosteronismo primario': {
    definicion: [2, 1], fisiopatologia: [2, 3], epidemiologia: [2, 1], factores_riesgo: [2, 3, 1],
    clinica: [1, 2], criterios_dx: [2, 3], laboratorio: [3, 1, 2], imagen: [3, 2],
    complementarios: [3, 1], dx_diferencial: [2, 1], tx_medico: [3], tx_farmacologico: [3, 1],
    tx_intervencionista: [3, 1], criterios_tips: [1, 4], criterios_trasplante: [2],
    seguimiento_hospitalario: [3], seguimiento_ambulatorio: [3], pronostico: [3, 2]
  },
  'HTA renovascular': {
    definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [2], factores_riesgo: [1, 2],
    clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [2, 1], imagen: [1, 2], complementarios: [1],
    dx_diferencial: [1, 2], tx_medico: [2], tx_farmacologico: [1, 2], tx_intervencionista: [1, 2],
    criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1],
    seguimiento_hospitalario: [6, 1], seguimiento_ambulatorio: [1, 2], pronostico: [1, 2]
  },
  'Apnea obstructiva del sueño': {
    definicion: [1, 2], fisiopatologia: [2, 1], epidemiologia: [2, 1], factores_riesgo: [1, 2],
    clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [2, 3], complementarios: [1, 2],
    dx_diferencial: [2], tx_medico: [1, 2], tx_farmacologico: [2], tx_intervencionista: [1, 2],
    criterios_tips: [2, 1], seguimiento_ambulatorio: [2], pronostico: [2]
  },
  'Enfermedad renal parenquimatosa': {
    definicion: [2, 1], epidemiologia: [2, 1], factores_riesgo: [2], clinica: [2], criterios_dx: [1, 2],
    laboratorio: [1, 2], imagen: [1, 2], complementarios: [2], dx_diferencial: [1], tx_medico: [6],
    tx_farmacologico: [6], criterios_tips: [1], seguimiento_ambulatorio: [6]
  },
  'Feocromocitoma y paraganglioma': {
    definicion: [1, 2], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1, 2, 4],
    clinica: [2, 1], criterios_dx: [1, 2], laboratorio: [1, 2, 4], imagen: [2, 1], complementarios: [1],
    dx_diferencial: [2, 4], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1, 4],
    criterios_uci: [1], criterios_tips: [4, 1], criterios_trasplante: [2],
    seguimiento_hospitalario: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'HTA por fármacos y sustancias': {
    definicion: [2, 1], fisiopatologia: [2], epidemiologia: [2, 1], factores_riesgo: [2, 1],
    clinica: [2], criterios_dx: [1, 2], laboratorio: [2], dx_diferencial: [2], tx_medico: [2, 1],
    tx_farmacologico: [2, 1], criterios_tips: [1, 2], seguimiento_ambulatorio: [2], pronostico: [1]
  },
  'Síndrome de Cushing': {
    definicion: [2, 5], fisiopatologia: [5], epidemiologia: [2, 4], factores_riesgo: [2, 4],
    clinica: [2], criterios_dx: [1, 2, 5], laboratorio: [5], dx_diferencial: [5, 4], tx_medico: [4, 1],
    tx_farmacologico: [4], tx_intervencionista: [4], criterios_tips: [5], criterios_trasplante: [1],
    pronostico: [4]
  },
  'Coartación de aorta': {
    definicion: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [1, 2],
    imagen: [1, 2], tx_medico: [1], tx_intervencionista: [1], criterios_tips: [2],
    criterios_trasplante: [1]
  },
  'Tiroides, paratiroides y acromegalia': {
    definicion: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [1, 2],
    laboratorio: [1, 2], imagen: [2], tx_medico: [1], criterios_trasplante: [1]
  },
  'Formas monogénicas y otros excesos de mineralocorticoides': {
    definicion: [1, 2], fisiopatologia: [2, 3], epidemiologia: [1, 2, 3], factores_riesgo: [2, 3],
    clinica: [2], criterios_dx: [2, 3], laboratorio: [2], complementarios: [2, 3], tx_medico: [2, 1],
    tx_farmacologico: [3, 1], criterios_tips: [3], criterios_trasplante: [1]
  },
  'Daño cardiovascular y renal del hiperaldosteronismo': {
    definicion: [2, 1], fisiopatologia: [2, 3], epidemiologia: [2], clinica: [1, 2],
    criterios_dx: [1, 2], laboratorio: [3], imagen: [3], tx_medico: [2], tx_farmacologico: [3],
    tx_intervencionista: [3], seguimiento_ambulatorio: [3], pronostico: [3]
  },
  'Hiperpotasemia tras la suprarrenalectomía': {
    definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], criterios_dx: [3], laboratorio: [3],
    tx_medico: [3], tx_farmacologico: [3], pronostico: [3]
  },
  'Edema pulmonar súbito (síndrome de Pickering)': {
    definicion: [1], epidemiologia: [1, 2], factores_riesgo: [1], clinica: [1], criterios_dx: [1],
    laboratorio: [1], imagen: [1], tx_farmacologico: [1], tx_intervencionista: [1, 2], pronostico: [1]
  },
  'Lesión renal aguda por bloqueo del SRA': {
    definicion: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [6, 1], laboratorio: [6],
    imagen: [1], dx_diferencial: [6], tx_farmacologico: [6, 1], tx_intervencionista: [1],
    seguimiento_ambulatorio: [1]
  },
  'Crisis adrenérgica': {
    definicion: [1], fisiopatologia: [1], factores_riesgo: [1], clinica: [2], criterios_dx: [1, 2],
    laboratorio: [1, 2], dx_diferencial: [2], tx_farmacologico: [1], tx_intervencionista: [1],
    criterios_uci: [1], seguimiento_hospitalario: [1], pronostico: [1]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar ante una HTA que puede ser secundaria';
export const estigmas = [
  { s: 'HTA resistente con potasio normal', p: 'Hiperaldosteronismo primario', desc: 'La hipopotasemia solo aparece en el 20 a 50%: el cociente aldosterona/renina se pide en toda HTA resistente, haya o no hipopotasemia (AHA/ACC 1 B-NR).' },
  { s: 'Hipertenso que ronca, se duerme de día y no baja la PA por la noche en el MAPA', p: 'Apnea obstructiva del sueño', desc: 'Hasta 60% de los resistentes tiene rasgos de apnea. Poligrafía o polisomnografía; CPAP si el índice de apnea-hipopnea pasa de 15. Y cribar también el hiperaldosteronismo.' },
  { s: 'Mujer de 35 años con HTA de inicio reciente y soplo abdominal', p: 'Displasia fibromuscular', desc: 'Eco-Doppler, angio-TC o angio-RM, y de la cabeza a la pelvis porque es sistémica. La angioplastia sin stent puede curar la HTA.' },
  { s: 'Creatinina que sube de golpe al iniciar un IECA', p: 'Estenosis renal bilateral o de riñón único', desc: 'Más de 30% en 4 semanas obliga a reducir o suspender y a buscar la estenosis con imagen.' },
  { s: 'Crisis de cefalea, sudoración y palpitaciones sobre una HTA lábil', p: 'Feocromocitoma o paraganglioma', desc: 'Metanefrinas en plasma (en decúbito, con cánula) u orina de 24 h. Nada de cirugía sin preparar antes con bloqueo alfa y después beta.' },
  { s: 'Incidentaloma suprarrenal en un hipertenso', p: 'Masa funcionante', desc: 'Cociente aldosterona/renina; metanefrinas si la densidad sin contraste pasa de 10 UH; supresión con 1 mg de dexametasona en todos.' },
  { s: 'Joven hipertenso con pulsos femorales débiles y PA más baja en las piernas', p: 'Coartación de aorta', desc: 'Ecocardiograma y angio-TC o angio-RM de aorta; derivar a un centro especializado.' },
  { s: 'Mujer joven hipertensa que toma anticonceptivos combinados', p: 'HTA farmacológica', desc: 'Entre las causas más frecuentes en la mujer joven. Cambiar a un método de solo progestágeno u otro no hormonal y comprobar la respuesta de la PA.' }
];

export const escalaRefs = {
  '¿A quién estudiar y con qué prueba? (calculadora disponible)': [1, 2],
  'Cociente aldosterona/renina (calculadora disponible)': [2, 3, 1],
  'Pruebas de confirmación del hiperaldosteronismo (calculadora disponible)': [3],
  'Cateterismo de venas suprarrenales: lateralización': [3],
  'Fármacos y factores que alteran el cociente': [1, 3, 2],
  'Revascularización de la estenosis de la arteria renal (calculadora disponible)': [1, 2],
  'Gravedad de la apnea por el índice de apnea-hipopnea': [1],
  'Supresión con 1 mg de dexametasona': [5, 4]
};

export const escalaCalc = {
  '¿A quién estudiar y con qué prueba? (calculadora disponible)': 'cribadoHtaSecundaria',
  'Cociente aldosterona/renina (calculadora disponible)': 'cocienteAldosteronaRenina',
  'Pruebas de confirmación del hiperaldosteronismo (calculadora disponible)': 'confirmacionHiperaldosteronismo',
  'Revascularización de la estenosis de la arteria renal (calculadora disponible)': 'revascularizacionRenal'
};

export const compGroups = [
  { title: 'Abordaje', items: ['HTA secundaria: sospecha y cribado'] },
  { title: 'Causas frecuentes', items: ['Hiperaldosteronismo primario', 'Apnea obstructiva del sueño', 'Enfermedad renal parenquimatosa', 'HTA renovascular', 'HTA por fármacos y sustancias'] },
  { title: 'Causas poco frecuentes', items: ['Feocromocitoma y paraganglioma', 'Síndrome de Cushing', 'Coartación de aorta', 'Tiroides, paratiroides y acromegalia', 'Formas monogénicas y otros excesos de mineralocorticoides'] },
  { title: 'Complicaciones', items: ['Daño cardiovascular y renal del hiperaldosteronismo', 'Hiperpotasemia tras la suprarrenalectomía', 'Edema pulmonar súbito (síndrome de Pickering)', 'Lesión renal aguda por bloqueo del SRA', 'Crisis adrenérgica'] }
];

export const complicacionesIntro = 'Las fichas van en dos niveles. Las ONCE primeras son el abordaje general y las causas, con los campos completos; el hiperaldosteronismo primario, la causa más frecuente, se desarrolla entero. Las CINCO últimas son complicaciones: su definición dice de qué ficha dependen. Este tema no repite lo que ya está en otros: la HTA esencial, la resistente y las crisis en Hipertensión arterial; la apnea en Apnea del sueño; la ERC en Enfermedad renal crónica; la tiroides en Hipotiroidismo e Hipertiroidismo y tiroiditis; la paratiroides en Metabolismo óseo y mineral.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo derivar',
  monitorizacionTitulo: 'Vigilancia en el hospital',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El estudio de la HTA secundaria es dirigido: cada pista apunta a una causa, y cada causa tiene una prueba de cribado y otra de confirmación. El laboratorio básico de todo hipertenso ya criba la enfermedad renal y deja ver la hipopotasemia. El cociente aldosterona/renina se pide mucho más de lo que se pedía: en toda HTA resistente y, para la ESC, en todo hipertenso confirmado. La imagen va después del laboratorio: la TC suprarrenal, tras confirmar el hiperaldosteronismo o el feocromocitoma; el eco-Doppler renal, ante pistas de estenosis.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y criterios' },
  { id: 'complicaciones', label: 'Causas y complicaciones' },
  { id: 'seguimiento', label: 'Vigilancia y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'HTA SECUNDARIA', color: '#4f3d6b', target: 'definicion' },
  branches: [
    { title: 'Sospecha', sub: 'Pistas y a quién cribar', color: '#4f3d6b', target: 'clasificacion' },
    { title: 'Hiperaldosteronismo', sub: 'La causa más frecuente', color: '#6b3d5a', target: 'complicaciones', leaves: [
      { title: 'Cribado', sub: 'Cociente aldosterona/renina', color: '#7a4363', target: 'clasificacion' },
      { title: 'Confirmación y lado', sub: 'Supresión, TC, cateterismo', color: '#5a3d6b', target: 'clasificacion' },
      { title: 'Tratamiento', sub: 'Cirugía o espironolactona', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Otras frecuentes', sub: 'Apnea, riñón, fármacos', color: '#2f5d62', target: 'complicaciones' },
    { title: 'Renovascular', sub: 'Aterosclerosis o displasia', color: '#3d5a73', target: 'complicaciones' },
    { title: 'Poco frecuentes', sub: 'Feocromocitoma, Cushing, coartación', color: '#8c3a34', target: 'complicaciones' },
    { title: 'Prevención', sub: 'Diagnóstico temprano', color: '#3d5a73', target: 'seguimiento' }
  ]
};

export const diagCites = { laboratorio: [1, 2, 3, 5], no_invasivos: [1, 2], imagen: [1, 2, 3, 4] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2, 3];
export const figurasDefinicion = [];
export const figurasClasificacion = ['causas-hta-secundaria'];

export const figuras = {
  'causas-hta-secundaria': {
    titulo: 'Causas de HTA secundaria: pista, cribado y confirmación',
    fuente: 'McEvoy JW, et al. 2024 ESC Guidelines for the management of elevated blood pressure and hypertension. Eur Heart J 2024, Tabla 13; Jones DW, et al. 2025 AHA/ACC High Blood Pressure Guideline. J Am Coll Cardiol 2025, Tabla 10.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Causa</th><th>Pista</th><th>Cribado</th><th>Confirmación</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Apnea del sueño<br><span class="figure-tag">25 a 50%</span></td><td>Ronquido, somnolencia, obesidad, resistencia, sin descenso nocturno</td><td>STOP-Bang, Berlín, oximetría</td><td>Poligrafía o polisomnografía</td></tr>
            <tr><td class="figure-org">Hiperaldosteronismo<br><span class="figure-tag">5 a 25%</span></td><td>Resistente, hipopotasemia, apnea, incidentaloma, familia, FA</td><td>Cociente aldosterona/renina</td><td>Supresión (sodio, suero, fludrocortisona, captopril); TC y cateterismo</td></tr>
            <tr><td class="figure-org">Fármacos y sustancias<br><span class="figure-tag">2 a 20%</span></td><td>AINE, anticonceptivos, descongestionantes, drogas, regaliz</td><td>Historia; drogas en orina</td><td>Respuesta a la retirada</td></tr>
            <tr><td class="figure-org">ERC<br><span class="figure-tag">14%</span></td><td>Diabetes, hematuria, poliquistosis familiar</td><td>Creatinina, filtrado, albuminuria, tira, ecografía</td><td>Causa de la ERC</td></tr>
            <tr><td class="figure-org">Renovascular<br><span class="figure-tag">0,1 a 5%</span></td><td>Resistente, brusca, edema pulmonar súbito, soplo, mujer joven</td><td>Eco-Doppler, angio-TC o angio-RM</td><td>Angiografía selectiva</td></tr>
            <tr><td class="figure-org">Feocromocitoma<br><span class="figure-tag dys">menos de 0,6%</span></td><td>Crisis, labilidad, familia, incidentaloma</td><td>Metanefrinas en plasma u orina</td><td>TC o RM, PET con Ga-DOTATATE</td></tr>
            <tr><td class="figure-org">Coartación<br><span class="figure-tag dys">0,1%</span></td><td>Menos de 30 años, femorales débiles</td><td>Ecocardiograma</td><td>Angio-TC o angio-RM de aorta</td></tr>
            <tr><td class="figure-org">Cushing<br><span class="figure-tag dys">menos de 0,1%</span></td><td>Obesidad central, estrías, debilidad proximal</td><td>Dexametasona 1 mg, cortisol urinario o salival</td><td>Centro especializado</td></tr>
            <tr><td class="figure-org">Tiroides y paratiroides<br><span class="figure-tag dys">menos de 1%</span></td><td>Signos tiroideos, hipercalcemia</td><td>TSH; calcio</td><td>T4 libre; PTH</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">Las prevalencias son las de la Tabla 10 de la AHA/ACC. <strong>A quién estudiar</strong>: a todo hipertenso con pistas (ESC I B), a todos antes de los 40 años empezando por la apnea en el obeso (ESC I B) y, para el hiperaldosteronismo, a todo resistente (AHA/ACC 1 B-NR) o, según la ESC, a todo hipertenso confirmado (IIa B).</div>`
  },
  'algoritmo-hiperaldosteronismo': {
    titulo: 'Hiperaldosteronismo primario: del cribado al tratamiento',
    fuente: 'Funder JW, et al. The Management of Primary Aldosteronism. J Clin Endocrinol Metab 2016, Figura 1 y Tablas 6 y 7; Jones DW, et al. 2025 AHA/ACC High Blood Pressure Guideline, sección 3.2.3.1.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Paso</th><th>Qué se hace</th><th>Cómo se lee</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">1. Cribado</td><td>Aldosterona, renina y cociente, sin suspender la mayoría de los fármacos; retirar el antagonista mineralocorticoide 4 semanas si se puede</td><td>Positivo: cociente de 30 o más, aldosterona de 10 ng/dL o más y renina de menos de 1 ng/mL/h</td></tr>
            <tr><td class="figure-org">2. Confirmación</td><td>Una o más pruebas de supresión</td><td>Infusión salina: menos de 5 ng/dL, improbable; más de 10, muy probable. <span class="figure-tag dys">Se omite con K bajo espontáneo, renina indetectable y aldosterona de más de 20</span></td></tr>
            <tr><td class="figure-org">3. TC suprarrenal</td><td>En todos los confirmados</td><td>Descarta una masa grande (carcinoma); no decide el lado</td></tr>
            <tr><td class="figure-org">4. Lateralización</td><td>Cateterismo de venas suprarrenales si se quiere operar</td><td>Más de 4:1, unilateral; menos de 3:1, bilateral. <span class="figure-tag dys">Se omite en el menor de 35 años con K bajo, aldosterona alta y adenoma único típico</span></td></tr>
            <tr><td class="figure-org">5a. Unilateral</td><td>Suprarrenalectomía laparoscópica</td><td>Mejora en casi el 100%; cura de la HTA en la mitad</td></tr>
            <tr><td class="figure-org">5b. Bilateral o sin cirugía</td><td>Espironolactona; eplerenona si no se tolera</td><td>Vigilar el potasio y el filtrado</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">El paso que más se salta es el primero: se criba a menos de 2 de cada 100 pacientes que deberían estudiarse. Basta con pedir el cociente en todo hipertenso resistente, hipopotasémico, con apnea, con incidentaloma o con antecedentes familiares de HTA o ictus tempranos.</div>`
  }
};
