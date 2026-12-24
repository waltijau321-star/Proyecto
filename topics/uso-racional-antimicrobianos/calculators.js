// topics/uso-racional-antimicrobianos/calculators.js - inicio, paso a vía oral, duración, alergia a la penicilina y gramnegativo resistente.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [2] Surviving Sepsis 2026, recomendaciones 16 a 29. [6] Harvey 2023, tabla 5 (24 criterios).
//   [4] Mo 2025, tabla por síndrome; [7] BALANCE; [15] ATS 2026. [8] Staicu 2020. [3] Tamma 2024, preguntas 1.1 a 6.1 y tabla 1.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#2e5c7a';
const C_TEMA = '#5a4a7a';

const lista = xs => xs.map(x => '&bull; ' + x.charAt(0).toUpperCase() + x.slice(1)).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });

/* ---------- ¿Empiezo ya y qué cubro? ---------- */

export function inicioAntimicrobiano(v) {
  if (!v.choque && !v.prob) return null;
  const cobertura = [
    v.mdr ? 'Riesgo de un multirresistente concreto: incluir cobertura para <strong>ese</strong> germen.' : 'Sin riesgo marcado de multirresistente: no cubrirlo.',
    v.anaer ? 'Foco con riesgo de anaerobios: cubrirlos, sin duplicar si ya usas piperacilina-tazobactam o un carbapenémico.' : 'Sin foco de riesgo para anaerobios: no hace falta cubrirlos.'
  ];
  const antes = 'Hemocultivos y cultivo del foco antes de la dosis, sin que la retrasen.';
  const foco = 'Buscar un foco que se deba drenar: idealmente resuelto en 6 horas.';
  if (v.choque) return R('choque', 'Antimicrobiano en la primera hora', C_ROJO, ['Hay choque: no se espera, aunque la infección sea solo posible.', antes, foco, ...cobertura]);
  if (v.prob === 'alta') return R('hora1', 'Antimicrobiano en la primera hora', C_ROJO, ['Sepsis probable o confirmada, sin choque.', antes, foco, ...cobertura]);
  if (v.prob === 'posible') return R('hora3', 'Investigar rápido: máximo 3 horas', C_AMBAR, ['Las 3 horas cuentan desde la primera sospecha.', 'Historia, exploración, laboratorio e imagen dirigida.', 'Si la duda persiste, iniciar. Si aparece otra causa, no.', antes, ...cobertura]);
  return R('diferir', 'Diferir y vigilar de cerca', C_VERDE, ['Probabilidad baja y sin choque.', 'Fijar la hora de la siguiente valoración.', 'Si aparece choque o la sospecha aumenta, volver a decidir.', 'La procalcitonina no se usa para decidir el inicio.']);
}

/* ---------- ¿Paso a vía oral? ---------- */

const ORAL = [
  ['mejora', 'mejoría clínica de la infección'], ['temp', 'temperatura de 36 a 38 °C durante 24 horas'], ['signos', 'signos vitales mejorando'],
  ['absorbe', 'tubo digestivo que funciona y absorbe'], ['traga', 'deglución segura o sonda enteral, sin vómito en 24 horas'], ['farmaco', 'fármaco oral adecuado y sin dudas de adherencia']
];

export function pasoViaOral(v) {
  const faltan = ORAL.filter(([k]) => !v[k]).map(([, t]) => t);
  if (faltan.length === ORAL.length && !v.especial) return null;
  if (v.especial) return R('especial', 'Plan con infectología', C_AMBAR, [
    'Es una infección que pide un plan documentado. No impide la vía oral de forma absoluta.',
    faltan.length ? 'Sin marcar: ' + faltan.join('; ') + '.' : 'Cumple el resto de los criterios: buen momento para la consulta.']);
  if (faltan.length) return R('todavia', 'Todavía no, o falta comprobar', C_NARANJA, ['Sin marcar: ' + faltan.join('; ') + '.', 'Repetir la valoración mañana.']);
  return R('si', 'Puede pasar a vía oral hoy', C_VERDE, ['Cumple los criterios.', 'Elegir según el cultivo y fijar la fecha de fin: los días intravenosos cuentan.', 'Retirar el catéter venoso si ya no se usa.',
    'Leucocitos y proteína C reactiva deben ir bajando; no hace falta que sean normales.']);
}

/* ---------- Duración por síndrome ---------- */

