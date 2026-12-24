// topics/depresion-ansiedad/calculators.js - GAD-7, tratamiento inicial de la depresión y de la ansiedad, retiro de benzodiacepinas.
// Fuentes (los números son los de bibliografia[] en content.js):
//   GAD-7: cortes [11], exactitud [5], traducción [6].   Depresión: [1], embarazo [7], bipolar [8].
//   Ansiedad: dosis de [2], tipos y primera línea de [3], embarazo [7].   Benzodiacepinas: [4], tabla 3 y recomendaciones 2, 5, 6 y 17.
// El PHQ-9 vive en topics/depresion-adulto-mayor: la clave `phq9` es de toda la app y no se duplica.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_TEMA = '#4a5d7e';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const mg = x => String(Math.round(x * 100) / 100);

/* ---------- GAD-7 ---------- */

const GAD = [
  'Sentirse nervioso, ansioso o con los nervios de punta', 'No poder dejar de preocuparse', 'Preocuparse demasiado por distintas cosas',
  'Dificultad para relajarse', 'Estar tan inquieto que no puede quedarse quieto', 'Irritarse o enojarse con facilidad', 'Sentir miedo, como si algo terrible fuera a pasar'
];

export function gad7(v) {
  const x = GAD.map((_, i) => v['q' + (i + 1)]).map(a => (a === '' || a == null ? null : Number(a)));
  if (x.some(a => a === null || !(a >= 0 && a <= 3))) return null;
  if (num(v.previo) && v.previo > 21) return R('invalido', 'El puntaje previo va de 0 a 21', C_AMBAR, ['Corregirlo para calcular el cambio.'], { total: null });
  const total = x.reduce((a, b) => a + b, 0);
  const [clave, texto, color] = total >= 15 ? ['grave', 'ansiedad grave', C_ROJO] : total >= 10 ? ['moderada', 'ansiedad moderada', C_NARANJA]
    : total >= 5 ? ['leve', 'ansiedad leve', C_AMBAR] : ['minima', 'ansiedad mínima', C_VERDE];
  const d = [];
  if (num(v.previo) && v.previo > 0) {
    const m = Math.round((v.previo - total) / v.previo * 100);
    d.push(m < 0 ? `Empeoró respecto al puntaje previo (${v.previo}).` : m === 0 ? `Igual que el puntaje previo (${v.previo}).` : `Mejoró ${m} % respecto al previo (${v.previo}).`);
  }
  if (total >= 10) d.push('Tamizaje positivo (10 o más). Definir el tipo: ¿preocupación por todo, crisis, miedo a que lo juzguen, un trauma?', 'Descartar tiroides, cafeína, fármacos y abstinencia. Aplicar también el PHQ-9.');
  else d.push('Tamizaje negativo (menos de 10). No descarta un trastorno de ansiedad: si limita su vida, entrevistar de todos modos.');
  d.push('El GAD-7 no pregunta por suicidio: preguntarlo siempre.');
  return R(clave, `GAD-7: ${total} de 21, ${texto}`, color, d, { total });
}

/* ---------- Tratamiento inicial de la depresión ---------- */

