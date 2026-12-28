// topics/intoxicacion-paracetamol/calculators.js - dosis tóxica, centro sin laboratorio, preparación de la acetilcisteína,
// cuándo suspenderla y cuándo llamar al centro de trasplante.
// La calculadora del nomograma (paracetamolNac) se toma de hepatotoxicidad-farmacos: es la misma, no una copia.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   dosisParacetamol: [1] cuadro 1. sinNivel: [1] cuadro 6. prepararNac: [1] cuadro 7; vía oral [2] tabla 9 y [5].
//   suspenderNac: [1] cuadros 3, 5 y 8. alarmaHepatica: [1], criterios para llamar a la unidad de trasplante.
import { calculators as deHepatotoxicidad } from '../hepatotoxicidad-farmacos/calculators.js';

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_TEMA = '#8a4a2e';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;
const cero = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const coma = (x, d = 0) => x.toFixed(d).replace('.', ',');
const dec = x => coma(x, Math.abs(x - Math.round(x)) < 0.05 ? 0 : 1);
const miles = x => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/* ---------- ¿Fue una dosis tóxica? ---------- */
export function dosisParacetamol({ patron, tabletas, mg, peso, sintomas, prolongada } = {}) {
  if (!['unica', 'd24', 'd48', 'mas48'].includes(patron) || !num(tabletas) || !num(mg) || !num(peso)) return null;
  const g = tabletas * mg / 1000, kg = tabletas * mg / peso;
  const cab = `Tomó ${dec(g)} g, que son ${coma(kg)} mg/kg` + (patron === 'mas48' ? ' al día.' : '.');
  const extra = { g, kg };
  if (patron === 'unica') {
    const lp = prolongada ? ['Liberación prolongada: el nomograma no sirve.'] : [];
    if (g > 50 || kg > 1000) return R('extrema', 'Sobredosis muy grande: hablar con toxicología ya', C_ROJO, [cab, 'Más de 50 g o de 1 g/kg.', ...lp, 'Carbón si está despierto. Iniciar la acetilcisteína y doblar la segunda bolsa si se confirma.'], extra);
    if (g >= 30 || kg >= 500) return R('masiva', 'Sobredosis masiva', C_ROJO, [cab, 'Carbón hasta 4 horas después, si está despierto.', ...lp, prolongada ? 'Iniciar la acetilcisteína ya, con la segunda bolsa al doble.' : 'Medir el nivel: si pasa del doble de la línea, la segunda bolsa va al doble.'], extra);
    if (g >= 10 || kg >= 200) return R('toxica', 'Dosis tóxica', C_ROJO, [cab, `Carbón hasta ${prolongada ? 4 : 2} horas después, si está despierto.`, ...lp, prolongada ? 'Iniciar la acetilcisteína ya y dar las 20 horas completas.' : 'Medir el nivel desde las 4 horas. Si el resultado llegará después de las 8, iniciar antes.'], extra);
    return R('baja', 'Dosis menor de la tóxica', C_VERDE, [cab, 'Si fue intencional, medir el nivel de todos modos: la dosis referida falla.', ...(prolongada ? ['Medir dos niveles, con 4 horas de diferencia.'] : []), ...(sintomas ? ['Tiene síntomas: pedir nivel y ALT.'] : [])], extra);
  }
  const limite = patron === 'd24' ? Math.min(10, 0.2 * peso) : patron === 'd48' ? Math.min(12, 0.3 * peso) : Math.min(4, 0.06 * peso);
  const supera = g >= limite - 1e-9;
  if (patron === 'mas48' ? supera && sintomas : supera) return R('repetida', 'Medir paracetamol y ALT', C_ROJO, [cab, `Alcanza el límite para su peso: ${dec(limite)} g${patron === 'mas48' ? ' al día, con síntomas' : ''}.`, 'Nivel mayor de 20 mg/L o ALT mayor de 50 U/L: acetilcisteína.', 'El nomograma no sirve en tomas de varios días.'], extra);
  if (sintomas) return R('sintomas', 'Tiene síntomas: medir paracetamol y ALT', C_AMBAR, [cab, `Está por debajo del límite de ${dec(limite)} g, pero el dolor, la náusea o el vómito obligan a medir.`], extra);
  return R('baja', 'Por debajo del límite', C_VERDE, [cab, `El límite para su peso es de ${dec(limite)} g${patron === 'mas48' ? ' al día' : ''}.`, 'Volver si aparece dolor abdominal, náusea o vómito.', ...(patron === 'mas48' && supera ? ['Llegó a la dosis diaria máxima: revisar todos los productos que toma.'] : [])], extra);
}

