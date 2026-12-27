// topics/nefrotoxicidad-farmacos/content.js - Nefrotoxicidad por fármacos, vista por un internista.
//
// Alcance: cómo sospechar y prevenir el daño por fármacos, la subida de creatinina sin daño, AINE con IECA y diurético, contraste yodado,
//   vancomicina, aminoglucósidos, polimixinas, anfotericina B, cristales, cisplatino, metotrexato, inhibidores de calcineurina y otros.
//   Se enlaza, sin repetirlo, con nefropatia-tubulointersticial (nefritis por fármacos, litio, ácido aristolóquico, inmunoterapia, Fanconi),
//   lesion-renal-aguda (estadios y diálisis), toxicidad-quimio-radioterapia (cisplatino en detalle) y uso-racional-antimicrobianos.
//
// Fuentes: [1] revisión general 2022, [2] ACR y NKF contraste 2020, [3] radiólogos de Canadá 2022, [4] KDIGO lesión renal aguda 2012,
//   [5] KDIGO enfermedad renal crónica 2024, [6] AINE, IECA y diurético 2025, [7] vancomicina 2022, [8] ensayo ACORN 2023,
//   [9] polimixinas 2019, [10] anfotericina 2026, [11] cristales 2021, [12] cisplatino 2024, [13] glucarpidasa 2018, [14] calcineurina 2020.
//   De [8] solo se leyó el resumen, y solo se citan datos que están en él. [10] fue financiada por el fabricante de la forma liposomal.
//
// Avisos de lectura:
//   - Contraste: [2] habla solo de la vía venosa. [2] indica solución salina con filtrado menor de 30 o daño agudo; [3] dice que falta
//     evidencia aun en ese grupo. [4] (2012) sugería acetilcisteína; [2] y [3] ya no. IECA: [2] pide considerar pausa, [3] no la recomienda.
//   - Vancomicina: el valle menor de 15 es de [1]; el área de 400 a 600 es de [7].
//   - Vancomicina con piperacilina: los estudios observacionales hallan más subida de creatinina ([1], [7]); el ensayo [8] no la halló.
//     [8] incluyó a personas con y sin vancomicina, y el resumen no separa los dos grupos.
//   - No se usa el borrador KDIGO 2026: pide no citarlo.
export const meta = {
  id: 'nefrotoxicidad-farmacos',
  titulo: 'Nefrotoxicidad por fármacos',
  accent: '#7a4a2e'
};

export const definicionText = `<p style="margin:0 0 14px;">Es el daño del riñón que causa un <strong>medicamento</strong> o el contraste. Casi nunca da síntomas: se descubre porque <strong>sube la creatinina</strong>.</p>
<p style="margin:0 0 14px;">Hay cuatro formas de dañar: <strong>baja el flujo</strong> (AINE, IECA, tacrolimus), <strong>lesiona el túbulo</strong> (aminoglucósidos, vancomicina, cisplatino), <strong>inflama</strong> (omeprazol, betalactámicos) o <strong>forma cristales</strong> (aciclovir, metotrexato). Algunos suben la creatinina <strong>sin dañar</strong>.</p>
<p style="margin:0;">La regla del tema: <strong>antes de dar un tóxico, ver el filtrado, corregir la deshidratación y quitar los otros tóxicos</strong>. Después, medir la creatinina en los días en que ese fármaco suele dañar.</p>`;
export const definicionCite = [1, 11];

