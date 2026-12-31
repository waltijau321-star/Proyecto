// engine/admin.js
// Panel de administración: lista de todos los usuarios registrados (solo visible para
// los correos en ADMIN_EMAILS). Lee directo de Firestore vía fetchAllUsers(); las reglas
// de seguridad son las que realmente restringen el acceso, esto solo oculta la sección en la UI.
import { collection, getDocs, query, orderBy, limit, where, onSnapshot, doc, deleteDoc } from 'https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js';
import { ADMIN_EMAILS, db } from './firebase-config.js';
import { getCurrentUser } from './auth.js';
import { fetchAllUsers } from './cloud-sync.js';
import { escHtml as esc } from './texto-seguro.js';
import { registry } from '../topics/registry.js';
import { leerPresencia, haceCuanto, VENTANA_EN_LINEA_MS } from './presencia.js';

export function isAdmin() {
  const user = getCurrentUser();
  return !!(user && user.email && ADMIN_EMAILS.includes(user.email));
}

function formatDate(ts) {
  if (!ts || !ts.toDate) return '–';
  return ts.toDate().toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
}

function topicTitle(id) { return (registry.find(t => t.id === id) || {}).titulo || id; }

/* ---------------- Reportes de las notas de la comunidad ----------------
   Los manda engine/topic-chat.js cuando alguien reporta una nota. El id es determinista
   (mensajeId_uid), así que una persona solo puede reportar una vez cada nota. "Descartar" borra
   el reporte, no la nota: la nota se borra desde el propio panel de notas del tema. */
