// topics/tiroiditis-posparto/content.js - Tiroiditis posparto para el internista: reconocer la fase, separar de Graves e hipófisis, tratar y retirar.
//
// Alcance: fases, diagnóstico diferencial, lactancia, levotiroxina (a quién, retiro, la iniciada en el embarazo), a quién vigilar, siguiente embarazo.
//   Fuera, porque tienen su tema: tratamiento completo de Graves y las otras tiroiditis (hipertiroidismo-tiroiditis), hipotiroidismo crónico
//   (hipotiroidismo), hipofisitis y Sheehan (trastornos-hipofisarios), crisis tirotóxica (urgencias-tiroideas), depresión (depresion-ansiedad).
//
// Fuentes: [1] revisión AAFP 2021, [2] guía ATA de hipertiroidismo 2016, [3] cohorte danesa 2026, [4] cohorte italiana 2020, [5] opinión de experto 2015,
//   [6] revisión de Graves posparto 2019, [7] editorial sobre las guías RCOG 2025 y ATA 2026, [8] estudio de síntomas 2014, [9] revisión 2024,
//   [10] revisión sistemática de depresión 2022, [11] retiro de levotiroxina 2025, [12] y [13] casos que imitaron falla de hipófisis, [14] guía ATA de levotiroxina 2014.
//
// Avisos de lectura:
//   - Las guías RCOG 2025 y ATA 2026 no se leyeron de forma directa: solo se usa lo que dice [7].
//   - Ninguna fuente da una dosis de levotiroxina propia de la tiroiditis posparto. Se dice en la ficha.
//   - Leche y gammagrafía: [2] pide 3 días con tecnecio y 5 con yodo 123; [6] pide 24 horas y 3 a 4 días; [1] la contraindica. Se usa el plazo más largo.
//   - Repetición en otro embarazo: 70 % en [1] y 42 % en [12]. Hipotiroidismo permanente: 15 a 50 % en [1], 20 a 30 % en [9] y 54 % en [4]. Se muestran.
//   - Cuándo intentar el retiro: 12 meses en [1]; de 6 a 12 meses tras iniciarla en [3].
//   - Calendario de TSH: semanas 6 a 12 en [9]. La cohorte [4] midió a las 6 semanas y a los 3, 6 y 12 meses. El experto que cita [4] pide TSH a los
//     3 meses y la repite a los 6 y 9 solo si los antiperoxidasa son negativos. Se usa: semanas 6 a 12, y 6 y 12 meses en riesgo alto.

export const meta = {
  id: 'tiroiditis-posparto',
  titulo: 'Tiroiditis posparto',
  accent: '#3d6a7a'
};

export const definicionText = `<p style="margin:0 0 14px;">Es una inflamación autoinmune e indolora de la tiroides, en el año que sigue a un parto o a una pérdida del embarazo. La glándula se rompe y deja escapar la hormona que tenía guardada. Primero hay hormona de más. Después la reserva se acaba y falta.</p>
<p style="margin:0 0 14px;">Ocurre en 5 a 10 de cada 100 mujeres. Pasa inadvertida porque el cansancio, la caída de pelo y el ánimo bajo se atribuyen al puerperio. <strong>Una TSH resuelve la duda.</strong></p>
<p style="margin:0;">Tres errores hacen daño: dar antitiroideos, no reconocer una enfermedad de Graves, y dejar la levotiroxina de por vida sin intentar retirarla.</p>`;

export const definicionCite = [1, 2, 3, 8];

