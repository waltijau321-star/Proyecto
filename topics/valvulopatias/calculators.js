// topics/valvulopatias/calculators.js - Las seis herramientas del tema de valvulopatias.
// Fuentes (las figuras y tablas se leyeron como imagen o en el texto de la guia):
//   - gravedadEstenosisAortica: Figura 3 de la ESC/EACTS 2021 (Vahanian), p22, con sus notas: reserva
//     de flujo ">20% increase in stroke volume"; seudograve "AVA >1.0 cm2 with increased flow"; calcio
//     "men >3000, women >1600 = highly likely; men >2000, women >1200 = likely; men <1600, women <800 =
//     unlikely". La moderada (area de 1,0 a 1,5 cm2 o gradiente medio de 25 a 40 mmHg) es de la p27.
//     Entre los umbrales de "probable" e "improbable" la figura no dice nada, y la calculadora lo llama
//     indeterminado en vez de inventar una categoria.
//   - intervencionEstenosisAortica: tabla de recomendaciones de la seccion 5.2 (p26) y Figura 4.
//   - cirugiaInsuficienciaAortica: tabla de la seccion 4.2 (p19), con la nota d de los factores de
//     riesgo del Marfan ("Family history of aortic dissection ... severe aortic or mitral
//     regurgitation, desire for pregnancy, uncontrolled systemic arterial hypertension and/or aortic
//     size increase >3 mm/year").
//   - cirugiaInsuficienciaMitral: tabla de la seccion 6.1.3 (p29-30) y Figura 5 (p31).
//   - inrProtesisMecanica: Tabla 10 (p41) y el manejo del INR alto de las p41-42.
//   - criteriosJones: Tabla 1 de la OMS 2024 (p18). La tabla escribe "Monoarthritis" entre los menores
//     de riesgo moderado o alto, que ya es mayor en esa columna; el texto de la misma seccion dice
//     "monoarthralgia". Aqui se sigue al texto, y la nota lo dice.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const coma = n => String(n).replace('.', ',');
const num = x => (x === '' || x === null || x === undefined || isNaN(Number(x))) ? null : Number(x);

/* ---------- Figura 3: gravedad de la estenosis aortica ---------- */

// Probabilidad de estenosis grave por el calcio valvular en TC (unidades Agatston).
export function probabilidadCalcio(sexo, calcio) {
  const c = num(calcio);
  if (c === null || (sexo !== 'varon' && sexo !== 'mujer')) return null;
  const u = sexo === 'varon' ? { muy: 3000, prob: 2000, improb: 1600 } : { muy: 1600, prob: 1200, improb: 800 };
  if (c > u.muy) return 'muy probable';
  if (c > u.prob) return 'probable';
  if (c < u.improb) return 'improbable';
  return 'indeterminada';
}

export function gravedadEstenosisAortica(v) {
  const vmax = num(v.vmax), gm = num(v.gm), ava = num(v.ava);
  if (vmax === null || gm === null || ava === null) return null;
  const svi = num(v.svi), fevi = num(v.fevi), avaDobu = num(v.avaDobu);
  const pasos = [];
  const calcioTxt = () => {
    const p = probabilidadCalcio(v.sexo, v.calcio);
    if (p === null) return 'TC sin contraste para cuantificar el calcio valvular (elige el sexo y escribe las unidades Agatston para interpretarlo).';
    return `Calcio de ${num(v.calcio)} UA en ${v.sexo === 'varon' ? 'un varón' : 'una mujer'}: estenosis grave ${p}.`;
  };

  if (gm >= 40 || vmax >= 4) {
    if (v.flujoAlto === 'reversible') {
      pasos.push('El gradiente es alto, pero el flujo también, y la causa es reversible (anemia, hipertiroidismo, fístula arteriovenosa).');
      pasos.push('Reevaluar la estenosis cuando el flujo vuelva a ser normal.');
      return { categoria: 'reevaluar', titulo: 'Alto gradiente con flujo alto reversible', color: C_AMBAR, pasos };
    }
    pasos.push('Estenosis grave sea cual sea la FEVI o el flujo.');
    if (v.flujoAlto === 'noReversible') pasos.push('El flujo alto no reversible (por ejemplo, la miocardiopatía hipertrófica obstructiva) no cambia la clasificación.');
    pasos.push('Siguiente paso: ¿síntomas? Ver la calculadora de indicación y modo de intervenir.');
    return { categoria: 'grave', titulo: 'Estenosis aórtica grave de alto gradiente', color: C_ROJO, pasos };
  }

  if (ava > 1.0) {
    if (ava <= 1.5 || gm >= 25) {
      pasos.push('Área de 1,0 a 1,5 cm² o gradiente medio de 25 a 40 mmHg.');
      pasos.push('Revisión al menos anual. Si va a operarse de bypass, considerar cambiar la válvula en el mismo acto (IIa C).');
      return { categoria: 'moderada', titulo: 'Estenosis aórtica moderada', color: C_AMBAR, pasos };
    }
    pasos.push('Área de más de 1,5 cm² y gradiente medio de menos de 25 mmHg.');
    return { categoria: 'menor', titulo: 'Por debajo de los umbrales de la moderada', color: C_VERDE, pasos };
  }

  pasos.push('Gradiente bajo con área de 1 cm² o menos: comprobar la presión arterial y descartar errores de medida que subestimen el gradiente, el flujo o el área.');
  if (svi === null) {
    pasos.push('Falta el índice de volumen latido para definir el flujo (bajo con 35 mL/m² o menos).');
    return { categoria: 'incompleto', titulo: 'Bajo gradiente: falta el flujo', color: C_AZUL, pasos };
  }
  if (svi > 35) {
    pasos.push(`Índice de volumen latido de ${coma(svi)} mL/m²: flujo normal.`);
    pasos.push('Con flujo normal y gradiente bajo, la estenosis grave es improbable; el pronóstico es el de la moderada y basta la vigilancia.');
    return { categoria: 'improbable', titulo: 'Flujo normal, bajo gradiente: grave improbable', color: C_VERDE, pasos };
  }
  if (fevi === null) {
    pasos.push(`Índice de volumen latido de ${coma(svi)} mL/m²: bajo flujo. Falta la FEVI para seguir.`);
    return { categoria: 'incompleto', titulo: 'Bajo flujo: falta la FEVI', color: C_AZUL, pasos };
  }
  if (fevi >= 50) {
    pasos.push(`Bajo flujo con FEVI de ${coma(fevi)}%: enfoque integrado. Apoyan la gravedad los síntomas típicos sin otra explicación, la hipertrofia del VI sin hipertensión y la función longitudinal reducida sin otra causa.`);
    pasos.push(calcioTxt());
    pasos.push('Solo se interviene con síntomas y obstrucción significativa (IIa C).');
    return { categoria: 'bfConservada', titulo: 'Bajo flujo, bajo gradiente con FEVI conservada', color: C_AMBAR, pasos };
  }
  if (!v.dobutamina) {
    pasos.push(`Bajo flujo con FEVI de ${coma(fevi)}%: eco de estrés con dobutamina a dosis bajas para buscar la reserva de flujo (aumento del volumen latido de más de 20%).`);
    return { categoria: 'dobutamina', titulo: 'Bajo flujo, bajo gradiente con FEVI reducida', color: C_AMBAR, pasos };
  }
  if (v.dobutamina === 'sinReserva') {
    pasos.push('Sin reserva de flujo con dobutamina.');
    pasos.push(calcioTxt());
    pasos.push('Si el calcio confirma la gravedad y hay síntomas, puede considerarse intervenir (IIa C).');
    return { categoria: 'sinReserva', titulo: 'FEVI reducida sin reserva de flujo', color: C_AMBAR, pasos };
  }
  if (avaDobu === null) {
    pasos.push('Con reserva de flujo: escribe el área con dobutamina para distinguir la grave de la seudograve.');
    return { categoria: 'incompleto', titulo: 'Reserva de flujo: falta el área con dobutamina', color: C_AZUL, pasos };
  }
  if (avaDobu <= 1.0) {
    pasos.push(`Con reserva de flujo, el área se queda en ${coma(avaDobu)} cm².`);
    pasos.push('Con síntomas, intervenir (I B).');
    return { categoria: 'grave', titulo: 'Estenosis grave de bajo flujo con FEVI reducida', color: C_ROJO, pasos };
  }
  pasos.push(`Con más flujo, el área pasa a ${coma(avaDobu)} cm²: la válvula no es la que limita.`);
  pasos.push('Tratar la insuficiencia cardiaca según sus guías.');
  return { categoria: 'seudograve', titulo: 'Estenosis aórtica seudograve', color: C_AZUL, pasos };
}

