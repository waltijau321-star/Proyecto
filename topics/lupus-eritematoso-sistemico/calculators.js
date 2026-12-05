// topics/lupus-eritematoso-sistemico/calculators.js - Las cinco herramientas del tema de LES.
// Fuentes (cada umbral se leyó en la tabla o la figura, varias de ellas solo como imagen):
//   - criteriosLes2019: figura 2 y Tablas 1 y 2 de Aringer 2019 (EULAR/ACR). La figura 2 se leyó en
//     PubMed Central: "SLE classification requires at least one clinical criterion and >=10 points";
//     "Within each domain, only the highest weighted criterion is counted toward the total score";
//     "Do not count a criterion if there is a more likely explanation than SLE".
//   - gravedadLesExtrarrenal: figura 1 de la EULAR 2024 (imagen). Leve: "constitutional symptoms; mild
//     arthritis; rash <=9% body surface area; platelet count (PLTs) 50-100 x 10^9/L; SLEDAI<=6";
//     moderado: "moderate-severe arthritis ('RA-like'); rash 9%-18% BSA; PLTs 20-50x10^9/L; serositis;
//     SLEDAI 7-12"; grave: "major organ threatening disease (cerebritis, myelitis, pneumonitis,
//     mesenteric vasculitis); thrombocytopenia with platelets<20x10^9/L; TTP-like disease or acute
//     haemophagocytic syndrome; rash>18% BSA SLEDAI>12". Los escalones se leyeron de las barras de la
//     figura: MTX, AZA y MMF son segunda linea en el leve y primera en el moderado; BEL y ANI van del
//     leve (segunda) al grave (primera); CNI, primera y segunda del moderado; MMF, segunda del moderado
//     y primera del grave; CYC, primera y segunda del grave; RTX, primera y segunda del grave. "For
//     patients with severe neuropsychiatric disease, anifrolumab and belimumab are not recommended."
//     El BILAG de la figura no se pide: el SLEDAI cumple la misma funcion y basta con uno.
//   - biopsiaRenalLes: figura 85 de la KDIGO 2021 (imagen): proteinuria anormal = tira ">=2+ (any level
//     of specific gravity), dipstick protein 1+ (low specific gravity), or spot PCR >500 mg/g", "with or
//     without" sedimento con "dysmorphic red blood cells (>=5%), red blood cell casts or white blood cell
//     casts"; "Quantify proteinuria" -> "Is 24-hour proteinuria >=500 mg/d?" -> "Consider kidney biopsy".
//   - respuestaNefritisLupica: figura 95 de la KDIGO 2021 (completa: "<0.5 g/g", funcion renal
//     "+-10%-15% of baseline", "within 6-12 mo"; parcial: "by at least 50% and to <3 g/g") y
//     recomendacion 9 de la EULAR 2024 ("reduction in proteinuria >=25% and 50% at 3 and 6 months,
//     respectively, and below 500-700 mg/day at 12 months, all with GFR within 10% from baseline").
//   - dosisHidroxicloroquina: recomendacion 1 de la EULAR 2024 y recomendacion 10.2.1.1 de la KDIGO 2021
//     (con filtrado de menos de 30, "reduced by >=25%"; fondo de ojo "baseline ... and then annual eye
//     testing, especially after 5 years"; G6PD "preferred in men, especially those of African, Asian, or
//     Middle Eastern origin"). La EULAR solo pone el techo de 400 mg/dia a la dosis inicial alta; con mas
//     de 80 kg, 5 mg/kg lo supera y la calculadora lo dice sin inventar un techo.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_LES = '#8a3b5c';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const coma = n => String(n).replace('.', ',');
const num = x => (x === '' || x === null || x === undefined || isNaN(Number(x))) ? null : Number(x);
const r1 = n => coma(Math.round(n * 10) / 10);

/* ---------- Criterios de clasificación EULAR/ACR 2019 ---------- */

