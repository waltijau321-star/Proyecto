// topics/espondiloartritis/content.js - Espondiloartritis axial (módulo 108, Reumatología, "Artropatías
// inflamatorias"); cubre el ítem del temario "Espondiloartritis".
//
// Fuentes, leídas antes de escribir:
//   [1] Ramiro 2023, recomendaciones ASAS-EULAR, "2022 update" (Ann Rheum Dis 2023;82:19-34), en el repo,
//       leídas entera: 5 principios, 15 recomendaciones y el texto de cada una, figuras 1 a 3.
//   [2] Rudwaleit 2009, criterios ASAS de espondiloartritis axial, parte II: solo el resumen (PubMed), que da
//       los dos brazos, la cohorte de 649 pacientes y el rendimiento.
//   [3] Rudwaleit 2009, parte I: solo el resumen (PubMed): la resonancia y el cambio de clasificación.
//   [4] Sieper 2009, criterios ASAS de dolor lumbar inflamatorio: solo el resumen (PubMed).
//   [5] Hamilton 2015, prevalencia en atención primaria, leído entero en PubMed Central (PMC4687290). Su tabla 1
//       reproduce la lista completa de rasgos de espondiloartritis de los criterios ASAS, los criterios ESSG y
//       los de Nueva York modificados.
//   [6] Dubreuil 2017, revisión sobre los criterios ASAS, leída entera en PubMed Central (PMC5810943): definición
//       de sacroiliitis en la resonancia, especificidad de cada brazo, metaanálisis, riesgo de sobreclasificar.
//   [7] Chen 2022, cortes del BASDAI frente al ASDAS, leído entero en PubMed Central (PMC9149077): componentes
//       del ASDAS y sus cortes de 1,3, 2,1 y 3,5.
// Pasajes que sostienen las afirmaciones que más pesan:
//   - [1] "a diagnosis of axSpA ... should not be based on classification criteria"; "Patients suffering from
//     pain and stiffness should use an NSAID as first-line drug treatment up to the maximum dose"; "failure of
//     conventional treatment. This means non-pharmacological treatment and the use of at least two NSAIDs, in
//     the maximum dose used in axSpA, over a total period of 4 weeks"; "high disease activity should be based
//     on the ASDAS >=2.1 criterion alone"; "In patients with active IBD, IL-17i are contraindicated."
//   - [2] "the presence of sacroiliitis by radiography or by MRI plus at least one SpA feature ('imaging arm')
//     or the presence of HLA-B27 plus at least two SpA features ('clinical arm')".
//   - [6] "The expected estimate for axSpA prevalence among unselected young adults with chronic back pain would
//     be 5%, and in this setting the misclassification of patients as axSpA would outweigh the correct
//     classification."
// Lo que NO se escribe por falta de fuente: la fórmula del ASDAS (sus coeficientes no están en ninguna fuente
// abierta encontrada; la calculadora pide el valor ya calculado), los criterios ASAS de espondiloartritis
// periférica, las dosis de los biológicos, el cribado de tuberculosis y las vacunas, la fisiopatología.

