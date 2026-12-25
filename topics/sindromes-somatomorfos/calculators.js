// topics/sindromes-somatomorfos/calculators.js - tipo de trastorno, crisis funcional o epiléptica e intensidad de la atención.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Tipo: [3] y [7].   Crisis: signos de [4], [5] y [6]; no es una escala validada.   Intensidad: [1] y [2].

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });

/* ---------- Síntomas somáticos o ansiedad por enfermedad ---------- */

export function somaticoTipo(v) {
  if (v.alarma) return R('alarma', 'Primero, estudiar la alarma', C_ROJO, ['Un dato de alarma cambia el plan, aunque ya tenga un diagnóstico de este grupo.', 'Después se vuelve a esta pregunta.']);
  if (!['ninguno', 'leve', 'molesta'].includes(v.sintoma)) return null;
  const exceso = [v.ideas, v.miedo, v.tiempo].filter(Boolean).length;
  const real = 'Es posible tener también una enfermedad médica: una no descarta a la otra.';
  if (v.sintoma === 'molesta') {
    if (!exceso) return R('sintoma', 'Síntoma sin preocupación excesiva', C_VERDE, ['No cumple para trastorno de síntomas somáticos.', 'Tratar el síntoma, buscar signos positivos y dar cita.']);
    if (!['menos', 'mas'].includes(v.duracion)) return null;
    if (v.duracion === 'menos') return R('corto', 'Todavía no: lleva 6 meses o menos', C_AMBAR, ['Explicar, mantener actividad y cita en 2 a 4 semanas.', real]);
    return R('ssd', 'Orienta a trastorno de síntomas somáticos', C_NARANJA, [`Síntoma que limita, ${exceso} de 3 datos de preocupación excesiva y más de 6 meses.`, real, 'Citas fijas, actividad gradual y terapia si limita. Preguntar por depresión y suicidio.']);
  }
  if (!v.miedo) return R('no', 'No cumple con estos datos', C_VERDE, ['Falta el miedo intenso a tener una enfermedad grave.', 'Valorar ansiedad generalizada, pánico, depresión o trastorno obsesivo compulsivo.']);
  if (!v.tiempo && !v.evita) return R('miedo', 'Miedo sin conductas excesivas', C_VERDE, ['Es una preocupación común. Resolver la duda y dar información.']);
  if (!['menos', 'mas'].includes(v.duracion)) return null;
  if (v.duracion === 'menos') return R('corto', 'Todavía no: lleva 6 meses o menos', C_AMBAR, ['Explicar, no pedir estudios solo para tranquilizar y volver a verle.']);
  return R('iad', 'Orienta a ansiedad por enfermedad', C_NARANJA, [v.evita ? (v.tiempo ? 'Alterna entre buscar y evitar la atención médica.' : 'Evita al médico por miedo: asegurar los tamizajes que le tocan.') : 'Busca seguridad una y otra vez.', 'Terapia cognitivo-conductual y citas fijas.', 'Preguntar por depresión y suicidio: el riesgo es mayor.']);
}

/* ---------- Crisis funcional o epiléptica ---------- */

const FUNC = { ojos: 'Ojos cerrados.', larga: 'Más de 90 segundos.', fluctua: 'Intensidad que sube y baja.', lado: 'Cabeza o cuerpo de lado a lado.', asin: 'Movimientos desincronizados.', llanto: 'Llanto durante el evento.', recuerda: 'Recuerda lo que pasó.' };
const EPI = { confusion: 'Confusión después.', ronquido: 'Respiración ruidosa.', frontal: 'Breve, siempre igual o empieza dormido: pensar en epilepsia frontal.' };

