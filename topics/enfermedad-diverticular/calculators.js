// topics/enfermedad-diverticular/calculators.js - tríada clínica, estadio por tomografía, antibiótico sí o no y conducta después del episodio.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] ACG 2026: tabla 6 (quién puede ir sin antibiótico), dosis orales, colonoscopia y envío a cirugía.
//   [2] WSES 2020: tríada clínica, PCR >150 mg/L, estadios por tomografía y corte de 4 a 5 cm para drenar.
//   [3] y [4] Guía alemana 2022: clasificación CDD, corte de 3 cm, revisión a las 48 horas.
//   [5] Vías clínicas WSES 2021: dosis intravenosas y duración.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_TEMA = '#6b5a2e';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;
const cero = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });

const ORAL = 'Amoxicilina con clavulanato, 875/125 mg cada 12 horas, de 4 a 7 días.';
const ORAL_ALERGIA = 'Metronidazol, 500 mg cada 8 horas, con trimetoprima-sulfametoxazol, 160/800 mg cada 12 horas, o con ciprofloxacino, 500 mg cada 12 horas. De 4 a 7 días.';
const IV = 'Ceftriaxona, 2 g cada 24 horas, con metronidazol, 500 mg cada 8 horas.';
const IV_ALERGIA = 'Ciprofloxacino, 400 mg cada 8 a 12 horas, con metronidazol, 500 mg cada 8 horas.';
const IV_GRAVE = 'Piperacilina con tazobactam, 6/0,75 g de carga y luego 4/0,5 g cada 6 horas.';

/* ---------- Tríada clínica ---------- */

export function diverticulitisTriada(v) {
  if (!cero(v.pcr)) return null;
  const tres = !!v.localizado && !v.vomito && v.pcr > 50;
  const d = [];
  if (v.pcr > 150) d.push('PCR mayor de 150 mg/L: tomografía siempre, por el riesgo de una forma complicada.');
  if (v.reciente) d.push('Menos de 48 horas de dolor: la PCR puede no haber llegado a su máximo. Repetirla.');
  if (v.inmuno) d.push('Inmunosupresión: la regla no es fiable. Tomografía con contraste el mismo día.');
  if (v.peritonitis) return R('peritonitis', 'Peritonitis: la regla no se aplica', C_ROJO, ['Cirujano, líquidos y antibiótico ya. La tomografía, solo si está estable.', ...d]);
  if (tres) return R('probable', 'Diverticulitis muy probable', C_AMBAR, ['Cumple los tres datos: 97 % la tenía.', 'La regla no mide la gravedad: la tomografía sí, sobre todo en el primer episodio.', ...d]);
  const falta = [!v.localizado && 'el dolor no está solo en la fosa ilíaca izquierda', v.vomito && 'hay vómito', !(v.pcr > 50) && 'la PCR no pasa de 50 mg/L'].filter(Boolean);
  return R('dudosa', 'La clínica no basta', C_AZUL, ['No cumple la tríada: ' + falta.join('; ') + '.', 'No la descarta: solo 1 de cada 4 sospechosos reúne los tres datos.', 'Hacer imagen y buscar otras causas.', ...d]);
}

/* ---------- Estadio por tomografía ---------- */

