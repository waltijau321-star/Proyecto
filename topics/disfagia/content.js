// topics/disfagia/content.js - dificultad para tragar en el adulto: la de la garganta, la del esófago y sus causas.
//
// FUENTES (base 1): 1 Mari 2025 UEG/ESNM · 2 Dziewas 2021 guía alemana de disfagia neurogénica · 3 Singh 2025 (estenosis) · 4 Ramamurthy 2025 (Zenker)
//   5 Bertschi 2025 (posextubación) · 6 Troll 2023 (GUSS-ICU) · 7 Cosentino 2022 (Parkinson) · 8 Chicago 4.0, 2021 · 9 Cochrane 2021 (sonda en demencia)
//   10 Cochrane 2018 (espesantes en demencia) · 11 ESO/ESSD 2021 (ictus) · 12 ESO 2026 (neumonía del ictus) · 13 ESSD/EUGMS 2016 (adulto mayor)
//   14 Novacek 2006 y 15 Lo 2019 (Plummer-Vinson) · 16 Müller 2012 (Schatzki) · 17 Govender 2024 (radioterapia) · 18 ARS 2025 (stent)
//   19 Ishihara 2023 (stent) · 20 Michos 2023 (arteria lusoria) · 21 Schindler 2023 (EAT-10)
//   De 9, 10, 11, 12 y 16 solo se leyó el resumen: PMC no entrega el texto completo. Lo que se les atribuye está en ese resumen.
//
// DISCREPANCIAS ENTRE FUENTES, y qué se eligió:
//   Oximetría en la prueba de agua: [2] pide no usarla; [13] la acepta. Se sigue a [2], más reciente.
//   EAT-10: corte de 3 [21] o de 2 [13]. Se dan los dos.
//   Espesar: [2] baja la aspiración pero no previene neumonía; [13] lo recomienda como compensación; [10] la consistencia miel dio más neumonías a 3 meses.
//     Se espesa solo tras valorar, con la menor viscosidad que funcione.
//   Tamizaje tras extubar: [5] cuanto antes, en el mismo turno; [6] estudió el GUSS-ICU desde las 24 horas. Se dicen las dos cosas.
//   Sonda en demencia: [13] a veces, en fase inicial o media; no en la terminal. [9] no halla beneficio en la grave.
//   Vigilancia en Plummer-Vinson: [14] y [15] endoscopia anual por opinión de expertos, sin prueba de que sirva.
//   Triamcinolona: [3] se contradice entre el texto y su tabla sobre el ensayo de estenosis péptica. Se deja como opción en la refractaria, sin cifra de efecto.
//
// HUECOS: no hay fármaco con ensayos grandes para la disfagia orofaríngea [2]. No hay ensayos de sonda en demencia grave [9].
//   Sin fuente abierta propia para la disfagia después de una cirugía antirreflujo: solo se menciona como causa de obstrucción de la salida [1].
// ERROR VISTO: [20] dice una vez que la arteria aberrante pasa por delante del esófago; el resto del texto y la anatomía dicen por detrás.
// NO SE DUPLICA: acalasia, espasmo, esofagitis eosinofílica, comida atorada, cáustico, pastilla y Barrett están en «ERGE y trastornos esofágicos».

export const meta = { id: 'disfagia', titulo: 'Disfagia', accent: '#4a5a7a' };

export const definicionText = `<p style="margin:0 0 14px;">Disfagia es la <strong>dificultad para que la comida o los líquidos pasen</strong> de la boca al estómago. La presentan entre 10 y 20 de cada 100 adultos.</p>
<p style="margin:0 0 14px;">Hay dos tipos. <strong>Orofaríngea (alta)</strong>: cuesta empezar a tragar, con tos, ahogo o comida que regresa por la nariz. Casi siempre es del nervio o del músculo. <strong>Esofágica (baja)</strong>: ya tragó, pero siente que se detiene detrás del esternón. Puede ser una obstrucción o un problema de movimiento.</p>
<p style="margin:0 0 14px;">Lo que está en riesgo cambia. En la alta: <strong>aspiración, desnutrición y deshidratación</strong>. En la baja: <strong>pasar por alto un cáncer</strong>.</p>
<p style="margin:0;">Tres errores comunes: confiar en el sitio que la persona señala, creer que quien no tose no aspira, y no tomar biopsias porque la mucosa se ve normal.</p>`;
export const definicionCite = [1, 2];

