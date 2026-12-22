// engine/general-calc.js
// Calculadoras generales de Medicina Interna, disponibles en todos los temas.
// Lógica migrada del prototipo ResidenteMed.
//
// CURB-65, CKD-EPI y Wells (TVP) se quitaron por los momentos (a pedido del usuario,
// 2026-07-18). El código queda abajo comentado para restaurarlas después.
//
// CHA₂DS₂-VASc volvió el 16 de octubre de 2026: la valoración preoperatoria del paciente
// anticoagulado empieza por ahí, y la pestaña Escalas de VPO la enlaza. Vive aquí, y no en
// protocols/vpo-calc.js, porque no es una escala perioperatoria: es la indicación de
// anticoagular, que se usa igual fuera del quirófano.
//
// Descenso de corticoides, 20 de diciembre de 2026. Es general porque sirve igual en lupus,
// asma, vasculitis o EPOC. Fuente única, leída entera: guía conjunta ESE/Endocrine Society de la
// insuficiencia suprarrenal inducida por glucocorticoides, Beuschlein F et al. J Clin Endocrinol
// Metab. 2024;109(7):1657-1683, doi:10.1210/clinem/dgae250 (PMC11180513). De dónde sale cada cosa:
// - Equivalencias: tabla 1, que la guía da como "a guide only". Dosis fisiológica: 4-6 mg de
//   prednisona o 15-25 de hidrocortisona (Definitions).
// - Menos de 3-4 semanas: no descender, sea cual sea la dosis, ni medir nada (R 2.1, ⊕○○○).
// - Descenso solo con la enfermedad controlada y el corticoide ya innecesario (R 2.2); escalones
//   de la tabla 4. Sus filas se tocan en 40, 20 y 10 mg; en esas dosis se aplica la fila más
//   lenta, para no bajar nunca más de lo que la tabla permite.
// - Complicaciones del corticoide (HTA o hiperglucemia no controladas, psicosis, queratitis
//   herpética): descenso más rápido hacia la fisiológica (razonamiento de R 2.2).
// - Abstinencia intensa: volver a la última dosis tolerada y alargar (R 2.3). La insuficiencia
//   espontánea "only a concern once the taper reaches 5-7.5 mg" (razonamiento de R 2.3); hipotensión,
//   hiponatremia e hipoglucemia son de insuficiencia, no de abstinencia (tabla 5).
// - Sin cortisol con dosis suprafisiológica ni si aún necesita el corticoide (R 2.4).
//   Dexametasona y betametasona se pasan a acción corta al dejar de necesitarlas (R 2.5).
// - Dosis fisiológica: seguir bajando con vigilancia o medir el cortisol, sin estudios que
//   prefieran uno (R 2.6); cortes de 10 y 5 µg/dL, 8-9 h, 24 h sin la dosis "excluding
//   dexamethasone" (R 2.7 y su razonamiento); repetir cada pocas semanas entre 5 y 10, y de 1 a
//   6 meses por debajo de 5; prueba con 250 µg de ACTH solo si sigue indeterminado (R 2.8).
// - Rasgos de Cushing: asumir insuficiencia y esperar un descenso difícil (R 2.10). Crisis previa,
//   o un año sin recuperar en dosis fisiológica: endocrinología (R 2.11).
// - Estrés: tabla 8 (sin subir con 10 mg o más de prednisona en el estrés menor, ni con 50 o más
//   en el moderado o mayor). Crisis: razonamiento de R 3.2. La cobertura de estrés es para quien
//   no tiene la prueba que descarte la insuficiencia (R 3.1).
// No hace: el descenso propio de una enfermedad que lo trae en su guía, ni la vía inhalada,
// tópica o intraarticular (R 2.9), que solo pide sospechar la insuficiencia.
const GC_ROJO = '#8c3a34', GC_AMBAR = '#8a6a2e', GC_VERDE = '#3f6b52';
const gcLista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const gcNota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const gcNum = n => String(Math.round(n * 100) / 100).replace('.', ',');

