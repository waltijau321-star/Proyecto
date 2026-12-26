// topics/complicaciones-embarazo/calculators.js - clasificación del trastorno hipertensivo, aspirina, magnesio, Mississippi y puntaje FIGO.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] ACOG Practice Bulletin 222 (2020): criterios (cuadros 2 y 3), tabla 1 de aspirina, tabla 2 de niveles de magnesio,
//       esquema de magnesio con ajuste renal y semanas de nacimiento del resumen de recomendaciones.
//   [2] Tita 2022: meta de presión menor de 140/90 en la hipertensión crónica leve.
//   [3] Giannubilo 2024: criterios de HELLP (tabla 1), clases de Mississippi (tabla 2) y umbrales del diferencial.
//   [5] Ngan 2025: estadificación FIGO y puntaje de la Organización Mundial de la Salud (tablas 1 y 2).
// Las clases de Mississippi y el puntaje FIGO están publicados como escalas; las otras tres ordenan lo que las guías
// escriben en prosa y en cuadros, sin inventar umbrales.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#2e5c7a';
const C_MORADO = '#5a4a7a';
const C_VINO = '#9a4f6a';

const lista = xs => xs.map(x => '&bull; ' + x.charAt(0).toUpperCase() + x.slice(1)).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const dec = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

/* ---------- 1. Clasificación del trastorno hipertensivo ---------- */

