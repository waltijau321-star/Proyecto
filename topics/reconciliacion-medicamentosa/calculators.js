// topics/reconciliacion-medicamentosa/calculators.js - decisión por fármaco, listas de ingreso y alta, y tipo de diferencia.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   farmacoCasa: levodopa [20, 26], clonidina [23, 24], corticoide [38], baclofeno [25, 27], benzodiacepina [34], antidepresivo [22],
//     betabloqueador [31], IECA o ARA-II [28, 29, 30], anticoagulante [8, 16], estatina, levotiroxina e inhalador [8, 14].
//   listaIngreso: [5, 13]. listaAlta: [17, 18, 33, 35, 36]. tipoDiferencia: [3].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_PETROLEO = '#2f5d62';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });

/* ---------- Un fármaco de casa ---------- */
export const FARMACOS_CASA = {
  levodopa: 'Levodopa', corticoide: 'Corticoide (más de 3 a 4 semanas)', clonidina: 'Clonidina', baclofeno: 'Baclofeno', benzodiacepina: 'Benzodiacepina (casi diaria, más de un mes)',
  antidepresivo: 'Venlafaxina, paroxetina o tricíclico', betabloqueador: 'Betabloqueador', ieca: 'IECA o ARA-II', anticoagulante: 'Anticoagulante o antiagregante',
  cronico: 'Estatina, levotiroxina o inhalador', otro: 'Otro'
};
const OTRA_VIA = 'No puede tragar o no es seguro: pedir hoy otra vía o una presentación distinta a farmacia.';
// Muy somnoliento cuenta como «no puede tragar»: la vía oral no es segura.
export function farmacoCasa({ farmaco, boca: ayuno, presion, rinon, sangra, sedado } = {}) {
  const boca = !!(ayuno || sedado);
  if (!FARMACOS_CASA[farmaco]) return null;
  const via = boca ? [OTRA_VIA] : [];
  const f = farmaco;
  if (f === 'levodopa') return boca
    ? R('otraVia', 'Cambiar de vía hoy mismo, sin saltar dosis', C_ROJO, ['Llamar a neurología o farmacia para pasarla a una vía no oral.', 'Pedir la valoración de la deglución hoy.', 'Rigidez con fiebre: pensar en omisión y pedir creatina cinasa.'])
    : R('seguir', 'Seguir, a las horas de casa', C_ROJO, ['Cada dosis dentro de los 30 minutos de su hora.', 'Valorar la deglución el primer día.', ...(presion ? ['Con presión baja, ajustar con neurología. No quitarla de golpe.'] : [])]);
  if (f === 'corticoide') return presion
    ? R('urgente', 'Tratar como crisis suprarrenal', C_ROJO, ['Hidrocortisona 100 mg IV o IM ya, sin esperar el cortisol.', 'Solución salina y buscar la causa.', 'Los pasos siguientes están en «Insuficiencia suprarrenal».'])
    : R(boca ? 'otraVia' : 'seguir', boca ? 'Pasar a la vena, sin suspender' : 'Seguir y cubrir el estrés', C_ROJO, ['No suspender de golpe: la suprarrenal puede no responder.', boca ? 'Indicar hidrocortisona IV mientras no pueda tragar.' : 'Con fiebre, cirugía o vómito necesita más dosis.', 'Las dosis están en «Insuficiencia suprarrenal».']);
  if (f === 'clonidina') return R(presion ? 'bajar' : boca ? 'otraVia' : 'seguir', presion ? 'Bajar poco a poco, no quitar de golpe' : boca ? 'Buscar otra vía y vigilar el rebote' : 'Seguir sin interrumpir', C_ROJO, ['El rebote aparece de 12 a 60 horas después de la última dosis.', ...via, 'Presión y pulso seguidos durante 3 días si se omite o se baja.', 'Un rebote grave cedió con bloqueo alfa y beta juntos.']);
  if (f === 'baclofeno') return (rinon || sedado)
    ? R('bajar', 'Revisar la dosis hoy, con cuidado', C_AMBAR, ['Se acumula si falla el riñón y causa somnolencia o confusión.', 'Tampoco se quita de golpe: puede haber fiebre, sacudidas y delirium.', ...via, 'Decidirlo con farmacia o nefrología. Ver «Ajuste de dosis en falla renal y hepática».'])
    : R(boca ? 'otraVia' : 'seguir', boca ? 'Buscar otra vía, sin suspender' : 'Seguir sin interrumpir', C_ROJO, ['Quitarlo de golpe puede causar fiebre alta, sacudidas y delirium.', ...via, 'Preguntar a la familia cuánto toma de verdad.']);
  if (f === 'benzodiacepina') return sedado
    ? R('pausar', 'Pausar la dosis de hoy y vigilar', C_AMBAR, ['Con sedación o respiración lenta, primero la respiración.', 'Al despertar, vigilar abstinencia y no dejarla suspendida sin plan.'])
    : R(boca ? 'otraVia' : 'seguir', boca ? 'Buscar otra vía, sin suspender' : 'Seguir durante el ingreso', C_ROJO, ['Hay riesgo de dependencia física: no quitar de golpe.', ...via, 'Si se va a retirar: bajar de 5 a 10 % cada 2 a 4 semanas, nunca más de 25 % cada 2 semanas.']);
  if (f === 'antidepresivo') return R(boca ? 'otraVia' : 'seguir', boca ? 'Buscar otra vía si no comerá pronto' : 'Seguir', C_AMBAR, ['Son los que más dan mareo, cefalea e insomnio al quitarlos.', ...via, 'Si se retira, en más de 4 semanas.', 'La fluoxetina no suele dar este problema.']);
  if (f === 'betabloqueador') return presion
    ? R('pausar', 'Bajar o pausar, con fecha de reinicio', C_AMBAR, ['Con choque o bradicardia grave no se da.', 'Escribir quién decide el reinicio y qué día.', 'No dejarlo fuera del alta sin un motivo.'])
    : R(boca ? 'otraVia' : 'seguir', boca ? 'Buscar otra vía' : 'Seguir', C_VERDE, ['Quitarlo de golpe puede causar taquicardia, arritmia o isquemia.', ...via]);
  if (f === 'ieca') return (rinon || presion)
    ? R('pausar', 'Pausar hoy y dejar fecha de revisión', C_AMBAR, [...(rinon ? ['Con lesión renal aguda, pausarlo en los primeros 2 días se asoció con menos muertes.'] : ['Con presión baja no conviene hoy.']), 'Cuando la creatinina esté estable, decidir si vuelve.', 'Medir creatinina y potasio antes y después de reiniciar.'])
    : R('seguir', boca ? 'Reanudar en cuanto pueda tragar' : 'Seguir', C_VERDE, ['Revisar creatinina y potasio.']);
  if (f === 'anticoagulante') return sangra
    ? R('pausar', 'Pausar y decidir hoy con el equipo', C_ROJO, ['Escribir por qué se pausó, quién decide y qué día.', 'Es de los que más se pierden al salir de terapia intensiva.', 'No dejarlo fuera del alta sin un motivo escrito.'])
    : R(boca ? 'otraVia' : 'seguir', boca ? 'Buscar otra vía' : 'Seguir, sin duplicar', C_ROJO, ['Fármaco de alto riesgo: confirmar dosis y última toma.', 'Revisar que no reciba dos anticoagulantes a la vez.', ...via, ...(rinon ? ['Con el riñón dañado, revisar la dosis. Ver «Ajuste de dosis en falla renal y hepática».'] : [])]);
  if (f === 'cronico') return R('seguir', boca ? 'Reanudar en cuanto pueda tragar' : 'Seguir', C_VERDE, ['Unos días sin tomarlo no suelen dañar. El peligro es no volver a indicarlo.', 'Uno de cada tres sale de terapia intensiva sin algún fármaco de casa.', ...(boca ? ['El inhalador no depende de tragar: seguirlo.'] : [])]);
  return R('revisar', 'Tres preguntas antes de decidir', C_AZUL, ['¿Para qué lo toma, y sigue siendo cierto?', '¿Le conviene hoy, con su riñón, su presión y su sangrado?', 'Si se pausa, ¿quién lo revisa y qué día?', ...via]);
}

