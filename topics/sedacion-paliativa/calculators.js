// topics/sedacion-paliativa/calculators.js - ¿Es refractario?, dosis inicial de midazolam, velocidad de la bomba y ajuste.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   sintomaRefractario: [1] las tres condiciones, sufrimiento existencial y pronóstico; [5] consentimiento por escrito.
//   midazolamInicio: [1] tabla 1 (bolo, repetición, 1 mg/h, ajuste cada 1 a 2 h, más de 10 mg/h); [3] 0,5 a 1 mg/h en mayores de 65 años.
//   bombaMidazolam: aritmética. El límite de 5 mg/mL es la ampolla más concentrada que se vende; no viene en bibliografia[].
//   ajusteSedacion: [1] metas de RASS-PAL y dosis mínima que alivia; [3] cambios de 0,5 a 1 mg/h; [7] medir la incomodidad además de la escala.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const es = x => typeof x === 'number' && Number.isFinite(x);
const num = x => es(x) && x > 0;
const coma = (x, d = 2) => String(Number(x.toFixed(d))).replace('.', ',');

/* ---------- ¿Es refractario? ---------- */

export function sintomaRefractario(v) {
  if (!v.tipo || !v.tiempo) return null;
  const cond = [['noalivia', 'lo que queda no aliviaría lo suficiente'], ['tarda', 'no aliviaría a tiempo'], ['efectos', 'causaría efectos intolerables']].filter(([k]) => v[k]).map(([, t]) => t);
  const falta = [];
  if (!v.causas) falta.push('Buscar causas que se corrigen: dosis, vía, vejiga, recto y fármacos.');
  if (!cond.length) falta.push('Cumplir al menos una de las tres condiciones.');
  if (!v.intolerable) falta.push('Que la persona diga que ya no lo tolera, o que se vea sufrimiento intenso si no puede hablar.');
  if (v.urgencia) return { clave: 'urgencia', titulo: 'Urgencia: aliviar en minutos', color: C_ROJO, detalle: ['Si no se puede revertir, o la persona no quiere que se intente: no esperar a una junta.', 'Midazolam en bolo y repetir hasta que descanse.', 'Quedarse con la persona y llamar a paliativos mientras tanto.', 'Respetar lo que haya pedido antes. Anotar la decisión y a quién se informó.'] };
  if (falta.length) return { clave: 'todavia-no', titulo: 'Todavía no se puede llamar refractario', color: C_AMBAR, detalle: [...falta, 'Llamar a cuidados paliativos hoy si el sufrimiento es intenso.'] };
  const paso = [];
  if (!v.equipo) paso.push('Pedir la opinión de cuidados paliativos, aunque sea por teléfono.');
  if (!v.consentimiento) paso.push('Falta el consentimiento por escrito, con dos testigos. Si no puede decidir, lo da quien la representa.');
  const cumple = `Cumple: ${cond.join('; ')}.`;
  if (v.tipo === 'existencial') return { clave: 'existencial', titulo: 'Sufrimiento existencial: más cautela', color: C_ROJO, detalle: [cumple, 'Valoración por psicología, trabajo social o apoyo espiritual, con paliativos.', 'Si se decide sedar, empezar con una sedación temporal y despertarla.', 'Antes de una sedación profunda y continua: comité de bioética.', ...paso] };
  if (v.tiempo === 'meses') return { clave: 'temporal', titulo: 'Refractario, con meses por delante', color: C_AMBAR, detalle: [cumple, 'Opción: sedación temporal, de menos de 48 horas, y volver a valorar.', 'La sedación profunda y continua se reserva para los últimos días.', 'Decidir aparte la hidratación.', ...paso] };
  return { clave: v.tiempo === 'horas' ? 'dias' : 'semanas', titulo: 'Se puede proponer sedación paliativa', color: C_VERDE, detalle: [cumple, 'Empezar por la sedación ligera y profundizar solo si no alivia.', ...(v.tiempo === 'semanas' ? ['Con más de 2 semanas por delante es discutida: preferir la temporal.'] : []), 'Decidir aparte la hidratación.', 'Dar tiempo para despedirse.', ...paso] };
}

/* ---------- Midazolam: dosis inicial ---------- */

