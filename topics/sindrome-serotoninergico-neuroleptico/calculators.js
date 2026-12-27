// topics/sindrome-serotoninergico-neuroleptico/calculators.js - Hunter, cuál de los dos, gravedad, dosis y reinicio.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   hunterSerotonina: [1] figura 4; [2] tabla 1 (qué signos bastan según la exposición) y la rigidez con fiebre sin clonus.
//   serotoninaODopamina: [1] tabla 2 y [3]. Es una cuenta de datos, no una escala validada, y así lo dice en pantalla.
//   gravedadSerotonina: [2] más de 39 °C con agitación, conciencia alterada, rigidez o sin respuesta; [1] más de 41,1 °C y dosis.
//   dosisSnm: [4] niveles y conducta; [3] dosis de bromocriptina y dantroleno. Mismos cortes que `snmGravedad` en `esquizofrenia`.
//   reinicioAntipsicotico: [4] al menos 2 semanas desde que se resolvió; [3] al menos 6 semanas si era de depósito.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_MORADO = '#5a3a6b';
const C_NARANJA = '#a8562a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const entre = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b;
const coma = (x, d = 1) => String(Number(x.toFixed(d))).replace('.', ',');
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });

/* ---------- Criterios de Hunter ---------- */

export function hunterSerotonina(v) {
  if (!['alta', 'media', 'baja', 'no'].includes(v.exposicion)) return null;
  const hayTemp = entre(v.temp, 25, 46), fiebre = hayTemp && v.temp > 38, inquieto = !!(v.agitacion || v.sudor);
  const cumple = [
    v.espontaneo && ['clonus espontáneo', true],
    v.provocado && inquieto && ['clonus provocado con agitación o sudor', false],
    v.ocular && inquieto && ['clonus ocular con agitación o sudor', true],
    v.temblor && v.reflejos && ['temblor con reflejos vivos', false],
    v.tono && fiebre && (v.ocular || v.provocado) && ['tono alto, más de 38 °C y clonus', true]
  ].filter(Boolean);
  // Tono alto sin temperatura: puede cambiar el resultado, así que no se da por negativo.
  if (v.tono && !hayTemp && !cumple.length) return null;
  const rigidoConFiebre = v.tono && fiebre;
  const alarma = rigidoConFiebre ? ['Rígido y con fiebre: tratar como grave desde ahora.'] : [];
  if (v.exposicion === 'no') return R('sin-exposicion', 'Hunter no se aplica', C_AZUL, ['Hace falta un serotoninérgico en las últimas 5 semanas.', 'Volver a preguntar por jarabe para la tos, tramadol, suplementos y drogas.', 'Buscar otra causa.', ...alarma], { positivo: false });
  if (!cumple.length) {
    if (rigidoConFiebre) return R('rigido', 'No cumple, pero no lo descarta', C_ROJO, ['La rigidez intensa puede ocultar el clonus.', ...alarma, 'Pensar también en neuroléptico maligno y en sepsis.'], { positivo: false });
    return R('negativo', 'No cumple los criterios', C_VERDE, ['Es poco probable con estos datos.', 'Volver a explorar si es reciente: puede avanzar en horas.', 'Buscar otra causa.'], { positivo: false });
  }
  const frase = `Cumple por: ${cumple.map(([t]) => t).join('; ')}.`;
  if (v.exposicion === 'baja' && !cumple.some(([, fuerte]) => fuerte)) return R('dudoso', 'Cumple, pero es dudoso', C_AMBAR, [frase, 'Con una dosis estable, estos signos solos no bastan.', 'Buscar primero sepsis, abstinencia y causas metabólicas.', 'Valorar bajar la dosis; no dar ciproheptadina por esto.', ...alarma], { positivo: true });
  return R('positivo', 'Síndrome serotoninérgico probable', C_ROJO, [frase, 'Suspender todo serotoninérgico y dar benzodiacepina si está agitado.', 'Medir la gravedad y volver a explorar cada hora.', ...(v.exposicion === 'baja' ? ['La dosis era estable: descartar otra causa a la vez.'] : []), ...alarma], { positivo: true });
}

/* ---------- ¿Serotonina o dopamina? ---------- */

