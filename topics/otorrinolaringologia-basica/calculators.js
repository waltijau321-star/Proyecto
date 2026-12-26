// topics/otorrinolaringologia-basica/calculators.js - Sinusitis, oído, diapasón, sordera súbita y gotas.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   orlSinusitis: [1] y dosis [3]. orlOido: [8] [9] [12] [15] [16] [22] [23]. orlDiapason: exploración clásica y [18]. orlSordera: [18]. orlGotas: [13] [16] [21].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));

/* ---------- Sinusitis ---------- */

export function orlSinusitis(v) {
  const d = num(v.dias);
  if (d === null || d < 0 || !v.evolucion) return null;
  if (v.alarma) return { clave: 'complicada', titulo: 'Posible complicación: urgencias', color: C_ROJO, detalle: ['Revisar agudeza visual, pupilas, movimiento del ojo, nuca y conciencia.', 'Tomografía con contraste de senos y órbitas; resonancia si se sospecha extensión al cráneo.', 'Antibiótico intravenoso, oftalmología y otorrinolaringología el mismo día.'] };
  if (!v.moco || !v.sintoma) return { clave: 'no', titulo: 'No cumple la definición de sinusitis aguda', color: C_AZUL, detalle: ['Se necesita moco purulento, más nariz tapada, dolor o presión en la cara.', 'Dolor de cara sin moco purulento: pensar en migraña, muelas o articulación de la mandíbula.', 'Agua clara con comezón: pensar en rinitis alérgica.'] };
  if (d >= 84) return { clave: 'cronica', titulo: '12 semanas o más: estudiar como crónica', color: C_AZUL, detalle: ['Confirmar la inflamación con rinoscopia, endoscopia o tomografía.', 'Lavado nasal y corticoide nasal a diario, de 8 a 12 semanas.', 'Buscar asma, pólipos y alergia. Un solo lado: descartar tumor.'] };
  if (d > 28) return { clave: 'subaguda', titulo: 'Entre 4 y 12 semanas: ya no es aguda', color: C_AZUL, detalle: ['Volver a explorar y dudar del diagnóstico.', 'Decidir si se comporta como una aguda que no resolvió o como el inicio de una crónica.', 'Considerar endoscopia nasal.'] };
  const recaida = v.evolucion === 'recaida', persiste = d >= 10 && v.evolucion !== 'mejora';
  if (!recaida && !persiste) return { clave: 'viral', titulo: 'Probable sinusitis viral: sin antibiótico', color: C_VERDE, detalle: [
    v.evolucion === 'mejora' ? 'Va mejorando: lo esperado, aunque el moco siga espeso.' : 'Menos de 10 días y sin recaída.',
    'Analgésico, lavado nasal y, si quiere, corticoide nasal. Descongestivo nasal por 3 días como máximo.',
    ...(v.evolucion === 'empeora' ? ['Empeora sin haber mejorado antes: revisar en 24 a 48 horas y buscar complicaciones.'] : []),
    ...(v.grave ? ['Fiebre mayor de 39 °C con moco purulento o dolor por 3 o 4 días seguidos: otra guía, la de la IDSA, ya lo considera bacteriano. Revisarlo hoy y decidir caso por caso.'] : []),
    'Volver si llega al día 10 sin mejorar, si recae o si hay datos de alarma.'] };
  const clav = v.riesgo || v.inmuno || v.grave;
  const farm = v.alergia === 'si'
    ? 'Alergia a penicilina: doxiciclina 100 mg cada 12 h el primer día y luego 100 mg al día. Alternativa: levofloxacino o moxifloxacino. En el embarazo se evitan las tres: elegir con infectología u obstetricia.'
    : clav ? 'Amoxicilina con clavulanato, 875 mg cada 12 h, de 5 a 10 días.' : 'Amoxicilina, 500 mg cada 8 h u 875 mg cada 12 h, de 5 a 10 días.';
  const motivo = recaida ? 'Mejoró y volvió a empeorar.' : '10 días o más sin mejorar.';
  if (v.inmuno) return { clave: 'tratar', titulo: 'Sinusitis bacteriana con defensas bajas: tratar y referir', color: C_ROJO, detalle: [motivo, 'La espera vigilada no aplica en este caso.', farm, 'Otorrinolaringología pronto. Buscar costras negras o zonas pálidas en la nariz: mucormicosis.'] };
  return { clave: v.revisar ? 'elegir' : 'antibiotico', titulo: v.revisar ? 'Sinusitis bacteriana: esperar 7 días o tratar' : 'Sinusitis bacteriana: tratar', color: C_AMBAR, detalle: [motivo,
    v.revisar ? 'Las dos opciones son válidas. Decidirlo con la persona.' : 'No se puede asegurar la revisión: mejor iniciar el antibiótico.',
    farm, 'Revisar a los 7 días. No pedir radiografía ni tomografía.'] };
}

