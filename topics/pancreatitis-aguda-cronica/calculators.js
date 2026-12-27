// topics/pancreatitis-aguda-cronica/calculators.js - gravedad (Atlanta revisada), BISAP con SRIS, líquidos iniciales y enzimas.
// Fuentes, con los números de bibliografia[] en content.js: [2] iLATAM-AP 2026 (tabla 2, preguntas 6 a 8), [4] WSES 2019 (componentes del BISAP),
//   [1] ACG 2024 (falla orgánica), [6] HaPanEU 2017 y [7] guía europea de insuficiencia exocrina 2025 (elastasa y dosis).
// SRIS: 2 o más de 4, con los cortes habituales. La tabla 4 de [1] trae erratas («más de 2 criterios», «temperatura >36») y no se copió.
// BUN: urea en mg/dL / 2.14.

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
const miles = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/* ---------- Gravedad: Atlanta revisada ---------- */

export function gravedadAtlanta(v) {
  if (!['no', 'reciente', 'transitoria', 'persistente'].includes(v.falla)) return null;
  const { falla, local, sistemica, infectada } = v, d = [];
  const inf = infectada ? ['Necrosis infectada: antibiótico que penetre al páncreas. Drenaje si no mejora, de preferencia después de 4 semanas.'] : [];
  if (falla === 'persistente') {
    d.push('Falla orgánica de más de 48 horas: <strong>terapia intensiva</strong>.', ...inf);
    if (infectada) d.push('Falla persistente con necrosis infectada: es el grupo con mayor mortalidad. La otra clasificación (por determinantes) la llama «crítica».');
    return R('grave', 'Pancreatitis aguda grave', C_ROJO, d, { critica: !!infectada });
  }
  if (falla === 'reciente') return R('pendiente', 'Falla orgánica: aún no se puede clasificar', C_NARANJA, ['Es moderadamente grave si se resuelve en 48 horas, y grave si dura más.', 'Mientras tanto, vigilar como grave. Terapia intensiva si no responde a la reanimación inicial.', ...inf]);
  if (falla === 'transitoria' || local || sistemica || infectada) {
    if (falla === 'transitoria') d.push('Falla orgánica que se resolvió en 48 horas o menos.');
    if (local || infectada) d.push('Hay complicación local.');
    if (sistemica) d.push('Hay complicación sistémica.');
    d.push(...inf);
    if (infectada) d.push('La clasificación por determinantes ya la considera grave. Terapia intensiva si hay repercusión sistémica.');
    d.push('Prevenir trombosis con heparina si no hay riesgo de sangrado.');
    return R('moderada', 'Pancreatitis aguda moderadamente grave', C_AMBAR, d, { critica: false });
  }
  return R('leve', 'Pancreatitis aguda leve', C_VERDE, ['Sin falla orgánica ni complicaciones.', 'Dieta blanda o sólida en cuanto tenga hambre.', 'Si es biliar: quitar la vesícula en este mismo ingreso.', 'Vigilar 48 horas: todavía puede empeorar.']);
}

/* ---------- BISAP y SRIS ---------- */

export function bisap(v) {
  if (!entre(v.edad, 16, 110) || !entre(v.nitro, 0.5, 700) || !['bun', 'urea'].includes(v.unidad)) return null;
  if (!entre(v.temp, 25, 45) || !entre(v.fc, 20, 250) || !entre(v.fr, 4, 80) || !entre(v.leucos, 0.1, 200)) return null;
  const bun = v.unidad === 'urea' ? v.nitro / 2.14 : v.nitro;
  const sris = (v.temp > 38 || v.temp < 36 ? 1 : 0) + (v.fc > 90 ? 1 : 0) + (v.fr > 20 || v.paco2 ? 1 : 0) + (v.leucos > 12 || v.leucos < 4 || v.bandas ? 1 : 0);
  const haySris = sris >= 2;
  const suma = [[bun > 25, 'BUN mayor de 25 mg/dL'], [!!v.mental, 'estado mental alterado'], [haySris, 'SRIS'], [v.edad > 60, 'más de 60 años'], [!!v.derrame, 'derrame pleural']].filter(x => x[0]).map(x => x[1]);
  const p = suma.length, x = { puntos: p, sris, bun: Math.round(bun * 10) / 10 };
  const d = [p ? `Suma: ${suma.join(', ')}.` : 'Ningún componente positivo.', `SRIS: ${sris} de 4 criterios.` + (v.unidad === 'urea' ? ` BUN calculado: ${x.bun} mg/dL.` : '')];
  if (v.mental) d.push('El estado mental alterado puede ser ya falla orgánica: revisar presión, oxígeno y creatinina.');
  if (p >= 3) return R('alto', `BISAP ${p} de 5: se espera grave`, C_ROJO, [...d, '<strong>Cuidados intermedios</strong> o vigilancia estrecha. Terapia intensiva si hay falla orgánica que no responde.', 'Repetir signos, diuresis, BUN y hematocrito en las primeras 6 horas.'], x);
  if (haySris || p === 2) return R('medio', `BISAP ${p} de 5: vigilar de cerca`, C_AMBAR, [...d, haySris ? 'Con SRIS, de preferencia cama con monitor. Si persiste más de 48 horas, el riesgo sube.' : 'En una serie, 2 puntos ya anunciaban gravedad.', 'Repetir signos, BUN y hematocrito en las primeras 6 horas.'], x);
  return R('bajo', `BISAP ${p} de 5: riesgo bajo`, C_VERDE, [...d, 'No descarta que empeore. Revalorar durante 48 horas.'], x);
}