export const bibliografia = [
  'Mari A, Calabrese F, Pasta A, Lorenzon G, Weusten B, Keller J, et al. Esophageal and Oropharyngeal Dysphagia: Clinical Recommendations From the United European Gastroenterology and European Society for Neurogastroenterology and Motility. United European Gastroenterol J. 2025;13:855-901. doi:10.1002/ueg2.70062',
  'Dziewas R, Allescher HD, Aroyo I, Bartolome G, Beilenhoff U, Bohlender J, et al. Diagnosis and treatment of neurogenic dysphagia - S1 guideline of the German Society of Neurology. Neurol Res Pract. 2021;3:23. doi:10.1186/s42466-021-00122-3',
  'Singh AK, Singh A, Kochhar R, Manrai M. Esophageal strictures: Management beyond dilation. World J Gastrointest Endosc. 2025;17:110024. doi:10.4253/wjge.v17.i11.110024',
  'Ramamurthy S, Ahuja P, Dahiya DS, Hayat U, Ahuja N, Bharadwaj HR, et al. Management Strategies for Zenker\'s Diverticulum: A Comprehensive Review. J Clin Med. 2025;14:6141. doi:10.3390/jcm14176141',
  'Bertschi D, Rotondo F, Waskowski J, Venetz P, Pfortmueller CA, Schefold JC. Post-extubation dysphagia in the ICU-a narrative review: epidemiology, mechanisms and clinical management (Update 2025). Crit Care. 2025;29:244. doi:10.1186/s13054-025-05492-7',
  'Troll C, Trapl-Grundschober M, Teuschl Y, Cerrito A, Compte MG, Siegemund M. A bedside swallowing screen for the identification of post-extubation dysphagia on the intensive care unit - validation of the Gugging Swallowing Screen (GUSS)-ICU. BMC Anesthesiol. 2023;23:122. doi:10.1186/s12871-023-02072-6',
  'Cosentino G, Avenali M, Schindler A, Pizzorni N, Montomoli C, Abbruzzese G, et al. A multinational consensus on dysphagia in Parkinson\'s disease: screening, diagnosis and prognostic value. J Neurol. 2022;269:1335-1352. doi:10.1007/s00415-021-10739-8',
  'Yadlapati R, Kahrilas PJ, Fox MR, Bredenoord AJ, Prakash Gyawali C, Roman S, et al. Esophageal motility disorders on high-resolution manometry: Chicago classification version 4.0. Neurogastroenterol Motil. 2021;33:e14058. doi:10.1111/nmo.14058',
  'Davies N, Barrado-Martín Y, Vickerstaff V, Rait G, Fukui A, Candy B, et al. Enteral tube feeding for people with severe dementia. Cochrane Database Syst Rev. 2021;8:CD013503. doi:10.1002/14651858.CD013503.pub2',
  'Flynn E, Smith CH, Walsh CD, Walshe M. Modifying the consistency of food and fluids for swallowing difficulties in dementia. Cochrane Database Syst Rev. 2018;9:CD011077. doi:10.1002/14651858.CD011077.pub2',
  'Dziewas R, Michou E, Trapl-Grundschober M, Lal A, Arsava EM, Bath PM, et al. European Stroke Organisation and European Society for Swallowing Disorders guideline for the diagnosis and treatment of post-stroke dysphagia. Eur Stroke J. 2021;6:LXXXIX-CXV. doi:10.1177/23969873211039721',
  'Meisel A, Dziedzic T, Dziewas R, Hussain S, Katan M, Kishore AK, et al. European stroke organisation guideline on stroke-associated pneumonia. Eur Stroke J. 2026;11(5). doi:10.1093/esj/aakag044',
  'Baijens LW, Clavé P, Cras P, Ekberg O, Forster A, Kolb GF, et al. European Society for Swallowing Disorders - European Union Geriatric Medicine Society white paper: oropharyngeal dysphagia as a geriatric syndrome. Clin Interv Aging. 2016;11:1403-1428. doi:10.2147/CIA.S107750',
  'Novacek G. Plummer-Vinson syndrome. Orphanet J Rare Dis. 2006;1:36. doi:10.1186/1750-1172-1-36',
  'Lo KB, Albano J, Sandhu N, Candelario N. Plummer-Vinson syndrome: improving outcomes with a multidisciplinary approach. J Multidiscip Healthc. 2019;12:471-477. doi:10.2147/JMDH.S180410',
  'Müller M, Eckardt AJ, Fisseler-Eckhoff A, Haas S, Gockel I, Wehrmann T. Endoscopic findings in patients with Schatzki rings: evidence for an association with eosinophilic esophagitis. World J Gastroenterol. 2012;18:6960-6966. doi:10.3748/wjg.v18.i47.6960',
  'Govender R, Gilbody N, Simson G, Haag R, Robertson C, Stuart E. Post-Radiotherapy Dysphagia in Head and Neck Cancer: Current Management by Speech-Language Pathologists. Curr Treat Options Oncol. 2024;25:703-718. doi:10.1007/s11864-024-01198-0',
  'Russo S, Anker CJ, Codipilly DC, Abood G, Akselrod D, Hallemeier CL, et al. Executive Summary of the American Radium Society Appropriate Use Criteria for the Use of Esophageal Stents in Patients With Esophageal Cancer: Systematic Review and Guidelines. Am J Clin Oncol. 2025;48:579-599. doi:10.1097/COC.0000000000001222',
  'Ishihara R. Endoscopic Stenting for Malignant Dysphagia in Patients with Esophageal Cancer. Curr Oncol. 2023;30:5984-5994. doi:10.3390/curroncol30070447',
  'Michos L, Hart C, Nantermet S, Meisner R. Surgical repair of severe dysphagia lusoria. J Vasc Surg Cases Innov Tech. 2023;9:101265. doi:10.1016/j.jvscit.2023.101265',
  'Schindler A, de Fátima Lago Alvite M, Robles-Rodriguez WG, Barcons N, Clavé P. History and Science behind the Eating Assessment Tool-10 (Eat-10): Lessons Learned. J Nutr Health Aging. 2023;27:597-606. doi:10.1007/s12603-023-1950-9'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Parece alta (orofaríngea)',
      tituloB: 'Parece baja (esofágica)',
      compensada: 'Cuatro preguntas: ¿tarda en empezar a tragar?, ¿le regresa por la nariz?, ¿tose al tragar?, ¿traga varias veces para vaciar? <strong>Un solo sí</strong> orienta a la garganta, con 80 % de exactitud. Buscar además babeo, voz húmeda, disartria y neumonías repetidas.',
      descompensada: 'La comida se detiene detrás del esternón. <strong>Solo sólidos</strong>: obstrucción. <strong>Sólidos y líquidos desde el inicio</strong>: movimiento. <strong>Avanza en semanas y pierde peso</strong>: cáncer. <strong>De golpe y sin poder tragar saliva</strong>: comida atorada, es urgencia.'
    },
    laboratorio: [
      { prueba: 'Biometría y ferritina', utilidad: 'La anemia por falta de hierro con disfagia alta sugiere una membrana del esófago.' },
      { prueba: 'Estado de nutrición e hidratación', utilidad: 'Peso, sodio y creatinina en toda disfagia orofaríngea. La deshidratación es muy común.' }
    ],
    no_invasivos: [
      { metodo: 'Prueba de agua o de varias consistencias', interpretacion: 'Tos, ahogo o voz húmeda al tragar: es positiva. Un resultado normal no descarta aspiración silenciosa.', cutoff: 'La de volumen y viscosidad: sensibilidad 94 %, especificidad 88 %' },
      { metodo: 'Endoscopia de la deglución (FEES)', interpretacion: 'Un endoscopio fino por la nariz ve residuo y aspiración, junto a la cama.', cutoff: 'No hacer si la persona está inconsciente, respira a más de 35 por minuto o tiene la nariz cerrada' },
      { metodo: 'Videofluoroscopia', interpretacion: 'Radiografía en movimiento con contraste. Ve la boca, la garganta y la apertura del esfínter superior.', cutoff: 'Complementa a la FEES' },
      { metodo: 'Manometría de alta resolución', interpretacion: 'Mide la fuerza y la relajación del esófago. Va después de una endoscopia normal con biopsias.', cutoff: 'Presión de relajación normal: hasta 15 mmHg acostado y 12 sentado' }
    ],
    imagen: [
      { modalidad: 'Endoscopia con biopsias', hallazgos: 'En todo adulto con disfagia esofágica. Al menos 6 biopsias de 2 niveles, aunque la mucosa se vea normal: así se encuentra la esofagitis eosinofílica.' },
      { modalidad: 'Esofagograma con bario', hallazgos: 'Antes de la endoscopia si se sospecha divertículo, estenosis alta o daño por cáustico. También muestra anillos y compresión desde fuera.' },
      { modalidad: 'Esofagograma cronometrado', hallazgos: 'Columna de 5 cm al minuto: sensibilidad de 94 % para acalasia. A los 5 minutos basta con 2 cm.' },
      { modalidad: 'Tomografía o ultrasonido endoscópico', hallazgos: 'Si algo empuja el esófago desde fuera o se sospecha un tumor bajo la mucosa.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Tres preguntas, en este orden. <strong>¿Es alta o baja?</strong> Decide si se estudia la deglución o el esófago. <strong>Si es baja, ¿son solo sólidos o también líquidos?</strong> Separa obstrucción de movimiento. <strong>¿Qué encontró la endoscopia?</strong> Si es normal, con biopsias, sigue la manometría.',
    escalas: [
      { nombre: '¿Alta o baja? (calculadora disponible)', componentes: 'Cuatro preguntas · sólidos o líquidos · alarma', formula: 'Una de cuatro positiva: orofaríngea.', interpretacion: 'El sitio que señala la persona engaña.' },
      { nombre: 'Tamizaje después de la extubación, GUSS-ICU (calculadora disponible)', componentes: 'Seis datos previos · cuatro consistencias', formula: 'De 0 a 10. Se detiene en la primera falla.', interpretacion: '10: sin disfagia. 8 a 9: leve. 7: moderada. 6 o menos: grave.' },
      { nombre: 'EAT-10', componentes: 'Cuestionario de 10 preguntas que llena la persona', formula: 'Anormal desde 3 puntos. Algunos autores usan 2.', interpretacion: 'Tarda 4 minutos. No sirve si hay deterioro cognitivo.' },
      { nombre: 'Disfagia baja: qué estudio sigue (calculadora disponible)', componentes: 'Endoscopia · biopsias · manometría · reflujo', formula: 'Endoscopia, biopsias, manometría y medición de reflujo.', interpretacion: 'Funcional solo cuando todo lo anterior es normal.' },
      { nombre: 'Leer la manometría, Chicago 4.0 (calculadora disponible)', componentes: 'Relajación · contracciones fallidas, débiles, prematuras o muy fuertes', formula: 'Primero la relajación, luego las contracciones.', interpretacion: 'Obstrucción de la salida: el trazo solo no basta.' },
      { nombre: 'Estenosis benigna: simple, compleja o refractaria (calculadora disponible)', componentes: 'Largo · luz · forma · sesiones', formula: 'Simple: menos de 2 cm, recta y luz de 10 mm o más.', interpretacion: 'Refractaria: no llega a 14 mm en 5 sesiones.' },
      { nombre: 'Cáncer de esófago: ¿stent? (calculadora disponible)', componentes: 'Meta del tratamiento · fístula · radiación previa', formula: 'Fístula: sí. Plan curativo: no.', interpretacion: 'En enfermedad avanzada depende del pronóstico.' },
      { nombre: 'Tamaño del divertículo de Zenker', componentes: 'Morton: menos de 2, 2 a 4 y más de 4 cm', formula: 'Lahey: menos de 2, 2 a 5 y más de 5 cm.', interpretacion: 'Con síntomas y más de 1 cm: tratar.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Disfagia esofágica: el primer estudio',
      color: '#4a5a7a',
      figura: 'camino-estudio',
      definicion: 'La comida se detiene en el pecho, segundos después de tragar.',
      fisiopatologia: 'La luz se estrecha o el esófago no empuja bien. A veces solo está muy sensible.',
      epidemiologia: 'La endoscopia encuentra algo en 6 de cada 10. Lo más común: estenosis, esofagitis y anillo de Schatzki. El cáncer explica menos de 1 de cada 10.',
      factores_riesgo: ['Reflujo de años', 'Alergias', 'Tabaco y alcohol', 'Radiación en el tórax', 'Ingesta de cáusticos'],
      clinica: 'Preguntar sólidos o líquidos, si avanza o va y viene, peso, acidez, alergias y fármacos. Avance rápido con pérdida de peso: cáncer hasta demostrar lo contrario.',
      criterios_dx: 'Endoscopia en todo adulto, con al menos 6 biopsias de 2 niveles. Si es normal: manometría de alta resolución.',
      laboratorio: 'No aplica',
      imagen: 'Bario primero si se sospecha divertículo, estenosis alta o cáustico.',
      dx_diferencial: 'Globo: sensación de bulto entre comidas, sin que nada se atore. Boca seca. Dolor al tragar: infección, pastilla o cáustico. Ver «ERGE y trastornos esofágicos».',
      tx_medico: 'Bocados pequeños, bien masticados y con líquido, mientras llega el estudio.',
      tx_farmacologico: 'Reflujo demostrado: inhibidor de bomba de protones. No retrasar la endoscopia por probarlo.',
      criterios_uci: 'No puede tragar su saliva: comida atorada. Endoscopia urgente.',
      criterios_tips: 'El sitio que señala la persona es poco exacto: una lesión baja se puede sentir en el cuello.',
      criterios_trasplante: 'Con alarma, endoscopia en 2 semanas o menos.',
      pronostico: 'Depende de la causa. La mayoría es benigna y tiene tratamiento.',
      algoritmo: ['¿Traga su saliva?', '¿Alta o baja?', '¿Sólidos o también líquidos?', 'Endoscopia con 6 biopsias', 'Manometría', 'Medir reflujo']
    },
    {
      nombre: 'Disfagia orofaríngea: confirmar y tratar',
      color: '#3d5a73',
      figura: 'alta-baja',
      definicion: 'Falla el paso de la boca al esófago. Puede fallar la seguridad (la comida entra a la vía aérea) o la eficacia (queda residuo).',
      fisiopatologia: 'La laringe se cierra tarde, la lengua empuja poco o el esfínter superior no abre. Si se pierde la sensibilidad, la persona aspira sin toser.',
      epidemiologia: 'Cerca de 13 de cada 100 personas en la población general. Sube a la mitad de quienes ya tuvieron un ictus.',
      factores_riesgo: ['Ictus', 'Demencia', 'Parkinson', 'Enfermedad neuromuscular', 'Cáncer de cabeza y cuello', 'Fragilidad'],
      clinica: 'Tos al comer, voz húmeda, babeo, comidas largas, pérdida de peso, fiebre sin foco y neumonías repetidas.',
      criterios_dx: 'La exploración sola no basta. Se confirma con FEES o videofluoroscopia, que muestran penetración, aspiración o residuo.',
      laboratorio: 'Vigilar desnutrición y deshidratación. La deshidratación se ha visto en 19 a 100 %, según el estudio.',
      imagen: 'Causa desconocida: neuroimagen y revisión de la garganta. Zenker: bario.',
      dx_diferencial: 'Divertículo de Zenker, tumor de laringe o faringe, osteofitos del cuello, boca seca y globo.',
      tx_medico: 'Terapia de deglución temprana. <strong>Mentón abajo</strong> si el líquido se derrama antes de tragar. <strong>Girar la cabeza hacia el lado débil</strong> si una mitad de la garganta falla. Bolos de 5 mL o menos. Espesar solo después de valorar.',
      tx_farmacologico: 'Ninguno de rutina. La capsaicina, la levodopa y la amantadina se prueban caso por caso, sumadas a la terapia, cuando el reflejo está retrasado. No usar IECA para esto: un ensayo se detuvo por más muertes.',
      tx_intervencionista: 'Esfínter superior que no abre, tras cerca de un año de terapia: miotomía, dilatación o toxina botulínica en un centro con experiencia.',
      criterios_uci: 'Dificultad respiratoria, fiebre o desaturación después de comer. Ver «Broncoaspiración».',
      criterios_tips: 'Espesar reduce la aspiración, pero deja más residuo, se bebe menos y no ha demostrado prevenir neumonía. Revisar qué pastillas se pueden triturar antes de hacerlo.',
      criterios_trasplante: 'Sonda nasogástrica si se prevén semanas. Gastrostomía si pasará de 4 a 6 semanas.',
      pronostico: 'Aumenta la neumonía, la desnutrición, la estancia y la mortalidad.',
      algoritmo: ['Tamizaje', 'Valoración clínica', 'FEES o videofluoroscopia', 'Dieta y postura a la medida', 'Terapia de deglución', 'Higiene de la boca', 'Reevaluar']
    },
    {
      nombre: 'Disfagia después de un ictus',
      color: '#8c3a34',
      definicion: 'Falla de la deglución por el daño del ictus. Es orofaríngea.',
      fisiopatologia: 'La lesión interrumpe la red que coordina la deglución. Suele mejorar porque el lado sano toma el relevo.',
      epidemiologia: 'Más de la mitad en la fase aguda. Al mes baja a cerca de 15 %. Quien aspira tiene 4 veces más riesgo de neumonía.',
      factores_riesgo: ['Déficit grave', 'Disartria o afasia', 'Parálisis facial', 'Lesión del tallo cerebral', 'Edad mayor'],
      clinica: 'Tos, voz húmeda, babeo y comida guardada en la mejilla. La aspiración puede ser silenciosa.',
      criterios_dx: 'Tamizaje formal a todos, lo antes posible y antes de dar cualquier cosa por la boca. Positivo, o negativo con déficit grave, disartria, afasia o parálisis facial: valoración completa y FEES o videofluoroscopia.',
      laboratorio: 'No aplica',
      imagen: 'La del ictus. Ver «Enfermedad cerebrovascular».',
      tx_medico: 'Nada por la boca hasta el tamizaje. Higiene bucal, sentado a 90 grados, textura a la medida y terapia temprana.',
      tx_farmacologico: '<strong>No dar antibiótico preventivo.</strong> Si hay neumonía, tratarla pronto.',
      tx_intervencionista: 'Sonda nasogástrica si no puede comer: no hay que retirarla para evaluar ni para la terapia. Con traqueostomía y lesión supratentorial: estimulación eléctrica faríngea, donde la haya.',
      criterios_uci: 'Neumonía, hipoxemia o deterioro de la conciencia.',
      criterios_tips: 'Retrasar el tamizaje más de 24 horas se asocia con más neumonía. No usar el oxímetro para decidir si aspira.',
      criterios_trasplante: 'Repetir la valoración: muchos recuperan la dieta. Gastrostomía si sigue sin poder después de 4 a 6 semanas.',
      pronostico: 'La mayoría mejora en semanas. La que persiste aumenta la mortalidad y la dependencia.',
      algoritmo: ['Nada por la boca', 'Tamizaje', '¿Falla o alto riesgo? FEES', 'Dieta segura o sonda', 'Terapia e higiene bucal', 'Reevaluar']
    },
    {
      nombre: 'Disfagia en la enfermedad de Parkinson',
      color: '#5a4a7d',
      definicion: 'Falla de la boca, la garganta o el esófago por el Parkinson. Puede aparecer en cualquier etapa.',
      fisiopatologia: 'Movimientos lentos de la lengua, reflejo retrasado y tos débil. El esófago también puede moverse mal.',
      epidemiologia: 'De 40 a 80 de cada 100. Solo 35 % lo refiere, pero 85 % tiene alteraciones al explorarlo.',
      factores_riesgo: ['Enfermedad larga o grave', 'Edad mayor', 'Deterioro cognitivo', 'Tos débil', 'Mala higiene bucal'],
      clinica: 'Comidas largas, babeo, dificultad con las pastillas, voz húmeda, pérdida de peso y neumonías. Muchos no se quejan aunque se les pregunte.',
      criterios_dx: 'Buscar síntomas desde la primera consulta y al menos una vez al año. Si hay alguno, cuestionario de tamizaje (SDQ). Positivo: exploración de la deglución y FEES o videofluoroscopia, <strong>en fase ON</strong>.',
      laboratorio: 'No aplica',
      imagen: 'Endoscopia, bario o manometría si se atoran los sólidos en el pecho o hay regurgitación.',
      dx_diferencial: 'Atrofia multisistémica, parálisis supranuclear y disfagia por neurolépticos.',
      tx_medico: 'Terapia de deglución y entrenamiento de los músculos con los que se exhala. Comer en la fase en que traga mejor.',
      tx_farmacologico: 'Ajustar la levodopa: la respuesta es muy variable. En unos mejora la deglución, en otros no cambia o empeora. Volver a valorar la deglución después de cada cambio. Babeo que molesta: toxina botulínica en las glándulas salivales.',
      criterios_uci: 'Neumonía por aspiración. No suspender de golpe la levodopa si no puede tragar: buscar otra vía.',
      criterios_tips: 'Las pastillas se atoran en casi 1 de cada 3. Preguntar siempre por ellas: si no pasan, el fármaco no actúa.',
      criterios_trasplante: 'Repetir cada año. Hablar pronto de cómo quiere alimentarse más adelante.',
      pronostico: 'La aspiración es una causa importante de hospitalización y de muerte.',
      algoritmo: ['Preguntar cada año', 'Cuestionario SDQ', 'Exploración en fase ON', 'FEES o videofluoroscopia', 'Terapia y ajuste de fármacos']
    },
    {
      nombre: 'Demencia: comer y la pregunta de la sonda',
      color: '#6b5233',
      definicion: 'La demencia afecta la deglución, el reconocimiento de la comida y las ganas de comer.',
      fisiopatologia: 'Se pierde la atención, la coordinación y al final el reflejo. En la fase grave forma parte de la enfermedad.',
      epidemiologia: 'De 20 a 30 de cada 100 tienen disfagia grave con aspiración silenciosa. En fase avanzada, 86 % tiene problemas para comer en 18 meses.',
      factores_riesgo: ['Fase avanzada', 'Neurolépticos', 'Sedantes', 'Mala higiene bucal'],
      clinica: 'Guarda la comida en la boca, escupe, tose, tarda o rechaza. Buscar algo reversible: dolor de boca, candidosis, estreñimiento, delirium o un fármaco nuevo.',
      criterios_dx: 'Preguntar a quien la cuida y observar una comida. Prueba de volumen y viscosidad junto a la cama: sirve para elegir la dieta cuando no se puede hacer FEES ni videofluoroscopia.',
      laboratorio: 'No aplica',
      tx_medico: 'Ayudar a comer con la mano, sin prisa, en un lugar tranquilo. Comida que le guste, en porciones pequeñas. Higiene bucal diaria.',
      tx_farmacologico: 'Bajar o retirar neurolépticos y benzodiacepinas si se puede. No hay fármaco que mejore la deglución aquí.',
      tx_intervencionista: 'En la demencia grave, <strong>la sonda no ha demostrado alargar la vida</strong>. Se asoció con más úlceras por presión. No hay ensayos aleatorizados.',
      criterios_uci: 'Asfixia o neumonía: decidir según las metas de cuidado.',
      criterios_tips: 'La consistencia de miel detuvo más la aspiración en el momento, pero dio más neumonías a 3 meses que el néctar o que bajar el mentón.',
      criterios_trasplante: 'Hablar con la familia antes de la crisis. Ver «Planificación anticipada» y «Futilidad y limitación del esfuerzo terapéutico».',
      pronostico: 'Los problemas para comer anuncian la fase final de la enfermedad.',
      algoritmo: ['Buscar algo reversible', 'Revisar fármacos', 'Observar una comida', 'Ayuda con la mano e higiene', 'Hablar de metas, no solo de sondas']
    },
    {
      nombre: 'Disfagia en el adulto mayor',
      color: '#8a6a2e',
      definicion: 'La edad hace la deglución más lenta (presbifagia). Se vuelve disfagia cuando se suma fragilidad o enfermedad.',
      fisiopatologia: 'La lengua pierde fuerza por sarcopenia y la laringe se cierra tarde. La reserva es poca: una infección o un ingreso la descompensan.',
      epidemiologia: 'De 27 a 34 de cada 100 en casa, más de 40 en residencias y 47 en geriatría de agudos.',
      factores_riesgo: ['Fragilidad', 'Sarcopenia', 'Mala dentadura', 'Boca seca por fármacos', 'Hospitalización'],
      clinica: 'Come menos, tarda más, evita la carne, tose con agua o repite neumonías. Rara vez lo dice por su cuenta.',
      criterios_dx: 'Tamizaje con EAT-10 (anormal desde 2 o 3 puntos). Si es positivo, prueba de volumen y viscosidad: sensibilidad 94 % y especificidad 88 %. Confirmar con FEES o videofluoroscopia si se puede.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Divertículo de Zenker, osteofitos del cuello, tumor, Parkinson no reconocido y miopatía.',
      tx_medico: 'Comer sentado a 90 grados y quedarse así después. Textura adaptada, con la menor viscosidad que sea segura. Suplementos si come menos de 75 % de lo que necesita. Cepillado tras cada comida.',
      tx_farmacologico: 'Retirar lo que seca la boca, seda o relaja. Clorhexidina en enjuague solo por periodos de hasta 15 días.',
      criterios_uci: 'Neumonía, deshidratación o asfixia.',
      criterios_tips: 'La higiene de la boca es lo más barato y lo que mejor previene la neumonía. Las dentaduras se limpian cada día.',
      criterios_trasplante: 'Pesar cada mes. Ver «Desnutrición y valoración del estado nutricional».',
      pronostico: 'Quien tiene disfagia reingresa por neumonía casi el doble: 6,7 contra 3,7 por cada 100 personas al año.',
      algoritmo: ['Preguntar a todo mayor frágil', 'EAT-10', 'Prueba de volumen y viscosidad', 'Textura, postura e higiene', 'Peso cada mes']
    },
    {
      nombre: 'Disfagia por enfermedad neuromuscular',
      color: '#4a6a8a',
      definicion: 'Debilidad de los músculos de la boca y la garganta por esclerosis lateral amiotrófica, miastenia o miopatía.',
      fisiopatologia: 'En la miastenia el músculo se cansa al repetir. En la miositis por cuerpos de inclusión el esfínter superior no abre.',
      epidemiologia: 'Esclerosis lateral amiotrófica: 30 % al diagnóstico y casi todos después. Miastenia: 15 % al inicio y más de la mitad con el tiempo. Cuerpos de inclusión: 65 a 86 %. Dermatomiositis: 20 %.',
      factores_riesgo: ['Inicio bulbar', 'Debilidad del cuello', 'Voz nasal', 'Tos débil'],
      clinica: '<strong>Empeora conforme avanza la comida o el día</strong>: miastenia. Lengua con atrofia y fasciculaciones: motoneurona. Debilidad de hombros y caderas: miopatía.',
      criterios_dx: 'La FEES muestra el patrón: fatiga al repetir en la miastenia, y residuo en los senos piriformes cuando el esfínter superior no abre. La causa se confirma con su propio estudio.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Ictus del tallo cerebral, Guillain-Barré, tirotoxicosis y tumor de la garganta.',
      tx_medico: 'Bolos pequeños, descansos y comidas cortas. Entrenar los músculos con los que se exhala ayuda en la esclerosis lateral amiotrófica.',
      tx_farmacologico: 'Tratar la causa. Babeo: toxina botulínica en las glándulas salivales o un anticolinérgico, que puede secar demasiado y confundir a la persona mayor.',
      tx_intervencionista: 'Esfínter superior que no abre: dilatación, miotomía o toxina. Funcionan en 73, 78 y 49 %, con datos débiles.',
      criterios_uci: '<strong>Disfagia que avanza con voz nasal, cuello débil o falta de aire</strong>: crisis miasténica o falla respiratoria. Medir la capacidad vital.',
      criterios_tips: 'Una disfagia aislada puede ser el primer signo. Ver «Síndrome de Guillain-Barré y miastenia gravis» y «Esclerosis lateral amiotrófica y miopatías».',
      criterios_trasplante: 'En la esclerosis lateral amiotrófica, hablar de la gastrostomía antes de que falle la respiración.',
      pronostico: 'Mejora con el tratamiento en la miastenia y en muchas miopatías. En la motoneurona avanza.',
      algoritmo: ['¿Se cansa al comer?', 'Lengua, cuello y voz', 'Capacidad vital', 'FEES', 'Estudio de la causa']
    },
    {
      nombre: 'Disfagia después de la extubación',
      color: '#3f6b52',
      definicion: 'Dificultad para tragar que aparece al retirar el tubo.',
      fisiopatologia: 'Daño de la laringe por el tubo, músculos débiles, menos sensibilidad, sedación y respiración que no se coordina con la deglución.',
      epidemiologia: 'Cerca de 18 de cada 100 que entran de urgencia a terapia intensiva y 5 de cada 100 de cirugía programada. Los metaanálisis dan de 36 a 41 %.',
      factores_riesgo: ['Días de ventilación: cada uno suma cerca de 20 %', 'Enfermedad neurológica', 'Ingreso de urgencia', 'Mayor gravedad', 'Diálisis', 'Edad mayor'],
      clinica: 'Tos, voz ronca o húmeda y babeo. Cerca de 4 de cada 10 aspiraciones son silenciosas.',
      criterios_dx: 'Tamizaje a <strong>todos</strong> los que tuvieron tubo, cuanto antes: prueba de agua o GUSS-ICU (sensibilidad mayor de 90 %). Si falla, FEES, que se hace en la cama y es la prueba de referencia.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Edema de laringe con estridor, parálisis de una cuerda vocal, ictus nuevo, delirium y debilidad adquirida en la terapia intensiva.',
      tx_medico: 'Nada por la boca hasta pasar el tamizaje. Cabecera elevada, higiene bucal, textura adaptada y terapia de deglución temprana.',
      tx_farmacologico: 'No hay fármaco recomendado. Reducir sedantes.',
      criterios_uci: 'Estridor, trabajo respiratorio o secreciones que no maneja: riesgo de volver a intubar.',
      criterios_tips: 'El GUSS-ICU se probó desde las 24 horas de retirar el tubo. El azul de Evans negativo no descarta aspiración en quien tiene traqueostomía.',
      criterios_trasplante: 'Repetir antes del alta: 10 % sale de terapia intensiva con disfagia.',
      pronostico: 'Al año murió 25 % de quienes la tuvieron, contra 9 % de quienes no.',
      algoritmo: ['Despierto y sin estridor', '¿Traga su saliva?', 'GUSS-ICU o prueba de agua', '¿Falla? FEES', 'Textura y terapia', 'Repetir al alta']
    },
    {
      nombre: 'Disfagia después de radioterapia de cabeza y cuello',
      color: '#a8562a',
      definicion: 'Dificultad para tragar por la radiación, durante el tratamiento o años después.',
      fisiopatologia: 'Primero hay inflamación. Después, fibrosis, daño de los nervios y de los vasos. La boca seca y la boca que no abre lo empeoran.',
      epidemiologia: 'Casi todos la tienen durante la radioterapia. A los 6 meses sigue en la mitad.',
      factores_riesgo: ['Quimioterapia al mismo tiempo', 'Tumor avanzado', 'Dejar de comer por la boca', 'Tabaco'],
      clinica: 'Comida que se queda en la garganta, tos, esfuerzo, sabor alterado y pérdida de peso.',
      criterios_dx: 'Exploración más videofluoroscopia o FEES, que miden seguridad y residuo. La persona suele sentir menos de lo que ocurre.',
      laboratorio: 'No aplica',
      imagen: 'Disfagia nueva o que empeora: buscar recurrencia y estenosis antes de culpar a la radiación.',
      tx_medico: 'Ejercicios de deglución, solos o con un programa intensivo. Tratar la boca que no abre. Espesar con cautela: baja la ingesta de líquidos.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Estenosis: dilatación. Gastrostomía si no cubre sus necesidades.',
      criterios_uci: 'Sangrado de boca o garganta, estridor o neumonía.',
      criterios_tips: 'Solo 13 a 14 % hace los ejercicios como se le indican. Acordar metas propias y revisarlas.',
      criterios_trasplante: 'Seguir por años: puede aparecer mucho después.',
      pronostico: 'Los ejercicios mejoran la deglución. La fibrosis tardía responde menos.',
      algoritmo: ['Descartar recurrencia', 'Videofluoroscopia o FEES', 'Ejercicios y boca', 'Dilatar si hay estenosis', 'Seguir por años']
    },
    {
      nombre: 'Disfagia por fármacos',
      color: '#7a5a2e',
      definicion: 'Un fármaco altera el músculo, el nervio, la saliva o la mucosa.',
      fisiopatologia: 'Los neurolépticos vuelven lentos o anormales los movimientos. Las benzodiacepinas sedan. Los opioides impiden que el esfínter inferior se relaje. Los anticolinérgicos secan la boca.',
      factores_riesgo: ['Edad mayor', 'Demencia o Parkinson', 'Dosis alta', 'Varios sedantes juntos'],
      clinica: 'Empezó o empeoró después de un fármaco nuevo o de subir la dosis.',
      criterios_dx: 'Revisar cada fármaco y los cambios recientes de dosis, sobre todo neurolépticos. Con opioides, la manometría puede parecer acalasia u obstrucción de la salida: repetirla sin ellos si se puede.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Esofagitis por una pastilla: dolor al tragar. Ver «ERGE y trastornos esofágicos».',
      tx_medico: 'Pastillas sentado, con agua. Buscar presentaciones líquidas o que se disuelvan. No triturar sin revisar.',
      tx_farmacologico: 'Suspender el fármaco, bajar la dosis o cambiarlo. Los opioides se retiran antes de pensar en cortar el esfínter.',
      criterios_uci: 'Rigidez y fiebre con un neuroléptico. Ver «Síndrome serotoninérgico y neuroléptico maligno».',
      criterios_tips: 'Con los neurolépticos, a mayor dosis, mayor riesgo de neumonía.',
      criterios_trasplante: 'Revisar en días o semanas si mejoró.',
      pronostico: 'Suele mejorar al retirarlo.',
      algoritmo: ['Lista completa de fármacos', '¿Coincide con el inicio?', 'Suspender o bajar', 'Reevaluar', 'Estudiar si persiste']
    },
    {
      nombre: 'Divertículo de Zenker',
      color: '#7a4a5a',
      figura: 'zenker',
      definicion: 'Bolsa de mucosa que sale por detrás, justo encima del esfínter superior del esófago.',
      fisiopatologia: 'El esfínter superior no se distiende bien. La presión empuja la mucosa por un punto débil de la pared, el triángulo de Killian.',
      epidemiologia: 'Raro: de 0,01 a 0,11 %. Es más común en mayores.',
      factores_riesgo: ['Edad mayor', 'Hombre'],
      clinica: '<strong>Regresa comida sin digerir horas después</strong>, mal aliento, ruidos en el cuello, tos nocturna y pérdida de peso.',
      criterios_dx: 'Esofagograma con bario, de preferencia en movimiento. Muestra la bolsa, su tamaño y el cuello.',
      laboratorio: 'No aplica',
      imagen: 'El bario va <strong>antes</strong> que la endoscopia: el endoscopio puede entrar en la bolsa y perforarla.',
      dx_diferencial: 'Tumor de hipofaringe, membrana, barra cricofaríngea y disfagia neurológica.',
      tx_medico: 'Vigilar si no da síntomas o mide menos de 1 cm.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Con síntomas y más de 1 cm: cortar el músculo cricofaríngeo, por endoscopia o por cirugía abierta. La endoscopia tiene menos complicaciones. La cirugía, menos recurrencia.',
      criterios_uci: 'Después del procedimiento: dolor, fiebre o aire bajo la piel del cuello. Buscar perforación.',
      criterios_tips: 'Avisar del divertículo antes de pasar una sonda, un endoscopio o un ecocardiógrafo transesofágico.',
      criterios_trasplante: 'Si vuelven los síntomas, repetir el bario. Se puede tratar otra vez.',
      pronostico: 'Éxito cercano a 90 %. Con la miotomía endoscópica (Z-POEM), vuelve en 1 a 11 %.',
      algoritmo: ['Sospechar por la regurgitación', 'Bario antes de endoscopia', '¿Síntomas y más de 1 cm?', 'Endoscopia o cirugía']
    },
    {
      nombre: 'Membranas y falta de hierro (Plummer-Vinson)',
      color: '#a04040',
      definicion: 'Tres datos: disfagia, anemia por falta de hierro y membranas en el esófago alto.',
      fisiopatologia: 'No se conoce del todo. La falta de hierro dañaría la mucosa y el músculo.',
      epidemiologia: 'Hoy es raro. Casi siempre son mujeres de 40 a 70 años.',
      factores_riesgo: ['Falta de hierro', 'Menstruación abundante', 'Enfermedad celiaca'],
      clinica: 'Se atoran los sólidos en el cuello, sin dolor, de forma intermitente. Palidez, lengua lisa, grietas en los labios y uñas en cuchara.',
      criterios_dx: 'Anemia ferropénica más una o varias membranas en quien tiene disfagia alta.',
      laboratorio: 'Biometría con volumen corpuscular bajo y ferritina baja. Buscar la causa: sangrado, cáncer y enfermedad celiaca.',
      imagen: 'Bario en movimiento: ve la membrana mejor que la endoscopia, que puede romperla sin que nadie la note.',
      dx_diferencial: 'Cáncer de hipofaringe, estenosis, penfigoide, epidermólisis ampollosa y Zenker.',
      tx_medico: 'Tratar la causa de la pérdida de hierro.',
      tx_farmacologico: 'Hierro. En muchos basta para que la disfagia desaparezca. Dosis y vía: ver «Anemia ferropénica».',
      tx_intervencionista: 'Si sigue o la obstrucción es importante: dilatación. Casi siempre basta una sesión.',
      criterios_uci: 'Comida atorada o anemia con inestabilidad.',
      criterios_tips: 'Aumenta el riesgo de cáncer escamoso de faringe y esófago: de 3 a 15 % en series antiguas.',
      criterios_trasplante: 'Endoscopia cada año por opinión de expertos. No hay prueba de que mejore el pronóstico.',
      pronostico: 'Muy bueno si no hay cáncer.',
      algoritmo: ['Biometría y ferritina', 'Bario en movimiento', 'Hierro y buscar la causa', 'Dilatar si persiste', 'Vigilar cáncer']
    },
    {
      nombre: 'Estenosis benigna del esófago',
      color: '#a8562a',
      definicion: 'Estrechez por cicatriz. <strong>Simple</strong>: menos de 2 cm, recta, con luz de 10 mm o más. <strong>Compleja</strong>: más larga, angulada o más cerrada.',
      fisiopatologia: 'La inflamación repetida deja fibrosis.',
      epidemiologia: 'La causada por reflujo ha bajado con los inhibidores de bomba. Hoy pesan más los cáusticos, la radiación, las suturas y la resección endoscópica.',
      factores_riesgo: ['Reflujo', 'Cáusticos', 'Radiación', 'Cirugía del esófago', 'Esofagitis eosinofílica'],
      clinica: 'Sólidos que se atoran, siempre en el mismo sitio, con avance lento. Si va rápido, pensar en cáncer.',
      criterios_dx: 'Endoscopia con biopsia para descartar cáncer. <strong>Refractaria</strong>: no llega a 14 mm tras 5 sesiones cada 2 a 3 semanas. <strong>Recurrente</strong>: llega a 14 mm y se vuelve a cerrar.',
      laboratorio: 'No aplica',
      imagen: 'Bario si es larga, angulada o el endoscopio no pasa.',
      dx_diferencial: 'Cáncer, esofagitis eosinofílica, anillo, compresión desde fuera y acalasia.',
      tx_medico: 'Ayuno de 6 a 8 horas antes de dilatar. El anticoagulante se maneja caso por caso.',
      tx_farmacologico: 'Inhibidor de bomba si hay reflujo. Refractaria: triamcinolona dentro de la estenosis, 20 mg por cuadrante (0,5 mL de 40 mg/mL), junto con la dilatación. Mitomicina local en las causadas por cáusticos.',
      tx_intervencionista: 'Dilatar con globo o bujía: empezar 1 a 2 mm por arriba de la luz y no hacer más de 3 aumentos por sesión. Repetir cada 1 a 3 semanas hasta 14 o 15 mm. Si falla: incisión, stent de 4 a 8 semanas, autodilatación o cirugía.',
      criterios_uci: 'Dolor en el pecho, fiebre o aire bajo la piel tras dilatar: <strong>perforación</strong>.',
      criterios_tips: 'El stent funciona en 40 % y se mueve en 32 %: no es la primera opción. En la esofagitis eosinofílica también se trata la inflamación.',
      criterios_trasplante: 'Citar en 2 semanas si es compleja. Enseñar a cortar y masticar.',
      pronostico: 'La simple mejora con 1 a 3 sesiones. La refractaria se resuelve en menos de un tercio.',
      algoritmo: ['Biopsia', '¿Simple o compleja?', 'Dilatar, 3 aumentos por sesión', 'Meta: 14 a 15 mm', '5 sesiones sin lograrlo: refractaria', 'Triamcinolona, incisión o stent']
    },
    {
      nombre: 'Anillo de Schatzki',
      color: '#8a4a5e',
      definicion: 'Anillo delgado de mucosa en la unión del esófago con el estómago.',
      fisiopatologia: 'No se conoce bien. Acompaña a la hernia hiatal.',
      epidemiologia: 'Aparece en 3 de cada 100 endoscopias.',
      factores_riesgo: ['Hernia hiatal', 'Reflujo'],
      clinica: '<strong>Se atora la carne o el pan de vez en cuando</strong>, sobre todo al comer rápido. Entre episodios, nada.',
      criterios_dx: 'Se ve en la endoscopia o en el bario con el esófago bien distendido. Tomar biopsias: 9 % tuvo también esofagitis eosinofílica.',
      laboratorio: 'No aplica',
      imagen: 'El bario es sensible para detectar anillos.',
      dx_diferencial: 'Esofagitis eosinofílica, estenosis péptica y membrana.',
      tx_medico: 'Masticar bien y comer despacio.',
      tx_farmacologico: 'Inhibidor de bomba si hay reflujo.',
      tx_intervencionista: 'Dilatar: cuenta como estenosis simple. Si vuelve, incisión del anillo por endoscopia.',
      criterios_uci: 'Comida atorada: ver «ERGE y trastornos esofágicos».',
      criterios_tips: 'Si no da síntomas, no se trata.',
      criterios_trasplante: 'Puede volver: avisar que regrese si se atora otra vez.',
      pronostico: 'Muy bueno.',
      algoritmo: ['Atoramiento de vez en cuando', 'Endoscopia y biopsias', 'Dilatar', 'Tratar el reflujo', 'Repetir si vuelve']
    },
    {
      nombre: 'Compresión desde fuera y arteria lusoria',
      color: '#5a5a6a',
      definicion: 'Algo empuja el esófago. En la disfagia lusoria es una arteria subclavia derecha que nace del lado izquierdo y pasa por detrás.',
      fisiopatologia: 'La arteria aprieta más al perder elasticidad con la edad. Por eso puede dar síntomas tarde, aunque sea de nacimiento.',
      epidemiologia: 'La arteria aberrante está en 0,4 a 1,8 % de las personas. Muchas nunca lo notan.',
      factores_riesgo: ['Edad mayor', 'Dilatación en el origen de la arteria (divertículo de Kommerell)'],
      clinica: 'Sólidos que se atoran arriba, con avance lento. Otras causas: ganglios, tumor de pulmón, tiroides grande, aurícula izquierda u osteofitos.',
      criterios_dx: 'Bario con una muesca en la parte alta y angiotomografía que muestra la arteria.',
      laboratorio: 'No aplica',
      imagen: 'La endoscopia puede salir normal o mostrar un bulto que late. No tomar biopsia de eso.',
      tx_medico: 'Si conserva su peso: masticar bien y comer despacio.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Pierde peso o no tolera: cirugía vascular, abierta o combinada. Tumor: tratar la causa.',
      criterios_uci: 'Vómito con sangre y arteria aberrante: posible fístula.',
      criterios_tips: 'Encontrar la arteria no prueba que cause la disfagia. Completar antes la manometría.',
      criterios_trasplante: 'Vigilar el diámetro si hay divertículo de Kommerell.',
      pronostico: 'Suele mejorar después de operar a quien está bien elegido.',
      algoritmo: ['Endoscopia y bario', 'Angiotomografía', '¿Hay otra causa?', 'Cambios al comer', 'Cirugía si pierde peso']
    },
    {
      nombre: 'Obstrucción funcional de la salida del esófago',
      color: '#3d5a73',
      definicion: 'El esfínter inferior no se relaja del todo, pero el esófago conserva sus contracciones. En eso se distingue de la acalasia.',
      fisiopatologia: 'Muchas veces hay algo mecánico: hernia, estenosis, una cirugía antirreflujo o un tumor. Otras veces, un opioide. A veces es solo un artefacto.',
      epidemiologia: 'Aparece en casi 10 % de las manometrías. Más de un tercio no tiene importancia clínica.',
      factores_riesgo: ['Opioides', 'Hernia hiatal', 'Cirugía antirreflujo', 'Esofagitis eosinofílica'],
      clinica: 'Disfagia o dolor en el pecho que no es del corazón.',
      criterios_dx: 'Relajación alta <strong>acostado y sentado</strong>, presión elevada en 20 % o más de las degluciones y contracciones presentes. Además, síntomas y un estudio que lo apoye: esofagograma cronometrado o distensibilidad (FLIP).',
      laboratorio: 'No aplica',
      imagen: 'Revisar la endoscopia y las biopsias. Tomografía o ultrasonido endoscópico si se sospecha un tumor.',
      dx_diferencial: 'Acalasia temprana, estenosis, cáncer de la unión y artefacto.',
      tx_medico: 'Esperar y revisar. Una parte importante mejora sola.',
      tx_farmacologico: 'Suspender opioides. Inhibidor de bomba si hay reflujo.',
      tx_intervencionista: 'Con causa mecánica: tratarla. Sin causa y con síntomas que duran o empeoran: toxina, dilatación o miotomía. Responde más de 60 %.',
      criterios_uci: 'Pérdida rápida de peso en una persona mayor: buscar cáncer.',
      criterios_tips: 'No cortar un esfínter por un trazo aislado.',
      criterios_trasplante: 'Repetir la manometría si sigue: algunas evolucionan a acalasia.',
      pronostico: 'Bueno en la mayoría.',
      algoritmo: ['Buscar causa mecánica', 'Suspender opioides', 'Confirmar con bario o FLIP', 'Esperar y revisar', 'Tratar si persiste']
    },
    {
      nombre: 'Peristalsis débil del esófago',
      color: '#4a6a5a',
      definicion: 'Más de 70 % de las degluciones son inefectivas, o la mitad o más fallan del todo.',
      fisiopatologia: 'El esófago empuja poco. Suele ir con reflujo.',
      factores_riesgo: ['Reflujo', 'Esclerosis sistémica', 'Calcioantagonistas'],
      clinica: 'Acidez o sólidos que bajan lento. Muchos no sienten nada: el trazo no explica por sí solo los síntomas.',
      criterios_dx: 'Manometría con relajación normal y más de 70 % de degluciones inefectivas, o 50 % o más fallidas. Entre 50 y 70 % no es concluyente.',
      laboratorio: 'No aplica',
      imagen: 'El bario puede mostrar vaciamiento lento.',
      dx_diferencial: 'Esclerosis sistémica: contracciones ausentes, Raynaud y piel dura. Ver «Esclerosis sistémica y Raynaud».',
      tx_medico: 'Comer sentado, bocados pequeños y líquido con cada bocado.',
      tx_farmacologico: 'Tratar el reflujo. No hay fármaco que recupere la fuerza del esófago: la metoclopramida y la domperidona no lo hacen. Revisar calcioantagonistas y sildenafil.',
      criterios_uci: 'No es una urgencia. Lo es la comida atorada.',
      criterios_tips: 'Decirle que es un hallazgo común y casi siempre leve.',
      criterios_trasplante: 'No repetir la manometría si los síntomas no cambian.',
      pronostico: 'Bueno. Rara vez avanza.',
      algoritmo: ['Endoscopia normal', 'Manometría', 'Buscar esclerosis sistémica', 'Tratar el reflujo', 'Quitar lo que relaja']
    },
    {
      nombre: 'Disfagia funcional',
      color: '#6a5a7a',
      definicion: 'Siente que la comida se atora, pero no hay lesión, reflujo, esofagitis eosinofílica ni un trastorno mayor del movimiento.',
      fisiopatologia: 'El esófago está más sensible. La ansiedad y la vigilancia al tragar lo aumentan.',
      epidemiologia: 'De 1 a 3 de cada 100 personas.',
      factores_riesgo: ['Ansiedad', 'Haberse atragantado antes'],
      clinica: 'Va y viene. No pierde peso. Sólidos y líquidos por igual.',
      criterios_dx: 'Se llega por descarte: endoscopia y <strong>biopsias</strong> normales, manometría sin trastorno mayor y reflujo descartado.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Reflujo sin esofagitis: 40 % de las disfagias sin obstrucción tienen exposición ácida anormal, y mejoran con tratamiento.',
      tx_medico: 'Explicar que es real y que no es peligroso. Comer sentado y despacio, evitar lo que la dispara.',
      tx_farmacologico: 'Probar un inhibidor de bomba. Un antidepresivo a dosis baja se puede considerar, sin ensayos que lo apoyen en la disfagia. La buspirona no fue mejor que el placebo.',
      criterios_uci: 'Peso que baja o anemia: el diagnóstico está mal. Volver a estudiar.',
      criterios_tips: 'No repetir endoscopias si nada cambió.',
      criterios_trasplante: 'Revisar en unos meses.',
      pronostico: 'Bueno. Muchos mejoran con el tiempo.',
      algoritmo: ['Endoscopia con biopsias', 'Manometría', 'Medir reflujo', 'Explicar y tranquilizar', 'Revisar si algo cambia']
    },
    {
      nombre: 'Disfagia por cáncer de esófago',
      color: '#7a1f2e',
      definicion: 'El tumor cierra la luz. Aquí se trata el alivio: poder comer.',
      fisiopatologia: 'Primero no pasan los sólidos y luego tampoco los líquidos. A veces el tumor abre una fístula hacia la tráquea.',
      factores_riesgo: ['Tabaco y alcohol', 'Barrett', 'Acalasia de años', 'Lesión antigua por cáustico'],
      clinica: 'Avanza en semanas, con pérdida de peso. <strong>Tos al beber líquidos</strong>: fístula hacia la vía aérea.',
      criterios_dx: 'Endoscopia con biopsia. Antes de aliviar, el equipo define si la meta es curar o paliar.',
      laboratorio: 'No aplica',
      imagen: 'Tomografía. Contraste o broncoscopia si se sospecha fístula.',
      tx_medico: 'Nutrición desde el primer día. Si se va a operar o a dar quimiorradiación curativa: sonda, no stent.',
      tx_farmacologico: 'La quimioterapia y la radioterapia también alivian la disfagia, aunque tardan más.',
      tx_intervencionista: '<strong>Stent sí</strong>: fístula, o enfermedad avanzada con poca expectativa de vida que necesita alivio inmediato. <strong>Stent no</strong>: plan curativo, estenosis benigna posterior o recurrencia después de quimiorradiación. Con más tiempo por delante: radioterapia o braquiterapia, con alivio más duradero.',
      criterios_uci: 'Fístula con neumonía, sangrado o dolor intenso después del stent: perforación.',
      criterios_tips: 'El stent alivia más rápido que la braquiterapia, pero a los 30 días ya no hay diferencia, y complica más: 13 contra 5 %. Antes de radiar, avisar que hay un stent.',
      criterios_trasplante: 'Si vuelve la disfagia: comida atorada, stent movido o crecimiento del tumor. Endoscopia.',
      pronostico: 'Depende de la etapa. Ver «Síntomas al final de la vida» si la meta es el alivio.',
      algoritmo: ['Biopsia y etapa', '¿Fístula? Stent', '¿Plan curativo? Sonda, no stent', '¿Poco tiempo? Stent', '¿Más tiempo? Radioterapia', 'Reevaluar']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el hospital la meta es que nadie coma antes de comprobar que puede tragar. En la consulta, que no se pierda peso mientras llega el estudio.',
    parametros: [
      'Tamizaje anotado antes de la primera toma por la boca',
      'Peso cada semana y líquidos ingeridos cada día',
      'Temperatura, saturación y tos durante y después de comer',
      'Higiene bucal, al menos cada 12 horas',
      'Forma en que toma cada pastilla',
      'Nueva valoración si cambia la conciencia o la dieta'
    ],
    criterios_uci_general: 'No puede tragar saliva, estridor, neumonía con hipoxemia, voz nasal con cuello débil, o dolor y fiebre después de dilatar.',
    criterios_tips_general: 'Antes de indicar «dieta en papilla», tres preguntas: ¿quién valoró la deglución?, ¿qué consistencia pasó bien?, ¿cuándo se revisa de nuevo?',
    criterios_trasplante_general: 'Gastroenterología: toda disfagia esofágica. Foniatría o terapia de deglución: toda la orofaríngea. Neurología: causa no aclarada, o debilidad y fatiga.',
    prevencion: 'Tamizar a todos después de un ictus y de una extubación. Cepillar los dientes. Comer sentado. Evitar sedantes en el adulto mayor. Pastillas con agua y sin acostarse.'
  }
};

export const compCites = {
  'Disfagia esofágica: el primer estudio': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], imagen: [1], dx_diferencial: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1] },
  'Disfagia orofaríngea: confirmar y tratar': { definicion: [1], fisiopatologia: [2, 13], epidemiologia: [1], criterios_dx: [1, 2], laboratorio: [1], tx_medico: [2], tx_farmacologico: [2], tx_intervencionista: [2], criterios_tips: [2, 13], criterios_trasplante: [13], pronostico: [1, 13], algoritmo: [2] },
  'Disfagia después de un ictus': { epidemiologia: [2, 11, 13], factores_riesgo: [2], criterios_dx: [2, 11], tx_medico: [2, 13], tx_farmacologico: [12], tx_intervencionista: [2], criterios_tips: [2], criterios_trasplante: [13], pronostico: [13] },
  'Disfagia en la enfermedad de Parkinson': { definicion: [7], epidemiologia: [7], factores_riesgo: [7], clinica: [7], criterios_dx: [7], imagen: [7], tx_medico: [2, 7], tx_farmacologico: [2, 7], criterios_tips: [2], criterios_trasplante: [7], pronostico: [7], algoritmo: [7] },
  'Demencia: comer y la pregunta de la sonda': { epidemiologia: [2, 13], criterios_dx: [13], tx_farmacologico: [2], tx_intervencionista: [9], criterios_tips: [10], pronostico: [13] },
  'Disfagia en el adulto mayor': { definicion: [13], fisiopatologia: [13], epidemiologia: [13], criterios_dx: [13, 21], tx_medico: [13], tx_farmacologico: [13, 15], criterios_tips: [13], pronostico: [13] },
  'Disfagia por enfermedad neuromuscular': { fisiopatologia: [2], epidemiologia: [2], criterios_dx: [2], tx_medico: [2], tx_farmacologico: [2], tx_intervencionista: [2] },
  'Disfagia después de la extubación': { fisiopatologia: [5], epidemiologia: [5], factores_riesgo: [5], clinica: [5], criterios_dx: [5, 6], tx_medico: [5], tx_farmacologico: [5], criterios_tips: [2, 6], criterios_trasplante: [5], pronostico: [5], algoritmo: [5, 6] },
  'Disfagia después de radioterapia de cabeza y cuello': { fisiopatologia: [17], epidemiologia: [17], clinica: [17], criterios_dx: [17], tx_medico: [17], criterios_tips: [17], criterios_trasplante: [17], pronostico: [17] },
  'Disfagia por fármacos': { fisiopatologia: [1, 2, 15], criterios_dx: [2, 8], tx_medico: [2], tx_farmacologico: [1], criterios_tips: [2] },
  'Divertículo de Zenker': { definicion: [4], fisiopatologia: [4], epidemiologia: [4], clinica: [4], criterios_dx: [4], imagen: [1, 4], tx_medico: [4], tx_intervencionista: [1, 4], pronostico: [4], algoritmo: [1, 4] },
  'Membranas y falta de hierro (Plummer-Vinson)': { definicion: [14], fisiopatologia: [14], epidemiologia: [14], factores_riesgo: [14], clinica: [14], criterios_dx: [14], laboratorio: [14, 15], imagen: [15], dx_diferencial: [14, 15], tx_medico: [14], tx_farmacologico: [14, 15], tx_intervencionista: [14], criterios_tips: [14], criterios_trasplante: [14, 15], pronostico: [14], algoritmo: [14, 15] },
  'Estenosis benigna del esófago': { definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], criterios_dx: [3], imagen: [3], tx_medico: [3], tx_farmacologico: [3], tx_intervencionista: [3], criterios_uci: [3], criterios_tips: [3], pronostico: [3], algoritmo: [3] },
  'Anillo de Schatzki': { epidemiologia: [16], criterios_dx: [1, 16], imagen: [1], tx_farmacologico: [3], tx_intervencionista: [3] },
  'Compresión desde fuera y arteria lusoria': { definicion: [20], epidemiologia: [20], criterios_dx: [1, 20], tx_medico: [20], tx_intervencionista: [20] },
  'Obstrucción funcional de la salida del esófago': { definicion: [8], fisiopatologia: [1, 8], epidemiologia: [8], factores_riesgo: [1], clinica: [8], criterios_dx: [1, 8], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1, 8], criterios_trasplante: [8], algoritmo: [1, 8] },
  'Peristalsis débil del esófago': { definicion: [8], clinica: [1], criterios_dx: [8], imagen: [8], tx_farmacologico: [1] },
  'Disfagia funcional': { definicion: [1], epidemiologia: [1], criterios_dx: [1], dx_diferencial: [1], tx_farmacologico: [1] },
  'Disfagia por cáncer de esófago': { criterios_dx: [1, 18], tx_medico: [18], tx_farmacologico: [18, 19], tx_intervencionista: [18, 19], criterios_tips: [19], criterios_trasplante: [19], algoritmo: [18, 19] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Regresa comida sin digerir horas después, con mal aliento', p: 'Divertículo de Zenker', desc: 'Bario antes que endoscopia.' },
  { s: 'Traga bien al inicio y mal al final de la comida', p: 'Miastenia gravis', desc: 'Buscar párpados caídos y visión doble. Medir la capacidad vital.' },
  { s: 'Se atora la carne de vez en cuando, y entre episodios nada', p: 'Anillo de Schatzki', desc: 'También esofagitis eosinofílica: tomar biopsias.' },
  { s: 'Tos con cada trago de agua en quien tiene cáncer de esófago', p: 'Fístula hacia la tráquea', desc: 'Suspender la vía oral. Es la indicación clara de stent.' },
  { s: 'Voz húmeda después de beber', p: 'Líquido sobre las cuerdas vocales', desc: 'Suspender la prueba y pedir FEES.' },
  { s: 'Uñas en cuchara, lengua lisa y sólidos que se atoran en el cuello', p: 'Plummer-Vinson', desc: 'Ferritina y bario en movimiento.' }
];

