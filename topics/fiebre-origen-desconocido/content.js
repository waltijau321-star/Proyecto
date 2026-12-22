// topics/fiebre-origen-desconocido/content.js - Fiebre de origen desconocido (módulo 118, Reumatología,
// "Enfoque diagnóstico").
//
// Fuentes, leídas antes de escribir:
//   [1] Haidar y Singh 2022, revisión del N Engl J Med (15 páginas, leída entera): definiciones, figura 1
//       (algoritmo sugerido de evaluación mínima inicial, mínima y avanzada), tabla 1 (categorías),
//       tabla 2 (zoonosis y su tratamiento), tabla 3 (causas neoplásicas, inflamatorias y misceláneas),
//       tabla 4 (fiebre por fármacos y tiempo de inicio), diagnóstico y manejo.
//   [2] Wright y Auwaerter 2020, revisión en Open Forum Infect Dis, leída entera en PubMed Central
//       (PMC7237822): tabla 1 (definiciones de Durack y Street), tablas 2 y 3, fiebre facticia, imagen,
//       manejo y pronóstico.
//   [3] Wright 2022, metaanálisis de 19 estudios prospectivos sobre las causas infecciosas (PMC9017373):
//       solo las cifras del resumen.
//   [4] Wright 2022, metaanálisis de los mismos estudios sobre las causas no infecciosas (PMC9394765):
//       solo las cifras del resumen.
//   [5] Wright 2022, metaanálisis de protocolos estructurados frente a no estructurados (PMC9164007):
//       solo las cifras del resumen.
// Pasajes que sostienen las afirmaciones que más pesan:
//   - [1] Manejo: "unless the patient has neutropenia, is severely immunocompromised, or has a rapidly
//     deteriorating clinical status, every attempt should be made to establish the diagnosis first".
//   - [1] Figura 1: "Consider an empirical course of doxycycline, antifungal therapy (for endemic
//     mycoses), or tuberculosis therapy pending the results of diagnostic tests, if the suspicion is
//     high"; "If metagenomic testing is not feasible, consider empirical antiinflammatory therapy if not
//     contraindicated"; "Consider informing the patient that up to 50% of cases may not have a
//     diagnosis, and advise watchful waiting".
//   - [1] Neutropenia: "should be treated immediately with broad-spectrum antibiotics. If neutropenia
//     and fever persist for more than 7 days, empirical antifungal therapy (primarily targeting molds)
//     should be used".
//   - [2] Tabla 1: las cuatro definiciones de Durack y Street, todas con "Temperature >38.3ºC
//     (100.9ºF) recorded on several occasions".
//   - [1] "Hyperferritinemia (>10,000 ng of ferritin per milliliter), however, appears to be
//     characteristic of adult-onset Still's disease".
// Discrepancia que no se usa: [1] atribuye a un estudio chino de FOD las cifras de herpesvirus (CMV
// 15,1%, VEB 9,7%, VHH-6 14,0%), y [2] describe ese mismo estudio como pediátrico. Ninguna ficha las cita.
// Lo que NO se escribe por falta de fuente: las pruebas concretas de la malaria y de las demás
// infecciones del viajero; las dosis de los antibióticos de la tabla 2; la fiebre periódica como
// síndrome propio. La neutropenia febril, la endocarditis, la tuberculosis, el VIH, la arteritis de
// células gigantes, los linfomas y el DRESS tienen sus propios temas: aquí solo cómo llegan como FOD.

