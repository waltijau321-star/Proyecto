// topics/hipogonadismo-ginecomastia/calculators.js - lectura de la testosterona, revisión previa y vigilancia del tratamiento.
// Fuentes, con los números de bibliografia[] en content.js: [1] Endocrine Society 2018 (tablas de precauciones y de vigilancia),
//   [2] posicionamiento brasileño 2026 (cortes de 264, 350 y 6.5 ng/dL; meta de 400 a 700) y [3] británico 2023 (condiciones de la toma).
// Ninguna es una escala validada: ordenan las recomendaciones.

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

/* ---------- ¿Es hipogonadismo? ---------- */

const NMOL = 28.84;   // 1 nmol/L de testosterona = 28.84 ng/dL
export function lecturaTestosterona(v) {
  const nmol = v.unidad === 'nmol', tope = nmol ? 100 : 3000;
  if (!entre(v.t1, 0, tope) || (dado(v.t2) && !entre(v.t2, 0, tope)) || (dado(v.libre) && !entre(v.libre, 0, 100))) return null;
  const ng = x => nmol ? Math.round(x * NMOL) : x;
  const a = ng(v.t1), b = dado(v.t2) ? ng(v.t2) : null;
  const cifras = `Testosterona total: ${a}${b === null ? '' : ' y ' + b} ng/dL.`;
  const max = b === null ? a : Math.max(a, b), min = b === null ? a : Math.min(a, b);
  if (v.mala && max <= 350) return R('repetir', 'Esta muestra no sirve para diagnosticar', C_AMBAR, [cifras, 'Repetir en ayuno, entre 7 y 10 de la mañana, sin enfermedad aguda y tras dormir bien.', 'Suspender biotina 72 horas antes.']);
  const altera = v.shbg === 'alta' || v.shbg === 'baja';
  if (max > 350 && !(v.shbg === 'alta')) return R('normal', 'Hipogonadismo poco probable', C_VERDE, [cifras, 'Una cifra de más de 350 suele descartarlo, aunque otra sea baja.', 'Buscar otra causa de los síntomas.', ...(v.gonado === 'altas' ? ['LH o FSH altas: puede ser una falla compensada del testículo. Pedir valoración.'] : [])]);
  if (b === null && !dado(v.libre) && max <= 350) return R('segunda', 'Falta una segunda muestra', C_AMBAR, [cifras, 'Repetir otro día, en las mismas condiciones. En 30 % la segunda sale normal.', ...(altera || a >= 264 ? ['Pedir también SHBG y albúmina para calcular la libre.'] : [])]);
  const zona = max >= 264;
  if ((zona || altera) && !dado(v.libre)) return R('libre', 'Hace falta la testosterona libre calculada', C_AMBAR, [cifras, zona ? 'La total no basta en este nivel.' : 'La SHBG alterada hace engañosa la total.', 'Pedir SHBG y albúmina. Corte de la libre: 6.5 ng/dL.']);
  if (dado(v.libre) && v.libre >= 6.5 && (zona || altera)) return R('libreNormal', 'Testosterona libre normal: no es hipogonadismo', C_VERDE, [cifras, `Libre calculada: ${v.libre} ng/dL (corte: 6.5).`, 'La total engaña por la SHBG. Tratar la causa, por ejemplo la obesidad.']);
  if (dado(v.libre) && v.libre >= 6.5) return R('discordante', 'Total baja con libre normal: revisar', C_AMBAR, [cifras, `Libre calculada: ${v.libre} ng/dL (corte: 6.5).`, 'Medir SHBG y repetir antes de tratar.']);
  const conLibre = dado(v.libre) ? [`Libre calculada: ${v.libre} ng/dL (corte: 6.5).`] : [];
  if (b === null) return R('segunda', 'Falta una segunda muestra', C_AMBAR, [cifras, ...conLibre, 'Repetir otro día, en ayuno y por la mañana, antes de concluir.']);
  if (!v.sintomas) return R('sinSintomas', 'Testosterona baja, sin síntomas', C_AZUL, [cifras, ...conLibre, 'El diagnóstico necesita también síntomas o signos.', 'No iniciar testosterona. Revisar fármacos, peso y testículos.']);
  const base = [cifras, ...conLibre];
  if (!v.gonado) return R('confirmado', 'Hipogonadismo confirmado: falta la causa', C_NARANJA, [...base, 'Pedir LH y FSH.']);
  if (v.gonado === 'altas') return R('primario', 'Hipogonadismo primario: falla el testículo', C_MORADO, [...base, 'Cariotipo si no hay causa clara, sobre todo con testículos menores de 6 mL.', 'Preguntar por orquitis, quimioterapia, radiación y testículo no descendido.']);
  const rm = min <= 150 || v.alarma;
  return R('secundario', 'Hipogonadismo secundario: falla la orden', C_ROJO, [...base, 'LH y FSH bajas o normales son insuficientes con esta testosterona.', 'Pedir prolactina, saturación de transferrina o ferritina, y otras hormonas de la hipófisis.', 'Revisar opioides, corticoides, anabólicos y peso.',
    rm ? '<strong>Resonancia de hipófisis:</strong> ' + (min <= 150 ? 'testosterona de 150 ng/dL o menos.' : 'por el dato de alarma.') : 'Resonancia solo si la prolactina sigue alta, faltan otras hormonas o hay cefalea o pérdida visual.'], { rm });
}

