// engine/herramientas.js
// "Tus herramientas" de Inicio: la lista de atajos que cada residente fija (calculadoras, escalas
// y notas de VPO, protocolos, Pediatría) y el conteo de cuántas veces abre cada herramienta, que
// es de donde salen las sugerencias. Aquí está solo el dato y la lógica pura; lo que se pinta vive
// en engine/herramientas-vista.js, y cómo se ABRE cada herramienta lo sabe app.js, que es quien
// conoce el registro de temas, VPO, los protocolos y Pediatría.
//
// Cada herramienta se nombra con una referencia de texto (`ref`) que se puede guardar:
//   goteo                       la calculadora de velocidad de infusión
//   calc:general:<key>          una calculadora general (engine/general-calc.js)
//   calc:vpo:<key>              una escala de VPO, o su nota combinada con <key> = notacombinada
//   calc:<temaId>:<key>         una calculadora de un tema, o la nota combinada del tema
//   vpo:farmaco:<id> | vpo:estudio:<id> | vpo:tab:ruta | vpo:tab:nota
//   proto:<id>                  un protocolo
//   pedia:farmaco:<id> | pedia:cuadro:<id>
// Con la referencia se guarda tambien el titulo y de donde es, porque Inicio pinta los atajos sin
// cargar ningun tema (es la regla de Inicio): el titulo de una calculadora vive en el modulo de su
// tema, y leerlo obligaria a cargarlo.

import { syncGet, syncSet } from './cloud-sync.js';

export const LISTA_KEY = 'rm:herramientas';
export const USO_KEY = 'rm:herramientas-uso';
export const DESCARTADAS_KEY = 'rm:herramientas-descartadas';

export const MAX_HERRAMIENTAS = 6;
// Una herramienta que no esta fijada se sugiere cuando se abrio al menos SUGERIR_MINIMO veces en
// los ultimos SUGERIR_DIAS dias. Una sola vez no dice nada (pudo ser curiosidad); tres en dos
// semanas ya es un habito.
export const SUGERIR_MINIMO = 3;
export const SUGERIR_DIAS = 14;
const DIA_MS = 86400000;
// Cuantas aperturas recientes se guardan por herramienta. Con el minimo en 3 bastaria con 3; se
// guardan algunas mas para que el aviso pueda decir "la abriste 7 veces".
const RECIENTES_MAX = 20;

// Lo que ve quien nunca ha tocado la lista. Son las dos herramientas que el autor ve usar mas en
// el pase: la de goteo y la nota combinada de VPO. El titulo de la nota tiene que coincidir con
// el de protocols/vpo-calc.js (tests.js lo comprueba), porque aqui no se carga ese modulo.
export const POR_DEFECTO = [
  { ref: 'goteo', titulo: 'Velocidad de infusión', tipo: 'Dosificación', ambito: '' },
  { ref: 'calc:vpo:notacombinada', titulo: 'Nota combinada VPO', tipo: 'VPO', ambito: '' }
];

// El tema 'valoracion-preoperatoria' reexporta las escalas de VPO para que salgan en la seccion
// Calc. Es la misma escala con dos puertas, asi que se cuenta y se fija con un solo nombre, el de
// VPO, que es donde su resultado entra en la nota del paciente. Mismo criterio que el buscador
// global, que tampoco indexa esas escalas dos veces.
const TEMA_VPO = 'valoracion-preoperatoria';
export function normalizarRef(ref) {
  const r = String(ref || '').trim();
  const pref = `calc:${TEMA_VPO}:`;
  return r.startsWith(pref) ? 'calc:vpo:' + r.slice(pref.length) : r;
}

// Desarma una referencia. Devuelve null si no tiene ninguna de las formas conocidas: lo que no se
// entiende no se intenta abrir.
export function parseRef(ref) {
  const r = normalizarRef(ref);
  if (r === 'goteo') return { clase: 'goteo' };
  let m = r.match(/^calc:([a-z0-9-]+):([A-Za-z0-9_-]+)$/);
  if (m) return { clase: 'calc', ctx: m[1], key: m[2] };
  m = r.match(/^vpo:(farmaco|estudio|tab):([A-Za-z0-9_-]+)$/);
  if (m) return { clase: 'vpo', que: m[1], id: m[2] };
  m = r.match(/^proto:([A-Za-z0-9_-]+)$/);
  if (m) return { clase: 'proto', id: m[1] };
  m = r.match(/^pedia:(farmaco|cuadro):([A-Za-z0-9_-]+)$/);
  if (m) return { clase: 'pedia', que: m[1], id: m[2] };
  return null;
}