export function depInicio(v) {
  if (v.peligro) return R('peligro', 'Valoración psiquiátrica hoy', C_ROJO, ['No dejarlo solo. Alejar medicamentos, armas y plaguicidas.', 'Hospitalizar si hay intención de suicidio, psicosis o no come ni bebe.', v.psicosis ? 'Con psicosis: antidepresivo más antipsicótico.' : 'Si la vida corre peligro: valorar terapia electroconvulsiva.']);
  if (v.mania) return R('bipolar', 'No iniciar un antidepresivo solo', C_ROJO, ['Una manía o hipomanía previa apunta a trastorno bipolar.', 'Referir a psiquiatría, que elige el tratamiento.', 'Mientras tanto: sueño regular, evitar alcohol y avisar a la familia.']);
  if (v.psicosis) return R('psicosis', 'Antidepresivo más antipsicótico, con psiquiatría hoy', C_ROJO, ['El antidepresivo solo no basta.', 'La terapia electroconvulsiva también es una opción.']);
  if (!['leve', 'moderada', 'grave'].includes(v.gravedad)) return null;
  const d = [];
  const farmaco = v.embarazo ? 'sertralina, escitalopram o citalopram' : 'sertralina o escitalopram';
  let r;
  if (v.gravedad === 'leve') {
    d.push('Cognitivo-conductual, interpersonal o activación conductual, de 12 a 16 sesiones.');
    if (!v.embarazo) d.push('Ejercicio: 30 a 40 minutos, 3 o 4 veces por semana, 9 semanas o más. Puede bastar por sí solo.');
    else d.push('Ejercicio ligero a moderado, si el embarazo lo permite, y proteger el sueño.');
    d.push(`Si no hay terapeuta o prefiere un fármaco: ${farmaco}.`);
    r = ['leve', 'Leve: psicoterapia primero', C_VERDE];
  } else if (v.gravedad === 'moderada') {
    d.push('Eficacia parecida: decide lo que prefiera y lo que tenga a su alcance. También se pueden combinar.', `Fármaco inicial: ${farmaco}.`);
    if (v.embarazo) d.push('En el embarazo y el posparto, la psicoterapia va primero si la depresión lo permite.');
    d.push('Ejercicio como apoyo.');
    r = ['moderada', v.embarazo ? 'Moderada: psicoterapia, y fármaco si no basta' : 'Moderada: psicoterapia o antidepresivo', C_AMBAR];
  } else {
    d.push(`Fármaco inicial: ${farmaco}.`, 'Preguntar otra vez por suicidio y citar en 1 semana.');
    r = ['grave', 'Grave: antidepresivo y psicoterapia juntos', C_NARANJA];
  }
  if (v.previo) d.push('Ya respondió a un antidepresivo: ese suele ser la mejor opción' + (v.embarazo ? ', también en el embarazo. Evitar suspenderlo.' : '.'));
  if (v.joven) d.push('Menor de 25 años: los antidepresivos pueden aumentar las ideas suicidas. Verlo cada semana al inicio.');
  if (v.mayor) d.push('60 años o más: empezar con menos y vigilar sodio y caídas. Ver «Depresión en el adulto mayor».');
  d.push('Efectos adversos a las 2 semanas. PHQ-9 a las 4: si mejoró menos de 20 %, subir la dosis o cambiar.');
  return R(r[0], r[1], r[2], d);
}

/* ---------- Tratamiento inicial de la ansiedad ---------- */

const ANS = {
  gad: ['Ansiedad generalizada', 'cognitivo-conductual', ['Escitalopram, 10 a 20 mg al día', 'Duloxetina, 60 a 120 mg', 'Venlafaxina, 75 a 225 mg', 'Sertralina: primera línea en Canadá, sin autorización para esto en Alemania']],
  panico: ['Trastorno de pánico', 'cognitivo-conductual con exposición', ['Sertralina, 50 a 150 mg al día', 'Escitalopram, 10 a 20 mg', 'Venlafaxina, 75 a 225 mg']],
  social: ['Ansiedad social', 'cognitivo-conductual con exposición', ['Sertralina, 50 a 150 mg al día', 'Escitalopram, 10 a 20 mg', 'Venlafaxina, 75 a 225 mg']],
  toc: ['Trastorno obsesivo-compulsivo', 'exposición con prevención del ritual', ['Un ISRS: sertralina, escitalopram, fluoxetina, fluvoxamina o paroxetina.', 'Referir a psiquiatría']],
  tept: ['Estrés postraumático', 'centrada en el trauma', ['Sertralina, fluoxetina, paroxetina o venlafaxina', 'Referir a psiquiatría']]
};