/* ---------- Antes de iniciar testosterona ---------- */

export function antesTestosterona(v) {
  if (!entre(v.edad, 18, 110) || !entre(v.hto, 15, 75)) return null;
  if (dado(v.psa) && !entre(v.psa, 0, 5000)) return null;
  const no = [], antes = [], avisos = [];
  if (v.hijos) no.push('Quiere hijos en los próximos 6 a 12 meses: la testosterona frena los espermatozoides. Pedir valoración para gonadotropinas.');
  if (v.cancer) no.push('Cáncer de próstata o de mama.');
  if (v.evento) no.push('Infarto o ictus en los últimos 6 meses.');
  if (v.icc) no.push('Insuficiencia cardiaca descompensada.');
  if (v.apnea) no.push('Apnea grave sin tratar.');
  if (v.trombofilia) no.push('Trombofilia. Otras guías la consideran relativa: decidir con especialista.');
  const tope = v.altitud ? 50 : 48, topePsa = v.riesgo ? 3 : 4;
  if (v.hto > tope) antes.push(`Hematocrito de ${v.hto} % (límite: ${tope}). Buscar apnea, hipoxia, tabaco o policitemia.`);
  if (v.nodulo) antes.push('Nódulo o zona dura en la próstata: urología.');
  if (dado(v.psa) && v.psa > topePsa) antes.push(`Antígeno prostático de ${v.psa} ng/mL (límite: ${topePsa}): urología.`);
  if (v.orina) antes.push('Síntomas urinarios graves (IPSS mayor de 19): urología.');
  if (!dado(v.psa) && ((v.edad >= 55 && v.edad <= 69) || (v.riesgo && v.edad >= 40 && v.edad <= 69))) avisos.push('Falta hablar de la vigilancia de la próstata. Si la acepta: antígeno y tacto antes de empezar.');
  if (v.edad >= 65) avisos.push('A los 65 años o más no se da de rutina: solo con síntomas y decisión compartida.');
  if (no.length) return R('no', 'No iniciar testosterona', C_ROJO, [...no, ...antes, ...avisos]);
  if (!v.confirmado) return R('sinDx', 'Falta confirmar el diagnóstico', C_AMBAR, ['Se necesitan síntomas y dos testosteronas bajas, en ayuno y por la mañana.', ...antes, ...avisos]);
  if (antes.length) return R('estudiar', 'Resolver esto antes de iniciar', C_NARANJA, [...antes, ...avisos]);
  return R('puede', 'Sin contraindicaciones en esta lista', C_VERDE, ['Acordar metas y explicar que apaga la fertilidad.', 'Control de testosterona y hematocrito a los 3 a 6 meses.', ...avisos]);
}

/* ---------- Vigilancia ---------- */

