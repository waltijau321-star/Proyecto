// topics/miopatias-inflamatorias/calculators.js - Criterios EULAR/ACR 2017 y riesgo de cáncer IMACS 2023.
// Fuentes: [1] Lundberg 2017 (Arthritis Rheumatol), tabla 2 (puntos sin y con biopsia), fórmula de probabilidad
// comprobada en la página renderizada y cortes; [3] Oldroyd 2023 (Nat Rev Rheumatol), recomendaciones 1, 2 y 5 a 18.
//   - miositis2017: suma los puntos de la columna sin biopsia o de la columna con biopsia según se haya hecho.
//     Probabilidad = 1 / (1 + exp(K - puntos)), K = 5,33 sin biopsia y 6,49 con biopsia. La categoría se decide por
//     los cortes de puntos que da el artículo (definida >= 7,5 / 8,7; probable >= 5,5 / 6,7; posible >= 5,3 / 6,5;
//     no miositis por debajo): la fórmula da 54% en 5,5 puntos, y el artículo redondea ese corte a 55%. Sin exantema
//     típico y sin biopsia, avisa de que la clasificación exige biopsia.
//   - cancerMiositis: cuenta factores altos e intermedios de la recomendación 5. Alto: dos o más altos. Moderado:
//     uno alto o dos o más intermedios. Estándar: el resto. Juvenil y cuerpos de inclusión confirmada: sin cribado de
//     rutina (recomendaciones 1 y 2). Los factores bajos no cambian la categoría, por eso no se preguntan.

const C_VINO = '#7a3b4f';
const C_AZUL = '#3d6470';
const C_AMBAR = '#8a6a2e';
const C_ROJO = '#8c3a34';
const C_VERDE = '#3f6b52';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const fmt1 = x => (Math.round(x * 10) / 10).toFixed(1).replace('.', ',');

// [clave, etiqueta, puntos sin biopsia, puntos con biopsia]
export const ITEMS_2017 = [
  ['debBrazos', 'Debilidad simétrica proximal de los brazos', 0.7, 0.7],
  ['debPiernas', 'Debilidad simétrica proximal de las piernas', 0.8, 0.5],
  ['cuello', 'Flexores del cuello más débiles que los extensores', 1.9, 1.6],
  ['proxDist', 'En las piernas, lo proximal más débil que lo distal', 0.9, 1.2],
  ['heliotropo', 'Exantema en heliotropo', 3.1, 3.2],
  ['papulasGottron', 'Pápulas de Gottron', 2.1, 2.7],
  ['signoGottron', 'Signo de Gottron (máculas, no palpables)', 3.3, 3.7],
  ['disfagia', 'Disfagia o dismotilidad esofágica', 0.7, 0.6],
  ['jo1', 'Anti-Jo-1 positivo', 3.9, 3.8],
  ['enzimas', 'Creatina cinasa, LDH, AST o ALT por encima del límite normal', 1.3, 1.4]
];
export const BIOPSIA_2017 = [
  ['endomisial', 'Infiltrado endomisial alrededor de fibras sin invadirlas', 1.7],
  ['perimisial', 'Infiltrado perimisial o perivascular', 1.2],
  ['perifascicular', 'Atrofia perifascicular', 1.9],
  ['vacuolas', 'Vacuolas ribeteadas', 3.1]
];

export function miositis2017(v) {
  if (!v.edad) return null;
  const conBiopsia = v.biopsia === 'si';
  if (v.biopsia !== 'si' && v.biopsia !== 'no') return null;
  const col = conBiopsia ? 3 : 2;
  let puntos = 0;
  if (v.edad === '18a39') puntos += conBiopsia ? 1.5 : 1.3;
  else if (v.edad === '40mas') puntos += conBiopsia ? 2.2 : 2.1;
  for (const it of ITEMS_2017) if (v[it[0]]) puntos += it[col];
  if (conBiopsia) for (const [k, , p] of BIOPSIA_2017) if (v[k]) puntos += p;
  puntos = Math.round(puntos * 10) / 10;
  const K = conBiopsia ? 6.49 : 5.33;
  const prob = 1 / (1 + Math.exp(K - puntos));
  const cortes = conBiopsia ? [8.7, 6.7, 6.5] : [7.5, 5.5, 5.3];
  let cat, color;
  if (puntos >= cortes[0]) { cat = 'Miopatía inflamatoria definida'; color = C_VINO; }
  else if (puntos >= cortes[1]) { cat = 'Miopatía inflamatoria probable'; color = C_VINO; }
  else if (puntos >= cortes[2]) { cat = 'Miopatía inflamatoria posible'; color = C_AMBAR; }
  else { cat = 'No se clasifica como miopatía inflamatoria'; color = C_AZUL; }
  const exantema = !!(v.heliotropo || v.papulasGottron || v.signoGottron);
  const detalle = [`${fmt1(puntos)} puntos ${conBiopsia ? 'con' : 'sin'} biopsia; probabilidad estimada ${Math.round(prob * 100)}%.`];
  detalle.push(`Cortes ${conBiopsia ? 'con' : 'sin'} biopsia: probable ${fmt1(cortes[1])}, definida ${fmt1(cortes[0])}; por debajo de ${fmt1(cortes[2])} se descarta.`);
  if (puntos >= cortes[1] && prob < 0.55) detalle.push('En el corte exacto la fórmula da 54%: el artículo redondea ese punto a 55%.');
  const sinBiopsiaNiExantema = !conBiopsia && !exantema;
  if (sinBiopsiaNiExantema) detalle.push('Sin heliotropo ni Gottron, la clasificación exige biopsia muscular: este resultado no basta.');
  if (v.edad === 'menor18') detalle.push('Inicio antes de los 18 años: la edad no suma puntos.');
  return { puntos, prob, cat, color, conBiopsia, exantema, sinBiopsiaNiExantema, detalle };
}

