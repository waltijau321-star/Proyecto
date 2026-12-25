// topics/paraneoplasicos-primario-desconocido/content.js - Metástasis sin primario conocido y síndromes paraneoplásicos.
// La hipercalcemia en general está en `metabolismo-oseo-mineral`; la hiponatremia, en `sodio-potasio-acido-base`;
// la encefalitis autoinmune, en `encefalitis-autoinmune`; el riesgo de cáncer en la miositis, en `miopatias-inflamatorias` (con calculadora);
// el pénfigo paraneoplásico, en `ampollosas`; el Cushing no tumoral, en `hta-secundaria`.
// Fuentes (los números son los de bibliografia[]):
//   Texto completo: [1] [3] [5] [7] [8] [9] [10] [11] [12] [13] [14] [15] [17] [18] [19] [20].
//   SOLO EL RESUMEN: [2] CUPISCO actualizado, [4] tratamiento de la hiponatremia 2024, [6] Endocrine Society, hipercalcemia, [16] Carrier 2015.
// Avisos sobre las fuentes:
//   - [1] habla de 20 % de subtipos favorables en un sitio y de 10 a 15 % en otro. Aquí: de 10 a 20 %.
//   - [1] usa el resultado inicial de CUPISCO; aquí se usan las cifras actualizadas de [2]: la supervivencia global no alcanzó diferencia clara.
//   - [2] fue pagado por Roche.
//   - La tabla de puntos PNS-Care de [10] es una imagen. Los puntos de la calculadora se comprobaron con los cuatro ejemplos del texto (6, 9, 5 y 7).
//   - [3] propone bolos de 100 mL de salino al 3 %; [4], de 100 a 150 mL. `sodio-potasio-acido-base` usa 150 mL.
//   - [6] prefiere denosumab sobre bisfosfonato, con certeza baja. `metabolismo-oseo-mineral` parte del bisfosfonato.

export const meta = {
  id: 'paraneoplasicos-primario-desconocido',
  titulo: 'Síndromes paraneoplásicos y metástasis de primario desconocido',
  accent: '#6b4a5a'
};

export const definicionText = `<p style="margin:0 0 14px;">Son dos maneras en que un cáncer se presenta sin mostrar dónde empezó.</p>
<p style="margin:0 0 14px;"><strong>Primario desconocido:</strong> hay una metástasis confirmada por biopsia, y el estudio completo no encuentra el origen. Es de 2 a 5 % de los cánceres. Lo importante no es buscar sin fin, sino <strong>reconocer a quien tiene un tratamiento específico</strong>.</p>
<p style="margin:0;"><strong>Síndrome paraneoplásico:</strong> el tumor daña a distancia, por una hormona que produce o por anticuerpos que cruzan con el cuerpo. Puede aparecer <strong>antes que el cáncer</strong>. Reconocerlo adelanta el diagnóstico.</p>`;
export const definicionCite = [1, 10];

