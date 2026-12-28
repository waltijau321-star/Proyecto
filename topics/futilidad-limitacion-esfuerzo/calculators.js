// topics/futilidad-limitacion-esfuerzo/calculators.js - ¿Ayuda este tratamiento?, prueba con fecha y lista antes de retirar el ventilador.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   tratamientoAyuda: [4] fútil frente a potencialmente inapropiado; [3] certeza y decisión compartida; [1] medios extraordinarios.
//   pruebaTiempoLimitado: [5] mejora, sin cambio, empeora, duda; daño cerebral con más tiempo.
//   retiroVentilador: [3] paso 7 y tabla 6: infusión por hora = 50 % del bolo. Bolo propuesto de 5 a 10 mg.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + `<br><br><span style="opacity:.85;font-size:12.5px;">${pie}</span>`;
const num = x => String(Math.round(x * 100) / 100).replace('.', ',');

/* ---------- ¿Este tratamiento la ayuda? ---------- */

export function tratamientoAyuda(v) {
  if (!v.efecto) return null;
  if (v.efecto === 'no') return { clave: 'futil', titulo: 'Fútil: no iniciar ni mantener', color: C_ROJO, detalle: ['Confirmar con otro médico del equipo.', 'Explicarlo sin decir «fútil»: «esto ya no la ayudaría».', 'Ofrecer lo que sí ayuda: alivio y compañía.', 'Anotar por qué no puede funcionar.'] };
  if (!v.valor) return null;
  if (v.valor === 'no') return { clave: 'inapropiado', titulo: 'No le sirve a ella: recomendar limitarlo', color: C_AMBAR, detalle: ['Puede lograr su efecto, pero no lo que ella valora.', v.decide ? 'Confirmarlo con ella: su decisión informada manda.' : 'Confirmarlo con quien la conoce y la representa.', ...(v.terminal ? ['En situación terminal, un medio extraordinario requiere su consentimiento.'] : []), 'Decidir juntos si no se inicia o si se retira.', 'Tener listo el plan de alivio.'] };
  if (v.valor === 'nose') return { clave: 'preguntar', titulo: 'Falta saber qué valora', color: C_AZUL, detalle: [v.decide ? 'Preguntarle qué considera una vida aceptable.' : 'Buscar voluntad anticipada y representante.', 'Reunirse con la familia: ¿qué querría ella?', 'Mientras se aclara, no retirar lo que la mantiene con vida.'] };
  if (v.efecto === 'duda') return { clave: 'prueba', titulo: 'Ofrecer una prueba por tiempo limitado', color: C_AZUL, detalle: ['Escribir qué debe mejorar y cuándo se revisa.', 'Acordar qué se hará si no mejora.', 'Aliviar síntomas desde hoy.'] };
  return { clave: 'proporcionado', titulo: 'Proporcionado: darlo y revisarlo', color: C_VERDE, detalle: ['Puede funcionar y ella lo valora.', 'Revisar cada día si sigue ayudando.', 'Avisar que puede retirarse si deja de ayudar.'] };
}

/* ---------- Prueba por tiempo limitado ---------- */

