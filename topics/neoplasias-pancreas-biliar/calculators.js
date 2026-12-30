// topics/neoplasias-pancreas-biliar/calculators.js - diez ayudas para decidir. Las funciones son puras y se exportan para probarlas.
// Umbrales: END-PAC 2018, ESMO-Asia páncreas 2025, ESMO 2025 (metástasis y vía biliar), BSG 2023, consenso italiano 2024 (drenaje),
// RAND/UCLA 2020 (stent), guía europea de quistes 2018 y Kioto (crecimiento), SEOM 2025 (Bismuth), Brasil 2020 (vesícula).

const C_ROJO = '#8c3a34', C_NARANJA = '#a8562a', C_AMBAR = '#8a6a2e', C_VERDE = '#3f6b52', C_AZUL = '#3d5a73', C_MORADO = '#5a4a7a';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle: detalle.filter(Boolean), ...extra });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const op = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder, required: false });
const nu = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });
const selOp = (...a) => ({ ...sel(...a), required: false });
const o = (value, label) => ({ value, label });

// 1. END-PAC (Sharma 2018). Glucosa en mg/dL; peso en kg.
export function endpac(v) {
  const { edad, pesoAntes, pesoAhora, gluAntes, gluAhora } = v;
  if (![edad, pesoAntes, pesoAhora, gluAntes, gluAhora].every(num) || !pesoAntes || !pesoAhora || !gluAntes || !gluAhora) return null;
  if (edad < 50) return R('edad', 'El puntaje no aplica', C_AMBAR, ['Se validó desde los 50 años.', 'Si hay pérdida de peso o dolor, estudiar el páncreas por la clínica.']);
  if (gluAhora < 126) return R('sin', 'Todavía no hay diabetes por glucosa en ayunas', C_AMBAR, ['El puntaje se usa cuando la glucosa llega a 126 mg/dL.']);
  if (gluAntes >= 126) return R('previa', 'La diabetes no es nueva', C_AMBAR, ['Hace un año la glucosa ya era de 126 mg/dL o más: el puntaje no aplica.', 'Una diabetes que se descontrola sin causa también puede ser cáncer: valorar una TAC.']);
  const cat = g => g < 100 ? 1 : g < 110 ? 2 : g < 126 ? 3 : g <= 160 ? 4 : 5;
  const a = cat(gluAhora) - cat(gluAntes);
  const d = Math.round((pesoAhora - pesoAntes) * 10) / 10;
  const b = d <= -6 ? 6 : d <= -4 ? 4 : d <= -2 ? 2 : d < 2 ? 0 : d < 4 ? -2 : d < 6 ? -4 : -6;
  const c = edad < 60 ? -1 : edad < 70 ? 0 : 1;
  const total = a + b + c;
  const sumas = [`Glucosa: ${a}. Peso (${d > 0 ? '+' : ''}${d} kg): ${b}. Edad: ${c}.`];
  if (total >= 3) return R('alto', `END-PAC ${total}: riesgo alto`, C_ROJO, [...sumas, 'Cerca de 3.6 % tiene cáncer de páncreas en los siguientes 3 años.', 'Pedir TAC del páncreas en varias fases o ultrasonido endoscópico.', 'Antes, descartar corticoides y otra enfermedad que explique la pérdida de peso.'], { total });
  if (total >= 1) return R('medio', `END-PAC ${total}: riesgo intermedio`, C_AMBAR, [...sumas, 'Cerca de 0.5 % en 3 años.', 'Vigilar peso y glucosa. Repetir si sigue adelgazando.'], { total });
  return R('bajo', `END-PAC ${total}: riesgo bajo`, C_VERDE, [...sumas, 'Tratar como diabetes tipo 2.', 'El puntaje no sustituye a la clínica: con ictericia o dolor, estudiar igual.'], { total });
}

