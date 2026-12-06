// topics/equilibrio-acido-base/calculators.js - Las cinco herramientas del tema de acido-base.
// Fuentes (cada umbral se leyo en la pagina; ver el encabezado de content.js para las frases):
//   - gasometriaSistematica: Berend 2018, Figuras 1 y 2 (pH 7.38 y 7.42; exceso de base estandar
//     fuera de 0 +- 2; PaCO2 42 y 38; correccion del anion gap de 2.5 por g/dL; en la alcalemia,
//     anion gap corregido de mas de 15 a 20) y Tablas 1 y 2 (respuesta esperada; SBE = HCO3 - 24.8
//     + 16.2 x (pH - 7.40); bicarbonato real = 0.0307 x PCO2 x 10^(pH - 6.105)). Jung 2019, R1.1 a
//     R1.5 (anion gap de mas de 12; la compensacion no lleva el pH mas alla de 7.40).
//     DISENO DEL TEMA, declarado en pantalla: la tolerancia de +-4 mmol/L para comparar los deltas
//     (la dispersion del anion gap normal de Jung, 12 +- 4), la tolerancia de +-2 para la respuesta
//     respiratoria cronica (la que Berend da a la aguda) y el aviso de incoherencia si el bicarbonato
//     escrito se aleja mas de 4 mmol/L del que dan el pH y la PaCO2.
//   - alcoholesToxicos: Kraut y Mullins 2018 (osmolalidad estimada, etanol 2.17 por 10 mg/dL,
//     criterios de antidoto de la AACT y de dialisis de su Figura 2 y de EXTRIP); Jung R3.12.
//   - acidosisGapNormal: Jung R1.6 y R1.7; Palmer 2021, Tabla 1.
//   - alcalosisMetabolica: Do 2022 (cloro urinario de 20 mmol/L; Box 1; causas de volumen variable;
//     tratamiento de la sensible y de la resistente al cloro); Berend, Tabla 1 y Figura 2.
//   - acidemiaGrave: Jung R3.5 a R3.13; SSC 2026, recomendaciones 95 y 96; ADA/EASD 2024 (pH menor de
//     7.0); Palmer y Clegg 2020 (salicilatos).

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const num = x => (x === '' || x === null || x === undefined || isNaN(Number(x))) ? null : Number(x);
const f1 = n => (Math.round(n * 10) / 10).toFixed(1);
const f2 = n => (Math.round(n * 100) / 100).toFixed(2);

/* ---------- Lectura sistemática de la gasometría ---------- */

export const AG_NORMAL = 12;          // Jung R1.3: "pathological threshold is cAG or AG > 12 mmol/L"
export const AG_ESCONDIDA = 15;       // Berend Fig. 2: en la alcalemia, "AG corrected for albumin >15-20"
export const TOLERANCIA_DELTA = 4;    // diseño del tema: 12 +- 4 de Jung

export function excesoBaseEstandar(ph, hco3) {
  return hco3 - 24.8 + 16.2 * (ph - 7.40);
}

export function bicarbonatoCalculado(ph, paco2) {
  return 0.0307 * paco2 * Math.pow(10, ph - 6.105);
}

export function anionGap(na, cl, hco3, albGdl) {
  if (na === null || cl === null || hco3 === null) return null;
  const ag = na - cl - hco3;
  const corregido = albGdl === null ? null : ag + 2.5 * (4.0 - albGdl);
  return { ag, corregido };
}

// Respuesta metabólica a un trastorno respiratorio primario, por el exceso de base estándar
// (Berend, Tabla 1): aguda, 0 +- 2; crónica, 0.4 x (PaCO2 - 40).
export function respuestaRespiratoria(tipo, paco2, sbe, hco3) {
  const d = paco2 - 40;
  const cronico = 0.4 * d;
  const hco3Agudo = tipo === 'acidosis' ? 24 + 0.1 * d : 24 + 0.2 * d;
  const hco3Cronico = [24 + 0.4 * d, 24 + 0.5 * d].sort((a, b) => a - b);
  const esperado = `Bicarbonato esperado: ${f1(hco3Agudo)} si es aguda, ${f1(hco3Cronico[0])} a ${f1(hco3Cronico[1])} si es crónica (Berend, Tabla 1); el medido es ${f1(hco3)}. Exceso de base estándar esperado: 0 ± 2 si es aguda, ${f1(cronico)} si es crónica.`;
  let clase, extra = null;
  if (Math.abs(sbe) <= 2) clase = 'aguda';
  else if (Math.abs(sbe - cronico) <= 2) clase = 'cronica';
  else if (tipo === 'acidosis') {
    if (sbe > cronico + 2) { clase = 'cronica'; extra = 'Alcalosis metabólica añadida'; }
    else clase = 'intermedia';
  } else {
    if (sbe < cronico - 2) { clase = 'cronica'; extra = 'Acidosis metabólica añadida'; }
    else clase = 'intermedia';
  }
  return { clase, extra, esperado, pequena: Math.abs(d) < 10 };
}

const NOMBRE_RESP = { aguda: 'aguda', cronica: 'crónica', intermedia: 'aguda sobre crónica o en evolución' };

