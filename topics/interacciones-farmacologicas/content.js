// topics/interacciones-farmacologicas/content.js - Interacciones farmacológicas relevantes, en adultos. Guía práctica: los pares que dañan, no un catálogo.
// Fuentes (los números son los de bibliografia[]). Se leyó el pasaje de cada cifra.
//   Solo resumen, porque el texto completo no está abierto: [9], [19], [29] y [34]. De ellos se cita únicamente lo que dice el resumen.
// Desacuerdos entre las fuentes:
//   - Clopidogrel y omeprazol: las agencias aconsejan evitarlos juntos; [25] no encontró más eventos en ensayos y sí menos sangrado. Se dicen las dos cosas.
//   - Anticoagulante directo y claritromicina: [2] pide cautela; [1] lo acepta con apixabán y rivaroxabán.
//   - Hierba de San Juan y anticoagulante directo: [1] acepta dosis bajas; [2] aconseja evitarla. Se usa evitar.
//   - Linezolid y antidepresivo: el síndrome serotoninérgico es posible, pero [10] lo encontró en menos de 0,5 %.
// Sin fuente abierta, y por eso fuera: amiodarona con digoxina, colchicina con azoles, quinolona con tizanidina o teofilina.
// No se repite lo que ya vive en otros temas: tacrolimus en «Trasplante Renal», QT congénito en «Arritmias», serotonina en su tema.

export const meta = {
  id: 'interacciones-farmacologicas',
  titulo: 'Interacciones farmacológicas relevantes',
  accent: '#6b3d5a'
};

export const definicionText = `<p style="margin:0 0 14px;">Hay interacción cuando <strong>un fármaco cambia el efecto de otro</strong>. Puede subirlo, bajarlo o sumar un daño.</p>
<p style="margin:0 0 14px;">Los comprobadores avisan de cientos. Las que mandan al hospital son pocas y se repiten: <strong>sangrado, potasio alto, hipoglucemia, sedación, arritmia y daño renal</strong>.</p>
<p style="margin:0;">El momento de mayor riesgo es <strong>añadir o quitar</strong> un fármaco, sobre todo un antibiótico de pocos días.</p>`;
export const definicionCite = [30, 31];

