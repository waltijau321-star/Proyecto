// topics/incidentaloma-suprarrenal/calculators.js - conducta según la imagen, estudio hormonal y crecimiento de una masa suprarrenal.
// Fuente única: guía europea de incidentaloma 2023, [1] en bibliografia[] de content.js.
//   Imagen: R 2.3 a 2.7, 6.2.1 a 6.2.3 y 6.3.1 a 6.3.5. Hormonas: R 3.2 a 3.10 y 4.7. Crecimiento: R 5.2.
// Ninguna es una escala validada: ordenan las recomendaciones de la guía.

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
const dado = x => x !== null && x !== undefined && x !== '';
const entre = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b;

/* ---------- Conducta según la imagen ---------- */

export function masaSuprarrenal(v) {
  if (!entre(v.tam, 0.1, 40) || !['homogenea', 'heterogenea', 'grasa'].includes(v.aspecto)) return null;
  if (dado(v.hu) && !entre(v.hu, -200, 200)) return null;
  if (dado(v.edad) && !entre(v.edad, 1, 115)) return null;
  const joven = v.embarazo || (dado(v.edad) && v.edad < 40);
  if (v.tam < 1) return R('chica', 'Menor de 1 cm: no se estudia de rutina', C_VERDE, ['Solo se estudia si hay signos de exceso de hormonas.', ...(v.cancer ? ['Con cáncer previo: revisarla en las imágenes de control del tumor.'] : [])]);
  if (v.aspecto === 'grasa') return R('benigna', 'Mielolipoma típico: benigno', C_VERDE, ['La grasa visible confirma un mielolipoma. No necesita más imagen.', 'Valorar cirugía solo si crece y causa síntomas por su tamaño.', 'Dexametasona 1 mg, salvo persona frágil sin datos de Cushing.']);
  if (!dado(v.hu) && !(v.aspecto === 'heterogenea')) return R('falta', 'Falta la densidad sin contraste', C_AMBAR, ['Pedir tomografía sin contraste (resonancia en el embarazo).', 'Mientras no se tenga, medir metanefrinas.']);
  const homo = v.aspecto === 'homogenea', grande = v.tam >= 4;
  if (homo && v.hu <= 10) return R('benigna', 'Benigna por imagen', C_VERDE, [
    `Homogénea, ${v.hu} UH y ${v.tam} cm.`, 'No necesita más imagen, sin importar el tamaño.' + (v.cancer ? ' Vale también con cáncer previo.' : ''),
    'No hace falta medir metanefrinas.', 'Falta la dexametasona, y la aldosterona si hay hipertensión o potasio bajo.',
    ...(joven ? ['Por la edad o el embarazo, la evaluación hormonal es prioritaria. Si es muy joven, puede pedirse una imagen a los 12 meses.'] : [])]);
  const base = ['<strong>Metanefrinas antes de cualquier punción o cirugía.</strong>'];
  if (v.cancer) return R('cancer', 'Indeterminada con cáncer previo', C_ROJO, [...base, 'Hasta 70 % de estas masas son malignas.', 'Si el resultado cambia el tratamiento: PET, y después cirugía o biopsia.', 'Si no lo cambia: vigilar con las imágenes del tumor de origen.', ...(joven ? ['Edad menor de 40 o embarazo: estudio urgente.'] : [])]);
  if (joven) return R('joven', 'Indeterminada en menor de 40 años o embarazo', C_ROJO, [...base, 'Estudio urgente. La guía sugiere extirparla.', 'Si falta imagen: resonancia en el embarazo y en jóvenes.', 'Sin biopsia.']);
  if (grande && (!homo || v.hu > 20)) return R('alto', 'Riesgo alto de cáncer', C_ROJO, [...base, 'Equipo multidisciplinario: en la mayoría se ofrece cirugía sin demora.', 'Antes: tomografía de tórax, PET o ambas.', 'Medir también andrógenos y precursores.', 'Sin biopsia. Si no se opera: repetir imagen en 6 a 12 meses.']);
  if (homo && v.hu <= 20 && !grande) return R('bajo', 'Riesgo bajo', C_AZUL, [...base, 'Más de 90 % son benignas.', 'Si no hay exceso hormonal: otra imagen ahora (PET, resonancia o lavado) o tomografía sin contraste en 12 meses.']);
  return R('intermedio', 'Riesgo intermedio', C_AMBAR, [...base, 'Discutir en equipo.', 'Lo habitual: otra imagen ahora, PET' + (homo ? ', resonancia o lavado.' : '; la resonancia y el lavado no sirven en masas heterogéneas.'), 'Si sigue la duda y no se opera: repetir en 6 a 12 meses.']);
}

/* ---------- Estudio hormonal ---------- */

