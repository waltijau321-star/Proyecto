// topics/lepra/calculators.js - Lepra: clasificación y poliquimioterapia, reacciones leprosas y rifampicina en dosis
// única para los contactos.
// Fuentes:
//   [1] OMS 2018. Signos cardinales y definiciones de caso de 2017; tabla 3 (poliquimioterapia por edad y peso, 6 meses
//       la PB y 12 la MB, con la nota de que por debajo de 40 kg no hay blíster combinado); tabla 4 (resistencia a
//       rifampicina, con o sin resistencia a ofloxacino; dosis de adulto, la guía no da las pediátricas), con la búsqueda
//       de tuberculosis, el electrocardiograma y el registro del caso; tabla 5 (rifampicina en dosis única) y las
//       condiciones de la recomendación 3.1. La tabla 5 deja un hueco: el niño de 2 a 5 años con 20 kg o más no cae en
//       ninguna fila, y la pantalla lo dice en vez de inventar la dosis.
//   [3] Froes Junior 2025. Reacciones: el descenso de la prednisona en la tipo 1 (1 mg/kg/día, unos 10 mg cada 15 días
//       hasta 20 mg, luego 5 mg cada 15 días, 5 mg 15 días y 5 mg en días alternos otros 15, en promedio al menos
//       6 meses), la profilaxis de Strongyloides antes del corticoide y la talidomida en la tipo 2. No da tope para la
//       prednisona, ni la dosis de la pentoxifilina o del corticoide en la tipo 2: la pantalla lo dice.
//       El redondeo de la dosis inicial a múltiplos de 5 mg es del tema, no de la fuente, y se declara en pantalla.
//   [4] Van Veen 2016 (resumen): 5 meses de corticoide superaron a 3 en la reacción tipo 1 grave.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_LEPRA = '#7a4a3a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const pesoOk = p => typeof p === 'number' && p > 0 && p < 300;
const edadOk = e => typeof e === 'number' && e >= 0 && e < 120;
const num = x => {
  const r = Math.round(x * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1).replace('.', ',');
};
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);

/* ---------- Clasificación y poliquimioterapia ---------- */

// Devuelve la fila de la tabla 3 que corresponde, o null si falta el dato que la decide.
export function grupoPqt(edad, peso) {
  if (!edadOk(edad)) return null;
  if (edad >= 15) return 'adulto';
  if (edad >= 10) {
    if (pesoOk(peso) && peso < 40) return 'peso';
    return 'nino10';
  }
  return 'peso';
}

function dosisPqt(grupo, peso) {
  if (grupo === 'adulto') {
    return ['Rifampicina 600 mg una vez al mes.', 'Clofazimina 300 mg una vez al mes y 50 mg al día.', 'Dapsona 100 mg al día.'];
  }
  if (grupo === 'nino10') {
    return ['Rifampicina 450 mg una vez al mes.', 'Clofazimina 150 mg una vez al mes y 50 mg en días alternos.', 'Dapsona 50 mg al día.'];
  }
  const conPeso = pesoOk(peso);
  return [
    'Rifampicina 10 mg/kg una vez al mes' + (conPeso ? ': ' + num(10 * peso) + ' mg con ' + num(peso) + ' kg.' : '.'),
    'Clofazimina 100 mg una vez al mes y 50 mg dos veces por semana.',
    'Dapsona 2 mg/kg al día' + (conPeso ? ': ' + num(2 * peso) + ' mg con ' + num(peso) + ' kg.' : '.')
  ];
}

