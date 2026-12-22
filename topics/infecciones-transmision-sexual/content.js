// topics/infecciones-transmision-sexual/content.js - Infecciones de transmisión sexual (módulo 123, Infectología,
// "Infecciones frecuentes por sistema"); cubre el ítem del temario "Infecciones de transmisión sexual (sífilis,
// uretritis)". El VIH vive en `vih-oportunistas`, la vacuna del VPH y de la hepatitis B en `vacunacion-adulto`.
//
// Fuentes, leídas antes de escribir:
//   [1] Workowski 2021, guía de los CDC de tratamiento de las infecciones de transmisión sexual (MMWR Recomm Rep
//       2021;70(4)), en el repo, texto extraído entero. Capítulos leídos: prevención clínica (págs. 2 a 11), MSM
//       (16 a 18), úlceras genitales, chancroide, herpes y linfogranuloma (27 a 39), sífilis entera (39 a 56),
//       alergia a la penicilina (56 a 60), uretritis y cervicitis (60 a 65), clamidia (65 a 71), gonorrea (71 a 80),
//       Mycoplasma genitalium (80 a 82), enfermedad pélvica inflamatoria (94 a 98) y epididimitis (98 a 100).
//       Pasajes literales que sostienen lo que más pesa:
//         - "Benzathine penicillin G 2.4 million units IM in a single dose" (primaria, secundaria y latente
//           precoz); "7.2 million units total, administered as 3 doses of 2.4 million units IM each at 1-week
//           intervals" (latente tardía, de duración desconocida y terciaria con LCR normal).
//         - "Ceftriaxone 500 mg IM in a single dose for persons weighing <150 kg"; "If chlamydial infection has
//           not been excluded, treat for chlamydia with doxycycline 100 mg orally 2 times/day for 7 days."
//         - "Any person with pharyngeal gonorrhea should return 7-14 days after initial treatment for a test of
//           cure".
//         - "azithromycin should not be used as treatment for syphilis".
//         - Neurosífilis: "Aqueous crystalline penicillin G 18-24 million units per day ... for 10-14 days".
//   [2] Bachmann 2024, guía de los CDC de doxiciclina como profilaxis posexposición (MMWR Recomm Rep 2024;73(2)),
//       leída entera en PubMed Central (PMC11166373): 200 mg dentro de las 72 horas, no más de 200 mg cada 24
//       horas, para hombres que tienen sexo con hombres y mujeres trans con una ITS bacteriana en los últimos
//       12 meses; sin recomendación para el resto.
//
// Límite que se declara: [1] es de 2021 y sigue siendo la guía de tratamiento vigente de los CDC; la profilaxis
// con doxiciclina es posterior y por eso viene de [2]. No se escribe: sífilis congénita y del recién nacido,
// vaginitis (vaginosis, tricomoniasis de la mujer, candidiasis), VPH, hepatitis, proctitis ni violencia sexual,
// que la guía trata en capítulos propios y que no son el ítem (sífilis y uretritis). Tampoco la desensibilización
// paso a paso, que la guía remite a protocolos de alergología.

export const meta = {
  id: 'infecciones-transmision-sexual',
  titulo: 'Infecciones de transmisión sexual',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#6d4a7a'
};

