// topics/polifarmacia-deprescripcion/calculators.js - suma de sedantes, fármacos según el riñón, plan de retirada e IBP.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Beers 2023: tabla 5 (3 o más activos en el SNC, opioide con benzodiacepina o gabapentinoide, 2 anticolinérgicos),
//       tabla 3 (caídas, delirium, demencia, próstata), tabla 6 (cortes por depuración) y tabla 7 (anticolinérgicos fuertes).
//   [3] Guía australiana 2026: la mitad cada 2 a 4 semanas. [5] IBP 2017. [6] Hipnóticos Z 2018. [11] Benzodiacepinas 2025 (no incluye los Z). [7] Antipsicóticos 2018.
//   [10] Cockcroft-Gault.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_TEMA = '#4f5f7a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const coma = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');

/* ---------- Sedantes y anticolinérgicos ---------- */

// [campo, activo en el SNC, anticolinérgico fuerte]
const CLASES = [
  ['isrs', 1, 0], ['triciclico', 1, 1], ['gaba', 1, 0], ['antiepi', 1, 0], ['antips', 1, 0], ['olanz', 1, 1],
  ['bzd', 1, 0], ['z', 1, 0], ['opioide', 1, 0], ['ciclo', 1, 1], ['relajante', 1, 0], ['antihist', 0, 1], ['vejiga', 0, 1], ['espasmo', 0, 1], ['trihexi', 0, 1]
];

export function cargaSedantes(v) {
  const snc = CLASES.filter(([k, s]) => s && v[k]).length;
  const ach = CLASES.filter(([k, , a]) => a && v[k]).length;
  const d = [`Activos en el sistema nervioso central: ${snc}. Anticolinérgicos fuertes: ${ach}.`];
  const grave = v.opioide && (v.bzd || v.gaba);
  if (v.opioide && v.bzd) d.push('Opioide con benzodiacepina: evitar. Riesgo de sedación profunda, depresión respiratoria y muerte.');
  if (v.opioide && v.gaba) d.push('Opioide con gabapentina o pregabalina: evitar, salvo al cambiar de uno a otro o para bajar el opioide, y con cautela.');
  if (snc >= 3) d.push('Tres o más activos en el SNC: evitar. Aumentan las caídas y las fracturas.');
  if (ach >= 2) d.push('Dos o más anticolinérgicos: evitar. Aumentan el deterioro cognitivo, el delirium y las caídas.');
  const ctx = [];
  if (v.caidas && (snc || ach)) ctx.push('Caídas o fracturas previas: evitar cada uno de estos fármacos salvo que no haya una opción más segura.');
  const cog = ach || v.bzd || v.z || v.antips || v.olanz;
  if (v.cognitivo && (cog || v.opioide)) ctx.push('Delirium o deterioro cognitivo: ' + (cog ? 'evitar anticolinérgicos, benzodiacepinas, hipnóticos Z y antipsicóticos.' : 'el opioide puede desencadenar un delirium; usar la dosis mínima y medidas sin fármacos.'));
  const achNoVejiga = ach - (v.vejiga ? 1 : 0);
  if (v.prostata && achNoVejiga > 0) ctx.push('Síntomas prostáticos: el anticolinérgico puede causar retención de orina.');
  d.push(...ctx);
  if (v.bzd || v.z) d.push('No suspender de golpe la benzodiacepina ni el hipnótico: usar el plan de retirada.');
  if (grave) return R('grave', 'Combinación peligrosa', C_ROJO, d, { snc, ach });
  if (snc >= 3 || ach >= 2) return R('alta', 'Demasiados a la vez', C_NARANJA, d, { snc, ach });
  if (ctx.length) return R('contexto', 'Inapropiado para esta persona', C_AMBAR, d, { snc, ach });
  if (snc + ach === 0) return R('cero', 'Ninguno marcado', C_AZUL, ['Marca los fármacos que toma, también los de venta libre.'], { snc, ach });
  return R('baja', 'Sin combinación de riesgo', C_VERDE, [...d, 'Aun así, revisar si cada uno sigue siendo necesario.'], { snc, ach });
}

