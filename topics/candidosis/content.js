// topics/candidosis/content.js - Candidosis mucocutánea e invasiva (módulo 134, Infectología, "Infecciones
// tropicales, zoonosis y parasitosis"); cubre el ítem del temario "Candidosis mucocutánea e invasiva". En la
// persona con VIH, la candidiasis de las mucosas tiene además su ficha en `vih-oportunistas` ("Candidiasis
// mucocutánea"), a la que este tema remite con texto en lugar de repetirla.
//
// Fuentes, leídas antes de escribir:
//   [1] Pappas 2016, guía de la IDSA de candidiasis (Clin Infect Dis 2016;62(4):e1-50), en el repo, texto extraído
//       entero. Leídas las 140 recomendaciones del resumen y los capítulos de fármacos, diagnóstico, candidemia
//       (con y sin neutropenia), catéter, candidiasis diseminada crónica, UCI (empírico y profilaxis),
//       intraabdominal, vía respiratoria, endocarditis y dispositivos, tromboflebitis, hueso y articulación,
//       ojo, sistema nervioso central, vías urinarias, vulvovaginal, orofaríngea y esofágica. Pasajes literales
//       que sostienen lo que más pesa:
//         - "An echinocandin ... is recommended as initial therapy (strong recommendation; high-quality evidence)"
//           (rec. 1).
//         - "Recommended duration of therapy for candidemia without obvious metastatic complications is for 2 weeks
//           after documented clearance of Candida species from the bloodstream and resolution of symptoms
//           attributable to candidemia" (rec. 12).
//         - "Central venous catheters (CVCs) should be removed as early as possible in the course of candidemia
//           when the source is presumed to be the CVC and the catheter can be removed safely" (rec. 13).
//         - "fluconazole should be considered first-line therapy only in patients who are hemodynamically stable,
//           who have had no previous exposure to azoles, and who do not belong in a group at high risk for
//           C. glabrata infection, including those who are elderly, have underlying malignancy, or are diabetic"
//           (resumen de la evidencia de la pregunta I).
//         - "Growth of Candida from respiratory secretions usually indicates colonization and rarely requires
//           treatment with antifungal therapy" (rec. 58).
//         - "Treatment with antifungal agents is NOT recommended unless the patient belongs to a group at high risk
//           for dissemination" (rec. 98).
//         - "Systemic antifungal therapy is always required. A diagnostic trial of antifungal therapy is
//           appropriate before performing an endoscopic examination" (rec. 131).
//   [2] NIH/CDC/HIVMA-IDSA, guía de infecciones oportunistas en el VIH, capítulo "Candidiasis (mucocutaneous)",
//       actualizado el 16/09/2024, en el repo (págs. D-1 a D-7 del PDF de 742 págs.). Se usa solo para lo que [1]
//       no describe: el aspecto de la candidiasis oral y esofágica, su diagnóstico, la endoscopia si no responde
//       en 7 días y las preferencias propias de la persona con VIH. Pasaje literal: "Oropharyngeal candidiasis
//       (oral thrush) is characterized by painless, creamy white, plaque-like lesions ... In many cases, lesions
//       can be scraped off with a tongue depressor or other instrument."
//
// Límites que se declaran: [1] es de 2016. Las especies multirresistentes que empezaba a describir no tienen
// aquí un tratamiento propio más allá del de la guía (anfotericina B lipídica). No se escribe: la candidiasis
// neonatal (preguntas VII de la guía), las dosis pediátricas, la candidiasis cutánea, que [1] no trata, ni los
// antifúngicos nuevos que [2] añade para la vulvovaginal recurrente de la persona con VIH.
//
// Dos incoherencias de la propia guía y cómo se resolvieron:
//   - Niveles de voriconazol: el apartado de monitorización da una ventana valle de 1 a 5,5 mg/L; el de
//     endoftalmitis pide entre 2 y 5 µg/mL. Se escribe 2 a 5 solo en la ficha del ojo, que es donde la guía lo pone.
//   - Corticoides en la candidiasis hepatoesplénica: la rec. 27 dice AINE o corticoides "short-term (1-2 weeks)";
//     el resumen de la evidencia dice que en la mayoría de los casos publicados fueron "several weeks". Se usa la
//     recomendación graduada.