export const bibliografia = [
  'Losa F, Etxaniz O, Giménez A, Gomila P, Iglesias L, Longo F, et al. SEOM-GECOD clinical guideline for cancer of unknown primary (update 2025). Clin Transl Oncol. 2026;28(5):1610-1623. doi:10.1007/s12094-026-04241-8',
  'Krämer A, Bochtler T, Pauli C, Shiu KK, Cook N, Janoski de Menezes J, et al. Molecularly guided therapy versus continued chemotherapy in unfavorable cancer of unknown primary: updated efficacy and safety from the randomized, phase II CUPISCO study. J Clin Oncol. 2026;44(30):2895-2902. doi:10.1200/JCO-25-02974',
  'Warren AM, Grossmann M, Christ-Crain M, Russell N. Syndrome of inappropriate antidiuresis: from pathophysiology to management. Endocr Rev. 2023;44(5):819-861. doi:10.1210/endrev/bnad010',
  'Spasovski G. Hyponatraemia-treatment standard 2024. Nephrol Dial Transplant. 2024;39(10):1583-1592. doi:10.1093/ndt/gfae162',
  'Fiordoliva I, Meletani T, Baleani MG, Rinaldi S, Savini A, Di Pietro Paolo M, et al. Managing hyponatremia in lung cancer: latest evidence and clinical implications. Ther Adv Med Oncol. 2017;9(11):711-719. doi:10.1177/1758834017736210',
  'El-Hajj Fuleihan G, Clines GA, Hu MI, Marcocci C, Murad MH, Piggott T, et al. Treatment of hypercalcemia of malignancy in adults: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2023;108(3):507-528. doi:10.1210/clinem/dgac621',
  'Ilias I, Maggio V, Ispas S, Hoffmann K, Paczkowska A, Avagimyan A, et al. An overview of Cushing\'s syndrome caused by ectopic adrenocorticotropin secretion. J Clin Med. 2026;15(20):8192. doi:10.3390/jcm15208192',
  'Li Y, Li C, Qi X, Yu L, Lin L. Management of small cell lung cancer complicated with paraneoplastic Cushing\'s syndrome: a systematic literature review. Front Endocrinol (Lausanne). 2023;14:1177125. doi:10.3389/fendo.2023.1177125',
  'Karamanolis NN, Kounatidis D, Vallianou NG, Alexandropoulos K, Kovlakidi E, Kaparou P, et al. Paraneoplastic hypoglycemia: an overview for optimal clinical guidance. Metabol Open. 2024;23:100305. doi:10.1016/j.metop.2024.100305',
  'Graus F, Vogrig A, Muñiz-Castrillo S, Antoine JG, Desestret V, Dubey D, et al. Updated diagnostic criteria for paraneoplastic neurologic syndromes. Neurol Neuroimmunol Neuroinflamm. 2021;8(4):e1014. doi:10.1212/NXI.0000000000001014',
  'Gilligan M, McGuigan C, McKeon A. Paraneoplastic neurologic disorders. Curr Neurol Neurosci Rep. 2023;23(3):67-82. doi:10.1007/s11910-023-01250-w',
  'Wiendl H, Abicht A, Chan A, Della Marina A, Hagenacker T, Hekmat K, et al. Guideline for the management of myasthenic syndromes. Ther Adv Neurol Disord. 2023;16:17562864231213240. doi:10.1177/17562864231213240',
  'Oldroyd AGS, Callen JP, Chinoy H, Chung L, Fiorentino D, Gordon P, et al. International guideline for idiopathic inflammatory myopathy-associated cancer screening: an IMACS initiative. Nat Rev Rheumatol. 2023;19(12):805-817. doi:10.1038/s41584-023-01045-w',
  'Didona D, Rallo A, Carugno A, Paolino G. Paraneoplastic dermatoses: a clue for underlying malignancies. J Clin Med. 2025;14(3):1014. doi:10.3390/jcm14031014',
  'D\'Astous J, Carrier M. Screening for occult cancer in patients with venous thromboembolism. J Clin Med. 2020;9(8):2389. doi:10.3390/jcm9082389',
  'Carrier M, Lazo-Langner A, Shivakumar S, Tagalakis V, Zarychanski R, Solymoss S, et al. Screening for occult cancer in unprovoked venous thromboembolism. N Engl J Med. 2015;373(8):697-704. doi:10.1056/NEJMoa1506623',
  'Abukhiran IA, Jasser J, Syrbu S. Paraneoplastic leukemoid reactions induced by cytokine-secreting tumours. J Clin Pathol. 2020;73(6):310-313. doi:10.1136/jclinpath-2019-206340',
  'Bailey SE, Ukoumunne OC, Shephard EA, Hamilton W. Clinical relevance of thrombocytosis in primary care: a prospective cohort study of cancer incidence using English electronic medical records and cancer registry data. Br J Gen Pract. 2017;67(659):e405-e413. doi:10.3399/bjgp17X691109',
  'Bozzao F, Bernardi S, Dore F, Zandonà L, Fischetti F. Hypertrophic osteoarthropathy mimicking a reactive arthritis: a case report and review of the literature. BMC Musculoskelet Disord. 2018;19(1):145. doi:10.1186/s12891-018-2068-9',
  'Faust B, Parkinson A, Baumrucker SJ. Pharmacology update: pamidronate for hypertrophic pulmonary osteoarthropathy in palliative care. Ther Adv Rare Dis. 2022;3:26330040211070298. doi:10.1177/26330040211070298'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Explorar lo que se olvida',
      tituloB: 'Señales de un tumor a distancia',
      compensada: 'Tabaco, cáncer previo y familia. Cuello y boca, mamas, axilas, ingles, tacto rectal, testículos y exploración ginecológica. Mirar toda la piel, también palmas y uñas.',
      descompensada: 'Sodio bajo sin causa. Potasio bajo con glucosa alta de inicio rápido. Hipoglucemia sin diabetes. Desequilibrio que avanza en semanas. Debilidad con reflejos perdidos. Manchas oscuras de aparición súbita. Trombosis que se repite.'
    },
    laboratorio: [
      { prueba: 'Biometría, hígado, riñón, calcio, sodio y deshidrogenasa láctica', utilidad: 'En toda persona con primario desconocido. La deshidrogenasa láctica alta empeora el pronóstico.' },
      { prueba: 'Marcadores tumorales dirigidos', utilidad: 'Antígeno prostático: hombre con metástasis ósea. Alfafetoproteína y gonadotropina coriónica: masa en la línea media. CA-125: mujer con peritoneo afectado. El panel completo de rutina no ayuda.' },
      { prueba: 'Sodio y osmolalidad en orina', utilidad: 'Con sodio bajo: orina concentrada (más de 100 mOsm/kg) y sodio urinario mayor de 30 mmol/L orientan a secreción inadecuada.' },
      { prueba: 'Anticuerpos neuronales en suero y líquido cefalorraquídeo', utilidad: 'Pedir en las dos muestras. Un resultado que no encaja con el cuadro puede ser falso.' }
    ],
    no_invasivos: [
      { metodo: 'Qué estudios pedir (calculadora disponible)', interpretacion: 'Según sexo, sitio de la metástasis e histología.', cutoff: 'Dirigidos, no todos' },
      { metodo: 'Escala PNS-Care (calculadora disponible)', interpretacion: 'Probabilidad de que un síndrome neurológico sea paraneoplásico.', cutoff: '8 o más: definido' },
      { metodo: 'DELTA-P (calculadora disponible)', interpretacion: 'Probabilidad de cáncer de pulmón en el síndrome de Lambert-Eaton.', cutoff: '3 o más: mayor de 90 %' }
    ],
    imagen: [
      { modalidad: 'Tomografía de tórax, abdomen y pelvis', hallazgos: 'En todos. Busca el origen y el mejor sitio para la biopsia.' },
      { modalidad: 'Mamografía y resonancia de mama', hallazgos: 'Mamografía en mujeres con adenocarcinoma. Resonancia si hay ganglio axilar y la mamografía es normal.' },
      { modalidad: 'Tomografía por emisión de positrones', hallazgos: 'Ganglio escamoso en el cuello, o antes de un tratamiento con intención de curar. No de rutina en los demás.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'El primario desconocido se divide en <strong>favorable</strong> (de 10 a 20 %) y <strong>desfavorable</strong> (cerca de 80 %). El favorable se parece a un cáncer conocido y se trata como tal. Los síndromes paraneoplásicos se dividen por su mecanismo: <strong>hormonas</strong> del tumor o <strong>anticuerpos</strong>.',
    escalas: [
      { nombre: 'Qué estudios pedir (calculadora disponible)', componentes: 'Sexo · sitio de la metástasis · histología', formula: 'Base para todos, más lo que indique el sitio.', interpretacion: 'Evita endoscopias y marcadores sin motivo.' },
      { nombre: 'Citoqueratinas 7 y 20 (calculadora disponible)', componentes: 'CK7 · CK20 · marcador de órgano', formula: 'CK7+/CK20-: pulmón, mama, ovario, vía biliar. CK7-/CK20+: colon. Las dos +: páncreas, urotelio. Las dos -: próstata, riñón, hígado.', interpretacion: 'Sugiere el origen. No lo demuestra.' },
      { nombre: 'Pronóstico y plan (calculadora disponible)', componentes: 'Subtipo · estado funcional (ECOG) · deshidrogenasa láctica', formula: 'ECOG 0 a 1 y deshidrogenasa láctica normal: mejor pronóstico.', interpretacion: 'ECOG mayor de 2: cuidados de soporte.' },
      { nombre: 'PNS-Care 2021 (calculadora disponible)', componentes: 'Cuadro clínico · anticuerpo · cáncer · tiempo', formula: '8 o más: definido. 6 a 7: probable. 4 a 5: posible.', interpretacion: 'Cambia con el tiempo: a los 2 años sin cáncer, baja.' },
      { nombre: 'DELTA-P (calculadora disponible)', componentes: 'Debilidad bulbar · disfunción eréctil · pérdida de peso · tabaco · 50 años o más · Karnofsky menor de 70', formula: '1 punto cada uno, en los primeros 3 meses.', interpretacion: '3 o más: cáncer en más de 90 %.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Metástasis sin primario: primeros pasos', color: '#6b4a5a',
      figura: 'ruta',
      definicion: 'Metástasis de carcinoma confirmada, sin origen después de historia, exploración, laboratorio y tomografía.',
      epidemiologia: 'De 2 a 5 % de los cánceres, sobre todo después de los 60 años. Son cada vez menos, porque se estudian mejor.',
      clinica: 'Preguntar por tabaco y por cánceres previos, aunque los hayan dado por curados. Explorar cuello, mamas, recto, testículos y pelvis.',
      criterios_dx: 'Primero hay que quitar de la lista lo que no es primario desconocido aunque no se vea el origen: linfoma, melanoma, sarcoma, tumor germinal y tumor neuroendocrino. Cada uno tiene su tratamiento.',
      laboratorio: 'Biometría, hígado, riñón, electrolitos, calcio y deshidrogenasa láctica. Marcadores solo si el cuadro los pide. La alfafetoproteína no sirve para decir que es hígado en una metástasis hepática.',
      imagen: 'Tomografía de tórax, abdomen y pelvis en todos.',
      complementarios: 'Laringoscopia: ganglio en el cuello. Broncoscopia: ganglios del hilio o síntomas. Endoscopia: síntomas, sangre en heces o perfil de colon. Ultrasonido testicular: masa en mediastino o retroperitoneo.',
      dx_diferencial: 'Una sola lesión puede ser un primario, no una metástasis. Recordar también tuberculosis y micosis en ganglios y pulmón.',
      criterios_tips: 'No pedir endoscopias ni todos los marcadores «por si acaso»: retrasan el tratamiento y rara vez cambian algo.',
      pronostico: 'Al no encontrar el origen, explicar que ya se buscó bien. La incertidumbre pesa mucho a la persona y a su familia.',
      algoritmo: ['Historia y exploración completas', 'Tomografía de tórax, abdomen y pelvis', 'Biopsia con aguja gruesa', '¿Es linfoma, germinal o neuroendocrino?', 'Estudios según el sitio', '¿Subtipo favorable?']
    },
    {
      nombre: 'Biopsia e inmunohistoquímica', color: '#4a5a73',
      figura: 'queratinas',
      definicion: 'La biopsia responde tres preguntas en orden: ¿es carcinoma?, ¿qué tipo?, ¿a qué órgano se parece?',
      epidemiologia: 'La mitad son adenocarcinomas; cerca de 30 %, poco diferenciados; 15 %, escamosos, y 5 %, sin diferenciar.',
      criterios_dx: 'Primer paso: queratina para carcinoma, CD45 para linfoma, S100 para melanoma. Segundo: cromogranina y sinaptofisina para neuroendocrino, p63 para escamoso. Tercero: CK7 y CK20. Cuarto: marcador de órgano.',
      laboratorio: 'Marcadores útiles: TTF1 (pulmón o tiroides), GATA3 y receptor de estrógeno (mama), CDX2 y SATB2 (colon), NKX3.1 (próstata), PAX8 con tiroglobulina (tiroides), WT1 (ovario seroso), arginasa 1 (hígado).',
      tx_intervencionista: 'Biopsia con aguja gruesa. La aguja fina suele quedarse corta. Si no alcanza, biopsia quirúrgica.',
      dx_diferencial: 'El patrón CK7 positivo y CK20 negativo es el más común y el que menos orienta.',
      criterios_tips: 'No gastar todo el tejido en tinciones: guardar parte para la secuenciación. Decirle al patólogo edad, sexo, sitio y cánceres previos.',
      pronostico: 'La inmunohistoquímica sugiere el origen, pero no basta por sí sola para elegir el tratamiento.',
      algoritmo: ['Aguja gruesa, tejido suficiente', '¿Carcinoma, linfoma, melanoma o sarcoma?', '¿Neuroendocrino, germinal o escamoso?', 'CK7 y CK20', 'Marcador de órgano', 'Guardar tejido para secuenciar']
    },
    {
      nombre: 'Subtipos favorables', color: '#3f6b52',
      definicion: 'Siete cuadros que se parecen a un cáncer conocido y se tratan como tal, aunque el primario no aparezca.',
      epidemiologia: 'De 10 a 20 % de los casos. Son los que más ganan con el diagnóstico correcto.',
      criterios_dx: 'Mujer con ganglio axilar aislado: como mama. Mujer con adenocarcinoma papilar en peritoneo: como ovario. Hombre con metástasis óseas densas y antígeno prostático alto: como próstata. Escamoso en ganglio del cuello: como cabeza y cuello. Perfil CK20+, CK7-, CDX2+: como colon. Perfil de riñón: como riñón. Una sola lesión, o pocas que se puedan operar: tratamiento local.',
      tx_medico: 'Enviar a la clínica del tumor al que se parece. Esa es la decisión que cambia el pronóstico.',
      tx_intervencionista: 'Lesión única: cirugía, si es posible; si no, radioterapia con intención de control. Antes, tomografía por emisión de positrones para confirmar que es única.',
      dx_diferencial: 'El neuroendocrino y el carcinoma en la línea media de hombres jóvenes salieron de la lista. El primero se trata como neuroendocrino. El segundo suele ser un tumor germinal.',
      criterios_tips: 'No dar quimioterapia empírica sin haber revisado esta lista. En un hombre con metástasis óseas, medir el antígeno prostático antes de todo lo demás.',
      algoritmo: ['Revisar los siete cuadros', 'Confirmar con inmunohistoquímica', 'Referir a la clínica del órgano', 'Tratar como ese cáncer', 'Lesión única: tratamiento local']
    },
    {
      nombre: 'Subtipo desfavorable', color: '#8c3a3a',
      definicion: 'No encaja en ningún cuadro favorable. Es el caso de 8 de cada 10 personas.',
      criterios_dx: 'Dos datos ordenan el pronóstico: el estado funcional y la deshidrogenasa láctica. ECOG 0 a 1 con deshidrogenasa normal es el grupo que mejor evoluciona.',
      clinica: 'Metástasis en hígado, varios órganos afectados y albúmina baja empeoran el pronóstico.',
      tx_farmacologico: 'Con buen estado funcional: platino con un segundo fármaco (taxano, gemcitabina o irinotecán). Responde de 15 a 20 %. En paralelo se pide la secuenciación, sin esperar el resultado para empezar.',
      tx_medico: 'ECOG mayor de 2: cuidados de soporte, sin quimioterapia. En todos, equipo de cuidados paliativos desde el inicio.',
      dx_diferencial: 'Antes de decir «desfavorable», confirmar que se descartaron linfoma, tumor germinal y neuroendocrino.',
      criterios_tips: 'La quimioterapia no se ha comparado con el soporte solo en ensayos. Decirlo con claridad al hablar de opciones.',
      pronostico: 'Supervivencia media de 6 a 12 meses. Preguntar pronto qué es lo más importante para la persona.',
      algoritmo: ['¿Ya se descartó un subtipo favorable?', 'ECOG y deshidrogenasa láctica', 'ECOG 0 a 2: platino en combinación', 'Pedir secuenciación el mismo día', 'ECOG mayor de 2: soporte', 'Cuidados paliativos para todos']
    },
    {
      nombre: 'Secuenciación y tratamiento dirigido', color: '#5a4a7a',
      definicion: 'Buscar en el tumor alteraciones que tengan un fármaco, sin importar de qué órgano vino.',
      epidemiologia: 'De 30 a 40 % tiene una alteración que podría tratarse.',
      criterios_dx: 'Se puede pedir de rutina en el primario desconocido. Rinde más con ECOG 0 a 1, deshidrogenasa láctica no muy alta e inmunohistoquímica que no aclara el origen.',
      tx_farmacologico: 'Fusión NTRK: larotrectinib o entrectinib. Inestabilidad de microsatélites o carga mutacional alta (más de 10 por megabase): inmunoterapia. BRAF V600E: inhibidor de BRAF con inhibidor de MEK. Fusión RET: inhibidor de RET. Alteración de FGFR: inhibidor de FGFR. Fusión ALK: inhibidor de ALK.',
      tx_medico: 'Decidir en sesión con oncología y patología molecular.',
      pronostico: 'En el ensayo CUPISCO, el tratamiento guiado dio 6,1 meses sin progresión contra 4,4 con quimioterapia. La supervivencia global fue de 15,2 contra 12,8 meses, sin diferencia concluyente.',
      dx_diferencial: 'Las pruebas que predicen el órgano de origen por expresión de genes son otra cosa: aún no son estándar.',
      criterios_tips: 'No prometer curación: la mayoría no tiene una alteración tratable. No retrasar la quimioterapia mientras llega el resultado.',
      algoritmo: ['Guardar tejido desde la biopsia', 'Pedir panel amplio al diagnóstico', 'Iniciar platino si hay buen estado', 'Revisar el resultado en sesión', 'Fármaco dirigido si hay blanco']
    },
    {
      nombre: 'Ganglio con metástasis: cuello, axila e ingle', color: '#2e6b6b',
      definicion: 'El sitio del ganglio dice dónde buscar.',
      clinica: 'Cuello alto: boca, faringe, amígdala, laringe. Supraclavicular: pulmón, mama o abdomen. Axila: mama, melanoma. Ingle: ano, vulva, pene, piel de la pierna.',
      criterios_dx: 'Escamoso en el cuello: se considera de cabeza y cuello. Adenocarcinoma en la axila de una mujer: se considera de mama. Escamoso en la ingle: enfermedad local que puede curarse.',
      complementarios: 'Cuello: laringoscopia y resonancia; tomografía por emisión de positrones si se piensa curar. Axila: mamografía; si es normal, resonancia de mama. Ingle: exploración anal y genital completa.',
      dx_diferencial: 'Linfoma, tuberculosis, melanoma y cáncer de tiroides.',
      tx_medico: 'Referir a la especialidad del sitio probable. Son personas con opción de curación.',
      criterios_tips: 'No abrir el ganglio del cuello sin haber visto antes boca, faringe y laringe. Empezar con aguja.',
      algoritmo: ['Explorar el territorio que drena', 'Aguja en el ganglio', 'Cuello: laringoscopia', 'Axila: mamografía y resonancia', 'Ingle: ano y genitales', 'Referir con intención de curar']
    },
    {
      nombre: 'Sodio bajo por el tumor', color: '#3d5a8c',
      definicion: 'El tumor produce hormona antidiurética: el riñón retiene agua y el sodio se diluye.',
      epidemiologia: 'Es típico del cáncer de pulmón de células pequeñas: de 10 a 15 % lo produce. También lo causan la quimioterapia, el dolor, la náusea y los opioides.',
      clinica: 'Cansancio, náusea, confusión y caídas. Convulsiones o coma si es grave.',
      criterios_dx: 'Osmolalidad en suero menor de 275 mOsm/kg, osmolalidad en orina mayor de 100, sodio urinario mayor de 30 mmol/L y volumen normal. Sin diuréticos ni falla renal, suprarrenal o tiroidea.',
      laboratorio: 'Osmolalidad en suero y orina, sodio urinario, cortisol y hormona estimulante de tiroides. Orina de más de 500 mOsm/kg predice que restringir líquidos no bastará.',
      tx_farmacologico: 'Convulsiones, vómito o estupor: salino al 3 %, 100 a 150 mL en bolo, hasta 3 veces, para subir de 4 a 6 mmol/L. Crónico sin síntomas graves: menos de 1 litro de líquido al día. Si no basta: urea oral o tolvaptán.',
      tx_medico: 'Tratar el tumor es lo que lo corrige de fondo. Revisar fármacos. Suspender la restricción de líquidos si se da tolvaptán.',
      criterios_uci: 'Convulsión, coma o necesidad de salino al 3 %.',
      criterios_tips: 'No subir más de 10 mmol/L en 24 horas. Con desnutrición, alcohol o potasio bajo, menos: de 4 a 6. No dar salino al 0,9 % a ciegas: puede bajar más el sodio.',
      pronostico: 'La restricción de líquidos funciona en cerca de la mitad.',
      algoritmo: ['¿Convulsión o estupor?', 'Sí: salino al 3 % en bolo', 'Osmolalidad y sodio en orina', 'Descartar suprarrenal y tiroides', 'Restringir líquidos', 'Urea o tolvaptán si no responde']
    },
    {
      nombre: 'Calcio alto por el tumor', color: '#8a6a2e',
      definicion: 'Tres caminos: una proteína parecida a la hormona paratiroidea (escamosos, riñón, mama), metástasis que destruyen hueso, o exceso de calcitriol (linfoma).',
      clinica: 'Sed, mucha orina, estreñimiento, náusea, sueño y confusión. Sube en días o semanas. Hormona paratiroidea baja: no viene de la paratiroides.',
      dx_diferencial: 'Hiperparatiroidismo primario: hormona paratiroidea normal o alta. Es común y puede coincidir con el cáncer.',
      tx_farmacologico: 'Denosumab o bisfosfonato intravenoso en todos los adultos; la guía de endocrinología prefiere denosumab, con certeza baja. Grave: añadir calcitonina al inicio, porque actúa en horas. Si vuelve tras el bisfosfonato: denosumab. Por calcitriol: corticoide primero.',
      tx_medico: 'Hidratar con salino antes de todo. Suspender calcio, vitamina D y tiazidas. Dosis y vigilancia: ver metabolismo óseo y mineral.',
      criterios_uci: 'Calcio mayor de 14 mg/dL, confusión, arritmia o falla renal.',
      criterios_tips: 'No dar furosemida de rutina. Corregir vitamina D antes del denosumab: puede causar calcio muy bajo. Revisar los dientes si habrá tiempo.',
      pronostico: 'Suele indicar enfermedad avanzada. Hablar de objetivos cuando la persona vuelva a estar lúcida.',
      algoritmo: ['Calcio corregido u iónico', 'Hormona paratiroidea', 'Salino intravenoso', 'Calcitonina si es grave', 'Denosumab o bisfosfonato', 'Tratar el tumor']
    },
    {
      nombre: 'Cushing ectópico', color: '#7a3d2e',
      definicion: 'El tumor produce corticotropina y las suprarrenales liberan cortisol en exceso.',
      epidemiologia: 'Los más frecuentes: cáncer de pulmón de células pequeñas y tumores neuroendocrinos de bronquio, timo y páncreas.',
      clinica: 'Forma rápida: debilidad de muslos, pérdida de peso, edema, presión alta, glucosa alta y potasio bajo. Suele faltar la cara redonda. Forma lenta: igual al Cushing clásico.',
      criterios_dx: 'Dos pruebas de cortisol alteradas: orina de 24 horas, saliva de noche o supresión con 1 mg de dexametasona. Después, corticotropina: normal o alta, casi siempre mayor de 20 pg/mL. Menor de 10 señala a la suprarrenal.',
      laboratorio: 'Potasio, glucosa, gasometría (alcalosis) y corticotropina de la mañana. Más de 200 pg/mL orienta a ectópico, pero no lo prueba.',
      imagen: 'Tomografía de cuello a pelvis y estudio de receptores de somatostatina. De 10 a 20 % no se localiza.',
      complementarios: 'Si hay duda con la hipófisis: cateterismo de senos petrosos.',
      tx_farmacologico: 'Bajar el cortisol cuanto antes: metirapona (actúa en horas), ketoconazol u osilodrostat. Muy grave y sin vía oral: etomidato en dosis bajas, en terapia intensiva. Valorar profilaxis contra Pneumocystis y contra trombosis.',
      tx_intervencionista: 'Quitar el tumor si se puede. Extirpar ambas suprarrenales si nada controla el cortisol.',
      criterios_uci: 'Infección, perforación, psicosis o potasio muy bajo.',
      criterios_tips: 'La fiebre puede faltar y el vientre puede no doler aunque haya perforación. El ketoconazol daña el hígado y prolonga el QT.',
      pronostico: 'En el cáncer de pulmón de células pequeñas, la supervivencia media es menor de 7 meses. La infección mata tanto como el tumor.',
      algoritmo: ['Potasio bajo, glucosa alta y debilidad', 'Dos pruebas de cortisol', 'Corticotropina', 'Tomografía', 'Bloquear el cortisol', 'Tratar el tumor']
    },
    {
      nombre: 'Glucosa baja por el tumor', color: '#a0522d',
      definicion: 'Un tumor grande, que no es del páncreas, produce una forma del factor de crecimiento similar a la insulina tipo 2. Actúa como insulina.',
      epidemiologia: 'Tumor fibroso solitario, cáncer de hígado y sarcomas. Suelen ser tumores voluminosos.',
      clinica: 'Confusión, conducta extraña o convulsiones, sobre todo en ayuno. Potasio bajo hasta en la mitad.',
      criterios_dx: 'Durante la crisis: glucosa baja con insulina, péptido C y betahidroxibutirato también bajos. Cociente entre los factores tipo 2 y tipo 1 de 10 o más (lo normal es cerca de 3).',
      laboratorio: 'Tomar en la crisis: glucosa, insulina, péptido C, betahidroxibutirato y sulfonilurea en sangre. Cortisol, para descartar insuficiencia suprarrenal.',
      imagen: 'Tomografía de tórax, abdomen y pelvis: el tumor suele verse sin dificultad.',
      dx_diferencial: 'Insulina y péptido C altos: insulinoma o sulfonilurea. Insulina alta con péptido C bajo: insulina inyectada.',
      tx_farmacologico: 'Crisis: glucosa intravenosa. Mantenimiento: prednisona 30 a 60 mg al día. La glucosa vuelve a bajar si se suspende.',
      tx_intervencionista: 'Quitar el tumor es lo que cura. Si no se puede: embolizar, radiar o reducir su tamaño.',
      criterios_tips: 'Comidas frecuentes y una colación antes de dormir. No dejar a la persona sola en ayuno.',
      algoritmo: ['Glucosa intravenosa', 'Muestras durante la crisis', 'Insulina y péptido C bajos', 'Tomografía', 'Cirugía si se puede', 'Prednisona mientras tanto']
    },
    {
      nombre: 'Síndromes neurológicos', color: '#5a3d7a',
      definicion: 'Anticuerpos o linfocitos dirigidos al tumor atacan al sistema nervioso.',
      clinica: 'Avanza en días o semanas. Siete cuadros de alto riesgo: encefalomielitis, encefalitis límbica, síndrome cerebeloso rápido, opsoclono con mioclonías, neuronopatía sensitiva, seudoobstrucción intestinal y Lambert-Eaton.',
      criterios_dx: 'Escala PNS-Care: cuadro clínico, anticuerpo y cáncer. Definido: 8 o más, y exige haber encontrado el tumor. Probable: 6 a 7. Posible: 4 a 5. Antes, descartar infección, metástasis y tóxicos.',
      laboratorio: 'Anticuerpos en suero y líquido cefalorraquídeo. Hu: pulmón de células pequeñas. Yo: ovario y mama. Ri: mama y pulmón. Ma2: testículo. Anfifisina: pulmón y mama.',
      imagen: 'Tomografía de tórax, abdomen y pelvis. Según el anticuerpo: mama, ovario o testículo. Si es normal y la sospecha es alta, tomografía por emisión de positrones.',
      tx_medico: 'Tratar el tumor cuanto antes: es lo que frena el daño. Inmunoterapia temprana con neurología; el detalle está en encefalitis autoinmune.',
      dx_diferencial: 'Inhibidores de punto de control: causan cuadros iguales. Hay que suspenderlos y dar corticoide.',
      criterios_tips: 'Un anticuerpo positivo sin cuadro compatible no hace el diagnóstico. No esperar el resultado para buscar el cáncer.',
      pronostico: 'Si no aparece tumor y el riesgo es alto (cuadro y anticuerpo), repetir la búsqueda cada 4 a 6 meses durante 2 años.',
      algoritmo: ['¿Es un cuadro de alto riesgo?', 'Resonancia y punción lumbar', 'Anticuerpos en suero y líquido', 'Buscar el tumor ya', 'Tratar el tumor e inmunoterapia', 'Repetir cada 4 a 6 meses, 2 años']
    },
    {
      nombre: 'Síndrome de Lambert-Eaton', color: '#3d5a73',
      definicion: 'Anticuerpos contra los canales de calcio del nervio: se libera poca acetilcolina.',
      epidemiologia: 'La forma con tumor es casi siempre por cáncer de pulmón de células pequeñas, en personas que fumaron mucho.',
      clinica: 'Debilidad de muslos, reflejos perdidos que vuelven tras el esfuerzo, boca seca y disfunción eréctil. La forma con tumor avanza rápido.',
      criterios_dx: 'Anticuerpos contra canales de calcio P/Q (85 % los tiene) y estudio eléctrico: respuesta baja, que cae 10 % o más con estímulo lento y sube más de 60 % tras 10 segundos de esfuerzo.',
      laboratorio: 'Anticuerpo SOX1: está en 65 % de los casos con tumor y en 5 % de los que no lo tienen.',
      imagen: 'Tomografía de tórax en todos, sin importar el riesgo. Si es normal, tomografía por emisión de positrones. La radiografía no sirve para descartar.',
      tx_farmacologico: 'Amifampridina: 15 mg al día en 3 o 4 tomas, y subir 5 mg cada 4 a 5 días. Máximo 20 mg por toma y 60 mg al día. Se puede sumar piridostigmina. Corticoide si no basta.',
      tx_medico: 'Tratar el tumor como corresponde. La debilidad puede seguir aunque el tumor responda.',
      dx_diferencial: 'Miastenia: empieza en ojos y conserva los reflejos.',
      criterios_tips: 'La amifampridina puede causar convulsiones: evitar en epilepsia. Avisar a anestesia antes de operar: hay sensibilidad a los relajantes musculares.',
      pronostico: 'Si no aparece tumor, repetir cada 3 a 6 meses durante 2 años: así se encuentra 96 % en el primer año. Tener este síndrome se asocia con mejor supervivencia del cáncer.',
      algoritmo: ['Muslos débiles, sin reflejos, boca seca', 'Anticuerpos y estudio eléctrico', 'DELTA-P', 'Tomografía de tórax', 'Emisión de positrones si es normal', 'Repetir cada 3 a 6 meses']
    },
    {
      nombre: 'Dermatomiositis y cáncer', color: '#7a4a6b',
      definicion: 'De las miositis, es la que más se asocia a cáncer: más del doble que las otras.',
      epidemiologia: 'Hasta 1 de cada 4 adultos con miositis tiene cáncer en los 3 años antes o después: pulmón, ovario, colon, linfoma, mama y nasofaringe.',
      clinica: 'Párpados violáceos, pápulas en los nudillos y debilidad de hombros y caderas. Disfagia o úlceras en la piel suben el riesgo.',
      criterios_dx: 'Riesgo alto: dos o más factores altos. Moderado: uno alto, o dos intermedios. Estándar: el resto. Son altos la dermatomiositis, los anticuerpos TIF1-gamma y NXP2, y cuatro datos clínicos.',
      laboratorio: 'Panel de anticuerpos de miositis. Panel básico: biometría, hígado, calcio, electroforesis de proteínas y orina.',
      imagen: 'Riesgo moderado o alto: tomografía de cuello, tórax, abdomen y pelvis al diagnóstico. En el alto, si es normal, valorar tomografía por emisión de positrones.',
      complementarios: 'Repetir el panel básico cada año durante 3 años en el riesgo alto.',
      tx_medico: 'Tratar el cáncer suele mejorar la piel y el músculo. El resto del tratamiento está en miopatías inflamatorias, con la calculadora de riesgo.',
      criterios_tips: 'Si la miositis recae o no responde, volver a buscar cáncer.',
      algoritmo: ['Clasificar el riesgo', 'Panel básico a todos', 'Moderado o alto: tomografía completa', 'Alto y normal: emisión de positrones', 'Panel básico cada año, 3 años']
    },
    {
      nombre: 'Señales en la piel', color: '#6b5a3d',
      definicion: 'Algunas siempre indican cáncer. Otras solo a veces. La pista común es que aparecen de pronto y evolucionan junto con el tumor.',
      clinica: '<strong>Siempre:</strong> eritema necrolítico migratorio, palmas en «tripa» y síndrome autoinmune multiorgánico (pénfigo paraneoplásico). <strong>A veces:</strong> acantosis nigricans súbita, muchas queratosis seborreicas de golpe, síndrome de Sweet, pioderma gangrenoso y dermatomiositis.',
      criterios_dx: 'Acantosis súbita, extensa o en la boca, sin obesidad ni diabetes: estómago. Palmas en tripa: pulmón y tubo digestivo. Eritema necrolítico, con diabetes y pérdida de peso: glucagonoma. Sweet: leucemia mieloide aguda.',
      complementarios: 'Glucagón en el eritema necrolítico. Biometría y frotis en el síndrome de Sweet. Endoscopia en la acantosis maligna. Biopsia de piel con inmunofluorescencia en las ampollas y úlceras de la boca.',
      dx_diferencial: 'La acantosis con obesidad o resistencia a la insulina es la forma común y no necesita buscar cáncer. Las queratosis que salen poco a poco son de la edad.',
      tx_medico: 'Tratar el tumor mejora la piel. Si la lesión vuelve, sospechar recaída.',
      criterios_tips: 'No tratar un «eccema» que no mejora sin biopsia.',
      algoritmo: ['¿Apareció de pronto?', '¿Hay otra explicación?', 'Biopsia', 'Buscar el tumor que corresponde', 'Lesión que vuelve: buscar recaída']
    },
    {
      nombre: 'Trombosis y cáncer oculto', color: '#8c2e3a',
      definicion: 'El cáncer activa la coagulación. Una trombosis sin causa puede ser su primera señal.',
      epidemiologia: 'Cerca de 4 a 5 % de las personas con trombosis sin causa tiene un cáncer en el año siguiente. Si la trombosis se repite, el riesgo es unas 4 veces mayor.',
      clinica: 'Sospechar más si es en ambas piernas, en sitios raros, en venas superficiales que cambian de lugar, o si se repite con anticoagulante.',
      criterios_dx: 'Se aplica a la trombosis sin causa clara. Búsqueda limitada: historia, exploración, laboratorio básico, radiografía de tórax y los tamizajes que tocan por edad y sexo. Si la trombosis tuvo una causa, no se busca cáncer.',
      laboratorio: 'Biometría, calcio, pruebas de hígado y examen de orina.',
      imagen: 'Añadir tomografía de abdomen y pelvis a todos no ayudó: en un ensayo de 854 personas no encontró más cánceres ni bajó la mortalidad. Se pide si hay un dato que la justifique.',
      tx_medico: 'El anticoagulante en la persona con cáncer está en enfermedad tromboembólica venosa.',
      criterios_tips: 'No pedir marcadores tumorales ni tomografía por emisión de positrones de rutina.',
      algoritmo: ['¿La trombosis tuvo una causa?', 'No: historia y exploración', 'Laboratorio básico y radiografía', 'Tamizajes al día', 'Más estudios solo si algo orienta']
    },
    {
      nombre: 'Leucocitos o plaquetas altos', color: '#4a6b7a',
      definicion: 'El tumor produce citocinas que estimulan la médula.',
      epidemiologia: 'Con plaquetas de más de 400 000 en mayores de 40 años, 11,6 % de los hombres y 6,2 % de las mujeres tuvieron cáncer en un año. Si se confirma en 6 meses: 18 y 10 %.',
      clinica: 'Un tercio de quienes tenían cáncer de pulmón o colon no tenía otro síntoma.',
      criterios_dx: 'Reacción leucemoide: leucocitos por encima de 40 000 de forma sostenida, sin leucemia. Es por el tumor cuando no hay infección, sangrado, hemólisis ni invasión de la médula.',
      laboratorio: 'Frotis de sangre. Leucocitos muy altos: descartar leucemia mieloide crónica con BCR::ABL1.',
      dx_diferencial: 'Infección, corticoide, factor estimulante de colonias, falta de hierro e inflamación. También neoplasias mieloproliferativas. Con plaquetas altas, medir ferritina y proteína C reactiva.',
      tx_medico: 'Tratar el tumor. Plaquetas altas que persisten sin causa: pensar en pulmón y colon.',
      criterios_tips: 'No atribuir todo al tumor: la infección es más frecuente. La fiebre también puede ser del tumor, pero es un diagnóstico de descarte.',
      pronostico: 'La reacción leucemoide suele acompañar a tumores agresivos.',
      algoritmo: ['Repetir la biometría', 'Frotis', '¿Infección, hierro bajo o fármaco?', 'Descartar enfermedad de la médula', 'Buscar pulmón y colon']
    },
    {
      nombre: 'Dedos en palillo y dolor de huesos', color: '#5a6b3d',
      definicion: 'Osteoartropatía hipertrófica: crece la piel de los dedos y el periostio de los huesos largos.',
      epidemiologia: 'Hasta 90 % de los casos secundarios se debe a un cáncer de pulmón.',
      clinica: 'Dedos en palillo, dolor de piernas y rodillas o tobillos hinchados. Puede parecer artritis.',
      imagen: 'Radiografía: línea de hueso nuevo sobre el periostio. Gammagrafía: captación en líneas a lo largo del hueso. Tomografía de tórax en todos.',
      dx_diferencial: 'Artritis reumatoide y artritis reactiva. Dedos en palillo también en bronquiectasias, cardiopatía cianótica, cirrosis y endocarditis.',
      tx_farmacologico: 'Tratar el tumor es lo más eficaz. Para el dolor: antiinflamatorio, si se puede. El pamidronato es una opción, con pocos datos.',
      criterios_tips: 'Una artritis que no mejora con corticoide en una persona que fumó: mirar los dedos y pedir tomografía de tórax.',
      algoritmo: ['Mirar los dedos', 'Radiografía de piernas', 'Tomografía de tórax', 'Tratar el tumor', 'Antiinflamatorio o pamidronato']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Dos preguntas cada día: ¿ya hay tejido suficiente?, ¿hay una complicación hormonal que tratar hoy?',
    parametros: [
      'Resultado de patología e inmunohistoquímica, y si quedó tejido',
      'Estado funcional (ECOG) escrito en la nota',
      'Sodio cada 4 a 6 horas mientras se corrige con salino al 3 %',
      'Calcio, potasio y glucosa según el síndrome',
      'Fuerza, deglución y capacidad vital en debilidad que avanza',
      'Qué sabe la persona y qué quiere saber'
    ],
    criterios_uci_general: 'Sodio bajo con convulsiones, calcio mayor de 14 mg/dL con confusión, glucosa baja que se repite, Cushing con infección o debilidad que afecta la respiración.',
    criterios_tips_general: 'Poner un límite de tiempo a la búsqueda del primario. Buscar más no siempre ayuda.',
    criterios_trasplante_general: 'Oncología en cuanto haya biopsia. Neurología o endocrinología según el síndrome. Cuidados paliativos desde el inicio en la enfermedad avanzada.',
    prevencion: '<strong>Tamizajes al día</strong> según edad y sexo. <strong>Dejar de fumar.</strong> Repetir la búsqueda en los síndromes neurológicos de alto riesgo: el tumor suele aparecer en los primeros 2 años.'
  }
};

export const compCites = {
  'Metástasis sin primario: primeros pasos': { definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1] },
  'Biopsia e inmunohistoquímica': { epidemiologia: [1], criterios_dx: [1], laboratorio: [1], tx_intervencionista: [1], dx_diferencial: [1], criterios_tips: [1], pronostico: [1] },
  'Subtipos favorables': { definicion: [1], epidemiologia: [1], criterios_dx: [1], tx_medico: [1], tx_intervencionista: [1], dx_diferencial: [1] },
  'Subtipo desfavorable': { definicion: [1], criterios_dx: [1], clinica: [1], tx_farmacologico: [1], tx_medico: [1], criterios_tips: [1], pronostico: [1] },
  'Secuenciación y tratamiento dirigido': { epidemiologia: [1], criterios_dx: [1], tx_farmacologico: [1], pronostico: [2], dx_diferencial: [1] },
  'Ganglio con metástasis: cuello, axila e ingle': { criterios_dx: [1], complementarios: [1] },
  'Sodio bajo por el tumor': { definicion: [3], epidemiologia: [3, 5], criterios_dx: [3], laboratorio: [3], tx_farmacologico: [3, 4], criterios_tips: [3], pronostico: [3, 4] },
  'Calcio alto por el tumor': { tx_farmacologico: [6] },
  'Cushing ectópico': { definicion: [7], epidemiologia: [7], clinica: [7, 8], criterios_dx: [7], laboratorio: [7, 8], imagen: [7], complementarios: [7], tx_farmacologico: [7], tx_intervencionista: [7], pronostico: [8] },
  'Glucosa baja por el tumor': { definicion: [9], epidemiologia: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], imagen: [9], dx_diferencial: [9], tx_farmacologico: [9], tx_intervencionista: [9] },
  'Síndromes neurológicos': { definicion: [10], clinica: [10], criterios_dx: [10], laboratorio: [10, 11], imagen: [11], dx_diferencial: [10, 11], pronostico: [10] },
  'Síndrome de Lambert-Eaton': { definicion: [12], epidemiologia: [12], clinica: [12], criterios_dx: [12], laboratorio: [12], imagen: [12], tx_farmacologico: [12], tx_medico: [12], pronostico: [12] },
  'Dermatomiositis y cáncer': { definicion: [13], epidemiologia: [13], criterios_dx: [13], laboratorio: [13], imagen: [13], complementarios: [13] },
  'Señales en la piel': { definicion: [14], clinica: [14], criterios_dx: [14], dx_diferencial: [14] },
  'Trombosis y cáncer oculto': { epidemiologia: [15, 16], criterios_dx: [15], laboratorio: [15], imagen: [16] },
  'Leucocitos o plaquetas altos': { definicion: [17], epidemiologia: [18], clinica: [18], criterios_dx: [17], laboratorio: [17], tx_medico: [17, 18], pronostico: [17] },
  'Dedos en palillo y dolor de huesos': { definicion: [19, 20], epidemiologia: [19], clinica: [19], imagen: [19], tx_farmacologico: [20] }
};

