// topics/depresores-snc/calculators.js - patrón del depresor, naloxona, flumazenil, CIWA-Ar y alta.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Boyer 2012, NEJM: frecuencia de 12 o menos, la escalera hospitalaria de 0,04 a 15 mg, la infusión
//       calculada a partir de la dosis que funcionó, la duración de 20 a 90 minutos y los plazos de
//       observación de 4 a 6 y de 8 horas.
//   [2] Gonzalez Utrilla y cols. 2025, Addiction: la dosis inicial extrahospitalaria de 0,4 a 0,8 mg, los
//       porcentajes de respuesta de Insite y el umbral de 4,4 mg por encima del cual sube el daño.
//   [3] Farcas y cols. 2025: la dosis autorizada del flumazenil y el filtro de exclusión de Rasimas.
//   [4] ASAM 2020: el CIWA-Ar con sus franjas y los criterios de alta a manejo ambulatorio.
// Solo el CIWA-Ar es una escala publicada; las otras cuatro ordenan en aritmética lo que las fuentes
// escriben en prosa, y cada resultado dice de qué fuente sale.

const C_INDIGO = '#4a4e8c';
const C_ROJO = '#8c2e3a';
const C_AZUL = '#2e5c7a';
const C_VERDE = '#3f6b52';
const C_TIERRA = '#7a4a2e';

const lista = xs => xs.map(x => '&bull; ' + x.charAt(0).toUpperCase() + x.slice(1)).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const pos = x => num(x) && x > 0;
const dec = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });

/* ---------- 1. ¿Cuál depresor domina? ---------- */

export function cualDepresor(v) {
  if (!pos(v.fr) || !v.pupilas) return null;

  let opioide = 0, sedante = 0;
  const apoya = [], contra = [];

  if (v.fr <= 12) { opioide += 3; apoya.push(`frecuencia respiratoria de ${dec(v.fr, 0)} por minuto, en el umbral que orienta a opioide`); }
  else if (v.fr <= 16) { opioide += 1; apoya.push('frecuencia respiratoria en el límite bajo'); }
  else { sedante += 2; contra.push(`frecuencia respiratoria de ${dec(v.fr, 0)} por minuto, conservada`); }

  if (v.pupilas === 'miosis') { opioide += 2; apoya.push('miosis, que apoya pero no basta por sí sola'); }
  else if (v.pupilas === 'medias') { sedante += 1; contra.push('pupilas medias'); }
  else { sedante += 1; contra.push('midriasis, que no excluye tramadol, meperidina ni propoxifeno'); }

  if (v.naloxona === 'mejoro') { opioide += 4; apoya.push('la respiración mejoró con naloxona'); }
  else if (v.naloxona === 'parcial') { opioide += 2; sedante += 2; apoya.push('respuesta parcial a la naloxona, el patrón típico de la mezcla'); }
  else if (v.naloxona === 'nula') { sedante += 2; contra.push('sin respuesta a la naloxona'); }

  if (v.alcohol) { sedante += 2; contra.push('alcoholemia elevada conocida'); }
  if (v.mezcla) { opioide += 1; sedante += 1; apoya.push('coingesta referida de más de una sustancia'); }

  const dif = opioide - sedante;
  let r;
  if (dif >= 3) {
    r = R('opioide', 'Patrón de opioide', C_ROJO, [
      'ventilar con bolsa y mascarilla antes que nada',
      'naloxona titulada: la meta es que respire, no que despierte',
      'contar las horas de observación desde la última dosis de antídoto',
      'buscar parches de fentanilo con el paciente desvestido'
    ]);
  } else if (dif <= -3) {
    r = R('sedante', 'Patrón de sedante GABA', C_INDIGO, [
      'observar con la vía aérea protegida: la mayoría despierta sola',
      'el flumazenil no es de rutina, y casi nunca cambia el desenlace',
      'si este paciente deja de respirar, falta un fármaco por encontrar',
      'la toxicología en orina detecta mal las benzodiacepinas nuevas'
    ]);
  } else {
    r = R('mixto', 'Patrón mixto o no concluyente', C_AZUL, [
      'asumir mezcla, que es lo habitual',
      'naloxona hasta que respire, sin perseguir el despertar',
      'electrocardiograma, por si hay antidepresivo tricíclico',
      'si el cuadro no encaja con ningún patrón, buscar una causa que no sea tóxica'
    ]);
  }
  r.detalle = r.detalle.slice();
  if (apoya.length) r.detalle.push('a favor del opioide: ' + apoya.join('; '));
  if (contra.length) r.detalle.push('en contra: ' + contra.join('; '));
  r.detalle.push('glucosa capilar en todos, y paracetamol sérico en toda sobredosis');
  r.puntos = { opioide, sedante };
  return r;
}

