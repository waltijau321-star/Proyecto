// topics/micosis-endemicas-oportunistas/calculators.js - Neumonía coccidioidal primaria, tratamiento de la
// histoplasmosis según su forma, y cuándo suspender la profilaxis o el mantenimiento de las dos micosis en el VIH.
// Fuentes (numeración de bibliografia[] en content.js):
//   [1] Galgiani 2016, guía de la IDSA de coccidioidomicosis.
//   - cocciPrimaria: recomendaciones 1 a 5 y el resumen de la evidencia de la pág. e122, que da los indicadores de
//     gravedad: "the presence of any 1 of the following: weight loss of >10%, intense night sweats persisting for
//     >3 weeks, infiltrates involving more than half of 1 lung or portions of both lungs, prominent or persistent hilar
//     adenopathy, anticoccidioidal CF antibody titers in excess of 1:16, inability to work, or symptoms that persist for
//     >2 months", y "An illness requiring hospitalization ... is sufficient evidence of severity to warrant treatment".
//     Punción lumbar: rec. 21. Trasplante: rec. 29, 30, 32 y 33. Biológicos: rec. 34. Embarazo: rec. 35 a 37. VIH:
//     rec. 46 a 48 de [1], con las pautas de [4]. La rec. 30 está en el apartado del trasplante; la guía no tiene una
//     recomendación propia para la neumonía muy grave del inmunocompetente, y la pantalla lo dice en vez de suplirla.
//   [2] Barros 2023, tabla 3 y texto; [3] guía de oportunistas del VIH, histoplasmosis.
//   - histoplasmosisTratamiento: la tabla 3 de [2] por forma, gravedad y huésped. En la diseminada leve a moderada del
//     inmunocompetente se usa el texto de [2] (al menos 1 año), no la tabla (6 a 12 semanas), como dice el encabezado
//     de content.js. La meningitis, las alternativas al itraconazol y las equinocandinas vienen de [3].
//   [3] y [4], guía de oportunistas del VIH, histoplasmosis y coccidioidomicosis.
//   - micosisVihSuspender: los recuadros de suspensión de los dos capítulos, literales.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';
const C_TIERRA = '#8a5a3a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const juntar = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const mayus = t => t.charAt(0).toUpperCase() + t.slice(1);

const ITRA = 'itraconazol 200 mg cada 8 horas 3 días y luego';
const ANFO_LIP = 'anfotericina B lipídica 3 a 5 mg/kg al día intravenosa';

/* ---------- Neumonía coccidioidal primaria ---------- */
const INDICADORES = [
  ['peso', 'pérdida de peso de más de 10%'],
  ['sudor', 'sudoración nocturna intensa más de 3 semanas'],
  ['infiltrado', 'infiltrados de más de la mitad de un pulmón o de partes de ambos'],
  ['hilio', 'adenopatía hiliar prominente o persistente'],
  ['fc', 'fijación del complemento por encima de 1:16'],
  ['trabajo', 'incapacidad para trabajar'],
  ['dosMeses', 'síntomas de más de 2 meses']
];
const DATOS_PL = [
  ['cefalea', 'cefalea inusual, progresiva o persistente'],
  ['mental', 'alteración mental'],
  ['vomitos', 'náuseas o vómitos inexplicados'],
  ['focal', 'un déficit neurológico focal nuevo']
];