export function hormonasIncidentaloma(v) {
  if (!['adenoma', 'atipica', 'sintc'].includes(v.imagen)) return null;
  if (dado(v.cortisol) && !entre(v.cortisol, 0, 80)) return null;
  const pedir = [];
  if (v.imagen !== 'adenoma') pedir.push('Metanefrinas libres en plasma, tras 20 minutos acostado, o fraccionadas en orina.');
  if (v.hta || v.potasio) pedir.push('Cociente aldosterona/renina.');
  if (v.androgenos) pedir.push('DHEA-S, androstenediona, 17-hidroxiprogesterona, y testosterona o estradiol. Sospecha de carcinoma: tomografía pronto.');
  if (v.lados === 'ambos') pedir.push('17-hidroxiprogesterona si hay hiperplasia. Cortisol y ACTH de la mañana si son masas infiltrantes o hemorragia.');
  const otros = pedir.length ? pedir.map(p => 'Pedir: ' + p) : ['Sin otros estudios por ahora.'];
  if (!dado(v.cortisol)) {
    if (v.fragil && !v.cushing) return R('fragil', 'Puede omitirse la dexametasona', C_VERDE, ['En la persona frágil sin datos de Cushing, el resultado no cambiaría la conducta.', ...otros]);
    return R('pedir', 'Falta la dexametasona', C_AMBAR, ['Pedir: dexametasona 1 mg a las 11 o 12 de la noche y cortisol a las 8.', ...otros]);
  }
  const t = `Cortisol de ${v.cortisol} µg/dL (corte: 1.8).`;
  if (v.cortisol <= 1.8) return R('normal', 'Sin secreción autónoma de cortisol', C_VERDE, [t, ...(v.cushing ? ['Pero hay signos de Cushing: confirmar con otra prueba.'] : ['No repetir, salvo signos nuevos o si empeoran la presión o la glucosa.']), ...otros]);
  if (v.cushing) return R('cushing', 'Sospecha de Cushing manifiesto', C_ROJO, [t, 'Ya no es secreción leve. Confirmar con otra prueba y medir ACTH.', 'Ver el tema de síndrome de Cushing.', ...otros]);
  const estres = 'Si se opera por cualquier motivo: hidrocortisona en dosis de estrés.';
  if (v.acth === 'nobaja') return R('acth', 'ACTH no baja: buscar otra explicación', C_NARANJA, [t, 'El adenoma puede no ser la causa.', 'Descartar falso positivo (estrógenos, anticonvulsivos, no la tomó) y Cushing dependiente de ACTH.', ...otros]);
  if (v.acth !== 'baja') return R('macsPorConfirmar', 'Probable secreción leve: falta la ACTH', C_AMBAR, [t, 'Repetir la dexametasona y medir ACTH por la mañana.', 'Revisar estrógenos orales y anticonvulsivos.', ...otros, estres]);
  const comun = 'Tratar presión, glucosa, lípidos y hueso. Buscar fractura vertebral.';
  if (v.comorb && v.lados !== 'ambos') return R('macsCirugia', 'Secreción leve de cortisol: hablar de cirugía', C_MORADO, [t, comun, 'Repetir la dexametasona antes de decidir. Discutir en equipo; pesa más en menores de 65 años.', ...otros, estres]);
  return R('macs', 'Secreción leve de cortisol', C_MORADO, [t, comun, v.comorb ? 'En ambos lados: individualizar. No quitar las dos glándulas sin Cushing manifiesto.' : 'Sin enfermedades relevantes: control anual, sin cirugía.', ...otros, estres]);
}

/* ---------- ¿Creció de verdad? ---------- */

export function crecimientoMasa(v) {
  if (!entre(v.antes, 5, 400) || !entre(v.despues, 1, 400) || !entre(v.meses, 0.5, 240)) return null;
  const mm = Math.round((v.despues - v.antes) * 10) / 10, p = (v.despues - v.antes) / v.antes * 100, pct = Math.round(p * 10) / 10;
  const x = { mm, pct }, s = mm > 0 ? '+' : '';
  const d = [`Cambio: ${s}${mm} mm (${s}${pct} %) en ${v.meses} meses.`, 'Límite: más de 20 % y además 5 mm o más.'];
  if (p > 20 && mm >= 5) return R('si', 'Crecimiento significativo', C_ROJO, [...d, 'Se sugiere extirpar. Discutir en equipo.', 'Metanefrinas antes, si no se midieron.'], x);
  if (mm > 0) return R('menor', 'Creció menos del límite', C_AMBAR, [...d, 'Considerar otra imagen en 6 a 12 meses.', 'Comparar las dos imágenes juntas: medir en otro plano puede simular crecimiento.'], x);
  if (v.meses < 6) return R('pronto', 'Sin crecimiento, pero es pronto', C_AMBAR, [...d, 'La guía espera de 6 a 12 meses para dar por estable una masa indeterminada.'], x);
  return R('no', 'Sin crecimiento', C_VERDE, [...d, 'Un cáncer es improbable. No necesita más imagen.'], x);
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, label, type: 'checkbox' });
const sel = (name, id, label, options, vacio = 'Elige') => ({ name, id, label, type: 'select', options: [{ value: '', label: vacio }, ...options.map(([value, l]) => ({ value, label: l }))], required: false });
const n = (name, id, label, placeholder, row, extra = {}) => ({ name, id, label, type: 'number', placeholder, step: 'any', required: false, ...(row ? { row } : {}), ...extra });

