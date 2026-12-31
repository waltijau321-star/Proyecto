// topics/trasplante-renal/content.js - Trasplante renal para el internista: antes, medicinas, creatinina, infecciones y largo plazo.
//
// Alcance: a quién referir, estudio del candidato, inmunosupresores y sus interacciones, creatinina que sube, rechazo, infecciones
//   frecuentes, diabetes, presión, cáncer, vacunas y embarazo.
//   Fuera, porque tienen su tema: profilaxis de citomegalovirus por órgano y dosis por filtrado, hemodiálisis, enfermedad renal crónica,
//   tuberculosis, hepatitis virales y micosis.
//
// Fuentes: [1] guía británica 2017, [2] KDIGO candidato 2020, [3] consenso BK 2024, [4] rechazo 2023, [5] rechazo crónico 2025,
//   [6] consenso CMV 2025, [7] consenso de diabetes 2024, [8] vacunas 2023, [9] complicaciones quirúrgicas e infecciosas 2025,
//   [10] estenosis arterial 2015, [11] efectos adversos 2023, [12] linfoproliferativo 2024, [13] embarazo 2025, [14] bacteriuria 2023,
//   [15] supervivencia 2022, [16] Pneumocystis y rituximab 2020, [17] interacciones 2021, [18] nirmatrelvir 2025, [19] macrólidos 2019,
//   [20] poliglobulia 2021, [21] función retardada 2018, [22] SGLT2 y GLP-1 2026, [23] infecciones tardías 2022, [24] KDIGO presión 2021.
//
// Avisos de lectura:
//   - BK: [1] reducía la inmunosupresión desde 10,000 copias/mL. El consenso [3], posterior, lo hace desde 1,000 sostenidas. Se usa [3].
//   - Presión: [1] pedía menos de 140/90. [24] pide menos de 130/80. Se usa [24].
//   - Tacrolimus: [1] propone valle de 4 a 8 ng/mL y [11] de 5 a 8. Se dicen como referencia; la meta la fija el centro.
//   - Trasplante anticipado: [2] lo recomienda con filtrado menor de 10 o síntomas. El tema de hemodiálisis habla de valorarlo con menos
//     de 15 a 20: es el momento de la evaluación, no el de la cirugía.
//   - [18] es un estudio retrospectivo pequeño. No sustituye el protocolo del centro.
//   - [23]: solo se usó el resumen.
export const meta = {
  id: 'trasplante-renal',
  titulo: 'Trasplante renal',
  accent: '#7a4a5e'
};

export const definicionText = `<p style="margin:0 0 14px;">Es el mejor tratamiento para la mayoría de las personas con falla renal: vive más quien se trasplanta que quien sigue en lista de espera. <strong>Se refiere pronto</strong>, con filtrado menor de 30, y de preferencia antes de la diálisis.</p>
<p style="margin:0 0 14px;">El paciente trasplantado llega a cualquier consulta. Tres reglas lo protegen. <strong>Una creatinina que sube se estudia hoy.</strong> <strong>La fiebre se toma en serio</strong>, aunque parezca leve. <strong>Ningún fármaco nuevo sin revisar interacciones.</strong></p>
<p style="margin:0;">Nadie suspende ni cambia los inmunosupresores por su cuenta. Se llama al equipo de trasplante el mismo día.</p>`;
export const definicionCite = [1, 2, 15, 17];

