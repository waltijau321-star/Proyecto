// topics/caidas-fragilidad-sarcopenia/calculators.js
// 3 herramientas, todas con compute() puro (se prueban con casos en tests.js):
// - caidas-wfg: estratificación del riesgo de caídas en la comunidad según la figura 1 de las
//   World Falls Guidelines 2022 (Montero-Odasso, Age Ageing; p. 10 del PDF, p. 9 impresa).
//   Bibliografía [1] del tema. La figura pone la marcha alterada en "≤ 0.8 m/s" y el texto de la
//   misma página en "<0.8 m/s": se sigue la figura, que es el algoritmo, y el resultado lo avisa
//   cuando la velocidad es exactamente 0.8. TUG alterado con más de 15 s.
// - fragilidad-fried: fenotipo de Fried, 5 criterios; 3 o más frágil, 1 o 2 prefrágil, 0 no
//   frágil ([1] p. 11; [3] introducción).
// - sarcopenia-ewgsop2: algoritmo F-A-C-S y puntos de corte de la tabla 3 de EWGSOP2 2019 (p. 10
//   del PDF). [2]. La gravedad solo se asigna con la sarcopenia confirmada (tabla 1: "severe if
//   low muscle strength, low muscle quantity/quality and low physical performance are all
//   detected").
// Sin em dash en el archivo (ver [[feedback-no-em-dash]]).

const enRango = (x, min, max) => typeof x === 'number' && isFinite(x) && x >= min && x <= max;

/* ---------------- Estratificación del riesgo de caídas ---------------- */
// Entradas: cayo ('si' | 'no'; caída en los últimos 12 meses), inestable y preocupa (las otras dos
// preguntas clave), lesion, dosOMas, fragil, suelo (no pudo levantarse del suelo) y conciencia
// (pérdida de conciencia o sospecha de síncope): booleanos. velocidad (m/s) y tug (s): opcionales.
// Devuelve null (incompleto), { invalido, motivo } o
// { estrato: 'alto' | 'intermedio' | 'bajo' | null, motivos: [string], plan, sincope, nota }.
// estrato null significa cribado positivo sin gravedad y sin la marcha medida todavía.
export function estratificarCaidas({ cayo, inestable, preocupa, lesion, dosOMas, fragil, suelo, conciencia, velocidad, tug }) {
  if (cayo !== 'si' && cayo !== 'no') return null;
  if (cayo === 'no' && (lesion || dosOMas || suelo)) return { invalido: true, motivo: 'Marcaste una lesión, 2 o más caídas o un tiempo en el suelo, pero indicaste que no hubo caída en los últimos 12 meses.' };
  if (velocidad != null && !enRango(velocidad, 0.05, 3)) return { invalido: true, motivo: 'Revisa la velocidad de la marcha: de 0.05 a 3 m/s.' };
  if (tug != null && !enRango(tug, 3, 300)) return { invalido: true, motivo: 'Revisa el TUG: de 3 a 300 segundos.' };

  const positivo = cayo === 'si' || inestable || preocupa;
  if (!positivo) {
    const nota = fragil ? 'La fragilidad no cambia el estrato sin un cribado positivo, pero tiene su propio plan de manejo.' : '';
    return { estrato: 'bajo', motivos: ['sin caídas en el último año y las 3 preguntas clave negativas'], plan: 'Educación sobre prevención de caídas y consejo de actividad física, con ejercicio de equilibrio y funcional. Reevaluar en un año: riesgo bajo no es riesgo nulo.', sincope: !!conciencia, nota };
  }

  const motivos = [];
  if (lesion) motivos.push('caída con lesión');
  if (dosOMas) motivos.push('2 o más caídas en el año');
  if (fragil) motivos.push('fragilidad');
  if (suelo) motivos.push('quedarse en el suelo sin poder levantarse');
  if (conciencia) motivos.push('pérdida de conciencia o sospecha de síncope');
  if (motivos.length) {
    return { estrato: 'alto', motivos, plan: 'Valoración multifactorial e intervención individualizada con varios componentes, acordada con la persona. Seguimiento a los 30 a 90 días.', sincope: !!conciencia, nota: '' };
  }

  if (velocidad == null && tug == null) {
    return { estrato: null, motivos: ['cribado positivo sin criterios de gravedad'], plan: 'Falta evaluar la marcha y el equilibrio: mide la velocidad de la marcha en 4 m (la prueba recomendada) o el TUG para separar el riesgo intermedio del bajo.', sincope: false, nota: '' };
  }

  const velAlterada = velocidad != null && velocidad <= 0.8;
  const tugAlterado = tug != null && tug > 15;
  let nota = '';
  if (velocidad === 0.8) nota = 'Con exactamente 0.8 m/s la figura del algoritmo cuenta la marcha como alterada (0.8 o menos), aunque el texto de la guía da el corte como menor de 0.8.';
  if (velocidad != null && tug != null && velAlterada !== tugAlterado) nota += (nota ? ' ' : '') + 'La velocidad de la marcha y el TUG no coinciden; la velocidad es la prueba recomendada (1A) y el TUG la alternativa (1B), con evidencia menos consistente.';

  if (velAlterada || tugAlterado) {
    const m = [];
    if (velAlterada) m.push(`velocidad de la marcha de ${velocidad} m/s`);
    if (tugAlterado) m.push(`TUG de ${tug} s`);
    return { estrato: 'intermedio', motivos: ['cribado positivo sin criterios de gravedad', 'marcha o equilibrio alterados: ' + m.join(' y ')], plan: 'Ejercicio dirigido de equilibrio, marcha y fuerza, idealmente con fisioterapeuta, más educación sobre prevención de caídas. Reevaluar en un año.', sincope: false, nota };
  }
  return { estrato: 'bajo', motivos: ['cribado positivo sin criterios de gravedad', 'marcha y equilibrio normales'], plan: 'Educación sobre prevención de caídas y consejo de actividad física. Reevaluar en un año.', sincope: false, nota };
}

