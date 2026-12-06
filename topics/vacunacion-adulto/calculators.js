// topics/vacunacion-adulto/calculators.js
// 4 herramientas, todas con compute() puro (se prueban con casos en tests.js). Todas leen el
// esquema de los CDC/ACIP 2025 para adultos (bibliografía [1] del tema):
// - vac-neumococo: qué dosis falta según edad, condición y vacunas previas (notas, p. 9-10).
// - vac-tetanos-herida: dosis con toxoide tetánico en el manejo de heridas (p. 11).
// - vac-vsr: virus sincitial respiratorio por edad, riesgo, vacuna previa y embarazo (p. 10-11, 15).
// - vac-dosis-valida: si una dosis adelantada cuenta (regla de los 4 días, p. 4).
// Sin em dash en el archivo (ver [[feedback-no-em-dash]]).

/* ---------------- Neumococo ---------------- */
// riesgo: 'ninguno' | 'cronica' (alcoholismo, cardiopatía, hepatopatía o neumopatía crónica,
//   diabetes, tabaquismo) | 'inmuno' (inmunodepresión, implante coclear o fístula de LCR: las que
//   permiten el intervalo de 8 semanas y la PCV20 o PCV21 tras PCV13 y PPSV23 antes de los 50).
// previas: 'ninguna' (o desconocida) | 'pcv7' | 'pcv13' | 'ppsv23' | 'pcv13ppsv' (PPSV23 antes
//   de los 65) | 'pcv13ppsv65' (PPSV23 a los 65 o más) | 'pcv15' (sin PPSV23 todavía) |
//   'pcv15ppsv' | 'pcv2021'.
// Devuelve { decision, plan } o { invalido, motivo }. decision: 'aplicar' | 'compartida' |
// 'completa' | 'esperar' | 'no-indicada'.
export function planNeumococo(edad, riesgo, previas) {
  if (!(edad >= 19 && edad <= 120)) return { invalido: true, motivo: 'El esquema es para adultos de 19 años o más.' };
  if (previas === 'pcv13ppsv65' && edad < 65) return { invalido: true, motivo: 'Si la PPSV23 se aplicó a los 65 años o más, la edad actual no puede ser menor de 65.' };
  if (previas === 'pcv2021') return { decision: 'completa', plan: 'Ninguna dosis más: tras una PCV20 o una PCV21 a los 19 años o más no se recomienda otra vacuna de neumococo.' };
  if (previas === 'pcv15ppsv') return { decision: 'completa', plan: 'Serie completa con PCV15 y PPSV23: el esquema no indica más dosis.' };
  if (edad < 50 && riesgo === 'ninguno') return { decision: 'no-indicada', plan: 'De 19 a 49 años, el neumococo es solo para quien tiene una condición de riesgo. Se revisa al cumplir 50.' };
  const intervaloPpsv = riesgo === 'inmuno' ? 'al menos 8 semanas después (intervalo mínimo permitido por inmunodepresión, implante coclear o fístula de LCR)' : 'al menos 1 año después';
  switch (previas) {
    case 'ninguna':
    case 'pcv7':
      return { decision: 'aplicar', plan: `Una PCV20 o una PCV21, y termina; o una PCV15 seguida de una PPSV23 ${intervaloPpsv}.${previas === 'pcv7' ? ' La PCV7 sola se trata como si no hubiera vacuna previa.' : ''}` };
    case 'pcv13':
      return { decision: 'aplicar', plan: 'Una PCV20 o una PCV21 al menos 1 año después de la PCV13.' };
    case 'ppsv23':
      return { decision: 'aplicar', plan: 'Una PCV15, una PCV20 o una PCV21 al menos 1 año después de la PPSV23. Si se usa PCV15, no se añade otra PPSV23.' };
    case 'pcv15':
      return { decision: 'aplicar', plan: `Completar con una PPSV23 ${intervaloPpsv} de la PCV15. Si no hay PPSV23, la serie puede completarse con una PCV20 o una PCV21.` };
    case 'pcv13ppsv':
      if (edad < 50 && riesgo !== 'inmuno') return { decision: 'esperar', plan: 'Con PCV13 y PPSV23 y una enfermedad crónica que no es inmunodepresión, de 19 a 49 años no se recomienda otra dosis. Se revisa al cumplir 50.' };
      return { decision: 'aplicar', plan: 'Una PCV20 o una PCV21 al menos 5 años después de la última dosis de neumococo.' };
    case 'pcv13ppsv65':
      return { decision: 'compartida', plan: 'Por decisión clínica compartida, una PCV20 o una PCV21 al menos 5 años después de la última dosis de neumococo.' };
    default:
      return null;
  }
}