/* ---------- Seccion 5.2: indicacion y modo de intervenir la estenosis aortica ---------- */

export function intervencionEstenosisAortica(v) {
  const tipo = v.tipo;
  if (!tipo) return null;
  const fevi = num(v.fevi), edad = num(v.edad), riesgo = num(v.riesgo);
  const avisos = [];

  if (v.futilidad) {
    return { indicada: false, clase: 'III C', color: C_AZUL, indicacion: 'No intervenir: una comorbilidad grave hace improbable que la intervención mejore la calidad de vida o la supervivencia más allá de 1 año.', modo: null, avisos };
  }

  let ind = null;
  if (tipo === 'moderada') {
    ind = v.otraCirugia
      ? { clase: 'IIa C', texto: 'Estenosis moderada en una cirugía de bypass: considerar cambiar la válvula en el mismo acto.' }
      : { clase: '', texto: 'La estenosis moderada no tiene indicación por sí misma: revisión al menos anual.' };
  } else if (v.otraCirugia) {
    ind = { clase: 'I C', texto: 'Estenosis grave en un paciente que se opera de bypass, de la aorta o de otra válvula: SAVR en el mismo acto.' };
  } else if (v.sintomas) {
    if (tipo === 'altoGradiente') ind = { clase: 'I B', texto: 'Estenosis grave sintomática de alto gradiente: intervenir.' };
    else if (tipo === 'bfReserva') ind = { clase: 'I B', texto: 'Bajo flujo y bajo gradiente con FEVI reducida y reserva de flujo: intervenir.' };
    else if (tipo === 'bfConservada') ind = { clase: 'IIa C', texto: 'Bajo flujo y bajo gradiente con FEVI normal, tras confirmar que la estenosis es grave: considerar intervenir.' };
    else if (tipo === 'bfSinReserva') ind = { clase: 'IIa C', texto: 'FEVI reducida sin reserva de flujo, sobre todo si el calcio por TC confirma la gravedad: considerar intervenir.' };
  } else if (tipo === 'bfConservada') {
    ind = { clase: '', texto: 'En el bajo flujo con FEVI conservada solo se interviene con síntomas y obstrucción significativa.' };
  } else {
    const algunMarcador = !!(v.gmMuyAlto || v.calcioProgresion || v.bnp);
    if (fevi !== null && fevi < 50) ind = { clase: 'I B', texto: `Asintomática con FEVI de ${coma(fevi)}% sin otra causa: intervenir.` };
    else if (v.esfuerzo === 'sintomas') ind = { clase: 'I C', texto: 'Síntomas en la prueba de esfuerzo claramente atribuibles a la estenosis: intervenir.' };
    else if (fevi !== null && fevi < 55) ind = { clase: 'IIa B', texto: `Asintomática con FEVI de ${coma(fevi)}% (menos de 55%) sin otra causa: considerar intervenir.` };
    else if (v.esfuerzo === 'caidaPA') ind = { clase: 'IIa C', texto: 'Caída mantenida de la presión arterial de más de 20 mmHg en la prueba de esfuerzo: considerar intervenir.' };
    else if (fevi !== null && fevi > 55 && v.esfuerzo === 'normal' && v.riesgoBajo && algunMarcador) ind = { clase: 'IIa B', texto: 'FEVI de más de 55%, esfuerzo normal y riesgo bajo, con un marcador de mala evolución: considerar intervenir.' };
    else {
      ind = { clase: '', texto: 'Asintomática sin criterio de intervención ahora: educar para que consulte ante cualquier síntoma y revisar al menos cada 6 meses.' };
      if (!v.esfuerzo || v.esfuerzo === 'noHecha') avisos.push('La prueba de esfuerzo está recomendada para estratificar la estenosis grave asintomática: desenmascara síntomas.');
      if (fevi === null) avisos.push('Sin la FEVI no se pueden aplicar los criterios del asintomático.');
    }
  }

  const indicada = ind.clase !== '';
  let modo = null;
  if (indicada) {
    if (v.otraCirugia) modo = { clase: 'I C', texto: 'SAVR, junto con la otra cirugía.' };
    else if (v.operable === 'no') {
      if (v.transfemoral === 'si') modo = { clase: 'I A', texto: 'TAVI transfemoral: no apto para cirugía.' };
      else if (v.transfemoral === 'no') modo = { clase: 'IIb C', texto: 'TAVI por una vía no transfemoral: inoperable y no apto para la transfemoral.' };
      else modo = { clase: '', texto: 'Inoperable: indica si la vía transfemoral es factible.' };
    } else if (v.transfemoral === 'no') modo = { clase: 'I B', texto: 'SAVR: operable y no apto para la TAVI transfemoral.' };
    else if (edad === null || riesgo === null) modo = { clase: '', texto: 'Escribe la edad y el STS-PROM o el EuroSCORE II para orientar el modo.' };
    else if (edad < 75 && riesgo < 4) modo = { clase: 'I B', texto: `SAVR: ${edad} años y riesgo de ${coma(riesgo)}% (menos de 75 años y menos de 4%).` };
    else if (edad >= 75 || riesgo > 8) modo = { clase: 'I A', texto: `TAVI${v.transfemoral === 'si' ? ' transfemoral' : ', si la vía transfemoral es factible'}: ${edad >= 75 ? `${edad} años` : `riesgo de ${coma(riesgo)}%`} (75 años o más, o riesgo de más de 8%).` };
    else modo = { clase: 'I B', texto: 'SAVR o TAVI según las características clínicas, anatómicas y del procedimiento de cada paciente.' };
  }
  return { indicada, clase: ind.clase, color: indicada ? C_ROJO : C_VERDE, indicacion: ind.texto, modo, avisos };
}

