// topics/tumores-hepaticos/content.js - lesiones benignas del hígado, quistes, absceso, carcinoma hepatocelular, otros malignos y metástasis.
//
// FUENTES (base 1): 1 AASLD carcinoma hepatocelular 2023 · 2 BSG 2024 · 3 BEACON-HCC 2026 · 4 BCLC, actualización 2022 · 5 Corea KLCA-NCC 2022
//   6 ESGAR, imagen 2024 · 7 Fibrolamelar 2026 · 8 Quiste simple, Corea 2025 · 9 Masas benignas 2024 · 10 Adenoma 2024 · 11 Hemangioma 2020
//   12 Tumores benignos 2025 · 13 Carcinoma roto 2022 · 14 Absceso piógeno 2026 · 15 Hemangioendotelioma, expertos 2021
//   16 Metástasis colorrectales, consenso europeo 2023 · 17 Angiosarcoma 2024 · 18 ALBI 2021 · 19 PAGE-B y mPAGE-B 2022
//
// DISCREPANCIAS ENTRE FUENTES, y qué se eligió:
//   Inmunoterapia después de operar o quemar el tumor: [1] la recomendaba si el riesgo es alto; [2] pide más seguimiento; [3], la más nueva, dice que no se dé. Se sigue a [3].
//   Lesión menor de 1 cm: [1] repetir en 3 a 6 meses; [2] a los 3 meses. Se dice «3 a 6 meses».
//   AFP: [1] 20 ng/mL o en ascenso; [2] no fija un corte. Se usa el de [1].
//   Radioembolización: [2] y [4] la ponen como alternativa a la quimioembolización; [3] la sube a preferente en varios grupos. Se dicen como opciones que elige el equipo.
//   Diagnóstico por imagen sin biopsia: [5] lo acepta también en hepatitis C crónica sin cirrosis; [1] y [6], no. Se sigue a [1] y [6].
//   Hemangioma: [12] dice que no hace falta seguimiento a ningún tamaño; [9] sugiere una imagen a los 6 a 12 meses si es grande. Se dicen las dos.
//     Biopsia: [11] no la recomienda; [12] riesgo bajo si hay duda. Se dice «solo si la imagen no aclara».
//   PAGE-B: vigilar desde 10 ([2] y texto de [1]); la tabla de [1] dice «mayor de 10». Se usa 10 o más.
//   Varices antes de bevacizumab: endoscopia en los 6 meses previos en [1] y [2].
//
// HUECOS: no hay guía de sociedad para el absceso piógeno ([14] lo dice): su tratamiento es de expertos. Angiosarcoma: solo series retrospectivas.
//   El metabolismo de la hiperamonemia en el fibrolamelar se menciona sin dosis. Las dosis de los fármacos contra el cáncer las fija oncología.
// NO SE DUPLICA: Child-Pugh, figura de BCLC, ascitis y varices («Cirrosis»); colangiocarcinoma intrahepático («Neoplasias del páncreas y vía biliar»);
//   amebiano e hidatidosis («Parasitosis intestinales y tisulares»); hígado poliquístico («Enfermedad renal poliquística»); hepatitis por inmunoterapia («Hepatotoxicidad por fármacos»).

export const meta = { id: 'tumores-hepaticos', titulo: 'Tumores hepáticos y carcinoma hepatocelular', accent: '#6b3f2a' };

export const definicionText = `<p style="margin:0 0 14px;">Una mancha en el hígado puede ser un quiste, un tumor benigno, un cáncer que nació ahí o una <strong>metástasis</strong>. La primera pregunta no es «¿qué se ve?», sino <strong>«¿en qué hígado está?»</strong>.</p>
<p style="margin:0 0 14px;">En una persona sana, sin cáncer previo, la mayoría es benigna. En un hígado con <strong>cirrosis</strong>, un nódulo de 1 cm o más se estudia como cáncer hasta demostrar lo contrario.</p>
<p style="margin:0 0 14px;">El cáncer primario más común es el <strong>carcinoma hepatocelular</strong>. Más de 9 de cada 10 aparecen en una enfermedad crónica del hígado, así que se puede buscar antes de que dé síntomas: <strong>ultrasonido y alfafetoproteína cada 6 meses</strong>.</p>
<p style="margin:0;">Tres errores frecuentes: puncionar antes de ver bien la imagen, confiar en una alfafetoproteína normal, y tratar el tumor sin mirar cómo está el hígado.</p>`;
export const definicionCite = [1, 2, 9];

