// topics/isquemia-intestinal/content.js - enfermedad vascular del intestino: isquemia mesentérica aguda y crónica, colitis isquémica, aneurismas y disecciones.
//
// FUENTES (base 1): 1 Koelemay 2025 (guía ESVS, en Bibliografia/) · 2 Bala 2022 (guía WSES) · 3 Terlouw 2020 (guía europea de isquemia crónica)
//   4 Misiakos 2017, 5 Xu 2021, 6 Khrucharoen 2022 y 13 Hung 2021 (colitis isquémica) · 7 Kawada 2025 (no oclusiva) · 8 Goraya 2023 (descongestivos)
//   9 Sadalla 2021 (colonoscopia) · 10 Ahn 2020 (enemas) · 11 Lakkasani 2022 y 12 Pogatschnik 2025 (intestino corto)
//   De 13 solo se leyó el resumen: PMC no entrega el texto completo.
//
// DISCREPANCIAS ENTRE FUENTES, y qué se eligió:
//   Dímero D: [2] dice que puede ayudar y que uno normal no se vio en la isquemia; [1] pide no usarlo solo, ni para confirmar ni para descartar
//     (valor predictivo negativo de 87 a 96 %). Se sigue a [1], más reciente.
//   Primer estudio en la isquemia crónica: [1] ultrasonido Doppler en ayuno; [3] angioTAC. Se dicen los dos.
//   Doble antiagregante tras el stent: [1] y [3] un mes o más; [2] clopidogrel 6 meses y aspirina de por vida. Ninguna tiene ensayos propios.
//   Anticoagulación tras la trombosis venosa: [1] de 3 a 6 meses y extender si el riesgo sigue. Los DOAC, como alternativa y con menor certeza.
//   Dolor posprandial: [1] empieza a los 20 a 30 minutos; [3] a los 10 a 30. Se pone de 10 a 30.
//   Colonoscopia en la colitis isquémica: [4] sin preparación; [6] la hace con preparación en quien sangra mucho y no tiene peritonitis.
//   Antibiótico en la colitis isquémica: [4] de rutina; [5] solo en moderada o grave, con evidencia muy débil. Se sigue a [5].
//   Endoscopia en las primeras 48 horas: [4], [6] y [13]; [5] dice 2 a 3 días.
//
// ERROR VISTO: la tabla 1 de [2] tiene cambiadas las filas de «vaso afectado» entre la no oclusiva y la trombosis venosa. Aquí van bien.
// HUECOS: no hay ensayos aleatorizados de cirugía contra catéter en la isquemia aguda [2], ni de vasodilatadores en la no oclusiva [7].
//   Sin cifra segura de vasopresor «permitido» en la no oclusiva.
// NO SE DUPLICA: «Abdomen agudo», «Vasculitis sistémicas», «Fibrilación Auricular», «Trastornos de la Coagulación y Trombofilias»,
//   «Diarrea crónica y malabsorción», «Hemorragia digestiva alta y baja». La disección que viene de la aorta está en «Síndrome Aórtico Agudo».

export const meta = { id: 'isquemia-intestinal', titulo: 'Enfermedad vascular del intestino', accent: '#7a3b3b' };

export const definicionText = `<p style="margin:0 0 14px;">Es el daño del intestino porque <strong>no le llega o no le sale suficiente sangre</strong>. Hay tres cuadros que se parecen poco entre sí.</p>
<p style="margin:0 0 14px;"><strong>Isquemia mesentérica aguda</strong>: urgencia del intestino delgado. Muere cerca de la mitad. <strong>Isquemia mesentérica crónica</strong>: dolor después de comer y pérdida de peso, por arterias estrechas. <strong>Colitis isquémica</strong>: la más común; dolor leve y sangre en las heces, y casi siempre se resuelve sola.</p>
<p style="margin:0 0 14px;">La aguda tiene cuatro causas: <strong>embolia, trombosis arterial, bajo flujo sin obstrucción y trombosis venosa</strong>. Cada una se trata distinto.</p>
<p style="margin:0;">Tres errores que cuestan vidas: esperar a que el abdomen se ponga duro, confiar en un lactato normal, y no pedir la tomografía con contraste por la creatinina.</p>`;
export const definicionCite = [1, 2, 4];