// [nombre, mínimo, máximo, notas]
const DUR = {
  nac: ['Neumonía comunitaria', 5, 5, ['No grave y con estabilidad clínica: la guía de 2026 admite 3 o 4 días.', 'Por S. aureus resistente a meticilina o Pseudomonas: 7 días.']],
  nav: ['Neumonía asociada a ventilador', 7, 8, ['No vale con empiema, absceso, necrosis o inmunodepresión.', 'Con no fermentadores hay más recurrencias en algunos ensayos: vigilar.']],
  epoc: ['Exacerbación de EPOC con indicación de antibiótico', 5, 5, []],
  cistN: ['Cistitis en la mujer, con nitrofurantoína', 5, 5, []],
  cistT: ['Cistitis en la mujer, con trimetoprima-sulfametoxazol', 3, 3, []],
  cistF: ['Cistitis en la mujer, con fosfomicina', 1, 1, ['Dosis única.']],
  pieQ: ['Pielonefritis, con quinolona', 5, 7, ['Levofloxacino 5 días; ciprofloxacino 7.']],
  pieT: ['Pielonefritis, con trimetoprima-sulfametoxazol', 14, 14, []],
  sonda: ['Infección urinaria asociada a sonda', 7, 14, ['Según la respuesta. Cambiar o retirar la sonda.']],
  cel: ['Celulitis no complicada', 5, 5, ['Prolongar si no mejoró en ese plazo.']],
  abd: ['Infección abdominal con foco controlado', 4, 4, ['Se cuentan desde el control del foco.']],
  bacGN: ['Bacteriemia no complicada, sin S. aureus', 7, 7, ['BALANCE: 7 días no fueron peores que 14.']],
  sau: ['Bacteriemia por S. aureus no complicada', 14, 14, ['Mínimo 14 días. Exige: sin endocarditis ni prótesis, cultivos negativos a los 2 a 4 días, sin fiebre a las 72 horas y sin focos a distancia.', 'Si falla uno: de 4 a 6 semanas.']],
  men: ['Meningitis por meningococo', 7, 7, []],
  neu: ['Meningitis por neumococo', 10, 14, []],
  lis: ['Meningitis por Listeria', 21, 21, ['Mínimo 21 días.']]
};

const dias = n => n === 1 ? '1 día' : n + ' días';

export function duracionAntibiotico(v) {
  const d = DUR[v.sindrome];
  if (!d) return null;
  const [nombre, min, max, notas] = d;
  const total = min === max ? dias(min) : `${min} a ${max} días`;
  const alerta = [v.foco && 'foco sin controlar', v.lento && 'mala respuesta', v.inmuno && 'inmunodepresión grave', v.protesis && 'material protésico o foco profundo'].filter(Boolean);
  const detalle = [nombre + '.', ...notas];
  let restan = null;
  if (num(v.dados)) {
    restan = Math.max(0, max - v.dados);
    const faltaMin = Math.max(0, min - v.dados);
    if (!alerta.length) detalle.push(restan === 0 ? 'Ya completó ese plazo: si está bien, <strong>suspender</strong>.'
      : faltaMin === restan ? (restan === 1 ? 'Falta 1 día.' : `Faltan ${restan} días.`) : faltaMin === 0 ? `Ya cumplió el mínimo. Hasta completar ${max}: ${dias(restan)} más.` : `Faltan de ${faltaMin} a ${restan} días.`);
  }
  if (alerta.length) return R('individualizar', 'La duración corta no aplica', C_ROJO, [
    'Por: ' + alerta.join('; ') + '.', 'Buscar y resolver la causa antes de alargar. Decidir con infectología.', `Referencia sin esos factores: ${total}. ${nombre}.`], { min, max, restan });
  return R('ok', `Duración: ${total}`, C_VERDE, detalle, { min, max, restan });
}

/* ---------- Etiqueta de alergia a la penicilina ---------- */

