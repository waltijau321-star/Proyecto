// engine/cloud-sync.js
// Capa de sincronización: reemplazo "drop-in" de localStorage que además escribe a Firestore
// cuando hay sesión iniciada. syncGet/syncSet mantienen la misma firma síncrona que ya usaban
// las funciones load/save de cada módulo, para no convertir el código existente en asíncrono.
//
// Documento único por usuario: users/{uid}, un campo por cada clave de localStorage (el nombre
// de la clave se usa tal cual como nombre de campo, sin mapeo, así cualquier protocolo o
// tema nuevo funciona automáticamente sin tocar este archivo).
//
// Tres reglas que sostienen la sincronización entre dispositivos:
//   1. Se LEE la nube en cada arranque y al volver a la app, siempre ANTES de escribir. Cada
//      clave se envía entera, así que un dispositivo que llevaba días abierto pisaba con datos
//      viejos lo estudiado en otro.
//   2. Lo que no se alcanzó a enviar (sin red, o una escritura que falló) queda anotado en
//      localStorage y se reintenta después de fusionarlo con la nube.
//   3. El navegador recuerda de quién es el estado local. Si entra otra persona, se descarta lo
//      anterior: en una tablet compartida, el residente nuevo no hereda el progreso del previo.

import { doc, getDoc, getDocs, collection, setDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js';
import { db, firebaseReady } from './firebase-config.js';
import { mostrarAvisoGuardado, quitarAvisoGuardado } from './aviso-guardado.js';
// Ciclo a propósito (quiz-srs.js importa este archivo): solo se usa dentro de funciones.
import { SRS_INTERVALS } from './quiz-srs.js';

const DEBOUNCE_MS = 2000;
const MAX_WAIT_MS = 10000;
// Presupuesto de espera en el arranque. Sin red, la promesa de Firestore no se resuelve (ni
// falla) hasta mucho después, y el arranque de una PWA no puede quedarse colgado esperándola:
// si se agota, se sigue con lo local y se reintenta en el próximo arranque.
const BOOT_SYNC_MS = 2500;
// Avisar de que no se guarda. Firestore falla de dos maneras: rechaza la escritura (documento
// demasiado grande, permiso), o la reintenta por dentro sin contestar nunca (cuota agotada). La
// primera avisa al segundo rechazo seguido; la segunda, tras SIN_RESPUESTA_MS.
const REINTENTO_MS = 15000;
const REINTENTO_LARGO = 300000;
const SIN_RESPUESTA_MS = 60000;
// Volver a leer la nube: al regresar a la app (con esta pausa entre lecturas), y antes de escribir
// si la última lectura ya es vieja, que cubre la pantalla que se quedó encendida sin ocultarse.
const PAUSA_LECTURA_MS = 30000;
const LECTURA_VIEJA_MS = 300000;

const OWNER_KEY = 'rm:local-owner-uid';     // de quién es el estado local de este navegador
const PENDING_KEY = 'rm:sync-pending';      // claves escritas que todavía no llegaron a la nube
const KEEP_ON_CLEAR = ['rm:remember-user', 'rm:remember-email'];
const META_FIELDS = ['updatedAt', 'createdAt', 'schemaVersion', 'email', 'presencia'];

let currentUser = null;
let userDocRef = null;
let mirror = {};              // espejo en memoria de todas las claves conocidas
let dirtyKeys = new Set();
let debounceTimer = null;
let maxWaitTimer = null;
let fallos = 0;               // rechazos seguidos
let reintentoTimer = null;
let vigiaTimer = null;
let ultimaLectura = 0;
let lecturaEnCurso = null;
const version = new Map();    // cuántas veces se ha escrito cada clave en esta sesión

function isControlKey(k) {
  return k === OWNER_KEY || k === PENDING_KEY || k.startsWith('rm:cloud-synced:');
}
function isSyncedKey(k) {
  return !isControlKey(k) && (k.startsWith('rm:') || k.startsWith('flashcard-progress:'));
}

function rawLocalGet(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : JSON.parse(v);
  } catch (e) { return fallback; }
}
function rawLocalSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