export function lepraPqt(v) {
  const mancha = !!v.mancha;
  const nervio = !!v.nervio;
  const bk = v.baciloscopia;
  const bkPos = bk === 'positiva';
  const n = v.lesiones;
  const nOk = Number.isInteger(n) && n >= 0;
  if (!mancha && !nervio && !bkPos && !nOk && !bk) return null;

  const detalle = [];
  if (!mancha && !nervio && !bkPos) {
    return {
      titulo: 'Ningún signo cardinal marcado',
      color: C_AMBAR,
      clase: null,
      detalle: [
        'La OMS diagnostica la lepra con al menos uno de los tres signos cardinales: pérdida definida de sensibilidad en una mancha hipopigmentada o rojiza, nervio periférico engrosado con pérdida sensitiva o debilidad de sus músculos, o bacilos en la baciloscopia.',
        'La pérdida de sensibilidad al pinchazo o al tacto ligero es lo que más ayuda a separar la lepra de otras dermatosis; como puede faltar, la biopsia ayuda cuando hay duda.'
      ]
    };
  }

  let clase;
  const motivos = [];
  if (bkPos) motivos.push('baciloscopia positiva');
  if (nervio) motivos.push('nervio afectado');
  if (nOk && n > 5) motivos.push(n + ' lesiones de piel');
  if (motivos.length) clase = 'MB';
  else if (nOk && n >= 1) clase = 'PB';
  else if (nOk && n === 0) {
    return {
      titulo: 'Sin lesiones de piel ni nervio afectado',
      color: C_AMBAR,
      clase: null,
      detalle: ['Con 0 lesiones, la mancha con pérdida de sensibilidad no puede estar marcada: revisa los datos. Sin lesiones de piel y con un nervio afectado, el caso es una lepra neural pura, multibacilar.']
    };
  } else return null;

  const resistencia = v.resistencia || 'ninguna';
  const grupo = grupoPqt(v.edad, v.peso);
  const peso = v.peso;

  if (clase === 'MB') {
    detalle.push('Multibacilar por ' + motivos.join(', ') + '. Para la OMS basta uno: más de 5 lesiones, cualquier nervio afectado o cualquier baciloscopia positiva.');
  } else {
    detalle.push('Paucibacilar: ' + n + (n === 1 ? ' lesión' : ' lesiones') + ', sin nervio afectado' + (bk === 'negativa' ? ' y con baciloscopia negativa.' : ' y sin baciloscopia.'));
    if (bk !== 'negativa') detalle.push('La baciloscopia tiene una sensibilidad de 50 %: una positiva convertiría el caso en multibacilar.');
  }

  if (resistencia !== 'ninguna') {
    const conOflox = resistencia === 'rifampicina';
    const titulo = conOflox ? 'Resistente a rifampicina: segunda línea 24 meses' : 'Resistente a rifampicina y ofloxacino: segunda línea 24 meses';
    if (conOflox) {
      detalle.push('Primeros 6 meses, a diario: dos de claritromicina 500 mg, minociclina 100 mg u ofloxacino 400 mg (o levofloxacino 500 mg o moxifloxacino 400 mg), más clofazimina 50 mg. La tabla 4 da ofloxacino con minociclina, u ofloxacino con claritromicina.');
      detalle.push('Siguientes 18 meses, a diario: clofazimina 50 mg con uno de ellos (ofloxacino o minociclina).');
    } else {
      detalle.push('Sin quinolona. Primeros 6 meses, a diario: claritromicina 500 mg, minociclina 100 mg y clofazimina 50 mg.');
      detalle.push('Siguientes 18 meses, a diario: claritromicina 500 mg o minociclina 100 mg, con clofazimina 50 mg.');
    }
    detalle.push('Quien ya empezó la poliquimioterapia y resulta resistente reinicia un curso completo de segunda línea.');
    if (conOflox) detalle.push('Antes de la quinolona, buscar tuberculosis: el fármaco también actúa sobre ella, y un esquema inadecuado crearía resistencia.');
    detalle.push('Electrocardiograma: claritromicina, minociclina y quinolonas alargan el QT. Registrar el caso y notificar su evolución a las autoridades.');
    if (edadOk(v.edad) && v.edad < 15) detalle.push('La tabla 4 da dosis de adulto: la guía no trae dosis pediátricas de segunda línea.');
    return { titulo, color: C_ROJO, clase, detalle };
  }

  const meses = clase === 'MB' ? 12 : 6;
  const titulo = (clase === 'MB' ? 'Multibacilar' : 'Paucibacilar') + ': rifampicina, clofazimina y dapsona ' + meses + ' meses';
  if (!grupo) {
    detalle.push('Indica la edad para elegir la fila de la tabla 3 (adulto, de 10 a 14 años, o menor de 10 años o de 40 kg).');
  } else {
    const etiqueta = grupo === 'adulto' ? 'Adulto' : grupo === 'nino10' ? 'De 10 a 14 años' : 'Menor de 10 años o de 40 kg';
    detalle.push(etiqueta + ', durante ' + meses + ' meses (condicional, evidencia muy baja):');
    dosisPqt(grupo, peso).forEach(d => detalle.push(d));
    if (grupo === 'peso') {
      if (!pesoOk(peso)) detalle.push('Indica el peso para calcular la rifampicina y la dapsona.');
      detalle.push('Por debajo de 40 kg no hay blíster combinado: presentaciones individuales. Entre 20 y 40 kg, el manual operativo de la OMS explica cómo usar en parte el blíster infantil multibacilar.');
    } else {
      detalle.push('Blíster de 28 días: ' + meses + ' blísteres.');
    }
    if (grupo === 'nino10' && !pesoOk(peso)) detalle.push('Si pesa menos de 40 kg, la dosis va por peso: indica el peso.');
    if (grupo === 'adulto' && pesoOk(peso) && peso < 40) detalle.push('La tabla 3 no da una dosis distinta para el adulto de menos de 40 kg.');
  }
  if (clase === 'PB' && v.temeClofazimina) {
    detalle.push('Si teme mucho la coloración de la piel por la clofazimina, puede considerarse el esquema de dos fármacos (rifampicina y dapsona, 6 meses). Con tres fármacos, 10 a 14 más de cada 100 tienen buena respuesta a los 12 meses, y 26 más a los 24.');
  }
  if (clase === 'MB') detalle.push('No se acorta a 6 meses: el único ensayo aleatorizado encontró más recaídas con el esquema corto (2,2 % frente a 0,3 %).');
  detalle.push('Vigilar la hepatotoxicidad de la rifampicina, la anemia hemolítica de la dapsona (sobre todo con déficit de G6PD) y la hiperpigmentación de la clofazimina; y la función nerviosa en cada control, porque las reacciones aparecen antes, durante o después del tratamiento.');
  return { titulo, color: clase === 'MB' ? C_LEPRA : C_VERDE, clase, detalle };
}

