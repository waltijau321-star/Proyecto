// topics/oftalmologia-basica/content.js - Oftalmología básica para el internista: ojo rojo, pérdida de visión y ojo en la enfermedad sistémica.
// Temas vecinos: la arteritis de células gigantes está en `vasculitis-sistemicas`; el zóster oftálmico, en `infecciones-herpesvirus`; la sífilis,
//   en `infecciones-transmision-sexual`; la neuritis óptica, en `esclerosis-multiple`; el papiledema, en `cefaleas`; la retinopatía, en
//   `diabetes-mellitus` e `hipertension-arterial`; la dosis de hidroxicloroquina, en `lupus-eritematoso-sistemico` (ahí está su calculadora);
//   la celulitis orbitaria, en `otorrinolaringologia-basica`; la alergia, en `rinitis-alergica`. La coriorretinitis tendrá su propio tema.
// Fuentes (los números son los de bibliografia[]):
//   Texto completo: [1] ojo rojo 2025 (en Bibliografia/), [2] BMJ 2021, [3] conjuntivitis, [5] CDC 2021, [6] queratitis, [7] uveítis viral,
//   [8] ojo inflamatorio para reumatología, [9] escleritis, [10] y [11] cierre angular, [12] quemadura química, [13] endoftalmitis endógena,
//   [14] y [17] oclusión arterial, [18] arteritis, [19] y [20] desprendimiento vítreo, [21] neuritis óptica, [22] papila, [23] retina e hipertensión,
//   [24] diabetes, [25] sífilis, [26] hidroxicloroquina, [27] ojo seco.
//   Solo resumen: [4] Cochrane 2023, [15] THEIA 2025 y [16] TenCRAOS 2026.
//   [28] fichas técnicas en DailyMed: de ahí salen las dosis de acetazolamida y de los colirios de antibiótico.
// Avisos:
//   - Trombólisis en la oclusión de la arteria central: [17] la sugiere (débil, evidencia muy baja), pero su búsqueda es anterior a [15] y [16], dos ensayos
//     que no mostraron beneficio. Se dicen las tres cosas y no se presenta como tratamiento establecido.
//   - Antibiótico en la conjuntivitis bacteriana: [2] lo reserva para quien no cede en 3 días; [4] encuentra un beneficio modesto. Se dicen las dos.
//   - Corticoide en la arteritis con amenaza visual: la dosis es la misma de `vasculitis-sistemicas` [29].
//   - Hidroxicloroquina: [26] propone revisión basal, y dice que el Royal College británico ya no la pide. Se conserva la basal, como en el tema de lupus.

export const meta = {
  id: 'oftalmologia-basica',
  titulo: 'Oftalmología básica',
  accent: '#2f6673'
};

export const definicionText = `<p style="margin:0 0 14px;">Al internista le llegan tres ojos: el <strong>rojo</strong>, el que <strong>dejó de ver</strong> y el que <strong>avisa de una enfermedad del cuerpo</strong>. El ojo rojo es cerca de 6 % de las consultas de medicina general, y la mayoría es benigno.</p>
<p style="margin:0 0 14px;">Cinco preguntas separan lo benigno de lo urgente: <strong>¿ve igual que antes?</strong>, <strong>¿duele de verdad?</strong>, <strong>¿le molesta la luz?</strong>, <strong>¿usa lentes de contacto o se golpeó?</strong> y <strong>¿cómo está la pupila?</strong></p>
<p style="margin:0;">No esperan a mañana: <strong>pérdida súbita de visión</strong>, <strong>ojo rojo con dolor intenso y pupila fija</strong>, <strong>mancha blanca en la córnea</strong>, <strong>sustancia química en el ojo</strong> y <strong>visión borrosa en una persona mayor de 50 años con dolor de cabeza o al masticar</strong>.</p>`;
export const definicionCite = [1, 2, 12, 14, 18];