/* ---------- Oído ---------- */

export function orlOido(v) {
  if (!v.timpano) return null;
  if (v.alarma) return { clave: 'complicada', titulo: 'Posible complicación: urgencias', color: C_ROJO, detalle: ['Mastoiditis, laberintitis, parálisis facial o extensión al cráneo.', 'Tomografía de peñasco con contraste; resonancia si hay datos neurológicos.', 'Antibiótico intravenoso y otorrinolaringología hoy.', ...(v.riesgo ? ['Con diabetes o defensas bajas, pensar también en otitis externa necrosante.'] : [])] };
  if (v.riesgo && (v.nocturno || v.granulacion || v.semanas)) return { clave: 'necrosante', titulo: 'Sospecha de otitis externa necrosante', color: C_ROJO, detalle: ['Otorrinolaringología hoy.', 'Explorar los nervios craneales: cara, voz y deglución.', 'Cultivo antes del antibiótico, biopsia si hay tejido de granulación, y tomografía de peñasco.', 'Velocidad de sedimentación, proteína C reactiva, creatinina y glucosa. Normales no la descartan.'] };
  if (v.granulacion || v.semanas) return { clave: 'reevaluar', titulo: 'No cede o tiene tejido de granulación: referir', color: C_AMBAR, detalle: ['Medir la glucosa: puede ser el primer dato de diabetes.', 'Descartar hongos, alergia a las gotas, colesteatoma y carcinoma del conducto.', 'Biopsia del tejido de granulación.'] };
  if (v.timpano === 'perforado') return { clave: 'perforado', titulo: 'Tímpano perforado con secreción', color: C_AMBAR, detalle: ['Menos de 2 semanas y tras un catarro: otitis media aguda con perforación.', 'Más tiempo: otitis media crónica. Limpiar y gotas de quinolona.', 'Escamas, mal olor o perforación en el borde: colesteatoma. Referir.', 'No usar gotas con neomicina.'] };
  if (v.timpano === 'abombado') return { clave: 'media', titulo: 'Otitis media aguda', color: C_ROJO, detalle: ['Analgésico. Si se da antibiótico: amoxicilina, con o sin clavulanato.', 'Revisar mastoides, cara, nuca y marcha.', 'Revisar en 2 o 3 días.'] };
  if (v.tirar) return { clave: 'externa', titulo: 'Otitis externa aguda', color: C_AZUL, detalle: ['Limpiar, analgésico y gotas por 7 días.', ...(v.timpano === 'nosve' ? ['No se ve el tímpano: usar solo gotas de quinolona.'] : []), ...(v.riesgo ? ['Con diabetes o defensas bajas: valorar también antibiótico oral y revisar en 48 horas.'] : []), 'Si no mejora en 2 o 3 días, volver a explorar.'] };
  if (v.timpano === 'liquido') return { clave: 'derrame', titulo: 'Líquido sin infección aguda', color: C_VERDE, detalle: ['Sin antibiótico. Tratar la rinitis o la sinusitis.', 'De un solo lado y persistente: palpar el cuello y ver la nasofaringe.', 'Revisar en 6 a 12 semanas.'] };
  if (v.timpano === 'nosve') return { clave: 'nosve', titulo: 'Falta ver el tímpano', color: C_AZUL, detalle: ['Retirar el cerumen y volver a mirar.', 'No lavar si hay perforación, cirugía o tubo; con diabetes, preferir el retiro manual.'] };
  return { clave: 'normal', titulo: 'Oído normal: buscar en otro sitio', color: C_AZUL, detalle: ['Muelas, articulación de la mandíbula, garganta y cuello.', 'Fumador, ronquera, dolor al tragar o bulto en el cuello: descartar cáncer de faringe o laringe.', 'Si oye menos: Weber y Rinne hoy. Puede ser sordera súbita.'] };
}