export const escalaRefs = {
  '¿Alta o baja? (calculadora disponible)': [1],
  'Tamizaje después de la extubación, GUSS-ICU (calculadora disponible)': [6],
  'EAT-10': [13, 21],
  'Disfagia baja: qué estudio sigue (calculadora disponible)': [1],
  'Leer la manometría, Chicago 4.0 (calculadora disponible)': [1, 8],
  'Estenosis benigna: simple, compleja o refractaria (calculadora disponible)': [3],
  'Cáncer de esófago: ¿stent? (calculadora disponible)': [18, 19],
  'Tamaño del divertículo de Zenker': [4]
};
export const escalaCalc = {
  '¿Alta o baja? (calculadora disponible)': 'dfgNivel',
  'Tamizaje después de la extubación, GUSS-ICU (calculadora disponible)': 'dfgGuss',
  'Disfagia baja: qué estudio sigue (calculadora disponible)': 'dfgEstudio',
  'Leer la manometría, Chicago 4.0 (calculadora disponible)': 'dfgManometria',
  'Estenosis benigna: simple, compleja o refractaria (calculadora disponible)': 'dfgEstenosis',
  'Cáncer de esófago: ¿stent? (calculadora disponible)': 'dfgStent'
};

export const compGroups = [
  { title: 'Por dónde empezar', items: ['Disfagia esofágica: el primer estudio', 'Disfagia orofaríngea: confirmar y tratar'] },
  { title: 'Alta: del nervio y del músculo', items: ['Disfagia después de un ictus', 'Disfagia en la enfermedad de Parkinson', 'Demencia: comer y la pregunta de la sonda', 'Disfagia en el adulto mayor', 'Disfagia por enfermedad neuromuscular'] },
  { title: 'Por un tratamiento', items: ['Disfagia después de la extubación', 'Disfagia después de radioterapia de cabeza y cuello', 'Disfagia por fármacos'] },
  { title: 'Algo estorba el paso', items: ['Divertículo de Zenker', 'Membranas y falta de hierro (Plummer-Vinson)', 'Estenosis benigna del esófago', 'Anillo de Schatzki', 'Compresión desde fuera y arteria lusoria', 'Disfagia por cáncer de esófago'] },
  { title: 'Endoscopia normal', items: ['Obstrucción funcional de la salida del esófago', 'Peristalsis débil del esófago', 'Disfagia funcional'] }
];

