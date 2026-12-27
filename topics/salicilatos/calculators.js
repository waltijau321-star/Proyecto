// topics/salicilatos/calculators.js - dosis ingerida, concentración, ácido-base, alcalinización y diálisis.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Palmer y Clegg 2020, NEJM: contenido de salicilato por producto (1 mL de salicilato de metilo al 98 % son
//       1400 mg; el subsalicilato de bismuto aporta 8,7 mg/mL), franjas de concentración y sus manifestaciones,
//       esquema de líquidos y de bicarbonato de la tabla 2, metas de pH y umbrales de diálisis del algoritmo.
//   [2] Sidlak y cols. 2025, Cureus: dosis terapéutica de 10 mg/kg y diaria de 40 a 60 mg/kg, umbral de 150 mg/kg
//       para la exposición aguda, esquema de alcalinización de 2025, interferencia del cloro y tabla de diálisis.
//   [3] EXTRIP salicilatos 2015: las cifras de diálisis con su grado, que no coinciden con las del NEJM.
// Ninguna de las cuatro primeras es una escala publicada: ordenan en aritmética lo que las fuentes escriben en prosa.
// La quinta reproduce los criterios tal como están publicados, con su discrepancia a la vista.

const C_OCRE = '#8a5a2e';
const C_ROJO = '#8c2e3a';
const C_AZUL = '#2e5c7a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_MORADO = '#5a4a7a';

const lista = xs => xs.map(x => '&bull; ' + x.charAt(0).toUpperCase() + x.slice(1)).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const pos = x => num(x) && x > 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const dec = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');

// mg de salicilato por unidad de producto, leídos en las fuentes.
const PRODUCTO = {
  'asa81': { nombre: 'aspirina de 81 mg', unidad: 'tabletas', mg: 81 },
  'asa325': { nombre: 'aspirina de 325 mg', unidad: 'tabletas', mg: 325 },
  'asa500': { nombre: 'aspirina de 500 mg', unidad: 'tabletas', mg: 500 },
  'gaulteria': { nombre: 'aceite de gaulteria al 98 %', unidad: 'mL', mg: 1400 },
  'bismuto': { nombre: 'subsalicilato de bismuto', unidad: 'mL', mg: 8.7 }
};
// mg/dL a mmol/L: peso molecular del salicilato, 138,12.
const MMOL = 0.0724;

/* ---------- 1. Cuánto salicilato ingirió ---------- */

export function dosisSalicilato(v) {
  const p = v.producto && PRODUCTO[v.producto] ? PRODUCTO[v.producto] : null;
  if (!p || !pos(v.cantidad) || !pos(v.peso)) return null;

  const total = v.cantidad * p.mg;
  const porKg = total / v.peso;
  const terapeutica = 10 * v.peso;
  const diaria = 60 * v.peso;

  const detalle = [
    `${dec(v.cantidad)} ${p.unidad} de ${p.nombre}: <strong>${dec(total, 0)} mg</strong> de salicilato.`,
    `en ${dec(v.peso)} kg son <strong>${dec(porKg)} mg/kg</strong>.`,
    `para comparar, la dosis terapéutica única son 10 mg/kg (${dec(terapeutica, 0)} mg) y la diaria llega a 60 mg/kg (${dec(diaria, 0)} mg).`
  ];

  if (v.producto === 'gaulteria') {
    detalle.push(`equivale a unas <strong>${dec(total / 325, 1)} tabletas de aspirina de 325 mg</strong>. Es la forma más concentrada que existe y su sabor dulce la vuelve peligrosa en el niño.`);
  }

  if (porKg >= 150) {
    detalle.push('supera los <strong>150 mg/kg</strong>, el umbral que define la exposición aguda tóxica cuando ocurre en menos de 8 horas.');
    return R('toxica', `Exposición aguda tóxica: ${dec(porKg)} mg/kg`, C_ROJO, detalle.concat([
      'valoración hospitalaria con gasometría, electrolitos y concentraciones seriadas de salicilato y de paracetamol.',
      'carbón activado si está alerta y coopera, aunque hayan pasado más de dos horas.',
      'la dosis no predice la gravedad: no hay nomograma para salicilatos, y la concentración inicial no se asoció al desenlace.'
    ]));
  }

  return R('bajo-umbral', `Por debajo del umbral: ${dec(porKg)} mg/kg`, C_AZUL, detalle.concat([
    'por debajo de 150 mg/kg en menos de 8 horas la exposición no cumple la definición de aguda tóxica, pero eso <strong>no sustituye la valoración</strong>.',
    'la dosis referida casi siempre es imprecisa, y los preparados con capa entérica retrasan la absorción muchas horas.',
    'si hay acúfeno, taquipnea, vómito o cualquier síntoma, se mide salicilato igual.'
  ]));
}

