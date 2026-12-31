// tests.js — smoke tests sin framework: corren en el navegador real, contra los módulos
// reales de la app (no mocks). Se abren en tests.html. No hay Node/Python en este entorno,
// así que en vez de Jest/Vitest esto es un runner mínimo casero.
//
// Cómo agregar una prueba nueva: llama a test('nombre descriptivo', () => { ...assert...(); }).
// Si la lógica que quieres probar vive en una función interna no exportada, expórtala (como se
// hizo con mergeValue en cloud-sync.js y checkPasswordRules en auth.js) — exportar una función
// pura para poder probarla no cambia su comportamiento en la app real.

const results = [];
// tests.html comparte origen (y localStorage) con la app en localhost, y las pruebas que abren
// calculadoras o protocolos cuentan usos de "Tus herramientas". Lo que habia se guarda antes de
// correr y se repone al terminar, para no dejarle a quien prueba sugerencias inventadas.
const HERR_CLAVES = ['rm:herramientas', 'rm:herramientas-uso', 'rm:herramientas-descartadas'];
const HERR_PREVIAS = HERR_CLAVES.map(k => [k, localStorage.getItem(k)]);
function reponerHerramientas() {
  HERR_PREVIAS.forEach(([k, v]) => { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); });
}

function test(name, fn) {
  try {
    fn();
    results.push({ name, pass: true });
  } catch (e) {
    results.push({ name, pass: false, error: e.message });
  }
}

// JSON.stringify normal depende del orden de las llaves; para comparar objetos como valores
// (no como estructuras serializadas) hay que ordenarlas recursivamente antes de comparar.
function stableStringify(v) {
  if (Array.isArray(v)) return '[' + v.map(stableStringify).join(',') + ']';
  if (v && typeof v === 'object') {
    return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + stableStringify(v[k])).join(',') + '}';
  }
  return JSON.stringify(v);
}
function assertEqual(actual, expected, msg) {
  const a = stableStringify(actual), e = stableStringify(expected);
  if (a !== e) throw new Error(`${msg ? msg + ': ' : ''}esperado ${e}, obtuve ${a}`);
}
function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'la condición es falsa');
}

async function run() {
  /* ---------------- Sincronización (engine/cloud-sync.js) ---------------- */
  const { syncGet, syncSet, mergeValue, clearLocalData, strategyFor } = await import('./engine/cloud-sync.js');

  test('sync: round-trip de un valor escalar', () => {
    syncSet('rm:test-scalar', 'hola');
    assertEqual(syncGet('rm:test-scalar', ''), 'hola');
  });

  test('sync: round-trip de un objeto', () => {
    syncSet('rm:test-obj', { a: 1, b: 2 });
    assertEqual(syncGet('rm:test-obj', {}), { a: 1, b: 2 });
  });

  test('merge: quiz-progress toma el máximo de correctas e incorrectas por tema', () => {
    const local = { sepsis: { correct: 5, incorrect: 2 } };
    const cloud = { sepsis: { correct: 3, incorrect: 4 } };
    assertEqual(mergeValue('rm:quiz-progress', local, cloud), { sepsis: { correct: 5, incorrect: 4 } });
  });

  test('merge: fichas toma la caja más alta (empate: el next más reciente)', () => {
    const local = { 0: { box: 3, next: 1000 } };
    const cloud = { 0: { box: 4, next: 500 } };
    assertEqual(mergeValue('flashcard-progress:sepsis', local, cloud), { 0: { box: 4, next: 500 } });
  });

  test('merge: los fármacos marcados para la nota de VPO se unen entre dispositivos', () => {
    // Acumulativo, no "gana la nube": marcar en el celular y en la computadora debe sumar.
    assertEqual(mergeValue('rm:vpo:farmacos', { apixaban: true }, { isglt2: true }),
      { apixaban: true, isglt2: true });
  });

  test('merge: los estudios marcados para la nota de VPO se unen entre dispositivos', () => {
    assertEqual(mergeValue('rm:vpo:estudios', { ecg: true }, { biomarcadores: true }),
      { ecg: true, biomarcadores: true });
  });

  test('merge: la pestaña activa de VPO es escalar, no un mapa de banderas', () => {
    assertEqual(mergeValue('rm:vpo:tab', 'escalas', 'farmacos'), 'farmacos');
  });

  test('merge: las escalas calculadas de VPO son escalares (foto de un paciente, no un acumulado)', () => {
    const local = { leeindex: { titulo: 'Índice de Lee (RCRI)', frase: 'grupo III', ts: 1 } };
    const nube = { ariscat: { titulo: 'ARISCAT', frase: '40 puntos', ts: 2 } };
    assertEqual(mergeValue('rm:vpo:escalas', local, nube), nube);
  });

  test('merge: la ruta perioperatoria es escalar, no se unen dos caminos distintos', () => {
    // Unir dos recorridos daría ramas contradictorias: gana el último dispositivo, entero.
    const local = { camino: [{ paso: 'urgencia', label: 'Emergencia' }], veredicto: 'emergencia' };
    const nube = { camino: [{ paso: 'urgencia', label: 'Sensible al tiempo o electiva' }], veredicto: null };
    assertEqual(mergeValue('rm:vpo:ruta', local, nube), nube);
  });

  test('merge: temas repasados es un OR booleano entre dispositivos', () => {
    const local = { sepsis: true };
    const cloud = { 'cirrosis-hepatica': true };
    assertEqual(mergeValue('rm:topics-reviewed', local, cloud), { sepsis: true, 'cirrosis-hepatica': true });
  });

  test('merge: valor escalar prefiere la nube si no está vacía, si no conserva lo local', () => {
    assertEqual(mergeValue('rm:exam-date', '2026-01-01', '2026-02-01'), '2026-02-01');
    assertEqual(mergeValue('rm:exam-date', '2026-01-01', ''), '2026-01-01');
  });

  // El calendario de repaso del banco de preguntas se fusiona como las fichas, elemento por
  // elemento. Como escalar (lo que era antes), practicar en dos dispositivos hacia que el
  // documento de la nube pisara entero el calendario local y se perdiera el avance del dia.
  test('merge: el repaso espaciado del quiz se fusiona por pregunta, no en bloque', () => {
    const local = { aaa: { box: 4, next: 100 }, bbb: { box: 1, next: 0 } };
    const nube = { aaa: { box: 2, next: 50 }, ccc: { box: 3, next: 70 } };
    const m = mergeValue('rm:quiz-srs:neumonia', local, nube);
    assertEqual(m.aaa.box, 4);
    assertEqual(m.bbb.box, 1);
    assertEqual(m.ccc.box, 3);
  });

  test('sesion: al cerrar sesion se borra el progreso local y se conserva "recordar usuario"', () => {
    localStorage.setItem('rm:remember-user', 'true');
    syncSet('rm:quiz-progress', { tema: { correct: 3, incorrect: 1 } });
    syncSet('flashcard-progress:tema', { 0: { box: 4, next: 0 } });
    clearLocalData();
    assertEqual(localStorage.getItem('rm:quiz-progress'), null);
    assertEqual(localStorage.getItem('flashcard-progress:tema'), null);
    assertEqual(localStorage.getItem('rm:remember-user'), 'true');
    // El espejo en memoria tambien tiene que vaciarse: si no, el residente que entra despues
    // en la misma tablet seguiria leyendo lo del anterior aunque localStorage ya este limpio.
    assertEqual(syncGet('rm:quiz-progress', null), null);
    localStorage.removeItem('rm:remember-user');
  });

  localStorage.removeItem('rm:test-scalar');
  localStorage.removeItem('rm:test-obj');

  /* ---------------- Examen a medias (engine/en-curso.js) ---------------- */
  // Cerrar el banco en la pregunta 10 de 35 y volver lo mandaba a la 1 (10 dic 2026).
  const enCurso = await import('./engine/en-curso.js');
  const bancoEC = [
    { q: 'Uno', options: ['a', 'b'], correct: 0 },
    { type: 'cascade', vignette: 'Caso', steps: [{ q: 'Paso 1', options: ['a', 'b'], correct: 1 }] },
    { q: 'Tres', options: ['a', 'b'], correct: 1 },
    { q: 'Cuatro', options: ['a', 'b'], correct: 0 }
  ];
  const mazoEC = [bancoEC[2], bancoEC[0], bancoEC[3], bancoEC[1]];

  test('en curso: una sesion guardada se reanuda en la misma pregunta y con el mismo orden', () => {
    const s = enCurso.sesionDeQuiz(mazoEC, bancoEC, 2, 1, { fichasCerradasAlEmpezar: true });
    const r = enCurso.restaurarQuiz(JSON.parse(JSON.stringify(s)), bancoEC);
    assert(r, 'no se pudo reanudar');
    assertEqual(r.qIndex, 2);
    assertEqual(r.score, 1);
    assert(r.deck.every((it, i) => it === mazoEC[i]), 'el orden del mazo cambio');
    assertEqual(r.fichasCerradasAlEmpezar, true);
  });

  test('en curso: si el banco cambio desde que se empezo, la sesion se descarta', () => {
    const s = enCurso.sesionDeQuiz(mazoEC, bancoEC, 2, 1);
    const reescrito = bancoEC.map((it, i) => (i === 2 ? { ...it, q: 'Tres, reescrita' } : it));
    assertEqual(enCurso.restaurarQuiz(s, reescrito), null);
    assertEqual(enCurso.restaurarQuiz(s, bancoEC.concat([{ q: 'Nueva', options: ['a'], correct: 0 }])), null);
  });

  test('en curso: no se reanuda una sesion sin contestar, terminada o con indices malos', () => {
    assertEqual(enCurso.restaurarQuiz(enCurso.sesionDeQuiz(mazoEC, bancoEC, 0, 0), bancoEC), null);
    assertEqual(enCurso.restaurarQuiz(enCurso.sesionDeQuiz(mazoEC, bancoEC, 4, 3), bancoEC), null);
    const s = enCurso.sesionDeQuiz(mazoEC, bancoEC, 2, 1);
    assertEqual(enCurso.restaurarQuiz({ ...s, orden: [0, 0, 1, 2] }, bancoEC), null);
    assertEqual(enCurso.restaurarQuiz(null, bancoEC), null);
  });

  test('en curso: el examen simulado rehace su mazo y rechaza una pregunta que cambio', () => {
    const cand = bancoEC.map((q, i) => ({ ...q, topicId: 'tema', srsIndex: i }));
    const deck = [cand[3], cand[1]];
    const items = enCurso.itemsDeExamen(deck);
    const rehecho = enCurso.reconstruirMazo(JSON.parse(JSON.stringify(items)), cand);
    assert(rehecho && rehecho[0] === cand[3] && rehecho[1] === cand[1], 'no rehizo el mazo');
    const cambiada = cand.map((q, i) => (i === 3 ? { ...q, q: 'Otra' } : q));
    assertEqual(enCurso.reconstruirMazo(items, cambiada), null);
    assertEqual(enCurso.reconstruirMazo(items, cand.slice(0, 2)), null);
  });

  test('en curso: guardar y borrar pasan por la sincronizacion, y lo terminado no se lee', () => {
    enCurso.guardarExamenEnCurso({ items: [['t', 0, 'x']], qIndex: 0, score: 0 });
    assert(enCurso.leerExamenEnCurso(), 'no se leyo lo guardado');
    enCurso.guardarExamenEnCurso({ items: [['t', 0, 'x']], qIndex: 1, score: 1 });
    assertEqual(enCurso.leerExamenEnCurso(), null);
    enCurso.borrarExamenEnCurso();
    assertEqual(syncGet(enCurso.EXAMEN_KEY, null), null);
    enCurso.guardarQuizEnCurso('tema-prueba', { qIndex: 1 });
    enCurso.borrarQuizEnCurso('tema-prueba');
    assertEqual(enCurso.leerQuizEnCurso('tema-prueba'), null);
    assertEqual(strategyFor(enCurso.EXAMEN_KEY), 'scalar');
    assertEqual(strategyFor('rm:quiz-en-curso:tema'), 'scalar');
  });
  localStorage.removeItem(enCurso.EXAMEN_KEY);
  localStorage.removeItem('rm:quiz-en-curso:tema-prueba');

  /* ---------------- Inicio sin contadores de cobertura (10 dic 2026) ---------------- */
  const { temarioBlocks: bloquesSinR1 } = await import('./topics/temario-index.js');
  test('temario: ya no hay bloque R1 de acceso rapido', () => {
    assert(!bloquesSinR1.some(b => b.quickAccess || b.title === 'R1'), 'el bloque R1 volvio');
  });

  /* ---------------- Repetición espaciada de preguntas (engine/quiz-srs.js) ---------------- */
  const { updateQuizSRS, dueQuestionIndices, loadQuizSRS, isQuizCompleted, remainingToComplete, questionId, answeredCount, answeredBreakdown } = await import('./engine/quiz-srs.js');
  const T = 'rm-test-topic';
  // Banco de prueba. La segunda pregunta está escrita sin acentos y con entidad HTML a
  // propósito: la mitad de la biblioteca está así, y la corrección ortográfica pendiente no
  // debe borrarle el progreso a nadie.
  const QZ = [
    { q: '¿Cuál es el umbral de CURB-65 para ingresar al paciente?', options: ['a', 'b', 'c', 'd'], correct: 0 },
    { q: 'Que define una APNEA en un estudio de sue&#241;o?', options: ['a', 'b', 'c', 'd'], correct: 1 },
    { q: 'Tercera pregunta del banco de prueba', options: ['a', 'b', 'c', 'd'], correct: 2 },
    { type: 'cascade', vignette: 'Varón de 62 años con disnea de 3 días', steps: [{ q: 'Primer paso del caso', options: ['a', 'b'], correct: 0 }] },
    { q: 'Quinta pregunta del banco de prueba', options: ['a', 'b', 'c', 'd'], correct: 3 }
  ];

  test('quiz-srs: responder bien sube de caja y programa el próximo repaso a futuro', () => {
    syncSet('rm:quiz-srs:' + T, {});
    updateQuizSRS(T, QZ[0], true);
    const entry = loadQuizSRS(T)[questionId(QZ[0])];
    assertEqual(entry.box, 2);
    assert(entry.next > Date.now(), 'el próximo repaso debería quedar en el futuro');
  });

  test('quiz-srs: responder mal reinicia a caja 1 y queda vencida de inmediato', () => {
    syncSet('rm:quiz-srs:' + T, {});
    updateQuizSRS(T, QZ[0], false);
    const entry = loadQuizSRS(T)[questionId(QZ[0])];
    assertEqual(entry.box, 1);
    assert(entry.next <= Date.now(), 'debería estar vencida ahora mismo');
  });

  test('quiz-srs: una pregunta recién acertada no aparece entre las vencidas', () => {
    syncSet('rm:quiz-srs:' + T, {});
    updateQuizSRS(T, QZ[2], true);
    const due = dueQuestionIndices(T, QZ);
    assert(!due.includes(2), 'la pregunta 2 no debería estar vencida justo después de acertarla');
  });

  test('quiz-srs: una pregunta nunca respondida no cuenta como vencida (hay que responderla primero)', () => {
    syncSet('rm:quiz-srs:' + T, {});
    updateQuizSRS(T, QZ[0], false);
    const due = dueQuestionIndices(T, QZ);
    assertEqual(due.length, 1);
    assert(due.includes(0), 'la pregunta 0, fallada, sí debería estar vencida');
  });

  test('quiz-srs: isQuizCompleted exige que cada pregunta se haya respondido al menos una vez', () => {
    syncSet('rm:quiz-srs:' + T, {});
    const tres = QZ.slice(0, 3);
    assertEqual(isQuizCompleted(T, tres), false);
    assertEqual(remainingToComplete(T, tres), 3);
    updateQuizSRS(T, tres[0], true);
    updateQuizSRS(T, tres[1], false);
    assertEqual(isQuizCompleted(T, tres), false);
    assertEqual(remainingToComplete(T, tres), 1);
    updateQuizSRS(T, tres[2], true);
    assertEqual(isQuizCompleted(T, tres), true);
    assertEqual(remainingToComplete(T, tres), 0);
  });

  // La razón de ser del id estable. Con el esquema anterior (clave = posición en el array),
  // insertar una pregunta al principio del banco movía el progreso de TODAS las demás: la caja 5
  // de la pregunta 3 pasaba a ser la de la 4. Los bancos se editan constantemente, así que esto
  // le pasaba a todos los usuarios, en silencio y sin forma de detectarlo desde la app.
  test('quiz-srs: el progreso sigue a la pregunta aunque se inserte otra delante', () => {
    syncSet('rm:quiz-srs:' + T, {});
    updateQuizSRS(T, QZ[2], true);
    updateQuizSRS(T, QZ[2], true); // caja 3
    const nueva = { q: 'Pregunta nueva insertada al principio del banco', options: ['a', 'b', 'c', 'd'], correct: 0 };
    const reordenado = [nueva, ...QZ];
    const store = loadQuizSRS(T, reordenado);
    assertEqual(store[questionId(QZ[2])].box, 3);
    assertEqual(remainingToComplete(T, reordenado), reordenado.length - 1);
    assert(!store[questionId(nueva)], 'la pregunta nueva no debería heredar progreso de nadie');
  });

  test('quiz-srs: el progreso sobrevive a reordenar el banco', () => {
    syncSet('rm:quiz-srs:' + T, {});
    updateQuizSRS(T, QZ[4], true);
    const alReves = [...QZ].reverse();
    const due = dueQuestionIndices(T, alReves);
    assertEqual(remainingToComplete(T, alReves), QZ.length - 1);
    assertEqual(due.length, 0, 'recién acertada, no debería estar vencida en ninguna posición');
  });

  test('quiz-srs: corregir acentos y entidades HTML no borra el progreso de la pregunta', () => {
    const sinAcentos = { q: 'Que define una APNEA en un estudio de sue&#241;o?', options: ['a', 'b', 'c', 'd'], correct: 1 };
    const conAcentos = { q: '¿Qué define una APNEA en un estudio de sueño?', options: ['a', 'b', 'c', 'd'], correct: 1 };
    assertEqual(questionId(sinAcentos), questionId(conAcentos));
  });

  test('quiz-srs: reescribir el enunciado de fondo sí cuenta como pregunta nueva', () => {
    const otra = { q: 'Cuál es el tratamiento inicial de la apnea obstructiva grave?', options: ['a', 'b', 'c', 'd'], correct: 1 };
    assert(questionId(QZ[1]) !== questionId(otra), 'dos enunciados distintos no pueden compartir id');
  });

  test('quiz-srs: dos casos en cascada con la misma viñeta se distinguen por su primer paso', () => {
    const casoA = { type: 'cascade', vignette: 'Varón de 62 años con disnea de 3 días', steps: [{ q: 'Primer paso del caso', options: ['a', 'b'], correct: 0 }] };
    const casoB = { type: 'cascade', vignette: 'Varón de 62 años con disnea de 3 días', steps: [{ q: 'Qué estudio pides primero', options: ['a', 'b'], correct: 0 }] };
    assert(questionId(casoA) !== questionId(casoB), 'misma viñeta pero distinto primer paso: son casos distintos');
  });

  test('quiz-srs: el progreso guardado por índice (formato viejo) se migra a ids', () => {
    // Lo que tiene hoy en la nube cualquier usuario que ya haya practicado.
    const viejo = {};
    viejo['1'] = { box: 4, next: Date.now() + 100000 };
    viejo['9'] = { box: 2, next: Date.now() }; // índice fuera del banco actual: se descarta
    syncSet('rm:quiz-srs:' + T, viejo);
    const store = loadQuizSRS(T, QZ);
    assertEqual(store[questionId(QZ[1])].box, 4);
    assertEqual(Object.keys(store).filter(k => /^\d+$/.test(k)).length, 0);
    assertEqual(remainingToComplete(T, QZ), QZ.length - 1);
  });

  /* ---- answeredCount: el recuento que usa Inicio, que NO tiene el banco delante ----
     Inicio dejo de cargar los 106 temas, asi que no puede llamar a remainingToComplete (que
     necesita el array de preguntas). Cuenta las claves del almacen del tema, y el tope es la
     parte delicada: un id de una pregunta que luego se reescribio se conserva a proposito, asi
     que sin acotar el recuento la portada podria pasar del 100%. */
  test('answeredCount: cuenta las preguntas respondidas sin recibir el banco', () => {
    const store = {};
    for (let i = 0; i < 25; i++) store['id' + i] = { box: 2 };
    syncSet('rm:quiz-srs:' + T, store);
    assertEqual(answeredCount(T, 60), 25);
  });

  test('answeredCount: nunca pasa del tamano del banco, aunque sobren ids viejos', () => {
    const store = {};
    for (let i = 0; i < 99; i++) store['v' + i] = { box: 1 };
    syncSet('rm:quiz-srs:' + T, store);
    assertEqual(answeredCount(T, 36), 36);
  });

  test('answeredCount: cuenta tambien las claves del formato viejo, y vale 0 sin datos', () => {
    syncSet('rm:quiz-srs:' + T, { '7': { box: 3 }, abc: { box: 1 } });
    assertEqual(answeredCount(T, 36), 2);
    assertEqual(answeredCount(T, 0), 0);
    assertEqual(answeredCount('tema-que-no-existe-' + Date.now(), 36), 0);
  });

  /* ---- answeredBreakdown: el desglose que pinta la barra verde/rojo/gris de Inicio ----
     Mide PREGUNTAS DISTINTAS (una vez cada una, por su ultimo resultado), no intentos: los
     intentos de `rm:quiz-progress` incluyen reintentos y pueden pasar del tamano del banco, y
     una barra cuyos trozos no suman el total no dice cuanto llevas. El color sale de la caja de
     Leitner, que solo sube acertando: caja 1 = fallada la ultima vez, caja 2 o mas = acertada. */
  test('answeredBreakdown: la caja 1 es roja, de la 2 en adelante es verde, y el resto es gris', () => {
    syncSet('rm:quiz-srs:' + T, {
      a: { box: 1 }, b: { box: 2 }, c: { box: 5 }, d: { box: 1 }, e: { box: 9 }
    });
    assertEqual(answeredBreakdown(T, 20), { acertadas: 3, falladas: 2, contestadas: 5, pendientes: 15 });
  });

  test('answeredBreakdown: los tres trozos suman siempre el banco, aunque sobren ids viejos', () => {
    const store = {};
    for (let i = 0; i < 60; i++) store['x' + i] = { box: i < 45 ? 3 : 1 };
    syncSet('rm:quiz-srs:' + T, store);
    const d = answeredBreakdown(T, 40);
    assertEqual(d.acertadas + d.falladas + d.pendientes, 40, 'los trozos no suman el banco');
    assertEqual(d.contestadas, 40);
    // El recorte reparte en la misma proporcion (45 de 60 acertadas = 75% de 40).
    assertEqual(d.acertadas, 30);
    assertEqual(d.falladas, 10);
  });

  test('answeredBreakdown: sin datos todo es gris, y un banco vacio no inventa preguntas', () => {
    assertEqual(answeredBreakdown('tema-que-no-existe-' + Date.now(), 12),
      { acertadas: 0, falladas: 0, contestadas: 0, pendientes: 12 });
    assertEqual(answeredBreakdown(T, 0), { acertadas: 0, falladas: 0, contestadas: 0, pendientes: 0 });
  });

  test('answeredBreakdown: una clave del formato viejo (indice) cuenta igual, y sin caja es roja', () => {
    syncSet('rm:quiz-srs:' + T, { '7': { box: 3 }, abc: {} });
    assertEqual(answeredBreakdown(T, 10), { acertadas: 1, falladas: 1, contestadas: 2, pendientes: 8 });
  });

  localStorage.removeItem('rm:quiz-srs:' + T);

  /* ---- La fila de cada bloque del temario (engine/home.js) ----
     Un mismo tema cuelga de varios items del temario (`neumonia` aparece en cinco), asi que el
     progreso tiene que contar cada tema UNA vez o la barra prometeria mas preguntas que las que
     existen; la cobertura de contenido, en cambio, sigue contando items. */
  const homeMod = await import('./engine/home.js');
  const fcMod = await import('./engine/flashcard-deck.js');

  test('temario: un tema repetido en varios items cuenta su banco una sola vez', () => {
    const bloque = { title: 'Prueba', clusters: [{ name: 'c1', items: [
      { label: 'Uno', topicId: 'alfa' }, { label: 'Otra vista', topicId: 'alfa' },
      { label: 'Dos', topicId: 'beta' }, 'Sin construir'
    ] }] };
    const porId = {
      alfa: { id: 'alfa', quizCount: 30, acertadas: 10, falladas: 5, contestadas: 15 },
      beta: { id: 'beta', quizCount: 20, acertadas: 2, falladas: 0, contestadas: 2 }
    };
    const cov = homeMod.blockCoverage(bloque, porId);
    assertEqual(cov.preguntas, 50, 'las preguntas del bloque');
    assertEqual(cov.acertadas, 12);
    assertEqual(cov.falladas, 5);
    assertEqual(cov.contestadas, 17);
    // La cobertura de contenido no cambia: sigue siendo items del temario, no temas distintos.
    assertEqual(cov.built, 3);
    assertEqual(cov.total, 4);
  });

  // La fila del temario era un <div onclick>: se abria con el raton y con nada mas, de modo que
  // el temario entero quedaba fuera del teclado y del lector de pantalla (y el boton "Repasar"
  // de dentro si era alcanzable, asi que se podia marcar un tema sin poder abrirlo). Esto vigila
  // que el texto clicable siga siendo un <button> de verdad, y que el boton de repasar conserve
  // los dos atributos de los que depende actualizarlo en su sitio sin volver a montar Inicio.
  /* ---- La accion del dia de Inicio ----
     La portada decia cuanto llevas pero no que hacer, y para un R1 entre dos pacientes esa es la
     pregunta. El orden importa: terminar un banco empezado desbloquea las fichas de ese tema, que
     es lo que convierte una visita suelta en un habito; por eso va antes que abrir un tema nuevo. */
  const temaT = (id, titulo, q, c) => ({ id, titulo, quizCount: q, contestadas: c, acertadas: c, falladas: 0 });
  const bloquesT = [{ title: 'I. Semiologia', clusters: [{ name: 'c', items: [{ label: 'Historia', topicId: 'hist' }] }] }];

  test('inicio: la accion del dia manda terminar lo empezado, y elige el tema mas avanzado', () => {
    const a = homeMod.accionDelDia([temaT('hist', 'Historia', 24, 24), temaT('epoc', 'EPOC', 36, 22), temaT('neu', 'Neumonia', 40, 5)], bloquesT);
    assertEqual(a.tipo, 'seguir');
    assertEqual(a.topicId, 'epoc', 'EPOC va al 61% y Neumonia al 12%: se sigue por el mas cerca de terminar');
    assert(/14 preguntas/.test(a.detalle), 'tiene que decir cuantas faltan: ' + a.detalle);
  });

  test('inicio: sin nada contestado se entra por el primer tema del temario, no del registro', () => {
    // El registro esta en el orden en que se fueron escribiendo los temas; el temario empieza por
    // Semiologia, que es por donde se entra.
    const a = homeMod.accionDelDia([temaT('epoc', 'EPOC', 36, 0), temaT('hist', 'Historia', 24, 0)], bloquesT);
    assertEqual(a.tipo, 'empezar');
    assertEqual(a.topicId, 'hist');
  });

  test('inicio: con todo contestado la accion es el examen, y sin banco no hay accion', () => {
    const a = homeMod.accionDelDia([temaT('hist', 'Historia', 24, 24), temaT('epoc', 'EPOC', 36, 36)], bloquesT);
    assertEqual(a.tipo, 'aldia');
    assert(!a.topicId, 'el examen simulado no cuelga de ningun tema');
    assertEqual(homeMod.accionDelDia([temaT('x', 'Sin banco', 0, 0)], bloquesT), null);
    assertEqual(homeMod.accionDelDia([], bloquesT), null);
  });

  /* ---- El repaso que toca ----
     La accion del dia miraba SOLO el avance del banco, asi que a un residente con 40 fichas
     vencidas le decia "sigue donde lo dejaste" en un banco a medias y enterraba el repaso en una
     tarjeta de abajo. Lo vencido va primero porque es lo unico que se pierde por no hacerlo hoy:
     una pregunta sin contestar sigue ahi manana. */
  const mazoT = (vencidas, temas) => ({ enMazo: 99, vencidas, temas });

  test('inicio: lo vencido manda, por encima de terminar el banco empezado', () => {
    const temas = [temaT('hist', 'Historia', 24, 24), temaT('epoc', 'EPOC', 36, 22)];
    const a = homeMod.accionDelDia(temas, bloquesT,
      mazoT(7, [{ id: 'epoc', titulo: 'EPOC', vencidas: 5 }, { id: 'sep', titulo: 'Sepsis', vencidas: 2 }]));
    assertEqual(a.tipo, 'repasar');
    assert(/7 fichas vencidas/.test(a.titulo), 'dice cuantas: ' + a.titulo);
    assert(/EPOC y Sepsis/.test(a.detalle), 'nombra los temas: ' + a.detalle);
    assert(!a.topicId, 'el repaso no cuelga de un tema: mezcla las vencidas de todos');
    // Sin vencidas, la accion vuelve a ser exactamente la de antes.
    assertEqual(homeMod.accionDelDia(temas, bloquesT, mazoT(0, [])).tipo, 'seguir');
    assertEqual(homeMod.accionDelDia(temas, bloquesT).tipo, 'seguir', 'sin mazo se comporta igual');
  });

  test('inicio: una sola ficha vencida se dice en singular y no lista temas de mas', () => {
    const una = homeMod.accionDelDia([temaT('epoc', 'EPOC', 36, 22)], bloquesT,
      mazoT(1, [{ id: 'epoc', titulo: 'EPOC', vencidas: 1 }]));
    assertEqual(una.titulo, '1 ficha vencida');
    assert(/Repasarla/.test(una.boton), 'el boton tambien va en singular: ' + una.boton);
    assert(!/temas más/.test(una.detalle), 'con un solo tema no hay "y N temas mas": ' + una.detalle);
    // Con mas de dos temas se nombran dos y se cuenta el resto, para que el texto no crezca.
    const varios = homeMod.accionDelDia([temaT('epoc', 'EPOC', 36, 22)], bloquesT,
      mazoT(9, [{ id: 'a', titulo: 'Asma', vencidas: 4 }, { id: 'b', titulo: 'EPOC', vencidas: 3 },
                { id: 'c', titulo: 'Sepsis', vencidas: 1 }, { id: 'd', titulo: 'Cirrosis', vencidas: 1 }]));
    assert(/De Asma, EPOC y 2 temas más\./.test(varios.detalle), varios.detalle);
  });

  test('fichas: el conteo de vencidas sale del progreso guardado, sin cargar ningun tema', () => {
    const T = 1762800000000;
    const antes = fcMod.resumenVencidas(T);
    syncSet('flashcard-progress:sepsis', {
      0: { box: 3, next: T - 86400000 },  // vencio ayer
      1: { box: 5, next: T + 86400000 },  // vence manana: no cuenta
      2: { box: 1, next: T }              // vence justo ahora: cuenta
    });
    const d = fcMod.resumenVencidas(T);
    assertEqual(d.vencidas - antes.vencidas, 2, 'solo las dos cuyo next ya paso');
    assertEqual(d.enMazo - antes.enMazo, 3, 'en el mazo estan las tres');
    const fila = d.temas.find(t => t.id === 'sepsis');
    assert(fila && fila.vencidas === 2, 'el tema vencido aparece con su cuenta');
    // El titulo tiene que venir del REGISTRO (que lo lleva duplicado), no del modulo del tema:
    // es lo que permite nombrarlo en la portada sin cargar nada.
    assert(fila.titulo && /sepsis/i.test(fila.titulo), 'titulo del registro: ' + fila.titulo);
    // Una ficha sin fecha (documento viejo de la nube) no se cuenta como vencida.
    syncSet('flashcard-progress:sepsis', { 0: { box: 1 } });
    assertEqual(fcMod.resumenVencidas(T).vencidas - antes.vencidas, 0, 'sin next no esta vencida');
    syncSet('flashcard-progress:sepsis', {});
  });

  test('fichas: el progreso que apunta a una ficha que ya no existe se poda', () => {
    // Pasa si el mazo de un tema se acorta despues de que alguien lo califico: el indice guardado
    // deja de existir, el repaso no puede servirlo y la portada lo contaria para siempre.
    assertEqual(fcMod.podarFantasmas({ 0: { box: 2 }, 5: { box: 1 } }, 3), { 0: { box: 2 } });
    assertEqual(fcMod.podarFantasmas({ 0: { box: 2 }, 2: { box: 1 } }, 3), null, 'nada que podar: no se escribe');
    assertEqual(fcMod.podarFantasmas({ x: { box: 1 } }, 3), {}, 'una clave que no es indice tambien sobra');
    assertEqual(fcMod.podarFantasmas({}, 3), null);
    assertEqual(fcMod.podarFantasmas(null, 3), null);
  });

  test('temario: la fila de un tema construido es un boton, no un div clicable', () => {
    const fila = homeMod.temarioItemRow({ label: 'Prueba', topicId: 'alfa' }, 'Bloque', 'Grupo',
      { alfa: { id: 'alfa', accent: '#123456', quizCount: 10 } });
    assert(/<button[^>]*class="ti-open"/.test(fila), 'el texto del tema tiene que ser un <button>');
    assert(!/<div class="temario-item[^>]*onclick/.test(fila), 'la fila no puede volver a llevar onclick');
  });

  // 5/12/2026: "Abrir" y "Repasar" (una palomita manual que no repasaba nada) pasan a ser tres
  // botones: Estudiar, Examen y Fichas. Cada uno lleva a su sitio y los tres son <button>.
  test('temario: un tema construido lleva Estudiar, Examen y Fichas, y ya no Repasar', () => {
    const fila = homeMod.temarioItemRow({ label: 'Prueba', topicId: 'alfa' }, 'Bloque', 'Grupo',
      { alfa: { id: 'alfa', accent: '#123456', quizCount: 10, acertadas: 0, contestadas: 0 } });
    assert(/<button[^>]*class="ti-btn ti-estudiar"[^>]*onclick="rmGoTopic\('alfa'\)"/.test(fila), 'Estudiar abre el tema');
    assert(/<button[^>]*class="ti-btn ti-examen[^"]*"[^>]*onclick="rmAbrirExamen\('alfa'\)"/.test(fila), 'Examen abre el banco');
    assert(/<button[^>]*class="ti-btn ti-fichas[^"]*"[^>]*onclick="rmAbrirFichas\('alfa'\)"/.test(fila), 'Fichas abre el mazo');
    assert(!/Repasar|ti-review|rmToggleReviewed/.test(fila), 'el boton Repasar no vuelve');
    assert(/class="ti-open" tabindex="-1"/.test(fila), 'el rotulo sale del tabulador: Estudiar ya lleva al tema');
    const wip = homeMod.temarioItemRow('Todavia sin construir', 'Bloque', 'Grupo', {});
    assert(!/ti-acciones/.test(wip), 'un subtema en desarrollo no tiene examen ni fichas');
  });

  test('temario: el boton de examen dice el avance y solo da nota con el banco terminado', () => {
    const a = (t, v) => homeMod.accionesTema({ quizCount: 40, acertadas: 0, contestadas: 0, ...t }, v);
    assertEqual(a({}).examen.texto, 'Hacer examen');
    assertEqual(a({}).examen.estado, 'nuevo');
    // A medias no hay nota: 3 de 3 bien se leeria como un 100%.
    assertEqual(a({ contestadas: 12, acertadas: 12 }).examen.texto, 'Examen 12/40');
    assertEqual(a({ contestadas: 39, acertadas: 30 }).examen.estado, 'empezado');
    // Terminado: aciertos sobre el banco entero, redondeado.
    assertEqual(a({ contestadas: 40, acertadas: 34 }).examen.texto, 'Examen 85%');
    assertEqual(a({ contestadas: 40, acertadas: 34 }).examen.nota, 85);
    assertEqual(a({ contestadas: 40, acertadas: 40 }).examen.texto, 'Examen 100%');
    assertEqual(a({ contestadas: 40, acertadas: 0 }).examen.texto, 'Examen 0%');
    // El almacen puede guardar mas ids que preguntas tiene el banco (una pregunta reescrita deja
    // el suyo): nunca "41/40".
    assertEqual(a({ contestadas: 45, acertadas: 34 }).examen.estado, 'hecho');
    assertEqual(a({ quizCount: 0 }).examen, null, 'sin banco no hay boton de examen');
  });

  test('temario: el boton de fichas lleva candado hasta terminar el banco y cuenta las vencidas', () => {
    const a = (t, v) => homeMod.accionesTema({ quizCount: 40, acertadas: 0, contestadas: 0, ...t }, v);
    assertEqual(a({}).fichas.bloqueado, true);
    assert(/faltan 40 preguntas/.test(a({}).fichas.aria), 'el candado dice cuantas faltan');
    assert(/faltan 1 pregunta$/.test(a({ contestadas: 39 }).fichas.aria), 'singular con una');
    assertEqual(a({ contestadas: 40, acertadas: 20 }).fichas.bloqueado, false);
    assertEqual(a({ contestadas: 40, acertadas: 20 }).fichas.texto, 'Fichas');
    assertEqual(a({ contestadas: 40, acertadas: 20 }, 3).fichas.texto, 'Fichas · 3');
    // Con candado no se anuncian vencidas, aunque las hubiera de antes de reescribir el banco.
    assertEqual(a({ contestadas: 10 }, 3).fichas.texto, '🔒 Fichas');
    // Sin banco no hay nada que bloquear, igual que dentro del tema (fichasBloqueadas()).
    assertEqual(a({ quizCount: 0 }).fichas.bloqueado, false);
  });

  test('temario: la fila de un subtema en desarrollo tambien es un boton', () => {
    const fila = homeMod.temarioItemRow('Todavia sin construir', 'Bloque', 'Grupo', {});
    assert(/<button[^>]*class="ti-open"/.test(fila), 'la fila en desarrollo tiene que ser un <button>');
    assert(!/<div class="temario-item[^>]*onclick/.test(fila), 'la fila no puede volver a llevar onclick');
  });

  test('temario: la etiqueta del bloque dice el avance, y el porcentaje va sobre lo contestado', () => {
    assertEqual(homeMod.blockChip({ preguntas: 0, contestadas: 0, acertadas: 0 }), 'Sin preguntas todavía');
    assertEqual(homeMod.blockChip({ preguntas: 50, contestadas: 0, acertadas: 0 }), '0/50 contestadas');
    // "acertadas", no "acierto": el aro de Inicio mide intentos y esto mide preguntas, y dos
    // porcentajes con el mismo nombre en la misma pantalla se leen como el mismo numero.
    assertEqual(homeMod.blockChip({ preguntas: 50, contestadas: 20, acertadas: 15 }), '20/50 contestadas · 75% acertadas');
  });

  /* ---------------- Tus herramientas (engine/herramientas.js y herramientas-vista.js) ----------------
     Los atajos de Inicio. Se prueba la lista (lo que se guarda, agregar, quitar, mover), el conteo
     y la sugerencia que sale de el, y que el motor de calculadoras cuente una escala con el mismo
     nombre venga de donde venga. Las claves de estas pruebas se reponen al terminar (render()). */
  const herr = await import('./engine/herramientas.js');
  const herrVista = await import('./engine/herramientas-vista.js');
  const herrCalc = await import('./engine/calculators.js');
  const herrVpoCalc = await import('./protocols/vpo-calc.js');
  const { calcTopic: herrVpoCtx } = await import('./engine/vpo-estado.js');
  const herrTemaVpo = await (await import('./topics/registry.js')).loadTopic('valoracion-preoperatoria');
  // La app registra las calculadoras generales al arrancar (app.js); aqui hace falta para que
  // openCalc las encuentre, igual que en la app.
  herrCalc.setGeneralCalcs((await import('./engine/general-calc.js')).generalCalculators);
  const DIA_MS = 86400000;
  const herramienta = (ref, titulo = 'X') => ({ ref, titulo, tipo: 'Calculadora', ambito: '' });

  test('herramientas: sin lista guardada salen la de goteo y la nota combinada de VPO', () => {
    const l = herr.listaDesdeGuardado(null);
    assertEqual(l.map(h => h.ref), ['goteo', 'calc:vpo:notacombinada']);
    // El titulo por defecto esta escrito a mano, porque Inicio no carga vpo-calc.js para pintar:
    // si la nota cambia de nombre, el atajo tiene que cambiar con ella.
    assertEqual(l[1].titulo, herrVpoCalc.combinedNote.title);
    // Una lista vacia guardada es una decision (las quito todas), no la falta de una.
    assertEqual(herr.listaDesdeGuardado([]), []);
  });

  test('herramientas: lo guardado se limpia: sin repetidas, sin referencias rotas, como mucho 6', () => {
    const l = herr.listaDesdeGuardado([
      herramienta('goteo'), herramienta('goteo'), herramienta('basura'), { ref: 'proto:sepsis-1h' },
      herramienta('calc:valoracion-preoperatoria:asa', '<b>ASA</b> &gt; II'), herramienta('proto:x', '<img src=x>'),
      herramienta('proto:a'), herramienta('proto:b'), herramienta('proto:c'), herramienta('proto:d'), herramienta('proto:e')
    ]);
    assertEqual(l.map(h => h.ref), ['goteo', 'calc:vpo:asa', 'proto:a', 'proto:b', 'proto:c', 'proto:d']);
    // Texto plano: las etiquetas se quitan y las entidades se leen. Se escapa al pintar.
    assertEqual(l[1].titulo, 'ASA > II');
  });

  test('herramientas: agregar no repite ni pasa de 6, y quitar y mover no se salen de la lista', () => {
    const base = herr.listaDesdeGuardado(null);
    const curb = { ref: 'calc:general:curb65', titulo: 'CURB-65', tipo: 'Calculadora', ambito: 'General' };
    const r = herr.agregarALista(base, curb);
    assertEqual(r.motivo, null);
    assertEqual(r.lista.map(h => h.ref), ['goteo', 'calc:vpo:notacombinada', 'calc:general:curb65']);
    assertEqual(herr.agregarALista(r.lista, curb).motivo, 'repetida');
    assertEqual(herr.agregarALista(r.lista, { ref: 'nada', titulo: 'x' }).motivo, 'invalida');
    let llena = r.lista;
    ['a', 'b', 'c'].forEach(id => { llena = herr.agregarALista(llena, herramienta('proto:' + id)).lista; });
    assertEqual(llena.length, herr.MAX_HERRAMIENTAS);
    assertEqual(herr.agregarALista(llena, herramienta('proto:d')).motivo, 'llena');
    assertEqual(herr.moverEnLista(base, 0, 1).map(h => h.ref), ['calc:vpo:notacombinada', 'goteo']);
    assertEqual(herr.moverEnLista(base, 0, -1), base);
    assertEqual(herr.moverEnLista(base, 1, 1), base);
    assertEqual(herr.quitarDeLista(base, 0).map(h => h.ref), ['calc:vpo:notacombinada']);
  });

  test('herramientas: las referencias se entienden, y lo que no se entiende no se abre', () => {
    assertEqual(herr.parseRef('goteo'), { clase: 'goteo' });
    assertEqual(herr.parseRef('calc:cirrosis-hepatica:meldna'), { clase: 'calc', ctx: 'cirrosis-hepatica', key: 'meldna' });
    // La escala de VPO que el tema 'valoracion-preoperatoria' reexporta para Calc es la de VPO.
    assertEqual(herr.parseRef('calc:valoracion-preoperatoria:detsky'), { clase: 'calc', ctx: 'vpo', key: 'detsky' });
    assertEqual(herr.parseRef('vpo:tab:nota'), { clase: 'vpo', que: 'tab', id: 'nota' });
    assertEqual(herr.parseRef('pedia:cuadro:otitis-media'), { clase: 'pedia', que: 'cuadro', id: 'otitis-media' });
    [null, '', 'calc:x', 'calc::k', 'proto:', 'vpo:otra:x', 'javascript:alert(1)', "proto:a'b"].forEach(r =>
      assertEqual(herr.parseRef(r), null, `"${r}" no deberia entenderse`));
  });

  const herrVpoFarm = await import('./protocols/vpo-farmacos.js');
  const herrVpoEst = await import('./protocols/vpo-estudios.js');
  const herrProtos = await import('./protocols/protocols.js');
  const herrPedia = await import('./protocols/pediatria-farmacos.js');
  test('herramientas: todo lo que no es de un tema forma una referencia valida', () => {
    // Fuera de las calculadoras de los temas (que se prueban tema por tema, abajo), esto es todo
    // lo que app.js ofrece en "Agregar herramienta". Un id con un caracter fuera de la forma de
    // las referencias se ofreceria y no se podria abrir.
    const refs = [
      ...herrVpoCalc.calculators.map(c => `calc:vpo:${c.key}`),
      ...herrVpoFarm.farmacos.map(f => `vpo:farmaco:${f.id}`),
      ...herrVpoEst.estudios.map(e => `vpo:estudio:${e.id}`),
      ...herrProtos.protocols.map(p => `proto:${p.id}`),
      ...herrPedia.farmacos.map(f => `pedia:farmaco:${f.id}`),
      ...herrPedia.indicaciones.map(i => `pedia:cuadro:${i.id}`)
    ];
    const malas = refs.filter(r => !herr.parseRef(r));
    assertEqual(malas, []);
  });

  test('herramientas: cada clase de herramienta lleva su etiqueta', () => {
    const et = h => herr.etiquetaHerramienta(h);
    assertEqual(et(herr.infoHerramienta('goteo', 'Velocidad de infusión')), 'Dosificación');
    assertEqual(et(herr.infoHerramienta('vpo:farmaco:apixaban', 'Apixabán')), 'VPO · Fármacos');
    assertEqual(et(herr.infoHerramienta('proto:sepsis-1h', 'Bundle')), 'Protocolo');
    assertEqual(et(herr.infoDeCalculadora('cirrosis-hepatica', 'Cirrosis hepática', 'meldna', 'MELD-Na')), 'Calculadora · Cirrosis hepática');
    assertEqual(et(herr.infoDeCalculadora('general', '', 'curb65', 'CURB-65')), 'Calculadora · General');
    assertEqual(et(herr.infoDeCalculadora('valoracion-preoperatoria', 'Valoración preoperatoria', 'asa', 'ASA')), 'VPO');
    assertEqual(herr.infoHerramienta('nada', 'x'), null);
  });

  test('herramientas: se sugiere lo abierto 3 veces en dos semanas que no esta fijado', () => {
    const ahora = Date.UTC(2026, 11, 6, 12);
    const curb = { ref: 'calc:general:curb65', titulo: 'CURB-65', tipo: 'Calculadora', ambito: 'General' };
    const lista = herr.listaDesdeGuardado(null);
    let uso = {};
    uso = herr.sumarUso(uso, curb, ahora - 20 * DIA_MS); // fuera de la ventana: no cuenta
    uso = herr.sumarUso(uso, curb, ahora - 3 * DIA_MS);
    uso = herr.sumarUso(uso, curb, ahora - 1 * DIA_MS);
    assertEqual(uso[curb.ref].n, 3, 'el total historico cuenta las tres');
    assertEqual(herr.sugerencia(lista, uso, {}, ahora), null, 'dos recientes no bastan');
    uso = herr.sumarUso(uso, curb, ahora);
    const s = herr.sugerencia(lista, uso, {}, ahora);
    assertEqual([s.ref, s.n, s.titulo], [curb.ref, 3, 'CURB-65']);
    // Fijada, rechazada, sin sitio o no disponible para esta persona: no se sugiere.
    assertEqual(herr.sugerencia([...lista, curb], uso, {}, ahora), null);
    assertEqual(herr.sugerencia(lista, uso, { [curb.ref]: true }, ahora), null);
    const llena = ['a', 'b', 'c', 'd', 'e', 'f'].map(id => herramienta('proto:' + id));
    assertEqual(herr.sugerencia(llena, uso, {}, ahora), null);
    assertEqual(herr.sugerencia(lista, uso, {}, ahora, () => false), null);
    // Dos semanas despues, esas aperturas ya no cuentan.
    assertEqual(herr.sugerencia(lista, uso, {}, ahora + 13 * DIA_MS), null);
    // Entre dos candidatas, la mas usada.
    const wells = { ref: 'calc:general:wells-tvp', titulo: 'Wells (TVP)', tipo: 'Calculadora', ambito: 'General' };
    for (let i = 0; i < 5; i++) uso = herr.sumarUso(uso, wells, ahora - i * 1000);
    assertEqual(herr.sugerencia(lista, uso, {}, ahora).ref, wells.ref);
  });

  test('herramientas: el conteo guarda pocas aperturas recientes aunque el total siga subiendo', () => {
    const ahora = Date.UTC(2026, 11, 6, 12);
    let uso = {};
    for (let i = 0; i < 25; i++) uso = herr.sumarUso(uso, herramienta('proto:a', 'A'), ahora + i);
    assertEqual(uso['proto:a'].n, 25);
    assert(uso['proto:a'].recientes.length <= 20, 'la lista de aperturas no puede crecer sin tope en el documento del usuario');
    assertEqual(uso['proto:a'].t, ahora + 24);
    // Lo que no es una herramienta no se cuenta.
    assertEqual(herr.sumarUso({}, herramienta('basura')), {});
  });

  test('herramientas: el conteo se fusiona por herramienta entre dispositivos; la lista, no', () => {
    assertEqual(strategyFor('rm:herramientas-uso'), 'mapa-reciente');
    assertEqual(strategyFor('rm:herramientas-descartadas'), 'bool-map');
    // La lista es un orden elegido: mezclar el del telefono con el de la computadora daria uno
    // que nadie eligio, asi que gana el ultimo.
    assertEqual(strategyFor('rm:herramientas'), 'scalar');
    const local = { goteo: { n: 5, t: 200 }, 'proto:a': { n: 1, t: 50 } };
    const nube = { goteo: { n: 4, t: 300 }, 'proto:b': { n: 2, t: 10 } };
    assertEqual(mergeValue('rm:herramientas-uso', local, nube),
      { goteo: { n: 4, t: 300 }, 'proto:a': { n: 1, t: 50 }, 'proto:b': { n: 2, t: 10 } });
  });

  test('herramientas: el buscador no distingue acentos ni subindices, y vacio ofrece solo las basicas', () => {
    const cat = [
      { ref: 'calc:general:chadsvasc', titulo: 'CHA₂DS₂-VASc', tipo: 'Calculadora', ambito: 'General', basica: true },
      { ref: 'calc:cirrosis-hepatica:meldna', titulo: 'MELD-Na', tipo: 'Calculadora', ambito: 'Cirrosis hepática' }
    ];
    assertEqual(herr.filtrarCatalogo(cat, '  ').map(h => h.ref), ['calc:general:chadsvasc']);
    assertEqual(herr.filtrarCatalogo(cat, 'cha2ds2').map(h => h.ref), ['calc:general:chadsvasc']);
    assertEqual(herr.filtrarCatalogo(cat, 'meld hepatica').map(h => h.ref), ['calc:cirrosis-hepatica:meldna']);
    assertEqual(herr.filtrarCatalogo(cat, 'meld renal'), []);
  });

  test('herramientas: una escala de VPO se cuenta igual abierta en VPO que en la sección Calc', () => {
    const caja = document.createElement('div');
    caja.innerHTML = '<div id="overlay"><div id="modal"></div></div>';
    document.body.appendChild(caja);
    try {
      syncSet(herr.USO_KEY, {});
      herrCalc.setCalcTopic(herrVpoCtx); herrCalc.openCalc('asa');
      herrCalc.setCalcTopic(herrTemaVpo); herrCalc.openCalc('asa');
      // La unica general que queda: CURB-65 y las demas viven ya en su tema.
      herrCalc.openCalc('chadsvasc');
      herrCalc.setCalcTopic(herrVpoCtx); herrCalc.openCalc('notacombinada');
      herrCalc.closeModal();
      const uso = herr.leerUso();
      assertEqual(uso['calc:vpo:asa'].n, 2, 'las dos puertas de la misma escala son una sola herramienta');
      assertEqual(uso['calc:vpo:asa'].tipo, 'VPO');
      assertEqual(herr.etiquetaHerramienta(uso['calc:general:chadsvasc']), 'Calculadora · General');
      assertEqual(uso['calc:vpo:notacombinada'].titulo, herrVpoCalc.combinedNote.title);
      assert(!Object.keys(uso).some(k => k.includes('valoracion-preoperatoria')), 'quedo una referencia con el tema de Calc');
    } finally {
      caja.remove();
    }
  });

  test('herramientas: el bloque pinta los atajos como botones, y Editar pone quitar y mover', () => {
    syncSet(herr.LISTA_KEY, null);
    const raiz = document.createElement('div');
    herrVista.montarHerramientas(raiz, { disponible: () => true });
    assertEqual(raiz.querySelectorAll('button.ht-tile:not(.ht-agregar)').length, 2);
    assert(raiz.querySelector('button.ht-agregar'), 'falta el boton de agregar');
    window.rmHerrEditar();
    assertEqual(raiz.querySelectorAll('[data-ctl^="quitar-"]').length, 2);
    assert(!raiz.querySelector('[data-ctl="antes-0"]') && raiz.querySelector('[data-ctl="despues-0"]'),
      'el primero solo se puede mover hacia despues');
    assert(!raiz.querySelector('button.ht-tile:not(.ht-agregar)'), 'editando, un atajo no debe abrir su herramienta');
    window.rmHerrMover(0, 1);
    assertEqual(herr.leerLista().map(h => h.ref), ['calc:vpo:notacombinada', 'goteo']);
    window.rmHerrQuitar(0);
    assertEqual(herr.leerLista().map(h => h.ref), ['goteo']);
    // Un titulo guardado con HTML se pinta como texto (cualquiera puede escribir su documento).
    syncSet(herr.LISTA_KEY, [herramienta('proto:a', 'A &lt;img src=x onerror=alert(1)&gt;')]);
    herrVista.montarHerramientas(raiz, { disponible: () => true });
    assert(!raiz.querySelector('img'), 'el titulo guardado se pinto como HTML');
    assert(raiz.textContent.includes('A <img src=x onerror=alert(1)>'), 'el titulo tiene que verse tal cual');
  });

  /* ---------------- La semana y la racha (engine/racha.js) ----------------
     resumenRacha() es pura y el `ahora` entra por parametro justo para esto: las pruebas fijan
     el dia en lugar de depender de cuando se corren. No se prueba registrarDiaDeEstudio(),
     que escribe via syncSet: tests.html comparte origen con la app y ensuciaria el progreso
     real de quien corre las pruebas. */
  const rachaMod = await import('./engine/racha.js');
  // Miercoles 11 de noviembre de 2026, 10:00 local. Su lunes es el 9.
  const MIERCOLES = new Date(2026, 10, 11, 10, 0).getTime();
  const LUNES_SIG = new Date(2026, 10, 16, 8, 0).getTime();
  const mapa = (...dias) => { const m = {}; dias.forEach(d => { m[d] = true; }); return m; };

  test('racha: sin historia no se inventa nada y la semana empieza en lunes', () => {
    const r = rachaMod.resumenRacha({}, MIERCOLES);
    assertEqual(r.semana.length, 7);
    assertEqual(r.semana[0].dia, '2026-11-09', 'la semana arranca el lunes, no el domingo');
    assertEqual(r.semana[0].inicial, 'L');
    assertEqual(r.diasEstaSemana, 0);
    assertEqual(r.rachaSemanas, 0);
    assert(r.semana[2].esHoy, 'el miercoles es hoy');
    assert(!r.semana[2].futuro && r.semana[3].futuro, 'el jueves todavia no llego');
    assert(/Aún no estudias esta semana/.test(r.mensaje), r.mensaje);
  });

  test('racha: a media semana dice cuantos dias faltan para que cuente', () => {
    const r = rachaMod.resumenRacha(mapa('2026-11-09', '2026-11-11'), MIERCOLES);
    assertEqual(r.diasEstaSemana, 2);
    assertEqual(r.faltan, 1);
    assertEqual(r.cumplidaEstaSemana, false);
    assertEqual(r.rachaSemanas, 0);
    assert(/Uno más y la semana cuenta/.test(r.mensaje), r.mensaje);
  });

  test('racha: tres dias cumplen la semana y la suman a las anteriores', () => {
    const r = rachaMod.resumenRacha(mapa(
      '2026-11-09', '2026-11-10', '2026-11-11',
      '2026-11-02', '2026-11-03', '2026-11-04',
      '2026-10-26', '2026-10-27', '2026-10-28'), MIERCOLES);
    assertEqual(r.cumplidaEstaSemana, true);
    assertEqual(r.rachaSemanas, 3, 'la semana en curso cuenta en cuanto se cumple');
    assert(/Llevas 3 semanas seguidas/.test(r.mensaje), r.mensaje);
  });

  test('racha: el lunes por la mañana la racha sigue viva, no en cero', () => {
    // El defecto que esto evita: contar siempre desde la semana en curso haria que abrir la app
    // un lunes temprano, tras un mes sin faltar, dijera "0 semanas".
    const r = rachaMod.resumenRacha(mapa(
      '2026-11-09', '2026-11-10', '2026-11-11',
      '2026-11-02', '2026-11-03', '2026-11-04',
      '2026-10-26', '2026-10-27', '2026-10-28'), LUNES_SIG);
    assertEqual(r.diasEstaSemana, 0, 'la semana nueva empieza vacia');
    assertEqual(r.rachaSemanas, 3, 'la semana en curso no rompe la racha mientras no termine');
    assert(/Te faltan 3 días para no perderla/.test(r.mensaje), r.mensaje);
  });

  test('racha: una semana en blanco corta la cuenta aunque haya mas atras', () => {
    const r = rachaMod.resumenRacha(mapa(
      '2026-11-02', '2026-11-03', '2026-11-04',
      '2026-10-19', '2026-10-20', '2026-10-21'), MIERCOLES);
    assertEqual(r.rachaSemanas, 1, 'la del 26 de octubre esta vacia: la racha se queda en una');
    assert(!/semanas seguidas/.test(r.mensaje), 'con una sola no se anuncia racha: ' + r.mensaje);
  });

  test('racha: un dia basura, uno en falso y uno del futuro no encienden ningun punto', () => {
    const r = rachaMod.resumenRacha({
      'ayer': true, '2026-02-31': true, '2026-11-10': false, '2026-11-13': true
    }, MIERCOLES);
    assertEqual(r.diasEstaSemana, 0);
    assertEqual(r.semana[1].estudiado, false, 'un valor false no es un dia estudiado');
    assertEqual(r.semana[4].estudiado, false, 'el viernes no ha llegado: no se pinta estudiado');
  });

  test('racha: el dia se mide en hora local, no en UTC', () => {
    // A las 23:30 en America el dia UTC ya es el siguiente; con toISOString() la app encenderia
    // el punto de un dia en que la persona dormia.
    assertEqual(rachaMod.diaLocal(new Date(2026, 10, 11, 23, 30)), '2026-11-11');
    assertEqual(rachaMod.diaLocal(new Date(2026, 10, 11, 0, 5)), '2026-11-11');
    assertEqual(rachaMod.diaLocal(new Date('no es fecha')), '');
  });

  test('racha: lunesDe cruza el mes y es idempotente', () => {
    assertEqual(rachaMod.diaLocal(rachaMod.lunesDe(new Date(2026, 10, 15))), '2026-11-09', 'el domingo cae en la semana que empezo el lunes 9');
    assertEqual(rachaMod.diaLocal(rachaMod.lunesDe(new Date(2026, 10, 9))), '2026-11-09');
    assertEqual(rachaMod.diaLocal(rachaMod.lunesDe(new Date(2026, 10, 1))), '2026-10-26', 'el domingo 1 de noviembre pertenece a la semana del 26 de octubre');
  });

  test('racha: los dias de dos dispositivos se unen, no se pisan', () => {
    // La trampa: la estrategia por defecto es escalar, que se queda con el valor de la nube y
    // tira el local. Con eso, estudiar en el telefono borraba los dias de la computadora.
    assertEqual(strategyFor('rm:dias-estudio'), 'bool-map');
    const unido = mergeValue('rm:dias-estudio', mapa('2026-11-09'), mapa('2026-11-10'));
    assertEqual(unido['2026-11-09'], true, 'el dia local tiene que sobrevivir a la fusion');
    assertEqual(unido['2026-11-10'], true);
  });

  test('inicio: la tira de la semana no se lee solo por color', () => {
    const html = homeMod.semanaHTML(rachaMod.resumenRacha(mapa('2026-11-09'), MIERCOLES));
    assert(/hs-dia estudiado[^"]*"[^>]*>\s*<i class="hs-ini">L<\/i><b class="hs-punto">✓/.test(html),
      'el dia estudiado lleva palomita, no solo relleno verde');
    assert(/class="hs-dia vacio hoy"/.test(html), 'hoy lleva su propia clase para el anillo');
    assert(/role="img" aria-label="lunes 9, estudiaste"/.test(html), 'cada dia se anuncia con su nombre y su estado');
    assert(/hs-msg">1 día esta semana/.test(html), 'la frase repite los numeros para quien no ve la tira');
  });

  /* ---------------- Requisitos de contraseña (engine/auth.js) ---------------- */
  const { checkPasswordRules } = await import('./engine/auth.js');

  test('contraseña: una débil no cumple mayúscula ni número', () => {
    const r = checkPasswordRules('abc');
    assert(!r.upper && !r.number, 'abc no debería cumplir mayúscula ni número');
  });

  test('contraseña: una que cumple todo pasa las 4 reglas', () => {
    const r = checkPasswordRules('Abcdef12');
    assert(r.len && r.upper && r.lower && r.number, 'Abcdef12 debería cumplir los 4 requisitos');
  });

  /* ---------------- La puerta de entrada (engine/auth.js) ----------------
     Es la puerta 1 de la escalera: desde que el enlace compartido trae tarjeta, lo primero que ve
     un residente nuevo es esta pantalla. Medido el 18/11/2026: "Registrate" estaba a 1534 px en un
     telefono de 375x812 y a 1267 en un escritorio de 1024x768, o sea que la primera pantalla no
     ofrecia ninguna accion; al cambiar de pagina el scroll se quedaba donde estaba (el titulo del
     registro aparecia a -539 px, arriba de la pantalla, con el foco fuera del formulario); y un
     error borraba los doce campos del registro. Aqui se monta la puerta en un #overlay propio,
     fuera de la pantalla pero con layout, para que el scroll y el foco se comporten como en la app.
     El envio del registro usa un correo sin arroba y contraseñas distintas: el error vuelve ANTES
     de tocar la red, y aun si ese orden cambiara, Firebase rechazaria ese correo. Nunca se crea
     una cuenta desde esta prueba. */
  {
    const { renderAuthModal } = await import('./engine/auth.js');
    const ov = document.createElement('div');
    ov.id = 'overlay';
    // Alto de un telefono (812). Con uno menor el primer campo y el aviso caen FUERA de la pantalla
    // y enfocarlos desplaza el scroll, lo que no es un defecto de la puerta sino de la prueba: una
    // primera version con 300 px dio 275 donde la pagina real, a 375x812, mide 0. La puerta mide
    // mas de 2000 px, asi que sigue habiendo de donde desplazar.
    ov.style.cssText = 'position:fixed;left:-9999px;top:0;width:420px;height:812px;overflow:auto;';
    const md = document.createElement('div');
    md.id = 'modal';
    md.tabIndex = -1;
    ov.appendChild(md);
    document.body.appendChild(ov);
    const q = s => md.querySelector(s);
    const escribe = (id, v) => { const c = q('#' + id); if (c.type === 'checkbox') c.checked = v; else c.value = v; };
    try {
      renderAuthModal(); // la primera visita: pagina de inicio de sesion

      test('puerta: los botones de la primera pantalla van antes que las tarjetas y el formulario', () => {
        const a = q('#auth-cta-signup'), b = q('#auth-cta-login');
        assert(a && b, 'faltan los dos botones de la primera pantalla');
        assertEqual([a.type, b.type], ['button', 'button'], 'tipo de los botones');
        assertEqual(a.textContent.trim(), 'Crear cuenta');
        const antes = (x, y) => !!(x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING);
        assert(antes(a, b) && antes(b, q('.home-features')) && antes(q('.home-features'), q('#auth-form')),
          'los botones tienen que ir antes de las tarjetas y del formulario, o vuelven a quedar bajo el pliegue');
      });

      test('puerta: "Crear cuenta" abre el registro arriba del todo y con el foco en el primer campo', () => {
        ov.scrollTop = 200;
        assert(ov.scrollTop > 0, 'la prueba no pudo desplazar la puerta, asi que no mide nada');
        q('#auth-cta-signup').click();
        assertEqual(q('h2').textContent, 'Crear cuenta');
        assertEqual(ov.scrollTop, 0, 'el scroll tiene que volver arriba');
        assertEqual(document.activeElement.id, 'auth-firstname', 'el foco tiene que caer en el primer campo');
      });

      test('puerta: "Ya tengo cuenta" enfoca el formulario de inicio de sesion sin cambiar de pagina', () => {
        q('#auth-toggle').click(); // de vuelta al inicio de sesion
        q('#auth-cta-login').click();
        assertEqual(q('h2').textContent, 'Iniciar sesión');
        // Con "recordar usuario" el correo ya viene escrito y el primer campo vacio es la contraseña.
        assert(['auth-email', 'auth-password'].includes(document.activeElement.id), 'el foco tiene que caer en el formulario, cayo en ' + document.activeElement.id);
      });

      test('puerta: pulsar "Registrate" desde abajo no deja la pagina a media altura', () => {
        // El caso medido roto: la persona baja, pulsa el enlace del pie y el registro nacia con el
        // scroll del inicio de sesion.
        ov.scrollTop = 250;
        assert(ov.scrollTop > 0, 'la prueba no pudo desplazar la puerta, asi que no mide nada');
        q('#auth-toggle').click();
        assertEqual(q('h2').textContent, 'Crear cuenta');
        assertEqual(ov.scrollTop, 0, 'scroll');
        assertEqual(document.activeElement.id, 'auth-firstname', 'foco');
      });

      test('puerta: el registro ya no pide el estado, conserva el hospital y exige ocho campos', () => {
        // Decision del autor (19/11/2026): el registro es la puerta 1 y tenia 9 campos obligatorios en
        // una pantalla de mas de 2000 px en un telefono. El hospital se queda (alimenta el canal
        // "hospital por hospital" y el conteo de sedes de Admin); el estado sale, y nada calcula con
        // el. Si alguien vuelve a pedirlo, que sea una decision y no un descuido.
        assert(!q('#auth-state'), 'el registro volvio a pedir el estado');
        assert(q('#auth-hospital') && q('#auth-hospital').required, 'el hospital tiene que seguir siendo obligatorio');
        const obligatorios = [...md.querySelectorAll('#auth-form [required]')].map(c => c.id).sort();
        assertEqual(obligatorios, ['auth-country', 'auth-email', 'auth-firstname', 'auth-hospital', 'auth-lastname',
          'auth-password', 'auth-password-confirm', 'auth-terms'], 'campos obligatorios');
      });

      test('puerta: un error devuelve lo escrito, menos las contraseñas, y lleva el foco al aviso', () => {
        escribe('auth-firstname', 'Prueba'); escribe('auth-lastname', 'Local'); escribe('auth-hospital', 'Hospital de prueba');
        escribe('auth-country', 'Mexico');
        escribe('auth-year', q('#auth-year').options[2].value); escribe('auth-referral', q('#auth-referral').options[1].value);
        escribe('auth-pediatria', true); escribe('auth-terms', true);
        escribe('auth-email', 'sin-arroba'); escribe('auth-password', 'Abcdef12'); escribe('auth-password-confirm', 'Abcdef13');
        ov.scrollTop = 250;
        q('#auth-form').dispatchEvent(new Event('submit', { cancelable: true }));
        const aviso = q('.auth-error');
        assert(aviso && /no coinciden/.test(aviso.textContent), 'el error de contraseñas distintas no se pinto: si el orden de las validaciones cambio, esta prueba ya no es segura');
        assertEqual(aviso.getAttribute('role'), 'alert', 'el aviso tiene que anunciarse solo');
        assertEqual(document.activeElement, aviso, 'el foco tiene que ir al aviso');
        assertEqual(ov.scrollTop, 0, 'el aviso tiene que quedar a la vista');
        assertEqual([q('#auth-firstname').value, q('#auth-lastname').value, q('#auth-hospital').value, q('#auth-country').value, q('#auth-email').value],
          ['Prueba', 'Local', 'Hospital de prueba', 'Mexico', 'sin-arroba'], 'campos de texto');
        assertEqual([q('#auth-year').selectedIndex, q('#auth-referral').selectedIndex, q('#auth-pediatria').checked, q('#auth-terms').checked],
          [2, 1, true, true], 'selectores y casillas');
        assertEqual([q('#auth-password').value, q('#auth-password-confirm').value], ['', ''], 'las contraseñas nunca se devuelven');
      });

      test('puerta: lo escrito no sobrevive a la siguiente pintura (tablet compartida)', () => {
        q('#auth-toggle').click(); // inicio de sesion
        q('#auth-toggle').click(); // registro otra vez
        assertEqual([q('#auth-firstname').value, q('#auth-hospital').value, q('#auth-email').value], ['', '', ''],
          'el borrador de una persona aparecio en el formulario de la siguiente');
      });
    } finally {
      if (!q('#auth-cta-signup')) q('#auth-toggle').click(); // la puerta vuelve a su pagina de partida
      ov.remove();
      document.body.style.overflow = ''; // showOverlay() lo dejo en 'hidden'
    }
  }

  /* ---------------- Los terminos dicen lo que el codigo hace (engine/auth.js) ---------------- */
  // La seccion 5 decia "MIOsler comparte de forma anonima ... No se comparte el contenido de tus
  // respuestas ni tu identidad" mientras usage-tracking.js guardaba los contadores con syncSet, o
  // sea dentro de users/{uid}, el mismo documento que lleva el correo, el nombre y el hospital, y
  // Admin los lee de ahi. De las tres afirmaciones solo una era cierta (el contenido de las
  // respuestas no se guarda). No era un matiz de redaccion: era la unica frase de los terminos que
  // el propio codigo desmentia. Estas pruebas atan el texto al comportamiento, para que corregir
  // uno sin el otro ponga la suite en rojo.
  const { termsAndConditionsHTML } = await import('./engine/auth.js');
  const fuenteTracking = await (await fetch('./engine/usage-tracking.js?v=' + Date.now())).text();
  const terminos = termsAndConditionsHTML();
  const seccion5 = terminos.slice(terminos.indexOf('5. Analítica de uso'), terminos.indexOf('6. Notas del tema'));

  test('términos: los contadores se guardan identificados y la sección 5 lo dice', () => {
    assert(/syncSet\(STATS_KEY/.test(fuenteTracking),
      'usage-tracking.js deberia seguir guardando con syncSet, o sea en users/{uid}; si eso cambia, esta prueba hay que rehacerla');
    assert(seccion5.length > 300, 'no se encontro la seccion 5 de los terminos');
    assert(!/de forma an[óo]nima/i.test(seccion5),
      'los contadores viven en users/{uid} junto al correo y el hospital: no se pueden anunciar como anonimos');
    assert(/No son an[óo]nimos/.test(seccion5), 'la seccion 5 tiene que decirlo en voz alta, no omitirlo');
    assert(/asociados a ti/.test(seccion5), 'tiene que decir que estan asociados a la cuenta');
    assert(/el autor tiene acceso a ellos/.test(seccion5), 'y quien los puede ver');
  });

  test('términos: la sección 5 también dice lo que NO se hace', () => {
    // Lo que de verdad protege al residente no es un "anonimo" falso: es que no hay terceros.
    assert(/ning[úu]n tercero/.test(seccion5), 'no se envian a ningun tercero, que es lo que si es cierto');
    assert(/contenido de tus respuestas/.test(seccion5), 'la unica promesa de la version anterior que si se cumplia se conserva');
    assert(/no son opcionales/.test(seccion5), 'no existe ningun ajuste para desactivarla, asi que no se insinua que lo haya');
  });

  /* ---------------- Número de la ficha abierta (engine/study-view.js) ----------------
     Hasta el 6 dic 2026 el rótulo "Complicación X / N" contaba la posición en el array y la
     navegación contaba el orden de `compGroups`; en 16 temas no coincidían. */
  const { numeroFicha } = await import('./engine/study-view.js');

  test('ficha: el número sale del orden de navegación, no del array', () => {
    // El caso de hipertension-pulmonar antes de reordenar: la ficha era la séptima del array y la
    // quinta de los grupos. El rótulo tiene que decir lo mismo que la navegación.
    const orden = ['G1', 'G2', 'G3', 'G4', 'Cor pulmonale', 'Fallo VD', 'G5'];
    const r = numeroFicha(orden, 'Cor pulmonale', 6, 7);
    assertEqual(r.n, 5);
    assertEqual(r.de, 7);
  });

  test('ficha: una ficha que no está en ningún grupo no pinta "0 / N"', () => {
    const r = numeroFicha(['A', 'B'], 'C', 2, 3);
    assertEqual(r.n, 3, 'cae a su posición en el array');
    assertEqual(r.de, 3, 'y al total del array, que sí la cuenta');
  });

  // La navegación y el número de la ficha recorren `compGroups`: una ficha que falte ahí no se
  // alcanza con Anterior y Siguiente, y un nombre de grupo mal escrito apunta a nada. Los temas se
  // cargan antes de la prueba porque `test()` es síncrono: un cuerpo async pasaría siempre.
  const { registry: registroGrupos, loadTopic: cargarGrupos } = await import('./topics/registry.js');
  const fallosGrupos = [];
  let temasConGrupos = 0;
  for (const e of registroGrupos) {
    const t = await cargarGrupos(e.id);
    const grupos = (t && t.compGroups) || [];
    if (!grupos.length) continue;
    temasConGrupos++;
    const orden = grupos.flatMap(g => g.items);
    const nombres = ((t.content && t.content.complicaciones) || []).map(c => c.nombre);
    nombres.forEach(n => {
      const veces = orden.filter(x => x === n).length;
      if (veces !== 1) fallosGrupos.push(`${e.id} / ${n}: ${veces} veces en compGroups`);
    });
    orden.filter(n => !nombres.includes(n)).forEach(n => fallosGrupos.push(`${e.id} / ${n}: en compGroups sin ficha`));
  }
  test('ficha: cada ficha de cada tema está en un grupo, una sola vez, y cada grupo nombra fichas que existen', () => {
    assert(temasConGrupos > 0, 'la prueba recorrió algún tema con grupos');
    assert(!fallosGrupos.length, fallosGrupos.join('; '));
  });

  /* ---------------- Campos "No aplica" de la ficha (engine/study-view.js) ---------------- */
  /* ---------------- Colores fijos en modo oscuro (engine/study-view.js) ---------------- */
  const { textoFigura } = await import('./engine/study-view.js');
  test('figuras: el texto con color fijo se aclara en oscuro, y el blanco y las formas no se tocan', () => {
    const r = textoFigura('<rect fill="#8c2e3a"/><text x="1" fill="#8c2e3a">a</text><text fill="#fff">b</text><text fill="var(--ink)">c</text>');
    assert(r.includes('<rect fill="#8c2e3a"/>'), 'no debia tocar la forma');
    assert(r.includes('<text x="1" fill="color-mix(in srgb, #8c2e3a var(--texto-mezcla, 100%), white)">'), r);
    assert(r.includes('<text fill="#fff">') && r.includes('<text fill="var(--ink)">'), 'no debia tocar blanco ni variables');
    assertEqual(textoFigura(null), '');
  });

  const { esNoAplica, fichaSinVacios } = await import('./engine/study-view.js');
  test('ficha: un campo que solo dice "No aplica" no se pinta', () => {
    ['No aplica', 'No aplica.', ' no aplica ', 'No aplica de forma directa.', 'No aplica a este tema.',
      'No aplica de forma directa a esta complicación en sí.'].forEach(v => assert(esNoAplica(v), `"${v}" se debe ocultar`));
  });
  test('ficha: un "No aplica" que explica algo se sigue pintando', () => {
    ['No aplica en la fase aguda.', 'No aplica salvo estado epiléptico asociado.', 'No aplica: es prevención. Ver la figura 3.',
      'No aplica de forma directa; la biopsia es diagnóstica, no terapéutica.', '', undefined, null, ['No aplica']]
      .forEach(v => assert(!esNoAplica(v), `"${v}" no se debe ocultar`));
  });
  test('ficha: quitar los vacíos no modifica la ficha original', () => {
    const c = { nombre: 'X', imagen: 'No aplica', clinica: 'Dolor', algoritmo: ['a'] };
    assertEqual(Object.keys(fichaSinVacios(c)).join(), 'nombre,clinica,algoritmo');
    assertEqual(c.imagen, 'No aplica');
  });

  /* ---------------- Lugar de la cita de la definición (engine/study-view.js) ---------------- */
  const { citaTrasPrimerParrafo } = await import('./engine/study-view.js');
  test('cita de la definición: en un texto de varios párrafos cierra el primero, no el último', () => {
    assertEqual(citaTrasPrimerParrafo('<p style="x">Uno.</p><p>Dos.</p>', '[1]'), '<p style="x">Uno.[1]</p><p>Dos.</p>');
  });
  test('cita de la definición: va antes de la figura metida en el primer párrafo', () => {
    assertEqual(citaTrasPrimerParrafo('<p>Uno.<div>fig</div></p>', '[1]'), '<p>Uno.[1]<div>fig</div></p>');
  });
  test('cita de la definición: en texto plano va al final y sin cita no toca nada', () => {
    assertEqual(citaTrasPrimerParrafo('Uno.', '[1]'), 'Uno.[1]');
    assertEqual(citaTrasPrimerParrafo('<p>Uno.</p>', ''), '<p>Uno.</p>');
  });

  /* ---------------- Trampa de foco de las capas modales (engine/study-view.js) ---------------- */
  const { capaModalSuperior, focoDelTabulador } = await import('./engine/study-view.js');

  test('capas modales: manda la de arriba, no la primera activa', () => {
    // El caso real: los términos abiertos sobre el login, que sigue activo debajo. Si gana
    // #overlay, el tabulador recorre el formulario de registro que queda tapado.
    assertEqual(capaModalSuperior([
      { id: 'overlay', activa: true },
      { id: 'terms-overlay', activa: true },
      { id: 'img-lightbox', activa: false }
    ]), 'terms-overlay');
    assertEqual(capaModalSuperior([
      { id: 'overlay', activa: true },
      { id: 'terms-overlay', activa: false },
      { id: 'img-lightbox', activa: true }
    ]), 'img-lightbox');
  });

  test('capas modales: sin ninguna activa no hay trampa', () => {
    assertEqual(capaModalSuperior([
      { id: 'overlay', activa: false },
      { id: 'terms-overlay', activa: false }
    ]), null);
    assertEqual(capaModalSuperior([]), null);
  });

  test('foco: con el foco FUERA de la capa, el tabulador vuelve dentro', () => {
    // Este es el defecto que tenía: al cargar la página el foco está en <body>, que no es ni el
    // primero ni el último del recorrido, así que la versión anterior dejaba pasar la tecla y
    // dos pulsaciones bastaban para llegar a la nav de la app, detrás de la puerta de acceso.
    assertEqual(focoDelTabulador(false, false, false, false), 'primero');
    assertEqual(focoDelTabulador(false, false, false, true), 'ultimo');
  });

  test('foco: dentro de la capa solo se envuelve en los dos extremos', () => {
    assertEqual(focoDelTabulador(true, false, true, false), 'primero');
    assertEqual(focoDelTabulador(true, true, false, true), 'ultimo');
    // En medio del recorrido no se toca: el tabulado normal tiene que seguir funcionando.
    assertEqual(focoDelTabulador(true, false, false, false), null);
    assertEqual(focoDelTabulador(true, false, false, true), null);
    // Y en el extremo contrario al sentido de la marcha tampoco.
    assertEqual(focoDelTabulador(true, true, false, false), null);
    assertEqual(focoDelTabulador(true, false, true, true), null);
  });

  /* ---------------- Candado de las fichas, por la interfaz (engine/study-view.js) ----------------
     El 5 de diciembre de 2026 un residente terminó el banco de Exploración Respiratoria y las
     fichas siguieron cerradas. El progreso estaba bien guardado: lo que fallaba era que la tarjeta
     se pintaba una sola vez, al montar el tema, y que el aviso del candado pedía "0 preguntas más"
     sin volver a mirar el banco. Las pruebas de isQuizCompleted() de arriba pasaban todas, porque
     el defecto no estaba en la regla sino en cuándo se consultaba. Por eso aquí se monta un tema de
     prueba con el motor real y se juega el banco pulsando, mirando la tarjeta tras CADA respuesta. */
  {
    const sv = await import('./engine/study-view.js');
    const TC = 'rm-test-candado';
    const BANCO_C = [
      { q: 'Primera pregunta del candado', options: ['a', 'b'], correct: 0, explanation: 'x' },
      { type: 'cascade', vignette: 'Caso del candado', steps: [
        { q: 'Paso uno del candado', options: ['a', 'b'], correct: 1 },
        { q: 'Paso dos del candado', options: ['a', 'b'], correct: 0 }
      ] },
      { q: 'Tercera pregunta del candado', options: ['a', 'b'], correct: 1, explanation: 'x' }
    ];
    const TEMA_C = {
      meta: { id: TC, titulo: 'Tema de prueba del candado' },
      content: { complicaciones: [] },
      study: { quiz: BANCO_C, flashcards: [{ front: 'Frente uno', back: 'Reverso uno' }, { front: 'Frente dos', back: 'Reverso dos' }] }
    };
    const tarjetaFichas = () => ([...document.querySelectorAll('#autoeval-cards .comp-card')]
      .map(c => c.textContent).find(t => /Fichas de repaso/.test(t)) || '(no hay tarjeta de fichas)');
    const conTemaMontado = (fn) => {
      const raiz = document.createElement('div'); raiz.id = 'study-root'; raiz.hidden = true;
      const capa = document.createElement('div'); capa.id = 'overlay'; capa.hidden = true;
      const modal = document.createElement('div'); modal.id = 'modal';
      capa.append(modal);
      document.body.append(raiz, capa);
      syncSet('rm:quiz-srs:' + TC, {});
      // La prueba de cierre de sesión de arriba lee esta clave con `null` de respaldo, y syncGet
      // guarda en su espejo el respaldo de quien lee primero: sin esto, recordProgress() recibe
      // null en vez de un objeto. En la app nadie la lee así.
      const habiaProgreso = syncGet('rm:quiz-progress', null);
      if (!habiaProgreso || typeof habiaProgreso !== 'object') syncSet('rm:quiz-progress', {});
      try {
        sv.mountStudy(TEMA_C);
        fn(modal);
      } finally {
        raiz.remove(); capa.remove();
        document.body.style.overflow = '';
        syncSet('rm:quiz-srs:' + TC, {});
        localStorage.removeItem('rm:quiz-srs:' + TC);
        const prog = syncGet('rm:quiz-progress', {});
        if (prog && prog[TC]) { delete prog[TC]; syncSet('rm:quiz-progress', prog); }
        if (!habiaProgreso) localStorage.removeItem('rm:quiz-progress');
      }
    };
    // Juega el banco entero eligiendo siempre la primera opción; `alResponder(n)` corre cuando la
    // pregunta n ya quedó calificada (en una cascada, tras su último paso) y antes de pasar a la
    // siguiente, que es justo el momento en que alguien podría cerrar el banco.
    const jugarBanco = (modal, alResponder) => {
      let items = 0, vueltas = 0;
      window.openQuiz();
      while (!/Resultado final/.test(modal.textContent) && vueltas++ < 30) {
        window.selectQuizOption(0);
        window.confirmQuizAnswer();
        if (/Continuar caso/.test(modal.textContent)) { window.nextCascadeStep(); continue; }
        items++;
        if (alResponder) alResponder(items);
        window.nextQuiz();
      }
      return items;
    };

    test('fichas: la tarjeta se abre en cuanto se responde la última pregunta, sin volver a entrar al tema', () => {
      conTemaMontado(modal => {
        assert(/🔒/.test(tarjetaFichas()) && /Responde 3 preguntas más/.test(tarjetaFichas()),
          'al empezar tiene que estar cerrada y pedir las 3: ' + tarjetaFichas());
        const jugadas = jugarBanco(modal, n => {
          const faltan = BANCO_C.length - n;
          if (faltan > 0) {
            assert(new RegExp('Responde ' + faltan + ' pregunta').test(tarjetaFichas()),
              `tras responder ${n}, la tarjeta tiene que pedir ${faltan}: ${tarjetaFichas()}`);
          } else {
            assert(!/🔒/.test(tarjetaFichas()) && /2 fichas/.test(tarjetaFichas()),
              'con la última respondida y el banco aún abierto, la tarjeta ya tiene que estar abierta: ' + tarjetaFichas());
          }
        });
        assertEqual(jugadas, BANCO_C.length, 'preguntas jugadas');
        assert(isQuizCompleted(TC, BANCO_C), 'el banco quedó completo');
      });
    });

    test('fichas: el resultado final anuncia el desbloqueo solo en el intento que lo logró', () => {
      conTemaMontado(modal => {
        jugarBanco(modal);
        assert(/Desbloqueaste las fichas de repaso/.test(modal.textContent), 'el intento que completa el banco lo dice');
        assert(/Abrir las fichas/.test(modal.textContent), 'y ofrece abrirlas desde ahí');
        jugarBanco(modal);
        assert(/Resultado final/.test(modal.textContent), 'el reintento también llega al resultado');
        assert(!/Desbloqueaste/.test(modal.textContent), 'un reintento con el banco ya completo no lo vuelve a anunciar');
      });
    });

    test('fichas: el aviso del candado vuelve a mirar el banco en vez de pedir "0 preguntas más"', () => {
      conTemaMontado(modal => {
        // El banco se completa por fuera de la tarjeta (examen simulado, otro dispositivo), así
        // que la tarjeta pintada sigue cerrada y es la que el residente pulsa.
        BANCO_C.forEach(q => updateQuizSRS(TC, q, true));
        assert(/🔒/.test(tarjetaFichas()), 'la tarjeta pintada antes sigue cerrada');
        window.lockedFlashcardsNotice();
        assert(!/0 preguntas más/.test(modal.textContent), 'nunca puede pedir cero preguntas');
        assert(/Ficha 1 \/ 2/.test(modal.textContent), 'con el banco completo abre las fichas: ' + modal.textContent.slice(0, 120));
        assert(!/🔒/.test(tarjetaFichas()), 'y deja la tarjeta repintada abierta');
      });
    });

    test('fichas: con el banco incompleto el aviso sigue cerrado y cuenta lo que falta', () => {
      conTemaMontado(modal => {
        updateQuizSRS(TC, BANCO_C[0], false);
        window.openFlashcards();
        assert(/Fichas de repaso bloqueadas/.test(modal.textContent), 'abrir las fichas por la puerta de atrás no salta el candado');
        assert(/Responde 2 preguntas más/.test(modal.textContent), 'y cuenta las que faltan: ' + modal.textContent.slice(0, 160));
      });
    });
  }

  /* ---------------- Calculadoras clínicas: Sepsis ---------------- */
  const sepsisCalc = (await import('./topics/sepsis/calculators.js')).calculators;
  const cribado = sepsisCalc.find(c => c.key === 'cribado');
  const sofa2 = sepsisCalc.find(c => c.key === 'sofa2');

  // La SSC 2026 recomienda de forma fuerte NEWS/NEWS2/MEWS/SIRS por encima del qSOFA como cribado
  // único. El caso que motiva esa recomendación es justo este: SIRS lo detecta, el qSOFA no.
  test('cribado de sepsis: SIRS positivo con qSOFA negativo (la discordancia que motiva la SSC 2026)', () => {
    const r = cribado.compute({ temp: 38.5, fc: 110, fr: 24, pas: 130, leucos: 15, paco2: null, bandas: false, mental: false });
    assertEqual(r.sirs, 4, 'los cuatro criterios de SIRS se cumplen');
    assert(r.sirsPos, 'el SIRS debería ser positivo');
    assertEqual(r.q, 1, 'solo suma la frecuencia respiratoria ≥22');
    assert(!r.qPos, 'el qSOFA no debería ser positivo');
    assert(r.discordante, 'las dos escalas discrepan');
  });

  test('cribado de sepsis: qSOFA 2 de 3 con SIRS negativo', () => {
    const r = cribado.compute({ temp: 37, fc: 80, fr: 18, pas: 95, leucos: null, paco2: null, bandas: false, mental: true });
    assertEqual(r.q, 2, 'alteración mental y sistólica ≤100');
    assert(r.qPos, 'el qSOFA debería ser positivo');
    assertEqual(r.sirs, 0, 'ningún criterio de SIRS se cumple');
    assert(r.leucoFalta, 'sin leucocitos ni bandas el SIRS queda sobre 3 criterios');
  });

  test('cribado de sepsis: la PaCO₂ baja cumple el criterio respiratorio del SIRS aunque la FR sea normal', () => {
    const r = cribado.compute({ temp: 37, fc: 80, fr: 16, pas: 130, leucos: 8, paco2: 28, bandas: false, mental: false });
    assertEqual(r.sirs, 1, 'solo suma el criterio respiratorio, por la PaCO₂ <32');
  });

  test('cribado de sepsis: sin las constantes básicas no calcula (retorna null)', () => {
    assertEqual(cribado.compute({ temp: null, fc: 80, fr: 18, pas: 95, leucos: null, paco2: null, bandas: false, mental: false }), null);
  });

  test('SOFA-2: todos los sistemas en 0 da puntaje 0', () => {
    assertEqual(sofa2.compute({ brain: 0, resp: 0, cardio: 0, kidney: 0, liver: 0.8, plt: 200 }), { s: 0, liverPts: 0, pltPts: 0 });
  });

  test('SOFA-2: bilirrubina y plaquetas alteradas suman los puntos correctos', () => {
    const r = sofa2.compute({ brain: 1, resp: 1, cardio: 1, kidney: 1, liver: 7.0, plt: 60 });
    assertEqual(r.liverPts, 3);
    assertEqual(r.pltPts, 3);
    assertEqual(r.s, 1 + 1 + 1 + 1 + 3 + 3);
  });

  test('SOFA-2: sin bilirrubina ni plaquetas no calcula (retorna null)', () => {
    assertEqual(sofa2.compute({ brain: 0, resp: 0, cardio: 0, kidney: 0, liver: null, plt: null }), null);
  });

  /* ---------------- Calculadoras clínicas: Cirrosis ---------------- */
  const cirrosisCalc = (await import('./topics/cirrosis-hepatica/calculators.js')).calculators;
  const childPugh = cirrosisCalc.find(c => c.key === 'childpugh');

  test('Child-Pugh: el mínimo (5 puntos) clasifica como A', () => {
    const r = childPugh.compute({ bili: 1, alb: 1, inr: 1, asc: 1, he: 1 });
    assertEqual(r.sum, 5);
    assertEqual(r.cls, 'A');
  });

  test('Child-Pugh: el máximo (15 puntos) clasifica como C', () => {
    const r = childPugh.compute({ bili: 3, alb: 3, inr: 3, asc: 3, he: 3 });
    assertEqual(r.sum, 15);
    assertEqual(r.cls, 'C');
  });

  /* Grado de ACLF del consenso multisociedad 2026 (tablas 2 y 3, J Hepatol 2026). El primer caso es
     la pregunta del banco: si alguien toca un umbral, el tema dejaria de concordar consigo mismo. */
  const aclfConsenso = cirrosisCalc.find(c => c.key === 'aclfconsenso');
  const aclf = v => aclfConsenso.compute(Object.assign({ bili: null, inr: null, renal: 0, ence: 0, circ: 0, resp: 0, monit: false }, v));

  test('ACLF consenso 2026: la falla hepática es requisito, con los bordes en 5 mg/dL e INR 1.5', () => {
    assertEqual(aclf({ bili: 6.4, inr: 1.7, renal: 1 }).grado, 1, 'la pregunta del banco: AKI estadio 1 es disfunción, grado 1');
    assertEqual(aclf({ bili: 5, inr: 1.5, ence: 1 }).grado, 1, 'los dos umbrales son inclusivos');
    const sinHepatica = aclf({ bili: 4.9, inr: 2.0, renal: 2, ence: 2 });
    assert(!sinHepatica.hepatica && sinHepatica.grado === 0, 'sin falla hepática no hay ACLF, aunque haya dos fallas extrahepáticas');
    assertEqual(aclf({ bili: 8, inr: 1.4, renal: 2 }).grado, 0, 'el INR también es requisito');
    assertEqual(aclf({ bili: 8, inr: 2 }).grado, 0, 'falla hepática sola todavía no es ACLF');
    assertEqual(aclf({ bili: 7 }), null, 'sin INR no calcula');
  });

  test('ACLF consenso 2026: el grado lo dan las fallas extrahepáticas', () => {
    assertEqual(aclf({ bili: 9, inr: 2.1, renal: 2, ence: 1 }).grado, 2, 'una falla extrahepática es grado 2');
    assertEqual(aclf({ bili: 9, inr: 2.1, renal: 1, ence: 1, circ: 1, resp: 1, monit: true }).grado, 1, 'cuatro disfunciones sin falla no pasan del grado 1');
    assertEqual(aclf({ bili: 12, inr: 2.5, renal: 2, circ: 2, monit: true }).grado, 3, 'dos fallas extrahepáticas es grado 3');
  });

  test('ACLF consenso 2026: la disfunción circulatoria y la respiratoria solo cuentan en área monitorizada', () => {
    assertEqual(aclf({ bili: 7, inr: 1.8, circ: 1 }).grado, 0, 'PAM <65 en sala general no cuenta');
    assertEqual(aclf({ bili: 7, inr: 1.8, circ: 1, monit: true }).grado, 1, 'la misma PAM en UCI es disfunción');
    assertEqual(aclf({ bili: 7, inr: 1.8, resp: 1 }).grado, 0, 'PaO2/FiO2 de 225 a 300 en sala general no cuenta');
    assertEqual(aclf({ bili: 7, inr: 1.8, resp: 2 }).grado, 2, 'la falla respiratoria cuenta siempre');
  });

  /* ---------------- Calculadoras clínicas: gasometría del tema Sodio, Potasio y Ácido-Base ----------------
     Hallado en la revisión general del 6 dic 2026: el cociente delta se sacaba con cualquier anión
     gap mayor de 12, haya o no acidosis metabólica. En una alcalosis metabólica salía negativo y se
     leía como "acidosis de anión gap normal", y con un primario respiratorio contradecía la
     respuesta esperada. Los casos dan la misma lectura que la calculadora de equilibrio-acido-base. */
  const metaA1c = (await import('./topics/diabetes-mellitus/calculators.js')).calculators.find(c => c.key === 'metas-hba1c');
  test('diabetes: la fragilidad o una vida corta mandan sobre la suma en la meta de HbA1c', () => {
    const fav = { hipo: '-1', duracion: '-1', expectativa: '-1', comorbilidad: '-1', vascular: '-1', apoyo: '-1' };
    const meta = c => metaA1c.compute({ ...fav, ...c }).meta;
    assert(meta({}) === 'menor de 6.5%', 'todo favorable admite la meta estricta');
    assert(meta({ comorbilidad: '1' }) === 'menor de 8%', 'fragil con el resto favorable: menor de 8%');
    assert(meta({ expectativa: '1' }) === 'sin cifra fija', 'vida corta con el resto favorable: no depender de la HbA1c');
    assert(meta({ expectativa: '1', comorbilidad: '1' }) === 'sin cifra fija', 'vida corta y fragil: no depender de la HbA1c');
    assert(meta({ hipo: '1' }) === 'menor de 7%', 'riesgo alto de hipoglucemia: sin meta estricta');
    assert(meta({ duracion: '1', vascular: '1' }) === 'menor de 7%', 'perfil mixto: meta estandar');
    assert(meta({ hipo: '1', duracion: '1', vascular: '1', apoyo: '1' }) === 'menor de 8%', 'suma desfavorable: menor de 8%');
    assert(metaA1c.compute({ ...fav, hipo: '' }) === null, 'incompleta: sin resultado');
  });
  const gasoVieja = (await import('./topics/sodio-potasio-acido-base/calculators.js')).calculators.find(c => c.key === 'acido-base');
  const gasoTexto = v => {
    const r = gasoVieja.compute(Object.assign({ cronico: false, na: null, cl: null, alb: null }, v));
    return { r, t: gasoVieja.format(r).replace(/<[^>]+>/g, '') };
  };

  test('gasometría (sodio-potasio): la alcalosis metabólica con anión gap alto no se lee como acidosis de anión gap normal', () => {
    const { r, t } = gasoTexto({ ph: 7.50, pco2: 48, hco3: 36, na: 140, cl: 88 });
    assertEqual(r.delta, null, 'sin acidosis metabólica primaria no hay cociente delta');
    assert(!/anión gap normal/.test(t), 'no anuncia una acidosis de anión gap normal');
    assert(/otro trastorno contrarresta/.test(t), 'un anión gap de 16 en la alcalemia destapa la acidosis escondida');
  });

  test('gasometría (sodio-potasio): con un primario respiratorio el cociente delta no contradice la respuesta esperada', () => {
    const { r, t } = gasoTexto({ ph: 7.20, pco2: 60, hco3: 23, na: 140, cl: 100 });
    assert(r.acidosisMetabolica, 'el bicarbonato por debajo de lo esperado es una acidosis metabólica añadida');
    assertEqual(r.delta, null);
    assert(!/alcalosis metabólica/.test(t), 'no dice a la vez acidosis y alcalosis metabólica');
    assert(/Elevado/.test(t) && /no se calcula aquí/.test(t), t);
  });

  test('gasometría (sodio-potasio): la alcalosis respiratoria pura no se rotula como acidosis', () => {
    const { t } = gasoTexto({ ph: 7.55, pco2: 25, hco3: 21, na: 140, cl: 104 });
    assert(!/acidosis con anión gap elevado/.test(t), t);
    assert(/Algo por encima de 12/.test(t), t);
  });

  test('gasometría (sodio-potasio): la acidosis metabólica conserva su cociente delta y su lectura', () => {
    const { r, t } = gasoTexto({ ph: 7.30, pco2: 30, hco3: 14, na: 140, cl: 100 });
    assertEqual(Math.round(r.delta * 100) / 100, 1.4);
    assert(/acidosis con anión gap elevado pura/.test(t), t);
    const normal = gasoTexto({ ph: 7.30, pco2: 30, hco3: 14, na: 140, cl: 114 });
    assert(/pérdidas digestivas o tubulares/.test(normal.t), 'la de anión gap normal sigue orientando a pérdidas');
  });

  test('gasometría (sodio-potasio): el pH normal con anión gap de 26 destapa la acidosis escondida', () => {
    const { t } = gasoTexto({ ph: 7.40, pco2: 40, hco3: 24, na: 140, cl: 90 });
    assert(/otro trastorno contrarresta/.test(t), t);
  });

  /* Índice sTfR/log ferritina (anemia de enfermedad crónica), hallado en la misma revisión: con
     ferritina de 1 el logaritmo es 0 y el índice salía "Infinity"; por debajo de 1 salía negativo y
     caía en la banda que lee "AEC pura", justo con los depósitos vacíos. */
  const sodioCalcs = (await import('./topics/sodio-potasio-acido-base/calculators.js')).calculators;
  const calcDe = (lista, key) => { const c = lista.find(x => x.key === key); return v => c.format(c.compute(v)); };
  test('sodio: pasar de 130 demasiado rapido sigue siendo una sobrecorreccion', () => {
    const f = calcDe(sodioCalcs, 'correccion-sodio');
    const con = (inicial, actual, horas, extra) => f({ inicial, actual, horas, cronica: 'cronica', ...extra });
    assert(/superado en 9.0/.test(con(112, 131, 10)), '112 a 131 en 10 h');
    assert(/superado en 5.0/.test(con(110, 125, 23.5)) && /superado en 5.0/.test(con(110, 125, 24)), 'la hora 24 no regala margen');
    assert(/margen de 2.0/.test(con(112, 120, 12)) && /margen de <strong>4.0/.test(con(112, 118, 12)));
    assert(/alcanzó/.test(con(122, 131, 20)) && !/superado/.test(con(122, 131, 20)));
    assert(/Falta el/.test(con(110, 124, 30)) && !/margen de <strong>/.test(con(110, 124, 30)), 'pasadas 24 h pide el sodio del periodo');
    assert(/superado en 3.0/.test(con(110, 125, 40, { naPeriodo: 114 })), 'subio 11 en el periodo');
    assert(/margen de <strong>4.0/.test(con(110, 122, 40, { naPeriodo: 118 })));
    assert(/superado/.test(con(110, 131, 40)) && !/superado/.test(con(110, 136, 90)), 'el techo acumulado rige hasta 130');
  });
  test('sodio: no indica salino hipertonico si la glucosa explica el sodio bajo', () => {
    const f = calcDe(sodioCalcs, sodioCalcs.find(c => c.fields.some(x => x.id === 'sp-h-s')).key);
    const alta = f({ na: 125, glu: 700, sintomas: 'graves', peso: 70 });
    assert(/No está indicado el salino al 3%/.test(alta) && !/Infundir/.test(alta));
    assert(/Infundir <strong>140 mL/.test(f({ na: 112, glu: 100, sintomas: 'graves', peso: 70 })));
    assert(/Infundir/.test(f({ na: 120, glu: 300, sintomas: 'graves', peso: 70 })), 'corregido 124.8 sigue siendo hiponatremia');
  });
  const svaCalcs = (await import('./topics/soporte-vital-avanzado/calculators.js')).calculators;
  test('descarga: las compresiones inmediatas solo se piden en la parada', () => {
    const f = calcDe(svaCalcs, 'energia-descarga');
    assert(/reanudar las compresiones inmediatamente/.test(f({ esc: 'parada' })));
    ['fa', 'flutter', 'tsv', 'tvmono'].forEach(esc => {
      assert(/tiene pulso/.test(f({ esc })) && !/sin comprobar el pulso/.test(f({ esc })), esc);
    });
    assert(/si el paciente no tiene pulso/.test(f({ esc: 'tvpoli' })));
  });

  const stfrCalc = (await import('./topics/anemia-enfermedad-cronica/calculators.js')).calculators.find(c => c.key === 'stfrferritina');

  test('sTfR/log ferritina: con ferritina de 1 ng/mL o menos no da índice y dice ferropenia', () => {
    for (const ferritina of [1, 0.5, 0]) {
      const r = stfrCalc.compute({ stfr: 3, ferritina });
      assert(r && r.sinIndice, `ferritina ${ferritina}: sin índice`);
      const t = stfrCalc.format(r) + ' ' + stfrCalc.fragment(r);
      assert(!/Infinity|NaN|AEC pura/.test(t), `ferritina ${ferritina}: ${t}`);
      assert(/ferropenia/.test(t), t);
    }
    assertEqual(stfrCalc.compute({ stfr: 3, ferritina: -2 }), null, 'una ferritina negativa no calcula');
  });

  test('sTfR/log ferritina: las tres bandas siguen igual por encima de 1', () => {
    assertEqual(stfrCalc.compute({ stfr: 1.8, ferritina: 100 }).index, 0.9);
    assert(/AEC pura/.test(stfrCalc.compute({ stfr: 1.8, ferritina: 100 }).interp));
    assert(/indeterminada/.test(stfrCalc.compute({ stfr: 3, ferritina: 100 }).interp));
    assert(/ferropenia verdadera/.test(stfrCalc.compute({ stfr: 3, ferritina: 10 }).interp));
  });

  /* ---------------- Calculadoras clínicas: Espirometría y pruebas de función respiratoria ----------------
     Los casos son los mismos números que afirman el banco de preguntas y la ficha de la prueba
     broncodilatadora: si alguien toca un umbral, el tema dejaría de concordar consigo mismo. */
  const pfrMod = await import('./topics/espirometria/calculators.js');
  const pfr = key => pfrMod.calculators.find(c => c.key === key);

  test('espirometría: grado de calidad ATS/ERS 2019 en sus bordes', () => {
    const g = pfrMod.gradoCalidad;
    assertEqual(g(3, false, 150), 'A');
    assertEqual(g(2, false, 150), 'B', 'dos aceptables dentro de 150 mL es B, no A');
    assertEqual(g(2, false, 180), 'C', 'la pregunta del banco: 180 mL con dos aceptables');
    assertEqual(g(4, false, 250), 'D');
    assertEqual(g(3, false, 260), 'E');
    assertEqual(g(1, false, null), 'E');
    assertEqual(g(0, true, null), 'U');
    assertEqual(g(0, false, null), 'F');
    assertEqual(pfr('pfr-calidad-espiro').compute({ acept: 2, dif: null, util: '' }), null, 'con dos aceptables falta la diferencia');
  });

  test('espirometría: patrón y gravedad por z (ERS/ATS 2022)', () => {
    const p = pfrMod.patronEspirometrico;
    assertEqual(p(-0.6, 0.2, -0.3, null).patron, 'Normal');
    const obs = p(-2.4, -0.5, -3.1, null);
    assertEqual(obs.patron, 'Obstructivo');
    assertEqual(obs.gravedad, 'moderada', 'z del FEV1 de -3.1 es moderada');
    assert(/disanáptico/.test(p(-2.0, 0.5, -0.2, null).patron), 'cociente bajo con FEV1 y FVC normales');
    assert(/Posible restricción/.test(p(0.9, -2.3, -1.9, null).patron), 'FVC baja con cociente normal y sin TLC');
    assertEqual(p(0.9, -2.3, -1.9, -2.4).patron, 'Restricción confirmada (TLC baja)');
    assert(/no específico/.test(p(0.9, -2.3, -1.9, 0.1).patron), 'con TLC normal es no específico');
    assert(/Posible mixto/.test(p(-2.4, -1.9, -2.9, null).patron), 'cociente y FVC bajos sin TLC');
    assert(/atrapamiento/.test(p(-2.4, -1.9, -2.9, 0.8).patron), 'el segundo caso en cascada: TLC normal');
    assertEqual(pfrMod.gravedadZ(-2.5), 'leve');
    assertEqual(pfrMod.gravedadZ(-4), 'moderada');
    assertEqual(pfrMod.gravedadZ(-4.4), 'grave');
  });

  test('espirometría: broncodilatador, los dos criterios con los números del banco', () => {
    const r = pfr('pfr-broncodilatador').compute({ fev1Pre: 2.00, fev1Post: 2.26, fev1Pred: 3.20, fvcPre: null, fvcPost: null, fvcPred: null });
    assert(Math.abs(r.fev1.deltaMl - 260) < 0.01, 'cambio de 260 mL');
    assert(Math.abs(r.fev1.pctBasal - 13) < 0.01, '13% del basal');
    assert(Math.abs(r.fev1.pctPred - 8.125) < 0.01, '8.1% del predicho');
    assert(r.posClasico && !r.pos2022, 'positiva por GINA y negativa por ERS/ATS 2022');
    const c = pfr('pfr-broncodilatador').compute({ fev1Pre: 3.10, fev1Post: 3.32, fev1Pred: 3.30, fvcPre: null, fvcPost: null, fvcPred: null });
    assert(!c.posClasico && !c.pos2022, 'el primer caso en cascada: negativa por ambos (220 mL, 7.1% y 6.7%)');
    assert(pfr('pfr-broncodilatador').compute({ fev1Pre: 2, fev1Post: 2.3, fev1Pred: 3, fvcPre: 3, fvcPost: null, fvcPred: null }).fvcIncompleta);
  });

  test('DLCO: el ajuste por hemoglobina es neutro en la hemoglobina de referencia', () => {
    assert(Math.abs(pfrMod.factorHb('h', 14.6) - 1) < 0.001, 'varón con 14.6 g/dL');
    assert(Math.abs(pfrMod.factorHb('m', 13.4) - 1) < 0.001, 'mujer con 13.4 g/dL');
    const r = pfr('pfr-dlco-hb').compute({ grupo: 'm', med: 55, pred: 100, hb: 9 });
    assert(r.pctAj > 64 && r.pctAj < 68, 'la pregunta del banco: 55% sin ajustar pasa a unos 66%');
  });

  test('caminata de 6 minutos: Enright 1998 y producto distancia-desaturación', () => {
    assert(Math.abs(pfrMod.enright1998('h', 60, 170, 75) - 544.7) < 0.1, 'varón de 60 años, 170 cm, 75 kg');
    assert(Math.abs(pfrMod.enright1998('m', 60, 160, 65) - 508.95) < 0.1, 'mujer de 60 años, 160 cm, 65 kg');
    const r = pfr('pfr-pc6m').compute({ sexo: 'h', edad: 60, talla: 170, peso: 75, dist: 300, spo2: 85 });
    assertEqual(r.dsp, 25500);
    assert(r.dist < 350 && !r.fueraEdad);
  });

  test('fuerza muscular, variabilidad del FEM y FeNO', () => {
    const f = pfr('pfr-fuerza').compute({ sexo: 'h', edad: 58, pi: 55, pe: 120, cvSent: 3.0, cvSup: 1.95 });
    assert(!f.piExcluye && f.peExcluye, 'la pregunta del banco: PImax baja con PEmax normal');
    assert(Math.abs(f.caidaCv - 35) < 0.01, 'caída de la capacidad vital en decúbito de 35%');
    assert(Math.abs(pfrMod.variabilidadFem(450, 400) - 11.76) < 0.01);
    assertEqual(pfrMod.categoriaFeno(62, 'adulto'), 'alta');
    assertEqual(pfrMod.categoriaFeno(30, 'nino'), 'intermedia');
    assert(pfrMod.cambioFeno(40, 60).significativo, '+20 ppb desde menos de 50');
    assert(!pfrMod.cambioFeno(60, 70).significativo, '+16.7% desde más de 50 no basta');
    assert(pfrMod.cambioFeno(80, 64).significativo, 'una reducción de 20% exacta ya cuenta');
  });

  /* ---------------- Calculadoras clínicas: Vacunación del Adulto ----------------
     Cada caso es una regla de las notas del esquema de los CDC/ACIP 2025 (p. 4, 9-11), con sus
     bordes: "más de 10 años" no incluye el 10, la ventana del embarazo va de 32 a 36 semanas
     completas y la dosis adelantada 4 días cuenta pero la de 5 no. */
  const vacMod = await import('./topics/vacunacion-adulto/calculators.js');
  const vac = key => vacMod.calculators.find(c => c.key === key);

  test('vacunación: neumococo según edad, condición y vacunas previas', () => {
    const p = vacMod.planNeumococo;
    assertEqual(p(67, 'ninguno', 'ninguna').decision, 'aplicar');
    assert(/1 año después/.test(p(67, 'ninguno', 'ninguna').plan), 'sin inmunodepresión, PPSV23 al año de la PCV15');
    assert(/8 semanas/.test(p(40, 'inmuno', 'ninguna').plan), 'inmunodepresión: intervalo corto de 8 semanas');
    assertEqual(p(40, 'ninguno', 'ninguna').decision, 'no-indicada', 'de 19 a 49 sin riesgo no toca');
    assertEqual(p(49, 'cronica', 'ninguna').decision, 'aplicar', 'de 19 a 49 con enfermedad crónica sí');
    assertEqual(p(50, 'ninguno', 'ninguna').decision, 'aplicar', 'a los 50 cumplidos ya toca por edad');
    assertEqual(p(30, 'ninguno', 'pcv2021').decision, 'completa', 'tras PCV20 o PCV21, ninguna más');
    assert(/PCV20 o una PCV21 al menos 1 año/.test(p(60, 'ninguno', 'pcv13').plan), 'solo PCV13: conjugada nueva al año');
    assert(/no se añade otra PPSV23/.test(p(60, 'ninguno', 'ppsv23').plan));
    assertEqual(p(45, 'cronica', 'pcv13ppsv').decision, 'esperar', 'PCV13+PPSV23 con enfermedad crónica antes de los 50: revisar a los 50');
    assertEqual(p(45, 'inmuno', 'pcv13ppsv').decision, 'aplicar', 'PCV13+PPSV23 con inmunodepresión antes de los 50: PCV20 o PCV21');
    assert(/5 años/.test(p(55, 'ninguno', 'pcv13ppsv').plan));
    assertEqual(p(72, 'ninguno', 'pcv13ppsv65').decision, 'compartida', 'PPSV23 a los 65 o más: decisión compartida');
    assert(p(60, 'ninguno', 'pcv13ppsv65').invalido, 'PPSV23 a los 65 con 60 años de edad es incoherente');
    assert(p(17, 'ninguno', 'ninguna').invalido, 'el esquema es de 19 años o más');
    assertEqual(vac('vac-neumococo').compute({ edad: 67, riesgo: '', previas: 'ninguna' }), null, 'sin condición elegida no calcula');
  });

  test('vacunación: tétanos en la herida, umbrales de 10 y 5 años', () => {
    const t = vacMod.tetanosHerida;
    assert(!t('tres', 10, 'limpia', 'si', false).toca, 'herida limpia con 10 años exactos: "más de 10" no se cumple');
    assert(t('tres', 11, 'limpia', 'si', false).toca);
    assert(!t('tres', 5, 'otra', 'si', false).toca, 'otra herida con 5 años exactos: no toca');
    assertEqual(t('tres', 6, 'otra', 'si', false).producto, 'Td o Tdap');
    assertEqual(t('tres', 6, 'otra', 'no', false).producto, 'Tdap', 'sin Tdap previa se prefiere Tdap');
    assertEqual(t('tres', 6, 'otra', 'si', true).producto, 'Tdap', 'en la embarazada, siempre Tdap');
    assert(t('menos', null, '', '', false).toca, 'menos de 3 dosis: completar la serie');
    assert(t('desc', null, '', '', false).toca, 'sin registro: completar la serie');
    assertEqual(t('tres', null, 'otra', 'si', false), null, 'con 3 dosis hacen falta los años');
    assertEqual(t('tres', 6, 'otra', '', false), null, 'si toca y no hay embarazo, hace falta saber la Tdap previa');
  });

  test('vacunación: VSR por edad, riesgo, vacuna previa y embarazo', () => {
    const v = vacMod.planVSR;
    assertEqual(v({ edad: 75, previa: 'no', riesgo: false }).decision, 'aplicar', '75 o más: sin factor de riesgo');
    assertEqual(v({ edad: 74, previa: 'no', riesgo: false }).decision, 'no-indicada', '74 sin riesgo: no');
    assertEqual(v({ edad: 52, previa: 'no', riesgo: true }).decision, 'aplicar', '50 a 59 con riesgo: enmienda de 2026');
    assertEqual(v({ edad: 45, previa: 'no', riesgo: true }).decision, 'no-indicada', 'antes de los 50, fuera del embarazo, no');
    assertEqual(v({ edad: 80, previa: 'si', riesgo: true }).decision, 'completa', 'dosis única');
    assertEqual(v({ edad: 30, previa: 'no', embarazo: true, semanas: 32, temporada: true }).decision, 'aplicar');
    assertEqual(v({ edad: 30, previa: 'no', embarazo: true, semanas: 36, temporada: true }).decision, 'aplicar', '36 semanas 6 días sigue en la ventana');
    assertEqual(v({ edad: 30, previa: 'no', embarazo: true, semanas: 31, temporada: true }).decision, 'no-indicada');
    assertEqual(v({ edad: 30, previa: 'no', embarazo: true, semanas: 37, temporada: true }).decision, 'no-indicada');
    assertEqual(v({ edad: 30, previa: 'no', embarazo: true, semanas: 34, temporada: false }).decision, 'no-indicada', 'fuera de temporada');
    assertEqual(v({ edad: 30, previa: 'si', embarazo: true, semanas: 34, temporada: true }).decision, 'completa', 'no se repite en embarazos siguientes');
  });

  test('vacunación: la regla de los 4 días para una dosis adelantada', () => {
    const d = vacMod.dosisValida;
    assert(d(28, 28).valida && d(28, 40).valida, 'a tiempo o tarde, cuenta');
    assert(d(28, 24).valida, '4 días antes: cuenta');
    assert(!d(28, 23).valida, '5 días antes: no cuenta');
    assertEqual(d(28, 23).adelanto, 5);
    assert(vac('vac-dosis-valida').compute({ minimo: 4, unidad: 'sem', real: 24 }).valida, '4 semanas son 28 días');
    assert(!vac('vac-dosis-valida').compute({ minimo: 4, unidad: 'sem', real: 23 }).valida);
    assert(d(0, 10).invalido && d(28, -1).invalido);
  });

  /* ---------------- Calculadoras clínicas: Control de Factores de Riesgo Cardiovascular ----------------
     No calculan PREVENT (sus coeficientes no están en la fuente abierta): leen el resultado de la
     herramienta oficial y aplican los umbrales de la tabla 8 de la guía AHA/ACC/ADA/ASN 2026, con
     sus bordes, más la USPSTF 2022 de estatinas, que usa otra herramienta y no se mezcla. */
  const frcvMod = await import('./topics/factores-riesgo-cardiovascular/calculators.js');
  const frcv = key => frcvMod.calculators.find(c => c.key === key);
  const ejes = r => r.acciones.map(a => a.eje);
  const accion = (r, eje) => r.acciones.filter(a => a.eje === eje).map(a => a.texto).join(' | ');

  test('riesgo CV: PREVENT, un umbral por desenlace y sus bordes', () => {
    const p = frcvMod.accionesPrevent;
    assertEqual(p({ edad: 55 }), null, 'sin ninguna cifra de PREVENT no calcula');
    assert(p({ edad: 29, cvd10: 2 }).invalido && p({ edad: 80, cvd10: 2 }).invalido, 'PREVENT a 10 años va de 30 a 79');
    assert(p({ edad: 50, cvd10: 120 }).invalido, 'un riesgo no pasa de 100%');
    // Caso 1 del quiz: 138/86, PREVENT-CVD 8.4, ASCVD 5.6, HF 3.2, sin diabetes ni ERC.
    const c1 = p({ edad: 55, cvd10: 8.4, ascvd10: 5.6, hf10: 3.2, pas: 138, pad: 86 });
    assert(/fármaco/.test(accion(c1, 'Presión')) && /7\.5%/.test(accion(c1, 'Presión')), 'el umbral de 7.5% lleva a fármaco');
    assert(/iniciar/.test(accion(c1, 'Lípidos')), 'ASCVD de 5% o más: iniciar');
    assert(!ejes(c1).includes('Insuficiencia cardiaca') && !ejes(c1).includes('Estadio'));
    assert(/estilo de vida/.test(accion(p({ edad: 58, cvd10: 7.4, pas: 132, pad: 84 }), 'Presión'))
      && !/fármaco y estilo/.test(accion(p({ edad: 58, cvd10: 7.4, pas: 132, pad: 84 }), 'Presión')), '7.4% sin diabetes ni ERC: estilo de vida');
    assert(/fármaco y estilo/.test(accion(p({ edad: 58, cvd10: 7.5, pas: 132, pad: 84 }), 'Presión')), '7.5% exacto ya cuenta');
    assert(/diabetes/.test(accion(p({ edad: 52, cvd10: 6, pas: 134, pad: 82, dm2: true }), 'Presión')), 'la diabetes basta con 130/80');
    assert(/falta PREVENT-CVD/.test(accion(p({ edad: 52, ascvd10: 2, pas: 134, pad: 82 }), 'Presión')), 'sin PREVENT-CVD no decide');
    assert(/140\/90 o más/.test(accion(p({ edad: 45, cvd10: 2, pas: 142, pad: 78 }), 'Presión')));
    assertEqual(accion(p({ edad: 45, cvd10: 2, pas: 128, pad: 79 }), 'Presión'), '', '128/79 no es hipertensión');
    assert(ejes(p({ edad: 68, cvd10: 20 })).includes('Estadio'), '20% exacto: estadio 3');
    assert(!ejes(p({ edad: 68, cvd10: 19.9 })).includes('Estadio'));
    assert(/iSGLT2/.test(accion(p({ edad: 61, cvd10: 11, dm2: true }), 'Diabetes')));
    assertEqual(accion(p({ edad: 61, cvd10: 7, dm2: true }), 'Diabetes'), '', 'diabetes con CVD menor de 7.5: sin el umbral');
    assert(/por sí misma/.test(accion(p({ edad: 44, ascvd10: 2.5, dm2: true }), 'Lípidos')), 'diabetes a los 40 o más apoya la estatina');
    assertEqual(accion(p({ edad: 39, ascvd10: 2.5, dm2: true }), 'Lípidos'), '', 'antes de los 40, no por sí misma');
    assert(/considerar/.test(accion(p({ edad: 50, ascvd10: 3 }), 'Lípidos')), '3% exacto: zona limítrofe');
    assert(/iniciar/.test(accion(p({ edad: 50, ascvd10: 5 }), 'Lípidos')), '5% exacto: iniciar');
    assert(ejes(p({ edad: 50, ascvd10: 9.9 })).includes('Calcio coronario') && !ejes(p({ edad: 50, ascvd10: 10 })).includes('Calcio coronario'), 'calcio coronario de 3 a menos de 10');
    assert(!ejes(p({ edad: 50, ascvd10: 2.9 })).includes('Calcio coronario'));
    assert(/30 años/.test(accion(p({ edad: 38, ascvd10: 1.5, ascvd30: 14 }), 'Lípidos')), 'riesgo a 30 años de 10% o más');
    const mayor = p({ edad: 65, ascvd10: 2, ascvd30: 14 });
    assert(mayor.nota && !/30 años/.test(accion(mayor, 'Lípidos')), 'a los 60 o más el riesgo a 30 años no se usa');
    assert(ejes(p({ edad: 70, hf10: 5 })).includes('Insuficiencia cardiaca') && !ejes(p({ edad: 70, hf10: 4.9 })).includes('Insuficiencia cardiaca'));
    assertEqual(ejes(p({ edad: 40, cvd10: 1, ascvd10: 0.5 })), ['Sin umbral']);
  });

  test('riesgo CV: qué medir y cada cuánto según el estadio', () => {
    const c = frcvMod.calendarioMediciones;
    assertEqual(c({ estadio: '' }), null);
    assert(c({ estadio: '0', obesidad: true }).invalido, 'con obesidad ya no es estadio 0');
    assert(c({ estadio: '0' }).items.some(i => /cada 5 años/.test(i)));
    const e1 = c({ estadio: '1', prediabetes: true }).items;
    assert(e1.some(i => /cada 2 a 3 años/.test(i) && /Lípidos/.test(i)) && e1.some(i => /FIB-4.*2 a 3 años/.test(i)), 'estadio 1 con prediabetes');
    const e2 = c({ estadio: '2', dmOFactores: true, obesidad: true }).items;
    assert(e2.some(i => /albúmina/.test(i) && /cada año/.test(i)), 'estadio 2: cociente albúmina/creatinina cada año');
    assert(e2.some(i => /FIB-4.*1 a 2 años/.test(i)) && e2.some(i => /apnea/.test(i)));
    assert(!c({ estadio: '2', prediabetes: true }).items.some(i => /FIB-4/.test(i)), 'el FIB-4 de 2 a 3 años es solo del estadio 1 con prediabetes');
  });

  test('riesgo CV: estatina según la USPSTF 2022 (B, C, I)', () => {
    const u = frcvMod.estatinaUSPSTF;
    assertEqual(u({ edad: 62, factores: 1, riesgo: 8.5 }).grado, 'C');
    assertEqual(u({ edad: 62, factores: 1, riesgo: 7.5 }).grado, 'C', '7.5% exacto ya es C');
    assertEqual(u({ edad: 62, factores: 1, riesgo: 7.4 }).grado, null);
    assertEqual(u({ edad: 62, factores: 1, riesgo: 10 }).grado, 'B', '10% exacto ya es B');
    assertEqual(u({ edad: 75, factores: 2, riesgo: 12 }).grado, 'B', 'a los 75 sigue en B y C');
    assertEqual(u({ edad: 76, factores: 2, riesgo: 12 }).grado, 'I', 'a los 76 o más: evidencia insuficiente');
    assertEqual(u({ edad: 39, factores: 2, riesgo: 12 }).grado, null, 'antes de los 40 no aplica');
    assertEqual(u({ edad: 60, factores: 0, riesgo: 12 }).grado, null, 'sin factores no entra en B ni C');
    assertEqual(u({ edad: 60, factores: 1, riesgo: null }), null, 'con un factor hace falta el riesgo');
    assertEqual(u({ edad: 60, factores: 2, riesgo: 15, ldl190: true }).grado, null, 'cLDL de más de 190: otra guía');
    assertEqual(u({ edad: 60, factores: 2, riesgo: 15, ecv: true }).grado, null, 'prevención secundaria: no aplica');
    assertEqual(frcv('frcv-uspstf').compute({ edad: 62, riesgo: 8.5, dislip: false, diabetes: false, hta: true, tabaco: false, ldl190: false, ecv: false }).grado, 'C', 'el descriptor cuenta los factores marcados');
  });

  test('riesgo CV: respuesta a la pérdida de peso y al GLP-1', () => {
    const w = frcvMod.respuestaPeso;
    assertEqual(w({ inicial: 100, actual: 97, meses: 4, glp1: true }).insuficiente, true, '3% a los 4 meses: insuficiente');
    assertEqual(w({ inicial: 100, actual: 95, meses: 4, glp1: true }).insuficiente, false, '5% exacto ya es respuesta');
    assertEqual(w({ inicial: 100, actual: 97, meses: 2, glp1: true }).insuficiente, null, 'antes de 3 meses es pronto');
    assertEqual(w({ inicial: 100, actual: 97, meses: 4, glp1: false }).insuficiente, null, 'sin fármaco no se juzga la respuesta');
    assertEqual(w({ inicial: 96, actual: 92 }).pct, 4.2);
    assert(/Subió/.test(w({ inicial: 100, actual: 103 }).plan));
    assert(w({ inicial: 10, actual: 9 }).invalido);
    assertEqual(w({ inicial: 100, actual: null }), null);
  });

  /* ---------------- Calculadora clínica: estadio del síndrome CKM ----------------
     Guía AHA/ACC/ADA/ASN 2026, tabla 4. Lo que cambió en 2026 vive en las etiquetas (triglicéridos
     de 150, ERC de riesgo moderado a alto en el estadio 2, la de muy alto riesgo como equivalente
     del 3, y el 4b solo con fallo renal); estas pruebas fijan que el estadio sea siempre el del
     criterio más avanzado y que las etiquetas digan los cortes de 2026. */
  const ckmMod = await import('./topics/sindrome-cardiovascular-renal-metabolico/calculators.js');
  const ckm = ckmMod.calculators.find(c => c.key === 'estadio-ckm');

  test('estadio CKM: manda el criterio más avanzado y el 4b es solo fallo renal', () => {
    const e = v => ckm.compute(v).clave;
    assertEqual(ckm.compute({}), null, 'sin la pregunta de enfermedad clínica no hay estadio');
    assertEqual(e({ clinica: 'no' }), '0');
    assertEqual(e({ clinica: 'no', prediabetes: true }), '1');
    assertEqual(e({ clinica: 'no', adiposidad: true, renal: true }), '2');
    assertEqual(e({ clinica: 'no', metabolico: true, subclinica: true }), '3');
    assertEqual(e({ clinica: 'si', subclinica: true, renal: true }), '4a');
    assertEqual(e({ clinica: 'si-renal' }), '4b');
    const etiqueta = name => ckm.fields.find(f => f.name === name).label;
    assert(/150 mg\/dL/.test(etiqueta('metabolico')) && !/135/.test(etiqueta('metabolico')), 'triglicéridos de 2026');
    assert(/menor de 15/.test(ckm.fields.find(f => f.name === 'clinica').options.find(o => o.value === 'si-renal').label), '4b = filtrado menor de 15 o TRS');
    assert(/muy alto riesgo/.test(etiqueta('subclinica')) && /20%/.test(etiqueta('subclinica')), 'equivalentes del estadio 3');
    assert(/moderado o alto/.test(etiqueta('renal')), 'el estadio 2 pide ERC de riesgo moderado o alto');
    for (const k of ['0', '1', '2', '3', '4a', '4b']) {
      const v = { 0: { clinica: 'no' }, 1: { clinica: 'no', adiposidad: true }, 2: { clinica: 'no', metabolico: true },
        3: { clinica: 'no', subclinica: true }, '4a': { clinica: 'si' }, '4b': { clinica: 'si-renal' } }[k];
      const html = ckm.format(ckm.compute(v));
      assert(!/undefined/.test(html) && html.includes('Cribado'), `estadio ${k} se pinta completo`);
    }
  });

  /* ---------------- Caídas, fragilidad y sarcopenia ----------------
     Tres algoritmos con bordes que el quiz y los casos usan: el estrato de caídas de la figura 1 de
     las World Falls Guidelines 2022 (la marcha alterada es 0.8 m/s o menos en la figura y menos de
     0.8 en el texto: se sigue la figura y se avisa), el fenotipo de Fried y EWGSOP2, donde la
     gravedad solo existe con la sarcopenia confirmada. */
  const cfsMod = await import('./topics/caidas-fragilidad-sarcopenia/calculators.js');
  const cfs = key => cfsMod.calculators.find(c => c.key === key);

  test('caídas WFG: la gravedad manda, luego la marcha, y el 0.8 exacto sigue a la figura', () => {
    const e = cfsMod.estratificarCaidas;
    assertEqual(e({}), null, 'sin la pregunta de caída no hay estrato');
    assertEqual(e({ cayo: 'no' }).estrato, 'bajo', 'cribado negativo: riesgo bajo');
    assert(e({ cayo: 'no', lesion: true }).invalido, 'lesión sin caída es incoherente');
    assertEqual(e({ cayo: 'si', suelo: true, velocidad: 1.2 }).estrato, 'alto', 'un criterio de gravedad basta, aunque la marcha sea normal');
    assertEqual(e({ cayo: 'no', preocupa: true, fragil: true }).estrato, 'alto', 'la fragilidad cuenta con cualquier pregunta clave positiva');
    assert(e({ cayo: 'si', conciencia: true }).sincope, 'la sospecha de síncope se señala');
    assertEqual(e({ cayo: 'si' }).estrato, null, 'cribado positivo sin gravedad ni marcha: falta la marcha');
    assertEqual(e({ cayo: 'si', velocidad: 0.65 }).estrato, 'intermedio', 'pregunta 3 del quiz');
    assertEqual(e({ cayo: 'si', inestable: true, velocidad: 0.7 }).estrato, 'intermedio', 'cascada 4 del quiz');
    const borde = e({ cayo: 'si', velocidad: 0.8 });
    assert(borde.estrato === 'intermedio' && /figura/.test(borde.nota), '0.8 exacto: intermedio por la figura, con aviso');
    assertEqual(e({ cayo: 'si', velocidad: 0.81 }).estrato, 'bajo');
    assertEqual(e({ cayo: 'si', tug: 15 }).estrato, 'bajo', 'TUG de 15 no está alterado: el corte es más de 15');
    assertEqual(e({ cayo: 'si', tug: 15.5 }).estrato, 'intermedio');
    assert(/no coinciden/.test(e({ cayo: 'si', velocidad: 1.1, tug: 17 }).nota), 'marcha y TUG discordantes se avisan');
    assert(e({ cayo: 'si', velocidad: 5 }).invalido && e({ cayo: 'si', tug: 1 }).invalido, 'rangos');
    for (const v of [{ cayo: 'no' }, { cayo: 'si' }, { cayo: 'si', velocidad: 0.7 }, { cayo: 'si', lesion: true, conciencia: true }]) {
      const html = cfs('caidas-wfg').format(e(v));
      assert(!/undefined|null/.test(html), 'el estrato se pinta completo: ' + JSON.stringify(v));
    }
  });

  test('Fried: 3 o más frágil, 1 o 2 prefrágil, ninguno no frágil', () => {
    const f = cfsMod.fenotipoFried;
    assertEqual(f({}).categoria, 'robusto');
    assertEqual(f({ marcha: true, debilidad: true }).categoria, 'prefragil');
    assertEqual(f({ marcha: true, debilidad: true, agotamiento: true }).categoria, 'fragil', 'pregunta de Fried y paso 4 del caso');
    assertEqual(f({ marcha: true, actividad: true, peso: true, agotamiento: true }).n, 4, 'cascada 2 del quiz');
    assert(/último criterio/.test(cfs('fragilidad-fried').format(f({ peso: true }))), 'la pérdida de peso lleva su advertencia');
  });

  test('EWGSOP2: fuerza, masa y desempeño, y la gravedad solo con la masa baja', () => {
    const s = cfsMod.sarcopeniaEWGSOP2;
    assertEqual(s({ sexo: 'm' }), null, 'sin fuerza medida no hay algoritmo');
    assertEqual(s({ prension: 10 }), null, 'sin sexo no hay cortes');
    assertEqual(s({ sexo: 'h', prension: 27 }).categoria, 'sin', '27 kg en el hombre no es bajo: el corte es menos de 27');
    assertEqual(s({ sexo: 'h', prension: 26.9 }).categoria, 'probable');
    assertEqual(s({ sexo: 'm', prension: 15 }).categoria, 'probable');
    assertEqual(s({ sexo: 'm', silla: 15 }).categoria, 'sin', 'silla de 15 s no es baja: el corte es más de 15');
    assertEqual(s({ sexo: 'm', prension: 14, silla: 17 }).categoria, 'probable', 'cascada 3 del quiz, paso 1');
    assertEqual(s({ sexo: 'm', prension: 14, asmTalla: 5.2, marcha: 0.7 }).categoria, 'grave', 'cascada 3, paso 3');
    assertEqual(s({ sexo: 'm', prension: 13, asmTalla: 5.1, marcha: 1.0, sppb: 10 }).categoria, 'confirmada', 'pregunta 32 del quiz');
    assertEqual(s({ sexo: 'm', prension: 12, asmTalla: 5.0, marcha: 0.6 }).categoria, 'grave', 'paso 5 del caso');
    assertEqual(s({ sexo: 'h', prension: 20, asm: 19.9, marcha: 0.8 }).categoria, 'grave', 'marcha de 0.8 exacta es baja (0.8 o menos)');
    assertEqual(s({ sexo: 'h', prension: 20, asm: 20, marcha: 0.5 }).categoria, 'probable', 'sin masa baja no hay grave aunque el desempeño sea bajo');
    assertEqual(s({ sexo: 'h', prension: 20, asmTalla: 6.9, sppb: 8 }).categoria, 'grave', 'SPPB de 8 es bajo');
    assertEqual(s({ sexo: 'h', prension: 20, asmTalla: 6.9, tug: 19.9 }).categoria, 'confirmada', 'TUG menor de 20 no es bajo');
    assertEqual(s({ sexo: 'h', prension: 20, asmTalla: 6.9, c400: true }).categoria, 'grave');
    assert(/medir la masa/.test(s({ sexo: 'm', prension: 10 }).falta), 'probable sin masa pide medirla');
    assert(s({ sexo: 'h', prension: 20, sppb: 8.5 }).invalido, 'el SPPB es entero');
    for (const v of [{ sexo: 'h', prension: 30 }, { sexo: 'm', prension: 10 }, { sexo: 'm', prension: 10, asm: 12 }, { sexo: 'm', prension: 10, asm: 12, tug: 25 }]) {
      const html = cfs('sarcopenia-ewgsop2').format(s(v));
      assert(!/undefined|null/.test(html), 'el diagnóstico se pinta completo: ' + JSON.stringify(v));
    }
  });

  /* ---------------- Valoración geriátrica integral ----------------
     Tres herramientas con bordes que el quiz usa: la indicación por escenario de la guía S3 alemana
     (Kumlehn 2025: ISAR 2 o más, CFS de 4 a 7, en oncología 70 o más o G8 de 14 o menos; su texto
     dice "14 or more" y se sigue la tabla y la figura), el G8 con la puntuación del apéndice de
     ONCODAGE y los umbrales de la Valoración Geriátrica Práctica de ASCO 2023. */
  const vgiMod = await import('./topics/valoracion-geriatrica-integral/calculators.js');
  const vgi = key => vgiMod.calculators.find(c => c.key === key);

  test('VGI por escenario: geriatría sin cribado, oncología por edad o G8, el resto por cribado', () => {
    const ind = vgiMod.indicacionVGI;
    assertEqual(ind({ escenario: '', edad: 80 }), null, 'sin escenario no hay regla');
    assertEqual(ind({ escenario: 'urgencias', edad: null }), null, 'sin edad no hay regla');
    assert(ind({ escenario: 'urgencias', edad: 150 }).invalido, 'edad fuera de rango');
    assert(ind({ escenario: 'urgencias', edad: 80, isar: 2.5 }).invalido, 'el ISAR es entero');
    assert(ind({ escenario: 'oncologia', edad: 67, g8: 14.3 }).invalido, 'el G8 va en medios puntos');
    assertEqual(ind({ escenario: 'geriatria', edad: 82 }).estado, 'indicada', 'geriatría aguda: sin cribado');
    assertEqual(ind({ escenario: 'urgencias', edad: 60 }).estado, 'fuera', 'menos de 65 sin criterios geriátricos');
    assertEqual(ind({ escenario: 'urgencias', edad: 60, geriatrico: true }).estado, 'indicada', 'el paciente geriátrico por definición no necesita cribado');
    // Oncología: 70 o más siempre; 65 a 69 con G8 de 14 o menos.
    const onc70 = ind({ escenario: 'oncologia', edad: 72, g8: 16 });
    assert(onc70.estado === 'indicada' && /aunque el G8/.test(onc70.nota), '70 o más: indicada aunque el G8 sea normal, con aviso');
    assertEqual(ind({ escenario: 'oncologia', edad: 68, g8: 14 }).estado, 'indicada', 'G8 de 14 exacto es alterado');
    assertEqual(ind({ escenario: 'oncologia', edad: 68, g8: 14.5 }).estado, 'no-indicada', 'G8 de 14.5 ya es normal');
    assertEqual(ind({ escenario: 'oncologia', edad: 66 }).estado, 'falta-cribado', 'de 65 a 69 sin G8: falta el cribado');
    // Urgencias, cadera y cirugía.
    assertEqual(ind({ escenario: 'urgencias', edad: 79 }).estado, 'falta-cribado');
    const isar2 = ind({ escenario: 'urgencias', edad: 79, isar: 2 });
    assert(isar2.estado === 'indicada' && /3 o más/.test(isar2.nota), 'ISAR de 2: positivo, con el aviso del corte regional');
    assertEqual(ind({ escenario: 'urgencias', edad: 79, isar: 1 }).estado, 'no-indicada', 'ISAR de 1 es negativo');
    assertEqual(ind({ escenario: 'cirugia', edad: 75, cfs: '3' }).estado, 'no-indicada', 'CFS 3 es negativo');
    assertEqual(ind({ escenario: 'cirugia', edad: 75, cfs: '4' }).estado, 'indicada', 'CFS 4 abre el positivo');
    assertEqual(ind({ escenario: 'cirugia', edad: 75, cfs: '7' }).estado, 'indicada', 'CFS 7 cierra el positivo');
    const cfs8 = ind({ escenario: 'cirugia', edad: 75, cfs: '8' });
    assert(cfs8.estado === 'no-indicada' && /8 ni 9/.test(cfs8.nota), 'CFS 8 queda fuera de la figura y se avisa');
    assertEqual(ind({ escenario: 'urgencias', edad: 79, isar: 0, otro: true }).estado, 'indicada', 'otro instrumento positivo basta');
    assertEqual(ind({ escenario: 'urgencias', edad: 82, isar: 3, cfs: '5' }).estado, 'indicada', 'cascada 1 del quiz');
    assertEqual(ind({ escenario: 'oncologia', edad: 74, g8: 16 }).estado, 'indicada', 'pregunta 14 del quiz');
    assertEqual(ind({ escenario: 'oncologia', edad: 67, g8: 15 }).estado, 'no-indicada', 'pregunta 15 del quiz');
    assertEqual(ind({ escenario: 'cadera', edad: 79, cfs: '6' }).estado, 'indicada', 'cascada 3 del quiz');
    const cad = ind({ escenario: 'cadera', edad: 67, isar: 3 });
    assert(cad.estado === 'indicada' && /70 años o más/.test(cad.nota), 'cadera con menos de 70: indicada con aviso');
    for (const v of [{ escenario: 'geriatria', edad: 82 }, { escenario: 'urgencias', edad: 60 }, { escenario: 'oncologia', edad: 66 },
      { escenario: 'oncologia', edad: 68, g8: 16 }, { escenario: 'urgencias', edad: 79, isar: 2 }, { escenario: 'cirugia', edad: 75, cfs: '8' }]) {
      const html = vgi('vgi-indicacion').format(ind(v));
      assert(!/undefined|null/.test(html), 'la indicación se pinta completa: ' + JSON.stringify(v));
    }
  });

  test('G8: suma del apéndice de ONCODAGE y alterado con 14 o menos', () => {
    const g = vgiMod.cuestionarioG8;
    const sano = { ingesta: '2', peso: '3', movilidad: '2', neuro: '2', imc: '3', farmacos: '1', salud: '2', edad: '2' };
    assertEqual(g({ ...sano, edad: '' }), null, 'una respuesta vacía deja el G8 sin total');
    assertEqual(g(sano).total, 17, 'el máximo es 17');
    assertEqual(g(sano).alterado, false);
    assert(g({ ...sano, peso: '4' }).invalido, 'el peso puntúa hasta 3');
    assert(g({ ...sano, farmacos: '0.5' }).invalido, 'los fármacos no tienen medio punto');
    const c14 = g({ ...sano, farmacos: '0', salud: '0.5' });
    assert(c14.total === 14.5 && !c14.alterado, '14.5 es normal');
    const c14b = g({ ...sano, farmacos: '0', salud: '1', edad: '1' });
    assert(c14b.total === 14 && c14b.alterado, '14 exacto es alterado');
    assert(/Puntuaron 0: más de 3 fármacos/.test(vgi('g8').format(c14b)), 'el formato nombra lo que puntuó 0');
    const cascada2 = g({ ingesta: '2', peso: '2', movilidad: '2', neuro: '2', imc: '2', farmacos: '0', salud: '1', edad: '2' });
    assert(cascada2.total === 13 && cascada2.alterado, 'cascada 2 del quiz: G8 de 13');
    assertEqual(vgiMod.indicacionVGI({ escenario: 'oncologia', edad: 67, g8: cascada2.total }).estado, 'indicada', 'cascada 2: con 67 años el G8 decide');
    for (const r of [g(sano), c14b]) assert(!/undefined|null/.test(vgi('g8').format(r)), 'el G8 se pinta completo');
  });

  test('PGA de ASCO: cada dominio con su umbral, y lo no respondido sale sin dato', () => {
    const p = vgiMod.pgaASCO;
    assertEqual(p({ peso: '' }), null, 'nada respondido: sin resultado');
    const dom = v => p(v).alterados.map(a => a.dominio);
    assert(dom({ caidas: 1 }).includes('Función física y caídas'), 'una caída en 6 meses basta');
    assert(/ortostática/.test(p({ caidas: 1 }).alterados[0].plan), 'con caídas se mide la presión ortostática');
    assert(!dom({ caidas: 0 }).length, 'cero caídas no altera');
    assert(dom({ marcha4m: 4 }).includes('Función física y caídas'), '4 m en 4 s es lento (1 m/s)');
    assert(!dom({ marcha4m: 3.9 }).length, '4 m en 3.9 s no es lento');
    assert(dom({ gds5: 2 }).includes('Psicológico') && !dom({ gds5: 1 }).length, 'GDS-5 de 2 o más');
    assert(dom({ promis: 11 }).includes('Psicológico') && !dom({ promis: 10 }).length, 'PROMIS de ansiedad de 11 o más');
    assert(dom({ comorb: 3 }).includes('Comorbilidad') && !dom({ comorb: 2 }).length, 'tres comorbilidades o más');
    assert(dom({ minicog: 2 }).includes('Cognición') && !dom({ minicog: 3 }).length, 'Mini-Cog de 0 a 2');
    assert(dom({ peso: '0' }).includes('Nutrición') && !dom({ peso: '2' }).length, 'solo la pérdida de más de 3 kg altera la nutrición');
    const solo = p({ minicog: 4 });
    assert(['función física y caídas', 'nutrición', 'psicológico', 'comorbilidad'].every(d => solo.sinDato.includes(d)) && !solo.sinDato.includes('cognición'),
      'lo no respondido se nombra como sin dato');
    assert(p({ diabetes: true }).extra.some(x => /neurotóxicos/.test(x)), 'la diabetes trae su ajuste');
    const c4 = dom({ caidas: 1, marcha4m: 3.5, gds5: 1, promis: 12, minicog: 4, peso: '2', comorb: 2, audicion: true });
    assertEqual(c4.join(' | '), 'Función física y caídas | Psicológico | Audición', 'cascada 4 del quiz: tres dominios');
    assert(p({ promis: 3 }).invalido && p({ minicog: 6 }).invalido && p({ peso: '5' }).invalido, 'rangos');
    for (const v of [{ minicog: 4 }, { caidas: 2, marcha4m: 6, aivd: true, peso: '0', apoyo: true, gds5: 3, comorb: 4, audicion: true, vision: true, minicog: 1, corazon: true }]) {
      const html = vgi('pga-asco').format(p(v));
      assert(!/undefined|null/.test(html), 'la PGA se pinta completa: ' + JSON.stringify(v));
    }
  });

  /* ---------------- Calculadoras clínicas: VPO (protocols/vpo-calc.js) ----------------
     Son las de fórmula más compleja del proyecto (dos regresiones logísticas). Los coeficientes
     están verificados contra la Tabla de Gupta PK, et al. Circulation 2011;124(4):381-387, y los
     porcentajes fijados aquí son los que produce esa fórmula para el caso descrito: si alguien
     toca un coeficiente por accidente, estas pruebas lo atrapan. */
  const vpoModule = await import('./protocols/vpo-calc.js');
  const vpoRiesgos = await import('./protocols/vpo-riesgos.js');
  const calcEngine = await import('./engine/calculators.js');
  const vpoCalc = vpoModule.calculators;
  const vpo = k => vpoCalc.find(c => c.key === k);

  test('VPO ASA: la clase y el sufijo de emergencia se propagan al resultado', () => {
    assertEqual(vpo('asa').compute({ clase: 'III', emergencia: true }), { clase: 'III', e: true });
  });

  test('VPO Gupta-MICA: varón de 65 años, ASA III, independiente, creatinina normal, hernia', () => {
    // 'hernia' es la categoría de referencia del modelo (coeficiente 0).
    const r = vpo('guptamica').compute({ age: 65, asa: '3', func: 'independent', creat: false, surg: 'hernia' });
    assert(Math.abs(r.pct - 0.2815) < 0.001, `esperaba ≈0.2815%, obtuve ${r.pct}`);
  });

  test('VPO Gupta-MICA: el riesgo sube al empeorar todos los predictores', () => {
    const r = vpo('guptamica').compute({ age: 80, asa: '4', func: 'total', creat: true, surg: 'aortic' });
    assert(Math.abs(r.pct - 20.424) < 0.01, `esperaba ≈20.42%, obtuve ${r.pct}`);
  });

  test('VPO Gupta-MICA: sin edad no calcula (retorna null)', () => {
    assertEqual(vpo('guptamica').compute({ age: null, asa: '3', func: 'independent', creat: false, surg: 'hernia' }), null);
  });

  test('VPO Gupta (falla respiratoria): 65 años, ASA III, independiente, sin sepsis, electiva, hernia', () => {
    const r = vpo('guptaprf').compute({ age: 65, asa: '3', func: 'independent', sepsis: 'none', electiva: true, surg: 'hernia' });
    assert(Math.abs(r.pct - 2.3714) < 0.001, `esperaba ≈2.3714%, obtuve ${r.pct}`);
  });

  test('VPO Gupta (falla respiratoria): sin edad no calcula (retorna null)', () => {
    assertEqual(vpo('guptaprf').compute({ age: null, asa: '3', func: 'independent', sepsis: 'none', electiva: true, surg: 'hernia' }), null);
  });

  test('VPO Lee (RCRI): sin factores de riesgo es clase I con 0.4%', () => {
    assertEqual(vpo('leeindex').compute({}), { n: 0, cls: 'I', risk: '0.4%' });
  });

  test('VPO Lee (RCRI): 3 factores ya son clase IV', () => {
    assertEqual(vpo('leeindex').compute({ rf1: true, rf2: true, rf3: true }), { n: 3, cls: 'IV', risk: '11%' });
  });

  test('VPO Lee (RCRI): con más de 3 factores la clase se mantiene en IV, pero n sigue contando', () => {
    const r = vpo('leeindex').compute({ rf1: true, rf2: true, rf3: true, rf4: true, rf5: true, rf6: true });
    assertEqual(r.n, 6);
    assertEqual(r.cls, 'IV');
    assertEqual(r.risk, '11%');
  });

  // Detsky sigue la calculadora de MDApp por decisión del autor (7 dic 2026): una opción por
  // grupo y su tabla de clases, con la clase IV en 99 % en vez de 100 %. Esa tabla no sale de
  // los artículos de Detsky (ver el comentario en protocols/vpo-calc.js), así que estas pruebas
  // vigilan que la escala diga lo que el autor eligió, no que reproduzca los casos del artículo.
  const detsky = v => vpo('detsky').compute(v);

  test('VPO Detsky: sin factores son 0 puntos, clase I, 6 %', () => {
    const r = detsky({ mi: 'no', angina: 'no', cirugia: 'electiva', edad: 'hasta70' });
    assertEqual([r.score, r.cls, r.risk], [0, 'I', '6%']);
  });

  test('VPO Detsky: los cortes de clase son los de la tabla de MDApp (0-5, 6-12, 13-25, 26 o más)', () => {
    assertEqual(detsky({ edad: 'mayor70' }).cls, 'I');                                  // 5
    assertEqual(detsky({ edad: 'mayor70', arritmia: 'ev' }).cls, 'II');                 // 10
    assertEqual(detsky({ edad: 'mayor70', mi: 'reciente' }).cls, 'III');                // 15
    assertEqual(detsky({ edad: 'mayor70', angina: 'c4' }).cls, 'III');                  // 25
    const r = detsky({ mi: 'reciente', angina: 'c4' });                                  // 30
    assertEqual([r.score, r.cls, r.risk], [30, 'IV', '99%']);
  });

  test('VPO Detsky: con todo marcado son 85 puntos y la clase IV dice 99 %, nunca 100 %', () => {
    const d = vpo('detsky');
    const r = d.compute({ mi: 'reciente', angina: 'c4', edema: 'semana', valvula: 'eao', arritmia: 'ritmo',
      general: 'malo', cirugia: 'emergencia', edad: 'mayor70' });
    assertEqual(r.score, 85, 'con una opción por grupo el máximo es 85, como en MDApp');
    assertEqual(r.risk, '99%');
    assert(!/100/.test(d.fragment(r)), 'la nota del expediente no debe decir 100 %');
  });

  test('VPO Detsky: los 8 grupos de MDApp, cada uno de una sola opción', () => {
    const campos = vpo('detsky').fields.filter(f => f.type !== 'note');
    assertEqual(campos.map(f => f.name), ['mi', 'angina', 'edema', 'valvula', 'arritmia', 'general', 'cirugia', 'edad']);
    campos.forEach(f => assertEqual(f.type, 'select', `'${f.name}' debería ser un selector de una sola opción`));
    const angina = campos.find(f => f.name === 'angina');
    assert(angina.options.some(o => o.value === 'inestable'), 'la angina inestable es una opción del grupo de angina');
    // Dos opciones que valen lo mismo no pueden compartir valor: el selector no diría cuál se eligió.
    campos.forEach(f => {
      const valores = f.options.map(o => o.value);
      assertEqual(valores.length, new Set(valores).size, `'${f.name}' repite un valor de opción`);
    });
  });

  test('VPO Detsky: la edad suma por encima de 70, no en 70', () => {
    const edad = vpo('detsky').fields.find(f => f.name === 'edad');
    assertEqual(edad.sharedIn('70'), 'hasta70');
    assertEqual(edad.sharedIn('71'), 'mayor70');
    assertEqual(edad.sharedIn(''), null);
  });

  test('VPO Detsky: la tarjeta da el puntaje, la clase y el riesgo, sin nota aparte', () => {
    // El autor pidió quitar la nota que explicaba el origen de la tabla (7 dic 2026).
    const d = vpo('detsky');
    const r = d.compute({ edad: 'mayor70', arritmia: 'ev' });
    assertEqual(d.format(r), `${d.fragment(r)}.`);
    assert(/Detsky 10 puntos/.test(d.fragment(r)) && /clase II/.test(d.fragment(r)) && /7%/.test(d.fragment(r)));
  });

  test('VPO Caprini: sin factores son 0 puntos y la categoría más baja', () => {
    const r = vpo('caprini').compute({ age: '0', surgery: '0', mobility: '0' });
    assertEqual(r.total, 0);
    assertEqual(r.cat, 'el más bajo');
  });

  test('VPO Caprini: ≥75 años + artroplastia + ACV + neoplasia suman 15 puntos (categoría más alta)', () => {
    const r = vpo('caprini').compute({ age: '3', surgery: '5', mobility: '0', acv: true, malignancy: true });
    assertEqual(r.total, 3 + 5 + 5 + 2);
    assertEqual(r.cat, 'el más alto');
    assert(/30 días/.test(r.rec), 'a partir de 9 puntos la profilaxis recomendada es de 30 días');
  });

  test('VPO Caprini: los factores de la mujer suman, no quedan fuera del puntaje', () => {
    // Faltaba la categoría entera del puntaje original: la paciente que toma un anticonceptivo
    // o acaba de parir salía con menos puntos de los que le corresponden.
    const base = { age: '0', surgery: '0', mobility: '0' };
    assertEqual(vpo('caprini').compute(base).total, 0);
    assertEqual(vpo('caprini').compute({ ...base, anticonceptivos: true }).total, 1);
    assertEqual(vpo('caprini').compute({ ...base, embarazo: true }).total, 1);
    assertEqual(vpo('caprini').compute({ ...base, abortos: true }).total, 1);
    assertEqual(vpo('caprini').compute({ ...base, anticonceptivos: true, embarazo: true, abortos: true }).total, 3);
    const etiquetas = vpo('caprini').fields.filter(f => f.type === 'note').map(f => f.text);
    assert(etiquetas.includes('Solo en mujeres'), 'los tres factores deberían ir bajo su propio encabezado');
  });

  test('VPO: la nota combinada declara las 6 escalas de riesgo y las trae expandidas por defecto', () => {
    assertEqual(vpoModule.combinedNote.items, ['asa', 'guptaprf', 'guptamica', 'detsky', 'leeindex', 'caprini']);
    assertEqual(vpoModule.combinedNote.defaultChecked, true);
    // El puente de anticoagulación es una herramienta aparte y a propósito no entra en la nota
    // combinada: no se calcula para todo paciente preoperatorio, solo para el anticoagulado.
    const keys = vpoCalc.map(c => c.key);
    vpoModule.combinedNote.items.forEach(k => assert(keys.includes(k), `la nota combinada referencia '${k}', que no existe entre las calculadoras`));
  });

  test('VPO puente: warfarina se suspende 5 días y acenocumarol 3, sin puente', () => {
    const w = vpo('puenteac').compute({ farmaco: 'warfarina', sangrado: 'bajo', tfg: null, indicacion: 'fa' });
    assertEqual(w.dias, 5);
    assertEqual(w.puente, false);
    assertEqual(vpo('puenteac').compute({ farmaco: 'acenocumarol', sangrado: 'alto', tfg: null, indicacion: 'fa' }).dias, 3);
  });

  test('VPO puente: apixabán, rivaroxabán y edoxabán son 1 día si el sangrado es bajo y 2 si es alto', () => {
    ['apixaban', 'rivaroxaban', 'edoxaban'].forEach(f => {
      assertEqual(vpo('puenteac').compute({ farmaco: f, sangrado: 'bajo', tfg: 90, indicacion: 'fa' }).dias, 1, f);
      assertEqual(vpo('puenteac').compute({ farmaco: f, sangrado: 'alto', tfg: 90, indicacion: 'fa' }).dias, 2, f);
    });
  });

  test('VPO puente: dabigatrán sigue la tabla 1/2/2/4 según riesgo hemorrágico y TFG', () => {
    const d = (sangrado, tfg) => vpo('puenteac').compute({ farmaco: 'dabigatran', sangrado, tfg, indicacion: 'fa' }).dias;
    assertEqual(d('bajo', 60), 1, 'bajo-moderado con TFG ≥50');
    assertEqual(d('bajo', 40), 2, 'bajo-moderado con TFG <50');
    assertEqual(d('alto', 60), 2, 'alto con TFG ≥50');
    assertEqual(d('alto', 40), 4, 'alto con TFG <50');
  });

  test('VPO puente: dabigatrán sin aclaramiento no calcula (retorna null)', () => {
    assertEqual(vpo('puenteac').compute({ farmaco: 'dabigatran', sangrado: 'alto', tfg: null, indicacion: 'fa' }), null);
    // Los demás DOAC sí resuelven sin TFG, porque su intervalo no depende de la función renal.
    assert(vpo('puenteac').compute({ farmaco: 'apixaban', sangrado: 'alto', tfg: null, indicacion: 'fa' }) !== null);
  });

  test('VPO puente: con marcapasos o desfibrilador el antagonista de vitamina K no se interrumpe', () => {
    const r = vpo('puenteac').compute({ farmaco: 'warfarina', sangrado: 'bajo', tfg: null, indicacion: 'dispositivo' });
    assertEqual(r.continuar, true);
    assertEqual(r.dias, null);
    // Un DOAC en el mismo escenario sí se interrumpe: la recomendación de continuar es de los AVK.
    assertEqual(vpo('puenteac').compute({ farmaco: 'apixaban', sangrado: 'bajo', tfg: 90, indicacion: 'dispositivo' }).continuar, false);
  });

  test('VPO riesgos: las dos tablas que la seccion pedia de memoria estan completas', () => {
    // El puente pregunta el riesgo hemorragico y la ruta el quirurgico, y ninguno de los dos
    // se definia en ningun sitio: habia que saberselos para poder usar las herramientas.
    const { RIESGO_HEMORRAGICO, RIESGO_QUIRURGICO, tablaRiesgoHTML } = vpoRiesgos;
    [RIESGO_HEMORRAGICO, RIESGO_QUIRURGICO].forEach(t => {
      assert(t.titulo && t.intro && /\d{4}/.test(t.fuente), 'cada tabla dice de donde sale');
      assertEqual(t.niveles.length, 3, 'las dos tablas tienen tres niveles');
      t.niveles.forEach(n => {
        assert(n.label && n.umbral, `el nivel '${n.id}' no dice su umbral`);
        assert(n.ejemplos.length >= 4, `el nivel '${n.id}' tiene muy pocos ejemplos para servir`);
      });
    });
    // El umbral de cada tabla es el que usan las herramientas que la consultan.
    assert(/2 %/.test(RIESGO_HEMORRAGICO.niveles[0].umbral), 'el alto hemorragico es 2 % o mas a 30 dias');
    assert(/1 %/.test(RIESGO_QUIRURGICO.niveles[0].umbral), 'el bajo quirurgico es menos de 1 %');
    // Y la tabla se pinta sin dejar huecos.
    const html = tablaRiesgoHTML(RIESGO_QUIRURGICO);
    assert(!/undefined/.test(html) && /vpo-riesgo-tabla/.test(html));
  });

  test('VPO riesgos: el mismo procedimiento puede ser bajo para el corazon y alto para el sangrado', () => {
    // Es la confusion que las dos tablas curan: la reseccion transuretral de prostata es de
    // riesgo quirurgico bajo y de riesgo hemorragico alto.
    const { RIESGO_HEMORRAGICO, RIESGO_QUIRURGICO } = vpoRiesgos;
    const texto = t => JSON.stringify(t.niveles);
    assert(/transuretral/i.test(texto(RIESGO_HEMORRAGICO)) && /transuretral/i.test(texto(RIESGO_QUIRURGICO)),
      'la reseccion transuretral deberia estar en las dos tablas');
    const nivelCon = (t, re) => t.niveles.find(n => n.ejemplos.some(e => re.test(e))).id;
    assertEqual(nivelCon(RIESGO_HEMORRAGICO, /transuretral/i), 'alto');
    assertEqual(nivelCon(RIESGO_QUIRURGICO, /transuretral/i), 'bajo');
  });

  test('VPO puente: con riesgo hemorragico minimo no se interrumpe el anticoagulante', () => {
    // El tercer nivel de la tabla de la ISTH: dentales menores, cataratas, dermatologicos
    // menores e implante de dispositivos se hacen con el paciente anticoagulado.
    const r = vpo('puenteac').compute({ farmaco: 'warfarina', sangrado: 'minimo', tfg: 60, indicacion: 'fa' });
    assertEqual(r.continuar, true);
    assertEqual(r.dias, null, 'no hay dias que suspender');
    assertEqual(r.puente, false);
    const directo = vpo('puenteac').compute({ farmaco: 'apixaban', sangrado: 'minimo', tfg: 60, indicacion: 'fa' });
    assert(/omitir la dosis del d[i\u00ed]a/.test(directo.reinicio),
      'con un directo cabe omitir la dosis del dia para evitar el pico');
  });

  test('VPO puente: ninguna combinación recomienda puente con heparina', () => {
    ['warfarina', 'acenocumarol', 'apixaban', 'rivaroxaban', 'edoxaban', 'dabigatran'].forEach(f => {
      ['bajo', 'alto', 'minimo'].forEach(s => {
        Object.keys({ fa: 1, valvula: 1, etv: 1, dispositivo: 1, colonoscopia: 1 }).forEach(i => {
          const r = vpo('puenteac').compute({ farmaco: f, sangrado: s, tfg: 60, indicacion: i });
          assertEqual(r.puente, false, `${f}/${s}/${i}`);
        });
      });
    });
  });

  test('VPO DASI: marcar las 12 actividades da 58.2 puntos y cerca de 9.9 MET', () => {
    const todo = {};
    ['cuidarse','caminarCasa','caminarCuadra','escaleras','correr','trabajoLigero','trabajoModerado',
     'trabajoPesado','jardin','sexuales','recreativoModerado','deporteIntenso'].forEach(k => { todo[k] = true; });
    const r = vpo('dasi').compute(todo);
    assertEqual(r.total, 58.2);
    assert(Math.abs(r.mets - 9.89) < 0.01, `esperaba ≈9.89 MET, obtuve ${r.mets}`);
    assertEqual(r.buena, true);
  });

  test('VPO DASI: sin ninguna actividad quedan 0 puntos y el piso de 2.74 MET de la fórmula', () => {
    const r = vpo('dasi').compute({});
    assertEqual(r.total, 0);
    // VO2 = 0.43×0 + 9.6 = 9.6; 9.6/3.5 = 2.74 MET. La fórmula tiene un piso, no llega a cero.
    assert(Math.abs(r.mets - 2.74) < 0.01, `esperaba ≈2.74 MET, obtuve ${r.mets}`);
    assertEqual(r.buena, false);
  });

  test('VPO DASI: informa los dos umbrales de la guía, que no coinciden entre sí', () => {
    // La guía define mala capacidad funcional como menos de 4 MET O un DASI de 34 o menos.
    // Por la fórmula, 4 MET equivalen a un DASI de apenas 10.2, así que entre 11 y 34 los dos
    // criterios discrepan. Elegir uno en silencio daría por buena una capacidad que la guía
    // considera mala, así que la calculadora lo dice.
    const bajo = vpo('dasi').compute({ escaleras: true, caminarCuadra: true }); // DASI 8.25
    assertEqual(bajo.buenaMet, false);
    assertEqual(bajo.buenaDasi, false);
    assertEqual(bajo.discrepan, false);
    assertEqual(bajo.buena, false);

    const medio = vpo('dasi').compute({ escaleras: true, correr: true }); // DASI 13.5
    assertEqual(medio.buenaMet, true, 'supera 4 MET por la fórmula');
    assertEqual(medio.buenaDasi, false, 'pero no supera el DASI de 34');
    assertEqual(medio.discrepan, true);
    assertEqual(medio.buena, false, 'con criterios discrepantes no se declara conservada');
    assert(/zona intermedia/.test(vpo('dasi').format(medio)), 'debe avisar de la discrepancia');

    const alto = vpo('dasi').compute({ escaleras: true, correr: true, trabajoPesado: true, jardin: true, sexuales: true, recreativoModerado: true, deporteIntenso: true }); // DASI 44.75
    assertEqual(alto.buenaMet, true);
    assertEqual(alto.buenaDasi, true);
    assertEqual(alto.buena, true);
  });

  test('VPO ARISCAT: los tres estratos caen donde marca la cohorte de validación', () => {
    const r = (edad, extra) => vpo('ariscat').compute(Object.assign({ edad, spo2: 0, incision: 0, duracion: 0 }, extra || {}));
    assertEqual(r(45), { total: 0, cat: 'bajo', riesgo: '1.6%', ptsEdad: 0 });
    // 3 (edad 51-80) + 8 (SpO2 91-95) + 15 (abdominal alta) = 26, justo en el corte intermedio.
    const inter = r(65, { spo2: 8, incision: 15 });
    assertEqual(inter.total, 26);
    assertEqual(inter.cat, 'intermedio');
    const alto = r(85, { spo2: 24, infeccion: true, anemia: true, incision: 24, duracion: 23, emergencia: true });
    assertEqual(alto.total, 16 + 24 + 17 + 11 + 24 + 23 + 8);
    assertEqual(alto.cat, 'alto');
  });

  test('VPO ARISCAT: sin edad no calcula (retorna null)', () => {
    assertEqual(vpo('ariscat').compute({ edad: null, spo2: 0, incision: 0, duracion: 0 }), null);
  });

  test('VPO STOP-BANG: los ocho ítems valen 1 y los cortes son 2 y 4', () => {
    assertEqual(vpo('stopbang').compute({}), { total: 0, cat: 'bajo' });
    assertEqual(vpo('stopbang').compute({ s: 1, t: 1 }).cat, 'bajo');
    assertEqual(vpo('stopbang').compute({ s: 1, t: 1, o: 1 }).cat, 'intermedio');
    assertEqual(vpo('stopbang').compute({ s: 1, t: 1, o: 1, p: 1, b: 1 }).cat, 'alto');
    assertEqual(vpo('stopbang').compute({ s: 1, t: 1, o: 1, p: 1, b: 1, a: 1, n: 1, g: 1 }).total, 8);
  });

  test('VPO Apfel: los cinco riesgos son los publicados (10, 21, 39, 61 y 79%)', () => {
    const esperado = ['10%', '21%', '39%', '61%', '79%'];
    const claves = ['mujer', 'noFumador', 'antecedente', 'opioides'];
    esperado.forEach((riesgo, n) => {
      const v = {};
      claves.slice(0, n).forEach(k => { v[k] = true; });
      assertEqual(vpo('apfel').compute(v), { total: n, riesgo });
    });
  });

  test('VPO Charlson: el ajuste por edad suma 1 punto por década desde los 50', () => {
    const p = edad => vpo('charlson').compute({ edad }).ptsEdad;
    assertEqual(p(40), 0);
    assertEqual(p(49), 0);
    assertEqual(p(50), 1);
    assertEqual(p(65), 2);
    assertEqual(p(75), 3);
    assertEqual(p(85), 4);
    assertEqual(p(99), 4, 'el ajuste por edad se topa en 4');
  });

  test('VPO Charlson: las comorbilidades pesan 1, 2, 3 y 6 según su categoría', () => {
    const c = extra => vpo('charlson').compute(Object.assign({ edad: 40 }, extra)).total;
    assertEqual(c({}), 0);
    assertEqual(c({ iam: true }), 1);
    assertEqual(c({ renal: true }), 2);
    assertEqual(c({ hepatoGrave: true }), 3);
    assertEqual(c({ metastasico: true }), 6);
    assertEqual(c({ sida: true }), 6);
    assertEqual(c({ iam: true, renal: true, hepatoGrave: true, metastasico: true }), 1 + 2 + 3 + 6);
  });

  test('VPO Charlson: un puntaje alto no informa "0%" de supervivencia', () => {
    // La exponencial de la fórmula subdesborda con puntajes altos; mostrar un 0% literal diría
    // más de lo que el índice puede sostener.
    const r = vpo('charlson').compute({ edad: 85, iam: true, icc: true, metastasico: true });
    assert(r.total >= 12, 'el caso de prueba debe dar un puntaje alto');
    const texto = vpo('charlson').format(r);
    assert(/menos de 1%/.test(texto), `esperaba "menos de 1%", obtuve: ${texto.slice(0, 120)}`);
    assert(!/ 0%/.test(texto), 'no debe mostrar 0% literal');
  });

  test('VPO Charlson: sin edad no calcula (retorna null)', () => {
    assertEqual(vpo('charlson').compute({ edad: null }), null);
  });

  test('VPO fragilidad: los 9 grados existen y el corte de riesgo está en 5', () => {
    for (let i = 1; i <= 9; i++) {
      const r = vpo('fragilidad').compute({ grado: String(i) });
      assert(r && r.label, `falta el grado ${i}`);
    }
    assertEqual(vpo('fragilidad').compute({ grado: '4' }).riesgo, 'intermedio');
    assertEqual(vpo('fragilidad').compute({ grado: '6' }).riesgo, 'alto');
    assertEqual(vpo('fragilidad').compute({ grado: '99' }), null, 'un grado fuera de rango no calcula');
  });

  test('VPO delirium: separa predisponentes de precipitantes y sube a alto con 3 predisponentes', () => {
    assertEqual(vpo('delirium').compute({}), { pre: 0, precip: 0, total: 0, cat: 'bajo' });
    // 3 predisponentes bastan para riesgo alto aunque no haya precipitantes: cuanta más carga
    // basal, menor el estímulo que hace falta para desencadenarlo.
    const soloPre = vpo('delirium').compute({ edad70: 1, cognitivo: 1, fragil: 1 });
    assertEqual(soloPre, { pre: 3, precip: 0, total: 3, cat: 'alto' });
    // La misma cuenta repartida entre las dos listas no llega a alto.
    assertEqual(vpo('delirium').compute({ edad70: 1, mayor: 1, dolor: 1 }).cat, 'intermedio');
  });

  test('VPO: todas las escalas comparten el contrato del motor de calculadoras', () => {
    vpoCalc.forEach(c => {
      ['key', 'title', 'accent', 'subtitle'].forEach(k => assert(c[k], `'${c.key || '(sin key)'}' no tiene '${k}'`));
      assert(typeof c.compute === 'function', `'${c.key}' no tiene compute`);
      assert(typeof c.format === 'function', `'${c.key}' no tiene format`);
      assert(Array.isArray(c.fields) && c.fields.length, `'${c.key}' no tiene campos`);
      c.fields.forEach(f => {
        if (f.type === 'note') { assert(f.text, `'${c.key}' tiene una nota vacía`); return; }
        assert(f.name && f.id && f.label, `'${c.key}' tiene un campo incompleto`);
      });
    });
  });

  test('VPO: cada escala declara su dominio y en que bloque de la nota cae', () => {
    // El orden de la nota y el reparto entre sus bloques se derivan de aqui. Una escala sin
    // dominio se pinta al final de la rejilla sin encabezado, y una sin bloqueNota saldria en
    // el de riesgo por omision: las dos cosas pasan en silencio, asi que se vigilan.
    const dominios = new Set(vpoModule.DOMINIOS.map(d => d.id));
    assert(dominios.size >= 5, 'deberia haber varios dominios para que agrupar sirva de algo');
    vpoCalc.forEach(c => {
      assert(dominios.has(c.dominio), `'${c.key}' declara el dominio '${c.dominio}', que no existe`);
      assert(['riesgo', 'optimizacion', 'farmacos', 'vigilancia'].includes(c.bloqueNota),
        `'${c.key}' declara el bloque de nota '${c.bloqueNota}'`);
    });
    // Las que deciden una conducta no son estimaciones de riesgo.
    ['puenteac', 'cockcroft', 'endocarditis', 'profilaxisqx'].forEach(k => {
      assertEqual(vpoCalc.find(c => c.key === k).bloqueNota, 'farmacos', `'${k}' es una conducta`);
    });
    // Y lo que se puede mejorar antes de operar va junto: es lo que justifica adelantar la
    // valoracion en vez de hacerla la vispera.
    ['anemia', 'glucemia', 'prehabilitacion'].forEach(k => {
      assertEqual(vpoCalc.find(c => c.key === k).bloqueNota, 'optimizacion', `'${k}' se optimiza antes`);
    });
    assertEqual(vpoCalc.find(c => c.key === 'leeindex').bloqueNota, 'riesgo');
    assertEqual(vpoCalc.find(c => c.key === 'mins').bloqueNota, 'vigilancia',
      'la troponina posoperatoria no es un riesgo estimado ni un farmaco: es lo que hay que vigilar');
  });

  test('VPO: no hay key ni id de campo repetidos entre escalas', () => {
    const keys = vpoCalc.map(c => c.key);
    assertEqual(keys.length, new Set(keys).size, 'hay keys de calculadora duplicadas');
    // Los id son atributos del DOM: repetirlos entre escalas rompería el autocompletado de
    // campos compartidos, que busca por id.
    const ids = vpoCalc.flatMap(c => c.fields.filter(f => f.id).map(f => f.id));
    const repetidos = ids.filter((v, i) => ids.indexOf(v) !== i);
    assertEqual(repetidos, [], 'hay id de campo duplicados');
  });

  /* ---------------- Manejo perioperatorio de fármacos (protocols/vpo-farmacos.js) ---------------- */
  const vpoFarm = await import('./protocols/vpo-farmacos.js');
  const temaVpo = await (await import('./topics/registry.js')).loadTopic('valoracion-preoperatoria');

  test('VPO fármacos: cada entrada tiene los campos obligatorios del contrato', () => {
    vpoFarm.farmacos.forEach(f => {
      ['id', 'grupo', 'farmaco', 'conducta', 'resumen', 'preop', 'postop', 'fuente'].forEach(k => {
        assert(f[k] && String(f[k]).trim(), `'${f.id || '(sin id)'}' no tiene '${k}'`);
      });
    });
  });

  test('VPO fármacos: los id no se repiten', () => {
    const ids = vpoFarm.farmacos.map(f => f.id);
    assertEqual(ids.length, new Set(ids).size, 'hay id duplicados');
  });

  test('VPO fármacos: cada grupo declarado existe y cada grupo tiene al menos un fármaco', () => {
    const gruposValidos = vpoFarm.grupos.map(g => g.id);
    vpoFarm.farmacos.forEach(f => assert(gruposValidos.includes(f.grupo), `'${f.id}' apunta al grupo inexistente '${f.grupo}'`));
    gruposValidos.forEach(g => assert(vpoFarm.farmacos.some(f => f.grupo === g), `el grupo '${g}' quedó vacío`));
  });

  test('VPO fármacos: cada conducta es una de las declaradas en CONDUCTAS', () => {
    vpoFarm.farmacos.forEach(f => {
      assert(vpoFarm.CONDUCTAS[f.conducta], `'${f.id}' tiene la conducta desconocida '${f.conducta}'`);
    });
  });

  test('VPO fármacos: los datos clave de las guías 2022-2024 están en su entrada', () => {
    const get = id => vpoFarm.farmacos.find(f => f.id === id);
    assert(/3 a 4/.test(get('isglt2').preop), 'iSGLT2 debe suspenderse 3 a 4 días antes');
    assert(/semana/.test(get('arglp1').preop), 'arGLP-1 semanal se suspende una semana antes');
    assertEqual(get('metformina').conducta, 'continuar');
    assertEqual(get('betabloqueadores').conducta, 'continuar');
    assertEqual(get('estatinas').conducta, 'continuar');
    assert(/12 meses/.test(get('tiempos-icp').preop), 'stent farmacoactivo por SCA: diferir ≥12 meses');
    assert(/2 horas/.test(get('ayuno').preop) && /8 horas/.test(get('ayuno').preop), 'ayuno: 2 h líquidos claros, 8 h comida grasa');
  });

  test('VPO fármacos: cada entrada declara si su respaldo es guía o consenso', () => {
    // Decir "práctica estándar" no es citar una fuente. O hay una recomendación formal que se
    // nombra, o se declara que es consenso, para que el lector sepa cuánto peso darle.
    vpoFarm.farmacos.forEach(f => {
      assert(f.evidencia === 'guia' || f.evidencia === 'consenso', `'${f.id}' tiene evidencia '${f.evidencia}'`);
      assert(!/pr[áa]ctica .* est[áa]ndar/i.test(f.fuente), `'${f.id}' sigue citando una "práctica estándar" en vez de una fuente`);
      if (f.evidencia === 'guia') {
        // Año, o bien la marca explícita de documento vivo (las revisiones Cochrane se
        // actualizan y fijarles un año sería inventarlo). Lo que no vale es una fuente vaga.
        assert(/\d{4}/.test(f.fuente) || /revision viva|revisión viva/i.test(f.fuente),
          `'${f.id}' dice ser recomendación de guía pero su fuente no lleva año ni se declara documento vivo`);
      } else {
        assert(/[Cc]onsenso/.test(f.fuente), `'${f.id}' es consenso pero su fuente no lo dice`);
      }
    });
  });

  test('VPO: la herramienta y el tema no se contradicen en los datos que repiten', () => {
    // Los mismos números viven como prosa en protocols/ y en topics/. Si la guía cambia un
    // umbral y solo se actualiza un lado, el residente lee dos cosas distintas.
    const texto = JSON.stringify(vpoFarm.farmacos) + JSON.stringify(temaVpo.content) + JSON.stringify(temaVpo.study.quiz);
    const enTema = JSON.stringify(temaVpo.content) + JSON.stringify(temaVpo.study.quiz);
    const enHerramienta = JSON.stringify(vpoFarm.farmacos);
    [
      ['3 a 4 días', 'suspensión de los inhibidores de SGLT2'],
      ['12 meses', 'espera tras stent farmacoactivo por síndrome coronario agudo'],
      ['5 días', 'suspensión de warfarina y de clopidogrel']
    ].forEach(([dato, que]) => {
      assert(enHerramienta.includes(dato), `la herramienta ya no dice "${dato}" para ${que}`);
      assert(enTema.includes(dato), `el tema ya no dice "${dato}" para ${que}: quedó desincronizado`);
    });
    assert(texto.length > 0);
  });

  test('VPO: las tarjetas de repaso no contradicen la conducta de la herramienta', () => {
    // El test de arriba compara la herramienta con el contenido y el quiz, pero las tarjetas
    // quedaban fuera: decían que la metformina "se suspende el día de la cirugía" (la conducta
    // anterior a la guía de 2024) y que el arGLP-1 diario se omite "el día previo" en vez del
    // mismo día. Una tarjeta de repaso es justo lo que el residente memoriza.
    const tarjetas = temaVpo.study.flashcards || [];
    assert(tarjetas.length, 'el tema debería tener tarjetas');
    const texto = f => f.front + ' ' + f.back;
    const sobre = re => tarjetas.filter(f => re.test(texto(f)));

    const metformina = sobre(/metformina/i);
    assert(metformina.length, 'no hay ninguna tarjeta de metformina');
    assertEqual(vpoFarm.farmacos.find(f => f.id === 'metformina').conducta, 'continuar');
    metformina.forEach(f => assert(!/se suspende el d[ií]a de la cirug/i.test(f.back),
      'una tarjeta sigue diciendo que la metformina se suspende: la guía de 2024 la continúa'));
    // Y la entrada de la herramienta dice que las dos guias vigentes no coinciden.
    assert(/ADA/.test(JSON.stringify(vpoFarm.farmacos.find(f => f.id === 'metformina'))),
      'la metformina deberia mencionar que la ADA de 2026 la suspende el dia del procedimiento');

    sobre(/GLP-1/).forEach(f => assert(!/diaria el d[ií]a previo|diaria la v[ií]spera/i.test(f.back),
      'una tarjeta dice que el arGLP-1 diario se omite la víspera: la ASA dice el mismo día'));

    // El umbral de capacidad funcional se cita en varias tarjetas: todas con la misma pregunta
    // de cabecera que usan la ruta y el quiz.
    sobre(/MET/).forEach(f => assert(!/sube un piso/i.test(f.back),
      'una tarjeta usa "un piso" de escaleras; el resto de la app usa dos pisos para los 4 MET'));
  });


  /* ---------------- Farmacología pediátrica (protocols/pediatria-farmacos.js) ----------------
     Plantilla: el bloque de fármacos de VPO, unas líneas más arriba. Lo que cambia es que aquí
     hay además aritmética (engine/pediatria-dosis.js es puro justamente para poder probarla con
     casos) y una vista DERIVADA (la pestaña por enfermedad), que exige comprobar la integridad
     referencial en los dos sentidos. */
  const pedia = await import('./protocols/pediatria-farmacos.js');
  const pedDosis = await import('./engine/pediatria-dosis.js');
  const pedFarmVista = await import('./engine/pediatria-farmacos.js');
  const pedEnfVista = await import('./engine/pediatria-enfermedades.js');
  const pedVista = await import('./engine/pediatria-vista.js');
  const pedFicha = await import('./engine/pediatria-ficha.js');

  // Trinquete de contenido, igual que ATRIB_TOTAL_MINIMO: el número puede SUBIR con cada bloque
  // y nunca bajar. Si baja a propósito, se baja la marca a mano y se dice por qué en el commit.
  const PEDIA_FARMACOS_MINIMO = 20;
  const PEDIA_LINEAS_MINIMO = 145;
  const PEDIA_CUADROS_MINIMO = 45;
  // Cuadros declarados COMPLETOS: tienen que seguir teniendo al menos un fármaco y todas sus
  // líneas con fuente y página. Un cuadro que entra aquí no vuelve a salir.
  const PEDIA_CUADROS_COMPLETOS = ['otitis-media-aguda', 'neumonia-adquirida-comunidad',
    'fiebre', 'crisis-asmatica', 'anafilaxia', 'sepsis-neonatal-precoz',
    'lactante-febril-sin-foco', 'oftalmia-neonatal', 'conducto-arterioso-persistente', 'crup',
    'herpes-neonatal', 'sepsis-neonatal-tardia', 'infeccion-anaerobios', 'vomito-gastroenteritis',
    'reflujo-gastroesofagico', 'encefalitis-herpetica', 'estado-epileptico',
    'sedacion-ventilacion-mecanica'];

  const todasLasLineas = pedia.farmacos.flatMap(f => (f.dosis || []).map(d => [f, d]));
  // Los intervalos que existen de verdad en las tres fuentes, en horas.
  const INTERVALOS = [1, 2, 3, 4, 6, 8, 12, 18, 20, 24, 30, 36, 42, 48, 72];

  test('Pediatría: cada fármaco tiene los campos obligatorios del contrato', () => {
    pedia.farmacos.forEach(f => {
      ['id', 'grupo', 'farmaco', 'resumen'].forEach(k => {
        assert(f[k] && String(f[k]).trim(), `'${f.id || '(sin id)'}' no tiene '${k}'`);
      });
      assert(Array.isArray(f.presentaciones) && f.presentaciones.length,
        `'${f.id}' no declara presentaciones: sin ellas no se puede pasar de mg a mL`);
      assert(Array.isArray(f.dosis) && f.dosis.length, `'${f.id}' no tiene ninguna linea de dosis`);
    });
  });

  test('Pediatría: los id de fármaco no se repiten', () => {
    const ids = pedia.farmacos.map(f => f.id);
    assertEqual(ids.filter((v, i) => ids.indexOf(v) !== i), [], 'hay id de farmaco repetidos');
  });

  test('Pediatría: cada clase existe y ninguna clase declarada se queda vacía', () => {
    const declaradas = pedia.grupos.map(g => g.id);
    pedia.farmacos.forEach(f => assert(declaradas.includes(f.grupo),
      `'${f.id}' dice ser de la clase '${f.grupo}', que no esta declarada`));
    // En los dos sentidos: una clase sin miembros pinta un acordeon vacio.
    pedia.grupos.forEach(g => assert(pedia.farmacos.some(f => f.grupo === g.id),
      `la clase '${g.id}' no tiene ningun farmaco`));
  });

  test('Pediatría: cada área existe y ninguna área declarada se queda vacía', () => {
    const declaradas = pedia.areas.map(a => a.id);
    pedia.indicaciones.forEach(i => assert(declaradas.includes(i.area),
      `el cuadro '${i.id}' dice ser del area '${i.area}', que no esta declarada`));
    pedia.areas.forEach(a => assert(pedia.indicaciones.some(i => i.area === a.id),
      `el area '${a.id}' no tiene ningun cuadro`));
  });

  test('Pediatría: cada cuadro tiene nombre, área y contexto', () => {
    const ids = pedia.indicaciones.map(i => i.id);
    assertEqual(ids.filter((v, i) => ids.indexOf(v) !== i), [], 'hay id de cuadro repetidos');
    pedia.indicaciones.forEach(i => {
      ['nombre', 'area', 'contexto'].forEach(k => assert(i[k] && String(i[k]).trim(),
        `el cuadro '${i.id}' no tiene '${k}'`));
      // `contexto` es lo que impide que la lista se lea como "estos farmacos tratan esto, elige
      // uno". Una frase de tres palabras no dice a que paciente aplica y a cual no.
      assert(i.contexto.length >= 40, `el contexto de '${i.id}' es demasiado corto para acotar nada`);
    });
  });

  test('Pediatría: cada presentación declara su concentración y la dice en la etiqueta', () => {
    pedia.farmacos.forEach(f => f.presentaciones.forEach(p => {
      assert(p.id && p.etiqueta, `una presentacion de '${f.id}' no tiene id o etiqueta`);
      assert(typeof p.mg === 'number' && p.mg > 0, `la presentacion '${p.id}' de '${f.id}' no declara mg`);
      assert(p.mL === null || (typeof p.mL === 'number' && p.mL > 0),
        `la presentacion '${p.id}' de '${f.id}' tiene un mL que no es ni null ni positivo`);
      // La etiqueta se pinta junto a cada volumen calculado: si no dice la concentracion, el
      // volumen no se puede comprobar contra el frasco.
      assert(p.etiqueta.includes(String(p.mg)),
        `la etiqueta de '${p.id}' (${f.id}) no menciona sus ${p.mg} mg`);
      if (p.mL !== null) assert(/mL/.test(p.etiqueta),
        `la etiqueta de '${p.id}' (${f.id}) es liquida pero no dice mL`);
    }));
  });

  /* ---- Las líneas de dosis ---- */
  test('Pediatría: toda línea declara indicaciones[] como array no vacío', () => {
    todasLasLineas.forEach(([f, d]) => {
      assert(Array.isArray(d.indicaciones) && d.indicaciones.length,
        `una linea de '${f.id}' no declara a que cuadros aplica`);
    });
  });

  test('Pediatría: cada cuadro citado por una línea existe en la taxonomía', () => {
    const ids = new Set(pedia.indicaciones.map(i => i.id));
    todasLasLineas.forEach(([f, d]) => d.indicaciones.forEach(i => assert(ids.has(i),
      `'${f.id}' cita el cuadro '${i}', que no existe`)));
  });

  test('Pediatría: cada cuadro declarado lo cita al menos una línea de dosis', () => {
    // El otro sentido, y es el que hace fiable la vista derivada: un cuadro huerfano es una
    // enfermedad que el residente abre y encuentra vacia.
    pedia.indicaciones.forEach(i => assert(pedEnfVista.farmacosDeCuadro(i.id).length,
      `el cuadro '${i.id}' no tiene ningun farmaco: se abriria vacio`));
  });

  test('Pediatría: cada línea trae una sola forma de dosificar: por peso, fija o en infusión', () => {
    todasLasLineas.forEach(([f, d]) => {
      // Tres formas, y exactamente una por linea: la dosis por kilo, la fija que no se
      // multiplica por el peso, y la infusion continua, que no se mide en masa sino en masa por
      // tiempo. Una linea con dos seria dos indicaciones distintas escritas como una.
      const formas = [!!d.mgkg, !!d.fija, !!d.infusion].filter(Boolean).length;
      assertEqual(formas, 1, `una linea de '${f.id}' declara ${formas} formas de dosificar, y debe declarar 1`);
      if (d.infusion) {
        assert(pedDosis.UNIDADES_INFUSION[d.infusion.unidad],
          `la infusion de '${f.id}' usa la unidad '${d.infusion.unidad}', que no esta declarada`);
      }
      const v = d.mgkg || d.fija || d.infusion;
      const tieneValor = typeof v.valor === 'number';
      const tieneRango = typeof v.min === 'number' && typeof v.max === 'number';
      assert(tieneValor !== tieneRango, `una linea de '${f.id}' no trae ni un valor ni un rango, o trae los dos`);
      if (tieneRango) assert(v.min < v.max, `una linea de '${f.id}' tiene un rango con min >= max`);
    });
  });

  test('Pediatría: toda dosis por peso declara su base, dosis o día', () => {
    todasLasLineas.filter(([, d]) => d.mgkg).forEach(([f, d]) => {
      assert(d.mgkg.por === 'dosis' || d.mgkg.por === 'dia',
        `una linea de '${f.id}' no dice si los mg/kg son por dosis o por dia: es el error de factor 3 o 4 mas repetido de la pediatria`);
    });
  });

  test('Pediatría: toda línea por día declara el intervalo, y el intervalo divide a 24', () => {
    todasLasLineas.forEach(([f, d]) => {
      if (d.mgkg && d.mgkg.por === 'dia') {
        assert(typeof d.cada === 'number', `una linea de '${f.id}' da mg/kg/dia sin intervalo: no se puede repartir`);
      }
      if (typeof d.cada === 'number') {
        // Lista declarada, no formula. Los intervalos neonatales no siguen ninguna regla
        // aritmetica: NeoFax pauta la amikacina del prematuro cada 42, cada 30 y cada 20 h, y la
        // vancomicina cada 18. Una formula que los aceptara aceptaria tambien un 'cada 7'. Al
        // anadir un intervalo nuevo hay que ponerlo aqui, que es justamente el punto.
        assert(INTERVALOS.includes(d.cada),
          `una linea de '${f.id}' tiene un intervalo de ${d.cada} h, que no esta en la lista de intervalos reales`);
        // Y una dosis POR DIA no se puede repartir en un intervalo de mas de 24 h: no hay
        // "total diario" que repartir entre media toma.
        if (d.mgkg && d.mgkg.por === 'dia') assert(d.cada <= 24,
          `una linea de '${f.id}' da mg/kg/dia con un intervalo de ${d.cada} h, que es mas de un dia`);
      }
      // La infusion continua no lleva intervalo ni es dosis unica: es continua, y exigirle
      // cualquiera de las dos cosas seria describirla mal.
      assert(typeof d.cada === 'number' || d.unica === true || !!d.infusion,
        `una linea de '${f.id}' no dice ni cada cuanto, ni que sea dosis unica, ni que sea una infusion`);
      if (d.infusion) assert(typeof d.cada !== 'number',
        `la infusion de '${f.id}' declara un intervalo: una infusion continua no tiene intervalo`);
    });
  });

  test('Pediatría: la vía de cada línea es una de las declaradas', () => {
    todasLasLineas.forEach(([f, d]) => assert(d.via && pedDosis.VIAS[d.via],
      `una linea de '${f.id}' tiene la via '${d.via}', que no esta en VIAS`));
  });

  test('Pediatría: los techos son positivos y el de la toma no supera al del día', () => {
    todasLasLineas.forEach(([f, d]) => {
      ['maxDosis', 'maxDia', 'maxMgkgDosis', 'maxMgkgDia'].forEach(k => {
        if (d[k] !== undefined) assert(typeof d[k] === 'number' && d[k] > 0,
          `'${f.id}' tiene un ${k} que no es un numero positivo`);
      });
      if (typeof d.maxDosis === 'number' && typeof d.maxDia === 'number') {
        assert(d.maxDosis <= d.maxDia, `'${f.id}' tiene un techo por toma mayor que el del dia`);
      }
    });
  });

  test('Pediatría: las franjas son coherentes y ninguna línea mezcla dos ejes', () => {
    todasLasLineas.forEach(([f, d]) => {
      [['edadMin', 'edadMax'], ['egMin', 'egMax'], ['pmaMin', 'pmaMax'],
       ['pesoMin', 'pesoMax'], ['pesoNacMin', 'pesoNacMax']].forEach(([lo, hi]) => {
        if (typeof d[lo] === 'number' && typeof d[hi] === 'number') {
          assert(d[lo] < d[hi], `'${f.id}' tiene una franja con ${lo} >= ${hi}`);
        }
      });
      // Combinar edad gestacional (o posmenstrual) con dias de vida SI esta permitido, y es lo
      // que piden las tablas de NeoFax: "34 semanas o menos Y 7 dias de vida o menos" es una
      // casilla suya. Lo que no puede coexistir son las dos lecturas de "semanas": la
      // gestacional al nacer, que no cambia, y la posmenstrual, que crece cada dia. Una linea
      // que declarara las dos estaria diciendo dos cosas distintas con la misma palabra.
      const tieneEg = typeof d.egMin === 'number' || typeof d.egMax === 'number';
      const tienePma = typeof d.pmaMin === 'number' || typeof d.pmaMax === 'number';
      assert(!(tieneEg && tienePma),
        `'${f.id}' acota a la vez por edad gestacional al nacer y por edad posmenstrual: son dos cosas distintas y la linea no dice cual manda`);
    });
  });

  /* ---- Las fuentes ---- */
  test('Pediatría: cada línea declara evidencia y una fuente con página', () => {
    todasLasLineas.forEach(([f, d]) => {
      assert(pedia.EVIDENCIA[d.evidencia], `una linea de '${f.id}' tiene la evidencia '${d.evidencia}', que no existe`);
      assert(d.fuente && pedia.FUENTES[d.fuente.ref],
        `una linea de '${f.id}' cita una fuente que no esta declarada`);
      assert(Number.isInteger(d.fuente.pagina) && d.fuente.pagina > 0,
        `una linea de '${f.id}' no dice en que pagina se leyo: sin pagina el dato no es comprobable`);
    });
  });

  test('Pediatría: la evidencia concuerda con lo que su fuente puede respaldar', () => {
    todasLasLineas.forEach(([f, d]) => {
      const fuente = pedia.FUENTES[d.fuente.ref];
      assert(fuente.autoridad === d.evidencia,
        `'${f.id}' marca la linea como '${d.evidencia}' citando a ${d.fuente.ref}, cuya autoridad es '${fuente.autoridad}'`);
      if (d.evidencia === 'guia') {
        assert(/\b(19|20)\d{2}\b/.test(fuente.cita),
          `la fuente ${d.fuente.ref} se presenta como guia pero su cita no lleva ano`);
      }
      // Lo mismo que vigila VPO: decir "practica estandar" no es citar una fuente.
      assert(!/pr[áa]ctica\s+est[áa]ndar/i.test(fuente.cita),
        `la cita de ${d.fuente.ref} invoca una "practica estandar" en vez de una fuente`);
    });
  });

  test('Pediatría: ninguna línea ordena el tratamiento sin una guía detrás', () => {
    // La prueba mas importante del bloque. Ninguna de las fuentes de esta seccion es una guia de
    // tratamiento: son manuales de dosificacion, dicen cuanto y no que primero. Marcar una linea
    // como primera eleccion citando un manual le atribuye una recomendacion que no hace, y quien
    // abre un cuadro y lee "primera linea" lo prescribe.
    todasLasLineas.forEach(([f, d]) => {
      if (d.linea === undefined) return;
      assert(d.fuenteLinea && pedia.FUENTES[d.fuenteLinea.ref],
        `'${f.id}' declara un orden de eleccion sin 'fuenteLinea'`);
      const fl = pedia.FUENTES[d.fuenteLinea.ref];
      assert(fl.autoridad === 'guia',
        `'${f.id}' apoya un orden de eleccion en ${d.fuenteLinea.ref}, que no es una guia de tratamiento`);
      assert(/\b(19|20)\d{2}\b/.test(fl.cita),
        `la guia que ordena el tratamiento de '${f.id}' no lleva ano`);
    });
  });

  test('Pediatría: las tablas neonatales por edad posmenstrual no dejan huecos ni se solapan', () => {
    /* Esta prueba nace de un defecto real. Las bandas de NeoFax estan escritas en semanas
       CUMPLIDAS ("29 semanas o menos", "30 a 36"), y la edad posmenstrual se calculaba con
       decimales: un nino de 1.4 kg y 20 dias nacido a las 27 semanas daba 29.86 semanas y no
       caia en ninguna de las dos. La vancomicina no le mostraba ni una linea de dosis, que es
       exactamente el fallo que una tabla de dosificacion no se puede permitir: no avisa, solo
       deja la pantalla vacia.

       Se barre la rejilla entera de cada tabla declarada y se exige UNA linea en cada casilla.
       Ni cero (hueco) ni dos (solape, que en el borde de banda pintaria dos dosis distintas y
       contradictorias para el mismo nino). */
    const TABLAS = [
      ['gentamicina',  'sepsis-neonatal-precoz', 'iv'],
      ['vancomicina',  'sepsis-neonatal-tardia', 'iv'],
      ['metronidazol', 'infeccion-anaerobios',   'iv'],
      ['clindamicina', 'infeccion-anaerobios',   'iv'],
      ['aciclovir',    'herpes-neonatal',        'iv']
    ];
    TABLAS.forEach(([idFarmaco, idCuadro, via]) => {
      const f = pedia.farmacos.find(x => x.id === idFarmaco);
      assert(f, `no existe el farmaco '${idFarmaco}'`);
      const lineas = f.dosis.filter(d => d.via === via && d.indicaciones.includes(idCuadro)
        && (typeof d.pmaMin === 'number' || typeof d.pmaMax === 'number'));
      assert(lineas.length, `'${idFarmaco}' no tiene tabla por edad posmenstrual para '${idCuadro}'`);
      for (let pma = 24; pma <= 46; pma++) {
        for (let dias = 0; dias <= 28; dias++) {
          // El peso va dentro de cualquier banda razonable: aqui lo que se barre es el tiempo.
          const paciente = { pma, edadDias: dias, peso: 2, eg: pma - Math.floor(dias / 7) };
          const aplican = lineas.filter(d => pedDosis.lineaAplica(d, paciente) === true);
          assertEqual(aplican.length, 1,
            `'${idFarmaco}' con ${pma} semanas de edad posmenstrual y ${dias} dias de vida tiene ${aplican.length} lineas, y deberia tener exactamente 1`);
        }
      }
    });
  });

  test('Pediatría: toda dosis que alcanza a un recién nacido cita una fuente neonatal', () => {
    /* La regla mas importante del bloque, y es decision del autor: un paciente de 28 dias o
       menos se dosifica desde NeoFax, o desde el Harriet Lane donde NeoFax no trae monografia.
       El Taketomo es un manual de dosificacion general excelente y trae "Dosificacion neonatal"
       en muchas monografias, pero aqui no vale para el recien nacido.

       Mecanicamente: una linea alcanza al neonato salvo que declare `edadMin` de 29 dias o mas.
       Por eso cada linea que NO es neonatal lleva ese `edadMin: 29` explicito: asi no hay dosis
       que llegue a un recien nacido por descuido, que es justo lo que pasaria si el campo se
       pudiera omitir. */
    todasLasLineas.forEach(([f, d]) => {
      const excluyeNeonato = typeof d.edadMin === 'number' && d.edadMin >= 29;
      if (excluyeNeonato) return;
      const fuente = pedia.FUENTES[d.fuente.ref];
      assert(fuente.neonatal,
        `'${f.id}' tiene una linea que alcanza a un recien nacido citando ${d.fuente.ref}, que no es fuente neonatal: ponle edadMin 29 o resiembra la dosis desde NeoFax`);
    });
  });

  test('Pediatría: el fármaco sin dosis neonatal lo dice, y ninguna de sus líneas alcanza al recién nacido', () => {
    // Cefalexina y dexametasona no tienen monografia neonatal en ninguna de las dos fuentes
    // neonatales. Eso no se resuelve en silencio: el farmaco lo declara y la ficha lo pinta
    // arriba, antes que las dosis.
    pedia.farmacos.forEach(f => {
      const alcanzaAlguna = (f.dosis || []).some(d => !(typeof d.edadMin === 'number' && d.edadMin >= 29));
      if (f.sinNeonatal) {
        assert(!alcanzaAlguna,
          `'${f.id}' dice no tener dosis neonatal pero alguna de sus lineas alcanza al recien nacido`);
        assert(f.sinNeonatal.length >= 40, `el aviso de '${f.id}' no explica donde buscarla`);
      } else {
        assert(alcanzaAlguna,
          `'${f.id}' no tiene ninguna linea para el recien nacido y tampoco declara 'sinNeonatal': di de donde falta la dosis`);
      }
    });
  });

  test('Pediatría: la dosis de carga trae un valor o un rango, y es mayor que la de mantenimiento', () => {
    todasLasLineas.filter(([, d]) => d.carga).forEach(([f, d]) => {
      const c = d.carga;
      const tieneValor = typeof c.valor === 'number';
      const tieneRango = typeof c.min === 'number' && typeof c.max === 'number';
      assert(tieneValor !== tieneRango, `la carga de '${f.id}' no trae ni un valor ni un rango, o trae los dos`);
      const alto = tieneValor ? c.valor : c.max;
      assert(alto > 0, `la carga de '${f.id}' no es positiva`);
      // Una carga que no supera a la de mantenimiento no es una carga: o esta mal escrita, o
      // sobra. Se compara contra el mantenimiento por TOMA, que es lo comparable.
      if (d.mgkg && d.mgkg.por === 'dosis') {
        const mant = typeof d.mgkg.valor === 'number' ? d.mgkg.valor : d.mgkg.max;
        assert(alto >= mant, `la carga de '${f.id}' (${alto}) no supera a su mantenimiento por toma (${mant})`);
      }
    });
  });

  test('Pediatría: toda fuente declarada la cita alguna línea', () => {
    // Una fuente declarada y no usada es una fuente que nadie comprobo.
    const usadas = new Set(todasLasLineas.map(([, d]) => d.fuente.ref));
    Object.keys(pedia.FUENTES).forEach(ref => assert(usadas.has(ref),
      `la fuente '${ref}' esta declarada pero no la cita ninguna linea`));
  });

  /* ---- La aritmética (engine/pediatria-dosis.js, puro) ---- */
  test('Pediatría dosis: redondearVolumen usa el paso de jeringa que corresponde', () => {
    assertEqual(Math.round(pedDosis.redondearVolumen(0.834) * 1000) / 1000, 0.83, 'por debajo de 1 mL, paso de 0.01');
    assertEqual(Math.round(pedDosis.redondearVolumen(7.46) * 100) / 100, 7.5, 'entre 1 y 10 mL, paso de 0.1');
    assertEqual(Math.round(pedDosis.redondearVolumen(12.3) * 100) / 100, 12.5, 'por encima de 10 mL, paso de 0.5');
    assertEqual(pedDosis.redondearVolumen(0), 0);
    assertEqual(pedDosis.redondearVolumen(-3), 0);
    assertEqual(pedDosis.redondearVolumen('hola'), 0);
  });

  test('Pediatría dosis: los mg que se muestran son los que entrega el volumen redondeado', () => {
    // Si se redondea el volumen y no los mg, lo que queda impreso es una contradiccion: pide un
    // volumen que la jeringa no puede medir y afirma unos mg que ese volumen no entrega.
    const amox = pedia.farmacos.find(f => f.id === 'amoxicilina');
    const pres = amox.presentaciones.find(p => p.id === 'susp-250');
    const r = pedDosis.calcularDosis(amox.dosis[0], { peso: 12.4 }, pres);
    const porML = pres.mg / pres.mL;
    assertEqual(Math.round(r.volumen.mg * 1000) / 1000, Math.round(r.volumen.mL * porML * 1000) / 1000,
      'los mg impresos no son los del volumen redondeado');
  });

  test('Pediatría dosis: el tope de adulto se aplica y se puede explicar', () => {
    const aceta = pedia.farmacos.find(f => f.id === 'acetaminofen');
    const r = pedDosis.calcularDosis(aceta.dosis[0], { peso: 70 }, null);
    assertEqual(r.dosis.max, 1000, 'el techo de 1 g por toma no se aplico');
    assertEqual(r.topeMordio, 'dosis');
    assert(Math.abs(r.mgkgReal.max - 1000 / 70) < 1e-9, 'el mg/kg efectivo tras el tope no cuadra');
    assert(r.sinTope && Math.abs(r.sinTope.dosis.max - 15 * 70) < 1e-9,
      'no se conserva lo que habria dado la aritmetica sin topar');
  });

  test('Pediatría dosis: el techo por peso acota donde el absoluto no llega', () => {
    // El prematuro: el techo de NeoFax para el acetaminofen IV de 28 a 32 semanas es de
    // 40 mg/kg/dia, que sobre 1.2 kg son 48 mg. Esta tan lejos de cualquier techo absoluto que,
    // si solo existiera el techo en mg, el recien nacido se quedaria practicamente sin techo.
    const aceta = pedia.farmacos.find(f => f.id === 'acetaminofen');
    const neo = aceta.dosis.find(d => d.maxMgkgDia === 40);
    assert(neo, 'se esperaba la linea neonatal de NeoFax con techo de 40 mg/kg/dia');
    assertEqual(neo.fuente.ref, 'NEOFAX', 'esa linea deberia venir de NeoFax');
    const r = pedDosis.calcularDosis(neo, { peso: 1.2 }, null);
    assert(r.topes.dia !== null && Math.abs(r.topes.dia - 40 * 1.2) < 1e-9,
      'el techo por peso no se convirtio a mg para este nino');
    assertEqual(r.topes.diaDe, 'mgkg');
  });

  test('Pediatría dosis: redondear nunca cruza el techo', () => {
    const linea = { mgkg: { valor: 100, por: 'dosis' }, cada: 6, via: 'oral', maxDosis: 101 };
    const pres = { id: 'x', etiqueta: 'jarabe 100 mg/5 mL', mg: 100, mL: 5 };
    const r = pedDosis.calcularDosis(linea, { peso: 1 }, pres);
    assert(r.volumen.mg <= 101 + 1e-6,
      `el volumen redondeado entrega ${r.volumen.mg} mg y el techo es 101: un techo que se salta al redondear no es un techo`);
  });

  test('Pediatría dosis: sin peso devuelve null y no inventa un número', () => {
    const amox = pedia.farmacos.find(f => f.id === 'amoxicilina');
    assertEqual(pedDosis.calcularDosis(amox.dosis[0], {}, null), null);
    assertEqual(pedDosis.calcularDosis(amox.dosis[0], { peso: null }, null), null);
  });

  test('Pediatría dosis: un peso imposible se rechaza en vez de calcularse', () => {
    const amox = pedia.farmacos.find(f => f.id === 'amoxicilina');
    [0, -5, 0.1, 400, NaN, '70'].forEach(peso => assertEqual(
      pedDosis.calcularDosis(amox.dosis[0], { peso }, null), null, `acepto un peso de ${peso}`));
  });

  test('Pediatría dosis: una dosis fija se resuelve sin peso', () => {
    // Las dos dosis que hay que poner con mas prisa, la del autoinyector de adrenalina por tramos
    // de peso y la de adulto del adolescente, son fijas: exigir ficha para darlas seria absurdo.
    const cef = pedia.farmacos.find(f => f.id === 'ceftriaxona');
    const fija = cef.dosis.find(d => d.fija);
    assert(fija, 'se esperaba una linea de dosis fija en ceftriaxona');
    const r = pedDosis.calcularDosis(fija, {}, null);
    assert(r && r.dosis.max === fija.fija.valor, 'la dosis fija no se resolvio sin peso');
    assertEqual(r.porPeso, false);
  });

  test('Pediatría dosis: un volumen que no se puede medir se avisa y no se imprime', () => {
    const adr = pedia.farmacos.find(f => f.id === 'adrenalina');
    const pres = adr.presentaciones.find(p => p.id === 'amp-1000');
    const r = pedDosis.calcularDosis(adr.dosis[0], { peso: 0.5 }, pres);
    assertEqual(r.volumen, null, 'imprimio un volumen por debajo de la marca mas pequena de la jeringa');
    assert(r.avisos.some(a => /diluir/.test(a)), 'no aviso de que hay que diluir');
  });

  test('Pediatría dosis: lineaAplica responde sin-dato cuando falta la edad, nunca false', () => {
    // Esconder una dosis por un dato que nadie pidio es una dosis que el residente no llego a ver.
    const amox = pedia.farmacos.find(f => f.id === 'amoxicilina');
    const conFranja = amox.dosis.find(d => typeof d.edadMin === 'number');
    assertEqual(pedDosis.lineaAplica(conFranja, {}), 'sin-dato');
    assertEqual(pedDosis.lineaAplica(conFranja, { edadDias: 1 }), false);
    assertEqual(pedDosis.lineaAplica(conFranja, { edadDias: 1000 }), true);
  });

  test('Pediatría dosis: la edad se convierte igual venga en días, meses o años', () => {
    assertEqual(pedDosis.aDias(10, 'd'), 10);
    assert(Math.abs(pedDosis.aDias(3, 'm') - 3 * pedDosis.DIAS_POR_MES) < 1e-9);
    assert(Math.abs(pedDosis.aDias(2, 'a') - 2 * pedDosis.DIAS_POR_ANO) < 1e-9);
    assertEqual(pedDosis.aDias(-1, 'd'), null);
    assertEqual(pedDosis.aDias(3, 'semanas'), null);
    // Tres meses no son tres dias: es la conversion que decide que linea de dosis aplica.
    assert(pedDosis.aDias(3, 'm') > 85 && pedDosis.aDias(3, 'm') < 95);
  });

  test('Pediatría dosis: ninguna línea de ningún fármaco revienta el cálculo', () => {
    const pesos = [3.2, 12.4, 28, 60];
    todasLasLineas.forEach(([f, d]) => {
      f.presentaciones.forEach(p => pesos.forEach(peso => {
        const r = pedDosis.calcularDosis(d, { peso }, p);
        if (!r) return;
        [r.dosis.min, r.dosis.max].forEach(v => assert(isFinite(v) && v > 0,
          `'${f.id}' con ${peso} kg da una dosis que no es un numero positivo`));
        if (typeof d.maxDosis === 'number') assert(r.dosis.max <= d.maxDosis + 1e-6,
          `'${f.id}' con ${peso} kg se pasa de su techo por toma`);
        if (r.volumen) assert(isFinite(r.volumen.mL) && r.volumen.mL > 0,
          `'${f.id}' con ${peso} kg y ${p.id} da un volumen que no es un numero positivo`);
      }));
    });
  });

  test('Pediatría dosis: la infusión convierte bien de dosis a ritmo de bomba', () => {
    /* La formula es la estandar de goteo, la misma que engine/infusion-calc.js dejo verificada
       contra la hoja de calculo del autor:
         por minuto:  mL/h = dosis x peso x 60 / concentracion
         por hora:    mL/h = dosis x peso / concentracion
       Lo que hay que vigilar es la UNIDAD de la concentracion: las presentaciones estan en mg/mL
       y las infusiones de vasoactivos en microgramos, asi que falta un factor de 1000 que, si se
       olvida, da un ritmo mil veces mayor. */
    const mida = pedia.farmacos.find(f => f.id === 'midazolam');
    const uno = mida.presentaciones.find(p => p.id === 'amp-1');   // 1 mg/mL

    // Estado epileptico: 1 mcg/kg/min en un nino de 20 kg con dilucion de 1 mg/mL.
    // 1 x 20 x 60 = 1200 mcg/h, y a 1000 mcg/mL son 1.2 mL/h.
    const est = mida.dosis.find(d => d.infusion && d.infusion.unidad === 'mcg/kg/min');
    const r1 = pedDosis.calcularDosis(est, { peso: 20, edadDias: 2000 }, uno);
    assert(r1 && r1.esInfusion, 'no se resolvio como infusion');
    assertEqual(Math.round(r1.masaHora.min), 1200, 'los mcg/h no cuadran');
    assertEqual(r1.ritmo.min, 1.2, 'el ritmo de bomba no cuadra con la formula de goteo');

    // Sedacion neonatal: 0.02 mg/kg/h en 1.4 kg con 1 mg/mL -> 0.028 mg/h -> 0.03 mL/h.
    const neo = mida.dosis.find(d => d.infusion && d.infusion.unidad === 'mg/kg/h' && d.infusion.min === 0.02);
    const r2 = pedDosis.calcularDosis(neo, { peso: 1.4, eg: 28, edadDias: 5 }, uno);
    assert(Math.abs(r2.masaHora.min - 0.028) < 1e-9, 'los mg/h no cuadran');
    assertEqual(r2.ritmo.min, 0.03, 'el ritmo neonatal no cuadra');
  });

  test('Pediatría dosis: una infusión sin peso no inventa un ritmo', () => {
    const mida = pedia.farmacos.find(f => f.id === 'midazolam');
    const est = mida.dosis.find(d => d.infusion);
    assertEqual(pedDosis.calcularDosis(est, {}, mida.presentaciones[0]), null);
    assertEqual(pedDosis.calcularDosis(est, { peso: 400 }, mida.presentaciones[0]), null);
  });

  test('Pediatría dosis: un ritmo que la bomba no puede programar se avisa y no se imprime', () => {
    // Por debajo de 0.01 mL/h no hay bomba que lo entregue: decirlo es mas util que imprimir un
    // numero que nadie puede poner.
    const linea = { infusion: { valor: 0.02, unidad: 'mg/kg/h' }, via: 'iv' };
    const concentrada = { id: 'x', etiqueta: 'concentrada 50 mg/mL', mg: 50, mL: 1 };
    const r = pedDosis.calcularDosis(linea, { peso: 1 }, concentrada);
    assertEqual(r.ritmo, null, 'imprimio un ritmo que la bomba no puede programar');
    assert(r.avisos.some(a => /bomba|diluid/i.test(a)), 'no aviso de que hay que diluir mas');
  });

  test('Pediatría dosis: redondearRitmo trabaja a la centésima de mL/h', () => {
    // Las bombas neonatales llegan a 0.01 mL/h, y redondear a la decima convertiria 0.028 en
    // cero o en el doble.
    assertEqual(pedDosis.redondearRitmo(0.028), 0.03);
    assertEqual(pedDosis.redondearRitmo(1.234), 1.23);
    assertEqual(pedDosis.redondearRitmo(0), 0);
    assertEqual(pedDosis.redondearRitmo(-1), 0);
  });

  /* ---- El pintado (solo existe al pintar, así que probar los datos no lo cubre) ---- */
  test('Pediatría: la lista encuentra un fármaco por su alias, su clase y su vía', () => {
    const nombres = q => [...pedFarmVista.listaFarmacosPediaHTML(q)
      .matchAll(/class="vpo-drug-name">([^<]+)</g)].map(m => m[1]);
    assert(nombres('amoxi').includes('Amoxicilina'), 'el alias "amoxi" no encuentra la amoxicilina');
    assert(nombres('epinefrina').includes('Adrenalina'), 'el alias "epinefrina" no encuentra la adrenalina');
    assert(nombres('antibiotico').includes('Azitromicina'),
      'buscar "antibiotico" deja fuera a los macrolidos: la palabra tiene que estar en la etiqueta de la clase');
    // La via solo vive en el chip de la fila: si no entra en el pajar, buscarla devuelve cero
    // teniendola delante. Es el mismo defecto que dejo documentado la lista de VPO.
    assert(nombres('nebulizada').includes('Salbutamol'), 'buscar por via no encuentra nada');
    assert(nombres('otitis').includes('Amoxicilina'), 'no se puede buscar por enfermedad desde la pestana de farmacos');
  });

  test('Pediatría: la lista por enfermedad encuentra un cuadro por el fármaco que lo trata', () => {
    const nombres = q => [...pedEnfVista.listaCuadrosPediaHTML(q)
      .matchAll(/class="vpo-drug-name">([^<]+)</g)].map(m => m[1]);
    assert(nombres('ceftriaxona').length, 'buscar un farmaco en la pestana por enfermedad no devuelve sus cuadros');
    assert(nombres('OMA').includes('Otitis media aguda'), 'el alias de un cuadro no lo encuentra');
  });

  test('Pediatría: la ficha nombra la presentación en cada volumen, y repite el peso usado', () => {
    const previo = syncGet('rm:pedia:paciente', {});
    try {
      syncSet('rm:pedia:paciente', { peso: '12.4', edad: '3', edadUnidad: 'a' });
      const amox = pedia.farmacos.find(f => f.id === 'amoxicilina');
      const html = pedVista.lineaHTML(amox.dosis[0], amox);
      const pres = pedVista.presentacionElegida(amox);
      assert(html.includes('Con 12.4 kg'),
        'la linea no repite el peso que uso: es la defensa principal contra el error de factor diez');
      // Ni un mililitro suelto: 5 mL de 125 mg/5 mL y 5 mL de 250 mg/5 mL se ven igual en la jeringa.
      const bloqueVol = (html.match(/<div class="pedia-calc-vol">(.*?)<\/div>/) || [])[1] || '';
      assert(bloqueVol.includes('mL'), 'no se pinto el volumen');
      assert(bloqueVol.includes(pres.etiqueta),
        'hay un volumen en pantalla sin decir de que presentacion sale');
      assert(/al día/.test(html), 'no se imprimen las dos lecturas, por toma y por dia');
    } finally {
      syncSet('rm:pedia:paciente', previo);
    }
  });

  test('Pediatría: sin peso no se pinta ningún número calculado', () => {
    const previo = syncGet('rm:pedia:paciente', {});
    try {
      syncSet('rm:pedia:paciente', {});
      const amox = pedia.farmacos.find(f => f.id === 'amoxicilina');
      const html = pedVista.lineaHTML(amox.dosis[0], amox);
      assert(!/pedia-calc/.test(html), 'pinto un bloque de calculo sin peso en la ficha');
      // Pero el dato crudo sigue estando: la seccion es un libro de consulta antes que una
      // calculadora, y sin peso tiene que seguir siendo util.
      assert(/mg\/kg/.test(html), 'sin peso desaparecio tambien el dato del manual');
    } finally {
      syncSet('rm:pedia:paciente', previo);
    }
  });

  test('Pediatría: la vista por enfermedad no presenta un orden de elección sin fuente', () => {
    // Mientras ninguna linea declare `linea` con su guia, el cuadro tiene que decir en pantalla
    // que lo que muestra no es un orden de eleccion.
    pedia.indicaciones.forEach(i => {
      const hayOrden = pedEnfVista.farmacosDeCuadro(i.id).some(x => x.lineas.some(l => l.linea));
      if (hayOrden) return;
      const html = pedEnfVista.cuadroHTML(i.id).html;
      assert(/No es un orden de elección/.test(html),
        `el cuadro '${i.id}' lista farmacos sin decir que no es un orden de eleccion`);
      // Y el contexto se pinta siempre, encima de la lista: es lo que dice a que paciente aplica.
      const cuadro = pedia.indicaciones.find(x => x.id === i.id);
      assert(html.includes(cuadro.contexto), `el cuadro '${i.id}' no pinta su contexto`);
    });
  });

  test('Pediatría: el peso del niño no se comparte con el de la valoración preoperatoria', () => {
    // Quien valora a un adulto de 70 kg y luego consulta una dosis pediatrica no debe heredar
    // ese peso. Son claves distintas a proposito.
    const previoVpo = syncGet('rm:vpo:paciente', {});
    const previoPed = syncGet('rm:pedia:paciente', {});
    try {
      syncSet('rm:vpo:paciente', { peso: '70' });
      syncSet('rm:pedia:paciente', {});
      assertEqual(pedFicha.pacientePedia().peso, null,
        'el peso de la valoracion preoperatoria se colo en la seccion de pediatria');
    } finally {
      syncSet('rm:vpo:paciente', previoVpo);
      syncSet('rm:pedia:paciente', previoPed);
    }
  });

  /* ---- Trinquete de contenido ---- */
  test('Pediatría: el catálogo no se encoge', () => {
    assert(pedia.farmacos.length >= PEDIA_FARMACOS_MINIMO,
      `hay ${pedia.farmacos.length} farmacos y la marca esta en ${PEDIA_FARMACOS_MINIMO}`);
    assert(todasLasLineas.length >= PEDIA_LINEAS_MINIMO,
      `hay ${todasLasLineas.length} lineas de dosis y la marca esta en ${PEDIA_LINEAS_MINIMO}`);
    assert(pedia.indicaciones.length >= PEDIA_CUADROS_MINIMO,
      `hay ${pedia.indicaciones.length} cuadros y la marca esta en ${PEDIA_CUADROS_MINIMO}`);
  });

  test('Pediatría: los cuadros declarados completos siguen completos', () => {
    PEDIA_CUADROS_COMPLETOS.forEach(id => {
      assert(pedia.indicaciones.some(i => i.id === id), `el cuadro completo '${id}' ya no existe`);
      const encontrados = pedEnfVista.farmacosDeCuadro(id);
      assert(encontrados.length, `el cuadro completo '${id}' se quedo sin farmacos`);
      encontrados.forEach(({ farmaco, lineas }) => lineas.forEach(l => {
        assert(l.fuente && l.fuente.ref && l.fuente.pagina,
          `una linea de '${farmaco.id}' en el cuadro completo '${id}' perdio su fuente`);
      }));
    });
  });

  // Las escalas que VPO enlaza de otros temas se resuelven aquí, fuera del test: el runner es
  // síncrono y una promesa rechazada dentro de un test() pasaría inadvertida.
  const vpoEngineLinks = await import('./engine/vpo.js');
  const generalCalcMod = await import('./engine/general-calc.js');
  const generalesApp = generalCalcMod.generalCalculators;
  const enlacesVpo = vpoEngineLinks.ESCALAS_DE_TEMAS.filter(e => !e.general).map(e => [e.topicId, e.key]);
  const registroVpo = await import('./topics/registry.js');
  const temasEnlazados = {};
  for (const [topicId] of enlacesVpo) {
    if (!temasEnlazados[topicId]) temasEnlazados[topicId] = await registroVpo.loadTopic(topicId);
  }
  // Todos los temas menos el propio VPO, para comprobar que no hay keys compartidas.
  const temasParaColision = {};
  for (const t of registroVpo.registry) {
    if (t.id === 'valoracion-preoperatoria') continue;
    const topic = await registroVpo.loadTopic(t.id);
    if (topic) temasParaColision[t.id] = topic;
  }

  test('VPO: ningun otro tema usa campos compartidos, que acabarian en la ficha de VPO', () => {
    // La ficha del paciente de VPO recoge TODO campo compartido que cambie, venga de donde
    // venga. Mientras solo VPO declare `shared`, no hay dato ajeno que se pueda colar; si otro
    // tema empieza a usarlos, hay que filtrar por escala igual que se hace con los resultados.
    Object.entries(temasParaColision).forEach(([id, topic]) => {
      (topic.calculators || []).forEach(c => {
        (c.fields || []).forEach(f => {
          assert(!f.shared, `el tema '${id}' comparte el campo '${f.shared}' en '${c.key}'`);
        });
      });
    });
  });

  test('VPO: ninguna key de VPO colisiona con la de otro tema', () => {
    // La nota de VPO decide qué resultado le pertenece comparando solo la key. Si un tema
    // usara una key genérica como 'charlson' o 'apfel', calcularla desde la sección Calc
    // metería su resultado en la nota de un paciente que nada tiene que ver.
    const vpoKeys = new Set(vpoCalc.map(c => c.key));
    Object.entries(temasParaColision).forEach(([id, topic]) => {
      (topic.calculators || []).forEach(c => {
        assert(!vpoKeys.has(c.key), `el tema '${id}' usa la key '${c.key}', que ya es de VPO`);
      });
    });
  });

  test('VPO: las escalas generales que enlaza siguen existiendo entre las generales', () => {
    // CHA₂DS₂-VASc vive en engine/general-calc.js, no en un tema: openCalc la resuelve por el
    // camino de las generales. Si se vuelve a quitar de ahí, la tarjeta de VPO no abriría nada.
    vpoEngineLinks.ESCALAS_DE_TEMAS.filter(e => e.general).forEach(e => {
      assert(generalesApp.some(c => c.key === e.key),
        `VPO enlaza la escala general '${e.key}', que ya no está en general-calc.js`);
    });
  });

  test('General CHA₂DS₂-VASc: los dos puntos de la edad y del ictus, y el caso del sexo solo', () => {
    const ch = generalesApp.find(c => c.key === 'chadsvasc');
    assert(ch, 'CHA₂DS₂-VASc debería estar entre las generales');
    assertEqual(ch.compute({}).s, 0);
    assertEqual(ch.compute({ edad75: true }).s, 2, 'la edad de 75 o más vale 2');
    assertEqual(ch.compute({ acv: true }).s, 2, 'el ictus previo vale 2');
    assertEqual(ch.compute({ icc: true, hta: true, dm: true, vascular: true, edad65: true, sexo: true }).s, 6);
    assert(ch.compute({ sexo: true }).soloSexo, 'un punto solo por sexo femenino no indica anticoagular');
    assert(!ch.compute({ hta: true }).soloSexo);
    // El escalon lo ponen los factores que no son el sexo (ACC/AHA 2023: 3 o mas en la mujer para
    // recomendar, 2 para considerar; ESC 2024 lo mismo con el CHA2DS2-VA). Una mujer hipertensa
    // con 2 puntos salia "recomendada".
    assert(/considerar/.test(ch.compute({ sexo: true, hta: true }).rec), 'mujer con un solo factor además del sexo: considerar, no recomendar');
    assert(/recomendada/.test(ch.compute({ sexo: true, hta: true, dm: true }).rec), 'mujer con 3 puntos: recomendada');
    assert(/recomendada/.test(ch.compute({ hta: true, dm: true }).rec), 'varón con 2 puntos: recomendada');
  });

  test('General descenso de corticoides: equivalencias, filas de la tabla 4 y tramos', () => {
    const gc = generalCalcMod;
    assert(generalesApp.some(c => c.key === 'descensoCorticoides'), 'la calculadora debería estar entre las generales');
    // Tabla 1 de Beuschlein 2024: 5 prednisona = 4 metilprednisolona = 20 hidrocortisona = 0,5 dexametasona = 7,5 deflazacort.
    assertEqual(gc.prednisonaEquivalente('metilprednisolona', 32), 40);
    assertEqual(gc.prednisonaEquivalente('dexametasona', 4), 40);
    assertEqual(gc.prednisonaEquivalente('hidrocortisona', 20), 5);
    assertEqual(gc.prednisonaEquivalente('deflazacort', 30), 20);
    assertEqual(gc.prednisonaEquivalente('nada', 30), null);
    // Las filas se tocan en 40, 20 y 10: gana la más lenta.
    assertEqual(gc.filaDescensoGc(41).bajaMax, 10);
    assertEqual(gc.filaDescensoGc(40).bajaMax, 5, '40 mg va a la fila de 20 a 40');
    assertEqual(gc.filaDescensoGc(20).bajaMax, 2.5, '20 mg va a la fila de 10 a 20');
    assertEqual(gc.filaDescensoGc(10).bajaMax, 1, '10 mg va a la fila de 5 a 10');
    assertEqual(gc.filaDescensoGc(5).semMin, 4, 'en 5 mg, 1 mg cada 4 semanas');
    // Desde 60: 2-4 semanas (de 10 o de 5 en 5 hasta 40), 4 (hasta 20), 4-16 (hasta 10) y 5-20 (hasta 5).
    const t = gc.tramosDescensoGc(60);
    assertEqual(t.map(x => x.hasta), [40, 20, 10, 5]);
    assertEqual(t.reduce((s, x) => s + x.semMin, 0), 15);
    assertEqual(t.reduce((s, x) => s + x.semMax, 0), 44);
    // Un tramo fuera de la rejilla cuenta su último escalón entero: de 37 a 20 son 4 bajadas.
    assertEqual(gc.tramosDescensoGc(37)[0].escMin, 4);
    assertEqual(gc.tramosDescensoGc(5).length, 0);
  });

  test('General descenso de corticoides: las ramas de la guía', () => {
    const d = generalCalcMod.descensoCorticoides;
    const base = { farmaco: 'prednisona', duracion: 'larga', controlada: true, cortisol: null };
    assertEqual(d({ farmaco: 'prednisona', dosis: null, duracion: 'larga' }), null, 'sin dosis no calcula');
    assertEqual(d({ farmaco: '', dosis: 20, duracion: 'larga' }), null, 'sin fármaco no calcula');
    assertEqual(d({ farmaco: 'prednisona', dosis: 20, duracion: '' }), null, 'sin duración no calcula');
    assert(d({ ...base, dosis: 0 }).error, 'dosis 0 es un error');
    assert(d({ ...base, dosis: 5, cortisol: 80 }).error, 'un cortisol de 80 µg/dL es un error');
    // R 2.1: ciclo corto, se suspende sin descenso; R 2.10: con Cushing, no.
    assert(/suspender sin descenso/.test(d({ ...base, duracion: 'corta', dosis: 50 }).titulo));
    assert(!/suspender sin descenso/.test(d({ ...base, duracion: 'corta', dosis: 50, cushing: true }).titulo), 'con rasgos de Cushing no se suspende de golpe');
    // R 2.2: sin la enfermedad controlada no hay descenso endocrino.
    assert(/enfermedad de base/.test(d({ ...base, controlada: false, dosis: 30 }).titulo));
    // Tabla 4 en la dosis de la fila.
    assert(/Bajar 5 mg de prednisona cada semana/.test(d({ ...base, dosis: 30 }).titulo));
    assert(/Bajar 2,5 mg de prednisona cada 1 a 4 semanas/.test(d({ ...base, dosis: 15 }).titulo));
    assert(/4 mg de metilprednisolona/.test(d({ ...base, farmaco: 'metilprednisolona', dosis: 24 }).titulo), '30 de prednisona en metilprednisolona: escalón de 4 mg');
    assert(d({ ...base, farmaco: 'dexametasona', dosis: 4 }).pasos.some(p => /R 2\.5/.test(p)), 'la dexametasona se pasa a acción corta');
    // R 2.4: el cortisol no se interpreta con dosis suprafisiológica.
    const supra = d({ ...base, dosis: 20, cortisol: 12 });
    assert(!/recuperado/i.test(supra.titulo) && supra.pasos.some(p => /no se interpreta/.test(p)));
    // R 2.7: los tres tramos del cortisol en dosis fisiológica.
    assert(/recuperado/.test(d({ ...base, dosis: 5, cortisol: 12 }).titulo));
    assert(/repetir el cortisol/.test(d({ ...base, dosis: 5, cortisol: 10 }).titulo), '10 µg/dL justos no es recuperación');
    assert(/repetir el cortisol/.test(d({ ...base, dosis: 5, cortisol: 5 }).titulo));
    assert(/no suspender/.test(d({ ...base, dosis: 5, cortisol: 4.9 }).titulo));
    assert(/dos caminos|vigilancia/.test(d({ ...base, dosis: 5 }).titulo), 'sin cortisol, los dos caminos de R 2.6');
    assert(d({ ...base, farmaco: 'dexametasona', dosis: 0.5, cortisol: 12 }).pasos.some(p => /no se interpreta/.test(p)), 'con dexametasona el cortisol no vale');
    // Tabla 8: umbrales de 10 mg (estrés menor) y 50 mg (moderado o mayor).
    assert(/subir a 10 mg de prednisona/.test(d({ ...base, dosis: 7.5 }).estres[0]));
    assert(/no suele hacer falta subir/.test(d({ ...base, dosis: 10 }).estres[0]));
    assert(/no suele hacer falta subir/.test(d({ ...base, dosis: 50 }).estres[1]));
    assert(/equivalente a 20 mg de prednisona/.test(d({ ...base, farmaco: 'hidrocortisona', dosis: 80 }).estres[0]), 'con otro fármaco, el umbral se dice en equivalente');
    assert(/hidrocortisona 100 mg/.test(d({ ...base, dosis: 40 }).estres[1]));
    assert(/40 mg de hidrocortisona/.test(d({ ...base, farmaco: 'hidrocortisona', dosis: 20 }).estres[0]));
    // R 2.3: la abstinencia con dosis alta no es insuficiencia.
    assert(d({ ...base, dosis: 20, abstinencia: true }).pasos.some(p => /5 a 7,5 mg/.test(p)));
  });

  test('VPO: las escalas que VPO enlaza de otros temas siguen existiendo ahí', () => {
    // Se enlazan en vez de duplicarse. Si alguien renombra la key en el tema de origen, el
    // enlace queda muerto y no falla en voz alta: simplemente no abre nada.
    enlacesVpo.forEach(([topicId, key]) => {
      const topic = temasEnlazados[topicId];
      assert(topic, `el tema '${topicId}' no carga`);
      assert((topic.calculators || []).some(c => c.key === key),
        `'${topicId}' ya no tiene la calculadora '${key}' que VPO enlaza`);
    });
  });

  const vpoEngine = await import('./engine/vpo.js');

  // La seccion VPO es ocho modulos, no uno. Las dos pruebas que siguen son las unicas de todo
  // el archivo que leen el TEXTO de un archivo en vez de importarlo: lo que vigilan es como se
  // importan unos a otros, y eso no se puede observar desde los modulos ya cargados. Se trae
  // aqui, fuera de test(), porque el runner es sincrono.
  const MODULOS_VPO = ['vpo.js', 'vpo-estado.js', 'vpo-ficha.js', 'vpo-escalas.js',
    'vpo-listas.js', 'vpo-ruta.js', 'vpo-farmacos.js', 'vpo-estudios.js', 'vpo-nota.js'];
  const fuenteVpo = {};
  for (const f of MODULOS_VPO) {
    fuenteVpo[f] = await (await fetch('./engine/' + f + '?v=' + Date.now())).text();
  }
  const swFuente = await (await fetch('./sw.js?v=' + Date.now())).text();
  const bloqueSw = nombre => (swFuente.match(new RegExp('const ' + nombre + ' = \\[([\\s\\S]*?)\\];')) || [, ''])[1];
  const listaSw = nombre => [...bloqueSw(nombre).matchAll(/'([^']+)'/g)].map(m => m[1]);
  const SHELL_SW = listaSw('SHELL');
  const CONTENT_SW = listaSw('CONTENT');
  // El registro se importa aqui con otro nombre: la desestructuracion de `registry` vive mas
  // abajo en este mismo archivo y todavia no esta inicializada en este punto.
  const { registry: registroSw } = await import('./topics/registry.js');
  const hermanosDe = f => [...fuenteVpo[f].matchAll(/from '\.\/(vpo[^']*\.js)'/g)].map(m => m[1]);

  test('VPO: los modulos de la seccion estan todos en SHELL del service worker', () => {
    // El service worker precachea SHELL de forma atomica y CONTENT con tolerancia a fallos, asi
    // que un modulo del motor que cayera en CONTENT podria quedarse sin cachear y la seccion se
    // caeria al abrir la app sin red. Al partir vpo.js en ocho, olvidar uno es el fallo facil,
    // y no se nota hasta que alguien esta sin conexion.
    MODULOS_VPO.forEach(f => assert(SHELL_SW.includes(`./engine/${f}`),
      `'engine/${f}' no esta en SHELL de sw.js: offline, la seccion VPO se rompe`));
    // Y que la lista de arriba no se quede corta: cualquier hermano que alguien importe tiene
    // que estar en ella, o esta prueba dejaria de mirarlo.
    MODULOS_VPO.forEach(f => hermanosDe(f).forEach(h => assert(MODULOS_VPO.includes(h),
      `'${f}' importa '${h}', que no esta en la lista de modulos de VPO`)));
  });


  // La sección Pediatría son nueve módulos más su archivo de datos. Igual que con VPO, estas dos
  // pruebas leen el TEXTO de los archivos en vez de importarlos: lo que vigilan es cómo se
  // importan unos a otros, y eso no se observa desde los módulos ya cargados.
  const MODULOS_PEDIA = ['pediatria.js', 'pediatria-acceso.js', 'pediatria-estado.js',
    'pediatria-ficha.js', 'pediatria-dosis.js', 'pediatria-vista.js', 'pediatria-farmacos.js',
    'pediatria-enfermedades.js'];
  const fuentePedia = {};
  for (const f of MODULOS_PEDIA) {
    fuentePedia[f] = await (await fetch('./engine/' + f + '?v=' + Date.now())).text();
  }
  const hermanosPedia = f => [...fuentePedia[f].matchAll(/from '\.\/(pediatria[^']*\.js)'/g)].map(m => m[1]);
  const fuenteIndex = await (await fetch('./index.html?v=' + Date.now())).text();
  const fuenteApp = await (await fetch('./app.js?v=' + Date.now())).text();
  const fuenteAdmin = await (await fetch('./engine/admin.js?v=' + Date.now())).text();
  const pediaEstadoFuente = await (await fetch('./engine/pediatria-estado.js?v=' + Date.now())).text();

  /* ---------------- Tarjeta del enlace compartido (index.html) ---------------- */
  // El canal por el que llega un residente es el grupo de WhatsApp de su sede. Sin estas
  // etiquetas el enlace se pinta como una URL pelada. Y el fallo clasico no es olvidarlas, es
  // poner og:image relativa: el <head> se ve perfecto, la app funciona, y la previsualizacion
  // sale sin imagen en todos los clientes, que no resuelven rutas relativas.
  const ogCard = await new Promise(res => {
    const im = new Image();
    im.onload = () => res({ w: im.naturalWidth, h: im.naturalHeight });
    im.onerror = () => res(null);
    im.src = './icons/og-card-v2.png?v=' + Date.now();
  });

  test('enlace compartido: estan las etiquetas que leen WhatsApp, Telegram y X', () => {
    ['og:type', 'og:site_name', 'og:url', 'og:title', 'og:description', 'og:image'].forEach(p =>
      assert(new RegExp(`property="${p}"`).test(fuenteIndex), `falta <meta property="${p}"> en index.html`));
    assert(/name="twitter:card" content="summary_large_image"/.test(fuenteIndex),
      'sin summary_large_image la tarjeta sale en miniatura');
    assert(/rel="canonical" href="https:\/\/miosler\.com\/"/.test(fuenteIndex), 'falta el canonical');
  });

  test('enlace compartido: og:image es absoluta y mide lo que dice medir', () => {
    const src = (fuenteIndex.match(/property="og:image" content="([^"]+)"/) || [])[1];
    assert(src && /^https:\/\//.test(src),
      'og:image tiene que ser una URL absoluta: una ruta relativa la ignoran todos los clientes');
    assert(/og-card-v2\.png$/.test(src),
      'og:image tiene que apuntar al archivo que existe hoy; al cambiar la tarjeta cambia el nombre');
    assert(ogCard, 'icons/og-card-v2.png no se pudo cargar');
    const anchoDicho = Number((fuenteIndex.match(/property="og:image:width" content="(\d+)"/) || [])[1]);
    const altoDicho = Number((fuenteIndex.match(/property="og:image:height" content="(\d+)"/) || [])[1]);
    assertEqual(ogCard.w, anchoDicho, 'el ancho declarado en og:image:width no es el real');
    assertEqual(ogCard.h, altoDicho, 'el alto declarado en og:image:height no es el real');
    assert(Math.abs(ogCard.w / ogCard.h - 1.91) < 0.05,
      'la proporcion tiene que rondar 1.91:1 o WhatsApp recorta la tarjeta');
  });

  test('enlace compartido: la tarjeta NO se precachea', () => {
    // La pide el rastreador, nunca la app. En SHELL o CONTENT serian 105 KB bajados al telefono
    // de cada residente para algo que ese telefono no va a mostrar jamas. Se vigila cualquier
    // og-card, no solo la version de hoy: al cambiar la tarjeta cambia el nombre del archivo.
    [...SHELL_SW, ...CONTENT_SW].forEach(u => assert(!/og-card/.test(u),
      `${u} no debe precachearse: la tarjeta del enlace la pide el rastreador, no la app`));
  });

  test('Pediatría: los módulos de la sección están todos en SHELL del service worker', () => {
    // SHELL se precachea de forma atómica y CONTENT con tolerancia a fallos: un módulo del motor
    // que cayera en CONTENT podría quedarse sin cachear y la sección se caería al abrir la app
    // sin red. Con nueve archivos, olvidar uno es el fallo fácil, y no se nota hasta que alguien
    // está sin conexión.
    MODULOS_PEDIA.forEach(f => assert(SHELL_SW.includes(`./engine/${f}`),
      `'engine/${f}' no esta en SHELL de sw.js: offline, la seccion Pediatria se rompe`));
    ['./protocols/pediatria-farmacos.js', './engine/listas-marcables.js'].forEach(u => {
      assert(SHELL_SW.includes(u), `${u} no esta en SHELL de sw.js`);
      assert(!CONTENT_SW.includes(u), `${u} no puede estar en CONTENT`);
    });
    // Y que la lista de arriba no se quede corta: cualquier hermano que alguien importe tiene que
    // estar en ella, o esta prueba dejaria de mirarlo.
    MODULOS_PEDIA.forEach(f => hermanosPedia(f).forEach(h => assert(MODULOS_PEDIA.includes(h),
      `'${f}' importa '${h}', que no esta en la lista de modulos de Pediatria`)));
  });

  test('Pediatría: las dependencias entre módulos van en una sola dirección', () => {
    // La regla del area: ninguna pestana importa a otra. Lo que las dos necesitan (la ficha del
    // nino, la aritmetica, el pintado de una linea) vive en modulos que no importan a nadie del
    // area. Cualquier otra arista es un ciclo esperando a pasar, y en modulos ES un ciclo no
    // falla al cargar: falla mas tarde, con un undefined dificil de rastrear.
    const PERMITIDO = {
      'pediatria-dosis.js': [],
      'pediatria-estado.js': [],
      'pediatria-acceso.js': [],
      'pediatria-ficha.js': ['pediatria-dosis.js', 'pediatria-estado.js'],
      'pediatria-vista.js': ['pediatria-dosis.js', 'pediatria-ficha.js'],
      'pediatria-farmacos.js': ['pediatria-dosis.js', 'pediatria-estado.js', 'pediatria-ficha.js', 'pediatria-vista.js'],
      'pediatria-enfermedades.js': ['pediatria-dosis.js', 'pediatria-estado.js', 'pediatria-ficha.js', 'pediatria-vista.js'],
      'pediatria.js': MODULOS_PEDIA.filter(f => f !== 'pediatria.js')
    };
    MODULOS_PEDIA.forEach(f => hermanosPedia(f).forEach(h => assert(PERMITIDO[f].includes(h),
      `'${f}' importa '${h}', que no esta permitido`)));
    // Nadie importa al cascaron: es la puerta de entrada de la seccion, no una pieza mas.
    MODULOS_PEDIA.filter(f => f !== 'pediatria.js').forEach(f => assert(!hermanosPedia(f).includes('pediatria.js'),
      `'${f}' importa el cascaron engine/pediatria.js`));
    // Y las dos pestanas no se conocen entre si.
    assert(!hermanosPedia('pediatria-farmacos.js').includes('pediatria-enfermedades.js')
      && !hermanosPedia('pediatria-enfermedades.js').includes('pediatria-farmacos.js'),
      'las dos pestanas de Pediatria se importan entre si');
  });

  test('Pediatría: la sección está declarada en los cuatro sitios que hacen falta', () => {
    // Una seccion son cuatro declaraciones sueltas, y olvidar una falla de una forma distinta:
    // sin la seccion en index.html el montaje no encuentra donde pintar; sin SECTION_TITLES la
    // cabecera dice "MIOsler"; sin la rama de showSection el boton no hace nada; y sin la
    // etiqueta de admin.js la tabla de uso muestra el id en crudo.
    assert(/id="sec-pediatria"/.test(fuenteIndex), 'falta la seccion sec-pediatria en index.html');
    assert(/id="pedia-root"/.test(fuenteIndex), 'falta el contenedor pedia-root en index.html');
    assert(/data-sec="pediatria"[^>]*id="nav-pediatria"/.test(fuenteIndex),
      'falta el boton del nav, o su data-sec no cuadra con su id');
    assert(/id="nav-pediatria"[^>]*style="display:none;"/.test(fuenteIndex),
      'el boton de Pediatria no nace oculto: lo veria todo el mundo hasta que app.js lo apague');
    assert(/pediatria:\s*\['Pediatría'/.test(fuenteApp), 'falta la entrada en SECTION_TITLES');
    assert(/sec === 'pediatria'/.test(fuenteApp), 'falta la rama de montaje en showSection');
    assert(/pediatria: 'Pediatría'/.test(fuenteAdmin), 'falta la etiqueta en SECTION_LABELS de admin.js');
  });

  test('Pediatría: el buscador global solo ofrece la sección a quien la ve', () => {
    // Una entrada que navega a una seccion cuya pestana esta oculta es un callejon sin salida, y
    // es la unica forma en que esta puerta de entrada se convierte en un error visible.
    assert(/if \(esPediatra\(\)\) pediaSearchEntries\(\)/.test(fuenteApp),
      'las entradas de Pediatria entran en el indice del buscador sin comprobar quien es el usuario');
    // Y el indice deja de ser el mismo para todos, asi que un cambio de sesion tiene que
    // dejarlo sin valor. Ya no se reconstruye ahi: desde que se arma bajo demanda basta con
    // olvidarlo (la promesa guardada y el indice de study-view), y la primera busqueda de la
    // persona nueva lo vuelve a pedir. Lo que no puede pasar es que siga en pie el anterior.
    const reinicio = (fuenteApp.match(/function resetSectionsForNewSession[\s\S]*?\n}/) || [''])[0];
    assert(reinicio.includes('indicePromesa = null') && reinicio.includes('resetGlobalSearch()'),
      'al cambiar de sesion no se olvida el indice: en un dispositivo compartido seguiria el de la persona anterior');
  });

  test('Pediatría: sus dos claves se fusionan como escalares, que es lo correcto para las dos', () => {
    // La seccion guarda solo dos cosas, y en las dos gana el ultimo dispositivo a proposito:
    // 'rm:pedia:tab' es una cadena, y 'rm:pedia:paciente' es un objeto que describe a UN nino.
    // Fusionarlo campo a campo entre dispositivos daria un paciente que no existe, con el peso
    // de uno y la edad de otro, que es justo el dato con el que no se puede jugar aqui.
    assertEqual(strategyFor('rm:pedia:paciente'), 'scalar');
    assertEqual(strategyFor('rm:pedia:tab'), 'scalar');
    // Y no quedan claves de la seccion sin estrategia pensada: si alguien anade una que guarde
    // un mapa acumulativo (unos favoritos, por ejemplo), tiene que declararla en strategyFor o
    // marcar en el telefono borrara lo marcado en la computadora.
    const claves = [...pediaEstadoFuente.matchAll(/'(rm:pedia:[a-z-]+)'/g)].map(m => m[1]);
    assertEqual([...new Set(claves)].sort(), ['rm:pedia:paciente', 'rm:pedia:tab'],
      'aparecio una clave nueva de Pediatria: decide su estrategia de fusion antes de usarla');
  });

  /* ---------------- Camino a la meta (engine/admin-metas.js + engine/precios.js) ----------------
     El panel de dirección del Admin. Se prueba con cohortes inventadas porque es la única forma
     de saber si cuenta bien: los datos reales viven en Firestore y aquí no hay credenciales ni
     debe haberlas. Un panel de dirección que miente es peor que no tenerlo. */
  {
    const metasMod = await import('./engine/admin-metas.js');
    const { MODELO, calcularMetricas, puertas, coberturaTemario, esSuscriptor, metasHTML, resumenPorMoneda,
      usoDeFichas, PREGUNTAS_PARA_FICHAS } = metasMod;
    const preciosMod = await import('./engine/precios.js');
    const { ANCLA, TIPOS, MONEDAS, PAIS_MONEDA, normalizaPais, monedaDe, paisReconocido,
      precioDe, precioAtractivo, catalogoPrecios } = preciosMod;
    const fuenteOsler = await (await fetch('./Osler.md?v=' + Date.now())).text();
    const { temarioBlocks: bloquesTemario } = await import('./topics/temario-index.js');
    const fotosMod = await import('./engine/admin-fotos.js');
    const UN_DIA = 86400000;
    const AHORA = Date.UTC(2026, 10, 9);
    const hace = d => AHORA - d * UN_DIA;

    const cohorte = [
      // Recién registrada, activa hoy y enganchada.
      { createdAt: hace(2), updatedAt: hace(0.5), 'rm:quiz-progress': { a: { correct: 40, incorrect: 20 } },
        'rm:profile-referral': 'Un companero', 'rm:profile-country': 'Mexico', 'rm:profile-hospital': 'IMSS La Raza' },
      // Veterana que sigue viva: cohorte madura y retenida.
      { createdAt: hace(60), updatedAt: hace(3), 'rm:quiz-progress': { a: { correct: 5, incorrect: 0 } },
        'rm:profile-referral': 'Un companero', 'rm:profile-country': 'mexico ', 'rm:profile-hospital': 'imss la raza ' },
      // Veterana que se fue: cohorte madura, ni retenida ni activa. Sin país declarado.
      { createdAt: hace(90), updatedAt: hace(45), 'rm:quiz-progress': {} },
      // Timestamp de Firestore más latido de la analítica opcional: manda la señal más reciente,
      // o esta usuaria contaría como ida llevando 5 días de uso. Es la única que paga.
      { createdAt: { toMillis: () => hace(40) }, updatedAt: { toMillis: () => hace(30) },
        'rm:usage-stats': { lastActive: hace(5) }, 'rm:suscripcion': 'activa',
        'rm:profile-country': 'México.', 'rm:quiz-progress': { b: { correct: 50 } } },
      // Se registró y no abrió nada: ni activa ni activada, y tampoco dijo de dónde es.
      { createdAt: hace(1) }
    ];
    const m = calcularMetricas(cohorte, AHORA);

    test('metas: el embudo cuenta a cada residente en el peldaño que le toca', () => {
      assertEqual(m.total, 5, 'total');
      assertEqual(m.nuevos7, 2, 'registros de la semana');
      assertEqual(m.nuevos30, 2, 'registros del mes');
      assertEqual(m.activos7, 3, 'activos de la semana');
      assertEqual(m.activos30, 3, 'activos del mes');
      assertEqual(m.activados, 3, 'activados (una pregunta o más)');
      assertEqual(m.enganchados, 2, 'enganchados (' + MODELO.umbralEnganche + ' preguntas o más)');
      assertEqual(m.preguntasTotales, 115, 'preguntas del grupo');
      assertEqual(m.suscriptores, 1, 'suscriptores');
    });

    test('metas: la retención solo se pregunta a quien tuvo tiempo de irse', () => {
      // Tres cuentas pasan de 30 días; dos siguen vivas. Meter en el divisor a las dos cuentas
      // nuevas inflaría la cifra justo cuando más gente se registra, que es cuando más engañaría.
      assertEqual(m.cohorteMadura, 3, 'cohorte madura');
      assertEqual(m.retenidos, 2, 'retenidos');
      assertEqual(m.retencion, 67, 'retención %');
      assertEqual(m.habito, 100, 'hábito % (semana sobre mes)');
      assertEqual(m.pctActivados, 60, 'activación %');
      assertEqual(m.pctEnganchados, 40, 'enganchados %');
    });

    test('metas: el ingreso se suma con el precio de la moneda de cada quien', () => {
      // La suscriptora es de México, así que el ingreso es el precio publicado de casa y no un
      // promedio mundial. Multiplicar suscriptores por "el precio" es justo el error que esconde
      // de dónde sale el dinero cuando cada moneda redondea distinto.
      assertEqual(m.mrr, ANCLA.mensual, 'ingreso mensual');
      assertEqual(m.arpuReal, ANCLA.mensual, 'ingreso por suscriptor');
      // Tres mexicanas a 199 y dos sin país a precio en dólares: el promedio queda por debajo del
      // ancla, y de ese promedio sale cuántas suscripciones hacen falta.
      const usd = precioDe('Narnia').mensualMXN;
      assertEqual(m.arpuHipotetico, Math.round((ANCLA.mensual * 3 + usd * 2) / 5), 'ingreso medio esperado');
      assertEqual(m.suscriptoresParaMeta, Math.ceil(MODELO.metaIngresoMensual / m.arpuHipotetico),
        'suscripciones que hacen falta para la meta');
      // Dos enganchados mexicanos al 25%: (199 + 199) / 4 = 99.5, que redondea a 100.
      assertEqual(m.ingresoProyectado, 100, 'ingreso proyectado');
      // Dos cuentas no dijeron de dónde son: se les cobra en la moneda por defecto, pero se
      // cuentan aparte para que aparezcan en el panel.
      assertEqual(m.sinPais, 2, 'sin país reconocible');
    });

    test('metas: alcance y canal se normalizan antes de contar', () => {
      // 'IMSS La Raza' y 'imss la raza ' son el mismo hospital escrito por dos residentes, y
      // 'Mexico', 'mexico ' y 'México.' son el mismo país: contarlos aparte inventaría mercados.
      assertEqual(m.hospitales, 1, 'hospitales distintos');
      assertEqual(m.paises, 1, 'países distintos');
      assertEqual(m.canales, { 'Un companero': 2 }, 'canales');
    });

    test('metas: sin usuarios no se inventa ningún porcentaje', () => {
      // Dividir entre cero y pintar 0% diría que la activación es mala cuando lo que pasa es que
      // no hay dato. El panel tiene que decir que no sabe.
      const v = calcularMetricas([], AHORA);
      assertEqual(v.total, 0);
      assertEqual(v.pctActivados, null, 'activación');
      assertEqual(v.habito, null, 'hábito');
      assertEqual(v.retencion, null, 'retención');
      assertEqual(v.mrr, 0, 'ingreso');
      assertEqual(v.arpuHipotetico, 0, 'ingreso medio');
      assertEqual(v.suscriptoresParaMeta, null, 'suscripciones para la meta');
    });

    test('metas: una suscripción solo cuenta si está activa', () => {
      // Una prueba gratuita no es dinero, y el campo puede llegar en las dos formas que tomará
      // el día que exista el cobro.
      assert(esSuscriptor({ 'rm:suscripcion': 'activa' }), 'cadena activa');
      assert(esSuscriptor({ 'rm:suscripcion': { estado: 'activa' } }), 'objeto activo');
      assert(!esSuscriptor({ 'rm:suscripcion': { estado: 'prueba' } }), 'una prueba no paga');
      assert(!esSuscriptor({ 'rm:suscripcion': 'cancelada' }), 'cancelada');
      assert(!esSuscriptor({}), 'sin campo');
    });

    test('metas: el mapa de ingreso pone a cada residente en una sola moneda', () => {
      const filas = resumenPorMoneda(cohorte, AHORA);
      const mx = filas.find(f => f.moneda === 'MXN');
      assertEqual(mx.registrados, 3, 'registrados en pesos');
      assertEqual(mx.activos30, 3, 'activos en pesos');
      assertEqual(mx.enganchados, 2, 'enganchados en pesos');
      assertEqual(mx.proyectado, 100, 'ingreso proyectado en pesos');
      assertEqual(mx.paises, 1, 'países distintos que pagan en pesos');
      assertEqual(mx.mensual, ANCLA.mensual, 'el precio de la fila');
      const usd = filas.find(f => f.moneda === 'USD');
      assertEqual(usd.registrados, 2, 'los que no declararon país');
      assertEqual(usd.sinPais, 2, 'y se cuentan como país no reconocido');
      assertEqual(filas.reduce((n, f) => n + f.registrados, 0), cohorte.length,
        'alguien se contó dos veces o se perdió entre monedas');
      // Solo aparecen las monedas que alguien usa.
      assertEqual(resumenPorMoneda([{ createdAt: AHORA, 'rm:profile-country': 'Chile' }], AHORA).map(f => f.moneda),
        ['CLP'], 'se pintan monedas que nadie usa');
    });

    test('metas: la escalera marca una sola puerta como la actual', () => {
      const lista = puertas({ total: 200, pctActivados: 80, habito: 10, retencion: 90, mrr: 0, suscriptoresParaMeta: 300 }, 100);
      assertEqual(lista.map(p => p.estado),
        ['abierta', 'abierta', 'actual', 'abierta', 'abierta', 'pendiente'],
        'una puerta cumplida se pinta abierta aunque la anterior no lo esté, pero la actual es la primera cerrada');
      assertEqual(lista.filter(p => p.estado === 'actual').length, 1, 'puertas actuales');
      assertEqual(lista.map(p => p.n), [1, 2, 3, 4, 5, 6], 'numeración');
      // La última puerta se mide en dinero, no en cabezas.
      assertEqual(lista[5].objetivo, MODELO.metaIngresoMensual, 'la puerta de cobro se mide en MXN al mes');
      // El avance no pasa de 100 aunque la cifra doble la meta: la barra no se sale.
      assertEqual(puertas({ total: 600, pctActivados: 0, habito: 0, retencion: 0, mrr: 0, suscriptoresParaMeta: null })[0].avance, 100);
    });

    test('metas: la cobertura del temario lee las dos formas de bloque', () => {
      // Un bloque puede traer `groups` o `clusters` sueltos, y un ítem puede ser una cadena.
      const arbol = [
        { groups: [{ clusters: [{ items: [{ label: 'a', topicId: 'x' }, { label: 'b', topicId: null }] }] }] },
        { clusters: [{ items: ['item sin tema', { label: 'c', topicId: 'y' }] }] }
      ];
      assertEqual(coberturaTemario(arbol), { totales: 4, construidos: 2, pct: 50 });
      assertEqual(coberturaTemario([]), { totales: 0, construidos: 0, pct: 0 }, 'sin bloques');
    });

    test('metas: la cobertura no cuenta dos veces un bloque de acceso rápido', () => {
      // El bloque "R1" es un atajo a ítems que ya están en su bloque de siempre. Contarlo le
      // sumaba al panel 86 construidos de más: 243/404 = 60% y la puerta de Producto abierta, con
      // 157/318 = 49% construido de verdad.
      const arbol = [
        { quickAccess: true, groups: [{ clusters: [{ items: [{ label: 'a', topicId: 'x' }] }] }] },
        { clusters: [{ items: [{ label: 'a', topicId: 'x' }, { label: 'b', topicId: null }] }] }
      ];
      assertEqual(coberturaTemario(arbol), { totales: 2, construidos: 1, pct: 50 });
    });

    test('metas: el panel cuenta el mismo temario que la puerta de acceso', () => {
      // Contado a mano, ítem por ítem, sin bloques de acceso rápido.
      const clustersOf = b => (b.groups ? b.groups.flatMap(g => g.clusters) : b.clusters) || [];
      const items = bs => bs.flatMap(b => clustersOf(b)).flatMap(c => c.items || []);
      const propios = items(bloquesTemario.filter(b => !b.quickAccess));
      const construidos = propios.filter(it => it && typeof it === 'object' && it.topicId).length;
      const c = coberturaTemario(bloquesTemario);
      assertEqual(c.totales, propios.length, 'ítems del temario');
      assertEqual(c.construidos, construidos, 'ítems con tema construido');
      // El temario real ya no trae bloque de acceso rápido (el "R1" se quitó el 10 dic 2026), así
      // que el doble conteo se vigila con uno de ejemplo: si vuelve un atajo, no debe sumar.
      const conAtajo = [{ quickAccess: true, clusters: clustersOf(bloquesTemario[0]) }].concat(bloquesTemario);
      assertEqual(coberturaTemario(conAtajo).totales, c.totales, 'un atajo no suma ítems');
    });

    test('metas: el panel se pinta sin huecos ni NaN', () => {
      // La lección de los select que pintaban "undefined": compute() correcto no garantiza que
      // el pintado lo esté. Aquí se mira el HTML, que es lo que ve el autor.
      const html = metasHTML(cohorte, coberturaTemario([{ clusters: [{ items: [{ topicId: 'x' }, 'y'] }] }]), AHORA);
      assert(!/undefined|NaN/.test(html), 'el panel pinta undefined o NaN');
      assert(html.includes('Estudiaron esta semana'), 'falta la estrella polar');
      assert(html.includes('Suscriptores'), 'falta la fila de suscriptores');
      assert(html.includes('Proy./mes') && html.includes('Peso mexicano'), 'falta la lista de precios del mundo');
      MODELO.horizontes.forEach(h => assert(html.includes(h.nombre), 'falta el horizonte ' + h.nombre));
      assert(/meta-puerta--actual/.test(html), 'ninguna puerta queda marcada como la actual');
      assertEqual((html.match(/class="meta-puerta meta-puerta--/g) || []).length, 6, 'puertas pintadas');
    });

    /* Uso de las fichas (usoDeFichas, admin-metas.js). Las fichas de un tema se desbloquean al
       contestar su banco entero, y antes de decidir si esa regla cambia hace falta saber a cuantos
       alcanza. Se prueba con documentos inventados, y una prueba ata la cuenta del panel a
       `isQuizCompleted`, la regla real de la app: son dos formas de contar lo mismo y no deben
       separarse. */
    const claves = n => Object.fromEntries(Array.from({ length: n }, (_, i) => ['id' + i, { box: 2 }]));

    test('fichas: usoDeFichas cuenta el documento de un residente', () => {
      const bancos = { a: 12, b: 40, chico: 4, vacio: 0 };
      assertEqual(usoDeFichas({ 'rm:quiz-srs:a': claves(12) }, bancos), { desbloqueo: true, conDiez: true, califico: false }, 'banco entero');
      assertEqual(usoDeFichas({ 'rm:quiz-srs:a': claves(PREGUNTAS_PARA_FICHAS) }, bancos), { desbloqueo: false, conDiez: true, califico: false }, 'diez de doce');
      assertEqual(usoDeFichas({ 'rm:quiz-srs:b': claves(PREGUNTAS_PARA_FICHAS - 1) }, bancos), { desbloqueo: false, conDiez: false, califico: false }, 'nueve de cuarenta');
      // Un banco mas chico que el umbral se desbloquea entero, y eso tambien es "diez" para la regla alternativa.
      assertEqual(usoDeFichas({ 'rm:quiz-srs:chico': claves(4) }, bancos), { desbloqueo: true, conDiez: true, califico: false }, 'banco de cuatro');
      assertEqual(usoDeFichas({ 'flashcard-progress:b': { 0: { box: 1, next: 0 } } }, bancos).califico, true, 'una ficha calificada');
      // Cero claves no son "banco completo" en un tema sin banco: no hay candado que abrir.
      assertEqual(usoDeFichas({ 'rm:quiz-srs:vacio': {} }, bancos), { desbloqueo: false, conDiez: false, califico: false }, 'tema sin banco');
      // Documentos torcidos o ausentes no revientan el panel ni inventan nada.
      const nada = { desbloqueo: false, conDiez: false, califico: false };
      assertEqual(usoDeFichas({ 'rm:quiz-srs:a': 'x', 'flashcard-progress:a': {}, 'flashcard-progress:b': null }, bancos), nada, 'basura');
      assertEqual([usoDeFichas(null, bancos), usoDeFichas({}, null), usoDeFichas(undefined, undefined)], [nada, nada, nada], 'sin documento o sin bancos');
    });

    test('fichas: la cuenta del panel coincide con la regla del candado de la app', () => {
      // El panel cuenta claves guardadas contra el tamano del banco, sin cargarlo; la app pregunta
      // `isQuizCompleted` con el banco delante. Si se separan, el panel diria cuantos desbloquearon
      // algo que la app no considera desbloqueado.
      const TF = 'rm-test-fichas';
      const doc = () => ({ ['rm:quiz-srs:' + TF]: loadQuizSRS(TF) });
      try {
        syncSet('rm:quiz-srs:' + TF, {});
        QZ.slice(0, -1).forEach(q => updateQuizSRS(TF, q, true));          // todas menos una
        assertEqual(isQuizCompleted(TF, QZ), false, 'la app: falta una');
        assertEqual(usoDeFichas(doc(), { [TF]: QZ.length }).desbloqueo, false, 'el panel: falta una');
        updateQuizSRS(TF, QZ[QZ.length - 1], false);                       // una FALLADA tambien cuenta
        assertEqual(isQuizCompleted(TF, QZ), true, 'la app: completo');
        assertEqual(usoDeFichas(doc(), { [TF]: QZ.length }).desbloqueo, true, 'el panel: completo');
      } finally {
        localStorage.removeItem('rm:quiz-srs:' + TF);
      }
    });

    test('fichas: el panel suma por residente, y sin bancos no inventa nada', () => {
      const grupo = [
        { 'rm:quiz-srs:a': claves(12), 'flashcard-progress:a': { 0: { box: 2, next: 0 } } }, // desbloqueo, diez, ficha
        { 'rm:quiz-srs:a': claves(10) },                                                       // diez
        { 'rm:quiz-srs:a': claves(3) },                                                        // ninguna
        {}
      ];
      const r = calcularMetricas(grupo, AHORA, { a: 12 });
      assertEqual(r.fichas, { conDiez: 2, desbloquearon: 1, conFichas: 1 });
      assertEqual(r.total, 4, 'lo que ya medía no se movió');
      assertEqual(calcularMetricas(grupo, AHORA).fichas, null, 'sin bancos no hay cuenta, no un cero');
      assertEqual(calcularMetricas([], AHORA, { a: 12 }).fichas, { conDiez: 0, desbloquearon: 0, conFichas: 0 }, 'sin residentes');
    });

    test('fichas: el embudo pinta las tres filas con su nota, y sin bancos no pinta ninguna', () => {
      const cob = { construidos: 1, totales: 2, pct: 50 };
      const con = metasHTML(cohorte, cob, AHORA, null, { a: 12 });
      ['Desbloquearon fichas', 'Calificaron fichas', `Con ${PREGUNTAS_PARA_FICHAS} preguntas de un tema`, 'puede sobrar un poco']
        .forEach(t => assert(con.includes(t), 'falta "' + t + '"'));
      assert(!/undefined|NaN/.test(con), 'el panel con fichas pinta undefined o NaN');
      const sin = metasHTML(cohorte, cob, AHORA);
      assert(!sin.includes('Desbloquearon fichas') && !sin.includes('puede sobrar un poco'), 'sin bancos se pintan filas que no se pueden contar');
    });

    test('metas: los módulos están en SHELL y el Admin los monta sin perder nada de lo que ya había', () => {
      ['./engine/admin-metas.js', './engine/admin-fotos.js', './engine/precios.js'].forEach(u => assert(SHELL_SW.includes(u),
        u + ' no esta en SHELL de sw.js: sin red, el Admin se cae al importarlo'));
      assert(/metasHTML\(users, cobertura, Date\.now\(\), fotos, bancos\)/.test(fuenteAdmin),
        'el Admin no monta el panel de metas, o no le pasa la serie semanal y los bancos');
      assert(/bancos\[e\.id\] = e\.preguntas/.test(fuenteAdmin),
        'el Admin tiene que sacar el tamano de cada banco del registro (`preguntas`), sin cargar ningun tema');
      // El panel se añadió ENCIMA de lo que había. Estas cuatro secciones son las originales y
      // ninguna se sacrifica por la nueva.
      ['Reportes de notas', 'Estadísticas del grupo', 'Uso de la plataforma', 'Usuarios registrados']
        .forEach(h => assert(fuenteAdmin.includes(h), 'desaparecio la seccion "' + h + '" del Admin'));
    });

    /* La foto semanal (engine/admin-fotos.js). El panel enseñaba solo el día de hoy, y la bitácora
       de Osler.md tiene decisiones que se revierten "si a los dos meses no sube X". Esto es la
       serie que permite contestarlo, así que lo que se vigila es que no pierda una semana, que no
       invente un cambio y que diga lo mismo que las puertas. */
    {
      const { FOTOS_KEY, SEMANAS_A_LA_VISTA, semanaDe, fotoDe, fotosValidas, anotarFoto,
        lecturaDeFoto, tendenciaHTML, registrarFotoSemanal } = fotosMod;
      // Las semanas van en hora LOCAL, así que estos instantes se construyen en hora local.
      const MIE_18 = new Date(2026, 10, 18, 12).getTime();   // miércoles; su semana empieza el lunes 16
      const cob = { construidos: 157, totales: 318, pct: 49 };
      // Una foto de juguete: cada prueba dice solo los campos que le importan.
      const foto = (t, extra = {}) => ({ t, total: 100, activados: 50, activos7: 20, activos30: 40,
        enganchados: 10, madura: 60, retenidos: 24, suscriptores: 0, mrr: 0, preguntas: 900,
        construidos: 157, items: 318, ...extra });

      test('fotos: la semana se nombra por su lunes, en hora local', () => {
        assertEqual(semanaDe(MIE_18), '2026-11-16');
        assertEqual(semanaDe(new Date(2026, 10, 16, 0, 5).getTime()), '2026-11-16', 'el lunes a las 00:05 ya es su semana');
        assertEqual(semanaDe(new Date(2026, 10, 22, 23, 55).getTime()), '2026-11-16', 'el domingo a las 23:55 sigue en ella');
        assertEqual(semanaDe(new Date(2026, 10, 23, 0, 5).getTime()), '2026-11-23');
      });

      test('fotos: la foto dice lo mismo que las puertas del panel', () => {
        // La tabla deriva sus porcentajes de la foto; las puertas los leen de calcularMetricas.
        // Si las dos fórmulas se separan, el mismo panel enseña dos cifras del mismo hábito.
        const f = fotoDe(m, cob, AHORA);
        const l = lecturaDeFoto(f);
        assertEqual(f.t, AHORA);
        assertEqual(l.registrados, m.total, 'registrados');
        assertEqual(l.activacion, m.pctActivados, 'activación');
        assertEqual(l.activos7, m.activos7, 'activos de la semana');
        assertEqual(l.habito, m.habito, 'hábito');
        assertEqual(l.retencion, m.retencion, 'retención');
        assertEqual(l.enganchados, m.enganchados, 'enganchados');
        assertEqual(l.temario, cob.pct, 'temario');
        // Sin nadie registrado no hay porcentaje, y eso no es un cero.
        const vacia = lecturaDeFoto(fotoDe(calcularMetricas([], AHORA), cob, AHORA));
        assertEqual([vacia.activacion, vacia.habito, vacia.retencion], [null, null, null]);
      });

      test('fotos: en la foto no viaja nada de ningún residente', () => {
        // Lo que se guarda son sumas. Si un día entra aquí un correo, un nombre o un uid, deja de
        // ser cierto lo que la propia tabla dice en pantalla.
        const f = fotoDe(m, cob, AHORA);
        Object.keys(f).forEach(k => assert(typeof f[k] === 'number' && Number.isFinite(f[k]), 'el campo ' + k + ' no es un número'));
      });

      test('fotos: de cada semana queda la última vista, y sin cambios no se escribe', () => {
        const primera = anotarFoto({}, undefined, foto(1000), '2026-11-16');
        assertEqual(primera.cambio, true, 'la primera foto se escribe');
        assertEqual(Object.keys(primera.fotos), ['2026-11-16']);
        // Las mismas cifras un rato después: se conserva la foto que había, con su hora.
        const igual = anotarFoto(primera.fotos, undefined, foto(5000), '2026-11-16');
        assertEqual(igual.cambio, false, 'abrir el panel otra vez no es otra escritura');
        assertEqual(igual.fotos['2026-11-16'].t, 1000);
        // Una cifra distinta: la semana se queda con la vista nueva.
        const otra = anotarFoto(primera.fotos, undefined, foto(9000, { total: 104 }), '2026-11-16');
        assertEqual(otra.cambio, true);
        assertEqual([otra.fotos['2026-11-16'].total, otra.fotos['2026-11-16'].t], [104, 9000]);
        // La semana siguiente no toca la anterior.
        const dos = anotarFoto(otra.fotos, undefined, foto(20000, { total: 110 }), '2026-11-23');
        assertEqual(Object.keys(dos.fotos), ['2026-11-16', '2026-11-23']);
        assertEqual(dos.fotos['2026-11-16'].total, 104);
      });

      test('fotos: un dispositivo atrasado no pisa la semana que guardó el otro', () => {
        // La trampa: la computadora guardó la semana del 9 y el teléfono, con su copia local
        // atrasada, abre el panel el 16. Si escribiera solo lo suyo, la del 9 se perdería.
        assertEqual(strategyFor(FOTOS_KEY), 'mapa-reciente');
        const nube = { '2026-11-02': foto(100), '2026-11-09': foto(200, { total: 90 }) };
        const local = { '2026-11-02': foto(100) };
        const r = anotarFoto(local, nube, foto(300, { total: 104 }), '2026-11-16');
        assertEqual(Object.keys(r.fotos), ['2026-11-02', '2026-11-09', '2026-11-16']);
        assertEqual(r.fotos['2026-11-09'].total, 90, 'la semana que solo estaba en la nube sobrevive');
        assertEqual(r.cambio, true);
        // La misma semana en los dos lados: gana la foto más reciente, venga de donde venga.
        const nueva = { '2026-11-09': foto(500, { total: 95 }) }, vieja = { '2026-11-09': foto(200, { total: 90 }) };
        assertEqual(mergeValue(FOTOS_KEY, nueva, vieja)['2026-11-09'].total, 95, 'la reciente es la local');
        assertEqual(mergeValue(FOTOS_KEY, vieja, nueva)['2026-11-09'].total, 95, 'la reciente es la de la nube');
        // Y la fusión no convierte cada foto en un `true`, que es lo que haría 'bool-map'.
        assertEqual(typeof mergeValue(FOTOS_KEY, nueva, nube)['2026-11-02'], 'object');
      });

      test('fotos: lo que no es una foto no llega a la tabla', () => {
        const sucio = { '2026-11-16': foto(1), 'no-es-fecha': foto(2), '2026-02-31': foto(3),
          '2026-11-09': { t: 4, total: 'muchos' }, '2026-11-02': true, '2026-10-26': null };
        assertEqual(Object.keys(fotosValidas(sucio)), ['2026-11-16']);
        assertEqual([fotosValidas(null), fotosValidas('x'), fotosValidas([foto(1)])], [{}, {}, {}]);
      });

      test('fotos: la primera foto lo dice, y no inventa una comparación', () => {
        const html = tendenciaHTML({ '2026-11-16': foto(MIE_18) }, MIE_18);
        assert(html.includes('primera foto de la serie'), 'no avisa de que es la primera');
        assert(html.includes('en curso'), 'no marca la semana en curso');
        assert(!html.includes('foto-delta'), 'pinta un cambio sin tener contra qué comparar');
        assert(!/undefined|NaN|null/.test(html), 'la tabla pinta undefined, NaN o null');
      });

      test('fotos: la tabla enseña el cambio, la semana sin foto y el plazo de la bitácora', () => {
        const serie = {
          '2026-09-21': foto(1, { total: 80, activos7: 10 }),    // ocho semanas antes del lunes 16
          '2026-11-02': foto(2, { total: 96, activos7: 12 }),
          // la semana del 9 de noviembre no tiene foto
          '2026-11-16': foto(3, { total: 104, activos7: 20 })
        };
        const html = tendenciaHTML(serie, MIE_18);
        assertEqual((html.match(/<tr><td>/g) || []).length, 3, 'una fila por foto');
        assert(html.includes('104 <span class="foto-delta">+8</span>'), 'no pinta el cambio de registrados frente a la foto anterior');
        // Hábito: 20 de 40 contra 12 de 40. En puntos, no en porcentaje del porcentaje.
        assert(html.includes('50% <span class="foto-delta">+20 pts</span>'), 'el cambio de un porcentaje va en puntos');
        // Activación: 50 de 104 contra 50 de 96. Más registrados sin más activados la baja.
        assert(html.includes('48% <span class="foto-delta">−4 pts</span>'), 'una caída se escribe con su signo');
        assert(html.includes('40% <span class="foto-delta">=</span>'), 'lo que no cambió se dice, no se deja en blanco');
        assert(/class="foto-hueco"><td[^>]*>Sin foto: 1 semana /.test(html), 'no avisa de la semana en que no hubo foto');
        assert(html.includes('Sin foto: 5 semanas '), 'no avisa del salto largo');
        assert(html.includes('En 8 semanas'), 'la comparación de cabecera no usa el plazo de dos meses');
        assert(html.includes('registrados de 80 a 104') && html.includes('hábito de 25% a 50%'),
          'la comparación de cabecera no dice de cuánto a cuánto');
        assert(!/undefined|NaN|null/.test(html), 'la tabla pinta undefined, NaN o null');
      });

      test('fotos: una semana del futuro no manda en la tabla, y se ve un trimestre', () => {
        // Reloj mal puesto en otro dispositivo: esa foto sería la primera fila y la referencia de
        // todos los cambios.
        const conFuturo = { '2026-11-16': foto(1), '2026-11-09': foto(2, { total: 90 }), '2027-01-04': foto(3, { total: 7777 }) };
        const html = tendenciaHTML(conFuturo, MIE_18);
        assert(!html.includes('7777'), 'pinta una semana que no ha llegado');
        assert(html.includes('En una semana'), 'dos fotos seguidas son una semana');
        const larga = {};
        for (let i = 0; i < 20; i++) larga[semanaDe(new Date(2026, 10, 18 - 7 * i, 12).getTime())] = foto(i + 1, { total: 200 - i });
        const tabla = tendenciaHTML(larga, MIE_18);
        assertEqual(Object.keys(larga).length, 20, 'la serie de prueba tiene veinte semanas');
        assertEqual((tabla.match(/<tr><td>/g) || []).length, SEMANAS_A_LA_VISTA, 'filas a la vista');
        assert(!tabla.includes('foto-hueco'), 'una serie sin saltos no tiene filas de hueco');
      });

      test('fotos: registrar une con la nube, guarda con syncSet y devuelve lo guardado', () => {
        try {
          syncSet(FOTOS_KEY, {});
          const nube = { '2026-11-09': foto(200, { total: 90 }) };
          const serie = registrarFotoSemanal(m, cob, nube, MIE_18);
          assertEqual(Object.keys(serie), ['2026-11-09', '2026-11-16']);
          assertEqual(serie['2026-11-16'].total, m.total);
          assertEqual(syncGet(FOTOS_KEY, null), serie, 'lo guardado no es lo devuelto');
          // Sin copia de la nube (documento sin el campo) tampoco se pierde lo local.
          assertEqual(Object.keys(registrarFotoSemanal(m, cob, undefined, MIE_18)), ['2026-11-09', '2026-11-16']);
        } finally {
          syncSet(FOTOS_KEY, {});
          localStorage.removeItem(FOTOS_KEY);
        }
      });

      /* Las cifras de fichas (usoDeFichas) se anadieron DESPUES de las primeras fotos. La trampa que
         esto vigila: si fueran obligatorias, `esFoto` descartaria las fotos viejas y la serie
         entera se iria en silencio, sin un error ni una fila menos que lo delatara. */
      const fotoF = (t, extra = {}) => foto(t, { conDiez: 32, desbloquearon: 11, conFichas: 7, ...extra });

      test('fotos: las cifras de fichas son opcionales, y una serie vieja no se pierde', () => {
        const mezcla = { '2026-11-09': foto(1), '2026-11-16': fotoF(2) };
        assertEqual(Object.keys(fotosValidas(mezcla)), ['2026-11-09', '2026-11-16'], 'la foto sin fichas se descarto');
        // Un opcional torcido se quita de la foto, y la foto se queda.
        const torcida = fotosValidas({ '2026-11-16': fotoF(3, { conDiez: 'muchos', conFichas: null }) })['2026-11-16'];
        assert(torcida, 'una cifra de fichas torcida tiro la foto entera');
        assertEqual([torcida.conDiez, torcida.conFichas, torcida.desbloquearon], [undefined, undefined, 11]);
      });

      test('fotos: fotoDe lleva las cifras de fichas solo si el panel pudo contarlas', () => {
        const con = fotoDe({ ...m, fichas: { conDiez: 32, desbloquearon: 11, conFichas: 7 } }, cob, AHORA);
        assertEqual([con.conDiez, con.desbloquearon, con.conFichas], [32, 11, 7]);
        const sin = fotoDe(m, cob, AHORA); // `m` sale de calcularMetricas sin bancos: fichas es null
        assert(!('conDiez' in sin) && !('desbloquearon' in sin) && !('conFichas' in sin), 'una foto sin bancos trae un cero inventado');
      });

      test('fotos: una semana guardada sin fichas se rehace con ellas, y sin cambios no se escribe', () => {
        const vieja = anotarFoto({}, undefined, foto(1000), '2026-11-16').fotos; // la version anterior del panel
        const nueva = anotarFoto(vieja, undefined, fotoF(5000), '2026-11-16');
        assertEqual(nueva.cambio, true, 'la semana vieja no se completo con las fichas');
        assertEqual(nueva.fotos['2026-11-16'].conFichas, 7);
        // Mismas cifras con fichas: no se vuelve a escribir y se conserva la hora.
        const igual = anotarFoto(nueva.fotos, undefined, fotoF(9000), '2026-11-16');
        assertEqual([igual.cambio, igual.fotos['2026-11-16'].t], [false, 5000]);
        // Una cifra de fichas distinta SI cambia la foto.
        const otra = anotarFoto(nueva.fotos, undefined, fotoF(9000, { desbloquearon: 12 }), '2026-11-16');
        assertEqual([otra.cambio, otra.fotos['2026-11-16'].desbloquearon], [true, 12]);
        // Una foto tomada sin los bancos no borra las cifras que la semana ya tenia, ni cuando cambia otra.
        const sinBancos = anotarFoto(nueva.fotos, undefined, foto(9500, { total: 130 }), '2026-11-16');
        assertEqual([sinBancos.fotos['2026-11-16'].total, sinBancos.fotos['2026-11-16'].conFichas], [130, 7]);
        assertEqual(anotarFoto(nueva.fotos, undefined, foto(9600), '2026-11-16').cambio, false, 'sin bancos y con las mismas cifras no hay nada que escribir');
      });

      test('fotos: lecturaDeFoto lee null donde no hay cifras de fichas, nunca cero', () => {
        const vieja = lecturaDeFoto(foto(1));
        assertEqual([vieja.conDiez, vieja.desbloquearon, vieja.conFichas], [null, null, null]);
        const nueva = lecturaDeFoto(fotoF(1, { conFichas: 0 }));
        assertEqual([nueva.conDiez, nueva.desbloquearon, nueva.conFichas], [32, 11, 0], 'un cero verdadero sigue siendo cero');
      });

      test('fotos: la tabla de fichas aparece solo si hay cifras, y las semanas viejas llevan guion', () => {
        const soloViejas = tendenciaHTML({ '2026-11-09': foto(1), '2026-11-16': foto(2) }, MIE_18, PREGUNTAS_PARA_FICHAS);
        assert(!soloViejas.includes('Uso de las fichas'), 'pinta una tabla entera de guiones');
        const serie = {
          '2026-11-02': foto(1),                                                                 // sin fichas
          '2026-11-09': fotoF(2, { conDiez: 20, desbloquearon: 8, conFichas: 3 }),
          '2026-11-16': fotoF(3)                                                                 // 32, 11, 7
        };
        const html = tendenciaHTML(serie, MIE_18, PREGUNTAS_PARA_FICHAS);
        assert(html.includes('Uso de las fichas de repaso, semana a semana'), 'falta la tabla de fichas');
        ['Con ' + PREGUNTAS_PARA_FICHAS + ' preguntas', 'Desbloquearon fichas', 'Calificaron fichas']
          .forEach(t => assert(html.includes('<th>' + t + '</th>'), 'falta la columna "' + t + '"'));
        // Desde aqui se mira SOLO la tabla de fichas: la principal tambien trae cifras con su cambio
        // (`activos7` vale 20 en estas fotos) y una busqueda sobre todo el HTML encontraria esas.
        const fichas = html.slice(html.indexOf('Uso de las fichas de repaso'));
        assert(fichas.includes('32 <span class="foto-delta">+12</span>'), 'no pinta el cambio de "con 10 preguntas" frente a la semana anterior');
        assert(fichas.includes('11 <span class="foto-delta">+3</span>') && fichas.includes('7 <span class="foto-delta">+4</span>'), 'faltan los otros dos cambios');
        // La semana sin fichas se ve con guion en las tres columnas, y la que viene despues de ella no inventa un cambio.
        assertEqual((fichas.match(/<td class="mono">–<\/td>/g) || []).length, 3, 'la semana vieja no se pinta con tres guiones');
        assert(fichas.includes('<td class="mono">20</td>') && !fichas.includes('20 <span class="foto-delta">'), 'invento un cambio contra una semana que no trae fichas');
        assert(!/undefined|NaN|null/.test(html), 'la tabla pinta undefined, NaN o null');
        assert(tendenciaHTML(serie, MIE_18).includes('<th>Con pocas preguntas</th>'), 'sin el umbral la columna no debe inventar un numero');
        // La tabla principal no se ensancha: las fichas van aparte.
        assertEqual((html.match(/<thead><tr><th>Semana del<\/th>/g) || []).length, 2, 'una tabla principal y una de fichas');
      });

      test('fotos: el panel le pasa a la tabla el umbral de las fichas', () => {
        const con = metasHTML(cohorte, cob, MIE_18, { '2026-11-16': fotoF(MIE_18) });
        assert(con.includes('<th>Con ' + PREGUNTAS_PARA_FICHAS + ' preguntas</th>'), 'la tabla de fichas no recibe PREGUNTAS_PARA_FICHAS');
      });

      test('fotos: el Admin aparta su propio documento antes de sacarse de la lista', () => {
        // La copia de la nube de las fotos viaja en el documento del administrador. Buscado
        // después del filtro ya no está: la unión se haría contra nada y volvería la trampa del
        // dispositivo atrasado, sin que ninguna pantalla lo delate.
        const iPropio = fuenteAdmin.indexOf('users.find(u => u.uid === me.uid)');
        const iFiltro = fuenteAdmin.indexOf('users.filter(u => u.email !== me.email)');
        assert(iPropio > 0 && iFiltro > 0, 'cambió la forma de apartar o de filtrar al administrador: revisar esta prueba');
        assert(iPropio < iFiltro, 'el documento propio se busca después de haberlo filtrado');
        const con = metasHTML(cohorte, cob, MIE_18, { '2026-11-16': foto(MIE_18) });
        assert(con.includes('Semana a semana') && con.indexOf('Semana a semana') < con.indexOf('El embudo, hoy'),
          'la serie no va debajo de las puertas');
        assert(!/undefined|NaN/.test(con), 'el panel con serie pinta undefined o NaN');
        assert(!metasHTML(cohorte, cob, MIE_18).includes('Semana a semana'), 'sin serie no debe pintarse su título');
        // La foto tambien lleva las cifras de fichas, asi que los bancos se arman ANTES de tomarla y
        // se le pasan: armados despues, la semana se guardaria sin ellas y sin que nada lo delatara.
        const iBancos = fuenteAdmin.indexOf('const bancos = {}');
        const iFoto = fuenteAdmin.indexOf('registrarFotoSemanal(calcularMetricas(');
        assert(iBancos > 0 && iFoto > 0, 'cambio la forma de armar los bancos o de tomar la foto: revisar esta prueba');
        assert(iBancos < iFoto, 'los bancos se arman despues de tomar la foto');
        assert(/calcularMetricas\(users, Date\.now\(\), bancos\)/.test(fuenteAdmin), 'la foto no recibe los bancos');
      });
    }

    test('metas: los números de Osler.md no se separan del código', () => {
      // Osler.md lleva el razonamiento de cada número y el código lleva el número. Si los dos se
      // separan, el documento dirige hacia una meta que el panel ya no mide.
      const esperado = [
        MODELO.metaTraccion + ' registrados',
        MODELO.metaActivacion + '% responde',
        MODELO.metaHabito + '% de los activos del mes',
        MODELO.metaRetencion + '% de la cohorte',
        MODELO.metaCobertura + '% del temario',
        MODELO.metaIngresoMensual.toLocaleString('es-MX') + ' MXN al mes',
        ANCLA.mensual + ' MXN',
        precioDe('Estados Unidos').mensual + ' USD'
      ];
      // Y la tabla de precios de Osler.md se compara fila a fila con la que calcula el código:
      // una moneda mal copiada ahi es un precio que se publica mal.
      const fmt = (v, c) => (v < 20 ? v.toFixed(2) : Math.round(v).toLocaleString('es-MX')) + ' ' + c;
      catalogoPrecios().forEach(c => esperado.push(
        `| ${c.moneda} | ${fmt(c.mensual, c.moneda)} | ${fmt(c.anual, c.moneda)} | ${c.mensualMXN} MXN |`));
      MODELO.horizontes.forEach(h => {
        esperado.push(h.nombre);
        esperado.push(h.mxn.toLocaleString('es-MX') + ' MXN');
      });
      esperado.forEach(t => assert(fuenteOsler.includes(t),
        'Osler.md ya no dice "' + t + '": el documento y el código se separaron'));
    });

    test('precios: el país se normaliza de verdad, que llega de un campo de texto libre', () => {
      // El registro pide el país con un <input type="text">. Sin esto, "México." y "mexico" son
      // dos mercados distintos en la lista de precios.
      assertEqual(normalizaPais('  MÉXICO. '), 'mexico');
      assertEqual(normalizaPais('méjico'), 'mexico');
      assertEqual(normalizaPais('EEUU'), 'estados unidos');
      assertEqual(normalizaPais('Rep. Dominicana'), 'republica dominicana');
      assertEqual(normalizaPais('Perú'), 'peru');
      assertEqual(normalizaPais(''), '');
      assertEqual(normalizaPais(undefined), '');
    });

    test('precios: cada país cobra en su moneda y lo que no se reconoce cae en la de por defecto', () => {
      // Como la tienda por defecto de una app: un país que no está en la tabla no se queda sin
      // precio, se le cobra en dólares, pero el panel lo enseña para que se añada su moneda.
      assertEqual(monedaDe('México'), 'MXN');
      assertEqual(monedaDe('Colombia'), 'COP');
      assertEqual(monedaDe('España'), 'EUR');
      assertEqual(monedaDe('Ecuador'), 'USD', 'dolarizado de derecho');
      assertEqual(monedaDe('Narnia'), 'USD', 'país desconocido');
      assertEqual(monedaDe(''), 'USD', 'sin país');
      assert(paisReconocido('Perú'), 'Perú tiene que estar en la tabla');
      assert(!paisReconocido('Narnia'), 'Narnia no puede estar en la tabla');
      assertEqual(precioDe('Narnia').reconocido, false);
      assertEqual(precioDe('Narnia').moneda, 'USD');
    });

    test('precios: el ancla es el precio de casa y no se recalcula', () => {
      // 199 MXN y 1590 al año se publican, no se convierten de vuelta desde el dólar: pasar por
      // el tipo de cambio dos veces movería el precio de casa cada vez que se actualiza la tabla.
      const mx = precioDe('México');
      assertEqual(mx.moneda, ANCLA.moneda);
      assertEqual(mx.mensual, ANCLA.mensual);
      assertEqual(mx.anual, ANCLA.anual);
      assertEqual(mx.mensualMXN, ANCLA.mensual, 'el equivalente en MXN del ancla es el ancla');
    });

    test('precios: el redondeo deja números atractivos y prefiere el escalón de abajo', () => {
      // 10.76 no es un precio: es el resultado de una división. El escalón de abajo se prefiere
      // mientras no se aleje más de un 8%, así que casi todo el mundo paga un poco menos que la
      // paridad exacta y nadie paga mucho más.
      assertEqual(precioAtractivo(10.76), 9.99, 'dólares');
      assertEqual(precioAtractivo(9.9), 9.99, 'euros: abajo quedaría un 9.2% por debajo, así que sube');
      assertEqual(precioAtractivo(40.35), 39, 'soles');
      assertEqual(precioAtractivo(44116), 43990, 'pesos colombianos');
      assertEqual(precioAtractivo(10222), 10190, 'pesos chilenos');
      // El ancla NO pasa por aquí: 199 caería a 189 por la misma regla, y el precio de casa es
      // un número publicado, no el resultado de un redondeo.
      assertEqual(precioAtractivo(199), 189, 'la regla también se aplicaría al ancla');
      assertEqual(precioAtractivo(0), 0, 'sin valor no hay precio');
      assertEqual(precioAtractivo(-5), 0, 'un precio negativo no existe');
    });

    test('precios: ningún precio del mundo se aleja de la paridad más de lo tolerado', () => {
      // Es la promesa del modelo: el mismo precio en todas partes, cambiando solo la moneda. Si
      // una conversión se saliera, habría un país pagando el doble sin que nadie lo notara.
      const ancla = ANCLA.mensual;
      catalogoPrecios().forEach(c => {
        const desvio = (c.mensualMXN - ancla) / ancla;
        assert(desvio <= 0.08, `${c.moneda} cuesta un ${Math.round(desvio * 100)}% MÁS que el ancla`);
        assert(desvio >= -0.12, `${c.moneda} cuesta un ${Math.round(-desvio * 100)}% MENOS que el ancla`);
      });
    });

    test('precios: la tabla de monedas es coherente consigo misma', () => {
      catalogoPrecios().forEach(c => {
        assert(TIPOS.porUsd[c.moneda] > 0, 'la moneda ' + c.moneda + ' no tiene tipo de cambio');
        assert(c.anual < c.mensual * 12,
          'el anual de ' + c.moneda + ' no sale a cuenta: nadie lo compraría, y el anual es la caja');
        assert(c.mensual > 0 && c.anual > 0, 'precio vacío en ' + c.moneda);
      });
      Object.keys(PAIS_MONEDA).forEach(p => {
        assertEqual(normalizaPais(p), p, 'el país "' + p + '" no está normalizado, así que monedaDe() nunca lo encontrará');
        assert(MONEDAS[PAIS_MONEDA[p]], 'el país "' + p + '" apunta a una moneda que no existe');
      });
      assert(TIPOS.fecha, 'los tipos de cambio necesitan fecha: un número sin fecha envejece sin avisar');
    });
  }

  /* ---------------- Reparto del precache (sw.js: SHELL frente a CONTENT) ---------------- */

  test('sw: SHELL y CONTENT no se solapan y ninguna esta vacia', () => {
    assert(SHELL_SW.length > 0, 'SHELL vacia: el regex de las listas dejo de casar con sw.js');
    assert(CONTENT_SW.length > 0, 'CONTENT vacia: el regex de las listas dejo de casar con sw.js');
    const repetidas = SHELL_SW.filter(u => CONTENT_SW.includes(u));
    assertEqual(repetidas, [], 'hay rutas en las dos listas: se descargarian dos veces');
  });

  // Con la funcion real de sw.js, no con una copia: si el service worker y el script de version
  // calcularan la huella distinto, nada coincidiria nunca y cada actualizacion bajaria todo otra
  // vez, en silencio. La muestra lleva texto e imagen porque se normalizan igual.
  const HUELLAS_SW = (swFuente.match(/const HUELLAS = '([^']*)';/) || [])[1] || '';
  const LISTADOS_SW = [...SHELL_SW, ...CONTENT_SW].filter(u => u !== './');
  const huellaSw = new Function('LARGO_HUELLA',
    swFuente.match(/async function huella\(buffer\) \{[\s\S]*?\n\}/)[0] + '\nreturn huella;')(10);
  const MUESTRA_SW = [...SHELL_SW.filter(u => u !== './'), ...CONTENT_SW.filter((u, i) => i % 40 === 0),
    CONTENT_SW.find(u => u.endsWith('.webp'))];
  const malHuella = (await Promise.all(MUESTRA_SW.map(async u => {
    const real = await huellaSw(await (await fetch(u, { cache: 'reload' })).arrayBuffer());
    const i = LISTADOS_SW.indexOf(u);
    return real === HUELLAS_SW.slice(i * 10, i * 10 + 10) ? null : u;
  }))).filter(Boolean);
  test('sw: HUELLAS tiene una huella por archivo y coincide con el contenido', () => {
    assert(HUELLAS_SW.length === LISTADOS_SW.length * 10,
      `HUELLAS cubre ${HUELLAS_SW.length / 10} archivos y hay ${LISTADOS_SW.length}: corre bump-cache-version.ps1`);
    assert(!malHuella.length, 'huella distinta en: ' + malHuella.join(', '));
  });

  test('sw: lo que app.js importa de forma estatica esta en SHELL, no en CONTENT', () => {
    // registry.js y temario-index.js viven bajo topics/ pero no son contenido de un tema: son
    // dependencias estaticas del arranque. Si cayeran en CONTENT (que tolera fallos), un
    // precache incompleto dejaria la app sin portada ni buscador al abrirla sin red.
    ['./topics/registry.js', './topics/temario-index.js'].forEach(u => {
      assert(SHELL_SW.includes(u), `${u} tiene que estar en SHELL`);
      assert(!CONTENT_SW.includes(u), `${u} no puede estar en CONTENT`);
    });
  });

  test('sw: los tres archivos de cada tema del registro estan precacheados', () => {
    // Antes esto lo garantizaba una sola lista. Con el reparto en dos, un tema nuevo puede
    // quedarse fuera de las dos sin que nada chille hasta que alguien lo abre sin conexion.
    const precache = new Set([...SHELL_SW, ...CONTENT_SW]);
    registroSw.forEach(t => ['content.js', 'calculators.js', 'study.js'].forEach(f => {
      assert(precache.has(`./topics/${t.id}/${f}`),
        `topics/${t.id}/${f} no esta ni en SHELL ni en CONTENT de sw.js`);
    }));
  });

  /* ---------------- Notas del tema (engine/texto-seguro.js) ---------------- */

  // El panel de notas es lo primero de la app que pinta texto escrito por OTRA persona: hasta
  // ahora, las 64 asignaciones a innerHTML del motor pintaban contenido del autor. Todo lo que
  // hace seguro ese texto vive en texto-seguro.js, que es puro a proposito para poder probarlo
  // aqui con el runner sincrono.
  const TS = await import('./engine/texto-seguro.js');
  const { ADMIN_EMAILS } = await import('./engine/firebase-config.js');
  const htmlIndex = await (await fetch('./index.html?v=' + Date.now())).text();
  const docIndex = new DOMParser().parseFromString(htmlIndex, 'text/html');
  const cssFuente = await (await fetch('./engine/styles.css?v=' + Date.now())).text();
  const fuenteStudyView = await (await fetch('./engine/study-view.js?v=' + Date.now())).text();
  // En produccion firestore.rules devuelve 404 a proposito (lo excluye .assetsignore), y tests.html
  // tampoco se publica, asi que la prueba de las reglas se salta sola alli y vigila en local, que es
  // donde se corren los tests.
  const respReglas = await fetch('./firestore.rules?v=' + Date.now());
  const reglasFuente = respReglas.ok ? await respReglas.text() : null;

  test('notas: escHtml neutraliza los cinco caracteres peligrosos', () => {
    assertEqual(TS.escHtml('<b>'), '&lt;b&gt;');
    assertEqual(TS.escHtml('a & b'), 'a &amp; b');
    assertEqual(TS.escHtml('"x" \'y\''), '&quot;x&quot; &#39;y&#39;');
    assertEqual(TS.escHtml(null), '');
    assertEqual(TS.escHtml(undefined), '');
  });

  test('notas: un comentario con HTML se ve como texto, no se ejecuta', () => {
    const salida = TS.textoComentarioHTML('<img src=x onerror=alert(1)>');
    assert(salida.indexOf('<img') === -1, 'el <img> llego crudo al HTML: eso es un XSS almacenado');
    assert(salida.indexOf('&lt;img') === 0, 'deberia haber quedado escapado desde el primer caracter');
  });

  test('notas: se enlaza http(s) y ningun otro esquema', () => {
    const conEnlace = TS.textoComentarioHTML('mira https://pubmed.ncbi.nlm.nih.gov/123');
    assert(/<a href="https:\/\/pubmed/.test(conEnlace), 'no convirtio el enlace');
    assert(conEnlace.indexOf('rel="noopener noreferrer nofollow ugc"') !== -1, 'falta el rel de seguridad');
    assert(conEnlace.indexOf('target="_blank"') !== -1, 'falta target _blank');
    assert(TS.textoComentarioHTML('javascript:alert(1)').indexOf('<a') === -1, 'convirtio un javascript: en enlace');
    assert(TS.textoComentarioHTML('data:text/html,hola').indexOf('<a') === -1, 'convirtio un data: en enlace');
  });

  test('notas: la puntuacion final de la frase no entra en el enlace', () => {
    const s = TS.textoComentarioHTML('ver https://x.com.');
    assert(s.indexOf('href="https://x.com"') !== -1, 'el punto quedo dentro del href: ' + s);
    assert(s.endsWith('.'), 'el punto desaparecio del texto: ' + s);
  });

  test('notas: un & dentro de una URL sobrevive escapado en el href', () => {
    // Por esto se trocea el texto CRUDO y se escapa cada trozo, en vez de escapar primero: si no,
    // recortar el texto visible del enlace podria partir una entidad por la mitad.
    const s = TS.textoComentarioHTML('https://x.com/a?b=1&c=2');
    assert(s.indexOf('href="https://x.com/a?b=1&amp;c=2"') !== -1, 'el & del href no quedo escapado: ' + s);
  });

  test('notas: dos enlaces en la misma linea', () => {
    const s = TS.textoComentarioHTML('a https://uno.com b https://dos.com c');
    assertEqual((s.match(/<a /g) || []).length, 2);
  });

  test('notas: los saltos de linea se conservan', () => {
    assertEqual(TS.textoComentarioHTML('uno\ndos'), 'uno<br>dos');
  });

  test('notas: la firma es nombre de pila mas inicial del apellido', () => {
    assertEqual(TS.nombreCorto('Walter', 'Jauregui'), 'Walter J.');
    assertEqual(TS.nombreCorto('  ana ', 'de la cruz'), 'ana D.');
    assertEqual(TS.nombreCorto('Ana', ''), 'Ana');
    assertEqual(TS.nombreCorto('', ''), 'Residente');
    assertEqual(TS.nombreCorto('Angel', 'Ñuño'), 'Angel Ñ.');
    assert(TS.nombreCorto('x'.repeat(80), 'y'.repeat(80)).length <= TS.MAX_FIRMA,
      'la firma pasa del tope que impone firestore.rules y el servidor rechazaria la nota');
  });

  test('notas: validarComentario corta por vacio y por longitud', () => {
    assert(!TS.validarComentario('').ok);
    assert(!TS.validarComentario('   ').ok);
    assert(TS.validarComentario('  hola  ').ok);
    assertEqual(TS.validarComentario('  hola  ').texto, 'hola');
    assert(TS.validarComentario('x'.repeat(TS.MAX_COMENTARIO)).ok, 'el tope exacto deberia pasar');
    assert(!TS.validarComentario('x'.repeat(TS.MAX_COMENTARIO + 1)).ok, 'uno mas que el tope deberia fallar');
  });

  test('notas: tiempoRelativo con un "ahora" fijo', () => {
    const t0 = Date.UTC(2026, 9, 25, 12, 0, 0);
    assertEqual(TS.tiempoRelativo(t0, t0), 'ahora');
    assertEqual(TS.tiempoRelativo(t0 - 5 * 60000, t0), 'hace 5 min');
    assertEqual(TS.tiempoRelativo(t0 - 3 * 3600000, t0), 'hace 3 h');
    assertEqual(TS.tiempoRelativo(t0 - 26 * 3600000, t0), 'ayer');
    // Un reloj del cliente adelantado no debe producir "hace -2 min".
    assertEqual(TS.tiempoRelativo(t0 + 120000, t0), 'ahora');
  });

  test('notas: la burbuja optimista va al final y no se duplica', () => {
    const pendiente = [{ id: 'c' }];
    assertEqual(TS.fusionarComentarios([{ id: 'a' }, { id: 'b' }], pendiente).map(m => m.id), ['a', 'b', 'c']);
    // Firestore entrega el documento recien escrito en un snapshot LOCAL, con createdAt todavia
    // en null, y ordenado ascendente un null va PRIMERO. Sin descartarlo, el usuario veria su
    // propia nota duplicada: una arriba del todo y otra abajo.
    assertEqual(TS.fusionarComentarios([{ id: 'c' }, { id: 'a' }], pendiente).map(m => m.id), ['a', 'c']);
    assertEqual(TS.fusionarComentarios([{ id: 'a' }], []).map(m => m.id), ['a']);
  });

  test('notas: idReporte coincide con el formato que exige firestore.rules', () => {
    assertEqual(TS.idReporte('abc123', 'uid456'), 'abc123_uid456');
  });

  test('acceso: los tres modales declaran que son dialogos', () => {
    // Sin role/aria-modal un lector de pantalla los lee como contenido mas de la pagina. El de
    // terminos importa especialmente: es la unica pieza de la puerta de acceso que la gente
    // TIENE que abrir para registrarse, y se abre DESDE otro modal que sigue activo debajo.
    for (const id of ['modal', 'terms-modal']) {
      const el = docIndex.querySelector('#' + id);
      assert(el, 'no existe #' + id + ' en index.html');
      assertEqual(el.getAttribute('role'), 'dialog');
      assertEqual(el.getAttribute('aria-modal'), 'true');
      // tabindex="-1" es lo que permite meter el foco dentro al abrir.
      assertEqual(el.getAttribute('tabindex'), '-1');
    }
  });

  test('acceso: las capas de la trampa de foco existen y van en orden de apilamiento', () => {
    // La trampa elige la ULTIMA activa de esta lista, asi que el orden es parte del contrato: si
    // alguien renombra un overlay o cambia el orden, el tabulador vuelve a recorrer la capa
    // tapada de detras.
    const esperado = ['overlay', 'terms-overlay', 'img-lightbox'];
    const lista = fuenteStudyView.match(/const CAPAS_MODALES = \[([^\]]*)\]/);
    assert(lista, 'no se encontro CAPAS_MODALES en engine/study-view.js');
    const ids = lista[1].split(',').map(x => x.trim().replace(/^'|'$/g, ''));
    assertEqual(ids.join(','), esperado.join(','));
    for (const id of ids) assert(docIndex.querySelector('#' + id), 'CAPAS_MODALES nombra #' + id + ', que no existe en index.html');
  });

  test('notas: el panel cuelga de <body> y no de .app-shell', () => {
    // No es estetico. .app-section.active conserva un transform para siempre (la animacion
    // section-in usa fill-mode:both), y un transform en un ancestro lo convierte en bloque
    // contenedor de sus descendientes position:fixed. Dentro del shell, el panel se comportaria
    // distinto segun la preferencia de movimiento reducido de cada usuario.
    assert(docIndex.querySelector('#topic-chat'), 'no existe #topic-chat en index.html');
    assert(docIndex.querySelector('body > #topic-chat'), '#topic-chat tiene que colgar directo de <body>');
    assert(!docIndex.querySelector('.app-shell #topic-chat'), '#topic-chat quedo dentro de .app-shell');
    assert(!docIndex.querySelector('.app-shell #chat-fab'), '#chat-fab quedo dentro de .app-shell');
  });

  test('notas: ninguna regla de .app-shell lleva transform', () => {
    // El hueco del panel acoplado se reserva con padding-right en el <body>. Si alguien lo cambia
    // por un transform en el shell, .app-nav (que es position:fixed y vive DENTRO del shell) deja
    // de anclarse al viewport: su bottom:0 pasa a ser el final del documento. Se ve bien en
    // Inicio y se rompe solo en Estudio, al hacer scroll en un tema largo.
    const bloques = cssFuente.match(/\.app-shell\s*\{[^}]*\}/g) || [];
    assert(bloques.length > 0, 'no se encontro ninguna regla .app-shell: cambio el nombre de la clase?');
    bloques.forEach(b => assert(!/transform\s*:/.test(b), 'hay un transform en .app-shell: ' + b));
  });

  test('fecha del examen: sin text-transform capitalize', () => {
    // toLocaleDateString('es') ya devuelve "15 de diciembre de 2026", que es como se escribe en
    // espanol. Un capitalize en la regla lo pintaba "15 De Diciembre De 2026".
    const regla = cssFuente.match(/\.home-exam-date\{[^}]*\}/);
    assert(regla, 'no se encontro la regla .home-exam-date: cambio el nombre de la clase?');
    assert(!/capitalize/.test(regla[0]), 'la fecha del examen no va con capitalize: ' + regla[0]);
  });

  test('notas: los modulos nuevos estan en SHELL y no en CONTENT', () => {
    ['./engine/texto-seguro.js', './engine/topic-chat.js'].forEach(u => {
      assert(SHELL_SW.includes(u), u + ' tiene que estar en SHELL de sw.js');
      assert(!CONTENT_SW.includes(u), u + ' no puede estar en CONTENT');
    });
  });

  test('notas: firestore.rules no se quedo atras de ADMIN_EMAILS', () => {
    // El administrador se identifica por correo en los DOS sitios (no hay custom claims), asi que
    // divergir deja al autor sin poder moderar, o peor, deja la regla vieja permitiendo de mas.
    if (!reglasFuente) return; // 404 en produccion, a proposito
    ADMIN_EMAILS.forEach(correo => assert(reglasFuente.includes(correo),
      'el correo ' + correo + ' esta en ADMIN_EMAILS pero no en firestore.rules'));
    assert(/match \/temaComentarios\//.test(reglasFuente), 'faltan las reglas de temaComentarios');
    assert(/match \/reportes\//.test(reglasFuente), 'faltan las reglas de reportes');
    assert(!/allow read, write: if request\.auth != null/.test(reglasFuente),
      'quedo una regla que deja leer y escribir a cualquier usuario registrado');
  });

  test('VPO: las dependencias entre modulos van en una sola direccion', () => {
    // La regla del area: ninguna pestana importa a otra para repintarla, eso pasa por
    // vpo-estado.js. La nota si LEE datos de las demas, que es su trabajo, y el cascaron
    // importa a todos. Cualquier otra arista es un ciclo esperando a pasar, y en modulos ES
    // un ciclo no falla al cargar: falla mas tarde, con un undefined dificil de rastrear.
    const PERMITIDO = {
      'vpo-estado.js': [],
      'vpo-listas.js': [],
      'vpo-ficha.js': ['vpo-estado.js'],
      'vpo-escalas.js': ['vpo-estado.js'],
      'vpo-ruta.js': ['vpo-estado.js'],
      'vpo-farmacos.js': ['vpo-estado.js', 'vpo-listas.js'],
      'vpo-estudios.js': ['vpo-estado.js', 'vpo-listas.js'],
      'vpo-nota.js': ['vpo-estado.js', 'vpo-ficha.js', 'vpo-ruta.js', 'vpo-farmacos.js', 'vpo-estudios.js'],
      'vpo.js': MODULOS_VPO.filter(f => f !== 'vpo.js')
    };
    MODULOS_VPO.forEach(f => {
      hermanosDe(f).forEach(h => assert(PERMITIDO[f].includes(h),
        `'${f}' importa '${h}', que no esta permitido: las pestanas se repintan por vpo-estado.js`));
    });
    // Nadie importa al cascaron: es la puerta de entrada de la seccion, no una pieza mas.
    MODULOS_VPO.filter(f => f !== 'vpo.js').forEach(f => assert(!hermanosDe(f).includes('vpo.js'),
      `'${f}' importa el cascaron engine/vpo.js`));
  });

  test('VPO nota: cada cosa cae en su seccion, y el puente no es un riesgo estimado', () => {
    // El puente dice que hacer con el anticoagulante y el aclaramiento es el dato que lo
    // decide: se leen con los farmacos. Salian bajo "Riesgo estimado" solo porque se calculan
    // en la pestana de escalas.
    const CLAVES = ['rm:vpo:escalas', 'rm:vpo:paciente', 'rm:vpo:ruta', 'rm:vpo:farmacos', 'rm:vpo:estudios'];
    const previas = CLAVES.map(k => [k, syncGet(k, null)]);
    try {
      syncSet('rm:vpo:ruta', { camino: [], veredicto: null });
      syncSet('rm:vpo:farmacos', {});
      syncSet('rm:vpo:estudios', {});
      syncSet('rm:vpo:paciente', { edad: '72', sexo: 'f', asa: '3' });
      syncSet('rm:vpo:escalas', {
        asa: { titulo: 'ASA', frase: 'ASA III', ts: 1 },
        cockcroft: { titulo: 'Aclaramiento', frase: 'Aclaramiento de creatinina 29 mL/min', ts: 2 },
        puenteac: { titulo: 'Puente', frase: 'Suspender dabigatran 2 dias antes', ts: 3 }
      });
      const caja = document.createElement('div');
      caja.innerHTML = vpoEngine.notaHTML();
      const seccion = titulo => [...caja.querySelectorAll('.vpo-nota-sec')]
        .find(sec => sec.querySelector('h3').textContent === titulo);

      const riesgo = seccion('Riesgo estimado');
      assert(riesgo, 'deberia haber un bloque de riesgo estimado');
      assert(/ASA III/.test(riesgo.textContent), 'la clase ASA si es una estimacion de riesgo');
      assert(!/Suspender dabigatran/.test(riesgo.textContent), 'el puente no es un riesgo estimado');
      assert(!/Aclaramiento/.test(riesgo.textContent), 'el aclaramiento no es un riesgo estimado');

      const farmacos = seccion('Manejo perioperatorio de f\u00e1rmacos');
      assert(farmacos, 'deberia haber un bloque de farmacos aunque no haya ninguno marcado');
      assert(/Aclaramiento de creatinina 29/.test(farmacos.textContent), 'el aclaramiento va con los farmacos');
      assert(/Suspender dabigatran/.test(farmacos.textContent), 'el puente va con los farmacos');

      // La nota acaba en un expediente: cabecera con el paciente y la fecha.
      const cabecera = caja.querySelector('.vpo-nota-paciente');
      assert(cabecera, 'la nota deberia encabezarse con el paciente');
      assert(/Mujer de 72 a\u00f1os/.test(cabecera.textContent), 'falta el paciente en la cabecera');
      assert(/Valoraci\u00f3n del /.test(cabecera.textContent), 'falta la fecha en la cabecera');
      assert(caja.querySelector('.vpo-nota-acciones'), 'la nota deberia ofrecer copiar e imprimir');
    } finally {
      previas.forEach(([k, v]) => { if (v !== null) syncSet(k, v); });
    }
  });

  test('VPO nota: lo que se optimiza antes de operar se lee junto, y antes de los farmacos', () => {
    // La anemia y el control glucemico se decidian entre los farmacos solo porque se corrigen
    // con uno. Lo que tienen en comun con la prehabilitacion es otra cosa: son la razon de
    // adelantar la valoracion en vez de hacerla la vispera.
    const CLAVES = ['rm:vpo:escalas', 'rm:vpo:paciente', 'rm:vpo:ruta', 'rm:vpo:farmacos', 'rm:vpo:estudios'];
    const previas = CLAVES.map(k => [k, syncGet(k, null)]);
    try {
      syncSet('rm:vpo:ruta', { camino: [], veredicto: null });
      syncSet('rm:vpo:farmacos', {});
      syncSet('rm:vpo:estudios', {});
      syncSet('rm:vpo:paciente', {});
      syncSet('rm:vpo:escalas', {
        asa: { titulo: 'ASA', frase: 'ASA III', ts: 1 },
        anemia: { titulo: 'Anemia', frase: 'Anemia de 9.8 g/dL', ts: 2 },
        cockcroft: { titulo: 'Aclaramiento', frase: 'Aclaramiento de creatinina 70 mL/min', ts: 4 },
        prehabilitacion: { titulo: 'Prehabilitaci\u00f3n', frase: 'Prehabilitaci\u00f3n en de 4 a 8 semanas', ts: 3 }
      });
      const caja = document.createElement('div');
      caja.innerHTML = vpoEngine.notaHTML();
      const seccion = titulo => [...caja.querySelectorAll('.vpo-nota-sec')]
        .find(sec => sec.querySelector('h3').textContent === titulo);

      const opt = seccion('Optimizaci\u00f3n preoperatoria');
      assert(opt, 'deberia haber un bloque de optimizacion preoperatoria');
      assert(/Anemia de 9.8/.test(opt.textContent), 'la anemia se corrige antes de operar');
      assert(/Prehabilitaci\u00f3n/.test(opt.textContent), 'y la prehabilitacion es eso mismo');
      assert(!/Anemia de 9.8/.test(seccion('Riesgo estimado').textContent),
        'la anemia no es un riesgo estimado');
      assert(!/Anemia de 9.8/.test(seccion('Manejo perioperatorio de f\u00e1rmacos').textContent),
        'ni una conducta con un farmaco');

      // Y va antes que los farmacos: se optimiza y luego se decide con que se opera.
      const titulos = [...caja.querySelectorAll('.vpo-nota-sec h3')].map(h => h.textContent);
      assert(titulos.indexOf('Optimizaci\u00f3n preoperatoria') < titulos.indexOf('Manejo perioperatorio de f\u00e1rmacos'),
        'la optimizacion va antes que los farmacos');
    } finally {
      previas.forEach(([k, v]) => { if (v !== null) syncSet(k, v); });
    }
  });

  test('VPO nota: imprimir marca el body solo mientras dura la impresion', () => {
    // La impresion se recorta con una clase en <body> (@media print en styles.css). Si la clase
    // se quedara puesta, el resto de la app quedaria invisible al imprimir cualquier otra cosa.
    const original = window.print;
    let claseDurante = null;
    window.print = () => { claseDurante = document.body.className; };
    try {
      vpoEngine.imprimirNota();
      assert(/imprimiendo-nota/.test(claseDurante || ''), 'la clase deberia estar puesta al imprimir');
      assert(!/imprimiendo-nota/.test(document.body.className), 'la clase deberia quitarse al terminar');
    } finally {
      window.print = original;
      document.body.classList.remove('imprimiendo-nota');
    }
  });

  test('VPO nota: el orden de la nota incluye todas las escalas, ninguna se queda fuera', () => {
    // Si se añade una escala a vpo-calc.js y se olvida ORDEN_NOTA, esa escala se calcularía
    // pero jamás aparecería en la nota, y el fallo sería invisible.
    const keys = vpoCalc.map(c => c.key);
    keys.forEach(k => assert(vpoEngine.ORDEN_NOTA.includes(k), `la escala '${k}' no está en ORDEN_NOTA: no saldría en la nota`));
    vpoEngine.ORDEN_NOTA.forEach(k => assert(keys.includes(k), `ORDEN_NOTA cita '${k}', que ya no existe`));
    assertEqual(vpoEngine.ORDEN_NOTA.length, new Set(vpoEngine.ORDEN_NOTA).size, 'ORDEN_NOTA tiene claves repetidas');
    // Y que el orden sea el de los dominios, no el del archivo: la nota se lee por bloques.
    const dominioDe = k => vpoCalc.find(c => c.key === k).dominio;
    const posicion = vpoEngine.ORDEN_NOTA.map(k => vpoModule.DOMINIOS.findIndex(d => d.id === dominioDe(k)));
    posicion.forEach((n, i) => {
      if (i) assert(n >= posicion[i - 1], 'ORDEN_NOTA deberia ir agrupada por dominio clinico');
    });
  });

  /* ---------------- Estudios preoperatorios (protocols/vpo-estudios.js) ---------------- */
  const vpoEst = await import('./protocols/vpo-estudios.js');

  test('VPO estudios: cada entrada tiene los campos obligatorios del contrato', () => {
    vpoEst.estudios.forEach(e => {
      ['id', 'grupo', 'estudio', 'resumen', 'noIndicado', 'fuente'].forEach(k => {
        assert(e[k] && String(e[k]).trim(), `'${e.id || '(sin id)'}' no tiene '${k}'`);
      });
      assert(Array.isArray(e.indicaciones) && e.indicaciones.length, `'${e.id}' no declara indicaciones`);
      // El resumen es lo único que se lee sin abrir el detalle: si es tan largo como el
      // "cuándo no", la lista deja de ser escaneable y vuelve al problema que resolvía.
      assert(e.resumen.length <= 70, `el resumen de '${e.id}' es demasiado largo para la lista (${e.resumen.length})`);
    });
  });

  test('VPO estudios: los id no se repiten y cada grupo existe y tiene contenido', () => {
    const ids = vpoEst.estudios.map(e => e.id);
    assertEqual(ids.length, new Set(ids).size, 'hay id duplicados');
    const grupos = vpoEst.gruposEstudio.map(g => g.id);
    vpoEst.estudios.forEach(e => assert(grupos.includes(e.grupo), `'${e.id}' apunta al grupo inexistente '${e.grupo}'`));
    grupos.forEach(g => assert(vpoEst.estudios.some(e => e.grupo === g), `el grupo '${g}' quedó vacío`));
  });

  test('VPO estudios: cada uno declara qué lo dispara, y no todos dicen lo mismo', () => {
    // El chip de la lista mostraba "No de rutina" en los catorce: una columna idéntica en todas
    // las filas no ayuda a decidir si este paciente necesita este estudio.
    const tipos = Object.keys(vpoEst.DISPARADORES);
    vpoEst.estudios.forEach(e => {
      assert(e.disparador && e.disparador.label, `'${e.id}' no dice qué lo dispara`);
      assert(tipos.includes(e.disparador.tipo), `'${e.id}' usa el tipo de disparador '${e.disparador.tipo}'`);
    });
    const distintos = new Set(vpoEst.estudios.map(e => e.disparador.label));
    assert(distintos.size >= 8, 'si casi todos los disparadores coinciden, el chip vuelve a no informar');
  });

  test('VPO estudios: ninguno se declara como estudio de rutina', () => {
    // Es la tesis del módulo: no hay estudio preoperatorio que se pida a todo paciente sin más.
    vpoEst.estudios.forEach(e => assertEqual(e.rutina, false, `'${e.id}' se declara de rutina`));
  });

  test('VPO estudios: los "no de rutina" clave de la guía están donde corresponde', () => {
    const get = id => vpoEst.estudios.find(e => e.id === id);
    assert(/bajo riesgo/i.test(get('ecg').noIndicado), 'ECG: no indicado en procedimiento de bajo riesgo');
    assert(/estable/i.test(get('ecocardiograma').noIndicado), 'ecocardiograma: no indicado en paciente estable');
    assert(/capacidad funcional adecuada/i.test(get('estres').noIndicado), 'prueba de estrés: no indicada con capacidad funcional adecuada');
    assert(/sin antecedente hemorr/i.test(get('coagulacion').noIndicado), 'coagulación: no indicada como cribado sin antecedente');
  });

  /* ---------------- Ruta perioperatoria (protocols/vpo-ruta.js) ----------------
     El algoritmo es un grafo declarativo: un destino mal escrito no rompe nada al cargar, solo
     deja al usuario en una pantalla en blanco a mitad de la ruta. Estas pruebas recorren el grafo
     completo para que eso no llegue a producción. */
  const ruta = await import('./protocols/vpo-ruta.js');

  test('VPO ruta: el primer paso existe y cada paso declara al menos dos opciones', () => {
    assert(ruta.pasos[ruta.PRIMER_PASO], `PRIMER_PASO '${ruta.PRIMER_PASO}' no existe`);
    Object.values(ruta.pasos).forEach(p => {
      assert(p.pregunta && p.titulo, `el paso '${p.id}' no tiene título o pregunta`);
      assert(p.opciones && p.opciones.length >= 2, `el paso '${p.id}' tiene menos de 2 opciones`);
    });
  });

  test('VPO ruta: cada id de paso coincide con su clave en el mapa', () => {
    Object.keys(ruta.pasos).forEach(k => assertEqual(ruta.pasos[k].id, k, `la clave '${k}' no coincide con su id`));
  });

  test('VPO ruta: todo destino apunta a un paso o a un veredicto que existe', () => {
    Object.values(ruta.pasos).forEach(p => {
      p.opciones.forEach(o => {
        const d = o.destino || {};
        assert(d.paso || d.veredicto, `'${p.id}' → "${o.label}" no declara destino`);
        assert(!(d.paso && d.veredicto), `'${p.id}' → "${o.label}" declara paso y veredicto a la vez`);
        if (d.paso) assert(ruta.pasos[d.paso], `'${p.id}' → "${o.label}" apunta al paso inexistente '${d.paso}'`);
        if (d.veredicto) assert(ruta.veredictos[d.veredicto], `'${p.id}' → "${o.label}" apunta al veredicto inexistente '${d.veredicto}'`);
      });
    });
  });

  test('VPO ruta: todos los pasos y veredictos son alcanzables desde el primer paso', () => {
    const vistosPaso = new Set([ruta.PRIMER_PASO]);
    const vistosVeredicto = new Set();
    const cola = [ruta.PRIMER_PASO];
    while (cola.length) {
      const p = ruta.pasos[cola.shift()];
      p.opciones.forEach(o => {
        const d = o.destino || {};
        if (d.veredicto) vistosVeredicto.add(d.veredicto);
        if (d.paso && !vistosPaso.has(d.paso)) { vistosPaso.add(d.paso); cola.push(d.paso); }
      });
    }
    Object.keys(ruta.pasos).forEach(k => assert(vistosPaso.has(k), `el paso '${k}' quedó huérfano: no se llega a él`));
    Object.keys(ruta.veredictos).forEach(k => assert(vistosVeredicto.has(k), `el veredicto '${k}' quedó huérfano: ninguna opción lleva a él`));
  });

  test('VPO ruta: el grafo no tiene ciclos, así que toda ruta termina en un veredicto', () => {
    // Recorrido en profundidad marcando la rama activa: si se vuelve a pisar un paso que ya
    // está en la rama, hay un ciclo y el usuario quedaría dando vueltas sin conclusión.
    const enRama = new Set();
    (function visitar(id) {
      assert(!enRama.has(id), `ciclo en la ruta al volver a '${id}'`);
      enRama.add(id);
      ruta.pasos[id].opciones.forEach(o => { if (o.destino.paso) visitar(o.destino.paso); });
      enRama.delete(id);
    })(ruta.PRIMER_PASO);
  });

  test('VPO ruta: cada veredicto tiene tono válido, texto y acciones', () => {
    Object.entries(ruta.veredictos).forEach(([k, v]) => {
      assert(ruta.TONOS[v.tono], `el veredicto '${k}' tiene el tono desconocido '${v.tono}'`);
      assert(v.titulo && v.texto, `el veredicto '${k}' no tiene título o texto`);
      assert(v.acciones && v.acciones.length, `el veredicto '${k}' no propone ninguna acción`);
    });
  });

  test('VPO ruta: la urgencia se resuelve sin pasar por la estratificación de riesgo', () => {
    // Es la propiedad clínica que justifica que la urgencia sea el primer filtro.
    const primero = ruta.pasos[ruta.PRIMER_PASO];
    const salidas = primero.opciones.filter(o => o.destino.veredicto).map(o => o.destino.veredicto);
    assert(salidas.length >= 2, 'emergencia y urgencia deben salir directo a un veredicto');
    salidas.forEach(v => assertEqual(ruta.veredictos[v].tono, 'proceder', `'${v}' debería concluir en proceder`));
  });

  /* ---------------- La nota de VPO solo recoge lo que el usuario afirmó ----------------
     El motor de calculadoras avisa de cada resultado, incluido el que calcula solo al abrir la
     escala sobre sus valores por defecto. Sin distinguir ese primer cálculo, abrir una escala
     para mirarla (desde VPO, desde el tema o desde Calc) escribía en la nota de un paciente
     frases que nadie había calculado: "STOP-BANG 0 de 8, riesgo bajo". Se prueba contra el DOM
     real, porque el fallo vivía en el ciclo abrir/recalcular, no en los datos. */
  test('VPO nota: abrir una escala no mete su valor por defecto en la nota del paciente', () => {
    const caja = document.createElement('div');
    caja.innerHTML = '<div id="overlay"><div id="modal"></div></div>';
    document.body.appendChild(caja);
    // tests.html comparte origen con la app: se respeta el borrador del usuario.
    const previas = syncGet('rm:vpo:escalas', {});
    try {
      syncSet('rm:vpo:escalas', {});
      calcEngine.setCalcTopic({ meta: { accent: '#3d5a73' }, calculators: vpoCalc, combinedNote: vpoModule.combinedNote });
      calcEngine.openCalc('stopbang');
      assert(document.getElementById('calc-result-text').innerHTML.includes('STOP-BANG'),
        'la escala debería mostrar su resultado al abrirse');
      assertEqual(Object.keys(syncGet('rm:vpo:escalas', {})), [],
        'solo abrir la escala ya escribió en la nota del paciente');

      // En cuanto el usuario responde algo, el resultado sí es suyo y sí entra en la nota.
      const ronca = document.getElementById('vsb-s');
      ronca.checked = true;
      ronca.dispatchEvent(new Event('change'));
      assertEqual(Object.keys(syncGet('rm:vpo:escalas', {})), ['stopbang'],
        'tras responder un ítem, la escala debería entrar en la nota');

      // Y una escala PEDIDA (el botón Calcular de un paso de la ruta) cuenta desde el primer
      // resultado: el usuario la pidió para este paciente, y puede que no tenga nada que tocar
      // porque la ficha ya le dio todos los campos.
      syncSet('rm:vpo:escalas', {});
      calcEngine.openCalc('apfel', { pedida: true });
      assertEqual(Object.keys(syncGet('rm:vpo:escalas', {})), ['apfel'],
        'una escala pedida desde un paso debería guardarse aunque no se toque nada');
    } finally {
      syncSet('rm:vpo:escalas', previas);
      calcEngine.closeModal();
      caja.remove();
    }
  });

  test('VPO: "Paciente nuevo" tambien descarta los campos compartidos del paciente anterior', () => {
    // Edad, clase ASA, estado funcional y tipo de cirugia se comparten entre escalas y vivian
    // solo en memoria, fuera de lo que borraba nuevoPaciente(): la siguiente escala que se
    // abria llegaba con la edad y el ASA del paciente anterior ya puestos.
    const caja = document.createElement('div');
    caja.innerHTML = '<div id="overlay"><div id="modal"></div></div>';
    document.body.appendChild(caja);
    // nuevoPaciente() borra el borrador entero, y tests.html comparte origen con la app: se
    // guarda todo lo que toca y se restaura al salir.
    const CLAVES = ['rm:vpo:escalas', 'rm:vpo:ruta', 'rm:vpo:farmacos', 'rm:vpo:estudios'];
    const previas = CLAVES.map(k => [k, syncGet(k, null)]);
    try {
      calcEngine.setCalcTopic({ meta: { accent: '#3d5a73' }, calculators: vpoCalc, combinedNote: vpoModule.combinedNote });
      calcEngine.openCalc('guptamica');
      const edad = document.getElementById('vm-age');
      edad.value = '82';
      edad.dispatchEvent(new Event('input'));
      calcEngine.openCalc('ariscat');
      assertEqual(document.getElementById('var-edad').value, '82', 'la edad deberia propagarse entre escalas');

      vpoEngine.nuevoPaciente();
      calcEngine.openCalc('ariscat');
      assertEqual(document.getElementById('var-edad').value, '',
        'tras "Paciente nuevo" la escala sigue abriendo con la edad del paciente anterior');
    } finally {
      previas.forEach(([k, v]) => { if (v !== null) syncSet(k, v); });
      calcEngine.closeModal();
      caja.remove();
    }
  });

  test('VPO Gupta (falla respiratoria): abre con la cirugia marcada como electiva', () => {
    // El modelo resta 0.5739 cuando la cirugia es electiva. Quien abre la escala en una consulta
    // de valoracion esta viendo una cirugia programada: sin la casilla marcada, el riesgo de
    // entrada sale inflado.
    const campo = vpo('guptaprf').fields.find(f => f.name === 'electiva');
    assert(campo.checked === true, 'la casilla de cirugia electiva deberia venir marcada');
    const conElectiva = vpo('guptaprf').compute({ age: 65, asa: '3', func: 'independent', sepsis: 'none', electiva: true, surg: 'hernia' });
    const sinElectiva = vpo('guptaprf').compute({ age: 65, asa: '3', func: 'independent', sepsis: 'none', electiva: false, surg: 'hernia' });
    assert(conElectiva.pct < sinElectiva.pct, 'la cirugia electiva deberia bajar el riesgo calculado');
  });

  test('VPO glucemia: el objetivo perioperatorio es de 100 a 180, ni mas estricto ni mas laxo', () => {
    const gl = vpo('glucemia');
    const caso = glucosa => gl.compute({ glucosa, tratamiento: 'basal' });
    assertEqual(caso(240).alta, true);
    assertEqual(caso(180).alta, false, '180 todavia esta dentro');
    assertEqual(caso(100).baja, false, '100 tambien');
    assertEqual(caso(85).baja, true);
    assert(/100 a 180/.test(gl.format(caso(240))), 'deberia decir cual es el objetivo');
    assert(/m[a\u00e1]s estrict/i.test(gl.format(caso(140))),
      'y que apretar mas no mejora nada y provoca hipoglucemias');
  });

  test('VPO glucemia: no se pospone una cirugia por la HbA1c sola', () => {
    // La ADA lo dice expresamente: retrasar o negar una cirugia necesaria por ese dato
    // aislado no esta recomendado, aunque el objetivo preoperatorio sea menos del 8 %.
    const gl = vpo('glucemia');
    const alta = gl.compute({ glucosa: 150, hba1c: 9.4, tratamiento: 'orales' });
    assertEqual(alta.a1cAlta, true);
    const texto = gl.format(alta);
    assert(/no posponer/i.test(texto), 'deberia decir que no se pospone solo por eso');
    assert(/8 %/.test(texto), 'y cual es el objetivo preoperatorio');
    assertEqual(gl.compute({ glucosa: 150, hba1c: 7.2, tratamiento: 'orales' }).a1cAlta, false);
    assert(!/no posponer/i.test(gl.format(gl.compute({ glucosa: 150, tratamiento: 'orales' }))),
      'sin HbA1c no se dice nada de ella');
  });

  test('VPO glucemia: el plan del dia depende del tratamiento, y la insulina es la unica que queda', () => {
    const gl = vpo('glucemia');
    const plan = tratamiento => gl.format(gl.compute({ glucosa: 150, tratamiento }));
    assert(/\u00fanico hipoglucemiante/.test(plan('orales')), 'los orales se suspenden el dia del procedimiento');
    assert(/SGLT2/.test(plan('orales')), 'y recuerda los dos que no esperan al dia de la cirugia');
    assert(/25 %/.test(plan('basal')), 'la basal se reduce alrededor del 25 %');
    assert(/basal-bolo/.test(plan('bolo')), 'el basal-bolo gana a corregir solo con rapida');
    assert(/antes<\/strong> de entrar|antes de entrar/.test(plan('bomba')),
      'con bomba hay que dejar el plan alternativo montado antes');
  });

  test('VPO prehabilitacion: lo que cabe hacer depende de las semanas que quedan', () => {
    const pre = vpo('prehabilitacion');
    const paciente = { tabaco: true, anemia: true, fragilidad: true, glucemia: true };
    const sobra = pre.compute({ ventana: 'mas8', ...paciente });
    assertEqual(sobra.tarde.length, 0, 'con mas de 8 semanas cabe todo');
    assertEqual(sobra.caben.length, 4);
    const justo = pre.compute({ ventana: 'dos', ...paciente });
    assertEqual(justo.caben.map(m => m.key), ['anemia', 'glucemia'],
      'entre 2 y 4 semanas todavia da tiempo a corregir la anemia, pero no a las 4 del tabaco');
    const tarde = pre.compute({ ventana: 'menos', ...paciente });
    assertEqual(tarde.caben.map(m => m.key), ['glucemia'],
      'con menos de 2 semanas solo queda el control glucemico, que no necesita ventana');
    assertEqual(tarde.tarde.map(m => m.key), ['tabaco', 'anemia', 'fragilidad']);
  });

  test('VPO prehabilitacion: lo que ya no da tiempo no desaparece, se cambia por lo que si cabe', () => {
    // Una herramienta que solo dijera "ya es tarde" no serviria de nada la vispera, que es
    // justo cuando mas se consulta.
    const pre = vpo('prehabilitacion');
    const texto = pre.format(pre.compute({ ventana: 'menos', tabaco: true, anemia: true, fragilidad: true }));
    assert(/ya no da tiempo/i.test(texto), 'deberia separar lo que ya no cabe');
    assert(/carboxihemoglobina/.test(texto), 'y decir que dejar de fumar sigue valiendo la pena');
    assert(/intravenoso/.test(texto), 'que a la anemia ferropenica le queda el hierro intravenoso');
    assert(/geri[a\u00e1]trica/.test(texto), 'y que al fragil le queda la valoracion geriatrica');
    const nadie = pre.format(pre.compute({ ventana: 'mas8' }));
    assert(/Sin objetivos/.test(nadie), 'sin nada marcado no deberia inventarse un programa');
    // Y la linea que va a la nota dice que se va a hacer, no cuantas medidas son: un recuento
    // no se puede leer en un expediente.
    const linea = pre.fragment(pre.compute({ ventana: 'dos', tabaco: true, anemia: true }));
    assert(/da tiempo a corregir la anemia/.test(linea), `la linea de la nota deberia nombrar la medida: ${linea}`);
    assert(/ya no a dejar el tabaco/.test(linea), 'y la que se quedó fuera');
  });

  test('VPO prehabilitacion: se presenta como evidencia emergente, no como recomendacion con clase', () => {
    // La guia de 2024 dice que la evidencia es emergente y que puede asociarse a mejores
    // desenlaces en pacientes seleccionados; no le da una clase. Lo que si tiene clase son sus
    // piezas sueltas, y la herramienta no debe confundir las dos cosas.
    const pre = vpo('prehabilitacion');
    const medidas = k => pre.compute({ ventana: 'mas8', [k]: true }).caben[0];
    assertEqual(medidas('fragilidad').respaldo, 'emergente',
      'el acondicionamiento fisico y el soporte nutricional son la pieza de evidencia emergente');
    ['tabaco', 'anemia', 'glucemia'].forEach(k =>
      assertEqual(medidas(k).respaldo, 'guia', `'${k}' si tiene respaldo de guia`));
    const texto = pre.format(pre.compute({ ventana: 'mas8', fragilidad: true }));
    assert(/evidencia emergente/.test(texto), 'deberia decirlo en el cuerpo');
    assert(!/clase 2a[^.]*prehabilitaci/i.test(texto), 'no deberia atribuirle una clase que no tiene');
  });

  test('VPO anemia: el umbral de la OMS distingue por sexo', () => {
    const an = vpo('anemia');
    const caso = (hb, sexo) => an.compute({ hb, sexo, semanas: 'muchas' });
    assertEqual(caso(12.5, 'm').anemia, true, 'por debajo de 13 el varon tiene anemia');
    assertEqual(caso(12.5, 'f').anemia, false, 'la misma cifra en la mujer no lo es');
    assertEqual(caso(11.9, 'f').anemia, true);
    assertEqual(an.compute({ hb: null, sexo: 'm', semanas: 'muchas' }), null, 'sin hemoglobina no calcula');
  });

  test('VPO anemia: sin ferritina ni saturacion lo primero es pedirlas, no tratar', () => {
    // La ferropenia explica entre el 40 y el 50 % de las anemias quirurgicas, y es la unica
    // que tiene un tratamiento que funciona en el tiempo que queda.
    const an = vpo('anemia');
    const sinEstudio = an.compute({ hb: 10.2, sexo: 'm', semanas: 'muchas' });
    assertEqual(sinEstudio.hayEstudio, false);
    assert(/ferritina y saturaci/i.test(an.format(sinEstudio)), 'deberia pedir el estudio de hierro');
    // Cualquiera de los dos criterios basta.
    assertEqual(an.compute({ hb: 10.2, sexo: 'm', ferritina: 80, semanas: 'muchas' }).ferropenia, true);
    assertEqual(an.compute({ hb: 10.2, sexo: 'm', satTrans: 15, semanas: 'muchas' }).ferropenia, true);
    assertEqual(an.compute({ hb: 10.2, sexo: 'm', ferritina: 300, satTrans: 40, semanas: 'muchas' }).ferropenia, false);
    assert(/otra causa/i.test(an.format(an.compute({ hb: 10.2, sexo: 'm', ferritina: 300, semanas: 'muchas' }))),
      'sin ferropenia hay que buscar la causa, no dar hierro');
  });

  test('VPO anemia: el tiempo que queda decide la via del hierro', () => {
    const an = vpo('anemia');
    const con = semanas => an.format(an.compute({ hb: 10.2, sexo: 'm', ferritina: 40, semanas }));
    assert(/oral o intravenoso/i.test(con('muchas')), 'con mas de 4 semanas cabe el oral');
    const corto = con('pocas');
    assert(/intravenoso/i.test(corto) && /Ganzoni/.test(corto),
      'con menos de 4 semanas, intravenoso y con la formula para dosificarlo');
    // El tranexamico no depende de la anemia sino del sangrado previsto.
    assert(/tranex/i.test(an.format(an.compute({ hb: 15, sexo: 'm', semanas: 'muchas', sangrado: true }))),
      'con sangrado previsto se ofrece aunque no haya anemia');
    assert(!/tranex/i.test(an.format(an.compute({ hb: 15, sexo: 'm', semanas: 'muchas' }))));
  });

  test('VPO troponina posoperatoria: a quien se le mide, y a quien no', () => {
    // Clase 2b en el paciente de riesgo elevado con enfermedad cardiovascular conocida,
    // sintomas, o 65 anos o mas con factores de riesgo. En cirugia de bajo riesgo es clase 3
    // por falta de beneficio, que es el otro error: cribar a todo el mundo.
    const mins = vpo('mins');
    assertEqual(mins.compute({ riesgoCx: 'elevado', perfil: 'cv', troponina: 'pendiente' }).cribar, true);
    assertEqual(mins.compute({ riesgoCx: 'elevado', perfil: 'sintomas', troponina: 'pendiente' }).cribar, true);
    assertEqual(mins.compute({ riesgoCx: 'elevado', perfil: 'edad', troponina: 'pendiente' }).cribar, true);
    assertEqual(mins.compute({ riesgoCx: 'elevado', perfil: 'ninguno', troponina: 'pendiente' }).cribar, false,
      'sin el perfil de la recomendacion no se criba');
    assertEqual(mins.compute({ riesgoCx: 'bajo', perfil: 'cv', troponina: 'pendiente' }).cribar, false,
      'en cirugia de bajo riesgo no se criba aunque el paciente sea cardiopata');
    const bajo = mins.format(mins.compute({ riesgoCx: 'bajo', perfil: 'cv', troponina: 'pendiente' }));
    assert(/clase 3/.test(bajo), 'deberia decir que es una clase 3 por falta de beneficio');
    assert(/24 y 48/.test(mins.format(mins.compute({ riesgoCx: 'elevado', perfil: 'cv', troponina: 'pendiente' }))),
      'y cuando se toman las muestras');
  });

  test('VPO troponina posoperatoria: la elevada sin sintomas es el caso tipico, no el raro', () => {
    // Entre el 80 y el 90 % de los MINS no dan sintomas, y aun asi triplican la mortalidad a
    // 30 dias. Es justo el caso que se pasa por alto si solo se mide a quien se queja.
    const mins = vpo('mins');
    const caso = troponina => mins.format(mins.compute({ riesgoCx: 'elevado', perfil: 'cv', troponina }));
    const silente = caso('silente');
    assert(/80 y el 90/.test(silente), 'deberia decir que es el caso tipico');
    assert(/consulta/.test(silente), 'y que hay que citar para optimizar los factores de riesgo (clase 2a)');
    assert(/embolia pulmonar/.test(silente), 'y que antes hay que descartar las causas no isquemicas');
    const isquemica = caso('isquemica');
    assert(/infarto perioperatorio/.test(isquemica), 'con sintomas ya no es solo vigilancia');
    assert(!/80 y el 90/.test(caso('normal')), 'una troponina normal cierra la vigilancia');
  });

  test('VPO profilaxis quirurgica: el agente sale de la tabla, y hay cirugias que no la llevan', () => {
    // La mitad del valor de la tabla son las cirugias que NO la llevan: la limpia de mano,
    // rodilla o pie, la de cabeza y cuello limpia y la colecistectomia laparoscopica de bajo
    // riesgo. Darla igual solo expone al paciente y selecciona resistencias.
    const pq = vpo('profilaxisqx');
    assertEqual(pq.compute({ cirugia: 'manoPie' }).sinProfilaxis, true);
    assertEqual(pq.compute({ cirugia: 'biliarLapBajo' }).sinProfilaxis, true);
    assertEqual(pq.compute({ cirugia: 'cuelloLimpia' }).sinProfilaxis, true);
    assertEqual(pq.compute({ cirugia: 'ortopedica' }).sinProfilaxis, false);

    const colon = pq.compute({ cirugia: 'colorrectal' });
    assert(/cefazolina/.test(colon.esquema) && /metronidazol/.test(colon.esquema),
      'la colorrectal lleva cefazolina mas metronidazol');
    assert(/clindamicina/.test(pq.compute({ cirugia: 'colorrectal', alergia: true }).esquema),
      'con alergia a betalactamicos cambia el esquema entero');
    assert(/cefoxitina/.test(pq.compute({ cirugia: 'apendice' }).esquema),
      'la apendicectomia no complicada lleva cefoxitina');
  });

  test('VPO profilaxis quirurgica: la redosificacion la marca el agente de vida media mas corta', () => {
    // Cefazolina cada 4 h, cefoxitina cada 2. En un esquema combinado manda el mas corto, que
    // es el que primero deja de cubrir.
    const pq = vpo('profilaxisqx');
    assertEqual(pq.compute({ cirugia: 'ortopedica' }).redosis, 4, 'cefazolina se redosifica a las 4 horas');
    assertEqual(pq.compute({ cirugia: 'apendice' }).redosis, 2, 'cefoxitina, a las 2');
    assertEqual(pq.compute({ cirugia: 'cesarea', alergia: true }).redosis, 6,
      'clindamicina a las 6; la gentamicina en dosis unica no se redosifica');
    assertEqual(pq.compute({ cirugia: 'manoPie' }).redosis, null);
  });

  test('VPO profilaxis quirurgica: el mensaje que importa es suspenderla al terminar', () => {
    // El error frecuente no es olvidar la dosis previa sino prolongarla dias. La OMS lo
    // recomienda en contra con fuerza, y eso es mas reciente que el "menos de 24 horas" de
    // la tabla de 2013.
    const pq = vpo('profilaxisqx');
    const texto = pq.format(pq.compute({ cirugia: 'colorrectal' }));
    assert(/Suspender al terminar/.test(texto), 'deberia decir que se suspende al terminar');
    assert(/60 minutos previos/.test(texto), 'y cuando se da la dosis previa');
    assert(/en revisi\u00f3n/.test(texto), 'y que la tabla de agentes es de 2013 y esta en revision');
    // Con protesis y alergia aparece la vancomicina, que mueve la ventana a 120 minutos.
    const protesis = pq.format(pq.compute({ cirugia: 'ortopedica', alergia: true }));
    assert(/vancomicina/.test(protesis) && /120 minutos/.test(protesis),
      'con material protesico y alergia deberia ofrecer la vancomicina y su ventana');
  });

  test('VPO endocarditis: hay que acertar las dos preguntas, la cardiopatia y el procedimiento', () => {
    // El error frecuente va en los dos sentidos: dar profilaxis a todo portador de protesis
    // ante cualquier procedimiento, y no darla nunca.
    const ei = vpo('endocarditis');
    const caso = (cardiopatia, procedimiento, extra) => ei.compute({ cardiopatia, procedimiento, ...extra });
    assertEqual(caso('ninguna', 'dental').veredicto, 'no', 'sin cardiopatia de riesgo no hay profilaxis');
    assertEqual(caso('protesis', 'dental').veredicto, 'si', 'protesis valvular y procedimiento dental de riesgo: clase 1');
    assertEqual(caso('previa', 'dental').clase, 'clase 1', 'la endocarditis previa es clase 1');
    assertEqual(caso('protesis', 'dentalNo').veredicto, 'no', 'el dental sin manipulacion gingival no la justifica');
    assertEqual(caso('cateterMT', 'dental').veredicto, 'considerar', 'la reparacion por cateter es clase 2a');
    assertEqual(caso('trasplante', 'dental').veredicto, 'puede', 'el trasplante cardiaco es clase 2b');
  });

  test('VPO endocarditis: el procedimiento invasivo no dental ya no es una clase 3', () => {
    // Cambio de la guia de 2023 que contradice lo que mucha gente aprendio: en el paciente de
    // ALTO riesgo puede considerarse (2b), pero sigue sin aplicar al resto.
    const ei = vpo('endocarditis');
    const alto = ei.compute({ cardiopatia: 'protesis', procedimiento: 'invasivo' });
    assertEqual(alto.veredicto, 'puede');
    assertEqual(alto.clase, 'clase 2b');
    assertEqual(ei.compute({ cardiopatia: 'trasplante', procedimiento: 'invasivo' }).veredicto, 'no',
      'el 2b del procedimiento invasivo es solo para el alto riesgo');
    assertEqual(ei.compute({ cardiopatia: 'ninguna', procedimiento: 'invasivo' }).veredicto, 'no');
  });

  test('VPO endocarditis: el implante de material cardiaco lleva profilaxis por si mismo', () => {
    // No es la profilaxis de la endocarditis del paciente de riesgo: es prevenir la infeccion
    // del material que se va a implantar, y por eso aplica tambien al que no tiene cardiopatia.
    const r = vpo('endocarditis').compute({ cardiopatia: 'ninguna', procedimiento: 'cardiaco' });
    assertEqual(r.veredicto, 'si');
    const texto = vpo('endocarditis').format(r);
    assert(/S\. aureus/.test(texto), 'deberia recordar el cribado nasal de S. aureus');
    assert(/2 semanas/.test(texto), 'y eliminar los focos dentales 2 semanas antes');
  });

  test('VPO endocarditis: el regimen cambia con la alergia, y nunca es clindamicina', () => {
    const ei = vpo('endocarditis');
    const texto = extra => ei.format(ei.compute({ cardiopatia: 'protesis', procedimiento: 'dental', ...extra }));
    assert(/amoxicilina 2 g/i.test(texto({})), 'sin alergia, amoxicilina 2 g');
    assert(/cefalexina 2 g/i.test(texto({ alergia: true })), 'con alergia, cefalexina');
    const anafilaxia = texto({ alergia: true, anafilaxia: true });
    assert(!/cefalexina/i.test(anafilaxia), 'con anafilaxia no caben las cefalosporinas');
    assert(/azitromicina|doxiciclina/i.test(anafilaxia), 'quedan los macrolidos o la doxiciclina');
    [{}, { alergia: true }, { alergia: true, anafilaxia: true }].forEach(extra => {
      assert(!/clindamicina (600|300)/i.test(texto(extra)), 'la guia de 2023 retiro la clindamicina');
    });
  });

  test('VPO Cockcroft-Gault: la formula publicada, con el factor 0.85 de la mujer', () => {
    const c = vpo('cockcroft');
    // (140 - 70) x 80 / (72 x 1.2) = 64.8
    assertEqual(c.compute({ edad: 70, sexo: 'm', peso: 80, creatinina: 1.2 }).crcl, 65);
    assertEqual(c.compute({ edad: 70, sexo: 'f', peso: 80, creatinina: 1.2 }).crcl, 55);
    assertEqual(c.compute({ edad: 70, sexo: 'm', peso: null, creatinina: 1.2 }), null, 'sin peso no deberia calcular');
    assertEqual(c.compute({ edad: 70, sexo: 'm', peso: 80, creatinina: 0 }), null, 'una creatinina de 0 no deberia dividir');
  });

  test('VPO Cockcroft-Gault: el umbral que informa es el de 50 que usa el dabigatran', () => {
    const c = vpo('cockcroft');
    const alto = c.format(c.compute({ edad: 50, sexo: 'm', peso: 80, creatinina: 0.9 }));
    const bajo = c.format(c.compute({ edad: 85, sexo: 'f', peso: 50, creatinina: 1.8 }));
    assert(/intervalo corto/.test(alto) && !/intervalo largo/.test(alto),
      'con buen aclaramiento deberia citar el intervalo corto del dabigatran');
    assert(/intervalo largo/.test(bajo) && !/intervalo corto/.test(bajo),
      'con aclaramiento bajo deberia citar el intervalo largo del dabigatran');
  });

  test('VPO ruta: el paso del riesgo lee lo ya calculado contra el umbral de 1 %', () => {
    // El paso pedia un juicio sin apoyo: la guia define elevado como 1 % o mas de riesgo de
    // evento cardiovascular mayor, y el umbral clasico del RCRI es mas de 1 predictor.
    const lectura = ruta.pasos.riesgo.lectura;
    assertEqual(lectura({}), null, 'sin nada calculado no deberia decir nada');
    assertEqual(lectura({ guptamica: { frase: 'x' } }), null, 'una escala guardada sin su valor no se puede leer');

    const alto = lectura({ guptamica: { valor: { pct: 6.36 } } });
    assertEqual(alto.tono, 'elevado');
    assert(/6\.36 %/.test(alto.texto) && /1 %/.test(alto.texto), 'deberia citar el numero y el umbral');

    const bajo = lectura({ guptamica: { valor: { pct: 0.42 } }, leeindex: { valor: { n: 1 } } });
    assertEqual(bajo.tono, 'bajo', 'un RCRI de 1 no supera el umbral de mas de 1');

    const mixto = lectura({ guptamica: { valor: { pct: 1.58 } }, leeindex: { valor: { n: 1 } } });
    assertEqual(mixto.tono, 'mixto', 'si las dos escalas discrepan hay que decirlo');
    assert(/juicio cl\u00ednico/.test(mixto.texto), 'cuando discrepan, la decision es del clinico');

    const dosAltas = lectura({ guptamica: { valor: { pct: 6.36 } }, leeindex: { valor: { n: 3 } } });
    assertEqual(dosAltas.tono, 'elevado');
    assert(/3<\/strong> predictores/.test(dosAltas.texto), 'el plural del RCRI deberia concordar');
    assert(/1<\/strong> predictor,/.test(lectura({ leeindex: { valor: { n: 1 } } }).texto), 'y el singular tambien');
  });

  test('VPO ruta: la herramienta que declara un paso existe de verdad', () => {
    // Cada paso abre la escala o el estudio con el que se contesta. Si alguien renombra una
    // key, el boton deja de abrir nada y no falla en voz alta.
    const keysEscala = new Set(vpoCalc.map(c => c.key));
    const keysEstudio = new Set(vpoEst.estudios.map(e => e.id));
    // Los veredictos las declaran igual que los pasos, asi que se revisan los dos.
    const conHerramientas = [
      ...Object.entries(ruta.pasos).map(([id, p]) => [`paso '${id}'`, p]),
      ...Object.entries(ruta.veredictos).map(([id, v]) => [`veredicto '${id}'`, v])
    ];
    conHerramientas.forEach(([quien, nodo]) => {
      (nodo.herramientas || []).forEach(h => {
        assert(h.label, `el ${quien} declara una herramienta sin etiqueta`);
        if (h.tipo === 'estudio') {
          assert(keysEstudio.has(h.key), `el ${quien} abre el estudio '${h.key}', que no existe`);
        } else {
          assertEqual(h.tipo, 'escala', `el ${quien} usa el tipo '${h.tipo}'`);
          assert(keysEscala.has(h.key), `el ${quien} abre la escala '${h.key}', que no existe`);
        }
      });
    });
  });

  test('VPO ruta: los veredictos que terminan operando ofrecen la vigilancia posoperatoria', () => {
    // Los tres que acaban en quirofano mencionan vigilar, y ahora la escala se abre desde el
    // propio veredicto en vez de quedarse como una frase.
    ['emergencia', 'urgencia', 'procederOptimizado'].forEach(k => {
      const v = ruta.veredictos[k];
      assert((v.herramientas || []).some(h => h.key === 'mins'),
        `el veredicto '${k}' deberia ofrecer la vigilancia de troponina`);
    });
    assert(!(ruta.veredictos.procederBajo.herramientas || []).length,
      'en el de riesgo bajo no se criba: ofrecerla ahi contradiria la clase 3');
    // El veredicto que se llama "con optimizacion" es el unico que ademas abre la herramienta
    // que dice que cabe optimizar: sin ella, "optimizar" es una palabra sin conducta detras.
    assert((ruta.veredictos.procederOptimizado.herramientas || []).some(h => h.key === 'prehabilitacion'),
      'el veredicto de optimizacion deberia abrir la prehabilitacion');
  });

  test('VPO ruta: los pasos que se contestan con una escala la traen a mano', () => {
    // No es decoracion: son los dos pasos que el residente no puede contestar a ojo.
    const herr = id => (ruta.pasos[id].herramientas || []).map(h => h.key);
    assertEqual(herr('riesgo'), ['leeindex', 'guptamica'], 'el paso del riesgo calculado se contesta con Lee y Gupta-MICA');
    assertEqual(herr('funcional'), ['dasi'], 'la capacidad funcional se contesta con el DASI');
    assert(herr('utilidad').includes('biomarcadores'), 'el paso de la utilidad del estudio deberia abrir los biomarcadores');
  });

  test('VPO ruta: el primer paso separa las cuatro categorias de la guia', () => {
    // "Sensible al tiempo" y "electiva" iban juntas, y es la distincion que decide si una
    // cirugia puede adelantarse a los 3 meses de un stent farmacoactivo.
    const primero = ruta.pasos[ruta.PRIMER_PASO];
    const etiquetas = primero.opciones.map(o => o.label);
    assertEqual(etiquetas, ['Emergencia', 'Urgencia', 'Sensible al tiempo', 'Electiva']);
    const texto = JSON.stringify(primero);
    assert(/2 horas/.test(texto) && /2 a 24 horas/.test(texto), 'los umbrales deberian ser los de la Tabla 2 de la guia');
    assert(/3 meses/.test(texto), 'sensible al tiempo se define por poder diferirse hasta 3 meses');
  });

  test('VPO ficha: el resumen del paciente se lee como una frase, corta o larga', () => {
    const r = vpoEngine.resumenPaciente;
    assertEqual(r({}), '', 'sin datos no deberia haber frase');
    assertEqual(r({ edad: '72', sexo: 'f' }), 'Mujer de 72 años');
    assertEqual(r({ edad: '72' }), '72 años');
    assertEqual(r({ sexo: 'm', asa: '3' }), 'Varón, ASA III');
    // La version larga es la que encabeza la nota del expediente.
    const largo = r({ edad: '72', sexo: 'f', peso: '68', creatinina: '2.4', asa: '3', func: 'partial', surg: 'hernia' }, { largo: true });
    assert(/68 kg/.test(largo) && /2\.4 mg\/dL/.test(largo), 'el peso y la creatinina solo salen en la version larga');
    assert(/parcialmente dependiente/.test(largo), 'el estado funcional deberia ir en palabras');
    assert(!/referencia/.test(largo), 'la "(referencia)" es del modelo de Gupta, no del paciente');
    const corto = r({ edad: '72', sexo: 'f', peso: '68', creatinina: '2.4' });
    assert(!/68 kg/.test(corto), 'la cabecera plegada no deberia cargar con todo');
  });

  test('VPO ficha: lo que se escribe una vez llega relleno a todas las escalas', () => {
    // El dato del paciente se escribia tantas veces como escalas lo pidieran. Ahora vive en la
    // ficha, y la creatinina exacta decide sola los umbrales de cada escala, que no coinciden:
    // mas de 2.0 en el indice de Lee, 1.5 o mas en Gupta-MICA.
    const caja = document.createElement('div');
    caja.innerHTML = '<div id="overlay"><div id="modal"></div></div>';
    document.body.appendChild(caja);
    const CLAVES = ['rm:vpo:paciente', 'rm:vpo:escalas', 'rm:vpo:ruta', 'rm:vpo:farmacos', 'rm:vpo:estudios'];
    const previas = CLAVES.map(k => [k, syncGet(k, null)]);
    try {
      vpoEngine.nuevoPaciente();
      calcEngine.setCalcTopic({ meta: { accent: '#3d5a73' }, calculators: vpoCalc, combinedNote: vpoModule.combinedNote });
      [['edad', '72'], ['sexo', 'f'], ['peso', '68'], ['creatinina', '1.8'], ['asa', '4'], ['surg', 'aortic']]
        .forEach(([campo, valor]) => vpoEngine.fichaCampo(campo, valor));

      calcEngine.openCalc('guptamica');
      assertEqual(document.getElementById('vm-age').value, '72', 'la edad no llego a Gupta-MICA');
      assertEqual(document.getElementById('vm-asa').value, '4', 'la clase ASA no llego a Gupta-MICA');
      assertEqual(document.getElementById('vm-surg').value, 'aortic', 'el tipo de cirugia no llego a Gupta-MICA');
      assert(document.getElementById('vm-creat').checked, 'una creatinina de 1.8 supera el umbral de 1.5 de Gupta-MICA');

      calcEngine.openCalc('leeindex');
      assert(!document.getElementById('vl-rf6').checked, 'una creatinina de 1.8 NO supera el umbral de 2.0 del indice de Lee');

      calcEngine.openCalc('cockcroft');
      assertEqual(document.getElementById('vcg-peso').value, '68', 'el peso no llego a Cockcroft-Gault');
      assertEqual(document.getElementById('vcg-sexo').value, 'f', 'el sexo no llego a Cockcroft-Gault');

      // Y al reves: lo que se escribe dentro de una escala se guarda en la ficha.
      const edad = document.getElementById('vcg-edad');
      edad.value = '80';
      edad.dispatchEvent(new Event('input'));
      assertEqual(syncGet('rm:vpo:paciente', {}).edad, '80', 'la edad escrita en una escala no volvio a la ficha');

      // Y "Paciente nuevo" tambien se lleva la ficha.
      vpoEngine.nuevoPaciente();
      assertEqual(syncGet('rm:vpo:paciente', {}), {}, 'la ficha deberia vaciarse con el paciente nuevo');
    } finally {
      previas.forEach(([k, v]) => { if (v !== null) syncSet(k, v); });
      calcEngine.closeModal();
      caja.remove();
    }
  });

  test('VPO: la barra de pestañas se declara como tal y se recorre con el teclado', () => {
    // Eran cinco botones sueltos: quien usa un lector de pantalla no sabía cuántas pestañas
    // hay ni cuál está activa, y con el teclado habia que tabular por las cinco.
    const caja = document.createElement('div');
    document.body.appendChild(caja);
    const previas = [['rm:vpo:tab', syncGet('rm:vpo:tab', null)]];
    try {
      vpoEngine.mountVpo(caja);
      const barra = caja.querySelector('.vpo-tabbar');
      assertEqual(barra.getAttribute('role'), 'tablist', 'la barra deberia declararse como tablist');
      assert(barra.getAttribute('aria-label'), 'un tablist sin nombre no dice de que es');

      const pills = [...barra.querySelectorAll('.pill')];
      assertEqual(pills.length, 5);
      pills.forEach(pz => {
        assertEqual(pz.getAttribute('role'), 'tab', `'${pz.textContent}' no es un tab`);
        assert(pz.hasAttribute('aria-selected'), `'${pz.textContent}' no dice si esta activa`);
        assertEqual(pz.getAttribute('aria-controls'), pz.id.replace('vpo-tab-', 'vpo-pane-'),
          `'${pz.textContent}' no apunta a su panel`);
      });
      // Solo la activa entra en el orden de tabulacion.
      const activas = pills.filter(pz => pz.getAttribute('aria-selected') === 'true');
      assertEqual(activas.length, 1, 'deberia haber exactamente una pestana activa');
      assertEqual(activas[0].tabIndex, 0);
      assertEqual(pills.filter(pz => pz.tabIndex === 0).length, 1, 'el tabindex deberia ser rotatorio');

      // El panel visible se anuncia como panel y los ocultos quedan fuera.
      vpoEngine.showTab('ruta', { scroll: false });
      const panel = caja.querySelector('#vpo-pane-ruta');
      assertEqual(panel.getAttribute('role'), 'tabpanel');
      assertEqual(panel.getAttribute('aria-labelledby'), 'vpo-tab-ruta');
      assertEqual(panel.hidden, false);

      // Teclado: la flecha mueve y activa, Fin va a la ultima y se da la vuelta.
      barra.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
      assertEqual(caja.querySelector('.pill.active').id, 'vpo-tab-escalas', 'la flecha derecha deberia pasar a Escalas');
      barra.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
      assertEqual(caja.querySelector('.pill.active').id, 'vpo-tab-nota', 'Fin deberia ir a la ultima');
      barra.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
      assertEqual(caja.querySelector('.pill.active').id, 'vpo-tab-ruta', 'desde la ultima deberia dar la vuelta');
    } finally {
      previas.forEach(([k, v]) => { if (v !== null) syncSet(k, v); });
      caja.remove();
    }
  });

  test('VPO buscador: encuentra por nombre, por alias y por el grupo, como ofrece el campo', () => {
    // El placeholder ofrece buscar "fármaco, hábito o grupo", pero la etiqueta del grupo solo
    // vivía en el encabezado del acordeón: "esteroides" y "anticoagulantes" no devolvían nada.
    const f = q => vpoEngine.listaFarmacosHTML(q);
    assert(f('apixaban').includes('Apixabán'), 'la búsqueda debería ignorar los acentos');
    assert(f('stent').includes('Tiempos de espera tras ICP'), 'no encuentra por alias');
    assert(f('esteroides').includes('Corticoides sistémicos'), 'no encuentra por la etiqueta del grupo');
    assert(f('anticoagulantes').includes('Warfarina'), 'no encuentra el grupo de anticoagulantes');
    assert(f('zzz').includes('vpo-empty'), 'una búsqueda sin resultados debería decirlo');
    assert(vpoEngine.listaEstudiosHTML('cardiaca').includes('Electrocardiograma'),
      'los estudios tampoco encuentran por grupo');
  });

  test('VPO Gupta (falla respiratoria): abre sin estado séptico, que es el paciente programado', () => {
    // El valor preseleccionado es el que lee quien abre la escala para mirarla: si abre en
    // SIRS, el riesgo de entrada está inflado sin que nadie haya dicho que el paciente lo tenga.
    const campo = vpo('guptaprf').fields.find(f => f.name === 'sepsis');
    const porDefecto = campo.options.find(o => o.selected);
    assertEqual(porDefecto.value, 'none', 'la escala no debería abrir con un estado séptico puesto');
  });

  /* ---------------- Pintado de campos de calculadora (engine/calculators.js) ----------------
     El fallo que motiva estas pruebas estaba en el PINTADO, no en los datos: fieldHTML solo leia
     la forma {value, label} de una opcion, de modo que los 18 temas escritos con la forma corta
     {v, t} generaban <option value="undefined">undefined</option> en los 132 campos afectados, y
     compute() recibia la cadena "undefined". Ni compute() ni una prueba sobre los descriptores lo
     detectan: hay que probar el HTML que se genera. */
  const { fieldHTML } = await import('./engine/calculators.js');

  test('fieldHTML: un select en forma {value, label} se pinta con sus valores', () => {
    const html = fieldHTML({ type: 'select', id: 'p1', label: 'Prueba',
      options: [{ value: '2', label: 'Dos' }] });
    assert(html.includes('value="2"'), 'no conserva el value');
    assert(html.includes('>Dos<'), 'no conserva el label');
  });

  test('fieldHTML: una casilla con checked se pinta marcada', () => {
    assert(fieldHTML({ type: 'checkbox', id: 'p3', label: 'Prueba', checked: true }).includes(' checked'),
      'no pinta el atributo checked');
    assert(!fieldHTML({ type: 'checkbox', id: 'p4', label: 'Prueba' }).includes(' checked'),
      'pinta checked en una casilla que no lo pide');
  });

  test('fieldHTML: un select en forma corta {v, t} tambien se pinta (no "undefined")', () => {
    const html = fieldHTML({ type: 'select', id: 'p2', label: 'Prueba',
      options: [{ v: 'alterado', t: 'Confusion nueva' }] });
    assert(!html.includes('undefined'), 'pinta "undefined": la forma corta no se esta leyendo');
    assert(html.includes('value="alterado"'), 'no conserva el value de la forma corta');
    assert(html.includes('>Confusion nueva<'), 'no conserva el label de la forma corta');
  });

  const { registry: reg2, loadTopic: load2 } = await import('./topics/registry.js');
  const selectsQuePintanUndefined = [];
  for (const entry of reg2) {
    const tp = await load2(entry.id);
    (tp.calculators || []).forEach(c => {
      (c.fields || []).forEach(f => {
        if (f.type !== 'select') return;
        if (fieldHTML(f).includes('undefined')) {
          selectsQuePintanUndefined.push(`${entry.id}/${c.key}/${f.name || f.id}`);
        }
      });
    });
  }

  // Ojo: test() no hace await de fn(), asi que esta comprobacion se hace fuera y la prueba solo
  // afirma sobre el resultado ya calculado. Una prueba async aqui pasaria SIEMPRE.
  test('fieldHTML: ningun select de ningun tema registrado pinta "undefined"', () => {
    assertEqual(selectsQuePintanUndefined.length, 0,
      `campos que pintan "undefined": ${selectsQuePintanUndefined.slice(0, 5).join(', ')}`);
  });

  /* La etiqueta de un campo número, texto o select va en mayúsculas por CSS, y la mayúscula de
     "µ" se ve como una M latina: "µmol/L" se leía "MMOL/L" en 12 etiquetas de 10 temas (20 dic
     2026). El DOM y los datos decían "µ" y estaban bien; solo una captura lo mostraba. */
  test('fieldHTML: la µ de una etiqueta en mayúsculas conserva su forma', () => {
    const num = fieldHTML({ type: 'number', id: 'mu1', label: 'Homocisteína (µmol/L)' });
    assert(num.includes('<span style="text-transform:none">µ</span>mol/L'), 'la µ de un campo numérico no va protegida');
    const sel = fieldHTML({ type: 'select', id: 'mu2', label: 'Dímero D (\u03BCg/L)', options: [{ value: '', label: 'Elige' }] });
    assert(sel.includes('<span style="text-transform:none">\u03BC</span>g/L'), 'la mu griega de un select no va protegida');
    assert(fieldHTML({ type: 'number', id: 'mu3', label: 'Creatinina (mg/dL)' }).includes('<label>Creatinina (mg/dL)</label>'), 'una etiqueta sin µ no debería cambiar');
  });

  const { generalCalculators: generalesMu } = await import('./engine/general-calc.js');
  const { calculators: vpoMu } = await import('./protocols/vpo-calc.js');
  const etiquetasConMu = [], muSinProteger = [];
  const revisarMu = (donde, calcs) => (calcs || []).forEach(c => (c.fields || []).forEach(f => {
    if (!['number', 'select', 'text', undefined].includes(f.type) || !/[\u00B5\u03BC]/.test(f.label || '')) return;
    etiquetasConMu.push(`${donde}/${c.key}/${f.name || f.id}`);
    const m = fieldHTML(f).match(/<label>(.*?)<\/label>/);
    const resto = m ? m[1].replace(/<span style="text-transform:none">[\u00B5\u03BC]<\/span>/g, '') : '';
    if (!m || /[\u00B5\u03BC]/.test(resto)) muSinProteger.push(`${donde}/${c.key}/${f.name || f.id}`);
  }));
  for (const entry of reg2) revisarMu(entry.id, (await load2(entry.id)).calculators);
  revisarMu('general', generalesMu);
  revisarMu('vpo', vpoMu);

  test('fieldHTML: ninguna etiqueta de ningún tema pinta una µ que se lea M', () => {
    assert(etiquetasConMu.length >= 12, `el barrido solo ve ${etiquetasConMu.length} etiquetas con µ; debería ver las 13 conocidas`);
    assertEqual(muSinProteger.length, 0, `etiquetas con la µ sin proteger: ${muSinProteger.slice(0, 5).join(', ')}`);
  });

  /* ---------------- Integridad de esquema: temas registrados (topics/registry.js) ----------------
     Cada tema nuevo que se agregue a topics/registry.js pasa automáticamente por estas pruebas la
     próxima vez que se abra tests.html — atrapa campos faltantes/vacíos antes de que lleguen al
     usuario, sin necesidad de Node ni un framework de tipos. */
  const { registry, loadTopic } = await import('./topics/registry.js');

  const studyView = await import('./engine/study-view.js');

  /* ---- Buscador bajo demanda ----
     El indice obliga a cargar los 107 temas (243 modulos, 7.3 MB), asi que ya no se arma al
     arrancar sino la primera vez que alguien busca. El riesgo del cambio es silencioso: si nadie
     llama al cargador, el buscador no encuentra nunca nada y no hay error en ninguna consola. */
  test('buscador: la primera busqueda pide el indice, avisa que lo prepara y repinta al llegar', () => {
    const inp = document.createElement('input'); inp.id = 'search-input';
    const box = document.createElement('div'); box.id = 'search-results';
    document.body.append(inp, box);
    try {
      studyView.resetGlobalSearch();
      let pedidos = 0;
      studyView.setGlobalSearchLoader(() => { pedidos++; });
      inp.value = 'sofa';
      window.runSearch('sofa');
      assertEqual(pedidos, 1, 'la primera busqueda tiene que pedir el indice');
      assert(/Preparando/.test(box.innerHTML), 'mientras se arma, la caja tiene que decirlo');
      studyView.setGlobalSearch([{ label: 'SOFA', type: 'Escala', scope: 'Sepsis' }], () => {});
      assert(/SOFA/.test(box.innerHTML), 'al llegar el indice se repinta la busqueda que estaba esperando');
      window.runSearch('sofa');
      assertEqual(pedidos, 1, 'con el indice ya armado no se vuelve a pedir');
    } finally {
      inp.remove(); box.remove();
      studyView.resetGlobalSearch();
      studyView.setGlobalSearchLoader(null);
    }
  });

  // El modal del examen carga los 107 temas la primera vez de cada sesion. Si alguien vuelve a
  // poner el await por delante del pintado, el boton se queda otra vez quieto varios segundos
  // sin decir nada, que es como estaba y nadie lo nota leyendo el codigo.
  // El runner llama a cada prueba de forma SINCRONA (ver test() arriba): una prueba `async`
  // devolveria una promesa que nadie espera, asi que pasaria siempre aunque fallara. Por eso la
  // fuente se trae aqui fuera, como con fuenteApp y cssFuente.
  const fuenteExamen = await (await fetch('./engine/exam-mode.js?v=' + Date.now())).text();
  test('examen: el modal se abre ANTES de cargar el banco, no despues', () => {
    const fn = (fuenteExamen.split('async function openExamConfigModal')[1] || '').slice(0, 2500);
    assert(fn, 'no se encontro openExamConfigModal');
    const espera = fn.indexOf('Preparando el examen');
    const carga = fn.indexOf('await loadTopicPool');
    assert(espera !== -1, 'el modal ya no avisa de que esta preparando el banco');
    assert(carga !== -1 && espera < carga, 'la carga del banco volvio a ir antes de pintar nada');
  });

  test('buscador: olvidar el indice (cambio de sesion) hace que se vuelva a pedir', () => {
    const inp = document.createElement('input'); inp.id = 'search-input';
    const box = document.createElement('div'); box.id = 'search-results';
    document.body.append(inp, box);
    try {
      let pedidos = 0;
      studyView.setGlobalSearchLoader(() => { pedidos++; });
      studyView.setGlobalSearch([{ label: 'SOFA', type: 'Escala', scope: 'Sepsis' }], () => {});
      window.runSearch('sofa');
      assertEqual(pedidos, 0, 'con indice armado no se pide nada');
      studyView.resetGlobalSearch();
      window.runSearch('sofa');
      assertEqual(pedidos, 1, 'tras olvidarlo, la siguiente busqueda lo vuelve a pedir');
    } finally {
      inp.remove(); box.remove();
      studyView.resetGlobalSearch();
      studyView.setGlobalSearchLoader(null);
    }
  });

  // Antes se comparaba la frase entera contra el titulo: "sepsis tratamiento" daba cero, los
  // titulos de los temas no estaban y "CHA2DS2" no encontraba "CHA₂DS₂-VA".
  const IDX = [
    { label: 'Várices esofágicas', type: 'Complicación', scope: 'Cirrosis' },
    { label: 'SOFA', type: 'Escala', scope: 'Sepsis' },
    { label: 'Tratamiento inicial', type: 'Ficha', scope: 'Sepsis y choque séptico' },
    { label: 'CHA₂DS₂-VA', type: 'Escala', scope: 'Fibrilación auricular' },
    { label: 'Fibrilación auricular con respuesta rápida', type: 'Ficha', scope: 'Arritmias' },
    { label: 'Fibrilación auricular', type: 'Tema' },
    { label: 'Hipertensión secundaria', alias: 'Hiperaldosteronismo primario', type: 'Tema' }
  ];
  const buscados = q => studyView.buscarEnIndice(IDX, q).map(x => x.label);
  test('buscador: palabras en cualquier orden, contando el tema al que pertenecen', () => {
    assertEqual(buscados('sepsis tratamiento'), ['Tratamiento inicial']);
    assertEqual(buscados('tratamiento de la sepsis'), ['Tratamiento inicial']);
  });
  test('buscador: los subindices y las tildes no estorban', () => {
    assertEqual(buscados('CHA2DS2'), ['CHA₂DS₂-VA']);
    assertEqual(buscados('fibrilacion')[0], 'Fibrilación auricular');
  });
  test('buscador: el tema sale primero y tambien por su nombre en el temario', () => {
    assertEqual(buscados('fibrilación auricular')[0], 'Fibrilación auricular');
    assertEqual(buscados('hiperaldosteronismo'), ['Hipertensión secundaria']);
  });
  test('buscador: SOFA no sale dentro de "esofágicas" y lo que no existe da cero', () => {
    assertEqual(buscados('sofa'), ['SOFA']);
    assertEqual(buscados('zzzz'), []);
    assertEqual(buscados('  '), []);
  });
  test('buscador: la caja de Inicio encuentra temas sin esperar al indice completo', () => {
    const cont = document.createElement('div');
    cont.innerHTML = studyView.buscadorHTML('home-');
    document.body.append(cont);
    try {
      studyView.resetGlobalSearch();
      studyView.setGlobalSearchLoader(() => {});
      let abierto = null;
      studyView.setTopicSearch([{ label: 'Cefaleas', type: 'Tema' }], m => { abierto = m.label; });
      window.runSearch('cefalea', 'home-');
      const item = cont.querySelector('.search-item');
      assert(item && item.tagName === 'BUTTON', 'el resultado tiene que ser un boton, alcanzable con el teclado');
      assert(/Preparando/.test(cont.innerHTML), 'mientras llega el resto, tiene que decirlo');
      item.click();
      assertEqual(abierto, 'Cefaleas');
    } finally {
      cont.remove();
      studyView.resetGlobalSearch(); studyView.setGlobalSearchLoader(null); studyView.setTopicSearch([], null);
    }
  });
  test('buscador: un farmaco lleva a las fichas que lo usan, detras de lo que se llama asi', () => {
    const idx = [
      { label: 'Neumonía grave', texto: 'Cefepima o meropenem 1 g cada 8 h', type: 'Ficha', scope: 'Neumonía' },
      { label: 'Meropenem', type: 'Fármaco' },
      { label: 'Sepsis', type: 'Tema' }
    ];
    const r = studyView.buscarEnIndice(idx, 'meropenem');
    assertEqual(r.map(x => x.label), ['Meropenem', 'Neumonía grave']);
    assertEqual(r[1].type, 'En su tratamiento');
    assertEqual(studyView.buscarEnIndice(idx, 'neumonia meropenem').map(x => x.label)[0], 'Neumonía grave');
    assertEqual(studyView.buscarEnIndice(idx, 'penem'), []);
    assertEqual(studyView.buscarEnIndice(idx, 'tratamiento sepsis')[0].label, 'Sepsis');
  });

  // Boton "atras" del telefono. Un historial de mentira con la misma semantica que el del navegador.
  const { crearHistorial } = await import('./engine/historial.js');
  const historialDePrueba = () => {
    const pila = [null]; let i = 0, modal = false, fuera = false; const vistas = [];
    const historia = {
      pushState(s) { pila.splice(i + 1); pila.push(s); i++; },
      replaceState(s) { pila[i] = s; },
      back() { if (i === 0) { fuera = true; return; } i--; h.alVolver(pila[i]); }
    };
    const h = crearHistorial({ historia, mostrar: v => vistas.push(v.sec + (v.tema ? ':' + v.tema : '')), hayModal: () => modal, cerrarModal: () => { modal = false; } });
    h.iniciar({ sec: 'inicio' });
    return { h, vistas, atras: () => historia.back(), abrir: () => { modal = true; h.alAbrirModal(); }, cerrar: () => { modal = false; }, get modal() { return modal; }, get fuera() { return fuera; } };
  };
  test('atras: vuelve a la vista anterior y desde Inicio sale de la app', () => {
    const p = historialDePrueba();
    p.h.navegar({ sec: 'estudio', tema: 'sepsis' });
    p.h.navegar({ sec: 'estudio', tema: 'neumonia' });
    p.atras(); p.atras();
    assertEqual(p.vistas, ['estudio:sepsis', 'inicio']);
    assert(!p.fuera); p.atras(); assert(p.fuera, 'en Inicio, atras tiene que salir');
  });
  test('atras: con una ventana abierta la cierra y no cambia de vista', () => {
    const p = historialDePrueba();
    p.h.navegar({ sec: 'estudio', tema: 'sepsis' });
    p.abrir(); p.atras();
    assert(!p.modal); assertEqual(p.vistas, []);
    p.atras(); assertEqual(p.vistas, ['inicio']);
  });
  test('atras: una ventana cerrada con la ✕ no deja una pulsacion muerta', () => {
    const p = historialDePrueba();
    p.h.navegar({ sec: 'estudio', tema: 'sepsis' });
    p.abrir(); p.cerrar(); p.abrir(); p.cerrar();
    p.atras(); assertEqual(p.vistas, ['inicio']);
    p.abrir(); p.cerrar(); p.h.navegar({ sec: 'calc' });
    p.atras(); assertEqual(p.vistas, ['inicio', 'inicio']);
  });

  const { areasDeExamen, bloquesDe, armarMazo, limitesDelCaso } = await import('./engine/exam-mode.js');
  const casoEx = { type: 'cascade', vignette: 'V', explanation: 'E', steps: [1, 2, 3].map(n => ({ q: 'p' + n, options: ['a', 'b'], correct: 0 })) };
  const sueltaEx = i => bloquesDe({ q: 's' + i, options: ['a', 'b'], correct: 1 }, { topicId: 't', srsIndex: 10 + i });
  const bloqueEx = i => bloquesDe(casoEx, { topicId: 't', srsIndex: i });
  test('examen: un caso entra con todos sus pasos y conserva su identidad de repaso', () => {
    const b = bloqueEx(0);
    assertEqual(b.map(q => q.q), ['p1', 'p2', 'p3']);
    assert(b.every(q => questionId(q) === questionId(casoEx)), 'un paso cambio de id de repaso');
    assertEqual(bloquesDe({ q: 'sin opciones' }), []);
  });
  test('examen: el mazo tiene exactamente el numero pedido y nunca separa un caso', () => {
    const m = armarMazo([sueltaEx(0), bloqueEx(0), bloqueEx(1), sueltaEx(1)], 5);
    assertEqual(m.map(q => q.q), ['s0', 'p1', 'p2', 'p3', 's1'], 'el segundo caso no cabia y se salta');
    assertEqual(armarMazo([bloqueEx(0), bloqueEx(1)], 5).map(q => q.q), ['p1', 'p2', 'p3', 'p1', 'p2']);
    assertEqual(armarMazo([sueltaEx(0)], 20).length, 1);
    assertEqual(limitesDelCaso(m, 2), { ini: 1, fin: 3 });
    assertEqual(limitesDelCaso(m, 4), { ini: 4, fin: 4 });
    const dos = [...bloqueEx(0), ...bloqueEx(1)];
    assertEqual(limitesDelCaso(dos, 3), { ini: 3, fin: 5 }, 'dos casos seguidos no se mezclan');
  });
  test('examen: guardar y rehacer conserva los pasos, y un examen viejo sigue valiendo', () => {
    const cand = [...bloqueEx(0), ...sueltaEx(1)];
    const items = JSON.parse(JSON.stringify(enCurso.itemsDeExamen(cand)));
    assertEqual(enCurso.reconstruirMazo(items, cand).map(q => q.q), ['p1', 'p2', 'p3', 's1']);
    const viejo = [items[0].slice(0, 3), items[3]];
    assertEqual(enCurso.reconstruirMazo(viejo, cand).map(q => q.q), ['p1', 's1']);
  });
  const bloquesTemario = (await import('./topics/temario-index.js')).temarioBlocks;
  test('examen: todos los temas del registro caben en alguna area', () => {
    const ids = registry.map(t => t.id);
    const areas = areasDeExamen(bloquesTemario, ids);
    const cubiertos = new Set(areas.flatMap(a => a.ids));
    assertEqual(ids.filter(id => !cubiertos.has(id)), [], 'temas que ningun area incluye');
    assert(areas.every(a => a.ids.length && !/^[IVXLC]+\./.test(a.titulo)));
  });

  const calcMod = await import('./engine/calculators.js');
  test('calculadoras: el filtro busca por nombre y por tema, y esconde los grupos vacios', () => {
    const raiz = document.createElement('div');
    raiz.innerHTML = '<div id="calc-filtro-aviso"></div>'
      + '<section class="calc-grupo"><h3>Fibrilación Auricular</h3><div class="comp-card"><h4>CHA₂DS₂-VA</h4><p>x</p></div><div class="comp-card"><h4>HAS-BLED</h4><p>y</p></div></section>'
      + '<section class="calc-grupo"><h3>Sepsis</h3><div class="comp-card"><h4>SOFA</h4><p>z</p></div></section>';
    assertEqual(calcMod.filtrarCalculadoras(raiz, 'cha2ds2'), 1);
    assertEqual(raiz.querySelectorAll('.calc-grupo')[1].style.display, 'none');
    assertEqual(calcMod.filtrarCalculadoras(raiz, 'fibrilacion'), 2);
    assertEqual(calcMod.filtrarCalculadoras(raiz, 'zzz'), 0);
    assert(/Ninguna/.test(raiz.textContent));
    assertEqual(calcMod.filtrarCalculadoras(raiz, ''), 3);
  });

  // En la ficha la bibliografia queda detras del modal: la fuente tiene que abrirse alli mismo.
  test('citas: dentro de una ficha el numero abre su fuente bajo el campo y al repetir la cierra', () => {
    const modal = document.createElement('div'); modal.id = 'modal';
    const capa = document.createElement('div'); capa.id = 'overlay'; capa.append(modal);
    const raiz = document.createElement('div'); raiz.id = 'study-root'; raiz.style.display = 'none';
    document.body.append(raiz, capa);
    try {
      studyView.mountStudy({ meta: { id: 'rm-test-cita', titulo: 'T' }, definicionText: 'x', bibliografia: ['Fuente uno', 'Fuente dos'], content: { complicaciones: [] }, study: { quiz: [], flashcards: [] } });
      modal.innerHTML = '<div class="modal-field"><p>x<a class="cite-link" onclick="highlightBib(2)">2</a></p></div>';
      const a = modal.querySelector('a');
      a.click();
      assert(/Fuente dos/.test(modal.textContent), 'la fuente no se abrio en la ficha');
      a.click();
      assert(!modal.querySelector('.cite-nota'), 'el segundo toque tiene que cerrarla');
    } finally { raiz.remove(); capa.remove(); }
  });

  // El motor lee cada campo del DOM por su `id` y se lo entrega a compute() bajo su `name`. Si
  // falta uno de los dos, o se repite dentro de la misma calculadora, el dato no llega y la
  // pantalla se queda en "Completa todos los campos" sin ningun error. Paso en laberintitis: la
  // suite entera pasaba porque los casos llaman a compute() directamente, sin tocar la pantalla.
  const defectosDeCampos = calcs => {
    const malos = [];
    (calcs || []).forEach(c => {
      const campos = (c.fields || []).filter(f => f.type !== 'note');
      if (!campos.length) malos.push(`${c.key}: sin campos`);
      ['name', 'id'].forEach(k => {
        const vistos = new Set();
        campos.forEach((f, i) => {
          const v = f[k];
          if (typeof v !== 'string' || !v.trim()) malos.push(`${c.key}: campo ${i + 1} (${f.label || 'sin label'}) sin ${k}`);
          else if (vistos.has(v)) malos.push(`${c.key}: ${k} '${v}' repetido`);
          vistos.add(v);
        });
      });
    });
    return malos;
  };

  test('calculadoras: el detector de campos ve un name o un id que falta o se repite', () => {
    const calc = (...fields) => [{ key: 'x', fields }];
    const bien = { name: 'a', id: 'x-a', label: 'A', type: 'number' };
    assertEqual(defectosDeCampos(calc(bien, { type: 'note', text: 'nota' })), []);
    assertEqual(defectosDeCampos(calc({ ...bien, name: undefined })).length, 1, 'falta name');
    assertEqual(defectosDeCampos(calc({ ...bien, id: undefined })).length, 1, 'falta id');
    assertEqual(defectosDeCampos(calc(bien, { ...bien, id: 'x-b' })).length, 1, 'name repetido');
    assertEqual(defectosDeCampos(calc(bien, { ...bien, name: 'b' })).length, 1, 'id repetido');
  });

  test('calculadoras generales: cada campo tiene name e id propios', () => {
    assertEqual(defectosDeCampos(generalCalcMod.generalCalculators), []);
  });

  for (const entry of registry) {
    const topic = await loadTopic(entry.id);

    test(`esquema[${entry.id}]: carga sin errores y meta.id coincide con el registro`, () => {
      assert(topic, `loadTopic('${entry.id}') devolvió null`);
      assertEqual(topic.meta && topic.meta.id, entry.id);
    });

    // Inicio NO carga los temas: lee `accent` y `preguntas` de la entrada del registro, porque
    // cargar los 106 para leer dos campos costaba 208 peticiones y 7.3 MB antes de pintar. Esa
    // duplicacion solo es sostenible si algo la vigila: aqui se compara con la fuente de verdad,
    // que es el modulo del tema. Si falla al anadir preguntas, lo que hay que corregir es el
    // numero en topics/registry.js, no esta prueba.
    test(`esquema[${entry.id}]: accent y preguntas del registro coinciden con el modulo`, () => {
      assertEqual(entry.titulo, topic.meta && topic.meta.titulo, 'titulo');
      assertEqual(entry.accent, topic.meta && topic.meta.accent);
      assert(typeof entry.preguntas === 'number', `preguntas debe ser un numero en el registro, es ${typeof entry.preguntas}`);
      const real = ((topic.study && topic.study.quiz) || []).length;
      assertEqual(entry.preguntas, real);
    });

    // "Tus herramientas" guarda cada calculadora como 'calc:<tema>:<key>' y la vuelve a abrir
    // por esa referencia. Una key con caracteres raros no se puede fijar, y dos calculadoras con
    // la misma key en un tema harian que el atajo de la segunda abriera la primera.
    test(`esquema[${entry.id}]: sus calculadoras se pueden fijar en Tus herramientas`, () => {
      const keys = (topic.calculators || []).map(c => c.key);
      keys.forEach(k => assert(herr.parseRef(`calc:${entry.id}:${k}`), `la key '${k}' no forma una referencia valida`));
      assertEqual(keys.filter((k, i) => keys.indexOf(k) !== i), [], 'keys repetidas en el tema');
      assert(!keys.includes('notacombinada'), "'notacombinada' esta reservada para la nota combinada del tema");
    });

    // El progreso de repaso se guarda bajo un id derivado del enunciado (ver engine/quiz-srs.js).
    // Dos preguntas de un mismo tema con el mismo id compartirian caja y fecha sin que nada lo
    // delate: responder una marcaria la otra como respondida.
    // El examen simulado (engine/exam-mode.js) mete TODO el banco de cada tema en su mazo y
    // pinta `q.options.map(...)`. Una entrada sin opciones utilizables deja la pantalla del
    // examen en blanco con un TypeError: paso exactamente eso con los casos en cascada, que
    // guardan sus opciones dentro de `steps`, y al ser el 15% del banco el examen de 20
    // preguntas se rompia el 96% de las veces. Esta prueba vigila el contrato que el examen
    // necesita: toda entrada es o una pregunta suelta con opciones, o una cascada cuyo primer
    // paso las tiene.
    test(`esquema[${entry.id}]: toda entrada del banco es utilizable por el examen simulado`, () => {
      const malas = [];
      (topic.study.quiz || []).forEach((q, i) => {
        const usable = (o, c) => Array.isArray(o) && o.length >= 2 && typeof c === 'number' && c >= 0 && c < o.length;
        if (q.type === 'cascade') {
          const paso = (q.steps || [])[0];
          if (!paso || !usable(paso.options, paso.correct)) malas.push(`#${i} cascada sin primer paso utilizable`);
        } else if (!usable(q.options, q.correct)) {
          malas.push(`#${i} sin options/correct utilizables`);
        }
      });
      assert(malas.length === 0, malas.join(' | '));
    });

    // El examen filtra comparando `dificultad` con el value de su <select>. Con 'media' en vez de
    // 'intermedio', 365 preguntas de 19 temas no salian nunca al elegir "Intermedio", sin error.
    test(`esquema[${entry.id}]: la dificultad de cada pregunta es una que el examen sabe filtrar`, () => {
      const validas = ['facil', 'intermedio', 'dificil'];
      const malas = (topic.study.quiz || [])
        .map((q, i) => (validas.includes(q.dificultad) ? null : `#${i} "${q.dificultad}"`))
        .filter(Boolean);
      assert(malas.length === 0, malas.join(' | '));
    });

    test(`esquema[${entry.id}]: ninguna pregunta del banco comparte id de repaso con otra`, () => {
      const vistos = new Map();
      ((topic.study && topic.study.quiz) || []).forEach((q, i) => {
        const id = questionId(q);
        assert(!vistos.has(id), `las preguntas ${vistos.get(id)} y ${i} comparten id de repaso`);
        vistos.set(id, i);
      });
    });

    test(`esquema[${entry.id}]: cada campo de sus calculadoras tiene name e id propios`, () => {
      assertEqual(defectosDeCampos(topic.calculators), []);
    });
    // Un <option> se pinta leyendo {value,label} o la forma corta {v,t}. Si una opcion no
    // resuelve ninguna de las dos, el desplegable muestra "undefined" y compute() recibe la
    // cadena "undefined" en vez del valor: un fallo mudo que ni compute() ni el tally detectan,
    // porque solo aparece al pintar el campo. Aparecio en 132 campos de 18 temas.
    test(`esquema[${entry.id}]: toda opcion de un select resuelve value y label`, () => {
      (topic.calculators || []).forEach(c => {
        (c.fields || []).forEach(f => {
          if (f.type !== 'select' || !Array.isArray(f.options)) return;
          f.options.forEach((o, i) => {
            const value = o.value !== undefined ? o.value : o.v;
            const label = o.label !== undefined ? o.label : o.t;
            assert(value !== undefined, `${c.key}/${f.name || f.id} opcion ${i}: sin value ni v`);
            assert(label !== undefined, `${c.key}/${f.name || f.id} opcion ${i}: sin label ni t`);
          });
        });
      });
    });

    // El motor (readAll en engine/calculators.js) trata todo campo numerico como OBLIGATORIO salvo
    // que lleve required: false, y si falta uno no llega a llamar a compute(): muestra el
    // incompleteMsg. Un campo pensado como opcional sin esa marca deja la calculadora muda en
    // cuanto el usuario lo deja vacio, aunque compute() sepa manejar el null. Paso en siete
    // calculadoras de seis temas (la de adrenalina de soporte vital respondia "Elige el tipo de
    // ritmo" con el ritmo ya elegido). La etiqueta es el contrato con el usuario: si dice que el
    // campo es opcional, tiene que serlo.
    test(`esquema[${entry.id}]: un numerico que la etiqueta presenta como opcional lleva required: false`, () => {
      const OPCIONAL = /opcional|si se conoce|si la hay|^O |vac[ií]o|o bien|si no tienes/i;
      const mal = [];
      (topic.calculators || []).forEach(c => (c.fields || []).forEach(f => {
        if (f.type === 'number' && f.required !== false && OPCIONAL.test(f.label || '')) mal.push(`${c.key}/${f.name}`);
      }));
      assert(mal.length === 0, `campos opcionales que el motor exigira: ${mal.join(', ')}`);
    });

    // Dos temas escribieron el seguimiento como texto suelto y no traian `clinica`: el motor
    // pintaba seis tarjetas con titulo y nada debajo. Se mira el DOM, no el dato.
    test(`esquema[${entry.id}]: ninguna tarjeta sale vacia y la definicion no inventa su cita`, () => {
      const seg = topic.content && topic.content.seguimiento_intrahospitalario;
      assert(!seg || typeof seg === 'object', 'seguimiento_intrahospitalario debe ser un objeto, no una cadena');
      const raiz = document.createElement('div'); raiz.id = 'study-root'; raiz.style.display = 'none';
      const capa = document.createElement('div'); capa.id = 'overlay'; capa.style.display = 'none';
      document.body.append(raiz, capa);
      try {
        studyView.mountStudy(topic);
        const vacias = [...raiz.querySelectorAll('.card')].filter(c => {
          const h = c.querySelector(':scope > h3'), p = c.querySelector(':scope > p');
          return h && p && !p.textContent.trim();
        }).map(c => c.querySelector('h3').textContent);
        assertEqual(vacias, []);
        assert(!/undefined|\[object Object\]/.test(raiz.textContent), 'hay un "undefined" o un objeto pintado');
        const citas = raiz.querySelectorAll('#definicion .card .cite-link').length;
        const declaradas = topic.definicionCite || (topic.bibliografia.length === 1 ? [1] : []);
        const delAutor = ((topic.definicionText || '').match(/class="cite-link"/g) || []).length;
        assertEqual(citas, delAutor + new Set(declaradas).size, 'citas de la definicion');
      } finally { raiz.remove(); capa.remove(); }
    });

    // Los `estigmas` admiten dos formas historicas, { s, p, desc } y { nombre, descripcion }, y el
    // motor solo leia la primera: la seccion de signos clasicos de 14 temas pintaba "undefined" en
    // el nombre y en el porcentaje de cada fila, y el modal del estigma salia entero en
    // "undefined". No lo detectaba ninguna prueba porque los datos estaban bien; lo que estaba mal
    // era el render. Se comprueba sobre la FILA YA RENDERIZADA, no sobre el objeto del tema.
    test(`esquema[${entry.id}]: las filas de estigmas se pintan sin "undefined"`, () => {
      const estigmas = topic.estigmas || [];
      const malas = estigmas
        .map((e, i) => [i, studyView.estigmaRowHTML(e, i)])
        .filter(([, html]) => /undefined/.test(html));
      assert(malas.length === 0,
        `${malas.length} de ${estigmas.length} filas de estigmas pintan "undefined" ` +
        `(¿el tema usa una forma que el motor no normaliza?): ${malas.length ? malas[0][1].slice(0, 160) : ''}`);
      const sinTexto = estigmas.filter(e => !studyView.normalizeEstigma(e).s.trim());
      assert(sinTexto.length === 0, `${sinTexto.length} estigma(s) sin nombre legible`);
      const sinDesc = estigmas.filter(e => !studyView.normalizeEstigma(e).desc.trim());
      assert(sinDesc.length === 0, `${sinDesc.length} estigma(s) sin descripción: el modal saldría vacío`);
    });

    test(`esquema[${entry.id}]: meta.titulo no está vacío`, () => {
      assert(topic.meta && topic.meta.titulo && topic.meta.titulo.trim().length > 0, 'meta.titulo vacío o ausente');
    });
    test(`esquema[${entry.id}]: definicionText no está vacío`, () => {
      assert(topic.definicionText && topic.definicionText.trim().length > 0, 'definicionText vacío o ausente');
    });
    test(`esquema[${entry.id}]: tiene al menos 1 referencia bibliográfica`, () => {
      assert(Array.isArray(topic.bibliografia) && topic.bibliografia.length > 0, 'bibliografia vacía o ausente');
    });
    test(`esquema[${entry.id}]: categories no está vacío`, () => {
      assert(Array.isArray(topic.categories) && topic.categories.length > 0, 'categories vacío o ausente');
    });
    test(`esquema[${entry.id}]: tiene al menos 1 pregunta de quiz`, () => {
      assert(Array.isArray(topic.study.quiz) && topic.study.quiz.length > 0, 'study.quiz vacío o ausente');
    });
    test(`esquema[${entry.id}]: tiene al menos 1 flashcard`, () => {
      assert(Array.isArray(topic.study.flashcards) && topic.study.flashcards.length > 0, 'study.flashcards vacío o ausente');
    });
    // El motor lee `front` y `back` (engine/flashcard-deck.js y engine/study-view.js); el quiz, en
    // cambio, usa `q`, así que copiar la forma del quiz a las tarjetas es el error natural. Tres temas
    // publicados salieron con { q, a } y pintaron "undefined" en las dos caras de 153 tarjetas
    // (corregido en b0396f7): la prueba de arriba solo miraba que el arreglo no estuviera vacío.
    test(`esquema[${entry.id}]: cada tarjeta de repaso tiene texto en las dos caras`, () => {
      const cards = Array.isArray(topic.study.flashcards) ? topic.study.flashcards : [];
      const texto = v => typeof v === 'string' && v.trim().length > 0;
      const malas = cards
        .map((c, i) => ({ i, c }))
        .filter(({ c }) => !c || typeof c !== 'object' || !texto(c.front) || !texto(c.back))
        .map(({ i, c }) => `${entry.id} / tarjeta ${i} (claves: ${c && typeof c === 'object' ? (Object.keys(c).join(', ') || 'ninguna') : typeof c})`);
      assert(malas.length === 0, `tarjetas sin front o sin back: ${malas.slice(0, 5).join(' | ')}`);
    });
    test(`esquema[${entry.id}]: cada complicación (si hay) tiene "nombre"`, () => {
      const comps = topic.content.complicaciones || [];
      assert(comps.every(c => c.nombre && c.nombre.trim().length > 0), 'hay una complicación sin "nombre"');
    });
    // La barra de navegación del tema se construye con `categories.map(c => ...c.id...c.label)`.
    // Escrita como array de cadenas (`['Definición', ...]`), el usuario ve siete botones que dicen
    // "undefined" y no llevan a ninguna parte: pasó en los 14 temas de Hematología.
    test(`esquema[${entry.id}]: categories son objetos {id, label} con id de sección real`, () => {
      const SECCIONES = ['definicion', 'diagnostico', 'clasificacion', 'complicaciones',
        'seguimiento', 'autoevaluacion', 'bibliografia'];
      const cats = topic.categories || [];
      assert(cats.length > 0, 'categories vacío o ausente');
      const malas = cats.filter(c => !c || typeof c !== 'object' || !c.id || !c.label);
      assert(malas.length === 0, `categories con forma incorrecta (¿array de cadenas?): ${JSON.stringify(cats.slice(0, 3))}`);
      const huerfanas = cats.map(c => c.id).filter(id => !SECCIONES.includes(id));
      assert(huerfanas.length === 0,
        `categories apunta a secciones que el motor no genera: ${huerfanas.join(', ')}. ` +
        'Los estigmas y la biopsia se pintan DENTRO de Diagnóstico, no en sección propia.');
    });
    // Las citas se numeran DESDE 1: la bibliografía se pinta con id="bib-1"…"bib-N" y etiqueta
    // [1]…[N]. Un tema escrito desde 0 deja la cita `0` como enlace muerto y corre todas las demás
    // una referencia: el alumno pincha y aterriza en el artículo equivocado. Pasó en 28 temas.
    test(`esquema[${entry.id}]: los índices de cita están en el rango 1..N de la bibliografía`, () => {
      const n = (topic.bibliografia || []).length;
      const fuera = [];
      const revisa = (donde, v) => {
        if (!Array.isArray(v)) return;
        for (const i of v) if (!Number.isInteger(i) || i < 1 || i > n) fuera.push(`${donde}: ${i}`);
      };
      for (const [k, v] of Object.entries(topic.compCites || {})) {
        if (Array.isArray(v)) revisa(`compCites["${k}"]`, v);
        else if (v && typeof v === 'object') for (const [campo, w] of Object.entries(v)) revisa(`compCites["${k}"].${campo}`, w);
      }
      for (const [k, v] of Object.entries(topic.escalaRefs || {})) revisa(`escalaRefs["${k}"]`, v);
      for (const [k, v] of Object.entries(topic.diagCites || {})) revisa(`diagCites.${k}`, v);
      revisa('clasificacionCite', topic.clasificacionCite);
      revisa('seguimientoCite', topic.seguimientoCite);
      assert(fuera.length === 0, `índices fuera de 1..${n} (¿escritos desde 0?): ${fuera.slice(0, 6).join(' | ')}`);
    });
    // `escalaCalc` conecta el botón "Calcular" de la tabla de escalas con una calculadora del tema.
    // Si la clave no existe, el botón no hace nada y el fallo es silencioso.
    // El cuadro de cierre de una cascada interpola `item.explanation`. Sin explicación de caso NI
    // por paso, el alumno termina el caso sin ninguna retroalimentación (y antes de la guarda del
    // motor leía literalmente la palabra "undefined").
    test(`esquema[${entry.id}]: cada cascada deja alguna explicación al terminar`, () => {
      const mudas = (topic.study.quiz || [])
        .filter(q => q.type === 'cascade')
        .filter(q => !q.explanation && !(q.steps || []).some(s => s.explanation))
        .map(q => (q.vignette || '').slice(0, 50));
      assert(mudas.length === 0, `cascada(s) sin explicación de caso ni de paso: ${mudas.join(' | ')}`);
    });
    test(`esquema[${entry.id}]: escalaCalc apunta a calculadoras que existen`, () => {
      const claves = (topic.calculators || []).map(c => c.key);
      const rotas = Object.entries(topic.escalaCalc || {}).filter(([, v]) => !claves.includes(v));
      assert(rotas.length === 0, `escalaCalc sin calculadora: ${rotas.map(([k, v]) => `${k} -> ${v}`).join(' | ')}`);
    });
    // study-view.js interpola estos campos directo en las tablas de Diagnóstico y Clasificación.
    // Si a una fila le falta uno, el usuario ve la palabra "undefined" en la celda: pasó con el
    // `cutoff` de 3 filas de no_invasivos, visible en producción hasta que se buscó a mano.
    test(`esquema[${entry.id}]: las filas de las tablas no dejan celdas "undefined"`, () => {
      const d = topic.content.diagnostico || {};
      const cl = topic.content.clasificacion || {};
      const faltan = [];
      const revisar = (filas, campos, etiqueta, nombreDe) => (filas || []).forEach(f => campos
        .filter(k => f[k] === undefined)
        .forEach(k => faltan.push(`${etiqueta} "${nombreDe(f)}" sin ${k}`)));
      revisar(d.laboratorio, ['prueba', 'utilidad'], 'laboratorio', f => f.prueba);
      revisar(d.etiologicos, ['prueba', 'utilidad'], 'etiológicos', f => f.prueba);
      revisar(d.no_invasivos, ['metodo', 'interpretacion', 'cutoff'], 'no invasivos', f => f.metodo);
      revisar(d.imagen, ['modalidad', 'hallazgos'], 'imagen', f => f.modalidad);
      revisar(cl.escalas, ['nombre', 'componentes', 'formula', 'interpretacion'], 'escala', f => f.nombre);
      assert(faltan.length === 0, faltan.join(' | '));
    });
  }

  /* ---------------- Trinquete de atribucion de citas ----------------
     La regla minima (ver .claude/atribucion-citas.md): criterios_dx, laboratorio y
     tx_farmacologico llevan cita en compCites siempre que tengan contenido. Son los tres campos
     donde una afirmacion sin fuente pesa mas junto a la cama del paciente.

     Esto es un TRINQUETE, no una exigencia del 100%: quedan 131 huecos repartidos en 15 temas y
     cerrarlos es trabajo de leer fuentes, no de script. Lo que la prueba garantiza es que el
     trabajo hecho no se desande. Al cerrar un bloque hay que SUBIR estos dos valores; si la
     prueba falla por lo contrario, es que una cita se perdio.

     Por que un trinquete y no un umbral fijo: el apartado 2.6 del informe pedia "21 temas con
     menos de 8 citas", y perseguir ese numero solo producia relleno. `urticaria` llego a citar la
     guia de psoriasis y la de Stevens-Johnson sin que el tema hablara de ninguna de las dos. Una
     cita equivocada es peor que un hueco, asi que la prueba premia atribuir, no acumular. */
  const ATRIB_REGLA = ['criterios_dx', 'laboratorio', 'tx_farmacologico'];

  // Los temas que TODAVIA tienen huecos, con su maximo tolerado. Todo tema que no este aqui debe
  // estar a cero. Al cerrar huecos hay que BAJAR el numero; si una prueba falla por lo contrario,
  // es que una cita se perdio. La lista se vacia sola a medida que avanza el trabajo.
  // El 2/11/2026, de 131 huecos a 111, en dos pasadas el mismo dia.
  //
  // La primera cerro 23 verificando cada cita contra los PDF de Bibliografia/ por RECUENTO de
  // apariciones de los terminos del campo. La segunda releyo los 11 pasajes en los que la cita se
  // habia inferido de que los terminos coincidieran, y **quito 3 que el pasaje no sostenia**: la
  // midodrina de la ascitis refractaria (el ensayo que cita la guia no mostro diferencia, y la
  // recomienda solo en el sindrome hepatorrenal con eficacia baja) y el `laboratorio` de la
  // dopamina y de la dobutamina (en Surviving Sepsis la arritmia es un desenlace de ensayo, no una
  // recomendacion de monitorizar). El detalle de cada una esta en los comentarios de su content.js.
  //
  // De ahi que esta marca bajara de 1964 a 1961, y es la unica razon por la que puede bajar: citas
  // retiradas por equivocadas, no huecos nuevos. El trinquete no sabe distinguirlas, asi que si
  // alguien vuelve a bajarla tiene que escribir aqui por que, con la frase de la fuente que lo
  // justifica. Sin ese motivo escrito, una bajada es una regresion.
  //
  // Una TERCERA pasada el mismo dia subio a 1962: el autor decidio arreglar el TEXTO de la ascitis
  // refractaria en vez de borrar la conducta (la midodrina se queda, con lo que el ensayo encontro
  // y lo que no), y con el campo ajustado a la fuente su cita volvio a ser defendible. De paso, el
  // matiz del tren de cuatro de la guia de bloqueo neuromuscular ("en contra de usarlo solo en
  // infusion continua") se puso en los SEIS sitios del tema que lo mencionan, no solo en los dos
  // que lo citaban: arreglar dos habria dejado el tema contradiciendose.
  // Al cerrar un bloque se aprietan los dos numeros. 2/11/2026, tercera tanda: 23 huecos menos
  // (110 -> 87) con fuentes LEIDAS, no deducidas; `anemia-aplasica` sale de la lista porque queda
  // a cero y pasa a exigirsele cero como a los demas. Lo que no se cerro esta explicado tema por
  // tema en la cabecera de su content.js y en .claude/atribucion-citas.md: casi todo depende de
  // una fuente que no esta en Bibliografia/ ni abierta en PMC.
  const ATRIB_PENDIENTES = {
    'sepsis': 1, 'valoracion-preoperatoria': 1, 'anemia-ferropenica': 1,
    'miocardiopatias': 3, 'anemia-megaloblastica': 3, 'anemia-enfermedad-cronica': 3,
    'debilidad-adquirida-uci': 2, 'eccemas': 3, 'sindromes-mielodisplasicos': 5,
    'anemias-hemoliticas-hereditarias': 6, 'sindromes-mieloproliferativos': 8,
    'anemias-hemoliticas-adquiridas': 12, 'vasopresores-sedantes': 14,
    'cirrosis-hepatica': 22
  };
  // 3/11/2026: +33 al nacer `endocarditis-infecciosa` (modulo 121), que entra a cero huecos. Sus
  // 11 fichas llevan los tres campos de la regla minima citados contra la ESC 2023, que es un
  // documento unico que cubre diagnostico, microbiologia, antibioticos, cirugia y seguimiento.
  // 18/11/2026: +33 al nacer `espirometria`, tambien a cero huecos: 13 fichas con criterios_dx y
  // laboratorio citados (26) mas las 7 que tienen campo de farmacos (7).
  // 19/11/2026: +36 al nacer `insuficiencia-cardiaca`, a cero huecos: 12 fichas con los tres
  // campos de la regla minima citados contra la ESC 2021, la AHA 2022 o la Definicion Universal.
  // 21/11/2026: +36 al nacer `cardiopatia-isquemica`, a cero huecos: 12 fichas citadas contra la
  // ESC 2023 de SCA, la ESC 2024 de SCC, la ACC/AHA 2025 o la AHA 2017 de choque cardiogenico.
  // 22/11/2026: +42 al nacer `fibrilacion-auricular`, a cero huecos: 14 fichas citadas contra la
  // ESC 2024 de FA o la ACC/AHA 2023 de FA.
  // 29/11/2026: +42 al nacer `vih-oportunistas` (modulo 122), a cero huecos: 14 fichas citadas contra
  // la guia de antirretrovirales de la HHS (27/05/2026) y los capitulos de la guia de oportunistas.
  // 29/11/2026: +35 al nacer `enfermedad-tromboembolica-venosa`, a cero huecos: 12 fichas citadas
  // contra la AHA/ACC 2026 de TEP, la CHEST 2021 o la SVS 2023 (el laboratorio de la trombosis
  // superficial es "No aplica." y no cuenta).
  // 04/12/2026: +39 al nacer `pericarditis-miocarditis`, a cero huecos: 13 fichas citadas contra la
  // ESC 2025 de miocarditis y pericarditis, la unica fuente del tema.
  // 04/12/2026: +39 al nacer `arritmias`, a cero huecos: 15 fichas citadas contra la ESC 2021 de
  // estimulacion, la ESC 2022 de arritmias ventriculares o la AHA 2025 de soporte vital avanzado.
  // 04/12/2026: +39 al nacer `valvulopatias`, a cero huecos: 15 fichas citadas contra la ESC/EACTS
  // 2021 de valvulopatias o la OMS 2024 de fiebre reumatica.
  // 05/12/2026: +45 al nacer `hta-secundaria`, a cero huecos: 16 fichas citadas contra la ESC 2024 o la
  // AHA/ACC 2025 de HTA, la Endocrine Society 2016 de hiperaldosteronismo, la ESE 2023 de
  // incidentaloma, la Pituitary Society 2021 de Cushing o la KDIGO 2021 de PA en la ERC (el
  // laboratorio y el tratamiento de la coartacion y el tratamiento de tiroides son "No aplica.").
  // 05/12/2026: +40 al nacer `lupus-eritematoso-sistemico`, a cero huecos: 14 fichas citadas contra la
  // EULAR 2024 de LES, los criterios EULAR/ACR 2019, la KDIGO 2021 de nefritis lupica, la EULAR 2017
  // de salud de la mujer o la EULAR 2019 de SAF (el laboratorio del dano por glucocorticoides y el de
  // la toxicidad de la ciclofosfamida son "No aplica.").
  // 06/12/2026: +45 al nacer `equilibrio-acido-base`, a cero huecos: 15 fichas citadas contra Berend
  // 2018, la guia francesa de acidosis metabolica (Jung 2019), Do 2022, Palmer 2021, Kraut y Mullins
  // 2018, Palmer y Clegg 2020, la ADA/EASD 2024, la SSC 2026, la ERS/ATS 2017 de VNI o la KDIGO 2024.
  // 06/12/2026: +3 por la ficha "Cor pulmonale" de `hipertension-pulmonar`, citada campo por campo
  // contra la ESC/ERS 2022 de HP, GOLD 2027 y Rubin 2018.
  // 06/12/2026: +38 al nacer `vacunacion-adulto`, a cero huecos: 16 fichas citadas contra el esquema
  // de los CDC/ACIP 2025 para adultos (enmendado en abril de 2026), con la pagina de cada regla.
  // 06/12/2026: +34 al nacer `factores-riesgo-cardiovascular`, a cero huecos: 13 fichas citadas
  // contra la guia AHA/ACC/ADA/ASN 2026 del sindrome CKM y la USPSTF 2022 de estatinas, con la
  // pagina y la frase de cada umbral (la ficha de estilo de vida no tiene los tres campos).
  // 06/12/2026: +19 al nacer `caidas-fragilidad-sarcopenia`, a cero huecos: 12 fichas citadas contra
  // las World Falls Guidelines 2022, EWGSOP2 2019, la ICFSR de fragilidad 2019 y de sarcopenia 2018
  // y Beers 2023, con la pagina y la frase de cada recomendacion (las fichas que no tienen alguno de
  // los tres campos lo omiten en lugar de rellenarlo).
  // 06/12/2026: +21 al nacer `valoracion-geriatrica-integral`, a cero huecos: 14 fichas citadas
  // contra la guia S3 alemana de VGI (Kumlehn 2025), ASCO 2023, ONCODAGE y la CFS 2.0, con la
  // pagina, la tabla o la recomendacion y la frase de cada umbral.
  // 10/12/2026: +24 al nacer `gota-cristales`, a cero huecos: 9 fichas citadas contra la ACR 2020
  // de gota, los criterios ACR/EULAR 2015 de gota y 2023 de CPPD, y el resumen de la EULAR 2011 de
  // CPPD (la ficha de hipersensibilidad al alopurinol no tiene criterios_dx y la de brotes al iniciar
  // solo tiene tx_farmacologico: la guia no da mas, y las fichas omiten el campo en lugar de rellenarlo).
  // 10/12/2026: +34 al nacer `cardiopatias-congenitas-adulto`, a cero huecos: 12 fichas citadas
  // contra la guia ACC/AHA/HRS/ISACHD/SCAI 2025 (Gurvitz). Fallot y Ebstein no llevan
  // tx_farmacologico: la guia no da tratamiento farmacologico propio de esas lesiones.
  // 10/12/2026: +33 al nacer `vasculitis-sistemicas`, a cero huecos: 11 fichas citadas contra las
  // guias ACR/VF 2021 de vasculitis ANCA y de arteritis de celulas gigantes y Takayasu, y la KDIGO
  // 2021 (capitulos 2 y 9). Los criterios ACR/EULAR 2022 no estan en fuente abierta y no se citan.
  // 12/12/2026: +32 al nacer `antifosfolipido-sjogren`, a cero huecos: 11 fichas citadas contra la
  // EULAR 2019 de SAF, la EULAR 2020 del Sjogren y los criterios ACR/EULAR 2016 del Sjogren. La ficha
  // de sequedad tiene laboratorio "No aplica.": la guia no pide ninguna prueba de laboratorio para ella.
  // 12/12/2026: +21 al nacer `esclerosis-sistemica`, a cero huecos: 10 fichas citadas contra la EULAR
  // 2023 de esclerosis sistemica (Del Galdo 2025), la revision del Raynaud (Wigley 2016) y los criterios
  // ACR/EULAR 2013. Varias fichas de organo no llevan laboratorio ni criterios_dx: la guia es de
  // tratamiento y no los da, y las fichas omiten el campo en lugar de rellenarlo.
  // 12/12/2026: +23 al nacer `fiebre-origen-desconocido`, a cero huecos: 11 fichas citadas contra la
  // revision de Haidar y Singh 2022 (NEJM) y la de Wright y Auwaerter 2020 (OFID). Las fichas de causa y
  // de poblacion omiten los campos que las revisiones no dan, en lugar de rellenarlos.
  // 12/12/2026: +21 al nacer `osteoartritis-artritis-septica`, a cero huecos: 12 fichas citadas contra
  // la OARSI 2019, la revision de Katz 2021 (JAMA), la guia SANJO 2023 y Thomsen 2006 (NEJM). No hay
  // criterios de clasificacion de la osteoartritis en fuente abierta: el diagnostico se cita a Katz.
  // 12/12/2026: +12 al nacer `lumbalgia-hernia-canal-estrecho`, a cero huecos: 12 fichas citadas contra
  // la guia del ACP 2017, Katz 2022 (JAMA), Downie 2013 (BMJ), Kogl 2024 (Dtsch Arztebl) y Liu 2023 (BMJ).
  // Ninguna ficha tiene `laboratorio`: las fuentes no piden estudios de rutina en la lumbalgia.
  // 13/12/2026: +14 al nacer `artritis-reumatoide`, a cero huecos: 12 fichas citadas contra la EULAR 2022
  // (Smolen, Ann Rheum Dis 2023), el ACR 2021 (Fraenkel) y los criterios ACR/EULAR 2010 con su rendimiento
  // (Neogi 2010, Sakellariou 2013, SAVE, Kennish 2012, ARCTIC).
  // 13/12/2026: +12 al nacer `espondiloartritis`, a cero huecos: 12 fichas citadas contra la ASAS-EULAR 2022
  // (Ramiro, Ann Rheum Dis 2023), los criterios ASAS 2009 (Rudwaleit, Sieper) y su rendimiento (Hamilton 2015,
  // Dubreuil 2017), y los cortes del ASDAS (Chen 2022).
  // 13/12/2026: +13 al nacer `fibromialgia-partes-blandas`, a cero huecos: 12 fichas citadas contra la EULAR
  // 2017 de fibromialgia (Macfarlane), los criterios de 2016 (Wolfe 2019, Wolfe y Rasker 2021, Fitzcharles
  // 2012), el trocánter mayor (Pianka 2021), la tendinopatía (Challoumas 2020) y la bursitis olecraniana
  // séptica (Beyde 2022).
  // 13/12/2026: +21 al nacer `miopatias-inflamatorias`, a cero huecos: 13 fichas citadas contra los criterios
  // EULAR/ACR 2017 (Lundberg), la guía de la BSR 2022 (Oldroyd), la guía IMACS 2023 de cribado de cáncer, la guía
  // de la BSR 2026 de enfermedad intersticial (Rodziewicz) y la revisión de anticuerpos de Halilu 2022.
  // 13/12/2026: +35 al nacer `infecciones-transmision-sexual`, a cero huecos: 15 fichas citadas contra la guía
  // de los CDC de tratamiento de las ITS 2021 (Workowski) y la de doxiciclina posexposición 2024 (Bachmann).
  // 13/12/2026: +28 al nacer `infecciones-piel-tejidos-blandos`, a cero huecos: 12 fichas citadas contra la
  // guía de la IDSA 2014 (Stevens) y, en el absceso drenado, los ensayos con placebo de Talan 2016 y Daum 2017.
  // 13/12/2026: +36 al nacer `candidosis`, a cero huecos: 14 fichas citadas contra la guía de la IDSA de
  // candidiasis 2016 (Pappas) y, en la boca, el esófago y la vagina, la guía de oportunistas en el VIH de 2024.
  // 13/12/2026: +39 al nacer `enfermedades-transmitidas-vectores`, a cero huecos: 13 fichas citadas contra la
  // guía de arbovirosis de la OMS 2025, las guías de paludismo de la OMS 2024, la guía de leishmaniasis de la
  // OPS 2022 y, para la clínica y el diagnóstico de la leishmaniasis, la guía de oportunistas en el VIH de 2024.
  // 14/12/2026: +36 al nacer `zoonosis-bacterianas-clasicas`, a cero huecos: 12 fichas citadas contra la revisión de
  // brucelosis de Qureshi 2023 y el consenso de Ioannina 2007, el Primer de fiebre tifoidea de Meiring 2023, la
  // revisión de leptospirosis de Lee 2026 con el ensayo de McClain 1984, y la de tétanos de Sudarshan 2025 con Duong 2020.
  // 15/12/2026: +42 al nacer `parasitosis-intestinales-tisulares`, a cero huecos: 14 fichas citadas contra la revisión de
  // amibiasis de Haque 2003, las de giardiasis de Hemphill 2019 y Lalle 2018, la guía de geohelmintos de la OMS 2017, la
  // revisión de Strongyloides de Czeresnia 2022, la guía IDSA/ASTMH de neurocisticercosis 2018 y la de triquinosis de Mitic 2026.
  // 16/12/2026: +24 al nacer `lepra`, a cero huecos: 8 fichas citadas contra la guía de la OMS de 2018 (diagnóstico,
  // poliquimioterapia, resistencia y profilaxis), las revisiones de Chen 2022 y Froes Junior 2025 (reacciones, pruebas y
  // efectos adversos) y el resumen de la revisión Cochrane de Van Veen 2016 sobre los corticoides en el daño neural.
  // 16/12/2026: +27 al nacer `infecciones-tracto-urinario`, a cero huecos: 9 fichas citadas contra la guía IDSA/ESCMID de
  // 2011, la guía coreana de la ITU comunitaria de Kang 2018, la guía IDSA 2024 de gramnegativos resistentes, la guía de
  // guías de la ITU recurrente de Kwok 2022 y la guía APSIC 2023 de la ITU asociada a sonda.
  // 19/12/2026: +27 al nacer `infecciones-osteoarticulares`, a cero huecos: 9 fichas citadas contra la guía IDSA 2015 de la
  // osteomielitis vertebral nativa, la guía práctica IWGDF 2023, la definición EBJIS 2021, las revisiones de Izakovicova
  // 2019 y Li 2018 de la infección protésica, el consenso de la infección relacionada con fractura (Metsemakers 2020 y
  // Depypere 2020) y los resúmenes de los ensayos de Bernard, DATIPO, OVIVA, Tone y Gariani.
  // 20/12/2026: +30 al nacer `infecciones-neutropenico-trasplantado`, a cero huecos: 10 fichas citadas contra la guía IDSA
  // de fiebre y neutropenia (Freifeld 2011), la guía de prevención en el trasplante hematopoyético de Tomblyn 2009, la serie
  // ASTCT 2 de aspergilosis (Dadwal 2021), el consenso GETH-TC de citomegalovirus (Piñana 2024), la guía AST de neumonía en
  // el órgano sólido (Dulek 2019) y la revisión de Guenette y Husain 2019.
  // 20/12/2026: +21 al nacer `citomegalovirus-toxoplasmosis`, a cero huecos: 7 fichas citadas (Kotton 2025, ECCI 2024, Peyron 2019).
  // 20/12/2026: +33 al nacer `micosis-endemicas-oportunistas`, a cero huecos: 11 fichas citadas contra la guía IDSA 2016
  // de coccidioidomicosis (Galgiani), la revisión abierta de la histoplasmosis pulmonar de Barros 2023 y los capítulos de
  // histoplasmosis y coccidioidomicosis de la guía de oportunistas del VIH. La actualización IDSA 2025 de histoplasmosis
  // quedó fuera por su cláusula contra el software.
  // 22/12/2026: +3 por la ficha de la miocardiopatía no dilatada del ventrículo izquierdo (ESC 2023, Arbelo), a cero huecos.
  // 22/12/2026: +27 al nacer `hemorragia-digestiva`, a cero huecos: 12 fichas citadas contra las guías ACG de la hemorragia
  // alta (Laine 2021) y la baja (Sengupta 2023), la ACG-CAG de antitrombóticos (Abraham 2022), el consenso internacional
  // de Barkun 2019, la guía AASLD de hipertensión portal (Kaplan 2024) y la ACG de H. pylori (Chey 2024).
  // 23/12/2026: +39 al nacer `hepatitis-virales`, a cero huecos: 13 fichas citadas contra la guía AASLD/IDSA de hepatitis B
  // de 2025, la AASLD de 2018, la AASLD-IDSA de hepatitis C v2023.1, el ACIP 2020 de hepatitis A y revisiones de StatPearls.
  // 23/12/2026: +39 al nacer `hepatopatia-alcohol-masld`, a cero huecos: 13 fichas citadas contra la guía AASLD 2020 y la ACG
  // 2024 de hepatopatía por alcohol, la AASLD 2023 y la EASL-EASD-EASO 2024 de MASLD, y la ficha técnica del resmetirom.
  // 23/12/2026: +42 al nacer `hepatotoxicidad-farmacos`, a cero huecos: 14 fichas citadas contra la guía ACG 2021 y la AASLD 2023 de
  // daño hepático por fármacos, la SITC 2021, la guía australiana de paracetamol 2020 y la ATS/CDC/IDSA 2016.
  // 23/12/2026: +36 al nacer `enfermedad-diverticular`, a cero huecos: 13 fichas citadas contra la guía ACG 2026 de diverticulitis,
  // la WSES 2020, la guía alemana de 2022 (dos partes) y las vías clínicas WSES 2021 de infección intraabdominal.
  // 23/12/2026: +30 al nacer `tamizaje-oncologico`, a cero huecos: 15 fichas citadas contra el USPSTF, las guías ACS 2026 de
  // cuello uterino y próstata, el PAPPS 2024, el PRONAM de mama 2026, la NOM-041, la NOM-048 y la guía IMSS-145-08.
  // 23/12/2026: +37 al nacer `polifarmacia-deprescripcion`, a cero huecos: 14 fichas citadas contra Beers 2023 y sus alternativas de 2025,
  // la guía australiana de 2026, STOPP/START 3 y las guías canadienses de deprescripción (IBP, benzodiacepinas, antipsicóticos, glucosa, estatinas).
  // 23/12/2026: +38 al nacer `depresion-adulto-mayor`, a cero huecos: 14 fichas citadas contra la revisión de tratamiento de 2023,
  // CANMAT 2023, la guía india de depresión en el mayor, el USPSTF 2023, NEJM 2014, Beers 2023 y la guía canadiense de soledad.
  // 23/12/2026: +30 al nacer `desnutricion-estado-nutricional`, a cero huecos: 14 fichas citadas contra GLIM 2019, 2025 y 2026,
  // ESPEN geriatría y polimórbido, AuSPEN 2025, Gaddey 2021 y la guía IMSS-095.
  // 24/12/2026: +42 al nacer `biologia-envejecimiento`, a cero huecos: 14 fichas citadas contra los sellos del envejecimiento (Cell 2023),
  // revisiones de fisiología por órgano, la fórmula de osmolaridad de Hooper 2015 y el consenso ICFSR 2025 de ejercicio.
  // 24/12/2026: +42 al nacer `infecciones-herpesvirus`, a cero huecos: 14 fichas citadas contra NEJM 2013 y 2010, la guía S2k de zóster,
  // la de oportunistas NIH/HIVMA/IDSA, los CDC 2021, la IDSA de encefalitis y revisiones de herpes labial y queratitis.
  // 24/12/2026: +42 al nacer `depresion-ansiedad`, a cero huecos: 16 fichas citadas contra CANMAT 2023, CANMAT perinatal 2024,
  // CANMAT/ISBD 2018, las guías de ansiedad alemana (2022) y canadiense (2014) y la guía de retiro de benzodiacepinas de 2025.
  // 24/12/2026: +34 al nacer `toxicidad-quimio-radioterapia`, a cero huecos: 14 fichas citadas contra MASCC/ESMO 2023, MASCC/ISOO 2020,
  // CPIC 2017, IC-OS 2021, SITC 2021 y revisiones de antraciclinas, cisplatino, extravasación y daño por radiación.
  // 24/12/2026: +41 al nacer `uso-racional-antimicrobianos`, a cero huecos: 14 fichas citadas contra IDSA/SHEA 2016, Surviving Sepsis 2026,
  // IDSA 2024 de gramnegativos, la revisión de duraciones de 2025, los criterios británicos de vía oral y la red INVIFAR.
  // 24/12/2026: +42 al nacer `sueno-adicciones-suicidio`, a cero huecos: 15 fichas citadas contra las guías de insomnio de la AASM
  // (2017, 2021 y 2026) y de retiro de hipnóticos, las canadienses de alcohol y opioides, ASAM/AAAP, ATS y la brasileña de suicidio.
  // 3881 desde el 24 dic 2026: soporte-sintomas-cancer (37 campos).
  // 24/12/2026: +44 al nacer `anorexia-nerviosa`, a cero huecos: 15 fichas citadas contra la APA 2023 y las revisiones de
  // hospitalización, complicaciones médicas, hueso, anorexia atípica y riesgo en adolescentes.
  // 24/12/2026: +33 al nacer `paraneoplasicos-primario-desconocido`, a cero huecos.
  // 24/12/2026: +44 al nacer `diarreas-invasivas`, a cero huecos: 15 fichas citadas contra IDSA 2017, la guía de infecciones oportunistas
  // de 2024, ISTM 2017, MMWR 2026 de Shigella extensamente resistente y la serie mexicana de Salmonella invasiva de 2025.
  // 24/12/2026: +43 al nacer `micosis-superficiales`, a cero huecos: 15 fichas citadas contra INTACT 2020, la guía alemana de tiña de la cabeza
  // de 2026, la Nail Society of India 2023 y 2024, CONSONANCE 2022 y la propuesta canadiense de T. indotineae de 2026.
  // 24/12/2026: +42 al nacer `sindromes-somatomorfos`, a cero huecos: 15 fichas citadas contra la guía alemana de 2019, Henningsen 2018
  // y las revisiones de síntomas somáticos, trastorno neurológico funcional, ansiedad por enfermedad y trastorno facticio.
  // 25/12/2026: +49 al nacer `esquizofrenia`, a cero huecos: 17 fichas citadas contra las guías de Australia y Nueva Zelanda 2026 y Japón 2022,
  // BAP 2023 (catatonia), el consenso de miocarditis por clozapina 2026 y las guías brasileñas de agitación y suicidio.
  // 25/12/2026: +29 al nacer `rinitis-alergica`, a cero huecos: 18 fichas citadas contra ARIA-EAACI 2024-2025 y sus fuentes vecinas.
  // 25/12/2026: +41 al nacer `trastornos-psicosexuales`, a cero huecos: 16 fichas citadas contra las guías canadiense 2021 (erección), Endocrine Society 2018,
  // ACC/AHA 2025 (nitratos), ISSWSH 2021, Montejo 2019 y 2021, la propuesta de la CIE-11 y la NOM-046.
  // 25/12/2026: +40 al nacer `insecticidas-raticidas`, a cero huecos: 19 fichas citadas contra las revisiones de Eddleston
  // (atropina en dosis dobladas, oximas y el mito del oxigeno), las series de carbamatos y piretroides, las de fosfuros
  // y superwarfarinas, y el analisis mexicano de mortalidad por plaguicidas de 2024.
  // 26/12/2026: +44 al nacer `insuficiencia-suprarrenal`: 15 fichas citadas contra Endocrine Society 2016 (primaria e hipopituitarismo),
  // ESE/Endocrine Society 2024 (por corticoides), Surviving Sepsis 2026 y seis revisiones o series.
  // 26/12/2026: +51 al nacer `complicaciones-embarazo`, a cero huecos: 17 fichas citadas contra la ACOG Practice Bulletin 222,
  // el ensayo CHAP, la revision de HELLP y microangiopatias de Giannubilo 2024, la de higado graso agudo de 2025 y la
  // actualizacion FIGO 2025 de enfermedad trofoblastica.
  // 26/12/2026: +48 al nacer `sindrome-cushing`: 16 fichas citadas contra Endocrine Society 2008 y 2015, consenso de 2021,
  // ESE 2023 y 2024, y doce revisiones o series.
  // 26/12/2026: +44 al nacer `convulsiones-embarazo`, a cero huecos: 17 fichas citadas contra la guia
  // AAN/AES/SMFM 2024 (teratogenia y neurodesarrollo), los dos analisis de MONEAD (frecuencia de crisis y
  // concentraciones), Voinescu 2022, MacDonald 2015, Birnbaum 2020, la cohorte poblacional de Nat Commun 2024,
  // la serie de encefalopatia posterior reversible en eclampsia, la revision de alcance de 2025 y el US MEC 2024.
  // 26 dic 2026: +49 con salud-mujer-climaterio (climaterio, anticoncepcion y cribado).
  // 26/12/2026: +48 al nacer `trastornos-hipofisarios`: 16 fichas citadas contra Endocrine Society 2011 y 2016, ETA 2018,
  // British Neurotrauma Group 2017, un ensayo y once revisiones.
  // 26/12/2026: +48 al nacer `acromegalia-hiperprolactinemia`: 16 fichas citadas contra Endocrine Society 2011 y 2014, la guía italiana
  // de 2023, los consensos de acromegalia de 2020, 2024 y 2026, la postura británica de 2019 y cinco revisiones.
  // 26/12/2026: +45 al nacer `sepsis-posaborto`: 16 fichas citadas contra Wall 2022, Ali y Lamont 2019,
  // la definicion de la OMS (Bonet 2017), GLOSS, la campana de supervivencia a la sepsis, Sepsis-3 y
  // cinco series o casos publicados.
  // 26/12/2026: +45 al nacer `sindromes-poliuricos`: 15 fichas citadas contra la guía británica de 2018 para hospitalizados,
  // los ensayos de copeptina de 2018 y 2023, y revisiones de poliuria, litio, polidipsia y sodio alto.
  // 26/12/2026: +42 al nacer `incidentaloma-suprarrenal`: 14 fichas citadas contra la guía europea de incidentaloma de 2023,
  // la japonesa de feocromocitoma de 2025 y revisiones de carcinoma, metástasis y hemorragia.
  // 26/12/2026: +43 al nacer `alcoholes-toxicos`, a cero huecos: 16 fichas citadas contra Kraut y Mullins
  // (NEJM 2018), la revision de metanol de Toxics 2024, EXTRIP metanol 2015 y etilenglicol 2023, la revision
  // de urgencias de 2019, los dos brotes de Riad, la monografia del fomepizol y cuatro articulos mas.
  // 26/12/2026: +39 al nacer `hipogonadismo-ginecomastia`: 13 fichas citadas contra la Endocrine Society de 2018,
  // los posicionamientos brasileño, británicos y europeo, y revisiones de Klinefelter, obesidad y ginecomastia.
  // 26/12/2026: +47 al nacer `salicilatos`, a cero huecos: 16 fichas citadas contra Palmer y Clegg
  // (NEJM 2020), la revision de urgencias de Cureus 2025, EXTRIP salicilatos 2015, la serie australiana
  // de carbon y bicarbonato, la cohorte de predictores de 2017 y seis articulos mas. La ficha del
  // acufeno no suma su tx_farmacologico porque dice "No aplica".
  // 26/12/2026: +48 al nacer `neoplasia-endocrina-multiple`: 16 fichas citadas contra Brandi 2025 y AACE 2025 (NEM1), ENETS 2022 (carcinoide)
  // y revisiones de NEM2, NEM4, tumores funcionantes, Zollinger-Ellison y hormonas ectópicas.
  // 27/12/2026: +38 al nacer `hemodialisis-dialisis-peritoneal`: 15 fichas citadas contra KDIGO 2024, KDOQI 2015,
  // las guías del Reino Unido de hemodiálisis, accesos, peritoneal e hiperpotasemia, ISPD 2020 y nueve artículos más.
  // 27/12/2026: +33 al nacer `terapias-reemplazo-renal-continuas`, a cero huecos: 15 fichas citadas contra
  // la guía alemana y austriaca de 2026, KDIGO 2012, la guía china de citrato de 2023, el consenso Delphi de
  // 2026 y estudios de extracción neta, electrolitos, temperatura, nutrición y dosis de antibióticos.
  // 27/12/2026: +51 al nacer `pancreatitis-aguda-cronica`: 17 fichas citadas contra ACG 2024, iLATAM-AP 2026, WSES 2019, HaPanEU 2017
  // y las guías europeas de dolor (2026) y de insuficiencia exocrina (2025).
  // 27/12/2026: +36 al nacer `sintomas-final-vida`: 17 fichas citadas contra ESMO 2021, la guía para mayores de 65 años de 2026,
  // la guía del Consejo de Salubridad General de 2018, la Ley General de Salud y tres artículos.
  // 27/12/2026: +49 al nacer `depresores-snc`, a cero huecos: 19 fichas citadas contra Boyer (NEJM 2012),
  // la revision de naloxona de Addiction 2025, la revision sistematica del flumazenil de 2025, la guia de
  // abstinencia alcoholica de la ASAM 2020, la revision rapida de urgencias de BMC Emerg Med 2021, el
  // metaanalisis de fenobarbital de 2024, la revision del ILCOR sobre el paro por opioides, la via de
  // vigilancia australiana y la serie de abstinencia de GHB. Cuatro fichas no suman los tres campos:
  // "Ventilar antes que antagonizar" y "Descontaminar: casi nunca" tienen los tres en "No aplica",
  // "Lo que se pide y lo que no" no tiene farmacos y "El alta" no tiene criterios diagnosticos.
  // 27/12/2026: +47 al nacer `trasplante-renal`, a cero huecos: 19 fichas citadas contra la guía británica
  // de 2017, KDIGO 2020 (candidato) y 2021 (presión), los consensos de virus BK 2024, citomegalovirus 2025
  // y diabetes 2024, y revisiones de rechazo, cirugía, interacciones, linfoma, vacunas y embarazo.
  // 27/12/2026: +23 al nacer `sedacion-paliativa`, a cero huecos: 16 fichas citadas contra las recomendaciones alemanas de 2024,
  // ESMO 2021, la guía para mayores de 65 años de 2026, la guía del Consejo de Salubridad General, la ley y cinco artículos.
  // 27/12/2026: +14 al nacer `principios-bioetica`, a cero huecos: 15 fichas citadas contra Varkey 2021, la Ley General de Salud y seis artículos.
  // 27/12/2026: +45 al nacer `sindrome-serotoninergico-neuroleptico`, a cero huecos: 17 fichas citadas contra Boyer (NEJM 2005),
  // Chiew e Isbister 2025, Berman 2011, la guía británica de catatonia de 2023 y cinco revisiones.
  // 27/12/2026: +58 al nacer `cancer-mama`, a cero huecos: 25 fichas citadas contra el protocolo nacional de 2026, los tres documentos
  // del Consenso Mexicano 2025 (temprano, metastásico y poblaciones especiales), SEOM 2025, AGO 2026, ABC 6 y 7 y documentos de hueso,
  // corazón, neumonitis, tamoxifeno, inhibidores de CDK4/6 y linfedema.
  // 27/12/2026: +15 al nacer `consentimiento-confidencialidad`, a cero huecos: 15 fichas citadas contra cuatro normas mexicanas y seis artículos.
  // 27/12/2026: +60 al nacer `prostata-neoplasias-urologicas`, a cero huecos: 22 fichas citadas contra AUA 2023 (hiperplasia) y 2020
  // (microhematuria), la revisión de cáncer de próstata de 2025, las guías SEOM de próstata, riñón y vejiga, JAMA 2024 y Bosniak 2019.
  // 27/12/2026: +52 al nacer `antidotos`, a cero huecos: 19 fichas citadas contra dos revisiones de antídotos, los consensos de digoxina
  // (2023) y de calcioantagonistas (2017), la guía alemana de monóxido de carbono y catorce artículos y documentos.
  // 27/12/2026: +62 al nacer `cardiopatia-embarazo`, a cero huecos: 24 fichas citadas contra la guía brasileña de 2020, el aval holandés
  // de 2026, dos documentos del JACC 2021, la revisión de periparto de 2024 y las listas de la SMFM 2025.
  // 27/12/2026: +16 al nacer `planificacion-anticipada`, a cero huecos: 16 fichas citadas contra la Ley General de Salud, la ley de la
  // Ciudad de México y doce artículos.
  // 27/12/2026: +40 al nacer `ajuste-dosis-renal-hepatica`, a cero huecos: 19 fichas citadas contra KDIGO 2024 y 2022, las listas de
  // fármacos en cirrosis (Weersink 2018, Dafonte 2023) y quince artículos sobre fármacos concretos.
  // 27/12/2026: +18 al nacer `futilidad-limitacion-esfuerzo`, a cero huecos: 17 fichas citadas contra la Ley General de Salud, la guía
  // europea, el consenso indio y nueve fuentes más.
  // 27/12/2026: +54 al nacer `tiroiditis-posparto`, a cero huecos: 19 fichas citadas contra la AAFP 2021, la guía americana de 2016,
  // las cohortes danesa (2026) e italiana (2020) y diez artículos más.
  // 27/12/2026: +42 al nacer `paracentesis-toracocentesis-puncion-lumbar`, a cero huecos: 20 fichas citadas contra las guías británica 2021,
  // AASLD 2021 y KASL 2026 de ascitis, BTS 2023, el consenso de punción lumbar 2017, IDSA 2004 y once artículos.
  // 27/12/2026: +51 al nacer `interacciones-farmacologicas`, a cero huecos: 20 fichas citadas contra las revisiones de anticoagulantes
  // (Mar 2022, Ferri 2022, Vega 2023), el algoritmo de QT de Khatib 2021 y treinta y tres artículos sobre pares concretos.
  // 27/12/2026: +18 al nacer `malas-noticias`, a cero huecos: 18 fichas citadas contra SPIKES, la Ley General de Salud y dieciséis
  // fuentes más.
  // 27/12/2026: +32 al nacer `accesos-venosos-centrales`, a cero huecos: 20 fichas citadas contra la guía polaca 2026, SHEA 2022,
  // AGIHO 2020, 3SITES, PACER y diecisiete fuentes más.
  // 27/12/2026: +26 al nacer `reconciliacion-medicamentosa`, a cero huecos: 16 fichas citadas contra la revisión Cochrane 2018, el ensayo de Jošt 2024,
  // la guía de entrevista de Ho 2026, la guía conjunta de benzodiacepinas 2025 y treinta y cuatro artículos.
  // 27/12/2026: +19 al nacer `relacion-medico-paciente`, a cero huecos: 19 fichas citadas contra la Ley General de Salud, la de
  // Responsabilidades Administrativas y veintiuna fuentes más.
  // 27/12/2026: +22 al nacer `tanatologia-duelo`, a cero huecos: 20 fichas citadas contra Zisook y Shear 2009, la revisión de guías de
  // Coelho 2025 y veintiún artículos más.
  // 27/12/2026: +29 al nacer `reacciones-adversas-farmacovigilancia`, a cero huecos: 16 fichas citadas contra la NOM-220 con sus tablas
  // de 2020, la guía de anafilaxia de la WAO 2020, Nature Reviews 2024 y diecisiete fuentes más.
  // 27/12/2026: +22 al nacer `radiografia-torax`, a cero huecos: 22 fichas citadas contra la revisión de CHEST 2012, las revisiones de signos,
  // edema, aire anormal y dispositivos, y cinco metaanálisis.
  // 28/12/2026: +26 al nacer `radiografia-abdomen-tomografia`, a cero huecos: 24 fichas citadas contra las guías de Bolonia y de la WSES,
  // el consenso de cólico renal, los de contraste y riñón, y veinticuatro fuentes más.
  // 28/12/2026: +37 al nacer `erge-trastornos-esofagicos`, a cero huecos: 13 fichas citadas contra las guías ACG de ERGE, Barrett y acalasia,
  // Lyon 2.0, Chicago 4.0, las dos de la WSES y la brasileña de esofagitis eosinofílica.
  // 28/12/2026: +35 al nacer `intoxicacion-paracetamol`, a cero huecos: 17 fichas citadas contra la guía de Australia y Nueva Zelanda 2020,
  // la AASLD 2023, las fichas técnicas de la acetilcisteína y dieciséis fuentes más.
  // 28/12/2026: +45 al nacer `acido-peptica-h-pylori`, a cero huecos: 15 fichas citadas contra la guía ACG de H. pylori 2024, la japonesa de
  // úlcera péptica 2026, el consenso brasileño 2026, la BSG de dispepsia, la WSES de perforación y otras cinco fuentes.
  // 28/12/2026: +24 al nacer `ecografia-pocus`, a cero huecos: 24 fichas citadas contra 38 fuentes (consenso canadiense CIMUS 2024,
  // guía internacional de pulmón 2023 y los metaanálisis de choque, trombosis, neumotórax, vesícula y líquido libre).
  // 28/12/2026: +18 al nacer `transiciones-documentacion`, a cero huecos: 17 fichas citadas contra la NOM-004, el reglamento de atención
  // médica, los estudios de I-PASS, HOSPITAL y otras 20 fuentes sobre alta, pendientes, copiado y lenguaje.
  // 28/12/2026: +26 al nacer `metodologia-bioestadistica`, a cero huecos: 26 fichas citadas contra 45 fuentes (CONSORT 2025, STROBE, PRISMA,
  // STARD, AMSTAR 2, Greenland 2016 y el reglamento mexicano de investigación).
  // 28/12/2026: +57 al nacer `enfermedad-inflamatoria-intestinal-sii`, a cero huecos: 19 fichas citadas contra las guías ACG de colitis ulcerosa
  // y Crohn 2025 e intestino irritable 2021, el consenso centroamericano 2023, la BSG de vigilancia 2025 y otras cinco fuentes.
  // 28/12/2026: +57 al nacer `diarrea-cronica-malabsorcion`: 19 fichas contra la BSG 2018, la ESsCD 2025 de enfermedad celiaca, la guía europea
  // de colitis microscópica y dieciséis fuentes más, a cero huecos.
  // 28/12/2026: +24 al nacer `razonamiento-clinico`, a cero huecos: 24 fichas contra 30 fuentes (Croskerry, Mamede, Corazza y las Academias
  // Nacionales de Estados Unidos 2015).
  // 28/12/2026: +47 al nacer `constipacion`, a cero huecos: 17 fichas contra la AGA-ACG 2023, Bharucha 2019, 2020 y 2026, la guía de dieta
  // de la BDA 2025 y doce fuentes más. Cuatro fichas no llevan laboratorio porque no aplica.
  // 28/12/2026: +26 al nacer `seguridad-paciente-calidad`, a cero huecos: 26 fichas contra 40 fuentes (acuerdo mexicano de
  // 2023, OMS, Panagioti y revisiones abiertas).
  // 28/12/2026: +37 al nacer `disfagia`, a cero huecos: 19 fichas contra la UEG/ESNM 2025, la guía alemana de disfagia neurogénica 2021,
  // Chicago 4.0 y dieciocho fuentes más. Diecisiete fichas no llevan laboratorio porque no aplica.
  // 28/12/2026: +36 al nacer `electrocardiograma`, a cero huecos: 30 fichas contra 43 fuentes (Meek 2002, guías europeas y
  // estadounidense y estudios abiertos).
  // 28/12/2026: +48 al nacer `isquemia-intestinal`, a cero huecos: 20 fichas contra la guía ESVS 2025, la WSES 2022, la europea de isquemia
  // crónica 2020 y diez fuentes más. En 10 fichas el laboratorio no aplica.
  // 29/12/2026: +35 al nacer `pruebas-hepaticas-ictericia`, a cero huecos: 24 fichas contra 21 fuentes (guías británicas de 2018, 2019
  // y 2025, ACG 2021 y estudios abiertos).
  // 29/12/2026: +40 al nacer `hipertransaminasemia-critico`, a cero huecos: 18 fichas contra 21 fuentes (guía de sepsis de 2026, ACG 2021
  // y estudios abiertos).
  // 29/12/2026: +64 al nacer `neoplasias-digestivas`, a cero huecos: 24 fichas con 23 fuentes (SEOM, ESMO, Corea, JSCCR, WSES, ASCO y otras).
  // 29/12/2026: +54 al nacer `colestasis-via-biliar`, a cero huecos: 26 fichas contra Tokio 2018, WSES 2020, ASGE 2019, AASLD 2023,
  // el consenso austríaco de 2026 y once fuentes más.
  // 29/12/2026: +62 al nacer `enfermedades-deposito-hepaticas`, a cero huecos: 25 fichas contra EASL 2022 (hierro), BIOIRON 2022,
  // el consenso de hiperferritinemia metabólica de 2023, EASL 2012 y AASLD 2022 (Wilson) y seis fuentes de amiloidosis.
  // 29/12/2026: +63 al nacer `neoplasias-pancreas-biliar`, a cero huecos: 25 fichas con 21 fuentes (ESMO, Japón, REDISCOVER, BSG, SEOM, guías de quistes, CAPS y otras).
  // 29/12/2026: +62 al nacer `tumores-hepaticos`, a cero huecos: 25 fichas con 19 fuentes (AASLD, BSG, BEACON, BCLC, Corea, ESGAR y otras).
  // 29/12/2026: -2, deliberado: se quita de `nefropatia-diabetica-hipertensiva` la ficha «Lo que mueve el borrador de 2026», cuya única
  // fuente era un borrador en revisión pública de KDIGO. Decisión de Walter: solo un aviso, sin cifras. Los huecos no cambian (83).
  const ATRIB_TOTAL_MINIMO = 7108;

  const atribPorTema = {};
  let atribTotal = 0, atribCampos = 0;
  const atribFueraDeRango = [], atribInertes = [];
  for (const entry of registry) {
    const topic = await loadTopic(entry.id);
    if (!topic) continue;
    const nFuentes = (topic.bibliografia || []).length;
    const cc = topic.compCites || {};
    let campos = 0, citados = 0;
    const huecos = [];
    ((topic.content && topic.content.complicaciones) || []).forEach(c => {
      const citas = cc[c.nombre] || {};
      ATRIB_REGLA.forEach(k => {
        const v = c[k];
        const tiene = v && (!Array.isArray(v) || v.length) && !/^no aplica\.?$/i.test(String(v).trim());
        const cit = citas[k];
        const citada = Array.isArray(cit) && cit.length;
        if (!tiene) {
          // Una cita para un campo que la ficha no tiene es dato muerto: el motor la ignora y
          // confunde a quien edite la ficha despues.
          if (citada) atribInertes.push(entry.id + ' / ' + c.nombre + ' / ' + k);
          return;
        }
        campos++;
        if (citada) {
          citados++;
          cit.forEach(i => {
            if (!(i >= 1 && i <= nFuentes)) atribFueraDeRango.push(entry.id + ' / ' + c.nombre + ' / ' + k + ' -> ' + i);
          });
        } else {
          huecos.push(c.nombre + ' / ' + k);
        }
      });
    });
    atribPorTema[entry.id] = { campos, citados, huecos };
    atribTotal += citados;
    atribCampos += campos;
  }

  test('citas: ningun indice de compCites apunta fuera de la bibliografia de su tema', () => {
    assert(atribFueraDeRango.length === 0, atribFueraDeRango.slice(0, 10).join(' | '));
  });

  test('citas: ninguna cita cuelga de un campo que la ficha no tiene', () => {
    assert(atribInertes.length === 0, atribInertes.slice(0, 10).join(' | '));
  });

  test('citas: el total de campos atribuidos de la regla minima no ha bajado', () => {
    assert(atribTotal >= ATRIB_TOTAL_MINIMO,
      'atribuidos ' + atribTotal + ' de ' + atribCampos + ', por debajo de la marca ' +
      ATRIB_TOTAL_MINIMO + '. Si el descenso es deliberado hay que bajar la marca a mano y decir por que.');
  });

  test('citas: ningun tema de ATRIB_PENDIENTES ha empeorado', () => {
    const peor = Object.keys(ATRIB_PENDIENTES)
      .map(id => ({ id, h: (atribPorTema[id] || { huecos: [] }).huecos.length, max: ATRIB_PENDIENTES[id] }))
      .filter(x => x.h > x.max)
      .map(x => x.id + ': ' + x.h + ' huecos, tolerados ' + x.max);
    assert(peor.length === 0, peor.join(' | '));
  });

  for (const entry of registry) {
    if (entry.id in ATRIB_PENDIENTES) continue;
    test('citas[' + entry.id + ']: sin huecos en la regla minima', () => {
      const r = atribPorTema[entry.id];
      assert(r, 'el tema no se pudo cargar');
      assert(r.huecos.length === 0, 'huecos: ' + r.huecos.slice(0, 5).join(' | '));
    });
  }

  /* ---------------- Tildes ----------------
     Los temas se escribieron en dos estilos: unos con las vocales acentuadas y otros sin una sola
     ("Neumonia", "segun", "sindrome", "mas"). En el DOM no rompía nada, porque todo se pinta con
     `innerHTML`, pero el residente leía "infeccion" en un tema e "infección" en el siguiente. El
     2/11/2026 se acentuaron 83 184 palabras de texto visible en 193 archivos de `topics/`.

     Esta prueba fija lo conseguido con una lista de palabras que NO son palabra española sin su
     tilde, así que encontrarlas solo puede significar que un tema nuevo (o una edición) volvió al
     estilo viejo. Mira los VALORES de texto del tema ya cargado, no el archivo, de modo que no
     puede confundir un nombre de propiedad (`definicion:`, `clinica:`) con prosa.

     Tres cosas quedan fuera a propósito:
       - `bibliografia` y `fuente`, que son datos de cita donde los apellidos y los títulos van tal
         como se publicaron ("Guillain-Barre syndrome. Lancet", "Martin ML", "Alvarez RD"): ponerles
         tilde falsifica la referencia;
       - las cadenas de una sola palabra, que son identificadores que el motor compara
         (`dificultad: 'facil'` contra el `<option value="facil">` del examen simulado);
       - los plurales de las agudas en -on. El plural de `lesión` es `lesiones` SIN tilde, igual que
         `infecciones` y `funciones`, porque la palabra pasa a llana acabada en -s. Darlos por malos
         sería el error contrario, y más difícil de ver.

     La lista solo admite dos clases de palabra, y la distinción importa porque de lo contrario la
     prueba daría por malas frases correctas:
       - las que sin tilde no son palabra española en ningún contexto (`sindrome`, `infeccion`,
         `segun`, `asi`, `dificil`);
       - las que sin tilde solo serían primera persona del singular (`diagnostico`, `pronostico`,
         `numero`, `critico`, `medico`), voz que este corpus no usa: 4 "yo" y 1 "considero" en 8,6
         millones de caracteres de texto visible.
     Quedan FUERA las terceras personas, que sí aparecen en impersonal y van sin tilde con razón:
     `se diagnostica`, `se practica`, `se formula`, `se calcula`. Y `mas` está dentro aun sabiendo
     que el `mas` adversativo (= pero) iría sin tilde: es literario y no aparece, pero si algún día
     alguien lo escribe, lo que hay que hacer es sacar `mas` de esta lista, no ponerle tilde.

     El límite de palabra se escribe a mano porque `\b` de JavaScript es ASCII: con `\basi\b` la
     prueba encontraba "asi" dentro de "asiático", ya que para `\b` la á no es letra. */
  const TILDE_OBLIGATORIA = [
    'sindrome', 'sindromes', 'infeccion', 'cronico', 'cronica', 'cronicos', 'cronicas', 'segun',
    'despues', 'ademas', 'tambien', 'asi', 'dias', 'farmaco', 'farmacos', 'funcion', 'presion',
    'lesion', 'sintoma', 'sintomas', 'diagnostico', 'diagnosticos', 'pronostico',
    'clinico', 'clinica', 'clinicos', 'clinicas', 'critico', 'medico',
    'indice', 'oxigeno', 'musculo', 'celula', 'celulas', 'estan', 'mas',
    'definicion', 'clasificacion', 'valoracion', 'exploracion', 'evolucion', 'puncion', 'nodulo',
    'ventriculo', 'glandula', 'dificil', 'facil', 'util', 'torax', 'pulmon', 'cancer', 'deficit',
    'patron', 'varon', 'comun', 'ningun', 'algun', 'numero', 'estimulo', 'deposito', 'titulo',
    // 5/12/2026: `via` se escapo a la limpieza de noviembre (717 en 119 archivos, casi todas "via
    // aerea" y "via oral"). Sin tilde no es palabra española: el sustantivo y la preposicion
    // ("vía pars plana") la llevan. Los identificadores (`via-nutricion`, la clave `via` de las
    // lineas de Pediatria) no los ve esta prueba, que solo mira cadenas con espacios.
    'via', 'vias',
    // 22/12/2026: 3 700 mas que la limpieza anterior no vio, porque solo buscaba palabras cuya forma
    // con tilde ya dominaba en el repo. Aqui van las mas repetidas de las que no admiten duda.
    'comite', 'macrolido', 'macrolidos', 'edicion', 'inhalacion', 'emision', 'inclusion', 'ulceracion',
    'desfibrilacion', 'comprobacion', 'prescripcion', 'conclusion', 'comision', 'agresion', 'leccion', 'hematies',
    'vesiculas', 'virica', 'virico', 'viricas', 'moleculas', 'ambito', 'vehiculo', 'vacio',
    'esten', 'asmatico', 'asmaticos', 'herpetico', 'herpetica', 'laringeo', 'laringea', 'faringeo',
    'microcitico', 'hipoxemico', 'espirometrico', 'neumologo', 'patologo', 'alergologo', 'lobectomia', 'poligrafia',
    'angiotomografia', 'arteriografia', 'mononeuropatia', 'hemopatia', 'bateria', 'apatia', 'autonomia',
    // 10/12/2026: los titulos de seccion (`categories[].label`) eran una sola palabra y esta prueba
    // solo miraba cadenas con espacios, asi que 57 temas pintaban "Definicion", "Autoevaluacion"
    // y "Bibliografia" en el menu y en los encabezados. Ahora `label` se mira aunque sea una palabra.
    'autoevaluacion', 'bibliografia', 'evaluacion', 'estadificacion',
    // 22/12/2026: la limpieza de noviembre miraba acentos y no la eñe. "anos" salia 366 veces.
    'anos', 'dano', 'danos', 'tamano', 'tamanos', 'sueno', 'nino', 'ninos', 'anadir', 'anade', 'anaden',
    'pequeno', 'pequena', 'pequenos', 'pequenas', 'senal', 'senales', 'rinon', 'rinones', 'acompana',
    'estrenimiento', 'muneca', 'manana', 'migrana', 'dia', 'ahi', 'papulas', 'numeros', 'medula',
    'valvula', 'valvulas', 'colonizacion', 'trombolisis', 'topica', 'aparecio', 'empezo'
  ];
  const LETRA = 'A-Za-zÁÉÍÓÚÜÑáéíóúüñ';
  const RX_TILDE = new RegExp(
    `(?<![${LETRA}])(?:${TILDE_OBLIGATORIA.join('|')})(?![${LETRA}])`, 'i');
  // "esta" seguido de algo que solo puede ser el verbo. Se corrigieron 930 el 30 dic 2026. Los casos
  // que piden juicio ("esta es la ventana", "si esta baja") se dejan fuera a proposito.
  const RX_ESTA = /(?<![\p{L}])esta (?:(?:contra)?indicad[oa]|desaconsejad[oa]|disponible|presente|por (?:debajo|encima)|en (?:el|la)|claramente|afebril|consciente|san[oa]|validad[oa]|establecid[oa]|suprimid[oa]|inestable|(?!cuando)\p{L}+ndo)(?![\p{L}])/iu;
  // Preguntas indirectas ("explica por que", "dice cuanto") que nunca van sin tilde (30 dic 2026).
  const RX_INDIRECTA = /(?<![\p{L}])(?:cuan (?=\p{L})|(?:explican?|averiguar|revisar|buscar) por que|(?:dice|preguntar|saber|sabe) cu[a]nt[oa]s?|preguntar como|sobre cuando volver|ni dice donde|y por que (?=se|no|la|el|hay))(?![\p{L}])/iu;
  // Futuros, condicionales, preteritos y sustantivos sin forma valida sin tilde (30 dic 2026).
  // Los que si la tienen (cambio, termino, publico, tenia) no estan: piden leer la frase.
  const RX_VERBOS = new RegExp('(?<![\\p{L}])(?:' + (
    'acaros acne ademas adonde agravaria ajustaria alcalis angulos antiandrogenos anticolinergica ' +
    'apreton apuntaria aspera atraganto atribuyo auditoria autoantigeno autoantigenos azucares ' +
    'bajaria basico bebia boligrafo caera caia calificaria capnografo carcinogenos cardiopata ' +
    'caruncula cascara celiaquia centesimas centimetro centripeta centripeto cingulo citolisis ' +
    'citologico clordiazepoxido coledoco collarin comenzo concluira confia convivira convulsion ' +
    'cornea crecio creian creible crioscopia danes debia decirselo definian definirian dependia ' +
    'depresion descubrio desplazaria despues detecto devolvio dia diagnosticaria diferian diluiria ' +
    'disautonomia disfonia distribuira dormiria empeorara eosinofilos episodico escalofrio esperaria ' +
    'espontanea estarian estatinico etica etnicos evitarian exigian exigiria exigirian existian ' +
    'exogena exploracion extravio farmacos femures fenitoina ferulas finisima finisimo fluoresceina ' +
    'fosforo frenaria futbol gangliosidos glucometro gradua habitaculo habrian hemocromogenos ' +
    'hidrolisis hipotension hipotetico hollin humero hundio impediria impidio incluia incluian ' +
    'indigenas induciria inmunodepresion inmunosupresion israeli jabon judio lacteo legitimo lingula ' +
    'lipoproteinas liquidos mantenia maquina mediopie medira microtubulo milimetros muchisimo ' +
    'muchisimos multiples multiplos musculo nasofaringeo neumotorax neuroespecifica niquel nucleo ' +
    'obtendria oir operculo orientaria oxigeno pabellon panaderia paralisis parecia parecio ' +
    'pediculos pedunculo peluqueria permitira permitirian pesimo peticion pezon pidio plantearia ' +
    'podia podian polenes preclinica predecia presencio profarmaco psicofarmacos puntuaria putrido ' +
    'quedaria quedarian queria reaparecio rectangulo reir reordeno repitio repuncionaria requerian ' +
    'resolvera resolveran respetaria respondian revirtio saldra saldria sensibilizo seran servira ' +
    'situan subdividio subia sufrian sufrira sumergio termometros tocaria tolvaptan tranquilizarian ' +
    'veintidos venian vertice yatrogena '
  ).trim().split(' ').join('|') + '|se (?:observo|identifico|recupero|confirmo|detecto|busco|separo|estimo|excluyo))(?![\\p{L}])', 'iu');
  const CAMPOS_DE_CITA = new Set(['bibliografia', 'fuente']);

  function textosVisiblesDe(valor, clave, salida) {
    if (typeof valor === 'string') {
      if (CAMPOS_DE_CITA.has(clave)) return;
      const limpio = valor.replace(/<[^>]*>/g, ' ');
      if (/\s/.test(limpio.trim()) || clave === 'label') salida.push(limpio);
      return;
    }
    if (Array.isArray(valor)) { valor.forEach(v => textosVisiblesDe(v, clave, salida)); return; }
    if (valor && typeof valor === 'object') {
      for (const k of Object.keys(valor)) textosVisiblesDe(valor[k], k, salida);
    }
  }

  for (const entry of registry) {
    const topic = await loadTopic(entry.id);
    test(`campos[${entry.id}]: los nombres de campo de las calculadoras son ASCII`, () => {
      // El 22 dic 2026 una limpieza de eñes paso diez `name: 'nino'` a `'niño'`: compute() lee
      // v.nino, asi que el dato se perdia sin error y ninguna otra prueba lo vio.
      for (const c of topic.calculators || []) {
        for (const f of c.fields || []) {
          for (const k of [c.key, f.name, f.id]) assert(!k || /^[\x20-\x7e]+$/.test(k), `${c.key}: ${k}`);
        }
      }
    });
    test(`signos[${entry.id}]: toda pregunta abre con ¿ y su interrogativo lleva tilde`, () => {
      // Hasta el 30 dic 2026, 1813 preguntas de 38 temas se leian "Que tratamiento corresponde?".
      const st = topic.study || {};
      const textos = [];
      for (const q of st.quiz || []) textos.push(...(q.type === 'cascade' ? q.steps.map(p => p.q) : [q.q]));
      for (const c of st.flashcards || []) textos.push(c.front, c.back);
      for (const t of textos) {
        const s = String(t || '');
        assert(s.split('?').length <= s.split('¿').length, `sin signo de apertura: ${s.slice(0, 90)}`);
        assert(!/¿(?:(?:a|ante|con|de|en|por|para|sobre|hasta|desde|cada) )?(?:que|cual|cuales|como(?! cu[aá]nt)|cuando|cuanto|cuanta|cuantos|cuantas|donde|quien)\b(?!\S)/i.test(s), `interrogativo sin tilde: ${s.slice(0, 90)}`);
      }
    });
    test(`tildes[${entry.id}]: ninguna palabra que exige tilde aparece sin ella`, () => {
      const textos = [];
      textosVisiblesDe(topic, null, textos);
      const malos = [];
      for (const t of textos) {
        const m = RX_TILDE.exec(t) || RX_ESTA.exec(t) || RX_INDIRECTA.exec(t) || RX_VERBOS.exec(t);
        if (!m) continue;
        const i = m.index;
        malos.push(`"${m[0]}" en …${t.slice(Math.max(0, i - 30), i + 35).trim()}…`);
        if (malos.length >= 3) break;
      }
      assert(malos.length === 0, malos.join(' | '));
    });
  }

  /* ---------------- Calidad de las opciones del quiz ----------------
     Detecta las 3 "pistas" que permiten acertar sin saber medicina, y que se habían colado de
     forma sistemática en todo el banco (auditoría: un alumno que solo elegía la opción más larga
     acertaba el 72% de 1990 preguntas, contra un 25% de azar):

       1. LONGITUD: la respuesta correcta es la más larga porque acumula calificadores que los
          distractores no tienen.
       2. SOBREDESCRIPCIÓN: la correcta lleva su propia justificación incorporada ("presente en la
          práctica totalidad de los casos"). Ese detalle es material didáctico y va en el
          enunciado o en la explicación, no dentro de la opción.
       3. ABSOLUTISMO: los distractores se rellenan con "nunca / siempre / exclusivamente /
          ninguna", lo que los marca como falsos a ojos de cualquier examinando entrenado.

     OJO (ley de Goodhart): la regla es "misma longitud PORQUE misma especificidad". Rellenar
     distractores con paja hasta igualar el conteo de caracteres pasa esta prueba y empeora el
     contenido. La reescritura es manual, pregunta por pregunta.

     Cómo se usa esta lista: cada tema del registro debe estar en REVISADOS o en PENDIENTES. Un
     tema nuevo que no esté en ninguna de las dos hace fallar la prueba, así que hay que
     clasificarlo a conciencia — y si se escribió bien, va directo a REVISADOS. Conforme se
     corrige un tema se mueve de PENDIENTES a REVISADOS y ya no puede volver a degradarse. */
  {
    const ABSOLUTOS = ['exclusivamente', 'siempre', 'nunca', 'ninguna', 'ningún', 'ninguno',
      'completamente', 'absolutamente', 'todos los casos', 'cualquier caso', 'sin excepción',
      'de forma definitiva'];
    const tieneAbsolutismo = s => {
      const low = s.toLowerCase();
      return ABSOLUTOS.some(a => low.includes(a));
    };
    // El quiz mezcla preguntas sueltas y casos en cascada (con .steps); ambos se evalúan igual.
    const preguntasDe = quiz => (quiz || []).flatMap(q => q.type === 'cascade' ? (q.steps || []) : [q])
      .filter(q => Array.isArray(q.options) && q.options.length === 4 && typeof q.correct === 'number');

    function metricas(quiz) {
      const qs = preguntasDe(quiz);
      if (!qs.length) return null;
      let masLarga = 0, sumaRatio = 0, absSoloDistractores = 0;
      const atipicas = [];
      for (const q of qs) {
        const lens = q.options.map(o => o.length);
        const otras = lens.filter((_, i) => i !== q.correct);
        const mediaOtras = otras.reduce((a, b) => a + b, 0) / otras.length;
        const ratio = lens[q.correct] / mediaOtras;
        sumaRatio += ratio;
        if (lens[q.correct] === Math.max(...lens)) masLarga++;
        // Una sola opción desproporcionada delata la respuesta aunque el promedio del tema salga bien.
        lens.forEach((l, i) => {
          const resto = lens.filter((_, j) => j !== i);
          if (l / (resto.reduce((a, b) => a + b, 0) / resto.length) > 2.0) atipicas.push(q.q);
        });
        if (!tieneAbsolutismo(q.options[q.correct])
            && q.options.some((o, i) => i !== q.correct && tieneAbsolutismo(o))) absSoloDistractores++;
      }
      return {
        n: qs.length,
        pctMasLarga: 100 * masLarga / qs.length,
        ratioMedio: sumaRatio / qs.length,
        pctAbsSoloDistractores: 100 * absSoloDistractores / qs.length,
        atipicas: [...new Set(atipicas)]
      };
    }

    // Temas cuyas opciones cumplen los umbrales. Solo se agregan aquí después de reescribirlos:
    // mover un tema sin corregirlo hace fallar la prueba.
    // 'valoracion-preoperatoria' entra sin reescritura porque la auditoría lo encontró ya en
    // regla (37.5% / 0.98x / 8.3% / 0 atípicas). Sirve de prueba de que los umbrales son
    // alcanzables con contenido clínico real, no un ideal teórico.
    const REVISADOS = new Set(['tumores-hepaticos', 'neoplasias-pancreas-biliar', 'enfermedades-deposito-hepaticas', 'colestasis-via-biliar', 'neoplasias-digestivas', 'hipertransaminasemia-critico', 'pruebas-hepaticas-ictericia', 'isquemia-intestinal', 'electrocardiograma', 'disfagia', 'seguridad-paciente-calidad', 'constipacion', 'diarrea-cronica-malabsorcion', 'razonamiento-clinico', 'enfermedad-inflamatoria-intestinal-sii', 'metodologia-bioestadistica', 'transiciones-documentacion', 'ecografia-pocus', 'acido-peptica-h-pylori', 'intoxicacion-paracetamol', 'erge-trastornos-esofagicos', 'radiografia-abdomen-tomografia', 'radiografia-torax', 'reacciones-adversas-farmacovigilancia', 'tanatologia-duelo', 'relacion-medico-paciente', 'reconciliacion-medicamentosa', 'accesos-venosos-centrales', 'malas-noticias', 'interacciones-farmacologicas', 'paracentesis-toracocentesis-puncion-lumbar', 'tiroiditis-posparto', 'futilidad-limitacion-esfuerzo', 'ajuste-dosis-renal-hepatica', 'planificacion-anticipada', 'cardiopatia-embarazo', 'antidotos', 'prostata-neoplasias-urologicas', 'consentimiento-confidencialidad', 'cancer-mama', 'sindrome-serotoninergico-neuroleptico', 'principios-bioetica', 'sedacion-paliativa', 'depresores-snc', 'sintomas-final-vida', 'pancreatitis-aguda-cronica', 'neoplasia-endocrina-multiple', 'salicilatos', 'hipogonadismo-ginecomastia', 'alcoholes-toxicos', 'incidentaloma-suprarrenal', 'sindromes-poliuricos', 'sepsis-posaborto', 'acromegalia-hiperprolactinemia', 'salud-mujer-climaterio', 'trastornos-hipofisarios', 'convulsiones-embarazo', 'sindrome-cushing', 'complicaciones-embarazo', 'insuficiencia-suprarrenal', 'insecticidas-raticidas', 'trastornos-psicosexuales', 'esquizofrenia', 'sindromes-somatomorfos', 'micosis-superficiales', 'diarreas-invasivas', 'anorexia-nerviosa', 'sueno-adicciones-suicidio', 'uso-racional-antimicrobianos', 'depresion-ansiedad', 'infecciones-herpesvirus', 'toxicidad-quimio-radioterapia', 'soporte-sintomas-cancer', 'paraneoplasicos-primario-desconocido', 'urgencias-oncologicas', 'biologia-envejecimiento', 'desnutricion-estado-nutricional', 'depresion-adulto-mayor', 'rinitis-alergica', 'otorrinolaringologia-basica', 'oftalmologia-basica', 'coriorretinitis', 'laberintitis', 'cancer-laringe', 'enfermedad-renal-poliquistica', 'nefropatia-tubulointersticial', 'nefrotoxicidad-farmacos', 'litiasis-obstructiva', 'hemodialisis-dialisis-peritoneal', 'terapias-reemplazo-renal-continuas', 'trasplante-renal', 'polifarmacia-deprescripcion', 'tamizaje-oncologico', 'enfermedad-diverticular', 'hepatotoxicidad-farmacos', 'hepatopatia-alcohol-masld', 'hepatitis-virales', 'hemorragia-digestiva', 'citomegalovirus-toxoplasmosis', 'micosis-endemicas-oportunistas', 'infecciones-neutropenico-trasplantado', 'infecciones-osteoarticulares', 'infecciones-tracto-urinario', 'lepra', 'parasitosis-intestinales-tisulares', 'zoonosis-bacterianas-clasicas', 'enfermedades-transmitidas-vectores', 'candidosis', 'infecciones-piel-tejidos-blandos', 'infecciones-transmision-sexual', 'miopatias-inflamatorias', 'fibromialgia-partes-blandas', 'espondiloartritis', 'artritis-reumatoide', 'lumbalgia-hernia-canal-estrecho', 'osteoartritis-artritis-septica', 'fiebre-origen-desconocido', 'esclerosis-sistemica', 'antifosfolipido-sjogren', 'vasculitis-sistemicas', 'cardiopatias-congenitas-adulto', 'gota-cristales', 'valoracion-geriatrica-integral', 'caidas-fragilidad-sarcopenia', 'factores-riesgo-cardiovascular', 'vacunacion-adulto', 'equilibrio-acido-base', 'lupus-eritematoso-sistemico','hta-secundaria', 'valvulopatias', 'arritmias', 'pericarditis-miocarditis', 'enfermedad-tromboembolica-venosa', 'vih-oportunistas','fibrilacion-auricular','cardiopatia-isquemica', 'insuficiencia-cardiaca', 'espirometria', 'endocarditis-infecciosa','nefropatia-diabetica-hipertensiva', 'glomerulopatias-sindromes-glomerulares', 'sodio-potasio-acido-base', 'enfermedad-renal-cronica', 'valoracion-preoperatoria', 'embolia-grasa',
      'anemia-ferropenica', 'anemia-megaloblastica', 'anemia-enfermedad-cronica',
      'anemias-hemoliticas-hereditarias', 'anemias-hemoliticas-adquiridas', 'anemia-aplasica',
      'hemoglobinopatias', 'policitemia-secundaria', 'porfirias',
      'sindromes-mieloproliferativos', 'sindromes-mielodisplasicos', 'leucemia-aguda',
      'leucemia-linfocitica-cronica', 'mieloma-multiple', 'linfomas',
      'alteraciones-plaquetarias-cuantitativas', 'coagulacion-trombofilias',
      'coagulacion-intravascular-diseminada', 'linfadenopatias',
      'alteraciones-serie-blanca', 'hiperesplenismo', 'sindrome-hiperviscosidad',
      'transfusion-hemoderivados', 'cefaleas', 'enfermedad-cerebrovascular',
      'esclerosis-multiple', 'delirium-coma-encefalopatias', 'estado-epileptico',
      'neoplasias-snc-hipertension-intracraneal', 'trastornos-del-movimiento',
      'traumatismo-craneoencefalico', 'sindrome-aortico-agudo',
      'exploracion-abdominal', 'exploracion-cabeza-cuello', 'exploracion-cardiovascular',
      'exploracion-neurologica', 'exploracion-respiratoria', 'exploracion-osteoarticular',
      'exploracion-piel-faneras', 'historia-clinica', 'signos-clasicos',
      'cirrosis-hepatica', 'miocardiopatias', 'sepsis', 'vasopresores-sedantes',
      'enfermedad-arterial-periferica', 'hipertension-arterial', 'dislipidemias',
      'ventilacion-mecanica', 'diabetes-mellitus',
      'cetoacidosis-estado-hiperosmolar', 'obesidad',
      'sindrome-cardiovascular-renal-metabolico', 'osteoporosis',
      'hipotiroidismo', 'hipertiroidismo-tiroiditis', 'urgencias-tiroideas',
      'nodulo-cancer-tiroides', 'metabolismo-oseo-mineral',
      'epoc',
      'asma',
      'neumonia',
      'insuficiencia-respiratoria-sdra',
      'patologia-pleural',
      'enfermedad-intersticial',
      'hipertension-pulmonar',
      'nodulo-cancer-pulmon',
      'apnea-sueno',
      'tuberculosis',
      'sarcoidosis',
      'bronquiectasias',
      'bronquitis-aguda',
      'deterioro-cognitivo-demencias',
      'neuropatias-perifericas',
      'guillain-barre-miastenia',
      'ela-miopatias',
      'meningoencefalitis-infecciosa',
      'encefalitis-autoinmune',
      'vertigo-sindrome-vestibular',
      'disfuncion-organica-multiple',
      'estado-de-choque',
      'lesion-renal-aguda',
      'soporte-nutricional-critico',
      'debilidad-adquirida-uci',
      'psoriasis',
      'urticaria',
      'eccemas',
      'farmacodermias',
      'ampollosas',
      'soporte-vital-avanzado',
      'anafilaxia',
      'abdomen-agudo',
      'supresion-alcoholica',
      'quemaduras',
      'ahogamiento',
      'broncoaspiracion',
      'melanoma',
      'eritemas-reactivos',
      'cancer-cutaneo-no-melanoma',
      'manifestaciones-cutaneas-sistemicas']);
    // Cola de trabajo pendiente de la auditoría: vacía desde agosto de 2026, cuando los 47 temas
    // quedaron revisados. Un tema nuevo debe escribirse cumpliendo los umbrales y entrar en
    // REVISADOS; esta lista ya no puede crecer (COLA_MAXIMA = 0).
    const PENDIENTES = new Set([]);

    /* La explicación de cada pregunta describe la respuesta correcta. Si otra opción se parece
       bastante más a esa explicación que la marcada en `correct`, es señal de que la clave de
       respuesta quedó apuntando a la opción equivocada. Es un heurístico, no una prueba: por eso
       el margen es amplio (6 palabras de contenido). Con margen 6 los 47 temas dan 0 avisos, así
       que cualquier aviso nuevo merece revisarse a mano.
       Encontró 13 de las 23 claves equivocadas que traía `estado-epileptico` de origen. */
    const PALABRAS_VACIAS = new Set(['de', 'la', 'el', 'los', 'las', 'un', 'una', 'unos', 'unas',
      'y', 'o', 'en', 'con', 'por', 'para', 'que', 'se', 'su', 'sus', 'del', 'al', 'es', 'son',
      'como', 'mas', 'menos', 'no', 'si', 'sin', 'sobre', 'entre', 'cuando', 'donde', 'cual',
      'cuales', 'este', 'esta', 'estos', 'estas', 'lo', 'le', 'les', 'ha', 'han', 'hay', 'ser',
      'estan', 'tras', 'ante', 'desde', 'hasta', 'cada', 'tambien', 'pero', 'aunque']);
    const palabrasDe = s => new Set(
      (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
        .match(/[a-z0-9]+/g)?.filter(w => w.length > 3 && !PALABRAS_VACIAS.has(w)) || []);
    const enComun = (a, b) => [...a].filter(w => b.has(w)).length;

    // Cada pregunta se empareja con la explicación que le corresponde: la suya si es suelta, la
    // del caso completo si es un paso de cascada.
    const conExplicacion = quiz => (quiz || []).flatMap(q => q.type === 'cascade'
      ? (q.steps || []).map(s => [s, q.explanation])
      : [[q, q.explanation]])
      .filter(([q, exp]) => exp && Array.isArray(q.options) && q.options.length === 4
        && typeof q.correct === 'number');

    function clavesSospechosas(quiz) {
      const malas = [];
      for (const [q, exp] of conExplicacion(quiz)) {
        const e = palabrasDe(exp);
        if (!e.size) continue;
        const puntos = q.options.map(o => enComun(palabrasDe(o), e));
        const mejor = puntos.indexOf(Math.max(...puntos));
        if (mejor !== q.correct && puntos[mejor] >= puntos[q.correct] + 6) {
          malas.push(`"${q.q.slice(0, 60)}…" marca [${q.correct}] pero la explicación describe [${mejor}]`);
        }
      }
      return malas;
    }

    // Esta comprobación corre sobre TODOS los temas, revisados o no: una clave de respuesta
    // equivocada es un error de contenido que el alumno estudia mal, no una cuestión de estilo.
    for (const entry of registry) {
      const topic = await loadTopic(entry.id);
      test(`quiz[${entry.id}]: la opción marcada como correcta concuerda con la explicación`, () => {
        const malas = clavesSospechosas(topic.study.quiz);
        assert(malas.length === 0, 'posible clave de respuesta equivocada: ' + malas.join(' | '));
      });
    }

    test('quiz: todo tema del registro está clasificado como revisado o pendiente', () => {
      const sinClasificar = registry.map(e => e.id).filter(id => !REVISADOS.has(id) && !PENDIENTES.has(id));
      assert(sinClasificar.length === 0,
        `tema(s) sin clasificar en tests.js: ${sinClasificar.join(', ')}. Si sus preguntas ya cumplen los umbrales agrégalo a REVISADOS; si no, a PENDIENTES.`);
    });

    // Este número solo baja. Cada tema corregido se mueve a REVISADOS y aquí se decrementa;
    // si un tema nuevo llega con preguntas que no cumplen, la cola crece y esta prueba falla.
    const COLA_MAXIMA = 0;
    test('quiz: la cola de temas pendientes de revisar no crece', () => {
      const pendientesReales = registry.map(e => e.id).filter(id => PENDIENTES.has(id));
      assert(pendientesReales.length <= COLA_MAXIMA,
        `la cola creció a ${pendientesReales.length} temas (máximo ${COLA_MAXIMA}). Un tema nuevo debe escribirse cumpliendo los umbrales y entrar en REVISADOS.`);
    });

    for (const entry of registry) {
      if (!REVISADOS.has(entry.id)) continue;
      const topic = await loadTopic(entry.id);
      const m = metricas(topic.study.quiz);

      test(`opciones[${entry.id}]: la correcta no es sistemáticamente la más larga`, () => {
        assert(m, 'sin preguntas evaluables');
        assert(m.pctMasLarga <= 40, `la correcta es la más larga en ${m.pctMasLarga.toFixed(1)}% de ${m.n} preguntas (umbral 40%, azar 25%)`);
      });
      test(`opciones[${entry.id}]: longitud comparable entre las 4 opciones`, () => {
        assert(m.ratioMedio <= 1.15, `la correcta mide ${m.ratioMedio.toFixed(2)}x el promedio de los distractores (umbral 1.15x)`);
        assert(m.atipicas.length === 0, `${m.atipicas.length} pregunta(s) con una opción >2x las otras: "${m.atipicas[0]}"`);
      });
      test(`opciones[${entry.id}]: sin lenguaje absolutista solo en los distractores`, () => {
        assert(m.pctAbsSoloDistractores <= 10, `${m.pctAbsSoloDistractores.toFixed(1)}% de las preguntas marcan los distractores con "nunca/siempre/exclusivamente" (umbral 10%)`);
      });
    }
  }

  /* ---------------- Integridad de enlaces: topicId del temario vs. temas registrados ----------------
     topics/temario-index.js referencia temas construidos con `{ label, topicId }`. Si un topicId
     apunta a un tema que no existe en el registro (typo, tema renombrado/eliminado), el ítem del
     temario queda roto en silencio — esta prueba lo hubiera atrapado en el commit de hoy mismo. */
  {
    const { temarioBlocks } = await import('./topics/temario-index.js');
    const registeredIds = new Set(registry.map(t => t.id));
    const clustersOf = b => b.groups ? b.groups.flatMap(g => g.clusters) : b.clusters;
    const brokenLinks = [];
    for (const b of temarioBlocks) {
      for (const c of clustersOf(b)) {
        for (const it of c.items) {
          if (typeof it !== 'string' && it.topicId && !registeredIds.has(it.topicId)) {
            brokenLinks.push(`"${it.label}" (bloque "${b.title}") → topicId inexistente: ${it.topicId}`);
          }
        }
      }
    }
    test('temario: todos los topicId referenciados existen en topics/registry.js', () => {
      assert(brokenLinks.length === 0, brokenLinks.join(' | '));
    });
  }

  render();
}

function render() {
  reponerHerramientas();
  const pass = results.filter(r => r.pass).length;
  const fail = results.length - pass;
  const root = document.getElementById('test-results');
  root.innerHTML = `
    <div class="home-progress-stats" style="margin-bottom:20px;">
      <div class="home-stat"><span class="home-stat-n">${results.length}</span><span class="home-stat-l">Pruebas</span></div>
      <div class="home-stat"><span class="home-stat-n" style="color:#2f6f5e;">${pass}</span><span class="home-stat-l">Pasaron</span></div>
      <div class="home-stat"><span class="home-stat-n" style="color:${fail ? '#8c3a34' : 'var(--ink-faint)'};">${fail}</span><span class="home-stat-l">Fallaron</span></div>
    </div>
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead><tr><th>Prueba</th><th>Resultado</th></tr></thead>
        <tbody>${results.map(r => `<tr><td>${r.name}</td><td style="color:${r.pass ? '#2f6f5e' : '#8c3a34'};font-weight:600;">${r.pass ? 'OK' : 'FALLÓ: ' + r.error}</td></tr>`).join('')}</tbody>
      </table>
    </div>`;
  document.title = `Tests (${pass}/${results.length}): MIOsler`;
}

run().catch(e => {
  reponerHerramientas();
  document.getElementById('test-results').innerHTML = `<div class="auth-error">Error fatal al correr las pruebas: ${e.message}</div>`;
});