/* ---------- Diapasón ---------- */

export function orlDiapason(v) {
  if (!v.weber || !v.rinne) return null;
  const urg = v.subita ? ['Empezó en 72 horas o menos: audiometría urgente y otorrinolaringología. Comentar el inicio del corticoide.'] : ['Audiometría en consulta. De un solo lado o asimétrica: resonancia para descartar schwannoma.'];
  const neuro = v.neuro ? ['Con vértigo o signos neurológicos: descartar un ictus primero.'] : [];
  const col = v.subita || v.neuro ? C_ROJO : C_AMBAR;
  if (v.weber === 'sano' && v.rinne === 'aire') return { clave: 'neuro', titulo: 'Sordera neurosensorial', color: col, detalle: ['Falla la cóclea o el nervio.', ...neuro, ...urg] };
  if (v.weber === 'sano') return { clave: 'profunda', titulo: 'Sospecha de sordera neurosensorial profunda', color: col, detalle: ['Parece oír por el hueso, pero puede estar oyendo con el otro oído.', 'También puede ser mixta. La audiometría con enmascaramiento lo aclara.', ...neuro, ...urg] };
  if (v.weber === 'centro') return { clave: 'dudosa', titulo: 'El diapasón no decide', color: v.subita || v.neuro ? C_ROJO : C_AZUL, detalle: ['Audición normal o pérdida igual en los dos oídos.', ...neuro, v.subita ? 'Si empezó en 72 horas o menos: audiometría urgente de todos modos.' : 'Pedir audiometría.'] };
  return { clave: 'conductiva', titulo: v.rinne === 'hueso' ? 'Sordera de conducción' : 'Probable sordera de conducción leve', color: v.neuro ? C_ROJO : C_VERDE, detalle: ['Buscar cerumen, líquido, perforación u otitis externa.', 'Con oído de aspecto normal, pensar en otosclerosis y pedir audiometría.', ...neuro, ...(v.subita ? ['Tratar la causa y repetir la prueba. Si no recupera, audiometría pronto.'] : [])] };
}

/* ---------- Sordera súbita ---------- */

export function orlSordera(v) {
  const p = num(v.peso), d = num(v.dias);
  if (p === null || d === null || p < 30 || p > 250 || d < 0) return null;
  if (v.neuro) return { clave: 'ictus', titulo: 'Primero, descartar un ictus', color: C_ROJO, detalle: ['Vértigo, visión doble, cara débil o marcha inestable: vía de ictus.', 'La arteria cerebelosa anteroinferior riega el oído interno.'] };
  const mg = Math.min(60, Math.round(p / 5) * 5);
  const cuidado = [
    ...(v.diabetes ? ['Diabetes: vigilar la glucosa en casa y ajustar el tratamiento. El corticoide a través del tímpano evita ese efecto.'] : []),
    ...(v.riesgo ? ['Infección activa, úlcera, glaucoma o psicosis con corticoides: preferir la vía a través del tímpano.'] : [])];
  if (d > 14) return { clave: 'tarde', titulo: 'Más de 2 semanas: el beneficio es menor', color: C_AMBAR, detalle: ['Decidir con otorrinolaringología. Considerar corticoide a través del tímpano como rescate.', 'Audiometría y resonancia de conductos auditivos internos.', ...cuidado, 'Valorar rehabilitación auditiva.'] };
  return { clave: 'tratar', titulo: `Prednisolona ${mg} mg al día, en una toma`, color: C_AMBAR, mg, detalle: ['Por 10 a 14 días. En ese plazo no hace falta bajarla poco a poco.', ...(mg === 60 && p > 62 ? ['Es el tope habitual. La guía de 2026 pide individualizarlo.'] : []), ...cuidado, 'Audiometría cuanto antes y otra al terminar. Pedir resonancia.', 'Sin antivirales ni vasodilatadores.'] };
}

/* ---------- Gotas ---------- */

