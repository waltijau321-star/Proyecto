// topics/seguridad-paciente-calidad/content.js - cómo se daña a un paciente sin querer, cómo evitarlo, qué hacer cuando pasa y cómo mejorar.
//
// Fuera: pase de guardia y nota de egreso, en transiciones-documentacion; reacciones a fármacos, en reacciones-adversas-farmacovigilancia;
// valoración del adulto mayor que cae, en caidas-fragilidad-sarcopenia; error diagnóstico, en razonamiento-clinico.
//
// Avisos de lectura:
//   - [1] es de México y se rotula así cada vez. Su definición de evento adverso pide estancia más larga o discapacidad; la de [3] y [4] es más amplia.
//   - Caídas: [1] obliga a una herramienta validada y [14] desaconseja las escalas con puntaje en el hospital. Se publican las dos.
//   - Lista quirúrgica: [12] cuenta el estudio inicial (47 % menos muertes) y [11] que los resultados después fueron desiguales.
//   - Respuesta rápida: [19] es un antes y después de un solo hospital, y él mismo cita un metaanálisis sin baja de mortalidad en adultos. [20] la apoya.
//   - Análisis causa raíz: [1] lo exige; [27] encontró mejora en solo 2 de 21 estudios.
//   - Jerarquía de acciones: [35] la describe y la critica.
//   - El corte de la gráfica es el de [40]: racha mayor de log2(n)+3, o cruces por debajo del percentil 5 binomial.
export const meta = {
  id: 'seguridad-paciente-calidad',
  titulo: 'Seguridad del paciente y calidad de la atención',
  accent: '#2f6b5e'
};

export const definicionText = `<p style="margin:0 0 14px;">Seguridad del paciente es <strong>no dañarlo con la atención</strong> y bajar lo más posible el riesgo de hacerlo.</p>
<p style="margin:0 0 14px;">La mayoría de los errores que dañan no vienen de una mala persona. Vienen de <strong>un sistema que deja que el error llegue al paciente</strong>: dos frascos iguales, una orden mal oída, nadie que revise.</p>
<p style="margin:0;">Por eso la pregunta útil no es «¿quién fue?». Es <strong>«¿por qué fue tan fácil que pasara?»</strong></p>`;
export const definicionCite = [2];