export const bibliografia = [
  'Koelemay MJ, Geelkerken RH, Kärkkäinen J, Leone N, Antoniou GA, de Bruin JL, et al. European Society for Vascular Surgery (ESVS) 2025 Clinical Practice Guidelines on the Management of Diseases of the Mesenteric and Renal Arteries and Veins. Eur J Vasc Endovasc Surg. 2025;70:153-218. doi:10.1016/j.ejvs.2025.06.010',
  'Bala M, Catena F, Kashuk J, De Simone B, Gomes CA, Weber D, et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2022;17:54. doi:10.1186/s13017-022-00443-x',
  'Terlouw LG, Moelker A, Abrahamsen J, Acosta S, Bakker OJ, Baumgartner I, et al. European guidelines on chronic mesenteric ischaemia. United European Gastroenterol J. 2020;8:371-395. doi:10.1177/2050640620916681',
  'Misiakos EP, Tsapralis D, Karatzas T, Lidoriki I, Schizas D, Sfyroeras GS, et al. Advents in the Diagnosis and Management of Ischemic Colitis. Front Surg. 2017;4:47. doi:10.3389/fsurg.2017.00047',
  'Xu Y, Xiong L, Li Y, Jiang X, Xiong Z. Diagnostic methods and drug therapies in patients with ischemic colitis. Int J Colorectal Dis. 2021;36:47-56. doi:10.1007/s00384-020-03739-z',
  'Khrucharoen U, Jensen DM. Ischemic colitis as a cause of severe hematochezia: A mini review. J Clin Exp Gastroenterol. 2022;1:22-26. doi:10.46439/gastro.1.005',
  'Kawada H, Nagata S, Noda Y, Kawai N, Ando T, Kaga T, et al. Nonocclusive Mesenteric Ischemia: A Review for Interventional Radiologists. Interv Radiol (Higashimatsuyama). 2025;10:e20230026. doi:10.22575/interventionalradiology.2023-0026',
  'Goraya MHN, Inayat F, Taj S, Awan JR, Mohyudin A, Ali SH, et al. Acute ischemic colitis associated with oral decongestant use: a systematic review. J Clin Transl Res. 2023;9:195-205. PMC10238105',
  'Sadalla S, Lisotti A, Fuccio L, Fusaroli P. Colonoscopy-related colonic ischemia. World J Gastroenterol. 2021;27:7299-7310. doi:10.3748/wjg.v27.i42.7299',
  'Ahn Y, Hong GS, Lee JH, Lee CW, Kim SO. Ischemic colitis after enema administration: Incidence, timing, and clinical features. World J Gastroenterol. 2020;26:6442-6454. doi:10.3748/wjg.v26.i41.6442',
  'Lakkasani S, Seth D, Khokhar I, Touza M, Dacosta TJ. Concise review on short bowel syndrome: Etiology, pathophysiology, and management. World J Clin Cases. 2022;10:11273-11282. doi:10.12998/wjcc.v10.i31.11273',
  'Pogatschnik C, Russell L. Dietary Interventions for Short Bowel Syndrome in Adults. Nutrients. 2025;17:2198. doi:10.3390/nu17132198',
  'Hung A, Calderbank T, Samaan MA, Plumb AA, Webster G. Ischaemic colitis: practical challenges and evidence-based recommendations for management. Frontline Gastroenterol. 2021;12:44-52. doi:10.1136/flgastro-2019-101204'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Parece isquemia mesentérica aguda',
      tituloB: 'Parece colitis isquémica',
      compensada: '<strong>Dolor intenso con abdomen blando</strong>, vómito o diarrea, y una fuente de émbolos (casi siempre fibrilación auricular). También: dolor nuevo en quien tiene aterosclerosis, o distensión sin explicación en quien usa vasopresores. Se pide angioTAC ya.',
      descompensada: 'Persona mayor con <strong>cólico leve del lado izquierdo, urgencia por evacuar y sangre roja en las primeras 24 horas</strong>. Suele estar estable. Se confirma con tomografía y colonoscopia. Dolor intenso del lado derecho y sin sangre: tratarla como grave.'
    },
    laboratorio: [
      { prueba: 'Lactato', utilidad: 'Alto: hay mala perfusión y peor pronóstico. Normal: no descarta isquemia. No es un marcador del intestino.' },
      { prueba: 'Dímero D', utilidad: 'Se eleva en casi cualquier abdomen agudo. No usarlo solo para confirmar ni para descartar.' },
      { prueba: 'Biometría, PCR y gasometría', utilidad: 'Leucocitos altos en más de 90 %. Aumentan la sospecha; ninguno cierra el diagnóstico.' },
      { prueba: 'Amilasa', utilidad: 'Se eleva en cerca de la mitad de las isquemias agudas. Puede confundir con pancreatitis.' },
      { prueba: 'Creatinina', utilidad: 'Se mide, pero no se espera el resultado: una creatinina alta no retrasa la angioTAC de urgencia.' }
    ],
    no_invasivos: [
      { metodo: 'Ultrasonido Doppler mesentérico', interpretacion: 'Primer estudio en la isquemia crónica. No sirve en la urgencia: el gas estorba y no ve oclusiones distales.', cutoff: 'Ayuno de 4 horas o más. Velocidad sistólica en la mesentérica superior mayor de 275 cm/s: estenosis de 70 % o más, según un estudio' },
      { metodo: 'Colonoscopia', interpretacion: 'Confirma la colitis isquémica: lesión por segmentos, con recto casi siempre sano. Tomar biopsias, salvo si se ve gangrena.', cutoff: 'En 48 horas, con poco aire o con CO₂. No hacerla con peritonitis' },
      { metodo: 'Endoscopia alta', interpretacion: 'En la isquemia crónica descarta otras causas. Si es normal, no la descarta.', cutoff: 'Pensar en isquemia si hay úlceras sin H. pylori ni AINE' }
    ],
    imagen: [
      { modalidad: 'AngioTAC en fase arterial y venosa', hallazgos: 'El estudio de la urgencia. Cortes de 1 mm o menos, sin contraste oral. Escribir en la solicitud «sospecha de isquemia mesentérica»: si no se avisa, se pasa por alto.' },
      { modalidad: 'Tomografía con contraste en la colitis', hallazgos: 'Pared gruesa por segmentos, huellas digitales y grasa inflamada. Puede ser normal si es leve. Si solo afecta el lado derecho, completar con angioTAC.' },
      { modalidad: 'AngioRM', hallazgos: 'Alternativa en la isquemia crónica si no se puede usar contraste yodado. No en la urgencia.' },
      { modalidad: 'Radiografía simple', hallazgos: 'No sirve para descartar isquemia. Solo cambia cuando ya hay infarto o perforación.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Tres preguntas, en este orden. <strong>¿Es aguda, crónica o del colon?</strong> Decide la prisa. <strong>Si es aguda, ¿por qué falta la sangre?</strong> Embolia, trombosis, bajo flujo o vena tapada. <strong>¿Hay peritonitis?</strong> Si la hay, se abre el abdomen, sea cual sea la causa.',
    escalas: [
      { nombre: 'Isquemia aguda: ¿cuál de las cuatro? (calculadora disponible)', componentes: 'Dolor · fuente de émbolos · aterosclerosis · choque · riesgo de trombosis', formula: 'La historia orienta. La angioTAC decide.', interpretacion: 'No es una escala validada: es una guía para no olvidar causas.' },
      { nombre: 'Isquemia aguda: qué sigue tras la angioTAC (calculadora disponible)', componentes: 'Causa · peritonitis · centro con cirugía vascular', formula: 'Arteria tapada: abrirla. Vena: heparina. Bajo flujo: corregir la causa.', interpretacion: 'Con peritonitis: laparotomía en todas.' },
      { nombre: 'Probabilidad de isquemia crónica (calculadora disponible)', componentes: 'Peso · enfermedad cardiovascular · tronco celíaco · mesentérica superior', formula: 'De 0 a 28 puntos.', interpretacion: '0 a 5: 19 %. 6 a 18: 45 %. 19 o más: 92 %.' },
      { nombre: 'Trombosis venosa: cuánto anticoagular (calculadora disponible)', componentes: 'Causa pasajera, permanente o sin causa · sangrado', formula: 'Al menos de 3 a 6 meses.', interpretacion: 'Sin causa o con causa permanente: indefinida.' },
      { nombre: 'Colitis isquémica: datos de mal pronóstico (calculadora disponible)', componentes: 'Signos vitales · peritonitis · sitio · sangrado · laboratorio', formula: 'Peritonitis, gangrena o aire en la pared: cirugía.', interpretacion: 'Solo lado derecho: 48 % evoluciona mal, contra 12 % en el resto.' },
      { nombre: 'Colonoscopia de Favier en la colitis isquémica', componentes: 'I: enrojecimiento y erosiones · II: úlceras profundas sin necrosis · III: gangrena', formula: 'Tres grados, según la capa dañada.', interpretacion: 'III: alto riesgo de cirugía.' },
      { nombre: 'Aneurisma visceral: ¿tratar o vigilar? (calculadora disponible)', componentes: 'Arteria · diámetro · síntomas · infección · embarazo', formula: 'Casi todos desde 30 mm. Pancreatoduodenal, desde 15 mm.', interpretacion: 'Con síntomas: reparar sin importar el tamaño.' },
      { nombre: 'Intestino corto: ¿podrá dejar la nutrición intravenosa? (calculadora disponible)', componentes: 'Centímetros que quedan · colon y válvula ileocecal', formula: 'Corte: 115, 60 o 35 cm según lo que se conserve.', interpretacion: 'Orienta; la adaptación tarda hasta 2 años.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Isquemia mesentérica aguda: reconocerla y actuar',
      color: '#8c2e3a',
      figura: 'cuatro-causas',
      definicion: 'La sangre deja de llegar de golpe al intestino, casi siempre por la arteria mesentérica superior.',
      fisiopatologia: 'La lesión empieza en la mucosa y avanza hacia afuera. Por eso al inicio duele mucho y el abdomen sigue blando. Cuando aparece la peritonitis, ya hay necrosis.',
      epidemiologia: 'Cerca de 6 casos por 100,000 personas al año. Después de los 75 años causa más abdomen agudo que la apendicitis. Muere cerca de la mitad.',
      factores_riesgo: ['Fibrilación auricular', 'Aterosclerosis', 'Choque o vasopresores', 'Diálisis', 'Trombofilia o cirrosis'],
      clinica: '<strong>Dolor desproporcionado a la exploración.</strong> Vómito y diarrea. El dolor puede bajar unas horas antes de la peritonitis: no es mejoría.',
      criterios_dx: '<strong>AngioTAC en fase arterial y venosa, de inmediato</strong>. Se necesita el cuadro clínico, el vaso tapado o estrecho, y datos de daño en el intestino. Pedirla aunque la creatinina esté alta.',
      laboratorio: 'Ninguna prueba confirma ni descarta. El lactato y el dímero D no se usan solos. Lactato alto con dolor abdominal: adelantar la angioTAC.',
      imagen: 'Pared que no capta contraste, adelgazada, aire en la pared o en la vena porta: daño avanzado, aunque no siempre irreversible.',
      dx_diferencial: 'Pancreatitis, obstrucción, perforación, úlcera, disección aórtica y gastroenteritis. Ver «Abdomen agudo».',
      tx_medico: 'Cristaloides con vigilancia, corregir potasio y acidosis, sonda nasogástrica, oxígeno y ayuno. Avisar a cirugía general, vascular y radiología intervencionista al mismo tiempo.',
      tx_farmacologico: '<strong>Heparina no fraccionada a dosis plena</strong>, si no hay contraindicación. <strong>Antibiótico de amplio espectro</strong> desde el inicio, según el protocolo local. Vasopresor, solo el necesario.',
      tx_intervencionista: 'Peritonitis: laparotomía sin demora. Sin peritonitis: abrir la arteria, primero por catéter si hay experiencia. Se restablece el flujo antes de resecar.',
      criterios_uci: 'Todos los casos. La peritonitis, el choque y la falla de órganos indican intestino muerto.',
      criterios_tips: 'Un estudio encontró que cada 6 horas de retraso en la tomografía duplican la mortalidad.',
      criterios_trasplante: 'Si el hospital no tiene cirugía vascular: iniciar heparina, antibiótico y líquidos, y trasladar.',
      pronostico: 'Con revascularización murió 42 % a los 30 días; sin ella, 62 %.',
      algoritmo: ['Dolor intenso, abdomen blando', 'AngioTAC, sin esperar creatinina', 'Líquidos, heparina y antibiótico', '¿Peritonitis? Laparotomía', 'Abrir el vaso', 'Resecar solo lo muerto', 'Segunda revisión en 24 a 48 h']
    },
    {
      nombre: 'Embolia de la arteria mesentérica superior',
      color: '#a8562a',
      definicion: 'Un coágulo, casi siempre del corazón, tapa la arteria.',
      fisiopatologia: 'Se aloja de 3 a 10 cm después del origen. Por eso el yeyuno proximal y el colon suelen salvarse.',
      epidemiologia: 'Cerca de la mitad de las oclusiones arteriales. Va bajando.',
      factores_riesgo: ['Fibrilación auricular', 'Infarto reciente', 'Trombo en el ventrículo', 'Endocarditis', 'Enfermedad valvular'],
      clinica: 'La tríada: dolor súbito e intenso con abdomen casi normal, vómito o diarrea, y una fuente de émbolos. Buscar también ictus o una pierna fría.',
      criterios_dx: 'AngioTAC: defecto ovalado rodeado de contraste, en la parte media o distal de la arteria, sin calcio. Más de 20 % tiene émbolos en otros órganos, como bazo y riñón.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Trombosis arterial, cólico renal y gastroenteritis.',
      tx_medico: 'El de toda isquemia aguda, sin perder minutos.',
      tx_farmacologico: 'Heparina a dosis plena y antibiótico. Después, anticoagulación de largo plazo por la fuente del émbolo.',
      tx_intervencionista: 'Sin peritonitis: aspirar el coágulo por catéter. Con peritonitis: laparotomía y embolectomía abierta. La trombólisis local no se usa si hay peritonitis, cirugía reciente o sangrado.',
      criterios_uci: 'Peritonitis, acidosis o choque.',
      criterios_tips: 'Toda persona con fibrilación auricular y dolor abdominal agudo tiene una embolia hasta demostrar lo contrario.',
      criterios_trasplante: 'Ecocardiograma y ritmo. Ver «Fibrilación Auricular».',
      pronostico: 'Mejor si se abre antes de la necrosis.',
      algoritmo: ['Dolor súbito y fuente de émbolos', 'AngioTAC', 'Heparina', 'Aspiración o embolectomía', 'Anticoagular a largo plazo']
    },
    {
      nombre: 'Trombosis de la arteria mesentérica superior',
      color: '#8a5a2e',
      definicion: 'Una placa antigua en el origen de la arteria se tapa por completo.',
      fisiopatologia: 'La estrechez de años creó vasos colaterales. Cuando ya no alcanzan, por el coágulo o por deshidratación, anemia o bajo gasto, el intestino se infarta.',
      epidemiologia: 'Cada vez más común; en algunas series ya iguala a la embolia.',
      factores_riesgo: ['Aterosclerosis en otras arterias', 'Tabaco', 'Deshidratación', 'Bajo gasto cardiaco'],
      clinica: 'Inicio menos brusco. Preguntar por los meses previos: <strong>dolor después de comer, miedo a comer y pérdida de peso</strong>.',
      criterios_dx: 'AngioTAC: coágulo sobre una placa con calcio en el origen, a menudo con el tronco celíaco también estrecho. Si las arterias están muy cerradas y hay dolor agudo, sospechar isquemia aunque no se vea un coágulo.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Embolia, úlcera, pancreatitis y cáncer.',
      tx_medico: 'El de toda isquemia aguda. Corregir la deshidratación y la anemia.',
      tx_farmacologico: 'Heparina a dosis plena y antibiótico. Tras un stent, antiagregante; de largo plazo, también estatina.',
      tx_intervencionista: 'Sin peritonitis: angioplastia con stent. Con peritonitis: laparotomía, y desde ahí stent por vía retrógrada o puente.',
      criterios_uci: 'Peritonitis, acidosis o choque.',
      criterios_tips: 'Quien tiene isquemia crónica y ahora le duele sin comer está a punto de infartarse: revascularizar con urgencia.',
      criterios_trasplante: 'Imagen de control en los primeros 6 meses.',
      pronostico: 'A 5 años vive cerca de 1 de cada 5, sobre todo por otras enfermedades cardiovasculares.',
      algoritmo: ['Dolor al comer desde hace meses', 'AngioTAC', 'Heparina', 'Stent o puente', 'Prevención cardiovascular']
    },
    {
      nombre: 'Isquemia mesentérica no oclusiva',
      color: '#5a4a7a',
      definicion: 'El intestino se infarta con las arterias abiertas, porque el flujo es muy bajo.',
      fisiopatologia: 'En el choque, los vasos del intestino se cierran para cuidar el cerebro y el corazón. Los vasopresores lo aumentan. La presión alta dentro del abdomen también.',
      epidemiologia: 'Cerca de 15 % de las isquemias agudas. Muere de 58 a 73 %.',
      factores_riesgo: ['Choque cardiogénico o séptico', 'Cirugía cardiaca', 'Diálisis', 'Vasopresores a dosis altas', 'Quemaduras extensas', 'Digoxina o cocaína'],
      clinica: 'En quien está sedado, el dolor no se ve. Sospechar si hay <strong>distensión, sangrado digestivo, no tolera la dieta o sube la necesidad de vasopresor</strong> sin otra explicación.',
      criterios_dx: 'Persona en choque, con angioTAC que muestra pared sin contraste, aire en la pared o en la vena porta, y <strong>sin estenosis importante</strong> de la mesentérica superior. Esos datos faltan en 4 de cada 10: una tomografía normal no la descarta.',
      laboratorio: 'El lactato alto indica mala perfusión, no intestino. Ni el lactato ni el dímero D confirman o descartan.',
      imagen: 'Vasos delgados y con tramos estrechos. La angiografía se reserva para tratar.',
      dx_diferencial: 'Oclusión arterial, trombosis venosa, íleo y colitis por C. difficile.',
      tx_medico: '<strong>Tratar la causa</strong>: volumen, gasto cardiaco y foco de sepsis. Bajar o quitar el vasopresor en cuanto se pueda. Medir la presión intraabdominal.',
      tx_farmacologico: 'Antibiótico, y heparina si no sangra. Papaverina en la arteria, donde haya experiencia: bolo de 80 mg y luego 30 a 60 mg por hora, de 24 a 72 horas. Puede bajar la presión. No hay ensayos aleatorizados.',
      tx_intervencionista: 'Peritonitis, perforación o deterioro: laparotomía. <strong>Síndrome compartimental abdominal: descompresión urgente.</strong>',
      criterios_uci: 'Se presenta casi siempre en terapia intensiva.',
      criterios_tips: 'Si hace falta apoyo, se prefiere noradrenalina con dobutamina antes que vasopresina.',
      criterios_trasplante: 'Suspender la nutrición enteral ante la sospecha. Ver «Soporte Nutricional del Crítico».',
      pronostico: 'El peor de los cuatro tipos.',
      algoritmo: ['Choque y distensión sin explicación', 'AngioTAC en dos fases', 'Corregir la causa', 'Medir presión del abdomen', '¿Peritonitis? Laparotomía', 'Vasodilatador por catéter, si se puede']
    },
    {
      nombre: 'Trombosis venosa mesentérica aguda',
      color: '#3d5a73',
      definicion: 'La sangre entra al intestino, pero no puede salir. Síntomas de menos de 4 semanas.',
      fisiopatologia: 'La pared se llena de líquido y sangre. Si el coágulo llega a las venas pequeñas, se infarta.',
      epidemiologia: 'Cerca de 1 de cada 10 isquemias agudas. Personas más jóvenes, de 45 a 62 años, y más hombres.',
      factores_riesgo: ['Cirrosis', 'Cáncer', 'Pancreatitis', 'Enfermedad inflamatoria intestinal', 'Neoplasia mieloproliferativa', 'Cirugía reciente', 'Estrógenos'],
      clinica: 'Dolor vago que crece en días, con náusea y diarrea. Más de tres cuartas partes llevan 2 o 3 días así antes del diagnóstico. Fiebre alta con escalofrío: pensar en trombosis infectada (pileflebitis).',
      criterios_dx: 'Tomografía con contraste en <strong>fase arterial y venosa (portal)</strong>: coágulo en la vena mesentérica superior y pared gruesa. El Doppler solo no basta.',
      laboratorio: 'Buscar la causa: enfermedad del hígado, cáncer, inflamación e infección. <strong>JAK2</strong> si no hay una causa clara: sale positivo en 1 de cada 3. Trombofilia solo si el resultado cambia la decisión de suspender el anticoagulante.',
      dx_diferencial: 'Oclusión arterial, enfermedad de Crohn y enteritis infecciosa.',
      tx_medico: 'Ayuno, líquidos y analgesia. Sonda nasogástrica si hay íleo.',
      tx_farmacologico: '<strong>Heparina desde el diagnóstico</strong>: no fraccionada o de bajo peso molecular. Luego, de 3 a 6 meses con warfarina o heparina de bajo peso; el DOAC es una alternativa con menos evidencia. <strong>Indefinida</strong> si no hay causa o si es permanente. Antibiótico solo con infección o perforación.',
      tx_intervencionista: 'Empeora a pesar de la heparina: trombólisis o trombectomía por catéter. Peritonitis: laparotomía y resección mínima.',
      criterios_uci: 'Peritonitis, sangrado grave o choque.',
      criterios_tips: 'La mayoría mejora solo con anticoagulación. La cirugía no quita el coágulo: quita intestino muerto.',
      criterios_trasplante: 'Ver «Síndromes Mieloproliferativos» y «Trastornos de la Coagulación y Trombofilias».',
      pronostico: 'El mejor de los cuatro: muere cerca de 10 %.',
      algoritmo: ['Dolor de días y factor de riesgo', 'Tomografía con fase venosa', 'Heparina', '¿Empeora? Catéter', '¿Peritonitis? Laparotomía', 'Buscar la causa', 'Definir la duración']
    },
    {
      nombre: 'Disección aislada de la mesentérica superior o del tronco celíaco',
      color: '#6a5a3a',
      definicion: 'La pared de la arteria se abre por dentro, sin que la aorta esté disecada.',
      epidemiologia: 'Hombres cerca de los 54 años. Más de 4 de cada 10 tienen hipertensión, y otros tantos fuman o fumaron.',
      factores_riesgo: ['Sexo masculino', 'Hipertensión', 'Tabaco'],
      clinica: 'Dolor abdominal agudo en más de 90 %. También se encuentra por casualidad.',
      criterios_dx: 'Solo la angioTAC la demuestra. Descartar que venga de la aorta: ver «Síndrome Aórtico Agudo».',
      laboratorio: 'No aplica',
      tx_medico: 'Sin datos de isquemia: ayuno, líquidos, analgesia y control de la presión. Así mejora más de 8 de cada 10.',
      tx_farmacologico: 'Antihipertensivo si hace falta. Antiagregante, por consenso: los estudios no muestran que cambie el resultado.',
      tx_intervencionista: 'Stent si el dolor no cede y se sospecha isquemia. No tratar por catéter a quien no tiene síntomas ni complicaciones.',
      criterios_uci: 'Dolor que no cede, peritonitis o rotura.',
      criterios_tips: 'El infarto del intestino es raro: 2 de cada 100.',
      criterios_trasplante: 'Doppler cada año, para buscar aneurisma o estrechez.',
      pronostico: 'Bueno: mortalidad de 0,5 %.',
      algoritmo: ['AngioTAC', '¿Viene de la aorta?', '¿Isquemia? Stent', 'Si no: presión, analgesia y ayuno', 'Doppler anual']
    },
    {
      nombre: 'Necrosis intestinal y segunda revisión',
      color: '#7a1f2e',
      definicion: 'Parte del intestino ya murió. La cirugía busca quitar lo mínimo.',
      fisiopatologia: 'Lo que se ve dudoso puede recuperarse cuando vuelve la sangre. Lo muerto causa sepsis.',
      factores_riesgo: ['Retraso en el diagnóstico', 'Lactato alto', 'Falla de órganos'],
      clinica: 'Rigidez, fiebre, choque o acidosis que no mejora, incluso después de abrir la arteria por catéter.',
      criterios_dx: 'Peritonitis en la exploración. En la tomografía, la pared adelgazada «como papel» es el dato que más se asocia a necrosis completa.',
      laboratorio: 'Un lactato mayor de 2 mmol/L se asocia a daño irreversible, pero no basta para decidir.',
      tx_medico: 'Reanimación, calor, corregir la acidosis y la coagulación.',
      tx_farmacologico: 'Antibiótico de amplio espectro, 4 días o más según la evolución. Heparina después de operar, con vigilancia del sangrado.',
      tx_intervencionista: 'Resecar solo lo claramente muerto y no unir los extremos si está inestable. Abdomen con cierre temporal y <strong>nueva revisión en 24 a 48 horas</strong>.',
      criterios_uci: 'Todos los casos.',
      criterios_tips: 'El fluorescente verde de indocianina ayuda a ver qué intestino vive, si se dispone de él. Anotar siempre cuántos centímetros quedan.',
      criterios_trasplante: 'Necrosis de casi todo el intestino en alguien frágil: hablar con la familia. No operar puede ser lo correcto. Ver «Futilidad y limitación del esfuerzo terapéutico».',
      pronostico: 'Depende de cuánto intestino queda y de las otras enfermedades.',
      algoritmo: ['Laparotomía', 'Devolver el flujo', 'Resecar lo muerto', 'Sin unir si está inestable', 'Revisar en 24 a 48 h', 'Anotar centímetros']
    },
    {
      nombre: 'Los días después de revascularizar',
      color: '#3f6b52',
      definicion: 'La arteria ya está abierta, pero el riesgo sigue.',
      fisiopatologia: 'Al volver la sangre, el intestino libera sustancias que causan fuga de líquido y falla de órganos: es la lesión por reperfusión.',
      clinica: 'Vigilar abdomen, orina, lactato y vasopresor. Dolor o rigidez nuevos: necrosis o arteria tapada otra vez.',
      criterios_dx: 'Signos peritoneales que siguen tras abrir la arteria: hay intestino muerto. Operar, no esperar.',
      laboratorio: 'Potasio, magnesio y fósforo cada día al empezar a comer: bajan en el síndrome de realimentación.',
      tx_medico: 'Líquidos con medida, para no elevar la presión del abdomen. Empezar a comer cuando la isquemia esté resuelta y la persona estable. Con isquemia activa, retrasar la vía enteral y dar nutrición intravenosa a los 3 a 7 días. Tiamina si hay desnutrición.',
      tx_farmacologico: 'Heparina tras la cirugía. Con stent: aspirina más clopidogrel al menos un mes, y luego uno solo de por vida. Si ya usa anticoagulante, agregar un solo antiagregante por 4 semanas. Estatina y control de la presión en la causa aterosclerótica.',
      criterios_uci: 'Falla de órganos, lactato que sube o abdomen tenso.',
      criterios_tips: 'La duración del doble antiagregante se tomó prestada del corazón: ningún ensayo la probó en el intestino. Una guía usa clopidogrel 6 meses.',
      criterios_trasplante: 'Angiotomografía o Doppler en los primeros 6 meses.',
      pronostico: 'Cerca de 8 % reingresa por isquemia.',
      algoritmo: ['Terapia intensiva', 'Abdomen cada pocas horas', '¿Peritonitis? Operar', 'Comer cuando esté estable', 'Antiagregante o anticoagulante', 'Imagen en 6 meses']
    },
    {
      nombre: 'Intestino corto después de la isquemia',
      color: '#5a6a3a',
      definicion: 'Quedan menos de 180 a 200 cm de intestino delgado, y no alcanza para absorber agua y nutrientes.',
      fisiopatologia: 'Lo que queda se adapta durante unos 2 años. El colon ayuda: absorbe agua y aprovecha calorías.',
      factores_riesgo: ['Resección amplia', 'Perder el colon', 'Perder la válvula ileocecal'],
      clinica: 'Diarrea abundante, sed, pérdida de peso y calambres. Confusión con marcha inestable tras comer carbohidratos: acidosis por D-lactato.',
      criterios_dx: 'Menos de 180 a 200 cm de intestino delgado, más datos de mala absorción. Clasificar según lo que se conserva: sin colon, con parte del colon, o con íleon, válvula y colon.',
      laboratorio: 'Sodio, potasio y magnesio. Vitaminas A, B12, D y E, folato, hierro, zinc y cobre. La B12 falta si se quitaron más de 60 cm de íleon.',
      tx_medico: 'Nutrición intravenosa al inicio y comer en cuanto se tolere, porque estimula la adaptación. Comidas pequeñas y carbohidratos complejos. <strong>Suero oral, no agua sola</strong>: el agua y los jugos aumentan las pérdidas. Con colon: menos grasa y menos oxalato.',
      tx_farmacologico: 'B12, y las vitaminas y minerales que falten. <strong>Teduglutida</strong> en centros con experiencia: reduce los días de nutrición intravenosa. D-lactato: suspender carbohidratos, metronidazol o vancomicina oral, y tiamina.',
      tx_intervencionista: 'Volver a unir el intestino al colon en cuanto se pueda. Trasplante si la nutrición intravenosa falla.',
      criterios_uci: 'Deshidratación con falla renal, o fiebre con catéter central.',
      criterios_tips: 'Corte para dejar la nutrición intravenosa: 115 cm sin colon, 60 cm con parte del colon, 35 cm con válvula y colon.',
      criterios_trasplante: 'Referir a un centro de falla intestinal.',
      pronostico: 'Una de cada 4 personas con intestino corto por isquemia deja la nutrición intravenosa en 2 años.',
      algoritmo: ['Medir lo que queda', 'Nutrición intravenosa', 'Comer pronto', 'Suero oral', 'Reponer B12 y minerales', 'Unir al colon', 'Teduglutida o trasplante']
    },
    {
      nombre: 'Isquemia mesentérica crónica',
      color: '#8a6a2e',
      figura: 'arterias',
      definicion: 'Las arterias estrechas no alcanzan a llevar la sangre extra que pide la digestión. Es la «angina abdominal».',
      fisiopatologia: 'Después de comer, el flujo del intestino sube de 30 a 150 %. Hay muchas colaterales: por eso suelen necesitarse dos arterias dañadas.',
      epidemiologia: 'Cerca de 9 casos por 100,000 personas al año. Dos de cada tres son mujeres.',
      factores_riesgo: ['Tabaco', 'Hipertensión', 'Diabetes', 'Colesterol alto', 'Enfermedad vascular en otro sitio'],
      clinica: 'Dolor que empieza <strong>10 a 30 minutos después de comer y dura 1 o 2 horas</strong>. Come menos por miedo al dolor y baja de peso. A veces hay diarrea o soplo. La tríada completa solo está en 22 %.',
      criterios_dx: 'Síntomas compatibles más estenosis: <strong>mayor de 50 % en la mesentérica superior y en otra arteria</strong>. Con una sola arteria dañada, se pide 70 % o más, dolor al comer, y pérdida de peso o cambio en la forma de comer. Descartar antes otras causas.',
      laboratorio: 'Lactato, LDH y leucocitos normales no la descartan. Puede haber anemia y albúmina baja por desnutrición.',
      imagen: 'Doppler en ayuno para empezar, y angioTAC para confirmar y planear.',
      dx_diferencial: 'Cáncer, pancreatitis crónica, celiaquía, úlcera e intestino irritable. Endoscopia alta y tomografía a todos; colonoscopia si hay diarrea.',
      tx_medico: '<strong>No retrasar la revascularización para «nutrir primero»</strong>: no ha mostrado beneficio, y forzar la comida en un caso avanzado podría provocar un infarto.',
      tx_farmacologico: 'Aspirina o clopidogrel, estatina y control de la presión desde el diagnóstico. Tras el stent: los dos antiagregantes al menos un mes y después uno de por vida.',
      tx_intervencionista: 'Stent en la mesentérica superior: es la primera opción. Cirugía abierta si el stent no es posible o falla, en personas con buen estado.',
      criterios_uci: '<strong>Dolor en reposo, diarrea o pérdida de peso grave</strong>: está por infartarse. Revascularizar con urgencia.',
      criterios_tips: 'Meses de estudios buscando un cáncer que no aparece, en una persona fumadora que perdió peso: pedir angioTAC.',
      criterios_trasplante: 'Primer año: revisión clínica y Doppler. Dejar el tabaco.',
      pronostico: 'Mejora 95 % si hay varias arterias dañadas, y 69 % si es una.',
      algoritmo: ['Dolor al comer y pérdida de peso', 'Endoscopia y tomografía', 'Doppler o angioTAC', '¿Dos arterias? Muy probable', 'Stent en la mesentérica superior', 'Antiagregante y estatina', 'Revisión en el primer año']
    },
    {
      nombre: 'Estenosis mesentérica sin síntomas',
      color: '#6a6a4a',
      definicion: 'La arteria está estrecha en un estudio pedido por otra razón.',
      epidemiologia: 'Se ve en 6 a 29 % de los estudios, y hasta en 67 % de los mayores de 80 años.',
      factores_riesgo: ['Edad', 'Aterosclerosis'],
      clinica: 'Ninguna. Preguntar de forma directa por dolor al comer y peso.',
      criterios_dx: 'Estenosis en la imagen y ausencia de síntomas abdominales.',
      laboratorio: 'No aplica',
      tx_medico: 'Una sola arteria: no se interviene. Enseñar los síntomas de alarma si son dos o más.',
      tx_farmacologico: 'Prevención cardiovascular: estatina, antiagregante y presión según el riesgo. Ver «Control de Factores de Riesgo Cardiovascular».',
      tx_intervencionista: 'Se puede considerar un stent con las tres arterias afectadas, o antes de una cirugía abdominal mayor que vaya a cortar colaterales. La evidencia es muy baja.',
      criterios_tips: 'La mayoría muere de cáncer o de enfermedad cardiovascular, no del intestino.',
      criterios_trasplante: 'Preguntar por síntomas en cada consulta.',
      pronostico: 'Con una arteria dañada, el riesgo de infarto intestinal es muy bajo.',
      algoritmo: ['¿Duele al comer?', '¿Cuántas arterias?', 'Prevención cardiovascular', 'Enseñar alarmas']
    },
    {
      nombre: 'Síndrome del ligamento arcuato medio',
      color: '#7a5a6a',
      definicion: 'Una banda del diafragma aprieta el tronco celíaco y causa dolor después de comer.',
      fisiopatologia: 'Aprieta más al sacar el aire. No está claro si el dolor es por falta de sangre o por los nervios de la zona.',
      epidemiologia: 'La compresión se ve en 3 a 7 % de personas sin síntomas. El síndrome es raro: mujeres jóvenes y delgadas.',
      factores_riesgo: ['Mujer joven', 'Bajo peso'],
      clinica: 'Dolor en la boca del estómago después de comer, con pérdida de peso o diarrea.',
      criterios_dx: 'Por descarte, en equipo. Dolor al comer, más <strong>estenosis de 70 % o más por compresión, vista con dos estudios en inspiración y espiración</strong>, más endoscopia y ultrasonido normales.',
      laboratorio: 'No aplica',
      imagen: 'Doppler con inspiración y espiración para empezar. Imagen en gancho en la angioTAC.',
      dx_diferencial: 'Dispepsia funcional, intestino irritable, trastorno alimentario y cálculos.',
      tx_medico: 'Primero, agotar otras causas. Incluir salud mental en la valoración.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'En personas bien elegidas: cirugía para cortar el ligamento, de preferencia por laparoscopia. <strong>No poner un stent antes de liberar</strong>: se rompe.',
      criterios_tips: 'Ver la compresión no es tener el síndrome. Muchas personas la tienen y nunca les duele.',
      criterios_trasplante: 'Si el dolor sigue tras la cirugía: revisar si la arteria quedó estrecha.',
      pronostico: 'A 3 años, 6 de cada 10 siguen bien tras la cirugía laparoscópica.',
      algoritmo: ['Descartar lo demás', 'Doppler con respiración', 'Segundo estudio', 'Equipo con experiencia', 'Cortar el ligamento']
    },
    {
      nombre: 'Vuelve el dolor después del stent mesentérico',
      color: '#8a4a5e',
      definicion: 'La arteria se cierra otra vez (reestenosis).',
      epidemiologia: 'Los síntomas vuelven en 1 de cada 4, casi siempre en el primer año. Es más común con stent que con cirugía.',
      factores_riesgo: ['Seguir fumando', 'Suspender el antiagregante'],
      clinica: 'Regresa el dolor al comer o baja el peso.',
      criterios_dx: 'Doppler primero y <strong>angioTAC para confirmar</strong>. El stent eleva la velocidad: los valores normales no sirven igual.',
      laboratorio: 'No aplica',
      tx_medico: 'Descartar otras causas de dolor antes de volver a tratar.',
      tx_farmacologico: 'Revisar que toma el antiagregante y la estatina.',
      tx_intervencionista: 'Con síntomas: nuevo tratamiento por catéter. Sin síntomas y con más de 70 %: caso por caso.',
      criterios_uci: 'Dolor continuo o abdomen agudo: el stent se tapó.',
      criterios_tips: 'Una reestenosis sin síntomas no obliga a intervenir.',
      criterios_trasplante: 'Doppler y consulta durante el primer año.',
      pronostico: 'La mayoría se puede volver a abrir por catéter.',
      algoritmo: ['¿Volvió el dolor?', 'Doppler', 'AngioTAC', 'Catéter si hay síntomas']
    },
    {
      nombre: 'Colitis isquémica',
      color: '#a8562a',
      figura: 'colon',
      definicion: 'Daño del colon por una baja de flujo, casi siempre pasajera y sin una arteria tapada.',
      fisiopatologia: 'El colon recibe menos sangre que el delgado. Sufren más el <strong>ángulo esplénico y la unión rectosigmoidea</strong>, donde se juntan dos territorios.',
      epidemiologia: 'Es la isquemia intestinal más común. Mujeres mayores. En 80 a 85 % no hay gangrena.',
      factores_riesgo: ['Edad mayor de 60 años', 'Hipertensión y diabetes', 'Diálisis', 'Constipación', 'Cirugía de aorta', 'Fármacos'],
      clinica: 'Cólico súbito, urgencia por evacuar y sangre en las primeras 24 horas, sin mucha pérdida. Duele al tocar el segmento afectado.',
      criterios_dx: 'Tomografía con pared gruesa por segmentos, más <strong>colonoscopia en 48 horas</strong> con lesión segmentaria y biopsias. Una sola línea de úlceras a lo largo del colon es muy sugestiva.',
      laboratorio: 'Biometría, química, lactato y albúmina. Cultivo y toxina de C. difficile para descartar infección. Peor pronóstico: leucocitos de más de 15,000, hemoglobina menor de 12 o acidosis.',
      dx_diferencial: 'Colitis infecciosa, C. difficile, enfermedad inflamatoria intestinal, diverticulitis y cáncer.',
      tx_medico: 'Reposo intestinal, líquidos y corregir la causa. Suspender el fármaco culpable. Oxígeno si hace falta. La mayoría mejora en 2 o 3 días.',
      tx_farmacologico: 'Leve: sin antibiótico. Moderada o grave: cubrir gramnegativos y anaerobios (por ejemplo, ceftriaxona con metronidazol), con evidencia débil. <strong>No dar corticoides ni laxantes.</strong> La anticoagulación no es de rutina: solo si hay otra razón, como fibrilación auricular.',
      tx_intervencionista: 'Úlcera que sangra: clip por colonoscopia. Cirugía si falla el tratamiento o hay gangrena.',
      criterios_uci: 'Peritonitis, hipotensión, falla de órganos o sangrado que no cede.',
      criterios_tips: 'Sin mejoría en 24 a 48 horas: repetir la imagen o la colonoscopia y llamar a cirugía.',
      criterios_trasplante: 'Revisar fármacos, presión y constipación.',
      pronostico: 'Cura en 2 semanas en la mayoría. Recurre en cerca de 10 % a 5 años.',
      algoritmo: ['Cólico y sangre', 'Tomografía con contraste', '¿Solo derecho? AngioTAC', 'Colonoscopia en 48 h', 'Líquidos y reposo', 'Revisar a las 24 a 48 h']
    },
    {
      nombre: 'Colitis isquémica grave o con gangrena',
      color: '#7a1f2e',
      definicion: 'El daño atraviesa toda la pared del colon.',
      epidemiologia: 'Cerca de 15 % de los casos. La pancolitis fulminante es 1 %.',
      factores_riesgo: ['Solo colon derecho', 'Hombre', 'Hipotensión o taquicardia', 'Enfermedad renal', 'Cirugía cardiovascular reciente'],
      clinica: 'Dolor fuerte, rebote, fiebre, íleo. <strong>Muchas veces no hay sangre ni diarrea</strong>: su ausencia es mal dato.',
      criterios_dx: 'Peritonitis, aire en la pared o en la vena porta, perforación, o mucosa negra o azul en la colonoscopia. Con peritonitis no se hace colonoscopia.',
      laboratorio: 'Acidosis, lactato alto y albúmina baja. Suelen ser tardíos.',
      tx_medico: 'Reanimación y cirugía al mismo tiempo.',
      tx_farmacologico: 'Antibiótico contra gramnegativos y anaerobios. Evitar vasoconstrictores si se puede.',
      tx_intervencionista: 'Quitar el segmento muerto. Del lado izquierdo, casi siempre con colostomía. Revisar de nuevo si hay duda.',
      criterios_uci: 'Todos los casos.',
      criterios_tips: 'Operar 3 días tarde o más se asoció a mayor mortalidad.',
      criterios_trasplante: 'Cerrar la colostomía se logra en unos 3 de cada 4 con resección parcial.',
      pronostico: 'De quienes necesitan cirugía urgente muere entre 10 y 75 %, según la serie.',
      algoritmo: ['Peritonitis o aire en la pared', 'Antibiótico y líquidos', 'Cirugía', 'Resecar lo muerto', 'Colostomía', 'Terapia intensiva']
    },
    {
      nombre: 'Isquemia solo del colon derecho',
      color: '#8c3a34',
      definicion: 'Afecta ciego y colon ascendente. Se trata aparte porque se comporta peor.',
      fisiopatologia: 'Ese lado depende de la mesentérica superior. Puede ser el <strong>primer aviso de que esa arteria se está tapando</strong>.',
      epidemiologia: 'Evoluciona mal en 48 %, contra 12 % si el lado derecho está sano.',
      factores_riesgo: ['Diálisis', 'Insuficiencia cardiaca', 'Estenosis aórtica', 'Sepsis o choque'],
      clinica: 'Dolor fuerte del lado derecho, a menudo sin sangrado.',
      criterios_dx: 'Tomografía con daño solo derecho. <strong>Pedir angioTAC</strong> para ver la mesentérica superior.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Apendicitis, Crohn, cáncer de ciego y colitis del neutropénico.',
      tx_medico: 'Hospitalizar y avisar a cirugía desde el inicio.',
      tx_farmacologico: 'Antibiótico contra gramnegativos y anaerobios. Heparina solo si la angioTAC muestra una arteria o vena tapada.',
      tx_intervencionista: 'Arteria tapada: revascularizar. Gangrena: quitar el colon derecho.',
      criterios_uci: 'Hipotensión, peritonitis o lactato que sube.',
      criterios_tips: 'En diálisis, la hipotensión durante la sesión es el disparador: revisar el peso seco.',
      criterios_trasplante: 'Control del corazón y de la diálisis.',
      pronostico: 'Mayor mortalidad que la del lado izquierdo.',
      algoritmo: ['Solo lado derecho', 'AngioTAC', '¿Arteria tapada? Abrirla', 'Cirugía avisada', 'Vigilar de cerca']
    },
    {
      nombre: 'Colitis isquémica por fármacos y procedimientos',
      color: '#6a4a7a',
      definicion: 'Un fármaco o un procedimiento baja el flujo del colon. Pensarlo sobre todo en personas jóvenes.',
      fisiopatologia: 'Unos cierran los vasos, otros forman coágulos, otros deshidratan o distienden el colon.',
      epidemiologia: 'Con descongestivos: 78 % eran mujeres y 78 % tenían menos de 60 años. Tras un enema de glicerina: 2 de cada 1000, casi todos mayores.',
      factores_riesgo: ['Pseudoefedrina y fenilefrina', 'Cocaína y anfetaminas', 'Anticonceptivos y estrógenos', 'Diuréticos', 'Fármacos que estriñen', 'Colonoscopia y su preparación', 'Enema'],
      clinica: 'Cólico y sangre a los pocos días de iniciar el fármaco, o en las 24 horas que siguen al procedimiento.',
      criterios_dx: 'Relación en el tiempo, colonoscopia con lesión por segmentos y sin otra causa. Preguntar por antigripales de venta libre y drogas.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Colitis infecciosa, por AINE y enfermedad inflamatoria intestinal.',
      tx_medico: 'Suspender el fármaco y dar soporte. Casi todos mejoran.',
      tx_farmacologico: 'No volver a dar el descongestivo: puede repetirse. Buscar otra opción para la rinitis o la anticoncepción.',
      criterios_uci: 'Con cocaína la mortalidad es mayor.',
      criterios_tips: 'Antes de una colonoscopia en alto riesgo: buena hidratación, evitar bisacodilo, y usar CO₂ o agua en lugar de aire.',
      criterios_trasplante: 'Anotar la reacción en el expediente. Ver «Reacciones adversas y farmacovigilancia».',
      pronostico: 'Bueno al suspender la causa.',
      algoritmo: ['¿Qué tomó esta semana?', 'Suspender', 'Soporte', 'Colonoscopia', 'Registrar y no repetir']
    },
    {
      nombre: 'Colitis isquémica después de cirugía de aorta o de corazón',
      color: '#4a5a6a',
      definicion: 'El colon se queda sin sangre en los días que siguen a la operación.',
      fisiopatologia: 'Se cierra la mesentérica inferior al reparar la aorta, y se suman choque, transfusión y presión alta en el abdomen.',
      epidemiologia: 'Aparece en 2 de cada 100 cirugías de aorta y en 9 de cada 100 si el aneurisma estaba roto. En la cirugía cardiaca, en menos de 1.',
      factores_riesgo: ['Aneurisma roto', 'Falla renal', 'Transfusión', 'Diabetes', 'Balón de contrapulsación', 'Bajo gasto'],
      clinica: 'Diarrea temprana, con o sin sangre, distensión, fiebre o vasopresor que no baja. En sedación no hay dolor que avise.',
      criterios_dx: '<strong>Colonoscopia junto a la cama</strong> ante la sospecha, sin esperar a que haya sangre. La tomografía muestra una pared que no capta contraste y puede no estar gruesa.',
      laboratorio: 'Lactato mayor de 5 mmol/L tras cirugía cardiaca: buscar isquemia intestinal.',
      tx_medico: 'Subir el gasto cardiaco, bajar vasoconstrictores y medir la presión intraabdominal.',
      tx_farmacologico: 'Antibiótico contra gramnegativos y anaerobios.',
      tx_intervencionista: 'Colon muerto: resección con colostomía. Cerca de la mitad necesita cirugía.',
      criterios_uci: 'Todos los casos.',
      criterios_tips: 'Si había injerto en la aorta, hay riesgo de que se infecte.',
      pronostico: 'Muere más de la mitad en algunas series.',
      algoritmo: ['Diarrea o distensión tras operar', 'Colonoscopia en cama', 'Medir presión del abdomen', 'Mejorar el flujo', '¿Gangrena? Cirugía']
    },
    {
      nombre: 'Estrechez y colitis crónica por isquemia',
      color: '#7a6a5a',
      definicion: 'La colitis isquémica no cura bien: queda inflamación por segmentos o una cicatriz que cierra la luz.',
      fisiopatologia: 'El daño llegó al músculo y se formó fibrosis.',
      epidemiologia: 'La estrechez aparece en 10 a 15 %, y la forma crónica en 18 a 25 %.',
      clinica: 'Constipación nueva, distensión y cólicos, semanas o meses después. O diarrea con sangre que no se va, o sepsis repetida.',
      criterios_dx: 'Colonoscopia con biopsias. <strong>Descartar cáncer</strong> en toda estrechez.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Cáncer de colon, Crohn y estrechez por diverticulitis.',
      tx_medico: 'Sin síntomas: vigilar.',
      tx_farmacologico: 'No aplica',
      tx_intervencionista: 'Con obstrucción: quitar el segmento. La dilatación o el stent son opciones en estrecheces cortas, con poca evidencia.',
      criterios_uci: 'Obstrucción completa.',
      criterios_tips: 'No confundirla con colitis ulcerosa: la isquémica respeta casi siempre el recto.',
      criterios_trasplante: 'Colonoscopia cada 3 a 4 meses si se formó una estrechez.',
      pronostico: 'Bueno tras la cirugía programada.',
      algoritmo: ['Constipación nueva tras la colitis', 'Colonoscopia y biopsias', 'Descartar cáncer', 'Resección si obstruye']
    },
    {
      nombre: 'Aneurisma de arterias viscerales',
      color: '#4a6a7a',
      definicion: 'Dilatación de la arteria del bazo, del hígado, del tronco celíaco, de la mesentérica o de sus ramas.',
      epidemiologia: 'Rara. Casi siempre se halla por casualidad. La del bazo y la del hígado son las más comunes.',
      factores_riesgo: ['Aterosclerosis', 'Vasculitis', 'Endocarditis', 'Pancreatitis', 'Displasia fibromuscular'],
      clinica: 'Ninguna, o dolor. Si se rompe: choque y sangre en el abdomen o en el tubo digestivo.',
      criterios_dx: 'AngioTAC. Endocarditis con dolor abdominal: pedirla para buscar un aneurisma infectado.',
      laboratorio: 'No aplica',
      dx_diferencial: 'Pseudoaneurisma por pancreatitis o trauma: se trata distinto.',
      tx_medico: 'Menos de 30 mm y sin síntomas: imagen cada año por 3 años y luego según el caso.',
      tx_farmacologico: 'Infectado: antibiótico y cirugía urgente. El resto no tiene fármaco que lo reduzca.',
      tx_intervencionista: '<strong>Con síntomas: reparar siempre.</strong> Sin síntomas: desde 30 mm; en la pancreatoduodenal, desde 15 mm. En el embarazo, considerar tratar el de la esplénica de cualquier tamaño. Se prefiere el catéter.',
      criterios_uci: 'Rotura: urgencia vascular.',
      criterios_tips: 'En la pancreatoduodenal el tamaño no predice la rotura: hay rotos de 16 mm. Buscar si el tronco celíaco está cerrado.',
      criterios_trasplante: 'Mujer en edad fértil con aneurisma esplénico: valorar tratarlo antes de un embarazo.',
      pronostico: 'La rotura en el embarazo mata a 1 de cada 4 madres y a la mitad de los fetos.',
      algoritmo: ['AngioTAC', '¿Síntomas o infección? Reparar', '¿Embarazo?', '¿30 mm? ¿15 en la pancreatoduodenal?', 'Si no: vigilar']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el hospital la meta es ver a tiempo el intestino que se está muriendo. En la consulta, que no vuelva a pasar.',
    parametros: [
      'Hora del inicio del dolor y hora de la angioTAC, anotadas',
      'Exploración del abdomen cada pocas horas, por la misma persona si se puede',
      'Lactato, gasometría y orina: importa la tendencia',
      'Dosis de vasopresor y presión intraabdominal en terapia intensiva',
      'Evacuaciones: cantidad y sangre',
      'Tolerancia a la dieta, con potasio, magnesio y fósforo',
      'Centímetros de intestino que quedaron, escritos en la nota quirúrgica'
    ],
    criterios_uci_general: 'Rigidez, choque, acidosis que no mejora, aire en la vena porta, o dolor que regresa después de revascularizar.',
    criterios_tips_general: 'Antes de dar de alta: ¿qué causó la falta de sangre?, ¿qué anticoagulante o antiagregante lleva y por cuánto tiempo?, ¿quién hará la imagen de control?',
    criterios_trasplante_general: 'Cirugía vascular: toda enfermedad de arterias mesentéricas. Hematología: trombosis venosa sin causa clara. Nutrición o centro de falla intestinal: resección amplia.',
    prevencion: 'Anticoagular la fibrilación auricular cuando está indicado. Dejar el tabaco. Estatina en la aterosclerosis. Evitar la hipotensión en diálisis. No repetir descongestivos ni cocaína en quien ya tuvo colitis isquémica.'
  }
};

export const compCites = {
  'Isquemia mesentérica aguda: reconocerla y actuar': { fisiopatologia: [2], epidemiologia: [1, 2], clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], imagen: [1], tx_medico: [2], tx_farmacologico: [1, 2], tx_intervencionista: [1, 2], criterios_tips: [2], criterios_trasplante: [1], pronostico: [2], algoritmo: [1, 2] },
  'Embolia de la arteria mesentérica superior': { fisiopatologia: [2], epidemiologia: [1, 2], factores_riesgo: [1, 2], clinica: [1], criterios_dx: [1, 2], tx_farmacologico: [2], tx_intervencionista: [1, 2], criterios_tips: [1] },
  'Trombosis de la arteria mesentérica superior': { fisiopatologia: [1], epidemiologia: [1, 2], clinica: [1, 2], criterios_dx: [1], tx_farmacologico: [2, 3], tx_intervencionista: [1, 2], criterios_tips: [1], criterios_trasplante: [2], pronostico: [1] },
  'Isquemia mesentérica no oclusiva': { definicion: [1], fisiopatologia: [1, 7], epidemiologia: [1], factores_riesgo: [1, 7], clinica: [2, 7], criterios_dx: [1, 7], laboratorio: [1, 7], imagen: [1, 7], tx_medico: [1, 2], tx_farmacologico: [1, 7], tx_intervencionista: [1, 2], criterios_tips: [2], pronostico: [1] },
  'Trombosis venosa mesentérica aguda': { definicion: [1], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1, 2], criterios_tips: [1], pronostico: [1], algoritmo: [1] },
  'Disección aislada de la mesentérica superior o del tronco celíaco': { epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1] },
  'Necrosis intestinal y segunda revisión': { fisiopatologia: [1, 2], clinica: [1], criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [2], tx_farmacologico: [1, 2], tx_intervencionista: [1, 2], criterios_tips: [1, 2], criterios_trasplante: [2] },
  'Los días después de revascularizar': { fisiopatologia: [2], criterios_dx: [1], laboratorio: [1], tx_medico: [1, 2], tx_farmacologico: [1, 2, 3], criterios_tips: [1, 2, 3], criterios_trasplante: [2], pronostico: [1] },
  'Intestino corto después de la isquemia': { definicion: [11], fisiopatologia: [11, 12], factores_riesgo: [2, 11], clinica: [11], criterios_dx: [11], laboratorio: [11, 12], tx_medico: [11, 12], tx_farmacologico: [2, 11], tx_intervencionista: [2], criterios_tips: [11], pronostico: [1] },
  'Isquemia mesentérica crónica': { fisiopatologia: [1, 3], epidemiologia: [1, 3], factores_riesgo: [3], clinica: [1, 3], criterios_dx: [1, 3], laboratorio: [1, 3], imagen: [1, 3], dx_diferencial: [3], tx_medico: [1, 3], tx_farmacologico: [1, 3], tx_intervencionista: [1, 3], criterios_uci: [1], criterios_trasplante: [1], pronostico: [1], algoritmo: [1, 3] },
  'Estenosis mesentérica sin síntomas': { epidemiologia: [3], criterios_dx: [1, 3], tx_medico: [1, 3], tx_farmacologico: [1, 3], tx_intervencionista: [3], criterios_tips: [1], pronostico: [1, 3] },
  'Síndrome del ligamento arcuato medio': { definicion: [1, 3], fisiopatologia: [1, 3], epidemiologia: [1, 3], criterios_dx: [1], imagen: [1, 3], tx_medico: [1], tx_intervencionista: [1, 3], criterios_tips: [3], criterios_trasplante: [1, 3], pronostico: [1] },
  'Vuelve el dolor después del stent mesentérico': { epidemiologia: [1], criterios_dx: [1], tx_medico: [1], tx_farmacologico: [3], tx_intervencionista: [1], criterios_tips: [1, 3], criterios_trasplante: [1], pronostico: [1] },
  'Colitis isquémica': { definicion: [4], fisiopatologia: [4], epidemiologia: [4, 5], factores_riesgo: [4, 5], clinica: [4, 5], criterios_dx: [4, 6, 13], laboratorio: [5], tx_medico: [4, 5], tx_farmacologico: [4, 5], tx_intervencionista: [6], criterios_tips: [4], pronostico: [4, 5], algoritmo: [4, 5] },
  'Colitis isquémica grave o con gangrena': { epidemiologia: [4], factores_riesgo: [4, 5], clinica: [4, 5], criterios_dx: [4, 6], laboratorio: [4], tx_farmacologico: [4, 5], tx_intervencionista: [4], criterios_tips: [4], criterios_trasplante: [4], pronostico: [4] },
  'Isquemia solo del colon derecho': { fisiopatologia: [4, 5], epidemiologia: [4], factores_riesgo: [4, 5], clinica: [4, 5], criterios_dx: [4, 5], tx_medico: [5], tx_farmacologico: [1, 5], criterios_tips: [4], pronostico: [4] },
  'Colitis isquémica por fármacos y procedimientos': { epidemiologia: [8, 10], factores_riesgo: [4, 5, 8, 9, 10], clinica: [8, 9], criterios_dx: [8, 9], tx_medico: [8, 9], tx_farmacologico: [8], criterios_uci: [4], criterios_tips: [9] },
  'Colitis isquémica después de cirugía de aorta o de corazón': { fisiopatologia: [1, 4], epidemiologia: [4], factores_riesgo: [1, 4], clinica: [4], criterios_dx: [4], laboratorio: [1, 4], tx_medico: [1, 4], tx_farmacologico: [4, 5], tx_intervencionista: [4], criterios_tips: [4], pronostico: [4] },
  'Estrechez y colitis crónica por isquemia': { fisiopatologia: [4], epidemiologia: [6], clinica: [4], criterios_dx: [4], tx_intervencionista: [4], criterios_trasplante: [4] },
  'Aneurisma de arterias viscerales': { epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1], algoritmo: [1] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Dolor que hace gritar y abdomen blando', p: 'Isquemia mesentérica aguda', desc: 'AngioTAC ya. No esperar a la rigidez.' },
  { s: 'El dolor bajó después de unas horas muy intensas', p: 'Avanza la necrosis', desc: 'No es mejoría. La peritonitis viene después.' },
  { s: 'Pide porciones muy pequeñas porque le duele comer', p: 'Isquemia mesentérica crónica', desc: 'Preguntar tabaco y peso. Doppler o angioTAC.' },
  { s: 'En terapia intensiva dejó de tolerar la dieta y subió el vasopresor', p: 'Isquemia no oclusiva', desc: 'Medir la presión intraabdominal y pedir angioTAC.' },
  { s: 'Sangre roja con cólico leve en una mujer mayor constipada', p: 'Colitis isquémica', desc: 'Tomografía y colonoscopia en 48 horas.' },
  { s: 'Diarrea al día siguiente de reparar la aorta', p: 'Colon sin sangre', desc: 'Colonoscopia junto a la cama.' }
];

