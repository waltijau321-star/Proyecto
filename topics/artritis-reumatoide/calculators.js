// topics/artritis-reumatoide/calculators.js - Las dos herramientas del tema.
// Fuentes: [1] EULAR 2022 (Smolen, Ann Rheum Dis 2023); [3] Aletaha 2010 (resumen); [4] Neogi 2010, fase 2;
// [5] Sakellariou 2013, tabla 1, que reproduce la puntuación final.
//   - acrEular2010: los dos requisitos de [4] (sinovitis clínica, ninguna enfermedad que lo explique mejor),
//     los cuatro dominios con los puntos de [5] y el corte de 6 sobre 10 de [3]; las erosiones típicas
//     clasifican sea cual sea la puntuación ([5], pie de la tabla 1). Si falta la serología o los reactantes,
//     [4] pide al menos un resultado de cada dominio: la herramienta no puntúa sin él.
//   - remisionArBooleana: la remisión ACR/EULAR con el umbral de la valoración global subido a 2 cm, y los
//     plazos de la recomendación 3 y el principio D de [1] (mejoría de al menos 50% a los 3 meses, objetivo
//     hacia los 6).

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';
const C_VINO = '#7a3b4f';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;

const PUNTOS_ART = { g1: 0, g2a10: 1, p1a3: 2, p4a10: 3, mas10: 5 };
const PUNTOS_SERO = { neg: 0, baja: 2, alta: 3 };

export function acrEular2010(v) {
  if (!v.sinovitis) {
    return { aplica: false, titulo: 'No se aplican: hace falta sinovitis clínica', color: C_AZUL,
      detalle: ['Los criterios solo se aplican a quien tiene tumefacción (sinovitis) en al menos una articulación, valorada por un explorador experto.'] };
  }
  if (v.otraCausa) {
    return { aplica: false, titulo: 'No se aplican: otra enfermedad lo explica mejor', color: C_AZUL,
      detalle: ['Si otra enfermedad explica mejor la sinovitis, o si puede explicarla más de una artritis, se completa el estudio antes de clasificar.'] };
  }
  if (v.erosiones) {
    return { aplica: true, clasifica: true, puntos: null, titulo: 'Artritis reumatoide: erosiones típicas', color: C_VINO,
      detalle: ['Las erosiones típicas clasifican como artritis reumatoide sea cual sea la puntuación.'] };
  }
  if (!v.articulaciones || !v.serologia || !v.reactantes || !v.duracion) return null;
  if (v.serologia === 'nd' || v.reactantes === 'nd') {
    return { aplica: true, clasifica: null, puntos: null, titulo: 'Falta un estudio para puntuar', color: C_AMBAR,
      detalle: ['Hace falta al menos un resultado de factor reumatoide o anti-CCP y al menos uno de VSG o PCR. Si se tiene uno y falta el otro, el que falta cuenta como normal.'] };
  }
  const a = PUNTOS_ART[v.articulaciones];
  const s = PUNTOS_SERO[v.serologia];
  const r = v.reactantes === 'anormal' ? 1 : 0;
  const d = v.duracion === 'mas6' ? 1 : 0;
  const puntos = a + s + r + d;
  const clasifica = puntos >= 6;
  const detalle = [
    `Articulaciones: ${a}; serología: ${s}; reactantes: ${r}; duración: ${d}.`
  ];
  if (clasifica) detalle.push('6 o más sobre 10: artritis reumatoide definida.');
  else {
    detalle.push(`Faltan ${6 - puntos} para el corte de 6. No cumplir los criterios no descarta la enfermedad: los falsos negativos son sobre todo seronegativos con menos de 10 articulaciones, y la puntuación puede cambiar con la evolución.`);
  }
  if (clasifica && v.articulaciones === 'mas10' && s === 0) {
    detalle.push('Poliartritis seronegativa: es la causa más frecuente de falsos positivos. Descartar otras artritis (lupus, artritis psoriásica, osteoartritis).');
  }
  return {
    aplica: true, clasifica, puntos,
    titulo: clasifica ? `${puntos}/10: clasifica como artritis reumatoide` : `${puntos}/10: no cumple los criterios`,
    color: clasifica ? C_VINO : C_AZUL,
    detalle
  };
}