// Bolos de [1], tabla 1, en mg.
const BOLO = { ligera: { sc: [2.5, 2.5], iv: [1.25, 1.25] }, profunda: { sc: [5, 10], iv: [2.5, 5] } };
const rango = ([a, b]) => a === b ? coma(a) : `${coma(a)} a ${coma(b)}`;

export function midazolamInicio(v) {
  if (!v.meta || !v.via) return null;
  const b = BOLO[v.meta][v.via], medio = b.map(x => Math.floor(x / 2 * 20 + 1e-9) / 20).map(x => x < 1 ? Math.floor(x * 10 + 1e-9) / 10 : x), espera = v.via === 'sc' ? 20 : 5;
  const inf = v.fragil ? [0.5, 1] : [1, 1];
  return { clave: `${v.meta}-${v.via}${v.fragil ? '-fragil' : ''}`, bolo: b, medio, infusion: inf, titulo: `Bolo de ${rango(b)} mg ${v.via === 'sc' ? 'bajo la piel' : 'por vena, lento'}`, color: v.meta === 'profunda' ? C_ROJO : C_AMBAR, detalle: [
    ...(v.fragil && b[0] !== b[1] ? ['Es mayor o frágil: usar la cifra menor.'] : []),
    `Si no alivia en ${espera} minutos: repetir la mitad, ${rango(medio)} mg.`,
    `Infusión: ${rango(inf)} mg por hora.`,
    v.fragil ? 'Subir de 0,5 a 1 mg por hora, cada 1 a 2 horas, si no descansa.' : 'Ajustar cada 1 a 2 horas, junto con otro bolo, si no descansa.',
    v.meta === 'ligera' ? 'Meta: tranquila y que responda a la voz (RASS-PAL de &minus;1 a &minus;3).' : 'Meta: alivio, aunque ya no responda a la voz (RASS-PAL de &minus;4 a &minus;5).',
    'Mirarla cada 20 minutos hasta que esté cómoda.',
    'Seguir con el opioide que ya usaba.',
    ...(v.meta === 'profunda' ? ['Solo si la ligera falló o no hay tiempo de probarla.'] : [])] };
}

/* ---------- Bomba de midazolam ---------- */

export function bombaMidazolam(v) {
  if (!num(v.mg) || !num(v.ml) || !num(v.dosis)) return null;
  if (v.mg > 1000 || v.ml > 1000 || v.dosis > 100) return null;
  const c = v.mg / v.ml;
  if (c > 5) return { clave: 'imposible', concentracion: c, titulo: 'Revisar los datos', color: C_ROJO, detalle: [`Da ${coma(c)} mg por mL. La ampolla más concentrada tiene 5 mg por mL.`, 'El volumen debe ser el total: fármaco más diluyente.'] };
  const vel = v.dosis / c, horas = v.mg / v.dosis;
  if (vel < 0.1) return { clave: 'muy-lenta', concentracion: c, velocidad: vel, titulo: `${coma(vel, 3)} mL por hora: demasiado lento para la bomba`, color: C_ROJO, detalle: [`Concentración: ${coma(c)} mg por mL.`, 'Preparar una mezcla más diluida.'] };
  return { clave: v.dosis > 10 ? 'alta' : 'normal', concentracion: c, velocidad: vel, horas, dia: v.dosis * 24, titulo: `Bomba a ${coma(vel)} mL por hora`, color: v.dosis > 10 ? C_ROJO : C_VERDE, detalle: [
    `Concentración: ${coma(c)} mg por mL. Da ${coma(v.dosis)} mg por hora.`,
    `La mezcla dura ${coma(horas, 1)} horas.`, `En 24 horas: ${coma(v.dosis * 24, 1)} mg.`,
    ...(v.dosis > 10 ? ['Más de 10 mg por hora: no solo subir. Valorar añadir levomepromazina, con paliativos.'] : [])] };
}

/* ---------- Ajuste ---------- */