/* ---------- Hospital sin nivel de paracetamol ni ALT ---------- */
export function sinNivel({ gramos, peso, horas, sintomas, prolongada } = {}) {
  if (!num(gramos) || !num(peso)) return null;
  const kg = gramos * 1000 / peso, h = cero(horas) ? horas : null;
  const toxica = gramos >= 10 || kg >= 200, masiva = gramos >= 30 || kg >= 500;
  const cab = `Dosis: ${coma(kg)} mg/kg.`;
  const carbon = tope => h === null ? [`Carbón activado, 50 g, si está despierto y pasaron menos de ${tope} horas.`] : h < tope ? ['Carbón activado, 50 g, si está despierto.'] : [];
  if (toxica && (masiva || prolongada)) return R('traslado', 'Iniciar acetilcisteína y trasladar', C_ROJO, [cab, ...carbon(4), 'No esperar el traslado para iniciarla.', masiva ? 'Alto riesgo de daño hepático aun con tratamiento temprano.' : 'La liberación prolongada necesita dos niveles.']);
  if (toxica) {
    if (h === null || h > 8) return R('tarde', 'Iniciar acetilcisteína y trasladar', C_ROJO, [cab, ...carbon(2), h === null ? 'Sin hora clara no se puede asegurar que empezó a tiempo.' : 'Pasaron más de 8 horas: hace falta la ALT.']);
    return R('aqui', 'Iniciar acetilcisteína y completarla aquí', C_AMBAR, [cab, ...carbon(2), 'Dar las 20 horas completas, empezando antes de la hora 8.', 'Si no pudo empezar antes de la hora 8, trasladar.', 'Al terminar, con náusea, vómito o dolor: continuarla y trasladar.', 'Al terminar, sin síntomas: alta con datos de alarma.']);
  }
  if (sintomas) return R('sintomas', 'Iniciar acetilcisteína y trasladar', C_ROJO, [cab, 'La dosis es baja, pero los síntomas obligan a medir ALT y nivel.']);
  return R('alta', 'No necesita acetilcisteína', C_VERDE, [cab, 'Dosis menor de la tóxica y sin síntomas.', ...(prolongada ? ['Liberación prolongada: conviene medir dos niveles donde se pueda.'] : []), 'Volver si aparece dolor abdominal, náusea o vómito.']);
}

/* ---------- Preparar la acetilcisteína ---------- */
export function prepararNac({ peso, esquema, ampolla } = {}) {
  if (!num(peso) || !['normal', 'doble', 'oral'].includes(esquema)) return null;
  if (peso < 40) return R('bajo', 'Menos de 40 kg: calcular con farmacia', C_AMBAR, ['Las bolsas de adulto llevan demasiado líquido y pueden bajar el sodio.', 'La dosis por kilo es la misma, con menos volumen.']);
  const pc = Math.min(110, Math.ceil(peso / 10 - 1e-9) * 10);
  if (esquema === 'oral') return R('oral', `Carga oral: ${miles(140 * peso)} mg`, C_AZUL, ['Son 140 mg/kg.', `Después, ${miles(70 * peso)} mg cada 4 horas (70 mg/kg), por 17 dosis.`, 'Si vomita en la primera hora, repetir esa dosis.', 'Preferir la vía IV en el embarazo, con vómito o con íleo.'], { pc: peso, carga: 140 * peso });
  const c = Number(ampolla);
  if (![100, 200].includes(c)) return null;
  const m1 = 200 * pc, m2 = (esquema === 'doble' ? 200 : 100) * pc, v1 = m1 / c, v2 = m2 / c;
  return R(esquema, `Peso para calcular: ${pc} kg`, C_ROJO, [
    `<strong>Bolsa 1, en 4 horas:</strong> ${miles(m1)} mg = ${miles(v1)} mL de ampolla, en 500 mL. Pasar a ${coma((500 + v1) / 4)} mL/h.`,
    `<strong>Bolsa 2, en 16 horas:</strong> ${miles(m2)} mg = ${miles(v2)} mL de ampolla, en 1000 mL. Pasar a ${coma((1000 + v2) / 16)} mL/h.`,
    'Diluir en glucosa al 5 % o en solución salina al 0,9 %.',
    ...(peso > 110 ? ['Se usa el tope de 110 kg.'] : pc !== peso ? ['El peso se redondea hacia arriba, a la decena.'] : []),
    'Oxímetro las primeras 2 horas. Doble verificación de la dosis.'], { pc, m1, m2, v1, v2 });
}

