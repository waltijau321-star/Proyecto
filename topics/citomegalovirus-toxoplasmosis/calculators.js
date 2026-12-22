// topics/citomegalovirus-toxoplasmosis/calculators.js - Prevención del CMV en el trasplante de órgano sólido por órgano
// y serología, dosis de ganciclovir, valganciclovir y valaciclovir según la depuración de creatinina, y tratamiento de
// la toxoplasmosis materna según el trimestre y la amniocentesis.
// Fuentes (numeración de bibliografia[] en content.js):
//   [1] Kotton 2025, cuarto consenso internacional de CMV en el trasplante de órgano sólido.
//   - cmvPrevencionTos: la tabla 3 por órgano y serología, su nota al pie ("When a range is given, the duration of
//     prophylaxis may depend on the degree of immunosuppression"), las recomendaciones de prevención por grupo y la
//     regla del resultado dudoso: "an equivocal serologic assay result in the donor be assumed to be positive, whereas
//     in the recipient, this result should be interpreted to assign the recipient to the highest appropriate CMV risk
//     group". En el receptor dudoso con donante positivo eso es D+/R−; con donante negativo, R+.
//   - ganciclovirRenal: la tabla 5, literal, con la depuración de Cockcroft-Gault que pide la guía ("using the
//     Cockcroft-Gault formula"). La guía no dice qué peso usar en la fórmula; la pantalla usa el que se introduce y lo
//     dice. El valaciclovir a dosis alta solo tiene columna de prevención: "Oral ganciclovir, acyclovir, or valacyclovir
//     are not recommended for the treatment of CMV disease (strong, moderate)".
//   [4] Peyron 2019, grupo multidisciplinario francés.
//   - toxoEmbarazo: apartados 5.1 a 5.3 y la tabla 1, literales. La guía no define dónde acaba cada trimestre; la
//     pantalla usa menos de 14 semanas, de 14 a 27 y 28 o más, y la semana 14 es justo la que la guía da como límite de
//     la pirimetamina. Para el segundo trimestre sin amniocentesis la guía no da una pauta propia; la pantalla lo dice.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a1f';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_CMV = '#3a6b5a';
const C_TOXO = '#7a5a2e';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const num = (x, d = 0) => x.toFixed(d).replace('.', ',');

/* ---------- Prevención del CMV en el trasplante de órgano sólido ---------- */
const ORGANOS = {
  rinon: 'riñón', higado: 'hígado', pancreas: 'páncreas', islotes: 'islotes', corazon: 'corazón', pulmon: 'pulmón',
  intestino: 'intestino o tejido compuesto'
};

// Tabla 3 de [1]: [riesgo, recomendado, alternativa]
const TABLA3 = {
  'D+/R−': {
    rinon: ['alto', '6 meses de valganciclovir o ganciclovir, 6 meses de letermovir o terapia anticipada', 'valaciclovir a dosis alta'],
    higado: ['alto', '3 a 6 meses de valganciclovir o terapia anticipada', ''],
    pancreas: ['alto', '3 a 6 meses de valganciclovir', 'terapia anticipada'],
    islotes: ['intermedio', '3 meses de valganciclovir', 'terapia anticipada'],
    corazon: ['alto', '3 a 6 meses de valganciclovir o ganciclovir', 'terapia anticipada; algunos expertos añaden inmunoglobulina contra CMV a la profilaxis'],
    pulmon: ['alto', '12 meses de valganciclovir o ganciclovir', 'terapia anticipada; algunos expertos añaden inmunoglobulina contra CMV a la profilaxis'],
    intestino: ['alto', 'al menos 6 meses de valganciclovir o ganciclovir', 'terapia anticipada; algunos expertos añaden inmunoglobulina contra CMV a la profilaxis']
  },
  'R+': {
    rinon: ['intermedio', '3 meses de valganciclovir o terapia anticipada', 'valaciclovir a dosis alta'],
    higado: ['intermedio', '3 meses de valganciclovir o terapia anticipada', ''],
    pancreas: ['intermedio', '3 meses de valganciclovir o terapia anticipada', ''],
    islotes: ['intermedio', '3 meses de valganciclovir o terapia anticipada', ''],
    corazon: ['intermedio', '3 meses de valganciclovir o ganciclovir o terapia anticipada', ''],
    pulmon: ['intermedio', '6 a 12 meses de valganciclovir o ganciclovir', ''],
    intestino: ['alto', '3 a 6 meses de valganciclovir o ganciclovir', '']
  }
};

