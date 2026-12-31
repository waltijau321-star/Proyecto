// topics/ajuste-dosis-renal-hepatica/calculators.js - función renal para dosificar y ajuste por fármaco.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   dosisRenalCG: Cockcroft-Gault. Peso según [4]: real si es menor que el ideal, ajustado si llega a 120 % del ideal, ideal en el resto.
//     Ajustado = ideal + 0,4 × (real - ideal) [6]. Con un anticoagulante directo, siempre el peso real [3].
//   tfgSinIndexar: TFG × superficie / 1,73 [1], con la superficie de Mosteller [3].
//   farmacoRinon: [1] [2] [3] [5] [11] a [19]. Si la fuente no da cifra, se dice.
//   farmacoHigado: [7] a [10], por clase de Child-Pugh.
//   antibioticoAki: [5]. Diferir la reducción de los de margen amplio las primeras 48 horas.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_MORADO = '#5a3a6b';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const entre = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b;
const coma = (x, d = 0) => String(Number(x.toFixed(d))).replace('.', ',');
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const CAMBIA = 'La creatinina está cambiando: esta cifra no refleja al riñón de hoy. Si sube, el riñón filtra menos de lo que dice.';

/* ---------- Cockcroft-Gault con el peso que toca ---------- */
export function dosisRenalCG(v) {
  if (!entre(v.edad, 18, 110) || !entre(v.peso, 30, 250) || !entre(v.talla, 130, 220) || !entre(v.cr, 0.2, 20)) return null;
  if (!['f', 'm'].includes(v.sexo) || !['general', 'acod'].includes(v.uso)) return null;
  const ideal = (v.sexo === 'm' ? 50 : 45.5) + 2.3 * (v.talla / 2.54 - 60);
  const cg = p => (140 - v.edad) * p / (72 * v.cr) * (v.sexo === 'f' ? 0.85 : 1);
  let peso = ideal, cual = 'ideal';
  if (v.uso === 'acod') { peso = v.peso; cual = 'real'; }
  else if (v.peso < ideal) { peso = v.peso; cual = 'real'; }
  else if (v.peso >= 1.2 * ideal) { peso = ideal + 0.4 * (v.peso - ideal); cual = 'ajustado'; }
  const crcl = cg(peso), real = cg(v.peso);
  const detalle = [`Peso usado: ${cual}, ${coma(peso, 1)} kg.`];
  if (v.uso === 'acod') detalle.push('Los anticoagulantes directos se dosifican siempre con el peso real.');
  else if (Math.round(real) !== Math.round(crcl)) detalle.push(`Con el peso real saldría ${coma(real)} mL/min. Si las dos cifras caen en tramos distintos, decidir por el riesgo: margen estrecho, la baja; infección grave, la alta.`);
  if (v.cambia) detalle.push(CAMBIA);
  detalle.push('Siguiente paso: abrir «Fármaco y riñón».');
  return R('ok', `Depuración: ${coma(crcl)} mL/min`, v.cambia ? C_AMBAR : crcl < 30 ? C_ROJO : crcl < 60 ? C_AMBAR : C_VERDE, detalle, { crcl, real, ideal, peso, cual });
}

/* ---------- TFG sin indexar ---------- */
export function tfgSinIndexar(v) {
  if (!entre(v.tfg, 3, 180) || !entre(v.peso, 30, 250) || !entre(v.talla, 130, 220)) return null;
  const sc = Math.sqrt(v.talla * v.peso / 3600), abs = v.tfg * sc / 1.73;
  const dif = Math.abs(abs - v.tfg) / v.tfg;
  return R(dif < 0.1 ? 'igual' : 'distinta', `TFG para dosificar: ${coma(abs)} mL/min`, dif < 0.1 ? C_VERDE : C_AMBAR, [
    `Superficie corporal: ${coma(sc, 2)} m².`,
    dif < 0.1 ? 'Casi igual que la del laboratorio: puedes usar cualquiera de las dos.' : `La del laboratorio (${coma(v.tfg)}) ${abs > v.tfg ? 'se queda corta: con ella darías de menos' : 'exagera: con ella darías de más'}.`,
    'La del laboratorio sigue sirviendo para el estadio de la enfermedad renal.'
  ], { sc, abs });
}