/* ---------- Fármacos según la función renal ---------- */

const evitarSi = (n, f) => c => f(c) ? ['evitar', n] : null;
const RENAL = [
  c => c < 15 ? ['evitar', 'Trimetoprima-sulfametoxazol'] : c < 30 ? ['reducir', 'Trimetoprima-sulfametoxazol'] : null,
  evitarSi('Nitrofurantoína', c => c < 30),
  c => c < 30 ? ['reducir', 'Ciprofloxacino'] : null,
  evitarSi('Dabigatrán', c => c < 30),
  c => c < 15 ? ['evitar', 'Rivaroxabán'] : c <= 50 ? ['reducir', 'Rivaroxabán'] : null,
  c => c < 15 || c > 95 ? ['evitar', 'Edoxabán'] : c <= 50 ? ['reducir', 'Edoxabán'] : null,
  c => c < 30 ? ['reducir', 'Enoxaparina'] : null,
  evitarSi('Fondaparinux', c => c < 30),
  evitarSi('Espironolactona', c => c < 30),
  evitarSi('Antiinflamatorios no esteroideos, también celecoxib', c => c < 30),
  evitarSi('Duloxetina', c => c < 30),
  c => c < 60 ? ['reducir', 'Gabapentina y pregabalina'] : null,
  c => c <= 80 ? ['reducir', 'Levetiracetam'] : null,
  c => c < 30 ? ['reducir', 'Tramadol de liberación inmediata (evitar el de liberación prolongada)'] : null,
  c => c < 50 ? ['reducir', 'Famotidina'] : null,
  c => c < 30 ? ['reducir', 'Colchicina, con vigilancia de efectos tóxicos'] : null
];

export function depuracionCG({ edad, peso, sexo, cr }) {
  if (![edad, peso, cr].every(num) || !sexo || edad >= 140) return null;
  return (140 - edad) * peso / (72 * cr) * (sexo === 'F' ? 0.85 : 1);
}

export function farmacosRinonMayor(v) {
  const c = depuracionCG(v);
  if (c === null) return null;
  const x = RENAL.map(f => f(c)).filter(Boolean);
  const evitar = x.filter(y => y[0] === 'evitar').map(y => y[1]);
  const reducir = x.filter(y => y[0] === 'reducir').map(y => y[1]);
  const d = [];
  if (v.aguda) d.push('La creatinina está cambiando: la fórmula no es válida. Tratarlo como lesión renal aguda y no fiarse de esta lista.');
  if (evitar.length) d.push('<strong>Evitar</strong>: ' + evitar.join('; ') + '.');
  if (reducir.length) d.push('<strong>Reducir la dosis</strong>: ' + reducir.join('; ') + '.');
  if (!x.length) d.push('Ninguno de los fármacos de esta lista necesita un cambio.');
  if (c < 60) d.push('Baclofeno: evitarlo si la filtración glomerular estimada es menor de 60. Aquí el corte no es la depuración.');
  d.push('Con un IECA, un ARA-II o sacubitrilo con valsartán, la trimetoprima-sulfametoxazol sube el potasio.');
  const color = c < 30 ? C_ROJO : c < 60 ? C_AMBAR : C_VERDE;
  return R(c < 15 ? 'm15' : c < 30 ? 'm30' : c < 60 ? 'm60' : 'normal', `Depuración de creatinina: ${coma(c)} mL/min`, color, d, { c, evitar, reducir });
}

/* ---------- Plan de retirada ---------- */

const mg = x => coma(x, 2) + ' mg al día';

