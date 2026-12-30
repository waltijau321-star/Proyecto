// engine/study-view.js
// Motor genérico del módulo de ESTUDIO. No conoce ningún tema en concreto:
// recibe un `topic` (content + presentación + study) y renderiza las secciones,
// el mapa conceptual, los modales, el buscador, el quiz, las fichas y el caso clínico.
// Migrado desde el prototipo de Cirrosis y parametrizado.

import { syncGet, syncSet } from './cloud-sync.js';
import { updateQuizSRS, dueQuestionIndices, isQuizCompleted, remainingToComplete, SRS_INTERVALS, SRS_MAX_BOX } from './quiz-srs.js';
import { registrarDiaDeEstudio } from './racha.js';
import { trackEvent } from './usage-tracking.js';
import { setCalcTopic } from './calculators.js';
import { palabras } from './texto-busqueda.js';
import { sesionDeQuiz, restaurarQuiz, leerQuizEnCurso, guardarQuizEnCurso, borrarQuizEnCurso } from './en-curso.js';

// Datos del tema activo (poblados por mountStudy)
let TOPIC, D, BIB, COMP_CITES, ESTIGMAS_FREQ, BIOPSIA_LISTS, ESCALA_REFS, ESCALA_CALC,
    COMP_GROUPS, ARBOL, CATEGORIES, QUIZ_QUESTIONS, FLASHCARDS, CASE_STEPS, COMP_ORDER, FIGURAS;

