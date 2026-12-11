// topics/cardiopatias-congenitas-adulto/calculators.js - Las tres herramientas del tema.
// Fuente única: guía ACC/AHA/HRS/ISACHD/SCAI 2025 de cardiopatías congénitas del adulto
// (Gurvitz, Circulation 2026;153:e115-e251). Cada umbral se leyó en la página:
//   - clasificacionAp: tabla 4 (e129) y tabla 5 (e130). "Patients are classified according to the
//     'highest' relevant anatomic or physiological feature"; "patients with certain conditions-such as
//     Fontan circulation, a systemic right ventricle, or truncus arteriosus-can never be in
//     physiological stage A". Hipoxemia: "<=92%"; grave, "<=85%"; estadio C "86-92%". Las
//     implicaciones vienen de las recomendaciones de 3.2 (e134: cuidado posprocedimiento IC-D, IIB-D,
//     IIIA-D; anestesia IC-D, IIC-D, IIIA-D) y 3.8 (e144: plan y equipo cardioobstétrico IB-D, IIA-D,
//     IIIA-D). La tabla 2025 no asigna estadio a la NYHA II ni a la capacidad de ejercicio reducida
//     por sí solas: solo impiden el estadio A, y la calculadora lo dice en lugar de inventar uno.
//   - cierreCortocircuito: recomendaciones de 4.1.1 (CIA, e149), 4.1.2 (CIV, e153-e154) y 4.1.5
//     (conducto, e160-e161), con sus umbrales de RVP en unidades Wood: <=2, >2 a <5, 5 a 8, y >10 en
//     el conducto. "*Significant LV disease: any condition resulting in chronically elevated left atrial
//     pressure >=15 mm Hg."
//   - reemplazoPulmonarFallot: recomendaciones 9, 10, 13, 14 y 16 de 4.3.5 (e182) y figura 6.
//     "Pulmonary valve dysfunction defined as moderate PR (CMR-derived RF >25%) or RVSP >2/3 systemic
//     pressure due to RVOT obstruction" (la figura 6 y la sinopsis dicen "at least 25%": se usa 25 o
//     más). Criterios del asintomático: "RV end-systolic volume index >80 mL/m2, RV end-diastolic volume
//     >=2x LV end-diastolic volume, RV ejection fraction <=46%, LV ejection fraction <=50%, or
//     progressive decline in exercise capacity", al menos 2.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#2f5d7c';
const C_GRIS = '#5a6470';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const coma = n => String(n).replace('.', ',');
const num = x => (x === '' || x === null || x === undefined || isNaN(Number(x))) ? null : Number(x);

/* ---------- Clasificación anatómica y fisiológica (AP) ---------- */

const ROMANO = { 1: 'I', 2: 'II', 3: 'III' };
const ORDEN = { A: 1, B: 2, C: 3, D: 4 };

export function implicacionesAp(anat, estadio) {
  const e = ORDEN[estadio];
  const out = [];
  out.push('Antes de cualquier procedimiento no cardíaco, consultar a un cardiólogo de cardiopatías congénitas del adulto (para todos).');
  const postop = (anat === 1 && e >= 3) || (anat === 2 && e >= 2) || anat === 3;
  const anestesia = (anat === 1 && e >= 3) || (anat === 2 && e >= 3) || anat === 3;
  const embarazo = (anat === 1 && e >= 2) || anat >= 2;
  if (postop) out.push('Tras un procedimiento no cardíaco, el cuidado se lleva junto con el cardiólogo de cardiopatías congénitas (IC-D, IIB-D, IIIA-D).');
  if (anestesia) out.push('La anestesia de un procedimiento no cardíaco la da, o la consulta, un anestesiólogo con experiencia en cardiopatías congénitas (IC-D, IIC-D, IIIA-D).');
  if (embarazo) out.push('En el embarazo: plan individualizado documentado (vía del parto, monitorización, anestesia) y equipo cardioobstétrico con experiencia (IB-D, IIA-D, IIIA-D).');
  else out.push('En el embarazo no hace falta el equipo cardioobstétrico especializado por la clasificación (IA).');
  return out;
}

