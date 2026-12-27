// topics/alcoholes-toxicos/calculators.js - brechas, fomepizol, etanol antidotal e indicación de hemodiálisis.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Kraut y Mullins 2018, NEJM: fórmula de la osmolaridad estimada (2 x Na + urea/2,8 + glucosa/18),
//       factores osmolales de la tabla 1, umbrales del algoritmo, dosis de fomepizol y factores de conversión.
//   [2] Alrashed 2024, Toxics: dosis de etanol en mg/kg y mg/kg/h con la solución al 10 %, intervalo del
//       fomepizol durante la hemodiálisis, bicarbonato y criterios de interrupción de la diálisis.
//   [3] EXTRIP etilenglicol 2023 y [4] EXTRIP metanol 2015: umbrales por brecha aniónica y por concentración.
// Ninguna de las cuatro primeras es una escala publicada: ordenan en aritmética lo que las fuentes escriben en prosa.
// La quinta reproduce los criterios tal como están publicados, con su discrepancia a la vista.

const C_TEAL = '#2f6b6b';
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

// mOsm/kg de agua que aporta cada 10 mg/dL de alcohol en sangre (tabla 1 del NEJM).
const FACTOR = { metanol: 3.09, etilenglicol: 1.60, isopropanol: 1.66, propilenglicol: 1.31, dietilenglicol: 0.9 };
const NOMBRE = { metanol: 'metanol', etilenglicol: 'etilenglicol', isopropanol: 'isopropanol', propilenglicol: 'propilenglicol', dietilenglicol: 'dietilenglicol' };
// mg/dL a mmol/L.
const AMMOL = { metanol: 0.3121, etilenglicol: 0.1611, isopropanol: 0.1664 };

/* ---------- 1. Brecha osmolal y estimación del alcohol ---------- */

export function brechaOsmolal(v) {
  if (!pos(v.osmMedida) || !pos(v.sodio)) return null;
  const glucosa = num(v.glucosa) ? v.glucosa : 0;
  const urea = num(v.urea) ? v.urea : 0;
  const etanol = num(v.etanol) ? v.etanol : 0;

  const estimada = 2 * v.sodio + urea / 2.8 + glucosa / 18;
  const bruta = v.osmMedida - estimada;
  const aporteEtanol = etanol * 0.217;
  const neta = bruta - aporteEtanol;

  const detalle = [
    `osmolaridad estimada: 2 x ${dec(v.sodio)} + ${dec(urea)}/2,8 + ${dec(glucosa)}/18 = <strong>${dec(estimada)} mOsm/kg</strong>.`,
    `brecha medida: ${dec(v.osmMedida)} menos ${dec(estimada)} = <strong>${dec(bruta)} mOsm/kg</strong>.`
  ];
  if (etanol > 0) detalle.push(`el etanol de ${dec(etanol)} mg/dL aporta ${dec(aporteEtanol)} mOsm/kg: brecha neta <strong>${dec(neta)} mOsm/kg</strong>.`);
  else detalle.push('sin etanol declarado: la brecha neta es la misma. Si hay etanol y no se resta, la brecha parece mayor de lo que es.');

  const tox = v.toxico && FACTOR[v.toxico] ? v.toxico : null;
  if (tox && neta > 0) {
    const mgdl = neta / (FACTOR[tox] / 10);
    const mmol = AMMOL[tox] ? mgdl * AMMOL[tox] : null;
    detalle.push(`si todo lo que sobra fuera ${NOMBRE[tox]}: alrededor de <strong>${dec(mgdl)} mg/dL</strong>${mmol ? ` (${dec(mmol)} mmol/L)` : ''}, usando ${dec(FACTOR[tox], 2)} mOsm/kg por cada 10 mg/dL.`);
  }

  if (neta >= 10) {
    detalle.push('con antecedente de ingesta o sospecha fuerte, una brecha mayor de 10 ya indica bloquear la alcohol deshidrogenasa.');
    detalle.push('la brecha alta no confirma: acidosis láctica, cetoacidosis, enfermedad renal crónica y el síndrome de la célula enferma también la elevan.');
    return R('alta', `Brecha osmolal de ${dec(neta)} mOsm/kg: elevada`, C_ROJO, detalle);
  }
  detalle.push('una brecha dentro del rango normal, de 10 a 20, <strong>no descarta</strong> la intoxicación: si el paciente llega tarde ya metabolizó el alcohol, y una basal baja o negativa esconde el aumento.');
  detalle.push('mirar entonces la brecha aniónica y, si la historia preocupa, vigilar 12 horas con química cada 2 a 4.');
  return R('normal', `Brecha osmolal de ${dec(neta)} mOsm/kg: no concluyente`, C_AMBAR, detalle);
}