export function remisionArBooleana(v) {
  const n = x => (x === '' || x === undefined || x === null || isNaN(Number(x))) ? null : Number(x);
  const nat = n(v.nat), nad = n(v.nad), pcr = n(v.pcr), egp = n(v.egp);
  if ([nat, nad, pcr, egp].some(x => x === null)) return null;
  if ([nat, nad, pcr, egp].some(x => x < 0) || egp > 10) return null;
  const fallan = [];
  if (nat > 1) fallan.push(`Articulaciones tumefactas ${nat} (máximo 1)`);
  if (nad > 1) fallan.push(`Articulaciones dolorosas ${nad} (máximo 1)`);
  if (pcr > 1) fallan.push(`PCR ${pcr} mg/dL (máximo 1)`);
  if (egp > 2) fallan.push(`Valoración global del paciente ${egp} cm (máximo 2)`);
  const remision = fallan.length === 0;
  const plan = [];
  const t = v.meses;
  if (remision) {
    plan.push('En remisión: mantener el tratamiento. Si se mantiene 6 meses o más es remisión sostenida, y con los glucocorticoides ya suspendidos puede considerarse reducir la dosis o espaciar los FAME, sin suspenderlos todos.');
  } else if (t === 'lt3') {
    plan.push('Menos de 3 meses de tratamiento: revisar cada 1 a 3 meses; no cambiar de fármaco por un brote aislado antes de los plazos, salvo por seguridad.');
  } else if (t === '3a6') {
    if (v.mejora50) plan.push('Mejoría de al menos 50% a los 3 meses: seguir y revisar; el objetivo debe alcanzarse hacia los 6 meses.');
    else plan.push('Sin mejoría suficiente a los 3 meses: ajustar el tratamiento.');
  } else if (t === 'mas6') {
    plan.push('Seis meses o más sin objetivo: ajustar el tratamiento. Si el objetivo es la baja actividad (enfermedad de larga evolución), comprobarla con un índice compuesto validado que incluya el recuento articular.');
  }
  if (!remision && fallan.length === 1 && egp > 2) {
    plan.push('Solo falla la valoración global: la fibromialgia u otro dolor crónico pueden subirla sin que la artritis esté activa. Mirar cada componente antes de cambiar.');
  }
  return {
    remision, fallan, plan,
    titulo: remision ? 'Remisión ACR/EULAR (booleana)' : 'No cumple la remisión booleana',
    color: remision ? C_VERDE : (t === 'lt3' || (t === '3a6' && v.mejora50) ? C_AMBAR : C_ROJO)
  };
}

