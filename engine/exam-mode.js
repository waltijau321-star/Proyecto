// engine/exam-mode.js
// Generador de exámenes simulados: mezcla preguntas de todos los temas construidos
// (interleaving), a diferencia del quiz de study-view.js que vive dentro de un solo tema.
// El resumen y el botón viven en Inicio; la configuración se abre en el overlay/modal
// existente; el examen en sí corre en su propia página (sección "examen"), con cronómetro,
// para que se sienta como un examen real y no como un modal más.
import { registry, loadTopic } from '../topics/registry.js';
import { temarioBlocks } from '../topics/temario-index.js';
import { syncGet, syncSet } from './cloud-sync.js';
import { updateQuizSRS, dueQuestionIndices } from './quiz-srs.js';
import { trackEvent } from './usage-tracking.js';
import { itemsDeExamen, reconstruirMazo, leerExamenEnCurso, guardarExamenEnCurso, borrarExamenEnCurso } from './en-curso.js';

const DIFF_LABEL = { facil: 'Fácil', intermedio: 'Intermedio', dificil: 'Difícil', inteligente: 'Repaso inteligente' };
const PROGRESS_KEY = 'rm:quiz-progress';
const HISTORY_KEY = 'rm:exam-history';
const HISTORY_MAX = 50;

let TOPIC_POOL = null; // [{id, titulo, accent, quiz:[...]}]
// `elapsedMs` es el tiempo con el examen A LA VISTA: el cronometro se pausa mientras el residente
// esta en otra seccion o con la app en segundo plano, y asi se puede reanudar otro dia sin que
// cuente la noche entera.
let examState = { deck: [], qIndex: 0, score: 0, answered: false, elapsedMs: 0, selected: null, falladas: [] };
let timerInterval = null;
let EXAM_ROOT = null;

async function loadTopicPool() {
  if (TOPIC_POOL) return TOPIC_POOL;
  const loaded = [];
  for (const t of registry) {
    const topic = await loadTopic(t.id);
    if (!topic) continue;
    const quiz = (topic.study && topic.study.quiz) || [];
    if (quiz.length) loaded.push({ id: t.id, titulo: topic.meta.titulo, accent: topic.meta.accent || '#3d5a73', quiz });
  }
  TOPIC_POOL = loaded;
  return loaded;
}

function recordExamProgress(topicId, correct) {
  const store = syncGet(PROGRESS_KEY, {});
  if (!store[topicId]) store[topicId] = { correct: 0, incorrect: 0 };
  store[topicId][correct ? 'correct' : 'incorrect']++;
  syncSet(PROGRESS_KEY, store);
}

function pushExamHistory(record) {
  const list = syncGet(HISTORY_KEY, []);
  list.unshift(record);
  if (list.length > HISTORY_MAX) list.length = HISTORY_MAX;
  syncSet(HISTORY_KEY, list);
}

function shuffle(arr) { return arr.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v); }

function buildPool(pool, difficulty, topicIds) {
  const bag = [];
  pool.filter(t => topicIds.includes(t.id)).forEach(t => {
    const dueIdx = difficulty === 'inteligente' ? new Set(dueQuestionIndices(t.id, t.quiz)) : null;
    t.quiz.forEach((q, qIndex) => {
      const lvl = q.dificultad || 'facil';
      const include = difficulty === 'mixta' ? true
        : difficulty === 'inteligente' ? dueIdx.has(qIndex)
        : difficulty === lvl;
      if (!include) return;
      const comun = { topicId: t.id, topicTitulo: t.titulo, topicAccent: t.accent, srsIndex: qIndex };
      // Un caso en cascada NO tiene `options` (las tienen sus `steps`), y renderExamPage pinta
      // `q.options.map(...)`: entraban al mazo tal cual y el examen se quedaba EN BLANCO en
      // cuanto salia uno, con un TypeError en consola y sin forma de seguir. Son 565 de 3823
      // entradas (15%), asi que un examen de 20 preguntas se rompia el 96% de las veces.
      // Entran por su PRIMER paso, que es el unico que no depende de haber contestado los
      // anteriores, con la vineta delante para que el escenario viaje con la pregunta. Se
      // conservan `type` y `steps` a proposito: questionId() de quiz-srs.js identifica una
      // cascada por su vineta y su primer paso, de modo que el repaso espaciado sigue apuntando
      // al MISMO item que el quiz del tema. Mejora posible: repartir tambien los pasos 2 y 3.
      if (q.type === 'cascade') {
        const paso = (q.steps || [])[0];
        if (!paso || !Array.isArray(paso.options) || typeof paso.correct !== 'number') return;
        bag.push({ ...q, ...comun, options: paso.options, correct: paso.correct,
                   q: (q.vignette ? q.vignette + '<br><br>' : '') + paso.q });
        return;
      }
      // Cinturon: nada sin opciones utilizables llega a la pantalla.
      if (!Array.isArray(q.options) || !q.options.length || typeof q.correct !== 'number') return;
      bag.push({ ...q, ...comun });
    });
  });
  // Si nadie ha respondido nada todavía (o no hay vencidas), cae a "mixta" completo en vez de un examen vacío.
  if (difficulty === 'inteligente' && !bag.length) return buildPool(pool, 'mixta', topicIds);
  return bag;
}