export function alergiaPenicilina(v) {
  if (v.grave) return R('prohibida', 'No volver a exponer', C_ROJO, [
    'Reacción cutánea grave o daño de órgano: ni provocación ni desensibilización.', 'Mantener la etiqueta, con el nombre de la reacción.', 'Alternativas con alergología e infectología.']);
  if (v.inmediata) return R('cutanea', v.tolero ? 'Reacción inmediata y tolerancia: aclarar el orden' : 'Prueba cutánea antes de usarla', C_NARANJA, [
    ...(v.tolero ? ['Si toleró una penicilina <strong>después</strong> de esa reacción, la etiqueta puede retirarse. Si fue antes, no cuenta.'] : []),
    'Urticaria, angioedema, broncoespasmo o hipotensión en minutos u horas: sugiere IgE.', 'Prueba cutánea negativa: valor predictivo negativo de 97 a 100 %. Después, provocación con vigilancia.',
    'Si es imprescindible y no se puede probar, o fue reciente y grave: desensibilización, que es temporal.']);
  if (v.tolero) return R('retirar', 'Retirar la etiqueta', C_VERDE, ['Toleró una penicilina después de la reacción.', 'Corregir el expediente y avisar al paciente por escrito.']);
  if (v.leve || v.desconocida) return R('provocacion', 'Candidato a provocación oral', C_AMBAR, [
    'Reacción leve de la piel, o antigua y desconocida.', 'Una dosis completa, en 1 o 2 pasos, donde se pueda tratar una anafilaxia.', 'Si la historia deja dudas de una reacción inmediata: primero prueba cutánea.', 'Si la tolera, retirar la etiqueta.']);
  if (v.intolerancia) return R('retirar', 'Retirar la etiqueta', C_VERDE, ['Náusea, dolor de cabeza o cansancio no son alergia.', 'Anotarlo como efecto adverso y explicarlo al paciente.']);
  return null;
}

/* ---------- Gramnegativo resistente ---------- */

const AVI = 'ceftazidima-avibactam 2,5 g cada 8 horas';
const VAB = 'meropenem-vaborbactam 4 g cada 8 horas';
const REL = 'imipenem-relebactam 1,25 g cada 6 horas';
const FDC = 'cefiderocol 2 g cada 8 horas';
const MER = 'meropenem 2 g cada 8 horas en 3 horas';
const CAZATM = AVI + ' <strong>junto con</strong> aztreonam 2 g cada 8 horas, al mismo tiempo';
const AZT = 'Aztreonam: un informe de 2024 señala que no está disponible en México. Confirmar con farmacia.';
const CIST_CRE = ['Si es sensible, aunque es poco probable: nitrofurantoína, trimetoprima-sulfametoxazol o quinolona.', 'Alternativas: un aminoglucósido en dosis única, fosfomicina oral (solo en E. coli) o un betalactámico nuevo activo.'];
const PIELO_CRE = 'Trimetoprima-sulfametoxazol o quinolona si es sensible.';

