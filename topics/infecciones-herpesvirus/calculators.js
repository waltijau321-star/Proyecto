// topics/infecciones-herpesvirus/calculators.js - antiviral en el zóster, dosis según el riñón, esquemas de herpes simple y serología de Epstein-Barr.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Cohen 2013, tabla 2, y [2] S2k 2020, recomendaciones 20 a 26: a quién tratar, cuándo por vía intravenosa y qué hacer después de 72 horas.
//   [3] Guía NIH/HIVMA/IDSA, tabla 6: cortes de depuración. [12] Cockcroft-Gault.
//   [4] CDC 2021: herpes genital. [6] Modi 2008: herpes labial en un día. [3]: herpes simple en el VIH.
//   [10] Dunmire 2015, tabla 5.1: etapas serológicas.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#2e5c7a';
const C_TEMA = '#7a3f63';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const coma = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');

/* ---------- ¿Antiviral en este zóster? ---------- */

const ORAL = 'Por 7 días: valaciclovir 1 g cada 8 horas, famciclovir 500 mg cada 8 horas o aciclovir 800 mg cinco veces al día.';

export function zosterAntiviral(v) {
  const d = [];
  const extra = [];
  if (num(v.edad) && v.edad < 50) extra.push('Menos de 50 años: pedir prueba de VIH.');
  if (v.embarazo) extra.push('Embarazo: aciclovir es el que tiene más datos. Se usa si hay un factor de riesgo.');
  extra.push('Ajustar la dosis a la función renal y tratar el dolor desde hoy.');

  if (v.organos) return R('grave', 'Hospital: aciclovir intravenoso', C_ROJO, [
    'Aciclovir 10 mg/kg intravenoso cada 8 horas, sin esperar estudios.',
    'Buscar encefalitis, vasculopatía, neumonitis, hepatitis y coagulación intravascular.',
    'Aislamiento aéreo y de contacto si hay diseminación.', ...extra]);
  if (v.inmuno && v.extenso) return R('graveInmuno', 'Hospital: aciclovir intravenoso', C_ROJO, [
    'Inmunodepresión con lesiones extensas: aciclovir 10 mg/kg intravenoso cada 8 horas.',
    'Pasar a vía oral cuando no salgan lesiones y mejore, hasta completar de 10 a 14 días.',
    'Aislamiento aéreo y de contacto hasta la costra.', ...extra]);
  if (v.ojo) d.push('Frente, párpado o nariz: <strong>oftalmología hoy</strong>, aunque vea bien. La guía alemana indica aciclovir intravenoso en todos; las otras admiten la vía oral si no hay complicación.');
  if (v.oido) d.push('Oído o parálisis facial: añadir corticoide, proteger el ojo y pedir otorrinolaringología. La guía alemana indica aciclovir intravenoso.');
  if (d.length) return R('cabeza', 'Tratar y referir hoy', C_NARANJA, [...d, 'Se trata aunque hayan pasado más de 72 horas.', ...(v.inmuno ? ['Con inmunodepresión, preferir el hospital y la vía intravenosa.'] : []), ...extra]);

  if (v.inmuno) return R('inmuno', 'Tratar, sin importar las horas', C_NARANJA, [
    'Localizado y leve: valaciclovir 1 g o famciclovir 500 mg cada 8 horas, de 7 a 10 días, con revisión temprana.',
    'La guía alemana prefiere la vía intravenosa en todo inmunodeprimido.',
    'Si aparecen lesiones a distancia: hospital.', 'Aislamiento aéreo y de contacto si está ingresado.', ...extra]);

  if (v.extenso) return R('extenso', 'Tratar: riesgo de complicación', C_NARANJA, [
    'Lesiones hemorrágicas, necróticas, en varios dermatomas o en mucosas.', 'Valorar aciclovir intravenoso, de 8 a 10 mg/kg cada 8 horas, y buscar inmunodepresión.', ...extra]);

  if (!num(v.edad) || !v.horas) return null;
  const motivos = [v.edad >= 50 && '50 años o más', v.cuello && 'zóster en cabeza o cuello', v.dolor && 'dolor moderado o intenso', v.piel && 'dermatitis atópica u otra enfermedad extensa de la piel'].filter(Boolean);
  if (motivos.length) {
    if (v.horas === 'menos' || v.nuevas) return R('tratar', 'Tratar por vía oral', C_VERDE, [
      'Motivo: ' + motivos.join('; ') + '.', ORAL, ...(v.horas === 'mas' ? ['Pasaron más de 72 horas, pero aún salen vesículas: se trata.'] : []), ...extra]);
    return R('tarde', 'Más de 72 horas y sin lesiones nuevas', C_AMBAR, [
      'Hay motivo para tratar (' + motivos.join('; ') + '), pero el beneficio a estas alturas es incierto. Individualizar.', 'Lo que más ayuda ahora es controlar el dolor.', ...extra]);
  }
  if (v.horas === 'menos' || v.nuevas) return R('opcional', 'Opcional', C_AZUL, [
    'Menos de 50 años, tronco o extremidades y sin riesgo: se puede considerar.', ORAL, ...extra]);
  return R('no', 'Probablemente no necesita antiviral', C_AZUL, ['Bajo riesgo, más de 72 horas y sin lesiones nuevas.', 'Cuidado de la piel y analgesia.', ...extra]);
}

