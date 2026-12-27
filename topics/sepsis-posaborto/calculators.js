// Calculadoras del tema "Sepsis posaborto".
//
// Las cinco siguen el contrato de engine/calculators.js: compute(v) es pura y devuelve null
// cuando faltan datos, format(r) pinta el resultado y fragment(r) da la línea para la nota
// combinada del tema.
//
// Lo que NO está aquí a propósito: SOFA, SOFA-2 y el aclaramiento de lactato, que viven en
// `sepsis` y sirven igual en la paciente obstétrica. Aquí solo lo que cambia en el embarazo o
// lo que es propio del aborto séptico.

const C_VERDE = '#2f6b5a';
const C_AMBAR = '#c08a1e';
const C_ROJO = '#8c2e3a';
const C_AZUL = '#4a6fa5';
const C_ACC = '#8c3a3f';

const lista = items => '<ul style="margin:8px 0 0;padding-left:18px;line-height:1.55;">' + items.map(i => `<li>${i}</li>`).join('') + '</ul>';
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const dec = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

/* ---------- 1. qSOFA en la paciente obstétrica ---------- */

const PERIODOS = {
  primer: { label: 'Embarazo, primer trimestre', aviso: 'En el primer trimestre la presión ya baja por vasodilatación: una sistólica de 100 mmHg puede ser su basal.' },
  tardio: { label: 'Embarazo, segundo o tercer trimestre', aviso: 'Es el periodo de máximo solapamiento: salvo la temperatura, todos los componentes del SIRS coinciden con la fisiología normal, y el qSOFA comparte el problema en dos de sus tres criterios.' },
  parto: { label: 'Trabajo de parto', aviso: 'El esfuerzo materno altera frecuencia, presión y respiración. Ningún valor aislado vale aquí: solo la tendencia.' },
  pos: { label: 'Posparto o posaborto, hasta el día 42', aviso: 'La ventana de la definición de la OMS llega al día 42. Aquí los valores se parecen más a los del adulto no gestante, así que un criterio positivo pesa más.' }
};

export function qsofaObstetrico(v) {
  const fr = num(v.fr) && v.fr > 0 ? v.fr : null;
  const pas = num(v.pas) && v.pas > 0 ? v.pas : null;
  if (fr === null && pas === null && !v.mental) return null;
  if (fr === null || pas === null || !v.mental) {
    return R('incompleto', 'Faltan datos para contar el qSOFA', C_AZUL, [
      'Hacen falta los tres: frecuencia respiratoria, presión sistólica y estado mental.',
      'La <strong>frecuencia respiratoria</strong> es la que más se omite y la que más temprano se altera. En GLOSS solo el 63,9 % de las mujeres con infección tenía los cinco signos vitales registrados.'
    ]);
  }

  const crit = [];
  const cumple = { fr: fr >= 22, pas: pas <= 100, mental: v.mental === 'alterado' };
  crit.push(`Frecuencia respiratoria ${fr}/min: ${cumple.fr ? '<strong>criterio presente</strong> (22 o más)' : 'no cumple (menos de 22)'}`);
  crit.push(`Sistólica ${pas} mmHg: ${cumple.pas ? '<strong>criterio presente</strong> (100 o menos)' : 'no cumple (más de 100)'}`);
  crit.push(`Estado mental: ${cumple.mental ? '<strong>criterio presente</strong> (Glasgow menor de 15)' : 'no cumple (alerta y orientada)'}`);

  const puntos = (cumple.fr ? 1 : 0) + (cumple.pas ? 1 : 0) + (cumple.mental ? 1 : 0);
  const periodo = PERIODOS[v.periodo] || null;
  const detalle = [`<strong>qSOFA: ${puntos} de 3</strong>`, ...crit];
  if (periodo) detalle.push(periodo.aviso);
  if (v.afebril) detalle.push('<strong>Afebril no descarta nada.</strong> En la revisión de la SMFM, la mayoría de las mujeres que murieron de sepsis estaba afebril, lo que retrasó el reconocimiento.');

  if (puntos >= 2) {
    return R('alto', `qSOFA ${puntos}: riesgo alto, active el paquete de la primera hora`, C_ROJO, [
      ...detalle,
      'Dos o más criterios se asocian con una mortalidad cercana al <strong>24 %</strong>.',
      'Siguiente paso: lactato, hemocultivos y antibiótico de amplio espectro dentro de los 60 minutos, y búsqueda del foco con ultrasonido.',
      'Avise a terapia intensiva y a ginecología ahora, no cuando empeore.'
    ], { puntos });
  }
  if (puntos === 1) {
    return R('intermedio', `qSOFA ${puntos}: no descarta sepsis, vuelva a medir`, C_AMBAR, [
      ...detalle,
      'Un solo criterio no cierra nada en la paciente obstétrica: los expertos de la consulta de la OMS advirtieron que a veces hay <strong>uno solo de los hallazgos, o ninguno</strong>, pese a una infección grave.',
      'Pida lactato, aplique la tabla de alerta obstétrica y repita los signos vitales en una hora.'
    ], { puntos });
  }
  return R('bajo', 'qSOFA 0: sin criterios, pero el tamizaje no termina aquí', C_VERDE, [
    ...detalle,
    'El qSOFA negativo no excluye la sepsis. Si hay infección uterina, siguen indicados el lactato y el ultrasonido.',
    'Lo que vigila la trayectoria es la tendencia de los signos vitales, no un valor aislado.'
  ], { puntos });
}

