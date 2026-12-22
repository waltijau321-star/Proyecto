// topics/infecciones-neutropenico-trasplantado/calculators.js - Escala MASCC, riesgo y empírico inicial de la
// neutropenia febril, y conducta ante la bacteriemia asociada a catéter en el neutropénico.
// Fuente (el número es el de bibliografia[] en content.js):
//   [1] Freifeld 2011, guía IDSA de fiebre y neutropenia:
//       - Tabla 3 (MASCC): carga sin síntomas o leves 5, moderados 3 (no acumulables), sin hipotensión (PAS >90) 5,
//         sin EPOC 4, tumor sólido o neoplasia hematológica sin infección fúngica previa 4, sin deshidratación con
//         líquidos IV 3, ambulatorio 3, edad <60 2; bajo riesgo con 21 o más (B-I).
//       - "All patients at high risk by MASCC or by clinical criteria should be initially admitted" (B-I), y la
//         lista de criterios clínicos del resumen de evidencia; la inducción de LMA y el acondicionamiento del
//         trasplante hematopoyético, siempre de alto riesgo.
//       - Recomendaciones 9 a 14 (empírico, vancomicina, alergia, bajo riesgo oral, profilaxis con quinolona) y la
//         tabla 4 (indicaciones de grampositivos).
//       - Recomendaciones 43 a 47 y su resumen de evidencia (catéter): retiro, 14 días, 4 a 6 semanas, y "In cases in
//         which the catheter must be retained, it is prudent to prolong the antimicrobial IV systemic therapy".

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_NEUTRO = '#4f4a7a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);

const PIE_IDSA = 'Guía IDSA de fiebre y neutropenia (Freifeld 2011). Es una orientación: no sustituye la valoración clínica.';

/* ---------- MASCC ---------- */

export function mascc(v) {
  if (!v.carga || !v.tumor || !v.lugar) return null;
  if (v.pas === null || v.pas === undefined || v.edad === null || v.edad === undefined) return null;
  if (v.pas < 30 || v.pas > 300 || v.edad < 0 || v.edad > 120) return null;

  const partes = [];
  let total = 0;
  const sumar = (pts, texto) => { total += pts; partes.push(texto + ': ' + pts); };

  sumar(v.carga === 'leve' ? 5 : v.carga === 'moderada' ? 3 : 0, 'Carga de la enfermedad febril');
  sumar(v.pas > 90 ? 5 : 0, 'Sin hipotensión (sistólica mayor de 90 mm Hg)');
  sumar(v.epoc ? 0 : 4, 'Sin EPOC');
  sumar(v.tumor === 'hemcon' ? 0 : 4, 'Tumor sólido, o neoplasia hematológica sin infección fúngica previa');
  sumar(v.deshid ? 0 : 3, 'Sin deshidratación que requiera líquidos intravenosos');
  sumar(v.lugar === 'amb' ? 3 : 0, 'Ambulatorio al empezar la fiebre');
  sumar(v.edad < 60 ? 2 : 0, 'Menor de 60 años');

  const bajo = total >= 21;
  const detalle = partes.slice();
  if (bajo) {
    detalle.push('Con 21 o más, bajo riesgo (B-I): candidato a la vía oral y, si se cumplen las condiciones, al manejo ambulatorio.');
    detalle.push('En la validación, 5 % de 441 pacientes de bajo riesgo tuvo una complicación grave durante la neutropenia.');
    detalle.push('Un solo criterio clínico de alto riesgo, la inducción de una leucemia mieloide aguda o el acondicionamiento de un trasplante hematopoyético lo vuelven de alto riesgo aunque la MASCC sea alta.');
  } else {
    detalle.push('Con menos de 21, alto riesgo: hospitalizar (B-I) y empezar un betalactámico antipseudomonas intravenoso (A-I).');
  }
  return {
    titulo: `MASCC ${total} de 26: ${bajo ? 'bajo riesgo' : 'alto riesgo'}`,
    color: bajo ? C_VERDE : C_ROJO,
    clase: bajo ? 'bajo' : 'alto',
    puntos: total,
    detalle
  };
}

/* ---------- Neutropenia febril: riesgo, lugar y empírico inicial ---------- */