/* ---------- Seccion 4.2: cirugia de la insuficiencia aortica y de la aorta ---------- */

export function cirugiaInsuficienciaAortica(v) {
  if (!v.grave) return null;
  const dts = num(v.dtsvi), idx = num(v.dtsviIdx), fevi = num(v.fevi), aorta = num(v.aorta);
  let valv;
  if (v.grave !== 'si') {
    valv = { clase: '', texto: 'Sin insuficiencia grave no hay indicación valvular por sí misma: revisión anual y ecocardiograma cada 2 años si es leve o moderada.' };
  } else if (v.sintomas) {
    valv = { clase: 'I B', texto: 'Insuficiencia aórtica grave sintomática: cirugía, con cualquier FEVI.' };
  } else if ((dts !== null && dts > 50) || (idx !== null && idx > 25) || (fevi !== null && fevi <= 50)) {
    valv = { clase: 'I B', texto: 'Asintomática con diámetro telesistólico de más de 50 mm o de más de 25 mm/m², o FEVI de 50% o menos: cirugía.' };
  } else if (v.otraCirugia) {
    valv = { clase: 'I C', texto: 'Grave en un paciente que se opera de bypass, de la aorta o de otra válvula: cirugía en el mismo acto.' };
  } else if (((idx !== null && idx > 20) || (fevi !== null && fevi <= 55)) && v.riesgoBajo) {
    valv = { clase: 'IIb C', texto: 'Asintomática con diámetro telesistólico de más de 20 mm/m² o FEVI de 55% o menos y riesgo quirúrgico bajo: puede considerarse la cirugía.' };
  } else {
    valv = { clase: '', texto: 'Grave asintomática sin criterio quirúrgico: revisión al menos anual, y cada 3 a 6 meses si es el primer diagnóstico o los diámetros o la FEVI se acercan a los umbrales.' };
  }
  const cirugiaValvular = valv.clase !== '';

  let ao = null;
  if (aorta !== null) {
    const ctx = v.contexto || 'ninguno';
    const esMarfan = ctx === 'marfan' || ctx === 'marfanFR';
    if (esMarfan && aorta >= 50) ao = { clase: 'I C', texto: `Marfan con aorta ascendente de ${aorta} mm (50 mm o más): cirugía de la aorta.` };
    else if (aorta >= 55) ao = { clase: 'IIa C', texto: `Aorta ascendente de ${aorta} mm (55 mm o más): considerar la cirugía de la aorta.` };
    else if (ctx === 'marfanFR' && aorta >= 45) ao = { clase: 'IIa C', texto: `Marfan con factores de riesgo o mutación TGFBR1 o TGFBR2, con ${aorta} mm (45 mm o más): considerar la cirugía de la aorta.` };
    else if (ctx === 'bicuspideFR' && aorta >= 50) ao = { clase: 'IIa C', texto: `Válvula bicúspide con factores de riesgo o coartación, con ${aorta} mm (50 mm o más): considerar la cirugía de la aorta.` };
    else if (cirugiaValvular && aorta >= 45) ao = { clase: 'IIa C', texto: `Ya se opera la válvula y la aorta mide ${aorta} mm (45 mm o más): considerar sustituir la raíz o la aorta ascendente en el mismo acto.` };
    else ao = { clase: '', texto: `Aorta de ${aorta} mm: sin indicación quirúrgica por el diámetro${aorta > 40 ? '; seguimiento con TC o resonancia' : ''}.` };
  }
  return { valv, ao, color: (cirugiaValvular || (ao && ao.clase)) ? C_ROJO : C_VERDE };
}

