// topics/isquemia-intestinal/calculators.js - siete ayudas para decidir. Las funciones son puras y se exportan para probarlas.
// Umbrales: ESVS 2025 (tipo, plan, isquemia crónica, trombosis venosa, aneurisma), WSES 2022 (tipo y plan),
// Misiakos 2017 y Xu 2021 (colitis), Lakkasani 2022 (intestino corto).

const C_ROJO = '#8c2e3a', C_NARANJA = '#a8562a', C_AMBAR = '#8a6a2e', C_VERDE = '#3f6b52', C_AZUL = '#3d5a73', C_MORADO = '#5a4a7a';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle: detalle.filter(Boolean), ...extra });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const op = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder, required: false });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });
const selOp = (...a) => ({ ...sel(...a), required: false });

// 1. Las cuatro causas de la isquemia aguda. No es una escala: ordena las pistas.
export function tipo(v) {
  if (!v.inicio) return null;
  const xs = [];
  if (v.choque) xs.push(['nomi', 'Isquemia no oclusiva', C_MORADO, 'Choque o vasopresor: corregir la causa y medir la presión del abdomen.']);
  if (v.embolo) xs.push(['embolia', 'Embolia arterial', C_ROJO, 'Hay fuente de émbolos: buscar un coágulo en la parte media de la arteria.']);
  if (v.placa) xs.push(['trombosis', 'Trombosis arterial', C_AMBAR, 'Dolor previo al comer o aterosclerosis: buscar una placa en el origen.']);
  if (v.trombofilia) xs.push(['venosa', 'Trombosis venosa', C_AZUL, 'Riesgo de trombosis: la fase venosa de la tomografía es indispensable.']);
  // El inicio desempata: súbito favorece embolia; de días, trombosis venosa.
  const pref = { subito: 'embolia', horas: 'trombosis', dias: 'venosa' }[v.inicio];
  xs.sort((a, b) => (a[0] === 'nomi' ? -1 : b[0] === 'nomi' ? 1 : (b[0] === pref) - (a[0] === pref)));
  const per = v.peritonitis && '<strong>Peritonitis: avisar a cirugía ya.</strong> La laparotomía no espera.';
  const comun = ['AngioTAC en fase arterial y venosa, sin esperar la creatinina.'];
  if (!xs.length) return R('incierta', 'Sin una causa que destaque', v.peritonitis ? C_ROJO : C_AMBAR, [per, ...comun, 'La falta de factores de riesgo no descarta isquemia si el dolor es intenso y el abdomen está blando.']);
  return R(xs[0][0], 'Pensar primero en: ' + xs[0][1].toLowerCase(), v.peritonitis ? C_ROJO : xs[0][2], [per, ...comun, ...xs.map(x => x[3])], { orden: xs.map(x => x[0]) });
}

// 2. Qué sigue tras la angioTAC.
export function plan(v) {
  if (!v.causa) return null;
  const tras = v.sinVascular && 'Sin cirugía vascular aquí: iniciar tratamiento y trasladar de inmediato.';
  const hep = v.sangrado ? 'Sangrado activo: valorar la heparina con el equipo antes de darla.' : 'Heparina a dosis plena.';
  const abx = 'Antibiótico de amplio espectro, líquidos, ayuno y sonda nasogástrica.';
  if (v.peritonitis) {
    const flujo = { embolia: 'Embolectomía abierta antes de resecar.', trombosis: 'Stent retrógrado o puente antes de resecar.', nomi: 'Resecar lo muerto y seguir corrigiendo el choque.', venosa: 'Resección mínima. Heparina en cuanto se pueda.' }[v.causa];
    return R('laparotomia', 'Laparotomía sin demora', C_ROJO, [flujo, hep, abx, 'Si está inestable: no unir el intestino. Nueva revisión en 24 a 48 horas.', v.compartimental && 'Presión alta en el abdomen: dejarlo abierto.', tras]);
  }
  if (v.compartimental) return R('descompresion', 'Descompresión urgente del abdomen', C_ROJO, ['Síndrome compartimental: la presión no deja pasar la sangre.', 'Corregir la causa del choque al mismo tiempo.', hep, abx, tras]);
  if (v.causa === 'embolia') return R('cateter', 'Abrir la arteria: aspirar el coágulo', C_NARANJA, ['Por catéter primero, si hay experiencia. Si no: embolectomía abierta.', hep, abx, 'Vigilar el abdomen: la peritonitis cambia el plan.', tras]);
  if (v.causa === 'trombosis') return R('stent', 'Abrir la arteria: stent', C_NARANJA, ['Por catéter primero. Puente si no es posible.', hep, abx, 'Vigilar el abdomen: la peritonitis cambia el plan.', tras]);
  if (v.causa === 'nomi') return R('causa', 'Corregir la causa del bajo flujo', C_MORADO, ['Volumen, gasto cardiaco y foco de sepsis. Bajar el vasopresor en cuanto se pueda.', 'Medir la presión intraabdominal.', hep, abx, 'Vasodilatador por catéter, donde haya experiencia.', tras]);
  return R('anticoagular', 'Heparina y vigilancia', C_AZUL, [hep, 'No operar de entrada.', 'Si empeora con heparina: trombólisis o trombectomía por catéter.', 'Antibiótico solo con infección o perforación.', 'Buscar la causa.', tras]);
}