/* ---------- 2. Concentración: unidades y franja ---------- */

export function nivelSalicilato(v) {
  if (!pos(v.nivel)) return null;
  const mgdl = v.unidad === 'mmol' ? v.nivel / MMOL : (v.unidad === 'mgL' ? v.nivel / 10 : v.nivel);
  const mmol = mgdl * MMOL;
  const mgL = mgdl * 10;

  const detalle = [
    `<strong>${dec(mgdl)} mg/dL</strong>, que son ${dec(mmol, 2)} mmol/L y ${dec(mgL, 0)} mg/L.`,
    'las tres unidades circulan en la literatura y en los laboratorios: 300 mg/L son 30 mg/dL, no 300.'
  ];

  let r;
  if (mgdl < 15) {
    r = R('subterapeutico', 'Por debajo del rango terapéutico', C_VERDE, detalle.concat([
      'el rango terapéutico antiinflamatorio va de 15 a 30 mg/dL (1,1 a 2,2 mmol/L).',
      '<strong>una cifra baja temprana no descarta nada</strong>: hay pacientes que acabaron necesitando bicarbonato cuya primera concentración, hasta cuatro horas después de la ingesta, fue indetectable.',
      'se repite cada 2 horas mientras haya sospecha.'
    ]));
  } else if (mgdl <= 30) {
    r = R('terapeutico', 'Dentro del rango terapéutico', C_AMBAR, detalle.concat([
      'rango antiinflamatorio de 15 a 30 mg/dL. El acúfeno empieza en promedio cerca de 30 y se ha descrito desde 19,6.',
      'en el paciente que toma aspirina crónicamente, <strong>esta cifra es compatible con intoxicación</strong>: la carga tisular es alta y los síntomas aparecen con concentraciones más bajas.',
      'un caso publicado de salicilismo crónico por subsalicilato de bismuto tenía 2,08 mmol/L, dentro del rango de referencia del laboratorio.'
    ]));
  } else if (mgdl < 40) {
    r = R('leve', 'Por encima del rango terapéutico', C_AMBAR, detalle.concat([
      'la revisión de urgencias de 2025 propone iniciar bicarbonato con más de 30 mg/dL en la intoxicación aguda, o con acidosis metabólica, o con síntomas importantes.',
      'acúfeno, náusea, vómito e hiperpnea son lo esperable en esta franja.',
      'concentraciones seriadas cada 2 horas: la absorción puede no haber terminado.'
    ]));
  } else if (mgdl < 50) {
    r = R('moderada', 'Intoxicación establecida', C_OCRE, detalle.concat([
      'de 40 a 50 mg/dL (2,9 a 3,6 mmol/L) a una o dos horas de una ingesta única: acúfeno, vértigo, náusea, vómito e hiperpnea.',
      'alcalinización con la meta de pH urinario mayor de 7,5.',
      'la alcalinización se suspende cuando la concentración baja de 40 mg/dL y el paciente está asintomático.'
    ]));
  } else if (mgdl <= 70) {
    r = R('grave', 'Intoxicación grave', C_ROJO, detalle.concat([
      'de 50 a 70 mg/dL (hasta 5,1 mmol/L): fiebre, sudoración, apatía e incoordinación.',
      'alcalinización agresiva y valoración de hemodiálisis por criterios clínicos, no solo por la cifra.',
      'laboratorio cada 2 a 4 horas y vigilancia en unidad de cuidados intensivos.'
    ]));
  } else if (mgdl < 90) {
    r = R('muy-grave', 'Riesgo de las manifestaciones mayores', C_ROJO, detalle.concat([
      'por encima de 75 mg/dL (5,4 mmol/L) hay riesgo de alucinaciones, convulsiones, edema cerebral, coma, edema pulmonar no cardiogénico y colapso cardiovascular.',
      'todavía por debajo del umbral de diálisis por cifra, pero <strong>cualquier criterio clínico ya la indica</strong>.',
      'en una serie de intubados con más de 80 mg/dL, murieron todos los que no se dializaron.'
    ]));
  } else {
    r = R('dialisis', 'Umbral de hemodiálisis por concentración', C_MORADO, detalle.concat([
      'el algoritmo del NEJM indica hemodiálisis por encima de 90 mg/dL sin importar los síntomas, y por encima de 80 si la función renal está alterada.',
      'EXTRIP recomienda por encima de 100 mg/dL y sugiere por encima de 90; con función renal alterada recomienda por encima de 90 y sugiere por encima de 80.',
      'la hemodiálisis se continúa hasta la mejoría clínica y, con concentraciones disponibles, hasta bajar de 19 mg/dL.'
    ]));
  }
  return r;
}