/* ---------- Cola de escrituras pendientes (sobrevive a recargar la página) ---------- */
function readPending() {
  try {
    const v = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
    return Array.isArray(v) ? v.filter(k => typeof k === 'string') : [];
  } catch (e) { return []; }
}
function persistPending() {
  try {
    if (dirtyKeys.size) localStorage.setItem(PENDING_KEY, JSON.stringify([...dirtyKeys]));
    else localStorage.removeItem(PENDING_KEY);
  } catch (e) {}
}

// Corre `promise` con tope de tiempo: devuelve null si tarda de más o si falla.
function withTimeout(promise, ms) {
  let timer = null;
  return Promise.race([
    Promise.resolve(promise).catch(() => null),
    new Promise(resolve => { timer = setTimeout(() => resolve(null), ms); })
  ]).then(v => { if (timer) clearTimeout(timer); return v; });
}

// Solo el progreso se relee con la app abierta. El paciente de VPO o Pediatría, los protocolos y
// las pestañas están pintados en pantalla: cambiarlos por debajo dejaría a la vista los datos de
// un paciente y en memoria los de otro. Esos se fusionan únicamente al arrancar.
export function esProgreso(key) {
  return key.startsWith('rm:quiz-srs:') || key.startsWith('flashcard-progress:')
    || ['rm:quiz-progress', 'rm:dias-estudio', 'rm:exam-history'].includes(key);
}

/* ---------- Estrategia de fusión por tipo de clave ---------- */
// Exportada para tests.js: es una función pura, y lo que hay que vigilar es que cada clave nueva
// que guarde un mapa declare su estrategia. Exportarla no cambia el comportamiento del archivo
// (mismo criterio que con mergeValue).
export function strategyFor(key) {
  if (key === 'rm:quiz-progress') return 'quiz';
  // Leitner (una caja y una fecha por elemento): fichas de repaso y repetición espaciada del
  // banco de preguntas. Fusionar elemento por elemento, no como un bloque: si no, practicar en
  // dos dispositivos hacía que el documento de la nube pisara entero el calendario local.
  if (key.startsWith('flashcard-progress:') || key.startsWith('rm:quiz-srs:')) return 'leitner';
  if (key.startsWith('rm:proto:')) return 'bool-map';
  if (key === 'rm:topics-reviewed') return 'bool-map';
  // VPO: lo marcado para la nota (fármacos y estudios) es acumulativo y se une entre dispositivos
  // (marcar en el celular durante el pase y terminar la nota en la computadora). No vale
  // marcar todo el prefijo 'rm:vpo:' como bool-map: 'rm:vpo:tab' guarda una cadena y
  // 'rm:vpo:ruta' un camino de decisiones, y unir dos caminos daría ramas contradictorias.
  // Para esos dos la estrategia escalar es la correcta: gana el último dispositivo.
  if (key === 'rm:vpo:farmacos' || key === 'rm:vpo:estudios') return 'bool-map';
  // Dias de estudio (la racha de Inicio): la union es la semantica correcta, porque un dia
  // estudiado en cualquiera de los dos dispositivos se estudio. Con la estrategia escalar por
  // defecto el documento de la nube pisaba el mapa local, asi que estudiar en el telefono
  // borraba los dias de la computadora en silencio.
  if (key === 'rm:dias-estudio') return 'bool-map';
  // "Tus herramientas" de Inicio (engine/herramientas.js). El conteo de uso es un registro por
  // herramienta con la marca `t` de su ultima apertura: se unen las herramientas de los dos lados
  // y, de una misma, gana el registro de quien la abrio despues. Las sugerencias rechazadas son
  // acumulativas: decir que no en el telefono vale tambien en la computadora. La lista fijada
  // ('rm:herramientas') es escalar a proposito: es un orden elegido, y mezclar dos ordenes daria
  // uno que nadie eligio.
  if (key === 'rm:herramientas-uso') return 'mapa-reciente';
  if (key === 'rm:herramientas-descartadas') return 'bool-map';
  return 'scalar';
}