export function clasificaHTAEmbarazo(v) {
  if (!num(v.sistolica) || !num(v.diastolica) || v.sistolica === 0 || v.diastolica === 0) return null;

  const sis = v.sistolica, dia = v.diastolica;
  const hipertensa = sis >= 140 || dia >= 90;
  const severa = sis >= 160 || dia >= 110;
  const cifra = `${dec(sis, 0)}/${dec(dia, 0)} mmHg`;

  const danio = [];
  if (num(v.plaquetas) && v.plaquetas > 0 && v.plaquetas < 100) danio.push(`plaquetas de ${dec(v.plaquetas, 0)} mil, por debajo de 100 000`);
  if (num(v.creatinina) && v.creatinina > 1.1) danio.push(`creatinina de ${dec(v.creatinina, 2)} mg/dL, por arriba de 1,1`);
  if (v.transaminasas) danio.push('transaminasas al doble del límite normal');
  if (v.edemaPulmonar) danio.push('edema pulmonar');
  if (v.neuro) danio.push('cefalea nueva que no cede al paracetamol o alteraciones visuales');
  if (v.epigastrio) danio.push('dolor intenso y persistente del hipocondrio derecho o del epigastrio');
  const severidad = severa || danio.length > 0;

  if (v.convulsion) return R('eclampsia', 'Eclampsia', C_VINO, [
    'Convulsión en el contexto de un trastorno hipertensivo del embarazo: no hacen falta hipertensión ni proteinuria documentadas antes.',
    'Primero lo básico: pedir ayuda, evitar la lesión, decúbito lateral, prevenir la broncoaspiración, oxígeno y oximetría. El magnesio viene después.',
    'Sulfato de magnesio: carga de 4 a 6 g intravenosos en 20 a 30 minutos y mantenimiento de 1 a 2 g por hora, 24 horas después del parto.',
    `Controlar la presión si es severa. Cifra actual ${cifra}.`,
    'Estabilizar a la madre antes de decidir el nacimiento: el trazo fetal suele normalizarse al reanimarla. La eclampsia no es por sí sola indicación de cesárea.'
  ]);

  if (!hipertensa && !severidad) return R('sin', 'Sin criterios de trastorno hipertensivo por ahora', C_VERDE, [
    `Cifra de ${cifra}: por debajo de 140/90 mmHg.`,
    'Confirmar la técnica: brazalete de longitud 1,5 veces la circunferencia del brazo, sentada tras 10 minutos de reposo, sin tabaco ni cafeína en los 30 minutos previos.',
    'Revisar la indicación de aspirina por factores de riesgo, que no depende de la cifra.',
    'Vigilar: la hipertensión gestacional puede aparecer en cualquier momento después de la semana 20.'
  ]);

  const cronica = v.htaPrevia || (num(v.semanas) && v.semanas > 0 && v.semanas < 20);
  const proteinuria = v.proteinuria === 'si';

  if (cronica) {
    if (proteinuria || danio.length > 0) return R('sobreagregada', 'Preeclampsia sobreagregada a hipertensión crónica', C_ROJO, [
      `Hipertensión que ya existía antes de la semana 20, ahora con ${danio.length ? danio.join('; ') : 'proteinuria de nueva aparición'}.`,
      'Es la situación de peor pronóstico de todas las categorías.',
      severidad ? 'Hay datos de severidad: internar, magnesio y valorar el nacimiento desde las 34 semanas 0 días.' : 'Sin datos de severidad: vigilancia estrecha, y nacimiento a las 37 semanas 0 días.',
      severa ? `Cifra severa de ${cifra} confirmada a los 15 minutos: antihipertensivo dentro de los primeros 30 a 60 minutos.` : `Cifra de ${cifra}, fuera del rango severo.`,
      'El ácido úrico puede ayudar cuando el diagnóstico es dudoso, pero no forma parte de los criterios.'
    ]);
    return R('cronica', severa ? 'Hipertensión crónica con cifras severas' : 'Hipertensión crónica leve', C_AZUL, [
      `Cifras altas antes de la semana 20 o tratamiento antihipertensivo previo. Cifra actual ${cifra}.`,
      severa ? 'Por arriba de 160/110 mmHg: tratar la cifra severa dentro de los primeros 30 a 60 minutos.' : 'Leve, es decir menor de 160/110 mmHg, que es el 70 a 80 % de los casos.',
      severa ? 'Meta posterior: salir del rango severo y mantener menos de 140/90 mmHg.' : 'Meta de presión menor de 140/90 mmHg: el ensayo CHAP bajó el desenlace primario de 37,0 % a 30,2 %, con número necesario a tratar de 14,7 y sin más fetos pequeños para la edad gestacional.',
      'Primera línea: labetalol o nifedipino de liberación prolongada. No se usan inhibidores de la enzima convertidora ni antagonistas del receptor de angiotensina.',
      'Aspirina de 81 mg al día: la hipertensión crónica es por sí sola un factor de alto riesgo.'
    ]);
  }

  if (proteinuria || danio.length > 0) {
    if (severidad) return R('pe-severa', 'Preeclampsia con datos de severidad', C_ROJO, [
      danio.length ? `Datos presentes: ${danio.join('; ')}.` : `Cifra en rango severo: ${cifra}.`,
      'Internar. Sulfato de magnesio para prevenir la convulsión, con vigilancia de reflejo patelar, frecuencia respiratoria y diuresis.',
      severa ? `Cifra de ${cifra}: confirmar a los 15 minutos y tratar dentro de los primeros 30 a 60 minutos con labetalol, hidralazina o nifedipino.` : `Cifra de ${cifra}, fuera del rango severo: la severidad la dan los datos de laboratorio o los síntomas.`,
      num(v.semanas) && v.semanas >= 34 ? `A las ${dec(v.semanas, 0)} semanas: nacimiento tras estabilizar a la madre.` : 'Por debajo de las 34 semanas 0 días: el manejo expectante solo se considera con criterios estrictos, en un centro con recursos, y nunca si no se espera supervivencia neonatal.',
      'Si hay cualquier condición del cuadro 4, como edema pulmonar, HELLP, desprendimiento o prueba fetal anormal, el embarazo termina a cualquier edad gestacional.'
    ]);
    return R('pe', 'Preeclampsia sin datos de severidad', C_NARANJA, [
      `Hipertensión después de la semana 20 con ${proteinuria ? 'proteinuria' : 'daño de órgano'}, sin datos de severidad. Cifra ${cifra}.`,
      'Manejo ambulatorio posible, con al menos una visita presencial por semana.',
      'Laboratorio semanal: plaquetas, creatinina y transaminasas. Ya no hace falta volver a cuantificar la proteinuria.',
      'Vigilancia fetal: crecimiento cada 3 a 4 semanas, líquido amniótico semanal y prueba sin estrés una a dos veces por semana.',
      'Nacimiento a las 37 semanas 0 días. La progresión a severa puede ocurrir en días: preguntar cefalea, visión, epigastrio y disnea en cada visita.',
      'No hay consenso sobre el magnesio en esta categoría: la decisión es del médico o de la institución.'
    ]);
  }

  if (severa) return R('hg-severa', 'Hipertensión gestacional con cifras severas', C_ROJO, [
    `Cifra de ${cifra} después de la semana 20, sin proteinuria ni daño de órgano.`,
    '<strong>Se maneja igual que la preeclampsia con datos de severidad</strong>, sin esperar la proteinuria.',
    'Antihipertensivo dentro de los primeros 30 a 60 minutos y sulfato de magnesio.',
    num(v.semanas) && v.semanas >= 34 ? `A las ${dec(v.semanas, 0)} semanas: nacimiento tras estabilizar.` : 'Por debajo de las 34 semanas, valorar manejo expectante con criterios estrictos.'
  ]);

  return R('hg', 'Hipertensión gestacional', C_AMBAR, [
    `Cifra de ${cifra} después de la semana 20, sin proteinuria ni datos de severidad.`,
    'Hasta la mitad progresa a preeclampsia, y más si el diagnóstico se hizo antes de la semana 32. La progresión suele tardar de 1 a 3 semanas.',
    'No se tratan las cifras no severas en esta categoría. Si llegan a rango severo, se maneja como preeclampsia severa.',
    'Vigilancia semanal: plaquetas, creatinina, transaminasas y proteinuria, además de la vigilancia fetal.',
    'Nacimiento a las 37 semanas 0 días.'
  ]);
}

/* ---------- 2. Aspirina ---------- */

