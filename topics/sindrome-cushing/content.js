// topics/sindrome-cushing/content.js - Síndrome de Cushing en el adulto.
// Fuentes (los números son los de bibliografia[]), todas leídas:
//   [1] Endocrine Society 2008, diagnóstico.   [2] Endocrine Society 2015, tratamiento (dosis en su tabla 1; etomidato en el texto).
//   [3] Consenso 2021 de enfermedad de Cushing.   [4] Savas 2022, abordaje diagnóstico (cortes de ACTH).   [5] Hamidi 2026, medir cortisol.
//   [6] Araujo-Castro 2026, fármacos.   [7] ACTH ectópica 2022.   [8] ESE/ENSAT 2023, incidentaloma.   [9] Etomidato 2025.   [10] Trombosis 2025.
//   [11] Infecciones y trombosis 2025.   [12] Pneumocystis 2017.   [13] Síndrome de retiro 2022.   [14] Embarazo 2022.   [15] y [16] Suplementos.
//   [17] ESE/Endocrine Society 2024, corticoides.
// Decisiones:
//   - ETOMIDATO: carga de 3 a 5 mg y 0.03 a 0.10 mg/kg/h, de [2]. Una revisión de 2022 (10.1177/20420188211058583) imprime 0.2 mg/kg/h; [6] describe
//     el mismo protocolo con 0.02. Es un error de diez veces: no copiar 0.2. El consenso [3] llega a 0.5 a 1 para bloqueo completo con hidrocortisona; solo se menciona como aviso.
//   - ACTH: menos de 10 y más de 20 pg/mL, de [4]; 10 a 20 es la zona que se repite.
//   - Medias de compresión: [3] las recomienda y el panel de 2025 (leído a través de [10]) no. Se dice que hay desacuerdo.
//   - Pneumocystis: solo [12] la recomienda, y a todos; las guías no la incluyen. Se presenta como propuesta de un grupo de expertos.
//   - Cortisol tras dexametasona: 1.8 µg/dL (50 nmol/L) en [1], [3], [5] y [8]. Coincide con el tema hta-secundaria.
//   - El incidentaloma tendrá su propio tema: aquí solo lo que toca al cortisol.
//   - Sin cita, por criterio clínico: avisos de «Cuándo es urgente» y la espironolactona para la hipopotasemia.

export const meta = {
  id: 'sindrome-cushing',
  titulo: 'Síndrome de Cushing',
  accent: '#7a3f5c'
};

export const definicionText = `<p style="margin:0 0 14px;">Es lo que le pasa al cuerpo cuando recibe <strong>demasiado cortisol por mucho tiempo</strong>. La causa más frecuente son los <strong>corticoides</strong> que se toman, inyectan, inhalan o untan. Cuando lo produce el propio cuerpo, suele venir de un tumor pequeño de la hipófisis.</p>
<p style="margin:0 0 14px;">Se confunde con obesidad, diabetes, hipertensión o depresión, que son mucho más comunes. Cuatro signos ayudan a distinguirlo: <strong>moretones fáciles, cara roja, debilidad para levantarse de una silla y estrías violáceas anchas</strong>.</p>
<p style="margin:0;">El orden evita errores: <strong>¿usa corticoides?, ¿de verdad hay exceso?, ¿de dónde viene?</strong> Buscar el tumor antes de confirmar el exceso lleva a operar a quien no lo necesita.</p>`;
export const definicionCite = [1, 4];

