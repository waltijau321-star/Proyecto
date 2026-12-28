// topics/hemorragia-digestiva/calculators.js - Glasgow-Blatchford, Oakland, úlcera según su aspecto endoscópico y
// antitrombóticos en la hemorragia digestiva.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Laine 2021, guía ACG: tabla 2 (Glasgow-Blatchford) y figura 3 (úlcera). El pie de la figura 3 dice "8-mg/min" para la
//       infusión del IBP; el texto y los ensayos dicen 8 mg por hora, que es lo que sale en pantalla.
//   [2] Sengupta 2023, guía ACG: tabla 3 (Oakland) y figura 3 (reversión). La tabla de Oakland empieza en 50 mmHg de sistólica
//       y en 3,6 g/dL de hemoglobina: por debajo se usa la categoría más alta, y la pantalla lo dice.
//   [3] Abraham 2022, guía ACG-CAG: declaraciones 1 a 10 y la definición de hemorragia que amenaza la vida.
//   [4] Barkun 2019, consenso internacional: declaraciones D2 (72 horas), E4 y E5 (IBP con antitrombóticos).
// Conversión de urea a nitrógeno ureico: el nitrógeno son 28 de los 60 g/mol de la urea, así que se divide entre 2,14.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_HD = '#9a3b2f';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;

/* ---------- Glasgow-Blatchford ---------- */

export function glasgowBlatchford(v) {
  if (!v.sexo || !num(v.nitrogeno) || !num(v.hb) || !num(v.pas) || !num(v.fc)) return null;
  const bun = v.unidad === 'urea' ? v.nitrogeno / 2.14 : v.nitrogeno;

  let p = 0;
  if (bun >= 70) p += 6;
  else if (bun >= 28) p += 4;
  else if (bun >= 22.4) p += 3;
  else if (bun >= 18.2) p += 2;

  if (v.hb < 10) p += 6;
  else if (v.sexo === 'varon') p += v.hb < 12 ? 3 : (v.hb < 13 ? 1 : 0);
  else p += v.hb < 12 ? 1 : 0;

  if (v.pas < 90) p += 3;
  else if (v.pas < 100) p += 2;
  else if (v.pas < 110) p += 1;

  if (v.fc >= 100) p += 1;
  if (v.melena) p += 1;
  if (v.sincope) p += 2;
  if (v.hepatopatia) p += 2;
  if (v.icc) p += 2;

  const detalle = [];
  if (p <= 1) {
    detalle.push('Alta desde urgencias con seguimiento ambulatorio, si no hay otro motivo de ingreso y el paciente tiene apoyo y acceso a atención.');
    detalle.push('Con 0 a 1 puntos, la sensibilidad es de 99 % para necesitar una intervención hospitalaria o morir: alrededor de 1 de cada 100 de los que la necesitarán queda mal clasificado.');
  } else {
    detalle.push('Ingreso u observación y endoscopia en las primeras 24 horas de la llegada, después de reanimar.');
    if (p >= 12) detalle.push('Con 12 o más, la endoscopia en menos de 6 horas de la consulta no redujo el resangrado ni la muerte frente a la de 6 a 24 horas.');
    else detalle.push('El puntaje es poco específico: la mayoría de los que no necesitarán intervención también pasa de 1.');
  }
  if (v.hepatopatia) detalle.push('Con hepatopatía avanzada, tratar como variceal: vasoactivo y ceftriaxona desde la llegada, y endoscopia en 12 horas.');
  if (v.pas < 90) detalle.push('Si la hipotensión no cede con la reanimación, endoscopia o radiología intervencionista urgentes.');
  if (v.unidad === 'urea') detalle.push(`Nitrógeno ureico calculado: ${bun.toFixed(1).replace('.', ',')} mg/dL.`);
  return {
    puntos: p, bun,
    titulo: `Glasgow-Blatchford: ${p} ${p === 1 ? 'punto' : 'puntos'}. ${p <= 1 ? 'Riesgo muy bajo' : 'No es de riesgo muy bajo'}`,
    color: p <= 1 ? C_VERDE : (p >= 12 ? C_ROJO : C_AMBAR),
    detalle
  };
}

