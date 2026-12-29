// topics/constipacion/calculators.js - seis ayudas para decidir. Las funciones son puras y se exportan para probarlas.
// Umbrales: Bharucha y Lacy 2020, Bharucha y Wald 2019 (Roma IV, marcadores, balón), Bharucha 2026 (disinergia), AGA-ACG 2023 (fármacos),
// Squeo 2024 (índice de función intestinal) y Vanek 2023 (pseudoobstrucción del colon).

const C_ROJO = '#8c2e3a', C_NARANJA = '#a8562a', C_AMBAR = '#8a6a2e', C_VERDE = '#3f6b52', C_AZUL = '#3d5a73';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const coma = x => String(Math.round(x * 10) / 10).replace('.', ',');
const R = (clave, titulo, color, detalle) => ({ clave, titulo, color, detalle: detalle.filter(Boolean) });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const op = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder, required: false });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });
const selOp = (...a) => ({ ...sel(...a), required: false });

const SINTOMAS = ['pujo', 'duras', 'incompleta', 'bloqueo', 'maniobras', 'pocas'];

// 1. Criterios de Roma IV.
export function roma(v) {
  const n = SINTOMAS.filter(k => v[k]).length;
  if (!n && !v.opioide && !v.dolor && !num(v.meses)) return null;
  if (v.alarma) return R('alarma', 'Hay alarma: colonoscopia', C_ROJO, ['Los criterios no sustituyen el estudio.', 'Pedir también biometría.']);
  if (n < 2) return R('no', 'No cumple los criterios', C_VERDE, [`Tiene ${n} de 6 síntomas. Hacen falta 2 o más.`, 'No evacuar a diario no es estreñimiento: lo habitual es de 3 veces al día a 3 por semana.']);
  if (v.opioide) return R('opioide', 'Estreñimiento por opioides', C_NARANJA, [`Tiene ${n} de 6 síntomas desde que empezó o subió el opioide.`, 'No se piden 6 meses de evolución.', 'Polietilenglicol o un estimulante. Medir con el índice de función intestinal.', v.blandas && 'Heces blandas sin laxante: revisar si hay rebosamiento por impactación.']);
  if (v.blandas) return R('blandas', 'Heces blandas sin laxante: revisa', C_AMBAR, ['No encaja con estreñimiento funcional.', 'Pensar en intestino irritable mixto o en rebosamiento por impactación: tacto rectal.']);
  if (v.dolor) return R('sii', 'Más probable: intestino irritable con estreñimiento', C_AZUL, ['Dolor al menos 1 día por semana, ligado a evacuar o al cambio de las heces.', 'Si cumple los dos, Roma IV lo llama intestino irritable.', 'El polietilenglicol mejora las evacuaciones, pero no el dolor.']);
  if (!num(v.meses)) return R('falta', 'Falta el tiempo de evolución', C_AMBAR, [`Tiene ${n} de 6 síntomas.`, 'Escribe hace cuántos meses empezó.']);
  if (v.meses < 6) return R('reciente', 'Todavía no se llama funcional', C_AMBAR, [`Tiene ${n} de 6 síntomas, con menos de 6 meses de evolución.`, 'Reciente: buscar un fármaco nuevo, inmovilidad o una obstrucción.', 'Se puede tratar igual mientras se vigila.']);
  return R('funcional', 'Estreñimiento funcional', C_NARANJA, [`Tiene ${n} de 6 síntomas y 6 meses o más de evolución.`, 'Los síntomas deben estar presentes en los últimos 3 meses.', 'Fibra soluble y polietilenglicol. Si falla: pruebas del recto y el ano.']);
}