export function gasometriaSistematica(v) {
  const ph = num(v.ph), paco2 = num(v.paco2), hco3 = num(v.hco3);
  if (ph === null || paco2 === null || hco3 === null) return null;
  if (ph < 6.5 || ph > 8 || paco2 <= 0 || hco3 <= 0) return null;
  const na = num(v.na), cl = num(v.cl), alb = num(v.alb);
  const sbe = excesoBaseEstandar(ph, hco3);
  const acidemia = ph < 7.38, alcalemia = ph > 7.42;
  const metAc = sbe < -2, metAlk = sbe > 2, respAc = paco2 > 42, respAlk = paco2 < 38;
  const trastornos = [];
  const pasos = [];
  const avisos = [];
  let esperado = null;

  const hco3Calc = bicarbonatoCalculado(ph, paco2);
  if (Math.abs(hco3 - hco3Calc) > 4) {
    avisos.push(`Los tres valores no concuerdan: con ese pH y esa PaCO₂ el bicarbonato sería de ${f1(hco3Calc)} mmol/L. Revisa si hay un error de transcripción o si el bicarbonato es de otra muestra.`);
  }

  const respiratorio = (tipo) => {
    const r = respuestaRespiratoria(tipo, paco2, sbe, hco3);
    const nombre = tipo === 'acidosis' ? 'Acidosis respiratoria' : 'Alcalosis respiratoria';
    trastornos.push(`${nombre} ${NOMBRE_RESP[r.clase]}`);
    esperado = r.esperado;
    if (r.extra) {
      trastornos.push(r.extra);
      pasos.push(`El exceso de base estándar (${f1(sbe)}) sale del rango de la respuesta crónica: hay además ${r.extra.toLowerCase().replace(' añadida', '')}.`);
    }
    if (r.clase === 'intermedia') pasos.push('La respuesta renal está entre la aguda y la crónica: puede ser una agudización sobre un trastorno crónico, uno que lleva menos de 2 a 5 días, o un trastorno metabólico añadido. La historia lo decide.');
    if (r.clase === 'aguda' && !r.pequena) pasos.push('Una respuesta que parece aguda también puede ser una crónica con un trastorno metabólico añadido que la anula (Berend): el anión gap ayuda a separarlas.');
    if (r.pequena) pasos.push('Con un cambio de la PaCO₂ de menos de 10 mmHg, aguda y crónica apenas se distinguen.');
  };

  if (acidemia) {
    pasos.push(`pH ${f2(ph)}: acidemia (menos de 7.38).`);
    if (metAc && respAc) {
      trastornos.push('Acidosis metabólica', 'Acidosis respiratoria');
      pasos.push(`Exceso de base estándar de ${f1(sbe)} (menos de −2) y PaCO₂ de ${f1(paco2)} (más de 42): dos acidosis a la vez.`);
    } else if (metAc) {
      trastornos.push('Acidosis metabólica');
      const exp = 1.5 * hco3 + 8;
      esperado = `PaCO₂ esperada: ${f1(exp - 2)} a ${f1(exp + 2)} mmHg (1.5 × HCO₃ + 8 ± 2); la medida es ${f1(paco2)}.`;
      if (paco2 > exp + 2) { trastornos.push('Acidosis respiratoria añadida'); pasos.push('La PaCO₂ está por encima de la esperada: la ventilación no compensa.'); }
      else if (paco2 < exp - 2) { trastornos.push('Alcalosis respiratoria añadida'); pasos.push('La PaCO₂ está por debajo de la esperada: hay hiperventilación además de la compensación.'); }
      else pasos.push('La respuesta respiratoria es la esperada.');
    } else if (respAc) {
      respiratorio('acidosis');
    } else {
      avisos.push('pH bajo con exceso de base y PaCO₂ dentro de lo normal: no hay un trastorno primario claro. Revisa los valores o repite la muestra.');
    }
  } else if (alcalemia) {
    pasos.push(`pH ${f2(ph)}: alcalemia (más de 7.42).`);
    if (metAlk && respAlk) {
      trastornos.push('Alcalosis metabólica', 'Alcalosis respiratoria');
      pasos.push(`Exceso de base estándar de ${f1(sbe)} (más de 2) y PaCO₂ de ${f1(paco2)} (menos de 38): dos alcalosis a la vez.`);
    } else if (metAlk) {
      trastornos.push('Alcalosis metabólica');
      const exp = 0.7 * (hco3 - 24) + 40;
      esperado = `PaCO₂ esperada: ${f1(exp - 2)} a ${f1(exp + 2)} mmHg (0.7 × (HCO₃ − 24) + 40 ± 2); la medida es ${f1(paco2)}.`;
      if (paco2 > exp + 2) { trastornos.push('Acidosis respiratoria añadida'); pasos.push('La PaCO₂ está por encima de la esperada: hipoventilación además de la compensación.'); }
      else if (paco2 < exp - 2) { trastornos.push('Alcalosis respiratoria añadida'); pasos.push('La PaCO₂ está por debajo de la esperada: hay hiperventilación.'); }
      else pasos.push('La respuesta respiratoria es la esperada.');
    } else if (respAlk) {
      respiratorio('alcalosis');
    } else {
      avisos.push('pH alto con exceso de base y PaCO₂ dentro de lo normal: no hay un trastorno primario claro. Revisa los valores o repite la muestra.');
    }
  } else {
    pasos.push(`pH ${f2(ph)}: dentro de 7.38 a 7.42.`);
    if (metAc && respAlk) {
      trastornos.push('Acidosis metabólica', 'Alcalosis respiratoria');
      pasos.push('pH normal con exceso de base bajo y PaCO₂ baja: la compensación no lleva el pH hasta lo normal (Jung), así que son dos trastornos que se contrarrestan.');
    } else if (metAlk && respAc) {
      trastornos.push('Alcalosis metabólica', 'Acidosis respiratoria');
      pasos.push('pH normal con exceso de base alto y PaCO₂ alta: dos trastornos que se contrarrestan.');
    } else if (metAc || metAlk || respAc || respAlk) {
      pasos.push(`Exceso de base estándar de ${f1(sbe)} y PaCO₂ de ${f1(paco2)}: una alteración leve sin acidemia ni alcalemia. Puede ser un trastorno crónico casi compensado o uno mixto; la historia lo decide.`);
    } else {
      pasos.push('PaCO₂ y exceso de base estándar dentro de lo normal.');
    }
  }

  // Anión gap: siempre que haya sodio y cloro.
  const g = anionGap(na, cl, hco3, alb);
  let agTexto = null;
  const iMet = trastornos.indexOf('Acidosis metabólica');
  if (g) {
    const agUsado = g.corregido !== null ? g.corregido : g.ag;
    agTexto = g.corregido !== null
      ? `Anión gap ${f1(g.ag)}; corregido por albúmina, ${f1(g.corregido)} mmol/L.`
      : `Anión gap ${f1(g.ag)} mmol/L, sin corregir por albúmina.`;
    if (iMet >= 0) {
      if (agUsado > AG_NORMAL) {
        trastornos[iMet] = 'Acidosis metabólica de anión gap alto';
        const dAG = agUsado - AG_NORMAL, dHCO3 = 24 - hco3;
        const dif = dHCO3 - dAG;
        pasos.push(`Deltas: el anión gap subió ${f1(dAG)} y el bicarbonato bajó ${f1(dHCO3)} (diferencia ${f1(dif)}).`);
        if (dif > TOLERANCIA_DELTA) { trastornos.push('Acidosis de anión gap normal añadida'); pasos.push('El bicarbonato bajó más de lo que subió el anión gap: hay además una acidosis de anión gap normal.'); }
        else if (dif < -TOLERANCIA_DELTA) { trastornos.push('Alcalosis metabólica añadida'); pasos.push('El bicarbonato bajó menos de lo que subió el anión gap: hay además una alcalosis metabólica.'); }
      } else {
        trastornos[iMet] = 'Acidosis metabólica de anión gap normal';
        if (g.corregido === null) avisos.push('Sin la albúmina no se corrige el anión gap: una hipoalbuminemia puede esconder una acidosis de anión gap alto.');
      }
    } else if (agUsado > AG_ESCONDIDA) {
      trastornos.push('Acidosis metabólica de anión gap alto escondida');
      pasos.push(`Anión gap de ${f1(agUsado)} sin acidosis metabólica en el exceso de base: hay una acidosis de anión gap alto que otro trastorno contrarresta (Berend: más de 15 a 20 en la alcalemia).`);
    } else if (agUsado > AG_NORMAL) {
      pasos.push(`Anión gap de ${f1(agUsado)}, algo por encima de 12, sin acidosis metabólica en el exceso de base: interpretarlo con el anión gap basal del paciente y del analizador, y repetirlo si sube.`);
    } else if (g.corregido === null) {
      avisos.push('Sin la albúmina no se corrige el anión gap.');
    }
  } else if (iMet >= 0) {
    avisos.push('Escribe el sodio y el cloro para saber si la acidosis metabólica es de anión gap alto o normal.');
  } else {
    avisos.push('Escribe el sodio y el cloro: el anión gap se calcula siempre, porque destapa acidosis escondidas.');
  }

  const hayAcido = trastornos.some(t => /^Acidosis/.test(t));
  const hayAlcali = trastornos.some(t => /^Alcalosis/.test(t));
  let titulo, color;
  if (!trastornos.length) { titulo = avisos.length && /no hay un trastorno primario/.test(avisos[avisos.length - 1]) ? 'Sin trastorno primario claro' : 'Sin trastorno ácido-base evidente'; color = C_VERDE; }
  else if (trastornos.length === 1) { titulo = trastornos[0]; color = hayAcido ? C_ROJO : C_AZUL; }
  else { titulo = 'Trastorno mixto'; color = hayAcido && hayAlcali ? C_AMBAR : (hayAcido ? C_ROJO : C_AZUL); }
  return { titulo, color, trastornos, pasos, avisos, esperado, agTexto, sbe, hco3Calc };
}