export const definicionText = `<p style="margin:0 0 14px;">Las <strong>infecciones de transmisión sexual</strong> (ITS) son las que se adquieren por contacto sexual. Este tema se centra en las dos que nombra el temario: la <strong>sífilis</strong>, una enfermedad sistémica por <em>Treponema pallidum</em> que se trata según su etapa, y la <strong>uretritis</strong>, con sus causas principales (<em>Neisseria gonorrhoeae</em>, <em>Chlamydia trachomatis</em> y <em>Mycoplasma genitalium</em>) y su equivalente en la mujer, la cervicitis.</p>
<p style="margin:0 0 14px;">Muchas ITS no dan síntomas, así que el <strong>cribado</strong> encuentra la mayoría. Cada diagnóstico obliga a buscar las demás (VIH, sífilis, clamidia y gonorrea), a tratar a las <strong>parejas</strong> de los últimos meses y a volver a analizar a los 3 meses, porque la reinfección es frecuente. La penicilina sigue siendo el tratamiento de la sífilis en todas sus etapas, y la ceftriaxona el de la gonorrea.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: p. 41 y 62 (sífilis por etapas; uretritis y sus causas).
export const definicionCite = [1];
export const bibliografia = [
  'Workowski KA, Bachmann LH, Chan PA, Johnston CM, Muzny CA, Park I, et al. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. doi:10.15585/mmwr.rr7004a1',
  'Bachmann LH, Barbee LA, Chan P, Reno H, Workowski KA, Hoover K, et al. CDC Clinical Guidelines on the Use of Doxycycline Postexposure Prophylaxis for Bacterial Sexually Transmitted Infection Prevention, United States, 2024. MMWR Recomm Rep. 2024;73(2):1-8. doi:10.15585/mmwr.rr7302a1'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en sífilis',
      tituloB: 'Lo que hace pensar en uretritis o cervicitis',
      compensada: 'Úlcera genital única e indolora (chancro), aunque puede ser múltiple, atípica o dolorosa. Exantema, lesiones mucocutáneas y adenopatías (secundaria). Uveítis, pérdida de audición o acúfenos, parálisis de pares craneales, meningitis o ictus en una persona con serología reactiva. Gomas, aortitis, tabes dorsal o parálisis general (terciaria).',
      descompensada: 'Disuria, prurito uretral y secreción mucoide o purulenta en el hombre. Exudado endocervical purulento o sangrado fácil al pasar un hisopo en la mujer, que a menudo no tiene síntomas o refiere flujo y sangrado tras el coito. Dolor pélvico con dolor a la movilización cervical, uterino o anexial (enfermedad pélvica inflamatoria); dolor e inflamación escrotal (epididimitis).'
    },
    laboratorio: [
      { prueba: 'Serología de sífilis: no treponémica y treponémica', utilidad: 'El diagnóstico presuntivo exige las dos. La no treponémica (VDRL o RPR) se informa con título y sirve para seguir la respuesta; la treponémica confirma y queda positiva casi siempre de por vida.' },
      { prueba: 'Amplificación de ácidos nucleicos de gonococo y clamidia', utilidad: 'Es la prueba preferida. Orina de primera micción en el hombre, hisopado vaginal en la mujer; recto y faringe según las prácticas. Las muestras tomadas por el propio paciente son una alternativa razonable.' },
      { prueba: 'Tinción de Gram, azul de metileno o violeta de genciana de la secreción uretral', utilidad: 'Prueba en el punto de atención: 2 leucocitos o más por campo de inmersión documentan uretritis, y los diplococos intracelulares, gonorrea presunta.' },
      { prueba: 'VIH, y hepatitis C al menos una vez', utilidad: 'Toda persona con una ITS se hace la prueba de VIH; si es negativa, se le ofrece profilaxis preexposición.' }
    ],
    no_invasivos: [
      { metodo: 'Estearasa leucocitaria en orina de primera micción', interpretacion: 'Positiva, o 10 leucocitos o más por campo en el sedimento, documenta uretritis cuando no hay tinción disponible.', cutoff: 'Cualquiera de los dos criterios' },
      { metodo: 'Amplificación de ácidos nucleicos de virus del herpes simple en la úlcera', interpretacion: 'Es la prueba más sensible para el herpes genital. Un resultado negativo no lo descarta, porque la excreción viral es intermitente.', cutoff: 'Tipificar VHS-1 o VHS-2' }
    ],
    imagen: [
      { modalidad: 'Punción lumbar', hallazgos: 'Indicada con signos neurológicos, en la sífilis terciaria y en algunos fracasos del tratamiento. Un VDRL en LCR reactivo, sin contaminación con sangre, es diagnóstico de neurosífilis en quien tiene clínica neurológica.' },
      { modalidad: 'Exploración ocular con lámpara de hendidura y otológica', hallazgos: 'Se hace a toda persona con serología reactiva y síntomas oculares o auditivos, y a toda persona con VIH y sífilis. La sífilis ocular aislada y confirmada no necesita punción lumbar antes de tratar.' },
      { modalidad: 'Ecografía transvaginal o resonancia', hallazgos: 'Trompas engrosadas con líquido o complejo tuboovárico: criterio más específico de enfermedad pélvica inflamatoria.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La sífilis se divide en etapas por la clínica, y la etapa decide la penicilina, la dosis, la duración y el seguimiento: primaria, secundaria y latente precoz (adquirida en el último año) se tratan con una dosis; latente tardía o de duración desconocida y terciaria, con tres. La afectación del sistema nervioso, del ojo o del oído puede darse en cualquier etapa y se trata como neurosífilis. La uretritis se clasifica en gonocócica y no gonocócica por la tinción y la amplificación de ácidos nucleicos.',
    escalas: [
      { nombre: 'Etapas de la sífilis y su tratamiento (calculadora disponible)', componentes: 'Chancro (primaria); exantema, lesiones mucosas o adenopatías (secundaria); solo serología, con adquisición documentada en el último año (latente precoz) o sin ella (latente tardía o de duración desconocida); gomas o afectación cardiovascular (terciaria); clínica neurológica, ocular u ótica en cualquier etapa.', formula: 'Una dosis de penicilina G benzatínica 2,4 millones de unidades intramuscular en primaria, secundaria y latente precoz. Tres dosis semanales (7,2 millones en total) en latente tardía, de duración desconocida y terciaria con LCR normal. Penicilina G cristalina intravenosa en neurosífilis, sífilis ocular y otosífilis.', interpretacion: 'La latente sin datos de adquisición reciente se trata como de duración desconocida. Antes de llamar latente a una sífilis se exploran todas las mucosas.' },
      { nombre: 'Respuesta serológica tras tratar la sífilis (calculadora disponible)', componentes: 'Título no treponémico al tratar y título actual, con la misma prueba y, mejor, el mismo laboratorio; etapa tratada; meses desde el tratamiento; VIH.', formula: 'Un cambio de cuatro veces (dos diluciones, por ejemplo de 1:16 a 1:4) es el mínimo clínicamente significativo. Respuesta inadecuada: no bajar cuatro veces a los 12 meses (primaria y secundaria) o a los 24 meses (latente).', interpretacion: 'Una subida de cuatro veces mantenida más de 2 semanas es reinfección o fracaso. De 10% a 20% de las primarias y secundarias bien tratadas no bajan cuatro veces en 12 meses.' },
      { nombre: 'Diagnóstico objetivo de uretritis', componentes: 'Secreción mucoide, mucopurulenta o purulenta; tinción con 2 leucocitos o más por campo de inmersión; estearasa leucocitaria positiva en orina de primera micción; 10 leucocitos o más por campo en el sedimento.', formula: 'Basta un criterio. Diplococos intracelulares en la tinción: gonorrea presunta. Inflamación sin diplococos: uretritis no gonocócica.', interpretacion: 'Los síntomas sin signos ni datos de laboratorio de inflamación no bastan para tratar de nuevo una uretritis persistente.' },
      { nombre: 'Criterios mínimos de enfermedad pélvica inflamatoria', componentes: 'Dolor a la movilización cervical, dolor uterino o dolor anexial en una mujer joven sexualmente activa o con riesgo de ITS, con dolor pélvico o abdominal bajo y sin otra causa.', formula: 'Uno o más de los tres criterios basta para empezar el tratamiento empírico. Exigir los tres pierde sensibilidad.', interpretacion: 'Aumentan la especificidad la fiebre de más de 38,3 °C, el exudado cervical, los leucocitos en el flujo, la VSG o la PCR elevadas y la gonorrea o clamidia documentadas.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'ITS: enfoque del paciente',
      color: '#6d4a7a',
      definicion: 'Una infección de transmisión sexual es el patógeno que se adquiere por contacto sexual; la enfermedad de transmisión sexual es el estado clínico que produce. La prevención descansa en cinco pilares: evaluar el riesgo y aconsejar, vacunar antes de la exposición, encontrar a los infectados sin síntomas, diagnosticar y tratar bien, y evaluar y tratar a las parejas.',
      epidemiologia: 'La clamidia es la infección bacteriana más notificada en Estados Unidos, con la mayor prevalencia hasta los 24 años; la gonorrea es la segunda, con cerca de 1,6 millones de casos nuevos al año. El herpes y la sífilis causan la mayoría de las úlceras genitales en la persona joven sexualmente activa. Las ITS aumentan el riesgo de adquirir y transmitir el VIH.',
      clinica: 'La historia sexual se ordena con las cinco P: parejas, prácticas (vaginal, anal, oral), protección frente a las ITS, antecedentes de ITS y deseo de embarazo. Muchas infecciones rectales y faríngeas no dan síntomas.',
      laboratorio: 'Toda persona con una ITS se estudia para las demás: VIH, sífilis, clamidia y gonorrea en los sitios de exposición, y hepatitis C al menos una vez en la vida adulta. A quien sale negativo para el VIH se le ofrece profilaxis preexposición.',
      algoritmo: [
        'Historia sexual con las cinco P',
        'Pruebas en los sitios de exposición',
        'Tratar y estudiar las demás ITS',
        'Parejas y nueva prueba a los 3 meses'
      ]
    },
    {
      nombre: 'Cribado, parejas y terapia acelerada',
      color: '#3d6470',
      definicion: 'El cribado busca las infecciones sin síntomas, y el manejo de las parejas evita la reinfección y corta la transmisión. La terapia acelerada de la pareja consiste en dar al paciente el tratamiento para su pareja sin que el médico la haya visto.',
      criterios_dx: 'Clamidia y gonorrea: cada año en toda mujer sexualmente activa menor de 25 años y en las mayores con riesgo (pareja nueva, más de una pareja, pareja con otras parejas o con una ITS). Hombres que tienen sexo con hombres: al menos una vez al año sífilis, y clamidia y gonorrea en cada sitio de exposición; cada 3 a 6 meses si el riesgo persiste, también con profilaxis preexposición o con VIH.',
      laboratorio: 'Amplificación de ácidos nucleicos: orina de primera micción en el hombre, hisopado vaginal en la mujer, y recto y faringe según las prácticas. Las muestras tomadas por el propio paciente son una alternativa razonable a las del clínico. Tras tratar clamidia o gonorrea, nueva prueba a los 3 meses aunque la pareja se haya tratado, porque la mayoría de las infecciones posteriores son reinfecciones.',
      tx_farmacologico: 'Se evalúa, analiza y trata de forma presuntiva a las parejas de los 60 días previos (o la última, si no hubo sexo en ese tiempo). Terapia acelerada: en clamidia, el mismo tratamiento oral; en gonorrea, cefixima 800 mg en dosis única si se descartó clamidia, o con doxiciclina 100 mg cada 12 horas durante 7 días si no. Se prefiere entregar el fármaco y no la receta, con información escrita para la pareja.',
      criterios_tips: 'La terapia acelerada para gonorrea se reserva a las parejas que no van a acudir a tiempo, porque el tratamiento de elección es inyectable. Abstenerse del sexo hasta 7 días después de tratar a ambos y hasta que ceden los síntomas.',
      algoritmo: [
        'Cribar según edad y prácticas',
        'Tratar a las parejas de 60 días',
        'Terapia acelerada si no van a acudir',
        'Nueva prueba a los 3 meses'
      ]
    },
    {
      nombre: 'Profilaxis posexposición con doxiciclina',
      color: '#3f6b52',
      definicion: 'Doxiciclina tomada por el propio paciente después del sexo para prevenir sífilis, clamidia y gonorrea.',
      tx_farmacologico: 'Doxiciclina 200 mg (cualquier formulación) lo antes posible y dentro de las 72 horas después de sexo oral, vaginal o anal, sin pasar de 200 mg cada 24 horas. Se receta tras decisión compartida a hombres que tienen sexo con hombres y mujeres trans con al menos una sífilis, clamidia o gonorrea en los últimos 12 meses (recomendación fuerte, evidencia alta). Tomarla con el estómago lleno y mucho líquido, no acostarse en la hora siguiente, y separarla 2 horas de lácteos, antiácidos, calcio, hierro o magnesio.',
      laboratorio: 'Pruebas de ITS bacterianas en los sitios de exposición al empezar y cada 3 a 6 meses, y VIH según las recomendaciones. La necesidad de seguir con la profilaxis se revisa también cada 3 a 6 meses.',
      pronostico: 'En los ensayos con hombres que tienen sexo con hombres y mujeres trans redujo la sífilis y la clamidia en más de 70% y la gonorrea en cerca de 50%. En el único ensayo con mujeres cisgénero (Kenia) no redujo las ITS, quizá por mala adherencia. En el ensayo DoxyPEP, el S. aureus nasal resistente a tetraciclinas pasó de 5% a 13% en el brazo de doxiciclina.',
      criterios_tips: 'No hay recomendación para mujeres cisgénero, hombres heterosexuales cisgénero, hombres trans ni personas no binarias: la decisión es clínica y compartida. Se ofrece dentro de un cuidado integral: cribado, vacunas, profilaxis preexposición del VIH y preservativo.',
      algoritmo: [
        'ITS bacteriana en los últimos 12 meses',
        'Decisión compartida',
        '200 mg dentro de 72 horas',
        'Pruebas cada 3 a 6 meses'
      ]
    },
    {
      nombre: 'Sífilis: etapas y clínica',
      color: '#7a3b4f',
      definicion: 'Enfermedad sistémica por Treponema pallidum que se divide en etapas por la clínica; la etapa decide el tratamiento y el seguimiento. La transmisión sexual solo ocurre cuando hay lesiones mucocutáneas, que son raras después del primer año.',
      clinica: 'Primaria: chancro único e indoloro en el sitio de inoculación, aunque puede ser múltiple, atípico o doloroso. Secundaria: exantema, lesiones mucocutáneas y adenopatías. Terciaria: afectación cardíaca, gomas, tabes dorsal y parálisis general. La neurosífilis precoz (pares craneales, meningitis, ictus, alteración mental aguda) aparece en los primeros meses o años; la tardía, de 10 a más de 30 años después.',
      criterios_dx: 'Latente: serología reactiva sin otra manifestación. Es latente precoz si en el último año hubo seroconversión documentada, una subida de cuatro veces del título mantenida más de 2 semanas en alguien ya tratado, síntomas inequívocos de primaria o secundaria, o una pareja con sífilis primaria, secundaria o latente precoz, o si la única exposición posible fue en los últimos 12 meses. Sin esos datos es latente tardía o de duración desconocida: el título por sí solo no basta para llamarla precoz.',
      dx_diferencial: 'Una úlcera genital puede ser herpes, sífilis, ambos a la vez, chancroide, linfogranuloma venéreo o donovanosis, y también causas no infecciosas (trauma, carcinoma, aftas o Behçet, exantema fijo medicamentoso). Antes de llamar latente a una sífilis se exploran boca, región perianal, periné, recto y genitales en busca de lesiones mucosas.',
      algoritmo: [
        'Buscar lesiones en todas las mucosas',
        'Primaria, secundaria o latente',
        'Fechar la adquisición: último año o no',
        'Explorar nervios craneales, ojo y oído'
      ]
    },
    {
      nombre: 'Pruebas serológicas de sífilis',
      color: '#5a4a6b',
      definicion: 'El diagnóstico se apoya en dos tipos de pruebas: no treponémicas (VDRL, RPR), que miden la actividad y se siguen con título, y treponémicas (TP-PA, enzimoinmunoanálisis, quimioluminiscencia, inmunoblot, pruebas rápidas), que confirman la infección.',
      criterios_dx: 'El diagnóstico presuntivo exige una prueba no treponémica y una treponémica: una sola da falsos negativos en la primaria y falsos positivos en quien no tiene sífilis o ya se trató. El examen en campo oscuro y la amplificación de ácidos nucleicos del exudado de la lesión son los métodos definitivos de la sífilis precoz.',
      laboratorio: 'Un cambio de cuatro veces del título (dos diluciones) es el mínimo significativo, siempre con la misma prueba: VDRL y RPR no se comparan entre sí, y el RPR suele dar títulos algo más altos. La treponémica queda positiva de por vida en la mayoría; solo 15% a 25% de los tratados en la primaria se negativizan a los 2 o 3 años, y su título no sirve para seguir la respuesta. En el algoritmo inverso, un inmunoanálisis treponémico positivo se completa con RPR cuantitativo; si el RPR es negativo, una segunda treponémica distinta (TP-PA) decide.',
      dx_diferencial: 'Falsos positivos no treponémicos: otras infecciones (incluido el VIH), enfermedades autoinmunes, vacunas, drogas inyectadas, embarazo y edad avanzada; por eso toda no treponémica reactiva se confirma con una treponémica. Inmunoanálisis positivo, RPR negativo y TP-PA positivo: sífilis previa ya tratada o no tratada; sin tratamiento previo, se trata como latente tardía. Con TP-PA negativo y baja probabilidad clínica, no se trata.',
      algoritmo: [
        'Prueba no treponémica con título',
        'Confirmar con una treponémica',
        'Discordantes: TP-PA',
        'Seguir con la misma prueba'
      ]
    },
    {
      nombre: 'Tratamiento de la sífilis',
      color: '#8c3a34',
      definicion: 'La penicilina G parenteral es el tratamiento de elección en todas las etapas. La preparación, la dosis y la duración dependen de la etapa y de la afectación neurológica, ocular u ótica.',
      tx_farmacologico: 'Primaria, secundaria y latente precoz: penicilina G benzatínica 2,4 millones de unidades intramuscular en dosis única; las dosis extra no mejoran la eficacia, con o sin VIH. Latente tardía, de duración desconocida y terciaria con LCR normal: 7,2 millones en total, en tres dosis de 2,4 millones intramuscular con una semana de intervalo. Las mismas pautas en la persona con VIH.',
      complementarios: 'Reacción de Jarisch-Herxheimer: fiebre, cefalea y mialgias en las primeras 24 horas de cualquier tratamiento, sobre todo en la sífilis precoz; no es alergia a la penicilina. Los antipiréticos alivian, pero no la previenen. Prueba de VIH al diagnóstico y profilaxis preexposición si es negativa.',
      criterios_tips: 'No se usan combinaciones de penicilina benzatínica con procaína ni penicilina oral: se han dado por error preparados de nombre parecido. Si se retrasa una dosis semanal en la latente tardía, un intervalo de 10 a 14 días puede ser aceptable (mejor de 7 a 9); en la embarazada, más de 9 días obliga a repetir la pauta entera.',
      laboratorio: 'Título no treponémico el día del tratamiento, que es la referencia para el seguimiento. Toda persona con sífilis se hace la prueba de VIH.',
      algoritmo: [
        'Definir la etapa',
        'Una dosis o tres semanales',
        'Avisar del Jarisch-Herxheimer',
        'Título basal y VIH'
      ]
    },
    {
      nombre: 'Neurosífilis, sífilis ocular y otosífilis',
      color: '#3d6470',
      definicion: 'El treponema puede afectar al sistema nervioso, al ojo y al oído en cualquier etapa; la sífilis ocular y la otosífilis se ven sobre todo en las etapas precoces. La ocular se presenta a menudo como panuveítis y puede dejar pérdida permanente de visión; la otosífilis da acúfenos, vértigo e hipoacusia neurosensorial, a veces súbita y rápidamente progresiva.',
      criterios_dx: 'Punción lumbar si hay clínica neurológica (pares craneales, meningitis, ictus, alteración mental, pérdida de la sensibilidad vibratoria), en la sífilis terciaria y en algunos fracasos. Síntomas oculares: exploración ocular completa con pares craneales; si hay disfunción de pares, punción lumbar; con alteraciones oculares confirmadas y sin otra clínica neurológica, no hace falta antes de tratar. Otosífilis aislada con exploración neurológica normal: la punción lumbar no se recomienda.',
      laboratorio: 'No hay una prueba única. En quien tiene clínica neurológica, un VDRL en LCR reactivo sin contaminación con sangre es diagnóstico (muy específico, poco sensible). Con VDRL negativo y pleocitosis linfocítica o proteínas altas, un FTA-ABS o TP-PA en LCR negativo hace la neurosífilis muy improbable. Con VIH, un corte de más de 20 leucocitos por mm3 en el LCR mejora la especificidad.',
      tx_farmacologico: 'Penicilina G cristalina acuosa 18 a 24 millones de unidades al día, 3 a 4 millones intravenosa cada 4 horas o en infusión continua, durante 10 a 14 días. Alternativa si la adherencia está asegurada: penicilina G procaína 2,4 millones intramuscular al día más probenecid 500 mg cada 6 horas, 10 a 14 días. Puede añadirse penicilina benzatínica 2,4 millones semanales de 1 a 3 semanas al terminar. Alergia: ceftriaxona 1 a 2 g al día de 10 a 14 días. La sífilis ocular se trata como neurosífilis aunque el LCR sea normal.',
      pronostico: 'La normalización del RPR sérico predice la del LCR, así que no hace falta repetir la punción en quien no tiene VIH o la tiene tratada y responde. Los glucocorticoides, muy usados en la ocular y la ótica, no han demostrado beneficio.',
      algoritmo: [
        'Explorar nervios craneales, ojo y oído',
        'Punción lumbar según la clínica',
        'Penicilina cristalina 10 a 14 días',
        'Seguir el RPR sérico'
      ]
    },
    {
      nombre: 'Seguimiento serológico, fracaso y reinfección',
      color: '#8a6a2e',
      definicion: 'El título no treponémico, comparado con el del día del tratamiento, es la forma de vigilar la respuesta. No hay criterios serológicos definitivos de curación.',
      laboratorio: 'Primaria y secundaria: clínica y título a los 6 y 12 meses. Latente: a los 6, 12 y 24 meses. Con VIH: primaria y secundaria a los 3, 6, 9, 12 y 24 meses; latente a los 6, 12, 18 y 24 meses. Los títulos iniciales menores de 1:8, la edad avanzada y las etapas tardías bajan menos.',
      criterios_dx: 'Reinfección o fracaso: signos que persisten o reaparecen, o una subida de cuatro veces del título mantenida más de 2 semanas. Respuesta serológica inadecuada: no bajar cuatro veces a los 12 meses en la primaria y secundaria (le ocurre a 10% a 20% de los bien tratados) o a los 24 meses en la latente.',
      tx_farmacologico: 'Reinfección probable (sexualmente activo y exploración neurológica normal): tratar de nuevo; en la latente, 2,4 millones semanales durante 3 semanas. Con hallazgos neurológicos, o sin exposición sexual reciente que explique la subida: punción lumbar y tratamiento según el LCR. Respuesta inadecuada: como mínimo, exploración neurológica, seguimiento anual y nueva prueba de VIH; si no se puede asegurar el seguimiento, o en la latente con título inicial mayor de 1:32 que no baja, retratar con 2,4 millones semanales durante 3 semanas.',
      pronostico: 'El título puede no bajar pese a un LCR normal y una segunda pauta; entonces no suele recomendarse más tratamiento ni más punciones, solo vigilancia al menos anual en busca de subidas.',
      algoritmo: [
        'Comparar con el título basal',
        'Subida de cuatro veces: reinfección o fracaso',
        'Clínica neurológica: punción lumbar',
        'Sin bajada: seguir y valorar retratar'
      ]
    },
    {
      nombre: 'Embarazo y alergia a la penicilina',
      color: '#7a3b4f',
      definicion: 'La penicilina G es el único tratamiento con eficacia demostrada en la sífilis del embarazo, la neurosífilis y la sífilis congénita. Cerca de 10% de la población dice ser alérgica a la penicilina, pero la alergia confirmada es mucho menos frecuente.',
      laboratorio: 'Embarazo: serología en la primera visita prenatal; repetirla a las 28 semanas y en el parto si la comunidad tiene mucha sífilis o hubo riesgo durante la gestación; y en toda muerte fetal después de las 20 semanas. Alergia: en una clínica de ITS solo 7,1% de quienes la referían tuvo una prueba objetiva positiva; 80% de las alergias IgE pierden la sensibilidad a los 10 años.',
      tx_farmacologico: 'Embarazada: la pauta de penicilina de su etapa; si es alérgica, desensibilizar y tratar con penicilina. En la primaria, secundaria o latente precoz puede darse una segunda dosis de 2,4 millones una semana después. Alérgico no embarazado con primaria o secundaria: doxiciclina 100 mg cada 12 horas 14 días, o ceftriaxona 1 g al día 10 días; en la latente tardía, solo doxiciclina 28 días, con seguimiento estrecho. La azitromicina no se usa por resistencias. Si no se puede asegurar la adherencia, desensibilizar.',
      criterios_tips: 'Evaluar la alergia en tres pasos: historia detallada, prueba cutánea con determinantes mayor y menor, y si es negativa, prueba oral observada con 250 mg de amoxicilina. La reactividad cruzada con cefalosporinas de tercera generación es menor de 1%. En la segunda mitad del embarazo, ecografía fetal sin retrasar el tratamiento, y aviso de que el Jarisch-Herxheimer puede adelantar el parto.',
      algoritmo: [
        'Serología en la primera visita',
        'Penicilina según la etapa',
        'Alergia: confirmarla',
        'Embarazo o neurosífilis: desensibilizar'
      ]
    },
    {
      nombre: 'Uretritis y cervicitis',
      color: '#3d6470',
      definicion: 'La uretritis es la inflamación de la uretra; la cervicitis, la del endocérvix, con exudado purulento o sangrado fácil al pasar un hisopo. Gonococo y clamidia son las causas bien establecidas, y Mycoplasma genitalium se asocia con fuerza.',
      clinica: 'Secreción uretral, irritación, disuria o prurito del meato. La cervicitis a menudo no da síntomas, o da flujo anormal y sangrado intermenstrual o tras el coito.',
      criterios_dx: 'Uretritis objetiva con cualquiera de: secreción a la exploración, tinción de Gram, azul de metileno o violeta de genciana con 2 leucocitos o más por campo de inmersión, estearasa leucocitaria positiva en la orina de primera micción, o 10 leucocitos o más por campo en el sedimento. Diplococos intracelulares: gonorrea presunta; inflamación sin diplococos: uretritis no gonocócica.',
      laboratorio: 'Amplificación de ácidos nucleicos de clamidia y gonococo a todos (orina en el hombre; vaginal, endocervical u orina en la mujer). En la cervicitis, buscar también vaginosis y tricomonas, y valorar la enfermedad pélvica inflamatoria. Prueba de sífilis y de VIH.',
      tx_farmacologico: 'Uretritis no gonocócica y cervicitis: doxiciclina 100 mg cada 12 horas durante 7 días. Alternativas: azitromicina 1 g en dosis única (o 500 mg y luego 250 mg al día 4 días en la uretritis). Si no hay tinción, se trata a la vez gonorrea y clamidia. En la cervicitis se trata de forma presuntiva a la mujer de riesgo (menor de 25 años, pareja nueva o con una ITS) o si no habrá seguimiento.',
      dx_diferencial: 'En la uretritis no gonocócica, clamidia causa menos de la mitad (15% a 40%), Mycoplasma genitalium de 10% a 25% y tricomonas de 1% a 8%; también Haemophilus, meningococo, herpes y adenovirus. En cerca de la mitad no se encuentra causa.',
      algoritmo: [
        'Documentar la inflamación',
        'Tinción: con o sin diplococos',
        'Amplificación de gonococo y clamidia',
        'Doxiciclina 7 días y parejas'
      ]
    },
    {
      nombre: 'Gonorrea',
      color: '#8c3a34',
      definicion: 'Infección por Neisseria gonorrhoeae de la uretra, el cérvix, el recto, la faringe o la conjuntiva. En el hombre la uretritis suele dar síntomas; en la mujer a menudo no los da hasta que aparece la enfermedad pélvica inflamatoria.',
      clinica: 'Infección diseminada, poco frecuente: lesiones acrales petequiales o pustulosas, poliartralgias asimétricas, tenosinovitis o artritis séptica oligoarticular; rara vez endocarditis o meningitis. La infección genital acompañante puede no dar síntomas. Riesgo mayor en la mujer, con la menstruación, en el embarazo, en el déficit del complemento terminal y con eculizumab.',
      laboratorio: 'Amplificación de ácidos nucleicos, más sensible que el cultivo en todos los sitios; preguntar por sexo oral y, si lo hay, tomar muestra faríngea. Ante sospecha de fracaso, cultivo y antibiograma. Toda persona con gonorrea se estudia para clamidia, sífilis y VIH.',
      tx_farmacologico: 'Cérvix, uretra, recto y faringe: ceftriaxona 500 mg intramuscular en dosis única (1 g si pesa 150 kg o más), con doxiciclina 100 mg cada 12 horas 7 días si no se ha descartado clamidia. Sin ceftriaxona, en genital o rectal: gentamicina 240 mg intramuscular más azitromicina 2 g oral, o cefixima 800 mg oral. En la faringe no hay alternativas fiables. Diseminada con artritis o dermatitis: ceftriaxona 1 g intravenosa o intramuscular cada 24 horas.',
      criterios_uci: 'Infección diseminada: hospitalizar y consultar a infectología, sobre todo con derrame articular purulento, mala adherencia o diagnóstico incierto, y buscar endocarditis y meningitis.',
      criterios_tips: 'Gonorrea faríngea: prueba de curación a los 7 a 14 días con cultivo o amplificación. En la genital o rectal no hace falta prueba de curación, pero sí nueva prueba a los 3 meses. Abstenerse 7 días y hasta que las parejas estén tratadas.',
      algoritmo: [
        'Amplificación en cada sitio de exposición',
        'Ceftriaxona 500 mg única',
        'Doxiciclina si no se descartó clamidia',
        'Faringe: prueba de curación'
      ]
    },
    {
      nombre: 'Clamidia y linfogranuloma venéreo',
      color: '#5a4a6b',
      definicion: 'Chlamydia trachomatis es la infección bacteriana más notificada y a menudo no da síntomas. En la mujer puede llevar a enfermedad pélvica inflamatoria, embarazo ectópico e infertilidad. Las serovariedades L1 a L3 causan el linfogranuloma venéreo, una infección invasiva.',
      clinica: 'Linfogranuloma venéreo: la proctocolitis es la presentación más frecuente (secreción rectal mucosa o hemorrágica, dolor anal, tenesmo, fiebre), que puede imitar una enfermedad inflamatoria intestinal y, sin tratar, dejar fístulas y estenosis. En el heterosexual, adenopatía inguinal o femoral dolorosa y unilateral, a veces con bubón; la úlcera inicial suele haber desaparecido cuando consulta.',
      laboratorio: 'Amplificación de ácidos nucleicos; no repetirla antes de 4 semanas del tratamiento porque detecta microorganismos no viables. Sin prueba de curación fuera del embarazo, salvo dudas de adherencia, síntomas persistentes o sospecha de reinfección; en la embarazada, prueba de curación a las 4 semanas. Todos, nueva prueba a los 3 meses.',
      tx_farmacologico: 'Doxiciclina 100 mg cada 12 horas durante 7 días; alternativas: azitromicina 1 g en dosis única o levofloxacino 500 mg al día 7 días. En la clamidia rectal la doxiciclina curó 100% frente a 74% con azitromicina. Embarazo: azitromicina 1 g (alternativa amoxicilina 500 mg cada 8 horas 7 días); la doxiciclina está contraindicada en el segundo y tercer trimestre. Linfogranuloma venéreo: doxiciclina 100 mg cada 12 horas durante 21 días.',
      algoritmo: [
        'Cribar a la mujer menor de 25 años',
        'Doxiciclina 7 días',
        'Proctocolitis: pensar en linfogranuloma',
        'Nueva prueba a los 3 meses'
      ]
    },
    {
      nombre: 'Mycoplasma genitalium y uretritis persistente',
      color: '#3f6b52',
      definicion: 'Mycoplasma genitalium causa 15% a 20% de las uretritis no gonocócicas y 40% de las persistentes o recurrentes. En la mujer se asocia con cervicitis, enfermedad pélvica inflamatoria, parto pretérmino e infertilidad. No tiene pared celular, así que los betalactámicos no lo tratan.',
      criterios_dx: 'Uretritis persistente o recurrente: confirmarla con signos o pruebas de inflamación antes de dar más antibiótico, porque los síntomas solos no bastan. Primero, revisar la adherencia y la reexposición a una pareja no tratada; si las hubo, repetir la pauta inicial.',
      laboratorio: 'Amplificación de ácidos nucleicos de M. genitalium en la uretritis persistente o recurrente, en la cervicitis que persiste y valorarla en la enfermedad pélvica inflamatoria, con prueba de resistencia a macrólidos si la hay. No se criba a personas sin síntomas ni en sitios extragenitales. Tricomonas en el hombre que tiene sexo con mujeres, en las zonas donde es frecuente.',
      tx_farmacologico: 'En dos etapas, guiado por la resistencia si se puede: doxiciclina 100 mg cada 12 horas 7 días y después, si es sensible a macrólidos, azitromicina 1 g y luego 500 mg al día 3 días (2,5 g en total); si es resistente o no hay prueba de resistencia, moxifloxacino 400 mg al día 7 días. La azitromicina 1 g en dosis única no se usa. Tricomonas en el hombre: metronidazol 2 g o tinidazol 2 g en dosis única.',
      pronostico: 'El tratamiento guiado por la resistencia cura más de 90%. El dolor perineal, peneano o pélvico que dura más de 3 meses hace pensar en prostatitis crónica o síndrome de dolor pélvico crónico, y se deriva a urología.',
      algoritmo: [
        'Confirmar la inflamación',
        'Adherencia y reexposición',
        'Buscar M. genitalium y tricomonas',
        'Doxiciclina y después moxifloxacino'
      ]
    },
    {
      nombre: 'Úlceras genitales y herpes',
      color: '#8a6a2e',
      definicion: 'El herpes genital es la causa más frecuente de úlcera genital en la persona joven sexualmente activa, seguido de la sífilis; puede haber más de una a la vez. El herpes es una infección crónica y de por vida, y la mayoría de los contagios ocurren desde personas que no saben que lo tienen.',
      criterios_dx: 'La historia y la exploración solas a menudo se equivocan, así que toda úlcera se estudia. Chancroide probable si se cumplen los cuatro criterios: una o más úlceras dolorosas, aspecto típico de úlcera y adenopatía, sin treponema en el campo oscuro ni en la serología hecha al menos 7 a 14 días después del inicio, y amplificación o cultivo de herpes negativos.',
      laboratorio: 'Serología de sífilis y campo oscuro o amplificación del exudado; amplificación de herpes (la prueba más sensible), tipificada como VHS-1 o VHS-2; serología específica de tipo, que con el inmunoanálisis más usado da falsos positivos con índices bajos (1,1 a 3,0) y pide confirmación. Prueba de VIH a todos. Más de 25% quedan sin diagnóstico confirmado.',
      tx_farmacologico: 'Primer episodio de herpes, siempre: aciclovir 400 mg cada 8 horas, valaciclovir 1 g cada 12 horas o famciclovir 250 mg cada 8 horas, de 7 a 10 días. Supresión de recurrencias: aciclovir 400 mg cada 12 horas o valaciclovir 500 mg o 1 g al día (reduce 70% a 80% las recurrencias en quien las tiene frecuentes). Enfermedad grave o del sistema nervioso: aciclovir 5 a 10 mg/kg intravenoso cada 8 horas. Chancroide: azitromicina 1 g o ceftriaxona 250 mg en dosis única.',
      criterios_tips: 'Tratar de forma presuntiva la sífilis infecciosa sospechada en la primera visita, antes de tener los resultados; en el hombre que tiene sexo con hombres con una úlcera genital, tras tomar las muestras. El herpes primario también se trata de entrada, porque el beneficio depende de empezar pronto.',
      algoritmo: [
        'Estudiar toda úlcera',
        'Sífilis, herpes y, según el lugar, chancroide',
        'Tratar de forma presuntiva',
        'VIH a todos'
      ]
    },
    {
      nombre: 'Enfermedad pélvica inflamatoria y epididimitis',
      color: '#7a3b4f',
      definicion: 'Las dos complicaciones altas de gonococo y clamidia. La enfermedad pélvica inflamatoria (endometritis, salpingitis, absceso tuboovárico, peritonitis pélvica) puede dejar infertilidad tubárica y embarazo ectópico. La epididimitis aguda cursa con dolor, inflamación e hinchazón del epidídimo.',
      criterios_dx: 'Enfermedad pélvica inflamatoria: tratar de forma empírica a la mujer joven sexualmente activa o con riesgo de ITS con dolor pélvico o abdominal bajo, sin otra causa, y uno o más de: dolor a la movilización cervical, dolor uterino o dolor anexial. El umbral debe ser bajo. Epididimitis: documentar la inflamación con tinción uretral, estearasa leucocitaria o sedimento, como en la uretritis.',
      laboratorio: 'Amplificación de gonococo y clamidia en las dos (orina en el hombre). En la epididimitis, también urocultivo para los gérmenes entéricos. Prueba de VIH y de sífilis.',
      tx_farmacologico: 'Enfermedad pélvica inflamatoria ambulatoria: ceftriaxona 500 mg intramuscular en dosis única más doxiciclina 100 mg cada 12 horas y metronidazol 500 mg cada 12 horas, ambos 14 días. Hospitalaria: ceftriaxona 1 g cada 24 horas con doxiciclina y metronidazol, y pasar a oral hasta completar 14 días. Epididimitis por gonococo o clamidia: ceftriaxona 500 mg única más doxiciclina 100 mg cada 12 horas 10 días; si además hay riesgo de entéricos (sexo anal insertivo), ceftriaxona más levofloxacino 500 mg al día 10 días; solo entéricos, levofloxacino.',
      criterios_uci: 'Hospitalizar la enfermedad pélvica inflamatoria si no se descarta una urgencia quirúrgica, hay absceso tuboovárico, embarazo, enfermedad grave con vómitos o temperatura mayor de 38,5 °C, intolerancia a la vía oral o falta de respuesta. Si no mejora en 72 horas, hospitalizar y reconsiderar el diagnóstico. En la epididimitis, el dolor intenso o la fiebre obligan a descartar torsión, infarto testicular o absceso.',
      algoritmo: [
        'Un criterio mínimo basta',
        'Ceftriaxona, doxiciclina y metronidazol',
        'Revisar a las 72 horas',
        'Parejas de 60 días'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Cada ITS se sigue de forma distinta. La sífilis, con el título no treponémico comparado con el del día del tratamiento. La clamidia y la gonorrea, con una nueva prueba a los 3 meses por la frecuencia de reinfección, y la faringe gonocócica con prueba de curación. La enfermedad pélvica inflamatoria tiene que mejorar en 72 horas.',
    parametros: [
      'Título no treponémico con la misma prueba',
      'Exploración neurológica, ocular y ótica',
      'Nueva prueba de clamidia y gonorrea a los 3 meses',
      'Prueba de curación en la gonorrea faríngea',
      'Tratamiento de las parejas',
      'VIH y profilaxis preexposición',
      'Respuesta de la enfermedad pélvica a las 72 horas'
    ],
    criterios_uci_general: 'Clínica neurológica, ocular u ótica en una persona con sífilis: punción lumbar según la presentación y penicilina cristalina intravenosa. Gonorrea diseminada: hospitalizar y buscar endocarditis y meningitis. Enfermedad pélvica inflamatoria con absceso tuboovárico, embarazo, enfermedad grave o sin respuesta: hospitalizar.',
    criterios_tips_general: 'Bicillin C-R no es Bicillin L-A: la combinación con procaína no trata la sífilis. VDRL y RPR no se comparan entre sí. El título de la prueba treponémica no sirve para seguir. Jarisch-Herxheimer no es alergia. La azitromicina no trata la sífilis ni sirve en dosis única para Mycoplasma genitalium.',
    criterios_trasplante_general: 'Sífilis con subida de cuatro veces mantenida: retratar o hacer punción lumbar según la clínica y la exposición. Uretritis persistente objetiva: buscar Mycoplasma genitalium y tricomonas. Gonorrea con sospecha de fracaso: cultivo y antibiograma, y aviso a salud pública.',
    prevencion: 'Historia sexual y cribado según edad y prácticas; preservativo; vacunas frente a VPH y hepatitis A y B; profilaxis preexposición del VIH; profilaxis posexposición con doxiciclina en hombres que tienen sexo con hombres y mujeres trans con una ITS bacteriana en el último año; tratamiento de las parejas.'
  }
};

export const compCites = {
  'ITS: enfoque del paciente': {
    definicion: [1], epidemiologia: [1], clinica: [1], laboratorio: [1]
  },
  'Cribado, parejas y terapia acelerada': {
    definicion: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], criterios_tips: [1]
  },
  'Profilaxis posexposición con doxiciclina': {
    definicion: [2], tx_farmacologico: [2], laboratorio: [2], pronostico: [2], criterios_tips: [2]
  },
  'Sífilis: etapas y clínica': {
    definicion: [1], clinica: [1], criterios_dx: [1], dx_diferencial: [1]
  },
  'Pruebas serológicas de sífilis': {
    definicion: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1]
  },
  'Tratamiento de la sífilis': {
    definicion: [1], tx_farmacologico: [1], complementarios: [1], criterios_tips: [1], laboratorio: [1]
  },
  'Neurosífilis, sífilis ocular y otosífilis': {
    definicion: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Seguimiento serológico, fracaso y reinfección': {
    definicion: [1], laboratorio: [1], criterios_dx: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Embarazo y alergia a la penicilina': {
    definicion: [1], laboratorio: [1], tx_farmacologico: [1], criterios_tips: [1]
  },
  'Uretritis y cervicitis': {
    definicion: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], dx_diferencial: [1]
  },
  'Gonorrea': {
    definicion: [1], clinica: [1], laboratorio: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1]
  },
  'Clamidia y linfogranuloma venéreo': {
    definicion: [1], clinica: [1], laboratorio: [1], tx_farmacologico: [1]
  },
  'Mycoplasma genitalium y uretritis persistente': {
    definicion: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Úlceras genitales y herpes': {
    definicion: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], criterios_tips: [1]
  },
  'Enfermedad pélvica inflamatoria y epididimitis': {
    definicion: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], criterios_uci: [1]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Úlcera genital única e indolora', p: 'Chancro de la sífilis primaria', desc: 'Puede ser múltiple, atípica o dolorosa: estudiar toda úlcera.' },
  { s: 'Exantema con lesiones mucocutáneas y adenopatías', p: 'Sífilis secundaria', desc: 'Una dosis de penicilina benzatínica; explorar ojo, oído y nervios craneales.' },
  { s: 'Uveítis o hipoacusia súbita con serología reactiva', p: 'Sífilis ocular u otosífilis', desc: 'Se trata como neurosífilis, con penicilina cristalina intravenosa.' },
  { s: 'Lesiones dolorosas que empiezan como vesículas y se ulceran', p: 'Herpes genital', desc: 'Amplificación tipificada; el primer episodio se trata siempre.' },
  { s: 'Secreción uretral purulenta con diplococos intracelulares', p: 'Gonorrea presunta', desc: 'Ceftriaxona 500 mg y doxiciclina si no se descartó clamidia.' },
  { s: 'Lesiones acrales pustulosas, tenosinovitis y poliartralgias asimétricas', p: 'Infección gonocócica diseminada', desc: 'Hospitalizar y buscar endocarditis y meningitis.' },
  { s: 'Dolor a la movilización cervical en una mujer joven', p: 'Enfermedad pélvica inflamatoria', desc: 'Un criterio mínimo basta para tratar.' },
  { s: 'Proctitis con sangre y tenesmo en un hombre que tiene sexo con hombres', p: 'Linfogranuloma venéreo', desc: 'Doxiciclina 21 días.' }
];

export const escalaRefs = {
  'Etapas de la sífilis y su tratamiento (calculadora disponible)': [1],
  'Respuesta serológica tras tratar la sífilis (calculadora disponible)': [1],
  'Diagnóstico objetivo de uretritis': [1],
  'Criterios mínimos de enfermedad pélvica inflamatoria': [1]
};

export const escalaCalc = {
  'Etapas de la sífilis y su tratamiento (calculadora disponible)': 'etapaSifilis',
  'Respuesta serológica tras tratar la sífilis (calculadora disponible)': 'titulosSifilis'
};

export const compGroups = [
  { title: 'Enfoque y prevención', items: ['ITS: enfoque del paciente', 'Cribado, parejas y terapia acelerada', 'Profilaxis posexposición con doxiciclina'] },
  { title: 'Sífilis', items: ['Sífilis: etapas y clínica', 'Pruebas serológicas de sífilis', 'Tratamiento de la sífilis', 'Neurosífilis, sífilis ocular y otosífilis', 'Seguimiento serológico, fracaso y reinfección', 'Embarazo y alergia a la penicilina'] },
  { title: 'Uretritis y cervicitis', items: ['Uretritis y cervicitis', 'Gonorrea', 'Clamidia y linfogranuloma venéreo', 'Mycoplasma genitalium y uretritis persistente'] },
  { title: 'Úlceras y complicaciones altas', items: ['Úlceras genitales y herpes', 'Enfermedad pélvica inflamatoria y epididimitis'] }
];

export const complicacionesIntro = 'Las tres primeras fichas son el enfoque: cómo se pregunta, a quién se criba, cómo se trata a las parejas y la profilaxis con doxiciclina. Las seis siguientes son la sífilis: etapas, pruebas, tratamiento, neurosífilis, seguimiento del título y los dos casos en que solo vale la penicilina. Las cuatro siguientes, la uretritis y la cervicitis con sus causas: gonococo, clamidia y Mycoplasma genitalium. Las dos últimas, las úlceras genitales y las complicaciones altas.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo hospitalizar',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La sífilis se diagnostica con dos pruebas, una no treponémica con título y una treponémica, y se clasifica por la clínica en etapas que deciden el tratamiento. La uretritis se documenta con una prueba de inflamación y se estudia con amplificación de ácidos nucleicos de gonococo y clamidia. Toda ITS obliga a buscar las demás y el VIH.';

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
  root: { title: 'INFECCIONES DE TRANSMISIÓN SEXUAL', color: '#6d4a7a', target: 'definicion' },
  branches: [
    { title: 'Sífilis', sub: 'Dos pruebas y la etapa', color: '#7a3b4f', target: 'clasificacion', leaves: [
      { title: 'Precoz', sub: 'Una dosis', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Tardía', sub: 'Tres dosis semanales', color: '#5a4a6b', target: 'complicaciones' }
    ] },
    { title: 'Uretritis y cervicitis', sub: 'Gonococo, clamidia, M. genitalium', color: '#3d6470', target: 'complicaciones', leaves: [
      { title: 'Gonocócica', sub: 'Ceftriaxona 500 mg', color: '#8c3a34', target: 'complicaciones' },
      { title: 'No gonocócica', sub: 'Doxiciclina 7 días', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Prevenir', sub: 'Cribado y parejas', color: '#3f6b52', target: 'seguimiento', leaves: [
      { title: 'Parejas', sub: '60 días y terapia acelerada', color: '#3d6470', target: 'complicaciones' },
      { title: 'Doxiciclina', sub: 'Posexposición', color: '#8a6a2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1], no_invasivos: [1], imagen: [1] };
export const clasificacionCite = [1];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