/* ---------- 3. Ácido-base en salicilatos ---------- */

export function acidoBaseSalicilato(v) {
  if (!pos(v.ph) || !pos(v.pco2) || !pos(v.hco3)) return null;
  const tieneIones = pos(v.sodio) && pos(v.cloro);
  const brecha = tieneIones ? v.sodio - v.cloro - v.hco3 : null;
  const albumina = num(v.albumina) && v.albumina > 0 ? v.albumina : null;
  const brechaCorr = brecha !== null && albumina ? brecha + 2.5 * (4 - albumina) : brecha;

  // Compensación esperada de Winter para la acidosis metabólica.
  const winter = 1.5 * v.hco3 + 8;
  const detalle = [];

  const alcalemia = v.ph > 7.45, acidemia = v.ph < 7.35;
  const hipocapnia = v.pco2 < 35, hipercapnia = v.pco2 > 45;
  const bicarbonatoBajo = v.hco3 < 22;

  detalle.push(`pH ${dec(v.ph, 2)}, pCO2 ${dec(v.pco2)} mmHg, bicarbonato ${dec(v.hco3)} mmol/L.`);
  if (brecha !== null) {
    detalle.push(`brecha aniónica: ${dec(v.sodio)} menos ${dec(v.cloro)} menos ${dec(v.hco3)} = <strong>${dec(brecha)} mmol/L</strong>.`);
    if (albumina) detalle.push(`corregida por albúmina de ${dec(albumina)} g/dL: <strong>${dec(brechaCorr)} mmol/L</strong>, sumando 2,5 por cada gramo que falta.`);
  }
  if (bicarbonatoBajo) {
    detalle.push(`compensación esperada de Winter para ese bicarbonato: pCO2 de ${dec(winter - 2)} a ${dec(winter + 2)} mmHg. La medida es ${dec(v.pco2)}.`);
  }

  let titulo, color, clave;
  if (hipocapnia && bicarbonatoBajo && v.pco2 < winter - 2) {
    clave = 'mixto'; color = C_ROJO;
    titulo = 'Patrón mixto: alcalosis respiratoria con acidosis metabólica';
    detalle.push('la pCO2 está por debajo de lo que explicaría la compensación: hay <strong>alcalosis respiratoria primaria además de la acidosis metabólica</strong>. Es el patrón clásico del salicilato, presente en más de la mitad de los casos.');
  } else if (alcalemia && hipocapnia && !bicarbonatoBajo) {
    clave = 'alcalosis'; color = C_AMBAR;
    titulo = 'Alcalosis respiratoria';
    detalle.push('alcalosis respiratoria sin acidosis metabólica evidente: ocurre en 20 a 22 % de los intoxicados y suele ser la fase temprana. <strong>Una alcalosis respiratoria sin explicación obliga a medir salicilato.</strong>');
  } else if (acidemia && hipercapnia) {
    clave = 'respiratoria'; color = C_ROJO;
    titulo = 'Acidosis respiratoria: señal de alarma';
    detalle.push('la hipercapnia en este paciente significa que <strong>la hiperventilación compensadora se está perdiendo</strong>. Apareció en 23 % de quienes combinaron salicilato con otros fármacos, frente a 2 % de quienes tomaron salicilato solo.');
    detalle.push('el pH que baja empuja el salicilato a los tejidos: el deterioro puede ser rápido.');
  } else if (acidemia && bicarbonatoBajo) {
    clave = 'metabolica'; color = C_ROJO;
    titulo = 'Acidosis metabólica';
    detalle.push('acidemia con bicarbonato bajo. En el adulto que ingirió solo salicilato un pH ácido es poco común y orienta a coingesta de depresores del sistema nervioso; también es lo habitual en el lactante y el niño pequeño.');
  } else {
    clave = 'inespecifico'; color = C_AZUL;
    titulo = 'Patrón no característico';
    detalle.push('estos valores no dibujan el patrón típico. <strong>Eso no descarta la intoxicación</strong>: el vómito añade alcalosis metabólica y puede aplanar la acidosis.');
  }

  if (brechaCorr !== null && brechaCorr < 12) {
    detalle.push('ojo con la brecha baja: el salicilato alto hace que algunos analizadores <strong>sobreestimen el cloro</strong>, lo que resta a la brecha calculada. Con un equipo se documentó un 15 % de elevación falsa por encima de 60 mg/dL.');
  }
  detalle.push('la contribución del salicilato mismo a la brecha aniónica es menor de 5 mmol/L: el resto son cetoácidos y otros ácidos orgánicos del desacoplamiento.');
  if (v.ph < 7.2) {
    detalle.push('<strong>pH de 7,20 o menor</strong>: EXTRIP sugiere hemodiálisis por ese solo criterio, aunque no haya otra indicación.');
  }

  return R(clave, titulo, color, detalle);
}