export const estigmasTitulo = 'Frases que hacen buscar un tumor';
export const estigmas = [
  { s: '«Me salió una bolita en el cuello y no duele»', p: 'Metástasis en un ganglio', desc: 'Ver boca, faringe y laringe. Aguja antes que bisturí.' },
  { s: '«Me cuesta subir escaleras y tengo la boca seca»', p: 'Lambert-Eaton', desc: 'Buscar los reflejos antes y después del esfuerzo. Tomografía de tórax.' },
  { s: '«Se me oscureció el cuello en un mes»', p: 'Acantosis maligna', desc: 'Sin obesidad ni diabetes: endoscopia.' },
  { s: '«Camino como borracho y cada semana es peor»', p: 'Síndrome cerebeloso rápido', desc: 'Anticuerpos y búsqueda de ovario, mama y pulmón.' },
  { s: '«Amanece confundido y se le quita al desayunar»', p: 'Glucosa baja por un tumor', desc: 'Glucosa durante la crisis, con insulina y péptido C.' },
  { s: '«Me salieron muchas verrugas de golpe en la espalda»', p: 'Signo de Leser-Trélat', desc: 'Lo que orienta es la rapidez, no el número.' }
];

export const escalaRefs = {
  'Qué estudios pedir (calculadora disponible)': [1],
  'Citoqueratinas 7 y 20 (calculadora disponible)': [1],
  'Pronóstico y plan (calculadora disponible)': [1],
  'PNS-Care 2021 (calculadora disponible)': [10],
  'DELTA-P (calculadora disponible)': [12]
};
export const escalaCalc = {
  'Qué estudios pedir (calculadora disponible)': 'cupEstudios',
  'Citoqueratinas 7 y 20 (calculadora disponible)': 'cupQueratinas',
  'Pronóstico y plan (calculadora disponible)': 'cupPlan',
  'PNS-Care 2021 (calculadora disponible)': 'pnsCare',
  'DELTA-P (calculadora disponible)': 'deltaP'
};

