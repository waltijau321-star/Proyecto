// topics/trastornos-hipofisarios/calculators.js - orden del reemplazo y conducta ante un tumor encontrado por casualidad.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Cortisol y estímulo: [1]. T4 libre y TSH: [1] y [2]. Incidentaloma: [4] y el consenso de 2025 leído a través de [6]. Apoplejía: [7].
// Ninguna es una escala validada: ordenan lo que piden las guías.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;

/* ---------- Cortisol y tiroides ---------- */

export const CORTES = { ug: { bajo: 3, alto: 15, pico: 18.1, max: 150 }, nmol: { bajo: 83, alto: 414, pico: 500, max: 4200 } };

function leerCortisol(v) {
  if (v.corticoides) return 'noleer';
  const c = CORTES[v.unidad];
  if (!c || !num(v.cortisol) || v.cortisol > c.max) return null;
  if (v.cortisol < c.bajo) return 'falta';
  if (num(v.pico)) {
    if (v.pico > c.max || v.pico < v.cortisol) return null;
    if (v.pico < c.pico) return 'falta';
    return v.reciente || v.estrogenos ? 'dudoso' : 'bien';
  }
  if (v.cortisol > c.alto) return v.reciente || v.estrogenos ? 'dudoso' : 'bien';
  return 'dudoso';
}
function leerTiroides(v) {
  if (v.t4 === 'nd') return 'nd';
  if (!['baja', 'limite', 'normal'].includes(v.t4)) return null;
  if (v.t4 === 'normal') return 'bien';
  if (!['baja', 'normal', 'poco', 'alta'].includes(v.tsh)) return null;
  if (v.tsh === 'alta') return 'primario';
  return v.t4 === 'baja' ? 'central' : 'leve';
}
export function ejesHipofisis(v) {
  if (v.grave) return R('urgente', 'Hidrocortisona ahora, sin esperar', C_ROJO, ['Tomar la muestra de cortisol y dar 50 a 100 mg IV o IM.', 'Con apoplejía e inestabilidad: 100 a 200 mg IV.', 'Líquidos IV y glucosa si está baja.', 'La levotiroxina espera a que el cortisol esté cubierto.']);
  const c = leerCortisol(v), t = leerTiroides(v);
  if (!c || !t) return null;
  const avisos = [];
  if (c === 'noleer') avisos.push('Repetir al menos 18 a 24 horas después de la última hidrocortisona; más si es otro corticoide. No suspenderlo por cuenta propia.');
  if (c === 'dudoso' && v.estrogenos) avisos.push('Los estrógenos orales suben el cortisol total: puede parecer suficiente sin serlo.');
  if (c === 'dudoso' && v.reciente) avisos.push('Con daño de pocas semanas, el estímulo puede salir normal por error. Cubrir y repetir después.');
  if (c === 'dudoso' && !num(v.pico)) avisos.push('Prueba de estímulo con ACTH: un máximo menor de 18.1 µg/dL (500 nmol/L) confirma la falta.');
  const levo = 'Levotiroxina: 1.2 a 1.6 µg/kg al día; 1.0 a 1.2 en mayores de 60 o con enfermedad cardiaca. ' + (t === 'primario' ? 'Aquí la TSH sí sirve para ajustar.' : 'Ajustar con T4 libre, no con TSH.');
  const levoPrim = 'La TSH está claramente alta: el problema parece de la tiroides, no de la hipófisis.';
  const tir = t === 'central' || t === 'primario';
  if (c === 'falta') {
    const d = ['Hidrocortisona 15 a 20 mg al día en 1 a 3 tomas. Sin fludrocortisona si la causa es la hipófisis.'];
    if (tir) d.push('Después, ' + levo.charAt(0).toLowerCase() + levo.slice(1));
    if (t === 'primario') d.push(levoPrim, 'Las dos glándulas a la vez: pedir ACTH. Si está alta, la falta de cortisol es de la suprarrenal.');
    if (t === 'leve') d.push('T4 libre en el límite: tratar si hay síntomas o si baja 20 % o más.');
    if (t === 'nd') d.push('Falta medir T4 libre con TSH.');
    d.push('Enseñar dosis de enfermedad, tarjeta y equipo inyectable.');
    return R(tir ? 'ambos' : 'cortisol', tir ? 'Primero hidrocortisona, después levotiroxina' : 'Falta cortisol: reemplazar', C_ROJO, d, { c, t });
  }
  if (c === 'dudoso' || c === 'noleer') {
    const d = [...avisos];
    if (tir) d.unshift('Aclarar el cortisol antes de dar levotiroxina. Si no se puede, cubrir con hidrocortisona mientras tanto.');
    if (tir) d.push('Después: ' + levo.charAt(0).toLowerCase() + levo.slice(1));
    if (t === 'primario') d.push(levoPrim);
    if (t === 'leve') d.push('T4 libre en el límite: decidir cuando el cortisol esté aclarado.');
    return R(tir ? 'aclararTir' : 'aclarar', tir ? 'Todavía no iniciar levotiroxina' : 'Cortisol sin aclarar', C_AMBAR, d, { c, t });
  }
  if (t === 'central') return R('tiroides', 'Hipotiroidismo central: ya se puede tratar', C_AZUL, ['Cortisol suficiente.', levo, 'T4 libre a las 6 a 8 semanas. Meta: mitad superior del rango.'], { c, t });
  if (t === 'primario') return R('primario', 'Parece hipotiroidismo primario', C_AZUL, [levoPrim, 'Aquí la TSH sí sirve para ajustar.'], { c, t });
  if (t === 'leve') return R('leve', 'T4 libre en el límite: tratar o vigilar', C_AZUL, ['Tratar si hay síntomas.', 'Si no, repetir. Tratar si baja 20 % o más.', 'Por arriba de 75 años, la guía europea prefiere no tratar las formas leves.'], { c, t });
  if (t === 'nd') return R('faltaT4', 'Cortisol suficiente; falta la tiroides', C_VERDE, ['Pedir T4 libre junto con TSH: la TSH sola no basta.'], { c, t });
  return R('bien', 'Cortisol y tiroides suficientes hoy', C_VERDE, ['Revisar los otros ejes: sexuales, prolactina e IGF-1.', 'Si hay tumor, cirugía o radiación, repetir de forma periódica.'], { c, t });
}