// 2. Siguiente paso del tratamiento.
export function siguientePaso(v) {
  if (!v.paso) return null;
  if (v.obstruccion) return R('obstruccion', 'Primero descarta obstrucción', C_ROJO, ['No dar laxantes ni fibra.', 'Tomografía de abdomen y valoración por cirugía.']);
  if (v.impactacion) return R('impactacion', 'Primero saca lo impactado', C_ROJO, ['Desimpactación manual, enema o ambas.', 'No dar fibra. Después, laxante diario.', 'Con fiebre, dolor o hipotensión: tomografía por colitis estercorácea.']);
  if (v.alarma) return R('alarma', 'Colonoscopia, y tratar mientras tanto', C_NARANJA, ['Sangre, anemia, pérdida de peso, cambio reciente o familiar con cáncer de colon.', 'Pedir también biometría.']);
  const renal = v.renal && 'Riñón enfermo: nada de magnesio ni de fosfato de sodio.';
  const emb = v.embarazo && 'Embarazo: fibra primero. La lactulosa es el osmótico estudiado. Evitar el sen, y el magnesio solo con cuidado.';
  if (v.opioide) return v.paso === 'nada' || v.paso === 'fibra'
    ? R('opioide-1', 'Laxante diario desde hoy', C_AZUL, ['Polietilenglicol, 17 g al día.', 'No basta: sumar bisacodilo o sen.', 'No usar fibra en polvo: puede empeorar la distensión.', renal, emb])
    : v.paso === 'osmotico'
      ? R('opioide-2', 'Suma un estimulante', C_AZUL, ['Bisacodilo, 5 a 10 mg al día.', 'Tomarlo a diario, no solo cuando haga falta.', renal, emb])
      : R('opioide-3', 'Antagonista periférico del opioide', C_NARANJA, ['Naloxegol 25 mg al día o naldemedina 0,2 mg al día.', v.renal && 'Naloxegol: 12,5 mg al día con daño renal moderado o grave.', 'No dar si puede haber obstrucción.', 'Al empezar, suspender o bajar el laxante para evitar diarrea.', renal, emb]);
  if (v.paso === 'nada') return R('fibra', 'Fibra soluble, y retirar lo que estriñe', C_VERDE, ['Psilio: empezar con 5 g al día y subir hasta 10 a 15 g, con agua.', 'Darle al menos 4 semanas.', 'O 2 a 3 kiwis al día.', 'Si urge alivio: polietilenglicol desde hoy.', renal, emb]);
  if (v.paso === 'fibra') return R('osmotico', 'Polietilenglicol, 17 g al día', C_AZUL, ['Funciona al menos 6 meses.', 'No lo hay o no lo tolera: lactulosa 15 g al día.', 'Ajustar hasta tener heces blandas, no líquidas.', renal, emb]);
  if (v.paso === 'osmotico') return R('estimulante', 'Suma un estimulante', C_AZUL, ['Bisacodilo 5 mg al día, hasta 10 mg.', 'De rescate, si pasan 2 a 3 días sin evacuar.', 'La guía lo recomienda hasta por 4 semanas. Más tiempo es probablemente adecuado, con menos datos.', renal, emb]);
  if (v.paso === 'estimulante') return R('anorrectal', 'Pruebas del recto y el ano', C_NARANJA, ['Manometría y expulsión del balón, antes de sumar fármacos.', 'Si no se pueden hacer: linaclotida, plecanatida o prucaloprida, según lo que haya.', renal, emb]);
  if (v.anorrectal === 'anormal') return R('biofeedback', 'Biorretroalimentación', C_NARANJA, ['Al menos 6 sesiones para aprender a coordinar el pujo.', 'Mejora a 70 u 80 de cada 100.', 'El laxante acompaña, no la sustituye.', emb]);
  if (v.anorrectal === 'normal') return R('transito', 'Mide el tránsito del colon', C_NARANJA, ['Marcadores radiopacos.', 'Lento: secretagogo o prucaloprida.', 'La cirugía es para muy pocos, con todo lo anterior probado.', emb]);
  return R('anorrectal', 'Faltan las pruebas del recto y el ano', C_NARANJA, ['Manometría y expulsión del balón.', 'Sin ellas, puede quedar oculta una defecación disinérgica.', emb]);
}

