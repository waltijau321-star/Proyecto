// topics/pruebas-hepaticas-ictericia/calculators.js - patrón del panel, tipo de bilirrubina, fosfatasa, ALT de más de 1000 y músculo.
// Fuentes: ver bibliografia[] de content.js. pfhPanel: [1], [2], [17]. pfhBili: [1], [3], [9]. pfhFosfatasa: [1], [18], [19].
// pfhMil: [5]. pfhMusculo: [6], [7]. El corte de fracción directa de 20 % es una convención y se dice en pantalla.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));
const uno = x => (Math.round(x * 10) / 10).toString();
const revisa = (titulo, d) => ({ nivel: 'revisar', titulo, color: C_AMBAR, detalle: [d] });
const res = (nivel, titulo, color, detalle, extra = {}) => ({ nivel, titulo, color, detalle, ...extra });
const n = (name, id, label, row, extra = {}) => ({ name, id, label, type: 'number', min: 0, step: 'any', row, ...extra });

// mg/dL por 17.1 = µmol/L
export const aMgdl = (x, unidad) => (unidad === 'umol' ? x / 17.1 : x);

export function leerPanel(v) {
  const [alt, altL, fa, faL] = [v.alt, v.altL, v.fa, v.faL].map(num);
  const ast = num(v.ast), bt = num(v.bt), inr = num(v.inr);
  if ([alt, altL, fa, faL].some(x => x == null || x <= 0)) return null;
  if (altL < 10 || altL > 100) return revisa('Revisa el límite de la ALT', 'Suele estar entre 19 y 60 U/L. Es el que imprime tu laboratorio.');
  if (faL < 60 || faL > 500) return revisa('Revisa el límite de la fosfatasa', 'Suele estar entre 100 y 150 U/L en adultos.');
  if (inr != null && (inr < 0.5 || inr > 20)) return revisa('Revisa el INR', 'Lo normal es alrededor de 1.');
  const a = alt / altL, f = fa / faL, R = a / f;
  const d = [`ALT: ${uno(a)} × su límite. Fosfatasa: ${uno(f)} × su límite.`];
  const falta = [];
  if (bt == null) falta.push('bilirrubina');
  if (inr == null) falta.push('INR');
  const cierre = falta.length ? [`Falta ${falta.join(' e ')} para saber si es urgente.`] : [];
  const rel = ast != null && ast > 0 ? ast / alt : null;
  const relacion = [];
  if (rel != null && (ast > altL || a > 1)) {
    if (rel > 2) relacion.push(alt > 500 ? `AST/ALT ${uno(rel)}, pero con ALT de más de 500 no culpes solo al alcohol. Pide CK.` : `AST/ALT ${uno(rel)}: alcohol o músculo. Pide CK.`);
    else if (rel > 1) relacion.push(`AST/ALT ${uno(rel)}: puede ser cirrosis, alcohol o músculo.`);
  }
  const alta = a > 1 || f > 1 || (ast != null && ast > altL);
  const patron = R >= 5 ? 'hepatocelular' : R <= 2 ? 'colestásico' : 'mixto';
  const extra = { R: Math.round(R * 10) / 10, patron };
  if (v.enc) {
    if (inr != null && inr >= 1.5) return res('falla', 'Falla hepática: al hospital ya', C_ROJO, ['Confusión con INR de 1.5 o más. Si no tenía cirrosis, es falla hepática aguda.', 'Glucosa, paracetamol y llamada al centro de trasplante.', 'Acetilcisteína si pudo ser paracetamol.', ...d], extra);
    return res('confuso', 'Está confundido: valorar hoy', C_ROJO, [inr == null ? 'Falta el INR: pídelo ya.' : 'El INR es menor de 1.5. Busca también glucosa, infección, fármacos y sangrado.', ...d], extra);
  }
  if (inr != null && inr >= 1.5) return res('inr', 'INR alargado: valorar hoy', C_ROJO, ['¿Toma anticoagulante? ¿Le falta vitamina K?', 'Vitamina K y repetir. Si no corrige, es el hígado.', 'Vigilar la conciencia.', ...d], extra);
  if (!alta) {
    if (bt != null && bt > 1.2) return res('solobili', 'Solo subió la bilirrubina', C_AMBAR, ['Separa la directa de la indirecta y usa la herramienta de bilirrubina.', ...cierre.slice(0, 1)]);
    return res('normal', 'Enzimas dentro de su límite', C_VERDE, ['No descarta cirrosis ni hepatitis C. Si hay factores de riesgo, estudiar igual.', ...cierre]);
  }
  if (bt != null && bt >= 3) d.unshift('Tiene ictericia: ultrasonido e INR hoy.');
  if (a <= 1 && f <= 1) return res('ast', 'Solo subió la AST', C_AMBAR, ['Pide CK. Piensa en músculo, corazón, hemólisis y alcohol.', 'Si dura años y todo es normal: macro-AST.', ...cierre]);
  if (a <= 1) return res('fa', 'Solo subió la fosfatasa', C_AMBAR, ['Pide GGT: alta es hígado, normal es hueso o placenta.', ...d, ...cierre], extra);
  const que = patron === 'hepatocelular'
    ? 'Virus, hígado graso, alcohol, fármacos y autoinmune. Ultrasonido.'
    : patron === 'colestásico' ? 'Ultrasonido primero. Conductos normales: antimitocondriales y revisar fármacos.'
      : 'Estudia las dos cosas: ultrasonido, virus, autoanticuerpos y fármacos.';
  if (alt > 1000) d.push('ALT de más de 1000: se estudia hoy.');
  return res(patron, `Patrón ${patron} (R = ${uno(R)})`, bt != null && bt >= 3 || alt > 1000 ? C_ROJO : C_AZUL, [...d, que, ...relacion, ...cierre], extra);
}