const GN = {
  blee: ['Enterobacteria con BLEE', {
    cistitis: ['Nitrofurantoína 100 mg cada 12 horas (macrocristales), o trimetoprima-sulfametoxazol 160 mg de trimetoprima cada 12 horas.', 'Alternativas: quinolona, fosfomicina 3 g en dosis única (solo en E. coli) o un aminoglucósido en dosis única.'],
    rinon: ['Trimetoprima-sulfametoxazol, ciprofloxacino o levofloxacino, si es sensible.', 'Si no se puede: ertapenem 1 g cada 24 horas, ' + MER + ', o imipenem.', 'Evitar cefepima. No usar nitrofurantoína ni fosfomicina oral.'],
    otro: ['Ertapenem 1 g cada 24 horas; en el crítico o con albúmina baja, ' + MER + ', o imipenem 500 mg cada 6 horas.', 'No usar piperacilina-tazobactam ni cefepima, aunque salgan sensibles.', 'Con mejoría: paso a oral si es sensible.'] }],
  ampc: ['AmpC inducible (E. cloacae, K. aerogenes, C. freundii)', {
    cistitis: ['Ceftriaxona es razonable si es sensible.', 'También un oral al que sea sensible.'],
    rinon: ['Cefepima 2 g cada 8 horas en 3 horas.', 'No usar ceftriaxona ni piperacilina-tazobactam si es invasiva.'],
    otro: ['Cefepima 2 g cada 8 horas en 3 horas.', 'No usar ceftriaxona ni piperacilina-tazobactam, aunque salgan sensibles.'] }],
  kpc: ['Enterobacteria con KPC', { cistitis: CIST_CRE, rinon: [PIELO_CRE, `O bien ${VAB}, ${AVI} o ${REL}.`], otro: [`${VAB}, ${AVI} o ${REL}.`, `Alternativa: ${FDC}.`] }],
  mbl: ['Enterobacteria con NDM, VIM o IMP', { cistitis: CIST_CRE, rinon: [PIELO_CRE, `O bien ${CAZATM}; o ${FDC}.`, AZT], otro: [`${CAZATM}.`, `O ${FDC}.`, 'Ceftazidima-avibactam sola no es activa.', AZT] }],
  oxa: ['Enterobacteria con OXA-48', { cistitis: CIST_CRE, rinon: [PIELO_CRE, `O bien ${AVI}.`], otro: [`${AVI}.`, `Alternativa: ${FDC}.`] }],
  noCP: ['Resistente a ertapenem, sin carbapenemasa', { cistitis: CIST_CRE, rinon: [PIELO_CRE, `Sensible a meropenem: ${MER}.`, `Sin ningún carbapenémico activo: ${AVI}, ${VAB} o ${REL}.`], otro: [`Sensible a meropenem: ${MER}.`, `Sin ningún carbapenémico activo: ${AVI}, ${VAB} o ${REL}.`] }],
  dtr: ['Pseudomonas de difícil tratamiento', {
    cistitis: [`Ceftolozano-tazobactam 1,5 g cada 8 horas, ${AVI}, ${REL} o ${FDC}.`, 'Alternativa: tobramicina 5 mg/kg o amikacina 15 mg/kg, dosis única.'],
    rinon: [`Ceftolozano-tazobactam 3 g cada 8 horas, ${AVI}, ${REL} o ${FDC}.`, 'Alternativa: tobramicina o amikacina una vez al día.'],
    otro: [`Ceftolozano-tazobactam 3 g cada 8 horas, ${AVI} o ${REL}.`, `Alternativa: ${FDC}. Es la preferida si produce metalobetalactamasa.`] }],
  crab: ['Acinetobacter resistente a carbapenémicos', { todos: ['Sulbactam-durlobactam 2 g cada 6 horas, junto con meropenem o imipenem.', 'Si no hay: ampicilina-sulbactam 9 g cada 8 horas en 4 horas (9 g de sulbactam al día), con otro activo: polimixina B, minociclina, tigeciclina o cefiderocol.', 'No se sugieren antibióticos nebulizados ni rifampicina.'] }],
  steno: ['Stenotrophomonas maltophilia', { todos: ['Dos de estos: cefiderocol, minociclina 200 mg cada 12 horas, trimetoprima-sulfametoxazol o levofloxacino 750 mg al día.', `O ${CAZATM}.`, AZT] }]
};

