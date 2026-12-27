// topics/acromegalia-hiperprolactinemia/calculators.js - lectura de la prolactina, de la IGF-1 y vigilancia de la cabergolina.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Prolactina: [1] y [2]. IGF-1 y curva de glucosa: [8] y [11]. Cabergolina: ecocardiograma [6]; suspensión [1] y [3]; resistencia [2] y [3].
// Ninguna es una escala validada: ordenan lo que piden las guías. 1 ng/mL = 1 µg/L.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;

/* ---------- Prolactina ---------- */

export function prolactinaAlta(v) {
  if (!num(v.prl) || v.prl > 100000 || !['mujer', 'hombre'].includes(v.sexo) || !['nd', 'no', 'micro', 'macro'].includes(v.tumor)) return null;
  const lim = v.sexo === 'mujer' ? 25 : 20, macro = v.tumor === 'macro', d = [];
  const visual = v.visual ? ['Hay pérdida visual: campimetría, neurocirugía y oftalmología hoy.'] : [];
  const col = c => v.visual ? C_ROJO : c;
  if (v.embarazo && v.sexo === 'mujer') return R('embarazo', 'En el embarazo no sirve medirla', col(C_AZUL), [...visual, 'Sube unas 10 veces de forma normal, hasta 150 a 300 ng/mL.', 'Si hay dolor de cabeza intenso o cambio visual: campos visuales y resonancia sin gadolinio.'], { lim });
  if (macro && v.prl < 250) {
    d.push('Pedir la muestra diluida 1:100: con un tumor grande el aparato puede leerla falsamente baja.');
    d.push(v.prl < 94 ? 'Si diluida sigue por debajo de 94 ng/mL, lo más probable es otro tumor que comprime el tallo.' : 'Si diluida no cambia, puede ser un prolactinoma o un tallo comprimido: endocrinología.');
    if (v.farmaco) d.push('Además toma un fármaco que la sube.');
    d.push('Medir IGF-1, cortisol y T4 libre.');
    return R('diluir', 'Cifra baja para un tumor grande: diluir', col(C_NARANJA), [...visual, ...d], { lim });
  }
  if (v.prl <= lim) return R('normal', 'Prolactina dentro de lo normal', col(C_VERDE), [...visual, `Límite usado: ${lim} ng/mL. Manda el de tu laboratorio.`, 'Buscar otra causa de los síntomas.'], { lim });
  const causas = ['TSH, creatinina' + (v.sexo === 'mujer' ? ' y prueba de embarazo' : '') + '.'];
  if (v.prl > 500 && !v.farmaco) return R('macro', 'Muy probable prolactinoma grande', col(C_ROJO), [...visual, 'Por arriba de 500 ng/mL casi siempre mide más de 10 mm.', ...(v.tumor === 'nd' ? ['Resonancia de hipófisis y campos visuales.'] : []), ...(v.tumor === 'no' ? ['No concuerda con una resonancia normal: repetir la prolactina y revisar las imágenes.'] : []), 'Cortisol, T4 libre, FSH, LH, IGF-1.', 'Se empieza con cabergolina.'], { lim });
  if (v.farmaco) {
    d.push(v.prl > 200 ? 'La risperidona y la metoclopramida pueden pasar de 200 ng/mL sin tumor, pero esta cifra también puede ser un prolactinoma.' : 'Por fármacos suele estar entre 25 y 100 ng/mL; la risperidona y la metoclopramida pueden pasar de 200.');
    d.push('Suspender 3 días o cambiar, solo con el acuerdo de quien lo indicó, y repetir.');
    if (v.prl > 250 || v.tumor === 'nd') d.push(v.prl > 250 ? 'Con más de 250 ng/mL: resonancia aunque haya fármaco.' : 'Si no se puede suspender y el inicio no coincide: resonancia.');
    if (!v.sintomas) d.push('Sin síntomas, la prolactina por fármacos no se trata.');
    return R('farmaco', 'Primero, el medicamento', col(C_NARANJA), [...visual, ...d, ...causas], { lim });
  }
  if (v.prl > 250) return R('prolactinoma', 'Casi siempre es un prolactinoma', col(C_ROJO), [...visual, ...(v.tumor === 'nd' ? ['Resonancia de hipófisis.'] : []), ...(v.tumor === 'no' ? ['No concuerda con una resonancia normal: repetir la prolactina y revisar las imágenes.'] : []), ...causas, 'Con síntomas o tumor grande: cabergolina.'], { lim });
  if (!v.sintomas) d.push('Sin síntomas: pedir macroprolactina antes de la resonancia. Si lo es, no se trata.');
  if (v.tumor === 'micro') d.push(v.sintomas ? 'Con un tumor pequeño, síntomas y sin otra causa: cabergolina, u ofrecer cirugía si se puede quitar completo.' : 'Un tumor pequeño sin síntomas no necesita tratamiento: vigilar.');
  if (v.tumor === 'nd') d.push('Si no aparece una causa: resonancia de hipófisis.');
  if (v.tumor === 'no') d.push('Resonancia normal: revisar otra vez fármacos, herbolaria y tiroides.');
  if (v.prl < 2 * lim) d.unshift('Elevación leve: repetir con al menos 2 horas despierto y en reposo.');
  return R('buscar', 'Alta: buscar la causa', col(C_AMBAR), [...visual, ...causas, ...d], { lim });
}