/* ---------- Dosis según la función renal ---------- */

export function depuracion({ edad, peso, sexo, cr }) {
  if (![edad, peso, cr].every(num) || !sexo || edad >= 140) return null;
  return (140 - edad) * peso / (72 * cr) * (sexo === 'F' ? 0.85 : 1);
}

const TRAS = ' Dar después de la sesión.';
const DOSIS = {
  zoster: [
    ['Valaciclovir', (c, h) => h ? '500 mg cada 24 horas.' + TRAS : c >= 50 ? '1 g cada 8 horas' : c >= 30 ? '1 g cada 12 horas' : c >= 10 ? '1 g cada 24 horas' : '500 mg cada 24 horas'],
    ['Famciclovir', (c, h) => h ? '250 mg solo los días de hemodiálisis.' + TRAS : c >= 60 ? '500 mg cada 8 horas' : c >= 40 ? '500 mg cada 12 horas' : c >= 20 ? '500 mg cada 24 horas' : '250 mg cada 24 horas'],
    ['Aciclovir oral', (c, h) => h ? '800 mg cada 12 horas.' + TRAS : c > 25 ? '800 mg cinco veces al día' : c >= 10 ? '800 mg cada 8 horas' : '800 mg cada 12 horas']
  ],
  simple: [
    ['Valaciclovir', (c, h) => h ? '500 mg cada 24 horas.' + TRAS : c >= 30 ? '1 g cada 12 horas' : c >= 10 ? '1 g cada 24 horas' : '500 mg cada 24 horas'],
    ['Famciclovir', (c, h) => h ? '250 mg solo los días de hemodiálisis.' + TRAS : c >= 40 ? '500 mg cada 12 horas' : c >= 20 ? '500 mg cada 24 horas' : '250 mg cada 24 horas']
  ],
  supresion: [
    ['Valaciclovir', (c, h) => h ? '500 mg cada 24 horas.' + TRAS : c >= 30 ? '500 mg cada 12 horas' : '500 mg cada 24 horas']
  ]
};

const ivDosis = (mg, c, h) => {
  const t = x => coma(x, 0) + ' mg';
  if (h) return t(mg / 2) + ' cada 24 horas.' + TRAS;
  return c > 50 ? t(mg) + ' cada 8 horas' : c > 25 ? t(mg) + ' cada 12 horas' : c >= 10 ? t(mg) + ' cada 24 horas' : t(mg / 2) + ' cada 24 horas';
};

export function antiviralRinon(v) {
  if (!v.uso) return null;
  const iv = v.uso === 'iv5' || v.uso === 'iv10';
  if (iv && !num(v.peso)) return null;
  const c = v.hd ? 0 : depuracion(v);
  if (c === null) return null;
  const filas = iv
    ? [['Aciclovir intravenoso', ivDosis(v.peso * (v.uso === 'iv5' ? 5 : 10), c, v.hd)]]
    : DOSIS[v.uso].map(([n, f]) => [n, f(c, v.hd)]);
  const d = filas.map(([n, t]) => `<strong>${n}</strong>: ${t}`);
  if (v.aguda) d.unshift('La creatinina está cambiando: la fórmula no es válida. Decidir con nefrología o farmacia y recalcular cada día.');
  if (iv) d.push(v.hd ? 'Pasar en al menos 1 hora.' : 'Hidratar bien si no hay sobrecarga, pasar en al menos 1 hora y vigilar la creatinina.', 'Con obesidad, confirmar con farmacia qué peso usar.');
  if (c < 50) d.push('Confusión, temblor o alucinaciones con el tratamiento: pensar en toxicidad del antiviral.');
  const titulo = v.hd ? 'En hemodiálisis' : `Depuración de creatinina: ${coma(c)} mL/min`;
  return R(v.hd ? 'hd' : c < 10 ? 'm10' : c < 30 ? 'm30' : c < 60 ? 'm60' : 'normal', titulo, v.hd || c < 30 ? C_ROJO : c < 60 ? C_AMBAR : C_VERDE, d, { c, filas });
}