export const bibliografia = [
  'Baker RJ, Mark PB, Patel RK, Stevens KK, Palmer N. Renal association clinical practice guideline in post-operative care in the kidney transplant recipient. BMC Nephrol. 2017;18(1):174. doi:10.1186/s12882-017-0553-2',
  'Chadban SJ, Ahn C, Axelrod DA, Foster BJ, Kasiske BL, Kher V, et al. KDIGO Clinical Practice Guideline on the Evaluation and Management of Candidates for Kidney Transplantation. Transplantation. 2020;104(4S1 Suppl 1):S11-S103. doi:10.1097/TP.0000000000003136',
  'Kotton CN, Kamar N, Wojciechowski D, Eder M, Hopfer H, Randhawa P, et al. The Second International Consensus Guidelines on the Management of BK Polyomavirus in Kidney Transplantation. Transplantation. 2024;108(9):1834-1866. doi:10.1097/TP.0000000000004976',
  'Alasfar S, Kodali L, Schinstock CA. Current Therapies in Kidney Transplant Rejection. J Clin Med. 2023;12(15):4927. doi:10.3390/jcm12154927',
  'Diebold M, Mayer KA, Hidalgo L, Kozakowski N, Budde K, Böhmig GA. Chronic Rejection After Kidney Transplantation. Transplantation. 2025;109(4):610-621. doi:10.1097/TP.0000000000005187',
  'Kotton CN, Kumar D, Manuel O, Chou S, Hayden RT, Danziger-Isakov L, et al. The Fourth International Consensus Guidelines on the Management of Cytomegalovirus in Solid Organ Transplantation. Transplantation. 2025;109(7):1066-1110. doi:10.1097/TP.0000000000005374',
  'Sharif A, Chakkera H, de Vries APJ, Eller K, Guthoff M, Haller MC, et al. International consensus on post-transplantation diabetes mellitus. Nephrol Dial Transplant. 2024;39(3):531-549. doi:10.1093/ndt/gfad258',
  'Viganò M, Beretta M, Lepore M, Abete R, Benatti SV, Grassini MV, et al. Vaccination Recommendations in Solid Organ Transplant Adult Candidates and Recipients. Vaccines (Basel). 2023;11(10):1611. doi:10.3390/vaccines11101611',
  'Yamanaka K, Kakuta Y, Nakazawa S, Kobayashi K, Nonomura N, Kageyama S. Surgical and Infectious Complications Following Kidney Transplantation: A Contemporary Review. J Clin Med. 2025;14(10):3307. doi:10.3390/jcm14103307',
  'Chen W, Kayler LK, Zand MS, Muttana R, Chernyak V, DeBoccardo GO. Transplant renal artery stenosis: clinical manifestations, diagnosis and therapy. Clin Kidney J. 2015;8(1):71-78. doi:10.1093/ckj/sfu132',
  'Rostaing L, Jouve T, Terrec F, Malvezzi P, Noble J. Adverse Drug Events after Kidney Transplantation. J Pers Med. 2023;13(12):1706. doi:10.3390/jpm13121706',
  'Dharnidharka VR, Ruzinova MB, Marks LJ. Post-Transplant Lymphoproliferative Disorders. Semin Nephrol. 2024;44(1):151503. doi:10.1016/j.semnephrol.2024.151503',
  'Katz-Greenberg G, Afshar Y, Bonn J, Casale J, Constantinescu S, DeFilippis EM, et al. Pregnancy After Solid Organ Transplantation: Review of the Evidence and Recommendations. Transplantation. 2025;109(9):1483-1494. doi:10.1097/TP.0000000000005341',
  'Gołębiewska JE, Krawczyk B, Wysocka M, Dudziak A, Dębska-Ślizień A. Asymptomatic Bacteriuria in Kidney Transplant Recipients-A Narrative Review. Medicina (Kaunas). 2023;59(2):198. doi:10.3390/medicina59020198',
  'Chaudhry D, Chaudhry A, Peracha J, Sharif A. Survival for waitlisted kidney failure patients receiving transplantation versus remaining on waiting list: systematic review and meta-analysis. BMJ. 2022;376:e068769. doi:10.1136/bmj-2021-068769',
  'Kim YH, Kim JY, Kim DH, Ko Y, Choi JY, Shin S, et al. Pneumocystis pneumonia occurrence and prophylaxis duration in kidney transplant recipients according to perioperative treatment with rituximab. BMC Nephrol. 2020;21(1):93. doi:10.1186/s12882-020-01750-8',
  'Bhagat V, Pandit RA, Ambapurkar S, Sengar M, Kulkarni AP. Drug Interactions between Antimicrobial and Immunosuppressive Agents in Solid Organ Transplant Recipients. Indian J Crit Care Med. 2021;25(1):67-76. doi:10.5005/jp-journals-10071-23439',
  'Yan H, Hu S, Zhang H, Zhou Y, Fu R, Xu P, et al. Optimized tacrolimus dosing strategy in kidney transplant recipients receiving nirmatrelvir-ritonavir for COVID-19. PLoS One. 2025;20(5):e0309875. doi:10.1371/journal.pone.0309875',
  'Jeong R, Quinn RR, Lentine KL, Lloyd A, Ravani P, Hemmelgarn B, et al. Outcomes Following Macrolide Use in Kidney Transplant Recipients. Can J Kidney Health Dis. 2019;6:2054358119830706. doi:10.1177/2054358119830706',
  'Alzoubi B, Kharel A, Machhi R, Aziz F, Swanson KJ, Parajuli S. Post-transplant erythrocytosis after kidney transplantation: A review. World J Transplant. 2021;11(6):220-230. doi:10.5500/wjt.v11.i6.220',
  'Mannon RB. Delayed Graft Function: The AKI of Kidney Transplantation. Nephron. 2018;140(2):94-98. doi:10.1159/000491558',
  'Lee SA, Verhoeff R, Hullekes F, Hansrivijit P, de Bruin RWF, Porte RJ, et al. SGLT2 Inhibitors and GLP-1 Receptor Agonists in Kidney Transplantation: A Systematic Review and Meta-Analysis. Transplantation. 2026;110(1):e217-e228. doi:10.1097/TP.0000000000005496',
  'Agrawal A, Ison MG, Danziger-Isakov L. Long-Term Infectious Complications of Kidney Transplantation. Clin J Am Soc Nephrol. 2022;17(2):286-295. doi:10.2215/CJN.15971020',
  'Kidney Disease: Improving Global Outcomes (KDIGO) Blood Pressure Work Group. KDIGO 2021 Clinical Practice Guideline for the Management of Blood Pressure in Chronic Kidney Disease. Kidney Int. 2021;99(3S):S1-S87.',
  'Vargas-Santos AB, Neogi T. Management of Gout and Hyperuricemia in CKD. Am J Kidney Dis. 2017;70(3):422-439. doi:10.1053/j.ajkd.2017.01.055',
  'Chartwell RX. Colchicine tablets, film coated: prescribing information. DailyMed, National Library of Medicine. Revised October 2023.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Consulta programada',
      tituloB: 'Hoy, con el equipo de trasplante',
      compensada: 'Se siente bien. Creatinina igual a su basal, presión en meta y orina sin proteína. Toma sus medicinas a la misma hora.',
      descompensada: 'Creatinina que sube. Fiebre. Orina menos. Dolor sobre el injerto. Presión que se descontrola. Vómito o diarrea que le impide absorber sus medicinas. Dejó de tomarlas.'
    },
    laboratorio: [
      { prueba: 'Creatinina', utilidad: 'Se compara con su propia basal, no con el valor normal. En cada consulta.' },
      { prueba: 'Nivel de tacrolimus o ciclosporina', utilidad: 'Antes de la dosis de la mañana (valle). También al cambiar un fármaco o si sube la creatinina.' },
      { prueba: 'Proteína o albúmina en orina', utilidad: 'En cada consulta. Si aparece y persiste, se valora biopsia.' },
      { prueba: 'Virus BK en plasma', utilidad: 'Cada mes hasta el mes 9; después, cada 3 meses hasta los 2 años.' },
      { prueba: 'Citomegalovirus en plasma', utilidad: 'Con fiebre, leucopenia o diarrea. Sin profilaxis, cada semana.' },
      { prueba: 'Biometría hemática', utilidad: 'Leucopenia por fármacos o virus. Anemia. Hematocrito alto.' },
      { prueba: 'Anticuerpos contra el donador', utilidad: 'El mismo día de la biopsia por disfunción del injerto.' }
    ],
    no_invasivos: [
      { metodo: 'Tacrolimus, nivel valle', interpretacion: 'Referencia para riesgo bajo o medio. La meta la fija su centro.', cutoff: '4 a 8 ng/mL' },
      { metodo: 'Virus BK en plasma', interpretacion: 'Con dos muestras en 2 a 3 semanas se reduce la inmunosupresión.', cutoff: 'Más de 1,000 copias/mL sostenidas' },
      { metodo: 'Virus BK, una sola muestra', interpretacion: 'Basta una para reducir la inmunosupresión.', cutoff: 'Más de 10,000 copias/mL' },
      { metodo: 'Doppler de la arteria del injerto', interpretacion: 'Sugiere estenosis. Depende de quién lo hace.', cutoff: 'Velocidad de más de 200 cm/s' },
      { metodo: 'Presión en consultorio', interpretacion: 'Meta de KDIGO 2021 en el trasplantado.', cutoff: 'Menos de 130/80 mmHg' }
    ],
    imagen: [
      { modalidad: 'Ecografía del injerto con Doppler', hallazgos: 'Primer estudio si sube la creatinina: obstrucción, colecciones, flujo arterial y venoso.' },
      { modalidad: 'Biopsia del injerto', hallazgos: 'Separa rechazo, virus BK, toxicidad y recurrencia. Dos cilindros, con tinciones C4d y SV40.' },
      { modalidad: 'Tomografía de tórax', hallazgos: 'Útil con fiebre y síntomas respiratorios: los signos pueden ser muy discretos.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'El <strong>tiempo desde el trasplante</strong> ordena casi todo. <strong>Primeras semanas:</strong> cirugía, función retardada e infección del hospital. <strong>Del mes 1 al 12:</strong> rechazo, virus BK, citomegalovirus y otras infecciones oportunistas. <strong>Después:</strong> infecciones de la comunidad, rechazo crónico, corazón y cáncer.',
    escalas: [
      { nombre: '¿Refiero a trasplante? (calculadora disponible)', componentes: 'Filtrado · diálisis · enfermedades que lo impiden o lo aplazan', formula: 'KDIGO 2020.', interpretacion: 'Referir ya, resolver antes o documentar por qué no.' },
      { nombre: 'Creatinina que sube en el trasplantado (calculadora disponible)', componentes: 'Basal · actual · tiempo · datos acompañantes', formula: 'Porcentaje de aumento y causas por tiempo.', interpretacion: 'Qué buscar primero y con qué prisa.' },
      { nombre: 'Interacción con un fármaco nuevo (calculadora disponible)', componentes: 'Inmunosupresor · fármaco que se agrega', formula: 'Guía británica 2017 y revisión de 2021.', interpretacion: 'Sube, baja o suma toxicidad, y qué hacer.' },
      { nombre: 'Virus BK: qué hacer con la carga (calculadora disponible)', componentes: 'Copias en plasma · segunda muestra · biopsia', formula: 'Consenso de 2024.', interpretacion: 'Repetir, vigilar o reducir la inmunosupresión.' },
      { nombre: '¿Puede recibir esta vacuna? (calculadora disponible)', componentes: 'Vacuna · antes o después · meses', formula: 'KDIGO 2020 y revisión de 2023.', interpretacion: 'Aplicar, esperar o evitar.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'A quién referir y cuándo', color: '#7a4a5e',
      definicion: 'Toda persona con filtrado menor de 30 que va hacia la falla renal debe conocer el trasplante. El primer paso es referir, no decidir por ella.',
      epidemiologia: 'En un metaanálisis, el riesgo de morir fue 55 % menor con trasplante que en lista de espera (razón de riesgos 0.45). Son estudios observacionales.',
      criterios_dx: 'Referir de 6 a 12 meses antes de la diálisis prevista. Si ya se dializa: en cuanto esté estable y la falla sea irreversible.',
      tx_medico: 'La mejor opción es un donador vivo antes de iniciar diálisis. KDIGO recomienda operar con filtrado menor de 10, o antes si hay síntomas.',
      dx_diferencial: 'No referir a trasplante de solo riñón: cirrosis descompensada, enfermedad pulmonar grave irreversible, cardiopatía grave sin corrección, demencia progresiva o mieloma sin remisión.',
      criterios_tips: 'No descartar solo por la edad, por la obesidad, por VIH controlado ni por hepatitis C.',
      criterios_trasplante: 'A todos los que cumplen. Si no se refiere, anotar el motivo y explicárselo al paciente.',
      algoritmo: ['Filtrado menor de 30', 'Hablar de trasplante', 'Referir 6 a 12 meses antes', 'Buscar donador vivo', 'Si no: anotar el motivo']
    },
    {
      nombre: 'Estudio del candidato', color: '#3d5a73',
      definicion: 'Busca lo que se puede corregir antes de operar. Varios pendientes los puede resolver el internista mientras llega la cita.',
      criterios_dx: 'Aplazar mientras no se resuelva: infección activa, cáncer activo, angina o insuficiencia cardiaca sin valorar, evento cerebral reciente, consumo de sustancias o abandono del tratamiento.',
      laboratorio: 'VIH, hepatitis B y C, citomegalovirus, Epstein-Barr, varicela y tuberculosis. En México, también Chagas y estrongiloidiasis si vivió en zona de riesgo.',
      imagen: 'Electrocardiograma a todos. Prueba de isquemia si hay alto riesgo coronario o mala capacidad funcional. Ecocardiograma si lleva 2 años o más en diálisis.',
      complementarios: 'Cáncer previo: muchos piden al menos 2 años en remisión; los de mal pronóstico, 5. El de piel no melanoma ya curado no obliga a esperar.',
      tx_medico: 'Dejar el tabaco al menos 1 mes antes. Completar vacunas, sobre todo las vivas. Valorar fragilidad y ofrecer rehabilitación.',
      criterios_tips: 'No colocar un stent coronario a un paciente sin síntomas solo para «prepararlo».',
      algoritmo: ['Corazón', 'Infecciones latentes', 'Cáncer al día', 'Tabaco', 'Vacunas']
    },
    {
      nombre: 'Esquema y niveles', color: '#4b5a8a',
      definicion: 'Lo usual son tres fármacos: tacrolimus, micofenolato y prednisona a dosis baja. El riesgo de rechazo es mayor en los primeros meses, y por eso se empieza más fuerte.',
      criterios_dx: 'Medir el nivel si cambia la dosis, la marca o un fármaco que interactúa, y siempre que la creatinina suba sin explicación.',
      laboratorio: 'Tacrolimus: 3 veces por semana al inicio. La muestra se toma antes de la dosis. Meta habitual de 4 a 8 ng/mL con riesgo bajo o medio. El nivel valle de micofenolato ayuda poco.',
      tx_farmacologico: 'Prednisona de mantenimiento: 5 mg al día o menos. Micofenolato antes que azatioprina, salvo si planea un embarazo. Alternativas al tacrolimus: ciclosporina, everolimus, sirolimus o belatacept.',
      tx_medico: 'Recetar por marca y no cambiarla sin control. Preguntar en cada visita, sin juzgar, si se le olvidan dosis.',
      criterios_tips: 'No tomar la medicina antes de la muestra: el nivel sale falsamente alto.',
      criterios_trasplante: 'Cualquier cambio de dosis lo decide el equipo de trasplante.',
      algoritmo: ['Tacrolimus', 'Micofenolato', 'Prednisona baja', 'Nivel antes de la dosis', 'Misma marca']
    },
    {
      nombre: 'Efectos adversos frecuentes', color: '#8a6a2e',
      definicion: 'Muchos síntomas nuevos del trasplantado vienen de sus medicinas. Reconocerlos evita estudios y también suspensiones peligrosas.',
      clinica: '<strong>Tacrolimus:</strong> temblor, creatinina alta, diabetes, caída del cabello. <strong>Micofenolato:</strong> leucopenia. <strong>Sirolimus o everolimus:</strong> úlceras en la boca y lípidos altos. <strong>Prednisona:</strong> glucosa y peso.',
      criterios_dx: 'Leucopenia: revisar micofenolato, valganciclovir y trimetoprima con sulfametoxazol, y buscar citomegalovirus. Hematocrito de más de 51 %: poliglobulia postrasplante.',
      laboratorio: 'Biometría, creatinina, glucosa, lípidos y nivel del fármaco. En la anemia, pedir hierro: su falta es muy frecuente.',
      tx_farmacologico: 'Poliglobulia: IECA o ARA-II. Gota aguda: prednisona corta. Evitar los AINE. Evitar la colchicina con ciclosporina o tacrolimus: puede dañar el músculo. Con ciclosporina y daño renal o hepático está contraindicada. Leucopenia grave: el equipo ajusta fármacos y puede usar factor estimulante.',
      criterios_uci: 'Con tacrolimus: cefalea, crisis convulsiva o alteración visual (encefalopatía posterior), o anemia con plaquetas bajas (microangiopatía).',
      criterios_tips: 'Nunca dar alopurinol o febuxostat junto con azatioprina: puede causar una falla mortal de la médula.',
      algoritmo: ['Lista completa de fármacos', 'Nivel', 'Biometría', '¿Virus?', 'Llamar antes de suspender']
    },
    {
      nombre: 'Interacciones', color: '#8c2e3a',
      figura: 'interacciones',
      definicion: 'El hígado y el intestino eliminan tacrolimus, ciclosporina, sirolimus y everolimus por la misma vía (CYP3A). Un fármaco nuevo puede causar toxicidad o rechazo en pocos días.',
      criterios_dx: '<strong>Suben el nivel:</strong> claritromicina, eritromicina, azoles, ritonavir, diltiazem y verapamilo. <strong>Lo bajan:</strong> rifampicina, fenitoína y hierba de San Juan.',
      laboratorio: 'Nivel antes de empezar y seguido después: a diario con macrólidos o rifampicina. Repetir al suspender el fármaco, porque el efecto se invierte.',
      tx_farmacologico: 'Neumonía atípica: preferir azitromicina. Voriconazol o posaconazol: el equipo baja el tacrolimus a cerca de un tercio. Rifampicina: evitarla; si no hay opción, puede requerir el doble o más.',
      epidemiologia: 'En 293 trasplantados, 10 % de quienes recibieron claritromicina o eritromicina se hospitalizó en 30 días, contra 3 % con azitromicina. El desenlace combinado con daño renal y muerte no difirió.',
      complementarios: '<strong>Nirmatrelvir con ritonavir:</strong> en un estudio se suspendió el tacrolimus 12 horas antes y se reinició poco a poco 48 horas después de terminar. Solo con el equipo de trasplante.',
      dx_diferencial: 'Suman daño renal sin mover el nivel: AINE, aminoglucósidos, anfotericina B y trimetoprima con sulfametoxazol en dosis alta.',
      criterios_tips: 'No recetar y citar en un mes. Si no se puede medir el nivel, elegir otro fármaco.',
      algoritmo: ['¿Fármaco nuevo?', 'Revisar interacción', 'Buscar alternativa', 'Llamar y ajustar', 'Medir nivel']
    },
    {
      nombre: 'Creatinina que sube: abordaje', color: '#8c2e3a',
      figura: 'creatinina',
      definicion: 'El rechazo puede no doler ni dar fiebre. A menudo, la única pista es la creatinina.',
      criterios_dx: 'Comparar con su basal. Repetir pronto y estudiar en paralelo: volumen, nivel del fármaco, orina, virus BK y ecografía con Doppler.',
      laboratorio: 'Creatinina, potasio, nivel valle, examen y cultivo de orina, proteína en orina, virus BK y citomegalovirus. Anticuerpos contra el donador si se hace biopsia.',
      imagen: 'Ecografía con Doppler desde el inicio: obstrucción y problemas de la arteria o la vena se corrigen de otra forma.',
      tx_medico: 'Preguntar por diarrea, vómito, dosis olvidadas, AINE y fármacos nuevos. Reponer volumen si le falta.',
      tx_intervencionista: 'Biopsia si persiste sin explicación. También con proteinuria nueva y sostenida: albúmina de más de 300 mg/g, aproximadamente.',
      criterios_uci: 'Deja de orinar de golpe, dolor intenso sobre el injerto, potasio alto o edema pulmonar.',
      criterios_tips: 'No dar esteroides «por si es rechazo» sin hablar con el centro. Si es virus BK, empeora.',
      criterios_trasplante: 'Al centro de trasplante, el mismo día.',
      algoritmo: ['Comparar con la basal', 'Volumen y fármacos', 'Nivel y virus BK', 'Doppler', 'Biopsia']
    },
    {
      nombre: 'Rechazo agudo', color: '#8c2e3a',
      definicion: 'El sistema inmune ataca al injerto. Puede ser por linfocitos T, por anticuerpos o por los dos.',
      epidemiologia: 'En el primer año, la mayoría es por linfocitos T. Los episodios tardíos obligan a preguntar por dosis olvidadas.',
      clinica: 'A menudo solo sube la creatinina. Puede haber menos orina, dolor sobre el injerto, fiebre o hematuria.',
      criterios_dx: 'Biopsia antes de tratar, si no retrasa mucho el tratamiento. Por anticuerpos: daño en los capilares, C4d o anticuerpos contra el donador.',
      laboratorio: 'Nivel del inmunosupresor, anticuerpos contra el donador y virus BK, junto con la biopsia.',
      tx_farmacologico: 'Por linfocitos T: metilprednisolona de 3 a 5 mg/kg al día por vena, de 3 a 6 días. Si no responde o es grave: globulina antitimocito.',
      tx_medico: 'Por anticuerpos: el centro combina recambio plasmático, inmunoglobulina y otros. La evidencia es limitada. Después se refuerza el esquema de base.',
      criterios_tips: 'No esperar a que duela. No olvidar reiniciar la profilaxis de infecciones tras un tratamiento fuerte.',
      criterios_trasplante: 'Hospital con equipo de trasplante, el mismo día.',
      algoritmo: ['Sospechar', 'Descartar BK y obstrucción', 'Biopsia', 'Pulsos de esteroide', 'Reforzar el esquema']
    },
    {
      nombre: 'Rechazo crónico y toxicidad tardía', color: '#5b6b7a',
      definicion: 'El injerto pierde función en meses o años. Dos causas se tratan al revés: el rechazo por anticuerpos pide más inmunosupresión; la toxicidad del tacrolimus, menos.',
      epidemiologia: 'La lesión por tacrolimus o ciclosporina se vio en 97 % de las biopsias a 10 años, en una serie de trasplante de riñón y páncreas.',
      clinica: 'Creatinina que sube despacio, proteína en orina y presión más difícil. El paciente se siente bien.',
      criterios_dx: 'Biopsia. No se puede distinguir solo con la creatinina ni con el nivel del fármaco.',
      laboratorio: 'Proteína en orina y anticuerpos contra el donador, junto con la biopsia.',
      tx_medico: 'Rechazo crónico: optimizar el esquema y asegurar que lo toma. Ningún fármaco adicional ha demostrado beneficio firme. Además, todo el cuidado de la enfermedad renal crónica.',
      criterios_tips: 'No subir ni bajar el tacrolimus a ciegas. No olvidar al paciente: también necesita plan de diálisis o de otro trasplante.',
      criterios_trasplante: 'Al centro de trasplante, sin esperar a la siguiente cita anual. Plan de reemplazo renal con tiempo.',
      algoritmo: ['Creatinina lenta al alza', 'Proteína en orina', 'Biopsia', 'Asegurar la toma', 'Plan a futuro']
    },
    {
      nombre: 'Primeras semanas: función retardada y cirugía', color: '#35607a',
      definicion: 'Función retardada: necesita diálisis en la primera semana. Suele ser daño por falta de riego y mejora con los días, pero puede ocultar un rechazo.',
      epidemiologia: 'Función retardada: cerca de 31 % en Estados Unidos. Estenosis del uréter: casi 4 %, casi toda en el primer año. Fuga de orina: cerca de 3 %, antes de 3 meses.',
      clinica: 'Fuga: líquido por la herida, dolor y poca orina. Linfocele: masa o edema de la pierna, hacia el primer mes. Trombosis: la orina se detiene de golpe.',
      criterios_dx: 'Líquido con creatinina mucho más alta que en sangre: es orina. Si es parecida: linfa. Riñón dilatado: obstrucción del uréter.',
      laboratorio: 'Creatinina del líquido del drenaje o de la colección, y creatinina en sangre el mismo día.',
      imagen: 'Ecografía con Doppler ante cualquier caída de la orina.',
      tx_intervencionista: 'Uréter estrecho: nefrostomía o catéter, dilatación o cirugía. Linfocele: drenar solo si da síntomas u obstruye. Biopsia cada 7 a 10 días mientras dure la función retardada.',
      criterios_uci: 'Anuria súbita: Doppler y cirugía de inmediato. Una trombosis no puede esperar a mañana.',
      algoritmo: ['Doppler ya', '¿Hay flujo?', '¿Está dilatado?', '¿Hay colección?', 'Biopsia si persiste']
    },
    {
      nombre: 'Estenosis de la arteria del injerto', color: '#7a4a2e',
      definicion: 'La arteria del riñón nuevo se estrecha. Es una causa corregible de presión difícil y de pérdida de función.',
      epidemiologia: 'Suele aparecer entre 3 meses y 2 años después, sobre todo en los primeros 6 meses.',
      clinica: 'Presión que empeora o no cede, edema y creatinina alta sin rechazo. Puede debutar con edema pulmonar súbito.',
      criterios_dx: 'Doppler con velocidad de más de 200 cm/s. Lo confirma la angiografía.',
      imagen: 'Doppler primero. Angiotomografía o angiorresonancia si queda duda.',
      tx_intervencionista: 'Angioplastia, por lo general con stent. No hay ensayos que la comparen con medicinas solas.',
      tx_medico: 'Si la creatinina sube tras iniciar un IECA o ARA-II, pensar en esta causa.',
      criterios_tips: 'No aceptar «presión difícil» sin haber visto la arteria del injerto.',
      algoritmo: ['Presión difícil', 'Doppler', 'Angiografía', 'Angioplastia', 'Vigilar recaída']
    },
    {
      nombre: 'Fiebre en el trasplantado', color: '#8c5a2e',
      definicion: 'Los signos se apagan con los inmunosupresores. Una fiebre leve puede ser una infección grave.',
      epidemiologia: 'Primer mes: infecciones del hospital. Hasta el mes 12: oportunistas. Después de 6 a 12 meses: las de la comunidad.',
      criterios_dx: 'Tres preguntas: cuánto hace del trasplante, si le subieron la inmunosupresión hace poco y qué profilaxis dejó de tomar.',
      imagen: 'Tórax siempre, con tomografía si hay síntomas y la placa es normal. Ecografía del injerto.',
      tx_medico: 'Hemocultivos, orina, biometría, creatinina, citomegalovirus y virus respiratorios. Agregar tuberculosis y hongos según su zona. Si hay sepsis, el antibiótico no espera a los resultados.',
      tx_farmacologico: 'Elegir el antibiótico por el sitio probable, y revisar dos cosas: si interactúa con el inmunosupresor y si daña el riñón. Ajustar la dosis al filtrado.',
      dx_diferencial: 'También dan fiebre el rechazo, el linfoma y algunos fármacos: sirolimus puede inflamar el pulmón.',
      criterios_uci: 'Presión baja, falta de aire, confusión o neutropenia.',
      criterios_tips: 'No suspender todos los inmunosupresores en urgencias. Reducirlos se decide con el centro. No cortar de golpe la prednisona.',
      criterios_trasplante: 'Al centro de trasplante, desde el primer contacto.',
      algoritmo: ['Tomar en serio', 'Tiempo del trasplante', 'Cultivos y virus', 'Antibiótico si hay sepsis', 'Llamar al centro']
    },
    {
      nombre: 'Citomegalovirus', color: '#4f3d7a',
      definicion: 'La infección viral oportunista clásica. El mayor riesgo: donador positivo y receptor negativo.',
      clinica: 'Fiebre, malestar y leucopenia. Diarrea o sangrado digestivo si afecta el intestino. Suele aparecer al terminar la profilaxis.',
      criterios_dx: 'Síntomas más virus en plasma por PCR. En la enfermedad digestiva, la carga puede ser baja o negativa: se necesita endoscopia con biopsia.',
      laboratorio: 'Carga viral en plasma, siempre en el mismo laboratorio. Biometría y creatinina para ajustar la dosis.',
      tx_farmacologico: 'Leve o moderado: valganciclovir 900 mg cada 12 horas. Grave: ganciclovir 5 mg/kg cada 12 horas por vena. Ajustar al filtrado. Al menos 2 semanas y hasta que el virus deje de cuantificarse.',
      complementarios: 'Prevención en riñón, donador positivo y receptor negativo: 6 meses de valganciclovir. Receptor positivo: 3 meses. La alternativa es vigilar cada semana y tratar pronto.',
      criterios_tips: 'No bajar la dosis de valganciclovir solo por leucopenia: favorece resistencia. Revisar antes el micofenolato y los demás fármacos.',
      criterios_trasplante: 'Infectología si la carga no baja tras 2 semanas de dosis correcta. El detalle está en el tema Citomegalovirus y toxoplasmosis.',
      algoritmo: ['Fiebre y leucopenia', 'PCR en plasma', 'Dosis según filtrado', 'Carga cada semana', 'Tratar hasta controlar']
    },
    {
      nombre: 'Virus BK', color: '#2f6f73',
      figura: 'bk',
      definicion: 'Virus que vive dormido en el riñón. Con mucha inmunosupresión despierta y destruye el injerto en silencio.',
      factores_riesgo: ['Rechazo tratado', 'Globulina antitimocito', 'Más esteroide acumulado', 'Catéter ureteral'],
      clinica: 'Sin síntomas. Se encuentra por búsqueda programada o porque sube la creatinina.',
      criterios_dx: 'Probable: más de 1,000 copias/mL por más de 2 semanas. Presunta: más de 10,000. Segura: biopsia con tinción positiva.',
      laboratorio: 'Plasma cada mes hasta el mes 9 y luego cada 3 meses hasta los 2 años. Si es positivo, cada 2 a 4 semanas.',
      tx_medico: 'El tratamiento es reducir la inmunosupresión. Dos caminos: bajar primero el micofenolato a la mitad, o bajar primero el tacrolimus de 25 a 50 %. Revalorar a las 4 semanas.',
      tx_farmacologico: 'Ningún antiviral ha funcionado. El consenso recomienda no usar quinolonas, leflunomida ni cidofovir.',
      dx_diferencial: 'En la biopsia se parece al rechazo, pero el tratamiento es el contrario. Por eso se pide la tinción SV40.',
      criterios_trasplante: 'Todo paciente con más de 1,000 copias/mL.',
      algoritmo: ['Buscar cada mes', '1,000: repetir', 'Sostenida: reducir', '10,000: reducir ya', 'Vigilar cada 2 a 4 semanas']
    },
    {
      nombre: 'Infección urinaria', color: '#8a6a2e',
      definicion: 'La infección bacteriana más común. El injerto no tiene nervios: una pielonefritis puede no doler.',
      epidemiologia: 'Afecta a cerca de 1 de cada 3 trasplantados. La mayoría de las tempranas se relaciona con el catéter ureteral.',
      factores_riesgo: ['Mujer', 'Mayor edad', 'Catéter ureteral', 'Reflujo hacia el injerto', 'Vejiga que no vacía bien'],
      clinica: 'Fiebre o creatinina que sube, sin ardor. Dolor sobre el injerto, si acaso.',
      criterios_dx: 'Síntomas o fiebre más urocultivo. Recurrente: 2 en 6 meses o 3 en un año.',
      laboratorio: 'Urocultivo siempre antes del antibiótico. Son frecuentes las bacterias resistentes: revisar cultivos previos.',
      imagen: 'Ecografía del injerto si hay fiebre, creatinina alta o recurrencia. En la recurrente, buscar reflujo y vaciado incompleto.',
      tx_farmacologico: 'Según el cultivo y la función del injerto. Revisar interacciones y evitar aminoglucósidos si hay otra opción.',
      criterios_tips: 'Pasado el primer mes, no buscar ni tratar bacterias en orina si no hay síntomas: no hay beneficio demostrado.',
      algoritmo: ['¿Síntomas o fiebre?', 'Cultivo', 'Antibiótico seguro', 'Ecografía', 'Recurrente: urología']
    },
    {
      nombre: 'Pneumocystis y profilaxis', color: '#3f6b52',
      definicion: 'Los primeros meses se cubren con profilaxis. Muchas infecciones aparecen justo cuando se suspende.',
      factores_riesgo: ['Rechazo tratado', 'Rituximab', 'Infección por citomegalovirus', 'Sin profilaxis'],
      clinica: 'Tos seca, falta de aire con el esfuerzo y oxígeno que baja al caminar.',
      criterios_dx: 'Encontrar el germen en esputo inducido o lavado bronquial, por microscopia o PCR.',
      tx_farmacologico: 'Prevención: trimetoprima con sulfametoxazol 80/400 mg al día, de 3 a 6 meses. Tras rituximab, 12 meses puede ser mejor. Tratamiento: 15 a 20 mg/kg al día de trimetoprima, de 14 a 21 días.',
      complementarios: 'La misma profilaxis reduce infecciones urinarias. Con antecedente de tuberculosis latente, en casos elegidos: isoniazida con piridoxina 6 meses.',
      criterios_uci: 'Oxígeno bajo en reposo.',
      criterios_tips: 'En dosis alta puede subir creatinina y potasio, y bajar leucocitos: vigilar a diario al inicio.',
      algoritmo: ['Profilaxis 3 a 6 meses', 'Más tiempo con rituximab', 'Tos y oxígeno bajo', 'Lavado bronquial', 'Tratar 14 a 21 días']
    },
    {
      nombre: 'Diabetes, presión y lípidos', color: '#5a6b2f',
      definicion: 'El trasplante no quita el riesgo del corazón, y los inmunosupresores lo aumentan. Aquí es donde más aporta el internista.',
      factores_riesgo: ['Más de 40 años', 'Obesidad', 'Prediabetes', 'Hepatitis C', 'Prednisona y tacrolimus', 'Magnesio bajo'],
      criterios_dx: 'Diabetes postrasplante: se confirma con el paciente estable y con curva de tolerancia. La hemoglobina glucosilada sola deja escapar casos.',
      laboratorio: 'Glucosa en cada visita. Lípidos cada año. Presión en cada visita, con meta menor de 130/80 mmHg.',
      tx_farmacologico: '<strong>Glucosa:</strong> insulina en el posoperatorio; después, iSGLT2 o agonista de GLP-1. <strong>Presión:</strong> amlodipino o ARA-II. <strong>Lípidos:</strong> estatina; pravastatina o fluvastatina interactúan menos.',
      complementarios: 'iSGLT2: iniciar con el injerto estable. Suspender si hay ayuno o enfermedad aguda. Evitar si hay sepsis urinaria o infección genital grave.',
      criterios_tips: 'No usar simvastatina de 40 mg o más con ciclosporina. No elegir diltiazem o verapamilo sin ajustar el tacrolimus. No cambiar el inmunosupresor solo por la diabetes.',
      algoritmo: ['Glucosa y curva', 'Presión menor de 130/80', 'Estatina', 'Dejar el tabaco', 'Ejercicio y peso']
    },
    {
      nombre: 'Cáncer: piel y linfoma', color: '#5b4636',
      definicion: 'La inmunosupresión favorece los tumores, sobre todo los que dependen de un virus o del sol.',
      epidemiologia: 'Riesgo más de 5 veces mayor de cáncer de piel no melanoma, labio, riñón, linfoma y sarcoma de Kaposi. Linfoma o similar: 3.3 % de los adultos a 25 años.',
      clinica: 'Lesión de piel que no cierra. Fiebre, pérdida de peso, ganglios, anemia sin causa o diarrea: pensar en linfoma.',
      criterios_dx: 'Biopsia. La carga de Epstein-Barr orienta, pero no confirma: hasta 40 % de estos linfomas son negativos al virus.',
      laboratorio: 'Epstein-Barr en plasma cada mes por 6 meses, y luego cada 3 hasta el año, si el donador era positivo y el receptor negativo.',
      tx_farmacologico: 'Linfoma: primero reducir la inmunosupresión, con respuesta en 43 a 63 %. Si no basta y es CD20 positivo: rituximab.',
      tx_medico: 'Protector solar de 50 o más, ropa y sombrero. Piel: revisión 2 veces al año los primeros 5 años y luego cada año. Cuello uterino, mama y colon: como en la población general.',
      criterios_tips: 'No atribuir a «los medicamentos» una pérdida de peso o una anemia nuevas.',
      criterios_trasplante: 'Dermatología ante toda lesión sospechosa. Hematología y trasplante, juntos, si se sospecha linfoma.',
      algoritmo: ['Protector solar', 'Revisar la piel', 'Palpar ganglios', 'Biopsia pronto', 'Reducir inmunosupresión']
    },
    {
      nombre: 'Vacunas', color: '#2f6f73',
      definicion: 'Se vacuna antes del trasplante, porque después responden menos. Después, solo vacunas sin virus vivos.',
      criterios_dx: 'Vivas (triple viral, varicela, fiebre amarilla): solo antes, y al menos 4 semanas antes de operar.',
      laboratorio: 'Anticuerpos contra hepatitis B cada año. Refuerzo si bajan de 10 mUI/mL.',
      tx_farmacologico: 'Después: influenza cada año, neumococo, hepatitis B, zóster recombinante y COVID-19. Esperar de 3 a 6 meses; la de influenza se puede poner desde el primer mes.',
      complementarios: 'Vacunar a quienes viven con él, incluida la varicela en niños si el paciente no es inmune.',
      criterios_tips: 'No retrasar una vacuna inactivada por miedo al rechazo: no se ha demostrado esa relación. No retrasar el trasplante por un esquema incompleto de vacunas inactivadas.',
      algoritmo: ['Antes: vivas, 4 semanas', 'Después: solo inactivadas', 'Influenza cada año', 'Hepatitis B: medir', 'Familia vacunada']
    },
    {
      nombre: 'Embarazo y anticoncepción', color: '#8a4a6a',
      definicion: 'La fertilidad vuelve pronto. El embarazo es posible, pero de alto riesgo, y se planea.',
      epidemiologia: 'En el registro internacional de trasplante renal: preeclampsia en 30 %, rechazo en cerca de 3 %. El nacimiento ocurre en promedio entre las semanas 34 y 37.',
      criterios_dx: 'Momento adecuado: al menos 1 año después, función estable, sin proteinuria importante y con dosis de mantenimiento.',
      laboratorio: 'Función del injerto cada mes, cada 2 semanas desde la semana 18, aproximadamente, y cada semana hacia el final. Medir también el nivel del inmunosupresor.',
      tx_farmacologico: 'Suspender el micofenolato al menos 6 semanas antes de concebir y sustituirlo, por lo general con azatioprina. Suspender IECA, ARA-II, sirolimus y everolimus. Aspirina en dosis baja desde la semana 12.',
      tx_medico: 'Preguntar en cada visita por planes de embarazo y anticoncepción. En varones, sirolimus y everolimus bajan el conteo de espermas.',
      criterios_uci: 'Embarazo con micofenolato: llamar hoy al centro. No suspenderlo sin reemplazo.',
      criterios_tips: 'No prohibir la lactancia de entrada: con tacrolimus suele ser posible.',
      criterios_trasplante: 'Trasplante y medicina materno-fetal, antes de concebir.',
      algoritmo: ['Anticoncepción segura', 'Esperar 1 año', 'Cambiar micofenolato', 'Aspirina', 'Vigilancia conjunta']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Lista breve para cuando un trasplantado se interna por cualquier motivo. La mayoría de los errores ocurre con sus medicinas.',
    parametros: [
      'Fecha del trasplante, tipo de donador y creatinina basal',
      'Lista exacta de inmunosupresores: marca, dosis y hora',
      'Llamada al centro de trasplante el primer día',
      'Si no puede tomar por la boca: preguntar hoy cómo se reemplazan',
      'Nivel de tacrolimus antes de la dosis, y tras cada fármaco nuevo',
      'Creatinina, potasio y orina diarios',
      'Cada antibiótico: ¿interactúa?, ¿daña el riñón?, ¿dosis para su filtrado?',
      'Al alta: cita, próximo nivel y qué fármaco se suspendió'
    ],
    criterios_uci_general: 'Anuria súbita. Fiebre con presión baja. Falta de aire. Crisis convulsiva. Potasio alto con cambios en el electrocardiograma.',
    criterios_tips_general: 'No omitir dosis por ayuno o por olvido en la hoja de indicaciones. No dar AINE. No usar claritromicina. No suspender todo por una infección sin hablar con el centro.',
    criterios_trasplante_general: 'Hoy: creatinina que sube, fiebre, vómito que impide tomar las medicinas o un fármaco nuevo que interactúa. En la semana: más de 1,000 copias de virus BK, proteína nueva en orina o deseo de embarazo.',
    prevencion: '<strong>Olvidos:</strong> horarios fijos y preguntar sin regañar. <strong>Infección:</strong> profilaxis completa y vacunas. <strong>Piel:</strong> protector solar diario. <strong>Corazón:</strong> presión, glucosa, estatina y dejar el tabaco.'
  }
};

export const compCites = {
  'A quién referir y cuándo': { definicion: [2], epidemiologia: [15], criterios_dx: [2], tx_medico: [2], dx_diferencial: [2], criterios_tips: [2], criterios_trasplante: [2] },
  'Estudio del candidato': { criterios_dx: [2], laboratorio: [2], imagen: [2], complementarios: [2], tx_medico: [2], criterios_tips: [2] },
  'Esquema y niveles': { definicion: [1, 11], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], tx_medico: [1] },
  // [25] Caja 4, trasplantado: "Colchicine should be avoided in combination with cyclosporine and tacrolimus
  // due to an increased risk of colchicine myotoxicity". [26] apartado 4: contraindicada con inhibidores de
  // la glucoproteína P (la tabla 1 nombra la ciclosporina) si hay daño renal o hepático.
  'Efectos adversos frecuentes': { clinica: [1, 11], criterios_dx: [11, 20], laboratorio: [11], tx_farmacologico: [1, 11, 20, 25, 26], criterios_uci: [1], criterios_tips: [1] },
  'Interacciones': { definicion: [17], criterios_dx: [1, 17], laboratorio: [1, 17], tx_farmacologico: [17, 19], epidemiologia: [19], complementarios: [18], dx_diferencial: [1, 17] },
  'Creatinina que sube: abordaje': { criterios_dx: [1, 3], laboratorio: [1, 3], imagen: [9, 10], tx_intervencionista: [1], criterios_tips: [1, 3] },
  'Rechazo agudo': { definicion: [4], epidemiologia: [4], clinica: [4], criterios_dx: [1, 4], laboratorio: [1, 4], tx_farmacologico: [4], tx_medico: [1, 4], criterios_tips: [1] },
  'Rechazo crónico y toxicidad tardía': { definicion: [1, 5], epidemiologia: [11], criterios_dx: [1, 5], laboratorio: [1, 5], tx_medico: [1, 5], criterios_trasplante: [1] },
  'Primeras semanas: función retardada y cirugía': { definicion: [21], epidemiologia: [9, 21], clinica: [9], criterios_dx: [9], laboratorio: [9], imagen: [9], tx_intervencionista: [1, 9], criterios_uci: [9] },
  'Estenosis de la arteria del injerto': { definicion: [10], epidemiologia: [10], clinica: [10], criterios_dx: [10], imagen: [10], tx_intervencionista: [10], criterios_tips: [1] },
  'Fiebre en el trasplantado': { definicion: [17], epidemiologia: [23], criterios_dx: [17, 23], tx_farmacologico: [17], dx_diferencial: [4, 12, 17] },
  'Citomegalovirus': { definicion: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], tx_farmacologico: [6], complementarios: [6], criterios_tips: [6], criterios_trasplante: [6] },
  'Virus BK': { definicion: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3], dx_diferencial: [1, 3], criterios_trasplante: [3] },
  'Infección urinaria': { definicion: [9, 14], epidemiologia: [9], factores_riesgo: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], imagen: [9], tx_farmacologico: [9, 17], criterios_tips: [14] },
  'Pneumocystis y profilaxis': { factores_riesgo: [16], criterios_dx: [1], tx_farmacologico: [1, 16], complementarios: [1], criterios_tips: [17] },
  'Diabetes, presión y lípidos': { definicion: [1], factores_riesgo: [11], criterios_dx: [1, 7], laboratorio: [1, 24], tx_farmacologico: [1, 7, 22, 24], complementarios: [7], criterios_tips: [1, 7, 17] },
  'Cáncer: piel y linfoma': { definicion: [1], epidemiologia: [1, 12], clinica: [12], criterios_dx: [12], laboratorio: [1], tx_farmacologico: [1, 12], tx_medico: [1] },
  'Vacunas': { definicion: [1, 8], criterios_dx: [1, 2], laboratorio: [1, 8], tx_farmacologico: [1, 8], complementarios: [1], criterios_tips: [1, 2, 8] },
  'Embarazo y anticoncepción': { epidemiologia: [13], criterios_dx: [1, 13], laboratorio: [13], tx_farmacologico: [1, 13], tx_medico: [1, 13], criterios_tips: [13], criterios_trasplante: [1, 13] }
};