/* ---------- Brecha osmolar y alcoholes tóxicos ---------- */

export function osmolalidadCalculada(na, bunMgdl, gluMgdl, etanolMgdl) {
  return 2 * na + bunMgdl / 2.8 + gluMgdl / 18 + (etanolMgdl || 0) / 4.6;
}

export function alcoholesToxicos(v) {
  const osm = num(v.osm), na = num(v.na), glu = num(v.glu), urea = num(v.urea);
  if (osm === null || na === null || glu === null || urea === null) return null;
  const bun = v.uUrea === 'urea' ? urea / 2.14 : urea;
  const etanol = num(v.etanol);
  const calc = osmolalidadCalculada(na, bun, glu, etanol);
  const brecha = osm - calc;
  const ph = num(v.ph), ag = num(v.ag), nivel = num(v.nivel);
  const tipo = v.tipo || 'desconocido';
  const antidoto = [], dialisis = [], avisos = [];

  // Antídoto (AACT, en Kraut).
  if (nivel !== null && nivel > 20 && (v.ingesta || v.sospecha)) antidoto.push(`Concentración de ${f1(nivel)} mg/dL (más de 20) con ingesta documentada o sospechada.`);
  if (v.sospecha && brecha > 10) antidoto.push(`Sospecha fundada con brecha osmolar de ${f1(brecha)} (más de 10).`);
  if (v.sospecha && v.acidosisSinCausa) antidoto.push('Sospecha fundada con acidosis metabólica sin otra causa.');

  // Diálisis (Kraut, Figura 2 y texto; Jung R3.12).
  if (ph !== null && ph < 7.3) dialisis.push(`pH de ${f2(ph)} (menos de 7.3; Kraut).`);
  if (nivel !== null && tipo === 'metanol' && nivel > 50) dialisis.push('Metanol de más de 50 mg/dL (Kraut).');
  if (nivel !== null && tipo === 'etilenglicol' && !v.antidotoDado && nivel > 50) dialisis.push('Etilenglicol de más de 50 mg/dL sin antídoto (Kraut).');
  if (nivel !== null && tipo === 'etilenglicol' && v.antidotoDado && nivel > 300) dialisis.push('Etilenglicol de más de 300 mg/dL tras el antídoto (Kraut; práctica del segundo autor).');
  if (v.renal) dialisis.push('Lesión renal aguda o insuficiencia renal (Kraut; Jung).');
  if (v.visual) dialisis.push('Alteración visual (Kraut; Jung).');
  if (v.deterioro) dialisis.push('Deterioro de los signos vitales pese al soporte (Kraut).');
  if (ag !== null && ag > 20) dialisis.push(`Anión gap de ${f1(ag)} (más de 20; Jung, opinión de expertos).`);

  if (etanol === null) avisos.push('Sin el etanol, una brecha alta puede deberse a él: suma 2.17 mOsm/kg por cada 10 mg/dL.');
  if (brecha <= 10) avisos.push('Una brecha normal no descarta la intoxicación: la basal puede ser menor de 10 o negativa, y la brecha cae a medida que el alcohol se metaboliza mientras sube el anión gap.');

  let titulo, color;
  if (dialisis.length) { titulo = 'Antídoto y hemodiálisis'; color = C_ROJO; }
  else if (antidoto.length) { titulo = 'Antídoto indicado'; color = C_AMBAR; }
  else if (brecha > 10) { titulo = 'Brecha osmolar alta'; color = C_AMBAR; }
  else { titulo = 'Brecha osmolar no elevada'; color = C_VERDE; }
  if (dialisis.length && !antidoto.length) antidoto.push('Con indicación de diálisis por sospecha de metanol o etilenglicol, el antídoto también va.');
  return { titulo, color, calc, brecha, antidoto, dialisis, avisos, bun };
}