export function ajusteSedacion(v) {
  const rass = v.rass === '' || v.rass == null ? null : Number(v.rass);
  if (rass === null || !v.meta || !v.comoda) return null;
  if (es(v.dosis) && (v.dosis < 0 || v.dosis > 100)) return null;
  const alta = es(v.dosis) && v.dosis >= 10, estado = `RASS-PAL de ${rass > 0 ? '+' : rass < 0 ? '&minus;' : ''}${Math.abs(rass)}.`;
  const piso = v.meta === 'ligera' ? -3 : -5;
  if (v.comoda === 'si') {
    if (rass < piso) return { clave: 'bajar', titulo: 'Cómoda, pero más dormida de lo acordado', color: C_AMBAR, detalle: [estado, 'Bajar la infusión y volver a mirar.', 'Si al bajar vuelve el sufrimiento, regresar a la dosis anterior.', 'Preguntarse si ya duerme así por la propia enfermedad.'] };
    return { clave: 'seguir', titulo: 'Está cómoda: dejar la misma dosis', color: C_VERDE, detalle: [estado, ...(rass > -1 ? ['Está despierta y cómoda: no hace falta dormirla más.'] : []), ...(v.meta === 'profunda' && rass > -4 ? ['No hace falta llegar a una sedación profunda si ya descansa.'] : []), 'Revisarla al menos 3 veces al día.', 'Mantener opioide, cuidado de la boca, cambios de postura y vejiga.'] };
  }
  const causa = 'Buscar dolor, vejiga llena, tapón de heces, aguja tapada o abstinencia.';
  if (v.paradojica) return { clave: 'paradojica', titulo: '¿Se agitó más con el midazolam?', color: C_ROJO, detalle: [estado, causa, 'Puede ser agitación paradójica: no seguir subiendo.', 'Llamar a paliativos para añadir o cambiar a levomepromazina.'] };
  if (rass <= -4) return { clave: 'profunda-incomoda', titulo: 'Muy dormida, pero sigue incómoda', color: C_ROJO, detalle: [estado, 'Estar dormida no garantiza estar cómoda.', causa, 'Dar un rescate del opioide si hay gesto de dolor o falta de aire.', 'Llamar a paliativos antes de añadir otro sedante.'] };
  if (alta) return { clave: 'segunda-linea', titulo: 'No basta el midazolam', color: C_ROJO, detalle: [estado, causa, 'Ya va en unos 10 mg por hora: valorar levomepromazina, junto con el midazolam.', 'Llamar a paliativos ahora.'] };
  return { clave: 'subir', titulo: 'Sigue sufriendo: ajustar ahora', color: C_AMBAR, detalle: [estado, causa, 'Dar otro bolo: la mitad del inicial.', 'Subir la infusión de 0,5 a 1 mg por hora. Ajustar cada 1 a 2 horas.', 'Mirarla cada 20 minutos hasta que descanse.', ...(v.meta === 'ligera' && rass <= -3 ? ['Ya está en el límite de la ligera: hablar de una sedación más profunda.'] : [])] };
}

/* ---------- Descriptores ---------- */

const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', label, placeholder, step, min: '0', required: false, ...(row ? { row } : {}) });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });
const METAS = [['ligera', 'Ligera: que responda a la voz'], ['profunda', 'Profunda: dormida del todo']];