export function tipoBilirrubina(v) {
  const t0 = num(v.bt), d0 = num(v.bd);
  if (t0 == null || d0 == null || !v.enz || !v.hem) return null;
  if (d0 > t0) return revisa('Revisa los números', 'La directa no puede ser mayor que la total.');
  const t = aMgdl(t0, v.uni), dir = aMgdl(d0, v.uni);
  if (t > 60) return revisa('Revisa la unidad', '¿Está en µmol/L? 17.1 µmol/L son 1 mg/dL.');
  if (t <= 1.2) return res('normal', 'Bilirrubina normal', C_VERDE, ['Hasta 1.2 mg/dL (21 µmol/L) en la mayoría de los laboratorios.']);
  const ind = t - dir, frac = dir / t, pct = Math.round(frac * 100);
  const base = [`Directa: ${pct} % de la total. Indirecta: ${uno(ind)} mg/dL.`];
  const extra = { pct, ind };
  if (frac >= 0.5) {
    if (v.enz === 'altas') return res('directa', 'Sube la directa: hígado o vía biliar', C_ROJO, [...base, 'Ultrasonido hoy o mañana, e INR.', 'Con fiebre: colangitis, es una urgencia.', 'Conductos dilatados: cálculo o tumor. Normales: hepatitis, fármacos, cirrosis.'], extra);
    return res('directasola', 'Sube la directa con enzimas normales', C_AMBAR, [...base, 'Hospitalizado o enfermo: busca sepsis.', 'Sano y desde joven: Dubin-Johnson o Rotor, que son benignos.', 'Un ultrasonido de todos modos.'], extra);
  }
  if (frac > 0.2) return res('mixta', 'Mezcla de las dos', C_AMBAR, [...base, 'No la llames Gilbert todavía.', v.enz === 'altas' ? 'Con enzimas altas, estudia el hígado y pide ultrasonido.' : 'Repítela en ayuno, con enzimas y datos de hemólisis.', ...(v.hem === 'si' ? ['Hay hemólisis: estúdiala también.'] : [])], extra);
  if (v.hem === 'si') return res('hemolisis', 'Sube la indirecta: hemólisis', C_ROJO, [...base, 'Frotis, reticulocitos, LDH, haptoglobina y Coombs.', '¿Transfusión o hematoma reciente?', ...(v.enz === 'altas' ? ['La hemólisis sube la AST. Si también subió la ALT, estudia el hígado.'] : [])], extra);
  if (v.enz === 'altas') return res('indirectaenz', 'Sube la indirecta, pero las enzimas no son normales', C_AMBAR, [...base, 'No es solo Gilbert. Piensa en corazón congestivo, cirrosis y músculo.', ...(v.hem === 'nose' ? ['Busca hemólisis.'] : [])], extra);
  if (v.hem === 'nose') return res('faltahem', 'Falta descartar hemólisis', C_AMBAR, [...base, 'Biometría, reticulocitos, LDH y haptoglobina.', 'Si son normales, lo más probable es Gilbert.'], extra);
  if (ind * 17.1 > 40) return res('gilbertalta', '¿Gilbert? Es más alta de lo habitual', C_AMBAR, [...base, 'La indirecta pasa de 40 µmol/L (2.3 mg/dL).', '¿Ayuno, infección o fármacos como atazanavir? Repítela sin eso.', 'Si sigue así: Crigler-Najjar u otra causa. Prueba genética.'], extra);
  return res('gilbert', 'Probable síndrome de Gilbert', C_VERDE, [...base, 'Es benigno. No necesita tratamiento ni más estudios.', 'Sube con ayuno, desvelo, infección o ejercicio.'], extra);
}