/* ---------- Seccion 6.1.3: cirugia de la insuficiencia mitral primaria ---------- */

export function cirugiaInsuficienciaMitral(v) {
  if (!v.grave) return null;
  const fevi = num(v.fevi), dts = num(v.dtsvi), psap = num(v.psap), aiVol = num(v.aiVol), aiDiam = num(v.aiDiam);
  if (v.grave !== 'si') {
    return { clase: '', color: C_VERDE, texto: 'Sin insuficiencia primaria grave no hay indicación quirúrgica: si es moderada, revisión anual y ecocardiograma cada 1 a 2 años.' };
  }
  if (v.sintomas) {
    if (v.riesgo === 'alto') {
      return { clase: 'IIb B', color: C_AMBAR, texto: 'Sintomática con riesgo quirúrgico alto o inoperable: TEER si la anatomía es favorable; si no, tratamiento ampliado de la insuficiencia cardiaca; si el Heart Team la juzga fútil, cuidados paliativos.' };
    }
    return { clase: 'I B', color: C_ROJO, texto: 'Sintomática, operable y sin riesgo alto: cirugía, con reparación si se espera durable (I B).' };
  }
  if (fevi === null || dts === null) return null;
  if (fevi <= 60 || dts >= 40) {
    return { clase: 'I B', color: C_ROJO, texto: `Asintomática con ${fevi <= 60 ? `FEVI de ${coma(fevi)}% (60% o menos)` : `diámetro telesistólico de ${dts} mm (40 mm o más)`}: cirugía, con reparación si se puede.` };
  }
  if (v.fa || (psap !== null && psap > 50)) {
    return { clase: 'IIa B', color: C_AMBAR, texto: `Asintomática con función conservada y ${v.fa ? 'FA' : `presión pulmonar sistólica de ${psap} mmHg`}: considerar la cirugía.` };
  }
  const auriculaGrande = (aiVol !== null && aiVol >= 60) || (aiDiam !== null && aiDiam >= 55);
  if (v.riesgo === 'bajo' && v.reparable && auriculaGrande) {
    return { clase: 'IIa B', color: C_AMBAR, texto: 'Asintomática con riesgo bajo, FEVI de más de 60%, diámetro de menos de 40 mm y aurícula dilatada: considerar la reparación en un centro con experiencia.' };
  }
  return { clase: '', color: C_VERDE, texto: 'Asintomática sin criterio quirúrgico: revisión clínica y ecocardiográfica cada 6 meses.' };
}

/* ---------- Tabla 10: INR objetivo de la protesis mecanica ---------- */

export function inrObjetivo(trombogenicidad, nFactores) {
  const base = { baja: 2.5, media: 3.0, alta: 3.5 }[trombogenicidad];
  if (base === undefined) return null;
  return base + (nFactores > 0 ? 0.5 : 0);
}

// Manejo del INR alto o del sangrado (p41-42). `objetivo` es la mediana de la Tabla 10.
export function manejoInr(inr, sangrado, objetivo) {
  const x = num(inr);
  if (sangrado === 'mayor') {
    return { color: C_ROJO, titulo: 'Sangrado mayor o cirugía urgente', pasos: [
      'Suspender la antivitamina K.',
      'Vitamina K 10 mg IV en infusión lenta, repetible cada 12 horas si hace falta.',
      'Concentrado de complejo protrombínico o plasma fresco según el peso y el INR previo, hasta revertir.',
      'INR a los 30 minutos y después cada 4 a 6 horas hasta normalizarse.'
    ] };
  }
  if (x === null) return null;
  if (x > 10) {
    return { color: C_ROJO, titulo: `INR de ${coma(x)} sin sangrado`, pasos: [
      'Suspender la antivitamina K.',
      'Vitamina K oral 2,5 a 5 mg.',
      'INR diario durante 2 semanas; reanudar al volver al rango.',
      'Sin sangrado, NO concentrado de complejo protrombínico ni plasma.'
    ] };
  }
  if (x >= 4.5) {
    return { color: C_AMBAR, titulo: `INR de ${coma(x)} sin sangrado`, pasos: [
      'Suspender temporalmente la antivitamina K.',
      'Puede considerarse vitamina K oral 1 a 2 mg, a criterio individual: en ensayos con INR de 4,5 a 10, la vitamina K no redujo los sangrados frente a placebo.',
      'Reanudar cuando el INR vuelva al rango o quede ligeramente alto.'
    ] };
  }
  if (objetivo !== null && x > objetivo) {
    return { color: C_AMBAR, titulo: `INR de ${coma(x)}: por encima del objetivo`, pasos: [
      'Por debajo de 4,5: bajar la dosis con cuidado u omitir una o más tomas.'
    ] };
  }
  return { color: C_VERDE, titulo: `INR de ${coma(x)}`, pasos: [
    'No supera el objetivo: ajustar la dosis para acercarlo a la mediana.'
  ] };
}

/* ---------- OMS 2024, Tabla 1: criterios de Jones revisados ---------- */

