// topics/antidotos/calculators.js - buscador de antídotos y dosis de los que no tienen tema propio.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   buscadorAntidotos: resume las fichas. Si el tóxico tiene su tema, no repite la dosis: dice dónde está.
//   fabDigoxina: [4]. Paro, 5 viales; peligro, 1 o 2; sin peligro, nivel (ng/mL) × peso × 0,005 y solo con más de 12 ng/mL o síntomas molestos.
//   insulinaDosisAlta: [5] y [6]. Bolo de 1 U/kg y 1 U/kg/h; 25 g de glucosa si está por debajo de 11,1 mmol/L (200 mg/dL).
//   bicarbonatoQrs: [7]. QRS de más de 100 ms, de 1 a 2 mEq/kg, pH máximo de 7,55.
//   azulMetileno: [12]. De 1 a 2 mg/kg en 5 min y total de 7 mg/kg; al 1 % son 10 mg por mL.
//   emulsionLipidica: [8] bolo e infusión; [1] límite de 10 a 12 mL/kg en 30 min (se usa el más bajo).

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_MORADO = '#5a3a6b';
const C_NARANJA = '#a8562a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const entre = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b;
const vacio = x => x === null || x === undefined || x === '' || Number.isNaN(x);
const coma = (x, d = 1) => String(Number(x.toFixed(d))).replace('.', ',');
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const pesoOk = p => entre(p, 30, 250);

