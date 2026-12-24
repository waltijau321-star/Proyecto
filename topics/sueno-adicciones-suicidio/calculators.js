// topics/sueno-adicciones-suicidio/calculators.js - alcohol (riesgo y fármaco), plan para el insomnio y nivel de riesgo de suicidio.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Alcohol: [6], cortes de la pregunta única, AUDIT y PAWSS, y tabla de fármacos.   Insomnio: [1], [2] y [3].   Suicidio: [13], [14] y [15].
// Los cuestionarios AUDIT y PAWSS no se reproducen: se pide el puntaje. PAWSS y CIWA-Ar tienen calculadora en topics/supresion-alcoholica.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });

/* ---------- Alcohol: riesgo y gravedad ---------- */

export function alcoholRiesgo(v) {
  if (v.urgente) return R('urgente', 'Abstinencia grave: urgencias ahora', C_ROJO, ['No esperar a completar cuestionarios.', 'Ver «Supresión alcohólica»: benzodiacepina, tiamina y vigilancia.']);
  if ((num(v.audit) && v.audit > 40) || (num(v.criterios) && v.criterios > 11) || (num(v.pawss) && v.pawss > 10) || (num(v.dias) && v.dias > 366))
    return R('invalido', 'Revisa los números', C_AMBAR, ['AUDIT: de 0 a 40. Criterios: de 0 a 11. PAWSS: de 0 a 10. Días: hasta 366.']);
  if (num(v.criterios) && v.criterios >= 2) {
    const g = v.criterios >= 6 ? ['grave', C_ROJO] : v.criterios >= 4 ? ['moderado', C_NARANJA] : ['leve', C_AMBAR];
    const d = [];
    const alto = v.convulsion || (num(v.pawss) && v.pawss >= 4);
    if (alto) d.push('<strong>Riesgo alto de abstinencia grave</strong>: dejar de beber en el hospital, con una benzodiacepina por pocos días.');
    else if (num(v.pawss)) d.push('PAWSS menor de 4: puede dejarlo en consulta externa, con vigilancia.');
    else d.push('Antes de pedirle que deje de beber: calcular el PAWSS. Con 4 o más, en el hospital.');
    d.push(g[0] === 'leve' ? 'Apoyo psicosocial y meta acordada. El fármaco se recomienda desde el moderado.' : 'Ofrecer naltrexona o acamprosato por 6 meses o más, y apoyo psicosocial.');
    d.push('Tiamina oral, 200 mg al día, si va a dejar de beber.', 'Preguntar por ánimo, otras sustancias y suicidio.');
    if (v.embarazo) d.push('Embarazo: decidir con un equipo con experiencia. Evitar el topiramato.');
    return R(g[0], `Trastorno por consumo de alcohol ${g[0]} (${v.criterios} de 11)`, g[1], d, { alto: !!alto });
  }
  const positivo = (num(v.dias) && v.dias >= 1) || (num(v.audit) && v.audit >= 8);
  if (!positivo && !num(v.dias) && !num(v.audit)) return null;
  if (positivo) {
    const d = num(v.criterios)
      ? ['Menos de 2 criterios: todavía no es un trastorno.', 'Intervención breve de 5 minutos: lo que encontró, por qué le importa y una meta.', 'Volver a preguntar en la siguiente cita.']
      : ['Contar los 11 criterios del último año. Con 2 o más ya es un trastorno.', 'Mientras tanto, intervención breve de 5 minutos.'];
    if (num(v.audit) && v.audit >= 16) d.unshift('AUDIT de 16 o más: consumo de alto riesgo. Es probable un trastorno.');
    if (v.embarazo) d.push('Embarazo: lo más seguro es no beber nada.');
    return R('riesgo', 'Tamizaje positivo: consumo de riesgo', C_AMBAR, d);
  }
  return R('negativo', 'Tamizaje negativo', C_VERDE, [v.embarazo ? 'Embarazo: lo más seguro es no beber nada.' : 'Reforzar y repetir la pregunta en un año.']);
}

/* ---------- Alcohol: fármaco ---------- */