export function ansInicio(v) {
  if (v.peligro) return R('peligro', 'Valoración psiquiátrica hoy', C_ROJO, ['Plan o intención de suicidio, psicosis o manía: no dejarlo solo.', 'No iniciar un antidepresivo antes de esa valoración.']);
  if (v.tipo === 'fobia') return R('fobia', 'Fobia específica: terapia de exposición', C_VERDE, ['Acercarse poco a poco a lo que teme, en la vida real.', 'No necesita fármacos de fondo.', 'Si teme a la sangre o a las agujas, avisar antes de cada procedimiento.']);
  const t = ANS[v.tipo];
  if (!t) return null;
  const d = [`Psicoterapia: ${t[1]}. O fármaco. O los dos.`];
  if (v.embarazo) d.push('<strong>Embarazo o lactancia</strong>: psicoterapia primero si es leve o moderada. Si necesita un fármaco: sertralina, escitalopram o citalopram. Si ya toma otro que le sirve, no suspenderlo sin un plan.');
  else d.push(...t[2]);
  if (v.hta && !v.embarazo && v.tipo !== 'toc') d.push('Presión sin control: dejar venlafaxina' + (v.tipo === 'gad' ? ' y duloxetina' : '') + ' para después.');
  if (v.mayor) d.push('Más de 65 años: escitalopram hasta 10 mg y citalopram hasta 20. Vigilar sodio y caídas.');
  if (v.sangrado) d.push('AINE o antiagregante: retirar el AINE o añadir un inhibidor de la bomba de protones.');
  const lento = v.tipo === 'toc' || v.tipo === 'tept';
  d.push(lento ? 'Empezar con dosis baja. Tarda de 2 a 8 semanas en notarse, y hasta 12 o más en completar el efecto.' : 'Empezar con la mitad de la dosis. Tarda cerca de 2 semanas en notarse, a veces 6.');
  if (v.sustancias) d.push('<strong>Alcohol u otras sustancias</strong>: evitar benzodiacepinas y pregabalina.');
  else d.push(v.tipo === 'tept' ? 'No usar benzodiacepinas: no ayudan en el estrés postraumático.' : v.tipo === 'toc' ? 'No usar clonazepam: no se recomienda aquí.' : 'Benzodiacepinas: solo casos excepcionales, por poco tiempo y con fecha de fin.');
  d.push('Citar cada 2 semanas las primeras 6. ' + (lento ? 'No declararlo un fracaso antes de tiempo.' : 'Sin respuesta a las 4 a 6 semanas: cambiar. Respuesta parcial: subir la dosis.'));
  return R(v.tipo, `${t[0]}: psicoterapia, fármaco o ambos`, v.tipo === 'toc' || v.tipo === 'tept' ? C_AMBAR : C_AZUL, d);
}

/* ---------- Retiro de benzodiacepinas ---------- */

// Miligramos de diazepam que equivalen a 1 mg. De la tabla 3 de [4]: 10 mg de diazepam = 0.5 de clonazepam = 2 de lorazepam = 1 de alprazolam.
const EQUIV = { diazepam: 1, clonazepam: 20, lorazepam: 5, alprazolam: 10 };

