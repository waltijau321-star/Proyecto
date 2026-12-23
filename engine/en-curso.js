// engine/en-curso.js
// Examen a medias: guardar en que pregunta va el residente para que, si sale y vuelve, siga en la
// 11 de 35 en vez de empezar otra vez en la 1 (pedido del autor, 10 dic 2026). Sirve a los dos
// examenes: el banco de un tema (study-view.js) y el examen simulado (exam-mode.js).
//
// Lo que se guarda es el ORDEN del mazo como indices del banco, no las preguntas: el banco ya
// viaja con la app y copiarlo al documento del usuario solo lo engordaria. Por eso la sesion lleva
// una firma del banco: si el tema cambio desde que se empezo (se agrego, quito o reescribio una
// pregunta), los indices ya no apuntan a la misma pregunta y la sesion se descarta en vez de
// mostrar una pregunta equivocada.
//
// Se guarda en el momento de CALIFICAR, con la posicion ya avanzada: quien contesta y se va sin
// pulsar "Siguiente" vuelve a la pregunta siguiente, y no puede contestar dos veces la misma (eso
// contaria dos veces en su progreso). Un caso en cascada se guarda solo al cerrar su ultimo paso,
// porque sus pasos se califican juntos: si se sale a la mitad, al volver retoma el caso entero.
//
// Las claves son escalares en cloud-sync (gana el ultimo dispositivo), a proposito: una por tema,
// y no un mapa de temas, porque una sesion terminada se BORRA, y con un mapa fusionado el otro
// dispositivo la resucitaria.
import { syncGet, syncSet } from './cloud-sync.js';

/* ---------------- Funciones puras (cubiertas en tests.js) ---------------- */

// Huella corta del texto de una pregunta (FNV-1a de 32 bits). Una cascada se identifica por su
// vineta y su primer paso, igual que questionId() de quiz-srs.js. Funciona tambien sobre el item
// ya preparado del examen simulado, que conserva `type`, `vignette` y `steps` del original.
export function huella(item) {
  if (!item) return '';
  const texto = item.type === 'cascade'
    ? (item.vignette || '') + '|' + ((item.steps && item.steps[0] && item.steps[0].q) || '')
    : (item.q || '');
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

export function firmaBanco(banco) {
  return (banco || []).length + '-' + huella({ q: (banco || []).map(huella).join(',') });
}

// Sesion del banco de un tema, lista para guardar. `siguiente` es la posicion de la proxima
// pregunta sin contestar.
export function sesionDeQuiz(deck, banco, siguiente, score, extra = {}) {
  return {
    orden: deck.map(it => banco.indexOf(it)),
    qIndex: siguiente,
    score,
    firma: firmaBanco(banco),
    t: Date.now(),
    ...extra
  };
}

// Devuelve { deck, qIndex, score, ... } si la sesion se puede reanudar con este banco, o null.
// No se reanuda una sesion sin nada contestado (no hay nada que conservar) ni una terminada.
export function restaurarQuiz(s, banco) {
  if (!s || typeof s !== 'object' || !Array.isArray(banco)) return null;
  if (s.firma !== firmaBanco(banco)) return null;
  const orden = s.orden;
  if (!Array.isArray(orden) || orden.length !== banco.length) return null;
  const vistos = new Set();
  for (const i of orden) {
    if (!Number.isInteger(i) || i < 0 || i >= banco.length || vistos.has(i)) return null;
    vistos.add(i);
  }
  if (!Number.isInteger(s.qIndex) || s.qIndex <= 0 || s.qIndex >= orden.length) return null;
  return {
    deck: orden.map(i => banco[i]),
    qIndex: s.qIndex,
    score: Number.isFinite(s.score) ? s.score : 0,
    fichasCerradasAlEmpezar: !!s.fichasCerradasAlEmpezar
  };
}

// Examen simulado: cada pregunta se guarda como [tema, indice en el banco del tema, huella], y las
// de un caso clinico llevan ademas su paso. Un examen guardado antes de que los casos entraran
// completos no lo trae: vale 0, que es el unico paso que entonces salia.
export function itemsDeExamen(deck) {
  return deck.map(q => q.paso === undefined ? [q.topicId, q.srsIndex, huella(q)] : [q.topicId, q.srsIndex, huella(q), q.paso]);
}

// Rehace el mazo a partir de los items guardados y de las preguntas disponibles hoy (el mazo
// 'mixta' completo de los temas implicados). null si alguna ya no existe o cambio de texto.
export function reconstruirMazo(items, candidatas) {
  if (!Array.isArray(items) || !items.length) return null;
  const porClave = new Map((candidatas || []).map(q => [q.topicId + ':' + q.srsIndex + ':' + (q.paso || 0), q]));
  const deck = [];
  for (const it of items) {
    if (!Array.isArray(it) || it.length < 3) return null;
    const q = porClave.get(it[0] + ':' + it[1] + ':' + (it[3] || 0));
    if (!q || huella(q) !== it[2]) return null;
    deck.push(q);
  }
  return deck;
}

/* ---------------- Almacenamiento ---------------- */

const QUIZ_PREFIX = 'rm:quiz-en-curso:';
export const EXAMEN_KEY = 'rm:examen-en-curso';

export function leerQuizEnCurso(topicId) { return syncGet(QUIZ_PREFIX + topicId, null); }
export function guardarQuizEnCurso(topicId, sesion) { syncSet(QUIZ_PREFIX + topicId, sesion); }
export function borrarQuizEnCurso(topicId) {
  if (syncGet(QUIZ_PREFIX + topicId, null) !== null) syncSet(QUIZ_PREFIX + topicId, null);
}

export function leerExamenEnCurso() {
  const s = syncGet(EXAMEN_KEY, null);
  if (!s || !Array.isArray(s.items) || !Number.isInteger(s.qIndex) || s.qIndex >= s.items.length) return null;
  return s;
}
export function guardarExamenEnCurso(sesion) { syncSet(EXAMEN_KEY, sesion); }
export function borrarExamenEnCurso() {
  if (syncGet(EXAMEN_KEY, null) !== null) syncSet(EXAMEN_KEY, null);
}