export function cmvPrevencionTos(v) {
  const o = v.organo, d0 = v.donante, r0 = v.receptor;
  if (!o || !d0 || !r0) return null;
  const d = d0 === 'neg' ? 'neg' : 'pos';
  const r = r0 === 'dudoso' ? (d === 'pos' ? 'neg' : 'pos') : r0;
  const grupo = r === 'pos' ? 'R+' : (d === 'pos' ? 'D+/R−' : 'D−/R−');
  const detalle = [];
  if (d0 === 'dudoso') detalle.push('Donante con serología dudosa: se toma como positivo (fuerte, baja).');
  if (r0 === 'dudoso') detalle.push(`Receptor con serología dudosa: se asigna al grupo de mayor riesgo posible, aquí ${grupo} (fuerte, baja).`);

  if (grupo === 'D−/R−') {
    detalle.push('Vigilancia de los síntomas; terapia anticipada si el riesgo es mayor, por ejemplo con transfusiones importantes.');
    detalle.push('Profilaxis contra herpes simple y varicela-zóster con aciclovir, famciclovir o valaciclovir (fuerte, alta).');
    detalle.push('Hemoderivados leucorreducidos o seronegativos para CMV (fuerte, moderada).');
    return { titulo: 'Riesgo bajo (D−/R−): vigilancia clínica', color: C_VERDE, grupo, detalle };
  }

  const [riesgo, rec, alt] = TABLA3[grupo][o];
  let estrategia = rec;
  if (grupo === 'R+' && v.inmuno && ['rinon', 'higado', 'pancreas', 'islotes', 'corazon'].includes(o)) {
    estrategia = '3 a 6 meses de profilaxis por la inmunosupresión intensa (débil, baja), o terapia anticipada';
  }
  if (grupo === 'R+' && o === 'rinon' && v.mtor) {
    estrategia = 'terapia anticipada o vigilancia clínica estrecha, por el inhibidor de mTOR';
  }
  detalle.push(`Recomendado: ${estrategia}.` + (alt ? ` Alternativa: ${alt}.` : ''));
  if (/a [0-9]+ meses/.test(rec) && v.inmuno && grupo === 'D+/R−') {
    detalle.push('Con un intervalo, la duración depende de la inmunosupresión: con anticuerpos depletores de linfocitos u otra inmunosupresión intensa, el extremo alto.');
  }
  if ((o === 'rinon' || o === 'higado') && v.inmuno) {
    detalle.push('Hígado y riñón con inmunosupresión intensa (anticuerpos depletores, desensibilización, tratamiento del rechazo) o VIH: se prefiere la profilaxis (débil, moderada).');
  }
  if (o === 'corazon' || o === 'pulmon') {
    detalle.push('Corazón y pulmón: se sugiere la profilaxis antes que la terapia anticipada, por menos infección, enfermedad y efectos indirectos (débil, baja).');
  }
  if (['pancreas', 'islotes', 'intestino'].includes(o)) {
    detalle.push('Páncreas, islotes, intestino y tejido compuesto: se sugiere la profilaxis, porque hay pocos datos de la terapia anticipada (débil, muy baja).');
  }
  if (o === 'rinon' && grupo === 'D+/R−') {
    detalle.push('Letermovir 200 días: no fue inferior al valganciclovir (enfermedad a 12 meses 10,4% frente a 11,8%). Mitad de dosis con ciclosporina, vigilar el tacrolimus y añadir aciclovir, porque no cubre otros herpes.');
  }
  if (o === 'rinon' && grupo === 'R+' && !v.mtor) {
    detalle.push('Si hay prueba de inmunidad celular contra CMV, una positiva permite suspender la profilaxis (fuerte, moderada con anticuerpos depletores; débil, muy baja sin ellos).');
  }
  if (v.intolerancia) {
    detalle.push('Intolerancia al valganciclovir o al ganciclovir durante la profilaxis: pasar a terapia anticipada o a profilaxis con letermovir (débil, baja).');
  }
  detalle.push(`Terapia anticipada: PCR cuantitativa al menos semanal 12 a 16 semanas (fuerte, moderada)${grupo === 'D+/R−' ? ', con un umbral más bajo que en R+ (fuerte, moderada)' : ''}; al superarlo, valganciclovir 900 mg c/12 h al menos 2 semanas y hasta que se resuelva la ADNemia (fuerte, alta).`);
  if (riesgo === 'alto') detalle.push('Al terminar la profilaxis: vigilancia con PCR semanal durante 8 a 12 semanas (débil, baja).');
  detalle.push('Con letermovir o terapia anticipada, profilaxis contra herpes simple y varicela-zóster (fuerte, alta). Sin PCR de rutina durante una profilaxis bien dosificada (fuerte, moderada).');
  return {
    titulo: `Riesgo ${riesgo} (${grupo}), ${ORGANOS[o]}`,
    color: riesgo === 'alto' ? C_ROJO : C_AMBAR,
    grupo, detalle
  };
}