/* ---------- Buscador ---------- */
// [etiqueta, antídoto, cuándo, dosis, error que evitar]
export const ANTIDOTOS = {
  opioide: ['Opioide', 'Naloxona', 'Respiración lenta o ausente. Ventilar primero.', 'La dosis está en «Intoxicación por depresores del SNC».', 'Dura menos que muchos opioides: puede volver a caer.'],
  benzo: ['Benzodiacepina', 'Flumazenil, casi nunca', 'Sobre todo sedación de un procedimiento, sin uso crónico.', 'La dosis está en «Intoxicación por depresores del SNC».', 'No darlo con epilepsia, uso crónico, QRS ancho o mezcla desconocida.'],
  organofosforado: ['Organofosforado o carbamato', 'Atropina', 'Baba, broncorrea, bradicardia y pupilas pequeñas.', 'La dosis está en «Intoxicación por insecticidas y raticidas».', 'La meta es secar los pulmones, no agrandar la pupila.'],
  raticida: ['Raticida anticoagulante', 'Vitamina K1', 'INR alto o sangrado.', 'La dosis está en «Intoxicación por insecticidas y raticidas».', 'No suspenderla cuando el INR se normaliza: el tóxico dura semanas.'],
  alcoholes: ['Metanol o etilenglicol', 'Fomepizol o etanol', 'Acidosis con brecha aniónica alta, visión borrosa o ingesta segura.', 'La dosis está en «Intoxicación por alcoholes tóxicos».', 'No esperar el nivel. Valorar diálisis pronto.'],
  salicilatos: ['Aspirina', 'Bicarbonato, para alcalinizar la orina', 'Zumbidos, respiración rápida y acidosis.', 'La dosis está en «Intoxicación por salicilatos».', 'Intubar sin hiperventilar puede matar.'],
  paracetamol: ['Paracetamol', 'Acetilcisteína', 'Nivel por encima de la línea, o sin nivel y con dosis tóxica.', 'La dosis está en «Daño hepático por fármacos (DILI)».', 'No esperar síntomas: al inicio no los hay.'],
  metotrexato: ['Metotrexato', 'Ácido folínico y glucarpidasa', 'Nivel alto o falla renal tras una dosis alta.', 'La dosis está en «Nefrotoxicidad por fármacos».', 'No juntar los dos en las mismas 2 horas.'],
  digoxina: ['Digoxina', 'Anticuerpos Fab', 'Arritmia ventricular, bloqueo alto, potasio mayor de 6,5 o choque.', 'Paro: 5 viales. Peligro sin paro: 1 o 2 y repetir. Hay calculadora.', 'No guiarse por el nivel después de darlos.'],
  calcio: ['Calcioantagonista', 'Calcio e insulina en dosis alta', 'Hipotensión, bradicardia o bloqueo.', 'Cloruro de calcio al 10 %, de 10 a 20 mL. Insulina, 1 U/kg y luego 1 U/kg por hora.', 'No esperar al choque terminal para la insulina.'],
  beta: ['Betabloqueante', 'Insulina en dosis alta; glucagón después', 'Hipotensión con mala contracción.', 'Insulina, 1 U/kg y luego de 0,5 a 1 U/kg por hora. Glucagón, de 5 a 10 mg por vena.', 'El glucagón provoca vómito. No retrasar el vasopresor.'],
  triciclico: ['Tricíclico u otro con QRS ancho', 'Bicarbonato de sodio', 'QRS de más de 100 ms.', 'De 1 a 2 mEq/kg en bolo; repetir según el QRS.', 'No dar fisostigmina ni flumazenil.'],
  anestesico: ['Anestésico local', 'Emulsión lipídica al 20 %', 'Convulsión, arritmia o paro tras infiltrar.', 'Bolo de 1,5 mL/kg y luego 0,25 mL/kg por minuto.', 'No pasar de 10 a 12 mL/kg en los primeros 30 minutos.'],
  cianuro: ['Cianuro o humo de incendio', 'Hidroxocobalamina', 'Coma, choque o acidosis láctica grave.', '5 g por vena. Máximo total de 10 g.', 'Evitar nitritos si hubo humo. Tomar muestras antes.'],
  monoxido: ['Monóxido de carbono', 'Oxígeno al 100 %', 'Con solo sospecharlo.', 'Mascarilla con reservorio, presión positiva o tubo.', 'El oxímetro común puede marcar normal.'],
  metahb: ['Metahemoglobinemia', 'Azul de metileno', 'Desde 20 % con síntomas o 30 % sin ellos.', 'De 1 a 2 mg/kg por vena en 5 minutos.', 'No darlo en la deficiencia de G6PD.'],
  sulfonilurea: ['Sulfonilurea', 'Octreotido', 'Hipoglucemia que se repite.', 'De 50 a 100 microgramos bajo la piel cada 6 a 12 horas.', 'La glucosa sola mantiene el ciclo. Vigilar 12 horas tras la última dosis.'],
  isoniazida: ['Isoniazida', 'Piridoxina', 'Convulsiones o ingesta de más de 20 mg/kg.', 'Un gramo por cada gramo ingerido; 5 g si no se sabe.', 'Si no hay intravenosa, dar tabletas por sonda.'],
  anticolinergico: ['Anticolinérgico', 'Fisostigmina', 'Delirium importante con electrocardiograma normal.', 'De 1 a 2 mg por vena en 5 minutos.', 'No darla si pudo haber un tricíclico.'],
  heparina: ['Heparina', 'Protamina', 'Sangrado grave.', 'Lenta, en 10 a 15 minutos. La dosis por unidades está en «Enfermedad Cerebrovascular».', 'Revierte solo en parte las de bajo peso.'],
  anticoagulante: ['Warfarina o anticoagulante directo', 'Según cuál sea', 'Sangrado que amenaza la vida.', 'Warfarina: vitamina K, 10 mg por vena, con complejo protrombínico. Dabigatrán: idarucizumab, 5 g. Apixabán o rivaroxabán: complejo protrombínico.', 'La vitamina K sola tarda horas.'],
  valproato: ['Valproato', 'Carnitina', 'Somnolencia con daño hepático o amonio alto.', '100 mg/kg por vena y luego un máximo de 3 g cada 8 horas.', 'Llamar a toxicología.'],
  hierro: ['Hierro', 'Deferoxamina', 'Choque, acidosis o hierro sérico muy alto.', 'Preguntar la dosis a toxicología: aquí no se incluye.', 'El carbón no lo atrapa.'],
  ninguno: ['No sé qué tomó', 'Ninguno a ciegas', 'Soporte, glucosa, electrocardiograma y paracetamol sérico.', 'Naloxona solo si respira lento; glucosa si está baja.', 'No dar flumazenil ni fisostigmina para «ver qué pasa».']
};
export function buscadorAntidotos(v) {
  const a = Object.hasOwn(ANTIDOTOS, v.toxico || '') ? ANTIDOTOS[v.toxico] : null;
  if (!a) return null;
  return R(v.toxico, `${a[0]}: ${a[1]}`, v.toxico === 'ninguno' ? C_AMBAR : C_VERDE, [`<strong>Cuándo:</strong> ${a[2]}`, `<strong>Cuánto:</strong> ${a[3]}`, `<strong>Cuidado:</strong> ${a[4]}`]);
}