const ALTO = [
  ['peAnterior', 'preeclampsia en un embarazo previo'],
  ['multiple', 'embarazo múltiple'],
  ['htaCronica', 'hipertensión crónica'],
  ['diabetes', 'diabetes tipo 1 o tipo 2'],
  ['renal', 'nefropatía'],
  ['autoinmune', 'enfermedad autoinmune, como lupus o síndrome antifosfolípido']
];
const MODERADO = [
  ['nulipara', 'primer embarazo'],
  ['obesidad', 'índice de masa corporal mayor de 30'],
  ['familiar', 'antecedente de preeclampsia en madre o hermana'],
  ['edad35', 'edad de 35 años o más'],
  ['sociodemo', 'características sociodemográficas de riesgo'],
  ['historia', 'bajo peso propio al nacer o desenlace adverso previo'],
  ['intervalo', 'intervalo mayor de 10 años entre embarazos']
];

export function aspirinaProfilaxis(v) {
  if (!num(v.semanas) || v.semanas === 0) return null;
  const altos = ALTO.filter(([k]) => v[k]).map(([, t]) => t);
  const moderados = MODERADO.filter(([k]) => v[k]).map(([, t]) => t);
  const sem = v.semanas;

  const cuando = sem < 12
    ? 'Todavía no: se inicia a partir de la semana 12, idealmente antes de la 16.'
    : sem <= 16
      ? `A las ${dec(sem, 0)} semanas se está en la ventana óptima: iniciarla ahora.`
      : sem <= 28
        ? `A las ${dec(sem, 0)} semanas aún se indica, aunque el mayor beneficio se obtiene antes de la semana 16.`
        : `A las ${dec(sem, 0)} semanas ya pasó la ventana de inicio, que va de la semana 12 a la 28.`;

  if (altos.length >= 1) return R('alto', 'Aspirina de dosis baja recomendada', C_VERDE, [
    `Factor de alto riesgo presente: ${altos.join('; ')}.`,
    'Con un solo factor de alto riesgo basta. La incidencia de preeclampsia en estas mujeres ronda el 8 % o más.',
    '<strong>81 mg al día</strong>, hasta el nacimiento.',
    cuando,
    moderados.length ? `Además hay ${moderados.length} factor(es) de riesgo moderado: ${moderados.join('; ')}.` : 'No se registraron factores de riesgo moderado.',
    'No contraindica la anestesia neuroaxial. El reposo en cama no previene nada y no debe indicarse.'
  ]);

  if (moderados.length > 1) return R('moderado', 'Aspirina de dosis baja: considerarla', C_VERDE, [
    `Más de un factor de riesgo moderado: ${moderados.join('; ')}.`,
    'La guía la recomienda considerar cuando hay más de uno de estos factores, que varían entre sí en la fuerza de la asociación.',
    '<strong>81 mg al día</strong>, hasta el nacimiento.',
    cuando,
    'No hace falta Doppler de arterias uterinas para decidirlo: la indicación sale de la historia clínica.'
  ]);

  if (moderados.length === 1) return R('uno', 'Un solo factor de riesgo moderado', C_AMBAR, [
    `Factor presente: ${moderados[0]}.`,
    'Con uno solo, la guía no la recomienda ni la descarta: se indica cuando hay más de uno.',
    'Revisar de nuevo la lista de alto riesgo, que es la que decide con un solo elemento.',
    cuando
  ]);

  return R('bajo', 'Sin indicación de aspirina', C_AZUL, [
    'No se registró ningún factor de alto riesgo ni de riesgo moderado.',
    'El perfil de bajo riesgo es el de un parto previo de término sin complicaciones.',
    'Revisar la lista en cada consulta: la obesidad, la edad y los antecedentes familiares se preguntan, no se suponen.'
  ]);
}

/* ---------- 3. Sulfato de magnesio ---------- */