export function serotoninaODopamina(v) {
  if (!v.farmaco || !v.inicio || !v.reflejos) return null;
  if (v.piel === 'seca' && v.intestino === 'quieto' && v.reflejos === 'normales') return R('anticolinergico', 'Pensar en un anticolinérgico', C_AMBAR, ['Piel seca, intestino quieto y reflejos normales no encajan con ninguno de los dos.', 'Buscar retención de orina y pupilas grandes.', 'Mientras tanto: enfriar, líquidos y benzodiacepina.']);
  const aS = [], aD = [];
  if (v.farmaco === 'serotonina') aS.push('fármaco serotoninérgico');
  if (v.farmaco === 'dopamina') aD.push('bloqueador de dopamina o suspensión de levodopa');
  if (v.inicio === 'horas') aS.push('inicio en horas'); else aD.push('inicio en días');
  if (v.reflejos === 'vivos') aS.push('reflejos vivos o clonus');
  if (v.reflejos === 'lentos') aD.push('reflejos lentos');
  if (v.tono === 'piernas') aS.push('tono alto en las piernas');
  if (v.tono === 'todo') aD.push('rigidez en todo el cuerpo');
  if (v.intestino === 'activo') aS.push('diarrea o intestino activo');
  if (v.intestino === 'quieto') aD.push('intestino quieto');
  if (v.pupilas === 'grandes') aS.push('pupilas grandes');
  if (v.pupilas === 'normales') aD.push('pupilas normales');
  const dif = aS.length - aD.length;
  const datos = [`Serotonina (${aS.length}): ${aS.join(', ') || 'ninguno'}.`, `Dopamina (${aD.length}): ${aD.join(', ') || 'ninguno'}.`];
  const cuenta = { serotonina: aS.length, dopamina: aD.length };
  if (v.farmaco === 'ninguno') return R('sin-farmaco', 'Sin un fármaco que lo explique', C_AZUL, [...datos, 'Revisar otra vez la lista, incluidos antieméticos y lo que se suspendió.', 'Buscar infección, golpe de calor, drogas y abstinencia.'], cuenta);
  if (dif >= 2 && v.farmaco !== 'dopamina') return R('serotonina', 'Se parece más al serotoninérgico', C_NARANJA, [...datos, 'Aplicar Hunter y medir la gravedad.', 'No dar bromocriptina.'], cuenta);
  if (dif <= -2 && v.farmaco !== 'serotonina') return R('dopamina', 'Se parece más al neuroléptico maligno', C_MORADO, [...datos, 'Pedir CK, potasio y creatinina. Medir la gravedad.', 'No dar clorpromazina, haloperidol ni metoclopramida.'], cuenta);
  return R('duda', 'No queda claro: tratar lo común', C_ROJO, [...datos, 'Suspender los dos tipos de fármaco, enfriar y dar benzodiacepina.', 'No dar ciproheptadina, bromocriptina ni dantroleno como prueba.', 'Llamar a toxicología.'], cuenta);
}

/* ---------- Gravedad del síndrome serotoninérgico ---------- */

export function gravedadSerotonina(v) {
  if (!entre(v.temp, 25, 46) || !['no', 'extremidades', 'tronco'].includes(v.rigidez)) return null;
  const alarma = [];
  if (v.temp > 40) alarma.push(`${coma(v.temp)} °C`);
  else if (v.temp > 39 && (v.rigidez !== 'no' || v.agitado || v.confuso || v.sinRespuesta)) alarma.push(`${coma(v.temp)} °C con rigidez, agitación, confusión o sin respuesta al enfriar`);
  if (v.rigidez === 'tronco') alarma.push('rigidez del tronco');
  if (v.respira) alarma.push('respiración difícil');
  if (v.choque) alarma.push('choque o convulsiones');
  if (alarma.length) return R('grave', 'Grave: terapia intensiva', C_ROJO, [`Por: ${alarma.join('; ')}.`,
    v.temp > 41.1 ? 'Más de 41,1 °C: relajar e intubar de inmediato.' : 'Preparar intubación y relajante no despolarizante; no esperar a 41 °C.',
    'Enfriar de forma activa y dar benzodiacepina por vena.', 'No usar succinilcolina ni antipiréticos.', 'La ciproheptadina no sustituye nada de esto.'], { nivel: 3 });
  if (v.temp > 38 || v.agitado || v.confuso || v.clonus || v.rigidez !== 'no') return R('moderado', 'Moderado: ingresar y vigilar', C_NARANJA, ['Suspender el fármaco, líquidos y benzodiacepina.',
    ...(v.temp > 38 ? ['Enfriar desde ahora.'] : []),
    'Si sigue con síntomas: ciproheptadina, 12 mg por boca o sonda y luego 2 mg cada 2 horas. Máximo de 32 mg en 24 horas.', 'Su beneficio no está demostrado.', 'Reexplorar cada hora. Más de 39 °C o rigidez nueva: tratar como grave.'], { nivel: 2 });
  return R('leve', 'Leve: suspender y observar', C_VERDE, ['Suspender o bajar el serotoninérgico.', 'Benzodiacepina si hay ansiedad o temblor molesto.', 'No necesita ciproheptadina.', 'Observar al menos 6 horas y explorar otra vez antes del alta.'], { nivel: 1 });
}