/* ---------- Digoxina ---------- */
export function fabDigoxina(v) {
  if (!['paro', 'peligro', 'molesto', 'sin'].includes(v.estado)) return null;
  const vigilar = 'Vigilar potasio, ritmo y función renal. El nivel ya no sirve después de la dosis.';
  if (v.estado === 'paro') return R('paro', '5 viales ahora', C_ROJO, ['Son 200 mg. Si hay menos, dar los que haya.', 'Otros 5 a los 30 minutos si no responde.', 'Seguir con la reanimación habitual.'], { viales: 5 });
  const kAlto = entre(v.potasio, 6.5001, 12);
  if (v.estado === 'peligro' || kAlto) return R('peligro', '1 o 2 viales ahora', C_ROJO, [...(kAlto && v.estado !== 'peligro' ? [`Potasio de ${coma(v.potasio)}: ya es un dato de peligro.`] : []), 'No esperar el nivel de digoxina.', 'Repetir 1 o 2 según la respuesta.', vigilar], { viales: 2 });
  if (vacio(v.nivel) || vacio(v.peso) || !entre(v.nivel, 0, 100) || !pesoOk(v.peso)) return null;
  if (v.horas === 'menos') return R('temprano', 'Todavía no calcular con ese nivel', C_AMBAR, ['Antes de 6 horas el nivel sale más alto de lo real.', 'Repetirlo entre las 8 y las 12 horas de la última toma.', 'Si aparece un dato de peligro, dar de 1 a 2 viales sin esperar.'], { viales: 0 });
  if (v.horas !== 'mas') return null;
  if (v.estado === 'sin' && v.nivel <= 12) return R('no', 'Sin Fab por ahora', C_VERDE, ['Suspender la digoxina.', 'Corregir potasio y magnesio con cuidado.', 'Electrocardiogramas seriados. Cambiar de decisión si aparece un dato de peligro.'], { viales: 0 });
  const exacto = v.nivel * v.peso * 0.005, viales = Math.max(1, Math.ceil(exacto - 1e-9));
  return R('calculo', viales === 1 ? '1 vial' : `${viales} viales`, C_NARANJA, [`${coma(v.nivel)} × ${coma(v.peso)} × 0,005 = ${coma(exacto, 2)}, redondeado hacia arriba.`, 'Es la mitad de lo que neutraliza toda la digoxina: suele bastar.', 'Decidirlo con cardiología o toxicología.', vigilar], { viales });
}

