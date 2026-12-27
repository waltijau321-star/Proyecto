// topics/sintomas-final-vida/calculators.js - Señales, morfina subcutánea, agitación, fármacos y falta de aire en los últimos días.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   ultimosDias: [1] señales tempranas y tardías; 94 % a 3 días con dependencia total y pliegue nasolabial caído.
//   morfinaSubcutanea: [3] razón oral a parenteral de 2 a 3 y rescate de 10 %; [1] riñón. En quien nunca usó opioides, la dosis
//     subcutánea se DERIVA de la oral (5 mg en [3]; 2,5 mg en [2]) con esa razón: no viene escrita así en ninguna fuente.
//   agitacionFinal: [1], [2] rec. 51 a 56 y [3]. farmacosFinal: [1] revisión de fármacos; [4] desfibrilador.
//   aireFinal: [2] rec. 9 a 16; [1] aumento de 25 a 50 %.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const es = x => typeof x === 'number' && Number.isFinite(x);
const num = x => es(x) && x > 0;
const coma = (x, d = 1) => String(Number(x.toFixed(d))).replace('.', ',');
// Redondeo hacia abajo a una cantidad que se pueda medir.
const medible = x => x >= 20 ? Math.floor(x) : x >= 1 ? Math.floor(x * 2) / 2 : Math.floor(x * 10) / 10;
const rango = (a, b) => medible(a) === medible(b) ? coma(medible(a)) : `${coma(medible(a))} a ${coma(medible(b))}`;

/* ---------- Señales de los últimos días ---------- */

const TEMPRANAS = { sueno: 'más dormida', postrada: 'dependencia total', deglucion: 'no traga líquidos' };
const TARDIAS = { pulso: 'sin pulso radial', orina: 'orina menor de 100 mL en 12 horas', pupilas: 'pupilas fijas', parpados: 'párpados que no cierran', cheyne: 'Cheyne-Stokes', grunido: 'gruñido al respirar' };

export function ultimosDias(v) {
  const de = o => Object.keys(o).filter(k => v[k]).map(k => o[k]);
  const t = de(TEMPRANAS), l = de(TARDIAS);
  const rev = v.reversible ? ['Hay una causa que quizá se corrija: decidir si tratarla cabe en sus objetivos. Puede imitar la agonía.'] : ['Descartar exceso de opioide, infección, calcio alto, glucosa baja y sangrado.'];
  const hoy = ['Hablar con la familia hoy.', 'Revisar fármacos, vía y rescates.'];
  if (v.pliegue && v.postrada) return { clave: 'pliegue', titulo: 'Muy probable que muera en 3 días', color: C_ROJO, detalle: ['Dependencia total y pliegue nasolabial caído: 94 % muere en 3 días.', ...(l.length ? [`Señales tardías: ${l.join(', ')}.`] : []), ...rev, ...hoy] };
  if (l.length) return { clave: 'dias', titulo: 'Es probable que queden 3 días o menos', color: C_ROJO, detalle: [`Señales tardías: ${l.join(', ')}.`, ...(t.length ? [`También: ${t.join(', ')}.`] : []), ...rev, ...hoy] };
  if (t.length) return { clave: 'semanas', titulo: 'Se acerca el final: quizá semanas o días', color: C_AMBAR, detalle: [`Señales tempranas: ${t.join(', ')}.`, ...(t.length === 1 ? ['Una sola señal dice poco: comparar con la semana pasada.'] : []), ...rev, ...hoy, 'Volver a mirar cada día.'] };
  return { clave: 'ninguna', titulo: 'Sin señales marcadas', color: C_AZUL, detalle: ['Esto no descarta que la muerte esté cerca.', ...(v.pliegue ? ['El pliegue nasolabial caído pesa más si depende de otros para todo.'] : []), 'Preguntar cómo estaba hace una semana y repetir mañana.'] };
}

/* ---------- Morfina oral a subcutánea ---------- */

