// topics/depresion-adulto-mayor/calculators.js - PHQ-9, GDS-15, elección del antidepresivo y siguiente paso.
// Fuentes (los números son los de bibliografia[] en content.js):
//   PHQ-9: cortes de gravedad [10], corte de tamizaje [4], respuesta y remisión [2].
//   GDS-15: reactivos [11], corte de 5 [4]; en la demencia pierde exactitud [7].
//   Elección: [1][2][3][5][6][9]. Siguiente paso y duración: [1][2].

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_TEMA = '#5a4e7c';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const CRISIS = 'Preguntar hoy por deseo de morir, plan, medios e intención. Con plan o intención: no dejarlo solo y valoración urgente.';

/* ---------- PHQ-9 ---------- */

const PHQ = [
  'Poco interés o placer en hacer cosas', 'Sentirse decaído, deprimido o sin esperanza', 'Dificultad para dormir, o dormir demasiado',
  'Cansancio o poca energía', 'Poco apetito, o comer en exceso', 'Sentirse mal consigo mismo, o que ha fallado',
  'Dificultad para concentrarse', 'Moverse o hablar muy lento, o estar muy inquieto', 'Pensar que estaría mejor muerto o en hacerse daño'
];

export function phq9(v) {
  const x = PHQ.map((_, i) => v['p' + (i + 1)]).map(a => (a === '' || a == null ? null : Number(a)));
  if (x.some(a => a === null || !(a >= 0 && a <= 3))) return null;
  if (num(v.previo) && v.previo > 27) return R('invalido', 'El puntaje previo va de 0 a 27', C_AMBAR, ['Corregirlo para calcular el cambio.'], { total: null });
  const total = x.reduce((a, b) => a + b, 0);
  const [clave, texto, color] = total >= 20 ? ['grave', 'síntomas graves', C_ROJO] : total >= 15 ? ['modgrave', 'síntomas moderadamente graves', C_NARANJA]
    : total >= 10 ? ['moderada', 'síntomas moderados', C_AMBAR] : total >= 5 ? ['leve', 'síntomas leves', C_AZUL] : ['minima', 'síntomas mínimos', C_VERDE];
  const d = [];
  if (x[8] > 0) d.push('<strong>Pregunta 9 positiva.</strong> ' + CRISIS);
  const n = x.filter((a, i) => a >= 2 || (i === 8 && a >= 1)).length;
  if ((x[0] >= 2 || x[1] >= 2) && n >= 5) d.push(`Cuenta ${n} síntomas, con ánimo bajo o falta de interés la mayoría de los días: compatible con depresión mayor. Confirmar con la entrevista.`);
  if (num(v.previo) && v.previo > 0) {
    const m = Math.round((v.previo - total) / v.previo * 100);
    d.push(m < 0 ? `Empeoró respecto al puntaje previo (${v.previo}).` : `Mejoró ${m} % respecto al previo (${v.previo}): ` + (total <= 4 ? 'remisión.' : m >= 50 ? 'respuesta, sin remisión.' : m >= 20 ? 'mejoría temprana, aún sin respuesta.' : 'sin mejoría importante.'));
  } else d.push(total >= 10 ? 'Tamizaje positivo (10 o más): completar la entrevista, buscar otras causas y descartar trastorno bipolar.' : 'Tamizaje negativo (menos de 10). Si la sospecha sigue, entrevistar de todos modos.');
  if (total >= 5 && total < 10) d.push('Si se confirma una depresión leve: psicoterapia primero.');
  if (total >= 10 && total < 15) d.push('Si se confirma: psicoterapia o antidepresivo.');
  if (total >= 15) d.push('Si se confirma: valorar antidepresivo y psicoterapia juntos. Buscar psicosis y si come y bebe.');
  return R(clave, `PHQ-9: ${total} de 27, ${texto}`, x[8] > 0 ? C_ROJO : color, d, { total, n, suicidio: x[8] > 0 });
}

/* ---------- GDS-15 ---------- */