// mg de cada uno que equivalen a 5 mg de prednisona (tabla 1) y su riesgo por potencia (tabla 3).
export const GC_EQUIVALENCIA = {
  prednisona: { nombre: 'prednisona', mg: 5, potencia: 'moderado', larga: false },
  prednisolona: { nombre: 'prednisolona', mg: 5, potencia: 'moderado', larga: false },
  metilprednisolona: { nombre: 'metilprednisolona', mg: 4, potencia: 'moderado', larga: false },
  hidrocortisona: { nombre: 'hidrocortisona', mg: 20, potencia: 'bajo', larga: false },
  deflazacort: { nombre: 'deflazacort', mg: 7.5, potencia: 'bajo', larga: false },
  dexametasona: { nombre: 'dexametasona', mg: 0.5, potencia: 'alto', larga: true },
  betametasona: { nombre: 'betametasona', mg: 0.5, potencia: 'alto', larga: true }
};

export function prednisonaEquivalente(farmaco, dosis) {
  const f = GC_EQUIVALENCIA[farmaco];
  if (!f || !(dosis > 0)) return null;
  return Math.round(dosis * 5 / f.mg * 100) / 100;
}

// Fila de la tabla 4 para una dosis diaria en prednisona. En 40, 20 y 10, la más lenta.
export function filaDescensoGc(p) {
  if (p > 40) return { fila: 'más de 40 mg', bajaMin: 5, bajaMax: 10, semMin: 1, semMax: 1, hasta: 40 };
  if (p > 20) return { fila: '20 a 40 mg', bajaMin: 5, bajaMax: 5, semMin: 1, semMax: 1, hasta: 20 };
  if (p > 10) return { fila: '10 a 20 mg', bajaMin: 2.5, bajaMax: 2.5, semMin: 1, semMax: 4, hasta: 10 };
  if (p > 5) return { fila: '5 a 10 mg', bajaMin: 1, bajaMax: 1, semMin: 1, semMax: 4, hasta: 5 };
  return { fila: '5 mg', bajaMin: 1, bajaMax: 1, semMin: 4, semMax: 4, hasta: 0 };
}

// Tramos desde la dosis actual hasta 5 mg de prednisona, con escalones y semanas mínimos y
// máximos. Un tramo que no cae justo en la rejilla cuenta su último escalón, más corto, entero.
export function tramosDescensoGc(p) {
  const tramos = [];
  let desde = p;
  while (desde > 5) {
    const f = filaDescensoGc(desde);
    const largo = desde - f.hasta;
    const escMin = Math.ceil(largo / f.bajaMax - 1e-9);
    const escMax = Math.ceil(largo / f.bajaMin - 1e-9);
    tramos.push({ desde, hasta: f.hasta, fila: f.fila, bajaMin: f.bajaMin, bajaMax: f.bajaMax,
      semMin: escMin * f.semMin, semMax: escMax * f.semMax, escMin, escMax, intMin: f.semMin, intMax: f.semMax });
    desde = f.hasta;
  }
  return tramos;
}

const gcBaja = f => f.bajaMin === f.bajaMax ? `${gcNum(f.bajaMin)} mg` : `${gcNum(f.bajaMin)} a ${gcNum(f.bajaMax)} mg`;
const gcCada = (a, b) => a === b ? (a === 1 ? 'cada semana' : `cada ${a} semanas`) : `cada ${a} a ${b} semanas`;
const gcRango = (a, b, uno, varios) => a === b ? `${a} ${a === 1 ? uno : varios}` : `${a} a ${b} ${varios}`;