export function morfinaSubcutanea(v) {
  if (!v.previo) return null;
  if (v.sedado) return { clave: 'sedado', titulo: 'No dar la siguiente dosis todavía', color: C_ROJO, detalle: ['Contar respiraciones y ver si despierta.', 'Menos de 8 por minuto por el opioide: naloxona en dosis pequeñas y repetidas.', 'Si respira bien: bajar la dosis de 25 a 50 % y buscar falla renal.', 'Si duerme porque está muriendo y se ve tranquila: no dar naloxona.'] };
  if (v.renal) return { clave: 'renal', titulo: 'Riñón que falla: no pasar la misma dosis', color: C_ROJO, detalle: ['La morfina se acumula aunque la dosis no cambie.', 'Preferir fentanilo o buprenorfina, con ayuda de paliativos.', 'Si solo hay morfina: dosis menor, más espaciada y revisión antes de cada una.', 'Vigilar sacudidas, confusión y sueño.'] };
  if (v.previo === 'no') {
    const o = v.fragil ? 2.5 : 5;
    return { clave: v.fragil ? 'nuevo-fragil' : 'nuevo', min: medible(o / 3), max: medible(o / 2), titulo: `Morfina subcutánea: ${rango(o / 3, o / 2)} mg por dosis`, color: C_AMBAR, detalle: [`Sale de ${coma(o)} mg por la boca cada 4 horas, la dosis de inicio.`, 'Cada 4 horas. Empezar por la menor.', 'Mirar alivio, sueño y respiración después de cada dosis.', 'A las 24 horas, sumar lo usado y ajustar.'] };
  }
  if (!num(v.fija) || v.fija > 1000 || (es(v.rescates) && (v.rescates < 0 || v.rescates > 1000))) return null;
  const r = es(v.rescates) ? v.rescates : 0, total = v.fija + r, a = total / 3, b = total / 2;
  const cual = v.fragil ? 'Es frágil: empezar por la menor.' : v.dolor ? 'Tiene dolor hoy: empezar cerca de la mayor.' : 'Está cómoda: empezar por la menor.';
  return { clave: total > 200 ? 'cambio-alto' : 'cambio', total, min: medible(a), max: medible(b), titulo: `Morfina subcutánea: ${rango(a, b)} mg en 24 horas`, color: total > 200 ? C_ROJO : C_AMBAR, detalle: [
    `Ayer tomó ${coma(total)} mg por la boca${r ? `, con los rescates` : ''}.`, cual,
    `Si no hay bomba: ${rango(a / 6, b / 6)} mg cada 4 horas.`, `Rescate: ${rango(a * .1, b * .1)} mg.`,
    'Suspender la morfina oral. Vigilar a las 4 y a las 24 horas.', ...(total > 200 ? ['Dosis alta: hacer el cambio con paliativos.'] : [])] };
}

/* ---------- Agitación ---------- */

const CAUSAS = {
  vejiga: 'Vejiga llena: sonda ahora.', heces: 'Tapón de heces: vaciar el recto con analgesia, si le molesta.', dolor: 'Dolor: dar un rescate y mirar otra vez.', aire: 'Falta de aire: ventilador, postura y opioide.',
  opioide: 'Sacudidas con opioide: bajar la dosis o cambiarlo.', abstinencia: 'Se suspendió de golpe un opioide o un sedante: reponerlo. Si fue alcohol: lorazepam.', corticoide: 'Corticoide: bajar o suspender.', fiebre: 'Fiebre: paracetamol. Antibiótico solo si da alivio y cabe en sus objetivos.'
};