// Cuándo se contestó un elemento. No se guarda, pero se deduce: `next` es esa hora más el intervalo
// de su caja (por la facilidad, en las preguntas).
function contestadoEn(e) {
  if (typeof e.next !== 'number') return 0;
  return e.next - Math.round((SRS_INTERVALS[e.box] || 0) * (typeof e.ease === 'number' ? e.ease : 1));
}

export function mergeValue(key, localVal, cloudVal) {
  if (cloudVal === undefined) return localVal;
  if (localVal === undefined || localVal === null) return cloudVal;
  const strategy = strategyFor(key);

  if (strategy === 'quiz') {
    const merged = {};
    const topics = new Set([...Object.keys(localVal || {}), ...Object.keys(cloudVal || {})]);
    topics.forEach(t => {
      const l = (localVal && localVal[t]) || { correct: 0, incorrect: 0 };
      const c = (cloudVal && cloudVal[t]) || { correct: 0, incorrect: 0 };
      merged[t] = { correct: Math.max(l.correct || 0, c.correct || 0), incorrect: Math.max(l.incorrect || 0, c.incorrect || 0) };
    });
    return merged;
  }

  if (strategy === 'leitner') {
    const merged = {};
    const cards = new Set([...Object.keys(localVal || {}), ...Object.keys(cloudVal || {})]);
    cards.forEach(idx => {
      const l = (localVal && localVal[idx]) || null;
      const c = (cloudVal && cloudVal[idx]) || null;
      if (!l) { merged[idx] = c; return; }
      if (!c) { merged[idx] = l; return; }
      // Gana la respuesta más reciente. Hasta el 31 dic 2026 ganaba la caja más alta, y una
      // pregunta fallada en un dispositivo volvía a darse por dominada desde el otro.
      merged[idx] = contestadoEn(l) >= contestadoEn(c) ? l : c;
    });
    return merged;
  }

  if (strategy === 'bool-map') {
    const merged = { ...(cloudVal || {}) };
    Object.keys(localVal || {}).forEach(k => {
      merged[k] = !!(localVal[k]) || !!(merged[k]);
    });
    return merged;
  }

  if (strategy === 'mapa-reciente') {
    const merged = {};
    const claves = new Set([...Object.keys(localVal || {}), ...Object.keys(cloudVal || {})]);
    claves.forEach(k => {
      const l = (localVal && localVal[k]) || null;
      const c = (cloudVal && cloudVal[k]) || null;
      if (!l) { merged[k] = c; return; }
      if (!c) { merged[k] = l; return; }
      merged[k] = (l.t || 0) > (c.t || 0) ? l : c;
    });
    return merged;
  }

  // scalar: preferir el valor de la nube si no está vacío, si no, conservar el local.
  if (cloudVal !== '' && cloudVal !== null && cloudVal !== undefined) return cloudVal;
  return localVal;
}

/* ---------- API pública: mismo contrato síncrono que localStorage ---------- */
export function syncGet(key, fallback) {
  if (Object.prototype.hasOwnProperty.call(mirror, key)) return mirror[key];
  const v = rawLocalGet(key, fallback);
  mirror[key] = v;
  return v;
}

export function syncSet(key, value) {
  mirror[key] = value;
  rawLocalSet(key, value);
  if (!currentUser || !firebaseReady) return;
  dirtyKeys.add(key);
  version.set(key, (version.get(key) || 0) + 1);
  persistPending();
  scheduleFlush();
}

function scheduleFlush() {
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(flushPendingWrites, DEBOUNCE_MS);
  if (!maxWaitTimer) maxWaitTimer = setTimeout(flushPendingWrites, MAX_WAIT_MS);
}

// Hay avance que solo existe en este dispositivo. Lo pregunta el cierre de sesión antes de borrar.
export function hayPendientes() {
  return [...dirtyKeys, ...readPending()].some(isSyncedKey);
}

