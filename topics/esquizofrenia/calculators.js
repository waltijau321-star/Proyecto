// topics/esquizofrenia/calculators.js - estudio de la primera psicosis, siguiente paso, alarma con clozapina y gravedad del síndrome maligno.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Estudio: tabla 12 de [1] y recuadro de alarma de [5].   Siguiente paso: tabla 13 de [1] y definición de [2].
//   Clozapina: cortes de [2] (programa japonés) y criterios de miocarditis de [4].   Gravedad: recomendaciones de [3].
// Ninguna es una escala validada: ordenan lo que piden las guías.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;

/* ---------- Primera psicosis: qué estudiar ---------- */

export function psicosisEstudio(v) {
  if (!num(v.edad) || v.edad < 1 || v.edad > 120) return null;
  const basicos = 'Biometría, electrolitos, función renal y hepática, prolactina, HbA1c, lípidos, drogas en orina y electrocardiograma.';
  const extra = [];
  const edadRM = v.edad < 12 || v.edad > 40;
  const atipica = v.rapido || v.neuro || v.catatonia || v.fiebre;
  if (atipica) extra.push('Resonancia, electroencefalograma, anticuerpos neuronales y considerar punción lumbar.');
  else if (edadRM || v.cefalea) extra.push('Resonancia de encéfalo.');
  if (v.edad < 12) extra.push('Causas genéticas y metabólicas, con pediatría.');
  if (v.deterioro) extra.push('Prueba cognitiva y, según la historia, estudio de demencia. Descartar delirium.');
  if (v.riesgo) extra.push('VIH, sífilis, hepatitis B y C.');
  if (v.embarazo) extra.push('Prueba de embarazo.');
  if (v.confuso) return R('hoy', 'Puede ser delirium: estudiar hoy en el hospital', C_ROJO, ['Glucosa, oxígeno, temperatura, fármacos y drogas, primero.', basicos, ...extra, 'No atribuirlo a esquizofrenia hasta tener la causa.'], { atipica: true });
  if (atipica) return R('atipica', 'Psicosis atípica: ampliar el estudio hoy', C_ROJO, [basicos, ...extra], { atipica: true });
  if (edadRM || v.cefalea || v.deterioro) return R('ampliar', 'Estudios básicos y algo más', C_AMBAR, [basicos, ...extra], { atipica: false });
  return R('basicos', 'Estudios básicos', C_VERDE, [basicos, ...extra, 'Resonancia: decidir con la persona. Solo en 0.4 % halla la causa.', 'No esperar los resultados para enviarla a psiquiatría.'], { atipica: false });
}

/* ---------- Siguiente paso del antipsicótico ---------- */

