// topics/neoplasia-endocrina-multiple/calculators.js - vigilancia de NEM1, variante de RET, ayuno en hipoglucemia y gastrina.
// Fuentes, con los números de bibliografia[] en content.js: [1] Brandi 2025 (tabla 3 y recomendaciones 21 a 47), [2] AACE 2025 (mama e hipófisis),
//   [3] Raue 2018 (calcitonina de 30), [4] Li 2020 (tabla 1, categorías ATA 2015), [6] Magi 2023 (cortes del ayuno) y [7] Jensen 2025 (gastrina, pH y secretina).
// Ninguna es una escala validada: ordenan las recomendaciones.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_MORADO = '#6a4f63';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const dado = x => x !== null && x !== undefined && x !== '';
const entre = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b;

/* ---------- Vigilancia en NEM1 ---------- */

export function vigilanciaNEM1(v) {
  if (!entre(v.edad, 0, 110)) return null;
  if (dado(v.tumor) && !entre(v.tumor, 0.1, 30)) return null;
  const e = v.edad, adulto = e >= 19, d = [], ya = [];
  if (v.hipo) ya.push('<strong>Ahora:</strong> glucosa, insulina y péptido C durante el síntoma. Valorar ayuno supervisado.');
  if (v.ulcera) ya.push('<strong>Ahora:</strong> endoscopia y gastrina en ayuno, sin suspender el inhibidor de la bomba por cuenta propia.');
  if (dado(v.tumor)) {
    if (v.tumor > 2 || v.crece) ya.push(`<strong>Tumor de páncreas de ${v.tumor} cm${v.crece ? ' en crecimiento' : ''}:</strong> valorar cirugía en junta. PET con análogo de somatostatina antes.`);
    else ya.push(`<strong>Tumor de páncreas de ${v.tumor} cm:</strong> si no produce hormona, repetir imagen a los 6 a 12 meses y otra vez 12 meses después. Si crece menos de 1 mm al año, cada 1 a 2 años.`);
  }
  if (e < 5) d.push('Todavía sin estudios de rutina. Primera consulta con endocrinología pediátrica hacia los 5 años.');
  else d.push('Cada año: preguntar por hipoglucemia y explorar' + (adulto ? '.' : ' crecimiento y pubertad.'));
  if (e >= 5 && e < 10) d.push('Los análisis pueden empezar a los 10 años.');
  if (e >= 10) d.push(adulto ? 'Calcio, prolactina e IGF-1: cada año.' : 'Calcio, prolactina e IGF-1: cada 1 a 3 años.');
  if (adulto) d.push('Gastrina en ayuno: cada año.');
  if (e >= 10 && !dado(v.tumor)) d.push(`Resonancia de abdomen: ${e < 15 ? 'la primera entre los 10 y 15 años, luego ' : ''}cada 2 a 3 años.`);
  if (e >= 15 && e < 75) d.push('Resonancia de hipófisis: cada 3 a 5 años' + (adulto ? '.' : ', si se decide con la familia.'));
  if (e >= 75) d.push('Resonancia de hipófisis: puede terminar si siempre fue normal. Los análisis siguen.');
  if (e >= 20) d.push(`Tomografía de tórax: ${e < 25 ? 'la primera entre los 20 y 25 años, luego ' : ''}cada 3 a 5 años.`);
  if (v.mujer && e >= 40) d.push('Mastografía: cada año desde los 40, según el consenso AACE.');
  const x = { ya: ya.length };
  if (ya.length) return R('atender', 'Hay algo que atender antes de la rutina', C_NARANJA, [...ya, ...d], x);
  if (e < 5) return R('esperar', 'Aún no toca vigilancia con estudios', C_VERDE, d, x);
  if (e < 10) return R('clinica', 'Vigilancia clínica', C_VERDE, d, x);
  return R(adulto ? 'adulto' : 'menor', adulto ? 'Vigilancia del adulto con NEM1' : 'Vigilancia del menor con NEM1', C_AZUL, d, x);
}