/* ---------- 2. MEOWS, tabla de alerta obstétrica ---------- */

// Umbrales de la tabla del RCOG recogida por Ali y Lamont 2019. Cada parámetro devuelve
// 'rojo', 'amarillo' o 'normal'; la tabla no suma puntos, dispara por zona.
function zonaTemp(t) {
  if (t < 35 || t > 38) return 'rojo';
  if (t >= 35 && t < 36) return 'amarillo';
  return 'normal';
}
function zonaPas(p) {
  if (p < 90 || p > 160) return 'rojo';
  if ((p >= 150 && p <= 160) || (p >= 90 && p <= 100)) return 'amarillo';
  return 'normal';
}
function zonaPad(p) {
  if (p > 100) return 'rojo';
  if (p >= 90 && p <= 100) return 'amarillo';
  return 'normal';
}
function zonaFc(f) {
  if (f < 40 || f > 120) return 'rojo';
  if ((f >= 100 && f <= 120) || (f >= 40 && f <= 50)) return 'amarillo';
  return 'normal';
}
function zonaFr(f) {
  if (f < 10 || f > 30) return 'rojo';
  if (f >= 21 && f <= 30) return 'amarillo';
  return 'normal';
}
function zonaSat(s) {
  if (s < 95) return 'rojo';
  return 'normal';
}

const NEURO = {
  alerta: { label: 'Alerta', zona: 'normal' },
  voz: { label: 'Responde a la voz, no alerta', zona: 'amarillo' },
  dolor: { label: 'Responde solo al dolor', zona: 'rojo' },
  nada: { label: 'No responde', zona: 'rojo' }
};
const DOLOR = {
  bajo: { label: '0 a 1 de 10', zona: 'normal' },
  medio: { label: '2 a 3 de 10', zona: 'amarillo' },
  alto: { label: 'Más de 3 de 10', zona: 'amarillo' }
};