export const compGroups = [
  { title: 'Primario desconocido: diagnóstico', items: ['Metástasis sin primario: primeros pasos', 'Biopsia e inmunohistoquímica', 'Ganglio con metástasis: cuello, axila e ingle'] },
  { title: 'Primario desconocido: tratamiento', items: ['Subtipos favorables', 'Subtipo desfavorable', 'Secuenciación y tratamiento dirigido'] },
  { title: 'Hormonas del tumor', items: ['Sodio bajo por el tumor', 'Calcio alto por el tumor', 'Cushing ectópico', 'Glucosa baja por el tumor'] },
  { title: 'Nervio y músculo', items: ['Síndromes neurológicos', 'Síndrome de Lambert-Eaton', 'Dermatomiositis y cáncer'] },
  { title: 'Piel, sangre y hueso', items: ['Señales en la piel', 'Trombosis y cáncer oculto', 'Leucocitos o plaquetas altos', 'Dedos en palillo y dolor de huesos'] }
];

export const complicacionesIntro = 'Diecisiete fichas en cinco grupos. La encefalitis autoinmune, la hipercalcemia, las miopatías inflamatorias y las enfermedades ampollosas tienen su propio tema, con más detalle.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se reconoce o a quién se aplica',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Otros estudios',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  pronostico: 'Detalles que cambian el plan',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Una base igual para todos y, después, solo los estudios que el sitio, el sexo y la biopsia justifican.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Estudio' },
  { id: 'clasificacion', label: 'Clasificación' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia y equipo' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Un cáncer que no muestra su origen', color: '#6b4a5a', target: 'definicion' },
  branches: [
    { title: 'Metástasis sin primario', sub: 'Biopsia y tomografía', color: '#4a5a73', target: 'diagnostico', leaves: [
      { title: 'Favorable', sub: 'Tratar como su órgano', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Desfavorable', sub: 'Platino y secuenciación', color: '#8c3a3a', target: 'complicaciones' }
    ] },
    { title: 'Hormonas del tumor', sub: 'Laboratorio alterado', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Sodio bajo', sub: 'Pulmón', color: '#3d5a8c', target: 'complicaciones' },
      { title: 'Calcio alto', sub: 'Escamosos y linfoma', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Potasio bajo y glucosa alta', sub: 'Cushing ectópico', color: '#7a3d2e', target: 'complicaciones' }
    ] },
    { title: 'Anticuerpos y otras señales', sub: 'Nervio, piel, sangre', color: '#5a3d7a', target: 'complicaciones', leaves: [
      { title: 'Neurológico rápido', sub: 'PNS-Care', color: '#5a3d7a', target: 'clasificacion' },
      { title: 'Debilidad y boca seca', sub: 'DELTA-P', color: '#3d5a73', target: 'clasificacion' },
      { title: 'Trombosis sin causa', sub: 'Búsqueda limitada', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 14], laboratorio: [1, 3, 10], no_invasivos: [1, 10, 12], imagen: [1] };
export const clasificacionCite = [1, 10];
export const seguimientoCite = [1, 10];
export const figurasDefinicion = [];
export const figurasClasificacion = ['pns'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const caja = (y, h, t1, t2, color, x = 6, w = 468) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 16}" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 16}" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const celda = (x, y, t, a, b, c, color) => `
  <rect x="${x}" y="${y}" width="230" height="92" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="230" height="5" rx="2" fill="${color}"/>
  <text x="${x + 12}" y="${y + 26}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="${x + 12}" y="${y + 46}" font-size="13.5" fill="var(--ink)">${a}</text>
  <text x="${x + 12}" y="${y + 64}" font-size="13.5" fill="var(--ink)">${b}</text>
  <text x="${x + 12}" y="${y + 82}" font-size="13.5" fill="var(--ink)">${c}</text>`;

export const figuras = {
  'ruta': {
    titulo: 'De la metástasis al tratamiento',
    fuente: 'SEOM-GECOD, actualización 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 326" role="img" aria-labelledby="ru-title ru-desc">
      <title id="ru-title">Ruta del cáncer de primario desconocido</title>
      <desc id="ru-desc">Primero, exploración, laboratorio y tomografía. Después, biopsia con aguja gruesa. Se separan linfoma, tumor germinal, melanoma, sarcoma y neuroendocrino. Si es carcinoma, se busca un subtipo favorable, que se trata como su órgano. Si es desfavorable y el estado funcional es bueno, platino y secuenciación. Si el estado funcional es malo, cuidados de soporte.</desc>
      ${caja(4, 52, '1. Explorar, laboratorio y tomografía', 'Tórax, abdomen y pelvis', AZUL)}
      ${caja(62, 52, '2. Biopsia con aguja gruesa', 'Guardar tejido para secuenciar', AZUL)}
      ${caja(120, 52, '3. Separar lo que tiene su propio tratamiento', 'Linfoma, germinal, melanoma, neuroendocrino', AMBAR)}
      ${caja(178, 52, '4. ¿Es un subtipo favorable? De 10 a 20 %', 'Sí: tratar como el órgano al que se parece', VERDE)}
      <text x="8" y="252" font-size="14" font-weight="700" fill="var(--ink)">5. Si no lo es, decide el estado funcional</text>
      ${caja(262, 56, 'ECOG 0 a 2', 'Platino y secuenciación', AMBAR, 6, 230)}
      ${caja(262, 56, 'ECOG mayor de 2', 'Cuidados de soporte', ROJO, 244, 230)}
    </svg>`
  },
  'queratinas': {
    titulo: 'Citoqueratinas: a qué órgano se parece',
    fuente: 'SEOM-GECOD, actualización 2025 (dibujo propio). Orienta, no demuestra.',
    html: `<svg viewBox="0 0 480 200" role="img" aria-labelledby="qu-title qu-desc">
      <title id="qu-title">Origen probable según CK7 y CK20</title>
      <desc id="qu-desc">CK7 positiva y CK20 negativa: pulmón, mama, tiroides, ovario, endometrio y vía biliar. CK7 negativa y CK20 positiva: colon, recto y células de Merkel. Las dos positivas: páncreas, urotelio, vía biliar y ovario mucinoso. Las dos negativas: próstata, riñón, hígado, escamosos y pulmón de células pequeñas.</desc>
      ${celda(4, 4, 'CK7 + / CK20 -', 'Pulmón, mama, tiroides', 'Ovario, endometrio', 'Páncreas y vía biliar', AZUL)}
      ${celda(246, 4, 'CK7 - / CK20 +', 'Colon y recto', 'Células de Merkel', '', AMBAR)}
      ${celda(4, 104, 'CK7 + / CK20 +', 'Páncreas y vía biliar', 'Urotelio', 'Ovario mucinoso', VERDE)}
      ${celda(246, 104, 'CK7 - / CK20 -', 'Próstata, riñón, hígado', 'Escamosos', 'Pulmón, células pequeñas', ROJO)}
    </svg>`
  },
  'pns': {
    titulo: 'PNS-Care: tres preguntas que suman',
    fuente: 'Graus y colaboradores, 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="pn-title pn-desc">
      <title id="pn-title">Puntuación PNS-Care</title>
      <desc id="pn-desc">Cuadro clínico: alto riesgo 3 puntos, intermedio 2, otro 0. Anticuerpo: alto riesgo 3, intermedio 2, bajo o negativo 0. Cáncer: encontrado y compatible 4, no encontrado con menos de 2 años de seguimiento 1, no encontrado a los 2 años 0. Total de 8 o más, definido; 6 a 7, probable; 4 a 5, posible.</desc>
      ${caja(4, 54, 'Cuadro clínico', 'Alto riesgo 3 · intermedio 2 · otro 0', AZUL)}
      ${caja(64, 54, 'Anticuerpo', 'Alto riesgo 3 · intermedio 2 · bajo o negativo 0', AZUL)}
      ${caja(124, 54, 'Cáncer', 'Compatible 4 · aún no aparece 1 · 2 años sin él 0', AZUL)}
      ${caja(200, 56, '8 o más', 'Definido', ROJO, 6, 148)}
      ${caja(200, 56, '6 a 7', 'Probable', AMBAR, 166, 148)}
      ${caja(200, 56, '4 a 5', 'Posible', VERDE, 326, 148)}
    </svg>`
  }
};