/* ---------- Reacciones leprosas ---------- */

// Escalones de la prednisona en la reacción tipo 1. Cada escalón dura 15 días.
export function descensoPrednisona(peso) {
  if (!pesoOk(peso)) return null;
  const inicio = Math.max(5, Math.round(peso / 5) * 5);
  const pasos = [];
  let d = inicio;
  while (d > 20) {
    pasos.push(d);
    d = Math.max(d - 10, 20);
  }
  while (d >= 5) {
    pasos.push(d);
    d -= 5;
  }
  // 5 mg al día 15 días ya está en pasos; después, 5 mg en días alternos 15 días.
  return { inicio, pasos, alternos: true, dias: (pasos.length + 1) * 15 };
}

function profilaxisStrongyloides(peso) {
  return 'Antes del corticoide, profilaxis de la estrongiloidiasis diseminada, sobre todo en zonas endémicas: albendazol 400 mg al día 3 días seguidos, o ivermectina 200 µg/kg en dosis única' + (pesoOk(peso) ? ' (' + num(0.2 * peso) + ' mg con ' + num(peso) + ' kg).' : '.');
}

export function reaccionLepra(v) {
  const tipo = v.tipo;
  if (tipo !== 't1' && tipo !== 't2') return null;
  const peso = v.peso;
  const detalle = [];

  if (tipo === 't1') {
    const esquema = descensoPrednisona(peso);
    if (!esquema) return null;
    detalle.push(v.neuritis
      ? 'Neuritis aguda: corticoide de inmediato, antes de que el daño del nervio sea irreversible.'
      : 'Sin neuritis, el manejo también se basa en el corticoide; la neuritis aguda es la que obliga a empezarlo de inmediato. Vigilar la función nerviosa en cada control.');
    detalle.push('Prednisona 1 mg/kg/día: ' + esquema.inicio + ' mg al día con ' + num(peso) + ' kg, redondeada a múltiplo de 5 mg.');
    detalle.push('Descenso, 15 días por escalón: ' + esquema.pasos.map(x => x + ' mg').join(', ') + ', y luego 5 mg en días alternos 15 días.');
    detalle.push('Así son ' + esquema.dias + ' días. La fuente pide mantenerlo en promedio al menos 6 meses (180 días): los escalones son aproximados y se alargan según la neuritis.');
    detalle.push('En reacciones tipo 1 graves, 5 meses de corticoide necesitaron menos corticoide adicional que 3 meses.');
    detalle.push(profilaxisStrongyloides(peso));
    detalle.push('Vigilar la función neural y los efectos del corticoide. Los inhibidores del TNF-α y de JAK en los refractarios son experimentales y pueden reactivar la tuberculosis.');
    return {
      titulo: 'Reacción tipo 1: prednisona ' + esquema.inicio + ' mg al día con descenso lento',
      color: v.neuritis ? C_ROJO : C_AMBAR,
      detalle
    };
  }

  const sinTalidomida = !!v.embarazo || !!v.fertilSinAnticoncepcion;
  const grave = !!v.sistemica;
  let titulo;
  if (grave && !sinTalidomida) {
    titulo = 'Reacción tipo 2 grave: corticoide con talidomida';
    detalle.push('Con afectación neural importante o manifestaciones sistémicas: corticoide con talidomida.');
    detalle.push('Talidomida 100 a 400 mg al día según la respuesta, con descenso gradual para evitar la recaída.');
  } else if (grave) {
    titulo = 'Reacción tipo 2 grave: corticoide';
    detalle.push('Con afectación neural importante o manifestaciones sistémicas y sin poder usar talidomida: corticoide solo.');
  } else if (!sinTalidomida) {
    titulo = 'Reacción tipo 2: talidomida';
    detalle.push('Talidomida, el tratamiento principal: 100 a 400 mg al día según la respuesta, con descenso gradual para evitar la recaída.');
  } else {
    titulo = 'Reacción tipo 2: pentoxifilina o corticoide';
    detalle.push('Sin talidomida: pentoxifilina, con menos riesgo de efectos graves, o corticoide, eficaz pero con más recaídas al retirarlo.');
  }
  if (sinTalidomida) detalle.push('La talidomida es teratogénica: contraindicada en el embarazo y en la mujer en edad fértil salvo con anticoncepción estricta.');
  else detalle.push('La talidomida es teratogénica: en la mujer en edad fértil, solo con anticoncepción estricta.');
  if (grave || sinTalidomida) {
    detalle.push('La fuente no da la dosis de la pentoxifilina ni del corticoide en la reacción tipo 2: usar el protocolo local.');
    detalle.push(profilaxisStrongyloides(peso));
  }
  if (grave) detalle.push('La afectación sistémica con frecuencia obliga a hospitalizar: buscar daño de nervios, ojos, testículos, riñón, hígado y médula ósea.');
  detalle.push('Refractaria: inhibidores del TNF-α (infliximab, adalimumab) o de JAK (tofacitinib), todavía experimentales y con riesgo de reactivar la tuberculosis.');
  return { titulo, color: grave ? C_ROJO : C_AMBAR, detalle };
}

