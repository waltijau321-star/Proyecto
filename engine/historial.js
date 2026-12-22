// engine/historial.js
// El boton "atras" del telefono dentro de la app: cierra la ventana abierta o vuelve a la vista
// anterior, en vez de sacar al residente de la app.
//
// Cada entrada del historial guarda { rm, idx, sec, tema, modal, y }. Dos reglas:
//   - Abrir una ventana agrega UNA entrada. Si se cierra con la ✕ esa entrada queda sobrante y no
//     se borra con back(), que es asincrono y chocaria con la navegacion siguiente: la reutiliza
//     lo proximo que se abra.
//   - Al retroceder desde una sobrante se cae en la misma vista, sin cambio visible. Se retrocede
//     una vez mas, para que ninguna pulsacion parezca muerta.
export function crearHistorial({ historia, mostrar, hayModal, cerrarModal, leerY = () => 0 }) {
  let actual = null;
  const mismaVista = (a, b) => !!a && !!b && a.sec === b.sec && (a.tema || null) === (b.tema || null);
  const guardarY = () => { actual = { ...actual, y: leerY() }; historia.replaceState(actual, ''); };

  return {
    iniciar(vista) {
      actual = { rm: true, idx: 0, y: 0, modal: false, sec: vista.sec, tema: vista.tema || null };
      historia.replaceState(actual, '');
    },
    navegar(vista) {
      if (!actual || mismaVista(actual, vista)) return;
      const nueva = { rm: true, y: 0, modal: false, sec: vista.sec, tema: vista.tema || null };
      if (actual.modal) {
        actual = { ...nueva, idx: actual.idx };
        historia.replaceState(actual, '');
        return;
      }
      guardarY();
      actual = { ...nueva, idx: actual.idx + 1 };
      historia.pushState(actual, '');
    },
    alAbrirModal() {
      if (!actual || actual.modal) return;
      guardarY();
      actual = { ...actual, idx: actual.idx + 1, modal: true };
      historia.pushState(actual, '');
    },
    alVolver(estado) {
      if (!actual || !estado || !estado.rm) return;
      const previa = actual;
      const atras = estado.idx < previa.idx;
      actual = estado;
      if (hayModal()) {
        cerrarModal();
        if (previa.modal && atras) return;
      }
      if (mismaVista(previa, estado)) { if (atras && previa.modal) historia.back(); return; }
      mostrar(estado);
    }
  };
}