/* ---------- 4. Alcalinización por peso ---------- */

export function alcalinizacion(v) {
  if (!pos(v.peso)) return null;
  const peso = v.peso;

  const boloNejm = 1 * peso;
  const boloMin = 1 * peso, boloMax = 2 * peso;
  const velMin = 2 * peso, velMax = 3 * peso;
  const liqMin = 10 * peso, liqMax = 20 * peso;
  const diuresisMin = 1 * peso, diuresisMax = 1.5 * peso;
  const dextrosa = [0.5 * peso, 1 * peso];

  const detalle = [
    `<strong>Volumen primero</strong>: Ringer lactato o salina isotónica a ${dec(liqMin, 0)} a ${dec(liqMax, 0)} mL/h las primeras 2 horas (10 a 20 mL/kg/h), y después ajustar a una diuresis de ${dec(diuresisMin)} a ${dec(diuresisMax)} mL/h (1 a 1,5 mL/kg/h).`,
    'la meta es la euvolemia, <strong>no forzar la diuresis</strong>: forzarla se asocia a edema pulmonar. El déficit de la intoxicación grave llega a 4 a 6 litros.',
    `<strong>Bolo de bicarbonato</strong>: ${dec(boloNejm, 0)} mmol según el NEJM (1 mmol/kg), o ${dec(boloMin, 0)} a ${dec(boloMax, 0)} mEq según la revisión de 2025 (1 a 2 mEq/kg).`,
    `<strong>Infusión, esquema del NEJM</strong>: 3 ámpulas de bicarbonato de 44 mmol (132 mmol en total) en 1 litro de glucosada al 5 %, a 1,5 a 2 veces la velocidad de mantenimiento.`,
    `<strong>Infusión, esquema de 2025</strong>: 150 mEq de bicarbonato en 1 litro de glucosada al 5 %, a ${dec(velMin, 0)} a ${dec(velMax, 0)} mL/h (2 a 3 mL/kg/h).`,
    '<strong>Potasio</strong>: 40 mmol de cloruro de potasio por litro según el NEJM, 40 a 60 mEq según la revisión de 2025, siempre que no haya lesión renal aguda ni oliguria. Sin potasio normal <strong>no se consigue orina alcalina</strong>.'
  ];

  if (v.hipoglucemia) {
    detalle.push(`<strong>Dextrosa</strong>: bolo de ${dec(dextrosa[0])} a ${dec(dextrosa[1])} g (0,5 a 1 g/kg), aunque la glucemia sea normal. La glucosa del sistema nervioso puede estar baja con glucemia periférica normal y explicar sola el delirio.`);
  }
  if (v.renal) {
    detalle.push('<strong>Con lesión renal aguda u oliguria no se añade potasio</strong>, y el umbral de diálisis baja: el NEJM indica dializar por encima de 80 mg/dL en ese escenario.');
  }

  detalle.push('metas: pH urinario mayor de 7,5, revisado con tira cada hora al principio, y pH arterial entre 7,50 y 7,55 según la revisión de 2025, sin pasar de 7,5 según el NEJM.');
  detalle.push('<strong>El bicarbonato oral está contraindicado</strong>: sube el pH de la luz intestinal y acelera la disolución de los comprimidos que quedan.');
  detalle.push('<strong>La acetazolamida no se usa</strong>: alcaliniza la orina pero produce acidemia sistémica, desplaza el salicilato de la albúmina e interfiere con su secreción tubular.');
  detalle.push('se suspende cuando la concentración baja de 40 mg/dL, el pH se normaliza, la acidosis cede y el paciente está asintomático con respiración normal.');

  return R('alcalinizar', `Alcalinización para ${dec(peso)} kg`, C_ROJO, detalle);
}

