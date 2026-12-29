// topics/disfagia/calculators.js - seis ayudas para decidir. Las funciones son puras y se exportan para probarlas.
// Umbrales: Mari 2025 UEG/ESNM (preguntas, estudio), Troll 2023 (GUSS-ICU), Yadlapati 2021 (Chicago 4.0), Singh 2025 (estenosis),
// ARS 2025 e Ishihara 2023 (stent).

const C_ROJO = '#8c2e3a', C_NARANJA = '#a8562a', C_AMBAR = '#8a6a2e', C_VERDE = '#3f6b52', C_AZUL = '#3d5a73', C_MORADO = '#5a4a7a';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const pct = x => num(x) && x <= 100;
const coma = x => String(Math.round(x * 10) / 10).replace('.', ',');
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle: detalle.filter(Boolean), ...extra });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const op = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder, required: false });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });
const selOp = (...a) => ({ ...sel(...a), required: false });

// 1. ¿Alta o baja?
export function nivel(v) {
  const altas = ['tarda', 'nariz', 'tos', 'repite'].filter(k => v[k]).length;
  if (v.saliva) return R('urgente', 'No traga su saliva: urgencia', C_ROJO, ['Pensar en comida atorada.', 'Nada por la boca. Cuidar la vía aérea.', 'Endoscopia urgente.']);
  if (!altas && !v.tipo) return null;
  const fistula = v.cancer && v.tos && 'Tos al beber con cáncer de esófago: buscar una fístula hacia la tráquea.';
  if (altas) return R('alta', 'Probable: alta (orofaríngea)', C_AZUL, [
    `${altas} de 4 preguntas positivas. Con una basta: acierta 80 %.`,
    'Nada por la boca hasta hacer el tamizaje de la deglución.',
    'Confirmar con FEES o videofluoroscopia.',
    v.alarma && 'Alarma: revisar también la garganta y hacer endoscopia.',
    'Regresa comida horas después: bario, por divertículo de Zenker.', fistula]);
  const al = v.alarma && 'Alarma: endoscopia en 2 semanas o menos.';
  if (v.tipo === 'solidos') return R('obstruccion', 'Probable: baja, por obstrucción', v.alarma ? C_ROJO : C_NARANJA, ['Estenosis, anillo, esofagitis eosinofílica o cáncer.', 'Endoscopia con al menos 6 biopsias de 2 niveles.', al]);
  return R('motora', 'Probable: baja, por movimiento', v.alarma ? C_ROJO : C_MORADO, ['Acalasia, espasmo u obstrucción de la salida.', 'Primero endoscopia con biopsias: un cáncer avanzado también detiene los líquidos.', 'Si es normal: manometría.', al]);
}

// 2. GUSS-ICU: primero 6 datos indirectos; con los 6, cuatro consistencias en orden.
const PREVIOS = ['alerta', 'sinEstridor', 'tosEficaz', 'sinBabeo', 'vozIgual', 'saliva'];
export function guss(v) {
  if (v.paso === '' || v.paso == null) return null;
  const previos = PREVIOS.filter(k => v[k]).length;
  const pasos = Number(v.paso);
  if (previos < 6) return R('grave', `GUSS-ICU: ${previos} de 10. Disfagia grave`, C_ROJO, [
    `Cumple ${previos} de 6 datos previos: no se le da nada a probar.`,
    pasos > 0 && 'La segunda parte no cuenta si la primera no está completa.',
    'Nada por la boca. Repetir más tarde y pedir FEES.'], { total: previos });
  const total = 6 + pasos;
  const temprano = num(v.horas) && v.horas < 24 && 'La prueba se estudió desde las 24 horas de retirar el tubo: antes, repetirla.';
  if (total === 10) return R('sin', 'GUSS-ICU: 10 de 10. Sin disfagia', C_VERDE, ['Puede comer. Vigilar la primera comida.', 'No descarta una aspiración silenciosa: si hay neumonía o fiebre, FEES.', temprano], { total });
  const falla = ['papilla (IDDSI 3)', 'líquido (IDDSI 0)', 'sólido (IDDSI 7)', 'mezcla de sólido y líquido'][pasos];
  const [clave, grado, color] = total >= 8 ? ['leve', 'Disfagia leve', C_AMBAR] : total === 7 ? ['moderada', 'Disfagia moderada', C_NARANJA] : ['grave', 'Disfagia grave', C_ROJO];
  return R(clave, `GUSS-ICU: ${total} de 10. ${grado}`, color, [
    `Falló con: ${falla}. Ahí se detiene la prueba.`,
    total === 6 ? 'Nada por la boca.' : 'Dar solo las consistencias que pasó bien.',
    'Pedir valoración de la deglución y FEES.', temprano], { total });
}