export const bibliografia = [
  'Consejo de Salubridad General (México). Acuerdo por el que se modifica el Anexo Único del Acuerdo por el que se declara la obligatoriedad de la implementación del documento denominado Acciones Esenciales para la Seguridad del Paciente. Diario Oficial de la Federación. 16 de junio de 2023. Disponible en: https://dof.gob.mx/nota_detalle_popup.php?codigo=5692439',
  'World Health Organization. Patient safety: fact sheet. Geneva: WHO; 11 September 2023. Disponible en: https://www.who.int/news-room/fact-sheets/detail/patient-safety',
  'Panagioti M, Khan K, Keers RN, Abuzour A, Phipps D, Kontopantelis E, et al. Prevalence, severity, and nature of preventable patient harm across medical care settings: systematic review and meta-analysis. BMJ. 2019;366:l4185. doi:10.1136/bmj.l4185',
  'de Vries EN, Ramrattan MA, Smorenburg SM, Gouma DJ, Boermeester MA. The incidence and nature of in-hospital adverse events: a systematic review. Qual Saf Health Care. 2008;17(3):216-223. doi:10.1136/qshc.2007.023622',
  'Aranaz Andrés JM, Limón Ramírez R, Aibar Remón C, Gea-Velázquez de Castro MT, Bolúmar F, Hernández-Aguado I, et al. Comparison of two methods to estimate adverse events in the IBEAS Study (Ibero-American study of adverse events): cross-sectional versus retrospective cohort design. BMJ Open. 2017;7(10):e016546. doi:10.1136/bmjopen-2017-016546',
  'Perneger TV. The Swiss cheese model of safety incidents: are there holes in the metaphor? BMC Health Serv Res. 2005;5:71. doi:10.1186/1472-6963-5-71',
  'Carayon P, Xie A, Kianfar S. Human factors and ergonomics as a patient safety practice. BMJ Qual Saf. 2014;23(3):196-205. doi:10.1136/bmjqs-2013-001812',
  'Ham DH. Safety-II and Resilience Engineering in a Nutshell: An Introductory Guide to Their Concepts and Methods. Saf Health Work. 2021;12(1):10-19. doi:10.1016/j.shaw.2020.11.004',
  'Kuitunen S, Niittynen I, Airaksinen M, Holmström AR. Systemic Causes of In-Hospital Intravenous Medication Errors: A Systematic Review. J Patient Saf. 2021;17(8):e1660-e1668. doi:10.1097/PTS.0000000000000632',
  'Kuitunen SK, Niittynen I, Airaksinen M, Holmström AR. Systemic Defenses to Prevent Intravenous Medication Errors in Hospitals: A Systematic Review. J Patient Saf. 2021;17(8):e1669-e1680. doi:10.1097/PTS.0000000000000688',
  'de Jager E, McKenna C, Bartlett L, Gunnarsson R, Ho YH. Postoperative Adverse Events Inconsistently Improved by the World Health Organization Surgical Safety Checklist: A Systematic Literature Review of 25 Studies. World J Surg. 2016;40(8):1842-1858. doi:10.1007/s00268-016-3519-9',
  'Weiser TG, Haynes AB. Ten years of the Surgical Safety Checklist. Br J Surg. 2018;105(8):927-929. doi:10.1002/bjs.10907',
  'Cheng VC, Tai JW, Ho SK, Chan JF, Hung KN, Ho PL, et al. Introduction of an electronic monitoring system for monitoring compliance with Moments 1 and 4 of the WHO "My 5 Moments for Hand Hygiene" methodology. BMC Infect Dis. 2011;11:151. doi:10.1186/1471-2334-11-151',
  'Montero-Odasso M, van der Velde N, Martin FC, Petrovic M, Tan MP, Ryg J, et al. World guidelines for falls prevention and management for older adults: a global initiative. Age Ageing. 2022;51(9):afac205. doi:10.1093/ageing/afac205',
  'Heng H, Jazayeri D, Shaw L, Kiegaldie D, Hill AM, Morris ME. Hospital falls prevention with patient education: a scoping review. BMC Geriatr. 2020;20(1):140. doi:10.1186/s12877-020-01515-w',
  'Shi C, Dumville JC, Cullum N. Support surfaces for pressure ulcer prevention: A network meta-analysis. PLoS One. 2018;13(2):e0192707. doi:10.1371/journal.pone.0192707',
  'Gupta P, Shiju S, Chacko G, Thomas M, Abas A, Savarimuthu I, et al. A quality improvement programme to reduce hospital-acquired pressure injuries. BMJ Open Qual. 2020;9(3):e000905. doi:10.1136/bmjoq-2019-000905',
  'Okuyama A, Wagner C, Bijnen B. Speaking up for patient safety by hospital-based health care professionals: a literature review. BMC Health Serv Res. 2014;14:61. doi:10.1186/1472-6963-14-61',
  'Beitler JR, Link N, Bails DB, Hurdle K, Chong DH. Reduction in hospital-wide mortality after implementation of a rapid response team: a long-term cohort study. Crit Care. 2011;15(6):R269. doi:10.1186/cc10547',
  'Zegers M, Hesselink G, Geense W, Vincent C, Wollersheim H. Evidence-based interventions to reduce adverse events in hospitals: a systematic review of systematic reviews. BMJ Open. 2016;6(9):e012555. doi:10.1136/bmjopen-2016-012555',
  'Griffiths P, Maruotti A, Recio Saucedo A, Redfern OC, Ball JE, Briggs J, et al. Nurse staffing, nursing assistants and hospital mortality: retrospective longitudinal cohort study. BMJ Qual Saf. 2019;28(8):609-617. doi:10.1136/bmjqs-2018-008043',
  'Raban MZ, Westbrook JI. Are interventions to reduce interruptions and errors during medication administration effective?: a systematic review. BMJ Qual Saf. 2014;23(5):414-421. doi:10.1136/bmjqs-2013-002118',
  'Bowman CL, De Gorter R, Zaslow J, Fortier JH, Garber G. Identifying a list of healthcare \'never events\' to effect system change: a systematic review and narrative synthesis. BMJ Open Qual. 2023;12(2):e002264. doi:10.1136/bmjoq-2023-002264',
  'Grossniklaus E, D\'Addario A, King A, Gallagher TH, Mazor K, White AA. Error disclosure: what residents say and what patients find effective. Front Health Serv. 2025;5:1577092. doi:10.3389/frhs.2025.1577092',
  'Finkelstein A, Brezis M, Taub A, Arad D. Disclosure following a medical error: lessons learned from a national initiative of workshops with patients, healthcare teams, and executives. Isr J Health Policy Res. 2024;13(1):13. doi:10.1186/s13584-024-00599-8',
  'Goekcimen K, Schwendimann R, Pfeiffer Y, Mohr G, Jaeger C, Mueller S. Addressing Patient Safety Hazards Using Critical Incident Reporting in Hospitals: A Systematic Review. J Patient Saf. 2023;19(1):e1-e8. doi:10.1097/PTS.0000000000001072',
  'Martin-Delgado J, Martínez-García A, Aranaz JM, Valencia-Martín JL, Mira JJ. How Much of Root Cause Analysis Translates into Improved Patient Safety: A Systematic Review. Med Princ Pract. 2020;29(6):524-531. doi:10.1159/000508677',
  'Xiong X, Johnson T, Jayaraman D, McDonald EG, Martel M, Barkun AN. At the Crossroad with Morbidity and Mortality Conferences: Lessons Learned through a Narrative Systematic Review. Can J Gastroenterol Hepatol. 2016;2016:7679196. doi:10.1155/2016/7679196',
  'van Baarle E, Hartman L, Rooijakkers S, Wallenburg I, Weenink JW, Bal R, et al. Fostering a just culture in healthcare organizations: experiences in practice. BMC Health Serv Res. 2022;22(1):1035. doi:10.1186/s12913-022-08418-z',
  'Vikan M, Haugen AS, Bjørnnes AK, Valeberg BT, Deilkås ECT, Danielsen SO. The association between patient safety culture and adverse events - a scoping review. BMC Health Serv Res. 2023;23(1):300. doi:10.1186/s12913-023-09332-8',
  'Camacho-Rodríguez DE, Carrasquilla-Baza DA, Dominguez-Cancino KA, Palmieri PA. Patient Safety Culture in Latin American Hospitals: A Systematic Review with Meta-Analysis. Int J Environ Res Public Health. 2022;19(21):14380. doi:10.3390/ijerph192114380',
  'Vanhaecht K, Seys D, Russotto S, Strametz R, Mira J, Sigurgeirsdóttir S, et al. An Evidence and Consensus-Based Definition of Second Victim: A Strategic Topic in Healthcare Quality, Patient Safety, Person-Centeredness and Human Resource Management. Int J Environ Res Public Health. 2022;19(24):16869. doi:10.3390/ijerph192416869',
  'Busch IM, Moretti F, Campagna I, Benoni R, Tardivo S, Wu AW, et al. Promoting the Psychological Well-Being of Healthcare Providers Facing the Burden of Adverse Events: A Systematic Review of Second Victim Support Resources. Int J Environ Res Public Health. 2021;18(10):5080. doi:10.3390/ijerph18105080',
  'Yang J, Liu F, Yang C, Wei J, Ma Y, Xu L, et al. Application of Donabedian Three-Dimensional Model in Outpatient Care Quality: A Scoping Review. J Nurs Manag. 2025;2025:6893336. doi:10.1155/jonm/6893336',
  'Liberati EG, Peerally MF, Dixon-Woods M. Learning from high risk industries may not be straightforward: a qualitative study of the hierarchy of risk controls approach in healthcare. Int J Qual Health Care. 2018;30(1):39-43. doi:10.1093/intqhc/mzx163',
  'Taylor MJ, McNicholas C, Nicolay C, Darzi A, Bell D, Reed JE. Systematic review of the application of the plan-do-study-act method to improve quality in healthcare. BMJ Qual Saf. 2014;23(4):290-298. doi:10.1136/bmjqs-2013-001862',
  'Reed JE, Card AJ. The problem with Plan-Do-Study-Act cycles. BMJ Qual Saf. 2016;25(3):147-152. doi:10.1136/bmjqs-2015-005076',
  'Jones B, Vaux E, Olsson-Brown A. How to get started in quality improvement. BMJ. 2019;364:k5408. doi:10.1136/bmj.k5437',
  'Ogrinc G, Davies L, Goodman D, Batalden P, Davidoff F, Stevens D. SQUIRE 2.0 (Standards for QUality Improvement Reporting Excellence): revised publication guidelines from a detailed consensus process. BMJ Qual Saf. 2016;25(12):986-992. doi:10.1136/bmjqs-2015-004411',
  'Anhøj J, Olesen AV. Run charts revisited: a simulation study of run chart rules for detection of non-random variation in health care processes. PLoS One. 2014;9(11):e113825. doi:10.1371/journal.pone.0113825'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Guardia segura',
      tituloB: 'Aquí va a pasar algo',
      compensada: 'Todos saben a quién llamar. Las órdenes se repiten en voz alta. El residente puede decir «no estoy seguro» y nadie se burla.',
      descompensada: 'Órdenes por teléfono sin repetir. Dos pacientes con el mismo apellido en el mismo cuarto. Bombas sin etiqueta. «Siempre lo hacemos así». Alguien dudó y no dijo nada.'
    },
    laboratorio: [
      { prueba: 'Valor crítico por teléfono', utilidad: 'Escuchar, escribir, leerlo de vuelta y confirmar. Anotar quién llamó y a qué hora.' },
      { prueba: 'Muestra', utilidad: 'Etiquetarla junto al paciente, con nombre completo y fecha de nacimiento. Nunca después, en el escritorio.' },
      { prueba: 'Resultado que no cuadra', utilidad: 'Pensar en muestra equivocada antes de tratar el número.' }
    ],
    no_invasivos: [
      { metodo: 'Cuasifalla', interpretacion: 'El error ocurrió y no llegó a dañar, por suerte o porque alguien lo paró.', cutoff: 'Se reporta' },
      { metodo: 'Evento adverso', interpretacion: 'Hubo daño por la atención y no por la enfermedad.', cutoff: 'Se atiende y se reporta' },
      { metodo: 'Evento centinela', interpretacion: 'Muerte o daño grave que nadie esperaba, o el riesgo de que pasara.', cutoff: 'Se investiga ya' }
    ],
    imagen: [
      { modalidad: 'Antes del estudio', hallazgos: 'Paciente, lado, contraste, alergias y función renal.' },
      { modalidad: 'Solicitud', hallazgos: 'Nombre completo, fecha de nacimiento, estudio, lado y qué se busca.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Calidad y seguridad no son lo mismo. <strong>Calidad:</strong> dar la atención que funciona, a tiempo y a quien la necesita. <strong>Seguridad:</strong> no dañar mientras se da.',
    escalas: [
      { nombre: '¿Qué tipo de evento es? (calculadora disponible)', componentes: '¿Llegó al paciente? · ¿hubo daño? · ¿qué tan grave?', formula: 'Tres preguntas.', interpretacion: 'Dice si es cuasifalla, evento adverso o centinela, y qué sigue. El plazo es el de México.' },
      { nombre: 'Tiempo fuera antes de un procedimiento (calculadora disponible)', componentes: 'Ocho puntos', formula: 'Lista de verificación.', interpretacion: 'Para punciones, catéteres, sondas y transfusiones fuera del quirófano.' },
      { nombre: 'Tasa por 1000 días-paciente (calculadora disponible)', componentes: 'Eventos · días-paciente', formula: 'Eventos ÷ días-paciente × 1000.', interpretacion: 'Permite comparar dos meses o dos pisos con distinto número de pacientes.' },
      { nombre: '¿Mejoró o fue suerte? (calculadora disponible)', componentes: 'Al menos 10 mediciones en orden', formula: 'Racha más larga y cruces de la mediana.', interpretacion: 'Señala si hubo un cambio real o solo el sube y baja de siempre.' },
      { nombre: 'Escribir el objetivo de mejora (calculadora disponible)', componentes: 'Qué · dónde · de cuánto a cuánto · para cuándo', formula: 'Una frase.', interpretacion: 'Si no cabe en una frase, el proyecto es demasiado grande.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Cuasifalla, evento adverso y centinela', color: '#2f6b5e', figura: 'eventos',
      definicion: 'Tres nombres según <strong>qué tan lejos llegó el error</strong>.',
      criterios_dx: '<strong>Cuasifalla:</strong> pudo dañar y no lo hizo. <strong>Evento adverso:</strong> daño por el tratamiento o una complicación, no por la enfermedad. <strong>Centinela:</strong> muerte o lesión grave imprevista, o el riesgo de ella.',
      complementarios: '<strong>Ejemplos:</strong> insulina para otro paciente, detectada antes de ponerla: cuasifalla. Se puso y tuvo hipoglucemia que alargó su estancia: evento adverso. Quedó con daño cerebral: centinela.',
      dx_diferencial: 'Un evento adverso no siempre es un error. Una anafilaxia en quien nunca había tomado el fármaco es daño, y no se podía saber.',
      epidemiologia: 'La definición cambia entre países. La de <strong>México</strong> pide que el daño alargue la hospitalización o deje discapacidad. Otras cuentan cualquier daño.',
      tx_medico: 'Dar importancia a la cuasifalla. Es la misma falla que la del caso grave, y gratis.',
      algoritmo: ['¿Llegó al paciente?', '¿Lo dañó?', '¿Fue grave?', 'Nombrarlo', 'Reportarlo']
    },
    {
      nombre: '¿Cuánto daño hacemos?', color: '#8c2e3a',
      definicion: 'Cerca de <strong>1 de cada 10 pacientes</strong> sufre algún daño por la atención. <strong>La mitad se podía evitar</strong>.',
      criterios_dx: 'En hospitales de cinco países de América Latina, México incluido, <strong>10.5 %</strong> de los internados tenía un evento adverso el día que se revisó.',
      epidemiologia: 'Una revisión con más de 337 mil pacientes encontró 12 % con daño y 6 % con daño evitable. De este, 12 % fue grave. Es más alto en terapia intensiva y en cirugía.',
      complementarios: 'Lo que más daña y se puede evitar: <strong>medicamentos</strong>, cirugía, infecciones del hospital, diagnóstico, caídas, úlceras por presión y trombosis.',
      dx_diferencial: 'Un hospital que reporta más eventos no es por fuerza peor. Puede ser el que sí los cuenta.',
      tx_medico: 'Preguntar en tu servicio cuáles fueron los tres daños más frecuentes del último año. Si nadie sabe, ese es el primer problema.',
      algoritmo: ['Medir', 'Elegir uno', 'Cambiar el proceso', 'Volver a medir']
    },
    {
      nombre: 'El queso suizo', color: '#8a6a2e', figura: 'queso',
      definicion: 'Cada barrera del hospital es una rebanada con agujeros. El daño ocurre cuando <strong>los agujeros se alinean</strong>.',
      criterios_dx: 'Dos tipos de falla: la <strong>activa</strong>, de quien está con el paciente, y la <strong>latente</strong>, que llevaba meses ahí: poco personal, frascos iguales, protocolo confuso.',
      complementarios: '<strong>Ejemplo:</strong> potasio concentrado guardado en el piso, frasco parecido a la solución salina, enfermera con 14 pacientes, sin doble verificación. Cuatro agujeros.',
      tx_medico: 'Al revisar un caso, buscar por lo menos <strong>tres barreras que fallaron</strong>. Si solo encuentras a una persona, no has terminado.',
      dx_diferencial: 'Es una imagen, no una explicación completa. En una encuesta, aun quienes trabajan en calidad la interpretaban de formas distintas.',
      criterios_tips: 'No concluir con «se le llamó la atención». El agujero sigue ahí para el siguiente.',
      algoritmo: ['¿Qué pasó?', '¿Qué debió pararlo?', '¿Por qué no lo paró?', 'Tapar el agujero']
    },
    {
      nombre: 'Que hacerlo bien sea lo fácil', color: '#3d5a73',
      definicion: 'Los factores humanos adaptan <strong>el trabajo a la persona</strong>, no la persona al trabajo.',
      criterios_dx: 'Se revisa todo lo que rodea la tarea: <strong>aparatos, pantallas, espacio, ruido, carga y organización</strong>. Un expediente electrónico quita riesgos y también crea otros nuevos.',
      complementarios: '<strong>Ejemplos:</strong> el carro rojo ordenado igual en todos los pisos. Conectores que no permiten poner por la vena lo que va por la sonda. Solo una concentración de cada infusión.',
      dx_diferencial: 'Hay dos trabajos: <strong>el que está escrito en el manual y el que de verdad se hace</strong> a las 3 de la mañana. Se mejora el segundo.',
      tx_medico: 'Ir a ver. Acompañar a enfermería una hora en la preparación de medicamentos enseña más que una junta.',
      criterios_tips: 'No resolver todo con un curso o un cartel. Aprender también de los días en que todo salió bien: ¿qué hicieron distinto?',
      algoritmo: ['Ver cómo se hace', 'Preguntar qué estorba', 'Simplificar', 'Probar']
    },
    {
      nombre: 'El paciente correcto', color: '#2f6b5e',
      definicion: 'Confirmar <strong>quién es</strong> antes de tocarlo, medicarlo, puncionarlo o moverlo.',
      criterios_dx: '<strong>En México:</strong> al menos dos datos, <strong>nombre completo y fecha de nacimiento</strong>. No se usan el número de cama, el servicio ni el diagnóstico.',
      epidemiologia: 'Operar a otra persona es uno de los errores que más listas consideran <strong>totalmente evitables</strong>.',
      complementarios: 'Momentos en que se confirma: medicamentos, infusiones, sangre, procedimientos, estudios, traslados, dietas y diálisis.',
      tx_medico: 'Preguntar abierto: <strong>«¿cómo se llama y cuándo nació?»</strong>. No «¿usted es la señora Martínez?»: muchos dicen que sí.',
      dx_diferencial: 'Paciente inconsciente o niño: se confirma con el familiar o el expediente. Desconocido: se usa el identificador que asigne el hospital. En una urgencia vital primero se atiende.',
      criterios_tips: 'No decir «el de la 12». Lo cambiaron de cama hace una hora.',
      algoritmo: ['Preguntar nombre y fecha', 'Comparar con la pulsera', 'Comparar con la orden', 'Si no coincide, parar']
    },
    {
      nombre: 'Órdenes por teléfono', color: '#4a5a8a', figura: 'confirmar',
      definicion: 'Lo que se dice no siempre es lo que se oye. <strong>Quince y cincuenta suenan parecido</strong> con ruido de fondo.',
      criterios_dx: '<strong>En México:</strong> escuchar, escribir, <strong>leer de vuelta</strong> y que quien dio la orden <strong>confirme</strong>. En una urgencia: escuchar, repetir en voz alta y confirmar.',
      complementarios: 'Anotar paciente, quién dio la orden o el resultado, quién lo recibió, fecha y hora. Después la firma quien la dio.',
      tx_medico: 'Decir los números por separado: «uno, cinco: quince miligramos». Para fármacos parecidos, decir también para qué es.',
      dx_diferencial: 'Se usa también con los <strong>valores críticos</strong> de laboratorio e imagen, no solo con las órdenes.',
      criterios_tips: 'No dejar órdenes por mensaje de texto sin pasarlas al expediente.',
      algoritmo: ['Escuchar', 'Escribir', 'Leer de vuelta', 'Confirmar', 'Firmar']
    },
    {
      nombre: 'Escribir una dosis', color: '#8a3d5a',
      definicion: 'Un punto mal puesto cambia la dosis <strong>diez veces</strong>.',
      criterios_dx: '<strong>En México:</strong> <strong>sí 5 mg, no 5.0 mg</strong>. <strong>Sí 0.5 mg, no .5 mg</strong>. Coma en los miles: 1,000. Dejar un espacio entre el nombre, el número y la unidad.',
      complementarios: 'No abreviar <strong>unidades, microgramos, día, subcutáneo ni intravenoso</strong>. «10 U» se lee «100». «mcg» se lee «mg».',
      epidemiologia: 'Entre las causas descritas de error por vía intravenosa están los cálculos: errores de 10 veces, el peso mal anotado y confundir gramos con miligramos.',
      tx_medico: 'Escribir la dosis por kilo <strong>y</strong> la dosis final. Así otro puede revisar la cuenta.',
      dx_diferencial: 'El sistema electrónico quita la mala letra y agrega otro error: elegir el renglón de junto.',
      criterios_tips: 'No escribir «igual» ni «continuar mismas indicaciones».',
      algoritmo: ['Nombre genérico', 'Dosis con unidad completa', 'Vía', 'Cada cuánto', 'Hasta cuándo']
    },
    {
      nombre: 'Fármacos de alto riesgo', color: '#8c2e3a',
      definicion: 'No se equivocan más con ellos. Es que <strong>cuando se equivocan, matan</strong>.',
      criterios_dx: '<strong>En México</strong> llevan doble verificación por dos personas, al preparar y al administrar: <strong>electrolitos concentrados, insulinas, anticoagulantes por vía parenteral, opioides, anestésicos, citotóxicos y radiofármacos</strong>.',
      complementarios: 'Los que se ven o suenan parecido se separan y se marcan. <strong>En México:</strong> alerta roja para alto riesgo y azul para los parecidos.',
      tx_medico: 'Doble verificación de verdad: <strong>cada quien hace la cuenta sin ver la del otro</strong> y después comparan.',
      dx_diferencial: 'Decir «¿verdad que son 10?» no es verificar. La otra persona dirá que sí.',
      epidemiologia: 'Las bombas inteligentes sirven poco si solo avisan y dejan continuar. Los estudios sobre barreras en medicación intravenosa son en general de calidad baja o moderada.',
      criterios_tips: 'No guardar potasio concentrado junto a la solución salina.',
      algoritmo: ['¿Es de alto riesgo?', 'Cuenta por separado', 'Comparar', 'Paciente, vía y velocidad', 'Registrar']
    },
    {
      nombre: 'Tiempo fuera', color: '#a0622d',
      definicion: 'Todos se detienen un minuto <strong>justo antes</strong> de empezar y dicen en voz alta qué se va a hacer, a quién y en qué lado.',
      criterios_dx: '<strong>En México</strong> se hace también fuera del quirófano: <strong>transfusión, biopsia, sonda pleural, catéter central, diálisis y estudios con contraste</strong>, entre otros.',
      epidemiologia: 'El primer estudio de la lista quirúrgica, en casi 8000 pacientes, reportó 47 % menos muertes. Después los resultados fueron <strong>desiguales</strong>: llenar la hoja no basta.',
      complementarios: 'En quirófano son tres momentos: antes de la anestesia, antes de la incisión y antes de salir de la sala.',
      tx_medico: 'Antes de una toracocentesis: paciente, <strong>lado comparado con la imagen</strong>, anticoagulantes, alergias, material y quién ayuda.',
      dx_diferencial: 'La lista funciona como conversación. Si la llena una persona después de la cirugía, es papeleo.',
      criterios_tips: 'No marcar el sitio con una «x»: se puede entender como «aquí no».',
      algoritmo: ['Todos paran', 'Paciente', 'Procedimiento y lado', 'Riesgos', '¿Alguien tiene dudas?', 'Empezar']
    },
    {
      nombre: 'Lavarse las manos', color: '#2f6f73', figura: 'manos',
      definicion: 'La medida más barata contra las infecciones del hospital. Se hace <strong>en cinco momentos</strong>, no «de vez en cuando».',
      criterios_dx: '<strong>Antes</strong> de tocar al paciente y <strong>antes</strong> de una tarea limpia. <strong>Después</strong> de tocar líquidos corporales, al paciente o lo que lo rodea.',
      complementarios: 'Con alcohol en gel si las manos se ven limpias. <strong>Con agua y jabón</strong> si están sucias o si hay <em>Clostridioides difficile</em>.',
      epidemiologia: 'Hasta un tercio de las infecciones del hospital se podría evitar, según el documento mexicano.',
      tx_medico: 'Que el alcohol esté al alcance de la mano junto a cada cama. Lo que funciona es sumar insumos, enseñanza, medición y ejemplo.',
      dx_diferencial: 'Los guantes no reemplazan el lavado. También transportan bacterias de una cama a otra.',
      criterios_tips: 'No saltarse el segundo momento: tocar al paciente y luego el catéter con los mismos guantes.',
      algoritmo: ['Antes del paciente', 'Antes de tarea limpia', 'Después de líquidos', 'Después del paciente', 'Después del entorno']
    },
    {
      nombre: 'Se cayó en el hospital', color: '#5a4a7a',
      definicion: 'Es el evento adverso más frecuente en hospitales. <strong>Una de cada tres caídas deja lesión</strong>.',
      criterios_dx: '<strong>En México:</strong> valorar a todos con una herramienta validada, y repetir en cada turno, al cambiar de servicio, de estado o de fármacos. La <strong>guía mundial de 2022</strong> pide otra cosa: buscar las causas en cada mayor de 65, sin escalas con puntaje.',
      epidemiologia: 'De 3 a 5 por cada 1000 días-cama. El caso típico: de noche, camino al baño, después de un sedante.',
      complementarios: 'Buscar lo que se puede arreglar: <strong>sedantes, hipotensión al pararse, delirium, urgencia para orinar, sueros y sondas que estorban, lentes</strong>.',
      tx_medico: 'Enseñarle al paciente y a su familia <strong>cuándo pedir ayuda</strong>. Lo recomienda la guía mundial para todos los mayores hospitalizados. Llevarlo al baño a horas fijas.',
      dx_diferencial: 'Después de una caída: revisar cabeza, cadera y anticoagulantes, y preguntar <strong>por qué se cayó</strong>. Puede ser una arritmia.',
      criterios_tips: 'No amarrarlo para que no se caiga: agita más y daña. Los barandales no sustituyen la vigilancia.',
      algoritmo: ['Buscar causas', 'Quitar fármacos', 'Enseñar', 'Baño a horas fijas', 'Si cae: revisar y reportar']
    },
    {
      nombre: 'Úlceras por presión', color: '#7a4a2f',
      definicion: 'Lesión de la piel por quedarse apoyada demasiado tiempo. Afecta a <strong>más de 1 de cada 10</strong> adultos internados y casi siempre se puede evitar.',
      criterios_dx: 'Cinco puntos cada día: <strong>superficie</strong> correcta, <strong>revisar la piel</strong>, <strong>moverlo</strong>, controlar la <strong>humedad</strong> y <strong>nutrirlo</strong>.',
      complementarios: 'Mirar donde nadie mira: <strong>sacro, talones, nuca, y bajo la mascarilla, el collarín y las sondas</strong>.',
      epidemiologia: 'Un hospital que aplicó los cinco puntos juntos bajó de 9.7 a 2 por cada 100 pacientes. Fue un antes y después, sin grupo de comparación.',
      tx_medico: 'Pedir colchón de aire si no se puede mover. Probablemente las reduce frente al colchón común.',
      dx_diferencial: 'La zona roja que <strong>no palidece</strong> al presionarla ya es una lesión. En piel oscura puede verse morada: comparar temperatura y dureza.',
      criterios_tips: 'No dar masaje sobre la zona roja.',
      algoritmo: ['Ver la piel', 'Mover', 'Talones al aire', 'Seco', 'Nutrir']
    },
    {
      nombre: 'Decir «espera, algo no está bien»', color: '#a0622d',
      definicion: 'Casi todos hemos visto un riesgo y <strong>nos hemos callado</strong>.',
      criterios_dx: 'Se calla por <strong>miedo a la reacción, por la jerarquía, por no estar seguro o por creer que no servirá</strong>. Callar contribuye a errores de comunicación y a daños.',
      complementarios: 'Una forma de subir el tono: <strong>«me preocupa...», «no me siento cómodo con...», «por seguridad, hay que parar»</strong>.',
      tx_medico: 'Si eres quien manda, pedirlo antes: <strong>«si ven algo raro, díganme»</strong>. Y dar las gracias aunque la persona se haya equivocado.',
      dx_diferencial: 'No es desafiar al adscrito. Es hablar de lo que ves: «tiene 80 de sistólica y vamos a dar el diurético».',
      criterios_tips: 'No responder «¿y tú quién eres?». Esa persona no volverá a avisar.',
      algoritmo: ['Decir lo que veo', 'Decir lo que me preocupa', 'Proponer', 'Repetir más fuerte', 'Pedir ayuda']
    },
    {
      nombre: 'Llamar antes del paro', color: '#8c2e3a',
      definicion: 'Muchos paros avisan horas antes: <strong>respira más rápido, baja la presión, está confundido</strong>. El equipo de respuesta rápida llega antes de que pase.',
      criterios_dx: 'Se llama con los criterios de tu hospital o porque <strong>alguien está preocupado</strong>, aunque los números se vean bien.',
      epidemiologia: 'En un hospital la mortalidad bajó de 15.5 a 13.7 por cada 1000 egresos después de crear el equipo. Los análisis que juntan estudios no coinciden: unos ven menos muertes en adultos y otros no.',
      complementarios: 'La frecuencia respiratoria es el signo que menos se mide y de los primeros que cambian. <strong>Contarla</strong>, no copiar «20».',
      tx_medico: 'Si no hay equipo, acordar en la guardia <strong>a quién se llama, con qué datos y en cuánto tiempo llega</strong>.',
      criterios_uci: 'Llamar ya si no despierta bien, si no puede hablar por falta de aire, si tiene choque o si empeora con el tratamiento.',
      criterios_tips: 'No regañar a quien llamó «de más».',
      algoritmo: ['Notar el cambio', 'Repetir signos', 'Llamar', 'Situación en una frase', 'Quedarse con él']
    },
    {
      nombre: 'Carga de trabajo e interrupciones', color: '#3d5a73',
      definicion: 'Un buen médico con el doble de pacientes <strong>comete más errores</strong>. No se arregla con voluntad.',
      criterios_dx: 'En un hospital inglés con más de 138 mil ingresos, cada día con <strong>menos enfermería de lo habitual</strong> se asoció con 3 % más riesgo de morir.',
      complementarios: 'Interrumpir a quien prepara medicamentos favorece el error. Los chalecos de «no interrumpir» tienen <strong>evidencia débil</strong> de que ayuden.',
      tx_medico: 'Juntar tus preguntas y hacerlas en una sola visita. Si te interrumpen a ti, volver a empezar desde la identificación del paciente.',
      dx_diferencial: 'Esa asociación no prueba que sea la causa. Aun así, coincide con lo que se ve en otros estudios.',
      criterios_tips: 'No llamar por teléfono a quien está preparando potasio o insulina, si puede esperar.',
      algoritmo: ['¿Cuántos pacientes?', '¿Quién está grave?', 'Repartir', 'Avisar si no alcanza']
    },
    {
      nombre: 'Las primeras horas', color: '#8c2e3a',
      definicion: 'Pasó. El orden importa: <strong>paciente, equipo, explicación, registro</strong>.',
      criterios_dx: 'Primero <strong>atender el daño</strong> y avisar al responsable. En México el registro se hace de inmediato, pero <strong>después de atender al paciente</strong>.',
      complementarios: '<strong>Guardar lo que se usó:</strong> frasco, bomba, equipo, etiqueta. Quitarlo de circulación si puede dañar a otro.',
      tx_medico: 'En el expediente van <strong>hechos</strong>: qué pasó, a qué hora, cómo estaba, qué se hizo y a quién se avisó. Sin culpas ni suposiciones.',
      dx_diferencial: 'La nota y el reporte son dos cosas. La nota es del paciente. El reporte es para aprender y va por su propio sistema.',
      criterios_uci: 'Si otro paciente puede estar en peligro por lo mismo, avisar en ese momento a todo el piso.',
      criterios_tips: 'No modificar la nota ya escrita. Se agrega una nueva, con fecha y hora.',
      algoritmo: ['Atender', 'Avisar', 'Guardar el material', 'Hablar con la familia', 'Anotar', 'Reportar']
    },
    {
      nombre: 'Decírselo al paciente', color: '#a0622d',
      definicion: 'Tiene derecho a saber qué pasó. Y lo quiere oír <strong>de su médico y pronto</strong>.',
      criterios_dx: 'Lo que mejor calificaron las personas en un estudio: <strong>hacerse responsable, mostrar que lo lamentas, pedir perdón y decir qué se hará para que no se repita</strong>.',
      complementarios: '<strong>Ejemplo:</strong> «Le dimos una dosis de insulina que era de otro paciente. Le bajó el azúcar y ya la corregimos. Fue un error nuestro y lo siento mucho. Hoy se queda en vigilancia y le voy a contar qué cambiamos».',
      epidemiologia: 'En ese mismo estudio, con residentes, solo 58 % dijo con claridad que hubo un retraso.',
      tx_medico: 'Antes de entrar: hablar con el adscrito, saber los hechos y elegir un lugar tranquilo. Después: anotar qué se dijo y <strong>volver al día siguiente</strong>.',
      dx_diferencial: 'Si todavía no sabes la causa, dilo así. No adivines ni culpes a otro turno.',
      criterios_tips: 'No decir «lamento que se sienta así». Eso no es pedir perdón. Conocer también las reglas de tu hospital y de tu país.',
      algoritmo: ['Hechos', 'Me hago responsable', 'Lo siento', 'Qué sigue', 'Qué cambiará', 'Volver']
    },
    {
      nombre: 'Reportar', color: '#4a5a8a',
      definicion: 'Contar lo que pasó <strong>para que no se repita</strong>, no para castigar.',
      criterios_dx: '<strong>En México</strong> el registro es <strong>anónimo, voluntario, confidencial y sin castigo</strong>. Se reportan cuasifallas, eventos adversos y centinelas.',
      epidemiologia: 'Más de 80 % de los reportes los hace enfermería. Los médicos reportan poco. Casi 3 de cada 10 son por medicamentos.',
      complementarios: 'Un reporte sirve si dice <strong>qué pasó, dónde, qué lo favoreció y qué lo habría evitado</strong>.',
      dx_diferencial: 'El número de reportes no mide el daño real. Solo se reporta una parte.',
      tx_medico: 'Si diriges el servicio, <strong>contestar</strong>: «gracias a tu reporte cambiamos esto». Sin respuesta, la gente deja de reportar.',
      criterios_tips: 'No usar el reporte como amenaza entre servicios.',
      algoritmo: ['Atender primero', 'Hechos', 'Qué lo favoreció', 'Enviar', 'Pedir respuesta']
    },
    {
      nombre: 'Análisis causa raíz', color: '#6b4a2f',
      definicion: 'Investigar un evento grave preguntando <strong>«¿por qué?»</strong> hasta llegar a algo que se pueda cambiar.',
      criterios_dx: '<strong>En México</strong> es obligatorio en todo evento centinela y tiene un plazo: <strong>45 días como máximo</strong>.',
      complementarios: '<strong>Ejemplo:</strong> le dieron el fármaco de otro. ¿Por qué? No vieron la pulsera. ¿Por qué? No tenía. ¿Por qué? Se acaban los viernes. <strong>Ahí está lo que se puede cambiar.</strong>',
      epidemiologia: 'De 21 estudios, solo 2 mostraron alguna mejora en seguridad. Encuentra bien las causas; falla en las recomendaciones.',
      tx_medico: 'Terminar con pocas acciones. Cada una con <strong>responsable, fecha y cómo se sabrá que sirvió</strong>.',
      dx_diferencial: 'Casi nunca hay una sola raíz. Las causas que más se repiten son comunicación, errores humanos y mala organización.',
      criterios_tips: 'No cerrar con «capacitar al personal». Es lo más fácil y lo que menos dura.',
      algoritmo: ['Línea del tiempo', '¿Por qué?', 'Barreras que fallaron', 'Dos o tres acciones', 'Medir']
    },
    {
      nombre: 'Sesión de morbimortalidad', color: '#5a4a7a',
      definicion: 'Revisar un caso que salió mal <strong>para aprender del sistema</strong>, no para exhibir a un residente.',
      criterios_dx: 'Funciona mejor si <strong>se enfoca en el sistema, evita culpar y termina con recomendaciones a las que se da seguimiento</strong>.',
      complementarios: 'Orden útil: qué pasó, qué se sabía en cada momento, dónde pudo pararse y qué vamos a cambiar.',
      tx_medico: 'Empezar cada sesión con lo que se acordó en la anterior: <strong>¿se hizo?</strong>',
      dx_diferencial: 'No hay un formato único. Entre hospitales cambia mucho cuántos casos se ven y para qué.',
      criterios_tips: 'No presentar sin haber hablado antes con quienes atendieron al paciente. Quitar los datos que lo identifican.',
      algoritmo: ['Elegir caso', 'Hablar con el equipo', 'Línea del tiempo', 'Discutir el sistema', 'Acuerdos con fecha']
    },
    {
      nombre: 'Cultura justa', color: '#2f6b5e',
      definicion: 'No es «aquí nadie tiene la culpa». Es <strong>responder distinto según lo que pasó</strong>.',
      criterios_dx: 'Se busca <strong>abrir la conversación, reparar el daño y aprender</strong>, en lugar de castigar. La responsabilidad sigue: también es comprometerse a que cambie.',
      complementarios: '<strong>Tres casos:</strong> se equivocó: apoyarlo y arreglar el proceso. Tomó un atajo: entender por qué y orientar. Hizo algo a sabiendas del peligro: hay consecuencias.',
      epidemiologia: 'En hospitales de América Latina, solo 35 % del personal contestó que ante un error la respuesta no es de castigo. Entre médicos, 28 %. En 3 de cada 4 estudios, mejor cultura se asoció con menos daños.',
      dx_diferencial: 'Una prueba: <strong>¿otra persona con la misma preparación habría hecho lo mismo ese día?</strong> Si la respuesta es sí, el problema es el sistema.',
      tx_medico: 'Si eres residente mayor, contar un error tuyo. Es la forma más rápida de que los demás cuenten los suyos.',
      criterios_tips: 'No juzgar por el resultado. La misma falla puede no hacer nada hoy y matar mañana.',
      algoritmo: ['¿Qué pasó?', '¿Error, atajo o imprudencia?', '¿Otro lo habría hecho?', 'Responder según eso']
    },
    {
      nombre: 'El que se equivocó también sufre', color: '#8a3d5a',
      definicion: 'Se le llama segunda víctima: <strong>el trabajador de la salud afectado por un evento</strong> en el que participó, directa o indirectamente.',
      criterios_dx: 'Culpa, insomnio, repasar el caso una y otra vez, dudar de todo. Puede llegar a <strong>estrés postraumático, dejar el trabajo y suicidio</strong>.',
      epidemiologia: 'Los estudios varían mucho: entre 9 y 39 % en seis meses.',
      tx_medico: 'Ese mismo día: <strong>«¿cómo estás?»</strong>, sacarlo un rato del piso y que no se vaya solo. Un compañero que escuche ayuda, y si no mejora, atención profesional.',
      dx_diferencial: 'El nombre incomoda a algunos: la primera víctima es el paciente. Atender a uno no quita atender al otro.',
      criterios_uci: 'Si habla de hacerse daño, <strong>no se queda solo</strong> y se pide ayuda de urgencia en ese momento.',
      criterios_tips: 'No decir «así es esto, ya te acostumbrarás».',
      algoritmo: ['Preguntar', 'Relevarlo', 'Acompañar', 'Volver a preguntar en días', 'Referir']
    },
    {
      nombre: '¿Qué es calidad?', color: '#3f6b52',
      definicion: 'Se mide en tres partes: <strong>lo que tienes, lo que haces y lo que logras</strong>.',
      criterios_dx: '<strong>Estructura:</strong> camas, personal, equipo. <strong>Proceso:</strong> lo que se hace. <strong>Resultado:</strong> qué le pasó al paciente.',
      complementarios: '<strong>Ejemplo, sepsis:</strong> hay antibiótico en urgencias (estructura). Se dio en la primera hora (proceso). Sobrevivió (resultado).',
      dx_diferencial: 'El proceso es más fácil de cambiar y de medir. El resultado es lo que importa, pero depende también de qué tan enfermo venía.',
      tx_medico: 'Medir uno de cada uno y además <strong>algo que pudo empeorar</strong>: si baja la estancia, ver si suben los reingresos.',
      criterios_tips: 'No comparar la mortalidad de dos hospitales sin ajustar la gravedad.',
      algoritmo: ['¿Qué tengo?', '¿Qué hago?', '¿Qué logro?', '¿Qué empeoró?']
    },
    {
      nombre: 'Cambios fuertes y cambios débiles', color: '#8a6a2e', figura: 'fuerza',
      definicion: 'Unos cambios funcionan aunque estés cansado. Otros dependen de que <strong>te acuerdes</strong>.',
      criterios_dx: '<strong>Fuertes:</strong> quitan el peligro o impiden el error. <strong>Débiles:</strong> cursos, avisos y reglas nuevas, porque confían en la memoria.',
      complementarios: '<strong>Potasio concentrado.</strong> Fuerte: sacarlo del piso. Medio: doble verificación. Débil: un cartel que diga «cuidado».',
      dx_diferencial: 'La escala viene de la industria y tiene críticas: en un hospital no siempre se puede quitar el peligro, y un cambio «débil», como el de cultura, también cuenta.',
      tx_medico: 'Que en tu plan haya <strong>por lo menos un cambio que no dependa de la memoria</strong>.',
      criterios_tips: 'No sumar otra hoja que llenar. Por cada paso nuevo, quitar uno.',
      algoritmo: ['¿Puedo quitar el peligro?', '¿Puedo impedir el error?', '¿Puedo avisar a tiempo?', 'Al final, enseñar']
    },
    {
      nombre: 'Un ciclo de mejora', color: '#3f6b52', figura: 'ciclo',
      definicion: 'Probar un cambio <strong>en pequeño</strong>, ver qué pasó y ajustarlo antes de llevarlo a todo el hospital.',
      criterios_dx: 'Cuatro pasos: <strong>planear</strong> y predecir qué pasará, <strong>hacer</strong> en chico, <strong>estudiar</strong> si se cumplió y <strong>actuar</strong>: adoptar, ajustar o abandonar.',
      complementarios: '<strong>Ejemplo:</strong> un paciente, un turno, una enfermera. Mañana cinco. La próxima semana, medio piso.',
      epidemiologia: 'En una revisión, muchos proyectos que decían usar el método hicieron un solo ciclo. Sin repetirlo no es el método.',
      tx_medico: 'El objetivo en una frase: <strong>«subir el lavado de manos en medicina interna de 40 a 70 % para el 30 de junio»</strong>. Pensar desde el inicio quién seguirá cuando tú rotes.',
      dx_diferencial: 'No es un ensayo clínico: sirve para que algo funcione aquí. Si lo vas a publicar, usar la guía SQUIRE y preguntar al comité de ética si lo requiere.',
      criterios_tips: 'No empezar por la solución. Primero entender por qué pasa.',
      algoritmo: ['¿Qué quiero lograr?', '¿Cómo lo mediré?', '¿Qué cambio pruebo?', 'Probar en chico', 'Repetir']
    },
    {
      nombre: '¿Mejoró o fue suerte?', color: '#3d5a73', figura: 'racha',
      definicion: 'Comparar «antes» y «después» con dos números engaña. <strong>Hay que ver los puntos en el tiempo.</strong>',
      criterios_dx: 'Se dibuja la mediana. Hay cambio si una <strong>racha de puntos del mismo lado es demasiado larga</strong> o si la línea <strong>cruza muy pocas veces</strong>. Con 20 puntos: más de 7 seguidos, o menos de 6 cruces.',
      complementarios: 'Se necesitan al menos 10 a 12 mediciones. Mejor cada semana que cada mes.',
      dx_diferencial: 'Otras reglas usan 6 u 8 puntos seguidos. Con muchos puntos, 6 seguidos salen por azar con facilidad.',
      tx_medico: 'Anotar en la gráfica <strong>qué día se hizo el cambio</strong> y qué más pasó: vacaciones, personal nuevo, brote.',
      criterios_tips: 'No festejar un mes bueno. Después de un mes muy malo, casi siempre sigue uno mejor sin hacer nada.',
      algoritmo: ['Puntos en orden', 'Mediana', 'Contar racha', 'Contar cruces', 'Decidir']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Siete cosas que un residente puede hacer hoy, sin permiso de nadie.',
    parametros: [
      'Preguntar nombre completo y fecha de nacimiento, siempre',
      'Leer de vuelta toda orden por teléfono',
      'Escribir «unidades» y «microgramos» completos',
      'Alcohol en las manos antes y después de cada paciente',
      'Tiempo fuera antes de cada punción o catéter',
      'Preguntar cada día si todavía hacen falta la sonda y el catéter',
      'Decir «me preocupa» en voz alta'
    ],
    criterios_uci_general: 'Parar todo si el paciente no coincide con la orden, si alguien del equipo dice que algo está mal o si el frasco no tiene etiqueta.',
    criterios_tips_general: 'No amonestar en público, no esconder el evento y no resolverlo solo con un curso.',
    criterios_trasplante_general: 'Avisar al adscrito y al comité de calidad de tu hospital ante un evento centinela, un daño que se repite o un aparato que falla.',
    prevencion: '<strong>Lo que tiene mejor apoyo en hospitales</strong>, según una revisión de revisiones: prevenir el delirium con varias medidas juntas, equipos de respuesta rápida, ejercicio y programas para evitar caídas, farmacéuticos en el equipo, paquetes de medidas contra infecciones y la lista quirúrgica. La evidencia es moderada.'
  }
};

export const compCites = {
  'Cuasifalla, evento adverso y centinela': { definicion: [1], criterios_dx: [1], epidemiologia: [1, 4] },
  '¿Cuánto daño hacemos?': { definicion: [2, 3], criterios_dx: [5], epidemiologia: [3], complementarios: [2], dx_diferencial: [26] },
  'El queso suizo': { definicion: [6], criterios_dx: [6], dx_diferencial: [6] },
  'Que hacerlo bien sea lo fácil': { definicion: [7], criterios_dx: [7], dx_diferencial: [8], criterios_tips: [8] },
  'El paciente correcto': { criterios_dx: [1], epidemiologia: [23], complementarios: [1], dx_diferencial: [1] },
  'Órdenes por teléfono': { definicion: [1], criterios_dx: [1], complementarios: [1], dx_diferencial: [1] },
  'Escribir una dosis': { criterios_dx: [1], complementarios: [1], epidemiologia: [9] },
  'Fármacos de alto riesgo': { definicion: [1], criterios_dx: [1], complementarios: [1], epidemiologia: [10] },
  'Tiempo fuera': { criterios_dx: [1], epidemiologia: [11, 12], complementarios: [1], dx_diferencial: [12], criterios_tips: [1] },
  'Lavarse las manos': { criterios_dx: [1, 13], epidemiologia: [1], tx_medico: [1] },
  'Se cayó en el hospital': { definicion: [2], criterios_dx: [1, 14], epidemiologia: [2], tx_medico: [14, 15] },
  'Úlceras por presión': { definicion: [2], criterios_dx: [17], epidemiologia: [17], tx_medico: [16] },
  'Decir «espera, algo no está bien»': { definicion: [18], criterios_dx: [18] },
  'Llamar antes del paro': { criterios_dx: [19], epidemiologia: [19, 20] },
  'Carga de trabajo e interrupciones': { criterios_dx: [21], complementarios: [22], dx_diferencial: [21] },
  'Las primeras horas': { criterios_dx: [1] },
  'Decírselo al paciente': { definicion: [24, 25], criterios_dx: [24], epidemiologia: [24] },
  'Reportar': { definicion: [1], criterios_dx: [1], epidemiologia: [26], dx_diferencial: [26] },
  'Análisis causa raíz': { definicion: [1], criterios_dx: [1], epidemiologia: [27], dx_diferencial: [27] },
  'Sesión de morbimortalidad': { criterios_dx: [28], dx_diferencial: [28] },
  'Cultura justa': { definicion: [29], criterios_dx: [29], epidemiologia: [30, 31] },
  'El que se equivocó también sufre': { definicion: [32], criterios_dx: [32, 33], epidemiologia: [32], tx_medico: [33] },
  '¿Qué es calidad?': { definicion: [34], criterios_dx: [34] },
  'Cambios fuertes y cambios débiles': { definicion: [35], criterios_dx: [35], dx_diferencial: [35] },
  'Un ciclo de mejora': { definicion: [36, 37], criterios_dx: [36], epidemiologia: [36], tx_medico: [38], dx_diferencial: [37, 39] },
  '¿Mejoró o fue suerte?': { criterios_dx: [40], dx_diferencial: [40] }
};

export const estigmasTitulo = 'Lo que nunca debería pasar';
export const estigmas = [
  { s: 'Operar el lado equivocado', p: 'El que más listas incluyen', desc: 'Marcar el sitio y hacer tiempo fuera.' },
  { s: 'Operar a otro paciente', p: 'Se considera evitable', desc: 'Dos datos de identificación, en voz alta.' },
  { s: 'Dejar una gasa o un instrumento', p: 'Cuenta incompleta', desc: 'Contar antes de cerrar.' },
  { s: 'Transfundir sangre incompatible', p: 'Error de identidad', desc: 'Dos personas junto a la cama.' },
  { s: 'Poner potasio concentrado directo', p: 'Error mortal', desc: 'Sacarlo de los pisos.' }
];

export const escalaRefs = {
  '¿Qué tipo de evento es? (calculadora disponible)': [1],
  'Tiempo fuera antes de un procedimiento (calculadora disponible)': [1],
  'Tasa por 1000 días-paciente (calculadora disponible)': [2],
  '¿Mejoró o fue suerte? (calculadora disponible)': [40],
  'Escribir el objetivo de mejora (calculadora disponible)': [38]
};
export const escalaCalc = {
  '¿Qué tipo de evento es? (calculadora disponible)': 'segEvento',
  'Tiempo fuera antes de un procedimiento (calculadora disponible)': 'segFuera',
  'Tasa por 1000 días-paciente (calculadora disponible)': 'segTasa',
  '¿Mejoró o fue suerte? (calculadora disponible)': 'segRacha',
  'Escribir el objetivo de mejora (calculadora disponible)': 'segMeta'
};
export const compGroups = [
  { title: 'Entender el riesgo', items: ['Cuasifalla, evento adverso y centinela', '¿Cuánto daño hacemos?', 'El queso suizo', 'Que hacerlo bien sea lo fácil'] },
  { title: 'Evitar daños todos los días', items: ['El paciente correcto', 'Órdenes por teléfono', 'Escribir una dosis', 'Fármacos de alto riesgo', 'Tiempo fuera', 'Lavarse las manos', 'Se cayó en el hospital', 'Úlceras por presión'] },
  { title: 'El equipo', items: ['Decir «espera, algo no está bien»', 'Llamar antes del paro', 'Carga de trabajo e interrupciones'] },
  { title: 'Cuando algo salió mal', items: ['Las primeras horas', 'Decírselo al paciente', 'Reportar', 'Análisis causa raíz', 'Sesión de morbimortalidad', 'Cultura justa', 'El que se equivocó también sufre'] },
  { title: 'Mejorar', items: ['¿Qué es calidad?', 'Cambios fuertes y cambios débiles', 'Un ciclo de mejora', '¿Mejoró o fue suerte?'] }
];

export const complicacionesIntro = 'Veintiséis fichas en cinco grupos. Las reglas marcadas «En México» vienen del acuerdo nacional de 2023. En otro país, revisa las tuyas: la idea de fondo es la misma.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'La idea',
  epidemiologia: 'Con números',
  factores_riesgo: 'Cuándo sospecharlo',
  clinica: 'Cómo se ve',
  criterios_dx: 'Lo esencial',
  laboratorio: 'Datos',
  imagen: 'Imagen',
  complementarios: 'Además',
  dx_diferencial: 'No confundir',
  tx_medico: 'En la práctica',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimiento',
  criterios_uci: 'Si es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'Cuándo pedir ayuda',
  seguimiento_ambulatorio: 'Después',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Desde hoy',
  prevencion: 'Lo que mejor funciona'
};
export const diagnosticoIntro = 'Cómo se ve un turno seguro, cómo se llama lo que pasó y dónde se cuelan los errores.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Lo básico' },
  { id: 'clasificacion', label: 'Herramientas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'En la guardia' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const arbol = {
  root: { title: '¿Qué necesitas?', color: '#2f6b5e', target: 'definicion' },
  branches: [
    { title: 'Acaba de pasar algo', sub: 'Primero el paciente', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: '¿Qué fue?', sub: 'Tres nombres', color: '#8c2e3a', target: 'clasificacion' },
      { title: '¿Qué le digo?', sub: 'Hechos y perdón', color: '#a0622d', target: 'complicaciones' }
    ] },
    { title: 'Voy a puncionar', sub: 'Tiempo fuera', color: '#a0622d', target: 'clasificacion', leaves: [
      { title: 'Lista', sub: 'Ocho puntos', color: '#a0622d', target: 'clasificacion' }
    ] },
    { title: 'Doy una orden', sub: 'Que se entienda', color: '#4a5a8a', target: 'complicaciones', leaves: [
      { title: 'Por teléfono', sub: 'Leer de vuelta', color: '#4a5a8a', target: 'complicaciones' },
      { title: 'Por escrito', sub: 'Ceros y puntos', color: '#8a3d5a', target: 'complicaciones' }
    ] },
    { title: 'Quiero mejorar algo', sub: 'En pequeño', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Objetivo', sub: 'Una frase', color: '#3f6b52', target: 'clasificacion' },
      { title: '¿Funcionó?', sub: 'Rachas y cruces', color: '#3d5a73', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [18], laboratorio: [1], no_invasivos: [1], imagen: [1] };
export const clasificacionCite = [2];
export const seguimientoCite = [1, 20];
export const figurasDefinicion = [];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORA = '#5a4a7a';
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const pie = (y, t) => `<text x="240" y="${y}" font-size="14.5" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>`;
const caja = (x, y, w, h, c, t, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${c}" fill-opacity=".14" stroke="${c}" stroke-width="1.8"/>${rot(x + w / 2, y + (s ? h / 2 - 4 : h / 2 + 5), t, 'middle', true)}${s ? rot(x + w / 2, y + h / 2 + 17, s, 'middle') : ''}`;
const fl = (d, p) => `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/><path d="${p}" fill="var(--ink)"/>`;
const paso = (y, n, c, t, s) => `<circle cx="28" cy="${y}" r="17" fill="${c}"/><text x="28" y="${y + 5}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>${rot(58, y - 3, t, 'start', true)}${rot(58, y + 17, s)}`;
const hueco = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="15" fill="var(--bg, #fff)" stroke="${AMBAR}" stroke-width="1.5"/>`;
const PTS = [62, 55, 66, 58, 64, 52, 60, 57, 48, 42, 45, 38, 40, 35, 41, 36, 33, 39];

export const figuras = {
  'eventos': {
    titulo: '¿Hasta dónde llegó el error?',
    fuente: 'Definiciones del acuerdo mexicano de 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="seg-e-t seg-e-d">
      <title id="seg-e-t">¿Hasta dónde llegó el error?</title>
      <desc id="seg-e-d">Cuasifalla: se detuvo antes de dañar. Evento adverso: dañó al paciente. Evento centinela: muerte o daño grave, o el riesgo de que pasara. Los tres se reportan.</desc>
      ${caja(10, 12, 460, 60, VERDE, 'Cuasifalla', 'Se detuvo antes de dañar')}
      ${caja(10, 84, 460, 60, AMBAR, 'Evento adverso', 'Dañó al paciente')}
      ${caja(10, 156, 460, 60, ROJO, 'Evento centinela', 'Muerte o daño grave, o el riesgo de ello')}
      ${pie(246, 'Los tres se reportan')}
    </svg>`
  },
  'queso': {
    titulo: 'Los agujeros se alinean',
    fuente: 'Modelo del queso suizo, según Perneger, 2005 (dibujo propio).',
    html: `<svg viewBox="0 0 480 270" role="img" aria-labelledby="seg-q-t seg-q-d">
      <title id="seg-q-t">Los agujeros se alinean</title>
      <desc id="seg-q-d">Cuatro barreras con agujeros: orden, farmacia, enfermería y alarma. Una flecha cruza los cuatro agujeros alineados y llega al paciente.</desc>
      ${[['Orden', 60], ['Farmacia', 160], ['Enfermería', 260], ['Alarma', 360]].map(([t, x], i) => `<rect x="${x - 22}" y="44" width="44" height="150" rx="10" fill="${AMBAR}" fill-opacity=".3" stroke="${AMBAR}" stroke-width="1.8"/>${hueco(x, 120)}${hueco(x + (i % 2 ? 5 : -5), i % 2 ? 72 : 168)}${rot(x, i % 2 ? 216 : 32, t, 'middle')}`).join('')}
      <path d="M8 120 L424 120" stroke="${ROJO}" stroke-width="4"/><path d="M440 120 L422 111 L422 129 Z" fill="${ROJO}"/>
      ${rot(470, 150, 'Daño', 'end', true)}
      ${pie(252, 'Con una barrera sin agujero ahí, no pasa')}
    </svg>`
  },
  'confirmar': {
    titulo: 'Una orden por teléfono, en cuatro pasos',
    fuente: 'Acciones esenciales de México, 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 286" role="img" aria-labelledby="seg-t-t seg-t-d">
      <title id="seg-t-t">Una orden por teléfono, en cuatro pasos</title>
      <desc id="seg-t-d">Escuchar sin interrumpir, escribir lo que se oyó, leerlo de vuelta y esperar a que quien dio la orden confirme.</desc>
      ${paso(30, 1, AZUL, 'Escuchar', '«Quince unidades de insulina rápida»')}
      ${paso(94, 2, AZUL, 'Escribir', 'En la hoja, no en la mano')}
      ${paso(158, 3, ROJO, 'Leer de vuelta', '«Uno, cinco: quince. ¿Es correcto?»')}
      ${paso(222, 4, VERDE, 'Confirmar', '«Correcto». Hasta entonces no se da')}
      ${pie(278, 'Si falta un paso, la orden no se cumple')}
    </svg>`
  },
  'manos': {
    titulo: 'Los cinco momentos',
    fuente: 'Organización Mundial de la Salud (dibujo propio).',
    html: `<svg viewBox="0 0 480 338" role="img" aria-labelledby="seg-m-t seg-m-d">
      <title id="seg-m-t">Los cinco momentos</title>
      <desc id="seg-m-d">Antes de tocar al paciente, antes de una tarea limpia, después de tocar líquidos corporales, después de tocar al paciente y después de tocar su entorno.</desc>
      ${paso(30, 1, AZUL, 'Antes de tocar al paciente', 'Aunque solo sea el pulso')}
      ${paso(92, 2, AZUL, 'Antes de una tarea limpia', 'Catéter, curación, inyección')}
      ${paso(154, 3, ROJO, 'Después de tocar líquidos', 'También al quitarse los guantes')}
      ${paso(216, 4, VERDE, 'Después de tocar al paciente', 'Al salir')}
      ${paso(278, 5, VERDE, 'Después de tocar su entorno', 'Barandal, bomba, teléfono')}
      ${pie(328, 'Dos antes, tres después')}
    </svg>`
  },
  'fuerza': {
    titulo: '¿Depende de que alguien se acuerde?',
    fuente: 'Jerarquía de controles, según Liberati, 2018 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="seg-f-t seg-f-d">
      <title id="seg-f-t">¿Depende de que alguien se acuerde?</title>
      <desc id="seg-f-d">De más a menos fuerte: quitar el peligro, impedir el error, avisar a tiempo y enseñar. Ejemplo con potasio concentrado.</desc>
      ${caja(10, 10, 460, 50, VERDE, 'Quitar: el potasio no está en el piso')}
      ${caja(40, 68, 400, 50, AZUL, 'Impedir: solo diluido de farmacia')}
      ${caja(70, 126, 340, 50, AMBAR, 'Avisar: doble verificación')}
      ${caja(100, 184, 280, 50, ROJO, 'Enseñar: curso y cartel')}
      ${pie(254, 'Más fuerte arriba, más débil abajo')}
    </svg>`
  },
  'ciclo': {
    titulo: 'Un ciclo de mejora',
    fuente: 'Taylor y colaboradores, 2014 (dibujo propio).',
    html: `<svg viewBox="0 0 480 252" role="img" aria-labelledby="seg-c-t seg-c-d">
      <title id="seg-c-t">Un ciclo de mejora</title>
      <desc id="seg-c-d">Planear y predecir, hacer en pequeño, estudiar si se cumplió, y actuar: adoptar, ajustar o abandonar. Después se repite.</desc>
      ${caja(10, 16, 190, 62, AZUL, 'Planear', '¿Qué creo que pasará?')}
      ${caja(280, 16, 190, 62, AMBAR, 'Hacer', 'Un turno, un paciente')}
      ${caja(280, 138, 190, 62, MORA, 'Estudiar', '¿Pasó lo que creía?')}
      ${caja(10, 138, 190, 62, VERDE, 'Actuar', 'Adoptar, ajustar, dejar')}
      ${fl('M204 47 L268 47', 'M276 47 L264 40 L264 54 Z')}
      ${fl('M375 82 L375 126', 'M375 134 L368 122 L382 122 Z')}
      ${fl('M276 169 L212 169', 'M204 169 L216 162 L216 176 Z')}
      ${fl('M105 134 L105 90', 'M105 82 L98 94 L112 94 Z')}
      ${pie(236, 'Un solo ciclo no es el método: se repite')}
    </svg>`
  },
  'racha': {
    titulo: 'Un cambio que no es suerte',
    fuente: 'Reglas de Anhøj y Olesen, 2014. Datos inventados (dibujo propio).',
    html: `<svg viewBox="0 0 480 268" role="img" aria-labelledby="seg-r-t seg-r-d">
      <title id="seg-r-t">Un cambio que no es suerte</title>
      <desc id="seg-r-d">Dieciocho mediciones. Las primeras nueve están por arriba de la mediana y las siguientes nueve por debajo. La racha de nueve es más larga de lo que da el azar.</desc>
      <path d="M20 210 L466 210" stroke="var(--ink)" stroke-width="1.5"/>
      <path d="M20 118 L466 118" stroke="${AMBAR}" stroke-width="2" stroke-dasharray="6 5"/>
      ${rot(466, 108, 'Mediana', 'end')}
      <path d="${PTS.map((v, i) => `${i ? 'L' : 'M'}${34 + i * 25} ${118 - (v - 46.5) * 4}`).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
      ${PTS.map((v, i) => `<circle cx="${34 + i * 25}" cy="${118 - (v - 46.5) * 4}" r="5.5" fill="${v > 46.5 ? ROJO : VERDE}"/>`).join('')}
      <path d="M246 26 L246 210" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 4"/>
      ${rot(254, 38, 'Aquí se hizo el cambio')}
      ${rot(20, 230, 'Semana 1')}${rot(466, 230, 'Semana 18', 'end')}
      ${pie(258, '9 seguidos del mismo lado y un solo cruce')}
    </svg>`
  }
};