// 3. Defecación disinérgica.
export function pisoPelvico(v) {
  const limite = v.balon === 'foley' ? 2 : 1;
  const conBalon = num(v.minutos);
  if (conBalon && !v.balon) return R('tipo', 'Falta el tipo de balón', C_AMBAR, ['El límite normal cambia: 1 minuto con globo de fiesta o comercial, 2 minutos con sonda Foley.']);
  const pruebas = [conBalon, v.manometria, v.defecografia, v.emg].filter(Boolean).length;
  if (!pruebas) return null;
  const malas = [
    conBalon && v.minutos > limite && `Balón: ${coma(v.minutos)} minutos, límite ${limite}`,
    v.manometria === 'mal' && 'Manometría alterada',
    v.defecografia === 'mal' && 'Defecografía alterada',
    v.emg === 'mal' && 'Electromiografía alterada'
  ].filter(Boolean);
  const cuatro = pruebas === 4;
  if (!v.sintomas) return R('sin', 'Sin síntomas, la prueba no decide', C_AMBAR, ['Las personas sanas también pueden salir alteradas.', malas.length ? malas.join('. ') + '.' : 'Pruebas normales.']);
  if (malas.length >= 2) return R('si', 'Defecación disinérgica', C_ROJO, [...malas.map(m => m + '.'), 'Cumple Roma IV: 2 de 4 pruebas alteradas.', 'Biorretroalimentación, al menos 6 sesiones.']);
  if (malas.length === 1) return R('una', 'Una prueba alterada: probable', C_NARANJA, [
    malas[0] + '.',
    'Roma IV pide 2 pruebas alteradas. La revisión de 2026 acepta una.',
    cuatro ? 'Las otras tres son normales: decidir con la clínica.' : 'Completar con otra prueba, por ejemplo la defecografía.'
  ]);
  return R('no', 'No sugiere disinergia', C_VERDE, [
    'Medir el tránsito del colon con marcadores.',
    conBalon && !v.defecografia && 'Un rectocele grande puede dar un balón normal: si pesa la sospecha, defecografía.'
  ]);
}

// 4. Tránsito con marcadores radiopacos.
export function transito(v) {
  if (!v.metodo || !num(v.quedan)) return null;
  const total = v.metodo === 'hinton' ? 24 : 144;
  if (v.quedan > total) return R('error', 'Revisa el número', C_AMBAR, [`No puede haber más de ${total} marcadores.`]);
  const lento = v.metodo === 'hinton' ? v.quedan >= 5 : v.quedan > 68;
  const farm = v.farmacos && 'Tomó laxantes u opioides en esos días: el resultado no es confiable.';
  if (!lento) return R('normal', 'Tránsito normal', C_VERDE, [
    v.metodo === 'hinton' ? 'Quedan menos de 5 de 24 al quinto día.' : 'Quedan 68 o menos, sumando los días 4 y 7.',
    'Si los síntomas siguen, no hace falta operar el colon.', farm]);
  return R('lento', 'Tránsito lento', C_NARANJA, [
    v.metodo === 'hinton' ? 'Quedan 5 o más de 24 al quinto día.' : 'Quedan más de 68, sumando los días 4 y 7.',
    v.anorrectal ? 'Sin disinergia: osmótico y estimulante; si no basta, secretagogo o prucaloprida.' : 'Falta descartar disinergia: hasta la mitad de esas personas tiene tránsito lento, y mejora con la biorretroalimentación.',
    'Antes de pensar en cirugía, repetir el estudio.', farm]);
}