export function planRetirada(v) {
  if (!v.tipo || !num(v.dosis)) return null;
  const D = v.dosis;
  const esc = (ps, w) => ps.map((p, i) => `Semanas ${i * w + 1} a ${(i + 1) * w}: ${mg(D * p)} (${coma(p * 100)} %)`);
  const pie = 'Redondear cada paso a lo que permitan las tabletas.';
  const freno = v.sintomas ? ['Tiene síntomas de retirada: mantener la dosis actual hasta que cedan y seguir con pasos más pequeños.'] : ['Si aparecen síntomas: mantener la dosis y seguir más despacio.'];
  if (v.tipo === 'bzd') {
    const pasos = [D * 0.95, D * 0.9], d = [];
    if (v.riesgo) d.push('Dosis muy alta o epilepsia: riesgo de convulsiones. No usar este esquema sin un especialista.');
    d.push(...(v.largo
      ? [`Primer paso, de 5 %: bajar a ${mg(pasos[0])}.`, 'Después, de 5 a 10 % cada 6 a 8 semanas, o más lento.']
      : [`Primer paso: bajar a entre ${mg(pasos[1])} (10 %) y ${mg(pasos[0])} (5 %).`, 'Repetir cada 2 a 4 semanas, según cómo responda.']),
      `Tope: 25 % cada 2 semanas. No bajar de ${mg(D * 0.75)} en las primeras 2 semanas.`,
      'Suele tomar meses. Al final, pasos más pequeños.',
      'Si la tableta no permite un paso tan pequeño: usar una presentación de menor dosis o líquida.', ...freno, 'Ofrecer terapia cognitivo-conductual.');
    return R(v.riesgo ? 'bzdRiesgo' : 'bzd', v.riesgo ? 'Benzodiacepina: retirada con especialista' : `Benzodiacepina: ${v.largo ? 'empezar con 5 %' : 'bajar de 5 a 10 %'}`, v.riesgo ? C_ROJO : C_TEMA, d, { pasos: v.largo ? [pasos[0]] : pasos });
  }
  if (v.tipo === 'z') {
    const p = [0.75, 0.5, 0.25, 0.125];
    return R('z', 'Hipnótico Z: 8 semanas o más', C_TEMA, [...esc(p, 2), 'Después, suspender. Se pueden intercalar noches sin fármaco.', pie,
      ...(v.largo ? ['Uso prolongado o malestar psicológico: alargar cada escalón.'] : []), ...freno, 'Ofrecer terapia cognitivo-conductual para el insomnio.'], { pasos: p.map(q => D * q) });
  }
  if (v.tipo === 'antips') {
    const p = [0.75, 0.5, 0.25];
    return R('antips', 'Antipsicótico en demencia: 6 semanas', C_TEMA, [...esc(p, 2), 'Después, suspender.', pie,
      ...(v.largo ? ['Síntomas intensos al inicio o uso prolongado: ir más despacio y con vigilancia estrecha.'] : []), 'Revisar cada 1 a 2 semanas. Si la conducta empeora, buscar dolor, infección o estreñimiento.',
      'No aplicar si lo toma por esquizofrenia, trastorno bipolar u otra psicosis.'], { pasos: p.map(q => D * q) });
  }
  if (v.tipo === 'antipsDormir') {
    if (!num(v.semanas)) return null;
    return v.semanas < 6
      ? R('dormirYa', 'Suspender de una vez', C_VERDE, ['Menos de 6 semanas de uso para dormir: no hace falta bajarlo poco a poco.', 'Hablar de hábitos y terapia para el insomnio.'], { pasos: [] })
      : R('dormirLento', 'Considerar bajarlo antes de suspender', C_AMBAR, ['Seis semanas o más de uso para dormir.', `Primer paso razonable: ${mg(D / 2)} por 1 a 2 semanas.`, pie, 'Hablar de hábitos y terapia para el insomnio.'], { pasos: [D / 2] });
  }
  if (v.tipo === 'general') {
    if (!num(v.tableta)) return null;
    const fin = v.tableta / 2, pasos = [];
    let x = D;
    while (x / 2 >= fin - 1e-9 && pasos.length < 12) { x /= 2; pasos.push(x); }
    const d = pasos.length ? pasos.map((p, i) => `Paso ${i + 1}, de 2 a 4 semanas: ${mg(p)}`) : ['Ya está en la dosis más baja, o por debajo.'];
    return R('general', pasos.length ? `De ${pasos.length * 2} a ${pasos.length * 4} semanas en ${pasos.length} ${pasos.length === 1 ? 'paso' : 'pasos'}` : 'Se puede suspender', C_TEMA,
      [...d, 'Después, suspender.', pie, ...freno, 'Si no lo tolera: reiniciar con cerca de 75 % de la última dosis tolerada, o con la original.'], { pasos });
  }
  return null;
}