export const bibliografia = [
  'Singal AG, Llovet JM, Yarchoan M, Mehta N, Heimbach JK, Dawson LA, et al. AASLD Practice Guidance on prevention, diagnosis, and treatment of hepatocellular carcinoma. Hepatology. 2023;78:1922-1965. doi:10.1097/HEP.0000000000000466',
  'Suddle A, Reeves H, Hubner R, Marshall A, Rowe I, Tiniakos D, et al. British Society of Gastroenterology guidelines for the management of hepatocellular carcinoma in adults. Gut. 2024;73:1235-1268. doi:10.1136/gutjnl-2023-331695',
  'Singal AG, Agopian VG, Dawson LA, El-Khoueiry A, Finn RS, Halazun K, et al. BEACON-HCC: Best evidence and North American consensus on treatment allocation for hepatocellular carcinoma. Hepatology. 2027;85:339-352. doi:10.1097/HEP.0000000000001834',
  'Reig M, Forner A, Rimola J, Ferrer-Fàbrega J, Burrel M, Garcia-Criado Á, et al. BCLC strategy for prognosis prediction and treatment recommendation: The 2022 update. J Hepatol. 2022;76:681-693. doi:10.1016/j.jhep.2021.11.018',
  'Korean Liver Cancer Association, National Cancer Center Korea. 2022 KLCA-NCC Korea practice guidelines for the management of hepatocellular carcinoma. Clin Mol Hepatol. 2022;28:583-705. doi:10.3350/cmh.2022.0294',
  'Cannella R, Zins M, Brancatelli G. ESR Essentials: diagnosis of hepatocellular carcinoma-practice recommendations by ESGAR. Eur Radiol. 2024;34:2127-2139. doi:10.1007/s00330-024-10606-w',
  'O\'Neill AF, Zeme EL, Abou-Alfa GK, Baretti M, Bondoc AJ, Church A, et al. Clinical guideline for the diagnosis and treatment of fibrolamellar carcinoma. Hepatology. 2026;84:1209-1228. doi:10.1097/HEP.0000000000001700',
  'Rho SY, Lee JM, Park MS, Kang WH, Byun Y, Lee SJ, et al. Diagnosis, treatment and prognosis of simple hepatic cyst: Clinical practice guideline. Ann Hepatobiliary Pancreat Surg. 2025;29:218-225. doi:10.14701/ahbps.25-070',
  'Reguram R, Ghonge A, Tse J, Dhanasekaran R. Practical approach to diagnose and manage benign liver masses. Hepatol Commun. 2024;8:e0560. doi:10.1097/HC9.0000000000000560',
  'Poetter-Lang S, Ba-Ssalamah A, Bastati N, Ba-Ssalamah SA, Hodge JC, Brancatelli G, et al. Hepatocellular adenoma update: diagnosis, molecular classification, and clinical course. Br J Radiol. 2024;97:1740-1754. doi:10.1093/bjr/tqae180',
  'Leon M, Chavez L, Surani S. Hepatic hemangioma: What internists need to know. World J Gastroenterol. 2020;26:11-20. doi:10.3748/wjg.v26.i1.11',
  'Ha Y. Diagnosis and Management of Benign Liver Tumors. Korean J Gastroenterol. 2025;85:314-318. doi:10.4166/kjg.2025.046',
  'Xia F, Ndhlovu E, Zhang M, Chen X, Zhang B, Zhu P. Ruptured Hepatocellular Carcinoma: Current Status of Research. Front Oncol. 2022;12:848903. doi:10.3389/fonc.2022.848903',
  'Zaoui M, Lefort A, Rossi G. Pyogenic Liver Abscess: An Update on Epidemiology, Diagnosis, and Treatment. United European Gastroenterol J. 2026;14:e70316. doi:10.1002/ueg2.70316',
  'Stacchiotti S, Miah AB, Frezza AM, Messiou C, Morosi C, Caraceni A, et al. Epithelioid hemangioendothelioma, an ultra-rare cancer: a consensus paper from the community of experts. ESMO Open. 2021;6:100170. doi:10.1016/j.esmoop.2021.100170',
  'Siriwardena AK, Serrablo A, Fretland ÅA, Wigmore SJ, Ramia-Angel JM, Malik HZ, et al. Multisocietal European consensus on the terminology, diagnosis, and management of patients with synchronous colorectal cancer and liver metastases. Br J Surg. 2023;110:1161-1170. doi:10.1093/bjs/znad124',
  'Rojas S, Rey Chaves CE, Robledo S, Conde D, Sabogal Olarte JC. Primary hepatic angiosarcoma: a systematic review. Ann Med Surg (Lond). 2024;86:1601-1605. doi:10.1097/MS9.0000000000001584',
  'Demirtas CO, D\'Alessio A, Rimassa L, Sharma R, Pinato DJ. ALBI grade: Evidence for an improved model for liver functional estimation in patients with hepatocellular carcinoma. JHEP Rep. 2021;3:100347. doi:10.1016/j.jhepr.2021.100347',
  'Ferreira da Silva AC, Cunha-Silva M, Sevá-Pereira T, Mazo DF. Evaluation of the Hepatocellular Carcinoma Predictive Scores PAGE-B and mPAGE-B among Brazilian Patients with Chronic Hepatitis B Virus Infection. Viruses. 2022;14:1968. doi:10.3390/v14091968'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Sin enfermedad del hígado',
      tituloB: 'Con cirrosis o hepatitis B',
      compensada: 'Casi siempre un hallazgo en un ultrasonido pedido por otra razón. Preguntar por <strong>anticonceptivos, andrógenos, cáncer previo, viajes y fiebre</strong>. Con esos datos y una buena imagen se resuelve la mayoría.',
      descompensada: 'El cáncer pequeño no da síntomas: por eso se vigila. Sospecharlo si la cirrosis <strong>se descompensa sin causa</strong>, si baja de peso, si aparece dolor en el lado derecho o si la vena porta se tapa. Dolor súbito con choque: tumor roto.'
    },
    laboratorio: [
      { prueba: 'Alfafetoproteína (AFP)', utilidad: 'Se usa con el ultrasonido, no en lugar de él. Preocupa desde 20 ng/mL o si va subiendo. Es normal en más de 40 % de los carcinomas.' },
      { prueba: 'Bilirrubina, albúmina, INR y plaquetas', utilidad: 'Dicen cuánto hígado queda. Con ellas se calculan Child-Pugh y ALBI.' },
      { prueba: 'Hepatitis B (HBsAg) y hepatitis C', utilidad: 'Buscan la causa. El HBsAg es obligado antes de tratar un carcinoma: la hepatitis B puede reactivarse.' },
      { prueba: 'Biometría, proteína C reactiva y cultivos', utilidad: 'Si hay fiebre: absceso o quiste infectado. La biometría detecta un sangrado.' },
      { prueba: 'Serología de amiba, hidatidosis o fasciola', utilidad: 'Según el lugar donde vive o a donde viajó, antes de puncionar.' }
    ],
    no_invasivos: [
      { metodo: 'Ultrasonido', interpretacion: 'Distingue quiste de sólido. Con AFP encuentra 61 de cada 100 carcinomas. Falla en obesidad e hígado muy nodular.', cutoff: 'Nódulo de 1 cm o más con cirrosis: TAC o resonancia' },
      { metodo: 'Ultrasonido con contraste', interpretacion: 'Muy bueno para hemangioma, hiperplasia y absceso. Depende de quien lo hace.', cutoff: 'Lavado antes de 60 segundos: no es un hepatocelular típico' },
      { metodo: 'Biopsia', interpretacion: 'Acierta de 70 a 93 %; en lesiones de menos de 2 cm, cerca de 60 %. Si sale negativa, no descarta.', cutoff: 'Se complica cerca de 3 %' }
    ],
    imagen: [
      { modalidad: 'TAC en varias fases', hallazgos: 'Fase arterial, portal y tardía. El patrón típico del carcinoma: brilla en la arterial y luego se apaga (lavado).' },
      { modalidad: 'Resonancia con contraste', hallazgos: 'Ve más que la TAC: 82 contra 66 de cada 100 carcinomas. Es la mejor para aclarar una lesión benigna.' },
      { modalidad: 'Contraste hepatobiliar', hallazgos: 'Lo retiene la hiperplasia nodular focal. Casi siempre lo pierden el adenoma, el hemangioma, el carcinoma y las metástasis.' },
      { modalidad: 'TAC de tórax', hallazgos: 'Para buscar metástasis cuando el carcinoma ya no es muy temprano. PET y gammagrafía ósea no son de rutina.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Cuatro preguntas. <strong>¿Hay urgencia?</strong> Fiebre, dolor súbito o hipotensión. <strong>¿Es líquida o sólida?</strong> Lo dice el ultrasonido. <strong>¿Hay cirrosis, hepatitis B o cáncer previo?</strong> Cambia lo que significa la misma imagen. <strong>Si es carcinoma: ¿cómo están el tumor, el hígado y el paciente?</strong> Los tres deciden juntos.',
    escalas: [
      { nombre: 'Carcinoma hepatocelular: ¿a quién vigilar? (calculadora disponible)', componentes: 'Cirrosis · hepatitis B · edad y sexo · familia · estado general', formula: 'Ultrasonido y AFP cada 6 meses.', interpretacion: 'Solo si el hallazgo se podría tratar.' },
      { nombre: 'PAGE-B: riesgo con hepatitis B (calculadora disponible)', componentes: 'Edad · sexo · plaquetas', formula: 'De 0 a 25 puntos.', interpretacion: '9 o menos: bajo. 10 a 17: intermedio. 18 o más: alto.' },
      { nombre: 'Resultado de la vigilancia: qué sigue (calculadora disponible)', componentes: 'Tamaño del nódulo · AFP · calidad del ultrasonido', formula: '1 cm o AFP de 20 ng/mL.', interpretacion: 'Pasa el corte: TAC o resonancia en varias fases.' },
      { nombre: 'LI-RADS: ¿es LR-5? (calculadora disponible)', componentes: 'Riesgo · tamaño · realce arterial · lavado · cápsula · crecimiento', formula: 'Solo en cirrosis, hepatitis B crónica o carcinoma previo.', interpretacion: 'LR-5: carcinoma sin necesidad de biopsia.' },
      { nombre: 'ALBI: reserva del hígado (calculadora disponible)', componentes: 'Albúmina · bilirrubina', formula: '(log10 bilirrubina en µmol/L × 0.66) − (albúmina en g/L × 0.085)', interpretacion: 'Grado 1: −2.60 o menos. Grado 2: hasta −1.39. Grado 3: mayor de −1.39.' },
      { nombre: 'BCLC: etapa del carcinoma hepatocelular (calculadora disponible)', componentes: 'Tumor · hígado · estado general', formula: 'Etapas 0, A, B, C y D.', interpretacion: 'Da el pronóstico y la primera opción de tratamiento.' },
      { nombre: 'Milán: ¿puede ir a trasplante? (calculadora disponible)', componentes: 'Número · tamaño · AFP · invasión', formula: 'Uno de hasta 5 cm, o 2 a 3 de hasta 3 cm.', interpretacion: 'Si se pasa por poco, se intenta reducir el tumor antes.' },
      { nombre: 'Carcinoma avanzado: primera línea (calculadora disponible)', componentes: 'Child-Pugh · ECOG · varices · autoinmunidad · trasplante', formula: 'Primero la endoscopia, luego bevacizumab.', interpretacion: 'Con riesgo de sangrar: durvalumab con tremelimumab.' },
      { nombre: 'Adenoma: ¿operar o vigilar? (calculadora disponible)', componentes: 'Sexo · tamaño · subtipo · crecimiento', formula: '5 cm o β-catenina.', interpretacion: 'En un hombre se quita a cualquier tamaño.' },
      { nombre: 'Absceso o quiste infectado: ¿drenar? (calculadora disponible)', componentes: 'Tipo · tamaño · gas · fiebre a las 48 h · defensas', formula: 'Quiste: mayor de 5 cm. Absceso: mayor de 3 cm.', interpretacion: 'El absceso se punciona siempre que se pueda, aunque sea chico.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Lesión hepática hallada por casualidad',
      color: '#3d5a73',
      definicion: 'Masa o quiste que aparece en un estudio pedido por otra razón.',
      epidemiologia: 'Muy común. En personas sin enfermedad del hígado la mayoría es quiste simple, hemangioma o hiperplasia nodular focal.',
      clinica: 'Casi nunca da síntomas. Dolor, fiebre, pérdida de peso o anemia obligan a pensar en otra cosa.',
      criterios_dx: 'Dos pasos. <strong>Uno: líquida o sólida</strong>, con ultrasonido. <strong>Dos: si es sólida o compleja</strong>, resonancia o TAC en varias fases. Con cirrosis, hepatitis B o cáncer previo la misma imagen se lee distinto.',
      laboratorio: 'Pruebas hepáticas, que suelen ser normales en las benignas. Hepatitis B y C. AFP si hay enfermedad del hígado.',
      imagen: 'Un quiste simple no necesita más que el ultrasonido. Para lo sólido, la resonancia aclara más que la TAC.',
      dx_diferencial: 'Grasa focal, absceso, metástasis, carcinoma hepatocelular, colangiocarcinoma intrahepático, linfoma.',
      tx_medico: 'Pedir los estudios previos: una lesión igual desde hace años tranquiliza. Explicar al paciente qué es y si necesita control.',
      tx_farmacologico: 'No aplica',
      criterios_uci: 'Fiebre, dolor súbito, hipotensión o caída de la hemoglobina.',
      criterios_tips: 'No puncionar a ciegas: un hidatídico puede causar anafilaxia y una neoplasia mucinosa puede sembrarse.',
      algoritmo: ['Ultrasonido: ¿líquida o sólida?', 'Quiste simple sin síntomas: terminar aquí.', 'Preguntar por cirrosis, hepatitis B, cáncer, hormonas y viajes.', 'Sólida o compleja: resonancia o TAC en varias fases.', 'Si no se aclara: equipo y, a veces, biopsia.']
    },
    {
      nombre: 'Hemangioma hepático',
      color: '#3f6b52',
      definicion: 'Ovillo de vasos llenos de sangre lenta. Es la masa sólida benigna más común del hígado.',
      epidemiologia: 'De 3 a 20 % de la población, más en mujeres de 30 a 50 años.',
      clinica: 'Ninguna, casi siempre. Los muy grandes pueden dar peso, dolor o saciedad temprana.',
      criterios_dx: 'En la TAC o la resonancia <strong>se llena de la orilla al centro</strong>: primero manchas en el borde, luego el resto. En la resonancia T2 brilla como un foco. Con ese patrón no hace falta biopsia.',
      laboratorio: 'Normal. En uno gigante con sangrado o moretones: plaquetas, fibrinógeno, tiempo de protrombina y dímero D.',
      imagen: 'Ultrasonido: mancha blanca, redonda y bien delimitada. Los de menos de 1 cm pueden brillar de golpe y confundir.',
      dx_diferencial: 'Metástasis muy vascular, carcinoma hepatocelular, angiosarcoma. Es raro en un hígado con cirrosis: ahí, desconfiar.',
      tx_medico: 'Nada, si es típico y no da síntomas. No hace falta suspender anticonceptivos ni evitar el embarazo.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Solo si los síntomas se deben a él, si comprime o si se complica: cirugía; embolización si no se puede operar.',
      criterios_uci: 'Síndrome de Kasabach-Merritt: plaquetas bajas y coagulación consumida en un hemangioma gigante. Rotura: menos de 1 %.',
      criterios_tips: 'La biopsia solo entra si la imagen no aclara.',
      criterios_trasplante: 'Típico y pequeño: sin control. Si es grande, algunos piden una imagen a los 6 a 12 meses; otros no lo ven necesario.',
      pronostico: 'Excelente. No se vuelve cáncer.'
    },
    {
      nombre: 'Hiperplasia nodular focal',
      color: '#3f6b52',
      definicion: 'Células normales del hígado que crecen en exceso alrededor de una arteria anormal. No es un tumor verdadero.',
      epidemiologia: 'De 0.3 a 3 % de la población. Unas 7 mujeres por cada hombre, sobre todo de 30 a 50 años. Los anticonceptivos no la causan.',
      clinica: 'Casi siempre un hallazgo. Un tercio o menos refiere molestia. El 85 % mide menos de 5 cm.',
      criterios_dx: 'Resonancia con <strong>contraste hepatobiliar</strong>: la lesión lo retiene y sigue clara al final. Acierta en 97 de cada 100. Brilla pareja en la fase arterial y no se lava.',
      laboratorio: 'Pruebas hepáticas normales o casi. No tiene marcador.',
      imagen: 'La cicatriz central famosa se ve en solo 1 de cada 5.',
      dx_diferencial: 'Adenoma (pierde el contraste hepatobiliar), carcinoma fibrolamelar (también tiene cicatriz), metástasis vascular.',
      tx_medico: 'Tranquilizar. Se pueden usar anticonceptivos y embarazarse.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Rara vez: síntomas claros por la lesión o duda que la biopsia no resolvió.',
      criterios_tips: 'Distinguirla del adenoma es lo que importa: una se olvida y la otra puede sangrar.',
      criterios_trasplante: 'Diagnóstico seguro: sin control. Si queda duda con un adenoma, repetir la imagen a los 6 a 12 meses.',
      pronostico: 'No se vuelve cáncer y casi nunca sangra.'
    },
    {
      nombre: 'Adenoma hepatocelular',
      color: '#8a6a2e',
      definicion: 'Tumor benigno de hepatocitos que responde a las hormonas. Puede <strong>sangrar</strong> o <strong>volverse cáncer</strong>.',
      fisiopatologia: 'Hay subtipos. El inflamatorio es el más común y puede sangrar. El HNF1A tiene grasa y bajo riesgo. El de β-catenina con mutación en el exón 3 es el que más se maligniza.',
      epidemiologia: 'Raro: 30 a 40 casos por millón en quien usa anticonceptivos largo tiempo, contra 1 por millón en quien no.',
      factores_riesgo: ['Anticonceptivos con estrógeno', 'Obesidad y síndrome metabólico', 'Andrógenos o anabólicos', 'Enfermedad por depósito de glucógeno', 'Diabetes familiar tipo MODY 3'],
      clinica: 'Hallazgo, dolor en el lado derecho o, a veces, un sangrado como primer aviso.',
      criterios_dx: 'Resonancia, que además sugiere el subtipo. La biopsia sirve si el resultado cambia la conducta, sobre todo para buscar β-catenina.',
      laboratorio: 'GGT y proteína C reactiva suelen subir en el inflamatorio. AFP normal; si está alta, pensar en carcinoma.',
      dx_diferencial: 'Hiperplasia nodular focal, carcinoma hepatocelular bien diferenciado, metástasis.',
      tx_medico: 'Suspender estrógenos y andrógenos, y bajar de peso. Muchos se encogen.',
      tx_farmacologico: 'Retirar el anticonceptivo con estrógeno y ofrecer un método sin hormonas. No hay un fármaco que lo quite.',
      tx_intervencionista: '<strong>Hombre: operar a cualquier tamaño.</strong> Mujer: operar si tiene β-catenina, si mide más de 5 cm o crece más de 20 % después de 6 meses de cambios.',
      criterios_uci: 'Dolor súbito, hipotensión o caída de la hemoglobina: sangrado.',
      criterios_tips: 'Embarazo: ultrasonido en cada trimestre. Un adenoma pequeño no obliga a interrumpirlo ni a evitarlo.',
      criterios_trasplante: 'Mujer con menos de 5 cm: resonancia a los 6 meses de los cambios, al año y luego cada año.'
    },
    {
      nombre: 'Adenoma que sangra',
      color: '#8c3a34',
      definicion: 'Sangrado dentro del tumor o hacia el abdomen.',
      epidemiologia: 'Pasa en más de 20 % de los que miden más de 5 cm. También se ha visto más en la menstruación y el embarazo.',
      clinica: 'Dolor súbito en la parte alta del abdomen, a veces hacia el hombro. Palidez, taquicardia o choque.',
      criterios_dx: 'TAC con contraste si está estable: muestra la sangre, el tumor y si sigue saliendo.',
      dx_diferencial: 'Carcinoma roto, embarazo ectópico, aneurisma roto, hemangioma roto, úlcera perforada.',
      tx_medico: 'Biometría repetida, cruce de sangre, coagulación y prueba de embarazo. Reponer sangre, revertir anticoagulantes y avisar a radiología intervencionista y cirugía.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Embolización primero. La cirugía de urgencia se deja para cuando no se controla: tiene más riesgo que la programada.',
      criterios_uci: 'Todo sangrado con choque o que necesita transfusión.',
      criterios_tips: 'No operar pronto el tumor por reflejo: la sangre se reabsorbe y el adenoma puede encogerse.',
      criterios_trasplante: 'Nueva imagen a los 3 a 6 meses. Entonces se decide si se quita lo que queda.'
    },
    {
      nombre: 'Quiste hepático simple',
      color: '#3d5a73',
      definicion: 'Bolsa de líquido claro, de pared muy delgada, que no se comunica con la bilis.',
      epidemiologia: 'De 2.5 a 18 % de los adultos, más con la edad y en mujeres.',
      clinica: 'Casi siempre ninguna. Los grandes pueden dar peso, saciedad o dolor.',
      criterios_dx: 'Basta el ultrasonido: negro, redondo, sin tabiques, pared que no se ve y brillo detrás. Si tiene tabiques, pared gruesa o nódulos ya no es simple: resonancia o TAC.',
      laboratorio: 'No se necesita. Tampoco se analiza el líquido de rutina.',
      dx_diferencial: 'Neoplasia mucinosa quística, quiste hidatídico, absceso, hamartomas biliares, hígado poliquístico (ver «Enfermedad renal poliquística»), enfermedad de Caroli.',
      tx_medico: 'Tranquilizar y no repetir estudios.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Solo con síntomas: abrir el techo del quiste por laparoscopia, o aspirar y poner un esclerosante. Aspirar solo no basta: se vuelve a llenar.',
      criterios_tips: 'El éxito se mide por el alivio del paciente, no por el tamaño del quiste.',
      criterios_trasplante: 'Sin síntomas: ningún control. Después de tratarlo, nueva imagen solo si los síntomas regresan.'
    },
    {
      nombre: 'Quiste infectado o que sangra',
      color: '#8c3a34',
      definicion: 'Las dos complicaciones de un quiste que ya existía.',
      clinica: '<strong>Infección:</strong> fiebre sin otra causa y dolor sobre el hígado. <strong>Sangrado:</strong> dolor súbito e intenso, sin fiebre y casi siempre sin choque.',
      criterios_dx: 'Infección: segura si el líquido tiene pus o bacterias. Probable con fiebre, dolor, proteína C reactiva alta, hemocultivo positivo, gas o pared gruesa. Sangrado: el ultrasonido ve material dentro; la resonancia lo confirma.',
      laboratorio: 'Biometría, proteína C reactiva y hemocultivos antes del antibiótico.',
      imagen: 'Gas dentro de un quiste que nadie puncionó: infección.',
      dx_diferencial: 'Absceso, neoplasia mucinosa quística, colangitis, quiste hidatídico infectado.',
      tx_medico: 'En el sangrado: analgésico y observar; no se punciona. Si toma antitrombóticos, pausar de 1 a 2 semanas según su riesgo de trombosis.',
      tx_farmacologico: 'Infección: ciprofloxacino, una cefalosporina de tercera generación o ambos, de 4 a 6 semanas. No alargar para prevenir otra.',
      tx_intervencionista: 'Drenar si la fiebre pasa de 38.5 °C a las 48 horas, si el germen es resistente, si hay defensas muy bajas, si se ve gas o si mide más de 5 cm.',
      criterios_uci: 'Sepsis, choque o rotura al abdomen.',
      criterios_tips: 'Un quiste que sangró muestra tabiques y material dentro: parece tumor. Comparar con estudios previos.'
    },
    {
      nombre: 'Neoplasia mucinosa quística del hígado',
      color: '#8a6a2e',
      definicion: 'Quiste con moco y tejido que puede volverse cáncer. Antes se llamaba cistadenoma.',
      epidemiologia: 'Rara. Casi siempre una sola lesión.',
      clinica: 'A diferencia del quiste simple, suele crecer y dar dolor o saciedad.',
      criterios_dx: 'Pared gruesa, <strong>tabiques, nódulos</strong> o material dentro, y a veces conductos biliares dilatados por arriba. Se decide con la resonancia.',
      laboratorio: 'Serología de hidatidosis antes de tocarlo: la imagen se parece.',
      dx_diferencial: 'Quiste simple que sangró, quiste hidatídico, metástasis quística, absceso.',
      tx_medico: 'Enviar a cirugía hepatobiliar.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Quitarlo completo. Destecharlo no basta.',
      criterios_tips: '<strong>No puncionar ni biopsiar:</strong> rara vez da el diagnóstico y puede sembrar el peritoneo.',
      pronostico: 'Bueno si se quita entero antes de que invada.'
    },
    {
      nombre: 'Absceso hepático piógeno',
      color: '#8c3a34',
      definicion: 'Pus en el hígado por bacterias. El de amiba está en «Parasitosis intestinales y tisulares».',
      fisiopatologia: 'Llega por la vía biliar (30 a 60 %), por la vena porta desde el intestino (10 a 20 %), por vecindad o por la sangre. A veces no se encuentra el origen.',
      epidemiologia: 'Muere hasta 10 % en el primer mes. Entre 10 y 20 % recae.',
      factores_riesgo: ['Cálculos, tumor o stent en la vía biliar', 'Diabetes: riesgo 3 veces mayor', 'Cáncer digestivo o hepatobiliar', 'Trasplante de hígado', 'Embolización o ablación reciente'],
      clinica: 'Fiebre y dolor en el lado derecho están juntos en menos de la mitad. Puede ser solo fiebre y mal estado.',
      criterios_dx: 'Ultrasonido y TAC con contraste: hueco con borde que brilla y un halo oscuro (doble diana). Hay gas en 1 de cada 5. <strong>Puncionar siempre que se pueda</strong>, sin importar el tamaño: el cultivo sale en 75 a 85 %.',
      laboratorio: 'Hemocultivos, que son positivos en 30 a 50 %. Proteína C reactiva alta casi siempre. Las pruebas hepáticas son normales en 1 de cada 5. Serología de amiba según el riesgo.',
      dx_diferencial: 'Absceso amebiano, metástasis necrótica, colangiocarcinoma, quiste infectado, hidatidosis.',
      tx_medico: 'Buscar el origen: vía biliar, colon, dientes y corazón. Colonoscopia si crecen varios gérmenes del intestino o no hay causa clara.',
      tx_farmacologico: 'Cefalosporina de tercera generación con metronidazol, intravenosa. Ampliar si viene del hospital, tiene stent, trasplante o está grave. Paso a vía oral a los 7 a 10 días si mejoró. En total, cerca de 4 semanas.',
      tx_intervencionista: 'Drenaje guiado por imagen, sobre todo si pasa de 3 cm. Un catéter funciona mejor que una sola aspiración. Si la vía biliar está tapada, destaparla pronto.',
      criterios_uci: 'Choque, falla de órganos o rotura al abdomen.',
      criterios_tips: '<em>Klebsiella</em> hipervirulenta: un solo absceso, sin origen, a menudo en un diabético. Puede ir a <strong>ojo, meninges y pulmón</strong>: preguntar por la vista.',
      criterios_trasplante: 'Imagen al final y a los 3 meses. La cavidad tarda semanas en cerrar: por sí sola no obliga a más antibiótico. Un nódulo que no cierra puede ser un tumor.'
    },
    {
      nombre: 'Vigilancia del hígado en riesgo',
      color: '#a8562a',
      definicion: 'Buscar el carcinoma hepatocelular en quien no tiene síntomas, para hallarlo cuando aún se cura.',
      epidemiologia: 'Con cirrosis el riesgo es de 1 a 8 % cada año, según la causa.',
      factores_riesgo: ['Cirrosis de cualquier causa', 'Hepatitis B, incluso sin cirrosis', 'Hepatitis C, también curada si ya hay cirrosis', 'Alcohol, tabaco, obesidad y diabetes', 'Hemocromatosis y aflatoxinas'],
      clinica: 'Ninguna: ese es el momento para buscarlo.',
      criterios_dx: '<strong>Vigilar:</strong> cirrosis con Child A o B, y Child C solo si espera trasplante. Hepatitis B sin cirrosis: hombre mayor de 40 o mujer mayor de 50 de zona endémica, familiar con carcinoma, origen africano o PAGE-B de 10 o más.',
      laboratorio: 'AFP junto con el ultrasonido, <strong>cada 6 meses</strong>.',
      imagen: 'Si el ultrasonido no deja ver bien el hígado, usar resonancia o TAC.',
      tx_medico: 'Vacuna contra hepatitis B. Dejar alcohol y tabaco. Bajar de peso y controlar la diabetes. El café parece proteger.',
      tx_farmacologico: 'Tratar la hepatitis B y la C baja el riesgo. No dar estatina, aspirina ni metformina solo para prevenir el carcinoma.',
      criterios_tips: 'Hepatitis C curada con cirrosis: la vigilancia sigue de por vida. Con fibrosis F3 curada o hígado graso sin cirrosis no se recomienda de rutina.',
      criterios_trasplante: 'No vigilar si no se podría tratar: hígado muy dañado sin opción de trasplante, o paciente muy limitado por otra enfermedad.',
      prevencion: 'Una lista con fecha del próximo ultrasonido vale más que la mejor resonancia tarde.'
    },
    {
      nombre: 'Nódulo nuevo o AFP alta en la vigilancia',
      color: '#a8562a',
      definicion: 'Un estudio de vigilancia que sale de lo normal.',
      clinica: 'Sin síntomas. Preguntar si dejó el antiviral: un brote de hepatitis también sube la AFP.',
      criterios_dx: '<strong>Nódulo de 1 cm o más, o AFP de 20 ng/mL o más o en ascenso:</strong> TAC o resonancia en varias fases. <strong>Menor de 1 cm:</strong> repetir ultrasonido y AFP en 3 a 6 meses; si sigue igual dos veces, volver a cada 6 meses.',
      laboratorio: 'Repetir la AFP y ver la tendencia. Por encima de 200 ng/mL casi siempre es cáncer, pero menos de 4 de cada 10 carcinomas llegan ahí. Pruebas hepáticas y carga viral.',
      imagen: 'Ultrasonido mal visto por grasa o nódulos: no es un ultrasonido normal. Pasar a resonancia o TAC.',
      dx_diferencial: 'Nódulo de regeneración, nódulo displásico, hemangioma, brote de hepatitis, embarazo, tumor de células germinales, cáncer gástrico.',
      tx_medico: 'Dar la cita del estudio en la misma consulta. Anotar quién revisa el resultado.',
      tx_farmacologico: 'No aplica',
      criterios_tips: 'AFP alta con ultrasonido limpio también obliga a TAC o resonancia.'
    },
    {
      nombre: 'Carcinoma hepatocelular: cómo se confirma',
      color: '#a8562a',
      definicion: 'El único cáncer sólido común que se puede confirmar con la pura imagen, si el paciente está en riesgo.',
      fisiopatologia: 'El tumor se alimenta de la arteria; el hígado sano, de la porta. Por eso brilla primero y se apaga después.',
      criterios_dx: 'Válido en <strong>cirrosis, hepatitis B crónica o carcinoma previo</strong>. De 20 mm o más: realce arterial más lavado, cápsula o crecimiento. De 10 a 19 mm: realce más lavado o crecimiento. Eso es <strong>LR-5</strong>: 95 a 99 % de certeza.',
      laboratorio: 'AFP de base: ayuda a clasificar y a seguir. No confirma sola. HBsAg y pruebas hepáticas.',
      imagen: 'LR-3: repetir en 3 a 6 meses. LR-4: equipo, biopsia o imagen antes de 3 meses. LR-M: es maligno, pero quizá no hepatocelular; biopsia.',
      dx_diferencial: 'Colangiocarcinoma intrahepático, metástasis, nódulo displásico, hiperplasia nodular focal, adenoma.',
      tx_medico: 'Presentar el caso en un equipo de hígado antes de tratar.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Biopsia obligada <strong>si no hay cirrosis</strong>, si la imagen no es típica y, para la guía británica, antes de dar tratamiento sistémico. Siembra o sangra en cerca de 3 %.',
      criterios_tips: 'Una biopsia negativa no descarta. Si la imagen preocupa: repetirla o seguir de cerca.'
    },
    {
      nombre: 'Carcinoma hepatocelular: etapa y reserva del hígado',
      color: '#a8562a',
      definicion: 'Aquí se tratan dos enfermedades: el cáncer y el hígado. La etapa BCLC junta tumor, hígado y estado general.',
      criterios_dx: '<strong>0:</strong> uno de 2 cm o menos. <strong>A:</strong> uno de cualquier tamaño, o hasta 3 de 3 cm o menos. <strong>B:</strong> varios que pasan de eso. <strong>C:</strong> invade vasos, salió del hígado o ya causa síntomas (ECOG 1 o 2). <strong>D:</strong> ECOG 3 o 4, o hígado muy dañado sin trasplante.',
      laboratorio: 'Bilirrubina, albúmina, INR, plaquetas, creatinina y AFP. Con albúmina y bilirrubina se obtiene ALBI, que separa mejor a los Child A.',
      imagen: 'TAC o resonancia del hígado en varias fases y TAC de tórax si no es muy temprano.',
      dx_diferencial: 'Trombo de la porta: el tumoral ensancha la vena y brilla en la fase arterial; el de sangre, no.',
      tx_medico: 'Buscar ascitis, encefalopatía y varices. Preguntar qué puede hacer en un día normal. Revisar nutrición y masa muscular.',
      tx_farmacologico: 'No aplica',
      criterios_tips: 'Ascitis o encefalopatía indican mala reserva aunque el puntaje se vea aceptable.',
      pronostico: 'Mediana de vida esperada: más de 5 años en 0 y A, 2.5 años en B, 2 años en C y 3 meses en D.'
    },
    {
      nombre: 'Carcinoma temprano: operar o quemar el tumor',
      color: '#5a4a7a',
      definicion: 'Etapas 0 y A. La meta es curar.',
      criterios_dx: '<strong>Resección:</strong> un tumor, hígado que funciona y sin hipertensión portal importante. <strong>Ablación:</strong> hasta 3 cm; por debajo de 2 cm da resultados parecidos a operar. Varios nódulos o hipertensión portal: pensar en trasplante.',
      laboratorio: 'Bilirrubina y plaquetas: menos de 100,000 sugiere hipertensión portal. AFP antes y después.',
      imagen: 'Medir el hígado que quedaría. Buscar venas invadidas y nódulos vecinos.',
      tx_medico: 'Tratar la causa del hígado. Con hepatitis B, antiviral antes de operar.',
      tx_farmacologico: 'No dar inmunoterapia después de una cirugía o ablación completa: la evidencia nueva no mostró beneficio sostenido.',
      tx_intervencionista: 'Sin cirrosis, la resección es lo primero, aun en tumores grandes. Si no se puede operar ni quemar: quimioembolización, radioembolización o radioterapia dirigida.',
      criterios_uci: 'Después de la cirugía: ascitis, ictericia o encefalopatía por hígado insuficiente.',
      criterios_tips: 'El tamaño solo no quita la opción de operar. Importa si invade vasos y cuánto hígado queda.',
      criterios_trasplante: 'TAC o resonancia y AFP cada 3 a 6 meses. Vuelve en más de la mitad de los operados.',
      pronostico: 'Bien elegidos, más de 60 a 70 % vive a los 5 años.'
    },
    {
      nombre: 'Carcinoma y trasplante de hígado',
      color: '#5a4a7a',
      definicion: 'Quita el tumor y también el hígado enfermo que lo produjo.',
      criterios_dx: '<strong>Milán:</strong> un tumor de hasta 5 cm, o 2 a 3 de hasta 3 cm cada uno, sin invadir vasos ni salir del hígado. Si se pasa por poco, se reduce con tratamiento local y se vuelve a medir.',
      laboratorio: 'AFP mayor de 1,000 ng/mL: no se trasplanta hasta bajarla a menos de 500 con tratamiento.',
      imagen: 'TAC o resonancia cada 3 meses mientras espera. TAC de tórax.',
      tx_medico: 'Referir pronto. Alcohol, tabaco, corazón, red de apoyo y otros cánceres se valoran al mismo tiempo.',
      tx_farmacologico: 'No usar inmunoterapia después del trasplante: puede hacer que se pierda el injerto y causar la muerte.',
      tx_intervencionista: 'Si la espera pasa de 6 meses: ablación, quimioembolización o radioembolización para que no crezca.',
      criterios_tips: 'Un tumor de menos de 2 cm no da prioridad en la lista. Se puede quemar o vigilar de cerca.',
      criterios_trasplante: 'Contraindican: vasos grandes invadidos o metástasis.',
      pronostico: 'A 5 años vive más de 70 %. El tumor regresa en 10 a 15 %, mucho menos que tras operar.'
    },
    {
      nombre: 'Carcinoma intermedio: tratar por la arteria',
      color: '#5a4a7a',
      definicion: 'Varios nódulos dentro del hígado, sin invadir vasos, en un paciente sin síntomas (BCLC B).',
      fisiopatologia: 'La quimioembolización mete quimioterapia y tapa la arteria del tumor. La radioembolización deja esferas con radiación.',
      criterios_dx: 'Tres caminos. <strong>Podría entrar a trasplante:</strong> reducir y valorar. <strong>Nódulos definidos y buena porta:</strong> tratar por la arteria. <strong>Difuso, en los dos lados o demasiado tumor:</strong> tratamiento sistémico.',
      laboratorio: 'Bilirrubina por debajo de 2 mg/dL, albúmina y creatinina antes de cada sesión.',
      imagen: 'Medir la respuesta a las 6 semanas de quimioembolizar y a las 12 de radioembolizar. Cuenta lo que aún brilla, no solo el tamaño.',
      tx_medico: 'Hidratar, cuidar el riñón y vigilar ascitis y encefalopatía después de cada sesión.',
      tx_farmacologico: 'Si no es candidato o falló: atezolizumab con bevacizumab, o durvalumab con tremelimumab. Ver la ficha del carcinoma avanzado.',
      tx_intervencionista: 'No embolizar con cirrosis descompensada, invasión de vasos grandes o tumor fuera del hígado.',
      criterios_uci: 'Fiebre que no cede, ictericia o encefalopatía después del procedimiento.',
      criterios_tips: 'Si una o dos sesiones no lo controlan, cambiar de tratamiento. Insistir gasta el hígado.',
      pronostico: 'Mediana de unos 2.5 años.'
    },
    {
      nombre: 'Carcinoma avanzado: tratamiento sistémico',
      color: '#5a4a7a',
      definicion: 'Invade vasos, salió del hígado o ya no responde al tratamiento local.',
      criterios_dx: 'Se ofrece con <strong>Child A y ECOG 0 o 1</strong>. Con Child B se decide caso por caso. Con Child B avanzado o C, o ECOG 3 o 4, hace más daño que bien.',
      laboratorio: 'HBsAg y carga viral, pruebas hepáticas, tiroides, glucosa, creatinina y proteína en orina.',
      imagen: 'TAC de tórax, abdomen y pelvis. <strong>Endoscopia en los 6 meses previos</strong> si se piensa en bevacizumab.',
      tx_medico: 'Tratar las varices: ligadura o carvedilol. Integrar cuidados paliativos desde el inicio.',
      tx_farmacologico: 'Primera línea: <strong>atezolizumab con bevacizumab</strong>. Con varices de riesgo o sangrado reciente: <strong>durvalumab con tremelimumab</strong>. Sin inmunoterapia: sorafenib o lenvatinib. Después: cabozantinib o regorafenib; ramucirumab si la AFP es de 400 ng/mL o más.',
      criterios_uci: 'Sangrado por varices; colitis, neumonitis o hepatitis por inmunoterapia.',
      criterios_tips: 'Diarrea, tos, ictericia o debilidad con inmunoterapia: pensar en inflamación por el fármaco y avisar a oncología el mismo día.',
      criterios_trasplante: 'Presión arterial y proteína en orina con bevacizumab o lenvatinib. Manos y pies con sorafenib.',
      pronostico: 'Mediana de 16 a 19 meses en los estudios con inmunoterapia combinada.'
    },
    {
      nombre: 'Carcinoma terminal: tratar los síntomas',
      color: '#5a4a7a',
      definicion: 'Etapa D: paciente en cama casi todo el día, o hígado muy dañado sin opción de trasplante.',
      clinica: 'Dolor en el hígado, ascitis, comezón, confusión, falta de apetito y cansancio.',
      criterios_dx: 'Antes de llamarlo etapa D, preguntar si <strong>algo se puede corregir</strong>: infección, sangrado, ascitis a tensión, un sedante. Y si fuera del tumor sería candidato a trasplante.',
      tx_medico: 'Hablar de lo que el paciente quiere, y dejarlo escrito. Apoyar a quien lo cuida. Pedir solo los análisis que cambien una decisión.',
      tx_farmacologico: 'Paracetamol, 2 a 3 g al día como máximo. Opioide a dosis baja y más espaciada, con laxante para evitar encefalopatía. Evitar AINE. Ver «Manejo del dolor y síntomas al final de la vida».',
      tx_intervencionista: 'Una sola sesión de radioterapia puede aliviar el dolor del hígado. También alivia metástasis en hueso.',
      criterios_tips: 'Los cuidados paliativos no se reservan para esta etapa: se inician desde el carcinoma avanzado.',
      pronostico: 'Mediana de unos 3 meses.'
    },
    {
      nombre: 'Carcinoma hepatocelular roto',
      color: '#8c3a34',
      definicion: 'El tumor se abre y sangra hacia el abdomen.',
      epidemiologia: 'Muere de 25 a 75 % en la fase aguda. Un tercio llega en choque.',
      factores_riesgo: ['Tumor de más de 5 cm', 'Tumor que sobresale de la superficie', 'Cirrosis e hipertensión arterial', 'Invasión de vasos'],
      clinica: 'Dolor súbito en la parte alta del abdomen, distensión, palidez. A veces es la primera noticia del cáncer.',
      criterios_dx: 'TAC con contraste: tumor en el borde y sangre alrededor. Si está inestable: ultrasonido junto a la cama y punción que saca sangre.',
      laboratorio: 'Biometría seriada, coagulación, cruce, lactato. Bilirrubina: 50 µmol/L (2.9 mg/dL) es el corte que se usa al valorar la embolización.',
      dx_diferencial: 'Adenoma que sangra, úlcera perforada, aneurisma roto, peritonitis, embarazo ectópico.',
      tx_medico: 'Reposo, sangre y corrección de la coagulación. No dejar la decisión para mañana.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: '<strong>Embolización</strong>: detiene el sangrado en 53 a 100 %. La cirugía del tumor se programa después, si el hígado lo permite. Operar de urgencia si no se controla.',
      criterios_uci: 'Todos los que llegan con choque.',
      criterios_tips: 'Cirrosis, dolor súbito y ascitis nueva: puncionar. Si sale sangre, pedir TAC.',
      pronostico: 'Quien se estabiliza y se opera en un segundo tiempo vive más.'
    },
    {
      nombre: 'Fiebre y dolor después de embolizar',
      color: '#8c3a34',
      definicion: 'Síndrome posembolización: reacción al tejido que muere. Dura pocos días.',
      epidemiologia: 'Es común: fiebre en 17 %, enzimas altas en 18 % y dolor en 11 % de los tratados.',
      clinica: 'Fiebre, dolor, náusea y vómito en los primeros días, con buen estado general.',
      criterios_dx: 'Es un diagnóstico de descarte. Fiebre que dura, escalofrío, hipotensión, ictericia o deterioro: buscar <strong>absceso, colangitis o falla del hígado</strong>.',
      laboratorio: 'Pruebas hepáticas, creatinina, biometría. Hemocultivos si la fiebre persiste o hay escalofrío.',
      imagen: 'TAC si no mejora. Las burbujas en el tumor tratado pueden ser normales; un nivel de líquido con aire, no.',
      dx_diferencial: 'Absceso, colecistitis por isquemia, úlcera, hepatitis B reactivada, insuficiencia hepática.',
      tx_medico: 'Líquidos, analgésico y antiemético. Explicar antes del procedimiento que es de esperarse.',
      tx_farmacologico: 'No aplica',
      criterios_uci: 'Sepsis o encefalopatía.',
      criterios_tips: 'Quien tiene stent o una unión de la vía biliar con el intestino corre más riesgo de absceso.'
    },
    {
      nombre: 'Hepatitis B que se reactiva durante el tratamiento',
      color: '#8c3a34',
      definicion: 'El virus vuelve a multiplicarse al tratar el cáncer.',
      epidemiologia: 'Sin protección: 30 a 60 % con quimioterapia, 4 a 40 % con quimioembolización y 14 a 32 % después de operar.',
      clinica: 'Desde enzimas altas sin síntomas hasta ictericia y falla del hígado.',
      criterios_dx: 'Sube la carga viral, con o sin aumento de ALT, en quien tiene HBsAg. <strong>Se previene: HBsAg a todos antes de tratar.</strong>',
      laboratorio: 'HBsAg antes de cualquier tratamiento del carcinoma. Si es positivo, carga viral (ADN del virus B) y repetirla en el camino.',
      dx_diferencial: 'Hepatitis por inmunoterapia, daño por embolización, crecimiento del tumor, trombosis de la porta.',
      tx_medico: 'No suspender el antiviral por su cuenta. Avisar a hepatología.',
      tx_farmacologico: 'Carga viral detectable: antiviral a todos. No detectable: antiviral preventivo antes de quimioterapia, embolización, cirugía, radioterapia o sistémico. Seguir al menos 6 meses después.',
      criterios_uci: 'Ictericia con INR alto o confusión: falla hepática.',
      criterios_tips: 'ALT alta con inmunoterapia no siempre es el fármaco: pedir carga viral antes de dar corticoide.'
    },
    {
      nombre: 'Carcinoma fibrolamelar',
      color: '#7a4a2b',
      definicion: 'Cáncer del hígado de gente joven, <strong>sin cirrosis</strong>. Es otra enfermedad, no una variante leve del hepatocelular.',
      fisiopatologia: 'Lo mueve la fusión de los genes DNAJB1 y PRKACA.',
      epidemiologia: 'Entre 10 y 35 años. Muchos llegan con metástasis.',
      clinica: 'Dolor, masa que se palpa, pérdida de peso. A veces ginecomastia. Confusión por <strong>amonio alto</strong> con hígado sano.',
      criterios_dx: 'Masa grande con cicatriz central en un hígado normal. La biopsia busca la fusión. Si la imagen es típica y se puede quitar, se opera sin biopsia.',
      laboratorio: 'AFP normal o casi. Amonio de base. HER2 en el tumor.',
      dx_diferencial: 'Hiperplasia nodular focal, hepatocelular común, colangiocarcinoma, adenoma.',
      tx_medico: 'Centro con experiencia y estudios clínicos. Apoyo psicológico y conversación sobre fertilidad.',
      tx_farmacologico: 'Avanzado: gemcitabina con oxaliplatino, solo o con lenvatinib; o ipilimumab con nivolumab. Se trata distinto al hepatocelular común.',
      tx_intervencionista: 'Cirugía amplia con <strong>ganglios</strong>. Operar otra vez las recaídas. Trasplante si no se puede quitar y está solo en el hígado, aunque no cumpla Milán.',
      criterios_uci: 'Encefalopatía por amonio: medirlo aunque las pruebas hepáticas sean normales.',
      criterios_tips: 'Cicatriz central en un joven con dolor y masa grande: no asumir hiperplasia nodular focal.'
    },
    {
      nombre: 'Angiosarcoma hepático',
      color: '#7a4a2b',
      definicion: 'Cáncer muy agresivo de los vasos del hígado.',
      epidemiologia: 'De 1 a 2 % de los tumores del hígado. Más en hombres mayores de 60 años.',
      factores_riesgo: ['Cloruro de vinilo y arsénico', 'Dióxido de torio, un contraste antiguo', 'Radiación', 'Anabólicos', 'En 3 de cada 4 no se encuentra causa'],
      clinica: 'Dolor, cansancio y pérdida de peso. Puede empezar con falla del hígado o un sangrado masivo.',
      criterios_dx: 'La TAC muestra masas o nódulos con vasos, y se parece a otros tumores. Lo confirma la biopsia, de preferencia por laparoscopia o abierta: la punción por la piel puede sangrar y no dar el diagnóstico.',
      laboratorio: 'Biometría y coagulación antes de cualquier biopsia: puede sangrar en las primeras 48 horas.',
      dx_diferencial: 'Hemangioma atípico, hemangioendotelioma, carcinoma hepatocelular, metástasis.',
      tx_medico: 'Centro de sarcomas y cuidados paliativos desde el inicio.',
      tx_farmacologico: 'No hay un esquema estándar. La quimioterapia se decide en un centro de sarcomas.',
      tx_intervencionista: 'Resección si es una sola lesión sin metástasis: solo 1 de cada 5. El trasplante no sirve: el tumor regresa en meses.',
      criterios_uci: 'Rotura con sangrado masivo.',
      criterios_tips: 'Un «hemangioma» que crece rápido, duele o baja las plaquetas necesita otra lectura.',
      pronostico: 'Mediana de unos 7 meses; cerca de 17 si se pudo operar.'
    },
    {
      nombre: 'Hemangioendotelioma epitelioide',
      color: '#7a4a2b',
      definicion: 'Cáncer raro de los vasos, de comportamiento muy variable: puede quedarse quieto años o avanzar rápido.',
      epidemiologia: 'Más de la mitad ya tiene varias lesiones al diagnóstico, sobre todo en hígado, pulmón y hueso.',
      clinica: 'Hallazgo, dolor, fiebre o pérdida de peso. Los síntomas generales y el derrame anuncian peor evolución.',
      criterios_dx: 'Biopsia con marcadores de vasos (CD31, ERG) y la fusión WWTR1-CAMTA1, presente en 9 de cada 10. Un patólogo con experiencia debe revisarla.',
      laboratorio: 'El diagnóstico es del tejido. CAMTA1 en la biopsia es una buena pista de la fusión.',
      imagen: 'TAC de tórax, abdomen y pelvis; imagen del cerebro y de los huesos al inicio.',
      dx_diferencial: 'Metástasis de otro cáncer, colangiocarcinoma, angiosarcoma.',
      tx_medico: 'Varias lesiones sin síntomas: vigilar primero es una opción aceptada.',
      tx_farmacologico: 'Si avanza o da síntomas: inhibidores de mTOR, como sirolimus, entre los preferidos por los expertos.',
      tx_intervencionista: 'Lesión única: quitarla, sin esperar mucho. Trasplante en casos escogidos, solo si está limitado al hígado.',
      criterios_tips: 'Que haya muchas lesiones no significa que haya que tratar hoy.'
    },
    {
      nombre: 'Metástasis en el hígado',
      color: '#7a4a2b',
      definicion: 'Cáncer que llegó de otro sitio. El colon y el recto importan más porque ahí todavía se puede curar.',
      clinica: 'Muchas veces ninguna. Hígado grande, dolor, pérdida de peso o fosfatasa alcalina alta sin causa.',
      criterios_dx: 'Varias masas con brillo en el borde y centro oscuro. <strong>Con cáncer colorrectal conocido:</strong> biopsia del tumor del intestino, no del hígado de rutina. Sin cáncer conocido: biopsia de lo más accesible.',
      laboratorio: 'ACE de base. En el tumor del colon: RAS, BRAF, HER2 y reparación del ADN.',
      imagen: 'TAC de tórax, abdomen y pelvis. Resonancia del hígado <strong>antes de la quimioterapia</strong>: después, algunas metástasis dejan de verse. PET no es de rutina.',
      dx_diferencial: 'Abscesos pequeños, hemangiomas, hepatocelular con varios nódulos, linfoma, hemangioendotelioma.',
      tx_medico: 'Un equipo con cirujano de hígado debe ver <strong>todos</strong> los casos de colon y recto, antes de decir «no se puede».',
      tx_farmacologico: 'Depende del tumor de origen. Para el colon y el recto, ver «Neoplasias del esófago, estómago y colon-recto».',
      tx_intervencionista: 'Colon tapado o perforado: resolver eso primero y no tocar el hígado en la urgencia. Después: intestino primero, hígado primero o ambos.',
      criterios_uci: 'Obstrucción intestinal, perforación o falla del hígado.',
      criterios_tips: 'En un hígado con cirrosis las metástasis son raras: ahí, un nódulo nuevo es más probable que sea hepatocelular.'
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el hospital: descartar sangrado e infección, y no gastar la reserva del hígado. En la consulta: que nadie con cirrosis se quede sin su ultrasonido.',
    parametros: [
      'Signos vitales, dolor y hemoglobina si hay riesgo de sangrado',
      'Temperatura y cultivos en absceso o tras embolizar',
      'Bilirrubina, albúmina, INR y creatinina',
      'Ascitis, encefalopatía y peso',
      'HBsAg y carga viral antes de tratar',
      'Fecha de la última endoscopia si habrá bevacizumab',
      'Etapa BCLC y ECOG escritos en el expediente',
      'Catéter del absceso: cuánto sale cada día'
    ],
    criterios_uci_general: 'Choque por sangrado, sepsis por absceso, falla hepática o encefalopatía nueva.',
    criterios_tips_general: 'Antes del alta: ¿qué lesión tiene y quién se lo explicó?, ¿cuándo es la próxima imagen?, ¿sabe volver si hay dolor súbito, fiebre o sangrado?',
    criterios_trasplante_general: 'Equipo de hígado: todo carcinoma. Cirugía: adenoma en hombre, mayor de 5 cm o con β-catenina, y quiste con tabiques. Radiología intervencionista: sangrado o absceso. Paliativos: desde el carcinoma avanzado.',
    prevencion: 'Vacuna contra hepatitis B desde el nacimiento. Tratar hepatitis B y C. Poco o nada de alcohol. Peso sano y diabetes controlada. Ultrasonido y AFP cada 6 meses en quien tiene riesgo.'
  }
};

export const compCites = {
  'Lesión hepática hallada por casualidad': { epidemiologia: [9], clinica: [9, 12], criterios_dx: [9], laboratorio: [9, 12], imagen: [8, 9], criterios_tips: [9, 14] },
  'Hemangioma hepático': { definicion: [9, 12], epidemiologia: [9], clinica: [11, 12], criterios_dx: [9, 12], laboratorio: [11], imagen: [9, 12], dx_diferencial: [9], tx_medico: [11, 12], tx_intervencionista: [11, 12], criterios_uci: [11, 12], criterios_tips: [11, 12], criterios_trasplante: [9, 12] },
  'Hiperplasia nodular focal': { epidemiologia: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], imagen: [9], dx_diferencial: [9], tx_medico: [9], criterios_trasplante: [9], pronostico: [9] },
  'Adenoma hepatocelular': { fisiopatologia: [9, 10], epidemiologia: [9, 10], factores_riesgo: [9, 10], criterios_dx: [9, 10], laboratorio: [10], tx_medico: [9], tx_farmacologico: [9], tx_intervencionista: [9, 10], criterios_tips: [9], criterios_trasplante: [9] },
  'Adenoma que sangra': { epidemiologia: [9, 10], criterios_dx: [9, 10], tx_intervencionista: [9], criterios_trasplante: [9] },
  'Quiste hepático simple': { epidemiologia: [8, 9], criterios_dx: [8, 9], laboratorio: [8], tx_medico: [8], tx_intervencionista: [8], criterios_tips: [8], criterios_trasplante: [8] },
  'Quiste infectado o que sangra': { clinica: [8], criterios_dx: [8], laboratorio: [8], imagen: [8], tx_medico: [8], tx_farmacologico: [8], tx_intervencionista: [8] },
  'Neoplasia mucinosa quística del hígado': { definicion: [9], clinica: [9], criterios_dx: [9], laboratorio: [9], tx_intervencionista: [9], criterios_tips: [9] },
  'Absceso hepático piógeno': { fisiopatologia: [14], epidemiologia: [14], factores_riesgo: [14], clinica: [14], criterios_dx: [14], laboratorio: [14], dx_diferencial: [14], tx_medico: [14], tx_farmacologico: [14], tx_intervencionista: [14], criterios_tips: [14], criterios_trasplante: [14] },
  'Vigilancia del hígado en riesgo': { epidemiologia: [2], factores_riesgo: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], imagen: [1, 2], tx_medico: [1, 2, 5], tx_farmacologico: [1, 2], criterios_tips: [1, 2], criterios_trasplante: [1, 2] },
  'Nódulo nuevo o AFP alta en la vigilancia': { criterios_dx: [1, 2], laboratorio: [1, 2], imagen: [1, 2], criterios_tips: [1] },
  'Carcinoma hepatocelular: cómo se confirma': { fisiopatologia: [6], criterios_dx: [1, 6], laboratorio: [1, 2], imagen: [1], tx_medico: [1, 2], tx_intervencionista: [1, 2, 6], criterios_tips: [1, 2] },
  'Carcinoma hepatocelular: etapa y reserva del hígado': { definicion: [2, 4], criterios_dx: [4], laboratorio: [4, 18], imagen: [1], tx_medico: [4], criterios_tips: [4], pronostico: [4] },
  'Carcinoma temprano: operar o quemar el tumor': { criterios_dx: [2, 4], laboratorio: [2], imagen: [4], tx_medico: [5], tx_farmacologico: [3], tx_intervencionista: [2, 4], criterios_tips: [4], criterios_trasplante: [1], pronostico: [1, 2] },
  'Carcinoma y trasplante de hígado': { criterios_dx: [1, 4], laboratorio: [1, 4], tx_farmacologico: [1], tx_intervencionista: [4], criterios_tips: [1], criterios_trasplante: [2], pronostico: [1] },
  'Carcinoma intermedio: tratar por la arteria': { definicion: [4], criterios_dx: [4], laboratorio: [4], imagen: [1], tx_farmacologico: [1, 4], tx_intervencionista: [1, 2, 4], criterios_tips: [1], pronostico: [4] },
  'Carcinoma avanzado: tratamiento sistémico': { definicion: [1, 4], criterios_dx: [1, 2], laboratorio: [1, 5], imagen: [1, 2], tx_medico: [1, 2], tx_farmacologico: [1, 2], criterios_trasplante: [1], pronostico: [1, 2] },
  'Carcinoma terminal: tratar los síntomas': { definicion: [4], criterios_dx: [4], tx_medico: [2], tx_farmacologico: [2, 5], tx_intervencionista: [2, 5], criterios_tips: [2], pronostico: [4] },
  'Carcinoma hepatocelular roto': { epidemiologia: [13], factores_riesgo: [13], clinica: [13], criterios_dx: [13], laboratorio: [13], tx_intervencionista: [13], pronostico: [13] },
  'Fiebre y dolor después de embolizar': { definicion: [2, 13], epidemiologia: [2], criterios_dx: [13, 14], laboratorio: [2, 14], criterios_tips: [14] },
  'Hepatitis B que se reactiva durante el tratamiento': { epidemiologia: [5], criterios_dx: [5], laboratorio: [5], tx_farmacologico: [5] },
  'Carcinoma fibrolamelar': { fisiopatologia: [7], epidemiologia: [7], clinica: [7], criterios_dx: [7], laboratorio: [7], tx_medico: [7], tx_farmacologico: [7], tx_intervencionista: [7] },
  'Angiosarcoma hepático': { epidemiologia: [17], factores_riesgo: [17], clinica: [17], criterios_dx: [17], laboratorio: [17], tx_farmacologico: [17], tx_intervencionista: [17], pronostico: [17] },
  'Hemangioendotelioma epitelioide': { epidemiologia: [15], clinica: [15], criterios_dx: [15], laboratorio: [15], imagen: [15], tx_medico: [15], tx_farmacologico: [15], tx_intervencionista: [15], criterios_tips: [15] },
  'Metástasis en el hígado': { criterios_dx: [6, 16], laboratorio: [16], imagen: [16], tx_medico: [16], tx_farmacologico: [16], tx_intervencionista: [16] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Cirrosis estable que se descompensa sin causa', p: 'Carcinoma hepatocelular o trombosis de la porta', desc: 'TAC o resonancia en varias fases, además de buscar infección y sangrado.' },
  { s: 'Dolor súbito, palidez y ascitis nueva', p: 'Tumor roto', desc: 'Puncionar la ascitis: si sale sangre, TAC y embolización.' },
  { s: 'Fiebre en un diabético y ahora ve borroso', p: 'Absceso por Klebsiella hipervirulenta con endoftalmitis', desc: 'Oftalmología de urgencia: puede perder el ojo.' },
  { s: 'Mujer joven con anticonceptivos y masa sólida', p: 'Adenoma o hiperplasia nodular focal', desc: 'Resonancia con contraste hepatobiliar para distinguirlos.' },
  { s: 'Levanta pesas, usa anabólicos y tiene una masa', p: 'Adenoma', desc: 'En un hombre se quita a cualquier tamaño.' },
  { s: 'Joven confuso, amonio alto e hígado sano', p: 'Carcinoma fibrolamelar', desc: 'Pedir imagen del hígado.' },
  { s: 'Cirrosis curada de hepatitis C que dejó sus citas', p: 'Riesgo que sigue ahí', desc: 'Retomar ultrasonido y AFP cada 6 meses.' }
];

export const escalaRefs = {
  'Carcinoma hepatocelular: ¿a quién vigilar? (calculadora disponible)': [1, 2],
  'PAGE-B: riesgo con hepatitis B (calculadora disponible)': [1, 19],
  'Resultado de la vigilancia: qué sigue (calculadora disponible)': [1, 2],
  'LI-RADS: ¿es LR-5? (calculadora disponible)': [1, 6],
  'ALBI: reserva del hígado (calculadora disponible)': [18],
  'BCLC: etapa del carcinoma hepatocelular (calculadora disponible)': [4],
  'Milán: ¿puede ir a trasplante? (calculadora disponible)': [1, 2, 4],
  'Carcinoma avanzado: primera línea (calculadora disponible)': [1, 2],
  'Adenoma: ¿operar o vigilar? (calculadora disponible)': [9, 10],
  'Absceso o quiste infectado: ¿drenar? (calculadora disponible)': [8, 14]
};
export const escalaCalc = {
  'Carcinoma hepatocelular: ¿a quién vigilar? (calculadora disponible)': 'hepVigilar',
  'PAGE-B: riesgo con hepatitis B (calculadora disponible)': 'hepPageb',
  'Resultado de la vigilancia: qué sigue (calculadora disponible)': 'hepResultado',
  'LI-RADS: ¿es LR-5? (calculadora disponible)': 'hepLirads',
  'ALBI: reserva del hígado (calculadora disponible)': 'hepAlbi',
  'BCLC: etapa del carcinoma hepatocelular (calculadora disponible)': 'hepBclc',
  'Milán: ¿puede ir a trasplante? (calculadora disponible)': 'hepMilan',
  'Carcinoma avanzado: primera línea (calculadora disponible)': 'hepSistemico',
  'Adenoma: ¿operar o vigilar? (calculadora disponible)': 'hepAdenoma',
  'Absceso o quiste infectado: ¿drenar? (calculadora disponible)': 'hepDrenar'
};

export const compGroups = [
  { title: 'El hallazgo', items: ['Lesión hepática hallada por casualidad'] },
  { title: 'Masas benignas', items: ['Hemangioma hepático', 'Hiperplasia nodular focal', 'Adenoma hepatocelular', 'Adenoma que sangra'] },
  { title: 'Quistes y absceso', items: ['Quiste hepático simple', 'Quiste infectado o que sangra', 'Neoplasia mucinosa quística del hígado', 'Absceso hepático piógeno'] },
  { title: 'Carcinoma hepatocelular: encontrarlo a tiempo', items: ['Vigilancia del hígado en riesgo', 'Nódulo nuevo o AFP alta en la vigilancia', 'Carcinoma hepatocelular: cómo se confirma', 'Carcinoma hepatocelular: etapa y reserva del hígado'] },
  { title: 'Carcinoma hepatocelular: tratamiento', items: ['Carcinoma temprano: operar o quemar el tumor', 'Carcinoma y trasplante de hígado', 'Carcinoma intermedio: tratar por la arteria', 'Carcinoma avanzado: tratamiento sistémico', 'Carcinoma terminal: tratar los síntomas'] },
  { title: 'Carcinoma hepatocelular: complicaciones', items: ['Carcinoma hepatocelular roto', 'Fiebre y dolor después de embolizar', 'Hepatitis B que se reactiva durante el tratamiento'] },
  { title: 'Otros tumores malignos', items: ['Carcinoma fibrolamelar', 'Angiosarcoma hepático', 'Hemangioendotelioma epitelioide', 'Metástasis en el hígado'] }
];

export const complicacionesIntro = 'Veinticinco fichas en siete grupos. Con dolor súbito o fiebre, empezar por el tumor roto, el adenoma que sangra o el absceso. El colangiocarcinoma está en «Neoplasias del páncreas y vía biliar»; Child-Pugh, ascitis y varices, en «Cirrosis». Los fármacos contra el cáncer los indica y ajusta oncología.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'La misma imagen significa cosas distintas en un hígado sano y en uno con cirrosis. Primero el paciente, luego la mancha.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Ordenar el problema' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Lesión en el hígado', color: '#6b3f2a', target: 'definicion' },
  branches: [
    { title: 'Con fiebre o choque', sub: 'Absceso o tumor que sangra', color: '#8c3a34', target: 'complicaciones', leaves: [
      { title: '¿Drenar?', sub: 'Tamaño, gas y defensas', color: '#8c3a34', target: 'clasificacion' }
    ] },
    { title: 'Hígado sano', sub: 'Quiste o masa benigna', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Resonancia', sub: 'Si es sólida', color: '#3f6b52', target: 'diagnostico' }
    ] },
    { title: 'Cirrosis o hepatitis B', sub: 'Carcinoma hasta demostrar lo contrario', color: '#a8562a', target: 'complicaciones', leaves: [
      { title: '¿Es LR-5?', sub: 'Realce y lavado', color: '#a8562a', target: 'clasificacion' },
      { title: 'BCLC', sub: 'Tumor, hígado y paciente', color: '#5a4a7a', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 9, 13], laboratorio: [1, 5, 8, 14], no_invasivos: [1, 2, 6], imagen: [1, 6, 9] };
export const clasificacionCite = [1, 4, 9];
export const seguimientoCite = [1, 2, 14];
export const figurasDefinicion = ['contraste'];
export const figurasClasificacion = ['milan'];

// Dibujo propio, en 480 de ancho: a 375 px el texto sigue siendo legible. Los grises imitan la TAC y son fijos a propósito.
const H = { base: '#7d7d82', claro: '#f1f1ee', oscuro: '#47474c' };
const celda = (x, y, dentro) => `<rect x="${x}" y="${y}" width="98" height="74" rx="10" fill="${H.base}"/>${dentro(x + 49, y + 37)}`;
const lleno = c => (x, y) => `<circle cx="${x}" cy="${y}" r="23" fill="${c}"/>`;
const aro = (borde, centro, w = 5) => (x, y) => `<circle cx="${x}" cy="${y}" r="${23 - w / 2}" fill="${centro}" stroke="${borde}" stroke-width="${w}"/>`;
const grumos = (x, y) => `<circle cx="${x}" cy="${y}" r="23" fill="${H.oscuro}"/>` + [0, 60, 130, 190, 250, 310].map(a => `<circle cx="${(x + 18 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(y + 18 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="5.5" fill="${H.claro}"/>`).join('');
const FASES = [
  ['Hepatocelular', 'Brilla y se lava', lleno(H.claro), aro(H.claro, H.oscuro, 3), aro(H.claro, H.oscuro, 3)],
  ['Hemangioma', 'De la orilla', grumos, aro(H.claro, H.oscuro, 13), lleno(H.claro), 'al centro'],
  ['Hiperplasia', 'Brilla y luego', lleno(H.claro), lleno('#8f8f94'), lleno('#8f8f94'), 'se iguala'],
  ['Metástasis', 'Brilla el borde', aro(H.claro, H.oscuro, 6), aro('#b9b9b8', H.oscuro, 6), lleno('#5f5f64')]
];
const punto = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const higado = (y, c) => `<path transform="translate(8 ${y})" d="M6 40 C10 6 92 -2 138 14 C146 26 126 44 104 48 C92 74 50 92 22 84 C4 76 2 58 6 40 Z" fill="${c}" opacity=".18" stroke="${c}"/>`;

export const figuras = {
  'contraste': {
    titulo: 'Cómo se comporta cada masa con el contraste',
    fuente: 'Cannella et al. 2024; Reguram et al. 2024 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 386" role="img" aria-labelledby="th-ct th-cd">
      <title id="th-ct">Realce de cuatro masas del hígado en tres fases</title>
      <desc id="th-cd">Hepatocelular: brilla en la fase arterial y luego queda más oscuro que el hígado, a veces con cápsula. Hemangioma: grumos en la orilla que se llenan hacia el centro. Hiperplasia nodular focal: brilla en la arterial y luego se iguala al hígado. Metástasis: brilla solo el borde.</desc>
      ${['Arterial', 'Portal', 'Tardía'].map((t, i) => `<text x="${207 + i * 110}" y="20" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>`).join('')}
      ${FASES.map(([n, a, f1, f2, f3, b], i) => { const y = 32 + i * 84; return `<text x="4" y="${y + (b ? 26 : 34)}" font-size="15" font-weight="700" fill="var(--ink)">${n}</text><text x="4" y="${y + (b ? 45 : 53)}" font-size="13.5" fill="var(--ink)">${a}</text>${b ? `<text x="4" y="${y + 62}" font-size="13.5" fill="var(--ink)">${b}</text>` : ''}${celda(158, y, f1)}${celda(268, y, f2)}${celda(378, y, f3)}`; }).join('')}
      <text x="4" y="382" font-size="13.5" fill="var(--ink)">Más claro: tiene más contraste que el hígado que lo rodea.</text>
    </svg>`
  },
  'milan': {
    titulo: 'Criterios de Milán y hasta dónde se intenta reducir',
    fuente: 'Singal et al. 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 356" role="img" aria-labelledby="th-mt th-md">
      <title id="th-mt">Criterios de Milán para trasplante por carcinoma hepatocelular</title>
      <desc id="th-md">Dentro de Milán: un tumor de hasta 5 centímetros, o dos a tres de hasta 3 centímetros. Reducir primero: uno de más de 5 y hasta 8, dos o tres de hasta 5, o cuatro o cinco de menos de 3, con suma de hasta 8 centímetros. No se trasplanta: vasos grandes invadidos o metástasis.</desc>
      ${[[8, '#3f6b52', 'Dentro de Milán', ['1 tumor de hasta 5 cm,', 'o 2 a 3 de hasta 3 cm cada uno'], punto(62, 48, 10, '#3f6b52') + punto(98, 38, 8, '#3f6b52') + punto(44, 74, 7, '#3f6b52')],
      [124, '#8a6a2e', 'Reducir y volver a medir', ['1 de más de 5 y hasta 8 cm; 2 a 3', 'de hasta 5 cm, o 4 a 5 de menos de 3', '(la suma no pasa de 8 cm)'], punto(66, 164, 20, '#8a6a2e') + punto(110, 152, 9, '#8a6a2e')],
      [240, '#8c3a34', 'No se trasplanta', ['Vasos grandes invadidos', 'o metástasis fuera del hígado'], punto(64, 280, 18, '#8c3a34') + '<path d="M78 284 C96 290 106 280 124 272" fill="none" stroke="#8c3a34" stroke-width="8" stroke-linecap="round"/>']].map(([y, c, t, l, d]) => `<rect x="2" y="${y - 6}" width="476" height="108" rx="8" fill="var(--panel)" stroke="var(--line)"/>${higado(y, c)}${d}
      <text x="172" y="${y + 24}" font-size="15.5" font-weight="700" fill="${'var(--ink)'}">${t}</text>${l.map((x, i) => `<text x="172" y="${y + 47 + i * 20}" font-size="14" fill="var(--ink)">${x}</text>`).join('')}`).join('')}
    </svg>`
  }
};
