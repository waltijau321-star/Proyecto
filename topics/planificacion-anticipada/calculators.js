// topics/planificacion-anticipada/calculators.js - Cuándo conversar, qué hacer con lo que dejó dicho y cuánto vale la pregunta sorpresa.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   momentoConversar: [5] señales de cambio, [4] pregunta sorpresa, [2] disposición y capacidad. Sin puntaje.
//   voluntadEnUrgencia: [13] preferencias previas; [1] arts. 51 Bis 2, 166 Bis 8 y 166 Bis 11.
//   preguntaSorpresa: [4]. Teorema de Bayes con sensibilidad 71,4 % y especificidad 74,0 %.
//     Comprobación con los valores publicados: mortalidad 5 % da 12,6 % y 98,0 %; 25 % da 47,8 % y 88,6 %.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + `<br><br><span style="opacity:.85;font-size:12.5px;">${pie}</span>`;
const pct = x => x.toFixed(1).replace('.', ',') + ' %';

/* ---------- ¿Toca hablarlo hoy? ---------- */

export function momentoConversar(v) {
  if (!v.decide || !v.sorpresa) return null;
  const senales = ['ingreso', 'avance', 'funcion', 'memoria'].filter(k => v[k]).length;
  if (v.decide === 'no') return { clave: 'representante', senales, titulo: 'Hoy no puede decidir', color: C_ROJO, detalle: ['Corregir lo reversible y volver a intentarlo.', 'Buscar documento, notas previas y representante.', 'Preguntar a quien la conoce qué valoraba.', 'Incluirla en lo que pueda expresar.'] };
  if (v.rechaza) return { clave: 'esperar', senales, titulo: 'No quiere hablarlo hoy: respetarlo', color: C_AMBAR, detalle: ['Preguntar solo quién hablaría por ella.', 'Acordar cuándo retomarlo.', ...(senales || v.sorpresa === 'no' ? ['Hay señales de cambio: volver a ofrecerlo pronto, sin presionar.'] : [])] };
  if (v.pide || senales || v.sorpresa === 'no') return { clave: 'hoy', senales, titulo: 'Ofrecer la conversación en este contacto', color: C_VERDE, detalle: [...(v.memoria ? ['La memoria falla: hacerlo en las primeras citas, con frases cortas.'] : []), ...(v.sorpresa === 'no' ? ['No sorprenderse es una señal para hablar, no un pronóstico.'] : []), 'Pedir permiso y preguntar con quién quiere hablarlo.', 'Qué sabe, qué le importa, qué no aceptaría y quién la representa.', 'Anotarlo y acordar cuándo revisarlo.'] };
  return { clave: 'consulta', senales, titulo: 'Sin prisa: plantearlo en consulta', color: C_AZUL, detalle: ['Cualquier adulto puede planear, aunque esté sano.', 'Empezar por una pregunta: ¿quién hablaría por usted?', 'Volver al tema si algo cambia.'] };
}

/* ---------- Llegó grave: ¿qué dejó dicho? ---------- */

export function voluntadEnUrgencia(v) {
  if (!v.decide) return null;
  if (v.decide === 'si') return { clave: 'hoy', titulo: 'Vale lo que dice hoy', color: C_VERDE, detalle: ['Preguntarle, aunque traiga un documento.', 'Si cambió de opinión, puede revocarlo.', 'Anotar sus palabras y avisar a su representante.'] };
  if (!v.documento || !v.peligro) return null;
  const fam = v.familia ? 'Preguntar a su familiar o representante qué querría ella.' : 'Buscar a su representante sin detener la atención.';
  if (v.documento === 'aplica') return { clave: 'respetar', titulo: 'Respetar lo que dejó dicho', color: C_VERDE, detalle: ['Confirmar que es suyo y que no lo revocó.', 'No hacer lo que rechazó. Hacer lo que sí aceptó.', 'Aliviar síntomas y mantener los cuidados básicos.', 'Pedir a la familia que ayude a cumplirlo.', 'Anotar qué dice y cómo se aplicó.'] };
  if (v.documento === 'duda') {
    if (v.peligro === 'si') return { clave: 'tratar-aclarar', titulo: 'Tratar mientras se aclara', color: C_ROJO, detalle: ['El documento no habla claro de esta situación.', fam, 'Acordar una prueba de tratamiento con meta y fecha.', 'Lo que se inicia puede retirarse después.'] };
    return { clave: 'aclarar', titulo: 'Hay tiempo: aclarar qué quería', color: C_AMBAR, detalle: ['Leer el documento completo.', fam, 'Usarlo para saber qué valoraba.', 'Comité de bioética si no hay acuerdo.'] };
  }
  if (v.familia) return { clave: 'familia', titulo: 'Sin documento: pregunta qué querría ella', color: v.peligro === 'si' ? C_ROJO : C_AZUL, detalle: [fam, 'Dar la misma información a todos.', 'Recomendar un plan según sus valores.', ...(v.peligro === 'si' ? ['No perder tiempo si la vida corre peligro.'] : ['Si puede recuperar la capacidad, esperar.'])] };
  if (v.peligro === 'si') return v.terminal
    ? { clave: 'especialista', titulo: 'Deciden el especialista, el comité de bioética o ambos', color: C_ROJO, detalle: ['Está en situación terminal y no hay quien la represente.', 'Tratamiento proporcionado: sin obstinación terapéutica.', 'Alivio y cuidados básicos siempre.', 'Anotar la razón.'] }
    : { clave: 'actuar', titulo: 'Actuar para proteger su vida', color: C_ROJO, detalle: ['No hay documento ni quien autorice.', 'Tratar lo que no puede esperar.', 'Anotarlo e informar al comité de ética y a la autoridad judicial.', fam] };
  return { clave: 'buscar', titulo: 'Hay tiempo: buscar a quien la conozca', color: C_AMBAR, detalle: ['Corregir lo reversible y volver a preguntarle.', 'Trabajo social para localizar a la familia.', 'Revisar notas de ingresos anteriores.'] };
}