/* ---------- ¿Sigue haciendo falta el IBP? ---------- */

export function ibpSeguir(v) {
  if (!v.motivo) return null;
  const factores = [v.edad65, v.dosisAlta, v.ulceraPrevia, v.junto].filter(Boolean).length;
  if (v.alarma) return R('alarma', 'No retirar: estudiar primero', C_ROJO, ['Sangrado, dificultad para tragar, anemia o pérdida de peso: valorar endoscopia.']);
  if (v.motivo === 'grave' || (v.ulceraComplicada && !v.aine)) return R('continuar', 'Continuar', C_NARANJA, ['Barrett, esofagitis C o D, úlcera que sangró o hipersecreción: no se retira.', 'Usar la dosis mínima eficaz y comentarlo con gastroenterología.'], { factores });
  if (v.aine) {
    if (v.ulceraComplicada || factores >= 3) return R('aineAlto', 'Continuar: riesgo alto de úlcera', C_ROJO, ['Lo mejor es suspender el AINE.', 'Si es imprescindible: celecoxib más un IBP o misoprostol.', 'Al suspender el AINE, volver a revisar el IBP.'], { factores });
    if (factores >= 1) return R('aineMedio', 'Continuar mientras tome el AINE', C_AMBAR, [`Riesgo moderado: ${factores} ${factores === 1 ? 'factor' : 'factores'}.`, 'IBP o misoprostol, o cambiar a celecoxib sin IBP.', 'Intentar suspender el AINE y después el IBP.'], { factores });
  }
  if (!v.aine && v.junto) return R('antitrombotico', 'Valorar antes de retirar', C_AMBAR, ['Toma aspirina, un corticoide o un anticoagulante: el IBP puede estar protegiendo.', 'Revisar el riesgo de sangrado y si ese fármaco sigue indicado.'], { factores });
  if (!num(v.semanas)) return null;
  if (v.corticoide) return R('corticoide', 'Hay un motivo para continuar', C_AMBAR, ['Beers admite pasar de 8 semanas con un corticoide oral crónico.', 'Revisarlo cuando termine el corticoide.'], { factores });
  if (v.semanas < 4) return R('completar', 'Completar el tratamiento', C_AZUL, ['Lleva menos de 4 semanas. Revisar al cumplirlas.', 'Anotar desde ahora la fecha para suspenderlo.'], { factores });
  if (v.sintomas) return R('sintomas', 'Aún con síntomas: no es el momento', C_AMBAR, ['Revisar cómo lo toma, la dieta, el peso y la cena tardía.', 'Buscar y tratar Helicobacter pylori.', 'Si no cede, valorar endoscopia.'], { factores });
  return R('retirar', 'Se puede bajar o suspender', C_VERDE, [
    v.motivo === 'corto' ? 'El motivo ya terminó: suspenderlo.' : v.motivo === 'nose' ? 'Antes, buscar en el expediente Barrett o una úlcera que sangró. Si no hay, es candidato.' : 'Bajar a la dosis menor, o suspender y tomarlo solo a demanda.',
    ...(v.semanas > 8 ? ['Más de 8 semanas sin un motivo claro: Beers pide evitarlo.'] : []),
    'Para molestias ocasionales: antiácido o alginato.', 'Revisar los síntomas a las 4 y a las 12 semanas. Si vuelven una y otra vez, buscar Helicobacter pylori.'], { factores });
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, ...(row ? { row } : {}) });
const op = (...a) => ({ ...n(...a), required: false });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