/* ---------- 2. Naloxona: dosis y escalera ---------- */

const ESCALERA_HOSPITAL = [0.04, 0.5, 2, 4, 10, 15];

export function naloxonaDosis(v) {
  if (!v.escenario) return null;

  if (v.escenario === 'comunidad') {
    const d = [
      'dosis inicial de 0,4 a 0,8 mg por vía intramuscular, o su equivalente intranasal',
      'repetir cada 2 a 3 minutos mientras siga sin respirar',
      'ventilar entre dosis: el 90 % de las sobredosis presenciadas se resolvió solo con la vía aérea',
      'en 1061 reversiones, el 74 % necesitó una sola dosis, el 22 % dos y el 4 % tres',
      'no subir a dosis grandes "por si acaso": con 8 mg intranasal frente a 4, la abstinencia se multiplicó por 2,5 sin mejorar la supervivencia'
    ];
    if (v.tolerancia) d.push('tolerancia probable: quedarse en el extremo bajo del rango, 0,4 mg, y repetir');
    return R('comunidad', 'Fuera del hospital: 0,4 a 0,8 mg', C_VERDE, d);
  }

  const d = [
    'dosis inicial de 0,04 mg por vía intravenosa',
    'escalera cada 2 a 3 minutos: ' + ESCALERA_HOSPITAL.map(x => dec(x, 2) + ' mg').join(' → '),
    'una vez iniciada la respuesta, titular con incrementos de 0,1 a 0,2 mg cada 2 a 3 minutos',
    'sin respuesta a 15 mg en total, es poco probable que el cuadro sea por opioides',
    'meta: frecuencia respiratoria por encima de 10 a 12 por minuto y ventilación eficaz'
  ];
  if (v.tolerancia) d.push('tolerancia probable: empezar en 0,04 mg es justo lo que evita precipitar una abstinencia innecesaria');
  if (pos(v.dosisUtil)) {
    const porHora = (v.dosisUtil * 2) / 3;
    d.push(`la dosis que funcionó fue de ${dec(v.dosisUtil, 2)} mg: la infusión horaria habitual son dos tercios de esa dosis, es decir <strong>${dec(porHora, 2)} mg por hora</strong>, ajustada por la respuesta`);
    d.push('la infusión se mantiene hasta que el esfuerzo respiratorio y el estado mental sean normales, y después se observa de 4 a 6 horas tras suspenderla');
    if (v.dosisUtil > 4.4) d.push('por encima de 4,4 mg acumulados sube el daño: 42 % de complicaciones pulmonares frente a 26 % con dosis menores');
  }
  d.push('dura de 20 a 90 minutos: casi todos los opioides duran más');
  return R('hospital', 'En el hospital: empezar en 0,04 mg', C_ROJO, d);
}

/* ---------- 3. Flumazenil: ¿es candidato? ---------- */

const EXCLUYEN = [
  { campo: 'triciclico', texto: 'antidepresivo tricíclico coingerido o QRS ancho: es con lo que se asociaron la mayoría de las convulsiones' },
  { campo: 'dependencia', texto: 'dependencia a benzodiacepinas: el antídoto precipita abstinencia y puede provocar una convulsión' },
  { campo: 'epilepsia', texto: 'epilepsia, o benzodiacepina usada como anticonvulsivo' },
  { campo: 'trauma', texto: 'traumatismo craneal, o convulsión en este episodio' },
  { campo: 'noSedante', texto: 'signos que no son de sedante: hiperreflexia, mioclonías o taquicardia' }
];