export function antipsicoticoPaso(v) {
  if (v.peligro) return R('peligro', 'Primero, la urgencia', C_ROJO, ['Riesgo de suicidio, agitación peligrosa, catatonia o fiebre con rigidez: atender hoy.', 'El cambio de fármaco se decide después.']);
  if (v.intolera) return R('intolera', 'No lo tolera: bajar la dosis o cambiar', C_AMBAR, ['Elegir uno con menos riesgo de ese efecto.', 'No cuenta como falta de respuesta si no llegó a buena dosis.']);
  if (!['si', 'no', 'duda'].includes(v.apego)) return null;
  if (v.apego !== 'si') return R('apego', 'Primero, resolver el apego', C_AMBAR, ['Preguntar sin juicio, revisar costo, horarios y efectos. Medir niveles, si hay.', 'Ofrecer un inyectable de acción prolongada.', 'Aún no se puede llamar resistente.']);
  if (!['baja', 'objetivo', 'maxima'].includes(v.dosis)) return null;
  if (v.dosis === 'baja') return R('dosis', 'Subir a la dosis de tratamiento', C_AZUL, ['Cada 1 a 2 semanas, si la tolera.', 'El tiempo empieza a contar desde esa dosis.']);
  if (!num(v.semanas) || !['nada', 'parcial', 'buena'].includes(v.respuesta)) return null;
  if (v.respuesta === 'buena') return R('seguir', 'Responde: mantener', C_VERDE, ['Al menos 2 años tras un primer episodio.', 'Vigilar peso, glucosa, movimientos y electrocardiograma.']);
  const falla = v.respuesta === 'nada' ? v.semanas >= 2 : v.dosis === 'maxima' && v.semanas >= 2;
  if (!falla) {
    if (v.respuesta === 'parcial' && v.semanas >= 2) return R('subir', 'Respuesta parcial: subir, sin pasar la dosis máxima', C_AZUL, ['Valorar de nuevo tras 2 a 4 semanas a dosis máxima.']);
    return R('esperar', 'Todavía es pronto', C_AZUL, ['Completar al menos 2 semanas con esta dosis.', 'Revisar el estado mental cada semana.']);
  }
  if (!['0', '1', '2'].includes(v.previos)) return null;
  if (v.previos === '0') return R('cambiar', 'Cambiar a otro con distinto mecanismo', C_NARANJA, ['Es el primer fracaso.', 'Un solo antipsicótico. No sumar otro ni pasar la dosis máxima.', 'Considerar un inyectable de acción prolongada.']);
  return R('clozapina', 'Puede ser resistente: valorar clozapina', C_ROJO, [v.semanas < 4 ? 'Antes, completar 4 semanas: es el mínimo de la guía japonesa para llamarla resistente.' : 'Dos fracasos o más, con dosis, tiempo y apego comprobados.', 'Confirmar el diagnóstico y el consumo de sustancias.', 'Psiquiatría, con biometría, troponina y electrocardiograma antes de iniciar.']);
}

/* ---------- Alarma con clozapina ---------- */

export function clozapinaAlarma(v) {
  const a = num(v.neutrofilos) ? v.neutrofilos : null, l = num(v.leucocitos) ? v.leucocitos : null, t = num(v.temp) ? v.temp : null;
  if (t !== null && (t < 30 || t > 45)) return null;
  if (l !== null && a !== null && a > l) return null;
  const f = t !== null && t >= 38;
  const lista2 = [];
  const corazon = v.troponina || v.pecho;
  if (v.choque) lista2.push('Choque, arritmia o bloqueo nuevo: suspender ya, terapia intensiva y ecocardiograma.');
  if (a !== null && a < 500) lista2.push(f ? 'Neutrófilos menores de 500 y fiebre: antibiótico de amplio espectro ya, aislamiento protector y hematología.' : 'Neutrófilos menores de 500: suspender, aislamiento protector y hematología hoy.');
  else if (a !== null && a < 1000) lista2.push(f ? 'Neutrófilos de 500 a 999 y fiebre: suspender, antibiótico y hematología de inmediato.' : 'Neutrófilos menores de 1000: suspender y hematología.');
  else if ((a !== null && a < 1500) || (l !== null && l < 3000)) lista2.push('Neutrófilos menores de 1500 o leucocitos menores de 3000: suspender y consultar hematología.');
  if (v.troponina) lista2.push('Troponina que sube: suspender mientras se aclara, cardiología y ecocardiograma o resonancia. Descartar infarto e infección.');
  else if (v.pecho) lista2.push('Dolor de pecho, disnea o palpitaciones: troponina, proteína C reactiva y electrocardiograma hoy.');
  if (v.intestino) lista2.push('Días sin evacuar con distensión o vómito: puede ser íleo. Imagen y cirugía hoy.');
  if (v.rigidez && f) lista2.push('Fiebre con rigidez: CK y pensar en síndrome neuroléptico maligno.');
  if (f) {
    if (a === null) lista2.push('Fiebre: biometría hoy, sin esperar.');
    if (!corazon && !v.choque) lista2.push('Fiebre: pedir también troponina, proteína C reactiva y electrocardiograma.');
  }
  const suspende = v.choque || v.troponina || (a !== null && a < 1500) || (l !== null && l < 3000);
  if (suspende) return R('suspender', 'Suspender clozapina y actuar hoy', C_ROJO, [...lista2, 'Avisar a psiquiatría: la psicosis puede regresar.'], { suspende: true });
  if (lista2.length) return R('estudiar', 'Estudiar hoy antes de la siguiente dosis', C_NARANJA, lista2, { suspende: false });
  if (a === null) return null;
  return R('seguir', 'Sin alarma con estos datos', C_VERDE, ['Seguir con la vigilancia que toca.', 'Semanas 1 a 4: biometría, troponina y proteína C reactiva cada semana; electrocardiograma cada 2 semanas.', 'Preguntar por fiebre, dolor de pecho y días sin evacuar.'], { suspende: false });
}