export function meows(v) {
  const filas = [];
  const push = (etiqueta, valor, zona, unidad) => filas.push({ etiqueta, valor, zona, unidad });

  if (num(v.temp) && v.temp > 0) push('Temperatura', dec(v.temp), zonaTemp(v.temp), ' °C');
  if (num(v.pas) && v.pas > 0) push('Sistólica', v.pas, zonaPas(v.pas), ' mmHg');
  if (num(v.pad) && v.pad > 0) push('Diastólica', v.pad, zonaPad(v.pad), ' mmHg');
  if (num(v.fc) && v.fc > 0) push('Frecuencia cardiaca', v.fc, zonaFc(v.fc), '/min');
  if (num(v.fr) && v.fr > 0) push('Frecuencia respiratoria', v.fr, zonaFr(v.fr), '/min');
  if (num(v.sat) && v.sat > 0) push('Saturación', v.sat, zonaSat(v.sat), ' %');
  if (v.neuro && NEURO[v.neuro]) push('Respuesta neurológica', NEURO[v.neuro].label, NEURO[v.neuro].zona, '');
  if (v.dolor && DOLOR[v.dolor]) push('Dolor', DOLOR[v.dolor].label, DOLOR[v.dolor].zona, '');

  if (!filas.length) return null;

  const rojos = filas.filter(f => f.zona === 'rojo');
  const amarillos = filas.filter(f => f.zona === 'amarillo');
  const pinta = f => {
    const color = f.zona === 'rojo' ? C_ROJO : f.zona === 'amarillo' ? C_AMBAR : C_VERDE;
    const etiq = f.zona === 'rojo' ? 'ROJO' : f.zona === 'amarillo' ? 'amarillo' : 'normal';
    return `${f.etiqueta}: ${f.valor}${f.unidad} · <strong style="color:${color};">${etiq}</strong>`;
  };
  const detalle = filas.map(pinta);

  const faltan = 6 - filas.filter(f => f.unidad !== '').length;
  if (faltan > 0) detalle.push(`<strong>Faltan ${faltan} de los signos vitales.</strong> La tabla se aplica completa: la frecuencia respiratoria es la que más se omite y la que más temprano se altera.`);

  if (rojos.length >= 1) {
    return R('rojo', `${rojos.length} disparador${rojos.length > 1 ? 'es' : ''} rojo${rojos.length > 1 ? 's' : ''}: escale ahora`, C_ROJO, [
      ...detalle,
      '<strong>Un disparador rojo obliga a llamar al obstetra y al anestesiólogo de mayor jerarquía</strong>, aunque los demás parámetros estén normales y la paciente "se vea bien".',
      'Añada lactato y, si hay infección sospechada, active el paquete de la primera hora.'
    ], { rojos: rojos.length, amarillos: amarillos.length });
  }
  if (amarillos.length >= 2) {
    return R('amarillo2', `${amarillos.length} disparadores amarillos: escale ahora`, C_ROJO, [
      ...detalle,
      '<strong>Dos amarillos equivalen a un rojo</strong> en esta tabla: llame al obstetra y al anestesiólogo de mayor jerarquía.',
      'Pida lactato y repita los signos vitales en una hora para ver la tendencia.'
    ], { rojos: 0, amarillos: amarillos.length });
  }
  if (amarillos.length === 1) {
    return R('amarillo1', 'Un disparador amarillo: repita y vigile la tendencia', C_AMBAR, [
      ...detalle,
      'Un amarillo solo no dispara la escalada, pero sí obliga a repetir la medición y a documentar la tendencia.',
      'Si hay infección sospechada, el lactato se pide igual.'
    ], { rojos: 0, amarillos: 1 });
  }
  return R('normal', 'Sin disparadores: siga vigilando', C_VERDE, [
    ...detalle,
    'La tabla tiene sensibilidad del 89 % y especificidad del 79 % para morbilidad materna, pero el valor predictivo positivo de estas escalas para sepsis ronda el <strong>7 %</strong>.',
    'Sirve para no pasar de largo, no para confirmar ni para tranquilizar: la identificación sigue siendo individual.'
  ], { rojos: 0, amarillos: 0 });
}

/* ---------- 3. Paquete de la primera hora ---------- */