/* ---------- Oakland ---------- */

export function oakland(v) {
  if (!v.sexo || !num(v.edad) || !num(v.fc) || !num(v.pas) || !num(v.hb)) return null;
  let p = 0;
  p += v.edad >= 70 ? 2 : (v.edad >= 40 ? 1 : 0);
  if (v.sexo === 'varon') p += 1;
  if (v.previo) p += 1;
  if (v.tacto) p += 1;
  p += v.fc >= 110 ? 3 : (v.fc >= 90 ? 2 : (v.fc >= 70 ? 1 : 0));
  p += v.pas >= 160 ? 0 : (v.pas >= 130 ? 2 : (v.pas >= 120 ? 3 : (v.pas >= 90 ? 4 : 5)));
  p += v.hb >= 16 ? 0 : (v.hb >= 13 ? 4 : (v.hb >= 11 ? 8 : (v.hb >= 9 ? 13 : (v.hb >= 7 ? 17 : 22))));

  const bajo = p <= 8;
  const detalle = [];
  if (bajo) {
    detalle.push('Candidato a alta temprana y estudio ambulatorio: 95 % de probabilidad de un alta segura.');
    detalle.push('Alta segura significa sin resangrado, transfusión, intervención, muerte ni reingreso en 28 días.');
    detalle.push('No sustituye al juicio clínico: comprobar que el sangrado cedió y que puede hacerse el seguimiento.');
  } else {
    detalle.push('Ingreso. Si el sangrado cedió, colonoscopia con preparación y sin urgencia.');
    detalle.push('Si sigue activo con repercusión hemodinámica, angiotomografía, y pensar antes en un origen alto.');
    if (p <= 10) detalle.push('Con un corte de 10, la sensibilidad para un alta segura fue de 96 %, pero la guía recomienda el corte de 8.');
  }
  if (v.pas < 50 || v.hb < 3.6) detalle.push('Valor por debajo del rango de la tabla original: se usó la categoría de más puntos.');
  return {
    puntos: p,
    titulo: `Oakland: ${p} ${p === 1 ? 'punto' : 'puntos'}. ${bajo ? 'Riesgo bajo' : 'No es de riesgo bajo'}`,
    color: bajo ? C_VERDE : (p >= 17 ? C_ROJO : C_AMBAR),
    detalle
  };
}

/* ---------- Úlcera sangrante ---------- */

const IBP_ALTA = 'IBP a dosis alta 3 días: bolo de 80 mg y 8 mg por hora, o bolo de 80 mg y 40 mg 2 a 4 veces al día, oral o IV.';
const IBP_SIGUE = 'Después, dos veces al día hasta 2 semanas desde la endoscopia, y luego una vez al día.';
const PYLORI = 'Buscar H. pylori, erradicarlo y comprobar la curación; si la prueba sale negativa durante la hemorragia, repetirla. Retirar los antiinflamatorios.';

