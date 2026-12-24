// topics/tamizaje-oncologico/content.js - Tamizaje de cáncer en el adulto: colon, mama, cuello uterino, pulmón y próstata, y cuándo dejar de buscar.
// Fuentes, leídas en su página o texto completo (los números son los de bibliografia[]):
//   [1] USPSTF 2021 colorrectal, [2] USPSTF 2024 mama, [3] USPSTF 2021 pulmón, [21] USPSTF 2018 cuello uterino: texto de la página web del grupo.
//   [4] ACS 2026 cuello uterino, con su corrección (doi 10.3322/caac.70066: la exposición a dietilestilbestrol «puede» salir del tamizaje).
//   [5] ACS 2026 próstata. [6] PAPPS 2024 (España): cánceres que no se buscan y tabla 2 de signos de alarma.
//   [7] PRONAM de cáncer de mama 2026, tablas 1, 2 y 4. [8] NOM-041, numerales 7.2 y 7.3. [9] Consenso mexicano de cuello uterino 2024.
//   [10] NOM-048, numerales 6.2, 8.1.1 y 8.1.7. [11] GPC IMSS-145-08, páginas 17 a 38. [12] Gupta 2020, tablas 4 y 5. [13] ASCCP 2019.
//   [14] Lee 2013 y [15] Kim 2025: tiempo hasta el beneficio. [16] y [17] Schonberg: puntos y mortalidad a 10 años.
//   [18] ACS pulmón 2023 y [19] ACS colorrectal 2026: SOLO EL RESUMEN es accesible. [20] ETES 2023 de la Secretaría de Salud.
// Discrepancias que el tema dice en voz alta:
//   - Mama: PAPPS empieza a los 50; USPSTF, NOM-041 y PRONAM a los 40. La NOM llega a 69; USPSTF a 74; el PRONAM suspende a los 75.
//     El PRONAM no imprime un intervalo: el de 2 años viene de la NOM-041 y del USPSTF.
//   - Pulmón: USPSTF exige haber dejado de fumar hace menos de 15 años; la ACS 2023 quitó ese límite; PAPPS sugiere no hacerlo aún en España.
//   - Próstata: ACS 2026 fija PSA ≥3 (≥6,5 de 70 a 74) y descarta el tacto; la NOM-048 usa ≥4 y suma tacto y cuestionario.
//   - Cuello uterino: ACS y consenso mexicano, VPH desde los 25; la Secretaría de Salud, citología de 25 a 34 y VPH de 35 a 64.
//     Tras una lesión de alto grado: 25 años de controles en [4]; el USPSTF 2018 decía 20.
//   - Colon: USPSTF y ACS desde los 45; GPC del IMSS y PAPPS desde los 50.

export const meta = {
  id: 'tamizaje-oncologico',
  titulo: 'Tamizaje oncológico',
  accent: '#3d5f7a'
};

export const definicionText = `<p style="margin:0 0 14px;">El <strong>tamizaje</strong> es buscar un cáncer, o la lesión que lo precede, en una persona <strong>sin síntomas</strong>. Si hay un síntoma, la misma prueba ya no es tamizaje: es diagnóstico, y no espera ni se guía por la edad.</p>
<p style="margin:0 0 14px;">En el adulto de riesgo promedio, cinco cánceres tienen una prueba que reduce muertes: <strong>colon y recto</strong>, <strong>mama</strong>, <strong>cuello uterino</strong>, <strong>pulmón</strong> (solo en quien fuma o fumó mucho) y <strong>próstata</strong> (con una decisión informada). En ovario, páncreas, tiroides y endometrio, buscar sin síntomas no ha demostrado beneficio.</p>
<p style="margin:0;">Tres preguntas ordenan la consulta: ¿<strong>qué órganos tiene y qué riesgo</strong>?, ¿<strong>vivirá lo suficiente</strong> para beneficiarse? (cerca de 10 años en mama y colon) y ¿<strong>qué hará con un resultado positivo</strong>? Una prueba positiva sin su estudio de confirmación no salva a nadie.</p>`;
export const definicionCite = [1, 2, 3, 5, 6, 14];