export const meta = {
  id: 'candidosis',
  titulo: 'Candidosis mucocutánea e invasiva',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#5e6b2e'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>candidosis</strong> o candidiasis va de las infecciones de las mucosas (boca, esófago y vagina), que no se consideran invasivas en sentido clásico, a la <strong>candidiasis invasiva</strong>: la candidemia y la infección profunda de órganos. Más de 90% de la enfermedad invasiva la causan cinco especies, C. albicans, C. glabrata, C. tropicalis, C. parapsilosis y C. krusei, cada una con su propia sensibilidad a los antifúngicos; las especies no albicans son ya cerca de la mitad de los aislados de la sangre.</p>
<p style="margin:0 0 14px;">La candidemia es una de las bacteriemias más frecuentes asociadas a la atención sanitaria, y su mortalidad depende de tratar pronto y de controlar el foco: equinocandina de inicio, retirar el catéter si es la fuente, hemocultivos hasta que se negativicen, fondo de ojo y 2 semanas desde el primer hemocultivo negativo. En cambio, Candida en las secreciones respiratorias o en la orina sin síntomas casi nunca se trata. La guía que sostiene el tema es de la IDSA, de 2016; el aspecto de la candidiasis oral y esofágica viene de la guía de infecciones oportunistas en el VIH de 2024. En la persona con VIH, la candidiasis de las mucosas tiene además su ficha en el tema de VIH. La candidiasis neonatal, las dosis pediátricas y la candidiasis cutánea no se tratan aquí.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: p. 1 (cinco especies, más de 90%; las mucosas no son invasivas en sentido clásico) y p. 9 (no albicans, cerca de 50%).
export const definicionCite = [1];
export const bibliografia = [
  'Pappas PG, Kauffman CA, Andes DR, Clancy CJ, Marr KA, Ostrosky-Zeichner L, et al. Clinical Practice Guideline for the Management of Candidiasis: 2016 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2016;62(4):e1-50. doi:10.1093/cid/civ933',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Candidiasis (mucocutaneous). NIH, CDC, HIVMA/IDSA. Updated September 16, 2024. https://clinicalinfo.hiv.gov/'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en una candidiasis de las mucosas',
      tituloB: 'Lo que hace pensar en una candidiasis invasiva',
      compensada: 'Boca: placas blancas cremosas e indoloras en la mucosa yugal, el paladar, las encías, la orofaringe o la lengua, que suelen desprenderse al raspar; con menos frecuencia, placas rojas sin placa blanca, y queilitis angular. Esófago: ardor o dolor retroesternal con dolor al tragar, a veces sin síntomas y a veces sin muguet. Vagina: prurito, irritación, dolor, disuria externa y dispareunia, con edema y eritema vulvar, fisuras y flujo blanco, espeso y grumoso. Aparecen con VIH, diabetes, leucemia y otros cánceres, corticoides, radioterapia, antibióticos y prótesis dentales.',
      descompensada: 'No tiene signos propios. Fiebre sin otra causa en un paciente crítico con factores de riesgo (colonización, antibióticos de amplio espectro, cirugía abdominal reciente, pancreatitis necrotizante, diálisis, nutrición parenteral, corticoides, catéter venoso central). En una candidemia, hemocultivos que siguen positivos, fiebre que persiste pese al tratamiento, un soplo nuevo, insuficiencia cardiaca o embolias hacen pensar en endocarditis. Fiebre, molestia en el hipocondrio derecho y enzimas hepáticas altas al recuperar los neutrófilos tras tratar una leucemia hacen pensar en la candidiasis diseminada crónica.'
    },
    laboratorio: [
      { prueba: 'Hemocultivos', utilidad: 'Son la referencia, pero su sensibilidad en la candidiasis invasiva ronda 50%: pueden ser negativos en la candidemia muy baja o intermitente y en la infección profunda. Tardan una mediana de 2 a 3 días en crecer (de 1 a 7 o más). En la candidemia se repiten cada día o en días alternos hasta que se negativizan.' },
      { prueba: 'Sensibilidad a los antifúngicos', utilidad: 'A los azoles, en todo aislado de sangre o clínicamente relevante. A las equinocandinas, si hubo una equinocandina previa o si es C. glabrata o C. parapsilosis. La resistencia de C. glabrata a los azoles ha crecido tanto que no se puede confiar en ellos sin antibiograma.' },
      { prueba: 'β-D-glucano en suero', utilidad: 'Forma parte de la pared de Candida, Aspergillus, Pneumocystis y otros hongos: un positivo sugiere infección fúngica invasiva, no candidiasis en concreto. Sensibilidad de 75% a 80% y especificidad de 80%. Falsos positivos con bacteriemia, hemodiálisis, albúmina o inmunoglobulina, gasas quirúrgicas y mucositis. Su alto valor predictivo negativo puede ayudar a descartar la candidiasis en la UCI.' },
      { prueba: 'PCR de Candida en sangre', utilidad: 'Sensibilidad de 95% y especificidad de 92% en un metaanálisis, pero sin métodos estandarizados ni validación multicéntrica; su papel en las decisiones aún no está claro.' },
      { prueba: 'Cultivo de muestras abdominales', utilidad: 'Levadura en una muestra estéril (de quirófano o de un drenaje colocado hace menos de 24 horas) con clínica de infección indica candidiasis intraabdominal. Los hisopos de heridas superficiales y las muestras de drenajes de más de 24 horas no informan y no deben pedirse.' }
    ],
    no_invasivos: [
      { metodo: 'Fondo de ojo con pupila dilatada', interpretacion: 'En toda candidemia, de preferencia por un oftalmólogo: hasta 16% de los pacientes tiene afectación ocular, a veces una endoftalmitis que amenaza la visión.', cutoff: 'Primera semana; en el neutropénico, al recuperar los neutrófilos' },
      { metodo: 'Examen en fresco con solución salina y KOH al 10%, y pH vaginal', interpretacion: 'Confirma la candidiasis vulvovaginal antes de tratar: levaduras o hifas con pH normal. Si es negativo, cultivo vaginal.', cutoff: 'pH de 4,0 a 4,5' }
    ],
    imagen: [
      { modalidad: 'TC con contraste, resonancia o PET-TC', hallazgos: 'Diagnóstico y seguimiento de la candidiasis diseminada crónica (hepatoesplénica). La resonancia y la PET-TC son las más sensibles para el seguimiento, pero caras; la TC con contraste basta.' },
      { modalidad: 'Ecografía o TC de las vías urinarias', hallazgos: 'En la infección urinaria por Candida muestran alteraciones estructurales, hidronefrosis, abscesos, pielonefritis enfisematosa y bolas fúngicas.' },
      { modalidad: 'TC de tórax', hallazgos: 'En la rara neumonía por Candida, que sigue a la diseminación hematógena en el inmunodeprimido grave, suele mostrar múltiples nódulos pulmonares.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La guía separa la candidiasis de las mucosas (orofaríngea, esofágica y vulvovaginal), que no se considera invasiva en sentido clásico, de la candidiasis invasiva, que abarca tres entidades de tamaño parecido: candidemia sin candidiasis profunda, candidemia con candidiasis profunda y candidiasis profunda sin candidemia. En la candidemia, el tratamiento cambia según el paciente esté o no neutropénico. Y hay dos hallazgos que casi nunca piden antifúngico: Candida en las secreciones respiratorias y la candiduria sin síntomas.',
    escalas: [
      { nombre: 'Tratamiento de la candidemia (calculadora disponible)', componentes: 'Neutropenia; gravedad e inestabilidad; exposición reciente a azoles; riesgo de C. glabrata (edad avanzada, cáncer, diabetes); especie y sensibilidad; estabilidad clínica y hemocultivos de control; catéter venoso central; complicaciones metastásicas.', formula: 'Inicio: equinocandina (caspofungina 70 mg y luego 50 mg al día; micafungina 100 mg al día; anidulafungina 200 mg y luego 100 mg al día). Fluconazol 800 mg de carga y 400 mg al día si no está grave y es improbable un germen resistente. Paso a fluconazol a los 5 a 7 días si está estable, el aislado es sensible y los hemocultivos de control son negativos. Anfotericina B lipídica 3 a 5 mg/kg si se sospecha resistencia a azoles y a equinocandinas.', interpretacion: 'Sin complicaciones metastásicas, 2 semanas desde la negativización de los hemocultivos y la resolución de los síntomas. Además: retirar el catéter si es la fuente, hemocultivos cada 1 o 2 días y fondo de ojo.' },
      { nombre: 'Sospecha de candidiasis invasiva en la UCI (calculadora disponible)', componentes: 'Paciente crítico no neutropénico; factores de riesgo; otra causa de la fiebre; choque séptico; pruebas sin cultivo; exposición a azoles y colonización por especies resistentes; evolución a los 4 a 5 días.', formula: 'Considerar el antifúngico empírico con factores de riesgo y fiebre sin otra causa; empezarlo cuanto antes si hay choque séptico. De preferencia una equinocandina; fluconazol si no hubo azoles recientes ni colonización por especies resistentes.', interpretacion: 'Si mejora, 2 semanas, como en la candidemia. Si no responde a los 4 a 5 días y no aparece prueba de candidiasis, o una prueba sin cultivo de alto valor predictivo negativo sale negativa, considerar suspenderlo. La colonización sola no basta para empezar.' },
      { nombre: 'Candiduria: cuándo y cómo tratar (calculadora disponible)', componentes: 'Síntomas (ninguno, cistitis, pielonefritis, bola fúngica); neutropenia; manipulación urológica prevista; sonda, nefrostomía o stent; obstrucción; especie y sensibilidad a fluconazol.', formula: 'Sin síntomas: retirar la sonda y no tratar, salvo neutropenia (como una candidemia) o manipulación urológica (fluconazol 400 mg al día o anfotericina B desoxicolato 0,3 a 0,6 mg/kg al día, varios días antes y después). Cistitis: fluconazol 200 mg al día 2 semanas. Pielonefritis: fluconazol 200 a 400 mg al día 2 semanas.', interpretacion: 'C. glabrata resistente o C. krusei: anfotericina B desoxicolato, en algunos casos con flucitosina. La anfotericina lipídica, los otros azoles y las equinocandinas apenas llegan a la orina. La bola fúngica del adulto se extrae.' },
      { nombre: 'La especie orienta el antifúngico', componentes: 'Especie aislada, mientras llega el antibiograma.', formula: 'La sensibilidad suele poder predecirse por la especie, aunque un aislado concreto puede no seguir la regla.', interpretacion: 'C. ALBICANS: la resistencia es rara; sensible a fluconazol. C. GLABRATA: menos sensible a todos los azoles, sin punto de corte de sensibilidad a fluconazol y con resistencia creciente, también a las equinocandinas en una parte; antibiograma antes de pasar a un azol. C. PARAPSILOSIS: CIM de equinocandinas más altas, sin que el fluconazol haya demostrado ser mejor en clínica; muy ligada al catéter. C. TROPICALIS: peor pronóstico. C. KRUSEI: los azoles tienen menos actividad y no responde a fluconazol; el paso oral es el voriconazol y la flucitosina no la cubre. C. LUSITANIAE: con frecuencia resistente a la anfotericina B.' },
      { nombre: 'Candidiasis vulvovaginal: no complicada, complicada y recurrente', componentes: 'Gravedad, número de episodios al año, especie y huésped.', formula: 'No complicada (cerca de 90%): tópico o fluconazol 150 mg en dosis única. Complicada (cerca de 10%: grave o recurrente, especie no albicans o huésped anómalo): tópico 5 a 7 días o fluconazol 150 mg cada 72 horas, 3 dosis. Recurrente: 4 o más episodios sintomáticos en un año.', interpretacion: 'Recurrente: inducción de 10 a 14 días y luego fluconazol 150 mg semanal 6 meses, que controla los síntomas en más de 90%; al suspenderlo recae 40% a 50%. C. glabrata que no responde a azoles: ácido bórico vaginal 600 mg al día 14 días.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Candidemia en el paciente no neutropénico',
      color: '#8c3a34',
      definicion: 'Aislamiento de Candida en un hemocultivo. Es una de las formas de la candidiasis invasiva, que abarca la candidemia sin candidiasis profunda, la candidemia con candidiasis profunda y la candidiasis profunda sin candidemia. Más de 90% de la enfermedad invasiva la causan C. albicans, C. glabrata, C. tropicalis, C. parapsilosis y C. krusei.',
      epidemiologia: 'En los hospitales de Estados Unidos es la tercera o cuarta causa de bacteriemia asociada a la atención sanitaria. Las especies no albicans suman cerca de 50% de los aislados de la sangre. La mortalidad va de 10% a 47%, y la atribuible es probablemente de 10% a 20%. Al diagnóstico, al menos 70% de estos pacientes tiene un catéter venoso central.',
      factores_riesgo: [
        'Catéter venoso central',
        'Colonización por Candida',
        'Antibióticos de amplio espectro',
        'Cirugía mayor reciente, sobre todo abdominal',
        'Pancreatitis necrotizante',
        'Diálisis',
        'Nutrición parenteral',
        'Corticoides'
      ],
      criterios_dx: 'Hemocultivo positivo para Candida. Su sensibilidad en la candidiasis invasiva ronda 50% y tarda una mediana de 2 a 3 días, así que un hemocultivo negativo no descarta la infección profunda. Todo aislado de sangre lleva estudio de sensibilidad a los azoles.',
      laboratorio: 'Hemocultivos de control cada día o en días alternos hasta que se negativizan, para saber desde cuándo contar las 2 semanas (fuerte). Sensibilidad a azoles en todos los aislados, y a equinocandinas tras una equinocandina previa o con C. glabrata o C. parapsilosis (fuerte).',
      complementarios: 'Fondo de ojo con pupila dilatada, de preferencia por un oftalmólogo, en la primera semana desde el diagnóstico (fuerte): hasta 16% tiene afectación ocular.',
      tx_farmacologico: 'Inicio: equinocandina (fuerte, alta): caspofungina 70 mg de carga y 50 mg al día, micafungina 100 mg al día o anidulafungina 200 mg de carga y 100 mg al día. Alternativa en el paciente no grave con poca probabilidad de resistencia: fluconazol intravenoso u oral, 800 mg (12 mg/kg) de carga y 400 mg (6 mg/kg) al día (fuerte, alta). Paso a fluconazol, habitualmente a los 5 a 7 días, si está estable, el aislado es sensible y los hemocultivos de control son negativos. C. glabrata: paso a fluconazol 800 mg al día o voriconazol 200 a 300 mg cada 12 horas solo si el aislado es sensible. C. krusei: voriconazol como paso oral. Anfotericina B lipídica 3 a 5 mg/kg al día si hay intolerancia, falta de otros fármacos o resistencia, y de elección si se sospecha resistencia a azoles y a equinocandinas. Duración sin complicaciones metastásicas: 2 semanas desde la negativización de los hemocultivos y la resolución de los síntomas (fuerte, moderada).',
      tx_intervencionista: 'Retirar el catéter venoso central lo antes posible cuando se presume que es la fuente y puede retirarse con seguridad, decidiendo caso a caso (fuerte, moderada). En un análisis conjunto de 7 ensayos, retirarlo en algún momento del tratamiento se asoció a mayor supervivencia.',
      criterios_tips: 'El fluconazol de primera línea queda para el paciente hemodinámicamente estable, sin exposición previa a azoles y sin riesgo alto de C. glabrata (edad avanzada, cáncer, diabetes). Con C. parapsilosis la guía ya no prefiere el fluconazol: ningún estudio clínico mostró que fuera mejor que una equinocandina. En el embarazo, la anfotericina B es el tratamiento de elección de la candidiasis invasiva; se evitan fluconazol, itraconazol, posaconazol e isavuconazol, sobre todo en el primer trimestre, y el voriconazol y la flucitosina están contraindicados.',
      pronostico: 'El riesgo de muerte crece con la edad, el APACHE II alto, la especie, los inmunosupresores, la disfunción renal previa, mantener el catéter y el antifúngico elegido. Tratar tarde o sin controlar el foco eleva la mortalidad; en un análisis de casi 2000 pacientes, empezar con una equinocandina predijo la supervivencia, y C. tropicalis se asoció a peor resultado.',
      algoritmo: [
        'Equinocandina de inicio',
        'Retirar el catéter si es la fuente',
        'Hemocultivos cada 1 o 2 días y fondo de ojo',
        'Fluconazol a los 5 a 7 días si es sensible',
        '2 semanas desde el primer hemocultivo negativo'
      ]
    },
    {
      nombre: 'Candidemia en el paciente neutropénico',
      color: '#5a4a6b',
      definicion: 'Candidemia en un paciente con neutropenia, sobre todo tras la inducción de una hemopatía maligna. Se asocia a candidiasis diseminada aguda: un cuadro parecido a la sepsis, con fallo multiorgánico y muerte.',
      fisiopatologia: 'En el neutropénico la fuente suele ser el tubo digestivo y no el catéter, aunque en cada paciente es difícil separar una de otra. C. parapsilosis es la excepción: se asocia con mucha frecuencia al catéter.',
      tx_medico: 'Transfusiones de granulocitos movilizados con G-CSF en la candidemia persistente con una neutropenia que se prevé prolongada (débil).',
      tx_farmacologico: 'Inicio: equinocandina (fuerte, moderada), a las mismas dosis que en el no neutropénico. Anfotericina B lipídica 3 a 5 mg/kg al día: eficaz pero menos atractiva por su toxicidad. Fluconazol 800 mg de carga y 400 mg al día solo si no está grave y no recibió azoles (débil). Paso a fluconazol 400 mg al día durante la neutropenia persistente si está estable, el aislado es sensible y la sangre se negativizó (débil). Voriconazol si además se quiere cubrir mohos (débil). C. krusei: equinocandina, anfotericina B lipídica o voriconazol (fuerte). Duración mínima: 2 semanas desde la negativización, con la neutropenia y los síntomas resueltos; si la neutropenia se alarga, se mantiene hasta el injerto.',
      tx_intervencionista: 'Retirar el catéter se decide caso a caso, valorando si es factible y su riesgo (fuerte, baja): en 842 pacientes de dos ensayos, retirarlo no mostró un beneficio clínico claro.',
      complementarios: 'Fondo de ojo con pupila dilatada en la primera semana después de recuperar los neutrófilos: mientras dura la neutropenia, los hallazgos de la coroides y el vítreo son mínimos (fuerte).',
      pronostico: 'Peor con la neutropenia prolongada y con C. tropicalis. La recuperación de los neutrófilos durante el tratamiento es uno de los factores que más pesan en el resultado.',
      algoritmo: [
        'Equinocandina o anfotericina B lipídica',
        'Catéter: decidir caso a caso',
        'Fondo de ojo al recuperar los neutrófilos',
        '2 semanas con la neutropenia resuelta'
      ]
    },
    {
      nombre: 'Candidiasis diseminada crónica (hepatoesplénica)',
      color: '#8a6a2e',
      definicion: 'Síndrome poco frecuente que aparece casi solo en pacientes con hemopatías malignas que acaban de salir de la neutropenia. Puede seguir a una candidemia, sobre todo con mucositis digestiva sin profilaxis antifúngica, y algunos la consideran un síndrome de reconstitución inmune.',
      clinica: 'Al volver los neutrófilos: fiebre, molestia en el hipocondrio derecho, náuseas y elevación de las enzimas hepáticas, que persisten meses si no se trata.',
      laboratorio: 'La biopsia de las lesiones puede mostrar levaduras e hifas, pero a menudo no se ven y el cultivo no crece. C. albicans es la especie más frecuente.',
      imagen: 'TC con contraste, resonancia, PET-TC y a veces ecografía sirven para el diagnóstico y el seguimiento; la resonancia y la PET-TC son las más sensibles pero caras, y la TC con contraste basta para seguirla.',
      tx_farmacologico: 'Anfotericina B lipídica 3 a 5 mg/kg al día o una equinocandina durante varias semanas, y después fluconazol oral 400 mg al día si es improbable un aislado resistente (fuerte, baja). Se mantiene hasta que las lesiones se resuelven en la imagen, habitualmente meses: suspenderlo antes favorece la recaída. Con fiebre persistente y debilitante, AINE o corticoides durante 1 a 2 semanas (débil).',
      criterios_tips: 'Si hace falta quimioterapia o un trasplante de progenitores hematopoyéticos, no se retrasa por la candidiasis, y el antifúngico se mantiene durante todo el periodo de riesgo para evitar la recaída.',
      pronostico: 'Con la anfotericina B de las primeras series murió 74%; con los antifúngicos nuevos, 21%, muy ligado a la recaída de la leucemia.',
      algoritmo: [
        'Sospecharla al recuperar los neutrófilos',
        'TC, resonancia o PET-TC',
        'Anfotericina lipídica o equinocandina, luego fluconazol',
        'Hasta que se resuelvan las lesiones'
      ]
    },
    {
      nombre: 'Sospecha de candidiasis invasiva en la UCI',
      color: '#3d6470',
      definicion: 'Paciente crítico no neutropénico con factores de riesgo de candidiasis invasiva y fiebre sin otra causa, en el que se plantea un antifúngico empírico antes de tener cultivos.',
      epidemiologia: 'Entre la mitad y dos tercios de las candidemias ocurren en la UCI. La mortalidad atribuible en este medio es de 30% a 40%; con choque séptico por Candida sin control del foco ni antifúngico en las primeras 24 horas, se acerca a 100%. Empezar pronto el tratamiento adecuado se asoció a reducir la mortalidad hasta a la mitad.',
      factores_riesgo: [
        'Colonización por Candida',
        'Gravedad de la enfermedad',
        'Antibióticos de amplio espectro',
        'Cirugía mayor reciente, sobre todo abdominal',
        'Pancreatitis necrotizante',
        'Diálisis',
        'Nutrición parenteral',
        'Corticoides',
        'Catéter venoso central'
      ],
      criterios_dx: 'Considerar el antifúngico empírico en el crítico con factores de riesgo y fiebre sin otra causa conocida, según los factores de riesgo, las pruebas sin cultivo y los cultivos de sitios no estériles (fuerte, moderada). Empezarlo cuanto antes si además hay signos de choque séptico (fuerte, moderada). La colonización sola no basta para indicarlo.',
      laboratorio: 'β-D-glucano: más sensible que los índices de colonización, con bajo valor predictivo positivo y falsos positivos; su alto valor predictivo negativo puede servir para descartar. Hecho dos veces por semana en un ensayo de pacientes de alto riesgo, detectó 87% de las candidiasis probadas. La PCR en tiempo real tiene una sensibilidad parecida en la candidemia y puede ser más sensible en otras formas.',
      tx_farmacologico: 'De preferencia, una equinocandina (fuerte, moderada), sobre todo con inestabilidad hemodinámica, azoles previos o colonización por especies resistentes. Fluconazol 800 mg de carga y 400 mg al día si no hubo azoles recientes ni colonización por especies resistentes (fuerte, moderada). Anfotericina B lipídica si hay intolerancia a los demás. Si mejora, 2 semanas, como una candidemia (débil). Si no responde a los 4 a 5 días y no aparece prueba de candidiasis, o una prueba sin cultivo de alto valor predictivo negativo sale negativa, considerar suspenderlo (fuerte, baja).',
      criterios_tips: 'Profilaxis: en las UCI de adultos con más de 5% de candidiasis invasiva puede darse fluconazol 800 mg de carga y 400 mg al día al paciente de alto riesgo (débil, moderada), o una equinocandina (débil). Los baños diarios con clorhexidina reducen las bacteriemias, incluida la candidemia, y pueden considerarse (débil). Para evitar un caso hay que tratar a 9 pacientes de alto riesgo, pero a 188 de bajo riesgo.',
      algoritmo: [
        'Factores de riesgo y fiebre sin otra causa',
        'Choque séptico: empezar ya',
        'Equinocandina de preferencia',
        'Revisar a los 4 a 5 días'
      ]
    },
    {
      nombre: 'Candidiasis intraabdominal',
      color: '#7a4a35',
      definicion: 'Grupo de infecciones tras una cirugía abdominal o un evento intraabdominal: peritonitis, absceso e infección purulenta o necrótica en una perforación o una fuga anastomótica. Hasta 40% de las peritonitis secundarias o terciarias puede desarrollarla, con alta mortalidad.',
      epidemiologia: 'Suele ser polimicrobiana: hay levaduras en hasta 20% de los casos y en 40% tras una perforación gastroduodenal reciente. En la apendicitis perforada es una complicación rara.',
      factores_riesgo: [
        'Perforación gastroduodenal, sobre todo recurrente',
        'Fuga anastomótica',
        'Pancreatitis necrotizante aguda',
        'Cirugía abdominal reciente'
      ],
      criterios_dx: 'No tiene signos propios y los hemocultivos suelen ser negativos. Levadura en una muestra intraabdominal estéril (de quirófano o de un drenaje colocado hace menos de 24 horas) en un paciente con clínica de infección indica candidiasis intraabdominal. Los hisopos de heridas superficiales y las muestras de drenajes de más de 24 horas no informan y no deben hacerse.',
      laboratorio: 'β-D-glucano: en un estudio tuvo un valor predictivo positivo de 72% y negativo de 80% para separar la colonización de la infección, mejor que los índices de colonización. El papel de los marcadores y las escalas de riesgo en este escenario no está establecido.',
      tx_intervencionista: 'Control del foco con drenaje o desbridamiento adecuados (fuerte, moderada).',
      tx_farmacologico: 'Considerar el antifúngico empírico con clínica de infección intraabdominal y factores de riesgo importantes: cirugía abdominal reciente, fugas anastomóticas o pancreatitis necrotizante (fuerte, moderada). El fármaco es el mismo que en la candidemia o en el empírico de la UCI. La duración depende del control del foco y de la respuesta (fuerte, baja).',
      algoritmo: [
        'Riesgo: perforación, fuga o pancreatitis',
        'Muestra estéril, no hisopo',
        'Drenar o desbridar',
        'Antifúngico como en la candidemia'
      ]
    },
    {
      nombre: 'Endocarditis, dispositivos y tromboflebitis por Candida',
      color: '#8c3a34',
      definicion: 'Infección por Candida del endocardio, de un dispositivo cardiaco (marcapasos, desfibrilador o asistencia ventricular) o de una vena con un trombo infectado (tromboflebitis supurada). La incidencia de la endocarditis ha crecido con la de las infecciones por Candida.',
      factores_riesgo: [
        'Cirugía valvular previa, la causa más frecuente',
        'Drogas inyectadas',
        'Quimioterapia',
        'Catéter venoso central prolongado',
        'Endocarditis bacteriana previa'
      ],
      clinica: 'Parecida a la endocarditis bacteriana, salvo que las embolias grandes a vasos mayores son frecuentes. Los casos se reparten casi por igual entre C. albicans y las demás especies.',
      criterios_dx: 'Sospechar endocarditis cuando en una candidemia los hemocultivos siguen positivos, la fiebre persiste pese al tratamiento adecuado o aparecen un soplo nuevo, insuficiencia cardiaca o embolias.',
      tx_farmacologico: 'Válvula nativa: anfotericina B lipídica 3 a 5 mg/kg al día, con o sin flucitosina 25 mg/kg cada 6 horas, o una equinocandina a dosis alta: caspofungina 150 mg, micafungina 150 mg o anidulafungina 200 mg al día (fuerte, baja). Paso a fluconazol 400 a 800 mg al día si es sensible, está estable y la sangre se negativizó; voriconazol 200 a 300 mg cada 12 horas o posaconazol 300 mg al día si es sensible a ellos y no al fluconazol. Prótesis valvular: las mismas pautas, y supresión crónica con fluconazol para evitar la recaída. Dispositivo: la misma pauta, 4 semanas tras retirarlo si se limita al bolsillo y al menos 6 semanas tras retirar los cables si los afecta. Tromboflebitis: anfotericina B lipídica, fluconazol 400 a 800 mg o una equinocandina a dosis alta, al menos 2 semanas tras negativizar la candidemia.',
      tx_intervencionista: 'Recambio valvular, con tratamiento al menos 6 semanas tras la cirugía y más con abscesos perivalvulares (fuerte, baja); la reparación y la vegetectomía son alternativas. Marcapasos o desfibrilador: retirar todo el dispositivo (fuerte, moderada). Tromboflebitis: retirar el catéter y, si es posible, incisión y drenaje o resección de la vena (fuerte, baja).',
      criterios_tips: 'Si no se puede operar la válvula, supresión prolongada con fluconazol 400 a 800 mg al día si es sensible. Con una asistencia ventricular que no se puede retirar, supresión crónica con fluconazol mientras siga colocada. En la tromboflebitis, la resolución del trombo puede usarse para suspender el antifúngico si la clínica y los cultivos acompañan.',
      seguimiento_ambulatorio: 'La endocarditis por Candida tiende a recaer meses o años después: seguimiento durante varios años.',
      pronostico: 'El fluconazol solo se asocia a recaídas y mortalidad inaceptables; sirve como paso oral. El tratamiento óptimo es la cirugía más un ciclo largo de antifúngico.',
      algoritmo: [
        'Sospecharla con hemocultivos persistentes',
        'Anfotericina lipídica o equinocandina a dosis alta',
        'Recambio valvular o retirar el dispositivo',
        'Fluconazol de paso y supresión'
      ]
    },
    {
      nombre: 'Endoftalmitis por Candida',
      color: '#3f6b52',
      definicion: 'Infección del interior del ojo. La endógena, la más frecuente, llega por vía hematógena al segmento posterior y se presenta como coriorretinitis aislada o extendida al vítreo (vitritis); la exógena sigue a un traumatismo o una cirugía y afecta primero a la cámara anterior.',
      epidemiologia: 'Hasta 16% de los pacientes con candidemia tiene alguna afectación ocular. C. albicans es la especie más frecuente, pero la causan todas las que producen candidemia.',
      criterios_dx: 'Fondo de ojo con pupila dilatada en toda candidemia, de preferencia por un oftalmólogo, en la primera semana del tratamiento; en el neutropénico, al recuperar los neutrófilos (fuerte, baja). El oftalmólogo define la extensión: coriorretinitis con o sin afectación de la mácula y con o sin vitritis (fuerte, baja).',
      laboratorio: 'Con voriconazol, niveles valle en suero de rutina, buscando entre 2 y 5 µg/mL. Con flucitosina, niveles semanales por su toxicidad. Cuando no hay candidemia documentada, la vitrectomía da mejor muestra para cultivo que la punción con aguja.',
      tx_farmacologico: 'Coriorretinitis sin vitritis con aislado sensible: fluconazol 800 mg de carga y 400 a 800 mg al día, o voriconazol 400 mg intravenoso cada 12 horas 2 dosis y luego 300 mg cada 12 horas (fuerte, baja). Aislado resistente: anfotericina B liposomal 3 a 5 mg/kg al día, con o sin flucitosina 25 mg/kg cada 6 horas. Con afectación de la mácula o con vitritis, además, inyección intravítrea de anfotericina B desoxicolato 5 a 10 µg en 0,1 mL o de voriconazol 100 µg en 0,1 mL. Duración: al menos 4 a 6 semanas, según la resolución en exploraciones repetidas.',
      tx_intervencionista: 'Con vitritis, considerar la vitrectomía para reducir la carga de hongos y retirar abscesos a los que no llega el antifúngico sistémico (fuerte, baja); hecha pronto, reduce el desprendimiento de retina.',
      criterios_tips: 'Las equinocandinas penetran poco en todas las cámaras del ojo, y menos aún en el vítreo: habiendo otros fármacos que sí llegan, hay poca razón para usarlas en la endoftalmitis. El tratamiento y la cirugía se deciden entre el oftalmólogo y el infectólogo.',
      pronostico: 'La visión final depende de la pérdida visual al presentarse y de la afectación de la mácula. El desprendimiento de retina es una complicación tardía grave de la afectación del vítreo, y la vitrectomía temprana lo reduce.',
      algoritmo: [
        'Fondo de ojo en toda candidemia',
        'Fluconazol o voriconazol si es sensible',
        'Intravítreo si toca la mácula o el vítreo',
        'Al menos 4 a 6 semanas'
      ]
    },
    {
      nombre: 'Osteomielitis y artritis por Candida',
      color: '#6b5a2e',
      definicion: 'Infección del hueso o de la articulación por Candida, casi siempre por diseminación hematógena, aunque también por inoculación directa o por contigüidad.',
      clinica: 'Curso subagudo o crónico. Es frecuente que afecte a dos o más huesos, así que, hallado un foco, se buscan otros; en el adulto domina el esqueleto axial, sobre todo la columna.',
      criterios_dx: 'Ni la clínica ni la imagen son específicas de Candida. C. albicans sigue siendo la especie dominante, pero las especies no albicans son cada vez más frecuentes y no son raras las infecciones mixtas con bacterias, sobre todo S. aureus: hacen falta biopsia y cultivo.',
      laboratorio: 'Biopsia y cultivo del hueso o del líquido articular, para identificar la especie y descartar una infección mixta con S. aureus.',
      tx_farmacologico: 'Osteomielitis: fluconazol 400 mg al día 6 a 12 meses, o una equinocandina (caspofungina 50 a 70 mg, micafungina 100 mg o anidulafungina 100 mg al día) al menos 2 semanas y después fluconazol 400 mg al día 6 a 12 meses (fuerte, baja); la anfotericina B lipídica es una alternativa menos atractiva. Artritis: fluconazol 400 mg al día 6 semanas, o una equinocandina 2 semanas y después fluconazol al menos 4 semanas (fuerte, baja).',
      tx_intervencionista: 'Osteomielitis: desbridamiento en casos seleccionados, como déficit neurológico, inestabilidad de la columna, abscesos grandes o síntomas que persisten o empeoran. Artritis: drenaje quirúrgico en todos los casos (fuerte, moderada), abierto en la cadera. Prótesis infectada: retirarla (fuerte, moderada); si no se puede, supresión crónica con fluconazol 400 mg al día si es sensible.',
      criterios_tips: 'La anfotericina B y el fluconazol alcanzan buen nivel en el líquido sinovial, así que no hace falta inyectarlos en la articulación. En la osteomielitis, la curación parece ser bastante mayor con al menos 6 meses de antifúngico.',
      algoritmo: [
        'Biopsia y cultivo',
        'Fluconazol, o equinocandina y luego fluconazol',
        'Drenar toda artritis',
        'Osteomielitis: 6 a 12 meses'
      ]
    },
    {
      nombre: 'Candidiasis del sistema nervioso central',
      color: '#5a4a6b',
      definicion: 'Infección por Candida del sistema nervioso central: como parte de una candidiasis diseminada, tras una neurocirugía (sobre todo con un dispositivo intracraneal) o, rara vez, como infección crónica aislada. La forma más frecuente es la meningitis; también hay microabscesos múltiples, abscesos solitarios grandes y abscesos epidurales.',
      laboratorio: 'Con flucitosina, vigilar la médula ósea y el hígado, de preferencia con niveles: pico por debajo de 100 mg/L.',
      tx_farmacologico: 'Inicio: anfotericina B liposomal 5 mg/kg al día, con o sin flucitosina oral 25 mg/kg cada 6 horas (fuerte, baja). Tras responder, paso a fluconazol 400 a 800 mg al día (fuerte, baja). Se mantiene hasta que se resuelven los síntomas y las alteraciones del líquido cefalorraquídeo y de la imagen. Las equinocandinas no se recomiendan, y el posaconazol no llega al líquido cefalorraquídeo.',
      tx_intervencionista: 'Retirar los dispositivos infectados (drenajes ventriculares, derivaciones, estimuladores, implantes de quimioterapia) si es posible (fuerte, baja). Si una derivación no puede retirarse, puede darse anfotericina B desoxicolato por el dispositivo en el ventrículo, de 0,01 a 0,5 mg en 2 mL de suero glucosado al 5% (débil).',
      criterios_tips: 'El fluconazol alcanza muy buen nivel en el líquido cefalorraquídeo y el cerebro, pero como primera línea en solitario ha tenido éxitos y fracasos: se usa como paso. El voriconazol puede considerarse en el raro caso de C. glabrata sensible o de C. krusei, tras la anfotericina.',
      algoritmo: [
        'Anfotericina liposomal con o sin flucitosina',
        'Retirar el dispositivo',
        'Fluconazol como paso',
        'Hasta normalizar clínica, LCR e imagen'
      ]
    },
    {
      nombre: 'Candiduria e infección urinaria por Candida',
      color: '#3d6470',
      definicion: 'La candiduria es el hallazgo de Candida en la orina; sin síntomas, casi siempre es colonización. La infección sintomática suele ser ascendente, como la bacteriana (cistitis o pielonefritis); la hematógena, en una candidemia, no suele dar síntomas urinarios y se trata como la candidemia.',
      factores_riesgo: [
        'Edad avanzada',
        'Sexo femenino',
        'Diabetes',
        'Dispositivos urinarios permanentes',
        'Antibióticos',
        'Cirugía previa'
      ],
      criterios_dx: 'Las pruebas de orina a menudo no separan la colonización de la infección ni localizan el sitio: la piuria con una sonda vesical y el recuento de colonias, sobre todo con sonda, no definen infección. La forma hematógena se reconoce por la candidemia.',
      laboratorio: 'Especie y sensibilidad a fluconazol: C. albicans es fácil de tratar porque el fluconazol llega muy concentrado a la orina; C. glabrata resistente y C. krusei son muy difíciles.',
      imagen: 'Ecografía o TC: alteraciones estructurales, hidronefrosis, abscesos, pielonefritis enfisematosa y bolas fúngicas.',
      tx_medico: 'Retirar la sonda vesical y otros factores predisponentes siempre que se pueda (fuerte): a menudo basta para eliminar la candiduria.',
      tx_farmacologico: 'Asintomática: no se trata (fuerte, baja), salvo neutropenia (como una candidemia) o manipulación urológica prevista (fluconazol 400 mg al día o anfotericina B desoxicolato 0,3 a 0,6 mg/kg al día varios días antes y después). Cistitis por especie sensible: fluconazol 200 mg al día 2 semanas (fuerte, moderada). Pielonefritis por especie sensible: fluconazol 200 a 400 mg al día 2 semanas. C. glabrata resistente: en la cistitis, anfotericina B desoxicolato 0,3 a 0,6 mg/kg al día 1 a 7 días o flucitosina 25 mg/kg cada 6 horas 7 a 10 días; en la pielonefritis, anfotericina con o sin flucitosina, o flucitosina sola 2 semanas. C. krusei: anfotericina B desoxicolato 1 a 7 días. El lavado vesical con anfotericina B desoxicolato, 50 mg/L durante 5 días, puede servir en la cistitis por especies resistentes (débil).',
      tx_intervencionista: 'Eliminar la obstrucción urinaria (fuerte). Nefrostomía o stent: retirarlos o cambiarlos si es posible (débil). Bola fúngica en el adulto: extraerla con cirugía o endoscopia (fuerte), con antifúngico como en la cistitis o la pielonefritis e irrigación por la nefrostomía con anfotericina B desoxicolato 25 a 50 mg en 200 a 500 mL.',
      criterios_tips: 'La anfotericina B lipídica no alcanza concentraciones suficientes en la orina y no debe usarse; los otros azoles y las equinocandinas apenas se eliminan activos por la orina. La infección limitada al riñón por vía hematógena probablemente sí responde a una equinocandina, porque llega al tejido.',
      pronostico: 'La candiduria rara vez lleva a candidemia. Se asocia a mayor mortalidad, pero como marcador de la gravedad de base: tratarla no cambia la mortalidad.',
      algoritmo: [
        '¿Síntomas o riesgo alto?',
        'Sin síntomas: retirar la sonda, no tratar',
        'Sintomática: fluconazol 2 semanas',
        'Resistente: anfotericina desoxicolato'
      ]
    },
    {
      nombre: 'Candida en las secreciones respiratorias',
      color: '#4a5a6b',
      definicion: 'Aislamiento de Candida en el esputo, el aspirado traqueal o el lavado broncoalveolar, frecuente en el paciente de UCI intubado o con traqueostomía. Casi siempre es colonización de la vía aérea, no infección.',
      epidemiologia: 'La neumonía y el absceso por Candida son muy raros: casi siempre se limitan al inmunodeprimido grave con diseminación hematógena, y rara vez siguen a una aspiración. En un estudio prospectivo, ninguno de 77 pacientes fallecidos en la UCI con neumonía y Candida en el lavado o el esputo tenía neumonía por Candida en la autopsia.',
      criterios_dx: 'El aislamiento en el lavado broncoalveolar apoya, pero el diagnóstico firme de neumonía por Candida exige demostrar invasión en la histología. En el inmunodeprimido grave, Candida en muestras respiratorias obliga a buscar una candidiasis invasiva; la TC suele mostrar múltiples nódulos.',
      laboratorio: 'El valor predictivo positivo del β-D-glucano en el lavado broncoalveolar para la neumonía fúngica es pobre.',
      tx_farmacologico: 'Rara vez requiere antifúngico (fuerte, moderada): la decisión de tratar no se toma solo por el cultivo respiratorio.',
      pronostico: 'La colonización de la vía aérea por Candida se asocia a neumonía bacteriana y a más mortalidad, pero no está claro si es una causa o solo un marcador de gravedad.',
      algoritmo: [
        'Candida en el aspirado: colonización',
        'No tratar solo por el cultivo',
        'Inmunodeprimido grave: buscar candidiasis invasiva'
      ]
    },
    {
      nombre: 'Candidiasis orofaríngea',
      color: '#8a6a2e',
      definicion: 'Infección por Candida de la boca y la orofaringe, casi siempre por C. albicans, sola o mezclada con otras especies. Su aparición se reconoce como un indicador de disfunción inmune.',
      epidemiologia: 'Se asocia a VIH, diabetes, leucemia y otros cánceres, corticoides, radioterapia, antibióticos y prótesis dentales. En la persona con VIH aparece sobre todo con menos de 200 CD4/µL, y el tratamiento antirretroviral ha reducido mucho su frecuencia.',
      factores_riesgo: [
        'VIH con CD4 bajos',
        'Diabetes',
        'Leucemia y otros cánceres',
        'Corticoides',
        'Radioterapia',
        'Antibióticos',
        'Prótesis dental'
      ],
      clinica: 'Placas blancas cremosas e indoloras en la mucosa yugal, el paladar duro o blando, las encías, la orofaringe o la lengua, que suelen desprenderse al raspar. Con menos frecuencia, placas rojas sin placa blanca en el paladar o difusas en la lengua. También puede causar queilitis angular. Como una parte tiene además afectación esofágica, hay que preguntar por síntomas esofágicos.',
      criterios_dx: 'Clínico, por el aspecto de las lesiones: a diferencia de la leucoplasia vellosa oral, las placas se desprenden al raspar. Si hace falta confirmarlo, examen del raspado con KOH en busca de levaduras o hifas; el cultivo identifica la especie.',
      laboratorio: 'KOH del raspado y cultivo del exudado cuando haga falta confirmar o identificar la especie.',
      dx_diferencial: 'Leucoplasia vellosa oral, cuyas placas no se desprenden al raspar.',
      tx_medico: 'Con prótesis dental, desinfectarla además de dar el antifúngico (fuerte, moderada). En la persona con VIH, el tratamiento antirretroviral reduce las recurrencias (fuerte, alta).',
      tx_farmacologico: 'Leve: clotrimazol en trociscos de 10 mg 5 veces al día o una tableta mucoadhesiva de miconazol de 50 mg sobre la fosa canina 1 vez al día, 7 a 14 días (fuerte, alta); alternativa, nistatina en suspensión de 100 000 U/mL, 4 a 6 mL 4 veces al día, o en pastillas. Moderada o grave: fluconazol oral 100 a 200 mg al día 7 a 14 días (fuerte, alta). Refractaria a fluconazol: itraconazol en solución 200 mg al día o posaconazol en suspensión 400 mg cada 12 horas 3 días y luego 400 mg al día, hasta 28 días; alternativas, voriconazol 200 mg cada 12 horas, anfotericina B oral, o una equinocandina o anfotericina B desoxicolato intravenosas. En la persona con VIH, la guía de oportunistas prefiere el fluconazol (AI) y deja lo tópico como alternativa (BI).',
      criterios_tips: 'La supresión crónica casi nunca hace falta; si hay recurrencias, fluconazol 100 mg 3 veces por semana (fuerte, alta). La candidiasis mucocutánea crónica, rara, da onicomicosis y lesiones mucocutáneas persistentes, a veces con un timoma o una poliendocrinopatía autoinmune tipo 1: fluconazol de inicio, suele requerir supresión crónica y a menudo se vuelve refractaria a los azoles. En la persona con VIH, ver también la ficha de candidiasis mucocutánea del tema de VIH.',
      algoritmo: [
        'Diagnóstico clínico; preguntar por el esófago',
        'Leve: clotrimazol o miconazol',
        'Moderada o grave: fluconazol',
        'Refractaria: itraconazol o posaconazol'
      ]
    },
    {
      nombre: 'Candidiasis esofágica',
      color: '#5a4a6b',
      definicion: 'Infección por Candida del esófago, sobre todo en el inmunodeprimido; en la persona con VIH aparece con CD4 más bajos que la orofaríngea. La mayoría la causa C. albicans.',
      clinica: 'Dolor o ardor retroesternal con dolor al tragar; a veces no da síntomas. En la endoscopia, placas blanquecinas como las de la boca, que pueden progresar a úlceras superficiales. Puede existir sin muguet.',
      criterios_dx: 'El muguet con disfagia u odinofagia en un inmunodeprimido predice con frecuencia una candidiasis esofágica. Es apropiada una prueba terapéutica con antifúngico antes de la endoscopia (fuerte, alta), y la mayoría mejora en 7 días. El diagnóstico definitivo exige endoscopia con levaduras en la histología y cultivo con identificación de la especie.',
      tx_farmacologico: 'Siempre sistémico (fuerte, alta). Fluconazol oral 200 a 400 mg al día 14 a 21 días (fuerte, alta). Si no tolera la vía oral: fluconazol intravenoso 400 mg al día o una equinocandina (micafungina 150 mg al día, caspofungina 70 mg y luego 50 mg al día, o anidulafungina 200 mg al día); la anfotericina B desoxicolato 0,3 a 0,7 mg/kg al día es una alternativa menos preferida; pasar a fluconazol oral cuando lo tolere. Refractaria a fluconazol: itraconazol en solución 200 mg al día o voriconazol 200 mg cada 12 horas, 14 a 21 días; alternativas, una equinocandina 14 a 21 días o anfotericina B desoxicolato 21 días, y puede considerarse el posaconazol. Recurrente: supresión con fluconazol 100 a 200 mg 3 veces por semana.',
      criterios_tips: 'Las equinocandinas son tan eficaces como el fluconazol pero con más recaídas, por eso en el esófago se usan a dosis más altas que en la candidemia. En la persona con VIH, el tratamiento antirretroviral reduce las recurrencias (fuerte, alta).',
      seguimiento_ambulatorio: 'Si no responde en 7 días, endoscopia para buscar otras causas de esofagitis o una Candida resistente, con cultivo y antibiograma (AII en la guía de oportunistas).',
      algoritmo: [
        'Muguet con odinofagia: fluconazol de prueba',
        'Siempre sistémico, 14 a 21 días',
        'Sin mejoría en 7 días: endoscopia',
        'Refractaria: itraconazol o voriconazol'
      ]
    },
    {
      nombre: 'Candidiasis vulvovaginal',
      color: '#6d4a7a',
      definicion: 'Infección de la vulva y la vagina por Candida, casi siempre C. albicans. Es no complicada en cerca de 90% de los casos y complicada en cerca de 10%: grave o recurrente, por especies no albicans o en un huésped anómalo.',
      clinica: 'Prurito, irritación, dolor vaginal, disuria externa y dispareunia, a menudo con cambio del flujo. Signos: edema y eritema vulvar, excoriaciones, fisuras y flujo blanco, espeso y grumoso. Son inespecíficos: los dan otras causas infecciosas y no infecciosas.',
      criterios_dx: 'Antes de tratar, confirmar con un examen en fresco con solución salina y KOH al 10%, que muestra levaduras o hifas, con pH vaginal normal, de 4,0 a 4,5; si es negativo, cultivo vaginal. El autodiagnóstico no es fiable.',
      laboratorio: 'Examen en fresco con salino y KOH al 10%, pH vaginal y cultivo si el examen es negativo. Si el cultivo da C. glabrata, hay que decidir si es colonización en una paciente con otra enfermedad o una infección verdadera.',
      dx_diferencial: 'Las infecciones de transmisión sexual y otras causas de vaginitis, que la confirmación microscópica ayuda a buscar.',
      tx_farmacologico: 'No complicada: un antifúngico tópico, sin que ninguno sea superior (fuerte, alta), o fluconazol oral 150 mg en dosis única (fuerte, alta). Grave aguda: fluconazol 150 mg cada 72 horas, 2 o 3 dosis (fuerte, alta). Complicada: tópico 5 a 7 días o fluconazol 150 mg cada 72 horas, 3 dosis. C. glabrata que no responde a azoles: ácido bórico vaginal en cápsula de gelatina, 600 mg al día 14 días (fuerte, baja), nistatina en óvulos de 100 000 U al día 14 días, o crema de flucitosina al 17% con o sin anfotericina B al 3% 14 días (débil). Recurrente: inducción de 10 a 14 días con un tópico o fluconazol y luego fluconazol 150 mg semanal 6 meses (fuerte, alta).',
      criterios_tips: 'El tratamiento no cambia por tener o no VIH. C. krusei responde a todos los tópicos. La resistencia de C. albicans a los azoles es muy rara, aunque se ha documentado tras exposiciones prolongadas. En el embarazo es preferible el tratamiento tópico y se evita el fluconazol oral en el primer trimestre (AIII en la guía de oportunistas).',
      pronostico: 'La pauta semanal de fluconazol controla los síntomas de la recurrente en más de 90%; al suspenderla recae 40% a 50%. En la recurrente rara vez se encuentran la diabetes u otros factores que la favorezcan.',
      algoritmo: [
        'Confirmar con KOH y pH',
        'No complicada: tópico o fluconazol 150 mg',
        'Complicada: fluconazol cada 72 horas, 3 dosis',
        'Recurrente: fluconazol semanal 6 meses'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En la candidemia, los hemocultivos se repiten cada día o en días alternos hasta que se negativizan, porque desde esa fecha se cuentan las 2 semanas de tratamiento, y el fondo de ojo se hace en la primera semana. El paso a fluconazol se decide a los 5 a 7 días, con el antibiograma. La candidiasis hepatoesplénica se sigue con imagen y la endoftalmitis con exploraciones oftalmológicas, hasta que se resuelven.',
    parametros: [
      'Hemocultivos cada 24 a 48 horas hasta negativizar',
      'Fondo de ojo en la primera semana',
      'Estabilidad clínica y antibiograma para el paso a oral',
      'Catéter venoso central: retirarlo si es la fuente',
      'Recuento de neutrófilos en el neutropénico',
      'Niveles de voriconazol y de flucitosina',
      'Función renal con fluconazol y anfotericina B'
    ],
    criterios_uci_general: 'Candidemia en el paciente crítico o con choque: equinocandina de inicio y control del foco sin demora, porque con choque séptico por Candida sin control del foco ni antifúngico en 24 horas la mortalidad se acerca a 100%. Endocarditis: valorar el recambio valvular.',
    criterios_tips_general: 'Candida en el esputo o en la orina sin síntomas casi siempre es colonización. Las equinocandinas llegan mal al ojo, al sistema nervioso central y a la orina. La anfotericina B lipídica no sirve en la infección urinaria. El fluconazol necesita reducir la dosis con un aclaramiento de creatinina menor de 50 mL/min. En el embarazo, la anfotericina B es de elección en la candidiasis invasiva.',
    criterios_trasplante_general: 'Hemocultivos persistentes o fiebre que no cede: buscar endocarditis, tromboflebitis u otro foco profundo. Sin respuesta al empírico en la UCI a los 4 a 5 días y sin prueba de candidiasis: considerar suspenderlo. Candidiasis esofágica que no mejora en 7 días: endoscopia, cultivo y antibiograma.',
    prevencion: 'En las UCI con más de 5% de candidiasis invasiva, profilaxis con fluconazol en el paciente de alto riesgo, y baños diarios con clorhexidina; retirar sondas y catéteres que no hagan falta; tratamiento antirretroviral en la persona con VIH para reducir las recurrencias de la candidiasis mucosa; desinfectar las prótesis dentales; fluconazol semanal en la vulvovaginal recurrente.'
  }
};

export const compCites = {
  'Candidemia en el paciente no neutropénico': {
    definicion: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], complementarios: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Candidemia en el paciente neutropénico': {
    definicion: [1], fisiopatologia: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], complementarios: [1], pronostico: [1]
  },
  'Candidiasis diseminada crónica (hepatoesplénica)': {
    definicion: [1], clinica: [1], laboratorio: [1], imagen: [1], tx_farmacologico: [1], criterios_tips: [1], pronostico: [1]
  },
  'Sospecha de candidiasis invasiva en la UCI': {
    definicion: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], criterios_tips: [1]
  },
  'Candidiasis intraabdominal': {
    definicion: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_intervencionista: [1], tx_farmacologico: [1]
  },
  'Endocarditis, dispositivos y tromboflebitis por Candida': {
    definicion: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Endoftalmitis por Candida': {
    definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Osteomielitis y artritis por Candida': {
    definicion: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1]
  },
  'Candidiasis del sistema nervioso central': {
    definicion: [1], laboratorio: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1]
  },
  'Candiduria e infección urinaria por Candida': {
    definicion: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Candida en las secreciones respiratorias': {
    definicion: [1], epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Candidiasis orofaríngea': {
    definicion: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [2], tx_medico: [1], tx_farmacologico: [1, 2], criterios_tips: [1]
  },
  'Candidiasis esofágica': {
    definicion: [1, 2], clinica: [2], criterios_dx: [1, 2], tx_farmacologico: [1], criterios_tips: [1], seguimiento_ambulatorio: [2]
  },
  'Candidiasis vulvovaginal': {
    definicion: [1], clinica: [1], criterios_dx: [1, 2], laboratorio: [1], dx_diferencial: [2], tx_farmacologico: [1], criterios_tips: [1, 2], pronostico: [1]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Placas blancas en la boca que se desprenden al raspar', p: 'Candidiasis orofaríngea', desc: 'Tópico si es leve; fluconazol si es moderada o grave.' },
  { s: 'Dolor al tragar con muguet en un inmunodeprimido', p: 'Candidiasis esofágica', desc: 'Fluconazol de prueba antes de la endoscopia.' },
  { s: 'Flujo blanco grumoso con prurito y pH vaginal normal', p: 'Candidiasis vulvovaginal', desc: 'Confirmar con KOH; tópico o fluconazol 150 mg.' },
  { s: 'Levaduras en el hemocultivo de un paciente con catéter', p: 'Candidemia', desc: 'Equinocandina, retirar el catéter y fondo de ojo.' },
  { s: 'Candidemia con hemocultivos persistentes y un soplo nuevo', p: 'Endocarditis por Candida', desc: 'Recambio valvular y antifúngico al menos 6 semanas.' },
  { s: 'Fiebre y enzimas hepáticas altas al recuperar los neutrófilos', p: 'Candidiasis hepatoesplénica', desc: 'TC, resonancia o PET-TC; tratar hasta que se resuelva.' },
  { s: 'Coriorretinitis en el fondo de ojo de una candidemia', p: 'Endoftalmitis por Candida', desc: 'Fluconazol o voriconazol; intravítreo si toca la mácula.' },
  { s: 'Candida en el aspirado traqueal de un paciente intubado', p: 'Colonización respiratoria', desc: 'No se trata solo por el cultivo.' },
  { s: 'Candiduria sin síntomas en un paciente sondado', p: 'Colonización urinaria', desc: 'Retirar la sonda; no se trata.' }
];

