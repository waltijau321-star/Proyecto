// engine/herramientas-vista.js
// El bloque "Tus herramientas" de Inicio: los atajos fijados, el modo de edicion (quitar y
// mover), el buscador para agregar y la sugerencia de la herramienta que mas se usa sin estar
// fijada. El dato y la logica pura viven en engine/herramientas.js; como se abre cada referencia y
// que herramientas existen lo pone app.js, en los `servicios` que recibe montarHerramientas:
//   abrir(ref) -> Promise<boolean>   catalogo() -> Promise<[{ref,titulo,tipo,ambito,basica}]>
//   disponible(ref) -> boolean
// Pintar los atajos no carga ningun tema (la regla de Inicio): cada atajo guarda su titulo. El
// catalogo si los carga todos, por eso se pide solo al pulsar "Agregar herramienta".

import {
  leerLista, guardarLista, agregarALista, quitarDeLista, moverEnLista, leerUso, leerDescartadas,
  descartarSugerencia, sugerencia, filtrarCatalogo, etiquetaHerramienta, parseRef, MAX_HERRAMIENTAS
} from './herramientas.js';
import { escHtml } from './texto-seguro.js';
import { openModalShell } from './calculators.js';

const ACENTO = '#2f6f5e';
// Con la caja de busqueda escrita se muestran como mucho estas; el resto se pide afinando.
const LIMITE_RESULTADOS = 40;

let ROOT = null;
let SERV = {};
let EDITANDO = false;
let CATALOGO = [];
let FILTRADOS = [];

const disponible = ref => (typeof SERV.disponible === 'function' ? SERV.disponible(ref) : true);

export function montarHerramientas(root, servicios) {
  ROOT = root;
  SERV = servicios || {};
  EDITANDO = false;
  pintar();
}

/* ---------------- El bloque ---------------- */

function atajoHTML(h, i, n) {
  const titulo = escHtml(h.titulo);
  const etiqueta = escHtml(etiquetaHerramienta(h));
  if (!EDITANDO) {
    // Sin aria-label, el lector junta las dos lineas en una palabra ("DosificaciónVelocidad...").
    return `<button type="button" class="ht-tile" onclick="rmHerrAbrir(${i})" aria-label="${titulo}${etiqueta ? ', ' + etiqueta : ''}">
      <span class="ht-tag">${etiqueta}</span><span class="ht-nombre">${titulo}</span>
    </button>`;
  }
  return `<div class="ht-tile ht-editando">
    <span class="ht-tag">${etiqueta}</span><span class="ht-nombre">${titulo}</span>
    <span class="ht-ctl">
      ${i > 0 ? `<button type="button" data-ctl="antes-${i}" onclick="rmHerrMover(${i},-1)" aria-label="Mover ${titulo} antes" title="Mover antes">←</button>` : ''}
      ${i < n - 1 ? `<button type="button" data-ctl="despues-${i}" onclick="rmHerrMover(${i},1)" aria-label="Mover ${titulo} después" title="Mover después">→</button>` : ''}
      <button type="button" data-ctl="quitar-${i}" onclick="rmHerrQuitar(${i})" aria-label="Quitar ${titulo}" title="Quitar">✕</button>
    </span>
  </div>`;
}

function sugerenciaHTML(s) {
  return `<div class="ht-sug">
    <span>Abriste <strong>${escHtml(s.titulo)}</strong> ${s.n} veces en las últimas dos semanas.</span>
    <span class="ht-sug-botones">
      <button type="button" class="ht-btn ht-btn-fuerte" onclick="rmHerrSugAgregar()">Agregarla</button>
      <button type="button" class="ht-btn" onclick="rmHerrSugNo()">No, gracias</button>
    </span>
  </div>`;
}

// `foco`: selectores a probar en orden despues de repintar, para que quien usa el teclado no
// pierda su sitio cuando el boton que pulso se vuelve a crear.
function pintar(foco = []) {
  if (!ROOT) return;
  const lista = leerLista();
  const sug = EDITANDO ? null : sugerencia(lista, leerUso(), leerDescartadas(), Date.now(), disponible);
  const cabe = lista.length < MAX_HERRAMIENTAS;
  ROOT.innerHTML = `
    <div class="ht-head">
      <h3 class="home-study-col-title">Tus herramientas <button class="home-help-btn" onclick="rmOpenHelp('herramientas')" aria-label="Cómo funcionan tus herramientas" title="Cómo funciona">?</button></h3>
      <button type="button" class="ht-btn ht-editar" onclick="rmHerrEditar()">${EDITANDO ? 'Listo' : 'Editar'}</button>
    </div>
    <div class="ht-grid">
      ${lista.map((h, i) => atajoHTML(h, i, lista.length)).join('')}
      ${cabe ? `<button type="button" class="ht-tile ht-agregar" onclick="rmHerrAgregarAbrir()"><span aria-hidden="true">+</span> Agregar herramienta</button>` : ''}
    </div>
    ${!lista.length ? '<p class="ht-nota">Quitaste todas. Agrega las que uses seguido para tenerlas a un toque.</p>' : ''}
    ${EDITANDO && !cabe ? `<p class="ht-nota">Caben ${MAX_HERRAMIENTAS}. Quita una para agregar otra.</p>` : ''}
    ${sug ? sugerenciaHTML(sug) : ''}`;
  for (const sel of foco) {
    const el = ROOT.querySelector(sel);
    if (el) { el.focus(); break; }
  }
}

