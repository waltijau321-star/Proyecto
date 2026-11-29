// protocols/vpo-calc.js
// Calculadoras de Valoración Preoperatoria (VPO), en el contrato declarativo del motor
// (engine/calculators.js). Alimentan la pestaña Escalas de la sección VPO, que monta
// engine/vpo.js.
//
// Fuentes primarias (ver Bibliografia/XV. VPO/ para los PDF originales):
//  - ASA Physical Status Classification System. Anesthesiology Open. 2026 (rev. oct 2025).
//  - Gupta PK, et al. Circulation. 2011;124(4):381-387. (Gupta-MICA)
//  - Gupta H, et al. Chest. 2011;140(5):1207-1215. (Gupta, falla respiratoria posoperatoria)
//  - Detsky AS, et al. Arch Intern Med. 1986;146(11):2131-2134.
//  - Lee TH, et al. Circulation. 1999;100(10):1043-1049. (Índice de Lee / RCRI)
//  - Caprini JA. Curr Opin Pulm Med. 2010;16(5):448-452.
//  - Gould MK, et al. Chest. 2012;141(2)(Suppl):e227S-e277S. (CHEST AT9 — VTE no ortopédica)
//  - Delgado V, et al. 2023 ESC Guidelines for the management of endocarditis.
//    Eur Heart J. 2023;44(39):3948-4042. (profilaxis de endocarditis infecciosa)
//  - Bratzler DW, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery.
//    Surg Infect. 2013;14(1):73-156 / Am J Health Syst Pharm. 2013;70(3):195-283. (ASHP/IDSA/SIS/SHEA)
//  - WHO. Global guidelines for the prevention of surgical site infection. 2.a ed. 2018.
//  - American Diabetes Association. Standards of Care in Diabetes 2026, sección 16
//    (Diabetes Care in the Hospital), apartado de cuidado perioperatorio.

import { RIESGO_HEMORRAGICO, RIESGO_QUIRURGICO, tablaRiesgoHTML } from './vpo-riesgos.js';

/* ===== Tipos de cirugía compartidos por los calculadores de Gupta (mismas 21 categorías NSQIP) ===== */
const SURGERY_TYPES = [
  { value: 'hernia', label: 'Hernia (referencia)' },
  { value: 'anorectal', label: 'Anorrectal (ano/recto, abordaje transanal)' },
  { value: 'aortic', label: 'Aórtica' },
  { value: 'bariatric', label: 'Bariátrica' },
  { value: 'brain', label: 'Cerebral (craneotomía)' },
  { value: 'breast', label: 'Mama' },
  { value: 'cardiac', label: 'Cardiaca (no aórtica)' },
  { value: 'ent', label: 'ORL / cabeza y cuello (excepto tiroides)' },
  { value: 'foreguthpb', label: 'Esófago-gástrica / hepatopancreatobiliar' },
  { value: 'gbaas', label: 'Vesícula, apéndice, suprarrenal o bazo' },
  { value: 'intestinal', label: 'Intestino (bajo el duodeno, abordaje abierto)' },
  { value: 'neck', label: 'Cuello (tiroides / paratiroides)' },
  { value: 'obgyn', label: 'Obstétrica / ginecológica' },
  { value: 'orthopedic', label: 'Ortopédica (no vascular de extremidad)' },
  { value: 'otherabdomen', label: 'Otra cirugía abdominal' },
  { value: 'peripheralvascular', label: 'Vascular periférica (no aórtica, no venosa)' },
  { value: 'skin', label: 'Piel' },
  { value: 'spine', label: 'Columna' },
  { value: 'thoracic', label: 'Torácica (no cardiaca, no esofágica)' },
  { value: 'vein', label: 'Venas' },
  { value: 'urology', label: 'Urológica' }
];
const MICA_SURGERY_COEF = {
  hernia: 0, anorectal: -0.16, aortic: 1.60, bariatric: -0.25, brain: 1.40, breast: -1.61,
  cardiac: 1.01, ent: 0.71, foreguthpb: 1.39, gbaas: 0.59, intestinal: 1.14, neck: 0.18,
  obgyn: 0.76, orthopedic: 0.80, otherabdomen: 1.13, peripheralvascular: 0.86, skin: 0.54,
  spine: 0.21, thoracic: 0.40, vein: -1.09, urology: -0.26
};
const PRF_SURGERY_COEF = {
  hernia: 0, anorectal: -1.3530, aortic: 1.0781, bariatric: -1.0112, brain: 0.7336, breast: -2.6462,
  cardiac: 0.2744, ent: 0.1060, foreguthpb: 0.9694, gbaas: -0.5668, intestinal: 0.5737, neck: -0.5271,
  obgyn: -1.2431, orthopedic: -0.8577, otherabdomen: 0.2416, peripheralvascular: -0.2389, skin: -0.3206,
  spine: -0.5220, thoracic: 0.6715, vein: -2.0080, urology: 0.3093
};
const surgeryOptions = () => SURGERY_TYPES.map(s => ({ value: s.value, label: s.label }));
const surgeryLabel = v => (SURGERY_TYPES.find(s => s.value === v) || {}).label || v;

function logit100(L) { const e = Math.exp(L); return (100 * e / (1 + e)); }
// "1 puntos" se lee mal, y con los factores de un solo punto el total de 1 es frecuente.
const puntos = n => `${n} punto${n === 1 ? '' : 's'}`;
// Deriva el rango/umbral de edad de otras escalas a partir de la edad exacta (compartida vía
// shared:'age'). Estos campos solo RECIBEN la edad (sharedOut:null): un rango de Caprini o un
// checkbox de Detsky no representan una edad exacta, así que no deben sobrescribirla.
function ageToCapriniPts(v) {
  const age = parseFloat(v);
  if (isNaN(age)) return null;
  if (age <= 40) return '0';
  if (age <= 60) return '1';
  if (age <= 74) return '2';
  return '3';
}
function ageAtLeast70(v) {
  const age = parseFloat(v);
  return isNaN(age) ? null : age >= 70;
}
// Lo mismo con la creatinina: la ficha del paciente guarda la cifra exacta y cada escala tiene
// su propio umbral (1.5 en Gupta-MICA, mas de 2.0 en el indice de Lee). Estos campos solo la
// RECIBEN (sharedOut:null): una casilla marcada no representa una creatinina concreta.
const creatDesde = (umbral, estricto) => v => {
  const c = parseFloat(v);
  if (isNaN(c)) return null;
  return estricto ? c > umbral : c >= umbral;
};

/* ===== ASA ===== */
const ASA_DEF = {
  I: 'paciente sano, sin comorbilidades.',
  II: 'enfermedad sistémica leve, sin limitación funcional sustancial (p. ej. tabaquismo activo, embarazo no complicado, obesidad 30-40, HTA o DM bien controladas, EPOC leve).',
  III: 'enfermedad sistémica grave con limitación funcional sustancial (p. ej. EPOC, obesidad mórbida ≥40, hepatitis activa, cirrosis compensada, IAM/ACV/AIT/stent >3 meses, disfunción cognitiva significativa).',
  IV: 'enfermedad sistémica grave que constituye una amenaza constante para la vida (p. ej. IAM/ACV/AIT/stent <3 meses, isquemia cardiaca en curso o disfunción valvular grave, choque, sepsis, CID, cirrosis descompensada, SDRA).',
  V: 'paciente moribundo del que no se espera que sobreviva sin la cirugía (p. ej. aneurisma roto, trauma masivo, hemorragia intracraneal con efecto de masa, isquemia intestinal con falla multiorgánica).',
  VI: 'paciente donante de órganos con muerte cerebral declarada.'
};
const fragAsa = r => `<strong>ASA ${r.clase}${r.e ? 'E' : ''}</strong>`;
const fmtAsa = r => `Estado físico ${fragAsa(r)}: ${ASA_DEF[r.clase]}${r.e ? ' Cirugía de emergencia: el retraso del tratamiento significaría un aumento significativo de la amenaza a la vida o a una parte del cuerpo.' : ''}`;
// Conversión entre la clase ASA en números romanos (I-VI, usada por la calculadora ASA) y el
// valor numérico 1-5 que piden Gupta Score y Gupta-MICA (sus modelos NSQIP no incluyen ASA VI,
// donante de órganos, por lo que esa clase no tiene equivalente y no se propaga).
const ASA_ROMAN_TO_NUM = { I: '1', II: '2', III: '3', IV: '4', V: '5', VI: null };
const ASA_NUM_TO_ROMAN = { '1': 'I', '2': 'II', '3': 'III', '4': 'IV', '5': 'V' };

/* ===== Gupta — falla respiratoria posoperatoria (PRF) ===== */
const PRF_FUNC = { independent: 0, partial: 0.7678, total: 1.4046 };
const PRF_ASA = { '1': -3.5265, '2': -2.0008, '3': -0.6201, '4': 0.2441, '5': 0 };
const PRF_SEPSIS = { none: -0.7840, sirs: 0, sepsis: 0.2752, shock: 0.9035 };
const SEPSIS_LABEL = { none: 'sin SIRS/sepsis', sirs: 'SIRS', sepsis: 'sepsis', shock: 'choque séptico' };
const fragGuptaPrf = r => `<strong>Gupta (falla respiratoria posoperatoria) ${r.pct.toFixed(2)}%</strong> de riesgo de ventilación mecánica &gt;48 h o intubación no planeada ≤30 días tras la cirugía`;
const fmtGuptaPrf = r => `${fragGuptaPrf(r)} (cirugía ${surgeryLabel(r.surg)}, ASA ${r.asa}, estado funcional ${r.funcLabel}, ${SEPSIS_LABEL[r.sepsis]}${r.electiva ? ', electiva' : ', urgente/emergencia'}). Incidencia promedio en la cohorte NSQIP: 3.1%.`;

/* ===== Gupta-MICA (infarto o paro cardiaco perioperatorio) ===== */
const MICA_FUNC = { independent: 0, partial: 0.65, total: 1.03 };
const MICA_ASA = { '1': -5.17, '2': -3.29, '3': -1.92, '4': -0.95, '5': 0 };
const fragGuptaMica = r => `<strong>Gupta-MICA ${r.pct.toFixed(2)}%</strong> de riesgo de infarto de miocardio o paro cardiaco intra/posoperatorio (≤30 días)`;
const fmtGuptaMica = r => `${fragGuptaMica(r)} (cirugía ${surgeryLabel(r.surg)}, ASA ${r.asa}, ${r.age} años, ${r.creat ? 'creatinina ≥1.5 mg/dL' : 'creatinina normal'}, estado funcional ${r.funcLabel}). Incidencia promedio en la cohorte NSQIP: 0.65%.`;

/* ===== Detsky (índice multifactorial modificado) =====
   El artículo no da un riesgo por clase: da el método en cuatro pasos (Arch Intern Med
   1986;146:2131-4, p. 2132-2133). Paso 1, el riesgo promedio del tipo de cirugía (Tabla 2).
   Paso 2, el puntaje (Tabla 1). Paso 3, el nomograma convierte ese riesgo promedio en el del
   paciente con la razón de verosimilitud (RV) del puntaje. Paso 4, el juicio clínico.

   Hasta nov 2026 la escala imprimía una clase I-III con un riesgo fijo (≈5-10 %, ≈10-15 %,
   >15 %) que no salía de ninguna fuente del repo, y los dos casos del propio artículo lo
   desmentían: 10 puntos en cirugía menor son 1.8 % (no 5-10 %), y 35 puntos en una
   colecistectomía son 45 %. Las clases tampoco están en este artículo (vendrían del de
   J Gen Intern Med 1986 o de la guía del ACP de 1997, que no están en Bibliografia/), así
   que se quitaron hasta tener la fuente. La tabla de MDApp tampoco sirve: aplica los cortes
   del índice de Goldman (0-5, 6-12, 13-25, ≥26) a los puntos de Detsky y llega a dar 100 %. */

// Tabla 2: complicación cardiaca grave (muerte cardiaca, IAM no fatal o edema pulmonar
// alveolar no fatal) por tipo de cirugía, en el servicio de interconsulta de medicina general
// del Toronto General Hospital. Se usan los porcentajes impresos, que son los que el artículo
// usa en sus dos casos (8 % y 1.6 %).
const DETSKY_PRETEST = {
  vascular: { label: 'Mayor vascular', p: 13.2, n: '10/76' },
  ortopedica: { label: 'Mayor ortopédica', p: 13.6, n: '9/66' },
  intra: { label: 'Mayor intratorácica o intraperitoneal', p: 8.0, n: '7/88' },
  cabeza: { label: 'Mayor de cabeza y cuello', p: 2.6, n: '1/38' },
  menor: { label: 'Menor', ej: 'p. ej. resección transuretral de próstata, catarata', p: 1.6, n: '3/187' }
};
// Las RV se escriben como las imprime el nomograma (1.10, no 1.1).
const rvTxt = x => x < 0.01 ? String(x) : x.toFixed(2);
// Las RV que el nomograma imprime (figura, p. 2133). 15, 25, 35 y 45 tienen marca en la
// escala pero no número: para ellos se da el intervalo entre sus vecinos, no un valor
// interpolado que el artículo no da. El nomograma termina en 50 puntos.
const DETSKY_LR = { 0: 0.0004, 5: 0.23, 10: 1.10, 20: 4.06, 30: 7.54, 40: 10.85, 50: 13.51 };
const DETSKY_LR_PUNTOS = Object.keys(DETSKY_LR).map(Number);

export function detskyRV(score) {
  const bajo = Math.max(...DETSKY_LR_PUNTOS.filter(s => s <= score));
  const altos = DETSKY_LR_PUNTOS.filter(s => s >= score);
  const alto = altos.length ? Math.min(...altos) : null;
  return { bajo, alto, min: DETSKY_LR[bajo], max: alto === null ? null : DETSKY_LR[alto] };
}
export function probPosterior(pretestPct, rv) {
  const odds = pretestPct / (100 - pretestPct) * rv;
  return 100 * odds / (1 + odds);
}
const pctDetsky = p => p < 0.1 ? '&lt;0.1%' : p < 10 ? `${p.toFixed(1)}%` : `${Math.round(p)}%`;
// Pasado de 50 puntos no se afirma ninguna cifra: se dice que el nomograma no llega y cuánto
// es ya en 50, que es lo único que el artículo imprime.
function riesgoDetskyTxt(r) {
  if (r.max === null) return `fuera del nomograma, que termina en 50 puntos (con 50 ya es ${pctDetsky(r.min)})`;
  if (r.min === r.max) return `de ${pctDetsky(r.min)}`;
  return `entre ${pctDetsky(r.min)} y ${pctDetsky(r.max)}`;
}
const fragDetsky = r => `<strong>Detsky ${puntos(r.score)}</strong> en cirugía ${r.cirugiaLabel.toLowerCase()} (riesgo promedio del procedimiento ${r.pretest}%): riesgo de muerte cardiaca, IAM no fatal o edema pulmonar alveolar no fatal ${riesgoDetskyTxt(r)}`;
function fmtDetsky(r) {
  let rv;
  if (r.rv.max === null) rv = `Razón de verosimilitud de 50 puntos, la última que imprime el nomograma: ${rvTxt(r.rv.min)}.`;
  else if (r.rv.bajo === r.rv.alto) rv = `Razón de verosimilitud del puntaje: ${rvTxt(r.rv.min)}.`;
  else rv = `${r.score} puntos no tienen número propio en el nomograma: el intervalo va de la RV de ${r.rv.bajo} puntos (${rvTxt(r.rv.min)}) a la de ${r.rv.alto} (${rvTxt(r.rv.max)}).`;
  return `${fragDetsky(r)}. <span style="color:var(--ink-faint);font-size:12px;">${rv} En la serie del artículo, cerca de un tercio de estas complicaciones fueron mortales (9 de 30). El riesgo promedio de cada cirugía es el de pacientes enviados a interconsulta en un hospital de tercer nivel (Toronto, 1986), más alto que el de una serie consecutiva de pacientes quirúrgicos; el artículo pide no citar la cifra a ciegas si la clínica dice otra cosa.</span>`;
}

