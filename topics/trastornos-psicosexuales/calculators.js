// topics/trastornos-psicosexuales/calculators.js - origen de la disfunción eréctil, espera antes de un nitrato, lectura de testosterona y
// efecto sexual de un psicofármaco.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Origen: tabla 1 de [1].   Nitrato: intervalos de [4].   Testosterona: cortes y contraindicaciones de [5].   Psicofármaco: [14] y [15].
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

/* ---------- Disfunción eréctil: de dónde viene ---------- */

export function ereccionOrigen(v) {
  const p = ['matutina', 'solas', 'situacion', 'estres'].map(k => v[k]);
  if (p.some(x => !['si', 'no'].includes(x))) return null;
  const psi = p.filter(x => x === 'si').length, org = 4 - psi;
  const base = ['Glucosa o HbA1c, lípidos y presión, sea cual sea la causa.'];
  if (v.deseo) base.push('Deseo bajo: testosterona total en ayuno, por la mañana.');
  if (v.factores) base.push('Tiene factores de riesgo: calcular su riesgo cardiovascular. La erección puede avisar años antes que el corazón.');
  base.push(v.nitrato ? 'Usa nitratos: prohibido el inhibidor de la fosfodiesterasa 5. Opciones: bomba de vacío o alprostadil.' : 'Un inhibidor de la fosfodiesterasa 5 sirve en las dos causas, si no usa nitratos y su corazón está estable.');
  const x = { psi, org };
  if (psi >= 3 && !v.factores) return R('psicologica', 'Orienta a causa psicológica', C_AZUL, ['Explicar que el cuerpo funciona. Terapia sexual pronto, con la pareja si quieren.', ...base], x);
  if (org >= 3 && !v.reciente) return R('organica', 'Orienta a causa orgánica', C_ROJO, ['Buscar arteria, nervio, hormona o fármaco.', ...base], x);
  return R('mixta', 'Mezcla de las dos', C_AMBAR, ['Tratar las dos partes a la vez.', ...base], x);
}

/* ---------- Espera antes de un nitrato ---------- */

export const ESPERA_NITRATO = { avanafilo: 12, sildenafilo: 24, vardenafilo: 24, tadalafilo: 48 };
export function nitratoEspera(v) {
  const h = ESPERA_NITRATO[v.farmaco];
  if (!h) return null;
  if (v.noSabe) return R('incierto', 'Sin hora segura: no dar nitrato', C_ROJO, [`Contar ${h} horas desde el momento más tardío posible.`, 'Seguir con el resto del tratamiento del dolor de pecho.'], { faltan: h });
  if (!num(v.horas)) return null;
  // «Dentro de 48 h» incluye la hora 48: se espera a pasarla.
  if (v.horas <= h) {
    const f = Math.round((h - v.horas) * 10) / 10;
    return R('no', 'No dar nitrato', C_ROJO, [f > 0 ? `Faltan ${f} horas para cumplir las ${h}.` : `Se cumplen ahora las ${h} horas: esperar a pasarlas.`, 'Tampoco parche ni nitroglicerina bajo la lengua.', 'Seguir con el resto del tratamiento del dolor de pecho.'], { faltan: f });
  }
  if (num(v.pas) && v.pas < 90) return R('presion', 'Ya pasó el tiempo, pero la presión está baja', C_ROJO, ['Con sistólica menor de 90 no se da nitrato.'], { faltan: 0 });
  return R('si', `Ya pasaron las ${h} horas`, C_VERDE, ['El fármaco para la erección ya no lo impide.', 'Revisar lo demás: presión, infarto del ventrículo derecho, estenosis aórtica.', 'Si se queda con nitrato en casa, ya no podrá usar ese fármaco.'], { faltan: 0 });
}

/* ---------- Testosterona ---------- */