/* ---------- Tumor encontrado por casualidad ---------- */

export function incidentalomaHipofisis(v) {
  if (v.subito) return R('apoplejia', 'Tratar como apoplejía hipofisaria', C_ROJO, ['Muestra de hormonas y sodio.', 'Hidrocortisona 100 a 200 mg IV, sin esperar el resultado, si hay inestabilidad, somnolencia o daño visual grave.', 'Resonancia, neurocirugía, oftalmología y endocrinología hoy.']);
  if (!num(v.mm) || v.mm < 1 || v.mm > 100) return null;
  if (!['lejos', 'cerca', 'toca'].includes(v.quiasma) || !['nd', 'normal', 'prolactina', 'exceso', 'falta'].includes(v.hormonas)) return null;
  const macro = v.mm >= 10, tam = macro ? 'macroadenoma' : 'microadenoma', d = [];
  const horm = v.hormonas === 'nd' ? ['Faltan hormonas: prolactina, IGF-1, cortisol, T4 libre, TSH, FSH, LH y testosterona o estradiol.'] : [];
  if (macro && (v.hormonas === 'nd' || v.hormonas === 'normal')) horm.push('Pedir la prolactina con la muestra diluida si el tumor es grande.');
  if (v.hormonas === 'falta') horm.push('Reemplazar lo que falte: cortisol antes que tiroides.');
  if (v.hormonas === 'prolactina') return R('prolactina', v.visual ? 'Prolactina alta con daño visual: urgente' : 'Prolactina alta: endocrinología primero', v.visual ? C_ROJO : C_AZUL, ['Si es un prolactinoma, se trata con medicamento y no con cirugía de entrada.', 'Por arriba de 250 ng/mL casi siempre lo es. Menor de 100 puede ser compresión del tallo o un fármaco.', ...(v.visual ? ['Valoración de neurocirugía y oftalmología en paralelo.'] : []), 'Descartar embarazo, hipotiroidismo y antipsicóticos.'], { macro });
  if (v.visual) return R('cirugia', 'Enviar a cirugía', C_ROJO, ['Hay daño visual o de los nervios del ojo.', 'Medir prolactina antes de operar: un prolactinoma se trata distinto.', ...horm], { macro });
  if (v.hormonas === 'exceso') return R('exceso', 'Tumor que produce de más: tratar esa enfermedad', C_NARANJA, ['Acromegalia y Cushing: la cirugía suele ser el primer tratamiento.', 'Endocrinología y neurocirugía con experiencia.', ...(v.quiasma !== 'lejos' ? ['Campimetría.'] : [])], { macro });
  if (v.quiasma === 'toca') return R('quiasma', 'Toca el quiasma: campimetría y valorar cirugía', C_NARANJA, ['La guía de 2011 envía a cirugía si toca o comprime el quiasma; el consenso de 2025 se centra en el daño visual.', 'Si no se opera: campimetría a los 6 meses y resonancia más seguida.', ...horm], { macro });
  if (v.crece) d.push('Está creciendo.');
  if (v.hormonas === 'falta') d.push('Causa falta de hormonas.');
  if (v.embarazo && v.quiasma === 'cerca') d.push('Hay plan de embarazo y está cerca del quiasma.');
  if (d.length) return R('considerar', 'Considerar cirugía, en equipo', C_NARANJA, [...d, ...horm, 'No es automática: pesan edad, riesgo y deseo de la persona.'], { macro });
  const seg = macro ? ['Resonancia a los 6 a 12 meses; si está estable, cada 1 a 2 años.', 'Hormonas y campos visuales cada 1 a 2 años.'] : ['Resonancia cada 2 a 3 años; la guía de 2011 pedía la primera al año.', 'Hormonas cada 1 a 2 años según el consenso de 2025.'];
  if (v.quiasma === 'cerca') seg.push('Está a menos de 5 mm del quiasma: acortar los plazos y pedir campimetría.');
  return R(macro ? 'vigilarMacro' : 'vigilarMicro', `Vigilar: ${tam} de ${v.mm} mm`, C_VERDE, [...horm, ...seg, 'Volver antes si hay cefalea súbita, visión distinta o regla ausente.'], { macro });
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options], required: false });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });

export const calculators = [
  {
    key: 'ejesHipofisis', title: 'Hipófisis: qué falta y qué va primero', accent: C_ROJO,
    subtitle: 'Cortisol y tiroides en el adulto',
    incompleteMsg: 'Escribe el cortisol de las 8 a 9 con su unidad y elige la T4 libre. Si está baja o en el límite, elige también la TSH.',
    fields: [
      chk('grave', 'hie-gra', 'Hipotensión, vómito persistente, confusión o glucosa baja'),
      chk('corticoides', 'hie-cor', 'Tomó un corticoide en las últimas 24 horas'),
      n('cortisol', 'hie-ctl', 'Cortisol de las 8 a 9', '9', 'hie1', '0.1'),
      sel('unidad', 'hie-uni', 'Unidad', [{ value: 'ug', label: 'µg/dL' }, { value: 'nmol', label: 'nmol/L' }]),
      n('pico', 'hie-pic', 'Máximo tras ACTH, si se hizo', '16', null, '0.1'),
      chk('estrogenos', 'hie-est', 'Toma estrógenos orales'),
      chk('reciente', 'hie-rec', 'Daño de la hipófisis en las últimas semanas'),
      sel('t4', 'hie-t4', 'T4 libre', [{ value: 'baja', label: 'Baja' }, { value: 'limite', label: 'En el límite bajo' }, { value: 'normal', label: 'Normal' }, { value: 'nd', label: 'No se ha medido' }]),
      sel('tsh', 'hie-tsh', 'TSH', [{ value: 'baja', label: 'Baja' }, { value: 'normal', label: 'Normal' }, { value: 'poco', label: 'Un poco alta (menor de 10)' }, { value: 'alta', label: 'Claramente alta (10 o más)' }])
    ],
    compute: v => ejesHipofisis(v),
    format: r => formatear(r, 'Endocrine Society 2016 y European Thyroid Association 2018. Los cortes de cortisol cambian según el método del laboratorio.'),
    fragment: r => r.titulo
  },
  {
    key: 'incidentalomaHipofisis', title: 'Tumor de hipófisis por casualidad', accent: C_AZUL,
    subtitle: 'Urgencia, cirugía o vigilancia en el adulto',
    incompleteMsg: 'Escribe el tamaño en milímetros y elige la distancia al quiasma y las hormonas.',
    fields: [
      chk('subito', 'hii-sub', 'Cefalea súbita con visión alterada o somnolencia'),
      n('mm', 'hii-mm', 'Diámetro mayor (mm)', '8', null, '0.1'),
      sel('quiasma', 'hii-qui', 'Quiasma óptico', [{ value: 'lejos', label: 'A 5 mm o más' }, { value: 'cerca', label: 'A menos de 5 mm, sin tocarlo' }, { value: 'toca', label: 'Lo toca o lo comprime' }]),
      chk('visual', 'hii-vis', 'Campo visual dañado o visión doble'),
      sel('hormonas', 'hii-hor', 'Hormonas', [{ value: 'nd', label: 'No se han medido' }, { value: 'normal', label: 'Normales' }, { value: 'prolactina', label: 'Prolactina alta' }, { value: 'exceso', label: 'Exceso de otra hormona' }, { value: 'falta', label: 'Falta de una o más' }]),
      chk('crece', 'hii-cre', 'Creció respecto a un estudio previo'),
      chk('embarazo', 'hii-emb', 'Planea un embarazo')
    ],
    compute: v => incidentalomaHipofisis(v),
    format: r => formatear(r, 'Endocrine Society 2011 y resumen publicado del consenso de la Pituitary Society de 2025. Pensada para lesiones sólidas que parecen adenoma.'),
    fragment: r => r.titulo
  }
];