export function descensoCorticoides(v) {
  const f = GC_EQUIVALENCIA[v.farmaco];
  if (!f || v.dosis === null || v.dosis === undefined || !v.duracion) return null;
  if (!(v.dosis > 0)) return { error: 'Revisa la dosis: tiene que ser mayor de 0.' };
  const p = prednisonaEquivalente(v.farmaco, v.dosis);
  if (p > 1250) return { error: 'Revisa la dosis: pasa del equivalente a 1000 mg de metilprednisolona al día.' };
  const c = v.cortisol;
  if (c !== null && c !== undefined && (c < 0 || c > 60)) return { error: 'Revisa el cortisol: de 0 a 60 µg/dL.' };
  const conCortisol = c !== null && c !== undefined;
  const r = { p, pasos: [], estres: null, color: GC_VERDE, titulo: '' };
  const enPred = v.farmaco === 'prednisona' ? `${gcNum(p)} mg de prednisona` : `el equivalente a ${gcNum(p)} mg de prednisona`;
  r.equivalencia = v.farmaco === 'prednisona' ? ''
    : `${gcNum(v.dosis)} mg de ${f.nombre} equivalen a unos ${gcNum(p)} mg de prednisona al día (tabla 1).`;

  if (v.duracion === 'corta' && !v.cushing) {
    r.titulo = 'Se puede suspender sin descenso';
    r.pasos.push('Con menos de 3 a 4 semanas de tratamiento no hace falta descender, sea cual sea la dosis, ni medir el cortisol: la supresión del eje es poco probable (R 2.1, certeza muy baja).');
    if (!v.controlada) r.pasos.push('Eso vale cuando la enfermedad ya no necesita el corticoide; mientras lo necesite, la duración la marca la enfermedad.');
    return r;
  }

  if (v.duracion === 'corta') r.pasos.push('Ciclo corto, pero con rasgos de Cushing: la guía manda asumir insuficiencia suprarrenal (R 2.10), así que no se suspende de golpe.');
  else if (v.cushing) r.pasos.push('Con rasgos de Cushing, la guía asume insuficiencia suprarrenal (R 2.10) y espera un descenso más difícil por la abstinencia.');
  const riesgoDur = { corta: 'bajo', media: 'moderado', larga: 'alto' }[v.duracion];
  r.pasos.push(`Tabla 3: riesgo ${f.potencia} por la potencia del fármaco y ${riesgoDur} por la duración.`);

  const fisiologica = p <= 6;
  const factor = f.larga || f.mg === 5 ? null : f.mg / 5;
  if (!v.controlada) {
    r.color = GC_AMBAR;
    r.titulo = 'El descenso lo marca la enfermedad de base';
    r.pasos.push('La guía solo baja hacia la dosis fisiológica cuando la enfermedad está controlada y ya no necesita el corticoide (R 2.2). Hasta entonces, el ritmo lo fija la guía de esa enfermedad.');
    r.pasos.push('No medir el cortisol mientras siga necesitando el corticoide (R 2.4).');
  } else {
    if (f.larga) r.pasos.push(`Como ya no hace falta la ${f.nombre}, pasarla a prednisona o hidrocortisona, de acción más corta, para que el eje pueda recuperarse (R 2.5). Los escalones de abajo están en prednisona.`);
    else if (factor) r.pasos.push(`Los escalones están en prednisona; para pasarlos a ${f.nombre}, multiplica cada cifra por ${gcNum(factor)} (tabla 1).`);
    if (!fisiologica) {
      const fila = filaDescensoGc(p);
      const enFarmaco = factor ? ` (${fila.bajaMin === fila.bajaMax ? gcNum(fila.bajaMin * factor) : gcNum(fila.bajaMin * factor) + ' a ' + gcNum(fila.bajaMax * factor)} mg de ${f.nombre})` : '';
      r.titulo = `Bajar ${gcBaja(fila)} de prednisona${enFarmaco} ${gcCada(fila.semMin, fila.semMax)}`;
      r.pasos.push(`Fila de la tabla 4: ${fila.fila} de prednisona al día.`);
      if ([40, 20, 10].includes(p)) r.pasos.push(`${p} mg está en dos filas de la tabla 4; se aplica la más lenta.`);
      const tramos = tramosDescensoGc(p);
      tramos.forEach(t => r.pasos.push(`De ${gcNum(t.desde)} a ${gcNum(t.hasta)} mg: bajar ${gcBaja(t)} ${gcCada(t.intMin, t.intMax)}; ${gcRango(t.escMin, t.escMax, 'escalón', 'escalones')}, ${gcRango(t.semMin, t.semMax, 'semana', 'semanas')}.`));
      const sMin = tramos.reduce((s, t) => s + t.semMin, 0), sMax = tramos.reduce((s, t) => s + t.semMax, 0);
      r.semanasMin = sMin; r.semanasMax = sMax;
      r.pasos.push(`Hasta 5 mg, ${gcRango(sMin, sMax, 'semana', 'semanas')} con esa tabla. En 5 mg, ya fisiológica, se sigue bajando 1 mg cada 4 semanas sin síntomas o se mide el cortisol matutino (R 2.6).`);
      r.pasos.push('Con esta dosis no se mide el cortisol: el eje está suprimido de antemano (R 2.4).');
      r.pasos.push('Si hay complicaciones del corticoide (hipertensión o hiperglucemia que no se controlan, psicosis o queratitis herpética), el descenso hasta la dosis fisiológica puede tener que ser más rápido.');
    } else if (conCortisol && !f.larga) {
      if (c > 10) {
        r.titulo = 'Eje recuperado: se puede suspender';
        r.pasos.push(`Cortisol matutino de ${gcNum(c)} µg/dL, por encima de 10 (300 nmol/L): indica recuperación del eje, y el corticoide se puede suspender (R 2.7).`);
        r.pasos.push('Es un continuo, no un corte exacto: cuanto más alto, más probable la recuperación. Conviene conocer el corte del laboratorio propio.');
        r.recuperado = true;
      } else if (c >= 5) {
        r.color = GC_AMBAR;
        r.titulo = 'Seguir con la dosis fisiológica y repetir el cortisol';
        r.pasos.push(`Cortisol de ${gcNum(c)} µg/dL, entre 5 y 10 (150 a 300 nmol/L): la recuperación es posible. Seguir con la dosis fisiológica y repetir el cortisol cada pocas semanas (R 2.7).`);
        r.pasos.push('Si se mantiene entre 5 y 10, puede considerarse una prueba de estimulación con 250 µg de ACTH (R 2.8).');
        r.pasos.push('Sin recuperación tras un año en dosis fisiológica: endocrinología (R 2.11).');
      } else {
        r.color = GC_ROJO;
        r.titulo = 'Insuficiencia suprarrenal probable: no suspender';
        r.pasos.push(`Cortisol de ${gcNum(c)} µg/dL, menos de 5 (150 nmol/L): seguir con la dosis fisiológica más baja que sea segura, sin sobresustituir para que el eje tenga estímulo, y repetir el cortisol en unos meses, de 1 a 6 (R 2.7).`);
        r.pasos.push('Con un valor tan bajo, la prueba dinámica no suele aportar.');
        r.pasos.push('Sin recuperación tras un año en dosis fisiológica: endocrinología (R 2.11).');
      }
      r.pasos.push('Falsamente bajo con turnos nocturnos, jet lag, insomnio grave, hipoalbuminemia (cirrosis avanzada, síndrome nefrótico, desnutrición) o enfermedad crítica prolongada; falsamente alto en el embarazo o con estrógenos orales.');
    } else {
      r.titulo = 'Dosis fisiológica: seguir bajando con vigilancia o medir el cortisol';
      r.pasos.push(`Está en ${p >= 4 ? 'dosis fisiológica' : 'una dosis por debajo de la fisiológica'} (4 a 6 mg de prednisona). La guía da dos caminos, sin estudios que prefieran uno (R 2.6):`);
      r.pasos.push(`Seguir bajando ${p > 5 ? '1 mg cada 1 a 4 semanas hasta 5 mg y desde ahí ' : ''}1 mg cada 4 semanas mientras no haya síntomas (tabla 4). Si aparecen síntomas de insuficiencia, volver a la dosis previa y no suspender hasta documentar que el eje se recuperó.`);
      r.pasos.push('O medir el cortisol sérico a las 8-9 h, al menos 24 h después de la última dosis, y escribirlo arriba (R 2.7).');
      r.pasos.push('Sin prednisona en dosis bajas, la alternativa es hidrocortisona 20 mg al día, bajando de 5 en 5 mg (tabla 4).');
      r.pasos.push('Si se suspende sin medir el cortisol, ante una enfermedad intercurrente sigue haciendo falta la dosis de estrés (R 3.1).');
      if (conCortisol) r.pasos.push(`Con ${f.nombre} el cortisol no se interpreta: la pausa de 24 h no basta. Primero pasar a acción corta (R 2.5 y R 2.7).`);
    }
  }
  if (conCortisol && (!v.controlada || !fisiologica)) {
    r.pasos.push('El cortisol que escribiste no se interpreta todavía: solo se mide en dosis fisiológica y con la enfermedad controlada (R 2.4).');
  }

  if (v.abstinencia) {
    r.pasos.push('Abstinencia intensa: volver por un tiempo a la última dosis que toleró y alargar el descenso (R 2.3).');
    r.pasos.push(p > 7.5
      ? `Con ${enPred} la insuficiencia espontánea es poco probable: la guía la sitúa al llegar a 5 a 7,5 mg. Hipotensión, hiponatremia o hipoglucemia orientan a insuficiencia, no a abstinencia (tabla 5).`
      : 'Cerca de la dosis fisiológica, abstinencia e insuficiencia no se distinguen con certeza; hipotensión, hiponatremia o hipoglucemia orientan a insuficiencia (tabla 5).');
  }
  if (v.crisisPrevia) r.pasos.push('Antecedente de crisis suprarrenal: valoración por endocrinología (R 2.11).');

  if (r.recuperado) {
    r.estres = ['Con la recuperación documentada, la cobertura de estrés deja de ser obligada: la guía la pide a quien no tiene la prueba (R 3.1).'];
    return r;
  }
  const subirMenor = {
    hidrocortisona: 'subir a 40 mg de hidrocortisona al día en tres tomas (20, 10 y 10 mg)',
    dexametasona: 'subir a 1 mg de dexametasona una vez al día'
  }[v.farmaco] || 'subir a 10 mg de prednisona al día, en una o dos tomas';
  let mayor;
  if (v.farmaco === 'dexametasona' && v.dosis >= 6) {
    mayor = v.dosis >= 8 ? `con ${gcNum(v.dosis)} mg de dexametasona no suele hacer falta subir`
      : `con ${gcNum(v.dosis)} mg de dexametasona está en el límite de 6 a 8 mg de la tabla 8, desde el que no suele hacer falta subir`;
  } else if (v.farmaco !== 'dexametasona' && p >= 50) {
    mayor = `con ${enPred} no suele hacer falta subir`;
  } else {
    mayor = 'hidrocortisona 100 mg IV o IM y después 200 mg en 24 h en infusión continua, o 50 mg IV cada 6 h; en la cirugía, el bolo va en la inducción';
  }
  r.estres = [
    `Estrés menor (fiebre, antibiótico ambulatorio, reposo en cama): ${p >= 10 ? `con ${enPred} no suele hacer falta subir, salvo inestabilidad hemodinámica` : subirMenor + ', de 2 a 5 días, hasta que se recupere'}.`,
    `Estrés moderado o mayor (ingreso, antibiótico IV, cirugía con anestesia general o regional): ${mayor}.`,
    'Sospecha de crisis (hipotensión con náusea o vómito, fatiga intensa, fiebre o alteración de la conciencia): hidrocortisona 100 mg IV o IM de inmediato y solución salina 0,9 %, sin esperar al laboratorio; luego 200 mg en 24 h.'
  ];
  return r;
}