const CORTE_T = 264;
export function testosteronaLectura(v) {
  const a = v.unidad === 'nmol' ? 28.84 : 1;
  if (!['ng', 'nmol'].includes(v.unidad) || !num(v.t1)) return null;
  const t1 = v.t1 * a, t2 = num(v.t2) ? v.t2 * a : null;
  if (t1 > 3000 || (t2 !== null && t2 > 3000)) return null;
  if (v.agudo) return R('repetir', 'No interpretar: repetir', C_AMBAR, ['Una enfermedad aguda, la tarde o la comida bajan la cifra.', 'Tomarla en ayuno, por la mañana y ya recuperado.']);
  const cerca = x => x >= 200 && x <= 400;
  const baja = x => x < CORTE_T;
  if (t2 === null) {
    if (!baja(t1) && !(cerca(t1) || v.shbg)) return R('normal', 'Normal', C_VERDE, ['La testosterona no explica el problema. Darla no ayudaría.', 'Buscar ánimo, sueño, fármacos, diabetes y pareja.']);
    return R('segunda', baja(t1) ? 'Baja, pero falta confirmarla' : 'Dudosa: repetir', C_AMBAR, ['Repetir otro día, en ayuno y por la mañana.', cerca(t1) || v.shbg ? 'Pedir también testosterona libre.' : 'Una sola cifra no hace el diagnóstico.']);
  }
  const dos = baja(t1) && baja(t2);
  if (!dos && !baja(t1) && !baja(t2) && !cerca(t1) && !cerca(t2) && !v.shbg) return R('normal', 'Normal', C_VERDE, ['La testosterona no explica el problema. Darla no ayudaría.']);
  if (!v.sintomas) return R('sinSintomas', 'Sin síntomas no hay hipogonadismo', C_AZUL, ['No tratar una cifra.', 'Revisar opioides, corticosteroides, peso y apnea del sueño.']);
  if (!dos || cerca(t1) || cerca(t2) || v.shbg) return R('libre', 'Falta la testosterona libre', C_AMBAR, ['Está cerca del límite, las dos cifras no coinciden o hay algo que cambia la SHBG.', 'Si la libre también es baja: LH y FSH.']);
  const frena = [];
  if (v.hijos) frena.push('Quiere hijos pronto: la testosterona frena los espermatozoides. Fertilidad o endocrinología.');
  if (v.prostata) frena.push('Próstata o mama: urología u oncología primero.');
  if (v.hematocrito) frena.push('Hematocrito alto: buscar apnea o hipoxia antes.');
  if (v.corazon) frena.push('Corazón, EVC, trombofilia o apnea grave: no ahora.');
  const sigue = ['Pedir LH y FSH. Si son bajas o normales: prolactina, hierro y valorar imagen de hipófisis.'];
  if (frena.length) return R('contra', 'Hipogonadismo, pero no dar testosterona ahora', C_ROJO, [...sigue, ...frena]);
  return R('confirmado', 'Hipogonadismo confirmado', C_NARANJA, [...sigue, 'Preguntar si quiere hijos. Medir hematocrito y PSA antes de tratar.', 'Tratar si, informado, lo desea.']);
}

/* ---------- Efecto sexual de un psicofármaco ---------- */