// 2. ¿Se puede operar? Categoría anatómica del informe más biología y condición (IAP).
export function operar(v) {
  if (v.metastasis) return R('meta', 'Con metástasis: no se opera', C_MORADO, ['Biopsia, KRAS en el tumor y BRCA en sangre.', 'Quimioterapia según el estado general: ver la calculadora de primera línea.']);
  if (!v.tac) return null;
  const bio = [], ca = num(v.ca) && v.ca > 500;
  if (ca) bio.push('B, biología: CA 19-9 mayor de 500 U/mL.' + (v.ictericia ? ' Con ictericia puede ser falso: repetir ya drenado.' : ''));
  if (v.ganglio) bio.push('B, biología: ganglio positivo por biopsia o PET.');
  if (v.ecog) bio.push('C, condición: ECOG de 2 o más.');
  if (v.tac === 'avanzado') return R('avanzado', 'Localmente avanzado', C_NARANJA, ['Biopsia y hasta 6 meses de quimioterapia combinada.', 'Equipo cada 2 a 3 meses: ¿ya se puede explorar?', ...bio]);
  if (v.tac === 'limite' || bio.length) return R('limite', 'En el límite', C_AMBAR, [v.tac === 'limite' && 'A, anatomía: toca los vasos en la TAC.', ...bio, 'Biopsia y quimioterapia de inducción antes de operar.', 'Se explora si no creció, bajó el CA 19-9 y el paciente mejoró.']);
  return R('resecable', 'Se puede operar', C_VERDE, ['Resonancia del hígado antes de la cirugía.', 'Cirugía en un centro con experiencia. Después, 6 meses de quimioterapia.', 'La TAC debe tener menos de 4 semanas.']);
}

// 3. Metástasis, primera línea. Bilirrubina en veces el límite normal.
export function metastasis(v) {
  if (!v.ecog) return null;
  if (v.ecog === 'e34') return R('sintomas', 'Tratar los síntomas', C_AMBAR, ['Con ECOG 3 o 4 la quimioterapia hace más daño que bien.', 'Dolor, enzimas, stent si hay ictericia y apoyo paliativo.', 'Si el mal estado se debe a algo que se corrige (ictericia, infección), corregirlo y volver a valorar.']);
  if (!num(v.bili)) return null;
  const br = v.brca && 'BRCA: usar un esquema con platino. Si responde, olaparib de mantenimiento.';
  if (v.ecog === 'e01') {
    if (v.bili >= 1.5) return R('drenar', 'Primero bajar la bilirrubina', C_NARANJA, ['Está en 1.5 veces el límite normal o más: los esquemas intensos no son seguros.', 'Drenar y volver a calcular.', br]);
    return R('intenso', 'FOLFIRINOX o NALIRIFOX', C_VERDE, ['Son las dos opciones que la ESMO pone primero.', 'Gemcitabina con nab-paclitaxel: si se teme la toxicidad digestiva o no aguanta tres fármacos.', br, 'Revisar cada 8 a 12 semanas.']);
  }
  if (!num(v.kps)) return null;
  if (v.kps >= 70 && v.bili <= 1.5) return R('gn', 'Gemcitabina con nab-paclitaxel', C_AZUL, ['ECOG 2 con Karnofsky de 70 o más y bilirrubina aceptable.', br, 'Revisar cada 8 a 12 semanas.']);
  return R('gem', 'Gemcitabina sola', C_AZUL, [v.bili > 1.5 && 'Bilirrubina alta: drenar antes y volver a valorar.', v.kps < 70 && 'Karnofsky menor de 70.', 'S-1 es la alternativa donde se tenga.', br]);
}

