// topics/urgencias-oncologicas/calculators.js - Criterios y riesgo de lisis tumoral, escala SINS y gravedad de la vena cava superior.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   lisisTumoral: [2] tabla 1 y ajustes de Howard; [1] tabla 4. Usa los cortes absolutos: el cambio de 25 % se explica en el pie.
//   riesgoLisis: [1] tabla 1 (tumor), tabla 3 (plan) y texto (riñón, masa). La guía no suma factores: la calculadora los señala y no cambia el nivel.
//   sinsColumna: [9] tabla 1; [3] pide opinión quirúrgica. gradoVenaCava: [10] tabla 2 (Yu) y tratamiento.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;
const coma = (x, d) => x.toFixed(d).replace('.', ',');

/* ---------- Criterios de lisis ---------- */

export function lisisTumoral(v) {
  const pruebas = [
    ['urico', x => x >= 8, 'ácido úrico'], ['potasio', x => x >= 6, 'potasio'],
    ['fosforo', x => x >= 4.5, 'fósforo'], ['calcio', x => x <= 7, 'calcio']
  ];
  const medidas = pruebas.filter(([k]) => num(v[k]));
  if (medidas.length < 2) return null;
  const malas = medidas.filter(([k, f]) => f(v[k])).map(p => p[2]);
  const faltan = pruebas.filter(([k]) => !num(v[k])).map(p => p[2]);
  const renal = num(v.creat) && num(v.basal) && (v.creat - v.basal >= 0.3 - 1e-9 || v.creat / v.basal >= 1.5 - 1e-9);
  const organo = [];
  if (renal) organo.push(`daño renal (creatinina de ${coma(v.basal, 1)} a ${coma(v.creat, 1)} mg/dL)`);
  if (v.arritmia) organo.push('arritmia');
  if (v.convulsion) organo.push('convulsión');
  if (v.tetania) organo.push('hipocalcemia con síntomas');
  const extra = [];
  if (num(v.potasio) && v.potasio >= 6) extra.push('Potasio de 6 o más: electrocardiograma y monitor ahora.');
  if (num(v.calcio) && v.calcio <= 7 && !v.tetania && !v.convulsion) extra.push('Calcio bajo sin síntomas: no se trata. La excepción es el potasio alto con cambios en el electrocardiograma.');
  if (num(v.calcio) && num(v.fosforo) && v.calcio * v.fosforo > 70) extra.push(`Calcio por fósforo: ${Math.round(v.calcio * v.fosforo)}. Más de 70: hablar con nefrología.`);
  if (num(v.creat) && !num(v.basal)) extra.push('Falta la creatinina previa para saber si hay daño renal nuevo.');
  const datos = malas.length ? `Alterados: ${malas.join(', ')}.` : 'Ningún valor llega al corte.';
  if (malas.length >= 2) {
    if (organo.length) return { clave: 'clinica', titulo: 'Lisis tumoral clínica', color: C_ROJO, detalle: [datos, `Además: ${organo.join(', ')}.`, 'Hospital, monitor, líquidos y rasburicasa si no hay contraindicación.', 'Llamar a nefrología. Repetir análisis en 4 a 6 horas.', ...extra] };
    return { clave: 'laboratorio', titulo: 'Lisis tumoral de laboratorio', color: C_ROJO, detalle: [datos, 'Todavía sin daño de órgano registrado.', 'Tratar ya, aunque se vea bien. Repetir análisis en 4 a 6 horas.', ...extra] };
  }
  if (faltan.length && malas.length + faltan.length >= 2) return { clave: 'incompleta', titulo: 'No se puede descartar: faltan análisis', color: C_AMBAR, detalle: [datos, `Falta medir: ${faltan.join(', ')}.`, ...(organo.length ? [`Hay ${organo.join(', ')}: atender ya, sin esperar el resto.`] : []), ...extra] };
  if (organo.length) return { clave: 'alarma', titulo: 'No cumple los criterios, pero hay un dato grave', color: C_AMBAR, detalle: [datos, `Hay ${organo.join(', ')}: tratarlo y buscar otra causa.`, 'Repetir los análisis en 4 a 6 horas.', ...extra] };
  return { clave: 'no', titulo: 'No cumple los criterios de lisis tumoral', color: C_VERDE, detalle: [datos, 'Repetir según el riesgo: cada 6 horas si es alto, una vez al día si es bajo.', ...extra] };
}

