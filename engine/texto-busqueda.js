// engine/texto-busqueda.js
// Como se parte un texto en palabras para buscar. Lo comparten el buscador global
// (study-view.js) y el filtro de Calculadoras (calculators.js), para que los dos entiendan igual
// las tildes y los subindices.

// NFKD y no NFD: separa la tilde y ademas convierte los subindices en cifras, de modo que
// "cha2ds2" encuentra "CHA₂DS₂-VA".
export function palabras(s) {
  return (s || '').normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

// Cada palabra buscada tiene que ser el INICIO de alguna del texto, en cualquier orden.
export function contieneTodas(texto, consulta) {
  const lista = palabras(texto);
  return palabras(consulta).every(p => lista.some(w => w.startsWith(p)));
}