export function diverticulitisTC(v) {
  if (!v.gas || !v.liquido) return null;
  if (v.absceso && !num(v.cm)) return null;
  const cm = v.absceso ? v.cm : 0;
  const distante = v.gas === 'distante';
  const iv = v.alergia ? IV_ALERGIA : IV;
  const grave = v.alergia ? IV_ALERGIA + ' Ampliar según la gravedad con infectología.' : IV_GRAVE;
  const colon = 'Colonoscopia a las 6 a 8 semanas.';
  const inm = v.inmuno ? ['Inmunosupresión: ingreso, antibiótico y cirugía avisada, aunque el estadio sea bajo.'] : [];
  if (v.liquido === 'difuso') {
    const w = distante ? '4' : '3';
    return R('w' + w, `WSES ${w}: líquido difuso ${distante ? 'con' : 'sin'} gas distante`, C_ROJO, [
      'Cirugía urgente. Reanimar y dar el antibiótico a la vez.', grave,
      'Estable: resección con anastomosis. Inestable o con varias enfermedades: Hartmann.', 'Antibiótico 4 días más si el foco quedó controlado.',
      'Hinchey III si es pus y IV si son heces: se confirma en la cirugía. Clasificación alemana: 2c.'], { wses: w });
  }
  if (v.peritonitis) return R('peritonitis', 'Abdomen rígido: manda la exploración', C_ROJO, [
    'Cirujano de inmediato, aunque la tomografía parezca menos grave: puede subestimar la peritonitis.', grave], { wses: null });
  if (distante) return R('w2B', 'WSES 2B: gas a más de 5 cm del colon', C_NARANJA, [
    'Ingreso con cirujano a la cabecera. Sin operar solo si está estable y con vigilancia estrecha.', 'Con mucho gas distante, el tratamiento conservador falla en 57 a 60 %.', iv,
    ...(cm ? ['Además hay un absceso: valorar el drenaje.'] : []), 'La clasificación de Hinchey no contempla este hallazgo.', ...inm, colon], { wses: '2B' });
  if (cm > 4) return R('w2A', 'WSES 2A: absceso mayor de 4 cm', C_NARANJA, [
    'Drenaje percutáneo más antibiótico intravenoso.' + (cm <= 5 ? ' Entre 4 y 5 cm el antibiótico solo también es aceptable, si está estable.' : ''), iv,
    'Tras un drenaje adecuado, de 3 a 5 días.', 'Si no se puede drenar: antibiótico y vigilancia estrecha.',
    (v.sitio === 'lejos' ? 'Hinchey II.' : 'Hinchey Ib.') + ' Clasificación alemana: 2b.', ...inm, colon], { wses: '2A' });
  if (cm > 0) return R('w1B', 'WSES 1B: absceso de hasta 4 cm', C_AMBAR, [
    'Ingreso y antibiótico intravenoso solo.', iv, ...(cm > 3 ? ['La guía alemana acepta drenar desde 3 cm.'] : []), 'Sin mejoría en 2 o 3 días: nueva tomografía.',
    (v.sitio === 'lejos' ? 'Hinchey II.' : 'Hinchey Ib.') + ` Clasificación alemana: ${cm > 3 ? '2b' : '2a'}.`, ...inm, colon], { wses: '1B' });
  if (v.gas === 'cerca' || v.liquido === 'poco') return R('w1A', 'WSES 1A: gas o poco líquido junto al colon', C_AMBAR, [
    'Ingreso y tratamiento sin operación, con antibiótico.', iv, 'Con gas, el tratamiento conservador falló en 8 %. Una PCR alta lo anuncia.',
    'Hinchey Ia.' + (v.gas === 'cerca' ? ' Clasificación alemana: 2a.' : ''), ...inm, colon], { wses: '1A' });
  return R('w0', 'WSES 0: no complicada', C_VERDE, [
    v.inmuno ? 'Inmunosupresión: ingreso y antibiótico de 5 a 7 días, aunque no haya complicación.' : 'En casa y sin antibiótico si cumple todos los criterios de bajo riesgo (siguiente calculadora).',
    v.flemon ? 'Hinchey Ia. Clasificación alemana: 1b. La guía ACG cuenta el flemón como complicada: antes de tratar sin antibiótico, confirmar que no hay absceso.' : 'Hinchey 0. Clasificación alemana: 1a.',
    v.flemon ? colon : 'Colonoscopia solo si hay síntomas de alarma o el tamizaje no está al día.'], { wses: '0' });
}

/* ---------- ¿Antibiótico? ---------- */