export const ALTOS_IMACS = [
  ['actividad', 'Actividad alta persistente pese al tratamiento (o recaída)'],
  ['disfagiaGrave', 'Disfagia moderada o grave'],
  ['necrosis', 'Necrosis o úlceras cutáneas']
];

const SUBTIPOS = { dm: 'alto', cadm: 'intermedio', pm: 'intermedio', imnm: 'intermedio', ass: 'bajo', solapamiento: 'bajo' };
const ANTICUERPOS = { tif1g: 'alto', nxp2: 'alto', sae1: 'intermedio', hmgcr: 'intermedio', mi2: 'intermedio', mda5: 'intermedio', srp: 'bajo', jo1: 'bajo', otraSintetasa: 'bajo', asociado: 'bajo', ninguno: null };

const BASICO = 'Básico: historia y exploración completas, hemograma, pruebas hepáticas, VSG, PCR, electroforesis de proteínas con cadenas ligeras libres, orina y radiografía de tórax.';
const AMPLIADO = 'Ampliado: tomografía de cuello, tórax, abdomen y pelvis, CA-125, ecografía pélvica o transvaginal, y citología cervical, mamografía, PSA y sangre oculta en heces si no se hacen ya.';

export function cancerMiositis(v) {
  if (!v.subtipo || !v.anticuerpo) return null;
  if (v.subtipo === 'juvenil' || v.subtipo === 'ibm') {
    return {
      riesgo: 'sin cribado de rutina', altos: 0, intermedios: 0, color: C_VERDE,
      titulo: 'No hace falta cribado de cáncer de rutina',
      detalle: [v.subtipo === 'juvenil' ? 'Miositis juvenil: el cáncer asociado no se busca de rutina.' : 'Miositis por cuerpos de inclusión confirmada: el cáncer asociado no se busca de rutina.', 'Siguen los programas de cribado de la población general por edad y sexo.']
    };
  }
  const nivel = [SUBTIPOS[v.subtipo], ANTICUERPOS[v.anticuerpo]];
  if (v.mayor40) nivel.push('alto');
  for (const [k] of ALTOS_IMACS) if (v[k]) nivel.push('alto');
  if (v.hombre) nivel.push('intermedio');
  const altos = nivel.filter(x => x === 'alto').length;
  const intermedios = nivel.filter(x => x === 'intermedio').length;
  let riesgo, color, plan;
  if (altos >= 2) {
    riesgo = 'alto'; color = C_ROJO;
    plan = ['Al diagnóstico: cribado básico y ampliado.', 'Básico cada año durante 3 años.', 'Si no aparece cáncer: considerar PET-TC con FDG y endoscopia alta y baja.'];
  } else if (altos === 1 || intermedios >= 2) {
    riesgo = 'moderado'; color = C_AMBAR;
    plan = ['Al diagnóstico: cribado básico y ampliado.'];
  } else {
    riesgo = 'estándar'; color = C_AZUL;
    plan = ['Al diagnóstico: cribado básico.'];
  }
  const detalle = [`Factores altos: ${altos}. Factores intermedios: ${intermedios}.`, ...plan];
  const clinicoAlto = ALTOS_IMACS.some(([k]) => v[k]);
  const petUnica = v.subtipo === 'dm' && v.anticuerpo === 'tif1g' && v.mayor40 && clinicoAlto;
  if (petUnica) detalle.push('Dermatomiositis anti-TIF1-gamma de inicio después de los 40 años con otro factor clínico alto: la PET-TC puede considerarse como prueba única.');
  if (v.alarma) detalle.push('Hay síntomas de alarma (pérdida de peso, antecedente familiar, tabaquismo, fiebre o sudores nocturnos): considerar el cribado sea cual sea la categoría.');
  return { riesgo, altos, intermedios, color, petUnica, titulo: `Riesgo ${riesgo} de cáncer asociado`, detalle };
}

