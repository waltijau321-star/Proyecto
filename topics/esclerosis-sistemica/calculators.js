// topics/esclerosis-sistemica/calculators.js - Las tres herramientas del tema.
// Fuentes: [1] Del Galdo 2025, EULAR de esclerosis sistémica ("2023 update"); [3] van den Hoogen 2013,
// criterios ACR/EULAR 2013 de la esclerosis sistémica.
//   - criteriosEsclerosis: tabla 1 de [3]. Criterio suficiente de 9; si no, los siete dominios, contando
//     en cada uno solo el valor más alto ("Add the maximum weight (score) in each category"); HAP y EPI
//     suman 2 como máximo y los anticuerpos 3 como máximo. "Patients having a total score of 9 or more
//     are being classified as having definite systemic sclerosis". No se aplican con piel engrosada que
//     respeta los dedos ni con otro cuadro que lo explique mejor.
//   - raynaudUlcerasEs: figura 2 de [1], leída en la página renderizada: nifedipino; sin control (o
//     efectos adversos o úlceras), inhibidor de la PDE5 solo o combinado; sin control, iloprost
//     intravenoso. Úlceras: PDE5 y/o iloprost para curar; bosentán y/o PDE5 para prevenir nuevas.
//   - epiEsclerosis: figura 4 de [1]: sin inmunosupresor, micofenolato, rituximab y/o ciclofosfamida;
//     temprana e inflamatoria, tocilizumab; ya con micofenolato, nintedanib con o sin micofenolato; a los
//     6 meses, si es fibrosante progresiva, nintedanib, y si ya lo llevaba, rituximab.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;

export function criteriosEsclerosis(v) {
  if (v.respetaDedos || v.otroCuadro) {
    return {
      puntos: null, cumple: false, presentes: [], color: C_AMBAR,
      titulo: v.respetaDedos
        ? 'No se aplican: el engrosamiento de la piel respeta los dedos'
        : 'No se aplican: otro cuadro explica mejor las manifestaciones'
    };
  }
  if (v.suficiente) {
    return {
      puntos: 9, cumple: true, color: C_ROJO, suficiente: true,
      presentes: ['Piel engrosada de los dedos de ambas manos, proximal a las metacarpofalángicas (9, suficiente)'],
      titulo: 'Criterio suficiente: se clasifica como esclerosis sistémica'
    };
  }
  const presentes = [];
  let puntos = 0;
  const dedos = v.dedos === 'esclerodactilia' ? 4 : v.dedos === 'tumefactos' ? 2 : 0;
  if (dedos) { puntos += dedos; presentes.push(dedos === 4 ? 'Esclerodactilia distal a las MCF y proximal a las IFP (4)' : 'Dedos tumefactos (2)'); }
  const punta = v.punta === 'cicatrices' ? 3 : v.punta === 'ulceras' ? 2 : 0;
  if (punta) { puntos += punta; presentes.push(punta === 3 ? 'Cicatrices puntiformes en la punta de los dedos (3)' : 'Úlceras en la punta de los dedos (2)'); }
  if (v.telangiectasias) { puntos += 2; presentes.push('Telangiectasias (2)'); }
  if (v.capilares) { puntos += 2; presentes.push('Capilares anormales del lecho ungueal (2)'); }
  if (v.hap || v.epi) { puntos += 2; presentes.push((v.hap && v.epi ? 'HAP y enfermedad pulmonar intersticial' : v.hap ? 'HAP probada por cateterismo' : 'Enfermedad pulmonar intersticial') + ' (2)'); }
  if (v.raynaud) { puntos += 3; presentes.push('Fenómeno de Raynaud (3)'); }
  if (v.anticuerpos) { puntos += 3; presentes.push('Anticuerpo anticentrómero, anti-topoisomerasa I o anti-ARN polimerasa III (3)'); }
  const cumple = puntos >= 9;
  return {
    puntos, cumple, presentes,
    color: cumple ? C_ROJO : C_VERDE,
    titulo: puntos + (puntos === 1 ? ' punto' : ' puntos') + (cumple ? ': se clasifica como esclerosis sistémica' : ': no se clasifica como esclerosis sistémica')
  };
}