export const estigmasTitulo = 'Lo que te dicen en consulta';
export const estigmas = [
  { s: '«Me dieron claritromicina y ahora me tiemblan las manos»', p: 'Tacrolimus alto', desc: 'Suspender el macrólido, medir nivel y creatinina hoy.' },
  { s: '«Me siento bien, solo salió la creatinina un poco alta»', p: 'Rechazo o virus BK', desc: 'Se estudia hoy, aunque no duela.' },
  { s: '«Desde la semana pasada casi no orinó»', p: 'Obstrucción, trombosis o rechazo', desc: 'Doppler hoy mismo.' },
  { s: '«Tengo diarrea y febrícula, y terminé una pastilla hace un mes»', p: 'Citomegalovirus al acabar la profilaxis', desc: 'PCR en plasma y biometría.' },
  { s: '«Tomo hierba de San Juan para el ánimo»', p: 'Tacrolimus bajo y riesgo de rechazo', desc: 'Suspenderla, medir el nivel y tratar la depresión.' },
  { s: '«Me salió una costra en la oreja que no sana»', p: 'Cáncer de piel', desc: 'Dermatología y biopsia.' }
];

export const escalaRefs = {
  '¿Refiero a trasplante? (calculadora disponible)': [2],
  'Creatinina que sube en el trasplantado (calculadora disponible)': [1, 3, 9, 10],
  'Interacción con un fármaco nuevo (calculadora disponible)': [1, 17, 18, 19],
  'Virus BK: qué hacer con la carga (calculadora disponible)': [3],
  '¿Puede recibir esta vacuna? (calculadora disponible)': [1, 2, 8]
};
export const escalaCalc = {
  '¿Refiero a trasplante? (calculadora disponible)': 'txrReferir',
  'Creatinina que sube en el trasplantado (calculadora disponible)': 'txrCreatinina',
  'Interacción con un fármaco nuevo (calculadora disponible)': 'txrInteraccion',
  'Virus BK: qué hacer con la carga (calculadora disponible)': 'txrBk',
  '¿Puede recibir esta vacuna? (calculadora disponible)': 'txrVacuna'
};
export const compGroups = [
  { title: 'Antes del trasplante', items: ['A quién referir y cuándo', 'Estudio del candidato'] },
  { title: 'Sus medicinas', items: ['Esquema y niveles', 'Efectos adversos frecuentes', 'Interacciones'] },
  { title: 'Creatinina que sube', items: ['Creatinina que sube: abordaje', 'Rechazo agudo', 'Rechazo crónico y toxicidad tardía', 'Primeras semanas: función retardada y cirugía', 'Estenosis de la arteria del injerto'] },
  { title: 'Infecciones', items: ['Fiebre en el trasplantado', 'Citomegalovirus', 'Virus BK', 'Infección urinaria', 'Pneumocystis y profilaxis'] },
  { title: 'A largo plazo', items: ['Diabetes, presión y lípidos', 'Cáncer: piel y linfoma', 'Vacunas', 'Embarazo y anticoncepción'] }
];