/* ---------- Esquemas para herpes simple ---------- */

const HSV = {
  labial: ['Herpes labial: esquema corto', C_TEMA, ['Valaciclovir 2 g cada 12 horas, por un día.', 'O famciclovir 1500 mg en dosis única.', 'O aciclovir 400 mg cinco veces al día, por 5 días.', 'Empezar con el primer ardor. Si ya hay costra, no aporta.']],
  labialSup: ['Herpes labial frecuente: supresión', C_TEMA, ['Aciclovir 400 mg cada 12 horas.', 'O valaciclovir 500 mg al día.', 'El beneficio es pequeño: revisar a los 4 meses si compensa.', 'Protector solar labial si el sol lo provoca.']],
  genital1: ['Primer episodio genital: de 7 a 10 días', C_NARANJA, ['Aciclovir 400 mg cada 8 horas.', 'O valaciclovir 1 g cada 12 horas.', 'O famciclovir 250 mg cada 8 horas.', 'Prolongar si no ha curado a los 10 días. Pedir PCR tipificada, VIH y sífilis.']],
  genitalR: ['Recurrencia genital: esquema corto', C_TEMA, ['Valaciclovir 500 mg cada 12 horas, 3 días; o 1 g al día, 5 días.', 'O aciclovir 800 mg cada 12 horas, 5 días; o cada 8 horas, 2 días.', 'O famciclovir 1 g cada 12 horas, por un día.', 'Empezar en el pródromo o en el primer día de lesiones.']],
  genitalS: ['Supresión genital, a diario', C_TEMA, ['Aciclovir 400 mg cada 12 horas.', 'O valaciclovir 500 mg o 1 g al día. La de 500 mg puede ser menos eficaz con 10 o más episodios al año.', 'O famciclovir 250 mg cada 12 horas.', 'Reduce las recurrencias de 70 a 80 %. Revisar cada año si aún hace falta.']]
};
const HSV_INM = {
  labial: ['Con VIH: de 5 a 10 días', C_NARANJA, ['Valaciclovir 1 g cada 12 horas.', 'O famciclovir 500 mg cada 12 horas.', 'O aciclovir 400 mg cada 8 horas.']],
  genital1: ['Con VIH: de 7 a 10 días', C_NARANJA, ['Valaciclovir 1 g cada 12 horas.', 'O famciclovir 500 mg cada 12 horas.', 'O aciclovir 400 mg cada 8 horas.']],
  genitalR: ['Con VIH: de 5 a 10 días', C_NARANJA, ['Valaciclovir 1 g cada 12 horas.', 'O famciclovir 500 mg cada 12 horas.', 'O aciclovir 400 mg cada 8 horas.', 'Los esquemas de 1 a 3 días no se usan aquí.']],
  sup: ['Con VIH: supresión diaria', C_NARANJA, ['Valaciclovir 500 mg cada 12 horas.', 'O famciclovir 500 mg cada 12 horas.', 'O aciclovir 400 mg cada 12 horas.']]
};

export function herpesSimpleEsquema(v) {
  if (v.grave) return R('grave', 'Hospital: aciclovir intravenoso', C_ROJO, [
    'De 5 a 10 mg/kg cada 8 horas hasta mejorar; después, vía oral.', 'Encefalitis: 10 mg/kg cada 8 horas, de 14 a 21 días.', 'Hepatitis con fiebre, sobre todo en el embarazo: empezar sin esperar la PCR.']);
  if (v.ojo) return R('ojo', 'Oftalmología hoy', C_ROJO, ['Teñir con fluoresceína.', 'Sin gotas con corticoide.', 'Epitelial: aciclovir oftálmico cinco veces al día.']);
  if (v.falla) return R('falla', 'Sospechar resistencia', C_ROJO, ['Sin mejoría en 7 a 10 días de un tratamiento bien tomado.', 'Pedir cultivo viral con prueba de sensibilidad y buscar inmunodepresión.', 'Si se confirma: foscarnet intravenoso. Cambiar a valaciclovir no sirve.']);
  if (!v.sitio) return null;
  let base;
  if (v.inmuno) base = HSV_INM[v.sitio] || HSV_INM.sup;
  else base = HSV[v.sitio];
  const d = [...base[2]];
  if (v.inmuno) d.push('Dosis de la guía de VIH. En otra inmunodepresión, decidir con el especialista.');
  if (v.embarazo) d.push(v.sitio.startsWith('genital')
    ? 'Embarazo: preferir aciclovir o valaciclovir. Supresión desde la semana 36 con aciclovir 400 mg cada 8 horas o valaciclovir 500 mg cada 12 horas. Cesárea si hay lesiones o pródromo al iniciar el parto.'
    : 'Embarazo: aciclovir es el que tiene más datos.');
  return R(v.sitio + (v.inmuno ? 'Inm' : ''), base[0], base[1], [...d, 'Ajustar a la función renal.']);
}