/* ---------- Neuroléptico maligno: dosis ---------- */

export function dosisSnm(v) {
  if (!entre(v.temp, 30, 45) || !entre(v.fc, 20, 260) || !['leve', 'moderada', 'grave'].includes(v.rigidez)) return null;
  const hayPeso = v.peso !== null && v.peso !== undefined && v.peso !== '';
  if (hayPeso && !entre(v.peso, 30, 250)) return null;
  const nivel = Math.max(v.temp > 40 ? 3 : v.temp >= 38 ? 2 : 1, v.fc > 120 ? 3 : v.fc >= 100 ? 2 : 1, { leve: 1, moderada: 2, grave: 3 }[v.rigidez]);
  const base = ['Suspender el bloqueador de dopamina, líquidos y enfriar.', 'Probar lorazepam, de 1 a 2 mg por vena. Vigilar la respiración.'];
  const bromo = v.duda ? 'Bromocriptina: no darla mientras pueda ser un síndrome serotoninérgico.' : 'Bromocriptina: 2,5 mg por boca o sonda, 2 o 3 veces al día. Subir 2,5 mg cada 24 horas, hasta 45 mg al día.';
  if (nivel === 1) return R('leve', 'Leve: soporte y lorazepam', C_VERDE, [...base, 'No necesita bromocriptina ni dantroleno.', 'Revalorar varias veces al día.'], { nivel });
  if (nivel === 2) return R('moderado', 'Moderado: valorar bromocriptina', C_NARANJA, [...base, bromo, 'Dantroleno: reservarlo para el cuadro grave.', 'Sin mejoría en 2 a 3 días: terapia electroconvulsiva.'], { nivel });
  let dantroleno = null, texto;
  if (v.calcio) texto = ['Dantroleno: no darlo con verapamilo ni diltiazem.'];
  else if (v.duda) texto = ['Dantroleno: no darlo mientras pueda ser un síndrome serotoninérgico.'];
  else if (!hayPeso) texto = ['Dantroleno: de 1 a 2,5 mg/kg por vena, luego 1 mg/kg cada 6 horas. Escribir el peso para calcularlo.'];
  else {
    dantroleno = { min: v.peso, max: v.peso * 2.5, cada6: v.peso, dia: v.peso * 10 };
    texto = [`Dantroleno, primera dosis: de ${coma(dantroleno.min)} a ${coma(dantroleno.max)} mg por vena.`, `Después: ${coma(dantroleno.cada6)} mg cada 6 horas. Máximo de ${coma(dantroleno.dia)} mg en 24 horas, con todo incluido.`, 'Suspenderlo cuando ceda la rigidez: daña el hígado.'];
  }
  return R('grave', 'Grave: terapia intensiva', C_ROJO, [...base, ...texto, bromo, 'Terapia electroconvulsiva pronto si no mejora.'], { nivel, dantroleno });
}

/* ---------- Reinicio del antipsicótico ---------- */

