// topics/temario-index.js
// Temario holístico completo de Medicina Interna (21 bloques numerados), usado por la
// sección "Temario" de Inicio para mostrar el
// desglose completo del programa. Cada ítem que ya tiene un tema construido en el motor
// (ver topics/registry.js) trae `topicId`; el resto se muestra como "en desarrollo" hasta
// que se construya su contenido.
//
// Los clusters de los 5 temas evaluados en el kardex de R1 (Semiología, Fallas orgánicas,
// Neurología, Neumología, Dermatología) se definen como constantes porque antes los usaba
// también un bloque "R1" de acceso rápido al inicio, que se quitó el 10 dic 2026 a petición
// del autor. Siguen viviendo en su bloque temático de siempre.
//
// Nota de reorganización (petición explícita del usuario): Neumología y Medicina Crítica,
// y Hematología y Oncología, eran cada una 1 solo bloque combinado y se separaron en 2
// bloques independientes; Salud de la Mujer y Embarazo, Psiquiatría, Dermatología, y
// Oftalmología y Otorrinolaringología eran clusters dentro de "Medicina Interna Ambulatoria
// y Preventiva" y se extrajeron como bloques propios. Esto obligó a renumerar todos los
// bloques romanos, de 15 a 21.

const SEMIOLOGIA_CLUSTERS = [
  { name: 'Historia clínica y anamnesis dirigida', items: [
    { label: 'Historia clínica y anamnesis dirigida (estructura, interrogatorio por aparatos y sistemas, semiología del síntoma guía)', topicId: 'historia-clinica' }
  ] },
  { name: 'Exploración cardiovascular', items: [
    { label: 'Exploración cardiovascular (precordio, pulsos, presión venosa yugular, ruidos, soplos y extratonos)', topicId: 'exploracion-cardiovascular' }
  ] },
  { name: 'Exploración respiratoria', items: [
    { label: 'Exploración respiratoria (inspección, palpación, percusión y auscultación: ruidos normales y agregados)', topicId: 'exploracion-respiratoria' }
  ] },
  { name: 'Exploración abdominal', items: [
    { label: 'Exploración abdominal (IAPP, regiones, ascitis, hepatomegalia/esplenomegalia, signos de Murphy/McBurney/Rovsing/Blumberg)', topicId: 'exploracion-abdominal' }
  ] },
  { name: 'Exploración neurológica', items: [
    { label: 'Exploración neurológica (estado mental, Glasgow, pares craneales, fuerza/tono/reflejos, sensibilidad, coordinación, marcha, signos meníngeos y de liberación piramidal)', topicId: 'exploracion-neurologica' }
  ] },
  { name: 'Exploración de piel y faneras', items: [
    { label: 'Exploración de piel y faneras (lesiones elementales, patrones de distribución, ABCDE del melanoma, neoplasias cutáneas, uñas y cabello)', topicId: 'exploracion-piel-faneras' }
  ] },
  { name: 'Exploración osteoarticular y de extremidades', items: [
    { label: 'Exploración osteoarticular y de extremidades (articular, derrame, patrones, edema, TVP, insuficiencia venosa, ITB, isquemia arterial aguda, úlceras)', topicId: 'exploracion-osteoarticular' }
  ] },
  { name: 'Exploración de cabeza, cuello y ganglios', items: [
    { label: 'Exploración de cabeza, cuello y ganglios (tiroides, bocio, cadenas ganglionares, ganglio de Virchow, masas cervicales, soplo carotídeo)', topicId: 'exploracion-cabeza-cuello' }
  ] },
  { name: 'Signos y maniobras clásicas (referencia transversal)', items: [
    { label: 'Signos y maniobras clásicas (índice maestro + tétrada de insuficiencia aórtica, Courvoisier, Kehr, Chvostek/Trousseau, Lhermitte, Battle, Hoover, Gowers, Auspitz, Darier, Levine)', topicId: 'signos-clasicos' }
  ] }
];

const FALLAS_ORGANICAS_ITEMS = [
  { label: 'Síndrome de disfunción orgánica múltiple (SDMO/MODS): definición y fisiopatología', topicId: 'disfuncion-organica-multiple' },
  { label: 'Escalas de disfunción orgánica (SOFA, SOFA-2, APACHE II)', topicId: 'disfuncion-organica-multiple' },
  { label: 'Falla respiratoria aguda (enfoque integrador; detalle en Neumología)', topicId: 'insuficiencia-respiratoria-sdra' },
  { label: 'Falla renal aguda (enfoque integrador; detalle en Nefrología)', topicId: 'lesion-renal-aguda' },
  { label: 'Falla cardiovascular / estado de choque (enfoque integrador; detalle en Cardiovascular)', topicId: 'estado-de-choque' },
  { label: 'Falla hepática aguda / ACLF', topicId: 'cirrosis-hepatica' },
  { label: 'Falla hematológica y coagulopatía (CID)', topicId: 'coagulacion-intravascular-diseminada' },
  { label: 'Falla neurológica aguda (encefalopatía, coma)', topicId: 'delirium-coma-encefalopatias' },
  { label: 'Manejo integral del paciente con falla orgánica múltiple (soporte, criterios de UCI, pronóstico)', topicId: 'disfuncion-organica-multiple' },
  { label: 'Ventilación asistida', topicId: 'ventilacion-mecanica' },
  { label: 'Alimentación parenteral y enteral', topicId: 'soporte-nutricional-critico' },
  { label: 'Desnutrición del paciente crítico', topicId: 'soporte-nutricional-critico' },
  { label: 'Síndrome de realimentación', topicId: 'soporte-nutricional-critico' },
  { label: 'Miopatía y neuropatía del paciente crítico', topicId: 'debilidad-adquirida-uci' }
];