function formatElapsed(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function stopTimer() { if (timerInterval) { clearInterval(timerInterval); timerInterval = null; } }
function startTimer() {
  stopTimer();
  let ultimo = Date.now();
  timerInterval = setInterval(() => {
    const ahora = Date.now();
    const visible = !document.hidden && EXAM_ROOT && EXAM_ROOT.offsetParent !== null;
    // Tope de 2 s por tic: al despertar de una suspension el intervalo trae un salto enorme.
    if (visible) examState.elapsedMs += Math.min(ahora - ultimo, 2000);
    ultimo = ahora;
    const el = document.getElementById('exam-timer');
    if (!el) { stopTimer(); return; }
    el.textContent = formatElapsed(examState.elapsedMs);
  }, 1000);
}

// El examen entra al historial en cuanto se califica la ultima pregunta, no al pulsar "Ver
// resultado": quien contestaba la ultima y salia sin pulsarlo perdia el examen entero del
// historial (y sus aciertos ya contaban en el progreso). `saved` evita registrarlo dos veces.
function registrarExamenTerminado() {
  if (examState.saved || !examState.deck.length) return;
  examState.saved = true;
  borrarExamenEnCurso();
  trackEvent('examComplete');
  const n = examState.deck.length;
  pushExamHistory({ date: Date.now(), numQuestions: n, difficulty: examState.difficulty, score: examState.score, pct: Math.round((examState.score / n) * 100), elapsedMs: examState.elapsedMs });
}

// Un examen ya registrado (ultima pregunta calificada) no esta "en curso" aunque no se haya visto el resultado.
function enCurso() { return !examState.saved && examState.deck.length > 0 && examState.qIndex < examState.deck.length; }

// Se guarda al empezar, al calificar cada pregunta (con la posicion ya avanzada, ver
// engine/en-curso.js) y al pulsar Salir, que es cuando se actualiza el tiempo.
function guardarAvanceExamen(siguiente) {
  if (siguiente >= examState.deck.length) { borrarExamenEnCurso(); return; }
  guardarExamenEnCurso({
    items: itemsDeExamen(examState.deck), qIndex: siguiente, score: examState.score,
    difficulty: examState.difficulty, elapsedMs: examState.elapsedMs, falladas: examState.falladas, t: Date.now()
  });
}

// Retoma el examen a medias: el de la memoria si sigue ahi, o el guardado en la cuenta (otra
// sesion u otro dispositivo), que obliga a cargar el banco para rehacer el mazo.
async function continuarExamen() {
  if (enCurso()) { if (window.rmGoToExam) window.rmGoToExam(); return; }
  const s = leerExamenEnCurso();
  if (!s) { openExamConfigModal(); return; }
  const pool = await loadTopicPool();
  const ids = [...new Set(s.items.map(it => it[0]))];
  const deck = reconstruirMazo(s.items, buildPool(pool, 'mixta', ids));
  // Si el banco cambio desde que se empezo, los indices ya no apuntan a la misma pregunta.
  if (!deck) { borrarExamenEnCurso(); openExamConfigModal(); return; }
  examState = {
    deck, qIndex: s.qIndex, score: s.score || 0, answered: false, difficulty: s.difficulty,
    elapsedMs: s.elapsedMs || 0, selected: null, falladas: Array.isArray(s.falladas) ? s.falladas : []
  };
  if (window.rmGoToExam) window.rmGoToExam();
}

function exitExam() {
  stopTimer();
  if (enCurso()) guardarAvanceExamen(examState.qIndex + (examState.answered ? 1 : 0));
  const navInicio = document.getElementById('nav-inicio');
  if (navInicio) navInicio.click();
}

/* ---------------- Configuración (modal) ---------------- */
// Las areas son los bloques del temario que ya tienen algun tema con preguntas. Un tema puede
// estar en dos (la falla renal, en Nefrologia y en Medicina Critica) y cuenta en las dos.
export function areasDeExamen(bloques, idsDisponibles) {
  return bloques.map(b => {
    const clusters = b.groups ? b.groups.flatMap(g => g.clusters) : b.clusters;
    const ids = [...new Set(clusters.flatMap(c => c.items.map(it => it.topicId)).filter(id => idsDisponibles.includes(id)))];
    return { titulo: b.title.replace(/^[IVXLC]+\.\s*/, ''), ids };
  }).filter(a => a.ids.length);
}
function formHTML(pool) {
  const maxQ = pool.reduce((a, t) => a + t.quiz.length, 0);
  const topicChecks = pool.map(t => `
    <label class="exam-topic-check"><input type="checkbox" value="${t.id}" checked>${t.titulo}</label>`).join('');
  return `
    <form id="exam-form" class="auth-form-grid">
      <div class="calc-field"><label>Número de preguntas</label><input type="number" id="exam-numq" min="1" max="${maxQ}" value="${Math.min(20, maxQ)}"></div>
      <div class="calc-field"><label>Dificultad</label>
        <select id="exam-difficulty">
          <option value="mixta">Mixta</option>
          <option value="inteligente">Priorizar lo que te cuesta</option>
          <option value="facil">Fácil</option>
          <option value="intermedio">Intermedio</option>
          <option value="dificil">Difícil</option>
        </select>
      </div>
      <div class="calc-field field-full"><label for="exam-area">Área</label>
        <select id="exam-area">
          <option value="">Todas las áreas</option>
          ${areasDeExamen(temarioBlocks, pool.map(t => t.id)).map((a, i) => `<option value="${i}">${a.titulo} (${a.ids.length})</option>`).join('')}
        </select>
      </div>
      <div class="calc-field field-full"><label>Temas a incluir</label>
        <div class="exam-topic-checks">${topicChecks}</div>
        <div class="exam-topic-pie"><span id="exam-cuantas" role="status"></span>
          <button type="button" class="calc-copy" id="exam-todos">Marcar todos</button>
          <button type="button" class="calc-copy" id="exam-ninguno">Quitar todos</button></div>
      </div>
      <button type="submit" class="field-full home-hoy-btn">Comenzar examen simulado</button>
    </form>`;
}

// Abrir el modal cuesta cargar los 107 temas la primera vez de cada sesion (loadTopicPool los
// recorre uno a uno), y hasta hoy no pasaba nada en pantalla mientras tanto: el boton se quedaba
// quieto unos segundos y parecia muerto. Desde que el indice del buscador se arma bajo demanda
// esto se nota mas, porque ya no hay nadie que haya cargado los temas antes. Asi que el modal se
// abre PRIMERO, diciendo que esta preparando, y se rellena cuando el banco esta listo.
// La espera solo se pinta si el banco no esta ya en memoria, para no hacer parpadear un estado
// de carga que duraria un cuadro.
async function openExamConfigModal() {
  const m = document.getElementById('modal');
  const esperando = !TOPIC_POOL;
  if (esperando) {
    m.style.setProperty('--modal-accent', '#3d5a73');
    m.innerHTML = `
      <button class="modal-close" onclick="closeModal()">✕</button>
      <span class="modal-tag" style="color:#3d5a73;">Examen simulado</span>
      <h2 id="examen-preparando">Preparando el examen…</h2>
      <p class="fbody" style="color:var(--ink-dim);">Estoy reuniendo las preguntas de todos los temas. Tarda un momento la primera vez de cada sesión.</p>`;
    document.getElementById('overlay').classList.remove('auth-page');
    document.getElementById('overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  const pool = await loadTopicPool();
  // Mientras se cargaba, el usuario pudo cerrar el modal o abrir otro distinto. Pintar aqui el
  // formulario le cambiaria la pantalla debajo de las manos, asi que si lo que hay delante ya no
  // es nuestra espera, no se toca nada: el banco queda cargado y el siguiente clic lo abre al
  // instante.
  if (esperando) {
    const sigueAbierto = document.getElementById('overlay').classList.contains('active');
    if (!sigueAbierto || !document.getElementById('examen-preparando')) return;
  }
  m.style.setProperty('--modal-accent', '#3d5a73');
  m.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <span class="modal-tag" style="color:#3d5a73;">Examen simulado</span>
    <h2>Configura tu examen</h2>
    ${pool.length ? formHTML(pool) : '<p class="fbody" style="color:var(--ink-dim);">El generador de exámenes estará disponible cuando haya al menos un tema con preguntas construido.</p>'}`;
  // Limpia una posible clase 'auth-page' pegada del login (mismo #overlay reutilizado en toda
  // la app) — si queda, el modal hereda max-width:none y se ve a ancho completo.
  document.getElementById('overlay').classList.remove('auth-page');
  document.getElementById('overlay').classList.add('active');
  document.body.style.overflow = 'hidden';

  const form = m.querySelector('#exam-form');
  if (form) conectarTemas(m, pool);
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = Math.max(1, parseInt(m.querySelector('#exam-numq').value, 10) || 20);
    const difficulty = m.querySelector('#exam-difficulty').value;
    const topicIds = temasMarcados(m);
    if (!topicIds.length) return;
    window.closeModal();
    startExam(n, difficulty, topicIds);
  });
}

// Solo cuentan los temas a la vista: elegir un area oculta y desmarca los demas.
function temasMarcados(m) { return [...m.querySelectorAll('.exam-topic-check input:checked')].map(el => el.value); }
function conectarTemas(m, pool) {
  const areas = areasDeExamen(temarioBlocks, pool.map(t => t.id));
  const filas = [...m.querySelectorAll('.exam-topic-check')];
  const boton = m.querySelector('#exam-form button[type="submit"]');
  const contar = () => {
    const ids = temasMarcados(m);
    const n = buildPool(pool, m.querySelector('#exam-difficulty').value, ids).length;
    m.querySelector('#exam-cuantas').textContent = !ids.length ? 'Marca al menos un tema.'
      : `${ids.length} tema${ids.length === 1 ? '' : 's'}, ${n} pregunta${n === 1 ? '' : 's'} disponible${n === 1 ? '' : 's'}`;
    boton.disabled = !n;
  };
  const marcar = v => { filas.forEach(f => { f.querySelector('input').checked = v && f.style.display !== 'none'; }); contar(); };
  m.querySelector('#exam-area').addEventListener('change', e => {
    const area = e.target.value === '' ? null : areas[+e.target.value];
    filas.forEach(f => { f.style.display = !area || area.ids.includes(f.querySelector('input').value) ? '' : 'none'; });
    marcar(true);
  });
  m.querySelector('#exam-todos').addEventListener('click', () => marcar(true));
  m.querySelector('#exam-ninguno').addEventListener('click', () => marcar(false));
  m.querySelector('#exam-difficulty').addEventListener('change', contar);
  filas.forEach(f => f.addEventListener('change', contar));
  contar();
}

function startExam(numQuestions, difficulty, topicIds) {
  const bag = shuffle(buildPool(TOPIC_POOL, difficulty, topicIds));
  const deck = bag.slice(0, numQuestions);
  examState = { deck, qIndex: 0, score: 0, answered: false, difficulty, elapsedMs: 0, selected: null, falladas: [] };
  guardarAvanceExamen(0);
  trackEvent('examStart');
  if (window.rmGoToExam) window.rmGoToExam();
}

/* ---------------- Página del examen (sección aparte, con cronómetro) ---------------- */
function pageShellHTML(inner) {
  return `<div class="sec-body">
    <div class="exam-page-header">
      <span class="exam-page-timer mono" id="exam-timer">${formatElapsed(examState.elapsedMs)}</span>
      <button class="home-reset" onclick="rmExitExam()">Salir</button>
    </div>
    ${inner}
  </div>`;
}

// Resumen de lo fallado al cerrar el examen: el enunciado, lo que se eligio, lo correcto, la
// explicacion y un boton que abre el tema. Agrupa por tema para que se vea de donde viene el
// error. rmGoTopic ya existe como global (lo monta home.js y lo usa tambien Admin).
function falladasHTML(falladas) {
  if (!falladas.length) return '<p class="fbody" style="color:var(--ink-dim);margin-bottom:20px;">Sin fallos: nada que repasar de este examen.</p>';
  const porTema = new Map();
  falladas.forEach(f => {
    if (!porTema.has(f.topicId)) porTema.set(f.topicId, { titulo: f.topicTitulo, items: [] });
    porTema.get(f.topicId).items.push(f);
  });
  const bloques = [...porTema.entries()].map(([id, g]) => `
    <div class="exam-fallo-tema">
      <div class="exam-fallo-cab">
        <strong>${g.titulo}</strong>
        <button class="home-quick" onclick="rmGoTopic('${id}')">Abrir el tema</button>
      </div>
      ${g.items.map(f => `
        <div class="exam-fallo">
          <p class="fbody exam-fallo-q">${f.q}</p>
          <p class="fbody exam-fallo-linea">Respondiste: <span class="exam-fallo-mal">${f.elegida}</span></p>
          <p class="fbody exam-fallo-linea">Correcta: <span class="exam-fallo-bien">${f.correcta}</span></p>
          ${f.explanation ? `<p class="fbody exam-fallo-exp">${f.explanation}</p>` : ''}
        </div>`).join('')}
    </div>`).join('');
  return `<h3 class="home-subhead" style="margin-top:4px;">Lo que fallaste (${falladas.length} de ${examState.deck.length})</h3>${bloques}`;
}

function renderExamPage() {
  if (!EXAM_ROOT) return;
  const deck = examState.deck;

  if (!deck.length) {
    stopTimer();
    EXAM_ROOT.innerHTML = pageShellHTML(`
      <span class="modal-tag" style="color:#3d5a73;">Examen simulado</span>
      ${leerExamenEnCurso() ? `<h2>Tienes un examen a medias</h2>
      <button class="calc-copy" onclick="rmContinuarExamen()">Continuar examen →</button>` : `<h2>No hay ningún examen en curso</h2>
      <p class="fbody" style="color:var(--ink-dim);">Vuelve a Inicio y usa "Comenzar examen simulado" para configurar uno.</p>`}`);
    return;
  }

  if (examState.qIndex >= deck.length) {
    stopTimer();
    const pct = Math.round((examState.score / deck.length) * 100);
    const elapsed = formatElapsed(examState.elapsedMs);
    registrarExamenTerminado();
    EXAM_ROOT.innerHTML = pageShellHTML(`
      <span class="modal-tag" style="color:#3d5a73;">Resultado del examen</span>
      <h2>${examState.score} / ${deck.length} correctas (${pct}%)</h2>
      <p class="fbody" style="color:var(--ink-dim);">Tiempo total: ${elapsed}.</p>
      <p class="fbody" style="color:var(--ink-dim);margin-bottom:20px;">${pct >= 80 ? 'Excelente dominio del material mezclado.' : pct >= 60 ? 'Buen desempeño.' : 'Conviene repasar antes de tu próximo intento.'}</p>
      ${falladasHTML(examState.falladas)}
      <button class="calc-copy" onclick="rmExitExam()">Volver a Inicio</button>`);
    return;
  }

  const q = deck[examState.qIndex];
  EXAM_ROOT.innerHTML = pageShellHTML(`
    <span class="modal-tag" style="color:#3d5a73;">Pregunta ${examState.qIndex + 1} / ${deck.length} · ${q.topicTitulo} · Puntaje: ${examState.score}</span>
    <h2 style="font-size:1.3rem;">${q.q}</h2>
    <div class="quiz-options" id="exam-options">${q.options.map((opt, i) => `<button class="quiz-opt" onclick="rmSelectExamOption(${i})">${opt}</button>`).join('')}</div>
    <button class="calc-copy" id="exam-confirm-btn" disabled onclick="rmConfirmExamAnswer()">Confirmar elección</button>
    <div id="exam-feedback"></div>`);
}

// Seleccionar solo marca la opción (evita que un mis-clic la envíe de una vez); hace falta
// "Confirmar elección" para que se califique de verdad — mismo patrón que study-view.js.
function selectExamOption(i) {
  if (examState.answered) return;
  examState.selected = i;
  document.querySelectorAll('#exam-options .quiz-opt').forEach((btn, idx) => btn.classList.toggle('selected', idx === i));
  const confirmBtn = document.getElementById('exam-confirm-btn');
  if (confirmBtn) confirmBtn.disabled = false;
}
function confirmExamAnswer() {
  if (examState.answered || examState.selected === null) return;
  answerExam(examState.selected);
}
function answerExam(i) {
  if (examState.answered) return;
  examState.answered = true;
  const q = examState.deck[examState.qIndex];
  const correct = i === q.correct;
  if (correct) examState.score++;
  // Se guarda la fallada para el resumen final: la pantalla de cierre solo decia "repasa los
  // temas donde fallaste", sin decir cuales, y la revision del error es donde ocurre el
  // aprendizaje de un simulacro.
  else examState.falladas.push({
    q: q.q, elegida: q.options[i], correcta: q.options[q.correct],
    explanation: q.explanation, topicId: q.topicId, topicTitulo: q.topicTitulo
  });
  recordExamProgress(q.topicId, correct);
  updateQuizSRS(q.topicId, q, correct);
  guardarAvanceExamen(examState.qIndex + 1);
  if (examState.qIndex + 1 >= examState.deck.length) { stopTimer(); registrarExamenTerminado(); }
  document.querySelectorAll('#exam-options .quiz-opt').forEach((btn, idx) => {
    btn.disabled = true;
    btn.classList.remove('selected');
    if (idx === q.correct) btn.classList.add('correct');
    else if (idx === i) btn.classList.add('incorrect');
  });
  const confirmBtn = document.getElementById('exam-confirm-btn');
  if (confirmBtn) confirmBtn.remove();
  document.getElementById('exam-feedback').innerHTML = `
    <div class="quiz-feedback-box ${correct ? 'correct' : 'incorrect'}"><strong>${correct ? 'Correcto.' : 'Incorrecto.'}</strong> ${q.explanation}</div>
    <button class="calc-copy" style="margin-top:14px;" onclick="rmNextExam()">${examState.qIndex + 1 < examState.deck.length ? 'Siguiente →' : 'Ver resultado →'}</button>`;
}
function nextExam() { examState.qIndex++; examState.answered = false; examState.selected = null; renderExamPage(); }

export function mountExamPage(root) {
  EXAM_ROOT = root;
  // Volver a la pagina con una pregunta ya calificada la dejaba inerte (los botones no responden
  // a una pregunta contestada y el "Siguiente" se habia perdido): se pasa a la siguiente.
  if (examState.answered) { examState.qIndex++; examState.answered = false; examState.selected = null; }
  renderExamPage();
  if (examState.qIndex < examState.deck.length) startTimer();
}

/* ---------------- Resumen en Inicio (estadísticas + botón) ---------------- */
function formatDate(ms) {
  return new Date(ms).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
}

function historyTableHTML(list) {
  const rows = list.slice(0, 20).map(r => `
    <tr>
      <td>${formatDate(r.date)}</td>
      <td>${r.numQuestions}</td>
      <td>${DIFF_LABEL[r.difficulty] || 'Mixta'}</td>
      <td>${r.elapsedMs ? formatElapsed(r.elapsedMs) : '–'}</td>
      <td class="mono" style="color:${r.pct >= 70 ? '#2f6f5e' : '#8c3a34'};font-weight:600;">${r.score}/${r.numQuestions} (${r.pct}%)</td>
    </tr>`).join('');
  return `<div class="table-wrap"><table class="admin-table"><thead><tr><th>Fecha</th><th>Preguntas</th><th>Dificultad</th><th>Tiempo</th><th>Resultado</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function openHistoryModal() {
  const list = syncGet(HISTORY_KEY, []);
  const m = document.getElementById('modal');
  m.style.setProperty('--modal-accent', '#3d5a73');
  m.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <span class="modal-tag" style="color:#3d5a73;">Historial</span>
    <h2>Tus exámenes simulados</h2>
    ${list.length ? historyTableHTML(list) : '<p class="fbody" style="color:var(--ink-dim);">Aún no has hecho ningún examen simulado.</p>'}`;
  // Limpia una posible clase 'auth-page' pegada del login (mismo #overlay reutilizado en toda
  // la app) — si queda, el modal hereda max-width:none y se ve a ancho completo.
  document.getElementById('overlay').classList.remove('auth-page');
  document.getElementById('overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

export async function mountExamSummary(root) {
  // NO carga ningún tema. Lo único que necesitaba del banco completo era saber si existe al
  // menos un tema con preguntas, y eso lo dice el registro: antes hacía `await loadTopicPool()`,
  // o sea 205 peticiones y 7.1 MB en la portada, para evaluar un booleano. Todo lo demás que
  // pinta sale del historial guardado. El banco de verdad se carga cuando el usuario arranca un
  // examen, que es cuando hace falta.
  // Diferencia con el recuento anterior, por si alguna vez importa: `pool` contaba los temas que
  // además habían cargado bien, así que si TODOS los módulos fallaran se veía el aviso de "sin
  // temas construidos"; ahora se vería la interfaz normal. Para que eso ocurriera tendría que
  // estar roto el contenido entero de la app, y una prueba ya garantiza que `preguntas` en el
  // registro coincide con el banco real de cada tema.
  if (!registry.some(t => (t.preguntas || 0) > 0)) {
    root.innerHTML = `<p class="home-subhead-note">El generador de exámenes estará disponible cuando haya al menos un tema con preguntas construido.</p>`;
    return;
  }
  const list = syncGet(HISTORY_KEY, []);
  const hasHistory = list.length > 0;
  // Examen a medias: el de la memoria, o el guardado en la cuenta. Solo se leen numeros; el
  // mazo se rehace (cargando el banco) cuando el usuario pulsa Continuar.
  const guardado = leerExamenEnCurso();
  const pendiente = enCurso()
    ? { va: examState.qIndex + (examState.answered ? 1 : 0) + 1, de: examState.deck.length }
    : guardado ? { va: guardado.qIndex + 1, de: guardado.items.length } : null;
  if (pendiente && pendiente.va > pendiente.de) pendiente.va = pendiente.de;
  const avg = hasHistory ? Math.round(list.reduce((a, r) => a + r.pct, 0) / list.length) : null;
  const best = hasHistory ? Math.max(...list.map(r => r.pct)) : null;

  root.innerHTML = `
    <div class="exam-summary">
      ${hasHistory ? `
        <div class="home-progress-stats">
          <div class="home-stat"><span class="home-stat-n">${list.length}</span><span class="home-stat-l">Exámenes hechos</span></div>
          <div class="home-stat"><span class="home-stat-n">${avg}%</span><span class="home-stat-l">Promedio</span></div>
          <div class="home-stat"><span class="home-stat-n">${best}%</span><span class="home-stat-l">Mejor resultado</span></div>
        </div>` : `<p class="home-subhead-note">Aún no has hecho ningún examen simulado.</p>`}
      <div class="exam-summary-actions">
        ${pendiente ? `<button class="home-quick" id="exam-continue-btn">Continuar examen (${pendiente.va} de ${pendiente.de})</button>` : ''}
        <button class="home-quick" id="exam-start-btn">${pendiente ? 'Nuevo examen' : 'Comenzar examen simulado'}</button>
        ${hasHistory ? '<button class="home-quick" id="exam-history-btn">Ver historial</button>' : ''}
      </div>
    </div>`;

  root.querySelector('#exam-start-btn').addEventListener('click', openExamConfigModal);
  const continueBtn = root.querySelector('#exam-continue-btn');
  if (continueBtn) continueBtn.addEventListener('click', () => {
    continueBtn.disabled = true;
    continueBtn.textContent = 'Cargando…';
    continuarExamen();
  });
  const historyBtn = root.querySelector('#exam-history-btn');
  if (historyBtn) historyBtn.addEventListener('click', openHistoryModal);
}

Object.assign(window, { rmSelectExamOption: selectExamOption, rmConfirmExamAnswer: confirmExamAnswer, rmAnswerExam: answerExam, rmNextExam: nextExam, rmExitExam: exitExam, rmContinuarExamen: continuarExamen, rmAbrirConfigExamen: openExamConfigModal });