export function agitacionFinal(v) {
  if (!v.grado) return null;
  const c = Object.keys(CAUSAS).filter(k => v[k]).map(k => CAUSAS[k]);
  const falta = !v.revisado && !v.vejiga ? ['Falta palpar la vejiga y revisar el recto.'] : [];
  const amb = 'Luz de día, calma, lentes, audífonos y una voz conocida. No amarrar.';
  const anti = v.parkinson ? 'No dar haloperidol, porque tiene Parkinson. Consultar antes de elegir otro.' : 'Haloperidol en dosis baja.';
  if (v.grado === 'tranquila') return { clave: c.length ? 'tranquila-causa' : 'tranquila', titulo: 'Sin antipsicótico por ahora', color: C_VERDE, detalle: [...c, ...falta, amb, 'Explicar a la familia que va y viene durante el día.'] };
  if (v.grado === 'angustia') return { clave: c.length ? 'causa' : 'antipsicotico', titulo: c.length ? 'Primero corregir la causa' : 'Agitación con angustia', color: C_AMBAR, detalle: [...c, ...falta, amb, `${c.length ? 'Si sigue: ' : ''}${c.length ? anti.charAt(0).toLowerCase() + anti.slice(1) : anti}`, 'No empezar con una benzodiacepina sola.'] };
  return { clave: 'refractaria', titulo: 'Agitación que no cede', color: C_ROJO, detalle: [...c, ...falta, ...(v.parkinson ? ['Parkinson: no dar haloperidol. Lorazepam de 0,5 a 1 mg, con ayuda de paliativos.'] : ['Al haloperidol, añadir lorazepam de 0,5 a 1 mg cada 4 a 6 horas.']), 'Llamar a cuidados paliativos hoy.', 'Si tampoco cede, puede ser refractaria: valorar sedación proporcional.'] };
}

/* ---------- Revisión de fármacos ---------- */

export function farmacosFinal(v) {
  const hay = ['preventivo', 'anticoag', 'antiepi', 'glucosa', 'nervio', 'opioide', 'parche', 'desfi'].some(k => v[k]);
  if (!hay) return null;
  const nt = v.notraga, d = [];
  if (v.preventivo) d.push('Suspender: estatina, antiagregante, omeprazol sin beneficio claro, bisfosfonato y heparina preventiva.');
  if (v.anticoag) d.push('Anticoagulante por trombosis o arritmia: decidir con la persona. El beneficio baja y el sangrado sube.');
  if (v.antiepi) d.push(nt ? 'Antiepiléptico: no suspender sin reemplazo. Midazolam o clonazepam bajo la piel.' : 'Antiepiléptico: seguir. Prever el cambio de vía.');
  if (v.glucosa) d.push(nt ? 'Diabetes: suspender las pastillas y reducir la insulina, sin quitarla del todo en la tipo 1. Meta de 90 a 270 mg/dL.' : 'Diabetes: simplificar y evitar la glucosa baja. Meta de 90 a 270 mg/dL.');
  if (v.nervio) d.push(nt ? 'Gabapentina, pregabalina o duloxetina: ya no puede tomarlas. Vigilar abstinencia y dolor.' : 'Gabapentina, pregabalina o duloxetina: bajar poco a poco desde ahora.');
  if (v.opioide) d.push(nt ? 'Opioide: pasarlo a la vía subcutánea, por horario.' : 'Opioide: seguir por horario, con rescate y laxante.');
  if (v.parche) d.push('Parche: puede seguir. No iniciar ni subir. Rescates por otra vía.');
  if (v.desfi) d.push('Desfibrilador: hablar hoy de apagar las descargas. Llamar a cardiología.');
  return { clave: nt ? 'no-traga' : 'traga', titulo: nt ? 'Ya no traga: cambiar la vía hoy' : 'Quitar lo que no alivia', color: nt || v.desfi ? C_ROJO : C_AMBAR, detalle: [...d, 'Explicar cada cambio a la persona y a la familia.'] };
}

/* ---------- Falta de aire ---------- */