export function diverticulitisAntibiotico(v) {
  if (!v.imagen) return null;
  if (v.imagen === 'complicada') return R('complicada', 'Esta regla no se aplica', C_ROJO, ['Hay absceso, gas o líquido libre: ingreso y antibiótico intravenoso.', 'Usar la calculadora de estadio por tomografía.']);
  if (v.inestable) return R('inestable', 'Inestable: tratar como sepsis', C_ROJO, ['Reanimar, antibiótico intravenoso y cirujano.', v.alergia ? IV_ALERGIA : IV_GRAVE, 'Buscar una complicación que la imagen no mostró.']);
  const motivos = [
    v.inmuno && 'inmunosupresión', v.fragil && 'fragilidad u otra enfermedad importante', v.sirs && 'fiebre, taquicardia o leucocitosis', v.vomito && 'vómito o no tolera la vía oral',
    num(v.pcr) && v.pcr > 140 && 'PCR mayor de 140 mg/L', v.dias && 'más de 5 días de síntomas', v.segmento && 'líquido o segmento largo en la imagen',
    v.previo && 'antibiótico reciente', v.empeora && 'empeora o no mejora', v.sinapoyo && 'sin apoyo ni revisión asegurada'].filter(Boolean);
  const ingreso = v.inmuno || v.vomito || v.sinapoyo;
  const extra = v.imagen === 'no' ? ['Falta la imagen: sin ella no se puede asegurar que no esté complicada.'] : [];
  if (v.empeora) extra.push('Empeora o no mejora: nueva tomografía.');
  if (ingreso) return R('ingreso', 'Antibiótico y hospital', C_NARANJA, ['Motivo: ' + motivos.join('; ') + '.',
    v.alergia ? IV_ALERGIA : IV, 'Pasar a la vía oral cuando la tolere. ' + (v.inmuno ? 'De 5 a 7 días en total.' : 'De 4 a 7 días en total.'), ...extra], { motivos });
  if (motivos.length) return R('antibiotico', 'Conviene dar antibiótico', C_AMBAR, ['Motivo: ' + motivos.join('; ') + '.',
    v.alergia ? ORAL_ALERGIA : ORAL, 'Revisión en 48 horas. Si empeora, tomografía.', ...extra], { motivos });
  if (v.imagen === 'no') return R('sinimagen', 'Primero la imagen', C_AZUL, ['Cumple los criterios clínicos de bajo riesgo, pero falta descartar una complicación.', 'Tomografía con contraste, sobre todo si es el primer episodio.'], { motivos });
  return R('sin', 'Puede tratarse sin antibiótico', C_VERDE, ['Cumple todos los criterios de bajo riesgo.', 'En casa: paracetamol, líquidos y dieta según tolerancia.',
    'Revisión en 48 horas a 7 días. Volver antes si hay fiebre, vómito o más dolor.', 'Explicarle por qué: en cuatro ensayos el antibiótico no redujo las complicaciones ni las recurrencias.'], { motivos });
}

/* ---------- Después del episodio ---------- */