// 5. Índice de función intestinal, para quien toma opioides.
export function funcionIntestinal(v) {
  const xs = [v.facilidad, v.incompleta, v.juicio];
  if (!xs.every(num)) return null;
  if (xs.some(x => x > 100)) return R('error', 'Revisa los valores', C_AMBAR, ['Cada respuesta va de 0 a 100.']);
  const m = (xs[0] + xs[1] + xs[2]) / 3;
  const previo = num(v.previo) && v.previo <= 100 ? v.previo : null;
  const baja = previo === null ? null : previo - m;
  const cambio = baja === null ? null
    : baja >= 12 ? `Bajó ${coma(baja)} puntos: el cambio es importante (12 o más).`
      : baja > 0 ? `Bajó ${coma(baja)} puntos: menos de 12, no alcanza.`
        : baja === 0 ? 'Igual que antes: el tratamiento no está sirviendo.' : `Subió ${coma(-baja)} puntos: empeoró.`;
  const r = m >= 30
    ? R('alto', `Índice de ${coma(m)}: hay que actuar`, C_NARANJA, ['30 o más: el estreñimiento por opioides no está controlado.', cambio,
      v.laxante ? 'Ya toma laxante diario bien dosificado: antagonista periférico (naloxegol, naldemedina o metilnaltrexona).' : 'Primero un laxante diario: polietilenglicol o un estimulante.',
      'Antes: tacto rectal, y descartar obstrucción.'])
    : R('bajo', `Índice de ${coma(m)}: controlado`, C_VERDE, ['Menos de 30.', cambio, 'Mantener el laxante mientras siga el opioide.']);
  return Object.assign(r, { media: m });
}

// 6. Pseudoobstrucción aguda del colon.
export function ogilvie(v) {
  if (!num(v.ciego) && !v.peritonitis) return null;
  if (v.peritonitis) return R('cirugia', 'Cirugía urgente', C_ROJO, ['Peritonitis, isquemia o perforación.', 'No dar neostigmina ni hacer colonoscopia.', 'Líquidos y antibiótico de amplio espectro.']);
  if (!v.descartada) return R('tomografia', 'Primero, tomografía', C_AMBAR, ['Hay que ver que no existe obstrucción: el tratamiento cambia por completo.']);
  if (v.ciego > 30) return R('error', 'Revisa el diámetro', C_AMBAR, ['Va en centímetros.']);
  const horas = num(v.horas) ? v.horas : null;
  const noNeo = v.contra && 'Neostigmina no: obstrucción intestinal o urinaria, o no hay monitor.';
  if (v.ciego > 12 || (horas !== null && horas > 144)) return R('descomprimir', 'Descomprime con colonoscopia', C_ROJO, [
    v.ciego > 12 ? 'Ciego de más de 12 cm: riesgo de perforación.' : 'Más de 6 días.',
    'Con poco aire o con dióxido de carbono. Sin laxante de preparación.', noNeo || 'Neostigmina, si la colonoscopia tarda y hay monitor.', 'Avisar a cirugía.']);
  if (horas !== null && horas >= 48) return v.contra
    ? R('colono', 'Descompresión con colonoscopia', C_NARANJA, ['Sigue igual después de 48 horas de medidas generales.', noNeo])
    : R('neostigmina', 'Neostigmina, con monitor', C_NARANJA, ['Sigue igual después de 48 a 72 horas de medidas generales.', 'De 2 a 5 mg por vena en una dosis: no hay acuerdo en la cifra exacta.', 'Atropina a la mano por la bradicardia.', 'La colonoscopia es igual de válida: depende de lo que haya.']);
  return R('soporte', 'Medidas generales por 48 a 72 horas', C_VERDE, ['Ayuno, sonda nasogástrica y sonda rectal.', 'Corregir potasio, calcio y magnesio.', 'Suspender opioides y anticolinérgicos. Levantar o cambiar de posición.', 'No dar laxantes. Vigilar el diámetro del ciego.']);
}

