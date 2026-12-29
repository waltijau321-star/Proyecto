// topics/principios-bioetica/calculators.js - Dos guías para ordenar una decisión: rechazo de tratamiento y conflicto ético.
// No calculan un puntaje: aplican reglas de las fuentes. Los números entre corchetes son los de bibliografia[] en content.js.
//   rechazoTratamiento: [1] casos 1 y 2 y paternalismo; [2] art. 51 Bis 2 (quién autoriza y qué hacer sin nadie que autorice).
//   analizarConflicto: [1] cuatro preguntas y casos 3 a 6; [2] arts. 10 Bis, 41 Bis y 51 Bis 1.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3f5a7a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + `<br><br><span style="opacity:.85;font-size:12.5px;">${pie}</span>`;

/* ---------- Rechaza un tratamiento ---------- */

export function rechazoTratamiento(v) {
  if (!v.decide || !v.urgencia) return null;
  if (v.decide === 'no') {
    const previo = v.previo ? ['Ya había dicho o escrito lo que quería: eso se respeta.'] : ['Buscar si dejó voluntad anticipada o si alguien conoce sus deseos.'];
    if (v.urgencia === 'si') {
      if (v.previo) return { clave: 'previo', titulo: 'No puede decidir, pero ya había decidido', color: C_AMBAR, detalle: [...previo, 'Comprobar que lo dicho se aplica a esta situación.', 'Aliviar el sufrimiento en todos los casos.', 'Anotar la fuente de esa información.'] };
      if (v.representante) return { clave: 'urgente-familia', titulo: 'Autoriza el familiar o representante, ya', color: C_ROJO, detalle: [...previo, 'Preguntarle qué querría la persona, no qué quiere él.', 'No perder tiempo si la vida corre peligro.', 'Anotarlo en el expediente.'] };
      return { clave: 'urgente-solo', titulo: 'Tratar de inmediato', color: C_ROJO, detalle: [...previo, 'Peligro inminente y nadie que autorice: la ley mexicana pide actuar para proteger la vida.', 'Dejar constancia en el expediente.', 'Informar al comité de ética y a la autoridad judicial.'] };
    }
    return { clave: 'representa', titulo: 'Hay tiempo: buscar qué querría la persona', color: C_AZUL, detalle: [...previo, 'Corregir lo que nubla su mente: infección, dolor, fármacos o falta de oxígeno.', 'Repetir la valoración: puede recuperar la capacidad.', 'Si no, decide el familiar o representante, según los valores de ella.'] };
  }
  if (v.decide === 'duda') {
    if (v.urgencia === 'si') return { clave: 'duda-urgente', titulo: 'Duda con peligro inmediato', color: C_ROJO, detalle: ['Valorar la capacidad en ese momento: ¿entiende, razona y puede elegir?', 'Llamar a otro médico y al familiar mientras se prepara el tratamiento.', 'Si la enfermedad le impide razonar, tratar es defendible.', 'Pensar distinto al médico no es incapacidad.', 'Anotar qué se observó y por qué se decidió.'] };
    return { clave: 'duda', titulo: 'Primero, aclarar si puede decidir', color: C_AMBAR, detalle: ['Pedirle que explique con sus palabras qué tiene y qué pasa si no se trata.', 'Corregir dolor, miedo, sedantes o falta de oxígeno.', 'Pedir otra opinión si la duda sigue.', 'Pensar distinto al médico no es incapacidad.'] };
  }
  const falta = [];
  if (!v.informado) falta.push('Explicar de nuevo, sin términos médicos: objetivo, beneficios, riesgos y alternativas.');
  if (!v.libre) falta.push('Hablar a solas: comprobar que nadie la presiona.');
  if (falta.length) return { clave: 'informar', titulo: 'Puede decidir, pero falta asegurar lo básico', color: C_AMBAR, detalle: [...falta, 'Preguntar qué teme.', 'No tratarla en contra de su voluntad mientras tanto.'] };
  return { clave: 'respetar', titulo: 'Respetar su decisión', color: C_VERDE, detalle: ['Decide ella, aunque el resultado sea grave.', 'Preguntar qué teme y ofrecer otras opciones.', 'Ofrecer una segunda opinión.', 'No abandonarla: cita, alivio de síntomas y puerta abierta.', 'Anotar qué se explicó y qué respondió.'] };
}

/* ---------- Conflicto ético ---------- */

