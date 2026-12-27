// topics/sindromes-poliuricos/calculators.js - tipo de poliuria, lectura de las pruebas de vasopresina y agua que falta en el sodio alto.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Poliuria: volumen y osmolalidad [1] y [2]; solutos al día [8]. Restricción de agua [1], [4] y [5]; copeptina [1] y [7]. Sodio alto [3], [4] y [8].
// Ninguna es una escala validada. El tope de agua de las primeras 24 horas se calcula para no bajar más de 10 mmol/L, el límite de [3].

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_MORADO = '#7a4a63';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const dado = x => x !== null && x !== undefined && x !== '';
const entre = (x, a, b) => num(x) && x >= a && x <= b;

/* ---------- ¿Es poliuria, y de qué tipo? ---------- */

export function poliuriaTipo(v) {
  if (!entre(v.vol, 0.1, 40) || !entre(v.peso, 25, 300)) return null;
  if (dado(v.uosm) && !entre(v.uosm, 20, 1400)) return null;
  if (dado(v.na) && !entre(v.na, 90, 200)) return null;
  if (dado(v.glu) && !entre(v.glu, 10, 2000)) return null;
  const mlkg = v.vol * 1000 / v.peso, si = v.vol >= 3 || mlkg > 40;
  const sol = num(v.uosm) ? v.vol * v.uosm : null;
  const x = { mlkg: Math.round(mlkg), solutos: sol === null ? null : Math.round(sol) };
  const d = [`Orina: ${v.vol} L en 24 horas, ${x.mlkg} mL por kg.`];
  const extra = [];
  if (num(v.glu) && v.glu > 180) extra.push('La glucosa mayor de 180 mg/dL puede explicar la poliuria: controlarla y repetir.');
  if (num(v.na) && v.na > 145) extra.push(`Sodio de ${v.na}: falta agua. Atenderlo hoy. No hacer restricción de agua.`);
  if (num(v.na) && v.na < 135) extra.push(`Sodio de ${v.na}: con orina diluida apoya que bebe de más. No dar desmopresina.`);
  if (!si) return R('no', 'No es poliuria', C_VERDE, [...d, 'Corte: 3 litros al día o más de 40 mL por kg.', 'Si va muchas veces al baño: buscar infección, próstata o vejiga. Si solo es de noche: poliuria nocturna.', ...extra], x);
  if (sol === null) return R('falta', 'Sí es poliuria: falta la osmolalidad', C_AMBAR, [...d, 'Pedir osmolalidad en esa misma orina.', 'También sodio, potasio, calcio, glucosa y creatinina.', ...extra], x);
  d.push(`Solutos en la orina: ${x.solutos} mOsm al día.`);
  if (v.uosm <= 300) {
    if (sol > 1000) d.push('Los solutos también son altos: revisar glucosa, sal y proteína.');
    const hiper = num(v.na) && v.na > 145;
    return R('agua', 'Poliuria de agua', hiper ? C_ROJO : C_AZUL, [...d, hiper ? 'Orina diluida con sodio alto: deficiencia o resistencia a la vasopresina.' : 'Tres causas: deficiencia de vasopresina, resistencia o polidipsia primaria.', hiper ? 'Dar agua y valorar la respuesta a desmopresina con endocrinología.' : 'Calcio y potasio. Después, copeptina basal o restricción de agua.', ...extra], x);
  }
  if (v.uosm >= 800 || sol > 1000) return R('solutos', 'Poliuria por solutos', C_NARANJA, [...d, 'Buscar glucosa, urea, sodio, manitol, diuréticos o iSGLT2.', 'La desmopresina no ayuda.', ...extra], x);
  return R('intermedia', 'Intermedia: no decide sola', C_AMBAR, [...d, ...(sol >= 750 ? ['Los solutos están en la frontera (750 a 1000 mOsm al día).'] : []), 'Puede ser una deficiencia o resistencia parcial, o una diuresis por solutos.', 'Copeptina o restricción de agua en un centro con experiencia.', ...extra], x);
}

/* ---------- Restricción de agua y copeptina ---------- */