/* ===== Índice de Lee (Revised Cardiac Risk Index) ===== */
const LEE_RISK = ['0.4%', '0.9%', '7%', '11%'];
const LEE_CLASS = ['I', 'II', 'III', 'IV'];
const fragLee = r => `<strong>Índice de Lee grupo ${r.cls}</strong>, probabilidad de complicación cardiovascular mayor (IAM, edema pulmonar, fibrilación ventricular o bloqueo cardiaco completo) ${r.risk}`;
const fmtLee = r => `${fragLee(r)} (${r.n} de 6 predictores presentes; cohorte de validación, Lee 1999).`;

/* ===== Prehabilitación =====
   La guía de 2024 la define como acondicionamiento físico, soporte nutricional, o los dos, y
   es honesta sobre su respaldo: dice que la evidencia es <em>emergente</em> y que puede
   asociarse a mejores desenlaces en pacientes seleccionados, sobre todo con fragilidad. No
   tiene clase de recomendación propia.

   Lo que sí tiene respaldo firme son sus piezas sueltas, que ya viven en la sección: dejar el
   tabaco, corregir la anemia, optimizar el control glucémico y el tratamiento inhalado. Por
   eso esta herramienta no inventa un programa: ordena lo que ya hay según la única variable
   que de verdad decide qué cabe hacer, que es cuántas semanas quedan. */
const PREHAB_VENTANAS = {
  mas8:   { label: 'Más de 8 semanas', semanas: 9 },
  cuatro: { label: 'De 4 a 8 semanas', semanas: 6 },
  dos:    { label: 'De 2 a 4 semanas', semanas: 3 },
  menos:  { label: 'Menos de 2 semanas', semanas: 1 }
};
// `desde` son las semanas que esa medida necesita para rendir lo que promete.
const PREHAB_MEDIDAS = [
  { key: 'tabaco', desde: 4, respaldo: 'guia', corto: 'dejar el tabaco',
    conTiempo: 'Iniciar hoy una intervención intensiva de abandono del tabaco: las de las 4 a 8 semanas previas son las que reducen complicaciones respiratorias y de la herida.',
    sinTiempo: 'Indicar igualmente el abandono del tabaco: aunque no dé tiempo al beneficio completo, en días mejora la carboxihemoglobina y la oxigenación tisular, y el ingreso es una ventana de alta receptividad.' },
  { key: 'anemia', desde: 2, respaldo: 'guia', corto: 'corregir la anemia',
    conTiempo: 'Estudiar y corregir la anemia: la mayoría se corrigen en 2 a 4 semanas y el hierro preoperatorio reduce transfusiones (clase 2a).',
    sinTiempo: 'Ya no da tiempo a corregir la anemia por vía oral; si es ferropénica, hierro intravenoso, y planear la cirugía para perder la menor cantidad de sangre posible.' },
  { key: 'glucemia', desde: 0, respaldo: 'guia', corto: 'optimizar el control glucémico',
    conTiempo: 'Optimizar el control glucémico, con objetivo perioperatorio de 100 a 180 mg/dL. No posponer la cirugía solo por la HbA1c.',
    sinTiempo: 'Optimizar el control glucémico, con objetivo perioperatorio de 100 a 180 mg/dL. No posponer la cirugía solo por la HbA1c.' },
  { key: 'respiratorio', desde: 0, respaldo: 'consenso', corto: 'optimizar el tratamiento inhalado',
    conTiempo: 'Optimizar el tratamiento inhalado del asma o la EPOC, que es de las intervenciones preoperatorias con mejor relación entre esfuerzo y beneficio.',
    sinTiempo: 'Optimizar el tratamiento inhalado y asegurarse de que el paciente lleva su inhalador al quirófano.' },
  { key: 'alcohol', desde: 4, respaldo: 'consenso', corto: 'dejar el alcohol',
    conTiempo: 'En consumo de riesgo, la abstinencia de 4 semanas antes reduce complicaciones.',
    sinTiempo: 'Ya no da tiempo a la abstinencia de 4 semanas: lo que no se puede improvisar es el manejo de la abstinencia, que hay que anticipar y dejar indicado por escrito.' },
  { key: 'fragilidad', desde: 4, respaldo: 'emergente', corto: 'acondicionar físicamente al paciente',
    conTiempo: 'Acondicionamiento físico y soporte nutricional, que es la prehabilitación en sentido estricto: evidencia emergente, sobre todo en el paciente frágil.',
    sinTiempo: 'No hay ventana para el acondicionamiento físico. Lo que sí cabe es la valoración geriátrica, revisar la polifarmacia y conversar sobre objetivos y desenlaces aceptables.' }
];
function prehabCompute(v) {
  const ventana = PREHAB_VENTANAS[v.ventana];
  if (!ventana) return null;
  const elegidas = PREHAB_MEDIDAS.filter(m => v[m.key]);
  const caben = elegidas.filter(m => ventana.semanas >= m.desde);
  const tarde = elegidas.filter(m => ventana.semanas < m.desde);
  return { ventana, caben, tarde, ninguna: !elegidas.length };
}
// En la nota no sirve de nada un recuento: hay que poder leer qué se va a hacer.
const enumerar = m => m.map(x => x.corto).reduce((a, t, i, l) => a + (i ? (i === l.length - 1 ? ' y ' : ', ') : '') + t, '');
function fragPrehab(r) {
  if (r.ninguna) return `<strong>Sin objetivos de prehabilitación</strong> pendientes`;
  const partes = [];
  if (r.caben.length) partes.push(`da tiempo a ${enumerar(r.caben)}`);
  if (r.tarde.length) partes.push(`${r.caben.length ? 'ya no a' : 'ya no da tiempo a'} ${enumerar(r.tarde)}`);
  return `<strong>Prehabilitación</strong> (${r.ventana.label.toLowerCase()} hasta la cirugía): ${partes.join('; ')}`;
}
const listaPrehab = (titulo, medidas, campo) => medidas.length
  ? `<br><strong>${titulo}</strong><ul class="cr-list">${medidas.map(m =>
      `<li>${m[campo]}${(m.respaldo === 'emergente' && campo === 'conTiempo') ? ' <em>(evidencia emergente)</em>' : ''}</li>`).join('')}</ul>`
  : '';
const fmtPrehab = r => r.ninguna
  ? `${fragPrehab(r)}. Nada que optimizar de lo que la sección sabe medir: el paciente llega sin tabaquismo, sin anemia, sin hiperglucemia, sin enfermedad respiratoria mejorable, sin consumo de riesgo de alcohol y sin fragilidad.`
  : `${fragPrehab(r)}.${listaPrehab('Lo que cabe hacer', r.caben, 'conTiempo')}${listaPrehab('Lo que ya no da tiempo, y qué queda en su lugar', r.tarde, 'sinTiempo')} <span style="color:var(--ink-faint);font-size:12px;">La prehabilitación en sentido estricto (acondicionamiento físico, soporte nutricional, o los dos) tiene evidencia emergente y puede asociarse a mejores desenlaces en pacientes seleccionados, sobre todo con fragilidad (ACC/AHA 2024, sección 3.3, dentro de la fragilidad y sin clase de recomendación propia). Sus piezas sí tienen respaldo, y cada una el suyo: la corrección de la anemia (ACC/AHA 2024, sección 8.4, clase 2a), el abandono del tabaco (revisión Cochrane de intervenciones preoperatorias) y el control glucémico (ADA 2026, sección 16).</span>`;

/* ===== Control glucémico perioperatorio =====
   ADA 2026, sección 16, apartado de cuidado perioperatorio. La sección tenía la HbA1c entre
   los estudios y la conducta con cada antidiabético entre los fármacos, pero en ningún sitio
   decía cuál es el objetivo ni qué hacer con el que llega en 280 la mañana de la cirugía. */
const GLUCEMIA_OBJETIVO = { bajo: 100, alto: 180 };
const GLUCEMIA_TRATAMIENTO = {
  dieta:   { label: 'Dieta o sin tratamiento farmacológico',
             plan: 'No hay nada que ajustar la mañana de la cirugía; basta con vigilar la glucemia.' },
  orales:  { label: 'Antidiabéticos orales',
             plan: 'Suspender los orales el día del procedimiento: la <strong>insulina es el único hipoglucemiante recomendado en el perioperatorio</strong>. Ojo con los dos que no esperan al día de la cirugía: el inhibidor de SGLT2 se suspende 3 a 4 días antes y el agonista de GLP-1 sigue su propio calendario.' },
  basal:   { label: 'Insulina basal',
             plan: 'Reducir alrededor del <strong>25 % la dosis basal</strong> de la noche previa, que es lo que más se acerca al objetivo sin provocar hipoglucemia, y omitir la prandial mientras esté en ayuno.' },
  bolo:    { label: 'Insulina basal-bolo',
             plan: 'Mantener la basal reducida alrededor del 25 %, omitir la prandial en ayuno y cubrir con correcciones. El esquema basal-bolo da mejores resultados que corregir solo con rápida sin basal.' },
  bomba:   { label: 'Bomba de infusión continua',
             plan: 'Puede continuar durante la cirugía si el protocolo del centro lo permite y hay con qué apoyarla; si no, hay que dejar montado el plan alternativo (infusión de insulina, o basal más correcciones) <strong>antes</strong> de entrar.' }
};
function glucemiaCompute(v) {
  const trat = GLUCEMIA_TRATAMIENTO[v.tratamiento];
  if (!trat) return null;
  const g = (v.glucosa === null || v.glucosa === undefined) ? null : v.glucosa;
  const a1c = (v.hba1c === null || v.hba1c === undefined) ? null : v.hba1c;
  return {
    glucosa: g, hba1c: a1c, trat,
    alta: g !== null && g > GLUCEMIA_OBJETIVO.alto,
    baja: g !== null && g < GLUCEMIA_OBJETIVO.bajo,
    a1cAlta: a1c !== null && a1c >= 8
  };
}
const fragGlucemia = r => {
  if (r.glucosa === null) return `<strong>Control glucémico perioperatorio</strong>: objetivo de ${GLUCEMIA_OBJETIVO.bajo} a ${GLUCEMIA_OBJETIVO.alto} mg/dL`;
  if (r.alta) return `<strong>Glucemia de ${r.glucosa} mg/dL</strong>, por encima del objetivo perioperatorio de ${GLUCEMIA_OBJETIVO.bajo} a ${GLUCEMIA_OBJETIVO.alto}: corregir con insulina`;
  if (r.baja) return `<strong>Glucemia de ${r.glucosa} mg/dL</strong>, por debajo del objetivo perioperatorio: corregir antes de entrar a quirófano`;
  return `<strong>Glucemia de ${r.glucosa} mg/dL</strong>, dentro del objetivo perioperatorio de ${GLUCEMIA_OBJETIVO.bajo} a ${GLUCEMIA_OBJETIVO.alto}`;
};
const fmtGlucemia = r => `${fragGlucemia(r)}. ${r.trat.plan}${
  r.a1cAlta ? ` Con una HbA1c de ${r.hba1c} %, por encima del objetivo preoperatorio de 8 % para cirugía electiva, vale la pena optimizar antes si hay tiempo, pero <strong>no posponer la cirugía solo por la HbA1c</strong>: retrasar o negar una cirugía necesaria por ese dato aislado no está recomendado.` : ''
} Vigilar la glucemia cada 2 a 4 horas mientras esté en ayuno. <span style="color:var(--ink-faint);font-size:12px;">Hasta el 20 % de los pacientes de cirugía mayor tienen diabetes y entre el 23 y el 60 % prediabetes o diabetes no diagnosticada, y la hiperglucemia perioperatoria se asocia a infección de sitio quirúrgico. Objetivos más estrictos que 100 a 180 no mejoran los desenlaces y aumentan la hipoglucemia. El monitor continuo no basta por sí solo durante la cirugía (ADA 2026, sección 16).</span>`;

/* ===== Anemia preoperatoria =====
   Guía ACC/AHA 2024, sección 8.4. El tema la nombraba como "el factor de riesgo modificable
   con mejor rendimiento" y ahí se acababa: decía que detectarla a tiempo permite tratarla,
   pero no cómo ni cuándo. Hasta el 64 % de los pacientes quirúrgicos tienen anemia y la
   ferropenia explica entre el 40 y el 50 % de los casos; la mayoría se corrigen en 2 a 4
   semanas, que es justo el tiempo que suele haber y que casi nunca se usa. */
const ANEMIA_UMBRAL = { m: 13, f: 12 }; // definición de la OMS, g/dL
function anemiaCompute(v) {
  if (v.hb === null || v.hb === undefined) return null;
  const umbral = ANEMIA_UMBRAL[v.sexo] || ANEMIA_UMBRAL.m;
  const anemia = v.hb < umbral;
  // Ferropenia por cualquiera de los dos criterios de la guía. Sin datos no se puede decir.
  const ferritina = (v.ferritina === null || v.ferritina === undefined) ? null : v.ferritina;
  const satTrans = (v.satTrans === null || v.satTrans === undefined) ? null : v.satTrans;
  const hayEstudio = ferritina !== null || satTrans !== null;
  const ferropenia = hayEstudio && ((ferritina !== null && ferritina < 100) || (satTrans !== null && satTrans < 20));
  return { hb: v.hb, umbral, anemia, hayEstudio, ferropenia, semanas: v.semanas,
           sangrado: !!v.sangrado, sexo: v.sexo };
}
const anemiaTitulo = r => r.anemia
  ? `<strong>Anemia preoperatoria</strong>, hemoglobina de ${r.hb} g/dL${r.hayEstudio ? (r.ferropenia ? ' por deficiencia de hierro' : ' sin deficiencia de hierro') : ''}`
  : `<strong>Sin anemia preoperatoria</strong> (hemoglobina de ${r.hb} g/dL)`;