export const calculators = [
  {
    key: 'acrEular2010', title: 'Criterios de clasificación ACR/EULAR 2010', accent: C_VINO,
    subtitle: 'Artritis reumatoide: 6 o más sobre 10',
    incompleteMsg: 'Completa los cuatro dominios.',
    fields: [
      { name: 'sinovitis', id: 'ar-ae-si', type: 'checkbox', label: 'Sinovitis clínica (tumefacción) en al menos una articulación' },
      { name: 'otraCausa', id: 'ar-ae-oc', type: 'checkbox', label: 'Otra enfermedad explica mejor la sinovitis' },
      { name: 'erosiones', id: 'ar-ae-er', type: 'checkbox', label: 'Erosiones típicas de artritis reumatoide' },
      { name: 'articulaciones', id: 'ar-ae-ar', type: 'select', label: 'Articulaciones afectadas (dolorosas o tumefactas)', options: [
        { value: '', label: 'Elige' },
        { value: 'g1', label: '1 articulación grande' },
        { value: 'g2a10', label: '2 a 10 grandes' },
        { value: 'p1a3', label: '1 a 3 pequeñas (con o sin grandes)' },
        { value: 'p4a10', label: '4 a 10 pequeñas (con o sin grandes)' },
        { value: 'mas10', label: 'Más de 10, con al menos una pequeña' }] },
      { name: 'serologia', id: 'ar-ae-se', type: 'select', label: 'Factor reumatoide y anti-CCP', options: [
        { value: '', label: 'Elige' },
        { value: 'neg', label: 'Ambos negativos' },
        { value: 'baja', label: 'Alguno positivo bajo (hasta 3 veces el límite)' },
        { value: 'alta', label: 'Alguno positivo alto (más de 3 veces)' },
        { value: 'nd', label: 'Ninguno disponible' }] },
      { name: 'reactantes', id: 'ar-ae-re', type: 'select', label: 'VSG y PCR', options: [
        { value: '', label: 'Elige' },
        { value: 'normal', label: 'Normales' },
        { value: 'anormal', label: 'Alguna elevada' },
        { value: 'nd', label: 'Ninguna disponible' }] },
      { name: 'duracion', id: 'ar-ae-du', type: 'select', label: 'Duración de los síntomas', options: [
        { value: '', label: 'Elige' },
        { value: 'menos6', label: 'Menos de 6 semanas' },
        { value: 'mas6', label: '6 semanas o más' }] }
    ],
    compute: v => acrEular2010(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      html += '<br>' + lista(r.detalle);
      return html + '<br><br>' + nota('Pequeñas: metacarpofalángicas, interfalángicas proximales, metatarsofalángicas 2.ª a 5.ª y muñecas. Grandes: hombro, codo, cadera, rodilla y tobillo. No cuentan las interfalángicas distales, la 1.ª metatarsofalángica ni la 1.ª carpometacarpiana. Son criterios de clasificación: no sustituyen el diagnóstico ni deciden por sí solos el tratamiento.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'remisionArBooleana', title: 'Remisión booleana y tratamiento hasta el objetivo', accent: C_VERDE,
    subtitle: 'Artritis reumatoide: ACR/EULAR y plazos de la EULAR 2022',
    incompleteMsg: 'Escribe los cuatro valores.',
    fields: [
      { name: 'nat', id: 'ar-rb-nt', type: 'number', label: 'Articulaciones tumefactas', row: 'ar-rb-1' },
      { name: 'nad', id: 'ar-rb-nd', type: 'number', label: 'Articulaciones dolorosas', row: 'ar-rb-1' },
      { name: 'pcr', id: 'ar-rb-pc', type: 'number', label: 'PCR (mg/dL)', row: 'ar-rb-2' },
      { name: 'egp', id: 'ar-rb-eg', type: 'number', label: 'Valoración global del paciente (0 a 10 cm)', row: 'ar-rb-2' },
      { name: 'meses', id: 'ar-rb-me', type: 'select', label: 'Tiempo con el tratamiento actual', options: [
        { value: '', label: 'Sin indicar' },
        { value: 'lt3', label: 'Menos de 3 meses' },
        { value: '3a6', label: 'De 3 a 6 meses' },
        { value: 'mas6', label: 'Más de 6 meses' }] },
      { name: 'mejora50', id: 'ar-rb-m5', type: 'checkbox', label: 'La actividad mejoró al menos 50% desde el inicio' }
    ],
    compute: v => remisionArBooleana(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.fallan.length) html += '<br>' + lista(r.fallan);
      if (r.plan.length) html += '<br><br>' + lista(r.plan);
      return html + '<br><br>' + nota('Definición actualizada por el ACR y la EULAR: el umbral de la valoración global del paciente pasó de 1 a 2 cm. Objetivo: remisión en la enfermedad temprana y baja actividad en la de larga evolución.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
