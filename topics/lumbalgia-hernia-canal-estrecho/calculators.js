// topics/lumbalgia-hernia-canal-estrecho/calculators.js - Las dos herramientas del tema.
// Fuentes: [1] ACP 2017 (Qaseem); [2] Katz 2022, JAMA; [3] Downie 2013, BMJ; [4] Kögl 2024, Dtsch Arztebl.
//   - alarmaLumbalgia: cola de caballo ([2], [4]: cirugía en 24 a 48 h), paresia por hernia graduada con la
//     escala MRC ([4]: 3/5 o menos, cirugía en 3 días; 4/5 con limitación funcional, temprana), y las señales
//     de fractura y cáncer con la probabilidad tras la prueba que da [3]. Las cifras son de estudios
//     concretos y su prevalencia de partida; la herramienta no suma probabilidades, las enumera.
//   - lumbalgiaAcp: las tres recomendaciones del ACP 2017 por duración, más lo que la guía dice de la
//     lumbalgia radicular (evidencia insuficiente; sin corticoide sistémico) y el plazo conservador de la
//     hernia de disco de [4].

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;

export function alarmaLumbalgia(v) {
  const mrc = v.mrc || '5';
  const urgente = [];
  const fractura = [];
  const cancer = [];
  if (v.cauda) urgente.push('Posible síndrome de cola de caballo: resonancia urgente (TC si está contraindicada) y descompresión quirúrgica en 24 a 48 horas.');
  if (mrc === 'le3') urgente.push('Paresia de MRC 3/5 o menos por hernia de disco: cirugía en 3 días si es posible (recuperación completa en 97% frente a 23% si se retrasa, en la moderada).');
  else if (mrc === '4func') urgente.push('Paresia leve (MRC 4/5) con limitación funcional: cirugía temprana.');
  if (v.progresiva) urgente.push('Debilidad que progresa rápido: valoración quirúrgica temprana; los déficits que avanzan despacio no obligan a operar pronto.');

  const henschke = [v.mujer, v.edad70, v.trauma, v.corticoide].filter(Boolean).length;
  if (henschke >= 3) fractura.push('Tres o más de mujer, más de 70 años, trauma grave y corticoide prolongado: probabilidad de fractura de 90% en el estudio que evaluó la combinación.');
  if (v.contusion) fractura.push('Contusión o abrasión: probabilidad de fractura de 62%.');
  if (v.corticoide) fractura.push('Corticoide prolongado: 33%.');
  if (v.trauma) fractura.push('Trauma grave: 11%.');
  if (v.edad70) fractura.push('Edad avanzada: de 2 a 9% según el estudio.');

  if (v.cancerPrevio) cancer.push('Antecedente de cáncer: probabilidad de cáncer vertebral de 7% en atención primaria y 33% en urgencias. Es la única señal de cáncer que la eleva de forma útil.');
  if (v.menores) cancer.push('Pérdida de peso inexplicada o falta de mejoría al mes: probabilidad de cáncer por debajo de 3%.');

  let titulo, color;
  if (urgente.length) { titulo = 'No esperar: valoración quirúrgica'; color = C_ROJO; }
  else if (henschke >= 3 || v.contusion || v.corticoide || v.cancerPrevio) { titulo = 'Señal de alarma informativa: valorar estudio dirigido'; color = C_AMBAR; }
  else if (fractura.length || cancer.length || mrc === '4') { titulo = 'Señales poco informativas: decidir según la probabilidad'; color = C_AZUL; }
  else { titulo = 'Sin señales de alarma: tratar sin estudios de entrada'; color = C_VERDE; }

  const otros = [];
  if (mrc === '4') otros.push('Paresia leve (MRC 4/5) sin limitación funcional: tratamiento conservador vigilando la fuerza; la de los 3 meses predice la final.');
  return { titulo, color, urgente, fractura, cancer, otros };
}

export function lumbalgiaAcp(v) {
  const d = v.duracion;
  if (!d) return null;
  const recs = [];
  const avisos = [];
  let titulo, color;
  if (d === 'aguda' || d === 'subaguda') {
    titulo = d === 'aguda' ? 'Lumbalgia aguda (menos de 4 semanas)' : 'Lumbalgia subaguda (4 a 12 semanas)';
    color = C_VERDE;
    recs.push('Explicar el pronóstico favorable y aconsejar mantenerse activo según tolere.');
    recs.push('No farmacológico (recomendación fuerte): calor superficial (evidencia moderada), masaje, acupuntura o manipulación vertebral (evidencia baja).');
    recs.push('Si se quiere un fármaco: AINE o relajante muscular (evidencia moderada), según el riesgo de cada paciente. Valorar antes el riesgo renal, vascular y digestivo del AINE; el relajante da sedación.');
    avisos.push('Paracetamol: no fue mejor que el placebo.');
    avisos.push('Corticoide sistémico: no, ni siquiera con síntomas radiculares.');
  } else {
    titulo = 'Lumbalgia crónica (más de 12 semanas)';
    color = C_AZUL;
    recs.push('Primero no farmacológico (recomendación fuerte): ejercicio, rehabilitación multidisciplinaria, acupuntura o reducción del estrés basada en atención plena (evidencia moderada); tai chi, yoga, control motor, relajación progresiva, biorretroalimentación, láser de baja intensidad, terapia operante, cognitivo conductual o manipulación (evidencia baja).');
    if (v.sinRespuesta) {
      recs.push('Respuesta insuficiente (recomendación débil, evidencia moderada): AINE en primera línea; tramadol o duloxetina en segunda.');
      recs.push('Opioides solo si fracasó todo lo anterior, si el beneficio supera el riesgo y tras hablar de sus riesgos y beneficios reales.');
    } else {
      recs.push('Si no responde a lo no farmacológico: AINE en primera línea; tramadol o duloxetina en segunda; opioides solo al final.');
    }
    avisos.push('Tricíclicos e inhibidores selectivos de la recaptura de serotonina: no fueron eficaces.');
    avisos.push('Opioides a largo plazo: evitarlos por la adicción y la sobredosis.');
  }
  if (v.radicular) {
    avisos.push('Con síntomas radiculares, la evidencia de casi todos los tratamientos es insuficiente: el ejercicio mejora poco, los corticoides sistémicos no mejoran el dolor y el diazepam alivió menos que el placebo a la semana.');
    avisos.push('Si la causa es una hernia de disco sin déficit importante: tratamiento conservador de 6 a 12 semanas y valorar cirugía si el dolor persiste.');
  }
  return { titulo, color, recs, avisos };
}