export function paqueteHora(v) {
  const peso = num(v.peso) && v.peso > 0 ? v.peso : null;
  const pas = num(v.pas) && v.pas > 0 ? v.pas : null;
  const lactato = num(v.lactato) && v.lactato > 0 ? v.lactato : null;
  if (peso === null && pas === null && lactato === null) return null;

  const pendientes = [];
  const hechos = [];
  const alertas = [];

  (v.lactatoTomado ? hechos : pendientes).push('<strong>Lactato sérico</strong>');
  (v.cultivos ? hechos : pendientes).push('<strong>Hemocultivos</strong>, dos sets, antes del antibiótico y sin retrasarlo');
  (v.antibiotico ? hechos : pendientes).push('<strong>Antibiótico de amplio espectro intravenoso</strong>');

  const hipotension = pas !== null && pas < 90;
  const lactatoAlto = lactato !== null && lactato >= 4;
  const indicaBolo = hipotension || lactatoAlto;
  let bolo = null;
  if (peso !== null) {
    bolo = Math.round(peso * 30);
    if (indicaBolo) {
      const motivo = hipotension && lactatoAlto ? 'hipotensión y lactato de 4 mmol/L o más' : hipotension ? 'hipotensión (sistólica menor de 90 mmHg)' : 'lactato de 4 mmol/L o más';
      (v.volumen ? hechos : pendientes).push(`<strong>Cristaloide balanceado ${bolo} mL</strong> (30 mL/kg para ${dec(peso)} kg), indicado por ${motivo}`);
    }
  } else if (indicaBolo) {
    pendientes.push('<strong>Cristaloide a 30 mL/kg</strong>: hace falta el peso para calcular el volumen');
  }

  if (v.vasopresor) hechos.push('<strong>Vasopresor</strong> para una presión arterial media de 65 mmHg');
  else if (hipotension) pendientes.push('<strong>Vasopresor</strong> si la presión no responde al volumen: noradrenalina, que puede iniciarse por vía periférica mientras se consigue la central');

  if (lactato !== null && lactato >= 2) {
    alertas.push(v.vasopresor
      ? `Lactato de ${dec(lactato)} mmol/L <strong>con vasopresor</strong>: cumple la definición de <strong>choque séptico</strong>. La necesidad de vasopresor se asoció con una razón de momios de 26,4 de morir.`
      : `Lactato de ${dec(lactato)} mmol/L: cada 1 mmol/L multiplica por <strong>2,34</strong> el riesgo de necesitar terapia intensiva en la paciente obstétrica.`);
  }
  alertas.push('En la gestante: <strong>decúbito lateral izquierdo</strong> para evitar la compresión de la cava, oxígeno y diuresis horaria con meta de 0,5 mL/kg/h.');
  alertas.push('Y lo que no está en el paquete pero decide el desenlace en el aborto séptico: <strong>la evacuación uterina</strong>. Los antibióticos no esterilizan tejido desvitalizado.');

  const detalle = [];
  if (pendientes.length) detalle.push(`<strong>Pendiente (${pendientes.length}):</strong>`, ...pendientes.map(p => `&nbsp;&nbsp;${p}`));
  if (hechos.length) detalle.push(`<strong>Hecho (${hechos.length}):</strong>`, ...hechos.map(h => `&nbsp;&nbsp;${h}`));
  detalle.push(...alertas);

  if (pendientes.length === 0) {
    return R('completo', 'Paquete completo: ahora el foco', C_VERDE, detalle, { pendientes: 0, bolo });
  }
  const urgente = pendientes.some(p => p.includes('Antibiótico'));
  return R(urgente ? 'urgente' : 'parcial', urgente ? `Falta el antibiótico: cada hora resta 7,6 % de supervivencia` : `Faltan ${pendientes.length} pasos del paquete`, urgente ? C_ROJO : C_AMBAR, detalle, { pendientes: pendientes.length, bolo });
}

/* ---------- 4. Antibiótico empírico del aborto séptico ---------- */

const ALERGIA = {
  ninguna: 'Sin alergia a penicilina',
  leve: 'Exantema tardío sin datos de anafilaxia',
  grave: 'Anafilaxia, angioedema o reacción grave documentada'
};

