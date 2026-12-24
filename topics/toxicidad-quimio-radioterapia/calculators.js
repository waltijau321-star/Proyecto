// topics/toxicidad-quimio-radioterapia/calculators.js - Prevención del vómito, dosis de antraciclina, diarrea, DPYD y dexrazoxano.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   riesgoVomito: [3] tabla 3 (nivel), [1] tabla 2 (alto), [21] y [22] resúmenes (moderado, bajo, mínimo), [2] tabla 1 (radioterapia), [23] sin NK1.
//   antraciclinaAcumulada: [8] factores de equivalencia y dosis alta; [9] fracción de expulsión.
//   diarreaQuimio: [5] tabla III y recomendaciones. dosisDpyd: [6] tabla 2. dexrazoxano: [13].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;

/* ---------- Vómito ---------- */

const ESQUEMA = [
  ['cisplatino', 'Cisplatino', 3], ['ac', 'Antraciclina con ciclofosfamida', 3], ['dacarbazina', 'Dacarbazina, carmustina o estreptozocina', 3], ['ciclo-alta', 'Ciclofosfamida, 1500 mg/m² o más', 3],
  ['carbo', 'Carboplatino, área de 5 o más', 2.5], ['carbo-baja', 'Carboplatino, área menor de 5', 2], ['oxali', 'Oxaliplatino', 2], ['moderado', 'Irinotecán, antraciclina sola, ifosfamida o ciclofosfamida menor de 1500 mg/m²', 2],
  ['bajo', 'Otro fármaco de riesgo bajo', 1], ['minimo', 'Otro fármaco de riesgo mínimo', 0],
  ['rt-alto', 'Radioterapia sola: cuerpo entero', 'rt3'], ['rt-mod', 'Radioterapia sola: abdomen superior, o cráneo con columna', 'rt2'], ['rt-bajo', 'Radioterapia sola: otro sitio', 'rt0'], ['rt-cis', 'Radioterapia con cisplatino semanal', 'rtc']
];

export function riesgoVomito(v) {
  const e = ESQUEMA.find(x => x[0] === v.esquema);
  if (!e) return null;
  const o = v.sueno ? 'olanzapina 5 mg al acostarse' : 'olanzapina 10 mg';
  const previo = v.fallo ? ['Vomitó en el ciclo anterior: descartar otra causa y usar el esquema del nivel superior.'] : [];
  const n = e[2];
  if (n === 3) {
    const ac = e[0] === 'ac';
    return { clave: v.sinNk1 ? 'alto-sin-nk1' : 'alto', titulo: 'Riesgo alto: más de 90 %', color: C_ROJO, detalle: [
      `Antes de la infusión: antagonista 5-HT3, dexametasona${v.sinNk1 ? '' : ', antagonista NK1'} y ${o}.`,
      v.sinNk1 ? 'Sin NK1 es la alternativa, no la primera opción. Preferir palonosetrón si se consigue.' : 'Si el NK1 es aprepitant 125 mg: 80 mg los días 2 y 3.',
      v.sinNk1 ? `Días 2 a 4: ${o} y dexametasona.` : ac ? `Días 2 a 4: ${o}. Dexametasona, solo el día 1.` : `Días 2 a 4: ${o} y dexametasona.`, ...previo] };
  }
  if (n === 2.5 || n === 2) {
    const nk1 = n === 2.5 || (e[0] === 'oxali' && v.joven);
    return { clave: nk1 ? 'moderado-nk1' : 'moderado', titulo: 'Riesgo moderado: 30 a 90 %', color: C_AMBAR, detalle: [
      `Día 1: antagonista 5-HT3 y dexametasona${nk1 && !v.sinNk1 ? ', más antagonista NK1' : ''}.`,
      ...(nk1 && v.sinNk1 ? ['Este esquema pide NK1. Sin él no hay una alternativa acordada: comentarlo con oncología.'] : []),
      'Sin dexametasona los días siguientes.', ...previo] };
  }
  if (n === 1) return { clave: 'bajo', titulo: 'Riesgo bajo: 10 a 30 %', color: C_VERDE, detalle: ['Un solo fármaco antes de la infusión.', 'Sin prevención los días siguientes.', ...previo] };
  if (n === 0) return { clave: 'minimo', titulo: 'Riesgo mínimo: menos de 10 %', color: C_VERDE, detalle: ['Sin prevención de rutina.', ...previo] };
  if (n === 'rt3') return { clave: 'rt-alto', titulo: 'Radioterapia de riesgo alto', color: C_ROJO, detalle: ['Antagonista 5-HT3 y dexametasona, preventivos.', ...previo] };
  if (n === 'rt2') return { clave: 'rt-moderado', titulo: 'Radioterapia de riesgo moderado', color: C_AMBAR, detalle: ['Antagonista 5-HT3 preventivo. La dexametasona es opcional.', ...previo] };
  if (n === 'rtc') return { clave: 'rt-cisplatino', titulo: 'Radioterapia con cisplatino semanal', color: C_ROJO, detalle: [`Antes del cisplatino: antagonista 5-HT3, dexametasona${v.sinNk1 ? '' : ' y antagonista NK1'}.`, ...(v.sinNk1 ? ['El esquema recomendado incluye NK1: tratar de conseguirlo.'] : []), 'Días 2 a 4: dexametasona.', ...previo] };
  return { clave: 'rt-bajo', titulo: 'Radioterapia de riesgo bajo o mínimo', color: C_VERDE, detalle: ['Sin prevención de rutina.', 'Rescate: dexametasona en cráneo; en otros sitios, también un 5-HT3 o un antagonista de dopamina.'] };
}