/* ---------- Insulina en dosis alta ---------- */
export function insulinaDosisAlta(v) {
  if (!pesoOk(v.peso) || !entre(v.glucosa, 10, 1500) || !['calcio', 'beta'].includes(v.toxico)) return null;
  const u = Math.round(v.peso), baja = v.glucosa < 200;
  const inf = v.toxico === 'beta' ? `Infusión: de ${coma(v.peso * 0.5, 0)} a ${u} U por hora (0,5 a 1 U/kg).` : `Infusión: ${u} U por hora (1 U/kg).`;
  return R(baja ? 'con-glucosa' : 'sin-glucosa', `Bolo: ${u} U de insulina regular`, C_NARANJA, [inf,
    baja ? `Glucosa de ${coma(v.glucosa, 0)}: dar 25 g de glucosa por vena con el bolo.` : `Glucosa de ${coma(v.glucosa, 0)}: no necesita glucosa con el bolo, pero sí después, según las mediciones.`,
    'Glucosa cada 15 a 30 minutos, con meta de 110 a 220 mg/dL.', 'Potasio cada 30 minutos.',
    v.toxico === 'calcio' ? `Si no responde y contrae mal, se puede subir hasta ${u * 10} U por hora (10 U/kg).` : `Si no responde, subir 0,5 U/kg cada 15 minutos, hasta ${u * 4} U por hora (4 U/kg).`,
    'Que otra persona confirme la dosis. No es un error: es intencional.'], { bolo: u });
}

/* ---------- QRS ancho ---------- */
export function bicarbonatoQrs(v) {
  if (!entre(v.qrs, 40, 300)) return null;
  const hayPh = !vacio(v.ph);
  if (hayPh && !entre(v.ph, 6.5, 8)) return null;
  if (v.qrs <= 100) return R('normal', 'Sin bicarbonato por ahora', C_VERDE, ['El QRS no pasa de 100 ms.', 'Repetir el electrocardiograma: puede ensancharse en horas.', 'Si hay una R de 3 mm o más en aVR, o una arritmia de complejo ancho, tratar igual y llamar a toxicología.']);
  if (hayPh && v.ph > 7.55) return R('alcalino', 'No más bicarbonato ahora', C_AMBAR, [`El pH de ${coma(v.ph, 2)} ya pasa de 7,55.`, 'Medir y reponer el potasio.', 'Si el QRS sigue ancho o hay arritmia: llamar a toxicología y valorar lidocaína.']);
  if (!pesoOk(v.peso)) return null;
  return R(v.qrs > 160 ? 'muy-ancho' : 'ancho', `Bolo: de ${coma(v.peso, 0)} a ${coma(v.peso * 2, 0)} mEq de bicarbonato`, C_ROJO, [
    v.qrs > 160 ? 'Más de 160 ms: riesgo de arritmia ventricular.' : 'Más de 100 ms: riesgo de convulsiones.',
    'Repetir el electrocardiograma al terminar. La meta es un QRS menor de 100 ms.', 'Si se estrecha, seguir con infusión. Si es dudoso, repetir el bolo.', 'Vigilar pH y potasio. No pasar de 7,55.'], { min: Math.round(v.peso), max: Math.round(v.peso * 2) });
}

/* ---------- Azul de metileno ---------- */
export function azulMetileno(v) {
  if (!entre(v.metahb, 0, 100)) return null;
  const corte = v.fragil ? 10 : v.sintomas ? 20 : 30;
  const pct = coma(v.metahb);
  if (v.metahb < corte) return R('esperar', 'Todavía no hace falta', C_VERDE, [`${pct} %: por debajo del corte de ${corte} % para este paciente.`, 'Retirar el oxidante y dar oxígeno.', 'Repetir la cooximetría. Si aparecen síntomas, volver a calcular.']);
  if (v.g6pd) return R('g6pd', 'No dar azul de metileno', C_ROJO, ['Con deficiencia de G6PD puede destruir los glóbulos rojos y empeorar.', 'Ácido ascórbico; exanguinotransfusión si es grave.', 'Llamar a hematología y toxicología.']);
  if (!pesoOk(v.peso)) return null;
  const a = v.peso, b = v.peso * 2;
  return R(v.serotonina ? 'cuidado' : 'dar', `De ${coma(a, 0)} a ${coma(b, 0)} mg por vena en 5 minutos`, v.serotonina ? C_AMBAR : C_AZUL, [
    `Al 1 % son de ${coma(a / 10)} a ${coma(b / 10)} mL.`,
    ...(v.serotonina ? ['Toma un serotoninérgico: puede causar síndrome serotoninérgico. Pesar el riesgo, usar la dosis baja y buscar clonus.'] : []),
    'Repetir a los 30 a 60 minutos si hace falta.', `Total máximo: ${coma(v.peso * 7, 0)} mg (7 mg/kg).`, 'Vigilar 18 horas: puede recaer.'], { min: Math.round(a), max: Math.round(b) });
}