export function antibioticoSeptico(v) {
  const peso = num(v.peso) && v.peso > 0 ? v.peso : null;
  if (peso === null && !v.alergia) return null;
  if (peso === null) {
    return R('incompleto', 'Falta el peso para calcular la gentamicina', C_AZUL, [
      'La gentamicina se dosifica por peso (5 mg/kg/día) y es el único componente del esquema que lo necesita.',
      'La ampicilina y la clindamicina van a dosis fija.'
    ]);
  }

  const genta = Math.round(peso * 5);
  const detalle = [];
  const alergia = v.alergia || 'ninguna';

  if (alergia === 'grave') {
    detalle.push('<strong>Sin betalactámico:</strong> con anafilaxia documentada se sustituye la ampicilina.');
    detalle.push(`<strong>Clindamicina 900 mg IV cada 8 horas</strong> (cubre grampositivos y anaerobios, e inhibe la producción de exotoxinas)`);
    detalle.push(`<strong>Gentamicina ${genta} mg IV cada 24 horas</strong> (5 mg/kg/día para ${dec(peso)} kg)`);
    detalle.push('La cobertura de enterococo queda abierta: valore vancomicina con infectología según el caso y el mapa local.');
  } else {
    if (alergia === 'leve') detalle.push('<strong>Exantema tardío sin anafilaxia:</strong> el betalactámico puede usarse, pero conviene consultarlo y vigilar la primera dosis.');
    detalle.push('<strong>Ampicilina 2 g IV cada 4 horas</strong>');
    detalle.push(`<strong>Gentamicina ${genta} mg IV cada 24 horas</strong> (5 mg/kg/día para ${dec(peso)} kg)`);
    detalle.push(v.toxina
      ? '<strong>Clindamicina 900 mg IV cada 8 horas</strong>, obligada aquí: inhibe la producción de exotoxinas'
      : '<strong>Clindamicina 900 mg IV cada 8 horas</strong>, o metronidazol 500 mg IV cada 8 horas como alternativa');
  }

  if (v.toxina) {
    detalle.push('<strong>Sospecha de toxina:</strong> la clindamicina no se sustituye por metronidazol, porque es la que inhibe la producción de exotoxinas del estreptococo del grupo A y del clostridio.');
    detalle.push('<strong>Inmunoglobulina intravenosa</strong> para neutralizar exotoxinas: recomendada por el RCOG en el choque tóxico.');
  }
  if (v.resistencia) {
    detalle.push('<strong>Resistencia conocida o infección nosocomial:</strong> escale a piperacilina-tazobactam o a un carbapenémico, manteniendo la cobertura anaerobia, y llame a infectología.');
  }
  if (v.renal === 'alterada') {
    detalle.push('<strong>Función renal alterada:</strong> la gentamicina exige ajuste y vigilancia de concentraciones. La lesión renal aguda aparece en el 73 % de los abortos sépticos que llegan a terapia intensiva, así que la nefrotoxicidad del aminoglucósido pesa; valore sustituirlo con infectología.');
  }

  detalle.push('<strong>Antes de la primera dosis:</strong> hemocultivos. <strong>Antes de la evacuación uterina:</strong> el antibiótico ya puesto, porque el legrado genera bacteriemia.');
  detalle.push('<strong>Cuándo se suspenden:</strong> al quedar la paciente afebril y asintomática. No hace falta arrastrar una tanda oral de 10 días.');
  detalle.push('<strong>Si no mejora en 48 horas,</strong> el problema casi nunca es el antibiótico: es el foco. Vuelva a buscar restos, perforación o absceso.');

  const titulo = alergia === 'grave' ? 'Esquema sin betalactámico' : v.toxina ? 'Esquema triple con clindamicina obligada' : 'Esquema triple de amplio espectro';
  return R('esquema', titulo, C_ACC, detalle, { genta, alergia: ALERGIA[alergia] });
}

/* ---------- 5. Urgencia del control del foco ---------- */

const RESPUESTA = {
  mejora: 'Mejora clara: menos fiebre, lactato que aclara, vasopresor a la baja',
  igual: 'Sin cambio tras 48 horas de antibiótico adecuado',
  peor: 'Empeora: fiebre que persiste, lactato que sube o más vasopresor'
};

