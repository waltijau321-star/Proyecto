// topics/reacciones-adversas-farmacovigilancia/content.js - Reacciones adversas a medicamentos y farmacovigilancia en adultos.
// Fuentes (los números son los de bibliografia[]). Se leyó el pasaje de cada cifra.
//   Solo resumen, porque el texto completo no está abierto: [4], [16], [18] y [19].
//   Norma mexicana: [8] texto de 2017 y [9] modificación de 2020. Los plazos salen de las tablas de 2020, que sustituyen a las de 2017.
//   La norma se leyó en dof.gob.mx y la modificación en sidof.segob.gob.mx, donde las tablas son imágenes.
// Desacuerdos entre las fuentes:
//   - Cuántas se pueden evitar: de un tercio a la mitad según [1]; 16 % en el estudio francés [4], que solo contó el uso fuera de las recomendaciones.
//   - Cuántas se reportan: de 6 a 10 % según [11]; menos de 5 % según [1]. Se publica la de [11], que es más reciente.
//   - Naranjo y OMS no coinciden siempre: concordancia pobre en 913 casos [7].
// Sin fuente abierta, y por eso fuera: dosis para el angioedema por IECA, dosis inmunomoduladoras en reacciones cutáneas graves y teléfono de COFEPRIS.

export const meta = {
  id: 'reacciones-adversas-farmacovigilancia',
  titulo: 'Reacciones adversas y farmacovigilancia',
  accent: '#7a4a2e'
};

export const definicionText = `<p style="margin:0 0 14px;">Una reacción adversa es <strong>un daño que causa un medicamento</strong> y que obliga a tratarlo, a cambiar la dosis o a suspenderlo.</p>
<p style="margin:0 0 14px;">Imita a casi cualquier enfermedad. Por eso, ante un síntoma nuevo, la pregunta es siempre la misma: <strong>¿y si es el fármaco?</strong></p>
<p style="margin:0;">Farmacovigilancia es lo que sigue: <strong>reconocerla, reportarla y evitar que se repita</strong>. En México, reportar es tarea de todo profesional de la salud. Basta la sospecha. Los plazos y formatos de este tema son los mexicanos; en otro país, revisa los de tu agencia.</p>`;
export const definicionCite = [1, 8];