export const DOMINIOS_LES = [
  { id: 'constitucional', nombre: 'Constitucional', clinico: true, items: [
    { k: 'fiebre', n: 'Fiebre de más de 38,3 °C', p: 2 }] },
  { id: 'hematologico', nombre: 'Hematológico', clinico: true, items: [
    { k: 'leucopenia', n: 'Leucopenia de menos de 4000/mm³', p: 3 },
    { k: 'trombocitopenia', n: 'Trombocitopenia de menos de 100 000/mm³', p: 4 },
    { k: 'hemolisis', n: 'Hemólisis autoinmune', p: 4 }] },
  { id: 'neuropsiquiatrico', nombre: 'Neuropsiquiátrico', clinico: true, items: [
    { k: 'delirium', n: 'Delirium', p: 2 },
    { k: 'psicosis', n: 'Psicosis', p: 3 },
    { k: 'convulsion', n: 'Convulsión', p: 5 }] },
  { id: 'mucocutaneo', nombre: 'Mucocutáneo', clinico: true, items: [
    { k: 'alopecia', n: 'Alopecia sin cicatriz', p: 2 },
    { k: 'ulceras', n: 'Úlceras orales', p: 2 },
    { k: 'subagudo', n: 'Lupus cutáneo subagudo o discoide', p: 4 },
    { k: 'agudo', n: 'Lupus cutáneo agudo', p: 6 }] },
  { id: 'seroso', nombre: 'Seroso', clinico: true, items: [
    { k: 'derrame', n: 'Derrame pleural o pericárdico', p: 5 },
    { k: 'pericarditis', n: 'Pericarditis aguda', p: 6 }] },
  { id: 'musculoesqueletico', nombre: 'Musculoesquelético', clinico: true, items: [
    { k: 'articular', n: 'Afectación articular', p: 6 }] },
  { id: 'renal', nombre: 'Renal', clinico: true, items: [
    { k: 'proteinuria', n: 'Proteinuria de más de 0,5 g/24 h', p: 4 },
    { k: 'claseIIV', n: 'Nefritis lúpica clase II o V', p: 8 },
    { k: 'claseIIIIV', n: 'Nefritis lúpica clase III o IV', p: 10 }] },
  { id: 'antifosfolipidos', nombre: 'Antifosfolípidos', clinico: false, items: [
    { k: 'aaf', n: 'Anticardiolipina, anti-β2-glicoproteína I o anticoagulante lúpico', p: 2 }] },
  { id: 'complemento', nombre: 'Complemento', clinico: false, items: [
    { k: 'c3oc4', n: 'C3 o C4 bajo', p: 3 },
    { k: 'c3yc4', n: 'C3 y C4 bajos', p: 4 }] },
  { id: 'especificos', nombre: 'Anticuerpos específicos', clinico: false, items: [
    { k: 'especificos', n: 'Anti-dsDNA o anti-Sm', p: 6 }] }
];

export function criteriosLes2019(v) {
  const detalle = [];
  let total = 0;
  let clinicos = 0;
  DOMINIOS_LES.forEach(d => {
    const marcados = d.items.filter(it => v[it.k]);
    if (!marcados.length) return;
    const mejor = marcados.reduce((a, b) => (b.p > a.p ? b : a));
    total += mejor.p;
    if (d.clinico) clinicos++;
    detalle.push({ dominio: d.nombre, item: mejor.n, p: mejor.p, descartados: marcados.length - 1 });
  });

  const avisos = [];
  if (v.ana !== 'si') {
    return {
      titulo: 'No se clasifica como LES', color: C_AMBAR, total, clinicos, detalle, entrada: false,
      avisos: ['Sin ANA de 1:80 o más alguna vez no se aplican los criterios aditivos.',
        'Con ANA negativos repetidos el LES es improbable, aunque existe un subgrupo seronegativo que estos criterios no clasifican.']
    };
  }
  let titulo, color;
  if (total >= 10 && clinicos >= 1) { titulo = 'Se clasifica como LES'; color = C_LES; }
  else if (total >= 10) {
    titulo = 'No se clasifica: falta un criterio clínico'; color = C_AMBAR;
    avisos.push('Suma 10 puntos o más solo con criterios inmunológicos; la clasificación exige además al menos uno clínico.');
  } else {
    titulo = 'No llega a 10 puntos'; color = C_AZUL;
    avisos.push('Puede tratarse de un LES temprano: los criterios pueden cumplirse más adelante, porque no tienen que coincidir en el tiempo.');
  }
  if (v.claseIIIIV) avisos.push('Con ANA positivos, la nefritis clase III o IV basta por sí sola (10 puntos).');
  return { titulo, color, total, clinicos, detalle, entrada: true, avisos };
}

/* ---------- Gravedad del LES extrarrenal (figura 1 de la EULAR) ---------- */

const NIVELES = ['', 'leve', 'moderado', 'grave'];