const CRITERIOS = [
  ['profunda', 'neutropenia profunda prevista más de 7 días'],
  ['lma', 'inducción de leucemia mieloide aguda o acondicionamiento de un trasplante hematopoyético'],
  ['hemo', 'inestabilidad hemodinámica'],
  ['muco', 'mucositis que impide tragar o diarrea grave'],
  ['digest', 'síntomas digestivos'],
  ['neuro', 'cambio neurológico o mental nuevo'],
  ['cateter', 'infección del catéter'],
  ['pulmon', 'infiltrado nuevo, hipoxemia o neumopatía crónica'],
  ['organo', 'transaminasas más de 5 veces lo normal o depuración menor de 30 mL/min']
];

export function rutaNeutropeniaFebril(v) {
  const presentes = CRITERIOS.filter(([k]) => v[k]).map(([, t]) => t);
  const hayMascc = v.masccPuntos !== null && v.masccPuntos !== undefined;
  if (hayMascc && (v.masccPuntos < 0 || v.masccPuntos > 26)) return null;
  if (!presentes.length && !hayMascc) return null;

  const masccAlto = hayMascc && v.masccPuntos < 21;
  const vanco = v.hemo || v.cateter || v.grampositivo;

  if (presentes.length || masccAlto) {
    const motivos = presentes.slice();
    if (masccAlto) motivos.push(`MASCC de ${v.masccPuntos}, menor de 21`);
    const detalle = ['Alto riesgo por: ' + motivos.join('; ') + '. Hospitalizar (B-I).'];
    detalle.push('Al menos 2 juegos de hemocultivos antes de la primera dosis: uno de cada luz del catéter y otro periférico (A-III).');
    if (v.alergia) {
      detalle.push('Alergia inmediata a la penicilina: ciprofloxacino más clindamicina, o aztreonam más vancomicina (A-II).');
      if (v.fq) detalle.push('Si recibía profilaxis con quinolona, aztreonam más vancomicina evita repetir la quinolona.');
    } else {
      detalle.push('Monoterapia con un betalactámico antipseudomonas intravenoso: cefepima, un carbapenémico (meropenem o imipenem-cilastatina) o piperacilina-tazobactam (A-I).');
    }
    if (vanco) {
      detalle.push('Hay una indicación de cubrir grampositivos (inestabilidad, catéter, neumonía, grampositivo en sangre, piel o colonización por resistentes): añadir vancomicina; suspenderla a los 2 días si los hemocultivos no dan un grampositivo (A-II).');
    } else if (!v.alergia) {
      detalle.push('Sin indicación, la vancomicina no forma parte del esquema inicial (A-I).');
    }
    if (v.hemo) detalle.push('Inestable: ampliar a gramnegativos resistentes, grampositivos, anaerobios y hongos (A-III).');
    detalle.push('Revalorar a los 2 a 4 días; con fiebre sin foco, mantener hasta superar 500 neutrófilos/µL (B-II).');
    return { titulo: 'Alto riesgo: hospitalizar y betalactámico intravenoso', color: C_ROJO, clase: 'alto', detalle };
  }

  const detalle = [`Sin criterios clínicos de alto riesgo y MASCC de ${v.masccPuntos}: bajo riesgo.`, 'Hemocultivos antes de la primera dosis, que se da en la clínica o el hospital (A-I).'];
  let titulo = 'Bajo riesgo: primeras dosis en el hospital y vía oral';
  let color = C_VERDE;
  let clase = 'bajo';
  if (v.fq && v.alergia) {
    titulo = 'Bajo riesgo, pero sin esquema oral de la guía';
    color = C_AMBAR;
    clase = 'bajo-sin-oral';
    detalle.push('La profilaxis con quinolona excluye la quinolona empírica (A-III) y la alergia inmediata excluye los betalactámicos: de las combinaciones para la alergia (A-II), queda aztreonam más vancomicina, que es intravenosa.');
  } else if (v.fq) {
    titulo = 'Bajo riesgo con profilaxis previa con quinolona: betalactámico';
    color = C_AMBAR;
    clase = 'bajo-fq';
    detalle.push('Recibía profilaxis con quinolona: no usar quinolona como empírico (A-III); debe recibir un betalactámico.');
  } else if (v.alergia) {
    detalle.push('Alergia inmediata a la penicilina: ciprofloxacino más clindamicina (A-II para la alergia; menos estudiado como esquema oral, B-III).');
  } else {
    detalle.push('Ciprofloxacino más amoxicilina-clavulánico por vía oral (A-I). El ciprofloxacino no se usa solo, y el levofloxacino a 500 mg al día probablemente no basta contra Pseudomonas.');
  }
  if (vanco) detalle.push('Hay una indicación de cubrir grampositivos: replantear si de verdad es de bajo riesgo.');
  if (v.casa) {
    detalle.push('Cumple las condiciones del manejo ambulatorio: puede seguir en casa tras las primeras dosis, con seguimiento diario (B-III).');
  } else {
    detalle.push('Sin estabilidad tras la observación, cultivos conocidos, cuidador y acceso a atención las 24 horas a menos de 1 hora, completar el tratamiento en el hospital.');
  }
  detalle.push('Fiebre que persiste o reaparece a las 48 horas, o signos nuevos: reingreso y betalactámico intravenoso de amplio espectro.');
  return { titulo, color, clase, detalle };
}