// En la nota, el titular lleva pegado lo que hay que hacer: quien la lee necesita la conducta,
// no solo el hallazgo.
const fragAnemia = r => {
  if (!r.anemia) return anemiaTitulo(r);
  const plan = !r.hayEstudio ? ': falta ferritina y saturación de transferrina'
    : r.ferropenia ? (r.semanas === 'pocas' ? ': hierro intravenoso antes de la cirugía' : ': hierro oral o intravenoso antes de la cirugía')
    : ': pendiente de filiar la causa';
  return anemiaTitulo(r) + plan;
};
const ANEMIA_PLAN = {
  sinEstudio: 'Antes de tratar hay que saber si es ferropénica, que es entre el 40 y el 50 % de los casos: pedir <strong>ferritina y saturación de transferrina</strong> con la misma muestra. Ferritina por debajo de 100 ng/mL o saturación por debajo del 20 % bastan para considerarla ferropénica.',
  ferropenicaConTiempo: 'Con más de 4 semanas por delante, el <strong>hierro oral o intravenoso</strong> antes de la cirugía es razonable para subir la hemoglobina y reducir transfusiones (clase 2a). El oral es más barato y basta si hay tiempo y se tolera.',
  ferropenicaSinTiempo: 'Con menos de 4 semanas el hierro oral no alcanza a hacer efecto: si se va a tratar, <strong>intravenoso</strong> (clase 2a). La fórmula de Ganzoni, enlazada en esta misma pestaña, da la dosis total.',
  otraCausa: 'Sin ferropenia, buscar la otra causa antes de operar si el tiempo lo permite: enfermedad renal crónica, inflamación crónica, déficit de vitamina B12 o folato, pérdida digestiva oculta. La anemia no es un diagnóstico.',
  sinAnemia: 'No hay anemia que corregir.'
};
const fmtAnemia = r => {
  const plan = !r.anemia ? ANEMIA_PLAN.sinAnemia
    : !r.hayEstudio ? ANEMIA_PLAN.sinEstudio
    : r.ferropenia ? (r.semanas === 'pocas' ? ANEMIA_PLAN.ferropenicaSinTiempo : ANEMIA_PLAN.ferropenicaConTiempo)
    : ANEMIA_PLAN.otraCausa;
  const tranexamico = r.sangrado
    ? ' Con pérdida sanguínea prevista, el <strong>ácido tranexámico</strong> es razonable para reducir el sangrado intraoperatorio, las transfusiones y la propia anemia (clase 2a, nivel A).'
    : '';
  return `${anemiaTitulo(r)}. ${plan}${tranexamico} <span style="color:var(--ink-faint);font-size:12px;">Anemia según la OMS: menos de 13 g/dL en el varón y de 12 en la mujer. Hasta el 64 % de los pacientes quirúrgicos la tienen y la mayoría de las anemias se corrigen en 2 a 4 semanas, así que lo que decide es detectarla con tiempo. Incluso la leve es factor de riesgo independiente de morbilidad y mortalidad posoperatorias. Transfundir para "arreglar el número" antes de operar no es la respuesta: el umbral sigue siendo restrictivo (ACC/AHA 2024, sección 8.4).</span>`;
};

/* ===== Vigilancia de troponina posoperatoria (MINS) =====
   Guía ACC/AHA 2024, sección 9.1 y figura 6. Es la única escala de la sección que mira
   después de la cirugía, y está aquí por lo que dicen sus números: la lesión miocárdica tras
   cirugía no cardiaca ocurre en cerca del 20 % de los operados, su mortalidad a 30 días ronda
   el 10 %, y entre el 80 y el 90 % de los casos no da ningún síntoma ni signo isquémico. Es
   decir: si no se mide, no se ve. */
const MINS_PERFIL = {
  cv:       { label: 'Enfermedad cardiovascular conocida', cribar: true },
  sintomas: { label: 'Síntomas sugestivos de enfermedad cardiovascular', cribar: true },
  edad:     { label: '65 años o más con factores de riesgo cardiovascular', cribar: true },
  ninguno:  { label: 'Ninguno de los tres', cribar: false }
};
const MINS_TROPONINA = {
  pendiente: { label: 'Todavía no se ha medido' },
  normal:    { label: 'Normal' },
  silente:   { label: 'Elevada, sin síntomas ni cambios isquémicos' },
  isquemica: { label: 'Elevada, con síntomas o cambios en el electrocardiograma' }
};
function minsCompute(v) {
  const perfil = MINS_PERFIL[v.perfil];
  if (!perfil) return null;
  const elevado = v.riesgoCx === 'elevado';
  const cribar = elevado && perfil.cribar;
  return { cribar, elevado, perfil, troponina: v.troponina, basal: !!v.basal };
}
// En la nota pesa más el hallazgo que el plan: si la troponina ya volvió elevada, eso es lo
// que hay que leer de un vistazo, no que estaba previsto medirla.
const fragMins = r => {
  if (r.troponina === 'isquemica') return '<strong>Troponina posoperatoria elevada con datos de isquemia</strong>: infarto perioperatorio mientras no se demuestre lo contrario';
  if (r.troponina === 'silente') return '<strong>Lesión miocárdica tras cirugía no cardiaca</strong>: troponina elevada sin síntomas ni cambios isquémicos';
  if (r.troponina === 'normal') return '<strong>Troponina posoperatoria normal</strong> en la vigilancia de las 24 y 48 horas';
  return r.cribar
    ? '<strong>Vigilancia de troponina a las 24 y 48 horas</strong> tras la cirugía'
    : '<strong>Sin cribado de troponina posoperatorio</strong>';
};
const MINS_CONDUCTA = {
  pendiente: '',
  normal: ' Una troponina normal en las dos tomas cierra la vigilancia por este motivo.',
  silente: ' La troponina ya elevada sin síntomas ni cambios isquémicos es el caso típico, entre el 80 y el 90 % de todos: define <strong>lesión miocárdica tras cirugía no cardiaca</strong> si se presume origen isquémico y se descartan embolia pulmonar, ictus, sepsis e insuficiencia cardiaca descompensada. Triplica la mortalidad a 30 días aunque no duela nada. Hacer electrocardiograma, iniciar o ajustar el tratamiento médico dirigido por guías y <strong>citar a consulta</strong> para optimizar los factores de riesgo (clase 2a); el tratamiento antitrombótico puede considerarse (clase 2b).',
  isquemica: ' Con síntomas o cambios en el electrocardiograma ya no es solo vigilancia: es un infarto perioperatorio mientras no se demuestre lo contrario, con una mortalidad a 30 días cinco veces mayor. Electrocardiograma de inmediato y manejo como síndrome coronario agudo con cardiología, pesando el riesgo hemorrágico de la cirugía reciente.'
};
const minsPlan = r => r.cribar
  ? `<strong>Vigilancia de troponina a las 24 y 48 horas</strong> tras la cirugía, en el paciente de riesgo elevado con ${r.perfil.label.toLowerCase()} (clase 2b).${r.basal ? '' : ' Sin una troponina basal preoperatoria no se puede distinguir una elevación aguda de una crónica: conviene tenerla, o apoyarse en la curva de las dos tomas.'}`
  : `<strong>Sin cribado de troponina posoperatorio</strong>: ${r.elevado ? 'el paciente no cae en la población de la recomendación' : 'en cirugía de bajo riesgo no está indicado de rutina (clase 3, sin beneficio)'}, salvo que aparezcan signos o síntomas de isquemia.`;
const fmtMins = r => `${minsPlan(r)}${MINS_CONDUCTA[r.troponina] || ''} <span style="color:var(--ink-faint);font-size:12px;">La lesión miocárdica tras cirugía no cardiaca ocurre en cerca del 20 % de los operados y su mortalidad a 30 días ronda el 10 %, proporcional al pico de troponina (17 % en el cuartil más alto frente al 1 % en el más bajo). Sirve igual un ensayo convencional de cuarta generación o uno de alta sensibilidad (ACC/AHA 2024, sección 9.1 y figura 6).</span>`;

/* ===== Caprini (TEV) — organizado por categoría clínica, al estilo MDCalc ===== */
// Factores binarios (Sí/No), agrupados por categoría igual que en MDCalc; cada uno suma
// pts si está marcado.
const CAPRINI_RECENT = [ // Evento reciente (<1 mes)
  { key: 'majorSurgery1m', pts: 1, label: 'Cirugía mayor' },
  { key: 'chf1m', pts: 1, label: 'Insuficiencia cardiaca congestiva' },
  { key: 'sepsis1m', pts: 1, label: 'Sepsis' },
  { key: 'pneumonia1m', pts: 1, label: 'Neumonía' },
  { key: 'yeso', pts: 2, label: 'Inmovilización con férula o yeso' },
  { key: 'fractura', pts: 5, label: 'Fractura de cadera, pelvis o pierna' },
  { key: 'acv', pts: 5, label: 'ACV' },
  { key: 'trauma', pts: 5, label: 'Politraumatismo' },
  { key: 'lme', pts: 5, label: 'Lesión medular aguda con parálisis' }
];
const CAPRINI_VENOSO = [ // Enfermedad venosa o trastorno de coagulación
  { key: 'varices', pts: 1, label: 'Venas varicosas' },
  { key: 'piernashinch', pts: 1, label: 'Piernas hinchadas actualmente' },
  { key: 'accesovenoso', pts: 2, label: 'Acceso venoso central actual' },
  { key: 'tvptep', pts: 3, label: 'Historia de TVP/TEP' },
  { key: 'histfam', pts: 3, label: 'Historia familiar de trombosis' },
  { key: 'factorv', pts: 3, label: 'Factor V Leiden positivo' },
  { key: 'protrombina', pts: 3, label: 'Mutación de protrombina G20210A positiva' },
  { key: 'homocisteina', pts: 3, label: 'Homocisteína sérica elevada' },
  { key: 'lupico', pts: 3, label: 'Anticoagulante lúpico positivo' },
  { key: 'anticardiolipina', pts: 3, label: 'Anticuerpos anticardiolipina elevados' },
  { key: 'hit', pts: 3, label: 'Trombocitopenia inducida por heparina (HIT)' },
  { key: 'otratrombofilia', pts: 3, label: 'Otra trombofilia congénita o adquirida' }
];
const CAPRINI_HISTORIA = [ // Historia presente o pasada
  { key: 'eii', pts: 1, label: 'Enfermedad inflamatoria intestinal' },
  { key: 'imc25', pts: 1, label: 'IMC &gt; 25 kg/m²' },
  { key: 'iam', pts: 1, label: 'Infarto de miocardio agudo' },
  { key: 'epoc', pts: 1, label: 'EPOC' }
];
// Categoría propia del puntaje original, que faltaba: sin ella la paciente que toma un
// anticonceptivo o acaba de parir sale con menos puntos de los que le corresponden, y el
// usuario tenía que compensarlo a mano en "otros factores de riesgo".
const CAPRINI_MUJER = [
  { key: 'anticonceptivos', pts: 1, label: 'Anticonceptivos orales o terapia hormonal sustitutiva' },
  { key: 'embarazo', pts: 1, label: 'Embarazo o posparto de menos de 1 mes' },
  { key: 'abortos', pts: 1, label: 'Abortos de repetición o muerte fetal sin explicación' }
];
const ptsSpan = n => ` <span style="color:var(--ink-faint);font-size:12px;">(+${n} pt${n > 1 ? 's' : ''})</span>`;
const checkboxField = it => ({ name: it.key, id: 'vc-' + it.key, type: 'checkbox', label: it.label + ptsSpan(it.pts) });
function capriniFields() {
  return [
    { name: 'age', id: 'vc-age', type: 'select', label: 'Edad', shared: 'age',
      sharedOut: () => null, sharedIn: ageToCapriniPts, options: [
      { value: '0', label: '≤40 años (+0)', selected: true }, { value: '1', label: '41-60 años (+1)' },
      { value: '2', label: '61-74 años (+2)' }, { value: '3', label: '≥75 años (+3)' }
    ] },
    { name: 'surgery', id: 'vc-surgery', type: 'select', label: 'Tipo de cirugía', options: [
      { value: '0', label: 'Ninguna (+0)', selected: true }, { value: '1', label: 'Menor, &lt;45 min (+1)' },
      { value: '2', label: 'Mayor &gt;45 min, laparoscópica &gt;45 min, o artroscópica (+2)' },
      { value: '5', label: 'Artroplastia electiva de miembro inferior (+5)' }
    ] },
    { type: 'note', text: 'Evento reciente (&lt;1 mes)' },
    ...CAPRINI_RECENT.map(checkboxField),
    { type: 'note', text: 'Enfermedad venosa o trastorno de coagulación' },
    ...CAPRINI_VENOSO.map(checkboxField),
    { name: 'mobility', id: 'vc-mobility', type: 'select', label: 'Movilidad', options: [
      { value: '0', label: 'Normal, fuera de cama (+0)', selected: true },
      { value: '1', label: 'Paciente médico actualmente en reposo en cama (+1)' },
      { value: '2', label: 'Confinado a cama &gt;72 horas (+2)' }
    ] },
    { type: 'note', text: 'Historia presente o pasada' },
    ...CAPRINI_HISTORIA.map(checkboxField),
    { type: 'note', text: 'Solo en mujeres' },
    ...CAPRINI_MUJER.map(checkboxField),
    checkboxField({ key: 'malignancy', pts: 2, label: 'Neoplasia maligna presente o previa' }),
    checkboxField({ key: 'otherRisk', pts: 1, label: 'Otros factores de riesgo no listados' })
  ];
}
function capriniCompute(v) {
  let total = (+v.age) + (+v.surgery) + (+v.mobility);
  [...CAPRINI_RECENT, ...CAPRINI_VENOSO, ...CAPRINI_HISTORIA, ...CAPRINI_MUJER].forEach(it => { if (v[it.key]) total += it.pts; });
  if (v.malignancy) total += 2;
  if (v.otherRisk) total += 1;
  let cat, rec;
  if (total === 0) {
    cat = 'el más bajo'; rec = 'deambulación temprana y frecuente sola, o profilaxis mecánica (CNI o medias de compresión) durante la hospitalización.';
  } else if (total <= 4) {
    cat = 'bajo-moderado'; rec = 'profilaxis mecánica con CNI ± medias de compresión durante la hospitalización.';
  } else if (total <= 6) {
    cat = 'alto'; rec = 'CNI y considerar heparina a dosis bajas o HBPM, por 7-10 días en total.';
  } else if (total <= 8) {
    cat = 'alto'; rec = 'CNI más heparina a dosis bajas o HBPM, por 7-10 días en total.';
  } else {
    cat = 'el más alto'; rec = 'CNI más heparina a dosis bajas o HBPM, por 30 días en total.';
  }
  return { total, cat, rec };
}
const fragCaprini = r => `<strong>Caprini ${puntos(r.total)}</strong>, riesgo de TEV ${r.cat}`;
const fmtCaprini = r => `${fragCaprini(r)}. Se recomienda ${r.rec} <span style="color:var(--ink-faint);font-size:12px;">El umbral de "riesgo muy alto" varía por especialidad (≥5 cirugía general, ≥9-10 la mayoría de otros grupos, ≥10 artroplastia, ≥12 fractura de cadera); valorar siempre el riesgo de sangrado antes de indicar profilaxis farmacológica (Caprini 2005; MDCalc).</span>`;

/* ===== Puente de anticoagulación (protocolo PAUSE, CHEST 2022) =====
   Los intervalos de DOAC salen de las recomendaciones 22-25 de Douketis 2022: apixabán,
   edoxabán y rivaroxabán 1 día (riesgo hemorrágico bajo-moderado) o 2 días (alto), sin
   depender de la función renal; dabigatrán 1/2/2/4 días según riesgo y TFG ≥ o < 50. La
   recomendación en contra del puente es fuerte en fibrilación auricular y condicional en
   válvula mecánica, ETV y DOAC. */