/* ---------- 5. Indicación de hemodiálisis ---------- */

export function dialisisSalicilato(v) {
  const nivel = pos(v.nivel) ? v.nivel : null;
  const ph = pos(v.ph) ? v.ph : null;
  const clinicos = [];
  if (v.estadoMental) clinicos.push('alteración del estado mental o confusión');
  if (v.hipoxia) clinicos.push('hipoxia que requiere oxígeno suplementario');
  if (v.sinRespuesta) clinicos.push('falta de respuesta al tratamiento estándar');
  const renal = !!v.renal;

  if (nivel === null && ph === null && !clinicos.length) return null;

  const detalle = [];
  const razones = clinicos.slice();

  if (clinicos.length) {
    detalle.push(`criterio clínico presente: ${clinicos.join('; ')}. <strong>Indica hemodiálisis sin importar la concentración.</strong>`);
  }
  if (ph !== null) {
    if (ph <= 7.20) { razones.push('pH de 7,20 o menor'); detalle.push(`pH de ${dec(ph, 2)}: EXTRIP sugiere hemodiálisis por ese solo criterio.`); }
    else detalle.push(`pH de ${dec(ph, 2)}: por encima de 7,20, no cumple ese criterio por sí solo.`);
  }
  if (nivel !== null) {
    detalle.push(`concentración de ${dec(nivel)} mg/dL (${dec(nivel * MMOL, 2)} mmol/L), con función renal ${renal ? '<strong>alterada</strong>' : 'normal'}.`);
    const umbralNejm = renal ? 80 : 90;
    const extripRec = renal ? 90 : 100;
    const extripSug = renal ? 80 : 90;
    if (nivel > umbralNejm) { razones.push(`concentración sobre el umbral del NEJM (${umbralNejm} mg/dL)`); }
    if (nivel > extripRec) { razones.push(`concentración sobre el umbral recomendado por EXTRIP (${extripRec} mg/dL)`); }
    else if (nivel > extripSug) { razones.push(`concentración sobre el umbral sugerido por EXTRIP (${extripSug} mg/dL)`); }
    detalle.push(`umbrales aplicables: NEJM más de ${umbralNejm} mg/dL; EXTRIP recomienda más de ${extripRec} y sugiere más de ${extripSug}.`);
  }

  if (razones.length) {
    return R('si', 'Sí: hay indicación de hemodiálisis', C_MORADO, detalle.concat([
      `motivos: ${razones.join('; ')}.`,
      '<strong>Hemodiálisis intermitente</strong>, que es la modalidad preferida por su mayor depuración. La hemoperfusión y las terapias continuas son alternativas aceptables si no hay hemodiálisis o el paciente está inestable.',
      'la alcalinización se mantiene antes de la sesión y se reanuda después si el paciente sigue sintomático; durante la sesión no hace falta alcalinizar la orina.',
      'se continúa hasta la mejoría clínica y, con concentraciones disponibles, hasta bajar de <strong>19 mg/dL</strong>.',
      'concentración de control al terminar: el rebote existe, sobre todo con carga digestiva grande o exposición dérmica no descontaminada.'
    ]));
  }

  return R('no', 'Por ahora no se cumple ningún umbral', C_AZUL, detalle.concat([
    'con los datos escritos no hay criterio de hemodiálisis: ni clínico, ni por pH, ni por concentración.',
    'eso no cambia el resto: líquidos, bicarbonato, potasio y carbón si procede.',
    '<strong>la cifra no basta para tranquilizarse</strong>: en una revisión de fatalidades, la mayoría tuvo concentraciones pico menores de 100 mg/dL, el umbral que más se cita.',
    'repetir concentración y gasometría cada 2 a 4 horas: el criterio puede cumplirse más tarde.',
    'avisar a nefrología desde ahora, no cuando ya haga falta la máquina.'
  ]));
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

export const calculators = [
  {
    key: 'dosisSalicilato', title: 'Cuánto salicilato ingirió', accent: C_OCRE,
    subtitle: 'De tabletas o mililitros a mg/kg',
    incompleteMsg: 'Elige el producto y escribe la cantidad y el peso.',
    fields: [
      sel('producto', 'ds-prod', 'Producto', [
        { value: 'asa81', label: 'Aspirina de 81 mg (tabletas)' },
        { value: 'asa325', label: 'Aspirina de 325 mg (tabletas)' },
        { value: 'asa500', label: 'Aspirina de 500 mg (tabletas)' },
        { value: 'gaulteria', label: 'Aceite de gaulteria al 98 % (mL)' },
        { value: 'bismuto', label: 'Subsalicilato de bismuto (mL)' }
      ]),
      n('cantidad', 'ds-cant', 'Cantidad (tabletas o mL)', 'ej. 40', 1, '0.1'),
      n('peso', 'ds-peso', 'Peso (kg)', 'ej. 70', 1, '0.1')
    ],
    compute: v => dosisSalicilato(v),
    format: r => formatear(r, 'Contenido por producto de Palmer y Clegg, N Engl J Med 2020. Umbral de 150 mg/kg y dosis terapéuticas de Sidlak y cols., Cureus 2025. La dosis referida casi siempre es imprecisa y no predice la gravedad.'),
    fragment: r => r.titulo
  },
  {
    key: 'nivelSalicilato', title: 'Concentración: unidades y franja', accent: C_AZUL,
    subtitle: 'Qué significa la cifra que reportó el laboratorio',
    incompleteMsg: 'Escribe la concentración y elige la unidad.',
    fields: [
      n('nivel', 'ns-nivel', 'Concentración reportada', 'ej. 62', 1, '0.01'),
      sel('unidad', 'ns-unidad', 'Unidad', [
        { value: 'mgdl', label: 'mg/dL' },
        { value: 'mgL', label: 'mg/L' },
        { value: 'mmol', label: 'mmol/L' }
      ])
    ],
    compute: v => nivelSalicilato(v),
    format: r => formatear(r, 'Franjas clínicas de Palmer y Clegg, N Engl J Med 2020. Umbral de inicio del bicarbonato y acúfeno de Sidlak y cols., Cureus 2025. Conversión por el peso molecular del salicilato, 138,12.'),
    fragment: r => r.titulo
  },
  {
    key: 'acidoBaseSalicilato', title: 'Ácido-base en salicilatos', accent: C_ROJO,
    subtitle: 'Qué patrón dibuja esta gasometría',
    incompleteMsg: 'Escribe al menos pH, pCO2 y bicarbonato.',
    fields: [
      n('ph', 'ab-ph', 'pH arterial o venoso', 'ej. 7.46', 1, '0.01'),
      n('pco2', 'ab-pco2', 'pCO2 (mmHg)', 'ej. 22', 1, '0.1'),
      n('hco3', 'ab-hco3', 'Bicarbonato (mmol/L)', 'ej. 15', 2, '0.1'),
      { type: 'note', text: 'Para calcular la brecha aniónica' },
      n('sodio', 'ab-na', 'Sodio (mmol/L)', 'ej. 139', 3),
      n('cloro', 'ab-cl', 'Cloro (mmol/L)', 'ej. 103', 3),
      n('albumina', 'ab-alb', 'Albúmina (g/dL)', 'ej. 4', 4, '0.1')
    ],
    compute: v => acidoBaseSalicilato(v),
    format: r => formatear(r, 'Patrones y mecanismos de Palmer y Clegg, N Engl J Med 2020. Interferencia del cloro y umbral de pH para diálisis de Sidlak y cols., Cureus 2025, y de EXTRIP 2015. La compensación de Winter es la fórmula habitual, no específica del salicilato.'),
    fragment: r => r.titulo
  },
  {
    key: 'alcalinizacion', title: 'Alcalinización por peso', accent: C_ROJO,
    subtitle: 'Líquidos, bicarbonato y potasio, con los dos esquemas publicados',
    incompleteMsg: 'Escribe el peso.',
    fields: [
      n('peso', 'al-peso', 'Peso (kg)', 'ej. 70', null, '0.1'),
      chk('hipoglucemia', 'al-glu', 'Hay encefalopatía o delirio (añadir dextrosa)'),
      chk('renal', 'al-renal', 'Lesión renal aguda u oliguria')
    ],
    compute: v => alcalinizacion(v),
    format: r => formatear(r, 'Esquema de la tabla 2 de Palmer y Clegg, N Engl J Med 2020, y de Sidlak y cols., Cureus 2025. Quienes reciben bicarbonato antidotal requieren vigilancia cardiovascular: en una cohorte de urgencias se asoció a prolongación tardía del QT y a eventos adversos, sin que el diseño permita atribuir causalidad.'),
    fragment: r => r.titulo
  },
  {
    key: 'dialisisSalicilato', title: '¿Hemodiálisis?', accent: C_MORADO,
    subtitle: 'Criterios clínicos, pH y concentración',
    incompleteMsg: 'Marca un criterio clínico o escribe la concentración o el pH.',
    fields: [
      chk('estadoMental', 'hd-mental', 'Alteración del estado mental o confusión'),
      chk('hipoxia', 'hd-hipoxia', 'Hipoxia que requiere oxígeno suplementario'),
      chk('sinRespuesta', 'hd-resp', 'No responde al tratamiento estándar'),
      { type: 'note', text: 'Datos de laboratorio' },
      n('nivel', 'hd-nivel', 'Salicilato (mg/dL)', 'ej. 95', 1, '0.1'),
      n('ph', 'hd-ph', 'pH arterial', 'ej. 7.18', 1, '0.01'),
      chk('renal', 'hd-renal', 'Función renal alterada')
    ],
    compute: v => dialisisSalicilato(v),
    format: r => formatear(r, 'Criterios del algoritmo de Palmer y Clegg, N Engl J Med 2020, y de EXTRIP (Juurlink y cols.), Ann Emerg Med 2015, cuyas cifras no coinciden: se muestran las dos. Toda la evidencia de EXTRIP para salicilatos es de calidad muy baja, grado D.'),
    fragment: r => r.titulo
  }
];