/* ---------- Anión gap urinario y acidosis tubular ---------- */

export function acidosisGapNormal(v) {
  const uNa = num(v.uNa), uK = num(v.uK), uCl = num(v.uCl), k = num(v.k);
  if (uNa === null || uK === null || uCl === null || k === null) return null;
  const phU = num(v.phU);
  const agu = uNa + uK - uCl;
  const pasos = [], avisos = [];
  let titulo, color, tipo = null;
  if (v.causaEvidente) avisos.push('Con una causa evidente (diarrea, suero salino, acetazolamida) el anión gap urinario no hace falta (Jung, opinión de expertos).');
  if (agu < 0) {
    titulo = 'Pérdida digestiva de bicarbonato probable'; color = C_AZUL;
    pasos.push(`Anión gap urinario de ${f1(agu)} (negativo): el riñón excreta amonio, como en la diarrea.`);
  } else {
    pasos.push(`Anión gap urinario de ${f1(agu)} (cero o positivo): el riñón no excreta suficiente amonio. Acidosis tubular renal o hipoaldosteronismo hiporreninémico (Jung).`);
    if (k >= 5.5) {
      tipo = 'tipo4'; titulo = 'Acidosis tubular tipo 4 (hiperpotasémica)'; color = C_AMBAR;
      pasos.push(`Potasio de ${f1(k)} (5.5 a 6.5 en la Tabla 1 de Palmer). Confirmar con un potasio urinario de menos de 40 mmol/L o una excreción fraccional de menos de 20%, y medir renina y aldosterona.`);
      if (phU !== null && phU >= 5.5) avisos.push(`pH urinario de ${f1(phU)}: en la tipo 4 suele ser menor de 5.5; un pH alto con potasio alto apunta a un defecto del colector más que a un déficit de aldosterona.`);
      pasos.push('Tratamiento: bajar el potasio, que a menudo corrige la acidosis; fludrocortisona a dosis baja, diurético de asa si no la tolera, bicarbonato oral si el bicarbonato es de menos de 22, quelantes de potasio.');
    } else if (k < 3.5) {
      if (v.fanconi) {
        tipo = 'proximal'; titulo = 'Acidosis tubular proximal (tipo 2)'; color = C_ROJO;
        pasos.push('Potasio bajo con rasgos de Fanconi (glucosuria con glucemia normal, hipofosfatemia, hipouricemia).');
      } else if (phU !== null && phU > 5.5) {
        tipo = 'distal'; titulo = 'Acidosis tubular distal (tipo 1)'; color = C_ROJO;
        pasos.push(`Potasio bajo con pH urinario de ${f1(phU)} pese a la acidosis (en la distal, más de 5.3).`);
      } else if (phU !== null && phU > 5.3) {
        titulo = 'Distal o proximal: pH urinario en la zona de solapamiento'; color = C_AMBAR;
        pasos.push(`pH urinario de ${f1(phU)}: entra en el de la distal (más de 5.3) y en el de la proximal (menos de 5.5). Decide la sobrecarga de cloruro amónico (distal) o de bicarbonato (proximal).`);
      } else if (phU !== null) {
        tipo = 'proximal'; titulo = 'Acidosis tubular proximal probable'; color = C_AMBAR;
        pasos.push(`Potasio bajo con pH urinario de ${f1(phU)} (5.3 o menos): la orina se acidifica, lo que no ocurre en la distal. Buscar Fanconi y confirmar con la excreción fraccional de bicarbonato.`);
      } else {
        titulo = 'Distal o proximal: falta el pH urinario'; color = C_AMBAR;
        pasos.push('Con potasio bajo, el pH urinario (en orina fresca) y los rasgos de Fanconi separan la distal de la proximal.');
      }
      if (tipo === 'distal') pasos.push('Tratamiento: bicarbonato sódico o potásico 1 a 2 mmol/kg/día; citrato potásico si hay litiasis o nefrocalcinosis. Buscar Sjögren, lupus y fármacos.');
      if (tipo === 'proximal') pasos.push('Tratamiento: citrato potásico 10 a 15 mmol/kg/día, vitamina D, fosfato, tiazida. Buscar mieloma (la causa más frecuente en el adulto), tenofovir, ifosfamida, valproato, topiramato.');
    } else {
      titulo = 'Anión gap urinario positivo con potasio normal'; color = C_AMBAR;
      pasos.push(`Potasio de ${f1(k)}: no encaja en ningún tipo de la Tabla 1 de Palmer. Pensar en la acidosis de la ERC (aparece con un filtrado de 30 a 40 mL/min/1.73 m²), o repetir si el potasio se corrigió antes de la muestra.`);
    }
  }
  return { titulo, color, agu, tipo, pasos, avisos };
}

/* ---------- Alcalosis metabólica por el cloro urinario ---------- */

