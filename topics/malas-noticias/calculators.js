// topics/malas-noticias/calculators.js - Lista previa, pronóstico en tres escenarios y frases para momentos difíciles.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   antesDeEntrar: [2] paso 1; intérprete [17].
//   tresEscenarios: [6] y [7] múltiplos 0,25, 0,5, 2 y 3 de la mediana; [8] inmunoterapia en melanoma: 1/6 y 1/3.
//   queDecir: estructura de [2], [5], [10] y [14]. Las frases son propuesta del autor.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';
const C_MORADO = '#6b4a7a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + `<br><br><span style="opacity:.85;font-size:12.5px;">${pie}</span>`;

/* ---------- Antes de entrar ---------- */

const LISTA = [
  ['datos', 'Confirmar el resultado y que es de esta persona.'],
  ['lugar', 'Buscar un lugar privado o cerrar la cortina, y dónde sentarte.'],
  ['tiempo', 'Silenciar el teléfono y pedir que te cubran.'],
  ['compania', 'Preguntarle si quiere que alguien la acompañe.'],
  ['frase', 'Pensar la primera frase, corta y sin siglas.'],
  ['plan', 'Saber qué sigue: estudio, cita o tratamiento.']
];

export function antesDeEntrar(v) {
  if (!v.lengua && !LISTA.some(([k]) => v[k])) return null;
  const falta = LISTA.filter(([k]) => !v[k]).map(([, t]) => t);
  if (v.lengua) falta.push('Conseguir intérprete. Que no traduzca un familiar.');
  return falta.length
    ? { clave: 'falta', faltan: falta.length, titulo: falta.length === 1 ? 'Falta 1 punto' : `Faltan ${falta.length} puntos`, color: C_AMBAR, detalle: falta }
    : { clave: 'listo', faltan: 0, titulo: 'Listo para entrar', color: C_VERDE, detalle: ['Empieza preguntando: «¿Qué le han dicho hasta ahora?».', 'Pregunta cuánto quiere saber.', 'Avisa, di una frase clara y calla.'] };
}

/* ---------- Pronóstico en tres escenarios ---------- */

const uno = (n, s, p) => `${String(n).replace('.', ',')} ${n === 1 ? s : p}`;
export function duracion(meses) {
  if (meses < 2) return uno(Math.max(1, Math.round(meses * 4.35)), 'semana', 'semanas');
  if (meses < 24) return uno(Math.round(meses), 'mes', 'meses');
  return uno(Math.round(meses / 6) / 2, 'año', 'años');
}

// «de 3 a 12 meses» si comparten unidad; «de 6 meses a 2 años» si no.
export function rango(a, b) {
  const [n, u] = duracion(a).split(' '), w = duracion(b).split(' ')[1];
  return `de ${u === w ? n : n + ' ' + u} a ${duracion(b)}`;
}

export function tresEscenarios(v) {
  const m = Number(v.mediana);
  if (v.mediana === '' || v.mediana == null || !Number.isFinite(m) || m <= 0 || m > 120) return null;
  if (v.inmuno) {
    const corto = m / 6, bajo = m / 3;
    return { clave: 'inmuno', corto, bajo, alto: null, largo: null, titulo: 'Con inmunoterapia, solo la parte corta', color: C_AMBAR, detalle: [
      `Caso más corto (1 de cada 10): hasta ${duracion(corto)}.`,
      `La mayoría (3 de cada 4) vive más de ${duracion(bajo)}.`,
      'El caso largo no se puede calcular así: algunas personas viven muchos años.',
      'Estos datos son de melanoma avanzado.'
    ] };
  }
  const corto = m / 4, bajo = m / 2, alto = m * 2, largo = m * 3;
  return { clave: 'tres', corto, bajo, alto, largo, titulo: `Más probable: ${rango(bajo, alto)}`, color: C_AZUL, detalle: [
    `Caso más corto (1 de cada 10): hasta ${duracion(corto)}.`,
    `Más probable (5 o 6 de cada 10): ${rango(bajo, alto)}.`,
    `Caso más largo (1 de cada 10): ${duracion(largo)} o más.`,
    'Pregunta primero si quiere oír números.'
  ] };
}

/* ---------- ¿Qué digo si...? ---------- */