/* ---------------- Abrir un atajo ---------------- */

async function abrirAtajo(i) {
  const h = leerLista()[i];
  if (!h) return;
  let abierta = false;
  try { abierta = await SERV.abrir(h.ref); } catch (e) { console.error('Tus herramientas: no se pudo abrir', h.ref, e); }
  if (!abierta) avisoNoDisponible(h);
}

function avisoNoDisponible(h) {
  const p = parseRef(h.ref);
  const porque = p && p.clase === 'pedia' && !disponible(h.ref)
    ? 'Es de Pediatría, y esa sección no está activa en tu cuenta. Puedes activarla en Mi cuenta.'
    : 'Ya no está en la app con ese nombre: puede que haya cambiado de nombre o de lugar. Búscala de nuevo con "Agregar herramienta".';
  openModalShell(ACENTO, `
    <button class="modal-close" onclick="closeModal()" aria-label="Cerrar">✕</button>
    <span class="modal-tag" style="color:${ACENTO};">Tus herramientas</span>
    <h2>${escHtml(h.titulo)}</h2>
    <p class="fbody" style="color:var(--ink-dim);">${porque}</p>
    <button type="button" class="ht-btn ht-btn-fuerte" onclick="rmHerrQuitarRef('${escHtml(h.ref)}')">Quitar de tus herramientas</button>`);
}

/* ---------------- Edicion ---------------- */

function alternarEdicion() {
  EDITANDO = !EDITANDO;
  pintar(['.ht-editar']);
}

function mover(i, delta) {
  const lista = leerLista();
  guardarLista(moverEnLista(lista, i, delta));
  const j = i + delta;
  const lado = delta < 0 ? 'antes' : 'despues';
  const otro = delta < 0 ? 'despues' : 'antes';
  pintar([`[data-ctl="${lado}-${j}"]`, `[data-ctl="${otro}-${j}"]`, `[data-ctl="quitar-${j}"]`]);
}

function quitar(i) {
  const lista = quitarDeLista(leerLista(), i);
  guardarLista(lista);
  const j = Math.min(i, lista.length - 1);
  pintar([`[data-ctl="quitar-${j}"]`, '.ht-agregar', '.ht-editar']);
}

function quitarPorRef(ref) {
  const lista = leerLista();
  const i = lista.findIndex(h => h.ref === ref);
  if (i >= 0) guardarLista(quitarDeLista(lista, i));
  if (typeof window.closeModal === 'function') window.closeModal();
  pintar(['.ht-tile', '.ht-editar']);
}

/* ---------------- Sugerencia ---------------- */

function sugerenciaActual() {
  return sugerencia(leerLista(), leerUso(), leerDescartadas(), Date.now(), disponible);
}
function aceptarSugerencia() {
  const s = sugerenciaActual();
  if (!s) return pintar();
  const { lista } = agregarALista(leerLista(), s);
  guardarLista(lista);
  pintar([`.ht-tile:nth-child(${lista.length})`, '.ht-editar']);
}
function rechazarSugerencia() {
  const s = sugerenciaActual();
  if (s) descartarSugerencia(s.ref);
  pintar(['.ht-editar']);
}

/* ---------------- Agregar: el buscador ---------------- */