// 3. Modelo de predicción de isquemia mesentérica crónica (ESVS 2025, tabla 4).
export function cronica(v) {
  const C = { menos50: 0, m50: 4, m70a: 11, m70l: 9 }, S = { menos50: 0, m50: 4, m70: 10 };
  if (!(v.celiaco in C) || !(v.ams in S)) return null;
  const total = (v.peso ? 5 : 0) + (v.cv ? 2 : 0) + C[v.celiaco] + S[v.ams];
  const [clave, p, color] = total >= 19 ? ['alta', 92, C_ROJO] : total >= 6 ? ['media', 45, C_NARANJA] : ['baja', 19, C_VERDE];
  const sig = { alta: 'Presentar al equipo vascular para revascularizar. Terminar de excluir otras causas.', media: 'Discutir en equipo. Una prueba funcional ayuda, donde la haya.', baja: 'Buscar otra causa. No queda descartada: 1 de cada 5 la tiene.' }[clave];
  return R(clave, `${total} puntos: probabilidad de ${p} %`, color, [
    sig,
    v.reposo && '<strong>Dolor en reposo: riesgo de infarto.</strong> Revascularizar con urgencia, sin esperar el puntaje.',
    v.celiaco === 'm70l' && 'Compresión por el ligamento: no poner stent antes de liberarlo.'], { total, prob: p });
}

// 4. Duración de la anticoagulación tras la trombosis venosa mesentérica.
export function venosa(v) {
  if (!v.causa) return null;
  const s = v.sangrado && 'Riesgo alto de sangrado: decidir con hematología y revisar cada 3 meses.';
  const saf = v.saf && 'Síndrome antifosfolípido: warfarina. Ver «Síndrome antifosfolípido y síndrome de Sjögren».';
  const cir = v.cirrosis && 'Cirrosis: el fármaco y la dosis dependen de la función del hígado.';
  if (v.causa === 'permanente' || v.recurrente || v.saf) return R('indefinida', 'Anticoagulación indefinida', C_ROJO, ['La causa sigue presente o ya se repitió.', saf, cir, s]);
  if (v.causa === 'ninguna') return R('indefinida', 'Anticoagulación indefinida', C_NARANJA, ['Sin causa encontrada, el riesgo de repetir es mayor.', 'Pedir JAK2 si no se ha hecho.', cir, s]);
  return R('meses', 'De 3 a 6 meses', C_VERDE, ['Causa pasajera ya resuelta: cirugía, infección o pancreatitis.', 'Al terminar, confirmar que la causa ya no está.', cir, s]);
}