export const bibliografia = [
  'Martinez Quintero B, Yazbeck C, Sweeney LB. Thyroiditis: Evaluation and Treatment. Am Fam Physician. 2021;104(6):609-617.',
  'Ross DS, Burch HB, Cooper DS, et al. 2016 American Thyroid Association guidelines for diagnosis and management of hyperthyroidism and other causes of thyrotoxicosis. Thyroid. 2016;26(10):1343-1421.',
  'Juul Thomsen M, Uldall Torp NM, Karmisholt J, Andersen S, Andersen SL. Postpartum thyroiditis in Denmark: a nationwide cohort study during 20 years. Endocr Connect. 2026;15(12):e260544. doi:10.1530/EC-26-0544.',
  'Benvenga S. Targeted Antenatal Screening for Predicting Postpartum Thyroiditis and Its Evolution Into Permanent Hypothyroidism. Front Endocrinol (Lausanne). 2020;11:220. doi:10.3389/fendo.2020.00220.',
  'Stagnaro-Green A. Postpartum Management of Women Begun on Levothyroxine during Pregnancy. Front Endocrinol (Lausanne). 2015;6:183. doi:10.3389/fendo.2015.00183.',
  'Croce L, Di Dalmazi G, Orsolini F, et al. Graves\' Disease and the Post-partum Period: An Intriguing Relationship. Front Endocrinol (Lausanne). 2019;10:853. doi:10.3389/fendo.2019.00853.',
  'Athanasiadou KI, Peppa M, Kalantaridou SN, Paschou SA. Navigating the RCOG 2025 and ATA 2026 guideline updates on the management of thyroid disorders during pregnancy. Case Rep Womens Health. 2026;51:e00827. doi:10.1016/j.crwh.2026.e00827.',
  'Groer M, Jevitt C. Symptoms and Signs Associated with Postpartum Thyroiditis. J Thyroid Res. 2014;2014:531969. doi:10.1155/2014/531969.',
  'Rosenberger KD, Parker N. Updates on thyroid disorders in pregnancy and the postpartum period. Nurse Pract. 2024;49(2):31-37. doi:10.1097/01.NPR.0000000000000130.',
  'Schmidt PMS, Longoni A, Pinheiro RT, Assis AM. Postpartum depression in maternal thyroidal changes. Thyroid Res. 2022;15(1):6. doi:10.1186/s13044-022-00124-6.',
  'Tsukamoto Y, Hidaka Y, Fukuda Y, Wada Y, Okamoto K, Okamoto Y. Postpartum thyroid function following LT4 treatment from infertility treatment to delivery in women with subclinical hypothyroidism or high-normal TSH: a retrospective study. BMC Endocr Disord. 2025;25(1):189. doi:10.1186/s12902-025-02002-2.',
  'Oyibo SO, Green OS, Laliwala NM, Sagi SV. Biochemical transition during triphasic postpartum thyroiditis: confusion with central hypothyroidism. Endocrinol Diabetes Metab Case Rep. 2021;2021. doi:10.1530/EDM-21-0069.',
  'Kang JR, Cox R, Kluesner J. Postpartum Thyroiditis Mimicking Central Hypothyroidism: The Perfect Thyming. Cureus. 2023. doi:10.7759/cureus.42630.',
  'Jonklaas J, Bianco AC, Bauer AJ, et al. Guidelines for the treatment of hypothyroidism: prepared by the American Thyroid Association task force on thyroid hormone replacement. Thyroid. 2014;24(12):1670-1751.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Pide TSH y T4 libre', tituloB: 'Piensa en otra causa',
      compensada: 'En el primer año tras un parto o una pérdida: palpitaciones, calor, temblor o nervios. Cansancio intenso, frío, piel seca, estreñimiento o mala memoria. Aumento de peso o caída de pelo que preocupan. Poca leche. Depresión. Crecimiento del cuello sin dolor.',
      descompensada: 'Tiroides que duele: tiroiditis subaguda o infección. Ojos saltones o soplo tiroideo: Graves. Hemorragia grave en el parto, sin leche, con cefalea o visión alterada: hipófisis. Fiebre con confusión y taquicardia: crisis tirotóxica, urgencias ya.'
    },
    laboratorio: [
      { prueba: 'TSH y T4 libre', utilidad: 'Siempre las dos juntas. La TSH sola engaña en el paso de una fase a otra.' },
      { prueba: 'Anticuerpos contra el receptor de TSH', utilidad: 'Con TSH baja. Claramente positivos: Graves. Apenas positivos: también se ven en la tiroiditis.' },
      { prueba: 'Anticuerpos antiperoxidasa', utilidad: 'Positivos en 7 de cada 10. Apoyan el diagnóstico; negativos no lo descartan.' },
      { prueba: 'T3 total y T4 total', utilidad: 'T3 en ng/dL entre T4 en µg/dL. Más de 20 orienta a Graves; menos de 20, a tiroiditis.' },
      { prueba: 'Proteína C reactiva y velocidad de sedimentación', utilidad: 'Normales en la tiroiditis posparto. Altas hacen pensar en la subaguda.' }
    ],
    no_invasivos: [
      { metodo: 'TSH baja y T4 alta', interpretacion: 'Fase de hormona alta, o Graves', cutoff: 'Pedir anticuerpos contra el receptor de TSH' },
      { metodo: 'TSH baja o normal y T4 baja', interpretacion: 'Paso entre fases, o hipófisis', cutoff: 'Cortisol hoy y repetir en 1 semana' },
      { metodo: 'TSH alta y T4 baja', interpretacion: 'Fase de hormona baja', cutoff: 'Levotiroxina si hay síntomas, lactancia, plan de embarazo o TSH mayor de 10' },
      { metodo: 'TSH alta y T4 normal', interpretacion: 'Fase de hormona baja, leve', cutoff: 'Vigilar o tratar, según el caso' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido con Doppler', hallazgos: 'Primera opción en quien lacta: sin radiación. Mucho flujo orienta a Graves y poco a tiroiditis, pero hay excepciones.' },
      { modalidad: 'Captación o gammagrafía', hallazgos: 'Baja en la tiroiditis y alta en Graves. Casi nunca hace falta. En quien lacta obliga a desechar leche.' },
      { modalidad: 'Resonancia de hipófisis', hallazgos: 'Solo si la T4 sigue baja sin que suba la TSH, o si faltan otras hormonas.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Se ordena por la fase del día de la consulta, porque de ella depende el tratamiento. Solo 1 de cada 4 mujeres pasa por las tres fases. La mayoría tiene una sola.',
    escalas: [
      { nombre: 'TSH alterada después del parto: ¿qué fase es? (calculadora disponible)', componentes: 'TSH, T4 libre, meses, dolor y datos de alarma.', formula: 'La combinación de TSH y T4 libre da la fase.', interpretacion: 'T4 baja sin TSH alta obliga a pensar en la hipófisis.' },
      { nombre: '¿Graves o tiroiditis posparto? (calculadora disponible)', componentes: 'Inicio, anticuerpos, razón T3/T4, Doppler, ojos y duración.', formula: 'Ojos saltones, soplo o anticuerpos claramente positivos: Graves.', interpretacion: 'Cambia el tratamiento: solo Graves mejora con antitiroideos.' },
      { nombre: '¿A quién vigilar la tiroides tras el parto? (calculadora disponible)', componentes: 'Síntomas, episodio previo, anticuerpos y autoinmunidad.', formula: 'Síntomas: hoy. Riesgo: TSH entre las semanas 6 y 12.', interpretacion: 'Sin factores no se busca de rutina.' },
      { nombre: 'Levotiroxina iniciada en el embarazo: ¿qué dosis tras el parto? (calculadora disponible)', componentes: 'Motivo, anticuerpos y dosis final.', formula: 'Suspender, bajar a la mitad o a dos tercios.', interpretacion: 'TSH a las 6 semanas del parto.' },
      { nombre: '¿Ya se puede retirar la levotiroxina? (calculadora disponible)', componentes: 'Meses desde el parto, TSH, embarazo y lactancia.', formula: 'Desde los 12 meses, sin lactar y sin planes de embarazo.', interpretacion: 'Bajar poco a poco, con TSH cada 4 a 8 semanas.' },
      { nombre: 'Tiroides y lactancia: fármaco o estudio (calculadora disponible)', componentes: 'Fármaco o estudio.', formula: 'Sí, solo en Graves, o no.', interpretacion: 'Casi nunca hay que suspender la lactancia.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Fase de hormona alta', color: '#8a6a2e',
      definicion: 'La glándula inflamada suelta la hormona que tenía guardada. No fabrica de más. Por eso es breve y suele ser leve.',
      epidemiologia: 'Empieza entre 1 y 6 meses después del parto y dura de 2 a 3 meses. En una serie de 371 casos fue la única fase en 32 %.',
      clinica: 'Palpitaciones, calor, temblor, nervios, pérdida de peso rápida. Muchas no notan nada. Cuello sin dolor.',
      criterios_dx: 'TSH baja con T4 libre alta o normal, en el primer año, sin dolor y sin datos de Graves.',
      laboratorio: 'TSH, T4 libre y anticuerpos contra el receptor de TSH. Repetir TSH y T4 libre cada 4 a 8 semanas.',
      dx_diferencial: 'Graves, sobre todo si empieza después de los 6 meses y medio o dura más de 3 meses.',
      tx_medico: 'Explicar que cede sola y que después puede faltar hormona. Dejar por escrito la fecha del siguiente control.',
      tx_farmacologico: 'Solo si hay síntomas: propranolol 10 a 20 mg cada 8 horas, y ajustar. Suspender al ceder. Antes, preguntar por asma.',
      criterios_uci: 'Fiebre, confusión, arritmia o insuficiencia cardiaca: tratar como crisis tirotóxica y buscar otra causa.',
      criterios_tips: 'No dar metimazol, propiltiouracilo ni yodo: no hay producción que frenar.',
      algoritmo: ['TSH baja', '¿Datos de Graves?', 'Anticuerpos contra el receptor de TSH', 'Propranolol si hay síntomas', 'Repetir en 4 a 8 semanas']
    },
    {
      nombre: 'Fase de hormona baja', color: '#3d5a73',
      definicion: 'La reserva se agotó y la glándula aún no se recupera. Es la fase que más se sufre y la que más se confunde con el puerperio.',
      epidemiologia: 'Entre los 3 y los 12 meses. En 43 % de los casos es la única fase: nadie notó hormona alta antes.',
      clinica: 'Cansancio, frío, piel seca, estreñimiento, mala memoria, aumento de peso, ánimo bajo, poca leche.',
      criterios_dx: 'TSH alta. Con T4 libre baja es franca; con T4 libre normal es leve.',
      laboratorio: 'TSH y T4 libre cada 4 a 8 semanas. Antiperoxidasa una sola vez: si son positivos, sube el riesgo de que sea permanente.',
      tx_medico: 'Sin síntomas, sin lactancia, sin planes de embarazo y con TSH de 10 o menos: se puede vigilar.',
      tx_farmacologico: 'Levotiroxina si hay síntomas, lactancia, deseo de embarazo o TSH mayor de 10.',
      criterios_tips: 'No decir «es para toda la vida». La mayoría puede intentar el retiro.',
      criterios_trasplante: 'Endocrinología si la T4 está baja y la TSH no sube.',
      algoritmo: ['TSH alta', 'T4 libre', '¿Síntomas, lactancia, embarazo o TSH mayor de 10?', 'Levotiroxina o vigilar', 'TSH en 4 a 8 semanas']
    },
    {
      nombre: 'Después de una pérdida del embarazo', color: '#6b4a7a',
      definicion: 'También ocurre tras un aborto espontáneo o inducido. Es la que más se escapa, porque nadie piensa en el posparto.',
      clinica: 'Preguntar a toda mujer con TSH alterada: ¿tuvo un embarazo en los últimos 12 meses, aunque no llegara a término?',
      criterios_dx: 'Los mismos criterios que después de un parto, con el mismo plazo de 1 año.',
      laboratorio: 'TSH y T4 libre. Si aún puede haber embarazo, primero prueba de embarazo.',
      dx_diferencial: 'Duelo y depresión, que pueden coexistir. Restos de tejido placentario o mola: la hormona del embarazo muy alta estimula la tiroides.',
      tx_medico: 'Preguntar con tacto y ofrecer apoyo. Preguntar si busca otro embarazo pronto: cambia la conducta.',
      tx_farmacologico: 'Igual que después de un parto. Si busca embarazo y está en fase de hormona baja, levotiroxina.',
      algoritmo: ['TSH alterada', '¿Embarazo en el último año?', '¿Puede estar embarazada?', 'Fase', 'Plan de embarazo']
    },
    {
      nombre: '¿Cansancio normal o tiroides?', color: '#3f6b52',
      definicion: 'Los síntomas solos no distinguen. En un estudio con visitas cada mes, los síntomas eran frecuentes en todas; en la tiroiditis eran más intensos.',
      epidemiologia: 'Falta de energía: 78 % con tiroiditis y 68 % sin anticuerpos. Mala concentración grave: 13 % contra 6 %. Temblor grave: 6 % contra 2 %.',
      clinica: 'Preguntar por la intensidad y por lo que ya no puede hacer. Pesan más: falta de energía grave, frío, temblor, mala memoria y mala concentración.',
      criterios_dx: 'La lista de síntomas no se correlacionó con la TSH. Se decide con laboratorio, no con cuestionarios.',
      laboratorio: 'TSH y T4 libre. Aprovechar para pedir biometría y ferritina.',
      dx_diferencial: 'Anemia, falta de sueño, depresión, miocardiopatía periparto si hay falta de aire.',
      tx_medico: 'Tomar en serio la queja. De 26 mujeres con tiroiditis en ese estudio, solo 2 habrían consultado por sus síntomas.',
      criterios_tips: 'No atribuir al puerperio un cansancio intenso sin haber medido la TSH.',
      algoritmo: ['Escuchar', '¿Qué dejó de hacer?', 'TSH y T4 libre', 'Biometría y ferritina', 'Tamizaje de depresión']
    },
    {
      nombre: 'Graves después del parto', color: '#8c2e3a', figura: 'graves',
      definicion: 'La otra gran causa de TSH baja tras el parto. Aquí la glándula sí fabrica de más y no cede sola.',
      epidemiologia: 'El parto aumenta el riesgo de Graves de 3 a 4 veces, con pico de 3 a 12 meses. En una serie, toda hormona alta que empezó después de 6 meses y medio fue Graves.',
      factores_riesgo: ['Graves previo: recae en 84 % tras el embarazo, según una serie', 'Inicio tardío', 'Más de 3 meses de duración'],
      clinica: 'Ojos saltones o soplo sobre la tiroides: no se ven en la tiroiditis posparto. Bocio difuso y síntomas más intensos.',
      criterios_dx: 'Anticuerpos contra el receptor de TSH claramente positivos, u ojos saltones o soplo con TSH baja. Un anticuerpo apenas positivo no basta.',
      laboratorio: 'Anticuerpos contra el receptor de TSH. Razón T3/T4 mayor de 20 a favor.',
      imagen: 'Doppler con mucho flujo. La captación se reserva para la duda real.',
      tx_medico: 'Endocrinología. No hay que suspender la lactancia para tratar.',
      tx_farmacologico: 'Metimazol, hasta 20 mg al día si lacta, en tomas divididas y después de dar pecho. Dosis y seguimiento: tema Hipertiroidismo y tiroiditis.',
      criterios_tips: 'Yodo 131: no en lactancia. Tampoco dar metimazol «por si acaso» sin anticuerpos.',
      criterios_trasplante: 'Endocrinología en todos los casos. Oftalmología si hay datos en los ojos.',
      algoritmo: ['TSH baja', 'Ojos y soplo', 'Anticuerpos', 'T3/T4 y Doppler si hay duda', 'Metimazol solo si es Graves']
    },
    {
      nombre: 'T4 baja sin TSH alta: transición o hipófisis', color: '#8c2e3a', figura: 'hipofisis',
      definicion: 'Entre las dos fases, la T4 ya cayó y la TSH aún no sube. El laboratorio es idéntico al de una falla de la hipófisis.',
      clinica: 'A favor de hipófisis: hemorragia grave en el parto, no tuvo leche, cefalea, visión alterada, vómito, hipotensión. A favor de tiroiditis: lacta bien, tiene bocio, se siente estable.',
      criterios_dx: 'Repetir en días. En los dos casos publicados, la TSH pasó de 0.05 a 10.5 en 8 días, y de 0.17 a 132 en un mes: era tiroiditis.',
      laboratorio: 'Cortisol con ACTH el mismo día, sodio y glucosa. TSH y T4 libre otra vez en 1 semana. Si sigue igual: resto de las hormonas de la hipófisis.',
      imagen: 'Resonancia de hipófisis si la TSH no sube o falta otra hormona.',
      tx_medico: 'Si está estable, esperar el cortisol antes de tratar.',
      tx_farmacologico: 'Con cortisol bajo o sospecha fuerte: primero hidrocortisona, después levotiroxina. Al revés se puede provocar una crisis suprarrenal.',
      criterios_uci: 'Hipotensión, vómito, confusión o glucosa baja: hidrocortisona de inmediato, sin esperar resultados. Dosis en el tema Insuficiencia suprarrenal.',
      criterios_tips: 'No iniciar levotiroxina con T4 baja y TSH baja sin haber pensado en el cortisol.',
      criterios_trasplante: 'Endocrinología el mismo día si hay datos de hipófisis.',
      algoritmo: ['T4 baja y TSH no alta', '¿Datos de hipófisis?', 'Cortisol antes de levotiroxina', 'Repetir en 1 semana', 'Resonancia si no sube la TSH']
    },
    {
      nombre: 'Tiroides que duele', color: '#8a6a2e',
      definicion: 'La tiroiditis posparto no duele. El dolor obliga a buscar otra enfermedad.',
      clinica: 'Tiroiditis subaguda: dolor que sube a la mandíbula o al oído, tras un cuadro viral. Infección: fiebre, piel roja, aspecto grave, casi siempre un solo lado.',
      criterios_dx: 'Dolor a la palpación. La velocidad de sedimentación alta apoya la subaguda; en la posparto es normal.',
      laboratorio: 'TSH, T4 libre, velocidad de sedimentación y proteína C reactiva. Con fiebre: biometría y cultivos.',
      imagen: 'Ultrasonido: busca absceso o hemorragia en un nódulo.',
      tx_medico: 'Subaguda: antiinflamatorio, y prednisona si no cede. Esquema en el tema Hipertiroidismo y tiroiditis.',
      criterios_uci: 'Fiebre con piel roja, dificultad para tragar o para respirar: hospital el mismo día.',
      algoritmo: ['Palpar', '¿Fiebre o piel roja?', 'Velocidad de sedimentación', 'Ultrasonido', 'Tratar la causa']
    },
    {
      nombre: 'Depresión posparto y tiroides', color: '#6b4a7a',
      definicion: 'Son dos problemas frecuentes que se parecen y pueden coincidir. Uno no descarta el otro.',
      epidemiologia: 'Una revisión de 15 estudios no pudo demostrar que la tiroides cause la depresión posparto. En un estudio sueco, TSH mayor de 4 se asoció con síntomas de depresión a los 6 meses, con mucha imprecisión.',
      clinica: 'Tristeza, falta de interés, culpa, ansiedad. Preguntar siempre, de forma directa, por ideas de morir o de dañar al bebé.',
      criterios_dx: 'Escala de Edimburgo o entrevista para la depresión, y TSH para la tiroides. Se hacen las dos.',
      laboratorio: 'TSH en toda mujer con depresión posparto.',
      tx_medico: 'Tratar la depresión desde el primer día, sin esperar a la TSH. Apoyo, terapia y sueño protegido.',
      tx_farmacologico: 'Levotiroxina por las razones habituales, no como antidepresivo.',
      criterios_uci: 'Ideas suicidas con plan, alucinaciones, delirio o ideas de dañar al bebé: urgencias psiquiátricas, sin dejarla sola.',
      criterios_tips: 'No explicar todo por la tiroides y retrasar el tratamiento de la depresión.',
      criterios_trasplante: 'Psiquiatría si hay riesgo, psicosis, antecedente bipolar o falta de respuesta.',
      algoritmo: ['Preguntar por ideas de muerte', 'Escala de Edimburgo', 'TSH', 'Tratar la depresión hoy', 'Levotiroxina si cumple criterio']
    },
    {
      nombre: 'El error: dar antitiroideos', color: '#8c2e3a',
      definicion: 'Metimazol y propiltiouracilo frenan la fabricación de hormona. En la tiroiditis no se fabrica de más, así que no ayudan.',
      epidemiologia: 'En Dinamarca los recibió 1 de cada 5 mujeres con este diagnóstico. Dos tercios los suspendieron antes de 3 meses.',
      criterios_dx: 'Se evita con tres preguntas: ¿cuándo empezó?, ¿hay ojos saltones o soplo?, ¿qué dicen los anticuerpos contra el receptor de TSH?',
      laboratorio: 'Si ya lo toma: TSH, T4 libre y anticuerpos contra el receptor de TSH. Con fiebre o dolor de garganta: biometría hoy.',
      tx_medico: 'Revisar el diagnóstico de toda mujer que inició metimazol en el año posterior al parto.',
      tx_farmacologico: 'Si es tiroiditis, suspenderlo y dejar propranolol si hay síntomas. Vigilar: la fase de hormona baja puede venir enseguida.',
      criterios_uci: 'Fiebre con neutrófilos bajos, o ictericia: suspender y hospital.',
      algoritmo: ['¿Por qué lo toma?', 'Anticuerpos', 'Suspender si es tiroiditis', 'TSH en 4 semanas', 'Explicar el cambio']
    },
    {
      nombre: 'Levotiroxina: a quién y cuánto', color: '#3d5a73',
      definicion: 'Alivia los síntomas mientras la glándula se recupera. No acorta la enfermedad.',
      criterios_dx: 'Cuatro razones para tratar: síntomas, lactancia, deseo de embarazo o TSH mayor de 10.',
      laboratorio: 'TSH cada 4 a 8 semanas hasta que sea normal.',
      tx_farmacologico: 'No hay dosis propia para la tiroiditis posparto. En un caso publicado se inició con 50 µg al día. La sustitución completa en una mujer joven y sana ronda 1.6 µg/kg al día.',
      complementarios: 'En ayunas, con agua, y a 4 horas del hierro y del calcio. El hierro del puerperio es la causa más común de que «no funcione».',
      criterios_tips: 'No subir la dosis sin preguntar primero cómo la toma.',
      seguimiento_ambulatorio: 'Escribir en el expediente la fecha de inicio y la fecha del intento de retiro.',
      algoritmo: ['¿Hay razón para tratar?', 'Descartar falla de hipófisis', 'Iniciar', 'Separar del hierro', 'TSH en 4 a 8 semanas', 'Fecha de retiro']
    },
    {
      nombre: 'Retirar la levotiroxina', color: '#3f6b52',
      definicion: 'La mayoría recupera su tiroides. Sin un intento de retiro, muchas toman levotiroxina por años sin necesitarla.',
      epidemiologia: 'En Dinamarca, la mitad de las tratadas seguía con ella después de 3 años. Los autores sospechan que a muchas nunca se les intentó retirar.',
      criterios_dx: 'Desde los 12 meses del parto, con TSH normal, sin embarazo, sin planes de embarazo y sin lactancia.',
      laboratorio: 'TSH cada 4 a 8 semanas mientras baja, y otra al suspender.',
      tx_medico: 'Decidirlo con ella. Avisar que los síntomas pueden volver y que entonces se mide la TSH antes de la fecha.',
      tx_farmacologico: 'Reducir poco a poco. Las fuentes no dan un esquema exacto. Si la TSH sube, volver a la dosis previa: el hipotiroidismo ya es permanente.',
      criterios_tips: 'No retirarla en el embarazo ni cuando lo está buscando.',
      seguimiento_ambulatorio: 'Si queda normal sin fármaco: TSH cada año.',
      algoritmo: ['12 meses', '¿Embarazo o lactancia?', 'Bajar poco a poco', 'TSH en 4 a 8 semanas', 'Suspender o reiniciar', 'TSH anual']
    },
    {
      nombre: 'Lactancia y fármacos de tiroides', color: '#2f6f73', figura: 'lactancia',
      definicion: 'Casi todo el tratamiento es compatible con dar pecho. Suspender la lactancia por la tiroides es casi siempre un error.',
      criterios_dx: 'Preguntar si lacta antes de pedir una gammagrafía o de elegir el betabloqueador.',
      laboratorio: 'Con propranolol o metoprolol, el bebé no necesita estudios. Con antitiroideo por Graves, avisar al pediatra para vigilar su crecimiento.',
      tx_farmacologico: 'Compatibles: propranolol, metoprolol y levotiroxina. Evitar: atenolol, que se acumula en la leche. Metimazol y propiltiouracilo, solo en Graves.',
      complementarios: 'Al lactar se recomiendan 250 µg de yodo al día en total. No dar yodo extra como tratamiento.',
      criterios_tips: 'No suspender la lactancia por levotiroxina ni por propranolol.',
      algoritmo: ['¿Lacta?', 'Elegir fármaco compatible', 'Evitar atenolol', 'Doppler en vez de gammagrafía', 'Avisar al pediatra']
    },
    {
      nombre: 'Gammagrafía en quien lacta', color: '#2f6f73',
      definicion: 'El isótopo pasa a la leche. Casi siempre se puede evitar con anticuerpos y Doppler.',
      criterios_dx: 'Solo si la duda entre Graves y tiroiditis persiste y cambia el tratamiento. Una revisión de 2021 la contraindica del todo en la lactancia.',
      laboratorio: 'Antes de pedirla: anticuerpos contra el receptor de TSH y razón T3/T4.',
      imagen: 'Si no hay otra forma, tecnecio 99m: es el que menos días de leche cuesta.',
      tx_medico: 'Sacar y desechar la leche: 3 días con tecnecio y 5 con yodo 123. Otra fuente acepta plazos más cortos: 24 horas, y 3 a 4 días.',
      criterios_tips: 'Yodo 131: prohibido mientras lacta. Se deja de lactar al menos 6 semanas antes, mejor 3 meses, y no se reanuda con ese bebé.',
      algoritmo: ['Anticuerpos', 'Doppler', '¿Sigue la duda?', 'Guardar leche antes', 'Tecnecio', 'Desechar 3 días']
    },
    {
      nombre: 'Levotiroxina iniciada en el embarazo', color: '#8a6a2e',
      definicion: 'Muchas mujeres la inician en el embarazo por una TSH apenas alta. Tras el parto, la mayoría necesita menos, o nada.',
      epidemiologia: 'Japón, 159 partos con suspensión inmediata: 78 % quedó con TSH normal. Con al menos 1 año de seguimiento, solo 2 mujeres volvieron a necesitarla.',
      criterios_dx: 'Buscar tres datos: TSH que motivó el inicio, antiperoxidasa y dosis final.',
      laboratorio: 'TSH a las 6 semanas del parto. Con anticuerpos positivos, seguir vigilando: también puede aparecer tiroiditis posparto.',
      tx_farmacologico: 'Propuesta de un experto. Franco: dos tercios de la dosis. Subclínico con anticuerpos: la mitad. Subclínico sin anticuerpos y 25 µg o menos: suspender. Las guías de 2025 y 2026 aconsejan un intento de suspender.',
      complementarios: 'La que ya la tomaba antes del embarazo vuelve a su dosis previa el día del parto.',
      criterios_tips: 'No dar de alta con la dosis del embarazo: produce hormona de más y confunde el diagnóstico.',
      algoritmo: ['¿Por qué la inició?', 'Antiperoxidasa', 'Ajustar el día del parto', 'TSH a las 6 semanas', 'Decidir']
    },
    {
      nombre: 'Si ya tenía Hashimoto', color: '#3d5a73',
      definicion: 'La mujer que ya toma levotiroxina también puede tener tiroiditis posparto, si le queda tiroides que inflamar.',
      clinica: 'Palpitaciones de pronto, con la misma dosis de siempre. O cansancio nuevo meses después.',
      criterios_dx: 'TSH que cambia sin haber cambiado la dosis. Primero descartar que siga con la dosis del embarazo.',
      laboratorio: 'TSH a las 6 semanas, y otra si hay síntomas en el primer año.',
      tx_farmacologico: 'Con TSH baja: volver a la dosis previa al embarazo y medir otra vez. Con TSH alta: revisar la toma con hierro y ajustar.',
      criterios_tips: 'Aquí no se planea retirar la levotiroxina: el hipotiroidismo ya era permanente.',
      algoritmo: ['¿Qué dosis toma hoy?', 'Dosis previa', 'TSH', '¿Hierro?', 'Ajustar y repetir']
    },
    {
      nombre: 'A quién buscarla', color: '#3f6b52', figura: 'calendario',
      definicion: 'No se busca en todas. Se busca en quien tiene riesgo o síntomas, y no hay acuerdo sobre el mejor método.',
      factores_riesgo: ['Tiroiditis posparto previa', 'Antiperoxidasa positivos', 'Diabetes tipo 1 u otra enfermedad autoinmune', 'Familia con enfermedad de la tiroides', 'Diabetes gestacional o hepatitis C crónica'],
      epidemiologia: 'La desarrolla de un tercio a la mitad de las que tienen anticuerpos. En una cohorte italiana la tuvieron 24 de 27 mujeres con autoinmunidad propia y familiar, y 9 de 93 sin ningún antecedente.',
      criterios_dx: 'Con riesgo: TSH entre las semanas 6 y 12. En riesgo alto, repetir a los 6 y 12 meses. Con síntomas, depresión o poca leche: el mismo día.',
      laboratorio: 'TSH. Si sale alterada, T4 libre. Los antiperoxidasa se piden una vez, de preferencia en el embarazo.',
      tx_medico: 'Aprovechar la consulta de las 6 semanas o la vacuna de los 2 meses del bebé para tomar la muestra.',
      tx_farmacologico: 'Tener anticuerpos con TSH normal no es razón para dar levotiroxina.',
      criterios_tips: 'Una TSH normal a las 6 semanas no la descarta para el resto del año.',
      algoritmo: ['¿Síntomas?', '¿Riesgo?', 'TSH en semanas 6 a 12', 'Repetir a los 6 y 12 meses', 'Dar señales de alerta']
    },
    {
      nombre: 'Diabetes tipo 1 y tiroiditis posparto', color: '#6b4a7a',
      definicion: 'Las dos son autoinmunes y se acompañan. En esta mujer la búsqueda está justificada aunque no tenga síntomas.',
      epidemiologia: 'La tiroiditis posparto afecta a cerca de 20 % de las mujeres con diabetes tipo 1.',
      clinica: 'Glucosa que se descontrola sin motivo. Con hormona alta suele necesitar más insulina; con hormona baja, menos, y aparecen hipoglucemias.',
      criterios_dx: 'TSH entre las semanas 6 y 12, y otra vez ante cualquier cambio de glucosa sin explicación.',
      laboratorio: 'TSH, T4 libre y revisión de los registros de glucosa.',
      tx_medico: 'Ajustar la insulina a la fase y volver a ajustar cuando la tiroides se recupere.',
      tx_farmacologico: 'Levotiroxina con los mismos criterios. El propranolol puede ocultar los síntomas de hipoglucemia: avisarle y medir más la glucosa.',
      algoritmo: ['TSH programada', '¿Glucosa inestable?', 'Repetir TSH', 'Ajustar insulina', 'Vigilar hipoglucemia']
    },
    {
      nombre: 'Hipotiroidismo permanente', color: '#3d5a73',
      definicion: 'La glándula no se recupera, o falla años después de haberse recuperado.',
      epidemiologia: 'Entre 15 y 50 %, según la serie. En la cohorte italiana, 34 de 63 a los 12 meses.',
      factores_riesgo: ['Antiperoxidasa a título alto', 'Autoinmunidad previa'],
      criterios_dx: 'TSH que sube al retirar la levotiroxina, o que sigue alta después de 12 meses.',
      laboratorio: 'TSH cada año a toda la que se recuperó, y antes de cada embarazo.',
      tx_medico: 'Que ella sepa el diagnóstico y lo diga en cada consulta. Es el dato que se pierde al cambiar de médico.',
      tx_farmacologico: 'Levotiroxina definitiva. Ajuste y metas: tema Hipotiroidismo.',
      algoritmo: ['TSH alta tras 12 meses', 'Confirmar', 'Levotiroxina definitiva', 'TSH anual', 'TSH antes de otro embarazo']
    },
    {
      nombre: 'El siguiente embarazo', color: '#3d6a7a',
      definicion: 'La enfermedad se repite con frecuencia. Avisarlo a tiempo es la mitad del tratamiento.',
      epidemiologia: 'Se repite entre 42 y 70 % de las veces, según la fuente.',
      criterios_dx: 'TSH antes de buscar embarazo y al confirmarlo. Después del parto, entre las semanas 6 y 12, y a los 6 y 12 meses.',
      laboratorio: 'TSH y, si no se conocen, antiperoxidasa. Con anticuerpos y TSH normal: TSH cada 3 a 6 meses mientras busca embarazo.',
      tx_medico: 'Escribir en el expediente prenatal: «tiroiditis posparto previa».',
      tx_farmacologico: 'Si ya toma levotiroxina, al confirmar el embarazo sube la dosis de 20 a 30 %: en la práctica, dosis doble 2 días por semana. Con TSH normal y sin fármaco, los anticuerpos solos no se tratan.',
      criterios_tips: 'No desaconsejar otro embarazo por esta causa.',
      algoritmo: ['TSH antes', 'TSH al confirmar', 'Subir dosis si ya la toma', 'Bajarla tras el parto', 'TSH tras el parto: 6 a 12 semanas, 6 y 12 meses']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Casi nunca requiere hospital. Esta lista sirve para la consulta y para la mujer internada por otra causa.',
    parametros: [
      'Fecha del parto o de la pérdida, y fecha de inicio de los síntomas',
      'Fase actual: TSH y T4 libre, siempre juntas',
      'Ojos, soplo y dolor en la tiroides',
      'Hemorragia en el parto y producción de leche',
      '¿Lacta? ¿Busca otro embarazo?',
      'Ánimo e ideas de muerte, en cada visita',
      'Levotiroxina: dosis, motivo, fecha de inicio y separación del hierro',
      'Fecha escrita de la siguiente TSH y del intento de retiro'
    ],
    criterios_uci_general: 'Fiebre con confusión, arritmia o insuficiencia cardiaca. Hipotensión, vómito o glucosa baja con T4 baja: crisis suprarrenal hasta demostrar lo contrario. Tiroides roja con fiebre o con dificultad para respirar. Ideas suicidas o psicosis.',
    criterios_tips_general: 'No dar antitiroideos en la tiroiditis. No dar levotiroxina antes de pensar en el cortisol si la TSH no está alta. No usar atenolol si lacta. No suspender la lactancia sin motivo. No dejar levotiroxina de por vida sin un intento de retiro.',
    criterios_trasplante_general: 'Hoy: sospecha de falla de la hipófisis, crisis tirotóxica o absceso. Esta semana: Graves. Programada: duda diagnóstica, hormona alta por más de 3 meses, o hipotiroidismo que busca embarazo.',
    prevencion: 'No hay un fármaco que la prevenga. Lo útil: saber quién tiene riesgo desde el embarazo, dejar la TSH programada, dar por escrito los síntomas de cada fase y pedir <strong>TSH cada año</strong> a quien ya la tuvo.'
  }
};

export const compCites = {
  'Fase de hormona alta': { definicion: [1], epidemiologia: [1, 2], clinica: [1, 8], criterios_dx: [1, 2], laboratorio: [1], dx_diferencial: [6], tx_farmacologico: [1, 2], criterios_tips: [1, 6] },
  'Fase de hormona baja': { epidemiologia: [1, 2], criterios_dx: [1, 12], laboratorio: [1, 3], tx_farmacologico: [1, 2] },
  'Después de una pérdida del embarazo': { definicion: [1, 9], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1] },
  '¿Cansancio normal o tiroides?': { definicion: [8], epidemiologia: [8], clinica: [8], criterios_dx: [8], laboratorio: [8, 9], tx_medico: [8] },
  'Graves después del parto': { definicion: [2, 6], epidemiologia: [2, 6], factores_riesgo: [6], clinica: [1], criterios_dx: [1, 2], laboratorio: [1, 2], imagen: [2], tx_medico: [6], tx_farmacologico: [6], criterios_tips: [2] },
  'T4 baja sin TSH alta: transición o hipófisis': { definicion: [12, 13], clinica: [12], criterios_dx: [12, 13], laboratorio: [12, 13], imagen: [12], tx_farmacologico: [12, 13] },
  'Tiroides que duele': { definicion: [1], clinica: [1], criterios_dx: [1, 3], laboratorio: [1], tx_medico: [1] },
  'Depresión posparto y tiroides': { epidemiologia: [10], criterios_dx: [4, 10], laboratorio: [4, 9], tx_farmacologico: [1] },
  'El error: dar antitiroideos': { definicion: [1, 2], epidemiologia: [3], criterios_dx: [1, 6], laboratorio: [1, 2], tx_farmacologico: [1] },
  'Levotiroxina: a quién y cuánto': { criterios_dx: [1, 2], laboratorio: [1], tx_farmacologico: [1, 12], complementarios: [14] },
  'Retirar la levotiroxina': { epidemiologia: [3], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1, 3], seguimiento_ambulatorio: [1] },
  'Lactancia y fármacos de tiroides': { criterios_dx: [2], laboratorio: [2, 6], tx_farmacologico: [1, 2, 6], complementarios: [6] },
  'Gammagrafía en quien lacta': { definicion: [2], criterios_dx: [1, 2], laboratorio: [2], imagen: [2, 6], tx_medico: [2, 6], criterios_tips: [2] },
  'Levotiroxina iniciada en el embarazo': { definicion: [5, 11], epidemiologia: [11], criterios_dx: [5], laboratorio: [5, 11], tx_farmacologico: [5, 7], complementarios: [7] },
  'Si ya tenía Hashimoto': { definicion: [5], criterios_dx: [5], laboratorio: [5, 7], tx_farmacologico: [7, 14] },
  'A quién buscarla': { definicion: [4, 7], factores_riesgo: [1, 4, 9], epidemiologia: [4], criterios_dx: [4, 9], laboratorio: [4, 9], tx_farmacologico: [7] },
  'Diabetes tipo 1 y tiroiditis posparto': { epidemiologia: [12], criterios_dx: [9], laboratorio: [9], tx_farmacologico: [1] },
  'Hipotiroidismo permanente': { epidemiologia: [1, 4], factores_riesgo: [3], criterios_dx: [1, 3], laboratorio: [1], tx_farmacologico: [1] },
  'El siguiente embarazo': { epidemiologia: [1, 12], criterios_dx: [4, 7], laboratorio: [7], tx_farmacologico: [7] }
};

export const estigmasTitulo = 'Lo que te dicen en consulta';
export const estigmas = [
  { s: '«Desde que nació el bebé el corazón se me acelera sola»', p: 'Fase de hormona alta', desc: 'TSH y T4 libre. Si hay falta de aire, también electrocardiograma y péptido.' },
  { s: '«Duermo y sigo agotada, y tengo frío todo el día»', p: 'Fase de hormona baja', desc: 'TSH hoy. No es solo falta de sueño.' },
  { s: '«Nunca me bajó la leche y sangré muchísimo»', p: 'Falla de la hipófisis', desc: 'Cortisol antes que levotiroxina.' },
  { s: '«Me dicen que se me ven los ojos más grandes»', p: 'Graves', desc: 'No es tiroiditis posparto. Anticuerpos y endocrinología.' },
  { s: '«Tomo la pastilla de la tiroides junto con el hierro»', p: 'Levotiroxina que no se absorbe', desc: 'Separar 4 horas antes de subir la dosis.' },
  { s: '«Me dijeron que dejara de dar pecho por la tiroides»', p: 'Consejo equivocado', desc: 'Levotiroxina, propranolol y metimazol en dosis adecuada permiten lactar.' }
];

export const escalaRefs = {
  'TSH alterada después del parto: ¿qué fase es? (calculadora disponible)': [1, 2, 12, 13],
  '¿Graves o tiroiditis posparto? (calculadora disponible)': [1, 2, 6],
  '¿A quién vigilar la tiroides tras el parto? (calculadora disponible)': [4, 9],
  'Levotiroxina iniciada en el embarazo: ¿qué dosis tras el parto? (calculadora disponible)': [5, 7],
  '¿Ya se puede retirar la levotiroxina? (calculadora disponible)': [1, 3],
  'Tiroides y lactancia: fármaco o estudio (calculadora disponible)': [1, 2, 6, 14]
};
export const escalaCalc = {
  'TSH alterada después del parto: ¿qué fase es? (calculadora disponible)': 'tipFase',
  '¿Graves o tiroiditis posparto? (calculadora disponible)': 'tipGraves',
  '¿A quién vigilar la tiroides tras el parto? (calculadora disponible)': 'tipRiesgo',
  'Levotiroxina iniciada en el embarazo: ¿qué dosis tras el parto? (calculadora disponible)': 'tipLevoPost',
  '¿Ya se puede retirar la levotiroxina? (calculadora disponible)': 'tipRetiro',
  'Tiroides y lactancia: fármaco o estudio (calculadora disponible)': 'tipLactancia'
};

export const compGroups = [
  { title: 'Reconocerla', items: ['Fase de hormona alta', 'Fase de hormona baja', 'Después de una pérdida del embarazo', '¿Cansancio normal o tiroides?', 'A quién buscarla'] },
  { title: 'No confundirla', items: ['Graves después del parto', 'T4 baja sin TSH alta: transición o hipófisis', 'Tiroides que duele', 'Depresión posparto y tiroides'] },
  { title: 'Tratar', items: ['El error: dar antitiroideos', 'Levotiroxina: a quién y cuánto', 'Retirar la levotiroxina', 'Lactancia y fármacos de tiroides', 'Gammagrafía en quien lacta'] },
  { title: 'Situaciones y futuro', items: ['Levotiroxina iniciada en el embarazo', 'Si ya tenía Hashimoto', 'Diabetes tipo 1 y tiroiditis posparto', 'Hipotiroidismo permanente', 'El siguiente embarazo'] }
];

export const complicacionesIntro = 'Diecinueve fichas en cuatro grupos. Si solo hay tiempo para tres: Graves después del parto, T4 baja sin TSH alta, y retirar la levotiroxina.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Además',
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
  monitorizacionTitulo: 'Qué revisar',
  prevencion: 'Prevenir'
};
export const diagnosticoIntro = 'Todo empieza con TSH y T4 libre juntas. La combinación dice la fase, y la fase dice qué hacer. Dos trampas: Graves cuando la TSH está baja, y la hipófisis cuando la T4 está baja y la TSH no sube.';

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
  root: { title: 'TSH alterada tras el parto', color: '#3d6a7a', target: 'definicion' },
  branches: [
    { title: 'TSH baja, T4 alta', sub: '¿Graves o tiroiditis?', color: '#8a6a2e', target: 'diagnostico', leaves: [
      { title: 'Graves', sub: 'Ojos, soplo o anticuerpos', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Tiroiditis', sub: 'Propranolol y esperar', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'T4 baja, TSH no alta', sub: 'La trampa', color: '#8c2e3a', target: 'diagnostico', leaves: [
      { title: 'Hipófisis', sub: 'Cortisol primero', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Transición', sub: 'Repetir en 1 semana', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: 'TSH alta', sub: 'Fase de hormona baja', color: '#3d5a73', target: 'clasificacion', leaves: [
      { title: 'Levotiroxina', sub: 'Si hay una razón', color: '#3d5a73', target: 'complicaciones' },
      { title: 'Retiro', sub: 'Desde los 12 meses', color: '#3f6b52', target: 'seguimiento' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 8, 9, 12], laboratorio: [1, 2, 3], no_invasivos: [1, 2, 12], imagen: [1, 2, 12] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2, 3, 12];
export const figurasDefinicion = ['fases'];
export const figurasClasificacion = ['patrones'];

// ---------- Figuras (SVG propio, colores por variables del tema) ----------
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73';
const columnas = (cols, h, y0 = 8) => cols.map(([x, t, s, c, xs]) => `
      <rect x="${x}" y="${y0}" width="148" height="${h}" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 74}" y="${y0 + 27}" font-size="17" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      <text x="${x + 74}" y="${y0 + 50}" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">${s}</text>
      ${xs.map((q, i) => `<text x="${x + 74}" y="${y0 + 82 + i * 25}" font-size="15" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`).join('');
const pares = (cols, h) => cols.map(([x, t, c, xs]) => `
      <rect x="${x}" y="8" width="228" height="${h}" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 114}" y="38" font-size="18" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      ${xs.map((q, i) => `<text x="${x + 114}" y="${70 + i * 27}" font-size="15.5" fill="var(--ink)" text-anchor="middle">${q}</text>`).join('')}`).join('');

export const figuras = {
  'fases': {
    titulo: 'Las tres fases: qué pasa con la T4 y la TSH',
    fuente: 'Revisión de la AAFP de 2021 y guía americana de 2016 (dibujo propio, curvas esquemáticas).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="tip-f-t tip-f-d">
      <title id="tip-f-t">Las tres fases de la tiroiditis posparto</title>
      <desc id="tip-f-d">Primero la T4 sube y la TSH baja, entre 1 y 6 meses. Después la T4 baja y la TSH sube, entre 3 y 12 meses. Al final las dos vuelven a lo normal, cerca de los 12 meses. Entre la primera y la segunda fase las dos están bajas a la vez.</desc>
      ${[[6, 'Hormona alta', '1 a 6 meses', AMBAR], [166, 'Hormona baja', '3 a 12 meses', AZUL], [326, 'Recuperación', 'cerca de 12 meses', VERDE]].map(([x, t, s, c]) => `
      <rect x="${x}" y="8" width="148" height="200" rx="12" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/>
      <text x="${x + 74}" y="34" font-size="16.5" font-weight="700" fill="var(--ink)" text-anchor="middle">${t}</text>
      <text x="${x + 74}" y="55" font-size="14.5" fill="var(--ink-dim)" text-anchor="middle">${s}</text>`).join('')}
      <line x1="12" y1="135" x2="468" y2="135" stroke="var(--ink-dim)" stroke-width="1.5" stroke-dasharray="5 5"/>
      <path d="M12 135 C40 135 50 76 82 76 C120 76 130 160 160 176 C200 196 250 192 300 160 C340 138 380 135 468 135" fill="none" stroke="${ROJO}" stroke-width="4"/>
      <path d="M12 135 C40 135 50 192 82 194 C120 196 150 196 172 184 C205 150 215 78 245 76 C290 76 320 128 370 134 C400 135 430 135 468 135" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="9 5"/>
      <line x1="60" y1="234" x2="100" y2="234" stroke="${ROJO}" stroke-width="4"/>
      <text x="108" y="239" font-size="15" fill="var(--ink)">T4 libre</text>
      <line x1="210" y1="234" x2="250" y2="234" stroke="var(--ink)" stroke-width="3" stroke-dasharray="9 5"/>
      <text x="258" y="239" font-size="15" fill="var(--ink)">TSH</text>
      <line x1="330" y1="234" x2="360" y2="234" stroke="var(--ink-dim)" stroke-width="1.5" stroke-dasharray="5 5"/>
      <text x="368" y="239" font-size="15" fill="var(--ink)">Normal</text>
      <text x="240" y="274" font-size="15.5" font-weight="700" fill="var(--ink)" text-anchor="middle">Al cambiar de fase, las dos pueden estar bajas a la vez</text>
    </svg>`
  },
  'patrones': {
    titulo: 'La mayoría pasa por una sola fase',
    fuente: 'Serie de 371 casos citada en la guía americana de 2016 (dibujo propio).',
    html: `<svg viewBox="0 0 480 214" role="img" aria-labelledby="tip-p-t tip-p-d">
      <title id="tip-p-t">La mayoría pasa por una sola fase</title>
      <desc id="tip-p-d">De 371 casos, 43 por ciento tuvo solo hormona baja, 32 por ciento solo hormona alta y 25 por ciento las dos fases.</desc>
      ${[['Solo hormona baja', 43, AZUL], ['Solo hormona alta', 32, AMBAR], ['Las dos fases', 25, VERDE]].map(([t, n, c], i) => `
      <text x="10" y="${26 + i * 68}" font-size="16" fill="var(--ink)">${t}</text>
      <rect x="10" y="${36 + i * 68}" width="${n * 8.6}" height="26" rx="5" fill="${c}"/>
      <text x="${20 + n * 8.6}" y="${56 + i * 68}" font-size="18" font-weight="700" fill="var(--ink)">${n} %</text>`).join('')}
    </svg>`
  },
  'graves': {
    titulo: 'TSH baja tras el parto: tiroiditis o Graves',
    fuente: 'AAFP de 2021, guía americana de 2016 y revisión de 2019 (dibujo propio).',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="tip-g-t tip-g-d">
      <title id="tip-g-t">Tiroiditis posparto o Graves</title>
      <desc id="tip-g-d">Tiroiditis: suele empezar antes de 3 meses, dura menos de 3 meses, sin datos en los ojos, anticuerpos negativos, razón T3 entre T4 menor de 20 y poco flujo; se trata con propranolol. Graves: puede empezar después de 6 meses, no cede, puede haber ojos saltones o soplo, anticuerpos positivos, razón mayor de 20 y mucho flujo; se trata con metimazol.</desc>
      ${pares([[6, 'Tiroiditis', VERDE, ['Empieza antes de 3 meses', 'Dura menos de 3 meses', 'Ojos normales, sin soplo', 'Anticuerpos negativos', 'T3/T4 menor de 20', 'Poco flujo']], [246, 'Graves', ROJO, ['También después de 6 meses', 'No cede sola', 'Ojos saltones o soplo', 'Anticuerpos positivos', 'T3/T4 mayor de 20', 'Mucho flujo']]], 210)}
      <text x="120" y="246" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="middle">Propranolol</text>
      <text x="360" y="246" font-size="16" font-weight="700" fill="var(--ink)" text-anchor="middle">Metimazol</text>
    </svg>`
  },
  'hipofisis': {
    titulo: 'T4 baja y TSH que no sube',
    fuente: 'Dos casos publicados en 2021 y 2023 (dibujo propio).',
    html: `<svg viewBox="0 0 480 236" role="img" aria-labelledby="tip-h-t tip-h-d">
      <title id="tip-h-t">T4 baja y TSH que no sube: transición o hipófisis</title>
      <desc id="tip-h-d">A favor de transición de tiroiditis: lacta bien, tiene bocio, cortisol normal y la TSH sube en días o semanas. A favor de falla de hipófisis: hemorragia grave en el parto, no tuvo leche, cefalea o visión alterada, y cortisol bajo. El cortisol se mide antes de dar levotiroxina.</desc>
      ${pares([[6, 'Transición', AZUL, ['Lacta bien', 'Tiene bocio', 'Cortisol normal', 'La TSH sube después']], [246, 'Hipófisis', ROJO, ['Hemorragia grave', 'No tuvo leche', 'Cefalea o visión alterada', 'Cortisol bajo']]], 160)}
      <text x="240" y="212" font-size="16.5" font-weight="700" fill="var(--ink)" text-anchor="middle">Cortisol antes que levotiroxina</text>
    </svg>`
  },
  'lactancia': {
    titulo: 'Tiroides y lactancia',
    fuente: 'Guía americana de 2016, revisión de 2019 y AAFP de 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 214" role="img" aria-labelledby="tip-l-t tip-l-d">
      <title id="tip-l-t">Tiroides y lactancia</title>
      <desc id="tip-l-d">Sí: levotiroxina, propranolol, metoprolol y Doppler. Con un motivo claro: metimazol y propiltiouracilo solo en Graves, y gammagrafía desechando la leche. No: atenolol y yodo 131.</desc>
      ${columnas([[6, 'Sí', 'Sin cambios', VERDE, ['Levotiroxina', 'Propranolol', 'Metoprolol', 'Doppler']], [166, 'Con motivo', 'Solo si hace falta', AMBAR, ['Metimazol', 'Propiltiouracilo', 'Gammagrafía:', 'desechar leche']], [326, 'No', 'Buscar otra opción', ROJO, ['Atenolol', 'Yodo 131']]], 190)}
    </svg>`
  },
  'calendario': {
    titulo: 'Riesgo alto: cuándo pedir TSH',
    fuente: 'Cohorte italiana de 2020 y revisión de 2024 (dibujo propio).',
    html: `<svg viewBox="0 0 480 196" role="img" aria-labelledby="tip-c-t tip-c-d">
      <title id="tip-c-t">Riesgo alto: cuándo pedir TSH</title>
      <desc id="tip-c-d">Primera TSH entre las semanas 6 y 12 después del parto. Si es normal, repetir a los 6 y a los 12 meses. Con síntomas, medir el mismo día.</desc>
      <line x1="80" y1="60" x2="400" y2="60" stroke="var(--line)" stroke-width="4"/>
      ${[[80, '6-12', 'semanas', AMBAR], [240, '6', 'meses', AZUL], [400, '12', 'meses', VERDE]].map(([x, n, u, c]) => `
      <circle cx="${x}" cy="60" r="38" fill="var(--panel)" stroke="${c}" stroke-width="4"/>
      <text x="${x}" y="68" font-size="22" font-weight="700" fill="var(--ink)" text-anchor="middle">${n}</text>
      <text x="${x}" y="122" font-size="16" fill="var(--ink)" text-anchor="middle">${u}</text>`).join('')}
      <text x="240" y="168" font-size="16.5" font-weight="700" fill="var(--ink)" text-anchor="middle">Con síntomas: el mismo día</text>
    </svg>`
  }
};