export const calculators = [
  {
    key: 'miositis2017', title: 'Criterios EULAR/ACR 2017 de miopatía inflamatoria', accent: C_VINO,
    subtitle: 'Puntos y probabilidad, con o sin biopsia',
    incompleteMsg: 'Elige la edad de inicio y si hay biopsia muscular.',
    fields: [
      { type: 'note', text: 'Úsalos solo si no hay una explicación mejor para los síntomas.' },
      { name: 'edad', id: 'mi-edad', type: 'select', label: 'Edad al primer síntoma', options: [
        { value: '', label: 'Elige' }, { value: 'menor18', label: 'Menos de 18 años' },
        { value: '18a39', label: '18 a 39 años' }, { value: '40mas', label: '40 años o más' }] },
      { name: 'biopsia', id: 'mi-biopsia', type: 'select', label: 'Biopsia muscular', options: [
        { value: '', label: 'Elige' }, { value: 'no', label: 'No hecha' }, { value: 'si', label: 'Hecha' }] },
      { type: 'note', text: 'Debilidad, piel, deglución y laboratorio:' },
      ...ITEMS_2017.map(([k, t]) => ({ name: k, id: 'mi-' + k, type: 'checkbox', label: t })),
      { type: 'note', text: 'Si hay biopsia:' },
      ...BIOPSIA_2017.map(([k, t]) => ({ name: k, id: 'mi-' + k, type: 'checkbox', label: t }))
    ],
    compute: v => miositis2017(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.cat}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('Criterios de clasificación para investigación y ensayos, no de diagnóstico. Con el corte de 55%: sensibilidad 87% y especificidad 82% sin biopsia, 93% y 88% con biopsia. Los hallazgos de biopsia solo suman si se marcó que hay biopsia.');
    },
    fragment: r => `${r.cat} (${fmt1(r.puntos)} puntos)`
  },
  {
    key: 'cancerMiositis', title: 'Riesgo de cáncer en la miositis (IMACS 2023)', accent: C_ROJO,
    subtitle: 'Riesgo estándar, moderado o alto, y qué cribado hacer',
    incompleteMsg: 'Elige la forma de miositis y el anticuerpo.',
    fields: [
      { name: 'subtipo', id: 'cm-subtipo', type: 'select', label: 'Forma de miositis', options: [
        { value: '', label: 'Elige' },
        { value: 'dm', label: 'Dermatomiositis' },
        { value: 'cadm', label: 'Dermatomiositis clínicamente amiopática' },
        { value: 'pm', label: 'Polimiositis' },
        { value: 'imnm', label: 'Miopatía necrotizante inmunomediada' },
        { value: 'ass', label: 'Síndrome antisintetasa' },
        { value: 'solapamiento', label: 'Solapamiento o miositis asociada a conectivopatía' },
        { value: 'ibm', label: 'Miositis por cuerpos de inclusión confirmada' },
        { value: 'juvenil', label: 'Miositis de inicio juvenil' }] },
      { name: 'anticuerpo', id: 'cm-ac', type: 'select', label: 'Anticuerpo', options: [
        { value: '', label: 'Elige' },
        { value: 'tif1g', label: 'Anti-TIF1-gamma' },
        { value: 'nxp2', label: 'Anti-NXP2' },
        { value: 'sae1', label: 'Anti-SAE1' },
        { value: 'hmgcr', label: 'Anti-HMGCR' },
        { value: 'mi2', label: 'Anti-Mi2' },
        { value: 'mda5', label: 'Anti-MDA5' },
        { value: 'srp', label: 'Anti-SRP' },
        { value: 'jo1', label: 'Anti-Jo1' },
        { value: 'otraSintetasa', label: 'Otro antisintetasa' },
        { value: 'asociado', label: 'Solo asociado (PM-Scl, Ku, RNP, Ro, La)' },
        { value: 'ninguno', label: 'Ninguno detectado' }] },
      { name: 'mayor40', id: 'cm-40', type: 'checkbox', label: 'Inicio después de los 40 años' },
      ...ALTOS_IMACS.map(([k, t]) => ({ name: k, id: 'cm-' + k, type: 'checkbox', label: t })),
      { name: 'hombre', id: 'cm-hombre', type: 'checkbox', label: 'Sexo masculino' },
      { name: 'alarma', id: 'cm-alarma', type: 'checkbox', label: 'Pérdida de peso, antecedente familiar de cáncer, tabaquismo, fiebre o sudores nocturnos' }
    ],
    compute: v => cancerMiositis(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota(BASICO + ' ' + AMPLIADO + ' Siempre, además, los programas poblacionales por edad y sexo. Se aplica a quienes se diagnostican en los 3 años siguientes al inicio de los síntomas; la combinación de factores es consenso de expertos.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