/* ---------- IGF-1 y curva ---------- */

export function igf1Acromegalia(v) {
  if (!num(v.igf) || !num(v.lsn) || v.lsn < 20 || v.lsn > 1500 || v.igf > 5000 || !['tipico', 'dudoso', 'no'].includes(v.cuadro)) return null;
  const x = v.igf / v.lsn, veces = Math.round(x * 100) / 100, d = [];
  const conCurva = num(v.gh);
  if (conCurva && v.gh > 500) return null;
  const imc = num(v.imc) && v.imc >= 12 && v.imc <= 90 ? v.imc : null;
  if (num(v.imc) && imc === null) return null;
  const corte = imc !== null && imc >= 25 ? 0.2 : 0.4;
  const frena = conCurva ? v.gh < corte : null;
  const txt = `IGF-1 de ${veces.toFixed(2)} veces el límite para la edad (corte: 1.3).`;
  d.push(txt);
  if (conCurva) d.push(`Curva: mínimo de ${v.gh} µg/L con corte de ${corte}. ${frena ? 'Sí frena.' : 'No frena.'}` + (imc === null ? ' Falta el IMC: con 25 o más el corte es 0.2.' : ''));
  const x2 = { veces, corte, frena };
  if (v.embarazo) return R('embarazo', 'En el embarazo no se interpreta', C_AZUL, ['La placenta produce su propia hormona de crecimiento.', 'Decidir por la clínica y los campos visuales. Repetir después del parto.'], x2);
  const falsos = [];
  if (v.estrogeno) falsos.push('El estrógeno oral baja la IGF-1 y altera la curva: suspenderlo 4 semanas y repetir.');
  if (v.baja) falsos.push('La diabetes descontrolada, el daño hepático y la desnutrición bajan la IGF-1: corregir y repetir.');
  const confusor = falsos.length > 0;
  if (x > 1.3 && v.cuadro === 'tipico') return R('confirmada', 'Acromegalia confirmada', C_ROJO, [...d, ...(frena === true ? ['La curva que sí frena no la descarta con este cuadro: ocurre al inicio o en tumores pequeños.'] : conCurva ? [] : ['La curva de glucosa no es necesaria.']), 'Resonancia de hipófisis, prolactina y las demás hormonas.', 'Buscar apnea, corazón, glucosa y fracturas.'], x2);
  if (x > 1) {
    if (frena === false) return R('probable', 'Apoya acromegalia', C_NARANJA, [...d, 'Resonancia de hipófisis y centro con experiencia.', ...falsos], x2);
    if (frena === true) return R('pocoProbable', 'La curva no la apoya: vigilar', C_AMBAR, [...d, 'Repetir la IGF-1 en el mismo laboratorio en unos meses.', ...falsos], x2);
    return R('dudosa', 'Dudosa: falta la curva', C_AMBAR, [...d, 'Repetir la IGF-1 con el mismo ensayo.', 'Curva con 75 g de glucosa: hormona de crecimiento a los 30, 60, 90 y 120 minutos.', ...falsos], x2);
  }
  if (frena === false) return R('discordante', 'No coinciden: no descartar', C_AMBAR, [...d, 'Repetir las dos en el mismo laboratorio y revisar edad, IMC, glucosa y estrógenos.', ...falsos], x2);
  if (confusor || v.cuadro === 'tipico') return R('repetir', 'Normal, pero no basta para descartarla', C_AMBAR, [...d, ...falsos, ...(v.cuadro === 'tipico' ? ['Con un cuadro típico: repetir y hacer curva de glucosa.'] : [])], x2);
  return R('normal', 'Acromegalia poco probable', C_VERDE, [...d, 'Buscar otra explicación. Repetir solo si aparecen cambios nuevos.'], x2);
}

/* ---------- Cabergolina ---------- */