export function magnesioEsquema(v) {
  if (!v.indicacion) return null;

  const nivel = num(v.nivel) && v.nivel > 0 ? v.nivel : null;
  const renal = (num(v.creatinina) && v.creatinina >= 1.0) || v.oliguria;
  const iv = v.via !== 'im';

  const toxicidad = [];
  if (nivel !== null) {
    if (nivel > 30) toxicidad.push('<strong>por arriba de 30 mg/dL: riesgo de paro cardiaco</strong>');
    else if (nivel > 12) toxicidad.push('<strong>por arriba de 12 mg/dL: riesgo de parálisis respiratoria</strong>');
    else if (nivel > 9) toxicidad.push('<strong>por arriba de 9 mg/dL: se pierde el reflejo patelar</strong>');
    else if (nivel >= 5) toxicidad.push('dentro del rango terapéutico citado, de 5 a 9 mg/dL');
    else toxicidad.push('por debajo del rango citado de 5 a 9 mg/dL, lo que no significa que no proteja: hubo ensayos que redujeron la eclampsia con infusiones de 1 g por hora y niveles subterapéuticos');
  }

  if (nivel !== null && nivel > 9) return R('toxico', 'Nivel tóxico: suspender la infusión', C_ROJO, [
    `Magnesio sérico de ${dec(nivel, 1)} mg/dL: ${toxicidad[0]}.`,
    '<strong>Gluconato de calcio al 10 %, 10 mL intravenosos en 3 minutos</strong>, con furosemida para acelerar la excreción urinaria.',
    'Valorar intubación si la respiración está deprimida.',
    'Por arriba de 9,6 mg/dL se suspende la infusión y se mide cada 2 horas; se reinicia a menor velocidad cuando baja de 8,4 mg/dL.',
    'Mientras haya reflejo patelar, la toxicidad grave es improbable: el reflejo se pierde antes que la respiración.'
  ]);

  if (v.indicacion === 'sin-severidad') return R('sin-consenso', 'Preeclampsia sin datos de severidad: no hay consenso', C_AMBAR, [
    'La guía no recomienda ni descarta el magnesio en esta categoría: la decisión es del médico o de la institución, considerando los valores de la paciente.',
    'Dos ensayos pequeños, con 357 pacientes en total, no encontraron ningún caso de eclampsia en el grupo placebo ni diferencia en la progresión a severa.',
    'Sin profilaxis, la tasa de convulsión es de 1 por cada 200 sin datos de severidad frente a 4 por cada 200 con ellos. El número necesario a tratar es de 129 en asintomáticas y 36 en sintomáticas.',
    'Si durante el trabajo de parto aparece cualquier dato de severidad, se inicia el magnesio.'
  ]);

  const detalle = [];
  detalle.push(v.indicacion === 'eclampsia'
    ? 'Eclampsia: el magnesio no detiene la convulsión en curso, previene la siguiente. Es superior a fenitoína, diazepam y nimodipino.'
    : 'Hipertensión gestacional o preeclampsia con datos de severidad: indicación establecida.');

  if (iv) {
    detalle.push('<strong>Carga: 4 a 6 g intravenosos en 20 a 30 minutos.</strong>');
    detalle.push(renal
      ? '<strong>Mantenimiento: solo 1 g por hora</strong>, porque hay creatinina de 1,0 a 1,5 mg/dL u oliguria menor de 30 mL por hora por más de 4 horas. El magnesio se excreta casi por completo en la orina.'
      : '<strong>Mantenimiento: 1 a 2 g por hora</strong>, continuado 24 horas después del parto.');
  } else {
    detalle.push('<strong>Vía intramuscular, cuando no hay acceso venoso: 10 g de carga, 5 g en cada glúteo, y luego 5 g cada 4 horas.</strong>');
    detalle.push('Se mezcla con 1 mL de lidocaína al 2 % porque la inyección duele. Los efectos adversos son más frecuentes por esta vía.');
  }

  detalle.push(renal
    ? 'Con disfunción renal, medir el nivel sérico cada 4 horas.'
    : 'Vigilancia clínica: reflejo patelar, frecuencia respiratoria y diuresis horaria, sin necesidad de niveles de rutina.');
  if (nivel !== null) detalle.push(`Nivel actual de ${dec(nivel, 1)} mg/dL: ${toxicidad[0]}.`);
  if (v.indicacion === 'eclampsia') detalle.push('Si la convulsión se repite, 2 a 4 g intravenosos más en 5 minutos. Si sigue convulsionando a los 20 minutos del bolo o con más de dos recurrencias: amobarbital, tiopental o fenitoína, con intubación y terapia intensiva.');
  if (v.cesarea) detalle.push('<strong>En cesárea, la infusión empieza antes de la cirugía y no se suspende durante ella</strong>: la vida media es de 5 horas, así que interrumpirla baja poco el nivel y sí aumenta el riesgo de convulsión. Prolonga la duración de los relajantes musculares no despolarizantes.');
  if (v.imc35) detalle.push('Con índice de masa corporal mayor de 35, el nivel puede quedar subterapéutico hasta 18 horas con una carga de 4,5 g y 1,8 g por hora: no subir la dosis por eso, pero tenerlo en cuenta.');
  detalle.push('Contraindicaciones: miastenia grave, hipocalcemia, falla renal moderada o grave, isquemia cardiaca, bloqueo o miocarditis. Ahí se usan benzodiacepinas o fenitoína.');

  return R('esquema', renal ? 'Magnesio con ajuste por función renal' : 'Esquema de sulfato de magnesio', C_MORADO, detalle);
}

/* ---------- 4. HELLP: clase de Mississippi y diferencial ---------- */