export function flumazenilCandidato(v) {
  if (!v.aislada) return null;

  const marcados = EXCLUYEN.filter(e => v[e.campo]);
  if (v.aislada === 'no') {
    return R('no-aislada', 'No es candidato: la sedación no es de benzodiacepina aislada', C_AZUL, [
      'si el coma no es por benzodiacepina, el flumazenil no hará nada y habrá añadido un riesgo sin beneficio',
      'en los ensayos publicados, solo 205 de 596 pacientes con sobredosis habían tomado una benzodiacepina sola',
      'conducta: observar con la vía aérea protegida y buscar la coingesta'
    ].concat(marcados.length ? ['además están marcados: ' + marcados.map(e => e.texto).join('; ')] : []));
  }

  if (marcados.length) {
    return R('excluido', `No es candidato: ${marcados.length === 1 ? 'un criterio lo excluye' : marcados.length + ' criterios lo excluyen'}`, C_ROJO, [
      ...marcados.map(e => e.texto),
      'la serie de 731 pacientes sin convulsiones ni arritmias excluyó exactamente a estos pacientes',
      'conducta: observar con la vía aérea protegida; el antídoto no aporta nada aquí'
    ]);
  }

  return R('candidato', 'Candidato razonable: ningún criterio de exclusión', C_VERDE, [
    'electrocardiograma antes de administrarlo, siempre',
    'dosis autorizada: 0,2 a 0,3 mg por vía intravenosa en 15 segundos',
    'si no recupera el estado de alerta en 60 segundos, 0,1 mg cada minuto, hasta 1 mg en anestesia o 2 mg en cuidados intensivos',
    'la dosis total habitual es de 0,3 a 0,6 mg',
    'vida media de 40 a 80 minutos: observar al menos 2 horas por la re-sedación',
    'convulsiones descritas en menos del 2 %, y en el metaanálisis Cochrane en 3 de 498 pacientes',
    'aun así, para la mayoría de las sobredosis la conducta correcta sigue siendo observar'
  ]);
}

/* ---------- 4. CIWA-Ar ---------- */

const CIWA_ITEMS = [
  { campo: 'nausea', etiqueta: 'náusea y vómito' },
  { campo: 'temblor', etiqueta: 'temblor' },
  { campo: 'sudor', etiqueta: 'sudoración paroxística' },
  { campo: 'ansiedad', etiqueta: 'ansiedad' },
  { campo: 'agitacion', etiqueta: 'agitación' },
  { campo: 'tactiles', etiqueta: 'alteraciones táctiles' },
  { campo: 'auditivas', etiqueta: 'alteraciones auditivas' },
  { campo: 'visuales', etiqueta: 'alteraciones visuales' },
  { campo: 'cefalea', etiqueta: 'cefalea' },
  { campo: 'orientacion', etiqueta: 'orientación y nublamiento del sensorio' }
];

export function ciwaAr(v) {
  const faltan = CIWA_ITEMS.filter(i => !num(v[i.campo]) && v[i.campo] !== 0);
  if (faltan.length) return null;

  const total = CIWA_ITEMS.reduce((s, i) => s + v[i.campo], 0);
  const altos = CIWA_ITEMS.filter(i => v[i.campo] >= 4).map(i => `${i.etiqueta} (${v[i.campo]})`);

  let r;
  if (total >= 19) {
    r = R('grave', `CIWA-Ar ${total} de 67: abstinencia grave`, C_ROJO, [
      'benzodiacepina por vía intravenosa, guiada por síntomas, sin dudar en usar dosis altas si hacen falta',
      'vigilar sobresedación y depresión respiratoria mientras se titula',
      'valorar manejo en área de choque o cuidados intensivos',
      'con dosis altas repetidas de lorazepam o diazepam, vigilar hiponatremia y acidosis metabólica'
    ]);
  } else if (total >= 10) {
    r = R('moderada', `CIWA-Ar ${total} de 67: abstinencia moderada`, C_TIERRA, [
      'benzodiacepina guiada por síntomas, con revaloración cada 1 a 2 horas',
      'el alta ambulatoria es posible entre 10 y 18 puntos si no hay factores que compliquen',
      'tiamina 100 mg parenteral y corrección de magnesio si procede'
    ]);
  } else {
    r = R('leve', `CIWA-Ar ${total} de 67: abstinencia leve`, C_VERDE, [
      'puede manejarse de forma ambulatoria si no hay antecedente de abstinencia complicada ni comorbilidad grave',
      'tiamina 100 mg parenteral al día, de 3 a 5 días',
      'el paciente no debe estar intoxicado en el momento del alta'
    ]);
  }
  r.detalle = r.detalle.slice();
  if (altos.length) r.detalle.push('ítems en 4 o más: ' + altos.join('; '));
  r.detalle.push('no debe usarse en el paciente con delirio: ahí se valora con CAM-ICU, RASS, DDS o MINDS');
  r.total = total;
  return r;
}