export function diverticulitisDespues(v) {
  if (!v.tipo) return null;
  const col = v.tipo === 'complicada' || v.alarma || !v.tamizaje;
  const motivo = v.tipo === 'complicada' ? 'el episodio fue complicado' : v.alarma ? 'hay síntomas de alarma' : 'el tamizaje de cáncer no está al día';
  const sem = num(v.semanas) ? v.semanas : null;
  const d = [col
    ? `Colonoscopia: sí, porque ${motivo}. ` + (sem === null ? 'Esperar de 6 a 8 semanas.' : sem < 6 ? `Lleva ${String(sem).replace('.', ',')} semanas: esperar a que cumpla de 6 a 8.` : 'Ya puede hacerse.')
    : 'Colonoscopia: no hace falta por este episodio. Seguir el calendario del tamizaje.'];
  const cir = [v.fistula && 'fístula o estenosis con síntomas', v.persistente && 'inflamación que no se resuelve', v.inmuno && 'inmunosupresión', v.calidad && 'recurrencias que dañan la calidad de vida'].filter(Boolean);
  if (cir.length) d.push('Consulta con cirugía: ' + cir.join('; ') + '. Decidir con el paciente.');
  else d.push('Cirugía electiva: sin indicación por ahora. No se decide por el número de episodios ni por la edad.' + (v.tipo === 'complicada' ? ' Tras un absceso mayor de 3 cm puede ofrecerse, si el riesgo quirúrgico es bajo.' : ''));
  if (v.persistente) d.push('Repetir la tomografía para confirmar la inflamación.');
  d.push('Dieta rica en fibra y con poca carne roja, ejercicio, peso, no fumar y evitar antiinflamatorios. Nueces y semillas, permitidas.', 'Sin mesalazina, rifaximina ni probióticos para prevenir.');
  return R((col ? 'colonoscopia' : 'sincolonoscopia') + (cir.length ? '-cirugia' : ''),
    (col ? 'Colonoscopia' : 'Sin colonoscopia') + (cir.length ? ' y consulta con cirugía' : col ? ' y prevención' : ': prevención'), cir.length ? C_NARANJA : col ? C_AMBAR : C_VERDE, d, { colonoscopia: col, cirugia: cir.length > 0 });
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', step, label, placeholder, row });
// El motor exige todo campo numérico que no diga required: false.
const op = (...a) => ({ ...n(...a), required: false });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

export const calculators = [
  {
    key: 'diverticulitisTriada', title: '¿Es diverticulitis?', accent: C_AZUL,
    subtitle: 'Tríada clínica en el dolor abdominal bajo',
    incompleteMsg: 'Escribe la proteína C reactiva en mg/L.',
    fields: [
      n('pcr', 'dt-pcr', 'Proteína C reactiva (mg/L)', 'ej. 85'),
      { type: 'note', text: 'Si el laboratorio la informa en mg/dL, multiplicar por 10.' },
      chk('localizado', 'dt-loc', 'Dolor a la palpación solo en la fosa ilíaca izquierda'),
      chk('vomito', 'dt-vom', 'Vómito'),
      chk('reciente', 'dt-rec', 'El dolor empezó hace menos de 48 horas'),
      chk('inmuno', 'dt-inm', 'Corticoides u otra inmunosupresión'),
      chk('peritonitis', 'dt-per', 'Abdomen rígido')
    ],
    compute: v => diverticulitisTriada(v),
    format: r => formatear(r, 'WSES 2020. La regla ayuda a confirmar, no a descartar.'),
    fragment: r => r.titulo
  },
  {
    key: 'diverticulitisTC', title: 'Estadio por tomografía', accent: C_ROJO,
    subtitle: 'WSES, Hinchey y clasificación alemana, con la conducta',
    incompleteMsg: 'Elige el gas y el líquido. Si hay absceso, escribe su tamaño.',
    fields: [
      sel('gas', 'dc-gas', 'Gas fuera del colon', [{ value: 'no', label: 'No hay' }, { value: 'cerca', label: 'A 5 cm o menos del colon inflamado' }, { value: 'distante', label: 'A más de 5 cm' }]),
      sel('liquido', 'dc-liq', 'Líquido libre', [{ value: 'no', label: 'No hay' }, { value: 'poco', label: 'Poco, junto al colon' }, { value: 'difuso', label: 'En todo el abdomen' }]),
      chk('absceso', 'dc-abs', 'Hay un absceso'),
      op('cm', 'dc-cm', 'Diámetro mayor (cm)', 'ej. 3,5', null, '0.1'),
      { ...sel('sitio', 'dc-sit', 'Sitio del absceso', [{ value: 'cerca', label: 'Junto al colon o en el mesocolon' }, { value: 'lejos', label: 'Pelvis, abdomen o retroperitoneo' }]), required: false },
      chk('flemon', 'dc-fle', 'Flemón: grasa vecina muy inflamada, sin colección'),
      chk('peritonitis', 'dc-per', 'Abdomen rígido en la exploración'),
      chk('inmuno', 'dc-inm', 'Corticoides u otra inmunosupresión'),
      chk('alergia', 'dc-ale', 'Alergia grave a betalactámicos')
    ],
    compute: v => diverticulitisTC(v),
    format: r => formatear(r, 'WSES 2020 y 2021. Dosis para función renal normal. El corte para drenar es de 4 a 5 cm en la WSES y de 3 cm en la guía alemana.'),
    fragment: r => r.titulo
  },
  {
    key: 'diverticulitisAntibiotico', title: 'No complicada: ¿antibiótico?', accent: C_AMBAR,
    subtitle: 'Quién puede tratarse sin antibiótico y en casa',
    incompleteMsg: 'Elige qué mostró la imagen.',
    fields: [
      sel('imagen', 'da-ima', 'Tomografía o ultrasonido', [{ value: 'simple', label: 'Sin complicación' }, { value: 'complicada', label: 'Absceso, gas o líquido libre' }, { value: 'no', label: 'No se ha hecho' }]),
      op('pcr', 'da-pcr', 'Proteína C reactiva (mg/L)', 'ej. 90'),
      chk('inestable', 'da-ine', 'Hipotensión o confusión nueva'),
      chk('inmuno', 'da-inm', 'Inmunosupresión'),
      chk('fragil', 'da-fra', 'Fragilidad u otra enfermedad importante'),
      chk('sirs', 'da-sir', 'Fiebre, taquicardia o leucocitosis'),
      chk('vomito', 'da-vom', 'Vómito o no tolera la vía oral'),
      chk('dias', 'da-dia', 'Más de 5 días de síntomas'),
      chk('segmento', 'da-seg', 'La imagen informa algo de líquido junto al colon o un segmento largo'),
      chk('previo', 'da-pre', 'Tomó antibiótico hace poco'),
      chk('empeora', 'da-emp', 'Empeora o no mejora'),
      chk('sinapoyo', 'da-apo', 'Sin apoyo en casa ni revisión asegurada'),
      chk('alergia', 'da-ale', 'Alergia grave a betalactámicos')
    ],
    compute: v => diverticulitisAntibiotico(v),
    format: r => formatear(r, 'ACG 2026, con dosis intravenosas de la WSES 2021. Función renal normal.'),
    fragment: r => r.titulo
  },
  {
    key: 'diverticulitisDespues', title: 'Después del episodio', accent: C_TEMA,
    subtitle: 'Colonoscopia, cirugía electiva y prevención',
    incompleteMsg: 'Elige cómo fue el episodio.',
    fields: [
      sel('tipo', 'dd-tip', 'El episodio fue', [{ value: 'simple', label: 'No complicado' }, { value: 'complicada', label: 'Complicado (absceso, perforación, fístula o estenosis)' }]),
      op('semanas', 'dd-sem', 'Semanas desde el episodio', 'ej. 3'),
      chk('tamizaje', 'dd-tam', 'Tamizaje de cáncer de colon al día'),
      chk('alarma', 'dd-ala', 'Pérdida de peso, anemia, sangre en heces, cambio del hábito o dolor que persiste'),
      chk('calidad', 'dd-cal', 'Las recurrencias dañan su calidad de vida'),
      chk('persistente', 'dd-per', 'Los síntomas vuelven al suspender el antibiótico'),
      chk('fistula', 'dd-fis', 'Fístula o estenosis con síntomas'),
      chk('inmuno', 'dd-inm', 'Inmunosupresión')
    ],
    compute: v => diverticulitisDespues(v),
    format: r => formatear(r, 'ACG 2026 y guía alemana 2022. La WSES acepta la colonoscopia desde las 4 a 6 semanas tras un absceso.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