function leerRestriccion(antes, desp) {
  if (antes > 800) return ['normal', 'La orina se concentra: descarta la deficiencia', C_VERDE, [`Llegó a ${antes} mOsm/kg.`, 'Revisar otra vez el volumen de 24 horas y pensar en polidipsia primaria.'], null];
  if (!num(desp)) return antes > 600
    ? ['improbable', 'Deficiencia importante poco probable', C_VERDE, [`Orina de ${antes} mOsm/kg tras la restricción (más de 600).`, 'Orienta a polidipsia primaria.'], null]
    : ['falta', 'Falta la respuesta a la desmopresina', C_AMBAR, ['Sin ella no se distingue la hormona del riñón.'], null];
  const p = (desp - antes) / antes * 100, pct = Math.round(p * 10) / 10, t = `Con desmopresina: de ${antes} a ${desp} mOsm/kg (${pct > 0 ? '+' : ''}${pct} %).`;
  if (antes < 300) {
    if (p > 50) return ['deficiencia', 'Deficiencia completa de vasopresina', C_MORADO, [t, 'Resonancia de hipófisis, cortisol y demás hormonas.', 'Desmopresina, con sodio a las 24 y 72 horas.'], pct];
    if (p < 10) return ['resistencia', 'Resistencia a la vasopresina', C_AZUL, [t, 'Revisar litio, calcio y potasio. Ultrasonido renal.'], pct];
    return ['parcial', 'Respuesta parcial: no concluye', C_AMBAR, [t, 'Puede ser resistencia parcial, deficiencia parcial o un riñón «lavado» por beber mucho.', 'Copeptina.'], pct];
  }
  const poco = 'Esta parte de la prueba es poco confiable. Confirmar con copeptina antes de tratar.';
  if (p > 9) return ['deficienciaParcial', 'Sugiere deficiencia parcial, sin confirmarla', C_AMBAR, [t, 'Dos de cada tres con polidipsia primaria también suben más de 10 %.', ...(antes > 600 ? ['La orina pasó de 600 antes del fármaco: una deficiencia importante es poco probable.'] : []), poco], pct];
  return ['polidipsia', 'Sugiere polidipsia primaria', C_AMBAR, [t, poco, 'No dar desmopresina.'], pct];
}

export function pruebaVasopresina(v) {
  const cop = x => entre(x, 0, 500), osm = x => entre(x, 20, 1400);
  if ([v.basal, v.cop].some(x => dado(x) && !cop(x)) || [v.antes, v.despues].some(x => dado(x) && !osm(x)) || (dado(v.na) && !entre(v.na, 90, 200))) return null;
  const rest = num(v.antes) ? leerRestriccion(v.antes, v.despues) : null;
  const pct = rest ? rest[4] : null;
  const otra = rest && rest[0] !== 'falta' ? ['La restricción de agua por sí sola diría: ' + rest[1].charAt(0).toLowerCase() + rest[1].slice(1) + '.'] : [];
  if (num(v.basal) && v.basal >= 21.4) return R('resistencia', 'Resistencia a la vasopresina', C_AZUL, [
    `Copeptina basal de ${v.basal} pmol/L (corte: 21.4). No necesita más pruebas.`, 'Vale si se tomó en reposo, sin restringir agua, sin vómito y sin enfermedad aguda. Un filtrado menor de 50 también la sube.', 'Revisar litio, calcio y potasio. Ultrasonido renal.', ...otra], { pct });
  if (v.prueba === 'salina' || v.prueba === 'arginina') {
    if (!num(v.cop)) return null;
    if (v.prueba === 'salina') {
      if (!num(v.na)) return R('faltaNa', 'Falta el sodio al final de la salina', C_AMBAR, ['La copeptina solo se lee si el sodio pasó de 149 mmol/L.'], { pct });
      if (v.na <= 149) return R('noValida', 'Prueba incompleta', C_AMBAR, [`El sodio llegó a ${v.na}; hace falta pasar de 149 mmol/L.`, 'Con un estímulo corto, una copeptina baja no significa deficiencia.'], { pct });
      return v.cop <= 4.9
        ? R('deficiencia', 'Deficiencia de vasopresina', C_MORADO, [`Copeptina de ${v.cop} pmol/L con sodio de ${v.na} (corte: 4.9).`, 'Resonancia de hipófisis, cortisol y demás hormonas.', 'Desmopresina, con sodio a las 24 y 72 horas.', ...otra], { pct })
        : R('polidipsia', 'Polidipsia primaria', C_VERDE, [`Copeptina de ${v.cop} pmol/L con sodio de ${v.na} (corte: 4.9).`, 'No dar desmopresina. Reducir el agua poco a poco.', ...otra], { pct });
    }
    if (v.cop <= 3.0) return R('deficiencia', 'Apoya deficiencia de vasopresina', C_MORADO, [`Copeptina de ${v.cop} pmol/L a los 60 minutos (3.0 o menos).`, 'Resonancia de hipófisis, cortisol y demás hormonas.', ...otra], { pct });
    if (v.cop > 5.2) return R('polidipsia', 'Apoya polidipsia primaria', C_VERDE, [`Copeptina de ${v.cop} pmol/L a los 60 minutos (más de 5.2).`, 'Si vomitó durante la prueba, este resultado no cuenta.', 'No dar desmopresina.', ...otra], { pct });
    return R('indeterminada', 'Zona gris de la arginina', C_AMBAR, [`Copeptina de ${v.cop} pmol/L: entre 3.0 y 5.2 no decide.`, 'Sigue la prueba con salina al 3 % en un centro con experiencia.', ...otra], { pct });
  }
  const basal = num(v.basal) ? [`Copeptina basal de ${v.basal} pmol/L: no llega a 21.4, el corte de resistencia. No separa deficiencia de polidipsia.`] : [];
  if (rest) return R(rest[0], rest[1], rest[2], [...rest[3], ...basal], { pct });
  if (basal.length) return R('estimular', 'Falta una prueba de estímulo', C_AMBAR, [...basal, 'Seguir con salina al 3 %, arginina o restricción de agua.'], { pct });
  return null;
}