// 4. Drenaje. 250 µmol/L = 14.6 mg/dL.
export function drenaje(v) {
  if (!v.sitio || !v.plan) return null;
  const hiliar = v.sitio === 'hiliar';
  const como = hiliar
    ? ['Resonancia con colangiografía y centro hepatobiliar antes de instrumentar.', v.plan === 'paliativo' ? 'Drenar más de la mitad del hígado que sirve.' : 'Drenar primero el lado que va a quedar.']
    : [v.plan === 'cirugia' ? 'Stent metálico; de plástico si la espera será corta.' : 'Stent metálico cubierto por CPRE. Si falla, ultrasonido endoscópico antes que por la piel.'];
  if (v.colangitis) return R('urgente', 'Drenar pronto: hay colangitis', C_ROJO, ['Antibiótico y hemocultivos ahora.', ...como]);
  if (!v.tac) return R('tac', 'Primero la TAC', C_AMBAR, ['El stent estorba para ver el tumor y los vasos.', 'Sin colangitis hay tiempo de hacerla antes.']);
  if (v.plan === 'paliativo') return R('paliar', 'Drenar', C_NARANJA, [...como, 'Tomar biopsia en el mismo tiempo si falta.']);
  if (v.plan === 'quimio') return R('neo', 'Drenar antes de la quimioterapia', C_NARANJA, como);
  const m = [num(v.bili) && v.bili > 14.6 && 'Bilirrubina mayor de 14.6 mg/dL (250 µmol/L).', v.espera && 'La cirugía tardará más de 2 semanas.', v.prurito && 'Prurito que no se controla.'].filter(Boolean);
  if (m.length) return R('valorar', 'Conviene drenar antes de operar', C_NARANJA, [...m, ...como]);
  if (hiliar) return R('hiliar', 'Lo decide el centro hepatobiliar', C_AMBAR, ['Se drena si el hígado que va a quedar está obstruido. Se pesa contra el riesgo de infección.', ...como]);
  return R('no', 'No drenar de rutina', C_VERDE, ['Se opera pronto y sin infección: el stent añade complicaciones sin bajar la mortalidad.', 'Medir tiempo de protrombina y dar vitamina K si está largo.']);
}

// 5. Paciente con stent biliar (RAND/UCLA 2020).
export function stent(v) {
  if (!v.bili) return null;
  const alta = v.bili === 'alta', leuco = v.leucos || v.neutropenia, d = [];
  const revisar = alta || (v.dilatacion && v.fiebre && v.buenEstado);
  if (alta) d.push('Revisar el stent: la bilirrubina está alta.');
  else if (revisar) d.push('Revisar el stent: dilatación nueva, fiebre y buen estado general.');
  else if (!v.dilatacion) d.push('Bilirrubina normal y sin dilatación nueva: no tocar el stent.');
  else d.push('Dilatación nueva: comentar con endoscopia si conviene revisar el stent.');
  let ab;
  if (v.fiebre) { ab = 'hospital'; d.push('Antibiótico en el hospital.'); if (!v.neutropenia && !(alta && v.dilatacion)) d.push('En casos escogidos, sin neutropenia, el antibiótico en casa puede ser aceptable.'); }
  else if (alta && leuco) { ab = 'quiza'; d.push('Sin fiebre, pero con leucocitos altos o neutropenia: el antibiótico en el hospital puede ser apropiado.'); }
  else if (!alta && leuco && v.dilatacion) { ab = 'quiza'; d.push('Dilatación nueva con leucocitos altos o neutropenia: el antibiótico puede ser apropiado.'); }
  else if (leuco) { ab = 'buscar'; d.push('Leucocitos alterados sin fiebre ni dilatación: buscar otra causa.'); }
  else { ab = 'no'; d.push('Sin fiebre y con leucocitos normales: no dar antibiótico.'); }
  d.push('TAC antes de volver a instrumentar.');
  if (v.neutropenia && v.fiebre) d.unshift('Neutropenia febril: antibiótico en la primera hora.');
  const t = v.fiebre ? 'Tratar como colangitis' : revisar ? 'Revisar el stent' : ab === 'quiza' ? 'Valorar antibiótico' : 'Vigilar';
  return R(v.fiebre ? 'colangitis' : revisar ? 'revisar' : ab === 'quiza' ? 'quiza' : 'vigilar', t, v.fiebre ? C_ROJO : revisar ? C_NARANJA : ab === 'quiza' ? C_AMBAR : C_VERDE, d, { revisar, ab });
}