/* ---------- 2. Brecha aniónica corregida ---------- */

export function brechaAnionica(v) {
  if (!pos(v.sodio) || !pos(v.cloro) || !pos(v.bicarbonato)) return null;
  const bruta = v.sodio - v.cloro - v.bicarbonato;
  const alb = pos(v.albumina) ? v.albumina : null;
  const corregida = alb ? bruta + 2.5 * (4 - alb) : bruta;
  const lactato = num(v.lactato) ? v.lactato : null;

  const detalle = [
    `brecha aniónica: ${dec(v.sodio)} menos ${dec(v.cloro)} menos ${dec(v.bicarbonato)} = <strong>${dec(bruta)} mmol/L</strong>.`
  ];
  if (alb) detalle.push(`corregida por albúmina de ${dec(alb)} g/dL: ${dec(bruta)} + 2,5 x (4 menos ${dec(alb)}) = <strong>${dec(corregida)} mmol/L</strong>.`);
  else detalle.push('sin albúmina: en el hipoalbuminémico la brecha medida subestima unos 2,5 mmol/L por cada gramo por debajo de 4 g/dL.');
  if (lactato !== null) detalle.push(`con lactato de ${dec(lactato)} mmol/L, la brecha que no explica el lactato es de alrededor de <strong>${dec(corregida - lactato)} mmol/L</strong>. En el etilenglicol, el glicolato falsea el lactato al alza en los analizadores de cabecera.`);

  if (corregida > 27) return R('muy-alta', `Brecha de ${dec(corregida)} mmol/L: criterio de depuración`, C_ROJO, detalle.concat([
    'por encima de 27, EXTRIP <strong>recomienda</strong> depuración extracorpórea en el etilenglicol, equivalente a glicolato mayor de 12 mmol/L.',
    'por encima de 24 mmol/L, EXTRIP considera grave la intoxicación por metanol.',
    'bicarbonato en infusión hasta pH mayor de 7,35, y avisar a nefrología ya.'
  ]));
  if (corregida >= 23) return R('alta', `Brecha de ${dec(corregida)} mmol/L: zona de sugerencia`, C_AMBAR, detalle.concat([
    'entre 23 y 27, EXTRIP <strong>sugiere</strong> depuración en el etilenglicol, equivalente a glicolato de 8 a 12 mmol/L.',
    'en el metanol, el umbral de gravedad son 24 mmol/L.',
    'repetir la gasometría cada 2 a 4 horas: esta brecha sube mientras la enzima trabaje.'
  ]));
  if (corregida >= 12) return R('limite', `Brecha de ${dec(corregida)} mmol/L: elevada, aún no de diálisis`, C_AZUL, detalle.concat([
    'hay ácido formado: bloquear la enzima y tamponar, y repetir la gasometría.',
    'no alcanza los umbrales de depuración por brecha aniónica, que son 24 en metanol y 27 en etilenglicol.'
  ]));
  return R('normal', `Brecha de ${dec(corregida)} mmol/L: normal`, C_VERDE, detalle.concat([
    'una brecha normal <strong>no descarta</strong>: temprano todavía no hay ácido, y la basal del paciente puede variar hasta 10 mmol/L.',
    'mirar la brecha osmolal y vigilar 12 horas desde que el etanol sea indetectable.'
  ]));
}

/* ---------- 3. Fomepizol por peso ---------- */