export function ulceraSangrante(v) {
  const h = v.hallazgo;
  if (!h) return null;
  const evo = v.evolucion || 'inicial';

  if (evo === 'fracaso') {
    return { clase: 'fracaso', color: C_ROJO, titulo: 'Fracaso de la endoscopia: embolización arterial', detalle: [
      'Embolización transcatéter como siguiente paso (condicional).',
      'Frente a la cirugía: resangra más, con menos complicaciones y sin diferencia en la mortalidad. La cirugía es la alternativa si no hay radiología intervencionista o no basta.',
      'Mantener el IBP a dosis alta.'
    ] };
  }
  if (evo === 'resangrado') {
    return { clase: 'resangrado', color: C_ROJO, titulo: 'Primer resangrado: repetir la endoscopia', detalle: [
      'Segundo tratamiento endoscópico antes que cirugía o embolización (condicional): controla a cerca de tres cuartas partes.',
      'El clip sobre el endoscopio es útil aquí. Si antes se usó un método térmico, conviene cambiar, por el riesgo de perforación.',
      'Con hipotensión o una úlcera de más de 2 cm falla más: valorar embolización o cirugía.',
      IBP_ALTA
    ] };
  }
  if (h === 'activo' || h === 'vaso') {
    const detalle = [
      'Tratamiento endoscópico (fuerte): electrocoagulación bipolar, sonda térmica o etanol absoluto; también clips, argón plasma o monopolar suave.',
      'La adrenalina nunca sola: siempre con otro método.'
    ];
    if (h === 'activo') detalle.push('En la que sangra activamente puede usarse el polvo hemostático TC-325; el consenso internacional lo deja como medida temporal.');
    detalle.push(IBP_ALTA, IBP_SIGUE, 'Hospitalizar al menos 72 horas tras la hemostasia.', PYLORI);
    return { clase: 'alto', color: C_ROJO, titulo: 'Alto riesgo: tratamiento endoscópico e IBP a dosis alta', detalle };
  }
  if (h === 'coagulo') {
    return { clase: 'coagulo', color: C_AMBAR, titulo: 'Coágulo adherido: IBP a dosis alta, con o sin tratamiento endoscópico', detalle: [
      'La guía ACG no recomienda ni desaconseja tratar por endoscopia el coágulo que resiste un lavado enérgico: las dos conductas son aceptables.',
      IBP_ALTA,
      'Si se trató por endoscopia, IBP dos veces al día hasta las 2 semanas.',
      PYLORI
    ] };
  }
  return { clase: 'bajo', color: C_VERDE, titulo: 'Bajo riesgo: sin tratamiento endoscópico', detalle: [
    'IBP a dosis estándar, una vez al día por vía oral.',
    'Dieta en las primeras 24 horas y alta temprana si el riesgo clínico también es bajo.',
    PYLORI
  ] };
}

/* ---------- Antitrombóticos ---------- */

const REANUDAR = 'Reanudar el anticoagulante cuando cese el sangrado; suele recomendarse dentro de los 7 días. Tras una úlcera, con un IBP.';