/* ---------- Variante de RET ---------- */

const RET = {
  m918t: ['maximo', 'Riesgo máximo', C_ROJO, 11],
  c634: ['alto', 'Riesgo alto', C_NARANJA, 11],
  a883f: ['alto', 'Riesgo alto', C_NARANJA, 11],
  otra: ['moderado', 'Riesgo moderado', C_AMBAR, 16]
};
export function varianteRET(v) {
  const r = RET[v.variante];
  if (!r || !entre(v.edad, 0, 110)) return null;
  if (dado(v.ctn) && !entre(v.ctn, 0, 1000000)) return null;
  const [clave, titulo, color, desde] = r, e = v.edad, d = [];
  const operada = !!v.operada;
  if (!operada) {
    if (clave === 'maximo') d.push(e < 1 ? 'Tiroidectomía total: en los primeros meses o el primer año de vida.' : 'Tiroidectomía total: <strong>cuanto antes</strong>. Ya pasó el primer año recomendado.');
    else if (clave === 'alto') d.push(e < 5 ? 'Tiroidectomía total: a los 5 años o antes, según la calcitonina.' : 'Tiroidectomía total: <strong>ya está en edad</strong>. Se recomienda a los 5 años o antes.');
    else d.push('Tiroidectomía total: cuando suba la calcitonina, o en la infancia si la familia lo prefiere.');
  }
  if (dado(v.ctn)) {
    const c = v.ctn;
    if (operada) {
      if (c > 150) d.push(`Calcitonina de ${c} pg/mL tras la cirugía: <strong>buscar metástasis con imagen</strong>.`);
      else d.push(`Calcitonina de ${c} pg/mL tras la cirugía: si es detectable, puede quedar tumor. Repetir y calcular cuánto tarda en duplicarse.`);
    }
    else if (c <= 10) d.push(`Calcitonina de ${c} pg/mL: comparar con el límite del laboratorio para edad y sexo.` + (clave === 'moderado' ? ' Si es normal, repetir cada 6 a 12 meses.' : ''));
    else if (c <= 30) d.push(`Calcitonina de ${c} pg/mL: probablemente elevada. Programar la cirugía: hasta 30 no se han descrito ganglios.`);
    else if (c <= 40) d.push(`Calcitonina de ${c} pg/mL: alta. Ya no se puede asegurar que esté limitado a la tiroides.`);
    else if (c <= 500) d.push(`Calcitonina de ${c} pg/mL: sugiere ganglios en el cuello. Ultrasonido y cirujano con experiencia.`);
    else d.push(`Calcitonina de ${c} pg/mL: sugiere metástasis a distancia. Imagen de cuerpo completo.` + (c > 3000 ? ' Con más de 3 000 suele haber enfermedad extensa.' : ''));
  } else if (!operada) d.push('Falta la calcitonina basal.');
  let feo = false;
  if (v.meta === 'altas') { feo = true; d.unshift('<strong>Metanefrinas altas: feocromocitoma hasta demostrar lo contrario.</strong> Imagen, bloqueo alfa y operar primero la suprarrenal.'); }
  else if (v.meta === 'normales') d.push(`Metanefrinas normales: sin feocromocitoma por ahora. ${e >= desde ? 'Repetir cada año.' : `Vigilancia anual desde los ${desde} años.`}`);
  else d.push(`<strong>Pedir metanefrinas antes de cualquier cirugía.</strong> Vigilancia anual ${e >= desde ? 'desde ahora.' : `desde los ${desde} años.`}`);
  if (v.variante === 'm918t') d.push('Paratiroides: no se vigila de rutina.');
  else d.push(`Calcio y paratohormona: ${e >= desde ? 'vigilar desde ahora.' : `desde los ${desde} años.`}`);
  return R(feo ? 'feo' : clave, feo ? `${titulo}, y primero el feocromocitoma` : titulo, feo ? C_ROJO : color, d, { riesgo: clave, desde });
}