// [texto, respuesta que suma un punto]
const GDS = [
  ['¿Está básicamente satisfecho con su vida?', 'no'], ['¿Ha dejado muchas de sus actividades e intereses?', 'si'], ['¿Siente que su vida está vacía?', 'si'],
  ['¿Se aburre con frecuencia?', 'si'], ['¿Está de buen ánimo la mayor parte del tiempo?', 'no'], ['¿Teme que le vaya a pasar algo malo?', 'si'],
  ['¿Se siente feliz la mayor parte del tiempo?', 'no'], ['¿Se siente desamparado con frecuencia?', 'si'], ['¿Prefiere quedarse en casa a salir y hacer cosas nuevas?', 'si'],
  ['¿Siente que tiene más problemas de memoria que la mayoría?', 'si'], ['¿Piensa que es maravilloso estar vivo?', 'no'], ['¿Siente que no vale nada como está ahora?', 'si'],
  ['¿Se siente lleno de energía?', 'no'], ['¿Siente que su situación no tiene esperanza?', 'si'], ['¿Piensa que la mayoría está mejor que usted?', 'si']
];

export function gds15(v) {
  const x = GDS.map((_, i) => v['g' + (i + 1)]);
  if (x.some(a => a !== 'si' && a !== 'no')) return null;
  const total = x.filter((a, i) => a === GDS[i][1]).length;
  const d = [];
  if (v.demencia) d.push('Con demencia la GDS-15 pierde exactitud (sensibilidad de 65 %): usar la escala de Cornell con el cuidador.');
  if (total >= 5) d.push('Positiva (5 o más): entrevista completa, gravedad y otras causas.', CRISIS);
  else d.push('Negativa (menos de 5).' + (v.demencia ? ' Aquí no descarta una depresión.' : ' Si la sospecha sigue, entrevistar de todos modos.'));
  if (x[13] === 'si' || x[11] === 'si') d.push('Expresa desesperanza o que no vale nada: explorar ideas de suicidio aunque el total sea bajo.');
  d.push('La escala no pregunta por suicidio de forma directa: hacerlo siempre.');
  return R(total >= 5 ? 'positiva' : 'negativa', `GDS-15: ${total} de 15, ${total >= 5 ? 'positiva' : 'negativa'}`, total >= 5 ? C_NARANJA : v.demencia ? C_AMBAR : C_VERDE, d, { total });
}

/* ---------- Elegir el antidepresivo ---------- */