/* ---------------- Fenotipo de fragilidad de Fried ---------------- */
// Cinco booleanos. Devuelve { n, categoria: 'fragil' | 'prefragil' | 'robusto', criterios }.
export function fenotipoFried({ marcha, actividad, peso, agotamiento, debilidad }) {
  const criterios = [];
  if (debilidad) criterios.push('debilidad (prensión baja)');
  if (marcha) criterios.push('marcha lenta');
  if (peso) criterios.push('pérdida de peso no intencional');
  if (agotamiento) criterios.push('agotamiento autorreferido');
  if (actividad) criterios.push('baja actividad física');
  const n = criterios.length;
  return { n, categoria: n >= 3 ? 'fragil' : n >= 1 ? 'prefragil' : 'robusto', criterios };
}

/* ---------------- Sarcopenia según EWGSOP2 ---------------- */
// sexo: 'h' | 'm'. Fuerza: prension (kg) y/o silla (s para 5 repeticiones); hace falta al menos una.
// Masa: asm (kg) y/o asmTalla (kg/m2), opcionales. Desempeño: marcha (m/s), sppb (0 a 12), tug (s)
// y c400 (no completa 400 m o tarda 6 minutos o más), opcionales.
// Devuelve null, { invalido, motivo } o
// { categoria: 'sin' | 'probable' | 'confirmada' | 'grave', hallazgos: [string], plan, falta }.
export const CORTES_EWGSOP2 = {
  h: { prension: 27, asm: 20, asmTalla: 7.0 },
  m: { prension: 16, asm: 15, asmTalla: 5.5 },
  silla: 15, marcha: 0.8, sppb: 8, tug: 20
};
export function sarcopeniaEWGSOP2({ sexo, prension, silla, asm, asmTalla, marcha, sppb, tug, c400 }) {
  if (sexo !== 'h' && sexo !== 'm') return null;
  if (prension == null && silla == null) return null;
  if (prension != null && !enRango(prension, 0, 100)) return { invalido: true, motivo: 'Revisa la prensión: de 0 a 100 kg.' };
  if (silla != null && !enRango(silla, 1, 120)) return { invalido: true, motivo: 'Revisa la prueba de la silla: de 1 a 120 segundos.' };
  if (asm != null && !enRango(asm, 1, 60)) return { invalido: true, motivo: 'Revisa la masa muscular apendicular: de 1 a 60 kg.' };
  if (asmTalla != null && !enRango(asmTalla, 1, 20)) return { invalido: true, motivo: 'Revisa el ASM/talla²: de 1 a 20 kg/m².' };
  if (marcha != null && !enRango(marcha, 0.05, 3)) return { invalido: true, motivo: 'Revisa la velocidad de la marcha: de 0.05 a 3 m/s.' };
  if (sppb != null && !(Number.isInteger(sppb) && sppb >= 0 && sppb <= 12)) return { invalido: true, motivo: 'El SPPB va de 0 a 12 puntos, en números enteros.' };
  if (tug != null && !enRango(tug, 3, 300)) return { invalido: true, motivo: 'Revisa el TUG: de 3 a 300 segundos.' };

  const c = CORTES_EWGSOP2[sexo];
  const hallazgos = [];
  const prensionBaja = prension != null && prension < c.prension;
  const sillaBaja = silla != null && silla > CORTES_EWGSOP2.silla;
  if (prensionBaja) hallazgos.push(`prensión de ${prension} kg (corte: menos de ${c.prension})`);
  if (sillaBaja) hallazgos.push(`silla en ${silla} s (corte: más de 15)`);
  if (!prensionBaja && !sillaBaja) {
    return { categoria: 'sin', hallazgos: ['fuerza normal'], plan: 'Sin sarcopenia por EWGSOP2. Repetir la búsqueda más adelante; la ICFSR propone hacerlo cada año o tras un evento de salud mayor.', falta: '' };
  }

  const masaMedida = asm != null || asmTalla != null;
  const asmBaja = asm != null && asm < c.asm;
  const asmTallaBaja = asmTalla != null && asmTalla < c.asmTalla;
  if (asmBaja) hallazgos.push(`ASM de ${asm} kg (corte: menos de ${c.asm})`);
  if (asmTallaBaja) hallazgos.push(`ASM/talla² de ${asmTalla} kg/m² (corte: menos de ${c.asmTalla})`);
  const confirmada = asmBaja || asmTallaBaja;

  const intervenir = 'Buscar las causas (otras causas de debilidad: depresión, ictus, trastornos del equilibrio, enfermedad vascular periférica) e iniciar la intervención: entrenamiento de fuerza, y considerar suplemento de proteínas o una dieta rica en proteínas junto con el ejercicio.';
  if (!confirmada) {
    return {
      categoria: 'probable', hallazgos, plan: 'La fuerza baja basta para actuar. ' + intervenir,
      falta: masaMedida ? 'La masa medida no es baja, así que no se confirma; la fuerza baja sigue justificando la intervención.' : 'Para confirmarla, medir la masa muscular (DXA de preferencia, o BIA).'
    };
  }

  const desempMedido = marcha != null || sppb != null || tug != null || c400;
  const bajos = [];
  if (marcha != null && marcha <= CORTES_EWGSOP2.marcha) bajos.push(`marcha de ${marcha} m/s (corte: 0.8 o menos)`);
  if (sppb != null && sppb <= CORTES_EWGSOP2.sppb) bajos.push(`SPPB de ${sppb} (corte: 8 o menos)`);
  if (tug != null && tug >= CORTES_EWGSOP2.tug) bajos.push(`TUG de ${tug} s (corte: 20 o más)`);
  if (c400) bajos.push('400 m sin completar o en 6 minutos o más');
  if (bajos.length) {
    return { categoria: 'grave', hallazgos: hallazgos.concat(bajos), plan: 'Fuerza, masa y desempeño bajos. ' + intervenir + ' Valorar también el riesgo de caídas.', falta: '' };
  }
  return {
    categoria: 'confirmada', hallazgos, plan: 'Fuerza y masa bajas. ' + intervenir,
    falta: desempMedido ? '' : 'Para graduar la gravedad, medir el desempeño: velocidad de la marcha, SPPB, TUG o 400 m.'
  };
}