export function alcoholFarmaco(v) {
  if (!['dejar', 'reducir'].includes(v.meta)) return null;
  if (v.embarazo) return R('embarazo', 'Embarazo: decidir con un especialista', C_ROJO, ['No hay seguridad bien establecida para ninguno. El topiramato está contraindicado.', 'Apoyo psicosocial desde hoy.', 'Si hay riesgo de abstinencia, en el hospital.']);
  const no = [];
  const nal = !v.opioides && !v.higado;
  const aca = !v.renal && !v.lactancia;
  if (v.opioides) no.push('Naltrexona, no: con opioides provoca abstinencia y quita el efecto del analgésico.');
  if (v.higado) no.push('Naltrexona, no: hepatitis aguda o falla hepática.');
  if (v.renal) no.push('Acamprosato, no: daño renal grave.');
  if (v.lactancia) no.push('Acamprosato, no: lactancia. Con los demás hay pocos datos: decidirlo con ella.');
  const NAL = '<strong>Naltrexona</strong>: 25 mg al día por 3 días y subir a 50 mg al día en 2 semanas.';
  const ACA = '<strong>Acamprosato</strong>: 666 mg cada 8 horas.' ;
  const pie = ['Uno a la vez, por 6 meses o más, con apoyo psicosocial.', 'No iniciar un ISRS, un antipsicótico ni una benzodiacepina para tratar el consumo.'];
  if (v.meta === 'dejar' && nal && aca) return R('ambos', 'Naltrexona o acamprosato', C_VERDE, [NAL, ACA, 'Eficacia parecida: decide lo que prefiera y pueda tomar. La naltrexona es una vez al día.', ...pie]);
  if (nal) return R('naltrexona', 'Naltrexona', C_VERDE, [NAL, ...no, ...(v.meta === 'reducir' ? ['El acamprosato es para quien busca dejarlo del todo.'] : []), ...pie]);
  if (v.meta === 'dejar' && aca) return R('acamprosato', 'Acamprosato', C_VERDE, [ACA, ...no, ...pie]);
  const seg = [];
  const topi = !v.glaucoma && !v.lactancia;
  if (topi) seg.push('<strong>Topiramato</strong>: subir despacio, hasta 100 mg cada 12 horas.');
  if (v.glaucoma) no.push('Topiramato, no: glaucoma de ángulo cerrado o cálculos renales.');
  seg.push(`<strong>Gabapentina</strong>: de 100 a 300 mg cada 8 horas, máximo 1800 mg al día${v.renal ? ', con dosis menor por el riñón' : ''}.${v.opioides ? ' Con opioides puede deprimir la respiración: solo con vigilancia.' : ''}`);
  if (v.meta === 'reducir' && aca) seg.push('Si más adelante decide dejarlo del todo, el acamprosato es primera línea.');
  return R('segunda', topi ? 'Segunda línea: topiramato o gabapentina' : 'Segunda línea: gabapentina', C_AMBAR, [...seg, ...no, ...pie]);
}

/* ---------- Plan para el insomnio ---------- */

export function insomnioPlan(v) {
  if (v.suicidio) return R('suicidio', 'Primero, el riesgo de suicidio', C_ROJO, ['Valorarlo hoy. No recetar una caja de hipnóticos.', 'El insomnio se trata, pero después.']);
  if (v.mania) return R('mania', 'Pensar en manía, no en insomnio', C_ROJO, ['Duerme poco y no está cansado: psiquiatría.', 'No usar restricción de sueño ni un antidepresivo solo.']);
  if (!num(v.meses)) return null;
  if (!v.dano && !v.apnea && !v.piernas) return R('sin', 'Sin daño durante el día: no es un trastorno', C_VERDE, ['Explicar que no todos necesitan las mismas horas.', 'No recetar un hipnótico.']);
  const d = [];
  if (v.apnea) d.push('<strong>Ronca, hace pausas o se duerme de día</strong>: estudiar apnea primero. Evitar hipnóticos mientras tanto.');
  if (v.piernas) d.push('<strong>Piernas inquietas</strong>: pedir ferritina y saturación de transferrina. Quitar difenhidramina.');
  const cuidado = v.maneja || v.bipolar || v.epilepsia;
  const cronico = v.meses >= 3;
  if (cronico) d.push('<strong>Terapia cognitivo-conductual para el insomnio</strong>, de 4 a 8 sesiones. En persona, en grupo o por internet.');
  else d.push('Buscar qué lo inició y tratarlo. Hora fija para despertar, cama solo con sueño y sin siestas.');
  if (cuidado) d.push('No usar restricción de sueño sin supervisión: ' + [v.maneja && 'conduce u opera maquinaria', v.bipolar && 'antecedente de manía', v.epilepsia && 'epilepsia mal controlada'].filter(Boolean).join(', ') + '.');
  if (v.alcohol) d.push('Alcohol u opioides: no dar benzodiacepinas ni zolpidem. Tratar el consumo.');
  if (v.hipnotico) d.push('Ya toma un hipnótico: ofrecer retirarlo poco a poco, con la terapia.');
  if (v.urgencia && !v.apnea && !v.alcohol && !v.hipnotico) d.push(v.mayor ? 'Si urge aliviar: 65 años o más, evitar benzodiacepinas y zolpidem.' : 'Si urge aliviar: un hipnótico por pocas semanas, junto con la terapia y con fecha de fin.');
  d.push('No sirven como tratamiento: trazodona, difenhidramina, melatonina, ni la higiene del sueño sola.');
  return R(cronico ? 'cronico' : 'corto', cronico ? 'Insomnio crónico: terapia primero' : 'Insomnio de menos de 3 meses', cronico ? C_AZUL : C_AMBAR, d);
}