export function antidepElegir(v) {
  if (v.bipolar) return R('bipolar', 'No iniciar un antidepresivo solo', C_ROJO, ['Historia de manía o hipomanía: puede desencadenar un episodio de manía.', 'Referir a psiquiatría.']);
  const d = [];
  if (v.psicosis) d.push('<strong>Psicosis</strong>: el antidepresivo solo no basta. Añadir un antipsicótico atípico o valorar terapia electroconvulsiva. Hospitalizar.');
  if (v.imao) d.push('<strong>IMAO en las últimas 2 semanas</strong>: no iniciar todavía. Riesgo de síndrome serotoninérgico.');
  // Candidato inicial, por orden: sodio, dolor, insomnio con pérdida de peso, y si nada aplica, un ISRS.
  let op, clave;
  const duloNo = v.renal || v.higado;
  if (v.sodio) { op = 'mirtazapina, 15 mg por la noche'; clave = 'mirtazapina'; }
  else if (v.dolor && !duloNo && !v.hta && !v.sangrado) { op = 'duloxetina, 20 a 30 mg al día, hasta 60'; clave = 'duloxetina'; }
  else if (v.peso || v.sangrado) { op = 'mirtazapina, 15 mg por la noche'; clave = 'mirtazapina'; }
  else { op = v.qt ? 'sertralina, 25 mg al día, y subir a 50 o más' : 'sertralina, 25 mg al día, o escitalopram, 5 a 10 mg'; clave = 'isrs'; }
  if (v.sodio) d.push('Sodio bajo o tiazida: los ISRS y los IRSN pueden bajar más el sodio. Mirtazapina parece más segura, pero no está libre de riesgo. Medir sodio antes y en las primeras semanas.');
  if (v.sangrado) d.push('AINE, antiagregante, anticoagulante o úlcera: un ISRS o un IRSN aumenta el sangrado. Si se usa, retirar el AINE o añadir un IBP.');
  if (v.qt) d.push('QT largo o fármacos que lo prolongan: evitar citalopram, escitalopram y tricíclicos. Pedir electrocardiograma.');
  if (v.convulsion) d.push('Riesgo de convulsiones: no usar bupropión.');
  if (v.hta) d.push('Hipertensión sin control: evitar venlafaxina y duloxetina hasta controlarla.');
  if (v.renal) d.push('Depuración menor de 30 mL/min: evitar duloxetina.');
  if (v.higado) d.push('Enfermedad hepática: evitar duloxetina y agomelatina, y vigilar las pruebas hepáticas.');
  if (v.dolor) d.push(clave === 'duloxetina' ? 'Dolor crónico: la duloxetina trata las dos cosas.' : 'Dolor crónico: la duloxetina ayudaría, pero aquí pesa más otro riesgo. Tratar el dolor aparte.');
  if (v.peso) d.push(clave === 'mirtazapina' ? 'Insomnio y pérdida de peso: la mirtazapina mejora el sueño y el apetito.' : 'Insomnio y pérdida de peso: la mirtazapina es una alternativa.');
  if (v.caidas) d.push('Caídas: todos los antidepresivos aumentan el riesgo. Si es leve, psicoterapia antes que fármacos. Evitar tricíclicos, medir la presión de pie y retirar otros sedantes.');
  if (v.demencia) d.push('Demencia: los antidepresivos no han demostrado ventaja sobre las medidas sin fármacos. Empezar por estas.');
  d.push('Evitar paroxetina, amitriptilina e imipramina.', 'Revisar a las 4 a 6 semanas y subir hasta la dosis plena si no ha remitido.');
  const alto = v.psicosis || v.imao;
  return R(v.imao ? 'imao' : v.psicosis ? 'psicosis' : clave, v.imao ? 'Esperar 2 semanas sin IMAO' : `Opción inicial: ${op}`, alto ? C_ROJO : clave === 'isrs' ? C_VERDE : C_AZUL, d, { opcion: clave });
}

/* ---------- Siguiente paso ---------- */