/* ---------- Fármaco y riñón ---------- */
const DIAL = 'En hemodiálisis';
const cefe = (a, b, c, d) => x => x > 60 ? [C_VERDE, `Habitual: ${a}`, []] : x >= 30 ? [C_AMBAR, b, []] : x >= 11 ? [C_AMBAR, c, []] : [C_ROJO, d, []];
const CEFE_NOTA = ['La primera dosis va completa.', 'Confusión, mioclonías o convulsiones: pensar en la cefepima y pedir electroencefalograma.'];
export const RINON = {
  gabapentina: ['Gabapentina', x => x >= 60 ? [C_VERDE, 'Dosis habitual', []] : x >= 30 ? [C_AMBAR, 'Máximo 700 mg cada 12 horas', []] : x >= 15 ? [C_AMBAR, 'Máximo 700 mg una vez al día', []] : [C_ROJO, 'Máximo 300 mg una vez al día', []], ['Empezar por debajo del máximo y vigilar sueño, temblor y mioclonías.', `${DIAL}: 100 a 300 mg extra después de la sesión.`]],
  pregabalina: ['Pregabalina', x => x >= 60 ? [C_VERDE, 'Hasta 600 mg al día', []] : x >= 30 ? [C_AMBAR, 'Máximo 300 mg al día, repartidos', []] : x >= 15 ? [C_AMBAR, 'Máximo 150 mg al día, repartidos', []] : [C_ROJO, 'Máximo 75 mg una vez al día', []], ['Empezar por debajo del máximo.', `${DIAL}: 75 a 150 mg extra después de la sesión.`]],
  cefepima8: ['Cefepima, si tocaban 2 g cada 8 horas', cefe('2 g cada 8 horas', '2 g cada 12 horas', '2 g cada 24 horas', '1 g cada 24 horas'), CEFE_NOTA],
  cefepima12: ['Cefepima, si tocaban 2 g cada 12 horas', cefe('2 g cada 12 horas', '2 g cada 24 horas', '1 g cada 24 horas', '500 mg cada 24 horas'), CEFE_NOTA],
  cefepima1: ['Cefepima, si tocaba 1 g cada 12 horas', cefe('1 g cada 12 horas', '1 g cada 24 horas', '500 mg cada 24 horas', '250 mg cada 24 horas'), CEFE_NOTA],
  fluconazol: ['Fluconazol', x => x > 50 ? [C_VERDE, 'Dosis habitual', []] : [C_AMBAR, 'Mitad de la dosis de mantenimiento', []], ['La dosis de carga va completa.', `${DIAL}: la dosis completa después de cada sesión, o la mitad a diario.`]],
  aciclovir: ['Aciclovir o valaciclovir', x => x >= 60 ? [C_VERDE, 'Dosis habitual, bien hidratado', []] : [C_AMBAR, 'Sí necesita ajuste: consultar la cifra', ['Esta guía no la incluye: buscarla en la ficha del fármaco.']], ['Confusión o alucinaciones en los primeros días: pensar en el fármaco.', `${DIAL}: darlo después de la sesión.`]],
  enoxaparina: ['Enoxaparina para prevenir trombosis', x => x >= 30 ? [C_VERDE, '40 mg al día', []] : [C_AMBAR, 'De 20 a 30 mg al día, según el país', ['La etiqueta británica usa 20 mg; la de Estados Unidos, 30 mg.', 'Vigilar sangrado, sobre todo después de los 75 años.']], ['Esta cifra es solo para prevenir, no para tratar una trombosis.', 'En diálisis no está aprobada para esto: decidir con nefrología.']],
  acod: ['Anticoagulante directo', x => x >= 60 ? [C_VERDE, 'Usar su calculadora', []] : [C_AMBAR, 'Revisar la dosis en su calculadora', []], ['Está en «Fibrilación Auricular»: cada uno tiene sus criterios.', 'Se usa Cockcroft-Gault con el peso real.', 'Bajar la dosis sin cumplir los criterios deja al paciente sin protección.']],
  metformina: ['Metformina (usar la TFG)', x => x >= 60 ? [C_VERDE, 'Dosis habitual', ['Función renal cada año.']] : x >= 45 ? [C_AMBAR, 'Seguir igual; bajar si hay mala perfusión o hipoxia', ['Función renal cada 3 a 6 meses.']] : x >= 30 ? [C_AMBAR, 'Mitad de la dosis', ['Función renal cada 3 a 6 meses.']] : [C_ROJO, 'Suspender y no iniciar', []], []],
  isglt2: ['Inhibidor de SGLT2 (usar la TFG)', x => x >= 20 ? [C_VERDE, 'Se puede iniciar', []] : [C_AMBAR, 'No iniciar; si ya lo toma, puede seguir', ['Suspender si empieza diálisis o no lo tolera.']], ['Pausarlo en ayuno prolongado, cirugía o enfermedad crítica.']],
  morfina: ['Morfina o codeína', x => x >= 60 ? [C_VERDE, 'Dosis habitual', []] : [C_ROJO, 'Evitar: elegir otro opioide', ['Sus metabolitos se acumulan: sedación, mioclonías y respiración lenta.', 'Más seguros: fentanilo, buprenorfina, metadona o hidromorfona, a dosis baja.']], ['No juntar un opioide con gabapentina o benzodiacepinas.']],
  aine: ['Antiinflamatorio (AINE)', x => x >= 60 ? [C_VERDE, 'Curso corto si no hay otro riesgo', []] : x >= 30 ? [C_AMBAR, 'Evitar; paracetamol primero', ['Si no hay otra opción, 5 días o menos.']] : [C_ROJO, 'No usar', ['Paracetamol primero.']], ['Riesgo mayor con diurético, IECA o ARA-II, deshidratación o insuficiencia cardiaca.']],
  baclofeno: ['Baclofeno', x => x >= 60 ? [C_VERDE, 'Dosis habitual', []] : x >= 30 ? [C_AMBAR, 'Preferir otro fármaco', []] : [C_ROJO, 'Evitar', ['Una sola tableta de 10 mg ha causado encefalopatía en diálisis.']], ['Con encefalopatía, la hemodiálisis lo elimina.']],
  colchicina: ['Colchicina en el brote de gota', x => x >= 30 ? [C_VERDE, 'Dosis baja: está en su tema', ['Ver «Gota y enfermedad por depósito de cristales».']] : [C_AMBAR, 'Con cautela, a dosis reducida', ['En una serie de 54 pacientes, 3 de cada 4 cursos usaron 0,5 mg al día o menos, y ninguno pasó de 1 mg.', 'El corticoide es la alternativa.']], ['Con claritromicina o ciclosporina y daño renal está contraindicada: puede ser mortal.']],
  alopurinol: ['Alopurinol', x => x >= 60 ? [C_VERDE, 'Empezar con 100 mg al día o menos', []] : [C_AMBAR, 'Empezar más bajo y subir igual', []], ['Subir poco a poco hasta la meta de ácido úrico, también con la función baja.', 'Suspender ante cualquier erupción.']],
  metotrexato: ['Metotrexato semanal', x => x >= 60 ? [C_VERDE, 'Dosis habitual, con biometría', []] : x >= 45 ? [C_AMBAR, 'El riesgo grave se duplica', ['Valorar otra opción con reumatología.']] : [C_ROJO, 'El riesgo grave casi se triplica', ['Preferir otra opción.']], ['Riesgo: médula, infección, pulmón e hígado en los primeros 90 días.', 'Confirmar que lo toma por semana, no a diario.']]
};
export function farmacoRinon(v) {
  if (!Object.hasOwn(RINON, v.farmaco || '') || !entre(v.fg, 1, 200)) return null;
  const [nombre, f, fijas] = RINON[v.farmaco], [color, titulo, propias] = f(v.fg);
  return R(v.farmaco, `${nombre}: ${titulo.charAt(0).toLowerCase()}${titulo.slice(1)}`, v.cambia ? C_AMBAR : color, [...propias, ...fijas, ...(v.cambia ? [CAMBIA] : [])], { consejo: titulo });
}