/* ---------- Riesgo de suicidio ---------- */

export function suicidioNivel(v) {
  if (!['no', 'muerte', 'plan', 'intencion'].includes(v.ideas)) return null;
  const extra = [];
  if (v.ingesta) extra.push('<strong>Primero la parte médica</strong>: pudo tomar algo o lastimarse. Preguntarlo y buscarlo.');
  if (v.ebrio) extra.push('Está intoxicado: observarlo y valorarlo otra vez ya sobrio. No se va antes.');
  const suma = [v.previo, v.sustancias, v.medios, v.solo, v.trastorno].filter(Boolean).length;
  const alto = v.ideas === 'intencion' || v.reciente || (v.psicosis && v.ideas !== 'no');
  if (alto) return R('alto', 'Alto: no dejarlo solo, psiquiatría hoy', C_ROJO, [...extra, 'Acompañante todo el tiempo, en un lugar sin objetos peligrosos.', 'Casi siempre necesita hospitalizarse.', 'Avisar a la familia. Con peligro para la vida, la confidencialidad tiene un límite.']);
  if (v.ideas === 'no') return R('sin', v.psicosis || suma >= 2 || v.ingesta ? 'Dice que no hay ideas, pero hay factores de riesgo' : 'Sin ideas de suicidio hoy', C_VERDE, [...extra, ...(v.psicosis ? ['Psicosis o agitación: valorarla hoy por sí misma.'] : []), 'Tratar lo que tenga y volver a preguntar en la siguiente visita.', ...(suma >= 2 || v.psicosis || v.ingesta ? ['Hablar también con la familia.'] : [])]);
  const plan = 'Plan de seguridad por escrito. Línea de la Vida: 800 911 2000.';
  const casa = 'Alejar armas, plaguicidas y medicinas, con ayuda de la familia.';
  if (v.ideas === 'plan' || suma >= 2) return R('moderado', 'Moderado: decidir con psiquiatría si se queda', C_NARANJA, [...extra, v.solo ? 'No tiene quien lo acompañe: eso inclina a hospitalizar.' : 'Si se va: acompañado y con cita en días.', plan, casa]);
  return R('bajo', 'Bajo: consulta externa con plan de seguridad', C_AMBAR, [...extra, plan, casa, 'Cita en menos de 1 semana y tratar la causa.', '«Bajo» no es «ninguno»: volver a preguntar en cada visita.']);
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null) => ({ name, id, type: 'number', label, placeholder, min: 0, step: '1', required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options], required: false });