export function antidepPaso(v) {
  if (v.peligro) return R('peligro', 'Valoración psiquiátrica hoy', C_ROJO, ['Plan o intención de suicidio, psicosis, o no come ni bebe.', 'Terapia electroconvulsiva como primera opción si hay peligro para la vida.']);
  if (![v.semanas, v.previo, v.actual].every(num) || v.previo === 0) return null;
  if (v.previo > 27 || v.actual > 27) return R('invalido', 'El PHQ-9 va de 0 a 27', C_AMBAR, ['Corregir los puntajes.']);
  const m = Math.round((v.previo - v.actual) / v.previo * 100);
  const cab = m < 0 ? 'Empeoró respecto al inicio.' : `Mejoría de ${m} %.`;
  if (v.actual <= 4) {
    if (!v.episodios) return R('faltaEpisodios', 'Remisión', C_VERDE, [cab, 'Elegir el número de episodios para saber cuánto tiempo mantener el tratamiento.'], { m });
    const t = v.episodios === '3' || v.grave ? ['3 años o más, a veces de por vida', 'm3'] : v.episodios === '2' ? ['de 1 a 2 años', 'm2'] : ['al menos 1 año', 'm1'];
    return R(t[1], `Remisión: mantener ${t[0]}`, C_VERDE, [cab, 'Seguir con la misma dosis que funcionó.', 'Después, bajar poco a poco durante semanas o meses.', 'Tratar los síntomas que queden: aumentan las recaídas.'], { m });
  }
  if (v.intolerancia) return R('intolerancia', 'Cambiar por mala tolerancia', C_AMBAR, [cab, 'Elegir otro de primera línea según el efecto que tuvo.', 'Si el efecto es confusión o una caída, medir el sodio hoy.', 'No suspender de golpe, salvo un efecto grave.'], { m });
  const fallos = v.fallos === '' || v.fallos == null ? 0 : Number(v.fallos);
  if (v.semanas < 4) return R('esperar', 'Aún es pronto', C_AZUL, [cab, 'Completar 4 semanas con la dosis actual antes de decidir.', 'Vigilar las ideas de suicidio: las primeras semanas son de más riesgo.', 'Confirmar que lo toma.'], { m });
  if (!v.maxima) return R('subir', 'Subir la dosis', C_AMBAR, [cab, m < 20 ? 'Menos de 20 % a las 4 semanas: es poco probable que responda sin un cambio.' : 'Va mejorando, pero la meta es la remisión.', 'Confirmar que lo toma y revisar el diagnóstico.', 'Añadir psicoterapia. Medir otra vez en 4 semanas.'], { m });
  if (v.semanas < 8) return R('completar', 'Completar 8 semanas', C_AZUL, [cab, 'Ya está en la dosis máxima tolerada. Medir de nuevo a las 8 semanas.', 'Añadir psicoterapia si no la tiene.'], { m });
  if (fallos >= 1) return R('resistente', 'Depresión resistente: añadir y referir', C_ROJO, [cab, 'Dos fármacos adecuados sin remisión.', 'Opción preferida en el mayor: añadir aripiprazol, 2 a 5 mg al día. Vigilar acatisia, rigidez y caídas.', 'Añadir bupropión es similar en eficacia, con más caídas.', 'Si falla: terapia electroconvulsiva o estimulación magnética.', 'Volver a pensar en trastorno bipolar, demencia, tiroides y alcohol.'], { m });
  return m >= 25
    ? R('parcial', 'Respuesta incompleta: añadir o cambiar', C_NARANJA, [cab, 'Si lo tolera bien, se puede añadir otro tratamiento: psicoterapia, o un fármaco con apoyo de psiquiatría.', 'La alternativa es cambiar a un IRSN o a mirtazapina.'], { m })
    : R('cambiar', 'Cambiar de antidepresivo', C_NARANJA, [cab, 'Sin respuesta tras 8 semanas con la dosis máxima tolerada.', 'Pasar a un IRSN, o a mirtazapina o bupropión.', 'Bajar uno mientras se sube el otro, salvo con un IMAO.'], { m });
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });
const FREC = [{ value: '0', label: 'Nunca (0)' }, { value: '1', label: 'Varios días (1)' }, { value: '2', label: 'Más de la mitad de los días (2)' }, { value: '3', label: 'Casi todos los días (3)' }];
const SINO = [{ value: 'si', label: 'Sí' }, { value: 'no', label: 'No' }];