export function bzdRetiro(v) {
  if (v.grave) return R('grave', 'Urgencias: abstinencia grave', C_ROJO, ['Convulsión, confusión o alucinaciones al suspender.', 'Dar de nuevo una benzodiacepina y hospitalizar.', 'No usar flumazenil.']);
  const f = EQUIV[v.farmaco];
  if (!f || !num(v.dosis) || v.dosis === 0 || !v.dias || !v.tiempo) return null;
  const eq = v.dosis * f;
  const nivel = eq > 15 ? 'alta' : eq > 10 ? 'moderada' : 'baja';
  const d = [`Toma ${mg(v.dosis)} mg de ${v.farmaco} al día` + (v.farmaco === 'diazepam' ? `: dosis ${nivel}.` : `. Equivale a ${mg(eq)} mg de diazepam: dosis ${nivel}.`)];
  let clave, titulo, color;
  if (v.dias === '3') {
    clave = v.convulsion ? 'previa' : 'sin'; titulo = v.convulsion ? 'Uso esporádico, pero con antecedente grave' : 'Sin riesgo esperado de abstinencia'; color = v.convulsion ? C_NARANJA : C_VERDE;
    d.push('La toma 3 días por semana o menos.' + (v.convulsion ? ' No se espera abstinencia, pero confirmar que ese es el uso real.' : ' Se puede suspender.'));
  } else if (v.tiempo === '1' || (v.tiempo === '2' && nivel === 'baja')) {
    clave = 'bajo'; titulo = 'Riesgo bajo: suspender o retiro corto'; color = C_AZUL;
    d.push('La abstinencia es posible, aunque menos probable.', 'Si aparecen insomnio, temblor o ansiedad: volver a la dosis y bajar poco a poco.');
  } else {
    clave = 'riesgo'; titulo = 'Hay riesgo de abstinencia: retiro gradual'; color = C_NARANJA;
    d.push('<strong>No suspender de golpe.</strong>', `Primer paso: bajar de 5 a 10 %. De ${mg(v.dosis)} mg a entre ${mg(v.dosis * 0.9)} y ${mg(v.dosis * 0.95)} mg al día. Ajustar a la presentación disponible.`, 'Repetir cada 2 a 4 semanas. No pasar de 25 % cada 2 semanas.', 'Si hay síntomas: pausar o bajar más lento.');
    if (v.tiempo === '2') d.push('Menos de 3 meses de uso: puede tolerar un ritmo más rápido.');
  }
  if (v.convulsion) { d.push('<strong>Convulsiones o abstinencia grave previas</strong>: retirar con un especialista, más lento o en el hospital.'); if (clave !== 'previa') color = C_ROJO; }
  if (v.opioides) d.push('<strong>Toma opioides</strong>: riesgo de dejar de respirar. Dosis más baja posible de los dos y ofrecer naloxona.');
  if (v.alcohol) d.push('<strong>Alcohol u otras sustancias</strong>: valorar también esa dependencia. Los dos retiros a la vez son más peligrosos.');
  if (v.mayor) d.push('65 años o más: en la mayoría conviene retirarla. Cambiar a una de acción larga es menos conveniente.');
  if (v.embarazo) d.push('Embarazo: decidir con obstetricia y psiquiatría, pensando en los dos.');
  d.push('Terapia cognitivo-conductual durante el retiro, también para el insomnio. No cambiarla por zolpidem.');
  return R(clave, titulo, color, d, { eq, nivel });
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options, extra = {}) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options], ...extra });
const FREC = [{ value: '0', label: 'Nunca (0)' }, { value: '1', label: 'Varios días (1)' }, { value: '2', label: 'Más de la mitad de los días (2)' }, { value: '3', label: 'Casi todos los días (3)' }];
const OPC = { required: false };