// 3. Qué estudio sigue en la disfagia esofágica.
export function estudio(v) {
  if (!v.endoscopia) return null;
  if (v.endoscopia === 'no') return v.bario
    ? R('bario', 'Primero, esofagograma con bario', C_NARANJA, ['Divertículo, estenosis alta o cáustico antiguo: el endoscopio puede perforar.', 'Después, endoscopia con biopsias.', v.alarma && 'Alarma: que no se retrase más de 2 semanas.'])
    : R('endoscopia', 'Endoscopia', v.alarma ? C_ROJO : C_NARANJA, [v.alarma ? 'Con alarma: en 2 semanas o menos.' : 'A todo adulto con disfagia esofágica.', 'Pedir al menos 6 biopsias de 2 niveles, aunque se vea normal.']);
  if (v.endoscopia === 'lesion') return R('causa', 'Tratar lo que se encontró', C_VERDE, ['Estenosis: biopsia y dilatación.', 'Esofagitis: inhibidor de bomba y revisar.', 'Si la disfagia sigue después de tratarlo: manometría.']);
  if (!v.biopsias) return R('biopsias', 'Faltan las biopsias', C_NARANJA, ['Al menos 6, de 2 niveles.', 'Sin ellas no se descarta esofagitis eosinofílica, aunque la mucosa se vea normal.']);
  if (!v.manometria || v.manometria === 'no') return R('manometria', 'Manometría de alta resolución', C_MORADO, ['Endoscopia y biopsias normales: ahora se estudia el movimiento.', v.opioide && 'Suspender antes el opioide, si se puede: imita acalasia.', v.alarma && 'Pierde peso con endoscopia normal: revisar la unión con ultrasonido endoscópico o tomografía.']);
  if (v.manometria === 'salida') return R('salida', 'Obstrucción de la salida: confirmar', C_AMBAR, ['El trazo solo no basta.', 'Esofagograma cronometrado o distensibilidad (FLIP).', v.opioide && 'Suspender el opioide y repetir.', 'Buscar una causa mecánica.']);
  if (v.manometria === 'mayor') return R('mayor', 'Trastorno del movimiento', C_MORADO, ['Acalasia, espasmo o esófago hipercontráctil.', 'Ver «ERGE y trastornos esofágicos».']);
  if (!v.reflujo || v.reflujo === 'no') return R('reflujo', 'Medir el reflujo', C_AZUL, ['Está alterado en 40 % de las disfagias sin obstrucción.', 'pH con impedancia. Si no la hay: prueba con inhibidor de bomba.']);
  if (v.reflujo === 'alterado') return R('erge', 'Tratar el reflujo', C_VERDE, ['Inhibidor de bomba.', 'Revisar en 8 semanas.']);
  return R('funcional', 'Disfagia funcional', C_VERDE, ['Todo lo demás es normal.', 'Explicar que es real y que no es peligroso.', v.alarma && 'Pero hay alarma: el diagnóstico no encaja. Volver a estudiar.']);
}