export const complicacionesIntro = 'Diecinueve fichas en cinco grupos. Si solo hay tiempo para tres: creatinina que sube, interacciones y fiebre.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Otras medidas',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  seguimiento_ambulatorio: 'Seguimiento',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};
export const diagnosticoIntro = 'En todo trasplantado: comparar la creatinina con su basal, medir el nivel del inmunosupresor y preguntar qué fármaco nuevo toma.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Clasificación' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const arbol = {
  root: { title: 'Trasplante renal', color: '#7a4a5e', target: 'definicion' },
  branches: [
    { title: 'Antes', sub: 'Filtrado menor de 30', color: '#3d5a73', target: 'complicaciones', leaves: [
      { title: 'Referir', sub: '6 a 12 meses antes', color: '#3d5a73', target: 'complicaciones' },
      { title: 'Vacunas vivas', sub: 'Solo antes', color: '#2f6f73', target: 'complicaciones' }
    ] },
    { title: 'Creatinina que sube', sub: 'Se estudia hoy', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Nivel y Doppler', sub: 'Fármaco, uréter, arteria', color: '#8a6a2e', target: 'diagnostico' },
      { title: 'Biopsia', sub: 'Rechazo o virus BK', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Largo plazo', sub: 'Infección, corazón y cáncer', color: '#5a6b2f', target: 'seguimiento', leaves: [
      { title: 'Fármaco nuevo', sub: 'Revisar interacción', color: '#8c2e3a', target: 'clasificacion' },
      { title: 'Piel y presión', sub: 'En cada visita', color: '#5a6b2f', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 4], laboratorio: [1, 3, 6, 11], no_invasivos: [1, 3, 10, 24], imagen: [1, 9, 10] };
export const clasificacionCite = [1, 9, 23];
export const seguimientoCite = [1, 3, 17];
export const figurasDefinicion = ['tiempo'];
export const figurasClasificacion = ['creatinina'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', TURQ = '#2f6f73';
export const figuras = {
  'tiempo': {
    titulo: 'Qué infección esperar según el tiempo',
    fuente: 'Revisiones de 2022 y 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="txr-t-t txr-t-d">
      <title id="txr-t-t">Qué infección esperar según el tiempo</title>
      <desc id="txr-t-d">Primer mes: herida, orina, catéter y neumonía del hospital. Meses 1 a 12: citomegalovirus, virus BK, Pneumocystis y tuberculosis. Más de 12 meses: neumonía, orina, influenza y otras de la comunidad.</desc>
      ${[[6, 'Mes 1', 'Del hospital', ROJO, ['Herida', 'Orina', 'Catéter', 'Neumonía']], [166, 'Meses 1 a 12', 'Oportunistas', AMBAR, ['Citomegalovirus', 'Virus BK', 'Pneumocystis', 'Tuberculosis']], [326, 'Después', 'De la comunidad', VERDE, ['Neumonía', 'Orina', 'Influenza', 'Zóster']]].map(([x, t, s, c, xs]) => `
      <rect x="${x}" y="8" width="148" height="196" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 74}" y="36" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      <text x="${x + 74}" y="60" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">${s}</text>
      ${xs.map((q, i) => `<text x="${x + 74}" y="${94 + i * 27}" font-size="15" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`).join('')}
      <text x="240" y="230" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">Si se trata un rechazo, el reloj vuelve a empezar</text>
      <text x="240" y="252" font-size="14" fill="var(--ink-dim)" text-anchor="middle">También al suspender la profilaxis</text>
    </svg>`
  },
  'interacciones': {
    titulo: 'Qué le hace un fármaco nuevo al tacrolimus',
    fuente: 'Revisión de 2021 y guía británica 2017 (dibujo propio).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="txr-i-t txr-i-d">
      <title id="txr-i-t">Qué le hace un fármaco nuevo al tacrolimus</title>
      <desc id="txr-i-d">Suben el nivel y dan toxicidad: claritromicina, azoles, ritonavir, diltiazem y verapamilo. Bajan el nivel y dan rechazo: rifampicina, fenitoína y hierba de San Juan. Dañan el riñón sin mover el nivel: antiinflamatorios, aminoglucósidos y anfotericina B.</desc>
      ${[[6, 'Sube', 'Toxicidad', ROJO, ['Claritromicina', 'Azoles', 'Ritonavir', 'Diltiazem', 'Verapamilo'], 'M80 74 L80 48 M70 58 L80 46 L90 58'], [166, 'Baja', 'Rechazo', AZUL, ['Rifampicina', 'Fenitoína', 'Hierba de', 'San Juan'], 'M240 46 L240 72 M230 62 L240 74 L250 62'], [326, 'Se suma', 'Daño renal', AMBAR, ['AINE', 'Amikacina', 'Gentamicina', 'Anfotericina B'], 'M400 48 L400 74 M387 61 L413 61']].map(([x, t, s, c, xs, d]) => `
      <rect x="${x}" y="8" width="148" height="240" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 74}" y="34" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      <path d="${d}" fill="none" stroke="${c}" stroke-width="4"/>
      <text x="${x + 74}" y="98" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">${s}</text>
      ${xs.map((q, i) => `<text x="${x + 74}" y="${128 + i * 25}" font-size="15" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`).join('')}
      <text x="240" y="276" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">Medir el nivel al empezar y también al suspender</text>
    </svg>`
  },
  'creatinina': {
    titulo: 'Creatinina que sube: qué pensar según el tiempo',
    fuente: 'Guía británica 2017, consenso BK 2024 y revisiones (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="txr-c-t txr-c-d">
      <title id="txr-c-t">Creatinina que sube: qué pensar según el tiempo</title>
      <desc id="txr-c-d">Primeras semanas: función retardada, trombosis, fuga u obstrucción y rechazo. Meses 1 a 12: rechazo, tacrolimus alto, virus BK y estenosis arterial. Más de un año: rechazo crónico, toxicidad tardía, dosis olvidadas y enfermedad original. En cualquier momento: deshidratación, fármacos e infección.</desc>
      ${[[6, 'Semanas', AZUL, ['Función', 'retardada', 'Trombosis', 'Fuga', 'Rechazo']], [166, 'Meses 1 a 12', ROJO, ['Rechazo', 'Tacrolimus alto', 'Virus BK', 'Arteria', 'Uréter']], [326, 'Más de 1 año', AMBAR, ['Rechazo crónico', 'Toxicidad tardía', 'Dosis olvidadas', 'Enfermedad', 'original']]].map(([x, t, c, xs]) => `
      <rect x="${x}" y="8" width="148" height="184" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 74}" y="36" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      ${xs.map((q, i) => `<text x="${x + 74}" y="${68 + i * 26}" font-size="15" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`).join('')}
      <rect x="6" y="206" width="468" height="84" rx="12" fill="${TURQ}" fill-opacity=".12" stroke="${TURQ}" stroke-width="2"/>
      <text x="240" y="232" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="middle">En cualquier momento</text>
      <text x="240" y="256" font-size="15" fill="var(--ink)" text-anchor="middle">Falta de líquido, fármaco nuevo, AINE,</text>
      <text x="240" y="278" font-size="15" fill="var(--ink)" text-anchor="middle">infección u obstrucción</text>
    </svg>`
  },
  'bk': {
    titulo: 'Virus BK en plasma: qué hacer',
    fuente: 'Consenso internacional de 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 218" role="img" aria-labelledby="txr-b-t txr-b-d">
      <title id="txr-b-t">Virus BK en plasma: qué hacer</title>
      <desc id="txr-b-d">Menos de 1,000 copias por mililitro: seguir la búsqueda programada. De 1,000 a 10,000: repetir en 2 a 3 semanas y reducir la inmunosupresión si persiste. Más de 10,000: reducir ya, con una sola muestra.</desc>
      ${[[6, VERDE, 'Seguir', 'buscando', 'cada mes'], [166, AMBAR, 'Repetir en', '2 a 3 semanas.', 'Si sigue: reducir'], [326, ROJO, 'Reducir ya', 'la inmuno-', 'supresión']].map(([x, c, a, b, d]) => `
      <rect x="${x}" y="8" width="148" height="112" rx="10" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="2"/>
      <text x="${x + 74}" y="42" font-size="15.5" font-weight="700" fill="var(--ink)" text-anchor="middle">${a}</text>
      <text x="${x + 74}" y="68" font-size="15" fill="var(--ink)" text-anchor="middle">${b}</text>
      <text x="${x + 74}" y="92" font-size="15" fill="var(--ink)" text-anchor="middle">${d}</text>`).join('')}
      <line x1="6" y1="142" x2="474" y2="142" stroke="var(--ink)" stroke-width="3"/>
      <line x1="160" y1="132" x2="160" y2="152" stroke="var(--ink)" stroke-width="3"/><line x1="320" y1="132" x2="320" y2="152" stroke="var(--ink)" stroke-width="3"/>
      <text x="160" y="174" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="middle">1,000</text>
      <text x="320" y="174" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="middle">10,000</text>
      <text x="240" y="204" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">copias/mL en plasma</text>
    </svg>`
  }
};