/* ---------- Líquidos iniciales ---------- */

export function liquidosPA(v) {
  if (!entre(v.peso, 30, 250)) return null;
  const ritmo = Math.round(v.peso * 1.5), bolo = Math.round(v.peso * 10), dia = ritmo * 24, x = { ritmo, bolo, dia };
  if (v.sobrecarga) return R('sobrecarga', 'Sobrecarga: bajar o suspender los líquidos', C_ROJO, ['No pasar bolo, aunque el BUN esté alto.', 'Valorar oxígeno, ultrasonido y diurético según el caso.', `Para referencia, el ritmo habitual sería de ${ritmo} mL/h.`], x);
  const d = [], cuida = v.riesgo ? ['Cardiopatía o enfermedad renal: revisar datos de sobrecarga con cada ajuste, sobre todo tras el bolo.'] : [];
  if (v.hipovolemia) d.push(`<strong>Bolo:</strong> ${miles(bolo)} mL de Ringer lactato en 2 horas. Repetir solo si sigue hipovolémico.`);
  d.push(`<strong>${v.hipovolemia ? 'Después' : 'Infusión'}:</strong> ${ritmo} mL/h de Ringer lactato (${miles(dia)} mL en 24 horas).`);
  if (!v.hipovolemia) d.push('Sin hipovolemia no se pasa bolo.');
  if (v.tendencia === 'sube') d.push('BUN o hematocrito en ascenso: buscar hipovolemia y revalorar pronto. No subir el ritmo a ciegas.');
  if (v.tendencia === 'baja') d.push('BUN y hematocrito en descenso: buena señal. Reducir cuando tolere la vía oral.');
  d.push(...cuida, 'Revalorar en las primeras 6 horas y varias veces durante 24 a 48 horas.', 'Evitar almidones.');
  return R(v.hipovolemia ? 'bolo' : 'base', v.hipovolemia ? 'Bolo y ritmo moderado' : 'Ritmo moderado, sin bolo', v.hipovolemia ? C_NARANJA : C_AZUL, d, x);
}

/* ---------- Elastasa fecal y enzimas ---------- */