export const escalaRefs = {
  'Isquemia aguda: ¿cuál de las cuatro? (calculadora disponible)': [1, 2],
  'Isquemia aguda: qué sigue tras la angioTAC (calculadora disponible)': [1, 2],
  'Probabilidad de isquemia crónica (calculadora disponible)': [1],
  'Trombosis venosa: cuánto anticoagular (calculadora disponible)': [1],
  'Colitis isquémica: datos de mal pronóstico (calculadora disponible)': [4, 5],
  'Colonoscopia de Favier en la colitis isquémica': [6],
  'Aneurisma visceral: ¿tratar o vigilar? (calculadora disponible)': [1],
  'Intestino corto: ¿podrá dejar la nutrición intravenosa? (calculadora disponible)': [11]
};
export const escalaCalc = {
  'Isquemia aguda: ¿cuál de las cuatro? (calculadora disponible)': 'isqTipo',
  'Isquemia aguda: qué sigue tras la angioTAC (calculadora disponible)': 'isqPlan',
  'Probabilidad de isquemia crónica (calculadora disponible)': 'isqCronica',
  'Trombosis venosa: cuánto anticoagular (calculadora disponible)': 'isqVenosa',
  'Colitis isquémica: datos de mal pronóstico (calculadora disponible)': 'isqColitis',
  'Aneurisma visceral: ¿tratar o vigilar? (calculadora disponible)': 'isqAneurisma',
  'Intestino corto: ¿podrá dejar la nutrición intravenosa? (calculadora disponible)': 'isqCorto'
};