export function cocciPrimaria(v) {
  const h = v.huesped;
  if (!h) return null;
  const grave = !!v.grave;
  const ind = INDICADORES.filter(([k]) => v[k]).map(([, t]) => t);
  const pl = DATOS_PL.filter(([k]) => v[k]).map(([, t]) => t);
  const detalle = [];
  let titulo, color, tratar = true;

  if (h === 'trasplante') {
    if (grave) {
      titulo = 'Tratar: anfotericina B hasta estabilizar';
      color = C_ROJO;
      detalle.push('Muy grave o rápidamente progresiva: anfotericina B hasta que se estabilice y después fluconazol (rec. 30, fuerte, baja).');
      detalle.push('Reducir la inmunosupresión hasta que la infección empiece a mejorar, sin arriesgar el rechazo ni la enfermedad injerto contra huésped (rec. 32, fuerte, muy baja).');
    } else {
      titulo = 'Tratar: fluconazol 400 mg al día';
      color = C_AMBAR;
      detalle.push('Trasplantado estable con enfermedad pulmonar: fluconazol 400 mg al día, o la dosis equivalente según la función renal (rec. 29, fuerte, baja).');
    }
    detalle.push('Después, supresión con un azol oral para evitar la recaída (rec. 33, fuerte, muy baja): indefinida o hasta retirar los antirrechazo.');
    detalle.push('Los azoles suben los niveles de tacrolimus, ciclosporina y sirolimus: medirlos al empezar y al suspender.');
  } else if (h === 'biologico') {
    titulo = grave ? 'Tratar: anfotericina B por la gravedad' : 'Tratar con un azol oral';
    color = grave ? C_ROJO : C_AMBAR;
    detalle.push(grave
      ? 'Un azol oral, salvo que la gravedad sea la que pediría anfotericina B intravenosa en cualquier paciente (rec. 34, fuerte, baja): aquí lo es. Anfotericina B hasta estabilizar y después un azol oral (rec. 30).'
      : 'Azol oral, como fluconazol 400 mg al día o más (rec. 34, fuerte, baja).');
  } else if (h === 'vihBajo') {
    color = grave ? C_ROJO : C_AMBAR;
    titulo = grave ? 'Tratar: anfotericina B y luego un triazol' : 'Tratar: fluconazol o itraconazol';
    detalle.push('Con VIH, coccidioidomicosis clínica y CD4 menor de 250 se trata siempre (rec. 46, fuerte, moderada).');
    detalle.push(grave
      ? 'Grave: ' + ANFO_LIP + ' (AIII) o desoxicolato 0,7 a 1 mg/kg al día (AII) hasta mejorar, y luego un triazol (BIII).'
      : 'Neumonía focal leve a moderada: fluconazol 400 mg al día (AII) o ' + ITRA + ' cada 12 horas (AII).');
    detalle.push('Seguir mientras el CD4 siga por debajo de 250 (rec. 47, fuerte, baja). La neumonía focal se suspende tras 3 a 6 meses con respuesta, CD4 de 250 o más y supresión viral (AII).');
    detalle.push('El antirretroviral no se retrasa en la neumonía (rec. 52); solo con CD4 menor de 100 y enfermedad diseminada o del sistema nervioso central la guía de oportunistas considera diferirlo 4 a 6 semanas (BIII).');
  } else if (h === 'emb1') {
    titulo = 'Primer trimestre: anfotericina B intravenosa';
    color = C_ROJO;
    detalle.push('La coccidioidomicosis sintomática en el embarazo obliga a considerar el antifúngico (rec. 35, fuerte, moderada).');
    detalle.push('Primer trimestre, sin meningitis: anfotericina B intravenosa (rec. 36, fuerte, moderada), desoxicolato 0,7 a 1 mg/kg al día o lipídica 3 a 5 mg/kg al día. Alternativas: no tratar con vigilancia estrecha, o un azol tras explicar el riesgo de teratogenia (las dos débiles, baja).');
    detalle.push('Evitar los azoles en el primer trimestre; el voriconazol y el posaconazol, en todo el embarazo (AIII).');
  } else if (h === 'emb23') {
    titulo = 'Segundo o tercer trimestre: fluconazol o itraconazol';
    color = C_AMBAR;
    detalle.push('La coccidioidomicosis sintomática en el embarazo obliga a considerar el antifúngico (rec. 35, fuerte, moderada).');
    detalle.push('Después del primer trimestre: un azol, como fluconazol o itraconazol (rec. 36, fuerte, baja).');
    detalle.push('Adquirida en el segundo o el tercer trimestre es más a menudo grave y diseminada.');
  } else {
    // Sin inmunodepresión ni embarazo, o VIH con CD4 de 250 o más (rec. 48: igual que sin VIH).
    const motivos = [];
    if (v.hosp) motivos.push('requiere hospitalización');
    if (grave) motivos.push('es muy grave o rápidamente progresiva');
    if (v.debilitante) motivos.push('es muy debilitante');
    if (v.diabetes) motivos.push('tiene diabetes');
    if (v.fragil) motivos.push('es frágil por edad o comorbilidad');
    if (ind.length) motivos.push((ind.length === 1 ? 'tiene un indicador de gravedad: ' : 'tiene ' + ind.length + ' indicadores de gravedad: ') + juntar(ind));
    if (motivos.length) {
      titulo = 'Tratar: fluconazol 400 mg al día o más';
      color = grave || v.hosp ? C_ROJO : C_AMBAR;
      detalle.push('Tratar porque ' + juntar(motivos) + ' (rec. 2 y 3; los indicadores de gravedad no están validados y basta uno).');
      detalle.push('Azol oral: fluconazol 400 mg al día o más en el adulto no embarazado (rec. 4, fuerte, baja), de 3 a 6 meses o más según la respuesta.');
      if (grave) detalle.push('La guía no tiene una recomendación propia para la neumonía muy grave fuera del trasplante; la rec. 30, escrita para el trasplantado, usa anfotericina B hasta estabilizar y después fluconazol.');
    } else if (v.ascendencia) {
      titulo = 'Observar, o tratar según algunos expertos';
      color = C_AZUL;
      tratar = false;
      detalle.push('Sin gravedad ni factores del huésped que obliguen. Algunos expertos tratan por la ascendencia africana o filipina (rec. 3); si se trata, fluconazol 400 mg al día o más.');
    } else {
      titulo = 'Observar sin antifúngico';
      color = C_VERDE;
      tratar = false;
      detalle.push('Síntomas leves o que ya mejoran: educación, observación estrecha y medidas de soporte como la rehabilitación física (rec. 1, fuerte, baja).');
      detalle.push('No hay pruebas de que el antifúngico acorte la enfermedad ni evite complicaciones en este grupo.');
    }
    if (h === 'vihAlto') detalle.push('VIH con CD4 de 250 o más: se maneja como sin VIH, incluida la suspensión cuando corresponde (rec. 48, fuerte, moderada).');
    detalle.push('Para todos: seguimiento regular, educación y reacondicionamiento físico (rec. 5); no se contagia de persona a persona.');
  }

  if (pl.length) {
    detalle.unshift('Punción lumbar antes de seguir, por ' + juntar(pl) + ' (rec. 21, fuerte, moderada): una meningitis cambia la dosis y la duración.' +
      (h === 'emb1' ? ' Si hay meningitis en el primer trimestre: anfotericina B intratecal (rec. 37).' : ''));
  }
  return { titulo, color, detalle, tratar, nIndicadores: ind.length, puncion: pl.length > 0 };
}