export const generalCalculators = [
  {
    key: 'chadsvasc', title: 'CHA₂DS₂-VASc', accent: '#8c3a34',
    subtitle: 'Riesgo tromboembólico en fibrilación auricular',
    fields: [
      { name: 'icc', id: 'ch-icc', type: 'checkbox', label: 'Insuficiencia cardíaca o disfunción del ventrículo izquierdo' },
      { name: 'hta', id: 'ch-hta', type: 'checkbox', label: 'Hipertensión arterial' },
      { name: 'edad75', id: 'ch-e75', type: 'checkbox', label: 'Edad ≥75 años (2 puntos)' },
      { name: 'dm', id: 'ch-dm', type: 'checkbox', label: 'Diabetes mellitus' },
      { name: 'acv', id: 'ch-acv', type: 'checkbox', label: 'ACV, AIT o tromboembolismo previo (2 puntos)' },
      { name: 'vascular', id: 'ch-vas', type: 'checkbox', label: 'Enfermedad vascular (IAM previo, arteriopatía periférica o placa aórtica)' },
      { name: 'edad65', id: 'ch-e65', type: 'checkbox', label: 'Edad 65-74 años' },
      { name: 'sexo', id: 'ch-sex', type: 'checkbox', label: 'Sexo femenino' }
    ],
    compute(v) {
      let s = 0;
      ['icc', 'hta', 'dm', 'vascular', 'edad65', 'sexo'].forEach(k => { if (v[k]) s += 1; });
      if (v.edad75) s += 2;
      if (v.acv) s += 2;
      const rates = [0, 1.3, 2.2, 3.2, 4.0, 6.7, 9.8, 9.6, 6.7, 15.2];
      const rate = rates[Math.min(s, 9)];
      // La decision se toma sobre los puntos SIN el del sexo. Antes se tomaba sobre el total, y una
      // mujer con hipertension sola (2 puntos) salia con "anticoagulacion recomendada", cuando la
      // ACC/AHA 2023 (6.3.1) pide 3 o mas en la mujer para recomendarla (1 A) y deja el 2 en
      // "razonable" (2a A), y la ESC 2024 lo mismo con su CHA2DS2-VA (2 o mas, I C; 1, IIa C). Las
      // dos guias ponen el escalon en los factores que no son el sexo; ver topics/fibrilacion-auricular.
      const sinSexo = s - (v.sexo ? 1 : 0);
      let rec;
      if (sinSexo === 0 && v.sexo) rec = 'en general no se anticoagula, porque el único factor es el sexo femenino, que no cuenta por sí solo';
      else if (sinSexo === 0) rec = 'no se anticoagula: el riesgo es bajo';
      else if (sinSexo === 1) rec = v.sexo
        ? 'considerar anticoagulación oral: en la mujer, 2 puntos equivalen a un solo factor además del sexo'
        : 'considerar anticoagulación oral';
      else rec = 'anticoagulación oral recomendada';
      return { s, rate, rec, soloSexo: s === 1 && !!v.sexo };
    },
    format: r => `Fibrilación auricular, <strong>CHA₂DS₂-VASc ${r.s} punto${r.s === 1 ? '' : 's'}</strong>, riesgo de ictus de alrededor de ${r.rate}% al año: ${r.rec}. <span style="color:var(--ink-faint);font-size:12px;">Tasas anuales de la cohorte sueca de Friberg (Eur Heart J. 2012;33(12):1500-1510). Antes de una cirugía, el puntaje describe el riesgo de suspender el anticoagulante, pero no indica puentear con heparina: esa recomendación va en contra incluso con puntajes altos.</span>`,
    fragment: r => `<strong>CHA₂DS₂-VASc ${r.s} punto${r.s === 1 ? '' : 's'}</strong>, riesgo de ictus de alrededor de ${r.rate}% al año`
  },
  {
    key: 'descensoCorticoides', title: 'Descenso de corticoides', accent: '#6b4a2e',
    subtitle: 'Cuánto y cada cuánto bajar, y cuándo medir el cortisol (ESE/Endocrine Society 2024)',
    incompleteMsg: 'Elige el corticoide y el tiempo de tratamiento, y escribe la dosis.',
    fields: [
      { name: 'farmaco', id: 'gdc-farmaco', type: 'select', label: 'Corticoide', row: 'a', options: [
        { value: '', label: 'Elige' },
        { value: 'prednisona', label: 'Prednisona' },
        { value: 'prednisolona', label: 'Prednisolona' },
        { value: 'metilprednisolona', label: 'Metilprednisolona' },
        { value: 'hidrocortisona', label: 'Hidrocortisona' },
        { value: 'deflazacort', label: 'Deflazacort' },
        { value: 'dexametasona', label: 'Dexametasona' },
        { value: 'betametasona', label: 'Betametasona' }] },
      { name: 'dosis', id: 'gdc-dosis', type: 'number', step: '0.25', label: 'Dosis actual (mg al día)', placeholder: 'ej. 30', row: 'a' },
      { name: 'duracion', id: 'gdc-duracion', type: 'select', label: 'Tiempo con el corticoide', options: [
        { value: '', label: 'Elige' },
        { value: 'corta', label: 'Menos de 3 a 4 semanas' },
        { value: 'media', label: 'De 3 a 4 semanas a 3 meses' },
        { value: 'larga', label: 'Más de 3 meses' }] },
      { name: 'controlada', id: 'gdc-controlada', type: 'checkbox', label: 'La enfermedad está controlada y ya no necesita el corticoide' },
      { name: 'cushing', id: 'gdc-cushing', type: 'checkbox', label: 'Tiene rasgos de Cushing' },
      { name: 'abstinencia', id: 'gdc-abstinencia', type: 'checkbox', label: 'Abstinencia intensa tras la última bajada' },
      { name: 'crisisPrevia', id: 'gdc-crisis', type: 'checkbox', label: 'Antecedente de crisis suprarrenal' },
      { name: 'cortisol', id: 'gdc-cortisol', type: 'number', step: '0.1', required: false, label: 'Cortisol sérico matutino en µg/dL (opcional)', placeholder: 'ej. 8' },
      { type: 'note', text: 'Equivalencias de la tabla 1 (aproximadas): prednisona 5 mg = prednisolona 5 = metilprednisolona 4 = hidrocortisona 20 = deflazacort 7,5 = dexametasona 0,5 = betametasona 0,5. El cortisol se extrae a las 8-9 h, al menos 24 h después de la última dosis.' }
    ],
    compute: descensoCorticoides,
    format(r) {
      if (r.error) return `<span style="color:${GC_ROJO};">${r.error}</span>`;
      let s = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.equivalencia) s += `<br>${r.equivalencia}`;
      s += '<br>' + gcLista(r.pasos);
      if (r.estres) s += '<br><br><strong>Dosis de estrés (tabla 8)</strong><br>' + gcLista(r.estres);
      s += '<br><br>' + gcNota('Un inductor potente del CYP3A4 (rifampicina, carbamazepina, fenitoína, fenobarbital) puede desencadenar la crisis (tabla 9). No se usa fludrocortisona (R 2.12). Una enfermedad con esquema propio en su guía, como la pericarditis, que tiene su calculadora, sigue el suyo; en el trasplante o la polimialgia puede hacer falta mantener la dosis fisiológica. Fuente: guía ESE/Endocrine Society 2024, Beuschlein F et al. J Clin Endocrinol Metab. 2024;109(7):1657-1683.');
      return s;
    },
    fragment: r => r.error ? 'Datos no válidos' : `${r.titulo} (prednisona equivalente ${gcNum(r.p)} mg/día)`
  }
];

