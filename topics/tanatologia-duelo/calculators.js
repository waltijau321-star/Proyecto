// topics/tanatologia-duelo/calculators.js - Orientar un duelo, detectar quién necesita más apoyo y qué decir.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   dueloEsperable: plazos y síntomas [2]; diferencias con la depresión [1]; envío inmediato [7], 6.13. No es una escala validada.
//   riesgoDuelo: [1], [4], [9], [13] y [18]. Es una lista: ninguna fuente le da puntaje, y por eso no lo tiene.
//   queLeDigo: [1], [5], [7], [12] y [14]. Las frases son propuesta del autor.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#2f6b6b';
const C_MORADO = '#5a4a7d';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + `<br><br><span style="opacity:.85;font-size:12.5px;">${pie}</span>`;

/* ---------- ¿Es un duelo esperable? ---------- */

export function dueloEsperable(v) {
  if (v.suicida) {
    return { clave: 'urgente', titulo: 'Evalúalo hoy', color: C_ROJO, detalle: [
      'Pregunta si tiene un plan y con qué cuenta para hacerlo.',
      'No lo dejes solo. Llama a psiquiatría.',
      'Línea de la Vida: 800 911 2000. Emergencias: 911.'
    ] };
  }
  const meses = v.meses === '' || v.meses == null ? NaN : Number(v.meses);
  if (!Number.isFinite(meses) || meses < 0) return null;
  const prolongado = v.anora && v.vida;
  const depre = v.constante || v.inutil;
  const d = [];
  if (depre) d.push('Busca depresión con una entrevista completa. Si la hay, se trata aunque la muerte sea reciente.');
  if (prolongado && meses >= 6) {
    d.push(meses >= 12 ? 'Cumple el plazo de la CIE-11 (6 meses) y del DSM-5-TR (12 meses en adultos).' : 'Cumple el plazo de la CIE-11 (6 meses). El DSM-5-TR pide 12 en adultos.');
    d.push('Considera qué es lo usual en su cultura.', 'Envíalo a psicoterapia dirigida al duelo.');
    return { clave: depre ? 'ambos' : 'prolongado', titulo: depre ? 'Posible duelo prolongado y depresión' : 'Posible duelo prolongado', color: C_ROJO, detalle: d };
  }
  if (depre) {
    d.push('Cítalo pronto y pregunta otra vez por ideas de morir.');
    return { clave: 'depresion', titulo: 'Posible depresión', color: C_AMBAR, detalle: d };
  }
  if (v.vida) {
    return { clave: 'vigilar', titulo: meses < 6 ? 'Aún puede ser un duelo esperable' : 'Necesita más apoyo', color: C_AMBAR, detalle: [
      meses < 6 ? 'Es pronto para hablar de duelo prolongado.' : 'No reúne lo principal del duelo prolongado, pero algo le impide vivir. Busca qué es.',
      'Revisa sueño, comida, alcohol, dinero y compañía.', 'Cítalo en 2 a 4 semanas.'
    ] };
  }
  return { clave: 'esperable', titulo: 'Parece un duelo esperable', color: C_VERDE, detalle: [
    'Explícale que lo que siente es normal y que no hay fecha límite.', 'No necesita medicinas para el duelo.', 'Acuerda una llamada y dile cuándo buscar ayuda.'
  ] };
}

/* ---------- ¿Quién necesita más apoyo? ---------- */

const RIESGO = [
  ['solo', 'Vive solo o tiene poco apoyo: busca con quién conectarlo.'],
  ['pareja', 'Murió su pareja o un hijo: llámalo tú.'],
  ['previa', 'Ya tuvo depresión, ansiedad u otras pérdidas: valoración por psicología.'],
  ['repentina', 'Fue repentina o violenta: pregunta por pesadillas e imágenes que regresan.'],
  ['suicidio', 'Fue suicidio: pregunta directo por ideas de morir, también a los amigos.'],
  ['terapia', 'Murió intubado: ofrece una reunión para aclarar dudas.'],
  ['adios', 'No pudo despedirse: ayúdale a pensar en un rito propio o una carta.'],
  ['mala', 'Hubo problemas con la información: siéntate y contesta todo.']
];

export function riesgoDuelo(v) {
  const si = RIESGO.filter(([k]) => v[k]).map(([, t]) => t);
  if (!si.length) return null;
  return { clave: 'riesgo', cuantos: si.length, titulo: 'Búscalo tú, sin esperar a que llame', color: si.length > 1 ? C_ROJO : C_AMBAR, detalle: si };
}

/* ---------- ¿Qué le digo? ---------- */

