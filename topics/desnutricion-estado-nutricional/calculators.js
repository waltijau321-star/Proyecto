// topics/desnutricion-estado-nutricional/calculators.js - GLIM, pérdida de peso, pantorrilla ajustada y metas de energía y proteína.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   glimDesnutricion: [1] tablas 3 y 4, [2] tablas 2 a 4 (el músculo no gradúa), [3] ingesta comparada con la habitual.
//   perdidaPeso: [6] 5 % en 6 a 12 meses obliga a estudiar; [1] cortes GLIM; [10] criterios de envío.
//   pantorrillaAjustada: [2] tabla 2 y su nota f. metasNutricion: [7] recomendaciones 1, 2 y 29; [8] recomendaciones 6 a 10.
// El riesgo de realimentación y las metas del enfermo grave ya tienen calculadora en `soporte-nutricional-critico`.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_TEMA = '#6b642e';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;
const coma = (x, d) => x.toFixed(d).replace('.', ',');
const adulto = e => num(e) && e >= 18 && e <= 115;
// La talla puede llegar en metros o en centímetros.
const metros = t => t > 3 ? t / 100 : t;
export const imc = (peso, talla) => { const m = metros(talla); return peso / (m * m); };
const medidasOk = v => num(v.peso) && num(v.talla) && v.peso >= 20 && v.peso <= 350 && metros(v.talla) >= 1 && metros(v.talla) <= 2.3;

/* ---------- Pantorrilla ---------- */

export function pantorrillaAjustada(v) {
  if (!num(v.pantorrilla) || !v.sexo || !medidasOk(v)) return null;
  const i = imc(v.peso, v.talla), corte = v.sexo === 'hombre' ? 33 : 32;
  const base = { imc: i };
  if (v.edema) return { ...base, clave: 'edema', titulo: 'Con edema la medida no sirve', color: C_AMBAR, detalle: ['El líquido aumenta la circunferencia y oculta la falta de músculo.', 'Usar otro método o la exploración de sienes, hombros y muslos.'] };
  if (i > 40) return { ...base, clave: 'sin-ajuste', titulo: 'Con índice mayor de 40 no hay ajuste validado', color: C_AMBAR, detalle: [`Índice de masa corporal: ${coma(i, 1)}.`, 'Medir el músculo con absorciometría o bioimpedancia, si es posible.'] };
  const resta = i >= 30 ? 7 : i >= 25 ? 3 : 0, aj = v.pantorrilla - resta, baja = aj < corte;
  return { ...base, clave: baja ? 'baja' : 'normal', ajustada: aj, titulo: baja ? 'Poca masa muscular probable' : 'Pantorrilla dentro de lo esperado', color: baja ? C_ROJO : C_VERDE, detalle: [
    `Índice de masa corporal: ${coma(i, 1)}.` + (resta ? ` Se restan ${resta} cm.` : ' No se ajusta.'),
    `Valor para comparar: ${coma(aj, 1)} cm. Corte: menos de ${corte} cm.`,
    baja ? 'Cumple un dato del cuerpo de GLIM. Falta la causa: ingesta, absorción o inflamación.' : 'No descarta la desnutrición: revisar el peso perdido y el índice.',
    ...(aj < 31 ? ['Menos de 31 cm también hace sospechar sarcopenia: medir la fuerza.'] : [])] };
}

/* ---------- Pérdida de peso ---------- */