/* ---------- Emulsión lipídica ---------- */
export function emulsionLipidica(v) {
  if (!pesoOk(v.peso) || !['anestesico', 'otro'].includes(v.toxico)) return null;
  const bolo = v.peso * 1.5, min = v.peso * 0.25, tope = v.peso * 10;
  return R(v.toxico, `Bolo: ${coma(bolo, 0)} mL en 1 minuto`, v.toxico === 'anestesico' ? C_NARANJA : C_AMBAR, [
    ...(v.toxico === 'otro' ? ['Es un rescate: solo si el choque no cede con lo demás o hay paro.'] : []),
    `Infusión: ${coma(min)} mL por minuto, de 30 a 60 minutos.`, 'Repetir el bolo una o dos veces si sigue en colapso.',
    `No pasar de ${coma(tope, 0)} mL en los primeros 30 minutos.`, 'Seguir con la reanimación. Tomar las muestras de sangre antes, si se puede.'], { bolo: Math.round(bolo), tope: Math.round(tope) });
}

const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', label, placeholder, step, min: '0', required: false, ...(row ? { row } : {}) });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });

export const calculators = [
  {
    key: 'buscadorAntidotos', title: 'Buscador de antídotos', accent: '#2f6b5a',
    subtitle: 'Elige el tóxico y ve qué dar',
    incompleteMsg: 'Elige el tóxico que sospechas.',
    fields: [sel('toxico', 'atd-b-tox', '¿Qué sospechas?', [['ninguno', ANTIDOTOS.ninguno[0]], ...Object.entries(ANTIDOTOS).filter(([k]) => k !== 'ninguno').map(([k, a]) => [k, a[0]]).sort((a, b) => a[1].localeCompare(b[1], 'es'))])],
    compute: v => buscadorAntidotos(v),
    format: r => formatear(r, 'Solo adultos. El antídoto acompaña al soporte, no lo sustituye. Llamar al centro de toxicología.'),
    fragment: r => r.titulo
  },
  {
    key: 'fabDigoxina', title: 'Digoxina: cuántos viales', accent: C_MORADO,
    subtitle: 'Anticuerpos Fab, vial de 40 mg',
    incompleteMsg: 'Elige cómo está. Si no hay peligro inmediato, faltan el nivel, el peso y las horas desde la última toma.',
    fields: [
      sel('estado', 'atd-d-est', '¿Cómo está?', [['paro', 'En paro'], ['peligro', 'Arritmia ventricular, bloqueo alto o choque'], ['molesto', 'Sin peligro, con vómito o bradicardia molesta'], ['sin', 'Sin síntomas o leves']]),
      n('potasio', 'atd-d-pot', 'Potasio (mmol/L)', 'ej. 5,2', null, '0.1'),
      n('nivel', 'atd-d-niv', 'Digoxina (ng/mL)', 'ej. 4,5', 'a', '0.1'), n('peso', 'atd-d-pes', 'Peso (kg)', 'ej. 70', 'a', '0.1'),
      sel('horas', 'atd-d-hor', 'Desde la última toma', [['menos', 'Menos de 6 horas'], ['mas', '6 horas o más']])
    ],
    compute: v => fabDigoxina(v),
    format: r => formatear(r, 'Consenso de Andrews 2023. El potasio mayor de 6,5 cuenta como peligro aunque no haya arritmia.'),
    fragment: r => `Fab contra digoxina: ${r.titulo}`
  },
  {
    key: 'insulinaDosisAlta', title: 'Insulina en dosis alta', accent: C_NARANJA,
    subtitle: 'Choque por calcioantagonista o betabloqueante',
    incompleteMsg: 'Elige el tóxico y escribe la glucosa y un peso entre 30 y 250 kg.',
    fields: [
      sel('toxico', 'atd-i-tox', 'Tóxico', [['calcio', 'Calcioantagonista'], ['beta', 'Betabloqueante']]),
      n('peso', 'atd-i-pes', 'Peso (kg)', 'ej. 70', 'a', '0.1'), n('glucosa', 'atd-i-glu', 'Glucosa (mg/dL)', 'ej. 180', 'a')
    ],
    compute: v => insulinaDosisAlta(v),
    format: r => formatear(r, 'St-Onge 2017 y Hamzić 2022. Evidencia muy baja. Solo con monitor, en terapia intensiva o urgencias.'),
    fragment: r => r.titulo
  },
  {
    key: 'bicarbonatoQrs', title: 'QRS ancho: bicarbonato', accent: C_ROJO,
    subtitle: 'Tricíclicos y otros bloqueadores de sodio',
    incompleteMsg: 'Escribe el QRS en milisegundos y un peso entre 30 y 250 kg.',
    fields: [n('qrs', 'atd-q-qrs', 'QRS (ms)', 'ej. 130', 'a'), n('peso', 'atd-q-pes', 'Peso (kg)', 'ej. 70', 'a', '0.1'), n('ph', 'atd-q-phh', 'pH, si ya lo tienes', 'ej. 7,38', null, '0.01')],
    compute: v => bicarbonatoQrs(v),
    format: r => formatear(r, 'Yates 2012. Para QRS ancho por un tóxico, no por potasio alto ni bloqueo de rama previo.'),
    fragment: r => r.titulo
  },
  {
    key: 'azulMetileno', title: 'Azul de metileno', accent: C_AZUL,
    subtitle: 'Metahemoglobinemia: ¿toca y cuánto?',
    incompleteMsg: 'Escribe la metahemoglobina y un peso entre 30 y 250 kg.',
    fields: [
      n('metahb', 'atd-m-met', 'Metahemoglobina (%)', 'ej. 28', 'a', '0.1'), n('peso', 'atd-m-pes', 'Peso (kg)', 'ej. 70', 'a', '0.1'),
      chk('sintomas', 'atd-m-sin', 'Disnea, taquicardia, náusea o confusión'), chk('fragil', 'atd-m-fra', 'Anemia o enfermedad del corazón o del pulmón'),
      chk('g6pd', 'atd-m-gpd', 'Deficiencia de G6PD'), chk('serotonina', 'atd-m-ser', 'Toma un antidepresivo serotoninérgico')
    ],
    compute: v => azulMetileno(v),
    format: r => formatear(r, 'Cefalu 2020. No sirve en la enfermedad por hemoglobina M.'),
    fragment: r => `Azul de metileno: ${r.titulo.charAt(0).toLowerCase()}${r.titulo.slice(1)}`
  },
  {
    key: 'emulsionLipidica', title: 'Emulsión lipídica al 20 %', accent: C_AMBAR,
    subtitle: 'Bolo, infusión y límite',
    incompleteMsg: 'Elige el tóxico y escribe un peso magro entre 30 y 250 kg.',
    fields: [sel('toxico', 'atd-l-tox', 'Tóxico', [['anestesico', 'Anestésico local'], ['otro', 'Otro fármaco liposoluble, con choque']]), n('peso', 'atd-l-pes', 'Peso magro (kg)', 'ej. 60', null, '0.1')],
    compute: v => emulsionLipidica(v),
    format: r => formatear(r, 'Antel 2022 y Kobylarz 2023. Usar emulsión al 20 %, no propofol.'),
    fragment: r => `Emulsión lipídica al 20 %. ${r.titulo}`
  }
];

export default { calculators };