export function reinicioAntipsicotico(v) {
  if (!['oral', 'deposito'].includes(v.tipo) || !entre(v.dias, 0, 3650)) return null;
  const minimo = v.tipo === 'deposito' ? 42 : 14, faltan = Math.max(0, Math.ceil(minimo - v.dias));
  if (v.sintomas) return R('sintomas', 'Todavía no: el cuadro sigue activo', C_ROJO, ['Los días se cuentan desde que se resolvió por completo.', 'Hacen falta temperatura, tono, CK y riñón normales.', 'Agitación: benzodiacepina mientras tanto.'], { minimo });
  if (faltan) return R('esperar', `Esperar al menos ${faltan} ${faltan === 1 ? 'día' : 'días'} más`, C_AMBAR, [`Mínimo: ${minimo} días desde que se resolvió.`, 'Agitación: benzodiacepina mientras tanto.', 'Acordar con psiquiatría si de verdad lo necesita.'], { minimo, faltan });
  return R('valorar', 'Ya pasó el tiempo mínimo', C_VERDE, ['Decidir con psiquiatría si todavía lo necesita.', 'Usar un atípico distinto, en dosis baja y con subida lenta.', 'No usar un inyectable de depósito.', 'Sin deshidratación ni litio, si se puede.', 'Cerca de 30 % recae: revisar temperatura, rigidez y CK.'], { minimo, faltan: 0 });
}

/* ---------- Descriptores ---------- */

const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', label, placeholder, step, min: '0', required: false, ...(row ? { row } : {}) });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });

