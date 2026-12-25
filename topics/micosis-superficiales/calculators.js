// topics/micosis-superficiales/calculators.js - antifúngico oral por sitio, vía en la onicomicosis y sospecha de T. indotineae.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Dosis: cuerpo [1] [2], pie [14], cabeza [3], uñas [5], pitiriasis versicolor [9] [10]. Seguridad: [2] [5] [6]. T. indotineae: [11] [12].
//   No son puntajes validados: ordenan las condiciones que las guías escriben en prosa.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#2e5c7a';

const lista = xs => xs.map(x => '&bull; ' + x.charAt(0).toUpperCase() + x.slice(1)).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle) => ({ clave, titulo, color, detalle });

/* ---------- Antifúngico oral por sitio ---------- */

const SITIOS = {
  cuerpo: { nombre: 'Cuerpo o ingle', terb: '250 mg al día, de 2 a 4 semanas; 4 o más según el consenso de la India', itra: 'de 100 a 200 mg al día, 3 semanas o más', fluco: 'de 150 a 300 mg una vez a la semana; hasta 8 semanas' },
  dificil: { nombre: 'Cuerpo: crónica o tratada con corticoide', terb: '250 mg cada 12 horas, 4 semanas o más', itra: '200 mg al día, 4 semanas o más', fluco: null },
  pie: { nombre: 'Pie', terb: '250 mg al día, 2 semanas', itra: '200 mg cada 12 horas, 1 semana', fluco: '150 mg una vez a la semana, de 2 a 6 semanas' },
  cabeza: { nombre: 'Cabeza', terb: '250 mg al día, de 4 a 6 semanas', itra: 'de 100 a 200 mg al día, 4 semanas', fluco: '150 mg una vez a la semana, de 4 a 8 semanas' },
  unaMano: { nombre: 'Uñas de la mano', terb: '250 mg al día, 6 semanas', itra: '200 mg al día, 6 semanas; o 200 mg cada 12 horas, una semana al mes, de 2 a 3 meses', fluco: 'de 150 a 300 mg una vez a la semana, 6 meses' },
  unaPie: { nombre: 'Uñas del pie', terb: '250 mg al día, 12 semanas', itra: '200 mg al día, 12 semanas; o 200 mg cada 12 horas, una semana al mes, de 3 a 4 meses', fluco: 'de 150 a 300 mg una vez a la semana, 12 meses' },
  versicolor: { nombre: 'Pitiriasis versicolor', terb: null, itra: '200 mg al día, de 5 a 7 días', fluco: '300 mg una vez a la semana, 2 semanas' }
};

export function micosisOral(v) {
  const s = SITIOS[v.sitio];
  if (!s) return null;
  const una = v.sitio === 'unaMano' || v.sitio === 'unaPie';
  const cabeza = v.sitio === 'cabeza', pv = v.sitio === 'versicolor';
  const topico = pv ? 'Ciclopirox o clotrimazol tópicos.' : una ? 'Laca de ciclopirox y desbridamiento.' : 'Antifúngico tópico, 1 o 2 veces al día.';
  if (v.embarazo) return R('embarazo', s.nombre + ': evitar el oral', C_ROJO, cabeza
    ? ['La crema no cura la cabeza: decidir con dermatología y obstetricia.', 'Mientras tanto, champú antifúngico.']
    : [pv || una ? topico : 'Antifúngico tópico, como clotrimazol.', 'Si no basta, dermatología y obstetricia.']);
  if (v.higado) return R('higado', s.nombre + ': evitar el oral si se puede', C_ROJO, [cabeza ? 'Requiere oral: decidir con dermatología y hepatología.' : topico,
    ...(una || cabeza || pv ? [] : ['Si no basta: fluconazol con enzimas hepáticas vigiladas.'])]);

  const renal = num(v.crcl) && v.crcl < 50;
  const itraNo = !!(v.corazon || v.cyp3a4);
  const avisos = [];
  if (una) avisos.push('Solo con hongo confirmado por laboratorio.');
  if (cabeza) avisos.push('Añadir champú antifúngico dos veces por semana.');
  const motivoItra = [...(v.corazon ? ['insuficiencia cardiaca: itraconazol contraindicado'] : []), ...(v.cyp3a4 ? ['interacción por CYP3A4: evitar itraconazol'] : [])];
  const pasoItra = 'Itraconazol después de comer. Enzimas hepáticas antes de empezar.';
  const avisoFluco = 'Fluconazol: revisar interacciones, intervalo QT y función renal.';

  if (pv) {
    return itraNo
      ? R('fluco', 'Pitiriasis versicolor: fluconazol, si el tópico no basta', C_AMBAR, ['Fluconazol ' + s.fluco + '.', ...motivoItra, avisoFluco, 'La terbinafina oral no funciona.'])
      : R('itra', 'Pitiriasis versicolor: itraconazol, si el tópico no basta', C_AMBAR, ['Itraconazol ' + s.itra + '.', 'Alternativa: fluconazol ' + s.fluco + '.', pasoItra, 'La terbinafina oral no funciona.']);
  }
  const terbNo = renal || (una && v.psoriasis);
  const motivoTerb = [...(renal ? [`depuración de ${v.crcl} mL/min: evitar la terbinafina o reducirla a la mitad`] : []), ...(v.psoriasis ? ['la terbinafina puede encender la psoriasis'] : [])];
  if (!terbNo) return R('terb', s.nombre + ': terbinafina', C_VERDE, ['Terbinafina ' + s.terb + '.',
    itraNo || !s.itra ? (s.fluco ? 'Alternativa: fluconazol ' + s.fluco + '.' : 'Si no se puede usar: dermatología.') : 'Alternativa: itraconazol ' + s.itra + '.',
    ...avisos, ...motivoItra, ...motivoTerb, ...(una && v.corazon ? ['en la uña, la laca es la primera opción si hay cardiopatía'] : []),
    ...(v.cyp2d6 ? ['inhibe la CYP2D6: ajustar o vigilar el tricíclico, el antidepresivo o el betabloqueador'] : []),
    'Suspender si hay ictericia, orina oscura o exantema.']);
  if (!itraNo) return R('itra', s.nombre + ': itraconazol', C_AMBAR, ['Itraconazol ' + s.itra + '.', ...motivoTerb, ...(una && renal ? ['en la uña, empezar con laca es preferible si hay enfermedad renal'] : []), pasoItra, ...avisos]);
  return R('dermato', s.nombre + ': decidir con dermatología', C_ROJO, [...motivoTerb, ...motivoItra,
    ...(una ? ['Opción de inicio: ' + topico.charAt(0).toLowerCase() + topico.slice(1)] : cabeza ? [] : ['Mientras tanto, antifúngico tópico.']),
    ...(s.fluco ? ['Fluconazol es posible, con dosis ajustada al riñón e interacciones revisadas.'] : []), ...avisos]);
}