export function farmacoSexual(v) {
  if (v.priapismo) return R('priapismo', 'Priapismo: urgencias ya', C_ROJO, ['Erección de más de 4 horas: urología al llegar.', 'Suspender el fármaco con psiquiatría.']);
  if (v.suicidio) return R('riesgo', 'Primero, su seguridad', C_ROJO, ['Hay ideas de suicidio o síntomas activos graves: atender hoy.', 'No bajar ni suspender el fármaco por ahora.']);
  if (!['isrs', 'otroad', 'antipsicotico'].includes(v.tipo) || !['deseo', 'orgasmo', 'ereccion'].includes(v.queja) || !['si', 'no'].includes(v.estable)) return null;
  const ap = v.tipo === 'antipsicotico', d = [];
  const erec = v.nitrato ? 'Usa nitratos: el inhibidor de la fosfodiesterasa 5 está prohibido.' : 'Un inhibidor de la fosfodiesterasa 5 ayuda a la erección, no al deseo ni al orgasmo.';
  if (v.estable === 'no') {
    if (v.queja === 'ereccion') d.push(erec);
    return R('esperar', 'Primero estabilizar', C_AMBAR, [ap ? 'La psicosis aún no está controlada: no bajar la dosis.' : 'La depresión también quita el deseo: completar su tratamiento.', ...d, 'Elegir con psiquiatría un fármaco con menos efecto sexual si hay que cambiarlo de todos modos.', 'Decirle que es un efecto conocido y que tiene solución.']);
  }
  if (ap) {
    d.push('Medir prolactina.', 'Cambiar a aripiprazol o añadirlo.', 'Bajar la dosis puede ayudar, con riesgo de recaída.', 'Nunca pausas de fin de semana.');
    if (v.queja === 'ereccion') d.push(erec);
    return R('antipsicotico', 'Ajustar con psiquiatría', C_AZUL, d);
  }
  if (v.tipo === 'otroad') {
    return R('otraCausa', 'Buscar también otra causa', C_AZUL, ['Bupropión, mirtazapina y agomelatina rara vez lo causan.', 'Revisar depresión, diabetes, alcohol, pareja y otros fármacos.', ...(v.queja === 'ereccion' ? [erec] : [])]);
  }
  d.push('1. Bajar la dosis. A la mitad, ayudó a 3 de cada 4.');
  d.push('2. Cambiar a bupropión, mirtazapina o agomelatina. Otro ISRS casi no ayuda.');
  if (v.queja === 'deseo') d.push('3. Añadir bupropión.');
  if (v.queja === 'orgasmo') d.push('3. Pausa de 48 a 72 horas: solo en casos elegidos, nunca con fluoxetina.');
  if (v.queja === 'ereccion') d.push('3. ' + erec);
  d.push('Vigilar recaída en las semanas siguientes.');
  return R('isrs', 'Bajar, cambiar o añadir', C_VERDE, d);
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options], required: false });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const SINO = [{ value: 'si', label: 'Sí' }, { value: 'no', label: 'No' }];