export const calculators = [
  {
    key: 'hunterSerotonina', title: 'Criterios de Hunter', accent: C_NARANJA,
    subtitle: '¿Es un síndrome serotoninérgico?',
    incompleteMsg: 'Elige qué tomó. Si hay tono alto, escribe también la temperatura.',
    fields: [
      sel('exposicion', 'ssn-h-exp', 'Serotoninérgico en las últimas 5 semanas', [['alta', 'Sobredosis, o dos combinados'], ['media', 'Lo inició o le subieron la dosis'], ['baja', 'Dosis estable, sin cambios'], ['no', 'Ninguno']]),
      chk('espontaneo', 'ssn-h-esp', 'Clonus espontáneo'), chk('provocado', 'ssn-h-pro', 'Clonus al flexionar el pie'), chk('ocular', 'ssn-h-ocu', 'Clonus ocular'),
      chk('agitacion', 'ssn-h-agi', 'Agitación'), chk('sudor', 'ssn-h-sud', 'Sudor abundante'),
      chk('temblor', 'ssn-h-tem', 'Temblor'), chk('reflejos', 'ssn-h-ref', 'Reflejos muy vivos'), chk('tono', 'ssn-h-ton', 'Tono alto o rigidez'),
      n('temp', 'ssn-h-grd', 'Temperatura (°C)', 'ej. 38,4', null, '0.1')
    ],
    compute: v => hunterSerotonina(v),
    format: r => formatear(r, 'Boyer 2005 y Chiew 2025. Se validó en sobredosis: en un paciente grave con dosis estables da falsos positivos.'),
    fragment: r => r.titulo
  },
  {
    key: 'serotoninaODopamina', title: '¿Serotonina o dopamina?', accent: '#7a3d5a',
    subtitle: 'Ordena los datos de cada lado',
    incompleteMsg: 'Elige al menos el fármaco, el inicio y los reflejos.',
    fields: [
      sel('farmaco', 'ssn-c-far', '¿Qué cambió?', [['serotonina', 'Un serotoninérgico'], ['dopamina', 'Antipsicótico, metoclopramida o se quitó levodopa'], ['ambos', 'De los dos tipos'], ['ninguno', 'Ninguno conocido']]),
      sel('inicio', 'ssn-c-ini', '¿En cuánto tiempo empezó?', [['horas', 'En menos de 24 horas'], ['dias', 'En días']]),
      sel('reflejos', 'ssn-c-ref', 'Reflejos', [['vivos', 'Muy vivos o con clonus'], ['normales', 'Normales'], ['lentos', 'Lentos']]),
      sel('tono', 'ssn-c-ton', 'Tono', [['piernas', 'Alto, más en las piernas'], ['todo', 'Rígido en todo el cuerpo'], ['normal', 'Normal']]),
      sel('intestino', 'ssn-c-int', 'Intestino', [['activo', 'Diarrea o ruidos aumentados'], ['normal', 'Normal'], ['quieto', 'Ruidos disminuidos o ausentes']]),
      sel('pupilas', 'ssn-c-pup', 'Pupilas', [['grandes', 'Grandes'], ['normales', 'Normales']]),
      sel('piel', 'ssn-c-pie', 'Piel', [['sudada', 'Sudada'], ['seca', 'Seca, roja y caliente']])
    ],
    compute: v => serotoninaODopamina(v),
    format: r => formatear(r, 'Datos de Boyer 2005 y Berman 2011. Es una cuenta para ordenar la exploración, no una escala validada.'),
    fragment: r => r.titulo
  },
  {
    key: 'gravedadSerotonina', title: 'Serotoninérgico: gravedad y conducta', accent: C_ROJO,
    subtitle: 'Leve, moderado o grave',
    incompleteMsg: 'Escribe la temperatura y elige la rigidez.',
    fields: [
      n('temp', 'ssn-g-grd', 'Temperatura (°C)', 'ej. 38,6', null, '0.1'),
      sel('rigidez', 'ssn-g-rig', 'Rigidez', [['no', 'No'], ['extremidades', 'En brazos o piernas'], ['tronco', 'En el tronco']]),
      chk('clonus', 'ssn-g-clo', 'Clonus'), chk('agitado', 'ssn-g-agi', 'Agitación'), chk('confuso', 'ssn-g-con', 'Confuso o difícil de despertar'),
      chk('sinRespuesta', 'ssn-g-sin', 'La temperatura no baja al enfriar'), chk('respira', 'ssn-g-res', 'Respira con dificultad'), chk('choque', 'ssn-g-cho', 'Choque o convulsiones')
    ],
    compute: v => gravedadSerotonina(v),
    format: r => formatear(r, 'Chiew 2025, Boyer 2005 y Wali 2025. Solo adultos. Si cambia de nivel, manda el peor.'),
    fragment: r => r.titulo
  },
  {
    key: 'dosisSnm', title: 'Neuroléptico maligno: gravedad y dosis', accent: C_MORADO,
    subtitle: 'Lorazepam, bromocriptina y dantroleno',
    incompleteMsg: 'Escribe temperatura y pulso, y elige la rigidez. El peso debe estar entre 30 y 250 kg.',
    fields: [
      n('temp', 'ssn-d-grd', 'Temperatura (°C)', 'ej. 39', 'a', '0.1'), n('fc', 'ssn-d-pul', 'Pulso (por minuto)', 'ej. 110', 'a'),
      sel('rigidez', 'ssn-d-rig', 'Rigidez y conciencia', [['leve', 'Rigidez leve'], ['moderada', 'Rigidez moderada o confusión'], ['grave', 'Rigidez intensa o coma']]),
      n('peso', 'ssn-d-pes', 'Peso (kg), para el dantroleno (opcional)', 'ej. 70', null, '0.1'),
      chk('calcio', 'ssn-d-cal', 'Recibe verapamilo o diltiazem'), chk('duda', 'ssn-d-dud', 'Aún puede ser un síndrome serotoninérgico')
    ],
    compute: v => dosisSnm(v),
    format: r => formatear(r, 'Niveles de Rogers 2023; dosis de Berman 2011, apoyadas en series pequeñas. Solo adultos. Que otra persona revise la dosis.'),
    fragment: r => r.titulo
  },
  {
    key: 'reinicioAntipsicotico', title: '¿Ya se puede reiniciar el antipsicótico?', accent: '#3d6b6b',
    subtitle: 'Después de un neuroléptico maligno',
    incompleteMsg: 'Elige cómo lo recibía y escribe los días desde que se resolvió.',
    fields: [
      sel('tipo', 'ssn-r-tip', '¿Cómo recibía el antipsicótico?', [['oral', 'Por boca o inyección de acción corta'], ['deposito', 'Inyectable de depósito']]),
      n('dias', 'ssn-r-dia', 'Días desde que se resolvió', 'ej. 10'),
      chk('sintomas', 'ssn-r-sin', 'Aún hay fiebre, rigidez o CK alta')
    ],
    compute: v => reinicioAntipsicotico(v),
    format: r => formatear(r, 'Rogers 2023 y Berman 2011. El tiempo es un mínimo, no una autorización.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