export function raynaudUlcerasEs(v) {
  if (!v.paso) return null;
  const recs = [];
  const avisos = [];
  let titulo, color = C_AZUL;
  const falla = v.sinControl || v.efectosAdversos || v.ulceraActiva;
  if (v.paso === 'ninguno') {
    titulo = 'Primera línea: antagonista del calcio dihidropiridínico';
    recs.push('Antagonista del calcio dihidropiridínico, casi siempre nifedipino oral de liberación modificada (1a/A).');
  } else if (v.paso === 'bcc') {
    if (falla) {
      titulo = 'Considerar un inhibidor de la PDE5, solo o combinado';
      color = C_AMBAR;
      recs.push('Inhibidor de la fosfodiesterasa 5, solo o combinado con el antagonista del calcio (1a/A).');
    } else {
      titulo = 'Raynaud controlado: seguir con el antagonista del calcio';
      color = C_VERDE;
      recs.push('El control lo informa el paciente: si está controlado, no hace falta escalar.');
    }
  } else if (v.paso === 'pde5') {
    if (v.sinControl) {
      titulo = 'Considerar iloprost intravenoso';
      color = C_ROJO;
      recs.push('Iloprost intravenoso en el Raynaud grave tras el fallo del tratamiento oral (1a/A).');
    } else {
      titulo = 'Raynaud controlado: seguir con el tratamiento oral';
      color = C_VERDE;
      recs.push('Seguir con el inhibidor de la PDE5, solo o combinado.');
    }
  }
  if (v.ulceraActiva) recs.push('Úlcera digital activa: inhibidor de la PDE5 y/o iloprost intravenoso para curarla (1a/A).');
  if (v.ulcerasRecurrentes) recs.push('Úlceras recurrentes: bosentán (1a/A) y/o inhibidor de la PDE5 para reducir las nuevas. No el macitentán: fue negativo en dos ensayos.');
  if (v.ulceraActiva || v.ulcerasRecurrentes) avisos.push('Las úlceras llevan además tratamiento local no farmacológico, que la guía señala como prioridad de investigación.');
  return { titulo, color, recs, avisos };
}

export function epiEsclerosis(v) {
  if (!v.situacion) return null;
  const recs = [];
  let titulo, color = C_AZUL;
  if (v.situacion === 'ninguno') {
    titulo = 'Sin inmunosupresor: micofenolato, rituximab y/o ciclofosfamida';
    recs.push('Micofenolato (1a), rituximab (1a) y/o ciclofosfamida (1a), grado A.');
    if (v.temprana) recs.push('Enfermedad temprana e inflamatoria: considerar tocilizumab (1b/B).');
    recs.push('Nintedanib solo o con micofenolato es también una opción de grado A (1a).');
  } else if (v.situacion === 'mmf') {
    titulo = 'Ya con micofenolato: considerar nintedanib con micofenolato';
    recs.push('Nintedanib con (o sin) micofenolato (1a/A): su efecto relativo fue parecido con y sin micofenolato en el SENSCIS.');
  } else if (v.situacion === 'progresiva') {
    titulo = 'Fibrosante progresiva a los 6 meses: escalar';
    color = C_ROJO;
    if (v.yaNintedanib) recs.push('Ya llevaba nintedanib (con o sin micofenolato): considerar rituximab.');
    else recs.push('Considerar nintedanib, con o sin micofenolato.');
  } else if (v.situacion === 'estable') {
    titulo = 'Sin progresión a los 6 meses: seguir';
    color = C_VERDE;
    recs.push('Seguir el tratamiento y revisar de nuevo a los 6 meses.');
  }
  return { titulo, color, recs };
}