/* ---------- Rifampicina en dosis única para contactos ---------- */

export function rifampicinaContactos(v) {
  const edad = v.edad;
  if (!edadOk(edad)) return null;
  const peso = v.peso;
  const detalle = [];

  if (edad < 2) {
    return { titulo: 'Menor de 2 años: no recomendada', color: C_AMBAR, detalle: ['La recomendación cubre a los adultos y a los niños de 2 años o más.'] };
  }
  const faltan = [];
  if (!v.lepraDescartada) faltan.push('descartar la lepra: si la tiene, poliquimioterapia y no profilaxis');
  if (!v.tbDescartada) faltan.push('descartar la tuberculosis');
  if (v.contraindicacion) faltan.push('otra contraindicación de la rifampicina: no darla');
  if (!v.consentimiento && !v.comunitaria) faltan.push('el consentimiento del caso índice para revelar su diagnóstico: sin él, la guía no recomienda buscar ni tratar a los contactos');
  if (faltan.length) {
    return {
      titulo: 'Todavía no: ' + (faltan.length === 1 ? 'falta una condición' : 'faltan ' + faltan.length + ' condiciones'),
      color: C_AMBAR,
      detalle: faltan.map(f => f.charAt(0).toUpperCase() + f.slice(1) + '.')
    };
  }

  let dosis = null;
  let titulo;
  if (edad >= 15) dosis = '600 mg';
  else if (edad >= 10) {
    dosis = '450 mg';
    if (pesoOk(peso) && peso < 20) detalle.push('La tabla 5 da 450 mg de 10 a 14 años sin mencionar el peso; con menos de 20 kg también podría aplicar la fila de 10 a 15 mg/kg: decidir con el programa.');
  }
  else if (!pesoOk(peso)) return null;
  else if (peso < 20) {
    dosis = num(10 * peso) + ' a ' + num(15 * peso) + ' mg (10 a 15 mg/kg con ' + num(peso) + ' kg)';
  } else if (edad >= 6) dosis = '300 mg';
  else {
    return {
      titulo: 'Fuera de la tabla 5',
      color: C_AMBAR,
      detalle: ['La tabla 5 de la OMS no tiene fila para un niño de 2 a 5 años con 20 kg o más: da 300 mg de 6 a 9 años con 20 kg o más, y 10 a 15 mg/kg por debajo de 20 kg. Decidir con el programa local.']
    };
  }
  titulo = 'Rifampicina ' + dosis.split(' (')[0] + ' en dosis única';
  detalle.unshift('Rifampicina en dosis única: ' + dosis + ' (condicional, moderada).');
  detalle.push('Redujo el riesgo de lepra 57 % a los 2 años y 30 % a los 5 o 6 años: 4 casos evitados por cada 1000 contactos tratados en 1 a 2 años.');
  detalle.push('La BCG al nacer parece potenciar el efecto, de 57 a 80 % (evidencia baja).');
  if (v.comunitaria) detalle.push('En zonas hiperendémicas con alta densidad de población puede darse a toda la comunidad; ahí puede no hacer falta revelar el diagnóstico del caso índice.');
  return { titulo, color: C_VERDE, detalle };
}