/* ---------- Riesgo antes de tratar ---------- */

const TUMOR = [
  ['burkitt', 'Linfoma o leucemia de Burkitt', 2],
  ['lla-alta', 'Leucemia linfoblástica, 100 000 leucocitos o más', 2],
  ['lla', 'Leucemia linfoblástica, menos de 100 000', 1],
  ['lma-alta', 'Leucemia mieloide aguda, 25 000 leucocitos o más', 2],
  ['lma', 'Leucemia mieloide aguda, menos de 25 000', 1],
  ['crisis', 'Leucemia mieloide crónica en crisis blástica', 2],
  ['linfoblastico', 'Linfoma linfoblástico avanzado', 2],
  ['agresivo-masa', 'Linfoma agresivo voluminoso con deshidrogenasa alta', 2],
  ['agresivo', 'Linfoma agresivo sin esos datos', 1],
  ['venetoclax-alto', 'Linfocítica crónica con venetoclax: ganglio de 10 cm, o de 5 cm con 25 000 linfocitos', 2],
  ['llc', 'Linfocítica crónica con venetoclax u otra terapia dirigida', 1],
  ['germinal', 'Células germinales, pulmón de células pequeñas o neuroblastoma', 1],
  ['plasmaticas', 'Leucemia de células plasmáticas', 1],
  ['indolente', 'Hodgkin, linfoma folicular o de zona marginal', 0],
  ['mieloma', 'Mieloma múltiple, mielodisplasia o mielofibrosis', 0],
  ['lmc', 'Leucemia mieloide crónica en fase crónica', 0],
  ['solido', 'Otro tumor sólido', 0]
];

export function riesgoLisis(v) {
  const t = TUMOR.find(x => x[0] === v.tumor);
  if (!t || !v.filtrado) return null;
  const nivel = t[2];
  const iv = nivel > 0 || v.presente;
  const suman = [];
  if (v.filtrado === 'bajo') suman.push('filtrado menor de 30 o diálisis');
  if (v.filtrado === 'medio') suman.push('filtrado de 30 a 90');
  if (v.urico) suman.push('ácido úrico mayor de 7,5 mg/dL');
  if (v.masa) suman.push('tumor voluminoso');
  if (v.ldh) suman.push('deshidrogenasa láctica mayor de 2 veces lo normal');
  const liquidos = [];
  if (v.corazon) liquidos.push('Líquidos: ajustar el volumen a la persona, por insuficiencia cardiaca, edema u orina escasa.');
  else if (num(v.peso) && num(v.talla)) {
    const cm = v.talla < 3 ? v.talla * 100 : v.talla;
    if (v.peso < 30 || v.peso > 300 || cm < 120 || cm > 230) return null;
    const sc = Math.sqrt(v.peso * cm / 3600);
    liquidos.push(`Líquidos: ${coma(2 * sc, 1)} a ${coma(3 * sc, 1)} L al día (superficie de ${coma(sc, 2)} m²), ${iv ? 'intravenosos' : 'por la boca'}.`, `Meta de orina: ${Math.round(80 * sc)} a ${Math.round(100 * sc)} mL por hora.`);
  } else liquidos.push(`Líquidos: 2 a 3 L/m² al día, ${iv ? 'intravenosos' : 'por la boca'}. Meta de orina: 80 a 100 mL/m² por hora.`);
  const g6 = v.g6pd ? ['Deficiencia de glucosa-6-fosfato deshidrogenasa: rasburicasa contraindicada.'] : [];
  if (v.presente) return { clave: 'presente', nivel, titulo: 'Ya hay lisis tumoral: tratar, no prevenir', color: C_ROJO, detalle: ['Hospital y análisis cada 4 a 6 horas.', ...liquidos, v.g6pd ? 'Alopurinol, y nefrología desde el inicio.' : 'Rasburicasa si no hay contraindicación.', ...g6, 'Usar la calculadora de criterios para saber si es clínica.'] };
  const plan = [
    ['Riesgo bajo: menos de 1 %', C_VERDE, 'Análisis una vez al día.', 'Sin fármaco preventivo de rutina.'],
    ['Riesgo intermedio: 1 a 5 %', C_AMBAR, 'Análisis cada 8 a 12 horas. En casa o en el hospital, según la persona.', 'Alopurinol, 2 a 3 días antes si se puede.'],
    ['Riesgo alto: más de 5 %', C_ROJO, 'Hospital y análisis cada 6 horas.', v.g6pd ? 'Alopurinol. Vigilar de cerca el ácido úrico.' : v.urico || v.filtrado === 'bajo' || v.masa ? 'Alopurinol, y valorar rasburicasa 3 mg: tiene datos que la apoyan.' : 'Alopurinol. La rasburicasa preventiva depende de la guía: valorar con hematología.']
  ][nivel];
  const sube = suman.length ? [`Suman riesgo: ${suman.join(', ')}.${nivel < 2 ? ' Valorar el plan del nivel siguiente.' : ''}`] : [];
  return { clave: ['bajo', 'intermedio', 'alto'][nivel], nivel, titulo: plan[0], color: plan[1], detalle: [plan[2], ...liquidos, plan[3], ...g6, ...sube] };
}

