// topics/reacciones-adversas-farmacovigilancia/calculators.js - causalidad, conducta con el fármaco, plazo y calidad del reporte.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   naranjo: [6] tablas 2a y 2b. causalidadOms: [8] punto 8.1.7.1 y [6] tabla 1. conductaRam: [1, 2, 12, 13, 14, 15].
//   plazoNotificar: [8] punto 8.1.5.1 y [9] tablas 1 y 2 de 2020. gradoReporte: [8] puntos 8.1.3 y 8.1.4.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_CAFE = '#7a4a2e';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const minus = s => s.charAt(0).toLowerCase() + s.slice(1);

/* ---------- Naranjo ---------- */
// [clave, pregunta, puntos si sí, puntos si no]
export const PREGUNTAS_NARANJO = [
  ['previos', '1. ¿Hay reportes previos concluyentes de esta reacción?', 1, 0],
  ['despues', '2. ¿Apareció después de dar el fármaco?', 2, -1],
  ['mejoro', '3. ¿Mejoró al suspenderlo o con un antídoto específico?', 1, 0],
  ['repite', '4. ¿Reapareció al volver a darlo?', 2, -1],
  ['otra', '5. ¿Hay otra causa que la explique por sí sola?', -1, 2],
  ['placebo', '6. ¿Reapareció con un placebo?', -1, 1],
  ['nivel', '7. ¿El nivel del fármaco era tóxico?', 1, 0],
  ['dosis', '8. ¿Empeoró al subir la dosis o mejoró al bajarla?', 1, 0],
  ['similar', '9. ¿Ya tuvo una reacción parecida con ese fármaco o uno similar?', 1, 0],
  ['objetiva', '10. ¿Se confirmó con un dato objetivo?', 1, 0]
];
export function naranjo(v = {}) {
  if (!v.despues || !v.otra) return null;
  let puntos = 0, sinDato = 0;
  for (const [k, , si, no] of PREGUNTAS_NARANJO) {
    if (v[k] === 'si') puntos += si; else if (v[k] === 'no') puntos += no; else sinDato++;
  }
  const [clave, cat, color] = puntos >= 9 ? ['definitiva', 'Definitiva', C_ROJO] : puntos >= 5 ? ['probable', 'Probable', C_ROJO] : puntos >= 1 ? ['posible', 'Posible', C_AMBAR] : ['dudosa', 'Dudosa', C_AZUL];
  const detalle = [];
  if (v.despues === 'no') detalle.push('El síntoma empezó antes del fármaco. Buscar otra causa u otro fármaco.');
  if (clave === 'dudosa') detalle.push('Es más probable otra causa. Revisar si falta algún dato.');
  else detalle.push('Basta para reportarla. No hace falta estar seguro.');
  if (clave === 'posible') detalle.push('Si es grave, actuar como si fuera el fármaco.');
  if (sinDato) detalle.push(sinDato === 1 ? 'Una pregunta sin dato, que cuenta 0.' : `${sinDato} preguntas sin dato, que cuentan 0.`);
  return R(clave, `${cat}: ${puntos} ${Math.abs(puntos) === 1 ? 'punto' : 'puntos'}`.replace('-', '−'), color, detalle, { puntos, cat });
}

/* ---------- Categorías de la OMS ---------- */
export function causalidadOms({ datos, tiempo, otra, retiro, tipica } = {}) {
  if (datos === 'pendiente') return R('condicional', 'Condicional o no clasificada', C_AZUL, ['Faltan datos que sí se pueden conseguir.', 'Reportarla y completarla después.']);
  if (datos === 'insuficiente') return R('noevaluable', 'No evaluable', C_AZUL, ['Los datos son insuficientes o se contradicen, y no se pueden completar.', 'Se puede reportar si están los cuatro datos mínimos.']);
  if (datos !== 'si' || !tiempo || !otra) return null;
  if (tiempo === 'no') return otra === 'si'
    ? R('improbable', 'Improbable', C_AZUL, ['El tiempo no encaja y hay una explicación mejor.', 'Buscar otro fármaco en la línea del tiempo.'])
    : R('condicional', 'Condicional: falta una pieza', C_AZUL, ['El tiempo no encaja, pero tampoco hay otra causa.', 'Revisar las fechas y si tomó otro fármaco.']);
  if (!retiro) return null;
  if (otra === 'si') return R('posible', 'Posible', C_AMBAR, ['El tiempo encaja, pero otra causa también lo explica.', 'Basta para reportarla.', ...(retiro === 'si' ? ['Mejoró al retirarlo: ver si la otra causa también se trató.'] : [])]);
  if (retiro !== 'si') return R('posible', 'Posible', C_AMBAR, [retiro === 'no' ? 'No mejoró al retirarlo: dar tiempo, o pensar en un daño ya permanente.' : 'Falta saber qué pasa al retirarlo.', 'Basta para reportarla.']);
  if (otra === 'no' && tipica) return R('cierta', 'Cierta', C_ROJO, ['Encaja el tiempo, no hay otra causa, mejoró al retirarlo y el efecto es característico.', 'No hace falta volver a darlo para confirmarlo.']);
  return R('probable', 'Probable', C_ROJO, ['El tiempo encaja, otra causa es poco probable y mejoró al retirarlo.', 'No se necesita reexposición para esta categoría.']);
}