export function perdidaPeso(v) {
  if (!num(v.previo) || !num(v.peso) || !num(v.meses)) return null;
  if (v.peso >= v.previo) return { clave: 'sin-perdida', pct: 0, titulo: 'No hay pérdida de peso', color: C_VERDE, detalle: ['Si hay edema o ascitis, el peso puede engañar.', 'Repetir el cribado cada año.'] };
  const kg = v.previo - v.peso, pct = kg / v.previo * 100, m = v.meses;
  const cabe = `Perdió ${coma(kg, 1)} kg: ${coma(pct, 1)} % del peso en ${coma(m, m % 1 ? 1 : 0)} ${m === 1 ? 'mes' : 'meses'}.`;
  const glim = m <= 6 ? pct > 5 : pct > 10, grave = m <= 6 ? pct > 10 : pct > 20;
  const cuerpo = glim ? `Cumple el dato de peso de GLIM, en rango ${grave ? 'grave' : 'moderado'}. Falta comprobar la causa.` : 'Por sí sola no alcanza el corte de GLIM.';
  if (v.buscada) return { clave: 'buscada', pct, titulo: `Pérdida buscada de ${coma(pct, 1)} %`, color: C_AZUL, detalle: [cabe, 'No cuenta para GLIM, porque fue intencional.', 'Asegurar proteína y ejercicio de fuerza. Si pierde más de lo planeado, estudiar.'] };
  const envio = (m <= 1 && pct > 5) || (m <= 6 && pct > 10);
  // 5 % en 6 a 12 meses; si ocurrió antes, con más razón.
  if (pct >= 5 && m <= 12) return { clave: grave ? 'grave' : 'estudiar', pct, titulo: `Pérdida involuntaria de ${coma(pct, 1)} %: buscar la causa`, color: C_ROJO, detalle: [cabe, cuerpo, 'Historia, fármacos, laboratorio completo y radiografía de tórax.', ...(envio ? ['Cumple el criterio de envío de la guía mexicana, si no hay causa aparente.'] : []), 'Alimentar desde hoy, sin esperar el resultado.'] };
  if (glim) return { clave: grave ? 'grave' : 'estudiar', pct, titulo: `Pérdida lenta de ${coma(pct, 1)} %: buscar la causa`, color: C_ROJO, detalle: [cabe, cuerpo, 'Una pérdida lenta también necesita estudio y tratamiento.'] };
  return { clave: 'vigilar', pct, titulo: `Pérdida de ${coma(pct, 1)} %: vigilar`, color: C_AMBAR, detalle: [cabe, cuerpo, 'Preguntar cuánto come y repetir el peso en un mes.'] };
}

/* ---------- GLIM ---------- */

export function glimDesnutricion(v) {
  if (!adulto(v.edad) || !medidasOk(v) || !v.ingesta || !v.inflamacion) return null;
  const i = imc(v.peso, v.talla), viejo = v.edad >= 70;
  const cuerpo = [], grave = [];
  let faltan = 0;
  if (num(v.previo) && num(v.meses)) {
    const pct = (v.previo - v.peso) / v.previo * 100, corto = v.meses <= 6;
    if (!v.buscada && pct > (corto ? 5 : 10)) cuerpo.push(`Perdió ${coma(pct, 1)} % de peso.`);
    if (!v.buscada && pct > (corto ? 10 : 20)) grave.push('por el peso perdido');
  } else faltan++;
  if (i < (viejo ? 22 : 20)) cuerpo.push(`Índice de masa corporal de ${coma(i, 1)} (corte: ${viejo ? 22 : 20}).`);
  if (i < (viejo ? 20 : 18.5)) grave.push('por el índice de masa corporal');
  if (v.musculo === 'bajo') cuerpo.push('Poca masa muscular.');
  if (!v.musculo) faltan++;
  const causa = [];
  if (v.ingesta === 'mitad') causa.push('Comió la mitad o menos en la última semana.');
  if (v.ingesta === 'menos') causa.push('Come menos de lo habitual desde hace más de 2 semanas.');
  if (v.digestivo) causa.push('Síntomas digestivos graves o mala absorción.');
  if (v.inflamacion === 'aguda') causa.push('Inflamación por enfermedad aguda.');
  if (v.inflamacion === 'cronica') causa.push('Inflamación por enfermedad crónica.');
  const r = (clave, titulo, color, detalle) => ({ clave, titulo, color, imc: i, cuerpo: cuerpo.length, causa: causa.length, detalle });
  if (cuerpo.length && causa.length) {
    const g = grave.length > 0;
    return r(g ? 'grave' : 'moderada', g ? 'Desnutrición grave' : 'Desnutrición moderada', g ? C_ROJO : C_AMBAR, [...cuerpo, ...causa,
      g ? `Es grave ${grave.join(' y ')}.` : faltan ? 'La gravedad puede ser mayor: faltan datos por medir.' : 'No alcanza los cortes de gravedad.',
      'Anotar la causa en el diagnóstico y empezar el tratamiento hoy.']);
  }
  if (cuerpo.length) return r('sin-causa', 'Hay un dato del cuerpo, pero no la causa', C_AMBAR, [...cuerpo, 'Volver a preguntar cuánto come y si hay enfermedad activa.', 'Delgadez de siempre con peso estable: puede ser normal.']);
  if (faltan) return r('incompleta', 'No se puede descartar todavía', C_AZUL, [...causa, 'Ningún dato del cuerpo con lo que se midió.', 'Falta medir: ' + [!(num(v.previo) && num(v.meses)) && 'el peso previo con su fecha', !v.musculo && 'la masa muscular'].filter(Boolean).join(' y ') + '.', 'Para descartarla hay que revisar los cinco datos.']);
  if (causa.length) return r('riesgo', 'No cumple, pero está en riesgo', C_AMBAR, [...causa, 'Corregir la causa ahora y pesar en un mes.']);
  return r('no', 'No cumple criterios de desnutrición', C_VERDE, ['Se revisaron los cinco datos.', 'Repetir el cribado cada año, o antes si enferma.']);
}