/* ---------- Lectura del ayuno ---------- */

export function lecturaAyuno(v) {
  if (!entre(v.glucosa, 1, 600) || !entre(v.insulina, 0, 5000)) return null;
  const g = v.glucosa, i = v.insulina, cifras = `Glucosa ${g} mg/dL, insulina ${i} µU/mL.`;
  const sinSint = v.sintomas ? [] : ['Falta la tríada de Whipple: comprobar síntomas que ceden con glucosa.'];
  if (g >= 55) return R('noBaja', 'No concluye: la glucosa no bajó lo suficiente', C_AZUL, [cifras, 'Para leer la insulina hace falta glucosa menor de 55 mg/dL.', 'Si los síntomas ocurren con esta glucosa, no son por hipoglucemia.']);
  if (i < 3) return R('sinInsulina', 'Hipoglucemia sin exceso de insulina', C_VERDE, [cifras, 'No apoya insulinoma. Medir péptido C y proinsulina: a veces la insulina sale baja.', 'Buscar insuficiencia suprarrenal, alcohol, falla hepática, sepsis o tumor que produce IGF-2.', ...sinSint]);
  if (v.sulfo === 'pos') return R('sulfonilurea', 'Hipoglucemia por sulfonilurea', C_MORADO, [cifras, 'El fármaco estimula al páncreas: insulina y péptido C altos sin tumor.', 'Vigilar en hospital, porque puede repetirse.']);
  if (v.pepC === 'bajo') return R('inyectada', 'Piensa en insulina inyectada', C_MORADO, [cifras, 'El péptido C bajo indica que esa insulina no salió del páncreas.', 'Preguntar sin acusar. Revisar plumas y frascos en casa.']);
  const faltan = [...(v.pepC === 'alto' ? [] : ['Falta el péptido C, para descartar insulina inyectada.']), ...(v.sulfo === 'neg' ? [] : ['Falta medir sulfonilureas en sangre.'])];
  if (g <= 40 && i >= 6) return R('confirma', 'Cumple el criterio de insulinoma', C_ROJO, [cifras, ...faltan, 'Imagen de páncreas. Calcio y estudio de NEM1 si es joven o tiene varios tumores.', ...sinSint], { completo: !faltan.length });
  return R('sugiere', 'Muy sugerente de insulinoma', C_NARANJA, [cifras, 'El criterio pide glucosa de 40 o menos con insulina de 6 o más.', ...faltan, 'Completar el ayuno supervisado de 72 horas.', ...sinSint], { completo: !faltan.length });
}

/* ---------- Lectura de la gastrina ---------- */