/* ---------- Qué hacer con el fármaco ---------- */
export const CUADROS = {
  anafilaxia: 'Anafilaxia', exantemaAlarma: 'Exantema con signos de alarma', exantemaSimple: 'Exantema sin signos de alarma', neutropenia: 'Neutrófilos por debajo de 500/µL',
  dosisGrave: 'Efecto por dosis que pone en riesgo', dosisLeve: 'Efecto por dosis, leve', suspension: 'Apareció al suspender un fármaco', falla: 'El fármaco dejó de funcionar'
};
const CONDUCTAS = {
  anafilaxia: ['suspender', 'Suspender ya y dar adrenalina', C_ROJO, ['Adrenalina IM en el muslo: 0,01 mg/kg, máximo 0,5 mg.', 'Repetir cada 5 a 15 minutos si no cede.', 'No volver a darlo. Registrar qué pasó y referir a alergología.', 'Es grave: reportar en 7 días (México).']],
  exantemaAlarma: ['suspender', 'Suspender ya y pedir ayuda', C_ROJO, ['Alarma: cara, palmas, mucosas, tono violáceo, ampollas, pústulas o dolor.', 'Biometría con diferencial, enzimas hepáticas y creatinina.', 'Ampollas o mucosas: trasladar a un centro con experiencia.', 'No volver a darlo nunca si es Stevens-Johnson, necrólisis o DRESS.', 'Si hospitaliza o pone en riesgo la vida, reportar en 7 días (México).']],
  exantemaSimple: ['valorar', 'Valorar suspenderlo, sin prisa', C_VERDE, ['Identificar el fármaco más probable.', 'Si es indispensable, se puede continuar con vigilancia.', 'Buscar cada día los signos de alarma.', 'Se quita en unas 2 semanas.', 'Si no es grave, reportar en 90 días.']],
  neutropenia: ['suspender', 'Suspender ya, aunque no haya fiebre', C_ROJO, ['Con fiebre o sepsis: antibiótico IV de amplio espectro de inmediato.', 'Llamar a hematología y valorar filgrastim.', 'No volver a darlo.', 'Si hospitaliza o pone en riesgo la vida, reportar en 7 días (México).']],
  dosisGrave: ['suspender', 'Suspender y tratar el daño', C_ROJO, ['¿Tiene antídoto? Ver «Antídotos».', 'Revisar riñón, hígado e interacciones antes de volver a indicarlo.', 'Si se reinicia, a dosis menor y con control.', 'Es grave: reportar en 7 días (México).']],
  dosisLeve: ['bajar', 'Bajar la dosis y vigilar', C_AMBAR, ['Suspenderlo si no cede.', 'No agregar otro fármaco para tapar el efecto.', 'Revisar riñón, hígado e interacciones.', 'Si no es grave, reportar en 90 días.']],
  suspension: ['reanudar', 'Reanudar y retirar despacio', C_AZUL, ['Pasa con betabloqueadores, opioides y benzodiacepinas.', 'Si al reanudar está sedado o respira lento, no darlo y vigilar.', 'El ritmo de retiro está en «Reconciliación medicamentosa».', 'También se reporta.']],
  falla: ['revisar', 'Revisar dosis, apego e interacciones', C_AZUL, ['Un inductor enzimático puede anular el efecto.', 'Preguntar qué días lo toma y cómo lo guarda.', 'Con sospecha de falsificación, conservar la caja y el lote.', 'La falta de eficacia también se reporta.']]
};
export const conductaRam = ({ cuadro } = {}) => CONDUCTAS[cuadro] ? R(...CONDUCTAS[cuadro]) : null;