function vigilarRespuesta() {
  if (vigiaTimer) return;
  const desde = Date.now();
  vigiaTimer = setTimeout(() => {
    vigiaTimer = null;
    if (!currentUser || !hayPendientes()) return;
    // Sin red es normal que no conteste, y un teléfono que estuvo dormido dispara tarde este
    // temporizador antes de reconectar: en esos casos se vuelve a contar en vez de avisar.
    const dormido = Date.now() - desde > SIN_RESPUESTA_MS * 1.5;
    if (navigator.onLine === false || document.hidden || dormido) vigilarRespuesta();
    else mostrarAvisoGuardado(flushPendingWrites);
  }, SIN_RESPUESTA_MS);
}

function reiniciarVigilancia() {
  fallos = 0;
  if (vigiaTimer) { clearTimeout(vigiaTimer); vigiaTimer = null; }
  if (reintentoTimer) { clearTimeout(reintentoTimer); reintentoTimer = null; }
  quitarAvisoGuardado();
}

export async function flushPendingWrites() {
  if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
  if (maxWaitTimer) { clearTimeout(maxWaitTimer); maxWaitTimer = null; }
  if (!currentUser || !firebaseReady || !userDocRef) return;
  // Sin red no se encola nada en Firestore: saldría al reconectar, antes de leer la nube. Las
  // claves siguen anotadas y las envía el evento 'online'.
  if (navigator.onLine === false) return;
  // Con la app oculta no hay tiempo de leer antes: se envía directo.
  if (!document.hidden && (lecturaEnCurso || Date.now() - ultimaLectura > LECTURA_VIEJA_MS)) {
    await releerNube();
    if (!currentUser || !userDocRef) return;
  }

  // Se envían tanto lo sucio de esta sesión como lo que quedó anotado de una sesión anterior.
  const keys = [...new Set([...dirtyKeys, ...readPending()])].filter(isSyncedKey);
  if (!keys.length) return;

  const payload = {};
  keys.forEach(k => {
    // Una clave anotada como pendiente que ya no existe ni en el espejo ni en disco se omite:
    // escribirla como null borraría ese campo en la nube, que es lo contrario de lo que se quiere.
    if (Object.prototype.hasOwnProperty.call(mirror, k)) {
      payload[k] = mirror[k] === undefined ? null : mirror[k];
      return;
    }
    let crudo = null;
    try { crudo = localStorage.getItem(k); } catch (e) { crudo = null; }
    if (crudo === null) { dirtyKeys.delete(k); return; }
    payload[k] = rawLocalGet(k, null);
  });
  if (!Object.keys(payload).length) { persistPending(); return; }
  payload.updatedAt = serverTimestamp();
  payload.schemaVersion = 1;

  const usuario = currentUser;
  const enviadas = new Map(keys.map(k => [k, version.get(k)]));
  vigilarRespuesta();
  try {
    await setDoc(userDocRef, payload, { merge: true });
    if (currentUser !== usuario) return; // cambió la sesión mientras viajaba
    // Lo que se volvió a escribir mientras viajaba sigue pendiente: lo enviado ya es viejo.
    keys.forEach(k => { if (version.get(k) === enviadas.get(k)) dirtyKeys.delete(k); });
    reiniciarVigilancia();
  } catch (e) {
    if (currentUser !== usuario) return;
    // Importante: las claves NO se dan por enviadas. Antes se limpiaban antes del await y el
    // error se tragaba, así que una escritura fallida se perdía para siempre.
    keys.forEach(k => dirtyKeys.add(k));
    fallos++;
    if (fallos >= 2) mostrarAvisoGuardado(flushPendingWrites);
    if (!reintentoTimer) {
      reintentoTimer = setTimeout(() => { reintentoTimer = null; flushPendingWrites(); },
        fallos === 1 ? REINTENTO_MS : REINTENTO_LARGO);
    }
  }
  persistPending();
}