export function rutaFosfatasa(v) {
  const { ggt, ctx, us } = v;
  if (!ggt || !ctx || !us) return null;
  if (ggt === 'no') return res('pedir', 'Pide la GGT', C_AMBAR, ['Es lo que separa hígado de hueso.', ...(ctx === 'emb' ? ['En el embarazo la fosfatasa sube por la placenta: es normal.'] : ctx === 'crece' ? ['En quien crece, la fosfatasa alta es normal.'] : [])]);
  if (ggt === 'normal') {
    if (ctx === 'emb') return res('placenta', 'Viene de la placenta', C_VERDE, ['Es normal en el embarazo.', '¿Comezón? Pide ALT y ácidos biliares aunque la GGT sea normal.']);
    if (ctx === 'crece') return res('crecimiento', 'Es el crecimiento', C_VERDE, ['No necesita estudio si se siente bien.', 'La enfermedad de la bilis en jóvenes a veces no sube la GGT: con ictericia o comezón, estudiar.']);
    return res('hueso', 'Probablemente viene del hueso', C_AMBAR, ['Vitamina D, calcio, fósforo y hormona paratiroidea.', 'Dolor óseo, fractura o cáncer: imagen del hueso.', 'Adulto mayor sin síntomas: también enfermedad de Paget.']);
  }
  if (us === 'no') return res('us', 'Viene del hígado: pide ultrasonido', C_AZUL, ['La pregunta es si los conductos están dilatados.', 'Mientras, revisa fármacos y suplementos.', ...(ctx === 'emb' ? ['En el embarazo la GGT no sube sola: habla con obstetricia.'] : [])]);
  if (us === 'dil') return res('dilatados', 'Conductos dilatados: hay algo tapado', C_ROJO, ['Colangiorresonancia para ver qué y dónde. CPRE para destapar.', 'Con fiebre o confusión: colangitis, drenaje urgente.', 'Sin dolor y con pérdida de peso: buscar tumor.']);
  if (us === 'masa') return res('masa', 'Hay una lesión en el hígado', C_ROJO, ['Estudiarla con tomografía o resonancia.', 'Metástasis, abscesos y tumores del hígado dan este patrón.']);
  return res('intra', 'Colestasis con conductos normales', C_AZUL, [...(ctx === 'emb' ? ['Embarazada con comezón: ácidos biliares y obstetricia.'] : []), 'Fármacos primero.', 'Antimitocondriales y antinucleares: colangitis biliar primaria.', 'Negativos, o con enfermedad inflamatoria intestinal: colangiorresonancia.', '¿Cuello con venas llenas? Corazón.']);
}

export function causaMil(v) {
  const alt = num(v.alt);
  if (alt == null) return null;
  if (alt <= 1000) return res('menor', 'No pasa de 1000', C_AMBAR, ['Usa «Lee el panel». Las causas son muchas más.']);
  const d = [];
  if (v.shock) d.push('<strong>Isquemia:</strong> corrige la presión y el oxígeno. Es la causa más frecuente en el hospital.');
  if (v.farmaco) d.push('<strong>Fármaco o tóxico:</strong> nivel de paracetamol y acetilcisteína sin esperar si pudo haber sido.');
  if (v.biliar) d.push('<strong>Vía biliar:</strong> ultrasonido hoy. Un cálculo puede subir la ALT así.');
  if (v.virus) d.push('<strong>Virus:</strong> hepatitis A, B, C (con RNA) y E.');
  if (v.musculo) d.push('<strong>Músculo:</strong> CK.');
  if (v.emb) d.push('<strong>Embarazo:</strong> presión, plaquetas, glucosa y obstetricia hoy.');
  const comunes = 'A todos: INR, bilirrubina, glucosa, paracetamol, virus y ultrasonido.';
  if (v.grave) return res('grave', 'Confuso o con INR de 1.5 o más: terapia intensiva', C_ROJO, ['Avisa al centro de trasplante.', ...d, comunes]);
  if (!d.length) return res('sinpista', 'Sin una pista clara', C_AMBAR, [comunes, 'En hospitales: isquemia 44 %, fármacos 19 %, vía biliar 16 %, virus 7 %.', 'Si todo sale negativo: autoinmune y Wilson.']);
  return res('pista', d.length === 1 ? 'Empieza por aquí' : 'Hay más de una causa posible', C_ROJO, [...d, comunes], { pistas: d.length });
}