export function fomepizolDosis(v) {
  if (!pos(v.peso)) return null;
  const p = v.peso;
  const carga = 15 * p;
  const mant = 10 * p;
  const tardia = 15 * p;

  const base = [
    `carga: 15 mg/kg = <strong>${dec(carga)} mg</strong> por vía intravenosa, diluidos y en 30 minutos.`,
    `mantenimiento: 10 mg/kg = <strong>${dec(mant)} mg</strong> cada 12 horas, por cuatro dosis.`,
    `después de 48 horas sube a 15 mg/kg = <strong>${dec(tardia)} mg</strong> cada 12 horas, porque el fomepizol induce su propio metabolismo.`
  ];

  if (v.dialisis) return R('dialisis', `Con hemodiálisis: el intervalo se acorta (${dec(p)} kg)`, C_ROJO, base.concat([
    `durante la sesión, administrar cada <strong>4 horas</strong>: ${dec(mant)} mg si aún va en las primeras cuatro dosis, o ${dec(tardia)} mg si ya pasaron 48 horas.`,
    'otra opción aceptada es reponer una dosis completa inmediatamente al terminar la diálisis.',
    'en diálisis el fomepizol se elimina por cinética de primer orden, con semivida cercana a 3 horas: por eso se repone.',
    'no se combina con etanol: no aporta nada.'
  ]));

  if (v.horas48) return R('tardia', `Más de 48 horas de tratamiento (${dec(p)} kg)`, C_AMBAR, base.concat([
    `la dosis que toca ahora es <strong>${dec(tardia)} mg</strong> cada 12 horas.`,
    'punto final: concentración del alcohol por debajo de 20 mg/dL con pH normal. El NEJM acepta 20 a 30 mg/dL.'
  ]));

  return R('estandar', `Esquema estándar para ${dec(p)} kg`, C_TEAL, base.concat([
    'se indica con metanol o etilenglicol de 20 mg/dL o más, o con historia de ingesta y brecha osmolal mayor de 10, o con sospecha fuerte más dos de estos: pH menor de 7,3, bicarbonato menor de 20 mmol/L, brecha osmolal mayor de 10 y cristales de oxalato en orina.',
    'no requiere medir concentraciones del antídoto y puede darse fuera de la unidad de cuidados intensivos en el paciente estable.',
    'única contraindicación: alergia a los pirazoles. No se recomienda en el embarazo; en pediatría se usa a las mismas dosis por kilo.'
  ]));
}

/* ---------- 4. Etanol como antídoto ---------- */

export function etanolAntidoto(v) {
  if (!pos(v.peso)) return null;
  const p = v.peso;
  const factor = v.dialisis ? 2 : 1;
  // Etanol al 10 % en glucosa al 5 %: 100 mg/mL.
  const boloMg = [600 * p, 800 * p];
  const boloMl = [boloMg[0] / 100, boloMg[1] / 100];
  const mantMg = [66 * p * factor, 154 * p * factor];
  const mantMl = [mantMg[0] / 100, mantMg[1] / 100];

  const detalle = [
    `bolo: 600 a 800 mg/kg = <strong>${dec(boloMg[0])} a ${dec(boloMg[1])} mg</strong>, es decir <strong>${dec(boloMl[0])} a ${dec(boloMl[1])} mL</strong> de la solución al 10 %.`,
    `mantenimiento: ${v.dialisis ? '132 a 308' : '66 a 154'} mg/kg por hora = <strong>${dec(mantMg[0])} a ${dec(mantMg[1])} mg/h</strong>, es decir <strong>${dec(mantMl[0])} a ${dec(mantMl[1])} mL/h</strong>.`,
    'meta: etanolemia alrededor de <strong>100 mg/dL</strong>. Si se conoce el metanol, que el etanol en molaridad sea al menos la cuarta parte de la suya.',
    'medir etanolemia cada 1 a 2 horas y glucosa capilar: la hipoglucemia es el efecto adverso que más daño hace, sobre todo en el niño.'
  ];

  if (v.yaAlcoholizado) detalle.push('si la etanolemia al llegar ya pasaba de 100 mg/dL, <strong>el bolo se omite</strong> y se empieza por el mantenimiento.');
  if (v.dialisis) detalle.unshift('en hemodiálisis el mantenimiento se <strong>dobla</strong>: el etanol se dializa y, al caer su concentración, el metanol vuelve a metabolizarse pese a la diálisis.');
  if (v.sinIV) detalle.push('sin preparado intravenoso de grado farmacéutico, el <strong>etanol oral funciona</strong>, por ejemplo al 20 % diluido; produce gastritis y vómito, pero hay casos resueltos así.');

  const titulo = v.dialisis ? `Etanol durante la diálisis: dosis doblada (${dec(p)} kg)` : `Etanol al 10 % para ${dec(p)} kg`;
  return R(v.dialisis ? 'dialisis' : 'estandar', titulo, C_AMBAR, detalle.concat([
    'exige cuidados intensivos, acceso venoso central para las concentraciones altas y bomba de infusión; la farmacia debe formularlo.',
    'es el antídoto de segunda elección: los eventos adversos fueron de 57 % con etanol frente a 12 % con fomepizol.'
  ]));
}