/* ---------- Ganciclovir, valganciclovir y valaciclovir según la depuración ---------- */
// Tabla 5 de [1]: [límite inferior de la depuración (mL/min), tratamiento, prevención]
const GCV = [
  [70, [5, 'c/12 h'], [5, 'c/24 h']],
  [50, [2.5, 'c/12 h'], [2.5, 'c/24 h']],
  [25, [2.5, 'c/24 h'], [1.25, 'c/24 h']],
  [10, [1.25, 'c/24 h'], [0.625, 'c/24 h']],
  [0, [1.25, '3 veces por semana tras la hemodiálisis'], [0.625, '3 veces por semana tras la hemodiálisis']]
];
const VGCV = [
  [60, '900 mg c/12 h', '900 mg c/24 h'],
  [40, '450 mg c/12 h', '450 mg c/24 h'],
  [25, '450 mg c/24 h', '450 mg c/48 h'],
  [10, '450 mg c/48 h', '450 mg 2 veces por semana'],
  [0, '200 mg 3 veces por semana tras la hemodiálisis, en solución oral', '100 mg 3 veces por semana tras la hemodiálisis, en solución oral']
];
// Valaciclovir a dosis alta: más de 75, de 51 a 75, de 26 a 50, de 10 a 25, menos de 10 o diálisis.
function valacy(cl) {
  if (cl === null) return '1500 mg 1 vez al día';
  if (cl > 75) return '2000 mg 4 veces al día';
  if (cl > 50) return '1500 mg 4 veces al día';
  if (cl > 25) return '1500 mg 3 veces al día';
  if (cl >= 10) return '1500 mg 2 veces al día';
  return '1500 mg 1 vez al día';
}

export function cockcroftGault(edad, peso, creat, sexo) {
  if (!(edad > 0) || !(peso > 0) || !(creat > 0) || !sexo) return null;
  const cl = ((140 - edad) * peso) / (72 * creat);
  return sexo === 'f' ? cl * 0.85 : cl;
}

export function ganciclovirRenal(v) {
  const f = v.farmaco, fase = v.fase;
  if (!f || !fase) return null;
  const hd = !!v.hd;
  const cl = hd ? null : cockcroftGault(v.edad, v.peso, v.creat, v.sexo);
  if (!hd && cl === null) return null;
  const tramo = cl === null ? '' : `Depuración de creatinina (Cockcroft-Gault): ${num(cl)} mL/min.`;
  const fila = tabla => tabla.find(([min]) => (cl === null ? -1 : cl) >= min) || tabla[tabla.length - 1];

  if (f === 'valacy') {
    if (fase === 'tratamiento') {
      return { titulo: 'El valaciclovir no trata la enfermedad por CMV', color: C_ROJO, dosis: '', detalle: [tramo, 'El ganciclovir oral, el aciclovir y el valaciclovir no se recomiendan para tratar la enfermedad por CMV (fuerte, moderada): usar valganciclovir o ganciclovir intravenoso.'].filter(Boolean) };
    }
    const dosis = valacy(cl);
    return { titulo: `Valaciclovir ${dosis}`, color: C_CMV, dosis, detalle: [tramo, 'Profilaxis a dosis alta en el trasplante renal, como alternativa al valganciclovir.'].filter(Boolean) };
  }
  if (f === 'gcv') {
    if (!(v.peso > 0)) return null;
    const [, trat, prev] = fila(GCV);
    const [mgkg, pauta] = fase === 'tratamiento' ? trat : prev;
    const mg = Math.round(mgkg * v.peso);
    const dosis = `${String(mgkg).replace('.', ',')} mg/kg ${pauta}`;
    return { titulo: `Ganciclovir intravenoso ${dosis}`, color: C_CMV, dosis, detalle: [tramo, `Con ${num(v.peso, v.peso % 1 ? 1 : 0)} kg: ${mg} mg por dosis.`, fase === 'tratamiento' ? 'Enfermedad grave o que pone en riesgo la vida; al mejorar, pasar a valganciclovir si tolera la vía oral (fuerte, moderada).' : 'Dosis de prevención o mantenimiento.'].filter(Boolean) };
  }
  const [, trat, prev] = fila(VGCV);
  const dosis = fase === 'tratamiento' ? trat : prev;
  return { titulo: `Valganciclovir ${dosis}`, color: C_CMV, dosis, detalle: [tramo, fase === 'tratamiento' ? 'Enfermedad leve a moderada que tolera la vía oral (fuerte, moderada); al menos 2 semanas y hasta la curación clínica con ADNemia bajo el umbral.' : 'Dosis de profilaxis; la dosis baja de valganciclovir no se recomienda de rutina (débil, baja).'].filter(Boolean) };
}