export function aireFinal(v) {
  if (!v.opioide) return null;
  if ((es(v.sat) && (v.sat < 30 || v.sat > 100)) || (es(v.fr) && (v.fr < 0 || v.fr > 80))) return null;
  if (es(v.fr) && v.fr < 8) return { clave: 'lenta', titulo: 'Respira muy lento: no dar más opioide ahora', color: C_ROJO, detalle: ['¿Despierta? ¿Hay pausas propias de los últimos días?', 'Si es por opioide: omitir la dosis y bajar de 25 a 50 %.', 'Naloxona solo si es depresión respiratoria por opioide, en dosis pequeñas.'] };
  const ox = !es(v.sat) ? 'Medir la saturación una vez para decidir el oxígeno.' : v.sat <= 90 ? `Saturación de ${coma(v.sat, 0)} %: oxígeno si le alivia. Retirar si le estorba.` : `Saturación de ${coma(v.sat, 0)} %: el oxígeno no ayuda. Usar ventilador.`;
  const op = v.renal ? 'Riñón que falla: evitar la morfina de rutina. Pedir ayuda para usar otro opioide.' : v.opioide === 'no' ? 'Morfina oral 2,5 mg cada 4 horas. Si no traga, usar la vía subcutánea.' : 'Ya usa opioide: subir la dosis de 25 a 50 %.';
  return { clave: v.renal ? 'renal' : v.opioide === 'no' ? 'nuevo' : 'subir', titulo: 'Aliviar la sensación de ahogo', color: v.renal ? C_ROJO : C_AMBAR, detalle: ['Sentarla, ventilador hacia la cara y compañía.', ox, op, ...(v.ansiedad ? ['Si la ansiedad sigue después del opioide: lorazepam de 0,5 a 1 mg bajo la lengua.'] : []), 'Revisar a las 4 y a las 24 horas.', ...(v.refractaria ? ['Ya se intentó todo: valorar sedación proporcional con paliativos.'] : [])] };
}

/* ---------- Descriptores ---------- */

const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', label, placeholder, step, min: '0', required: false, ...(row ? { row } : {}) });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });

export const calculators = [
  {
    key: 'ultimosDias', title: 'Señales de los últimos días', accent: '#5a5480',
    subtitle: 'Tempranas y tardías',
    incompleteMsg: 'Marca las señales que ves hoy.',
    fields: [
      chk('sueno', 'sfv-u-sue', 'Más dormida o menos consciente'), chk('postrada', 'sfv-u-pos', 'En cama, depende de otros para todo'), chk('deglucion', 'sfv-u-deg', 'No puede tragar líquidos'),
      chk('pulso', 'sfv-u-pul', 'No se palpa el pulso radial'), chk('orina', 'sfv-u-ori', 'Orina menos de 100 mL en 12 horas'), chk('pupilas', 'sfv-u-pup', 'Pupilas que no reaccionan'),
      chk('parpados', 'sfv-u-par', 'No puede cerrar los párpados'), chk('cheyne', 'sfv-u-che', 'Respiración de Cheyne-Stokes'), chk('grunido', 'sfv-u-gru', 'Gruñido al respirar'),
      chk('pliegue', 'sfv-u-pli', 'Pliegue nasolabial caído'), chk('reversible', 'sfv-u-rev', 'Hay una causa que quizá se corrija')
    ],
    compute: v => ultimosDias(v),
    format: r => formatear(r, 'ESMO 2021. Se estudiaron en cáncer avanzado; en otras enfermedades orientan menos. Ninguna señal da una fecha exacta.'),
    fragment: r => r.titulo
  },
  {
    key: 'morfinaSubcutanea', title: 'Morfina oral a subcutánea', accent: '#8c3a5a',
    subtitle: 'Dosis de 24 horas, cada 4 horas y rescate',
    incompleteMsg: 'Elige si ya toma morfina y, si la toma, escribe la dosis de 24 horas.',
    fields: [
      sel('previo', 'sfv-m-pre', '¿Toma morfina por la boca?', [['si', 'Sí, todos los días'], ['no', 'No usa opioides']]),
      n('fija', 'sfv-m-fij', 'Dosis fija en 24 horas (mg)', 'ej. 60', 'a'), n('rescates', 'sfv-m-res', 'Rescates de ayer (mg)', 'ej. 10', 'a'),
      chk('dolor', 'sfv-m-dol', 'Tiene dolor o falta de aire hoy'), chk('fragil', 'sfv-m-fra', 'Edad avanzada o fragilidad'), chk('renal', 'sfv-m-ren', 'Casi no orina o el riñón falla'), chk('sedado', 'sfv-m-sed', 'No despierta o respira muy lento')
    ],
    compute: v => morfinaSubcutanea(v),
    format: r => formatear(r, 'Razón de 2 a 3 entre la vía oral y la subcutánea: guía mexicana 2018. Se muestran las dos y se redondea hacia abajo. Solo para morfina; otros opioides, en «Cambio de opioide». Que otro médico revise la cuenta.'),
    fragment: r => r.titulo
  },
  {
    key: 'agitacionFinal', title: 'Agitación en los últimos días', accent: '#6b3d5a',
    subtitle: 'Qué revisar antes de sedar',
    incompleteMsg: 'Elige cómo está la persona ahora.',
    fields: [
      sel('grado', 'sfv-a-gra', '¿Cómo está ahora?', [['tranquila', 'Confusa, pero tranquila'], ['angustia', 'Con angustia o en peligro'], ['refractaria', 'Sigue así pese a lo anterior y a un antipsicótico']]),
      chk('revisado', 'sfv-a-rev', 'Ya revisé vejiga y recto'), chk('vejiga', 'sfv-a-vej', 'Vejiga llena'), chk('heces', 'sfv-a-hec', 'Tapón de heces'), chk('dolor', 'sfv-a-dol', 'Gestos de dolor'), chk('aire', 'sfv-a-air', 'Falta de aire'),
      chk('opioide', 'sfv-a-opi', 'Sacudidas y usa opioide'), chk('abstinencia', 'sfv-a-abs', 'Se suspendió algo de golpe'), chk('corticoide', 'sfv-a-cor', 'Toma corticoide'), chk('fiebre', 'sfv-a-fie', 'Fiebre'), chk('parkinson', 'sfv-a-par', 'Tiene Parkinson')
    ],
    compute: v => agitacionFinal(v),
    format: r => formatear(r, 'ESMO 2021, guía para mayores de 65 años 2026 y guía mexicana 2018. Las pruebas a favor de los antipsicóticos son débiles.'),
    fragment: r => r.titulo
  },
  {
    key: 'farmacosFinal', title: 'Revisión de fármacos al final de la vida', accent: '#4a6b5a',
    subtitle: 'Suspender, bajar o cambiar de vía',
    incompleteMsg: 'Marca al menos un fármaco o aparato.',
    fields: [
      chk('notraga', 'sfv-f-tra', 'Ya no puede tragar'), chk('preventivo', 'sfv-f-pre', 'Fármacos preventivos (estatina, antiagregante y similares)'), chk('anticoag', 'sfv-f-ant', 'Anticoagulante en dosis de tratamiento'), chk('antiepi', 'sfv-f-epi', 'Antiepiléptico por convulsiones'),
      chk('glucosa', 'sfv-f-glu', 'Insulina o pastillas para diabetes'), chk('nervio', 'sfv-f-ner', 'Gabapentina, pregabalina o duloxetina'), chk('opioide', 'sfv-f-opi', 'Opioide por la boca'), chk('parche', 'sfv-f-par', 'Parche de fentanilo o buprenorfina'), chk('desfi', 'sfv-f-des', 'Desfibrilador implantado')
    ],
    compute: v => farmacosFinal(v),
    format: r => formatear(r, 'ESMO 2021 y Nakazawa 2021. Cada cambio se decide según lo que la persona quiere y lo que le da alivio.'),
    fragment: r => r.titulo
  },
  {
    key: 'aireFinal', title: 'Falta de aire en los últimos días', accent: '#3d5a8c',
    subtitle: 'Ventilador, oxígeno y opioide',
    incompleteMsg: 'Elige si ya usa un opioide.',
    fields: [
      sel('opioide', 'sfv-r-opi', '¿Usa opioide?', [['no', 'No'], ['si', 'Sí, todos los días']]),
      n('sat', 'sfv-r-sat', 'Saturación (%)', 'ej. 88', 'a'), n('fr', 'sfv-r-fre', 'Respiraciones por minuto', 'ej. 28', 'a'),
      chk('ansiedad', 'sfv-r-ans', 'Mucha ansiedad'), chk('renal', 'sfv-r-ren', 'Casi no orina o el riñón falla'), chk('refractaria', 'sfv-r-ref', 'Ya se intentó todo esto y sigue')
    ],
    compute: v => aireFinal(v),
    format: r => formatear(r, 'Guía para mayores de 65 años 2026 y ESMO 2021. La morfina de 2,5 mg es para personas mayores o frágiles.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