export const calculators = [
  {
    key: 'cargaSedantes', title: 'Suma de sedantes y anticolinérgicos', accent: C_ROJO,
    subtitle: 'Combinaciones que Beers pide evitar',
    fields: [
      { type: 'note', text: 'Marca todo lo que toma, también lo de venta libre.' },
      chk('isrs', 'cs-isr', 'ISRS o IRSN (sertralina, escitalopram, duloxetina, venlafaxina)'),
      chk('triciclico', 'cs-tri', 'Tricíclico o paroxetina (amitriptilina, imipramina)'),
      chk('gaba', 'cs-gab', 'Gabapentina o pregabalina'),
      chk('antiepi', 'cs-epi', 'Otro antiepiléptico'),
      chk('antips', 'cs-ant', 'Haloperidol, risperidona, quetiapina o aripiprazol'),
      chk('olanz', 'cs-ola', 'Olanzapina, clozapina o clorpromazina'),
      chk('bzd', 'cs-bzd', 'Benzodiacepina (clonazepam, lorazepam, alprazolam)'),
      chk('z', 'cs-z', 'Zolpidem, eszopiclona o zaleplón'),
      chk('opioide', 'cs-opi', 'Opioide (tramadol, buprenorfina, morfina)'),
      chk('ciclo', 'cs-cic', 'Ciclobenzaprina u orfenadrina'),
      chk('relajante', 'cs-rel', 'Metocarbamol o carisoprodol'),
      chk('antihist', 'cs-his', 'Clorfenamina, difenhidramina, hidroxizina o dimenhidrinato'),
      chk('vejiga', 'cs-vej', 'Oxibutinina, tolterodina o solifenacina'),
      chk('espasmo', 'cs-esp', 'Escopolamina, atropina, diciclomina o hiosciamina'),
      chk('trihexi', 'cs-thx', 'Trihexifenidilo'),
      { type: 'note', text: 'Sobre la persona' },
      chk('caidas', 'cs-cai', 'Caídas o fracturas previas'),
      chk('cognitivo', 'cs-cog', 'Demencia, deterioro cognitivo o delirium previo'),
      chk('prostata', 'cs-pro', 'Hombre con síntomas prostáticos')
    ],
    compute: v => cargaSedantes(v),
    format: r => formatear(r, 'Criterios de Beers 2023, tablas 3, 5 y 7. No incluye todos los fármacos. No se aplica al final de la vida.'),
    fragment: r => r.titulo
  },
  {
    key: 'farmacosRinonMayor', title: 'Fármacos según la función renal', accent: C_AZUL,
    subtitle: 'Depuración de creatinina y lista de Beers',
    incompleteMsg: 'Escribe edad, peso, sexo y creatinina.',
    fields: [
      n('edad', 'fr-eda', 'Edad (años)', 'ej. 84', 'a'),
      n('peso', 'fr-pes', 'Peso (kg)', 'ej. 52', 'a', '0.1'),
      sel('sexo', 'fr-sex', 'Sexo', [{ value: 'F', label: 'Mujer' }, { value: 'M', label: 'Hombre' }]),
      n('cr', 'fr-cre', 'Creatinina (mg/dL)', 'ej. 1,1', null, '0.01'),
      chk('aguda', 'fr-agu', 'La creatinina subió o bajó en los últimos días')
    ],
    compute: v => farmacosRinonMayor(v),
    format: r => formatear(r, 'Cockcroft-Gault con el peso real. Cortes de la tabla 6 de Beers 2023. No es una lista completa: confirmar la dosis en la ficha del fármaco.'),
    fragment: r => r.titulo
  },
  {
    key: 'planRetirada', title: 'Plan de retirada', accent: C_VERDE,
    subtitle: 'Cómo bajar la dosis por semanas',
    incompleteMsg: 'Elige el fármaco y escribe la dosis diaria. Para dormir faltan las semanas de uso; en los demás, la tableta más baja.',
    fields: [
      sel('tipo', 'pr-tip', 'Qué se retira', [
        { value: 'bzd', label: 'Benzodiacepina' }, { value: 'z', label: 'Hipnótico Z (zolpidem, eszopiclona, zaleplón)' }, { value: 'antips', label: 'Antipsicótico por conducta en demencia' },
        { value: 'antipsDormir', label: 'Antipsicótico para dormir' }, { value: 'general', label: 'Otro con riesgo de retirada' }]),
      n('dosis', 'pr-dos', 'Dosis total al día (mg)', 'ej. 2', null, '0.01'),
      op('semanas', 'pr-sem', 'Semanas de uso (solo si es para dormir)', 'ej. 4'),
      op('tableta', 'pr-tab', 'Tableta más baja que se vende, en mg (solo en «otro»)', 'ej. 10', null, '0.01'),
      chk('largo', 'pr-lar', 'Uso de años, malestar psicológico o síntomas intensos al inicio'),
      chk('riesgo', 'pr-rie', 'Epilepsia o dosis muy alta de benzodiacepina'),
      chk('sintomas', 'pr-sin', 'Ya tiene síntomas de retirada')
    ],
    compute: v => planRetirada(v),
    format: r => formatear(r, 'Guía conjunta de 2025 (benzodiacepinas), guías canadienses de 2018 y guía australiana de 2026. Es un punto de partida: el ritmo lo marca el paciente.'),
    fragment: r => r.titulo
  },
  {
    key: 'ibpSeguir', title: '¿Sigue haciendo falta el IBP?', accent: C_TEMA,
    subtitle: 'Continuar, bajar o suspender omeprazol y similares',
    incompleteMsg: 'Elige el motivo y escribe las semanas de uso.',
    fields: [
      sel('motivo', 'ib-mot', '¿Por qué lo toma?', [
        { value: 'erge', label: 'Reflujo o esofagitis leve (A o B)' }, { value: 'corto', label: 'Úlcera no complicada, Helicobacter o terapia intensiva, ya terminado' },
        { value: 'grave', label: 'Barrett, esofagitis C o D, úlcera que sangró o hipersecreción' }, { value: 'proteccion', label: 'Proteger el estómago' }, { value: 'nose', label: 'Nadie lo sabe' }]),
      op('semanas', 'ib-sem', 'Semanas de uso', 'ej. 30'),
      chk('sintomas', 'ib-sin', 'Aún tiene acidez o dolor'),
      chk('alarma', 'ib-ala', 'Sangrado, dificultad para tragar, anemia o pérdida de peso'),
      chk('corticoide', 'ib-cor', 'Corticoide oral crónico'),
      chk('aine', 'ib-ain', 'Toma un AINE a diario'),
      { type: 'note', text: 'Factores de riesgo de úlcera' },
      chk('edad65', 'ib-eda', 'Más de 65 años'),
      chk('dosisAlta', 'ib-dos', 'Dosis alta del AINE'),
      chk('ulceraPrevia', 'ib-ulc', 'Úlcera previa no complicada'),
      chk('junto', 'ib-jun', 'Aspirina, corticoide o anticoagulante a la vez'),
      chk('ulceraComplicada', 'ib-uco', 'Úlcera complicada previa (sangrado o perforación)')
    ],
    compute: v => ibpSeguir(v),
    format: r => formatear(r, 'Guía canadiense de 2017 y Beers 2023. Quien toma antiagregantes o anticoagulantes sin un AINE necesita una valoración aparte.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