const ESTRATO_TITULO = { alto: 'Riesgo ALTO de caídas', intermedio: 'Riesgo INTERMEDIO de caídas', bajo: 'Riesgo BAJO de caídas' };
const FRIED_TITULO = { fragil: 'Frágil', prefragil: 'Prefrágil', robusto: 'No frágil' };
const SARC_TITULO = { sin: 'Sin sarcopenia', probable: 'Sarcopenia probable', confirmada: 'Sarcopenia confirmada', grave: 'Sarcopenia grave' };

export const calculators = [
  {
    key: 'caidas-wfg', title: 'Estratificación del riesgo de caídas', accent: '#4f6b3a',
    subtitle: 'Algoritmo de las World Falls Guidelines 2022 para el adulto mayor en la comunidad',
    incompleteMsg: 'Indica si hubo alguna caída en los últimos 12 meses.',
    fields: [
      { name: 'cayo', id: 'cfs-wfg-cayo', type: 'select', label: '¿Se cayó en los últimos 12 meses?', options: [
        { value: '', label: 'Selecciona' },
        { value: 'no', label: 'No' },
        { value: 'si', label: 'Sí' } ] },
      { name: 'inestable', id: 'cfs-wfg-inest', type: 'checkbox', label: 'Se siente inestable al estar de pie o al caminar' },
      { name: 'preocupa', id: 'cfs-wfg-preoc', type: 'checkbox', label: 'Le preocupa caerse' },
      { type: 'note', text: 'Gravedad (basta una): solo cuenta si alguna de las 3 preguntas es positiva.' },
      { name: 'lesion', id: 'cfs-wfg-lesion', type: 'checkbox', label: 'Caída con lesión que requirió consultar a un médico' },
      { name: 'dosOMas', id: 'cfs-wfg-dos', type: 'checkbox', label: '2 o más caídas en el último año' },
      { name: 'fragil', id: 'cfs-wfg-fragil', type: 'checkbox', label: 'Fragilidad (fenotipo de Fried o Escala Clínica de Fragilidad)' },
      { name: 'suelo', id: 'cfs-wfg-suelo', type: 'checkbox', label: 'Se quedó en el suelo sin poder levantarse' },
      { name: 'conciencia', id: 'cfs-wfg-conc', type: 'checkbox', label: 'Pérdida de conciencia o sospecha de síncope' },
      { name: 'velocidad', id: 'cfs-wfg-vel', type: 'number', required: false, label: 'Velocidad de la marcha en 4 m (m/s)', placeholder: 'ej. 0.9', row: 'r1' },
      { name: 'tug', id: 'cfs-wfg-tug', type: 'number', required: false, label: 'Timed Up and Go (s)', placeholder: 'ej. 12', row: 'r1' },
      { type: 'note', text: 'Para el adulto mayor que vive en la comunidad. En el hospital, todo mayor de 65 ingresado recibe la valoración multifactorial; en una residencia, todos los residentes se consideran de riesgo alto.' }
    ],
    compute(v) {
      return estratificarCaidas(v);
    },
    format: r => {
      if (r.invalido) return r.motivo;
      const titulo = r.estrato ? ESTRATO_TITULO[r.estrato] : 'Falta la marcha';
      let s = `<strong>${titulo}.</strong> ${r.plan}`;
      if (r.motivos.length) s += ` Motivo: ${r.motivos.join('; ')}.`;
      if (r.sincope) s += ' <strong>Sospecha de síncope:</strong> estudiarlo como síncope, además de la valoración multifactorial.';
      if (r.nota) s += ` ${r.nota}`;
      return s;
    },
    fragment: r => r.invalido ? 'caídas: datos no válidos' : (r.estrato ? `riesgo de caídas ${r.estrato}` : 'riesgo de caídas: falta la marcha')
  },
  {
    key: 'fragilidad-fried', title: 'Fenotipo de fragilidad de Fried', accent: '#7a3b2e',
    subtitle: 'Cinco criterios físicos: frágil, prefrágil o no frágil',
    incompleteMsg: 'Marca los criterios presentes.',
    fields: [
      { name: 'debilidad', id: 'cfs-fr-deb', type: 'checkbox', label: 'Debilidad: fuerza de prensión baja' },
      { name: 'marcha', id: 'cfs-fr-marcha', type: 'checkbox', label: 'Lentitud: velocidad de la marcha baja' },
      { name: 'peso', id: 'cfs-fr-peso', type: 'checkbox', label: 'Pérdida de peso no intencional' },
      { name: 'agotamiento', id: 'cfs-fr-agot', type: 'checkbox', label: 'Agotamiento autorreferido' },
      { name: 'actividad', id: 'cfs-fr-act', type: 'checkbox', label: 'Baja actividad física' },
      { type: 'note', text: 'La fragilidad es dinámica: una hospitalización puede volver frágil a un adulto robusto, y la actividad física puede revertirla en parte, sobre todo al principio.' }
    ],
    compute(v) {
      return fenotipoFried(v);
    },
    format: r => {
      let s = `<strong>${FRIED_TITULO[r.categoria]}</strong> (${r.n} de 5 criterios${r.n ? ': ' + r.criterios.join(', ') : ''}).`;
      if (r.categoria === 'fragil') s += ' Valoración clínica y plan de manejo: revisar fármacos, causas de pérdida de peso y de fatiga, y actividad física multicomponente con fuerza. Para la estratificación de caídas, la fragilidad es criterio de riesgo alto.';
      else if (r.categoria === 'prefragil') s += ' Valoración clínica, y actividad física multicomponente como componente preventivo.';
      else s += ' Mantener la actividad física y repetir el cribado.';
      if (r.criterios.includes('pérdida de peso no intencional')) s += ' La pérdida de peso suele ser el último criterio en aparecer y, una vez presente, revertir la fragilidad es muy difícil.';
      return s;
    },
    fragment: r => `Fried ${r.n}/5: ${FRIED_TITULO[r.categoria].toLowerCase()}`
  },
  {
    key: 'sarcopenia-ewgsop2', title: 'Sarcopenia según EWGSOP2', accent: '#2c5f7c',
    subtitle: 'Fuerza, masa y desempeño: probable, confirmada o grave',
    incompleteMsg: 'Indica el sexo y al menos una medida de fuerza (prensión o prueba de la silla).',
    fields: [
      { name: 'sexo', id: 'cfs-sar-sexo', type: 'select', label: 'Sexo', options: [
        { value: '', label: 'Selecciona' },
        { value: 'h', label: 'Hombre' },
        { value: 'm', label: 'Mujer' } ] },
      { name: 'prension', id: 'cfs-sar-pren', type: 'number', required: false, label: 'Fuerza de prensión (kg)', placeholder: 'ej. 22', row: 'r1' },
      { name: 'silla', id: 'cfs-sar-silla', type: 'number', required: false, label: 'Levantarse 5 veces de la silla (s)', placeholder: 'ej. 14', row: 'r1' },
      { name: 'asm', id: 'cfs-sar-asm', type: 'number', required: false, label: 'Masa muscular apendicular, ASM (kg)', placeholder: 'ej. 18', row: 'r2' },
      { name: 'asmTalla', id: 'cfs-sar-asmt', type: 'number', required: false, label: 'ASM/talla² (kg/m²)', placeholder: 'ej. 6.8', row: 'r2' },
      { name: 'marcha', id: 'cfs-sar-marcha', type: 'number', required: false, label: 'Velocidad de la marcha (m/s)', placeholder: 'ej. 0.9', row: 'r3' },
      { name: 'sppb', id: 'cfs-sar-sppb', type: 'number', required: false, label: 'SPPB (0 a 12)', placeholder: 'ej. 9', row: 'r3' },
      { name: 'tug', id: 'cfs-sar-tug', type: 'number', required: false, label: 'Timed Up and Go (s)', placeholder: 'ej. 15' },
      { name: 'c400', id: 'cfs-sar-400', type: 'checkbox', label: 'No completa los 400 m o tarda 6 minutos o más' },
      { type: 'note', text: 'Puntos de corte de EWGSOP2, basados en referencias europeas. La gravedad solo se asigna cuando la sarcopenia está confirmada por la masa.' }
    ],
    compute(v) {
      return sarcopeniaEWGSOP2(v);
    },
    format: r => {
      if (r.invalido) return r.motivo;
      let s = `<strong>${SARC_TITULO[r.categoria]}.</strong> ${r.plan}`;
      if (r.hallazgos.length) s += ` Hallazgos: ${r.hallazgos.join('; ')}.`;
      if (r.falta) s += ` ${r.falta}`;
      return s;
    },
    fragment: r => r.invalido ? 'sarcopenia: datos no válidos' : SARC_TITULO[r.categoria]
  }
];

export const combinedNote = null;

export default { calculators, combinedNote };
