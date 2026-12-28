// topics/accesos-venosos-centrales/content.js - catéter venoso central: a quién, cuál, dónde, cómo, qué hacer si algo sale mal y cuándo retirarlo.
//
// Alcance: adultos hospitalizados. Fuera, porque tienen su tema: dosis de vasopresores (vasopresores-sedantes), tubo de tórax y neumotórax
//   (patologia-pleural), bacteriemia por catéter en el neutropénico (infecciones-neutropenico-trasplantado), candidemia (candidosis),
//   dosis de anticoagulante y acceso permanente para diálisis.
//
// Fuentes: [1] guía polaca de cuidados intensivos 2026; [2] revisión 2025; [3] SHEA 2022; [4] técnica con ultrasonido 2017;
//   [5] Society of Hospital Medicine 2019, [6] 3SITES, [8] metaanálisis 2024, [9] CLEAN, [10] MAGIC y [11] PACER: de estas se leyó el resumen
//   (o los resultados que transcriben [1, 2, 7]), y solo eso se les atribuye; [7] reanálisis de 3SITES 2025; [12] cohorte de coagulación 2022;
//   [13] cohorte sueca 2026; [14] AGIHO 2020 (pacientes con cáncer); [15] trombosis 2024; [16, 17] vasopresor periférico 2026 y 2021;
//   [18] embolia aérea al retirar 2025; [19] ultrasonido para la punta 2018; [20] canulación arterial 2022; [21] vena axilar 2026;
//   [22] protocolo CITES 2023 (diálisis).
//
// Avisos de lectura:
//   - Sitio: 3SITES (2015) encontró más neumotórax en la subclavia; [1] y [7] ya no ven diferencia mecánica cuando se usa ultrasonido.
//   - Plaquetas de 10 a 50 mil: PACER [11] encontró más sangrado sin transfusión; [13] bajó el corte a 10 mil sin más sangrado grave, pero no es
//     un ensayo. Se dicen los dos y se sigue PACER.
//   - Radiografía: [1] no recomienda sustituirla por ultrasonido como rutina; [5] recomienda ultrasonido para descartar neumotórax.
//   - Antibiótico empírico: [2] da vancomicina; [14] no la recomienda de rutina en el neutropénico.
//   - Baño con clorhexidina: [3] lo recomienda en terapia intensiva; [14] no lo recomienda de rutina en oncología.
export const meta = {
  id: 'accesos-venosos-centrales',
  titulo: 'Colocación de accesos venosos centrales',
  accent: '#2f5d8a'
};

export const definicionText = `<p style="margin:0 0 14px;">Un catéter venoso central entra por una vena grande y su punta queda <strong>en la vena cava, junto a la aurícula derecha</strong>. Sirve para dar fármacos que dañan las venas pequeñas, para diálisis y cuando no hay otra vena posible.</p>
<p style="margin:0 0 14px;">Tres reglas evitan casi todos los problemas. <strong>Preguntar primero si de verdad hace falta.</strong> <strong>Usar ultrasonido en tiempo real</strong>, no solo para marcar. <strong>No dilatar hasta ver la guía dentro de la vena.</strong></p>
<p style="margin:0;">Unos 3 de cada 100 pacientes con un catéter por tres días tendrán una complicación grave: arteria canulada, neumotórax, infección o trombosis. Por eso cada día se pregunta si ya se puede retirar.</p>`;
export const definicionCite = [2, 3, 5, 8];