export function musculoOHigado(v) {
  const [ast, alt, ck] = [v.ast, v.alt, v.ck].map(num), ckL = num(v.ckL) || 200;
  if (ast == null || alt == null || ck == null || !v.hep || ast <= 0 || alt <= 0) return null;
  const rel = ast / alt, veces = ck / ckL;
  const d = [`CK: ${uno(veces)} × su límite. AST/ALT ${uno(rel)}.`];
  const extra = { veces };
  if (veces >= 5) {
    if (v.hep === 'altas') return res('ambos', 'Hay músculo, y quizá también hígado', C_ROJO, [...d, 'La GGT y la bilirrubina no suben por el músculo.', 'Estudia los dos: líquidos y creatinina, y ultrasonido con virus.'], extra);
    return res('musculo', 'Parece músculo', C_ROJO, [...d, 'Potasio, creatinina y líquidos: es rabdomiólisis si hay lesión muscular.', 'Pregunta por ejercicio, caída, estatina y convulsiones.', 'No hace falta estudiar el hígado si todo baja. La ALT tarda más: dos o tres semanas.', ...(rel < 1 ? ['La ALT gana a la AST: puede ser la fase tardía. Repite en unos días.'] : [])], extra);
  }
  if (veces > 1) return res('dudoso', 'La CK está alta, pero poco', C_AMBAR, [...d, '¿Pasaron más de 4 o 5 días de la lesión? La CK baja antes que las transaminasas.', 'Repite las dos en una semana, sin ejercicio.', ...(v.hep === 'altas' ? ['Con GGT o bilirrubina altas, estudia el hígado ya.'] : [])], extra);
  if (v.hep === 'altas') return res('higado', 'Es el hígado o la vía biliar', C_AZUL, [...d, 'Sigue con «Lee el panel» y ultrasonido.'], extra);
  return res('nomusculo', 'No parece músculo', C_AZUL, [...d, 'Estudia el hígado.', 'Si solo está alta la AST y lleva mucho tiempo: macro-AST.', 'Una CK normal no descarta una lesión de hace más de una semana.'], extra);
}