export const calculators = [
  {
    key: 'sintomaRefractario', title: '¿Es un síntoma refractario?', accent: '#4a4a7a',
    subtitle: 'Antes de proponer sedación',
    incompleteMsg: 'Elige el tipo de sufrimiento y cuánto tiempo parece quedar.',
    fields: [
      sel('tipo', 'sdp-r-tip', '¿Qué la hace sufrir?', [['fisico', 'Un síntoma físico, con o sin angustia'], ['existencial', 'Sobre todo miedo, vacío o falta de sentido']]),
      sel('tiempo', 'sdp-r-tie', '¿Cuánto tiempo parece quedar?', [['horas', 'Horas o días'], ['semanas', 'Semanas'], ['meses', 'Meses']]),
      chk('urgencia', 'sdp-r-urg', 'Sangrado masivo, asfixia o crisis terminal ahora'),
      chk('causas', 'sdp-r-cau', 'Ya busqué y traté lo que se corrige'),
      chk('noalivia', 'sdp-r-noa', 'Lo que queda no aliviaría lo suficiente'), chk('tarda', 'sdp-r-tar', 'Lo que queda no aliviaría a tiempo'), chk('efectos', 'sdp-r-efe', 'Lo que queda causaría efectos intolerables'),
      chk('intolerable', 'sdp-r-int', 'La persona dice que no lo tolera, o se ve sufrir'), chk('equipo', 'sdp-r-equ', 'Cuidados paliativos ya opinó'), chk('consentimiento', 'sdp-r-con', 'Hay consentimiento por escrito')
    ],
    compute: v => sintomaRefractario(v),
    format: r => formatear(r, 'Recomendaciones alemanas 2024, ESMO 2021 y Ley General de Salud de México. Ayuda a ordenar la decisión; no la toma. En otro país, revisa la ley local.'),
    fragment: r => r.titulo
  },
  {
    key: 'midazolamInicio', title: 'Midazolam: dosis inicial', accent: '#8c3a5a',
    subtitle: 'Bolo, repetición e infusión',
    incompleteMsg: 'Elige la meta y la vía.',
    fields: [
      sel('meta', 'sdp-m-met', '¿Qué sedación buscas?', METAS),
      sel('via', 'sdp-m-via', '¿Por qué vía?', [['sc', 'Subcutánea'], ['iv', 'Intravenosa']]),
      chk('fragil', 'sdp-m-fra', 'Mayor de 65 años o frágil')
    ],
    compute: v => midazolamInicio(v),
    format: r => formatear(r, 'Recomendaciones alemanas 2024 y guía para mayores de 65 años 2026. Solo adultos, para sedación paliativa ya acordada. Que otra persona revise la dosis.'),
    fragment: r => r.titulo
  },
  {
    key: 'bombaMidazolam', title: 'Bomba de midazolam', accent: '#3d5a73',
    subtitle: 'De mg por hora a mL por hora',
    incompleteMsg: 'Escribe los mg, el volumen total y la dosis por hora.',
    fields: [
      n('mg', 'sdp-b-mgs', 'Midazolam en la mezcla (mg)', 'ej. 50', 'a'), n('ml', 'sdp-b-mls', 'Volumen total (mL)', 'ej. 50', 'a'),
      n('dosis', 'sdp-b-dos', 'Dosis (mg por hora)', 'ej. 1', null, '0.1')
    ],
    compute: v => bombaMidazolam(v),
    format: r => formatear(r, 'Es una cuenta: dosis entre concentración. El volumen total incluye el fármaco. Que otra persona la repita antes de programar la bomba.'),
    fragment: r => r.titulo
  },
  {
    key: 'ajusteSedacion', title: 'RASS-PAL y ajuste de la dosis', accent: '#4a6b5a',
    subtitle: 'Seguir, subir o bajar',
    incompleteMsg: 'Elige la meta, cómo responde y si está cómoda.',
    fields: [
      sel('meta', 'sdp-a-met', '¿Qué se acordó?', METAS),
      sel('rass', 'sdp-a-ras', '¿Cómo responde ahora?', [['4', '+4 Combativa'], ['3', '+3 Muy agitada'], ['2', '+2 Agitada'], ['1', '+1 Inquieta'], ['0', '0 Despierta y tranquila'], ['-1', '−1 Somnolienta: abre los ojos a la voz más de 10 segundos'], ['-2', '−2 Abre los ojos a la voz menos de 10 segundos'], ['-3', '−3 Se mueve a la voz, sin mirar'], ['-4', '−4 Solo responde al tacto'], ['-5', '−5 No responde']]),
      sel('comoda', 'sdp-a-com', '¿Se ve cómoda?', [['si', 'Sí: cara y cuerpo relajados'], ['no', 'No: ceño, quejido, tensión o inquietud']]),
      n('dosis', 'sdp-a-dos', 'Midazolam actual (mg por hora)', 'ej. 1', null, '0.1'),
      chk('paradojica', 'sdp-a-par', 'Se agitó más después del midazolam')
    ],
    compute: v => ajusteSedacion(v),
    format: r => formatear(r, 'Recomendaciones alemanas 2024, guía para mayores de 65 años 2026 y Rijpstra 2024. La comodidad manda sobre el número de la escala.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