const AC_VKA = { warfarina: 5, acenocumarol: 3, fenprocumon: 11 };
// CHEST 2022 da un rango para acenocumarol y fenprocumón, no una cifra exacta. El cálculo usa
// el extremo superior (el que deja al paciente seguro), pero se informa el rango: decir
// "11 días" sería más preciso de lo que la fuente sostiene.
const AC_RANGO = { acenocumarol: '2 a 3', fenprocumon: '10 a 12' };
const diasTexto = f => AC_RANGO[f] || null;
const AC_LABEL = {
  warfarina: 'warfarina', acenocumarol: 'acenocumarol', fenprocumon: 'fenprocumón',
  apixaban: 'apixabán', rivaroxaban: 'rivaroxabán', edoxaban: 'edoxabán', dabigatran: 'dabigatrán'
};
const AC_INDIC = {
  fa: { label: 'fibrilación auricular', fuerza: 'recomendación <strong>fuerte</strong> en contra del puente (certeza moderada, ensayo BRIDGE)' },
  valvula: { label: 'válvula cardiaca mecánica', fuerza: 'sugerencia en contra del puente' },
  etv: { label: 'enfermedad tromboembólica venosa como única indicación', fuerza: 'sugerencia en contra del puente' },
  // La recomendación de continuar sin interrumpir es específica de los antagonistas de vitamina
  // K: para un DOAC no existe, así que se declara aparte y se elige según el fármaco. Imprimir
  // la de los AVK junto a un "suspender apixabán" producía una nota que se contradice sola.
  dispositivo: {
    label: 'implante de marcapasos o desfibrilador',
    fuerza: 'recomendación fuerte a favor de <strong>continuar</strong> el antagonista de vitamina K, en vez de interrumpirlo y puentear',
    fuerzaNoVKA: 'sugerencia en contra del puente. La recomendación de continuar sin interrumpir el anticoagulante en el implante de dispositivos se estableció para los antagonistas de vitamina K, no para los anticoagulantes orales directos'
  },
  colonoscopia: { label: 'colonoscopia con polipectomía prevista', fuerza: 'sugerencia en contra del puente durante la interrupción' }
};
function puenteCompute(v) {
  const esVKA = v.farmaco in AC_VKA;
  const alto = v.sangrado === 'alto';
  const indBase = AC_INDIC[v.indicacion] || AC_INDIC.fa;
  // Con un fármaco que no es antagonista de vitamina K se usa el texto alternativo cuando la
  // indicación lo declara, para no citar una recomendación que no aplica a ese fármaco.
  const ind = (!esVKA && indBase.fuerzaNoVKA)
    ? { label: indBase.label, fuerza: indBase.fuerzaNoVKA }
    : indBase;

  // Riesgo hemorrágico mínimo: el procedimiento se puede hacer con el paciente anticoagulado,
  // así que la pregunta de cuántos días suspender no llega a plantearse.
  if (v.sangrado === 'minimo') {
    return { farmaco: AC_LABEL[v.farmaco], esVKA, continuar: true, dias: null, puente: false, minimo: true,
      reinicio: esVKA ? 'No aplica: el anticoagulante no se interrumpe.' : 'No aplica. Con un anticoagulante directo puede considerarse omitir la dosis del día del procedimiento para evitar el pico.',
      ind: indBase, alto: false, tfg: v.tfg, diasTexto: null };
  }

  // Marcapasos/DAI con antagonista de vitamina K: no se interrumpe.
  if (esVKA && v.indicacion === 'dispositivo') {
    return { farmaco: AC_LABEL[v.farmaco], esVKA, continuar: true, dias: null, puente: false,
      reinicio: 'No aplica: el anticoagulante no se interrumpe.', ind, alto, tfg: v.tfg, diasTexto: null };
  }

  let dias;
  if (esVKA) dias = AC_VKA[v.farmaco];
  else if (v.farmaco === 'dabigatran') {
    if (v.tfg === null || v.tfg === undefined) return null;
    dias = v.tfg >= 50 ? (alto ? 2 : 1) : (alto ? 4 : 2);
  } else dias = alto ? 2 : 1;

  const reinicio = esVKA
    ? 'Reiniciar 12 a 24 horas después de la cirugía, con hemostasia adecuada.'
    : (alto ? 'Reiniciar 48 a 72 horas después de la cirugía.' : 'Reiniciar alrededor de 24 horas después de la cirugía.');
  return { farmaco: AC_LABEL[v.farmaco], esVKA, continuar: false, dias, puente: false, reinicio, ind, alto, tfg: v.tfg, diasTexto: diasTexto(v.farmaco) };
}
const fragPuente = r => r.continuar
  ? `<strong>Continuar ${r.farmaco}</strong> sin interrupción, sin puente con heparina`
  : `<strong>Suspender ${r.farmaco} ${r.diasTexto || r.dias} día${r.dias > 1 ? 's' : ''} antes</strong>, sin puente con heparina`;
const fmtPuente = r => `${fragPuente(r)} (${r.minimo ? 'riesgo hemorrágico mínimo, ' : r.continuar ? '' : `riesgo hemorrágico del procedimiento ${r.alto ? 'alto' : 'bajo-moderado'}, `}indicación: ${r.ind.label}). ${r.reinicio} ${r.minimo ? 'Son los procedimientos que pueden hacerse con el paciente anticoagulado: dentales menores, cataratas, dermatológicos menores e implante de dispositivos.' : `Para esta indicación existe ${r.ind.fuerza}.`}` +
  `<span style="color:var(--ink-faint);font-size:12px;display:block;margin-top:8px;">El puente con HBPM queda para casos individualizados de riesgo trombótico muy alto, no como conducta por defecto: el puente sistemático multiplica el sangrado mayor sin reducir los eventos tromboembólicos. No medir anti-Xa de rutina (CHEST 2022).</span>`;

/* ===== DASI / MET (capacidad funcional) =====
   Tabla 5 de la guía ACC/AHA 2024, tomada de Hlatky MA, et al. Am J Cardiol.
   1989;64(10):651-654. La conversión a consumo de oxígeno es la del artículo original:
   VO2 pico (mL/kg/min) = 0.43 × DASI + 9.6, y 1 MET = 3.5 mL/kg/min. El umbral de mala
   capacidad funcional son 4 MET (guía 2024, sección 3.2). */
const DASI_ITEMS = [
  { key: 'cuidarse', pts: 2.75, label: '¿Puede cuidar de sí mismo (comer, vestirse, bañarse, usar el sanitario)?' },
  { key: 'caminarCasa', pts: 1.75, label: '¿Puede caminar bajo techo, por ejemplo dentro de su casa?' },
  { key: 'caminarCuadra', pts: 2.75, label: '¿Puede caminar una o dos cuadras en terreno plano?' },
  { key: 'escaleras', pts: 5.5, label: '¿Puede subir un piso de escaleras o caminar cuesta arriba?' },
  { key: 'correr', pts: 8, label: '¿Puede correr una distancia corta?' },
  { key: 'trabajoLigero', pts: 2.7, label: '¿Puede hacer trabajo ligero en casa (sacudir, lavar los platos)?' },
  { key: 'trabajoModerado', pts: 3.5, label: '¿Puede hacer trabajo moderado en casa (aspirar, barrer, cargar el mandado)?' },
  { key: 'trabajoPesado', pts: 8, label: '¿Puede hacer trabajo pesado en casa (tallar pisos, mover muebles)?' },
  { key: 'jardin', pts: 4.5, label: '¿Puede hacer trabajo de jardín (rastrillar, deshierbar, podar el césped)?' },
  { key: 'sexuales', pts: 5.25, label: '¿Puede tener relaciones sexuales?' },
  { key: 'recreativoModerado', pts: 6, label: '¿Puede hacer actividad recreativa moderada (golf, boliche, baile, tenis en dobles)?' },
  { key: 'deporteIntenso', pts: 7.5, label: '¿Puede practicar deportes intensos (natación, tenis individual, básquetbol, esquí)?' }
];
const DASI_MAX = DASI_ITEMS.reduce((s, i) => s + i.pts, 0); // 58.2
// La guía de 2024 define mala capacidad funcional como "menos de 4 MET O un DASI de 34 o
// menos" (nota al pie de la sección 4.3). Los dos criterios no coinciden: 4 MET por la fórmula
// de Hlatky equivalen a un DASI de apenas 10.2, así que hay una franja ancha (DASI de 11 a 34)
// que la fórmula daría por buena y el umbral de la guía por mala. Se informan ambos y, cuando
// discrepan, se dice explícitamente, en vez de elegir uno en silencio.
const DASI_CORTE = 34;
function dasiCompute(v) {
  const total = DASI_ITEMS.reduce((s, i) => s + (v[i.key] ? i.pts : 0), 0);
  const vo2 = 0.43 * total + 9.6;
  const mets = vo2 / 3.5;
  const buenaMet = mets >= 4;
  const buenaDasi = total > DASI_CORTE;
  return { total: Math.round(total * 100) / 100, vo2, mets, buenaMet, buenaDasi,
    buena: buenaMet && buenaDasi, discrepan: buenaMet !== buenaDasi };
}
const fragDasi = r => `<strong>DASI ${r.total} de ${DASI_MAX}</strong> (${r.mets.toFixed(1)} MET estimados), capacidad funcional ${r.buena ? 'conservada' : (r.discrepan ? 'en zona intermedia' : 'reducida')}`;
const fmtDasi = r => `${fragDasi(r)}. VO₂ pico estimado ${r.vo2.toFixed(1)} mL/kg/min. ${
  r.buena
    ? 'Cumple los dos criterios de la guía (4 MET o más y DASI mayor de 34): la ruta perioperatoria permite proceder sin estudios cardiacos adicionales aunque el riesgo calculado sea elevado.'
    : r.discrepan
      ? 'Los dos criterios de la guía discrepan en este paciente: alcanza 4 MET por la fórmula, pero su DASI es de 34 o menos, que la guía también cuenta como mala capacidad funcional. Conviene apoyarse en la evaluación clínica y en la pregunta de los dos pisos de escaleras antes de decidir.'
      : 'No alcanza ninguno de los dos umbrales: la capacidad funcional es mala y la ruta pasa a preguntar si un estudio adicional cambiaría el manejo.'
} <span style="color:var(--ink-faint);font-size:12px;">La guía define mala capacidad funcional como menos de 4 MET o un DASI de 34 o menos. Evaluarla de forma estructurada en cirugía de riesgo elevado es recomendación clase 2a. La pregunta de cabecera equivalente es si el paciente sube dos pisos de escaleras.</span>`;

/* ===== ARISCAT (complicaciones pulmonares posoperatorias) =====
   Canet J, et al. Anesthesiology. 2010;113(6):1338-1350. */
function ariscatCompute(v) {
  if (v.edad === null || v.edad === undefined) return null;
  const ptsEdad = v.edad <= 50 ? 0 : (v.edad <= 80 ? 3 : 16);
  const total = ptsEdad + (+v.spo2) + (v.infeccion ? 17 : 0) + (v.anemia ? 11 : 0) +
    (+v.incision) + (+v.duracion) + (v.emergencia ? 8 : 0);
  let cat, riesgo;
  if (total < 26) { cat = 'bajo'; riesgo = '1.6%'; }
  else if (total < 45) { cat = 'intermedio'; riesgo = '13.3%'; }
  else { cat = 'alto'; riesgo = '42.1%'; }
  return { total, cat, riesgo, ptsEdad };
}
const fragAriscat = r => `<strong>ARISCAT ${puntos(r.total)}</strong>, riesgo ${r.cat} de complicación pulmonar posoperatoria (${r.riesgo})`;
const fmtAriscat = r => `${fragAriscat(r)}. Predice el conjunto de insuficiencia respiratoria, infección respiratoria, derrame pleural, atelectasia, neumotórax, broncoespasmo y neumonitis por aspiración. <span style="color:var(--ink-faint);font-size:12px;">Puntos de corte de la cohorte de validación: &lt;26 bajo, 26-44 intermedio, ≥45 alto (Canet 2010).</span>`;

/* ===== STOP-BANG (apnea obstructiva del sueño) =====
   Chung F, et al. Anesthesiology. 2008;108(5):812-821. */
const STOPBANG_ITEMS = [
  { key: 's', label: '<strong>S</strong>noring: ¿ronca fuerte, más que al hablar o audible desde otra habitación?' },
  { key: 't', label: '<strong>T</strong>ired: ¿se siente cansado, fatigado o somnoliento durante el día?' },
  { key: 'o', label: '<strong>O</strong>bserved: ¿alguien ha observado que deja de respirar mientras duerme?' },
  { key: 'p', label: '<strong>P</strong>ressure: ¿tiene hipertensión arterial o está en tratamiento para ella?' },
  { key: 'b', label: '<strong>B</strong>MI: índice de masa corporal mayor de 35 kg/m²' },
  { key: 'a', label: '<strong>A</strong>ge: edad mayor de 50 años' },
  { key: 'n', label: '<strong>N</strong>eck: circunferencia del cuello mayor de 40 cm' },
  { key: 'g', label: '<strong>G</strong>ender: sexo masculino' }
];
function stopbangCompute(v) {
  const total = STOPBANG_ITEMS.reduce((s, i) => s + (v[i.key] ? 1 : 0), 0);
  let cat;
  if (total <= 2) cat = 'bajo';
  else if (total <= 4) cat = 'intermedio';
  else cat = 'alto';
  return { total, cat };
}
const fragStopbang = r => `<strong>STOP-BANG ${r.total} de 8</strong>, riesgo ${r.cat} de apnea obstructiva del sueño`;
const fmtStopbang = r => `${fragStopbang(r)}. ${r.total >= 5
  ? 'Con 5 puntos o más conviene avisar a anestesiología antes de la cirugía: son pacientes con vía aérea difícil más probable y sensibilidad aumentada a opioides y sedantes.'
  : 'Aun con riesgo bajo o intermedio, mantener precaución con opioides y sedantes si hay síntomas sugestivos.'} <span style="color:var(--ink-faint);font-size:12px;">Es una herramienta de cribado, no diagnóstica: el diagnóstico de apnea del sueño requiere polisomnografía (Chung 2008).</span>`;

/* ===== Apfel (náusea y vómito posoperatorios) =====
   Apfel CC, et al. Anesthesiology. 1999;91(3):693-700. */
const APFEL_RIESGO = ['10%', '21%', '39%', '61%', '79%'];
function apfelCompute(v) {
  const total = ['mujer', 'noFumador', 'antecedente', 'opioides'].reduce((s, k) => s + (v[k] ? 1 : 0), 0);
  return { total, riesgo: APFEL_RIESGO[total] };
}
const fragApfel = r => `<strong>Apfel ${r.total} de 4</strong>, riesgo de náusea y vómito posoperatorios ${r.riesgo}`;
const fmtApfel = r => `${fragApfel(r)}. ${r.total >= 2
  ? 'Con 2 factores o más se recomienda profilaxis antiemética multimodal: la estrategia habitual es un antiemético por cada factor de riesgo presente.'
  : 'Con 0 o 1 factor no suele hacer falta profilaxis de rutina; basta el tratamiento de rescate.'}`;

/* ===== Charlson (carga de comorbilidad) =====
   Charlson ME, et al. J Chronic Dis. 1987;40(5):373-383. La supervivencia estimada a 10 años
   usa la fórmula publicada 0.983^(e^(puntaje × 0.9)). */