const FRASES = {
  llora: ['Llora', C_MORADO, '«Veo que esto le duele mucho. Tómese su tiempo.»', 'Acércate, ofrece un pañuelo y calla.', 'Evita: «No llore» o seguir explicando.'],
  enojo: ['Se enoja', C_ROJO, '«Entiendo que esté enojado. Cuénteme qué pasó.»', 'Siéntate, baja la voz y escucha completo.', 'Evita defenderte. Si hay amenaza, sal y pide ayuda.'],
  silencio: ['Se queda callado', C_MORADO, '«¿Qué está pensando?»', 'Espera unos segundos antes de preguntar.', 'Evita llenar el silencio con datos.'],
  niega: ['No lo cree', C_MORADO, '«Es difícil de creer, ¿verdad? ¿Quiere que lo veamos juntos?»', 'Ofrece otra cita pronto y una segunda opinión.', 'Evita discutir o darle la razón si no la tiene.'],
  morir: ['Pregunta si va a morir', C_ROJO, '«Es una pregunta importante. ¿Qué le hace pensarlo?»', 'Escucha y contesta con la verdad, al ritmo que pida.', 'Evita: «Todos nos vamos a morir».'],
  tiempo: ['Pregunta cuánto le queda', C_AMBAR, '«No puedo darle una fecha. Creo que hablamos de meses, no de años.»', 'Ajusta el rango a su caso y explica por qué lo piensas.', 'Evita un número exacto o un «no sé» a secas.'],
  oculte: ['La familia pide que no le digas', C_AMBAR, '«Quieren protegerlo. ¿Qué temen que pase si lo sabe?»', 'Ofrece preguntarle a la persona cuánto quiere saber.', 'Evita prometer que guardarás el secreto.'],
  todo: ['Pide un milagro', C_AZUL, '«Yo también quisiera que mejorara. ¿Y si no ocurre, qué sería importante?»', 'Respeta la fe y busca una meta posible.', 'Evita prometer o burlarte de su esperanza.'],
  culpa: ['Pregunta si fue su culpa', C_AZUL, '«Entiendo que busque una razón. ¿Qué es lo que le preocupa haber hecho?»', 'Escucha y corrige lo que no sea cierto.', 'Evita regañar por el tabaco o por venir tarde.']
};

export function queDecir(v) {
  const f = FRASES[v.momento];
  if (!f) return null;
  return { clave: v.momento, titulo: f[0], color: f[1], detalle: [f[2], f[3], f[4]] };
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });

export const calculators = [
  {
    key: 'antesDeEntrar', title: 'Antes de entrar', accent: '#3d6470',
    subtitle: 'Lista rápida para dar una mala noticia',
    incompleteMsg: 'Marca lo que ya tienes listo.',
    fields: [
      chk('datos', 'mn-a-dat', 'El resultado está confirmado'),
      chk('lugar', 'mn-a-lug', 'Hay privacidad y dónde sentarme'),
      chk('tiempo', 'mn-a-tie', 'Teléfono en silencio y sin interrupciones'),
      chk('compania', 'mn-a-com', 'Está quien la persona quiere'),
      chk('frase', 'mn-a-fra', 'Ya pensé la primera frase'),
      chk('plan', 'mn-a-pla', 'Sé qué paso sigue'),
      chk('lengua', 'mn-a-len', 'Habla otra lengua y no hay intérprete')
    ],
    compute: v => antesDeEntrar(v),
    format: r => formatear(r, 'Baile 2000, primer paso de SPIKES, e Ibikunle 2025 para el intérprete.'),
    fragment: r => 'Antes de entrar: ' + r.titulo
  },
  {
    key: 'tresEscenarios', title: 'Pronóstico en tres escenarios', accent: '#8a6a2e',
    subtitle: 'De la mediana a rangos que se pueden explicar',
    incompleteMsg: 'Escribe la mediana en meses, mayor de 0 y hasta 120.',
    fields: [
      { name: 'mediana', id: 'mn-t-med', type: 'number', label: 'Mediana de supervivencia estimada, en meses', min: 0, max: 120, step: 1, placeholder: 'ej. 12' },
      chk('inmuno', 'mn-t-inm', 'Melanoma tratado con inmunoterapia')
    ],
    compute: v => tresEscenarios(v),
    format: r => formatear(r, 'Nahm 2022 y 2023; Smith-Uffen 2024. Solo para cáncer avanzado y con una mediana de personas parecidas. Es una estimación, no una fecha.'),
    fragment: r => r.titulo
  },
  {
    key: 'queDecir', title: '¿Qué digo si...?', accent: '#6b4a7a',
    subtitle: 'Una frase, qué hacer y qué evitar',
    incompleteMsg: 'Elige qué está pasando.',
    fields: [
      { name: 'momento', id: 'mn-q-mom', type: 'select', label: '¿Qué está pasando?', options: [{ value: '', label: 'Elegir' }, ...Object.entries(FRASES).map(([value, f]) => ({ value, label: f[0] }))] }
    ],
    compute: v => queDecir(v),
    format: r => formatear(r, 'Estructura de Baile 2000, Etkind 2026 y Lawongsa 2025. Dilo con tus palabras.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