export function crisisFuncional(v) {
  if (v.peligro) return R('urgente', 'Tratar como urgencia ahora', C_ROJO, ['Vía aérea, oxígeno y glucosa. Si no está claro, manejar como crisis epiléptica.', 'El tipo de crisis se decide después.']);
  const f = Object.keys(FUNC).filter(k => v[k]), e = Object.keys(EPI).filter(k => v[k]);
  if (!f.length && !e.length) return null;
  const ex = { funcional: f.length, epileptica: e.length };
  const datos = [...f.map(k => FUNC[k]), ...e.map(k => EPI[k])];
  if (f.length && e.length) return R('mixta', 'Datos de los dos lados', C_AMBAR, [...datos, 'No decidir con esto. Cerca de 20 % de quienes tienen crisis funcionales también tiene epilepsia.', 'Video con electroencefalograma y neurología.'], ex);
  if (e.length) return R('epileptica', 'Orienta a crisis epiléptica', C_NARANJA, [...datos, 'Estudio y tratamiento de epilepsia.'], ex);
  if (f.length === 1) return R('insuficiente', 'Un solo dato no basta', C_AMBAR, [...datos, 'Pedir un video de otro evento y volver a preguntar a quien lo vio.'], ex);
  return R('funcional', 'Orienta a crisis funcional', C_VERDE, [`${f.length} datos a favor y ninguno de epilepsia:`, ...datos, 'Confirmar con video y electroencefalograma. No iniciar ni retirar antiepilépticos solo con esto.'], ex);
}

/* ---------- Intensidad de la atención ---------- */

export function somaticoNivel(v) {
  if (v.suicidio) return R('suicidio', 'No dejarla sola: psiquiatría hoy', C_ROJO, ['Intención, plan o intento reciente: se atiende hoy, sin importar el resto.', ...(v.alarma ? ['Además hay una alarma médica: estudiarla.'] : [])]);
  if (v.alarma) return R('alarma', 'Primero, estudiar la alarma', C_ROJO, ['Peso, fiebre, sangrado o déficit neurológico: estudiar lo orgánico en paralelo.', 'No esperar a que falle la terapia.']);
  if (!['normal', 'limita', 'incapacita'].includes(v.funcion)) return null;
  const n = [v.muchos, v.dura, v.mental, v.catastrofe, v.conflicto].filter(Boolean).length;
  const ps = v.mental || v.catastrofe || v.conflicto ? ['Ofrecer psicoterapia y tratar la depresión o la ansiedad si existen.'] : [];
  const ex = { malCurso: n };
  if (v.funcion === 'incapacita') return R('grave', 'Grave: atención en equipo', C_NARANJA, ['Psicoterapia, fisioterapia y un médico que coordine.', 'Si la consulta externa no basta: programa de día u hospital.', 'Mantener la cita contigo.', ...ps], ex);
  if (v.funcion === 'limita' || n) return R('moderado', 'Moderado: citas fijas y plan', C_AMBAR, [`Datos de mal curso: ${n} de 5.`, 'Revisar a la vez lo físico y lo psicosocial.', 'Metas pequeñas, actividad gradual y citas en el calendario.', ...ps], ex);
  return R('leve', 'Leve: explicar y dar seguimiento', C_VERDE, ['Explicar sin minimizar. Ejercicio, sueño y actividades que disfruta.', 'Cita en 2 a 4 semanas si la necesita.'], ex);
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options], required: false });