export default generalCalculators;

/*
export const generalCalculators = [
  {
    key: 'curb65', title: 'CURB-65', accent: '#3d5a73',
    subtitle: 'Gravedad de neumonía adquirida en la comunidad',
    fields: [
      { name: 'conf', id: 'cu-conf', type: 'checkbox', label: 'Confusión (nuevo desorientación)' },
      { name: 'urea', id: 'cu-urea', type: 'checkbox', label: 'Urea >7 mmol/L (BUN >19 mg/dL)' },
      { name: 'rr', id: 'cu-rr', type: 'checkbox', label: 'Frecuencia respiratoria ≥30/min' },
      { name: 'bp', id: 'cu-bp', type: 'checkbox', label: 'PAS <90 o PAD ≤60 mmHg' },
      { name: 'age', id: 'cu-age', type: 'checkbox', label: 'Edad ≥65 años' }
    ],
    compute(v) {
      const s = ['conf', 'urea', 'rr', 'bp', 'age'].filter(k => v[k]).length;
      const map = [
        ['bajo', 'manejo ambulatorio posible'],
        ['bajo-moderado', 'considerar hospitalización breve u observación'],
        ['moderado', 'hospitalización recomendada'],
        ['alto', 'hospitalización; valorar UCI'],
        ['muy alto', 'valorar ingreso a UCI'],
        ['crítico', 'ingreso a UCI']
      ];
      const [risk, action] = map[Math.min(s, 5)];
      return { s, risk, action };
    },
    format: r => `Neumonía adquirida en la comunidad, <strong>CURB-65 ${r.s} punto${r.s === 1 ? '' : 's'}</strong> — riesgo ${r.risk}; ${r.action}.`
  },
  {
    key: 'ckdepi', title: 'CKD-EPI 2021', accent: '#3f6b52',
    subtitle: 'Tasa de filtración glomerular estimada (sin raza)',
    incompleteMsg: 'Completa creatinina y edad.',
    fields: [
      { name: 'cr', id: 'ck-cr', type: 'number', step: '0.01', label: 'Creatinina sérica (mg/dL)', placeholder: 'ej. 1.1', row: 'a' },
      { name: 'age', id: 'ck-age', type: 'number', label: 'Edad (años)', placeholder: 'ej. 62', row: 'a' },
      { name: 'sex', id: 'ck-sex', type: 'select', label: 'Sexo', options: [
        { value: 'm', label: 'Masculino' }, { value: 'f', label: 'Femenino' }] },
      { type: 'note', text: 'Ecuación CKD-EPI creatinina 2021 (sin coeficiente de raza).' }
    ],
    compute(v) {
      const cr = v.cr, age = v.age, sex = v.sex;
      const kappa = sex === 'f' ? 0.7 : 0.9;
      const alpha = sex === 'f' ? -0.241 : -0.302;
      const sexF = sex === 'f' ? 1.012 : 1;
      const ratio = cr / kappa;
      let eGFR = 142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.200) * Math.pow(0.9938, age) * sexF;
      eGFR = Math.round(eGFR);
      let stage;
      if (eGFR >= 90) stage = 'G1 — normal o alta';
      else if (eGFR >= 60) stage = 'G2 — levemente reducida';
      else if (eGFR >= 45) stage = 'G3a — leve-moderada';
      else if (eGFR >= 30) stage = 'G3b — moderada-grave';
      else if (eGFR >= 15) stage = 'G4 — grave';
      else stage = 'G5 — fallo renal';
      return { eGFR, stage };
    },
    format: r => `TFG estimada (CKD-EPI 2021) <strong>${r.eGFR} mL/min/1.73 m²</strong> — categoría <strong>${r.stage}</strong>.`
  },
  {
    key: 'wells-tvp', title: 'Wells (TVP)', accent: '#5c4a73',
    subtitle: 'Probabilidad clínica de trombosis venosa profunda',
    fields: [
      { name: 'cancer', id: 'we-cancer', type: 'checkbox', label: 'Cáncer activo (tratamiento en 6 meses o paliativo)' },
      { name: 'paralisis', id: 'we-par', type: 'checkbox', label: 'Parálisis, paresia o inmovilización reciente de la pierna' },
      { name: 'encamado', id: 'we-enc', type: 'checkbox', label: 'Encamado ≥3 días o cirugía mayor en 12 semanas' },
      { name: 'dolor', id: 'we-dol', type: 'checkbox', label: 'Dolor localizado en trayecto venoso profundo' },
      { name: 'edema', id: 'we-ede', type: 'checkbox', label: 'Edema de toda la pierna' },
      { name: 'pantorrilla', id: 'we-pan', type: 'checkbox', label: 'Pantorrilla >3 cm respecto a la contralateral' },
      { name: 'fovea', id: 'we-fov', type: 'checkbox', label: 'Edema con fóvea en la pierna sintomática' },
      { name: 'colateral', id: 'we-col', type: 'checkbox', label: 'Venas colaterales superficiales (no varicosas)' },
      { name: 'alterna', id: 'we-alt', type: 'checkbox', label: 'Diagnóstico alternativo tan o más probable que TVP (−2)' }
    ],
    compute(v) {
      let s = ['cancer', 'paralisis', 'encamado', 'dolor', 'edema', 'pantorrilla', 'fovea', 'colateral'].filter(k => v[k]).length;
      if (v.alterna) s -= 2;
      let risk, action;
      if (s <= 0) { risk = 'baja'; action = 'dímero D; si es negativo, descarta TVP'; }
      else if (s <= 2) { risk = 'moderada'; action = 'dímero D de alta sensibilidad o eco-Doppler'; }
      else { risk = 'alta'; action = 'eco-Doppler; considerar anticoagulación empírica'; }
      return { s, risk, action };
    },
    format: r => `Sospecha de TVP — <strong>Wells ${r.s} punto${r.s === 1 ? '' : 's'}</strong>, probabilidad ${r.risk}; ${r.action}.`
  }
];
*/