export function alcalosisMetabolica(v) {
  const clU = num(v.clU);
  if (clU === null || !v.pa) return null;
  const k = num(v.k);
  const pasos = [], causas = [], avisos = [];
  let titulo, color;
  if (clU < 20) {
    titulo = 'Sensible al cloro (cloro urinario de menos de 20 mmol/L)'; color = C_AZUL;
    causas.push('Vómitos o sonda nasogástrica', 'Diurético ya suspendido', 'Estado poshipercápnico', 'Laxantes o diarrea con pérdida de cloro', 'Ileostomía de alto débito', 'Fibrosis quística (puede dar cloro urinario bajo o alto)');
    pasos.push('Suero con cloro y reposición de potasio: corrigen el filtrado bajo, la falta de cloro y la hipopotasemia que mantienen la alcalosis.');
    pasos.push('Un cloro urinario que sube indica que la expansión de volumen es suficiente.');
  } else if (v.pa === 'alta') {
    titulo = 'Resistente al cloro con hipertensión: exceso de mineralocorticoides'; color = C_ROJO;
    causas.push('Hiperaldosteronismo primario', 'Estenosis de la arteria renal o tumor productor de renina', 'Cushing (más intensa con ACTH ectópica)', 'Regaliz o carbenoxolona (exceso aparente de mineralocorticoides)', 'Liddle', 'Hiperaldosteronismo remediable con glucocorticoides');
    pasos.push('Renina y aldosterona basales (ver HTA secundaria). Quitar la fuente de mineralocorticoides; espironolactona, eplerenona o amilorida; corregir el potasio; restringir el sodio y añadir potasio a la dieta.');
  } else {
    titulo = 'Resistente al cloro sin hipertensión: pérdida renal de cloro'; color = C_AMBAR;
    causas.push('Diurético de asa o tiazida en uso (electrolitos urinarios altos)', 'Bartter o Gitelman', 'Fibrosis quística', 'Hipopotasemia o hipomagnesemia graves', 'Realimentación', 'Carga de álcali con filtrado bajo', 'Penicilinas (aniones no reabsorbibles)');
    pasos.push('Si no hay diuréticos a la vista, buscarlos en orina antes de pensar en Bartter o Gitelman, que necesitan estudio genético.');
    if (v.diuretico) avisos.push('Con un diurético en uso el cloro urinario sale alto aunque haya depleción de volumen: repetirlo cuando haya pasado su efecto.');
  }
  if (k !== null && k < 3.5) pasos.push(`Potasio de ${f1(k)}: reponerlo siempre; la hipopotasemia mantiene la alcalosis.`);
  if (v.acetazolamida) avisos.push('Acetazolamida: su efecto se atenúa con la contracción de volumen y está relativamente contraindicada en la insuficiencia renal (Do).');
  return { titulo, color, causas, pasos, avisos };
}

/* ---------- Bicarbonato y depuración en la acidemia grave ---------- */

const CAUSAS_GRAVE = {
  sepsis: 'Choque séptico o acidosis láctica por hipoperfusión',
  otra: 'Otra acidosis metabólica del paciente crítico',
  cetoacidosis: 'Cetoacidosis diabética',
  perdida: 'Pérdida digestiva o renal de bicarbonato',
  salicilatos: 'Intoxicación por salicilatos',
  alcoholes: 'Metanol o etilenglicol',
  metformina: 'Acidosis láctica por metformina',
  parada: 'Parada cardiaca'
};

