// engine/aviso-guardado.js
// Aviso de que el avance no está llegando a la nube. Lo enciende y lo apaga cloud-sync.js.
// Hasta diciembre de 2026 una escritura rechazada se reintentaba en silencio, y el residente solo
// se enteraba al cambiar de teléfono, cuando ya no había nada que recuperar.

let cerrado = false; // quien lo oculta no lo vuelve a ver por el mismo fallo, solo por uno nuevo

export function quitarAvisoGuardado() {
  cerrado = false;
  const el = document.getElementById('aviso-guardado');
  if (el) el.remove();
}

export function mostrarAvisoGuardado(reintentar) {
  if (cerrado || document.getElementById('aviso-guardado')) return;
  const el = document.createElement('div');
  el.id = 'aviso-guardado';
  el.className = 'aviso-guardado';
  el.setAttribute('role', 'alert');
  el.innerHTML = `
    <p><strong>Tu avance no se está guardando en la nube.</strong> Sigue guardado en este dispositivo. No cierres sesión ni borres los datos del navegador hasta que se resuelva.</p>
    <div class="aviso-guardado-botones">
      <button type="button" data-a="reintentar">Reintentar</button>
      <button type="button" data-a="cerrar">Ocultar</button>
    </div>`;
  const boton = el.querySelector('[data-a="reintentar"]');
  boton.addEventListener('click', async () => {
    boton.disabled = true;
    boton.textContent = 'Reintentando…';
    // Con tope: sin respuesta del servidor la promesa no termina y el botón quedaría trabado.
    await Promise.race([reintentar(), new Promise(r => setTimeout(r, 8000))]);
    boton.disabled = false;
    boton.textContent = 'Reintentar';
  });
  el.querySelector('[data-a="cerrar"]').addEventListener('click', () => { cerrado = true; el.remove(); });
  document.body.appendChild(el);
}