/* ---------- ¿Puedo suspender la acetilcisteína? ---------- */
export function suspenderNac({ momento, alt, altPrevia, conc, inr, bien, riesgo } = {}) {
  if (!['fin', 'extra', 'repetida'].includes(momento) || !cero(alt)) return null;
  const c = cero(conc) ? conc : null, a = cero(altPrevia) ? altPrevia : null, i = num(inr) ? inr : null;
  const sube = a !== null && alt - a > Math.max(20, 0.1 * a);
  const no = [], falta = [];
  if (momento === 'extra') {
    if (a === null) falta.push('la ALT anterior'); else if (alt >= a) no.push('La ALT todavía no baja.');
    if (i === null) falta.push('el INR'); else if (i >= 2) no.push('INR de 2 o más.');
    if (!bien) no.push('La persona no está bien.');
    if (riesgo) { if (c === null) falta.push('el nivel de paracetamol'); else if (c >= 10) no.push('Paracetamol de 10 mg/L o más.'); }
  } else {
    if (momento === 'repetida' && a !== null && a > 1000) no.push('ALT inicial mayor de 1000 U/L: dar al menos las 20 horas y consultar.');
    if (alt > 50 && a === null) falta.push('la ALT anterior');
    else if (alt > 50 && sube) no.push('ALT mayor de 50 U/L y en ascenso.');
    if (c === null) { if (riesgo || momento === 'repetida') falta.push('el nivel de paracetamol'); }
    else if (momento === 'repetida' ? c >= 10 : c > 10) no.push(`Paracetamol de ${coma(c)} mg/L: aún hay fármaco.`);
    if (i !== null && i >= 2) no.push('INR de 2 o más.');
    if (!bien) no.push('Tiene síntomas: revisar antes de suspender.');
  }
  const ritmo = 'Continuar 100 mg/kg cada 16 horas y repetir los estudios cada 12 horas.';
  if (no.length) return R('seguir', 'No la suspendas todavía', C_ROJO, [...no, ritmo, ...(c !== null && c >= 100 ? ['Nivel de 100 mg/L o más: puede necesitar más dosis. Llamar a toxicología.'] : [])]);
  if (falta.length) return R('falta', 'Falta un dato para decidir', C_AMBAR, [`Falta ${falta.join(' y ')}.`, 'Mientras llega, no la suspendas.']);
  return R('suspender', 'Se puede suspender', C_VERDE, [
    momento === 'extra' ? 'La ALT baja, el INR es menor de 2 y la persona está bien.' : alt > 50 ? 'La ALT está alta, pero estable.' : 'La ALT es de 50 U/L o menos.',
    ...(i !== null && i > 1.1 && i < 2 && momento !== 'extra' ? ['Un INR algo alto puede deberse a la propia acetilcisteína.'] : []),
    'Explicar cuándo volver: dolor abdominal, náusea o vómito.', 'Si fue intencional, valoración de salud mental antes del alta.']);
}