// Última conexión (engine/presencia.js). Escritura directa y sin reintento: sin red no se encola,
// porque al volver la señal diría que la persona estaba ahí a la hora en que se envió.
export function guardarPresencia(datos) {
  if (!currentUser || !firebaseReady || !userDocRef || navigator.onLine === false) return;
  setDoc(userDocRef, { presencia: { ...datos, visto: serverTimestamp() } }, { merge: true }).catch(() => {});
}

/* ---------- Borrado del estado local (cierre de sesión o cambio de usuario) ---------- */
// Deja el navegador como recién instalado, salvo la comodidad de "recordar usuario". Se usa al
// cerrar sesión y al detectar que el estado local es de otra persona.
export function clearLocalData() {
  try {
    Object.keys(localStorage).forEach(k => {
      if (KEEP_ON_CLEAR.includes(k)) return;
      if (k.startsWith('rm:') || k.startsWith('flashcard-progress:')) localStorage.removeItem(k);
    });
  } catch (e) {}
  mirror = {};
  dirtyKeys.clear();
}

/* ---------- Traer la nube a este dispositivo ---------- */
// Fusiona campo por campo y deja el resultado en local. Lo que queda distinto de la nube se marca
// como sucio: lo sube el flush normal, con reintento si falla. `antes` son las versiones de cada
// clave al empezar a leer: lo escrito mientras viajaba la lectura cuenta como pendiente.
// `propio`: el estado local ya era de esta cuenta. Entonces un valor suelto sin nada pendiente ya
// está en la nube, y si allá hay otro es más nuevo, aunque sea "vacío" (un examen ya terminado).
function integrarNube(cloudDoc, antes, incluir, propio) {
  const pendientes = new Set([...dirtyKeys, ...readPending()]);
  let cambioLocal = false;
  Object.keys(cloudDoc).forEach(k => {
    if (META_FIELDS.includes(k) || !incluir(k)) return;
    const localVal = rawLocalGet(k, undefined);
    const pendiente = pendientes.has(k) || version.get(k) !== antes.get(k);
    let value;
    if (propio && localVal !== undefined && strategyFor(k) === 'scalar') value = pendiente ? localVal : cloudDoc[k];
    else value = mergeValue(k, localVal, cloudDoc[k]);
    if (stable(value) !== stable(localVal)) cambioLocal = true;
    mirror[k] = value;
    rawLocalSet(k, value);
    if (stable(value) !== stable(cloudDoc[k])) dirtyKeys.add(k);
  });
  persistPending();
  if (hayPendientes()) scheduleFlush();
  return cambioLocal;
}

// Firestore devuelve las llaves de un mapa en su propio orden: compararlas tal cual daría por
// distinto lo que es igual, y cada lectura acabaría en una escritura.
function stable(v) {
  return JSON.stringify(v, (_, x) => (x && typeof x === 'object' && !Array.isArray(x))
    ? Object.fromEntries(Object.keys(x).sort().map(k => [k, x[k]])) : x);
}

// Devuelve true si se pudo leer. Varias llamadas a la vez comparten la misma lectura.
export function releerNube() {
  if (lecturaEnCurso) return lecturaEnCurso;
  if (!currentUser || !firebaseReady || !userDocRef) return Promise.resolve(false);
  const usuario = currentUser;
  const antes = new Map(version);
  lecturaEnCurso = withTimeout(getDoc(userDocRef).then(s => ({ s })), BOOT_SYNC_MS).then(read => {
    lecturaEnCurso = null;
    if (!read || currentUser !== usuario) return false;
    ultimaLectura = Date.now();
    if (read.s.exists() && integrarNube(read.s.data(), antes, esProgreso, true)) {
      window.dispatchEvent(new CustomEvent('rm:nube-actualizada'));
    }
    return true;
  });
  return lecturaEnCurso;
}