/* ---------- Bacteriemia asociada a catéter en el neutropénico ---------- */

const NOMBRE_GERMEN = {
  scn: 'estafilococo coagulasa negativo',
  aureus: 'S. aureus',
  pseudo: 'P. aeruginosa',
  otrobgn: 'otro bacilo gramnegativo',
  hongo: 'Candida u otro hongo',
  mico: 'micobacteria',
  otro: 'otro germen'
};

export function cateterNeutropenico(v) {
  if (!v.germen || !NOMBRE_GERMEN[v.germen]) return null;

  const porGermen = ['aureus', 'pseudo', 'hongo', 'mico'].includes(v.germen);
  const porClinica = [];
  if (v.tunel) porClinica.push('infección del túnel o del bolsillo');
  if (v.trombo) porClinica.push('trombosis séptica');
  if (v.endo) porClinica.push('endocarditis');
  if (v.sepsis) porClinica.push('sepsis con inestabilidad hemodinámica');
  if (v.persiste) porClinica.push('bacteriemia de más de 72 horas con el antibiótico apropiado');

  const complicada = [];
  if (v.profunda) complicada.push('infección profunda');
  if (v.endo) complicada.push('endocarditis');
  if (v.trombo) complicada.push('trombosis séptica');
  if (v.postretiro) complicada.push('bacteriemia o fungemia de más de 72 horas tras el retiro');

  const duracion = complicada.length
    ? `Complicada (${complicada.join(', ')}): 4 a 6 semanas (A-II con S. aureus, C-III con otros).`
    : v.germen === 'scn'
      ? 'La duración en el coagulasa negativo no la fija esta guía: remite a la guía IDSA de infecciones por catéter.'
      : v.germen === 'aureus'
      ? 'Al menos 14 días; con S. aureus en el cáncer, los cursos de 2 semanas se asociaron con más complicaciones y puede hacer falta más.'
      : 'Sin complicación: 14 días si el catéter se retiró y la respuesta llegó en 72 horas.';
  const eco = v.endo ? ['Ecocardiograma: el transtorácico puede ser el único posible, porque el transesofágico suele diferirse hasta que se resuelvan la neutropenia y la trombocitopenia.'] : [];
  const germen = NOMBRE_GERMEN[v.germen];

  if (porGermen || porClinica.length) {
    const motivos = [];
    if (porGermen) motivos.push(germen);
    motivos.push(...porClinica);
    const detalle = ['Motivo: ' + motivos.join('; ') + ' (A-II).', 'Tratamiento sistémico además del retiro' + (porGermen ? ', durante al menos 14 días.' : '.'), duracion];
    if (v.noRetiro) detalle.push('Si de verdad no puede retirarse, prolongar el tratamiento sistémico intravenoso, sobre todo con S. aureus y gramnegativos; el sellado antibiótico no se recomienda de rutina para el rescate.');
    return { titulo: 'Retirar el catéter', color: C_ROJO, clase: 'retirar', detalle: detalle.concat(eco) };
  }

  if (v.germen === 'scn') {
    const detalle = [
      'Germen de baja virulencia: puede conservarse el catéter con tratamiento sistémico, con o sin sellado antibiótico (B-III), a menudo con vancomicina por la luz infectada.',
      duracion,
      'Retirarlo si aparece infección del túnel o del bolsillo, trombosis séptica, endocarditis, inestabilidad o bacteriemia de más de 72 horas.'
    ];
    return { titulo: 'Puede conservarse el catéter', color: C_VERDE, clase: 'conservar', detalle: detalle.concat(eco) };
  }

  if (v.germen === 'otrobgn') {
    const detalle = [
      'Con bacilos gramnegativos el retiro es lo habitual para un mejor resultado, aunque la recomendación formal solo nombra a P. aeruginosa.',
      duracion,
      'Si se conserva, prolongar el tratamiento sistémico intravenoso.'
    ];
    return { titulo: 'Lo habitual es retirarlo', color: C_AMBAR, clase: 'habitual', detalle: detalle.concat(eco) };
  }

  const detalle = [
    'El retiro se considera en la mayoría de las bacteriemias por catéter, y la decisión depende sobre todo del germen.',
    'No hay ninguna de las indicaciones de retiro de la guía.',
    duracion
  ];
  return { titulo: 'Decidir según el germen', color: C_AMBAR, clase: 'segun-germen', detalle: detalle.concat(eco) };
}