/* ---------- ¿Llamo al centro de trasplante? ---------- */
export const ALARMAS = [
  ['oliguria', 'Orina muy poco'], ['acidosis', 'pH menor de 7,3 que no corrige'], ['presion', 'Sistólica menor de 80 mmHg pese a líquidos'],
  ['glucosa', 'Hipoglucemia'], ['plaquetas', 'Plaquetas muy bajas'], ['mental', 'Confusión o somnolencia sin sedantes']
];
export function alarmaHepatica(v = {}) {
  const inr = num(v.inr) ? v.inr : null, h = num(v.horas) ? v.horas : null, cr = num(v.creatinina) ? v.creatinina : null, l = num(v.lactato) ? v.lactato : null;
  const marcas = ALARMAS.filter(([k]) => v[k]).map(x => x[1]);
  if (inr === null && cr === null && l === null && !marcas.length) return null;
  const m = [];
  if (inr !== null && inr > 4.5) m.push(`INR de ${coma(inr, 1)}: mayor de 4,5`);
  else if (inr !== null && inr > 3 && h !== null && h >= 48) m.push(`INR de ${coma(inr, 1)} a las ${coma(h)} horas: mayor de 3`);
  if (cr !== null && cr > 2.26) m.push('Creatinina mayor de 2,3 mg/dL');
  if (l !== null && l > 3) m.push('Lactato mayor de 3 mmol/L');
  m.push(...marcas);
  if (m.length) return R('llamar', 'Llamar hoy al centro de trasplante', C_ROJO, [...m, 'Basta un criterio.', 'Seguir la acetilcisteína y pasar a terapia intensiva.', 'No dar plasma si no sangra, salvo que el centro lo pida.'], { motivos: m });
  return R('vigilar', 'Sin criterios por ahora', C_AMBAR, [
    ...(inr !== null && inr > 3 ? ['INR mayor de 3 antes de las 48 horas o sin hora clara: comentarlo ya con el centro.'] : []),
    'Repetir INR, creatinina, glucosa, pH y lactato al menos cada 12 horas.', 'Revisar el estado mental en cada visita.', 'Seguir la acetilcisteína.'], { motivos: m });
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', step, label, placeholder, ...(row ? { row } : {}) });
const op = (...a) => ({ ...n(...a), required: false });
const sel = (name, id, label, ops) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...ops.map(([value, l]) => ({ value, label: l }))] });