export function criteriosJones(v) {
  if (!v.riesgo || !v.ega || !v.episodio) return null;
  if (v.ega === 'no') {
    return { diagnostico: null, color: C_AZUL, titulo: 'Sin evidencia de infección estreptocócica previa', mayores: [], menores: [], avisos: ['Los criterios se aplican a pacientes con evidencia de infección previa por estreptococo del grupo A.'] };
  }
  const bajo = v.riesgo === 'bajo';
  const mayores = [], menores = [], avisos = [];
  if (v.carditis) mayores.push('carditis');
  const art = v.articular || 'ninguna';
  if (art === 'poliartritis') mayores.push('poliartritis');
  else if (art === 'monoartritis') {
    if (bajo) avisos.push('En la población de bajo riesgo, la monoartritis no es criterio mayor ni menor.');
    else mayores.push('monoartritis');
  } else if (art === 'poliartralgia') {
    if (bajo) menores.push('poliartralgia');
    else { mayores.push('poliartralgia'); avisos.push('La poliartralgia solo cuenta como mayor tras excluir otras causas.'); }
  } else if (art === 'monoartralgia') {
    if (bajo) avisos.push('En la población de bajo riesgo, la monoartralgia no es criterio.');
    else menores.push('monoartralgia');
  }
  if (v.corea) mayores.push('corea');
  if (v.eritema) mayores.push('eritema marginado');
  if (v.nodulos) mayores.push('nódulos subcutáneos');
  if (v.fiebre) menores.push('fiebre de 38,5 °C o más');
  const vsg = num(v.vsg), pcr = num(v.pcr);
  const umbralVsg = bajo ? 60 : 30;
  if ((vsg !== null && vsg >= umbralVsg) || (pcr !== null && pcr >= 3)) {
    menores.push(vsg !== null && vsg >= umbralVsg ? `VSG de ${vsg} mm/h (${umbralVsg} o más)` : `PCR de ${coma(pcr)} mg/dL (3,0 o más)`);
  }
  if (v.pr) {
    if (v.carditis) avisos.push('El PR prolongado no cuenta como menor porque la carditis ya es criterio mayor.');
    else menores.push('PR prolongado para la edad');
  }
  const M = mayores.length, m = menores.length;
  const recurrente = v.episodio === 'recurrente';
  const cumple = M >= 2 || (M >= 1 && m >= 2) || (recurrente && m >= 3);
  if ((v.eritema || v.nodulos) && M === 1 && !v.carditis && !v.corea && art === 'ninguna') {
    avisos.push('El eritema marginado y los nódulos rara vez son el único criterio mayor.');
  }
  const regla = recurrente ? '2 mayores, 1 mayor y 2 menores, o 3 menores' : '2 mayores, o 1 mayor y 2 menores';
  return {
    diagnostico: cumple, color: cumple ? C_ROJO : C_VERDE,
    titulo: cumple ? `Cumple los criterios de ${recurrente ? 'recurrencia de ' : ''}fiebre reumática` : `No cumple los criterios de ${recurrente ? 'recurrencia' : 'primer episodio'}`,
    mayores, menores, avisos, regla
  };
}

/* ---------- Descriptores ---------- */

const claseTag = c => c ? ` <span style="opacity:.8;">(${c})</span>` : '';