export function lecturaGastrina(v) {
  if (!entre(v.gastrina, 0, 1000000) || !entre(v.limite, 1, 1000)) return null;
  if (dado(v.ph) && !entre(v.ph, 0, 9)) return null;
  if (dado(v.secretina) && !entre(v.secretina, -1000, 1000000)) return null;
  const exacta = v.gastrina / v.limite, veces = Math.round(exacta * 10) / 10, cifras = `Gastrina ${veces} veces el límite${dado(v.ph) ? `, pH gástrico ${v.ph}` : ''}.`;
  const seguro = v.ibp ? ['<strong>No suspender el inhibidor de la bomba por cuenta propia:</strong> riesgo de perforación y sangrado. Lo decide un centro con experiencia.'] : [];
  const nem = v.calcio ? ['Calcio alto: buscar NEM1. Corregir la paratiroides puede bajar la gastrina.'] : ['Medir calcio y paratohormona: 20 a 25 % tiene NEM1.'];
  if (exacta <= 1) return R('normal', 'No apoya gastrinoma', C_VERDE, [cifras, 'Buscar Helicobacter, antiinflamatorios y otras causas.', 'Si la sospecha es alta, repetir en ayuno.']);
  if (!dado(v.ph)) return R('faltaPh', 'Gastrina alta: falta el pH gástrico', C_AMBAR, [cifras, 'Sin pH no se puede leer: también sube con inhibidores de la bomba y gastritis atrófica.', ...seguro, 'Con cuadro típico: endoscopia con ultrasonido, imagen y PET con análogo de somatostatina.', ...nem], { veces });
  if (v.ph > 2) return R('noLeible', v.ibp ? 'No se puede leer con el ácido frenado' : 'El estómago produce poco ácido', v.ibp ? C_AMBAR : C_AZUL, [cifras, v.ibp ? 'El fármaco sube la gastrina y el pH. No confirma ni descarta.' : 'La gastrina sube como respuesta. Buscar gastritis atrófica: endoscopia, vitamina B12 y anticuerpos.', ...seguro, ...(v.ibp ? ['Con cuadro típico: endoscopia con ultrasonido, imagen y PET con análogo de somatostatina.', ...nem] : [])], { veces });
  if (exacta >= 10) return R('confirma', 'Cumple el criterio de gastrinoma', C_ROJO, [cifras, 'Descartar antro retenido si tuvo cirugía gástrica.', 'Localizar: endoscopia con ultrasonido, resonancia y PET con análogo de somatostatina.', 'Mantener el inhibidor de la bomba a dosis suficiente.', ...nem], { veces });
  if (dado(v.secretina)) return v.secretina >= 120
    ? R('secretina', 'Gastrinoma: prueba de secretina positiva', C_ROJO, [cifras, `La gastrina subió ${v.secretina} pg/mL (corte: 120).`, 'Localizar con endoscopia, resonancia y PET con análogo de somatostatina.', ...nem], { veces })
    : R('secretinaNeg', 'Secretina negativa: menos probable', C_AMBAR, [cifras, `La gastrina subió ${v.secretina} pg/mL (corte: 120).`, 'La prueba deja escapar cerca de 6 %. Si la sospecha es alta, enviar a un centro con experiencia.', ...nem], { veces });
  return R('intermedia', 'Sospechoso: hacen falta más pruebas', C_NARANJA, [cifras, 'Dos de cada tres gastrinomas están en esta zona.', 'Prueba de secretina si existe. Si no: endoscopia con ultrasonido, imagen y PET.', 'Descartar Helicobacter y falla renal.', ...seguro, ...nem], { veces });
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, label, type: 'checkbox' });
const sel = (name, id, label, options, vacio = 'Elige') => ({ name, id, label, type: 'select', options: [{ value: '', label: vacio }, ...options.map(([value, l]) => ({ value, label: l }))], required: false });
const n = (name, id, label, placeholder, row, extra = {}) => ({ name, id, label, type: 'number', placeholder, step: 'any', required: false, ...(row ? { row } : {}), ...extra });