/* ---------- Histoplasmosis: forma y tratamiento ---------- */
export function histoplasmosisTratamiento(v) {
  const f = v.forma;
  if (!f) return null;
  const grave = v.gravedad === 'grave';
  const inmuno = !!v.inmuno;
  const detalle = [];
  let titulo, color, antifungico = true;
  const INDUCCION = 'anfotericina B lipídica 3 a 5 mg/kg al día intravenosa 1 a 2 semanas';
  const ITRA_12 = ITRA + ' cada 12 horas';

  if (f === 'aguda' || f === 'adenitis') {
    const prefijo = f === 'adenitis' ? 'Adenitis mediastínica, se trata como la pulmonar aguda: ' : '';
    if (grave) {
      titulo = 'Anfotericina B lipídica y luego itraconazol';
      color = C_ROJO;
      detalle.push(mayus(prefijo + INDUCCION) + ', después ' + ITRA_12 + (inmuno ? ', al menos 12 meses y hasta que el antígeno sea negativo o menor de 2 ng/mL.' : ', hasta 12 semanas en total.'));
      detalle.push('Si hay distrés respiratorio: metilprednisolona 0,5 a 1 mg/kg al día intravenosa las primeras 1 a 2 semanas.');
    } else if (inmuno) {
      titulo = 'Itraconazol 12 meses';
      color = C_AMBAR;
      detalle.push(mayus(prefijo + 'en el inmunodeprimido se trata aunque sea leve y sea cual sea la duración: ' + ITRA + ' una o dos veces al día, 12 meses.'));
    } else if (f === 'adenitis' && !v.corticoides) {
      titulo = 'Sin antifúngico; AINE si hay síntomas';
      color = C_VERDE;
      antifungico = false;
      detalle.push('El antifúngico no suele estar indicado: no hay pruebas de que evite la progresión a otros síndromes.');
      detalle.push('Antiinflamatorios no esteroideos si los síntomas son importantes.');
    } else if (f === 'adenitis') {
      titulo = 'Considerar itraconazol por los corticoides';
      color = C_AMBAR;
      detalle.push('En la adenitis el antifúngico se considera si el paciente recibe corticoides: ' + ITRA + ' una o dos veces al día, 6 a 12 semanas.');
    } else if (v.mas4sem) {
      titulo = 'Itraconazol 6 a 12 semanas';
      color = C_AMBAR;
      detalle.push('Síntomas de más de 4 semanas (o forma subaguda): ' + ITRA + ' una o dos veces al día, 6 a 12 semanas.');
    } else {
      titulo = 'Casi nunca hace falta tratar';
      color = C_VERDE;
      antifungico = false;
      detalle.push('Leve a moderada, de menos de 4 semanas, en el inmunocompetente: la mayoría mejora en un mes sin tratamiento.');
      detalle.push('Tratar con itraconazol 6 a 12 semanas si los síntomas pasan de 4 semanas.');
    }
    if (v.vih) detalle.push('Persona con VIH y CD4 mayor de 300: se maneja como el inmunocompetente (AIII); con 300 o menos, márcala como inmunodeprimida.');
  } else if (f === 'nodulo') {
    titulo = 'Sin antifúngico';
    color = C_VERDE;
    antifungico = false;
    const mm = v.mm;
    if (mm != null && mm < 6) detalle.push('Menor de 6 mm: puede bastar una TC anual.');
    else if (mm != null && mm > 8) detalle.push('Mayor de 8 mm: TC a los 3 meses o toma de tejido, según el riesgo del paciente y el aspecto del nódulo.');
    else if (mm != null) detalle.push('Entre 6 y 8 mm: la revisión no da una pauta propia; decidir con el riesgo de cáncer del paciente y el aspecto del nódulo.');
    else detalle.push('Seguimiento con TC o toma de tejido según el tamaño, el riesgo del paciente y el aspecto del nódulo.');
    detalle.push('Descartar la histoplasmosis activa antes de empezar un inmunosupresor: los corticoides pueden desencadenar una diseminación.');
  } else if (f === 'cronica') {
    titulo = 'Itraconazol al menos 1 año';
    color = C_AMBAR;
    detalle.push('Todos se tratan: ' + ITRA + ' una o dos veces al día, al menos 1 año; algunos expertos lo alargan a 18 a 24 meses porque recae de 10% a 20%.');
  } else if (f === 'granuloma') {
    if (v.sintomatico) {
      titulo = 'Itraconazol 6 a 12 semanas';
      color = C_AMBAR;
      detalle.push('Granuloma con obstrucción o dolor: itraconazol 6 a 12 semanas, sin ensayos que lo prueben ni consenso sobre la duración.');
    } else {
      titulo = 'Sin tratamiento';
      color = C_VERDE;
      antifungico = false;
      detalle.push('Granuloma mediastínico sin síntomas: no requiere antifúngico.');
    }
  } else if (f === 'fibrosis') {
    titulo = 'Sin antifúngico: manejo de las obstrucciones';
    color = C_AZUL;
    antifungico = false;
    detalle.push('El antifúngico no tiene papel en la mediastinitis fibrosante.');
    detalle.push('Stents para las estenosis y embolización de arterias bronquiales para la hemoptisis; la cirugía tiene una mortalidad de hasta 20%. En casos seleccionados se ha usado rituximab.');
  } else if (f === 'diseminada') {
    if (grave) {
      titulo = 'Anfotericina B liposomal y luego itraconazol';
      color = C_ROJO;
      detalle.push('Anfotericina B liposomal 3 mg/kg al día intravenosa al menos 2 semanas o hasta mejorar (AI), o complejo lipídico 5 mg/kg al día (AIII).');
      detalle.push('Después, ' + ITRA_12 + ', al menos 12 meses (AII), y hasta que el antígeno sea negativo o menor de 2 ng/mL.');
      detalle.push('Si hay complicaciones respiratorias graves: metilprednisolona 0,5 a 1 mg/kg al día intravenosa las primeras 1 a 2 semanas.');
    } else {
      titulo = 'Itraconazol al menos 12 meses';
      color = C_AMBAR;
      detalle.push('Leve a moderada: ' + ITRA_12 + ' desde el inicio (AII), al menos 1 año y hasta que se resuelvan los hallazgos y el antígeno, si era positivo, sea negativo o menor de 2 ng/mL.');
    }
    detalle.push('Siempre se trata. Medir los niveles de itraconazol a las 2 semanas.');
    if (v.vih) detalle.push('VIH: antirretroviral lo antes posible (AIII). Mantenimiento con itraconazol 200 mg al día tras la forma grave, hasta cumplir los criterios de suspensión.');
  } else if (f === 'snc') {
    titulo = 'Anfotericina B liposomal 5 mg/kg 4 a 6 semanas';
    color = C_ROJO;
    detalle.push('Anfotericina B liposomal 5 mg/kg al día intravenosa 4 a 6 semanas (AIII).');
    detalle.push('Después, itraconazol 200 mg dos o tres veces al día al menos 12 meses y hasta que se normalice el LCR (AIII), con niveles de itraconazol.');
    if (v.vih) detalle.push('VIH: mantenimiento con itraconazol 200 mg al día tras completar el tratamiento (AIII). Antirretroviral: la guía de oportunistas lo empieza lo antes posible (AIII); la revisión de Barros lo indica así solo sin sospecha de afectación del sistema nervioso central y no da pauta para la meningitis.');
  }

  if (v.embarazo && antifungico) {
    // [3]: en el embarazo se prefiere la anfotericina B y los azoles se evitan en el primer trimestre. Si la forma pedía
    // itraconazol, el título no puede seguir diciéndolo.
    if (!/^Anfotericina/.test(titulo)) {
      titulo = 'Embarazo: anfotericina B de preferencia';
      color = C_ROJO;
    }
    detalle.unshift('Embarazo: anfotericina B de preferencia; evitar los azoles en el primer trimestre (BIII) y el voriconazol y el posaconazol en todo el embarazo (AIII). La pauta de abajo es la de la mujer no embarazada.');
  }
  if (antifungico) detalle.push('Si no tolera el itraconazol: posaconazol o voriconazol, o fluconazol 800 mg al día como alternativa más débil. Las equinocandinas no sirven (AIII).');
  if (v.antiTnf) detalle.push('Anti-TNF: suspenderlo y reanudarlo solo al completar el tratamiento sin enfermedad residual; si se reanuda, itraconazol mientras dure el inhibidor.');
  return { titulo, color, detalle, antifungico };
}