/* ---------- Uña: ¿tópico u oral? ---------- */

export function onicomicosisVia(v) {
  if (!v.confirmada) return null;
  if (v.confirmada === 'no') return R('confirmar', 'Primero, confirmar el hongo', C_AZUL, ['Directo más cultivo del material de debajo de la uña.', 'Si son negativos y la sospecha sigue: histología o prueba molecular.', 'La mitad de las uñas enfermas tienen otra causa.',
    ...(v.proximal ? ['Forma proximal: ofrecer prueba de VIH.'] : [])]);
  const pct = num(v.pct) && v.pct <= 100 ? v.pct : null;
  const razones = [
    ...(v.proximal ? ['forma proximal'] : []), ...(pct !== null && pct > 50 ? [`${pct} % de la uña afectada`] : []), ...(v.matriz ? ['matriz afectada'] : []),
    ...(v.grosor ? ['grosor mayor de 2 mm'] : []), ...(v.tres ? ['3 uñas o más'] : []), ...(v.dermatofitoma ? ['dermatofitoma'] : []), ...(v.fallo ? ['falló el tópico por más de 6 meses'] : [])];
  const vih = v.proximal ? ['Ofrecer prueba de VIH.'] : [];
  if (v.contra) return R('topicoContra', 'Tópico: el oral está contraindicado', C_AMBAR, ['Ciclopirox al 8 % diario o amorolfina al 5 % semanal, de 6 a 12 meses.', 'Desbridar la uña gruesa.', ...(razones.length ? ['Se espera menos respuesta por: ' + razones.join(', ') + '.'] : []), ...vih]);
  if (razones.length) return R('oral', 'Oral, de preferencia con laca', C_NARANJA, ['Por: ' + razones.join(', ') + '.', 'Terbinafina 250 mg al día: 6 semanas en la mano, 12 en el pie.', 'Desbridar y tratar la tiña del pie.', ...vih]);
  if (pct === null && !v.blanca) return R('falta', 'Falta un dato: cuánta uña está afectada', C_AZUL, ['Escribe el porcentaje de la uña más afectada.', 'Con más de 50 % se prefiere el oral.']);
  return R('topico', 'Tópico es suficiente para empezar', C_VERDE, [v.blanca ? 'Blanca superficial: raspar y aplicar la laca.' : `${pct} % de la uña, sin afectar la matriz.`, 'Ciclopirox al 8 % diario o amorolfina al 5 % semanal, de 6 a 12 meses.', 'Si no mejora en 6 meses, pasar al oral.']);
}

/* ---------- Sospecha de T. indotineae ---------- */