const CHARLSON_1 = [
  { key: 'iam', label: 'Infarto de miocardio previo' },
  { key: 'icc', label: 'Insuficiencia cardiaca congestiva' },
  { key: 'vascular', label: 'Enfermedad vascular periférica' },
  { key: 'cerebrovascular', label: 'Enfermedad cerebrovascular (ACV o AIT)' },
  { key: 'demencia', label: 'Demencia' },
  { key: 'epoc', label: 'Enfermedad pulmonar crónica' },
  { key: 'conectivopatia', label: 'Enfermedad del tejido conectivo' },
  { key: 'ulcera', label: 'Enfermedad ulcerosa péptica' },
  { key: 'hepatoLeve', label: 'Hepatopatía leve' },
  { key: 'dm', label: 'Diabetes sin daño a órgano blanco' }
];
const CHARLSON_2 = [
  { key: 'hemiplejia', label: 'Hemiplejía' },
  { key: 'renal', label: 'Enfermedad renal moderada o grave' },
  { key: 'dmComplicada', label: 'Diabetes con daño a órgano blanco' },
  { key: 'tumor', label: 'Tumor sólido sin metástasis (diagnosticado en los últimos 5 años)' },
  { key: 'leucemia', label: 'Leucemia' },
  { key: 'linfoma', label: 'Linfoma' }
];
function charlsonCompute(v) {
  if (v.edad === null || v.edad === undefined) return null;
  let total = 0;
  CHARLSON_1.forEach(i => { if (v[i.key]) total += 1; });
  CHARLSON_2.forEach(i => { if (v[i.key]) total += 2; });
  if (v.hepatoGrave) total += 3;
  if (v.metastasico) total += 6;
  if (v.sida) total += 6;
  // Ajuste por edad: +1 punto por cada década a partir de los 50 años.
  const ptsEdad = v.edad < 50 ? 0 : Math.min(Math.floor((v.edad - 40) / 10), 4);
  total += ptsEdad;
  const superv = 100 * Math.pow(0.983, Math.exp(total * 0.9));
  return { total, ptsEdad, superv };
}
// Con puntajes altos la exponencial de la fórmula lleva la supervivencia por debajo de lo que
// el redondeo puede mostrar, y un "0%" literal diría más de lo que el índice puede sostener.
const survTexto = s => (s < 1 ? 'menos de 1%' : s.toFixed(0) + '%');
const fragCharlson = r => `<strong>Charlson ${puntos(r.total)}</strong> (incluye ${r.ptsEdad} por edad), supervivencia estimada a 10 años ${survTexto(r.superv)}`;
const fmtCharlson = r => `${fragCharlson(r)}. <span style="color:var(--ink-faint);font-size:12px;">La supervivencia procede de la fórmula publicada del índice y refleja la carga de comorbilidad, no el riesgo del procedimiento. En la valoración preoperatoria sirve para dimensionar cuánto beneficio puede esperar el paciente de una cirugía electiva (Charlson 1987).</span>`;

/* ===== Profilaxis antibiótica quirúrgica =====
   Agente, dosis y redosificación: Bratzler DW, et al. Surg Infect. 2013;14(1):73-156, tablas
   1 y 2. Momento y duración: OMS, Global guidelines for the prevention of surgical site
   infection, 2.a ed. 2018.

   Las dos fuentes no coinciden en todo y ahí está lo interesante. En el momento: ASHP dice
   dentro de los 60 minutos previos a la incisión (120 para vancomicina y quinolonas, que se
   pasan en una o dos horas) y la OMS dice dentro de los 120, sin diferencia entre darlo a los
   120 o a los 10. En la duración: ASHP, de 2013, acepta menos de 24 horas y hasta 48 en
   cardiotorácica "sin evidencia que lo sostenga"; la OMS, de 2018, recomienda con fuerza NO
   prolongarla tras terminar la operación. Se enseña lo segundo, que es lo más reciente y lo
   más fuerte, y se dice que la tabla de agentes es de 2013 y está en revisión. */
const PQX_DOSIS = {
  cefazolina:   { label: 'cefazolina', dosis: '2 g IV (3 g si pesa 120 kg o más)', redosis: 4 },
  cefuroxima:   { label: 'cefuroxima', dosis: '1.5 g IV', redosis: 4 },
  cefoxitina:   { label: 'cefoxitina', dosis: '2 g IV', redosis: 2 },
  cefotetan:    { label: 'cefotetán', dosis: '2 g IV', redosis: 6 },
  ampisulbactam:{ label: 'ampicilina-sulbactam', dosis: '3 g IV', redosis: 2 },
  metronidazol: { label: 'metronidazol', dosis: '500 mg IV', redosis: null },
  clindamicina: { label: 'clindamicina', dosis: '900 mg IV', redosis: 6 },
  vancomicina:  { label: 'vancomicina', dosis: '15 mg/kg IV', redosis: null, lenta: true },
  gentamicina:  { label: 'gentamicina', dosis: '5 mg/kg IV en dosis única', redosis: null },
  ciprofloxacino:{ label: 'ciprofloxacino', dosis: '400 mg IV', redosis: null, lenta: true },
  ertapenem:    { label: 'ertapenem', dosis: '1 g IV', redosis: null }
};
// De la tabla 2: primera opción y alternativa con alergia a betalactámicos. Las cirugías que
// no llevan profilaxis están en la tabla igual que las demás, y son la mitad del valor de
// consultarla: la limpia de mano, rodilla o pie, la de cabeza y cuello limpia y la
// colecistectomía laparoscópica electiva de bajo riesgo no la necesitan.
const PQX_CIRUGIA = {
  manoPie:      { label: 'Ortopédica limpia de mano, rodilla o pie, sin material protésico', agentes: [], alergia: [] },
  cuelloLimpia: { label: 'Cabeza y cuello limpia, sin prótesis', agentes: [], alergia: [] },
  biliarLapBajo:{ label: 'Colecistectomía laparoscópica electiva de bajo riesgo', agentes: [], alergia: [] },
  cardiaca:     { label: 'Cardiaca, incluido el implante de marcapasos o desfibrilador', agentes: ['cefazolina'], alergia: ['clindamicina'] , protesis: true },
  toracica:     { label: 'Torácica no cardiaca', agentes: ['cefazolina'], alergia: ['clindamicina'] },
  gastroduodenal:{ label: 'Gastroduodenal con entrada a la luz digestiva, incluida la bariátrica', agentes: ['cefazolina'], alergia: ['clindamicina', 'gentamicina'] },
  biliar:       { label: 'Vía biliar abierta, o laparoscópica de alto riesgo', agentes: ['cefazolina'], alergia: ['clindamicina', 'gentamicina'] },
  apendice:     { label: 'Apendicectomía por apendicitis no complicada', agentes: ['cefoxitina'], alergia: ['clindamicina', 'gentamicina'] },
  colorrectal:  { label: 'Colorrectal', agentes: ['cefazolina', 'metronidazol'], alergia: ['clindamicina', 'gentamicina'] },
  hernia:       { label: 'Hernioplastia o herniorrafia', agentes: ['cefazolina'], alergia: ['clindamicina'] },
  ortopedica:   { label: 'Columna, fractura de cadera, osteosíntesis o artroplastia', agentes: ['cefazolina'], alergia: ['clindamicina'] , protesis: true },
  neuro:        { label: 'Craneotomía electiva o derivación de líquido cefalorraquídeo', agentes: ['cefazolina'], alergia: ['clindamicina'] , protesis: true },
  cesarea:      { label: 'Cesárea', agentes: ['cefazolina'], alergia: ['clindamicina', 'gentamicina'] },
  histerectomia:{ label: 'Histerectomía vaginal o abdominal', agentes: ['cefazolina'], alergia: ['clindamicina', 'gentamicina'] },
  vascular:     { label: 'Vascular', agentes: ['cefazolina'], alergia: ['clindamicina'] , protesis: true },
  urologica:    { label: 'Urológica limpia, con o sin entrada a la vía urinaria', agentes: ['cefazolina'], alergia: ['clindamicina'] },
  cuelloCancer: { label: 'Cabeza y cuello limpia-contaminada por cáncer', agentes: ['cefazolina', 'metronidazol'], alergia: ['clindamicina'] }
};
function profilaxisQxCompute(v) {
  const cx = PQX_CIRUGIA[v.cirugia];
  if (!cx) return null;
  const claves = v.alergia ? cx.alergia : cx.agentes;
  const esquema = claves.map(k => PQX_DOSIS[k]);
  const lenta = esquema.some(a => a.lenta);
  // La redosificación la marca el agente de vida media más corta del esquema.
  const intervalos = esquema.map(a => a.redosis).filter(x => x);
  return {
    cirugia: cx.label,
    protesis: !!cx.protesis,
    sinProfilaxis: !esquema.length,
    esquema: esquema.map(a => `${a.label} ${a.dosis}`).join(' más '),
    minutos: lenta ? 120 : 60,
    redosis: intervalos.length ? Math.min(...intervalos) : null,
    alergia: !!v.alergia
  };
}
const fragProfilaxisQx = r => r.sinProfilaxis
  ? `<strong>Sin profilaxis antibiótica quirúrgica</strong> (${r.cirugia.toLowerCase()})`
  : `<strong>Profilaxis quirúrgica: ${r.esquema}</strong> en los ${r.minutos} minutos previos a la incisión`;
const fmtProfilaxisQx = r => r.sinProfilaxis
  ? `${fragProfilaxisQx(r)}. Esta cirugía no la lleva, y darla igual solo expone al paciente y selecciona resistencias. <span style="color:var(--ink-faint);font-size:12px;">Tabla 2 de ASHP 2013. Si hay infección activa, lo que corresponde es tratamiento, no profilaxis.</span>`
  : `${fragProfilaxisQx(r)}, para ${r.cirugia.toLowerCase()}${r.alergia ? ', con alergia a betalactámicos' : ''}. ${
      r.redosis ? `Redosificar a las ${r.redosis} horas si el procedimiento se alarga o hay sangrado abundante. ` : 'No requiere redosificación intraoperatoria. '
    }${r.protesis && r.alergia ? 'La otra alternativa en esta cirugía, cuando se implanta material y hay riesgo de SARM, es <strong>vancomicina 15 mg/kg</strong>, y entonces la ventana es de 120 minutos porque se pasa en una o dos horas. ' : ''}<strong>Suspender al terminar la operación</strong>: prolongarla después no reduce la infección de sitio quirúrgico (recomendación fuerte de la OMS), ni siquiera con drenajes o catéteres puestos. <span style="color:var(--ink-faint);font-size:12px;">Agente y dosis de la tabla 2 de ASHP/IDSA 2013, que tiene más de una década y está en revisión: contrastar con el protocolo y la resistencia local. El momento de los ${r.minutos} minutos combina ASHP (60, o 120 para vancomicina y quinolonas, que se pasan en una o dos horas) con la OMS, que recomienda darlo dentro de los 120 minutos previos y no encontró diferencia dentro de esa ventana.</span>`;

/* ===== Profilaxis de endocarditis infecciosa =====
   Delgado V, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J.
   2023;44(39):3948-4042: Tabla de recomendaciones 1 (cardiopatías), 2 (procedimientos),
   3 (intervenciones cardiacas) y Tabla 6 (régimen).

   Las dos preguntas son independientes y hay que acertar las dos: una cardiopatía de alto
   riesgo no justifica profilaxis ante cualquier procedimiento, y un procedimiento dental de
   riesgo no la justifica en cualquier paciente. Ahí está el error frecuente en los dos
   sentidos. Ojo con lo que cambió en 2023: en el paciente de alto riesgo, el procedimiento
   invasivo NO dental dejó de ser una clase III y pasó a ser un "puede considerarse" (IIb). */
const EI_CARDIOPATIA = {
  ninguna:   { label: 'Ninguna de las de riesgo', riesgo: 'no', texto: 'sin cardiopatía de riesgo' },
  previa:    { label: 'Endocarditis infecciosa previa', riesgo: 'alto', clase: 'clase 1', texto: 'endocarditis previa' },
  protesis:  { label: 'Prótesis valvular quirúrgica, o material usado para reparar una válvula', riesgo: 'alto', clase: 'clase 1', texto: 'prótesis o material de reparación valvular' },
  tavi:      { label: 'Prótesis aórtica o pulmonar implantada por catéter', riesgo: 'alto', clase: 'clase 1', texto: 'prótesis valvular por catéter' },
  congenita: { label: 'Congénita cianótica no tratada, o tratada con shunt, conducto o prótesis paliativa', riesgo: 'alto', clase: 'clase 1', texto: 'cardiopatía congénita de riesgo' },
  congenita6m: { label: 'Congénita reparada sin defecto residual, dentro de los primeros 6 meses', riesgo: 'alto', clase: 'clase 1', texto: 'cardiopatía congénita reparada hace menos de 6 meses' },
  dav:       { label: 'Dispositivo de asistencia ventricular', riesgo: 'alto', clase: 'clase 1', texto: 'dispositivo de asistencia ventricular' },
  cateterMT: { label: 'Reparación mitral o tricuspídea por catéter', riesgo: 'considerar', clase: 'clase 2a', texto: 'reparación valvular por catéter' },
  trasplante:{ label: 'Receptor de trasplante cardiaco', riesgo: 'puede', clase: 'clase 2b', texto: 'trasplante cardiaco' }
};
const EI_PROCEDIMIENTO = {
  dental:    { label: 'Dental de riesgo: extracción, cirugía oral, implante, endodoncia, raspado, o cualquier manipulación gingival o periapical' },
  dentalNo:  { label: 'Dental sin manipulación gingival ni periapical: radiografías, ortodoncia, anestesia en tejido no infectado' },
  invasivo:  { label: 'Invasivo no dental: respiratorio, digestivo, genitourinario, de piel o musculoesquelético' },
  cardiaco:  { label: 'Implante de prótesis valvular, injerto, oclusor o dispositivo cardiaco' }
};
function endocarditisCompute(v) {
  const card = EI_CARDIOPATIA[v.cardiopatia];
  const proc = EI_PROCEDIMIENTO[v.procedimiento];
  if (!card || !proc) return null;

  // La intervención cardiaca lleva profilaxis quirúrgica por sí misma, tenga el paciente la
  // cardiopatía que tenga: es prevención de la infección del material que se va a implantar.
  if (v.procedimiento === 'cardiaco') {
    return { veredicto: 'si', clase: 'clase 1', card, proc, cardiaca: true, alergia: v.alergia, anafilaxia: v.anafilaxia };
  }
  if (card.riesgo === 'no' || v.procedimiento === 'dentalNo') {
    return { veredicto: 'no', card, proc, cardiaca: false, alergia: v.alergia, anafilaxia: v.anafilaxia };
  }
  if (v.procedimiento === 'invasivo') {
    // Solo en el paciente de ALTO riesgo, y como "puede considerarse": la propia tabla aclara
    // que no aplica al riesgo intermedio ni a la población general.
    return card.riesgo === 'alto'
      ? { veredicto: 'puede', clase: 'clase 2b', card, proc, cardiaca: false, alergia: v.alergia, anafilaxia: v.anafilaxia }
      : { veredicto: 'no', card, proc, cardiaca: false, alergia: v.alergia, anafilaxia: v.anafilaxia };
  }
  // Dental de riesgo: manda la clase de la cardiopatía.
  const veredicto = card.riesgo === 'alto' ? 'si' : (card.riesgo === 'considerar' ? 'considerar' : 'puede');
  return { veredicto, clase: card.clase, card, proc, cardiaca: false, alergia: v.alergia, anafilaxia: v.anafilaxia };
}
const EI_VERBO = { si: 'Procede', considerar: 'Conviene considerar', puede: 'Puede considerarse', no: 'No procede' };
function eiRegimen(r) {
  if (r.cardiaca) {
    return 'Profilaxis quirúrgica según el protocolo del centro, dirigida a estafilococo. Añadir: cribado nasal de <em>S. aureus</em> antes de la cirugía cardiaca electiva o del implante valvular por catéter, para tratar a los portadores (clase 1), y eliminar los focos de sepsis dental al menos 2 semanas antes de implantar el material, salvo que el procedimiento sea urgente.';
  }
  if (!r.alergia) {
    return 'Dosis única 30 a 60 minutos antes: <strong>amoxicilina 2 g por vía oral</strong>. Si no tolera la vía oral, ampicilina 2 g IM o IV, o cefazolina o ceftriaxona 1 g IM o IV.';
  }
  return r.anafilaxia
    ? 'Dosis única 30 a 60 minutos antes, sin cefalosporinas por el antecedente de anafilaxia, angioedema o urticaria: <strong>azitromicina o claritromicina 500 mg</strong>, o doxiciclina 100 mg, por vía oral.'
    : 'Dosis única 30 a 60 minutos antes: <strong>cefalexina 2 g por vía oral</strong> (u otra cefalosporina oral de primera o segunda generación), azitromicina o claritromicina 500 mg, o doxiciclina 100 mg.';
}
const fragEndocarditis = r => r.veredicto === 'no'
  ? `<strong>No procede profilaxis de endocarditis</strong> (${r.card.texto})`
  : `<strong>${EI_VERBO[r.veredicto]} profilaxis de endocarditis</strong> (${r.cardiaca ? 'implante de material cardiaco' : r.card.texto}; ${r.clase})`;