export const escalaRefs = {
  'Tratamiento de la candidemia (calculadora disponible)': [1],
  'Sospecha de candidiasis invasiva en la UCI (calculadora disponible)': [1],
  'Candiduria: cuándo y cómo tratar (calculadora disponible)': [1],
  'La especie orienta el antifúngico': [1],
  'Candidiasis vulvovaginal: no complicada, complicada y recurrente': [1]
};

export const escalaCalc = {
  'Tratamiento de la candidemia (calculadora disponible)': 'candidemia',
  'Sospecha de candidiasis invasiva en la UCI (calculadora disponible)': 'empiricoUci',
  'Candiduria: cuándo y cómo tratar (calculadora disponible)': 'candiduria'
};

export const compGroups = [
  { title: 'Candidemia y candidiasis invasiva', items: ['Candidemia en el paciente no neutropénico', 'Candidemia en el paciente neutropénico', 'Candidiasis diseminada crónica (hepatoesplénica)', 'Sospecha de candidiasis invasiva en la UCI', 'Candidiasis intraabdominal'] },
  { title: 'Focos profundos', items: ['Endocarditis, dispositivos y tromboflebitis por Candida', 'Endoftalmitis por Candida', 'Osteomielitis y artritis por Candida', 'Candidiasis del sistema nervioso central'] },
  { title: 'Candida que casi nunca se trata', items: ['Candiduria e infección urinaria por Candida', 'Candida en las secreciones respiratorias'] },
  { title: 'Candidiasis de las mucosas', items: ['Candidiasis orofaríngea', 'Candidiasis esofágica', 'Candidiasis vulvovaginal'] }
];