export const calculators = [
  {
    key: 'vigilanciaNEM1', title: 'Vigilancia en NEM1 según la edad', accent: '#6a4f63',
    subtitle: 'Para quien tiene la variante MEN1 o el diagnóstico clínico.',
    incompleteMsg: 'Falta la edad, o algún valor está fuera de rango.',
    fields: [
      n('edad', 'nem-v-edad', 'Edad (años)', 'Ej. 27', 'a', { min: 0 }),
      n('tumor', 'nem-v-tumor', 'Tumor de páncreas (cm)', 'Si lo hay', 'a', { min: 0 }),
      chk('crece', 'nem-v-crece', 'Ese tumor está creciendo'),
      chk('mujer', 'nem-v-mujer', 'Mujer'),
      chk('hipo', 'nem-v-hipo', 'Confusión, sudor o temblor en ayuno'),
      chk('ulcera', 'nem-v-ulcera', 'Úlceras, reflujo intenso o diarrea')
    ],
    compute: vigilanciaNEM1,
    format: r => formatear(r, 'Recomendaciones internacionales de 2025. El consenso AACE pide hipófisis, abdomen y tórax cada 1 a 3 años.'),
    fragment: r => r.titulo
  },
  {
    key: 'varianteRET', title: 'Variante de RET: qué hacer', accent: '#8c2e3a',
    subtitle: 'Para variantes patógenas. Una de significado incierto no se lee aquí.',
    incompleteMsg: 'Faltan la variante o la edad, o algún valor está fuera de rango.',
    fields: [
      sel('variante', 'nem-r-var', 'Variante', [['m918t', 'M918T'], ['c634', 'Codón 634'], ['a883f', 'A883F'], ['otra', 'Otra variante patógena']]),
      n('edad', 'nem-r-edad', 'Edad (años)', 'Ej. 6', 'a', { min: 0 }),
      n('ctn', 'nem-r-ctn', 'Calcitonina (pg/mL)', 'Si ya la tienes', 'a', { min: 0 }),
      sel('meta', 'nem-r-meta', 'Metanefrinas', [['normales', 'Normales'], ['altas', 'Altas']], 'No medidas'),
      chk('operada', 'nem-r-op', 'Ya tiene tiroidectomía total')
    ],
    compute: varianteRET,
    format: r => formatear(r, 'Categorías de la guía ATA 2015, tomadas de una revisión de 2020. Confirmar con genética y con el laboratorio local.'),
    fragment: r => r.titulo
  },
  {
    key: 'lecturaAyuno', title: 'Lectura del ayuno en hipoglucemia', accent: '#3f6b52',
    subtitle: 'Muestra tomada durante la hipoglucemia, en alguien sin tratamiento para diabetes.',
    incompleteMsg: 'Faltan la glucosa o la insulina, o algún valor está fuera de rango.',
    fields: [
      n('glucosa', 'nem-a-glu', 'Glucosa (mg/dL)', 'Ej. 38', 'a', { min: 0 }),
      n('insulina', 'nem-a-ins', 'Insulina (µU/mL)', 'Ej. 9', 'a', { min: 0 }),
      sel('pepC', 'nem-a-pep', 'Péptido C', [['alto', 'Alto o no suprimido'], ['bajo', 'Bajo']], 'No medido'),
      sel('sulfo', 'nem-a-sul', 'Sulfonilureas en sangre', [['neg', 'Negativas'], ['pos', 'Positivas']], 'No medidas'),
      chk('sintomas', 'nem-a-sin', 'Síntomas que cedieron con glucosa')
    ],
    compute: lecturaAyuno,
    format: r => formatear(r, 'Los cortes de insulina cambian con el ensayo del laboratorio. Primero se trata la hipoglucemia.'),
    fragment: r => r.titulo
  },
  {
    key: 'lecturaGastrina', title: 'Lectura de la gastrina', accent: '#b5654f',
    subtitle: 'Gastrina en ayuno, con la misma unidad en los dos primeros campos.',
    incompleteMsg: 'Faltan la gastrina o el límite del laboratorio, o algún valor está fuera de rango.',
    fields: [
      n('gastrina', 'nem-g-gas', 'Gastrina en ayuno', 'Ej. 650', 'a', { min: 0 }),
      n('limite', 'nem-g-lim', 'Límite superior del laboratorio', 'Ej. 100', 'a', { min: 0 }),
      n('ph', 'nem-g-ph', 'pH gástrico', 'Si se midió', 'b', { min: 0 }),
      n('secretina', 'nem-g-sec', 'Aumento con secretina (pg/mL)', 'Si se hizo', 'b'),
      chk('ibp', 'nem-g-ibp', 'Toma inhibidor de la bomba'),
      chk('calcio', 'nem-g-cal', 'Calcio alto')
    ],
    compute: lecturaGastrina,
    format: r => formatear(r, 'Criterio clásico: 10 veces el límite o más, con pH de 2 o menos y sin inhibidor de la bomba.'),
    fragment: r => r.titulo
  }
];