const CASOS = {
  ocultar: { titulo: 'Autonomía y deseo de proteger', pasos: ['Preguntar a la familia qué teme.', 'Preguntarle a la persona cuánto quiere saber y quién quiere que decida.', 'Si quiere saber, decírselo con tacto. Si delega, respetarlo.', 'No mentirle si pregunta.'] },
  noayuda: { titulo: 'Autonomía y no dañar', pasos: ['Preguntar qué espera lograr con eso.', 'Explicar por qué no lograría esa meta.', 'Ofrecer lo que sí ayuda, incluido el alivio de síntomas.', 'No hay deber de dar algo que no puede funcionar.'] },
  desacuerdo: { titulo: 'Quién habla por la persona', pasos: ['Buscar lo que ella dijo antes.', 'Reunir a todos en la misma conversación.', 'Preguntar qué querría ella, no qué quiere cada quien.'] },
  escaso: { titulo: 'Beneficio de una y justicia para todas', pasos: ['Usar un criterio escrito e igual para todos.', 'Comparar necesidad y probabilidad de recuperarse.', 'No usar dinero, posición social ni orden de llegada.', 'Que decida un equipo distinto del que trata, si existe.'] },
  error: { titulo: 'Verdad y miedo a las consecuencias', pasos: ['Atender primero el daño.', 'Decir qué pasó, qué efecto tuvo y qué se hará.', 'Ofrecer una disculpa.', 'Reportarlo al hospital.'] }
};

export function analizarConflicto(v) {
  const c = CASOS[v.caso];
  if (!c) return null;
  const faltan = [['clinica', '¿Qué tiene, qué opciones hay y qué se puede lograr?'], ['deseos', '¿Qué quiere o qué habría querido la persona?'], ['calidad', '¿Cómo viviría con y sin tratamiento, según ella?'], ['contexto', '¿Qué influye: familia, dinero, creencias, ley o interés propio?']].filter(([k]) => !v[k]).map(([, t]) => t);
  const comite = !!v.trabado;
  return { clave: v.caso, faltan: faltan.length, comite, titulo: c.titulo, color: comite ? C_ROJO : faltan.length ? C_AMBAR : C_VERDE, detalle: [
    ...(faltan.length ? ['<strong>Falta contestar:</strong> ' + faltan.join(' ')] : ['Las cuatro preguntas ya están contestadas.']),
    ...c.pasos,
    ...(comite ? ['Siguen sin acuerdo: pedir la opinión del comité de bioética.'] : []),
    'Anotar la decisión y la razón.'] };
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });

export const calculators = [
  {
    key: 'rechazoTratamiento', title: 'Rechaza un tratamiento', accent: '#8a4a3d',
    subtitle: 'Qué hacer, paso a paso',
    incompleteMsg: 'Elige si puede decidir y si hay peligro inmediato.',
    fields: [
      sel('decide', 'bio-r-dec', '¿Puede decidir ahora?', [['si', 'Sí: entiende, razona y elige'], ['duda', 'Tengo dudas'], ['no', 'No']]),
      sel('urgencia', 'bio-r-urg', '¿Hay peligro inmediato para su vida?', [['si', 'Sí'], ['no', 'No']]),
      chk('informado', 'bio-r-inf', 'Ya explicó con sus palabras qué pasa si no se trata'),
      chk('libre', 'bio-r-lib', 'Hablé a solas y nadie la presiona'),
      chk('previo', 'bio-r-pre', 'Dejó dicho o escrito lo que quería'),
      chk('representante', 'bio-r-rep', 'Hay un familiar o representante presente')
    ],
    compute: v => rechazoTratamiento(v),
    format: r => formatear(r, 'Varkey 2021 y Ley General de Salud de México, artículo 51 Bis 2. Ordena los pasos; no sustituye al comité ni a la asesoría legal. En otro país, revisa la ley local.'),
    fragment: r => r.titulo
  },
  {
    key: 'analizarConflicto', title: 'Cuatro preguntas para un conflicto', accent: '#3f5a7a',
    subtitle: 'Qué falta saber y cómo seguir',
    incompleteMsg: 'Elige qué está pasando.',
    fields: [
      sel('caso', 'bio-c-cas', '¿Qué está pasando?', [['ocultar', 'La familia pide ocultar el diagnóstico'], ['noayuda', 'Piden algo que no va a ayudar'], ['desacuerdo', 'La familia no se pone de acuerdo'], ['escaso', 'Un recurso no alcanza para todos'], ['error', 'Hubo un error que causó daño']]),
      chk('clinica', 'bio-c-cli', 'Sé qué tiene y qué se puede lograr'),
      chk('deseos', 'bio-c-des', 'Sé qué quiere o qué habría querido'),
      chk('calidad', 'bio-c-cal', 'Sé qué vida considera aceptable'),
      chk('contexto', 'bio-c-con', 'Revisé familia, dinero, creencias, ley e interés propio'),
      chk('trabado', 'bio-c-tra', 'Ya se habló y no hay acuerdo')
    ],
    compute: v => analizarConflicto(v),
    format: r => formatear(r, 'Varkey 2021 y Ley General de Salud de México, artículo 41 Bis. No da la respuesta: muestra qué falta preguntar.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