export const complicacionesIntro = 'Las cinco primeras fichas son la candidiasis invasiva: la candidemia con y sin neutropenia, la forma hepatoesplénica, la sospecha en la UCI y la intraabdominal. Las cuatro siguientes, los focos profundos que obligan a alargar el tratamiento o a operar: corazón y dispositivos, ojo, hueso y articulación, y sistema nervioso central. Las dos siguientes son hallazgos que casi nunca se tratan: Candida en la orina y en las secreciones respiratorias. Las tres últimas, la candidiasis de las mucosas: boca, esófago y vagina.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La candidiasis de las mucosas se diagnostica casi siempre por la clínica, con KOH y cultivo cuando hace falta confirmarla. La invasiva no tiene signos propios y sus pruebas son imperfectas: los hemocultivos detectan cerca de la mitad de los casos y tardan días, y las pruebas sin cultivo ayudan sobre todo a descartar. Por eso, en el paciente de riesgo, la decisión de tratar se apoya en los factores de riesgo, la gravedad y los cultivos de sitios estériles.';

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
  root: { title: 'CANDIDOSIS', color: '#5e6b2e', target: 'definicion' },
  branches: [
    { title: 'Mucosas', sub: 'Boca, esófago y vagina', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Boca y esófago', sub: 'Tópico o fluconazol; el esófago, siempre sistémico', color: '#5a4a6b', target: 'complicaciones' },
      { title: 'Vagina', sub: 'Tópico o fluconazol 150 mg', color: '#6d4a7a', target: 'complicaciones' }
    ] },
    { title: 'Invasiva', sub: 'Candidemia y focos profundos', color: '#8c3a34', target: 'clasificacion', leaves: [
      { title: 'Candidemia', sub: 'Equinocandina, catéter, fondo de ojo', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Focos profundos', sub: 'Corazón, ojo, hueso, SNC', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Casi nunca se trata', sub: 'Colonización', color: '#3d6470', target: 'complicaciones', leaves: [
      { title: 'Orina sin síntomas', sub: 'Retirar la sonda', color: '#3d6470', target: 'complicaciones' },
      { title: 'Secreciones respiratorias', sub: 'No tratar solo por el cultivo', color: '#4a5a6b', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1], no_invasivos: [1], imagen: [1] };
export const clasificacionCite = [1];
export const seguimientoCite = [1];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