export function cabergolinaVigilancia(v) {
  if (v.liquido) return R('fuga', 'Posible fuga de líquido: neurocirugía hoy', C_ROJO, ['Líquido claro por la nariz al reducirse el tumor.', 'Riesgo de meningitis: preguntar por fiebre y rigidez de cuello.', 'Enviar el líquido para beta-2 transferrina.']);
  if (v.visual) return R('visual', 'Visión o dolor de cabeza nuevos: hoy', C_ROJO, ['Campos visuales y resonancia.', 'Pensar en apoplejía o en un tumor que crece.', 'Si la visión no mejora de forma clara en 2 semanas de cabergolina: cirugía.']);
  if (!num(v.dosis) || v.dosis < 0.125 || v.dosis > 21 || !num(v.meses) || v.meses > 600 || !['normal', 'alta'].includes(v.prl) || !['nd', 'nada', 'mitad', 'menos', 'igual'].includes(v.tumor)) return null;
  const alto = v.dosis > 2, d = [];
  const eco = v.valvula ? 'Ecocardiograma cada año: ya hay un cambio en las valvas. Que lo revise alguien con experiencia antes de decidir.'
    : alto ? 'Ecocardiograma cada año (más de 2 mg por semana).' : 'Ecocardiograma antes de iniciar y cada 5 años (hasta 2 mg por semana).';
  d.push(eco);
  const ecoAnios = v.valvula || alto ? 1 : 5;
  if (v.embarazo) return R('embarazo', 'Embarazo: suspender la cabergolina', C_NARANJA, ['Excepción a valorar: tumor grande, invasor o junto al quiasma.', 'No medir prolactina. Vigilar dolor de cabeza y visión.', 'La exposición de las primeras semanas no se ha asociado con daño.'], { ecoAnios });
  if (v.impulsos) return R('impulsos', 'Conducta impulsiva: reducir o suspender', C_NARANJA, ['Hablar con el paciente y con su familia.', 'Endocrinología para otra opción: cirugía o cambio de tratamiento.', ...d], { ecoAnios });
  if (v.prl === 'normal' && v.meses >= 24 && (v.tumor === 'nada' || v.tumor === 'mitad')) {
    return R('suspender', v.tumor === 'nada' ? 'Se puede intentar suspenderla' : 'Suspender solo en casos elegidos', v.tumor === 'nada' ? C_VERDE : C_AZUL, [
      v.tumor === 'nada' ? 'Cumple: 2 años o más, prolactina normal y sin tumor visible. Algunos grupos piden 3 años.' : 'Queda un resto: solo si está lejos del quiasma y la prolactina está en la parte baja del rango.',
      'Reducir por pasos.', 'Prolactina cada 3 meses el primer año y después cada año.', 'Si no se suspende: ' + eco.charAt(0).toLowerCase() + eco.slice(1)], { ecoAnios });
  }
  if (v.prl === 'normal' && v.tumor !== 'igual') return R('control', 'Buen control: seguir', C_VERDE, ['Usar la menor dosis que lo mantenga.', v.meses < 24 ? 'Suspenderla se valora a partir de los 2 años.' : 'Falta saber del tumor o se redujo poco: todavía no suspender.', ...(v.tumor === 'nd' ? ['Resonancia pendiente: dentro del primer año, o a los 3 a 6 meses si es grande.'] : []), ...d], { ecoAnios });
  if (v.meses >= 6 && v.maxima) return R('resistencia', 'Resistencia probable', C_NARANJA, ['Confirmar que la toma y que no hay un fármaco que suba la prolactina.', 'Cirugía con un equipo experto. Radioterapia si crece después.', ...d], { ecoAnios });
  return R('ajustar', v.prl === 'alta' ? 'Todavía no hay control: ajustar' : 'Prolactina normal, pero el tumor no se reduce', C_AMBAR, [
    v.prl === 'alta' ? 'Revisar si la toma. Subir por pasos y repetir la prolactina.' : 'Repetir la resonancia y revisar el diagnóstico: puede ser otro tumor que comprime el tallo.',
    'Resistencia se define tras 6 meses con la dosis máxima tolerada.', ...(v.dosis >= 3.5 ? ['Ya está en el máximo habitual (3.5 mg por semana): endocrinología.'] : []), ...d], { ecoAnios });
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, label, type: 'checkbox' });
const sel = (name, id, label, options) => ({ name, id, label, type: 'select', options: [{ value: '', label: 'Elige' }, ...options.map(([value, l]) => ({ value, label: l }))], required: false });
const n = (name, id, label, placeholder, row, step = 'any') => ({ name, id, label, type: 'number', placeholder, step, min: 0, required: false, ...(row ? { row } : {}) });