export const compGroups = [
  { title: 'Isquemia aguda: la urgencia', items: ['Isquemia mesentérica aguda: reconocerla y actuar', 'Embolia de la arteria mesentérica superior', 'Trombosis de la arteria mesentérica superior', 'Isquemia mesentérica no oclusiva', 'Trombosis venosa mesentérica aguda', 'Disección aislada de la mesentérica superior o del tronco celíaco'] },
  { title: 'Después del infarto', items: ['Necrosis intestinal y segunda revisión', 'Los días después de revascularizar', 'Intestino corto después de la isquemia'] },
  { title: 'Isquemia crónica', items: ['Isquemia mesentérica crónica', 'Estenosis mesentérica sin síntomas', 'Síndrome del ligamento arcuato medio', 'Vuelve el dolor después del stent mesentérico'] },
  { title: 'Colon', items: ['Colitis isquémica', 'Colitis isquémica grave o con gangrena', 'Isquemia solo del colon derecho', 'Colitis isquémica por fármacos y procedimientos', 'Colitis isquémica después de cirugía de aorta o de corazón', 'Estrechez y colitis crónica por isquemia'] },
  { title: 'Aneurismas', items: ['Aneurisma de arterias viscerales'] }
];

export const complicacionesIntro = 'Veinte fichas en cinco grupos. Si hay dolor intenso ahora, empezar por la primera. La isquemia por vasculitis está en «Vasculitis sistémicas»: ahí el tratamiento es otro.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El diagnóstico empieza por pensarlo. La exploración, el lactato y la radiografía pueden ser normales al inicio. La angioTAC con fase arterial y venosa es la que decide.';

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
  root: { title: 'Falta sangre en el intestino', color: '#7a3b3b', target: 'definicion' },
  branches: [
    { title: 'Aguda', sub: 'Dolor intenso, abdomen blando', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'AngioTAC ya', sub: 'Fase arterial y venosa', color: '#8c2e3a', target: 'diagnostico' },
      { title: 'Cuatro causas', sub: 'Embolia, trombo, flujo, vena', color: '#8c2e3a', target: 'clasificacion' }
    ] },
    { title: 'Crónica', sub: 'Duele al comer y baja de peso', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Doppler o angioTAC', sub: '¿Dos arterias estrechas?', color: '#8a6a2e', target: 'diagnostico' }
    ] },
    { title: 'Del colon', sub: 'Cólico y sangre', color: '#a8562a', target: 'complicaciones', leaves: [
      { title: 'Colonoscopia en 48 h', sub: 'Lesión por segmentos', color: '#a8562a', target: 'diagnostico' },
      { title: 'Solo lado derecho', sub: 'Más grave: angioTAC', color: '#8c3a34', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2, 5], laboratorio: [1, 2], no_invasivos: [1, 3, 4, 6], imagen: [1, 2, 3, 4, 5] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [1, 2, 4];
export const figurasDefinicion = ['arterias'];
export const figurasClasificacion = ['cuatro-causas'];

// Dibujo propio, en 480 de ancho: a 375 px el texto sigue siendo legible.
const ROJO = '#8c2e3a', NARANJA = '#a8562a', AZUL = '#3d5a73', MORADO = '#5a4a7a', AMBAR = '#8a6a2e';

const causa = (y, color, titulo, l1, l2, trat) => `
  <rect x="6" y="${y}" width="468" height="82" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="82" height="82" rx="8" fill="${color}" opacity=".16"/>
  <text x="100" y="${y + 23}" font-size="15.5" font-weight="700" fill="var(--ink)">${titulo}</text>
  <text x="100" y="${y + 42}" font-size="13.5" fill="var(--ink)">${l1}</text>
  <text x="100" y="${y + 58}" font-size="13.5" fill="var(--ink)">${l2}</text>
  <text x="100" y="${y + 75}" font-size="13.5" font-weight="700" fill="var(--ink)">${trat}</text>`;
// Vaso de lado: paredes en x=26 y x=68, de y+8 a y+74.
const vaso = (y, color) => `<path d="M30 ${y + 8} V${y + 74} M64 ${y + 8} V${y + 74}" stroke="${color}" stroke-width="4" stroke-linecap="round" fill="none"/>`;

export const figuras = {
  'cuatro-causas': {
    titulo: 'Isquemia aguda: cuatro causas, cuatro tratamientos',
    fuente: 'Koelemay et al. 2025; Bala et al. 2022 (dibujo propio).',
    html: `<svg viewBox="0 0 480 366" role="img" aria-labelledby="cc-title cc-desc">
      <title id="cc-title">Las cuatro causas de la isquemia mesentérica aguda</title>
      <desc id="cc-desc">Embolia: un coágulo del corazón en la parte media de la arteria; se extrae. Trombosis: coágulo sobre una placa en el origen; stent o puente. No oclusiva: arteria abierta pero contraída por el choque; se corrige la causa. Venosa: la vena está tapada; heparina.</desc>
      ${causa(6, ROJO, 'Embolia', 'Dolor súbito y fibrilación auricular', 'Coágulo en la parte media de la arteria', 'Sacar el coágulo')}
      ${vaso(6, ROJO)}<ellipse cx="47" cy="50" rx="14" ry="17" fill="${ROJO}"/>
      ${causa(96, AMBAR, 'Trombosis arterial', 'Meses de dolor al comer, aterosclerosis', 'Placa y coágulo en el origen', 'Stent o puente')}
      ${vaso(96, AMBAR)}<path d="M32 106 C46 112 46 134 32 142 Z M62 106 C48 112 48 134 62 142 Z" fill="${AMBAR}"/><circle cx="47" cy="124" r="6" fill="${ROJO}"/>
      ${causa(186, MORADO, 'No oclusiva', 'Choque, vasopresores, diálisis', 'Arteria abierta, pero contraída', 'Corregir la causa')}
      <path d="M30 194 C32 214 42 216 42 227 C42 238 32 240 30 260 M64 194 C62 214 52 216 52 227 C52 238 62 240 64 260" stroke="${MORADO}" stroke-width="4" stroke-linecap="round" fill="none"/>
      ${causa(276, AZUL, 'Trombosis venosa', 'Días de dolor, cirrosis o trombofilia', 'La sangre entra y no puede salir', 'Heparina')}
      ${vaso(276, AZUL)}<rect x="33" y="296" width="28" height="42" rx="8" fill="${AZUL}"/>
    </svg>`
  },
  'arterias': {
    titulo: 'Tres arterias para todo el intestino',
    fuente: 'Terlouw et al. 2020; Koelemay et al. 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 350" role="img" aria-labelledby="ar-title ar-desc">
      <title id="ar-title">Arterias del intestino</title>
      <desc id="ar-desc">De la aorta salen, de arriba abajo, el tronco celíaco para estómago, hígado y bazo; la mesentérica superior para casi todo el intestino delgado y el colon derecho; y la mesentérica inferior para el colon izquierdo. Están unidas por colaterales.</desc>
      <path d="M54 14 V336" stroke="${ROJO}" stroke-width="26" stroke-linecap="round" fill="none" opacity=".85"/>
      <text x="54" y="180" font-size="14" font-weight="700" fill="#fff" text-anchor="middle" transform="rotate(-90 54 180)" dy="5">Aorta</text>
      <path d="M66 60 H140" stroke="${NARANJA}" stroke-width="11" stroke-linecap="round" fill="none"/>
      <path d="M66 142 H140" stroke="${ROJO}" stroke-width="14" stroke-linecap="round" fill="none"/>
      <path d="M66 254 H140" stroke="${AZUL}" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M118 66 C132 90 132 112 118 134 M118 150 C132 180 132 220 118 249" stroke="var(--ink-dim)" stroke-width="3" stroke-dasharray="5 5" fill="none"/>
      <text x="156" y="50" font-size="16" font-weight="700" fill="var(--ink)">Tronco celíaco</text>
      <text x="156" y="70" font-size="14" fill="var(--ink)">Estómago, hígado, bazo y duodeno alto</text>
      <text x="156" y="128" font-size="16" font-weight="700" fill="var(--ink)">Mesentérica superior</text>
      <text x="156" y="148" font-size="14" fill="var(--ink)">Casi todo el intestino delgado,</text>
      <text x="156" y="166" font-size="14" fill="var(--ink)">colon derecho y transverso</text>
      <text x="156" y="186" font-size="14" font-weight="700" fill="var(--ink)">La que más importa abrir</text>
      <text x="156" y="246" font-size="16" font-weight="700" fill="var(--ink)">Mesentérica inferior</text>
      <text x="156" y="266" font-size="14" fill="var(--ink)">Colon izquierdo, sigmoides y recto</text>
      <path d="M156 306 H186" stroke="var(--ink-dim)" stroke-width="3" stroke-dasharray="5 5"/>
      <text x="196" y="311" font-size="14" fill="var(--ink)">Colaterales: por eso suelen</text>
      <text x="196" y="329" font-size="14" fill="var(--ink)">fallar dos arterias para que duela</text>
    </svg>`
  },
  'colon': {
    titulo: 'Colitis isquémica: dónde y qué tan grave',
    fuente: 'Misiakos et al. 2017; Xu et al. 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 330" role="img" aria-labelledby="co-title co-desc">
      <title id="co-title">Sitios de la colitis isquémica</title>
      <desc id="co-desc">Los dos puntos débiles son el ángulo esplénico y la unión del recto con el sigmoides. El lado izquierdo suele dar cólico leve y sangre roja. El lado derecho da dolor fuerte, a veces sin sangre, y es más grave: hay que revisar la mesentérica superior.</desc>
      <path d="M112 230 V92 C112 66 126 58 150 62 C200 74 270 74 326 54 C352 46 366 58 366 84 V206 C366 236 344 240 318 236 C286 232 262 240 260 268 V306" fill="none" stroke="var(--ink-dim)" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M112 230 V92 C112 66 126 58 150 62 C200 74 270 74 326 54 C352 46 366 58 366 84 V206 C366 236 344 240 318 236 C286 232 262 240 260 268 V306" fill="none" stroke="var(--panel)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M112 230 V104" fill="none" stroke="${ROJO}" stroke-width="22" stroke-linecap="round" opacity=".7"/>
      <circle cx="356" cy="62" r="17" fill="${NARANJA}"/><text x="356" y="68" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">1</text>
      <circle cx="262" cy="258" r="17" fill="${NARANJA}"/><text x="262" y="264" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">2</text>
      <text x="474" y="24" text-anchor="end" font-size="14.5" font-weight="700" fill="var(--ink)">1. Ángulo esplénico</text>
      <text x="474" y="300" text-anchor="end" font-size="14.5" font-weight="700" fill="var(--ink)">2. Unión rectosigmoidea</text>
      <text x="342" y="128" text-anchor="end" font-size="14.5" font-weight="700" fill="var(--ink)">Izquierdo: lo común</text>
      <text x="342" y="147" text-anchor="end" font-size="13.5" fill="var(--ink)">Cólico leve, sangre roja</text>
      <text x="342" y="165" text-anchor="end" font-size="13.5" fill="var(--ink)">Casi siempre se cura</text>
      <text x="6" y="272" font-size="14.5" font-weight="700" fill="var(--ink)">Solo derecho: grave</text>
      <text x="6" y="291" font-size="13.5" fill="var(--ink)">Dolor fuerte, a veces sin sangre</text>
      <text x="6" y="309" font-size="13.5" fill="var(--ink)">Pedir angioTAC</text>
    </svg>`
  }
};