export function pruebaTiempoLimitado(v) {
  if (!v.evolucion || !v.fecha) return null;
  const cerebro = v.cerebro ? ['Daño cerebral agudo: puede necesitar más tiempo.'] : [];
  if (v.evolucion === 'antes') {
    const falta = [['meta', 'qué debe mejorar'], ['plan', 'qué se hará si no mejora'], ['familia', 'el acuerdo con ella o su familia']].filter(([k]) => !v[k]).map(([, t]) => t);
    return falta.length
      ? { clave: 'falta', falta: falta.length, titulo: 'Todavía no: falta acordar', color: C_AMBAR, detalle: [...falta.map(t => 'Falta ' + t + '.'), 'Escribir la fecha de revisión.', ...cerebro] }
      : { clave: 'iniciar', falta: 0, titulo: 'Lista para empezar', color: C_VERDE, detalle: ['Dar el tratamiento completo hasta la fecha.', 'Revisar cada día.', 'Suele durar pocos días.', ...cerebro] };
  }
  if (v.evolucion === 'mejora') return { clave: 'continuar', titulo: 'Funcionó: continuar', color: C_VERDE, detalle: ['Mantener la meta y poner la siguiente.', 'Compartir la buena noticia y lo que falta.'] };
  if (v.evolucion === 'empeora') return { clave: 'cambiar', titulo: 'Empeora: reunirse ya', color: C_ROJO, detalle: [...(v.fecha === 'no' ? ['No hace falta esperar a la fecha.'] : []), 'Recordar lo que se acordó.', 'Recomendar pasar a confort.', 'Preparar el alivio antes de retirar.'] };
  if (v.fecha === 'no') return { clave: 'seguir', titulo: 'Sin cambios: seguir hasta la fecha', color: C_AZUL, detalle: ['Mantener lo acordado y revisar mañana.', 'Contarle a la familia cómo va.', ...cerebro] };
  if (v.duda) return { clave: 'repetir', titulo: 'Otra prueba, solo como excepción', color: C_AMBAR, detalle: ['Justificar por qué más tiempo daría certeza.', 'Fijar una nueva fecha y una nueva meta.', 'No usarla para evitar la conversación.', ...cerebro] };
  return { clave: 'nofunciono', titulo: 'Sin cambios en la fecha: no funcionó', color: C_ROJO, detalle: ['Cuenta igual que empeorar.', 'Reunirse y recordar lo acordado.', 'Recomendar pasar a confort.', ...cerebro] };
}

/* ---------- Antes de retirar el ventilador ---------- */

const LISTA = [
  ['anotada', 'Anotar la decisión y quién la tomó.'],
  ['familia', 'Preparar a la familia: qué verá y que puede tardar.'],
  ['relajante', 'Esperar a que termine el efecto del relajante muscular.'],
  ['farmacos', 'Tener opioide y sedante en la cabecera, con acceso venoso.'],
  ['medico', 'Un médico con experiencia que se quede.'],
  ['confort', 'Aliviarla antes de retirar: respira y luce tranquila.']
];

export function retiroVentilador(v) {
  const marcados = LISTA.filter(([k]) => v[k]).length;
  const hayBolo = !(v.bolo === '' || v.bolo == null);
  const bolo = Number(v.bolo);
  if (!marcados && !hayBolo) return null;
  if (hayBolo && (!Number.isFinite(bolo) || bolo <= 0)) return null;
  const infusion = hayBolo ? bolo / 2 : null;
  const dosis = hayBolo ? [`Bolo de morfina de ${num(bolo)} mg: infusión de ${num(infusion)} mg por hora.`, ...(bolo > 10 ? ['El consenso propone bolos de 5 a 10 mg. Verifica la dosis y si ya usaba opioide.'] : []), ...(v.renal ? ['Falla renal: la morfina se acumula. Preferir fentanilo.'] : [])] : (v.renal ? ['Falla renal: preferir fentanilo a morfina.'] : []);
  const falta = LISTA.filter(([k]) => !v[k]).map(([, t]) => t);
  return falta.length
    ? { clave: 'falta', faltan: falta.length, infusion, titulo: `Todavía no: ${falta.length === 1 ? 'falta 1 punto' : 'faltan ' + falta.length + ' puntos'}`, color: C_ROJO, detalle: [...falta, ...dosis] }
    : { clave: 'listo', faltan: 0, infusion, titulo: 'Listo para empezar', color: C_VERDE, detalle: ['Apagar alarmas y monitor.', 'Retirar poco a poco o de una vez, según su confort.', 'Si hay falta de aire: bolo y esperar el alivio.', 'Quedarse con ella y su familia.', ...dosis] };
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });

export const calculators = [
  {
    key: 'tratamientoAyuda', title: '¿Este tratamiento la ayuda?', accent: '#6b4a3d',
    subtitle: 'Fútil, potencialmente inapropiado o proporcionado',
    incompleteMsg: 'Contesta las dos preguntas.',
    fields: [
      sel('efecto', 'fut-a-efe', '¿Puede lograr su efecto en el cuerpo?', [['si', 'Sí'], ['duda', 'Poco probable, pero posible'], ['no', 'No puede']]),
      sel('valor', 'fut-a-val', '¿Ese resultado le sirve a ella?', [['si', 'Sí, según lo que ha dicho'], ['no', 'No, no lo aceptaría'], ['nose', 'No lo sabemos']]),
      chk('decide', 'fut-a-dec', 'Ella puede decidir hoy'),
      chk('terminal', 'fut-a-ter', 'Está en situación terminal')
    ],
    compute: v => tratamientoAyuda(v),
    format: r => formatear(r, 'Vidal 2024, Mani 2024 y Ley General de Salud de México. Orienta; no sustituye el juicio clínico.'),
    fragment: r => r.titulo
  },
  {
    key: 'pruebaTiempoLimitado', title: 'Prueba por tiempo limitado', accent: '#3d6470',
    subtitle: 'Prepararla y decidir al llegar la fecha',
    incompleteMsg: 'Elige cómo va y si ya llegó la fecha.',
    fields: [
      sel('evolucion', 'fut-p-evo', '¿Cómo va?', [['antes', 'Aún no empieza'], ['mejora', 'Mejora según la meta'], ['igual', 'Sin cambios'], ['empeora', 'Empeora']]),
      sel('fecha', 'fut-p-fec', '¿Ya llegó la fecha acordada?', [['no', 'No'], ['si', 'Sí']]),
      chk('meta', 'fut-p-met', 'Está escrito qué debe mejorar'),
      chk('plan', 'fut-p-pla', 'Está escrito qué se hará si no mejora'),
      chk('familia', 'fut-p-fam', 'Ella o su familia está de acuerdo'),
      chk('duda', 'fut-p-dud', 'El pronóstico sigue muy incierto'),
      chk('cerebro', 'fut-p-cer', 'Daño cerebral agudo')
    ],
    compute: v => pruebaTiempoLimitado(v),
    format: r => formatear(r, 'Jöbges 2024 (sociedades alemanas de cuidados intensivos).'),
    fragment: r => 'Prueba por tiempo limitado: ' + r.titulo
  },
  {
    key: 'retiroVentilador', title: 'Antes de retirar el ventilador', accent: '#8c2e3a',
    subtitle: 'Lista de preparación e infusión de morfina',
    incompleteMsg: 'Marca lo que ya está listo. El bolo es opcional y debe ser mayor de 0.',
    fields: [
      chk('anotada', 'fut-v-ano', 'La decisión está anotada'),
      chk('familia', 'fut-v-fam', 'La familia sabe qué esperar'),
      chk('relajante', 'fut-v-rel', 'No hay efecto de relajante muscular'),
      chk('farmacos', 'fut-v-far', 'Opioide y sedante en la cabecera'),
      chk('medico', 'fut-v-med', 'Un médico con experiencia se queda'),
      chk('confort', 'fut-v-con', 'Ya está cómoda antes de retirar'),
      chk('renal', 'fut-v-ren', 'Tiene falla renal'),
      { name: 'bolo', id: 'fut-v-bol', type: 'number', label: 'Bolo de morfina que la alivió, en mg (opcional)', min: 0, max: 50, step: 0.5, placeholder: 'ej. 5', required: false }
    ],
    compute: v => retiroVentilador(v),
    format: r => formatear(r, 'Mani 2024: bolo de 5 a 10 mg e infusión por hora con la mitad del bolo. En ancianos, frágiles o sin uso previo de opioide, empezar con la dosis más baja.'),
    fragment: r => 'Retiro del ventilador: ' + r.titulo
  }
];

export default { calculators };