/* ---------- SINS ---------- */

export function sinsColumna(v) {
  const k = ['sitio', 'dolor', 'lesion', 'alineacion', 'colapso', 'posterior'];
  const xs = k.map(c => v[c] === undefined || v[c] === null || v[c] === '' ? NaN : Number(v[c]));
  if (xs.some(x => !Number.isFinite(x))) return null;
  const total = xs.reduce((a, b) => a + b, 0);
  const base = { total };
  const deficit = v.deficit ? ['Hay déficit neurológico: dexametasona, resonancia de toda la columna y dos llamadas hoy, con cualquier puntaje.'] : [];
  if (total >= 13) return { ...base, clave: 'inestable', titulo: `SINS ${total}: columna inestable`, color: C_ROJO, detalle: [...deficit, 'Cirugía de columna antes de la radioterapia.', 'Movilizar con cuidado mientras llega.'] };
  if (total >= 7) return { ...base, clave: 'dudosa', titulo: `SINS ${total}: posible inestabilidad`, color: C_AMBAR, detalle: [...deficit, 'Pedir opinión de cirugía de columna antes de la radioterapia.', 'El dolor mecánico responde mal a la radioterapia sola.'] };
  return { ...base, clave: 'estable', titulo: `SINS ${total}: columna estable`, color: C_VERDE, detalle: [...deficit, 'No necesita fijación por estabilidad.', 'No descarta compresión medular: explorar fuerza, sensibilidad y vejiga.'] };
}

/* ---------- Vena cava superior ---------- */

export function gradoVenaCava(v) {
  const g = v.estridor || v.confusion || v.choque ? 4 : v.cefalea || v.laringe || v.inclinarse ? 3 : v.funcion ? 2 : v.edema ? 1 : v.hallazgo ? 0 : null;
  if (g === null) return null;
  const nombre = ['sin síntomas', 'leve', 'moderado', 'grave', 'amenaza la vida'][g];
  const trombo = v.trombo ? ['Hay trombo: anticoagulación completa por 3 a 6 meses, si no hay contraindicación.'] : [];
  const quimio = v.sensible ? 'Linfoma, células pequeñas o germinales: la quimioterapia puede ser el primer tratamiento. Alivia en 1 a 2 semanas.' : null;
  const tejido = v.tejido || v.sensible; // «confirmado» ya supone una biopsia
  let detalle;
  if (g === 4) detalle = ['Vía aérea, oxígeno y presión arterial primero. Terapia intensiva.', 'Stent urgente, antes de la biopsia.', 'Avisar a anestesiología antes de sedar o acostar.', ...trombo];
  else if (g === 3) detalle = ['Cabecera elevada. Tomografía con contraste hoy.', 'Valorar stent pronto: alivia en 0 a 72 horas.', tejido ? 'Ya hay diagnóstico: coordinar el tratamiento del tumor.' : 'Biopsia sin demora, antes de radiar.', ...(quimio ? [quimio] : []), ...trombo];
  else detalle = [g ? 'Cabecera elevada y tomografía con contraste.' : 'Vigilar. Explicar los datos de alarma.', tejido ? 'Ya hay diagnóstico: tratar el tumor.' : 'Primero la biopsia: hay tiempo.', ...(quimio ? [quimio] : g === 2 ? ['Stent si los síntomas molestan o el tumor responde lento.'] : []), ...trombo, 'Volver si aparece estridor, confusión o desmayo.'];
  return { clave: 'g' + g, grado: g, titulo: `Grado ${g}: ${nombre}`, color: [C_AZUL, C_VERDE, C_AMBAR, C_ROJO, C_ROJO][g], detalle };
}