// 5. Colitis isquémica: datos que se asocian a mala evolución. No es una escala validada: ACG usa leve, moderada y grave.
export function colitis(v) {
  if (v.sitio === '' || v.sitio == null) return null;
  const malos = [
    v.hombre && 'hombre', num(v.pas) && v.pas < 90 && 'presión sistólica menor de 90', num(v.fc) && v.fc > 100 && 'frecuencia mayor de 100',
    v.dolor && 'dolor sin sangrado', num(v.hb) && v.hb < 12 && 'hemoglobina menor de 12', num(v.leucos) && v.leucos > 15000 && 'leucocitos de más de 15,000',
    num(v.lactato) && v.lactato > 2 && 'lactato alto', v.sitio === 'derecho' && 'solo colon derecho'].filter(Boolean);
  const angio = v.sitio === 'derecho' && 'Solo lado derecho: angioTAC para ver la mesentérica superior.';
  if (v.peritonitis || v.gangrena) return R('cirugia', 'Grave: cirugía urgente', C_ROJO, [v.peritonitis ? 'Peritonitis: no hacer colonoscopia.' : 'Gangrena o aire en la pared o en la vena porta: valorar resección.', 'Líquidos y antibiótico contra gramnegativos y anaerobios.', 'Terapia intensiva.', angio]);
  const n = malos.length;
  if (n > 3 || v.sitio === 'derecho' || v.sitio === 'todo') return R('grave', 'Tratar como grave', C_ROJO, [n > 0 && `Datos presentes (${n}): ${malos.join(', ')}.`, v.sitio === 'todo' && 'Todo el colon afectado: forma fulminante.', 'Hospitalizar, avisar a cirugía y dar antibiótico.', angio, 'Colonoscopia con cuidado, sin preparación agresiva.'], { n });
  if (n > 0) return R('moderada', 'Moderada', C_NARANJA, [`Datos presentes (${n}): ${malos.join(', ')}.`, 'Hospitalizar. Reposo intestinal, líquidos y antibiótico.', 'Colonoscopia en 48 horas.', 'Revisar a las 24 a 48 horas.'], { n });
  return R('leve', 'Leve, con lo que se sabe', C_VERDE, ['Líquidos, reposo intestinal y suspender el fármaco culpable.', 'Colonoscopia en 48 horas.', 'Sin antibiótico de rutina.', 'Si no mejora en 24 a 48 horas: volver a valorar.'], { n });
}

// 6. Aneurisma visceral: tratar o vigilar.
export function aneurisma(v) {
  if (!v.arteria) return null;
  const pda = v.arteria === 'pancreatoduodenal', corte = pda ? 15 : 30;
  if (v.roto) return R('roto', 'Rotura: urgencia vascular', C_ROJO, ['Reanimar y reparar ya, por catéter si es posible.']);
  if (v.infectado) return R('infectado', 'Infectado: cirugía urgente y antibiótico', C_ROJO, ['Sin importar el tamaño.', 'Hemocultivos y buscar endocarditis.']);
  if (v.sintomas) return R('sintomas', 'Con síntomas: reparar', C_ROJO, ['Sin importar el tamaño.', 'De preferencia por catéter.']);
  if (v.embarazo && v.arteria === 'esplenica') return R('embarazo', 'Embarazo o plan de embarazo: valorar tratarlo', C_NARANJA, ['En la esplénica se considera con cualquier tamaño.', 'Si se rompe en el embarazo, muere cerca de 1 de cada 4 madres.', 'Decidir con cirugía vascular y obstetricia.']);
  if (!num(v.mm) || v.mm === 0) return R('falta', 'Falta el diámetro', C_AMBAR, [`El corte para esta arteria es de ${corte} mm.`]);
  const tc = pda && 'Revisar si el tronco celíaco está estrecho.';
  if (v.mm >= corte) return R('tratar', `Desde ${corte} mm: considerar reparar`, C_NARANJA, ['Tiene ' + String(v.mm).replace('.', ',') + ' mm y no da síntomas.', 'De preferencia por catéter, según edad y otras enfermedades.', tc]);
  return R('vigilar', 'Vigilar', C_VERDE, [`Menos de ${corte} mm y sin síntomas.`, 'Imagen cada año por 3 años; después, según el caso.', 'Volver antes si hay dolor.', tc]);
}

// 7. Intestino corto: corte de longitud para dejar la nutrición intravenosa.
export function corto(v) {
  const T = { yeyunostomia: [115, 'sin colon'], yeyunocolon: [60, 'con parte del colon'], ileocolon: [35, 'con válvula ileocecal y colon'] };
  if (!T[v.anatomia] || !num(v.cm) || v.cm === 0) return null;
  const [c, t] = T[v.anatomia];
  const agua = v.anatomia === 'yeyunostomia' ? 'Suero oral a sorbos. Agua sola y jugos: menos de medio litro al día.' : 'Carbohidratos complejos, menos grasa y menos oxalato.';
  const base = ['El intestino se adapta hasta por 2 años: volver a medir la necesidad.', agua, 'B12 si se quitaron más de 60 cm de íleon.'];
  if (v.cm >= 200) return R('no', 'No cumple intestino corto por longitud', C_VERDE, ['La definición es menos de 180 a 200 cm.', 'Si hay diarrea o pierde peso, buscar otra causa.']);
  if (v.cm >= c) return R('posible', 'Es posible dejar la nutrición intravenosa', C_VERDE, [`Quedan ${v.cm} cm, ${t}. El corte es ${c} cm.`, ...base], { corte: c });
  return R('dificil', 'Es probable que la necesite por largo tiempo', C_NARANJA, [`Quedan ${v.cm} cm, ${t}. El corte es ${c} cm.`, ...base, 'Referir a un centro de falla intestinal: teduglutida, volver a unir al colon o trasplante.'], { corte: c });
}