export const calculators = [
  {
    key: 'cstRoma', title: '¿Es estreñimiento? Criterios de Roma IV', accent: '#6b5233',
    subtitle: 'Funcional, intestino irritable u opioides',
    incompleteMsg: 'Marca los síntomas y escribe los meses de evolución.',
    fields: [
      { name: 'n1', id: 'cr-n1', type: 'note', text: 'Marca lo que ocurre en más de una de cada cuatro evacuaciones:' },
      chk('pujo', 'cr-puj', 'Puja mucho'),
      chk('duras', 'cr-dur', 'Heces duras o en bolitas'),
      chk('incompleta', 'cr-inc', 'Siente que no termina'),
      chk('bloqueo', 'cr-blo', 'Siente que algo tapa la salida'),
      chk('maniobras', 'cr-man', 'Se ayuda con los dedos'),
      chk('pocas', 'cr-poc', 'Menos de 3 evacuaciones por semana'),
      op('meses', 'cr-mes', 'Meses desde que empezó', 'ej. 12'),
      chk('dolor', 'cr-dol', 'Dolor cada semana, ligado a evacuar'),
      chk('opioide', 'cr-opi', 'Empezó o empeoró con un opioide'),
      chk('blandas', 'cr-bla', 'Tiene heces blandas aun sin laxante'),
      chk('alarma', 'cr-ala', 'Alarma: sangre, anemia, pérdida de peso o cambio reciente')
    ],
    compute: v => roma(v),
    format: r => formatear(r, 'Roma IV, según Bharucha y Lacy 2020 y Squeo 2024.'),
    fragment: r => r.titulo
  },
  {
    key: 'cstPaso', title: 'Estreñimiento: el siguiente paso', accent: C_AZUL,
    subtitle: 'Qué sumar según lo que ya probó',
    incompleteMsg: 'Elige lo último que ya probó bien.',
    fields: [
      sel('paso', 'cp-pas', '¿Hasta dónde llegó sin mejorar?', [{ value: 'nada', label: 'Todavía nada' }, { value: 'fibra', label: 'Fibra, por 4 semanas' }, { value: 'osmotico', label: 'Polietilenglicol o lactulosa' }, { value: 'estimulante', label: 'Osmótico y estimulante' }, { value: 'pruebas', label: 'Todo lo anterior, y ya tiene pruebas' }]),
      selOp('anorrectal', 'cp-ano', 'Manometría y balón (opcional)', [{ value: 'normal', label: 'Normales' }, { value: 'anormal', label: 'Alterados' }]),
      chk('opioide', 'cp-opi', 'Toma opioides'),
      chk('renal', 'cp-ren', 'Enfermedad renal'),
      chk('embarazo', 'cp-emb', 'Embarazo'),
      chk('impactacion', 'cp-imp', 'Heces impactadas al tacto'),
      chk('alarma', 'cp-ala', 'Alarma: sangre, anemia, pérdida de peso o cambio reciente'),
      chk('obstruccion', 'cp-obs', 'Vómito, distensión o no expulsa gases')
    ],
    compute: v => siguientePaso(v),
    format: r => formatear(r, 'AGA-ACG 2023, Bharucha y Lacy 2020 y Squeo 2024. Las guías no comparan un laxante contra otro.'),
    fragment: r => r.titulo
  },
  {
    key: 'cstPiso', title: 'Defecación disinérgica', accent: '#5a4a7a',
    subtitle: 'Balón, manometría y defecografía',
    incompleteMsg: 'Escribe el tiempo del balón o elige el resultado de otra prueba.',
    fields: [
      chk('sintomas', 'cd-sin', 'Tiene síntomas de estreñimiento'),
      selOp('balon', 'cd-bal', 'Tipo de balón (opcional)', [{ value: 'comercial', label: 'Globo de fiesta o comercial' }, { value: 'foley', label: 'Sonda Foley con 50 mL' }]),
      op('minutos', 'cd-min', 'Minutos para expulsarlo (opcional)', 'ej. 3', '0.1'),
      selOp('manometria', 'cd-mnm', 'Manometría (opcional)', [{ value: 'bien', label: 'Normal' }, { value: 'mal', label: 'Poca fuerza o el ano no se relaja' }]),
      selOp('defecografia', 'cd-def', 'Defecografía (opcional)', [{ value: 'bien', label: 'Normal' }, { value: 'mal', label: 'Vaciado incompleto' }]),
      selOp('emg', 'cd-emg', 'Electromiografía (opcional)', [{ value: 'bien', label: 'La actividad baja 20 % o más al pujar' }, { value: 'mal', label: 'Baja menos de 20 % o aumenta' }])
    ],
    compute: v => pisoPelvico(v),
    format: r => formatear(r, 'Bharucha y Lacy 2020; Bharucha 2026. Ninguna prueba es perfecta: leerla junto con el tacto rectal.'),
    fragment: r => r.titulo
  },
  {
    key: 'cstTransito', title: 'Tránsito con marcadores radiopacos', accent: '#7a5a2e',
    subtitle: 'Cuántos quedan en la placa',
    incompleteMsg: 'Elige el método y cuenta los marcadores.',
    fields: [
      sel('metodo', 'ct-met', 'Método', [{ value: 'hinton', label: 'Una cápsula de 24 y placa al quinto día' }, { value: 'metcalf', label: '24 al día por 3 días, placas en los días 4 y 7' }]),
      op('quedan', 'ct-que', 'Marcadores que quedan (sumar las dos placas si son dos)', 'ej. 12'),
      chk('anorrectal', 'ct-ano', 'Ya se descartó disinergia'),
      chk('farmacos', 'ct-far', 'Tomó laxantes u opioides durante el estudio')
    ],
    compute: v => transito(v),
    format: r => formatear(r, 'Bharucha y Wald 2019. Suspender antes los fármacos que aceleran o frenan el colon.'),
    fragment: r => r.titulo
  },
  {
    key: 'cstFuncion', title: 'Índice de función intestinal (opioides)', accent: C_NARANJA,
    subtitle: 'Tres preguntas sobre los últimos 7 días',
    incompleteMsg: 'Escribe las tres respuestas, de 0 a 100.',
    fields: [
      op('facilidad', 'cf-fac', 'Dificultad para evacuar (0 fácil, 100 muy difícil)', 'ej. 60'),
      op('incompleta', 'cf-inc', 'Sensación de no terminar (0 nada, 100 muy fuerte)', 'ej. 50'),
      op('juicio', 'cf-jui', 'Qué tan estreñida se siente la persona (0 a 100)', 'ej. 70'),
      op('previo', 'cf-pre', 'Índice anterior (opcional)', 'ej. 65', '0.1'),
      chk('laxante', 'cf-lax', 'Ya toma laxante diario bien dosificado')
    ],
    compute: v => funcionIntestinal(v),
    format: r => formatear(r, 'Promedio de las tres respuestas. Squeo 2024 y Portincasa 2025.'),
    fragment: r => r.titulo
  },
  {
    key: 'cstOgilvie', title: 'Colon dilatado sin obstrucción: qué hacer', accent: C_ROJO,
    subtitle: 'Pseudoobstrucción aguda (Ogilvie)',
    incompleteMsg: 'Escribe el diámetro del ciego o marca peritonitis.',
    fields: [
      op('ciego', 'co-cie', 'Diámetro del ciego, en cm', 'ej. 10', '0.1'),
      op('horas', 'co-hor', 'Horas de evolución con medidas generales (opcional)', 'ej. 48'),
      chk('descartada', 'co-des', 'La tomografía descartó obstrucción'),
      chk('contra', 'co-con', 'Obstrucción urinaria, o no hay monitor cardiaco'),
      chk('peritonitis', 'co-per', 'Peritonitis, isquemia o perforación')
    ],
    compute: v => ogilvie(v),
    format: r => formatear(r, 'Resumen de las guías ESGE, ASGE y ASCRS en Vanek 2023.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