const fmtEndocarditis = r => `${fragEndocarditis(r)}. ${r.veredicto === 'no'
  ? (r.card.riesgo === 'no'
      ? 'La profilaxis no está recomendada en el paciente que no tiene una de las cardiopatías de riesgo, sea cual sea el procedimiento (clase 3).'
      : 'La cardiopatía sí es de riesgo, pero este procedimiento no es de los que la justifican: la indicación son los procedimientos dentales con manipulación gingival o periapical.')
  : eiRegimen(r)} <span style="color:var(--ink-faint);font-size:12px;">Nunca clindamicina: la guía la retiró por el riesgo de infección por <em>Clostridioides difficile</em>. La profilaxis antibiótica no sustituye a la higiene dental y cutánea, que es la medida que más previene (ESC 2023).</span>`;

/* ===== Aclaramiento de creatinina (Cockcroft-Gault) =====
   Cockcroft DW, Gault MH. Nephron. 1976;16(1):31-41. Es la fórmula con la que se estudiaron y
   se etiquetaron los anticoagulantes orales directos, y la que usa el protocolo PAUSE para
   decidir el intervalo del dabigatrán, de modo que aquí no es intercambiable con una TFG
   estimada por CKD-EPI: esa se expresa por 1.73 m² de superficie corporal y responde a otra
   pregunta. */
function cockcroftCompute(v) {
  if (v.edad === null || v.edad === undefined || v.peso === null || v.peso === undefined
      || v.creatinina === null || v.creatinina === undefined || v.creatinina <= 0) return null;
  const bruto = ((140 - v.edad) * v.peso) / (72 * v.creatinina);
  const crcl = v.sexo === 'f' ? bruto * 0.85 : bruto;
  return { crcl: Math.round(crcl), sexo: v.sexo, edad: v.edad, peso: v.peso, creatinina: v.creatinina };
}
const fragCockcroft = r => `<strong>Aclaramiento de creatinina ${r.crcl} mL/min</strong> (Cockcroft-Gault)`;
const fmtCockcroft = r => `${fragCockcroft(r)} con ${r.peso} kg, ${r.edad} años y creatinina de ${r.creatinina} mg/dL. ${
  r.crcl >= 50
    ? 'Por encima de 50 mL/min el dabigatrán sigue el intervalo corto: 1 día si el riesgo hemorrágico es bajo o moderado y 2 si es alto.'
    : 'Por debajo de 50 mL/min el dabigatrán exige el intervalo largo: 2 días si el riesgo hemorrágico es bajo o moderado y 4 si es alto.'
} <span style="color:var(--ink-faint);font-size:12px;">Es la fórmula de las fichas técnicas de los anticoagulantes directos y del protocolo PAUSE, no intercambiable con la TFG estimada por CKD-EPI. Con obesidad sobreestima el aclaramiento (muchos centros usan peso ajustado) y con masa muscular muy baja lo sobreestima también, porque la creatinina depende de ella.</span>`;

/* ===== Fragilidad clínica =====
   Escala clínica de fragilidad de Rockwood (Rockwood K, et al. CMAJ. 2005;173(5):489-495).
   Las etiquetas están resumidas en español; la escala original y sus descriptores completos
   pertenecen a Dalhousie University y su uso formal requiere permiso. */
const FRAGILIDAD = {
  '1': { label: 'Muy en forma', riesgo: 'bajo' },
  '2': { label: 'En forma', riesgo: 'bajo' },
  '3': { label: 'Se maneja bien', riesgo: 'bajo' },
  '4': { label: 'Fragilidad muy leve', riesgo: 'intermedio' },
  '5': { label: 'Fragilidad leve', riesgo: 'intermedio' },
  '6': { label: 'Fragilidad moderada', riesgo: 'alto' },
  '7': { label: 'Fragilidad grave', riesgo: 'alto' },
  '8': { label: 'Fragilidad muy grave', riesgo: 'muy alto' },
  '9': { label: 'Enfermedad terminal', riesgo: 'muy alto' }
};
function fragilidadCompute(v) {
  const g = FRAGILIDAD[v.grado];
  return g ? { grado: v.grado, label: g.label, riesgo: g.riesgo } : null;
}
const fragFragilidad = r => `<strong>Fragilidad clínica ${r.grado} de 9</strong> (${r.label}), riesgo perioperatorio asociado ${r.riesgo}`;
const fmtFragilidad = r => `${fragFragilidad(r)}. ${+r.grado >= 5
  ? 'A partir del grado 5 la fragilidad predice de forma independiente mortalidad, complicaciones, delirium, estancia prolongada e institucionalización al alta. Conviene una valoración geriátrica integral y una conversación explícita sobre objetivos de la cirugía.'
  : 'Por debajo del grado 5 la fragilidad no añade riesgo perioperatorio sustancial por sí misma.'} <span style="color:var(--ink-faint);font-size:12px;">Se puntúa según la situación basal de dos semanas antes de la enfermedad actual, no según cómo está el paciente hoy en cama.</span>`;

/* ===== Delirium posoperatorio =====
   No es un puntaje validado: es una lista de factores predisponentes y precipitantes con
   respaldo consistente en la literatura perioperatoria y geriátrica. Se presenta como conteo
   de factores, igual que otras ayudas clínicas no numéricas de la app. */
const DELIRIUM_PRE = [
  { key: 'edad70', label: 'Edad ≥70 años' },
  { key: 'cognitivo', label: 'Deterioro cognitivo o demencia previos' },
  { key: 'delirioPrevio', label: 'Episodio previo de delirium' },
  { key: 'fragil', label: 'Fragilidad o dependencia funcional' },
  { key: 'sensorial', label: 'Déficit visual o auditivo no corregido' },
  { key: 'depresion', label: 'Depresión' },
  { key: 'alcohol', label: 'Consumo de alcohol de riesgo' },
  { key: 'comorbilidad', label: 'Comorbilidad múltiple o polifarmacia' }
];
const DELIRIUM_PRECIP = [
  { key: 'mayor', label: 'Cirugía mayor, cardiaca, vascular o de cadera' },
  { key: 'urgente', label: 'Cirugía urgente o de emergencia' },
  { key: 'anticolinergicos', label: 'Fármacos anticolinérgicos, benzodiacepinas o meperidina' },
  { key: 'dolor', label: 'Dolor mal controlado' },
  { key: 'metabolico', label: 'Alteración hidroelectrolítica, anemia o hipoxemia' },
  { key: 'infeccion', label: 'Infección activa' },
  { key: 'sondas', label: 'Sonda vesical, restricción física o inmovilidad' },
  { key: 'sueno', label: 'Privación de sueño o desorientación ambiental' }
];
function deliriumCompute(v) {
  const pre = DELIRIUM_PRE.reduce((s, i) => s + (v[i.key] ? 1 : 0), 0);
  const precip = DELIRIUM_PRECIP.reduce((s, i) => s + (v[i.key] ? 1 : 0), 0);
  const total = pre + precip;
  let cat;
  if (pre >= 3 || total >= 6) cat = 'alto';
  else if (total >= 3) cat = 'intermedio';
  else cat = 'bajo';
  return { pre, precip, total, cat };
}
const fragDelirium = r => `<strong>Riesgo ${r.cat} de delirium posoperatorio</strong> (${r.pre} factores predisponentes y ${r.precip} precipitantes)`;
const fmtDelirium = r => `${fragDelirium(r)}. ${r.cat === 'bajo'
  ? 'Mantener las medidas no farmacológicas básicas: orientación, movilización temprana, lentes y auxiliar auditivo puestos, higiene del sueño.'
  : 'Indicar un paquete de prevención no farmacológica multicomponente, que es lo único que ha demostrado reducir la incidencia: orientación repetida, movilización temprana, hidratación, control del dolor sin anticolinérgicos ni benzodiacepinas, lentes y auxiliar auditivo, y protección del sueño. Evitar antipsicóticos como profilaxis.'} <span style="color:var(--ink-faint);font-size:12px;">Ayuda clínica basada en factores de riesgo reconocidos; no es un puntaje numérico validado. Cuanto mayor sea la carga predisponente basal, menor es el estímulo precipitante que basta para desencadenar el delirium.</span>`;

/* ===== Dominios clínicos =====
   La pestaña Escalas llegó a 23 tarjetas en una rejilla plana ordenada por el día en que se
   escribió cada una, que no ayuda a quien busca cuál le sirve para este paciente. Cada escala
   declara a qué dominio pertenece y el motor de calculadoras las agrupa por él.

   El mismo descriptor dice en qué bloque de la nota cae su resultado: `bloqueNota` es 'riesgo'
   para las que estiman un riesgo, 'optimizacion' para las que dicen qué mejorar antes de
   operar, 'farmacos' para las que deciden una conducta con un fármaco (el puente, el
   aclaramiento que lo decide, y las dos profilaxis) y 'vigilancia' para lo que queda indicado
   después. Antes eso eran listas a mano en engine/vpo.js que había que acordarse de
   actualizar al añadir una escala. */
export const DOMINIOS = [
  { id: 'general',        label: 'Estado físico y optimización' },
  { id: 'cardiaco',       label: 'Riesgo cardiaco y capacidad funcional' },
  { id: 'pulmonar',       label: 'Riesgo pulmonar y vía aérea' },
  { id: 'antitrombotico', label: 'Trombosis y anticoagulación' },
  { id: 'antibiotico',    label: 'Profilaxis antibiótica' },
  { id: 'geriatrico',     label: 'Reserva, comorbilidad y delirium' },
  // Apfel va al final por lo mismo que va al final de la nota: es la única que no estima un
  // riesgo mayor, sino el confort de las primeras horas.
  { id: 'posoperatorio',  label: 'Confort posoperatorio' }
];