export function gravedadLesExtrarrenal(v) {
  const plaq = num(v.plaquetas);
  const exantema = num(v.exantema);
  const sledai = num(v.sledai);
  const motivos = { 1: [], 2: [], 3: [] };

  if (v.constitucionales) motivos[1].push('síntomas constitucionales');
  if (v.artritis === 'leve') motivos[1].push('artritis leve');
  if (v.artritis === 'moderada') motivos[2].push('artritis moderada a grave');
  if (v.serositis) motivos[2].push('serositis');
  if (v.organoMayor) motivos[3].push('afectación de órgano mayor');
  if (v.npGrave) motivos[3].push('afectación neuropsiquiátrica grave');
  if (v.pttHemofago) motivos[3].push('cuadro tipo púrpura trombótica o síndrome hemofagocítico');
  if (exantema !== null && exantema > 0) {
    if (exantema <= 9) motivos[1].push(`exantema del ${r1(exantema)}% de la superficie`);
    else if (exantema <= 18) motivos[2].push(`exantema del ${r1(exantema)}% de la superficie`);
    else motivos[3].push(`exantema del ${r1(exantema)}% de la superficie`);
  }
  if (plaq !== null) {
    if (plaq < 20) motivos[3].push(`plaquetas de ${r1(plaq)} × 10⁹/L`);
    else if (plaq < 50) motivos[2].push(`plaquetas de ${r1(plaq)} × 10⁹/L`);
    else if (plaq <= 100) motivos[1].push(`plaquetas de ${r1(plaq)} × 10⁹/L`);
  }
  if (sledai !== null && sledai > 0) {
    if (sledai <= 6) motivos[1].push(`SLEDAI de ${sledai}`);
    else if (sledai <= 12) motivos[2].push(`SLEDAI de ${sledai}`);
    else motivos[3].push(`SLEDAI de ${sledai}`);
  }

  const nivel = motivos[3].length ? 3 : motivos[2].length ? 2 : motivos[1].length ? 1 : 0;
  if (!nivel && !v.nefritis) return null;

  const pasos = ['Hidroxicloroquina en todos, salvo contraindicación.',
    'Glucocorticoide oral o IV solo si hace falta, en tandas cortas para controlar la actividad, bajado a 5 mg/día o menos lo antes posible y retirado si se puede.'];
  const avisos = [];
  let primera = [], segunda = [];
  if (nivel === 1) {
    primera = ['hidroxicloroquina, con glucocorticoide breve si hace falta'];
    segunda = ['metotrexato, azatioprina o micofenolato', 'belimumab o anifrolumab'];
  } else if (nivel === 2) {
    primera = ['metotrexato, azatioprina o micofenolato', 'belimumab o anifrolumab', 'inhibidor de la calcineurina'];
    segunda = ['micofenolato', 'belimumab o anifrolumab', 'inhibidor de la calcineurina'];
  } else if (nivel === 3) {
    // La nota de la figura 1: BEL y ANI en primera línea del grave solo sin órgano mayor afectado, con
    // enfermedad extensa de piel, articulaciones y similares; nunca en el neuropsiquiátrico grave.
    const soloExtenso = !v.organoMayor && !v.pttHemofago && !v.npGrave && !(plaq !== null && plaq < 20);
    primera = soloExtenso ? ['micofenolato', 'belimumab o anifrolumab', 'ciclofosfamida IV', 'rituximab']
      : ['micofenolato', 'ciclofosfamida IV', 'rituximab'];
    segunda = ['ciclofosfamida IV', 'rituximab'];
    if (v.npGrave) avisos.push('Neuropsiquiátrico grave: el belimumab y el anifrolumab no se recomiendan.');
    else if (soloExtenso) avisos.push('El belimumab y el anifrolumab entran en la primera línea del LES grave porque no hay órgano mayor afectado y lo extenso es la piel, las articulaciones u otro territorio así; el anifrolumab añadido se refiere sobre todo a la piel grave.');
    else avisos.push('El belimumab y el anifrolumab solo son primera línea en el LES grave sin órgano mayor afectado, cuando lo extenso es la piel, las articulaciones u otro territorio así.');
  }
  if (nivel >= 2) pasos.push('En la enfermedad moderada a grave pueden darse pulsos de metilprednisolona IV (125 a 1000 mg/día, de 1 a 3 días).');
  if (v.nefritis) avisos.push('Hay nefritis activa: se trata con la pauta de la nefritis (ver su ficha y las calculadoras de biopsia y de respuesta), no con este escalón.');
  if (plaq !== null && plaq < 30) avisos.push('Trombocitopenia de menos de 20 a 30 × 10⁹/L: la EULAR le da una pauta propia (glucocorticoide, con IgIV si hace falta, y rituximab o ciclofosfamida); ver la ficha de citopenias.');
  if (v.aaf) avisos.push('Antifosfolípidos o SAF: aspirina a dosis baja con perfil de alto riesgo, o antivitamina K tras una trombosis.');

  return {
    nivel, titulo: nivel ? `LES extrarrenal ${NIVELES[nivel]}` : 'Sin datos de actividad extrarrenal',
    color: nivel === 3 ? C_ROJO : nivel === 2 ? C_AMBAR : C_VERDE,
    motivos: nivel ? motivos[nivel] : [], pasos, primera, segunda, avisos
  };
}