async function fetchReportes() {
  const snap = await getDocs(query(collection(db, 'reportes'), orderBy('createdAt', 'desc'), limit(50)));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

function reportesHTML(reportes, error) {
  if (error) return `<div class="auth-error">No se pudieron cargar los reportes.</div>`;
  if (!reportes.length) return `<p class="home-subhead-note">No hay reportes sin revisar.</p>`;
  const filas = reportes.map(r => `
    <tr>
      <td>${esc(topicTitle(r.temaId))}</td>
      <td>${esc(r.motivo)}</td>
      <td class="admin-reporte-texto">${esc(r.textoCopia)}</td>
      <td>${formatDate(r.createdAt)}</td>
      <td class="admin-reporte-acc">
        <button type="button" class="home-quick" onclick="rmGoTopic('${esc(r.temaId)}')">Ir al tema</button>
        <button type="button" class="home-quick" onclick="rmDescartarReporte('${esc(r.id)}')">Descartar</button>
      </td>
    </tr>`).join('');
  return `<p class="home-subhead-note">${reportes.length} reporte${reportes.length === 1 ? '' : 's'} sin revisar. Para borrar la nota, abre el tema y usa el panel de notas.</p>
    <div class="admin-table-wrap"><table class="admin-table">
      <thead><tr><th>Tema</th><th>Motivo</th><th>Nota reportada</th><th>Fecha</th><th></th></tr></thead>
      <tbody>${filas}</tbody>
    </table></div>`;
}

window.rmDescartarReporte = async (id) => {
  try { await deleteDoc(doc(db, 'reportes', id)); } catch (e) { /* la vista se recarga igual */ }
  mountAdmin(document.getElementById('admin-root'));
};

// La columna "% que lo repasó" se quito el 5 dic 2026: leia la palomita manual de "tema
// repasado" del temario, que desaparecio con sus botones y habria dejado la cifra congelada.
function cohortStatsHTML(users) {
  const perTopic = {};
  let totalAnswered = 0;
  users.forEach(u => {
    const progress = u['rm:quiz-progress'] || {};
    Object.keys(progress).forEach(topicId => {
      const { correct = 0, incorrect = 0 } = progress[topicId] || {};
      if (!perTopic[topicId]) perTopic[topicId] = { correct: 0, incorrect: 0 };
      perTopic[topicId].correct += correct;
      perTopic[topicId].incorrect += incorrect;
      totalAnswered += correct + incorrect;
    });
  });

  const topicIds = Object.keys(perTopic);
  if (!topicIds.length) {
    return `<p class="home-subhead-note">Todavía no hay respuestas de quiz registradas en el grupo.</p>`;
  }
  const accuracyRows = topicIds
    .map(id => {
      const t = perTopic[id];
      const answered = t.correct + t.incorrect;
      const acc = answered ? Math.round((t.correct / answered) * 100) : 0;
      return { id, acc, answered };
    })
    .sort((a, b) => a.acc - b.acc)
    .map(r => `
      <tr>
        <td>${esc(topicTitle(r.id))}</td>
        <td class="mono" style="color:${r.acc >= 70 ? '#2f6f5e' : '#8c3a34'};font-weight:600;">${r.acc}%</td>
        <td>${r.answered}</td>
      </tr>`).join('');

  return `
    <div class="home-progress-stats">
      <div class="home-stat"><span class="home-stat-n">${totalAnswered}</span><span class="home-stat-l">Preguntas respondidas (grupo)</span></div>
      <div class="home-stat"><span class="home-stat-n">${topicIds.length}</span><span class="home-stat-l">Temas con actividad</span></div>
    </div>
    <p class="home-subhead-note">Ordenado del tema con menor precisión al de mayor, para ver dónde reforzar en el grupo.</p>
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr><th>Tema</th><th>Precisión del grupo</th><th>Preguntas respondidas</th></tr></thead>
        <tbody>${accuracyRows}</tbody>
      </table>
    </div>`;
}

const EVENT_LABELS = {
  quiz: { start: 'quizStart', complete: 'quizComplete', label: 'Quiz por tema' },
  exam: { start: 'examStart', complete: 'examComplete', label: 'Examen simulado' },
  flashcard: { start: 'flashcardStart', complete: 'flashcardComplete', label: 'Fichas (por tema)' },
  deckReview: { start: 'deckReviewStart', complete: 'deckReviewComplete', label: 'Fichas (mazo, Inicio)' },
  case: { start: 'caseStart', complete: 'caseComplete', label: 'Caso clínico' }
};
const SECTION_LABELS = { inicio: 'Inicio', estudio: 'Estudio', calc: 'Calc', protocolos: 'Protocolos', vpo: 'VPO', pediatria: 'Pediatría', examen: 'Examen', admin: 'Admin' };

/* `rm:usage-stats` NO es "quien activo la analitica": no existe ese ajuste en ninguna parte de la
   app, y usage-tracking.js lo dice en su cabecera ("no es una preferencia configurable"). El campo
   falta solo en la cuenta de quien no ha usado la app desde que el contador existe. Las tres
   etiquetas de esta seccion decian "opt-in" / "activada" y hacian leer el denominador al reves:
   parecian el numero de voluntarios cuando son, simplemente, los usuarios con uso registrado. */
function usageStatsHTML(users) {
  const conUso = users.filter(u => u['rm:usage-stats']);
  if (!conUso.length) {
    return `<p class="home-subhead-note">Todavía no hay contadores de uso de nadie.</p>`;
  }

  const sections = {}, topics = {}, events = {};
  conUso.forEach(u => {
    const s = u['rm:usage-stats'] || {};
    Object.entries(s.sections || {}).forEach(([k, v]) => { sections[k] = (sections[k] || 0) + v; });
    Object.entries(s.topics || {}).forEach(([k, v]) => { topics[k] = (topics[k] || 0) + v; });
    Object.entries(s.events || {}).forEach(([k, v]) => { events[k] = (events[k] || 0) + v; });
  });

  const sectionRows = Object.entries(sections).sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `<tr><td>${esc(SECTION_LABELS[k] || k)}</td><td>${v}</td></tr>`).join('');
  const topicRows = Object.entries(topics).sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `<tr><td>${esc(topicTitle(k))}</td><td>${v}</td></tr>`).join('');
  const completionRows = Object.values(EVENT_LABELS).map(({ start, complete, label }) => {
    const s = events[start] || 0, c = events[complete] || 0;
    const rate = s ? Math.round((c / s) * 100) : null;
    return `<tr><td>${label}</td><td>${s}</td><td>${c}</td><td class="mono" style="color:${rate === null ? 'var(--ink-faint)' : rate >= 70 ? '#2f6f5e' : '#8c3a34'};font-weight:600;">${rate === null ? '–' : rate + '%'}</td></tr>`;
  }).join('');

  return `
    <div class="home-progress-stats">
      <div class="home-stat"><span class="home-stat-n">${conUso.length}</span><span class="home-stat-l">Usuarios con uso registrado</span></div>
    </div>
    <h3 style="color:var(--ink);font-weight:600;margin:20px 0 10px;font-size:14px;">Finalización por actividad</h3>
    <p class="home-subhead-note">Cuántas sesiones se inician vs. se completan, para ver dónde abandonan.</p>
    <div class="admin-table-wrap">
      <table class="admin-table"><thead><tr><th>Actividad</th><th>Inicios</th><th>Completadas</th><th>Tasa</th></tr></thead><tbody>${completionRows}</tbody></table>
    </div>
    <h3 style="color:var(--ink);font-weight:600;margin:20px 0 10px;font-size:14px;">Secciones más visitadas</h3>
    <div class="admin-table-wrap">
      <table class="admin-table"><thead><tr><th>Sección</th><th>Visitas</th></tr></thead><tbody>${sectionRows || '<tr><td colspan="2">Sin datos.</td></tr>'}</tbody></table>
    </div>
    <h3 style="color:var(--ink);font-weight:600;margin:20px 0 10px;font-size:14px;">Temas más abiertos</h3>
    <div class="admin-table-wrap">
      <table class="admin-table"><thead><tr><th>Tema</th><th>Aperturas</th></tr></thead><tbody>${topicRows || '<tr><td colspan="2">Sin datos.</td></tr>'}</tbody></table>
    </div>`;
}