// Los titulos llegan del contenido, que a veces trae HTML ('&gt;48 h', <sub>). Lo que se guarda en
// el documento del usuario y lo que se pinta en un atajo es texto plano, y se escapa al pintarlo.
export function textoPlano(s) {
  const sinEtiquetas = String(s == null ? '' : s).replace(/<[^>]*>/g, '');
  if (typeof document === 'undefined') return sinEtiquetas.replace(/\s+/g, ' ').trim();
  const t = document.createElement('textarea');
  t.innerHTML = sinEtiquetas;
  return t.value.replace(/\s+/g, ' ').trim();
}

// La ficha de una calculadora, igual la pida el motor al abrirla (para contarla) que app.js al
// armar el catalogo (para ofrecerla): si cada lado la armara a su manera, la herramienta
// sugerida y la del buscador podrian llevar nombres distintos para la misma cosa.
// `ctx` es el id del tema, 'vpo' o 'general'; `ctxTitulo`, el titulo del tema.
export function infoDeCalculadora(ctx, ctxTitulo, key, titulo) {
  const ref = normalizarRef(`calc:${ctx}:${key}`);
  const esVpo = ref.startsWith('calc:vpo:');
  return {
    ref, titulo: textoPlano(titulo),
    tipo: esVpo ? 'VPO' : 'Calculadora',
    ambito: esVpo ? '' : ctx === 'general' ? 'General' : textoPlano(ctxTitulo || '')
  };
}

// Lo mismo para cualquier otra herramienta: el tipo y el ambito salen de la clase de referencia,
// asi que quien la cuenta y quien la ofrece no pueden etiquetarla distinto.
const ETIQUETAS = {
  goteo: ['Dosificación', ''],
  'vpo:farmaco': ['VPO', 'Fármacos'],
  'vpo:estudio': ['VPO', 'Estudios'],
  'vpo:tab': ['VPO', ''],
  proto: ['Protocolo', ''],
  'pedia:farmaco': ['Pediatría', 'Fármacos'],
  'pedia:cuadro': ['Pediatría', 'Cuadros']
};
export function infoHerramienta(ref, titulo) {
  const p = parseRef(ref);
  if (!p) return null;
  if (p.clase === 'calc') return infoDeCalculadora(p.ctx, '', p.key, titulo);
  const [tipo, ambito] = ETIQUETAS[p.que ? `${p.clase}:${p.que}` : p.clase] || ['', ''];
  return { ref: normalizarRef(ref), titulo: textoPlano(titulo), tipo, ambito };
}

// "Calculadora · Cirrosis hepática": la etiqueta pequena que va encima del nombre.
export function etiquetaHerramienta(h) {
  return [h && h.tipo, h && h.ambito].filter(Boolean).join(' · ');
}

function limpia(h) {
  return {
    ref: normalizarRef(h.ref),
    titulo: textoPlano(h.titulo),
    tipo: textoPlano(h.tipo || ''),
    ambito: textoPlano(h.ambito || '')
  };
}

/* ---------------- La lista fijada ---------------- */

// Sin lista guardada (null) salen las de POR_DEFECTO. Una lista vacia guardada es una decision
// del residente (las quito todas) y se respeta: no vuelven a aparecer solas.
export function listaDesdeGuardado(v) {
  if (!Array.isArray(v)) return POR_DEFECTO.map(h => ({ ...h }));
  const vistas = new Set();
  return v
    .filter(h => h && typeof h.ref === 'string' && parseRef(h.ref) && typeof h.titulo === 'string')
    .map(limpia)
    // Un titulo que solo era HTML se queda vacio al limpiarlo, y un atajo sin nombre no sirve.
    .filter(h => h.titulo && !vistas.has(h.ref) && vistas.add(h.ref))
    .slice(0, MAX_HERRAMIENTAS);
}
export function leerLista() { return listaDesdeGuardado(syncGet(LISTA_KEY, null)); }
export function guardarLista(lista) { syncSet(LISTA_KEY, lista.map(limpia)); }

// Puras: devuelven una lista nueva y no tocan el almacenamiento.
export function agregarALista(lista, h) {
  const nueva = limpia(h);
  if (!parseRef(nueva.ref) || !nueva.titulo) return { lista, motivo: 'invalida' };
  if (lista.some(x => x.ref === nueva.ref)) return { lista, motivo: 'repetida' };
  if (lista.length >= MAX_HERRAMIENTAS) return { lista, motivo: 'llena' };
  return { lista: [...lista, nueva], motivo: null };
}
export function quitarDeLista(lista, indice) {
  return lista.filter((_, i) => i !== indice);
}
export function moverEnLista(lista, indice, delta) {
  const destino = indice + delta;
  if (indice < 0 || indice >= lista.length || destino < 0 || destino >= lista.length) return lista;
  const nueva = [...lista];
  [nueva[indice], nueva[destino]] = [nueva[destino], nueva[indice]];
  return nueva;
}