export function orlGotas(v) {
  if (!v.dx || !v.timpano) return null;
  if (v.alarma) return { clave: 'referir', titulo: 'Las gotas solas no bastan', color: C_ROJO, detalle: ['Dolor nocturno, tejido de granulación o parálisis facial: sospechar otitis externa necrosante o una complicación.', 'Otorrinolaringología hoy, cultivo e imagen.'] };
  const evitar = v.timpano === 'integro' ? 'La neomicina puede causar alergia de contacto. Con quinolona se evita ese problema.' : 'No usar gotas con neomicina: pueden dañar el oído interno.';
  const oral = v.riesgo ? ['Diabetes mal controlada o defensas bajas: sumar antibiótico oral que cubra Pseudomonas y revisar en 48 horas.'] : [];
  if (v.dx === 'cronica') {
    if (v.timpano === 'integro') return { clave: 'revisar', titulo: 'Revisar el diagnóstico', color: C_AZUL, detalle: ['La otitis media crónica supurativa necesita un tímpano perforado.', 'Volver a mirar tras limpiar. Puede ser otitis externa.'] };
    return { clave: 'cronica', titulo: 'Ofloxacino ótico al 0,3 %: 10 gotas cada 12 h, 14 días', color: C_VERDE, detalle: ['Limpiar y secar antes de cada aplicación.', 'Entibiar el frasco en la mano: las gotas frías provocan vértigo.', evitar, 'Escamas o perforación en el borde: descartar colesteatoma.'] };
  }
  return { clave: 'externa', titulo: 'Gotas de quinolona por 7 días', color: C_VERDE, detalle: [
    ...(v.timpano === 'perforado' ? [] : ['Ciprofloxacino al 0,3 % con dexametasona al 0,1 %: 4 gotas cada 12 h.']),
    `Ofloxacino al 0,3 %: 10 gotas una vez al día${v.timpano === 'perforado' ? '. Es el que tiene indicación aprobada con el tímpano perforado.' : '.'}`,
    'Acostarse de lado y mantener la posición. Conducto muy cerrado: colocar una mecha.', evitar, ...oral] };
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, ops) => ({ name, id, type: 'select', label, options: [['', 'Selecciona'], ...ops].map(([value, l]) => ({ value, label: l })) });
const TIMP = [['integro', 'Íntegro'], ['perforado', 'Perforado o con tubo'], ['nosve', 'No se alcanza a ver']];