/* ---------------- Última vez, último lugar y quién está en línea ----------------
   Después de la carga inicial solo se escuchan los documentos con actividad reciente, no la
   colección entera: así el punto verde se enciende solo sin releer a todos los usuarios. Que
   alguien se apague no llega como cambio (su último latido simplemente envejece), y por eso
   además se repinta cada 30 segundos. */
let vigilancia = null;
export function dejarDeVigilar() {
  if (!vigilancia) return;
  vigilancia.cortar();
  clearInterval(vigilancia.reloj);
  vigilancia = null;
}

export function lugarTexto(p) {
  if (!p.sec) return '–';
  const seccion = SECTION_LABELS[p.sec] || p.sec;
  return p.tema ? `${seccion}: ${topicTitle(p.tema)}` : seccion;
}

function vistoHTML(p, ahora) {
  return p.enLinea ? '<span class="admin-en-linea">En línea</span>' : esc(haceCuanto(p.cuando, ahora));
}

function pintarPresencia(root, users) {
  const ahora = Date.now();
  let enLinea = 0;
  users.forEach(u => {
    const p = leerPresencia(u, ahora);
    if (p.enLinea) enLinea++;
    const fila = root.querySelector(`tr[data-uid="${CSS.escape(u.uid)}"]`);
    if (!fila) return;
    fila.querySelector('[data-c="visto"]').innerHTML = vistoHTML(p, ahora);
    fila.querySelector('[data-c="lugar"]').textContent = lugarTexto(p);
  });
  const n = root.querySelector('#admin-en-linea-n');
  if (n) n.textContent = enLinea === 1 ? '1 persona en línea ahora.' : `${enLinea} personas en línea ahora.`;
}

function vigilarPresencia(root, users) {
  dejarDeVigilar();
  const porUid = new Map(users.map(u => [u.uid, u]));
  const recientes = query(collection(db, 'users'), where('presencia.visto', '>', new Date(Date.now() - VENTANA_EN_LINEA_MS)));
  const cortar = onSnapshot(recientes, snap => {
    snap.docChanges().forEach(c => {
      const u = porUid.get(c.doc.id);
      if (u && c.type !== 'removed') u.presencia = c.doc.data({ serverTimestamps: 'estimate' }).presencia;
    });
    pintarPresencia(root, users);
  }, () => { /* sin permiso o sin red: quedan los datos de la carga inicial */ });
  vigilancia = { cortar, reloj: setInterval(() => pintarPresencia(root, users), 30000) };
}