/* ---------- ¿Biopsia renal? (figura 85 de la KDIGO) ---------- */

export function biopsiaRenalLes(v) {
  const cociente = num(v.cociente);
  const prot24 = num(v.prot24);
  const razonesOrina = [];
  if (v.tira === 'dos') razonesOrina.push('tira con proteínas de 2+ o más');
  if (v.tira === 'uno' && v.densidadBaja) razonesOrina.push('tira con 1+ y densidad baja');
  if (cociente !== null && cociente > 500) razonesOrina.push(`cociente proteína/creatinina de ${cociente} mg/g`);
  if (v.sedimento) razonesOrina.push('sedimento activo');

  const pasos = [];
  let biopsia = false;
  let pendiente = false;

  if (razonesOrina.length) {
    if (prot24 === null) {
      pasos.push('Orina anormal (' + razonesOrina.join(', ') + '): cuantificar la proteinuria en orina de 24 h.');
      pendiente = true;
    } else if (prot24 >= 500) {
      pasos.push(`Proteinuria de ${prot24} mg/día, 500 o más: considerar biopsia renal.`);
      biopsia = true;
    } else {
      pasos.push(`Proteinuria de ${prot24} mg/día, menos de 500: repetir las pruebas y seguir la evolución.`);
    }
  }
  if (v.filtrado) {
    if (v.filtradoConfirmado) { pasos.push('Filtrado bajo o que cae sin otra causa, confirmado al repetir: considerar biopsia renal.'); biopsia = true; }
    else { pasos.push('Filtrado bajo o que cae sin otra causa: repetir las pruebas.'); pendiente = true; }
  }
  if (!razonesOrina.length && !v.filtrado) {
    pasos.push('Sin proteinuria ni sedimento anormales según la KDIGO, y sin caída del filtrado: no hace falta más estudio ahora. Repetir el panel (creatinina, tira y sedimento, cociente, anti-dsDNA y complemento) ante cada sospecha de brote.');
  }

  const titulo = biopsia ? 'Considerar biopsia renal' : pendiente ? 'Falta un paso antes de decidir' : 'Sin indicación de biopsia por ahora';
  const color = biopsia ? C_ROJO : pendiente ? C_AMBAR : C_VERDE;
  return { titulo, color, pasos, biopsia };
}

/* ---------- Respuesta al tratamiento de la nefritis ---------- */

export function respuestaNefritisLupica(v) {
  const basal = num(v.protBasal);
  const actual = num(v.protActual);
  const meses = num(v.meses);
  if (basal === null || actual === null || meses === null || basal <= 0 || actual < 0 || meses < 0) return null;
  const fgB = num(v.fgBasal);
  const fgA = num(v.fgActual);
  const reduccion = (basal - actual) / basal * 100;
  const cambioFg = (fgB !== null && fgA !== null && fgB > 0) ? (fgA - fgB) / fgB * 100 : null;

  const estableKdigo = cambioFg === null ? null : cambioFg >= -15;
  const estableEular = cambioFg === null ? null : cambioFg >= -10;

  let kdigo;
  if (estableKdigo === false) kdigo = 'Sin respuesta: la función renal ha empeorado más de 15%';
  else if (actual < 0.5) kdigo = 'Respuesta completa' + (estableKdigo === null ? ', si la función renal está estable' : '');
  else if (reduccion >= 50 && actual < 3) kdigo = 'Respuesta parcial' + (estableKdigo === null ? ', si la función renal está estable' : '');
  else if (meses < 6) kdigo = 'Aún sin respuesta: la KDIGO la valora a los 6 a 12 meses';
  else if (meses < 12) kdigo = 'Aún sin respuesta: queda plazo hasta los 12 meses';
  else kdigo = 'Sin respuesta renal';

  let eular, cumple = null;
  const okFg = estableEular === null ? '' : estableEular ? ', con el filtrado dentro del 10% del basal' : ', pero el filtrado cayó más de 10%';
  if (meses < 3) eular = 'Primer objetivo EULAR a los 3 meses: proteinuria 25% menor.';
  else if (meses < 6) { cumple = reduccion >= 25 && estableEular !== false; eular = `Objetivo de los 3 meses (25% menos): ${reduccion >= 25 ? 'alcanzado' : 'no alcanzado'}, con un descenso de ${r1(reduccion)}%${okFg}.`; }
  else if (meses < 12) { cumple = reduccion >= 50 && estableEular !== false; eular = `Objetivo de los 6 meses (50% menos): ${reduccion >= 50 ? 'alcanzado' : 'no alcanzado'}, con un descenso de ${r1(reduccion)}%${okFg}.`; }
  else {
    const tramo = actual < 0.5 ? 'alcanzado' : actual <= 0.7 ? 'en el límite (entre 0,5 y 0,7)' : 'no alcanzado';
    cumple = actual <= 0.7 && estableEular !== false;
    eular = `Objetivo de los 12 meses (menos de 0,5 a 0,7 g/día): ${tramo}, con ${r1(actual)} g${okFg}.`;
  }

  const pasos = [];
  const insatisfactoria = cumple === false || kdigo.startsWith('Sin respuesta');
  if (insatisfactoria) {
    pasos.push('Comprobar la adherencia.');
    pasos.push('Comprobar que la dosis es adecuada: niveles de micofenolato o registro de las infusiones de ciclofosfamida.');
    pasos.push('Nueva biopsia si se sospecha cronicidad u otro diagnóstico, como una microangiopatía trombótica.');
    pasos.push('Si la actividad persiste, cambiar a la otra primera línea: del micofenolato a una pauta con ciclofosfamida, o al revés.');
    pasos.push('Refractaria: micofenolato con un inhibidor de la calcineurina, rituximab u otro biológico, o ciclofosfamida prolongada.');
  }
  const color = kdigo.startsWith('Respuesta completa') ? C_VERDE : kdigo.startsWith('Respuesta parcial') ? C_AZUL : insatisfactoria ? C_ROJO : C_AMBAR;
  return { kdigo, eular, reduccion, cambioFg, pasos, color, insatisfactoria };
}