/* ---------- 5. Observación y alta ---------- */

export function observacionAlta(v) {
  if (!v.toxico || !num(v.horas)) return null;

  const plazos = {
    'corta': { h: 6, texto: 'opioide de acción corta: de 4 a 6 horas desde la última dosis de naloxona' },
    'larga': { h: 8, texto: 'opioide de acción larga, liberación prolongada o parche: mínimo 8 horas, y por lo general ingreso' },
    'infusion': { h: 6, texto: 'tras una infusión de naloxona: de 4 a 6 horas desde que se suspendió' },
    'sedante': { h: 4, texto: 'sedante GABA sin antídoto: hasta que el paciente esté despierto, camine y se valga' },
    'flumazenil': { h: 2, texto: 'tras flumazenil: al menos 2 horas, porque la benzodiacepina sobrevive al antídoto' }
  };
  const p = plazos[v.toxico];
  if (!p) return null;

  const faltan = [];
  if (v.horas < p.h) faltan.push(`faltan ${dec(p.h - v.horas, 1)} horas del periodo de observación`);
  if (!v.respira) faltan.push('la frecuencia respiratoria no se ha mantenido normal durante todo el periodo');
  if (!v.paracetamol) faltan.push('el paracetamol sérico no está resuelto');
  if (!v.naloxonaCasa && (v.toxico === 'corta' || v.toxico === 'larga' || v.toxico === 'infusion')) faltan.push('falta entregar naloxona para la casa, con instrucciones para quien conviva con el paciente');
  if (!v.porque) faltan.push('falta determinar por qué ocurrió la sobredosis, que es lo que identifica a quien necesita valoración de salud mental o tratamiento del consumo');

  if (faltan.length) {
    return R('aun-no', 'Todavía no: hay requisitos pendientes', C_ROJO, [p.texto, ...faltan,
      'el alta se cuenta desde la última dosis de antídoto, no desde el ingreso ni desde que el paciente dice estar bien']);
  }

  return R('puede', 'Puede valorarse el alta', C_VERDE, [
    p.texto,
    `han pasado ${dec(v.horas, 1)} horas desde la última dosis de antídoto`,
    'respiración normal mantenida, paracetamol resuelto y motivo del episodio explorado',
    'al alta: naloxona para la casa, oferta de tratamiento del consumo y cita de seguimiento con fecha',
    'si además hay abstinencia alcohólica, exigir CIWA-Ar menor de 10, o de 10 a 18 sin factores que compliquen, y que no esté intoxicado'
  ]);
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options, row = null) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options], ...(row ? { row } : {}) });
const sel07 = (name, id, label, row) => sel(name, id, label, [0, 1, 2, 3, 4, 5, 6, 7].map(x => ({ value: String(x), label: String(x) })), row);
const sel04 = (name, id, label, row) => sel(name, id, label, [0, 1, 2, 3, 4].map(x => ({ value: String(x), label: String(x) })), row);
const aNum = (v, campos) => { const o = { ...v }; campos.forEach(c => { if (o[c] !== '' && o[c] !== undefined && o[c] !== null) o[c] = Number(o[c]); }); return o; };