/* ---------- Metas ---------- */

export function metasNutricion(v) {
  if (!adulto(v.edad) || !medidasOk(v) || !v.lugar) return null;
  const p = v.peso, i = imc(p, v.talla), hosp = v.lugar === 'hospital', muyBajo = i < 18.5;
  const k = n => Math.round(n * p / 10) * 10, g = n => Math.round(n * p);
  const kcalkg = muyBajo ? 30 : hosp ? 27 : 30;
  const renal = !!v.renal;
  const prot = renal ? [0.8, 0.8] : hosp ? [1.2, 1.5] : [1, 1.5];
  const d = [`Energía: cerca de ${k(kcalkg)} kcal al día (${kcalkg} kcal/kg).`,
    `Proteína: ${prot[0] === prot[1] ? g(prot[0]) : g(prot[0]) + ' a ' + g(prot[1])} g al día (${coma(prot[0], 1)}${prot[0] === prot[1] ? '' : ' a ' + coma(prot[1], 1)} g/kg).`];
  if (renal) d.push('Filtrado menor de 30 sin diálisis: proteína baja. Con diálisis esta cifra no aplica.');
  if (hosp) d.push(`Mínimo aceptable: 75 %, es decir, ${Math.round(k(kcalkg) * 0.75 / 10) * 10} kcal.`);
  if (muyBajo) d.push('Peso muy bajo: subir despacio, con electrolitos y tiamina, por el riesgo de realimentación.');
  if (i >= 30) d.push('Con obesidad, el peso actual exagera las metas: ajustar con nutriología.');
  if (v.edema) d.push('Hay edema: usar el peso seco.');
  if (v.edad < 65) d.push('Las guías de origen son de adultos mayores o de hospitalizados: tomarlo como orientación.');
  d.push('Si la comida no alcanza: suplemento con 400 kcal y 30 g de proteína al día, al menos un mes.' + (renal ? ' Con este filtrado, elegirlo con nutriología.' : ''));
  return { clave: renal ? 'renal' : muyBajo ? 'bajo' : hosp ? 'hospital' : 'casa', titulo: `Meta: ${k(kcalkg)} kcal y ${prot[0] === prot[1] ? g(prot[0]) : g(prot[0]) + ' a ' + g(prot[1])} g de proteína`, color: muyBajo || renal ? C_AMBAR : C_VERDE, kcal: k(kcalkg), prot: prot.map(g), detalle: d };
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row, step = '0.1') => ({ name, id, type: 'number', step, label, placeholder, row });
// El motor exige todo campo numérico que no diga required: false.
const op = (...a) => ({ ...n(...a), required: false });
const sel = (name, id, label, options, row) => ({ name, id, type: 'select', label, row, options: [{ value: '', label: 'Elige' }, ...options] });
const SEXO = [{ value: 'mujer', label: 'Mujer' }, { value: 'hombre', label: 'Hombre' }];