/* ---------- Sodio alto: agua que falta ---------- */

const ACT = { hombre: 0.6, mujer: 0.5, hombreMayor: 0.5, mujerMayor: 0.45 };
const uno = x => (Math.round(x * 10) / 10).toFixed(1);

export function aguaHipernatremia(v) {
  if (!entre(v.na, 100, 210) || !entre(v.peso, 25, 300) || !(v.grupo in ACT) || !['cronica', 'aguda'].includes(v.tiempo)) return null;
  if (dado(v.orina) && !entre(v.orina, 0, 3000)) return null;
  if (v.na <= 145) return R('no', 'No hay hipernatremia', C_VERDE, [`Sodio de ${v.na} mmol/L (corte: más de 145).`, ...(v.na < 135 ? ['Está bajo: esta calculadora no aplica.'] : [])]);
  const agua = v.peso * ACT[v.grupo], deficit = agua * (v.na / 140 - 1);
  const tope10 = agua * (v.na / (v.na - 10) - 1), dia = Math.min(deficit / 2, tope10);
  const horas = Math.ceil((v.na - 140) / 10 * 24);
  const x = { deficit: Math.round(deficit * 10) / 10, dia: Math.round(dia * 10) / 10, horas, tope: deficit / 2 > tope10 };
  const d = [];
  if (v.choque) d.push('<strong>Primero, cristaloide isotónico</strong> hasta recuperar presión y pulso. El agua libre viene después.');
  d.push(`Agua que falta: ${uno(deficit)} L (${uno(agua)} L de agua corporal).`);
  if (v.tiempo === 'cronica') {
    d.push(`Primeras 24 horas: cerca de ${uno(dia)} L, más lo que siga perdiendo.` + (x.tope ? ' Es menos de la mitad del déficit, para no bajar más de 10 mmol/L.' : ''));
    d.push('Bajar hasta 0.5 mmol/L por hora y 10 al día.' + (v.na >= 150 ? ` Llegar a 140 toma al menos ${horas} horas.` : ''));
  } else d.push('Menos de 48 horas: con síntomas se baja más rápido al inicio, en terapia intensiva. Las fuentes no coinciden en el ritmo: decidirlo con nefrología o endocrinología.');
  d.push('Por boca o sonda si se puede. Por vena, glucosado al 5 % con control de glucosa.');
  if (num(v.orina) && v.orina > 0) d.push(`Orina ${v.orina} mL por hora: son ${uno(v.orina * 24 / 1000)} L en 24 horas si no cambia. Si es diluida, casi todo es agua que hay que sumar.`);
  if (v.deficiencia) d.push('Deficiencia de vasopresina con orina abundante y diluida: desmopresina 1 a 2 µg IV o IM. Al frenar la orina, recalcular el suero.');
  d.push('Sodio cada 4 horas y ajustar.');
  return R('alta', v.na >= 160 || v.choque || v.tiempo === 'aguda' ? 'Sodio alto: urgencia' : 'Sodio alto: reponer agua', v.na >= 160 || v.choque || v.tiempo === 'aguda' ? C_ROJO : C_NARANJA, d, x);
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, label, type: 'checkbox' });
const sel = (name, id, label, options, vacio = 'Elige') => ({ name, id, label, type: 'select', options: [{ value: '', label: vacio }, ...options.map(([value, l]) => ({ value, label: l }))], required: false });
const n = (name, id, label, placeholder, row, step = 'any') => ({ name, id, label, type: 'number', placeholder, step, min: 0, required: false, ...(row ? { row } : {}) });