export const calculators = [
  {
    key: 'somaticoTipo', title: '¿Síntomas somáticos o ansiedad por enfermedad?', accent: C_NARANJA,
    subtitle: 'Orienta; no sustituye la entrevista',
    incompleteMsg: 'Elige cómo es el síntoma. Si hay preocupación excesiva, elige también el tiempo.',
    fields: [
      chk('alarma', 'sot-ala', 'Dato de alarma: peso, fiebre, sangrado, déficit neurológico'),
      sel('sintoma', 'sot-sin', 'Síntoma del cuerpo', [{ value: 'ninguno', label: 'Ninguno' }, { value: 'leve', label: 'Leve' }, { value: 'molesta', label: 'Molesta mucho o limita' }]),
      chk('ideas', 'sot-ide', 'Piensa todo el tiempo que es grave, sin proporción'),
      chk('miedo', 'sot-mie', 'Miedo intenso por su salud'),
      chk('tiempo', 'sot-tie', 'Tiempo o energía excesivos: revisarse, buscar, consultar'),
      chk('evita', 'sot-evi', 'Evita médicos u hospitales por miedo'),
      sel('duracion', 'sot-dur', '¿Cuánto lleva así?', [{ value: 'menos', label: '6 meses o menos' }, { value: 'mas', label: 'Más de 6 meses' }])
    ],
    compute: v => somaticoTipo(v),
    format: r => formatear(r, 'Löwe y colaboradores, 2022, y Kikas y colaboradores, 2024. Criterios resumidos con palabras propias.'),
    fragment: r => r.titulo
  },
  {
    key: 'crisisFuncional', title: 'Crisis: ¿funcional o epiléptica?', accent: C_ROJO,
    subtitle: 'Cuenta datos. No es una escala validada',
    incompleteMsg: 'Marca lo que alguien vio o se grabó en video.',
    fields: [
      chk('peligro', 'crf-pel', 'Sigue en crisis, primera vez, oxígeno o glucosa bajos, fiebre o embarazo'),
      chk('ojos', 'crf-ojo', 'Ojos cerrados durante el evento'),
      chk('larga', 'crf-lar', 'Duró más de 90 segundos'),
      chk('fluctua', 'crf-flu', 'La intensidad subía y bajaba'),
      chk('lado', 'crf-lad', 'Cabeza o cuerpo de lado a lado'),
      chk('asin', 'crf-asi', 'Brazos y piernas desincronizados'),
      chk('llanto', 'crf-lla', 'Lloró durante el evento'),
      chk('recuerda', 'crf-rec', 'Recuerda lo que pasó'),
      chk('confusion', 'crf-con', 'Quedó confundido después'),
      chk('ronquido', 'crf-ron', 'Respiración ruidosa, como ronquido'),
      chk('frontal', 'crf-fro', 'Breve, siempre igual o empieza dormido')
    ],
    compute: v => crisisFuncional(v),
    format: r => formatear(r, 'Signos de Bennett y colaboradores, 2021, y Dworetzky y Baslet, 2025. Orinarse o lastimarse no se cuenta: no distingue.'),
    fragment: r => r.titulo
  },
  {
    key: 'somaticoNivel', title: 'Síntomas funcionales: ¿cuánta atención necesita?', accent: C_AZUL,
    subtitle: 'Leve, moderado o grave',
    incompleteMsg: 'Elige cuánto limita su vida.',
    fields: [
      chk('suicidio', 'son-sui', 'Intención, plan o intento de suicidio reciente'),
      chk('alarma', 'son-ala', 'Alarma médica sin estudiar'),
      sel('funcion', 'son-fun', '¿Cuánto limita su vida?', [{ value: 'normal', label: 'Casi nada' }, { value: 'limita', label: 'Dejó algunas actividades' }, { value: 'incapacita', label: 'No puede trabajar o cuidarse' }]),
      chk('muchos', 'son-muc', 'Varios síntomas en distintos sistemas'),
      chk('dura', 'son-dur', 'Persiste o regresa seguido'),
      chk('mental', 'son-men', 'Depresión, ansiedad, trauma o adicción'),
      chk('catastrofe', 'son-cat', 'Piensa siempre en lo peor, o evita toda actividad'),
      chk('conflicto', 'son-cof', 'Relación difícil y repetida con sus médicos')
    ],
    compute: v => somaticoNivel(v),
    format: r => formatear(r, 'Resumen de la guía alemana de 2019 y de Henningsen y colaboradores, 2018. Los cortes entre niveles son orientativos.'),
    fragment: r => r.titulo
  }
];