export function controlFoco(v) {
  if (!v.restos && !v.respuesta && !v.gas && !v.aire) return null;

  const detalle = [];
  const horas = num(v.horas) && v.horas > 0 ? v.horas : null;

  // Lo que manda primero: perforación y gas. Ninguna de las dos se resuelve aspirando.
  if (v.aire) {
    detalle.push('<strong>Aire libre en el abdomen:</strong> perforación de víscera. La indicación es <strong>laparotomía exploradora</strong>, no aspiración.');
  }
  if (v.gas) {
    detalle.push('<strong>Gas en el miometrio:</strong> sugiere con fuerza infección clostridial. Suele exigir <strong>histerectomía</strong> para retirar el nido de tejido infectado, y la clindamicina no se retira del esquema.');
  }
  if (v.aire || v.gas) {
    detalle.push('Avise a quirófano, anestesiología y banco de sangre. El plazo se mide en horas: intervenir pronto puede salvar la vida y demorar puede ser fatal.');
    if (horas !== null) detalle.push(`Llevan <strong>${dec(horas)} horas</strong> desde el deterioro. En un caso publicado, un retraso de 19 horas se calificó como la oportunidad perdida de salvar a la paciente.`);
    return R('cirugia', 'Cirugía mayor ahora, no aspiración', C_ROJO, detalle, { via: 'laparotomia' });
  }

  if (v.restos === 'si') {
    detalle.push('<strong>Hay restos en la cavidad: la evacuación es el pilar del tratamiento.</strong> La razón de muertes por caso en el aborto incompleto es más de 50 veces la de quien recibió una evacuación adecuada.');
    detalle.push('<strong>Vía preferida:</strong> aspiración por succión con anestesia. La aspiración manual endouterina puede hacerse en la cama si la paciente está estable, lo que la vuelve especialmente útil donde escasean los recursos.');
    detalle.push('<strong>Evite el legrado cortante</strong> si hay alternativa: aumenta el riesgo de bacteriemia.');
    detalle.push('<strong>Antibiótico intravenoso puesto antes del procedimiento</strong>, porque la evacuación provoca bacteriemia.');
    detalle.push('Todo lo evacuado va a cultivo aerobio y anaerobio y a estudio histopatológico.');
    if (v.inestable) {
      detalle.push('<strong>La inestabilidad hemodinámica no es motivo para posponerla:</strong> cuando el útero es el foco, la evacuación forma parte de la reanimación, no de lo que viene después.');
      if (horas !== null) detalle.push(`Llevan <strong>${dec(horas)} horas</strong> desde el deterioro.`);
      return R('ahora', 'Evacuación uterina ahora, en paralelo con la reanimación', C_ROJO, detalle, { via: 'aspiracion' });
    }
    if (horas !== null && horas >= 6) detalle.push(`Llevan <strong>${dec(horas)} horas</strong> desde el deterioro: el plazo se mide en horas, no en días.`);
    return R('pronto', 'Evacuación uterina bajo cobertura antibiótica', C_ACC, detalle, { via: 'aspiracion' });
  }

  if (v.restos === 'no_eval') {
    return R('imagen', 'Primero conteste la pregunta que gobierna el tratamiento', C_AZUL, [
      '<strong>¿Hay restos en el útero?</strong> El ultrasonido pélvico la contesta, y la exploración con espejo y pinza de anillos también: restos visibles en el orificio bastan para indicar la evacuación sin esperar imagen.',
      'Pida además radiografía simple de abdomen, que es barata y rápida para dos cosas: aire libre subdiafragmático y gas en el miometrio.',
      'Nada de esto retrasa el antibiótico.'
    ], { via: 'estudio' });
  }

  // Útero vacío: el foco está en otro sitio o es tromboflebitis.
  if (v.respuesta === 'mejora') {
    return R('vacio-mejora', 'Útero vacío y la paciente mejora: siga el tratamiento', C_VERDE, [
      'No hay indicación quirúrgica.',
      'Suspenda los antibióticos cuando quede afebril y asintomática: no hace falta completar 10 días por vía oral.',
      'Antes del alta: método anticonceptivo iniciado, anti-D si corresponde, esquema antitetánico al día, señales de alarma y cita con fecha.'
    ], { via: 'medico' });
  }
  if (v.respuesta === 'igual' || v.respuesta === 'peor') {
    return R('buscar-foco', 'Útero vacío y no mejora: el foco está en otro sitio', C_AMBAR, [
      `<strong>${RESPUESTA[v.respuesta]}.</strong> El problema casi nunca es el antibiótico.`,
      '<strong>Busque en este orden:</strong> restos que el ultrasonido no vio, absceso pélvico o tuboovárico drenable, perforación, pielonefritis (que es la infección grave más frecuente del embarazo), infección de partes blandas, y <strong>tromboflebitis pélvica séptica</strong>.',
      'La tromboflebitis es la fiebre que persiste tras <strong>72 horas</strong> de antibiótico correcto para endometritis. La tomografía con contraste muestra el trombo en la vena ovárica, pero en la forma profunda la imagen suele ser negativa y el diagnóstico queda clínico: la respuesta a la anticoagulación lo respalda de forma retrospectiva.',
      'Revise también el antibiograma, por si el germen es resistente al esquema.'
    ], { via: 'estudio' });
  }

  return R('vacio', 'Útero vacío: valore la respuesta al tratamiento', C_AZUL, [
    'Sin restos no hay nada que aspirar.',
    'Indique si la paciente mejora, sigue igual o empeora: eso decide si hay que buscar el foco en otro sitio.'
  ], { via: 'medico' });
}

/* ---------- Descriptores ---------- */