export async function mountAdmin(root) {
  dejarDeVigilar();
  root.innerHTML = `<div class="sec-body"><p class="home-subhead-note">Cargando usuarios registrados...</p></div>`;

  // Las dos lecturas van en paralelo y con allSettled: un fallo en los reportes no debe dejar sin
  // estadísticas, ni al revés. Son colecciones distintas con reglas distintas.
  let users = [];
  let loadError = null;
  let reportes = [];
  let reportesError = null;
  const [resUsers, resReportes] = await Promise.allSettled([fetchAllUsers(), fetchReportes()]);
  if (resUsers.status === 'fulfilled') users = resUsers.value; else loadError = resUsers.reason;
  if (resReportes.status === 'fulfilled') reportes = resReportes.value; else reportesError = resReportes.reason;

  if (loadError) {
    root.innerHTML = `<div class="sec-body">
      <h2 class="home-subhead">Reportes de notas</h2>
      ${reportesHTML(reportes, reportesError)}

      <h2 class="home-subhead" style="margin-top:30px;">Usuarios registrados</h2>
      <div class="auth-error">No se pudo cargar la lista de usuarios. Revisa que las reglas de Firestore permitan la lectura al correo administrador.</div>
    </div>`;
    return;
  }

  // La cuenta del propio administrador no debe contarse en estadísticas ni en
  // el listado de registros: es la cuenta de prueba/autoría, no un residente real.
  const me = getCurrentUser();
  if (me && me.email) users = users.filter(u => u.email !== me.email);

  // Quien entró más recientemente, primero.
  const ahora = Date.now();
  users.sort((a, b) => leerPresencia(b, ahora).cuando - leerPresencia(a, ahora).cuando);

  const rows = users.map(u => `
    <tr data-uid="${esc(u.uid)}">
      <td>${esc(u['rm:profile-firstname'])} ${esc(u['rm:profile-lastname'])}</td>
      <td data-c="visto"></td>
      <td data-c="lugar"></td>
      <td>${esc(u.email)}</td>
      <td>${esc(u['rm:profile-hospital'])}</td>
      <td>${esc(u['rm:profile-year'])}</td>
      <td>${u['rm:profile-pediatria'] ? 'Sí' : '—'}</td>
      <td>${esc(u['rm:profile-country'])}${u['rm:profile-state'] ? ', ' + esc(u['rm:profile-state']) : ''}</td>
      <td>${esc(u['rm:profile-referral'])}</td>
      <td>${formatDate(u.createdAt)}</td>
    </tr>`).join('');

  root.innerHTML = `<div class="sec-body">
    <h2 class="home-subhead">Reportes de notas</h2>
    ${reportesHTML(reportes, reportesError)}

    <h2 class="home-subhead" style="margin-top:30px;">Estadísticas del grupo</h2>
    ${cohortStatsHTML(users)}

    <h2 class="home-subhead" style="margin-top:30px;">Uso de la plataforma</h2>
    ${usageStatsHTML(users)}

    <h2 class="home-subhead" style="margin-top:30px;">Usuarios registrados</h2>
    <p class="home-subhead-note">${users.length} cuenta${users.length === 1 ? '' : 's'} creada${users.length === 1 ? '' : 's'} hasta ahora. <strong id="admin-en-linea-n"></strong></p>
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr>
          <th>Nombre</th><th>Última vez</th><th>Último lugar</th><th>Correo</th><th>Hospital</th><th>Año</th><th>Pediatría</th><th>País / Estado</th><th>Cómo nos conoció</th><th>Registrado</th>
        </tr></thead>
        <tbody>${rows || `<tr><td colspan="10">Todavía no hay usuarios registrados.</td></tr>`}</tbody>
      </table>
    </div>
  </div>`;
  pintarPresencia(root, users);
  // Si mientras cargaba se pasó a otra sección, no queda nada escuchando.
  if (root.closest('.app-section').classList.contains('active')) vigilarPresencia(root, users);
}