/* ---------- Listas ---------- */
export const PASOS_INGRESO = [
  ['entrevista', 'Entrevista con la persona o su cuidador'], ['fuente', 'Segunda fuente: bolsa, farmacia, receta o expediente'], ['detalle', 'Dosis, vía, horario y motivo de cada fármaco'], ['ultima', 'Hora de la última dosis'],
  ['libre', 'Venta libre, hierbas, gotas, parches e inyecciones'], ['apego', 'Dosis que olvida y por qué'], ['alergias', 'Alergias y qué pasó con ellas'], ['decision', 'Cada fármaco: sigue, cambia o se suspende, con motivo']
];
export const PASOS_ALTA = [
  ['compara', 'Comparada con la lista de casa, no solo con la del hospital'], ['pausa', 'Cada fármaco en pausa tiene fecha y responsable'], ['nuevos', 'Cada fármaco nuevo tiene motivo y duración'], ['sobra', 'Se quitó lo que solo servía en el hospital'],
  ['marca', 'Se revirtieron las sustituciones y no hay duplicados'], ['motivo', 'Cada cambio lleva su motivo en el resumen'], ['repite', 'La persona explicó con sus palabras qué cambió'], ['sigue', 'Lista impresa y fecha de revisión']
];
const listaPasos = (pasos, v, base) => {
  const hechos = pasos.filter(([k]) => v[k]).map(p => p[1]);
  const faltan = pasos.filter(([k]) => !v[k]).map(p => p[1]);
  if (!hechos.length) return null;
  const frena = base.find(([k]) => !v[k]);
  if (!faltan.length) return R('completa', 'Completa', C_VERDE, hechos.map(x => 'Hecho: ' + x), { hechos, faltan });
  return R(frena ? 'falta' : 'casi', frena ? frena[1] : `Faltan ${faltan.length} de ${pasos.length} pasos`.replace('Faltan 1 de', 'Falta 1 de'), frena ? C_ROJO : C_AMBAR, faltan.map(x => 'Falta: ' + x), { hechos, faltan });
};
const minus = s => s.charAt(0).toLowerCase() + s.slice(1);
export const listaIngreso = (v = {}) => listaPasos(PASOS_INGRESO, v, [['entrevista', 'Falta lo principal: hablar con la persona o su cuidador'], ['fuente', 'Con una sola fuente no basta'], ['decision', 'La lista está, pero falta decidir']]);
export const listaAlta = (v = {}) => listaPasos(PASOS_ALTA, v, [['compara', 'Falta lo principal: comparar con la lista de casa'], ['pausa', 'No firmar el alta con fármacos en pausa']]);
const notaLista = (nombre, r) => `${nombre}. ` + (r.faltan.length ? `Hecho: ${r.hechos.map(minus).join('; ') || 'nada'}. Pendiente: ${r.faltan.map(minus).join('; ')}.` : `Completa: ${r.hechos.map(minus).join('; ')}.`);