export const calculators = [
  {
    key: 'alcoholRiesgo', title: 'Alcohol: riesgo y gravedad', accent: C_NARANJA,
    subtitle: 'Del tamizaje a dónde dejar de beber',
    incompleteMsg: 'Escribe los días, el AUDIT o el número de criterios.',
    fields: [
      chk('urgente', 'alr-urg', 'Ahora tiene convulsión, confusión o alucinaciones'),
      n('dias', 'alr-dia', 'Días en el último año con 5 copas o más (mujer: 4 o más)', 'ej. 20'),
      n('audit', 'alr-aud', 'AUDIT (opcional, 0 a 40)', 'ej. 12', 'alr1'),
      n('criterios', 'alr-cri', 'Criterios (0 a 11)', 'ej. 5', 'alr1'),
      n('pawss', 'alr-paw', 'PAWSS (opcional, 0 a 10)', 'ej. 3'),
      chk('convulsion', 'alr-con', 'Convulsión o delirium previos al dejar de beber'),
      chk('embarazo', 'alr-emb', 'Embarazo')
    ],
    compute: v => alcoholRiesgo(v),
    format: r => formatear(r, 'Guía canadiense de alcohol, 2023. El PAWSS tiene calculadora en «Supresión alcohólica».'),
    fragment: r => r.titulo
  },
  {
    key: 'alcoholFarmaco', title: 'Elegir el fármaco para el alcohol', accent: C_VERDE,
    subtitle: 'Trastorno moderado o grave, adulto',
    incompleteMsg: 'Elige la meta.',
    fields: [
      sel('meta', 'alf-met', 'Meta de la persona', [{ value: 'dejar', label: 'Dejar de beber' }, { value: 'reducir', label: 'Beber menos' }]),
      chk('opioides', 'alf-opi', 'Usa opioides o está en abstinencia de ellos'),
      chk('higado', 'alf-hig', 'Hepatitis aguda, falla hepática o cirrosis descompensada'),
      chk('renal', 'alf-ren', 'Daño renal grave (menos de 30 mL/min)'),
      chk('glaucoma', 'alf-gla', 'Glaucoma de ángulo cerrado o cálculos renales'),
      chk('embarazo', 'alf-emb', 'Embarazo o lo planea'),
      chk('lactancia', 'alf-lac', 'Lactancia')
    ],
    compute: v => alcoholFarmaco(v),
    format: r => formatear(r, 'Guía canadiense de alcohol, 2023. Con cirrosis, ver también «Hepatopatía por alcohol y MASLD».'),
    fragment: r => r.titulo
  },
  {
    key: 'insomnioPlan', title: 'Plan para el insomnio', accent: C_AZUL,
    subtitle: 'Qué hacer antes de recetar una pastilla',
    incompleteMsg: 'Escribe desde hace cuántos meses.',
    fields: [
      chk('suicidio', 'inp-sui', 'Ideas de suicidio'),
      chk('mania', 'inp-man', 'Duerme poco y tiene energía de sobra'),
      n('meses', 'inp-mes', 'Meses durmiendo mal', 'ej. 6'),
      chk('dano', 'inp-dan', 'Le afecta de día: cansancio, ánimo, trabajo'),
      chk('apnea', 'inp-apn', 'Ronca, hace pausas o se queda dormido de día'),
      chk('piernas', 'inp-pie', 'Necesita mover las piernas por la noche'),
      chk('alcohol', 'inp-alc', 'Bebe o toma opioides'),
      chk('hipnotico', 'inp-hip', 'Ya toma un hipnótico'),
      chk('maneja', 'inp-man2', 'Conduce mucho u opera maquinaria'),
      chk('bipolar', 'inp-bip', 'Antecedente de manía o hipomanía'),
      chk('epilepsia', 'inp-epi', 'Epilepsia mal controlada'),
      chk('mayor', 'inp-may', '65 años o más'),
      chk('urgencia', 'inp-urg', 'Necesita alivio rápido')
    ],
    compute: v => insomnioPlan(v),
    format: r => formatear(r, 'Academia estadounidense de sueño, 2017, 2021 y 2026, y guía de retiro de hipnóticos, 2023.'),
    fragment: r => r.titulo
  },
  {
    key: 'suicidioNivel', title: 'Riesgo de suicidio: qué hacer hoy', accent: C_ROJO,
    subtitle: 'Ordena la conducta. No predice',
    incompleteMsg: 'Elige qué ideas tiene.',
    fields: [
      { type: 'note', text: 'Se llena después de hablar a solas con la persona. Ante la duda, decide el nivel más alto.' },
      sel('ideas', 'sui-ide', 'Ideas de suicidio', [{ value: 'no', label: 'No tiene' }, { value: 'muerte', label: 'Ideas, sin plan ni intención' }, { value: 'plan', label: 'Tiene un plan, sin intención' }, { value: 'intencion', label: 'Tiene intención de hacerlo' }]),
      chk('reciente', 'sui-rec', 'Intento reciente'),
      chk('psicosis', 'sui-psi', 'Psicosis, manía o agitación'),
      chk('ingesta', 'sui-ing', 'Pudo tomar algo o está lesionado'),
      chk('ebrio', 'sui-ebr', 'Está intoxicado ahora'),
      chk('previo', 'sui-pre', 'Intento en el pasado'),
      chk('trastorno', 'sui-tra', 'Depresión u otro trastorno psiquiátrico grave'),
      chk('sustancias', 'sui-sus', 'Problema con alcohol u otra sustancia'),
      chk('medios', 'sui-med', 'Tiene un medio a la mano: arma, plaguicida, medicinas'),
      chk('solo', 'sui-sol', 'Sin quien lo acompañe')
    ],
    compute: v => suicidioNivel(v),
    format: r => formatear(r, 'Adaptado de Brenner, 2020, y de la guía brasileña, 2021. No es una escala validada: el juicio clínico manda.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