/* ===== Calculadoras ===== */
export const calculators = [
  {
    key: 'asa', title: 'Clasificación ASA', accent: '#5c4a73',
    subtitle: 'Estado físico preanestésico',
    dominio: 'general', bloqueNota: 'riesgo',
    fields: [
      { name: 'clase', id: 'va-clase', type: 'select', label: 'Clasificación ASA', shared: 'asa',
        sharedOut: v => ASA_ROMAN_TO_NUM[v], sharedIn: v => ASA_NUM_TO_ROMAN[v], options: [
        { value: 'I', label: 'I. Paciente sano' },
        { value: 'II', label: 'II. Enfermedad sistémica leve', selected: true },
        { value: 'III', label: 'III. Enfermedad sistémica grave' },
        { value: 'IV', label: 'IV. Amenaza constante para la vida' },
        { value: 'V', label: 'V. Moribundo, no se espera que sobreviva sin cirugía' },
        { value: 'VI', label: 'VI. Donante de órganos con muerte cerebral' }
      ] },
      { name: 'emergencia', id: 'va-emerg', type: 'checkbox', label: 'Cirugía de emergencia (agrega el sufijo E)' }
    ],
    compute(v) { return { clase: v.clase, e: v.emergencia }; },
    format: fmtAsa, fragment: fragAsa
  },
  {
    key: 'prehabilitacion', title: 'Prehabilitación', accent: '#3f6b52',
    subtitle: 'Qué cabe optimizar en las semanas que quedan',
    dominio: 'general', bloqueNota: 'optimizacion',
    fields: [
      { name: 'ventana', id: 'vpre-ventana', type: 'select', label: 'Tiempo hasta la cirugía', options:
        Object.keys(PREHAB_VENTANAS).map(k => ({ value: k, label: PREHAB_VENTANAS[k].label, selected: k === 'cuatro' })) },
      { type: 'note', text: 'Marca lo que este paciente tiene <strong>por optimizar</strong>. Lo que no quepa en la ventana no desaparece: cambia por lo que sí se puede hacer en ese tiempo.' },
      { name: 'tabaco', id: 'vpre-tabaco', type: 'checkbox', label: 'Fuma' },
      { name: 'anemia', id: 'vpre-anemia', type: 'checkbox', label: 'Anemia' },
      { name: 'glucemia', id: 'vpre-glucemia', type: 'checkbox', label: 'Diabetes o hiperglucemia' },
      { name: 'respiratorio', id: 'vpre-resp', type: 'checkbox', label: 'Asma o EPOC con tratamiento mejorable' },
      { name: 'alcohol', id: 'vpre-alcohol', type: 'checkbox', label: 'Consumo de alcohol de riesgo' },
      { name: 'fragilidad', id: 'vpre-fragilidad', type: 'checkbox', label: 'Fragilidad o desnutrición' }
    ],
    compute: prehabCompute,
    format: fmtPrehab, fragment: fragPrehab
  },
  {
    key: 'glucemia', title: 'Control glucémico perioperatorio', accent: '#966b35',
    subtitle: 'El objetivo, y qué hacer la mañana de la cirugía',
    dominio: 'general', bloqueNota: 'optimizacion',
    fields: [
      { name: 'glucosa', id: 'vgl-glucosa', type: 'number', required: false, label: 'Glucemia actual (mg/dL)', placeholder: 'ej. 240', row: 'a' },
      { name: 'hba1c', id: 'vgl-hba1c', type: 'number', step: '0.1', required: false, label: 'HbA1c de los últimos 3 meses (%)', placeholder: 'si se tiene', row: 'a' },
      { name: 'tratamiento', id: 'vgl-tratamiento', type: 'select', label: 'Tratamiento actual de la diabetes', options:
        Object.keys(GLUCEMIA_TRATAMIENTO).map(k => ({ value: k, label: GLUCEMIA_TRATAMIENTO[k].label, selected: k === 'orales' })) },
      { type: 'note', text: 'El objetivo perioperatorio es <strong>de 100 a 180 mg/dL</strong> antes, durante y después de la cirugía. Más estricto no mejora nada y provoca hipoglucemias.' }
    ],
    compute: glucemiaCompute,
    format: fmtGlucemia, fragment: fragGlucemia
  },
  {
    key: 'anemia', title: 'Anemia preoperatoria', accent: '#7c2d2d',
    subtitle: 'El factor de riesgo modificable con mejor rendimiento, si hay tiempo',
    dominio: 'general', bloqueNota: 'optimizacion',
    incompleteMsg: 'Completa la hemoglobina.',
    fields: [
      { name: 'hb', id: 'van-hb', type: 'number', step: '0.1', label: 'Hemoglobina (g/dL)', placeholder: 'ej. 10.4', row: 'a' },
      { name: 'sexo', id: 'van-sexo', type: 'select', label: 'Sexo', row: 'a', shared: 'sexo', options: [
        { value: 'm', label: 'Masculino', selected: true },
        { value: 'f', label: 'Femenino' }
      ] },
      { name: 'ferritina', id: 'van-ferritina', type: 'number', required: false, label: 'Ferritina (ng/mL)', placeholder: 'si se tiene', row: 'b' },
      { name: 'satTrans', id: 'van-sat', type: 'number', required: false, label: 'Saturación de transferrina (%)', placeholder: 'si se tiene', row: 'b' },
      { name: 'semanas', id: 'van-semanas', type: 'select', label: 'Tiempo hasta la cirugía', options: [
        { value: 'muchas', label: 'Más de 4 semanas', selected: true },
        { value: 'pocas', label: 'Menos de 4 semanas' }
      ] },
      { name: 'sangrado', id: 'van-sangrado', type: 'checkbox', label: 'Se prevé pérdida sanguínea significativa' }
    ],
    compute: anemiaCompute,
    format: fmtAnemia, fragment: fragAnemia
  },
  {
    key: 'leeindex', title: 'Índice de Lee (RCRI)', accent: '#3f6b52',
    subtitle: 'Índice de riesgo cardiaco revisado',
    dominio: 'cardiaco', bloqueNota: 'riesgo',
    fields: [
      { name: 'rf1', id: 'vl-rf1', type: 'checkbox', label: 'Cirugía de alto riesgo (intraperitoneal, intratorácica o vascular suprainguinal)' },
      { name: 'rf2', id: 'vl-rf2', type: 'checkbox', label: 'Cardiopatía isquémica (IAM previo, angina actual, uso de nitratos, prueba de esfuerzo positiva u ondas Q patológicas)' },
      { name: 'rf3', id: 'vl-rf3', type: 'checkbox', label: 'Insuficiencia cardiaca congestiva' },
      { name: 'rf4', id: 'vl-rf4', type: 'checkbox', label: 'Enfermedad cerebrovascular (ACV o AIT previos)' },
      { name: 'rf5', id: 'vl-rf5', type: 'checkbox', label: 'Diabetes tratada con insulina' },
      { name: 'rf6', id: 'vl-rf6', type: 'checkbox', label: 'Creatinina sérica preoperatoria &gt;2.0 mg/dL',
        shared: 'creatinina', sharedOut: () => null, sharedIn: creatDesde(2.0, true) }
    ],
    compute(v) {
      const n = ['rf1', 'rf2', 'rf3', 'rf4', 'rf5', 'rf6'].reduce((s, k) => s + (v[k] ? 1 : 0), 0);
      const idx = Math.min(n, 3);
      return { n, cls: LEE_CLASS[idx], risk: LEE_RISK[idx] };
    },
    format: fmtLee, fragment: fragLee
  },
  {
    key: 'guptamica', title: 'Gupta-MICA (cardiaco)', accent: '#8c3a34',
    subtitle: 'Riesgo de infarto de miocardio o paro cardiaco perioperatorio',
    dominio: 'cardiaco', bloqueNota: 'riesgo',
    incompleteMsg: 'Completa la edad y el resto de los campos.',
    fields: [
      { name: 'age', id: 'vm-age', type: 'number', label: 'Edad (años)', placeholder: 'ej. 65', row: 'a', shared: 'age' },
      { name: 'asa', id: 'vm-asa', type: 'select', label: 'Clase ASA', row: 'a', shared: 'asa', options: [
        { value: '1', label: 'I' }, { value: '2', label: 'II' }, { value: '3', label: 'III', selected: true }, { value: '4', label: 'IV' }, { value: '5', label: 'V' }
      ] },
      { name: 'func', id: 'vm-func', type: 'select', label: 'Estado funcional', row: 'b', shared: 'func', options: [
        { value: 'independent', label: 'Independiente', selected: true },
        { value: 'partial', label: 'Parcialmente dependiente' },
        { value: 'total', label: 'Totalmente dependiente' }
      ] },
      { name: 'creat', id: 'vm-creat', type: 'checkbox', label: 'Creatinina preoperatoria ≥1.5 mg/dL', row: 'b',
        shared: 'creatinina', sharedOut: () => null, sharedIn: creatDesde(1.5, false) },
      { name: 'surg', id: 'vm-surg', type: 'select', label: 'Tipo de cirugía', shared: 'surg', options: surgeryOptions() }
    ],
    compute(v) {
      if (v.age === null || v.age === undefined) return null;
      const L = -5.25 + 0.02 * v.age + MICA_ASA[v.asa] + (v.creat ? 0.61 : 0) + MICA_FUNC[v.func] + MICA_SURGERY_COEF[v.surg];
      const funcLabel = { independent: 'independiente', partial: 'parcialmente dependiente', total: 'totalmente dependiente' }[v.func];
      return { pct: logit100(L), asa: v.asa, age: v.age, creat: v.creat, funcLabel, surg: v.surg };
    },
    format: fmtGuptaMica, fragment: fragGuptaMica
  },
  {
    key: 'dasi', title: 'DASI / MET', accent: '#3f6b52',
    subtitle: 'Capacidad funcional, el paso 4 de la ruta perioperatoria',
    dominio: 'cardiaco', bloqueNota: 'riesgo',
    fields: [
      { type: 'note', text: 'Marca solo las actividades que el paciente <strong>sí</strong> puede hacer. El umbral de mala capacidad funcional son 4 MET.' },
      ...DASI_ITEMS.map(i => ({ name: i.key, id: 'vdasi-' + i.key, type: 'checkbox', label: i.label }))
    ],
    compute: dasiCompute,
    format: fmtDasi, fragment: fragDasi
  },
  {
    key: 'mins', title: 'Vigilancia de troponina posoperatoria', accent: '#8c3a34',
    subtitle: 'Lesión miocárdica tras cirugía no cardiaca: a quién medirla y qué hacer',
    dominio: 'cardiaco', bloqueNota: 'vigilancia',
    fields: [
      { name: 'riesgoCx', id: 'vmins-riesgo', type: 'select', label: 'Riesgo del procedimiento', row: 'a', options: [
        { value: 'elevado', label: 'Elevado (1 % o más de evento cardiovascular mayor)', selected: true },
        { value: 'bajo', label: 'Bajo (menos de 1 %)' }
      ] },
      { name: 'perfil', id: 'vmins-perfil', type: 'select', label: 'Perfil del paciente', options:
        Object.keys(MINS_PERFIL).map(k => ({ value: k, label: MINS_PERFIL[k].label, selected: k === 'cv' })) },
      { name: 'basal', id: 'vmins-basal', type: 'checkbox', label: 'Hay una troponina basal preoperatoria' },
      { name: 'troponina', id: 'vmins-troponina', type: 'select', label: 'Troponina posoperatoria', options:
        Object.keys(MINS_TROPONINA).map(k => ({ value: k, label: MINS_TROPONINA[k].label, selected: k === 'pendiente' })) },
      { type: 'note', text: tablaRiesgoHTML(RIESGO_QUIRURGICO) },
      { type: 'note', text: 'Entre el 80 y el 90 % de estos pacientes <strong>no tienen síntomas</strong>: el dolor de la herida, la analgesia y la anestesia los enmascaran. Si no se mide, no se ve.' }
    ],
    compute: minsCompute,
    format: fmtMins, fragment: fragMins
  },
  {
    key: 'detsky', title: 'Detsky (índice modificado)', accent: '#3d5a73',
    subtitle: 'Índice multifactorial de riesgo cardiaco',
    dominio: 'cardiaco', bloqueNota: 'riesgo',
    incompleteMsg: 'Elige el tipo de cirugía: sin ella, el puntaje de Detsky no se traduce en un riesgo.',
    fields: [
      // Paso 1 del artículo. Sin valor por defecto a propósito: el mismo puntaje es 1.8 % en
      // cirugía menor y 14 % en vascular, así que no hay una elección neutra.
      { name: 'cirugia', id: 'vd-cirugia', type: 'select', label: 'Tipo de cirugía (Tabla 2 del artículo)', options: [
        { value: '', label: 'Elige el tipo de cirugía', selected: true },
        ...Object.entries(DETSKY_PRETEST).map(([value, c]) => ({ value, label: `${c.label}${c.ej ? ` (${c.ej})` : ''}: ${c.p}%` }))
      ] },
      { name: 'mi', id: 'vd-mi', type: 'select', label: 'Infarto de miocardio', options: [
        { value: '0', label: 'Ninguno', selected: true }, { value: '10', label: 'En los últimos 6 meses (10 pt)' }, { value: '5', label: 'Hace más de 6 meses (5 pt)' }
      ] },
      // "CCS angina class 3 or 4 in the two weeks prior to the planned surgery" (p. 2131).
      { name: 'angina', id: 'vd-angina', type: 'select', label: 'Angina en las 2 semanas previas (Canadian Cardiovascular Society)', options: [
        { value: '0', label: 'Ninguna / clase I-II', selected: true }, { value: '10', label: 'Clase III: al caminar 1-2 cuadras o subir un piso (10 pt)' }, { value: '20', label: 'Clase IV: con cualquier actividad física (20 pt)' }
      ] },
      { name: 'unstable', id: 'vd-unstable', type: 'checkbox', label: 'Angina inestable en los últimos 3 meses (10 pt, se suma a la clase CCS)' },
      { type: 'note', text: 'Angina inestable según el artículo: en crescendo sobre un patrón estable, síndrome de insuficiencia coronaria, de reciente inicio (último mes) con esfuerzo mínimo, o en reposo y también con esfuerzo mínimo. La angina variante (Prinzmetal) no cuenta.' },
      // Reciente: con radiografía. Remoto: basta una historia convincente (p. 2131-2132).
      { name: 'edema', id: 'vd-edema', type: 'select', label: 'Edema pulmonar alveolar', options: [
        { value: '0', label: 'Nunca', selected: true }, { value: '10', label: 'En la última semana, documentado en radiografía (10 pt)' }, { value: '5', label: 'Alguna vez antes, aunque sea por historia clínica (5 pt)' }
      ] },
      { name: 'as', id: 'vd-as', type: 'checkbox', label: 'Sospecha de estenosis aórtica crítica, al grado de enviar a cateterismo por ella (20 pt)' },
      { name: 'arrhythmia', id: 'vd-arrhythmia', type: 'checkbox', label: 'Ritmo distinto al sinusal, o sinusal con extrasístoles auriculares, en el último ECG preoperatorio (5 pt)' },
      // La Tabla 1 dice "more than 5 ventricular premature beats at any time prior to surgery"
      // sin "por minuto", pero el caso 2 del artículo cita la variable como "more than five VPBs
      // per minute at any time prior to surgery", que es la definición de Goldman de la que
      // viene. El texto añade que cuenta el antecedente de TV o FV (p. 2132).
      { name: 'pvcs', id: 'vd-pvcs', type: 'checkbox', label: 'Más de 5 extrasístoles ventriculares por minuto en cualquier momento antes de la cirugía, o antecedente de TV o FV (5 pt)' },
      { name: 'poorstatus', id: 'vd-poorstatus', type: 'checkbox', label: 'Mal estado médico general (5 pt)' },
      { type: 'note', text: 'Mal estado general (criterios de Goldman): PaO₂ &lt;60 mmHg, PaCO₂ &gt;50 mmHg, K⁺ &lt;3.0 mEq/L, HCO₃⁻ &lt;20 mEq/L, BUN &gt;50 mg/dL, creatinina &gt;3 mg/dL, AST anormal, signos de hepatopatía crónica, o postrado en cama por causas no cardiacas.' },
      // El texto dice "70 years old or older" y la Tabla 1 "Age over 70": manda el texto.
      { name: 'age70', id: 'vd-age70', type: 'checkbox', label: 'Edad de 70 años o más (5 pt)', shared: 'age', sharedOut: () => null, sharedIn: ageAtLeast70 },
      { name: 'emergency', id: 'vd-emergency', type: 'checkbox', label: 'Cirugía de emergencia: no da tiempo de optimizar el manejo médico (10 pt)' }
    ],
    compute(v) {
      const cirugia = DETSKY_PRETEST[v.cirugia];
      if (!cirugia) return null;
      const score = (+v.mi) + (+v.angina) + (v.unstable ? 10 : 0) + (+v.edema) + (v.as ? 20 : 0) +
        (v.arrhythmia ? 5 : 0) + (v.pvcs ? 5 : 0) + (v.poorstatus ? 5 : 0) + (v.age70 ? 5 : 0) + (v.emergency ? 10 : 0);
      const rv = detskyRV(score);
      return {
        score, cirugia: v.cirugia, cirugiaLabel: cirugia.label, pretest: cirugia.p, rv,
        min: probPosterior(cirugia.p, rv.min),
        max: rv.max === null ? null : probPosterior(cirugia.p, rv.max)
      };
    },
    format: fmtDetsky, fragment: fragDetsky
  },
  {
    key: 'ariscat', title: 'ARISCAT (riesgo pulmonar)', accent: '#8c3a34',
    subtitle: 'Complicaciones pulmonares posoperatorias',
    dominio: 'pulmonar', bloqueNota: 'riesgo',
    incompleteMsg: 'Completa la edad y el resto de los campos.',
    fields: [
      { name: 'edad', id: 'var-edad', type: 'number', label: 'Edad (años)', placeholder: 'ej. 65', row: 'a', shared: 'age' },
      { name: 'spo2', id: 'var-spo2', type: 'select', numeric: true, label: 'SpO₂ preoperatoria (aire ambiente)', row: 'a', options: [
        { value: '0', label: '≥96% (+0)', selected: true },
        { value: '8', label: '91-95% (+8)' },
        { value: '24', label: '≤90% (+24)' }
      ] },
      { name: 'infeccion', id: 'var-infeccion', type: 'checkbox', label: 'Infección respiratoria en el último mes (+17)' },
      { name: 'anemia', id: 'var-anemia', type: 'checkbox', label: 'Anemia preoperatoria, hemoglobina ≤10 g/dL (+11)' },
      { name: 'incision', id: 'var-incision', type: 'select', numeric: true, label: 'Incisión quirúrgica', options: [
        { value: '0', label: 'Periférica (+0)', selected: true },
        { value: '15', label: 'Abdominal alta (+15)' },
        { value: '24', label: 'Intratorácica (+24)' }
      ] },
      { name: 'duracion', id: 'var-duracion', type: 'select', numeric: true, label: 'Duración prevista de la cirugía', options: [
        { value: '0', label: 'Menos de 2 horas (+0)', selected: true },
        { value: '16', label: 'De 2 a 3 horas (+16)' },
        { value: '23', label: 'Más de 3 horas (+23)' }
      ] },
      { name: 'emergencia', id: 'var-emergencia', type: 'checkbox', label: 'Procedimiento de emergencia (+8)' }
    ],
    compute: ariscatCompute,
    format: fmtAriscat, fragment: fragAriscat
  },
  {
    key: 'guptaprf', title: 'Gupta Score (falla respiratoria)', accent: '#8c3a34',
    subtitle: 'Riesgo de ventilación mecánica &gt;48 h o intubación no planeada',
    dominio: 'pulmonar', bloqueNota: 'riesgo',
    incompleteMsg: 'Completa la edad y el resto de los campos.',
    fields: [
      { name: 'age', id: 'vg-age', type: 'number', label: 'Edad (años)', placeholder: 'ej. 65', row: 'a', shared: 'age' },
      { name: 'asa', id: 'vg-asa', type: 'select', numeric: false, label: 'Clase ASA', row: 'a', shared: 'asa', options: [
        { value: '1', label: 'I' }, { value: '2', label: 'II' }, { value: '3', label: 'III', selected: true }, { value: '4', label: 'IV' }, { value: '5', label: 'V' }
      ] },
      { name: 'func', id: 'vg-func', type: 'select', label: 'Estado funcional', row: 'b', shared: 'func', options: [
        { value: 'independent', label: 'Independiente', selected: true },
        { value: 'partial', label: 'Parcialmente dependiente' },
        { value: 'total', label: 'Totalmente dependiente' }
      ] },
      { name: 'sepsis', id: 'vg-sepsis', type: 'select', label: 'Estado séptico preoperatorio', row: 'b', options: [
        // El valor por defecto es "Ninguno", que es la situación del paciente que llega a una
        // valoración preoperatoria programada. Abrir la escala con SIRS preseleccionado sumaba
        // 0.78 al logit y mostraba un riesgo inflado a quien solo leyera el número de entrada.
        { value: 'none', label: 'Ninguno', selected: true },
        { value: 'sirs', label: 'SIRS' },
        { value: 'sepsis', label: 'Sepsis' },
        { value: 'shock', label: 'Choque séptico' }
      ] },
      // Marcada por defecto: quien abre esta escala en una consulta de valoración está viendo
      // una cirugía programada. Sin marcar, el modelo no aplica el -0.5739 de la cirugía
      // electiva y el riesgo de entrada sale inflado.
      { name: 'electiva', id: 'vg-electiva', type: 'checkbox', checked: true, label: 'Cirugía electiva (no urgente/emergencia)' },
      { name: 'surg', id: 'vg-surg', type: 'select', label: 'Tipo de cirugía', shared: 'surg', options: surgeryOptions() }
    ],
    compute(v) {
      if (v.age === null || v.age === undefined) return null;
      const L = -1.7397 + PRF_FUNC[v.func] + PRF_ASA[v.asa] + PRF_SEPSIS[v.sepsis] + (v.electiva ? -0.5739 : 0) + PRF_SURGERY_COEF[v.surg];
      const funcLabel = { independent: 'independiente', partial: 'parcialmente dependiente', total: 'totalmente dependiente' }[v.func];
      return { pct: logit100(L), asa: v.asa, funcLabel, sepsis: v.sepsis, electiva: v.electiva, surg: v.surg };
    },
    format: fmtGuptaPrf, fragment: fragGuptaPrf
  },
  {
    key: 'stopbang', title: 'STOP-BANG', accent: '#5c4a73',
    subtitle: 'Cribado de apnea obstructiva del sueño',
    dominio: 'pulmonar', bloqueNota: 'riesgo',
    fields: STOPBANG_ITEMS.map(i => ({ name: i.key, id: 'vsb-' + i.key, type: 'checkbox', label: i.label })),
    compute: stopbangCompute,
    format: fmtStopbang, fragment: fragStopbang
  },
  {
    key: 'caprini', title: 'Caprini (riesgo de TEV)', accent: '#966b35',
    subtitle: 'Tromboprofilaxis perioperatoria',
    dominio: 'antitrombotico', bloqueNota: 'riesgo',
    fields: capriniFields(),
    compute: capriniCompute,
    format: fmtCaprini, fragment: fragCaprini
  },
  {
    key: 'cockcroft', title: 'Aclaramiento de creatinina', accent: '#3f6b52',
    subtitle: 'Cockcroft-Gault, el que decide el intervalo del dabigatrán',
    dominio: 'antitrombotico', bloqueNota: 'farmacos',
    incompleteMsg: 'Completa edad, peso y creatinina.',
    fields: [
      { name: 'edad', id: 'vcg-edad', type: 'number', label: 'Edad (años)', placeholder: 'ej. 75', row: 'a', shared: 'age' },
      { name: 'sexo', id: 'vcg-sexo', type: 'select', label: 'Sexo', row: 'a', shared: 'sexo', options: [
        { value: 'm', label: 'Masculino', selected: true },
        { value: 'f', label: 'Femenino' }
      ] },
      { name: 'peso', id: 'vcg-peso', type: 'number', label: 'Peso (kg)', placeholder: 'ej. 70', row: 'b', shared: 'peso' },
      { name: 'creatinina', id: 'vcg-creatinina', type: 'number', step: '0.01', label: 'Creatinina sérica (mg/dL)', placeholder: 'ej. 1.2', row: 'b', shared: 'creatinina' },
      { type: 'note', text: 'Fórmula: (140 − edad) × peso en kg / (72 × creatinina), × 0.85 si es mujer.' }
    ],
    compute: cockcroftCompute,
    format: fmtCockcroft, fragment: fragCockcroft
  },
  {
    key: 'puenteac', title: 'Puente de anticoagulación', accent: '#3d5a73',
    subtitle: 'Cuántos días suspender y si procede puentear',
    dominio: 'antitrombotico', bloqueNota: 'farmacos',
    incompleteMsg: 'Con dabigatrán hace falta el aclaramiento de creatinina.',
    fields: [
      { name: 'farmaco', id: 'vp-farmaco', type: 'select', label: 'Anticoagulante', options: [
        { value: 'warfarina', label: 'Warfarina', selected: true },
        { value: 'acenocumarol', label: 'Acenocumarol' },
        { value: 'fenprocumon', label: 'Fenprocumón' },
        { value: 'apixaban', label: 'Apixabán' },
        { value: 'rivaroxaban', label: 'Rivaroxabán' },
        { value: 'edoxaban', label: 'Edoxabán' },
        { value: 'dabigatran', label: 'Dabigatrán' }
      ] },
      { name: 'sangrado', id: 'vp-sangrado', type: 'select', label: 'Riesgo hemorrágico del procedimiento', row: 'a', options: [
        { value: 'bajo', label: 'Bajo o moderado', selected: true },
        { value: 'alto', label: 'Alto' },
        { value: 'minimo', label: 'Mínimo' }
      ] },
      { name: 'tfg', id: 'vp-tfg', type: 'number', label: 'Aclaramiento de creatinina (mL/min)', placeholder: 'ej. 60', row: 'a', required: false },
      { name: 'indicacion', id: 'vp-indicacion', type: 'select', label: 'Indicación de la anticoagulación', options: [
        { value: 'fa', label: 'Fibrilación auricular', selected: true },
        { value: 'valvula', label: 'Válvula cardiaca mecánica' },
        { value: 'etv', label: 'Enfermedad tromboembólica venosa' },
        { value: 'dispositivo', label: 'Implante de marcapasos o desfibrilador' },
        { value: 'colonoscopia', label: 'Colonoscopia con polipectomía prevista' }
      ] },
      { type: 'note', text: tablaRiesgoHTML(RIESGO_HEMORRAGICO) },
      { type: 'note', text: 'El aclaramiento solo cambia el resultado con dabigatrán: es el único DOAC cuyo intervalo depende de la función renal. Los demás usan 1 día si el riesgo hemorrágico es bajo o moderado y 2 si es alto. Si no lo tienes, la escala <strong>Aclaramiento de creatinina</strong> de esta misma pestaña lo calcula con Cockcroft-Gault, que es la fórmula que usa este protocolo.' }
    ],
    compute: puenteCompute,
    format: fmtPuente, fragment: fragPuente
  },
  {
    key: 'profilaxisqx', title: 'Profilaxis antibiótica quirúrgica', accent: '#6b5335',
    subtitle: 'Qué antibiótico, cuándo, y hasta cuándo',
    dominio: 'antibiotico', bloqueNota: 'farmacos',
    fields: [
      { name: 'cirugia', id: 'vpq-cirugia', type: 'select', label: 'Cirugía prevista',
        options: Object.keys(PQX_CIRUGIA).map(k => ({ value: k, label: PQX_CIRUGIA[k].label, selected: k === 'colorrectal' })) },
      { name: 'alergia', id: 'vpq-alergia', type: 'checkbox', label: 'Alergia a betalactámicos' },
      { type: 'note', text: 'El error frecuente no es olvidar la dosis previa, sino <strong>prolongarla después</strong>: la profilaxis se suspende al terminar la operación, tenga el paciente drenajes o no.' }
    ],
    compute: profilaxisQxCompute,
    format: fmtProfilaxisQx, fragment: fragProfilaxisQx
  },
  {
    key: 'endocarditis', title: 'Profilaxis de endocarditis', accent: '#7c2d2d',
    subtitle: 'Hay que acertar las dos preguntas: qué cardiopatía y qué procedimiento',
    dominio: 'antibiotico', bloqueNota: 'farmacos',
    fields: [
      { name: 'cardiopatia', id: 'vei-cardiopatia', type: 'select', label: 'Cardiopatía del paciente',
        options: Object.keys(EI_CARDIOPATIA).map(k => ({ value: k, label: EI_CARDIOPATIA[k].label, selected: k === 'ninguna' })) },
      { name: 'procedimiento', id: 'vei-procedimiento', type: 'select', label: 'Procedimiento previsto',
        options: Object.keys(EI_PROCEDIMIENTO).map(k => ({ value: k, label: EI_PROCEDIMIENTO[k].label, selected: k === 'dental' })) },
      { name: 'alergia', id: 'vei-alergia', type: 'checkbox', label: 'Alergia a penicilina o ampicilina' },
      { name: 'anafilaxia', id: 'vei-anafilaxia', type: 'checkbox', label: 'Con anafilaxia, angioedema o urticaria (contraindica también las cefalosporinas)' },
      { type: 'note', text: 'La guía de 2023 cambió un punto que mucha gente da por sabido: en el paciente de <strong>alto riesgo</strong>, el procedimiento invasivo <strong>no dental</strong> ya no es una clase 3, sino un "puede considerarse". No aplica al riesgo intermedio ni a la población general.' }
    ],
    compute: endocarditisCompute,
    format: fmtEndocarditis, fragment: fragEndocarditis
  },
  {
    key: 'fragilidad', title: 'Fragilidad clínica', accent: '#4a5c73',
    subtitle: 'Situación basal previa a la enfermedad actual',
    dominio: 'geriatrico', bloqueNota: 'riesgo',
    fields: [
      { name: 'grado', id: 'vfr-grado', type: 'select', label: 'Grado', options: Object.keys(FRAGILIDAD).map(k => ({
        value: k, label: `${k}. ${FRAGILIDAD[k].label}`, selected: k === '3'
      })) },
      { type: 'note', text: 'Se puntúa según cómo estaba el paciente <strong>dos semanas antes</strong> de la enfermedad actual, no según cómo está hoy en cama.' }
    ],
    compute: fragilidadCompute,
    format: fmtFragilidad, fragment: fragFragilidad
  },
  {
    key: 'charlson', title: 'Índice de Charlson', accent: '#7c2d2d',
    subtitle: 'Carga de comorbilidad ajustada por edad',
    dominio: 'geriatrico', bloqueNota: 'riesgo',
    incompleteMsg: 'Completa la edad.',
    fields: [
      { name: 'edad', id: 'vch-edad', type: 'number', label: 'Edad (años)', placeholder: 'ej. 65', shared: 'age' },
      { type: 'note', text: 'Un punto cada uno' },
      ...CHARLSON_1.map(i => ({ name: i.key, id: 'vch-' + i.key, type: 'checkbox', label: i.label })),
      { type: 'note', text: 'Dos puntos cada uno' },
      ...CHARLSON_2.map(i => ({ name: i.key, id: 'vch-' + i.key, type: 'checkbox', label: i.label })),
      { type: 'note', text: 'Puntajes mayores' },
      { name: 'hepatoGrave', id: 'vch-hepatograve', type: 'checkbox', label: 'Hepatopatía moderada o grave (+3)' },
      { name: 'metastasico', id: 'vch-metastasico', type: 'checkbox', label: 'Tumor sólido metastásico (+6)' },
      { name: 'sida', id: 'vch-sida', type: 'checkbox', label: 'Sida (+6)' }
    ],
    compute: charlsonCompute,
    format: fmtCharlson, fragment: fragCharlson
  },
  {
    key: 'delirium', title: 'Riesgo de delirium posoperatorio', accent: '#5c4a73',
    subtitle: 'Factores predisponentes y precipitantes',
    dominio: 'geriatrico', bloqueNota: 'riesgo',
    fields: [
      { type: 'note', text: 'Factores predisponentes (el terreno del paciente)' },
      ...DELIRIUM_PRE.map(i => ({ name: i.key, id: 'vdel-' + i.key, type: 'checkbox', label: i.label })),
      { type: 'note', text: 'Factores precipitantes (lo que aporta el episodio quirúrgico)' },
      ...DELIRIUM_PRECIP.map(i => ({ name: i.key, id: 'vdel-' + i.key, type: 'checkbox', label: i.label }))
    ],
    compute: deliriumCompute,
    format: fmtDelirium, fragment: fragDelirium
  },
  {
    key: 'apfel', title: 'Apfel (náusea y vómito)', accent: '#966b35',
    subtitle: 'Riesgo de náusea y vómito posoperatorios',
    dominio: 'posoperatorio', bloqueNota: 'riesgo',
    fields: [
      { name: 'mujer', id: 'vap-mujer', type: 'checkbox', label: 'Sexo femenino' },
      { name: 'noFumador', id: 'vap-nofumador', type: 'checkbox', label: 'No fumador' },
      { name: 'antecedente', id: 'vap-antecedente', type: 'checkbox', label: 'Antecedente de náusea o vómito posoperatorios, o de cinetosis' },
      { name: 'opioides', id: 'vap-opioides', type: 'checkbox', label: 'Uso previsto de opioides en el posoperatorio' }
    ],
    compute: apfelCompute,
    format: fmtApfel, fragment: fragApfel
  }
];