/* ---------- Toxoplasmosis materna ---------- */
const P1 = 'espiramicina 3 millones de unidades (1 g) c/8 h';
const P2 = 'pirimetamina 50 mg al día, sulfadiazina 1,5 g c/12 h y ácido folínico 50 mg por semana';
// Tabla 1 de [4]: semana de referencia, probabilidad antes de la prueba, con PCR positiva, con PCR negativa
const TABLA1 = [[6, 2.2, 64.0, 1.0], [18, 23.0, 95.4, 10.0], [30, 56, 98.2, 22.6]];

export function toxoEmbarazo(v) {
  const m = v.momento, a = v.amnio || 'pendiente';
  if (!m) return null;
  if (m === 'pre') {
    return { titulo: 'Infección antes de la concepción: sin riesgo fetal', color: C_VERDE, detalle: ['Se admite que el feto no corre riesgo de toxoplasmosis congénita: no hace falta tratamiento ni amniocentesis.'] };
  }
  let sem = null, tri;
  if (m === 'peri') tri = 1;
  else {
    sem = v.semana;
    if (!(sem > 0) || sem > 42) return null;
    tri = sem < 14 ? 1 : sem < 28 ? 2 : 3;
  }
  const amnioDesde = Math.max(18, sem === null ? 18 : Math.ceil(sem + 4));
  const detalle = [];
  let titulo, color;
  const p2tag = 'protocolo 2: ' + P2;
  const p1tag = 'protocolo 1: ' + P1;

  if (tri === 1) {
    if (a === 'positiva') { titulo = 'Pirimetamina, sulfadiazina y ácido folínico'; color = C_ROJO; detalle.push(`PCR positiva: ${p2tag}.`); if (v.intolerancia) detalle.push('Si no tolera el protocolo 2: pirimetamina con azitromicina 250 mg al día (opinión del grupo).'); }
    else if (a === 'negativa') { titulo = 'Espiramicina hasta el parto'; color = C_AMBAR; detalle.push(`PCR negativa: seguir con el ${p1tag}, hasta el parto, porque el paso transplacentario puede ocurrir después de la amniocentesis.`); if (v.intolerancia) detalle.push('Con intolerancia importante, el balance favorece no tratar (opinión del grupo).'); }
    else if (a === 'nohara') { titulo = 'Espiramicina hasta el parto'; color = C_AMBAR; detalle.push(`Sin amniocentesis: ${p1tag}, hasta el parto si la ecografía es normal.`); }
    else { titulo = 'Espiramicina hasta la amniocentesis'; color = C_AMBAR; detalle.push(`Primer trimestre, riesgo de paso transplacentario bajo: ${p1tag}, lo antes posible y hasta el resultado de la amniocentesis.`); }
    if (m === 'peri') detalle.push('Periconcepcional (1 mes antes o después de la concepción): el riesgo es muy bajo, y la amniocentesis se decide con la madre según el balance de beneficio y riesgo.');
  } else if (tri === 2) {
    if (a === 'positiva') { titulo = 'Pirimetamina, sulfadiazina y ácido folínico'; color = C_ROJO; detalle.push(`PCR positiva: seguir o empezar de inmediato el ${p2tag}.`); }
    else if (a === 'negativa') { titulo = 'Espiramicina hasta el parto'; color = C_AMBAR; detalle.push(`PCR negativa: seguir o pasar al ${p1tag}, hasta el parto.`); }
    else { titulo = 'Espiramicina o pirimetamina con sulfadiazina'; color = C_AMBAR; detalle.push(`Segundo trimestre: ${p1tag}, o ${p2tag}, lo antes posible.`); detalle.push(a === 'nohara' ? 'La guía recomienda la amniocentesis para adaptar el tratamiento y el seguimiento, y no da una pauta propia sin ella.' : 'La amniocentesis se recomienda para adaptar el tratamiento y el seguimiento.'); }
  } else {
    if (a === 'negativa') { titulo = 'Pasar a espiramicina hasta el parto'; color = C_AMBAR; detalle.push(`PCR negativa: pasar al ${p1tag}, hasta el parto.`); if (v.intolerancia) detalle.push('Con intolerancia importante, el balance favorece suspender la profilaxis (opinión del grupo).'); }
    else { titulo = 'Pirimetamina, sulfadiazina y ácido folínico'; color = C_ROJO; detalle.push(`Tercer trimestre, riesgo de transmisión alto: ${p2tag}, lo antes posible.`); if (a === 'positiva') detalle.push('PCR positiva: seguir con el protocolo 2.'); else if (a === 'nohara') detalle.push('Sin amniocentesis se mantiene el protocolo 2, porque el riesgo fetal es alto; hay que explicarlo a los padres.'); else detalle.push('Considerar la amniocentesis, valorando su seguridad al final del embarazo: si es positiva, se ofrece tratamiento prenatal y neonatal rápido.'); }
  }

  if (a === 'pendiente') detalle.push(`Amniocentesis con PCR desde la semana ${amnioDesde}: no antes de la 18 ni antes de 4 semanas tras la infección.`);
  if (sem !== null) {
    const ref = TABLA1.reduce((b, x) => Math.abs(x[0] - sem) < Math.abs(b[0] - sem) ? x : b);
    const [s, pre, pos, neg] = ref;
    let t = `Tabla de referencia, a las ${s} semanas: riesgo de infección fetal de ${num(pre, pre % 1 ? 1 : 0)}% antes de la PCR`;
    if (a === 'positiva') t += `, ${num(pos, 1)}% con PCR positiva`;
    else if (a === 'negativa') t += `, ${num(neg, 1)}% con PCR negativa`;
    detalle.push(t + '.');
  }
  if (v.anomalia) detalle.push('Anomalía ecográfica grave: la interrupción solo se plantea ante hallazgos de mal pronóstico, sobre todo la hidrocefalia, valorados por expertos; si el embarazo sigue, se mantiene el protocolo 2.');
  detalle.push(`Ecografía mensual${a === 'positiva' ? ', cada 2 semanas con la PCR positiva' : ''}.`);
  if (/Pirimetamina|pirimetamina/.test(titulo)) detalle.push('Con el protocolo 2: biometría cada 1 a 2 semanas y suspenderlo si los neutrófilos bajan de 1500/mm³; beber al menos 2 litros al día y alcalinizar la orina; descartar déficit de G6PD.');
  return { titulo, color, detalle, tri };
}