/* ---------- 5. Indicación de hemodiálisis ---------- */

export function indicacionDialisis(v) {
  if (!v.toxico) return null;
  const graves = [];
  if (v.visual) graves.push('déficit visual nuevo');
  if (v.coma) graves.push('coma o convulsiones');
  if (v.renal) graves.push('lesión renal aguda');
  if (v.acidosisPersistente) graves.push('acidosis que persiste pese a soporte y antídoto');

  const ph = pos(v.ph) ? v.ph : null;
  const conc = pos(v.concentracion) ? v.concentracion : null;
  const ag = pos(v.brechaAnionica) ? v.brechaAnionica : null;
  const razones = [];
  const matices = [];

  if (ph !== null && ph < 7.3) razones.push(`pH de ${dec(ph, 2)}: por debajo de 7,3 el algoritmo del NEJM ya indica dializar${ph <= 7.15 ? ', y con 7,15 o menos EXTRIP lo considera grave' : ''}.`);
  if (ag !== null) {
    if (v.toxico === 'metanol' && ag > 24) razones.push(`brecha aniónica de ${dec(ag)} mmol/L: por encima de 24, EXTRIP considera grave el metanol.`);
    if (v.toxico === 'etilenglicol' && ag > 27) razones.push(`brecha aniónica de ${dec(ag)} mmol/L: por encima de 27, EXTRIP recomienda depurar.`);
    else if (v.toxico === 'etilenglicol' && ag >= 23) razones.push(`brecha aniónica de ${dec(ag)} mmol/L: entre 23 y 27, EXTRIP lo sugiere.`);
  }
  if (conc !== null) {
    if (v.toxico === 'metanol') {
      if (conc > 50) razones.push(`metanol de ${dec(conc)} mg/dL: por encima de 50 mg/dL el NEJM indica diálisis. EXTRIP afina según el bloqueador: 70 mg/dL con fomepizol, 60 con etanol y 50 sin bloqueador.`);
    } else if (v.toxico === 'etilenglicol') {
      if (v.bloqueador && conc > 300) razones.push(`etilenglicol de ${dec(conc)} mg/dL con antídoto puesto: por encima de 300 mg/dL se indica diálisis.`);
      else if (!v.bloqueador && conc > 50) razones.push(`etilenglicol de ${dec(conc)} mg/dL sin bloqueador: por encima de 50 mg/dL se indica diálisis.`);
      else if (v.bloqueador && conc > 50) matices.push(`etilenglicol de ${dec(conc)} mg/dL con antídoto puesto: por debajo de 300 mg/dL y sin daño de órgano, el bloqueo de la enzima puede bastar. EXTRIP sugiere depurar por encima de 310 mg/dL, que son sus 50 mmol/L.`);
    } else if (v.toxico === 'isopropanol' && conc >= 500) {
      razones.push(`isopropanol de ${dec(conc)} mg/dL: con 500 mg/dL o más se indica hemodiálisis.`);
    }
  }

  const final = v.toxico === 'etilenglicol'
    ? 'punto final: brecha aniónica menor de 18 mmol/L o concentración menor de 4 mmol/L, unos 25 mg/dL.'
    : v.toxico === 'metanol'
      ? 'punto final: metanol por debajo de 20 mg/dL con mejoría clínica; si no se puede medir, al menos 8 horas de sesión o brecha osmolal normal en dos muestras separadas una hora, descontado el etanol.'
      : 'punto final: resolución de la acidosis y descenso de la concentración.';

  const comunes = [
    'hemodiálisis intermitente con dializador de superficie grande y membrana de alto flujo; la terapia continua solo si no hay intermitente.',
    '<strong>sin anticoagulación sistémica</strong>: puede favorecer o agravar una hemorragia intracerebral.',
    'ajustar el antídoto durante la sesión: fomepizol cada 4 horas o una dosis al terminar, y la infusión de etanol doblada.',
    final
  ];

  if (v.toxico === 'isopropanol' && graves.length === 0 && razones.length === 0 && !v.hipotension) {
    return R('isopropanol', 'Isopropanol: soporte, y nada de bloqueadores', C_VERDE, [
      'en el isopropanol casi siempre basta el soporte: no produce ácido y el daño es por el alcohol mismo.',
      '<strong>los inhibidores de la alcohol deshidrogenasa están contraindicados</strong>: retrasan la eliminación del isopropanol, que es el que intoxica.',
      'se dializa con 500 mg/dL o más, o si hay hipotensión o acidosis láctica.',
      'concentraciones mayores de 50 mg/dL ya son significativas y por encima de 150 producen coma profundo.'
    ]);
  }

  if (graves.length > 0) return R('si-grave', 'Sí: hay criterio clínico por sí solo', C_ROJO, [
    `presente: ${graves.join(', ')}. Cualquiera de estos indica depuración extracorpórea sin esperar concentraciones.`
  ].concat(razones).concat(comunes));

  if (razones.length > 0) return R('si', 'Sí: se cumple al menos un umbral', C_ROJO, razones.concat(comunes));

  if (v.hipotension) return R('si-hemo', 'Sí: inestabilidad hemodinámica', C_ROJO, [
    'los signos vitales que se deterioran pese a soporte óptimo son indicación por sí mismos.'
  ].concat(comunes));

  return R('no', 'Por ahora no se cumple ningún umbral', C_AZUL, matices.concat([
    'con los datos escritos no hay criterio de diálisis: ni pH, ni concentración, ni brecha aniónica, ni daño de órgano.',
    'eso no cambia el antídoto: el bloqueo de la enzima va igual, y es lo que puede evitar la diálisis.',
    'en el etilenglicol con glicolato de 12 mmol/L o menos, la mortalidad fue de 3,6 % y la depuración no mejoró el desenlace.',
    'repetir pH y brecha aniónica cada 2 a 4 horas: el umbral puede cumplirse más tarde.',
    'avisar a nefrología desde ahora, no cuando ya haga falta la máquina.'
  ]));
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

export const calculators = [
  {
    key: 'brechaOsmolal', title: 'Brecha osmolal y estimación del alcohol', accent: C_AZUL,
    subtitle: 'Mide el alcohol que todavía no se metaboliza',
    incompleteMsg: 'Escribe al menos la osmolalidad medida y el sodio.',
    fields: [
      n('osmMedida', 'bo-osm', 'Osmolalidad medida por crioscopía (mOsm/kg)', 'ej. 340', null, '0.1'),
      n('sodio', 'bo-na', 'Sodio (mmol/L)', 'ej. 140', 1),
      n('glucosa', 'bo-glu', 'Glucosa (mg/dL)', 'ej. 95', 1),
      n('urea', 'bo-bun', 'Urea nitrogenada, BUN (mg/dL)', 'ej. 14', 2),
      n('etanol', 'bo-eto', 'Etanol sérico (mg/dL)', 'ej. 0', 2),
      { type: 'note', text: 'Para estimar la concentración' },
      sel('toxico', 'bo-tox', 'Alcohol sospechado', [
        { value: 'metanol', label: 'Metanol (3,09 mOsm/kg por 10 mg/dL)' },
        { value: 'etilenglicol', label: 'Etilenglicol (1,60)' },
        { value: 'isopropanol', label: 'Isopropanol (1,66)' },
        { value: 'propilenglicol', label: 'Propilenglicol (1,31)' },
        { value: 'dietilenglicol', label: 'Dietilenglicol (0,90)' }
      ])
    ],
    compute: v => brechaOsmolal(v),
    format: r => formatear(r, 'Fórmula y factores osmolales de Kraut y Mullins, N Engl J Med 2018. La osmolalidad debe medirse por descenso crioscópico: el osmómetro de presión de vapor evapora los alcoholes y no los ve.'),
    fragment: r => r.titulo
  },
  {
    key: 'brechaAnionica', title: 'Brecha aniónica corregida', accent: C_ROJO,
    subtitle: 'Mide el ácido ya formado',
    incompleteMsg: 'Escribe sodio, cloro y bicarbonato.',
    fields: [
      n('sodio', 'ba-na', 'Sodio (mmol/L)', 'ej. 140', 1),
      n('cloro', 'ba-cl', 'Cloro (mmol/L)', 'ej. 104', 1),
      n('bicarbonato', 'ba-hco3', 'Bicarbonato (mmol/L)', 'ej. 8', 2),
      n('albumina', 'ba-alb', 'Albúmina (g/dL)', 'ej. 3.2', 2, '0.1'),
      n('lactato', 'ba-lac', 'Lactato (mmol/L)', 'ej. 2.4', null, '0.1')
    ],
    compute: v => brechaAnionica(v),
    format: r => formatear(r, 'Umbrales de EXTRIP: metanol 2015 y etilenglicol 2023. La corrección por albúmina añade 2,5 mmol/L por cada gramo por debajo de 4 g/dL.'),
    fragment: r => r.titulo
  },
  {
    key: 'fomepizolDosis', title: 'Fomepizol: dosis por peso', accent: C_TEAL,
    subtitle: 'Carga, mantenimiento y ajuste en diálisis',
    incompleteMsg: 'Escribe el peso.',
    fields: [
      n('peso', 'fz-peso', 'Peso (kg)', 'ej. 70', null, '0.5'),
      { type: 'note', text: 'Lo que cambia el intervalo' },
      chk('dialisis', 'fz-hd', 'Está recibiendo hemodiálisis'),
      chk('horas48', 'fz-48', 'Lleva más de 48 horas de tratamiento')
    ],
    compute: v => fomepizolDosis(v),
    format: r => formatear(r, 'Esquema de Kraut y Mullins 2018 y Alrashed 2024. Farmacocinética en intoxicados: McMartin y Brent 2022. En pediatría, las mismas dosis por kilo; no se recomienda en el embarazo.'),
    fragment: r => r.titulo
  },
  {
    key: 'etanolAntidoto', title: 'Etanol como antídoto', accent: C_AMBAR,
    subtitle: 'Cuando no hay fomepizol',
    incompleteMsg: 'Escribe el peso.',
    fields: [
      n('peso', 'et-peso', 'Peso (kg)', 'ej. 70', null, '0.5'),
      { type: 'note', text: 'Lo que cambia la dosis' },
      chk('dialisis', 'et-hd', 'Está recibiendo hemodiálisis: el mantenimiento se dobla'),
      chk('yaAlcoholizado', 'et-eto', 'Llegó con etanolemia mayor de 100 mg/dL'),
      chk('sinIV', 'et-iv', 'No hay etanol intravenoso de grado farmacéutico')
    ],
    compute: v => etanolAntidoto(v),
    format: r => formatear(r, 'Dosis de Alrashed y cols., Toxics 2024, con etanol al 10 % en glucosa al 5 %, que son 100 mg/mL. Exige cuidados intensivos y etanolemia seriada.'),
    fragment: r => r.titulo
  },
  {
    key: 'indicacionDialisis', title: 'Indicación de hemodiálisis', accent: C_MORADO,
    subtitle: 'Algoritmo del NEJM y criterios de EXTRIP',
    incompleteMsg: 'Elige el alcohol implicado.',
    fields: [
      sel('toxico', 'hd-tox', 'Alcohol implicado', [
        { value: 'metanol', label: 'Metanol' },
        { value: 'etilenglicol', label: 'Etilenglicol' },
        { value: 'isopropanol', label: 'Isopropanol' }
      ]),
      n('ph', 'hd-ph', 'pH arterial o venoso', 'ej. 7.12', 1, '0.01'),
      n('brechaAnionica', 'hd-ag', 'Brecha aniónica (mmol/L)', 'ej. 26', 1),
      n('concentracion', 'hd-conc', 'Concentración del alcohol (mg/dL)', 'ej. 64', null, '0.1'),
      { type: 'note', text: 'Daño de órgano y contexto' },
      chk('visual', 'hd-vis', 'Déficit visual nuevo'),
      chk('coma', 'hd-coma', 'Coma o convulsiones'),
      chk('renal', 'hd-ren', 'Lesión renal aguda'),
      chk('acidosisPersistente', 'hd-aci', 'La acidosis no corrige pese a soporte y antídoto'),
      chk('hipotension', 'hd-hipo', 'Signos vitales que se deterioran pese a soporte'),
      chk('bloqueador', 'hd-blo', 'Ya se administró fomepizol o etanol')
    ],
    compute: v => indicacionDialisis(v),
    format: r => formatear(r, 'Algoritmo de Kraut y Mullins 2018 junto a EXTRIP metanol 2015 y etilenglicol 2023. Los dos no coinciden en los umbrales de concentración: aquí se muestran ambos en lugar de promediarlos.'),
    fragment: r => r.titulo
  }
];