export function antitromboticoHemorragia(v) {
  const f = v.farmaco;
  const g = v.gravedad;
  if (!f || !g) return null;

  if (f === 'aas1') {
    return { clase: 'suspender', color: C_AMBAR, titulo: 'Aspirina de prevención primaria: suspenderla', detalle: [
      'Suspenderla, y valorar que sea para siempre: el beneficio es mínimo y aumenta la hemorragia digestiva grave.',
      'No transfundir plaquetas para revertir su efecto.'
    ] };
  }
  if (f === 'aas2') {
    const detalle = [];
    if (g === 'vida') detalle.push('En una hemorragia grave que continúa puede interrumpirse de forma temporal; decidirlo con cardiología si el riesgo trombótico es alto.');
    else detalle.push('No suspenderla (condicional): protege de eventos cardiovasculares y de la muerte.');
    detalle.push('Si se interrumpió, reanudarla el día en que la endoscopia confirma la hemostasia.', 'No transfundir plaquetas para revertir su efecto.', 'Si la causa fue una úlcera, añadir un IBP.');
    return { clase: g === 'vida' ? 'pausa' : 'mantener', color: g === 'vida' ? C_AMBAR : C_VERDE, titulo: g === 'vida' ? 'Aspirina de prevención secundaria: pausa breve si no cede' : 'Aspirina de prevención secundaria: no suspenderla', detalle };
  }
  if (f === 'dapt' || f === 'p2y12') {
    const detalle = [];
    if (f === 'dapt') detalle.push('Seguir con la aspirina y suspender el inhibidor de P2Y12.');
    else detalle.push('Suspenderlo al inicio si la hemorragia es grave; las guías no fijan cuándo reanudarlo si es el único antiagregante: decidirlo con cardiología.');
    if (v.stent) detalle.push('Endoprótesis de menos de un año: decidir la pausa con cardiología y reanudar el inhibidor de P2Y12 en 5 días como máximo, por el riesgo de trombosis.');
    detalle.push('No transfundir plaquetas para revertir su efecto.', 'Si la causa fue una úlcera, añadir un IBP.');
    return { clase: v.stent ? 'stent' : f, color: v.stent ? C_ROJO : C_AMBAR, titulo: f === 'dapt' ? 'Doble antiagregación: aspirina sí, P2Y12 en pausa' : 'Inhibidor de P2Y12 solo: decidir con cardiología', detalle };
  }

  if (g === 'menor' && f === 'warfarina' && v.inr === 'alto') {
    return { clase: 'ajustar', color: C_AMBAR, titulo: 'Hemorragia menor con el INR muy alto: suspender y ajustar', detalle: [
      'No seguir con la misma dosis: suspender la warfarina hasta que el INR vuelva al rango, vigilar y reconsiderar el ingreso.',
      'Las guías permiten continuar el anticoagulante en la hemorragia menor si hace falta, pero no concretan qué hacer con un INR muy alto.'
    ] };
  }
  if (g === 'menor') {
    return { clase: 'continuar', color: C_VERDE, titulo: 'Hemorragia menor: puede seguir el anticoagulante', detalle: [
      'La guía de la hemorragia baja permite continuarlo si hace falta cuando el riesgo es bajo (Oakland de 8 o menos).',
      'Estudio ambulatorio de la causa: una hemorragia baja que aparece al empezar un anticoagulante puede descubrir un cáncer colorrectal.'
    ] };
  }

  const detalle = ['Suspender el anticoagulante y reanimar. No retrasar la endoscopia por estar anticoagulado.'];
  if (f === 'warfarina') {
    const inrAlto = v.inr === 'alto';
    if (g === 'vida' || inrAlto) {
      detalle.push('Considerar concentrado de complejo protrombínico de cuatro factores, sobre todo si el INR está muy por encima del rango. Plasma solo si no hay complejo protrombínico.');
      detalle.push('Vitamina K no de rutina: tarda 24 a 48 horas. Tiene sentido si no se piensa reanudar la warfarina.');
      detalle.push(REANUDAR);
      return { clase: 'revertir', color: C_ROJO, titulo: 'Warfarina: valorar revertir con complejo protrombínico', detalle };
    }
    detalle.push('Ni plasma ni vitamina K. Con un INR de 2,5 o menos, la hemostasia endoscópica es segura y eficaz.', REANUDAR);
    return { clase: 'suspender', color: C_AMBAR, titulo: 'Warfarina: suspender sin revertir', detalle };
  }

  if (g === 'vida' && v.toma === 'si') {
    if (f === 'dabigatran') detalle.push('Idarucizumab, si no responde a la reanimación y a suspender el fármaco.');
    else if (f === 'xa') detalle.push('Complejo protrombínico: puede considerarse si no responde a la reanimación y a suspender el fármaco, con poca evidencia. El andexanet alfa dejó de venderse en Estados Unidos en diciembre de 2025 por su balance de riesgos.');
    else detalle.push('No tiene un reversor específico respaldado por las guías. El complejo protrombínico puede considerarse, con poca evidencia.');
    detalle.push(REANUDAR);
    return { clase: 'antidoto', color: C_ROJO, titulo: 'Anticoagulante oral directo: valorar el reversor', detalle };
  }
  if (g === 'vida') detalle.push(v.toma === 'no' ? 'Última toma hace más de 24 horas: el reversor no está recomendado.' : 'Averiguar la hora de la última toma: el reversor solo se recomienda si fue en las últimas 24 horas.');
  else detalle.push('Sin reversor: esperar a que el efecto pase, con hidratación y vigilancia de la función renal.');
  detalle.push('El plasma y la vitamina K aportan poco con los anticoagulantes directos.', REANUDAR);
  return { clase: 'suspender', color: g === 'vida' ? C_ROJO : C_AMBAR, titulo: 'Anticoagulante oral directo: suspender sin revertir', detalle };
}

