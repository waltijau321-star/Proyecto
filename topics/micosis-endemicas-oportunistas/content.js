// topics/micosis-endemicas-oportunistas/content.js - Micosis endémicas y oportunistas (módulo 133, Infectología,
// "Infecciones tropicales, zoonosis y parasitosis"); cubre el ítem del temario "Micosis endémicas e infecciones
// oportunistas (histoplasmosis, coccidioidomicosis, criptococosis, neumocistosis)". La criptococosis y la neumonía por
// Pneumocystis ya tienen ficha completa en `vih-oportunistas` ("Criptococosis meníngea", que incluye la criptococosis
// fuera del sistema nervioso y la antigenemia aislada, y "Neumonía por Pneumocystis"): este tema remite a ellas con
// texto en lugar de repetirlas.
//
// Fuentes, leídas antes de escribir:
//   [1] Galgiani 2016, guía de la IDSA de coccidioidomicosis (Clin Infect Dis 2016;63(6):e112-46), en el repo, texto
//       extraído entero. Leídas las 54 recomendaciones y todos los resúmenes de la evidencia (págs. e112 a e141). Sin
//       cláusula contra la minería de texto ni contra el software (solo "All rights reserved", como la de candidiasis
//       de 2016 que ya se usó). Pasajes literales que sostienen lo que más pesa:
//         - "If treatment is begun in nonpregnant adults, the treatment should be an orally absorbed azole antifungal
//           (eg, fluconazole) at a daily dose of >=400 mg (strong, low)" (rec. 4).
//         - "we recommend no antifungal treatment for an asymptomatic pulmonary nodule due to coccidioidomycosis
//           (strong, very low)" (rec. 6).
//         - "For CM, we recommend azole treatment for life (strong, moderate)" (rec. 23).
//         - Los indicadores de gravedad de la neumonía primaria (pág. e122): "weight loss of >10%, intense night sweats
//           persisting for >3 weeks, infiltrates involving more than half of 1 lung or portions of both lungs,
//           prominent or persistent hilar adenopathy, anticoccidioidal CF antibody titers in excess of 1:16, inability
//           to work, or symptoms that persist for >2 months".
//   [2] Barros N, Wheat JL, Hage C. Pulmonary Histoplasmosis: A Clinical Update. J Fungi 2023;9(2):236, PMC9964986,
//       licencia CC BY 4.0, leída entera (incluidas las tablas 1 a 4). Sostiene toda la histoplasmosis fuera del VIH.
//       Pasajes: "In mild-to-moderate cases, treatment is usually unnecessary, though Itraconazole ... should be given
//       to patients with symptoms lasting over 1 month"; "All patients with CCPH should receive therapy"; "Antifungal
//       therapy has no role in the management of mediastinal fibrosis".
//   [3] NIH/CDC/HIVMA-IDSA, guía de infecciones oportunistas en el VIH, capítulo "Histoplasmosis", actualizado el
//       13/09/2019 y revisado el 10/01/2024 (págs. O-1 a O-8 del PDF de 742 págs.). Pasajes: "patients with moderately
//       severe to severe disseminated histoplasmosis should be treated with IV liposomal amphotericin B (3 mg/kg
//       daily) for >=2 weeks or until they clinically improve (AI)"; "The echinocandins do not have activity against
//       H. capsulatum and should not be used to treat patients with histoplasmosis (AIII)".
//   [4] La misma guía, capítulo "Coccidioidomycosis", actualizado el 16/02/2021 y revisado el 10/01/2024 (págs. F-1 a
//       F-8). Pasaje: "Relapse has been reported in 80% of patients after stopping triazoles; therefore, suppressive
//       therapy should be lifelong (AII)".
//
// Excluida: la actualización de la IDSA 2025 de histoplasmosis (Arnold, Clin Infect Dis 2025;81(9):i27-32), que está
// en el repo. Su nota de derechos exige autorización escrita de la IDSA para "incorporate the guidelines into any
// product, including, but not limited to, clinical decision support software or any other software product". Con el
// mismo criterio de prudencia que en el tema de ITU, no se usó nada de ella. Además es parcial (solo el nódulo y la
// pulmonar aguda leve o moderada): la histoplasmosis la sostiene [2], que es abierta y cubre todas las formas.
//
// Incoherencias de las fuentes y cómo se resolvieron:
//   - [2] se contradice en la diseminada leve a moderada: la tabla 3 dice itraconazol 6 a 12 semanas en el
//     inmunocompetente, y el texto dice "at least 1 year ... until all clinical findings have resolved and Histoplasma
//     antigen ... below 2 ng/mL". Se usa el texto, que es lo que dice también [3] (al menos 12 meses).
//   - [2] da para la mediastinitis fibrosante "20-40 years" en el texto y "20-30 y" en la tabla 4. Se usa el texto.
//   - Niveles de itraconazol: [3] pide una concentración aleatoria de 1 a 2 µg/mL (itraconazol más hidroxiitraconazol)
//     y señala más efectos adversos por encima de 4; [2] pide que la suma sea de al menos 2. Se escriben las dos cifras
//     con su fuente, en la ficha de la diseminada.
//   - Antirretroviral en la coccidioidomicosis: [1] no lo retrasa (rec. 52, fuerte, baja); [4], de 2021 y propia del
//     VIH, considera prudente diferirlo 4 a 6 semanas con CD4 menor de 100 y enfermedad diseminada o del sistema
//     nervioso central (BIII). En la persona con VIH manda [4].
//
// No se escribe: la dosis de fluconazol del recién nacido (rec. 43 de [1]), porque en esta app el neonato se dosifica
// con las referencias neonatales; el manejo de la exposición en el laboratorio, que [1] da sin recomendaciones
// graduadas; la criptococosis y la neumocistosis fuera del VIH, sin fuente en el repo; la blastomicosis y la
// paracoccidioidomicosis, que no entran en el ítem.

export const meta = {
  id: 'micosis-endemicas-oportunistas',
  titulo: 'Micosis endémicas y oportunistas',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#8a5a3a'
};

