// topics/vih-oportunistas/content.js - VIH e infecciones oportunistas. Modulo 122 del bloque X
// (Enfermedades Infecciosas), segun .claude/infectologia-fuentes.md. Cubre el item del temario
// "VIH/SIDA e infecciones oportunistas".
//
// FUENTES, las dos leidas en el PDF de Bibliografia/VII. Enfermedades Infecciosas/Huesped
// inmunocomprometido/. Las dos se revisaron buscando clausulas contra la mineria de texto o el uso
// con IA: ninguna la tiene (las coincidencias de "licensed" son vacunas autorizadas, y las de "TDM",
// monitorizacion de niveles).
//   [1]  HHS, antirretrovirales en adultos y adolescentes, edicion del 27/05/2026. Sus capitulos
//        tienen fecha propia: "What to Start" 12/09/2024, inicio y laboratorio 25/09/2025,
//        resistencias, infeccion aguda, fallo, optimizacion, VHB y tuberculosis 12/09/2024.
//   [2]-[11] NIH/CDC/HIVMA-IDSA, infecciones oportunistas, UN CAPITULO POR REFERENCIA porque cada uno
//        se actualiza por separado: PCP [2] y toxoplasma [3] 16/09/2024, criptococo [4] 01/07/2021
//        (revisado 10/01/2024), tuberculosis [5] 02/05/2024, MAC [6] 15/08/2024, citomegalovirus [7]
//        01/07/2021 (revisado 10/01/2024), candidiasis [8] 16/09/2024, LMP [9] 19/10/2022 (revisado
//        10/01/2024), Tablas 1 y 3 [10] 16/09/2024 y vacunas [11] 07/09/2023 (revisado 10/01/2024),
//        solo por su definicion de VIH avanzado, que aparece como nota del apartado de COVID-19.
//
// PASAJES QUE SOSTIENEN LAS CITAS MAS DELICADAS (frase de la fuente):
//   - VIH avanzado, [11]: "Advanced HIV is defined as people with CD4 count <200 cells/mm3, a history
//     of an AIDS-defining illness without immune reconstitution, or clinical manifestations of
//     symptomatic HIV."
//   - DTG/3TC, [1] Tabla 6a: "except for individuals with HIV RNA >500,000 copies/mL, HBV coinfection,
//     or in whom ART is to be started before the results of HIV genotypic resistance testing for
//     reverse transcriptase or HBV testing are available."
//   - TB y TAR, [1]: "CD4 counts <50 cells/mm3: Initiate ART as soon as possible, but within 2 weeks
//     of starting TB treatment (AI)"; ">=50: within 2 to 8 weeks (AI)"; meningitis: "after TB
//     meningitis is under control and after at least 2 weeks of anti-TB treatment (AIII)".
//   - Criptococo, [4]: "ART initiation generally is deferred for 4 to 6 weeks after antifungal agents
//     are started (AI)"; "Corticosteroids and mannitol have been shown to be ineffective in managing
//     ICP and are not recommended (AIII)".
//   - Citomegalovirus, [7]: "most experts would initiate ART no later than 1 to 2 weeks after starting
//     anti-CMV therapy" (CIII).
//   - MAC, [6]: "ART should be started as soon as possible after the diagnosis of MAC disease,
//     preferably at the same time as initiation of antimycobacterial therapy" (BIII).
//
// DISCREPANCIA DENTRO DE LA GUIA, a proposito resuelta por el capitulo: para REINICIAR el fluconazol
// de mantenimiento, el capitulo de criptococo [4] dice CD4 <=100 (AIII) y la Tabla 3 [10] dice <100.
// Aqui y en la calculadora se usa <=100, el del texto del capitulo, que es el mas prudente.
//
// LO QUE NO SE ESCRIBE PORQUE NO ESTA EN LAS FUENTES: la definicion de SIDA (las dos guias remiten a la
// de vigilancia de los CDC, que no esta en el repo: se usa "VIH avanzado"), las cifras globales de
// prevalencia, las pautas concretas de PrEP (guia de CDC aparte; solo se nombran sus cuatro opciones,
// como hace [1]), la LAM urinaria, el tratamiento de la hepatitis C y el embarazo (guia perinatal).
// Sarcoma de Kaposi: se enlaza a `cancer-cutaneo-no-melanoma`. Las micosis endemicas son del modulo
// 133 y el citomegalovirus y la toxoplasmosis fuera del VIH, del 135.
//
// JERARQUIA DE LAS FICHAS (esquema universal de enfermedad): las CINCO primeras son la infeccion y su
// tratamiento; las NUEVE ultimas, complicaciones: su definicion dice de que dependen. Los campos del
// modal `criterios_tips` y `criterios_trasplante` se usan para el inicio del antirretroviral y para
// la profilaxis (ver modalLabels).
//
// Texto sin acentos en los comentarios; todo el texto visible va acentuado.

export const meta = {
  id: 'vih-oportunistas',
  titulo: 'VIH e Infecciones Oportunistas',
  subtitulo: 'Medicina Interna',
  accent: '#8a3d62'
};