/* ---------- Plazo para notificar ---------- */
export const GRAVEDAD = [
  ['muerte', 'Causó la muerte'], ['vida', 'Puso en peligro la vida'], ['hospital', 'Hospitalizó o alargó la estancia'], ['incapacidad', 'Dejó incapacidad'],
  ['neonato', 'Dañó al recién nacido'], ['importante', 'El médico la considera importante']
];
export function plazoNotificar(v = {}) {
  const { producto, quien, lote } = v;
  if (!['medicamento', 'vacuna'].includes(producto) || !['personal', 'unidad'].includes(quien)) return null;
  const motivos = GRAVEDAD.filter(([k]) => v[k]).map(g => g[1]);
  const grave = motivos.length > 0;
  const comun = ['Se cuenta desde el día en que te enteraste.'];
  if (producto === 'vacuna') comun.push('Incluir lote y laboratorio.');
  if (lote && grave) return R('h48', 'De inmediato, sin pasar de 48 horas', C_ROJO, ['Dos o más casos graves semejantes, del mismo lugar y del mismo lote.', 'Separar el lote y avisar por teléfono a la unidad.', ...comun], { grave });
  const aviso = lote ? ['El plazo de 48 horas es para casos graves. Revisar las casillas de gravedad.'] : [];
  if (producto === 'vacuna') {
    if (quien === 'personal') return grave
      ? R('h48', 'De inmediato, sin pasar de 48 horas', C_ROJO, ['Reacción grave a una vacuna.', ...comun], { grave })
      : R('d7', 'En 7 días naturales', C_AMBAR, ['Reacción no grave a una vacuna.', ...aviso, ...comun], { grave });
    return grave ? R('d7', 'En 7 días naturales', C_ROJO, ['Plazo de la unidad para una reacción grave.', ...comun], { grave }) : R('d15', 'En 15 días naturales', C_AMBAR, ['Plazo de la unidad para una reacción no grave.', ...aviso, ...comun], { grave });
  }
  return grave
    ? R('d7', 'En 7 días naturales', C_ROJO, ['Es grave: ' + motivos.map(minus).join('; ') + '.', ...comun], { grave })
    : R('d90', 'En 90 días naturales', C_VERDE, ['No es grave, pero sí se reporta, aunque sea un efecto conocido.', ...aviso, 'Mejor hoy: lo que se deja para después se olvida.', ...comun], { grave });
}

/* ---------- Grado de información del reporte ---------- */
export const DATOS_REPORTE = [
  ['persona', 'Persona identificable', 0], ['reaccion', 'La reacción', 0], ['farmaco', 'El fármaco o vacuna sospechoso', 0], ['reporta', 'Quién reporta', 0],
  ['fecha', 'Fecha de inicio de la reacción', 1], ['inicio', 'Fecha de inicio del fármaco', 1], ['fin', 'Fecha en que se suspendió', 1],
  ['nombre', 'Nombre genérico y comercial', 2], ['dosis', 'Dosis, vía y motivo', 2], ['desenlace', 'Desenlace y antecedentes', 2], ['lote', 'Lote y laboratorio', 2],
  ['redado', 'Qué pasó al volver a darlo', 3]
];
export function gradoReporte(v = {}) {
  if (!DATOS_REPORTE.some(([k]) => v[k])) return null;
  const faltan = g => DATOS_REPORTE.filter(([k, , n]) => n === g && !v[k]).map(d => d[1]);
  const f0 = faltan(0);
  if (v.biologico && !v.lote) f0.push('Lote y laboratorio, obligatorios en vacunas y biológicos');
  if (f0.length) return R('incompleto', 'Todavía no se puede enviar', C_ROJO, f0.map(x => 'Falta: ' + minus(x) + '.'), { grado: null, faltan: f0 });
  let grado = 0;
  while (grado < 3 && !faltan(grado + 1).length) grado++;
  const f = grado < 2 ? [...faltan(1), ...faltan(2)] : [];
  if (grado === 3) return R('g3', 'Grado 3: completo', C_VERDE, ['Enviar.', 'Incluye el resultado de volver a darlo.'], { grado, faltan: f });
  if (grado === 2) return R('g2', 'Grado 2: listo', C_VERDE, ['Enviar.', 'Para el grado 3 falta el resultado de volver a darlo. No se provoca para el reporte.'], { grado, faltan: f });
  return R('g' + grado, `Grado ${grado}: enviar hoy y completar`, C_AMBAR, [...f.map(x => 'Falta: ' + minus(x) + '.'), ...(grado === 0 ? ['Con grado 0, el seguimiento es obligatorio.'] : [])], { grado, faltan: f });
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, ops, row) => ({ name, id, type: 'select', label, ...(row ? { row } : {}), options: [{ value: '', label: 'Elegir' }, ...ops.map(([value, l]) => ({ value, label: l }))] });
const SINO = [['si', 'Sí'], ['no', 'No'], ['nose', 'No se sabe']];