export const bibliografia = [
  'Perazella MA, Rosner MH. Drug-Induced Acute Kidney Injury. Clin J Am Soc Nephrol. 2022;17(8):1220-1233. doi:10.2215/CJN.11290821',
  'Davenport MS, Perazella MA, Yee J, Dillman JR, Fine D, McDonald RJ, et al. Use of Intravenous Iodinated Contrast Media in Patients With Kidney Disease: Consensus Statements from the American College of Radiology and the National Kidney Foundation. Kidney Med. 2020;2(1):85-93. doi:10.1016/j.xkme.2020.01.001',
  'Macdonald DB, Hurrell CD, Costa AF, McInnes MDF, O\'Malley M, Barrett BJ, et al. Canadian Association of Radiologists Guidance on Contrast-Associated Acute Kidney Injury. Can J Kidney Health Dis. 2022;9:20543581221097455. doi:10.1177/20543581221097455',
  'Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012;2(1):1-138.',
  'Kidney Disease: Improving Global Outcomes (KDIGO) CKD Work Group. KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117-S314.',
  'Calvo DM, Saiz LC, Leache L, Celaya MC, Gutiérrez-Valencia M. Acute kidney injury and morbi-mortality associated with "triple whammy" combination: Systematic review and meta-analysis. Br J Clin Pharmacol. 2025;91(11):3031-3041. doi:10.1002/bcp.70263',
  'Kan WC, Chen YC, Wu VC, Shiao CC. Vancomycin-Associated Acute Kidney Injury: A Narrative Review from Pathophysiology to Clinical Application. Int J Mol Sci. 2022;23(4):2052. doi:10.3390/ijms23042052',
  'Qian ET, Casey JD, Wright A, Wang L, Shotwell MS, Siemann JK, et al. Cefepime vs Piperacillin-Tazobactam in Adults Hospitalized With Acute Infection: The ACORN Randomized Clinical Trial. JAMA. 2023;330(16):1557-1567. doi:10.1001/jama.2023.20583',
  'Nation RL, Rigatto MHP, Falci DR, Zavascki AP. Polymyxin Acute Kidney Injury: Dosing and Other Strategies to Reduce Toxicity. Antibiotics (Basel). 2019;8(1):24. doi:10.3390/antibiotics8010024',
  'Maertens J, Birne R, Felton T, Neofytos D, Hoenigl M. Liposomal amphotericin B and renal safety: review of the evidence and clinical considerations. J Antimicrob Chemother. 2026;81(2):dkaf473. doi:10.1093/jac/dkaf473',
  'Perazella MA, Herlitz LC. The Crystalline Nephropathies. Kidney Int Rep. 2021;6(12):2942-2957. doi:10.1016/j.ekir.2021.09.003',
  'Sikking C, Niggebrugge-Mentink KL, van der Sman ASE, Smit RHP, Bouman-Wammes EW, Beex-Oosterhuis MM, et al. Hydration Methods for Cisplatin Containing Chemotherapy: A Systematic Review. Oncologist. 2024;29(2):e173-e186. doi:10.1093/oncolo/oyad297',
  'Ramsey LB, Balis FM, O\'Brien MM, Schmiegelow K, Pauley JL, Bleyer A, et al. Consensus Guideline for Use of Glucarpidase in Patients with High-Dose Methotrexate Induced Acute Kidney Injury and Delayed Methotrexate Clearance. Oncologist. 2018;23(1):52-61. doi:10.1634/theoncologist.2017-0243',
  'Farouk SS, Rein JL. The Many Faces of Calcineurin Inhibitor Toxicity: What the FK? Adv Chronic Kidney Dis. 2020;27(1):56-66. doi:10.1053/j.ackd.2019.08.006'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuadro habitual',
      tituloB: 'No espera',
      compensada: 'Persona sin síntomas, con creatinina que sube días después de iniciar un fármaco. Muchas veces orina normal. Puede haber calambres por magnesio o potasio bajos.',
      descompensada: 'Orina escasa, potasio alto, confusión con aciclovir, creatinina que sube el primer día después del metotrexato, o anemia con plaquetas bajas con tacrolimus.'
    },
    laboratorio: [
      { prueba: 'Creatinina basal y seriada', utilidad: 'Es la prueba central. Sin un valor previo no se puede fechar el daño.' },
      { prueba: 'Examen de orina', utilidad: 'Cilindros con cristales: cristales del fármaco. Leucocitos: pensar en nefritis. Orina normal: flujo bajo o subida aparente.' },
      { prueba: 'Potasio y magnesio', utilidad: 'Bajan con anfotericina, cisplatino y aminoglucósidos. El potasio sube con tacrolimus, trimetoprima e IECA.' },
      { prueba: 'Nivel del fármaco', utilidad: 'Vancomicina, aminoglucósidos, tacrolimus, ciclosporina y metotrexato.' },
      { prueba: 'Cistatina C', utilidad: 'Ayuda cuando se sospecha que el fármaco solo altera la creatinina.' }
    ],
    no_invasivos: [
      { metodo: 'Lista completa con fechas', interpretacion: 'Incluye lo que toma sin receta, herbolaria, suplementos y contraste reciente.', cutoff: 'Inicio, dosis y último cambio' },
      { metodo: 'Dosis contra filtrado', interpretacion: 'Una dosis normal es alta si el filtrado bajó.', cutoff: 'En cada fármaco' },
      { metodo: 'Volumen', interpretacion: 'Vómito, diarrea, ayuno o diurético aumentan casi cualquier toxicidad.', cutoff: 'Antes de la primera dosis' }
    ],
    imagen: [
      { modalidad: 'Ecografía renal', hallazgos: 'Descarta obstrucción. Algunos fármacos forman cálculos: sulfadiazina, atazanavir, indinavir y triamtereno.' },
      { modalidad: 'Biopsia renal', hallazgos: 'Cuando no mejora al retirar el fármaco o hay varias causas posibles.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Se ordena por <strong>cómo daña</strong>: flujo, túbulo, inflamación o cristales. Eso dice qué hacer. Si es flujo, mejora en días al retirarlo. Si es túbulo, tarda semanas. Si es inflamación, no depende de la dosis. Si son cristales, dependen del volumen, la dosis y el pH.',
    escalas: [
      { nombre: 'Contraste yodado: umbral para proteger', componentes: 'Filtrado · daño agudo', formula: 'Filtrado menor de 30 o daño renal agudo.', interpretacion: 'De 45 o más: sin preparación. De 30 a 44: solo si suma riesgos. Urgencia vital: se hace el estudio.' },
      { nombre: 'Creatinina que sube con IECA o ARA-II', componentes: 'Creatinina antes y después · potasio', formula: 'Más de 30 % en las primeras 4 semanas.', interpretacion: 'Hasta 30 %: continuar. Más de 30 %: buscar deshidratación, AINE, diurético en exceso y estenosis renal.' },
      { nombre: 'Vancomicina: área de 24 horas', componentes: 'Dos niveles o un programa de cálculo', formula: 'Meta de 400 a 600 mg·h/L.', interpretacion: 'Arriba de 650 hubo más daño renal. Es para infección grave por SARM con CIM de 1 mg/L.' },
      { nombre: 'Tiempo de aparición', componentes: 'Día en que subió la creatinina', formula: 'Contraste: 2 días. Vancomicina: 4 a 8. Aminoglucósido y cisplatino: 5 a 7.', interpretacion: 'Si no coincide, buscar otra causa. No sirve para descartar.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Antes de dar un fármaco tóxico', color: '#7a4a2e',
      definicion: 'La mayor parte del riesgo se puede ver antes de la primera dosis. Unos riesgos se corrigen y otros solo obligan a vigilar.',
      factores_riesgo: ['Deshidratación o presión baja', 'Otro tóxico al mismo tiempo', 'Dosis alta para su filtrado', 'Tratamiento largo', 'Edad avanzada con filtrado menor de 45', 'Diabetes, cirrosis, insuficiencia cardiaca o cirugía mayor', 'Terapia intensiva o trasplante'],
      clinica: 'Preguntar por vómito, diarrea y ayuno. Revisar analgésicos sin receta, hierbas y suplementos.',
      criterios_dx: 'Creatinina que sube después del fármaco, en el tiempo esperado, sin otra causa que lo explique mejor. Suele haber más de una causa.',
      laboratorio: 'Creatinina y electrolitos antes de iniciar. Repetir durante el tratamiento y medir el nivel del fármaco cuando existe.',
      dx_diferencial: 'Choque, sepsis, obstrucción y nefritis intersticial (ver el tema Nefropatía túbulo-intersticial).',
      tx_medico: 'Corregir el volumen, ajustar la dosis al filtrado y quitar los demás tóxicos. Si hay una opción menos tóxica que sirva igual, preferirla.',
      tx_farmacologico: 'No hay un fármaco que repare el túbulo. El tratamiento es retirar el tóxico, mantener el flujo del riñón y no agregar otro.',
      criterios_tips: 'No suspender un fármaco que salva la vida solo por el miedo al riñón. No retirar un fármaco en la enfermedad aguda sin escribir cuándo se reinicia.',
      criterios_trasplante: 'Nefrología si no mejora en pocos días tras el retiro, si la orina es escasa o si el tóxico es indispensable.',
      seguimiento_ambulatorio: 'Revisar toda la medicación en cada cambio de servicio y al egreso. Anotar qué se suspendió y cuándo se reinicia: olvidarlo es el error más reportado.',
      pronostico: 'Si se retira pronto, muchos se recuperan en semanas o meses. Algunos quedan con enfermedad renal crónica.',
      algoritmo: ['Filtrado de hoy', 'Corregir volumen', 'Quitar otros tóxicos', 'Ajustar la dosis', 'Fecha de la próxima creatinina']
    },
    {
      nombre: 'Creatinina que sube sin daño', color: '#4b6a7d',
      definicion: 'Algunos fármacos suben la creatinina sin bajar el filtrado. Otros bajan un poco el filtrado, pero protegen al riñón a largo plazo.',
      factores_riesgo: ['Trimetoprima y cimetidina', 'Cobicistat y dolutegravir', 'Dronedarona', 'Inhibidores de tirosina cinasa, como imatinib y sunitinib', 'Fenofibrato', 'Inicio de un IECA, un ARA-II o un inhibidor de SGLT2'],
      criterios_dx: 'Aparente: subida poco después de iniciar un fármaco que bloquea la secreción de creatinina, con orina normal y sin otros datos de daño. Con IECA o ARA-II se acepta un aumento de hasta 30 % en 4 semanas.',
      laboratorio: 'Cistatina C, o un filtrado calculado con las dos, si la decisión depende del valor real. Con IECA o ARA-II: creatinina, potasio y presión a las 2 a 4 semanas.',
      dx_diferencial: 'La trimetoprima con sulfametoxazol también puede causar daño verdadero: nefritis o cristales. Y sube el potasio.',
      tx_medico: 'Aparente: no suspender un fármaco necesario. Con IECA y más de 30 %: buscar deshidratación, AINE, diurético en exceso y estenosis de la arteria renal.',
      tx_farmacologico: 'Con el inhibidor de SGLT2, la baja inicial del filtrado es reversible y en general no obliga a suspenderlo. El IECA se continúa aunque el filtrado baje de 30, si se tolera.',
      criterios_tips: 'No retirar un IECA por una subida menor de 30 %. No llamar aparente a una subida con orina escasa o potasio alto.',
      seguimiento_ambulatorio: 'Pausar el inhibidor de SGLT2 en ayuno prolongado, cirugía o enfermedad crítica, por el riesgo de cetosis.',
      algoritmo: ['¿El fármaco bloquea la secreción?', '¿Orina y potasio normales?', 'Cistatina C', 'Más de 30 % con IECA: buscar causa']
    },
    {
      nombre: 'AINE con IECA y diurético', color: '#8c2e3a',
      figura: 'flujo',
      definicion: 'El AINE cierra la arteriola que entra, el IECA abre la que sale y el diurético baja el volumen. Juntos dejan al glomérulo sin presión.',
      epidemiologia: 'Los tres juntos casi duplican la posibilidad de daño agudo (razón de momios 2.01; certeza baja). El riesgo parece mayor en los primeros 30 días.',
      factores_riesgo: ['Edad avanzada', 'Enfermedad renal previa', 'Insuficiencia cardiaca, cirrosis o síndrome nefrótico', 'Vómito, diarrea o calor extremo', 'AINE comprado sin receta'],
      clinica: 'Típico: adulto mayor con hipertensión que toma ibuprofeno por una rodilla y después tiene diarrea.',
      criterios_dx: 'Creatinina que sube con un AINE y otro fármaco que baja la presión del glomérulo, con volumen bajo o sin él. Mejorar al retirarlo apoya el diagnóstico.',
      laboratorio: 'Creatinina y potasio. La orina suele ser normal. Si no mejora en días, pensar en nefritis por AINE.',
      dx_diferencial: 'Nefritis por AINE: empieza semanas o meses después y sin alergia. Sepsis. Obstrucción.',
      tx_medico: 'Retirar el AINE. Reponer volumen si falta. Pausar IECA y diurético mientras dure la deshidratación, con fecha escrita de reinicio.',
      tx_farmacologico: 'Para el dolor, buscar otra opción que no sea un AINE. El metamizol no resultó más seguro en esta mezcla: la posibilidad de hospitalizarse por daño renal fue 1.45 veces mayor, contra 1.25 con el AINE.',
      criterios_tips: 'No cambiar a un inhibidor de COX-2 pensando que protege al riñón. No quitar para siempre el IECA por un episodio que causó el AINE.',
      seguimiento_ambulatorio: 'Enseñar qué hacer en días de vómito o diarrea. La evidencia de estas reglas es escasa y el error común es no reiniciar.',
      algoritmo: ['Preguntar por AINE sin receta', 'Retirarlo', 'Reponer volumen', 'Pausar IECA y diurético', 'Fecha de reinicio']
    },
    {
      nombre: 'Contraste: el riesgo real', color: '#3d5a73',
      figura: 'contraste',
      definicion: 'Que la creatinina suba después del contraste no significa que el contraste la subió. El riesgo se exageró por años, al no comparar con personas que no lo recibieron.',
      epidemiologia: 'Con contraste por vena, el daño que se le puede atribuir es cercano a 0 % con filtrado de 45 o más, de 0 a 2 % con 30 a 44, y de 0 a 17 % con menos de 30.',
      factores_riesgo: ['Filtrado menor de 30', 'Daño renal agudo en curso', 'Volumen grande por arteria', 'La diabetes sola no cambia el umbral', 'El mieloma y el riñón único tampoco'],
      criterios_dx: 'Daño asociado al contraste: creatinina que sube 0.3 mg/dL en 48 horas, o 50 % en 7 días. Asociado no quiere decir causado: buscar sepsis, choque y otros tóxicos.',
      laboratorio: 'Filtrado previo si hay enfermedad renal conocida. En paciente externo estable basta uno de 3 a 6 meses. Si es una urgencia vital, no se espera el resultado.',
      dx_diferencial: 'Tras un cateterismo: émbolos de colesterol, con dedos azules, livedo y eosinofilia.',
      tx_medico: 'Si el estudio cambia la conducta, se hace. El filtrado menor de 30 es una contraindicación relativa, no absoluta.',
      criterios_tips: 'No negar una tomografía urgente por la creatinina. No bajar la dosis de contraste por cuenta propia: el estudio puede no servir.',
      criterios_trasplante: 'Comentar con radiología si el filtrado es menor de 30, hay daño agudo o existe otro estudio útil.',
      pronostico: 'La creatinina suele volver a su valor en 1 a 3 semanas.',
      algoritmo: ['¿Cambia la conducta?', '¿Es urgente? Hacerlo', 'Filtrado de 30 o más: sin preparación', 'Menor de 30 o daño agudo: proteger']
    },
    {
      nombre: 'Contraste: cómo proteger', color: '#5a4a6b',
      definicion: 'Solo se protege a quien tiene filtrado menor de 30 o daño agudo, y no está en diálisis. Entre 30 y 44 se puede valorar si suma varios riesgos.',
      epidemiologia: 'En 660 personas de riesgo intermedio, no hidratar fue tan seguro como hidratar. El bicarbonato no superó a la solución salina en 4993.',
      criterios_dx: 'Filtrado menor de 30 o daño agudo: valorar solución salina. ACR y NKF la indican; los radiólogos de Canadá señalan que falta evidencia aun en este grupo.',
      laboratorio: 'Si el contraste fue por arteria y el filtrado es de 30 o menos: creatinina a las 48 a 72 horas. Al resto se le pide volver si orina poco, se hincha o le falta el aire.',
      tx_medico: 'Suspender AINE y otros tóxicos no esenciales de 24 a 48 horas antes y 48 horas después. Separar 48 horas dos estudios programados.',
      tx_farmacologico: 'Solución salina al 0.9 %: 500 mL antes y 500 mL después, o 1 a 3 mL/kg por hora desde 1 hora antes hasta 3 a 12 horas después. No, si hay riesgo de sobrecarga. Metformina: suspender con filtrado menor de 30 o daño agudo, y revalorar a las 48 horas.',
      criterios_tips: 'No dar acetilcisteína, estatinas ni bicarbonato para esto. No programar diálisis para sacar el contraste ni cambiar su horario.',
      criterios_trasplante: 'En diálisis: se puede usar contraste. Si aún orina, ACR y NKF piden pesar el riesgo; el grupo de Canadá no lo considera un obstáculo.',
      seguimiento_ambulatorio: 'IECA y ARA-II: hay desacuerdo. ACR y NKF piden considerar una pausa de 48 horas en quien tiene riesgo. Canadá no la recomienda de rutina.',
      algoritmo: ['Filtrado menor de 30 o daño agudo', '¿Tolera volumen?', 'Solución salina', 'Quitar AINE y metformina', 'Revisar a las 48 horas']
    },
    {
      nombre: 'Vancomicina', color: '#6a3f73',
      figura: 'vanco',
      definicion: 'Daña el túbulo según la dosis. También puede causar nefritis y formar cilindros que tapan el túbulo.',
      epidemiologia: 'El daño aumentó cuando se subió la meta de valle a 15 a 20 mg/L. Suele aparecer entre los días 4 y 8, aunque se describe hasta el 17.',
      factores_riesgo: ['Nivel alto', 'Más de 7 días de tratamiento', 'Deshidratación o choque', 'Otro tóxico al mismo tiempo', 'Enfermedad renal previa'],
      criterios_dx: 'Creatinina que sube durante el tratamiento, con nivel alto o sin otra causa. Ojo: si el riñón falla por otra razón, el nivel también sube.',
      laboratorio: 'Área bajo la curva de 24 horas: meta de 400 a 600 mg·h/L en infección grave por SARM. Menos de 650 se asoció con menos daño. Si solo hay valle, mantenerlo por debajo de 15.',
      dx_diferencial: 'Sepsis. Nefritis por el otro antibiótico. Subida aparente con piperacilina con tazobactam.',
      tx_medico: 'Si hay daño: suspenderla o cambiarla. Opciones según el sitio y el germen: linezolid, daptomicina, teicoplanina o ceftarolina. Si el cultivo no muestra SARM, bajar a cefazolina u oxacilina.',
      tx_farmacologico: 'Ajustar la dosis al filtrado y al nivel. La infusión continua se asoció con menos daño en pacientes graves (53 % menos), con estudios en su mayoría observacionales.',
      criterios_tips: 'No dejarla sin fecha de fin. No subir la dosis solo por un valle bajo si el área es suficiente.',
      complementarios: 'Con piperacilina con tazobactam: varios estudios hallan más subida de creatinina. En un ensayo de 2511 adultos, la piperacilina con tazobactam no dio más daño renal que la cefepima. Con cefepima hubo algo más de delirio y coma.',
      pronostico: 'Mejora al suspenderla en la mayoría. Cuando la biopsia muestra nefritis, el riesgo de daño permanente es mayor.',
      algoritmo: ['Filtrado y dosis', 'Medir el área', 'Creatinina seriada', 'Cultivo: ¿aún se necesita?', 'Suspender o cambiar']
    },
    {
      nombre: 'Aminoglucósidos', color: '#8a6a2e',
      definicion: 'Gentamicina, amikacina y tobramicina se acumulan en el túbulo proximal y lo lesionan.',
      epidemiologia: 'Dañan el riñón en 10 a 25 % de los expuestos, por lo común a los 5 a 7 días.',
      factores_riesgo: ['Tratamiento largo', 'Otro tóxico al mismo tiempo', 'Deshidratación', 'Varias dosis al día'],
      clinica: 'La orina no disminuye: puede haber poliuria. Preguntar por oído y equilibrio.',
      criterios_dx: 'Creatinina que sube hacia el final de la primera semana, con volumen de orina conservado y a veces magnesio bajo.',
      laboratorio: 'Creatinina, potasio y magnesio. Medir el nivel si se da en varias dosis por más de 24 horas, o en dosis única diaria por más de 48 horas.',
      tx_medico: 'KDIGO sugiere usarlos solo si no hay una opción menos tóxica. Reponer volumen antes. Suspender en cuanto el cultivo lo permita.',
      tx_farmacologico: 'Con función renal normal y estable, una sola dosis al día, pasada en 60 minutos. Si hay daño, suspender: no hay antídoto.',
      criterios_tips: 'No darlos en bolo: pueden causar bloqueo neuromuscular, sobre todo con miastenia o relajantes. No fiarse de una creatinina normal en los primeros días.',
      pronostico: 'Suele recuperarse. El uso prolongado puede dejar cambios crónicos.',
      algoritmo: ['¿Hay otra opción?', 'Corregir volumen', 'Una dosis al día', 'Nivel a las 48 horas', 'Suspender pronto']
    },
    {
      nombre: 'Colistina y polimixina B', color: '#7a3b52',
      definicion: 'Se reservan para bacterias muy resistentes. La dosis que sirve y la que daña casi se tocan.',
      epidemiologia: 'El daño renal aparece en cerca de 3 a 4 de cada 10 pacientes. No está claro que una dañe menos que la otra.',
      factores_riesgo: ['Dosis alta', 'Edad avanzada', 'Vancomicina u otro tóxico', 'Tratamiento largo', 'Enfermedad grave'],
      criterios_dx: 'Creatinina que sube durante el tratamiento. La dosis es la variable que más se asocia con el daño.',
      laboratorio: 'Creatinina seriada durante todo el tratamiento. Nivel del fármaco si se puede: para colistina se propone una concentración media de 2 mg/L.',
      dx_diferencial: 'La sepsis que obligó a usarla.',
      tx_medico: 'Quitar los demás tóxicos. Buscar con infectología una opción nueva menos tóxica. No alargar el tratamiento.',
      tx_farmacologico: 'La colistina se ajusta a la depuración de creatinina. La polimixina B no se ajusta al riñón: 1.5 a 3 mg/kg al día.',
      criterios_tips: 'No bajar la polimixina B por la creatinina: queda corta para la infección. No confundir unidades: la colistina se expresa como base, como colistimetato o en unidades internacionales.',
      criterios_trasplante: 'Infectología desde el inicio. Nefrología si la creatinina se duplica.',
      algoritmo: ['Confirmar que no hay otra opción', 'Verificar unidades', 'Dosis correcta', 'Creatinina seriada', 'Suspender pronto']
    },
    {
      nombre: 'Anfotericina B', color: '#2f6f73',
      definicion: 'Cierra la arteriola que entra y abre poros en el túbulo distal. Por ahí se escapan potasio y magnesio.',
      epidemiologia: 'La forma liposomal daña cerca de la mitad que la convencional: 9 a 25 % contra 12 a 50 %. La creatinina sube a los 4 o 5 días con la convencional.',
      factores_riesgo: ['Forma convencional', 'Dosis alta', 'Enfermedad renal previa', 'Diurético o deshidratación', 'Otro tóxico'],
      clinica: 'Calambres, debilidad o arritmia por potasio bajo.',
      criterios_dx: 'Creatinina que sube en la primera semana, con potasio y magnesio bajos. Puede haber acidosis tubular distal.',
      laboratorio: 'Creatinina, potasio y magnesio seriados. La ficha técnica pide al menos una vez por semana; la revisión recomienda vigilar la función renal cada día.',
      tx_medico: 'Preferir la forma liposomal. Suspender otros tóxicos y evitar diuréticos. Si un azol o una equinocandina sirven igual, preferirlos.',
      tx_farmacologico: 'Solución salina: 500 mL repartidos antes y después de cada dosis, si la tolera. Reponer potasio y magnesio desde el inicio. La liposomal, a 3 a 5 mg/kg al día, no se ajusta por el filtrado.',
      criterios_tips: 'No confundir las dos formas: la convencional no debe pasar de 1 mg/kg al día. Darla a la dosis de la liposomal puede ser mortal.',
      seguimiento_ambulatorio: 'El potasio y el magnesio pueden seguir bajos semanas después de terminar.',
      pronostico: 'Suele ser reversible. Más de 5 g acumulados de la convencional pueden dejar daño permanente.',
      algoritmo: ['Forma liposomal', 'Leer el frasco dos veces', 'Salina antes y después', 'Potasio y magnesio', 'Creatinina diaria']
    },
    {
      nombre: 'Cristales: aciclovir, sulfas y otros', color: '#5a6b2e',
      figura: 'cristales',
      definicion: 'El fármaco no se disuelve en la orina, forma cristales y tapa el túbulo.',
      factores_riesgo: ['Deshidratación', 'Dosis alta para su filtrado', 'Aciclovir en bolo', 'pH de la orina', 'Enfermedad renal previa'],
      clinica: 'Muchas veces nada. A veces dolor en el flanco u orina con sangre. Con aciclovir, confusión si el fármaco se acumula.',
      criterios_dx: 'Creatinina que sube con uno de estos fármacos, y cristales o cilindros con cristales en la orina. Pedir que revisen el sedimento a propósito.',
      laboratorio: 'Sedimento fresco con luz polarizada. pH de la orina. La sulfadiazina se ve como gavillas de trigo y el aciclovir como agujas.',
      dx_diferencial: 'Nefritis por el mismo fármaco: con sulfas y ciprofloxacino puede hacer falta biopsia. Cálculo obstructivo.',
      tx_medico: 'Suspender o bajar la dosis y dar líquidos. En la orina ácida precipitan metotrexato y sulfas. En la alcalina, ciprofloxacino, indinavir y atazanavir.',
      tx_farmacologico: 'Aciclovir por vena: infusión lenta, dosis según el filtrado y buen volumen. Sulfadiazina o sulfametoxazol en dosis altas: líquidos y alcalinizar la orina. Ciprofloxacino: no alcalinizar.',
      tx_intervencionista: 'La hemodiálisis saca el aciclovir y se valora si además hay neurotoxicidad.',
      criterios_tips: 'No pasar el aciclovir en bolo. No usar fosfato de sodio por vía oral para preparar el colon en enfermedad renal. No dar vitamina C en dosis altas por vena sin pensar en oxalato.',
      pronostico: 'Con aciclovir, la mayoría vuelve a su función previa.',
      algoritmo: ['Volumen y dosis', 'Infusión lenta', 'Sedimento con cristales', 'pH: ¿subirlo o no?', 'Suspender']
    },
    {
      nombre: 'Cisplatino e ifosfamida', color: '#2e5a6b',
      definicion: 'Los dos entran al túbulo proximal y lo lesionan. El cisplatino baja además el magnesio. La ifosfamida causa más síndrome de Fanconi que falla renal.',
      factores_riesgo: ['Dosis alta o ciclos previos', 'Enfermedad renal previa', 'Otro tóxico al mismo tiempo', 'Ifosfamida después de cisplatino'],
      criterios_dx: 'Creatinina que sube a los 5 a 7 días del cisplatino. Con ifosfamida: glucosa en orina con glucemia normal, y fosfato bajo.',
      laboratorio: 'Creatinina, magnesio y potasio antes de cada ciclo y después de él. Con ifosfamida, también fosfato y glucosa en orina.',
      tx_medico: 'Ajustar la dosis al filtrado con oncología. Si el riesgo es alto, valorar otro platino. Evitar AINE y contraste no necesario en esos días.',
      tx_farmacologico: 'Hidratación corta: 2 a 4 L en 4 a 5 horas, con magnesio. La revisión de 2024 incluye también manitol. La mejor dosis de magnesio y de manitol no se conoce.',
      criterios_tips: 'No usar esquemas de hidratación de varios días por costumbre: los cortos dañaron menos. Mesna y acetilcisteína no han demostrado proteger de la ifosfamida.',
      criterios_trasplante: 'Oncología decide el cambio de esquema. El detalle está en el tema Complicaciones de la quimioterapia y la radioterapia.',
      pronostico: 'Suele ceder en pocas semanas, pero puede dejar enfermedad renal crónica.',
      algoritmo: ['Creatinina y magnesio', 'Quitar otros tóxicos', 'Hidratación corta', 'Magnesio', 'Repetir a la semana']
    },
    {
      nombre: 'Metotrexato en dosis alta', color: '#8c2e3a',
      definicion: 'Se considera dosis alta la mayor de 500 mg/m². Forma cristales en la orina ácida. Si el riñón falla, el fármaco no sale y daña médula y mucosas. Es una urgencia.',
      epidemiologia: 'Ocurre en 2 a 12 % de los adultos que lo reciben. La orina suele conservarse, y eso engaña.',
      factores_riesgo: ['Orina con pH menor de 7', 'Poco volumen de orina', 'AINE o inhibidor de la bomba de protones', 'Filtrado bajo'],
      criterios_dx: 'Creatinina que sube 50 % o más en 24 a 36 horas: anuncia retraso en la eliminación (especificidad de 99 %, sensibilidad de 32 %). La concentración alta puede avisar antes.',
      laboratorio: 'Creatinina antes y al terminar la infusión. Concentración de metotrexato a las 24, 36, 42 y 48 horas, según el esquema. Medir el pH de la orina.',
      tx_medico: 'Orina con pH mayor de 7 desde antes de iniciar, y volumen de al menos 2500 mL/m² al día. Suspender AINE e inhibidores de la bomba.',
      tx_farmacologico: 'Ácido folínico a las 24 a 42 horas del inicio, nunca después de 48, y en dosis más alta si el fármaco se retrasa. Glucarpidasa: 50 unidades/kg por vena, dosis única, de preferencia entre 48 y 60 horas del inicio. No dar ácido folínico en las 2 horas antes ni en las 2 horas después.',
      criterios_uci: 'A las 48 horas, más de 5 µmol/L con creatinina elevada: llamar ya a oncología y conseguir glucarpidasa.',
      criterios_tips: 'No esperar a que falle la orina. No repetir la glucarpidasa en 48 horas. Después de darla, el inmunoensayo sobreestima el metotrexato: pedir cromatografía.',
      pronostico: 'Casi todos recuperan la función renal, a veces en semanas.',
      algoritmo: ['pH mayor de 7', 'Volumen alto', 'Medir metotrexato', 'Ácido folínico a tiempo', 'Glucarpidasa antes de 60 horas']
    },
    {
      nombre: 'Tacrolimus y ciclosporina', color: '#4b5a8a',
      definicion: 'Cierran la arteriola que entra. Al inicio es reversible. Con los años dejan cicatriz.',
      epidemiologia: 'A los 10 años del trasplante de riñón, casi todas las biopsias muestran datos de esta toxicidad.',
      factores_riesgo: ['Valle mayor de 20 ng/mL', 'Diltiazem, verapamilo, azoles y otros que frenan CYP3A4', 'Diarrea infecciosa', 'Deshidratación y diurético', 'AINE', 'Cannabidiol'],
      clinica: 'Temblor, presión alta y cefalea acompañan al nivel alto.',
      criterios_dx: 'Creatinina que sube con nivel alto y baja al reducir la dosis. Puede ocurrir con cualquier nivel. En el trasplantado hay que descartar rechazo.',
      laboratorio: 'Nivel valle a las 12 horas, creatinina, potasio alto, bicarbonato bajo y magnesio bajo. Si bajan hemoglobina y plaquetas: frotis, por microangiopatía trombótica.',
      dx_diferencial: 'Rechazo, infección por virus BK, obstrucción y deshidratación.',
      tx_medico: 'Llamar al equipo de trasplante. Quitar el fármaco que interactúa y reponer volumen.',
      tx_farmacologico: 'Bajar la dosis suele bastar en la forma aguda. La diálisis no saca el fármaco. Para la presión, los calcioantagonistas son la primera opción usual después del trasplante; ninguno demostró proteger más.',
      criterios_tips: 'No suspenderlo sin el equipo de trasplante: hay riesgo de rechazo. No agregar un azol sin ajustar la dosis y medir el nivel.',
      criterios_trasplante: 'Todo trasplantado con creatinina que sube, ese mismo día.',
      algoritmo: ['Nivel valle', '¿Fármaco nuevo o diarrea?', 'Volumen', 'Ajustar con el equipo', '¿Rechazo?']
    },
    {
      nombre: 'Otros que se olvidan', color: '#6b5a2e',
      definicion: 'Fármacos de uso común que dañan el riñón y que pocas veces se sospechan.',
      factores_riesgo: ['Ácido zoledrónico con filtrado bajo', 'Tenofovir y cidofovir', 'Foscarnet', 'Pemetrexed con filtrado menor de 45', 'Paracetamol en sobredosis', 'Orlistat, por oxalato'],
      criterios_dx: 'Creatinina que sube tras el fármaco. Con tenofovir, buscar además glucosa en orina y fosfato bajo. Con foscarnet, sangre y proteína en orina.',
      laboratorio: 'Creatinina antes de cada dosis de ácido zoledrónico. Con tenofovir: creatinina, fosfato y examen de orina programados.',
      tx_medico: 'Ajustar al filtrado o elegir otro. El detalle del tenofovir está en el tema Nefropatía túbulo-intersticial, ficha de acidosis proximal y Fanconi.',
      tx_farmacologico: 'Ácido zoledrónico: contraindicado con filtrado menor de 30 o daño agudo, y menor dosis si es menor de 60. Pamidronato: pasarlo en más de 2 horas. El denosumab es la alternativa.',
      criterios_tips: 'No dar ácido zoledrónico sin una creatinina reciente. No mezclar foscarnet con otros tóxicos.',
      seguimiento_ambulatorio: 'En la enfermedad renal crónica, cerca de 1 de cada 5 personas recibe cada año un fármaco inapropiado para el riñón. Los más comunes son AINE, antivirales y bifosfonatos.',
      algoritmo: ['Creatinina reciente', 'Dosis según filtrado', 'Orina y fosfato', 'Buscar alternativa']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el paciente internado casi siempre hay varios tóxicos. Cada día conviene preguntar: ¿cuáles sobran hoy?, ¿la dosis corresponde al filtrado de hoy?, ¿qué día toca medir?',
    parametros: [
      'Creatinina, potasio y magnesio',
      'Volumen de orina y balance',
      'Día de tratamiento de cada tóxico',
      'Nivel de vancomicina, aminoglucósido o tacrolimus',
      'pH de la orina si recibe metotrexato',
      'Fecha de fin de cada antibiótico'
    ],
    criterios_uci_general: 'Potasio alto con cambios en el electrocardiograma, edema pulmonar, acidosis grave o uremia. Metotrexato retenido. Confusión por aciclovir con falla renal.',
    criterios_tips_general: 'No sumar tóxicos por comodidad. No negar un estudio con contraste urgente. No quitar IECA o tacrolimus sin un plan. No dejar antibióticos sin fecha de fin.',
    criterios_trasplante_general: 'Hoy: metotrexato con creatinina en ascenso, trasplantado con creatinina en ascenso u orina escasa. En días: no mejora al retirar el tóxico.',
    prevencion: '<strong>Volumen:</strong> corregirlo antes de la primera dosis. <strong>Dosis:</strong> según el filtrado de hoy. <strong>Mezclas:</strong> evitar AINE con IECA y diurético. <strong>Fechas:</strong> día de la próxima creatinina y día de fin. <strong>Egreso:</strong> escribir qué se pausó y cuándo se reinicia.'
  }
};

export const compCites = {
  'Antes de dar un fármaco tóxico': { definicion: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1, 5], tx_medico: [1, 5], tx_farmacologico: [1], criterios_tips: [5], seguimiento_ambulatorio: [5], pronostico: [1] },
  'Creatinina que sube sin daño': { definicion: [1, 5], factores_riesgo: [1, 5], criterios_dx: [1, 5], laboratorio: [5], dx_diferencial: [1, 11], tx_medico: [5], tx_farmacologico: [5], criterios_tips: [5], seguimiento_ambulatorio: [5] },
  'AINE con IECA y diurético': { definicion: [1, 6], epidemiologia: [6], factores_riesgo: [1, 6], criterios_dx: [1, 6], laboratorio: [1], dx_diferencial: [1], tx_medico: [5, 6], tx_farmacologico: [6], criterios_tips: [1], seguimiento_ambulatorio: [5] },
  'Contraste: el riesgo real': { definicion: [2, 3], epidemiologia: [2], factores_riesgo: [2, 3], criterios_dx: [2, 3], laboratorio: [3], tx_medico: [2, 3], criterios_tips: [2, 3], criterios_trasplante: [2, 3], pronostico: [3] },
  'Contraste: cómo proteger': { definicion: [2], epidemiologia: [3], criterios_dx: [2, 3], laboratorio: [3], tx_medico: [2, 3], tx_farmacologico: [2, 3], criterios_tips: [2, 3], criterios_trasplante: [2, 3], seguimiento_ambulatorio: [2, 3] },
  'Vancomicina': { definicion: [1, 7], epidemiologia: [1, 7], factores_riesgo: [1, 7], criterios_dx: [1, 7], laboratorio: [1, 7], dx_diferencial: [7], tx_medico: [7], tx_farmacologico: [7], complementarios: [1, 7, 8], pronostico: [1, 7] },
  'Aminoglucósidos': { definicion: [1], epidemiologia: [1], factores_riesgo: [1, 4], clinica: [1], criterios_dx: [1], laboratorio: [1, 4], tx_medico: [4], tx_farmacologico: [4], criterios_tips: [4], pronostico: [1] },
  'Colistina y polimixina B': { definicion: [9], epidemiologia: [9], factores_riesgo: [9], criterios_dx: [9], laboratorio: [9], tx_medico: [1, 9], tx_farmacologico: [9], criterios_tips: [9] },
  'Anfotericina B': { definicion: [10], epidemiologia: [10], factores_riesgo: [10], criterios_dx: [10], laboratorio: [10], tx_medico: [4, 10], tx_farmacologico: [10], criterios_tips: [10], seguimiento_ambulatorio: [10], pronostico: [10] },
  'Cristales: aciclovir, sulfas y otros': { definicion: [1, 11], factores_riesgo: [1, 11], clinica: [11], criterios_dx: [1, 11], laboratorio: [1, 11], dx_diferencial: [11], tx_medico: [1, 11], tx_farmacologico: [1, 11], tx_intervencionista: [11], criterios_tips: [1, 11], pronostico: [11] },
  'Cisplatino e ifosfamida': { definicion: [1], factores_riesgo: [1], criterios_dx: [1], laboratorio: [1, 12], tx_medico: [1], tx_farmacologico: [12], criterios_tips: [1, 12], pronostico: [1] },
  'Metotrexato en dosis alta': { definicion: [13], epidemiologia: [13], factores_riesgo: [13], criterios_dx: [13], laboratorio: [13], tx_medico: [13], tx_farmacologico: [13], criterios_uci: [13], criterios_tips: [13], pronostico: [13] },
  'Tacrolimus y ciclosporina': { definicion: [14], epidemiologia: [14], factores_riesgo: [14], criterios_dx: [14], laboratorio: [14], tx_farmacologico: [14], criterios_tips: [14] },
  'Otros que se olvidan': { factores_riesgo: [1], criterios_dx: [1, 11], laboratorio: [1], tx_farmacologico: [1], seguimiento_ambulatorio: [5] }
};

export const estigmasTitulo = 'Frases que orientan';
export const estigmas = [
  { s: '«Tomo ibuprofeno para la rodilla, y también losartán y una pastilla para orinar»', p: 'Tres fármacos que se suman', desc: 'Retirar el ibuprofeno hoy y medir creatinina y potasio.' },
  { s: '«No le hicieron la tomografía por la creatinina»', p: 'Miedo al contraste', desc: 'Si el estudio es urgente y cambia la conducta, se hace.' },
  { s: '«Lleva diez días de vancomicina, nadie sabe hasta cuándo»', p: 'Antibiótico sin fecha de fin', desc: 'Revisar el cultivo, el nivel y la creatinina.' },
  { s: '«Se puso confuso después del aciclovir»', p: 'Aciclovir acumulado', desc: 'Creatinina ahora, revisar la dosis y hablar con nefrología.' },
  { s: '«Me dieron un antimicótico y ahora me tiembla la mano»', p: 'Tacrolimus alto por un azol', desc: 'Nivel y creatinina hoy. Llamar al equipo de trasplante.' },
  { s: '«Con la trimetoprima me subió la creatinina, pero me siento igual»', p: 'Posible subida aparente', desc: 'Ver potasio y orina. La cistatina C aclara la duda.' }
];

export const escalaRefs = {
  'Contraste yodado: umbral para proteger': [2, 3],
  'Creatinina que sube con IECA o ARA-II': [5],
  'Vancomicina: área de 24 horas': [7],
  'Tiempo de aparición': [1, 3, 7]
};
export const escalaCalc = {};
export const compGroups = [
  { title: 'Lo primero', items: ['Antes de dar un fármaco tóxico', 'Creatinina que sube sin daño', 'AINE con IECA y diurético'] },
  { title: 'Contraste yodado', items: ['Contraste: el riesgo real', 'Contraste: cómo proteger'] },
  { title: 'Antibióticos, antifúngicos y antivirales', items: ['Vancomicina', 'Aminoglucósidos', 'Colistina y polimixina B', 'Anfotericina B', 'Cristales: aciclovir, sulfas y otros'] },
  { title: 'Cáncer, trasplante y otros', items: ['Cisplatino e ifosfamida', 'Metotrexato en dosis alta', 'Tacrolimus y ciclosporina', 'Otros que se olvidan'] }
];

export const complicacionesIntro = 'Catorce fichas en cuatro grupos. Si solo hay tiempo para tres: AINE con IECA y diurético, el riesgo real del contraste y vancomicina.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Otras medidas',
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
export const diagnosticoIntro = 'El diagnóstico sale de comparar fechas: qué fármaco empezó, qué día y cuándo subió la creatinina. El laboratorio y la orina dicen cómo daña.';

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
  root: { title: 'Creatinina que sube con un fármaco', color: '#7a4a2e', target: 'definicion' },
  branches: [
    { title: 'Baja el flujo', sub: 'Mejora en días', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'AINE, IECA, diurético', sub: 'Retirar el AINE', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Tacrolimus', sub: 'Nivel y dosis', color: '#4b5a8a', target: 'complicaciones' }
    ] },
    { title: 'Daña el túbulo', sub: 'Días 4 a 8', color: '#8a6a2e', target: 'clasificacion', leaves: [
      { title: 'Antibióticos', sub: 'Dosis y duración', color: '#6a3f73', target: 'complicaciones' },
      { title: 'Cisplatino', sub: 'Líquidos y magnesio', color: '#2e5a6b', target: 'complicaciones' }
    ] },
    { title: 'Cristales o aparente', sub: 'Ver la orina', color: '#5a6b2e', target: 'diagnostico', leaves: [
      { title: 'Aciclovir, metotrexato', sub: 'Líquidos y pH', color: '#5a6b2e', target: 'complicaciones' },
      { title: 'Trimetoprima', sub: 'Cistatina C', color: '#4b6a7d', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 13, 14], laboratorio: [1, 5, 11], no_invasivos: [1, 5], imagen: [1, 11] };
export const clasificacionCite = [1, 11];
export const seguimientoCite = [1, 5];
export const figurasDefinicion = ['flujo'];
export const figurasClasificacion = ['tiempo'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#6a3f73';
const caja = (y, h, t1, t2, color) => `
  <rect x="6" y="${y}" width="468" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="6" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="22" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="22" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
export const figuras = {
  'flujo': {
    titulo: 'Tres fármacos que quitan presión al glomérulo',
    fuente: 'Perazella 2022 y Calvo 2025 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 252" role="img" aria-labelledby="nx-f-t nx-f-d">
      <title id="nx-f-t">Tres fármacos que quitan presión al glomérulo</title>
      <desc id="nx-f-d">Un glomérulo con la arteriola que entra a la izquierda y la que sale a la derecha. El diurético deja menos volumen. El AINE cierra la arteriola que entra. El IECA o el ARA-II abre la que sale. Los tres juntos bajan el filtrado.</desc>
      <path d="M10 100 L104 100 C124 100 130 109 146 109 L184 109 L184 121 L146 121 C130 121 124 130 104 130 L10 130 Z" fill="${ROJO}" opacity=".8"/>
      <path d="M296 106 C316 104 322 96 342 96 L470 96 L470 134 L342 134 C322 134 316 126 296 124 Z" fill="${ROJO}" opacity=".42"/>
      <circle cx="240" cy="115" r="62" fill="var(--panel)" stroke="${AMBAR}" stroke-width="4"/>
      <path d="M182 115 C196 78 222 74 224 100 C226 122 200 126 210 142 C224 162 244 140 238 116 C232 88 262 70 272 92 C280 112 252 122 260 140 C270 156 286 136 298 115" fill="none" stroke="${ROJO}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M52 78 L52 94 M165 70 L165 102 M165 160 L165 128 M385 92 L385 76 M385 138 L385 154" stroke="var(--ink)" stroke-width="2"/>
      <path d="M160 95 L165 104 L170 95 Z M160 135 L165 126 L170 135 Z M380 82 L385 73 L390 82 Z M380 148 L385 157 L390 148 Z M47 88 L52 97 L57 88 Z" fill="var(--ink)"/>
      <text x="8" y="52" font-size="15" font-weight="700" fill="var(--ink)">Diurético</text>
      <text x="8" y="70" font-size="13.5" fill="var(--ink-dim)">Menos volumen</text>
      <text x="138" y="24" font-size="15" font-weight="700" fill="var(--ink)">AINE</text>
      <text x="138" y="42" font-size="13.5" fill="var(--ink-dim)">Cierra la entrada</text>
      <text x="330" y="40" font-size="15" font-weight="700" fill="var(--ink)">IECA o ARA-II</text>
      <text x="330" y="58" font-size="13.5" fill="var(--ink-dim)">Abre la salida</text>
      <rect x="6" y="198" width="468" height="48" rx="7" fill="${ROJO}" opacity=".1"/>
      <text x="240" y="219" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">Los tres juntos: cae el filtrado</text>
      <text x="240" y="237" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">Sobre todo con vómito, diarrea o calor</text>
    </svg>`
  },
  'tiempo': {
    titulo: 'Qué día suele subir la creatinina',
    fuente: 'Macdonald 2022, Ramsey 2018, Maertens 2026 y Perazella 2022 (dibujo propio). Puede ocurrir fuera de estos días.',
    html: `<svg viewBox="0 0 480 262" role="img" aria-labelledby="nx-t-t nx-t-d">
      <title id="nx-t-t">Qué día suele subir la creatinina</title>
      <desc id="nx-t-d">Contraste: primeros 2 días. Metotrexato en dosis alta: primeros 2 días. Anfotericina B convencional: días 4 a 5. Vancomicina: días 4 a 8. Aminoglucósidos: días 5 a 7. Cisplatino: días 5 a 7.</desc>
      ${[1, 2, 3, 4, 5, 6, 7, 8].map(d => `<line x1="${174 + (d - 1) * 36}" y1="8" x2="${174 + (d - 1) * 36}" y2="226" stroke="var(--line)"/><text x="${192 + (d - 1) * 36}" y="244" font-size="14" fill="var(--ink-dim)" text-anchor="middle">${d}</text>`).join('')}
      <line x1="462" y1="8" x2="462" y2="226" stroke="var(--line)"/>
      <text x="8" y="244" font-size="14" fill="var(--ink-dim)">Día</text>
      ${[['Contraste', 1, 2, AZUL], ['Metotrexato', 1, 2, ROJO], ['Anfotericina B', 4, 5, VERDE], ['Vancomicina', 4, 8, MORADO], ['Aminoglucósidos', 5, 7, AMBAR], ['Cisplatino', 5, 7, AZUL]].map(([n, a, b, c], i) => `
      <text x="8" y="${31 + i * 36}" font-size="15" font-weight="700" fill="var(--ink)">${n}</text>
      <rect x="${174 + (a - 1) * 36}" y="${16 + i * 36}" width="${(b - a + 1) * 36}" height="20" rx="5" fill="${c}"/>`).join('')}
    </svg>`
  },
  'contraste': {
    titulo: 'Contraste por vena: lo que coincide y lo que causa',
    fuente: 'Consenso ACR y NKF, Davenport 2020 (dibujo propio). Lo causado se muestra con el valor más alto estimado.',
    html: `<svg viewBox="0 0 480 306" role="img" aria-labelledby="nx-c-t nx-c-d">
      <title id="nx-c-t">Contraste por vena: lo que coincide y lo que causa</title>
      <desc id="nx-c-d">Daño renal después del contraste, de cualquier causa, y daño atribuible al contraste, según el filtrado. 60 o más: 5 por ciento y cerca de 0. 45 a 59: 10 por ciento y cerca de 0. 30 a 44: 15 por ciento y de 0 a 2. Menos de 30: 30 por ciento y de 0 a 17.</desc>
      <rect x="8" y="6" width="14" height="14" rx="3" fill="${AZUL}" opacity=".4"/><text x="28" y="18" font-size="13.5" fill="var(--ink)">De cualquier causa</text>
      <rect x="190" y="6" width="14" height="14" rx="3" fill="${ROJO}"/><text x="210" y="18" font-size="13.5" fill="var(--ink)">Causado por el contraste</text>
      ${[['60 o más', 5, 0, 'Cerca de 0 %'], ['45 a 59', 10, 0, 'Cerca de 0 %'], ['30 a 44', 15, 2, '0 a 2 %'], ['Menos de 30', 30, 17, '0 a 17 %']].map(([n, a, b, t], i) => `
      <text x="8" y="${66 + i * 62}" font-size="15" font-weight="700" fill="var(--ink)">${n}</text>
      <rect x="112" y="${42 + i * 62}" width="${a * 10}" height="18" rx="4" fill="${AZUL}" opacity=".4"/>
      <text x="${120 + a * 10}" y="${56 + i * 62}" font-size="14" fill="var(--ink)">${a} %</text>
      <rect x="112" y="${64 + i * 62}" width="${Math.max(b * 10, 3)}" height="18" rx="${b ? 4 : 1}" fill="${ROJO}"/>
      <text x="${120 + Math.max(b * 10, 3)}" y="${78 + i * 62}" font-size="14" fill="var(--ink)">${t}</text>`).join('')}
      <text x="8" y="298" font-size="13.5" fill="var(--ink-dim)">Filtrado en mL/min/1.73 m²</text>
    </svg>`
  },
  'vanco': {
    titulo: 'Vancomicina: área de 24 horas',
    fuente: 'Kan 2022 (dibujo propio). En mg·h/L, para infección grave por SARM y CIM de 1 mg/L.',
    html: `<svg viewBox="0 0 480 150" role="img" aria-labelledby="nx-v-t nx-v-d">
      <title id="nx-v-t">Vancomicina: área de 24 horas</title>
      <desc id="nx-v-d">Menos de 400: puede no bastar. De 400 a 600: meta. Más de 650: más daño renal.</desc>
      <rect x="8" y="50" width="152" height="34" fill="${AMBAR}" opacity=".5"/>
      <rect x="160" y="50" width="152" height="34" fill="${VERDE}"/>
      <rect x="312" y="50" width="38" height="34" fill="${AMBAR}" opacity=".5"/>
      <rect x="350" y="50" width="122" height="34" fill="${ROJO}"/>
      <text x="236" y="73" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">Meta</text>
      <text x="84" y="36" font-size="14" fill="var(--ink)" text-anchor="middle">Puede no bastar</text>
      <text x="411" y="36" font-size="14" fill="var(--ink)" text-anchor="middle">Más daño</text>
      <text x="160" y="106" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">400</text>
      <text x="306" y="106" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">600</text>
      <text x="352" y="106" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">650</text>
      <text x="8" y="138" font-size="13.5" fill="var(--ink-dim)">Si solo se mide valle: menos de 15 mg/L</text>
    </svg>`
  },
  'cristales': {
    titulo: 'Cristales: ¿subir el pH de la orina?',
    fuente: 'Perazella y Rosner 2022, y Perazella y Herlitz 2021 (dibujo propio, formas esquemáticas).',
    html: `<svg viewBox="0 0 480 246" role="img" aria-labelledby="nx-x-t nx-x-d">
      <title id="nx-x-t">Cristales: ¿subir el pH de la orina?</title>
      <desc id="nx-x-d">Metotrexato, sulfadiazina y sulfametoxazol precipitan en orina ácida: subir el pH. Aciclovir, con forma de aguja: importa la infusión lenta y el volumen. Ciprofloxacino, indinavir y atazanavir precipitan en orina alcalina: no subir el pH. En todos, dar líquidos.</desc>
      ${caja(4, 70, 'Metotrexato y sulfas', 'Orina ácida: sí, subir el pH', VERDE)}
      ${caja(82, 70, 'Aciclovir', 'Infusión lenta y volumen', AZUL)}
      ${caja(160, 70, 'Ciprofloxacino, indinavir y atazanavir', 'Orina alcalina: no subir el pH', ROJO)}
      <g stroke="${VERDE}" stroke-width="2.2" stroke-linecap="round"><path d="M414 18 L440 60 M421 15 L433 63 M428 14 L426 64 M435 15 L419 63 M442 18 L412 60"/></g>
      <g stroke="${AZUL}" stroke-width="2.6" stroke-linecap="round"><path d="M398 134 L440 100 M410 140 L456 122 M404 106 L450 138"/></g>
      <g stroke="${ROJO}" stroke-width="2.2" stroke-linecap="round"><path d="M428 172 L428 218 M405 195 L451 195 M412 179 L444 211 M444 179 L412 211"/></g>
    </svg>`
  }
};