export const bibliografia = [
  'Zawadka M, Czarnik T, Gawda R, Miłobędzka M, Trzebicka J, Królicki T, et al. Central venous cannulation in critically ill patients: guidelines of the Polish Society of Anaesthesiology and Intensive Therapy. Anaesthesiol Intensive Ther. 2026;58(1):84-105. doi:10.5114/ait/220388',
  'Woodfall K, van Zundert A. Central Venous Access: An Update on Modern Techniques to Avoid Complications. Healthcare (Basel). 2025;13(10):1168. doi:10.3390/healthcare13101168',
  'Buetti N, Marschall J, Drees M, Fakih MG, Hadaway L, Maragakis LL, et al. Strategies to prevent central line-associated bloodstream infections in acute-care hospitals: 2022 Update. Infect Control Hosp Epidemiol. 2022;43(5):553-569. doi:10.1017/ice.2022.87',
  'Saugel B, Scheeren TWL, Teboul JL. Ultrasound-guided central venous catheter placement: a structured review and recommendations for clinical practice. Crit Care. 2017;21(1):225. doi:10.1186/s13054-017-1814-y',
  'Franco-Sadud R, Schnobrich D, Mathews BK, Candotti C, Abdel-Ghani S, Perez MG, et al. Recommendations on the Use of Ultrasound Guidance for Central and Peripheral Vascular Access in Adults: A Position Statement of the Society of Hospital Medicine. J Hosp Med. 2019;14(9):E1-E22. doi:10.12788/jhm.3287',
  'Parienti JJ, Mongardon N, Mégarbane B, Mira JP, Kalfon P, Gros A, et al. Intravascular Complications of Central Venous Catheterization by Insertion Site. N Engl J Med. 2015;373(13):1220-1229. doi:10.1056/NEJMoa1500964',
  'Boulet N, Gavoille A, Iachkine J, Louart B, de Grooth HJ, Du Cheyron D, et al. Site-specific complications of central venous catheterization under systematic ultrasound guidance: a target trial emulation revisiting the 3SITES study. Crit Care. 2025;29(1):513. doi:10.1186/s13054-025-05747-3',
  'Teja B, Bosch NA, Diep C, Pereira TV, Mauricio P, Sklar MC, et al. Complication Rates of Central Venous Catheters: A Systematic Review and Meta-Analysis. JAMA Intern Med. 2024;184(5):474-482. doi:10.1001/jamainternmed.2023.8232',
  'Mimoz O, Lucet JC, Kerforne T, Pascal J, Souweine B, Goudet V, et al. Skin antisepsis with chlorhexidine-alcohol versus povidone iodine-alcohol, with and without skin scrubbing, for prevention of intravascular-catheter-related infection (CLEAN). Lancet. 2015;386(10008):2069-2077. doi:10.1016/S0140-6736(15)00244-5',
  'Chopra V, Flanders SA, Saint S, Woller SC, O\'Grady NP, Safdar N, et al. The Michigan Appropriateness Guide for Intravenous Catheters (MAGIC). Ann Intern Med. 2015;163(6 Suppl):S1-S40. doi:10.7326/M15-0744',
  'van Baarle FLF, van de Weerdt EK, van der Velden WJFM, Ruiterkamp RA, Tuinman PR, Ypma PF, et al. Platelet Transfusion before CVC Placement in Patients with Thrombocytopenia. N Engl J Med. 2023;388(21):1956-1965. doi:10.1056/NEJMoa2214322',
  'van Baarle FLF, Tisheh A, Jhingoeriesingh SS, Vlaar APJ, Biemond BJ. Contribution of Coagulopathy on the Risk of Bleeding After Central Venous Catheter Placement in Critically Ill Thrombocytopenic Patients. Crit Care Explor. 2022;4(1):e0621. doi:10.1097/CCE.0000000000000621',
  'Lazarevic Lindblad M, Pålsson E, Lazarevic V, Naddi L, Borgquist O, Nilsson L, et al. Safety of Lowering the Platelet Transfusion Threshold Before Central Venous Catheterisation in Patients With Haematological Diseases. Eur J Haematol. 2026;117(6):1531-1540. doi:10.1111/ejh.70287',
  'Böll B, Schalk E, Buchheidt D, Hasenkamp J, Kiehl M, Kiderlen TR, et al. Central venous catheter-related infections in hematology and oncology: 2020 updated guidelines on diagnosis, management, and prevention by the Infectious Diseases Working Party (AGIHO). Ann Hematol. 2021;100(1):239-259. doi:10.1007/s00277-020-04286-x',
  'López-Rubio M, Lago-Rodríguez MO, Ordieres-Ortega L, Oblitas CM, Moragón-Ledesma S, Alonso-Beato R, et al. A Comprehensive Review of Catheter-Related Thrombosis. J Clin Med. 2024;13(24):7818. doi:10.3390/jcm13247818',
  'ZhangJian SJ, Niu KY, Chen CB, Seak CJ, Yen CC. Incidence of Adverse Events in Peripheral Intravenous Vasopressor Use: A Systematic Review and Meta-Analysis. JAMA Netw Open. 2026;9(3):e260710. doi:10.1001/jamanetworkopen.2026.0710',
  'Owen VS, Rosgen BK, Cherak SJ, Ferland A, Stelfox HT, Fiest KM, et al. Adverse events associated with administration of vasopressor medications through a peripheral intravenous catheter: a systematic review and meta-analysis. Crit Care. 2021;25(1):146. doi:10.1186/s13054-021-03553-1',
  'Benetti EB, Ciolfi GM, Ramos JE, Almeida BCR, Gomes RG, Freitas PS. Prevention of air embolism related to central venous catheter removal: an integrative review. J Vasc Bras. 2025;24:e20250019. doi:10.1590/1677-5449.202500192',
  'Smit JM, Raadsen R, Blans MJ, Petjak M, Van de Ven PM, Tuinman PR. Bedside ultrasound to detect central venous catheter misplacement and associated iatrogenic complications: a systematic review and meta-analysis. Crit Care. 2018;22(1):65. doi:10.1186/s13054-018-1989-x',
  'Papastratigakis G, Marouli D, Proklou A, Nasis N, Kondili E, Kehagias E. Management of Inadvertent Arterial Catheterization during Central Venous Catheter Placement: A Case Series. J Pers Med. 2022;12(9):1537. doi:10.3390/jpm12091537',
  'Li D, Shang X, Ren L, Tian Y, Zhang G, Gao L. Ultrasound-guided infraclavicular axillary vein access for central venous catheterization: an evidence-informed narrative review. Front Med (Lausanne). 2026;13:1999229. doi:10.3389/fmed.2026.1999229',
  'Borgquist O, Naddi L, Božović G, Hellberg M, Annborn M, Sjövall F. Central venous stenosis after subclavian versus internal jugular dialysis catheter insertion (CITES): study protocol. Trials. 2023;24(1):327. doi:10.1186/s13063-023-07350-9'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Probablemente no lo necesita',
      tituloB: 'Sí lo necesita',
      compensada: 'Antibióticos o líquidos que tolera una vena del brazo. Venas difíciles que nadie ha buscado con ultrasonido. «Por si acaso» o por comodidad para tomar muestras.',
      descompensada: 'Vasopresor en aumento o por tiempo largo. Diálisis urgente. Nutrición parenteral central. Quimioterapia vesicante. Ninguna vena periférica posible.'
    },
    laboratorio: [
      { prueba: 'Plaquetas', utilidad: 'Con menos de 50,000 se decide si transfundir antes.' },
      { prueba: 'INR', utilidad: 'No predijo el sangrado en críticos con plaquetas bajas. No se corrige solo por el número.' },
      { prueba: 'Hemocultivos pareados', utilidad: 'Uno del catéter y otro de una vena del brazo, a la vez y antes del antibiótico.' },
      { prueba: 'Cultivo de la punta', utilidad: 'Solo si se retira por sospecha de infección. Se envían los últimos 5 cm.' }
    ],
    no_invasivos: [
      { metodo: 'Compresión con ultrasonido', interpretacion: 'La vena se colapsa; la arteria no. Si la vena no se colapsa, puede tener un trombo.', cutoff: 'Cuidado: con presión sistólica menor de 60 la arteria también cede' },
      { metodo: 'Diferencia de tiempo entre hemocultivos', interpretacion: 'El del catéter crece antes: la infección viene del catéter.', cutoff: '2 horas o más' },
      { metodo: 'Presión o curva por la aguja', interpretacion: 'Confirma que es vena. El color de la sangre no basta.', cutoff: 'Curva venosa, sin pulso arterial' },
      { metodo: 'Deslizamiento del pulmón', interpretacion: 'Se revisa antes y después de puncionar cuello o tórax.', cutoff: 'Si se pierde: buscar neumotórax' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido antes de puncionar', hallazgos: 'Tamaño y profundidad de la vena, trombo, y dónde está la arteria.' },
      { modalidad: 'Ultrasonido después', hallazgos: 'Catéter en la vena y pulmón que se desliza. Es más rápido que la radiografía.' },
      { modalidad: 'Radiografía de tórax', hallazgos: 'Dónde quedó la punta, neumotórax y guía olvidada.' },
      { modalidad: 'Angiotomografía', hallazgos: 'Si el catéter pudo quedar en una arteria: muestra por dónde entró.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: '<strong>Corta duración:</strong> catéter central no tunelizado, en yugular, subclavia, axilar o femoral. <strong>Duración media:</strong> PICC, que entra por el brazo y termina en la cava. <strong>Larga duración:</strong> tunelizado o puerto bajo la piel. <strong>No es central:</strong> la línea media. Entra por el brazo y termina antes del tórax, así que no sirve para lo que daña las venas.',
    escalas: [
      { nombre: '¿Qué acceso venoso necesita? (calculadora disponible)', componentes: 'Uso · días · gravedad · riñón', formula: 'Consenso MAGIC 2015 y revisiones de vasopresor periférico.', interpretacion: 'Periférico, línea media, PICC o central.' },
      { nombre: '¿En qué vena lo coloco? (calculadora disponible)', componentes: 'Experiencia · diálisis · sangrado · pulmón', formula: 'SHEA 2022, guía polaca 2026 y 3SITES.', interpretacion: 'Subclavia o axilar, yugular o femoral.' },
      { nombre: 'Plaquetas antes del catéter central (calculadora disponible)', componentes: 'Plaquetas · sangrado · tipo de catéter · prisa', formula: 'PACER 2023 y cohorte sueca de 2026.', interpretacion: 'Seguir, valorar o transfundir.' },
      { nombre: 'Hemocultivos pareados (calculadora disponible)', componentes: 'Horas de crecimiento en cada frasco · germen', formula: 'Tiempo del periférico menos tiempo del catéter.', interpretacion: '2 horas o más apunta al catéter.' },
      { nombre: 'Algo salió mal (calculadora disponible)', componentes: 'Siete problemas al colocar o retirar', formula: 'Revisiones de 2022 y 2025.', interpretacion: 'Primeros pasos.' }
    ]
  },
  complicaciones: [
    {
      nombre: '¿Hace falta un catéter central?', color: '#2f5d8a',
      definicion: 'El catéter más seguro es el que no se coloca. Muchos se ponen por comodidad o por venas difíciles.',
      epidemiologia: 'En 1,000 pacientes con catéter por tres días, unos 30 tienen una complicación grave.',
      criterios_dx: '<strong>Sí:</strong> vasopresor en aumento o prolongado, diálisis, nutrición parenteral central, fármaco vesicante o ninguna vena posible. <strong>No:</strong> tomar muestras, venas difíciles sin haber probado con ultrasonido, o «por si acaso».',
      tx_medico: 'Buscar una vena periférica con ultrasonido antes de decidir. Es una alternativa eficaz al central cuando las venas son difíciles.',
      complementarios: 'Consentimiento: motivo, riesgos y opciones. En una urgencia vital se anota por qué no se pudo pedir.',
      criterios_tips: 'No colocar un central solo porque nadie encontró vena en el brazo.',
      algoritmo: ['¿Qué va a pasar por la vena?', '¿Cuántos días?', '¿Hay vena con ultrasonido?', 'Elegir el catéter más simple', 'Anotar cuándo se revisa']
    },
    {
      nombre: 'Periférico, línea media, PICC o central', color: '#3d5a73', figura: 'dispositivo',
      definicion: 'La elección sale de dos preguntas: qué va a pasar y por cuántos días.',
      criterios_dx: '<strong>Hasta 5 días, fármaco que tolera la vena:</strong> periférico. <strong>De 6 a 14 días:</strong> periférico con ultrasonido o línea media, antes que PICC. <strong>Más de 14 días:</strong> PICC u otro de larga duración. <strong>Paciente crítico, 14 días o menos:</strong> central no tunelizado, antes que PICC.',
      tx_medico: 'Elegir el menor número de luces y el catéter más delgado que cumpla. Con nutrición parenteral, dejar una luz solo para eso.',
      dx_diferencial: 'El PICC no es más seguro por entrar en el brazo: en el hospital, su riesgo de infección se acerca al de otros centrales, y da trombosis 2 a 3 veces más seguido.',
      criterios_tips: 'No poner PICC para 5 días de antibiótico. Evitarlo si el riñón falla: esas venas pueden hacer falta para una fístula.',
      seguimiento_ambulatorio: 'Si sale con PICC, dejar escrito quién lo cura, cuándo se retira y a quién llamar si hay fiebre.',
      algoritmo: ['¿Lo tolera una vena periférica?', 'Días', '¿Crítico?', '¿Riñón en riesgo?', 'Menos luces']
    },
    {
      nombre: 'Vasopresor por vena periférica', color: '#8c2e3a',
      definicion: 'En el choque no se espera al catéter central para empezar el vasopresor.',
      epidemiologia: 'En 33,060 catéteres periféricos: problemas leves en 2.3 %. Con catéter corto casi no hubo daños graves. Cerca de 60 % ya no necesitó un central.',
      criterios_dx: 'Vena grande, en el pliegue del codo o más arriba, que infunda bien. Uso por poco tiempo y con vigilancia.',
      factores_riesgo: ['Vena de la mano o de la muñeca', 'Infusión de 24 horas o más', 'Paciente que no puede avisar si le duele', 'Catéter que ya funcionaba mal'],
      tx_farmacologico: 'Noradrenalina: problemas leves en 2.6 %. Las dosis están en el tema de vasopresores.',
      tx_medico: 'Revisar la piel seguido: dolor, palidez, frío o hinchazón. Si se sale: detener esa vía y pasar el fármaco a otra vena, sin dejar que caiga la presión. El antídoto local (fentolamina) está en el tema de vasopresores.',
      criterios_uci: 'Dosis que sube, segundo vasopresor o duración que se alarga: ya toca catéter central.',
      criterios_tips: 'No retrasar el vasopresor por el catéter. No dejarlo en la mano toda la noche.',
      algoritmo: ['Choque', 'Vena buena en el brazo', 'Iniciar', 'Revisar la piel', '¿Sube o se alarga? Central']
    },
    {
      nombre: 'Catéter para diálisis', color: '#4b5a8a',
      definicion: 'Es más grueso y necesita mucho flujo. Una vena estrechada hoy puede impedir la fístula de mañana.',
      criterios_dx: 'Primera opción: <strong>yugular interna derecha</strong>. Evitar la subclavia en quien se dializa o es probable que lo haga.',
      epidemiologia: 'En un estudio previo hubo estrechez de la vena en 42 % con subclavia y en 10 % con yugular. Un ensayo actual lo está comprobando con ultrasonido.',
      tx_medico: 'Cuidar las venas de los dos brazos: preguntar a nefrología cuál no se debe puncionar.',
      seguimiento_ambulatorio: 'Si va a seguir en diálisis, planear pronto un acceso de larga duración.',
      criterios_tips: 'No usarlo para fármacos ni muestras, salvo una urgencia. No puncionar el brazo de una fístula.',
      algoritmo: ['Diálisis urgente', 'Yugular derecha', 'Femoral si no se puede', 'Subclavia, al final', 'Plan de acceso definitivo']
    },
    {
      nombre: 'Subclavia o axilar', color: '#3f6b52', figura: 'sitios',
      definicion: 'Es el sitio con menos infección y trombosis. Con ultrasonido se punciona un poco más afuera, en la vena axilar.',
      epidemiologia: 'Frente a la subclavia, la yugular tuvo el doble de infecciones y 3.4 veces más trombosis. Infección o trombosis por 1,000 días: 1.5 en subclavia, 3.6 en yugular y 4.6 en femoral.',
      criterios_dx: 'Preferida en terapia intensiva si quien punciona domina el ultrasonido y no hay contraindicación. <strong>Evitarla:</strong> riesgo alto de sangrado, falla respiratoria grave o riñón en riesgo de diálisis.',
      imagen: 'Ver la vena, la arteria y la pleura a la vez. Buscar un punto donde la vena no quede encima de la arteria.',
      tx_intervencionista: 'Separar el brazo a 90 grados agranda la vena en quien respira solo y ayuda a que la punta no se desvíe. Sin ultrasonido: 1 a 2 cm por debajo de la clavícula, hacia el hueco del esternón y paralelo al piso.',
      pronostico: 'Sin ultrasonido hay cerca de tres veces más neumotórax que en la yugular. Con ultrasonido, la diferencia desaparece.',
      criterios_tips: 'No aprenderla solo ni a ciegas. No intentar el otro lado sin descartar antes un neumotórax.',
      algoritmo: ['¿Sangrado, pulmón o riñón?', 'Ultrasonido', 'Vena lejos de arteria y pleura', 'Brazo separado', 'Aguja siempre visible']
    },
    {
      nombre: 'Yugular interna', color: '#2f6f73',
      definicion: 'Es la más fácil de ver con ultrasonido y se puede comprimir. La derecha baja casi recta a la cava.',
      criterios_dx: 'Buena primera opción si hay riesgo de sangrado, si va a diálisis o si no se domina la subclavia. Preferir el lado derecho.',
      epidemiologia: 'Con ultrasonido, la punción de la carótida baja a cerca de una cuarta parte y se acierta más al primer intento.',
      imagen: 'La vena suele ir por fuera de la carótida, pero puede quedar encima. Mover la cabeza o el transductor hasta separarlas.',
      tx_intervencionista: 'Acostado, con la cabeza de 10 a 30 grados hacia abajo si la tolera. Girar poco el cuello. Sin ultrasonido: en el vértice del triángulo del músculo, a 60 grados, hacia el pezón del mismo lado; la vena aparece antes de 3 cm.',
      dx_diferencial: 'Vena que no se colapsa al presionar: puede tener un trombo. Buscar otro sitio.',
      criterios_tips: 'No atravesar las dos paredes de la vena. No bajar la cabeza si hay presión intracraneal alta o mucha falta de aire.',
      algoritmo: ['Lado derecho', 'Cabeza abajo', 'Vena y carótida separadas', 'Punción con aguja visible', 'Curva o presión']
    },
    {
      nombre: 'Femoral', color: '#8a6a2e',
      definicion: 'Es la opción de la urgencia: no estorba a quien maneja la vía aérea y no toca el pulmón.',
      criterios_dx: 'Reanimación, paciente que no puede acostarse, cuello o tórax no disponibles, o sangrado difícil de controlar.',
      epidemiologia: 'Frente a la femoral, la subclavia tuvo cerca de una cuarta parte de las infecciones y de las trombosis.',
      tx_intervencionista: 'Cabecera elevada: la vena se llena más. Por debajo del pliegue de la ingle, 1 cm por dentro del pulso, a 45 grados. De dentro hacia fuera: vena, arteria y nervio.',
      imagen: 'Ultrasonido siempre: baja la punción de la arteria y el tiempo.',
      clinica: 'Dolor de espalda o de flanco, presión baja o caída de la hemoglobina: buscar hematoma detrás del peritoneo.',
      seguimiento_ambulatorio: 'Si se puso en una urgencia sin esterilidad completa, cambiarlo por otro limpio en cuanto esté estable.',
      criterios_tips: 'No puncionar por arriba del ligamento inguinal: ahí no se puede comprimir.',
      algoritmo: ['Urgencia', 'Cabecera elevada', 'Por dentro del pulso', 'Ultrasonido', 'Plan para retirarlo']
    },
    {
      nombre: 'Plaquetas y coagulación antes de puncionar', color: '#8c3a4a',
      definicion: 'El sangrado grave es raro. Lo que más protege es el ultrasonido y una mano con experiencia.',
      epidemiologia: 'Con 10,000 a 50,000 plaquetas, sangrado de grado 2 a 4: 4.8 % con transfusión y 11.9 % sin ella. Los graves fueron 2.1 y 4.9 %.',
      criterios_dx: '<strong>Más de 50,000:</strong> seguir. <strong>De 10,000 a 50,000:</strong> transfundir una unidad si no retrasa una urgencia. <strong>Menos de 10,000:</strong> transfundir.',
      laboratorio: 'Biometría reciente. Un INR mayor de 1.5 no aumentó el sangrado en críticos con plaquetas bajas.',
      tx_farmacologico: 'Plaquetas: una unidad justo antes. Plasma: no darlo solo para mejorar el INR.',
      factores_riesgo: ['Sangrado activo en otro sitio', 'Varios intentos', 'Punción de la arteria', 'Catéter grueso', 'Técnica sin ultrasonido'],
      dx_diferencial: 'No todos coinciden: un hospital sueco bajó el corte a 10,000 en 2023 y no vio más sangrado grave. Seguir el protocolo del hospital.',
      tx_medico: 'Con riesgo alto: sitio que se pueda comprimir, catéter delgado y la persona con más experiencia.',
      criterios_tips: 'No retrasar un acceso vital por esperar plaquetas: pasarlas al mismo tiempo.',
      algoritmo: ['Plaquetas', '¿Sangra ya?', '¿Urge?', 'Una unidad si hace falta', 'Ultrasonido y pocos intentos']
    },
    {
      nombre: 'Esterilidad y lista de verificación', color: '#5a6b2f',
      definicion: 'La mayor parte de estas infecciones se puede prevenir. Se gana o se pierde antes de puncionar.',
      criterios_dx: 'Lista leída en voz alta por otra persona. <strong>Quien observa puede detener el procedimiento</strong> si se rompe la técnica.',
      tx_farmacologico: 'Clorhexidina al 2 % con alcohol en la piel, y <strong>dejarla secar</strong>. En un ensayo, la infección bajó de 1.77 a 0.28 por 1,000 días frente a yodo con alcohol. Alergia: yodo con alcohol. Sin antibiótico preventivo.',
      tx_intervencionista: 'Lavado de manos. Gorro, cubrebocas, bata y guantes estériles. Campo que cubra todo el cuerpo. Funda y gel estériles para el ultrasonido.',
      complementarios: 'Un carro o equipo con todo adentro evita salir a buscar material a medio procedimiento.',
      criterios_tips: 'No usar guantes en lugar del lavado de manos. No puncionar con la piel todavía mojada.',
      algoritmo: ['Lista y observador', 'Manos', 'Clorhexidina y secar', 'Barrera completa', 'Funda estéril', 'Puncionar']
    },
    {
      nombre: 'Ultrasonido: los seis pasos', color: '#3a5f8a', figura: 'ultrasonido',
      definicion: 'Marcar la piel y luego puncionar a ciegas no es usar ultrasonido. La aguja se sigue en tiempo real.',
      criterios_dx: '<strong>1.</strong> Ver vena y arteria. <strong>2.</strong> Comprimir: la vena se colapsa. <strong>3.</strong> Preparar todo estéril. <strong>4.</strong> Puncionar viendo la punta. <strong>5.</strong> Ver la guía dentro de la vena. <strong>6.</strong> Ver el catéter dentro de la vena.',
      imagen: '<strong>Eje corto:</strong> vena y arteria en círculo; más fácil para empezar, pero solo se ve un punto de la aguja. <strong>Eje largo:</strong> se ve toda la aguja, pero puede perderse la arteria. Ninguno demostró ser siempre mejor.',
      dx_diferencial: 'El punto brillante en eje corto puede ser el cuerpo de la aguja, no la punta. Mover el transductor hasta que desaparezca: ahí termina la punta.',
      epidemiologia: 'Frente a la técnica a ciegas: punción de arteria 1.4 contra 6.9 %, y neumotórax 0.2 contra 1.0 %.',
      tx_medico: 'Practicar primero en simulador y luego con supervisión. Cuenta más que alguien evalúe la técnica que llegar a un número de catéteres.',
      criterios_tips: 'No avanzar si no ves la punta. No «buscar» la aguja con movimientos rápidos.',
      algoritmo: ['Ver', 'Comprimir', 'Esterilizar', 'Puncionar', 'Confirmar la guía', 'Confirmar el catéter']
    },
    {
      nombre: 'Colocación paso a paso', color: '#5a4b7a',
      definicion: 'Técnica de Seldinger: aguja, guía, dilatador y catéter. La guía es el riel de todo lo demás.',
      criterios_dx: 'Antes de dilatar, dos datos: <strong>la guía se ve dentro de la vena</strong> y la presión o la curva es venosa.',
      tx_medico: 'Anestesia local en la piel y en el trayecto. Monitor puesto y a la vista. Todas las luces lavadas antes de empezar.',
      tx_intervencionista: 'Avanzar la aguja aspirando. Con buen retorno, soltar la jeringa y tapar el cono. Pasar la guía sin fuerza y ver el monitor. Retirar la aguja. Pequeño corte en la piel. Dilatar solo la piel y el tejido, sin meterlo completo. Pasar el catéter <strong>sin soltar nunca la guía</strong>. Retirar la guía y mostrarla. Aspirar y lavar cada luz. Fijar y cubrir.',
      clinica: 'La guía no pasa: no empujar. Suele estar contra la pared o fuera de la vena. Volver a mirar con ultrasonido.',
      complementarios: 'Medir antes cuánto introducir: del punto de punción al ángulo del esternón.',
      seguimiento_ambulatorio: 'Nota: hora, sitio, ultrasonido, intentos, centímetros en la piel, guía retirada completa y confirmación de la punta.',
      criterios_tips: 'No más de dos o tres intentos: cambiar de persona o de sitio.',
      algoritmo: ['Aguja aspirando', 'Guía sin fuerza', 'Ver la guía en la vena', 'Dilatar poco', 'Catéter', 'Guía afuera y contada', 'Lavar y fijar']
    },
    {
      nombre: 'Confirmar la vena y la punta', color: '#2d6b6b', figura: 'punta',
      definicion: 'Son dos preguntas distintas: si está en una vena y si la punta quedó donde debe.',
      criterios_dx: '<strong>Vena:</strong> ultrasonido, presión o curva. La sangre oscura que no pulsa puede ser arterial en un paciente con choque o poco oxígeno. <strong>Punta:</strong> parte baja de la cava superior, donde se une a la aurícula derecha.',
      imagen: 'El ultrasonido tarda unos 6 minutos y la radiografía, 45. Si el ultrasonido ve la punta mal puesta, casi seguro lo está; si la ve bien, puede equivocarse. Por eso la radiografía todavía no se reemplaza de rutina.',
      complementarios: 'Prueba de burbujas: solución salina agitada por el catéter. Si aparece pronto en la aurícula derecha, la punta está bien. Requiere práctica.',
      dx_diferencial: 'Punta hacia el cuello, hacia el otro brazo o en la aurícula. Desde la subclavia derecha se desvía más (13.8 %) que desde la izquierda (4.5 %).',
      tx_medico: 'En una urgencia, usarlo en cuanto se confirme que está en la vena. La punta se revisa después.',
      criterios_tips: 'No pasar vasopresor ni nutrición por un catéter dudoso.',
      algoritmo: ['¿Vena? Curva o ultrasonido', '¿Pulmón se desliza?', '¿Punta?', 'Radiografía', 'Anotar y usar']
    },
    {
      nombre: 'Punción o catéter en la arteria', color: '#9c2f2f', figura: 'arteria',
      definicion: 'Con la aguja suele resolverse comprimiendo. Con el dilatador o el catéter, sacarlo puede matar.',
      epidemiologia: 'Punción de la arteria: 1.6 %. Catéter dentro de la arteria: 0.3 %. Sacarlo y comprimir se complicó en 47 a 94 % de los casos publicados; el tratamiento por dentro del vaso, en 5 %.',
      clinica: 'Sangre que sube por el equipo, luces que se llenan con pulso, hematoma que crece, voz ronca o déficit neurológico.',
      criterios_dx: 'Curva arterial o gasometría arterial. La angiotomografía muestra por dónde entró.',
      laboratorio: 'Hemoglobina, grupo y pruebas cruzadas. Comparar la gasometría con otra de una arteria conocida.',
      tx_medico: '<strong>Aguja:</strong> retirar y comprimir. <strong>Dilatador o catéter:</strong> dejarlo puesto, no usarlo y llamar.',
      tx_intervencionista: 'Cirugía vascular o radiología intervencionista: cierre por dentro del vaso o reparación abierta.',
      tx_farmacologico: 'Anticoagulante mientras se espera: no hay acuerdo. Lo decide el equipo vascular.',
      criterios_uci: 'Hematoma del cuello que crece: asegurar pronto la vía aérea.',
      criterios_tips: 'No confiar en el color de la sangre. No sacar el catéter «para ver si sangra».',
      algoritmo: ['¿Aguja o catéter?', 'Aguja: comprimir', 'Catéter: dejarlo', 'Angiotomografía', 'Equipo vascular']
    },
    {
      nombre: 'Neumotórax y hemotórax', color: '#b04a2f',
      definicion: 'Aire o sangre en la pleura por una aguja que pasó de más. Puede aparecer horas después.',
      epidemiologia: 'Neumotórax: 0.4 % en general; 0.2 % con ultrasonido y 1 % a ciegas.',
      clinica: 'Falta de aire, dolor, saturación que baja o presiones altas en el ventilador. Presión baja: a tensión o sangrado.',
      criterios_dx: 'Ultrasonido: el pulmón no se desliza. Ve más que la radiografía con el paciente acostado. Líquido nuevo del lado puncionado: hemotórax.',
      laboratorio: 'Hemotórax: hemoglobina seriada, grupo y pruebas cruzadas.',
      tx_medico: 'Pequeño y sin síntomas: vigilar y repetir la imagen.',
      tx_intervencionista: '<strong>Con síntomas o grande (más de 30 %):</strong> drenar. <strong>A tensión:</strong> descomprimir ya. <strong>Hemotórax:</strong> dejar el catéter, drenar y llamar a cirugía.',
      criterios_uci: 'Con ventilador, un neumotórax pequeño puede volverse a tensión.',
      criterios_tips: 'No esperar la radiografía si hay choque.',
      algoritmo: ['Ultrasonido antes y después', '¿Síntomas?', '¿A tensión? Descomprimir', 'Drenar o vigilar']
    },
    {
      nombre: 'Guía perdida, arritmia y taponamiento', color: '#7a2f3d',
      definicion: 'Tres problemas de la guía o de la punta en el corazón. Dos se previenen con solo no soltar la guía y no meterla de más.',
      clinica: '<strong>Guía perdida:</strong> puede no dar síntomas. <strong>Arritmia:</strong> latidos extra en el monitor al avanzar. <strong>Taponamiento:</strong> presión baja, venas del cuello llenas y pulso rápido, minutos o días después.',
      criterios_dx: 'Si la guía no aparece completa en el campo: radiografía de inmediato. Si cae la presión con el catéter puesto: ultrasonido del corazón.',
      pronostico: 'El taponamiento es muy raro, pero murieron de 30 a 100 % en las series.',
      tx_medico: 'Arritmia: retirar unos centímetros la guía o el catéter; casi siempre cede. Taponamiento: dejar de infundir por el catéter y pedir ayuda.',
      tx_intervencionista: 'Guía dentro: extraerla por radiología intervencionista o cirugía vascular. Taponamiento: drenar el pericardio.',
      complementarios: 'La punta por arriba de la carina en la radiografía reduce el riesgo de perforar el corazón.',
      criterios_tips: 'No soltar la guía. No dejar la punta dentro de la aurícula.',
      algoritmo: ['Guía contada', '¿Latidos extra? Retirar un poco', '¿Presión baja? Ultrasonido', 'Llamar']
    },
    {
      nombre: 'Embolia aérea', color: '#6b4a6e',
      definicion: 'El aire entra por un orificio o una conexión abierta cuando la presión en la vena es menor que afuera. Pasa más al retirar que al colocar.',
      epidemiologia: 'No se conoce la frecuencia: la mayoría no da síntomas.',
      factores_riesgo: ['Paciente sentado o con la cabeza elevada', 'Deshidratación', 'Inspiración profunda al retirar', 'Catéter de muchos días: deja un trayecto', 'Conexión suelta'],
      clinica: 'Falta de aire súbita, presión baja o saturación que cae. Confusión o debilidad de un lado: el aire pasó a las arterias.',
      criterios_dx: 'Es clínico: síntomas súbitos justo al retirar, desconectar o cambiar una línea.',
      tx_medico: 'Tapar el orificio o cerrar la conexión. Cabeza abajo y oxígeno al 100 %. Aspirar por el catéter si sigue puesto.',
      tx_intervencionista: 'Cámara hiperbárica si hay déficit neurológico y está disponible.',
      criterios_tips: 'No retirar un catéter con el paciente sentado. No dejar luces sin pinza ni tapón.',
      algoritmo: ['Síntomas súbitos', 'Cerrar la entrada', 'Cabeza abajo', 'Oxígeno al 100 %', 'Aspirar', 'Terapia intensiva']
    },
    {
      nombre: 'Cuidado diario del catéter', color: '#5f6b3a',
      definicion: 'Después de unos 14 días, los gérmenes entran más por las conexiones que por la piel. El cuidado diario cuenta tanto como la colocación.',
      criterios_dx: 'Cada día, en el pase: <strong>¿todavía lo necesita?</strong> Si nadie sabe por qué está, se retira.',
      tx_medico: '<strong>Apósito transparente:</strong> cambiar cada 7 días. <strong>Gasa:</strong> cada 2 días. Antes si está sucio, mojado o despegado. <strong>Conexiones:</strong> frotar con alcohol o clorhexidina al menos 5 segundos antes de cada uso.',
      complementarios: 'Equipos de infusión: hasta cada 7 días. Los de sangre y lípidos se cambian antes.',
      tx_farmacologico: 'Apósito con clorhexidina y baño diario con clorhexidina en terapia intensiva. Sin antibiótico preventivo ni pomada de antibiótico en el sitio.',
      criterios_tips: 'No cambiar el catéter por rutina, «porque ya lleva 7 días». No pedir hemocultivos de vigilancia sin síntomas.',
      algoritmo: ['¿Lo necesita?', 'Sitio y apósito', 'Frotar conexiones', 'Menos entradas', 'Fecha de retiro']
    },
    {
      nombre: 'Infección del catéter', color: '#a0622d',
      definicion: 'Bacterias que llegan a la sangre desde el catéter. El sitio puede verse normal.',
      epidemiologia: 'Cerca de 4.8 por 1,000 días de catéter. El germen más común es el estafilococo coagulasa negativo.',
      clinica: 'Fiebre o escalofrío, sobre todo al infundir, sin otro foco. Enrojecimiento, dolor o pus en el sitio.',
      criterios_dx: 'El mismo germen en la sangre del catéter y en la periférica, y la del catéter crece <strong>2 horas o más antes</strong>. Con S. aureus o Candida, ese tiempo no sirve para decidir.',
      laboratorio: 'Hemocultivo del catéter, de cada luz, y otro de vena periférica. Al mismo tiempo, con el mismo volumen y antes del antibiótico. No cultivar la piel.',
      tx_medico: '<strong>Retirar</strong> con sepsis, S. aureus, Candida, infección del túnel o cultivos positivos a las 72 horas de tratamiento. <strong>Gramnegativos:</strong> en 48 a 72 horas. <strong>Coagulasa negativo:</strong> se puede intentar conservar si está estable y no hay otra vena.',
      tx_farmacologico: 'Antibiótico tras los cultivos, según la gravedad y los gérmenes del hospital: vancomicina, más cobertura de gramnegativos si está grave. En el neutropénico, la vancomicina no es de rutina. <strong>Duración desde el primer cultivo negativo:</strong> 7 días o más; S. aureus y Candida, 14 o más.',
      complementarios: 'S. aureus: buscar endocarditis. Candida: fondo de ojo. La calculadora de retirar o conservar está en el tema de infecciones en el neutropénico.',
      criterios_tips: 'No cambiarlo sobre una guía. No retirar por fiebre sola en un paciente estable con otro foco claro.',
      algoritmo: ['Fiebre sin foco', 'Cultivos pareados', 'Antibiótico', '¿Grave o germen de riesgo? Retirar', 'Cultivos de control']
    },
    {
      nombre: 'Trombosis del catéter', color: '#8a3d5a',
      definicion: 'Trombo en la vena donde está el catéter. Hasta la mitad no da síntomas.',
      factores_riesgo: ['PICC', 'Cáncer avanzado o quimioterapia', 'Catéter grueso o de varias luces', 'Punta mal colocada', 'Varios intentos', 'Infección'],
      clinica: 'Brazo o cuello hinchado, venas visibles en el tórax, color azulado. A veces lo único es que el catéter ya no aspira.',
      criterios_dx: 'Ultrasonido Doppler. Si es negativo y la sospecha sigue: dímero D. Si sale alto, repetir el Doppler.',
      laboratorio: 'El dímero D normal ayuda a descartar. Alto no confirma: también sube con cáncer o infección.',
      tx_farmacologico: 'Heparina de bajo peso molecular. Los anticoagulantes directos son alternativa. <strong>Mínimo 3 meses, o mientras siga el catéter</strong>, lo que dure más.',
      tx_medico: 'Si funciona, está bien puesto y hace falta, <strong>se queda</strong>.',
      dx_diferencial: 'Catéter que no aspira sin hinchazón: revisar pinzas, dobleces y posición; pedir que levante el brazo o tosa.',
      tx_intervencionista: 'Trombólisis solo si hay síntomas graves, menos de 14 días y poco riesgo de sangrar.',
      criterios_uci: 'Retirar si no se puede anticoagular, si el trombo avanza con tratamiento, si hay infección o si ya no se usa.',
      pronostico: 'Embolia pulmonar en 3 a 12 % de las trombosis del brazo: menos que en las de pierna.',
      criterios_tips: 'No retirar un catéter útil solo por el trombo.',
      algoritmo: ['Doppler', '¿Puede anticoagularse?', '¿Se necesita el catéter?', 'Conservar o retirar', '3 meses o más']
    },
    {
      nombre: 'Retirar el catéter', color: '#6a5a3a',
      definicion: 'Parece trivial, pero es cuando más entra aire. Se prepara como un procedimiento.',
      criterios_dx: 'Se retira cuando ya no hay indicación, el mismo día. Antes, confirmar que hay otra vena si la necesita.',
      tx_medico: 'Acostado, con la cabeza hacia abajo si lo tolera. Cerrar todas las luces. Plaquetas bajas: comprimir más tiempo. Retirar mientras puja con la boca cerrada o al sacar el aire. Comprimir. <strong>Apósito que no deje pasar aire.</strong> Acostado 30 minutos.',
      complementarios: 'Mirar el catéter: debe salir completo. Punta a cultivo solo si se sospecha infección.',
      dx_diferencial: 'Si no sale: no jalar con fuerza. Puede haber un nudo, una sutura o un trayecto pegado. Radiografía y ayuda.',
      criterios_uci: 'Falta de aire en los minutos siguientes: tratar como embolia aérea.',
      pronostico: 'La evidencia de cada medida es escasa: se apoya en casos y en sentido común.',
      criterios_tips: 'No retirarlo con el paciente sentado. Los tunelizados y los puertos no se jalan en la cama.',
      algoritmo: ['¿Ya no hace falta?', 'Acostado', 'Luces cerradas', 'Pujar y retirar', 'Comprimir', 'Apósito sellado', '30 minutos']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El catéter se revisa todos los días hasta que se retira. Esto es lo que se deja indicado.',
    parametros: [
      'Primeras horas: falta de aire, dolor, presión y hematoma en el sitio',
      'Confirmación de la punta escrita antes de pasar vasopresor o nutrición',
      'Cada día: ¿todavía lo necesita? Respuesta escrita en la nota',
      'Sitio: enrojecimiento, pus, dolor y apósito seco y pegado',
      'Brazo y cuello: hinchazón o venas visibles',
      'Cada luz: aspira y pasa sin resistencia',
      'Al retirar: hora, catéter completo y 30 minutos acostado'
    ],
    criterios_uci_general: 'Presión baja, falta de aire súbita, hematoma del cuello que crece, fiebre con escalofrío al infundir o debilidad de un lado del cuerpo.',
    criterios_tips_general: 'No cambiarlo por rutina. No dejarlo «por si acaso». No sacar un catéter que quedó en una arteria.',
    criterios_trasplante_general: 'Pedir ayuda después de dos o tres intentos, si la vena tiene un trombo, si el paciente sangra o si solo queda una vena posible.',
    prevencion: '<strong>Ultrasonido en tiempo real:</strong> menos arterias y menos neumotórax. <strong>Clorhexidina con alcohol y barrera completa:</strong> menos infección. <strong>Guía a la vista y contada:</strong> cero guías olvidadas. <strong>Retiro temprano:</strong> la medida más simple.'
  }
};

export const compCites = {
  '¿Hace falta un catéter central?': { epidemiologia: [8], criterios_dx: [3, 10, 18], tx_medico: [5] },
  'Periférico, línea media, PICC o central': { criterios_dx: [10], tx_medico: [2], dx_diferencial: [3, 15], criterios_tips: [10] },
  'Vasopresor por vena periférica': { epidemiologia: [16], criterios_dx: [16, 17], factores_riesgo: [17], tx_farmacologico: [16] },
  'Catéter para diálisis': { criterios_dx: [3, 22], epidemiologia: [22] },
  'Subclavia o axilar': { definicion: [7, 21], epidemiologia: [1, 6], criterios_dx: [1, 3], imagen: [21], tx_intervencionista: [1, 2, 21], pronostico: [1] },
  'Yugular interna': { criterios_dx: [2, 22], epidemiologia: [1], imagen: [4], tx_intervencionista: [1, 2], dx_diferencial: [4] },
  'Femoral': { criterios_dx: [2, 3], epidemiologia: [1], tx_intervencionista: [1, 2, 4], imagen: [5] },
  'Plaquetas y coagulación antes de puncionar': { definicion: [12], epidemiologia: [11], criterios_dx: [11, 13], laboratorio: [12], tx_farmacologico: [11, 12], factores_riesgo: [12], dx_diferencial: [13] },
  'Esterilidad y lista de verificación': { definicion: [14], criterios_dx: [3], tx_farmacologico: [3, 9, 14], tx_intervencionista: [3, 5], complementarios: [3], criterios_tips: [3] },
  'Ultrasonido: los seis pasos': { definicion: [5], criterios_dx: [4], imagen: [4, 21], dx_diferencial: [4, 21], epidemiologia: [8], tx_medico: [5], criterios_tips: [4] },
  'Colocación paso a paso': { criterios_dx: [1, 5, 20], complementarios: [2] },
  'Confirmar la vena y la punta': { criterios_dx: [2, 20], imagen: [1, 19], complementarios: [5], dx_diferencial: [2] },
  'Punción o catéter en la arteria': { epidemiologia: [2, 8], clinica: [2, 20], criterios_dx: [2, 20], laboratorio: [20], tx_medico: [2, 20], tx_intervencionista: [2, 20], tx_farmacologico: [2], criterios_tips: [2, 20] },
  'Neumotórax y hemotórax': { epidemiologia: [8], criterios_dx: [2, 5], laboratorio: [2], tx_intervencionista: [2] },
  'Guía perdida, arritmia y taponamiento': { criterios_dx: [2], pronostico: [2], tx_intervencionista: [2], complementarios: [2] },
  'Embolia aérea': { definicion: [18], epidemiologia: [18], factores_riesgo: [18], clinica: [18], criterios_dx: [18], tx_medico: [18], tx_intervencionista: [18] },
  'Cuidado diario del catéter': { definicion: [14], criterios_dx: [3, 14], tx_medico: [3, 14], complementarios: [3], tx_farmacologico: [3, 14], criterios_tips: [3, 14] },
  'Infección del catéter': { epidemiologia: [8, 14], clinica: [14], criterios_dx: [14], laboratorio: [14], tx_medico: [14], tx_farmacologico: [2, 14], criterios_tips: [14] },
  'Trombosis del catéter': { definicion: [15], factores_riesgo: [15], clinica: [2, 15], criterios_dx: [15], laboratorio: [15], tx_farmacologico: [2, 15], tx_medico: [2, 15], tx_intervencionista: [15], criterios_uci: [15], pronostico: [15] },
  'Retirar el catéter': { definicion: [18], criterios_dx: [3], tx_medico: [18], dx_diferencial: [18], pronostico: [18] }
};

export const estigmasTitulo = 'Lo que te dicen en la guardia';
export const estigmas = [
  { s: '«No le encuentran vena; ponle un central»', p: 'Falta buscar con ultrasonido', desc: 'Vena periférica guiada antes de decidir.' },
  { s: '«La sangre salió oscura, seguro es vena»', p: 'El color engaña', desc: 'Ver la guía en la vena o medir la presión antes de dilatar.' },
  { s: '«Quedó en la carótida; ya lo saco y comprimo»', p: 'Catéter en la arteria', desc: 'No sacarlo. Angiotomografía y equipo vascular.' },
  { s: '«Está hipotenso; en cuanto ponga el central inicio la noradrenalina»', p: 'Vasopresor retrasado', desc: 'Empezar por una buena vena del brazo.' },
  { s: '«Ya lleva 7 días, hay que cambiarlo»', p: 'Cambio por rutina', desc: 'No reduce infecciones. Preguntar si aún hace falta.' },
  { s: '«Le quité el catéter sentado y se puso mal»', p: 'Embolia aérea', desc: 'Tapar, cabeza abajo y oxígeno al 100 %.' }
];

export const escalaRefs = {
  '¿Qué acceso venoso necesita? (calculadora disponible)': [10, 16, 17],
  '¿En qué vena lo coloco? (calculadora disponible)': [1, 3, 6, 7, 22],
  'Plaquetas antes del catéter central (calculadora disponible)': [11, 12, 13],
  'Hemocultivos pareados (calculadora disponible)': [14],
  'Algo salió mal (calculadora disponible)': [2, 18, 20]
};
export const escalaCalc = {
  '¿Qué acceso venoso necesita? (calculadora disponible)': 'cvcDispositivo',
  '¿En qué vena lo coloco? (calculadora disponible)': 'cvcSitio',
  'Plaquetas antes del catéter central (calculadora disponible)': 'cvcPlaquetas',
  'Hemocultivos pareados (calculadora disponible)': 'cvcTiempo',
  'Algo salió mal (calculadora disponible)': 'cvcProblema'
};
export const compGroups = [
  { title: '¿Hace falta y cuál?', items: ['¿Hace falta un catéter central?', 'Periférico, línea media, PICC o central', 'Vasopresor por vena periférica', 'Catéter para diálisis'] },
  { title: '¿En qué vena?', items: ['Subclavia o axilar', 'Yugular interna', 'Femoral'] },
  { title: 'Cómo colocarlo', items: ['Plaquetas y coagulación antes de puncionar', 'Esterilidad y lista de verificación', 'Ultrasonido: los seis pasos', 'Colocación paso a paso', 'Confirmar la vena y la punta'] },
  { title: 'Algo salió mal', items: ['Punción o catéter en la arteria', 'Neumotórax y hemotórax', 'Guía perdida, arritmia y taponamiento', 'Embolia aérea'] },
  { title: 'Los días siguientes', items: ['Cuidado diario del catéter', 'Infección del catéter', 'Trombosis del catéter', 'Retirar el catéter'] }
];

export const complicacionesIntro = 'Veinte fichas en cinco grupos. Si solo hay tiempo para tres: ultrasonido, catéter en la arteria y retirar el catéter.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué buscar',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Además',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos y productos',
  tx_intervencionista: 'Técnica',
  criterios_uci: 'Señales de alarma',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  seguimiento_ambulatorio: 'Después',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};
export const diagnosticoIntro = 'Antes de abrir el equipo: si de verdad hace falta, qué vena conviene y cómo se confirma que quedó bien.';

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
  root: { title: '¿Lo tolera una vena del brazo?', color: '#2f5d8a', target: 'definicion' },
  branches: [
    { title: 'Sí', sub: 'Periférico con ultrasonido', color: '#3f6b52', target: 'clasificacion', leaves: [
      { title: 'De 6 a 14 días', sub: 'Línea media', color: '#5a6b2f', target: 'clasificacion' },
      { title: 'Choque', sub: 'Vasopresor sin esperar', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'No', sub: 'Central: elegir la vena', color: '#3d5a73', target: 'clasificacion', leaves: [
      { title: 'Subclavia o axilar', sub: 'Menos infección', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Yugular derecha', sub: 'Diálisis o sangrado', color: '#2f6f73', target: 'complicaciones' }
    ] },
    { title: 'Ya lo tiene', sub: 'Revisar cada día', color: '#8a6a2e', target: 'seguimiento', leaves: [
      { title: 'Fiebre', sub: 'Cultivos pareados', color: '#a0622d', target: 'diagnostico' },
      { title: 'Ya no se usa', sub: 'Retirar hoy, acostado', color: '#6a5a3a', target: 'seguimiento' }
    ] }
  ]
};

export const diagCites = { clinica: [3, 10], laboratorio: [11, 12, 14], no_invasivos: [4, 5, 14, 20], imagen: [1, 2, 4, 5] };
export const clasificacionCite = [2, 10];
export const seguimientoCite = [3, 14, 18];
export const figurasDefinicion = ['punta'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const col = (x, y, w, h, c, titulo, sub, xs, paso = 25) => `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + w / 2}" y="${y + 27}" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${titulo}</text>
      ${sub ? `<text x="${x + w / 2}" y="${y + 50}" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">${sub}</text>` : ''}
      ${xs.map((q, i) => `<text x="${x + w / 2}" y="${y + (sub ? 80 : 58) + i * paso}" font-size="15" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`;
const pie = (y, t, fuerte = true) => `<text x="240" y="${y}" font-size="14.5" ${fuerte ? 'font-weight="700" fill="var(--ink)"' : 'fill="var(--ink-dim)"'} text-anchor="middle">${t}</text>`;
const rot = (x, y, t, anchor = 'start', fuerte = false) => `<text x="${x}" y="${y}" font-size="15" ${fuerte ? 'font-weight="700" ' : ''}fill="var(--ink)" text-anchor="${anchor}">${t}</text>`;
const fila = (y, c, dias, que) => `
      <rect x="6" y="${y}" width="468" height="46" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="22" y="${y + 29}" font-size="15" fill="var(--ink)">${dias}</text>
      <text x="458" y="${y + 29}" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="end">${que}</text>`;
export const figuras = {
  'dispositivo': {
    titulo: 'Qué catéter según los días',
    fuente: 'Consenso MAGIC 2015 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="cvc-d-t cvc-d-d">
      <title id="cvc-d-t">Qué catéter según los días</title>
      <desc id="cvc-d-d">Si la vena tolera el fármaco: hasta 5 días, periférico; de 6 a 14 días, periférico con ultrasonido o línea media; más de 14 días, PICC. Si daña la vena y el paciente está crítico con 14 días o menos, catéter central no tunelizado.</desc>
      ${fila(8, VERDE, 'Hasta 5 días', 'Periférico')}
      ${fila(62, VERDE, '6 a 14 días', 'Con ultrasonido o línea media')}
      ${fila(116, AZUL, 'Más de 14 días', 'PICC u otro de larga duración')}
      ${fila(170, ROJO, 'Crítico, hasta 14 días', 'Central no tunelizado')}
      ${pie(240, 'Menos luces y el más delgado que cumpla')}
    </svg>`
  },
  'sitios': {
    titulo: 'Tres venas, tres riesgos',
    fuente: 'Guía polaca 2026, SHEA 2022 y ensayo 3SITES 2015 (dibujo propio).',
    html: `<svg viewBox="0 0 480 284" role="img" aria-labelledby="cvc-s-t cvc-s-d">
      <title id="cvc-s-t">Tres venas, tres riesgos</title>
      <desc id="cvc-s-d">Infección o trombosis por 1,000 días de catéter: subclavia 1.5, yugular 3.6 y femoral 4.6. La subclavia no se comprime y se evita en diálisis. La yugular se comprime y es la opción para diálisis. La femoral se usa en urgencias y no toca el pulmón.</desc>
      ${col(6, 8, 148, 214, VERDE, 'Subclavia', '1.5', ['Menos infección', 'No se comprime', 'Evitar si hay', 'riesgo de diálisis', 'Pide práctica'], 27)}
      ${col(166, 8, 148, 214, AZUL, 'Yugular', '3.6', ['Fácil de ver', 'Se comprime', 'Diálisis:', 'lado derecho', 'Cabeza abajo'], 27)}
      ${col(326, 8, 148, 214, AMBAR, 'Femoral', '4.6', ['Urgencias', 'Se comprime', 'No toca pulmón', 'Más infección', 'Retirar pronto'], 27)}
      ${pie(248, 'Número: infección o trombosis', false)}
      ${pie(270, 'por 1,000 días de catéter', false)}
    </svg>`
  },
  'ultrasonido': {
    titulo: 'Vena o arteria: presiona y mira',
    fuente: 'Revisión de técnica con ultrasonido 2017 (dibujo propio).',
    html: `<svg viewBox="0 0 480 270" role="img" aria-labelledby="cvc-u-t cvc-u-d">
      <title id="cvc-u-t">Vena o arteria: presiona y mira</title>
      <desc id="cvc-u-d">Dos cuadros de ultrasonido en eje corto. Sin presionar, la vena se ve grande y ovalada junto a la arteria redonda. Al presionar con el transductor, la vena se aplana y la arteria sigue redonda. Si la vena no se aplana, puede tener un trombo.</desc>
      <rect x="6" y="34" width="226" height="164" rx="10" fill="var(--ink-dim)" fill-opacity=".12" stroke="var(--ink-dim)" stroke-width="1.8"/>
      <rect x="248" y="34" width="226" height="164" rx="10" fill="var(--ink-dim)" fill-opacity=".12" stroke="var(--ink-dim)" stroke-width="1.8"/>
      ${rot(119, 24, 'Sin presionar', 'middle', true)}
      ${rot(361, 24, 'Al presionar', 'middle', true)}
      <ellipse cx="76" cy="100" rx="46" ry="32" fill="${AZUL}" fill-opacity=".45" stroke="${AZUL}" stroke-width="3"/>
      <circle cx="176" cy="116" r="25" fill="${ROJO}" fill-opacity=".40" stroke="${ROJO}" stroke-width="5"/>
      <ellipse cx="318" cy="112" rx="46" ry="4" fill="${AZUL}" fill-opacity=".6" stroke="${AZUL}" stroke-width="3"/>
      <circle cx="420" cy="116" r="25" fill="${ROJO}" fill-opacity=".40" stroke="${ROJO}" stroke-width="5"/>
      <path d="M318 48 L318 86 M310 76 L318 88 L326 76" stroke="var(--ink)" stroke-width="3" fill="none"/>
      ${rot(76, 168, 'Vena', 'middle')}
      ${rot(176, 168, 'Arteria', 'middle')}
      ${rot(318, 150, 'La vena', 'middle')}
      ${rot(318, 170, 'se aplana', 'middle')}
      ${rot(420, 168, 'Sigue igual', 'middle')}
      ${pie(224, 'Vena que no se aplana: puede tener un trombo')}
      ${pie(248, 'Con sistólica menor de 60, la arteria también cede', false)}
    </svg>`
  },
  'punta': {
    titulo: 'Dónde debe quedar la punta',
    fuente: 'Revisión de acceso venoso central 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 342" role="img" aria-labelledby="cvc-p-t cvc-p-d">
      <title id="cvc-p-t">Dónde debe quedar la punta</title>
      <desc id="cvc-p-d">Venas del cuello y del tórax vistas de frente. El catéter entra por la yugular interna derecha y baja casi recto. La punta debe quedar en la parte baja de la vena cava superior, junto a la entrada de la aurícula derecha, y no dentro de la aurícula.</desc>
      <path d="M186 12 L186 100" stroke="${AZUL}" stroke-width="22" stroke-opacity=".40" fill="none"/>
      <path d="M322 12 Q322 70 300 92" stroke="${AZUL}" stroke-width="20" stroke-opacity=".40" fill="none"/>
      <path d="M92 104 Q140 92 186 104" stroke="${AZUL}" stroke-width="20" stroke-opacity=".40" fill="none"/>
      <path d="M392 88 Q330 78 292 98 Q240 116 197 128" stroke="${AZUL}" stroke-width="22" stroke-opacity=".40" fill="none"/>
      <path d="M194 96 L200 226" stroke="${AZUL}" stroke-width="30" stroke-opacity=".40" fill="none"/>
      <path d="M176 226 Q150 262 178 296 Q222 316 256 288 Q274 252 228 226 Z" fill="${ROJO}" fill-opacity=".22" stroke="${ROJO}" stroke-width="2.5"/>
      <path d="M168 4 L186 30 L190 110 L199 214" stroke="var(--ink)" stroke-width="4" fill="none"/>
      <circle cx="199" cy="216" r="8" fill="${VERDE}"/>
      ${rot(6, 24, 'Yugular derecha', 'start', true)}
      <path d="M126 20 L166 20" stroke="var(--ink-dim)" stroke-width="1.2"/>
      ${rot(6, 90, 'Subclavia')}
      ${rot(6, 172, 'Cava superior')}
      <path d="M106 167 L180 167" stroke="var(--ink-dim)" stroke-width="1.2"/>
      ${rot(300, 192, 'La punta va aquí', 'start', true)}
      <path d="M296 190 L210 213" stroke="${VERDE}" stroke-width="2"/>
      ${rot(300, 214, 'unión de la cava')}
      ${rot(300, 233, 'con la aurícula')}
      ${rot(300, 276, 'Aurícula derecha:')}
      ${rot(300, 295, 'no entrar')}
      <path d="M296 272 L262 270" stroke="var(--ink-dim)" stroke-width="1.2"/>
      ${pie(332, 'Medir antes: de la punción al ángulo del esternón')}
    </svg>`
  },
  'arteria': {
    titulo: 'Entró en la arteria: qué hacer',
    fuente: 'Revisiones de 2022 y 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="cvc-a-t cvc-a-d">
      <title id="cvc-a-t">Entró en la arteria: qué hacer</title>
      <desc id="cvc-a-d">Si solo entró la aguja: retirarla, comprimir y vigilar el hematoma. Si entró el dilatador o el catéter: no sacarlo, no usarlo, pedir angiotomografía y llamar al equipo vascular.</desc>
      ${col(6, 8, 226, 180, AMBAR, 'Solo la aguja', '', ['Retirarla', 'Comprimir', 'Vigilar el hematoma', 'Otro sitio, con ultrasonido'], 31)}
      ${col(248, 8, 226, 180, ROJO, 'Dilatador o catéter', '', ['No sacarlo', 'No pasar nada por él', 'Angiotomografía', 'Llamar al equipo vascular'], 31)}
      ${pie(216, 'La sangre oscura no asegura que sea vena')}
    </svg>`
  }
};