export function enzimas(v) {
  if (!['pancreas', 'seguro', 'ninguno'].includes(v.contexto)) return null;
  if (dado(v.elastasa) && !entre(v.elastasa, 0, 2000)) return null;
  if (!entre(v.capsula, 1000, 80000)) return null;
  const e = v.elastasa, cap = v.capsula, comida = Math.ceil(40000 / cap), colacion = Math.ceil(20000 / cap), d = [], x = { comida, colacion };
  const dosis = [
    `<strong>Con cada comida:</strong> ${comida} cápsula${comida > 1 ? 's' : ''} (${miles(comida * cap)} unidades de lipasa).`,
    `<strong>Con cada colación:</strong> ${colacion} cápsula${colacion > 1 ? 's' : ''} (${miles(colacion * cap)} unidades).`,
    'Repartirlas durante la comida, no en ayunas.'
  ];
  if (dado(e)) d.push(`Elastasa de ${e} µg/g: ` + (e < 200 ? 'baja (corte más usado: 200).' : e > 500 ? 'descarta insuficiencia exocrina.' : 'no confirma ni descarta del todo.'));
  if (v.liquidas && dado(e) && e < 200) d.push('Heces líquidas: la elastasa puede salir baja por dilución. Repetir en heces formadas.');
  if (v.tratado) return R('respuesta', 'Sin respuesta: revisar antes de cambiar', C_NARANJA, [...d, 'Primero: ¿las toma con la comida y en cada comida?', `Después: duplicar o triplicar. Serían ${comida * 2} a ${comida * 3} cápsulas por comida.`, 'O agregar un inhibidor de la bomba de protones.', 'Si sigue igual, buscar otra causa, como sobrecrecimiento bacteriano.'], x);
  if (v.contexto === 'seguro') return R('tratar', 'Tratar sin esperar la elastasa', C_AZUL, [...d, 'Aquí la insuficiencia exocrina pasa de 90 %.', ...dosis], x);
  if (v.contexto === 'pancreas') {
    if (dado(e) && e > 500) return R('descarta', 'La elastasa no apoya insuficiencia exocrina', C_VERDE, [...d, v.sintomas ? 'Buscar otra causa de los síntomas.' : 'Repetir cada año o si aparecen síntomas.'], x);
    if (v.sintomas || (dado(e) && e < 200 && !v.liquidas)) return R('tratar', 'Dar enzimas', C_AZUL, [...d, ...dosis, 'Medir peso, vitaminas A, D, E y K, zinc, magnesio y densidad ósea.'], x);
    if (dado(e) && e < 200) return R('repetir', 'Repetir la elastasa en heces formadas', C_AMBAR, [...d, 'Sin síntomas no urge tratar. Valorar peso y vitaminas.'], x);
    return R('vigilar', dado(e) ? 'Sin datos para tratar hoy' : 'Falta la elastasa fecal', dado(e) ? C_VERDE : C_AMBAR, [...d, 'Revisar peso y vitaminas. Repetir cada año o si aparecen síntomas.'], x);
  }
  if (dado(e) && e < 200) return R('dudosa', 'Elastasa baja sin enfermedad del páncreas conocida', C_MORADO, [...d, 'Con poca sospecha previa abundan los falsos positivos.', 'Buscar la causa: imagen de páncreas, y descartar enfermedad celiaca y otras diarreas crónicas.', 'Una prueba con enzimas puede ayudar si la duda sigue.'], x);
  return R('otra', dado(e) ? 'Insuficiencia exocrina poco probable' : 'Falta la elastasa fecal', dado(e) ? C_VERDE : C_AMBAR, [...d, v.sintomas ? 'Estudiar otras causas de diarrea crónica.' : 'Sin síntomas ni enfermedad del páncreas, no hace falta buscarla.'], x);
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, label, type: 'checkbox' });
const sel = (name, id, label, options, vacio = 'Elige') => ({ name, id, label, type: 'select', options: [{ value: '', label: vacio }, ...options.map(([value, l]) => ({ value, label: l }))], required: false });
const n = (name, id, label, placeholder, row, extra = {}) => ({ name, id, label, type: 'number', placeholder, step: 'any', required: false, ...(row ? { row } : {}), ...extra });