/* ---------------- El conteo de uso ---------------- */
// Un registro por herramienta: { n, t, recientes, titulo, tipo, ambito }. `n` es el total
// historico; `recientes` son las ultimas aperturas, de las que sale la sugerencia; `t` es la mas
// reciente, y es lo que usa la fusion entre dispositivos ('mapa-reciente' en cloud-sync.js):
// gana el registro de quien uso esa herramienta por ultima vez.

export function sumarUso(uso, info, ahora = Date.now()) {
  const h = limpia(info || {});
  if (!parseRef(h.ref) || !h.titulo) return uso || {};
  const previo = (uso && uso[h.ref]) || {};
  const recientes = [...(Array.isArray(previo.recientes) ? previo.recientes : []), ahora]
    .filter(t => typeof t === 'number' && t > ahora - SUGERIR_DIAS * DIA_MS)
    .slice(-RECIENTES_MAX);
  return {
    ...(uso || {}),
    [h.ref]: { n: (previo.n || 0) + 1, t: ahora, recientes, titulo: h.titulo, tipo: h.tipo, ambito: h.ambito }
  };
}
export function leerUso() {
  const v = syncGet(USO_KEY, {});
  return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
}
// La llaman los modulos que abren herramientas (calculadoras, goteo, protocolos, VPO, Pediatria).
// Nunca debe impedir que la herramienta se abra, asi que no deja escapar ningun error.
export function registrarUso(info) {
  try { syncSet(USO_KEY, sumarUso(leerUso(), info)); } catch (e) { /* el conteo es secundario */ }
}
// Atajo para lo que no es calculadora: registrarUsoDe('proto:sepsis-1h', p.title).
export function registrarUsoDe(ref, titulo) {
  const info = infoHerramienta(ref, titulo);
  if (info) registrarUso(info);
}

export function leerDescartadas() {
  const v = syncGet(DESCARTADAS_KEY, {});
  return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
}
export function descartarSugerencia(ref) {
  syncSet(DESCARTADAS_KEY, { ...leerDescartadas(), [normalizarRef(ref)]: true });
}

// La herramienta que conviene proponer, o null. Solo una a la vez, y solo si cabe: con la lista
// llena, proponer otra obligaria a decidir cual sale, y eso no se resuelve con un boton.
// `disponible(ref)` deja fuera lo que esta persona no puede abrir (Pediatria sin la seccion).
export function sugerencia(lista, uso, descartadas = {}, ahora = Date.now(), disponible = () => true) {
  if (!Array.isArray(lista) || lista.length >= MAX_HERRAMIENTAS) return null;
  const fijadas = new Set(lista.map(h => h.ref));
  const desde = ahora - SUGERIR_DIAS * DIA_MS;
  let mejor = null;
  Object.entries(uso || {}).forEach(([ref, u]) => {
    if (!u || !u.titulo || fijadas.has(ref) || (descartadas && descartadas[ref])) return;
    if (!parseRef(ref) || !disponible(ref)) return;
    const n = (Array.isArray(u.recientes) ? u.recientes : []).filter(t => t > desde && t <= ahora).length;
    if (n < SUGERIR_MINIMO) return;
    if (!mejor || n > mejor.n || (n === mejor.n && (u.t || 0) > mejor.t)) {
      mejor = { ref, n, t: u.t || 0, titulo: u.titulo, tipo: u.tipo || '', ambito: u.ambito || '' };
    }
  });
  return mejor;
}

/* ---------------- Busqueda en el catalogo ---------------- */
// Sin acentos y con los subindices en cifras normales: "cha2ds2" encuentra CHA₂DS₂-VASc.
export function normalizarBusqueda(s) {
  return String(s || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
// Cada palabra de la consulta tiene que aparecer en el titulo, el tipo o el ambito.
export function filtrarCatalogo(catalogo, consulta) {
  const palabras = normalizarBusqueda(consulta).split(/\s+/).filter(Boolean);
  if (!palabras.length) return catalogo.filter(h => h.basica);
  return catalogo.filter(h => {
    const pajar = normalizarBusqueda(`${h.titulo} ${h.tipo} ${h.ambito}`);
    return palabras.every(p => pajar.includes(p));
  });
}