export function acidemiaGrave(v) {
  const ph = num(v.ph);
  if (ph === null || !v.causa || !CAUSAS_GRAVE[v.causa]) return null;
  const paco2 = num(v.paco2), sal = num(v.salicilemia), ag = num(v.ag);
  const akin23 = v.akin === '23';
  const lesionRenal = v.akin === '1' || akin23;
  const bic = [], dep = [], avisos = [];
  let bicSi = false;
  const ventilar = paco2 !== null && paco2 >= 45;
  if (paco2 === null && ['sepsis', 'otra', 'metformina'].includes(v.causa)) avisos.push('Sin la PaCO₂ no se puede comprobar la condición de menos de 45 mmHg que piden Jung y BICAR-ICU.');

  switch (v.causa) {
    case 'cetoacidosis':
      if (ph < 7.0) { bicSi = true; bic.push('Considerarlo: pH de menos de 7.0. 100 mmol de bicarbonato sódico al 8.4% en 400 mL de agua estéril cada 2 horas hasta un pH de más de 7.0 (ADA/EASD).'); }
      else bic.push('No: líquidos e insulina corrigen la acidosis de la cetoacidosis (ADA/EASD; Jung, 2−). Solo se considera con pH de menos de 7.0.');
      break;
    case 'salicilatos':
      bicSi = true;
      bic.push('Sí, sea cual sea el pH (Jung, opinión de expertos), aunque predomine la alcalosis respiratoria: bolo de 1 mmol/kg y después 3 ampollas de 44 mmol en 1 L de glucosado al 5%, para un pH urinario de más de 7.5 sin subir el arterial de 7.5 (Palmer y Clegg).');
      break;
    case 'perdida':
      if (v.malaTolerancia) { bicSi = true; bic.push('Sí: pérdida digestiva o renal de base con mala tolerancia clínica (Jung, opinión de expertos).'); }
      else bic.push('Reponer las pérdidas y tratar la causa; bicarbonato si la acidosis se tolera mal (Jung, opinión de expertos).');
      break;
    case 'parada':
      if (v.hiperK) { bicSi = true; bic.push('Sí: hiperpotasemia previa o intoxicación por estabilizadores de membrana (Jung).'); }
      else bic.push('No de rutina en la parada cardiaca (Jung, 1−): no mejoró la supervivencia en el ensayo aleatorizado.');
      break;
    case 'alcoholes':
      bicSi = true;
      bic.push('Sí, como parte del tratamiento: corrige la acidosis y aumenta la ionización del formiato, que se excreta mejor y entra menos en el nervio óptico (Kraut). Junto con el antídoto.');
      break;
    default: // sepsis, otra, metformina
      if (ph <= 7.20 && akin23 && !ventilar) {
        bicSi = true;
        bic.push(v.causa === 'sepsis'
          ? 'Sí: choque séptico con pH de 7.2 o menos y lesión renal AKIN 2 o 3 (SSC 2026, rec. 96, certeza muy baja; Jung, 2+). En BICAR-ICU, la supervivencia a 28 días en ese estrato fue de 63% frente a 46%.'
          : 'Sí: acidemia de 7.20 o menos, PaCO₂ de menos de 45 y lesión renal moderada a grave en la UCI (Jung, 2+).');
      } else if (ph <= 7.20 && akin23 && ventilar) {
        bic.push(`Primero ventilar: con una PaCO₂ de ${f1(paco2)} (45 o más) no se cumple la condición de la recomendación, y el bicarbonato genera CO₂ que hay que eliminar.`);
      } else {
        bic.push(v.causa === 'sepsis'
          ? 'No para mejorar la hemodinámica ni para reducir los vasopresores en la acidemia láctica por hipoperfusión (SSC 2026, rec. 95). Se plantea solo con pH de 7.2 o menos y lesión renal AKIN 2 o 3.'
          : 'No hay indicación: Jung lo reserva para el pH de 7.20 o menos con PaCO₂ de menos de 45 y lesión renal moderada a grave.');
      }
  }
  if (bicSi) avisos.push('Durante el bicarbonato: vigilar el potasio, el sodio, el calcio iónico, la alcalemia de rebote y la sobrecarga de volumen (Jung).');

  // Depuración extrarrenal.
  if (ph <= 7.15 && (v.choque || lesionRenal) && v.sinMejoria && !ventilar) dep.push('pH de 7.15 o menos con choque o lesión renal pese al tratamiento adecuado, sin acidosis respiratoria grave (Jung, opinión de expertos).');
  if (ph <= 7.15 && (v.choque || lesionRenal) && v.sinMejoria && ventilar) avisos.push('pH de 7.15 o menos con PaCO₂ alta: la recomendación de depurar excluye la acidosis respiratoria grave; corregir antes la ventilación.');
  if (v.causa === 'metformina' && (v.disfuncion || v.sinMejoria)) dep.push('Acidosis láctica por metformina con disfunción de órgano o sin mejoría en las primeras horas: depuración precoz (Jung, opinión de expertos).');
  if (v.causa === 'alcoholes') {
    if (ag !== null && ag > 20) dep.push(`Anión gap de ${f1(ag)} (más de 20) (Jung).`);
    if (lesionRenal) dep.push('Insuficiencia renal (Jung; Kraut).');
    if (v.visual) dep.push('Alteración visual (Jung; Kraut).');
    if (ph < 7.3) dep.push('pH de menos de 7.3 (Kraut).');
  }
  if (v.causa === 'salicilatos') {
    if (v.neuro) dep.push('Afectación neurológica (Jung; Palmer y Clegg: signos graves).');
    if (sal !== null && sal > 90) dep.push(`Salicilemia de ${f1(sal)} mg/dL (más de 90), aunque no haya síntomas.`);
    else if (sal !== null && sal > 80 && lesionRenal) dep.push(`Salicilemia de ${f1(sal)} mg/dL (más de 80) con función renal alterada (Palmer y Clegg).`);
    if (ph <= 7.20) dep.push('pH de 7.20 o menos (Jung).');
  }

  let titulo, color;
  if (dep.length) { titulo = bicSi ? 'Bicarbonato y depuración extrarrenal' : 'Depuración extrarrenal'; color = C_ROJO; }
  else if (bicSi) { titulo = 'Bicarbonato indicado'; color = C_AMBAR; }
  else { titulo = 'Tratar la causa; sin indicación de bicarbonato ni de depuración'; color = C_VERDE; }
  return { titulo, color, causa: CAUSAS_GRAVE[v.causa], bic, dep, avisos };
}

/* ---------- Descriptores ---------- */