export function clasificacionAp(v) {
  const anat = Number(v.anatomia);
  if (![1, 2, 3].includes(anat)) return null;
  const sat = num(v.saturacion);
  const motivos = { B: [], C: [], D: [] };

  // Estadio D
  if (v.hospIc) motivos.D.push('Hospitalización por insuficiencia cardíaca en los últimos 12 meses');
  if (v.endocarditis) motivos.D.push('Endocarditis en el último año');
  if (v.eisenmenger) motivos.D.push('Síndrome de Eisenmenger');
  if (v.nyha === '3' || v.nyha === '4') motivos.D.push(`Clase funcional NYHA ${v.nyha === '3' ? 'III' : 'IV'}`);
  if (v.arritmia === 'refractaria') motivos.D.push('Arritmias recurrentes con repercusión hemodinámica o refractarias');
  if (sat !== null && sat <= 85) motivos.D.push(`Hipoxemia grave (saturación de ${coma(sat)}%, 85% o menos)`);
  if (v.hap === 'alta') motivos.D.push('Hipertensión arterial pulmonar de riesgo intermedio o alto');

  // Estadio C
  if (v.bnp) motivos.C.push('BNP o NT-proBNP de 2 veces el límite alto o más');
  if (v.cortocircuito === 'significativo') motivos.C.push('Cortocircuito con repercusión hemodinámica');
  if (sat !== null && sat > 85 && sat <= 92) motivos.C.push(`Hipoxemia crónica leve o moderada (saturación de ${coma(sat)}%, 86 a 92%)`);
  if (v.valvula === 'moderada') motivos.C.push('Disfunción valvular moderada o mayor');
  if (v.ventriculo === 'moderada') motivos.C.push('Disfunción ventricular moderada o grave');
  if (v.hap === 'baja') motivos.C.push('Hipertensión arterial pulmonar de riesgo bajo');
  if (v.arritmia === 'tratada') motivos.C.push('Taquiarritmia sostenida o de alta carga tratada en los últimos 12 meses');

  // Estadio B
  if (v.arritmia === 'estable') motivos.B.push('Arritmia sin tratamiento nuevo ni cambios en 12 meses');
  if (v.valvula === 'leve') motivos.B.push('Disfunción valvular nativa leve, o prótesis con función normal');
  if (v.ventriculo === 'leve') motivos.B.push('Disfunción ventricular leve');
  if (v.dilatacion) motivos.B.push('Dilatación ventricular leve');
  if (v.dispositivo) motivos.B.push('Marcapasos o DAI sin descargas del DAI en 12 meses');
  if (v.cortocircuito === 'pequeno') motivos.B.push('Cortocircuito pequeño o trivial');

  const estadio = motivos.D.length ? 'D' : motivos.C.length ? 'C' : motivos.B.length ? 'B' : 'A';
  const avisos = [];
  if (estadio === 'A') {
    const impide = [];
    if (v.sinA) impide.push('la anatomía marcada (Fontan, ventrículo derecho sistémico o tronco arterioso) nunca permite el estadio A');
    if (v.nyha === '2') impide.push('la clase NYHA II es un síntoma cardíaco');
    if (v.capacidad) impide.push('la capacidad de ejercicio objetiva está reducida');
    if (impide.length) {
      return {
        clase: null, color: C_AMBAR, titulo: 'No puede ser estadio A, y la tabla no le asigna otro',
        motivos: [], avisos: [
          'El estadio A exige no tener síntomas cardíacos, secuelas hemodinámicas o anatómicas, arritmias sostenidas, con capacidad de ejercicio y presión pulmonar normales. Aquí ' + impide.join('; ') + '.',
          'La tabla 4 de 2025 no pone estos datos en el estadio B, C ni D. Revisa la secuela que explica la limitación (disfunción ventricular o valvular, arritmia, cortocircuito) y márcala.'
        ], implicaciones: []
      };
    }
  }
  const clase = ROMANO[anat] + estadio;
  const color = estadio === 'D' ? C_ROJO : estadio === 'C' ? C_AMBAR : estadio === 'B' ? C_AZUL : C_VERDE;
  return { clase, estadio, anat, color, titulo: `Clasificación AP: ${clase}`, motivos: motivos[estadio] || [], avisos, implicaciones: implicacionesAp(anat, estadio) };
}

/* ---------- Cierre de un cortocircuito ---------- */

function res(cor, titulo, color, motivos, avisos) {
  return { cor, titulo, color, motivos: motivos || [], avisos: avisos || [] };
}