export function hellpMississippi(v) {
  if (!num(v.plaquetas) || v.plaquetas === 0 || !num(v.dhl) || v.dhl === 0 || !num(v.ast) || v.ast === 0) return null;

  const plq = v.plaquetas, dhl = v.dhl, ast = v.ast;
  const creat = num(v.creatinina) && v.creatinina > 0 ? v.creatinina : null;
  const hb = num(v.hemoglobina) && v.hemoglobina > 0 ? v.hemoglobina : null;
  const horas = num(v.horasPosparto) && v.horasPosparto > 0 ? v.horasPosparto : null;

  const alertas = [];
  if (plq < 30) alertas.push('plaquetas por debajo de 30 000: la trombocitopenia profunda aumenta la sospecha de <strong>púrpura trombocitopénica trombótica</strong>');
  if (plq < 70) alertas.push('plaquetas por debajo de 70 000: razonable pedir <strong>ADAMTS13</strong>, y la muestra se toma antes de infundir plasma');
  if (creat !== null && creat > 2) alertas.push(`creatinina de ${dec(creat, 2)} mg/dL: por arriba de 2 es poco frecuente en el HELLP y orienta al <strong>síndrome urémico hemolítico atípico</strong>`);
  if (creat !== null && creat > 1.1 && horas !== null && horas > 72) alertas.push('creatinina que sigue elevada más de 72 horas después del parto: orienta al síndrome urémico hemolítico atípico');
  if (dhl > 1000) alertas.push('deshidrogenasa láctica por arriba de 1000 U/L: común en el síndrome urémico atípico y poco frecuente en el HELLP');
  if (hb !== null && hb < 8) alertas.push(`hemoglobina de ${dec(hb, 1)} g/dL: en el HELLP suele estar normal por hemoconcentración, y por debajo de 8 orienta al síndrome urémico atípico`);
  if (ast > 2000) alertas.push('AST por arriba de 2000 U/L: sugiere mayor riesgo de mortalidad');
  if (horas !== null && horas > 72) alertas.push('más de 72 horas posparto sin mejoría: el HELLP se vuelve improbable si no hay desprendimiento, hemorragia ni sepsis que lo expliquen');

  const hemolisis = dhl > 600;
  const hepatico = ast > 70;
  const trombocitopenia = plq < 100;
  const completo = hemolisis && hepatico && trombocitopenia;

  let clase = null;
  if (hemolisis || dhl >= 600) {
    if (plq <= 50 && ast >= 70) clase = 1;
    else if (plq > 50 && plq <= 100 && ast >= 70) clase = 2;
    else if (plq > 100 && plq <= 150 && ast >= 40) clase = 3;
  }

  const base = [
    `Plaquetas ${dec(plq, 0)} mil, DHL ${dec(dhl, 0)} U/L, AST o ALT ${dec(ast, 0)} U/L.`,
    `Hemólisis con DHL mayor de 600 U/L: ${hemolisis ? 'sí' : 'no'}. Transaminasas mayores de 70 U/L: ${hepatico ? 'sí' : 'no'}. Plaquetas menores de 100 000: ${trombocitopenia ? 'sí' : 'no'}.`
  ];

  if (completo) {
    const detalle = base.concat([
      clase ? `<strong>Clase ${clase} de Mississippi.</strong>${clase === 1 ? ' Plaquetas de 50 000 o menos: la forma más grave.' : clase === 2 ? ' Plaquetas entre 50 000 y 100 000.' : ''}` : 'Cumple los tres componentes; la clase de Mississippi se asigna por el conteo plaquetario junto con DHL y transaminasas.',
      'Internar con vigilancia semiintensiva, magnesio a cualquier edad gestacional y antihipertensivo si la presión pasa de 160/110 mmHg.',
      'Laboratorio cada 12 horas: biometría, frotis, AST, ALT, DHL, bilirrubina, creatinina, glucosa y haptoglobina si está disponible.',
      'Los corticoides a dosis altas solo suben el conteo plaquetario: no cambian mortalidad ni morbilidad. Se usan para maduración pulmonar antes de la semana 34, no para tratar el síndrome.',
      'No hace falta transfundir plaquetas por arriba de 50 000 sin sangrado; por debajo de 20 000 se transfunde antes del parto vaginal.'
    ]);
    if (alertas.length) detalle.push(`<strong>Ojo con el diferencial:</strong> ${alertas.join('; ')}.`);
    return R('completo', `HELLP completo${clase ? `, clase ${clase}` : ''}`, C_MORADO, detalle);
  }

  if (hemolisis || hepatico || trombocitopenia) {
    const faltan = [];
    if (!hemolisis) faltan.push('hemólisis');
    if (!hepatico) faltan.push('elevación de transaminasas por arriba de 70 U/L');
    if (!trombocitopenia) faltan.push('plaquetas por debajo de 100 000');
    const detalle = base.concat([
      `<strong>HELLP parcial</strong>: falta ${faltan.join(' y ')}.`,
      'Las formas parciales dan menos síntomas y menos complicaciones, pero pueden evolucionar a la forma completa.',
      'Repetir el laboratorio en 12 horas y vigilar como preeclampsia con datos de severidad si los hay.',
      'La bilirrubina total de 1,2 mg/dL o más, el frotis con esquistocitos y la haptoglobina baja también cuentan como hemólisis.'
    ]);
    if (alertas.length) detalle.push(`<strong>Ojo con el diferencial:</strong> ${alertas.join('; ')}.`);
    return R('parcial', 'HELLP parcial', C_AMBAR, detalle);
  }

  const detalle = base.concat([
    'No se cumple ninguno de los tres componentes del síndrome.',
    'Si hay sospecha clínica, repetir en 12 horas: una caída de plaquetas mayor del 25 % respecto a lo normal, sea cual sea el valor absoluto, obliga a buscar hemólisis microangiopática.',
    'Recordar que del 10 al 20 % de los HELLP cursa sin hipertensión ni proteinuria, y que el 31 % se presenta después del parto.'
  ]);
  if (alertas.length) detalle.push(`<strong>Ojo con el diferencial:</strong> ${alertas.join('; ')}.`);
  return R('no', 'Sin criterios de HELLP', C_VERDE, detalle);
}