export const calculators = [
  {
    key: 'cualDepresor', title: '¿Cuál depresor domina?', accent: C_AZUL,
    subtitle: 'Ordena los hallazgos que separan el opioide del sedante GABA',
    incompleteMsg: 'Escribe la frecuencia respiratoria y elige el tamaño pupilar.',
    fields: [
      n('fr', 'cd-fr', 'Frecuencia respiratoria por minuto', 'ej. 8', 1),
      sel('pupilas', 'cd-pup', 'Pupilas', [
        { value: 'miosis', label: 'Puntiformes' },
        { value: 'medias', label: 'Medias' },
        { value: 'midriasis', label: 'Midriáticas' }
      ], 1),
      sel('naloxona', 'cd-nal', 'Respuesta a la naloxona', [
        { value: 'nodada', label: 'Todavía no se ha dado' },
        { value: 'mejoro', label: 'Mejoró la respiración' },
        { value: 'parcial', label: 'Respira mejor pero sigue dormido' },
        { value: 'nula', label: 'Sin ningún cambio' }
      ]),
      chk('alcohol', 'cd-alc', 'Alcoholemia elevada conocida'),
      chk('mezcla', 'cd-mez', 'Coingesta referida de más de una sustancia')
    ],
    compute: v => cualDepresor({ ...v, fr: v.fr === '' || v.fr === undefined ? v.fr : Number(v.fr) }),
    format: r => formatear(r, 'Umbral de 12 por minuto, valor de la miosis y excepciones de Boyer, N Engl J Med 2012. La respuesta parcial como patrón de la mezcla, de Gonzalez Utrilla y cols., Addiction 2025. No es una escala publicada: ordena la exploración, no la sustituye.'),
    fragment: r => r.titulo
  },
  {
    key: 'naloxonaDosis', title: 'Naloxona: dosis y escalera', accent: C_ROJO,
    subtitle: 'Dos escenarios, dos dosis iniciales publicadas',
    incompleteMsg: 'Elige dónde se está administrando.',
    fields: [
      sel('escenario', 'nx-esc', 'Dónde se administra', [
        { value: 'hospital', label: 'En el hospital, con vía venosa' },
        { value: 'comunidad', label: 'Fuera del hospital' }
      ]),
      chk('tolerancia', 'nx-tol', 'Tolerancia probable (uso crónico de opioides)'),
      n('dosisUtil', 'nx-dosis', 'Dosis total que funcionó, en mg (opcional, para la infusión)', 'ej. 2', null, '0.01')
    ],
    compute: v => naloxonaDosis({ ...v, dosisUtil: v.dosisUtil === '' || v.dosisUtil === undefined ? v.dosisUtil : Number(v.dosisUtil) }),
    format: r => formatear(r, 'Escalera hospitalaria, incrementos de titulación, infusión a dos tercios de la dosis eficaz y duración de 20 a 90 minutos, de Boyer, N Engl J Med 2012. Dosis extrahospitalaria, porcentajes de respuesta y umbral de 4,4 mg, de Gonzalez Utrilla y cols., Addiction 2025.'),
    fragment: r => r.titulo
  },
  {
    key: 'flumazenilCandidato', title: 'Flumazenil: ¿es candidato?', accent: C_INDIGO,
    subtitle: 'El filtro que vuelve seguro el antídoto',
    incompleteMsg: 'Indica primero si la sedación es por benzodiacepina aislada.',
    fields: [
      sel('aislada', 'fz-ais', '¿Sedación por benzodiacepina aislada?', [
        { value: 'si', label: 'Sí, benzodiacepina o fármaco Z sola' },
        { value: 'no', label: 'No, o no se sabe' }
      ]),
      chk('triciclico', 'fz-tri', 'Antidepresivo tricíclico coingerido, o QRS ancho'),
      chk('dependencia', 'fz-dep', 'Dependencia a benzodiacepinas'),
      chk('epilepsia', 'fz-epi', 'Epilepsia, o benzodiacepina como anticonvulsivo'),
      chk('trauma', 'fz-tra', 'Traumatismo craneal o convulsión en este episodio'),
      chk('noSedante', 'fz-nos', 'Hiperreflexia, mioclonías o taquicardia')
    ],
    compute: v => flumazenilCandidato(v),
    format: r => formatear(r, 'Dosis autorizada, vida media, frecuencia de convulsiones y criterios de exclusión de Farcas, Schölin y Eddleston, Basic Clin Pharmacol Toxicol 2025, que recoge la serie de 731 pacientes seleccionados con ese filtro.'),
    fragment: r => r.titulo
  },
  {
    key: 'ciwaAr', title: 'CIWA-Ar', accent: C_TIERRA,
    subtitle: 'Gravedad de la abstinencia alcohólica, 10 ítems',
    incompleteMsg: 'Califica los diez ítems.',
    fields: [
      sel07('nausea', 'ci-nau', 'Náusea y vómito (0-7)', 1),
      sel07('temblor', 'ci-tem', 'Temblor (0-7)', 1),
      sel07('sudor', 'ci-sud', 'Sudoración paroxística (0-7)', 1),
      sel07('ansiedad', 'ci-ans', 'Ansiedad (0-7)', 1),
      sel07('agitacion', 'ci-agi', 'Agitación (0-7)', 1),
      sel07('tactiles', 'ci-tac', 'Alteraciones táctiles (0-7)', 1),
      sel07('auditivas', 'ci-aud', 'Alteraciones auditivas (0-7)', 1),
      sel07('visuales', 'ci-vis', 'Alteraciones visuales (0-7)', 1),
      sel07('cefalea', 'ci-cef', 'Cefalea (0-7)', 1),
      sel04('orientacion', 'ci-ori', 'Orientación y sensorio (0-4)', 1)
    ],
    compute: v => ciwaAr(aNum(v, CIWA_ITEMS.map(i => i.campo))),
    format: r => formatear(r, 'Franjas de gravedad, conducta por franja y la advertencia de que no debe usarse en el paciente con delirio, de la guía de la American Society of Addiction Medicine, J Addict Med 2020. La orientación y el nublamiento del sensorio puntúan de 0 a 4; los otros nueve ítems, de 0 a 7, para un máximo de 67.'),
    fragment: r => `CIWA-Ar ${r.total}`
  },
  {
    key: 'observacionAlta', title: 'Observación y alta', accent: C_VERDE,
    subtitle: 'Se cuenta desde la última dosis de antídoto',
    incompleteMsg: 'Elige el escenario y escribe las horas transcurridas.',
    fields: [
      sel('toxico', 'oa-tox', 'Escenario', [
        { value: 'corta', label: 'Opioide de acción corta' },
        { value: 'larga', label: 'Opioide de acción larga, liberación prolongada o parche' },
        { value: 'infusion', label: 'Tras una infusión de naloxona' },
        { value: 'sedante', label: 'Sedante GABA sin antídoto' },
        { value: 'flumazenil', label: 'Tras flumazenil' }
      ]),
      n('horas', 'oa-horas', 'Horas desde la última dosis de antídoto', 'ej. 5', null, '0.5'),
      chk('respira', 'oa-resp', 'Frecuencia respiratoria normal durante todo el periodo'),
      chk('paracetamol', 'oa-para', 'Paracetamol sérico resuelto'),
      chk('naloxonaCasa', 'oa-nal', 'Naloxona para la casa entregada, con instrucciones'),
      chk('porque', 'oa-por', 'Motivo del episodio explorado')
    ],
    compute: v => observacionAlta({ ...v, horas: v.horas === '' || v.horas === undefined ? v.horas : Number(v.horas) }),
    format: r => formatear(r, 'Plazos de 4 a 6 y de 8 horas, y el conteo desde la última dosis de antídoto, de Boyer, N Engl J Med 2012. Observación tras flumazenil, de Farcas y cols. 2025. Criterios de alta de la abstinencia alcohólica, de la guía de la ASAM, J Addict Med 2020.'),
    fragment: r => r.titulo
  }
];