const SEXO = [
  { value: '', label: 'Elige' },
  { value: 'mujer', label: 'Mujer' },
  { value: 'varon', label: 'Varón' }
];

export const calculators = [
  {
    key: 'glasgowBlatchford', title: 'Glasgow-Blatchford', accent: C_HD,
    subtitle: 'Hemorragia digestiva alta: quién puede irse a casa desde urgencias',
    incompleteMsg: 'Faltan el sexo o alguno de los valores.',
    fields: [
      { name: 'sexo', id: 'gbs-sexo', type: 'select', label: 'Sexo', options: SEXO, row: 1 },
      { name: 'unidad', id: 'gbs-unidad', type: 'select', label: 'El laboratorio informa', row: 1, options: [
        { value: 'bun', label: 'Nitrógeno ureico (BUN)' },
        { value: 'urea', label: 'Urea' }] },
      { name: 'nitrogeno', id: 'gbs-nitrogeno', type: 'number', step: '0.1', label: 'Nitrógeno ureico o urea (mg/dL)', placeholder: '25', row: 2 },
      { name: 'hb', id: 'gbs-hb', type: 'number', step: '0.1', label: 'Hemoglobina (g/dL)', placeholder: '11', row: 2 },
      { name: 'pas', id: 'gbs-pas', type: 'number', label: 'Presión sistólica (mmHg)', placeholder: '110', row: 3 },
      { name: 'fc', id: 'gbs-fc', type: 'number', label: 'Frecuencia cardiaca (lpm)', placeholder: '95', row: 3 },
      { name: 'melena', id: 'gbs-melena', type: 'checkbox', label: 'Melena' },
      { name: 'sincope', id: 'gbs-sincope', type: 'checkbox', label: 'Síncope' },
      { name: 'hepatopatia', id: 'gbs-hepatopatia', type: 'checkbox', label: 'Hepatopatía aguda o crónica' },
      { name: 'icc', id: 'gbs-icc', type: 'checkbox', label: 'Insuficiencia cardiaca' }
    ],
    compute: v => glasgowBlatchford(v),
    format: r => formatear(r, 'Tabla 2 de la guía ACG 2021 de hemorragia digestiva alta. Va de 0 a 23 puntos. No usarlo en la hemorragia baja: ahí corresponde el puntaje de Oakland.'),
    fragment: r => r.titulo
  },
  {
    key: 'oakland', title: 'Oakland', accent: C_HD,
    subtitle: 'Hemorragia digestiva baja: quién puede irse a casa desde urgencias',
    incompleteMsg: 'Faltan el sexo o alguno de los valores.',
    fields: [
      { name: 'edad', id: 'oak-edad', type: 'number', label: 'Edad (años)', placeholder: '68', row: 1 },
      { name: 'sexo', id: 'oak-sexo', type: 'select', label: 'Sexo', options: SEXO, row: 1 },
      { name: 'fc', id: 'oak-fc', type: 'number', label: 'Frecuencia cardiaca (lpm)', placeholder: '85', row: 2 },
      { name: 'pas', id: 'oak-pas', type: 'number', label: 'Presión sistólica (mmHg)', placeholder: '130', row: 2 },
      { name: 'hb', id: 'oak-hb', type: 'number', step: '0.1', label: 'Hemoglobina (g/dL)', placeholder: '13' },
      { name: 'previo', id: 'oak-previo', type: 'checkbox', label: 'Ingreso previo por hemorragia digestiva baja' },
      { name: 'tacto', id: 'oak-tacto', type: 'checkbox', label: 'Sangre en el tacto rectal' }
    ],
    compute: v => oakland(v),
    format: r => formatear(r, 'Tabla 3 de la guía ACG 2023 de hemorragia digestiva baja (condicional, evidencia baja). Va de 0 a 35 puntos.'),
    fragment: r => r.titulo
  },
  {
    key: 'ulceraSangrante', title: 'Úlcera sangrante: qué hacer según la endoscopia', accent: C_HD,
    subtitle: 'Del aspecto de la úlcera al tratamiento endoscópico y al IBP',
    incompleteMsg: 'Elige el aspecto de la úlcera.',
    fields: [
      { name: 'hallazgo', id: 'ulc-hallazgo', type: 'select', label: 'Aspecto de la úlcera', options: [
        { value: '', label: 'Elige' },
        { value: 'activo', label: 'Sangrado activo, en chorro o en capa (Forrest Ia, Ib)' },
        { value: 'vaso', label: 'Vaso visible sin sangrado (IIa)' },
        { value: 'coagulo', label: 'Coágulo adherido que resiste el lavado (IIb)' },
        { value: 'mancha', label: 'Mancha pigmentada plana (IIc)' },
        { value: 'limpia', label: 'Base limpia (III)' }] },
      { name: 'evolucion', id: 'ulc-evolucion', type: 'select', label: 'Momento', options: [
        { value: 'inicial', label: 'Primera endoscopia' },
        { value: 'resangrado', label: 'Vuelve a sangrar tras una hemostasia exitosa' },
        { value: 'fracaso', label: 'No se controla, o resangra tras el segundo tratamiento' }] }
    ],
    compute: v => ulceraSangrante(v),
    format: r => formatear(r, 'Guía ACG 2021 (figura 3 y recomendaciones 6 a 16) y consenso internacional 2019 para H. pylori, la dieta y la estancia.'),
    fragment: r => r.titulo
  },
  {
    key: 'antitromboticoHemorragia', title: 'Antitrombóticos en la hemorragia digestiva', accent: C_HD,
    subtitle: 'Qué suspender, qué revertir y cuándo reanudar',
    incompleteMsg: 'Elige el fármaco y la gravedad.',
    fields: [
      { name: 'farmaco', id: 'atb-farmaco', type: 'select', label: 'Fármaco', options: [
        { value: '', label: 'Elige' },
        { value: 'warfarina', label: 'Warfarina o acenocumarol' },
        { value: 'dabigatran', label: 'Dabigatrán' },
        { value: 'xa', label: 'Apixabán o rivaroxabán' },
        { value: 'edoxaban', label: 'Edoxabán' },
        { value: 'aas1', label: 'Aspirina, prevención primaria' },
        { value: 'aas2', label: 'Aspirina, prevención secundaria' },
        { value: 'p2y12', label: 'Inhibidor de P2Y12 solo' },
        { value: 'dapt', label: 'Aspirina más inhibidor de P2Y12' }] },
      { name: 'gravedad', id: 'atb-gravedad', type: 'select', label: 'Gravedad', options: [
        { value: '', label: 'Elige' },
        { value: 'menor', label: 'Menor: no necesita ingreso' },
        { value: 'ingreso', label: 'Necesita ingreso, sin amenaza para la vida' },
        { value: 'vida', label: 'Amenaza la vida' }] },
      { type: 'note', text: 'Amenaza la vida: choque o hipotensión grave con vasopresores o cirugía, caída de la hemoglobina de más de 5 g/dL, o 5 o más concentrados eritrocitarios.' },
      { name: 'inr', id: 'atb-inr', type: 'select', label: 'INR (solo warfarina)', options: [
        { value: '', label: 'No aplica o no se conoce' },
        { value: 'rango', label: 'En el rango terapéutico o por debajo' },
        { value: 'alto', label: 'Muy por encima del rango' }] },
      { name: 'toma', id: 'atb-toma', type: 'select', label: 'Última toma en las 24 horas previas (solo directos)', options: [
        { value: '', label: 'No aplica o no se conoce' },
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No' }] },
      { name: 'stent', id: 'atb-stent', type: 'checkbox', label: 'Endoprótesis coronaria de menos de un año' }
    ],
    compute: v => antitromboticoHemorragia(v),
    format: r => formatear(r, 'Guía ACG-CAG 2022 de antitrombóticos y guía ACG 2023 de hemorragia digestiva baja, casi todo con evidencia de certeza muy baja. En la hemorragia variceal no se corrige el INR con plasma.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