/* ---------- Arranque de sesión: siembra o fusión ---------- */
export async function initCloudSync(user) {
  currentUser = user;
  ultimaLectura = 0;
  lecturaEnCurso = null;
  reiniciarVigilancia();
  if (!user || !firebaseReady) { userDocRef = null; return; }

  userDocRef = doc(db, 'users', user.uid);

  // (1) Dispositivo compartido: lo que haya quedado de otra persona se descarta ANTES de
  // sembrar o fusionar nada, o el documento del usuario nuevo nacería con el progreso del anterior.
  const owner = localStorage.getItem(OWNER_KEY);
  if (owner && owner !== user.uid) clearLocalData();
  try { localStorage.removeItem('rm:cloud-synced:' + user.uid); } catch (e) {} // marcador de la versión anterior

  // (2) Leer la nube, antes de enviar lo pendiente: así se fusiona en vez de pisarla. Se
  // envuelve en un objeto para distinguir "no hay documento" (snap.s
  // existe y exists() es false) de "no se pudo leer" (sin red: null). La diferencia importa:
  // tratar un fallo de red como documento inexistente sembraría la nube con lo local y podría
  // pisar el progreso real del usuario.
  const antes = new Map(version);
  const read = await withTimeout(getDoc(userDocRef).then(s => ({ s })), BOOT_SYNC_MS);
  if (!read || !read.s) return; // sin red: se opera con lo local y se reintenta al reconectar
  ultimaLectura = Date.now();
  const cloudDoc = read.s.exists() ? read.s.data() : null;

  if (!cloudDoc) {
    // Documento nuevo: sembrar desde lo que ya haya en localStorage de este navegador (que tras
    // el paso (1) es de este usuario, no de otro).
    const seeded = { updatedAt: serverTimestamp(), createdAt: serverTimestamp(), schemaVersion: 1, email: user.email || '' };
    Object.keys(localStorage).forEach(k => {
      if (isSyncedKey(k)) seeded[k] = rawLocalGet(k, null);
    });
    try {
      await setDoc(userDocRef, seeded, { merge: true });
      Object.keys(seeded).forEach(k => { if (version.get(k) === antes.get(k)) dirtyKeys.delete(k); });
      persistPending();
    } catch (e) {
      Object.keys(seeded).filter(isSyncedKey).forEach(k => dirtyKeys.add(k));
      persistPending();
      scheduleFlush();
    }
    try { localStorage.setItem(OWNER_KEY, user.uid); } catch (e) {}
    return;
  }

  // Mantiene el correo (y, si falta por ser una cuenta anterior a este campo, la fecha de alta)
  // al día. No se espera: es un dato de perfil, no bloquea el arranque.
  const profilePatch = {};
  if (cloudDoc.email !== (user.email || '')) profilePatch.email = user.email || '';
  if (!cloudDoc.createdAt) profilePatch.createdAt = serverTimestamp();
  if (Object.keys(profilePatch).length) {
    setDoc(userDocRef, profilePatch, { merge: true }).catch(() => {});
  }

  integrarNube(cloudDoc, antes, () => true, owner === user.uid);

  try { localStorage.setItem(OWNER_KEY, user.uid); } catch (e) {}
}

/* ---------- Panel de administración: lista de todos los usuarios registrados ---------- */
export async function fetchAllUsers() {
  const snap = await getDocs(collection(db, 'users'));
  return snap.docs.map(d => ({ uid: d.id, ...d.data() }));
}

window.addEventListener('visibilitychange', () => {
  if (document.hidden) flushPendingWrites();
  else if (Date.now() - ultimaLectura > PAUSA_LECTURA_MS) releerNube();
});
// pagehide es el único evento fiable en iOS cuando la pestaña se descarta; beforeunload se deja
// como respaldo en escritorio. Si ninguno alcanza a entregar la escritura, las claves quedan
// anotadas en PENDING_KEY y se reintentan en el siguiente arranque.
window.addEventListener('pagehide', () => { flushPendingWrites(); });
window.addEventListener('beforeunload', () => { flushPendingWrites(); });
window.addEventListener('online', () => { releerNube().then(() => flushPendingWrites()); });