/* ---------- Antraciclinas ---------- */

const FACTOR = { doxo: 1, dauno: 0.833, epi: 0.67, ida: 5 };
const NOMBRE = { doxo: 'doxorrubicina', dauno: 'daunorrubicina', epi: 'epirrubicina', ida: 'idarrubicina' };

export function antraciclinaAcumulada(v) {
  const usados = Object.keys(FACTOR).filter(k => num(v[k]));
  if (!usados.length || usados.some(k => v[k] > 2000)) return null;
  const total = usados.reduce((a, k) => a + v[k] * FACTOR[k], 0);
  const t = Math.round(total);
  const riesgos = [];
  if (v.rt) riesgos.push('radioterapia de tórax');
  if (v.cardio) riesgos.push('cardiopatía o fracción de expulsión baja');
  if (v.factores) riesgos.push('hipertensión, diabetes, tabaco u obesidad');
  if (v.her2) riesgos.push('fármaco contra HER2');
  const suma = usados.length > 1 || !usados.includes('doxo') ? [`Suma: ${usados.map(k => `${NOMBRE[k]} ${v[k]} × ${String(FACTOR[k]).replace('.', ',')}`).join(' + ')}.`] : [];
  const r = riesgos.length ? [`Suman riesgo: ${riesgos.join(', ')}.`] : [];
  const fe = num(v.fe) && v.fe < 50 ? [v.fe <= 40 ? 'Fracción de expulsión de 40 % o menos: no dar antraciclina, salvo que no haya otra opción. Iniciar tratamiento de insuficiencia cardiaca.' : 'Fracción de expulsión menor de 50 %: iniciar inhibidor de la enzima convertidora y betabloqueador. Cardiología.'] : [];
  const alta = t >= 250;
  const clave = t >= 400 ? 'muy-alta' : alta ? 'alta' : riesgos.length ? 'menor-riesgo' : 'menor';
  return { clave, total: t, titulo: `${t} mg/m² de doxorrubicina equivalente`, color: t >= 400 || fe.length ? C_ROJO : alta || riesgos.length ? C_AMBAR : C_VERDE, detalle: [
    ...suma,
    t >= 400 ? 'Con 400 mg/m², cerca de 5 % llega a insuficiencia cardiaca, y sube rápido después.' : alta ? 'Dosis alta: 250 mg/m² o más.' : 'Por debajo de 250 mg/m². El riesgo no es cero.',
    ...r, ...fe,
    alta || riesgos.length || fe.length ? 'Ecocardiograma y marcadores: basal, durante y cada 3 meses el primer año.' : 'Ecocardiograma basal y al terminar.',
    ...(alta ? ['Si se planean más dosis: hablar con oncología sobre dexrazoxano u otra opción.'] : [])] };
}

/* ---------- Diarrea ---------- */