const RANGOS = { ester: [350, 600, 'a mitad del intervalo'], gel: [400, 700, 'de 2 a 8 horas después de aplicarlo'], undecanoato: [400, 700, 'justo antes de la siguiente dosis'] };
export function vigilanciaTestosterona(v) {
  if (![v.hto, v.psa, v.testo].some(dado) && !v.prostata) return null;
  if (dado(v.hto) && !entre(v.hto, 15, 75)) return null;
  if (dado(v.psa) && !entre(v.psa, 0, 5000)) return null;
  if (dado(v.psa0) && !entre(v.psa0, 0, 5000)) return null;
  if (dado(v.testo) && (!entre(v.testo, 0, 5000) || !RANGOS[v.forma])) return null;
  const d = []; let suspender = false, uro = false, ajustar = false;
  if (dado(v.hto)) {
    if (v.hto > 54) { suspender = true; d.push(`Hematocrito de ${v.hto} %: <strong>suspender</strong>. Buscar apnea e hipoxia. Al normalizarse, reiniciar con dosis menor, de preferencia en gel.`); }
    else d.push(`Hematocrito de ${v.hto} %: no pasa de 54.` + (v.hto > 50 ? ' Está cerca: repetir pronto y revisar tabaco, apnea y dosis.' : ''));
  }
  if (dado(v.psa)) {
    const sube = dado(v.psa0) ? Math.round((v.psa - v.psa0) * 100) / 100 : null;
    if (sube !== null && sube > 1.4) { uro = true; d.push(`El antígeno prostático subió ${sube} ng/mL (límite: 1.4 en los primeros 12 meses): <strong>urología</strong>.`); }
    if (v.psa > 4) { uro = true; d.push(`Antígeno prostático de ${v.psa} ng/mL: repetir para confirmar. Si sigue sobre 4, <strong>urología</strong>.`); }
    if (!(sube !== null && sube > 1.4) && v.psa <= 4) d.push(sube === null ? `Antígeno prostático de ${v.psa} ng/mL. Falta el valor inicial para saber cuánto cambió.` : `Antígeno prostático: cambio de ${sube > 0 ? '+' : ''}${sube} ng/mL, dentro de lo esperado.`);
  }
  if (v.prostata) { uro = true; d.push('Tacto anormal u orina claramente peor: <strong>urología</strong>.'); }
  if (dado(v.testo)) {
    const [a, b, cuando] = RANGOS[v.forma];
    const pie = ` Meta: ${a} a ${b} ng/dL, medida ${cuando}.`;
    if (v.testo > b) { ajustar = true; d.push(`Testosterona de ${v.testo}: alta. Bajar la dosis o espaciarla.` + pie); }
    else if (v.testo < a) { ajustar = true; d.push(`Testosterona de ${v.testo}: baja.` + (suspender ? ' No subir la dosis con el hematocrito alto.' : uro ? ' No subir la dosis hasta la valoración de urología.' : ' Revisar que la use bien y, si hay síntomas, subir la dosis o acortar el intervalo.') + pie); }
    else d.push(`Testosterona de ${v.testo}: en la meta.` + pie);
  }
  const x = { suspender, uro, ajustar };
  if (suspender) return R('suspender', uro ? 'Suspender y enviar a urología' : 'Suspender la testosterona', C_ROJO, d, x);
  if (uro) return R('urologia', 'Valoración por urología', C_NARANJA, d, x);
  if (ajustar) return R('ajustar', 'Ajustar la dosis', C_AMBAR, d, x);
  return R('seguir', 'Seguir igual', C_VERDE, [...d, 'Próximo control a los 12 meses del inicio y después cada año.'], x);
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, label, type: 'checkbox' });
const sel = (name, id, label, options, vacio = 'Elige') => ({ name, id, label, type: 'select', options: [{ value: '', label: vacio }, ...options.map(([value, l]) => ({ value, label: l }))], required: false });
const n = (name, id, label, placeholder, row, extra = {}) => ({ name, id, label, type: 'number', placeholder, step: 'any', required: false, ...(row ? { row } : {}), ...extra });