export const calculators = [
  {
    key: 'masaSuprarrenal', title: 'Masa suprarrenal: ¿qué hago con esta imagen?', accent: '#6b5a3d',
    subtitle: 'Densidad sin contraste, tamaño y aspecto.',
    incompleteMsg: 'Faltan el tamaño en centímetros o el aspecto, o algún valor está fuera de rango.',
    fields: [
      n('tam', 'inc-tam', 'Tamaño (cm)', 'Ej. 2.6', 'a', { min: 0 }),
      n('hu', 'inc-hu', 'Densidad sin contraste (UH)', 'Ej. 8', 'a'),
      sel('aspecto', 'inc-aspecto', 'Aspecto', [['homogenea', 'Homogénea'], ['heterogenea', 'Heterogénea'], ['grasa', 'Con grasa visible (mielolipoma)']]),
      n('edad', 'inc-edad', 'Edad (años)', 'Opcional', null, { min: 0 }),
      chk('embarazo', 'inc-embarazo', 'Embarazo'),
      chk('cancer', 'inc-cancer', 'Tiene o tuvo cáncer')
    ],
    compute: masaSuprarrenal,
    format: r => formatear(r, 'Guía europea de 2023. La densidad debe medirse sin contraste. Una medida con contraste no sirve.'),
    fragment: r => r.titulo
  },
  {
    key: 'hormonasIncidentaloma', title: '¿Qué hormonas pido y cómo las leo?', accent: '#3d5a73',
    subtitle: 'Lista de estudios y lectura de la dexametasona.',
    incompleteMsg: 'Falta indicar cómo se ve la masa, o el cortisol está fuera de rango.',
    fields: [
      sel('imagen', 'inh-imagen', 'La masa en la tomografía', [['adenoma', 'Homogénea, 10 UH o menos'], ['atipica', 'Más de 10 UH o heterogénea'], ['sintc', 'Sin tomografía sin contraste']]),
      sel('lados', 'inh-lados', 'Localización', [['uno', 'Un lado'], ['ambos', 'Ambos lados']], 'Un lado'),
      n('cortisol', 'inh-cortisol', 'Cortisol tras dexametasona (µg/dL)', 'Si ya lo tienes', null, { min: 0 }),
      sel('acth', 'inh-acth', 'ACTH por la mañana', [['baja', 'Baja o en el límite bajo'], ['nobaja', 'Normal o alta']], 'No medida'),
      chk('hta', 'inh-hta', 'Hipertensión'),
      chk('potasio', 'inh-potasio', 'Potasio bajo sin explicación'),
      chk('comorb', 'inh-comorb', 'Hipertensión, diabetes o fracturas difíciles, progresivas o raras para la edad'),
      chk('cushing', 'inh-cushing', 'Signos de Cushing: moretones, estrías, debilidad'),
      chk('androgenos', 'inh-androgenos', 'Virilización o ginecomastia reciente'),
      chk('fragil', 'inh-fragil', 'Persona frágil, con expectativa de vida corta')
    ],
    compute: hormonasIncidentaloma,
    format: r => formatear(r, 'Guía europea de 2023. Para pasar de nmol/L a µg/dL divide entre 27.6. Un resultado aislado no decide una cirugía.'),
    fragment: r => r.titulo
  },
  {
    key: 'crecimientoMasa', title: '¿Creció de verdad?', accent: '#3f6b52',
    subtitle: 'Para masas indeterminadas en vigilancia.',
    incompleteMsg: 'Faltan los dos diámetros en milímetros o los meses entre estudios.',
    fields: [
      n('antes', 'inm-antes', 'Diámetro mayor antes (mm)', 'Ej. 24', 'a', { min: 0 }),
      n('despues', 'inm-despues', 'Diámetro mayor ahora (mm)', 'Ej. 31', 'a', { min: 0 }),
      n('meses', 'inm-meses', 'Meses entre los estudios', 'Ej. 9', null, { min: 0 })
    ],
    compute: crecimientoMasa,
    format: r => formatear(r, 'Límite acordado por expertos en la guía europea de 2023, sin estudios que lo validen. Las masas claramente benignas no necesitan esta vigilancia.'),
    fragment: r => `${r.titulo}: ${r.mm > 0 ? '+' : ''}${r.mm} mm`
  }
];