/* ---------- Fármaco e hígado ---------- */
// [nombre, A, B, C, notas]. Cada clase: 'u' usar, 'b' bajar, 'e' evitar, con su texto.
const igual = t => [t, t, t];
export const HIGADO = {
  paracetamol: ['Paracetamol', ...igual(['u', 'hasta 2 g al día']), ['Es el analgésico de elección: 500 mg cada 6 horas.', 'Contar el que traen los antigripales.']],
  aine: ['Antiinflamatorio (AINE)', ...igual(['e', 'evitar']), ['Falla renal, ascitis y sangrado, incluso en cursos cortos.', 'El gel tópico se absorbe poco.']],
  tramadol: ['Tramadol', ...igual(['b', 'dosis baja']), ['Baja el umbral de convulsiones. Cuidado con antidepresivos.']],
  codeina: ['Codeína', ['b', 'mejor otra opción'], ['e', 'evitar'], ['e', 'evitar'], ['El hígado tiene que activarla: alivia menos y es impredecible.']],
  morfina: ['Morfina', ['b', 'mitad de la dosis'], ['b', 'mitad de la dosis'], ['e', 'mejor otra opción'], ['Las fuentes no coinciden: van de bajar a la mitad a evitarla.', 'Laxante desde el primer día: el estreñimiento lleva a encefalopatía.']],
  oxicodona: ['Oxicodona', ...igual(['b', '2,5 mg cada 6 a 8 horas, si hace falta']), ['Solo dolor agudo intenso y por pocos días.', 'Laxante desde el primer día.']],
  gabapentina: ['Gabapentina', ...igual(['b', 'empezar con 300 mg al día']), ['No pasa por el hígado, pero favorece la encefalopatía.', 'Ajustarla también al riñón.']],
  amitriptilina: ['Amitriptilina o nortriptilina', ...igual(['b', 'dosis baja']), ['Nortriptilina: 10 mg por la noche para empezar.', 'Sedación y estreñimiento.']],
  isrs: ['Fluoxetina, paroxetina, venlafaxina o mirtazapina', ...igual(['b', 'cerca de la mitad de la dosis']), ['Fluoxetina: la mitad o en días alternos.', 'Subir despacio.']],
  diazepam: ['Diazepam', ...igual(['b', 'mitad de la dosis']), ['Puede desencadenar encefalopatía: usarlo solo si es imprescindible.']],
  carbamazepina: ['Carbamazepina', ...igual(['e', 'evitar']), ['Buscar otro antiepiléptico con neurología.']],
  esomeprazol: ['Esomeprazol', ['u', 'dosis habitual'], ['u', 'dosis habitual'], ['b', 'máximo 20 mg al día'], ['Es el único aconsejado en la clase C.', 'Confirmar que de verdad lo necesita.']],
  omeprazol: ['Omeprazol', ['b', 'máximo 20 mg al día'], ['b', 'máximo 20 mg al día'], ['e', 'evitar'], ['En la clase C, esomeprazol.']],
  pantoprazol: ['Pantoprazol o lansoprazol', ...igual(['e', 'preferir esomeprazol']), ['La exposición sube de 4 a 8 veces.', 'Es el consejo de un panel holandés, con poca evidencia clínica.']],
  propranolol: ['Propranolol o carvedilol', ...igual(['b', 'empezar bajo y subir despacio']), ['El primer paso por el hígado se pierde y llega más fármaco a la sangre.', 'La dosis para las várices está en «Cirrosis».']],
  metoprolol: ['Metoprolol', ['b', 'dosis baja'], ['b', 'dosis baja'], ['e', 'evitar'], ['Atenolol se consideró seguro, pero sale por el riñón.']],
  ieca: ['IECA o ARA-II', ['u', 'con vigilancia'], ['b', 'con mucha vigilancia'], ['e', 'evitar'], ['Vigilar presión, creatinina y potasio.', 'Con ascitis, ver «Cirrosis».']],
  amlodipino: ['Amlodipino', ...igual(['b', 'empezar con dosis baja']), ['Vigilar la presión: en la cirrosis suele ser baja.']],
  estatina: ['Estatina', ['b', 'dosis baja'], ['b', 'dosis baja'], ['e', 'no iniciar sin hepatología'], ['La lista holandesa desaconseja la atorvastatina.', 'Simvastatina, pravastatina y rosuvastatina: según la clase y a dosis menor.']],
  clopidogrel: ['Clopidogrel', ['u', 'dosis habitual'], ['u', 'dosis habitual'], ['e', 'evitar'], ['Con endoprótesis reciente, decidir con cardiología.']],
  metformina: ['Metformina', ['u', 'dosis habitual'], ['b', 'solo si está compensado'], ['e', 'no usar si está descompensado'], ['Primero manda el riñón: por debajo de 30 se suspende.', 'Ver «Cirrosis».']],
  ondansetron: ['Ondansetrón', ...igual(['b', 'menos dosis o más espacio']), ['Vigilar el QT y el estreñimiento.']],
  domperidona: ['Domperidona', ['b', 'dosis baja'], ['b', 'dosis baja'], ['e', 'evitar'], []],
  antibiotico: ['Ciprofloxacino o cefotaxima', ...igual(['u', 'sin ajuste por el hígado']), ['Revisar la dosis para el riñón.']]
};
export function farmacoHigado(v) {
  if (!Object.hasOwn(HIGADO, v.farmaco || '') || !['A', 'B', 'C'].includes(v.clase)) return null;
  const f = HIGADO[v.farmaco], [tipo, texto] = f['ABC'.indexOf(v.clase) + 1];
  return R(tipo, `${f[0]}, clase ${v.clase}: ${texto}`, { u: C_VERDE, b: C_AMBAR, e: C_ROJO }[tipo], [...f[4], ...(v.encefalopatia && ['tramadol', 'codeina', 'morfina', 'oxicodona', 'gabapentina', 'amitriptilina', 'diazepam'].includes(v.farmaco) ? ['Ya tuvo encefalopatía: buscar una alternativa que no sede.'] : []), ...(f[4].length ? [] : ['Buscar una alternativa si no la tolera.'])]);
}