export const calculators = [
  {
    key: 'isqTipo', title: 'Isquemia aguda: ¿cuál de las cuatro?', accent: C_ROJO,
    subtitle: 'Las pistas antes de la angioTAC',
    incompleteMsg: 'Elige cómo empezó.',
    fields: [
      sel('inicio', 'it-ini', '¿Cómo empezó el dolor?', [{ value: 'subito', label: 'De golpe' }, { value: 'horas', label: 'En horas' }, { value: 'dias', label: 'En días' }, { value: 'nosabe', label: 'No se sabe: está sedado' }]),
      chk('embolo', 'it-emb', 'Fibrilación auricular, infarto reciente u otra fuente de émbolos'),
      chk('placa', 'it-pla', 'Aterosclerosis, o meses de dolor al comer'),
      chk('choque', 'it-cho', 'Choque, vasopresores, diálisis o cirugía cardiaca'),
      chk('trombofilia', 'it-tro', 'Trombofilia, cáncer, cirrosis, pancreatitis o trombosis previa'),
      chk('peritonitis', 'it-per', 'Abdomen rígido o rebote')
    ],
    compute: v => tipo(v),
    format: r => formatear(r, 'ESVS 2025 y WSES 2022. Ordena las pistas; no es una escala validada.'),
    fragment: r => r.titulo
  },
  {
    key: 'isqPlan', title: 'Isquemia aguda: qué sigue tras la angioTAC', accent: C_NARANJA,
    subtitle: 'Según la causa y el abdomen',
    incompleteMsg: 'Elige la causa que mostró la tomografía.',
    fields: [
      sel('causa', 'ip-cau', 'Causa', [{ value: 'embolia', label: 'Embolia arterial' }, { value: 'trombosis', label: 'Trombosis arterial' }, { value: 'nomi', label: 'No oclusiva' }, { value: 'venosa', label: 'Trombosis venosa' }]),
      chk('peritonitis', 'ip-per', 'Peritonitis o perforación'),
      chk('compartimental', 'ip-com', 'Síndrome compartimental abdominal'),
      chk('sangrado', 'ip-san', 'Sangrado activo'),
      chk('sinVascular', 'ip-vas', 'No hay cirugía vascular en este hospital')
    ],
    compute: v => plan(v),
    format: r => formatear(r, 'ESVS 2025 y WSES 2022. No sustituye al equipo quirúrgico.'),
    fragment: r => r.titulo
  },
  {
    key: 'isqCronica', title: 'Probabilidad de isquemia mesentérica crónica', accent: C_AMBAR,
    subtitle: 'De 0 a 28 puntos',
    incompleteMsg: 'Elige el grado de estrechez de las dos arterias.',
    fields: [
      chk('peso', 'ic-pes', 'Perdió más de 5 % del peso'),
      chk('cv', 'ic-cv', 'Enfermedad cardiovascular conocida'),
      sel('celiaco', 'ic-cel', 'Tronco celíaco', [{ value: 'menos50', label: 'Menos de 50 %' }, { value: 'm50', label: 'De 50 a 70 %' }, { value: 'm70a', label: 'Más de 70 %, por aterosclerosis' }, { value: 'm70l', label: 'Más de 70 %, por el ligamento arcuato' }]),
      sel('ams', 'ic-ams', 'Arteria mesentérica superior', [{ value: 'menos50', label: 'Menos de 50 %' }, { value: 'm50', label: 'De 50 a 70 %' }, { value: 'm70', label: 'Más de 70 %' }]),
      chk('reposo', 'ic-rep', 'Ya le duele sin comer')
    ],
    compute: v => cronica(v),
    format: r => formatear(r, 'Modelo citado por la ESVS 2025. Para quien ya tiene síntomas compatibles.'),
    fragment: r => r.titulo
  },
  {
    key: 'isqVenosa', title: 'Trombosis venosa mesentérica: cuánto anticoagular', accent: C_AZUL,
    subtitle: 'De 3 a 6 meses, o indefinida',
    incompleteMsg: 'Elige la causa.',
    fields: [
      sel('causa', 'iv-cau', 'Causa', [{ value: 'pasajera', label: 'Pasajera y ya resuelta' }, { value: 'permanente', label: 'Permanente: cáncer activo, trombofilia, mieloproliferativa' }, { value: 'ninguna', label: 'No se encontró' }]),
      chk('recurrente', 'iv-rec', 'No es la primera trombosis'),
      chk('saf', 'iv-saf', 'Síndrome antifosfolípido'),
      chk('cirrosis', 'iv-cir', 'Cirrosis'),
      chk('sangrado', 'iv-san', 'Riesgo alto de sangrado')
    ],
    compute: v => venosa(v),
    format: r => formatear(r, 'ESVS 2025. Warfarina o heparina de bajo peso; el DOAC es alternativa con menos evidencia.'),
    fragment: r => r.titulo
  },
  {
    key: 'isqColitis', title: 'Colitis isquémica: datos de mal pronóstico', accent: C_NARANJA,
    subtitle: 'Leve, moderada o grave',
    incompleteMsg: 'Elige qué parte del colon está afectada.',
    fields: [
      sel('sitio', 'co-sit', 'Sitio', [{ value: 'izquierdo', label: 'Lado izquierdo o por segmentos' }, { value: 'derecho', label: 'Solo el lado derecho' }, { value: 'todo', label: 'Todo el colon' }]),
      chk('peritonitis', 'co-per', 'Peritonitis'),
      chk('gangrena', 'co-gan', 'Gangrena, o aire en la pared o en la vena porta'),
      chk('hombre', 'co-hom', 'Hombre'),
      chk('dolor', 'co-dol', 'Dolor sin sangrado'),
      op('pas', 'co-pas', 'Presión sistólica, en mmHg (opcional)', 'ej. 120'),
      op('fc', 'co-fc', 'Frecuencia cardiaca por minuto (opcional)', 'ej. 80'),
      op('hb', 'co-hb', 'Hemoglobina, en g/dL (opcional)', 'ej. 13', '0.1'),
      op('leucos', 'co-leu', 'Leucocitos por µL (opcional)', 'ej. 9000', '100'),
      op('lactato', 'co-lac', 'Lactato, en mmol/L (opcional)', 'ej. 1.2', '0.1')
    ],
    compute: v => colitis(v),
    format: r => formatear(r, 'Datos de Misiakos 2017 y Xu 2021. Agrupa factores; no es una escala validada.'),
    fragment: r => r.titulo
  },
  {
    key: 'isqAneurisma', title: 'Aneurisma visceral: ¿tratar o vigilar?', accent: C_MORADO,
    subtitle: 'Según la arteria y el diámetro',
    incompleteMsg: 'Elige la arteria.',
    fields: [
      sel('arteria', 'ia-art', 'Arteria', [{ value: 'esplenica', label: 'Esplénica' }, { value: 'hepatica', label: 'Hepática' }, { value: 'celiaco', label: 'Tronco celíaco' }, { value: 'mesenterica', label: 'Mesentérica superior' }, { value: 'pancreatoduodenal', label: 'Pancreatoduodenal' }]),
      op('mm', 'ia-mm', 'Diámetro, en mm', 'ej. 22'),
      chk('sintomas', 'ia-sin', 'Causa síntomas'),
      chk('infectado', 'ia-inf', 'Infectado (micótico)'),
      chk('roto', 'ia-rot', 'Roto'),
      chk('embarazo', 'ia-emb', 'Embarazo, o planea embarazarse')
    ],
    compute: v => aneurisma(v),
    format: r => formatear(r, 'ESVS 2025. Para aneurisma verdadero; el pseudoaneurisma se trata distinto.'),
    fragment: r => r.titulo
  },
  {
    key: 'isqCorto', title: 'Intestino corto: ¿podrá dejar la nutrición intravenosa?', accent: C_VERDE,
    subtitle: 'Según lo que quedó',
    incompleteMsg: 'Elige qué se conservó y escribe los centímetros.',
    fields: [
      sel('anatomia', 'ix-ana', '¿Qué se conservó?', [{ value: 'yeyunostomia', label: 'Yeyuno a la piel, sin colon' }, { value: 'yeyunocolon', label: 'Yeyuno unido a parte del colon' }, { value: 'ileocolon', label: 'Íleon, válvula y colon completo' }]),
      op('cm', 'ix-cm', 'Intestino delgado que queda, en cm', 'ej. 90')
    ],
    compute: v => corto(v),
    format: r => formatear(r, 'Lakkasani 2022. Orienta: también cuentan la edad y la función de lo que queda.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