export function cierreCortocircuito(v) {
  const rvp = num(v.rvp);
  if (rvp === null || rvp < 0) return null;
  const lesion = v.lesion;
  const avisos = [];
  const fueraDeRango = 'La guía no tiene recomendación de cierre con esta resistencia: lo decide un equipo de cardiopatías congénitas e hipertensión pulmonar.';

  if (v.eisenmenger) return res('3: Daño', 'No cerrar el defecto', C_ROJO, ['Fisiología de Eisenmenger: el cierre aumenta la morbilidad y la mortalidad.']);

  if (lesion === 'cia') {
    if (v.enfVi) return res(null, 'Las recomendaciones de cierre no aplican', C_AMBAR, ['Enfermedad significativa del ventrículo izquierdo (presión auricular izquierda crónica de 15 mm Hg o más): el defecto descomprime la aurícula izquierda y cerrarlo puede empeorar los síntomas.'], ['Puede valorarse un cierre fenestrado con un equipo experto.']);
    const motivos = [];
    let cor = null;
    if (v.embolia) {
      if (rvp <= 2) { cor = '1'; motivos.push('Embolia paradójica demostrada o muy sospechada: cerrar para evitar que se repita, sea cual sea el tamaño del defecto.'); }
      else avisos.push('Hay embolia paradójica, pero también hipertensión pulmonar: la indicación la decide un equipo experto.');
    }
    if (v.significativo) {
      if (rvp <= 2) { cor = '1'; motivos.push('Qp:Qs de 1,5 o más con dilatación del ventrículo derecho y RVP de 2 UW o menos: cerrar mejora la clase funcional y la evolución.'); }
      else if (rvp < 5) { cor = cor || '2a'; motivos.push('RVP de más de 2 y menos de 5 UW: el cierre es razonable para mejorar la clase funcional.'); }
      else if (rvp <= 8) {
        if (v.bajaConTx) { cor = cor || '2a'; motivos.push('RVP de 5 a 8 UW que baja a menos de 5 con tratamiento de la hipertensión pulmonar: el cierre puede ser beneficioso («tratar y reparar»).'); }
        else { cor = cor || '2b'; motivos.push('RVP de 5 a 8 UW pese al tratamiento: la utilidad del cierre fenestrado es incierta.'); }
      } else avisos.push(fueraDeRango);
      if (rvp > 2 && rvp <= 8) avisos.push('Con hipertensión pulmonar e indicación de cierre, puede considerarse la reparación fenestrada (2b).');
    }
    if (!cor && !avisos.length) return res(null, 'No cumple ninguna indicación de cierre de la guía', C_VERDE, ['Sin cortocircuito significativo (Qp:Qs de 1,5 o más con dilatación del ventrículo derecho) ni embolia paradójica.']);
    if (!cor) return res(null, 'Sin recomendación de cierre', C_AMBAR, motivos, avisos);
    if (cor === '1' && !v.embolia) avisos.push('En la CIA ostium secundum aislada suele preferirse el cierre percutáneo, con menos estancia y recuperación (1).');
    return res(cor, `Cierre de la CIA: clase ${cor}`, cor === '1' ? C_VERDE : C_AZUL, motivos, avisos);
  }

  if (lesion === 'civ') {
    const motivos = [];
    let cor = null;
    const sube = c => { if (!cor || ['1', '2a', '2b'].indexOf(c) < ['1', '2a', '2b'].indexOf(cor)) cor = c; };
    if (v.significativo) {
      if (rvp <= 2) { sube('1'); motivos.push('Qp:Qs de 1,5 o más con dilatación significativa o progresiva del ventrículo izquierdo y RVP de 2 UW o menos: cerrar para preservar la función ventricular.'); }
      else if (rvp < 5) { sube('2a'); motivos.push('RVP de más de 2 y menos de 5 UW: el cierre es razonable para evitar la progresión de la hipertensión pulmonar y la sobrecarga del ventrículo izquierdo.'); }
      else if (rvp <= 8 && !v.hipoxemia && v.bajaConTx) { sube('2b'); motivos.push('RVP de 5 a 8 UW, sin hipoxemia, que baja a menos de 5 con tratamiento: la utilidad del cierre es incierta.'); }
      else avisos.push(fueraDeRango);
    }
    if (v.insufAo) { sube('2a'); motivos.push('CIV de salida o perimembranosa con insuficiencia aórtica progresiva moderada o mayor: cerrar para preservar la válvula aórtica.'); }
    if (v.endocarditis) { sube('2b'); motivos.push('Endocarditis reciente sobre la CIV: el cierre puede ser razonable para evitar que se repita.'); }
    if (!v.significativo && !v.insufAo && !v.endocarditis) return res('3: Sin beneficio', 'No cerrar', C_VERDE, ['Qp:Qs de menos de 1,5 y ninguna otra indicación: el cierre solo añade riesgo perioperatorio. Prevenir la endocarditis no es indicación de cierre sin una endocarditis previa.']);
    if (!cor) return res(null, 'Sin recomendación de cierre', C_AMBAR, motivos, avisos);
    return res(cor, `Cierre de la CIV: clase ${cor}`, cor === '1' ? C_VERDE : C_AZUL, motivos, avisos);
  }

  if (lesion === 'conducto') {
    if (rvp > 10) return res('3: Daño', 'No cerrar el conducto', C_ROJO, ['RVP de más de 10 UW: cerrar añade morbilidad y mortalidad.']);
    if (!v.significativo) {
      if (!v.endarteritis) return res('3: Sin beneficio', 'No cerrar', C_VERDE, ['Sin dilatación de la aurícula ni del ventrículo izquierdos y sin endarteritis previa: el cierre no aporta beneficio.']);
      return res(null, 'Sin recomendación específica', C_AMBAR, ['Endarteritis previa sin dilatación de cavidades izquierdas: la guía no da una recomendación concreta; lo decide el equipo experto.']);
    }
    if (rvp <= 2) return res('1', 'Cierre del conducto: clase 1', C_VERDE, ['Dilatación de cavidades izquierdas atribuible al conducto, cortocircuito neto izquierda-derecha y RVP de 2 UW o menos: cerrar mejora la evolución.']);
    if (rvp < 5) return res('2a', 'Cierre del conducto: clase 2a', C_AZUL, ['RVP de más de 2 y menos de 5 UW: el cierre es razonable.']);
    if (rvp <= 8 && v.bajaConTx) return res('2b', 'Cierre del conducto: clase 2b', C_AZUL, ['RVP de 5 a 8 UW que baja a menos de 5 con tratamiento de la hipertensión pulmonar: puede considerarse el cierre.']);
    return res(null, 'Sin recomendación de cierre', C_AMBAR, [], [fueraDeRango]);
  }
  return null;
}