/* ---------- Gravedad del síndrome neuroléptico maligno ---------- */

export function snmGravedad(v) {
  if (!num(v.temp) || !num(v.fc) || v.temp < 30 || v.temp > 45 || v.fc < 20 || v.fc > 260 || !['leve', 'moderada', 'grave'].includes(v.rigidez)) return null;
  const n = [v.temp > 40 ? 3 : v.temp >= 38 ? 2 : 1, v.fc > 120 ? 3 : v.fc >= 100 ? 2 : 1, { leve: 1, moderada: 2, grave: 3 }[v.rigidez]];
  const g = Math.max(...n);
  const base = 'Suspender todo antagonista de dopamina, también metoclopramida. Líquidos, enfriar, CK, potasio y creatinina. Buscar infección.';
  const fin = 'Reiniciar un antipsicótico solo tras 2 semanas de resuelto.';
  if (g === 3) return R('grave', 'Grave: terapia intensiva', C_ROJO, [base, 'Lorazepam y considerar dantroleno, bromocriptina o amantadina.', 'Dantroleno no se junta con verapamilo ni diltiazem.', 'Valorar terapia electroconvulsiva pronto.', fin], { nivel: 3 });
  if (g === 2) return R('moderado', 'Moderado: vigilancia estrecha', C_NARANJA, [base, 'Probar lorazepam. Considerar bromocriptina o amantadina.', 'Sin mejoría en 2 a 3 días: terapia electroconvulsiva.', fin], { nivel: 2 });
  return R('leve', 'Leve: aún es una urgencia', C_AMBAR, [base, 'Probar lorazepam y revalorar varias veces al día.', fin], { nivel: 1 });
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options], required: false });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });

export const calculators = [
  {
    key: 'psicosisEstudio', title: 'Primera psicosis: ¿qué estudiar?', accent: C_AZUL,
    subtitle: 'Lo básico y lo que añade cada alarma',
    incompleteMsg: 'Escribe la edad.',
    fields: [
      n('edad', 'psx-eda', 'Edad (años)', '22'),
      chk('confuso', 'psx-con', 'Confuso, o su atención sube y baja'),
      chk('rapido', 'psx-rap', 'Empezó en días o fluctúa'),
      chk('neuro', 'psx-neu', 'Crisis convulsiva o signos neurológicos'),
      chk('catatonia', 'psx-cat', 'Catatonia, o rigidez intensa con poca dosis'),
      chk('fiebre', 'psx-fie', 'Fiebre o enfermedad general'),
      chk('cefalea', 'psx-cef', 'Cefalea o vómito'),
      chk('deterioro', 'psx-det', 'Pérdida de memoria previa'),
      chk('riesgo', 'psx-rie', 'Drogas inyectadas, conducta sexual de riesgo o daño hepático'),
      chk('embarazo', 'psx-emb', 'Puede estar embarazada')
    ],
    compute: v => psicosisEstudio(v),
    format: r => formatear(r, 'Resumen de la guía de Australia y Nueva Zelanda, 2026. Tiroides solo si la historia o la exploración lo sugieren.'),
    fragment: r => r.titulo
  },
  {
    key: 'antipsicoticoPaso', title: 'No mejora: ¿cuál es el siguiente paso?', accent: C_VERDE,
    subtitle: 'Apego, dosis, tiempo y fármacos previos',
    incompleteMsg: 'Completa apego, dosis, semanas, respuesta y fármacos previos.',
    fields: [
      chk('peligro', 'apx-pel', 'Riesgo de suicidio, agitación peligrosa, catatonia o fiebre con rigidez'),
      chk('intolera', 'apx-int', 'Tiene un efecto que no tolera'),
      sel('apego', 'apx-ape', '¿Toma al menos 80 % de las dosis?', [{ value: 'si', label: 'Sí, comprobado' }, { value: 'no', label: 'No' }, { value: 'duda', label: 'No estoy seguro' }]),
      sel('dosis', 'apx-dos', 'Dosis actual', [{ value: 'baja', label: 'De inicio, aún baja' }, { value: 'objetivo', label: 'De tratamiento' }, { value: 'maxima', label: 'Máxima autorizada' }]),
      n('semanas', 'apx-sem', 'Semanas con esa dosis', '3'),
      sel('respuesta', 'apx-res', 'Respuesta', [{ value: 'nada', label: 'Ninguna' }, { value: 'parcial', label: 'Parcial, insuficiente' }, { value: 'buena', label: 'Buena' }]),
      sel('previos', 'apx-pre', 'Otros antipsicóticos que fallaron antes', [{ value: '0', label: 'Ninguno' }, { value: '1', label: 'Uno' }, { value: '2', label: 'Dos o más' }])
    ],
    compute: v => antipsicoticoPaso(v),
    format: r => formatear(r, 'Guía de Australia y Nueva Zelanda, 2026, y guía japonesa, 2022. La decisión es de psiquiatría y de la persona.'),
    fragment: r => r.titulo
  },
  {
    key: 'clozapinaAlarma', title: 'Clozapina: ¿hay alarma?', accent: C_ROJO,
    subtitle: 'Neutrófilos, fiebre, corazón e intestino',
    incompleteMsg: 'Escribe los neutrófilos o marca un síntoma. Los neutrófilos no pueden ser más que los leucocitos.',
    fields: [
      n('neutrofilos', 'clz-neu', 'Neutrófilos (por mm³)', '3200', 'clz1'),
      n('leucocitos', 'clz-leu', 'Leucocitos (por mm³)', '6000', 'clz1'),
      n('temp', 'clz-tem', 'Temperatura (°C)', '36.6', null, '0.1'),
      chk('choque', 'clz-cho', 'Choque, arritmia o bloqueo nuevo'),
      chk('troponina', 'clz-tro', 'Troponina que sube'),
      chk('pecho', 'clz-pec', 'Dolor de pecho, disnea o palpitaciones'),
      chk('intestino', 'clz-int', 'Sin evacuar, con distensión o vómito'),
      chk('rigidez', 'clz-rig', 'Rigidez')
    ],
    compute: v => clozapinaAlarma(v),
    format: r => formatear(r, 'Cortes de neutrófilos del programa japonés, 2022; corazón, consenso de Wagner y colaboradores, 2026. Usa los cortes de tu hospital si son otros.'),
    fragment: r => r.titulo
  },
  {
    key: 'snmGravedad', title: 'Síndrome neuroléptico maligno: gravedad', accent: C_NARANJA,
    subtitle: 'Temperatura, pulso y rigidez',
    incompleteMsg: 'Escribe temperatura y pulso, y elige la rigidez.',
    fields: [
      n('temp', 'snm-tem', 'Temperatura (°C)', '38.9', 'snm1', '0.1'),
      n('fc', 'snm-fc', 'Pulso (por minuto)', '112', 'snm1'),
      sel('rigidez', 'snm-rig', 'Rigidez, catatonia o confusión', [{ value: 'leve', label: 'Leve' }, { value: 'moderada', label: 'Moderada' }, { value: 'grave', label: 'Grave o coma' }])
    ],
    compute: v => snmGravedad(v),
    format: r => formatear(r, 'Rogers y colaboradores, 2023. Si los datos no coinciden, se toma el peor. No sirve para hacer el diagnóstico.'),
    fragment: r => r.titulo
  }
];