export const combinedNote = {
  title: 'Nota combinada VPO', accent: '#3d5a73',
  subtitle: 'Combina las 6 escalas en un solo párrafo para el mismo paciente',
  items: ['asa', 'guptaprf', 'guptamica', 'detsky', 'leeindex', 'caprini'],
  defaultChecked: true,
  build(results, missing) {
    const items = [];
    if (results.asa) items.push(fragAsa(results.asa) + (results.asa.e ? ' (emergencia)' : '') + '.');
    if (results.guptaprf) items.push(fragGuptaPrf(results.guptaprf) + '.');
    if (results.guptamica) items.push(fragGuptaMica(results.guptamica) + '.');
    if (results.detsky) items.push(fragDetsky(results.detsky) + '.');
    if (results.leeindex) items.push(fragLee(results.leeindex) + '.');
    if (results.caprini) items.push(fragCaprini(results.caprini) + `. Se recomienda ${results.caprini.rec}`);
    let html = items.length ? `<ul class="cr-list">${items.map(i => `<li>${i}</li>`).join('')}</ul>` : '';
    if (missing.length) {
      html += `<div style="margin-top:10px;color:#b0453d;font-size:12.5px;">Faltan datos en: ${missing.join(', ')}.</div>`;
    }
    return html || 'Completa los campos de las escalas seleccionadas.';
  }
};

export default { calculators, combinedNote };