export const calculators = [
  {
    key: 'lepraPqt', title: 'Lepra: clasificación y poliquimioterapia', accent: C_LEPRA,
    subtitle: 'Paucibacilar o multibacilar, dosis por edad y peso, y segunda línea',
    incompleteMsg: 'Marca los signos cardinales y anota el número de lesiones de piel.',
    fields: [
      { type: 'note', text: 'Signos cardinales de la OMS:' },
      { name: 'mancha', id: 'lep-mancha', type: 'checkbox', label: 'Mancha hipopigmentada o rojiza con pérdida definida de sensibilidad' },
      { name: 'nervio', id: 'lep-nervio', type: 'checkbox', label: 'Nervio periférico engrosado con pérdida sensitiva o debilidad de sus músculos' },
      { name: 'baciloscopia', id: 'lep-baciloscopia', type: 'select', label: 'Baciloscopia', options: [
        { value: '', label: 'No se hizo' },
        { value: 'negativa', label: 'Negativa' },
        { value: 'positiva', label: 'Positiva' }] },
      { name: 'lesiones', id: 'lep-lesiones', type: 'number', label: 'Número de lesiones de piel', required: false },
      { name: 'edad', id: 'lep-edad', type: 'number', label: 'Edad (años)', required: false, row: 'lep-a' },
      { name: 'peso', id: 'lep-peso', type: 'number', label: 'Peso (kg)', required: false, row: 'lep-a' },
      { name: 'resistencia', id: 'lep-resistencia', type: 'select', label: 'Resistencia demostrada', options: [
        { value: 'ninguna', label: 'Ninguna conocida' },
        { value: 'rifampicina', label: 'A rifampicina' },
        { value: 'rifOflox', label: 'A rifampicina y ofloxacino' }] },
      { name: 'temeClofazimina', id: 'lep-temeclofazimina', type: 'checkbox', label: 'Paucibacilar que teme mucho la coloración por la clofazimina' }
    ],
    compute: v => lepraPqt(v),
    format: r => formatear(r, 'Guía de la OMS (2018): definiciones de caso, tabla 3 y tabla 4. La segunda línea es una recomendación condicional basada en opinión de expertos.'),
    fragment: r => r.titulo
  },
  {
    key: 'reaccionLepra', title: 'Reacciones leprosas: corticoide y talidomida', accent: C_LEPRA,
    subtitle: 'Prednisona con descenso en la tipo 1; talidomida, pentoxifilina o corticoide en la tipo 2',
    incompleteMsg: 'Elige el tipo de reacción; en la tipo 1, indica el peso.',
    fields: [
      { name: 'tipo', id: 'rea-tipo', type: 'select', label: 'Reacción', options: [
        { value: '', label: 'Elige' },
        { value: 't1', label: 'Tipo 1 (reversión)' },
        { value: 't2', label: 'Tipo 2 (eritema nodoso leproso)' }], row: 'rea-a' },
      { name: 'peso', id: 'rea-peso', type: 'number', label: 'Peso (kg)', required: false, row: 'rea-a' },
      { name: 'neuritis', id: 'rea-neuritis', type: 'checkbox', label: 'Tipo 1 con neuritis aguda (dolor del nervio, pérdida rápida de función)' },
      { name: 'sistemica', id: 'rea-sistemica', type: 'checkbox', label: 'Tipo 2 con afectación neural importante o manifestaciones sistémicas' },
      { name: 'embarazo', id: 'rea-embarazo', type: 'checkbox', label: 'Embarazo' },
      { name: 'fertilSinAnticoncepcion', id: 'rea-fertilsinanticoncepcion', type: 'checkbox', label: 'Mujer en edad fértil sin anticoncepción estricta' }
    ],
    compute: v => reaccionLepra(v),
    format: r => formatear(r, 'Revisión de Froes Junior (2025), que toma el manejo del protocolo brasileño, y revisión Cochrane de Van Veen (2016). La guía de la OMS de 2018 no trata las reacciones.'),
    fragment: r => r.titulo
  },
  {
    key: 'rifampicinaContactos', title: 'Rifampicina en dosis única para contactos', accent: C_LEPRA,
    subtitle: 'Quién la recibe y en qué dosis, según la tabla 5 de la OMS',
    incompleteMsg: 'Indica la edad; entre 2 y 9 años, también el peso.',
    fields: [
      { name: 'edad', id: 'sdr-edad', type: 'number', label: 'Edad (años)', row: 'sdr-a' },
      { name: 'peso', id: 'sdr-peso', type: 'number', label: 'Peso (kg)', required: false, row: 'sdr-a' },
      { name: 'lepraDescartada', id: 'sdr-lepradescartada', type: 'checkbox', label: 'Lepra descartada en el contacto' },
      { name: 'tbDescartada', id: 'sdr-tbdescartada', type: 'checkbox', label: 'Tuberculosis descartada' },
      { name: 'consentimiento', id: 'sdr-consentimiento', type: 'checkbox', label: 'El caso índice acepta revelar su diagnóstico' },
      { name: 'comunitaria', id: 'sdr-comunitaria', type: 'checkbox', label: 'Estrategia para toda la comunidad en zona hiperendémica' },
      { name: 'contraindicacion', id: 'sdr-contraindicacion', type: 'checkbox', label: 'Otra contraindicación de la rifampicina' }
    ],
    compute: v => rifampicinaContactos(v),
    format: r => formatear(r, 'Guía de la OMS (2018), recomendación 3.1 y tabla 5 (condicional, evidencia moderada). Solo donde el programa maneje bien a los contactos.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
