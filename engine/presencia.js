// engine/presencia.js
// Última vez que cada persona usó la app, dónde estaba y si sigue en línea. Lo ve solo el
// administrador, en la lista de usuarios (engine/admin.js), y los términos lo dicen.
//
// Se guarda en users/{uid}.presencia = { visto, activo, sec, tema }, FUERA de syncSet a propósito:
// no es progreso que haya que fusionar entre dispositivos, sino un dato que siempre pisa al
// anterior, y su hora la pone el servidor, porque el reloj de un teléfono puede estar mal.
import { guardarPresencia } from './cloud-sync.js';

const LATIDO_MS = 2 * 60 * 1000;
const PAUSA_MS = 10 * 1000; // entre escrituras: quien recorre diez temas seguidos no escribe diez veces
// Dos latidos y medio: uno perdido por mala señal no apaga a quien sigue ahí.
export const VENTANA_EN_LINEA_MS = 5 * 60 * 1000;

let lugar = null;
let ultimo = 0;
let espera = null;

function escribir(activo) {
  if (!lugar) return;
  if (espera) { clearTimeout(espera); espera = null; }
  ultimo = Date.now();
  guardarPresencia({ ...lugar, activo });
}

export function registrarLugar(sec, tema) {
  const nuevo = { sec, tema: tema || null };
  if (lugar && lugar.sec === nuevo.sec && lugar.tema === nuevo.tema) return;
  lugar = nuevo;
  const falta = PAUSA_MS - (Date.now() - ultimo);
  if (falta <= 0) escribir(true);
  else if (!espera) espera = setTimeout(() => { espera = null; escribir(!document.hidden); }, falta);
}

setInterval(() => { if (!document.hidden) escribir(true); }, LATIDO_MS);
document.addEventListener('visibilitychange', () => escribir(!document.hidden));

/* ---------- Lectura, para el panel de administración (funciones puras) ---------- */
export function millis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  return typeof ts === 'number' ? ts : 0;
}

// Quien no ha abierto la app desde que existe este registro no tiene `presencia`; su última
// actividad conocida es la de los contadores de uso o la de la última sincronización.
export function leerPresencia(u, ahora) {
  const p = u.presencia || {};
  const visto = millis(p.visto);
  const cuando = visto || Math.max(millis((u['rm:usage-stats'] || {}).lastActive), millis(u.updatedAt));
  return {
    enLinea: !!(p.activo && visto && ahora - visto < VENTANA_EN_LINEA_MS),
    cuando,
    sec: p.sec || null,
    tema: p.tema || null
  };
}

export function haceCuanto(cuando, ahora) {
  if (!cuando) return 'Sin registro';
  const min = Math.floor(Math.max(0, ahora - cuando) / 60000);
  if (min < 1) return 'Hace un momento';
  if (min < 60) return `Hace ${min} min`;
  const d = new Date(cuando);
  const hora = d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
  const dia = f => new Date(f.getFullYear(), f.getMonth(), f.getDate()).getTime();
  const dias = Math.round((dia(new Date(ahora)) - dia(d)) / 86400000);
  if (dias === 0) return `Hoy, ${hora}`;
  if (dias === 1) return `Ayer, ${hora}`;
  return `${d.toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' })}, ${hora}`;
}