export const bibliografia = [
  'Sargolzaeimoghaddam M, Sargolzaeimoghaddam M, Kothari Z, Sebhat AM, Soleimani M. Review of ophthalmic emergencies in primary care: a comprehensive approach to red eye. Ann Eye Sci. 2025;10:20. doi:10.21037/aes-25-10',
  'Ho CS, Avery AJ, Livingstone IAT, Ting DSJ. Virtual consultation for red eye. BMJ. 2021;373:n1490. doi:10.1136/bmj.n1490',
  'Azari AA, Arabi A. Conjunctivitis: a systematic review. J Ophthalmic Vis Res. 2020;15(3):372-395. doi:10.18502/jovr.v15i3.7456',
  'Chen YY, Liu SH, Nurmatov U, van Schayck OC, Kuo IC. Antibiotics versus placebo for acute bacterial conjunctivitis. Cochrane Database Syst Rev. 2023;3(3):CD001211. doi:10.1002/14651858.CD001211.pub4',
  'Workowski KA, Bachmann LH, Chan PA, Johnston CM, Muzny CA, Park I, et al. Sexually transmitted infections treatment guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. doi:10.15585/mmwr.rr7004a1',
  'Cabrera-Aguas M, Khoo P, Watson SL. Infectious keratitis: a review. Clin Exp Ophthalmol. 2022;50(5):543-562. doi:10.1111/ceo.14113',
  'Babu K, Konana VK, Ganesh SK, Patnaik G, Chan NSW, Chee SP, et al. Viral anterior uveitis. Indian J Ophthalmol. 2020;68(9):1764-1773. doi:10.4103/ijo.IJO_928_20',
  'Corbitt K, Nowatzky J. Inflammatory eye disease for rheumatologists. Curr Opin Rheumatol. 2023;35(3):201-212. doi:10.1097/BOR.0000000000000933',
  'Abdel-Aty A, Gupta A, Del Priore L, Kombo N. Management of noninfectious scleritis. Ther Adv Ophthalmol. 2022;14:25158414211070879. doi:10.1177/25158414211070879',
  'Murthy GJ, Ariga M, Singh M, George R, Sarma P, Dubey S, et al. A deep dive into the latest European Glaucoma Society and Asia-Pacific Glaucoma Society guidelines and their relevance to India. Indian J Ophthalmol. 2022;70(1):24-35. doi:10.4103/ijo.IJO_1762_21',
  'Yang MC, Lin KY. Drug-induced acute angle-closure glaucoma: a review. J Curr Glaucoma Pract. 2019;13(3):104-109. doi:10.5005/jp-journals-10078-1261',
  'Soleimani M, Naderan M. Management strategies of ocular chemical burns: current perspectives. Clin Ophthalmol. 2020;14:2687-2699. doi:10.2147/OPTH.S235873',
  'Danielescu C, Anton N, Stanca HT, Munteanu M. Endogenous endophthalmitis: a review of case series published between 2011 and 2020. J Ophthalmol. 2020;2020:8869590. doi:10.1155/2020/8869590',
  'Chen C, Singh G, Madike R, Cugati S. Central retinal artery occlusion: a stroke of the eye. Eye (Lond). 2024;38(12):2319-2326. doi:10.1038/s41433-024-03029-w',
  'Préterre C, Gaultier A, Obadia M, Vignal C, Mourand I, Plat J, et al. Intravenous alteplase versus oral aspirin for acute central retinal artery occlusion within 4·5 h of severe vision loss (THEIA). Lancet Neurol. 2025;24(11):909-919. doi:10.1016/S1474-4422(25)00308-4',
  'Ryan SJ, Jørstad ØK, Skjelland M, Pesonen M, Simonsen CZ, Bek T, et al. A randomized trial of tenecteplase in acute central retinal artery occlusion. N Engl J Med. 2026;394(5):442-450. doi:10.1056/NEJMoa2508515',
  'Rowe FJ, Hepworth LR, Begoña Coco-Martin M, Gillebert CR, Leal-Vega L, Palmowski-Wolfe A, et al. European Stroke Organisation (ESO) guideline on visual impairment in stroke. Eur Stroke J. 2025;10(4):1087-1159. doi:10.1177/23969873251314693',
  'Hayreh SS. Giant cell arteritis: its ophthalmic manifestations. Indian J Ophthalmol. 2021;69(2):227-235. doi:10.4103/ijo.IJO_1681_20',
  'Nixon TRW, Davie RL, Snead MP. Posterior vitreous detachment and retinal tear: a prospective study of community referrals. Eye (Lond). 2024;38(4):786-791. doi:10.1038/s41433-023-02779-3',
  'Ramovecchi P, Salati C, Zeppieri M. Spontaneous posterior vitreous detachment: a glance at the current literature. World J Exp Med. 2021;11(3):30-36. doi:10.5493/wjem.v11.i3.30',
  'Jamali Dogahe S, Pakravan P, Pakravan M. Acute optic neuritis: an update on approach and management. J Ophthalmic Vis Res. 2023;18(4):433-440. doi:10.18502/jovr.v18i4.14556',
  'Sibony PA, Kupersmith MJ, Kardon RH. Optical coherence tomography neuro-toolbox for the diagnosis and management of papilledema, optic disc edema, and pseudopapilledema. J Neuroophthalmol. 2021;41(1):77-92. doi:10.1097/WNO.0000000000001078',
  'Tsukikawa M, Stacey AW. A review of hypertensive retinopathy and chorioretinopathy. Clin Optom (Auckl). 2020;12:67-73. doi:10.2147/OPTO.S183492',
  'American Diabetes Association Professional Practice Committee for Diabetes. Standards of Care in Diabetes 2026. Diabetes Care. 2026;49(Suppl 1).',
  'Ye Z, Yang M, Zou Y, Zhang J, Deng J, Zong Y, et al. Syphilis and the eye: clinical features, diagnostic challenges, and evolving therapeutic paradigms. Pathogens. 2025;14(9):852. doi:10.3390/pathogens14090852',
  'Lobo RM, Mal W, Al-Hinai AR, Al-Fadhil NA, Al-Abri MS. Hydroxychloroquine retinopathy screening: an evidence-based national guideline. Oman J Ophthalmol. 2026;19(1):1-4. doi:10.4103/ojo.ojo_20_26',
  'Sheppard J, Shen Lee B, Periman LM. Dry eye disease: identification and therapeutic strategies for primary care clinicians and clinical specialists. Ann Med. 2023;55(1):241-252. doi:10.1080/07853890.2022.2157477',
  'National Library of Medicine. DailyMed: prescribing information for acetazolamide, ophthalmic ofloxacin, moxifloxacin, erythromycin, timolol and prednisolone acetate, and oral ethambutol. Consulted 26 Dec 2026. https://dailymed.nlm.nih.gov',
  'Maz M, Chung SA, Abril A, Langford CA, Gorelik M, Guyatt G, et al. 2021 American College of Rheumatology/Vasculitis Foundation guideline for the management of giant cell arteritis and Takayasu arteritis. Arthritis Rheumatol. 2021;73(8):1349-1365. doi:10.1002/art.41774'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que suele ser benigno',
      tituloB: 'Lo que se refiere hoy',
      compensada: 'Ve igual que antes, no duele o arde poco, tolera la luz, la córnea brilla y las pupilas son iguales. Ejemplos: conjuntivitis, sangre bajo la conjuntiva, ojo seco, blefaritis y epiescleritis.',
      descompensada: 'Ve menos. Dolor que despierta o no cede. Molestia con la luz. Mancha blanca en la córnea. Pupila fija, pequeña o irregular. Pus o sangre dentro del ojo. Lentes de contacto con dolor. Golpe, sustancia química o cirugía reciente. Visión doble. Vesículas en la nariz.'
    },
    laboratorio: [
      { prueba: 'Ninguno en la conjuntivitis común', utilidad: 'El diagnóstico es clínico. Se toma muestra si hay mucho pus, si recurre, si no responde o si se sospecha gonococo o clamidia.' },
      { prueba: 'Velocidad de sedimentación, proteína C reactiva y plaquetas', utilidad: 'En toda pérdida de visión después de los 50 años. La proteína C reactiva es más fiable. Una sedimentación normal no descarta arteritis.' },
      { prueba: 'Serología de sífilis y VIH', utilidad: 'En toda inflamación dentro del ojo, sin importar la edad ni la forma.' },
      { prueba: 'Prueba de tuberculosis', utilidad: 'En casi toda uveítis o escleritis, y siempre antes de un anti-TNF.' },
      { prueba: 'Factor reumatoide, anti-CCP, ANCA y examen de orina', utilidad: 'En la escleritis: hasta la mitad tiene una enfermedad sistémica.' }
    ],
    no_invasivos: [
      { metodo: 'Agudeza visual de cada ojo', interpretacion: 'Es el signo vital del ojo. Se mide con los lentes puestos, antes de explorar y antes de poner gotas.', cutoff: 'Peor que antes: referir hoy' },
      { metodo: 'Pupilas con linterna', interpretacion: 'Media y fija: glaucoma agudo. Pequeña o irregular: uveítis. Si se dilata al recibir la luz que pasa del otro ojo: daño de la retina o del nervio óptico.', cutoff: 'Cualquier asimetría nueva es alarma' },
      { metodo: 'Fluoresceína con luz azul', interpretacion: 'Pinta de verde los defectos de la córnea. En rama: herpes. Lineal o redonda: abrasión. Con mancha blanca debajo: infección.', cutoff: 'Quitar antes el lente de contacto' },
      { metodo: 'Campo visual por confrontación', interpretacion: 'Una sombra o cortina en un ojo: retina. La misma mitad en los dos ojos: cerebro.', cutoff: 'Defecto nuevo: hoy' },
      { metodo: 'Fondo de ojo', interpretacion: 'Mancha cereza, hemorragias, papila hinchada. Normal no descarta una oclusión arterial reciente.', cutoff: 'No dilatar si se va a vigilar la pupila por daño neurológico' }
    ],
    imagen: [
      { modalidad: 'Ojo rojo sin complicación', hallazgos: 'Ninguna.' },
      { modalidad: 'Tomografía con contraste de órbitas', hallazgos: 'Ojo saltón, dolor al moverlo o visión doble con párpado hinchado.' },
      { modalidad: 'Tomografía de cráneo', hallazgos: 'Oclusión de la arteria central, dentro de la vía de ictus.' },
      { modalidad: 'Resonancia de órbitas y cráneo con gadolinio', hallazgos: 'Neuritis óptica y papila hinchada. En la papila hinchada de los dos lados se añade venografía.' },
      { modalidad: 'Radiografía de tórax', hallazgos: 'Uveítis sin causa clara: busca sarcoidosis y tuberculosis.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'El ojo rojo se ordena por <strong>visión, dolor y pupila</strong>. La pérdida de visión se ordena por tres preguntas: <strong>¿uno o los dos ojos?</strong>, <strong>¿con dolor o sin dolor?</strong> y <strong>¿en segundos, en horas o en días?</strong>',
    escalas: [
      { nombre: 'Ojo rojo: ¿cuándo referir? (calculadora disponible)', componentes: 'Visión · dolor · luz · pupila · córnea · lentes de contacto', formula: 'Un solo dato de alarma basta.', interpretacion: 'Separa lo que se trata en consulta de lo que se refiere hoy.' },
      { nombre: 'Pérdida súbita de visión (calculadora disponible)', componentes: 'Un ojo o los dos · dolor · edad · síntomas', formula: 'Toda pérdida súbita se atiende hoy.', interpretacion: 'Ordena las causas y el primer paso.' },
      { nombre: 'Oclusión de la arteria de la retina (calculadora disponible)', componentes: 'Horas · edad · datos de arteritis', formula: 'Se maneja como un ictus.', interpretacion: 'Primero descarta arteritis; después, vía de ictus.' },
      { nombre: 'Uveítis y escleritis: qué estudiar (calculadora disponible)', componentes: 'Sitio · lado · datos del cuerpo', formula: 'Sífilis siempre.', interpretacion: 'Convierte las pistas en una lista corta de estudios.' },
      { nombre: 'Fármacos que dañan el ojo (calculadora disponible)', componentes: 'Fármaco · síntomas · riesgos', formula: 'Qué daño, qué vigilar y cuándo suspender.', interpretacion: 'Con síntomas nuevos, se revisa hoy.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Conjuntivitis viral', color: '#3f6b52',
      figura: 'conjuntivitis',
      definicion: 'La causa más frecuente de conjuntivitis infecciosa en el adulto. Casi siempre es adenovirus.',
      epidemiologia: 'Muy contagiosa: se transmite hasta en 50 % de los contactos según algunos informes.',
      clinica: 'Ojo rojo con agua, que empieza en uno y pasa al otro. A menudo hay catarro reciente y un ganglio delante de la oreja.',
      criterios_dx: 'Secreción acuosa, visión normal, sin dolor verdadero y con pupila normal. Un ganglio preauricular la apoya.',
      dx_diferencial: 'Un solo ojo rojo que no pasa al otro obliga a dudar: herpes, queratitis, uveítis o cuerpo extraño.',
      tx_medico: 'Compresas frías y lágrimas artificiales. Lavado de manos, toalla propia y no compartir maquillaje. Suspender los lentes de contacto. Los antivirales no sirven contra el adenovirus.',
      criterios_tips: 'No dar antibiótico «para que se le quite». No dar gotas con corticoide: empeoran un herpes no reconocido.',
      criterios_trasplante: 'Oftalmología si baja la visión, hay dolor o molestia con la luz: el adenovirus también puede dañar la córnea.',
      pronostico: 'Cede sola en 2 a 4 semanas.',
      algoritmo: ['Medir la visión de cada ojo', 'Mirar córnea y pupila', '¿Agua o pus?', '¿Lentes de contacto?', 'Frío, lágrimas e higiene', 'Volver si duele o ve menos']
    },
    {
      nombre: 'Conjuntivitis bacteriana', color: '#8a6a2e',
      figura: 'conjuntivitis',
      definicion: 'Infección de la conjuntiva por estafilococo, neumococo o Haemophilus. En adultos es menos frecuente que la viral.',
      clinica: 'Secreción espesa que pega los párpados al despertar. Ardor, pero sin dolor verdadero.',
      criterios_dx: 'Secreción mucopurulenta con visión, pupila y córnea normales.',
      tx_medico: 'Limpiar la secreción con agua hervida ya fría. Sin lentes de contacto hasta curar.',
      tx_farmacologico: 'Dos caminos válidos: esperar 3 días e iniciar si no cede, o tratar desde el inicio. Ofloxacino al 0,3 %: 1 o 2 gotas cada 2 a 4 h por 2 días y luego 4 veces al día hasta el día 7. Moxifloxacino al 0,5 %: 1 gota 3 veces al día por 7 días. Ungüento de eritromicina: 1 cm hasta 6 veces al día. Con lentes de contacto, una quinolona.',
      criterios_uci: 'Pus abundante que vuelve a salir en minutos: pensar en gonococo y tratar hoy.',
      criterios_tips: 'No pedir cultivo en el primer episodio común. No usar corticoide en gotas.',
      criterios_trasplante: 'Si no mejora o empeora con el antibiótico, oftalmología.',
      pronostico: 'Cura sola a menudo: entre los días 4 y 9 lo hizo 56 % con placebo y 68 % con antibiótico. El beneficio es real, pero modesto.',
      algoritmo: ['Visión, córnea y pupila normales', '¿Pus abundante? Gonococo', '¿Lentes de contacto? Fluoresceína', 'Esperar 3 días o tratar', 'Revisar si no mejora']
    },
    {
      nombre: 'Conjuntivitis por gonococo y clamidia', color: '#8c2e3a',
      definicion: 'Dos infecciones de transmisión sexual que llegan al ojo. La de gonococo es una urgencia; la de clamidia es lenta.',
      clinica: 'Gonococo: pus abundante, párpados muy hinchados y dolor, en horas. Clamidia: ojo rojo de semanas que no cede con gotas, con secreción escasa y folículos en el párpado inferior.',
      criterios_dx: 'Se sospecha por el pus que se rehace al limpiarlo, o por una conjuntivitis de semanas en una persona con vida sexual activa. Se confirma con muestra antes del antibiótico.',
      laboratorio: 'Tinción de Gram, cultivo y prueba de ácidos nucleicos. Buscar infección genital por gonococo y clamidia.',
      complementarios: 'Pruebas de sífilis y de VIH.',
      tx_medico: 'Gonococo: un lavado del ojo con solución salina y revisión por oftalmología el mismo día. Estudiar y tratar a las parejas.',
      tx_farmacologico: 'Gonococo: ceftriaxona 1 g intramuscular, dosis única. Clamidia: tratamiento oral con doxiciclina o azitromicina; agregar gotas no aporta beneficio.',
      criterios_uci: 'El gonococo puede perforar la córnea. Mancha blanca o baja de visión: hospital.',
      criterios_tips: 'No tratar solo con gotas ninguna de las dos.',
      algoritmo: ['Pus que se rehace', 'Muestra', 'Ceftriaxona ya', 'Lavar el ojo', 'Oftalmología hoy', 'Parejas y otras infecciones']
    },
    {
      nombre: 'Ojo que pica o arde: alergia, ojo seco y blefaritis', color: '#4a7a5c',
      definicion: 'Tres causas benignas que se parecen, se combinan y duran.',
      clinica: 'Alergia: comezón en los dos ojos con agua o moco claro. Ojo seco: ardor y arenilla que empeoran por la tarde o frente a la pantalla. Blefaritis: borde del párpado rojo y con escamas, peor por la mañana.',
      factores_riesgo: ['Edad y sexo femenino', 'Síndrome de Sjögren y otras enfermedades autoinmunes', 'Lentes de contacto', 'Gotas con conservador', 'Fármacos anticolinérgicos y antihistamínicos'],
      criterios_dx: 'Los tres son clínicos y conservan la visión. La comezón es lo que mejor señala a la alergia. La visión del ojo seco cambia al parpadear.',
      dx_diferencial: 'Boca y ojos secos juntos: buscar síndrome de Sjögren. Orzuelo: bulto doloroso en el párpado, que cede con compresas tibias.',
      tx_medico: 'Alergia: frío y evitar el alérgeno. Ojo seco: lágrimas artificiales, sin conservador si se usan muchas veces al día. Blefaritis: calor húmedo y limpieza diaria del borde. Revisar qué fármacos resecan.',
      tx_farmacologico: 'Alergia: gotas de antihistamínico, solas o con estabilizador de mastocitos. En el ojo seco que no cede con lágrimas, el tratamiento antiinflamatorio lo indica oftalmología.',
      criterios_tips: 'No usar gotas «para blanquear» a diario: el enrojecimiento regresa.',
      criterios_trasplante: 'Oftalmología si baja la visión, si no mejora o si hay una enfermedad autoinmune.',
      algoritmo: ['¿Pica? Alergia', '¿Arde por la tarde? Ojo seco', '¿Escamas en el borde? Blefaritis', 'Quitar el fármaco que reseca', 'Lágrimas, calor o frío', 'Referir si ve menos']
    },
    {
      nombre: 'Hemorragia subconjuntival', color: '#a83a3a',
      definicion: 'Sangre bajo la conjuntiva por la ruptura de un vaso pequeño. Asusta y casi nunca es grave.',
      factores_riesgo: ['Tos, vómito o esfuerzo', 'Frotarse el ojo', 'Hipertensión arterial', 'Anticoagulantes y antiagregantes', 'Lentes de contacto'],
      clinica: 'Mancha roja pareja y bien delimitada. No duele, no hay secreción y la visión es normal.',
      criterios_dx: 'Mancha de sangre, sin dolor. Se reconoce al verla.',
      complementarios: 'Tomar la presión arterial. Sin laboratorio la primera vez. Si recurre o hay otros sangrados: plaquetas y tiempos de coagulación. INR si toma warfarina.',
      tx_medico: 'Explicar que se quita sola y que puede cambiar de color. Lágrimas artificiales si molesta.',
      criterios_uci: 'Después de un golpe, si no se ve el borde posterior de la mancha, si hay dolor o si ve menos: descartar fractura o perforación del ojo.',
      criterios_tips: 'No suspender el anticoagulante por esta causa.',
      pronostico: 'Desaparece en 1 a 2 semanas; con anticoagulante puede tardar hasta 4.',
      algoritmo: ['Visión normal y sin dolor', '¿Golpe?', 'Presión arterial', '¿Anticoagulante? INR', 'Explicar y tranquilizar', 'Estudiar si recurre']
    },
    {
      nombre: 'Queratitis infecciosa y lentes de contacto', color: '#8c4a2e',
      figura: 'cornea',
      definicion: 'Infección de la córnea. Puede quitar la visión en días. El lente de contacto es el principal factor de riesgo.',
      factores_riesgo: ['Dormir, nadar o bañarse con los lentes', 'Golpe con planta o tierra', 'Gotas de corticoide', 'Ojo seco o parálisis facial', 'Cirugía previa'],
      clinica: 'Dolor, lagrimeo, molestia con la luz y visión borrosa. Si la córnea perdió sensibilidad, puede no doler.',
      criterios_dx: 'Mancha blanca en la córnea con un defecto que se pinta con fluoresceína. Bordes como pluma tras un golpe con planta: hongo. Dolor mayor de lo que se ve, en quien usa lentes con agua de la llave: Acanthamoeba.',
      laboratorio: 'Raspado de la córnea con cultivo, que toma oftalmología antes del antibiótico siempre que sea posible.',
      tx_medico: 'Quitar el lente y guardarlo con su estuche para cultivo. Oftalmología el mismo día. No parchar el ojo.',
      tx_farmacologico: 'Bacteriana: quinolona en gotas. Ofloxacino al 0,3 %, según su ficha técnica: 1 o 2 gotas cada 30 minutos de día y dos veces en la noche por 2 días; después, cada hora. Hongo filamentoso: natamicina al 5 %. Acanthamoeba: PHMB o clorhexidina al 0,02 %. Las dos últimas las indica oftalmología.',
      criterios_uci: 'Pus dentro del ojo, mancha central o grande, o córnea adelgazada.',
      criterios_tips: 'Nunca corticoide en gotas sin oftalmología. No regalar anestésico en gotas para la casa: retrasa la curación y oculta el avance.',
      pronostico: 'Bacterias, sobre todo Pseudomonas, avanzan en horas o días. La cicatriz central deja visión baja.',
      algoritmo: ['¿Usa lentes de contacto?', 'Quitar el lente', 'Fluoresceína', '¿Mancha blanca?', 'Oftalmología hoy', 'Cultivo y quinolona']
    },
    {
      nombre: 'Herpes en el ojo: simple y zóster', color: '#7a3a5a',
      figura: 'cornea',
      definicion: 'El herpes simple daña la córnea y recurre. El zóster de la primera rama del trigémino puede afectar cualquier parte del ojo.',
      clinica: 'Un solo ojo rojo, con lagrimeo, molestia con la luz y menos sensibilidad en la córnea. En el zóster hay vesículas en la frente y el párpado.',
      criterios_dx: 'Herpes simple: úlcera en forma de rama al pintar con fluoresceína. Zóster oftálmico: vesículas en la primera rama. Si tocan la punta o el lado de la nariz (signo de Hutchinson), el ojo está en riesgo.',
      laboratorio: 'El diagnóstico es clínico. PCR en los casos dudosos.',
      tx_medico: 'Oftalmología el mismo día en los dos casos. El detalle del zóster está en el tema de Infecciones por herpesvirus.',
      tx_farmacologico: 'Herpes simple del epitelio: aciclovir al 3 % en ungüento, 5 veces al día por 1 a 2 semanas, o valaciclovir 500 mg cada 12 h por 7 días. Zóster oftálmico: antiviral oral, de preferencia en las primeras 72 horas; si ya pasaron, también se trata.',
      criterios_tips: 'El corticoide en gotas está contraindicado en la úlcera en rama. En las formas profundas sí se usa, junto con antiviral y solo por oftalmología.',
      pronostico: 'Las recurrencias dejan cicatriz. La profilaxis es aciclovir 400 mg cada 12 h o valaciclovir 500 mg al día, y la decide oftalmología.',
      algoritmo: ['Un solo ojo rojo con fotofobia', 'Ver la piel y la nariz', 'Fluoresceína', 'Antiviral', 'Sin corticoide', 'Oftalmología hoy']
    },
    {
      nombre: 'Uveítis anterior aguda', color: '#5a3a7a',
      figura: 'signos',
      definicion: 'Inflamación del iris y del cuerpo ciliar. En series de referencia, de 40 a 70 % de las uveítis se asocia a otra enfermedad.',
      factores_riesgo: ['HLA-B27 y espondiloartritis', 'Enfermedad inflamatoria intestinal', 'Sarcoidosis', 'Enfermedad de Behçet', 'Sífilis, tuberculosis y herpes'],
      clinica: 'Dolor profundo, molestia con la luz y visión borrosa, con enrojecimiento alrededor de la córnea. Duele también al iluminar el otro ojo.',
      criterios_dx: 'Pupila pequeña o irregular y células en la cámara anterior con lámpara de hendidura. Un solo ojo, que alterna entre ataques: sugiere HLA-B27.',
      laboratorio: 'Sífilis en todos. Prueba de tuberculosis en casi todos. HLA-B27 si es aguda, de un ojo o alternante. Lo demás, según las pistas.',
      imagen: 'Radiografía de tórax si la causa no es clara. Articulaciones sacroilíacas si hay dolor lumbar inflamatorio.',
      dx_diferencial: 'Herpes: presión del ojo alta y zonas de iris atrófico. Behçet: pus en el ojo que se mueve con la postura, úlceras orales y genitales. Linfoma, en personas mayores con uveítis que no cede.',
      tx_medico: 'Oftalmología el mismo día. Preguntar por espalda, piel, intestino, pulmones, aftas y vida sexual.',
      tx_farmacologico: 'Gotas de corticoide y un ciclopléjico, que alivia el dolor y evita que el iris se pegue. Lo inicia oftalmología. Uveítis por herpes: aciclovir 400 mg 5 veces al día por 4 semanas, o valaciclovir 500 mg cada 8 h.',
      criterios_tips: 'No dar corticoide sin haber descartado sífilis e infección. Si necesita anti-TNF, un anticuerpo monoclonal y no etanercept.',
      criterios_trasplante: 'Reumatología si hay dolor lumbar inflamatorio, artritis, aftas o si recurre.',
      pronostico: 'Mal tratada deja glaucoma, catarata y pérdida de visión.',
      algoritmo: ['Dolor, fotofobia y pupila pequeña', 'Oftalmología hoy', 'Sífilis siempre', 'Tuberculosis y tórax', 'HLA-B27 según el patrón', 'Buscar la enfermedad de fondo']
    },
    {
      nombre: 'Epiescleritis', color: '#6b7a3a',
      definicion: 'Inflamación superficial y leve de la capa que cubre la esclera.',
      epidemiologia: 'Hasta un tercio tiene una enfermedad autoinmune.',
      clinica: 'Enrojecimiento de un sector, con molestia leve. Sin fotofobia y con visión normal.',
      criterios_dx: 'Enrojecimiento superficial de inicio súbito, de un sector o difuso, sin secreción y con visión normal. Puede molestar al tocarlo.',
      complementarios: 'Prueba clásica: con una gota de fenilefrina los vasos superficiales palidecen; los de la escleritis, no.',
      dx_diferencial: 'La escleritis duele de verdad, despierta en la noche y no palidece con fenilefrina.',
      tx_medico: 'Compresas frías y lágrimas artificiales 4 veces al día.',
      tx_farmacologico: 'AINE oral por pocos días si molesta y no hay contraindicación.',
      criterios_trasplante: 'Oftalmología si duele, si baja la visión o si recurre. Si recurre, buscar enfermedad autoinmune.',
      pronostico: 'Cede sola en unas 3 semanas.',
      algoritmo: ['Rojo en un sector', 'Molestia leve, visión normal', 'Fenilefrina: palidece', 'Lágrimas y AINE', 'Si recurre, estudiar']
    },
    {
      nombre: 'Escleritis', color: '#8c2e3a',
      figura: 'signos',
      definicion: 'Inflamación profunda de la esclera. Amenaza el ojo y a menudo delata una enfermedad sistémica.',
      epidemiologia: 'De 20 a 50 % tiene una enfermedad sistémica: la más frecuente es la artritis reumatoide. Le siguen la granulomatosis con poliangeítis, la policondritis recidivante, el lupus y la enfermedad intestinal.',
      clinica: 'Dolor intenso y profundo, que despierta, aumenta al mover el ojo y pasa a la cara. Color rojo violáceo. La forma posterior puede no verse roja.',
      criterios_dx: 'Dolor intenso que se irradia, ojo doloroso al tacto y enrojecimiento profundo, a veces en un solo sector. Zona blanca sin vasos: escleritis necrosante. Artritis reumatoide de años con esclera azulada y sin dolor: escleromalacia perforante.',
      laboratorio: 'ANCA, factor reumatoide, anti-CCP, ANA y serología de sífilis. Prueba de tuberculosis. Creatinina y examen de orina, para no dejar pasar una vasculitis renal.',
      dx_diferencial: 'Epiescleritis, uveítis, glaucoma agudo y escleritis infecciosa tras cirugía. Los bisfosfonatos la causan rara vez.',
      tx_medico: 'Oftalmología en 24 horas. Reumatología si hay datos sistémicos, ANCA o necrosis.',
      tx_farmacologico: 'Difusa y leve: AINE oral, por ejemplo naproxeno 500 mg cada 12 h, si el riñón y el estómago lo permiten. Grave o sin respuesta: prednisona 1 mg/kg al día. Necrosante o con vasculitis: inmunosupresor con reumatología.',
      criterios_uci: 'Necrosis, baja de visión o adelgazamiento de la córnea en el borde (queratitis ulcerativa periférica). Se tratan como daño grave de órgano.',
      pronostico: 'La forma necrosante puede perforar el ojo y anunciar una vasculitis activa.',
      algoritmo: ['Dolor que despierta', 'Fenilefrina: no palidece', 'Oftalmología', 'ANCA, factor reumatoide, sífilis', 'Orina y creatinina', 'AINE o corticoide según gravedad']
    },
    {
      nombre: 'Glaucoma agudo por cierre angular', color: '#7a2e2e',
      figura: 'signos',
      definicion: 'El iris tapa la salida del humor acuoso y la presión del ojo sube de golpe. Puede cegar en horas.',
      factores_riesgo: ['Edad mayor y ojo pequeño (hipermetropía)', 'Ascendencia asiática', 'Gotas para dilatar', 'Anticolinérgicos, descongestivos y agonistas alfa', 'Antidepresivos serotoninérgicos y triptanes', 'Topiramato y otras sulfonamidas'],
      clinica: 'Dolor intenso de ojo y cabeza, náusea y vómito, visión borrosa y halos de colores. Se confunde con migraña o con abdomen agudo.',
      criterios_dx: 'Ojo rojo y duro, córnea opaca y pupila media que no responde. Presión de 30 mmHg o más obliga a sospecharlo; más de 40 con síntomas es una emergencia.',
      dx_diferencial: 'Migraña, cefalea en racimos, hemorragia subaracnoidea y uveítis. En los dos ojos a la vez: pensar en topiramato.',
      tx_medico: 'Oftalmología ya. Acostar boca arriba, tratar el dolor y la náusea. Suspender el fármaco que lo provocó.',
      tx_farmacologico: 'Bajar la presión mientras llega oftalmología: acetazolamida 500 mg al inicio y luego 125 a 250 mg cada 4 h, más gotas de timolol, agonista alfa 2 y corticoide. Si no cede, manitol intravenoso. La pilocarpina la decide oftalmología: por topiramato, empeora el cuadro.',
      tx_intervencionista: 'Iridotomía con láser, que abre otro paso al líquido. También se valora en el otro ojo.',
      criterios_tips: 'Acetazolamida: no en cirrosis, falla renal o hepática importante, potasio o sodio bajos. Es una sulfonamida. Timolol: no en asma, EPOC grave, bradicardia, bloqueo o insuficiencia cardiaca descompensada.',
      algoritmo: ['Dolor, vómito y ojo rojo', 'Pupila media y fija', 'Oftalmología ya', 'Suspender el fármaco causante', 'Acetazolamida y gotas', 'Láser']
    },
    {
      nombre: 'Endoftalmitis', color: '#6b2e2e',
      definicion: 'Infección dentro del ojo. Llega de fuera, tras cirugía o herida, o por la sangre (endógena).',
      factores_riesgo: ['Cirugía o inyección en el ojo', 'Herida penetrante', 'Diabetes y cáncer', 'Drogas intravenosas y catéter central', 'Absceso hepático por Klebsiella', 'Candidemia'],
      clinica: 'Baja rápida de visión, dolor, párpado hinchado y pus dentro del ojo. La endógena puede dar poca molestia y ser de los dos lados.',
      criterios_dx: 'Se sospecha con visión que cae después de una cirugía, o con ojo rojo o borroso en una persona con bacteriemia o candidemia. Se confirma con cultivo del vítreo.',
      laboratorio: 'Hemocultivos: en la endógena rinden más que el vítreo.',
      complementarios: 'Ecocardiograma, ultrasonido de hígado y búsqueda de otros focos según el germen.',
      dx_diferencial: 'En una revisión, 33 % recibió primero otro diagnóstico: uveítis, conjuntivitis o celulitis orbitaria.',
      tx_medico: 'Oftalmología en el momento. En la candidemia, revisión de la retina aunque no haya síntomas. En la sepsis por otras causas, revisar si hay síntomas o si la persona no puede referirlos.',
      tx_farmacologico: 'Antibiótico o antifúngico dentro del ojo, más tratamiento sistémico si es endógena.',
      tx_intervencionista: 'Vitrectomía en los casos graves.',
      pronostico: 'Mejor si se inyecta en las primeras 24 horas y si al inicio veía mejor que contar dedos.',
      algoritmo: ['Baja de visión tras cirugía o sepsis', 'Oftalmología ya', 'Hemocultivos', 'Antibiótico intravítreo', 'Buscar el foco', 'Candidemia: revisar la retina']
    },
    {
      nombre: 'Golpe en el ojo: abrasión, cuerpo extraño e hipema', color: '#5a5a3a',
      definicion: 'Abrasión: raspadura de la córnea. Hipema: sangre en la cámara anterior. Los dos piden buscar primero una perforación.',
      clinica: 'Abrasión: dolor, lagrimeo y sensación de basura. Hipema: nivel rojo delante del iris, con visión borrosa.',
      criterios_dx: 'Abrasión: defecto que se pinta con fluoresceína, sin mancha blanca debajo. Hipema: sangre visible con linterna.',
      dx_diferencial: 'Perforación: pupila en forma de gota, líquido que sale del ojo o cámara aplanada.',
      laboratorio: 'Hipema: tiempos de coagulación si toma anticoagulante o sangra con facilidad, y prueba de drepanocitosis si hay antecedentes o ascendencia de riesgo.',
      tx_medico: 'Abrasión: voltear el párpado y buscar el cuerpo extraño, lubricar y revisar a diario hasta que cierre. Hipema: oftalmología hoy, cabeza a 30 grados, reposo y protector rígido, sin presionar.',
      tx_farmacologico: 'Abrasión: antibiótico en gotas o ungüento, como eritromicina. Con lentes de contacto, ofloxacino, que cubre Pseudomonas. Hipema: valorar con quien los indicó si se puede pausar el antiagregante o el anticoagulante.',
      criterios_uci: 'Sospecha de perforación: no presionar, no poner gotas ni ungüento, protector rígido, ayuno, vacuna de tétanos y cirugía.',
      criterios_tips: 'No parchar la abrasión de un usuario de lentes de contacto. No retirar un objeto clavado.',
      seguimiento_ambulatorio: 'Hipema: revisión diaria, porque puede volver a sangrar en los primeros 10 días.',
      algoritmo: ['Mecanismo del golpe', 'Visión y pupila', '¿Perforación? Proteger y cirugía', 'Voltear el párpado', 'Fluoresceína', 'Antibiótico y revisión diaria']
    },
    {
      nombre: 'Quemadura química', color: '#8c3a1e',
      definicion: 'Emergencia absoluta. Es de las pocas en que se trata antes de interrogar, explorar o medir la visión.',
      epidemiologia: 'Dos terceras partes son por álcalis (cal, sosa, amoniaco), que penetran más que los ácidos.',
      criterios_dx: 'Antecedente de salpicadura. Un ojo blanco no tranquiliza: puede ser falta de riego y daño grave.',
      tx_medico: 'Lavar de inmediato con lo que haya, incluso agua de la llave, y seguir en urgencias con solución salina o de Ringer. Voltear los párpados y sacar partículas. Medir el pH y lavar hasta que sea neutro y estable, por lo menos 10 minutos.',
      tx_farmacologico: 'Después de lavar, y por oftalmología: antibiótico y corticoide en gotas, y lágrimas sin conservador.',
      criterios_uci: 'Álcali, córnea opaca, zonas blancas o baja de visión: hospital con oftalmología.',
      criterios_tips: 'No retrasar el lavado por buscar la solución ideal. No neutralizar un álcali con ácido, ni al revés.',
      seguimiento_ambulatorio: 'Volver a medir el pH unos minutos después de terminar: puede subir otra vez si quedaron partículas.',
      algoritmo: ['Lavar ya', 'Voltear párpados', 'Quitar partículas', 'pH neutro y estable', 'Medir la visión', 'Oftalmología']
    },
    {
      nombre: 'Oclusión de la arteria central de la retina', color: '#7a1f3d',
      figura: 'perdida',
      definicion: 'Es un ictus del ojo: se tapa la arteria que riega la retina. Una parte es por arteritis, y esa se trata de otra manera.',
      epidemiologia: 'Alrededor de 1,9 por 100 000 al año. La fuente más común del émbolo es la carótida.',
      clinica: 'Pérdida de visión de un ojo en segundos, sin dolor. En 61 % queda en contar dedos o menos.',
      criterios_dx: 'Pérdida súbita e indolora de un ojo con defecto pupilar aferente. En el fondo, retina pálida con mancha cereza en 90 %. Muy temprano el fondo puede ser normal.',
      laboratorio: 'Sedimentación, proteína C reactiva y plaquetas desde los 50 años, para descartar arteritis. Glucosa y lípidos. Si tiene menos de 50 años sin factores: trombofilia, anticuerpos antifosfolípidos y autoinmunidad.',
      imagen: 'Tomografía o resonancia de cráneo y estudio de carótidas, como en cualquier ictus.',
      complementarios: 'Electrocardiograma, vigilancia del ritmo y ecocardiograma.',
      tx_medico: 'Activar la vía de ictus. Hospitalizar o estudiar el mismo día. Iniciar prevención secundaria.',
      tx_farmacologico: 'La trombólisis no está demostrada. La guía europea de 2025 la sugiere antes de 4,5 horas, con evidencia muy baja. Dos ensayos posteriores contra aspirina no hallaron beneficio: alteplasa (THEIA, 70 personas) y tenecteplasa (TenCRAOS, 78 personas, con una hemorragia cerebral mortal). La decide el equipo de ictus. Si hay sospecha de arteritis: corticoide ya.',
      criterios_tips: 'No perder tiempo con masaje del ojo ni punción de la cámara anterior: no han demostrado eficacia.',
      criterios_uci: 'Hay riesgo de ictus: de los que ocurren después, casi la mitad llega en las primeras 4 semanas.',
      seguimiento_ambulatorio: 'Oftalmología en las semanas siguientes: pueden salir vasos anormales y glaucoma, en promedio hacia la semana 8.',
      algoritmo: ['Pérdida súbita e indolora', 'Hora de inicio', '¿50 años o más? Buscar arteritis', 'Vía de ictus', 'Carótidas y corazón', 'Prevención secundaria']
    },
    {
      nombre: 'Arteritis de células gigantes en el ojo', color: '#6b1f2e',
      definicion: 'Vasculitis de personas mayores de 50 años que deja ciego por falta de riego al nervio óptico. La ceguera casi no se recupera, pero se evita en el otro ojo.',
      clinica: 'Dolor de cabeza nuevo, cuero cabelludo sensible, dolor al masticar, dolor de cuello, fiebre o pérdida de peso. Preguntar por visión que se va y regresa, y por visión doble.',
      criterios_dx: 'Lo que más pesa: dolor al masticar (9 veces más probable la biopsia positiva), dolor de cuello (3,4) y proteína C reactiva mayor de 2,45 mg/dL (3,2). Existe una forma oculta, sin ningún síntoma general.',
      laboratorio: 'Sedimentación y proteína C reactiva juntas. Una sedimentación normal no la descarta: se han visto biopsias positivas con 4 o 5 mm por hora.',
      complementarios: 'Biopsia de la arteria temporal, sin retrasar el corticoide.',
      tx_farmacologico: 'Con amenaza a la visión: metilprednisolona 500 a 1000 mg intravenosos al día por 3 a 5 días, y luego prednisona oral. Sin daño visual ni isquemia: prednisona 1 mg/kg al día, hasta 80 mg.',
      tx_medico: 'Tratar al sospecharla. El resto del manejo está en el tema de Vasculitis sistémicas.',
      criterios_uci: 'Visión que se va y regresa en una persona mayor de 50 años es una urgencia, aunque ya vea bien.',
      criterios_tips: 'No esperar la biopsia ni el resultado del laboratorio para dar la primera dosis.',
      pronostico: 'El corticoide evita que se pierda más visión; pocas veces devuelve la perdida.',
      algoritmo: ['50 años o más con visión alterada', '¿Mandíbula, cabeza o cuello?', 'Sedimentación y proteína C reactiva', 'Metilprednisolona ya', 'Biopsia después', 'Reumatología']
    },
    {
      nombre: 'Destellos, moscas y desprendimiento de retina', color: '#3d4a7a',
      figura: 'perdida',
      definicion: 'Con la edad, el gel del ojo se separa de la retina (desprendimiento del vítreo). Es benigno, salvo que rompa la retina.',
      epidemiologia: 'De 1010 personas con destellos o moscas nuevos, 89 % tenía desprendimiento del vítreo. De esos ojos, 9,9 % ya tenía un desgarro.',
      factores_riesgo: ['Miopía alta', 'Cirugía de catarata', 'Golpe en el ojo', 'Desgarro previo'],
      clinica: 'Destellos como rayos y moscas o telarañas que se mueven con la mirada. Sombra o cortina fija: la retina ya se desprendió.',
      criterios_dx: 'No se distingue por los síntomas: se necesita ver la retina hasta el borde con la pupila dilatada. Hasta 15 % de los desgarros solo se vio con indentación.',
      dx_diferencial: 'Aura de la migraña: figuras en los dos ojos, de 5 a 60 minutos, con o sin dolor de cabeza.',
      tx_medico: 'Destellos o moscas nuevos: oftalmología en 24 horas. Cortina, baja de visión o muchas moscas de golpe: hoy mismo.',
      tx_intervencionista: 'Desgarro: láser, que baja el riesgo de desprendimiento de 30 a 47 % hasta 2 a 9 %. Desprendimiento: cirugía urgente.',
      seguimiento_ambulatorio: 'Aunque la primera revisión sea normal, hay que repetirla: 3 % tuvo un desgarro nuevo en los 2 meses siguientes. Volver antes si hay más destellos, más moscas o una sombra.',
      algoritmo: ['Destellos o moscas nuevos', '¿Cortina o baja de visión? Hoy', 'Campo visual', 'Retina con dilatación', 'Desgarro: láser', 'Repetir la revisión']
    },
    {
      nombre: 'Neuritis óptica y papila hinchada', color: '#4a3a6b',
      definicion: 'Neuritis: inflamación del nervio óptico. Papiledema: papila hinchada por presión alta dentro del cráneo. No son lo mismo.',
      clinica: 'Neuritis: un ojo que pierde visión en días, con dolor al moverlo y colores apagados, sobre todo en mujeres de 18 a 45 años. Papiledema: los dos ojos, con visión conservada al inicio, dolor de cabeza y visión que se oscurece por segundos.',
      criterios_dx: 'Neuritis: defecto pupilar aferente y pérdida del color. Es atípica si afecta los dos ojos, si la visión es peor de 20/200, si no hay dolor o si la papila está muy hinchada.',
      laboratorio: 'Neuritis atípica: anticuerpos contra acuaporina 4 y contra MOG, y serología de sífilis.',
      imagen: 'Resonancia de cráneo y órbitas con gadolinio. En la papila hinchada de ambos lados, imagen urgente con venografía y, si no hay masa, punción lumbar con medición de la presión.',
      dx_diferencial: 'Un fondo normal no descarta neuritis: la inflamación puede estar detrás del ojo. Papila hinchada de un lado después de los 50 años: neuropatía isquémica, y hay que descartar arteritis. Presión arterial muy alta: medirla siempre.',
      tx_medico: 'Neurología y oftalmología. Papila hinchada en los dos ojos: urgencias, el mismo día.',
      tx_farmacologico: 'Neuritis típica: metilprednisolona 1 g intravenoso al día por 3 días acelera la recuperación, pero no cambia la visión final. Atípica: tratar pronto, porque ahí el retraso sí deja daño.',
      criterios_tips: 'No dar prednisona oral a dosis baja sola en la neuritis típica: en el ensayo clásico aumentó las recaídas.',
      pronostico: 'La forma típica suele mejorar, aun sin tratamiento. Puede ser el primer dato de esclerosis múltiple.',
      algoritmo: ['¿Un ojo o los dos?', '¿Duele al moverlo?', 'Pupila y colores', 'Presión arterial', 'Resonancia', '¿Atípica? Acuaporina 4 y MOG']
    },
    {
      nombre: 'El ojo en la diabetes y la hipertensión', color: '#2f5d62',
      figura: 'fondo',
      definicion: 'La retina deja ver los vasos pequeños del cuerpo. En la diabetes el daño avanza sin síntomas hasta que ya es grave.',
      clinica: 'Casi siempre sin síntomas. Moscas o manchas rojas de golpe en una persona con diabetes: hemorragia vítrea. Visión borrosa con presión muy alta: retinopatía grave. En la retina diabética hay microaneurismas y hemorragias, y vasos nuevos en la forma proliferativa.',
      criterios_dx: 'Hipertensión. Leve: arterias delgadas y cruces marcados. Moderada: hemorragias, manchas algodonosas o exudados. Grave: lo anterior con papila hinchada.',
      complementarios: 'Presión de 180/120 mmHg o más con hemorragias, exudados o papila hinchada: emergencia hipertensiva. Medir creatinina, examen de orina, troponina y electrocardiograma.',
      tx_medico: 'Diabetes: revisión de la retina al diagnóstico en el tipo 2, a los 5 años en el tipo 1, y después cada año. Hipertensión: controlar la presión; la retina no necesita gotas.',
      tx_intervencionista: 'Diabetes con vasos nuevos o edema de la mácula: láser o fármacos dentro del ojo.',
      criterios_uci: 'Hemorragias o papila hinchada con presión muy alta: hospital. Baja súbita de visión en la diabetes: oftalmología hoy.',
      criterios_tips: 'No esperar síntomas para pedir la revisión de la retina.',
      pronostico: 'La retinopatía hipertensiva moderada se asoció al doble de riesgo de insuficiencia cardiaca.',
      algoritmo: ['Fecha de la última revisión', 'Presión arterial', 'Visión de cada ojo', 'Fondo o fotografía de retina', '¿Papila hinchada? Emergencia', 'Referir']
    },
    {
      nombre: 'Sífilis ocular', color: '#7a4a2e',
      definicion: 'La sífilis puede inflamar cualquier parte del ojo en cualquier etapa. Imita a todas las demás.',
      epidemiologia: 'De 2 a 3 % de las personas con sífilis tiene síntomas en el ojo; con VIH es más frecuente.',
      clinica: 'Visión borrosa, moscas y ojo rojo, de uno o de los dos lados. Preguntar por erupción, úlcera genital, audición y nuevas parejas.',
      criterios_dx: 'Inflamación ocular con serología positiva y sin otra causa. Suele presentarse como panuveítis o uveítis posterior.',
      laboratorio: 'Prueba treponémica y no treponémica con títulos. VIH en todos. Punción lumbar si hay signos neurológicos; si el ojo es lo único afectado y se confirmó, no es necesaria antes de tratar.',
      tx_farmacologico: 'Como neurosífilis, aunque el líquido sea normal: penicilina G cristalina, 18 a 24 millones de unidades intravenosas al día, de 10 a 14 días. El corticoide para la inflamación solo se da junto con el antibiótico.',
      criterios_tips: 'No tratar con penicilina benzatínica sola. No dar corticoide sin conocer la serología.',
      seguimiento_ambulatorio: 'Títulos no treponémicos, revisión del ojo y estudio de las parejas.',
      algoritmo: ['Uveítis o visión borrosa', 'Serología y VIH', '¿Signos neurológicos? Punción', 'Penicilina intravenosa', 'Notificar y tratar parejas', 'Títulos']
    },
    {
      nombre: 'Fármacos que dañan el ojo', color: '#55585e',
      definicion: 'El internista receta varios fármacos que pueden quitar la visión. Casi todos avisan si se pregunta.',
      factores_riesgo: ['Dosis alta por kilo', 'Filtrado menor de 60 mL/min', 'Uso de más de 5 años', 'Tamoxifeno con hidroxicloroquina', 'Enfermedad previa de la mácula'],
      clinica: 'Preguntar en cada consulta por lectura borrosa, colores apagados, halos, dolor del ojo y visión nocturna.',
      criterios_dx: 'Hidroxicloroquina: tomografía de la mácula y campo visual; al inicio no hay síntomas. Etambutol: baja de visión o del color en los dos ojos. Topiramato: cierre angular agudo, con dolor, halos y visión borrosa.',
      tx_medico: 'Etambutol con síntomas: suspender y referir. Topiramato con dolor o visión borrosa: suspender hoy según el plan de neurología, y oftalmología. Hidroxicloroquina: no suspender por una duda; confirmar con oftalmología y reumatología.',
      complementarios: 'Hidroxicloroquina: máximo 5 mg/kg de peso real al día. Revisión en el primer año; después cada año desde el quinto, o desde el inicio si hay riesgo alto. La calculadora de dosis está en el tema de Lupus.',
      dx_diferencial: 'Corticoide: catarata y presión alta del ojo, también en gotas, inhalado o en crema cerca del ojo. Anticolinérgicos, descongestivos, antidepresivos serotoninérgicos y triptanes: cierre angular en ojos predispuestos.',
      criterios_tips: 'El glaucoma de ángulo abierto ya tratado no impide usar anticolinérgicos; el riesgo está en el ángulo estrecho sin tratar.',
      pronostico: 'El daño por etambutol suele revertir si se suspende pronto. El de hidroxicloroquina no revierte: el leve suele estabilizarse al suspenderla y el grave puede avanzar por años.',
      algoritmo: ['¿Qué toma?', 'Dosis por kilo y riñón', 'Preguntar por la visión', '¿Dolor o halos? Hoy', '¿Colores apagados? Suspender etambutol', 'Fecha de la próxima revisión']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Escribe siempre en la nota la agudeza visual de cada ojo. Es lo que permite saber después si empeoró.',
    parametros: [
      'Conjuntivitis: volver si duele, baja la visión o sigue igual a los 7 días',
      'Abrasión: revisión diaria hasta que cierre',
      'Hipema: visión, presión del ojo y resangrado durante 10 días',
      'Uveítis y escleritis: oftalmología marca las citas; el internista revisa la causa y los efectos del corticoide',
      'Oclusión arterial: vía de ictus, prevención secundaria y retina en las semanas siguientes',
      'Persona sedada o en terapia intensiva: cerrar y lubricar los párpados; revisar la córnea cada día',
      'Candidemia: retina revisada por oftalmología aunque no haya síntomas'
    ],
    criterios_uci_general: 'Pérdida súbita de visión, sustancia química, perforación, pupila media y fija con dolor, papila hinchada en ambos ojos o visión que se va y regresa después de los 50 años.',
    criterios_tips_general: 'No recetar gotas con corticoide sin que oftalmología haya visto el ojo. No dar anestésico en gotas para la casa. No llamar conjuntivitis a un ojo que ve menos.',
    criterios_trasplante_general: 'Ahora: química, perforación, glaucoma agudo, oclusión arterial, arteritis. Hoy: queratitis, uveítis, herpes, hipema, cortina visual. En 24 horas: escleritis, destellos nuevos. En semanas: ojo seco que no cede, epiescleritis que recurre.',
    prevencion: '<strong>Lentes de contacto:</strong> no dormir, nadar ni bañarse con ellos; nada de agua de la llave. <strong>Trabajo:</strong> lentes de protección. <strong>Diabetes:</strong> retina cada año. <strong>Hidroxicloroquina:</strong> dosis por kilo y revisión programada. <strong>Vacuna:</strong> zóster según edad y riesgo.'
  }
};

export const compCites = {
  'Conjuntivitis viral': { definicion: [3], epidemiologia: [3], clinica: [1, 3], criterios_dx: [1, 3], tx_medico: [1, 3], pronostico: [1] },
  'Conjuntivitis bacteriana': { definicion: [1, 3], criterios_dx: [1], tx_farmacologico: [2, 28], criterios_trasplante: [2], pronostico: [4] },
  'Conjuntivitis por gonococo y clamidia': { criterios_dx: [3], laboratorio: [3, 5], tx_medico: [5], tx_farmacologico: [3, 5], criterios_uci: [3] },
  'Ojo que pica o arde: alergia, ojo seco y blefaritis': { clinica: [1, 3], factores_riesgo: [27], criterios_dx: [1, 3], tx_medico: [1, 27], tx_farmacologico: [3, 27] },
  'Hemorragia subconjuntival': { definicion: [1], criterios_dx: [1], pronostico: [1] },
  'Queratitis infecciosa y lentes de contacto': { definicion: [6], factores_riesgo: [6], clinica: [2, 6], criterios_dx: [1, 6], laboratorio: [6], tx_farmacologico: [6, 28] },
  'Herpes en el ojo: simple y zóster': { criterios_dx: [1, 2, 6], laboratorio: [6], tx_farmacologico: [6], criterios_tips: [6, 28], pronostico: [6] },
  'Uveítis anterior aguda': { definicion: [8], clinica: [1, 8], criterios_dx: [1, 8], laboratorio: [8], imagen: [8], dx_diferencial: [7, 8], tx_farmacologico: [1, 7, 8] },
  'Epiescleritis': { epidemiologia: [1], clinica: [1], criterios_dx: [1], tx_medico: [1], tx_farmacologico: [1], pronostico: [1] },
  'Escleritis': { epidemiologia: [9], clinica: [1, 8], criterios_dx: [1, 8], laboratorio: [1, 8], dx_diferencial: [8], tx_farmacologico: [1, 8, 9], criterios_uci: [8] },
  'Glaucoma agudo por cierre angular': { factores_riesgo: [11], clinica: [2, 11], criterios_dx: [1, 2], dx_diferencial: [11], tx_farmacologico: [1, 10, 11, 28], tx_intervencionista: [1, 10], criterios_tips: [28] },
  'Endoftalmitis': { definicion: [1], factores_riesgo: [1, 13], criterios_dx: [1, 13], laboratorio: [13], dx_diferencial: [13], tx_medico: [13], tx_farmacologico: [1], tx_intervencionista: [1], pronostico: [13] },
  'Golpe en el ojo: abrasión, cuerpo extraño e hipema': { clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [1] },
  'Quemadura química': { definicion: [12], epidemiologia: [12], criterios_dx: [12], tx_medico: [1, 12], tx_farmacologico: [12], criterios_tips: [12] },
  'Oclusión de la arteria central de la retina': { definicion: [14], epidemiologia: [14], clinica: [14], criterios_dx: [14, 17], laboratorio: [14], imagen: [14], complementarios: [14], tx_medico: [14], tx_farmacologico: [15, 16, 17], criterios_tips: [14], criterios_uci: [14], seguimiento_ambulatorio: [14] },
  'Arteritis de células gigantes en el ojo': { clinica: [18], criterios_dx: [18], laboratorio: [18], tx_farmacologico: [18, 29], criterios_tips: [18], pronostico: [18] },
  'Destellos, moscas y desprendimiento de retina': { epidemiologia: [19], factores_riesgo: [20], criterios_dx: [19], tx_intervencionista: [19], seguimiento_ambulatorio: [19, 20] },
  'Neuritis óptica y papila hinchada': { definicion: [21, 22], clinica: [21], criterios_dx: [21], laboratorio: [21], imagen: [21], tx_farmacologico: [21], pronostico: [21] },
  'El ojo en la diabetes y la hipertensión': { criterios_dx: [23], tx_medico: [23, 24], pronostico: [23] },
  'Sífilis ocular': { definicion: [25], epidemiologia: [25], criterios_dx: [5, 25], laboratorio: [5], tx_farmacologico: [5, 25] },
  'Fármacos que dañan el ojo': { factores_riesgo: [26], criterios_dx: [11, 26, 28], complementarios: [26], dx_diferencial: [11, 28], pronostico: [26, 28] }
};

export const estigmasTitulo = 'Frases que orientan';
export const estigmas = [
  { s: '«Amanecí con el ojo lleno de sangre, pero no me duele»', p: 'Hemorragia subconjuntival', desc: 'Medir la presión arterial, preguntar por anticoagulantes y tranquilizar.' },
  { s: '«Me quité los lentes de contacto y me duele más»', p: 'Queratitis', desc: 'Buscar una mancha blanca en la córnea. Oftalmología hoy.' },
  { s: '«Veo círculos de colores en las luces y tengo vómito»', p: 'Glaucoma agudo', desc: 'Mirar la pupila antes de llamarlo migraña.' },
  { s: '«Se me apagó un ojo de golpe, sin dolor»', p: 'Oclusión arterial', desc: 'Es un ictus. Anotar la hora de inicio.' },
  { s: '«Veo una cortina negra que sube»', p: 'Desprendimiento de retina', desc: 'Oftalmología hoy, aunque el centro se vea bien.' },
  { s: '«Se me nubla el ojo unos minutos y me duele al masticar»', p: 'Arteritis de células gigantes', desc: 'Corticoide ya. No esperar la biopsia.' },
  { s: '«El rojo se ve apagado y me duele al mover el ojo»', p: 'Neuritis óptica', desc: 'Pupilas, colores y resonancia.' }
];

export const escalaRefs = {
  'Ojo rojo: ¿cuándo referir? (calculadora disponible)': [1, 2],
  'Pérdida súbita de visión (calculadora disponible)': [14, 18, 19, 21],
  'Oclusión de la arteria de la retina (calculadora disponible)': [14, 15, 16, 17, 18],
  'Uveítis y escleritis: qué estudiar (calculadora disponible)': [1, 8, 9],
  'Fármacos que dañan el ojo (calculadora disponible)': [11, 26, 28]
};
export const escalaCalc = {
  'Ojo rojo: ¿cuándo referir? (calculadora disponible)': 'oftRojo',
  'Pérdida súbita de visión (calculadora disponible)': 'oftVision',
  'Oclusión de la arteria de la retina (calculadora disponible)': 'oftOclusion',
  'Uveítis y escleritis: qué estudiar (calculadora disponible)': 'oftInflamacion',
  'Fármacos que dañan el ojo (calculadora disponible)': 'oftFarmaco'
};

export const compGroups = [
  { title: 'Ojo rojo de consulta', items: ['Conjuntivitis viral', 'Conjuntivitis bacteriana', 'Conjuntivitis por gonococo y clamidia', 'Ojo que pica o arde: alergia, ojo seco y blefaritis', 'Hemorragia subconjuntival', 'Epiescleritis'] },
  { title: 'Ojo rojo que amenaza la visión', items: ['Queratitis infecciosa y lentes de contacto', 'Herpes en el ojo: simple y zóster', 'Uveítis anterior aguda', 'Escleritis', 'Glaucoma agudo por cierre angular', 'Endoftalmitis'] },
  { title: 'Golpes y químicos', items: ['Golpe en el ojo: abrasión, cuerpo extraño e hipema', 'Quemadura química'] },
  { title: 'Pérdida de visión', items: ['Oclusión de la arteria central de la retina', 'Arteritis de células gigantes en el ojo', 'Destellos, moscas y desprendimiento de retina', 'Neuritis óptica y papila hinchada'] },
  { title: 'El ojo en la enfermedad sistémica', items: ['El ojo en la diabetes y la hipertensión', 'Sífilis ocular', 'Fármacos que dañan el ojo'] }
];

export const complicacionesIntro = 'Veintiuna fichas en cinco grupos. Empieza por la visión, el dolor y la pupila: casi siempre basta para saber si se queda contigo o se refiere hoy.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se reconoce',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Otros estudios y medidas',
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

export const diagnosticoIntro = 'Cartilla de visión, linterna, fluoresceína y presión arterial resuelven la primera consulta. La lámpara de hendidura la usa oftalmología.';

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
  root: { title: '¿Rojo o no ve?', color: '#2f6673', target: 'definicion' },
  branches: [
    { title: 'Ojo rojo, ve bien', sub: 'Sin dolor intenso', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Agua o pus', sub: 'Conjuntivitis', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Mancha de sangre', sub: 'Subconjuntival', color: '#a83a3a', target: 'complicaciones' },
      { title: 'Comezón o ardor', sub: 'Alergia, ojo seco', color: '#4a7a5c', target: 'complicaciones' }
    ] },
    { title: 'Ojo rojo con alarma', sub: 'Referir hoy', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Pupila fija', sub: 'Glaucoma agudo', color: '#7a2e2e', target: 'complicaciones' },
      { title: 'Pupila pequeña', sub: 'Uveítis', color: '#5a3a7a', target: 'complicaciones' },
      { title: 'Mancha blanca', sub: 'Queratitis', color: '#8c4a2e', target: 'complicaciones' }
    ] },
    { title: 'Dejó de ver', sub: '¿Duele?', color: '#3d4a7a', target: 'complicaciones', leaves: [
      { title: 'Segundos, sin dolor', sub: 'Vía de ictus', color: '#7a1f3d', target: 'complicaciones' },
      { title: 'Cortina', sub: 'Retina', color: '#3d4a7a', target: 'complicaciones' },
      { title: 'Días, con dolor', sub: 'Neuritis óptica', color: '#4a3a6b', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2], laboratorio: [3, 8, 18], no_invasivos: [1, 2, 17], imagen: [8, 14, 21] };
export const clasificacionCite = [1, 2];
export const seguimientoCite = [1, 13, 14];
export const figurasDefinicion = ['signos'];
export const figurasClasificacion = ['perdida'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#5a3a7a';
const caja = (y, h, t1, t2, color, x = 6, w = 468) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 16}" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 16}" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const fila = (y, t, a, b, c) => `
  <line x1="6" y1="${y + 30}" x2="474" y2="${y + 30}" stroke="var(--line)"/>
  <text x="8" y="${y + 20}" font-size="13.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="104" y="${y + 20}" font-size="13" fill="var(--ink)">${a}</text>
  <text x="230" y="${y + 20}" font-size="13" fill="var(--ink)">${b}</text>
  <text x="358" y="${y + 20}" font-size="13" fill="var(--ink)">${c}</text>`;
const cab = (a, b, c, ca, cb, cc) => `
  <rect x="98" y="4" width="122" height="32" rx="6" fill="${ca}"/><text x="159" y="25" font-size="13.5" font-weight="700" fill="#fff" text-anchor="middle">${a}</text>
  <rect x="226" y="4" width="122" height="32" rx="6" fill="${cb}"/><text x="287" y="25" font-size="13.5" font-weight="700" fill="#fff" text-anchor="middle">${b}</text>
  <rect x="354" y="4" width="120" height="32" rx="6" fill="${cc}"/><text x="414" y="25" font-size="13.5" font-weight="700" fill="#fff" text-anchor="middle">${c}</text>`;
// Ojo de frente: esclera, enrojecimiento, iris y pupila.
const ojo = (cx, cy, rojo, pupila) => `
  <path d="M${cx - 66} ${cy} Q${cx} ${cy - 56} ${cx + 66} ${cy} Q${cx} ${cy + 56} ${cx - 66} ${cy} Z" fill="#f4f1ec" stroke="var(--ink-dim)" stroke-width="1.5"/>
  ${rojo}
  <circle cx="${cx}" cy="${cy}" r="22" fill="#6b4a2e"/>${pupila}`;
const vasos = (cx, cy) => [[-60, 0, -36, -5], [-56, 7, -34, 9], [-50, -11, -32, -13], [60, 0, 36, 5], [56, -7, 34, -9], [50, 11, 32, 13]].map(([a, b, c, d]) => `<path d="M${cx + a} ${cy + b} Q${cx + (a + c) / 2} ${cy + b - 5} ${cx + c} ${cy + d}" stroke="#c0392b" stroke-width="1.8" fill="none"/>`).join('');
const halo = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="25.5" fill="none" stroke="#c0392b" stroke-width="7" opacity="0.65"/>`;

export const figuras = {
  'signos': {
    titulo: 'Tres ojos rojos: mira la pupila',
    fuente: 'Revisión de ojo rojo, 2025 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="oft-s-t oft-s-d">
      <title id="oft-s-t">Conjuntivitis, uveítis y glaucoma agudo</title>
      <desc id="oft-s-d">Conjuntivitis: rojo en la periferia, pupila normal, sin dolor, ve bien, se trata en consulta. Uveítis: rojo alrededor de la córnea, pupila pequeña e irregular, dolor con la luz, ve borroso, se refiere hoy. Glaucoma agudo: rojo difuso, pupila media y fija, dolor intenso con vómito, ve mal con halos, se refiere de inmediato.</desc>
      ${ojo(82, 48, vasos(82, 48), '<circle cx="82" cy="48" r="8" fill="#111"/>')}
      ${ojo(240, 48, halo(240, 48), '<path d="M236 45 L240 43 L244 46 L243 51 L238 52 Z" fill="#111"/>')}
      ${ojo(398, 48, halo(398, 48) + vasos(398, 48), '<ellipse cx="398" cy="48" rx="13" ry="15" fill="#111"/><circle cx="398" cy="48" r="22" fill="#cfd8dc" opacity="0.35"/>')}
      <text x="82" y="112" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Conjuntivitis</text>
      <text x="240" y="112" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Uveítis</text>
      <text x="398" y="112" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Glaucoma agudo</text>
      ${[['Pupila normal', 'Pequeña, irregular', 'Media y fija'], ['Rojo en la periferia', 'Rojo junto al iris', 'Rojo difuso'], ['Molestia leve', 'Duele con la luz', 'Dolor y vómito'], ['Ve bien', 'Ve borroso', 'Halos, ve mal']].map((r, i) => r.map((t, j) => `<text x="${82 + j * 158}" y="${138 + i * 26}" font-size="13.5" fill="var(--ink)" text-anchor="middle">${t}</text>`).join('') + `<line x1="6" y1="${146 + i * 26}" x2="474" y2="${146 + i * 26}" stroke="var(--line)"/>`).join('')}
      <rect x="10" y="246" width="144" height="34" rx="7" fill="${VERDE}"/><text x="82" y="268" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">Consulta</text>
      <rect x="168" y="246" width="144" height="34" rx="7" fill="${MORADO}"/><text x="240" y="268" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">Referir hoy</text>
      <rect x="326" y="246" width="144" height="34" rx="7" fill="${ROJO}"/><text x="398" y="268" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">Referir ya</text>
    </svg>`
  },
  'conjuntivitis': {
    titulo: 'Conjuntivitis: tres formas comunes',
    fuente: 'Revisiones de 2020 y 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 208" role="img" aria-labelledby="oft-c-t oft-c-d">
      <title id="oft-c-t">Conjuntivitis viral, bacteriana y alérgica</title>
      <desc id="oft-c-d">Viral: secreción acuosa, uno y luego el otro ojo, con catarro y ganglio, se trata con frío y lágrimas. Bacteriana: pus que pega los párpados, uno o dos ojos, esperar 3 días o antibiótico. Alérgica: agua o moco claro, los dos ojos, comezón y rinitis, antihistamínico en gotas.</desc>
      ${cab('Viral', 'Bacteriana', 'Alérgica', VERDE, AMBAR, AZUL)}
      ${fila(40, 'Secreción', 'Agua', 'Pus, pega párpados', 'Agua, moco claro')}
      ${fila(72, 'Ojos', 'Uno, luego otro', 'Uno o los dos', 'Los dos')}
      ${fila(104, 'La pista', 'Catarro, ganglio', 'Costra al despertar', 'Comezón')}
      ${fila(136, 'Dura', '2 a 4 semanas', '5 a 7 días', 'Con el alérgeno')}
      ${fila(168, 'Se trata', 'Frío, lágrimas', 'Esperar o gotas', 'Antihistamínico')}
    </svg>`
  },
  'cornea': {
    titulo: 'La córnea pintada con fluoresceína',
    fuente: 'Revisión de queratitis infecciosa, 2022 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 214" role="img" aria-labelledby="oft-k-t oft-k-d">
      <title id="oft-k-t">Abrasión, úlcera bacteriana y úlcera por herpes simple</title>
      <desc id="oft-k-d">Abrasión: zona verde de borde nítido sin mancha blanca, antibiótico y revisión diaria. Bacteriana: mancha blanca con defecto encima, oftalmología hoy. Herpes simple: figura verde en rama con extremos en botón, antiviral y nunca corticoide.</desc>
      ${[82, 240, 398].map(x => `<circle cx="${x}" cy="66" r="54" fill="#33506b" stroke="var(--ink-dim)" stroke-width="1.5"/><circle cx="${x}" cy="66" r="16" fill="#101820"/>`).join('')}
      <path d="M58 40 L96 34 L104 58 L74 64 Z" fill="#7be36b" opacity="0.9"/>
      <ellipse cx="250" cy="78" rx="25" ry="21" fill="#7be36b" opacity="0.55"/><ellipse cx="250" cy="78" rx="17" ry="14" fill="#f4f1ec"/>
      <g stroke="#7be36b" stroke-width="4" fill="none" stroke-linecap="round"><path d="M370 92 L388 74 L404 66 L424 42"/><path d="M388 74 L380 54"/><path d="M404 66 L426 74"/><path d="M414 54 L402 40"/></g>
      ${[[370, 92], [424, 42], [380, 54], [426, 74], [402, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="#7be36b"/>`).join('')}
      <text x="82" y="144" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Abrasión</text>
      <text x="240" y="144" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Bacteriana</text>
      <text x="398" y="144" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Herpes simple</text>
      <text x="82" y="166" font-size="13.5" fill="var(--ink)" text-anchor="middle">Borde nítido</text>
      <text x="240" y="166" font-size="13.5" fill="var(--ink)" text-anchor="middle">Mancha blanca</text>
      <text x="398" y="166" font-size="13.5" fill="var(--ink)" text-anchor="middle">En rama</text>
      <text x="82" y="190" font-size="13.5" font-weight="700" fill="var(--ink-dim)" text-anchor="middle">Revisión diaria</text>
      <text x="240" y="190" font-size="13.5" font-weight="700" fill="var(--ink-dim)" text-anchor="middle">Oftalmología hoy</text>
      <text x="398" y="190" font-size="13.5" font-weight="700" fill="var(--ink-dim)" text-anchor="middle">Nunca corticoide</text>
    </svg>`
  },
  'perdida': {
    titulo: 'Pérdida súbita de visión: por dónde empezar',
    fuente: 'Dibujo propio, con las fuentes de cada ficha.',
    html: `<svg viewBox="0 0 480 314" role="img" aria-labelledby="oft-p-t oft-p-d">
      <title id="oft-p-t">Causas de pérdida súbita de visión</title>
      <desc id="oft-p-d">Segundos y sin dolor: oclusión arterial, vía de ictus. Cincuenta años o más con dolor de cabeza o al masticar: arteritis, corticoide ya. Destellos, moscas y cortina: desgarro o desprendimiento de retina. Días y dolor al mover el ojo: neuritis óptica. Dolor intenso, ojo rojo y vómito: glaucoma agudo. La misma mitad en los dos ojos: ictus cerebral.</desc>
      ${caja(4, 46, 'Segundos, un ojo, sin dolor', 'Oclusión arterial: vía de ictus', ROJO)}
      ${caja(56, 46, '50 años o más, dolor al masticar', 'Arteritis: corticoide ya, biopsia después', ROJO)}
      ${caja(108, 46, 'Destellos, moscas, cortina', 'Retina: oftalmología hoy', AZUL)}
      ${caja(160, 46, 'Días, duele al mover el ojo', 'Neuritis óptica: colores, pupila, resonancia', MORADO)}
      ${caja(212, 46, 'Dolor intenso, ojo rojo, vómito', 'Glaucoma agudo: bajar la presión ya', ROJO)}
      ${caja(264, 46, 'La misma mitad en los dos ojos', 'Es cerebral: vía de ictus', AMBAR)}
    </svg>`
  },
  'fondo': {
    titulo: 'Retina en la hipertensión: tres grados',
    fuente: 'Clasificación de Wong y Mitchell (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 226" role="img" aria-labelledby="oft-f-t oft-f-d">
      <title id="oft-f-t">Retinopatía hipertensiva leve, moderada y grave</title>
      <desc id="oft-f-d">Leve: arterias delgadas y cruces marcados, controlar la presión. Moderada: hemorragias, manchas algodonosas y exudados. Grave: lo anterior con la papila hinchada de borde borroso. Con presión muy alta, la moderada y la grave son emergencia hipertensiva.</desc>
      ${[82, 240, 398].map((x, i) => `<circle cx="${x}" cy="68" r="60" fill="#c96f3a" stroke="var(--ink-dim)" stroke-width="1.5"/>
        <g fill="none" stroke-linecap="round"><path d="M${x - 24} 68 Q${x} 30 ${x + 42} 28" stroke="#7a1f1f" stroke-width="4.5"/><path d="M${x - 24} 68 Q${x} 106 ${x + 42} 108" stroke="#7a1f1f" stroke-width="4.5"/><path d="M${x - 24} 68 Q${x + 10} 48 ${x + 34} 18" stroke="#e6a08a" stroke-width="2"/><path d="M${x - 24} 68 Q${x + 10} 88 ${x + 34} 118" stroke="#e6a08a" stroke-width="2"/></g>
        ${i === 2 ? `<circle cx="${x - 26}" cy="68" r="17" fill="#f3d9a4" opacity="0.55"/><circle cx="${x - 26}" cy="68" r="12" fill="#f3d9a4" opacity="0.8"/>` : `<circle cx="${x - 26}" cy="68" r="10" fill="#f7e3b0" stroke="#fff3d0"/>`}
        ${i > 0 ? `<path d="M${x + 6} 58 l9 -4 M${x + 20} 90 l9 5 M${x - 6} 98 l7 6" stroke="#5a0f0f" stroke-width="4" stroke-linecap="round"/><ellipse cx="${x + 28}" cy="56" rx="8" ry="5.5" fill="#fff" opacity="0.85"/><ellipse cx="${x + 4}" cy="84" rx="7" ry="5" fill="#fff" opacity="0.85"/><circle cx="${x + 36}" cy="74" r="2.4" fill="#ffe97a"/><circle cx="${x + 42}" cy="80" r="2.4" fill="#ffe97a"/>` : ''}`).join('')}
      <text x="82" y="152" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Leve</text>
      <text x="240" y="152" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Moderada</text>
      <text x="398" y="152" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Grave</text>
      <text x="82" y="174" font-size="13.5" fill="var(--ink)" text-anchor="middle">Arterias delgadas</text>
      <text x="240" y="174" font-size="13.5" fill="var(--ink)" text-anchor="middle">Hemorragias, manchas</text>
      <text x="398" y="174" font-size="13.5" fill="var(--ink)" text-anchor="middle">Papila hinchada</text>
      <rect x="168" y="188" width="302" height="32" rx="7" fill="${ROJO}"/><text x="319" y="209" font-size="13.5" font-weight="700" fill="#fff" text-anchor="middle">Con presión muy alta: emergencia</text>
      <rect x="10" y="188" width="144" height="32" rx="7" fill="${VERDE}"/><text x="82" y="209" font-size="13.5" font-weight="700" fill="#fff" text-anchor="middle">Controlar</text>
    </svg>`
  }
};