export const calculators = [
  {
    key: 'lecturaTestosterona', title: '¿Es hipogonadismo? Lectura de testosterona, LH y FSH', accent: '#3d5a73',
    subtitle: 'Solo varones adultos que no reciben testosterona.',
    incompleteMsg: 'Falta la primera testosterona, o algún valor está fuera de rango.',
    fields: [
      n('t1', 'hgl-t1', 'Testosterona total, primera', 'Ej. 210', 'a', { min: 0 }),
      n('t2', 'hgl-t2', 'Segunda muestra, otro día', 'Si ya la tienes', 'a', { min: 0 }),
      sel('unidad', 'hgl-unidad', 'Unidad de la total', [['nmol', 'nmol/L']], 'ng/dL'),
      chk('mala', 'hgl-mala', 'Muestra de la tarde, sin ayuno o con enfermedad aguda'),
      chk('sintomas', 'hgl-sintomas', 'Síntomas o signos compatibles'),
      sel('shbg', 'hgl-shbg', 'SHBG', [['baja', 'Baja, u obesidad o diabetes'], ['alta', 'Alta, o cirrosis, hipertiroidismo o VIH']], 'Normal o sin causa para alterarse'),
      n('libre', 'hgl-libre', 'Testosterona libre calculada (ng/dL)', 'Opcional', null, { min: 0 }),
      sel('gonado', 'hgl-gonado', 'LH y FSH', [['altas', 'Altas'], ['bajas', 'Bajas o normales']], 'No medidas'),
      chk('alarma', 'hgl-alarma', 'Cefalea, pérdida visual, prolactina alta persistente o faltan otras hormonas')
    ],
    compute: lecturaTestosterona,
    format: r => formatear(r, 'Cortes de 264 y 350 ng/dL. Otras sociedades usan 231 o 300 como límite inferior. Decide el cuadro completo, no un número.'),
    fragment: r => r.titulo
  },
  {
    key: 'antesTestosterona', title: 'Antes de iniciar testosterona', accent: '#8c2e3a',
    subtitle: 'Lista de seguridad en varones adultos.',
    incompleteMsg: 'Faltan la edad (18 años o más) o el hematocrito, o algún valor está fuera de rango.',
    fields: [
      n('edad', 'hga-edad', 'Edad (años)', 'Ej. 48', 'a', { min: 0 }),
      n('hto', 'hga-hto', 'Hematocrito (%)', 'Ej. 45', 'a', { min: 0 }),
      n('psa', 'hga-psa', 'Antígeno prostático (ng/mL)', 'Si ya lo tienes', null, { min: 0 }),
      chk('confirmado', 'hga-confirmado', 'Síntomas y dos testosteronas bajas'),
      chk('hijos', 'hga-hijos', 'Quiere hijos en 6 a 12 meses'),
      chk('cancer', 'hga-cancer', 'Cáncer de próstata o de mama'),
      chk('nodulo', 'hga-nodulo', 'Nódulo o zona dura en la próstata'),
      chk('riesgo', 'hga-riesgo', 'Padre o hermano con cáncer de próstata, o ascendencia africana'),
      chk('orina', 'hga-orina', 'Síntomas urinarios graves (IPSS mayor de 19)'),
      chk('apnea', 'hga-apnea', 'Apnea grave sin tratar'),
      chk('icc', 'hga-icc', 'Insuficiencia cardiaca descompensada'),
      chk('evento', 'hga-evento', 'Infarto o ictus en los últimos 6 meses'),
      chk('trombofilia', 'hga-trombofilia', 'Trombofilia'),
      chk('altitud', 'hga-altitud', 'Vive a gran altitud')
    ],
    compute: antesTestosterona,
    format: r => formatear(r, 'Endocrine Society 2018. No sustituye la conversación sobre beneficios modestos y riesgos.'),
    fragment: r => r.titulo
  },
  {
    key: 'vigilanciaTestosterona', title: 'Vigilancia con testosterona', accent: '#5b7a6b',
    subtitle: 'Llena lo que tengas: cada dato se lee por separado.',
    incompleteMsg: 'Falta al menos un dato. Si escribes la testosterona, elige también la presentación.',
    fields: [
      n('hto', 'hgv-hto', 'Hematocrito actual (%)', 'Ej. 49', null, { min: 0 }),
      n('psa0', 'hgv-psa0', 'Antígeno prostático inicial', 'Ej. 1.1', 'a', { min: 0 }),
      n('psa', 'hgv-psa', 'Antígeno actual (ng/mL)', 'Ej. 1.8', 'a', { min: 0 }),
      n('testo', 'hgv-testo', 'Testosterona total (ng/dL)', 'Ej. 520', null, { min: 0 }),
      sel('forma', 'hgv-forma', 'Presentación', [['ester', 'Enantato o cipionato'], ['gel', 'Gel'], ['undecanoato', 'Undecanoato inyectable']]),
      chk('prostata', 'hgv-prostata', 'Tacto anormal u orina claramente peor')
    ],
    compute: vigilanciaTestosterona,
    format: r => formatear(r, 'Endocrine Society 2018 y posicionamiento brasileño de 2026. El límite de 1.4 vale para los primeros 12 meses.'),
    fragment: r => r.titulo
  }
];