export const calculators = [
  {
    key: 'naranjo', title: 'Escala de Naranjo', accent: C_CAFE,
    subtitle: '¿Qué tan probable es que sea el fármaco?',
    incompleteMsg: 'Responde al menos las preguntas 2 y 5.',
    fields: PREGUNTAS_NARANJO.map(([k, t]) => sel(k, 'ram-n-' + k.slice(0, 5), t, SINO)),
    compute: v => naranjo(v),
    format: r => formatear(r, 'De 9 o más, definitiva. De 5 a 8, probable. De 1 a 4, posible. 0 o menos, dudosa. No sirve para decidir si se trata una urgencia.'),
    fragment: r => `Naranjo ${r.puntos}: ${r.cat.toLowerCase()}`
  },
  {
    key: 'causalidadOms', title: 'Categoría OMS-UMC', accent: C_AZUL,
    subtitle: 'La que usa la norma mexicana',
    incompleteMsg: 'Elige los datos, el tiempo, otra causa y qué pasó al retirarlo.',
    fields: [
      sel('datos', 'ram-o-dat', '¿Hay datos suficientes?', [['si', 'Sí'], ['pendiente', 'Faltan, pero se pueden conseguir'], ['insuficiente', 'No, y no se podrán completar']]),
      sel('tiempo', 'ram-o-tie', '¿El tiempo encaja?', [['si', 'Sí'], ['no', 'No']]),
      sel('otra', 'ram-o-otr', '¿Lo explica otra causa?', [['no', 'No'], ['poco', 'Es poco probable'], ['si', 'Sí, también']]),
      sel('retiro', 'ram-o-ret', '¿Mejoró al retirarlo?', [['si', 'Sí'], ['no', 'No'], ['nose', 'No se retiró o no se sabe']]),
      chk('tipica', 'ram-o-tip', 'Efecto característico y objetivo de ese fármaco')
    ],
    compute: v => causalidadOms(v),
    format: r => formatear(r, 'NOM-220-SSA1-2016. La evaluación final le toca al Centro Nacional de Farmacovigilancia.'),
    fragment: r => `Causalidad OMS-UMC: ${minus(r.titulo)}`
  },
  {
    key: 'conductaRam', title: '¿Qué hago con el fármaco?', accent: C_ROJO,
    subtitle: 'Suspender, bajar, reanudar o seguir',
    incompleteMsg: 'Elige lo que está pasando.',
    fields: [sel('cuadro', 'ram-c-cua', '¿Qué está pasando?', Object.entries(CUADROS))],
    compute: v => conductaRam(v),
    format: r => formatear(r, 'Orienta la primera decisión. No sustituye el juicio de quien ve a la persona.'),
    fragment: r => `Conducta con el fármaco: ${minus(r.titulo)}`
  },
  {
    key: 'plazoNotificar', title: '¿Cuándo tengo que notificar?', accent: C_VERDE,
    subtitle: 'Plazos vigentes en México',
    incompleteMsg: 'Elige si fue medicamento o vacuna y quién notifica.',
    fields: [
      sel('producto', 'ram-p-pro', '¿Qué lo causó?', [['medicamento', 'Medicamento'], ['vacuna', 'Vacuna']]),
      sel('quien', 'ram-p-qui', '¿Quién notifica?', [['personal', 'Personal de salud'], ['unidad', 'Unidad o centro de farmacovigilancia']]),
      ...GRAVEDAD.map(([k, t]) => chk(k, 'ram-p-' + k.slice(0, 4), t)),
      chk('lote', 'ram-p-lot', 'Dos o más casos semejantes, del mismo lugar y lote')
    ],
    compute: v => plazoNotificar(v),
    format: r => formatear(r, 'NOM-220-SSA1-2016, tablas modificadas el 30 de septiembre de 2020. No aplica a ensayos clínicos ni a laboratorios. En otro país, los plazos cambian.'),
    fragment: r => `Notificar ${minus(r.titulo)}`
  },
  {
    key: 'gradoReporte', title: '¿Está completo mi reporte?', accent: C_AMBAR,
    subtitle: 'Grado de información, de 0 a 3',
    incompleteMsg: 'Marca los datos que ya tienes.',
    fields: [chk('biologico', 'ram-g-bio', 'Es una vacuna o un biológico'), ...DATOS_REPORTE.map(([k, t]) => chk(k, 'ram-g-' + k.slice(0, 4), 'Tengo: ' + minus(t)))],
    compute: v => gradoReporte(v),
    format: r => formatear(r, 'NOM-220-SSA1-2016, de México, puntos 8.1.3 y 8.1.4.'),
    fragment: r => `Reporte: ${minus(r.titulo)}` + (r.faltan.length ? `. Falta: ${r.faltan.map(minus).join('; ')}` : '')
  }
];

export default { calculators };