/* ---------- Descriptores ---------- */

// El motor exige todo campo numérico que no diga required: false. Aquí todos son opcionales y cada función decide si alcanza.
const n = (name, id, label, placeholder, row, step = '0.1') => ({ name, id, type: 'number', required: false, label, placeholder, step, min: '0', ...(row ? { row } : {}) });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, options, row) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...options], ...(row ? { row } : {}) });
const op = xs => xs.map(([value, label]) => ({ value, label }));

export const calculators = [
  {
    key: 'lisisTumoral', title: 'Lisis tumoral: ¿cumple criterios?', accent: '#8a5a1f',
    subtitle: 'Cairo-Bishop, con dos análisis o más',
    incompleteMsg: 'Escribe al menos dos: ácido úrico, potasio, fósforo o calcio.',
    fields: [
      n('urico', 'uol-uri', 'Ácido úrico (mg/dL)', 'ej. 9', 'a'), n('potasio', 'uol-k', 'Potasio (mmol/L)', 'ej. 6,2', 'a'),
      n('fosforo', 'uol-p', 'Fósforo (mg/dL)', 'ej. 6', 'b'), n('calcio', 'uol-ca', 'Calcio (mg/dL)', 'ej. 7,4', 'b'),
      n('creat', 'uol-cr', 'Creatinina (mg/dL)', 'ej. 1,8', 'c'), n('basal', 'uol-crb', 'Creatinina previa', 'ej. 0,9', 'c'),
      chk('arritmia', 'uol-arr', 'Arritmia'), chk('convulsion', 'uol-con', 'Convulsión'), chk('tetania', 'uol-tet', 'Hipocalcemia con síntomas: calambres, hormigueo o tetania')
    ],
    compute: v => lisisTumoral(v),
    format: r => formatear(r, 'Los valores deben ser de las mismas 24 horas. También cuenta un cambio de 25 % si el valor queda fuera de lo normal o da síntomas. Corregir el calcio por albúmina o usar el ionizado. Lupușoru 2022 y Perissinotti 2023.'),
    fragment: r => r.titulo
  },
  {
    key: 'riesgoLisis', title: 'Riesgo de lisis tumoral antes de tratar', accent: '#6b5a2e',
    subtitle: 'Nivel, líquidos, fármaco y vigilancia en adultos',
    incompleteMsg: 'Elige el tumor y el filtrado. Revisa peso y talla si los escribiste.',
    fields: [
      sel('tumor', 'uor-tum', 'Tumor', TUMOR.map(([value, label]) => ({ value, label }))),
      sel('filtrado', 'uor-fil', 'Filtrado (mL/min/1,73 m²)', op([['normal', 'Más de 90'], ['medio', '30 a 90'], ['bajo', 'Menos de 30 o diálisis']])),
      n('peso', 'uor-pes', 'Peso (kg), opcional', 'ej. 70', 'a'), n('talla', 'uor-tal', 'Talla (cm), opcional', 'ej. 165', 'a', '1'),
      chk('urico', 'uor-uri', 'Ácido úrico mayor de 7,5 mg/dL'), chk('masa', 'uor-mas', 'Tumor voluminoso, de más de 10 cm'), chk('ldh', 'uor-ldh', 'Deshidrogenasa láctica mayor de 2 veces lo normal'),
      chk('corazon', 'uor-cor', 'Insuficiencia cardiaca, edema u orina escasa'), chk('g6pd', 'uor-g6', 'Deficiencia de glucosa-6-fosfato deshidrogenasa'), chk('presente', 'uor-pre', 'Ya cumple criterios de lisis')
    ],
    compute: v => riesgoLisis(v),
    format: r => formatear(r, 'Consenso estadounidense de 2023. No da una suma de factores: el nivel final es un juicio clínico. No sirve para niños.'),
    fragment: r => r.titulo
  },
  {
    key: 'sinsColumna', title: 'SINS: ¿la columna es estable?', accent: '#5a5a5a',
    subtitle: 'Metástasis vertebral',
    incompleteMsg: 'Responde los seis datos.',
    fields: [
      sel('sitio', 'uos-sit', 'Sitio', op([['3', 'Unión: occipucio a C2, C7 a T2, T11 a L1 o L5 a S1'], ['2', 'Móvil: C3 a C6 o L2 a L4'], ['1', 'Semirrígido: T3 a T10'], ['0', 'Rígido: S2 a S5']])),
      sel('dolor', 'uos-dol', 'Dolor', op([['3', 'Mecánico: con el movimiento o la carga'], ['1', 'Ocasional, no mecánico'], ['0', 'Sin dolor']])),
      sel('lesion', 'uos-les', 'Tipo de lesión', op([['2', 'Lítica'], ['1', 'Mixta'], ['0', 'Blástica']])),
      sel('alineacion', 'uos-ali', 'Alineación', op([['4', 'Desplazamiento o subluxación'], ['2', 'Cifosis o escoliosis nueva'], ['0', 'Normal']])),
      sel('colapso', 'uos-col', 'Cuerpo vertebral', op([['3', 'Colapso mayor de 50 %'], ['2', 'Colapso menor de 50 %'], ['1', 'Sin colapso, con más de 50 % invadido'], ['0', 'Nada de lo anterior']])),
      sel('posterior', 'uos-pos', 'Pedículos, facetas o unión con la costilla', op([['3', 'Afectados en ambos lados'], ['1', 'Afectados en un lado'], ['0', 'Sanos']])),
      chk('deficit', 'uos-def', 'Debilidad, nivel sensitivo o retención de orina')
    ],
    compute: v => sinsColumna(v),
    format: r => formatear(r, 'De 0 a 18. Mide si la columna aguanta, no si la médula está comprimida. Lee 2021 y Akanda 2023.'),
    fragment: r => r.titulo
  },
  {
    key: 'gradoVenaCava', title: 'Vena cava superior: gravedad y prisa', accent: '#3d5a8c',
    subtitle: 'Grados de Yu, de 0 a 4',
    incompleteMsg: 'Marca al menos un dato.',
    fields: [
      chk('estridor', 'uov-est', 'Estridor o edema laríngeo importante'), chk('confusion', 'uov-con', 'Confusión o estupor'), chk('choque', 'uov-cho', 'Hipotensión, desmayo sin causa o daño renal'),
      chk('laringe', 'uov-lar', 'Edema laríngeo leve o moderado'), chk('cefalea', 'uov-cef', 'Cefalea o mareo'), chk('inclinarse', 'uov-inc', 'Desmayo al inclinarse'),
      chk('funcion', 'uov-fun', 'Tos, molestia al tragar, visión borrosa por edema o dificultad para mover cabeza o párpados'),
      chk('edema', 'uov-ede', 'Cara o cuello hinchados, venas visibles, cianosis o plétora'), chk('hallazgo', 'uov-hal', 'Solo hallazgo en la imagen, sin síntomas'),
      chk('trombo', 'uov-tro', 'Hay trombo en la imagen'), chk('sensible', 'uov-sen', 'Linfoma, células pequeñas o germinales, confirmado'), chk('tejido', 'uov-tej', 'Ya hay diagnóstico por biopsia')
    ],
    compute: v => gradoVenaCava(v),
    format: r => formatear(r, 'Patriarcheas 2022. No hay guías basadas en ensayos: el plan se acuerda con oncología y radiología intervencionista.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