export const calculators = [
  {
    key: 'qsofa-obstetrico',
    title: 'qSOFA en la paciente obstétrica',
    accent: C_ACC,
    subtitle: 'Los tres criterios de Sepsis-3, leídos con la fisiología del embarazo delante',
    incompleteMsg: 'Indique los tres criterios: frecuencia respiratoria, presión sistólica y estado mental.',
    fields: [
      n('fr', 'qso-fr', 'Frecuencia respiratoria (por minuto)', 'p. ej. 24', 1),
      n('pas', 'qso-pas', 'Presión sistólica (mmHg)', 'p. ej. 96', 1),
      sel('mental', 'qso-men', 'Estado mental', [
        { value: 'alerta', label: 'Alerta y orientada (Glasgow 15)' },
        { value: 'alterado', label: 'Confusión, somnolencia o Glasgow menor de 15' }
      ]),
      sel('periodo', 'qso-per', 'Momento del embarazo o puerperio', Object.keys(PERIODOS).map(k => ({ value: k, label: PERIODOS[k].label }))),
      chk('afebril', 'qso-afe', 'La paciente está afebril'),
      { type: 'note', text: 'El qSOFA no diagnostica sepsis: tamiza riesgo de mortalidad fuera de terapia intensiva. En la embarazada, dos de sus tres criterios se solapan con la fisiología normal del segundo y tercer trimestre.' }
    ],
    compute: v => qsofaObstetrico(v),
    format: r => formatear(r, 'Criterios de Sepsis-3 (Singer 2016), interpretados con las advertencias de Ali y Lamont 2019 sobre la fisiología del embarazo.'),
    fragment: r => r.clave === 'incompleto' ? null : `qSOFA ${r.puntos}/3.`
  },
  {
    key: 'meows',
    title: 'MEOWS: alerta obstétrica temprana',
    accent: C_ACC,
    subtitle: 'La tabla del RCOG: un rojo o dos amarillos obligan a escalar',
    incompleteMsg: 'Introduzca al menos un parámetro. La tabla se aplica completa, pero devuelve la zona de lo que haya.',
    fields: [
      n('temp', 'meo-tem', 'Temperatura (°C)', 'p. ej. 38,4', 1, '0.1'),
      n('fc', 'meo-fc', 'Frecuencia cardiaca (por minuto)', 'p. ej. 118', 1),
      n('pas', 'meo-pas', 'Sistólica (mmHg)', 'p. ej. 92', 2),
      n('pad', 'meo-pad', 'Diastólica (mmHg)', 'p. ej. 54', 2),
      n('fr', 'meo-fr', 'Frecuencia respiratoria (por minuto)', 'p. ej. 26', 3),
      n('sat', 'meo-sat', 'Saturación de oxígeno (%)', 'p. ej. 94', 3),
      sel('neuro', 'meo-neu', 'Respuesta neurológica', Object.keys(NEURO).map(k => ({ value: k, label: NEURO[k].label }))),
      sel('dolor', 'meo-dol', 'Dolor', Object.keys(DOLOR).map(k => ({ value: k, label: DOLOR[k].label }))),
      { type: 'note', text: 'Sensibilidad del 89 % y especificidad del 79 % para morbilidad materna. El valor predictivo positivo de estas escalas para sepsis ronda el 7 %: sirven para no pasar de largo, no para confirmar.' }
    ],
    compute: v => meows(v),
    format: r => formatear(r, 'Parámetros del Modified Early Obstetric Warning System del RCOG, recogidos por Ali y Lamont 2019.'),
    fragment: r => `MEOWS: ${r.rojos} rojo(s) y ${r.amarillos} amarillo(s).`
  },
  {
    key: 'paquete-hora',
    title: 'Paquete de la primera hora',
    accent: C_ACC,
    subtitle: 'Las cinco acciones de los primeros 60 minutos, con el volumen calculado por peso',
    incompleteMsg: 'Indique al menos el peso, la presión sistólica o el lactato.',
    fields: [
      n('peso', 'pq-peso', 'Peso (kg)', 'p. ej. 62', 1, '0.1'),
      n('pas', 'pq-pas', 'Presión sistólica (mmHg)', 'p. ej. 84', 1),
      n('lactato', 'pq-lac', 'Lactato (mmol/L)', 'p. ej. 4,2', 2, '0.1'),
      chk('lactatoTomado', 'pq-clac', 'Lactato ya tomado'),
      chk('cultivos', 'pq-cult', 'Hemocultivos ya tomados'),
      chk('antibiotico', 'pq-atb', 'Antibiótico de amplio espectro ya administrado'),
      chk('volumen', 'pq-vol', 'Bolo de cristaloide ya administrado'),
      chk('vasopresor', 'pq-vaso', 'Vasopresor ya iniciado'),
      { type: 'note', text: 'El bolo de 30 mL/kg se indica ante hipotensión (sistólica menor de 90 mmHg) o lactato de 4 mmol/L o más. En el aborto séptico, el paquete no sustituye al control del foco: la evacuación uterina es lo que detiene la siembra.' }
    ],
    compute: v => paqueteHora(v),
    format: r => formatear(r, 'Paquete de la primera hora de la campaña de supervivencia a la sepsis, con los añadidos del esquema británico y las metas obstétricas de Ali y Lamont 2019.'),
    fragment: r => r.bolo ? `Paquete: ${r.pendientes} pendiente(s); bolo de 30 mL/kg = ${r.bolo} mL.` : `Paquete: ${r.pendientes} pendiente(s).`
  },
  {
    key: 'antibiotico-septico',
    title: 'Antibiótico empírico del aborto séptico',
    accent: C_ACC,
    subtitle: 'El esquema triple traducido a dosis, con las alternativas que cambian la elección',
    incompleteMsg: 'Indique el peso para calcular la gentamicina.',
    fields: [
      n('peso', 'atb-peso', 'Peso (kg)', 'p. ej. 62', 1, '0.1'),
      sel('alergia', 'atb-ale', 'Alergia a penicilina', Object.keys(ALERGIA).map(k => ({ value: k, label: ALERGIA[k] }))),
      sel('renal', 'atb-ren', 'Función renal', [
        { value: 'normal', label: 'Normal para el embarazo' },
        { value: 'alterada', label: 'Creatinina elevada u oliguria' }
      ]),
      chk('toxina', 'atb-tox', 'Sospecha de toxina: exantema, diarrea y vómito, o gas en el miometrio'),
      chk('resistencia', 'atb-res', 'Resistencia conocida o infección nosocomial'),
      { type: 'note', text: 'Las dosis van completas desde la primera: en sepsis se subdosifica por miedo, y la paciente obstétrica tiene un volumen de distribución aumentado, lo que empeora el problema. En la revisión de la SMFM, el 73 % de las mujeres que murieron había iniciado antibióticos con cobertura inadecuada.' }
    ],
    compute: v => antibioticoSeptico(v),
    format: r => formatear(r, 'Esquema de Wall y Yemane 2022, con el papel antitoxina de la clindamicina y la inmunoglobulina intravenosa según Ali y Lamont 2019.'),
    fragment: r => r.clave === 'incompleto' ? null : `Gentamicina ${r.genta} mg/día (5 mg/kg).`
  },
  {
    key: 'control-foco',
    title: 'Urgencia del control del foco',
    accent: C_ACC,
    subtitle: 'Qué hay que sacar, por qué vía y en qué plazo',
    incompleteMsg: 'Indique si hay restos en el útero, o marque los hallazgos de imagen.',
    fields: [
      sel('restos', 'cf-res', '¿Restos en la cavidad uterina?', [
        { value: 'si', label: 'Sí, por ultrasonido o exploración' },
        { value: 'no', label: 'No: útero vacío' },
        { value: 'no_eval', label: 'Todavía no se ha evaluado' }
      ]),
      chk('gas', 'cf-gas', 'Gas en el miometrio en la radiografía o la tomografía'),
      chk('aire', 'cf-aire', 'Aire libre en el abdomen'),
      chk('inestable', 'cf-ine', 'Inestabilidad hemodinámica o necesidad de vasopresor'),
      n('horas', 'cf-hor', 'Horas desde el deterioro', 'p. ej. 8', null, '0.5'),
      sel('respuesta', 'cf-rta', 'Respuesta tras 48 horas de antibiótico adecuado', Object.keys(RESPUESTA).map(k => ({ value: k, label: RESPUESTA[k] }))),
      { type: 'note', text: 'El orden de las preguntas no es casual: la perforación y el gas en el miometrio se resuelven en quirófano, no aspirando, así que mandan sobre todo lo demás.' }
    ],
    compute: v => controlFoco(v),
    format: r => formatear(r, 'Conducta quirúrgica según Wall y Yemane 2022; la tromboflebitis pélvica séptica, según Pumtako 2022.'),
    fragment: r => {
      const texto = { laparotomia: 'cirugía mayor', aspiracion: 'evacuación uterina', estudio: 'completar el estudio del foco', medico: 'sin indicación quirúrgica' };
      return `Control del foco: ${texto[r.via] || 'por definir'}.`;
    }
  }
];

export default { calculators };