/* ---------------- Tétanos en la herida ---------------- */
// dosis: 'tres' (3 o más dosis con toxoide tetánico) | 'menos' | 'desc'. herida: 'limpia' (limpia
// y menor) | 'otra'. tdap: 'si' (ya recibió Tdap alguna vez) | 'no' (nunca o no se sabe).
// Devuelve { toca, producto, plan, nota }.
export function tetanosHerida(dosis, anios, herida, tdap, embarazo) {
  const notaEmb = embarazo ? ' En el embarazo toca además la Tdap de cada embarazo, de preferencia al principio de las semanas 27 a 36.' : '';
  if (dosis === 'menos' || dosis === 'desc') {
    return {
      toca: true, producto: 'Tdap',
      plan: 'Completar la serie primaria: las dosis que falten hasta 3, con Tdap de preferencia como primera; la siguiente de Td o Tdap al menos 4 semanas después y la tercera 6 a 12 meses más tarde.',
      nota: 'Con menos de 3 dosis el paciente no está protegido. El esquema de los CDC no trata la inmunoglobulina antitetánica; en el Reino Unido se reserva para el paciente no protegido con una herida de riesgo, y su indicación y su dosis se toman de la guía local.' + notaEmb
    };
  }
  if (dosis !== 'tres' || anios == null || !herida) return null;
  if (!(anios >= 0 && anios <= 100)) return { invalido: true };
  const umbral = herida === 'limpia' ? 10 : 5;
  const toca = anios > umbral;
  if (!toca) {
    return { toca: false, producto: null, umbral,
      plan: `Pasaron ${anios} años desde la última y, en una herida ${herida === 'limpia' ? 'limpia y menor' : 'que no es limpia y menor'}, se aplica solo si pasaron más de ${umbral}.`,
      nota: notaEmb.trim() };
  }
  let producto;
  if (embarazo) producto = 'Tdap';
  else if (tdap === 'si') producto = 'Td o Tdap';
  else if (tdap === 'no') producto = 'Tdap';
  else return null;
  return { toca: true, producto, umbral,
    plan: `Aplicar ${producto}: pasaron ${anios} años desde la última y, en esta herida, el umbral es más de ${umbral}.`,
    nota: embarazo ? 'En la embarazada, la vacuna con toxoide tetánico es siempre Tdap.' : (tdap === 'no' ? 'Se prefiere Tdap porque nunca recibió Tdap o no se sabe.' : '') };
}

/* ---------------- Virus sincitial respiratorio ---------------- */
// Devuelve { decision, plan } o { invalido }. decision: 'aplicar' | 'no-indicada' | 'completa'.
export function planVSR({ edad, previa, riesgo, embarazo, semanas, temporada }) {
  if (embarazo) {
    if (previa === 'si') return { decision: 'completa', plan: 'No se repite en embarazos siguientes: no hay datos que indiquen si hacen falta más dosis. El lactante recibe nirsevimab.' };
    if (semanas == null) return null;
    if (!(semanas >= 0 && semanas <= 45)) return { invalido: true };
    if (semanas >= 32 && semanas <= 36 && temporada) return { decision: 'aplicar', plan: 'Una dosis de Abrysvo (la única vacuna de VSR para el embarazo), aunque haya tenido VSR. La alternativa es nirsevimab al lactante.' };
    const porque = (semanas < 32 || semanas > 36) ? 'fuera de la ventana de 32 semanas 0 días a 36 semanas 6 días' : 'fuera de temporada';
    return { decision: 'no-indicada', plan: `No se vacuna ahora: ${porque}. Fuera de esa ventana y de la temporada, la vacuna no se recomienda en el embarazo; para proteger al lactante queda el nirsevimab.` };
  }
  if (edad == null) return null;
  if (!(edad >= 19 && edad <= 120)) return { invalido: true };
  if (previa === 'si') return { decision: 'completa', plan: 'Ninguna dosis más: la vacuna de VSR es de dosis única y no hay datos que indiquen si hacen falta más.' };
  const momento = ' Puede aplicarse en cualquier momento, pero conviene a fines del verano y principios del otoño (en EUA continental, idealmente de agosto a octubre).';
  if (edad >= 75) return { decision: 'aplicar', plan: 'Una dosis única de Arexvy, Abrysvo o mResvia.' + momento };
  if (edad >= 50) {
    if (riesgo) return { decision: 'aplicar', plan: 'Una dosis única de Arexvy, Abrysvo o mResvia por el riesgo aumentado de enfermedad grave.' + momento };
    return { decision: 'no-indicada', plan: 'De 50 a 74 años, solo con un factor de riesgo de enfermedad grave (el paciente puede autodeclararlo). A los 75, una dosis.' };
  }
  return { decision: 'no-indicada', plan: 'Fuera del embarazo, la vacuna de VSR empieza a los 50 años y solo con riesgo aumentado.' };
}