export const calculators = [
  {
    key: 'pfhPanel',
    title: 'Lee el panel hepático',
    accent: '#8a4a2e',
    subtitle: 'Valor R, relación AST/ALT y urgencia',
    incompleteMsg: 'Escribe la ALT, la fosfatasa y el límite de cada una.',
    fields: [
      n('alt', 'phAlt', 'ALT (U/L)', 'a'), n('altL', 'phAltL', 'Su límite', 'a'),
      n('fa', 'phFa', 'Fosfatasa (U/L)', 'b'), n('faL', 'phFaL', 'Su límite', 'b'),
      n('ast', 'phAst', 'AST, opcional', 'c', { required: false }), n('bt', 'phBt', 'Bilirrubina total (mg/dL), opcional', 'c', { required: false }),
      n('inr', 'phInr', 'INR, opcional', 'd', { required: false }),
      { name: 'enc', id: 'phEnc', label: 'Confuso, somnoliento o con asterixis', type: 'checkbox' }
    ],
    compute: leerPanel,
    format: r => formatear(r, 'Guía británica, 2018, y guía estadounidense de daño por fármacos, 2021. El patrón se saca con el primer resultado alterado.')
  },
  {
    key: 'pfhBili',
    title: '¿Qué bilirrubina subió?',
    accent: '#8a6a1f',
    subtitle: 'Hemólisis, Gilbert o vía biliar',
    incompleteMsg: 'Escribe total y directa, y contesta las dos preguntas.',
    fields: [
      { name: 'uni', id: 'phBuU', label: 'Unidad', type: 'select', options: ops([['mg', 'mg/dL'], ['umol', 'µmol/L']]) },
      n('bt', 'phBuT', 'Total', 'a'), n('bd', 'phBuD', 'Directa', 'a'),
      { name: 'enz', id: 'phBuE', label: 'ALT, fosfatasa y GGT', type: 'select', options: ops([['', 'Elegir'], ['normales', 'Normales'], ['altas', 'Alguna alta']]) },
      { name: 'hem', id: 'phBuH', label: 'Anemia, reticulocitos o LDH altos, haptoglobina baja', type: 'select', options: ops([['', 'Elegir'], ['no', 'No, ya se buscó'], ['si', 'Sí'], ['nose', 'No se ha buscado']]) }
    ],
    compute: tipoBilirrubina,
    format: r => formatear(r, 'Guía británica, 2018. El corte de 20 % de fracción directa es una convención, no viene de un estudio.')
  },
  {
    key: 'pfhFosfatasa',
    title: 'Fosfatasa alcalina alta',
    accent: '#3f6b52',
    subtitle: '¿Hígado o hueso? ¿Y luego?',
    incompleteMsg: 'Contesta las tres preguntas.',
    fields: [
      { name: 'ggt', id: 'phFoG', label: 'GGT', type: 'select', options: ops([['', 'Elegir'], ['alta', 'Alta'], ['normal', 'Normal'], ['no', 'No se ha medido']]) },
      { name: 'ctx', id: 'phFoC', label: 'Paciente', type: 'select', options: ops([['', 'Elegir'], ['adulto', 'Adulto'], ['emb', 'Embarazada'], ['crece', 'Todavía crece']]) },
      { name: 'us', id: 'phFoU', label: 'Ultrasonido', type: 'select', options: ops([['', 'Elegir'], ['no', 'No se ha hecho'], ['dil', 'Conductos dilatados'], ['normal', 'Conductos normales'], ['masa', 'Lesión en el hígado']]) }
    ],
    compute: rutaFosfatasa,
    format: r => formatear(r, 'Guías británicas de pruebas hepáticas, 2018, y de colangitis biliar primaria, 2018.')
  },
  {
    key: 'pfhMil',
    title: 'ALT de más de 1000',
    accent: '#8c2e3a',
    subtitle: 'Qué buscar hoy',
    incompleteMsg: 'Escribe la ALT.',
    fields: [
      { name: 'alt', id: 'phMiA', label: 'ALT (U/L)', type: 'number', min: 0, step: 1 },
      ...[['shock', 'Hipotensión, choque o hipoxia reciente'], ['farmaco', 'Paracetamol, fármaco nuevo, hierbas o drogas'], ['biliar', 'Dolor en hipocondrio derecho o vesícula con cálculos'], ['virus', 'Viaje, contacto, drogas inyectadas o pareja con hepatitis'], ['musculo', 'Ejercicio intenso, caída o dolor muscular'], ['emb', 'Embarazo o parto reciente'], ['grave', 'Confusión o INR de 1.5 o más']].map(([name, label], i) => ({ name, id: 'phMi' + i, label, type: 'checkbox' }))
    ],
    compute: causaMil,
    format: r => formatear(r, 'Lista de elaboración propia. Frecuencias de Con et al., 2020: 287 pacientes de hospital, no de consulta.')
  },
  {
    key: 'pfhMusculo',
    title: '¿Músculo o hígado?',
    accent: '#5a4a7a',
    subtitle: 'CK contra transaminasas',
    incompleteMsg: 'Escribe AST, ALT y CK, y contesta la pregunta.',
    fields: [
      n('ast', 'phMuS', 'AST (U/L)', 'a'), n('alt', 'phMuL', 'ALT (U/L)', 'a'),
      n('ck', 'phMuC', 'CK (U/L)', 'b'), n('ckL', 'phMuK', 'Límite de CK (200 si no lo escribes)', 'b', { required: false }),
      { name: 'hep', id: 'phMuH', label: 'GGT, fosfatasa o bilirrubina', type: 'select', options: ops([['', 'Elegir'], ['normales', 'Normales'], ['altas', 'Alguna alta']]) }
    ],
    compute: musculoOHigado,
    format: r => formatear(r, 'Lim, 2020, y Han et al., 2022. CK de 5 veces el límite es el corte habitual de rabdomiólisis.')
  }
];