export const calculators = [
  {
    key: 'dosisParacetamol', title: '¿Fue una dosis tóxica?', accent: C_TEMA,
    subtitle: 'De tabletas a gramos y mg/kg',
    incompleteMsg: 'Elige cómo lo tomó y escribe tabletas, miligramos y peso.',
    fields: [
      sel('patron', 'pc-d-pat', '¿Cómo lo tomó?', [['unica', 'Intencional, o todo de una vez'], ['d24', 'Por dolor o fiebre, en 24 horas'], ['d48', 'Por dolor o fiebre, en 48 horas'], ['mas48', 'Por dolor o fiebre, más de 48 horas']]),
      n('tabletas', 'pc-d-tab', 'Tabletas en total', 'ej. 24', 'a'), n('mg', 'pc-d-mg', 'mg por tableta', 'ej. 500', 'a'), n('peso', 'pc-d-pes', 'Peso (kg)', 'ej. 60', null, '0.1'),
      chk('prolongada', 'pc-d-pro', 'Es de liberación prolongada'), chk('sintomas', 'pc-d-sin', 'Tiene dolor abdominal, náusea o vómito'),
      { type: 'note', text: 'Si fueron más de 48 horas, escribe las tabletas de un solo día.' }
    ],
    compute: v => dosisParacetamol(v),
    format: r => formatear(r, 'Guía de Australia y Nueva Zelanda, 2020. Para adultos. Suma todos los productos que contienen paracetamol.'),
    fragment: r => `Paracetamol, ${dec(r.g)} g (${coma(r.kg)} mg/kg): ${r.titulo.toLowerCase()}`
  },
  ...deHepatotoxicidad.filter(c => c.key === 'paracetamolNac'),
  {
    key: 'sinNivel', title: 'No puedo medir paracetamol', accent: C_AMBAR,
    subtitle: 'Hospital sin nivel ni ALT',
    incompleteMsg: 'Escribe la dosis en gramos y el peso.',
    fields: [
      n('gramos', 'pc-s-g', 'Dosis (g)', 'ej. 12', 'a', '0.1'), n('peso', 'pc-s-pes', 'Peso (kg)', 'ej. 60', 'a', '0.1'), op('horas', 'pc-s-h', 'Horas desde la toma', 'ej. 3', null, '0.5'),
      chk('prolongada', 'pc-s-pro', 'Es de liberación prolongada'), chk('sintomas', 'pc-s-sin', 'Tiene dolor abdominal, náusea o vómito')
    ],
    compute: v => sinNivel(v),
    format: r => formatear(r, 'Guía de Australia y Nueva Zelanda, 2020, cuadro 6. Solo para una toma única en adultos.'),
    fragment: r => `Paracetamol sin laboratorio: ${r.titulo.toLowerCase()}`
  },
  {
    key: 'prepararNac', title: 'Preparar la acetilcisteína', accent: C_ROJO,
    subtitle: 'Miligramos, mililitros y velocidad',
    incompleteMsg: 'Escribe el peso, elige el esquema y la concentración de la ampolla.',
    fields: [
      n('peso', 'pc-p-pes', 'Peso (kg)', 'ej. 64', null, '0.1'),
      sel('esquema', 'pc-p-esq', 'Esquema', [['normal', 'IV, dos bolsas'], ['doble', 'IV, con la segunda bolsa al doble'], ['oral', 'Oral, si no hay vía IV']]),
      sel('ampolla', 'pc-p-amp', 'Concentración de la ampolla (solo IV)', [['200', '200 mg/mL (20 %)'], ['100', '100 mg/mL (10 %)']]),
      { type: 'note', text: 'Lee la concentración en la ampolla que tienes en la mano. Cambia entre marcas.' }
    ],
    compute: v => prepararNac(v),
    format: r => formatear(r, 'Dos bolsas: guía de Australia y Nueva Zelanda, 2020. Oral: guía AASLD 2023. La velocidad supone que la ampolla se suma al volumen de la bolsa.'),
    fragment: r => r.m1 ? `Acetilcisteína IV: ${miles(r.m1)} mg en 4 h y ${miles(r.m2)} mg en 16 h (${r.pc} kg)` : `Acetilcisteína: ${r.titulo.toLowerCase()}`
  },
  {
    key: 'suspenderNac', title: '¿Puedo suspender la acetilcisteína?', accent: C_VERDE,
    subtitle: 'ALT, nivel, INR y cómo está la persona',
    incompleteMsg: 'Elige el momento y escribe la ALT.',
    fields: [
      sel('momento', 'pc-x-mom', '¿En qué momento estás?', [['fin', 'Por terminar las 20 horas'], ['extra', 'Ya lleva más de 20 horas'], ['repetida', 'Toma de varios días, control a las 8 horas']]),
      n('alt', 'pc-x-alt', 'ALT de ahora (U/L)', 'ej. 32', 'a'), op('altPrevia', 'pc-x-pre', 'ALT anterior (U/L)', 'ej. 28', 'a'),
      op('conc', 'pc-x-con', 'Paracetamol (mg/L)', 'ej. 5', 'b'), op('inr', 'pc-x-inr', 'INR', 'ej. 1,2', 'b', '0.1'),
      chk('bien', 'pc-x-bie', 'Se siente bien, sin síntomas'), chk('riesgo', 'pc-x-rie', 'Liberación prolongada, o nivel de más del doble de la línea')
    ],
    compute: v => suspenderNac(v),
    format: r => formatear(r, 'Guía de Australia y Nueva Zelanda, 2020. Un cambio de ALT de hasta 20 U/L o 10 % no cuenta como ascenso.'),
    fragment: r => `Acetilcisteína: ${r.titulo.toLowerCase()}`
  },
  {
    key: 'alarmaHepatica', title: '¿Llamo al centro de trasplante?', accent: C_ROJO,
    subtitle: 'Un solo criterio basta',
    incompleteMsg: 'Escribe un resultado o marca un signo.',
    fields: [
      op('inr', 'pc-t-inr', 'INR', 'ej. 2,8', 'a', '0.1'), op('horas', 'pc-t-h', 'Horas desde la toma', 'ej. 40', 'a'),
      op('creatinina', 'pc-t-cr', 'Creatinina (mg/dL)', 'ej. 1,4', 'b', '0.1'), op('lactato', 'pc-t-lac', 'Lactato (mmol/L)', 'ej. 2', 'b', '0.1'),
      ...ALARMAS.map(([k, t]) => chk(k, 'pc-t-' + k.slice(0, 3), t))
    ],
    compute: v => alarmaHepatica(v),
    format: r => formatear(r, 'Guía de Australia y Nueva Zelanda, 2020. El centro decide si es candidato.'),
    fragment: r => r.titulo + (r.motivos.length ? `: ${r.motivos.join('; ')}` : '')
  }
];

export default { calculators };