export const calculators = [
  {
    key: 'gasometriaSistematica', title: 'Lectura sistemática de la gasometría', accent: '#2d6b5c',
    subtitle: 'Trastorno primario, respuesta esperada, anión gap corregido y deltas. Berend 2018 y Jung 2019',
    incompleteMsg: 'Escribe el pH, la PaCO₂ y el bicarbonato.',
    fields: [
      { name: 'ph', id: 'eab-gs-ph', type: 'number', label: 'pH', row: 'r1' },
      { name: 'paco2', id: 'eab-gs-pc', type: 'number', label: 'PaCO₂ (mmHg)', row: 'r1' },
      { name: 'hco3', id: 'eab-gs-hc', type: 'number', label: 'Bicarbonato (mmol/L)' },
      { type: 'note', text: 'PARA EL ANIÓN GAP (SE CALCULA SIEMPRE)' },
      { name: 'na', id: 'eab-gs-na', type: 'number', label: 'Sodio (mmol/L)', row: 'r2', required: false },
      { name: 'cl', id: 'eab-gs-cl', type: 'number', label: 'Cloro (mmol/L)', row: 'r2', required: false },
      { name: 'alb', id: 'eab-gs-al', type: 'number', label: 'Albúmina (g/dL)', required: false }
    ],
    compute: v => gasometriaSistematica(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.trastornos.length > 1) html += '<br>' + lista(r.trastornos);
      html += `<br><br>Exceso de base estándar calculado: <strong>${f1(r.sbe)}</strong> mmol/L`;
      if (r.esperado) html += '<br>' + r.esperado;
      if (r.agTexto) html += '<br>' + r.agTexto;
      if (r.pasos.length) html += '<br><br>' + lista(r.pasos);
      if (r.avisos.length) html += '<br><br><strong>Atención</strong><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Exceso de base estándar = HCO₃ − 24.8 + 16.2 × (pH − 7.40), la ecuación que recomienda el NCCLS (Berend, Tabla 2); el del gasómetro puede diferir algo. Anión gap corregido = AG + 2.5 × (4 − albúmina en g/dL). Diseño del tema, no de una fuente: los deltas se comparan con una tolerancia de ±4 mmol/L (la dispersión del anión gap normal, 12 ± 4) y la respuesta crónica con ±2. La duración de un trastorno respiratorio la da la historia antes que las fórmulas.');
    },
    fragment: r => r.trastornos.length ? r.trastornos.join('; ') : r.titulo
  },
  {
    key: 'alcoholesToxicos', title: 'Brecha osmolar y alcoholes tóxicos', accent: '#6b2f2a',
    subtitle: 'Brecha osmolar, antídoto e indicación de hemodiálisis en el metanol y el etilenglicol. Kraut y Mullins 2018, Jung 2019',
    incompleteMsg: 'Escribe la osmolalidad medida, el sodio, la glucosa y la urea o el BUN.',
    fields: [
      { name: 'osm', id: 'eab-at-os', type: 'number', label: 'Osmolalidad medida (mOsm/kg)', row: 'r1' },
      { name: 'na', id: 'eab-at-na', type: 'number', label: 'Sodio (mmol/L)', row: 'r1' },
      { name: 'glu', id: 'eab-at-gl', type: 'number', label: 'Glucosa (mg/dL)', row: 'r2' },
      { name: 'urea', id: 'eab-at-ur', type: 'number', label: 'Urea o BUN (mg/dL)', row: 'r2' },
      { name: 'uUrea', id: 'eab-at-uu', type: 'select', label: 'Lo que escribiste es', options: [
        { value: 'bun', label: 'BUN (nitrógeno ureico)' },
        { value: 'urea', label: 'Urea (se divide entre 2.14)' }] },
      { name: 'etanol', id: 'eab-at-et', type: 'number', label: 'Etanol (mg/dL)', required: false },
      { type: 'note', text: 'SOSPECHA Y GRAVEDAD' },
      { name: 'ingesta', id: 'eab-at-in', type: 'checkbox', label: 'Ingesta documentada de metanol o etilenglicol' },
      { name: 'sospecha', id: 'eab-at-sp', type: 'checkbox', label: 'Sospecha fundada de ingesta' },
      { name: 'acidosisSinCausa', id: 'eab-at-ac', type: 'checkbox', label: 'Acidosis metabólica sin otra causa' },
      { name: 'tipo', id: 'eab-at-ti', type: 'select', label: 'Alcohol', options: [
        { value: 'desconocido', label: 'No se sabe' },
        { value: 'metanol', label: 'Metanol' },
        { value: 'etilenglicol', label: 'Etilenglicol' }] },
      { name: 'nivel', id: 'eab-at-nv', type: 'number', label: 'Concentración del alcohol (mg/dL)', row: 'r3', required: false },
      { name: 'ph', id: 'eab-at-ph', type: 'number', label: 'pH', row: 'r3', required: false },
      { name: 'ag', id: 'eab-at-ag', type: 'number', label: 'Anión gap (mmol/L)', required: false },
      { name: 'antidotoDado', id: 'eab-at-ad', type: 'checkbox', label: 'Ya recibió fomepizol o etanol' },
      { name: 'renal', id: 'eab-at-rn', type: 'checkbox', label: 'Lesión renal aguda o insuficiencia renal' },
      { name: 'visual', id: 'eab-at-vi', type: 'checkbox', label: 'Alteración visual' },
      { name: 'deterioro', id: 'eab-at-de', type: 'checkbox', label: 'Signos vitales que empeoran pese al soporte' }
    ],
    compute: v => alcoholesToxicos(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>Osmolalidad calculada: <strong>${f1(r.calc)}</strong> mOsm/kg · brecha osmolar: <strong>${f1(r.brecha)}</strong>`;
      if (r.antidoto.length) html += '<br><br><strong>Antídoto</strong><br>' + lista(r.antidoto) + '<br>' + nota('Fomepizol 15 mg/kg de carga y 10 mg/kg cada 12 horas (15 mg/kg pasadas 48 horas; otra dosis tras la diálisis), o etanol IV con objetivo de 100 mg/dL. Metanol: ácido fólico 1 mg/kg cada 4 a 6 horas. Etilenglicol: piridoxina y tiamina.');
      if (r.dialisis.length) html += '<br><br><strong>Hemodiálisis</strong><br>' + lista(r.dialisis) + '<br>' + nota('Intermitente, que elimina el alcohol más rápido que la continua. Mantener el tratamiento hasta que el alcohol baje de 20 a 30 mg/dL.');
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Osmolalidad estimada = 2 × Na + BUN/2.8 + glucosa/18, más etanol/4.6 (Kraut). Kraut da como esperable una brecha de 10 a 20; el criterio de antídoto de la AACT es una brecha de más de 10 con sospecha fundada.');
    },
    fragment: r => `Brecha osmolar ${f1(r.brecha)}: ${r.titulo.toLowerCase()}`
  },
  {
    key: 'acidosisGapNormal', title: 'Anión gap urinario y tipo de acidosis tubular', accent: '#5a4a6b',
    subtitle: 'Acidosis de anión gap normal sin causa evidente: digestiva o renal, y qué tipo de acidosis tubular. Jung 2019, Palmer 2021',
    incompleteMsg: 'Escribe el sodio, el potasio y el cloro urinarios y el potasio sérico.',
    fields: [
      { name: 'uNa', id: 'eab-ag-na', type: 'number', label: 'Sodio urinario (mmol/L)', row: 'r1' },
      { name: 'uK', id: 'eab-ag-ku', type: 'number', label: 'Potasio urinario (mmol/L)', row: 'r1' },
      { name: 'uCl', id: 'eab-ag-cl', type: 'number', label: 'Cloro urinario (mmol/L)', row: 'r2' },
      { name: 'k', id: 'eab-ag-ks', type: 'number', label: 'Potasio sérico (mmol/L)', row: 'r2' },
      { name: 'phU', id: 'eab-ag-ph', type: 'number', label: 'pH urinario, en orina fresca', required: false },
      { name: 'fanconi', id: 'eab-ag-fa', type: 'checkbox', label: 'Glucosuria con glucemia normal, hipofosfatemia o hipouricemia' },
      { name: 'causaEvidente', id: 'eab-ag-ce', type: 'checkbox', label: 'Hay una causa evidente (diarrea, suero salino, acetazolamida)' }
    ],
    compute: v => acidosisGapNormal(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>Anión gap urinario: <strong>${f1(r.agu)}</strong> mmol/L<br>` + lista(r.pasos);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Anión gap urinario = Na + K − Cl urinarios. Úsalo solo en la acidosis de anión gap normal sin causa evidente: su correlación con el amonio es débil y está poco validado en urgencias y en la UCI (Jung). Tabla 1 de Palmer: distal, pH urinario de más de 5.3 y potasio de menos de 3.5; proximal, pH urinario de menos de 5.5 y potasio bajo, con Fanconi; tipo 4, potasio de 5.5 a 6.5 y pH urinario de menos de 5.5.');
    },
    fragment: r => `Anión gap urinario ${f1(r.agu)}: ${r.titulo.toLowerCase()}`
  },
  {
    key: 'alcalosisMetabolica', title: 'Alcalosis metabólica por el cloro urinario', accent: '#3d5a73',
    subtitle: 'Sensible o resistente al cloro, causas y tratamiento. Do 2022 y Berend 2018',
    incompleteMsg: 'Escribe el cloro urinario y elige la presión arterial.',
    fields: [
      { name: 'clU', id: 'eab-am-cl', type: 'number', label: 'Cloro urinario (mmol/L)', row: 'r1' },
      { name: 'pa', id: 'eab-am-pa', type: 'select', label: 'Presión arterial', row: 'r1', options: [
        { value: '', label: 'Elige' },
        { value: 'alta', label: 'Hipertensión' },
        { value: 'normal', label: 'Normal o baja' }] },
      { name: 'k', id: 'eab-am-k', type: 'number', label: 'Potasio sérico (mmol/L)', required: false },
      { name: 'diuretico', id: 'eab-am-di', type: 'checkbox', label: 'Toma un diurético de asa o tiazida ahora' },
      { name: 'acetazolamida', id: 'eab-am-ac', type: 'checkbox', label: 'Se plantea acetazolamida' }
    ],
    compute: v => alcalosisMetabolica(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br><br><strong>Causas a buscar</strong><br>` + lista(r.causas) + '<br><br>' + lista(r.pasos);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Antes del cloro urinario, comprobar con la gasometría que es una alcalosis metabólica y no la compensación de una hipercapnia crónica, y calcular el anión gap: uno corregido de más de 15 a 20 revela una acidosis añadida (Berend).');
    },
    fragment: r => r.titulo
  },
  {
    key: 'acidemiaGrave', title: 'Bicarbonato y depuración en la acidemia grave', accent: '#a03a2e',
    subtitle: 'Cuándo dar bicarbonato y cuándo depurar, según la causa. Jung 2019, SSC 2026, ADA/EASD 2024',
    incompleteMsg: 'Elige la causa y escribe el pH.',
    fields: [
      { name: 'causa', id: 'eab-ag2-ca', type: 'select', label: 'Causa de la acidosis', options: [
        { value: '', label: 'Elige' },
        { value: 'sepsis', label: 'Choque séptico o acidosis láctica por hipoperfusión' },
        { value: 'otra', label: 'Otra acidosis metabólica del paciente crítico' },
        { value: 'cetoacidosis', label: 'Cetoacidosis diabética' },
        { value: 'perdida', label: 'Pérdida digestiva o renal de bicarbonato' },
        { value: 'salicilatos', label: 'Intoxicación por salicilatos' },
        { value: 'alcoholes', label: 'Metanol o etilenglicol' },
        { value: 'metformina', label: 'Acidosis láctica por metformina' },
        { value: 'parada', label: 'Parada cardiaca' }] },
      { name: 'ph', id: 'eab-ag2-ph', type: 'number', label: 'pH', row: 'r1' },
      { name: 'paco2', id: 'eab-ag2-pc', type: 'number', label: 'PaCO₂ (mmHg)', row: 'r1', required: false },
      { name: 'akin', id: 'eab-ag2-ak', type: 'select', label: 'Lesión renal aguda', options: [
        { value: '0', label: 'No' },
        { value: '1', label: 'AKIN 1' },
        { value: '23', label: 'AKIN 2 o 3' }] },
      { name: 'choque', id: 'eab-ag2-ch', type: 'checkbox', label: 'Choque' },
      { name: 'sinMejoria', id: 'eab-ag2-sm', type: 'checkbox', label: 'Sin mejoría pese al tratamiento adecuado' },
      { type: 'note', text: 'SEGÚN LA CAUSA' },
      { name: 'malaTolerancia', id: 'eab-ag2-mt', type: 'checkbox', label: 'Pérdida de bicarbonato: mala tolerancia clínica' },
      { name: 'hiperK', id: 'eab-ag2-hk', type: 'checkbox', label: 'Parada: hiperpotasemia previa o tóxico estabilizador de membrana' },
      { name: 'disfuncion', id: 'eab-ag2-di', type: 'checkbox', label: 'Metformina: disfunción de órgano' },
      { name: 'ag', id: 'eab-ag2-ag', type: 'number', label: 'Alcoholes tóxicos: anión gap (mmol/L)', required: false },
      { name: 'visual', id: 'eab-ag2-vi', type: 'checkbox', label: 'Alcoholes tóxicos: alteración visual' },
      { name: 'salicilemia', id: 'eab-ag2-sa', type: 'number', label: 'Salicilatos: salicilemia (mg/dL)', required: false },
      { name: 'neuro', id: 'eab-ag2-ne', type: 'checkbox', label: 'Salicilatos: afectación neurológica' }
    ],
    compute: v => acidemiaGrave(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>${r.causa}<br><br><strong>Bicarbonato</strong><br>` + lista(r.bic);
      html += '<br><br><strong>Depuración extrarrenal</strong><br>' + (r.dep.length ? lista(r.dep) : 'Sin indicación con estos datos.');
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('El pH solo no identifica al paciente grave (Jung, 2−). Lo primero es siempre tratar la causa; en el paciente ventilado, subir la frecuencia hasta 35 o el volumen corriente hasta 8 mL/kg con pH objetivo de 7.15 o más (Jung).');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