// 6. IPMN: indicaciones europeas 2018; crecimiento con el corte de Kioto como aviso.
export function ipmn(v) {
  if (!num(v.conducto)) return null;
  const abs = [], rel = [], n = v.nodulo;
  if (v.ictericia) abs.push('Ictericia por el tumor.');
  if (v.masa) abs.push('Masa sólida.');
  if (v.cito) abs.push('Citología con displasia grave o cáncer.');
  if (num(n) && n >= 5) abs.push('Nódulo que brilla, de 5 mm o más.');
  if (v.conducto >= 10) abs.push('Conducto principal de 10 mm o más.');
  else if (v.conducto >= 5) rel.push('Conducto principal de 5 a 9.9 mm.');
  if (num(n) && n > 0 && n < 5) rel.push('Nódulo que brilla, menor de 5 mm.');
  if (num(v.quiste) && v.quiste >= 40) rel.push('Quiste de 40 mm o más.');
  if (num(v.crece) && v.crece >= 5) rel.push('Crece 5 mm o más al año.');
  if (num(v.ca) && v.ca > 37 && !v.ictericia) rel.push('CA 19-9 mayor de 37 U/mL.');
  if (v.diabetes) rel.push('Diabetes nueva.');
  if (v.pancreatitis) rel.push('Pancreatitis por el IPMN.');
  const aviso = [num(v.crece) && v.crece >= 2.5 && v.crece < 5 && 'Crece 2.5 mm o más al año: Kioto ya lo cuenta como dato que preocupa.', num(v.quiste) && v.quiste >= 30 && v.quiste < 40 && 'Mide de 30 a 39 mm: Hong Kong ya lo cuenta como dato que preocupa.'].filter(Boolean);
  if (abs.length) return R('operar', 'Operar, si está apto', C_ROJO, [...abs, ...rel, 'Cirugía con ganglios en un centro con experiencia.'], { abs: abs.length, rel: rel.length });
  if (rel.length) return R('valorar', rel.length > 1 ? 'Valorar cirugía: varios datos que preocupan' : 'Valorar cirugía: un dato que preocupa', C_NARANJA, [...rel, ...aviso, 'Ultrasonido endoscópico y equipo. Pesan la edad y el riesgo de operar.', 'Si no se opera: control cada 6 meses.'], { abs: 0, rel: rel.length });
  if (aviso.length) return R('aviso', 'Vigilar más de cerca', C_AMBAR, [...aviso, 'Ultrasonido endoscópico y resonancia a los 6 meses.'], { abs: 0, rel: 0 });
  return R('vigilar', 'Vigilar', C_VERDE, ['Resonancia a los 6 meses y luego cada año.', 'La guía europea vigila mientras la persona pueda operarse. Kioto permite parar a los 5 años si es pequeño y no cambia.', 'Síntoma nuevo: adelantar el estudio.'], { abs: 0, rel: 0 });
}

// 7. Quiste según el tipo.
export function quiste(v) {
  const { tipo, mm } = v;
  if (!tipo) return null;
  if (tipo === 'solido') return R('solido', 'Operar', C_ROJO, ['La neoplasia sólida pseudopapilar se quita siempre, también si está avanzada.']);
  if (tipo === 'seroso') return v.sintomas
    ? R('serosoS', 'Valorar cirugía por los síntomas', C_AMBAR, ['Solo si el quiste comprime el conducto biliar, el estómago, el duodeno o la vena porta.', 'El tamaño por sí solo no es motivo.'])
    : R('seroso', 'No operar', C_VERDE, ['Es benigno. Un control al año; después, solo si hay síntomas.']);
  if (tipo === 'nose') {
    if (!num(v.ace)) return R('nose', 'Falta saber qué tipo es', C_AMBAR, ['Resonancia con colangiografía: ¿se comunica con el conducto?', 'Si no aclara y cambia la conducta: ultrasonido endoscópico con aguja. Pedir ACE, lipasa y citología.', (v.sintomas || v.nodulo) && 'Con síntomas o nódulo: enviar a un centro con experiencia.']);
    return v.ace >= 192
      ? R('mucinoso', 'Sugiere quiste mucinoso', C_NARANJA, ['ACE de 192 ng/mL o más. No dice si es maligno.', 'Se comunica con el conducto: IPMN. No se comunica: neoplasia mucinosa quística.'])
      : R('bajo', 'ACE bajo: no descarta un mucinoso', C_AMBAR, ['El corte de 192 ng/mL deja pasar de 22 a 48 % de los mucinosos.', 'Unirlo a la imagen, la lipasa y la citología.']);
  }
  if (v.sintomas || v.nodulo) return R('mucinosaOp', 'Operar', C_ROJO, [v.nodulo && 'Tiene un nódulo.', v.sintomas && 'Da síntomas.', 'En la mucinosa quística esto basta, sin importar el tamaño.']);
  if (!num(mm)) return null;
  return mm >= 40 ? R('mucinosaOp', 'Operar', C_ROJO, ['Mide 40 mm o más.']) : R('mucinosaV', 'Vigilar', C_VERDE, ['Menor de 40 mm, sin nódulo ni síntomas.', 'Resonancia o ultrasonido endoscópico cada 6 meses el primer año y luego cada año.']);
}