export const definicionText = `<p style="margin:0 0 14px;">La infección por VIH se vigila con dos marcadores: la <strong>carga viral</strong> (ARN del VIH en plasma), que mide la actividad del virus y la respuesta al tratamiento, y el <strong>recuento de linfocitos CD4</strong>, el indicador de laboratorio más importante de la función inmunitaria. La guía de oportunistas, en su capítulo de vacunas, llama <strong>VIH avanzado</strong> a un recuento de CD4 por debajo de 200/mm³, al antecedente de una enfermedad definitoria de SIDA sin reconstitución inmune o a las manifestaciones de un VIH sintomático. La tuberculosis puede aparecer con cualquier recuento; la mayoría de las oportunistas del sistema nervioso central se previenen manteniendo los CD4 por encima de 100 a 200.</p>
<p style="margin:0 0 14px;">El <strong>tratamiento antirretroviral está recomendado para toda persona con VIH</strong>, sea cual sea su CD4, para reducir la morbimortalidad (AI) y evitar la transmisión (AI), y debe empezarse <strong>de inmediato o lo antes posible</strong> tras el diagnóstico (AII). Mantener la carga viral por debajo de 200 copias/mL con tratamiento evita la transmisión sexual: indetectable es intransmisible (AII). Las grandes excepciones al inicio inmediato las marcan dos oportunistas del sistema nervioso central, la meningitis criptocócica y la tuberculosa, por el riesgo de reconstitución inmune grave.</p>
<p style="margin:0 0 14px;">Junto al tratamiento, el recuento de CD4 decide tres cosas que no esperan: qué <strong>profilaxis primaria</strong> hace falta, cuándo <strong>buscar</strong> una infección aunque no dé síntomas, como el antígeno criptocócico con 100 CD4 o menos, y cuándo se puede <strong>suspender</strong> una profilaxis porque el sistema inmunitario se ha recuperado.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1, p. 34 (CD4, el indicador más importante); 5 (tuberculosis con cualquier recuento); 11 (VIH avanzado).
export const definicionCite = [1, 5, 11];
export const bibliografia = [
  'Panel on Antiretroviral Guidelines for Adults and Adolescents. Guidelines for the Use of Antiretroviral Agents in Adults and Adolescents With HIV. Department of Health and Human Services. Updated May 27, 2026. https://clinicalinfo.hiv.gov/',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Pneumocystis pneumonia. NIH, CDC, HIVMA/IDSA. Updated September 16, 2024. https://clinicalinfo.hiv.gov/',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Toxoplasma gondii encephalitis. NIH, CDC, HIVMA/IDSA. Updated September 16, 2024. https://clinicalinfo.hiv.gov/',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Cryptococcosis. NIH, CDC, HIVMA/IDSA. Updated July 1, 2021 (reviewed January 10, 2024). https://clinicalinfo.hiv.gov/',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Mycobacterium tuberculosis infection and disease. NIH, CDC, HIVMA/IDSA. Updated May 2, 2024. https://clinicalinfo.hiv.gov/',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Disseminated Mycobacterium avium complex disease. NIH, CDC, HIVMA/IDSA. Updated August 15, 2024. https://clinicalinfo.hiv.gov/',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Cytomegalovirus disease. NIH, CDC, HIVMA/IDSA. Updated July 1, 2021 (reviewed January 10, 2024). https://clinicalinfo.hiv.gov/',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Candidiasis (mucocutaneous). NIH, CDC, HIVMA/IDSA. Updated September 16, 2024. https://clinicalinfo.hiv.gov/',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Progressive multifocal leukoencephalopathy/JC virus infection. NIH, CDC, HIVMA/IDSA. Updated October 19, 2022 (reviewed January 10, 2024). https://clinicalinfo.hiv.gov/',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Table 1. Chemoprophylaxis to prevent first episode of opportunistic disease, and Table 3. Indications for discontinuing and restarting secondary prophylaxis or chronic maintenance. NIH, CDC, HIVMA/IDSA. Updated September 16, 2024. https://clinicalinfo.hiv.gov/',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Immunizations for preventable diseases in adults and adolescents with HIV. NIH, CDC, HIVMA/IDSA. Updated September 7, 2023 (reviewed January 10, 2024). https://clinicalinfo.hiv.gov/'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Infección aguda: un síndrome vírico que engaña',
      tituloB: 'Enfermedad avanzada: la oportunista como carta de presentación',
      compensada: 'La infección aguda puede dar fiebre, adenopatías, faringitis, exantema, mialgias o artralgias, o no dar nada, y se confunde con la gripe, la COVID-19 o la mononucleosis. Hay que pensar en ella ante un cuadro compatible o ante una exposición de riesgo reciente aunque no haya síntomas, y con un umbral bajo aunque la persona no refiera riesgos. Se llama infección temprana a la aguda o a la reciente, de 6 meses o menos. La carga viral suele ser muy alta, a menudo por encima de 100 000 copias/mL, aunque en las primeras semanas puede ser inferior a 200.',
      descompensada: 'Con inmunodepresión avanzada la infección se presenta a menudo por sus oportunistas: disnea y tos seca de instauración subaguda en la neumocistosis; cefalea y déficit focal en la toxoplasmosis; cefalea y fiebre de semanas, a veces sin rigidez de nuca, en la meningitis criptocócica; fiebre, sudores y pérdida de peso en la tuberculosis o el complejo Mycobacterium avium; déficit neurológico progresivo sin fiebre en la leucoencefalopatía multifocal progresiva; y muguet o dolor al tragar en la candidiasis. La mayoría de los casos de neumocistosis ocurre hoy en quien no sabe que tiene VIH o no sigue cuidados.'
    },
    laboratorio: [
      { prueba: 'Prueba combinada de antígeno p24 y anticuerpos', utilidad: 'Es el algoritmo inicial recomendado porque detecta mejor la infección aguda. Una muestra reactiva se confirma con un inmunoensayo que distingue VIH-1 de VIH-2; si este es negativo o indeterminado, se pide ARN del VIH.' },
      { prueba: 'ARN del VIH (carga viral)', utilidad: 'En todos al entrar en seguimiento (AI). Con ARN indetectable, un cribado reactivo con anticuerpos negativos era un falso positivo; con ARN detectable, la infección aguda es muy probable. Si la sospecha es alta, pedirla aunque el cribado combinado sea negativo.' },
      { prueba: 'Recuento de CD4', utilidad: 'En todos al entrar en seguimiento (AI): decide las profilaxis y la urgencia del tratamiento, aunque este se indica con cualquier cifra. Un cambio significativo entre dos recuentos es de alrededor del 30%, o de 3 puntos en el porcentaje.' },
      { prueba: 'Genotipo de resistencias', utilidad: 'Al entrar en seguimiento (AII), con transcriptasa inversa y proteasa; añadir integrasa si se sospecha resistencia transmitida a los inhibidores de la integrasa o hubo cabotegravir de acción prolongada como profilaxis preexposición. No retrasa el inicio del tratamiento.' },
      { prueba: 'HLA-B*5701', utilidad: 'Antes de usar abacavir (AI): quien es positivo no debe recibirlo, por el riesgo de hipersensibilidad.' },
      { prueba: 'Serologías de hepatitis A, B y C', utilidad: 'En toda persona con VIH (AIII). La hepatitis B condiciona el régimen; con HBsAg positivo se mide el ADN del VHB de forma cuantitativa antes de empezar o cambiar el tratamiento (AIII).' },
      { prueba: 'Analítica basal', utilidad: 'Hemograma, glucosa, urea y creatinina, enzimas hepáticas y bilirrubina y orina (AIII), y lípidos. Cribado de infecciones de transmisión sexual en la primera visita, sin que haya que esperar el resultado para tratar.' }
    ],
    no_invasivos: [
      { metodo: 'Antígeno criptocócico en suero', interpretacion: 'Cribado en el VIH recién diagnosticado sin signos de meningitis con CD4 de 100 o menos, sobre todo de 50 o menos (AII). Un resultado positivo obliga a estudiar el líquido cefalorraquídeo (BIII), en especial con un título de 1:160 o más (AII).', cutoff: 'CD4 ≤100/mm³' },
      { metodo: 'IgG frente a Toxoplasma', interpretacion: 'Con CD4 por debajo de 200, medirla pronto tras el diagnóstico para detectar infección latente (BIII). Decide la profilaxis primaria.', cutoff: 'CD4 <200/mm³' },
      { metodo: 'Tuberculina o IGRA', interpretacion: 'Positiva con 5 mm o más de induración o con IGRA positivo, sin importar la BCG: descartada la enfermedad activa y sin tratamiento previo, se trata la infección latente (AI).', cutoff: '≥5 mm' },
      { metodo: 'Tropismo del correceptor', interpretacion: 'Antes de usar un antagonista de CCR5 (AI); también si se fracasa con uno (BIII).', cutoff: 'No aplica' }
    ],
    imagen: [
      { modalidad: 'Radiografía y TC de tórax', hallazgos: 'En la neumocistosis, infiltrado intersticial difuso, bilateral y simétrico en vidrio deslustrado desde los hilios, aunque la radiografía puede ser normal al principio; una TC normal la hace muy improbable. Un neumotórax espontáneo obliga a sospecharla. La cavitación y el derrame son raros y orientan a otra cosa o a un segundo proceso.' },
      { modalidad: 'Imagen torácica ante sospecha de tuberculosis', hallazgos: 'Siempre, aun sin síntomas respiratorios. Con CD4 por encima de 200 se parece a la tuberculosis habitual, con infiltrados en lóbulos superiores; por debajo, no respeta ese patrón, la cavitación es rara y la radiografía puede ser normal con cultivo positivo.' },
      { modalidad: 'TC o resonancia cerebral con contraste', hallazgos: 'Toxoplasmosis: varias lesiones que captan en anillo, con predilección por los ganglios basales, edema y efecto de masa. La resonancia es más sensible que la TC. En la leucoencefalopatía multifocal progresiva, en cambio, las lesiones son de sustancia blanca, sin efecto de masa y casi siempre sin captación.' },
      { modalidad: 'Oftalmoscopia con pupila dilatada', hallazgos: 'Por un oftalmólogo con experiencia: la retinitis por citomegalovirus da lesiones algodonosas amarillo-blanquecinas con o sin hemorragia y satélites puntiformes en el borde.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'En el VIH las "escalas" son sobre todo <strong>umbrales de CD4 y de carga viral</strong> que contestan preguntas concretas: ¿está avanzado?, ¿ha respondido el tratamiento?, ¿qué profilaxis toca y cuándo se puede quitar?, ¿cuándo empiezo el antirretroviral si hay una oportunista?, ¿qué régimen puedo usar? y, en la neumocistosis, ¿hacen falta corticoides? Cada recomendación lleva su grado: la letra mide la fuerza (A fuerte, B moderada, C débil) y el número la evidencia (I ensayos aleatorizados, II estudios no aleatorizados o cohortes, III opinión de expertos).',
    escalas: [
      { nombre: 'Cómo se leen los grados de recomendación', componentes: 'Fuerza de la recomendación y calidad de la evidencia.', formula: 'Letra (A, B, C) y número romano (I, II, III).', interpretacion: 'A: recomendación FUERTE. B: MODERADA. C: DÉBIL u opcional. I: datos de ensayos aleatorizados. II: ensayos no aleatorizados bien diseñados o cohortes con resultados clínicos a largo plazo. III: opinión de expertos. Así, AI es la más sólida y CIII la más débil.' },
      { nombre: 'VIH avanzado', componentes: 'CD4, antecedente de enfermedad definitoria y síntomas.', formula: 'Basta uno de los tres criterios.', interpretacion: 'CD4 por debajo de 200/mm³; O antecedente de una enfermedad definitoria de SIDA sin reconstitución inmune; O manifestaciones clínicas de VIH sintomático. La guía añade que, a efectos de la vacuna frente a la COVID-19, las personas con VIH avanzado o sin tratar se consideran inmunodeprimidas de forma moderada o grave.' },
      { nombre: 'Respuesta virológica: las seis definiciones', componentes: 'Carga viral en el tiempo.', formula: 'El umbral de fallo es de 200 copias/mL.', interpretacion: 'SUPRESIÓN: carga confirmada por debajo del límite de detección. FALLO VIROLÓGICO: no lograr o no mantener menos de 200 copias/mL. RESPUESTA INCOMPLETA: dos cargas seguidas de 200 o más tras 24 semanas de tratamiento sin haber suprimido nunca. REBROTE: carga confirmada de 200 o más después de haber suprimido. BLIP: un valor detectable aislado que vuelve solo a la supresión, y no suele predecir fallo. VIREMIA DE BAJO NIVEL: detectable y confirmada, pero por debajo de 200. Un cambio relevante de carga viral es de al menos el triple (0,5 log10).' },
      { nombre: 'Frecuencia de carga viral y CD4', componentes: 'Momento del tratamiento, CD4 y supresión.', formula: 'Carga al inicio y a las 4 a 8 semanas; después según estabilidad.', interpretacion: 'CARGA VIRAL: al empezar (AI) y a las 4 a 8 semanas (AIII), repetida cada 4 a 8 semanas hasta que sea indetectable (BIII); estable y suprimida, cada 3 a 4 meses (AIII), alargable a 6 si lleva más de un año suprimida, es adherente y está estable (AIII). CD4: con menos de 300 antes de tratar, repetir a los 3 meses (AIII) y cada 3 a 4 meses los 1 a 2 primeros años (BII); con 300 o más y carga suprimida, cada 6 meses (BIII), y pasados 1 a 2 años puede ser opcional (BIII). Respuesta habitual: subir de 50 a 150 CD4 el primer año.' },
      { nombre: 'Régimen antirretroviral inicial (calculadora disponible)', componentes: 'Cabotegravir previo, carga viral, hepatitis B, genotipo y HLA-B*5701.', formula: 'Un inhibidor de la integrasa de segunda generación con uno o dos análogos de nucleósidos.', interpretacion: 'Sin cabotegravir de acción prolongada previo, para la mayoría: bictegravir/tenofovir alafenamida/emtricitabina (AI), o dolutegravir con tenofovir (alafenamida o disoproxilo) y emtricitabina o lamivudina (AI), o dolutegravir/lamivudina (AI). Esta pareja doble NO se usa con carga por encima de 500 000, con hepatitis B, ni si se empieza sin el genotipo de transcriptasa inversa o la serología de hepatitis B. Con cabotegravir previo, genotipo de integrasa antes, y si no se puede esperar, darunavir potenciado con dos análogos (AIII).' },
      { nombre: 'Profilaxis primaria por CD4 (calculadora disponible)', componentes: 'CD4, carga viral, serología de toxoplasma, tuberculosis latente y exposiciones.', formula: 'Cada oportunista tiene su umbral.', interpretacion: 'PNEUMOCYSTIS: CD4 de 100 a 200 con carga detectable (AI) o menos de 100 con cualquier carga (AIII); cotrimoxazol (AI). TOXOPLASMA: IgG positiva y CD4 por debajo de 100 (AII); cotrimoxazol de doble dosis diario (AII). MAC: CD4 por debajo de 50 sin tratamiento o con viremia o sin régimen supresor posible (AI); NO si se empieza el antirretroviral de inmediato (AII). TUBERCULOSIS LATENTE: prueba positiva (AI) o contacto estrecho sea cual sea la prueba y el CD4 (AII). Criptococo: sin antígeno positivo no hay profilaxis primaria en Estados Unidos (BII); lo que se hace es cribar. Candida: no de rutina (AIII).' },
      { nombre: 'Suspender y reiniciar la profilaxis (calculadora disponible)', componentes: 'CD4, meses por encima del umbral, carga viral y tratamiento completado.', formula: 'Se suspende por reconstitución inmune sostenida y se reinicia si el CD4 vuelve a caer.', interpretacion: 'PNEUMOCYSTIS: suspender con CD4 de 200 o más durante al menos 3 meses (primaria AI, secundaria AII), o plantearlo con 100 a 200 y carga indetectable de 3 a 6 meses (BII). TOXOPLASMA primaria: más de 200 durante más de 3 meses con carga indetectable (AI). TOXOPLASMA secundaria: tratamiento completado, sin síntomas y más de 200 durante más de 6 meses (BI); reiniciar por debajo de 200 (AIII). CRIPTOCOCO: al menos un año de antifúngico, sin síntomas, CD4 de 100 o más y carga suprimida (BII). MAC: 12 meses de tratamiento, sin signos y más de 100 CD4 al menos 6 meses (AI). Retinitis por citomegalovirus: 3 a 6 meses de tratamiento, lesiones inactivas y más de 100 CD4 de 3 a 6 meses (AII), con el oftalmólogo.' },
      { nombre: 'Cuándo empezar el antirretroviral con una oportunista (calculadora disponible)', componentes: 'Qué oportunista, localización y CD4.', formula: 'Casi siempre pronto; las excepciones son las meningitis.', interpretacion: 'PCP: en 2 semanas (AI). TUBERCULOSIS no meníngea: con CD4 por debajo de 50, en las 2 primeras semanas (AI); con 50 o más, de 2 a 8 semanas (AI). MENINGITIS TUBERCULOSA: con la meningitis controlada y al menos 2 semanas de antituberculosos (AIII). MENINGITIS CRIPTOCÓCICA: diferir 4 a 6 semanas (AI); criptococosis fuera del SNC, esperar 2 semanas (BIII). CITOMEGALOVIRUS: como tarde 1 a 2 semanas tras empezar su tratamiento (CIII). MAC: lo antes posible (BIII). LEUCOENCEFALOPATÍA MULTIFOCAL PROGRESIVA: de inmediato (AII). TOXOPLASMA: sin datos; muchos lo inician en 2 a 3 semanas.' },
      { nombre: 'Gravedad de la neumocistosis y corticoides (calculadora disponible)', componentes: 'PaO₂ con aire ambiente y gradiente alveoloarterial.', formula: 'Leve, moderada o grave según el gradiente; corticoides con PaO₂ <70 o gradiente ≥35.', interpretacion: 'LEVE: PaO₂ de 70 o más o gradiente por debajo de 35 mmHg. MODERADA: gradiente de 35 a menos de 45. GRAVE: gradiente de 45 o más. CORTICOIDES (AI) en la moderada o grave: PaO₂ por debajo de 70 con aire ambiente o gradiente de 35 o más, cuanto antes y a ser posible en las primeras 72 horas del tratamiento.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Infección por VIH: diagnóstico y evaluación inicial',
      color: '#8a3d62',
      definicion: 'Infección por el VIH, que se vigila con la carga viral plasmática y el recuento de CD4. La evaluación inicial confirma el diagnóstico, recoge los datos de partida, valora la disposición y las barreras para el tratamiento y lo inicia de acuerdo con las guías.',
      fisiopatologia: 'La carga viral antes del tratamiento y la magnitud de su descenso predicen la progresión, y un CD4 bajo antes de tratar es el predictor más fuerte de progresión y muerte. La magnitud de la recuperación de CD4 depende del recuento al empezar: parte de quienes empiezan con menos de 350 no llega a 500 ni tras años de tratamiento y vive menos que quien empezó con cifras mayores.',
      epidemiologia: 'Muchos diagnósticos llegan tarde, sobre todo en quien se inyecta drogas, en zonas rurales y en personas mayores, y muchas personas pasan por el sistema sanitario años antes del diagnóstico sin que se les ofrezca la prueba. El cribado universal con opción de rechazo está recomendado en las edades de 13 a 64 años (CDC) o de 15 a 65 años y en toda gestación (USPSTF).',
      factores_riesgo: [
        'Actividades recientes de riesgo de adquirir el VIH, aunque la persona no siempre las declare o las perciba',
        'Presentación tardía: uso de drogas inyectadas, medio rural, edad avanzada'
      ],
      clinica: 'Desde asintomático hasta enfermedad avanzada con oportunistas. La evaluación incluye historia y exploración completas, consumo de sustancias, salud mental, comorbilidades, situación social y económica y cualquier uso previo de antirretrovirales como prevención.',
      criterios_dx: 'Confirmar la infección antes de tratar. Prueba combinada de antígeno y anticuerpos (AI) si no hay diagnóstico previo documentado o la carga está bajo el límite de detección; si es reactiva, inmunoensayo que diferencie VIH-1 y VIH-2 y, si este es negativo o indeterminado, ARN del VIH. Una carga detectable con anticuerpos negativos o indeterminados es compatible con infección aguda.',
      laboratorio: 'Carga viral (AI) y CD4 (AI); hemograma, bioquímica con glucosa, urea y creatinina, enzimas hepáticas, bilirrubina y orina, y serologías de hepatitis A, B y C (AIII); lípidos; genotipo de resistencias (AII); HLA-B*5701 si se piensa usar abacavir (AI). No se recomienda medir otras subpoblaciones linfocitarias (BIII).',
      imagen: 'Según los síntomas. La guía de antirretrovirales remite el cribado de oportunistas, de infecciones de transmisión sexual y de cáncer a la guía de atención primaria del VIH y a la de oportunistas.',
      complementarios: 'Antígeno criptocócico con CD4 de 100 o menos (AII), IgG de Toxoplasma con CD4 por debajo de 200 (BIII), estudio de tuberculosis latente y de infecciones de transmisión sexual, y prueba de embarazo si procede. Revisar el historial de vacunación completo.',
      dx_diferencial: 'La infección aguda imita la gripe, la COVID-19 y la mononucleosis. En quien toma o ha tomado profilaxis preexposición los resultados pueden ser ambiguos.',
      tx_medico: 'Educación sobre los beneficios, la necesidad de por vida y la adherencia (AIII); identificar y resolver las barreras a la atención. Explicar que con menos de 200 copias/mL no hay transmisión sexual (AII). Reducción de riesgos y comunicación a las parejas.',
      tx_farmacologico: 'Antirretrovirales para TODOS (AI), de inmediato o lo antes posible (AII), con los regímenes de la ficha de tratamiento inicial. No hace falta esperar la carga viral, el CD4 ni el genotipo; si no se conoce la hepatitis B, se elige un régimen activo contra ella. En el ingreso hospitalario, iniciarlo antes del alta siempre que sea posible (BIII).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No por el VIH en sí: lo decide la gravedad de la oportunista o del cuadro agudo.',
      criterios_tips: 'Inmediato o lo antes posible tras el diagnóstico (AII). Las excepciones son la meningitis criptocócica y la tuberculosa (ver sus fichas).',
      criterios_trasplante: 'El CD4 decide las profilaxis primarias (ver la calculadora). Vacunas: ver el capítulo de inmunizaciones de la guía de oportunistas.',
      seguimiento_hospitalario: 'Si se inicia el tratamiento ingresado, asegurar el suministro hasta la primera consulta.',
      seguimiento_ambulatorio: 'Carga viral a las 4 a 8 semanas del inicio (AIII) y luego cada 4 a 8 semanas hasta indetectable (BIII); estable, cada 3 a 4 meses, alargable a 6 tras un año de supresión (AIII). CD4 según la cifra de partida. Valorar la adherencia y el cribado de infecciones de transmisión sexual en cada visita.',
      pronostico: 'La supresión viral duradera reduce las complicaciones definitorias de SIDA y las demás del VIH, mejora la inmunidad y permite una esperanza de vida cercana a la de quien no tiene VIH.',
      algoritmo: [
        'Cribado reactivo de antígeno y anticuerpos',
        'Confirmar con el inmunoensayo diferencial y, si hace falta, ARN del VIH',
        'Carga viral, CD4, genotipo, hepatitis, analítica y HLA-B*5701 si se piensa en abacavir',
        'Buscar oportunistas según el CD4',
        'Empezar el antirretroviral cuanto antes, salvo meningitis criptocócica o tuberculosa',
        'Carga viral a las 4 a 8 semanas'
      ]
    },
    {
      nombre: 'Infección aguda y reciente por VIH',
      color: '#7a4a8c',
      definicion: 'Infección temprana: la aguda, poco después de la transmisión, con viremia y habitualmente sin anticuerpos todavía, o la reciente, hasta 6 meses desde que los anticuerpos se hacen detectables.',
      fisiopatologia: 'La viremia precede a los anticuerpos: por eso la detectan el ARN o el antígeno p24 antes que la serología. El antígeno p24 puede no positivizarse aún con cargas por debajo de unas 20 000 a 30 000 copias/mL. Es un periodo de alta infectividad.',
      epidemiologia: 'En personas atendidas en urgencias con síndrome gripal se detectó infección aguda en alrededor del 1%, y en 1,2% de quienes consultaron por una posible mononucleosis con anticuerpos heterófilos negativos.',
      factores_riesgo: [
        'Exposición de riesgo reciente, declarada o no',
        'Cuadro compatible con mononucleosis con anticuerpos heterófilos negativos'
      ],
      clinica: 'Fiebre, adenopatías, faringitis, exantema, mialgias, artralgias y otros síntomas inespecíficos; también puede ser asintomática o leve.',
      criterios_dx: 'Algoritmo con antígeno p24 y anticuerpos. Antígeno o ARN positivo con anticuerpos negativos o indeterminados indica infección aguda probable. Con sospecha alta, ARN aunque el cribado sea negativo. Un ARN bajo (incluso por debajo de 200) con anticuerpos negativos se repite en una muestra nueva. Confirmar con un ARN repetido o con la seroconversión.',
      laboratorio: 'Muestra para genotipo de transcriptasa inversa y proteasa antes de tratar (AIII); integrasa si hubo cabotegravir de acción prolongada como profilaxis preexposición, si se sospecha resistencia transmitida o si se diagnostica tras una profilaxis posexposición con inhibidor de la integrasa (AIII). Carga viral, CD4 y toxicidad como en la infección crónica (AII). Prueba de embarazo antes de empezar (AIII).',
      imagen: 'No aplica.',
      complementarios: 'La misma evaluación basal que en la infección crónica, incluida la hepatitis B.',
      dx_diferencial: 'Gripe, COVID-19, mononucleosis infecciosa y otros síndromes víricos.',
      tx_medico: 'Informar de la importancia de la adherencia desde el primer día (AIII). El tratamiento precoz aporta beneficios inmunológicos y reduce la transmisión en un periodo muy contagioso.',
      tx_farmacologico: 'Tratar a todos (AI), cuanto antes (AII), sin esperar al genotipo. Sin cabotegravir previo: bictegravir/tenofovir alafenamida/emtricitabina, o dolutegravir con tenofovir (alafenamida o disoproxilo) y emtricitabina o lamivudina (AIII). Con cabotegravir previo como profilaxis: darunavir potenciado con cobicistat o ritonavir más tenofovir y emtricitabina o lamivudina mientras llega el genotipo (AIII), y no un inhibidor de la integrasa de forma empírica (AIII). En quien toma profilaxis preexposición con ARN de 200 o más, tratamiento completo ya, mientras se confirma (AIII).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Lo antes posible; ajustar el régimen cuando lleguen las resistencias (AII).',
      criterios_trasplante: 'Prevención en la pareja y en el propio paciente: hasta confirmar la supresión, mantener otra medida de prevención.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Carga viral, CD4 y efectos adversos como en la infección crónica (AII).',
      pronostico: 'Los objetivos son indetectabilidad (AI), no transmitir (AI) y conservar la función inmunitaria (AIII).',
      algoritmo: [
        'Sospechar ante síndrome vírico compatible o exposición reciente',
        'Antígeno y anticuerpos; con sospecha alta, ARN aunque sea negativo',
        'Genotipo antes de tratar, sin esperar el resultado',
        '¿Cabotegravir previo? Darunavir potenciado; si no, esquema con bictegravir o dolutegravir',
        'Confirmar con ARN repetido o seroconversión'
      ]
    },
    {
      nombre: 'Tratamiento antirretroviral inicial',
      color: '#2e6b6b',
      definicion: 'Combinación de antirretrovirales para alcanzar y mantener una carga viral indetectable. Hay más de 30 fármacos autorizados en nueve clases: análogos y no análogos de nucleósidos de la transcriptasa inversa, inhibidores de la proteasa y de la integrasa, un inhibidor de la fusión, un antagonista de CCR5, un inhibidor de posunión al CD4, un inhibidor de la unión a gp120 y un inhibidor de la cápside; el ritonavir y el cobicistat se usan como potenciadores.',
      fisiopatologia: 'Reducir la replicación por debajo del nivel en que pueden seleccionarse resistencias. Quien es adherente y no tiene resistencias suele suprimir en 8 a 12 semanas.',
      epidemiologia: 'Dos grandes ensayos publicados en 2015 mostraron menos morbimortalidad al tratar de inmediato incluso con más de 500 CD4.',
      factores_riesgo: [
        'Carga viral basal alta: algunos regímenes responden peor',
        'Resistencia transmitida o uso previo de antirretrovirales como prevención',
        'Interacciones, comorbilidades, número de comprimidos, coste y acceso'
      ],
      clinica: 'La elección es individual: eficacia, efectos adversos, comprimidos, pauta, interacciones, coste, resistencias y comorbilidad.',
      criterios_dx: 'Indicado en toda persona con VIH (AI). Prueba de embarazo en la mujer en edad fértil; en la gestación, seguir la guía perinatal.',
      laboratorio: 'Genotipo (AII), hepatitis B y C, HLA-B*5701 antes de abacavir (AI) y función renal y hepática. No hace falta tener los resultados para empezar, salvo para elegir dolutegravir/lamivudina o abacavir.',
      imagen: 'No aplica.',
      complementarios: 'Antes de un régimen sin análogos o con pocos análogos, serología de hepatitis B si no se sabe que la tiene.',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Adherencia desde el principio y en cada visita (AIII).',
      tx_farmacologico: 'Para la mayoría sin cabotegravir previo: bictegravir/tenofovir alafenamida/emtricitabina (AI); dolutegravir más tenofovir (alafenamida o disoproxilo) con emtricitabina o lamivudina (AI); o dolutegravir/lamivudina (AI), salvo carga de más de 500 000, hepatitis B o inicio sin el genotipo de transcriptasa inversa o la serología de hepatitis B. Tras cabotegravir como profilaxis y sin genotipo: darunavir potenciado con dos análogos (AIII). Alternativas en escenarios concretos: dolutegravir/abacavir/lamivudina si HLA-B*5701 negativo (BI), evitándolo con alto riesgo cardiovascular y sin usarlo en hepatitis B sin un fármaco activo contra ella; o inhibidor de la proteasa potenciado con dos análogos (BI) para evitar la integrasa. El cobicistat se evita en el embarazo. El tenofovir alafenamida tiene menos toxicidad renal y ósea; el disoproxilo baja más los lípidos.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'De inmediato o lo antes posible tras el diagnóstico (AII). Con una oportunista activa, ver la calculadora: las excepciones son las meningitis criptocócica y tuberculosa. Con las rifamicinas hay interacciones importantes (ver la ficha de tuberculosis).',
      criterios_trasplante: 'El tratamiento también es prevención: con menos de 200 copias/mL no se transmite por vía sexual (AII).',
      seguimiento_hospitalario: 'En el paciente crítico, formulaciones que se puedan triturar, absorción imprevisible e interacciones.',
      seguimiento_ambulatorio: 'Carga viral al empezar (AI), a las 4 a 8 semanas (AIII) y cada 4 a 8 semanas hasta indetectable (BIII). Tras un cambio por toxicidad o simplificación, carga a las 4 a 8 semanas (AIII).',
      pronostico: 'Con supresión mantenida, la esperanza de vida se acerca a la de la población sin VIH.',
      algoritmo: [
        '¿Usó cabotegravir de acción prolongada como profilaxis? Genotipo de integrasa; sin él, darunavir potenciado',
        'Si no, bictegravir o dolutegravir con dos análogos, o dolutegravir/lamivudina',
        'Quitar la pareja doble si carga >500 000, hepatitis B o faltan genotipo o serología',
        'Antes de abacavir, HLA-B*5701',
        'Revisar interacciones, sobre todo con rifamicinas'
      ]
    },
    {
      nombre: 'Fallo virológico y cambio de tratamiento',
      color: '#8c5a2e',
      definicion: 'Fallo virológico: no lograr o no mantener la carga viral por debajo de 200 copias/mL. Esta ficha cubre también el cambio de régimen en quien sí está suprimido y la mala recuperación de CD4 con carga suprimida.',
      fisiopatologia: 'No parece que se seleccionen resistencias con una carga mantenida por debajo del límite de detección. El fallo nace de factores del virus (resistencias transmitidas o adquiridas, fallos previos, carga basal alta), del régimen (farmacocinética insuficiente, baja barrera, poca potencia, comida, interacciones, efectos adversos) y del paciente, con la adherencia en primer lugar.',
      epidemiologia: 'Un blip aislado no suele predecir fallo. Los datos sobre la viremia mantenida por debajo de 200 son contradictorios.',
      factores_riesgo: [
        'Adherencia insuficiente',
        'Resistencia previa o transmitida y regímenes anteriores subóptimos',
        'Interacciones con otros fármacos o con alimentos',
        'Carga viral basal superior a 100 000 con algunos regímenes'
      ],
      clinica: 'Suele ser un hallazgo de laboratorio. La evaluación repasa adherencia, interacciones con fármacos y comida, tolerancia, la evolución de carga y CD4, la historia de antirretrovirales y todos los genotipos previos.',
      criterios_dx: 'Carga confirmada de 200 o más: rebrote tras suprimir, o respuesta incompleta si en 24 semanas nunca se suprimió. Distinguir el blip (aislado, vuelve a suprimirse) y la viremia de bajo nivel (confirmada pero menor de 200).',
      laboratorio: 'Genotipo mientras el paciente sigue con el régimen que falla (AI) o en las 4 semanas tras suspender uno no inyectable de acción prolongada (AII); pasado ese plazo puede orientar pero perder mutaciones (CIII). Tras cabotegravir y rilpivirina inyectables, genotipo con integrasa sin importar el tiempo (AIII). Indicado con carga de más de 200 (AI con más de 1000; AIII de 501 a 1000; CIII de 201 a 500). Genotipo preferido; añadir fenotipo ante resistencias complejas (BIII).',
      imagen: 'No aplica.',
      complementarios: 'Tropismo si se va a usar un antagonista de CCR5 (AI) o si se fracasa con uno (BIII). Revisar todos los genotipos previos para el nuevo régimen (AIII).',
      dx_diferencial: 'Blip (una cifra detectable aislada que vuelve a suprimirse y no suele predecir fallo) y viremia de bajo nivel (confirmada pero menor de 200) frente al fallo confirmado. En el fallo hay que distinguir la causa (adherencia, resistencia, farmacocinética o interacciones), porque cambia el tratamiento siguiente.',
      tx_medico: 'Apoyo continuo a la adherencia antes y después de cada cambio. La consulta con un experto es a menudo clave.',
      tx_farmacologico: 'Objetivo: volver a suprimir (AI). Nuevo régimen con dos fármacos plenamente activos si al menos uno tiene alta barrera (inhibidor de la integrasa de segunda generación o proteasa potenciada) (AI); vale dolutegravir más darunavir potenciado sin análogos si los dos están activos (AI). Sin un fármaco activo de alta barrera, buscar tres activos (AI). No añadir un solo fármaco a un régimen que falla (BII). En el suprimido que cambia: revisar toda la historia y los genotipos (AI); sin resistencias ni fallos, casi cualquier régimen eficaz de inicio (AI); no usar monoterapia con proteasa potenciada ni con integrasa (AI). Con hepatitis B, mantener un fármaco activo y de alta barrera (AII).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Si no se puede suprimir, seguir con tratamiento que conserve los CD4 y las opciones futuras (AI); no interrumpirlo.',
      criterios_trasplante: 'Con 200 copias o más, añadir otra medida de prevención de la transmisión sexual hasta volver a suprimir (AIII).',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Carga antes del cambio y a las 4 a 8 semanas (AIII). Tras un cambio en el suprimido, vigilar de cerca los primeros 3 meses (AIII). Mala recuperación de CD4 con carga suprimida: no intensificar (AI), no cambiar fármacos solo por eso (AII), no usar interleucina 2 (AI); centrarse en prevención y comorbilidades.',
      pronostico: 'La mala recuperación de CD4 se asocia a más morbimortalidad, definitoria o no de SIDA, aunque la carga esté suprimida.',
      algoritmo: [
        'Carga ≥200: confirmar y buscar adherencia e interacciones',
        'Genotipo con el régimen puesto o antes de 4 semanas de suspenderlo',
        'Reunir todos los genotipos y la historia de fármacos',
        'Dos activos con al menos uno de alta barrera; nunca sumar uno solo',
        'Carga a las 4 a 8 semanas'
      ]
    },
    {
      nombre: 'Coinfección por hepatitis B',
      color: '#6b4a2e',
      definicion: 'Infección crónica por VHB, definida por HBsAg positivo, en la persona con VIH. Condiciona el régimen antirretroviral y su cambio.',
      fisiopatologia: 'Tenofovir (alafenamida o disoproxilo), emtricitabina y lamivudina actúan contra los dos virus. Retirar los fármacos activos contra el VHB puede causar una reactivación con daño hepatocelular grave.',
      epidemiologia: 'En Estados Unidos, del 5 al 15% de las personas con VIH tienen además hepatitis B crónica.',
      factores_riesgo: [
        'HBsAg positivo',
        'Exposición previa (anti-core positivo con HBsAg negativo) al retirar fármacos activos'
      ],
      clinica: 'La de la hepatitis B crónica, que con VIH progresa más deprisa a cirrosis, enfermedad hepática terminal y carcinoma hepatocelular. Puede haber complicaciones hepáticas por la reconstitución inmune al empezar el tratamiento, o por reactivación al retirar los fármacos activos contra el VHB.',
      criterios_dx: 'Serologías de hepatitis A, B y C en todos (AIII). Con HBsAg positivo, ADN del VHB cuantitativo antes de empezar o cambiar el tratamiento (AIII). Antes de tratar una hepatitis C, buscar siempre el VHB.',
      laboratorio: 'HBsAg, anti-HBc, ADN del VHB y función hepática; vigilancia de reactivación en quien tiene exposición previa y se queda sin fármacos activos (BIII).',
      imagen: 'No aplica.',
      complementarios: 'En la coinfección con hepatitis C y VHB activo, dos fármacos activos contra el VHB antes de tratar la hepatitis C (AIII).',
      dx_diferencial: 'Ante una subida de transaminasas: seroconversión del HBeAg por reconstitución inmune, toxicidad de antirretrovirales (sobre todo antiguos, como nevirapina, tipranavir o ritonavir a dosis altas) o de otros fármacos, hepatitis C o D, alcohol y enfermedad hepática esteatósica metabólica. Investigar la causa antes de retirar fármacos.',
      tx_medico: 'Advertir que no suspenda el tratamiento y vigilar de cerca cualquier interrupción (AII). Aconsejar abstinencia de alcohol.',
      tx_farmacologico: 'El régimen supresor incluye tenofovir (alafenamida o disoproxilo) MÁS emtricitabina o lamivudina como pareja de análogos (AI). No dejar la lamivudina o la emtricitabina como único fármaco activo contra el VHB (AII). Si no se puede usar tenofovir, entecavir (BI), siempre además de un régimen que suprima el VIH: solo, puede seleccionar la mutación M184V (AII). Adefovir (AI) e interferón pegilado (AIII) no se recomiendan. No usar dolutegravir/lamivudina.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Hepatitis grave por reactivación, según la gravedad hepática.',
      criterios_tips: 'Elegir desde el inicio un régimen activo contra el VHB; si se inicia sin la serología, también.',
      criterios_trasplante: 'Al cambiar a inyectables de acción prolongada o a cualquier otro régimen, mantener un fármaco activo contra el VHB o añadir entecavir (AII).',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'ADN del VHB cada 3 a 6 meses para confirmar la supresión; vigilar la reactivación y la adherencia (la causa más frecuente de viremia persistente con tenofovir). En el anti-core positivo con riesgo bajo, la vigilancia es una estrategia segura (BIII).',
      pronostico: 'La viremia persistente del VHB con ADN alto se asocia a más carcinoma hepatocelular aunque el VIH esté suprimido; mantener el ADN del VHB suprimido un año o más se asoció a un 58% menos de riesgo.',
      algoritmo: [
        'HBsAg en todo paciente; si es positivo, ADN del VHB',
        'Régimen con tenofovir más emtricitabina o lamivudina',
        'Sin tenofovir: entecavir junto a un régimen supresor del VIH',
        'Nunca retirar el fármaco activo contra el VHB sin sustituto'
      ]
    },
    {
      nombre: 'Neumonía por Pneumocystis',
      color: '#3d5a73',
      definicion: 'Complicación oportunista del VIH con inmunodepresión (ver la ficha de la infección): neumonía por el hongo Pneumocystis jirovecii. La abreviatura PCP sigue designando el cuadro clínico.',
      fisiopatologia: 'La primoinfección suele ocurrir en la infancia y se transmite probablemente por vía aérea; la enfermedad aparece tanto por adquisición nueva como por reactivación. La hipoxemia es su alteración de laboratorio más característica.',
      epidemiologia: 'Antes del tratamiento y la profilaxis afectaba al 70 a 80% de las personas con VIH avanzado, con una mortalidad del 20 al 40% aun tratada. Cerca del 90% de los casos ocurre con menos de 200 CD4; hoy predomina en quien no sabe que tiene VIH, no sigue cuidados o tiene menos de 100 CD4.',
      factores_riesgo: [
        'CD4 por debajo de 200, y sobre todo de 100',
        'VIH no diagnosticado o sin seguimiento',
        'No tomar profilaxis'
      ],
      clinica: 'Disnea progresiva de instauración subaguda, fiebre, tos no productiva y molestia torácica que empeoran en días o semanas. En la forma leve la exploración en reposo suele ser normal; con el esfuerzo aparecen taquipnea, taquicardia y crepitantes secos difusos.',
      criterios_dx: 'El diagnóstico definitivo exige ver el microorganismo en tejido, lavado broncoalveolar o esputo inducido; el esputo espontáneo no sirve. Con sospecha alta, no esperar para tratar: el microorganismo persiste días o semanas tras empezar. La PCR es muy sensible pero no separa colonización de enfermedad (mejor cuantitativa).',
      laboratorio: 'Gasometría para graduar y para decidir corticoides: leve con PaO₂ de 70 o más o gradiente <35; moderada de 35 a <45; grave de 45 o más. La LDH suele superar 500 mg/dL y es inespecífica. Un betaglucano bajo (por ejemplo, menos de 80 pg/mL con Fungitell) la hace menos probable, pero uno alto es poco específico. Rendimiento relativo: esputo inducido de menos del 50% a más del 90%, lavado 90 a 99%, biopsia 95 a 100%.',
      imagen: 'Vidrio deslustrado difuso, bilateral y simétrico desde los hilios en "alas de mariposa"; puede ser normal al principio. La TC de cortes finos sin contraste es anormal incluso con radiografía normal, y una TC normal tiene alto valor predictivo negativo.',
      complementarios: 'Broncoscopia con lavado si hace falta confirmar o ante fracaso. Buscar procesos concomitantes: tuberculosis, Kaposi, toxoplasmosis u otras neumonías.',
      dx_diferencial: 'Neumonía bacteriana o por hongos, tuberculosis, sarcoma de Kaposi, toxoplasmosis; la criptococosis pulmonar puede imitarla. Derrame o cavitación orientan a otra causa.',
      tx_medico: 'No hay datos que apoyen el aislamiento sistemático (CIII). Vigilar la respuesta y la toxicidad.',
      tx_farmacologico: 'MODERADA o GRAVE: cotrimoxazol intravenoso, 15 a 20 mg/kg/día de trimetoprima (75 a 100 de sulfametoxazol) cada 6 u 8 horas (AI), pasando a oral al mejorar (AI); alternativas: primaquina más clindamicina (AI) o pentamidina intravenosa 4 mg/kg/día (AI). Corticoides si PaO₂ <70 o gradiente ≥35 (AI): prednisona 40 mg cada 12 h los días 1 a 5, 40 mg al día los días 6 a 10 y 20 mg al día los días 11 a 21, a ser posible en las primeras 72 horas; metilprednisolona intravenosa al 80% de la dosis. LEVE a MODERADA: cotrimoxazol oral a la misma dosis en tres tomas, o 2 comprimidos de doble dosis cada 8 h (AI). Ajustar el cotrimoxazol a la función renal. Duración: 21 días (AII). Si aparece pese a la profilaxis, el cotrimoxazol a dosis plena suele funcionar (BIII).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Insuficiencia respiratoria. En la UCI, atender a la absorción oral imprevisible y a las interacciones al dar el antirretroviral.',
      criterios_tips: 'En las 2 primeras semanas del diagnóstico si es posible (AI). La reconstitución inmune tras la PCP es rara.',
      criterios_trasplante: 'Primaria: CD4 de 100 a 200 con carga detectable (AI) o menos de 100 (AIII), con cotrimoxazol de doble dosis o simple diario (AI); la pirimetamina con sulfadiazina ya la cubre (AII). Alternativas: cotrimoxazol 3 veces por semana, dapsona (con pirimetamina y leucovorina) o atovacuona (BI). Secundaria tras todo episodio. Suspender con CD4 ≥200 al menos 3 meses (AI primaria, AII secundaria), o plantearlo con 100 a 200 y carga indetectable 3 a 6 meses (BII). Reiniciar con menos de 100, o con 100 a 200 y viremia (AIII). Si la PCP ocurrió con más de 200 CD4 ya en tratamiento, mantener la profilaxis de por vida (BIII); si ocurrió con más de 200 sin tratamiento, puede plantearse suspenderla con carga indetectable de 3 a 6 meses (CIII).',
      seguimiento_hospitalario: 'Puede empeorar de forma precoz y reversible en los primeros 3 a 5 días si no recibe corticoides. Considerar fracaso si no mejora o empeora la gasometría a los 4 a 8 días; esperar ese plazo antes de cambiar (BIII) y descartar otras causas, con lavado. Si el cotrimoxazol falla o no se tolera en la forma moderada o grave, pentamidina o primaquina con clindamicina (BII). Con erupción leve, náuseas o fiebre, tratar los síntomas antes de retirar (AIII); retirarlo si hay Stevens-Johnson o necrólisis (AIII). Descartar metahemoglobinemia si persiste la hipoxemia con dapsona o primaquina.',
      seguimiento_ambulatorio: 'Profilaxis secundaria al terminar los 21 días.',
      pronostico: 'La mortalidad era del 20 al 40% en la época previa; el tratamiento antirretroviral precoz y los corticoides indicados son claves.',
      algoritmo: [
        'Disnea subaguda con CD4 bajo: gasometría e imagen',
        'Muestra respiratoria, sin retrasar el tratamiento si la sospecha es alta',
        'PaO₂ <70 o gradiente ≥35: añadir prednisona',
        'Cotrimoxazol 21 días',
        'Antirretroviral antes de 2 semanas y profilaxis secundaria'
      ]
    },
    {
      nombre: 'Toxoplasmosis encefálica',
      color: '#9c3a52',
      definicion: 'Complicación oportunista del VIH avanzado (ver la ficha de la infección): encefalitis por Toxoplasma gondii, casi siempre como lesiones focales.',
      fisiopatologia: 'Infección primaria por carne poco cocinada, frutas o verduras sin lavar, agua, leche sin pasteurizar u ooquistes de heces de gato madurados en el ambiente (al menos 24 horas); también congénita y, raramente, por trasplante o transfusión. No se transmite de persona a persona. En el VIH suele ser reactivación de una infección latente.',
      epidemiologia: 'Rara con más de 200 CD4; el mayor riesgo está por debajo de 50. La seroprevalencia ronda el 11% en Estados Unidos y llega al 40 a 80% en países de Europa, Latinoamérica, Asia y África. Antes del tratamiento, un tercio de los seropositivos con inmunodepresión avanzada sin profilaxis la desarrollaba en un año.',
      factores_riesgo: [
        'IgG positiva con CD4 por debajo de 100',
        'Sin profilaxis activa frente al toxoplasma'
      ],
      clinica: 'Cefalea subaguda, déficit focal como hemiparesia y a veces fiebre; también cefalea aislada o crisis. Sin tratamiento progresa a estupor, coma y muerte. La forma difusa sin lesiones focales progresa rápido.',
      criterios_dx: 'Definitivo: clínica compatible, lesión en TC o resonancia y detección del parásito (biopsia o PCR en LCR). Presuntivo, el habitual: clínica e imagen compatibles, IgG positiva y respuesta al tratamiento. La IgG negativa lo hace improbable pero no lo excluye; la IgM no se pide salvo sospecha de primoinfección y los títulos cuantitativos no sirven.',
      laboratorio: 'IgG anti-Toxoplasma. Si es seguro, punción lumbar para PCR de Toxoplasma (específica, 96 a 100%, pero sensible solo en torno al 50%, y menos ya en tratamiento), además de citología, cultivo, antígeno criptocócico y PCR de micobacteria, virus de Epstein-Barr y virus JC según la imagen.',
      imagen: 'Varias lesiones con realce, típicamente en anillo, con predilección por los ganglios basales, edema y efecto de masa; a veces una sola. La resonancia es más sensible que la TC y se pide si la TC es negativa o dudosa. El PET o el SPECT ayudan frente al linfoma, sin ser específicos.',
      complementarios: 'Biopsia cerebral si no responde, o antes si la imagen, la serología o el LCR no apoyan el diagnóstico (BII ante fracaso).',
      dx_diferencial: 'Linfoma primario del sistema nervioso central (más a menudo lesión única; PCR de Epstein-Barr en LCR eleva la sospecha), tuberculosis, micosis como la criptococosis, leucoencefalopatía multifocal (sustancia blanca, sin masa), Chagas, metástasis y absceso piógeno.',
      tx_medico: 'Anticonvulsivantes solo si hay crisis (AII), no como profilaxis (BII). Dexametasona solo por efecto de masa o edema (BIII) o reconstitución grave (CIII): puede enmascarar un linfoma.',
      tx_farmacologico: 'Aguda: pirimetamina 200 mg una vez y luego 50 mg/día con sulfadiazina 1000 mg cada 6 h (≤60 kg) o 75 mg/día con sulfadiazina 1500 mg cada 6 h (>60 kg), siempre con leucovorina (AI); o cotrimoxazol 5 mg/kg de trimetoprima cada 12 h (AII), que sustituye a la pirimetamina si no se consigue sin demora (AII). Alternativas: pirimetamina con clindamicina 600 mg cada 6 h (AI), o regímenes con atovacuona (BII). Duración: al menos 6 semanas (BII). Toxicidad de la pirimetamina: subir la leucovorina (CIII).',
      tx_intervencionista: 'Biopsia estereotáxica en el fracaso (BII).',
      criterios_uci: 'Deterioro del nivel de conciencia, estado epiléptico o hipertensión intracraneal.',
      criterios_tips: 'No hay datos propios; muchos médicos lo inician 2 a 3 semanas tras el diagnóstico.',
      criterios_trasplante: 'Primaria: IgG positiva con CD4 <100 (AII), cotrimoxazol de doble dosis diario (AII). Prevención de la exposición: no comer carne cruda o poco hecha ni mariscos crudos, lavar manos, frutas y verduras, y delegar el arenero si el gato lo tiene y el paciente es seronegativo con CD4 <200 (BIII); no hace falta deshacerse del gato (BIII). La primaria se suspende con CD4 >200 más de 3 meses y carga indetectable (AI), o puede plantearse con 100 a 200 y carga indetectable de 3 a 6 meses (BII); se reinicia con menos de 100, o con 100 a 200 y viremia (AIII). Mantenimiento tras la fase aguda (AI): pirimetamina, sulfadiazina y leucovorina (AI) o cotrimoxazol de doble dosis cada 12 h (AII); suspender con tratamiento completado, sin síntomas y CD4 >200 más de 6 meses (BI); reiniciar con CD4 <200 (AIII).',
      seguimiento_hospitalario: 'Mejora neurológica en 14 días en más del 90%; si no mejora, buscar otro diagnóstico. Biopsia si empeora en la primera semana o no mejora en 10 a 14 días (BII). Repetir imagen a las 3 y 6 semanas o antes si empeora. Vigilar toxicidad hematológica, renal (cristaluria) y hepática.',
      seguimiento_ambulatorio: 'Mantenimiento hasta la reconstitución inmune. La reconstitución inmune por toxoplasma es rara.',
      pronostico: 'Bueno con tratamiento precoz y adherencia al mantenimiento; la forma difusa es rápidamente mortal.',
      algoritmo: [
        'Lesiones focales con CD4 bajo: IgG de Toxoplasma y resonancia',
        'PCR en LCR si es seguro',
        'Tratamiento empírico y reevaluar a los 10 a 14 días',
        'Sin respuesta: biopsia, pensando en linfoma',
        'Al menos 6 semanas y mantenimiento'
      ]
    },
    {
      nombre: 'Criptococosis meníngea',
      color: '#7b4b8a',
      definicion: 'Complicación oportunista del VIH avanzado (ver la ficha de la infección): infección por Cryptococcus neoformans, o a veces C. gattii, que suele presentarse como meningitis o meningoencefalitis y casi siempre está diseminada al diagnóstico.',
      fisiopatologia: 'La presión intracraneal alta explica gran parte de la encefalopatía y de la muerte precoz: en un ensayo, la presión elevada se asoció al 93% de las muertes de las dos primeras semanas.',
      epidemiologia: 'Cerca del 90% de los casos tiene menos de 100 CD4. Unos 280 000 casos anuales en el mundo en personas con SIDA y el 15% de las muertes relacionadas con él.',
      factores_riesgo: [
        'CD4 por debajo de 100',
        'Exposición a excrementos secos de aves, con evidencia limitada'
      ],
      clinica: 'Fiebre, malestar y cefalea de semanas; los signos meníngeos clásicos solo aparecen en un cuarto a un tercio. Letargo, cambios de conducta o de memoria suelen indicar presión intracraneal alta. Puede dar lesiones cutáneas umbilicadas que imitan el molusco, y enfermedad pulmonar que simula una PCP o un distrés.',
      criterios_dx: 'Cultivo, microscopía, antígeno criptocócico o PCR en LCR. El antígeno en LCR suele ser positivo, pero puede serlo solo en sangre: pedirlo siempre en suero ante un cuadro neurológico no aclarado. Una PCR negativa en LCR no excluye la meningitis: pedir antígeno en LCR y sangre.',
      laboratorio: 'LCR con proteínas algo altas, glucosa baja o normal y pocas células, linfocitarias (a veces casi ninguna). La presión de apertura es de 25 cm de agua o más en el 60 a 80%. Tinta china positiva en el 60 a 80%. Hemocultivos positivos en alrededor del 50% y cultivo de LCR en el 80%. Un título sérico de más de 1:160 por inmunocromatografía hace probable la diseminación y con más de 1:640 se asume diseminación o afectación del sistema nervioso.',
      imagen: 'La que pida el cuadro neurológico; la clave diagnóstica y terapéutica está en la punción lumbar con medida de la presión.',
      complementarios: 'Medir la presión de apertura en TODOS al diagnóstico; si no se midió, repetir la punción.',
      dx_diferencial: 'Meningitis tuberculosa, otras micosis y linfoma; en la recaída, la reconstitución inmune (cultivo estéril) frente al fracaso (cultivo positivo).',
      tx_medico: 'Presión intracraneal: drenar LCR por punción (AII) hasta reducir al menos a la mitad la presión de apertura o dejarla por debajo de 20; sin manómetro, extraer 20 a 25 mL (AIII). Repetir a diario mientras haya síntomas y hasta normalizarla (AII); considerar una segunda punción en las primeras 72 horas aun sin síntomas (BII). Derivación si no tolera las punciones o persiste (BIII). Corticoides y manitol NO sirven (AIII) y la acetazolamida está contraindicada para esto (AI).',
      tx_farmacologico: 'INDUCCIÓN 2 semanas: anfotericina B liposomal 3 a 4 mg/kg/día más flucitosina 25 mg/kg cada 6 h (AI), o anfotericina desoxicolato 0,7 a 1 mg/kg/día más flucitosina si el coste obliga y el riesgo renal es bajo (AI). CONSOLIDACIÓN de al menos 8 semanas: fluconazol 800 mg/día (AI), que puede bajar a 400 en el estable con cultivos negativos (AII); si el LCR sigue positivo a las 2 semanas y está estable, subir a 1200 mg y repetir la punción 2 semanas después (BIII), contando las 8 semanas desde el cultivo negativo (AI).MANTENIMIENTO: fluconazol 200 mg/día al menos un año desde el inicio (AI). Fuera del SNC con pulmón focal o antigenemia aislada hasta 1:320: fluconazol 400 a 800 mg 10 semanas y luego 200 hasta 6 meses (BIII); formas difusas, extrapulmonares o título ≥1:640, como el SNC (BIII).',
      tx_intervencionista: 'Punciones lumbares terapéuticas repetidas; drenaje lumbar o ventriculostomía si no bastan (BIII).',
      criterios_uci: 'Hipertensión intracraneal con deterioro, o toxicidad grave del tratamiento.',
      criterios_tips: 'Diferir 4 a 6 semanas tras empezar el antifúngico (AI): el inicio precoz aumentó la mortalidad a 6 meses (45 frente a 30%) en un ensayo. Idealmente con el LCR estéril. Criptococosis fuera del SNC: esperar 2 semanas (BIII).',
      criterios_trasplante: 'Cribado de antígeno en suero con CD4 ≤100, sobre todo ≤50 (AII). En Estados Unidos no se recomienda profilaxis primaria sin antígeno positivo (BII). Suspender el mantenimiento tras al menos un año, sin síntomas, CD4 ≥100 y carga suprimida (BII); reiniciar si el CD4 baja a 100 o menos (AIII).',
      seguimiento_hospitalario: 'Anfotericina: suero salino de 1000 mL antes de la infusión reduce la nefrotoxicidad; la hipopotasemia y la hipomagnesemia son casi universales tras una semana, así que valorar suplementarlas (AII). Flucitosina: ajustar al riñón, niveles a las 2 horas (25 a 100 mg/L) o hemograma al menos dos veces por semana. Sin mejoría o inestable, seguir la inducción hasta que el cultivo sea negativo (BIII).',
      seguimiento_ambulatorio: 'Vigilar la recaída y la reconstitución inmune, que afecta al 10 a 30% al iniciar el antirretroviral.',
      pronostico: 'La mortalidad precoz depende mucho del control de la presión intracraneal.',
      algoritmo: [
        'Cefalea y fiebre con CD4 bajo: antígeno en suero y punción lumbar con presión',
        'Presión ≥25 con síntomas: drenar hasta la mitad o menos de 20',
        'Anfotericina liposomal con flucitosina 2 semanas',
        'Fluconazol 800 mg 8 semanas y después 200 mg',
        'Antirretroviral a las 4 a 6 semanas'
      ]
    },
    {
      nombre: 'Tuberculosis en la persona con VIH',
      color: '#8c3a34',
      definicion: 'Enfermedad por Mycobacterium tuberculosis en la persona con VIH (ver la ficha de la infección), que a diferencia de otras oportunistas aparece con cualquier recuento de CD4.',
      fisiopatologia: 'La inmunodepresión cambia la forma de presentarse: granulomas peor formados o ausentes y más formas extrapulmonares y diseminadas. Al iniciar el antirretroviral puede desenmascararse una tuberculosis subclínica.',
      epidemiologia: 'Alrededor de una cuarta parte de la población mundial tiene infección tuberculosa, con un riesgo de enfermar a lo largo de la vida del 5 al 10%, mucho mayor con VIH. Sin tratar el VIH, el riesgo de enfermar por reactivación se estima en un 3 a 16% al año.',
      factores_riesgo: [
        'Infección latente sin tratar',
        'Contacto estrecho con una persona contagiosa',
        'Inmunodepresión creciente'
      ],
      clinica: 'Puede ser subclínica. En el ambulatorio, tos, fiebre, sudores nocturnos o pérdida de peso son muy sensibles y poco específicos, y menos sensibles ya en tratamiento. Con menos de 200 CD4 son más frecuentes las adenopatías, la pleuritis, la pericarditis, la meningitis y la diseminación, a veces como una sepsis.',
      criterios_dx: 'Imagen torácica siempre, aun sin síntomas respiratorios. En el esputo, baciloscopia, prueba de amplificación y cultivo, también con radiografía normal o enfermedad en otro sitio; tres muestras, y amplificación en al menos una. Un esputo con baciloscopia y amplificación negativas no la excluye. Con sospecha clínica y radiológica, tratar de forma empírica tras recoger muestras (AIII).',
      laboratorio: 'Amplificación (por ejemplo Xpert MTB/RIF, que detecta además la resistencia a rifampicina; en un metaanálisis general, sensibilidad del 88% y especificidad del 98%, algo menos sensible en personas con VIH). En muestras extrapulmonares rinde más en ganglio (96%) y LCR (85%) que en líquido pleural (34%).Cultivo para la sensibilidad; hemocultivo y urocultivo de micobacterias pueden dar el diagnóstico en la inmunodepresión avanzada. Muestrear derrames y LCR si hay afectación.',
      imagen: 'Con más de 200 CD4, infiltrados de lóbulos superiores con o sin cavitación; con menos, sin esa predilección, cavitación rara y a veces radiografía normal con esputo positivo; la TC puede mostrar infiltrado reticulonodular.',
      complementarios: 'Aspirado de ganglio (alto rendimiento sumando histología, baciloscopia y cultivo).',
      dx_diferencial: 'Micobacterias no tuberculosas, como el complejo Mycobacterium avium (sobre todo si la baciloscopia es positiva y la amplificación negativa), otras neumonías oportunistas, linfoma y micosis.',
      tx_medico: 'Tratamiento directamente observado (AII). No usar rifamicinas intermitentes (AI).',
      tx_farmacologico: 'Sensible: isoniazida con piridoxina, rifampicina o rifabutina, pirazinamida y etambutol 8 semanas (AI), con posibilidad de retirar antes el etambutol si hay sensibilidad a isoniazida y rifampicina (AI); continuación con isoniazida y rifamicina (AII). Duración: 6 meses la pulmonar no complicada (BII); 9 si el cultivo sigue positivo a las 8 semanas, hay cavitación grave o enfermedad diseminada (BII); 9 a 12 la meníngea (BII); 6 otras extrapulmonares (BII). Alternativa de 4 meses con rifapentina y moxifloxacino solo con efavirenz y no en extrapulmonar (AI). Afectación del sistema nervioso: añadir corticoide (AII). RIFAMPICINA: no usarla con inhibidores de la proteasa ni bictegravir; subir la dosis de dolutegravir, raltegravir o maraviroc; el efavirenz de 600 mg vale. La rifabutina interacciona menos y es útil con proteasa o integrasa. Las rifamicinas están contraindicadas con cabotegravir y rilpivirina inyectables y con lenacapavir. La ficha técnica no recomienda tenofovir alafenamida con rifamicinas, aunque la HHS admite usarlo con rifampicina con cautela y vigilando la carga viral.',
      tx_intervencionista: 'En la reconstitución inmune, la aspiración con aguja de derrames, abscesos o linfadenitis supurada que crecen puede aliviar los síntomas (CIII). El resto de drenajes o cirugías se decide según la localización.',
      criterios_uci: 'Forma diseminada con sepsis, meningitis o insuficiencia respiratoria.',
      criterios_tips: 'CD4 <50: lo antes posible, dentro de las 2 primeras semanas del tratamiento antituberculoso (AI). CD4 ≥50: de 2 a 8 semanas (AI). Meningitis tuberculosa: con la meningitis controlada y al menos 2 semanas de tratamiento (AIII).',
      criterios_trasplante: 'Infección latente: tratar con tuberculina de 5 mm o más o IGRA positivo, sin enfermedad activa ni tratamiento previo (AI), y a todo contacto estrecho sea cual sea la prueba y el CD4 (AII). Pautas: 3HP, isoniazida y rifapentina semanales 12 semanas (AI, solo en suprimidos con efavirenz, raltegravir o dolutegravir una vez al día); 3HR (AI); isoniazida 6 a 9 meses (AII), compatible con cualquier antirretroviral; 4R (BI); 1HP (BI, solo con efavirenz según la guía de oportunistas; la HHS admite dolutegravir cada 12 h en el suprimido). No diferir el antirretroviral hasta terminar (AI). Ante exposición a tuberculosis resistente, elegir la profilaxis con expertos y salud pública (AIII). Con menos de 200 CD4, prueba negativa y sin indicación de tratamiento empírico, repetirla cuando suban a 200 o más con el antirretroviral.',
      seguimiento_hospitalario: 'Vigilar el síndrome de reconstitución inmune, la hepatotoxicidad y las interacciones.',
      seguimiento_ambulatorio: 'Seguimiento clínico y microbiológico del tratamiento. Quien trató la infección latente no repite tuberculina ni IGRA.',
      pronostico: 'Sin tratamiento puede ser rápidamente mortal en la inmunodepresión avanzada.',
      algoritmo: [
        'Síntomas o imagen: tres esputos con amplificación y cultivo',
        'Sospecha alta: tratar tras tomar muestras',
        'Revisar las interacciones de la rifamicina con el antirretroviral',
        'Antirretroviral según CD4 y si es meníngea',
        'Vigilar la reconstitución inmune'
      ]
    },
    {
      nombre: 'Enfermedad diseminada por el complejo Mycobacterium avium',
      color: '#4a6b2e',
      definicion: 'Complicación oportunista del VIH con inmunodepresión muy avanzada (ver la ficha de la infección): enfermedad multiorgánica por el complejo Mycobacterium avium, a veces localizada.',
      fisiopatologia: 'El complejo contamina fuentes ambientales como el agua y los alimentos. Las formas localizadas son más propias de quien ya recupera CD4 en tratamiento y pueden ser manifestación de reconstitución inmune.',
      epidemiologia: 'Aparece de forma típica con CD4 por debajo de 50. Sin antirretroviral eficaz ni profilaxis, la forma diseminada afectaba al 20 a 40% de las personas con inmunodepresión avanzada; hoy, en quienes siguen cuidados, hay menos de 2 casos por 1000 personas-año como primera oportunista.',
      factores_riesgo: [
        'CD4 por debajo de 50 sin tratamiento antirretroviral eficaz o con viremia'
      ],
      clinica: 'Fiebre, sudores nocturnos, pérdida de peso, astenia, diarrea y dolor abdominal; pueden preceder semanas a la bacteriemia. Hepatomegalia, esplenomegalia o adenopatías.',
      criterios_dx: 'Clínica compatible más aislamiento en cultivo de sangre, linfa, médula ósea u otro tejido o líquido estéril. El cultivo de médula rinde poco si el hemocultivo es negativo. No se recomienda cribar ni tratar la colonización respiratoria o digestiva.',
      laboratorio: 'Hemocultivo de micobacterias con identificación de especie y sensibilidad a claritromicina o azitromicina. Anemia desproporcionada para el estadio y fosfatasa alcalina alta.',
      imagen: 'Adenopatías paratraqueales, retroperitoneales o paraaórticas (menos a menudo periféricas), hepatomegalia y esplenomegalia.',
      complementarios: 'Baciloscopia y cultivo del foco.',
      dx_diferencial: 'Tuberculosis, linfoma, micosis diseminadas y otras causas de fiebre prolongada con CD4 muy bajos.',
      tx_medico: 'Antiinflamatorios no esteroideos si la reconstitución inmune da síntomas moderados o graves (BIII); si persisten, corticoide 4 a 8 semanas, equivalente a 20 a 40 mg de prednisona al día (BII).',
      tx_farmacologico: 'Al menos dos fármacos (AI): claritromicina 500 mg cada 12 h más etambutol 15 mg/kg/día (AI), o azitromicina 500 a 600 mg más etambutol si la claritromicina no se puede usar (AII). No superar 1 g al día de claritromicina: se asoció a mayor mortalidad (AI). Algunos añaden rifabutina en formas graves (CI) o un cuarto fármaco (fluoroquinolona o aminoglucósido) (CIII). Duración mínima de 12 meses (AII).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Deterioro sistémico grave.',
      criterios_tips: 'Lo antes posible, preferiblemente a la vez que el tratamiento antimicobacteriano si no recibe antirretrovirales eficaces (BIII); si ya los toma, continuarlos.',
      criterios_trasplante: 'Primaria solo con CD4 <50 sin antirretroviral, con viremia o sin régimen supresor posible (AI), con azitromicina 1200 mg semanales o claritromicina (AI), descartando antes la enfermedad diseminada (AI); NO si se inicia el antirretroviral de inmediato (AII). La primaria se suspende si sigue un régimen antirretroviral plenamente supresor (AI). Mantenimiento con el mismo tratamiento hasta 12 meses cumplidos, sin signos y CD4 >100 al menos 6 meses (AI); reiniciar si no hay régimen supresor y el CD4 queda <100 (BIII).',
      seguimiento_hospitalario: 'Vigilar interacciones de rifabutina y macrólidos con los antirretrovirales.',
      seguimiento_ambulatorio: 'Cabe esperar que la fiebre y los demás síntomas mejoren en 2 a 4 semanas, más tarde en la enfermedad extensa. Sin respuesta clínica, repetir el hemocultivo a las 4 a 8 semanas del inicio. La retirada del mantenimiento depende del CD4.',
      pronostico: 'Iniciar el antirretroviral lo antes posible mejora la respuesta al tratamiento antimicobacteriano y reduce el riesgo de nuevas oportunistas (BIII).',
      algoritmo: [
        'Fiebre prolongada con CD4 <50: hemocultivo de micobacterias',
        'Claritromicina más etambutol',
        'Antirretroviral lo antes posible',
        'Al menos 12 meses y CD4 >100 durante 6 meses para suspender'
      ]
    },
    {
      nombre: 'Enfermedad por citomegalovirus',
      color: '#3a7283',
      definicion: 'Complicación oportunista del VIH avanzado (ver la ficha de la infección): enfermedad de órgano por citomegalovirus, sobre todo retinitis, y también colitis, esofagitis, enfermedad neurológica y raramente neumonitis.',
      fisiopatologia: 'La retinitis es una infección necrosante de todo el espesor de la retina. La mejor prevención de la enfermedad de órgano es mantener el CD4 por encima de 100 con antirretrovirales.',
      epidemiologia: 'Antes del antirretroviral potente, alrededor del 30% de los pacientes con SIDA tenía retinitis; la incidencia de casos nuevos cayó al menos un 95%. La retinitis es la forma más frecuente, unilateral en dos tercios al inicio pero bilateral en la mayoría sin tratamiento ni recuperación inmune. La colitis aparece en el 5 a 10% de los pacientes con SIDA y enfermedad por citomegalovirus.',
      factores_riesgo: [
        'CD4 por debajo de 50, de forma típica',
        'No recibir, no cumplir o no responder al tratamiento antirretroviral'
      ],
      clinica: 'Retinitis periférica silenciosa o con miodesopsias, escotomas o pérdida de campo; la central quita agudeza visual. Sin tratamiento arrasa la retina en no más de 6 meses. Colitis con fiebre, pérdida de peso, dolor y diarrea, con riesgo de perforación; esofagitis con odinofagia; ventriculoencefalitis de curso agudo y polirradiculomielitis que simula un Guillain-Barré.',
      criterios_dx: 'Retinitis: oftalmoscopia con pupila dilatada por oftalmólogo (valor predictivo positivo del 95%). Colitis y esofagitis: úlceras en la endoscopia MÁS inclusiones en la histología; la PCR o el cultivo de la biopsia no bastan. Neumonitis: clínica, inclusiones y sin otro patógeno. Neurológica: cuadro compatible y virus en LCR o tejido.',
      laboratorio: 'No usar antigenemia, cultivo ni PCR en sangre para diagnosticar enfermedad de órgano, ni vigilar la viremia. Una PCR sérica negativa no la excluye y la IgG positiva no la demuestra; la IgG negativa la hace improbable. PCR en humor acuoso o vítreo en la retinitis dudosa. En la polirradiculopatía, LCR con pleocitosis neutrofílica y glucosa baja.',
      imagen: 'TC en la colitis (engrosamiento o masa) y realce periventricular en TC o resonancia en la ventriculoencefalitis.',
      complementarios: 'Endoscopia con biopsia en la afectación digestiva.',
      dx_diferencial: 'Retinitis por herpes simple, varicela-zóster o toxoplasma; otras causas de colitis y esofagitis; en la neumonitis, otros patógenos más probables (el virus en el lavado suele ser un espectador).',
      tx_medico: 'Seguimiento conjunto con oftalmología.',
      tx_farmacologico: 'Retinitis que amenaza la visión (a menos de 1500 micras de la fóvea o de la papila):ganciclovir 5 mg/kg cada 12 h 14 a 21 días y luego diario o valganciclovir 900 mg/día (AI), o valganciclovir 900 mg cada 12 h y luego diario (AI), con o sin inyecciones intravítreas hasta inactivar (AIII). Alternativas: foscarnet (BI) o cidofovir (CI) con intravítreo. Lesiones periféricas: valganciclovir oral (AI) hasta la recuperación inmune, 3 a 6 meses (AII). Esofagitis o colitis: ganciclovir intravenoso, pasando a valganciclovir al tolerar (BI), 21 a 42 días o hasta resolver (CII); el mantenimiento no suele hacer falta salvo recaídas (BII). Neurológica: ganciclovir más foscarnet (CIII).',
      tx_intervencionista: 'Inyecciones intravítreas de ganciclovir o foscarnet.',
      criterios_uci: 'Perforación o hemorragia del colon, o ventriculoencefalitis.',
      criterios_tips: 'Como tarde 1 a 2 semanas tras empezar el tratamiento anti-citomegalovirus (CIII); en la enfermedad neurológica, no retrasarlo más de 2 semanas (CIII).',
      criterios_trasplante: 'Primaria: el valganciclovir NO se recomienda, ni siquiera con viremia (AI); la prevención es el antirretroviral manteniendo CD4 >100 (BI). Con CD4 muy bajos, explicar que las miodesopsias nuevas o los cambios de visión exigen oftalmólogo urgente (AIII). Suspender el mantenimiento de la retinitis con 3 a 6 meses de tratamiento, lesiones inactivas y CD4 >100 de 3 a 6 meses (AII), siempre con el oftalmólogo; reiniciar con CD4 <100 (AIII).',
      seguimiento_hospitalario: 'Toxicidad hematológica y renal; el cidofovir está contraindicado con creatinina >1,5 mg/dL, aclaramiento ≤55 o proteinuria ≥100 mg/dL.',
      seguimiento_ambulatorio: 'Oftalmología cada 3 meses tras suspender, para detectar recaída o uveítis de recuperación inmune (AIII). La uveítis de recuperación inmune se trata con corticoide periocular, intravítreo o sistémico corto (BIII).',
      pronostico: 'La recuperación inmunitaria permite suspender el tratamiento; tratar todas las lesiones hasta entonces puede reducir la uveítis (BII).',
      algoritmo: [
        'Síntomas visuales o CD4 muy bajo con clínica compatible: fondo de ojo',
        'Lesión central: tratamiento sistémico con intravítreo',
        'Digestiva: endoscopia con biopsia, no PCR sola',
        'Antirretroviral en 1 a 2 semanas',
        'Suspender con CD4 >100 y lesiones inactivas'
      ]
    },
    {
      nombre: 'Candidiasis mucocutánea',
      color: '#8a6a1f',
      definicion: 'Complicación oportunista frecuente del VIH (ver la ficha de la infección): candidiasis orofaríngea, esofágica o vulvovaginal. La candidiasis invasiva es otro tema.',
      fisiopatologia: 'Candida es un comensal habitual de las mucosas; no hay medidas para evitar la exposición. La mejor prevención es recuperar la inmunidad con antirretrovirales.',
      epidemiologia: 'La vulvovaginal es menos frecuente que la orofaríngea en el VIH y rara vez resistente a azoles salvo por especies no albicans; con inmunodepresión avanzada es más grave y recurrente.',
      factores_riesgo: [
        'CD4 bajo',
        'Uso prolongado de azoles, que puede favorecer la resistencia'
      ],
      clinica: 'Muguet: placas blanquecinas indoloras que a menudo se desprenden al raspar, o eritema; queilitis angular. Esofágica: ardor retroesternal y odinofagia, a veces asintomática; puede existir sin muguet. Vulvovaginal: flujo blanco adherente, escozor y prurito.',
      criterios_dx: 'Orofaríngea: clínico; las placas se raspan, a diferencia de la leucoplasia vellosa. Esofágica: a menudo empírico por síntomas y respuesta; el definitivo exige endoscopia con histología y cultivo. Vulvovaginal: clínica con levaduras e hifas en KOH; el autodiagnóstico no es fiable.',
      laboratorio: 'Examen en KOH y cultivo con identificación de especie cuando haga falta confirmar o ante fracaso.',
      imagen: 'No aplica.',
      complementarios: 'Preguntar siempre por síntomas esofágicos ante un muguet; endoscopia si no responde.',
      dx_diferencial: 'Leucoplasia vellosa oral, esofagitis por citomegalovirus o herpes y, en la vagina, infecciones de transmisión sexual.',
      tx_medico: 'Comprobar interacciones de los azoles con los antirretrovirales y el QT.',
      tx_farmacologico: 'Orofaríngea 7 a 14 días: fluconazol 200 mg de carga y 100 a 200 mg/día (AI); alternativas tópicas como miconazol bucal o clotrimazol (BI) o nistatina (BII). Esofágica 14 a 21 días: SIEMPRE sistémico (AI), no tópico (AI): fluconazol 200 mg de carga y 100 a 400 mg/día (AI); alternativas itraconazol solución (AI), otros azoles, anfotericina lipídica o equinocandinas (BI), con más recaídas con equinocandinas. Vulvovaginal no complicada: fluconazol 150 mg en dosis única (AII) o azol tópico 3 a 7 días (AII). Grave o recurrente: al menos 7 días (AII). C. glabrata resistente: ácido bórico vaginal 14 días (BII).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No hay que diferir el antirretroviral hasta terminar de tratar la candidiasis.',
      criterios_trasplante: 'No se recomienda profilaxis primaria de rutina (AIII): la morbimortalidad atribuible es muy baja, el tratamiento muy eficaz y la profilaxis puede seleccionar resistencias. Si se usó supresión, es razonable suspenderla con CD4 >200 (AIII).',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'La mejoría suele verse en 48 a 72 horas. Si la esofágica no responde en 7 días, endoscopia (AII); en el fracaso, cultivo con sensibilidad. Con azoles previstos más de 21 días, vigilar la función hepática y el QTc (AII).',
      pronostico: 'Bueno: la enfermedad mucosa tiene una morbimortalidad atribuible muy baja y el tratamiento del episodio es muy eficaz.',
      algoritmo: [
        'Muguet: clínico; preguntar por disfagia y odinofagia',
        'Síntomas esofágicos: fluconazol sistémico 14 a 21 días',
        'Sin respuesta: endoscopia y cultivo'
      ]
    },
    {
      nombre: 'Leucoencefalopatía multifocal progresiva',
      color: '#665899',
      definicion: 'Complicación oportunista del VIH avanzado (ver la ficha de la infección): enfermedad desmielinizante del sistema nervioso central por el virus JC.',
      fisiopatologia: 'La desmielinización evoluciona en semanas, con lesiones que se expanden a lo largo de la sustancia blanca. Puede afectar cualquier región, rara vez la médula, y no afecta al nervio óptico.',
      epidemiologia: 'La primoinfección por el virus JC suele ser asintomática y en la infancia: del 20 al 70% de las personas tiene serología positiva. Antes del antirretroviral combinado la padecía del 3 al 7% de los pacientes con SIDA y era casi siempre mortal; hoy es mucho menos frecuente, aunque todavía aparece en tratados.',
      factores_riesgo: [
        'Inmunodepresión por VIH; también se ha descrito en tratados con antirretrovirales'
      ],
      clinica: 'Déficit focal de inicio insidioso y progresión continua: hemianopsia, afasia, hemiparesia, ataxia. La cefalea y la fiebre no son propias. Hay crisis en cerca del 20%. Su curso en semanas la separa de la toxoplasmosis y el linfoma (horas a días) y del ictus (brusco).',
      criterios_dx: 'En la mayoría, la clínica y la imagen compatibles sostienen un diagnóstico presuntivo; confirmarlo importa para iniciar rápido el antirretroviral. La PCR del virus JC en LCR es positiva en alrededor del 70 a 90% de quienes no toman antirretrovirales y, con un cuadro subagudo focal e imagen sugestiva, es diagnóstica; en tratados puede ser positiva solo en el 60%. Si es negativa y la sospecha persiste, repetirla una vez excluidas otras causas.',
      laboratorio: 'El ADN del virus JC casi nunca se detecta en un LCR normal, y conviene una PCR muy sensible. En plasma, un resultado positivo es bastante específico (cerca del 92%) pero la sensibilidad es menor del 40%. La serología no sirve. A veces hace falta biopsia cerebral para descartar otras causas.',
      imagen: 'Hiperintensas en T2 y FLAIR e hipointensas en T1, sin efecto de masa; realce en el 10 a 15%, escaso. La difusión marca el borde activo. En la forma inflamatoria de la reconstitución puede haber realce.',
      complementarios: 'Resonancia con difusión y espectroscopia si hace falta.',
      dx_diferencial: 'Toxoplasmosis y linfoma (efecto de masa y realce), ictus y encefalitis por VIH.',
      tx_medico: 'Resonancia de control de 6 a 8 semanas tras iniciar el antirretroviral si está estable o mejora (BIII), y antes si empeora (BIII).',
      tx_farmacologico: 'No hay antiviral eficaz. Lo único es recuperar la inmunidad: antirretroviral de inmediato en quien no lo toma (AII) u optimizarlo si hay viremia (AIII); no intensificar si está suprimido (BII). No se recomiendan citarabina ni cidofovir (AII), ni interferón alfa, interleucina 2, topotecán o pembrolizumab (BIII). En la forma de reconstitución, corticoide (BIII) SIN suspender el antirretroviral (AIII).',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Deterioro del nivel de conciencia o crisis no controladas.',
      criterios_tips: 'De inmediato (AII).',
      criterios_trasplante: 'No hay profilaxis ni forma de evitar la exposición: la única manera conocida de prevenirla es impedir que la inmunodepresión avance, con antirretrovirales (AII).',
      seguimiento_hospitalario: 'Control clínico, de LCR y resonancia guiado por la evolución (BIII).',
      seguimiento_ambulatorio: 'Seguimiento clínico y con resonancia. Las secuelas neurológicas suelen persistir, aunque algunos pacientes mejoran: rehabilitación según el déficit.',
      pronostico: 'Con antirretrovirales, más de la mitad de quienes no los tomaban frenan la progresión, aunque suelen quedar secuelas. Peor pronóstico con CD4 por debajo de 100 al diagnóstico, carga viral alta, mala respuesta virológica o lesiones del tronco.',
      algoritmo: [
        'Déficit progresivo sin fiebre ni masa: resonancia',
        'Lesión de sustancia blanca: PCR de virus JC en LCR',
        'Antirretroviral de inmediato u optimizado',
        'Empeoramiento inflamatorio: corticoide sin suspender el antirretroviral'
      ]
    },
    {
      nombre: 'Síndrome inflamatorio de reconstitución inmune',
      color: '#9a4545',
      definicion: 'Complicación del tratamiento antirretroviral (ver las fichas de tratamiento y de cada oportunista): al recuperarse la inmunidad frente a un patógeno, empeora una infección que estaba en tratamiento (forma paradójica) o aflora una que era subclínica (forma de desenmascaramiento).',
      fisiopatologia: 'Restauración de las respuestas específicas contra el patógeno inducida por el antirretroviral.',
      epidemiologia: 'Tras la tuberculosis, del 8% a más del 40% de quienes inician el antirretroviral; la mayoría en los primeros 3 meses y rara vez mortal. En la meningitis criptocócica, del 10 al 30%. En la toxoplasmosis y la PCP es raro.',
      factores_riesgo: [
        'CD4 basal por debajo de 50',
        'Carga viral alta antes del tratamiento',
        'Gran carga de patógeno o enfermedad grave',
        'Menos de 30 días entre el tratamiento de la tuberculosis y el antirretroviral'
      ],
      clinica: 'Tuberculosis: fiebre, adenopatías nuevas o mayores, infiltrados o derrames que crecen, tuberculomas; la forma que desenmascara puede ser muy inflamatoria. Criptococo: empeoramiento clínico con cultivo estéril. Citomegalovirus: uveítis de recuperación inmune. LMP: lesiones inflamatorias con realce.',
      criterios_dx: 'Diagnóstico de exclusión: descartar fracaso del tratamiento de la oportunista, resistencia, toxicidad y otra infección. En el criptococo, el fracaso mantiene el cultivo positivo y la reconstitución cursa con cultivo estéril; una PCR negativa en LCR predice cultivo estéril.',
      laboratorio: 'Cultivos de control de la oportunista; en el criptococo, la proteína C reactiva suele estar alta y baja con el corticoide.',
      imagen: 'La del órgano afectado, comparada con la previa: en la tuberculosis, infiltrados, adenopatías o derrames nuevos o en aumento.',
      complementarios: 'Medir la presión intracraneal si la afectación es del sistema nervioso.',
      dx_diferencial: 'Otra oportunista, resistencia no detectada, mala adherencia u otra causa de fracaso del tratamiento, y toxicidad de fármacos: la forma hepática de la tuberculosa puede confundirse con la hepatotoxicidad.',
      tx_medico: 'En general, NO suspender el antirretroviral (AIII). En el criptococo, seguir antirretroviral y antifúngico y bajar la presión intracraneal (AII).',
      tx_farmacologico: 'Tuberculosis paradójica leve: sintomático (CIII); moderada: prednisona (AI) 1,5 mg/kg/día 2 semanas y 0,75 otras 2 con rifampicina, o 1 y 0,5 con rifabutina y proteasa potenciada, con descenso de al menos 4 semanas. Prevención en alto riesgo (antirretroviral en los 30 días del antituberculoso, CD4 ≤100, buena respuesta y sin resistencia a rifampicina, Kaposi ni hepatitis B activa): prednisona 40 mg 2 semanas y 20 otras 2 (BI). Criptococo grave: algunos usan prednisona desde 1 mg/kg/día (BIII). MAC: AINE (BIII) y corticoide si persiste (BII). LMP: corticoide (BIII). Uveítis por citomegalovirus: corticoide (BIII). Toxoplasma: corticoide si es significativa (CIII).',
      tx_intervencionista: 'En la tuberculosis, aspiración con aguja de derrames, abscesos o linfadenitis que crecen, para aliviar los síntomas (CIII). En la criptococosis, bajar la presión intracraneal si está alta.',
      criterios_uci: 'Manifestaciones que amenazan la vida, descritas en la tuberculosis: tuberculomas cerebrales que crecen, meningitis, taponamiento cardiaco, insuficiencia respiratoria, obstrucción de la vía aérea o rotura esplénica.',
      criterios_tips: 'Diferir el antirretroviral solo donde la reconstitución es muy peligrosa: meningitis criptocócica y tuberculosa.',
      criterios_trasplante: 'Prevenirlo en la meningitis criptocócica: LCR estéril antes del antirretroviral, fluconazol 800 mg en consolidación y diferirlo 4 a 6 semanas (AII).',
      seguimiento_hospitalario: 'La forma paradójica de la tuberculosis suele empezar de 1 a 4 semanas después de iniciar el antirretroviral (a veces más tarde) y dura de media 2 a 3 meses, en ocasiones varios más: vigilar en ese periodo.',
      seguimiento_ambulatorio: 'En la tuberculosis, si los síntomas no mejoran o empeoran al bajar el corticoide, hacer el descenso más gradual, en 2 a 3 meses (BIII).',
      pronostico: 'La mortalidad es poco frecuente en la tuberculosis; es mayor cuando afecta un espacio cerrado como el cráneo.',
      algoritmo: [
        'Empeoramiento tras iniciar el antirretroviral',
        'Excluir fracaso, resistencia, toxicidad y otra infección',
        'No suspender el antirretroviral',
        'Antiinflamatorio o corticoide según oportunista y gravedad'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El seguimiento del VIH es ambulatorio y gira en torno a la adherencia, la carga viral y el CD4. En el ingreso, lo que lo cambia es la oportunista: su tratamiento, sus toxicidades, el momento del antirretroviral y las interacciones.',
    parametros: [
      'Carga viral a las 4 a 8 semanas de empezar o cambiar el antirretroviral',
      'CD4 según la cifra de partida: decide profilaxis y su retirada',
      'Adherencia en cada visita (AIII)',
      'Interacciones: rifamicinas, azoles, anticonvulsivantes y dexametasona frente a los antirretrovirales',
      'Función renal y hepática, hemograma y los efectos de cotrimoxazol, anfotericina, flucitosina y ganciclovir',
      'Infecciones de transmisión sexual en las personas sexualmente activas (AIII)'
    ],
    criterios_uci_general: 'Las guías en que se basa este tema no fijan criterios propios de ingreso en UCI. Se decide por la gravedad de la oportunista: insuficiencia respiratoria, hipertensión intracraneal, sepsis o fracaso de órgano.',
    criterios_tips_general: 'Antirretroviral en el ingreso siempre que sea posible (BIII), respetando las excepciones de las meningitis criptocócica y tuberculosa.',
    criterios_trasplante_general: 'No aplica.',
    prevencion: 'Tratamiento como prevención: con menos de 200 copias/mL no hay transmisión sexual (AII); durante los primeros 6 meses de tratamiento y hasta documentarlo, usar otra medida (AII), y también si la carga vuelve a 200 o más (AIII). La supresión no previene otras infecciones de transmisión sexual (AII). Para la persona sin VIH existen cuatro opciones de profilaxis preexposición: emtricitabina oral con tenofovir (alafenamida o disoproxilo), cabotegravir inyectable de acción prolongada y lenacapavir subcutáneo. Contra las oportunistas: antirretroviral, profilaxis según el CD4 y vacunas.'
  }
};

export const compCites = {
  'Infección por VIH: diagnóstico y evaluación inicial': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], complementarios: [1, 3, 4], dx_diferencial: [1], tx_medico: [1],
    tx_farmacologico: [1], criterios_tips: [1], seguimiento_hospitalario: [1], seguimiento_ambulatorio: [1], pronostico: [1],
    // imagen: "screening tests for sexually transmitted infections, opportunistic infections, and cancer) should be performed as recommended in" (ARV, p21)
    imagen: [1],
    // criterios_trasplante: "[CD4 count] is the key factor in determining the need to initiate OI prophylaxis" (ARV, p35); [11] es el capitulo al que remite
    criterios_trasplante: [1, 11]
  },
  'Infección aguda y reciente por VIH': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], complementarios: [1],
    dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Tratamiento antirretroviral inicial': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], complementarios: [1], tx_medico: [1], tx_farmacologico: [1],
    criterios_trasplante: [1], seguimiento_hospitalario: [2], seguimiento_ambulatorio: [1], pronostico: [1],
    // criterios_tips: "recommends initiating ART immediately (or as soon as possible) after HIV diagnosis ... (AII)" (ARV, p66)
    criterios_tips: [1]
  },
  'Fallo virológico y cambio de tratamiento': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], complementarios: [1], tx_medico: [1], tx_farmacologico: [1],
    criterios_tips: [1], criterios_trasplante: [1], seguimiento_ambulatorio: [1], pronostico: [1],
    // dx_diferencial: "Distinguishing among the causes of virologic failure is important, because the approaches to subsequent therapy may differ" (ARV, p164)
    dx_diferencial: [1]
  },
  'Coinfección por hepatitis B': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1],
    laboratorio: [1], complementarios: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], criterios_trasplante: [1],
    seguimiento_ambulatorio: [1],
    // clinica: "progression of chronic HBV to cirrhosis, end-stage liver disease, or hepatocellular carcinoma is more rapid" (ARV, p383)
    clinica: [1],
    // dx_diferencial: "Other causes of ALT elevation ... should also be considered" (ARV, p385)
    dx_diferencial: [1],
    // pronostico: "sustained HBV DNA suppression for >=1 year was associated with a 58% reduction in HCC risk" (ARV, p383)
    pronostico: [1]
  },
  'Neumonía por Pneumocystis': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2],
    criterios_dx: [2], laboratorio: [2], imagen: [2], complementarios: [2], dx_diferencial: [2, 4],
    tx_medico: [2], tx_farmacologico: [2], criterios_uci: [2], criterios_tips: [2], criterios_trasplante: [2, 10],
    seguimiento_hospitalario: [2], seguimiento_ambulatorio: [2], pronostico: [2]
  },
  'Toxoplasmosis encefálica': {
    definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3],
    criterios_dx: [3], laboratorio: [3], imagen: [3], complementarios: [3], dx_diferencial: [3],
    tx_medico: [3], tx_farmacologico: [3], tx_intervencionista: [3], criterios_tips: [3], criterios_trasplante: [3, 10],
    seguimiento_hospitalario: [3], seguimiento_ambulatorio: [3], pronostico: [3]
  },
  'Criptococosis meníngea': {
    definicion: [4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [4],
    criterios_dx: [4], laboratorio: [4], complementarios: [4], dx_diferencial: [4], tx_medico: [4],
    tx_farmacologico: [4], tx_intervencionista: [4], criterios_tips: [4], criterios_trasplante: [4, 10],
    seguimiento_hospitalario: [4], seguimiento_ambulatorio: [4], pronostico: [4]
  },
  'Tuberculosis en la persona con VIH': {
    definicion: [5], fisiopatologia: [5], epidemiologia: [1, 5], factores_riesgo: [1, 5], clinica: [5],
    criterios_dx: [5], laboratorio: [5], imagen: [5], complementarios: [5], dx_diferencial: [5],
    tx_medico: [5], tx_farmacologico: [5, 1], criterios_tips: [1], criterios_trasplante: [5, 1],
    seguimiento_hospitalario: [5], seguimiento_ambulatorio: [5], pronostico: [5],
    // tx_intervencionista: "Needle aspiration of enlarging serous effusions, large tuberculous abscesses, or suppurative lymphadenitis may also provide symptom relief (CIII)" (OI, p444)
    tx_intervencionista: [5]
  },
  'Enfermedad diseminada por el complejo Mycobacterium avium': {
    definicion: [6], fisiopatologia: [6], factores_riesgo: [6], clinica: [6], criterios_dx: [6],
    laboratorio: [6], imagen: [6], complementarios: [6], tx_medico: [6], tx_farmacologico: [6],
    criterios_tips: [6], criterios_trasplante: [6, 10], seguimiento_hospitalario: [6],
    // epidemiologia: "MAC disease typically occurs in people with HIV with CD4 ... counts <50 cells/mm3" (OI, p395)
    epidemiologia: [6],
    // seguimiento_ambulatorio: "decline in quantity of mycobacteria ... can be expected within 2 to 4 weeks" (OI, p401)
    seguimiento_ambulatorio: [6],
    // pronostico: "ART is recommended as soon as possible to reduce the risk of further AIDS-defining OIs and to further improve the response" (OI, p401)
    pronostico: [6]
  },
  'Enfermedad por citomegalovirus': {
    definicion: [7], fisiopatologia: [7], epidemiologia: [7], factores_riesgo: [7], clinica: [7],
    criterios_dx: [7], laboratorio: [7], imagen: [7], complementarios: [7], dx_diferencial: [7],
    tx_medico: [7], tx_farmacologico: [7], tx_intervencionista: [7], criterios_tips: [7], criterios_trasplante: [7, 10],
    seguimiento_hospitalario: [7], seguimiento_ambulatorio: [7], pronostico: [7]
  },
  'Candidiasis mucocutánea': {
    definicion: [8], fisiopatologia: [8], epidemiologia: [8], factores_riesgo: [8], clinica: [8],
    criterios_dx: [8], laboratorio: [8], complementarios: [8], dx_diferencial: [8], tx_medico: [8],
    tx_farmacologico: [8], criterios_tips: [8], criterios_trasplante: [8, 10], seguimiento_ambulatorio: [8],
    // pronostico: "mucosal disease is associated with very low attributable morbidity and mortality and, moreover, acute therapy is highly effective" (OI, p50)
    pronostico: [8]
  },
  'Leucoencefalopatía multifocal progresiva': {
    definicion: [9], fisiopatologia: [9], epidemiologia: [9], factores_riesgo: [9], clinica: [9], criterios_dx: [9],
    laboratorio: [9], imagen: [9], complementarios: [9], dx_diferencial: [3, 9], tx_medico: [9],
    tx_farmacologico: [9], criterios_tips: [9], criterios_trasplante: [9], seguimiento_hospitalario: [9], pronostico: [9],
    // seguimiento_ambulatorio: "Treatment response should be monitored with clinical examination and brain MRI" (OI, p527)
    seguimiento_ambulatorio: [9]
  },
  'Síndrome inflamatorio de reconstitución inmune': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1, 4, 2, 3], factores_riesgo: [1], clinica: [1, 4, 7, 9],
    criterios_dx: [4], laboratorio: [4], complementarios: [4], tx_medico: [1, 4], tx_farmacologico: [5, 4, 6, 9, 7, 3],
    criterios_tips: [1], criterios_trasplante: [4], pronostico: [1],
    // imagen: "worsening or recurrent clinical and radiologic features of TB" (OI, p444)
    imagen: [5],
    // dx_diferencial: "investigations to exclude alternative causes for deterioration, particularly another opportunistic infection, undetected TB drug resistance, or other cause of treatment failure" (OI, p444)
    dx_diferencial: [5, 4],
    // tx_intervencionista: "Needle aspiration ... may also provide symptom relief (CIII)" (OI, p444); presion intracraneal, capitulo de criptococo
    tx_intervencionista: [5, 4],
    // criterios_uci: "life-threatening manifestations include enlarging cerebral tuberculomas, meningitis, ... cardiac tamponade, ... respiratory failure, ... airway obstruction, and splenic rupture" (OI, p444)
    criterios_uci: [5],
    // seguimiento_hospitalario: "The onset of paradoxical TB-IRIS symptoms is typically between 1 to 4 weeks after ART is initiated ... lasts for 2 to 3 months on average" (OI, p444)
    seguimiento_hospitalario: [5],
    // seguimiento_ambulatorio: "a more gradual tapering of steroids over 2 to 3 months is recommended (BIII)" (OI, p445)
    seguimiento_ambulatorio: [5]
  }
};

export const estigmas = [];
export const biopsia = null;

export const escalaRefs = {
  'Cómo se leen los grados de recomendación': [1],
  'VIH avanzado': [11],
  'Respuesta virológica: las seis definiciones': [1],
  'Frecuencia de carga viral y CD4': [1],
  'Régimen antirretroviral inicial (calculadora disponible)': [1],
  'Profilaxis primaria por CD4 (calculadora disponible)': [10, 2, 3, 6, 5, 4, 8],
  'Suspender y reiniciar la profilaxis (calculadora disponible)': [10, 2, 3, 4, 6, 7],
  'Cuándo empezar el antirretroviral con una oportunista (calculadora disponible)': [1, 2, 3, 4, 6, 7, 9],
  'Gravedad de la neumocistosis y corticoides (calculadora disponible)': [2]
};

export const escalaCalc = {
  'Régimen antirretroviral inicial (calculadora disponible)': 'regimenInicialVih',
  'Profilaxis primaria por CD4 (calculadora disponible)': 'profilaxisPrimariaVih',
  'Suspender y reiniciar la profilaxis (calculadora disponible)': 'suspenderProfilaxisVih',
  'Cuándo empezar el antirretroviral con una oportunista (calculadora disponible)': 'inicioTarOportunista',
  'Gravedad de la neumocistosis y corticoides (calculadora disponible)': 'neumocistosis'
};

export const compGroups = [
  { title: 'La infección y su tratamiento', items: ['Infección por VIH: diagnóstico y evaluación inicial', 'Infección aguda y reciente por VIH', 'Tratamiento antirretroviral inicial', 'Fallo virológico y cambio de tratamiento', 'Coinfección por hepatitis B'] },
  { title: 'Infecciones oportunistas', items: ['Neumonía por Pneumocystis', 'Toxoplasmosis encefálica', 'Criptococosis meníngea', 'Tuberculosis en la persona con VIH', 'Enfermedad diseminada por el complejo Mycobacterium avium', 'Enfermedad por citomegalovirus', 'Candidiasis mucocutánea', 'Leucoencefalopatía multifocal progresiva'] },
  { title: 'Complicación del tratamiento', items: ['Síndrome inflamatorio de reconstitución inmune'] }
];

export const complicacionesIntro = 'Las fichas van en dos niveles. Las CINCO primeras son la infección por VIH y su tratamiento; las NUEVE restantes son sus complicaciones, ocho infecciones oportunistas y el síndrome de reconstitución inmune, y su definición dice de qué dependen. El sarcoma de Kaposi se trata en el tema de Cáncer cutáneo no melanoma.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_tips: 'Cuándo empezar el antirretroviral',
  criterios_trasplante: 'Profilaxis y prevención',
  monitorizacionTitulo: 'Vigilancia en el hospital',
  prevencion: 'Prevención de la transmisión y de las oportunistas'
};

export const diagnosticoIntro = 'El diagnóstico de VIH empieza con una prueba que busca a la vez antígeno p24 y anticuerpos, y la infección aguda puede exigir el ARN. Confirmado, la evaluación inicial pide carga viral, CD4, genotipo de resistencias, hepatitis y analítica, y busca según el CD4 las infecciones que no pueden esperar.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Umbrales' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'VIH', color: '#8a3d62', target: 'definicion' },
  branches: [
    { title: 'Confirmar y evaluar', sub: 'Antígeno, ARN, CD4', color: '#3d5a73', target: 'diagnostico' },
    { title: 'Tratar ya', sub: 'A todos, cuanto antes', color: '#2e6b6b', target: 'complicaciones' },
    { title: 'Según el CD4', sub: 'Profilaxis y cribado', color: '#8a6a1f', target: 'clasificacion', leaves: [
      { title: '<200', sub: 'Pneumocystis', color: '#3d5a73', target: 'clasificacion' },
      { title: '<100', sub: 'Toxoplasma si IgG+', color: '#9c3a52', target: 'clasificacion' },
      { title: '≤100', sub: 'Antígeno criptocócico', color: '#7b4b8a', target: 'clasificacion' },
      { title: '<50', sub: 'MAC si no se trata', color: '#4a6b2e', target: 'clasificacion' }
    ] },
    { title: 'Oportunistas', sub: 'Cada una con su ficha', color: '#8c3a34', target: 'complicaciones' },
    { title: 'Seguir', sub: 'Carga, CD4, adherencia', color: '#6b4a2e', target: 'seguimiento' }
  ]
};

export const diagCites = { laboratorio: [1], no_invasivos: [1, 3, 4, 5], imagen: [2, 5, 3, 9, 7] };
export const clasificacionCite = [1];
export const seguimientoCite = [1];
export const figurasDefinicion = ['profilaxis-cd4'];
export const figurasClasificacion = ['inicio-tar'];

export const figuras = {
  'profilaxis-cd4': {
    titulo: 'Qué hacer según el recuento de CD4',
    fuente: 'Guía NIH/CDC/HIVMA-IDSA de oportunistas, Tabla 1 y capítulos de Pneumocystis, toxoplasma, criptococo, MAC y tuberculosis.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>CD4 (células/mm³)</th><th>Qué se hace</th><th>Con qué</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Cualquiera</td><td>Tratar la tuberculosis latente si la prueba es positiva (AI) o hay contacto estrecho (AII)</td><td>3HP, 3HR, 4R, isoniazida o 1HP según el antirretroviral</td></tr>
            <tr><td class="figure-org">100 a 200</td><td>Pneumocystis si la carga es <span class="figure-tag dys">detectable</span> (AI)</td><td>Cotrimoxazol diario (AI)</td></tr>
            <tr><td class="figure-org">Menos de 200</td><td>IgG de Toxoplasma (BIII)</td><td>Educación para evitar la exposición</td></tr>
            <tr><td class="figure-org">100 o menos</td><td>Antígeno criptocócico en suero (AII): <span class="figure-tag">es cribado, no profilaxis</span></td><td>Si es positivo, estudiar el LCR (BIII)</td></tr>
            <tr><td class="figure-org">Menos de 100</td><td><span class="figure-tag fail">Pneumocystis siempre</span> (AIII) y toxoplasma si IgG positiva (AII)</td><td>Cotrimoxazol de doble dosis diario cubre los dos</td></tr>
            <tr><td class="figure-org">Menos de 50</td><td>MAC solo si no se trata, hay viremia o no hay régimen supresor (AI); <span class="figure-tag">no</span> si se empieza el antirretroviral ya (AII)</td><td>Azitromicina semanal (AI)</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">Además, en zonas endémicas: histoplasmosis con CD4 de 150 o menos y alto riesgo (BI, itraconazol), y coccidioidomicosis con serología positiva nueva y CD4 menor de 250 (BIII, fluconazol). La candida y el citomegalovirus <strong>no</strong> llevan profilaxis primaria de rutina.</div>`
  },
  'inicio-tar': {
    titulo: 'Cuándo empezar el antirretroviral si hay una oportunista',
    fuente: 'HHS, antirretrovirales (inicio y coinfección con tuberculosis) y guía de oportunistas, capítulos correspondientes.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Situación</th><th>Antirretroviral</th><th>Grado</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Sin tratamiento eficaz de la oportunista (por ejemplo, LMP)</td><td><span class="figure-tag fail">de inmediato</span></td><td>AII (LMP)</td></tr>
            <tr><td class="figure-org">MAC diseminado</td><td>lo antes posible, mejor a la vez</td><td>BIII</td></tr>
            <tr><td class="figure-org">Citomegalovirus</td><td>como tarde 1 a 2 semanas tras su tratamiento</td><td>CIII</td></tr>
            <tr><td class="figure-org">Neumocistosis</td><td>en las 2 primeras semanas</td><td>AI</td></tr>
            <tr><td class="figure-org">Tuberculosis, CD4 menor de 50</td><td>en las 2 primeras semanas</td><td>AI</td></tr>
            <tr><td class="figure-org">Tuberculosis, CD4 de 50 o más</td><td>de 2 a 8 semanas</td><td>AI</td></tr>
            <tr><td class="figure-org">Meningitis tuberculosa</td><td><span class="figure-tag dys">diferir</span> hasta controlarla y tras 2 semanas o más de antituberculosos</td><td>AIII</td></tr>
            <tr><td class="figure-org">Meningitis criptocócica</td><td><span class="figure-tag dys">diferir</span> 4 a 6 semanas</td><td>AI</td></tr>
            <tr><td class="figure-org">Criptococosis fuera del SNC</td><td>esperar 2 semanas</td><td>BIII</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">La regla es empezar pronto. Las excepciones que se difieren son las meningitis, porque en el cráneo la inflamación de la reconstitución inmune no tiene a dónde ir: en un ensayo, empezar precozmente en la meningitis criptocócica subió la mortalidad a 6 meses del 30 al 45%. En toxoplasmosis no hay datos propios; muchos empiezan a las 2 o 3 semanas.</div>`
  }
};