/* ---------- VIH: cuándo suspender ---------- */
export function micosisVihSuspender(v) {
  const m = v.micosis, s = v.situacion;
  if (!m || !s) return null;
  const cd4 = v.cd4;
  const tieneCd4 = cd4 != null;
  const detalle = [];
  let titulo, color, suspender = false;
  const falta = [];

  if (m === 'histo') {
    if (s === 'primaria') {
      if (!v.tar) falta.push('estar con antirretroviral');
      if (!tieneCd4 || cd4 < 150) falta.push('CD4 de 150 o más');
      if (!v.cv6) falta.push('carga viral indetectable durante 6 meses');
      detalle.push('Criterios (BIII): antirretroviral, CD4 de 150 o más y carga viral indetectable durante 6 meses.');
      detalle.push('Reanudar la profilaxis si el CD4 baja de 150 (BIII).');
    } else if (s === 'mantenimiento') {
      if (!v.anioAzol) falta.push('más de 1 año de azol');
      if (!v.hemocultivos) falta.push('hemocultivos para hongos negativos');
      if (!v.antigeno) falta.push('antígeno en suero u orina por debajo del límite de cuantificación');
      if (!v.cv) falta.push('carga viral indetectable');
      if (!tieneCd4 || cd4 <= 150) falta.push('CD4 mayor de 150');
      if (!v.cd4seis) falta.push('ese CD4 al menos 6 meses con antirretroviral');
      detalle.push('Criterios (AI): más de 1 año de azol, hemocultivos negativos, antígeno por debajo del límite de cuantificación, carga viral indetectable y CD4 mayor de 150 al menos 6 meses con antirretroviral.');
      detalle.push('Reanudar si el CD4 baja de 150.');
    } else {
      return { titulo: 'Esa situación es de la coccidioidomicosis', color: C_AZUL, detalle: ['En la histoplasmosis se elige profilaxis primaria o mantenimiento.'], suspender: false, invalida: true };
    }
    suspender = falta.length === 0;
    titulo = suspender ? (s === 'primaria' ? 'Puede suspenderse la profilaxis primaria' : 'Puede suspenderse el mantenimiento') : 'Seguir con itraconazol';
    color = suspender ? C_VERDE : C_AMBAR;
    if (!suspender) detalle.unshift('Falta: ' + juntar(falta) + '.');
  } else {
    if (s === 'primaria') {
      if (!tieneCd4 || cd4 < 250) falta.push('CD4 de 250 o más');
      if (!v.cv) falta.push('supresión viral con antirretroviral');
      suspender = falta.length === 0;
      titulo = suspender ? 'Puede suspenderse el fluconazol, con vigilancia' : 'Seguir con fluconazol 400 mg al día';
      color = suspender ? C_VERDE : C_AMBAR;
      detalle.push('La profilaxis es para la serología nueva positiva sin enfermedad activa con CD4 menor de 250; se suspende con CD4 de 250 o más y supresión viral (BIII), con seguimiento clínico estrecho (BIII).');
      if (!suspender) detalle.unshift('Falta: ' + juntar(falta) + '.');
    } else if (s === 'focal') {
      if (!v.respuesta) falta.push('respuesta clínica tras 3 a 6 meses de tratamiento');
      if (!tieneCd4 || cd4 < 250) falta.push('CD4 de 250 o más');
      if (!v.cv) falta.push('supresión viral con antirretroviral');
      suspender = falta.length === 0;
      titulo = suspender ? 'Puede suspenderse el tratamiento' : 'Seguir con el triazol';
      color = suspender ? C_VERDE : C_AMBAR;
      detalle.push('Neumonía focal (AII): se suspende con respuesta tras 3 a 6 meses, CD4 de 250 o más y supresión viral, si se puede vigilar la recaída con radiografía y serología seriadas.');
      if (!suspender) detalle.unshift('Falta: ' + juntar(falta) + '.');
    } else if (s === 'difusa') {
      titulo = 'Al menos 12 meses, decidir con un experto';
      color = C_AZUL;
      detalle.push('Neumonía difusa o diseminada no meníngea: al menos 12 meses y en general mucho más; la suspensión depende de la respuesta clínica y serológica y se decide con un experto (BIII).');
      detalle.push('Recae de 25% a 33% sin VIH, y puede recaer con CD4 mayor de 250.');
    } else if (s === 'meningitis') {
      titulo = 'No se suspende nunca';
      color = C_ROJO;
      detalle.push('Meningitis coccidioidal: supresión de por vida (AII); tras suspender los triazoles se ha descrito recaída en 80%.');
    } else {
      return { titulo: 'Esa situación es de la histoplasmosis', color: C_AZUL, detalle: ['En la coccidioidomicosis se elige profilaxis primaria o la forma tratada.'], suspender: false, invalida: true };
    }
    detalle.push('Seguimiento: fijación del complemento cada 12 semanas; si sube más del doble, pensar en recaída.');
  }
  return { titulo, color, detalle, suspender };
}