/* ---------- Dosis de hidroxicloroquina ---------- */

export function dosisHidroxicloroquina(v) {
  const peso = num(v.peso);
  if (peso === null || peso <= 0) return null;
  const fg = num(v.filtrado);
  const anos = num(v.anos);
  const diaria = 5 * peso;
  const semanal = 35 * peso;
  const reducir = fg !== null && fg < 30;
  const avisos = [];
  if (reducir) avisos.push(`Filtrado de menos de 30: reducir la dosis 25% o más (KDIGO), es decir, ${Math.round(diaria * 0.75)} mg/día o menos (${Math.round(semanal * 0.75)} mg/semana).`);
  if (diaria > 400) avisos.push('Con este peso, 5 mg/kg pasa de 400 mg/día. La EULAR solo fija ese techo para la dosis inicial alta; decidir la dosis con reumatología.');
  if (v.modGrave) avisos.push('Enfermedad moderada o grave: puede empezarse por encima de 5 mg/kg/día, sin pasar de 400 mg/día, y bajar al objetivo cuando mejore (EULAR).');
  if (v.g6pd) avisos.push('Varón de ascendencia africana, asiática o de Oriente Medio: se prefiere medir la G6PD antes de empezar, por el riesgo de hemólisis (KDIGO).');

  const riesgos = [];
  if (v.renal) riesgos.push('enfermedad renal');
  if (v.macula) riesgos.push('enfermedad macular o retiniana previa');
  if (v.tamoxifeno) riesgos.push('tamoxifeno');
  const ojo = ['Fondo de ojo basal y luego anual, sobre todo tras 5 años de uso (KDIGO).'];
  if (anos !== null && anos >= 5) ojo.push(`Lleva ${anos} años: el control anual no se salta.`);
  if (riesgos.length) ojo.push('Riesgo retiniano mayor (' + riesgos.join(', ') + '): seguimiento oftalmológico más estrecho (EULAR).');

  return { diaria, semanal, comprimidos: semanal / 200, avisos, ojo, color: reducir || riesgos.length ? C_AMBAR : C_VERDE };
}

/* ---------- Descriptores ---------- */