/* ---------- Antibiótico y lesión renal aguda ---------- */
export function antibioticoAki(v) {
  if (!['menos', 'mas', 'cronica'].includes(v.momento) || !['amplio', 'cefepima', 'estrecho'].includes(v.tipo)) return null;
  const carga = 'La dosis de carga va completa siempre.';
  if (v.trr) return R('trr', 'No reducir como si no tuviera riñón', C_AZUL, [carga, 'La terapia continua elimina mucho antibiótico: usar la dosis para esa terapia, no la de la creatinina.', v.tipo === 'estrecho' ? 'Medir niveles: es la única forma de acertar.' : 'Pedir ayuda a farmacia o nefrología. Reajustar si la terapia se detiene.']);
  if (v.tipo === 'estrecho') return R('estrecho', 'Carga completa y después, por niveles', C_AMBAR, [carga, 'Vancomicina y aminoglucósidos: la siguiente dosis se decide con el nivel.', 'Valorar cada día si hay una opción menos tóxica para el riñón.']);
  if (v.momento === 'menos') return R('esperar', 'Todavía no bajar la dosis', C_VERDE, [carga, 'Más de la mitad de las lesiones renales al ingreso se recuperan en 48 horas.', 'Bajar pronto se asoció con más fracasos del tratamiento.', ...(v.tipo === 'cefepima' ? ['Con cefepima, revisar la conciencia en cada turno.'] : []), 'Volver a decidir a las 48 horas.']);
  return R('ajustar', v.momento === 'mas' ? 'Ahora sí, ajustar a la función actual' : 'Ajustar desde la segunda dosis', C_AMBAR, [carga, v.momento === 'mas' ? 'La lesión ya se sostiene más de 48 horas.' : 'La función es estable: la depuración sirve.', ...(v.tipo === 'cefepima' ? ['Cefepima: la dosis está en «Fármaco y riñón». Vigilar confusión y mioclonías.'] : []), 'Revisar a diario: si el riñón mejora, subir otra vez.']);
}