export function diarreaQuimio(v) {
  const x = v.aumento;
  const tiene = typeof x === 'number' && Number.isFinite(x) && x >= 0 && x <= 60;
  if (!tiene && !v.choque && !v.incontinencia) return null;
  const g = v.choque ? 4 : v.incontinencia || x >= 7 ? 3 : x >= 4 ? 2 : 1;
  const al = [];
  if (v.fiebre) al.push('fiebre');
  if (v.neutropenia) al.push('neutropenia');
  if (v.vomito) al.push('no puede beber');
  if (v.sangre) al.push('sangre o vientre distendido');
  const inmuno = v.inmuno ? ['Recibe inmunoterapia: pensar en colitis inmunitaria, que necesita corticoide. Hablar hoy con oncología.'] : [];
  if (x === 0 && g === 1) return { clave: 'g0', grado: 0, titulo: 'Sin aumento de evacuaciones', color: C_VERDE, detalle: [al.length ? `Hay ${al.join(', ')}: valorar hoy.` : 'No cumple criterios de diarrea por quimioterapia.', ...inmuno] };
  if (g >= 3 || al.length) return { clave: g >= 3 ? 'g' + g : 'g' + g + '-alarma', grado: g, titulo: `Grado ${g}${g < 3 ? ' con datos de alarma' : ''}: hospital`, color: C_ROJO, detalle: [
    ...(al.length ? [`Hay ${al.join(', ')}.`] : []),
    'Líquidos intravenosos, biometría, electrolitos, creatinina y heces.',
    'Antibiótico si hay fiebre, neutropenia o choque.',
    ...(v.sangre || v.fiebre ? ['Loperamida: no hasta descartar <i>C. difficile</i> y colitis grave.'] : []),
    g >= 3 ? 'Octreótida 100 a 150 µg bajo la piel cada 8 horas.' : 'Octreótida si no cede.', ...inmuno,
    ...(g >= 3 ? ['Suspender la quimioterapia. Bajar la dosis del siguiente ciclo.'] : ['Suspender la quimioterapia mientras dure.'])] };
  return { clave: 'g' + g, grado: g, titulo: `Grado ${g}: ${g === 1 ? 'leve' : 'moderada'}`, color: g === 1 ? C_VERDE : C_AMBAR, detalle: [
    ...(v.inmuno ? inmuno : []),
    v.irinotecan ? 'Loperamida 4 mg y después 2 mg cada 2 horas, hasta 24 mg al día.' : 'Loperamida 4 mg y después 2 mg con cada evacuación, hasta 16 mg al día.',
    'Líquidos con sales. Evitar lácteos, grasa, alcohol y cafeína.',
    v.persiste ? (g === 2 ? 'Ya pasaron 24 horas con loperamida en dosis altas: octreótida y valorar hospital.' : 'Persiste: subir la loperamida a 2 mg cada 2 horas; si no cede, octreótida.') : 'Revisar en 24 horas.',
    'Venir si hay fiebre, sangre, mareo o no puede beber.'] };
}

/* ---------- DPYD ---------- */

export function dosisDpyd(v) {
  const p = { 2: ['normal', 'Metabolizador normal', C_VERDE, ['Dosis habitual.', 'No descarta toda deficiencia: la prueba solo busca las variantes conocidas.']],
    1.5: ['intermedio-15', 'Metabolizador intermedio, puntaje 1,5', C_AMBAR, ['Iniciar con 50 a 75 % de la dosis.', 'La mitad es lo más prudente; 75 % solo se ha estudiado con capecitabina.', 'Subir si tolera los dos primeros ciclos.']],
    1: ['intermedio-1', 'Metabolizador intermedio, puntaje 1', C_AMBAR, ['Iniciar con la mitad de la dosis.', 'Subir si tolera los dos primeros ciclos.']],
    0.5: ['pobre-05', 'Metabolizador pobre, puntaje 0,5', C_ROJO, ['Evitar fluorouracilo, capecitabina y tegafur.', 'Solo si no hay otra opción: menos de 25 % de la dosis, midiendo la enzima y los niveles.']],
    0: ['pobre-0', 'Metabolizador pobre, puntaje 0', C_ROJO, ['No dar fluorouracilo, capecitabina ni tegafur.', 'Elegir un esquema sin fluoropirimidinas.']] }[v.puntaje === '' || v.puntaje === undefined ? 'x' : v.puntaje];
  if (!p) return null;
  const grave = v.toxicidad ? ['Toxicidad grave y temprana: suspender el fármaco y hospitalizar, con cualquier resultado.'] : [];
  return { clave: p[0], titulo: p[1], color: v.toxicidad ? C_ROJO : p[2], detalle: v.toxicidad ? [...grave, ...(v.puntaje == 2 ? ['El genotipo normal no la descarta: la prueba solo busca las variantes conocidas.'] : ['El resultado explica la toxicidad.', ...p[3].filter(x => /Evitar|No dar/.test(x))]), 'No repetir la misma dosis. Oncología decide si se reinicia y con cuánto.'] : p[3] };
}

/* ---------- Dexrazoxano ---------- */