// 8. Bismuth-Corlette.
export function bismuth(v) {
  if (!v.der && !v.izq && !v.union && !v.comun) return null;
  const t = v.der && v.izq ? 'IV' : v.der ? 'IIIa' : v.izq ? 'IIIb' : v.union ? 'II' : 'I';
  const d = {
    I: ['Solo el conducto hepático común. Los dos lados siguen comunicados: un stent puede drenar todo.'],
    II: ['Llega a la unión: los lados quedan separados.'],
    IIIa: ['Sube por el conducto derecho. El lado que quizá se conserve es el izquierdo.'],
    IIIb: ['Sube por el conducto izquierdo. El lado que quizá se conserve es el derecho.'],
    IV: ['Sube por los dos lados. Muchas veces no se puede quitar.']
  }[t];
  return R(t, `Bismuth-Corlette ${t}`, { I: C_VERDE, II: C_AZUL, IIIa: C_AMBAR, IIIb: C_AMBAR, IV: C_ROJO }[t], [...d, 'Ningún stent hasta discutirlo en un centro hepatobiliar.', t !== 'I' && 'Si no se opera: drenar más de la mitad del hígado que sirve.']);
}

// 9. Vesícula: hallazgo en la pieza.
export function vesicula(v) {
  if (!v.t) return null;
  if (v.metastasis) return R('meta', 'Con metástasis: no reoperar', C_MORADO, ['Biopsia y estudio molecular.', 'Quimioterapia con inmunoterapia, igual que en la vía biliar.']);
  const cist = v.cistico && 'Margen del cístico positivo: quitar también el conducto biliar.';
  if (v.t === 't1a') return v.cistico
    ? R('margen', 'T1a con margen positivo: enviar a centro hepatobiliar', C_AMBAR, [cist])
    : R('basta', 'Basta la colecistectomía', C_VERDE, ['Tis o T1a con margen libre: no se reopera ni se da quimioterapia.', v.dudoso && 'La lectura es dudosa: pedir otra revisión de la pieza. Si no se puede, valorar reoperar.']);
  if (!v.apto) return R('noapto', 'Indicada la reoperación, pero no está apto', C_AMBAR, ['Mejorar lo que se pueda y volver a valorar.', 'Comentar con oncología.', cist]);
  return R('reoperar', 'Volver a operar', C_ROJO, ['TAC de tórax y abdomen y laparoscopia antes.', 'Lecho hepático o segmentos IVb y V, con 6 ganglios o más.', cist, 'Pronto: de 2 a 4 semanas después de la primera cirugía. Sigue indicada aunque hayan pasado 2 meses.', v.t === 't1b' ? 'T1b quitado completo: sin quimioterapia.' : 'Después, capecitabina por 6 meses.', v.rota && 'Se rompió la vesícula: buscar siembra en el peritoneo.']);
}