const NEUROLOGIA_CLUSTERS = [
  { name: 'Enfermedad cerebrovascular', items: [
    { label: 'Enfermedad vascular cerebral isquémica', topicId: 'enfermedad-cerebrovascular' },
    { label: 'Hemorragia intracraneal y subaracnoidea', topicId: 'enfermedad-cerebrovascular' },
    { label: 'Neoplasias del sistema nervioso central', topicId: 'neoplasias-snc-hipertension-intracraneal' }, { label: 'Síndrome de hipertensión intracraneal', topicId: 'neoplasias-snc-hipertension-intracraneal' }, { label: 'Traumatismo craneoencefálico', topicId: 'traumatismo-craneoencefalico' }, { label: 'Vértigo central (síndrome vestibular agudo)', topicId: 'vertigo-sindrome-vestibular' }
  ] },
  { name: 'Trastornos paroxísticos y del movimiento', items: [
    { label: 'Estado epiléptico y epilepsia', topicId: 'estado-epileptico' },
    { label: 'Cefaleas', topicId: 'cefaleas' },
    { label: 'Enfermedad de Parkinson', topicId: 'trastornos-del-movimiento' }, { label: 'Otros trastornos del movimiento (temblor esencial, distonía, corea)', topicId: 'trastornos-del-movimiento' }, { label: 'Esclerosis múltiple y otras enfermedades desmielinizantes', topicId: 'esclerosis-multiple' }
  ] },
  { name: 'Alteración de conciencia y enfermedad neuromuscular', items: [{ label: 'Delirium y coma', topicId: 'delirium-coma-encefalopatias' }, { label: 'Síndrome demencial', topicId: 'deterioro-cognitivo-demencias' }, { label: 'Deterioro cognitivo', topicId: 'deterioro-cognitivo-demencias' }, { label: 'Enfermedad por priones', topicId: 'deterioro-cognitivo-demencias' }, { label: 'Encefalopatías metabólicas', topicId: 'delirium-coma-encefalopatias' }, { label: 'Neuropatías periféricas', topicId: 'neuropatias-perifericas' }, { label: 'Parálisis facial', topicId: 'neuropatias-perifericas' }, { label: 'Disautonomía', topicId: 'neuropatias-perifericas' }, { label: 'Síndrome de Guillain-Barré y miastenia gravis', topicId: 'guillain-barre-miastenia' }, { label: 'Distrofias musculares', topicId: 'ela-miopatias' }, { label: 'Esclerosis lateral amiotrófica', topicId: 'ela-miopatias' }, { label: 'Meningoencefalitis infecciosa', topicId: 'meningoencefalitis-infecciosa' }, { label: 'Encefalitis autoinmune', topicId: 'encefalitis-autoinmune' }] }
];

// Solo los clusters de enfermedad respiratoria propiamente dicha (no medicina crítica
// general, que vive en su propio bloque de Medicina Crítica).
const NEUMOLOGIA_R1_CLUSTERS = [
  { name: 'Enfermedad respiratoria crónica', items: [{ label: 'EPOC estable y exacerbación', topicId: 'epoc' }, { label: 'Asma', topicId: 'asma' }, { label: 'Enfermedad pulmonar intersticial difusa', topicId: 'enfermedad-intersticial' }, { label: 'Hipertensión pulmonar', topicId: 'hipertension-pulmonar' }, { label: 'Enfermedad pulmonar restrictiva', topicId: 'enfermedad-intersticial' }, { label: 'Nódulo pulmonar solitario y cáncer de pulmón', topicId: 'nodulo-cancer-pulmon' }, { label: 'Apnea obstructiva del sueño', topicId: 'apnea-sueno' }, { label: 'Sarcoidosis y otras enfermedades granulomatosas', topicId: 'sarcoidosis' }, { label: 'Bronquiectasias', topicId: 'bronquiectasias' }, { label: 'Neumoconiosis', topicId: 'enfermedad-intersticial' }] },
  { name: 'Infecciones respiratorias', items: [{ label: 'Neumonía adquirida en la comunidad y nosocomial', topicId: 'neumonia' }, { label: 'Neumonía por aspiración', topicId: 'neumonia' }, { label: 'Tuberculosis', topicId: 'tuberculosis' }, { label: 'Absceso pulmonar', topicId: 'neumonia' }, { label: 'COVID-19 y sus complicaciones', topicId: 'neumonia' }, { label: 'Influenza y neumonía viral', topicId: 'neumonia' }, { label: 'Bronquitis aguda', topicId: 'bronquitis-aguda' }] },
  { name: 'Insuficiencia respiratoria y ventilación', items: [{ label: 'Insuficiencia respiratoria aguda y SDRA', topicId: 'insuficiencia-respiratoria-sdra' }, { label: 'Ventilación mecánica invasiva y no invasiva', topicId: 'ventilacion-mecanica' }, { label: 'Derrame pleural y patología pleural', topicId: 'patologia-pleural' }, { label: 'Empiema pleural', topicId: 'patologia-pleural' }, { label: 'Neumotórax', topicId: 'patologia-pleural' }, { label: 'Hemoptisis', topicId: 'patologia-pleural' }] }
];

const DERMATOLOGIA_ITEMS = [
  { label: 'Psoriasis', topicId: 'psoriasis' },
  { label: 'Urticaria y angioedema', topicId: 'urticaria' },
  { label: 'Pénfigo y penfigoide', topicId: 'ampollosas' },
  { label: 'Melanoma', topicId: 'melanoma' },
  { label: 'Dermatitis atópica', topicId: 'eccemas' },
  { label: 'Eritema nodoso y eritema multiforme', topicId: 'eritemas-reactivos' },
  { label: 'Eritrodermia (dermatitis exfoliativa)', topicId: 'farmacodermias' },
  { label: 'Paniculitis', topicId: 'eritemas-reactivos' },
  { label: 'Dermatosis neutrofílicas', topicId: 'eritemas-reactivos' },
  { label: 'Dermatitis herpetiforme', topicId: 'ampollosas' },
  { label: 'Dermatitis medicamentosa', topicId: 'farmacodermias' },
  { label: 'Dermatitis por contacto', topicId: 'eccemas' },
  { label: 'Carcinoma basocelular', topicId: 'cancer-cutaneo-no-melanoma' },
  { label: 'Carcinoma espinocelular', topicId: 'cancer-cutaneo-no-melanoma' },
  { label: 'Sarcoma de Kaposi', topicId: 'cancer-cutaneo-no-melanoma' },
  { label: 'Manifestaciones cutáneas de enfermedad sistémica', topicId: 'manifestaciones-cutaneas-sistemicas' }
];