export const calculators = [
  {
    key: 'cmvPrevencionTos', title: 'Prevención del CMV en el trasplante de órgano sólido', accent: C_CMV,
    subtitle: 'Órgano y serología del donante y del receptor (consenso internacional 2025)',
    incompleteMsg: 'Elige el órgano y la serología del donante y del receptor.',
    fields: [
      { name: 'organo', id: 'cmvp-organo', type: 'select', label: 'Órgano trasplantado', options: [
        { value: '', label: 'Elige' },
        { value: 'rinon', label: 'Riñón' },
        { value: 'higado', label: 'Hígado' },
        { value: 'pancreas', label: 'Páncreas' },
        { value: 'islotes', label: 'Islotes' },
        { value: 'corazon', label: 'Corazón' },
        { value: 'pulmon', label: 'Pulmón' },
        { value: 'intestino', label: 'Intestino o tejido compuesto' }] },
      { name: 'donante', id: 'cmvp-donante', type: 'select', label: 'IgG de CMV del donante', row: 'sero', options: [
        { value: '', label: 'Elige' }, { value: 'pos', label: 'Positiva' }, { value: 'neg', label: 'Negativa' }, { value: 'dudoso', label: 'Dudosa' }] },
      { name: 'receptor', id: 'cmvp-receptor', type: 'select', label: 'IgG de CMV del receptor', row: 'sero', options: [
        { value: '', label: 'Elige' }, { value: 'pos', label: 'Positiva' }, { value: 'neg', label: 'Negativa' }, { value: 'dudoso', label: 'Dudosa' }] },
      { name: 'inmuno', id: 'cmvp-inmuno', type: 'checkbox', label: 'Inmunosupresión intensa: anticuerpos depletores de linfocitos, desensibilización o tratamiento del rechazo' },
      { name: 'mtor', id: 'cmvp-mtor', type: 'checkbox', label: 'Inhibidor de mTOR (riñón)' },
      { name: 'intolerancia', id: 'cmvp-intolerancia', type: 'checkbox', label: 'No tolera el valganciclovir o el ganciclovir' }
    ],
    compute: v => cmvPrevencionTos(v),
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' +
        nota('Adultos con trasplante de órgano sólido. Cada centro fija su umbral de terapia anticipada según su técnica. El trasplante hematopoyético tiene otras reglas: tema de infecciones en el paciente neutropénico y trasplantado.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'ganciclovirRenal', title: 'Ganciclovir, valganciclovir y valaciclovir según la función renal', accent: C_CMV,
    subtitle: 'Depuración por Cockcroft-Gault (consenso internacional 2025, tabla 5)',
    incompleteMsg: 'Elige el fármaco y la fase, y anota edad, peso, creatinina y sexo, o marca hemodiálisis.',
    fields: [
      { name: 'farmaco', id: 'gr-farmaco', type: 'select', label: 'Fármaco', row: 'f', options: [
        { value: '', label: 'Elige' },
        { value: 'vgcv', label: 'Valganciclovir oral' },
        { value: 'gcv', label: 'Ganciclovir intravenoso' },
        { value: 'valacy', label: 'Valaciclovir a dosis alta' }] },
      { name: 'fase', id: 'gr-fase', type: 'select', label: 'Fase', row: 'f', options: [
        { value: '', label: 'Elige' },
        { value: 'tratamiento', label: 'Tratamiento' },
        { value: 'prevencion', label: 'Prevención o mantenimiento' }] },
      { name: 'edad', id: 'gr-edad', type: 'number', label: 'Edad (años)', row: 'a', required: false },
      { name: 'peso', id: 'gr-peso', type: 'number', label: 'Peso (kg)', row: 'a', required: false, step: '0.1' },
      { name: 'creat', id: 'gr-creat', type: 'number', label: 'Creatinina (mg/dL)', row: 'b', required: false, step: '0.01' },
      { name: 'sexo', id: 'gr-sexo', type: 'select', label: 'Sexo', row: 'b', options: [
        { value: '', label: 'Elige' }, { value: 'm', label: 'Hombre' }, { value: 'f', label: 'Mujer' }] },
      { name: 'hd', id: 'gr-hd', type: 'checkbox', label: 'En hemodiálisis (depuración menor de 10)' }
    ],
    compute: v => ganciclovirRenal(v),
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' +
        nota('Adultos. La depuración usa el peso que se anota. La dosis solo se reduce por la función renal, nunca por la leucopenia sola, porque una dosis baja se asocia a fracaso y resistencia.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'toxoEmbarazo', title: 'Toxoplasmosis materna: tratamiento según el trimestre', accent: C_TOXO,
    subtitle: 'Momento de la infección y amniocentesis (grupo francés 2019)',
    incompleteMsg: 'Elige cuándo se infectó la madre y, si fue en la gestación, la semana.',
    fields: [
      { name: 'momento', id: 'te-momento', type: 'select', label: 'Infección materna', options: [
        { value: '', label: 'Elige' },
        { value: 'pre', label: 'Antes de la concepción (más de 1 mes antes)' },
        { value: 'peri', label: 'Periconcepcional (1 mes antes o después)' },
        { value: 'gest', label: 'Durante la gestación' }] },
      { name: 'semana', id: 'te-semana', type: 'number', label: 'Semana de gestación de la infección', required: false },
      { name: 'amnio', id: 'te-amnio', type: 'select', label: 'PCR del líquido amniótico', options: [
        { value: 'pendiente', label: 'Aún no hecha' },
        { value: 'negativa', label: 'Negativa' },
        { value: 'positiva', label: 'Positiva' },
        { value: 'nohara', label: 'No se hará' }] },
      { name: 'intolerancia', id: 'te-intolerancia', type: 'checkbox', label: 'Intolerancia importante al tratamiento' },
      { name: 'anomalia', id: 'te-anomalia', type: 'checkbox', label: 'Anomalía ecográfica grave, como hidrocefalia' }
    ],
    compute: v => toxoEmbarazo(v),
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' +
        nota('Primer trimestre: menos de 14 semanas; segundo, de 14 a 27; tercero, 28 o más. La pirimetamina se evita antes de la semana 14. El tratamiento del recién nacido está en la ficha.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