export const calculators = [
  {
    key: 'poliuriaTipo', title: '¿Es poliuria, y de qué tipo?', accent: '#3d6a7a',
    subtitle: 'Con una orina de 24 horas: agua o solutos.',
    incompleteMsg: 'Faltan el volumen de 24 horas (en litros) o el peso, o algún valor está fuera de rango.',
    fields: [
      n('vol', 'poli-vol', 'Orina en 24 horas (litros)', 'Ej. 5.2', 'a'),
      n('peso', 'poli-peso', 'Peso (kg)', 'Ej. 68', 'a'),
      n('uosm', 'poli-uosm', 'Osmolalidad de la orina (mOsm/kg)', 'Ej. 120'),
      n('na', 'poli-na', 'Sodio en sangre (mmol/L)', 'Opcional', 'b'),
      n('glu', 'poli-glu', 'Glucosa (mg/dL)', 'Opcional', 'b')
    ],
    compute: poliuriaTipo,
    format: r => formatear(r, 'Cortes de 2022 a 2025. Algunos autores piden más de 50 mL por kg. Una orina mal juntada cambia todo: confirma que fueron 24 horas completas.'),
    fragment: r => r.titulo
  },
  {
    key: 'pruebaVasopresina', title: 'Restricción de agua y copeptina', accent: '#7a4a63',
    subtitle: 'Llena solo la prueba que tengas.',
    incompleteMsg: 'Falta al menos una prueba: orina tras la restricción, copeptina basal o copeptina estimulada.',
    fields: [
      n('antes', 'avp-antes', 'Orina tras la restricción (mOsm/kg)', 'Ej. 180', 'a'),
      n('despues', 'avp-despues', 'Orina tras la desmopresina (mOsm/kg)', 'Ej. 420', 'a'),
      n('basal', 'avp-basal', 'Copeptina basal (pmol/L)', 'Opcional'),
      sel('prueba', 'avp-prueba', 'Copeptina estimulada', [['salina', 'Con salina al 3 %'], ['arginina', 'Con arginina, a los 60 minutos']], 'No se hizo'),
      n('cop', 'avp-cop', 'Copeptina estimulada (pmol/L)', 'Opcional', 'b'),
      n('na', 'avp-na', 'Sodio al final de la salina (mmol/L)', 'Opcional', 'b')
    ],
    compute: pruebaVasopresina,
    format: r => formatear(r, 'La restricción acierta en 70 a 77 %, la salina en cerca de 95 % y la arginina en 74 %. Los cortes de copeptina dependen del método del laboratorio.'),
    fragment: r => r.titulo
  },
  {
    key: 'aguaHipernatremia', title: 'Sodio alto: agua que falta', accent: '#b5472f',
    subtitle: 'Litros que faltan y cuánto dar el primer día.',
    incompleteMsg: 'Faltan el sodio, el peso, el sexo y edad o el tiempo de evolución.',
    fields: [
      n('na', 'hna-na', 'Sodio (mmol/L)', 'Ej. 158', 'a'),
      n('peso', 'hna-peso', 'Peso (kg)', 'Ej. 70', 'a'),
      sel('grupo', 'hna-grupo', 'Sexo y edad', [['hombre', 'Hombre adulto'], ['mujer', 'Mujer adulta'], ['hombreMayor', 'Hombre mayor'], ['mujerMayor', 'Mujer mayor']]),
      sel('tiempo', 'hna-tiempo', 'Tiempo de evolución', [['cronica', 'Más de 48 horas o no se sabe'], ['aguda', 'Menos de 48 horas, seguro']]),
      n('orina', 'hna-orina', 'Orina por hora (mL)', 'Opcional'),
      chk('choque', 'hna-choque', 'Presión baja o choque'),
      chk('deficiencia', 'hna-deficiencia', 'Tiene deficiencia de vasopresina')
    ],
    compute: aguaHipernatremia,
    format: r => formatear(r, 'La fórmula solo da un punto de partida: no cuenta lo que se sigue perdiendo. Si la glucosa está alta, usa el sodio corregido. Guía británica de 2018 y revisiones de 2023 y 2024.'),
    fragment: r => r.titulo + (r.deficit ? `: faltan ${uno(r.deficit)} L` : '')
  }
];