export const bibliografia = [
  'Mar PL, Gopinathannair R, Gengler BE, Chung MK, Perez A, Dukes J, et al. Drug Interactions Affecting Oral Anticoagulant Use. Circ Arrhythm Electrophysiol. 2022;15(6):e007956. doi:10.1161/CIRCEP.121.007956',
  'Ferri N, Colombo E, Tenconi M, Baldessin L, Corsini A. Drug-Drug Interactions of Direct Oral Anticoagulants (DOACs): From Pharmacological to Clinical Practice. Pharmaceutics. 2022;14(6):1120. doi:10.3390/pharmaceutics14061120',
  'Vega AJ, Smith C, Matejowsky HG, Thornhill KJ, Borne GE, Mosieri CN, et al. Warfarin and Antibiotics: Drug Interactions and Clinical Considerations. Life (Basel). 2023;13(8):1661. doi:10.3390/life13081661',
  'Khatib R, Sabir FRN, Omari C, Pepper C, Tayebjee MH. Managing drug-induced QT prolongation in clinical practice. Postgrad Med J. 2021;97(1149):452-458. doi:10.1136/postgradmedj-2020-138661',
  'Crellin E, Mansfield KE, Leyrat C, Nitsch D, Douglas IJ, Root A, et al. Trimethoprim use for urinary tract infection and risk of adverse outcomes in older patients: cohort study. BMJ. 2018;360:k341. doi:10.1136/bmj.k341',
  'Antoniou T, Gomes T, Mamdani MM, Yao Z, Hellings C, Garg AX, et al. Trimethoprim-sulfamethoxazole induced hyperkalaemia in elderly patients receiving spironolactone: nested case-control study. BMJ. 2011;343:d5228. doi:10.1136/bmj.d5228',
  'Parekh TM, Raji M, Lin YL, Tan A, Kuo YF, Goodwin JS. Hypoglycemia After Antimicrobial Drug Prescription for Older Patients Using Sulfonylureas. JAMA Intern Med. 2014;174(10):1605-1612. doi:10.1001/jamainternmed.2014.3293',
  'Gomes T, Juurlink DN, Antoniou T, Mamdani MM, Paterson JM, van den Brink W. Gabapentin, opioids, and the risk of opioid-related death: A population-based nested case-control study. PLoS Med. 2017;14(10):e1002396. doi:10.1371/journal.pmed.1002396',
  'Cho J, Spence MM, Niu F, Hui RL, Gray P, Steinberg S. Risk of Overdose with Exposure to Prescription Opioids, Benzodiazepines, and Non-benzodiazepine Sedative-Hypnotics in Adults: a Retrospective Cohort Study. J Gen Intern Med. 2020;35(3):696-703. doi:10.1007/s11606-019-05545-y',
  'Bai AD, McKenna S, Wise H, Loeb M, Gill SS. Association of Linezolid With Risk of Serotonin Syndrome in Patients Receiving Antidepressants. JAMA Netw Open. 2022;5(12):e2247426. doi:10.1001/jamanetworkopen.2022.47426',
  'Alam SM, Qasswal M, Ahsan MJ, Walters RW, Chandra S. Selective serotonin reuptake inhibitors increase risk of upper gastrointestinal bleeding when used with NSAIDs: a systemic review and meta-analysis. Sci Rep. 2022;12:14452. doi:10.1038/s41598-022-18654-2',
  'Meinert FM, Dimakos J, Cui Y, Filion KB, Renoux C, Douros A. Direct Oral Anticoagulants, COX-2-Selective NSAIDs, and Gastrointestinal Bleeding in Atrial Fibrillation. JAMA Netw Open. 2026;9(5):e2613941. doi:10.1001/jamanetworkopen.2026.13941',
  'Calvo DM, Saiz LC, Leache L, Celaya MC, Gutiérrez-Valencia M. Acute kidney injury and morbi-mortality associated with "triple whammy" combination: Systematic review and meta-analysis. Br J Clin Pharmacol. 2025;91(11):3031-3041. doi:10.1002/bcp.70263',
  'Harężlak T, Religioni U, Szymański FM, Hering D, Barańska A, Neumann-Podczaska A, et al. Drug Interactions Affecting Kidney Function: Beware of Health Threats from Triple Whammy. Adv Ther. 2022;39(1):140-147. doi:10.1007/s12325-021-01939-9',
  'Petrucelli N, Hayes BD, Shelat N, Elshaboury RH, Pearson JC, Koehl JL. Evaluating Clinical Sequelae of the Carbapenem-Valproate Interaction: A Retrospective Analysis. Open Forum Infect Dis. 2024;11(3):ofae130. doi:10.1093/ofid/ofae130',
  'Zhelyazkova-Savova M, Gancheva S, Sirakova V. Potential statin-drug interactions: prevalence and clinical significance. Springerplus. 2014;3:168. doi:10.1186/2193-1801-3-168',
  'Settergren J, Eiermann B, Mannheimer B. Adherence to Drug Label Recommendations for Avoiding Drug Interactions Causing Statin-Induced Myopathy: A Nationwide Register Study. PLoS One. 2013;8(8):e69545. doi:10.1371/journal.pone.0069545',
  'Malhi GS, Bell E, Outhred T, Berk M. Lithium therapy and its interactions. Aust Prescr. 2020;43(3):91-93. doi:10.18773/austprescr.2020.024',
  'Zapata LV, Hansten PD, Horn JR, Boyce RD, Gephart S, Subbian V, et al. Evidence of Clinically Meaningful Drug-Drug Interaction With Concomitant Use of Colchicine and Clarithromycin. Drug Saf. 2020;43(7):661-668. doi:10.1007/s40264-020-00930-7',
  'Hamid M, Lashari B, Ahsan I, Micaily I, Sarwar U, Crocetti J. A deadly prescription: combination of methotrexate and trimethoprim-sulfamethoxazole. J Community Hosp Intern Med Perspect. 2018;8(3):149-151. doi:10.1080/20009666.2018.1466598',
  'Feinman J, Rollins B, Contreras J, Parikh A. Pancytopenia caused by allopurinol and azathioprine interaction in a heart transplant patient: a case report. Eur Heart J Case Rep. 2020;4(6):1-4. doi:10.1093/ehjcr/ytaa326',
  'Benvenga S. L-T4 Therapy in the Presence of Pharmacological Interferents. Front Endocrinol (Lausanne). 2020;11:607446. doi:10.3389/fendo.2020.607446',
  'Walden DM, Khotimchenko M, Hou H, Chakravarty K, Varshney J. Effects of Magnesium, Calcium, and Aluminum Chelation on Fluoroquinolone Absorption Rate and Bioavailability: A Computational Study. Pharmaceutics. 2021;13(5):594. doi:10.3390/pharmaceutics13050594',
  'Abraham S, Nohria A, Neilan TG, Asnani A, Saji AM, Shah J, et al. Cardiovascular Drug Interactions With Nirmatrelvir/Ritonavir in Patients With COVID-19. J Am Coll Cardiol. 2022;80(20):1912-1924. doi:10.1016/j.jacc.2022.08.800',
  'Axelsson M, Parodi López N, Wikström Jonsson E, Wallerstedt S. Efficacy and Safety of Clopidogrel With and Without a Proton Pump Inhibitor: A Systematic Review and Meta-Analysis. Basic Clin Pharmacol Toxicol. 2025;137(2):e70087. doi:10.1111/bcpt.70087',
  'Wang ZY, Chen M, Zhu LL, Yu LS, Zeng S, Xiang MX, et al. Pharmacokinetic drug interactions with clopidogrel: updated review and risk management in combination therapy. Ther Clin Risk Manag. 2015;11:449-467. doi:10.2147/TCRM.S80437',
  'Chen J, Raymond K. Roles of rifampicin in drug-drug interactions: underlying molecular mechanisms involving the nuclear pregnane X receptor. Ann Clin Microbiol Antimicrob. 2006;5:3. doi:10.1186/1476-0711-5-3',
  'Nicolussi S, Drewe J, Butterweck V, Meyer zu Schwabedissen HE. Clinical relevance of St. John\'s wort drug interactions revisited. Br J Pharmacol. 2020;177(6):1212-1226. doi:10.1111/bph.14936',
  'Li L, Yang X, Tran D, Seo SK, Lu Y. Combined Oral Contraceptives As Victims of Drug Interactions. Drug Metab Dispos. 2023;51(6):718-732. doi:10.1124/dmd.122.000854',
  'Zerah L, Henrard S, Wilting I, O\'Mahony D, Rodondi N, Dalleur O, et al. Prevalence of drug-drug interactions in older people before and after hospital admission: analysis from the OPERAM trial. BMC Geriatr. 2021;21:571. doi:10.1186/s12877-021-02532-z',
  'Gonzaga de Andrade Santos TN, Mendonça da Cruz Macieira G, Cardoso Sodré Alves BM, Onozato T, Cunha Cardoso G, Ferreira Nascimento MT, et al. Prevalence of clinically manifested drug interactions in hospitalized patients: A systematic review and meta-analysis. PLoS One. 2020;15(7):e0235353. doi:10.1371/journal.pone.0235353',
  'Salis F, Belfiori M, Agabio R, Mandas A. Alcohol-medication interactions among older people: a narrative review on age-specific evidence. Alcohol Alcohol. 2026;61(3):agag018. doi:10.1093/alcalc/agag018',
  'Arai R, Fukamachi D, Monden M, Akutsu N, Murata N, Okumura Y. Bradycardia Shock Caused by the Combined Use of Carteolol Eye Drops and Verapamil in an Elderly Patient with Atrial Fibrillation and Chronic Kidney Disease. Intern Med. 2021;60(1):79-83. doi:10.2169/internalmedicine.5598-20',
  'Nordt SP, Williams SR, Manoguerra AS, Clark RF. Clarithromycin induced digoxin toxicity. J Accid Emerg Med. 1998;15(3):194-195. doi:10.1136/emj.15.3.194',
  'Reffelmann T, Kloner RA. Sexual function in hypertensive patients receiving treatment. Vasc Health Risk Manag. 2006;2(4):447-455. doi:10.2147/vhrm.2006.2.4.447',
  'Trevisan M, de Deco P, Xu H, Evans M, Lindholm B, Bellocco R, et al. Incidence, predictors and clinical management of hyperkalaemia in new users of mineralocorticoid receptor antagonists. Eur J Heart Fail. 2018;20(8):1217-1226. doi:10.1002/ejhf.1199',
  'Jeong E, Su Y, Li L, Chen Y. Discovering Severe Adverse Reactions From Pharmacokinetic Drug-Drug Interactions Through Literature Analysis and Electronic Health Record Verification. Clin Pharmacol Ther. 2025;117(4):1078-1087. doi:10.1002/cpt.3500'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Preguntas antes de recetar',
      tituloB: 'Cuándo sospechar una interacción',
      compensada: '¿Qué toma, incluidos los de venta libre, las gotas y las hierbas? ¿Usa warfarina, sulfonilurea, litio, digoxina, metotrexato o un inmunosupresor? ¿Cómo están su riñón y su potasio?',
      descompensada: 'Sangrado, confusión, caída, hipoglucemia, debilidad o desmayo en los días siguientes a un cambio. Preguntar qué empezó, qué suspendió y qué antibiótico tomó en las últimas semanas.'
    },
    laboratorio: [
      { prueba: 'INR', utilidad: 'Con warfarina, en la primera semana de cualquier antibiótico y otra vez al terminar.' },
      { prueba: 'Potasio y creatinina', utilidad: 'Con IECA, ARA-II, espironolactona, trimetoprim o AINE.' },
      { prueba: 'Glucosa capilar', utilidad: 'Con sulfonilurea y un antibiótico nuevo, varias veces al día.' },
      { prueba: 'Nivel del fármaco', utilidad: 'Litio, digoxina, valproato, tacrolimus y ciclosporina. El litio se mide 12 horas después de la dosis.' },
      { prueba: 'Creatina cinasa', utilidad: 'Con estatina y dolor o debilidad muscular.' },
      { prueba: 'Biometría hemática', utilidad: 'Con metotrexato o azatioprina, si hay fiebre o llagas en la boca.' }
    ],
    no_invasivos: [
      { metodo: 'Electrocardiograma', interpretacion: 'Antes de sumar un fármaco que alarga el QT en una persona con factores de riesgo.', cutoff: 'QTc mayor de 500 ms, o que sube más de 50' },
      { metodo: 'Frecuencia respiratoria y nivel de conciencia', interpretacion: 'Con opioide y otro sedante.', cutoff: 'Difícil de despertar: actuar ya' }
    ],
    imagen: [
      { modalidad: 'Tomografía de cráneo', hallazgos: 'Con anticoagulante y cefalea nueva, caída con golpe o déficit neurológico.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Hay dos clases. <strong>Suma de efectos</strong>: dos fármacos hacen el mismo daño, y ocurre desde el primer día. <strong>Cambio de nivel</strong>: uno frena o acelera la eliminación del otro. Frenar tarda días; acelerar tarda semanas.',
    escalas: [
      { nombre: '¿Se pueden dar juntos? (calculadora disponible)', componentes: 'Dos fármacos', formula: 'Más de setenta pares de riesgo alto.', interpretacion: 'Dice si evitar, ajustar o separar. Si el par no está, no quiere decir que sea seguro.' },
      { nombre: 'Warfarina y fármaco nuevo (calculadora disponible)', componentes: 'Fármaco nuevo · INR de hoy', formula: 'Porcentajes de cambio publicados.', interpretacion: 'Es un punto de partida. Manda el INR.' },
      { nombre: 'Anticoagulante directo y fármaco nuevo (calculadora disponible)', componentes: 'Anticoagulante · fármaco nuevo · depuración', formula: 'Tablas de 2022.', interpretacion: 'Seguir, ajustar o cambiar de anticoagulante.' },
      { nombre: 'QT: ¿necesita electrocardiograma? (calculadora disponible)', componentes: 'Fármaco · QTc · factores de riesgo', formula: 'Algoritmo de Khatib 2021.', interpretacion: 'Separa a quien puede empezar hoy de quien necesita un trazo.' },
      { nombre: 'Ritonavir por 5 días (calculadora disponible)', componentes: 'Fármaco que ya toma', formula: 'Recomendaciones de 2022 para nirmatrelvir con ritonavir.', interpretacion: 'Qué pausar y cuándo reiniciarlo. No vale para el tratamiento del VIH.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Seis preguntas antes de añadir un fármaco', color: '#6b3d5a',
      modalLabels: { criterios_dx: 'Las seis preguntas' },
      definicion: 'Un orden corto para el pase de visita y la consulta.',
      epidemiologia: 'En 1950 personas mayores con varias enfermedades, 54 % tenía al menos un par de riesgo al ingresar, y 58 % al alta. Los pares que de verdad causan daño visible son menos: 9 % de los hospitalizados.',
      criterios_dx: '1. ¿Suma sangrado? 2. ¿Mueve el potasio o el riñón? 3. ¿Seda? 4. ¿Alarga el QT? 5. ¿Baja la glucosa? 6. ¿Frena o acelera la eliminación de otro?',
      tx_medico: 'Si una respuesta es sí: buscar otro fármaco. Si no lo hay, bajar la dosis, decidir qué se mide y qué día.',
      criterios_tips: 'No ignorar todas las alertas del sistema por cansancio. No olvidar las gotas, las hierbas y lo que compra sin receta.',
      algoritmo: ['Lista completa', 'Seis preguntas', '¿Hay alternativa?', 'Ajustar', 'Poner fecha de control', 'Revisar al terminar']
    },
    {
      nombre: 'Los que frenan: el otro fármaco se acumula', color: '#8c2e3a',
      figura: 'frenan',
      modalLabels: { criterios_dx: 'Los que conviene memorizar', clinica: 'A quién afectan' },
      definicion: 'Bloquean la enzima CYP3A4 o la bomba P-gp. El fármaco que dependía de ellas sube en pocos días.',
      criterios_dx: 'Fuertes: claritromicina, itraconazol, ketoconazol, voriconazol, posaconazol y ritonavir. Intermedios: eritromicina, fluconazol, verapamilo, diltiazem, ciclosporina y dronedarona. La azitromicina casi no frena.',
      clinica: 'Simvastatina, atorvastatina, colchicina, tacrolimus, ciclosporina, amlodipino, digoxina y los anticoagulantes directos.',
      fisiopatologia: 'La warfarina va por otra vía, la CYP2C9. La frenan fluconazol, metronidazol, amiodarona y sulfametoxazol.',
      tx_medico: 'Un curso corto permite pausar el fármaco afectado. Un tratamiento largo obliga a cambiarlo.',
      criterios_tips: 'El jugo de toronja también frena la CYP3A4.',
      algoritmo: ['¿Es un inhibidor?', '¿Qué toma que use esa vía?', '¿Se puede pausar?', 'Cambiar o bajar', 'Reiniciar al terminar']
    },
    {
      nombre: 'Los que aceleran: el otro fármaco deja de servir', color: '#3d5a73',
      figura: 'aceleran',
      modalLabels: { criterios_dx: 'Los que conviene memorizar', clinica: 'Qué falla' },
      definicion: 'Aumentan las enzimas que eliminan a otros. El efecto tarda días o semanas en aparecer, y otro tanto en irse.',
      criterios_dx: 'Rifampicina, carbamazepina, fenitoína, fenobarbital y hierba de San Juan.',
      clinica: 'Embarazo no planeado, trombosis con anticoagulante, rechazo de un trasplante, glucosa alta o dosis baja de corticoide.',
      epidemiologia: 'Con rifampicina, la exposición baja 66 % con dabigatrán, 54 con apixabán, 50 con rivaroxabán y 35 con edoxabán. La prednisolona también cae 66 %.',
      tx_farmacologico: 'Anticoagulante directo: no combinar; usar warfarina con INR o heparina. Ciclosporina: puede necesitar el triple. Anticonceptivo hormonal: usar un método sin hormonas.',
      criterios_tips: 'El segundo peligro llega al suspender el inductor: la dosis que se subió queda alta.',
      criterios_trasplante: 'Equipo de trasplante antes de dar rifampicina a una persona trasplantada.',
      algoritmo: ['¿Hay un inductor?', 'Buscar qué deja de servir', 'Cambiar o subir con control', 'Anotar la fecha de fin', 'Volver a bajar']
    },
    {
      nombre: 'Warfarina y antibióticos', color: '#8c2e3a',
      figura: 'warfarina',
      modalLabels: { criterios_dx: 'Cuáles preocupan más', laboratorio: 'INR' },
      definicion: 'Casi cualquier antibiótico puede mover el INR. Unos pocos causan la mayoría de los sangrados.',
      criterios_dx: 'Riesgo alto: trimetoprim-sulfametoxazol, metronidazol y fluconazol. Intermedio: claritromicina, azitromicina, ciprofloxacino y levofloxacino. Menor, pero real: amoxicilina-clavulanato en dosis altas y ceftriaxona.',
      epidemiologia: 'Con trimetoprim-sulfametoxazol, el riesgo de ingreso por sangrado es de 2,7 a 3,8 veces mayor.',
      laboratorio: 'INR más seguido desde los primeros días, y otra vez al terminar el antibiótico.',
      tx_farmacologico: 'Bajar la warfarina 25 % con trimetoprim-sulfametoxazol y un tercio con metronidazol. Con el resto, la misma dosis y más INR. Con rifampicina sube la necesidad: en una serie, 165 % más.',
      dx_diferencial: 'La propia infección, la fiebre y comer poco también suben el INR.',
      criterios_uci: 'Sangrado con INR alto: suspender y revertir. Ver «Antídotos y su uso».',
      algoritmo: ['¿Hace falta antibiótico?', '¿Hay uno de menor riesgo?', 'Ajustar', 'INR pronto', 'INR al terminar', 'Volver a la dosis previa']
    },
    {
      nombre: 'Warfarina y otros fármacos', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Qué mirar', laboratorio: 'INR' },
      definicion: 'Antiarrítmicos, antiepilépticos, antidepresivos y analgésicos también cambian la dosis.',
      criterios_dx: 'Suben el INR: amiodarona, fluoxetina, fluvoxamina, gemfibrozilo y paracetamol de más de 2 g al día. Lo bajan: carbamazepina y hierba de San Juan. La fenitoína hace las dos cosas: primero lo sube y luego lo baja.',
      laboratorio: 'La amiodarona sube el INR durante semanas. Seguir midiendo aunque se haya suspendido.',
      tx_farmacologico: 'Amiodarona: bajar la warfarina 25 %. Gemfibrozilo: bajarla 20 %. Carbamazepina: suele hacer falta 50 % más. Si necesita un antidepresivo: sertralina, citalopram o escitalopram.',
      criterios_tips: 'El INR no mide el riesgo que añaden la aspirina y los AINE. Puede sangrar con INR de 2,5.',
      algoritmo: ['¿Sube o baja?', 'Ajustar', 'INR semanal', 'Estable: espaciar', 'Repetir al suspender']
    },
    {
      nombre: 'Anticoagulantes directos', color: '#3d5a73',
      modalLabels: { criterios_dx: 'Los tres grupos', laboratorio: 'Qué medir' },
      definicion: 'No necesitan INR, y por eso la interacción pasa inadvertida.',
      criterios_dx: 'No combinar: rifampicina, carbamazepina, fenitoína, hierba de San Juan y ritonavir de forma continua. Ajustar o cambiar: itraconazol, ketoconazol, dronedarona y verapamilo, según el riñón. Vigilar: amiodarona, claritromicina, fluconazol y diltiazem.',
      laboratorio: 'Creatinina y hemoglobina. La interacción pesa más con el riñón enfermo. El INR no sirve para vigilarlos.',
      tx_farmacologico: 'Apixabán con itraconazol o ketoconazol: la mitad de la dosis si no se puede evitar. Rivaroxabán con ellos: no. Edoxabán con un inhibidor de la P-gp: la mitad si trata una trombosis o la depuración es menor de 50. Dabigatrán con verapamilo: darlo 2 horas antes.',
      epidemiologia: 'Dronedarona con rivaroxabán se asoció con 30 a 40 % más sangrado.',
      criterios_tips: 'Un inhibidor solo suele tolerarse. Dos juntos, o uno con riñón enfermo, no.',
      criterios_trasplante: 'Hematología si necesita un inductor durante meses.',
      algoritmo: ['Depuración de hoy', '¿Inductor? Cambiar', '¿Inhibidor? Ver cuál', '¿Hay otro más?', 'Usar la calculadora']
    },
    {
      nombre: 'AINE, antidepresivos y sangrado', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Pares que sangran' },
      definicion: 'El estómago sangra por suma: menos protección, menos plaquetas y menos coagulación.',
      criterios_dx: 'AINE con anticoagulante: evitar. AINE con ISRS: 75 % más sangrado digestivo que con el AINE solo. Anticoagulante con aspirina: solo con una razón clara y fecha de fin.',
      tx_farmacologico: 'Paracetamol primero. Con warfarina, no pasar de 2 g al día sin vigilar el INR. Si toma un anticoagulante directo y no hay otra opción, un inhibidor de la COX-2 tuvo 37 % menos sangrado digestivo que un AINE clásico.',
      tx_medico: 'Revisar cada mes si la aspirina sigue haciendo falta. Proteger el estómago cuando se combinan dos.',
      criterios_uci: 'Heces negras, vómito con sangre o mareo al ponerse de pie: urgencias.',
      criterios_tips: 'El naproxeno sin receta no aparece en la lista: hay que preguntarlo.',
      algoritmo: ['¿Anticoagulado?', 'Quitar el AINE', '¿Aspirina con motivo?', 'Protector gástrico', 'Hemoglobina']
    },
    {
      nombre: 'Clopidogrel y omeprazol', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Qué decidir' },
      definicion: 'El clopidogrel se activa con la CYP2C19. El omeprazol y el esomeprazol la frenan.',
      criterios_dx: 'En el laboratorio, el clopidogrel hace menos efecto. En los ensayos no hubo una diferencia clara en infartos (riesgo relativo 1,08; de 0,78 a 1,50) y sí menos sangrado digestivo.',
      tx_farmacologico: 'Pantoprazol o rabeprazol evitan la duda. Las agencias reguladoras aconsejan no usar omeprazol ni esomeprazol con clopidogrel.',
      criterios_tips: 'El error grave es quitar el protector y no poner otro.',
      pronostico: 'Con el protector gástrico, el sangrado digestivo bajó 0,7 puntos en un ensayo de 3761 personas.',
      algoritmo: ['¿Toma clopidogrel?', '¿Necesita protector?', 'Pantoprazol', 'No suspender sin sustituir']
    },
    {
      nombre: 'Fármacos que alargan el QT', color: '#5a3a6b',
      figura: 'qt',
      modalLabels: { criterios_dx: 'Quién necesita electrocardiograma', laboratorio: 'Qué corregir' },
      definicion: 'El corazón tarda más en recuperarse entre latidos. Puede aparecer una taquicardia en torsión de puntas.',
      epidemiologia: 'Más de 70 % de los casos tenía dos o más factores de riesgo. Cada 10 ms de más sube el riesgo de 5 a 7 %.',
      criterios_dx: 'Haloperidol, amiodarona o sotalol: trazo antes de empezar. Ondansetrón, citalopram, metadona, moxifloxacino o fluconazol: trazo si hay un factor de riesgo u otro fármaco que sume. Normal: menos de 450 ms en el hombre y de 460 en la mujer.',
      fisiopatologia: 'Hay tres caminos: dos fármacos que alargan el QT, uno que frena la eliminación del otro, o un diurético que baja el potasio.',
      laboratorio: 'Potasio, magnesio y calcio. Llevarlos a la parte alta de lo normal.',
      tx_farmacologico: 'QTc de más de 500 ms, o que sube más de 50: corregir los iones y reducir o suspender el fármaco. Repetir el trazo a las 4 a 5 vidas medias.',
      criterios_uci: 'Desmayo, palpitaciones o arritmia ventricular: monitor y cardiología.',
      algoritmo: ['¿Alarga el QT?', 'Contar factores', 'Trazo basal', 'Corregir iones', 'Repetir el trazo', 'Más de 500: parar']
    },
    {
      nombre: 'Potasio alto', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Pares de riesgo', laboratorio: 'Cuándo medirlo' },
      definicion: 'IECA, ARA-II, espironolactona y trimetoprim retienen potasio. Juntos se suman.',
      criterios_dx: 'Espironolactona con trimetoprim-sulfametoxazol: el ingreso por potasio alto fue 12 veces más frecuente que con amoxicilina. IECA o ARA-II con trimetoprim: evitar si hay otra opción.',
      epidemiologia: 'El 18,5 % de quienes empiezan espironolactona o similar supera 5,0 mmol/L en el primer año, la mayoría en los primeros 3 meses.',
      laboratorio: 'Potasio y creatinina antes del cambio y en los primeros días. Más pronto con diabetes, enfermedad renal o edad avanzada.',
      tx_farmacologico: 'En una infección urinaria, elegir otro antibiótico: la amoxicilina fue la referencia sin este riesgo. No darlo solo «porque son pocos días»: los casos ocurren dentro de los primeros 14.',
      tx_medico: 'En insuficiencia cardiaca, IECA con espironolactona salva vidas: se vigila, no se quita por miedo.',
      criterios_uci: 'Potasio de 6,5 o más, o cambios en el electrocardiograma: tratar ya.',
      algoritmo: ['¿Retiene potasio?', '¿Ya toma otro?', 'Buscar alternativa', 'Potasio en días', 'Explicar alarma']
    },
    {
      nombre: 'AINE, diurético e IECA: el riñón', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Quién corre más riesgo', laboratorio: 'Laboratorio' },
      definicion: 'El diurético baja el volumen, el IECA abre la salida del glomérulo y el AINE cierra la entrada. La filtración cae.',
      epidemiologia: 'Los tres juntos duplican el riesgo de lesión renal aguda (razón de momios 2,01).',
      criterios_dx: 'Enfermedad renal, deshidratación, diabetes, insuficiencia cardiaca, hígado enfermo y edad avanzada.',
      laboratorio: 'La creatinina tarda de 24 a 36 horas en subir. Una cifra normal el primer día no descarta el daño.',
      tx_farmacologico: 'Quitar el AINE y usar paracetamol. Es el único de los tres que casi siempre se puede retirar sin perder nada.',
      criterios_tips: 'Preguntar por ibuprofeno en gel, sobres y pastillas para la gripe.',
      prevencion: 'Con vómito o diarrea, valorar pausar el IECA y el diurético. Ver «Ajuste de dosis en falla renal y hepática».',
      algoritmo: ['¿Toma IECA y diurético?', 'No dar AINE', 'Paracetamol', 'Creatinina a los 2 días si ya lo tomó']
    },
    {
      nombre: 'Sulfonilurea y antibióticos: hipoglucemia', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Cuáles la causan', laboratorio: 'Glucosa' },
      definicion: 'El antibiótico sube el nivel de glibenclamida o glipizida, o baja la glucosa por su cuenta.',
      criterios_dx: 'De mayor a menor riesgo: claritromicina (4 veces), levofloxacino, trimetoprim-sulfametoxazol, metronidazol y ciprofloxacino (1,6 veces).',
      epidemiologia: 'Con claritromicina, un caso grave por cada 71 recetas. Con ciprofloxacino, uno por cada 334.',
      laboratorio: 'Glucosa capilar varias veces al día durante el antibiótico, y si aparece confusión o sudor.',
      tx_farmacologico: 'Elegir un antibiótico que no esté en la lista. Si no se puede, valorar pausar la sulfonilurea esos días.',
      criterios_tips: 'En una persona mayor, la hipoglucemia puede parecer un ictus o un delirium. Riesgo doble si come poco o bebe alcohol.',
      criterios_uci: 'Hipoglucemia por sulfonilurea: recae durante horas. Observar en el hospital.',
      algoritmo: ['¿Sulfonilurea?', 'Otro antibiótico', '¿No hay? Pausarla', 'Glucosa capilar', 'Avisar a la familia']
    },
    {
      nombre: 'Opioide con otro sedante', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Combinaciones que matan', clinica: 'Señal temprana' },
      definicion: 'Cada uno seda un poco. Juntos detienen la respiración.',
      epidemiologia: 'Opioide con gabapentina: 49 % más muertes por opioide; con 900 mg o más al día, cerca de 60 %.',
      criterios_dx: 'Opioide con benzodiacepina, con hipnótico, con gabapentina, con pregabalina o con alcohol. Peor en mayores de 65 años y con dosis altas de opioide.',
      clinica: 'Sueño que no es normal, ronquido nuevo, caídas.',
      tx_farmacologico: 'Evitar la combinación. Si es imprescindible: la dosis más baja de cada uno, por el menor tiempo, y naloxona disponible. Quitar una benzodiacepina de uso largo se hace poco a poco.',
      criterios_uci: 'Respira menos de 10 veces por minuto o no despierta: ventilar y naloxona. Ver «Intoxicación por depresores del SNC».',
      criterios_tips: 'Preguntar siempre por el alcohol. Uno de cada cuatro mayores bebe mientras toma fármacos que interactúan.',
      algoritmo: ['¿Ya toma un sedante?', 'No sumar', 'Dosis mínima', 'Enseñar la alarma', 'Naloxona en casa']
    },
    {
      nombre: 'Estatinas y dolor muscular', color: '#8a6a2e',
      modalLabels: { criterios_dx: 'Qué estatina toma', laboratorio: 'Creatina cinasa' },
      definicion: 'Simvastatina, lovastatina y atorvastatina se eliminan por la CYP3A4. Si algo la frena, dañan el músculo.',
      criterios_dx: 'Con simvastatina: claritromicina, eritromicina, itraconazol, ketoconazol y ciclosporina no se combinan. Con verapamilo, diltiazem y amiodarona hay que bajar la dosis. Gemfibrozilo: mal con todas.',
      laboratorio: 'Creatina cinasa y creatinina si hay dolor, debilidad u orina oscura.',
      tx_farmacologico: 'Antibiótico corto: pausar la estatina esos días. Tratamiento largo: pasar a pravastatina, fluvastatina o rosuvastatina, que no usan esa vía. Si necesita un fibrato: fenofibrato.',
      dx_diferencial: 'El ticagrelor también sube la simvastatina.',
      criterios_uci: 'Orina oscura con debilidad: rabdomiólisis hasta demostrar lo contrario.',
      algoritmo: ['¿Qué estatina?', '¿Inhibidor?', 'Pausar o cambiar', '¿Dolor? Medir CK', 'Reiniciar al terminar']
    },
    {
      nombre: 'Litio', color: '#5a3a6b',
      modalLabels: { criterios_dx: 'Qué lo sube', laboratorio: 'Litemia', clinica: 'Toxicidad' },
      definicion: 'El riñón lo trata como al sodio. Todo lo que retiene sodio, retiene litio.',
      criterios_dx: 'Lo suben los AINE, los IECA, los ARA-II, las tiazidas y la deshidratación. La acetazolamida lo baja. Los diuréticos de asa y la espironolactona pueden moverlo.',
      clinica: 'Temblor grueso, diarrea, marcha inestable y confusión.',
      laboratorio: 'Medirlo 12 horas después de la dosis, a los 5 a 7 días de cada cambio. Meta habitual de mantenimiento: 0,6 a 0,8 mmol/L.',
      tx_farmacologico: 'Evitar los AINE. Con una tiazida, muchos bajan el litio a la mitad y ajustan con niveles. Con IECA o ARA-II también suele hacer falta bajarlo.',
      criterios_tips: 'Medirlo también al suspender el IECA o el diurético: el litio baja y puede volver la manía.',
      criterios_uci: 'Confusión, convulsión o arritmia: urgencias y nefrología por si necesita diálisis.',
      algoritmo: ['¿Toma litio?', 'No dar AINE', '¿Tiazida o IECA? Bajar', 'Nivel a los 5 a 7 días', 'Nivel al suspender']
    },
    {
      nombre: 'Digoxina, verapamilo y betabloqueador', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Pares que frenan el corazón', laboratorio: 'Qué medir' },
      definicion: 'Los tres frenan el nodo. Además, claritromicina y ritonavir suben la digoxina.',
      criterios_dx: 'Verapamilo o diltiazem con betabloqueador: evitar, también si el betabloqueador es en gotas para el glaucoma. Digoxina con claritromicina: puede intoxicar.',
      clinica: 'Pulso lento, mareo, náusea, visión borrosa.',
      laboratorio: 'Electrocardiograma, potasio, creatinina y nivel de digoxina si hay síntomas.',
      tx_farmacologico: 'Con digoxina, elegir otro antibiótico. Con ritonavir por pocos días: pausar la digoxina, o bajarla con niveles.',
      criterios_uci: 'Pulso menor de 40 o presión baja: suspenderlos y atender como intoxicación. Ver «Antídotos y su uso».',
      algoritmo: ['Pulso y presión', '¿Dos frenos?', 'Quitar uno', 'Electrocardiograma', 'Nivel de digoxina']
    },
    {
      nombre: 'Pares raros que matan', color: '#8c2e3a',
      figura: 'nunca',
      modalLabels: { criterios_dx: 'Los que no se olvidan', laboratorio: 'Biometría y niveles' },
      definicion: 'Se ven poco, pero el daño es grave y se evita con una pregunta.',
      criterios_dx: 'Nitrato con sildenafil. Metotrexato con trimetoprim-sulfametoxazol. Azatioprina con alopurinol. Colchicina con claritromicina. Valproato con un carbapenémico.',
      epidemiologia: 'Colchicina con claritromicina: 30 muertes entre 58 casos notificados; la toxicidad empezó en los primeros 5 días. Valproato con carbapenémico: el nivel cae 46 % en 24 horas y hubo crisis en 46 % de los ingresos de personas con epilepsia.',
      laboratorio: 'Biometría y creatinina con metotrexato o azatioprina. Nivel de valproato si se inició un carbapenémico.',
      tx_farmacologico: 'Nitrato: esperar 24 horas tras sildenafil o vardenafil, y 48 tras tadalafil. Azatioprina con alopurinol: si no hay otra opción, bajarla de 66 a 75 % y vigilar la biometría. Los demás: cambiar el antibiótico.',
      clinica: 'Llagas en la boca y fiebre con metotrexato. Diarrea y debilidad con colchicina.',
      criterios_uci: 'Pocas defensas con fiebre, hipotensión tras un nitrato o crisis convulsivas.',
      algoritmo: ['Preguntar por los cinco', 'Cambiar el antibiótico', 'Separar las horas', 'Biometría si ya los tomó']
    },
    {
      nombre: 'Lo que no se absorbe: levotiroxina y quinolonas', color: '#3d5a73',
      modalLabels: { criterios_dx: 'Quién estorba', laboratorio: 'TSH' },
      definicion: 'Calcio, hierro, magnesio y aluminio se pegan al fármaco en el intestino. No llega a la sangre.',
      criterios_dx: 'Levotiroxina: calcio, hierro, antiácidos, sucralfato e inhibidores de la bomba de protones. Quinolonas: antiácidos, sucralfato, calcio y hierro. Un antiácido de aluminio y magnesio quita 85 % del ciprofloxacino.',
      laboratorio: 'TSH a las 4 a 8 semanas de añadir o quitar un fármaco que interfiere.',
      tx_farmacologico: 'Levotiroxina: separarla 4 horas. Quinolona: suspender esos productos durante el tratamiento, porque dar sucralfato 2 horas antes todavía le quita 30 %.',
      criterios_tips: 'Antes de subir la levotiroxina, preguntar cómo y con qué la toma.',
      algoritmo: ['¿Calcio o hierro?', 'Separar 4 horas', '¿Antibiótico? Suspenderlos', 'TSH en 4 a 8 semanas']
    },
    {
      nombre: 'Ritonavir por 5 días', color: '#3f6b52',
      figura: 'ritonavir',
      modalLabels: { criterios_dx: 'Quién necesita otro antiviral', laboratorio: 'Qué vigilar' },
      definicion: 'El nirmatrelvir para covid lleva ritonavir, un inhibidor muy fuerte. Son pocos días, así que casi todo se puede pausar.',
      criterios_dx: 'Otro antiviral si toma amiodarona, flecainida, propafenona, tacrolimus, ciclosporina, sirolimus, o sildenafil o tadalafil para hipertensión pulmonar.',
      laboratorio: 'INR si toma warfarina. Nivel de digoxina si no se pudo pausar. Presión con amlodipino, verapamilo o valsartán.',
      tx_farmacologico: 'Suspender simvastatina, colchicina y ticagrelor. Atorvastatina: suspender o seguir con 10 mg. Apixabán: a la mitad por 8 días. Amlodipino: a la mitad por 8 días. Rivaroxabán: cambiar por enoxaparina.',
      criterios_tips: 'El efecto dura unos 3 días después de la última dosis. No reiniciar todo al quinto día.',
      algoritmo: ['Lista completa', '¿Alguno lo prohíbe?', 'Pausar o bajar', 'Escribir el día de reinicio', 'Control a los 8 días']
    },
    {
      nombre: 'Antidepresivo y linezolid', color: '#5a3a6b',
      modalLabels: { criterios_dx: 'Qué decidir', clinica: 'Qué vigilar' },
      definicion: 'El linezolid frena la monoaminooxidasa. Con un antidepresivo puede causar síndrome serotoninérgico.',
      epidemiologia: 'En 1134 personas mayores que recibieron linezolid, menos de 0,5 % lo tuvo. Quienes tomaban antidepresivo no tuvieron más riesgo.',
      criterios_dx: 'En una infección grave no se retrasa el linezolid por el antidepresivo. Si hay otro antibiótico igual de bueno, se usa ese.',
      clinica: 'Temblor, clonus, sudor, fiebre y agitación.',
      tx_farmacologico: 'Quitar otros serotoninérgicos que no hagan falta, como tramadol. Si aparecen los signos, suspender y tratar. Ver «Síndrome serotoninérgico y neuroléptico maligno».',
      criterios_tips: 'Suspender el antidepresivo de golpe también daña, y no elimina el riesgo de inmediato.',
      algoritmo: ['¿Hay alternativa?', 'No retrasar', 'Quitar otros', 'Buscar clonus cada día']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Una interacción se vigila con una fecha y una prueba. Sin las dos cosas, nadie la mira.',
    parametros: [
      'INR en la primera semana de un antibiótico y al terminarlo',
      'Potasio y creatinina en los primeros días',
      'Glucosa capilar con sulfonilurea o insulina',
      'QTc antes y a las 4 a 5 vidas medias',
      'Conciencia y respiración si hay opioide',
      'Niveles de litio, digoxina, valproato o tacrolimus',
      'Dolor muscular con estatina'
    ],
    criterios_uci_general: 'Sangrado grave, respiración lenta, arritmia, potasio muy alto, hipoglucemia que recae o crisis convulsivas.',
    criterios_tips_general: 'No olvidar que quitar un fármaco también es un cambio: el INR, el litio y la glucosa se mueven otra vez.',
    criterios_trasplante_general: 'Farmacia clínica con diez fármacos o más. Equipo de trasplante antes de cualquier macrólido, azol o rifampicina.',
    prevencion: '<strong>Al alta</strong>, escribir qué se pausó, qué día se reinicia y qué análisis toca. <strong>En casa</strong>, una lista única de fármacos, con hierbas y gotas, y preguntar antes de comprar un analgésico.'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [30]: "1045 (54%) had at least one potentially clinically significant DDI at baseline"; las cinco parejas más comunes. [31]: 9.2 % (4.0 a 19.7).
  'Seis preguntas antes de añadir un fármaco': { epidemiologia: [30, 31], criterios_dx: [4, 7, 30], criterios_tips: [31, 33] },
  // [1] tablas 2, 3 y 6. [2] tabla de inhibidores.
  'Los que frenan: el otro fármaco se acumula': { criterios_dx: [1, 2], clinica: [1, 16, 24], fisiopatologia: [1], criterios_tips: [1] },
  // [2]: dabi -66, riva -50, apix -54, edox -35 %. [27]: prednisolona AUC -66 %, ciclosporina x3, anticonceptivos. [28] trasplante cardiaco.
  'Los que aceleran: el otro fármaco deja de servir': { definicion: [3, 27, 28], epidemiologia: [2, 27], criterios_dx: [1, 27, 28], clinica: [2, 27, 28, 29], tx_farmacologico: [1, 2, 27, 29], criterios_tips: [3] },
  // [1] tabla 4: sulfonamidas -25 %, metronidazol -33 %. [3]: OR 3.84 y 2.70; rifampicina +165 %.
  'Warfarina y antibióticos': { definicion: [1, 3], epidemiologia: [3], criterios_dx: [1, 3], laboratorio: [1, 3], tx_farmacologico: [1, 3] },
  // [1] tabla 4: amiodarona -25 %, gemfibrozilo -20 %, carbamazepina +50 %, paracetamol > 2 g/día.
  'Warfarina y otros fármacos': { criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], criterios_tips: [1] },
  // [1] tabla 5. [2]: "its use should be avoided in concomitance with DOACs" (hierba de San Juan).
  'Anticoagulantes directos': { criterios_dx: [1, 2], laboratorio: [1], tx_farmacologico: [1], epidemiologia: [2], criterios_tips: [1] },
  // [11] OR 1.75. [12] HR 0.63. [1]: "a combination of NSAID and warfarin doubles the risk of bleeding".
  'AINE, antidepresivos y sangrado': { criterios_dx: [1, 2, 11], tx_farmacologico: [1, 12], tx_medico: [1] },
  // [25]: RR 1.08 (0.78 a 1.50); sangrado -0.7 puntos; FDA "avoided", EMA "discouraged". [26]: pantoprazol, dexlansoprazol o rabeprazol.
  'Clopidogrel y omeprazol': { definicion: [26], criterios_dx: [25, 26], tx_farmacologico: [25, 26], pronostico: [25] },
  'Fármacos que alargan el QT': { epidemiologia: [4], criterios_dx: [4], fisiopatologia: [4], laboratorio: [4], tx_farmacologico: [4], criterios_uci: [4] },
  // [6] OR ajustada 12.4 (7.1 a 21.6), ingresos en 14 días. [36] 18.5 % con potasio > 5.0.
  'Potasio alto': { criterios_dx: [5, 6], epidemiologia: [36], laboratorio: [36], tx_farmacologico: [5, 6] },
  // [13] OR 2.01 (1.30 a 3.10). [14]: "serum creatinine levels ... can take 24-36 h to rise".
  'AINE, diurético e IECA: el riñón': { definicion: [14], epidemiologia: [13], criterios_dx: [14], laboratorio: [14], tx_farmacologico: [13, 14] },
  // [7] OR 3.96, 2.60, 2.56, 2.11 y 1.62; número necesario para dañar de 71 a 334. [32] alcohol y sulfonilurea.
  'Sulfonilurea y antibióticos: hipoglucemia': { criterios_dx: [7], epidemiologia: [7], laboratorio: [7], tx_farmacologico: [7], criterios_tips: [32] },
  // [8] aOR 1.49 (1.18 a 1.88) y 1.56 a 1.58 por dosis. [9]: "opioids should be avoided in combination with benzodiazepines".
  'Opioide con otro sedante': { epidemiologia: [8], criterios_dx: [8, 9, 32], tx_farmacologico: [8, 9], criterios_tips: [32] },
  // [16] contraindicaciones con simvastatina. [17] pravastatina, fluvastatina y rosuvastatina sin advertencia; fenofibrato frente a gemfibrozilo.
  'Estatinas y dolor muscular': { definicion: [16, 17], criterios_dx: [16, 17], laboratorio: [16], tx_farmacologico: [16, 17] },
  'Litio': { criterios_dx: [18], laboratorio: [18], tx_farmacologico: [18], criterios_tips: [18] },
  // [33] choque con carteolol en gotas y verapamilo. [34] digoxina y claritromicina. [24] ritonavir.
  'Digoxina, verapamilo y betabloqueador': { criterios_dx: [33, 34], laboratorio: [24, 33], tx_farmacologico: [24, 34] },
  // [35] 24 h y 48 h. [20] MTX. [21] azatioprina -66 a 75 %. [19] colchicina. [15] valproato.
  'Pares raros que matan': { epidemiologia: [15, 19], criterios_dx: [15, 19, 20, 21, 35], laboratorio: [15, 20, 21], tx_farmacologico: [15, 21, 35], clinica: [19, 20] },
  // [22]: "A 4-h separation is traditional but untested"; TSH en 4 a 8 semanas. [23] AUC -85 % y -30 %.
  'Lo que no se absorbe: levotiroxina y quinolonas': { criterios_dx: [22, 23], laboratorio: [22], tx_farmacologico: [22, 23] },
  'Ritonavir por 5 días': { criterios_dx: [24], laboratorio: [24], tx_farmacologico: [24], criterios_tips: [24] },
  'Antidepresivo y linezolid': { epidemiologia: [10], criterios_dx: [10], tx_farmacologico: [10] }
};

export const estigmasTitulo = 'Pistas de que dos fármacos chocaron';
export const estigmas = [
  { s: 'Moretones o encías que sangran', p: 'Warfarina y un antibiótico', desc: 'Medir el INR hoy, aunque el último fuera normal.' },
  { s: 'Confusión y sudor frío', p: 'Sulfonilurea y claritromicina', desc: 'Glucosa capilar antes que tomografía.' },
  { s: 'Sueño profundo y respiración lenta', p: 'Opioide con benzodiacepina o gabapentina', desc: 'Atender la respiración primero.' },
  { s: 'Dolor en los muslos y orina oscura', p: 'Simvastatina y claritromicina', desc: 'Creatina cinasa y creatinina.' },
  { s: 'Temblor grueso y marcha inestable', p: 'Litio y un AINE', desc: 'Medir el litio y suspender el AINE.' },
  { s: 'Debilidad en las piernas y pulso lento', p: 'Espironolactona y trimetoprim', desc: 'Electrocardiograma y potasio urgentes.' },
  { s: 'Llagas en la boca y fiebre', p: 'Metotrexato y trimetoprim-sulfametoxazol', desc: 'Biometría hemática el mismo día.' }
];

export const escalaRefs = {
  '¿Se pueden dar juntos? (calculadora disponible)': [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 23, 25, 27, 28, 29, 32, 33, 34, 35, 36, 37],
  'Warfarina y fármaco nuevo (calculadora disponible)': [1, 3],
  'Anticoagulante directo y fármaco nuevo (calculadora disponible)': [1, 2, 12],
  'QT: ¿necesita electrocardiograma? (calculadora disponible)': [4],
  'Ritonavir por 5 días (calculadora disponible)': [24]
};
export const escalaCalc = {
  '¿Se pueden dar juntos? (calculadora disponible)': 'interaccionPar',
  'Warfarina y fármaco nuevo (calculadora disponible)': 'warfarinaNuevo',
  'Anticoagulante directo y fármaco nuevo (calculadora disponible)': 'acodNuevo',
  'QT: ¿necesita electrocardiograma? (calculadora disponible)': 'riesgoQt',
  'Ritonavir por 5 días (calculadora disponible)': 'ritonavirCurso'
};

export const compGroups = [
  { title: 'La base', items: ['Seis preguntas antes de añadir un fármaco', 'Los que frenan: el otro fármaco se acumula', 'Los que aceleran: el otro fármaco deja de servir'] },
  { title: 'Sangrado', items: ['Warfarina y antibióticos', 'Warfarina y otros fármacos', 'Anticoagulantes directos', 'AINE, antidepresivos y sangrado', 'Clopidogrel y omeprazol'] },
  { title: 'Corazón, riñón y glucosa', items: ['Fármacos que alargan el QT', 'Digoxina, verapamilo y betabloqueador', 'Potasio alto', 'AINE, diurético e IECA: el riñón', 'Sulfonilurea y antibióticos: hipoglucemia'] },
  { title: 'Otros pares que dañan', items: ['Opioide con otro sedante', 'Estatinas y dolor muscular', 'Litio', 'Pares raros que matan', 'Antidepresivo y linezolid', 'Lo que no se absorbe: levotiroxina y quinolonas', 'Ritonavir por 5 días'] }
];

export const complicacionesIntro = 'Veinte fichas, agrupadas por el daño que causan. No es una lista completa: si el par no está aquí, revisa un comprobador de interacciones o la ficha técnica.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  fisiopatologia: 'Por qué pasa',
  clinica: 'Qué buscar',
  criterios_dx: 'Qué decidir',
  laboratorio: 'Laboratorio',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármaco y dosis',
  tx_intervencionista: 'Si no basta',
  criterios_uci: 'Alarma',
  criterios_tips: 'Errores que evitar',
  criterios_trasplante: 'A quién llamar',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Ante un síntoma nuevo, la primera pregunta es <strong>qué fármaco cambió</strong> en las últimas semanas. Cuenta lo que se añadió y también lo que se quitó.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Valorar' },
  { id: 'clasificacion', label: 'Calculadoras' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Voy a añadir un fármaco', color: '#6b3d5a', target: 'definicion' },
  branches: [
    { title: '¿Toma un anticoagulante?', sub: 'Warfarina o directo', color: '#8c2e3a', target: 'clasificacion', leaves: [
      { title: 'Warfarina', sub: 'INR en la primera semana', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Directo', sub: 'Mirar el riñón', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: '¿Suma un daño?', sub: 'Potasio, QT, sedación, glucosa', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Sí', sub: 'Buscar otro fármaco', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: '¿Frena o acelera a otro?', sub: 'Macrólido, azol, rifampicina', color: '#5a3a6b', target: 'complicaciones', leaves: [
      { title: 'Curso corto', sub: 'Pausar el afectado', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Curso largo', sub: 'Cambiarlo', color: '#8a6a2e', target: 'complicaciones' }
    ] },
    { title: 'Poner fecha', sub: 'Qué se mide y qué día', color: '#3d5a73', target: 'seguimiento', leaves: [] }
  ]
};

export const diagCites = { laboratorio: [1, 7, 18, 36], no_invasivos: [4, 9] };
export const clasificacionCite = [3, 4, 27];
export const seguimientoCite = [1, 4, 18];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#5a3a6b';
const cabeza = (x, w, t, color) => `
  <rect x="${x}" y="8" width="${w}" height="36" rx="7" fill="${color}"/>
  <text x="${x + w / 2}" y="31" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`;
const fila = (i, a, b, color) => `
  ${i % 2 ? '' : `<rect x="6" y="${50 + i * 36}" width="468" height="36" fill="var(--panel)"/>`}
  <text x="16" y="${73 + i * 36}" font-size="14" fill="var(--ink)">${a}</text>
  <rect x="262" y="${62 + i * 36}" width="5" height="13" rx="2" fill="${color}"/>
  <text x="276" y="${73 + i * 36}" font-size="14" font-weight="700" fill="var(--ink)">${b}</text>`;
const tabla = (id, titulo, h1, h2, color, filas) => `<svg viewBox="0 0 480 ${56 + filas.length * 36}" role="img" aria-labelledby="${id}-t ${id}-d">
      <title id="${id}-t">${titulo}</title>
      <desc id="${id}-d">${filas.map(f => `${f[0]}: ${f[1]}`).join('. ')}.</desc>
      ${cabeza(6, 246, h1, color)}${cabeza(256, 218, h2, color)}
      ${filas.map((f, i) => fila(i, f[0], f[1], f[2])).join('')}
    </svg>`;
const barra = (i, t, pct) => `
  <text x="14" y="${40 + i * 52}" font-size="14" font-weight="700" fill="var(--ink)">${t}</text>
  <rect x="130" y="${22 + i * 52}" width="280" height="26" rx="5" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="130" y="${22 + i * 52}" width="${2.8 * (100 - pct)}" height="26" rx="5" fill="${AZUL}"/>
  <text x="468" y="${40 + i * 52}" font-size="14" font-weight="700" text-anchor="end" fill="var(--ink)">−${pct} %</text>`;
const paso = (y, color, t, s) => `
  <rect x="6" y="${y}" width="468" height="58" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="58" rx="2" fill="${color}"/>
  <text x="22" y="${y + 24}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="22" y="${y + 45}" font-size="13.5" fill="var(--ink)">${s}</text>`;

export const figuras = {
  frenan: {
    titulo: 'Quién frena y cuánto',
    fuente: 'Mar 2022 y Ferri 2022 (dibujo propio).',
    html: tabla('fr', 'Inhibidores de la CYP3A4 por potencia', 'Fármaco', 'Cuánto frena', ROJO, [
      ['Claritromicina', 'Mucho', ROJO], ['Itraconazol, ketoconazol', 'Mucho', ROJO], ['Voriconazol, posaconazol', 'Mucho', ROJO], ['Ritonavir', 'Mucho', ROJO],
      ['Eritromicina', 'Intermedio', AMBAR], ['Verapamilo, diltiazem', 'Intermedio', AMBAR], ['Fluconazol', 'Intermedio', AMBAR], ['Azitromicina', 'Casi nada', VERDE]
    ])
  },
  aceleran: {
    titulo: 'Rifampicina: cuánto anticoagulante se pierde',
    fuente: 'Ferri 2022 (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="ac-t ac-d">
      <title id="ac-t">Caída de la exposición a cada anticoagulante directo con rifampicina</title>
      <desc id="ac-d">Dabigatrán baja 66 por ciento, apixabán 54, rivaroxabán 50 y edoxabán 35. La barra muestra lo que queda.</desc>
      ${barra(0, 'Dabigatrán', 66)}${barra(1, 'Apixabán', 54)}${barra(2, 'Rivaroxabán', 50)}${barra(3, 'Edoxabán', 35)}
      <text x="240" y="226" font-size="13.5" text-anchor="middle" fill="var(--ink)">La parte llena es lo que queda del anticoagulante</text>
    </svg>`
  },
  warfarina: {
    titulo: 'Warfarina: qué hacer con la dosis',
    fuente: 'Mar 2022 (dibujo propio).',
    html: tabla('wf', 'Cambio inicial de la dosis de warfarina según el fármaco nuevo', 'Fármaco nuevo', 'Warfarina', AZUL, [
      ['Metronidazol', 'Bajar un tercio', ROJO], ['Trimetoprim-sulfa', 'Bajar 25 %', ROJO], ['Amiodarona', 'Bajar 25 %', ROJO], ['Gemfibrozilo', 'Bajar 20 %', AMBAR],
      ['Macrólido o quinolona', 'Igual, más INR', AMBAR], ['Carbamazepina', 'Suele subir 50 %', AZUL], ['AINE', 'Evitarlo', ROJO]
    ])
  },
  qt: {
    titulo: 'Antes de dar un fármaco que alarga el QT',
    fuente: 'Khatib 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 272" role="img" aria-labelledby="qt-t qt-d">
      <title id="qt-t">Qué hacer según el riesgo y el QTc</title>
      <desc id="qt-d">Sin factores de riesgo se puede dar. Con un factor, trazo antes y después. Con QTc ya largo, otro fármaco. Con más de 500 milisegundos, no darlo y corregir.</desc>
      ${paso(6, VERDE, 'Sin factores de riesgo', 'Se puede dar; explicar los síntomas de alarma')}
      ${paso(72, AMBAR, 'Con algún factor de riesgo', 'Trazo antes y a las 4 a 5 vidas medias')}
      ${paso(138, ROJO, 'QTc ya alargado', '450 ms en el hombre, 460 en la mujer: otro fármaco')}
      ${paso(204, ROJO, 'Más de 500 ms, o sube más de 50', 'Corregir potasio y magnesio; reducir o suspender')}
    </svg>`
  },
  nunca: {
    titulo: 'Cinco pares que no se olvidan',
    fuente: 'Reffelmann 2006, Hamid 2018, Feinman 2020, Zapata 2020 y Petrucelli 2024 (dibujo propio).',
    html: tabla('nv', 'Cinco pares y el daño que causan', 'Par', 'Qué pasa', ROJO, [
      ['Nitrato y sildenafil', 'Hipotensión', ROJO], ['Metotrexato y trimetoprim', 'Médula ósea', ROJO], ['Azatioprina y alopurinol', 'Médula ósea', ROJO],
      ['Colchicina y claritromicina', 'Falla de varios órganos', ROJO], ['Valproato y meropenem', 'Crisis convulsivas', ROJO]
    ])
  },
  ritonavir: {
    titulo: 'Ritonavir por 5 días: cuándo reiniciar',
    fuente: 'Abraham 2022 (dibujo propio).',
    html: tabla('rt', 'Cuándo reiniciar o volver a la dosis completa', 'Ya toma', 'Volver a lo de antes', VERDE, [
      ['Rosuvastatina', '1 día después', VERDE], ['Atorvastatina', '3 días después', AMBAR], ['Verapamilo o diltiazem', '3 días después', AMBAR],
      ['Simvastatina', '5 días después', ROJO], ['Apixabán a la mitad', 'Al cumplir 8 días', MORADO], ['Amlodipino a la mitad', 'Al cumplir 8 días', MORADO]
    ])
  }
};