export const calculators = [
  {
    key: 'ereccionOrigen', title: 'Disfunción eréctil: ¿de dónde viene?', accent: C_AZUL,
    subtitle: 'Cuatro preguntas que orientan',
    incompleteMsg: 'Responde las cuatro preguntas.',
    fields: [
      sel('matutina', 'pse-mat', '¿Conserva erecciones al despertar?', SINO),
      sel('solas', 'pse-sol', '¿Funciona bien a solas o en otra situación?', SINO),
      sel('situacion', 'pse-sit', '¿Cambia mucho según el momento?', SINO),
      sel('estres', 'pse-est', '¿Empezó con estrés o ansiedad por el desempeño?', SINO),
      chk('reciente', 'pse-rec', 'Empezó de un día para otro'),
      chk('factores', 'pse-fac', 'Diabetes, hipertensión, tabaco, colesterol alto u obesidad'),
      chk('deseo', 'pse-des', 'Tiene menos deseo'),
      chk('nitrato', 'pse-nit', 'Usa nitratos, aunque sea a veces, o «poppers»')
    ],
    compute: v => ereccionOrigen(v),
    format: r => formatear(r, 'Datos de la guía canadiense, 2021. Orienta; no es una escala validada.'),
    fragment: r => r.titulo
  },
  {
    key: 'nitratoEspera', title: '¿Ya se puede dar un nitrato?', accent: C_ROJO,
    subtitle: 'Después de un fármaco para la erección',
    incompleteMsg: 'Elige el fármaco y escribe las horas, o marca que no se sabe.',
    fields: [
      sel('farmaco', 'psn-far', 'Fármaco que tomó', [{ value: 'sildenafilo', label: 'Sildenafilo' }, { value: 'tadalafilo', label: 'Tadalafilo' }, { value: 'vardenafilo', label: 'Vardenafilo' }, { value: 'avanafilo', label: 'Avanafilo' }]),
      n('horas', 'psn-hor', 'Horas desde la última toma', '10', 'psn1', '0.5'),
      n('pas', 'psn-pas', 'Presión sistólica (mmHg)', '130', 'psn1'),
      chk('noSabe', 'psn-nos', 'No se sabe la hora')
    ],
    compute: v => nitratoEspera(v),
    format: r => formatear(r, 'Tiempos de la guía ACC/AHA, 2025. Con daño renal o hepático, o con ritonavir, el fármaco dura más: esperar más.'),
    fragment: r => r.titulo
  },
  {
    key: 'testosteronaLectura', title: 'Testosterona: ¿es baja de verdad?', accent: C_AMBAR,
    subtitle: 'Hombre adulto. Dos muestras de la mañana',
    incompleteMsg: 'Elige la unidad y escribe al menos una cifra.',
    fields: [
      sel('unidad', 'pst-uni', 'Unidad del laboratorio', [{ value: 'ng', label: 'ng/dL' }, { value: 'nmol', label: 'nmol/L' }]),
      n('t1', 'pst-t1', 'Testosterona total, día 1', '230', 'pst1', '0.1'),
      n('t2', 'pst-t2', 'Testosterona total, día 2', '215', 'pst1', '0.1'),
      chk('sintomas', 'pst-sin', 'Menos deseo, menos erecciones matutinas o disfunción eréctil'),
      chk('agudo', 'pst-agu', 'Se tomó enfermo, por la tarde o sin ayuno'),
      chk('shbg', 'pst-shb', 'Obesidad, diabetes, cirrosis, VIH o edad avanzada'),
      chk('hijos', 'pst-hij', 'Quiere hijos pronto'),
      chk('prostata', 'pst-pro', 'Cáncer de próstata o mama, nódulo o PSA mayor de 4'),
      chk('hematocrito', 'pst-hem', 'Hematocrito por arriba de lo normal'),
      chk('corazon', 'pst-cor', 'Infarto o EVC en 6 meses, insuficiencia cardiaca descontrolada, trombofilia o apnea grave sin tratar')
    ],
    compute: v => testosteronaLectura(v),
    format: r => formatear(r, 'Endocrine Society, 2018. Baja: menos de 264 ng/dL (9.2 nmol/L). Si tu laboratorio usa otro método, vale su límite.'),
    fragment: r => r.titulo
  },
  {
    key: 'farmacoSexual', title: 'Efecto sexual de un psicofármaco', accent: C_VERDE,
    subtitle: 'Qué hacer sin perder el control de la enfermedad',
    incompleteMsg: 'Elige el fármaco, la queja y si está estable.',
    fields: [
      sel('tipo', 'psf-tip', 'Fármaco', [{ value: 'isrs', label: 'ISRS, venlafaxina o clomipramina' }, { value: 'otroad', label: 'Bupropión, mirtazapina o agomelatina' }, { value: 'antipsicotico', label: 'Antipsicótico' }]),
      sel('queja', 'psf-que', 'Lo que más le molesta', [{ value: 'deseo', label: 'Menos deseo' }, { value: 'orgasmo', label: 'Orgasmo tardío o ausente' }, { value: 'ereccion', label: 'Disfunción eréctil' }]),
      sel('estable', 'psf-est', '¿Está estable su depresión o psicosis?', SINO),
      chk('nitrato', 'psf-nit', 'Usa nitratos'),
      chk('priapismo', 'psf-pri', 'Erección de más de 4 horas'),
      chk('suicidio', 'psf-sui', 'Ideas de suicidio o síntomas activos graves')
    ],
    compute: v => farmacoSexual(v),
    format: r => formatear(r, 'Montejo y colaboradores, 2019 y 2021. El cambio se decide con quien indicó el fármaco y con la persona.'),
    fragment: r => r.titulo
  }
];
