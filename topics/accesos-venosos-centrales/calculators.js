// topics/accesos-venosos-centrales/calculators.js - dispositivo, sitio, plaquetas, hemocultivos pareados y qué hacer si algo sale mal.
// Números: ver bibliografia[] de content.js.
//   cvcDispositivo: [10] (MAGIC, resumen), [16, 17] y [3]. cvcSitio: [2, 3, 6, 7, 22]. cvcPlaquetas: [11, 12, 13]. cvcTiempo: [14]. cvcProblema: [2, 18, 20].
// Retirar o conservar un catéter infectado ya tiene calculadora: cateterNeutropenico, en infecciones-neutropenico-trasplantado.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));
const revisa = (titulo, d) => ({ titulo, color: C_AMBAR, detalle: [d] });
const red = (x, d = 1) => Number(x.toFixed(d));

export const calculators = [
  {
    key: 'cvcDispositivo',
    title: '¿Qué acceso venoso necesita?',
    accent: '#3d5a73',
    subtitle: 'Antes de colocar un catéter central',
    incompleteMsg: 'Elige qué va a pasar por la vena y anota los días.',
    fields: [
      { name: 'uso', id: 'cvcDiU', label: '¿Qué va a pasar por la vena?', type: 'select', options: ops([['', 'Elegir'], ['simple', 'Líquidos o fármacos que tolera una vena periférica'], ['vaso', 'Vasopresor'], ['irrita', 'Quimioterapia vesicante o fármaco irritante'], ['npt', 'Nutrición parenteral central']]) },
      { name: 'dias', id: 'cvcDiD', label: 'Días que lo va a necesitar', type: 'number', min: 1, max: 365, step: 1, placeholder: 'p. ej. 7' },
      { name: 'crit', id: 'cvcDiC', label: 'Está en estado crítico', type: 'checkbox' },
      { name: 'renal', id: 'cvcDiR', label: 'Está en diálisis o es probable que la necesite', type: 'checkbox' },
      { name: 'dificil', id: 'cvcDiV', label: 'Venas difíciles', type: 'checkbox' }
    ],
    compute: v => {
      const n = num(v.dias);
      if (!v.uso || n == null) return null;
      if (n < 1 || n > 365) return revisa('Revisa los días', 'Se espera un valor entre 1 y 365.');
      const renal = v.renal ? ['Cuidar las venas del brazo: evitar el PICC y la subclavia, y hablar con nefrología.'] : [];
      if (v.uso === 'simple') {
        if (n <= 5) return { tipo: 'periferica', titulo: 'Basta una vena periférica', color: C_VERDE, detalle: [v.dificil ? 'Venas difíciles: colocarla con ultrasonido antes de pensar en un central.' : 'No hace falta catéter central ni PICC.', ...renal] };
        if (n <= 14) return { tipo: 'midline', titulo: 'Vena periférica con ultrasonido o catéter de línea media', color: C_VERDE, detalle: ['De 6 a 14 días se prefieren antes que un PICC.', ...renal] };
        return { tipo: 'largo', titulo: v.renal ? 'Decidir con nefrología' : 'Considerar un PICC', color: C_AZUL, detalle: ['Más de 14 días: valorar un acceso de mayor duración.', 'Revisar si puede pasar a vía oral.', ...renal] };
      }
      if (v.uso === 'vaso') return { tipo: 'vaso', titulo: 'Empezar por vena periférica; decidir el central pronto', color: C_AMBAR, detalle: ['No retrasar el vasopresor por colocar el catéter.', 'Vena grande, en el pliegue del codo o más arriba, y revisarla seguido.', 'Pasar a central si la dosis sube, si va a durar o si la vena no es segura.', ...renal] };
      const central = n <= 14 || v.crit;
      return { tipo: central ? 'cvc' : 'largo', titulo: central ? 'Catéter venoso central' : 'Acceso central de larga duración', color: C_AZUL, detalle: [
        ...(v.uso === 'npt' ? ['Reservar una luz solo para la nutrición.'] : ['Un irritante o vesicante puede dañar la piel si se sale de la vena.']),
        central ? 'En estado crítico y con 14 días o menos, se prefiere el no tunelizado al PICC.' : 'PICC, catéter tunelizado o puerto, según el tratamiento.',
        ...renal] };
    },
    format: r => formatear(r, 'Elegir siempre el menor número de luces. La duración se apoya en el consenso MAGIC de 2015.')
  },
  {
    key: 'cvcSitio',
    title: '¿En qué vena lo coloco?',
    accent: '#3f6b52',
    subtitle: 'Subclavia o axilar, yugular o femoral',
    fields: [
      { name: 'us', id: 'cvcSiU', label: 'Sé puncionar la subclavia o la axilar con ultrasonido', type: 'checkbox' },
      { name: 'dial', id: 'cvcSiD', label: 'Catéter de diálisis, o riñón en riesgo de necesitarla', type: 'checkbox' },
      { name: 'sang', id: 'cvcSiS', label: 'Riesgo alto de sangrado', type: 'checkbox' },
      { name: 'resp', id: 'cvcSiR', label: 'Falla respiratoria grave: no toleraría un neumotórax', type: 'checkbox' },
      { name: 'plano', id: 'cvcSiP', label: 'No tolera estar acostado', type: 'checkbox' },
      { name: 'cuello', id: 'cvcSiC', label: 'Cuello o tórax no disponible: herida, infección o trombosis', type: 'checkbox' }
    ],
    compute: v => {
      const d = [];
      const cierre = ['Revisar la vena con ultrasonido antes de decidir: tamaño, trombo y arteria.'];
      if (v.cuello || v.plano) {
        d.push(v.cuello ? 'Con el cuello o el tórax no disponibles, la femoral es la opción práctica.' : 'La femoral se puede puncionar con la cabecera elevada.');
        d.push('Tiene más infección y trombosis que la subclavia: cambiarla o retirarla en cuanto se pueda.');
        return { sitio: 'femoral', titulo: 'Femoral', color: C_AMBAR, detalle: [...d, ...cierre] };
      }
      if (v.dial) {
        d.push('Evitar la subclavia: puede estrecharse y arruinar una fístula futura.');
        d.push('Para diálisis, la yugular interna derecha es la primera opción.');
        return { sitio: 'yugular', titulo: 'Yugular interna derecha', color: C_VERDE, detalle: [...d, ...cierre] };
      }
      if (v.sang || v.resp) {
        if (v.sang) d.push('Se puede comprimir si sangra; la subclavia no.');
        if (v.resp) d.push('Con falla respiratoria grave, un neumotórax puede ser fatal. La femoral también es válida.');
        return { sitio: 'yugular', titulo: 'Yugular interna derecha', color: C_VERDE, detalle: [...d, ...cierre] };
      }
      if (v.us) return { sitio: 'subclavia', titulo: 'Subclavia o axilar, con ultrasonido', color: C_VERDE, detalle: ['Es la de menos infección y trombosis.', 'Con ultrasonido, el riesgo de neumotórax no fue mayor que en la yugular.', ...cierre] };
      return { sitio: 'yugular', titulo: 'Yugular interna derecha, con ultrasonido', color: C_AZUL, detalle: ['Sin práctica en la subclavia con ultrasonido, es la opción más segura en tus manos.', 'La subclavia tiene menos infección: pedir supervisión para aprenderla.', ...cierre] };
    },
    format: r => formatear(r, 'En una urgencia vital, el mejor sitio es el que se logra más rápido y con seguridad.')
  },
  {
    key: 'cvcPlaquetas',
    title: 'Plaquetas antes del catéter central',
    accent: '#8c2e3a',
    subtitle: '¿Transfundir o seguir?',
    fields: [
      { name: 'plq', id: 'cvcPlQ', label: 'Plaquetas (miles por µL)', type: 'number', min: 0, max: 1500, step: 1, placeholder: 'p. ej. 28' },
      { name: 'sangra', id: 'cvcPlS', label: 'Está sangrando en otro sitio', type: 'checkbox' },
      { name: 'grueso', id: 'cvcPlG', label: 'Catéter grueso, de diálisis o tunelizado', type: 'checkbox' },
      { name: 'urg', id: 'cvcPlU', label: 'Es una urgencia vital', type: 'checkbox' }
    ],
    compute: v => {
      const q = num(v.plq);
      if (q == null) return null;
      if (q < 0 || q > 1500) return revisa('Revisa las plaquetas', 'Van en miles: 28,000 se anota 28.');
      const d = [];
      let r;
      if (q > 50) r = { nivel: 'seguir', titulo: 'Seguir sin transfundir', color: C_VERDE };
      else if (q >= 10) {
        r = { nivel: 'valorar', titulo: 'Transfundir una unidad antes, si no retrasa', color: C_AMBAR };
        d.push('Entre 10,000 y 50,000, sin transfusión hubo más sangrado: 11.9 contra 4.8 %.');
        d.push('Una cohorte sueca de 2026 bajó el corte a 10,000 sin más sangrados graves. Hay hospitales que ya no transfunden aquí.');
      } else { r = { nivel: 'transfundir', titulo: 'Transfundir antes', color: C_ROJO }; d.push('Menos de 10,000: los estudios no apoyan hacerlo sin transfusión.'); }
      if (v.sangra) d.push('Sangrar en otro sitio fue el dato que mejor predijo el sangrado del catéter.');
      if (v.grueso) d.push('El catéter grueso sube el riesgo: que lo coloque la persona con más experiencia.');
      if (v.urg && q <= 50) d.push('Urgencia vital: no esperar. Colocarlo con ultrasonido en un sitio que se pueda comprimir y pasar plaquetas al mismo tiempo.');
      d.push('Con ultrasonido, en el menor número de intentos.');
      return { ...r, detalle: d };
    },
    format: r => formatear(r, 'El INR alto no se asoció con más sangrado en críticos con plaquetas bajas. No dar plasma solo para «mejorar» el número.')
  },
  {
    key: 'cvcTiempo',
    title: 'Hemocultivos pareados: ¿es el catéter?',
    accent: '#8a6a2e',
    subtitle: 'Diferencia en el tiempo de crecimiento',
    fields: [
      { name: 'cat', id: 'cvcTiC', label: 'Horas en crecer: sangre del catéter', type: 'number', min: 0.5, max: 200, step: 0.1, placeholder: 'p. ej. 11', row: 'a' },
      { name: 'per', id: 'cvcTiP', label: 'Horas en crecer: sangre de vena periférica', type: 'number', min: 0.5, max: 200, step: 0.1, placeholder: 'p. ej. 14.5', row: 'a' },
      { name: 'esp', id: 'cvcTiG', label: 'Creció S. aureus o Candida', type: 'checkbox' }
    ],
    compute: v => {
      const c = num(v.cat), p = num(v.per);
      if (c == null || p == null) return null;
      if (c <= 0 || p <= 0 || c > 200 || p > 200) return revisa('Revisa las horas', 'Se espera un valor entre 0.5 y 200.');
      const dif = red(p - c);
      const base = dif > 0 ? `El del catéter creció ${dif} h antes.` : dif < 0 ? `El periférico creció ${red(-dif)} h antes.` : 'Crecieron al mismo tiempo.';
      if (v.esp) return { dif, prueba: null, titulo: 'La diferencia de tiempo no sirve aquí', color: C_ROJO, detalle: [base, 'Con S. aureus o Candida no confirma ni descarta.', 'Retirar el catéter pronto y buscar focos.'] };
      if (dif >= 2) return { dif, prueba: true, titulo: 'El catéter es la causa probable', color: C_ROJO, detalle: [base, 'Con 2 horas o más y el mismo germen, se confirma la bacteriemia por catéter.', 'Decidir si se retira según el germen y el estado del paciente.'] };
      return { dif, prueba: false, titulo: 'No apunta al catéter', color: C_AZUL, detalle: [base, 'Buscar otro foco. No lo descarta del todo: el resultado negativo falla en cerca de 1 de cada 10.'] };
    },
    format: r => formatear(r, 'Solo vale si es el mismo germen, y si las dos muestras se tomaron a la vez y con el mismo volumen.')
  },
  {
    key: 'cvcProblema',
    title: 'Algo salió mal: ¿qué hago ahora?',
    accent: '#6b4a6e',
    subtitle: 'Durante la colocación o el retiro',
    incompleteMsg: 'Elige qué pasó.',
    fields: [
      { name: 'que', id: 'cvcPrQ', label: '¿Qué pasó?', type: 'select', options: ops([['', 'Elegir'], ['aguja', 'La aguja entró en una arteria'], ['cateter', 'El dilatador o el catéter está en una arteria'], ['guia', 'La guía no salió completa'], ['ritmo', 'Arritmia al pasar la guía'], ['aire', 'Falta de aire o dolor de pecho tras colocarlo'], ['presion', 'Presión baja tras colocarlo'], ['retiro', 'Falta de aire al retirarlo o al desconectarse']]) },
      { name: 'cuello', id: 'cvcPrC', label: 'El sitio se puede comprimir (cuello o ingle)', type: 'checkbox' }
    ],
    compute: v => {
      const t = {
        aguja: ['Retirar la aguja y comprimir', C_AMBAR, [v.cuello ? 'Compresión firme y continua. Revisar si crece un hematoma, sobre todo en el cuello.' : 'La arteria subclavia no se puede comprimir bien: vigilar presión, pulso del brazo y tórax.', 'No pasar la guía ni el dilatador.', 'Volver a intentar en otro sitio, con ultrasonido.']],
        cateter: ['No lo saques', C_ROJO, ['Dejarlo en su lugar y no pasar nada por él.', 'Angiotomografía y llamar a cirugía vascular o radiología intervencionista.', 'Sacarlo y comprimir se complicó en cerca de la mitad de los casos o más.', 'Exploración neurológica si fue en el cuello.']],
        guia: ['Radiografía ahora', C_ROJO, ['Contar la guía y revisar el campo.', 'Si se quedó dentro: llamar a cirugía vascular o radiología intervencionista.', 'No mover al paciente más de lo necesario.']],
        ritmo: ['Retirar un poco la guía', C_AMBAR, ['Suele ceder al sacar la punta del corazón.', 'Si no cede: retirar la guía completa y tratar la arritmia.', 'Revisar potasio y magnesio.']],
        aire: ['Buscar neumotórax con ultrasonido', C_ROJO, ['Sin deslizamiento del pulmón: probable neumotórax.', 'Presión baja y falta de aire intensa: descomprimir sin esperar la radiografía.', 'Drenar si hay síntomas o si es grande. Buscar también hemotórax.']],
        presion: ['Pensar en tres causas', C_ROJO, ['Neumotórax a tensión: ultrasonido de pulmón.', 'Taponamiento: ultrasonido de corazón.', 'Sangrado: tórax, ingle y abdomen. Grupo y pruebas cruzadas.', 'Llamar ayuda mientras se busca.']],
        retiro: ['Sospechar embolia aérea', C_ROJO, ['Tapar el orificio o cerrar la conexión ya.', 'Cabeza hacia abajo y oxígeno al 100 %.', 'Si el catéter sigue puesto, aspirar por él.', 'Con déficit neurológico: preguntar por cámara hiperbárica.']]
      }[v.que];
      return t ? { caso: v.que, titulo: t[0], color: t[1], detalle: t[2] } : null;
    },
    format: r => formatear(r, 'Avisar al médico responsable y anotarlo en el expediente. Explicar al paciente lo que pasó.')
  }
];