export const calculators = [
  {
    key: 'prolactinaAlta', title: 'Prolactina alta: qué puede ser', accent: '#7a4a63',
    subtitle: 'Según la cifra, los fármacos y el tamaño del tumor.',
    incompleteMsg: 'Faltan la prolactina, el sexo o el resultado de la resonancia.',
    fields: [
      n('prl', 'prl-valor', 'Prolactina (ng/mL)', 'Ej. 68', 'a'),
      { ...sel('sexo', 'prl-sexo', 'Sexo', [['mujer', 'Mujer'], ['hombre', 'Hombre']]), row: 'a' },
      sel('tumor', 'prl-tumor', 'Resonancia de hipófisis', [['nd', 'No se ha hecho'], ['no', 'Normal'], ['micro', 'Tumor de hasta 10 mm'], ['macro', 'Tumor de más de 10 mm']]),
      chk('sintomas', 'prl-sintomas', 'Tiene síntomas (reglas, deseo, leche, infertilidad)'),
      chk('farmaco', 'prl-farmaco', 'Toma antipsicótico, metoclopramida u opioide'),
      chk('embarazo', 'prl-embarazo', 'Embarazo'),
      chk('visual', 'prl-visual', 'Pérdida de la visión')
    ],
    compute: prolactinaAlta,
    format: r => formatear(r, 'Endocrine Society 2011 y revisión de 2023. Las cifras orientan: no sustituyen a la resonancia ni al endocrinólogo.'),
    fragment: r => r.titulo
  },
  {
    key: 'igf1Acromegalia', title: 'IGF-1 y curva de glucosa', accent: '#5d5678',
    subtitle: 'Dice si la acromegalia queda confirmada o hace falta más.',
    incompleteMsg: 'Faltan la IGF-1, el límite superior para la edad o el cuadro clínico.',
    fields: [
      n('igf', 'igf-valor', 'IGF-1 (ng/mL)', 'Ej. 520', 'a'),
      n('lsn', 'igf-lsn', 'Límite superior para su edad', 'Ej. 250', 'a'),
      sel('cuadro', 'igf-cuadro', 'Cuadro clínico', [['tipico', 'Típico: manos, pies y cara'], ['dudoso', 'Dudoso o solo una pista'], ['no', 'Sin datos']]),
      n('gh', 'igf-gh', 'GH mínima en la curva (µg/L)', 'Opcional', 'b'),
      n('imc', 'igf-imc', 'IMC (kg/m²)', 'Opcional', 'b'),
      chk('estrogeno', 'igf-estrogeno', 'Toma estrógeno oral'),
      chk('baja', 'igf-baja', 'Diabetes descontrolada, hepatopatía o desnutrición'),
      chk('embarazo', 'igf-embarazo', 'Embarazo')
    ],
    compute: igf1Acromegalia,
    format: r => formatear(r, 'Consenso de 2024. Los cortes de la curva dependen del ensayo: confirma con tu laboratorio.'),
    fragment: r => r.titulo
  },
  {
    key: 'cabergolinaVigilancia', title: 'Cabergolina: vigilancia', accent: '#4a5a6b',
    subtitle: 'Ecocardiograma, resistencia y cuándo suspender.',
    incompleteMsg: 'Faltan la dosis semanal, los meses, la prolactina o el tumor.',
    fields: [
      n('dosis', 'cab-dosis', 'Dosis total por semana (mg)', 'Ej. 1', 'a'),
      n('meses', 'cab-meses', 'Meses de tratamiento', 'Ej. 30', 'a', '1'),
      sel('prl', 'cab-prl', 'Prolactina actual', [['normal', 'Normal'], ['alta', 'Alta']]),
      sel('tumor', 'cab-tumor', 'Tumor en la última resonancia', [['nd', 'Sin resonancia de control'], ['nada', 'Ya no se ve'], ['mitad', 'Se redujo a la mitad o más'], ['menos', 'Se redujo menos de la mitad'], ['igual', 'Igual o más grande']]),
      chk('maxima', 'cab-maxima', 'Ya usa la dosis máxima que tolera'),
      chk('valvula', 'cab-valvula', 'Ecocardiograma con valvas engrosadas o rígidas'),
      chk('impulsos', 'cab-impulsos', 'Apuestas, compras, comida o sexo sin control'),
      chk('embarazo', 'cab-embarazo', 'Embarazo'),
      chk('liquido', 'cab-liquido', 'Líquido claro por la nariz'),
      chk('visual', 'cab-visual', 'Dolor de cabeza súbito o pérdida visual')
    ],
    compute: cabergolinaVigilancia,
    format: r => formatear(r, 'Ecocardiograma según la postura británica de 2019, la más cauta. No suspender la cabergolina sin hablar con endocrinología.'),
    fragment: r => r.titulo
  }
];