export function indotineaeSospecha(v) {
  const riesgo = !!(v.viaje || v.contacto), cuadro = !!(v.extensa || v.corticoide || v.recaida);
  if (!v.falla && !riesgo && !cuadro) return null;
  if ((v.falla && (riesgo || cuadro)) || (riesgo && cuadro)) return R('alta', 'Sospecha: identificar el hongo', C_ROJO, ['Repetir directo y cultivo, y pedir secuenciación o prueba molecular.', 'Dermatología. No repetir la terbinafina a ciegas.', 'Opción habitual: itraconazol de 100 a 200 mg al día, 8 semanas o más, si no hay contraindicación.', 'Lavar ropa a 60 °C y revisar contactos.', 'Valorar a las 2 a 4 semanas.']);
  if (v.falla) return R('media', 'Posible: revisar antes la falla', C_NARANJA, ['¿Es tiña? Repetir el examen directo.', '¿Dosis, tiempo y tomas correctos?', '¿Corticoide, uñas o contactos sin tratar?', 'Si todo estuvo bien: identificación molecular.']);
  return R('baja', 'Sospecha baja: confirmar y tratar con control cercano', C_VERDE, ['Confirmar con examen directo.', ...(v.corticoide ? ['Suspender el corticoide.'] : []), 'Dar el esquema completo.', 'Valorar a las 2 a 4 semanas; si no responde, identificar el hongo.']);
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

export const calculators = [
  {
    key: 'micosisOral', title: 'Tiña y uñas: antifúngico oral', accent: C_VERDE,
    subtitle: 'Fármaco, dosis y duración en el adulto',
    incompleteMsg: 'Elige el sitio.',
    fields: [
      sel('sitio', 'mor-sit', 'Sitio', Object.entries(SITIOS).map(([value, s]) => ({ value, label: s.nombre }))),
      { type: 'note', text: 'Lo que cambia el fármaco' },
      chk('embarazo', 'mor-emb', 'Embarazo o lactancia'),
      chk('higado', 'mor-hig', 'Hepatopatía'),
      chk('corazon', 'mor-cor', 'Insuficiencia cardiaca'),
      chk('cyp3a4', 'mor-3a4', 'Toma un fármaco que no debe unirse a inhibidores de CYP3A4 (algunas estatinas, anticoagulantes, antiarrítmicos)'),
      chk('cyp2d6', 'mor-2d6', 'Toma tricíclico, inhibidor de la recaptura de serotonina o betabloqueador'),
      chk('psoriasis', 'mor-pso', 'Psoriasis'),
      n('crcl', 'mor-crc', 'Depuración de creatinina (mL/min), opcional', 'ej. 80')
    ],
    compute: v => micosisOral(v),
    format: r => formatear(r, 'Adultos en quienes ya se decidió tratar por vía oral. Fuentes: Leung 2020 y 2023, INTACT 2020, guía alemana de tiña de la cabeza 2026 y Nail Society of India 2023 y 2024. Si se deja vacía la depuración, se supone normal.'),
    fragment: r => r.titulo
  },
  {
    key: 'onicomicosisVia', title: 'Onicomicosis: ¿tópico u oral?', accent: C_AZUL,
    subtitle: 'Con la uña más afectada',
    incompleteMsg: 'Indica si el hongo está confirmado.',
    fields: [
      sel('confirmada', 'ovi-con', '¿Hongo confirmado por laboratorio?', [{ value: 'si', label: 'Sí' }, { value: 'no', label: 'No' }]),
      n('pct', 'ovi-pct', 'Uña afectada (%)', 'ej. 40'),
      chk('blanca', 'ovi-bla', 'Forma blanca superficial'),
      chk('proximal', 'ovi-pro', 'Forma proximal, junto a la cutícula'),
      chk('matriz', 'ovi-mat', 'Llega a la matriz'),
      chk('grosor', 'ovi-gro', 'Grosor mayor de 2 mm'),
      chk('tres', 'ovi-tre', '3 uñas o más'),
      chk('dermatofitoma', 'ovi-der', 'Dermatofitoma: banda o mancha amarilla compacta'),
      chk('fallo', 'ovi-fal', 'Falló un tópico por más de 6 meses'),
      chk('contra', 'ovi-ctr', 'Los antifúngicos orales están contraindicados')
    ],
    compute: v => onicomicosisVia(v),
    format: r => formatear(r, 'Nail Society of India 2023. Es un consenso, no una escala validada.'),
    fragment: r => r.titulo
  },
  {
    key: 'indotineaeSospecha', title: 'Tiña rebelde: ¿T. indotineae?', accent: C_ROJO,
    subtitle: 'Cuándo pedir identificación molecular',
    incompleteMsg: 'Marca al menos un dato.',
    fields: [
      chk('falla', 'ind-fal', 'No cedió con terbinafina a dosis y tiempo correctos'),
      chk('extensa', 'ind-ext', 'Extensa o en varios sitios'),
      chk('recaida', 'ind-rec', 'Recae pronto al suspender'),
      chk('corticoide', 'ind-cor', 'Usó crema con corticoide'),
      chk('viaje', 'ind-via', 'Viaje o residencia en el sur de Asia u otra zona con casos'),
      chk('contacto', 'ind-con', 'Conviviente o pareja con lesiones parecidas')
    ],
    compute: v => indotineaeSospecha(v),
    format: r => formatear(r, 'Propuesta canadiense de 2026 y revisión para Latinoamérica de 2026. Es opinión de expertos, no una escala validada. La propuesta canadiense sospecha con un solo dato; aquí se da prioridad a la falla de terbinafina, como en la revisión latinoamericana.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