/* ---------- Descriptores ---------- */
const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', label, placeholder, step, min: '0', required: false, ...(row ? { row } : {}) });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs, row) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))], ...(row ? { row } : {}) });
const minus = s => s.charAt(0).toLowerCase() + s.slice(1);

export const calculators = [
  {
    key: 'dosisRenalCG', title: 'Depuración para dosificar', accent: C_AZUL,
    subtitle: 'Cockcroft-Gault con el peso que corresponde',
    incompleteMsg: 'Completa edad, sexo, peso, talla en centímetros, creatinina y para qué fármaco.',
    fields: [
      n('edad', 'adr-c-eda', 'Edad (años)', 'ej. 78', 'a'), sel('sexo', 'adr-c-sex', 'Sexo', [['f', 'Mujer'], ['m', 'Hombre']], 'a'),
      n('peso', 'adr-c-pes', 'Peso real (kg)', 'ej. 92', 'b', '0.1'), n('talla', 'adr-c-tal', 'Talla (cm)', 'ej. 158', 'b'),
      n('cr', 'adr-c-cre', 'Creatinina (mg/dL)', 'ej. 1,4', null, '0.01'),
      sel('uso', 'adr-c-uso', '¿Para qué fármaco?', [['general', 'Cualquier otro'], ['acod', 'Anticoagulante directo']]),
      chk('cambia', 'adr-c-cam', 'La creatinina subió o bajó en los últimos días')
    ],
    compute: v => dosisRenalCG(v),
    format: r => formatear(r, 'Reglas de peso de Brown 2020 y Awdishu 2018. No hay una estrategia validada para todos: es un punto de partida.'),
    fragment: r => `${r.titulo} (Cockcroft-Gault, peso ${r.cual})`
  },
  {
    key: 'tfgSinIndexar', title: 'TFG sin indexar', accent: C_VERDE,
    subtitle: 'Para personas muy pequeñas o muy grandes',
    incompleteMsg: 'Escribe la TFG del laboratorio, el peso y la talla en centímetros.',
    fields: [n('tfg', 'adr-t-tfg', 'TFG del laboratorio (mL/min/1,73 m²)', 'ej. 58'), n('peso', 'adr-t-pes', 'Peso (kg)', 'ej. 42', 'a', '0.1'), n('talla', 'adr-t-tal', 'Talla (cm)', 'ej. 150', 'a')],
    compute: v => tfgSinIndexar(v),
    format: r => formatear(r, 'KDIGO 2024: útil en pesos extremos, con margen estrecho o cuando hace falta una concentración mínima.'),
    fragment: r => r.titulo
  },
  {
    key: 'farmacoRinon', title: 'Fármaco y riñón', accent: C_AMBAR,
    subtitle: 'Qué hacer según la función renal',
    incompleteMsg: 'Elige el fármaco y escribe la función renal en mL/min.',
    fields: [sel('farmaco', 'adr-r-far', 'Fármaco', Object.entries(RINON).map(([k, f]) => [k, f[0]])), n('fg', 'adr-r-fgg', 'Depuración o TFG (mL/min)', 'ej. 28'), chk('cambia', 'adr-r-cam', 'La creatinina subió o bajó en los últimos días')],
    compute: v => farmacoRinon(v),
    format: r => formatear(r, 'Solo adultos. No es una lista completa: si el fármaco no aparece, revisar su ficha técnica.'),
    fragment: r => r.titulo
  },
  {
    key: 'farmacoHigado', title: 'Fármaco e hígado', accent: C_MORADO,
    subtitle: 'Cirrosis: usar, bajar o evitar',
    incompleteMsg: 'Elige el fármaco y la clase de Child-Pugh.',
    fields: [sel('farmaco', 'adr-h-far', 'Fármaco', Object.entries(HIGADO).map(([k, f]) => [k, f[0]])), sel('clase', 'adr-h-cla', 'Child-Pugh (se calcula en «Cirrosis»)', [['A', 'A: 5 o 6 puntos'], ['B', 'B: 7 a 9 puntos'], ['C', 'C: 10 a 15 puntos']]), chk('encefalopatia', 'adr-h-enc', 'Ya tuvo encefalopatía')],
    compute: v => farmacoHigado(v),
    format: r => formatear(r, 'Weersink 2018, Dafonte 2023 y Holman 2023. Evidencia escasa: empezar bajo y revisar pronto.'),
    fragment: r => r.titulo
  },
  {
    key: 'antibioticoAki', title: 'Antibiótico y lesión renal aguda', accent: C_ROJO,
    subtitle: '¿Bajo ya la dosis?',
    incompleteMsg: 'Elige desde cuándo está así el riñón y qué tipo de antibiótico es.',
    fields: [
      sel('momento', 'adr-a-mom', 'El riñón está así desde hace', [['menos', 'Menos de 48 horas'], ['mas', 'Más de 48 horas'], ['cronica', 'Meses, y está estable']]),
      sel('tipo', 'adr-a-tip', 'Antibiótico', [['amplio', 'Betalactámico (menos cefepima)'], ['cefepima', 'Cefepima'], ['estrecho', 'Vancomicina o aminoglucósido']]),
      chk('trr', 'adr-a-trr', 'Está en terapia de reemplazo renal continua')
    ],
    compute: v => antibioticoAki(v),
    format: r => formatear(r, 'Tee 2025. Pensado para el paciente grave con infección.'),
    fragment: r => `Antibiótico: ${minus(r.titulo)}`
  }
];

export default { calculators };
