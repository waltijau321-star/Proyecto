// topics/transiciones-documentacion/calculators.js - pase de guardia, nota de evolución, nota de egreso, egreso voluntario y riesgo de reingreso.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   revisarPase: [3]. revisarNota: [1] numerales 5.9 a 5.11, 6.2 y 8.3. revisarEgreso: [1] numeral 8.9, más lo que pide el médico que recibe [9, 10].
//   egresoVoluntario: [1] numeral 10.2 y [2] artículo 79. hospital: [14] tabla de puntos y categorías.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_TEMA = '#4a5d3a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });

// Cada lista: [clave, casilla, lo que falta dicho en positivo, ¿es crítico?]
export const PASE = [
  ['gravedad', 'Dije qué tan grave está', 'Gravedad: estable, a vigilar o inestable', true],
  ['resumen', 'Di un resumen breve', 'Resumen: motivo, evolución y plan', false],
  ['tareas', 'Di las tareas, con hora y responsable', 'Tareas pendientes, o decir «no hay nada pendiente»', true],
  ['contingencia', 'Dije qué hacer si algo sale mal', 'Plan de contingencia: «si pasa esto, haz esto»', true],
  ['sintesis', 'Quien recibe lo repitió con sus palabras', 'Síntesis de quien recibe', true],
  ['escrito', 'También queda por escrito', 'Pase escrito, además del hablado', false]
];
export const NOTA = [
  ['identidad', 'Nombre completo, edad y sexo', 'Nombre completo, edad y sexo', true],
  ['fecha', 'Fecha y hora', 'Fecha y hora', true],
  ['firma', 'Nombre completo y firma de quien escribe', 'Nombre completo y firma de quien escribe', true],
  ['evolucion', 'Evolución de hoy, no la de ayer', 'Evolución y cuadro clínico de hoy', true],
  ['signos', 'Signos vitales', 'Signos vitales', false],
  ['resultados', 'Resultados relevantes', 'Resultados relevantes de los estudios', false],
  ['diagnosticos', 'Diagnósticos o problemas', 'Diagnósticos o problemas clínicos', true],
  ['pronostico', 'Pronóstico', 'Pronóstico', false],
  ['tratamiento', 'Fármacos con dosis, vía y periodicidad', 'Dosis, vía y periodicidad de cada fármaco', true],
  ['abreviaturas', 'Sin abreviaturas ni tachaduras', 'Escribir sin abreviaturas ni tachaduras', false]
];
export const EGRESO = [
  ['fechas', 'Fechas de ingreso y egreso', 'Fechas de ingreso y egreso', false],
  ['motivo', 'Motivo del egreso', 'Motivo del egreso', false],
  ['finales', 'Diagnósticos finales', 'Diagnósticos finales', true],
  ['evolucion', 'Resumen de la evolución y estado actual', 'Resumen de la evolución y estado actual', false],
  ['manejo', 'Manejo durante la estancia', 'Manejo durante la estancia', false],
  ['pendientes', 'Problemas pendientes', 'Problemas clínicos pendientes', true],
  ['plan', 'Plan y tratamiento', 'Plan de manejo y tratamiento', true],
  ['vigilancia', 'Qué vigilar en consulta', 'Recomendaciones para la vigilancia ambulatoria', true],
  ['riesgo', 'Factores de riesgo', 'Atención de factores de riesgo', false],
  ['pronostico', 'Pronóstico', 'Pronóstico', false],
  ['resultados', 'Estudios sin resultado y quién los revisa', 'Estudios sin resultado y quién los revisará', true],
  ['cambios', 'Por qué cambió cada fármaco y hasta cuándo', 'Motivo y duración de cada cambio de fármaco', true],
  ['hallazgos', 'Hallazgos incidentales, o ninguno', 'Hallazgos incidentales, o decir que no hubo', false]
];
export const VOLUNTARIO = [
  ['capacidad', 'Entiende su situación y puede decidir', 'Valorar si entiende y puede decidir', true],
  ['riesgos', 'Le expliqué las consecuencias de irse', 'Explicar las consecuencias de irse', true],
  ['razones', 'Las razones quedaron por escrito', 'Razones del egreso, por escrito', true],
  ['resumen', 'Resumen clínico', 'Resumen clínico', false],
  ['medidas', 'Cuidados y datos de alarma', 'Medidas para proteger su salud', true],
  ['firmas', 'Firma del paciente o representante y del médico', 'Firma del paciente o representante y del médico', true],
  ['testigos', 'Dos testigos: uno del hospital y uno del paciente', 'Dos testigos: uno del hospital y uno del paciente', true],
  ['copia', 'Se llevó un ejemplar', 'Entregar un ejemplar al paciente', false]
];