export const calculators = [
  {
    key: 'glimDesnutricion', title: 'Criterios GLIM: diagnóstico y gravedad', accent: C_TEMA,
    subtitle: 'Un dato del cuerpo más una causa',
    incompleteMsg: 'Escribe edad, peso y talla, y elige ingesta e inflamación.',
    fields: [
      n('edad', 'gl-edad', 'Edad (años)', 'ej. 72', 'a', '1'), n('talla', 'gl-talla', 'Talla (cm)', 'ej. 162', 'a', '1'),
      n('peso', 'gl-peso', 'Peso actual (kg)', 'ej. 54'),
      op('previo', 'gl-previo', 'Peso anterior (kg)', 'ej. 61', 'b'), op('meses', 'gl-meses', 'Hace cuántos meses', 'ej. 5', 'b'),
      chk('buscada', 'gl-busc', 'La pérdida de peso fue intencional'),
      { ...sel('musculo', 'gl-mus', 'Masa muscular (pantorrilla, exploración o equipo)', [{ value: 'normal', label: 'Normal' }, { value: 'bajo', label: 'Baja' }]), required: false },
      sel('ingesta', 'gl-ing', 'Cuánto come', [{ value: 'normal', label: 'Lo habitual' }, { value: 'mitad', label: 'La mitad o menos en la última semana' }, { value: 'menos', label: 'Menos de lo habitual por más de 2 semanas' }]),
      sel('inflamacion', 'gl-inf', 'Enfermedad que inflama', [{ value: 'no', label: 'No' }, { value: 'aguda', label: 'Aguda: sepsis, neumonía, trauma, brote' }, { value: 'cronica', label: 'Crónica: cáncer, corazón, riñón, EPOC' }]),
      chk('digestivo', 'gl-dig', 'Vómito, diarrea o disfagia graves, o mala absorción')
    ],
    compute: v => glimDesnutricion(v),
    format: r => formatear(r, 'GLIM 2019, 2025 y 2026. Se aplica después de un cribado positivo. Con edema o ascitis, el peso y el índice engañan. En población asiática los cortes son menores.'),
    fragment: r => r.titulo
  },
  {
    key: 'perdidaPeso', title: 'Pérdida de peso: porcentaje y qué hacer', accent: '#8c5a2e',
    subtitle: 'Con el peso habitual y el actual',
    incompleteMsg: 'Escribe los dos pesos y el tiempo en meses.',
    fields: [
      n('previo', 'pp-previo', 'Peso habitual (kg)', 'ej. 70', 'a'), n('peso', 'pp-peso', 'Peso actual (kg)', 'ej. 64', 'a'),
      n('meses', 'pp-meses', 'En cuántos meses', 'ej. 6', undefined, '0.5'),
      chk('buscada', 'pp-busc', 'La buscó, con dieta, ejercicio o fármacos')
    ],
    compute: v => perdidaPeso(v),
    format: r => formatear(r, 'Gaddey 2021, GLIM 2019 y guía IMSS-095. El edema y la ascitis ocultan la pérdida.'),
    fragment: r => r.titulo
  },
  {
    key: 'pantorrillaAjustada', title: 'Pantorrilla ajustada por peso', accent: '#7a5a2e',
    subtitle: 'Músculo con una cinta métrica',
    incompleteMsg: 'Elige el sexo y escribe pantorrilla, peso y talla.',
    fields: [
      sel('sexo', 'pj-sexo', 'Sexo', SEXO, 'a'), n('pantorrilla', 'pj-pan', 'Pantorrilla (cm)', 'ej. 34', 'a'),
      n('peso', 'pj-peso', 'Peso (kg)', 'ej. 78', 'b'), n('talla', 'pj-talla', 'Talla (cm)', 'ej. 160', 'b', '1'),
      chk('edema', 'pj-ede', 'Tiene edema en las piernas')
    ],
    compute: v => pantorrillaAjustada(v),
    format: r => formatear(r, 'GLIM 2025: cortes por consenso, que pueden cambiar. Medir en la parte más ancha, sin apretar la cinta.'),
    fragment: r => r.titulo
  },
  {
    key: 'metasNutricion', title: 'Metas de energía y proteína', accent: '#3f6b52',
    subtitle: 'En casa o en hospitalización general',
    incompleteMsg: 'Escribe edad, peso y talla, y elige dónde está.',
    fields: [
      n('edad', 'mn-edad', 'Edad (años)', 'ej. 74', 'a', '1'), sel('lugar', 'mn-lug', 'Dónde está', [{ value: 'casa', label: 'En casa, estable' }, { value: 'hospital', label: 'Hospitalización general' }], 'a'),
      n('peso', 'mn-peso', 'Peso (kg)', 'ej. 58', 'b'), n('talla', 'mn-talla', 'Talla (cm)', 'ej. 160', 'b', '1'),
      chk('renal', 'mn-ren', 'Filtrado menor de 30, sin diálisis'), chk('edema', 'mn-ede', 'Tiene edema o ascitis')
    ],
    compute: v => metasNutricion(v),
    format: r => formatear(r, 'ESPEN geriatría 2022 y ESPEN polimórbido 2024. Es un punto de partida: corregir con el peso de cada mes. No usar en terapia intensiva.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