export const calculators = [
  {
    key: 'criteriosEsclerosis', title: 'Criterios ACR/EULAR 2013 de la esclerosis sistémica', accent: C_ROJO,
    subtitle: 'Clasificación. van den Hoogen 2013',
    incompleteMsg: 'Marca los hallazgos presentes.',
    fields: [
      { type: 'note', text: 'NO SE APLICAN SI' },
      { name: 'respetaDedos', id: 'es-cr-rd', type: 'checkbox', label: 'El engrosamiento de la piel respeta los dedos' },
      { name: 'otroCuadro', id: 'es-cr-oc', type: 'checkbox', label: 'Otro cuadro lo explica mejor (fascitis eosinofílica, morfea generalizada, escleromixedema, fibrosis nefrogénica, injerto contra huésped...)' },
      { type: 'note', text: 'CRITERIO SUFICIENTE' },
      { name: 'suficiente', id: 'es-cr-su', type: 'checkbox', label: 'Piel engrosada de los dedos de ambas manos, proximal a las metacarpofalángicas (9)' },
      { type: 'note', text: 'DOMINIOS (CUENTA EL MÁS ALTO DE CADA UNO)' },
      { name: 'dedos', id: 'es-cr-de', type: 'select', label: 'Piel de los dedos', options: [
        { value: '', label: 'Normal' },
        { value: 'tumefactos', label: 'Dedos tumefactos (2)' },
        { value: 'esclerodactilia', label: 'Esclerodactilia distal a las MCF y proximal a las IFP (4)' }] },
      { name: 'punta', id: 'es-cr-pu', type: 'select', label: 'Punta de los dedos', options: [
        { value: '', label: 'Sin lesiones' },
        { value: 'ulceras', label: 'Úlceras digitales (2)' },
        { value: 'cicatrices', label: 'Cicatrices puntiformes (3)' }] },
      { name: 'telangiectasias', id: 'es-cr-te', type: 'checkbox', label: 'Telangiectasias (2)' },
      { name: 'capilares', id: 'es-cr-ca', type: 'checkbox', label: 'Capilares anormales del lecho ungueal (2)' },
      { name: 'hap', id: 'es-cr-ha', type: 'checkbox', label: 'HAP probada por cateterismo derecho (2, máximo 2 con la EPI)' },
      { name: 'epi', id: 'es-cr-ep', type: 'checkbox', label: 'Enfermedad pulmonar intersticial (2, máximo 2 con la HAP)' },
      { name: 'raynaud', id: 'es-cr-ra', type: 'checkbox', label: 'Fenómeno de Raynaud (3)' },
      { name: 'anticuerpos', id: 'es-cr-an', type: 'checkbox', label: 'Anticentrómero, anti-topoisomerasa I o anti-ARN polimerasa III (3)' }
    ],
    compute: v => criteriosEsclerosis(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.presentes.length) html += '<br>' + lista(r.presentes);
      return html + '<br><br>' + nota('Se clasifica con 9 puntos o más (máximo 19): sensibilidad de 91% y especificidad de 92% en la validación. Son criterios de clasificación para estudios, no de diagnóstico: el diagnóstico clínico puede apoyarse en rasgos que no están aquí, como la calcinosis o los roces tendinosos.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'raynaudUlcerasEs', title: 'Raynaud y úlceras digitales en la esclerosis sistémica', accent: C_AMBAR,
    subtitle: 'Figura 2 de la EULAR 2023',
    incompleteMsg: 'Elige el tratamiento actual del Raynaud.',
    fields: [
      { name: 'paso', id: 'es-ru-pa', type: 'select', label: 'Tratamiento actual del Raynaud', options: [
        { value: '', label: 'Elige' },
        { value: 'ninguno', label: 'Ninguno' },
        { value: 'bcc', label: 'Antagonista del calcio (nifedipino)' },
        { value: 'pde5', label: 'Inhibidor de la PDE5, solo o combinado' }] },
      { type: 'note', text: 'SITUACIÓN' },
      { name: 'sinControl', id: 'es-ru-sc', type: 'checkbox', label: 'Sin control del Raynaud, según el paciente' },
      { name: 'efectosAdversos', id: 'es-ru-ea', type: 'checkbox', label: 'Efectos adversos del antagonista del calcio' },
      { name: 'ulceraActiva', id: 'es-ru-ua', type: 'checkbox', label: 'Úlcera digital activa' },
      { name: 'ulcerasRecurrentes', id: 'es-ru-ur', type: 'checkbox', label: 'Úlceras digitales recurrentes' }
    ],
    compute: v => raynaudUlcerasEs(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.recs.length) html += '<br>' + lista(r.recs);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Para todos: calor en todo el cuerpo, sin tabaco y sin los fármacos que lo agravan. La guía no hace recomendación sobre la fluoxetina ni sobre los antagonistas de la endotelina para el Raynaud.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'epiEsclerosis', title: 'Enfermedad pulmonar intersticial en la esclerosis sistémica', accent: C_AZUL,
    subtitle: 'Figura 4 de la EULAR 2023',
    incompleteMsg: 'Elige la situación.',
    fields: [
      { name: 'situacion', id: 'es-ep-si', type: 'select', label: 'Situación', options: [
        { value: '', label: 'Elige' },
        { value: 'ninguno', label: 'Sin inmunosupresor' },
        { value: 'mmf', label: 'Ya con micofenolato' },
        { value: 'progresiva', label: 'Control a los 6 meses: fibrosante progresiva' },
        { value: 'estable', label: 'Control a los 6 meses: sin progresión' }] },
      { name: 'temprana', id: 'es-ep-te', type: 'checkbox', label: 'Enfermedad temprana e inflamatoria' },
      { name: 'yaNintedanib', id: 'es-ep-yn', type: 'checkbox', label: 'Ya lleva nintedanib' }
    ],
    compute: v => epiEsclerosis(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.recs.length) html += '<br>' + lista(r.recs);
      return html + '<br><br>' + nota('Los flujos de la EULAR son resúmenes gráficos de la evidencia y se leen junto con las recomendaciones. El micofenolato se toleró mejor que la ciclofosfamida; el nintedanib da diarrea en tres de cada cuatro pacientes.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