export const calculators = [
  {
    key: 'gravedadAtlanta', title: 'Gravedad de la pancreatitis aguda', accent: '#8c2e3a',
    subtitle: 'Clasificación de Atlanta revisada. Describe lo que ya ocurrió.',
    incompleteMsg: 'Falta elegir si hay falla orgánica.',
    fields: [
      sel('falla', 'pan-g-falla', 'Falla orgánica', [['no', 'No'], ['reciente', 'Sí, con menos de 48 horas y sigue'], ['transitoria', 'Sí, se resolvió en 48 horas o menos'], ['persistente', 'Sí, más de 48 horas']]),
      chk('local', 'pan-g-local', 'Necrosis, colección o seudoquiste'),
      chk('infectada', 'pan-g-inf', 'Necrosis infectada, confirmada o muy sospechosa'),
      chk('sistemica', 'pan-g-sist', 'Se descompensó una enfermedad previa')
    ],
    compute: gravedadAtlanta,
    format: r => formatear(r, 'Falla orgánica, en términos sencillos: presión sistólica menor de 90 mmHg, PaO2 menor de 60 mmHg o creatinina mayor de 2 mg/dL tras hidratar.'),
    fragment: r => r.titulo
  },
  {
    key: 'bisapPA', title: 'BISAP y SRIS al ingreso', accent: '#a8562a',
    subtitle: 'Anuncia la gravedad en las primeras 24 horas.',
    incompleteMsg: 'Faltan edad, BUN o urea, o signos vitales, o algún valor está fuera de rango.',
    fields: [
      n('edad', 'pan-b-edad', 'Edad (años)', 'Ej. 64', null, { min: 0 }),
      n('nitro', 'pan-b-nit', 'BUN o urea (mg/dL)', 'Ej. 28', 'b', { min: 0 }),
      { ...sel('unidad', 'pan-b-uni', '¿Cuál reporta?', [['bun', 'BUN'], ['urea', 'Urea']]), row: 'b' },
      n('temp', 'pan-b-temp', 'Temperatura (°C)', 'Ej. 38.2', 'c', { min: 0 }),
      n('fc', 'pan-b-fc', 'Pulso', 'Ej. 104', 'c', { min: 0 }),
      n('fr', 'pan-b-fr', 'Respiraciones', 'Ej. 22', 'd', { min: 0 }),
      n('leucos', 'pan-b-leu', 'Leucocitos (miles)', 'Ej. 14.2', 'd', { min: 0 }),
      chk('paco2', 'pan-b-pco', 'PaCO2 menor de 32 mmHg'),
      chk('bandas', 'pan-b-ban', 'Bandas mayores de 10 %'),
      chk('mental', 'pan-b-men', 'Estado mental alterado'),
      chk('derrame', 'pan-b-der', 'Derrame pleural en la imagen')
    ],
    compute: bisap,
    format: r => formatear(r, 'Probabilidad de pancreatitis grave: 47 % si es positivo y 6 % si es negativo. Acierta más cuando dice que será leve.'),
    fragment: r => r.titulo
  },
  {
    key: 'liquidosPA', title: 'Líquidos en las primeras horas', accent: '#3d5a73',
    subtitle: 'Adultos con pancreatitis aguda. Ringer lactato.',
    incompleteMsg: 'Falta el peso, entre 30 y 250 kg.',
    fields: [
      n('peso', 'pan-l-peso', 'Peso (kg)', 'Ej. 70', 'a', { min: 0 }),
      { ...sel('tendencia', 'pan-l-ten', 'BUN y hematocrito', [['baja', 'Van bajando'], ['sube', 'Alguno va subiendo']], 'Sin segundo control'), row: 'a' },
      chk('hipovolemia', 'pan-l-hip', 'Datos de hipovolemia'),
      chk('riesgo', 'pan-l-rie', 'Cardiopatía o enfermedad renal'),
      chk('sobrecarga', 'pan-l-sob', 'Datos de sobrecarga de líquidos')
    ],
    compute: liquidosPA,
    format: r => formatear(r, '1.5 mL/kg/h, con bolo de 10 mL/kg solo si hay hipovolemia. En obesidad importante, ajustar con criterio: la guía no aclara qué peso usar.'),
    fragment: r => `${r.titulo}: ${r.ritmo} mL/h`
  },
  {
    key: 'enzimasPan', title: 'Elastasa fecal y enzimas', accent: '#3f6b52',
    subtitle: 'Adultos. Lee la elastasa y calcula cápsulas por comida.',
    incompleteMsg: 'Faltan el contexto o las unidades por cápsula, o algún valor está fuera de rango.',
    fields: [
      sel('contexto', 'pan-e-ctx', 'Enfermedad del páncreas', [['pancreas', 'Pancreatitis crónica o necrosante'], ['seguro', 'Cáncer de la cabeza, Whipple o pancreatectomía total'], ['ninguno', 'Ninguna conocida']]),
      n('elastasa', 'pan-e-ela', 'Elastasa fecal (µg/g)', 'Si la tiene', 'a', { min: 0 }),
      n('capsula', 'pan-e-cap', 'Lipasa por cápsula (unidades)', 'Ej. 25000', 'a', { min: 0 }),
      chk('sintomas', 'pan-e-sin', 'Heces grasosas o pérdida de peso'),
      chk('liquidas', 'pan-e-liq', 'La muestra era líquida'),
      chk('tratado', 'pan-e-tra', 'Ya toma enzimas y no mejora')
    ],
    compute: enzimas,
    format: r => formatear(r, 'Dosis inicial: 40 000 a 50 000 unidades de lipasa por comida y la mitad por colación. La de fibrosis quística es distinta. La mayoría son de origen porcino: avisarlo.'),
    fragment: r => r.titulo
  }
];