export function gramnegativoResistente(v) {
  const g = GN[v.germen];
  if (!g) return null;
  if (v.coloniza) return R('colonizacion', 'Colonización: no tratar', C_VERDE, [g[0] + '.', 'Sin signos de infección en el sitio de la muestra, el antibiótico solo suma resistencia y daño.', 'Mantener las precauciones de contacto y anotarlo en el expediente.']);
  const lineas = g[1].todos || g[1][v.sitio];
  if (!lineas) return null;
  return R(v.germen, g[0], ['blee', 'ampc'].includes(v.germen) ? C_NARANJA : C_ROJO, [...lineas,
    ...(['blee', 'ampc'].includes(v.germen) ? [] : ['Decidir con infectología.'])]);
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

export const calculators = [
  {
    key: 'inicioAntimicrobiano', title: '¿Empiezo ya y qué cubro?', accent: C_ROJO,
    subtitle: 'Tiempo de inicio y cobertura empírica',
    incompleteMsg: 'Marca el choque o elige la probabilidad de infección.',
    fields: [
      chk('choque', 'ia-cho', 'Hay choque'),
      sel('prob', 'ia-pro', 'Probabilidad de sepsis', [{ value: 'alta', label: 'Probable o confirmada' }, { value: 'posible', label: 'Posible' }, { value: 'baja', label: 'Baja probabilidad de infección' }]),
      { type: 'note', text: 'Cobertura' },
      chk('mdr', 'ia-mdr', 'Colonización o infección por multirresistente en el último año, amplio espectro prolongado o estancia larga en una unidad de alta prevalencia'),
      chk('anaer', 'ia-ana', 'Foco abdominal, pélvico profundo, necrosante, de cabeza y cuello, absceso cerebral o empiema')
    ],
    compute: v => inicioAntimicrobiano(v),
    format: r => formatear(r, 'Surviving Sepsis 2026. La elección del fármaco depende del foco y del antibiograma local.'),
    fragment: r => r.titulo
  },
  {
    key: 'pasoViaOral', title: '¿Paso a vía oral?', accent: C_VERDE,
    subtitle: 'Desde las 48 horas y luego cada día',
    incompleteMsg: 'Marca los criterios que cumple el paciente.',
    fields: [
      chk('mejora', 'vo-mej', 'Los signos de infección mejoran'),
      chk('temp', 'vo-tem', 'De 36 a 38 °C en las últimas 24 horas'),
      chk('signos', 'vo-sig', 'Presión, pulso y respiración mejoran'),
      chk('absorbe', 'vo-abs', 'El tubo digestivo funciona y absorbe'),
      chk('traga', 'vo-tra', 'Traga bien o tiene sonda, sin vómito en 24 horas'),
      chk('farmaco', 'vo-far', 'Hay un fármaco oral útil, y lo tomará'),
      { type: 'note', text: 'Infección que pide un plan especial' },
      chk('especial', 'vo-esp', 'Bacteriemia, endocarditis, meningitis, hueso, articulación, empiema, necrosis o absceso sin drenar')
    ],
    compute: v => pasoViaOral(v),
    format: r => formatear(r, 'Consenso británico de 2023. Es un acuerdo de expertos: no se ha validado como escala.'),
    fragment: r => r.titulo
  },
  {
    key: 'duracionAntibiotico', title: 'Duración por síndrome', accent: C_TEMA,
    subtitle: 'Días totales y días que faltan',
    incompleteMsg: 'Elige el síndrome. Los días ya dados son opcionales.',
    fields: [
      sel('sindrome', 'da-sin', 'Síndrome', Object.entries(DUR).map(([value, [label]]) => ({ value, label }))),
      n('dados', 'da-dad', 'Días de tratamiento activo ya dados', 'ej. 3'),
      { type: 'note', text: 'Condiciones que cambian la duración' },
      chk('foco', 'da-foc', 'Foco sin controlar'),
      chk('lento', 'da-len', 'Sin mejoría clínica'),
      chk('inmuno', 'da-inm', 'Inmunodepresión grave'),
      chk('protesis', 'da-prt', 'Material protésico o foco profundo')
    ],
    compute: v => duracionAntibiotico(v),
    format: r => formatear(r, 'Mo 2025, BALANCE 2025 y ATS 2026. En adultos, fuera del embarazo.'),
    fragment: r => r.titulo
  },
  {
    key: 'alergiaPenicilina', title: 'Etiqueta de alergia a la penicilina', accent: C_NARANJA,
    subtitle: 'Retirar, probar o respetar',
    incompleteMsg: 'Marca qué ocurrió.',
    fields: [
      chk('tolero', 'pn-tol', 'Después tomó amoxicilina u otra penicilina sin problema'),
      chk('intolerancia', 'pn-int', 'Fue náusea, dolor de cabeza o cansancio'),
      chk('leve', 'pn-lev', 'Fue un exantema leve o comezón, días después'),
      chk('desconocida', 'pn-des', 'No recuerda; fue en la infancia'),
      chk('inmediata', 'pn-inm', 'Urticaria, angioedema, broncoespasmo o hipotensión en minutos u horas'),
      chk('grave', 'pn-gra', 'Stevens-Johnson, DRESS, anemia hemolítica o daño de hígado o riñón')
    ],
    compute: v => alergiaPenicilina(v),
    format: r => formatear(r, 'Staicu 2020. Ante la duda, alergología.'),
    fragment: r => r.titulo
  },
  {
    key: 'gramnegativoResistente', title: 'Gramnegativo resistente: qué usar', accent: C_AZUL,
    subtitle: 'Tratamiento dirigido según el mecanismo y el sitio',
    incompleteMsg: 'Elige el germen y el sitio de la infección.',
    fields: [
      sel('germen', 'gr-ger', 'Germen o mecanismo', Object.entries(GN).map(([value, [label]]) => ({ value, label }))),
      sel('sitio', 'gr-sit', 'Sitio', [{ value: 'cistitis', label: 'Cistitis no complicada' }, { value: 'rinon', label: 'Pielonefritis o urinaria complicada' }, { value: 'otro', label: 'Fuera de la orina' }]),
      chk('coloniza', 'gr-col', 'Cultivo positivo sin signos de infección')
    ],
    compute: v => gramnegativoResistente(v),
    format: r => formatear(r, 'IDSA 2024. Exige sensibilidad demostrada. Dosis intravenosas con función renal y hepática normales.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