export const bibliografia = [
  'Nieman LK, Biller BMK, Findling JW, Newell-Price J, Savage MO, Stewart PM, et al. The Diagnosis of Cushing’s Syndrome: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2008;93(5):1526-1540. doi:10.1210/jc.2008-0125',
  'Nieman LK, Biller BMK, Findling JW, Murad MH, Newell-Price J, Savage MO, et al. Treatment of Cushing’s Syndrome: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2015;100(8):2807-2831. doi:10.1210/jc.2015-1818',
  'Fleseriu M, Auchus R, Bancos I, Ben-Shlomo A, Bertherat J, Biermasz NR, et al. Consensus on diagnosis and management of Cushing’s disease: a guideline update. Lancet Diabetes Endocrinol. 2021;9(12):847-875. doi:10.1016/S2213-8587(21)00235-7',
  'Savas M, Mehta S, Agrawal N, van Rossum EFC, Feelders RA. Approach to the Patient: Diagnosis of Cushing Syndrome. J Clin Endocrinol Metab. 2022;107(11):3162-3174. doi:10.1210/clinem/dgac492',
  'Hamidi O, St-Jean M, Lacroix A, Bancos I. Measuring cortisol in Cushing syndrome: diagnosis, monitoring, and cortisol circadian rhythm improvement. J Clin Endocrinol Metab. 2026;111(6):1513-1527. doi:10.1210/clinem/dgag095',
  'Araujo-Castro M, Lamas C, Nowak E, Newell-Price J, Reincke M, Castinetti F. Update and Practical Recommendations for the Use of Medical Treatment of Cushing Syndrome. Endocr Rev. 2026;47(3):301-328. doi:10.1210/endrev/bnaf042',
  'Hayes AR, Grossman AB. Distinguishing Cushing’s disease from the ectopic ACTH syndrome: Needles in a haystack or hiding in plain sight? J Neuroendocrinol. 2022;34(8):e13137. doi:10.1111/jne.13137',
  'Fassnacht M, Tsagarakis S, Terzolo M, Tabarin A, Sahdev A, Newell-Price J, et al. European Society of Endocrinology clinical practice guidelines on the management of adrenal incidentalomas, in collaboration with the European Network for the Study of Adrenal Tumors. Eur J Endocrinol. 2023;189(1):G1-G42. doi:10.1093/ejendo/lvad066',
  'Muthukuda DT, Liyanaarachchi KD, Jayawickreme KP, Mahesh PKB, Ruwanga VGD, Kumar S, et al. Etomidate in Severe Cushing Syndrome: A Systematic Review. J Endocr Soc. 2025;9(4):bvaf039. doi:10.1210/jendso/bvaf039',
  'Akirov A, Fleseriu M. Hypercoagulability in Cushing’s syndrome: past, present, future. Arch Endocrinol Metab. 2025;70(special 1):e250062. doi:10.20945/2359-4292-2025-0095',
  'Barbot M, Lazzara M, Mazzeo P, Pecori Giraldi F. Unusual infections and thrombotic events in Cushing’s syndrome. J Endocrinol Invest. 2025;48(Suppl 1):35-43. doi:10.1007/s40618-024-02454-8',
  'van Halem K, Vrolijk L, Pereira AM, de Boer MGJ. Characteristics and Mortality of Pneumocystis Pneumonia in Patients With Cushing’s Syndrome: A Plea for Timely Initiation of Chemoprophylaxis. Open Forum Infect Dis. 2017;4(1):ofx002. doi:10.1093/ofid/ofx002',
  'He X, Findling JW, Auchus RJ. Glucocorticoid Withdrawal Syndrome following treatment of endogenous Cushing Syndrome. Pituitary. 2022;25(3):393-403. doi:10.1007/s11102-022-01218-y',
  'Hamblin R, Coulden A, Fountas A, Karavitaki N. The diagnosis and management of Cushing’s syndrome in pregnancy. J Neuroendocrinol. 2022;34(8):e13118. doi:10.1111/jne.13118',
  'Wei KS, De La Torre MO, Flores A, Chiu CE, Hurtado CR, Angell TE. Impact of Surreptitious Glucocorticoids in Over-the-Counter Arthritis Supplements. J Endocr Soc. 2025;9(2):bvae227. doi:10.1210/jendso/bvae227',
  'Berg EA, Dao L, Yu R, Hurtado C. Artri King-induced Hypothalamic-pituitary-adrenal Axis Disruption: A Report of 3 Cases. JCEM Case Rep. 2024;2(1):luad154. doi:10.1210/jcemcr/luad154',
  'Beuschlein F, Else T, Bancos I, Hahner S, Hamidi O, van Hulsteijn L, et al. European Society of Endocrinology and Endocrine Society Joint Clinical Guideline: Diagnosis and Therapy of Glucocorticoid-induced Adrenal Insufficiency. J Clin Endocrinol Metab. 2024;109(7):1657-1683. doi:10.1210/clinem/dgae250'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que más orienta',
      tituloB: 'Lo que obliga a actuar pronto',
      compensada: '<strong>Moretones sin golpe, cara roja, debilidad de muslos y hombros, estrías violáceas de más de 1 cm.</strong> También fracturas o hipertensión a una edad en que no se esperan. La cara redonda, el peso, el vello, la depresión y la diabetes acompañan, pero solos orientan poco.',
      descompensada: 'Cuadro de semanas con <strong>potasio muy bajo</strong>, hinchazón, piel oscura y pérdida de peso: pensar en ACTH ectópica. Infección grave, embolia pulmonar, infarto o psicosis en alguien con aspecto de Cushing: tratar en 24 a 72 horas.'
    },
    laboratorio: [
      { prueba: 'Dexametasona 1 mg por la noche', utilidad: 'Se toma entre las 23 y las 24 horas; cortisol entre las 8 y las 9. Normal: 1.8 µg/dL (50 nmol/L) o menos.' },
      { prueba: 'Cortisol salival nocturno', utilidad: 'Entre las 23 y las 24 horas, en 2 o 3 noches. No sirve en quien trabaja de noche.' },
      { prueba: 'Cortisol libre en orina de 24 horas', utilidad: 'En 2 o 3 recolecciones completas. Falla con depuración menor de 60 mL/min o más de 5 litros de orina.' },
      { prueba: 'ACTH', utilidad: 'Solo con el exceso ya confirmado. Menos de 10 pg/mL, suprarrenal; más de 20, hipófisis o ectópica.' },
      { prueba: 'Potasio, glucosa, creatinina y lípidos', utilidad: 'Miden el daño. Un potasio muy bajo hace pensar en ACTH ectópica.' },
      { prueba: 'Detección de corticoides sintéticos', utilidad: 'En sangre u orina, por espectrometría de masas, si hay aspecto de Cushing con cortisol bajo y nadie reconoce tomarlos.' }
    ],
    no_invasivos: [
      { metodo: 'Fotografías de años anteriores', interpretacion: 'Comparar cara, cuello y peso. El cambio progresivo pesa más que un rasgo aislado.', cutoff: 'Pedirlas en la primera consulta' },
      { metodo: 'Levantarse de la silla sin usar las manos', interpretacion: 'Si no puede, sugiere debilidad proximal.', cutoff: 'También subir escaleras' },
      { metodo: 'Todo lo que se toma, unta, inhala o inyecta', interpretacion: 'Cremas aclarantes, «tónicos», herbolaria e inyecciones en articulaciones suelen omitirse.', cutoff: 'Pedir que lleve los envases' }
    ],
    imagen: [
      { modalidad: 'Resonancia de hipófisis', hallazgos: 'Si la ACTH es normal o alta. Puede salir normal en 1 de cada 3 con enfermedad de Cushing, y 1 de cada 10 personas sanas tiene una lesión pequeña.' },
      { modalidad: 'Tomografía de suprarrenales', hallazgos: 'Si la ACTH está baja. Homogénea y de 10 unidades Hounsfield o menos: benigna.' },
      { modalidad: 'Tomografía de tórax, abdomen y pelvis', hallazgos: 'Si se sospecha ACTH ectópica.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Tres preguntas, en orden. <strong>¿Vienen de fuera?</strong> Es lo más frecuente. <strong>¿Depende de la ACTH?</strong> Del 80 al 85 % de los casos propios, sí: casi siempre la hipófisis (<strong>enfermedad de Cushing</strong>) y, menos, un tumor de otro sitio (<strong>ACTH ectópica</strong>). <strong>¿No depende?</strong> Entonces está en la suprarrenal: adenoma, carcinoma o crecimiento de las dos glándulas.',
    escalas: [
      { nombre: 'Prueba inicial: elegir y leer (calculadora disponible)', componentes: 'Situación del paciente · prueba · resultado', formula: 'Dexametasona: corte de 1.8 µg/dL. Saliva y orina: límite del laboratorio.', interpretacion: 'Una prueba alterada pide otra distinta. Ninguna sola hace el diagnóstico.' },
      { nombre: 'ACTH: ¿de dónde viene? (calculadora disponible)', componentes: 'Exceso ya confirmado · ACTH · lesión en la resonancia', formula: 'Menos de 10, de 10 a 20 y más de 20 pg/mL.', interpretacion: 'Indica qué imagen pedir y si hace falta cateterismo de senos petrosos.' }
    ]
  },
  complicaciones: [
    {
      nombre: '¿Cuándo sospecharlo?', color: '#7a3f5c',
      definicion: 'Buscarlo en quien junta signos poco comunes o que avanzan. No en toda persona con obesidad.',
      fisiopatologia: 'El cortisol de más destruye colágeno, músculo y hueso. Por eso los signos que mejor orientan son los de tejido perdido, y no los de grasa ganada.',
      epidemiologia: 'El causado por el propio cuerpo aparece en 0.2 a 5 personas por millón al año. Se halló en 0.5 a 1 % de hipertensos estudiados y en 2 a 3 % de personas con diabetes mal controlada.',
      factores_riesgo: ['Hipertensión u osteoporosis a edad temprana', 'Fractura vertebral sin explicación', 'Diabetes o hipertensión difíciles de controlar', 'Tumor suprarrenal encontrado por casualidad', 'Trombosis sin causa clara', 'Infecciones raras o repetidas', 'Niño que sube de peso y deja de crecer'],
      clinica: '<strong>Discriminan</strong>: moretones, cara roja, debilidad proximal, estrías violáceas anchas. <strong>Comunes y poco específicos</strong>: aumento de peso, cara redonda, joroba dorsal, acné, vello, insomnio, depresión, ciclos irregulares.',
      criterios_dx: 'Estudiar si hay <strong>varios signos que progresan</strong>, un rasgo impropio de la edad o un adenoma suprarrenal. La guía recomienda <strong>no</strong> hacer pruebas masivas fuera de esos grupos.',
      laboratorio: 'Una prueba inicial, a elegir: dexametasona 1 mg, cortisol salival nocturno o cortisol en orina. <strong>Un cortisol al azar no sirve.</strong>',
      dx_diferencial: 'Obesidad, ovario poliquístico, síndrome metabólico, depresión, consumo de alcohol, hipotiroidismo.',
      tx_medico: 'Antes de pedir pruebas, descartar corticoides por cualquier vía.',
      tx_farmacologico: 'Confirmar el diagnóstico antes de tratar. La excepción es el riesgo de muerte: ahí bastan la clínica y pocos datos.',
      criterios_uci: 'Infección grave, trombosis, psicosis o potasio muy bajo en alguien con estos signos.',
      criterios_tips: 'Pide ver fotografías de hace 3 a 5 años. Y revisa las estrías: las rosadas y finas son comunes; las <strong>violáceas de más de 1 cm</strong>, no.',
      criterios_trasplante: 'Si las pruebas son normales y la sospecha es baja, volver a valorar en 6 meses si algo avanza.',
      pronostico: 'Con exceso persistente, la mortalidad es de 3.8 a 5 veces la de la población. Se acerca a lo normal cuando el cortisol se controla.',
      algoritmo: ['¿Signos que discriminan o progresan?', '¿Usa corticoides?', 'Una prueba inicial', '¿Alterada? Otra distinta', 'Endocrinología']
    },
    {
      nombre: 'Cushing por corticoides', color: '#6b4a2e',
      definicion: 'La causa más frecuente. El aspecto es de exceso, pero la suprarrenal del paciente está <strong>apagada</strong>.',
      fisiopatologia: 'El corticoide de fuera hace el daño y a la vez frena la hipófisis. Si se suspende de golpe, no hay cortisol propio que lo sustituya.',
      factores_riesgo: ['Dosis alta o uso prolongado', 'Cremas potentes y aclarantes de la piel', 'Inyecciones en articulaciones o columna', 'Inhalados y aerosoles nasales', 'Ritonavir o itraconazol junto con un corticoide', 'Megestrol'],
      clinica: 'Cara redonda, moretones, piel delgada, aumento de peso y glucosa alta. Puede convivir con cansancio, náusea e hipotensión por falta de cortisol propio.',
      criterios_dx: '<strong>Aspecto de Cushing con cortisol bajo</strong>: hay un corticoide de fuera hasta demostrar lo contrario. No hacen falta pruebas de exceso; hace falta una buena historia.',
      laboratorio: 'Cortisol de la mañana y ACTH, <strong>los dos bajos</strong>. Algunos corticoides sintéticos cruzan con los métodos comunes y elevan falsamente el cortisol. Si nadie los reconoce: detección por espectrometría de masas.',
      dx_diferencial: 'Cushing suprarrenal: también tiene ACTH baja, pero el cortisol está alto.',
      tx_medico: 'Preguntar si la enfermedad de base aún necesita el corticoide. Usar la menor dosis por el menor tiempo.',
      tx_farmacologico: '<strong>No suspender de golpe</strong> si lo ha usado más de 3 a 4 semanas. Bajar rápido hasta una dosis cercana a la que produce el cuerpo (prednisona 4 a 6 mg al día) y después despacio.',
      criterios_uci: 'Hipotensión, vómito o somnolencia al bajar o suspender: crisis suprarrenal.',
      criterios_tips: 'La app tiene la calculadora general <strong>«Descenso de corticoides»</strong>, y el tema «Insuficiencia suprarrenal» explica la crisis.',
      criterios_trasplante: 'Cobertura en fiebre o cirugía hasta comprobar que el eje se recuperó.',
      pronostico: 'El aspecto mejora en meses al retirar el corticoide.',
      algoritmo: ['Aspecto de Cushing', 'Todas las vías, 12 meses atrás', 'Cortisol y ACTH bajos', 'No suspender de golpe', 'Descenso gradual', 'Cobertura en estrés']
    },
    {
      nombre: 'Suplementos con corticoide oculto', color: '#a8562a',
      definicion: 'Productos «naturales» para el dolor articular que contienen un corticoide que la etiqueta no dice, o que el paciente no reconoce como tal.',
      epidemiologia: 'En 2022 la autoridad sanitaria de Estados Unidos encontró <strong>dexametasona y diclofenaco</strong> no declarados en Artri King. En 12 pacientes que usaban Artri King, Ardosons o Ajo Rey, 10 tenían signos de Cushing y 8, síntomas de insuficiencia suprarrenal.',
      factores_riesgo: ['Dolor articular crónico', 'Compra en mercados, por internet o a conocidos', 'Mejoría «milagrosa» del dolor', 'Diabetes o hipertensión que se descontrolan sin motivo'],
      clinica: 'Cara redonda, estrías y moretones en alguien que «no toma nada». Otras veces llega por sodio bajo, vómito o cansancio <strong>después de dejarlo</strong>.',
      criterios_dx: 'Signos de Cushing con <strong>cortisol y ACTH bajos</strong>, más el producto. Un nivel alto de dexametasona en sangre lo confirma, si está disponible.',
      laboratorio: 'Cortisol de la mañana, ACTH, sodio, potasio y glucosa. Con cortisol dudoso, prueba de estímulo con ACTH sintética.',
      dx_diferencial: 'Adenoma suprarrenal, insuficiencia suprarrenal de otra causa, artritis en remisión aparente.',
      tx_medico: 'Suspender el producto <strong>con un plan</strong>. Avisar a la familia, que suele compartirlo, y reportarlo a la autoridad sanitaria.',
      tx_farmacologico: 'Si el eje está apagado, sustituir con hidrocortisona. En la serie se toleraron <strong>10 a 30 mg por la mañana y 5 a 15 mg por la tarde</strong>, con descenso según síntomas.',
      criterios_uci: 'Vómito, hipotensión o confusión al suspenderlo.',
      criterios_tips: 'No basta preguntar «¿qué medicamentos toma?». Pregunta: <strong>«¿toma algo para las rodillas que no le recetaron?»</strong>.',
      criterios_trasplante: 'Repetir el cortisol de la mañana antes de retirar la hidrocortisona. Confirmar en cada visita que no volvió al producto.',
      pronostico: 'La recuperación va de días a más de un año; en un caso tardó 37 meses.',
      algoritmo: ['¿Algo para las rodillas?', 'Ver el envase', 'Cortisol y ACTH', 'No suspender sin plan', 'Hidrocortisona si está apagado', 'Avisar a la familia']
    },
    {
      nombre: 'Parece Cushing y no lo es', color: '#5d5678',
      definicion: 'Otras enfermedades activan el eje y suben un poco el cortisol, sin tumor. Se conoce como seudo-Cushing.',
      fisiopatologia: 'El cerebro estresado manda más señal a la hipófisis. El freno sigue funcionando, así que el exceso es moderado y cede al tratar la causa.',
      factores_riesgo: ['Depresión y otros trastornos psiquiátricos', 'Consumo de alcohol', 'Obesidad grave', 'Diabetes mal controlada', 'Ovario poliquístico', 'Embarazo'],
      clinica: 'Peso, cara redonda, ánimo bajo o hipertensión. Suelen faltar los signos que discriminan: moretones, estrías anchas y debilidad proximal.',
      criterios_dx: 'Alteración <strong>leve</strong>: el cortisol en orina casi siempre queda por debajo de 3 veces el límite. Lo decisivo es la evolución: normaliza al tratar la causa.',
      laboratorio: 'Repetir las pruebas ya con la causa tratada. En el consumo de alcohol, tras al menos <strong>2 semanas de abstinencia</strong>. Un cortisol a medianoche, dormido, menor de 1.8 µg/dL descarta el Cushing en ese momento.',
      dx_diferencial: 'Cushing leve o cíclico. En la duda, dexametasona de 2 días o prueba con desmopresina, en endocrinología.',
      tx_medico: 'Tratar la depresión, el consumo de alcohol o la diabetes y <strong>vigilar 3 a 6 meses</strong>.',
      tx_farmacologico: '<strong>Ningún fármaco para bajar el cortisol.</strong> El tratamiento es el de la enfermedad de fondo.',
      criterios_uci: 'Riesgo suicida, abstinencia grave de alcohol o cetoacidosis.',
      criterios_tips: 'No pedir resonancia «para salir de dudas»: puede mostrar una lesión que no tiene nada que ver y empujar a una cirugía inútil.',
      criterios_trasplante: 'Si aparecen signos nuevos o las cifras suben, reiniciar el estudio.',
      pronostico: 'Bueno: el cortisol se normaliza al mejorar la causa.',
      algoritmo: ['Prueba un poco alta', '¿Depresión, alcohol, diabetes?', 'Tratar la causa', 'Repetir en 3 a 6 meses', '¿Progresa? Endocrinología']
    },
    {
      nombre: 'Confirmar el exceso', color: '#3d5a73',
      figura: 'camino-cushing',
      definicion: 'Dos pruebas distintas alteradas, en alguien con clínica compatible y sin corticoides. Ninguna es perfecta sola.',
      fisiopatologia: 'Cada prueba explora algo distinto: si el freno responde (dexametasona), si el cortisol baja de noche (saliva) y cuánto se elimina en un día (orina).',
      factores_riesgo: ['Estrógenos orales: falso positivo con dexametasona en la mitad', 'Fenitoína, carbamazepina, fenobarbital, rifampicina: falso positivo', 'Fluoxetina, diltiazem, itraconazol, ritonavir: falso negativo', 'Olvidar la pastilla', 'Trabajo nocturno: saliva poco útil', 'Orina incompleta'],
      clinica: 'Elegir según la persona. <strong>Trabaja de noche</strong>: dexametasona. <strong>Estrógenos orales o antiepilépticos</strong>: saliva u orina. <strong>Riñón enfermo</strong>: dexametasona. <strong>Adenoma suprarrenal</strong>: dexametasona. <strong>Embarazo</strong>: orina.',
      criterios_dx: '<strong>Dexametasona</strong>: cortisol mayor de <strong>1.8 µg/dL (50 nmol/L)</strong>. <strong>Saliva y orina</strong>: por arriba del límite del laboratorio, al menos 2 veces. Con una prueba alterada, hacer otra diferente; con dos, buscar la causa.',
      laboratorio: 'Con 1.8, la dexametasona detecta más de 95 % y acierta en 80 % de quienes no lo tienen: <strong>es buena para descartar</strong>. Si hay duda del resultado, medir dexametasona en la misma muestra, donde exista.',
      dx_diferencial: 'Seudo-Cushing, falso positivo por fármacos, Cushing cíclico: normal un mes y alto al siguiente.',
      tx_medico: 'Evitar para diagnosticar: cortisol al azar, ACTH, resonancia y dexametasona de 8 mg.',
      tx_farmacologico: 'Dexametasona <strong>1 mg, dosis única</strong>, entre las 23 y las 24 horas. Para repetir la prueba, la guía pide suspender los estrógenos orales <strong>6 semanas</strong>, si se puede; si no, cambiar de prueba.',
      criterios_uci: 'Paciente grave: no esperar las pruebas para tratar.',
      criterios_tips: 'Escríbele la hora de la pastilla y la del laboratorio. Una prueba mal hecha cuesta meses.',
      criterios_trasplante: 'Dos pruebas normales con sospecha baja: terminar el estudio. Sospecha alta o cíclica: repetir cuando haya síntomas.',
      pronostico: 'Las cifras cercanas al corte engañan en ambos sentidos. Repetir es mejor que apresurarse.',
      algoritmo: ['Descartar corticoides', 'Elegir la prueba según la persona', '¿Alterada?', 'Segunda prueba distinta', '¿Las dos? Pedir ACTH']
    },
    {
      nombre: 'ACTH: ¿de dónde viene?', color: '#3d5a73',
      figura: 'origen-cushing',
      definicion: 'Con el exceso ya confirmado, la ACTH separa el problema de la suprarrenal del que viene de fuera de ella.',
      fisiopatologia: 'Si la suprarrenal produce por su cuenta, la hipófisis se apaga. Si la ACTH sigue presente pese al cortisol alto, ella es la causa.',
      epidemiologia: 'Del 80 al 85 % depende de la ACTH. Alrededor de 30 % cae al inicio en una zona dudosa.',
      clinica: '<strong>Hipófisis</strong>: mujer, 30 a 40 años, avance lento. <strong>Ectópica</strong>: hombre o mujer, mayor edad, avance rápido, potasio bajo. <strong>Carcinoma suprarrenal</strong>: vello y voz grave de aparición rápida.',
      criterios_dx: '<strong>Menos de 10 pg/mL</strong> (2.2 pmol/L): suprarrenal. <strong>Más de 20</strong> (4.4): hipófisis o ectópica. <strong>De 10 a 20</strong>: repetir y considerar imagen suprarrenal.',
      laboratorio: 'ACTH y cortisol en la misma toma, potasio y DHEA-S. Una DHEA-S muy alta con tumor suprarrenal hace sospechar carcinoma.',
      dx_diferencial: 'ACTH baja con cortisol bajo: corticoides de fuera. En el embarazo, la ACTH puede no bajar aunque la causa sea suprarrenal.',
      tx_medico: 'ACTH baja: tomografía de suprarrenales. ACTH alta o normal: resonancia de hipófisis.',
      tx_farmacologico: 'Si se puede, terminar de localizar antes de bajar el cortisol: <strong>los fármacos reactivan la hipófisis sana y confunden el cateterismo</strong>. Si está grave, se trata primero.',
      criterios_uci: 'Potasio menor de 2.5 mEq/L, debilidad respiratoria o arritmia.',
      criterios_tips: 'Nunca empezar por la ACTH: en alguien sin Cushing, una cifra normal no dice nada y abre un estudio que no se necesita.',
      criterios_trasplante: 'Enviar a un centro con experiencia en hipófisis y suprarrenal.',
      pronostico: 'Depende de la causa: excelente en el adenoma suprarrenal, reservado en el cáncer.',
      algoritmo: ['Exceso confirmado', 'Pedir ACTH', 'Baja: tomografía suprarrenal', 'En medio: repetir', 'Alta: resonancia de hipófisis', 'Duda: senos petrosos']
    },
    {
      nombre: 'Enfermedad de Cushing (hipófisis)', color: '#5d5678',
      definicion: 'Un adenoma de la hipófisis que produce ACTH. Casi siempre mide menos de 1 cm.',
      epidemiologia: 'Es la causa más común del exceso propio. De 3 a 5 mujeres por cada hombre.',
      factores_riesgo: ['Mujer de 30 a 40 años', 'Neoplasia endocrina múltiple tipo 1, rara vez'],
      clinica: 'Avance lento, de años. Peso, ciclos irregulares, vello, ánimo bajo, hipertensión y diabetes antes de que alguien los una.',
      criterios_dx: 'ACTH no suprimida más resonancia. <strong>Lesión de 10 mm o más</strong> con pruebas dinámicas concordantes: no necesita cateterismo. <strong>Menor de 6 mm o sin lesión</strong>: cateterismo de senos petrosos. <strong>De 6 a 9 mm</strong>: la mayoría de los expertos lo pide.',
      laboratorio: 'En el cateterismo, un cociente de ACTH entre seno y sangre periférica <strong>mayor de 2 en reposo o de 3 tras estímulo</strong> apunta a la hipófisis. Debe hacerse con el cortisol alto. No dice de qué lado está el tumor.',
      dx_diferencial: 'ACTH ectópica con una lesión de hipófisis que estaba ahí por casualidad.',
      tx_medico: '<strong>Cirugía por la nariz con un neurocirujano experto</strong>: remisión en cerca de 80 % de los tumores pequeños y 60 % de los grandes. Si falla: segunda cirugía, radiación, fármacos o quitar las suprarrenales.',
      tx_farmacologico: 'Cuando la cirugía no basta o no es posible: ketoconazol, metirapona u osilodrostat. Sobre el tumor: <strong>cabergolina</strong> 0.5 a 7 mg por semana, o <strong>pasireotida</strong>, que sube la glucosa con frecuencia.',
      criterios_uci: 'Tras la cirugía: orina excesiva, sodio menor de 125 mEq/L, líquido claro por la nariz, cefalea intensa o pérdida de visión.',
      criterios_tips: 'La resonancia normal <strong>no</strong> descarta: pasa en 1 de cada 3.',
      criterios_trasplante: 'Vigilar de por vida: recurre de 5 a 35 %. El <strong>cortisol salival nocturno</strong>, una vez al año, es lo primero que se altera.',
      pronostico: 'Con remisión tras la primera cirugía, la mortalidad se acerca a la normal.',
      algoritmo: ['ACTH alta o normal', 'Resonancia', '10 mm o más: cirugía', 'Menos: senos petrosos', 'Neurocirujano experto', 'Salival cada año']
    },
    {
      nombre: 'ACTH ectópica', color: '#8c2e3a',
      definicion: 'Un tumor fuera de la hipófisis fabrica ACTH. Puede ser un cáncer agresivo o un tumor neuroendocrino pequeño y lento.',
      epidemiologia: 'Los tumores neuroendocrinos de pulmón son los más frecuentes, seguidos por el cáncer de pulmón de células pequeñas. Después: timo, páncreas, tiroides medular y feocromocitoma.',
      factores_riesgo: ['Tabaquismo y masa pulmonar', 'Tumor neuroendocrino conocido', 'Nódulo tiroideo con calcitonina alta', 'Hombre con cortisol en orina muy alto'],
      clinica: '<strong>Forma agresiva</strong>: semanas, piel oscura, pérdida de peso, edema, hipertensión y potasio muy bajo; puede no tener cara redonda. <strong>Forma lenta</strong>: igual a la enfermedad de Cushing.',
      criterios_dx: 'ACTH no suprimida, <strong>sin gradiente en el cateterismo</strong> (menor de 2 en reposo y de 3 tras estímulo), y un tumor que lo explique. Ninguna prueba separa con certeza absoluta los dos orígenes.',
      laboratorio: 'Potasio y glucosa. <strong>Calcitonina y metanefrinas en todos</strong>, para no pasar por alto un cáncer medular de tiroides o un feocromocitoma.',
      dx_diferencial: 'Enfermedad de Cushing con resonancia normal, aldosteronismo primario, uso de diuréticos.',
      tx_medico: 'Tomografía de tórax, abdomen y pelvis; si es negativa, PET con análogo de somatostatina. <strong>Quitar el tumor cura a 3 de cada 4</strong> cuando no hay metástasis.',
      tx_farmacologico: 'Mientras se localiza o si hay metástasis: <strong>ketoconazol, metirapona</strong> o ambos, u osilodrostat. Octreotida en algunos tumores. Extirpar las dos suprarrenales si el tumor no aparece o los fármacos no alcanzan.',
      criterios_uci: 'Hipopotasemia con arritmia, infección grave, psicosis o insuficiencia respiratoria.',
      criterios_tips: 'Hipertensión, potasio bajo y diabetes nueva en un fumador que adelgaza: pide cortisol, no solo aldosterona.',
      criterios_trasplante: 'Si no aparece el tumor, repetir la imagen de forma periódica.',
      pronostico: 'Lo marca el tumor. El cáncer de células pequeñas con Cushing va mal, y las infecciones son causa importante de muerte.',
      algoritmo: ['Rápido y con potasio bajo', 'ACTH alta', 'Tomografía de cuello a pelvis', 'Calcitonina y metanefrinas', 'Controlar el cortisol', 'Quitar el tumor']
    },
    {
      nombre: 'Cushing suprarrenal', color: '#8a5a2b',
      definicion: 'La suprarrenal produce cortisol sin esperar órdenes. La ACTH está baja.',
      epidemiologia: 'Del 15 al 20 % del exceso propio. En el embarazo pasa a ser la causa más común.',
      factores_riesgo: ['Adenoma de una glándula', 'Carcinoma suprarrenal', 'Crecimiento nodular de las dos glándulas', 'Complejo de Carney', 'Familiar con crecimiento nodular'],
      clinica: 'Adenoma: avance lento, sin exceso de vello. Carcinoma: rápido, con vello, acné o voz grave. <strong>Secreción autónoma leve</strong>: sin signos de Cushing, con hipertensión, diabetes o fracturas.',
      criterios_dx: 'Cortisol mayor de 1.8 µg/dL tras dexametasona con <strong>ACTH baja</strong>. Si no hay signos de Cushing, se llama secreción autónoma leve de cortisol.',
      laboratorio: 'DHEA-S y andrógenos si crece rápido o la imagen preocupa. <strong>Metanefrinas antes de operar</strong> toda masa que no parezca un adenoma típico.',
      dx_diferencial: 'Corticoides de fuera: ACTH baja, pero cortisol también bajo.',
      tx_medico: 'Tomografía sin contraste. <strong>10 unidades o menos y homogénea: benigna.</strong> De 4 cm o más y heterogénea, o más de 20 unidades: riesgo de cáncer, decidir en equipo. Adenoma con Cushing: quitar la glándula por laparoscopia.',
      tx_farmacologico: '<strong>Hidrocortisona a dosis de estrés en la cirugía y después</strong>: la otra glándula está dormida. En el carcinoma, mitotano; es teratógeno y necesita más hidrocortisona de la habitual.',
      criterios_uci: 'Hipotensión, vómito o glucosa baja en los días siguientes a la cirugía.',
      criterios_tips: 'En la secreción leve no se opera por la cifra, sino por lo que causa: hipertensión, diabetes, fracturas, edad y preferencia de la persona.',
      criterios_trasplante: 'La glándula sana tarda en despertar: alrededor de 18 meses. Medir el cortisol de la mañana antes de suspender.',
      pronostico: 'El adenoma se cura casi siempre con la cirugía.',
      algoritmo: ['ACTH baja', 'Tomografía sin contraste', '¿Tamaño y densidad?', 'Metanefrinas si no es típica', 'Cirugía', 'Hidrocortisona y descenso']
    },
    {
      nombre: 'Cushing grave: horas, no semanas', color: '#8c2e3a',
      definicion: 'Exceso de cortisol con una complicación que puede matar: <strong>infección, embolia pulmonar, daño cardiovascular o psicosis aguda</strong>.',
      fisiopatologia: 'Con cortisol muy alto, el riñón no alcanza a inactivarlo y actúa como aldosterona: retiene sodio y pierde potasio.',
      factores_riesgo: ['ACTH ectópica', 'Carcinoma suprarrenal', 'Cortisol en orina más de 10 veces el límite', 'Diagnóstico tardío'],
      clinica: 'Debilidad que impide levantarse, edema, presión muy alta, confusión o psicosis. <strong>La fiebre puede faltar</strong> aunque haya sepsis.',
      criterios_dx: 'Es clínico. La guía recomienda bajar el cortisol <strong>en 24 a 72 horas</strong>, aun con pocos datos de laboratorio.',
      laboratorio: 'Tomar cortisol y ACTH antes de tratar. Potasio, magnesio, glucosa, gases, cultivos, electrocardiograma. Con etomidato, <strong>cortisol cada 4 a 6 horas</strong>.',
      dx_diferencial: 'Sepsis sin Cushing: el estrés también eleva el cortisol. Miran a favor los moretones, la debilidad proximal y el potasio muy bajo.',
      tx_medico: 'Tratar lo que mata: antibiótico, anticoagulación, insulina, presión. Potasio, y espironolactona si no basta. Suprarrenalectomía de las dos glándulas si nada lo controla.',
      tx_farmacologico: 'Si puede tragar: <strong>ketoconazol</strong> 400 a 1600 mg al día, <strong>metirapona</strong> 500 mg a 6 g al día, cada 6 a 8 horas, solas o juntas; u osilodrostat. Si no: <strong>etomidato en terapia intensiva</strong>, carga de 3 a 5 mg y después <strong>0.03 a 0.10 mg/kg por hora</strong>.',
      criterios_uci: 'Todo paciente con etomidato, choque, insuficiencia respiratoria, psicosis o arritmia por potasio.',
      criterios_tips: 'Meta: cortisol de <strong>10 a 20 µg/dL</strong>, que es lo esperable en alguien grave. Si baja más, dar hidrocortisona. <strong>Cuidado con el punto decimal</strong>: es 0.03, no 0.3. El consenso de 2021 admite de 0.5 a 1 mg/kg por hora solo para bloqueo completo, con hidrocortisona.',
      criterios_trasplante: 'Ya estable, pasar a fármaco oral y completar la localización.',
      pronostico: 'En una revisión de 76 pacientes con etomidato, 8 de cada 10 llegaron vivos al tratamiento definitivo.',
      algoritmo: ['Aspecto de Cushing y complicación grave', 'Cortisol y ACTH, sin esperar', 'Potasio, antibiótico, heparina', '¿Traga? Ketoconazol o metirapona', '¿No? Etomidato en intensiva', 'Cortisol cada 4 a 6 horas']
    },
    {
      nombre: 'Fármacos que bajan el cortisol', color: '#4a5a6b',
      definicion: 'Controlan el exceso mientras se opera, si la cirugía falla o mientras actúa la radiación. No sustituyen a quitar el tumor.',
      fisiopatologia: 'Hay tres sitios de acción: la fábrica en la suprarrenal, el tumor de la hipófisis y el receptor del cortisol.',
      clinica: 'Se ajusta por mejoría clínica y cifras. <strong>Cansancio, náusea, vómito o hipotensión</strong> pueden ser falta de cortisol por exceso de tratamiento, no solo efecto adverso.',
      criterios_dx: 'Dos estrategias: <strong>ajustar</strong> hasta un cortisol normal, o <strong>bloquear y reponer</strong> con hidrocortisona, útil en la forma cíclica o muy grave.',
      laboratorio: '<strong>Ketoconazol</strong>: enzimas del hígado antes y seguido al inicio; reducir o suspender por arriba de 3 veces el límite. <strong>Todos</strong>: potasio y electrocardiograma por el QT. Con metirapona u osilodrostat, algunos métodos leen un cortisol falsamente alto.',
      dx_diferencial: 'Falta de respuesta: dosis baja, mala absorción por omeprazol, inductor nuevo o tumor que crece.',
      tx_medico: 'Radiación de hipófisis: tarda meses a años y puede dañar otras hormonas. Tras quitar las dos suprarrenales por enfermedad de Cushing, vigilar que el tumor no crezca (síndrome de Nelson).',
      tx_farmacologico: '<strong>Ketoconazol</strong> 400 a 1200 mg al día; con acidez, sin omeprazol. <strong>Metirapona</strong> 500 mg a 6 g al día. <strong>Osilodrostat</strong>, mantenimiento usual de 2 a 7 mg dos veces al día. <strong>Mifepristona</strong> 300 a 1200 mg al día: bloquea el receptor, el cortisol sigue alto y no sirve para vigilar.',
      criterios_uci: 'Ictericia, desmayo, arritmia o datos de crisis suprarrenal.',
      criterios_tips: 'El ketoconazol choca con muchos fármacos: estatinas, anticoagulantes, midazolam. <strong>Revisa la lista completa antes de recetar.</strong>',
      criterios_trasplante: 'Enseñar qué hacer si vomita o tiene fiebre: suspender el fármaco y acudir. Mitotano y mifepristona, contraindicados si busca embarazo.',
      pronostico: 'Ketoconazol normaliza el cortisol en cerca de 65 %, y 15 a 25 % pierde el efecto con el tiempo.',
      algoritmo: ['¿Para qué: puente o largo plazo?', 'Hígado, potasio y QT', 'Interacciones', 'Dosis baja y subir', '¿Náusea o hipotensión? Pensar en falta', 'Imagen de hipófisis cada 6 a 12 meses']
    },
    {
      nombre: 'Trombosis', color: '#8c2e3a',
      definicion: 'El Cushing activo espesa la coagulación. El riesgo empieza años antes del diagnóstico y sigue tras la cirugía.',
      fisiopatologia: 'Suben el fibrinógeno, el factor VIII y el factor de von Willebrand, y baja la capacidad de disolver coágulos. A la vez la piel frágil sangra con facilidad.',
      epidemiologia: 'Trombosis venosa en 4 a 10 % de los casos activos. En un registro europeo, 87 % de los eventos ocurrió después de la cirugía.',
      factores_riesgo: ['Las primeras 4 semanas tras la cirugía', 'Cáncer', 'Inmovilidad u hospitalización', 'Estrógenos orales o embarazo', 'Más de 60 años', 'Trombosis previa'],
      clinica: 'Pierna hinchada, disnea o dolor torácico. El edema del propio Cushing puede ocultarla.',
      criterios_dx: 'Valorar la profilaxis en <strong>todos</strong> al confirmar el diagnóstico. Hospitalizado y con Cushing activo: darla, sin importar el motivo de ingreso, salvo contraindicación.',
      laboratorio: 'Plaquetas y creatinina antes de iniciar. No usarla con plaquetas menores de 75 000 o presión mayor de 200/120 mmHg.',
      dx_diferencial: 'Trombofilia hereditaria. Una trombosis sin explicación puede ser la primera pista de Cushing.',
      tx_medico: 'Caminar pronto tras la cirugía. <strong>Medias de compresión: hay desacuerdo</strong>. El consenso de 2021 las aconseja; el panel de 2025 no, por falta de beneficio y riesgo de lesionar la piel.',
      tx_farmacologico: '<strong>Heparina de bajo peso molecular a dosis profiláctica</strong> según peso. Última dosis 24 horas antes de operar y reiniciar 24 horas después. Tras la remisión, por lo general <strong>3 meses</strong>. Los anticoagulantes orales directos no están aprobados para esto.',
      criterios_uci: 'Embolia pulmonar con hipotensión u oxígeno bajo.',
      criterios_tips: 'Preguntar por anticonceptivos orales antes de la cirugía: valorar cambiarlos por otro método, sin dejarla desprotegida.',
      criterios_trasplante: 'Dar por escrito cuándo termina la heparina y qué síntomas obligan a volver.',
      pronostico: 'Las causas vasculares son la primera causa de muerte en el Cushing.',
      algoritmo: ['Cushing confirmado', '¿Riesgo de sangrado?', 'Hospitalizado: heparina', 'Pausa de 24 h antes de cirugía', 'Reiniciar a las 24 h', '3 meses tras la remisión']
    },
    {
      nombre: 'Infecciones y Pneumocystis', color: '#a8562a',
      definicion: 'El exceso de cortisol debilita las defensas y <strong>esconde la fiebre</strong>. Es la segunda causa de muerte.',
      fisiopatologia: 'Cuanto más cortisol, más riesgo. Al bajarlo de golpe las defensas despiertan, y un germen que estaba callado puede dar la cara con fuerza.',
      epidemiologia: 'Infecciones graves en cerca de 20 % con enfermedad de Cushing y hasta 50 % con ACTH ectópica. En un centro, 5 de 53 pacientes tuvieron neumonía por <em>Pneumocystis</em>, <strong>todos después de empezar a bajar el cortisol</strong>.',
      factores_riesgo: ['ACTH ectópica o cáncer', 'Cortisol en orina muy alto, sobre todo más de 20 veces el límite', 'Inicio reciente del tratamiento', 'Diabetes mal controlada'],
      clinica: 'Tos seca y disnea que aparecen días después de iniciar ketoconazol o metirapona. Hongos en piel y uñas, infección urinaria repetida, abscesos.',
      criterios_dx: 'Buscar infección con <strong>umbral bajo</strong>, aunque no haya fiebre. <em>Pneumocystis</em>: imagen compatible y germen en el lavado bronquial.',
      laboratorio: 'Los leucocitos altos no ayudan: el cortisol los eleva solo. Cultivos, imagen de tórax y, según el caso, antígeno de criptococo y estudio de tuberculosis.',
      dx_diferencial: 'Embolia pulmonar, insuficiencia cardiaca, progresión del cáncer.',
      tx_medico: 'Controlar el cortisol y la infección al mismo tiempo. Vacunas contra influenza, neumococo y herpes zóster.',
      tx_farmacologico: '<strong>Trimetoprima con sulfametoxazol a dosis profiláctica, antes de bajar el cortisol.</strong> Un grupo de expertos la propone para todos y sobre todo en ACTH ectópica o cifras extremas. Las guías de Cushing no la incluyen: decidir caso por caso.',
      criterios_uci: 'Oxígeno bajo, choque o confusión.',
      criterios_tips: 'Un abdomen «blando» no descarta perforación: el cortisol apaga el dolor y la defensa. Pide imagen pronto.',
      criterios_trasplante: 'Mantener la profilaxis hasta que el efecto del cortisol sobre las defensas haya pasado.',
      pronostico: 'La neumonía por <em>Pneumocystis</em> mató a 6 de cada 10 en las series publicadas.',
      algoritmo: ['Sin fiebre no descarta', 'Cultivos e imagen pronto', '¿Cortisol extremo o ectópico?', 'Profilaxis antes de bajarlo', 'Disnea nueva: buscar Pneumocystis', 'Vacunas']
    },
    {
      nombre: 'Presión, azúcar, hueso y ánimo', color: '#4f6b3a',
      definicion: 'El daño que deja el cortisol. Se trata desde el primer día, sin esperar a la cirugía, y puede seguir después de curarse.',
      epidemiologia: 'Hipertensión en 70 a 85 %, glucosa alterada en 45 a 70 %, síntomas psiquiátricos en 70 a 85 % y fracturas vertebrales en 30 a 50 %.',
      factores_riesgo: ['Años de exceso sin diagnóstico', 'Cortisol muy alto', 'Edad avanzada', 'Hombre, en el caso del hueso'],
      clinica: 'Preguntar por dolor de espalda, estatura perdida, tristeza, irritabilidad, insomnio, ideas suicidas y deseo sexual.',
      criterios_dx: 'En todos, al diagnóstico: presión, glucosa y hemoglobina glucosilada, lípidos, densitometría con <strong>imagen de columna</strong> y valoración del ánimo.',
      laboratorio: 'Potasio, glucosa, hemoglobina glucosilada, lípidos y vitamina D. Puede haber fracturas con <strong>densidad ósea normal</strong>.',
      dx_diferencial: 'Diabetes, hipertensión u osteoporosis primarias que coinciden.',
      tx_medico: 'Rehabilitación: el músculo no se recupera solo. Apoyo en salud mental para la persona y su familia.',
      tx_farmacologico: 'Cada problema según su guía. En hueso, calcio, vitamina D y <strong>bifosfonato</strong> si el exceso persiste, aun con densidad normal. <strong>Al controlar el cortisol, bajar insulina y antihipertensivos</strong>, o vendrán hipoglucemia e hipotensión.',
      criterios_uci: 'Ideas suicidas, psicosis, crisis hipertensiva o estado hiperosmolar.',
      criterios_tips: 'Dile que el ánimo es parte de la enfermedad y no debilidad de carácter. Suele mejorar, pero despacio.',
      criterios_trasplante: 'Seguir tratando cada problema hasta que se resuelva. Algunos quedan de por vida.',
      pronostico: 'El riesgo cardiovascular baja con la remisión, sin llegar siempre a lo normal.',
      algoritmo: ['Presión, glucosa y lípidos', 'Columna y densitometría', 'Ánimo y riesgo suicida', 'Tratar desde hoy', 'Bajar dosis al controlar', 'Rehabilitación']
    },
    {
      nombre: 'Después de la cirugía', color: '#3f6b52',
      definicion: 'La cirugía que funciona deja <strong>cortisol bajo</strong>. Es buena noticia y a la vez un riesgo: hay que reponerlo.',
      fisiopatologia: 'Las células sanas de la hipófisis llevan años dormidas. Tardan de 6 a 12 meses en despertar tras operar la hipófisis, y unos 18 meses tras quitar una suprarrenal.',
      clinica: '<strong>Síndrome de retiro</strong>: dolor muscular, cansancio, náusea, piel que se descama y ánimo bajo, <strong>aun con dosis suficiente</strong>. Se sienten peor que antes de operarse. Hay que avisarlo antes.',
      criterios_dx: 'Remisión: cortisol de la mañana <strong>menor de 5 µg/dL</strong> en los primeros 7 días; el consenso de 2021 usa menos de 2. Eje recuperado: cortisol basal o tras estímulo de cerca de 18 µg/dL.',
      laboratorio: 'Cirugía de hipófisis: <strong>sodio varias veces en los días 5 a 14</strong>, porque puede bajar ya en casa. T4 libre y prolactina en 1 a 2 semanas. Resonancia en 1 a 3 meses.',
      dx_diferencial: 'Retiro: electrolitos y presión normales. Insuficiencia: vómito, hipotensión, sodio o glucosa bajos. Ante la duda, tratar como insuficiencia.',
      tx_medico: 'Tras operar la hipófisis, beber solo por sed 7 a 10 días. Familia informada, incapacidad temporal si la necesita, ejercicio suave.',
      tx_farmacologico: 'Hidrocortisona de reemplazo: <strong>10 a 12 mg/m² al día</strong>, repartida en 2 o 3 tomas, la primera al despertar. Muchos inician más alto, 30 a 60 mg al día, y llegan a 20 mg por la mañana y 10 por la tarde entre las 2 y 6 semanas.',
      criterios_uci: 'Vómito, hipotensión, confusión, convulsiones u orina de varios litros.',
      criterios_tips: 'Lo que mejor funciona en el retiro es <strong>explicarlo y acompañar</strong>: significa que la cirugía sirvió.',
      criterios_trasplante: 'Cortisol de la mañana cada 3 meses, antes de la dosis. Menos de 5: seguir y repetir en 3 a 6 meses. Plan para fiebre y vómito, tarjeta e inyección. Recurrencia: vigilar de por vida.',
      pronostico: 'El eje casi siempre se recupera. Si despierta antes de 6 meses, vigilar más de cerca: puede ser recurrencia.',
      algoritmo: ['Cortisol en los primeros días', 'Hidrocortisona', 'Sodio días 5 a 14', 'Avisar del retiro', 'Cortisol cada 3 meses', 'Salival cada año']
    },
    {
      nombre: 'Embarazo y otras situaciones', color: '#7a4a63',
      definicion: 'Hay personas en quienes la prueba habitual engaña. Cambiar de prueba evita diagnósticos falsos.',
      fisiopatologia: 'En el embarazo suben la proteína que transporta el cortisol y el propio cortisol. La dexametasona frena menos, y todo parece Cushing.',
      epidemiologia: 'En el embarazo la causa suele estar en la <strong>suprarrenal</strong> (54 %) y no en la hipófisis (28 %).',
      factores_riesgo: ['Embarazo', 'Antiepilépticos o rifampicina', 'Estrógenos orales', 'Enfermedad renal', 'Trabajo nocturno', 'Cushing cíclico'],
      clinica: 'En el embarazo, cara roja, peso y estrías rosadas son normales. <strong>No lo son</strong>: estrías violáceas fuera del abdomen, moretones, debilidad proximal y fracturas.',
      criterios_dx: '<strong>Embarazo</strong>: cortisol en orina mayor de <strong>3 veces el límite</strong> en el segundo o tercer trimestre. <strong>No usar dexametasona</strong>. <strong>Riñón</strong>: una dexametasona normal descarta; una alterada no confirma.',
      laboratorio: 'Embarazo: orina o saliva, con límites propios del trimestre. ACTH no suprimida no descarta causa suprarrenal. <strong>Antiepilépticos</strong>: saliva, sangre a medianoche u orina. La carbamazepina también puede elevar falsamente el de orina.',
      dx_diferencial: 'Preeclampsia, diabetes gestacional, cambios normales del embarazo.',
      tx_medico: 'Embarazo: equipo con endocrinología, obstetricia y cirugía. <strong>Cirugía de preferencia en el segundo trimestre</strong>. Resonancia sin contraste. No se recomienda el cateterismo.',
      tx_farmacologico: 'Ningún fármaco está aprobado en el embarazo. El más usado es la <strong>metirapona</strong>, que puede subir la presión. Evitar ketoconazol; <strong>mitotano contraindicado</strong>. Considerar heparina de bajo peso.',
      criterios_uci: 'Preeclampsia, crisis hipertensiva, edema pulmonar o trombosis.',
      criterios_tips: 'Sospecha cíclica: dar frascos para saliva y pedir que tome la muestra <strong>la noche en que se sienta mal</strong>.',
      criterios_trasplante: 'Repetir el estudio después del parto si quedó duda.',
      pronostico: 'Con Cushing activo, la preeclampsia es unas 6 veces más frecuente y la pérdida fetal, 10. Controlarlo mejora ambos.',
      algoritmo: ['¿Quién es el paciente?', 'Embarazo: orina', 'Antiepiléptico o estrógeno: saliva', 'Riñón o turno nocturno: dexametasona', 'Cíclico: muestra con síntomas', 'Repetir si no concuerda']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Tres errores repetidos: operar sin haber confirmado, bajar el cortisol sin cubrir infección ni trombosis, y dar de alta sin plan de hidrocortisona.',
    parametros: [
      'Presión y peso diarios',
      'Potasio, y sodio varias veces tras la cirugía de hipófisis',
      'Glucosa capilar: bajar la insulina al caer el cortisol',
      'Cortisol de la mañana los primeros días tras la cirugía',
      'Datos de infección, aun sin fiebre',
      'Heparina profiláctica indicada y aplicada',
      'Enzimas del hígado y electrocardiograma con ketoconazol',
      'Ánimo, sueño y riesgo suicida'
    ],
    criterios_uci_general: 'Etomidato, sepsis, embolia pulmonar, psicosis con agitación, arritmia por potasio o insuficiencia respiratoria.',
    criterios_tips_general: 'Endocrinología ante cualquier prueba alterada. Neurocirugía con experiencia en hipófisis. Cirugía endocrina si es suprarrenal. Oncología si es ectópica.',
    criterios_trasplante_general: 'Al alta: dosis de hidrocortisona con horarios, plan para fiebre y vómito, fecha de fin de la heparina, cita con laboratorio y teléfono de contacto.',
    prevencion: '<strong>Usar corticoides a la menor dosis y por el menor tiempo.</strong> <strong>Preguntar siempre por suplementos</strong> para dolor, cremas aclarantes e inyecciones. <strong>Vacunas</strong> al día. <strong>Vigilar la recurrencia</strong> de por vida.'
  }
};

export const compCites = {
  '¿Cuándo sospecharlo?': { definicion: [1], epidemiologia: [1, 4], factores_riesgo: [1, 4, 11], clinica: [1, 4], criterios_dx: [1, 4], laboratorio: [1], tx_medico: [1], tx_farmacologico: [2], criterios_tips: [1], criterios_trasplante: [1], pronostico: [1] },
  'Cushing por corticoides': { definicion: [1, 4], factores_riesgo: [1, 4, 17], criterios_dx: [15], laboratorio: [1, 4, 15], tx_farmacologico: [17], criterios_uci: [17], criterios_trasplante: [17] },
  'Suplementos con corticoide oculto': { epidemiologia: [15, 16], clinica: [15, 16], criterios_dx: [15, 16], laboratorio: [15, 16], tx_medico: [15], tx_farmacologico: [15], pronostico: [15] },
  'Parece Cushing y no lo es': { fisiopatologia: [1], factores_riesgo: [1, 3], criterios_dx: [3], laboratorio: [1, 3], dx_diferencial: [1, 3], tx_medico: [3], tx_farmacologico: [3], criterios_tips: [1] },
  'Confirmar el exceso': { factores_riesgo: [1, 5], clinica: [1, 3], criterios_dx: [1, 3], laboratorio: [1, 5], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_trasplante: [1] },
  'ACTH: ¿de dónde viene?': { epidemiologia: [4], clinica: [7, 8], criterios_dx: [4], laboratorio: [4, 8], dx_diferencial: [14, 15], tx_medico: [4], tx_farmacologico: [2, 7], criterios_tips: [1] },
  'Enfermedad de Cushing (hipófisis)': { epidemiologia: [7], criterios_dx: [3, 7], laboratorio: [2, 3, 7], dx_diferencial: [2, 3], tx_medico: [2, 3], tx_farmacologico: [2, 3], criterios_tips: [3], criterios_trasplante: [3], pronostico: [3] },
  'ACTH ectópica': { epidemiologia: [7], factores_riesgo: [3, 7], clinica: [7], criterios_dx: [3, 7], laboratorio: [7], tx_medico: [2, 7], tx_farmacologico: [2, 6] },
  'Cushing suprarrenal': { epidemiologia: [4, 14], factores_riesgo: [2, 4], clinica: [8], criterios_dx: [8], laboratorio: [8], tx_medico: [2, 8], tx_farmacologico: [2, 8], criterios_tips: [8], criterios_trasplante: [2, 8], pronostico: [2] },
  'Cushing grave: horas, no semanas': { definicion: [2], factores_riesgo: [6], clinica: [11], criterios_dx: [2], laboratorio: [2], dx_diferencial: [11], tx_medico: [2], tx_farmacologico: [2, 6], criterios_tips: [2, 3], pronostico: [6, 9] },
  'Fármacos que bajan el cortisol': { criterios_dx: [2, 6], laboratorio: [2, 3], tx_medico: [2], tx_farmacologico: [2, 3], criterios_tips: [2, 3], criterios_trasplante: [2, 3], pronostico: [3] },
  'Trombosis': { definicion: [10], fisiopatologia: [3], epidemiologia: [10, 11], factores_riesgo: [2, 10], criterios_dx: [10], laboratorio: [10], dx_diferencial: [4], tx_medico: [3, 10], tx_farmacologico: [10], criterios_tips: [3, 10], pronostico: [11] },
  'Infecciones y Pneumocystis': { definicion: [11], fisiopatologia: [11, 12], epidemiologia: [11, 12], factores_riesgo: [11, 12], clinica: [11, 12], criterios_dx: [11, 12], laboratorio: [11], tx_medico: [2, 11], tx_farmacologico: [12], criterios_trasplante: [12], pronostico: [12] },
  'Presión, azúcar, hueso y ánimo': { epidemiologia: [3, 4], factores_riesgo: [3], criterios_dx: [2, 3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3, 13], criterios_trasplante: [2], pronostico: [3] },
  'Después de la cirugía': { fisiopatologia: [2], clinica: [2, 13], criterios_dx: [2, 3], laboratorio: [2], tx_medico: [13], tx_farmacologico: [2, 13], criterios_tips: [13], criterios_trasplante: [2, 3], pronostico: [2] },
  'Embarazo y otras situaciones': { fisiopatologia: [14], epidemiologia: [14], factores_riesgo: [1], clinica: [14], criterios_dx: [1, 14], laboratorio: [1, 14], tx_medico: [14], tx_farmacologico: [2, 14], pronostico: [14] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Estrías violáceas de más de 1 cm', p: 'Exceso de cortisol', desc: 'Piel que se rompe por falta de colágeno. Las rosadas y finas son comunes.' },
  { s: 'Moretones sin recordar golpe', p: 'Piel y vasos frágiles', desc: 'De los signos que mejor distinguen.' },
  { s: 'No puede levantarse de la silla sin las manos', p: 'Debilidad proximal', desc: 'Músculo perdido en muslos y hombros.' },
  { s: 'Cara redonda y cortisol bajo', p: 'Corticoide de fuera', desc: 'Preguntar por cremas, inyecciones y suplementos.' },
  { s: 'Fumador que adelgaza, con potasio de 2.4', p: 'ACTH ectópica', desc: 'Puede no tener el aspecto clásico.' },
  { s: 'Vello, acné y voz grave en pocos meses', p: 'Carcinoma suprarrenal', desc: 'Andrógenos altos y masa grande.' },
  { s: 'Disnea días después de bajar el cortisol', p: 'Pneumocystis o embolia', desc: 'Buscar las dos.' },
  { s: 'Dolor de cuerpo tras una cirugía exitosa', p: 'Síndrome de retiro', desc: 'Esperable. Descartar primero falta de cortisol.' }
];

export const escalaRefs = {
  'Prueba inicial: elegir y leer (calculadora disponible)': [1, 3],
  'ACTH: ¿de dónde viene? (calculadora disponible)': [3, 4]
};
export const escalaCalc = {
  'Prueba inicial: elegir y leer (calculadora disponible)': 'pruebaCushing',
  'ACTH: ¿de dónde viene? (calculadora disponible)': 'origenCushing'
};

export const compGroups = [
  { title: 'Reconocerlo', items: ['¿Cuándo sospecharlo?', 'Cushing por corticoides', 'Suplementos con corticoide oculto', 'Parece Cushing y no lo es'] },
  { title: 'Confirmarlo y hallar la causa', items: ['Confirmar el exceso', 'ACTH: ¿de dónde viene?', 'Enfermedad de Cushing (hipófisis)', 'ACTH ectópica', 'Cushing suprarrenal'] },
  { title: 'Tratarlo y cuidar lo demás', items: ['Cushing grave: horas, no semanas', 'Fármacos que bajan el cortisol', 'Trombosis', 'Infecciones y Pneumocystis', 'Presión, azúcar, hueso y ánimo'] },
  { title: 'Después y casos especiales', items: ['Después de la cirugía', 'Embarazo y otras situaciones'] }
];

export const complicacionesIntro = 'Dieciséis fichas en cuatro grupos. Si solo hay tiempo para una, «Confirmar el exceso»: casi todos los errores empiezan ahí.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Primero descartar corticoides. Después, confirmar el exceso con dos pruebas distintas. Solo entonces, la ACTH y la imagen.';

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
  root: { title: '¿Exceso de cortisol?', color: '#7a3f5c', target: 'definicion' },
  branches: [
    { title: '¿Viene de fuera?', sub: 'Lo más frecuente', color: '#6b4a2e', target: 'complicaciones', leaves: [
      { title: 'Corticoides', sub: 'Todas las vías', color: '#6b4a2e', target: 'complicaciones' },
      { title: 'Suplementos', sub: 'Dexametasona oculta', color: '#a8562a', target: 'complicaciones' }
    ] },
    { title: '¿Es real?', sub: 'Dos pruebas distintas', color: '#3d5a73', target: 'diagnostico', leaves: [
      { title: 'Un poco alto', sub: '¿Depresión, alcohol?', color: '#5d5678', target: 'complicaciones' },
      { title: 'Las dos altas', sub: 'Pedir ACTH', color: '#3d5a73', target: 'clasificacion' }
    ] },
    { title: '¿De dónde?', sub: 'Lo dice la ACTH', color: '#8c2e3a', target: 'clasificacion', leaves: [
      { title: 'ACTH baja', sub: 'Suprarrenal', color: '#8a5a2b', target: 'clasificacion' },
      { title: 'ACTH alta', sub: 'Hipófisis o ectópica', color: '#8c2e3a', target: 'clasificacion' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 2, 7], laboratorio: [1, 3, 4, 15], no_invasivos: [1], imagen: [2, 3, 8] };
export const clasificacionCite = [1, 4];
export const seguimientoCite = [2, 3, 10];
export const figurasDefinicion = [];
export const figurasClasificacion = [];

// Dos figuras de dibujo propio, en 480 de ancho, con texto de 13 o más para leerse a 390 px.
const ROJO = '#b5654f', AMBAR = '#b08a3e', VERDE = '#5b9477', AZUL = '#6b8bab', MORADO = '#8d7bab';
const paso = (i, num, t, s, color) => {
  const y = 8 + i * 76;
  return `
  <circle cx="34" cy="${y + 31}" r="22" fill="${color}" opacity="0.34" stroke="${color}" stroke-width="2"/>
  <text x="34" y="${y + 37}" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">${num}</text>
  <rect x="70" y="${y}" width="404" height="62" rx="8" fill="var(--panel)" stroke="${color}" stroke-width="2"/>
  <text x="86" y="${y + 26}" font-size="15.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="86" y="${y + 47}" font-size="13.5" fill="var(--ink-dim)">${s}</text>`;
};
const filaOrigen = (i, t, acth, cort, img, color) => {
  const y = 52 + i * 60;
  return `
  <rect x="6" y="${y}" width="468" height="52" rx="8" fill="${color}" opacity="0.16" stroke="${color}" stroke-width="1.5"/>
  <text x="18" y="${y + 31}" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="196" y="${y + 32}" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">${acth}</text>
  <text x="276" y="${y + 32}" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--ink)">${cort}</text>
  <text x="394" y="${y + 31}" text-anchor="middle" font-size="13.5" fill="var(--ink)">${img}</text>`;
};
export const figuras = {
  'camino-cushing': {
    titulo: 'El orden que evita errores',
    fuente: 'Endocrine Society, 2008, y Savas y colaboradores, 2022 (dibujo propio).',
    html: `<svg viewBox="0 0 480 346" role="img" aria-labelledby="cu-title cu-desc">
      <title id="cu-title">Cuatro pasos para diagnosticar el síndrome de Cushing</title>
      <desc id="cu-desc">Uno, descartar corticoides por cualquier vía. Dos, una prueba inicial. Tres, si está alterada, otra prueba distinta. Cuatro, con las dos alteradas, medir ACTH y después pedir la imagen.</desc>
      ${paso(0, '1', '¿Usa corticoides?', 'Pastilla, crema, inyección o suplemento', AMBAR)}
      ${paso(1, '2', 'Una prueba inicial', 'Dexametasona, saliva u orina', AZUL)}
      ${paso(2, '3', '¿Alterada? Otra distinta', 'Una sola no hace el diagnóstico', AZUL)}
      ${paso(3, '4', '¿Las dos? ACTH, y luego imagen', 'La imagen antes de tiempo confunde', ROJO)}
      <text x="240" y="332" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">Si está grave, se trata sin esperar</text>
    </svg>`
  },
  'origen-cushing': {
    titulo: '¿De dónde viene el cortisol?',
    fuente: 'Savas y colaboradores, 2022, y Wei y colaboradores, 2025 (dibujo propio).',
    html: `<svg viewBox="0 0 480 326" role="img" aria-labelledby="or-title or-desc">
      <title id="or-title">ACTH y cortisol según la causa del síndrome de Cushing</title>
      <desc id="or-desc">Corticoides de fuera: ACTH baja y cortisol bajo; revisar envases. Suprarrenal: ACTH baja y cortisol alto; tomografía. Hipófisis: ACTH normal o alta y cortisol alto; resonancia. Ectópica: ACTH alta y cortisol alto; tomografía de cuerpo.</desc>
      <text x="196" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink-dim)">ACTH</text>
      <text x="276" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink-dim)">Cortisol</text>
      <text x="394" y="32" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink-dim)">Qué sigue</text>
      ${filaOrigen(0, 'Corticoides', 'baja', 'bajo', 'Ver envases', AMBAR)}
      ${filaOrigen(1, 'Suprarrenal', 'baja', 'alto', 'Tomografía', VERDE)}
      ${filaOrigen(2, 'Hipófisis', 'no baja', 'alto', 'Resonancia', MORADO)}
      ${filaOrigen(3, 'Ectópica', 'alta', 'alto', 'Tórax y abdomen', ROJO)}
      <text x="240" y="312" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">Cara redonda con cortisol bajo: viene de fuera</text>
    </svg>`
  }
};