const CASOS = {
  culpa: ['«Si lo hubiera traído antes…»', C_MORADO, '«Se nota cuánto lo quería. Hizo lo que pudo con lo que sabía entonces.»', 'Si hay una duda médica, contéstala con la verdad.', 'Evita «no piense en eso».'],
  pastilla: ['«Dele algo para que no sufra»', C_AMBAR, '«No hay pastilla que quite esto. Vamos a ver cómo ayudarle a dormir y a comer.»', 'Pregunta qué le preocupa a quien lo pide.', 'Evita las benzodiacepinas para el duelo.'],
  tiempo: ['«¿Cuánto va a durar esto?»', C_AZUL, '«No hay un plazo. Suele venir en oleadas que se van separando.»', 'Avísale que los aniversarios pueden doler más.', 'Evita prometer una fecha.'],
  nino: ['«¿Qué le digo a mi hijo?»', C_MORADO, '«Dígale que murió, que no va a volver y que no fue su culpa.»', 'Que se lo diga alguien de confianza. Que siga con su rutina.', 'Evita «se durmió» o «se fue de viaje».'],
  oye: ['«Anoche lo oí»', C_VERDE, '«A mucha gente le pasa. ¿Le dio paz o miedo?»', 'Confirma que está orientado y duerme.', 'Evita decirle que está mal de la cabeza.'],
  alivio: ['«Sentí alivio y me da vergüenza»', C_VERDE, '«Se puede querer mucho a alguien y sentir alivio de que ya no sufra.»', 'Dile que es común, sobre todo tras cuidar mucho tiempo.', 'Evita cambiar de tema.'],
  suicidio: ['«Se quitó la vida»', C_ROJO, '«Lo siento mucho. No es culpa suya. ¿Ha pensado usted en morir?»', 'Dale una cita cercana y un teléfono de ayuda.', 'Evita buscar culpables o pedir que lo oculte.'],
  morir: ['«Quiero irme con él»', C_ROJO, '«¿Ha pensado en quitarse la vida, o es que lo extraña mucho?»', 'Si lo ha pensado, no lo dejes solo y llama a psiquiatría.', 'Evita suponer que es solo una forma de hablar.']
};

export function queLeDigo(v) {
  const c = CASOS[v.caso];
  if (!c) return null;
  return { clave: v.caso, titulo: c[0], color: c[1], detalle: [c[2], c[3], c[4]] };
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });

export const calculators = [
  {
    key: 'dueloEsperable', title: '¿Es un duelo esperable?', accent: '#5a4a7d',
    subtitle: 'Orienta entre acompañar, evaluar o actuar hoy',
    incompleteMsg: 'Escribe cuántos meses han pasado.',
    fields: [
      { name: 'meses', id: 'td-e-mes', type: 'number', label: 'Meses desde la muerte', min: 0, step: 1 },
      chk('anora', 'td-e-ano', 'Lo extraña con intensidad o piensa en él casi todo el día'),
      chk('vida', 'td-e-vid', 'No puede con su trabajo, su casa o su gente'),
      chk('constante', 'td-e-con', 'La tristeza no se quita y nada le alegra'),
      chk('inutil', 'td-e-inu', 'Se siente inútil o sin valor'),
      chk('suicida', 'td-e-sui', 'Ha pensado en quitarse la vida')
    ],
    compute: v => dueloEsperable(v),
    format: r => formatear(r, 'Manevich 2026, Zisook y Shear 2009, Coelho 2025. Para adultos. No es una escala: el diagnóstico es clínico.'),
    fragment: r => r.titulo
  },
  {
    key: 'riesgoDuelo', title: '¿Quién necesita más apoyo?', accent: '#8c2e3a',
    subtitle: 'Lo que hace más difícil un duelo',
    incompleteMsg: 'Marca lo que aplique.',
    fields: [
      chk('solo', 'td-r-sol', 'Vive solo o tiene poco apoyo'),
      chk('pareja', 'td-r-par', 'Murió su pareja o un hijo'),
      chk('previa', 'td-r-pre', 'Tuvo depresión, ansiedad u otras pérdidas'),
      chk('repentina', 'td-r-rep', 'Muerte repentina o violenta'),
      chk('suicidio', 'td-r-sui', 'Muerte por suicidio'),
      chk('terapia', 'td-r-int', 'Murió intubado'),
      chk('adios', 'td-r-adi', 'No pudo despedirse'),
      chk('mala', 'td-r-mal', 'Hubo mala comunicación con el equipo')
    ],
    compute: v => riesgoDuelo(v),
    format: r => formatear(r, 'Zisook y Shear 2009, Pitman 2016, Pearce 2021 y Sanderson 2022. Es una lista, sin puntaje validado.'),
    fragment: r => r.cuantos === 1 ? '1 factor de riesgo' : `${r.cuantos} factores de riesgo`
  },
  {
    key: 'queLeDigo', title: '¿Qué le digo?', accent: '#2f6b6b',
    subtitle: 'Una frase, qué hacer y qué evitar',
    incompleteMsg: 'Elige lo que te dijeron.',
    fields: [
      { name: 'caso', id: 'td-d-cas', type: 'select', label: '¿Qué te dijeron?', options: [{ value: '', label: 'Elegir' }, ...Object.entries(CASOS).map(([value, c]) => ({ value, label: c[0] }))] }
    ],
    compute: v => queLeDigo(v),
    format: r => formatear(r, 'Zisook y Shear 2009, LaPlante 2026, Soetioso 2026 y Wyllie 2025. Dilo con tus palabras.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