export const complicacionesIntro = 'Diecinueve fichas en cinco grupos. La acalasia, el espasmo, la esofagitis eosinofílica y la comida atorada están en «ERGE y trastornos esofágicos».';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La historia separa la disfagia alta de la baja, pero no basta para cerrar el diagnóstico. La alta se confirma viendo la deglución. La baja se estudia con endoscopia y biopsias.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Ordenar el problema' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Le cuesta tragar', color: '#4a5a7a', target: 'definicion' },
  branches: [
    { title: 'No traga saliva', sub: 'Comida atorada', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Endoscopia urgente', sub: 'Proteger la vía aérea', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Alta', sub: 'Tos, nariz, tarda en iniciar', color: '#3d5a73', target: 'diagnostico', leaves: [
      { title: 'Tamizaje', sub: 'Agua o varias consistencias', color: '#3d5a73', target: 'clasificacion' },
      { title: 'FEES o fluoroscopia', sub: '¿Aspira? ¿Residuo?', color: '#3d5a73', target: 'diagnostico' }
    ] },
    { title: 'Baja', sub: 'Se detiene en el pecho', color: '#a8562a', target: 'diagnostico', leaves: [
      { title: 'Endoscopia y biopsias', sub: 'A todo adulto', color: '#a8562a', target: 'diagnostico' },
      { title: 'Si es normal', sub: 'Manometría', color: '#5a4a7a', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [1], laboratorio: [1, 14], no_invasivos: [1, 2, 13], imagen: [1] };
export const clasificacionCite = [1];
export const seguimientoCite = [2, 5, 12, 13];
export const figurasDefinicion = ['alta-baja'];
export const figurasClasificacion = ['camino-estudio'];

// Dibujo propio, en 480 de ancho: a 375 px el texto sigue siendo legible.
const ROJO = '#8c2e3a', NARANJA = '#a8562a', AZUL = '#3d5a73', MORADO = '#5a4a7a', VERDE = '#3f6b52';

const paso = (y, color, n, titulo, detalle) => `
  <rect x="6" y="${y}" width="468" height="54" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="32" height="54" rx="7" fill="${color}"/>
  <text x="22" y="${y + 33}" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${n}</text>
  <text x="50" y="${y + 22}" font-size="15" font-weight="700" fill="var(--ink)">${titulo}</text>
  <text x="50" y="${y + 42}" font-size="13.5" fill="var(--ink)">${detalle}</text>`;

export const figuras = {
  'alta-baja': {
    titulo: '¿Alta o baja? Lo que cuenta la persona',
    fuente: 'Mari et al. 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 352" role="img" aria-labelledby="ab-title ab-desc">
      <title id="ab-title">Disfagia alta y disfagia baja</title>
      <desc id="ab-desc">Alta u orofaríngea: tarda en iniciar, tose al tragar, regresa por la nariz o traga varias veces. Baja o esofágica: se detiene en el pecho; solo sólidos sugiere obstrucción, sólidos y líquidos sugiere un problema de movimiento.</desc>
      <path d="M58 40 C58 14 112 6 134 32 C146 48 142 62 152 76 C156 84 146 86 145 92 C146 106 142 114 124 114 L118 114 L120 140 C150 150 168 162 172 190 L172 340 L18 340 L18 190 C22 162 46 150 72 140 L72 104 C60 88 56 64 58 40 Z" fill="var(--panel)" stroke="var(--ink-dim)" stroke-width="2"/>
      <path d="M142 86 C122 82 104 84 98 100 L96 148" fill="none" stroke="${AZUL}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M96 164 L96 286" fill="none" stroke="${NARANJA}" stroke-width="13" stroke-linecap="round"/>
      <path d="M96 292 C96 308 116 298 134 302 C152 308 144 330 118 330 C98 330 88 314 92 296" fill="none" stroke="var(--ink-dim)" stroke-width="3"/>
      <line x1="84" y1="156" x2="108" y2="156" stroke="var(--ink)" stroke-width="3"/>
      <rect x="190" y="8" width="284" height="142" rx="8" fill="${AZUL}" opacity=".14"/>
      <text x="204" y="32" font-size="16" font-weight="700" fill="var(--ink)">Alta: orofaríngea</text>
      <text x="204" y="55" font-size="14" fill="var(--ink)">&#8226; Tarda en empezar a tragar</text>
      <text x="204" y="76" font-size="14" fill="var(--ink)">&#8226; Tose al tragar</text>
      <text x="204" y="97" font-size="14" fill="var(--ink)">&#8226; Le regresa por la nariz</text>
      <text x="204" y="118" font-size="14" fill="var(--ink)">&#8226; Traga varias veces para vaciar</text>
      <text x="204" y="141" font-size="14" font-weight="700" fill="var(--ink)">Basta una: ver la deglución</text>
      <rect x="190" y="162" width="284" height="142" rx="8" fill="${NARANJA}" opacity=".15"/>
      <text x="204" y="186" font-size="16" font-weight="700" fill="var(--ink)">Baja: esofágica</text>
      <text x="204" y="209" font-size="14" fill="var(--ink)">&#8226; Se detiene detrás del esternón</text>
      <text x="204" y="230" font-size="14" fill="var(--ink)">&#8226; Solo sólidos: obstrucción</text>
      <text x="204" y="251" font-size="14" fill="var(--ink)">&#8226; También líquidos: movimiento</text>
      <text x="204" y="272" font-size="14" fill="var(--ink)">&#8226; Avanza rápido: cáncer</text>
      <text x="204" y="295" font-size="14" font-weight="700" fill="var(--ink)">Endoscopia con biopsias</text>
      <text x="332" y="330" text-anchor="middle" font-size="13.5" fill="var(--ink)">El sitio que señala puede engañar</text>
    </svg>`
  },
  'camino-estudio': {
    titulo: 'Disfagia baja: los estudios, en orden',
    fuente: 'Mari et al. 2025; Yadlapati et al. 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 344" role="img" aria-labelledby="ce-title ce-desc">
      <title id="ce-title">Orden de estudios en la disfagia esofágica</title>
      <desc id="ce-desc">Uno: endoscopia a todo adulto. Dos: al menos 6 biopsias de dos niveles, aunque se vea normal. Tres: manometría de alta resolución. Cuatro: medir el reflujo. Cinco: si todo es normal, disfagia funcional. El bario va primero si se sospecha divertículo, estenosis alta o cáustico.</desc>
      ${paso(6, NARANJA, 1, 'Endoscopia', 'A todo adulto. Con alarma, en 2 semanas o menos')}
      ${paso(66, ROJO, 2, 'Biopsias', 'Al menos 6, de 2 niveles, aunque se vea normal')}
      ${paso(126, MORADO, 3, 'Manometría de alta resolución', 'Acalasia, espasmo u obstrucción de la salida')}
      ${paso(186, AZUL, 4, 'Medir el reflujo', 'Alterado en 40 % de las que no tienen obstrucción')}
      ${paso(246, VERDE, 5, 'Todo normal: disfagia funcional', 'Explicar, tranquilizar y revisar')}
      <text x="240" y="318" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">El bario va primero si se sospecha</text>
      <text x="240" y="337" text-anchor="middle" font-size="13.5" fill="var(--ink)">divertículo, estenosis alta o cáustico</text>
    </svg>`
  },
  'zenker': {
    titulo: 'Divertículo de Zenker, visto de lado',
    fuente: 'Ramamurthy et al. 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 320" role="img" aria-labelledby="zk-title zk-desc">
      <title id="zk-title">Divertículo de Zenker</title>
      <desc id="zk-desc">La bolsa sale por detrás de la faringe, justo encima del músculo cricofaríngeo, que no abre bien. La comida se queda en la bolsa y regresa horas después. El tratamiento corta ese músculo.</desc>
      <path d="M150 20 C150 70 158 100 168 134 L168 300" fill="none" stroke="var(--ink-dim)" stroke-width="3"/>
      <path d="M196 20 L196 116 C206 118 246 124 248 172 C250 214 212 220 204 186 C200 168 200 160 198 150 L196 300" fill="${NARANJA}" fill-opacity=".18" stroke="var(--ink-dim)" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="224" cy="186" r="8" fill="${NARANJA}"/><circle cx="236" cy="172" r="6" fill="${NARANJA}"/><circle cx="215" cy="172" r="6" fill="${NARANJA}"/>
      <path d="M201 150 L203 184" stroke="${ROJO}" stroke-width="10" stroke-linecap="round"/>
      <path d="M173 22 V78 M166 70 L173 80 L180 70" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M96 60 L120 60 L120 300 M96 60 L96 300" fill="none" stroke="${AZUL}" stroke-width="3" opacity=".7"/>
      <text x="84" y="200" text-anchor="end" font-size="14" fill="var(--ink)">Vía aérea</text>
      <text x="196" y="314" text-anchor="middle" font-size="14" fill="var(--ink)">Esófago</text>
      <text x="208" y="36" font-size="14" fill="var(--ink)">Faringe</text>
      <line x1="250" y1="160" x2="280" y2="132" stroke="var(--ink-dim)"/>
      <text x="284" y="118" font-size="14.5" font-weight="700" fill="var(--ink)">La bolsa guarda comida</text>
      <text x="284" y="137" font-size="13.5" fill="var(--ink)">y la regresa sin digerir</text>
      <line x1="207" y1="182" x2="280" y2="234" stroke="var(--ink-dim)"/>
      <text x="284" y="230" font-size="14.5" font-weight="700" fill="var(--ink)">Músculo cricofaríngeo</text>
      <text x="284" y="249" font-size="13.5" fill="var(--ink)">No abre bien: es lo</text>
      <text x="284" y="267" font-size="13.5" fill="var(--ink)">que se corta al tratar</text>
    </svg>`
  }
};