// 4. Manometría de alta resolución, Chicago 4.0.
export function manometria(v) {
  if (!v.irp) return null;
  const f = pct(v.fallidas) ? v.fallidas : null, p = pct(v.prematuras) ? v.prematuras : 0, h = pct(v.fuertes) ? v.fuertes : 0;
  if (f === null) return R('falta', 'Falta el porcentaje de contracciones fallidas', C_AMBAR, ['Escríbelo aunque sea 0.']);
  if (f + p > 100) return R('error', 'Los porcentajes no cuadran', C_AMBAR, ['Fallidas y prematuras suman más de 100.']);
  const debiles = Math.max(f, pct(v.inefectivas) ? v.inefectivas : 0);
  const opi = v.opioide && 'Toma opioides: repetir sin ellos si se puede. Imitan acalasia y obstrucción de la salida.';
  const inc = 'Solo cuenta si hay disfagia o dolor en el pecho.';
  if (v.irp !== 'normal' && f + p >= 100) return R('acalasia', 'Acalasia', C_ROJO, ['Relajación alta y ninguna contracción normal.', p >= 20 ? 'Con 20 % o más prematuras: tipo III.' : 'Tipo I o II según la presión dentro del esófago.', opi, 'Descartar un cáncer de la unión con endoscopia.']);
  if (v.irp === 'ambas') return pct(v.bolo) && v.bolo >= 20
    ? R('salida', 'Obstrucción de la salida, por manometría', C_NARANJA, ['Relajación alta en las dos posiciones, con contracciones presentes.', 'El trazo solo nunca basta: hacen falta síntomas y esofagograma cronometrado o FLIP que lo apoyen.', opi, 'Buscar causa mecánica y empezar con medidas conservadoras.'])
    : R('dudosa', 'No concluyente', C_AMBAR, ['Relajación alta, pero sin 20 % de degluciones con presión elevada, o falta el dato.', 'Completar con esofagograma cronometrado o FLIP.', opi]);
  if (v.irp === 'una') return R('dudosa', 'No concluyente', C_AMBAR, ['La relajación está alta en una sola posición.', 'No diagnosticar obstrucción de la salida con esto.', opi]);
  if (f >= 100) return R('ausente', 'Contractilidad ausente', C_ROJO, ['Relajación normal y todas las contracciones fallan.', 'Buscar esclerosis sistémica.']);
  if (p >= 20) return R('espasmo', 'Espasmo esofágico distal', C_MORADO, [`${coma(p)} % de contracciones prematuras. El límite es 20 %.`, inc, opi]);
  if (h >= 20) return R('hiper', 'Esófago hipercontráctil', C_MORADO, [`${coma(h)} % de contracciones muy fuertes. El límite es 20 %.`, inc, opi]);
  if (debiles > 70 || f >= 50) return R('debil', 'Peristalsis inefectiva', C_AZUL, ['Más de 70 % inefectivas, o 50 % o más fallidas.', 'Tratar el reflujo. No hay fármaco que recupere la fuerza.']);
  if (debiles >= 50) return R('debil-dudosa', 'Peristalsis débil, no concluyente', C_AMBAR, ['Entre 50 y 70 % inefectivas.', 'Apoyarse en bario o impedancia.']);
  return R('normal', 'Manometría normal', C_VERDE, ['Sigue medir el reflujo.', 'Si también es normal: disfagia funcional.']);
}