export const calculators = [
  {
    key: 'mascc', title: 'MASCC: riesgo de la neutropenia febril', accent: C_NEUTRO,
    subtitle: 'Siete características favorables, máximo 26; bajo riesgo con 21 o más',
    incompleteMsg: 'Elige la carga de la enfermedad, el tipo de tumor y el lugar, y escribe la presión sistólica y la edad.',
    fields: [
      { name: 'carga', id: 'mas-carga', type: 'select', label: 'Carga de la enfermedad febril (síntomas)', options: [
        { value: '', label: 'Elige' },
        { value: 'leve', label: 'Sin síntomas o leves' },
        { value: 'moderada', label: 'Moderados' },
        { value: 'grave', label: 'Graves, o paciente moribundo' }] },
      { name: 'pas', id: 'mas-pas', type: 'number', label: 'Presión arterial sistólica (mm Hg)', row: 'mas-fila' },
      { name: 'edad', id: 'mas-edad', type: 'number', label: 'Edad (años)', row: 'mas-fila' },
      { name: 'tumor', id: 'mas-tumor', type: 'select', label: 'Tipo de tumor', options: [
        { value: '', label: 'Elige' },
        { value: 'solido', label: 'Tumor sólido' },
        { value: 'hemsin', label: 'Neoplasia hematológica sin infección fúngica previa' },
        { value: 'hemcon', label: 'Neoplasia hematológica con infección fúngica previa' }] },
      { name: 'lugar', id: 'mas-lugar', type: 'select', label: 'Dónde empezó la fiebre', options: [
        { value: '', label: 'Elige' },
        { value: 'amb', label: 'Ambulatorio' },
        { value: 'hosp', label: 'Hospitalizado' }] },
      { name: 'epoc', id: 'mas-epoc', type: 'checkbox', label: 'Tiene EPOC' },
      { name: 'deshid', id: 'mas-deshid', type: 'checkbox', label: 'Deshidratación que requiere líquidos intravenosos' }
    ],
    compute: v => mascc(v),
    format: r => formatear(r, PIE_IDSA + ' Las cargas leve y moderada no se suman.'),
    fragment: r => r.titulo
  },
  {
    key: 'rutaNeutropeniaFebril', title: 'Neutropenia febril: riesgo, lugar y empírico inicial', accent: C_NEUTRO,
    subtitle: 'Criterios clínicos de alto riesgo o MASCC, y el esquema que corresponde',
    incompleteMsg: 'Marca los criterios clínicos que tenga, o escribe la MASCC si no tiene ninguno.',
    fields: [
      { name: 'profunda', id: 'rnf-profunda', type: 'checkbox', label: 'Neutropenia profunda (menos de 100/µL) prevista más de 7 días' },
      { name: 'lma', id: 'rnf-lma', type: 'checkbox', label: 'Inducción de leucemia mieloide aguda o acondicionamiento de un trasplante hematopoyético' },
      { name: 'hemo', id: 'rnf-hemo', type: 'checkbox', label: 'Inestabilidad hemodinámica' },
      { name: 'muco', id: 'rnf-muco', type: 'checkbox', label: 'Mucositis que impide tragar o diarrea grave' },
      { name: 'digest', id: 'rnf-digest', type: 'checkbox', label: 'Dolor abdominal, náusea, vómito o diarrea' },
      { name: 'neuro', id: 'rnf-neuro', type: 'checkbox', label: 'Cambio neurológico o mental nuevo' },
      { name: 'cateter', id: 'rnf-cateter', type: 'checkbox', label: 'Infección del catéter, sobre todo del túnel' },
      { name: 'pulmon', id: 'rnf-pulmon', type: 'checkbox', label: 'Infiltrado pulmonar nuevo, hipoxemia o neumopatía crónica' },
      { name: 'organo', id: 'rnf-organo', type: 'checkbox', label: 'Transaminasas más de 5 veces lo normal o depuración de creatinina menor de 30 mL/min' },
      { name: 'masccPuntos', id: 'rnf-mascc', type: 'number', label: 'MASCC (0 a 26), si ya la calculaste', required: false },
      { name: 'grampositivo', id: 'rnf-grampositivo', type: 'checkbox', label: 'Neumonía en la radiografía, grampositivo en sangre, infección de piel o colonización por SARM o enterococo resistente' },
      { name: 'fq', id: 'rnf-fq', type: 'checkbox', label: 'Recibía profilaxis con quinolona' },
      { name: 'alergia', id: 'rnf-alergia', type: 'checkbox', label: 'Alergia inmediata a la penicilina (urticaria, broncoespasmo)' },
      { name: 'casa', id: 'rnf-casa', type: 'checkbox', label: 'Estable tras la observación inicial, cultivos conocidos, cuidador y atención las 24 horas a menos de 1 hora' }
    ],
    compute: v => rutaNeutropeniaFebril(v),
    format: r => formatear(r, PIE_IDSA + ' El alto riesgo por la MASCC o por los criterios clínicos se hospitaliza.'),
    fragment: r => r.titulo
  },
  {
    key: 'cateterNeutropenico', title: 'Bacteriemia asociada a catéter: retirar o conservar', accent: C_NEUTRO,
    subtitle: 'Germen, complicaciones y duración del tratamiento',
    incompleteMsg: 'Elige el germen.',
    fields: [
      { name: 'germen', id: 'cbn-germen', type: 'select', label: 'Germen', options: [
        { value: '', label: 'Elige' },
        { value: 'scn', label: 'Estafilococo coagulasa negativo' },
        { value: 'aureus', label: 'S. aureus' },
        { value: 'pseudo', label: 'P. aeruginosa' },
        { value: 'otrobgn', label: 'Otro bacilo gramnegativo' },
        { value: 'hongo', label: 'Candida u otro hongo' },
        { value: 'mico', label: 'Micobacteria' },
        { value: 'otro', label: 'Otro germen' }] },
      { name: 'tunel', id: 'cbn-tunel', type: 'checkbox', label: 'Infección del túnel o del bolsillo del reservorio' },
      { name: 'trombo', id: 'cbn-trombo', type: 'checkbox', label: 'Trombosis séptica' },
      { name: 'endo', id: 'cbn-endo', type: 'checkbox', label: 'Endocarditis' },
      { name: 'sepsis', id: 'cbn-sepsis', type: 'checkbox', label: 'Sepsis con inestabilidad hemodinámica' },
      { name: 'persiste', id: 'cbn-persiste', type: 'checkbox', label: 'Bacteriemia que persiste más de 72 horas con el antibiótico apropiado' },
      { name: 'profunda', id: 'cbn-profunda', type: 'checkbox', label: 'Infección profunda de tejidos' },
      { name: 'postretiro', id: 'cbn-postretiro', type: 'checkbox', label: 'Bacteriemia o fungemia que persiste más de 72 horas tras retirar el catéter' },
      { name: 'noRetiro', id: 'cbn-noretiro', type: 'checkbox', label: 'El catéter no puede retirarse (trombocitopenia, sin otros accesos)' }
    ],
    compute: v => cateterNeutropenico(v),
    format: r => formatear(r, PIE_IDSA + ' Prevención: higiene de manos, barrera estéril máxima y clorhexidina al insertar (A-I).'),
    fragment: r => r.titulo
  }
];

export default { calculators };