// 10. Vía biliar avanzada.
export function biliar(v) {
  if (!v.linea || !v.ecog) return null;
  if (v.ecog === 'e34') return R('sintomas', 'Tratar los síntomas', C_AMBAR, ['Stent si hay ictericia, dolor, nutrición y apoyo paliativo.', 'Si el mal estado se debe a la obstrucción, drenar y volver a valorar.']);
  if (v.linea === 'primera') {
    if (v.ecog === 'e2') return R('gem', 'Gemcitabina sola', C_AZUL, ['Con ECOG 2.', 'Pedir ya el estudio molecular.']);
    return R('primera', v.platino ? 'Gemcitabina con oxaliplatino o carboplatino' : 'Cisplatino y gemcitabina' + (v.inmune ? '' : ' con inmunoterapia'), C_VERDE, [v.platino && 'Riñón u oído dañados: se evita el cisplatino.', v.inmune ? 'Enfermedad autoinmune grave o trasplante: sin inmunoterapia.' : 'Inmunoterapia: durvalumab o pembrolizumab.', 'Pedir ya el estudio molecular, para la segunda línea.', 'Revisar cada 8 a 12 semanas.']);
  }
  const d = { idh1: ['Ivosidenib', 'Mutación de IDH1.'], fgfr2: ['Pemigatinib o futibatinib', 'Fusión de FGFR2. Vigilar fósforo, uñas y retina.'], her2: ['Trastuzumab deruxtecán o zanidatamab', 'HER2 positivo.'], braf: ['Dabrafenib con trametinib', 'BRAF V600E.'], msi: ['Pembrolizumab', 'MSI alta, si no recibió inmunoterapia antes.'], ntrk: ['Larotrectinib, entrectinib o repotrectinib', 'Fusión de NTRK.'], ret: ['Selpercatinib', 'Fusión de RET.'] }[v.alteracion];
  if (d) return R(v.alteracion, d[0], C_VERDE, [d[1], 'La disponibilidad y la aprobación cambian en cada país.', 'Si no se consigue: FOLFOX.']);
  return R('folfox', 'FOLFOX', C_AZUL, [v.alteracion === 'pend' ? 'Falta el estudio molecular: pedirlo antes de decidir, si el paciente puede esperar.' : 'Sin una alteración que se pueda atacar.', 'Alternativa: un esquema con irinotecán.']);
}