// 5. Estenosis benigna.
export function estenosis(v) {
  if (!v.biopsia) return R('biopsia', 'Primero, biopsia', C_ROJO, ['Descartar cáncer antes de llamarla benigna.', 'La estenosis maligna no se dilata de rutina: riesgo de perforación.']);
  if (!num(v.luz) || !num(v.largo) || v.luz === 0) return null;
  const compleja = v.largo >= 2 || v.angulada || v.luz < 10 || v.varias;
  if (v.recurrente) return R('recurrente', 'Estenosis recurrente', C_NARANJA, ['Llegó a 14 mm y se volvió a cerrar.', 'Dilatar otra vez y tratar la causa: reflujo o esofagitis eosinofílica.', 'Si se repite: triamcinolona, incisión o autodilatación.']);
  if (num(v.sesiones) && v.sesiones >= 5 && v.luz < 14) return R('refractaria', 'Estenosis refractaria', C_ROJO, [`${v.sesiones} sesiones y la luz no llega a 14 mm.`, 'Sumar triamcinolona local al dilatar, 20 mg por cuadrante.', 'Corta y fibrosa: incisión. Por cáustico: mitomicina.', 'Después: stent de 4 a 8 semanas, autodilatación o cirugía.']);
  if (v.luz >= 14) return R('meta', 'Ya alcanzó la meta', C_VERDE, [`Luz de ${coma(v.luz)} mm. La meta es de 14 a 15.`, 'Vigilar y tratar la causa.', 'Si sigue la disfagia: buscar esofagitis eosinofílica o un problema de movimiento.']);
  const inicio = `Empezar con ${coma(v.luz + 1)} a ${coma(v.luz + 2)} mm: 1 a 2 mm más que la luz.`;
  const tres = 'No más de 3 aumentos por sesión.';
  return compleja
    ? R('compleja', 'Estenosis compleja', C_NARANJA, [inicio, tres, 'Tope de una sesión: 8 a 12 mm.', 'Repetir cada 1 a 3 semanas hasta 14 o 15 mm.', v.largo > 5 && 'Más de 5 cm: se prefiere la bujía sobre guía.', 'Hacer bario antes si el endoscopio no pasa.'])
    : R('simple', 'Estenosis simple', C_VERDE, [inicio, tres, 'Se puede llegar a 15 mm. Suele bastar con 1 a 3 sesiones.', 'Globo o bujía dan lo mismo.', 'Con reflujo: inhibidor de bomba.']);
}

// 6. Stent en el cáncer de esófago.
export function stent(v) {
  if (v.fistula) return R('fistula', 'Stent: sí', C_VERDE, ['Fístula hacia la vía aérea: es la indicación más clara.', 'Suspender la vía oral hasta sellarla.', 'Puede hacer falta otro stent en la vía aérea.']);
  if (!v.meta) return null;
  const rad = v.radiacion && 'Ya recibió radiación: más riesgo de perforación, sangrado y fístula.';
  if (v.meta === 'curar') return R('curar', 'Stent: no', C_ROJO, ['Se planea cirugía o quimiorradiación curativa.', 'El stent complica la cirugía y empeora los resultados.', 'Si no come lo suficiente: sonda de alimentación. La quimiorradiación también alivia.']);
  if (v.meta === 'benigna') return R('benigna', 'Stent: no de entrada', C_ROJO, ['Estenosis benigna después de curar el cáncer: dilatar.', 'Dejar el stent para cuando falle lo demás.', rad]);
  if (v.meta === 'recurrencia') return R('recurrencia', 'Stent: en general no', C_ROJO, ['Recurrencia en el sitio tras quimiorradiación.', 'Valorar sonda, tratamiento sistémico o rescate con el equipo.', rad]);
  if (v.tiempo === 'corto') return R('corto', 'Stent: puede ser buena opción', C_NARANJA, ['Alivia en días.', 'Avisar del dolor en el pecho, de que se puede mover o tapar, y del sangrado.', rad]);
  if (v.tiempo === 'largo') return R('largo', 'Mejor radioterapia o braquiterapia', C_AZUL, ['Tardan más, pero alivian por más tiempo y con menos complicaciones.', 'El stent queda para si fallan.', rad && 'Ya recibió radiación: decidir entre stent y gastrostomía.']);
  return R('falta', 'Falta estimar el tiempo de vida', C_AMBAR, ['Poco tiempo: stent.', 'Más tiempo: radioterapia o braquiterapia.']);
}