/* ---------- Serología de Epstein-Barr ---------- */

export function serologiaVEB(v) {
  const { igm, igg, ebna } = v;
  if (!igm || !igg || !ebna) return null;
  const vih = v.riesgoVih ? ['Riesgo de VIH: pedir una prueba que detecte el ARN, no solo anticuerpos.'] : [];
  const emb = v.embarazo ? ['Embarazo: completar con citomegalovirus, toxoplasma y VIH.'] : [];
  const P = x => x === 'pos';
  let r;
  if (P(ebna) && !P(igm)) r = ['pasada', 'Infección pasada', C_VERDE, [P(igg) ? 'El cuadro actual tiene otra causa.' : 'Combinación poco habitual: EBNA-1 positiva sin VCA IgG. Repetir la prueba.']];
  else if (P(ebna) && P(igm)) r = ['convalecencia', 'Convalecencia, no el inicio', C_AMBAR, ['EBNA-1 tarda unos 3 meses en aparecer: la infección no empezó en estos días.', 'La IgM puede persistir meses o ser un falso positivo. Buscar otra causa si los síntomas son nuevos.']];
  else if (P(igm)) r = ['aguda', 'Infección aguda por Epstein-Barr', C_ROJO, [P(igg) ? 'Primeras semanas a 3 meses.' : 'Primeras semanas: la IgG aún puede faltar.', 'Sin antiviral ni amoxicilina.', 'Sin deporte al menos 3 semanas.']];
  else if (P(igg)) r = ['sinEbna', 'Casi siempre, infección pasada', C_AMBAR, ['De 5 a 10 % de las personas nunca forma EBNA-1.', 'Si el cuadro es reciente y la sospecha es alta, repetir en 2 a 4 semanas.']];
  else r = ['naive', 'Sin infección previa', C_AZUL, ['Puede infectarse.', ...(v.temprano ? ['Lleva menos de una semana con síntomas: la IgM falta en cerca de 15 %. Repetir.'] : ['El cuadro actual tiene otra causa: citomegalovirus, toxoplasma, VIH o estreptococo.'])]];
  return R(r[0], r[1], r[2], [...r[3], ...vih, ...emb]);
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });
const PN = [{ value: 'pos', label: 'Positiva' }, { value: 'neg', label: 'Negativa' }];