/* ---------- 5. Puntaje FIGO de neoplasia trofoblástica ---------- */

const FIGO = {
  edad: [['Menor de 40 años', 0], ['40 años o más', 1]],
  antecedente: [['Mola', 0], ['Aborto', 1], ['Embarazo de término', 2]],
  intervalo: [['Menos de 4 meses', 0], ['De 4 a 6 meses', 1], ['De 7 a 12 meses', 2], ['Más de 12 meses', 4]],
  hcg: [['Menos de 1000 mUI/mL', 0], ['De 1000 a 10 000', 1], ['De 10 000 a 100 000', 2], ['Más de 100 000', 4]],
  tamano: [['Menor de 3 cm', 0], ['De 3 a 4 cm', 1], ['5 cm o más', 2]],
  sitio: [['Pulmón o solo útero', 0], ['Bazo o riñón', 1], ['Tubo digestivo', 2], ['Cerebro o hígado', 4]],
  metastasis: [['Ninguna', 0], ['De 1 a 4', 1], ['De 5 a 8', 2], ['Más de 8', 4]],
  previa: [['Ninguna', 0], ['Un solo fármaco', 2], ['Dos o más fármacos', 4]]
};
const CLAVES_FIGO = Object.keys(FIGO);

export function figoNTG(v) {
  const faltantes = CLAVES_FIGO.filter(k => v[k] === undefined || v[k] === '' || v[k] === null);
  if (faltantes.length > 0) return null;

  let total = 0;
  const desglose = [];
  for (const k of CLAVES_FIGO) {
    const i = Number(v[k]);
    const [etiqueta, puntos] = FIGO[k][i];
    total += puntos;
    if (puntos > 0) desglose.push(`${etiqueta} (${puntos})`);
  }

  const estadio = v.estadio ? `Estadio ${v.estadio}` : null;
  const cabeza = [
    `<strong>Puntaje total: ${total}.</strong>${estadio ? ` ${estadio}: la notación FIGO se escribe estadio en número romano, dos puntos y el puntaje, por ejemplo ${v.estadio}:${total}.` : ''}`,
    desglose.length ? `Suman puntos: ${desglose.join('; ')}.` : 'Todos los factores puntúan 0.'
  ];

  if (total >= 13) return R('ultra', `Riesgo ultraalto: ${total} puntos`, C_ROJO, cabeza.concat([
    'Puntaje de 13 o más, casi siempre con metástasis hepáticas, cerebrales o enfermedad extensa.',
    '<strong>Inducción suave antes de la dosis plena</strong>: etopósido 100 mg/m2 y cisplatino 20 mg/m2 los días 1 y 2, semanal durante 1 a 3 semanas. Evita el colapso tumoral con hemorragia, acidosis metabólica, mielosupresión, septicemia y falla multiorgánica, que causan muerte temprana.',
    'Después, EP-EMA o un esquema más intensivo, con consolidación de cuatro ciclos.',
    'Con metástasis cerebrales, metotrexato a 1 g/m2 para cruzar la barrera, con metotrexato intratecal de 12,5 mg en algunos centros. La radioterapia holocraneal no mejora la curación y no se recomienda en las guías nuevas.',
    'La mortalidad tardía sigue ocurriendo por tumor recurrente resistente; la inmunoterapia con pembrolizumab u otro anti-PD1 da más del 70 % de respuestas completas en la resistencia y se coloca antes de la quimioterapia de dosis altas.'
  ]));

  if (total >= 7) return R('alto', `Alto riesgo: ${total} puntos`, C_NARANJA, cabeza.concat([
    'Puntaje de 7 o más: quimioterapia de agentes múltiples.',
    '<strong>EMA-CO</strong>: etopósido, metotrexato, actinomicina D, ciclofosfamida y vincristina, en dos regímenes que alternan cada semana.',
    'Cerca del 20 % falla a EMA-CO y la mayoría se rescata: la supervivencia global pasa del 96 %.',
    'Con metástasis hepáticas, con o sin afección cerebral, EP-EMA puede dar mejor respuesta que EMA-CO.',
    'Tras normalizar la hCG se dan cuatro ciclos de consolidación en el alto riesgo.'
  ]));

  const detalle = cabeza.concat([
    'Puntaje menor de 7: <strong>un solo agente</strong>.',
    'Metotrexato con ácido folínico de 8 días: 50 mg intramusculares los días 1, 3, 5 y 7, con 15 mg de ácido folínico 24 horas después de cada dosis, cada 2 semanas. Alternativas: metotrexato 0,4 mg/kg, máximo 25 mg, por 5 días cada 2 semanas, o actinomicina D en pulso de 1,25 mg/m2 cada 2 semanas.',
    'La actinomicina D tiene mayor remisión completa, 80,2 % frente a 65,1 %, y más náusea, vómito y alopecia.',
    'Cerca del 30 % desarrolla resistencia; cambiar al otro agente único logra respuesta del 76 al 87 %. El avelumab de segunda línea solo alcanza 53 % y no se recomienda como rescate.',
    'La supervivencia global roza el 100 %. Tras normalizar la hCG se dan 2 a 3 ciclos más.'
  ]);

  if (total >= 5) detalle.push('<strong>Puntaje de 5 o 6</strong>: con enfermedad metastásica, histología de coriocarcinoma o hCG previa al tratamiento muy alta, el riesgo de falla al agente único sube y conviene empezar con esquema múltiple. El resto se trata mejor con uno o dos agentes únicos secuenciales, para ahorrar la toxicidad del esquema múltiple.');

  return R('bajo', `Bajo riesgo: ${total} puntos`, C_VERDE, detalle);
}