export const bibliografia = [
  'US Preventive Services Task Force. Colorectal cancer: screening. Final recommendation statement. 2021. https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/colorectal-cancer-screening',
  'US Preventive Services Task Force. Breast cancer: screening. Final recommendation statement. 2024. https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/breast-cancer-screening',
  'US Preventive Services Task Force. Lung cancer: screening. Final recommendation statement. 2021. https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/lung-cancer-screening',
  'Perkins RB, Wolf AMD, Church TR, Elkin EB, Skates SJ, Etzioni RD, et al. Self-collected vaginal specimens for human papillomavirus testing and guidance on screening exit: an update to the American Cancer Society cervical cancer screening guideline. CA Cancer J Clin. 2026;76(1):e70041. doi:10.3322/caac.70041 (corrección: doi:10.3322/caac.70066)',
  'Hoffman RM, Wolf AMD, Etzioni RD, Oeffinger KC, Raoof S, Walter LC, et al. American Cancer Society guideline for the early detection of prostate cancer, 2026. CA Cancer J Clin. 2026;76(6):e70112. doi:10.3322/caac.70112',
  'Bartolomé-Moreno C, Melús-Palazón E, Vela-Vallespín C, Arana-Ballestar S, Gallego M, Navarro J, et al. Recomendaciones de prevención del cáncer. Actualización 2024. Aten Primaria. 2024;56(Suppl 1):103128. doi:10.1016/j.aprim.2024.103128',
  'Consejo de Salubridad General. Protocolo Nacional de Atención Médica (PRONAM): cáncer de mama. México; 6 de marzo de 2026. https://pronamsalud.csg.gob.mx/pronam-cancer-de-mama.pdf',
  'Secretaría de Salud. Norma Oficial Mexicana NOM-041-SSA2-2011, para la prevención, diagnóstico, tratamiento, control y vigilancia epidemiológica del cáncer de mama. Diario Oficial de la Federación; 9 de junio de 2011.',
  'Barquet-Muñoz SA, Arteaga-Gómez C, Díaz-López E, Rodríguez-Trejo A, Marquez-Acosta J, Aranda-Flores C. Current status and challenges in timely detection of cervical cancer in Mexico: expert consensus. Front Oncol. 2024;14:1383105. doi:10.3389/fonc.2024.1383105',
  'Secretaría de Salud. Norma Oficial Mexicana NOM-048-SSA2-2017, para la prevención, detección, diagnóstico, tratamiento, control y vigilancia epidemiológica del crecimiento prostático benigno y cáncer de próstata. Diario Oficial de la Federación; 15 de diciembre de 2017.',
  'Instituto Mexicano del Seguro Social. Guía de práctica clínica IMSS-145-08: detección oportuna y diagnóstico de cáncer de colon y recto no hereditario en el adulto. México. https://www.imss.gob.mx/sites/all/statics/guiasclinicas/145GER.pdf',
  'Gupta S, Lieberman D, Anderson JC, Burke CA, Dominitz JA, Kaltenbach T, et al. Recommendations for follow-up after colonoscopy and polypectomy: a consensus update by the US Multi-Society Task Force on Colorectal Cancer. Gastroenterology. 2020;158(4):1131-1153.e5. doi:10.1053/j.gastro.2019.10.026',
  'Perkins RB, Guido RS, Castle PE, Chelmow D, Einstein MH, Garcia F, et al. 2019 ASCCP risk-based management consensus guidelines for abnormal cervical cancer screening tests and cancer precursors. J Low Genit Tract Dis. 2020;24(2):102-131. doi:10.1097/LGT.0000000000000525',
  'Lee SJ, Boscardin WJ, Stijacic-Cenzer I, Conell-Price J, O\'Brien S, Walter LC. Time lag to benefit after screening for breast and colorectal cancer: meta-analysis of survival data from the United States, Sweden, United Kingdom, and Denmark. BMJ. 2013;346:e8441. doi:10.1136/bmj.e8441',
  'Kim EE, Cenzer I, Graham FJ, Kang J, Lee SJ, Rustagi AS. Time to benefit for lung cancer screening: a systematic review and survival meta-analysis. Am J Prev Med. 2025;69(2):107736. doi:10.1016/j.amepre.2025.107736',
  'Schonberg MA, Davis RB, McCarthy EP, Marcantonio ER. Index to predict 5-year mortality of community-dwelling adults aged 65 and older using data from the National Health Interview Survey. J Gen Intern Med. 2009;24(10):1115-1122. doi:10.1007/s11606-009-1073-y',
  'Schonberg MA, Li V, Marcantonio ER, Davis RB, McCarthy EP. Predicting mortality up to 14 years among community-dwelling adults aged 65 and older. J Am Geriatr Soc. 2017;65(6):1310-1315. doi:10.1111/jgs.14805',
  'Wolf AMD, Oeffinger KC, Shih TY, Walter LC, Church TR, Fontham ETH, et al. Screening for lung cancer: 2023 guideline update from the American Cancer Society. CA Cancer J Clin. 2024;74(1):50-81. doi:10.3322/caac.21811',
  'Wolf AMD, Hoffman RM, Walter LC, Zeigler-Johnson C, Church TR, Guerra CE, et al. Colorectal cancer screening: an update to the American Cancer Society guideline, 2026. CA Cancer J Clin. 2026;76(3):e70083. doi:10.3322/caac.70083',
  'Secretaría de Salud. Evaluación de tecnologías para la salud: tamizaje de cáncer de cuello uterino con prueba de VPH. México; julio de 2023. https://www.gob.mx/cms/uploads/attachment/file/845238/ETES_tamizaje_CCU_12-07-23.pdf',
  'US Preventive Services Task Force. Cervical cancer: screening. Final recommendation statement. 2018. https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/cervical-cancer-screening'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Sin síntomas: tamizaje',
      tituloB: 'Con un signo de alarma: diagnóstico',
      compensada: 'Cinco datos bastan para armar el plan: edad, órganos presentes, tabaco en paquetes-año, familiares de primer grado con cáncer (cuál y a qué edad) y fecha con resultado de cada prueba previa. Un sexto dato decide si se sigue o se para: cuánto se espera que viva.',
      descompensada: 'Sangrado rectal, anemia ferropénica, nódulo mamario, sangrado vaginal después del coito o de la menopausia, hemoptisis, disfonía persistente o pérdida de peso: pedir el estudio diagnóstico ese día. Una mastografía o una sangre oculta negativa no descartan un cáncer con síntomas.'
    },
    laboratorio: [
      { prueba: 'Sangre oculta en heces inmunológica', utilidad: 'Colon y recto. Una sola muestra cada año, sin dieta ni preparación. Toda positiva va a colonoscopia, nunca a una segunda muestra.' },
      { prueba: 'Prueba de VPH de alto riesgo', utilidad: 'Cuello uterino. Más sensible que la citología. Si es negativa, la siguiente es a los 5 años; a los 3 si la muestra vaginal la tomó la paciente.' },
      { prueba: 'Citología cervical', utilidad: 'Cada 3 años donde no hay prueba de VPH. También se usa como segundo paso cuando el VPH es positivo.' },
      { prueba: 'Antígeno prostático específico (PSA)', utilidad: 'Próstata, solo después de explicar beneficios y daños. Si sale alto, se repite entre 2 semanas y 3 meses antes de seguir.' },
      { prueba: 'Lo que no se pide para buscar cáncer', utilidad: 'CA-125, CA 19-9, ultrasonido de tiroides y radiografía de tórax: en personas de riesgo promedio sin síntomas no reducen muertes.' }
    ],
    no_invasivos: [
      { metodo: '¿Qué tamizajes le tocan? (calculadora disponible)', interpretacion: 'Cruza edad, sexo, tabaco y familia con las recomendaciones, y añade qué cambia en México.', cutoff: 'Una línea por cada cáncer' },
      { metodo: 'Pronóstico a 10 años: índice de Schonberg (calculadora disponible)', interpretacion: 'Para personas de 65 años o más que viven en la comunidad. Compara la expectativa con el tiempo que tarda cada prueba en dar beneficio.', cutoff: '10 puntos o más: mortalidad a 10 años mayor de 50 %' },
      { metodo: 'PSA: ¿es anormal y qué sigue? (calculadora disponible)', interpretacion: 'Corrige por finasterida o dutasterida y revisa si la muestra se tomó en mal momento.', cutoff: '≥3 ng/mL hasta los 69 años; ≥6,5 de los 70 a los 74' }
    ],
    imagen: [
      { modalidad: 'Mastografía digital, con o sin tomosíntesis', hallazgos: 'Mama. Cada 2 años en riesgo promedio. Se informa con BI-RADS.' },
      { modalidad: 'Resonancia de mama con contraste', hallazgos: 'Se suma a la mastografía solo en alto riesgo (20 % o más a lo largo de la vida).' },
      { modalidad: 'Tomografía de tórax de baja dosis', hallazgos: 'Pulmón, cada año, en quien cumple edad y tabaco.' },
      { modalidad: 'Colonoscopia', hallazgos: 'Colon y recto, cada 10 años si es normal. Busca y quita la lesión en el mismo acto.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Antes de elegir la prueba se coloca a la persona en uno de tres grupos. <strong>Riesgo promedio</strong>: sigue el calendario por edad. <strong>Riesgo alto</strong>: empieza antes, con otra prueba y más seguido, casi siempre con un especialista. <strong>Con síntomas</strong>: sale del tamizaje y entra a diagnóstico. El calendario de riesgo promedio aplicado a los otros dos grupos retrasa el diagnóstico.',
    escalas: [
      { nombre: 'Calendario por cáncer (calculadora disponible)', componentes: 'Edad · órganos · tabaco · familia · esperanza de vida', formula: 'Colon: 45 a 75 años. Mama: 40 a 74. Cuello uterino: 25 a 65. Pulmón: 50 a 80 con 20 paquetes-año o más. Próstata: 50 a 69, con decisión informada.', interpretacion: 'Son edades de riesgo promedio. Las diferencias con las normas mexicanas están en cada ficha.' },
      { nombre: 'BI-RADS de la mastografía', componentes: 'Categorías 0 a 6', formula: '0: incompleto. 1 y 2: normal o benigno. 3: probablemente benigno. 4 y 5: sospechoso. 6: cáncer ya confirmado.', interpretacion: '0: completar estudios en 15 días. 1 y 2: tamizaje habitual. 3 (menos de 2 % de cáncer): imagen en 6 meses. 4 y 5: biopsia con aguja de corte.' },
      { nombre: 'PSA: umbral y siguiente paso (calculadora disponible)', componentes: 'Edad · PSA · fármacos · momento de la muestra', formula: 'Anormal: ≥3 ng/mL hasta los 69 años; ≥6,5 de los 70 a los 74. La norma mexicana usa ≥4.', interpretacion: 'Se confirma con una segunda muestra. Después, resonancia o biomarcador, y solo entonces la biopsia.' },
      { nombre: 'Vigilancia después de quitar pólipos (calculadora disponible)', componentes: 'Número · tamaño · histología · tipo de resección', formula: '1 a 2 adenomas <10 mm: 7 a 10 años. 3 a 4: 3 a 5 años. 5 a 10, o uno ≥10 mm, velloso o con displasia de alto grado: 3 años. Más de 10: 1 año. Por fragmentos ≥20 mm: 6 meses.', interpretacion: 'Vale para una colonoscopia completa, con buena preparación y resección completa.' },
      { nombre: 'Salida del tamizaje cervical (calculadora disponible)', componentes: 'Edad · pruebas previas · antecedentes', formula: 'VPH negativo a los 60 y a los 65 años. Sin VPH: tres citologías seguidas negativas, la última a los 65.', interpretacion: 'Cumplir 65 años no basta: hay que demostrar los resultados.' },
      { nombre: 'Pronóstico a 10 años: índice de Schonberg (calculadora disponible)', componentes: 'Edad · sexo · tabaco · peso · enfermedades · función', formula: 'Suma de 11 datos, desde los 65 años.', interpretacion: 'Con 10 puntos o más, más de la mitad fallece antes de 10 años: el tamizaje de mama, colon y próstata deja de tener sentido.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Antes de pedir la prueba', color: '#3d5f7a',
      figura: 'tiempo-beneficio',
      definicion: 'El tamizaje se ofrece a quien no tiene síntomas, tiene el órgano, está en la edad en que ayuda y aceptaría el estudio que sigue si sale positivo.',
      fisiopatologia: 'Encontrar un tumor pequeño adelanta el tratamiento, pero el beneficio llega años después y el daño llega hoy: ansiedad, falsos positivos, biopsias y tumores que nunca habrían dado problemas (sobrediagnóstico).',
      epidemiologia: 'Para evitar una muerte por cada 1000 personas tamizadas hacen falta 10,7 años en mama, 10,3 en colon con sangre oculta y 3,4 en pulmón con tomografía.',
      criterios_dx: 'Preguntar siempre: síntomas, órganos, tabaco en paquetes-año, familiares de primer grado y edad a la que enfermaron, y resultado de cada prueba previa. En mama y colon conviene una esperanza de vida mayor de 10 años; en pulmón, de más de 3,4 años y con capacidad para una cirugía.',
      laboratorio: 'Una prueba por cáncer y solo las que han demostrado beneficio. Un «perfil de marcadores tumorales» no es tamizaje.',
      tx_medico: 'Decir en la consulta qué se busca, qué tan probable es una falsa alarma y qué estudio seguiría. Anotar la fecha de la próxima prueba. Aprovechar para dejar el tabaco: evita más muertes que la tomografía.',
      criterios_uci: 'La mayor parte es oportunista: se ofrece cuando la persona acude por otro motivo. Conviene revisarlo en toda consulta, no solo en la preventiva.',
      criterios_tips: 'Cuando la esperanza de vida es menor que el tiempo hasta el beneficio, o la persona no aceptaría el tratamiento.',
      criterios_trasplante: 'Varios familiares con cáncer, cáncer antes de los 50 años o una mutación conocida en la familia: consejo genético.',
      pronostico: 'Un resultado negativo no es una vacuna. Si aparece un síntoma entre dos pruebas, se estudia.',
      algoritmo: ['¿Tiene síntomas? Entonces es diagnóstico', '¿Tiene el órgano y la edad?', '¿Riesgo promedio o alto?', '¿Vivirá más que el tiempo hasta el beneficio?', '¿Aceptaría el estudio que sigue?', 'Elegir la prueba y dejar escrita la próxima fecha']
    },
    {
      nombre: 'Cáncer colorrectal: riesgo promedio', color: '#8a5a2e',
      definicion: 'Detecta el cáncer temprano y, con la endoscopia, quita el adenoma antes de que se vuelva cáncer.',
      fisiopatologia: 'La mayoría de los tumores nace de un pólipo, en un proceso de años. Esa ventana larga permite pruebas espaciadas.',
      epidemiologia: 'Cerca de 94 % de los casos nuevos aparece desde los 45 años. Riesgo promedio: sin cáncer colorrectal, adenomas ni enfermedad inflamatoria intestinal previos, y sin síndrome hereditario personal o familiar.',
      criterios_dx: 'De 50 a 75 años: recomendación más firme. De 45 a 49: también se recomienda. De 76 a 85: solo casos escogidos, sobre todo quien nunca se hizo una prueba. Después de los 85: no.',
      laboratorio: 'Sangre oculta inmunológica cada año. También sirve la prueba de guayaco de alta sensibilidad cada año, o la de ADN en heces cada 1 a 3 años. Las pruebas en sangre detectan menos: quedan para quien rechaza las demás.',
      imagen: 'Colonoscopia cada 10 años, sigmoidoscopia cada 5 (o cada 10 con sangre oculta anual) o colonografía por tomografía cada 5.',
      tx_medico: 'Ofrecer dos opciones, no una: la mejor prueba es la que la persona completa. Con sangre oculta, el compromiso es repetirla cada año.',
      tx_intervencionista: 'Toda prueba positiva que no sea colonoscopia se completa con una colonoscopia, de preferencia antes de 6 meses.',
      criterios_uci: 'La guía del IMSS propone sangre oculta cada año desde los 50 años en riesgo bajo.',
      criterios_tips: 'A los 75 años con pruebas al día y normales, o antes si la esperanza de vida es menor de 10 años.',
      criterios_trasplante: 'Familiar de primer grado con cáncer de colon, adenomas previos o enfermedad inflamatoria: ver la ficha de riesgo alto.',
      pronostico: 'De cada 10 000 colonoscopias de tamizaje hay 14,6 sangrados mayores y 3,1 perforaciones. El riesgo sube con la edad.',
      algoritmo: ['45 a 75 años, sin síntomas y con riesgo promedio', 'Ofrecer sangre oculta anual o colonoscopia cada 10 años', 'Negativa: anotar la próxima fecha', 'Positiva: colonoscopia, sin repetir la muestra', '76 a 85: decidir caso por caso', 'Más de 85: no pedirla']
    },
    {
      nombre: 'Sangre oculta positiva y vigilancia de pólipos', color: '#a8562a',
      figura: 'polipos',
      definicion: 'La sangre oculta positiva abre el estudio; la colonoscopia lo cierra. Lo que se encuentra decide cuándo se repite.',
      criterios_dx: 'Una sola muestra positiva basta para indicar colonoscopia, aunque la siguiente sea negativa, haya hemorroides o la persona tome aspirina.',
      laboratorio: 'No repetir la sangre oculta para «confirmar». Biometría y ferritina si hay sospecha de anemia: en ese caso ya es un estudio diagnóstico.',
      imagen: 'La colonoscopia debe llegar al ciego, con preparación que deje ver lesiones de más de 5 mm. Si no lo logró, los intervalos no aplican y se repite.',
      complementarios: 'Normal: 10 años. 1 a 2 adenomas <10 mm: 7 a 10 años. 3 a 4: 3 a 5 años. 5 a 10 adenomas, uno ≥10 mm, componente velloso o displasia de alto grado: 3 años. Más de 10: 1 año. Resección por fragmentos de una lesión ≥20 mm: 6 meses.',
      dx_diferencial: 'Lesiones serradas: 1 a 2 sésiles <10 mm, 5 a 10 años; 3 a 4, 3 a 5 años; 5 a 10, una ≥10 mm, con displasia o adenoma serrado tradicional, 3 años. Pólipo hiperplásico ≥10 mm: 3 a 5 años. Hasta 20 hiperplásicos pequeños de recto o sigmoides: 10 años.',
      tx_medico: 'Entregar por escrito el hallazgo y la fecha de la próxima colonoscopia. Durante la vigilancia no se piden sangres ocultas intermedias.',
      tx_intervencionista: 'Polipectomía completa en el mismo procedimiento.',
      criterios_uci: 'La guía del IMSS indica colonoscopia tras sangre oculta positiva en riesgo bajo, y considera el antecedente de adenomas como riesgo intermedio.',
      criterios_tips: 'Después de los 75 años, o con varias enfermedades, el beneficio de seguir vigilando es incierto: se decide con la persona.',
      criterios_trasplante: 'Más de 10 adenomas, sumados a lo largo de la vida: valorar estudio genético.',
      pronostico: 'Quien tuvo 1 o 2 adenomas pequeños tiene después un riesgo parecido al de una colonoscopia normal. Por eso el intervalo se alargó de 5 a 7 años como mínimo.',
      algoritmo: ['Sangre oculta positiva', 'Colonoscopia completa', '¿Preparación buena y llegó al ciego? Si no, repetir', 'Contar, medir y leer la patología', 'Aplicar el intervalo más corto que corresponda', 'Entregar la fecha por escrito']
    },
    {
      nombre: 'Riesgo alto de cáncer colorrectal', color: '#7a3b2e',
      definicion: 'Personas en quienes el calendario por edad llega tarde: familia, síndromes hereditarios, adenomas previos o colitis de larga evolución.',
      epidemiologia: 'Un familiar de primer grado afectado multiplica el riesgo por 2,25. La poliposis adenomatosa familiar lo lleva a entre 60 y 90 %.',
      criterios_dx: 'Preguntar por padres, hermanos e hijos, y por la edad a la que enfermaron. Sospechar un síndrome hereditario con dos o más familiares, cáncer antes de los 50 años, o cáncer de colon junto con endometrio, ovario, estómago, vías urinarias o intestino delgado.',
      laboratorio: 'La sangre oculta no basta en este grupo. En familias con sospecha de síndrome de Lynch o poliposis: consejo y prueba genética.',
      imagen: 'Colonoscopia. La edad de inicio y el intervalo los fija el especialista según el síndrome o la enfermedad.',
      dx_diferencial: 'Familiar de segundo grado aislado: suele quedar en riesgo promedio.',
      tx_medico: 'Dibujar un árbol familiar de tres generaciones y actualizarlo. Avisar al paciente de que sus hermanos e hijos también deben consultar.',
      criterios_uci: 'La guía del IMSS llama riesgo intermedio al antecedente de adenomas y a la enfermedad inflamatoria intestinal de 10 años o más: segundo nivel y colonoscopia cada 5 años. El riesgo hereditario va a tercer nivel.',
      criterios_tips: 'También aquí cuenta la esperanza de vida.',
      criterios_trasplante: 'A gastroenterología, y a genética si se sospecha un síndrome.',
      pronostico: 'El error habitual es anotar «antecedente familiar» sin parentesco ni edad: así no se puede decidir nada.',
      algoritmo: ['Parentesco y edad de cada familiar', '¿Patrón de Lynch o poliposis? Genética', '¿Adenomas o colitis de 10 años? Colonoscopia programada', 'Familiar de primer grado: gastroenterología', 'Avisar a los familiares']
    },
    {
      nombre: 'Cáncer de mama: riesgo promedio', color: '#a34a6a',
      definicion: 'Mastografía periódica para encontrar el tumor antes de que se palpe. En México es la primera causa de muerte por cáncer en la mujer.',
      epidemiologia: 'Mediana de edad al diagnóstico en México: 52 años. Entre 64 y 73 % se descubre en etapas II y III.',
      criterios_dx: 'Mastografía cada 2 años de los 40 a los 74 años. Desde los 75 la evidencia no alcanza para recomendarla ni para descartarla: decide el estado de salud.',
      imagen: 'Mastografía digital, con o sin tomosíntesis. Mama densa con mastografía normal: no está demostrado que añadir ultrasonido o resonancia de rutina ayude.',
      dx_diferencial: 'Nódulo, retracción del pezón, secreción con sangre, piel engrosada o un ganglio axilar: mastografía diagnóstica y ultrasonido, a cualquier edad.',
      tx_medico: 'BI-RADS 0: completar estudios en 15 días. BI-RADS 1 o 2: control habitual. BI-RADS 3: imagen en 6 meses. BI-RADS 4 o 5: biopsia.',
      tx_intervencionista: 'Biopsia con aguja de corte guiada por imagen, no aspiración con aguja fina ni cirugía de entrada.',
      criterios_uci: 'La NOM-041 (2011): mastografía cada 2 años de 40 a 69 años, y desde los 70 solo por indicación médica; exploración clínica anual desde los 25 y autoexploración desde los 20. El protocolo nacional de 2026 inicia a los 40 y suspende a los 75.',
      criterios_tips: 'A los 75 años, o antes si la esperanza de vida es menor de 10 años.',
      criterios_trasplante: 'Riesgo de 20 % o más a lo largo de la vida, mutación conocida o radioterapia de tórax: ver la ficha de alto riesgo.',
      pronostico: 'Por cada 1000 mujeres, con mastografía cada 2 años de los 40 a los 74: 8 muertes evitadas, 1376 falsos positivos en total y 14 sobrediagnósticos. Empezar a los 50 evita entre 6 y 7. España sigue empezando a los 50.',
      algoritmo: ['Sin síntomas y riesgo menor de 15 %', '40 a 74 años: mastografía cada 2 años', 'Leer el BI-RADS', '0: completar; 3: 6 meses; 4 y 5: biopsia', 'Síntoma nuevo: estudio diagnóstico, sin esperar turno', '75 años: revisar si conviene seguir']
    },
    {
      nombre: 'Cáncer de mama: alto riesgo', color: '#8c2e5a',
      definicion: 'Riesgo de 20 % o más a lo largo de la vida. Necesita resonancia además de mastografía, y antes.',
      criterios_dx: 'Mutación en BRCA1, BRCA2, TP53, PALB2, PTEN, CDH1 u otras; antecedentes familiares significativos; radioterapia de tórax; hiperplasia atípica, o carcinoma in situ previo. Riesgo moderado, de 15 a 19 %: mama densa, un familiar de primer grado o tres factores hormonales.',
      laboratorio: 'Panel genético con consejo previo. Pensar en él con cáncer antes de los 50 años, triple negativo, bilateral o en un varón, y con familia de cáncer de ovario, páncreas o próstata.',
      imagen: 'Resonancia con contraste y mastografía, que pueden alternarse cada 6 meses. En BRCA1, resonancia desde los 25 años y mastografía desde los 30. En TP53, resonancia desde los 20. Después de radioterapia de tórax antes de los 30: a los 25 años u 8 después de la radiación, lo que ocurra más tarde.',
      tx_medico: 'Con un familiar joven afectado, iniciar 10 años antes de la edad a la que se diagnosticó. En riesgo moderado se usa el calendario habitual, desde los 40.',
      tx_intervencionista: 'La cirugía que reduce el riesgo se decide en un centro especializado.',
      criterios_uci: 'Estas indicaciones son las del protocolo nacional de cáncer de mama de 2026.',
      criterios_tips: 'Sin edad fija: cuando la esperanza de vida sea menor de 10 años.',
      criterios_trasplante: 'A clínica de mama y a genética desde la primera sospecha.',
      pronostico: 'La mama densa por sí sola no es alto riesgo: no obliga a una resonancia.',
      algoritmo: ['Árbol familiar con edades', '¿Mutación, radioterapia o lesión atípica?', '20 % o más: resonancia y mastografía', 'Iniciar 10 años antes del familiar más joven', 'Consejo genético']
    },
    {
      nombre: 'Cáncer de cuello uterino: a quién y con qué', color: '#7a4a8c',
      definicion: 'Busca la infección persistente por VPH de alto riesgo y la lesión que causa, tratable antes de que invada.',
      fisiopatologia: 'Casi todas las infecciones se eliminan solas. La que persiste, sobre todo por los tipos 16 y 18, tarda años en producir cáncer. Por eso una prueba de VPH negativa protege 5 años.',
      criterios_dx: 'Desde los 25 años hasta los 65, con cuello uterino. La vacuna contra el VPH y la vida sexual no cambian el calendario. No se empieza antes de los 21 años.',
      laboratorio: 'Prueba de VPH cada 5 años: la preferida. Alternativas: VPH con citología cada 5 años, o citología sola cada 3. La muestra vaginal que toma la propia paciente es aceptable y, si es negativa, se repite a los 3 años.',
      dx_diferencial: 'Sangrado después del coito, entre reglas o tras la menopausia: explorar y tomar biopsia de lo visible. Una citología normal no lo descarta.',
      tx_medico: 'La autotoma ayuda a quien no acepta la exploración. No sirve con VIH, inmunosupresión, exposición prenatal a dietilestilbestrol o cáncer cervical previo.',
      criterios_uci: 'La Secretaría de Salud usa citología de 25 a 34 años y prueba de VPH de 35 a 64. El consenso mexicano de 2024 pide VPH desde los 25 cada 5 años, o citología cada 3 si no hay otra opción.',
      criterios_tips: 'A los 65 años solo con pruebas suficientes: ver la ficha de salida. Tras una histerectomía con extirpación del cuello, sin lesión de alto grado previa, se deja de inmediato.',
      criterios_trasplante: 'VIH, trasplante o inmunosupresión: más frecuente y sin edad de salida.',
      pronostico: 'La mayoría de los cánceres aparece en quien no se hizo la prueba o no volvió por el resultado. Localizar a esas mujeres rinde más que repetir la prueba a las demás.',
      algoritmo: ['¿Tiene cuello uterino y 25 años o más?', '¿Sangrado anormal? Diagnóstico', 'VPH cada 5 años (3 si fue autotoma)', 'Sin VPH disponible: citología cada 3 años', 'Positivo: ver la ficha siguiente', '65 años: comprobar los criterios de salida']
    },
    {
      nombre: 'VPH positivo o citología anormal', color: '#5a3a7a',
      figura: 'vph-positivo',
      definicion: 'Un VPH positivo es una infección, no un cáncer. Lo que se hace depende del riesgo de tener ya una lesión precancerosa grave (CIN 3).',
      criterios_dx: 'Colposcopia si ese riesgo es de 4 % o más: VPH 16 o 18, aunque la citología sea normal; o VPH de otro tipo con citología ASC-US, LSIL o peor. ASC-H, HSIL o células glandulares atípicas van a colposcopia siempre.',
      laboratorio: 'A toda prueba de VPH positiva se le añade una citología, mejor de la misma muestra. Con VPH de otro tipo y citología normal: repetir la prueba de VPH en 1 año. Si vuelve a salir alterada, colposcopia.',
      dx_diferencial: 'ASC-US o LSIL en quien tuvo una prueba de VPH negativa en los últimos 5 años: el riesgo baja a cerca de 2 % y basta repetir en 1 año.',
      tx_medico: 'Explicar que el VPH es muy común, que pudo adquirirse hace años y que no señala a la pareja. Dar la cita de colposcopia en la misma consulta.',
      tx_intervencionista: 'Colposcopia con 2 a 4 biopsias de las zonas que se tiñen de blanco. CIN 1: se prefiere observar. CIN 2 o 3: se prefiere la escisión. Con HSIL y VPH 16 desde los 25 años, fuera del embarazo, se puede tratar sin biopsia previa.',
      criterios_tips: 'En el embarazo la colposcopia se puede hacer; el tratamiento se difiere salvo sospecha de invasión.',
      criterios_trasplante: 'Tras tratar una lesión de alto grado, la vigilancia dura al menos 25 años.',
      pronostico: 'El fallo más costoso no es la prueba: es el VPH positivo que nunca llegó a colposcopia.',
      algoritmo: ['VPH positivo', '¿Tipo 16 o 18? Colposcopia', 'Otro tipo: leer la citología', 'Citología normal: repetir VPH en 1 año', 'ASC-US o peor: colposcopia', 'Confirmar que acudió a la cita']
    },
    {
      nombre: 'Cuándo salir del tamizaje cervical', color: '#6a5a8c',
      definicion: 'La edad sola no saca a nadie: se sale con pruebas negativas suficientes y sin antecedentes que lo impidan.',
      epidemiologia: 'En Estados Unidos, cerca de 1 de cada 4 cánceres de cuello uterino aparece después de los 65 años, con el doble de mortalidad. Por eso la guía de 2026 es más estricta para salir.',
      criterios_dx: 'A los 65 años o más, con riesgo promedio y una de tres: prueba de VPH negativa a los 60 y a los 65 (la preferida); VPH con citología negativas a esas edades; o tres citologías seguidas negativas, la última a los 65.',
      laboratorio: 'Si faltan resultados o no hay constancia, se hace la prueba ahora, aunque tenga más de 65 años. Con autotoma, el intervalo es de 3 años.',
      dx_diferencial: 'Sangrado después de la menopausia: estudiar cuello y endometrio. Haber salido del tamizaje no lo excluye.',
      tx_medico: 'Pedir los informes por escrito. «Siempre me ha salido bien» no cuenta como resultado.',
      criterios_uci: 'El programa cubre hasta los 64 años. Quien llega a esa edad sin pruebas previas todavía las necesita.',
      criterios_tips: 'Resultado anormal sin lesión de alto grado: 10 años de pruebas normales. Lesión de alto grado tratada (CIN 2, CIN 3 o adenocarcinoma in situ): 25 años de pruebas normales. VIH o inmunosupresión: no se sale.',
      criterios_trasplante: 'Cáncer cervical previo: decide oncología ginecológica. Exposición prenatal a dietilestilbestrol: puede salir, pero los datos son muy escasos.',
      pronostico: 'Una vez fuera con criterios completos, no se reanuda por una pareja nueva.',
      algoritmo: ['¿65 años o más?', '¿Sangrado? Estudiar', '¿Inmunosupresión o lesión previa?', 'Reunir informes de los últimos 10 años', 'VPH negativo a los 60 y 65: salir', 'Faltan pruebas: hacerlas ahora']
    },
    {
      nombre: 'Cáncer de pulmón', color: '#4a6a7a',
      definicion: 'Tomografía de baja dosis cada año en personas con mucha exposición al tabaco. Es el único de los cinco que no depende solo de la edad.',
      epidemiologia: 'En el ensayo NLST la mortalidad por cáncer de pulmón bajó 20 %; en el NELSON, 25 % a 10 años.',
      criterios_dx: 'De 50 a 80 años, con 20 paquetes-año o más, que fuman o dejaron de fumar hace menos de 15 años. La Sociedad Americana del Cáncer ya no pone límite a los años sin fumar.',
      laboratorio: 'No hay marcador en sangre ni en esputo que sirva. Un paquete-año es fumar 20 cigarrillos al día durante un año.',
      imagen: 'Tomografía de baja dosis, informada con un sistema como Lung-RADS. La radiografía de tórax no sirve para tamizaje.',
      dx_diferencial: 'Hemoptisis, disfonía, dolor torácico persistente o neumonía que no resuelve: tomografía diagnóstica, no de tamizaje.',
      tx_medico: 'Tres condiciones antes de pedirla: decisión compartida, oferta de tratamiento para dejar el tabaco y aptitud para una cirugía de pulmón. El manejo del nódulo está en el tema de nódulo y cáncer de pulmón.',
      criterios_uci: 'Con acceso limitado, primero va lo que más muertes evita: dejar de fumar. España aún sugiere no implantarlo hasta estudiar su factibilidad.',
      criterios_tips: 'A los 81 años; al cumplir 15 años sin fumar, según el USPSTF; o cuando otra enfermedad limita la vida o impide operar.',
      criterios_trasplante: 'Nódulo sospechoso: neumología o cirugía de tórax con experiencia.',
      pronostico: 'En la primera tomografía hubo entre 20 y 26 % de falsas alarmas en los ensayos. Se evita una muerte por cada 1000 personas en 3,4 años.',
      algoritmo: ['50 a 80 años', 'Calcular paquetes-año: 20 o más', '¿Fuma o dejó hace menos de 15 años?', '¿Aceptaría y toleraría una cirugía?', 'Ofrecer dejar de fumar', 'Tomografía de baja dosis cada año']
    },
    {
      nombre: 'Cáncer de próstata: la decisión informada', color: '#3d6a5a',
      definicion: 'Medir el PSA reduce algo las muertes por cáncer de próstata, a cambio de falsas alarmas y de tumores que nunca habrían dado síntomas. Por eso se decide con la persona.',
      epidemiologia: 'A 23 años de seguimiento: unas 2 muertes menos por cada 1000 varones tamizados, y 5 casos metastásicos menos. Con una sola prueba, el beneficio a 15 años fue de 0,09 %.',
      criterios_dx: 'Riesgo promedio: cada 2 años, de los 50 a los 69. Desde los 45 cada año: varones negros, o con un familiar de primer grado diagnosticado antes de los 65 o varios a cualquier edad. Desde los 45 cada 2 años: un solo familiar, diagnosticado a los 65 o después. De 70 a 74: decisión individual.',
      laboratorio: 'PSA. No medirlo en las 2 semanas que siguen a una retención urinaria, ni en las 6 que siguen a una biopsia, una resección o una prostatitis resuelta. El tacto rectal previo casi no lo altera.',
      dx_diferencial: 'Síntomas urinarios, hematuria o dolor óseo: estudio diagnóstico.',
      tx_medico: 'Explicar tres cosas antes de la muestra: el beneficio es pequeño y tardío, un valor alto suele ser benigno y un tumor de bajo riesgo se vigila en lugar de operarse.',
      tx_farmacologico: 'Finasterida y dutasterida bajan el PSA cerca de 50 %: el resultado se multiplica por 2 antes de interpretarlo. Una subida mayor de 0,5 ng/mL sobre su valor más bajo también obliga a estudiar.',
      criterios_uci: 'La NOM-048: valoración desde los 45 años, o desde los 40 con abuelo, padre o hermanos afectados, con cuestionario de síntomas, tacto rectal y PSA. La guía americana de 2026 ya no recomienda el tacto como prueba de tamizaje.',
      criterios_tips: 'A los 75 años, o con menos de 10 años de esperanza de vida. Entre los 70 y los 74, un PSA menor de 3 ng/mL permite parar.',
      criterios_trasplante: 'Mutación conocida (BRCA2) o síndrome hereditario: estas edades no aplican; urología y genética.',
      pronostico: 'Las guías no coinciden: España lo reserva para varones de 55 a 69 años con riesgo elevado o que lo piden. Pedirlo sin preguntar es el error más común.',
      algoritmo: ['¿Síntomas? Diagnóstico', 'Edad, ascendencia y familiares', 'Esperanza de vida mayor de 10 años', 'Explicar beneficio y daño', 'Si acepta: PSA en buen momento', 'Alto: repetir antes de decidir']
    },
    {
      nombre: 'PSA elevado: qué sigue', color: '#2e5a4a',
      definicion: 'Un PSA alto es una señal, no un diagnóstico. La cadena correcta es repetir, resonancia o biomarcador, y después biopsia dirigida.',
      epidemiologia: 'Al repetir la muestra, entre 2 y 5 de cada 10 valores altos bajan de 3 ng/mL, según el estudio.',
      criterios_dx: 'Anormal: 3 ng/mL o más hasta los 69 años, o 6,5 o más entre los 70 y los 74. Se confirma con otra muestra entre 2 semanas y 3 meses después.',
      laboratorio: 'Examen general de orina si hay síntomas: la infección se trata antes de medir. Si toma finasterida o dutasterida, duplicar el valor. Un biomarcador validado es alternativa a la resonancia.',
      imagen: 'Resonancia de próstata antes de la biopsia, si el PSA alto se confirmó.',
      dx_diferencial: 'Crecimiento benigno, prostatitis, retención urinaria, biopsia o resección recientes.',
      tx_medico: 'No dar antibiótico «para ver si baja» a quien no tiene síntomas de infección. Con PSA normal, la siguiente medición es según su riesgo, a 1 o 2 años.',
      tx_intervencionista: 'Biopsia dirigida por la resonancia. Con tumor de bajo riesgo: vigilancia activa como primera opción.',
      criterios_uci: 'La NOM-048 considera anormal un PSA de 4 ng/mL o más, o un tacto con nódulo o induración: referencia a segundo nivel.',
      criterios_tips: 'Desde los 75 años no se repite por rutina. En un varón muy sano con PSA entre 3 y 6,5 y en ascenso, se puede hablar de seguir.',
      criterios_trasplante: 'PSA confirmado, o tacto sospechoso con cualquier PSA: urología.',
      pronostico: 'De quienes se hacen biopsia por el recto, 1,3 % se hospitaliza en los 35 días siguientes.',
      algoritmo: ['PSA alto', '¿Retención, prostatitis o biopsia reciente?', '¿Finasterida? Multiplicar por 2', 'Repetir en 2 semanas a 3 meses', 'Confirmado: resonancia o biomarcador', 'Biopsia dirigida', 'Bajo riesgo: vigilancia activa']
    },
    {
      nombre: 'Cuándo dejar de buscar', color: '#5a5a5a',
      definicion: 'Se deja cuando el tiempo que la prueba tarda en ayudar supera el que la persona probablemente vivirá. No es negar atención: es evitar daños sin beneficio.',
      epidemiologia: 'A los 65 a 74 años, 18 % tiene más de 50 % de probabilidad de morir antes de 10 años. Desde los 75, son 60 %.',
      criterios_dx: 'Edades de referencia: colon, 75 (hasta 85 en casos escogidos); mama, 75; cuello uterino, 65 con pruebas suficientes; pulmón, 80; próstata, 69, con decisión individual hasta los 74. Antes de esas edades, parar si la esperanza de vida es menor de 10 años (en pulmón, menor de 3 a 4).',
      laboratorio: 'No se pide PSA ni sangre oculta «de rutina» en el paquete de análisis de una persona frágil.',
      complementarios: 'Índice de Schonberg: 11 datos de la historia. Con 10 puntos o más, la mortalidad a 10 años pasa de 50 %.',
      dx_diferencial: 'Una persona de 78 años sana que nunca se hizo una prueba de colon puede beneficiarse más que una de 68 con insuficiencia cardiaca avanzada.',
      tx_medico: 'Decirlo en positivo: «esta prueba ya no le ayudaría a vivir más ni mejor; prefiero ocuparme de su presión, sus caídas y sus vacunas». Seguir atento a los síntomas.',
      criterios_uci: 'La NOM-041 termina la mastografía de rutina a los 69 años; el protocolo de 2026, a los 75.',
      criterios_tips: 'También se para por decisión de la persona, a cualquier edad.',
      criterios_trasplante: 'En el adulto mayor con dudas, una valoración geriátrica integral aclara el pronóstico y las prioridades.',
      pronostico: 'El índice estima probabilidades de grupo. No sustituye la conversación ni se usa para negar un estudio a quien tiene síntomas.',
      algoritmo: ['¿Tiene síntomas? Se estudia', 'Estimar la mortalidad a 10 años', 'Comparar con el tiempo hasta el beneficio', 'Revisar pruebas previas', 'Preguntar qué prefiere', 'Dejar anotada la decisión']
    },
    {
      nombre: 'Cánceres que no se buscan sin síntomas', color: '#6b5a3a',
      definicion: 'En riesgo promedio, buscarlos no reduce muertes y sí causa cirugías y ansiedad: ovario, páncreas, tiroides, endometrio y piel de cuerpo entero.',
      fisiopatologia: 'Cuando el cáncer es raro, la mayoría de los resultados positivos son falsos. Y cuando es muy lento, como el papilar pequeño de tiroides, se tratan tumores que no iban a dañar.',
      criterios_dx: 'No se recomienda en personas sin síntomas y con riesgo promedio. Cambia con una mutación o un síndrome familiar: esas personas van a un centro especializado.',
      laboratorio: 'No pedir CA-125 (ovario) ni CA 19-9 (páncreas) para tamizaje.',
      imagen: 'No pedir ultrasonido transvaginal, ultrasonido de tiroides ni tomografía abdominal «de chequeo».',
      dx_diferencial: 'Hígado: es otra situación. Con cirrosis, o hepatitis B de riesgo, sí se vigila, con ultrasonido cada 6 meses. Se explica en los temas de cirrosis y hepatitis virales.',
      tx_medico: 'Piel: revisión anual solo en alto riesgo (muchos nevos, melanoma previo o familiar, inmunosupresión), y consejo de protección solar para todos. Endometrio: enseñar a consultar ante cualquier sangrado después de la menopausia.',
      criterios_tips: 'Si ya trae un marcador alterado que nadie debió pedir: revisar síntomas y causas benignas antes de encadenar estudios.',
      criterios_trasplante: 'Mutación BRCA, síndrome de Lynch o varios familiares con cáncer de páncreas: consejo genético.',
      pronostico: 'El paquete de «marcadores tumorales» del laboratorio privado es la forma más común de este error.',
      algoritmo: ['¿Hay síntomas? Estudiar', '¿Síndrome familiar? Derivar', 'Riesgo promedio: no pedir la prueba', 'Explicar por qué', 'Ofrecer las que sí ayudan']
    },
    {
      nombre: 'Signo de alarma: ya no es tamizaje', color: '#8c2e3a',
      definicion: 'Un dato que hace probable el cáncer. Se estudia de inmediato, sin importar la edad ni la fecha de la última prueba normal.',
      clinica: 'Mama: nódulo, retracción o secreción con sangre. Cuello uterino: sangrado tras el coito. Endometrio: sangrado posmenopáusico. Colon: sangrado rectal con cambio del hábito, masa o anemia ferropénica. Pulmón: hemoptisis, disfonía. Ovario: distensión o saciedad temprana que persisten.',
      criterios_dx: 'Basta un signo de la lista. La meta es hacer el estudio en menos de 2 semanas.',
      laboratorio: 'Hemoglobina y ferritina si se sospecha colon. CA-125 solo aquí: con síntomas de ovario, junto con ultrasonido. La sangre oculta no se usa para decidir en quien ya tiene sangrado visible.',
      imagen: 'Mama: mastografía y ultrasonido. Colon: colonoscopia. Endometrio: ultrasonido transvaginal y biopsia. Pulmón: tomografía con contraste.',
      dx_diferencial: 'Hemorroides, mastopatía o infección son frecuentes, pero se aceptan después de estudiar, no antes.',
      tx_medico: 'Solicitar el estudio como urgente y con el signo escrito en la solicitud. Dar una cita de revisión con fecha, tenga o no el resultado.',
      tx_intervencionista: 'Biopsia de la lesión visible o palpable, aunque la imagen sea normal.',
      criterios_uci: 'El protocolo de mama pide estudiar toda alteración que persista después de 3 semanas, a cualquier edad.',
      criterios_trasplante: 'Oclusión intestinal, masa abdominal o ascitis: hospital el mismo día.',
      pronostico: 'La trampa es la frase «su mastografía de hace seis meses salió bien».',
      algoritmo: ['Reconocer el signo', 'No pedir la prueba de tamizaje', 'Solicitar el estudio diagnóstico', 'Meta: menos de 2 semanas', 'Biopsia si hay lesión', 'Cita con fecha']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Pedir la prueba es la mitad del trabajo. La otra mitad es que el resultado llegue, que el positivo se confirme y que la próxima fecha quede escrita.',
    parametros: [
      'En cada consulta: revisar qué prueba está vencida, sin importar el motivo de la visita',
      'Sangre oculta positiva: colonoscopia antes de 6 meses',
      'BI-RADS 0: estudios completos en 15 días; BI-RADS 3: imagen en 6 meses',
      'VPH positivo con citología normal, sin tipo 16 ni 18: repetir en 1 año',
      'PSA alto: segunda muestra entre 2 semanas y 3 meses',
      'Tomografía de tórax: cada año mientras cumpla los criterios',
      'Cada año: actualizar tabaco, familia y estado general'
    ],
    criterios_uci_general: 'Mastografía cada 2 años de 40 a 69 (NOM-041), con inicio a los 40 y fin a los 75 en el protocolo de 2026. Citología de 25 a 34 y VPH de 35 a 64. Próstata desde los 45, o 40 con familia (NOM-048). Sangre oculta anual desde los 50 (IMSS).',
    criterios_tips_general: 'Colon, 75. Mama, 75. Cuello uterino, 65 con pruebas suficientes. Pulmón, 80. Próstata, 69 a 74. Antes, si la esperanza de vida es menor de 10 años.',
    criterios_trasplante_general: 'Mutación conocida, varios familiares afectados, cáncer antes de los 50 años en la familia, radioterapia de tórax o más de 10 adenomas.',
    prevencion: '<strong>Dejar de fumar</strong> es lo que más muertes por cáncer evita. <strong>Vacuna contra el VPH</strong>: completa la prevención, pero no sustituye la prueba. <strong>Hepatitis B y C</strong>: buscarlas y tratarlas evita cáncer de hígado. <strong>Alcohol, peso y actividad física</strong> pesan en colon y mama. <strong>Sol</strong>: ropa, sombra y protector.'
  }
};

export const compCites = {
  'Antes de pedir la prueba': { definicion: [1, 2, 3], fisiopatologia: [2, 14], epidemiologia: [14, 15], criterios_dx: [3, 14, 15], laboratorio: [6], tx_medico: [3, 6], criterios_tips: [14], criterios_trasplante: [6] },
  'Cáncer colorrectal: riesgo promedio': { epidemiologia: [1], criterios_dx: [1], laboratorio: [1, 19], imagen: [1], tx_medico: [1, 19], tx_intervencionista: [1, 19], criterios_uci: [11], criterios_tips: [1, 19], pronostico: [1] },
  'Sangre oculta positiva y vigilancia de pólipos': { criterios_dx: [1, 19], laboratorio: [1, 19], imagen: [12], complementarios: [12], dx_diferencial: [12], criterios_uci: [11], criterios_tips: [12], criterios_trasplante: [12], pronostico: [12] },
  'Riesgo alto de cáncer colorrectal': { definicion: [1, 11], epidemiologia: [11], criterios_dx: [1, 11], laboratorio: [1, 11], imagen: [6, 11], criterios_uci: [11], criterios_trasplante: [6, 11] },
  'Cáncer de mama: riesgo promedio': { definicion: [7], epidemiologia: [7], criterios_dx: [2, 7, 8], imagen: [2, 7], dx_diferencial: [6, 7], tx_medico: [7], tx_intervencionista: [7], criterios_uci: [7, 8], criterios_tips: [7], pronostico: [2, 6] },
  'Cáncer de mama: alto riesgo': { definicion: [7], criterios_dx: [7], laboratorio: [7], imagen: [7], tx_medico: [7], criterios_uci: [7], criterios_tips: [7], pronostico: [2, 7] },
  'Cáncer de cuello uterino: a quién y con qué': { fisiopatologia: [4, 13], criterios_dx: [4, 21], laboratorio: [4, 9, 21], dx_diferencial: [4], tx_medico: [4], criterios_uci: [9, 20], criterios_tips: [4, 21], criterios_trasplante: [4] },
  'VPH positivo o citología anormal': { definicion: [13], criterios_dx: [13], laboratorio: [13], dx_diferencial: [13], tx_intervencionista: [13], criterios_trasplante: [4, 13] },
  'Cuándo salir del tamizaje cervical': { definicion: [4], epidemiologia: [4], criterios_dx: [4], laboratorio: [4, 21], dx_diferencial: [4], criterios_uci: [20], criterios_tips: [4], criterios_trasplante: [4], pronostico: [21] },
  'Cáncer de pulmón': { definicion: [3], epidemiologia: [3], criterios_dx: [3, 18], laboratorio: [3, 6], imagen: [3, 6], tx_medico: [3], criterios_uci: [6], criterios_tips: [3], pronostico: [3, 15] },
  'Cáncer de próstata: la decisión informada': { definicion: [5], epidemiologia: [5, 6], criterios_dx: [5], laboratorio: [5], tx_medico: [5], tx_farmacologico: [5], criterios_uci: [5, 10], criterios_tips: [5], criterios_trasplante: [5], pronostico: [6] },
  'PSA elevado: qué sigue': { definicion: [5], epidemiologia: [5], criterios_dx: [5], laboratorio: [5, 10], imagen: [5], dx_diferencial: [5], tx_intervencionista: [5], criterios_uci: [10], criterios_tips: [5], pronostico: [5] },
  'Cuándo dejar de buscar': { definicion: [14], epidemiologia: [17], criterios_dx: [1, 3, 4, 5, 7, 14, 15], laboratorio: [1, 5], complementarios: [16, 17], dx_diferencial: [1], criterios_uci: [7, 8], pronostico: [17] },
  'Cánceres que no se buscan sin síntomas': { definicion: [6], criterios_dx: [6], laboratorio: [6], imagen: [6], tx_medico: [6], criterios_trasplante: [6] },
  'Signo de alarma: ya no es tamizaje': { clinica: [6, 7], criterios_dx: [6], laboratorio: [6], imagen: [6], criterios_uci: [7], criterios_trasplante: [6] }
};

export const estigmasTitulo = 'Frases de consulta que cambian el plan';
export const estigmas = [
  { s: '«Mi papá tuvo cáncer de próstata a los 58»', p: 'Riesgo alto de próstata', desc: 'Decisión informada desde los 45 años, y PSA cada año si acepta.' },
  { s: '«Sangro, pero son mis hemorroides»', p: 'Signo de alarma', desc: 'Colonoscopia. No pedir sangre oculta.' },
  { s: '«Ya cumplí 65, ya no me toca el Papanicolaou»', p: 'Salida sin comprobar', desc: 'Pedir los informes: VPH negativo a los 60 y a los 65.' },
  { s: '«Tomo finasterida para el pelo»', p: 'PSA engañoso', desc: 'Multiplicar el resultado por 2.' },
  { s: '«Dejé de fumar hace 8 años»', p: 'Puede tocarle tomografía', desc: 'Calcular los paquetes-año: con 20 o más y de 50 a 80 años, ofrecerla.' },
  { s: '«Me quitaron la matriz por miomas»', p: 'Preguntar por el cuello', desc: 'Sin cuello y sin lesión de alto grado previa: no necesita más citologías.' },
  { s: '«Quiero mis marcadores tumorales»', p: 'Prueba sin beneficio', desc: 'Explicar por qué no, y ofrecer las que sí reducen muertes.' }
];

export const escalaRefs = {
  'Calendario por cáncer (calculadora disponible)': [1, 2, 3, 4, 5],
  'BI-RADS de la mastografía': [7],
  'PSA: umbral y siguiente paso (calculadora disponible)': [5, 10],
  'Vigilancia después de quitar pólipos (calculadora disponible)': [12],
  'Salida del tamizaje cervical (calculadora disponible)': [4],
  'Pronóstico a 10 años: índice de Schonberg (calculadora disponible)': [16, 17]
};
export const escalaCalc = {
  'Calendario por cáncer (calculadora disponible)': 'tamizajesTocan',
  'PSA: umbral y siguiente paso (calculadora disponible)': 'psaTamizaje',
  'Vigilancia después de quitar pólipos (calculadora disponible)': 'vigilanciaPolipos',
  'Salida del tamizaje cervical (calculadora disponible)': 'salidaCervical',
  'Pronóstico a 10 años: índice de Schonberg (calculadora disponible)': 'schonbergDiez'
};

export const compGroups = [
  { title: 'Decidir', items: ['Antes de pedir la prueba', 'Cuándo dejar de buscar', 'Cánceres que no se buscan sin síntomas', 'Signo de alarma: ya no es tamizaje'] },
  { title: 'Colon y recto', items: ['Cáncer colorrectal: riesgo promedio', 'Sangre oculta positiva y vigilancia de pólipos', 'Riesgo alto de cáncer colorrectal'] },
  { title: 'Mama y cuello uterino', items: ['Cáncer de mama: riesgo promedio', 'Cáncer de mama: alto riesgo', 'Cáncer de cuello uterino: a quién y con qué', 'VPH positivo o citología anormal', 'Cuándo salir del tamizaje cervical'] },
  { title: 'Pulmón y próstata', items: ['Cáncer de pulmón', 'Cáncer de próstata: la decisión informada', 'PSA elevado: qué sigue'] }
];

export const complicacionesIntro = 'Quince fichas en cuatro grupos. Primero, cómo decidir: a quién ofrecer una prueba, cuándo parar, qué no pedir y qué signos sacan del tamizaje. Después, cada cáncer con su prueba, qué hacer si sale positiva y qué cambia en México.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  fisiopatologia: 'Por qué funciona, o no',
  epidemiologia: 'Datos que orientan',
  clinica: 'Los signos',
  criterios_dx: 'A quién y cuándo',
  laboratorio: 'La prueba',
  imagen: 'Imagen y endoscopia',
  complementarios: 'Intervalos y puntajes',
  dx_diferencial: 'No confundir con',
  tx_medico: 'Qué hacer en la consulta',
  tx_farmacologico: 'Fármacos que cambian el resultado',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'En México',
  criterios_tips: 'Cuándo dejar de hacerlo',
  criterios_trasplante: 'Cuándo derivar',
  pronostico: 'Beneficio, daño y errores',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Que ningún resultado se pierda',
  prevencion: 'Lo que evita el cáncer'
};

export const diagnosticoIntro = 'Aquí no se diagnostica un cáncer: se decide a quién vale la pena buscárselo. Primero comprueba que no hay síntomas. Después reúne edad, órganos, tabaco, familia y pruebas previas. Con eso eliges la prueba, su intervalo y el momento de parar.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Evaluación' },
  { id: 'clasificacion', label: 'Calendario y escalas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Tamizaje oncológico', color: '#3d5f7a', target: 'definicion' },
  branches: [
    { title: 'Decidir', sub: 'Antes de cualquier prueba', color: '#3d5f7a', target: 'diagnostico', leaves: [
      { title: 'Sin síntomas', sub: 'Si los hay, es diagnóstico', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Pronóstico', sub: 'Mama y colon: 10 años', color: '#5a5a5a', target: 'complicaciones' },
      { title: 'Qué no pedir', sub: 'Marcadores tumorales', color: '#6b5a3a', target: 'complicaciones' }
    ] },
    { title: 'Para todos por edad', sub: 'Riesgo promedio', color: '#8a5a2e', target: 'complicaciones', leaves: [
      { title: 'Colon', sub: '45 a 75 años', color: '#8a5a2e', target: 'complicaciones' },
      { title: 'Mama', sub: '40 a 74, cada 2 años', color: '#a34a6a', target: 'complicaciones' },
      { title: 'Cuello uterino', sub: '25 a 65, VPH cada 5', color: '#7a4a8c', target: 'complicaciones' }
    ] },
    { title: 'Con condiciones', sub: 'Tabaco o decisión informada', color: '#4a6a7a', target: 'complicaciones', leaves: [
      { title: 'Pulmón', sub: '50 a 80 y 20 paquetes-año', color: '#4a6a7a', target: 'complicaciones' },
      { title: 'Próstata', sub: '50 a 69, si lo decide', color: '#3d6a5a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [6, 7], laboratorio: [1, 4, 5, 6], no_invasivos: [5, 16, 17], imagen: [1, 2, 3, 7] };
export const clasificacionCite = [1, 2, 3, 4, 5];
export const seguimientoCite = [5, 7, 8, 10, 11, 13, 19, 20];
export const figurasDefinicion = [];
export const figurasClasificacion = ['calendario'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5f7a';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;

// Calendario: eje de 20 a 90 años.
const cx = e => 110 + (e - 20) * 5.1;
const barra = (y, nombre, tramos, nota) => `
  <text x="6" y="${y + 15}" font-size="14" font-weight="700" fill="var(--ink)">${nombre}</text>
  ${tramos.map(([a, b, c, o]) => `<rect x="${cx(a).toFixed(1)}" y="${y}" width="${(cx(b) - cx(a)).toFixed(1)}" height="20" rx="4" fill="${c}" opacity="${o}"/>`).join('')}
  <text x="110" y="${y + 36}" font-size="13" fill="var(--ink-dim)">${nota}</text>`;
const marcas = [20, 30, 40, 50, 60, 70, 80, 90].map(e => `<line x1="${cx(e)}" y1="30" x2="${cx(e)}" y2="292" stroke="var(--line)"/><text x="${cx(e)}" y="22" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${e}</text>`).join('');

const bx = a => 150 + a * 26;
const tiempo = (y, t1, a, color) => `
  <text x="6" y="${y + 6}" font-size="14" font-weight="700" fill="var(--ink)">${t1}</text>
  <rect x="150" y="${y - 9}" width="${a * 26}" height="20" rx="4" fill="${color}" opacity="0.85"/>
  <text x="${bx(a) + 8}" y="${y + 6}" font-size="14" font-weight="700" fill="var(--ink)">${String(a).replace('.', ',')}</text>`;

export const figuras = {
  'calendario': {
    titulo: 'Cinco cánceres, cinco ventanas de edad',
    fuente: 'USPSTF 2018, 2021 y 2024, y American Cancer Society 2026 (dibujo propio). Riesgo promedio y sin síntomas.',
    html: `<svg viewBox="0 0 480 322" role="img" aria-labelledby="tc-title tc-desc">
      <title id="tc-title">Edades del tamizaje en riesgo promedio</title>
      <desc id="tc-desc">Cuello uterino, de 25 a 65 años, con VPH cada 5 años. Mama, de 40 a 74, mastografía cada 2 años. Colon, de 45 a 75, y casos escogidos de 76 a 85. Próstata, de 50 a 69 cada 2 años si lo decide, e individual de 70 a 74. Pulmón, de 50 a 80 con 20 paquetes-año o más, tomografía cada año.</desc>
      ${marcas}
      ${barra(38, 'Cuello ut.', [[25, 65, '#7a4a8c', 0.85]], '25 a 65: VPH cada 5 años')}
      ${barra(90, 'Mama', [[40, 74, '#a34a6a', 0.85]], '40 a 74: mastografía cada 2 años')}
      ${barra(142, 'Colon', [[45, 75, '#8a5a2e', 0.85], [75, 85, '#8a5a2e', 0.35]], '45 a 75; hasta 85 en casos escogidos')}
      ${barra(194, 'Próstata', [[50, 69, '#3d6a5a', 0.85], [69, 74, '#3d6a5a', 0.35]], '50 a 69, si lo decide; 70 a 74, individual')}
      ${barra(246, 'Pulmón', [[50, 80, '#4a6a7a', 0.85]], '50 a 80 con 20 paquetes-año o más')}
      <text x="6" y="314" font-size="13" fill="var(--ink-dim)">Tono claro: no es para todos, se decide caso por caso.</text>
    </svg>`
  },
  'tiempo-beneficio': {
    titulo: 'Años que tarda en evitarse una muerte por cada 1000 personas',
    fuente: 'Lee et al. BMJ 2013 y Kim et al. Am J Prev Med 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 214" role="img" aria-labelledby="tb-title tb-desc">
      <title id="tb-title">Tiempo hasta el beneficio de cada tamizaje</title>
      <desc id="tb-desc">Mama con mastografía: 10,7 años. Colon con sangre oculta: 10,3 años. Pulmón con tomografía de baja dosis: 3,4 años. Los daños empiezan el primer día. Si la persona vivirá menos que ese tiempo, la prueba no le ayuda.</desc>
      ${tiempo(34, 'Mama', 10.7, '#a34a6a')}
      ${tiempo(76, 'Colon', 10.3, '#8a5a2e')}
      ${tiempo(118, 'Pulmón', 3.4, '#4a6a7a')}
      <line x1="150" y1="16" x2="150" y2="138" stroke="var(--ink-dim)"/>
      <text x="6" y="168" font-size="14" font-weight="700" fill="var(--ink)">Los daños empiezan el primer día.</text>
      <text x="6" y="190" font-size="13.5" fill="var(--ink-dim)">Si se espera que viva menos que esa barra, la prueba no le ayuda.</text>
    </svg>`
  },
  'polipos': {
    titulo: 'Después de quitar adenomas: cuándo repetir la colonoscopia',
    fuente: 'Gupta et al. US Multi-Society Task Force 2020, tabla 4 (dibujo propio). Colonoscopia completa y con buena preparación.',
    html: `<svg viewBox="0 0 480 386" role="img" aria-labelledby="po-title po-desc">
      <title id="po-title">Intervalos de vigilancia después de una polipectomía</title>
      <desc id="po-desc">Colonoscopia normal: 10 años. Uno o dos adenomas menores de 10 milímetros: 7 a 10 años. Tres o cuatro: 3 a 5 años. De cinco a diez, uno de 10 milímetros o más, velloso o con displasia de alto grado: 3 años. Más de diez: 1 año. Resección por fragmentos de una lesión de 20 milímetros o más: 6 meses.</desc>
      ${caja(6, 56, '10 años', 'Colonoscopia normal', VERDE)}
      ${caja(70, 56, '7 a 10 años', '1 a 2 adenomas menores de 10 mm', VERDE)}
      ${caja(134, 56, '3 a 5 años', '3 a 4 adenomas menores de 10 mm', AMBAR)}
      ${caja(198, 56, '3 años', '5 a 10, o uno ≥10 mm, velloso o con displasia alta', AMBAR)}
      ${caja(262, 56, '1 año', 'Más de 10 adenomas: valorar estudio genético', ROJO)}
      ${caja(326, 56, '6 meses', 'Resección por fragmentos de 20 mm o más', ROJO)}
    </svg>`
  },
  'vph-positivo': {
    titulo: 'VPH positivo: el tipo y la citología deciden',
    fuente: 'Perkins et al. ASCCP 2019 (dibujo propio). Colposcopia cuando el riesgo inmediato de CIN 3 es de 4 % o más.',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="vp-title vp-desc">
      <title id="vp-title">Qué hacer con una prueba de VPH positiva</title>
      <desc id="vp-desc">VPH 16 o 18: colposcopia aunque la citología sea normal. Otro tipo con citología ASC-US, LSIL o peor: colposcopia. Otro tipo con citología normal: repetir la prueba de VPH en un año, y colposcopia si sigue alterada. ASC-US o LSIL con VPH negativo en los últimos cinco años: repetir en un año.</desc>
      ${caja(6, 62, 'VPH 16 o 18', 'Colposcopia, aunque la citología sea normal', ROJO)}
      ${caja(78, 62, 'Otro tipo + ASC-US, LSIL o peor', 'Colposcopia', ROJO)}
      ${caja(150, 62, 'Otro tipo + citología normal', 'Repetir VPH en 1 año; si sigue alterado, colposcopia', AMBAR)}
      ${caja(222, 62, 'ASC-US o LSIL con VPH negativo hace <5 años', 'Repetir en 1 año: el riesgo baja a cerca de 2 %', AZUL)}
    </svg>`
  }
};