/* ---------------- Helpers de texto y citas ---------------- */
function esc(s) { return (s === undefined || s === null) ? '' : s; }
function citeHTML(nums) {
  if (!nums || !nums.length) return '';
  const uniq = [...new Set(nums)];
  return '<sup class="cite">' + uniq.map(n => '<a class="cite-link" onclick="highlightBib(' + n + ', this)">' + n + '</a>').join(',') + '</sup>';
}
// Dentro de una ficha la bibliografia queda detras del modal, asi que desplazarse hasta ella no se
// veia: el numero parecia muerto. Ahi la fuente se abre debajo del propio campo, sin perder el
// sitio de lectura; pulsar otra vez el mismo numero la cierra.
function citaEnFicha(n, enlace) {
  const campo = enlace.closest('.modal-field') || enlace.parentElement;
  const previa = campo.querySelector('.cite-nota');
  const misma = previa && previa.dataset.n === String(n);
  if (previa) previa.remove();
  if (misma || !BIB[n - 1]) return;
  const nota = document.createElement('div');
  nota.className = 'cite-nota';
  nota.dataset.n = n;
  nota.setAttribute('role', 'status');
  nota.innerHTML = `<span class="bnum">[${n}]</span> ${BIB[n - 1]}`;
  campo.appendChild(nota);
  nota.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function highlightBib(n, enlace) {
  // Las citas que un tema escribe a mano en su texto no pasan el enlace: se toma del evento.
  enlace = enlace || (window.event && window.event.target);
  if (enlace && enlace.closest && enlace.closest('#modal')) { citaEnFicha(n, enlace); return; }
  const el = document.getElementById('bib-' + n);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 1400);
}
export function slugify(s) {
  return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
function jumpToEscala(id) {
  const el = document.getElementById('escala-' + id);
  if (!el) { jumpTo('clasificacion'); return; }
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 1400);
}
function fieldHTML(label, text, citeNums) {
  if (!text) return '';
  return `<div class="modal-field"><span class="flabel">${label}</span><div class="fbody">${esc(text)}${citeHTML(citeNums)}</div></div>`;
}
function listFieldHTML(label, arr) {
  if (!arr || !arr.length) return '';
  return `<div class="modal-field"><span class="flabel">${label}</span><ul>${arr.map(x => '<li>' + esc(x) + '</li>').join('')}</ul></div>`;
}
// Texto de un dibujo con color fijo (fill="#8c2e3a"): se mezcla con blanco solo en modo oscuro, donde
// styles.css define --texto-mezcla. El blanco se respeta: va encima de una forma de color.
export function textoFigura(html) {
  return String(html || '').replace(/<(?:text|tspan)\b[^>]*>/g, et =>
    et.replace(/\bfill="(#[0-9a-fA-F]{3,8})"/, (m, c) => /^#f{3,8}$/i.test(c) ? m
      : `fill="color-mix(in srgb, ${c} var(--texto-mezcla, 100%), white)"`));
}
function oneFiguraHTML(key) {
  const fig = key && FIGURAS[key];
  if (!fig) return '';
  return `<div class="modal-field modal-figure">
    <span class="flabel">${esc(fig.titulo)}</span>
    <div class="figure-body">${textoFigura(fig.html)}</div>
  </div>`;
}
// Acepta una key, un array de keys, o nada — así una complicación (o el tema) puede adjuntar 0, 1 o varias figuras.
function figuraHTML(keys) {
  if (!keys) return '';
  const arr = Array.isArray(keys) ? keys : [keys];
  return arr.map(oneFiguraHTML).join('');
}
function calcBtn(key) {
  return `<button type="button" class="calc-btn" onclick="openCalc('${key}')" title="Abrir calculadora">Calcular</button>`;
}
// Botón "Ver tabla" para una escala con expandHtml: evita incrustar una tabla grande dentro de
// la celda <td> de la tabla de escalas (una tabla anidada dentro de otra tabla ya anidada en un
// <td> rompe el parseo HTML del navegador: las filas de la tabla interna "se escapan" y terminan
// como filas sueltas de la tabla exterior). En vez de eso, el contenido vive en un modal aparte.
function expandBtn(e) {
  return `<button type="button" class="calc-btn" onclick="openEscalaExpand('${slugify(e.nombre)}')" title="Ver tabla ampliada">Ver tabla ↗</button>`;
}
function openEscalaExpand(slug) {
  const cl = D.clasificacion;
  const e = (cl && cl.escalas || []).find(x => slugify(x.nombre) === slug);
  if (!e || !e.expandHtml) return;
  const m = document.getElementById('modal');
  m.style.setProperty('--modal-accent', '#3d5a73');
  m.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <span class="modal-tag" style="color:#3d5a73;">Escala · tabla ampliada</span>
    <h2>${e.expandTitulo || e.nombre}</h2>
    <div class="modal-field"><div class="fbody">${e.expandHtml}</div></div>`;
  showOverlay();
}
function findComp(nombre) { return D.complicaciones.findIndex(c => c.nombre === nombre); }
// El número de una ficha sale del orden en que se navega (el de `compGroups`), no de su posición
// en el array `complicaciones`. Hasta el 6 dic 2026 el rótulo usaba la del array y la navegación la
// de los grupos, y en 16 temas no coincidían: la ficha decía "Complicación 7 / 7" con la navegación
// en "5 / 7". Si una ficha no estuviera en ningún grupo se cae a su posición en el array, en vez de
// pintar "0 / N".
export function numeroFicha(orden, nombre, i, total) {
  const pos = orden.indexOf(nombre);
  return pos >= 0 ? { n: pos + 1, de: orden.length } : { n: i + 1, de: total };
}
function jumpTo(id) { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
function section(id, num, title, intro, body) {
  return `<section class="section study-section" id="${id}">
    <div class="section-head"><span class="section-num mono">${num}</span><h2>${title}</h2></div>
    ${intro ? `<p class="section-intro">${intro}</p>` : ''}
    ${body}
  </section>`;
}

/* ---------------- Mapa conceptual (árbol) ---------------- */
function treeNode(title, sub, color, onclickAttr, extraClass) {
  return `<a class="tree-node ${extraClass || ''}" style="--nc:${color}" ${onclickAttr}>
    <span class="tn-title">${title}</span>
    ${sub ? `<span class="tn-sub">${sub}</span>` : ''}
  </a>`;
}
function buildTree() {
  if (!ARBOL) return '';
  const branches = ARBOL.branches.map(b => {
    const leaves = (b.leaves || []).map(l =>
      `<li>${treeNode(l.title, l.sub, l.color, `onclick="jumpTo('${l.target || 'complicaciones'}')"`)}</li>`).join('');
    return `<li>
      ${treeNode(b.title, b.sub, b.color, `onclick="jumpTo('${b.target}')"`)}
      ${leaves ? `<div class="tree-stem"></div><ul>${leaves}</ul>` : ''}
    </li>`;
  }).join('');
  return `<div class="tree-scroll"><ul class="tree">
    <li>
      ${treeNode(ARBOL.root.title, null, ARBOL.root.color, `onclick="jumpTo('${ARBOL.root.target}')"`, 'root')}
      <div class="tree-stem"></div>
      <ul>${branches}</ul>
    </li>
  </ul></div>`;
}

// En el telefono el arbol (500 a 1500 px) es mas ancho que su caja, y el scroll empezaba en el
// borde izquierdo: la raiz, que esta en el centro, quedaba fuera de la pantalla y lo primero que
// se veia eran ramas sueltas (los 123 temas, medido el 10 dic 2026). Se centra en la raiz en
// cuanto la caja tiene tamano: al montar el tema la seccion puede estar oculta y medir 0.
function centrarArbol(caja) {
  if (!caja) return;
  const centrar = () => {
    const raiz = caja.querySelector('.root');
    if (!caja.clientWidth || !raiz) return false;
    if (caja.scrollWidth > caja.clientWidth) {
      const c = caja.getBoundingClientRect(), r = raiz.getBoundingClientRect();
      caja.scrollLeft += (r.left + r.width / 2) - (c.left + c.width / 2);
    }
    return true;
  };
  if (centrar() || typeof ResizeObserver === 'undefined') return;
  const ro = new ResizeObserver(() => { if (centrar()) ro.disconnect(); });
  ro.observe(caja);
}

/* ---------------- Secciones ---------------- */
function buildDefinicion() {
  const txt = textoFigura(TOPIC.definicionText || (typeof D.definicion === 'string' ? D.definicion : ''));
  const defLabel = (CATEGORIES.find(c => c.id === 'definicion') || {}).label || 'Definición';
  // Mismo patrón que TOPIC.figurasClasificacion en buildClasificacion(): un tema puede adjuntar
  // 0+ figuras a la sección de Definición (p. ej. un diagrama de mecanismo/fisiopatología).
  // El contenedor es un <div>, no un <p>: definicionText puede ser un solo párrafo plano (la
  // mayoría de los temas) o un mini-capítulo con varios <p> propios y rótulos en negrita
  // (Epidemiología/Etiología/Factores de riesgo/Fisiopatología...) cuando el tema lo amerita —
  // un <p> no puede contener otros bloques sin que el navegador lo cierre a la fuerza. line-height
  // igual al que tenía la regla CSS `.card p` para que los temas de un solo párrafo se vean igual.
  // La cita la declara el tema (`definicionCite`). Hasta el 22 dic 2026 el motor ponia la fuente 1
  // en todos, sin que nadie hubiera comprobado que fuera la que sostiene la definicion. Con una
  // sola fuente no hay duda posible; con varias y sin declarar, se deja el hueco.
  const cita = TOPIC.definicionCite || (BIB.length === 1 ? [1] : null);
  return section('definicion', '01', defLabel, null, `
    <div class="card"><div style="font-size:15.5px; color:var(--ink); line-height:1.6;">${citaTrasPrimerParrafo(txt, citeHTML(cita))}</div></div>
    ${epidemiologiaHTML(D.epidemiologia)}${fisiopatologiaHTML(D.fisiopatologia, D.definicion && D.definicion.elementos)}
    ${figuraHTML(TOPIC.figurasDefinicion)}`);
}

/* La cita respalda la definicion, que es el primer parrafo. Pegada al final de un texto de varios
   parrafos caia sola en su linea y parecia sostener el ultimo, que nadie habia comprobado. */
export function citaTrasPrimerParrafo(txt, cita) {
  if (!cita || !/^\s*<p[\s>]/.test(txt)) return txt + cita;
  const fin = txt.search(/<\/p>|<(?:div|figure|ul|ol|table|svg)[\s>]/);
  return fin < 0 ? txt + cita : txt.slice(0, fin) + cita + txt.slice(fin);
}

/* ---------------- Bloques opcionales del tema (plegados) ----------------
   `epidemiologia`, `fisiopatologia`, `tablas_comparativas`, `seguimiento_ambulatorio_general` y
   `perlas` existian en Cirrosis y el motor no los pintaba. Van plegados porque son largos. Un
   texto con fuente se escribe `{ texto, cita: [n] }`; sin ella, como cadena. */
function textoCitado(v) {
  return v && typeof v === 'object' ? esc(v.texto) + citeHTML(v.cita) : esc(v);
}
function plegable(titulo, cuerpo) {
  return cuerpo ? `<details class="mas-detalle"><summary>${titulo}</summary><div class="mas-detalle-cuerpo">${cuerpo}</div></details>` : '';
}
function listaHTML(items, tag = 'ul') {
  return items && items.length ? `<${tag}>${items.map(x => `<li>${textoCitado(x)}</li>`).join('')}</${tag}>` : '';
}
function listaNombrada(titulo, items, campo) {
  return items && items.length ? `<h4>${titulo}</h4><ul>${items.map(x => `<li><strong>${x.nombre}.</strong> ${textoCitado(x[campo])}</li>`).join('')}</ul>` : '';
}
function epidemiologiaHTML(e) {
  if (!e || typeof e !== 'object') return '';
  return plegable('Epidemiología y causas', (e.datos ? `<p>${textoCitado(e.datos)}</p>` : '')
    + listaNombrada('Causas', e.causas, 'detalle')
    + (e.factores_riesgo ? `<h4>Factores de riesgo</h4>${listaHTML(e.factores_riesgo)}` : ''));
}
function fisiopatologiaHTML(f, elementos) {
  if (!f || typeof f !== 'object') return '';
  return plegable('Fisiopatología paso a paso', listaNombrada('Qué la define', elementos, 'detalle') + '<h4>Secuencia</h4>' + listaHTML(f.cascada, 'ol') + listaNombrada('Mediadores', f.mediadores, 'funcion'));
}
const ROTULOS_AMBULATORIO = {
  frecuencia_consultas: 'Frecuencia de consultas', laboratorios_periodicos: 'Laboratorios periódicos',
  vigilancia_hcc: 'Vigilancia de hepatocarcinoma', vigilancia_endoscopica: 'Vigilancia endoscópica',
  vacunacion: 'Vacunación', recomendaciones_nutricionales: 'Nutrición', ejercicio_sarcopenia: 'Ejercicio y sarcopenia',
  educacion: 'Educación', referencia_trasplante: 'Referencia a trasplante'
};
function ambulatorioHTML(a) {
  if (!a) return '';
  const campos = Object.keys(ROTULOS_AMBULATORIO).filter(k => a[k]);
  return plegable('Seguimiento ambulatorio', (a.intro ? `<p>${textoCitado(a.intro)}</p>` : '')
    + campos.map(k => `<h4>${ROTULOS_AMBULATORIO[k]}</h4><p>${textoCitado(a[k])}</p>`).join(''));
}
// Una tarjeta sin texto no se pinta: en dos temas salian solo los titulos.
function tarjeta(titulo, texto) {
  return texto ? `<div class="card"><h3>${titulo}</h3><p>${texto}</p></div>` : '';
}
function rejilla(tarjetas, estilo = '') {
  const html = tarjetas.join('');
  return html ? `<div class="grid"${estilo ? ` style="${estilo}"` : ''}>${html}</div>` : '';
}

function buildDiagnostico() {
  const dg = D.diagnostico;
  if (!dg) return '';
  const dc = TOPIC.diagCites || {};
  const estigmasTitulo = TOPIC.estigmasTitulo || 'Signos clínicos clásicos, en orden de frecuencia';
  const biopsiaTitulo = TOPIC.biopsiaTitulo || 'Biopsia';
  const tituloA = (dg.clinica && dg.clinica.tituloA) || 'Presentación inicial';
  const tituloB = (dg.clinica && dg.clinica.tituloB) || 'Presentación avanzada';
  const estigmas = (ESTIGMAS_FREQ || []).map((e, i) => estigmaRowHTML(e, i)).join('');
  const lab = (dg.laboratorio || []).map(l => `<tr><td style="color:var(--ink);font-weight:600;">${l.prueba}</td><td>${l.utilidad}</td></tr>`).join('');
  const etio = (dg.etiologicos || []).map(l => `<tr><td style="color:var(--ink);font-weight:600;">${l.prueba}</td><td>${l.utilidad}</td></tr>`).join('');
  const ni = (dg.no_invasivos || []).map(m => `<tr><td style="color:var(--ink);font-weight:600;">${m.metodo}</td><td>${m.interpretacion}</td><td>${m.cutoff}</td><td>${(m.metodo === 'FIB-4' || m.metodo === 'APRI') ? calcBtn('fibrosis') : ''}</td></tr>`).join('');
  const img = (dg.imagen || []).map(m => `<tr><td style="color:var(--ink);font-weight:600;">${m.modalidad}</td><td>${m.hallazgos}</td></tr>`).join('');
  const bio = BIOPSIA_LISTS ? `
    <h3 class="study-subhead">${biopsiaTitulo}${citeHTML(dc.biopsia)}</h3>
    <div class="biopsy-grid">
      <div class="biopsy-card positive"><h3>Indicaciones</h3><ul class="biopsy-list">${BIOPSIA_LISTS.indicaciones.map(x => `<li><span class="bio-mark">✓</span>${x}</li>`).join('')}</ul></div>
      <div class="biopsy-card positive"><h3>Ventajas</h3><ul class="biopsy-list">${BIOPSIA_LISTS.ventajas.map(x => `<li><span class="bio-mark">✓</span>${x}</li>`).join('')}</ul></div>
      <div class="biopsy-card negative"><h3>Limitaciones</h3><ul class="biopsy-list">${BIOPSIA_LISTS.limitaciones.map(x => `<li><span class="bio-mark warn">⚠</span>${x}</li>`).join('')}</ul></div>
      <div class="biopsy-card negative"><h3>Contraindicaciones</h3><ul class="biopsy-list">${BIOPSIA_LISTS.contraindicaciones.map(x => `<li><span class="bio-mark stop">✕</span>${x}</li>`).join('')}</ul></div>
    </div>` : '';
  const diagLabel = (CATEGORIES.find(c => c.id === 'diagnostico') || {}).label || 'Abordaje Diagnóstico';
  const diagIntro = TOPIC.diagnosticoIntro !== undefined ? TOPIC.diagnosticoIntro : 'Historia clínica, laboratorio general, estudios dirigidos, métodos no invasivos e imagen: en ese orden de invasividad creciente.';
  return section('diagnostico', '02', diagLabel, diagIntro, `
    ${rejilla([tarjeta(tituloA, dg.clinica && dg.clinica.compensada), tarjeta(tituloB, dg.clinica && dg.clinica.descompensada)], 'margin-bottom:18px;')}
    ${estigmas ? `<h3 class="study-subhead">${estigmasTitulo}</h3>
    <div style="margin-bottom:8px;">${estigmas}</div>
    <p style="color:var(--ink-faint); font-size:12.5px; margin:0 0 30px;">Prevalencias aproximadas; varían según serie, etiología y grado de descompensación.</p>` : ''}
    ${lab ? `<h3 class="study-subhead">Laboratorio general${citeHTML(dc.laboratorio)}</h3>
    <div class="table-wrap" style="margin-bottom:30px;"><table><thead><tr><th>Prueba</th><th>Utilidad clínica</th></tr></thead><tbody>${lab}</tbody></table></div>` : ''}
    ${etio ? `<h3 class="study-subhead">Estudios etiológicos dirigidos${citeHTML(dc.etiologicos)}</h3>
    <div class="table-wrap" style="margin-bottom:30px;"><table><thead><tr><th>Prueba</th><th>Utilidad clínica</th></tr></thead><tbody>${etio}</tbody></table></div>` : ''}
    ${ni ? `<h3 class="study-subhead">Escalas y métodos no invasivos${citeHTML(dc.no_invasivos)}</h3>
    <div class="table-wrap" style="margin-bottom:30px;"><table><thead><tr><th>Método</th><th>Interpretación</th><th>Corte</th><th></th></tr></thead><tbody>${ni}</tbody></table></div>` : ''}
    ${img ? `<h3 class="study-subhead">Imagen${citeHTML(dc.imagen)}</h3>
    <div class="table-wrap" style="margin-bottom:30px;"><table><thead><tr><th>Modalidad</th><th>Hallazgos</th></tr></thead><tbody>${img}</tbody></table></div>` : ''}
    ${bio}
  `);
}

function buildClasificacion() {
  const cl = D.clasificacion;
  if (!cl || !cl.escalas) return '';
  const rows = cl.escalas.map(e => `<tr id="escala-${slugify(e.nombre)}"><td style="color:var(--ink);font-weight:600;">${e.nombre}</td><td>${e.componentes}</td><td>${e.formula}</td><td>${e.interpretacion}</td><td>${citeHTML(ESCALA_REFS[e.nombre] || [])}${ESCALA_CALC[e.nombre] ? calcBtn(ESCALA_CALC[e.nombre]) : ''}${e.expandHtml ? expandBtn(e) : ''}</td></tr>`).join('');
  const clasifLabel = (CATEGORIES.find(c => c.id === 'clasificacion') || {}).label || 'Clasificación y Escalas Pronósticas';
  return section('clasificacion', '03', clasifLabel, (cl.compensada_descompensada || '') + citeHTML(TOPIC.clasificacionCite), `
    <div class="table-wrap"><table><thead><tr><th>Escala</th><th>Componentes</th><th>Fórmula</th><th>Interpretación</th><th>Ref.</th></tr></thead><tbody>${rows}</tbody></table></div>
    ${plegable('Para qué sirve cada escala', listaNombrada('', D.tablas_comparativas, 'uso').replace('<h4></h4>', ''))}
    ${figuraHTML(TOPIC.figurasClasificacion)}`);
}

function buildComplicaciones() {
  const groups = (COMP_GROUPS && COMP_GROUPS.length) ? COMP_GROUPS : [{ title: null, items: D.complicaciones.map(c => c.nombre) }];
  const catLabel = (CATEGORIES.find(c => c.id === 'complicaciones') || {}).label || 'Complicaciones';
  const groupsHTML = groups.map(g => {
    const cards = g.items.map(name => {
      const i = findComp(name);
      const c = D.complicaciones[i];
      if (!c) return '';
      return `<div class="comp-card" style="--c:${c.color}" onclick="openModal(${i})">
        ${c.icono ? `<div class="comp-icon">${c.icono}</div>` : ''}
        <h4>${c.nombre}</h4><p>${c.definicion}</p><div class="open-hint">Ver detalle completo →</div></div>`;
    }).join('');
    return `${g.title ? `<h3 class="study-subhead study-subhead--loose">${g.title}</h3>` : ''}<div class="comp-grid">${cards}</div>`;
  }).join('');
  return section('complicaciones', '04', catLabel, TOPIC.complicacionesIntro || null, groupsHTML);
}

function buildSeguimiento() {
  const S = D.seguimiento_intrahospitalario;
  if (!S) return '';
  const seguLabel = (CATEGORIES.find(c => c.id === 'seguimiento') || {}).label || 'Seguimiento Intrahospitalario';
  return section('seguimiento', '05', seguLabel, (S.intro || '') + citeHTML(TOPIC.seguimientoCite), `
    <h3 class="study-subhead study-subhead--tight">${(TOPIC.modalLabels && TOPIC.modalLabels.monitorizacionTitulo) || 'Monitorización diaria intrahospitalaria'}</h3>
    <div class="grid" style="margin-bottom:30px;">${(S.parametros || []).map(p => `<div class="card"><p>${p}</p></div>`).join('')}</div>
    ${rejilla([
      tarjeta((TOPIC.modalLabels && TOPIC.modalLabels.criterios_uci) || 'Criterios de UCI', esNoAplica(S.criterios_uci_general) ? null : S.criterios_uci_general),
      tarjeta((TOPIC.modalLabels && TOPIC.modalLabels.criterios_tips) || 'Criterios de intervención', esNoAplica(S.criterios_tips_general) ? null : S.criterios_tips_general),
      tarjeta((TOPIC.modalLabels && TOPIC.modalLabels.criterios_trasplante) || 'Referencia a trasplante', esNoAplica(S.criterios_trasplante_general) ? null : S.criterios_trasplante_general),
      tarjeta((TOPIC.modalLabels && TOPIC.modalLabels.prevencion) || 'Prevención', S.prevencion)
    ])}
    ${ambulatorioHTML(D.seguimiento_ambulatorio_general)}
    ${plegable('Perlas clínicas', listaHTML(D.perlas))}`);
}

// Las fichas de repaso quedan bloqueadas hasta que el usuario responda, al menos una vez cada
// una, todas las preguntas del banco del tema (acumulado entre sesiones). Sin banco de
// preguntas (tema nuevo sin quiz aún) no hay nada que bloquear. Es la ÚNICA definición del
// candado: la tarjeta, openFlashcards() y lockedFlashcardsNotice() la consultan en el momento,
// nunca una copia calculada antes.
function fichasBloqueadas() {
  return FLASHCARDS.length > 0 && QUIZ_QUESTIONS.length > 0 && !isQuizCompleted(TOPIC.meta.id, QUIZ_QUESTIONS);
}

function buildAutoevaluacion() {
  const autoevalLabel = (CATEGORIES.find(c => c.id === 'autoevaluacion') || {}).label || 'Autoevaluación';
  return section('autoevaluacion', '06', autoevalLabel, 'Pon a prueba lo aprendido. Se irá ampliando con más preguntas y casos.', `<div class="comp-grid" id="autoeval-cards">${autoevalCardsHTML()}</div>`);
}

// Repinta solo las tarjetas de Autoevaluación, no la sección entera: el scrollspy observa el
// <section>, y reemplazarlo dejaría su pastilla sin resaltar. Hasta el 5 de diciembre de 2026 las
// tarjetas se pintaban una sola vez, al montar el tema, así que quien terminaba el banco seguía
// viendo "🔒 Responde 33 preguntas más" y, al pulsarla, un aviso que pedía "0 preguntas más". El
// progreso sí estaba guardado: solo se abría al volver a entrar al tema. Pasaba en todos.
function refreshAutoevaluacion() {
  const grid = document.getElementById('autoeval-cards');
  if (grid) grid.innerHTML = autoevalCardsHTML();
}

function autoevalCardsHTML() {
  const fcLocked = fichasBloqueadas();
  const remaining = fcLocked ? remainingToComplete(TOPIC.meta.id, QUIZ_QUESTIONS) : 0;
  return [
    { key: 'quiz', title: 'Banco de preguntas', sub: QUIZ_QUESTIONS.length + ' preguntas de opción múltiple · casos clínicos y teoría', color: '#3d5a73', fn: 'openQuiz()' },
    fcLocked
      ? { key: 'flashcards', title: '🔒 Fichas de repaso', sub: `Responde ${remaining} pregunta${remaining === 1 ? '' : 's'} más del banco para desbloquear`, color: '#5c4a73', fn: 'lockedFlashcardsNotice()', locked: true }
      : { key: 'flashcards', title: 'Fichas de repaso', sub: FLASHCARDS.length + ' fichas · repetición espaciada, se adapta a tu progreso', color: '#5c4a73', fn: 'openFlashcards()' },
    { key: 'case', title: 'Caso clínico interactivo', sub: 'Un caso completo, paso a paso, con decisiones y retroalimentación', color: '#8c3a34', fn: 'openCase()' }
  ].filter(c => c.key === 'quiz' ? QUIZ_QUESTIONS.length : c.key === 'flashcards' ? FLASHCARDS.length : CASE_STEPS.length)
    .map(c => `<div class="comp-card${c.locked ? ' comp-card-locked' : ''}" style="--c:${c.color}" onclick="${c.fn}"><h4>${c.title}</h4><p>${c.sub}</p><div class="open-hint">${c.locked ? 'Bloqueado' : 'Comenzar →'}</div></div>`).join('');
}

function buildBibliografia() {
  const items = BIB.map((b, i) => `<li id="bib-${i + 1}"><span class="bnum">[${i + 1}]</span>${b}</li>`).join('');
  return section('bibliografia', '07', 'Bibliografía', null, `<ul class="bib-list">${items}</ul>`);
}

/* ---------------- Modal de complicación (o fármaco / ítem genérico) ---------------- */
const DEFAULT_LABELS = {
  itemName: 'Complicación',
  definicion: 'Definición', fisiopatologia: 'Fisiopatología', epidemiologia: 'Epidemiología',
  factores_riesgo: 'Factores de riesgo', clinica: 'Manifestaciones clínicas', criterios_dx: 'Criterios diagnósticos',
  laboratorio: 'Laboratorio', imagen: 'Imagen', complementarios: 'Estudios complementarios', dx_diferencial: 'Diagnóstico diferencial',
  tx_medico: 'Tratamiento médico', tx_farmacologico: 'Tratamiento farmacológico', tx_intervencionista: 'Tratamiento intervencionista',
  criterios_uci: 'Criterios de UCI', criterios_tips: 'Criterios de intervención', criterios_trasplante: 'Criterios de trasplante',
  seguimiento_hospitalario: 'Seguimiento hospitalario', seguimiento_ambulatorio: 'Seguimiento ambulatorio', pronostico: 'Pronóstico',
  algoritmo: 'Algoritmo diagnóstico-terapéutico'
};
// Las líneas divisorias (<hr class="modal-divider">) solo tienen sentido entre dos bloques que
// ambos tengan contenido real — si no, queda una línea suelta sin nada alrededor (ej. un tema de
// semiología que no usa campos de tratamiento/seguimiento). blockHTML() arma cada bloque y
// joinBlocks() intercala <hr> únicamente entre bloques no vacíos consecutivos.
function blockHTML(...parts) { return parts.join(''); }
function joinBlocks(blocks) {
  return blocks.filter(b => b && b.trim()).join('<hr class="modal-divider">');
}
// Un campo que solo dice "No aplica" no informa de nada y se pintaba con su título: 1 700 campos
// en toda la app. Se ocultan SOLO las fórmulas vacías; si la frase explica algo ("No aplica en la
// fase aguda; ver...", "No aplica salvo estado epiléptico") se sigue pintando.
const FORMULA_VACIA = /^no aplica( de forma (directa|específica|habitual))?( (a|en) (este|esta) (tema|complicación|episodio|entidad|enfoque|manifestación))?( en sí)?\s*\.?$/i;
export function esNoAplica(v) { return typeof v === 'string' && FORMULA_VACIA.test(v.trim()); }
export function fichaSinVacios(c) {
  return Object.fromEntries(Object.entries(c).filter(([, v]) => !esNoAplica(v)));
}
function openModal(i) {
  const c = fichaSinVacios(D.complicaciones[i]);
  // c.modalLabels permite que UN ítem puntual reetiquete un campo genérico para su propio caso
  // (además del reetiquetado global de TOPIC.modalLabels), sin que el resto de ítems del mismo
  // tema se vean afectados — necesario cuando un tema mezcla ítems de naturaleza distinta bajo
  // los mismos campos genéricos (ej. historia-clinica: ítems de "metodología" vs. "síntoma").
  const L = Object.assign({}, DEFAULT_LABELS, TOPIC.modalLabels || {}, c.modalLabels || {});
  // `compCites[nombre]` tiene dos formas históricas en los temas: la original, un objeto indexado
  // por campo ({ definicion: [3], tx_farmacologico: [7,8] }), y una posterior, un array plano con
  // las fuentes de la ficha entera. La segunda se colaba sin error visible pero SIN pintar ninguna
  // cita, porque el motor solo lee `cites.<campo>`. Se normaliza aquí: un array plano se trata como
  // las fuentes de la ficha y se ancla al primer campo, la definición, que todas las fichas tienen.
  const rawCites = COMP_CITES[c.nombre];
  const cites = Array.isArray(rawCites) ? { definicion: rawCites } : (rawCites || {});
  const pos = COMP_ORDER.indexOf(c.nombre);
  const num = numeroFicha(COMP_ORDER, c.nombre, i, D.complicaciones.length);
  const prevIdx = findComp(COMP_ORDER[(pos - 1 + COMP_ORDER.length) % COMP_ORDER.length]);
  const nextIdx = findComp(COMP_ORDER[(pos + 1) % COMP_ORDER.length]);
  const m = document.getElementById('modal');
  m.style.setProperty('--modal-accent', c.color);

  const blockDefinicion = blockHTML(
    fieldHTML(L.definicion, c.definicion, cites.definicion),
    fieldHTML(L.fisiopatologia, c.fisiopatologia, cites.fisiopatologia),
    fieldHTML(L.epidemiologia, c.epidemiologia, cites.epidemiologia),
    listFieldHTML(L.factores_riesgo, c.factores_riesgo)
  );
  const blockDiagnostico = blockHTML(
    fieldHTML(L.clinica, c.clinica, cites.clinica),
    fieldHTML(L.criterios_dx, c.criterios_dx, cites.criterios_dx),
    figuraHTML(c.figura),
    (c.laboratorio || c.imagen) ? `<div class="modal-grid">
      ${fieldHTML(L.laboratorio, c.laboratorio, cites.laboratorio)}
      ${fieldHTML(L.imagen, c.imagen, cites.imagen)}
    </div>` : '',
    fieldHTML(L.complementarios, c.complementarios, cites.complementarios),
    fieldHTML(L.dx_diferencial, c.dx_diferencial, cites.dx_diferencial)
  );
  const blockTratamiento = blockHTML(
    fieldHTML(L.tx_medico, c.tx_medico, cites.tx_medico),
    fieldHTML(L.tx_farmacologico, c.tx_farmacologico, cites.tx_farmacologico),
    fieldHTML(L.tx_intervencionista, c.tx_intervencionista, cites.tx_intervencionista),
    (c.criterios_uci || c.criterios_tips) ? `<div class="modal-grid">
      ${fieldHTML(L.criterios_uci, c.criterios_uci, cites.criterios_uci)}
      ${fieldHTML(L.criterios_tips, c.criterios_tips, cites.criterios_tips)}
    </div>` : '',
    fieldHTML(L.criterios_trasplante, c.criterios_trasplante, cites.criterios_trasplante)
  );
  const blockSeguimiento = blockHTML(
    (c.seguimiento_hospitalario || c.seguimiento_ambulatorio) ? `<div class="modal-grid">
      ${fieldHTML(L.seguimiento_hospitalario, c.seguimiento_hospitalario, cites.seguimiento_hospitalario)}
      ${fieldHTML(L.seguimiento_ambulatorio, c.seguimiento_ambulatorio, cites.seguimiento_ambulatorio)}
    </div>` : '',
    fieldHTML(L.pronostico, c.pronostico, cites.pronostico)
  );
  const blockAlgoritmo = c.algoritmo ? `<span class="flabel" style="font-family:'IBM Plex Mono',monospace;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:${c.color};display:block;margin-bottom:12px;">${L.algoritmo}</span>
    <div class="modal-algo">${c.algoritmo.map((s, idx) => `<div class="algo-step"><div class="an" style="background:${c.color}">${idx + 1}</div><div>${s}</div></div>`).join('')}</div>` : '';

  m.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <div class="modal-nav">
      <button class="modal-nav-btn" onclick="openModal(${prevIdx})">← Anterior</button>
      <span class="modal-nav-pos mono">${num.n} / ${num.de}</span>
      <button class="modal-nav-btn" onclick="openModal(${nextIdx})">Siguiente →</button>
    </div>
    <span class="modal-tag" style="color:${c.color};">${L.itemName} ${num.n} / ${num.de}</span>
    <h2>${c.nombre}</h2>
    ${joinBlocks([blockDefinicion, blockDiagnostico, blockTratamiento, blockSeguimiento, blockAlgoritmo])}
  `;
  showOverlay();
}
function closeModal() {
  document.getElementById('overlay').classList.remove('active');
  document.body.style.overflow = '';
}
function showOverlay() {
  // 'auth-page' es la clase que usa auth.js para el layout de pantalla completa del
  // login/registro (mismo #overlay/#modal reutilizados en toda la app, ver CLAUDE.md). Si
  // por cualquier motivo queda pegada de un estado anterior, un modal de contenido normal
  // (quiz, ficha, complicación) hereda su regla `max-width:none` y se ve a ancho completo
  // con un hueco enorme a la derecha del texto. Se limpia siempre al abrir un modal normal.
  document.getElementById('overlay').classList.remove('auth-page');
  document.getElementById('overlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

/* ---------------- Quiz ---------------- */
// Un ítem del banco puede ser una pregunta única (misma forma de siempre: {q, options, correct,
// explanation}) o una pregunta en cascada ({type:'cascade', vignette, steps:[{q,options,correct}],
// explanation}) — 2-3 preguntas que comparten una viñeta y dan retroalimentación consolidada al
// final, en vez de una por una. itemWeight() cuenta cada paso de una cascada como una pregunta
// para el puntaje final, sin romper el conteo de temas que ya usan solo preguntas únicas.
//
// No hay selector de dificultad: cada sesión siempre juega el banco completo del tema (todas las
// preguntas, únicas + casos clínicos + teoría). El campo `dificultad` de cada pregunta se
// conserva en los datos solo para que el contenido se genere balanceado, y lo sigue usando el
// examen simulado (engine/exam-mode.js). El único filtro/orden es priorityShuffle(): mezcla todo
// de nuevo en cada sesión (nunca el mismo orden dos veces) y da un pequeño empujón hacia el
// frente a las preguntas ya vencidas para repaso espaciado (dueQuestionIndices), sin sacar
// ninguna del mazo.
function itemWeight(item) { return item.type === 'cascade' ? item.steps.length : 1; }
let quizState = { deck: [], qIndex: 0, score: 0, answered: false, subStep: 0, subAnswers: [], selected: null };

function priorityShuffle(arr, dueSet) {
  return arr.map((v, i) => [Math.random() * (dueSet.has(i) ? 0.5 : 1), v])
    .sort((a, b) => a[0] - b[0]).map(([, v]) => v);
}

// Si hay un intento a medias de este tema (engine/en-curso.js), se pregunta antes de tirarlo:
// cerrar el banco en la pregunta 10 de 35 y volver lo mandaba de nuevo a la 1.
function openQuiz() {
  const previa = restaurarQuiz(leerQuizEnCurso(TOPIC.meta.id), QUIZ_QUESTIONS);
  if (previa) renderReanudarQuiz(previa);
  else startQuiz();
  showOverlay();
}
function renderReanudarQuiz(previa) {
  const m = document.getElementById('modal');
  m.style.setProperty('--modal-accent', '#3d5a73');
  m.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <span class="modal-tag" style="color:#3d5a73;">Banco de preguntas</span>
    <h2>Tienes un examen a medias</h2>
    <p class="fbody" style="color:var(--ink-dim);margin-bottom:20px;">Ibas en la pregunta ${previa.qIndex + 1} de ${previa.deck.length}, con ${previa.score} ${previa.score === 1 ? 'acierto' : 'aciertos'}.</p>
    <button class="calc-copy" style="margin-right:8px;" onclick="resumeQuiz()">Continuar →</button>
    <button class="calc-copy" onclick="startQuiz()">Empezar de nuevo</button>`;
}
function resumeQuiz() {
  const previa = restaurarQuiz(leerQuizEnCurso(TOPIC.meta.id), QUIZ_QUESTIONS);
  if (!previa) { startQuiz(); return; }
  quizState = { ...previa, answered: false, subStep: 0, subAnswers: [], selected: null };
  renderQuiz();
}
// Se llama al calificar, con la posicion de la PROXIMA pregunta: quien contesta y cierra sin
// pulsar "Siguiente" no vuelve a la misma pregunta (contaria dos veces en su progreso).
function guardarAvanceQuiz() {
  const siguiente = quizState.qIndex + 1;
  if (siguiente >= quizState.deck.length) { borrarQuizEnCurso(TOPIC.meta.id); return; }
  guardarQuizEnCurso(TOPIC.meta.id, sesionDeQuiz(quizState.deck, QUIZ_QUESTIONS, siguiente, quizState.score,
    { fichasCerradasAlEmpezar: !!quizState.fichasCerradasAlEmpezar }));
}
function startQuiz() {
  borrarQuizEnCurso(TOPIC.meta.id);
  const due = new Set(dueQuestionIndices(TOPIC.meta.id, QUIZ_QUESTIONS));
  const deck = priorityShuffle(QUIZ_QUESTIONS, due);
  // Se anota si las fichas estaban cerradas al empezar, para que el resultado final diga que este
  // intento fue el que las abrió (y no lo repita en cada reintento posterior).
  quizState = { deck, qIndex: 0, score: 0, answered: false, subStep: 0, subAnswers: [], selected: null, fichasCerradasAlEmpezar: fichasBloqueadas() };
  trackEvent('quizStart');
  renderQuiz();
}
function renderQuiz() {
  const m = document.getElementById('modal');
  m.style.setProperty('--modal-accent', '#3d5a73');
  const deck = quizState.deck;
  if (quizState.qIndex >= deck.length) {
    const total = deck.reduce((s, it) => s + itemWeight(it), 0);
    const pct = total ? Math.round((quizState.score / total) * 100) : 0;
    const recienAbiertas = quizState.fichasCerradasAlEmpezar && !fichasBloqueadas();
    trackEvent('quizComplete');
    m.innerHTML = `
      <button class="modal-close" onclick="closeModal()">✕</button>
      <span class="modal-tag" style="color:#3d5a73;">Resultado final</span>
      <h2>${quizState.score} / ${total} correctas (${pct}%)</h2>
      <p class="fbody" style="color:var(--ink-dim);margin-bottom:20px;">${pct >= 80 ? 'Excelente dominio del tema.' : pct >= 60 ? 'Buen desempeño, repasa los temas fallados.' : 'Conviene repasar las secciones de Complicaciones y Escalas antes de reintentar.'}</p>
      ${recienAbiertas ? `<div class="quiz-feedback-box correct" style="margin-bottom:6px;"><strong>Desbloqueaste las fichas de repaso.</strong> Ya respondiste cada pregunta del banco al menos una vez, así que las ${FLASHCARDS.length} fichas de este tema quedan abiertas.</div>
      <button class="calc-copy" style="margin-right:8px;" onclick="openFlashcards()">Abrir las fichas →</button>` : ''}
      <button class="calc-copy" onclick="startQuiz()">Reintentar →</button>`;
    return;
  }
  const item = deck[quizState.qIndex];
  if (item.type === 'cascade') { renderCascadeStep(item); return; }
  m.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <span class="modal-tag" style="color:#3d5a73;">Pregunta ${quizState.qIndex + 1} / ${deck.length} · Puntaje: ${quizState.score}</span>
    <h2 style="font-size:1.3rem;">${item.q}</h2>
    <div class="quiz-options" id="quiz-options">${item.options.map((opt, i) => `<button class="quiz-opt" onclick="selectQuizOption(${i})">${opt}</button>`).join('')}</div>
    <button class="calc-copy" id="quiz-confirm-btn" disabled onclick="confirmQuizAnswer()">Confirmar elección</button>
    <div id="quiz-feedback"></div>`;
}
function renderCascadeStep(item) {
  const m = document.getElementById('modal');
  const step = item.steps[quizState.subStep];
  m.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <span class="modal-tag" style="color:#3d5a73;">Caso ${quizState.qIndex + 1} / ${quizState.deck.length} · Paso ${quizState.subStep + 1} / ${item.steps.length}</span>
    <div class="case-vignette">${item.vignette}</div>
    <h2 style="font-size:1.3rem;">${step.q}</h2>
    <div class="quiz-options" id="quiz-options">${step.options.map((opt, i) => `<button class="quiz-opt" onclick="selectQuizOption(${i})">${opt}</button>`).join('')}</div>
    <button class="calc-copy" id="quiz-confirm-btn" disabled onclick="confirmQuizAnswer()">Confirmar elección</button>
    <div id="quiz-feedback"></div>`;
}
// Seleccionar una opción solo la marca (evita que un mis-clic la envíe de una vez); hay que
// pulsar "Confirmar elección" para que en verdad se califique. Compartido entre pregunta única
// y cada paso de una cascada, ya que ambas usan el mismo #quiz-options/quizState.
function selectQuizOption(i) {
  if (quizState.answered) return;
  quizState.selected = i;
  document.querySelectorAll('#quiz-options .quiz-opt').forEach((btn, idx) => btn.classList.toggle('selected', idx === i));
  const confirmBtn = document.getElementById('quiz-confirm-btn');
  if (confirmBtn) confirmBtn.disabled = false;
}
function confirmQuizAnswer() {
  if (quizState.answered || quizState.selected === null) return;
  answerQuiz(quizState.selected);
}
function answerQuiz(i) {
  if (quizState.answered) return;
  quizState.answered = true;
  const item = quizState.deck[quizState.qIndex];
  if (item.type === 'cascade') { answerCascade(item, i); return; }
  const correct = i === item.correct;
  if (correct) quizState.score++;
  recordProgress(correct);
  updateQuizSRS(TOPIC.meta.id, item, correct);
  guardarAvanceQuiz();
  // Tras cada respuesta, no solo al terminar: quien completa el banco y cierra antes de ver el
  // resultado también tiene que encontrar las fichas abiertas.
  refreshAutoevaluacion();
  document.querySelectorAll('#quiz-options .quiz-opt').forEach((btn, idx) => {
    btn.disabled = true;
    btn.classList.remove('selected');
    if (idx === item.correct) btn.classList.add('correct');
    else if (idx === i) btn.classList.add('incorrect');
  });
  const confirmBtn1 = document.getElementById('quiz-confirm-btn');
  if (confirmBtn1) confirmBtn1.remove();
  document.getElementById('quiz-feedback').innerHTML = `
    <div class="quiz-feedback-box ${correct ? 'correct' : 'incorrect'}"><strong>${correct ? 'Correcto.' : 'Incorrecto.'}</strong> ${item.explanation}</div>
    <button class="calc-copy" style="margin-top:14px;" onclick="nextQuiz()">${quizState.qIndex + 1 < quizState.deck.length ? 'Siguiente →' : 'Ver resultado →'}</button>`;
}
// Cascada: NO se marca correcto/incorrecto paso a paso — solo se registra la respuesta y se
// avanza. La retroalimentación (qué se acertó, qué no, y la explicación integradora) se muestra
// junta recién al terminar el último paso, como pidió el usuario.
function answerCascade(item, i) {
  quizState.subAnswers[quizState.subStep] = i;
  document.querySelectorAll('#quiz-options .quiz-opt').forEach(btn => { btn.disabled = true; btn.classList.remove('selected'); });
  const confirmBtn2 = document.getElementById('quiz-confirm-btn');
  if (confirmBtn2) confirmBtn2.remove();
  const isLastStep = quizState.subStep + 1 >= item.steps.length;
  if (!isLastStep) {
    document.getElementById('quiz-feedback').innerHTML = `
      <button class="calc-copy" style="margin-top:14px;" onclick="nextCascadeStep()">Continuar caso →</button>`;
    return;
  }
  const correctCount = item.steps.reduce((n, s, idx) => n + (quizState.subAnswers[idx] === s.correct ? 1 : 0), 0);
  quizState.score += correctCount;
  const allCorrect = correctCount === item.steps.length;
  recordProgress(allCorrect);
  updateQuizSRS(TOPIC.meta.id, item, allCorrect);
  guardarAvanceQuiz();
  refreshAutoevaluacion();
  const stepsReview = item.steps.map((s, idx) => {
    const chosen = quizState.subAnswers[idx];
    const ok = chosen === s.correct;
    // Muchos temas escribieron la explicación PASO A PASO en vez de una del caso completo. Antes se
    // perdían: la revisión solo mostraba la pregunta y la opción correcta. Se muestran si existen.
    return `<div class="quiz-feedback-box ${ok ? 'correct' : 'incorrect'}" style="margin-bottom:8px;">
      <strong>${idx + 1}. ${s.q}</strong><br>Tu respuesta: ${s.options[chosen]}${ok ? '' : ` · Correcta: ${s.options[s.correct]}`}${s.explanation ? `<br><span class="step-why">${s.explanation}</span>` : ''}
    </div>`;
  }).join('');
  // `item.explanation` es la explicación integradora del caso y NO todos los temas la tienen; sin la
  // guarda, el cuadro de cierre imprimía literalmente la palabra "undefined" al alumno.
  document.getElementById('quiz-feedback').innerHTML = `
    ${stepsReview}
    <div class="quiz-feedback-box ${allCorrect ? 'correct' : 'incorrect'}"><strong>${correctCount} / ${item.steps.length} correctas en este caso.</strong>${item.explanation ? ' ' + item.explanation : ''}</div>
    <button class="calc-copy" style="margin-top:14px;" onclick="nextQuiz()">${quizState.qIndex + 1 < quizState.deck.length ? 'Siguiente →' : 'Ver resultado →'}</button>`;
}
function nextCascadeStep() { quizState.subStep++; quizState.answered = false; quizState.selected = null; renderQuiz(); }
function nextQuiz() { quizState.qIndex++; quizState.subStep = 0; quizState.subAnswers = []; quizState.answered = false; quizState.selected = null; renderQuiz(); }

/* ---------------- Progreso acumulado del quiz (persistencia sincronizada, para Inicio) ---------------- */
const PROGRESS_KEY = 'rm:quiz-progress';
function loadProgressStore() { return syncGet(PROGRESS_KEY, {}); }
function saveProgressStore(p) { syncSet(PROGRESS_KEY, p); }
function recordProgress(correct) {
  const store = loadProgressStore();
  const id = TOPIC.meta.id;
  if (!store[id]) store[id] = { correct: 0, incorrect: 0 };
  store[id][correct ? 'correct' : 'incorrect']++;
  saveProgressStore(store);
}
export function resetAnsweredSummary() { syncSet(PROGRESS_KEY, {}); }
export function getAnsweredSummary() {
  const store = loadProgressStore();
  let correct = 0, incorrect = 0;
  Object.values(store).forEach(t => { correct += t.correct || 0; incorrect += t.incorrect || 0; });
  return { correct, incorrect, answered: correct + incorrect };
}

/* La marca manual de "tema repasado" (`rm:topics-reviewed`) se quito el 5 dic 2026, junto con su
   boton del temario: no repasaba nada. Los documentos que ya la tienen la conservan sin dano, y
   cloud-sync.js sigue sabiendo fusionarla. */

/* ---------------- Fichas (repetición espaciada, persistencia sincronizada) ---------------- */
let fcState = { deck: [], index: 0, showBack: false };
function fcKey() { return 'flashcard-progress:' + TOPIC.meta.id; }
function loadFlashcardProgress() { return syncGet(fcKey(), {}); }
function saveFlashcardProgress(progress) { syncSet(fcKey(), progress); }
// Guard defensivo: aunque buildAutoevaluacion() ya cablea la tarjeta bloqueada a
// lockedFlashcardsNotice() en vez de a esta función, openFlashcards queda exportada en window
// (para onclick inline), así que se revisa el candado también aquí por si se invoca directo.
function openFlashcards() {
  if (fichasBloqueadas()) { lockedFlashcardsNotice(); return; }
  const progress = loadFlashcardProgress();
  const now = Date.now();
  let due = FLASHCARDS.map((c, i) => ({ ...c, id: i, prog: progress[i] || { box: 1, next: 0 } })).filter(c => c.prog.next <= now);
  if (!due.length) due = FLASHCARDS.map((c, i) => ({ ...c, id: i, prog: progress[i] || { box: 1, next: 0 } }));
  due = due.sort(() => Math.random() - 0.5);
  fcState = { deck: due, index: 0, showBack: false };
  trackEvent('flashcardStart');
  renderFlashcard();
  showOverlay();
}
// La tarjeta que llama aquí pudo pintarse antes de que el banco quedara completo, así que el
// candado se vuelve a consultar en vez de fiarse de ella: si ya está abierto, se abren las fichas
// en vez de pedir "0 preguntas más", que es lo que pasaba.
// No hay bucle con openFlashcards(): las dos condiciones son exactamente complementarias.
function lockedFlashcardsNotice() {
  if (!fichasBloqueadas()) { refreshAutoevaluacion(); openFlashcards(); return; }
  const remaining = remainingToComplete(TOPIC.meta.id, QUIZ_QUESTIONS);
  const m = document.getElementById('modal');
  m.style.setProperty('--modal-accent', '#5c4a73');
  m.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <span class="modal-tag" style="color:#5c4a73;">Fichas de repaso bloqueadas</span>
    <h2>Completa primero el banco de preguntas</h2>
    <p class="fbody" style="color:var(--ink-dim);margin-bottom:20px;">Responde ${remaining} pregunta${remaining === 1 ? '' : 's'} más del banco (al menos una vez cada una) para desbloquear las fichas de este tema.</p>
    <button class="calc-copy" onclick="openQuiz()">Ir al banco de preguntas →</button>`;
  showOverlay();
}
function renderFlashcard() {
  const m = document.getElementById('modal');
  m.style.setProperty('--modal-accent', '#5c4a73');
  if (fcState.index >= fcState.deck.length) {
    trackEvent('flashcardComplete');
    m.innerHTML = `
      <button class="modal-close" onclick="closeModal()">✕</button>
      <span class="modal-tag" style="color:#5c4a73;">Sesión completa</span>
      <h2>Repasaste ${fcState.deck.length} fichas.</h2>
      <p class="fbody" style="color:var(--ink-dim);margin-bottom:20px;">Las fichas calificadas como "Otra vez" o "Difícil" volverán a aparecer pronto; las demás según su intervalo de repaso.</p>
      <button class="calc-copy" onclick="openFlashcards()">Nueva sesión →</button>`;
    return;
  }
  const card = fcState.deck[fcState.index];
  m.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <span class="modal-tag" style="color:#5c4a73;">Ficha ${fcState.index + 1} / ${fcState.deck.length}</span>
    <div class="flashcard" onclick="${fcState.showBack ? '' : 'flipFlashcard()'}">
      <div class="flashcard-inner">${fcState.showBack ? card.back : card.front}</div>
      ${fcState.showBack ? '' : '<div class="flashcard-hint">Toca la tarjeta para ver la respuesta</div>'}
    </div>
    ${fcState.showBack ? `<div class="fc-rate-row">
        <button class="fc-rate" onclick="rateFlashcard(1)">Otra vez</button>
        <button class="fc-rate" onclick="rateFlashcard(2)">Difícil</button>
        <button class="fc-rate" onclick="rateFlashcard(3)">Bien</button>
        <button class="fc-rate" onclick="rateFlashcard(4)">Fácil</button>
      </div>` : ''}`;
}
function flipFlashcard() { fcState.showBack = true; renderFlashcard(); }
function rateFlashcard(rating) {
  const card = fcState.deck[fcState.index];
  const progress = loadFlashcardProgress();
  let box = (progress[card.id] && progress[card.id].box) || 1;
  if (rating === 1) box = 1; else if (rating === 2) box = Math.max(1, box); else if (rating === 3) box = Math.min(SRS_MAX_BOX, box + 1); else box = Math.min(SRS_MAX_BOX, box + 2);
  progress[card.id] = { box, next: Date.now() + (SRS_INTERVALS[box] || 0) };
  saveFlashcardProgress(progress);
  registrarDiaDeEstudio();
  fcState.index++; fcState.showBack = false; renderFlashcard();
}

/* ---------------- Caso clínico ---------------- */
let caseState = { step: 0, answered: false, selected: null };
function openCase() { caseState = { step: 0, answered: false, selected: null }; trackEvent('caseStart'); renderCase(); showOverlay(); }
function renderCase() {
  const m = document.getElementById('modal');
  m.style.setProperty('--modal-accent', '#8c3a34');
  if (caseState.step >= CASE_STEPS.length) {
    trackEvent('caseComplete');
    const summary = (TOPIC.study && TOPIC.study.caseSummary) || 'Revisa las secciones de Complicaciones si alguna decisión no quedó clara.';
    m.innerHTML = `
      <button class="modal-close" onclick="closeModal()">✕</button>
      <span class="modal-tag" style="color:#8c3a34;">Caso completado</span>
      <h2>Resumen del caso</h2>
      <p class="fbody" style="color:var(--ink-dim);margin-bottom:20px;">${summary}</p>
      <button class="calc-copy" onclick="openCase()">Reiniciar caso →</button>`;
    return;
  }
  const s = CASE_STEPS[caseState.step];
  m.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <span class="modal-tag" style="color:#8c3a34;">Caso clínico · Paso ${caseState.step + 1} / ${CASE_STEPS.length}</span>
    <div class="case-vignette">${s.vignette}</div>
    <div class="quiz-options" id="case-options">${s.options.map((opt, i) => `<button class="quiz-opt" onclick="selectCaseOption(${i})">${opt}</button>`).join('')}</div>
    <button class="calc-copy" id="case-confirm-btn" disabled onclick="confirmCaseAnswer()">Confirmar elección</button>
    <div id="case-feedback"></div>`;
}
function selectCaseOption(i) {
  if (caseState.answered) return;
  caseState.selected = i;
  document.querySelectorAll('#case-options .quiz-opt').forEach((btn, idx) => btn.classList.toggle('selected', idx === i));
  const confirmBtn = document.getElementById('case-confirm-btn');
  if (confirmBtn) confirmBtn.disabled = false;
}
function confirmCaseAnswer() {
  if (caseState.answered || caseState.selected === null) return;
  answerCase(caseState.selected);
}
function answerCase(i) {
  if (caseState.answered) return;
  caseState.answered = true;
  const s = CASE_STEPS[caseState.step];
  const correct = i === s.correct;
  document.querySelectorAll('#case-options .quiz-opt').forEach((btn, idx) => {
    btn.disabled = true;
    btn.classList.remove('selected');
    if (idx === s.correct) btn.classList.add('correct');
    else if (idx === i) btn.classList.add('incorrect');
  });
  const confirmBtn = document.getElementById('case-confirm-btn');
  if (confirmBtn) confirmBtn.remove();
  document.getElementById('case-feedback').innerHTML = `
    <div class="quiz-feedback-box ${correct ? 'correct' : 'incorrect'}"><strong>${correct ? 'Correcto.' : 'Revisa esto:'}</strong> ${s.explanation}</div>
    <button class="calc-copy" style="margin-top:14px;" onclick="nextCase()">${caseState.step + 1 < CASE_STEPS.length ? 'Continuar caso →' : 'Ver resumen →'}</button>`;
}
function nextCase() { caseState.step++; caseState.answered = false; caseState.selected = null; renderCase(); }

/* ---------------- Estigmas ---------------- */
/* ---------------- Normalización de `estigmas` ----------------
   Los temas han usado DOS formas para este campo. La original, `{ s, p, desc, photo?, embed? }`,
   es la de cirrosis y los temas de Semiología, y trae el porcentaje de frecuencia. La posterior,
   `{ nombre, descripcion }`, es la de los 14 temas de Dermatología y de Medicina Crítica escritos
   después. El motor solo leía la primera, de modo que en esos 14 temas la sección de signos
   clásicos pintaba "undefined" en el nombre Y en el porcentaje de CADA fila, y al abrir uno el
   modal salía con el título y el cuerpo en "undefined". No fallaba nada y no se veía en los datos:
   solo en el DOM. Se aceptan aquí las dos formas, y el porcentaje queda vacío (no "undefined")
   cuando el tema no lo da, porque no todos los signos tienen una frecuencia publicada.
   `estigmaRowHTML` se exporta para que tests.js pueda comprobar la fila ya renderizada. */
export function normalizeEstigma(e) {
  if (!e) return { s: '', p: '', desc: '' };
  return Object.assign({}, e, {
    s: e.s || e.nombre || '',
    p: e.p || '',
    desc: e.desc || e.descripcion || ''
  });
}

export function estigmaRowHTML(e, i) {
  const n = normalizeEstigma(e);
  return `<div class="rank-item rank-clickable" onclick="openStigma(${i})"><span class="rank-num mono">${String(i + 1).padStart(2, '0')}</span><span class="rank-text">${n.s}</span>${n.p ? `<span class="rank-pct mono">${n.p}</span>` : ''}<span class="rank-icon">${n.photo || n.embed ? 'Foto' : 'Info'}</span></div>`;
}

function openStigma(i) {
  const e = normalizeEstigma(ESTIGMAS_FREQ[i]);
  const m = document.getElementById('modal');
  m.style.setProperty('--modal-accent', '#3d5a73');
  let visual;
  if (e.embed) {
    visual = `<div class="stigma-embed">
        <img src="${e.embed.url}" alt="${e.s}" loading="lazy">
        <span class="stigma-photo-source">${e.embed.credit}</span>
        ${e.photo ? `<a class="stigma-photo-link secondary" href="${e.photo.url}" target="_blank" rel="noopener noreferrer">Más fotos (${e.photo.source}) ↗</a>` : ''}
      </div>`;
  } else if (e.photo) {
    visual = `<div class="stigma-photo">
        <a class="stigma-photo-link" href="${e.photo.url}" target="_blank" rel="noopener noreferrer">Ver fotografía clínica real ↗</a>
        <span class="stigma-photo-source">Fuente: ${e.photo.source}</span>
      </div>`;
  } else {
    // Sin imagen no se pinta nada: el recuadro "Sin representación visual disponible" anunciaba
    // un hueco en 569 de 578 estigmas (conteo del 10 dic 2026) y se quitó. La etiqueta Foto/Info
    // de la lista ya dice cuál trae imagen.
    visual = '';
  }
  m.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <span class="modal-tag" style="color:#3d5a73;">Estigma clásico${e.p ? ` · ${e.p}` : ''}</span>
    <h2>${e.s}</h2>
    ${visual ? `<div class="stigma-illustration">${visual}</div>` : ''}
    <div class="modal-field"><div class="fbody">${e.desc}</div></div>`;
  showOverlay();
}

/* ---------------- Buscador (global: cubre todos los temas y secciones de la app) ---------------- */
// El índice y la navegación los arma app.js (que sí conoce todos los temas, VPO y protocolos);
// este módulo solo renderiza el input/resultados y delega el clic.
let GLOBAL_INDEX = [];
let NAVIGATE = null;
// El indice ya no se construye al arrancar, sino la primera vez que alguien usa el buscador:
// armarlo obliga a cargar los 107 temas (243 modulos, 7.3 MB) y eso ocurria en CADA apertura de
// la app, aunque nadie buscara nada, compitiendo ademas con la precarga por lotes del service
// worker justo cuando el residente esta empezando a usarla. `indiceListo` distingue "todavia no
// lo he pedido" de "esta vacio", que es lo que antes no se podia distinguir.
let indiceListo = false;
let PEDIR_INDICE = null;

export function setGlobalSearch(index, navigateFn) {
  GLOBAL_INDEX = index || [];
  NAVIGATE = navigateFn || null;
  indiceListo = true;
  // Si el usuario ya escribio mientras se armaba, se repinta su busqueda sin que tenga que
  // volver a teclear: para el, el buscador tardo un momento y luego respondio.
  CAJAS_BUSQUEDA.forEach(pre => {
    const inp = document.getElementById(pre + 'search-input');
    if (inp && inp.value.trim()) runSearch(inp.value, pre);
  });
}

// Los titulos de tema salen del registro sin cargar nada, asi que se pueden buscar mientras el
// indice completo (que si obliga a cargar todos los temas) todavia se esta armando.
let INDICE_TEMAS = [], NAVEGAR_TEMAS = null;
export function setTopicSearch(index, navigateFn) { INDICE_TEMAS = index || []; NAVEGAR_TEMAS = navigateFn || null; }

// Hay dos cajas, la de Inicio ('home-') y la del tema (''), y las dos pueden estar en el DOM a la
// vez: cada una lleva sus propios ids.
const CAJAS_BUSQUEDA = ['', 'home-'];
export function buscadorHTML(pre = '') {
  return `<div class="searchbar-wrap">
      <div class="searchbar">
        <input type="text" id="${pre}search-input" placeholder="Buscar temas, escalas, fármacos…" aria-label="Buscar en toda la app" autocomplete="off" onfocus="rmPrepararBuscador()" oninput="runSearch(this.value, '${pre}')" onkeydown="if (event.key === 'Enter') { const r = document.querySelector('#${pre}search-results .search-item'); if (r) r.click(); }">
        <div class="search-results" id="${pre}search-results"></div>
      </div>
    </div>`;
}

// app.js entrega aqui COMO se construye el indice, en vez de construirlo de entrada.
export function setGlobalSearchLoader(fn) { PEDIR_INDICE = fn || null; }
// Tras un cambio de sesion el indice deja de valer (las entradas de Pediatria dependen del
// perfil), asi que se olvida y se vuelve a pedir cuando alguien busque.
export function resetGlobalSearch() { GLOBAL_INDEX = []; NAVIGATE = null; indiceListo = false; }
export function prepararBuscador() { if (!indiceListo && PEDIR_INDICE) PEDIR_INDICE(); }
const VACIAS = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'y', 'e', 'o', 'en', 'con', 'por', 'para', 'a', 'al', 'un', 'una']);

// Cada palabra buscada tiene que ser el INICIO de alguna del resultado (asi "SOFA" no sale dentro
// de "esofágicas"), en cualquier orden, y vale que este en el titulo, en el tema al que pertenece
// o en sus otros nombres (`alias`). Primero el tema, luego lo que lo lleva en su propio titulo.
// Al final van las fichas que solo lo mencionan en su tratamiento (`texto`): asi "meropenem"
// lleva a las fichas donde se usa, sin tapar lo que se llama como lo buscado.
// Si nada cumple todas las palabras se ofrece lo que cumpla alguna, antes que un "sin resultados".
const GENERICAS = new Set(['tratamiento', 'manejo', 'dosis', 'farmaco', 'farmacos']);
const PARTIDAS = new WeakMap(); // cada entrada se parte una vez, no en cada tecla
function partir(item) {
  if (!PARTIDAS.has(item)) PARTIDAS.set(item, {
    label: palabras(item.label), alias: palabras(item.alias), scope: palabras(item.scope),
    cuerpo: [...new Set(palabras(item.texto))]
  });
  return PARTIDAS.get(item);
}
export function buscarEnIndice(index, query, max = 8) {
  const todas = palabras(query);
  if (!todas.length) return [];
  const utiles = todas.filter(p => !VACIAS.has(p));
  const q = utiles.length ? utiles : todas;
  const frase = todas.join(' ');
  const empieza = (lista, p) => lista.some(w => w.startsWith(p));
  const enTexto = q.filter(p => !GENERICAS.has(p));
  const buscaTexto = enTexto.length > 0 && enTexto.every(p => p.length >= 4 || /\d/.test(p));
  const completos = [], mencionan = [], parciales = [];
  index.forEach((item, orden) => {
    const { label, alias, scope, cuerpo } = partir(item);
    const enLabel = q.filter(p => empieza(label, p)).length;
    const hallados = q.filter(p => empieza(label, p) || empieza(alias, p) || empieza(scope, p)).length;
    if (hallados < q.length && buscaTexto && item.texto) {
      const directas = enTexto.filter(p => empieza(cuerpo, p)).length;
      if (directas && enTexto.every(p => empieza(cuerpo, p) || empieza(label, p) || empieza(scope, p))) {
        mencionan.push({ item: { ...item, type: 'En su tratamiento' }, puntos: directas, orden });
        return;
      }
    }
    if (!hallados) return;
    const texto = label.join(' ');
    let puntos = enLabel * 10;
    if (enLabel === q.length) puntos += 20;
    if (texto.startsWith(frase)) puntos += 15;
    if (texto === frase) puntos += 25;
    if (item.type === 'Tema') puntos += 30;
    if (hallados === q.length) completos.push({ item, puntos, orden });
    else if (q.some(p => p.length >= 4 && empieza(label, p))) parciales.push({ item, puntos: puntos + hallados * 10, orden });
  });
  const ordenar = l => l.sort((a, b) => b.puntos - a.puntos || a.orden - b.orden);
  // "sepsis tratamiento" sin nada que lleve las dos palabras es, en la practica, "sepsis".
  if (!completos.length && enTexto.length && enTexto.length < q.length) return buscarEnIndice(index, enTexto.join(' '), max);
  const lista = completos.length ? [...ordenar(completos), ...ordenar(mencionan)]
    : [...ordenar(mencionan).slice(0, max - 2), ...ordenar(parciales)];
  return lista.slice(0, max).map(r => r.item);
}
function runSearch(query, pre = '') {
  const box = document.getElementById(pre + 'search-results');
  if (!box) return;
  if (!palabras(query).length) { box.classList.remove('active'); box.innerHTML = ''; return; }
  if (!indiceListo) prepararBuscador();
  const listo = indiceListo;
  const matches = buscarEnIndice(listo ? GLOBAL_INDEX : INDICE_TEMAS, query);
  const navegar = listo ? NAVIGATE : NAVEGAR_TEMAS;
  box.innerHTML = matches.map((m, i) => `<button type="button" class="search-item" data-idx="${i}"><span class="search-item-label">${m.label}</span><span class="search-item-type">${m.type}${m.scope ? ' · ' + m.scope : ''}</span></button>`).join('')
    + (listo ? (matches.length ? '' : '<div class="search-empty">Sin resultados.</div>') : '<div class="search-empty">Preparando el buscador…</div>');
  box.classList.add('active');
  box.querySelectorAll('.search-item').forEach(el => {
    el.addEventListener('click', () => {
      const m = matches[+el.dataset.idx];
      clearSearch();
      if (navegar) navegar(m);
    });
  });
}
function clearSearch() {
  CAJAS_BUSQUEDA.forEach(pre => {
    const inp = document.getElementById(pre + 'search-input');
    if (inp) inp.value = '';
    const box = document.getElementById(pre + 'search-results');
    if (box) box.classList.remove('active');
  });
}

/* ---------------- Scrollspy (pills) ---------------- */
function initScrollspy() {
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
        const pill = document.getElementById('pill-' + e.target.id);
        if (pill) pill.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('.study-section').forEach(s => obs.observe(s));
}

/* ---------------- Montaje ---------------- */
export function mountStudy(topic) {
  TOPIC = topic;
  D = topic.content;
  BIB = topic.bibliografia || [];
  COMP_CITES = topic.compCites || {};
  ESTIGMAS_FREQ = topic.estigmas || [];
  BIOPSIA_LISTS = topic.biopsia || null;
  ESCALA_REFS = topic.escalaRefs || {};
  ESCALA_CALC = topic.escalaCalc || {};
  // El botón "Calcular" de la tabla de escalas llama openCalc(key), que resuelve contra el
  // tema de calculadoras activo. Si no se fija aquí, en una sesión recién cargada ese tema es
  // null y el botón lanza; y si el usuario abrió antes una calculadora de otro tema, la key no
  // se encuentra y el botón no hace nada. Fijarlo al montar el tema deja ambos casos resueltos.
  setCalcTopic(topic);
  COMP_GROUPS = topic.compGroups || [];
  ARBOL = topic.arbol || null;
  CATEGORIES = topic.categories || [];
  FIGURAS = topic.figuras || {};
  QUIZ_QUESTIONS = (topic.study && topic.study.quiz) || [];
  FLASHCARDS = (topic.study && topic.study.flashcards) || [];
  CASE_STEPS = (topic.study && topic.study.caseSteps) || [];
  COMP_ORDER = (COMP_GROUPS.length ? COMP_GROUPS.flatMap(g => g.items) : D.complicaciones.map(c => c.nombre));

  const navPills = CATEGORIES.map(c => `<button type="button" class="pill" id="pill-${c.id}" onclick="jumpTo('${c.id}')">${c.label}</button>`).join('');
  const autor = (topic.meta && topic.meta.autor) || 'Dr. Walter Jáuregui';
  const root = document.getElementById('study-root');
  root.innerHTML = `
    <div class="hero">
      <h1>${topic.meta.titulo}</h1>
      <div class="author">${autor}</div>
      ${buildTree()}
    </div>
    <nav class="pillbar">${navPills}</nav>
    ${buscadorHTML()}
    ${buildDefinicion()}
    ${buildDiagnostico()}
    ${buildClasificacion()}
    ${buildComplicaciones()}
    ${buildSeguimiento()}
    ${buildAutoevaluacion()}
    ${buildBibliografia()}
  `;
  centrarArbol(root.querySelector('.tree-scroll'));
  initScrollspy();

  // overlay: click fuera cierra
  const overlay = document.getElementById('overlay');
  overlay.onclick = e => { if (e.target.id === 'overlay') closeModal(); };
}

/* ---------------- Lightbox de imágenes ---------------- */
// Cualquier <img> dentro de una figura didáctica (.modal-figure) o de un estigma (.stigma-embed)
// se puede ampliar a pantalla completa con un clic — útil sobre todo para las infografías
// grandes (focos de auscultación, regiones abdominales, etc.) que se ven pequeñas dentro del
// modal. #img-lightbox es un overlay propio (index.html), separado de #overlay/#modal, con
// z-index mayor para quedar por encima del modal de contenido que sigue abierto detrás.
function openImgLightbox(src, alt) {
  const lb = document.getElementById('img-lightbox');
  if (!lb) return;
  document.getElementById('img-lightbox-img').src = src;
  document.getElementById('img-lightbox-img').alt = alt || '';
  lb.classList.add('active');
}
function closeImgLightbox() {
  const lb = document.getElementById('img-lightbox');
  if (!lb) return;
  lb.classList.remove('active');
  document.getElementById('img-lightbox-img').src = '';
}

/* ---------------- Handlers globales (para onclick inline) ---------------- */
Object.assign(window, {
  jumpTo, jumpToEscala, highlightBib, openModal, closeModal,
  openQuiz, startQuiz, resumeQuiz, selectQuizOption, confirmQuizAnswer, answerQuiz, nextQuiz, nextCascadeStep,
  openFlashcards, lockedFlashcardsNotice, flipFlashcard, rateFlashcard,
  openCase, selectCaseOption, confirmCaseAnswer, answerCase, nextCase,
  openStigma, runSearch, clearSearch, rmPrepararBuscador: prepararBuscador,
  openImgLightbox, closeImgLightbox, openEscalaExpand
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const lb = document.getElementById('img-lightbox');
  if (lb && lb.classList.contains('active')) closeImgLightbox();
  else closeModal();
});
// Trampa de foco de las capas modales: mientras una esta activa, el tabulador no se escapa a la
// pagina de detras. Importa sobre todo en la puerta de acceso, que es un modal del que no se
// puede salir. Se salta si el cajon de notas esta abierto, porque entonces el foco le pertenece
// a el.
//
// CAPAS_MODALES va en orden de apilamiento, de abajo arriba, y manda la ULTIMA activa. Son tres
// overlays distintos, no uno: los terminos y condiciones viven en #terms-overlay por encima del
// login (que sigue activo debajo), y la lupa de imagenes en #img-lightbox por encima de
// cualquier modal de contenido. Mirando solo #overlay, con los terminos abiertos el tabulador
// recorria el formulario de registro que queda tapado detras.
const CAPAS_MODALES = ['overlay', 'terms-overlay', 'img-lightbox'];
const SELECTOR_FOCO = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Las dos decisiones de la trampa, aparte y exportadas para poder probarlas: el fallo que tenian
// no se veia en ninguna metrica, solo tabulando dos veces sobre la pantalla de acceso.
export function capaModalSuperior(capas) {
  for (let i = capas.length - 1; i >= 0; i--) if (capas[i] && capas[i].activa) return capas[i].id;
  return null;
}
// `dentro` dice si el foco esta en la capa de arriba. Que NO lo este es el caso que faltaba: al
// cargar la pagina el foco esta en <body>, que no es ni el primero ni el ultimo del recorrido,
// de modo que el tabulador seguia el orden natural del documento y se iba a la nav de la app,
// detras de la puerta de acceso. Dos pulsaciones bastaban.
export function focoDelTabulador(dentro, esPrimero, esUltimo, esShift) {
  if (!dentro) return esShift ? 'ultimo' : 'primero';
  if (esShift && esPrimero) return 'ultimo';
  if (!esShift && esUltimo) return 'primero';
  return null;
}

document.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  if (document.body.classList.contains('chat-open')) return;
  const idCapa = capaModalSuperior(CAPAS_MODALES.map(id => {
    const el = document.getElementById(id);
    return { id, activa: !!el && el.classList.contains('active') };
  }));
  if (!idCapa) return;
  const capa = document.getElementById(idCapa);
  const foco = [...capa.querySelectorAll(SELECTOR_FOCO)].filter(el => el.offsetParent !== null);
  if (!foco.length) return;
  const primero = foco[0], ultimo = foco[foco.length - 1];
  const destino = focoDelTabulador(
    capa.contains(document.activeElement),
    document.activeElement === primero,
    document.activeElement === ultimo,
    e.shiftKey
  );
  if (!destino) return;
  e.preventDefault();
  (destino === 'primero' ? primero : ultimo).focus();
});
document.addEventListener('click', e => {
  if (!e.target.closest('.searchbar')) {
    document.querySelectorAll('.search-results').forEach(box => box.classList.remove('active'));
  }
  const img = e.target.closest('.modal-figure img, .stigma-embed img');
  if (img) openImgLightbox(img.currentSrc || img.src, img.alt);
});