export const calculators = [
  {
    key: 'cocciPrimaria', title: 'Neumonía coccidioidal primaria: tratar u observar', accent: C_TIERRA,
    subtitle: 'Gravedad, huésped y punción lumbar (IDSA 2016)',
    incompleteMsg: 'Elige el tipo de paciente.',
    fields: [
      { name: 'huesped', id: 'cp-huesped', type: 'select', label: 'Paciente', options: [
        { value: '', label: 'Elige' },
        { value: 'general', label: 'Sin inmunodepresión ni embarazo' },
        { value: 'trasplante', label: 'Trasplante de órgano sólido o de progenitores' },
        { value: 'biologico', label: 'Con un modificador de la respuesta biológica' },
        { value: 'vihBajo', label: 'VIH con CD4 menor de 250' },
        { value: 'vihAlto', label: 'VIH con CD4 de 250 o más' },
        { value: 'emb1', label: 'Embarazo, primer trimestre' },
        { value: 'emb23', label: 'Embarazo, segundo o tercer trimestre' }] },
      { name: 'grave', id: 'cp-grave', type: 'checkbox', label: 'Muy grave o rápidamente progresiva' },
      { name: 'hosp', id: 'cp-hosp', type: 'checkbox', label: 'Requiere hospitalización' },
      { type: 'note', text: 'Indicadores de gravedad (basta uno; no están validados):' },
      { name: 'peso', id: 'cp-peso', type: 'checkbox', label: 'Pérdida de peso de más de 10%' },
      { name: 'sudor', id: 'cp-sudor', type: 'checkbox', label: 'Sudoración nocturna intensa más de 3 semanas' },
      { name: 'infiltrado', id: 'cp-infiltrado', type: 'checkbox', label: 'Infiltrado de más de medio pulmón o en ambos' },
      { name: 'hilio', id: 'cp-hilio', type: 'checkbox', label: 'Adenopatía hiliar prominente o persistente' },
      { name: 'fc', id: 'cp-fc', type: 'checkbox', label: 'Fijación del complemento por encima de 1:16' },
      { name: 'trabajo', id: 'cp-trabajo', type: 'checkbox', label: 'Incapacidad para trabajar' },
      { name: 'dosMeses', id: 'cp-dosmeses', type: 'checkbox', label: 'Síntomas de más de 2 meses' },
      { type: 'note', text: 'Del paciente:' },
      { name: 'debilitante', id: 'cp-debilitante', type: 'checkbox', label: 'Enfermedad muy debilitante al diagnóstico' },
      { name: 'diabetes', id: 'cp-diabetes', type: 'checkbox', label: 'Diabetes' },
      { name: 'fragil', id: 'cp-fragil', type: 'checkbox', label: 'Fragilidad por edad o comorbilidad' },
      { name: 'ascendencia', id: 'cp-ascendencia', type: 'checkbox', label: 'Ascendencia africana o filipina' },
      { type: 'note', text: 'Datos que piden punción lumbar:' },
      { name: 'cefalea', id: 'cp-cefalea', type: 'checkbox', label: 'Cefalea inusual, progresiva o persistente' },
      { name: 'mental', id: 'cp-mental', type: 'checkbox', label: 'Alteración mental' },
      { name: 'vomitos', id: 'cp-vomitos', type: 'checkbox', label: 'Náuseas o vómitos inexplicados' },
      { name: 'focal', id: 'cp-focal', type: 'checkbox', label: 'Déficit neurológico focal nuevo' }
    ],
    compute: v => cocciPrimaria(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('Es para la neumonía primaria. El nódulo, la cavidad, las formas diseminadas y la meningitis tienen su propio manejo en las fichas. No incluye la dosis del recién nacido.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'histoplasmosisTratamiento', title: 'Histoplasmosis: qué forma se trata y con qué', accent: C_AMBAR,
    subtitle: 'Forma clínica, gravedad y huésped',
    incompleteMsg: 'Elige la forma clínica.',
    fields: [
      { name: 'forma', id: 'ht-forma', type: 'select', label: 'Forma clínica', options: [
        { value: '', label: 'Elige' },
        { value: 'aguda', label: 'Pulmonar aguda o subaguda' },
        { value: 'nodulo', label: 'Nódulo pulmonar' },
        { value: 'cronica', label: 'Pulmonar crónica cavitada' },
        { value: 'adenitis', label: 'Adenitis mediastínica' },
        { value: 'granuloma', label: 'Granuloma mediastínico' },
        { value: 'fibrosis', label: 'Mediastinitis fibrosante' },
        { value: 'diseminada', label: 'Diseminada progresiva' },
        { value: 'snc', label: 'Del sistema nervioso central' }] },
      { name: 'gravedad', id: 'ht-gravedad', type: 'select', label: 'Gravedad', options: [
        { value: 'leve', label: 'Leve a moderada' },
        { value: 'grave', label: 'Moderadamente grave a grave' }] },
      { name: 'inmuno', id: 'ht-inmuno', type: 'checkbox', label: 'Inmunodeprimido: VIH con CD4 de 300 o menos, trasplante, anti-TNF u otro inmunosupresor' },
      { name: 'vih', id: 'ht-vih', type: 'checkbox', label: 'Persona con VIH' },
      { name: 'mas4sem', id: 'ht-mas4sem', type: 'checkbox', label: 'Síntomas de más de 4 semanas, o forma subaguda' },
      { name: 'corticoides', id: 'ht-corticoides', type: 'checkbox', label: 'Recibe corticoides (adenitis)' },
      { name: 'sintomatico', id: 'ht-sintomatico', type: 'checkbox', label: 'Granuloma con obstrucción o dolor' },
      { name: 'mm', id: 'ht-mm', type: 'number', label: 'Tamaño del nódulo (mm)', required: false },
      { name: 'antiTnf', id: 'ht-antitnf', type: 'checkbox', label: 'Recibe un inhibidor del TNF' },
      { name: 'embarazo', id: 'ht-embarazo', type: 'checkbox', label: 'Embarazo' }
    ],
    compute: v => histoplasmosisTratamiento(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('Itraconazol: medir niveles a las 2 semanas; la solución se absorbe mejor que las cápsulas. Las dosis son de adulto.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'micosisVihSuspender', title: 'Histoplasmosis y coccidioidomicosis en el VIH: cuándo suspender', accent: C_AZUL,
    subtitle: 'Profilaxis primaria, mantenimiento y duración',
    incompleteMsg: 'Elige la micosis y la situación.',
    fields: [
      { name: 'micosis', id: 'ms-micosis', type: 'select', label: 'Micosis', options: [
        { value: '', label: 'Elige' },
        { value: 'histo', label: 'Histoplasmosis' },
        { value: 'cocci', label: 'Coccidioidomicosis' }] },
      { name: 'situacion', id: 'ms-situacion', type: 'select', label: 'Situación', options: [
        { value: '', label: 'Elige' },
        { value: 'primaria', label: 'Profilaxis primaria' },
        { value: 'mantenimiento', label: 'Histoplasmosis: mantenimiento' },
        { value: 'focal', label: 'Coccidioidomicosis: neumonía focal tratada' },
        { value: 'difusa', label: 'Coccidioidomicosis: difusa o diseminada no meníngea' },
        { value: 'meningitis', label: 'Coccidioidomicosis: meningitis' }] },
      { name: 'cd4', id: 'ms-cd4', type: 'number', label: 'CD4 actual (células/µL)', required: false },
      { name: 'tar', id: 'ms-tar', type: 'checkbox', label: 'Con antirretroviral' },
      { name: 'cv', id: 'ms-cv', type: 'checkbox', label: 'Carga viral indetectable' },
      { name: 'cv6', id: 'ms-cv6', type: 'checkbox', label: 'Carga viral indetectable durante 6 meses' },
      { name: 'cd4seis', id: 'ms-cd4seis', type: 'checkbox', label: 'CD4 por encima de 150 al menos 6 meses' },
      { name: 'anioAzol', id: 'ms-anioazol', type: 'checkbox', label: 'Más de 1 año de azol' },
      { name: 'hemocultivos', id: 'ms-hemocultivos', type: 'checkbox', label: 'Hemocultivos para hongos negativos' },
      { name: 'antigeno', id: 'ms-antigeno', type: 'checkbox', label: 'Antígeno de Histoplasma bajo el límite de cuantificación' },
      { name: 'respuesta', id: 'ms-respuesta', type: 'checkbox', label: 'Respuesta clínica tras 3 a 6 meses' }
    ],
    compute: v => micosisVihSuspender(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('Para iniciar la profilaxis primaria está la calculadora de profilaxis del tema de VIH. Los triazoles interactúan con los antirretrovirales.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