export const bibliografia = [
  'Coleman JJ, Pontefract SK. Adverse drug reactions. Clin Med (Lond). 2016;16(5):481-485. doi:10.7861/clinmedicine.16-5-481',
  'Zazzara MB, Palmer K, Vetrano DL, Carfì A, Onder G. Adverse drug reactions in older adults: a narrative review of the literature. Eur Geriatr Med. 2021;12(3):463-473. doi:10.1007/s41999-021-00481-9',
  'Cosgrave N, Frydenlund J, Beirne F, Lee S, Faez I, Cahir C, et al. Hospital admissions due to adverse drug reactions and adverse drug events in older adults: a systematic review. Age Ageing. 2025;54(8):afaf231. doi:10.1093/ageing/afaf231',
  'Laroche ML, Gautier S, Polard E, Rabier MB, Chouchana L, Lebrun-Vignes B, et al. Incidence and preventability of hospital admissions for adverse drug reactions in France: A prospective observational study (IATROSTAT). Br J Clin Pharmacol. 2023;89(1):390-400. doi:10.1111/bcp.15510',
  'Mejía G, Saiz-Rodríguez M, Gómez de Olea B, Ochoa D, Abad-Santos F. Urgent Hospital Admissions Caused by Adverse Drug Reactions and Medication Errors: A Population-Based Study in Spain. Front Pharmacol. 2020;11:734. doi:10.3389/fphar.2020.00734',
  'Shukla AK, Jhaj R, Misra S, Ahmed SN, Nanda M, Chaudhary D. Agreement between WHO-UMC causality scale and the Naranjo algorithm for causality assessment of adverse drug reactions. J Family Med Prim Care. 2021;10(9):3303-3308. doi:10.4103/jfmpc.jfmpc_831_21',
  'Belhekar MN, Taur SR, Munshi RP. A study of agreement between the Naranjo algorithm and WHO-UMC criteria for causality assessment of adverse drug reactions. Indian J Pharmacol. 2014;46(1):117-120. doi:10.4103/0253-7613.125192',
  'Secretaría de Salud. Norma Oficial Mexicana NOM-220-SSA1-2016, Instalación y operación de la farmacovigilancia. Diario Oficial de la Federación. 19 de julio de 2017.',
  'Secretaría de Salud. Modificación a la Norma Oficial Mexicana NOM-220-SSA1-2016, Instalación y operación de la farmacovigilancia. Diario Oficial de la Federación. 30 de septiembre de 2020.',
  'Comisión Federal para la Protección contra Riesgos Sanitarios. ¿Cómo notificar una sospecha de reacción adversa, evento adverso o evento supuestamente atribuible a la vacunación o inmunización? gob.mx/cofepris. 31 de marzo de 2026.',
  'García-Abeijon P, Costa C, Taracido M, Herdeiro MT, Torre C, Figueiras A. Factors Associated with Underreporting of Adverse Drug Reactions by Health Care Professionals: A Systematic Review Update. Drug Saf. 2023;46(7):625-636. doi:10.1007/s40264-023-01302-7',
  'Yan A, Madigan L, Korman A, Shearer S, Dulmage B, Patel T, et al. Morbilliform Eruptions: Differentiating Low-Risk Drug Eruptions, Severe Cutaneous Adverse Reactions, Viral Eruptions, and Acute Graft-Versus-Host Disease. Am J Clin Dermatol. 2025;26(3):379-393. doi:10.1007/s40257-025-00924-0',
  'Hung SI, Mockenhaupt M, Blumenthal KG, Abe R, Ueta M, Ingen-Housz-Oro S, et al. Severe cutaneous adverse reactions. Nat Rev Dis Primers. 2024;10(1):30. doi:10.1038/s41572-024-00514-0',
  'Cardona V, Ansotegui IJ, Ebisawa M, El-Gamal Y, Fernandez Rivas M, Fineman S, et al. World allergy organization anaphylaxis guidance 2020. World Allergy Organ J. 2020;13(10):100472. doi:10.1016/j.waojou.2020.100472',
  'Rattay B, Benndorf RA. Drug-Induced Idiosyncratic Agranulocytosis - Infrequent but Dangerous. Front Pharmacol. 2021;12:727717. doi:10.3389/fphar.2021.727717',
  'Savage RD, Visentin JD, Bronskill SE, Wang X, Gruneir A, Giannakeas V, et al. Evaluation of a Common Prescribing Cascade of Calcium Channel Blockers and Diuretics in Older Adults With Hypertension. JAMA Intern Med. 2020;180(5):643-651. doi:10.1001/jamainternmed.2019.7087',
  'Growdon ME, Tjota N, Campbell R, Gayda P, Jing B, Deardorff WJ, et al. Decision-Making and Downstream Outcomes of the Gabapentinoid-Diuretic Prescribing Cascade. JAMA Netw Open. 2025;8(12):e2545274. doi:10.1001/jamanetworkopen.2025.45274',
  'Trubiano JA, Vogrin S, Chua KYL, Bourke J, Yun J, Douglas A, et al. Development and Validation of a Penicillin Allergy Clinical Decision Rule. JAMA Intern Med. 2020;180(5):745-752. doi:10.1001/jamainternmed.2020.0403',
  'Copaescu AM, Vogrin S, James F, Chua KYL, Rose MT, De Luca J, et al. Efficacy of a Clinical Decision Rule to Enable Direct Oral Challenge in Patients With Low-Risk Penicillin Allergy: The PALACE Randomized Clinical Trial. JAMA Intern Med. 2023;183(9):944-952. doi:10.1001/jamainternmed.2023.2986',
  'Mitri EA, Fletcher LR, Vogrin S, Barnes S, Powell N, Peter J, et al. Direct Oral Challenge for Penicillin Allergy: The International Network of Antibiotic Allergy Nations (iNAAN) Study. Clin Infect Dis. 2026;82(6):e1148-e1162. doi:10.1093/cid/ciag082'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Las cinco preguntas',
      tituloB: 'Cuándo sospechar',
      compensada: '¿Empezó después del fármaco? ¿Cambió algo más en esos días? ¿Mejoró al quitarlo? ¿Volvió al tomarlo otra vez? ¿Lo había usado antes sin problema?',
      descompensada: 'Caída, confusión, sangrado, somnolencia, debilidad o hipoglucemia sin otra causa. Creatinina, sodio o potasio alterados. Fiebre o erupción en las semanas que siguen a un fármaco nuevo.'
    },
    laboratorio: [
      { prueba: 'Biometría con diferencial', utilidad: 'Fiebre o dolor de garganta con un fármaco de riesgo: buscar neutropenia. Con exantema de alarma: eosinófilos y linfocitos atípicos.' },
      { prueba: 'Creatinina y electrolitos', utilidad: 'La lesión renal y el potasio o sodio alterados están entre las reacciones que más ingresos causan.' },
      { prueba: 'Enzimas hepáticas', utilidad: 'Con exantema de alarma. El hígado es el órgano que más se afecta en el DRESS.' },
      { prueba: 'Nivel del fármaco', utilidad: 'Una concentración tóxica apoya la causalidad.' }
    ],
    no_invasivos: [
      { metodo: 'Línea del tiempo', interpretacion: 'Escribir cada fármaco con su fecha de inicio, junto a la fecha del síntoma. Incluir venta libre y hierbas.', cutoff: 'Si el síntoma empezó antes, casi lo descarta' },
      { metodo: 'Retirar y observar', interpretacion: 'Mejorar al suspenderlo aumenta la sospecha. No mejorar no la descarta si el daño ya es permanente.', cutoff: 'Anotar la fecha de retiro' },
      { metodo: 'Volver a dar el fármaco', interpretacion: 'Si reaparece, la relación es casi segura. No se hace a propósito en reacciones graves.', cutoff: 'Solo con riesgo bajo' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Son tres preguntas distintas: <strong>qué tan probable</strong> es que sea el fármaco, <strong>qué tan grave</strong> es el daño y <strong>qué se hace</strong> con el tratamiento. Una reacción grave se atiende y se reporta aunque la causa solo sea posible.',
    escalas: [
      { nombre: 'Escala de Naranjo (calculadora disponible)', componentes: 'Diez preguntas', formula: 'De −4 a 13 puntos.', interpretacion: 'De 9 o más, definitiva. De 5 a 8, probable. De 1 a 4, posible. 0 o menos, dudosa.' },
      { nombre: 'Categoría OMS-UMC (calculadora disponible)', componentes: 'Tiempo · otra causa · respuesta al retirarlo', formula: 'Seis categorías. Es la que usa la norma mexicana.', interpretacion: 'Cierta, probable, posible, improbable, condicional o no evaluable.' },
      { nombre: '¿Qué hago con el fármaco? (calculadora disponible)', componentes: 'Cuadro clínico', formula: 'Ocho situaciones.', interpretacion: 'Suspender ya, bajar la dosis, reanudar o seguir con vigilancia.' },
      { nombre: '¿Cuándo tengo que notificar? (calculadora disponible)', componentes: 'Medicamento o vacuna · criterios de gravedad', formula: 'NOM-220 de México, tablas de 2020.', interpretacion: 'De 48 horas a 90 días, contados desde que se conoce el caso.' },
      { nombre: '¿Está completo mi reporte? (calculadora disponible)', componentes: 'Datos del caso', formula: 'NOM-220 de México, grados 0 a 3.', interpretacion: 'Dice qué falta para que el reporte sirva.' }
    ]
  },
  complicaciones: [
    {
      nombre: '¿Y si es el fármaco?', color: '#7a4a2e',
      figura: 'preguntas',
      modalLabels: { criterios_dx: 'Qué aumenta la sospecha' },
      definicion: 'Las reacciones adversas imitan enfermedades comunes. Si nadie pregunta por los fármacos, no se descubren.',
      epidemiologia: 'Causan cerca de 8 de cada 100 ingresos: 8,5 % en hospitales públicos de Francia y 8,4 % en un hospital de España.',
      criterios_dx: 'Empezó después del fármaco, no hay otra causa clara, mejora al suspenderlo y es un efecto ya conocido.',
      clinica: 'Lo más común al ingresar: sangrado, citopenias, lesión renal aguda, electrolitos alterados y caídas.',
      dx_diferencial: 'La enfermedad de base, otro fármaco, una interacción o una dosis equivocada. Haberlo tolerado antes no lo descarta.',
      tx_medico: 'Hacer la línea del tiempo de todos los fármacos. Sospechar primero de anticoagulantes, antiagregantes, diuréticos, antidiabéticos, AINE, antibióticos e inmunosupresores.',
      algoritmo: ['Síntoma nuevo', '¿Qué fármaco cambió?', '¿Coincide la fecha?', '¿Hay otra causa?', 'Decidir y reportar']
    },
    {
      nombre: 'Persona mayor: caídas, confusión y sangrado', color: '#7a4a2e',
      modalLabels: { criterios_dx: 'Tres formas de presentarse' },
      definicion: 'En la vejez, el fármaco rara vez se presenta con el cuadro del libro. Se presenta como un síndrome geriátrico.',
      epidemiologia: 'Entre 3 y 23 % de los ingresos de personas mayores, según el estudio. El riesgo sube con el número de fármacos: 13 % con dos, 58 % con cinco y 82 % con siete o más.',
      criterios_dx: 'Caída, delirium o sangrado en quien toma antitrombóticos, diuréticos o un IECA o ARA-II. En todos los casos, revisar la lista completa.',
      fisiopatologia: 'Hay menos agua corporal, el fármaco se elimina más lento y el cuerpo compensa peor. A eso se suman las interacciones.',
      tx_medico: 'Tratar todo síntoma nuevo como posible reacción. Empezar los fármacos nuevos a dosis baja y subir despacio.',
      criterios_tips: 'No agregar un fármaco antes de preguntar si se puede quitar uno. El método está en «Polifarmacia y deprescripción».',
      algoritmo: ['Caída, confusión o sangrado', 'Lista completa', '¿Cuál lo explica?', 'Bajar o quitar', 'Volver a revisar']
    },
    {
      nombre: 'La cascada: un fármaco para tapar otro', color: '#8a6a2e',
      figura: 'cascada',
      modalLabels: { criterios_dx: 'La pregunta que la rompe', clinica: 'Tres cascadas conocidas' },
      definicion: 'El efecto adverso se toma por una enfermedad nueva y se receta otro fármaco para tratarlo.',
      epidemiologia: 'Tras iniciar un calcioantagonista, 1,4 % recibió un diurético de asa en 90 días, contra 0,7 % con IECA o ARA-II. En 120 personas con gabapentina o pregabalina y edema, solo en 4 notas se pensó en el fármaco.',
      criterios_dx: '¿Este síntoma empezó después de otro fármaco? Si la respuesta es sí, se resuelve ese fármaco primero.',
      clinica: 'Amlodipino, edema, furosemida. Pregabalina, edema, furosemida. Antipsicótico, temblor y rigidez, antiparkinsoniano.',
      tx_farmacologico: 'Bajar o cambiar el fármaco que empezó la cascada. Después, retirar el que se agregó para taparla.',
      pronostico: 'De quienes recibieron el diurético por el edema de la gabapentina o la pregabalina, 23 % tuvo un posible daño en 60 días: riñón, mareo al pararse, electrolitos o caídas.',
      algoritmo: ['Síntoma nuevo', '¿Fármaco reciente?', 'No tapar', 'Cambiar el primero', 'Retirar el segundo']
    },
    {
      nombre: '¿Qué tan probable es?', color: '#3d5a73',
      modalLabels: { criterios_dx: 'Las categorías de la OMS' },
      definicion: 'La causalidad ordena la sospecha. No la convierte en certeza.',
      criterios_dx: 'Cierta: el tiempo encaja, no hay otra causa, mejora al retirarlo y el efecto es característico. Probable: otra causa es poco probable y mejora al retirarlo. Posible: también lo explica otra causa. Improbable: el tiempo no encaja y hay una explicación mejor.',
      epidemiologia: 'En 913 casos, Naranjo y la OMS concordaron poco. Las dos juzgaron «posible» más de 9 de cada 10.',
      tx_medico: 'Usar una sola escala y decir cuál. Para el daño hepático, el RUCAM está en «Hepatotoxicidad por fármacos». Para la necrólisis epidérmica se usa ALDEN.',
      criterios_tips: 'No esperar una categoría alta para actuar ni para reportar. «Posible» es suficiente.',
      algoritmo: ['¿El tiempo encaja?', '¿Hay otra causa?', '¿Mejoró al retirarlo?', 'Asignar categoría', 'Escribirla en la nota']
    },
    {
      nombre: 'Seis tipos de reacción', color: '#3d5a73',
      figura: 'tipos',
      modalLabels: { criterios_dx: 'Cómo reconocerlos' },
      definicion: 'El tipo de reacción dice qué hacer con el fármaco.',
      criterios_dx: 'A, aumentada: depende de la dosis y es la más común. B, bizarra: no depende de la dosis y es impredecible. C, crónica: por dosis acumulada. D, demorada: aparece mucho después. E, al suspenderlo. F, falla del efecto.',
      clinica: 'A: sangrado por warfarina. B: anafilaxia por penicilina. C: suprarrenal frenada por corticoide. D: discinesia tardía. E: isquemia al quitar el betabloqueador. F: anticonceptivo con un inductor enzimático.',
      tx_farmacologico: 'A: bajar la dosis o suspender. B: suspender y no volver a usarlo. C: retirar poco a poco. E: reanudar y bajar despacio. F: revisar dosis e interacciones.',
      criterios_tips: 'El tipo B es raro, pero mata más. Las letras no cubren todo: ayuda pensar también en dosis, tiempo y susceptibilidad.',
      algoritmo: ['¿Depende de la dosis?', '¿Es alérgica o rara?', '¿Apareció al suspender?', 'Elegir la conducta']
    },
    {
      nombre: 'Suspender, bajar o seguir', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Suspender hoy, sin discutir' },
      definicion: 'La primera decisión es sobre el fármaco. El resto del tratamiento viene después.',
      criterios_dx: 'Anafilaxia, exantema con signos de alarma, neutrófilos por debajo de 500 o cualquier daño que ponga en peligro la vida.',
      tx_medico: 'Si depende de la dosis y es leve, bajar y vigilar. Si el fármaco es indispensable, buscar otra familia antes de dejar a la persona sin tratamiento.',
      tx_farmacologico: 'Unas pocas reacciones tienen antídoto: naloxona para opioides, idarucizumab para dabigatrán y emulsión lipídica para anestésicos locales. Las dosis están en «Antídotos».',
      criterios_uci: 'Vía aérea comprometida, choque, sangrado grave, respiración lenta o piel que se desprende.',
      criterios_tips: 'Algunos fármacos dañan más si se quitan de golpe. La lista está en «Reconciliación medicamentosa».',
      algoritmo: ['¿Peligra la vida?', 'Suspender ya', '¿Depende de la dosis?', 'Bajar o cambiar', 'Escribir el plan']
    },
    {
      nombre: 'Anafilaxia por un fármaco', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Reconocerla', tx_farmacologico: 'Lo primero' },
      definicion: 'Reacción alérgica grave que empieza rápido y afecta la respiración o la circulación. Casi siempre hay piel, pero puede faltar.',
      epidemiologia: 'Las muertes por anafilaxia a fármacos son raras: de 0,05 a 0,51 por millón de personas al año.',
      criterios_dx: 'Minutos u horas después del fármaco: dificultad para respirar, presión baja o desmayo, con o sin ronchas.',
      laboratorio: 'Triptasa: empieza a subir a los 15 minutos y llega al máximo entre 1 y 2 horas. Un valor normal no la descarta, y nunca retrasa el tratamiento.',
      dx_diferencial: 'Angioedema por IECA, enrojecimiento por infusión rápida de vancomicina y desmayo.',
      tx_farmacologico: 'Adrenalina IM en la cara lateral del muslo: 0,01 mg/kg, máximo 0,5 mg. Repetir cada 5 a 15 minutos si no cede.',
      tx_medico: 'Suspender el fármaco. Acostar a la persona; sentarla si le cuesta respirar.',
      criterios_tips: 'El antihistamínico solo ayuda a la piel y el corticoide es de segunda línea. Ninguno sustituye a la adrenalina. El manejo completo está en «Anafilaxia».',
      algoritmo: ['Suspender', 'Adrenalina IM', 'Acostar', 'Repetir si no cede', 'Registrar la alergia', 'Reportar']
    },
    {
      nombre: 'Exantema: ¿bajo riesgo o alarma?', color: '#8a6a2e',
      figura: 'exantema',
      modalLabels: { criterios_dx: 'Signos de alarma' },
      definicion: 'Manchas y pápulas rojas que se juntan. Casi siempre es benigno. El trabajo es descartar el que no lo es.',
      epidemiologia: 'Es la forma más común: entre 50 y 95 % de las reacciones en la piel. El benigno aparece de 2 a 21 días después de empezar el fármaco.',
      criterios_dx: 'Cara hinchada, palmas o plantas, boca, ojos o genitales, color violáceo, ampollas o pústulas. Dolor en la piel, aun antes de las ampollas.',
      laboratorio: 'Sin alarma no hace falta. Con alarma: biometría con diferencial, enzimas hepáticas y creatinina.',
      dx_diferencial: 'Virus y, tras un trasplante de médula, enfermedad de injerto contra huésped. La biopsia no distingue bien una causa de otra al inicio.',
      tx_farmacologico: 'Sin alarma: identificar el fármaco más probable y valorar suspenderlo. Si es indispensable, se puede continuar con vigilancia. Se quita en unas 2 semanas.',
      criterios_tips: 'En piel oscura el rojo se nota poco. Buscar edema, calor, dolor y tono violáceo, y ver palmas y mucosas.',
      algoritmo: ['¿Cara o palmas?', '¿Mucosas?', '¿Violáceo, ampollas, pústulas?', 'Una sola basta', 'Suspender y pedir ayuda']
    },
    {
      nombre: 'Reacciones graves de la piel', color: '#8c2e3a',
      figura: 'graves',
      modalLabels: { criterios_dx: 'Separarlas por tiempo y piel' },
      definicion: 'Stevens-Johnson y necrólisis epidérmica, DRESS y pustulosis exantemática. El cuadro completo está en «Farmacodermias y eritrodermia».',
      epidemiologia: 'Mortalidad cercana a 20 % en Stevens-Johnson y necrólisis juntas, y de hasta 10 % en el DRESS.',
      criterios_dx: 'Pustulosis: unos 2 días, pústulas en pliegues. Stevens-Johnson y necrólisis: de 5 a 21 días, dolor, mucosas y ampollas. DRESS: de 2 a 8 semanas, cara hinchada, fiebre y daño de órganos.',
      clinica: 'Fármacos que más las causan: alopurinol, sulfas, carbamazepina, fenitoína, lamotrigina y AINE.',
      laboratorio: 'Biometría con diferencial, enzimas hepáticas y creatinina. En el DRESS hay eosinófilos altos y linfocitos atípicos.',
      tx_medico: 'Suspender el fármaco y trasladar a un centro con experiencia. Líquidos, temperatura, dolor y nutrición. Valoración de ojos.',
      tx_farmacologico: 'El soporte es la base. En el DRESS con órganos afectados se usan corticoides sistémicos. En la necrólisis, ningún inmunomodulador tiene evidencia sólida.',
      criterios_uci: 'Dificultad para respirar o desprendimiento extenso de la piel.',
      criterios_trasplante: 'Dermatología y oftalmología el mismo día.',
      algoritmo: ['Suspender ya', 'Medir piel despegada', 'Mucosas y ojos', 'Trasladar', 'No volver a darlo', 'Reportar']
    },
    {
      nombre: 'Fiebre y dolor de garganta: agranulocitosis', color: '#8c2e3a',
      modalLabels: { criterios_dx: 'Definirla', clinica: 'Fármacos que la causan' },
      definicion: 'El fármaco destruye los neutrófilos. Parece una gripe hasta que se pide la biometría.',
      epidemiologia: 'Rara: unos 7 casos por millón al año. Entre 70 y 97 % de las neutropenias graves se deben a un fármaco. Con clozapina llega a casi 1 % y con metimazol va de 0,3 a 0,7 %.',
      criterios_dx: 'Neutrófilos por debajo de 500/µL. La tríada es fiebre, dolor al tragar y llagas en la boca, pero la fiebre puede ser lo único.',
      clinica: 'Metamizol, metimazol y propiltiouracilo, clozapina, trimetoprima con sulfametoxazol, carbamazepina, sulfasalazina y muchos más.',
      laboratorio: 'Biometría con diferencial el mismo día en toda fiebre con uno de estos fármacos.',
      tx_farmacologico: 'Suspender el fármaco. Con fiebre o sepsis, antibiótico IV de amplio espectro de inmediato, como en la neutropenia febril. Filgrastim, 300 µg al día, se recomienda, aunque la evidencia es débil.',
      pronostico: 'Si se detecta a tiempo, los neutrófilos vuelven en 1 a 2 semanas.',
      criterios_tips: 'Con metamizol puede aparecer en días. Avisar a quien toma uno de estos fármacos: con fiebre, venir de inmediato.',
      prevencion: 'Clozapina: biometría cada semana hasta la semana 18 y después cada mes.',
      algoritmo: ['Fiebre con fármaco de riesgo', 'Biometría hoy', '¿Menos de 500?', 'Suspender', 'Antibiótico IV', 'No volver a darlo']
    },
    {
      nombre: '¿Puedo volver a darlo?', color: '#5a3a6b',
      modalLabels: { criterios_dx: 'Nunca', tx_medico: 'Sí, con cuidado' },
      definicion: 'Volver a dar el fármaco confirma la causa, pero puede matar. Depende de lo que pasó la primera vez.',
      criterios_dx: 'No repetir tras Stevens-Johnson, necrólisis, DRESS o agranulocitosis. Se evita de por vida, junto con los que puedan dar reacción cruzada.',
      tx_medico: 'Tras un exantema sin alarma, se puede valorar si hace falta. Tras un efecto por dosis, suele bastar una dosis menor.',
      fisiopatologia: 'Las células T guardan memoria. La segunda reacción puede ser más rápida y más grave.',
      criterios_tips: 'Una prueba cutánea o de laboratorio negativa no autoriza a repetirlo: ninguna descarta al culpable al 100 %.',
      algoritmo: ['¿Qué pasó antes?', '¿Hubo ampollas, órganos o neutropenia?', 'Si sí, nunca', 'Si no, valorar', 'Dejarlo escrito']
    },
    {
      nombre: '«Alérgico a la penicilina»', color: '#3f6b52',
      modalLabels: { criterios_dx: 'PEN-FAST' },
      definicion: 'Una etiqueta que casi siempre es falsa. Menos de 5 % de quienes la llevan son alérgicos de verdad.',
      criterios_dx: 'Reacción hace 5 años o menos, 2 puntos. Anafilaxia, angioedema o reacción grave de la piel, 2 puntos. Necesitó tratamiento, 1 punto. Menos de 3 es riesgo bajo.',
      epidemiologia: 'Con menos de 3 puntos, solo 3,7 % tuvo una prueba positiva. En 1573 personas que tomaron la penicilina bajo vigilancia, 95,5 % perdió la etiqueta y 0,4 % tuvo un evento grave.',
      tx_farmacologico: 'Con riesgo bajo, una dosis oral de prueba bajo vigilancia es tan segura como hacer antes pruebas cutáneas. Con reacción grave de la piel, no se prueba.',
      tx_medico: 'Al preguntar por una alergia, escribir siempre qué pasó, cuándo y qué tratamiento necesitó. La calculadora está en «Uso racional de antimicrobianos».',
      criterios_tips: 'Náusea o diarrea no son alergia. Si la prueba sale bien, borrar la etiqueta del expediente y avisar a la persona.',
      algoritmo: ['¿Qué pasó?', '¿Hace cuánto?', '¿Fue grave?', 'PEN-FAST', 'Probar o respetar', 'Corregir el expediente']
    },
    {
      nombre: 'Genes que avisan', color: '#5a3a6b',
      figura: 'genes',
      modalLabels: { criterios_dx: 'Pruebas con utilidad conocida' },
      definicion: 'Para unos pocos fármacos, una prueba genética predice la reacción antes de la primera dosis.',
      criterios_dx: 'Abacavir: HLA-B*57:01. Carbamazepina: HLA-B*15:02 en personas de origen asiático. Alopurinol: HLA-B*58:01. Azatioprina y mercaptopurina: TPMT.',
      epidemiologia: 'Cerca de 1 de cada 300 personas casi no tiene actividad de TPMT, y con azatioprina corre riesgo de falla de la médula.',
      tx_farmacologico: 'Con HLA-B*57:01 positivo no se da abacavir. En las poblaciones donde se busca, los portadores de los otros dos HLA reciben un fármaco distinto.',
      criterios_tips: 'Un resultado negativo no borra el riesgo. Con alopurinol, el riñón dañado también lo aumenta. Fuera de Asia, HLA-B*58:01 explica poco más de la mitad de los casos.',
      algoritmo: ['¿Está en la lista?', 'Prueba antes de empezar', '¿Positivo?', 'Otro fármaco', 'Vigilar aunque sea negativo']
    },
    {
      nombre: 'Notificar en México: qué y cuándo', color: '#3f6b52',
      figura: 'plazos',
      modalLabels: { criterios_dx: 'Una reacción es grave si', tx_medico: 'A quién', clinica: 'También se reporta', pronostico: 'Plazos' },
      definicion: 'La NOM-220 pide reportar toda sospecha, esperada o no. El plazo corre desde el día en que te enteras.',
      criterios_dx: 'Causa la muerte, pone en peligro la vida, hospitaliza o alarga la estancia, deja incapacidad, daña al recién nacido o el médico la considera importante.',
      tx_medico: 'A la unidad de farmacovigilancia del hospital o al Centro Nacional de Farmacovigilancia, de COFEPRIS. Cada institución tiene su plataforma. La persona puede reportar por su cuenta con la aplicación VigiRam, por correo o por teléfono.',
      pronostico: 'Grave: 7 días naturales. No grave: 90 días. Dos o más casos graves parecidos, en el mismo lugar y con el mismo lote: de inmediato, sin pasar de 48 horas.',
      clinica: 'Errores de medicación, falta de eficacia, sobredosis, abuso, uso fuera de indicación, sospecha de falsificación y exposición en embarazo o lactancia.',
      dx_diferencial: 'Grave no es lo mismo que severa. Grave habla de las consecuencias. Severa habla de la intensidad.',
      criterios_tips: 'Solo se reporta de 6 a 10 %. Lo que más frena es creer que solo cuentan las graves, dejarlo para después y querer estar seguro.',
      algoritmo: ['Sospecha', '¿Es grave?', 'Anotar el día en que te enteraste', 'Avisar a la unidad', 'Dar seguimiento']
    },
    {
      nombre: 'Un reporte que sirve', color: '#3f6b52',
      figura: 'reporte',
      modalLabels: { criterios_dx: 'Lo mínimo para que lo acepten' },
      definicion: 'Con cuatro datos ya se puede reportar. Con fechas, dosis y desenlace, el reporte permite juzgar la causa.',
      criterios_dx: 'Una persona identificable, la reacción, el fármaco sospechoso y quién reporta. En vacunas y biológicos, además, lote y laboratorio.',
      tx_medico: 'Agregar inicio de la reacción, inicio y fin del tratamiento, nombre genérico y comercial, dosis, vía, motivo, desenlace y antecedentes.',
      criterios_tips: 'No esperar a tenerlo completo. Se envía lo mínimo y se completa después: si queda en el mínimo, el seguimiento es obligatorio.',
      algoritmo: ['Cuatro datos', 'Enviar', 'Fechas', 'Dosis y desenlace', 'Completar']
    },
    {
      nombre: 'Reacción después de una vacuna', color: '#3d5a73',
      modalLabels: { criterios_dx: 'Plazos propios' },
      definicion: 'La norma mexicana la llama ESAVI: evento supuestamente atribuible a la vacunación o inmunización. Se reporta aunque no se sepa si la vacuna lo causó.',
      criterios_dx: 'Grave: de inmediato, sin pasar de 48 horas. No grave: 7 días naturales.',
      tx_medico: 'Anotar siempre lote y laboratorio. Guardar el frasco o fotografiar la etiqueta. La persona puede reportar con la aplicación VigiVac.',
      criterios_tips: 'Los plazos son más cortos que con un medicamento. Las unidades de farmacovigilancia tienen los suyos: 7 días para lo grave y 15 para lo no grave.',
      algoritmo: ['Síntoma tras la vacuna', '¿Es grave?', '48 horas o 7 días', 'Lote y laboratorio', 'Dar seguimiento']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Una reacción no termina cuando cede. Termina cuando queda escrita, reportada y explicada.',
    parametros: [
      'Fecha en que se suspendió el fármaco y cómo evolucionó',
      'Piel, mucosas y temperatura cada día si hubo exantema',
      'Biometría hasta que los neutrófilos se recuperen',
      'Enzimas hepáticas y creatinina si hubo signos de alarma',
      'Otro fármaco para la misma enfermedad',
      'Registro de la alergia: fármaco, reacción, fecha y gravedad',
      'Número del reporte y quién le da seguimiento'
    ],
    criterios_uci_general: 'Choque, vía aérea en riesgo, sangrado grave, neutropenia con sepsis o piel que se desprende.',
    criterios_tips_general: 'No escribir solo «alérgico a». Sin decir qué pasó, la etiqueta se queda para siempre y nadie puede revisarla.',
    criterios_trasplante_general: 'Dermatología ante ampollas o mucosas afectadas. Hematología con neutrófilos bajo 500. Alergología para revisar una etiqueta dudosa.',
    prevencion: '<strong>Antes de recetar</strong>, preguntar por reacciones previas y revisar riñón, hígado y otros fármacos. <strong>Al recetar</strong>, decir qué síntoma obliga a volver. <strong>Al alta</strong>, entregar por escrito el fármaco que no debe tomar. Lo demás está en «Interacciones farmacológicas relevantes» y «Ajuste de dosis en falla renal y hepática».'
  }
};

// Atribución por campo. Cada campo cita la fuente que sostiene su indicación principal.
export const compCites = {
  // [4]: "ADR-HA incidence was 8.5%"; hemorragia 8.8 %, hematológicas 6.5 %, riñón 6.3 %, electrolitos 6.0 %, caídas 5.2 %. [5]: 71 de 847 (8.4 %). [1] tabla 2.
  '¿Y si es el fármaco?': { definicion: [1], epidemiologia: [4, 5], criterios_dx: [1, 6], clinica: [4], dx_diferencial: [1], tx_medico: [1, 2] },
  // [3]: 3.3 a 23.1 %; caídas, delirium y sangrado; antitrombóticos, diuréticos y SRAA. [2]: "13% risk ... 58% and 82% when taking five and seven or more".
  'Persona mayor: caídas, confusión y sangrado': { definicion: [2], epidemiologia: [2, 3], criterios_dx: [3], fisiopatologia: [2], tx_medico: [2] },
  // [16]: 1.4 contra 0.7 %. [17]: 4 de 120 (3.3 %); 28 (23.3 %) con eventos en 60 días. [2]: antipsicótico y antiparkinsoniano.
  'La cascada: un fármaco para tapar otro': { definicion: [2, 16], epidemiologia: [16, 17], criterios_dx: [2, 16], clinica: [2, 16, 17], tx_farmacologico: [2, 16], pronostico: [17] },
  // [8] 8.1.7.1. [7]: kappa 0.143; "possible" 99.2 y 93.9 %. [12] y [13]: ALDEN.
  '¿Qué tan probable es?': { criterios_dx: [6, 8], epidemiologia: [7], tx_medico: [12, 13], criterios_tips: [6, 8] },
  // [2] tabla 1: tipos A a F con ejemplos y manejo. [1]: DoTS.
  'Seis tipos de reacción': { definicion: [2], criterios_dx: [2], clinica: [2], tx_farmacologico: [2], criterios_tips: [1, 2] },
  // [1] tabla 3: naloxona, idarucizumab y emulsión lipídica.
  'Suspender, bajar o seguir': { criterios_dx: [13, 14, 15], tx_medico: [1, 2], tx_farmacologico: [1] },
  // [14]: "0.01 mg/kg ... maximum total dose of 0.5 mg ... repeated every 5-15 min"; triptasa de 15 min a 3 h, máximo 1 a 2 h, "36-40% remaining <11.4".
  'Anafilaxia por un fármaco': { definicion: [14], epidemiologia: [14], criterios_dx: [14], laboratorio: [14], dx_diferencial: [14], tx_farmacologico: [14], tx_medico: [14], criterios_tips: [14] },
  // [12] tabla 1 y texto: "2 and 21 days"; "In the absence of high-risk features, additional workup is not necessary"; "not unreasonable to continue the putative drug if necessary".
  'Exantema: ¿bajo riesgo o alarma?': { definicion: [12], epidemiologia: [12], criterios_dx: [12], laboratorio: [12], dx_diferencial: [12], tx_farmacologico: [12], criterios_tips: [12] },
  // [12] tabla 2: tiempos. [13]: mortalidad ~20 % y hasta 10 %; "early diagnosis, prompt withdrawal ... and supportive care remain the cornerstone".
  'Reacciones graves de la piel': { epidemiologia: [13], criterios_dx: [12, 13], clinica: [12, 13], laboratorio: [12], tx_medico: [13], tx_farmacologico: [13], criterios_uci: [13] },
  // [15]: 7.2 por millón; 70 a 97 %; clozapina casi 1 %; tiostáticos 0.3 a 0.7 %; filgrastim 300 µg/d; normaliza en 1 a 2 semanas; clozapina semanal hasta la semana 18.
  'Fiebre y dolor de garganta: agranulocitosis': { definicion: [15], epidemiologia: [15], criterios_dx: [15], clinica: [15], laboratorio: [15], tx_farmacologico: [15], pronostico: [15], criterios_tips: [15], prevencion: [15] },
  // [13]: "lifelong avoidance of the suspected triggers and potentially cross-reactive medications"; "none ... provides a 100% negative predictive value". [15]: reexposición no aceptable. [12]: "rechallenge can be considered if needed".
  '¿Puedo volver a darlo?': { definicion: [1, 13], criterios_dx: [12, 13, 15], tx_medico: [2, 12], fisiopatologia: [13], criterios_tips: [13] },
  // [19]: "Fewer than 5% ... truly allergic"; 0.5 % en ambos grupos. [18]: 17 de 460 (3.7 %). [20]: 1502 de 1573 (95.5 %), 6 eventos graves (0.4 %).
  '«Alérgico a la penicilina»': { definicion: [19], criterios_dx: [18], epidemiologia: [18, 20], tx_farmacologico: [19, 20] },
  // [13]: asociaciones y recomendaciones. [1] tabla 1: TPMT, 1 de cada 300.
  'Genes que avisan': { definicion: [1, 13], criterios_dx: [1, 13], epidemiologia: [1], tx_farmacologico: [13], criterios_tips: [13] },
  // [8]: 7.7.1, 8.1.2.1, 8.1.5.1 y 8.1.6. [9]: tabla 1 de 2020. [10]: medios para notificar. [11]: 6 a 10 % y motivos.
  'Notificar en México: qué y cuándo': { definicion: [8, 9], criterios_dx: [8], tx_medico: [8, 10], pronostico: [9], clinica: [8], dx_diferencial: [8], criterios_tips: [11] },
  // [8]: 8.1.3 y 8.1.4, grados 0 a 3; 8.1.8.1, seguimiento obligatorio del grado 0.
  'Un reporte que sirve': { definicion: [8], criterios_dx: [8], tx_medico: [8], criterios_tips: [8] },
  // [9]: tabla 2 de 2020.
  'Reacción después de una vacuna': { definicion: [8], criterios_dx: [9], tx_medico: [8, 10], criterios_tips: [9] }
};

export const estigmasTitulo = 'Pistas de que es el fármaco';
export const estigmas = [
  { s: 'Tobillos hinchados sin falla cardiaca', p: 'Amlodipino, gabapentina o pregabalina', desc: 'Antes de dar un diurético, cambiar el fármaco.' },
  { s: 'Cara hinchada con exantema', p: 'DRESS', desc: 'De 2 a 8 semanas después del fármaco. Pedir eosinófilos y enzimas hepáticas.' },
  { s: 'Piel que duele', p: 'Stevens-Johnson en su inicio', desc: 'Duele antes de que salgan ampollas. Revisar boca, ojos y genitales.' },
  { s: 'Pústulas pequeñas en pliegues', p: 'Pustulosis exantemática', desc: 'Unos 2 días después de un antibiótico.' },
  { s: 'Fiebre y llagas en la boca', p: 'Agranulocitosis', desc: 'Metamizol, metimazol o clozapina. Biometría el mismo día.' },
  { s: 'Temblor y rigidez nuevos', p: 'Antipsicótico', desc: 'Parece Parkinson. No agregar otro fármaco para taparlo.' }
];

export const escalaRefs = {
  'Escala de Naranjo (calculadora disponible)': [6],
  'Categoría OMS-UMC (calculadora disponible)': [6, 8],
  '¿Qué hago con el fármaco? (calculadora disponible)': [1, 2, 12, 13, 14, 15],
  '¿Cuándo tengo que notificar? (calculadora disponible)': [8, 9],
  '¿Está completo mi reporte? (calculadora disponible)': [8]
};
export const escalaCalc = {
  'Escala de Naranjo (calculadora disponible)': 'naranjo',
  'Categoría OMS-UMC (calculadora disponible)': 'causalidadOms',
  '¿Qué hago con el fármaco? (calculadora disponible)': 'conductaRam',
  '¿Cuándo tengo que notificar? (calculadora disponible)': 'plazoNotificar',
  '¿Está completo mi reporte? (calculadora disponible)': 'gradoReporte'
};

export const compGroups = [
  { title: 'Reconocerla', items: ['¿Y si es el fármaco?', 'Persona mayor: caídas, confusión y sangrado', 'La cascada: un fármaco para tapar otro', '¿Qué tan probable es?', 'Seis tipos de reacción'] },
  { title: 'Las que no esperan', items: ['Suspender, bajar o seguir', 'Anafilaxia por un fármaco', 'Exantema: ¿bajo riesgo o alarma?', 'Reacciones graves de la piel', 'Fiebre y dolor de garganta: agranulocitosis'] },
  { title: 'Que no se repita', items: ['¿Puedo volver a darlo?', '«Alérgico a la penicilina»', 'Genes que avisan'] },
  { title: 'Reportarla', items: ['Notificar en México: qué y cuándo', 'Un reporte que sirve', 'Reacción después de una vacuna'] }
];

export const complicacionesIntro = 'Dieciséis fichas: cómo sospechar del fármaco, qué hacer en las reacciones graves, cuándo no volver a darlo y cómo reportarlo en México.';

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
  tx_farmacologico: 'El fármaco',
  tx_intervencionista: 'Si no basta',
  criterios_uci: 'Alarma',
  criterios_tips: 'Errores que evitar',
  criterios_trasplante: 'A quién llamar',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'No hay una prueba que lo confirme. <strong>El diagnóstico sale de una línea del tiempo bien hecha.</strong>';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Sospechar' },
  { id: 'clasificacion', label: 'Herramientas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Vigilancia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Síntoma nuevo con un fármaco', color: '#7a4a2e', target: 'definicion' },
  branches: [
    { title: '¿Coincide la fecha?', sub: 'Línea del tiempo', color: '#3d5a73', target: 'diagnostico', leaves: [] },
    { title: '¿Peligra la vida?', sub: 'Piel, vía aérea, neutrófilos', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Sí', sub: 'Suspender ya y tratar', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'No', sub: 'Bajar, cambiar o vigilar', color: '#3f6b52', target: 'clasificacion' }
    ] },
    { title: '¿Qué tan probable es?', sub: 'Naranjo u OMS', color: '#8a6a2e', target: 'clasificacion', leaves: [] },
    { title: 'Reportar', sub: 'Con la sospecha basta', color: '#3f6b52', target: 'seguimiento', leaves: [
      { title: 'Grave', sub: '7 días', color: '#8c2e3a', target: 'clasificacion' },
      { title: 'No grave', sub: '90 días', color: '#3f6b52', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 4], laboratorio: [4, 6, 12, 15], no_invasivos: [1, 13] };
export const clasificacionCite = [6, 8];
export const seguimientoCite = [1, 8, 12, 15];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#5a3a6b', CAFE = '#7a4a2e';
const cabeza = (x, w, t, color) => `
  <rect x="${x}" y="8" width="${w}" height="36" rx="7" fill="${color}"/>
  <text x="${x + w / 2}" y="31" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`;
const fila = (i, a, b, color) => `
  ${i % 2 ? '' : `<rect x="6" y="${50 + i * 36}" width="468" height="36" fill="var(--panel)"/>`}
  <text x="16" y="${73 + i * 36}" font-size="14" fill="var(--ink)">${a}</text>
  <rect x="232" y="${62 + i * 36}" width="5" height="13" rx="2" fill="${color}"/>
  <text x="246" y="${73 + i * 36}" font-size="14" font-weight="700" fill="var(--ink)">${b}</text>`;
const tabla = (id, titulo, h1, h2, color, filas) => `<svg viewBox="0 0 480 ${56 + filas.length * 36}" role="img" aria-labelledby="${id}-t ${id}-d">
      <title id="${id}-t">${titulo}</title>
      <desc id="${id}-d">${filas.map(f => `${f[0]}: ${f[1]}`).join('. ')}.</desc>
      ${cabeza(6, 216, h1, color)}${cabeza(226, 248, h2, color)}
      ${filas.map((f, i) => fila(i, f[0], f[1], f[2])).join('')}
    </svg>`;
const paso = (y, color, t, s) => `
  <rect x="6" y="${y}" width="468" height="58" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="58" rx="2" fill="${color}"/>
  <text x="22" y="${y + 24}" font-size="15" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="22" y="${y + 45}" font-size="13.5" fill="var(--ink)">${s}</text>`;

// Barra de tiempo de la figura de reacciones graves: 1 día = 7 px desde x = 30, hasta el día 60.
const dia = d => 30 + d * 7;
const barra = (y, a, b, color, t, s) => `
  <text x="14" y="${y}" font-size="14" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="466" y="${y}" font-size="14" text-anchor="end" fill="var(--ink)">${s}</text>
  <rect x="30" y="${y + 10}" width="420" height="16" rx="4" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${dia(a)}" y="${y + 10}" width="${(b - a) * 7}" height="16" rx="4" fill="${color}"/>`;

export const figuras = {
  preguntas: {
    titulo: 'Cinco preguntas ante un síntoma nuevo',
    fuente: 'Coleman 2016 (dibujo propio).',
    html: tabla('pq', 'Qué significa cada respuesta', 'Pregunta', 'Si la respuesta es sí', CAFE, [
      ['¿Empezó después?', 'Condición necesaria', AZUL], ['¿Hay otra causa?', 'Baja la sospecha', VERDE], ['¿Mejoró al quitarlo?', 'Sube la sospecha', AMBAR],
      ['¿Volvió al repetirlo?', 'Casi lo confirma', ROJO], ['¿Lo toleró antes?', 'La baja, no la descarta', VERDE]
    ])
  },
  cascada: {
    titulo: 'Cómo se arma una cascada',
    fuente: 'Savage 2020 y Growdon 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 272" role="img" aria-labelledby="cs-t cs-d">
      <title id="cs-t">La cascada del edema</title>
      <desc id="cs-d">Amlodipino causa edema, el edema se trata con furosemida y la furosemida causa mareo, caída o daño renal. Se rompe cambiando el amlodipino.</desc>
      ${paso(6, AZUL, '1. Amlodipino', 'Se receta por presión alta')}
      ${paso(72, AMBAR, '2. Edema de tobillos', 'Es efecto del fármaco. Aquí se rompe la cascada')}
      ${paso(138, ROJO, '3. Furosemida', 'Se da como si fuera una enfermedad nueva')}
      ${paso(204, ROJO, '4. Daño nuevo', 'Mareo al pararse, caída, riñón, electrolitos')}
    </svg>`
  },
  tipos: {
    titulo: 'El tipo dice qué hacer',
    fuente: 'Zazzara 2021 (dibujo propio).',
    html: tabla('tp', 'Seis tipos de reacción y su conducta', 'Tipo', 'Qué hacer', AZUL, [
      ['A: depende de la dosis', 'Bajar o suspender', AMBAR], ['B: alérgica o rara', 'Suspender, no repetir', ROJO], ['C: dosis acumulada', 'Retirar poco a poco', AMBAR],
      ['D: aparece tarde', 'A menudo sin remedio', MORADO], ['E: al suspenderlo', 'Reanudar, bajar lento', AZUL], ['F: falla del efecto', 'Dosis e interacciones', VERDE]
    ])
  },
  exantema: {
    titulo: '¿Dónde y cómo es la erupción?',
    fuente: 'Yan 2025 (dibujo propio).',
    html: tabla('ex', 'Bajo riesgo contra alarma', 'Bajo riesgo', 'Alarma', AMBAR, [
      ['Sobre todo en el tronco', 'Cara, palmas o plantas', ROJO], ['Mucosas sanas', 'Boca, ojos o genitales', ROJO], ['Un solo tono de rojo', 'Violáceo o púrpura', ROJO],
      ['Sin ampollas', 'Ampollas o pústulas', ROJO], ['Sin edema', 'Cara u orejas hinchadas', ROJO]
    ])
  },
  graves: {
    titulo: '¿Cuántos días después del fármaco?',
    fuente: 'Yan 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="gv-t gv-d">
      <title id="gv-t">Tiempo de aparición de las reacciones de la piel</title>
      <desc id="gv-d">Exantema benigno, de 2 a 21 días. Pustulosis exantemática, los primeros 2 días. Stevens-Johnson y necrólisis, de 5 a 21 días. DRESS, de 14 a 56 días.</desc>
      ${barra(22, 2, 21, VERDE, 'Exantema benigno', '2 a 21 días')}
      ${barra(72, 0, 2, AMBAR, 'Pustulosis exantemática', 'primeros 2 días')}
      ${barra(122, 5, 21, ROJO, 'Stevens-Johnson y necrólisis', '5 a 21 días')}
      ${barra(172, 14, 56, MORADO, 'DRESS', '2 a 8 semanas')}
      <text x="30" y="224" font-size="13" fill="var(--ink)">Día 0</text>
      <text x="${dia(30)}" y="224" font-size="13" text-anchor="middle" fill="var(--ink)">Día 30</text>
      <text x="450" y="224" font-size="13" text-anchor="end" fill="var(--ink)">Día 60</text>
    </svg>`
  },
  genes: {
    titulo: 'Fármaco, gen y lo que evita',
    fuente: 'Hung 2024 y Coleman 2016 (dibujo propio).',
    html: tabla('gn', 'Pruebas genéticas antes de un fármaco', 'Fármaco y gen', 'Qué predice', MORADO, [
      ['Abacavir: B*57:01', 'Hipersensibilidad', ROJO], ['Carbamazepina: B*15:02', 'Stevens-Johnson', ROJO], ['Alopurinol: B*58:01', 'Reacción cutánea grave', ROJO], ['Azatioprina: TPMT', 'Falla de la médula', AMBAR]
    ])
  },
  plazos: {
    titulo: 'Plazos para el personal de salud',
    fuente: 'NOM-220 de México, tablas de 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 272" role="img" aria-labelledby="pz-t pz-d">
      <title id="pz-t">Plazos de notificación</title>
      <desc id="pz-d">Dos o más casos graves semejantes del mismo lote o una vacuna con reacción grave: 48 horas. Medicamento, grave: 7 días naturales. Vacuna, no grave: 7 días. Medicamento, no grave: 90 días.</desc>
      ${paso(6, ROJO, '48 horas como máximo', 'Vacuna y grave, o varios casos graves del mismo lote')}
      ${paso(72, AMBAR, '7 días: medicamento y grave', 'Muerte, riesgo vital, hospital, incapacidad')}
      ${paso(138, AMBAR, '7 días: vacuna y no grave', 'Con lote y laboratorio')}
      ${paso(204, VERDE, '90 días: medicamento y no grave', 'También cuenta, aunque sea un efecto conocido')}
    </svg>`
  },
  reporte: {
    titulo: 'De lo mínimo a lo completo',
    fuente: 'NOM-220-SSA1-2016, México (dibujo propio).',
    html: `<svg viewBox="0 0 480 272" role="img" aria-labelledby="rp-t rp-d">
      <title id="rp-t">Grados de información de un reporte</title>
      <desc id="rp-d">Grado 0, persona, reacción, fármaco y quien reporta. Grado 1, además fechas. Grado 2, además nombre, dosis, motivo, desenlace, historia, lote y laboratorio. Grado 3, además el resultado de volver a darlo.</desc>
      ${paso(6, ROJO, 'Grado 0: ya se puede enviar', 'Persona, reacción, fármaco y quién reporta')}
      ${paso(72, AMBAR, 'Grado 1: con fechas', 'Inicio de la reacción, inicio y fin del fármaco')}
      ${paso(138, VERDE, 'Grado 2: con detalle', 'Nombre, dosis, motivo, desenlace, historia y lote')}
      ${paso(204, AZUL, 'Grado 3: con reexposición', 'Solo si ya ocurrió. No se provoca para el reporte')}
    </svg>`
  }
};