export const calculators = [
  {
    key: 'zosterAntiviral', title: '¿Antiviral en este zóster?', accent: C_TEMA,
    subtitle: 'A quién tratar, por qué vía y qué hacer después de 72 horas',
    incompleteMsg: 'Escribe la edad y elige las horas, o marca un signo de alarma.',
    fields: [
      n('edad', 'za-eda', 'Edad (años)', 'ej. 62'),
      sel('horas', 'za-hor', 'Desde que salieron las vesículas', [{ value: 'menos', label: 'Hasta 72 horas' }, { value: 'mas', label: 'Más de 72 horas' }]),
      chk('nuevas', 'za-nue', 'Aún salen vesículas nuevas'),
      chk('dolor', 'za-dol', 'Dolor moderado o intenso'),
      chk('cuello', 'za-cue', 'En la cabeza o el cuello'),
      chk('piel', 'za-pie', 'Dermatitis atópica u otra enfermedad extensa de la piel'),
      { type: 'note', text: 'Signos de alarma' },
      chk('ojo', 'za-ojo', 'Frente, párpado o nariz, u ojo rojo'),
      chk('oido', 'za-oid', 'Oído, vértigo o parálisis facial'),
      chk('extenso', 'za-ext', 'Hemorrágicas, necróticas, en varios dermatomas, a distancia o en mucosas'),
      chk('organos', 'za-org', 'Confusión, déficit, crisis, neumonía o hepatitis'),
      chk('inmuno', 'za-inm', 'Inmunodepresión'),
      chk('embarazo', 'za-emb', 'Embarazo')
    ],
    compute: v => zosterAntiviral(v),
    format: r => formatear(r, 'Cohen 2013 y guía alemana S2k de 2020. En esa guía famciclovir va a 250 mg cada 8 horas.'),
    fragment: r => r.titulo
  },
  {
    key: 'antiviralRinon', title: 'Dosis del antiviral según el riñón', accent: C_AZUL,
    subtitle: 'Aciclovir, valaciclovir y famciclovir',
    incompleteMsg: 'Elige el uso y escribe edad, peso, sexo y creatinina. En hemodiálisis basta el uso, y el peso si es intravenoso.',
    fields: [
      sel('uso', 'ar-uso', 'Para qué', [
        { value: 'zoster', label: 'Zóster, vía oral' }, { value: 'simple', label: 'Herpes simple en VIH, vía oral' }, { value: 'supresion', label: 'Supresión de herpes simple en VIH' },
        { value: 'iv10', label: 'Intravenoso, 10 mg/kg (zóster grave o encefalitis)' }, { value: 'iv5', label: 'Intravenoso, 5 mg/kg (herpes simple mucocutáneo)' }]),
      n('edad', 'ar-eda', 'Edad (años)', 'ej. 74', 'a'),
      n('peso', 'ar-pes', 'Peso (kg)', 'ej. 60', 'a', '0.1'),
      sel('sexo', 'ar-sex', 'Sexo', [{ value: 'F', label: 'Mujer' }, { value: 'M', label: 'Hombre' }]),
      n('cr', 'ar-cre', 'Creatinina (mg/dL)', 'ej. 1,4', null, '0.01'),
      chk('hd', 'ar-hd', 'En hemodiálisis'),
      chk('aguda', 'ar-agu', 'La creatinina subió o bajó en los últimos días')
    ],
    compute: v => antiviralRinon(v),
    format: r => formatear(r, 'Cockcroft-Gault y tabla 6 de la guía NIH/HIVMA/IDSA. Confirmar con la ficha del fármaco.'),
    fragment: r => r.titulo
  },
  {
    key: 'herpesSimpleEsquema', title: 'Esquema para herpes simple', accent: C_NARANJA,
    subtitle: 'Labial o genital: episodio y supresión',
    incompleteMsg: 'Elige el episodio o marca un signo de alarma.',
    fields: [
      sel('sitio', 'hs-sit', 'Episodio', [
        { value: 'labial', label: 'Labial, episodio' }, { value: 'labialSup', label: 'Labial, muy frecuente' }, { value: 'genital1', label: 'Genital, primer episodio' },
        { value: 'genitalR', label: 'Genital, recurrencia' }, { value: 'genitalS', label: 'Genital, supresión' }]),
      chk('inmuno', 'hs-inm', 'VIH u otra inmunodepresión'),
      chk('embarazo', 'hs-emb', 'Embarazo'),
      { type: 'note', text: 'Signos de alarma' },
      chk('ojo', 'hs-ojo', 'Ojo rojo o doloroso'),
      chk('falla', 'hs-fal', 'Sin mejoría tras 7 a 10 días de tratamiento'),
      chk('grave', 'hs-gra', 'Diseminado, meningitis, encefalitis, hepatitis o neumonitis')
    ],
    compute: v => herpesSimpleEsquema(v),
    format: r => formatear(r, 'CDC 2021, guía NIH/HIVMA/IDSA y Modi 2008.'),
    fragment: r => r.titulo
  },
  {
    key: 'serologiaVEB', title: 'Serología de Epstein-Barr', accent: C_VERDE,
    subtitle: 'Aguda, pasada o nunca infectado',
    incompleteMsg: 'Elige los tres resultados.',
    fields: [
      sel('igm', 'sv-igm', 'VCA IgM', PN),
      sel('igg', 'sv-igg', 'VCA IgG', PN),
      sel('ebna', 'sv-ebn', 'EBNA-1 IgG', PN),
      chk('temprano', 'sv-tem', 'Menos de una semana con síntomas'),
      chk('riesgoVih', 'sv-vih', 'Riesgo de VIH'),
      chk('embarazo', 'sv-emb', 'Embarazo')
    ],
    compute: v => serologiaVEB(v),
    format: r => formatear(r, 'Dunmire 2015. Válido con inmunidad normal; en el inmunodeprimido se usa la carga viral.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