/* ---------- Descriptores ---------- */

const selFIGO = (name, id, label) => sel(name, id, label, FIGO[name].map(([t, p], i) => ({ value: String(i), label: `${t} (${p})` })));

export const calculators = [
  {
    key: 'clasificaHTAEmbarazo', title: 'Clasificación del trastorno hipertensivo', accent: C_VINO,
    subtitle: 'Embarazo o puerperio',
    incompleteMsg: 'Escribe la presión sistólica y la diastólica.',
    fields: [
      n('sistolica', 'che-sis', 'Presión sistólica (mmHg)', 'ej. 158', 'pa'),
      n('diastolica', 'che-dia', 'Presión diastólica (mmHg)', 'ej. 96', 'pa'),
      n('semanas', 'che-sem', 'Semanas de gestación', 'ej. 34'),
      chk('htaPrevia', 'che-prev', 'Cifras altas antes de la semana 20 o antihipertensivo previo'),
      sel('proteinuria', 'che-pro', 'Proteinuria', [
        { value: 'si', label: 'Sí: 300 mg/24 h o más, cociente 0,3 o más, o tira con 2 cruces' },
        { value: 'no', label: 'No' }
      ]),
      { type: 'note', text: 'Los cinco criterios sin proteinuria' },
      n('plaquetas', 'che-plq', 'Plaquetas (miles/mm3)', 'ej. 88', 'lab'),
      n('creatinina', 'che-cre', 'Creatinina (mg/dL)', 'ej. 1.3', 'lab', '0.01'),
      chk('transaminasas', 'che-tra', 'Transaminasas al doble del límite normal'),
      chk('edemaPulmonar', 'che-ede', 'Edema pulmonar'),
      chk('neuro', 'che-neu', 'Cefalea que no cede al paracetamol o alteraciones visuales'),
      chk('epigastrio', 'che-epi', 'Dolor intenso y persistente del hipocondrio derecho o del epigastrio'),
      chk('convulsion', 'che-con', 'Convulsión')
    ],
    compute: v => clasificaHTAEmbarazo(v),
    format: r => formatear(r, 'ACOG Practice Bulletin 222 (2020), cuadros 2 y 3, y ensayo CHAP para la meta de la hipertensión crónica. La cifra severa se confirma en minutos; la no severa, en dos tomas separadas al menos 4 horas.'),
    fragment: r => r.titulo
  },
  {
    key: 'aspirinaProfilaxis', title: 'Aspirina para prevenir preeclampsia', accent: C_VERDE,
    subtitle: 'Indicación por historia clínica',
    incompleteMsg: 'Escribe las semanas de gestación.',
    fields: [
      n('semanas', 'asp-sem', 'Semanas de gestación', 'ej. 14'),
      { type: 'note', text: 'Factores de alto riesgo: basta uno' },
      chk('peAnterior', 'asp-pe', 'Preeclampsia en un embarazo previo'),
      chk('multiple', 'asp-mul', 'Embarazo múltiple'),
      chk('htaCronica', 'asp-hta', 'Hipertensión crónica'),
      chk('diabetes', 'asp-dm', 'Diabetes tipo 1 o tipo 2'),
      chk('renal', 'asp-ren', 'Nefropatía'),
      chk('autoinmune', 'asp-aut', 'Enfermedad autoinmune: lupus o síndrome antifosfolípido'),
      { type: 'note', text: 'Factores de riesgo moderado: hacen falta más de uno' },
      chk('nulipara', 'asp-nul', 'Primer embarazo'),
      chk('obesidad', 'asp-obe', 'Índice de masa corporal mayor de 30'),
      chk('familiar', 'asp-fam', 'Preeclampsia en madre o hermana'),
      chk('edad35', 'asp-e35', 'Edad de 35 años o más'),
      chk('sociodemo', 'asp-soc', 'Características sociodemográficas de riesgo'),
      chk('historia', 'asp-his', 'Bajo peso propio al nacer o desenlace adverso previo'),
      chk('intervalo', 'asp-int', 'Intervalo mayor de 10 años entre embarazos')
    ],
    compute: v => aspirinaProfilaxis(v),
    format: r => formatear(r, 'ACOG Practice Bulletin 222 (2020), tabla 1, adaptada del grupo de trabajo de servicios preventivos. Solo factores obtenibles de la historia clínica: el Doppler de arterias uterinas no entra.'),
    fragment: r => r.titulo
  },
  {
    key: 'magnesioEsquema', title: 'Sulfato de magnesio: esquema y toxicidad', accent: C_MORADO,
    subtitle: 'Profilaxis y tratamiento de la convulsión',
    incompleteMsg: 'Elige la indicación.',
    fields: [
      sel('indicacion', 'mg-ind', 'Indicación', [
        { value: 'severidad', label: 'Hipertensión gestacional o preeclampsia con datos de severidad' },
        { value: 'eclampsia', label: 'Eclampsia' },
        { value: 'sin-severidad', label: 'Preeclampsia sin datos de severidad' }
      ]),
      sel('via', 'mg-via', 'Vía disponible', [
        { value: 'iv', label: 'Intravenosa' },
        { value: 'im', label: 'Intramuscular, sin acceso venoso' }
      ]),
      n('creatinina', 'mg-cre', 'Creatinina (mg/dL)', 'ej. 1.2', 'ren', '0.01'),
      n('nivel', 'mg-niv', 'Magnesio sérico (mg/dL), si se midió', 'ej. 7.5', 'ren', '0.1'),
      chk('oliguria', 'mg-oli', 'Diuresis menor de 30 mL/h por más de 4 horas'),
      chk('cesarea', 'mg-ces', 'Va a cesárea'),
      chk('imc35', 'mg-imc', 'Índice de masa corporal mayor de 35')
    ],
    compute: v => magnesioEsquema(v),
    format: r => formatear(r, 'ACOG Practice Bulletin 222 (2020): esquema, ajuste renal y tabla 2 de niveles. El rango terapéutico citado es discutible y la vigilancia clínica manda sobre el nivel.'),
    fragment: r => r.titulo
  },
  {
    key: 'hellpMississippi', title: 'HELLP: clase de Mississippi y diferencial', accent: C_MORADO,
    subtitle: 'Microangiopatía del embarazo',
    incompleteMsg: 'Escribe plaquetas, deshidrogenasa láctica y transaminasas.',
    fields: [
      n('plaquetas', 'hel-plq', 'Plaquetas (miles/mm3)', 'ej. 46', 'a'),
      n('dhl', 'hel-dhl', 'Deshidrogenasa láctica (U/L)', 'ej. 940', 'a'),
      n('ast', 'hel-ast', 'AST o ALT, la más alta (U/L)', 'ej. 180', 'b'),
      n('creatinina', 'hel-cre', 'Creatinina (mg/dL)', 'ej. 1.1', 'b', '0.01'),
      n('hemoglobina', 'hel-hb', 'Hemoglobina (g/dL)', 'ej. 10.5', 'c', '0.1'),
      n('horasPosparto', 'hel-hrs', 'Horas desde el parto, si ya nació', 'ej. 24', 'c')
    ],
    compute: v => hellpMississippi(v),
    format: r => formatear(r, 'Giannubilo 2024: criterios de HELLP y clases de Mississippi, con los umbrales que orientan hacia púrpura trombocitopénica trombótica o síndrome urémico hemolítico atípico. Ningún parámetro descarta la púrpura: solo ADAMTS13.'),
    fragment: r => r.titulo
  },
  {
    key: 'figoNTG', title: 'Puntaje FIGO de neoplasia trofoblástica', accent: C_VINO,
    subtitle: 'Riesgo y elección del esquema',
    incompleteMsg: 'Elige los ocho factores pronósticos.',
    fields: [
      selFIGO('edad', 'fig-eda', 'Edad'),
      selFIGO('antecedente', 'fig-ant', 'Embarazo antecedente'),
      selFIGO('intervalo', 'fig-int', 'Intervalo desde el embarazo índice'),
      selFIGO('hcg', 'fig-hcg', 'hCG antes del tratamiento'),
      selFIGO('tamano', 'fig-tam', 'Tumor mayor, incluido el útero'),
      selFIGO('sitio', 'fig-sit', 'Sitio de las metástasis'),
      selFIGO('metastasis', 'fig-met', 'Número de metástasis'),
      selFIGO('previa', 'fig-pre', 'Quimioterapia previa fallida'),
      sel('estadio', 'fig-est', 'Estadio FIGO, si ya se asignó', [
        { value: 'I', label: 'I: confinado al cuerpo uterino' },
        { value: 'II', label: 'II: anexos o vagina, limitado al aparato genital' },
        { value: 'III', label: 'III: pulmones, con o sin aparato genital' },
        { value: 'IV', label: 'IV: cualquier otro sitio metastásico' }
      ])
    ],
    compute: v => figoNTG(v),
    format: r => formatear(r, 'Ngan 2025, actualización FIGO: estadificación (tabla 1) y puntaje de la Organización Mundial de la Salud adoptado por FIGO (tabla 2). En la radiografía de tórax se cuentan todas las metástasis; si se usa tomografía, solo las de 1 cm o más.'),
    fragment: r => r.titulo
  }
];