/* ---------- Reemplazo valvular pulmonar en el Fallot reparado ---------- */

export function reemplazoPulmonarFallot(v) {
  if (!v.disfuncion) return null;
  if (v.disfuncion === 'no') {
    return { cor: null, color: C_VERDE, titulo: 'Sin disfunción valvular pulmonar moderada: no hay indicación de reemplazo', motivos: ['La guía define la disfunción como insuficiencia pulmonar moderada (fracción regurgitante de 25% o más en la RM) o presión sistólica del ventrículo derecho de más de 2/3 de la sistémica por obstrucción del tracto de salida.'], criterios: [] };
  }
  const criterios = [];
  const vtsi = num(v.vtsvdi), rel = num(v.relacion), fevd = num(v.fevd), fevi = num(v.fevi);
  if (vtsi !== null && vtsi > 80) criterios.push(`Volumen telesistólico indexado del VD de ${coma(vtsi)} ml/m², más de 80`);
  if (rel !== null && rel >= 2) criterios.push(`Volumen telediastólico del VD ${coma(rel)} veces el del VI (2 o más)`);
  if (fevd !== null && fevd <= 46) criterios.push(`FEVD de ${coma(fevd)}%, 46% o menos`);
  if (fevi !== null && fevi <= 50) criterios.push(`FEVI de ${coma(fevi)}%, 50% o menos`);
  if (v.ejercicio) criterios.push('Caída progresiva de la capacidad de ejercicio');

  const recs = [];
  if (v.sintomas) recs.push(['1', 'Síntomas con disfunción valvular pulmonar moderada o mayor: reemplazo para aliviarlos.']);
  if (!v.sintomas && criterios.length >= 2) recs.push(['2a', `Asintomático con ${criterios.length} de los 5 criterios (hacen falta 2): reemplazo razonable para bajar el riesgo de arritmia ventricular y muerte.`]);
  if (v.disfuncionProgresiva) recs.push(['2a', 'Disfunción sistólica ventricular progresiva: reemplazo razonable para preservar la función.']);
  if (v.itProgresiva) recs.push(['2b', 'Insuficiencia tricuspídea funcional progresiva, moderada o mayor, con dilatación del VD: puede ser razonable intervenir la válvula pulmonar.']);
  if (v.tv && v.disfuncion === 'ip') recs.push(['2b', 'Taquiarritmia ventricular que requiere tratamiento con insuficiencia pulmonar moderada o mayor: puede considerarse el reemplazo además de la intervención electrofisiológica.']);
  if (!recs.length) {
    return { cor: null, color: C_AMBAR, titulo: 'Disfunción valvular pulmonar sin indicación de reemplazo por ahora', motivos: [`Asintomático y con ${criterios.length} de los 5 criterios de remodelado o función (hacen falta 2). Seguimiento con RM.`], criterios };
  }
  const orden = ['1', '2a', '2b'];
  recs.sort((a, b) => orden.indexOf(a[0]) - orden.indexOf(b[0]));
  const cor = recs[0][0];
  return { cor, color: cor === '1' ? C_ROJO : C_AZUL, titulo: `Reemplazo valvular pulmonar (quirúrgico o percutáneo): clase ${cor}`, motivos: recs.map(r => `Clase ${r[0]}. ${r[1]}`), criterios };
}