export const temarioBlocks = [
  {
    title: 'I. Semiología y Exploración Física',
    intro: 'Base propedéutica sobre la que se apoya todo el resto del temario: obtención sistemática de la información clínica mediante el interrogatorio y la exploración física (inspección, palpación, percusión, auscultación).',
    clusters: SEMIOLOGIA_CLUSTERS
  },
  {
    title: 'II. Sistema Cardiovascular',
    intro: 'Reconocimiento, estabilización y manejo longitudinal de la enfermedad cardiovascular, la primera causa de morbimortalidad en el adulto.',
    clusters: [
      { name: 'Cardiopatía isquémica', items: [{ label: 'Angina estable y pruebas de isquemia', topicId: 'cardiopatia-isquemica' }, { label: 'Síndromes coronarios agudos (SCACEST, SCASEST) y reperfusión', topicId: 'cardiopatia-isquemica' }, { label: 'Choque cardiogénico', topicId: 'cardiopatia-isquemica' }] },
      { name: 'Insuficiencia cardiaca', items: [{ label: 'IC aguda descompensada y edema agudo de pulmón', topicId: 'insuficiencia-cardiaca' }, { label: 'IC crónica con FEVI reducida y preservada', topicId: 'insuficiencia-cardiaca' }, { label: 'Dispositivos y terapias avanzadas (resincronización, asistencia ventricular)', topicId: 'insuficiencia-cardiaca' }] },
      { name: 'Arritmias y electrofisiología', items: [{ label: 'Fibrilación y flutter auricular, anticoagulación', topicId: 'fibrilacion-auricular' }, { label: 'Taquiarritmias y bradiarritmias sintomáticas', topicId: 'arritmias' }, { label: 'Marcapasos y desfibriladores', topicId: 'arritmias' }] },
      { name: 'Enfermedad valvular, pericárdica y miocárdica', items: [{ label: 'Valvulopatías nativas y protésicas', topicId: 'valvulopatias' }, { label: 'Cardiopatía reumática', topicId: 'valvulopatias' }, { label: 'Pericarditis y taponamiento cardiaco', topicId: 'pericarditis-miocarditis' }, { label: 'Miocardiopatías (hipertrófica, dilatada, restrictiva, arritmogénica del ventrículo derecho, periparto)', topicId: 'miocardiopatias' }, { label: 'Miocarditis', topicId: 'pericarditis-miocarditis' }, { label: 'Cor pulmonale', topicId: 'hipertension-pulmonar' }, { label: 'Cardiopatías congénitas en el adulto', topicId: 'cardiopatias-congenitas-adulto' }] },
      { name: 'Hipertensión arterial y enfermedad tromboembólica', items: [{ label: 'HTA esencial y urgencias/emergencias hipertensivas', topicId: 'hipertension-arterial' }, { label: 'HTA secundaria', topicId: 'hta-secundaria' }, { label: 'Trombosis venosa profunda y tromboembolia pulmonar', topicId: 'enfermedad-tromboembolica-venosa' }, { label: 'Tromboflebitis superficial', topicId: 'enfermedad-tromboembolica-venosa' }, { label: 'Aneurisma y disección aórtica (síndrome aórtico agudo)', topicId: 'sindrome-aortico-agudo' }, { label: 'Enfermedad arterial periférica', topicId: 'enfermedad-arterial-periferica' }] }
    ]
  },
  {
    title: 'III. Neumología',
    intro: 'Del manejo ambulatorio de la enfermedad respiratoria crónica a la insuficiencia respiratoria aguda.',
    clusters: NEUMOLOGIA_R1_CLUSTERS
  },
  {
    title: 'IV. Medicina Crítica',
    intro: 'Soporte vital del paciente críticamente enfermo: choque, sepsis, falla orgánica múltiple y emergencias traumáticas y ambientales.',
    clusters: [
      { name: 'Choque, sepsis y soporte vital', items: [
        { label: 'Sepsis y choque séptico', topicId: 'sepsis' },
        { label: 'Estado de choque (hipovolémico y distributivo)', topicId: 'estado-de-choque' },
        { label: 'Sedación, analgesia y bloqueo neuromuscular en UCI (vasopresores y sedantes)', topicId: 'vasopresores-sedantes' },
        { label: 'Soporte vital avanzado y reanimación cardiopulmonar', topicId: 'soporte-vital-avanzado' },
        { label: 'Anafilaxia', topicId: 'anafilaxia' }
      ] },
      { name: 'Fallas orgánicas', items: FALLAS_ORGANICAS_ITEMS },
      { name: 'Emergencias traumáticas y ambientales', items: [{ label: 'Abdomen agudo', topicId: 'abdomen-agudo' }, { label: 'Síndrome de supresión alcohólica', topicId: 'supresion-alcoholica' }, { label: 'Politraumatismo (embolia grasa)', topicId: 'embolia-grasa' }, { label: 'Quemaduras', topicId: 'quemaduras' }, { label: 'Ahogamiento', topicId: 'ahogamiento' }, { label: 'Broncoaspiración', topicId: 'broncoaspiracion' }] }
    ]
  },
  {
    title: 'V. Gastroenterología y Hepatología',
    intro: 'Enfermedades del tubo digestivo, hígado y vía biliar, con énfasis en las complicaciones agudas que definen el ingreso hospitalario.',
    clusters: [
      { name: 'Tubo digestivo alto y bajo', items: [{ label: 'ERGE y trastornos esofágicos', topicId: 'erge-trastornos-esofagicos' }, { label: 'Enfermedad ácido-péptica y H. pylori', topicId: 'acido-peptica-h-pylori' }, { label: 'Enfermedad inflamatoria intestinal y síndrome de intestino irritable', topicId: 'enfermedad-inflamatoria-intestinal-sii' }, { label: 'Hemorragia digestiva alta y baja', topicId: 'hemorragia-digestiva' }, { label: 'Enfermedad diverticular del colon', topicId: 'enfermedad-diverticular' }, { label: 'Enfermedad vascular del intestino (isquemia mesentérica)', topicId: 'isquemia-intestinal' }, { label: 'Neoplasias del esófago, estómago y colon-recto', topicId: 'neoplasias-digestivas' }, { label: 'Síndrome diarreico crónico y malabsorción intestinal', topicId: 'diarrea-cronica-malabsorcion' }, { label: 'Constipación', topicId: 'constipacion' }, { label: 'Disfagia', topicId: 'disfagia' }] },
      { name: 'Páncreas y vía biliar', items: [{ label: 'Pancreatitis aguda y crónica', topicId: 'pancreatitis-aguda-cronica' }, { label: 'Colestasis y enfermedades de la vía biliar', topicId: 'colestasis-via-biliar' }, { label: 'Neoplasias del páncreas y vía biliar', topicId: 'neoplasias-pancreas-biliar' }] },
      { name: 'Hepatología', items: [
        { label: 'Hepatitis virales', topicId: 'hepatitis-virales' },
        { label: 'Enfermedad hepática por alcohol y MASLD', topicId: 'hepatopatia-alcohol-masld' },
        { label: 'Hepatitis tóxica y lesión hepática inducida por fármacos (DILI)', topicId: 'hepatotoxicidad-farmacos' },
        { label: 'Cirrosis y sus complicaciones (ascitis, PBE, encefalopatía, síndrome hepatorrenal, hemorragia variceal)', topicId: 'cirrosis-hepatica' },
        { label: 'Tumores hepáticos y carcinoma hepatocelular', topicId: 'tumores-hepaticos' },
        { label: 'Enfermedades hepáticas por depósito (hemocromatosis, enfermedad de Wilson) y amiloidosis', topicId: 'enfermedades-deposito-hepaticas' },
        { label: 'Síndrome ictérico (enfoque diagnóstico)', topicId: 'pruebas-hepaticas-ictericia' }
      ] },
      { name: 'Interpretación de pruebas de función hepática', items: [{ label: 'Interpretación de pruebas de función hepática anormales', topicId: 'pruebas-hepaticas-ictericia' }, { label: 'Hipertransaminasemia en el paciente críticamente enfermo', topicId: 'hipertransaminasemia-critico' }] }
    ]
  },
  {
    title: 'VI. Nefrología y Trastornos Hidroelectrolíticos',
    intro: 'Función renal, equilibrio ácido-base y electrolítico, ejes transversales a prácticamente todo paciente hospitalizado.',
    clusters: [
      { name: 'Función renal', items: [{ label: 'Lesión renal aguda', topicId: 'lesion-renal-aguda' }, { label: 'Enfermedad renal crónica y sus complicaciones', topicId: 'enfermedad-renal-cronica' }, { label: 'Glomerulopatías', topicId: 'glomerulopatias-sindromes-glomerulares' }, { label: 'Síndrome nefrótico y síndrome nefrítico', topicId: 'glomerulopatias-sindromes-glomerulares' }, { label: 'Hematuria (enfoque diagnóstico)', topicId: 'glomerulopatias-sindromes-glomerulares' }, { label: 'Proteinuria (enfoque diagnóstico)', topicId: 'glomerulopatias-sindromes-glomerulares' }, { label: 'Nefropatía diabética e hipertensiva', topicId: 'nefropatia-diabetica-hipertensiva' }, { label: 'Litiasis urinaria y nefropatía obstructiva', topicId: 'litiasis-obstructiva' }, { label: 'Enfermedad renal poliquística', topicId: 'enfermedad-renal-poliquistica' }, { label: 'Enfermedades de la próstata y neoplasias urológicas (riñón, vejiga, próstata)', topicId: 'prostata-neoplasias-urologicas' }, { label: 'Trasplante renal', topicId: 'trasplante-renal' }, { label: 'Nefrotoxicidad por fármacos', topicId: 'nefrotoxicidad-farmacos' }, { label: 'Nefropatía túbulo-intersticial', topicId: 'nefropatia-tubulointersticial' }] },
      { name: 'Equilibrio interno', items: [{ label: 'Trastornos ácido-base', topicId: 'equilibrio-acido-base' }, { label: 'Trastornos del sodio y del agua', topicId: 'sodio-potasio-acido-base' }, { label: 'Trastornos del potasio, calcio, magnesio y fósforo', topicId: 'sodio-potasio-acido-base' }] },
      { name: 'Terapias de reemplazo renal', items: [{ label: 'Hemodiálisis y diálisis peritoneal', topicId: 'hemodialisis-dialisis-peritoneal' }, { label: 'Terapias de reemplazo renal continuas', topicId: 'terapias-reemplazo-renal-continuas' }] }
    ]
  },
  {
    title: 'VII. Endocrinología y Metabolismo',
    intro: 'Diabetes, tiroides y eje hormonal, con sus urgencias metabólicas características.',
    clusters: [
      { name: 'Diabetes mellitus', items: [{ label: 'Diagnóstico y metas de control en tipo 1 y tipo 2', topicId: 'diabetes-mellitus' }, { label: 'Cetoacidosis diabética y estado hiperosmolar hiperglucémico', topicId: 'cetoacidosis-estado-hiperosmolar' }, { label: 'Complicaciones crónicas microvasculares y macrovasculares', topicId: 'diabetes-mellitus' }, { label: 'Pie diabético', topicId: 'diabetes-mellitus' }, { label: 'Hipoglucemia y diabetes gestacional', topicId: 'diabetes-mellitus' }] },
      { name: 'Tiroides y paratiroides', items: [{ label: 'Hipotiroidismo (primario, central y subclínico)', topicId: 'hipotiroidismo' }, { label: 'Hipertiroidismo y tiroiditis', topicId: 'hipertiroidismo-tiroiditis' }, { label: 'Bocio difuso y multinodular no tóxico', topicId: 'nodulo-cancer-tiroides' }, { label: 'Tormenta tiroidea y coma mixedematoso', topicId: 'urgencias-tiroideas' }, { label: 'Nódulo tiroideo', topicId: 'nodulo-cancer-tiroides' }, { label: 'Trastornos del metabolismo óseo y mineral (paratiroides, hiper e hipocalcemia)', topicId: 'metabolismo-oseo-mineral' }, { label: 'Neoplasias del tiroides', topicId: 'nodulo-cancer-tiroides' }] },
      { name: 'Eje suprarrenal e hipofisario', items: [{ label: 'Insuficiencia suprarrenal y crisis addisoniana', topicId: 'insuficiencia-suprarrenal' }, { label: 'Síndrome de Cushing', topicId: 'sindrome-cushing' }, { label: 'Trastornos hipofisarios', topicId: 'trastornos-hipofisarios' }, { label: 'Acromegalia e hiperprolactinemia', topicId: 'acromegalia-hiperprolactinemia' }, { label: 'Síndromes poliúricos (diabetes insípida)', topicId: 'sindromes-poliuricos' }, { label: 'Hiperaldosteronismo primario', topicId: 'hta-secundaria' }, { label: 'Incidentaloma y neoplasias suprarrenales', topicId: 'incidentaloma-suprarrenal' }, { label: 'Hipogonadismo y ginecomastia', topicId: 'hipogonadismo-ginecomastia' }, { label: 'Neoplasia endocrina múltiple y síndromes de secreción hormonal ectópica', topicId: 'neoplasia-endocrina-multiple' }] },
      { name: 'Metabolismo', items: [{ label: 'Dislipidemias', topicId: 'dislipidemias' }, { label: 'Obesidad', topicId: 'obesidad' }, { label: 'Síndrome cardiovascular-renal-metabólico (CKM)', topicId: 'sindrome-cardiovascular-renal-metabolico' }, { label: 'Osteoporosis', topicId: 'osteoporosis' }] }
    ]
  },
  {
    title: 'VIII. Hematología',
    intro: 'Trastornos de las 3 líneas celulares sanguíneas: anemias, hemostasia/trombosis, y neoplasias hematológicas.',
    clusters: [
      { name: 'Anemias y trastornos de la serie roja', items: [{ label: 'Anemia ferropénica (pérdida de sangre, aporte/absorción, embarazo, refractaria)', topicId: 'anemia-ferropenica' }, { label: 'Anemia megaloblástica (deficiencia de B12 y folato)', topicId: 'anemia-megaloblastica' }, { label: 'Anemias hemolíticas hereditarias (esferocitosis, eliptocitosis, deficiencia de G6PD, deficiencia de piruvato cinasa)', topicId: 'anemias-hemoliticas-hereditarias' }, { label: 'Anemias hemolíticas adquiridas (autoinmunes, microangiopáticas, HPN)', topicId: 'anemias-hemoliticas-adquiridas' }, { label: 'Anemia de la enfermedad crónica (AEC clásica, enfermedad renal crónica, combinada, paciente crítico)', topicId: 'anemia-enfermedad-cronica' }, { label: 'Policitemia secundaria (eritrocitosis)', topicId: 'policitemia-secundaria' }, { label: 'Alteraciones de la serie blanca (leucocitosis, leucopenia, eosinofilia)', topicId: 'alteraciones-serie-blanca' }, { label: 'Porfirias', topicId: 'porfirias' }, { label: 'Anemia aplásica (idiopática, no grave, secundaria, congénita)', topicId: 'anemia-aplasica' }, { label: 'Hemoglobinopatías (talasemias, drepanocitosis)', topicId: 'hemoglobinopatias' }] },
      { name: 'Hemostasia y trombosis', items: [{ label: 'Trastornos de la coagulación y trombofilias', topicId: 'coagulacion-trombofilias' }, { label: 'Alteraciones plaquetarias cuantitativas (trombocitopenia y púrpuras, trombocitosis reactiva)', topicId: 'alteraciones-plaquetarias-cuantitativas' }, { label: 'Transfusión de hemoderivados', topicId: 'transfusion-hemoderivados' }, { label: 'Coagulación intravascular diseminada', topicId: 'coagulacion-intravascular-diseminada' }] },
      { name: 'Neoplasias hematológicas', items: [{ label: 'Síndromes mielodisplásicos (bajo riesgo, alto riesgo, hipoplásico, relacionado a tratamiento)', topicId: 'sindromes-mielodisplasicos' }, { label: 'Neoplasias mieloproliferativas (policitemia vera, trombocitemia esencial, mielofibrosis)', topicId: 'sindromes-mieloproliferativos' }, { label: 'Leucemia aguda (LMA, LPA, LLA)', topicId: 'leucemia-aguda' }, { label: 'Leucemia linfocítica crónica (LLC, SLL, MBL)', topicId: 'leucemia-linfocitica-cronica' }, { label: 'Linfomas, incluyendo linfoma de Hodgkin', topicId: 'linfomas' }, { label: 'Mieloma múltiple', topicId: 'mieloma-multiple' }, { label: 'Linfadenopatías', topicId: 'linfadenopatias' }, { label: 'Hiperesplenismo', topicId: 'hiperesplenismo' }, { label: 'Síndrome de hiperviscosidad', topicId: 'sindrome-hiperviscosidad' }] }
    ]
  },
  {
    title: 'IX. Oncología',
    intro: 'Principios oncológicos esenciales para el internista: urgencias oncológicas, cuidados de soporte, y complicaciones del tratamiento.',
    clusters: [
      { name: 'Principios oncológicos generales', items: [{ label: 'Urgencias oncológicas (síndrome de lisis tumoral, compresión medular, síndrome de vena cava superior)', topicId: 'urgencias-oncologicas' }, { label: 'Neutropenia febril', topicId: 'infecciones-neutropenico-trasplantado' }, { label: 'Cuidados de soporte y control de síntomas en cáncer', topicId: 'soporte-sintomas-cancer' }, { label: 'Síndromes paraneoplásicos y metástasis de primario desconocido', topicId: 'paraneoplasicos-primario-desconocido' }, { label: 'Complicaciones de quimioterapia y radioterapia', topicId: 'toxicidad-quimio-radioterapia' }] }
    ]
  },
  {
    title: 'X. Enfermedades Infecciosas',
    intro: 'Diagnóstico sindrómico, uso racional de antimicrobianos y manejo del huésped inmunocomprometido.',
    clusters: [
      { name: 'Infecciones frecuentes por sistema', items: [{ label: 'Infecciones del tracto urinario', topicId: 'infecciones-tracto-urinario' }, { label: 'Infecciones de piel y tejidos blandos', topicId: 'infecciones-piel-tejidos-blandos' }, { label: 'Micosis superficiales (tiña, pitiriasis versicolor, onicomicosis)', topicId: 'micosis-superficiales' }, { label: 'Infecciones osteoarticulares', topicId: 'infecciones-osteoarticulares' }, { label: 'Endocarditis infecciosa', topicId: 'endocarditis-infecciosa' }, { label: 'Infecciones de transmisión sexual (sífilis, uretritis)', topicId: 'infecciones-transmision-sexual' }, { label: 'Infecciones por herpesvirus (herpes simple, herpes zóster, mononucleosis infecciosa)', topicId: 'infecciones-herpesvirus' }] },
      { name: 'Huésped inmunocomprometido', items: [{ label: 'VIH/SIDA e infecciones oportunistas', topicId: 'vih-oportunistas' }, { label: 'Infecciones en el paciente neutropénico y trasplantado', topicId: 'infecciones-neutropenico-trasplantado' }] },
      { name: 'Principios generales', items: [{ label: 'Uso racional de antimicrobianos y resistencia antimicrobiana', topicId: 'uso-racional-antimicrobianos' }, { label: 'Vacunación en el adulto', topicId: 'vacunacion-adulto' }] },
      { name: 'Infecciones tropicales, zoonosis y parasitosis', items: [
        { label: 'Enfermedades transmitidas por vectores (dengue, paludismo, leishmaniasis)', topicId: 'enfermedades-transmitidas-vectores' },
        { label: 'Zoonosis y enfermedades bacterianas clásicas (brucelosis, fiebre tifoidea, leptospirosis, tétanos)', topicId: 'zoonosis-bacterianas-clasicas' },
        { label: 'Parasitosis intestinales y tisulares (amibiasis, giardiasis, helmintiasis, cisticercosis, triquinosis)', topicId: 'parasitosis-intestinales-tisulares' },
        { label: 'Micosis endémicas e infecciones oportunistas (histoplasmosis, coccidioidomicosis, criptococosis, neumocistosis)', topicId: 'micosis-endemicas-oportunistas' },
        { label: 'Infección por citomegalovirus', topicId: 'citomegalovirus-toxoplasmosis' },
        { label: 'Shigelosis y otras diarreas bacterianas invasivas', topicId: 'diarreas-invasivas' },
        { label: 'Toxoplasmosis', topicId: 'citomegalovirus-toxoplasmosis' },
        { label: 'Lepra', topicId: 'lepra' },
        { label: 'Candidosis mucocutánea e invasiva', topicId: 'candidosis' }
      ] }
    ]
  },
  {
    title: 'XI. Reumatología e Inmunología Clínica',
    intro: 'Enfermedades autoinmunes sistémicas y artropatías, frecuentemente subdiagnosticadas fuera de la subespecialidad.',
    clusters: [
      { name: 'Artropatías inflamatorias', items: [{ label: 'Artritis reumatoide', topicId: 'artritis-reumatoide' }, { label: 'Espondiloartritis', topicId: 'espondiloartritis' }, { label: 'Gota y enfermedad por depósito de cristales', topicId: 'gota-cristales' }, { label: 'Osteoartritis y artritis séptica', topicId: 'osteoartritis-artritis-septica' }] },
      { name: 'Enfermedades autoinmunes sistémicas', items: [{ label: 'Lupus eritematoso sistémico', topicId: 'lupus-eritematoso-sistemico' }, { label: 'Esclerosis sistémica y otras conectivopatías', topicId: 'esclerosis-sistemica' }, { label: 'Vasculitis sistémicas', topicId: 'vasculitis-sistemicas' }, { label: 'Síndrome antifosfolípido y síndrome de Sjögren', topicId: 'antifosfolipido-sjogren' }, { label: 'Miopatías inflamatorias (polimiositis y dermatomiositis)', topicId: 'miopatias-inflamatorias' }, { label: 'Síndrome de Raynaud', topicId: 'esclerosis-sistemica' }] },
      { name: 'Reumatismos de partes blandas y síndromes regionales', items: [{ label: 'Bursitis y tendinitis', topicId: 'fibromialgia-partes-blandas' }, { label: 'Lumbalgia', topicId: 'lumbalgia-hernia-canal-estrecho' }, { label: 'Síndrome de canal estrecho lumbar', topicId: 'lumbalgia-hernia-canal-estrecho' }, { label: 'Hernia de disco', topicId: 'lumbalgia-hernia-canal-estrecho' }, { label: 'Fibromialgia', topicId: 'fibromialgia-partes-blandas' }] },
      { name: 'Enfoque diagnóstico', items: [{ label: 'Fiebre de origen desconocido', topicId: 'fiebre-origen-desconocido' }] }
    ]
  },
  {
    title: 'XII. Neurología',
    intro: 'Reconocimiento y manejo agudo de la enfermedad neurológica tiempo-dependiente.',
    clusters: NEUROLOGIA_CLUSTERS
  },
  {
    title: 'XIII. Geriatría',
    intro: 'Particularidades fisiológicas y síndromes propios del adulto mayor hospitalizado.',
    clusters: [
      { name: 'Valoración y síndromes geriátricos', items: [{ label: 'Valoración geriátrica integral', topicId: 'valoracion-geriatrica-integral' }, { label: 'Biología del envejecimiento', topicId: 'biologia-envejecimiento' }, { label: 'Caídas, fragilidad y sarcopenia', topicId: 'caidas-fragilidad-sarcopenia' }, { label: 'Polifarmacia y deprescripción', topicId: 'polifarmacia-deprescripcion' }, { label: 'Abdomen agudo en el adulto mayor', topicId: 'abdomen-agudo' }] },
      { name: 'Cognición', items: [{ label: 'Delirium en el adulto mayor', topicId: 'delirium-coma-encefalopatias' }, { label: 'Demencias', topicId: 'deterioro-cognitivo-demencias' }, { label: 'Enfermedad de Alzheimer', topicId: 'deterioro-cognitivo-demencias' }, { label: 'Depresión en el adulto mayor', topicId: 'depresion-adulto-mayor' }] }
    ]
  },
  {
    title: 'XIV. Medicina Interna Ambulatoria y Preventiva',
    intro: 'El internista como médico de cabecera del adulto: prevención, cribado y problemas frecuentes en consulta externa.',
    clusters: [
      { name: 'Prevención y cribado', items: [{ label: 'Control de factores de riesgo cardiovascular', topicId: 'factores-riesgo-cardiovascular' }, { label: 'Tamizaje oncológico', topicId: 'tamizaje-oncologico' }, { label: 'Vacunación y medicina preventiva del adulto', topicId: 'vacunacion-adulto' }] },
      { name: 'Otros problemas frecuentes', items: [{ label: 'Desnutrición y evaluación del estado nutricional', topicId: 'desnutricion-estado-nutricional' }] }
    ]
  },
  {
    title: 'XV. Salud de la Mujer y Embarazo',
    intro: 'Problemas médicos específicos de la salud de la mujer y las complicaciones médicas del embarazo que el internista debe reconocer.',
    clusters: [
      { name: 'Salud de la mujer', items: [{ label: 'Salud de la mujer (climaterio, anticoncepción, cribado ginecológico)', topicId: 'salud-mujer-climaterio' }, { label: 'Cáncer de mama', topicId: 'cancer-mama' }] },
      { name: 'Complicaciones médicas del embarazo', items: [{ label: 'Complicaciones médicas del embarazo (preeclampsia-eclampsia, síndrome de HELLP) y cáncer ginecológico', topicId: 'complicaciones-embarazo' }, { label: 'Cardiopatía y embarazo', topicId: 'cardiopatia-embarazo' }, { label: 'Lupus eritematoso y embarazo', topicId: 'lupus-eritematoso-sistemico' }, { label: 'Convulsiones y embarazo', topicId: 'convulsiones-embarazo' }, { label: 'Tiroiditis posparto', topicId: 'tiroiditis-posparto' }, { label: 'Sepsis posaborto', topicId: 'sepsis-posaborto' }] }
    ]
  },
  {
    title: 'XVI. Psiquiatría',
    intro: 'Trastornos psiquiátricos frecuentes que el internista debe reconocer y manejar inicialmente en el paciente hospitalizado o ambulatorio.',
    clusters: [
      { name: 'Trastornos psiquiátricos frecuentes', items: [
        { label: 'Trastornos psiquiátricos frecuentes (depresión, ansiedad)', topicId: 'depresion-ansiedad' },
        { label: 'Esquizofrenia', topicId: 'esquizofrenia' },
        { label: 'Trastornos psicosexuales', topicId: 'trastornos-psicosexuales' },
        { label: 'Síndromes somatomorfos', topicId: 'sindromes-somatomorfos' },
        { label: 'Anorexia nerviosa', topicId: 'anorexia-nerviosa' },
        { label: 'Otros trastornos psiquiátricos frecuentes (trastornos del sueño, adicciones y alcoholismo, riesgo suicida)', topicId: 'sueno-adicciones-suicidio' }
      ] }
    ]
  },
  {
    title: 'XVII. Dermatología',
    intro: 'Enfermedades cutáneas frecuentes y manifestaciones dermatológicas de enfermedad sistémica que el internista debe reconocer.',
    clusters: [
      { name: 'Dermatología', items: DERMATOLOGIA_ITEMS }
    ]
  },
  {
    title: 'XVIII. Oftalmología y Otorrinolaringología',
    intro: 'Problemas oftalmológicos y otorrinolaringológicos frecuentes, y sus manifestaciones de enfermedad sistémica, relevantes para el internista.',
    clusters: [
      { name: 'Oftalmología', items: [{ label: 'Oftalmología básica (ojo rojo y manifestaciones oculares de enfermedad sistémica)', topicId: 'oftalmologia-basica' }, { label: 'Coriorretinitis', topicId: 'coriorretinitis' }] },
      { name: 'Otorrinolaringología', items: [{ label: 'Otorrinolaringología básica (rinosinusitis, otitis media, vértigo)', topicId: 'otorrinolaringologia-basica' }, { label: 'Laberintitis', topicId: 'laberintitis' }, { label: 'Cáncer de laringe', topicId: 'cancer-laringe' }, { label: 'Rinitis alérgica', topicId: 'rinitis-alergica' }] }
    ]
  },
  {
    title: 'XIX. Cuidados Paliativos, Bioética y Comunicación',
    intro: 'Competencias esenciales para el acompañamiento integral del paciente y su familia.',
    clusters: [
      { name: 'Control de síntomas', items: [{ label: 'Manejo del dolor y síntomas al final de la vida', topicId: 'sintomas-final-vida' }, { label: 'Sedación paliativa', topicId: 'sedacion-paliativa' }] },
      { name: 'Toma de decisiones', items: [{ label: 'Planificación anticipada de cuidados', topicId: 'planificacion-anticipada' }, { label: 'Principios de bioética clínica', topicId: 'principios-bioetica' }, { label: 'Comunicación de malas noticias', topicId: 'malas-noticias' }, { label: 'Futilidad terapéutica y limitación del esfuerzo terapéutico', topicId: 'futilidad-limitacion-esfuerzo' }, { label: 'Consentimiento informado y confidencialidad', topicId: 'consentimiento-confidencialidad' }] },
      { name: 'Tanatología y relación médico-paciente', items: [{ label: 'Tanatología: el proceso de morir y el duelo', topicId: 'tanatologia-duelo' }, { label: 'Duelo y apoyo a la familia', topicId: 'tanatologia-duelo' }, { label: 'Relación médico-paciente', topicId: 'relacion-medico-paciente' }] }
    ]
  },
  {
    title: 'XX. Farmacología Clínica y Toxicología',
    intro: 'Uso seguro del medicamento y reconocimiento de las intoxicaciones más frecuentes.',
    clusters: [
      { name: 'Prescripción segura', items: [{ label: 'Reconciliación medicamentosa', topicId: 'reconciliacion-medicamentosa' }, { label: 'Interacciones farmacológicas relevantes', topicId: 'interacciones-farmacologicas' }, { label: 'Ajuste de dosis en falla renal y hepática', topicId: 'ajuste-dosis-renal-hepatica' }, { label: 'Reacciones adversas a medicamentos y farmacovigilancia', topicId: 'reacciones-adversas-farmacovigilancia' }] },
      { name: 'Toxicología', items: [{ label: 'Intoxicación por depresores del sistema nervioso central (benzodiacepinas, opioides, alcohol)', topicId: 'depresores-snc' }, { label: 'Intoxicación por insecticidas y raticidas (organofosforados, carbamatos)', topicId: 'insecticidas-raticidas' }, { label: 'Intoxicación por paracetamol (acetaminofén)', topicId: 'intoxicacion-paracetamol' }, { label: 'Intoxicación por salicilatos', topicId: 'salicilatos' }, { label: 'Intoxicación por alcoholes tóxicos (metanol, etilenglicol)', topicId: 'alcoholes-toxicos' }, { label: 'Síndrome serotoninérgico y síndrome neuroléptico maligno', topicId: 'sindrome-serotoninergico-neuroleptico' }, { label: 'Antídotos y su uso', topicId: 'antidotos' }] }
    ]
  },
  {
    title: 'XXI. Habilidades Transversales y Procedimientos',
    intro: 'Competencias prácticas e interpretativas que atraviesan todas las subespecialidades.',
    clusters: [
      { name: 'Procedimientos', items: [{ label: 'Paracentesis, toracocentesis y punción lumbar', topicId: 'paracentesis-toracocentesis-puncion-lumbar' }, { label: 'Colocación de accesos venosos centrales', topicId: 'accesos-venosos-centrales' }, { label: 'Artrocentesis (aspiración articular)', topicId: 'osteoartritis-artritis-septica' }] },
      { name: 'Interpretación diagnóstica', items: [{ label: 'Electrocardiograma', topicId: 'electrocardiograma' }, { label: 'Gasometría arterial', topicId: 'equilibrio-acido-base' },{ label: 'Radiografía de tórax', topicId: 'radiografia-torax' }, { label: 'Radiografía de abdomen', topicId: 'radiografia-abdomen-tomografia' }, { label: 'Tomografía computada básica (tórax y abdomen)', topicId: 'radiografia-abdomen-tomografia' }, { label: 'Ecografía clínica a pie de cama (POCUS)', topicId: 'ecografia-pocus' }, { label: 'Espirometría y otras pruebas de función respiratoria', topicId: 'espirometria' }] },
      { name: 'Valoración perioperatoria', items: [{ label: 'Valoración preoperatoria (estimación de riesgo, estudios indicados, manejo perioperatorio de fármacos y poblaciones especiales)', topicId: 'valoracion-preoperatoria' }] },
      { name: 'Práctica profesional', items: [{ label: 'Seguridad del paciente y calidad de la atención', topicId: 'seguridad-paciente-calidad' }, { label: 'Metodología de la investigación y lectura crítica de la literatura', topicId: 'metodologia-bioestadistica' }, { label: 'Bioestadística clínica y epidemiología (sensibilidad, especificidad, riesgo relativo, NNT)', topicId: 'metodologia-bioestadistica' }, { label: 'Razonamiento clínico y diagnóstico', topicId: 'razonamiento-clinico' }, { label: 'Transiciones de cuidado y continuidad', topicId: 'transiciones-documentacion' }, { label: 'Documentación clínica y nota médica', topicId: 'transiciones-documentacion' }] }
    ]
  }
];