export function revisar(items, v = {}, { completo, critico, menor } = {}) {
  if (!items.some(([k]) => v[k])) return null;
  const falta = items.filter(([k]) => !v[k]);
  const hechos = items.length - falta.length;
  if (!falta.length) return { clave: 'completo', titulo: completo, color: C_VERDE, hechos, total: items.length, falta: [], detalle: [`Están los ${items.length} puntos.`] };
  const c = falta.some(x => x[3]);
  return {
    clave: c ? 'critico' : 'menor', titulo: c ? critico : menor, color: c ? C_ROJO : C_AMBAR, hechos, total: items.length, falta: falta.map(x => x[2]),
    detalle: [`Van ${hechos} de ${items.length}. Por completar:`, ...falta.map(x => (x[3] ? '<strong>' + x[2] + '</strong>' : x[2]))]
  };
}
const TXT = {
  pase: { completo: 'Pase completo', critico: 'Todavía no te vayas', menor: 'Casi completo' },
  nota: { completo: 'Nota completa', critico: 'Falta algo esencial', menor: 'Casi completa' },
  egreso: { completo: 'Nota de egreso completa', critico: 'Falta algo que el siguiente médico necesita', menor: 'Casi completa' },
  voluntario: { completo: 'Egreso voluntario bien documentado', critico: 'Falta algo antes de que se vaya', menor: 'Casi completo' }
};
export const revisarPase = v => revisar(PASE, v, TXT.pase);
export const revisarNota = v => revisar(NOTA, v, TXT.nota);
export const revisarEgreso = v => revisar(EGRESO, v, TXT.egreso);
export const egresoVoluntario = v => revisar(VOLUNTARIO, v, TXT.voluntario);

/* ---------- HOSPITAL: riesgo de reingreso evitable a 30 días ---------- */
export function hospital({ hb, sodio, dias, previos, oncologia, procedimiento, urgente } = {}) {
  const ok = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
  if (!ok(hb) || !ok(sodio) || !ok(dias) || !ok(previos) || hb === 0 || sodio === 0) return null;
  const p = [
    ['Hemoglobina menor de 12 g/dL', hb < 12 ? 1 : 0], ['Egreso de oncología', oncologia ? 2 : 0], ['Sodio menor de 135 mmol/L', sodio < 135 ? 1 : 0],
    ['Algún procedimiento', procedimiento ? 1 : 0], ['Ingreso urgente', urgente ? 1 : 0],
    ['Ingresos en el último año', previos > 5 ? 5 : previos >= 2 ? 2 : 0], ['Estancia de 5 días o más', dias >= 5 ? 2 : 0]
  ];
  const puntos = p.reduce((s, x) => s + x[1], 0);
  const [clave, titulo, color, riesgo, que] = puntos >= 7 ? ['alto', 'Riesgo alto', C_ROJO, '22,8', 'Concentrar aquí el esfuerzo: cita con fecha, llamada y conciliación de fármacos.']
    : puntos >= 5 ? ['intermedio', 'Riesgo intermedio', C_AMBAR, '11,9', 'Dejar cita con fecha y repasar los fármacos.'] : ['bajo', 'Riesgo bajo', C_VERDE, '5,8', 'Alta con el plan habitual, bien explicado.'];
  return { clave, puntos, riesgo, titulo: `${titulo}: ${puntos} ${puntos === 1 ? 'punto' : 'puntos'} de 13`, color, detalle: [`Reingreso evitable a 30 días: cerca de ${riesgo} %.`, que, ...p.filter(x => x[1]).map(x => `${x[0]}: ${x[1]}`)] };
}