export const calculators = [
  {
    key: 'clasificacionAp', title: 'Clasificación anatómica y fisiológica (AP)', accent: C_AZUL,
    subtitle: 'Complejidad anatómica I a III y estadio fisiológico A a D. ACC/AHA 2025, tablas 4 y 5',
    incompleteMsg: 'Elige la complejidad anatómica.',
    fields: [
      { name: 'anatomia', id: 'cc-ap-an', type: 'select', label: 'Complejidad anatómica (si hay varias lesiones, la más compleja)', options: [
        { value: '', label: 'Elige' },
        { value: '1', label: 'I, simple: CIA ostium secundum, conducto arterioso, CIV, estenosis pulmonar' },
        { value: '2', label: 'II, moderada: coartación, Fallot, Ebstein, canal AV, válvula aórtica congénita, seno venoso, switch arterial, otras' },
        { value: '3', label: 'III, compleja: Fontan, ventrículo único, switch auricular, TGA congénitamente corregida, tronco, atresia pulmonar, cianótica no reparada' }] },
      { name: 'sinA', id: 'cc-ap-sa', type: 'checkbox', label: 'Circulación de Fontan, ventrículo derecho sistémico o tronco arterioso (nunca estadio A)' },
      { type: 'note', text: 'ESTADO FISIOLÓGICO (el estadio es el del rasgo más grave)' },
      { name: 'nyha', id: 'cc-ap-ny', type: 'select', label: 'Clase funcional NYHA', row: 'r1', options: [
        { value: '1', label: 'I' }, { value: '2', label: 'II' }, { value: '3', label: 'III' }, { value: '4', label: 'IV' }] },
      { name: 'saturacion', id: 'cc-ap-sp', type: 'number', label: 'Saturación basal en reposo (%)', row: 'r1', required: false },
      { name: 'arritmia', id: 'cc-ap-ar', type: 'select', label: 'Arritmias', options: [
        { value: 'no', label: 'Sin arritmias sostenidas' },
        { value: 'estable', label: 'Sin tratamiento nuevo ni cambios en 12 meses (B)' },
        { value: 'tratada', label: 'Sostenida o de alta carga tratada en 12 meses (C)' },
        { value: 'refractaria', label: 'Recurrentes con repercusión hemodinámica o refractarias (D)' }] },
      { name: 'valvula', id: 'cc-ap-va', type: 'select', label: 'Válvulas', row: 'r2', options: [
        { value: 'no', label: 'Normales' },
        { value: 'leve', label: 'Disfunción leve o prótesis normal (B)' },
        { value: 'moderada', label: 'Disfunción moderada o mayor (C)' }] },
      { name: 'ventriculo', id: 'cc-ap-ve', type: 'select', label: 'Función ventricular', row: 'r2', options: [
        { value: 'no', label: 'Normal' },
        { value: 'leve', label: 'Disfunción leve (B)' },
        { value: 'moderada', label: 'Moderada o grave (C)' }] },
      { name: 'cortocircuito', id: 'cc-ap-co', type: 'select', label: 'Cortocircuito', row: 'r3', options: [
        { value: 'no', label: 'Ninguno' },
        { value: 'pequeno', label: 'Pequeño o trivial (B)' },
        { value: 'significativo', label: 'Con repercusión: Qp:Qs 1,5 o más, o dilatación distal (C)' }] },
      { name: 'hap', id: 'cc-ap-hp', type: 'select', label: 'Hipertensión arterial pulmonar', row: 'r3', options: [
        { value: 'no', label: 'No' },
        { value: 'baja', label: 'Riesgo bajo (C)' },
        { value: 'alta', label: 'Riesgo intermedio o alto (D)' }] },
      { name: 'dilatacion', id: 'cc-ap-di', type: 'checkbox', label: 'Dilatación ventricular leve (B)' },
      { name: 'dispositivo', id: 'cc-ap-dp', type: 'checkbox', label: 'Marcapasos o DAI sin descargas del DAI en 12 meses (B)' },
      { name: 'bnp', id: 'cc-ap-bn', type: 'checkbox', label: 'BNP o NT-proBNP de 2 veces el límite alto o más (C)' },
      { name: 'hospIc', id: 'cc-ap-hi', type: 'checkbox', label: 'Hospitalización por insuficiencia cardíaca en 12 meses (D)' },
      { name: 'endocarditis', id: 'cc-ap-en', type: 'checkbox', label: 'Endocarditis en el último año (D)' },
      { name: 'eisenmenger', id: 'cc-ap-ei', type: 'checkbox', label: 'Síndrome de Eisenmenger (D)' },
      { name: 'capacidad', id: 'cc-ap-ca', type: 'checkbox', label: 'Capacidad de ejercicio objetiva reducida para su diagnóstico' }
    ],
    compute: v => clasificacionAp(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.motivos.length) html += '<br>' + lista(r.motivos);
      if (r.estadio === 'A') html += '<br>Sin síntomas, secuelas, arritmias ni hipertensión pulmonar, con ejercicio normal.';
      if (r.avisos.length) html += '<br>' + lista(r.avisos);
      if (r.implicaciones.length) html += '<br><br><strong>Qué cambia</strong><br>' + lista(r.implicaciones);
      return html + '<br><br>' + nota('Una clase AP más alta se asocia a más mortalidad a corto y largo plazo, peores resultados quirúrgicos y más complicaciones del embarazo. El estadio puede bajar tras una intervención y subir con una arritmia nueva.');
    },
    fragment: r => r.clase ? `Clasificación AP ${r.clase}` : r.titulo
  },
  {
    key: 'cierreCortocircuito', title: 'Cierre de una CIA, una CIV o un conducto arterioso', accent: C_AZUL,
    subtitle: 'Indicación según el cortocircuito y la resistencia vascular pulmonar. ACC/AHA 2025',
    incompleteMsg: 'Escribe la resistencia vascular pulmonar en unidades Wood (por cateterismo).',
    fields: [
      { name: 'lesion', id: 'cc-ci-le', type: 'select', label: 'Defecto no reparado', options: [
        { value: 'cia', label: 'Comunicación interauricular' },
        { value: 'civ', label: 'Comunicación interventricular' },
        { value: 'conducto', label: 'Conducto arterioso persistente' }] },
      { name: 'rvp', id: 'cc-ci-rv', type: 'number', label: 'Resistencia vascular pulmonar (UW)' },
      { name: 'significativo', id: 'cc-ci-si', type: 'checkbox', label: 'Cortocircuito significativo: Qp:Qs 1,5 o más con dilatación del VD (CIA), del VI (CIV) o de cavidades izquierdas (conducto)' },
      { name: 'eisenmenger', id: 'cc-ci-ei', type: 'checkbox', label: 'Fisiología de Eisenmenger (inversión del cortocircuito)' },
      { name: 'bajaConTx', id: 'cc-ci-bt', type: 'checkbox', label: 'Con tratamiento de la hipertensión pulmonar la RVP baja a menos de 5 UW' },
      { type: 'note', text: 'SOLO CIA' },
      { name: 'embolia', id: 'cc-ci-em', type: 'checkbox', label: 'Embolia paradójica demostrada o muy sospechada' },
      { name: 'enfVi', id: 'cc-ci-vi', type: 'checkbox', label: 'Enfermedad significativa del VI (presión auricular izquierda crónica de 15 mm Hg o más)' },
      { type: 'note', text: 'SOLO CIV' },
      { name: 'insufAo', id: 'cc-ci-ao', type: 'checkbox', label: 'CIV de salida o perimembranosa con insuficiencia aórtica progresiva moderada o mayor' },
      { name: 'endocarditis', id: 'cc-ci-ie', type: 'checkbox', label: 'Endocarditis reciente sobre la CIV' },
      { name: 'hipoxemia', id: 'cc-ci-hx', type: 'checkbox', label: 'Hipoxemia' },
      { type: 'note', text: 'SOLO CONDUCTO' },
      { name: 'endarteritis', id: 'cc-ci-ea', type: 'checkbox', label: 'Endarteritis previa' }
    ],
    compute: v => cierreCortocircuito(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.motivos.length) html += '<br>' + lista(r.motivos);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Antes de decidir, a todo defecto no reparado se le busca hipertensión arterial pulmonar (presión media de más de 20 mm Hg, RVP de más de 2 UW y enclavamiento de 15 mm Hg o menos). Con hipertensión pulmonar, la decisión es de un equipo de cardiopatías congénitas e hipertensión pulmonar.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'reemplazoPulmonarFallot', title: 'Reemplazo valvular pulmonar en el Fallot reparado', accent: C_ROJO,
    subtitle: 'Indicaciones de la ACC/AHA 2025 (figura 6)',
    incompleteMsg: 'Elige si hay disfunción valvular pulmonar moderada o mayor.',
    fields: [
      { name: 'disfuncion', id: 'cc-fa-di', type: 'select', label: 'Disfunción valvular pulmonar', options: [
        { value: '', label: 'Elige' },
        { value: 'no', label: 'Menos que moderada' },
        { value: 'ip', label: 'Insuficiencia moderada o mayor (fracción regurgitante 25% o más en RM)' },
        { value: 'obstruccion', label: 'Presión sistólica del VD de más de 2/3 de la sistémica por obstrucción' }] },
      { name: 'sintomas', id: 'cc-fa-si', type: 'checkbox', label: 'Síntomas atribuibles' },
      { type: 'note', text: 'CRITERIOS DEL ASINTOMÁTICO (hacen falta 2)' },
      { name: 'vtsvdi', id: 'cc-fa-vs', type: 'number', label: 'Volumen telesistólico indexado del VD (ml/m²)', row: 'r1', required: false },
      { name: 'relacion', id: 'cc-fa-re', type: 'number', label: 'Volumen telediastólico VD / VI', row: 'r1', required: false },
      { name: 'fevd', id: 'cc-fa-fd', type: 'number', label: 'FEVD (%)', row: 'r2', required: false },
      { name: 'fevi', id: 'cc-fa-fi', type: 'number', label: 'FEVI (%)', row: 'r2', required: false },
      { name: 'ejercicio', id: 'cc-fa-ej', type: 'checkbox', label: 'Caída progresiva de la capacidad de ejercicio' },
      { type: 'note', text: 'OTRAS INDICACIONES' },
      { name: 'disfuncionProgresiva', id: 'cc-fa-dp', type: 'checkbox', label: 'Disfunción sistólica ventricular progresiva' },
      { name: 'itProgresiva', id: 'cc-fa-it', type: 'checkbox', label: 'Insuficiencia tricuspídea funcional progresiva, moderada o mayor, con VD dilatado' },
      { name: 'tv', id: 'cc-fa-tv', type: 'checkbox', label: 'Taquiarritmia ventricular que requiere tratamiento' }
    ],
    compute: v => reemplazoPulmonarFallot(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.motivos.length) html += '<br>' + lista(r.motivos);
      if (r.criterios.length) html += '<br><br><strong>Criterios presentes</strong><br>' + lista(r.criterios);
      return html + '<br><br>' + nota('Los volúmenes y fracciones se miden en la RM cardíaca. El reemplazo puede ser quirúrgico o percutáneo.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