export const calculators = [
  {
    key: 'alarmaLumbalgia', title: 'Señales de alarma y urgencia en la lumbalgia', accent: C_ROJO,
    subtitle: 'Cola de caballo, paresia, fractura y cáncer',
    incompleteMsg: 'Marca los hallazgos del paciente.',
    fields: [
      { name: 'cauda', id: 'lb-al-ca', type: 'checkbox', label: 'Retención urinaria, incontinencia fecal o anestesia en silla de montar' },
      { name: 'mrc', id: 'lb-al-mr', type: 'select', label: 'Fuerza del miotoma afectado (MRC)', options: [
        { value: '5', label: '5/5: sin paresia' },
        { value: '4', label: '4/5 sin limitación funcional' },
        { value: '4func', label: '4/5 con limitación funcional' },
        { value: 'le3', label: '3/5 o menos' }] },
      { name: 'progresiva', id: 'lb-al-pr', type: 'checkbox', label: 'Debilidad que progresa rápido' },
      { name: 'mujer', id: 'lb-al-mu', type: 'checkbox', label: 'Mujer' },
      { name: 'edad70', id: 'lb-al-ed', type: 'checkbox', label: 'Más de 70 años' },
      { name: 'trauma', id: 'lb-al-tr', type: 'checkbox', label: 'Trauma grave' },
      { name: 'corticoide', id: 'lb-al-co', type: 'checkbox', label: 'Corticoide prolongado' },
      { name: 'contusion', id: 'lb-al-cn', type: 'checkbox', label: 'Contusión o abrasión en la espalda' },
      { name: 'cancerPrevio', id: 'lb-al-cp', type: 'checkbox', label: 'Antecedente de cáncer' },
      { name: 'menores', id: 'lb-al-me', type: 'checkbox', label: 'Pérdida de peso inexplicada o sin mejoría al mes' }
    ],
    compute: v => alarmaLumbalgia(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.urgente.length) html += '<br>' + lista(r.urgente);
      if (r.otros.length) html += '<br>' + lista(r.otros);
      if (r.fractura.length) html += '<br><strong>Fractura vertebral:</strong><br>' + lista(r.fractura);
      if (r.cancer.length) html += '<br><strong>Cáncer vertebral:</strong><br>' + lista(r.cancer);
      return html + '<br><br>' + nota('Las probabilidades vienen de estudios concretos (Downie 2013), con una prevalencia de partida de 1% para la fractura y 0,5% para el cáncer en atención primaria. Hasta 80% de los pacientes tienen alguna señal de alarma: estudiar a todo el que tiene una sola llevaría a estudiar a casi todos.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'lumbalgiaAcp', title: 'Tratamiento de la lumbalgia según el ACP 2017', accent: C_AZUL,
    subtitle: 'Por duración, con o sin síntomas radiculares',
    incompleteMsg: 'Elige la duración de la lumbalgia.',
    fields: [
      { name: 'duracion', id: 'lb-ac-du', type: 'select', label: 'Duración', options: [
        { value: '', label: 'Elige' },
        { value: 'aguda', label: 'Aguda: menos de 4 semanas' },
        { value: 'subaguda', label: 'Subaguda: 4 a 12 semanas' },
        { value: 'cronica', label: 'Crónica: más de 12 semanas' }] },
      { name: 'radicular', id: 'lb-ac-ra', type: 'checkbox', label: 'Síntomas radiculares (dolor, parestesias o debilidad de la pierna)' },
      { name: 'sinRespuesta', id: 'lb-ac-sr', type: 'checkbox', label: 'Crónica sin respuesta suficiente a lo no farmacológico' }
    ],
    compute: v => lumbalgiaAcp(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      html += '<br>' + lista(r.recs);
      if (r.avisos.length) html += '<br><br><strong>No recomendado o sin evidencia:</strong><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Primero se descartan las señales de alarma. Los efectos de todos los tratamientos son pequeños o moderados y apenas difieren entre sí. La guía es de 2017 y el ACP considera retiradas sus guías a los 5 años; no trata los fármacos tópicos ni las infiltraciones epidurales.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