async function abrirAgregar() {
  openModalShell(ACENTO, `
    <button class="modal-close" onclick="closeModal()" aria-label="Cerrar">✕</button>
    <span class="modal-tag" style="color:${ACENTO};">Tus herramientas</span>
    <h2>Agregar herramienta</h2>
    <input type="search" id="ht-buscar" class="ht-buscar" placeholder="Calculadora, escala, protocolo o fármaco" aria-label="Buscar una herramienta" autocomplete="off" oninput="rmHerrBuscar()">
    <p id="ht-estado" class="ht-nota ht-estado" role="status"></p>
    <div id="ht-resultados"><p class="ht-nota">Preparando la lista…</p></div>`);
  // El vigilante de foco de app.js lleva el foco al modal en cuanto se abre; el campo de busqueda
  // se enfoca despues, en el cuadro siguiente, para quedarse con el.
  requestAnimationFrame(() => { const el = document.getElementById('ht-buscar'); if (el) el.focus(); });
  repintarAlCerrar();
  try {
    CATALOGO = (await SERV.catalogo()).filter(h => disponible(h.ref));
  } catch (e) {
    console.error('Tus herramientas: no se pudo armar la lista', e);
    const caja = document.getElementById('ht-resultados');
    if (caja) caja.innerHTML = '<p class="ht-nota">No se pudo cargar la lista. Cierra y vuelve a intentarlo.</p>';
    return;
  }
  pintarResultados();
}

// Mientras el buscador esta abierto, el bloque de Inicio no se repinta (esta tapado, y repintarlo
// dejaria sin su sitio el foco que el vigilante de app.js devuelve al cerrar). Se repinta al
// cerrar, con el foco en el boton de agregar o, si la lista se lleno, en el ultimo atajo.
function repintarAlCerrar() {
  const ov = document.getElementById('overlay');
  if (!ov) return;
  const obs = new MutationObserver(() => {
    if (ov.classList.contains('active')) return;
    obs.disconnect();
    pintar(['.ht-agregar', '.ht-tile:last-of-type', '.ht-editar']);
  });
  obs.observe(ov, { attributes: true, attributeFilter: ['class'] });
}

function pintarResultados() {
  const caja = document.getElementById('ht-resultados');
  const input = document.getElementById('ht-buscar');
  if (!caja) return;
  const consulta = input ? input.value : '';
  const lista = leerLista();
  const fijadas = new Set(lista.map(h => h.ref));
  const cabe = lista.length < MAX_HERRAMIENTAS;
  const todos = filtrarCatalogo(CATALOGO, consulta);
  FILTRADOS = todos.slice(0, LIMITE_RESULTADOS);
  const fila = (h, i) => `<li class="ht-res">
      <span class="ht-res-texto"><span class="ht-res-nombre">${escHtml(h.titulo)}</span><span class="ht-res-donde">${escHtml(etiquetaHerramienta(h))}</span></span>
      ${fijadas.has(h.ref) ? '<span class="ht-ya">Ya está</span>'
        : cabe ? `<button type="button" class="ht-btn" onclick="rmHerrAgregar(${i})" aria-label="Agregar ${escHtml(h.titulo)}">Agregar</button>` : ''}
    </li>`;
  caja.innerHTML = `
    ${consulta.trim() ? '' : `<p class="ht-nota">Escribe para buscar entre las ${CATALOGO.length} herramientas de la app, incluidas las calculadoras de cada tema. Estas son las de uso general:</p>`}
    ${cabe ? '' : `<p class="ht-nota ht-aviso">Ya tienes ${MAX_HERRAMIENTAS}. Quita una con Editar para agregar otra.</p>`}
    ${FILTRADOS.length ? `<ul class="ht-res-lista">${FILTRADOS.map(fila).join('')}</ul>`
      : `<p class="ht-nota">Ninguna herramienta coincide con "${escHtml(consulta.trim())}".</p>`}
    ${todos.length > LIMITE_RESULTADOS ? `<p class="ht-nota">Hay ${todos.length - LIMITE_RESULTADOS} más: escribe algo más preciso.</p>` : ''}`;
}

function agregarDesdeBuscador(i) {
  const h = FILTRADOS[i];
  if (!h) return;
  const { lista, motivo } = agregarALista(leerLista(), h);
  const estado = document.getElementById('ht-estado');
  if (!motivo) {
    guardarLista(lista);
    if (estado) estado.textContent = `Agregaste ${h.titulo}.`;
  } else if (estado) {
    estado.textContent = motivo === 'llena' ? `Ya tienes ${MAX_HERRAMIENTAS}. Quita una para agregar otra.` : `${h.titulo} ya está en tus herramientas.`;
  }
  pintarResultados();
  // El boton pulsado se acaba de volver "Ya está": el foco vuelve a la busqueda.
  const input = document.getElementById('ht-buscar');
  if (input) input.focus();
}

window.rmHerrAbrir = abrirAtajo;
window.rmHerrEditar = alternarEdicion;
window.rmHerrMover = mover;
window.rmHerrQuitar = quitar;
window.rmHerrQuitarRef = quitarPorRef;
window.rmHerrSugAgregar = aceptarSugerencia;
window.rmHerrSugNo = rechazarSugerencia;
window.rmHerrAgregarAbrir = abrirAgregar;
window.rmHerrBuscar = pintarResultados;
window.rmHerrAgregar = agregarDesdeBuscador;