export const calculators = [
  {
    key: 'phq9', title: 'PHQ-9', accent: C_TEMA,
    subtitle: 'Tamizaje, gravedad y seguimiento de la depresión',
    incompleteMsg: 'Contesta las nueve preguntas.',
    fields: [
      { type: 'note', text: 'En las últimas 2 semanas, ¿con qué frecuencia le han molestado estos problemas?' },
      ...PHQ.map((t, i) => sel('p' + (i + 1), 'phq-' + (i + 1), `${i + 1}. ${t}`, FREC)),
      { ...n('previo', 'phq-pre', 'PHQ-9 al inicio del tratamiento (opcional)', 'ej. 18'), required: false }
    ],
    compute: v => phq9(v),
    format: r => formatear(r, 'Kroenke 2001, USPSTF 2023 y CANMAT 2023. Una escala no hace el diagnóstico.'),
    fragment: r => r.titulo
  },
  {
    key: 'gds15', title: 'GDS-15', accent: C_AZUL,
    subtitle: 'Escala de Depresión Geriátrica, versión de 15 preguntas',
    incompleteMsg: 'Contesta las quince preguntas.',
    fields: [
      { type: 'note', text: 'Pensando en la última semana. Se puede leer en voz alta.' },
      ...GDS.map(([t], i) => sel('g' + (i + 1), 'gdq-' + (i + 1), `${i + 1}. ${t}`, SINO)),
      chk('demencia', 'gdq-dem', 'Tiene demencia')
    ],
    compute: v => gds15(v),
    format: r => formatear(r, 'Corte de 5: USPSTF 2023. En la valoración geriátrica de personas con cáncer se ha usado 6.'),
    fragment: r => r.titulo
  },
  {
    key: 'antidepElegir', title: 'Elegir el antidepresivo', accent: C_VERDE,
    subtitle: 'Según los riesgos y los síntomas acompañantes',
    fields: [
      { type: 'note', text: 'Marca lo que aplique. Si no marcas nada, muestra la opción habitual.' },
      chk('bipolar', 'ade-bip', 'Ha tenido manía o hipomanía'),
      chk('psicosis', 'ade-psi', 'Delirios o alucinaciones'),
      chk('imao', 'ade-ima', 'Tomó un IMAO en las últimas 2 semanas'),
      chk('sodio', 'ade-sod', 'Sodio bajo, hiponatremia previa o tiazida'),
      chk('sangrado', 'ade-san', 'AINE, antiagregante, anticoagulante o úlcera'),
      chk('qt', 'ade-qt', 'QT largo o fármacos que lo prolongan'),
      chk('convulsion', 'ade-con', 'Epilepsia o riesgo de convulsiones'),
      chk('hta', 'ade-hta', 'Hipertensión sin control'),
      chk('renal', 'ade-ren', 'Depuración menor de 30 mL/min'),
      chk('higado', 'ade-hig', 'Enfermedad hepática'),
      chk('dolor', 'ade-dol', 'Dolor crónico'),
      chk('peso', 'ade-pes', 'Insomnio y pérdida de peso'),
      chk('caidas', 'ade-cai', 'Caídas previas'),
      chk('demencia', 'ade-dem', 'Demencia')
    ],
    compute: v => antidepElegir(v),
    format: r => formatear(r, 'El orden entre riesgos es una ayuda práctica, no una regla de las guías. Revisar siempre las interacciones.'),
    fragment: r => r.titulo
  },
  {
    key: 'antidepPaso', title: 'Siguiente paso del tratamiento', accent: C_AMBAR,
    subtitle: 'Esperar, subir, cambiar, añadir o mantener',
    incompleteMsg: 'Escribe las semanas y los dos puntajes del PHQ-9.',
    fields: [
      chk('peligro', 'adp-pel', 'Plan de suicidio, psicosis, o no come ni bebe'),
      { ...n('semanas', 'adp-sem', 'Semanas con la dosis actual', 'ej. 5'), required: false },
      { ...n('previo', 'adp-pre', 'PHQ-9 al inicio', 'ej. 18', 'a'), required: false },
      { ...n('actual', 'adp-act', 'PHQ-9 de hoy', 'ej. 12', 'a'), required: false },
      chk('maxima', 'adp-max', 'Ya está en la dosis máxima que tolera'),
      chk('intolerancia', 'adp-int', 'No tolera el fármaco'),
      { ...sel('fallos', 'adp-fal', 'Fármacos previos que fallaron con dosis y tiempo adecuados', [{ value: '0', label: 'Ninguno' }, { value: '1', label: 'Uno' }, { value: '2', label: 'Dos o más' }]), required: false },
      { ...sel('episodios', 'adp-epi', 'Episodios de depresión en su vida', [{ value: '1', label: 'Este es el primero' }, { value: '2', label: 'Este es el segundo' }, { value: '3', label: 'Tres o más' }]), required: false },
      chk('grave', 'adp-gra', 'Episodio muy grave o que necesitó terapia electroconvulsiva')
    ],
    compute: v => antidepPaso(v),
    format: r => formatear(r, 'Srifuengfung 2023, CANMAT 2023 y guía india de 2018.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