export const definicionText = `<p style="margin:0 0 14px;">Las <strong>micosis endémicas</strong> las causan hongos dimórficos que viven en el suelo de regiones concretas: <strong>Histoplasma capsulatum</strong>, en suelos ricos en excrementos de aves o guano de murciélago, con su mayor endemia en los valles de los ríos Misisipi y Ohio y en Centroamérica y Sudamérica, y <strong>Coccidioides immitis y C. posadasii</strong>, en el suelo de zonas áridas del suroeste de Estados Unidos, México, Centroamérica y Sudamérica. Se adquieren al inhalar las esporas. La mayoría de las infecciones no da síntomas o da un cuadro respiratorio que se resuelve solo, y el desenlace depende sobre todo de la inmunidad celular: con VIH avanzado, trasplante, corticoides o anti-TNF aparecen las formas graves y diseminadas.</p>
<p style="margin:0 0 14px;">El dato que lleva al diagnóstico es la residencia o el viaje a una zona endémica: la histoplasmosis aguda y la coccidioidomicosis primaria se confunden con una neumonía bacteriana adquirida en la comunidad, la histoplasmosis crónica con la tuberculosis y los nódulos con el cáncer. La coccidioidomicosis viene de la guía de la IDSA de 2016; la histoplasmosis, de una revisión clínica de 2023; y las dos en la persona con VIH, de la guía de infecciones oportunistas. La criptococosis y la neumocistosis, que también entran en este bloque del temario, tienen su ficha completa en el tema de VIH e infecciones oportunistas.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1, p. 2 (Coccidioides, suroeste de Estados Unidos), y 2, resumen (Histoplasma, Misisipi y Ohio).
export const definicionCite = [1, 2];
export const bibliografia = [
  'Galgiani JN, Ampel NM, Blair JE, Catanzaro A, Geertsma F, Hoover SE, et al. 2016 Infectious Diseases Society of America (IDSA) Clinical Practice Guideline for the Treatment of Coccidioidomycosis. Clin Infect Dis. 2016;63(6):e112-46. doi:10.1093/cid/ciw360',
  'Barros N, Wheat JL, Hage C. Pulmonary Histoplasmosis: A Clinical Update. J Fungi (Basel). 2023;9(2):236. doi:10.3390/jof9020236',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Histoplasmosis. NIH, CDC, HIVMA/IDSA. Updated September 13, 2019; reviewed January 10, 2024. https://clinicalinfo.hiv.gov/',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Coccidioidomycosis. NIH, CDC, HIVMA/IDSA. Updated February 16, 2021; reviewed January 10, 2024. https://clinicalinfo.hiv.gov/'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en una histoplasmosis',
      tituloB: 'Lo que hace pensar en una coccidioidomicosis',
      compensada: 'Fiebre, cefalea, tos seca y molestia torácica de 7 a 21 días después de remover tierra con excrementos de aves o guano de murciélago, demoler o remodelar edificios viejos, limpiar gallineros o explorar cuevas, con opacidades parcheadas y adenopatías hiliares. En el fumador con EPOC, tos productiva, pérdida de peso, sudoración nocturna y hemoptisis con cavidades apicales que parecen tuberculosis y no se confirman. En el inmunodeprimido, sobre todo con VIH y menos de 150 CD4, fiebre, pérdida de peso, hepatoesplenomegalia, citopenias, diarrea y lesiones cutáneas.',
      descompensada: 'Una neumonía adquirida en la comunidad de 1 a 4 semanas después de vivir o viajar por las zonas áridas del suroeste de Estados Unidos, México, Centroamérica o Sudamérica, a menudo con eritema nudoso o multiforme, artralgias simétricas, sudoración nocturna y una fatiga que impide trabajar. Las adenopatías hiliares, los infiltrados de los lóbulos superiores, los nódulos y la eosinofilia la separan de la neumonía bacteriana. Más tarde, una úlcera cutánea crónica, un absceso, un dolor óseo o lumbar intenso o una cefalea persistente hacen pensar en la diseminación.'
    },
    laboratorio: [
      { prueba: 'Antígeno de Histoplasma en orina y suero', utilidad: 'Positivo en 92% de la diseminada progresiva (95% en el VIH avanzado y 73% en el inmunocompetente), 83% de la pulmonar aguda, 88% de la crónica y solo 30% de la subaguda. Algo más sensible en orina; pedir los dos aumenta la detección. El cuantitativo sirve para seguir la respuesta y detectar la recaída. Tiene reacción cruzada completa con Blastomyces y parcial con Coccidioides, Aspergillus, Paracoccidioides, Sporothrix y Talaromyces.' },
      { prueba: 'Antígeno de Histoplasma en lavado broncoalveolar y LCR', utilidad: 'En el lavado de la histoplasmosis pulmonar es positivo en 93%, y sumado a la citología llega a 97%. En el LCR de la histoplasmosis del sistema nervioso central es positivo en 78% con una especificidad de 97%, y sumado a la IgG en LCR detecta 98%.' },
      { prueba: 'Anticuerpos contra Histoplasma', utilidad: 'Tardan de 4 a 8 semanas en aparecer y pueden faltar en el inmunodeprimido. Fijación del complemento de 1:8 o más en la mayoría; de 1:32 o más, más sugestiva de infección activa; un aumento de 4 veces en 2 semanas indica infección aguda. La banda H por inmunodifusión confirma infección aguda pero aparece solo en 20%; la banda M, en hasta 80%, no separa la infección activa de la pasada. Sirven donde el antígeno falla: granuloma y fibrosis mediastínicos.' },
      { prueba: 'Cultivo e histopatología de Histoplasma', utilidad: 'El cultivo es la referencia, pero tarda de 2 a 3 semanas y hasta 8. Rinde más en sangre o médula ósea en la diseminada (de 60% a 90% en el VIH avanzado) y en esputo o lavado en la crónica, y poco en la aguda. La histología con plata de Grocott o PAS muestra levaduras ovoides pequeñas de gemación estrecha, casi siempre dentro de macrófagos.' },
      { prueba: 'Serología de Coccidioides', utilidad: 'EIA de IgM e IgG para el cribado, muy sensible pero con falsos positivos, sobre todo de la IgM; si es positivo, se confirma con inmunodifusión y fijación del complemento, que sirven también para el seguimiento. Cualquier anticuerpo positivo suele indicar infección reciente o activa, porque se negativizan al resolverse. Puede tardar semanas en positivizarse: repetirla cada 1 a 2 semanas si el paciente sigue enfermo sin diagnóstico.' },
      { prueba: 'Título de fijación del complemento de Coccidioides', utilidad: 'Por encima de 1:16 es uno de los indicadores de gravedad de la neumonía primaria. Es más alto en la enfermedad diseminada como grupo, pero no basta para diagnosticarla ni para descartarla. En el seguimiento debe bajar; un aumento de más del doble sugiere recaída o empeoramiento.' },
      { prueba: 'Cultivo y antígeno de Coccidioides', utilidad: 'Crece en 3 a 7 días en los medios habituales y es un riesgo grave para el personal del laboratorio: avisar cuando se sospecha. Los hemocultivos rara vez son positivos, casi solo en la neumonía difusa. El antígeno en orina, suero y otros líquidos sirve sobre todo en la diseminada extratorácica, y en el LCR parece muy sensible y específico para la meningitis.' }
    ],
    no_invasivos: [
      { metodo: 'Frotis de sangre periférica', interpretacion: 'En la histoplasmosis diseminada grave puede mostrar las levaduras dentro de los leucocitos.', cutoff: 'Levaduras de 2 a 4 µm' },
      { metodo: 'Lavado broncoalveolar con antígeno y citología', interpretacion: 'En la histoplasmosis pulmonar la combinación detecta casi todos los casos; la citología sola, menos de la mitad en la forma aguda.', cutoff: 'Sensibilidad combinada de 97%' },
      { metodo: 'Prueba cutánea de Coccidioides', interpretacion: 'Positiva confirma una infección pasada, pero no prueba que un nódulo sea coccidioidal; negativa no lo descarta.', cutoff: 'Infección previa, no actividad' }
    ],
    imagen: [
      { modalidad: 'Radiografía y TC de tórax en la histoplasmosis', hallazgos: 'Aguda: opacidades parcheadas difusas con adenopatías hiliares y mediastínicas. Crónica: cavidades de pared gruesa en los lóbulos superiores, sobre todo el derecho, sobre un pulmón enfisematoso. Diseminada: infiltrado reticulonodular difuso de tipo miliar, aunque la radiografía puede ser normal. Fibrosis mediastínica: calcificación intensa subcarinal en la TC.' },
      { modalidad: 'TC y PET del nódulo coccidioidal', hallazgos: 'Ante un nódulo solitario no calcificado, la TC busca otras lesiones y adenopatías, y la PET se usa si mide 8 a 10 mm o más; la captación del granuloma coccidioidal se solapa con la del cáncer.' },
      { modalidad: 'RM con gadolinio en la meningitis coccidioidal', hallazgos: 'Alterada en cerca de la mitad al diagnóstico: hidrocefalia, inflamación basal, infartos vasculíticos y, rara vez, absceso o masa. Una RM normal no la descarta.' },
      { modalidad: 'TC y RM de la columna', hallazgos: 'En la coccidioidomicosis vertebral, la TC muestra mejor la destrucción ósea y la RM los discos, los tejidos blandos y los abscesos; las radiografías valoran la estabilidad.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La histoplasmosis se clasifica por su forma clínica, que decide si se trata y con qué: pulmonar aguda, subaguda, nódulo y crónica cavitada; mediastínica (adenitis, granuloma y fibrosis); y diseminada progresiva, que se divide en leve a moderada y moderadamente grave a grave. En la coccidioidomicosis, la guía de oportunistas describe cuatro síndromes: neumonía focal, neumonía difusa, enfermedad extratorácica (meningitis, hueso y articulación y otros sitios) y serología positiva sin foco. La guía de la IDSA ordena el manejo por presentación y por huésped: trasplante, biológicos, embarazo y VIH.',
    escalas: [
      { nombre: 'Neumonía coccidioidal primaria: tratar u observar (calculadora disponible)', componentes: 'Gravedad: pérdida de peso de más de 10%, sudoración nocturna intensa más de 3 semanas, infiltrados de más de la mitad de un pulmón o de partes de ambos, adenopatía hiliar prominente o persistente, fijación del complemento por encima de 1:16, incapacidad para trabajar, síntomas de más de 2 meses u hospitalización. Huésped: diabetes, fragilidad por edad o comorbilidad, inmunodepresión, embarazo.', formula: 'Tratar si la enfermedad es muy debilitante, extensa o hay diabetes o fragilidad; los indicadores de gravedad orientan, sin estar validados. Sin ellos: educación, observación y rehabilitación.', interpretacion: 'Si se trata, fluconazol 400 mg al día o más en el adulto no embarazado, de 3 a 6 meses o más según la respuesta. Punción lumbar solo con cefalea inusual, progresiva o persistente, alteración mental, vómitos inexplicados o un déficit focal nuevo.' },
      { nombre: 'Histoplasmosis: forma, gravedad y tratamiento (calculadora disponible)', componentes: 'Forma clínica; gravedad (leve a moderada o moderadamente grave a grave); huésped inmunocompetente o inmunodeprimido; duración de los síntomas; afectación meníngea; embarazo.', formula: 'Pulmonar aguda leve a moderada de menos de 4 semanas: casi nunca se trata. Más de 4 semanas: itraconazol 6 a 12 semanas. Grave: anfotericina B lipídica 1 a 2 semanas y luego itraconazol. Nódulo y fibrosis mediastínica: sin antifúngico. Crónica cavitada: itraconazol al menos 1 año.', interpretacion: 'Diseminada: siempre se trata, al menos 12 meses; en la grave, anfotericina B liposomal de inicio. El inmunodeprimido con una forma pulmonar leve recibe itraconazol 12 meses.' },
      { nombre: 'Histoplasmosis y coccidioidomicosis en el VIH: cuándo suspender (calculadora disponible)', componentes: 'Micosis; profilaxis primaria o tratamiento de mantenimiento; CD4 y tiempo con ese CD4; carga viral; tiempo de azol; hemocultivos; antígeno de Histoplasma; forma de la coccidioidomicosis.', formula: 'Histoplasmosis: suspender el mantenimiento con más de 1 año de azol, hemocultivos negativos, antígeno por debajo del límite de cuantificación, carga viral indetectable y CD4 mayor de 150 al menos 6 meses. Coccidioidomicosis focal: suspender tras 3 a 6 meses con respuesta, CD4 de 250 o más y supresión viral.', interpretacion: 'La meningitis coccidioidal no se suspende nunca. La difusa o diseminada no meníngea dura al menos 12 meses y se decide con un experto. Reanudar la histoplasmosis si el CD4 baja de 150.' },
      { nombre: 'Pruebas de Histoplasma según la forma clínica', componentes: 'Antígeno, anticuerpos, histopatología y cultivo.', formula: 'Aguda: antígeno 83%, anticuerpos 64%. Subaguda: antígeno 30%, anticuerpos 95%. Crónica cavitada: antígeno 88%, anticuerpos 83%, cultivo 67%. Diseminada progresiva: antígeno 92%, anticuerpos 75%, histopatología 76%, cultivo 74%.', interpretacion: 'Mediastínica: anticuerpos habitualmente positivos en las tres formas; antígeno a veces positivo en la adenitis, habitualmente negativo en el granuloma y negativo en la fibrosis. En la aguda, antígeno con anticuerpos por EIA es la mejor combinación.' },
      { nombre: 'Presión del LCR en la meningitis coccidioidal', componentes: 'Presión de apertura en mm de agua.', formula: 'De 180 a 250: preocupa, sin intervención específica. De 250 o más: intervención urgente. Extraer LCR hasta bajarla a 50% de la de apertura o a 200, lo que sea mayor, al menos a diario durante 4 días, hasta que se estabilice por debajo de 250.', interpretacion: 'Casi ningún paciente con presión alta se resuelve sin una derivación permanente: RM cerebral precoz y consulta neuroquirúrgica.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Histoplasmosis pulmonar aguda y subaguda',
      color: '#8a6a2e',
      definicion: 'Infección pulmonar por H. capsulatum tras inhalar sus microconidias. En la aguda los síntomas duran 1 a 2 semanas y hay opacidades bilaterales difusas; en la subaguda los síntomas son más leves y duran semanas o meses, con opacidades focales o parcheadas. En las dos crecen los ganglios hiliares y mediastínicos.',
      fisiopatologia: 'En el alvéolo, las microconidias pasan a levadura y se multiplican dentro de los macrófagos, que las llevan a otros tejidos. El control depende de la respuesta Th1, con interferón gamma y TNF-α, y del granuloma. Más de 90% de los expuestos no tiene síntomas: tras un inóculo bajo enferma menos de 5%, y tras un inóculo alto, hasta 75%.',
      epidemiologia: 'En las zonas de mayor endemia, 80% a 90% de la población se expone a lo largo de la vida. En Centroamérica y Sudamérica la prevalencia de infección puede superar 30%, con seroprevalencias de 0,1% en Chile a casi 90% en zonas de Brasil. En un estudio, el diagnóstico correcto tardó una media de 39,5 días.',
      factores_riesgo: [
        'Remover tierra con excrementos de aves o guano de murciélago',
        'Demoler o remodelar edificios viejos',
        'Limpiar gallineros o explorar cuevas',
        'Exposición a un inóculo alto',
        'Inmunodepresión celular'
      ],
      clinica: 'De 7 a 21 días tras la inhalación: fiebre, malestar, cefalea, debilidad, tos seca y molestia torácica. La mayoría mejora en un mes, aunque algunos síntomas pueden durar meses. Cerca de 5% tiene manifestaciones por hipersensibilidad: eritema nudoso, eritema multiforme, artralgias o artritis.',
      criterios_dx: 'Cuadro compatible tras una exposición en zona endémica y una prueba positiva. En la aguda, el antígeno en orina y suero es lo más sensible (83%), y combinarlo con anticuerpos por EIA es la mejor estrategia. En la subaguda el antígeno cae a 30% y los anticuerpos suben a 95%, porque tardan de 4 a 8 semanas en aparecer. El cultivo es la referencia, pero en estas formas rinde poco.',
      laboratorio: 'Antígeno de Histoplasma en orina y suero: pedir los dos sube la detección de 65% a 83% en la aguda. Anticuerpos: fijación del complemento de 1:32 o más, o aumento de 4 veces en 2 semanas; la banda H confirma infección aguda, pero solo aparece en 20%. El antígeno tiene reacción cruzada completa con Blastomyces.',
      imagen: 'Opacidades parcheadas difusas o infiltrado intersticial, a menudo con adenopatías hiliares y mediastínicas; el árbol en brote es menos frecuente. Al curar quedan nódulos que se calcifican.',
      complementarios: 'Lavado broncoalveolar si no hay diagnóstico: el antígeno es positivo en 93% y, sumado a la citología, la sensibilidad llega a 97%.',
      dx_diferencial: 'Neumonía bacteriana adquirida en la comunidad, la confusión más frecuente; tuberculosis, sarcoidosis y cáncer.',
      tx_farmacologico: 'Leve a moderada en el inmunocompetente: casi nunca hace falta tratar; con síntomas de más de 4 semanas, itraconazol 200 mg cada 8 horas 3 días y luego 200 mg una o dos veces al día durante 6 a 12 semanas. Moderadamente grave o grave: anfotericina B lipídica 3 a 5 mg/kg al día intravenosa 1 a 2 semanas y después itraconazol 200 mg cada 8 horas 3 días y cada 12 horas, hasta 12 semanas en total. Inmunodeprimido: itraconazol 12 meses aunque sea leve.',
      tx_medico: 'Metilprednisolona 0,5 a 1 mg/kg al día intravenosa las primeras 1 a 2 semanas si aparecen complicaciones respiratorias graves.',
      criterios_tips: 'Persona con VIH y CD4 mayor de 300: se maneja igual que el inmunocompetente (AIII). Embarazo: de preferencia anfotericina B, y evitar los azoles en el primer trimestre (BIII). El itraconazol se absorbe de forma irregular: la solución se absorbe mejor que las cápsulas, pero se tolera peor.',
      pronostico: 'La mayoría mejora en un mes sin tratamiento. Una minoría hace consolidaciones extensas, distrés respiratorio o una diseminación progresiva.',
      algoritmo: [
        'Neumonía tras una exposición en zona endémica',
        'Antígeno en orina y suero, y anticuerpos por EIA',
        'Leve y de menos de 4 semanas: observar',
        'Más de 4 semanas: itraconazol 6 a 12 semanas',
        'Grave: anfotericina B lipídica y luego itraconazol'
      ]
    },
    {
      nombre: 'Nódulo pulmonar por Histoplasma',
      color: '#4a5a6b',
      definicion: 'Nódulo pulmonar que queda tras una histoplasmosis resuelta, a veces sin microorganismos vivos. Casi siempre tiene varias calcificaciones y no da síntomas: lo que plantea es distinguirlo del cáncer.',
      epidemiologia: 'Aparece en hasta 57% de la población de zonas endémicas con exposición laboral. En un estudio de granulomas pulmonares resecados de causa desconocida, la histoplasmosis fue la causa identificable más frecuente.',
      criterios_dx: 'Sin tejido no hay una prueba que lo confirme. La serología de Histoplasma puede ayudar a distinguirlo de un cáncer de pulmón. La certeza la dan la histopatología o el cultivo; si no se llega a un diagnóstico, la biopsia pulmonar abierta identifica a menudo una causa infecciosa o inflamatoria.',
      laboratorio: 'Serología de Histoplasma. En la biopsia, granulomas con o sin caseificación y, con tinción de plata de Grocott o PAS, levaduras ovoides pequeñas de gemación estrecha.',
      imagen: 'Nódulos, casi siempre con varias calcificaciones. La PET con FDG no distinguió el nódulo benigno del cáncer ni redujo las biopsias en un estudio; en otro, la PET-TC de doble tiempo los separó con un valor predictivo positivo de 80% y negativo de 100%.',
      dx_diferencial: 'Cáncer de pulmón; sarcoidosis y enfermedades reumatológicas, de aspecto parecido.',
      tx_farmacologico: 'No requiere antifúngico.',
      tx_intervencionista: 'Toma de tejido según los factores de riesgo del paciente y las características del nódulo.',
      criterios_tips: 'Antes de empezar un inmunosupresor hay que descartar la histoplasmosis: los corticoides pueden desencadenar una diseminación progresiva.',
      seguimiento_ambulatorio: 'Nódulo menor de 6 mm: puede bastar una TC anual. Mayor de 8 mm: seguimiento más estrecho, con TC a los 3 meses, o toma de tejido.',
      algoritmo: [
        'Nódulo en un paciente de zona endémica',
        'Riesgo de cáncer y características del nódulo',
        'TC seriada o toma de tejido',
        'Sin antifúngico',
        'Descartarla antes de inmunosuprimir'
      ]
    },
    {
      nombre: 'Histoplasmosis pulmonar crónica cavitada',
      color: '#8c3a34',
      definicion: 'Forma crónica de meses a años de evolución que imita a la tuberculosis, casi siempre en mayores de 50 años con enfermedad pulmonar estructural; es rara sin una enfermedad pulmonar crónica.',
      epidemiologia: 'De 2% a 8% de las histoplasmosis. En la década de 1950, 7,2% de los pacientes de un sanatorio de tuberculosis de Missouri la tenían; en zonas endémicas con pocos recursos, parte de las tuberculosis con baciloscopia, cultivo y GeneXpert negativos probablemente lo sean.',
      factores_riesgo: [
        'Enfermedad pulmonar obstructiva crónica y enfisema',
        'Tabaquismo',
        'Edad avanzada',
        'Sexo masculino',
        'Inmunodepresión'
      ],
      clinica: 'Síntomas de bajo grado como los de la tuberculosis: tos con más expectoración, pérdida de peso, anorexia, fiebre y escalofríos, sudoración nocturna y hemoptisis.',
      criterios_dx: 'Sospecha clínica con pruebas de laboratorio: el cultivo respiratorio es positivo en 30% a 46%, hasta 67% en el lavado bronquial; el antígeno en lavado broncoalveolar u orina en 87,5%; y la serología en 74% a 95%, con fijación del complemento de 1:16 o más en 75%.',
      laboratorio: 'Cultivo de esputo y de lavado bronquial, antígeno en lavado broncoalveolar u orina, y serología por fijación del complemento e inmunodifusión.',
      imagen: 'Cavidades de pared gruesa en los lóbulos superiores, con más frecuencia en el ápice derecho, engrosamiento pleural apical y granulomas calcificados previos; las adenopatías hiliares o mediastínicas son raras. En las series antiguas la cavitación era casi universal (98%); en las recientes aparece en cerca de 30%.',
      dx_diferencial: 'Tuberculosis, la confusión clásica: con baciloscopia, cultivo y GeneXpert negativos en una zona endémica, pensar en esta forma. Sarcoidosis.',
      tx_farmacologico: 'Todos se tratan: itraconazol 200 mg cada 8 horas 3 días y luego una o dos veces al día durante al menos 1 año; algunos expertos lo alargan a 18 a 24 meses por el riesgo de recaída.',
      pronostico: 'El tratamiento reduce la mortalidad y hace regresar los infiltrados en dos tercios de los casos. Recae de 10% a 20%.',
      algoritmo: [
        'EPOC con cavidades apicales y tuberculosis no confirmada',
        'Cultivo, antígeno y serología de Histoplasma',
        'Itraconazol al menos 1 año',
        'Vigilar la recaída'
      ]
    },
    {
      nombre: 'Histoplasmosis mediastínica',
      color: '#5a4a6b',
      definicion: 'Tres cuadros distintos: la adenitis mediastínica, que acompaña a la histoplasmosis aguda; el granuloma mediastínico, ganglios agrandados por inflamación granulomatosa con una cápsula fibrosa; y la mediastinitis fibrosante, tejido fibroso invasivo que envuelve las estructuras del mediastino por una respuesta anómala a una infección previa. Hoy se piensa que el granuloma y la fibrosis son síndromes independientes.',
      fisiopatologia: 'En la mediastinitis fibrosante, su asociación con HLA-A2 y con HLA-DQB1*04:02 sugiere una respuesta inmune anómala, y los infiltrados tienen muchos linfocitos B CD20 en la periferia de la lesión.',
      epidemiologia: 'Adenitis: casi siempre en menores de 20 años. Granuloma: a cualquier edad por encima de los 2 años. Fibrosis: típicamente de 20 a 40 años.',
      clinica: 'Adenitis: fiebre con ensanchamiento mediastínico; puede comprimir la vía aérea, el esófago o la vena cava superior. Granuloma: síntomas según su sitio; el paratraqueal derecho da síndrome de vena cava superior o afecta la ácigos, el hiliar comprime vasos pulmonares y bronquios, y el que toca el esófago da disfagia. Fibrosis: síntomas tardíos y bruscos cuando estrecha la vía aérea, el esófago o los grandes vasos; lo más frecuente es la hemoptisis, y también disnea, dolor torácico, disfagia, síndrome de vena cava superior e insuficiencia cardiaca, sin fiebre ni sudoración.',
      criterios_dx: 'Adenitis: radiografía con el cuadro clínico y las pruebas no invasivas de la histoplasmosis aguda. Granuloma: serología habitualmente positiva con antígeno negativo; levaduras a veces en la histología, rara vez en el cultivo. Fibrosis: TC con proliferación mediastínica muy calcificada, serología a menudo positiva y antígeno y cultivo negativos.',
      laboratorio: 'Antígeno: puede ser positivo en la adenitis, suele ser negativo en el granuloma y es negativo en la fibrosis. Anticuerpos: habitualmente positivos en las tres.',
      imagen: 'Adenitis: ganglios grandes no calcificados. Granuloma: masa grande con calcificación difusa o subcapsular, sobre todo paratraqueal derecha; con cápsula fina, de 5 mm o menos, no suele dar síntomas, y con cápsula de más de 10 mm puede invadir estructuras vecinas. Fibrosis: subcarinal, con calcificación intensa en la TC y captación intensa en la PET; la radiografía engaña porque la masa queda detrás de la silueta cardiaca.',
      tx_medico: 'Adenitis con síntomas importantes: antiinflamatorios no esteroideos.',
      tx_farmacologico: 'Adenitis: como la histoplasmosis aguda; el antifúngico no suele estar indicado, porque no hay pruebas de que evite la progresión, pero se considera si el paciente recibe corticoides. Granuloma sin síntomas: nada; con obstrucción o dolor: itraconazol 6 a 12 semanas, sin ensayos que lo prueben. Fibrosis: el antifúngico no tiene papel; en 3 pacientes, rituximab semanal 4 dosis con itraconazol redujo la inflamación en la PET-TC y mejoró la clínica.',
      tx_intervencionista: 'Fibrosis: stents para las estenosis y embolización de arterias bronquiales para la hemoptisis. El desbridamiento quirúrgico y la neumonectomía tienen una mortalidad de hasta 20%.',
      pronostico: 'La adenitis suele resolverse sola. En la fibrosis se han descrito autoamputaciones de un pulmón por oclusión de la arteria pulmonar derecha.',
      algoritmo: [
        'Masa o adenopatías mediastínicas en zona endémica',
        'Adenitis: como la aguda; AINE si hay síntomas',
        'Granuloma con obstrucción o dolor: itraconazol',
        'Fibrosis: stents o embolización, sin antifúngico'
      ]
    },
    {
      nombre: 'Histoplasmosis diseminada progresiva',
      color: '#8c3a34',
      definicion: 'Enfermedad que no mejora tras al menos 3 semanas de observación, con hallazgos físicos, radiológicos o de laboratorio de afectación de tejidos fuera del pulmón. Siempre se trata.',
      fisiopatologia: 'La diseminación asintomática más allá del pulmón es frecuente en la infección inicial, y la controla la inmunidad celular. Si esta cae, puede reactivarse un foco quiescente adquirido años antes, el mecanismo presumido de los casos en zonas no endémicas.',
      epidemiologia: 'El inmunodeprimido tiene al menos 10 veces más probabilidad de hacerla; también predisponen la infancia y la edad mayor de 55 años. En la persona con VIH de zona endémica la incidencia anual puede acercarse a 5%, y en Guayana Francesa y Colombia es la enfermedad definitoria de SIDA más frecuente. En el VIH, más de 95% se presenta diseminada.',
      factores_riesgo: [
        'VIH avanzado con CD4 menor de 150',
        'Trasplante de órgano sólido',
        'Inhibidores del TNF-α',
        'Inhibidores de la tirosina cinasa de Bruton, de JAK y de PI3K, y alemtuzumab',
        'Corticoides',
        'Hemopatías malignas, como la leucemia linfocítica crónica',
        'Inmunodeficiencias primarias y linfopenia CD4',
        'Infancia y edad mayor de 55 años'
      ],
      clinica: 'Fiebre, fatiga, pérdida de peso y hepatoesplenomegalia; tos, dolor torácico y disnea en cerca de la mitad. Adenopatías fuera del tórax, lesiones cutáneas y del sistema nervioso central. La afectación digestiva es frecuente e imita al citomegalovirus: diarrea, dolor abdominal, engrosamiento de la mucosa y úlceras. Cerca de 10% hace choque y fallo multiorgánico. Puede dar alteraciones electrolíticas graves por afectación de las suprarrenales, hipercalcemia mediada por vitamina D y síndrome hemofagocítico.',
      criterios_dx: 'Antígeno de Histoplasma en orina o suero: con el ensayo cuantitativo, positivo en 100% de las orinas y 92% de los sueros de pacientes con SIDA y enfermedad diseminada. El cultivo de sangre por lisis-centrifugación, médula ósea, secreciones respiratorias u otros sitios es positivo en más de 85%, pero tarda semanas. La histopatología muestra levaduras con gemación de 2 a 4 µm. Meningitis: un antígeno o un anticuerpo positivo en LCR es diagnóstico.',
      laboratorio: 'Citopenias, transaminasas altas y LDH alta. En la forma grave, el frotis de sangre periférica puede mostrar las levaduras dentro de los leucocitos. La serología es menos útil que el antígeno en el SIDA con enfermedad diseminada. LCR de la meningitis: pleocitosis linfocitaria, proteínas altas y glucosa baja, con cultivo positivo en 38%.',
      imagen: 'Infiltrado reticulonodular difuso de tipo miliar, a veces con adenopatías mediastínicas grandes; la imagen de tórax puede ser normal.',
      dx_diferencial: 'Tuberculosis, con la que se confunde a menudo en América Latina; citomegalovirus en la forma digestiva; transformación de Richter en la leucemia linfocítica crónica.',
      tx_medico: 'Metilprednisolona 0,5 a 1 mg/kg al día intravenosa las primeras 1 a 2 semanas si aparecen complicaciones respiratorias graves por una reacción paradójica o por reconstitución inmune.',
      tx_farmacologico: 'Moderadamente grave a grave: anfotericina B liposomal 3 mg/kg al día intravenosa al menos 2 semanas o hasta mejorar (AI), o complejo lipídico 5 mg/kg al día si el coste obliga o no tolera la liposomal (AIII); después, itraconazol 200 mg cada 8 horas 3 días y luego cada 12 horas, al menos 12 meses (AII). Menos grave: itraconazol con esa pauta desde el inicio (AII). Meningitis: anfotericina B liposomal 5 mg/kg al día 4 a 6 semanas y luego itraconazol 200 mg dos o tres veces al día al menos 12 meses y hasta normalizar el LCR (AIII). Si no tolera el itraconazol y está solo moderadamente enfermo: posaconazol o voriconazol (BIII), o fluconazol 800 mg al día (CII). Las equinocandinas no tienen actividad y no se usan (AIII).',
      criterios_uci: 'Choque, fallo multiorgánico, insuficiencia respiratoria hipoxémica o síndrome hemofagocítico.',
      criterios_tips: 'VIH: empezar el antirretroviral lo antes posible tras iniciar el antifúngico y no retrasarlo por miedo a la reconstitución inmune, que es poco frecuente (AIII); la revisión de Barros lo limita a quien no tiene sospecha de afectación del sistema nervioso central; el itraconazol interactúa con los inhibidores de la proteasa, el efavirenz, la rilpivirina y la etravirina. Embarazo: anfotericina B de elección; evitar los azoles en el primer trimestre (BIII) y el voriconazol y el posaconazol en todo el embarazo (AIII). Anti-TNF: suspenderlo y reanudarlo solo al completar el tratamiento sin enfermedad residual, con itraconazol mientras dure el inhibidor.',
      criterios_trasplante: 'Profilaxis en el VIH: itraconazol 200 mg al día con CD4 menor de 150 y riesgo alto por exposición laboral o comunidad hiperendémica, con más de 10 casos por 100 pacientes-año (BI); suspenderla con antirretroviral, CD4 de 150 o más y carga viral indetectable durante 6 meses (BIII). Supresión tras la enfermedad grave o del sistema nervioso central: itraconazol 200 mg al día (AIII); suspenderla con más de 1 año de azol, hemocultivos negativos, antígeno por debajo del límite de cuantificación, carga viral indetectable y CD4 mayor de 150 al menos 6 meses con antirretroviral (AI). Reanudar si el CD4 baja de 150. Trasplante de órgano sólido: sin profilaxis primaria aunque haya serología o imagen de exposición previa; considerar la secundaria si tuvo histoplasmosis activa en los 2 años previos a la inmunosupresión.',
      seguimiento_hospitalario: 'Niveles de itraconazol a las 2 semanas en todos (AIII): la guía de oportunistas pide una concentración aleatoria de 1 a 2 µg/mL de itraconazol más hidroxiitraconazol, y por encima de 4 aumentan los efectos adversos; la revisión de Barros pide que la suma sea de al menos 2. Voriconazol: valle a los 5 días entre 2 y 5 µg/mL. Posaconazol: más de 1 µg/mL a los 5 días.',
      seguimiento_ambulatorio: 'Antígeno seriado en suero u orina para seguir la respuesta: si sube, sugiere recaída. Fuera del VIH, el itraconazol dura al menos 1 año y hasta que se resuelven los hallazgos y el antígeno, si era positivo, se negativiza o baja de 2 ng/mL; un antígeno bajo puede persistir años.',
      pronostico: 'En el VIH la mortalidad va de 10% a 60%, y el acceso al antirretroviral la reduce. La anfotericina liposomal respondió mejor que la desoxicolato (88% frente a 64%), con menos efectos adversos.',
      algoritmo: [
        'Fiebre, citopenias y hepatoesplenomegalia en un inmunodeprimido',
        'Antígeno en orina y suero, y hemocultivos',
        'Grave: anfotericina B liposomal al menos 2 semanas',
        'Itraconazol al menos 12 meses, con niveles',
        'VIH: antirretroviral cuanto antes'
      ]
    },
    {
      nombre: 'Neumonía coccidioidal primaria',
      color: '#8a6a2e',
      definicion: 'Infección pulmonar inicial tras inhalar una artroconidia de Coccidioides, que en el pulmón se transforma en esférula. Es el síndrome que más llega a consulta: una neumonía adquirida en la comunidad, a menudo con molestias reumatológicas, cutáneas o generales.',
      epidemiologia: 'En dos estudios en zonas endémicas de Arizona causó 24% de las neumonías comunitarias ambulatorias. De unas 150 000 infecciones al año en Estados Unidos, 50 000 causan enfermedad que necesita atención, de 2000 a 3000 dejan secuelas pulmonares, de 600 a 1000 se diseminan y 160 son mortales. El riesgo de diseminación ronda 1%, y llega a 75% con defectos genéticos de la vía del interferón gamma y la IL-12.',
      factores_riesgo: [
        'Residencia o viaje reciente a una zona endémica',
        'Corticoides a dosis altas, antirrechazo o anti-TNF',
        'VIH y otras enfermedades que deprimen la inmunidad celular',
        'Embarazo, sobre todo el tercer trimestre',
        'Diabetes, más complicaciones pulmonares',
        'Ascendencia africana o filipina y sexo masculino, con riesgo modesto'
      ],
      clinica: 'Incubación de 1 a 4 semanas. Tos, fiebre y dolor torácico como en cualquier neumonía, con sudoración nocturna intensa y pérdida de peso; la fatiga extrema es a menudo el síntoma más llamativo y el último en resolverse, con semanas o meses de convalecencia. Eritema nudoso o multiforme, y artralgias simétricas de varias articulaciones, sobre todo distales de las piernas, casi nunca con derrame. Cefalea en 21%, sin meningitis.',
      criterios_dx: 'Pensar en ella ante una neumonía, un síndrome cutáneo o uno reumatológico con exposición endémica en los 1 a 2 meses previos. Casi todas las infecciones se identifican por serología, y cualquier anticuerpo positivo suele indicar infección reciente o activa. Un EIA IgM aislado es la prueba menos convincente y puede ser un falso positivo; repetir la serología en las semanas siguientes aclara la mayoría de las dudas. Al principio puede ser negativa: en el enfermo hospitalizado, el cultivo de esputo o del broncoscopio puede ser la vía más rápida.',
      laboratorio: 'EIA de IgM e IgG para el cribado, confirmado con inmunodifusión y fijación del complemento; el título de fijación del complemento debe bajar al resolverse. VSG, a menudo alta, para seguir la mejoría; la procalcitonina no suele elevarse. El antígeno en orina o suero solo suele ser positivo en las infecciones extensas. Avisar al laboratorio cuando se sospecha, porque el cultivo es un riesgo para el personal.',
      imagen: 'Radiografía de tórax repetida, a veces cada pocos días al principio, hasta que las alteraciones sean estables o mejoren, y después cada varias semanas o meses; dos proyecciones suelen bastar. Adenopatías hiliares o mediastínicas, infiltrados de los lóbulos superiores, nódulos y eosinofilia orientan a la coccidioidomicosis frente a la neumonía bacteriana.',
      complementarios: 'Revisión por sistemas y exploración cuidadosas en busca de focos fuera del pulmón; sin ellos, no hacen falta gammagrafías, series óseas ni TC o RM de cuerpo entero. Punción lumbar solo con cefalea inusual, progresiva o persistente, alteración mental, náuseas o vómitos inexplicados o un déficit focal nuevo (fuerte, moderada).',
      dx_diferencial: 'Neumonía bacteriana adquirida en la comunidad. En el VIH, la neumonía difusa puede confundirse con una neumonía por Pneumocystis.',
      tx_medico: 'Educación, observación estrecha y medidas de soporte como la rehabilitación física en el paciente con síntomas leves o que ya mejoró al diagnóstico (fuerte, baja). Para todos, un plan con seguimiento regular, educación y reacondicionamiento físico (fuerte, baja); explicar que no se contagia a otras personas.',
      tx_farmacologico: 'Tratar si al diagnóstico la enfermedad es muy debilitante (fuerte, baja) o hay afectación pulmonar extensa, diabetes o fragilidad por edad o comorbilidad (fuerte, baja); algunos expertos añaden la ascendencia africana o filipina. Indicadores de gravedad que se usan, sin validar: pérdida de peso de más de 10%, sudoración nocturna intensa más de 3 semanas, infiltrados de más de la mitad de un pulmón o de partes de ambos, adenopatía hiliar prominente o persistente, fijación del complemento por encima de 1:16, incapacidad para trabajar o síntomas de más de 2 meses; la hospitalización basta. Si se trata: un azol oral, fluconazol 400 mg al día o más en el adulto no embarazado (fuerte, baja), de 3 a 6 meses o más según la respuesta.',
      criterios_tips: 'No hay ensayos que muestren que el antifúngico acorte la enfermedad o evite complicaciones: en un estudio observacional, el tiempo hasta mejorar 50% fue igual con o sin fluconazol (95 frente a 98 días), y 8 de 54 tratados recayeron o se complicaron al suspenderlo, frente a ninguno de 50 sin tratar. El tratamiento precoz podría alterar la respuesta inmune protectora.',
      seguimiento_ambulatorio: 'Si empeora sin tratamiento, control semanal; si mejora, a las 2 a 4 semanas, y luego cada 1 a varios meses. Serología no más a menudo que cada 2 semanas; si el título no baja, pensar en complicaciones. A los 2 años, el paciente no tratado se considera curado. El tratamiento se suspende cuando ceden los síntomas, los signos y los marcadores inflamatorios y se estabilizan la serología y la radiografía; no hace falta negativizar la serología.',
      pronostico: 'Casi todos se curan sin antifúngico: en una serie de 1938, 92% de 354 pacientes se recuperó sin complicaciones. La fatiga puede persistir como desacondicionamiento después de curar la infección.',
      algoritmo: [
        'Neumonía tras una exposición en zona endémica',
        'EIA IgM e IgG, confirmado con inmunodifusión y fijación del complemento',
        'Leve: observar, educar y rehabilitar',
        'Debilitante, extensa, diabetes o fragilidad: fluconazol 400 mg o más',
        'Seguir síntomas, VSG, títulos y radiografía'
      ]
    },
    {
      nombre: 'Nódulo y cavidad pulmonar por Coccidioides',
      color: '#4a5a6b',
      definicion: 'Secuelas de la neumonía coccidioidal: el nódulo, casi siempre una cicatriz granulomatosa estable sin infección activa; la cavidad de pared fina que queda al vaciarse el tejido infectado; y la neumonía crónica fibronodular o fibrocavitada, de al menos 3 meses de evolución.',
      epidemiologia: 'La cavidad queda en cerca de 5% de las neumonías; suele medir pocos centímetros y a menudo es múltiple. Cerca de la mitad se cierra en 2 años.',
      clinica: 'El nódulo y la cavidad de pared fina no dan síntomas. La neumonía crónica cavitada fluctúa, con expectoración, molestia torácica, hemoptisis intermitente, pérdida de peso y fatiga. La rotura de una cavidad da un neumotórax simple en un tercio de los casos, y en el resto hidroneumotórax o empiema.',
      criterios_dx: 'Un nódulo solo se atribuye a Coccidioides si nace de un infiltrado demostrado como neumonía coccidioidal o si la biopsia muestra granulomas con esférulas; un granuloma sin esférulas no es concluyente. La serología no ayuda en el nódulo: negativa no lo descarta y positiva no prueba su origen, y lo mismo pasa con la prueba cutánea.',
      laboratorio: 'Cultivo del material de la biopsia, que aumenta su rendimiento. Serología de base solo si hay nódulos satélites o infiltrado alrededor, que indican una fase más temprana de la neumonía.',
      imagen: 'Un nódulo no calcificado que no se demuestra estable 2 años o que no disminuye se trata como un posible cáncer. TC para buscar otras lesiones y adenopatías; PET si mide 8 a 10 mm o más, aunque su captación se solapa con la del cáncer. Comparar con imágenes previas. Radiografías periódicas para vigilar la cavidad.',
      dx_diferencial: 'Cáncer de pulmón: excluirlo es el objetivo principal ante un nódulo solitario no calcificado. En la cavidad, sobreinfección bacteriana o bola fúngica por Aspergillus u otros hongos.',
      tx_farmacologico: 'Nódulo sin síntomas confirmado: sin antifúngico (fuerte, muy baja). Cavidad sin síntomas: sin antifúngico (fuerte, baja). Neumonía crónica cavitada sintomática: fluconazol 400 mg al día o itraconazol 200 mg cada 12 horas (fuerte, moderada), al menos 1 año; anfotericina B si no responde a los azoles o necesita UCI. Cavidad rota: azol oral, habitualmente fluconazol 400 mg al día o más; anfotericina B si no tolera el azol o necesita 2 o más cirugías (fuerte, muy baja). Tras la cirugía, de 1 a 3 meses si va bien y 1 año o más si se complica.',
      tx_intervencionista: 'Cirugía si la cavidad sigue con síntomas pese al antifúngico, o si lleva más de 2 años y los síntomas vuelven al suspenderlo (fuerte, muy baja), por toracoscopia si el cirujano tiene experiencia (fuerte, baja). Cavidad rota: decorticación y resección prontas (fuerte, muy baja), o decorticación con drenaje torácico prolongado si la pleura está muy contaminada (débil, muy baja). Hemoptisis grave: embolización de arterias bronquiales como medida temporal.',
      criterios_tips: 'En la cavidad crónica el temor a la rotura no debe pesar, porque la pleura suele estar fusionada; la rotura preocupa en la neumonía necrosante aguda. En 2 mujeres jóvenes con mutaciones de STAT1 se describió un infiltrado progresivo sin cavidades: derivar a estudio genético.',
      pronostico: 'Los tratamientos no erradican el hongo de la neumonía crónica: tras 8 meses responde cerca de 55%, y al suspender recae cerca de 30%. Tras la embolización bronquial, por analogía con la tuberculosis, resangra cerca de 40%.',
      algoritmo: [
        'Nódulo: descartar cáncer; sin antifúngico',
        'Cavidad sin síntomas: radiografías periódicas',
        'Cavidad crónica sintomática: azol al menos 1 año',
        'Persiste o recurre tras 2 años: cirugía',
        'Cavidad rota: resección y azol'
      ]
    },
    {
      nombre: 'Coccidioidomicosis diseminada: piel, partes blandas, hueso y articulación',
      color: '#6d4a7a',
      definicion: 'Lesiones focales destructivas fuera del pulmón por la rotura de esférulas, distintas de los exantemas y las artralgias de la infección inicial, que no contienen hongos viables ni dejan daño. En piel y partes blandas: lesiones granulomatosas cutáneas (la forma más benigna), abscesos subcutáneos, ganglios extratorácicos, peritonitis, epididimitis y prostatitis. En el hueso, sobre todo la columna; en las articulaciones, rodilla, muñeca y tobillo.',
      epidemiologia: 'La mayoría de los pacientes con lesiones fuera del pulmón no tiene una inmunodeficiencia identificada. La diseminación suele ocurrir en las semanas o meses que siguen a la infección.',
      clinica: 'Úlceras cutáneas crónicas o abscesos subcutáneos; dolor óseo focal en la osteomielitis. En la columna, un dolor intenso que precede días o semanas a los síntomas neurológicos, con espasmo paravertebral, radiculopatía o mielopatía. Los síntomas pulmonares pueden faltar. Las lesiones fluctúan durante meses o años, pero suelen progresar.',
      criterios_dx: 'Histopatología o cultivo de una lesión fuera del pulmón, de preferencia por punción con aguja. Casi todos tienen anticuerpos en el suero, salvo los inmunodeprimidos; los títulos de fijación del complemento suelen ser más altos que en la enfermedad pulmonar, pero no bastan para diagnosticar ni para descartar la diseminación.',
      laboratorio: 'Serología por EIA de IgG o fijación del complemento, cultivo y biopsia de la lesión. El antígeno en orina, suero u otros líquidos sirve sobre todo en la diseminada extratorácica.',
      imagen: 'Solo la de la zona con síntomas: sin focos clínicos no hacen falta gammagrafías ni series óseas. Columna: TC para el hueso, RM para discos y abscesos, radiografías para la estabilidad.',
      tx_farmacologico: 'Siempre se trata (fuerte, moderada). Partes blandas: fluconazol 400 mg al día, hasta 800 según algunos, o itraconazol 200 mg cada 12 horas (fuerte, moderada), al menos 6 a 12 meses; anfotericina B si fracasa el azol, sobre todo en la sinovitis (fuerte, moderada). Hueso y articulación: azol (fuerte, baja), con fluconazol de al menos 800 mg al día o itraconazol 200 mg cada 12 horas; el itraconazol fue algo más eficaz en la enfermedad esquelética. Enfermedad ósea grave, extensa, que amenaza el miembro o la médula: anfotericina B de inicio, habitualmente 3 meses o menos, y luego un azol (fuerte, baja), que dura de 3 años a toda la vida.',
      tx_intervencionista: 'Punción-aspiración diagnóstica y terapéutica de los abscesos; la incisión solo en los muy grandes. Columna: consulta quirúrgica en todos (fuerte, baja) y de forma periódica durante el tratamiento (fuerte, baja); cirugía añadida si hay inestabilidad, compresión de la médula o de las raíces o un absceso paravertebral secuestrado importante (fuerte, baja). Una compresión neurológica en evolución es una urgencia quirúrgica.',
      criterios_tips: 'El itraconazol se absorbe mal con los fármacos que suprimen el ácido gástrico y tiene más interacciones. El posaconazol y el voriconazol se han usado con éxito tras el fracaso de otros fármacos.',
      pronostico: 'Con azoles, la respuesta en piel y partes blandas va de 25% a 91%, con recaídas de 60% tras 45 días de tratamiento a 11% tras 12 meses; en las infecciones esqueléticas, el éxito va de 52% a 85%.',
      algoritmo: [
        'Lesión focal fuera del pulmón con serología positiva',
        'Punción o biopsia de la lesión',
        'Partes blandas: azol de 6 a 12 meses',
        'Hueso grave o columna inestable: anfotericina B y cirugía',
        'Azol prolongado, durante años'
      ]
    },
    {
      nombre: 'Meningitis coccidioidal',
      color: '#8c3a34',
      definicion: 'Infección de las leptomeninges por diseminación linfohematógena, casi siempre en las semanas o meses que siguen a la infección pulmonar no tratada, con predilección por las cisternas basales, silvianas e interhemisféricas. Sin tratamiento es casi siempre mortal.',
      clinica: 'Cefalea casi constante, alteración mental y vómitos inexplicados; los síntomas respiratorios pueden faltar. Con retraso diagnóstico: neuropatías craneales, déficits focales, alteración del equilibrio y de la marcha en tándem, aracnoiditis y siringomielia. La hidrocefalia es la complicación más frecuente, en cerca de 40%, con cefalea, alteración del sensorio, marcha anormal, incontinencia y vómitos. También infartos por vasculitis y, rara vez, absceso cerebral.',
      criterios_dx: 'Un LCR normal descarta la meningitis como causa de los síntomas neurológicos. El cultivo positivo es diagnóstico, pero solo lo es en cerca de 25% de los adultos; la IgG en LCR por inmunodifusión o fijación del complemento es casi igual de específica y es positiva en 30% a 60% al inicio. Lo habitual es diagnosticarla por el cuadro, el LCR y la IgG en el suero. El antígeno en LCR parece muy sensible y específico.',
      laboratorio: 'Medir siempre la presión de apertura. LCR: pleocitosis de decenas a cientos de células, a veces miles, linfocitaria o neutrofílica al principio; los eosinófilos son poco frecuentes pero orientan; proteínas a menudo por encima de 150 mg/dL; glucosa baja, menos de la mitad a dos tercios de la glucemia. Pedir además estudios de criptococo y de tuberculosis.',
      imagen: 'RM con gadolinio en todos, al diagnóstico o poco después, en parte para buscar hidrocefalia: está alterada en cerca de la mitad, y una RM normal no descarta la meningitis. RM de la columna si hay síntomas de aracnoiditis.',
      dx_diferencial: 'Meningitis tuberculosa y criptocócica, con un LCR parecido; meningitis aséptica viral si la evolución es corta y la glucosa y las proteínas son casi normales.',
      tx_medico: 'Presión intracraneal alta al diagnóstico: tratamiento médico y punciones lumbares repetidas (fuerte, baja). De 180 a 250 mm de agua, preocupa, sin intervención específica; de 250 o más, intervención urgente. Extraer LCR hasta bajar la presión a 50% de la de apertura o a 200 mm de agua, lo que sea mayor, al menos a diario durante 4 días, hasta que se estabilice por debajo de 250.',
      tx_farmacologico: 'Fluconazol 400 a 1200 mg al día oral (fuerte, moderada); no hay lugar para menos de 400 mg en el adulto sin insuficiencia renal importante. Algunos expertos prefieren itraconazol 200 mg 2 a 4 veces al día. El azol es de por vida (fuerte, moderada): suprime pero no cura, y tras suspenderlo se ha descrito recaída en 80%. Si fracasa: subir el fluconazol a 800 a 1200 mg, cambiar a otro azol o pasar a anfotericina B intratecal (fuerte, moderada), en centros con experiencia y de elección si hay signos neurológicos amenazantes. La anfotericina B intravenosa no es eficaz.',
      tx_intervencionista: 'Hidrocefalia: RM precoz y consulta neuroquirúrgica (fuerte, moderada), porque casi nadie la resuelve sin una derivación permanente; drenaje ventricular externo como medida temporal. Disfunción de la derivación: recambio en un solo tiempo; infección bacteriana de la derivación: retirarla y colocar otra en un segundo tiempo (fuerte, baja).',
      criterios_uci: 'Presión de apertura de 250 mm de agua o más, hidrocefalia sintomática, que multiplica la mortalidad hasta por 12,5, o deterioro neurológico.',
      criterios_tips: 'Medir niveles de los azoles en todos, sobre todo con itraconazol, voriconazol o posaconazol, y corregir el potasio, el calcio y el magnesio antes del voriconazol o el posaconazol por el riesgo de QT largo. VIH con CD4 menor de 100: puede ser prudente diferir el antirretroviral 4 a 6 semanas tras empezar el antifúngico, con vigilancia estrecha (BIII).',
      seguimiento_hospitalario: 'Deterioro neurológico durante el tratamiento: repetir la RM cerebral, y quizá la medular, con y sin contraste, y analizar de nuevo el LCR lumbar o cisternal (fuerte, baja); el LCR ventricular no sirve para esto. Puede ser fracaso del fármaco, disfunción de la derivación, vasculitis, neuropatía craneal o aracnoiditis.',
      pronostico: 'Sin tratamiento, casi siempre mortal. Con azol de por vida se controla, pero la hidrocefalia comunicante por fibrosis de las cisternas casi nunca revierte.',
      algoritmo: [
        'Cefalea persistente o progresiva tras una coccidioidomicosis',
        'Punción lumbar con presión de apertura y RM con gadolinio',
        'Fluconazol 400 a 1200 mg al día',
        'Presión de 250 o más: punciones repetidas y neurocirugía',
        'Azol de por vida'
      ]
    },
    {
      nombre: 'Coccidioidomicosis en el trasplante, los biológicos y el VIH',
      color: '#3d6470',
      definicion: 'Coccidioidomicosis en un paciente con la inmunidad celular deprimida: receptor de un trasplante de órgano sólido o de progenitores hematopoyéticos, tratado con modificadores de la respuesta biológica como los anti-TNF, o con VIH. Tiene más riesgo de diseminación y de muerte, y eso cambia la indicación, el fármaco y la duración.',
      epidemiologia: 'Trasplante en zona endémica sin antecedente: 3% de los receptores de hígado o riñón hizo la enfermedad de novo, la mayoría en el primer año. Infliximab: riesgo relativo de 5,23, con una incidencia de 2% al año y 12% a los 5 años en una cohorte. VIH: el CD4 menor de 250 o la carga viral no suprimida aumentan el riesgo y la gravedad; la incidencia bajó con el antirretroviral.',
      factores_riesgo: [
        'Coccidioidomicosis antes del trasplante',
        'Antirrechazo y tratamiento del rechazo',
        'Inhibidores del TNF, sobre todo infliximab',
        'VIH con CD4 menor de 250 o sin supresión viral'
      ],
      clinica: 'En el VIH, cuatro síndromes: neumonía focal, la más frecuente con 250 CD4 o más; neumonía difusa con patrón reticulonodular e hipoxemia, que puede confundirse con la neumonía por Pneumocystis; enfermedad extratorácica; y serología positiva sin foco.',
      criterios_dx: 'Serología, histología, cultivo y clínica. En el VIH con neumonía difusa la serología es a menudo negativa al principio: repetirla cada 1 a 2 semanas si sigue enfermo sin diagnóstico. Cribado en zona endémica: serología y radiografía anual en el VIH (fuerte, baja) y serología antes de empezar un biológico (fuerte, muy baja).',
      laboratorio: 'EIA de IgM e IgG, confirmado con inmunodifusión y fijación del complemento; la prueba de flujo lateral es mucho menos sensible. Antígeno en orina, suero y LCR. Hemocultivos, positivos casi solo en la forma difusa. Niveles de tacrolimus, ciclosporina y sirolimus al empezar y al suspender un azol.',
      tx_medico: 'Trasplante con enfermedad grave o rápidamente progresiva: reducir la inmunosupresión hasta que la infección empiece a mejorar, sin arriesgar el rechazo ni la enfermedad injerto contra huésped (fuerte, muy baja).',
      tx_farmacologico: 'Trasplante estable con enfermedad pulmonar: fluconazol 400 mg al día ajustado al riñón (fuerte, baja); muy grave o rápidamente progresiva: anfotericina B hasta estabilizar y luego fluconazol (fuerte, baja); la extrapulmonar, como en el no trasplantado (fuerte, muy baja); después, supresión con un azol (fuerte, muy baja). Biológicos: azol oral, salvo que la gravedad pida anfotericina B (fuerte, baja). VIH, leve a moderada: fluconazol 400 mg al día o itraconazol 200 mg cada 8 horas 3 días y luego cada 12 horas (AII); grave pulmonar o extrapulmonar sin meningitis: anfotericina B lipídica 3 a 5 mg/kg al día o desoxicolato 0,7 a 1 mg/kg al día hasta mejorar, y luego un triazol (AIII).',
      criterios_tips: 'Todos los azoles inhiben el CYP3A4 y suben los niveles de los anticalcineurínicos y el sirolimus; el fluconazol es el más débil, con un efecto mayor desde 200 mg al día. En el VIH, el antirretroviral no se retrasa en general (AIII), salvo quizá 4 a 6 semanas con CD4 menor de 100 y enfermedad diseminada o del sistema nervioso central (BIII).',
      criterios_trasplante: 'Trasplante en zona endémica sin enfermedad activa: un azol oral, por ejemplo fluconazol 200 mg al día, 6 a 12 meses (fuerte, baja); con serología positiva se usan 400 mg. Supresión tras tratar una enfermedad activa en el trasplantado: indefinida o hasta retirar los antirrechazo. Biológicos: sin serologías periódicas ni profilaxis en el asintomático (fuerte, muy baja). VIH con serología nueva positiva, sin enfermedad activa y CD4 menor de 250: fluconazol 400 mg al día hasta CD4 de 250 o más con supresión viral (AIII); sin serología positiva, la profilaxis no se recomienda (AIII). VIH en tratamiento: la neumonía focal se suspende tras 3 a 6 meses con respuesta, CD4 de 250 o más y supresión viral (AII); la difusa o la diseminada no meníngea dura al menos 12 meses, y en general mucho más, con un experto (BIII); la meningitis, de por vida (AII).',
      seguimiento_ambulatorio: 'Fijación del complemento cada 12 semanas: un aumento de más del doble sugiere recaída o empeoramiento. Durante y después del tratamiento, radiografía de tórax y serología cada 3 a 6 meses. Al suspender el fluconazol bajan los niveles de los anticalcineurínicos: vigilarlos y ajustar la dosis.',
      pronostico: 'En las series publicadas de trasplante de órgano sólido sobrevivió 87% con azol solo y 83% con anfotericina B seguida de azol, frente a 25% sin tratamiento, con el sesgo de que los más graves recibían anfotericina. En el trasplante alogénico de progenitores, solo 7 de 15 casos publicados sobrevivieron al tratamiento inicial.',
      algoritmo: [
        'Inmunodeprimido con coccidioidomicosis activa: tratar',
        'Estable: fluconazol 400 mg al día',
        'Grave: anfotericina B y luego azol',
        'Trasplante grave: reducir la inmunosupresión',
        'Supresión mientras dure la inmunodepresión'
      ]
    },
    {
      nombre: 'Coccidioidomicosis en el embarazo',
      color: '#6d4a7a',
      definicion: 'Coccidioidomicosis sintomática durante el embarazo. El embarazo es un factor de riesgo mayor de enfermedad sintomática y grave, sobre todo en el tercer trimestre y el posparto inmediato, y el tratamiento depende de la madurez fetal porque los azoles pueden ser teratógenos.',
      epidemiologia: 'Hay poco o ningún riesgo de prematuridad o de pérdida fetal. La infección transplacentaria es rara, pero algunos recién nacidos hacen una neumonía poco después de nacer, por aspiración de líquido amniótico o de secreciones vaginales. La infección adquirida en el segundo o el tercer trimestre es más a menudo grave y diseminada, y la infección previa no suele reactivarse.',
      criterios_dx: 'Una enfermedad pulmonar febril en una embarazada que vive en una zona endémica o viajó a ella se estudia con radiografía de tórax, serología y cultivos (fuerte, moderada).',
      laboratorio: 'Mujer con antecedente de coccidioidomicosis sin tratamiento: serología en la primera visita y cada 6 a 12 semanas (fuerte, moderada). En el recién nacido, no pedir serología los 3 primeros meses e interpretarla con cautela durante el primer año, porque los anticuerpos pasan de la madre (fuerte, moderada).',
      tx_farmacologico: 'Considerar el antifúngico en toda coccidioidomicosis sintomática (fuerte, moderada). Primer trimestre, sin meningitis: anfotericina B intravenosa (fuerte, moderada), desoxicolato 0,7 a 1 mg/kg al día o lipídica 3 a 5 mg/kg al día (AIII); alternativas: no tratar con vigilancia estrecha, o un azol tras explicar el riesgo (débil, baja). Después del primer trimestre: fluconazol o itraconazol (fuerte, baja). Meningitis en el primer trimestre: anfotericina B intratecal (fuerte, moderada); después, un azol (fuerte, baja). Embarazada con meningitis que ya toma un azol: suspenderlo en el primer trimestre (fuerte, moderada), con anfotericina B intratecal sobre todo si hay signos meníngeos (fuerte, moderada).',
      criterios_tips: 'Antecedente de coccidioidomicosis sin tratamiento: el riesgo de reactivación es bajo y no se da antifúngico (fuerte, moderada). En remisión con un azol al quedar embarazada: puede suspenderse con control clínico y serológico cada 4 a 6 semanas (débil, baja), o pasar a anfotericina B el primer trimestre (fuerte, baja). La FDA advirtió en 2011 de defectos congénitos con dosis altas y prolongadas de fluconazol (400 a 800 mg al día) en el primer trimestre. Lactancia: no con azoles que no sean fluconazol (fuerte, moderada). Voriconazol y posaconazol: evitarlos en el embarazo (AIII).',
      seguimiento_hospitalario: 'Al nacer, si la madre recibió anfotericina B, buscar disfunción renal e hipopotasemia en el recién nacido.',
      pronostico: 'Poco o ningún riesgo de prematuridad o pérdida fetal. Una dificultad respiratoria inexplicada en el hijo de una madre con enfermedad activa hace pensar en la neumonía coccidioidal del recién nacido.',
      algoritmo: [
        'Neumonía febril en embarazada de zona endémica: radiografía, serología y cultivos',
        'Primer trimestre: anfotericina B',
        'Segundo y tercer trimestre: fluconazol o itraconazol',
        'Meningitis en el primer trimestre: anfotericina B intratecal',
        'Antecedente sin enfermedad activa: serología cada 6 a 12 semanas'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En la histoplasmosis diseminada se sigue el antígeno en suero u orina, y los niveles de itraconazol se miden a las 2 semanas. En la coccidioidomicosis se siguen los síntomas, la VSG, el título de fijación del complemento y la radiografía de tórax; en la meningitis, la presión de apertura y el LCR, con RM ante cualquier cambio neurológico.',
    parametros: [
      'Antígeno de Histoplasma en suero u orina',
      'Niveles de itraconazol a las 2 semanas',
      'Título de fijación del complemento de Coccidioides',
      'VSG y radiografía de tórax',
      'Presión de apertura del LCR en la meningitis',
      'Niveles de anticalcineurínicos con azoles',
      'Potasio, calcio, magnesio y QT con voriconazol o posaconazol'
    ],
    criterios_uci_general: 'Histoplasmosis diseminada con choque, fallo multiorgánico o insuficiencia respiratoria: anfotericina B liposomal. Coccidioidomicosis muy grave o rápidamente progresiva: anfotericina B hasta estabilizar. Meningitis con presión de 250 mm de agua o más o hidrocefalia sintomática: punciones y neurocirugía urgentes.',
    criterios_tips_general: 'Las equinocandinas no sirven en la histoplasmosis. Todos los azoles interactúan con los antirretrovirales y los anticalcineurínicos. En el embarazo, anfotericina B en el primer trimestre, y nada de voriconazol ni de posaconazol. El itraconazol se absorbe de forma irregular: medir niveles.',
    criterios_trasplante_general: 'Histoplasmosis en el VIH: suspender la supresión con más de 1 año de azol, antígeno por debajo del límite, carga viral indetectable y CD4 mayor de 150 al menos 6 meses. Coccidioidomicosis en el VIH: con CD4 de 250 o más y supresión viral se maneja como en la población general. Meningitis coccidioidal: azol de por vida.',
    prevencion: 'VIH con CD4 menor de 150 en zona de histoplasmosis: evitar remover tierra, limpiar gallineros, tocar excrementos de aves o murciélagos, demoler edificios viejos y explorar cuevas (BIII), e itraconazol 200 mg al día si el riesgo es alto (BI). VIH en zona de coccidioidomicosis: evitar la tierra removida y quedarse dentro en las tormentas de polvo (BIII). Trasplante en zona endémica: fluconazol de 6 a 12 meses. Avisar al laboratorio cuando se sospecha Coccidioides.'
  }
};

export const compCites = {
  'Histoplasmosis pulmonar aguda y subaguda': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], complementarios: [2], dx_diferencial: [2], tx_farmacologico: [2], tx_medico: [2], criterios_tips: [3, 2], pronostico: [2]
  },
  'Nódulo pulmonar por Histoplasma': {
    definicion: [2], epidemiologia: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], dx_diferencial: [2], tx_farmacologico: [2], tx_intervencionista: [2], criterios_tips: [2], seguimiento_ambulatorio: [2]
  },
  'Histoplasmosis pulmonar crónica cavitada': {
    definicion: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], dx_diferencial: [2], tx_farmacologico: [2], pronostico: [2]
  },
  'Histoplasmosis mediastínica': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], imagen: [2], tx_medico: [2], tx_farmacologico: [2], tx_intervencionista: [2], pronostico: [2]
  },
  'Histoplasmosis diseminada progresiva': {
    definicion: [2], fisiopatologia: [3], epidemiologia: [2, 3], factores_riesgo: [2, 3], clinica: [3, 2], criterios_dx: [3], laboratorio: [2, 3], imagen: [2], dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [3], criterios_uci: [2, 3], criterios_tips: [3, 2], criterios_trasplante: [3, 2], seguimiento_hospitalario: [3, 2], seguimiento_ambulatorio: [3, 2], pronostico: [2]
  },
  'Neumonía coccidioidal primaria': {
    definicion: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1, 4], complementarios: [1], dx_diferencial: [1, 4], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Nódulo y cavidad pulmonar por Coccidioides': {
    definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Coccidioidomicosis diseminada: piel, partes blandas, hueso y articulación': {
    definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1, 4], imagen: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Meningitis coccidioidal': {
    definicion: [1], clinica: [1], criterios_dx: [1, 4], laboratorio: [1], imagen: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1, 4], tx_intervencionista: [1], criterios_uci: [1], criterios_tips: [1, 4], seguimiento_hospitalario: [1], pronostico: [1]
  },
  'Coccidioidomicosis en el trasplante, los biológicos y el VIH': {
    definicion: [1, 4], epidemiologia: [1, 4], factores_riesgo: [1, 4], clinica: [4], criterios_dx: [4, 1], laboratorio: [4, 1], tx_medico: [1], tx_farmacologico: [1, 4], criterios_tips: [1, 4], criterios_trasplante: [1, 4], seguimiento_ambulatorio: [4, 1], pronostico: [1]
  },
  'Coccidioidomicosis en el embarazo': {
    definicion: [1], epidemiologia: [1, 4], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1, 4], criterios_tips: [1, 4], seguimiento_hospitalario: [4], pronostico: [1]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Fiebre y tos seca semanas después de limpiar un gallinero o explorar una cueva', p: 'Histoplasmosis pulmonar aguda', desc: 'Antígeno en orina y suero; si es leve, observar.' },
  { s: 'Cavidades apicales en un fumador con EPOC y baciloscopias negativas', p: 'Histoplasmosis crónica cavitada', desc: 'Cultivo, antígeno y serología; itraconazol al menos 1 año.' },
  { s: 'Nódulo pulmonar calcificado en un paciente de zona endémica', p: 'Nódulo por Histoplasma', desc: 'Sin antifúngico; descartarlo antes de inmunosuprimir.' },
  { s: 'Hemoptisis y estenosis bronquial con un mediastino muy calcificado', p: 'Mediastinitis fibrosante', desc: 'Stents o embolización; el antifúngico no sirve.' },
  { s: 'Fiebre, pancitopenia y hepatoesplenomegalia con menos de 150 CD4', p: 'Histoplasmosis diseminada', desc: 'Antígeno en orina; anfotericina B liposomal e itraconazol.' },
  { s: 'Neumonía con eritema nudoso tras vivir o viajar por una zona árida', p: 'Coccidioidomicosis primaria', desc: 'EIA IgM e IgG; casi siempre se cura sola.' },
  { s: 'Cavidad de pared fina asintomática tras una neumonía en zona endémica', p: 'Cavidad coccidioidal', desc: 'Sin antifúngico; radiografías periódicas.' },
  { s: 'Dolor lumbar intenso con serología coccidioidal positiva', p: 'Coccidioidomicosis vertebral', desc: 'RM, consulta quirúrgica y azol prolongado.' },
  { s: 'Cefalea persistente semanas después de una neumonía coccidioidal', p: 'Meningitis coccidioidal', desc: 'Punción lumbar con presión; fluconazol de por vida.' }
];

export const escalaRefs = {
  'Neumonía coccidioidal primaria: tratar u observar (calculadora disponible)': [1],
  'Histoplasmosis: forma, gravedad y tratamiento (calculadora disponible)': [2, 3],
  'Histoplasmosis y coccidioidomicosis en el VIH: cuándo suspender (calculadora disponible)': [3, 4],
  'Pruebas de Histoplasma según la forma clínica': [2],
  'Presión del LCR en la meningitis coccidioidal': [1]
};

export const escalaCalc = {
  'Neumonía coccidioidal primaria: tratar u observar (calculadora disponible)': 'cocciPrimaria',
  'Histoplasmosis: forma, gravedad y tratamiento (calculadora disponible)': 'histoplasmosisTratamiento',
  'Histoplasmosis y coccidioidomicosis en el VIH: cuándo suspender (calculadora disponible)': 'micosisVihSuspender'
};

export const compGroups = [
  { title: 'Histoplasmosis', items: ['Histoplasmosis pulmonar aguda y subaguda', 'Nódulo pulmonar por Histoplasma', 'Histoplasmosis pulmonar crónica cavitada', 'Histoplasmosis mediastínica', 'Histoplasmosis diseminada progresiva'] },
  { title: 'Coccidioidomicosis', items: ['Neumonía coccidioidal primaria', 'Nódulo y cavidad pulmonar por Coccidioides', 'Coccidioidomicosis diseminada: piel, partes blandas, hueso y articulación', 'Meningitis coccidioidal'] },
  { title: 'Coccidioidomicosis en huéspedes especiales', items: ['Coccidioidomicosis en el trasplante, los biológicos y el VIH', 'Coccidioidomicosis en el embarazo'] }
];

export const complicacionesIntro = 'Las cinco primeras fichas son la histoplasmosis: la pulmonar aguda y subaguda, el nódulo, la crónica cavitada, la mediastínica y la diseminada progresiva. Las cuatro siguientes, la coccidioidomicosis: la neumonía primaria, el nódulo y la cavidad, la diseminada a piel, partes blandas, hueso y articulación, y la meningitis. Las dos últimas, la coccidioidomicosis en el paciente inmunodeprimido y en la embarazada. La criptococosis y la neumocistosis tienen sus fichas en el tema de VIH e infecciones oportunistas.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Prevención y cuándo suspender',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La clave es preguntar por la residencia y los viajes: sin una exposición en zona endémica casi nunca se piensa en ellas. En la histoplasmosis, el antígeno en orina y suero es lo más útil en las formas aguda y diseminada, y los anticuerpos en la subaguda, la crónica y la mediastínica. En la coccidioidomicosis, la serología identifica casi todas las infecciones, pero puede tardar semanas, y en el paciente grave el cultivo de esputo o del lavado puede adelantarse. Hay que avisar al laboratorio cuando se sospecha Coccidioides, porque su cultivo es un riesgo para el personal.';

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
  root: { title: 'MICOSIS ENDÉMICAS', color: '#8a5a3a', target: 'definicion' },
  branches: [
    { title: 'Histoplasmosis', sub: 'Aves, murciélagos y cuevas', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Pulmonar', sub: 'Aguda, nódulo y crónica cavitada', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Mediastínica y diseminada', sub: 'La diseminada siempre se trata', color: '#8c3a34', target: 'complicaciones' }
    ] },
    { title: 'Coccidioidomicosis', sub: 'Suelo de zonas áridas', color: '#6d4a7a', target: 'complicaciones', leaves: [
      { title: 'Pulmonar', sub: 'Primaria, nódulo y cavidad', color: '#4a5a6b', target: 'complicaciones' },
      { title: 'Diseminada', sub: 'Piel, hueso y meninges', color: '#8c3a34', target: 'complicaciones' }
    ] },
    { title: 'Oportunistas del VIH', sub: 'Fichas en el tema de VIH', color: '#3d6470', target: 'definicion', leaves: [
      { title: 'Criptococosis', sub: 'Tema de VIH e infecciones oportunistas', color: '#3d6470', target: 'definicion' },
      { title: 'Neumocistosis', sub: 'Tema de VIH e infecciones oportunistas', color: '#4a5a6b', target: 'definicion' }
    ] }
  ]
};

export const diagCites = { laboratorio: [2, 1, 4], no_invasivos: [3, 2, 1], imagen: [2, 1] };
export const clasificacionCite = [2, 4, 1];
export const seguimientoCite = [3, 4, 1, 2];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
