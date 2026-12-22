// topics/infecciones-tracto-urinario/calculators.js - ITU: antibiótico empírico en la cistitis, pielonefritis (dónde
// tratar y con qué) y bacteriuria asintomática (a quién buscarla y tratarla).
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Gupta 2011, guía IDSA/ESCMID. Figura 1 (elección empírica en la cistitis, con las condiciones para evitar
//       TMP-SMX y los fármacos que no llegan al riñón) y las recomendaciones de la pielonefritis (umbral de 10 % de
//       resistencia a quinolonas, dosis IV inicial, TMP-SMX 14 días, betalactámico oral 10 a 14 días, opciones IV en la
//       hospitalizada). La guía no dice qué usar en la sospecha de pielonefritis temprana más allá de evitar
//       nitrofurantoína, fosfomicina y pivmecilinam: la pantalla remite a la pielonefritis.
//   [2] Kang 2018, guía coreana. Criterios de hospitalización, piperacilina-tazobactam o carbapenémico en la sepsis grave,
//       dosis IV de su tabla 8 y orales de su tabla 7, y las recomendaciones de la bacteriuria asintomática por grupo.
//       Cuando no se conoce la resistencia local, propone empezar con antibiótico IV de amplio espectro y luego reducir:
//       la pantalla trata "no se conoce" como "más de 10 %" y lo dice.
//   [3] Tamma 2024, guía IDSA de resistencias. BLEE en la cistitis y en la pielonefritis, ITU complicada tratada como
//       pielonefritis, el empírico guiado por los cultivos de los últimos 12 meses y "7 days is generally sufficient for
//       the treatment of pyelonephritis".
//   [5] Ling 2023, guía APSIC: no buscar la bacteriuria asintomática en el sondado.
//   [6] Smaill 2019, Cochrane (resumen): efecto del tratamiento en el embarazo.
// Ninguna fuente fija el fármaco ni la duración en la embarazada, y la pantalla lo dice en vez de proponerlos.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_ITU = '#8a6d1f';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);

/* ---------- Cistitis: antibiótico empírico ---------- */

export function cistitisEmpirica(v) {
  const perfil = v.perfil;
  if (!perfil) return null;

  if (perfil !== 'mujer') {
    const detalle = [];
    if (perfil === 'embarazo') {
      detalle.push('La embarazada no entra en la cistitis no complicada de la guía IDSA/ESCMID, y la guía coreana pide urocultivo en ella.');
      detalle.push('Ninguna de las fuentes de este tema fija el fármaco ni la duración en el embarazo: elegirlos con el urocultivo y la guía obstétrica vigente.');
    } else if (perfil === 'varon') {
      detalle.push('En el varón, toda ITU es complicada para la guía IDSA de resistencias: se trata con los fármacos y la duración de una pielonefritis.');
      detalle.push('Urocultivo antes del antibiótico. Con fiebre y dolor perineal o rectal, pensar en prostatitis aguda.');
    } else {
      detalle.push('Con una anomalía estructural o funcional de la vía urinaria, la ITU es complicada: urocultivo, y los fármacos y la duración de una pielonefritis.');
      detalle.push('Si la causa era una sonda y ya se retiró, sin estasis ni material en la vía urinaria, bastan los fármacos y la duración de una cistitis, contando el día 1 desde la retirada.');
    }
    return { titulo: 'No es una cistitis no complicada', color: C_AMBAR, clase: 'complicada', detalle };
  }

  if (v.pielo) {
    return {
      titulo: 'Con fiebre o dolor lumbar es una pielonefritis',
      color: C_ROJO,
      clase: 'pielonefritis',
      detalle: [
        'La cistitis no complicada exige que no haya fiebre, dolor lumbar ni otra sospecha de pielonefritis.',
        'Urocultivo con antibiograma antes del antibiótico, y el esquema de la pielonefritis (calculadora de pielonefritis).',
        'Ni nitrofurantoína, ni fosfomicina, ni pivmecilinam: no alcanzan concentraciones adecuadas en el riñón.'
      ]
    };
  }

  if (v.temprana) {
    return {
      titulo: 'Duda con una pielonefritis temprana',
      color: C_AMBAR,
      clase: 'temprana',
      detalle: [
        'Fiebre referida pero no comprobada, síntomas de más de 5 a 7 días o dolor lumbar vago: se evitan la nitrofurantoína, la fosfomicina y el pivmecilinam, que no llegan al tejido renal.',
        'Pedir urocultivo con antibiograma, como en toda sospecha de pielonefritis, y elegir un fármaco que sirva para ella (calculadora de pielonefritis).'
      ]
    };
  }

  const tmpEvitar = !!(v.tmpResist || v.tmpPrevio);

  if (v.blee) {
    const detalle = ['Con una BLEE en los últimos 12 meses, el empírico se elige con el antibiograma de ese aislamiento.'];
    const pref = [];
    if (!v.noNitro) pref.push('nitrofurantoína 100 mg c/12 h 5 días');
    pref.push('TMP-SMX 160/800 mg c/12 h 3 días si el aislamiento fue sensible');
    detalle.push('Preferidos: ' + pref.join('; ') + '.');
    detalle.push('Alternativas: aminoglucósido IV en dosis única (gentamicina o tobramicina 5 mg/kg) y fosfomicina oral solo si fue E. coli. Ciprofloxacino, levofloxacino y carbapenémicos funcionan, pero se desaconsejan si los preferidos son activos.');
    detalle.push('Ni amoxicilina-clavulánico ni doxiciclina.');
    return { titulo: v.noNitro ? 'Cistitis con BLEE previa: TMP-SMX si fue sensible' : 'Cistitis con BLEE previa: nitrofurantoína o TMP-SMX', color: C_AMBAR, clase: 'blee', detalle };
  }

  const primera = [];
  if (!v.noNitro) primera.push('Nitrofurantoína 100 mg c/12 h, 5 días.');
  if (!tmpEvitar) primera.push('TMP-SMX 160/800 mg c/12 h, 3 días (el viaje fuera del país en los 3 a 6 meses previos también predice resistencia).');
  if (!v.noFosfo) primera.push('Fosfomicina 3 g en dosis única: algo menos eficaz.');
  if (!v.noPiv) primera.push('Pivmecilinam 400 mg c/12 h, 3 a 7 días: menos eficaz.');

  if (primera.length) {
    const detalle = primera.slice();
    if (tmpEvitar) detalle.push('TMP-SMX descartado: resistencia local de más de 20 % o uso para una ITU en los 3 meses previos.');
    detalle.push('Sin laboratorio si los síntomas son típicos. Si el urocultivo muestra después que el fármaco no era activo pero la paciente mejoró, no hace falta cambiarlo.');
    return { titulo: 'Primera línea disponible', color: C_VERDE, clase: 'primera', detalle };
  }

  return {
    titulo: 'Sin primera línea: fluoroquinolona o betalactámico',
    color: C_AMBAR,
    clase: 'alternativa',
    detalle: [
      'Fluoroquinolona 3 días (ciprofloxacino, levofloxacino u ofloxacino): muy eficaz, pero se reserva por el daño colateral, y en algunas zonas la resistencia a quinolonas es alta.',
      'O betalactámico 3 a 7 días (amoxicilina-clavulánico, cefdinir, cefaclor o cefpodoxima): menos eficaz y con más efectos adversos; requiere seguimiento cercano.',
      'Nunca amoxicilina ni ampicilina solas como empíricos.'
    ]
  };
}

/* ---------- Pielonefritis: dónde tratar y con qué ---------- */

const AJUSTE = {
  fq: 'Sensible a quinolonas: ciprofloxacino 500 mg c/12 h 7 días, o levofloxacino 750 mg al día 5 días.',
  tmp: 'Sensible a TMP-SMX: 160/800 mg c/12 h, 14 días.',
  betalactamico: 'Solo betalactámico oral: menos eficaz, 10 a 14 días (por ejemplo, ceftibuteno 400 mg al día o cefpodoxima 200 mg c/12 h, 10 días).',
  blee: 'BLEE: TMP-SMX, ciprofloxacino o levofloxacino si son sensibles; si no, carbapenémico (ertapenem 1 g al día); aminoglucósido como alternativa. Ni fosfomicina ni nitrofurantoína. Siete días suelen bastar.'
};

export function pielonefritisItu(v) {
  const esc = v.escenario;
  if (!esc) return null;

  if (v.embarazo) {
    return {
      titulo: 'Embarazada: fuera del alcance de estas guías',
      color: C_AMBAR,
      clase: 'embarazo',
      detalle: [
        'Las dos guías de pielonefritis de este tema son de la mujer no embarazada, y ninguna fuente del tema fija el fármaco ni la duración en el embarazo.',
        'Urocultivo y hemocultivos antes del antibiótico, y el esquema de la guía obstétrica vigente.'
      ]
    };
  }

  const detalle = [];
  if (v.complicada) {
    detalle.push('ITU complicada: mismos fármacos y duración que la pielonefritis. Si hay obstrucción, descompresión cuanto antes además del antibiótico; urocultivo y hemocultivos e imagen de la vía urinaria.');
  }

  let titulo; let color; let clase;
  if (esc === 'uci') {
    titulo = 'Sepsis grave o choque: piperacilina-tazobactam o carbapenémico';
    color = C_ROJO; clase = 'uci';
    detalle.push('Urocultivo y hemocultivos, y de inmediato piperacilina-tazobactam o un carbapenémico (meropenem, imipenem) según la resistencia local. Donde abundan las BLEE, carbapenémico temprano hasta tener el antibiograma.');
  } else if (esc === 'ambulatoria') {
    clase = 'ambulatoria'; color = C_VERDE;
    detalle.push('Urocultivo con antibiograma antes del antibiótico; hemocultivos útiles, no indispensables.');
    if (v.fqResist === 'baja') {
      titulo = 'Ambulatoria: ciprofloxacino 7 días';
      detalle.push('Ciprofloxacino 500 mg c/12 h 7 días, con o sin una dosis inicial IV de 400 mg; o ciprofloxacino de liberación prolongada 1000 mg al día 7 días, o levofloxacino 750 mg al día 5 días.');
    } else {
      titulo = 'Ambulatoria: dosis IV inicial y luego vía oral';
      detalle.push('Primero una dosis IV de ceftriaxona 1 g o una dosis de 24 horas de aminoglucósido; después, quinolona oral hasta tener el antibiograma, y ajustar.');
      if (v.fqResist !== 'alta') detalle.push('Sin el dato de resistencia local se actúa como si pasara de 10 %: la guía coreana propone empezar con un antibiótico IV de espectro amplio y reducirlo con el cultivo.');
    }
  } else {
    clase = 'hospital'; color = C_AMBAR;
    titulo = 'Hospitalizar: antibiótico IV según la resistencia local';
    const motivo = { vomito: 'vómito persistente o deshidratación', sepsis: 'sospecha de progresión o de sepsis', fracaso: 'sin mejoría con el tratamiento ambulatorio inicial' }[esc];
    if (motivo) detalle.push('Motivo de ingreso: ' + motivo + '.');
    detalle.push('Urocultivo y hemocultivos. Opciones: ciprofloxacino 400 mg IV c/12 h o levofloxacino 500 a 750 mg IV al día; amikacina 15 mg/kg al día con o sin ampicilina; ceftriaxona 1 a 2 g al día o cefepima 1 a 2 g c/12 h; o carbapenémico (ertapenem 1 g al día).');
    detalle.push('Al ceder la fiebre, pasar a un oral elegido con el antibiograma.');
  }

  if (v.cultivo && AJUSTE[v.cultivo]) detalle.push('Con el antibiograma. ' + AJUSTE[v.cultivo]);
  detalle.push('Ni nitrofurantoína ni fosfomicina: no alcanzan el parénquima renal. Sin respuesta a las 72 horas, tomografía de abdomen.');
  return { titulo, color, clase, detalle };
}

/* ---------- Bacteriuria asintomática ---------- */

const NO_TRATAR = {
  mujer: ['Mujer no embarazada (evidencia alta, recomendación fuerte).', 'En 673 mujeres jóvenes, tratarla aumentó la recurrencia de bacteriuria a los 6 meses (29,7 % frente a 7,6 %) y seleccionó gérmenes más resistentes. En mujeres mayores redujo la bacteriuria, pero no las ITU sintomáticas.'],
  asilo: ['Mujer residente de un asilo (evidencia alta, recomendación fuerte).', 'El tratamiento no redujo las ITU sintomáticas, no prolongó la supervivencia ni alivió los síntomas urogenitales crónicos; aumentó los efectos adversos y las infecciones por gérmenes resistentes.'],
  diabetes: ['Mujer con diabetes (evidencia alta, recomendación fuerte).', 'En un ensayo con 3 años de seguimiento no retrasó ni evitó las ITU sintomáticas, quintuplicó los días de antibiótico y aumentó las reacciones adversas.'],
  medular: ['Lesión medular (evidencia baja, recomendación fuerte).', 'Con cateterismo intermitente, el tratamiento no cambió las ITU sintomáticas ni la bacteriuria recurrente.'],
  sonda: ['Sonda urinaria permanente (evidencia baja, recomendación fuerte).', 'No reduce las ITU sintomáticas, y tampoco se busca de rutina en el paciente sondado.']
};

export function bacteriuriaAsintomatica(v) {
  if (v.sintomas) {
    return {
      titulo: 'Con síntomas no es bacteriuria asintomática',
      color: C_AMBAR,
      clase: 'sintomatica',
      detalle: [
        'Si hay síntomas o signos de ITU, se trata como cistitis, pielonefritis o ITU complicada.',
        'En el paciente sondado pueden ser solo fiebre, escalofríos, alteración mental, malestar o letargia.'
      ]
    };
  }
  const g = v.grupo;
  if (!g) return null;

  if (g === 'embarazo') {
    return {
      titulo: 'Buscarla y tratarla',
      color: C_VERDE,
      clase: 'tratar',
      detalle: [
        'Embarazo: urocultivo de cribado al inicio del embarazo y tratamiento si es positivo (evidencia baja, recomendación fuerte).',
        'El antibiótico redujo la pielonefritis (RR 0,24), el parto pretérmino (RR 0,34) y el bajo peso al nacer (RR 0,64), con certeza baja; sin tratamiento, hasta 30 % desarrolla una pielonefritis.',
        'Umbral: 10⁵ UFC/mL de la misma especie en dos muestras de chorro medio.',
        'Ninguna fuente del tema fija el fármaco ni la duración: elegirlos con el antibiograma y la guía obstétrica vigente.'
      ]
    };
  }
  if (g === 'procedimiento') {
    return {
      titulo: 'Buscarla y tratarla antes del procedimiento',
      color: C_VERDE,
      clase: 'tratar',
      detalle: [
        'Resección transuretral de próstata u otro procedimiento urológico con sangrado de la mucosa (evidencia alta, recomendación fuerte).',
        'En cuatro ensayos en varones con bacteriuria antes de la resección transuretral, el antibiótico evitó las complicaciones infecciosas.',
        'Empezar el antibiótico la noche previa o justo antes del procedimiento, y terminarlo al acabar.'
      ]
    };
  }
  if (NO_TRATAR[g]) {
    return {
      titulo: 'No buscarla ni tratarla',
      color: C_ITU,
      clase: 'no-tratar',
      detalle: NO_TRATAR[g].concat('Tratarla sin indicación no evita ITU y sí causa efectos adversos y resistencia.')
    };
  }
  return {
    titulo: 'Grupo no cubierto por las fuentes del tema',
    color: C_AMBAR,
    clase: 'sin-dato',
    detalle: [
      'La guía coreana da recomendaciones para la embarazada, el procedimiento urológico con sangrado, la mujer no embarazada, la residente de un asilo, la diabética, la lesión medular y la sonda permanente.',
      'Para otros grupos, consultar la guía vigente de bacteriuria asintomática.'
    ]
  };
}

export const calculators = [
  {
    key: 'cistitisEmpirica', title: 'Cistitis: antibiótico empírico', accent: C_ITU,
    subtitle: 'Si es no complicada y qué fármaco usar, según la figura 1 de la guía IDSA/ESCMID',
    incompleteMsg: 'Elige a quién corresponde el cuadro.',
    fields: [
      { name: 'perfil', id: 'cis-perfil', type: 'select', label: 'Paciente', options: [
        { value: '', label: 'Elige' },
        { value: 'mujer', label: 'Mujer no embarazada, sin anomalías de la vía urinaria' },
        { value: 'embarazo', label: 'Embarazada' },
        { value: 'varon', label: 'Varón' },
        { value: 'anomalia', label: 'Anomalía de la vía urinaria o sonda' }] },
      { name: 'pielo', id: 'cis-pielo', type: 'checkbox', label: 'Fiebre comprobada o dolor lumbar' },
      { name: 'temprana', id: 'cis-temprana', type: 'checkbox', label: 'Fiebre referida no comprobada, más de 5 a 7 días de síntomas o dolor lumbar vago' },
      { name: 'blee', id: 'cis-blee', type: 'checkbox', label: 'BLEE en un urocultivo de los últimos 12 meses' },
      { name: 'tmpResist', id: 'cis-tmpresist', type: 'checkbox', label: 'Resistencia local a TMP-SMX de más de 20 %' },
      { name: 'tmpPrevio', id: 'cis-tmpprevio', type: 'checkbox', label: 'TMP-SMX para una ITU en los 3 meses previos' },
      { name: 'noNitro', id: 'cis-nonitro', type: 'checkbox', label: 'No puede usarse nitrofurantoína (alergia, intolerancia o falta)' },
      { name: 'noFosfo', id: 'cis-nofosfo', type: 'checkbox', label: 'No puede usarse fosfomicina' },
      { name: 'noPiv', id: 'cis-nopiv', type: 'checkbox', label: 'Pivmecilinam no disponible' }
    ],
    compute: v => cistitisEmpirica(v),
    format: r => formatear(r, 'Guía IDSA/ESCMID 2011 (figura 1) y guía IDSA 2024 de gramnegativos resistentes para la BLEE. Es para la mujer premenopáusica no embarazada; la elección final depende de la resistencia local.'),
    fragment: r => r.titulo
  },
  {
    key: 'pielonefritisItu', title: 'Pielonefritis: dónde tratar y con qué', accent: C_ITU,
    subtitle: 'Ambulatoria, hospitalizada o en la UCI, y el ajuste con el antibiograma',
    incompleteMsg: 'Elige la situación clínica.',
    fields: [
      { name: 'escenario', id: 'pie-escenario', type: 'select', label: 'Situación', options: [
        { value: '', label: 'Elige' },
        { value: 'ambulatoria', label: 'Estable y tolera la vía oral' },
        { value: 'vomito', label: 'Vómito persistente o deshidratación' },
        { value: 'sepsis', label: 'Sospecha de progresión o de sepsis' },
        { value: 'fracaso', label: 'Sin mejoría con el tratamiento ambulatorio' },
        { value: 'uci', label: 'Sepsis grave o choque séptico' }] },
      { name: 'fqResist', id: 'pie-fqresist', type: 'select', label: 'Resistencia local a quinolonas', options: [
        { value: '', label: 'No se conoce' },
        { value: 'baja', label: '10 % o menos' },
        { value: 'alta', label: 'Más de 10 %' }] },
      { name: 'cultivo', id: 'pie-cultivo', type: 'select', label: 'Antibiograma del urocultivo', options: [
        { value: '', label: 'Pendiente' },
        { value: 'fq', label: 'Sensible a quinolonas' },
        { value: 'tmp', label: 'Sensible a TMP-SMX' },
        { value: 'betalactamico', label: 'Sensible solo a betalactámicos orales' },
        { value: 'blee', label: 'BLEE (no sensible a ceftriaxona)' }] },
      { name: 'complicada', id: 'pie-complicada', type: 'checkbox', label: 'Varón, obstrucción, sonda o anomalía de la vía urinaria' },
      { name: 'embarazo', id: 'pie-embarazo', type: 'checkbox', label: 'Embarazo' }
    ],
    compute: v => pielonefritisItu(v),
    format: r => formatear(r, 'Guía IDSA/ESCMID 2011, guía coreana 2018 (criterios de ingreso y dosis de sus tablas 7 y 8) y guía IDSA 2024 de gramnegativos resistentes. Ajustar siempre al antibiograma.'),
    fragment: r => r.titulo
  },
  {
    key: 'bacteriuriaAsintomatica', title: 'Bacteriuria asintomática: ¿buscarla y tratarla?', accent: C_ITU,
    subtitle: 'Recomendación por grupo de paciente, según la guía coreana',
    incompleteMsg: 'Elige el grupo del paciente.',
    fields: [
      { name: 'sintomas', id: 'bas-sintomas', type: 'checkbox', label: 'Tiene síntomas o signos de ITU' },
      { name: 'grupo', id: 'bas-grupo', type: 'select', label: 'Grupo', options: [
        { value: '', label: 'Elige' },
        { value: 'embarazo', label: 'Embarazada' },
        { value: 'procedimiento', label: 'Antes de un procedimiento urológico con sangrado de la mucosa' },
        { value: 'mujer', label: 'Mujer no embarazada de la comunidad' },
        { value: 'asilo', label: 'Mujer residente de un asilo' },
        { value: 'diabetes', label: 'Mujer con diabetes' },
        { value: 'medular', label: 'Lesión medular' },
        { value: 'sonda', label: 'Sonda urinaria permanente' },
        { value: 'otro', label: 'Otro grupo' }] }
    ],
    compute: v => bacteriuriaAsintomatica(v),
    format: r => formatear(r, 'Guía coreana 2018 de la ITU comunitaria, revisión Cochrane de 2019 para el embarazo y guía APSIC 2023 para el paciente sondado.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