export const calculators = [
  {
    key: 'dfgNivel', title: 'Disfagia: ¿alta o baja?', accent: C_AZUL,
    subtitle: 'Cuatro preguntas y el tipo de comida',
    incompleteMsg: 'Marca lo que ocurre o elige con qué se atora.',
    fields: [
      chk('tarda', 'dn-tar', 'Tarda en empezar a tragar'),
      chk('nariz', 'dn-nar', 'Le regresa por la nariz'),
      chk('tos', 'dn-tos', 'Tose al tragar'),
      chk('repite', 'dn-rep', 'Traga varias veces para vaciar'),
      selOp('tipo', 'dn-tip', '¿Con qué se atora?', [{ value: 'solidos', label: 'Solo sólidos' }, { value: 'ambos', label: 'Sólidos y líquidos desde el inicio' }]),
      chk('alarma', 'dn-ala', 'Avanza rápido, pérdida de peso, sangrado o anemia'),
      chk('cancer', 'dn-can', 'Ya tiene cáncer de esófago'),
      chk('saliva', 'dn-sal', 'No puede tragar su saliva')
    ],
    compute: v => nivel(v),
    format: r => formatear(r, 'UEG/ESNM 2025. La historia orienta, no confirma.'),
    fragment: r => r.titulo
  },
  {
    key: 'dfgGuss', title: 'GUSS-ICU: ¿puede comer tras la extubación?', accent: C_VERDE,
    subtitle: 'Tamizaje junto a la cama, de 0 a 10',
    incompleteMsg: 'Marca los datos previos y elige hasta dónde llegó.',
    fields: [
      { name: 'n1', id: 'dg-n1', type: 'note', text: 'Primera parte. Deben cumplirse los seis para dar algo a probar:' },
      chk('alerta', 'dg-ale', 'Despierto y tranquilo (RASS de 0 a +2)'),
      chk('sinEstridor', 'dg-est', 'Sin estridor'),
      chk('tosEficaz', 'dg-tos', 'Tose o carraspea con fuerza'),
      chk('sinBabeo', 'dg-bab', 'Sin babeo'),
      chk('vozIgual', 'dg-voz', 'Voz sin cambios: no ronca ni húmeda'),
      chk('saliva', 'dg-sal', 'Traga su saliva'),
      sel('paso', 'dg-pas', 'Segunda parte: ¿hasta dónde pasó bien?', [{ value: '0', label: 'Falló la papilla, o no se probó' }, { value: '1', label: 'Pasó la papilla' }, { value: '2', label: 'Pasó papilla y líquido' }, { value: '3', label: 'Pasó papilla, líquido y sólido' }, { value: '4', label: 'Pasó también la mezcla' }]),
      op('horas', 'dg-hor', 'Horas desde la extubación (opcional)', 'ej. 24')
    ],
    compute: v => guss(v),
    format: r => formatear(r, 'Troll 2023. Falla: tos, babeo, cambio de voz o más de 10 segundos con líquidos y 23 con sólidos. Sensibilidad de 92 a 94 %.'),
    fragment: r => r.titulo
  },
  {
    key: 'dfgEstudio', title: 'Disfagia baja: qué estudio sigue', accent: C_NARANJA,
    subtitle: 'De la endoscopia al diagnóstico funcional',
    incompleteMsg: 'Elige el resultado de la endoscopia.',
    fields: [
      sel('endoscopia', 'de-end', 'Endoscopia', [{ value: 'no', label: 'No se ha hecho' }, { value: 'normal', label: 'Normal' }, { value: 'lesion', label: 'Encontró una causa' }]),
      chk('biopsias', 'de-bio', 'Se tomaron 6 biopsias de 2 niveles, normales'),
      selOp('manometria', 'de-man', 'Manometría (opcional)', [{ value: 'no', label: 'No se ha hecho' }, { value: 'normal', label: 'Normal o contracciones débiles' }, { value: 'salida', label: 'Obstrucción de la salida' }, { value: 'mayor', label: 'Acalasia, espasmo o hipercontráctil' }]),
      selOp('reflujo', 'de-ref', 'Medición del reflujo (opcional)', [{ value: 'no', label: 'No se ha hecho' }, { value: 'normal', label: 'Normal' }, { value: 'alterado', label: 'Alterada' }]),
      chk('bario', 'de-bar', 'Sospecha de divertículo, estenosis alta o cáustico'),
      chk('opioide', 'de-opi', 'Toma opioides'),
      chk('alarma', 'de-ala', 'Avanza rápido, pérdida de peso, sangrado o anemia')
    ],
    compute: v => estudio(v),
    format: r => formatear(r, 'UEG/ESNM 2025.'),
    fragment: r => r.titulo
  },
  {
    key: 'dfgManometria', title: 'Leer la manometría (Chicago 4.0)', accent: C_MORADO,
    subtitle: 'Primero la relajación, luego las contracciones',
    incompleteMsg: 'Elige cómo está la relajación del esfínter.',
    fields: [
      sel('irp', 'dm-irp', 'Presión de relajación (IRP)', [{ value: 'normal', label: 'Normal' }, { value: 'una', label: 'Alta en una sola posición' }, { value: 'ambas', label: 'Alta acostado y sentado' }]),
      op('fallidas', 'dm-fal', 'Contracciones fallidas, en %', 'ej. 0'),
      op('inefectivas', 'dm-ine', 'Inefectivas en total, incluidas las fallidas, en % (opcional)', 'ej. 40'),
      op('prematuras', 'dm-pre', 'Prematuras, en % (opcional)', 'ej. 0'),
      op('fuertes', 'dm-fue', 'Muy fuertes (DCI mayor de 8000), en % (opcional)', 'ej. 0'),
      op('bolo', 'dm-bol', 'Degluciones con presión elevada dentro del bolo, en % (opcional)', 'ej. 20'),
      chk('opioide', 'dm-opi', 'Toma opioides')
    ],
    compute: v => manometria(v),
    format: r => formatear(r, 'Clasificación de Chicago 4.0, 2021. IRP normal: hasta 15 mmHg acostado y 12 sentado; cambia con el equipo.'),
    fragment: r => r.titulo
  },
  {
    key: 'dfgEstenosis', title: 'Estenosis benigna: cómo dilatar', accent: C_NARANJA,
    subtitle: 'Simple, compleja, refractaria o recurrente',
    incompleteMsg: 'Escribe el largo y la luz.',
    fields: [
      chk('biopsia', 'ds-bio', 'La biopsia descartó cáncer'),
      op('largo', 'ds-lar', 'Largo, en cm', 'ej. 1', '0.1'),
      op('luz', 'ds-luz', 'Diámetro de la luz, en mm', 'ej. 10', '0.5'),
      chk('angulada', 'ds-ang', 'Angulada o irregular'),
      chk('varias', 'ds-var', 'Hay más de una'),
      op('sesiones', 'ds-ses', 'Sesiones de dilatación ya hechas (opcional)', 'ej. 0'),
      chk('recurrente', 'ds-rec', 'Ya había llegado a 14 mm y se cerró de nuevo')
    ],
    compute: v => estenosis(v),
    format: r => formatear(r, 'Singh 2025. Dolor, fiebre o aire bajo la piel después de dilatar: buscar perforación.'),
    fragment: r => r.titulo
  },
  {
    key: 'dfgStent', title: 'Cáncer de esófago: ¿stent para comer?', accent: C_ROJO,
    subtitle: 'Según la meta y el tiempo',
    incompleteMsg: 'Elige la situación o marca fístula.',
    fields: [
      chk('fistula', 'dt-fis', 'Fístula entre el esófago y la vía aérea'),
      selOp('meta', 'dt-met', 'Situación', [{ value: 'curar', label: 'Se planea cirugía o quimiorradiación curativa' }, { value: 'metastasis', label: 'Enfermedad avanzada, meta paliativa' }, { value: 'benigna', label: 'Estenosis benigna después de curar el cáncer' }, { value: 'recurrencia', label: 'Recurrencia local tras quimiorradiación' }]),
      selOp('tiempo', 'dt-tie', 'Expectativa de vida (opcional)', [{ value: 'corto', label: 'Corta, necesita alivio pronto' }, { value: 'largo', label: 'Más larga, con tratamiento posible' }]),
      chk('radiacion', 'dt-rad', 'Ya recibió radiación en el esófago')
    ],
    compute: v => stent(v),
    format: r => formatear(r, 'American Radium Society 2025 e Ishihara 2023. Decidir con el equipo de oncología.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