export const meta = {
  id: 'fiebre-origen-desconocido',
  titulo: 'Fiebre de origen desconocido',
  subtitulo: 'Reumatología e Inmunología Clínica',
  accent: '#8a4b2e'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>fiebre de origen desconocido (FOD)</strong> es una fiebre persistente cuya causa no aparece pese a un estudio razonable, hospitalario o ambulatorio, y que dura lo bastante para descartar las fiebres que se curan solas. La definición clásica (Petersdorf y Beeson, 1961) pedía 38,3 °C o más durante al menos 3 semanas, sin diagnóstico tras una semana de estudio en el hospital; Durack y Street la adaptaron en 1991 a la atención ambulatoria y le añadieron tres grupos: <strong>nosocomial, neutropénica y asociada al VIH</strong>. Hoy no hay acuerdo sobre el número de días: lo que la define es un <strong>estudio de calidad que no encuentra la causa</strong>.</p>
<p style="margin:0;">No es una enfermedad sino la manifestación común de procesos muy distintos, casi siempre <strong>formas atípicas de enfermedades comunes</strong>. Sus causas caben en cinco grupos: infecciones (la primera en casi todas las series), neoplasias, enfermedades inflamatorias, causas misceláneas y fiebre que queda sin diagnóstico. El manejo descansa en una regla: <strong>en el paciente estable se busca el diagnóstico antes de tratar</strong>, y solo el neutropénico, el inmunodeprimido grave o el que se deteriora rápido reciben tratamiento empírico de entrada.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: p. 1 (Petersdorf y Beeson, Durack y Street, falta de acuerdo sobre los días y criterio de calidad).
export const definicionCite = [1];
export const bibliografia = [
  'Haidar G, Singh N. Fever of Unknown Origin. N Engl J Med. 2022;386(5):463-77. doi:10.1056/NEJMra2111003',
  'Wright WF, Auwaerter PG. Fever and Fever of Unknown Origin: Review, Recent Advances, and Lingering Dogma. Open Forum Infect Dis. 2020;7(5):ofaa132. doi:10.1093/ofid/ofaa132',
  'Wright WF, Yenokyan G, Simner PJ, Carroll KC, Auwaerter PG. Geographic Variation of Infectious Disease Diagnoses Among Patients With Fever of Unknown Origin: A Systematic Review and Meta-analysis. Open Forum Infect Dis. 2022;9(5):ofac151. doi:10.1093/ofid/ofac151',
  'Wright WF, Yenokyan G, Auwaerter PG. Geographic Influence Upon Noninfectious Diseases Accounting for Fever of Unknown Origin: A Systematic Review and Meta-Analysis. Open Forum Infect Dis. 2022;9(8):ofac396. doi:10.1093/ofid/ofac396',
  'Wright WF, Betz JF, Auwaerter PG. Prospective Studies Comparing Structured vs Nonstructured Diagnostic Protocol Evaluations Among Patients With Fever of Unknown Origin: A Systematic Review and Meta-analysis. JAMA Netw Open. 2022;5(6):e2215000. doi:10.1001/jamanetworkopen.2022.15000'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuándo hablar de fiebre de origen desconocido',
      tituloB: 'Qué cambia el enfoque',
      compensada: 'Fiebre de 38,3 °C o más en varias ocasiones, que dura lo bastante para descartar las autolimitadas (más de 3 semanas en la definición clásica) y sigue sin causa tras un estudio razonable: 3 visitas ambulatorias, 3 días de hospitalización o 1 semana de estudios ambulatorios invasivos. Lo que pesa no es el número de días sino que el estudio haya sido de calidad.',
      descompensada: 'El tipo de paciente: FOD clásica, nosocomial, neutropénica o asociada al VIH, más el viajero que vuelve. Y su estabilidad: el neutropénico, el inmunodeprimido grave y el que se deteriora rápido reciben tratamiento empírico de entrada; en el paciente estable se retienen los antibióticos y se busca el diagnóstico primero.'
    },
    laboratorio: [
      { prueba: 'Biometría hemática y química sanguínea completa', utilidad: 'Parte de la evaluación mínima de toda FOD. Las citopenias con transaminasas elevadas orientan a zoonosis, herpesvirus o una infiltración medular.' },
      { prueba: 'Dos hemocultivos', utilidad: 'En la evaluación mínima, antes de cualquier antibiótico. La endocarditis con cultivos negativos sigue siendo una causa clásica.' },
      { prueba: 'Serología de VIH', utilidad: 'En toda FOD. El síndrome retroviral agudo da fiebre con exantema unas 2 semanas tras la infección.' },
      { prueba: 'VSG y proteína C reactiva', utilidad: 'Se piden casi siempre; elevadas en la mayoría de las enfermedades inflamatorias, pero inespecíficas.' },
      { prueba: 'Ferritina', utilidad: 'Más de 10 000 ng/mL es característica de la enfermedad de Still del adulto.' },
      { prueba: 'Factor reumatoide, ANA y TSH; estudio de tuberculosis; serologías o PCR de zoonosis, micosis endémicas y hepatitis', utilidad: 'Evaluación dirigida: solo cuando las pistas de la historia, la exploración, la epidemiología o la imagen las justifican. El estudio extenso sin pistas es caro y da falsos positivos.' },
      { prueba: 'Procalcitonina y beta-D-glucano', utilidad: 'Difíciles de interpretar en el paciente estable sin foco: no justifican por sí solos un antibiótico o un antifúngico.' }
    ],
    no_invasivos: [
      { metodo: 'Confirmar la fiebre', interpretacion: 'Primer paso del algoritmo. La temperatura oral media de adultos sanos es 36,8 °C, con un límite superior de 37,7 °C y una variación circadiana de 0,5 °C (mínimo a las 6 de la mañana, máximo a las 4 a 6 de la tarde).', cutoff: '38,3 °C o más en varias ocasiones' },
      { metodo: 'Pistas diagnósticas potenciales', interpretacion: 'Datos de la historia (piel, articulaciones, ganglios, fármacos, viajes, leche sin pasteurizar, animales), la exploración o las pruebas que dirigen el estudio. Ley de Sutton: ir directo a la prueba que tiene más probabilidad de dar el diagnóstico.', cutoff: 'Llevan al diagnóstico en 62%, pero 48 a 81% de ellas engañan' },
      { metodo: 'Rasgos de fiebre facticia', interpretacion: 'Temperatura de más de 41,1 °C, discrepancia entre la oral y la rectal medidas a la vez, sin variación diurna, defervescencia rápida, sin taquicardia, discordancia con la exploración.', cutoff: 'Se considera cuando la evaluación avanzada no da diagnóstico' }
    ],
    imagen: [
      { modalidad: 'Tomografía de tórax, abdomen y pelvis', hallazgos: 'Parte de la evaluación mínima; sustituyó a la laparotomía exploradora. Sensibilidad en una serie: radiografía de tórax 60%, tomografía de tórax 82%, ecografía abdominal 86%, tomografía abdominal 92%.' },
      { modalidad: 'Ecocardiograma', hallazgos: 'En la evaluación mínima, para la endocarditis.' },
      { modalidad: 'PET-TC con FDG', hallazgos: 'Sensibilidad de 86 a 98% y especificidad de 52 a 85% en los metaanálisis; rinde más de 50%, al menos 30% más que la tomografía convencional, y mejor en infecciones y neoplasias que en enfermedades autoinmunes. Supera a la gammagrafía con galio o leucocitos marcados. Una PET-TC negativa se asocia a remisión espontánea de la fiebre.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas contestan preguntas en orden. <strong>¿Es una FOD, y de qué tipo?</strong>: las definiciones de Durack y Street. <strong>¿Qué paso toca?</strong>: la evaluación mínima inicial, la mínima dirigida por pistas y la avanzada, con la PET-TC y la secuenciación metagenómica al final. <strong>¿Qué es lo más probable aquí?</strong>: la frecuencia de cada grupo de causas cambia con la región y la edad. Y dos tablas para orientar: el rendimiento de la imagen y el tiempo de inicio de la fiebre por fármacos.',
    escalas: [
      { nombre: 'Definiciones de FOD de Durack y Street (calculadora disponible)', componentes: 'Tabla 1 de Wright y Auwaerter 2020, adaptada de Durack y Street 1991.', formula: 'Todas: más de 38,3 °C en varias ocasiones. Clásica: más de 3 semanas pese al estudio de 3 visitas ambulatorias, 3 días de hospitalización o 1 semana de estudios ambulatorios invasivos. Nosocomial: paciente hospitalizado por un proceso agudo, sin infección manifiesta ni en incubación al ingreso; 3 días de estudio con al menos 2 días de incubación de cultivos. Neutropénica: menos de 500 neutrófilos/µL o que se espera que baje a esa cifra en 1 a 2 días; al menos 2 días de incubación de cultivos. Asociada al VIH: más de 4 semanas en el ambulatorio o más de 3 días en el hospitalizado, con 3 días de estudio y 2 de incubación de cultivos.', interpretacion: 'No hay acuerdo universal sobre el tiempo ni sobre las pruebas mínimas: lo que define la FOD es un estudio de calidad sin resultado. En el neutropénico de alto riesgo se habla de FOD si la fiebre dura más de 5 días pese al antibiótico empírico adecuado.' },
      { nombre: 'Evaluación escalonada de la FOD (calculadora disponible)', componentes: 'Figura 1 de Haidar y Singh 2022: algoritmo sugerido, que se individualiza.', formula: 'Mínima inicial: confirmar la fiebre; sin antibióticos si está estable y no es neutropénico; historia y exploración; decidir si se hospitaliza; biometría, química, dos hemocultivos, VIH, ecocardiograma, tomografía de tórax, abdomen y pelvis (VSG y PCR casi siempre); suspender los fármacos nuevos sospechosos. Mínima: pruebas dirigidas por las pistas (zoonosis, micosis endémicas, hepatitis, tuberculosis, FR, ANA, TSH) y biopsia de lo que se encuentre. Avanzada: reevaluar, repetir la historia, pensar en fiebre facticia, PET-TC si no se hizo, secuenciación metagenómica y, si no es posible, antiinflamatorio empírico si no está contraindicado.', interpretacion: 'Tratamiento empírico solo en el neutropénico, el inmunodeprimido grave o el que se deteriora rápido. Con una pista que apoya mucho un diagnóstico tratable: doxiciclina, antifúngico o antituberculosos mientras llegan las pruebas. Al final, avisar de que hasta la mitad de los casos no tienen diagnóstico, y vigilar.' },
      { nombre: 'Frecuencia de las causas de FOD', componentes: 'Tabla 2 de Wright y Auwaerter 2020, y dos metaanálisis de 19 estudios prospectivos con 2667 pacientes (Wright 2022).', formula: 'Infección 37%; inflamatoria no infecciosa 20%; cáncer 15%; miscelánea 6%; sin diagnóstico 20%. Entre las infecciones: tuberculosis 34%, brucelosis 10%, endocarditis 8%, abscesos 7%. Entre las inflamatorias predominan el Still del adulto, el lupus y la arteritis de células gigantes; entre las neoplasias, el linfoma (70%).', interpretacion: 'La región manda: la infección fue 49% en el sudeste asiático y 31% en Europa, y no hubo estudios de América ni de África. En los mayores de 65 años las infecciones bajan al segundo o tercer lugar (en una serie: inflamatorias 31%, infecciones 25%, cáncer 12%).' },
      { nombre: 'Rendimiento de la imagen en la FOD', componentes: 'Haidar y Singh 2022; Wright y Auwaerter 2020.', formula: 'Sensibilidad: radiografía de tórax 60%, tomografía de tórax 82%, ecografía abdominal 86%, tomografía abdominal 92%. PET-TC con FDG: sensibilidad 86 a 98%, especificidad 52 a 85%; localizó la fuente en 58% de las FOD clásicas tras un estudio previo sin resultado; contribución diagnóstica de 56% en 905 pacientes, y de 32% cuando ya se había hecho la imagen convencional.', interpretacion: 'La PET-TC rinde mejor en infecciones y neoplasias que en las autoinmunes, radia menos que la tomografía convencional (15 frente a 20 a 25 mSv) y no es nefrotóxica. Su costo y su disponibilidad la limitan.' },
      { nombre: 'Fiebre por fármacos: tiempo hasta la fiebre', componentes: 'Tabla 4 de Haidar y Singh 2022.', formula: 'Reacción a la infusión: 0,5 a 3 horas. Hipertermia maligna: 0,5 a 2 horas de la anestesia. Reacción a la quimioterapia: 3 a 19 horas. Síndrome serotoninérgico: 6 horas a varios días. Hipersensibilidad: 7 a 10 días. Síndrome neuroléptico maligno: 1 a 2 semanas. DRESS: 2 a 6 semanas.', interpretacion: 'La fluoxetina, por su vida media larga, puede desencadenar un síndrome serotoninérgico hasta 5 semanas después de suspenderla.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Fiebre de origen desconocido clásica',
      color: '#8a4b2e',
      definicion: 'Fiebre persistente cuya causa no aparece pese a un estudio razonable, hospitalario o ambulatorio, y que dura lo bastante para descartar las fiebres autolimitadas. No es un fenómeno biológico único sino la manifestación común de procesos muy distintos, casi siempre formas atípicas de enfermedades comunes.',
      fisiopatologia: 'Los pirógenos (como el lipopolisacárido bacteriano) inducen citocinas pirogénicas, IL-1, IL-6 y TNF, que llevan a producir prostaglandina E2 en el área preóptica del hipotálamo y suben el punto de ajuste térmico. Por eso un antiinflamatorio puede quitar la fiebre sin aclarar su causa, y retrasar el diagnóstico.',
      epidemiologia: 'Cinco grupos de causas: infección, neoplasia, enfermedad inflamatoria, miscelánea y sin diagnóstico. En 19 estudios prospectivos con 2667 pacientes: infección 37%, inflamatoria 20%, cáncer 15%, miscelánea 6% y sin diagnóstico 20%. Las infecciones siguen siendo la primera causa, más en las regiones de menos ingresos (49% en el sudeste asiático frente a 31% en Europa). Hasta 51% quedan sin diagnóstico en algunas series de países ricos. En los mayores de 65 años las infecciones bajan al segundo o tercer lugar.',
      clinica: 'Fiebre de 38,3 °C o más en varias ocasiones. La historia busca pistas en la piel, las articulaciones, los ganglios, los fármacos (incluidos los antibióticos), los viajes, la dieta (leche sin pasteurizar) y el contacto con animales. Las pistas aparecen a veces solo al repetir el interrogatorio.',
      criterios_dx: 'Petersdorf y Beeson (1961): 38,3 °C o más en varias ocasiones durante al menos 3 semanas, sin diagnóstico tras 1 semana de estudio en el hospital. Durack y Street (1991), FOD clásica: más de 3 semanas pese al estudio de 3 visitas ambulatorias, 3 días de hospitalización o 1 semana de estudios ambulatorios invasivos. No hay acuerdo universal sobre el tiempo: lo esencial es que falte la causa tras un estudio de calidad y que la fiebre dure lo bastante para descartar las autolimitadas.',
      laboratorio: 'Evaluación mínima: biometría hemática, química sanguínea completa, dos hemocultivos y serología de VIH; VSG y PCR casi siempre. Después, solo lo que sugieran las pistas: serologías o PCR de zoonosis y de micosis endémicas, hepatitis, estudio de tuberculosis, factor reumatoide, ANA y TSH.',
      complementarios: 'Ecocardiograma y tomografía de tórax, abdomen y pelvis en la evaluación mínima. Biopsia de lo que se encuentre: piel, arteria temporal, ganglios, masas. PET-TC con FDG si no hay diagnóstico. La laparotomía exploradora, rutina hace décadas, la sustituyó la tomografía.',
      dx_diferencial: 'Una fiebre autolimitada que aún no cumple el tiempo; la fiebre nosocomial, la del neutropénico y la del VIH, que tienen definición y estudio propios; la fiebre del viajero; la fiebre facticia.',
      tx_medico: 'Confirmar la fiebre y no dar antibióticos si el paciente está estable y no es neutropénico. Decidir si necesita hospitalización. Suspender de forma temporal los fármacos nuevos que puedan causarla. Seguir las pistas en lugar de un algoritmo ciego: el estudio extenso sin pistas es caro y da falsos positivos cuando la probabilidad previa es baja. En los estudios prospectivos, un protocolo estructurado no dio más diagnósticos que uno no estructurado.',
      tx_farmacologico: 'Ninguno empírico mientras se busca el diagnóstico, salvo neutropenia, inmunodepresión grave o deterioro rápido: los antibióticos de prueba favorecen resistencias, impiden crecer a los microorganismos exigentes y dan una falsa tranquilidad. Si una pista apoya con fuerza un diagnóstico, se puede considerar una prueba terapéutica (doxiciclina, antituberculosos, antifúngicos o glucocorticoide) mientras llegan los resultados.',
      pronostico: 'Lo decide la causa. En 436 adultos inmunocompetentes estudiados entre 2000 y 2010, la mortalidad fue de 6,9%; el cáncer fue 11% de los casos, con una letalidad de 60% en el linfoma no Hodgkin y de menos de 6% en las demás categorías. La FOD que queda sin diagnóstico tiene buen pronóstico.',
      algoritmo: [
        'Confirmar la fiebre; sin antibióticos si está estable',
        'Historia y exploración: buscar pistas',
        'Evaluación mínima: laboratorio, hemocultivos, VIH, ecocardiograma, TC',
        'Pruebas dirigidas por las pistas; biopsia',
        'Sin diagnóstico: PET-TC con FDG',
        'Sigue sin diagnóstico: vigilar'
      ]
    },
    {
      nombre: 'FOD que queda sin diagnóstico',
      color: '#4a5a6b',
      definicion: 'FOD que sigue sin causa tras una evaluación completa, PET-TC incluida. Es frecuente: hasta 51% en algunas series de países ricos y 20% en el metaanálisis de estudios prospectivos.',
      complementarios: 'Reevaluar el estado clínico, repetir la historia (las pistas pueden aparecer al volver a preguntar), considerar una fiebre facticia y hacer la PET-TC si no se hizo. Si todo sigue sin resultado, secuenciación metagenómica en plasma u otros sitios para buscar una infección; la PCR de amplio espectro y la secuenciación se reservan para estos casos.',
      tx_medico: 'Informar al paciente de que hasta la mitad de los casos no llegan a tener diagnóstico, y vigilar. Si la fiebre no cede sola, estudiar los síntomas nuevos o recién contados.',
      tx_farmacologico: 'Si la secuenciación metagenómica no es posible, considerar un antiinflamatorio empírico si no está contraindicado. En una serie, la fiebre cedió en 21 de 37 pacientes a una mediana de 12 meses, con AINE o glucocorticoide empíricos.',
      seguimiento_ambulatorio: 'Reevaluar el estado clínico y estudiar los síntomas que aparezcan o se cuenten por primera vez.',
      pronostico: 'Excelente: la fiebre puede remitir sola. Se ha descrito remisión espontánea hasta en 75% (20% de media en un metaanálisis, con un rango de 6 a 45%), y una PET-TC negativa se asocia a más remisión espontánea y a mejor pronóstico.',
      algoritmo: [
        'Evaluación completa sin causa, PET-TC incluida',
        'Repetir la historia; pensar en fiebre facticia',
        'Secuenciación metagenómica si es posible',
        'Si no: antiinflamatorio empírico si no está contraindicado',
        'Avisar: hasta la mitad no tiene diagnóstico; vigilar'
      ]
    },
    {
      nombre: 'FOD de causa infecciosa',
      color: '#3f6b52',
      definicion: 'Infección que se presenta como FOD. Es la primera causa en las revisiones sistemáticas: de 16 a 55% de los casos en las series recientes y 37% en el metaanálisis de estudios prospectivos.',
      epidemiologia: 'Entre las infecciones diagnosticadas: tuberculosis 34% (predomina en todas las regiones), brucelosis 10%, endocarditis 8%, abscesos 7%, herpesvirus como CMV y VEB 7%, neumonía 7%, infección urinaria 7% y fiebre entérica 5%. La tuberculosis apareció en 32 de 35 series, más en las de fuera de Estados Unidos (10,2% frente a 5,3%). Brucelosis, tuberculosis y fiebre tifoidea son más frecuentes en los países en desarrollo.',
      clinica: 'Tuberculosis miliar con radiografía de tórax normal y sin antecedente. Enfermedad de Whipple: fiebre en 38%, con artralgias o artritis, diarrea y pérdida de peso. Salmonela con bacteriemia y aneurismas micóticos. Endocarditis con cultivos negativos; abscesos profundos; prostatitis. Mononucleosis del adulto mayor: fiebre más larga y más leucopenia, con menos esplenomegalia, faringitis y adenopatías, así que se considera a cualquier edad. Zoonosis con exantema, citopenias y transaminasas elevadas, casi nunca con un antecedente claro de exposición.',
      criterios_dx: 'Los de cada infección. En la FOD el diagnóstico sale de seguir las pistas (viajes, animales, leche sin pasteurizar), de los hemocultivos y de la biopsia con cultivo. La histoplasmosis se sospecha también fuera de su mapa clásico, que se está extendiendo, y se diagnostica todavía más por biopsia que por antígeno, señal de que se piensa poco en ella.',
      laboratorio: 'Dos hemocultivos y serología de VIH en todos. Según las pistas: serologías o PCR de zoonosis y de infecciones transmitidas por garrapatas, pruebas de micosis endémicas (antígeno de Histoplasma en suero y orina), hepatitis virales y estudio de tuberculosis. Herpesvirus 6 y 8 solo en el inmunodeprimido: la replicación de un herpesvirus suele ser una reactivación y no la causa.',
      complementarios: 'Ecocardiograma; tomografía para los abscesos; biopsia de médula ósea con tinciones especiales. La PCR de amplio espectro (16S, 18S) y la secuenciación se reservan para los casos sin diagnóstico.',
      dx_diferencial: 'Linfoma y otras neoplasias, Still del adulto, fiebre por fármacos. Una presunta sarcoidosis con granulomas no caseificantes puede ser una histoplasmosis diseminada, que el glucocorticoide empeora.',
      tx_farmacologico: 'El de cada infección: tetraciclinas en la rickettsiosis, la anaplasmosis y la ehrlichiosis; doxiciclina, rifampicina, TMP-SMX, ceftriaxona o aminoglucósidos en la brucelosis; penicilina o tetraciclinas en la leptospirosis; soporte en las zoonosis virales. Sin diagnóstico pero con sospecha alta: doxiciclina, antifúngico para una micosis endémica o antituberculosos empíricos mientras llegan las pruebas.',
      pronostico: 'Un antibiótico de prueba no sustituye al diagnóstico: suprime el crecimiento de los microorganismos exigentes y, si la causa era un virus autolimitado, da la falsa impresión de haber tratado la fiebre.',
      algoritmo: [
        'Hemocultivos y VIH en todos',
        'Pistas: viajes, animales, leche sin pasteurizar, garrapatas',
        'Ecocardiograma y tomografía',
        'Pruebas dirigidas: tuberculosis, micosis, zoonosis',
        'Sospecha alta sin diagnóstico: tratamiento empírico dirigido'
      ]
    },
    {
      nombre: 'FOD de causa neoplásica',
      color: '#6b4f7a',
      definicion: 'Cáncer que se presenta como FOD: de 2 a 25% de los casos según la serie, y 15% en el metaanálisis de estudios prospectivos, en el que el linfoma fue 70% de las neoplasias.',
      fisiopatologia: 'Producción de citocinas pirogénicas por el tumor, como en ciertos linfomas, o necrosis tumoral espontánea, con o sin infección secundaria.',
      clinica: 'Linfomas (Hodgkin, no Hodgkin e intravascular), carcinoma de células renales, hepatocarcinoma, cáncer de ovario y de colon, mixoma auricular, enfermedad de Castleman, leucemias agudas, mieloma, síndrome mielodisplásico, metástasis hepáticas y tumores cerebrales que alteran la termorregulación.',
      criterios_dx: 'Histológico: biopsia de ganglios o masas, localizada por la tomografía o la PET-TC, que encuentra mejor las neoplasias y las infecciones que las enfermedades autoinmunes. De las biopsias de una serie de FOD, 42% dieron el diagnóstico.',
      complementarios: 'Tomografía y PET-TC con FDG. La laparoscopia o la laparotomía hoy sirven sobre todo en el cáncer sólido, la carcinomatosis peritoneal, el linfoma y la tuberculosis diseminada.',
      tx_farmacologico: 'Se propuso la prueba del naproxeno para separar la fiebre tumoral de la infecciosa, y el naproxeno puede usarse para aliviar la fiebre. Pero que la fiebre ceda con naproxeno no exime de un estudio riguroso de infección.',
      pronostico: 'Es la categoría más letal: en 436 adultos con FOD, la letalidad del linfoma no Hodgkin fue de 60%, frente a menos de 6% en las demás categorías.',
      algoritmo: [
        'Tomografía; PET-TC si no hay diagnóstico',
        'Biopsia de ganglio o masa',
        'Naproxeno: alivia, pero no descarta infección'
      ]
    },
    {
      nombre: 'FOD inflamatoria: autoinmune y autoinflamatoria',
      color: '#8a3b5c',
      definicion: 'Enfermedades autoinmunes o autoinflamatorias que se presentan como FOD: de 5 a 32% de los casos según la serie, y 20% en el metaanálisis de estudios prospectivos.',
      fisiopatologia: 'Las autoinflamatorias puras (síndromes de fiebre periódica) son trastornos de la inmunidad innata, con una respuesta desregulada de IL-1β, de IL-18 o de las dos. Las autoinmunes implican la inmunidad adaptativa, con una respuesta de interferón de tipo 1. El Still del adulto y la artritis reumatoide tienen componentes de ambas.',
      epidemiologia: 'Still del adulto, lupus y artritis reumatoide predominan en los jóvenes; arteritis de células gigantes y polimialgia reumática en los mayores. En los mayores de 65 años de una serie, las inflamatorias (31%) superaron a las infecciones (25%). En el metaanálisis, el Still del adulto, el lupus y la arteritis de células gigantes fueron las más frecuentes.',
      clinica: 'Arteritis de células gigantes y de Takayasu, enfermedad inflamatoria intestinal, Behçet, uveítis, lupus, dermatomiositis, fiebre mediterránea familiar. El síndrome de reconstitución inmune: fiebre con inflamación de un tejido tras controlar una infección, en el VIH que empieza el TAR, el trasplante, el posparto, la neutropenia que se recupera o el tratamiento anti-TNF; casi siempre con criptococo, histoplasma o micobacterias.',
      criterios_dx: 'Los marcadores de inflamación suelen estar elevados pero no son específicos. Una ferritina de más de 10 000 ng/mL es característica del Still del adulto. En el adulto mayor con una FOD sin resolver se ha propuesto la biopsia de arteria temporal, que se decide caso por caso.',
      laboratorio: 'VSG y PCR, ferritina, y factor reumatoide, ANA y TSH dirigidos por las pistas.',
      complementarios: 'PET-TC con FDG, que rinde menos en las enfermedades autoinmunes que en las infecciones y las neoplasias. Biopsia de arteria temporal en el adulto mayor.',
      tx_farmacologico: 'No dar glucocorticoide empírico mientras se busca la causa: si la fiebre cede, el diagnóstico se retrasa. Con una pista que apoya mucho un diagnóstico, se puede considerar el glucocorticoide como prueba terapéutica. Sin diagnóstico tras la evaluación avanzada y sin posibilidad de secuenciación metagenómica, antiinflamatorio empírico si no está contraindicado.',
      algoritmo: [
        'Joven: Still, lupus, artritis reumatoide',
        'Mayor: arteritis de células gigantes, polimialgia',
        'Ferritina de más de 10 000: Still del adulto',
        'Adulto mayor sin diagnóstico: biopsia de arteria temporal caso por caso',
        'Sin glucocorticoide empírico mientras se estudia'
      ]
    },
    {
      nombre: 'Fiebre por fármacos',
      color: '#8a6a2e',
      definicion: 'Fiebre causada por un fármaco. Explica de 3 a 7% de los episodios febriles de los hospitalizados y a menudo pasa inadvertida porque no tiene signos que la localicen.',
      factores_riesgo: [
        'Antimicrobianos: betalactámicos, sulfonamidas, minociclina',
        'Alopurinol, fenitoína, carbamazepina, metildopa, heparina, quinidina, quinina',
        'Serotoninérgicos (ISRS, IRSN, linezolid, ondansetrón, fentanilo) y antipsicóticos',
        'Anfotericina B, vancomicina, bleomicina, vacunas y anticuerpos monoclonales (reacción a la infusión)'
      ],
      clinica: 'Eosinofilia en 25%, bradicardia relativa en 10% y exantema en 5%. Un tercio se debe a antibióticos, sobre todo betalactámicos. El DRESS añade exantema grave, afectación visceral, adenopatías, eosinofilia y linfocitos atípicos. Los síndromes de hipertermia (serotoninérgico, neuroléptico maligno, hipertermia maligna, fiebre anticolinérgica o adrenérgica) son otra forma de fiebre por fármacos.',
      criterios_dx: 'El momento de inicio orienta el mecanismo: reacción a la infusión a las 0,5 a 3 horas; reacción a la quimioterapia a las 3 a 19 horas; síndrome serotoninérgico de 6 horas a varios días; hipersensibilidad a los 7 a 10 días; síndrome neuroléptico maligno a las 1 a 2 semanas; DRESS a las 2 a 6 semanas.',
      laboratorio: 'Eosinofilia, presente en una cuarta parte. La leucocitosis es característica del síndrome neuroléptico maligno, y eso lo confunde con una infección.',
      dx_diferencial: 'Síndrome serotoninérgico frente a neuroléptico maligno: el primero por fármacos que estimulan los receptores de serotonina, el segundo por bloqueadores de la dopamina (antipsicóticos, metoclopramida, proclorperazina), y se confunden entre sí. La fluoxetina puede desencadenar el serotoninérgico hasta 5 semanas después de suspenderla.',
      tx_medico: 'Suspender de forma temporal los fármacos nuevos que puedan causarla, como parte de la evaluación mínima de toda FOD.',
      algoritmo: [
        'Revisar todos los fármacos, antibióticos incluidos',
        'Tiempo de inicio: orienta el mecanismo',
        'Eosinofilia, bradicardia relativa, exantema',
        'Suspender de forma temporal el fármaco nuevo sospechoso'
      ]
    },
    {
      nombre: 'Fiebre facticia',
      color: '#5a5e7a',
      definicion: 'Fiebre fingida o provocada por el propio paciente: manipulación del termómetro, hoy menos fácil con los termómetros electrónicos, o autoinyección de microorganismos o de sustancias pirógenas.',
      epidemiologia: 'En la serie más grande, 32 de 343 pacientes estudiados por FOD (9%); 78% eran mujeres estudiantes o enfermeras, de 15 a 38 años. Es más frecuente en el personal sanitario: médicos, enfermeras, farmacéuticos y técnicos de laboratorio.',
      criterios_dx: 'Orientan a ella: temperatura muy alta (más de 41,1 °C), discrepancia entre la temperatura oral y la rectal medidas a la vez, falta de variación diurna, defervescencia rápida, ausencia de taquicardia, discordancia entre la exploración y la cifra, y antecedente de otras enfermedades facticias.',
      dx_diferencial: 'Síndrome de Münchausen, Münchausen por poderes, simulación y trastornos de la personalidad.',
      tx_medico: 'Pensar en ella cuando la evaluación avanzada no da un diagnóstico, al mismo tiempo que se repite la historia.',
      algoritmo: [
        'Evaluación avanzada sin diagnóstico',
        'Más de 41,1 °C, sin taquicardia, sin variación diurna',
        'Medir a la vez la temperatura oral y la rectal',
        'Antecedente de enfermedad facticia; personal sanitario'
      ]
    },
    {
      nombre: 'FOD nosocomial',
      color: '#3d6470',
      definicion: 'Fiebre que aparece en un paciente hospitalizado y que, más que no tener origen, suele tener demasiados orígenes posibles. El estudio se parece al de la FOD clásica pero no es el mismo.',
      epidemiologia: 'En 87 pacientes críticos con fiebre prolongada (más de 5 días), la causa fue infecciosa en 62% y no infecciosa en 31%, y 7% quedó sin explicar.',
      factores_riesgo: [
        'Lesión cerebral al ingreso',
        'Sepsis grave',
        'Número de infecciones',
        'Duración de la ventilación mecánica'
      ],
      clinica: 'Infecciosas: catéter vascular, infección urinaria, neumonía (asociada al ventilador), intraabdominal, sinusitis, Clostridioides difficile. No infecciosas: fármacos, tromboembolia y tromboflebitis séptica, hematoma, pancreatitis, colecistitis alitiásica, infarto o síndrome de Dressler, ictus y hemorragia cerebral, reacción transfusional.',
      criterios_dx: 'Durack y Street: más de 38,3 °C en varias ocasiones en un paciente hospitalizado por un proceso agudo, sin infección manifiesta ni en incubación al ingreso, y sin causa tras 3 días de estudio con al menos 2 días de incubación de cultivos.',
      laboratorio: 'Cultivos dirigidos a las infecciones nosocomiales. La leucocitosis no ayuda: fue igual de frecuente e intensa en la fiebre infecciosa que en la no infecciosa.',
      complementarios: 'Primero las infecciones nosocomiales. A diferencia de la FOD clásica, no se suelen buscar infecciones raras, enfermedades autoinmunes ni cáncer.',
      dx_diferencial: 'Fiebre posoperatoria: la temprana (días 1 a 5) suele ser la respuesta inflamatoria a la cirugía y se resuelve sola. Hay poca evidencia de que la atelectasia cause fiebre. Fugas anastomóticas, fístulas, hematomas, gota aguda (por la depleción de volumen), tromboembolia, infección de mallas o injertos, y Mycoplasma hominis tras cirugía cardíaca, ortopédica o neurológica.',
      algoritmo: [
        'Catéteres, orina, pulmón, abdomen, senos, C. difficile',
        'Cultivos; la leucocitosis no separa infección de no infección',
        'No infecciosas: fármacos, tromboembolia, hematoma, pancreatitis',
        'Posoperatoria temprana: casi siempre inflamatoria'
      ]
    },
    {
      nombre: 'FOD en el neutropénico y en el trasplantado',
      color: '#8c3a34',
      definicion: 'Fiebre en un paciente con menos de 500 neutrófilos/µL o que se espera que baje a esa cifra en 1 a 2 días, o en el receptor de un trasplante de órgano o de progenitores hematopoyéticos. Las causas dependen del tipo de inmunodeficiencia.',
      epidemiologia: 'La fiebre es universal durante la quimioterapia de inducción de las neoplasias hematológicas y antes del injerto del trasplante de progenitores. La FOD se documentó en 1,4% de 3626 receptores de trasplante de órgano, y más de la mitad de los episodios fueron infecciones. Tras la terapia CAR-T hay fiebre en 92%, casi siempre en las 3 primeras semanas.',
      clinica: 'Neutropenia: translocación de flora bacteriana o fúngica a la sangre por la mucositis y los catéteres; solo se encuentra la causa en un tercio, y la fiebre dura una mediana de 5 días pese al tratamiento. Trasplante de órgano: virus (VEB y enfermedad linfoproliferativa, adenovirus, VHH-6, parvovirus B19), hiperinfección por Strongyloides, histoplasmosis diseminada, rechazo y enfermedad del suero por globulina antitimocítica. Progenitores: tras el injerto, el propio injerto, herpesvirus, adenovirus, EICH hiperaguda y neumonía idiopática; más tarde, EICH, mohos, enfermedad linfoproliferativa y recaída. CAR-T: síndrome de liberación de citocinas.',
      criterios_dx: 'Neutropenia prolongada y grave: menos de 500 neutrófilos/µL durante más de 7 días. FOD neutropénica de alto riesgo: más de 5 días de fiebre pese al antibiótico empírico adecuado. El síndrome de liberación de citocinas tras CAR-T es un diagnóstico de exclusión, porque no hay biomarcadores.',
      laboratorio: 'Cultivos frecuentes y pruebas no basadas en cultivo para buscar mohos, con exploración diaria e imagen.',
      tx_farmacologico: 'Neutropenia: antibiótico de amplio espectro de inmediato al aparecer la fiebre, tras tomar los cultivos. Si la neutropenia y la fiebre duran más de 7 días, antifúngico empírico dirigido sobre todo a los mohos. No ampliar los antimicrobianos salvo deterioro rápido. CAR-T con síndrome de liberación de citocinas grave: tocilizumab o glucocorticoide.',
      pronostico: 'Sin recuperación de los neutrófilos, la FOD puede prolongarse mucho. En el trasplantado, la hiperinfección por Strongyloides y la histoplasmosis diseminada se escapan a menudo al diagnóstico.',
      algoritmo: [
        'Neutropenia febril: antibiótico de amplio espectro de inmediato',
        'Más de 7 días: antifúngico empírico contra mohos',
        'No ampliar salvo deterioro rápido',
        'Trasplante: virus, Strongyloides, histoplasma, rechazo',
        'CAR-T: síndrome de liberación de citocinas'
      ]
    },
    {
      nombre: 'FOD asociada al VIH',
      color: '#7a3b5c',
      definicion: 'FOD en una persona con VIH. Con el tratamiento antirretroviral se separa en dos grupos: con TAR, supresión viral y CD4 de más de 200 células/mm³, cuyo estudio es el de una FOD clásica; y sin TAR o con sida, donde mandan las infecciones oportunistas y el cáncer.',
      epidemiologia: 'Antes del TAR combinado había de 2,6 a 3,7 episodios de FOD por 100 personas con VIH al año; después, de 0,8 a 1,2. En una serie francesa de 57 personas con sida y FOD se encontró la causa en 86%.',
      clinica: 'Síndrome retroviral agudo: unas 2 semanas tras la infección, en el pico de viremia, como una mononucleosis con exantema. Sida: micobacterias, CMV, leishmaniasis y linfoma (las más frecuentes en la serie francesa), además de histoplasmosis, criptococosis, toxoplasmosis y VHH-8 (Kaposi, linfoma de cavidades). Fiebre tras empezar el TAR en el sida: síndrome de reconstitución inmune.',
      criterios_dx: 'Durack y Street: más de 38,3 °C en varias ocasiones durante más de 4 semanas en el ambulatorio, o más de 3 días en el hospitalizado, sin causa tras 3 días de estudio con 2 días de incubación de cultivos.',
      laboratorio: 'Serología de VIH en toda FOD, como parte de la evaluación mínima. El VHH-8 y el VHH-6 se buscan solo en el inmunodeprimido.',
      complementarios: 'PET-TC con FDG: en 20 personas con VIH y FOD identificó la causa en 17 (85%), sobre todo tuberculosis (8), linfoma (3) y micobacterias no tuberculosas (3).',
      algoritmo: [
        '¿Lleva TAR con supresión viral y CD4 de más de 200? Estudio como FOD clásica',
        'Sin TAR o con sida: oportunistas y cáncer',
        'Fiebre tras empezar el TAR: reconstitución inmune',
        'PET-TC: tuberculosis y linfoma'
      ]
    },
    {
      nombre: 'FOD del viajero',
      color: '#3b6b7a',
      definicion: 'Fiebre persistente tras un viaje, sobre todo a países de economía emergente, adonde se dirige la mayor parte del turismo internacional.',
      epidemiologia: 'De 82 825 viajeros occidentales atendidos entre 1996 y 2011, 4,4% tuvo una enfermedad aguda: malaria 76,9%, fiebre entérica 18,1% y leptospirosis 2,4%. Mediana de 16 días del viaje a la consulta; fiebre en 91%; muertes 0,4%. La malaria por falciparum se contrajo sobre todo en África occidental, la fiebre entérica en el subcontinente indio y la leptospirosis en el sudeste asiático.',
      clinica: 'Las que más cumplen la definición de FOD en el viajero son la malaria, la hepatitis A, la fiebre tifoidea y el VIH agudo; muchas causas exóticas (leptospirosis, esquistosomiasis, cisticercosis) se quedan cortas en duración. También hay causas no infecciosas, como la trombosis venosa profunda y la tromboembolia pulmonar.',
      tx_medico: 'Reconocer primero las infecciones que amenazan la vida o que se transmiten: fiebres hemorrágicas virales, leptospirosis, rickettsiosis (tifus), sarampión, fiebre entérica, tuberculosis, influenza, coronavirus graves y bacterias resistentes. Muchas se previenen con vacunas, pero solo 19,7% de los viajeros con una enfermedad prevenible por vacuna había consultado antes de viajar.',
      tx_farmacologico: 'Rickettsiosis: tetraciclinas. Leptospirosis: penicilina o tetraciclinas. Zoonosis virales (dengue, chikungunya, Zika, hantavirus): tratamiento de soporte.',
      algoritmo: [
        'Dónde y cuándo viajó',
        'Primero lo grave o transmisible: malaria, fiebres hemorrágicas, tifus',
        'Malaria, fiebre entérica, leptospirosis, dengue',
        'No olvidar la tromboembolia'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La FOD se estudia muchas veces de forma ambulatoria; se hospitaliza al paciente que lo necesita por su estado. En el hospital, la regla es la misma: en el estable, el diagnóstico va antes que el tratamiento.',
    parametros: [
      'Curva térmica confirmada, con la frecuencia cardíaca',
      'Estado clínico: estable o en deterioro',
      'Neutrófilos y estado inmunitario',
      'Fármacos nuevos y su relación temporal con la fiebre',
      'Pistas nuevas o recién contadas'
    ],
    criterios_uci_general: 'Neutropenia febril, inmunodepresión grave o deterioro clínico rápido: tratamiento empírico de inmediato, sin esperar al diagnóstico. En el neutropénico, antibiótico de amplio espectro tras los cultivos, y antifúngico contra mohos si la fiebre y la neutropenia duran más de 7 días.',
    criterios_tips_general: 'Adulto mayor: las infecciones bajan de puesto, y la arteritis de células gigantes y la polimialgia ganan peso; la biopsia de arteria temporal se decide caso por caso. Viajero: primero lo que amenaza la vida o se transmite. Paciente con anti-TNF: listeriosis, herpes zóster e infecciones granulomatosas. Con rituximab: infecciones por micoplasma y ureaplasma. Con inhibidores de puntos de control: fiebre sin infección por autorreactividad.',
    criterios_trasplante_general: 'Receptor de trasplante de órgano: virus, hiperinfección por Strongyloides, histoplasmosis diseminada, rechazo, enfermedad del suero, EICH y linfohistiocitosis hemofagocítica. Trasplante de progenitores: causas distintas antes del injerto, en el posinjerto temprano y en el tardío. CAR-T: síndrome de liberación de citocinas, con tocilizumab o glucocorticoide si es grave.',
    prevencion: 'Muchas infecciones del viajero se previenen con vacunas y una consulta antes del viaje. Evitar los antibióticos de prueba en el paciente estable previene las resistencias y los diagnósticos que se pierden.'
  }
};

export const compCites = {
  'Fiebre de origen desconocido clásica': {
    definicion: [1, 2], fisiopatologia: [1, 2], epidemiologia: [1, 2, 3, 4], clinica: [1, 2], criterios_dx: [1, 2],
    laboratorio: [1], complementarios: [1, 2], dx_diferencial: [1, 2], tx_medico: [1, 5], tx_farmacologico: [1],
    pronostico: [2]
  },
  'FOD que queda sin diagnóstico': {
    definicion: [1, 4], complementarios: [1], tx_medico: [1], tx_farmacologico: [1, 2], seguimiento_ambulatorio: [1],
    pronostico: [1, 2]
  },
  'FOD de causa infecciosa': {
    definicion: [1, 2, 3], epidemiologia: [1, 2, 3], clinica: [1], criterios_dx: [1], laboratorio: [1],
    complementarios: [1, 2], dx_diferencial: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'FOD de causa neoplásica': {
    definicion: [1, 4], fisiopatologia: [1, 2], clinica: [1, 2], criterios_dx: [1, 2], complementarios: [1, 2],
    tx_farmacologico: [1], pronostico: [2]
  },
  'FOD inflamatoria: autoinmune y autoinflamatoria': {
    definicion: [1, 4], fisiopatologia: [1], epidemiologia: [1, 2, 4], clinica: [1], criterios_dx: [1], laboratorio: [1],
    complementarios: [1], tx_farmacologico: [1]
  },
  'Fiebre por fármacos': {
    definicion: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1],
    tx_medico: [1]
  },
  'Fiebre facticia': {
    definicion: [2], epidemiologia: [2], criterios_dx: [2], dx_diferencial: [2], tx_medico: [1]
  },
  'FOD nosocomial': {
    definicion: [1], epidemiologia: [2], factores_riesgo: [2], clinica: [1, 2], criterios_dx: [2], laboratorio: [1],
    complementarios: [1], dx_diferencial: [1, 2]
  },
  'FOD en el neutropénico y en el trasplantado': {
    definicion: [1, 2], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1, 2],
    pronostico: [1]
  },
  'FOD asociada al VIH': {
    definicion: [1], epidemiologia: [1, 2], clinica: [1], criterios_dx: [2], laboratorio: [1], complementarios: [2]
  },
  'FOD del viajero': {
    definicion: [1], epidemiologia: [1], clinica: [2], tx_medico: [1], tx_farmacologico: [1]
  }
};

export const estigmasTitulo = 'Pistas que dirigen el estudio de una fiebre de origen desconocido';
export const estigmas = [
  { s: 'Fiebre con artralgias o artritis, diarrea y pérdida de peso', p: 'Enfermedad de Whipple', desc: 'La fiebre aparece en 38% de los casos.' },
  { s: 'Consumo de leche o quesos sin pasteurizar', p: 'Brucelosis', desc: 'Malestar, sudoración nocturna, artralgias y dolor lumbar; puede dar espondilitis u orquiepididimitis.' },
  { s: 'Escara de inoculación tras una cacería', p: 'Rickettsiosis', desc: 'Es poco frecuente, pero orienta; el exantema se espera en casi todos los casos. Tetraciclinas.' },
  { s: 'Ferritina de más de 10 000 ng/mL en un adulto joven', p: 'Enfermedad de Still del adulto', desc: 'Característica, aunque los marcadores de inflamación sean inespecíficos.' },
  { s: 'Adulto mayor con una FOD que no se resuelve', p: 'Arteritis de células gigantes o polimialgia reumática', desc: 'Las inflamatorias superan a las infecciones después de los 65 años; biopsia de arteria temporal caso por caso.' },
  { s: 'Eosinofilia, bradicardia relativa o exantema con un fármaco nuevo', p: 'Fiebre por fármacos', desc: 'Un tercio por antibióticos, sobre todo betalactámicos.' },
  { s: 'Más de 41,1 °C sin taquicardia ni variación diurna en una trabajadora de la salud', p: 'Fiebre facticia', desc: 'Medir a la vez la temperatura oral y la rectal.' },
  { s: 'Fiebre tras empezar el TAR en una persona con sida', p: 'Síndrome de reconstitución inmune', desc: 'Casi siempre con criptococo, histoplasma o micobacterias.' }
];

export const escalaRefs = {
  'Definiciones de FOD de Durack y Street (calculadora disponible)': [1, 2],
  'Evaluación escalonada de la FOD (calculadora disponible)': [1],
  'Frecuencia de las causas de FOD': [2, 3, 4],
  'Rendimiento de la imagen en la FOD': [1, 2],
  'Fiebre por fármacos: tiempo hasta la fiebre': [1]
};

export const escalaCalc = {
  'Definiciones de FOD de Durack y Street (calculadora disponible)': 'categoriaFod',
  'Evaluación escalonada de la FOD (calculadora disponible)': 'pasoFod'
};

export const compGroups = [
  { title: 'El síndrome', items: ['Fiebre de origen desconocido clásica', 'FOD que queda sin diagnóstico'] },
  { title: 'Las causas', items: ['FOD de causa infecciosa', 'FOD de causa neoplásica', 'FOD inflamatoria: autoinmune y autoinflamatoria', 'Fiebre por fármacos', 'Fiebre facticia'] },
  { title: 'Poblaciones especiales', items: ['FOD nosocomial', 'FOD en el neutropénico y en el trasplantado', 'FOD asociada al VIH', 'FOD del viajero'] }
];

export const complicacionesIntro = 'Las dos primeras fichas son el síndrome: cómo se define y estudia la FOD clásica, y qué hacer cuando todo sale normal. Las cinco siguientes son los grupos de causas, de la infección a la fiebre facticia. Las cuatro últimas son las poblaciones con definición o estudio propios: el hospitalizado, el neutropénico y el trasplantado, la persona con VIH y el viajero. La endocarditis, la tuberculosis, el VIH, la arteritis de células gigantes, los linfomas y el DRESS tienen sus propios temas; aquí solo cómo llegan como FOD.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo tratar sin esperar',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Trasplante y CAR-T',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La FOD no se estudia con una batería fija sino por pasos: una evaluación mínima para todos, pruebas dirigidas por las pistas y, si nada aparece, una evaluación avanzada con PET-TC. Las pistas llevan al diagnóstico en la mayoría, pero muchas engañan, y el estudio extenso sin pistas da falsos positivos.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y estudio' },
  { id: 'complicaciones', label: 'Causas y poblaciones' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'FIEBRE DE ORIGEN DESCONOCIDO', color: '#8a4b2e', target: 'definicion' },
  branches: [
    { title: 'Definir', sub: 'Durack y Street: clásica, nosocomial, neutropénica, VIH', color: '#3d6470', target: 'clasificacion', leaves: [
      { title: '¿Estable?', sub: 'Sí: diagnóstico antes que tratamiento', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Neutropénico o en deterioro', sub: 'Tratamiento empírico de inmediato', color: '#8c3a34', target: 'complicaciones' }
    ] },
    { title: 'Estudiar por pasos', sub: 'Mínima, dirigida, avanzada', color: '#8a4b2e', target: 'diagnostico', leaves: [
      { title: 'Evaluación mínima', sub: 'Hemocultivos, VIH, ecocardiograma, TC', color: '#8a4b2e', target: 'diagnostico' },
      { title: 'PET-TC con FDG', sub: 'Si no hay diagnóstico', color: '#6b4f7a', target: 'diagnostico' }
    ] },
    { title: 'Cinco grupos de causas', sub: 'Infección, cáncer, inflamatoria, miscelánea, sin diagnóstico', color: '#8a3b5c', target: 'complicaciones', leaves: [
      { title: 'Infección', sub: 'Tuberculosis, endocarditis, abscesos', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Sin diagnóstico', sub: 'Buen pronóstico: vigilar', color: '#4a5a6b', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1], no_invasivos: [1, 2], imagen: [1, 2] };
export const clasificacionCite = [1, 2, 3, 4];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