export function dexrazoxano(v) {
  if (!num(v.peso) || !num(v.talla) || !v.tiempo || !v.farmaco) return null;
  const cm = v.talla < 3 ? v.talla * 100 : v.talla;
  if (v.peso < 30 || v.peso > 300 || cm < 120 || cm > 230) return null;
  if (v.farmaco === 'vinca') return { clave: 'vinca', titulo: 'Dexrazoxano no indicado', color: C_AZUL, detalle: ['Es para antraciclinas.', 'Vincristina y otros alcaloides de la vinca: calor seco e hialuronidasa local. No poner frío.', 'Avisar a cirugía si la lesión crece.'] };
  if (v.farmaco === 'otro') return { clave: 'otro', titulo: 'Dexrazoxano no indicado', color: C_AZUL, detalle: ['Es para antraciclinas.', 'Parar, aspirar, marcar y elevar. Farmacia dice si hay antídoto y si va frío o calor.'] };
  const sc = Math.sqrt(v.peso * cm / 3600);
  const mitad = num(v.depuracion) && v.depuracion < 40 ? 0.5 : 1;
  const d = (x, tope) => Math.round(Math.min(x * sc, tope) * mitad / 10) * 10;
  const d12 = d(1000, 2000), d3 = d(500, 1000);
  const mg = x => x.toLocaleString('en-US').replace(',', ' ') + ' mg';
  const tarde = v.tiempo === 'tarde';
  return { clave: tarde ? 'tarde' : mitad < 1 ? 'renal' : 'dosis', dia12: d12, dia3: d3, titulo: tarde ? 'Pasaron más de 6 horas: llamar a oncología ahora' : `Dexrazoxano: ${mg(d12)} hoy`, color: tarde ? C_ROJO : C_AMBAR, detalle: [
    ...(tarde ? ['Los estudios lo dieron en las primeras 6 horas. Fuera de ese plazo, la decisión es de oncología.', `Dosis de referencia: ${mg(d12)} los días 1 y 2, y ${mg(d3)} el día 3.`] : [`Día 1: ${mg(d12)}. Día 2: ${mg(d12)}. Día 3: ${mg(d3)}.`]),
    `Superficie: ${sc.toFixed(2).replace('.', ',')} m².${mitad < 1 ? ' Mitad de la dosis, por depuración menor de 40 mL/min.' : ''}`,
    'Intravenoso, en 1 a 2 horas, en el otro brazo.', 'Quitar el frío 15 minutos antes. No usar dimetilsulfóxido.', 'Vigilar biometría y enzimas hepáticas.',
    ...(num(v.depuracion) ? [] : ['Medir creatinina: con depuración menor de 40 mL/min se da la mitad.'])] };
}

/* ---------- Descriptores ---------- */

const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', label, placeholder, step, min: '0', ...(row ? { row } : {}) });
// El motor exige todo campo numérico que no diga required: false.
const op = (...a) => ({ ...n(...a), required: false });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });

export const calculators = [
  {
    key: 'riesgoVomito', title: 'Prevenir el vómito por quimioterapia', accent: '#6b5a2e',
    subtitle: 'Nivel de riesgo y qué dar',
    incompleteMsg: 'Elige el tratamiento. Si son varios fármacos, el de mayor riesgo.',
    fields: [
      sel('esquema', 'tqv-esq', 'Fármaco de mayor riesgo, o radioterapia', ESQUEMA),
      chk('joven', 'tqv-jov', 'Mujer menor de 50 años'), chk('sinNk1', 'tqv-nk1', 'No hay antagonista NK1 disponible'), chk('sueno', 'tqv-sue', 'Persona mayor o con riesgo de sueño excesivo'), chk('fallo', 'tqv-fal', 'Vomitó en el ciclo anterior a pesar de la prevención')
    ],
    compute: v => riesgoVomito(v),
    format: r => formatear(r, 'MASCC/ESMO 2023 y MASCC 2025 para recursos limitados. 5-HT3: ondansetrón, granisetrón o palonosetrón. NK1: aprepitant y similares.'),
    fragment: r => r.titulo
  },
  {
    key: 'antraciclinaAcumulada', title: 'Dosis acumulada de antraciclina', accent: '#8c2e3a',
    subtitle: 'Equivalente en doxorrubicina',
    incompleteMsg: 'Escribe la dosis acumulada de al menos un fármaco, en mg/m².',
    fields: [
      op('doxo', 'tqa-dox', 'Doxorrubicina (mg/m²)', 'ej. 240', 'a'), op('epi', 'tqa-epi', 'Epirrubicina (mg/m²)', 'ej. 300', 'a'),
      op('dauno', 'tqa-dau', 'Daunorrubicina (mg/m²)', 'ej. 180', 'b'), op('ida', 'tqa-ida', 'Idarrubicina (mg/m²)', 'ej. 36', 'b'),
      op('fe', 'tqa-fe', 'Fracción de expulsión (%)', 'ej. 58'),
      chk('rt', 'tqa-rt', 'Radioterapia en el tórax'), chk('cardio', 'tqa-car', 'Cardiopatía previa'), chk('factores', 'tqa-fac', 'Hipertensión, diabetes, tabaco u obesidad'), chk('her2', 'tqa-her', 'Trastuzumab u otro fármaco contra HER2')
    ],
    compute: v => antraciclinaAcumulada(v),
    format: r => formatear(r, 'Sumar todos los ciclos de la vida, no solo los actuales. Factores: doxorrubicina 1; daunorrubicina 0,833; epirrubicina 0,67; idarrubicina 5. Camilli 2024.'),
    fragment: r => r.titulo
  },
  {
    key: 'diarreaQuimio', title: 'Diarrea por quimioterapia', accent: '#6b4a2e',
    subtitle: 'Grado y tratamiento',
    incompleteMsg: 'Escribe cuántas evacuaciones tiene por encima de lo habitual.',
    fields: [
      op('aumento', 'tqd-aum', 'Evacuaciones al día por encima de lo habitual', 'ej. 5'),
      chk('incontinencia', 'tqd-inc', 'Incontinencia, o no puede hacer su vida diaria'), chk('choque', 'tqd-cho', 'Choque o amenaza a la vida'),
      chk('fiebre', 'tqd-fie', 'Fiebre'), chk('neutropenia', 'tqd-neu', 'Neutropenia'), chk('vomito', 'tqd-vom', 'Vómito o no puede beber'), chk('sangre', 'tqd-san', 'Sangre en heces o vientre distendido'),
      chk('irinotecan', 'tqd-iri', 'Recibe irinotecán'), chk('inmuno', 'tqd-inm', 'Recibe o recibió inmunoterapia'), chk('persiste', 'tqd-per', 'Lleva 24 horas con loperamida y no cede')
    ],
    compute: v => diarreaQuimio(v),
    format: r => formatear(r, 'Consenso canadiense de 2007, basado en opinión de expertos. Si va 6 veces y lo habitual es 1, se escribe 5.'),
    fragment: r => r.titulo
  },
  {
    key: 'dosisDpyd', title: 'DPYD y dosis de fluorouracilo', accent: '#8c2e3a',
    subtitle: 'Dosis inicial según el genotipo',
    incompleteMsg: 'Elige el puntaje de actividad que informa el laboratorio.',
    fields: [
      sel('puntaje', 'tqp-pun', 'Puntaje de actividad de DPYD', [['2', '2: normal'], ['1.5', '1,5: una variante de función reducida'], ['1', '1: una variante sin función, o dos reducidas'], ['0.5', '0,5: una sin función y una reducida'], ['0', '0: dos variantes sin función']]),
      chk('toxicidad', 'tqp-tox', 'Ya tuvo diarrea, mucositis o neutropenia graves en el primer ciclo')
    ],
    compute: v => dosisDpyd(v),
    format: r => formatear(r, 'CPIC 2017. Vale para fluorouracilo y capecitabina. La dosis final la decide oncología.'),
    fragment: r => r.titulo
  },
  {
    key: 'dexrazoxano', title: 'Extravasación: dexrazoxano', accent: '#8c2e3a',
    subtitle: 'Dosis de tres días en adultos',
    incompleteMsg: 'Elige el fármaco y el tiempo, y escribe peso y talla.',
    fields: [
      sel('farmaco', 'tqx-far', 'Fármaco que se salió', [['antra', 'Antraciclina'], ['vinca', 'Vincristina, vinblastina o vinorelbina'], ['otro', 'Otro']]),
      sel('tiempo', 'tqx-tie', 'Tiempo desde la extravasación', [['pronto', '6 horas o menos'], ['tarde', 'Más de 6 horas']]),
      n('peso', 'tqx-pes', 'Peso (kg)', 'ej. 65', 'a', '0.1'), n('talla', 'tqx-tal', 'Talla (cm)', 'ej. 160', 'a'),
      op('depuracion', 'tqx-dep', 'Depuración de creatinina (mL/min)', 'ej. 80')
    ],
    compute: v => dexrazoxano(v),
    format: r => formatear(r, 'Jordan 2009. Máximo 2000 mg los días 1 y 2, y 1000 mg el día 3, antes del ajuste renal. Puede dañar al feto: preguntar por embarazo. Calor e hialuronidasa: Sosnowska-Sienkiewicz 2026.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