const frag = (nombre, r) => `${nombre}: ${r.hechos} de ${r.total}` + (r.falta.length ? `. Por completar: ${r.falta.join('; ').toLowerCase()}` : ', completo');
const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', step, label, placeholder, row });

export const calculators = [
  {
    key: 'revisarPase', title: 'Antes de irte de la guardia', accent: C_TEMA, subtitle: 'I-PASS, por paciente',
    incompleteMsg: 'Marca lo que ya hiciste.',
    fields: PASE.map(([k, t]) => chk(k, 'tr-p-' + k, t)),
    compute: v => revisarPase(v), format: r => formatear(r, 'Elementos de I-PASS. Lo que va en negritas pesa más: es criterio de este tema, no una puntuación validada.'),
    fragment: r => frag('Pase de guardia', r)
  },
  {
    key: 'revisarEgreso', title: 'Revisar la nota de egreso', accent: C_AZUL, subtitle: 'Norma mexicana y lo que pide quien recibe',
    incompleteMsg: 'Marca lo que ya tiene la nota.',
    fields: EGRESO.map(([k, t]) => chk(k, 'tr-e-' + k, t)),
    compute: v => revisarEgreso(v), format: r => formatear(r, 'Los diez primeros son de la NOM-004 de México, numeral 8.9; en otro país, revisa la norma local. Los tres últimos los piden los médicos que reciben al paciente. En una defunción se agregan las causas de la muerte.'),
    fragment: r => frag('Nota de egreso', r)
  },
  {
    key: 'hospitalScore', title: '¿Quién puede reingresar?', accent: C_AMBAR, subtitle: 'Escala HOSPITAL, al alta',
    incompleteMsg: 'Escribe hemoglobina, sodio, días de estancia e ingresos previos.',
    fields: [
      n('hb', 'tr-h-hb', 'Hemoglobina al alta (g/dL)', 'ej. 11,2', 'a', '0.1'), n('sodio', 'tr-h-na', 'Sodio al alta (mmol/L)', 'ej. 137', 'a'),
      n('dias', 'tr-h-dia', 'Días de estancia', 'ej. 6', 'b'), n('previos', 'tr-h-pre', 'Ingresos en el último año', 'ej. 1', 'b'),
      chk('urgente', 'tr-h-urg', 'El ingreso fue urgente'), chk('procedimiento', 'tr-h-pro', 'Tuvo algún procedimiento'), chk('oncologia', 'tr-h-onc', 'Egresa de oncología')
    ],
    compute: v => hospital(v), format: r => formatear(r, 'Validada en 117 065 egresos de medicina en cuatro países. Fueron Estados Unidos, Canadá, Israel y Suiza: en otros lugares el riesgo puede ser distinto. Los ingresos previos no cuentan el actual.'),
    fragment: r => `HOSPITAL ${r.puntos} de 13: reingreso evitable a 30 días, cerca de ${r.riesgo} %`
  },
  {
    key: 'revisarNota', title: 'Revisar la nota de evolución', accent: C_VERDE, subtitle: 'Lo mínimo de la NOM-004, de México',
    incompleteMsg: 'Marca lo que ya tiene la nota.',
    fields: NOTA.map(([k, t]) => chk(k, 'tr-n-' + k, t)),
    compute: v => revisarNota(v), format: r => formatear(r, 'NOM-004-SSA3-2012, numerales 5.9 a 5.11 y 6.2. En hospitalización, al menos una nota al día. Es norma mexicana: en otro país, revisa la tuya.'),
    fragment: r => frag('Nota de evolución', r)
  },
  {
    key: 'egresoVoluntario', title: 'Se quiere ir: qué debe quedar', accent: C_ROJO, subtitle: 'Egreso voluntario, según las reglas de México',
    incompleteMsg: 'Marca lo que ya hiciste.',
    fields: VOLUNTARIO.map(([k, t]) => chk(k, 'tr-v-' + k, t)),
    compute: v => egresoVoluntario(v), format: r => formatear(r, 'NOM-004, numeral 10.2, y Reglamento de atención médica, artículo 79. Son reglas de México: en otro país pueden cambiar los testigos y las copias. La hoja no sustituye la conversación. Valorar la capacidad es paso clínico previo.'),
    fragment: r => frag('Egreso voluntario', r)
  }
];

export default { calculators };