export const calculators = [
  {
    key: 'criteriosLes2019', title: 'Criterios de clasificación EULAR/ACR 2019', accent: C_LES,
    subtitle: 'ANA de entrada, 10 puntos y al menos un criterio clínico. Aringer 2019',
    fields: [
      { name: 'ana', id: 'le-cr-ana', type: 'select', label: 'ANA de 1:80 o más en HEp-2 (o prueba equivalente) alguna vez', options: [
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No, nunca' }] },
      { type: 'note', text: 'Marca solo lo que no explique mejor otra causa. Basta con que haya ocurrido una vez.' },
      { type: 'note', text: 'CONSTITUCIONAL Y HEMATOLÓGICO' },
      { name: 'fiebre', id: 'le-cr-fi', type: 'checkbox', label: 'Fiebre de más de 38,3 °C (2)' },
      { name: 'leucopenia', id: 'le-cr-le', type: 'checkbox', label: 'Leucopenia de menos de 4000/mm³ (3)' },
      { name: 'trombocitopenia', id: 'le-cr-tr', type: 'checkbox', label: 'Plaquetas de menos de 100 000/mm³ (4)' },
      { name: 'hemolisis', id: 'le-cr-he', type: 'checkbox', label: 'Hemólisis autoinmune con Coombs directo positivo (4)' },
      { type: 'note', text: 'NEUROPSIQUIÁTRICO' },
      { name: 'delirium', id: 'le-cr-de', type: 'checkbox', label: 'Delirium (2)' },
      { name: 'psicosis', id: 'le-cr-ps', type: 'checkbox', label: 'Psicosis (3)' },
      { name: 'convulsion', id: 'le-cr-co', type: 'checkbox', label: 'Convulsión generalizada o focal (5)' },
      { type: 'note', text: 'MUCOCUTÁNEO' },
      { name: 'alopecia', id: 'le-cr-al', type: 'checkbox', label: 'Alopecia sin cicatriz (2)' },
      { name: 'ulceras', id: 'le-cr-ul', type: 'checkbox', label: 'Úlceras orales (2)' },
      { name: 'subagudo', id: 'le-cr-sa', type: 'checkbox', label: 'Lupus cutáneo subagudo o discoide (4)' },
      { name: 'agudo', id: 'le-cr-ag', type: 'checkbox', label: 'Lupus cutáneo agudo: eritema malar o exantema maculopapular (6)' },
      { type: 'note', text: 'SEROSO Y MUSCULOESQUELÉTICO' },
      { name: 'derrame', id: 'le-cr-dr', type: 'checkbox', label: 'Derrame pleural o pericárdico por imagen (5)' },
      { name: 'pericarditis', id: 'le-cr-pe', type: 'checkbox', label: 'Pericarditis aguda, 2 de 4 datos (6)' },
      { name: 'articular', id: 'le-cr-ar', type: 'checkbox', label: 'Sinovitis de 2 o más articulaciones, o dolor en 2 o más con rigidez de 30 minutos (6)' },
      { type: 'note', text: 'RENAL' },
      { name: 'proteinuria', id: 'le-cr-pr', type: 'checkbox', label: 'Proteinuria de más de 0,5 g/24 h (4)' },
      { name: 'claseIIV', id: 'le-cr-c2', type: 'checkbox', label: 'Biopsia con nefritis clase II o V (8)' },
      { name: 'claseIIIIV', id: 'le-cr-c3', type: 'checkbox', label: 'Biopsia con nefritis clase III o IV (10)' },
      { type: 'note', text: 'INMUNOLÓGICOS' },
      { name: 'aaf', id: 'le-cr-af', type: 'checkbox', label: 'Anticardiolipina a título medio o alto, anti-β2-glicoproteína I o anticoagulante lúpico (2)' },
      { name: 'c3oc4', id: 'le-cr-c1', type: 'checkbox', label: 'C3 o C4 bajo (3)' },
      { name: 'c3yc4', id: 'le-cr-cb', type: 'checkbox', label: 'C3 y C4 bajos (4)' },
      { name: 'especificos', id: 'le-cr-es', type: 'checkbox', label: 'Anti-dsDNA (ensayo de especificidad de 90% o más) o anti-Sm (6)' }
    ],
    compute: v => criteriosLes2019(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.entrada) {
        html += `<br>Total: <strong>${r.total} puntos</strong>, con ${r.clinicos} dominio${r.clinicos === 1 ? '' : 's'} clínico${r.clinicos === 1 ? '' : 's'}.`;
        if (r.detalle.length) html += '<br>' + lista(r.detalle.map(d => `${d.dominio}: ${d.item} (${d.p})` + (d.descartados ? ` · ${d.descartados} más en el dominio, que no suman` : '')));
      }
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Son criterios de clasificación para estudios: sensibilidad de 96,1% y especificidad de 93,4% en la validación. El diagnóstico lo hace el médico, y no cumplirlos no es motivo para negar un tratamiento.');
    },
    fragment: r => r.entrada ? `${r.titulo} (${r.total} puntos)` : r.titulo
  },
  {
    key: 'gravedadLesExtrarrenal', title: 'Gravedad del LES extrarrenal y escalón de tratamiento', accent: C_LES,
    subtitle: 'Leve, moderado o grave, y las opciones de primera y segunda línea. Figura 1 de la EULAR 2024',
    incompleteMsg: 'Marca alguna manifestación o escribe las plaquetas, el exantema o el SLEDAI.',
    fields: [
      { name: 'plaquetas', id: 'le-gr-pl', type: 'number', label: 'Plaquetas (× 10⁹/L), si están bajas', row: 'r1', required: false },
      { name: 'exantema', id: 'le-gr-ex', type: 'number', label: 'Exantema (% de superficie corporal), si lo hay', row: 'r1', required: false },
      { name: 'sledai', id: 'le-gr-sl', type: 'number', label: 'SLEDAI, si se ha calculado', required: false },
      { name: 'artritis', id: 'le-gr-ar', type: 'select', label: 'Artritis', options: [
        { value: 'no', label: 'No' },
        { value: 'leve', label: 'Leve' },
        { value: 'moderada', label: 'Moderada a grave, como una artritis reumatoide' }] },
      { name: 'constitucionales', id: 'le-gr-co', type: 'checkbox', label: 'Síntomas constitucionales' },
      { name: 'serositis', id: 'le-gr-se', type: 'checkbox', label: 'Serositis' },
      { name: 'organoMayor', id: 'le-gr-om', type: 'checkbox', label: 'Cerebritis, mielitis, neumonitis o vasculitis mesentérica' },
      { name: 'pttHemofago', id: 'le-gr-pt', type: 'checkbox', label: 'Cuadro tipo púrpura trombótica o síndrome hemofagocítico agudo' },
      { name: 'npGrave', id: 'le-gr-np', type: 'checkbox', label: 'Afectación neuropsiquiátrica grave' },
      { type: 'note', text: 'CONTEXTO' },
      { name: 'nefritis', id: 'le-gr-ne', type: 'checkbox', label: 'Hay además nefritis activa' },
      { name: 'aaf', id: 'le-gr-af', type: 'checkbox', label: 'Antifosfolípidos positivos o SAF' }
    ],
    compute: v => gravedadLesExtrarrenal(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.motivos.length) html += '<br>' + nota('Por: ' + r.motivos.join(', ') + '.');
      html += '<br><br>' + lista(r.pasos);
      if (r.primera.length) html += '<br><br><strong>Primera línea</strong><br>' + lista(r.primera);
      if (r.segunda.length) html += '<br><strong>Segunda línea</strong><br>' + lista(r.segunda);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('El orden de las listas no indica preferencia, y no hace falta fracasar con un inmunosupresor convencional para usar un biológico. Objetivo: remisión (SLEDAI clínico 0) o baja actividad (SLEDAI de 4 o menos), con 5 mg/día o menos de prednisona.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'biopsiaRenalLes', title: '¿Hay que biopsiar el riñón?', accent: '#6b2e3f',
    subtitle: 'Del cribado de orina a la biopsia en el LES. Figura 85 de la KDIGO 2021',
    fields: [
      { name: 'tira', id: 'le-bi-ti', type: 'select', label: 'Proteínas en la tira de orina', options: [
        { value: 'neg', label: 'Negativa o indicios' },
        { value: 'uno', label: '1+' },
        { value: 'dos', label: '2+ o más' }] },
      { name: 'densidadBaja', id: 'le-bi-de', type: 'checkbox', label: 'Densidad urinaria baja' },
      { name: 'cociente', id: 'le-bi-pc', type: 'number', label: 'Cociente proteína/creatinina en orina aislada (mg/g), si lo hay', row: 'r1', required: false },
      { name: 'prot24', id: 'le-bi-24', type: 'number', label: 'Proteinuria de 24 h (mg/día), si ya se cuantificó', row: 'r1', required: false },
      { name: 'sedimento', id: 'le-bi-se', type: 'checkbox', label: 'Hematíes dismórficos de 5% o más, cilindros hemáticos o leucocitarios' },
      { type: 'note', text: 'FILTRADO' },
      { name: 'filtrado', id: 'le-bi-fg', type: 'checkbox', label: 'Filtrado más bajo de lo esperado, o que cae, sin otra causa que el LES' },
      { name: 'filtradoConfirmado', id: 'le-bi-fc', type: 'checkbox', label: 'Confirmado al repetir las pruebas' }
    ],
    compute: v => biopsiaRenalLes(v),
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.pasos)
        + '<br><br>' + nota('La proteinuria puede parecer poca en una nefritis grave activa: el umbral de 500 mg/día orienta, pero decide el conjunto clínico, de orina y de laboratorio, y su evolución. La biopsia la lee un nefropatólogo con experiencia, con la clase ISN/RPS y los índices de actividad y cronicidad.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'respuestaNefritisLupica', title: 'Respuesta al tratamiento de la nefritis', accent: '#6b2e3f',
    subtitle: 'Respuesta completa, parcial o ausente (KDIGO 2021) y objetivos a 3, 6 y 12 meses (EULAR 2024)',
    incompleteMsg: 'Escribe la proteinuria basal y la actual y los meses de tratamiento.',
    fields: [
      { name: 'protBasal', id: 'le-rn-pb', type: 'number', label: 'Proteinuria basal (g/día o g/g)', row: 'r1' },
      { name: 'protActual', id: 'le-rn-pa', type: 'number', label: 'Proteinuria actual (g/día o g/g)', row: 'r1' },
      { name: 'meses', id: 'le-rn-me', type: 'number', label: 'Meses desde el inicio del tratamiento' },
      { name: 'fgBasal', id: 'le-rn-fb', type: 'number', label: 'Filtrado basal (mL/min/1,73 m²), si lo hay', row: 'r2', required: false },
      { name: 'fgActual', id: 'le-rn-fa', type: 'number', label: 'Filtrado actual, si lo hay', row: 'r2', required: false }
    ],
    compute: v => respuestaNefritisLupica(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.kdigo}</strong>`;
      html += `<br>Descenso de la proteinuria: ${r1(r.reduccion)}%` + (r.cambioFg === null ? '. Sin filtrado no se puede valorar si la función renal está estable.' : `; cambio del filtrado: ${r1(r.cambioFg)}%.`);
      html += '<br><br><strong>EULAR</strong>: ' + r.eular;
      if (r.pasos.length) html += '<br><br><strong>Respuesta insatisfactoria (KDIGO)</strong><br>' + lista(r.pasos);
      return html + '<br><br>' + nota('KDIGO: completa, menos de 0,5 g/g con función renal estable (± 10 a 15%); parcial, descenso de 50% o más y a menos de 3 g/g; plazo de 6 a 12 meses, y la completa puede tardar más. Un brote tras la respuesta se trata con la misma pauta que la logró o con otra primera línea recomendada.');
    },
    fragment: r => r.kdigo
  },
  {
    key: 'dosisHidroxicloroquina', title: 'Dosis de hidroxicloroquina', accent: '#2f5d62',
    subtitle: 'Objetivo de 5 mg/kg de peso real al día, filtrado y cribado de la retina. EULAR 2024 y KDIGO 2021',
    incompleteMsg: 'Escribe el peso real.',
    fields: [
      { name: 'peso', id: 'le-hq-pe', type: 'number', label: 'Peso real (kg)', row: 'r1' },
      { name: 'filtrado', id: 'le-hq-fg', type: 'number', label: 'Filtrado (mL/min/1,73 m²), si lo hay', row: 'r1', required: false },
      { name: 'anos', id: 'le-hq-an', type: 'number', label: 'Años que lleva tomándola, si ya la toma', required: false },
      { name: 'modGrave', id: 'le-hq-mg', type: 'checkbox', label: 'Enfermedad moderada o grave al empezar' },
      { name: 'g6pd', id: 'le-hq-g6', type: 'checkbox', label: 'Varón de ascendencia africana, asiática o de Oriente Medio que aún no la toma' },
      { type: 'note', text: 'RIESGO DE RETINOPATÍA' },
      { name: 'renal', id: 'le-hq-re', type: 'checkbox', label: 'Enfermedad renal' },
      { name: 'macula', id: 'le-hq-ma', type: 'checkbox', label: 'Enfermedad macular o retiniana previa' },
      { name: 'tamoxifeno', id: 'le-hq-ta', type: 'checkbox', label: 'Toma tamoxifeno' }
    ],
    compute: v => dosisHidroxicloroquina(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">Objetivo: ${Math.round(r.diaria)} mg/día</strong>`;
      html += `<br>${Math.round(r.semanal)} mg a la semana: unos ${coma(Math.round(r.comprimidos * 2) / 2)} comprimidos de 200 mg, repartidos en los 7 días.`;
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      html += '<br><br><strong>Retina</strong><br>' + lista(r.ojo);
      return html + '<br><br>' + nota('La EULAR 2024 fija el objetivo en 5 mg/kg de peso real al día, individualizado según el riesgo de brote y de toxicidad retiniana: en un estudio observacional, con 5 mg/kg/día o menos el riesgo de cualquier brote casi se duplicó. La KDIGO 2021 daba otra pauta (6,5 mg/kg de peso ideal o 400 mg/día al inicio y 4 a 5 mg/kg/día en el mantenimiento). La hidroxicloroquina no se suspende salvo efectos adversos inaceptables.');
    },
    fragment: r => `Hidroxicloroquina ${Math.round(r.diaria)} mg/día`
  }
];

export default { calculators };