export const calculators = [
  {
    key: 'gravedadEstenosisAortica', title: 'Gravedad de la estenosis aórtica', accent: '#7a3b2e',
    subtitle: '¿Grave, seudograve o moderada? Figura 3 de la ESC/EACTS 2021',
    incompleteMsg: 'Escribe la velocidad máxima, el gradiente medio y el área valvular.',
    fields: [
      { name: 'vmax', id: 'va-ga-vm', type: 'number', label: 'Velocidad máxima (m/s)', row: 'r1' },
      { name: 'gm', id: 'va-ga-gm', type: 'number', label: 'Gradiente medio (mmHg)', row: 'r1' },
      { name: 'ava', id: 'va-ga-av', type: 'number', label: 'Área valvular (cm²)', row: 'r2' },
      { name: 'svi', id: 'va-ga-sv', type: 'number', label: 'Índice de volumen latido (mL/m²)', row: 'r2', required: false },
      { name: 'fevi', id: 'va-ga-fe', type: 'number', label: 'FEVI (%)', row: 'r3', required: false },
      { name: 'flujoAlto', id: 'va-ga-fa', type: 'select', label: 'Flujo alto', row: 'r3', options: [
        { value: 'no', label: 'No' },
        { value: 'reversible', label: 'Sí, reversible (anemia, hipertiroidismo, fístula)' },
        { value: 'noReversible', label: 'Sí, no reversible' }] },
      { type: 'note', text: 'SI EL FLUJO ES BAJO' },
      { name: 'dobutamina', id: 'va-ga-do', type: 'select', label: 'Eco con dobutamina a dosis bajas', options: [
        { value: '', label: 'No hecho' },
        { value: 'reserva', label: 'Con reserva de flujo (volumen latido +20% o más)' },
        { value: 'sinReserva', label: 'Sin reserva de flujo' }] },
      { name: 'avaDobu', id: 'va-ga-ad', type: 'number', label: 'Área con dobutamina (cm²)', row: 'r4', required: false },
      { name: 'sexo', id: 'va-ga-se', type: 'select', label: 'Sexo (para el calcio)', row: 'r4', options: [
        { value: '', label: 'Elegir' },
        { value: 'varon', label: 'Varón' },
        { value: 'mujer', label: 'Mujer' }] },
      { name: 'calcio', id: 'va-ga-ca', type: 'number', label: 'Calcio valvular por TC (unidades Agatston)', required: false }
    ],
    compute: v => gravedadEstenosisAortica(v),
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.pasos)
        + '<br><br>' + nota('La gravedad se establece integrando parámetros con la anatomía y las consecuencias. Un cociente de velocidades de menos de 0,25 apoya la estenosis grave. Medir siempre con la presión arterial controlada.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'intervencionEstenosisAortica', title: 'Estenosis aórtica: indicación y modo', accent: '#7a3b2e',
    subtitle: '¿Intervenir? ¿SAVR o TAVI? Sección 5.2 de la ESC/EACTS 2021',
    incompleteMsg: 'Elige el tipo de estenosis.',
    fields: [
      { name: 'tipo', id: 'va-ia-ti', type: 'select', label: 'Estenosis', options: [
        { value: '', label: 'Elegir' },
        { value: 'altoGradiente', label: 'Grave de alto gradiente' },
        { value: 'bfReserva', label: 'Bajo flujo, FEVI reducida, con reserva y grave' },
        { value: 'bfSinReserva', label: 'Bajo flujo, FEVI reducida, sin reserva' },
        { value: 'bfConservada', label: 'Bajo flujo, FEVI conservada, confirmada grave' },
        { value: 'moderada', label: 'Moderada' }] },
      { name: 'sintomas', id: 'va-ia-si', type: 'checkbox', label: 'Sintomática' },
      { name: 'otraCirugia', id: 'va-ia-oc', type: 'checkbox', label: 'Va a operarse de bypass, de la aorta o de otra válvula' },
      { name: 'futilidad', id: 'va-ia-fu', type: 'checkbox', label: 'Comorbilidad grave: no se espera ganar calidad de vida ni supervivencia más allá de 1 año' },
      { type: 'note', text: 'SI ES ASINTOMÁTICA' },
      { name: 'fevi', id: 'va-ia-fe', type: 'number', label: 'FEVI (%)', row: 'r1', required: false },
      { name: 'esfuerzo', id: 'va-ia-es', type: 'select', label: 'Prueba de esfuerzo', row: 'r1', options: [
        { value: '', label: 'No hecha' },
        { value: 'sintomas', label: 'Síntomas atribuibles' },
        { value: 'caidaPA', label: 'Caída de la PA de más de 20 mmHg' },
        { value: 'normal', label: 'Normal' }] },
      { name: 'gmMuyAlto', id: 'va-ia-gm', type: 'checkbox', label: 'Gradiente medio de 60 mmHg o más, o velocidad de más de 5 m/s' },
      { name: 'calcioProgresion', id: 'va-ia-cp', type: 'checkbox', label: 'Calcio grave y progresión de la velocidad de 0,3 m/s al año o más' },
      { name: 'bnp', id: 'va-ia-bn', type: 'checkbox', label: 'BNP de más de 3 veces lo normal, confirmado y sin otra causa' },
      { name: 'riesgoBajo', id: 'va-ia-rb', type: 'checkbox', label: 'Riesgo del procedimiento bajo' },
      { type: 'note', text: 'MODO' },
      { name: 'edad', id: 'va-ia-ed', type: 'number', label: 'Edad (años)', row: 'r2', required: false },
      { name: 'riesgo', id: 'va-ia-ri', type: 'number', label: 'STS-PROM o EuroSCORE II (%)', row: 'r2', required: false },
      { name: 'operable', id: 'va-ia-op', type: 'select', label: 'Apto para cirugía', row: 'r3', options: [
        { value: '', label: 'Sí' },
        { value: 'no', label: 'No' }] },
      { name: 'transfemoral', id: 'va-ia-tf', type: 'select', label: 'Vía transfemoral factible', row: 'r3', options: [
        { value: '', label: 'Sin valorar' },
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No' }] }
    ],
    compute: v => intervencionEstenosisAortica(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.indicada ? 'Intervención indicada' : (r.clase === 'III C' ? 'No intervenir' : 'Sin indicación ahora')}${claseTag(r.clase)}</strong><br>` + r.indicacion;
      if (r.modo) html += `<br><br><strong>Modo${claseTag(r.modo.clase)}:</strong> ${r.modo.texto}`;
      if (r.avisos.length) html += '<br><br>' + nota(r.avisos.join(' '));
      html += '<br><br>' + nota('La decisión la toma el Heart Team en un centro con cirugía cardiaca y TAVI (I C). La valvuloplastia con balón puede servir de puente en el inestable o ante una cirugía no cardiaca urgente (IIb C).');
      return html;
    },
    fragment: r => (r.indicada ? 'Intervenir' : 'Sin indicación') + (r.clase ? ` (${r.clase})` : '') + (r.modo && r.modo.clase ? `; ${r.modo.texto.split(':')[0]}` : '')
  },
  {
    key: 'cirugiaInsuficienciaAortica', title: 'Insuficiencia aórtica: cirugía de la válvula y de la aorta', accent: '#8a6a2e',
    subtitle: '¿Operar? Sección 4.2 de la ESC/EACTS 2021',
    incompleteMsg: 'Indica si la insuficiencia es grave.',
    fields: [
      { name: 'grave', id: 'va-ca-gr', type: 'select', label: 'Insuficiencia aórtica grave (Tabla 5)', options: [
        { value: '', label: 'Elegir' },
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No, leve o moderada' }] },
      { name: 'sintomas', id: 'va-ca-si', type: 'checkbox', label: 'Sintomática' },
      { name: 'dtsvi', id: 'va-ca-dt', type: 'number', label: 'Diámetro telesistólico del VI (mm)', row: 'r1', required: false },
      { name: 'dtsviIdx', id: 'va-ca-di', type: 'number', label: 'Diámetro telesistólico indexado (mm/m²)', row: 'r1', required: false },
      { name: 'fevi', id: 'va-ca-fe', type: 'number', label: 'FEVI (%)', required: false },
      { name: 'riesgoBajo', id: 'va-ca-rb', type: 'checkbox', label: 'Riesgo quirúrgico bajo' },
      { name: 'otraCirugia', id: 'va-ca-oc', type: 'checkbox', label: 'Va a operarse de bypass, de la aorta o de otra válvula' },
      { type: 'note', text: 'AORTA' },
      { name: 'aorta', id: 'va-ca-ao', type: 'number', label: 'Diámetro máximo de la aorta ascendente (mm)', row: 'r2', required: false },
      { name: 'contexto', id: 'va-ca-cx', type: 'select', label: 'Contexto', row: 'r2', options: [
        { value: 'ninguno', label: 'Sin aortopatía hereditaria ni bicúspide de riesgo' },
        { value: 'marfan', label: 'Marfan' },
        { value: 'marfanFR', label: 'Marfan con factores de riesgo, o mutación TGFBR1 o TGFBR2' },
        { value: 'bicuspideFR', label: 'Bicúspide con factores de riesgo o coartación' }] }
    ],
    compute: v => cirugiaInsuficienciaAortica(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">Válvula${claseTag(r.valv.clase)}</strong><br>${r.valv.texto}`;
      if (r.ao) html += `<br><br><strong>Aorta${claseTag(r.ao.clase)}</strong><br>${r.ao.texto}`;
      html += '<br><br>' + nota('Factores de riesgo en el Marfan: antecedentes familiares de disección (o disección vascular espontánea propia), insuficiencia aórtica o mitral grave, deseo de embarazo, hipertensión no controlada o crecimiento de la aorta de más de 3 mm al año. Confirmar el diámetro con TC sincronizada con el ECG antes de decidir. En el joven con raíz dilatada, sustitución con preservación valvular en centros con experiencia (I B).');
      return html;
    },
    fragment: r => `Válvula: ${r.valv.clase || 'sin indicación'}${r.ao ? `; aorta: ${r.ao.clase || 'sin indicación'}` : ''}`
  },
  {
    key: 'cirugiaInsuficienciaMitral', title: 'Cirugía en la insuficiencia mitral primaria', accent: '#3d5a73',
    subtitle: '¿Operar al asintomático? Sección 6.1.3 de la ESC/EACTS 2021',
    incompleteMsg: 'Indica si es grave y, si no hay síntomas, escribe la FEVI y el diámetro telesistólico.',
    fields: [
      { name: 'grave', id: 'va-im-gr', type: 'select', label: 'Insuficiencia mitral primaria grave (Tabla 7)', options: [
        { value: '', label: 'Elegir' },
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No, leve o moderada' }] },
      { name: 'sintomas', id: 'va-im-si', type: 'checkbox', label: 'Sintomática' },
      { name: 'riesgo', id: 'va-im-ri', type: 'select', label: 'Riesgo quirúrgico', options: [
        { value: '', label: 'Operable, sin riesgo alto' },
        { value: 'bajo', label: 'Bajo' },
        { value: 'alto', label: 'Alto o inoperable' }] },
      { name: 'fevi', id: 'va-im-fe', type: 'number', label: 'FEVI (%)', row: 'r1', required: false },
      { name: 'dtsvi', id: 'va-im-dt', type: 'number', label: 'Diámetro telesistólico del VI (mm)', row: 'r1', required: false },
      { name: 'fa', id: 'va-im-fa', type: 'checkbox', label: 'FA' },
      { name: 'psap', id: 'va-im-ps', type: 'number', label: 'Presión pulmonar sistólica en reposo (mmHg)', required: false },
      { name: 'aiVol', id: 'va-im-av', type: 'number', label: 'Volumen de la aurícula (mL/m²)', row: 'r2', required: false },
      { name: 'aiDiam', id: 'va-im-ad', type: 'number', label: 'Diámetro de la aurícula (mm)', row: 'r2', required: false },
      { name: 'reparable', id: 'va-im-re', type: 'checkbox', label: 'Reparación durable muy probable en un centro con experiencia' }
    ],
    compute: v => cirugiaInsuficienciaMitral(v),
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.clase ? `Indicación ${r.clase}` : 'Sin indicación quirúrgica ahora'}</strong><br>${r.texto}`
        + '<br><br>' + nota('La reparación es la técnica de elección cuando se espera durable (I B); si no, sustitución preservando el aparato subvalvular. Si la presión pulmonar es el único criterio, confirmarla con cateterismo derecho.');
    },
    fragment: r => r.clase ? `Cirugía (${r.clase})` : 'Sin indicación quirúrgica'
  },
  {
    key: 'inrProtesisMecanica', title: 'INR objetivo de la prótesis mecánica', accent: '#5c4a32',
    subtitle: 'Mediana de la Tabla 10 y manejo del INR alto, ESC/EACTS 2021',
    incompleteMsg: 'Elige la trombogenicidad de la prótesis.',
    fields: [
      { name: 'trombo', id: 'va-in-tr', type: 'select', label: 'Trombogenicidad de la prótesis', options: [
        { value: '', label: 'Elegir' },
        { value: 'baja', label: 'Baja: Carbomedics, Medtronic Hall, ATS, Medtronic Open-Pivot, St Jude Medical, Sorin Bicarbon' },
        { value: 'media', label: 'Media: otras bivalvas con datos insuficientes' },
        { value: 'alta', label: 'Alta: Lillehei-Kaster, Omniscience, Starr-Edwards, Björk-Shiley, otras de disco basculante' }] },
      { type: 'note', text: 'FACTORES DEL PACIENTE' },
      { name: 'mitral', id: 'va-in-mi', type: 'checkbox', label: 'Prótesis mitral o tricuspídea' },
      { name: 'te', id: 'va-in-te', type: 'checkbox', label: 'Tromboembolia previa' },
      { name: 'fa', id: 'va-in-fa', type: 'checkbox', label: 'FA' },
      { name: 'em', id: 'va-in-em', type: 'checkbox', label: 'Estenosis mitral de cualquier grado' },
      { name: 'fevi35', id: 'va-in-fe', type: 'checkbox', label: 'FEVI de menos de 35%' },
      { type: 'note', text: 'SITUACIÓN ACTUAL (OPCIONAL)' },
      { name: 'inr', id: 'va-in-in', type: 'number', label: 'INR actual', row: 'r1', required: false },
      { name: 'sangrado', id: 'va-in-sa', type: 'select', label: 'Sangrado', row: 'r1', options: [
        { value: 'no', label: 'No' },
        { value: 'mayor', label: 'Mayor, con riesgo vital o cirugía urgente' }] }
    ],
    compute(v) {
      const factores = ['mitral', 'te', 'fa', 'em', 'fevi35'].filter(k => v[k]).length;
      const objetivo = inrObjetivo(v.trombo, factores);
      if (objetivo === null) return null;
      return { objetivo, factores, manejo: manejoInr(v.inr, v.sangrado, objetivo) };
    },
    format(r) {
      let html = `<strong style="color:${C_AZUL};font-size:14.5px;">INR objetivo (mediana): ${coma(r.objetivo.toFixed(1))}</strong><br>`
        + (r.factores ? `${r.factores} factor${r.factores > 1 ? 'es' : ''} del paciente: se sube medio punto.` : 'Sin factores del paciente.')
        + '<br>' + lista(['Antivitamina K de por vida (I B); los anticoagulantes directos están contraindicados (III B).', 'Autocontrol del INR si es posible: reduce las complicaciones (I B).', 'Aspirina 75 a 100 mg añadida tras una tromboembolia pese a un INR adecuado (IIa C).']);
      if (r.manejo) html += `<br><br><strong style="color:${r.manejo.color};">${r.manejo.titulo}</strong><br>` + lista(r.manejo.pasos);
      html += '<br><br>' + nota('Es una mediana, no un rango. Por encima de 4,5, el sangrado crece de forma exponencial. Procedimientos menores (dentales, cataratas, piel): no interrumpir.');
      return html;
    },
    fragment: r => `INR objetivo ${coma(r.objetivo.toFixed(1))}` + (r.manejo ? `; ${r.manejo.titulo}` : '')
  },
  {
    key: 'criteriosJones', title: 'Criterios de Jones revisados', accent: '#8c3a34',
    subtitle: 'Fiebre reumática aguda, Tabla 1 de la OMS 2024',
    incompleteMsg: 'Elige el riesgo de la población, el episodio y si hay evidencia de infección estreptocócica.',
    fields: [
      { name: 'riesgo', id: 'va-jo-ri', type: 'select', label: 'Población', row: 'r1', options: [
        { value: '', label: 'Elegir' },
        { value: 'bajo', label: 'Bajo riesgo' },
        { value: 'moderadoAlto', label: 'Riesgo moderado o alto' }] },
      { name: 'episodio', id: 'va-jo-ep', type: 'select', label: 'Episodio', row: 'r1', options: [
        { value: 'inicial', label: 'Primer episodio' },
        { value: 'recurrente', label: 'Recurrencia' }] },
      { name: 'ega', id: 'va-jo-eg', type: 'select', label: 'Evidencia de infección previa por estreptococo del grupo A', options: [
        { value: '', label: 'Elegir' },
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No' }] },
      { type: 'note', text: 'MANIFESTACIONES' },
      { name: 'carditis', id: 'va-jo-ca', type: 'checkbox', label: 'Carditis clínica o subclínica (valvulitis en el eco)' },
      { name: 'articular', id: 'va-jo-ar', type: 'select', label: 'Afección articular', options: [
        { value: 'ninguna', label: 'Ninguna' },
        { value: 'poliartritis', label: 'Poliartritis' },
        { value: 'monoartritis', label: 'Monoartritis' },
        { value: 'poliartralgia', label: 'Poliartralgia' },
        { value: 'monoartralgia', label: 'Monoartralgia' }] },
      { name: 'corea', id: 'va-jo-co', type: 'checkbox', label: 'Corea' },
      { name: 'eritema', id: 'va-jo-er', type: 'checkbox', label: 'Eritema marginado' },
      { name: 'nodulos', id: 'va-jo-no', type: 'checkbox', label: 'Nódulos subcutáneos' },
      { name: 'fiebre', id: 'va-jo-fi', type: 'checkbox', label: 'Fiebre de 38,5 °C o más' },
      { name: 'vsg', id: 'va-jo-vs', type: 'number', label: 'VSG máxima (mm/h)', row: 'r2', required: false },
      { name: 'pcr', id: 'va-jo-pc', type: 'number', label: 'PCR (mg/dL)', row: 'r2', required: false },
      { name: 'pr', id: 'va-jo-pr', type: 'checkbox', label: 'PR prolongado para la edad' }
    ],
    compute: v => criteriosJones(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.diagnostico !== null) {
        html += '<br>' + lista([
          `Mayores (${r.mayores.length}): ${r.mayores.length ? r.mayores.join(', ') : 'ninguno'}`,
          `Menores (${r.menores.length}): ${r.menores.length ? r.menores.join(', ') : 'ninguno'}`,
          `Regla: ${r.regla}`
        ]);
      }
      if (r.avisos.length) html += '<br><br>' + nota(r.avisos.join(' '));
      html += '<br><br>' + nota('La PCR debe superar además el límite normal del laboratorio, y se usa el pico de la VSG. Una manifestación articular cuenta como mayor o como menor, no como las dos. La tabla de la OMS pone "monoartritis" entre los menores de riesgo moderado o alto, donde ya es mayor; su texto dice monoartralgia, y la calculadora sigue al texto. El texto habla también de "fiebre de bajo grado" en esas poblaciones, pero la tabla solo da la cifra de 38,5 °C.');
      return html;
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