export const calculators = [
  {
    key: 'gad7', title: 'GAD-7', accent: C_AZUL,
    subtitle: 'Tamizaje, gravedad y seguimiento de la ansiedad',
    incompleteMsg: 'Contesta las siete preguntas.',
    fields: [
      { type: 'note', text: 'En las últimas 2 semanas, ¿con qué frecuencia le han molestado estos problemas?' },
      ...GAD.map((t, i) => sel('q' + (i + 1), 'gad-' + (i + 1), `${i + 1}. ${t}`, FREC)),
      n('previo', 'gad-pre', 'GAD-7 al inicio del tratamiento (opcional)', 'ej. 16')
    ],
    compute: v => gad7(v),
    format: r => formatear(r, 'Spitzer 2006 y Cochrane 2025. Con 10 o más detecta 64 % de los casos de ansiedad generalizada. Una escala no hace el diagnóstico.'),
    fragment: r => r.titulo
  },
  {
    key: 'depInicio', title: 'Tratamiento inicial de la depresión', accent: C_TEMA,
    subtitle: 'Adulto: psicoterapia, fármaco o los dos',
    incompleteMsg: 'Elige la gravedad.',
    fields: [
      { type: 'note', text: 'La gravedad se decide con la entrevista: cuántos síntomas, qué tan intensos y cuánto limitan. El PHQ-9 orienta.' },
      chk('peligro', 'dei-pel', 'Plan o intención de suicidio, o no come ni bebe'),
      chk('psicosis', 'dei-psi', 'Delirios o alucinaciones'),
      chk('mania', 'dei-man', 'Ha tenido manía o hipomanía'),
      sel('gravedad', 'dei-gra', 'Gravedad', [{ value: 'leve', label: 'Leve: sigue con su vida, con esfuerzo' }, { value: 'moderada', label: 'Moderada: limita trabajo o familia' }, { value: 'grave', label: 'Grave: casi no puede funcionar' }], OPC),
      chk('embarazo', 'dei-emb', 'Embarazo, posparto o lactancia'),
      chk('previo', 'dei-pre', 'Ya respondió bien a un antidepresivo'),
      chk('joven', 'dei-jov', 'Menor de 25 años'),
      chk('mayor', 'dei-may', '60 años o más')
    ],
    compute: v => depInicio(v),
    format: r => formatear(r, 'CANMAT 2023, CANMAT perinatal 2024 y CANMAT/ISBD 2018.'),
    fragment: r => r.titulo
  },
  {
    key: 'ansInicio', title: 'Tratamiento inicial de la ansiedad', accent: C_VERDE,
    subtitle: 'Según el tipo de ansiedad y los riesgos',
    incompleteMsg: 'Elige el tipo de ansiedad.',
    fields: [
      chk('peligro', 'ani-pel', 'Plan de suicidio, psicosis o manía'),
      sel('tipo', 'ani-tip', '¿A qué le teme?', [
        { value: 'gad', label: 'Se preocupa por todo: generalizada' }, { value: 'panico', label: 'A otra crisis: pánico o agorafobia' }, { value: 'social', label: 'A que lo juzguen: social' },
        { value: 'fobia', label: 'A algo concreto: fobia específica' }, { value: 'toc', label: 'Ideas y rituales: obsesivo-compulsivo' }, { value: 'tept', label: 'Revive un hecho grave: postraumático' }], OPC),
      chk('embarazo', 'ani-emb', 'Embarazo o lactancia'),
      chk('mayor', 'ani-may', 'Más de 65 años'),
      chk('sustancias', 'ani-sus', 'Alcohol u otras sustancias'),
      chk('hta', 'ani-hta', 'Hipertensión sin control'),
      chk('sangrado', 'ani-san', 'AINE, antiagregante o anticoagulante')
    ],
    compute: v => ansInicio(v),
    format: r => formatear(r, 'Dosis de la guía alemana de 2022. Obsesivo-compulsivo y postraumático: guía canadiense de 2014.'),
    fragment: r => r.titulo
  },
  {
    key: 'bzdRetiro', title: 'Retiro de benzodiacepinas', accent: C_AMBAR,
    subtitle: 'Riesgo de abstinencia y primer paso',
    incompleteMsg: 'Completa el fármaco, la dosis, los días y el tiempo.',
    fields: [
      chk('grave', 'bzr-gra', 'Ahora tiene convulsión, confusión o alucinaciones'),
      sel('farmaco', 'bzr-far', 'Fármaco', ['alprazolam', 'clonazepam', 'diazepam', 'lorazepam'].map(x => ({ value: x, label: x[0].toUpperCase() + x.slice(1) })), OPC),
      n('dosis', 'bzr-dos', 'Dosis total al día (mg)', 'ej. 2', null, 'any'),
      sel('dias', 'bzr-dia', 'Días por semana', [{ value: '3', label: '3 o menos' }, { value: '4', label: '4 o más' }], OPC),
      sel('tiempo', 'bzr-tie', 'Desde hace', [{ value: '1', label: 'Menos de 1 mes' }, { value: '2', label: 'De 1 a 3 meses' }, { value: '3', label: '3 meses o más' }], OPC),
      chk('convulsion', 'bzr-con', 'Convulsiones o abstinencia grave en el pasado'),
      chk('opioides', 'bzr-opi', 'Toma opioides'),
      chk('alcohol', 'bzr-alc', 'Consume alcohol u otras sustancias'),
      chk('mayor', 'bzr-may', '65 años o más'),
      chk('embarazo', 'bzr-emb', 'Embarazo')
    ],
    compute: v => bzdRetiro(v),
    format: r => formatear(r, 'Guía conjunta de retiro de benzodiacepinas, 2025. Las equivalencias son aproximadas y varían entre personas.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