export const calculators = [
  {
    key: 'panEndpac', title: 'END-PAC: diabetes nueva', accent: C_ROJO,
    subtitle: 'Desde los 50 años, al aparecer la diabetes', incompleteMsg: 'Llena los cinco datos.',
    fields: [
      nu('edad', 'pe-e', 'Edad, en años', 'ej. 68'),
      nu('pesoAntes', 'pe-a', 'Peso hace un año, en kg', 'ej. 78', '0.1'), nu('pesoAhora', 'pe-b', 'Peso ahora, en kg', 'ej. 72', '0.1'),
      nu('gluAntes', 'pe-c', 'Glucosa hace un año, en mg/dL', 'ej. 98'), nu('gluAhora', 'pe-d', 'Glucosa ahora, en mg/dL', 'ej. 168'),
      { type: 'note', text: 'Si solo hay HbA1c: glucosa = 28.7 × HbA1c − 46.7.' }
    ],
    compute: v => endpac(v), format: r => formatear(r, 'Sharma 2018. Alto: 3 o más. Intermedio: 1 o 2. Bajo: 0 o menos.'), fragment: r => r.titulo
  },
  {
    key: 'panOperar', title: 'Cáncer de páncreas: ¿se puede operar?', accent: C_AZUL,
    subtitle: 'La TAC, el tumor y el paciente', incompleteMsg: 'Elige lo que dice la TAC.',
    fields: [
      selOp('tac', 'po-t', 'Informe de la TAC sobre los vasos', [o('resecable', 'Resecable: vasos libres'), o('limite', 'En el límite: toca los vasos'), o('avanzado', 'Localmente avanzado: los rodea')]),
      op('ca', 'po-c', 'CA 19-9, en U/mL (opcional)', 'ej. 120'),
      chk('ictericia', 'po-i', 'Tiene ictericia'), chk('ganglio', 'po-g', 'Ganglio positivo por biopsia o PET'), chk('ecog', 'po-e', 'ECOG de 2 o más'), chk('metastasis', 'po-m', 'Metástasis')
    ],
    compute: v => operar(v), format: r => formatear(r, 'Criterios IAP citados por ESMO-Asia 2025. La decisión es del equipo.'), fragment: r => r.titulo
  },
  {
    key: 'panMetastasis', title: 'Páncreas con metástasis: primera línea', accent: C_MORADO,
    subtitle: 'Según el estado general y la bilirrubina', incompleteMsg: 'Elige el ECOG y pon la bilirrubina. Con ECOG 2, también el Karnofsky.',
    fields: [
      sel('ecog', 'pm-e', 'Estado general (ECOG)', [o('e01', '0 o 1: activo'), o('e2', '2: en cama menos de medio día'), o('e34', '3 o 4: en cama más de medio día')]),
      op('bili', 'pm-b', 'Bilirrubina, en veces el límite normal', 'ej. 1.1', '0.1'), op('kps', 'pm-k', 'Karnofsky (solo si ECOG 2)', 'ej. 70', '10'),
      chk('brca', 'pm-r', 'Variante BRCA1 o BRCA2')
    ],
    compute: v => metastasis(v), format: r => formatear(r, 'ESMO 2025 y ESMO-Asia 2025. La elección y la dosis son de oncología.'), fragment: r => r.titulo
  },
  {
    key: 'panDrenaje', title: 'Ictericia por tumor: ¿drenar ya?', accent: C_NARANJA,
    subtitle: 'Antes de poner un stent', incompleteMsg: 'Elige el sitio y el plan.',
    fields: [
      sel('sitio', 'pd-s', 'Sitio de la obstrucción', [o('distal', 'Distal: páncreas, conducto bajo o ámpula'), o('hiliar', 'Hiliar: unión de los conductos')]),
      sel('plan', 'pd-p', 'Plan', [o('cirugia', 'Cirugía de entrada'), o('quimio', 'Quimioterapia y luego operar'), o('paliativo', 'No se operará')]),
      op('bili', 'pd-b', 'Bilirrubina total, en mg/dL (opcional)', 'ej. 9', '0.1'),
      chk('tac', 'pd-t', 'Ya tiene TAC en varias fases'), chk('colangitis', 'pd-c', 'Colangitis'), chk('espera', 'pd-w', 'La cirugía tardará más de 2 semanas'), chk('prurito', 'pd-r', 'Prurito que no se controla')
    ],
    compute: v => drenaje(v), format: r => formatear(r, 'ESMO-Asia 2025, BSG 2023 y consenso italiano 2024.'), fragment: r => r.titulo
  },
  {
    key: 'panStent', title: 'Stent biliar con fiebre o ictericia', accent: C_ROJO,
    subtitle: 'Cáncer de vía biliar con stent o catéter', incompleteMsg: 'Elige cómo está la bilirrubina.',
    fields: [
      sel('bili', 'ps-b', 'Bilirrubina', [o('alta', 'Alta'), o('normal', 'Normal')]),
      chk('fiebre', 'ps-f', 'Fiebre'), chk('dilatacion', 'ps-d', 'Dilatación nueva o mayor en la imagen'), chk('leucos', 'ps-l', 'Leucocitos altos'), chk('neutropenia', 'ps-n', 'Neutropenia'), chk('buenEstado', 'ps-e', 'Buen estado general')
    ],
    compute: v => stent(v), format: r => formatear(r, 'Consenso RAND/UCLA 2020. Con choque o confusión: drenar el mismo día.'), fragment: r => r.titulo
  },
  {
    key: 'panIpmn', title: 'IPMN: ¿operar o vigilar?', accent: C_VERDE,
    subtitle: 'Con la resonancia en la mano', incompleteMsg: 'Pon el diámetro del conducto principal.',
    fields: [
      nu('conducto', 'pi-c', 'Conducto principal, en mm', 'ej. 3', '0.1'), op('quiste', 'pi-q', 'Tamaño del quiste, en mm (opcional)', 'ej. 22'), op('nodulo', 'pi-n', 'Nódulo que brilla, en mm (opcional)', 'ej. 0', '0.1'), op('crece', 'pi-g', 'Crecimiento, en mm al año (opcional)', 'ej. 1', '0.1'), op('ca', 'pi-a', 'CA 19-9, en U/mL (opcional)', 'ej. 20'),
      chk('ictericia', 'pi-i', 'Ictericia por el tumor'), chk('masa', 'pi-m', 'Masa sólida'), chk('cito', 'pi-x', 'Citología positiva'), chk('diabetes', 'pi-d', 'Diabetes nueva'), chk('pancreatitis', 'pi-p', 'Pancreatitis por el IPMN')
    ],
    compute: v => ipmn(v), format: r => formatear(r, 'Guía europea 2018, con el aviso de Kioto y de Hong Kong.'), fragment: r => r.titulo
  },
  {
    key: 'panQuiste', title: 'Quiste del páncreas según su tipo', accent: C_VERDE,
    subtitle: 'Si es un IPMN, usar su calculadora', incompleteMsg: 'Elige el tipo. En la mucinosa quística, pon el tamaño.',
    fields: [
      sel('tipo', 'pq-t', 'Tipo', [o('mucinosa', 'Neoplasia mucinosa quística'), o('seroso', 'Cistadenoma seroso'), o('solido', 'Neoplasia sólida pseudopapilar'), o('nose', 'No se sabe')]),
      op('mm', 'pq-m', 'Tamaño, en mm', 'ej. 25'), op('ace', 'pq-a', 'ACE en el líquido, en ng/mL (opcional)', 'ej. 250'),
      chk('sintomas', 'pq-s', 'Da síntomas'), chk('nodulo', 'pq-n', 'Tiene un nódulo')
    ],
    compute: v => quiste(v), format: r => formatear(r, 'Guía europea 2018.'), fragment: r => r.titulo
  },
  {
    key: 'panBismuth', title: 'Bismuth-Corlette', accent: C_MORADO,
    subtitle: 'Tumor perihiliar: marca todo lo que esté invadido', incompleteMsg: 'Marca al menos un sitio.',
    fields: [chk('comun', 'pb-c', 'Conducto hepático común'), chk('union', 'pb-u', 'Unión de los dos conductos'), chk('der', 'pb-d', 'Conducto derecho'), chk('izq', 'pb-i', 'Conducto izquierdo')],
    compute: v => bismuth(v), format: r => formatear(r, 'SEOM 2025, BSG 2023 y consenso de Asia-Pacífico 2024.'), fragment: r => r.titulo
  },
  {
    key: 'panVesicula', title: 'Cáncer de vesícula en la pieza', accent: C_AMBAR,
    subtitle: 'Hallazgo tras la colecistectomía', incompleteMsg: 'Elige la profundidad.',
    fields: [
      sel('t', 'pv-t', 'Profundidad', [o('t1a', 'Tis o T1a: mucosa'), o('t1b', 'T1b: músculo'), o('t2', 'T2: más allá del músculo'), o('t3', 'T3 o T4: serosa, hígado u otro órgano')]),
      chk('apto', 'pv-a', 'Apto para otra cirugía'), chk('cistico', 'pv-c', 'Margen del cístico positivo'), chk('rota', 'pv-r', 'La vesícula se rompió'), chk('dudoso', 'pv-d', 'Lectura de patología dudosa'), chk('metastasis', 'pv-m', 'Metástasis')
    ],
    compute: v => vesicula(v), format: r => formatear(r, 'Consenso brasileño 2020 y ESMO-Asia 2024.'), fragment: r => r.titulo
  },
  {
    key: 'panBiliar', title: 'Vía biliar avanzada: qué línea sigue', accent: C_AZUL,
    subtitle: 'Colangiocarcinoma o vesícula', incompleteMsg: 'Elige la línea y el estado general.',
    fields: [
      sel('linea', 'px-l', 'Línea', [o('primera', 'Primera'), o('segunda', 'Segunda o posterior')]),
      sel('ecog', 'px-e', 'Estado general (ECOG)', [o('e01', '0 o 1'), o('e2', '2'), o('e34', '3 o 4')]),
      selOp('alteracion', 'px-a', 'Alteración del tumor (segunda línea)', [o('ninguna', 'Ninguna'), o('pend', 'Pendiente'), o('idh1', 'IDH1'), o('fgfr2', 'FGFR2'), o('her2', 'HER2'), o('braf', 'BRAF V600E'), o('msi', 'MSI alta'), o('ntrk', 'NTRK'), o('ret', 'RET')]),
      chk('platino', 'px-p', 'Riñón u oído dañados'), chk('inmune', 'px-i', 'No puede recibir inmunoterapia')
    ],
    compute: v => biliar(v), format: r => formatear(r, 'ESMO 2025 y ESMO-Asia 2024. La elección y la dosis son de oncología.'), fragment: r => r.titulo
  }
];

export default { calculators };