/* ---------- Tipo de diferencia ---------- */
export function tipoDiferencia({ motivo, escrito } = {}) {
  if (motivo === 'no') return R('error', 'Error no intencionado', C_ROJO, ['Corregir la indicación hoy.', 'Avisar a enfermería y ver si ya hubo daño.', 'Si es una omisión, revisar si es de los que no se quitan de golpe.']);
  if (motivo === 'nose') return R('preguntar', 'Preguntar a quien lo indicó', C_AMBAR, ['Mientras no aparezca un motivo, tratarla como error.', 'Buscar en la nota de ingreso y en la de traslado.']);
  if (motivo !== 'si' || !escrito) return null;
  return escrito === 'si'
    ? R('decision', 'Decisión correcta', C_VERDE, ['Nada que corregir.', 'Llevar el motivo al resumen de alta y explicárselo a la persona.'])
    : R('registro', 'Error de registro', C_AMBAR, ['El cambio está bien, pero nadie más lo sabe.', 'Escribir hoy el motivo.', 'Sin eso, el siguiente médico puede deshacerlo.']);
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, ops, row) => ({ name, id, type: 'select', label, ...(row ? { row } : {}), options: [{ value: '', label: 'Elegir' }, ...ops.map(([value, l]) => ({ value, label: l }))] });