/* ---------------- Validez de una dosis ---------------- */
// minimoDias y realDias en días. Regla (p. 4): hasta 4 días antes del mínimo, válida; 5 o más,
// no cuenta y se repite, separada de la dosis inválida por el intervalo mínimo.
export function dosisValida(minimoDias, realDias) {
  if (!(minimoDias > 0) || !(realDias >= 0)) return { invalido: true };
  const adelanto = minimoDias - realDias;
  if (adelanto <= 0) return { valida: true, adelanto: 0, plan: 'Válida: se aplicó cumpliendo el intervalo mínimo.' };
  if (adelanto <= 4) return { valida: true, adelanto, plan: `Válida: se adelantó ${adelanto} día${adelanto === 1 ? '' : 's'}, dentro del margen de 4 días.` };
  return { valida: false, adelanto, plan: `No cuenta: se adelantó ${adelanto} días (5 o más). Se repite, separada de la dosis inválida por el intervalo mínimo de ${minimoDias} días.` };
}

/* ---------------- Descriptores ---------------- */
const SN = [{ value: '', label: 'Selecciona' }, { value: 'si', label: 'Sí' }, { value: 'no', label: 'No' }];

export const calculators = [
  {
    key: 'vac-neumococo', title: 'Neumococo: qué dosis falta', accent: '#8c3a34',
    subtitle: 'Esquema de los CDC/ACIP 2025 para adultos: edad, condición y vacunas previas',
    incompleteMsg: 'Indica la edad, la condición de riesgo y las vacunas de neumococo que ya recibió.',
    fields: [
      { name: 'edad', id: 'vac-nc-edad', type: 'number', label: 'Edad (años)', placeholder: 'ej. 67' },
      { name: 'riesgo', id: 'vac-nc-riesgo', type: 'select', label: 'Condición de riesgo', options: [
        { value: '', label: 'Selecciona' },
        { value: 'ninguno', label: 'Ninguna' },
        { value: 'cronica', label: 'Enfermedad crónica: cardiaca, hepática, pulmonar, diabetes, alcoholismo o tabaquismo' },
        { value: 'inmuno', label: 'Inmunodepresión, asplenia, ERC, implante coclear o fístula de LCR' }
      ] },
      { name: 'previas', id: 'vac-nc-previas', type: 'select', label: 'Vacunas de neumococo previas', options: [
        { value: '', label: 'Selecciona' },
        { value: 'ninguna', label: 'Ninguna o desconocida' },
        { value: 'pcv7', label: 'Solo PCV7' },
        { value: 'pcv13', label: 'Solo PCV13' },
        { value: 'ppsv23', label: 'Solo PPSV23' },
        { value: 'pcv13ppsv', label: 'PCV13 y PPSV23 (PPSV23 antes de los 65)' },
        { value: 'pcv13ppsv65', label: 'PCV13 y PPSV23 (PPSV23 a los 65 o más)' },
        { value: 'pcv15', label: 'PCV15, todavía sin PPSV23' },
        { value: 'pcv15ppsv', label: 'PCV15 y PPSV23' },
        { value: 'pcv2021', label: 'PCV20 o PCV21' }
      ] },
      { type: 'note', text: 'Inmunodepresión, para el neumococo: insuficiencia renal crónica, síndrome nefrótico, inmunodeficiencias, inmunosupresión iatrogénica, neoplasia generalizada, VIH, Hodgkin, leucemia, linfoma, mieloma, trasplante de órgano sólido, asplenia, drepanocitosis u otras hemoglobinopatías. Con ella, o con implante coclear o fístula de LCR, la PPSV23 puede ir a las 8 semanas de la PCV15.' }
    ],
    compute(v) {
      if (v.edad == null || !v.riesgo || !v.previas) return null;
      return planNeumococo(v.edad, v.riesgo, v.previas);
    },
    format: r => {
      if (r.invalido) return r.motivo;
      const titulo = { aplicar: 'Toca dosis', compartida: 'Decisión compartida', completa: 'Serie completa', esperar: 'Por ahora, nada', 'no-indicada': 'No indicada' }[r.decision];
      return `<strong>${titulo}.</strong> ${r.plan}`;
    },
    fragment: r => r.invalido ? 'neumococo: datos no válidos' : `neumococo: ${r.plan}`
  },
  {
    key: 'vac-tetanos-herida', title: 'Tétanos en el manejo de heridas', accent: '#3f6b52',
    subtitle: 'Esquema de los CDC/ACIP 2025: dosis previas, años desde la última y tipo de herida',
    incompleteMsg: 'Indica cuántas dosis con toxoide tetánico tiene; con 3 o más, los años desde la última, el tipo de herida y si ya recibió Tdap.',
    fields: [
      { name: 'dosis', id: 'vac-tt-dosis', type: 'select', label: 'Dosis documentadas con toxoide tetánico', options: [
        { value: '', label: 'Selecciona' }, { value: 'tres', label: '3 o más' }, { value: 'menos', label: 'Menos de 3' }, { value: 'desc', label: 'No se sabe' }
      ] },
      { name: 'anios', id: 'vac-tt-anios', type: 'number', required: false, label: 'Años desde la última dosis', placeholder: 'ej. 7', row: 'r1' },
      { name: 'herida', id: 'vac-tt-herida', type: 'select', label: 'Herida', row: 'r1', options: [
        { value: '', label: 'Selecciona' }, { value: 'limpia', label: 'Limpia y menor' }, { value: 'otra', label: 'Cualquier otra' }
      ] },
      { name: 'tdap', id: 'vac-tt-tdap', type: 'select', label: '¿Ya recibió Tdap alguna vez?', options: [
        { value: '', label: 'Selecciona' }, { value: 'si', label: 'Sí' }, { value: 'no', label: 'No, o no se sabe' }
      ] },
      { name: 'emb', id: 'vac-tt-emb', type: 'checkbox', label: 'Embarazo' },
      { type: 'note', text: 'Con 3 dosis o más: herida limpia y menor, dosis si pasaron más de 10 años; cualquier otra, si pasaron más de 5. Se prefiere Tdap si nunca recibió Tdap o no se sabe; en la embarazada, siempre Tdap.' }
    ],
    compute(v) {
      if (!v.dosis) return null;
      return tetanosHerida(v.dosis, v.anios, v.herida, v.tdap, v.emb);
    },
    format: r => {
      if (r.invalido) return 'Los años desde la última dosis van de 0 a 100.';
      return `<strong>${r.toca ? 'Toca dosis' : 'No toca dosis'}.</strong> ${r.plan}${r.nota ? ' ' + r.nota : ''}`;
    },
    fragment: r => r.invalido ? 'tétanos: datos no válidos' : (r.toca ? `tétanos en la herida: ${r.producto}` : 'tétanos en la herida: no toca dosis')
  },
  {
    key: 'vac-vsr', title: 'Virus sincitial respiratorio: ¿toca?', accent: '#2e6b7a',
    subtitle: 'Esquema de los CDC/ACIP 2025, enmendado en abril de 2026',
    incompleteMsg: 'Indica la edad y si ya recibió una vacuna de VSR; en el embarazo, las semanas completas de gestación.',
    fields: [
      { name: 'edad', id: 'vac-vsr-edad', type: 'number', required: false, label: 'Edad (años)', placeholder: 'ej. 68', row: 'r1' },
      { name: 'previa', id: 'vac-vsr-previa', type: 'select', label: '¿Ya recibió una vacuna de VSR?', row: 'r1', options: SN },
      { name: 'riesgo', id: 'vac-vsr-riesgo', type: 'checkbox', label: 'Tiene un factor de riesgo de VSR grave (lista en la ficha; puede autodeclararse)' },
      { name: 'emb', id: 'vac-vsr-emb', type: 'checkbox', label: 'Embarazo' },
      { name: 'semanas', id: 'vac-vsr-sem', type: 'number', required: false, label: 'Si hay embarazo: semanas completas de gestación', placeholder: 'ej. 33', row: 'r2' },
      { name: 'temporada', id: 'vac-vsr-temp', type: 'checkbox', label: 'Es temporada de VSR en su región (EUA continental: septiembre a enero)', row: 'r2' },
      { type: 'note', text: 'Factores de riesgo: cardiopatía crónica (no la hipertensión aislada), neumopatía crónica, enfermedad renal terminal o diálisis, diabetes con daño de órgano o con insulina o iSGLT2, enfermedad neuromuscular que altera el manejo de secreciones, cirrosis, hemoglobinopatía, IMC de 40 o más, inmunodepresión moderada o grave, residencia en asilo, fragilidad u otra condición que el médico juzgue.' }
    ],
    compute(v) {
      if (!v.previa) return null;
      return planVSR({ edad: v.edad, previa: v.previa, riesgo: v.riesgo, embarazo: v.emb, semanas: v.semanas, temporada: v.temporada });
    },
    format: r => {
      if (r.invalido) return 'Revisa los datos: la edad va de 19 a 120 años y las semanas de gestación, de 0 a 45.';
      const titulo = { aplicar: 'Toca una dosis', completa: 'Ya está vacunado', 'no-indicada': 'No indicada' }[r.decision];
      return `<strong>${titulo}.</strong> ${r.plan}`;
    },
    fragment: r => r.invalido ? 'VSR: datos no válidos' : `VSR: ${r.decision === 'aplicar' ? 'una dosis' : r.decision === 'completa' ? 'sin más dosis' : 'no indicada'}`
  },
  {
    key: 'vac-dosis-valida', title: '¿Cuenta la dosis adelantada?', accent: '#5c5c6b',
    subtitle: 'Regla de los 4 días del esquema de los CDC/ACIP 2025',
    incompleteMsg: 'Indica el intervalo mínimo y el tiempo que realmente pasó entre las dos dosis.',
    fields: [
      { name: 'minimo', id: 'vac-dv-min', type: 'number', label: 'Intervalo mínimo', placeholder: 'ej. 4', row: 'r1' },
      { name: 'unidad', id: 'vac-dv-unidad', type: 'select', label: 'Unidad del intervalo mínimo', row: 'r1', options: [
        { value: 'sem', label: 'Semanas' }, { value: 'dias', label: 'Días' }
      ] },
      { name: 'real', id: 'vac-dv-real', type: 'number', label: 'Días que realmente pasaron', placeholder: 'ej. 25' },
      { type: 'note', text: '4 semanas son 28 días. Los intervalos de 4 meses o más se cuentan por meses calendario y no entran en esta calculadora. La misma regla vale para la edad mínima.' }
    ],
    compute(v) {
      if (v.minimo == null || v.real == null) return null;
      const dias = (v.unidad === 'dias') ? v.minimo : v.minimo * 7;
      return dosisValida(dias, v.real);
    },
    format: r => {
      if (r.invalido) return 'El intervalo mínimo debe ser mayor de 0 y los días reales no pueden ser negativos.';
      return `<strong>${r.valida ? 'Cuenta' : 'No cuenta'}.</strong> ${r.plan}`;
    },
    fragment: r => r.invalido ? 'dosis: datos no válidos' : (r.valida ? 'dosis válida' : 'dosis no válida, se repite')
  }
];