export const meta = {
  id: 'espondiloartritis',
  titulo: 'Espondiloartritis axial',
  subtitulo: 'Reumatología e Inmunología Clínica',
  accent: '#4a5a7a'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>espondiloartritis axial</strong> es una enfermedad inflamatoria crónica con predilección por las sacroilíacas y la columna. Incluye a quien ya tiene sacroiliitis en la radiografía (<strong>espondiloartritis axial radiográfica</strong>, la antigua espondilitis anquilosante) y a quien todavía no la tiene (<strong>no radiográfica</strong>): las dos se parecen en la clínica, la carga de enfermedad y la respuesta al tratamiento. Son frecuentes la artritis, la entesitis y la dactilitis, y las manifestaciones extramusculoesqueléticas: uveítis anterior aguda, enfermedad inflamatoria intestinal y psoriasis.</p>
<p style="margin:0 0 14px;">Los criterios ASAS de 2009 sirven para <strong>clasificar</strong> en estudios: el diagnóstico lo hace el reumatólogo con la clínica, el laboratorio y la imagen, descartando otras causas. El tratamiento empieza siempre con educación, ejercicio y AINE, y escala a un biológico o un inhibidor de JAK solo si la actividad sigue alta.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: p. 2 (espectro con y sin sacroilitis radiográfica y manifestaciones asociadas).
export const definicionCite = [1];
export const bibliografia = [
  'Ramiro S, Nikiphorou E, Sepriano A, Ortolan A, Webers C, Baraliakos X, et al. ASAS-EULAR recommendations for the management of axial spondyloarthritis: 2022 update. Ann Rheum Dis. 2023;82(1):19-34. doi:10.1136/ard-2022-223296',
  'Rudwaleit M, van der Heijde D, Landewé R, Listing J, Akkoc N, Brandt J, et al. The development of Assessment of SpondyloArthritis international Society classification criteria for axial spondyloarthritis (part II): validation and final selection. Ann Rheum Dis. 2009;68(6):777-83. doi:10.1136/ard.2009.108233',
  'Rudwaleit M, Landewé R, van der Heijde D, Listing J, Brandt J, Braun J, et al. The development of Assessment of SpondyloArthritis international Society classification criteria for axial spondyloarthritis (part I): classification of paper patients by expert opinion including uncertainty appraisal. Ann Rheum Dis. 2009;68(6):770-6. doi:10.1136/ard.2009.108217',
  'Sieper J, van der Heijde D, Landewé R, Brandt J, Burgos-Vagas R, Collantes-Estevez E, et al. New criteria for inflammatory back pain in patients with chronic back pain: a real patient exercise by experts from the Assessment of SpondyloArthritis international Society (ASAS). Ann Rheum Dis. 2009;68(6):784-8. doi:10.1136/ard.2008.101501',
  'Hamilton L, Macgregor A, Toms A, Warmington V, Pinch E, Gaffney K. The prevalence of axial spondyloarthritis in the UK: a cross-sectional cohort study. BMC Musculoskelet Disord. 2015;16:392. doi:10.1186/s12891-015-0853-2',
  'Dubreuil M, Deodhar AA. Axial spondyloarthritis classification criteria: the debate continues. Curr Opin Rheumatol. 2017;29(4):317-22. doi:10.1097/BOR.0000000000000402',
  'Chen YH, Huang WN, Chen YM, Lai KL, Hsieh TY, Hung WT, et al. The BASDAI Cut-Off for Disease Activity Corresponding to the ASDAS Scores in a Taiwanese Cohort of Ankylosing Spondylitis. Front Med (Lausanne). 2022;9:856654. doi:10.3389/fmed.2022.856654'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace sospecharla',
      tituloB: 'Lo que la imita',
      compensada: 'Dolor lumbar de 3 meses o más que empezó antes de los 45 años, sobre todo si tiene rasgos inflamatorios: inicio insidioso, antes de los 40 años, dolor nocturno, mejoría con el ejercicio y no con el reposo. Suman los rasgos de espondiloartritis: artritis, entesitis del talón, dactilitis, uveítis, psoriasis, enfermedad de Crohn o colitis, buena respuesta a los AINE, historia familiar, HLA-B27 y PCR elevada.',
      descompensada: 'El dolor lumbar mecánico y los cambios degenerativos: en un estudio de atención primaria, de quienes tenían dolor de tipo inflamatorio, 45% tenían solo cambios degenerativos en la resonancia y 35% una resonancia normal. El edema óseo de las sacroilíacas aparece también con los cambios degenerativos y en personas sanas.'
    },
    laboratorio: [
      { prueba: 'HLA-B27', utilidad: 'Es un rasgo de espondiloartritis y la puerta del brazo clínico de los criterios ASAS: con HLA-B27 positivo bastan otros 2 rasgos sin imagen. Por definición está en el 100% de quienes cumplen el brazo clínico.' },
      { prueba: 'Proteína C reactiva', utilidad: 'Una PCR elevada, atribuible a la espondiloartritis, es rasgo de los criterios, forma parte del ASDAS y es el mejor predictor de respuesta a un inhibidor del TNF, por delante de la inflamación en la resonancia.' }
    ],
    no_invasivos: [
      { metodo: 'Criterios ASAS de dolor lumbar inflamatorio', interpretacion: 'Cinco datos: mejoría con el ejercicio, dolor nocturno, inicio insidioso, inicio antes de los 40 años y ausencia de mejoría con el reposo.', cutoff: '4 de 5: sensibilidad 79,6% y especificidad 72,4% en la cohorte de validación' },
      { metodo: 'ASDAS', interpretacion: 'Índice de actividad que combina dolor lumbar, dolor o tumefacción periférica, duración de la rigidez matutina, valoración global del paciente y PCR (o VSG). Se prefiere con PCR.', cutoff: 'Menos de 1,3 inactiva; 1,3 a 2,1 baja; 2,1 a 3,5 alta; más de 3,5 muy alta' }
    ],
    imagen: [
      { modalidad: 'Radiografía de sacroilíacas', hallazgos: 'Sacroiliitis de grado 2 o más bilateral, o de grado 3 a 4 unilateral, según los criterios de Nueva York modificados. Tarda de 6 a 10 años en aparecer desde el inicio de los síntomas, y la concordancia entre lectores para el grado es pobre.' },
      { modalidad: 'Resonancia de sacroilíacas', hallazgos: 'Sacroiliitis activa: una lesión de edema óseo en dos cortes consecutivos, o más de una lesión en un solo corte. Permite reconocer la enfermedad antes que la radiografía, pero un edema parecido aparece también con los cambios degenerativos y en sanos. No se recomienda de rutina para vigilar la actividad.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas contestan preguntas en orden. <strong>¿El dolor es inflamatorio?</strong>: los criterios ASAS de dolor lumbar inflamatorio. <strong>¿Se puede clasificar como espondiloartritis axial?</strong>: los criterios ASAS de 2009, con su brazo de imagen y su brazo clínico. <strong>¿Está activa y toca escalar?</strong>: el ASDAS y los requisitos de la ASAS-EULAR 2022 para empezar un biológico o un inhibidor de JAK.',
    escalas: [
      { nombre: 'Criterios ASAS de espondiloartritis axial (calculadora disponible)', componentes: 'Requisito: dolor lumbar de 3 meses o más que empezó antes de los 45 años. Rasgos de espondiloartritis: dolor lumbar inflamatorio, artritis, entesitis del talón, uveítis, dactilitis, psoriasis, enfermedad de Crohn o colitis, buena respuesta a los AINE, historia familiar de espondiloartritis, HLA-B27 y PCR elevada.', formula: 'Brazo de imagen: sacroiliitis en la radiografía (Nueva York modificados) o en la resonancia, más al menos 1 rasgo. Brazo clínico: HLA-B27 más al menos 2 rasgos más.', interpretacion: 'En la cohorte de validación: sensibilidad 82,9% y especificidad 84,4%; el brazo de imagen solo, 66,2% y 97,3%. Son criterios de clasificación, no de diagnóstico.' },
      { nombre: 'Dolor lumbar inflamatorio según la ASAS (calculadora disponible)', componentes: 'Mejoría con el ejercicio, dolor nocturno, inicio insidioso, inicio antes de los 40 años y ausencia de mejoría con el reposo, en un paciente con dolor lumbar crónico.', formula: 'Se cumple con 4 de los 5.', interpretacion: 'Sensibilidad 77,0% y especificidad 91,7% en los pacientes del taller de expertos; 79,6% y 72,4% en la cohorte de validación.' },
      { nombre: 'ASDAS y requisitos para un biológico o un inhibidor de JAK (calculadora disponible)', componentes: 'Diagnóstico clínico por el reumatólogo; PCR elevada, inflamación en la resonancia o sacroiliitis radiográfica; fracaso del tratamiento convencional; ASDAS.', formula: 'ASDAS: menos de 1,3 inactiva, 1,3 a 2,1 baja, 2,1 a 3,5 alta, más de 3,5 muy alta. Escalar con ASDAS de 2,1 o más (o BASDAI de 4 o más si no hay ASDAS) tras al menos 2 AINE a dosis máxima durante 4 semanas en total. Continuar si a las 12 semanas el ASDAS bajó 1,1 o más.', interpretacion: 'La calculadora pide el ASDAS ya calculado: su fórmula no se reproduce aquí.' },
      { nombre: 'Criterios de Nueva York modificados', componentes: 'Clínicos: dolor lumbar y rigidez de más de 3 meses que mejora con el ejercicio y no con el reposo; limitación de la movilidad lumbar en los planos sagital y frontal; limitación de la expansión torácica para la edad y el sexo. Radiológico: sacroiliitis de grado 2 o más bilateral o de grado 3 a 4 unilateral.', formula: 'Espondilitis anquilosante definida: criterio radiológico más al menos un criterio clínico.', interpretacion: 'Exigen daño radiográfico, que tarda años en aparecer: por eso no reconocen la enfermedad temprana, y de ahí los criterios ASAS.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Dolor lumbar inflamatorio',
      color: '#4a5a7a',
      definicion: 'El síntoma más temprano y frecuente de la espondiloartritis axial: un conjunto de rasgos que sugieren un origen inflamatorio del dolor lumbar crónico.',
      clinica: 'Dolor lumbar crónico de inicio insidioso y en gente joven, que no mejora con el reposo, despierta por la noche y mejora con el ejercicio.',
      criterios_dx: 'Criterios ASAS: mejoría con el ejercicio, dolor nocturno, inicio insidioso, inicio antes de los 40 años y ausencia de mejoría con el reposo. Se cumple con 4 de los 5, con sensibilidad de 79,6% y especificidad de 72,4% en la cohorte de validación.',
      dx_diferencial: 'Cumplir los criterios de dolor inflamatorio no es tener espondiloartritis: en un estudio de atención primaria, menos de 10% de quienes los cumplían cumplió después los criterios ASAS de espondiloartritis axial, y la mayoría tenía una resonancia normal o solo cambios degenerativos.',
      algoritmo: [
        'Dolor lumbar de 3 meses o más',
        'Contar los 5 rasgos inflamatorios',
        '4 o más: dolor inflamatorio',
        'Buscar los demás rasgos de espondiloartritis'
      ]
    },
    {
      nombre: 'Criterios de clasificación ASAS de espondiloartritis axial',
      color: '#3d6470',
      definicion: 'Criterios de 2009 que clasifican la espondiloartritis axial con y sin sacroiliitis radiográfica, en pacientes con dolor lumbar crónico que empezó antes de los 45 años.',
      epidemiologia: 'En la cohorte de desarrollo (649 pacientes de 25 centros con dolor lumbar crónico de causa no aclarada), 60,2% tenían espondiloartritis axial, y de ellos 70% eran no radiográficos.',
      criterios_dx: 'Dolor lumbar de 3 meses o más con inicio antes de los 45 años, y uno de dos brazos. Brazo de imagen: sacroiliitis en la radiografía o en la resonancia más al menos 1 rasgo de espondiloartritis. Brazo clínico: HLA-B27 más al menos 2 rasgos más. Rasgos: dolor inflamatorio, artritis, entesitis del talón, uveítis, dactilitis, psoriasis, enfermedad de Crohn o colitis, buena respuesta a los AINE, historia familiar, HLA-B27 y PCR elevada.',
      laboratorio: 'HLA-B27 y PCR elevada son rasgos de espondiloartritis; el HLA-B27 abre además el brazo clínico. Se puede cumplir el brazo clínico aunque no se conozca la imagen.',
      dx_diferencial: 'Quienes cumplen el brazo clínico son con menos frecuencia hombres (42% frente a 59%) y tienen PCR más baja que quienes cumplen el de imagen, dos datos asociados a menor progresión radiográfica.',
      algoritmo: [
        'Dolor lumbar de 3 meses o más, inicio antes de 45 años',
        'Sacroiliitis en imagen y 1 rasgo: brazo de imagen',
        'HLA-B27 y 2 rasgos más: brazo clínico',
        'Clasificar no es diagnosticar'
      ]
    },
    {
      nombre: 'Sacroiliitis en la radiografía y en la resonancia',
      color: '#5a4a6b',
      definicion: 'La imagen que sostiene el brazo de imagen de los criterios ASAS: sacroiliitis radiográfica según los criterios de Nueva York modificados, o inflamación activa en la resonancia muy sugestiva de sacroiliitis.',
      criterios_dx: 'Radiografía: sacroiliitis de grado 2 o más bilateral, o de grado 3 a 4 unilateral. Resonancia: una lesión de edema óseo en la sacroilíaca en dos cortes consecutivos, o más de una lesión en un solo corte.',
      dx_diferencial: 'El edema óseo de las sacroilíacas aparece también por cambios degenerativos y en personas sanas; en adultos jóvenes con dolor lumbar crónico se vio "sacroiliitis" en la resonancia en 21%, mucho más de lo esperado para la enfermedad.',
      pronostico: 'La sacroiliitis radiográfica tarda de 6 a 10 años en aparecer desde el inicio de los síntomas. La concordancia entre lectores para el grado radiográfico es pobre, y el entrenamiento apenas la mejora.',
      algoritmo: [
        'Radiografía: grado 2 bilateral o 3 a 4 unilateral',
        'Resonancia: edema óseo con la definición ASAS',
        'Edema aislado: pensar también en cambios degenerativos',
        'La resonancia cambió la clasificación en 21% de los casos'
      ]
    },
    {
      nombre: 'Rendimiento de los criterios y riesgo de sobreclasificar',
      color: '#8a6a2e',
      definicion: 'Lo que rinden los criterios ASAS y por qué no deben usarse para diagnosticar en poblaciones donde la enfermedad es poco frecuente.',
      criterios_dx: 'En la cohorte de validación, sensibilidad 82,9% y especificidad 84,4%; el brazo de imagen solo, 66,2% y 97,3%. Fueron más específicos que los criterios ESSG modificados (especificidad 65,1%) y algo más que los de Amor (77,5%). En un metaanálisis de 7 cohortes con casi 5000 pacientes, la especificidad combinada fue 87%; el brazo clínico es menos específico que el de imagen (83% frente a 97%).',
      dx_diferencial: 'En adultos jóvenes no seleccionados con dolor lumbar crónico, la prevalencia esperada es de 5%: ahí los mal clasificados superarían a los bien clasificados. En un estudio estadounidense de adultos con dolor lumbar crónico, aplicar los criterios directamente clasificó a 47% como espondiloartritis axial, con especificidad de 79%.',
      pronostico: 'En el seguimiento de la cohorte original (media de 4,4 años), el valor predictivo positivo frente al diagnóstico del reumatólogo fue de 86% a 96%.',
      algoritmo: [
        'Criterios para estudios, no para diagnosticar',
        'Población poco seleccionada: más falsos positivos',
        'Brazo clínico: menos específico',
        'El diagnóstico lo hace el reumatólogo'
      ]
    },
    {
      nombre: 'Medir la actividad: ASDAS y BASDAI',
      color: '#3f6b52',
      definicion: 'Los índices con que se vigila la actividad de la espondiloartritis axial. La ASAS-EULAR recomienda el ASDAS, preferiblemente con PCR.',
      criterios_dx: 'ASDAS: combina dolor lumbar, dolor o tumefacción periférica, duración de la rigidez matutina, valoración global del paciente y PCR (o VSG). Cortes: menos de 1,3 inactiva, 1,3 a 2,1 baja, 2,1 a 3,5 alta, más de 3,5 muy alta. El BASDAI refleja solo la perspectiva del paciente; su corte de 4 para escalar se eligió de forma arbitraria.',
      tx_medico: 'Vigilar con resultados referidos por el paciente, exploración, laboratorio e imagen según la presentación, con la frecuencia que pidan los síntomas, la gravedad y el tratamiento. La resonancia no se recomienda de rutina para vigilar; las radiografías de columna, si se hacen, con al menos 2 años de intervalo.',
      pronostico: 'Un ASDAS más alto se asocia a más formación de sindesmofitos, cosa que el BASDAI solo no muestra. La presencia de sindesmofitos predice que aparecerán más.',
      algoritmo: [
        'ASDAS con PCR',
        'Menos de 1,3: inactiva',
        '2,1 o más: actividad alta',
        'Fibromialgia o depresión: pueden subir el índice'
      ]
    },
    {
      nombre: 'Tratamiento no farmacológico: educación, ejercicio y tabaco',
      color: '#3d6470',
      definicion: 'La base del tratamiento de todo paciente con espondiloartritis axial, combinada siempre con el tratamiento farmacológico.',
      tx_medico: 'Educar sobre la enfermedad, animar al ejercicio regular y a dejar de fumar, y considerar la fisioterapia. El ejercicio supervisado se cumple mejor y rinde más que el ejercicio en casa. Las intervenciones sin beneficio probado no deben presentarse como fisioterapia.',
      factores_riesgo: [
        'Tabaquismo: factor de riesgo de inflamación espinal y de progresión'
      ],
      pronostico: 'El ejercicio tiene beneficio en la enfermedad independiente del tratamiento farmacológico. No se ha estudiado si dejar de fumar mejora la espondiloartritis, pero se recomienda por sus riesgos conocidos.',
      algoritmo: [
        'Educación desde el inicio',
        'Ejercicio regular, mejor supervisado',
        'Dejar de fumar',
        'Fisioterapia si no se ejercita solo'
      ]
    },
    {
      nombre: 'AINE: primera línea',
      color: '#3f6b52',
      definicion: 'El primer fármaco para el dolor y la rigidez en la espondiloartritis axial. Al suprimir la inflamación, a menudo bastan para controlar la actividad.',
      tx_farmacologico: 'AINE hasta la dosis máxima, valorando riesgos y beneficios. Si responde bien, se prefiere el uso continuo cuando hace falta para controlar los síntomas; si no hace falta, a demanda, por los riesgos del uso prolongado. La decisión de usarlos de forma continua se basa solo en los síntomas, no en intentar frenar el daño estructural, cuya evidencia es contradictoria.',
      criterios_trasplante: 'Sin respuesta tras al menos 2 AINE a dosis máxima durante 4 semanas en total, junto con el tratamiento no farmacológico, se considera fracaso del tratamiento convencional.',
      algoritmo: [
        'AINE hasta dosis máxima',
        'Continuo solo si hace falta para los síntomas',
        'Dos AINE en 4 semanas sin respuesta: fracaso',
        'Valorar el siguiente escalón'
      ]
    },
    {
      nombre: 'Glucocorticoides, analgésicos y FAME convencionales',
      color: '#8a6a2e',
      definicion: 'Los fármacos que tienen un lugar limitado en la espondiloartritis axial y los que no lo tienen en la enfermedad puramente axial.',
      tx_farmacologico: 'Analgésicos (paracetamol, opioides o similares) solo para el dolor residual cuando lo anterior falla, está contraindicado o no se tolera; los opioides prolongados no se recomiendan. Pueden considerarse las infiltraciones de glucocorticoide en el sitio de inflamación musculoesquelética; no los glucocorticoides sistémicos prolongados en la enfermedad axial. Los FAME convencionales no se usan en la enfermedad puramente axial (sulfasalazina, metotrexato y leflunomida no fueron eficaces); la sulfasalazina puede considerarse si hay artritis periférica, y el metotrexato no demostró eficacia ni ahí.',
      algoritmo: [
        'Dolor residual: analgésico, opioide solo breve',
        'Inflamación local: infiltración',
        'Enfermedad axial: sin glucocorticoide sistémico prolongado',
        'Artritis periférica: sulfasalazina'
      ]
    },
    {
      nombre: 'Cuándo empezar un biológico o un inhibidor de JAK',
      color: '#7a3b4f',
      definicion: 'Los requisitos de la ASAS-EULAR 2022 para escalar a un inhibidor del TNF, un inhibidor de la IL-17 o un inhibidor de JAK cuando la actividad sigue alta pese al tratamiento convencional.',
      criterios_dx: 'Cuatro pasos: diagnóstico clínico por el reumatólogo; PCR elevada, inflamación en la resonancia de sacroilíacas o sacroiliitis radiográfica (en ese orden de fuerza para predecir respuesta); fracaso del tratamiento convencional (al menos 2 AINE a dosis máxima durante 4 semanas en total; en la forma periférica, además una infiltración y sulfasalazina); y ASDAS de 2,1 o más (BASDAI de 4 o más si no se puede usar el ASDAS), con la opinión favorable del reumatólogo.',
      tx_farmacologico: 'Inhibidor del TNF, inhibidor de la IL-17 o inhibidor de JAK; la práctica actual es empezar con un inhibidor del TNF o de la IL-17, por su mayor experiencia. Con los inhibidores de JAK ser restrictivo por encima de los 65 años, o por encima de los 50 con otro factor de riesgo cardiovascular. Entre fármacos de eficacia y seguridad parecidas, el de menor costo, incluidos los biosimilares.',
      pronostico: 'Continuar si a las 12 semanas o más el ASDAS bajó 1,1 o más y el reumatólogo es favorable; si se usó el BASDAI para empezar, una mejoría de 2 o más.',
      algoritmo: [
        'Diagnóstico clínico confirmado',
        'PCR, resonancia o radiografía positivas',
        '2 AINE en 4 semanas sin respuesta',
        'ASDAS 2,1 o más: TNF o IL-17'
      ]
    },
    {
      nombre: 'Manifestaciones extramusculoesqueléticas y elección del fármaco',
      color: '#5a4a6b',
      definicion: 'Cómo cambian la elección del biológico la uveítis, la enfermedad inflamatoria intestinal y la psoriasis.',
      tx_farmacologico: 'Uveítis recurrente o enfermedad inflamatoria intestinal activa: preferir un anticuerpo monoclonal contra el TNF (infliximab, adalimumab, certolizumab, golimumab), porque el etanercept dio resultados contradictorios en la uveítis y no fue eficaz en la enfermedad intestinal. Los inhibidores de la IL-17 están contraindicados con enfermedad inflamatoria intestinal activa. Psoriasis importante: puede preferirse un inhibidor de la IL-17, superior al adalimumab en la piel en ensayos de artritis psoriásica.',
      dx_diferencial: 'La preferencia por el anticuerpo monoclonal contra el TNF se pensó para quien tiene episodios frecuentes y recientes de uveítis, no para un episodio aislado antiguo.',
      algoritmo: [
        'Uveítis recurrente: anticuerpo monoclonal anti-TNF',
        'Enfermedad intestinal activa: anti-TNF, nunca IL-17',
        'Psoriasis importante: IL-17',
        'Etanercept: no si hay uveítis o colitis'
      ]
    },
    {
      nombre: 'Falta de respuesta, cambio y reducción',
      color: '#8c3a34',
      definicion: 'Qué hacer si el biológico o el inhibidor de JAK no funciona, y cuándo reducirlo.',
      tx_farmacologico: 'Sin respuesta, primero replantear el diagnóstico y buscar comorbilidades (fibromialgia, depresión, osteoartritis), que suben la actividad percibida y empeoran la respuesta. Si la espondiloartritis activa se confirma, cambiar a otro biológico (inhibidor del TNF o de la IL-17) o a un inhibidor de JAK; tras un inhibidor del TNF, otro inhibidor del TNF o uno de la IL-17 siguen siendo eficaces, aunque menos. En remisión sostenida (al menos 6 meses) puede reducirse el biológico, sobre todo espaciando las dosis; la retirada brusca lleva a muchos brotes.',
      pronostico: 'En un ensayo con certolizumab, continuar o reducir tuvo menos brotes que suspender. Para los inhibidores de la IL-17 solo hay un estudio de retirada, con muchos brotes, y ninguno de los inhibidores de JAK.',
      algoritmo: [
        'Sin respuesta: ¿es espondiloartritis?',
        'Buscar fibromialgia, depresión, osteoartritis',
        'Activa confirmada: cambiar de fármaco',
        'Remisión de 6 meses: espaciar, no suspender'
      ]
    },
    {
      nombre: 'Cirugía y fractura vertebral',
      color: '#4a5a6b',
      definicion: 'Las dos situaciones del daño estructural avanzado que cambian la conducta: la cadera destruida y el cambio brusco en el curso de la enfermedad.',
      tx_medico: 'Prótesis total de cadera ante dolor refractario o discapacidad con daño radiográfico, sea cual sea la edad (sin cementar en los jóvenes). Osteotomía correctora de columna en centros especializados ante una deformidad grave e incapacitante.',
      complementarios: 'Ante un cambio importante en el curso de la enfermedad, pensar en causas distintas de la inflamación, sobre todo una fractura vertebral, y pedir resonancia o tomografía.',
      pronostico: 'Con la columna anquilosada, una fractura ocurre incluso con un traumatismo menor y suele evolucionar peor que en la población general.',
      algoritmo: [
        'Cadera destruida y dolorosa: prótesis a cualquier edad',
        'Deformidad grave: osteotomía en centro especializado',
        'Cambio brusco: descartar fractura',
        'Columna anquilosada: fractura con trauma menor'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La espondiloartritis axial se sigue en consulta, con el manejo multidisciplinario coordinado por el reumatólogo. El objetivo es la mejor calidad de vida: controlar síntomas e inflamación, prevenir el daño estructural y conservar la función y la vida social. Las decisiones se comparten con el paciente y tienen en cuenta el costo.',
    parametros: [
      'ASDAS con PCR',
      'Dolor, rigidez matutina, fatiga y función',
      'Articulaciones tumefactas y movilidad espinal',
      'Uveítis, enfermedad intestinal y psoriasis',
      'Respuesta a las 12 semanas de un biológico',
      'Factores de riesgo antes de un inhibidor de JAK'
    ],
    criterios_uci_general: 'Cambio brusco del dolor o de la movilidad en un paciente con la columna anquilosada: sospechar una fractura vertebral, aun sin traumatismo importante, y pedir resonancia o tomografía.',
    criterios_tips_general: 'Uveítis recurrente o enfermedad intestinal activa: anticuerpo monoclonal contra el TNF. Psoriasis importante: inhibidor de la IL-17. Fibromialgia, depresión u osteoartritis: pueden subir el ASDAS y el BASDAI sin inflamación activa.',
    criterios_trasplante_general: 'Escalar con ASDAS de 2,1 o más tras 2 AINE a dosis máxima durante 4 semanas; cambiar de fármaco si a las 12 semanas el ASDAS no bajó 1,1, una vez confirmado el diagnóstico.',
    prevencion: 'Ejercicio regular, dejar de fumar, AINE para los síntomas y control de la inflamación: un ASDAS alto se asocia a más sindesmofitos.'
  }
};

export const compCites = {
  'Dolor lumbar inflamatorio': {
    definicion: [5], clinica: [4], criterios_dx: [4], dx_diferencial: [5]
  },
  'Criterios de clasificación ASAS de espondiloartritis axial': {
    definicion: [2, 6], epidemiologia: [2], criterios_dx: [2, 5], laboratorio: [5, 6], dx_diferencial: [5]
  },
  'Sacroiliitis en la radiografía y en la resonancia': {
    definicion: [5], criterios_dx: [5, 6], dx_diferencial: [6], pronostico: [6]
  },
  'Rendimiento de los criterios y riesgo de sobreclasificar': {
    definicion: [1, 6], criterios_dx: [2, 6], dx_diferencial: [6], pronostico: [6]
  },
  'Medir la actividad: ASDAS y BASDAI': {
    definicion: [1], criterios_dx: [1, 7], tx_medico: [1], pronostico: [1]
  },
  'Tratamiento no farmacológico: educación, ejercicio y tabaco': {
    definicion: [1], tx_medico: [1], factores_riesgo: [1], pronostico: [1]
  },
  'AINE: primera línea': {
    definicion: [1], tx_farmacologico: [1], criterios_trasplante: [1]
  },
  'Glucocorticoides, analgésicos y FAME convencionales': {
    definicion: [1], tx_farmacologico: [1]
  },
  'Cuándo empezar un biológico o un inhibidor de JAK': {
    definicion: [1], criterios_dx: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Manifestaciones extramusculoesqueléticas y elección del fármaco': {
    definicion: [1], tx_farmacologico: [1], dx_diferencial: [1]
  },
  'Falta de respuesta, cambio y reducción': {
    definicion: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Cirugía y fractura vertebral': {
    definicion: [1], tx_medico: [1], complementarios: [1], pronostico: [1]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan hacia una espondiloartritis';
export const estigmas = [
  { s: 'Dolor lumbar que despierta de noche y mejora al moverse', p: 'Dolor lumbar inflamatorio', desc: 'Con inicio insidioso y antes de los 40 años, cumple los criterios ASAS.' },
  { s: 'Dolor en el talón o en la inserción del tendón de Aquiles', p: 'Entesitis', desc: 'Rasgo de espondiloartritis en los criterios ASAS.' },
  { s: 'Dedo hinchado entero, "en salchicha"', p: 'Dactilitis', desc: 'Rasgo de espondiloartritis.' },
  { s: 'Ojo rojo doloroso con fotofobia, recurrente', p: 'Uveítis anterior aguda', desc: 'Si recurre, orienta la elección hacia un anticuerpo monoclonal contra el TNF.' },
  { s: 'Diarrea crónica con sangre o dolor abdominal', p: 'Enfermedad inflamatoria intestinal', desc: 'Rasgo de espondiloartritis; con enfermedad activa, los inhibidores de la IL-17 están contraindicados.' },
  { s: 'Placas descamativas en piel', p: 'Psoriasis', desc: 'Rasgo de espondiloartritis; si es importante, puede preferirse un inhibidor de la IL-17.' },
  { s: 'Alivio claro del dolor lumbar con un AINE', p: 'Buena respuesta a los AINE', desc: 'Es un rasgo de espondiloartritis en sí mismo.' },
  { s: 'Columna rígida con dolor nuevo tras una caída leve', p: 'Fractura vertebral', desc: 'Con la columna anquilosada ocurre con traumatismos menores.' }
];

export const escalaRefs = {
  'Criterios ASAS de espondiloartritis axial (calculadora disponible)': [2, 5],
  'Dolor lumbar inflamatorio según la ASAS (calculadora disponible)': [4],
  'ASDAS y requisitos para un biológico o un inhibidor de JAK (calculadora disponible)': [1, 7],
  'Criterios de Nueva York modificados': [5, 6]
};

export const escalaCalc = {
  'Criterios ASAS de espondiloartritis axial (calculadora disponible)': 'asasAxSpA',
  'Dolor lumbar inflamatorio según la ASAS (calculadora disponible)': 'dolorInflamatorioAsas',
  'ASDAS y requisitos para un biológico o un inhibidor de JAK (calculadora disponible)': 'biologicoAxSpA'
};

export const compGroups = [
  { title: 'Diagnóstico y clasificación', items: ['Dolor lumbar inflamatorio', 'Criterios de clasificación ASAS de espondiloartritis axial', 'Sacroiliitis en la radiografía y en la resonancia', 'Rendimiento de los criterios y riesgo de sobreclasificar'] },
  { title: 'Evaluación y tratamiento inicial', items: ['Medir la actividad: ASDAS y BASDAI', 'Tratamiento no farmacológico: educación, ejercicio y tabaco', 'AINE: primera línea', 'Glucocorticoides, analgésicos y FAME convencionales'] },
  { title: 'Biológicos y situaciones especiales', items: ['Cuándo empezar un biológico o un inhibidor de JAK', 'Manifestaciones extramusculoesqueléticas y elección del fármaco', 'Falta de respuesta, cambio y reducción', 'Cirugía y fractura vertebral'] }
];

export const complicacionesIntro = 'Las cuatro primeras fichas son el diagnóstico: el dolor lumbar inflamatorio, los criterios ASAS, la sacroiliitis en la imagen y lo que rinden los criterios. Las cuatro siguientes, la evaluación y el tratamiento inicial: el ASDAS, el tratamiento no farmacológico, los AINE y los fármacos de lugar limitado. Las cuatro últimas, el escalamiento: cuándo empezar un biológico, cómo eligen la uveítis, la colitis y la psoriasis, qué hacer sin respuesta y la cirugía. FAME: fármaco antirreumático modificador de la enfermedad.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo preocuparse',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención del daño'
};

export const diagnosticoIntro = 'La espondiloartritis axial se sospecha ante un dolor lumbar crónico que empezó antes de los 45 años, sobre todo si es inflamatorio, y se apoya en los rasgos de espondiloartritis, el HLA-B27, la PCR y la imagen de las sacroilíacas. Los criterios ASAS clasifican; el diagnóstico lo hace el reumatólogo descartando otras causas.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y tratamiento' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'ESPONDILOARTRITIS AXIAL', color: '#4a5a7a', target: 'definicion' },
  branches: [
    { title: 'Sospechar', sub: 'Dolor lumbar crónico antes de 45 años', color: '#4a5a7a', target: 'diagnostico', leaves: [
      { title: 'Brazo de imagen', sub: 'Sacroiliitis y 1 rasgo', color: '#3d6470', target: 'clasificacion' },
      { title: 'Brazo clínico', sub: 'HLA-B27 y 2 rasgos', color: '#5a4a6b', target: 'clasificacion' }
    ] },
    { title: 'Tratar', sub: 'Educación, ejercicio y AINE', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'AINE', sub: 'Hasta dosis máxima', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Periférica', sub: 'Infiltración o sulfasalazina', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Escalar', sub: 'ASDAS 2,1 o más tras 2 AINE', color: '#7a3b4f', target: 'complicaciones', leaves: [
      { title: 'TNF o IL-17', sub: 'Según uveítis, colitis o piel', color: '#7a3b4f', target: 'complicaciones' },
      { title: 'Sin respuesta', sub: 'Replantear el diagnóstico', color: '#8c3a34', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [5, 1], no_invasivos: [4, 7], imagen: [5, 6] };
export const clasificacionCite = [1, 2, 4, 5, 7];
export const seguimientoCite = [1];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