/* ---------- Pregunta sorpresa ---------- */

const SENS = 0.714, ESP = 0.740;

export function preguntaSorpresa(v) {
  const m = Number(v.mortalidad);
  if (v.mortalidad === '' || v.mortalidad == null || !Number.isFinite(m) || m <= 0 || m >= 100) return null;
  const p = m / 100;
  const vpp = 100 * SENS * p / (SENS * p + (1 - ESP) * (1 - p));
  const vpn = 100 * ESP * (1 - p) / (ESP * (1 - p) + (1 - SENS) * p);
  return { mortalidad: m, vpp, vpn, extrapola: m < 5 || m > 25 };
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });
const SN = [['si', 'Sí'], ['no', 'No']];

export const calculators = [
  {
    key: 'momentoConversar', title: '¿Toca hablarlo hoy?', accent: '#5a6b3d',
    subtitle: 'Cuándo ofrecer la conversación',
    incompleteMsg: 'Contesta las dos primeras preguntas.',
    fields: [
      sel('decide', 'pac-m-dec', '¿Puede decidir hoy?', SN),
      sel('sorpresa', 'pac-m-sor', '¿Te sorprendería que muriera en 12 meses?', SN),
      chk('ingreso', 'pac-m-ing', 'Hospitalización o infección grave reciente'),
      chk('avance', 'pac-m-ava', 'La enfermedad avanza o hay más síntomas'),
      chk('funcion', 'pac-m-fun', 'Pierde fuerza o necesita más ayuda'),
      chk('memoria', 'pac-m-mem', 'Empieza a fallar la memoria'),
      chk('pide', 'pac-m-pid', 'Ella sacó el tema'),
      chk('rechaza', 'pac-m-rec', 'Dijo que hoy no quiere hablarlo')
    ],
    compute: v => momentoConversar(v),
    format: r => formatear(r, 'Burghout 2026, van Lummel 2022 y Mori 2025. Orienta; no sustituye el juicio clínico.'),
    fragment: r => r.titulo
  },
  {
    key: 'voluntadEnUrgencia', title: 'Llegó grave: ¿qué dejó dicho?', accent: '#8c2e3a',
    subtitle: 'Cómo usar su voluntad en una urgencia',
    incompleteMsg: 'Elige si puede decidir. Si no puede, también documento y peligro.',
    fields: [
      sel('decide', 'pac-u-dec', '¿Puede decidir ahora?', SN),
      sel('documento', 'pac-u-doc', '¿Hay voluntad anticipada?', [['aplica', 'Sí, y habla de esta situación'], ['duda', 'Sí, pero no está claro si aplica'], ['no', 'No hay']]),
      sel('peligro', 'pac-u-pel', '¿Peligro inmediato para su vida?', SN),
      chk('familia', 'pac-u-fam', 'Hay familiar o representante presente'),
      chk('terminal', 'pac-u-ter', 'Está en situación terminal')
    ],
    compute: v => voluntadEnUrgencia(v),
    format: r => formatear(r, 'Varkey 2021 y Ley General de Salud, artículos 51 Bis 2 y 166 Bis 8 a 11, de México. Las leyes de tu estado pueden agregar requisitos. En otro país, revisa la ley local.'),
    fragment: r => r.titulo
  },
  {
    key: 'preguntaSorpresa', title: 'Pregunta sorpresa', accent: '#8a6a2e',
    subtitle: 'Qué tanto acierta en tu grupo de pacientes',
    incompleteMsg: 'Escribe un porcentaje mayor de 0 y menor de 100.',
    fields: [
      { name: 'mortalidad', id: 'pac-s-mor', type: 'number', label: 'De cada 100 pacientes así, ¿cuántos mueren en un año?', min: 1, max: 99, step: 1, placeholder: 'ej. 25' }
    ],
    compute: v => preguntaSorpresa(v),
    format: r => formatear({ color: C_AMBAR, titulo: `Si no te sorprendería: ${pct(r.vpp)} fallece en un año`, detalle: [
      `Es decir, ${pct(100 - r.vpp)} de los señalados sigue con vida al año.`,
      `Si te sorprendería: ${pct(r.vpn)} sigue con vida al año.`,
      'Úsalo para ofrecer una conversación, no para dar un pronóstico.',
      ...(r.extrapola ? ['El estudio publicó valores para mortalidad de 5 a 25 %. Fuera de ese rango es un cálculo.'] : [])] },
      'van Lummel 2022: sensibilidad 71,4 % y especificidad 74,0 %.'),
    fragment: r => `Pregunta sorpresa: valor predictivo positivo ${pct(r.vpp)}`
  }
];

export default { calculators };