export const calculators = [
  {
    key: 'orlSinusitis', title: 'Sinusitis: ¿viral o bacteriana?', accent: '#8a6a2e',
    subtitle: 'Días, evolución y antibiótico en adultos',
    incompleteMsg: 'Escribe los días y elige la evolución.',
    fields: [
      { name: 'dias', id: 'orl-s-dia', type: 'number', label: 'Días con síntomas', min: 0, step: 1 },
      sel('evolucion', 'orl-s-evo', 'Evolución', [['mejora', 'Va mejorando'], ['igual', 'Sigue igual'], ['empeora', 'Empeora desde el inicio'], ['recaida', 'Mejoró y recayó antes del día 10']]),
      chk('moco', 'orl-s-moc', 'Moco purulento'), chk('sintoma', 'orl-s-sin', 'Nariz tapada, o dolor o presión en la cara'),
      chk('alarma', 'orl-s-ala', 'Ojo hinchado, visión doble, cefalea intensa, nuca rígida o confusión'),
      chk('grave', 'orl-s-gra', 'Fiebre mayor de 39 °C con moco o dolor por 3 días o más'),
      chk('inmuno', 'orl-s-inm', 'Defensas bajas'), chk('riesgo', 'orl-s-rie', 'Antibiótico en el último mes, más de 65 años, diabetes, tabaco o enfermedad crónica'),
      chk('revisar', 'orl-s-rev', 'Puede volver a revisión si no mejora'),
      sel('alergia', 'orl-s-ale', 'Alergia a penicilina', [['no', 'No'], ['si', 'Sí']])
    ],
    compute: v => orlSinusitis(v),
    format: r => formatear(r, 'Guía de Estados Unidos de sinusitis del adulto, 2015. Dosis: ficha técnica, con función renal normal.'),
    fragment: r => r.titulo
  },
  {
    key: 'orlOido', title: 'Oído que duele o supura', accent: '#3d5a73',
    subtitle: 'Orientación con la otoscopia',
    incompleteMsg: 'Elige cómo se ve el tímpano.',
    fields: [
      sel('timpano', 'orl-o-tim', 'Tímpano', [['normal', 'Normal'], ['abombado', 'Rojo y abombado'], ['liquido', 'Líquido o burbujas, sin inflamación'], ['perforado', 'Perforado con secreción'], ['nosve', 'No se alcanza a ver']]),
      chk('tirar', 'orl-o-tir', 'Conducto hinchado, o duele al jalar la oreja'), chk('nocturno', 'orl-o-noc', 'Dolor intenso que despierta en la noche'), chk('granulacion', 'orl-o-gra', 'Tejido de granulación en el conducto'), chk('semanas', 'orl-o-sem', '2 semanas o más sin responder a las gotas'), chk('riesgo', 'orl-o-rie', 'Diabetes, 65 años o más, o defensas bajas'),
      chk('alarma', 'orl-o-ala', 'Hinchazón detrás de la oreja, cara paralizada, vértigo, nuca rígida o confusión')
    ],
    compute: v => orlOido(v),
    format: r => formatear(r, 'Orientación propia, con los criterios de otitis externa de 2021 y de otitis externa necrosante de 2024. No es una escala validada.'),
    fragment: r => r.titulo
  },
  {
    key: 'orlDiapason', title: 'Weber y Rinne', accent: '#4a3a7a',
    subtitle: 'Diapasón de 512 Hz en una sordera de un oído',
    incompleteMsg: 'Elige el resultado de las dos pruebas.',
    fields: [
      sel('weber', 'orl-w-web', 'Weber: se oye más en', [['sordo', 'El oído que oye menos'], ['sano', 'El oído sano'], ['centro', 'El centro']]),
      sel('rinne', 'orl-w-rin', 'Rinne en el oído que oye menos', [['aire', 'Oye más por el aire'], ['hueso', 'Oye más por el hueso']]),
      chk('subita', 'orl-w-sub', 'Empezó en 72 horas o menos'), chk('neuro', 'orl-w-neu', 'Vértigo o signos neurológicos')
    ],
    compute: v => orlDiapason(v),
    format: r => formatear(r, 'El diapasón orienta. No sustituye a la audiometría.'),
    fragment: r => r.titulo
  },
  {
    key: 'orlSordera', title: 'Prednisolona en la sordera súbita', accent: '#5a3a6b',
    subtitle: 'Dosis por peso en adultos',
    incompleteMsg: 'Escribe el peso (30 a 250 kg) y los días desde el inicio.',
    fields: [
      { name: 'peso', id: 'orl-p-pes', type: 'number', label: 'Peso (kg)', min: 30, max: 250, step: 1 },
      { name: 'dias', id: 'orl-p-dia', type: 'number', label: 'Días desde el inicio', min: 0, step: 1 },
      chk('diabetes', 'orl-p-dia2', 'Diabetes'), chk('riesgo', 'orl-p-rie', 'Infección activa, úlcera, glaucoma o psicosis con corticoides'), chk('neuro', 'orl-p-neu', 'Vértigo intenso o signos neurológicos')
    ],
    compute: v => orlSordera(v),
    format: r => formatear(r, 'Guía brasileña de sordera súbita, 2026. Se redondea a 5 mg. La sordera debe ser neurosensorial.'),
    fragment: r => r.titulo
  },
  {
    key: 'orlGotas', title: 'Gotas para el oído', accent: '#3f6b52',
    subtitle: 'Cuáles, cuántas y cuándo no bastan',
    incompleteMsg: 'Elige el diagnóstico y el estado del tímpano.',
    fields: [
      sel('dx', 'orl-g-dx', 'Diagnóstico', [['externa', 'Otitis externa aguda'], ['cronica', 'Otitis media crónica que supura']]),
      sel('timpano', 'orl-g-tim', 'Tímpano', TIMP),
      chk('riesgo', 'orl-g-rie', 'Diabetes mal controlada o defensas bajas'), chk('alarma', 'orl-g-ala', 'Dolor nocturno intenso, tejido de granulación o cara paralizada')
    ],
    compute: v => orlGotas(v),
    format: r => formatear(r, 'Dosis de adulto según la ficha técnica de cada producto.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