export const calculators = [
  {
    key: 'farmacoCasa', title: '¿Sigue, se pausa o se cambia de vía?', accent: C_ROJO,
    subtitle: 'Un fármaco de casa, el día del ingreso',
    incompleteMsg: 'Elige el fármaco que toma en casa.',
    fields: [
      sel('farmaco', 'rec-f-far', 'Fármaco de casa', Object.entries(FARMACOS_CASA)), chk('boca', 'rec-f-boc', 'No puede tragar o está en ayuno'), chk('presion', 'rec-f-pre', 'Presión baja, choque o bradicardia grave'),
      chk('rinon', 'rec-f-rin', 'Lesión renal aguda'), chk('sangra', 'rec-f-san', 'Sangrado activo'), chk('sedado', 'rec-f-sed', 'Muy somnoliento o respira lento')
    ],
    compute: v => farmacoCasa(v),
    format: r => formatear(r, 'Orienta una decisión por fármaco. No sustituye el juicio de quien ve al paciente.'),
    fragment: r => r.titulo
  },
  {
    key: 'listaIngreso', title: 'Lista del ingreso', accent: C_PETROLEO,
    subtitle: 'Ocho pasos y la nota lista',
    incompleteMsg: 'Marca lo que ya hiciste.',
    fields: PASOS_INGRESO.map(([k, t]) => chk(k, 'rec-i-' + k.slice(0, 4), t)),
    compute: v => listaIngreso(v),
    format: r => formatear(r, 'Ho 2026 y Lester 2019. Lista de trabajo, no una escala validada.'),
    fragment: r => notaLista('Reconciliación al ingreso', r)
  },
  {
    key: 'listaAlta', title: 'Lista del alta', accent: C_VERDE,
    subtitle: 'Ocho pasos y la nota lista',
    incompleteMsg: 'Marca lo que ya hiciste.',
    fields: PASOS_ALTA.map(([k, t]) => chk(k, 'rec-a-' + k.slice(0, 4), t)),
    compute: v => listaAlta(v),
    format: r => formatear(r, 'Elliott 2024 y Ziaeian 2012. Con riesgo alto, la revisión va en los primeros 7 días. Lista de trabajo, no una escala validada.'),
    fragment: r => notaLista('Reconciliación al alta', r)
  },
  {
    key: 'tipoDiferencia', title: '¿Es un error o una decisión?', accent: C_AMBAR,
    subtitle: 'Cuando la lista de casa y la indicación no coinciden',
    incompleteMsg: 'Responde si hay un motivo médico y si está escrito.',
    fields: [sel('motivo', 'rec-d-mot', '¿Hay un motivo médico para el cambio?', [['si', 'Sí'], ['no', 'No'], ['nose', 'No lo sé']]), sel('escrito', 'rec-d-esc', '¿El motivo está escrito?', [['si', 'Sí'], ['no', 'No']])],
    compute: v => tipoDiferencia(v),
    format: r => formatear(r, 'Clasificación de Jošt 2024.'),
    fragment: r => `Diferencia de medicación: ${minus(r.titulo)}`
  }
];

export default { calculators };
