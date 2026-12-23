// topics/hepatopatia-alcohol-masld/calculators.js - nombre del hígado graso, fibrosis, hepatitis por alcohol (diagnóstico, gravedad y
// respuesta al corticoide) y candidatos a un fármaco para la MASH.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Crabb 2020, figuras 2 y 3. [2] Jophlin 2024: rangos de MELD y corticoide. [3] Rinella 2023, figura 2. [4] EASL 2024: dosis de
//   resmetirom y corte de 10 kPa. [5] Delphi 2023. [6] AASLD 2025, semaglutida (resumen). [7] van Kleef 2026: resmetirom.
//   [10] Papastergiou 2014, tabla 1: MELD, Maddrey y Lille en g/L y µmol/L (la tabla imprime mmol/L por error: sus propias medianas
//   están en µmol/L). [11] Protocolo NCT02854631: la misma Lille en g/dL y mg/dL, y falla renal = creatinina >1,3 mg/dL.
//   [13] Ficha técnica del resmetirom: 60 u 80 mg con clopidogrel, topes de estatina.
//   Comprobación: las medianas de los supervivientes de [10] (49 años, 30 g/L, 328 a 209 µmol/L, TP 23 s) dan 0,09.
// En cirrosis-hepatica ya hay FIB-4/APRI, Maddrey y MELD-Na sueltos. Estas no los repiten: llevan la decisión.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#4a7fa5';
const C_TEMA = '#7a5c2e';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;
const cero = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const coma = (x, d) => x.toFixed(d).replace('.', ',');
const SEXO = [{ value: 'm', label: 'Mujer' }, { value: 'h', label: 'Varón' }];

/* ---------- Nombre del hígado graso ---------- */

export function nombreHigadoGraso(v) {
  if (!v.sexo || (!cero(v.gramos) && !cero(v.bebidas))) return null;
  const g = cero(v.gramos) ? v.gramos : v.bebidas * 14 / 7;
  const [bajo, alto] = v.sexo === 'm' ? [20, 50] : [30, 60];
  const factores = ['peso', 'glucosa', 'presion', 'trigliceridos', 'hdl'].filter(k => v[k]).length;
  const base = [`Consumo: ${coma(g, 0)} g al día. Factores cardiometabólicos: ${factores} de 5.`];
  const seguir = 'Calcular el FIB-4: la fibrosis marca el pronóstico.';
  const causa = v.otra ? ['Hay otra causa posible: se nombra también, y puede coexistir con esta.'] : [];
  if (g > alto) return { clave: 'ald', titulo: 'Hepatopatía por alcohol (ALD)', color: C_ROJO, gramos: g, detalle: [...base, ...causa,
    'Dejar el alcohol es el tratamiento. Valorar el trastorno por consumo con el AUDIT y los criterios del DSM-5.',
    ...(factores ? ['Los factores cardiometabólicos aceleran el daño: tratarlos también.'] : []), seguir] };
  if (g >= bajo) return factores
    ? { clave: 'metald', titulo: 'MetALD: metabólico más alcohol', color: C_AMBAR, gramos: g, detalle: [...base, ...causa, 'Tratar las dos causas a la vez: dejar el alcohol y corregir los factores.', seguir] }
    : { clave: 'intermedio', titulo: 'Consumo intermedio sin factor cardiometabólico', color: C_AMBAR, gramos: g, detalle: [...base, ...causa,
      'No es MetALD, que pide al menos un factor. Pensar en daño por alcohol.', 'Repasar los cinco factores: cintura, HbA1c y lípidos.', seguir] };
  if (factores) return { clave: 'masld', titulo: v.otra ? 'MASLD, con otra causa por aclarar' : 'MASLD: hígado graso metabólico', color: C_AZUL, gramos: g, detalle: [...base, ...causa,
    'Tratar los factores cardiometabólicos y el riesgo cardiovascular.', seguir] };
  if (v.otra) return { clave: 'otra', titulo: 'Hígado graso por otra causa', color: C_AMBAR, gramos: g, detalle: [...base, 'Tratar la causa específica.', seguir] };
  return { clave: 'criptogenica', titulo: 'Hígado graso criptogénico o posible MASLD', color: C_AMBAR, gramos: g, detalle: [...base,
    'Buscar otra causa: hepatitis C, fármacos, enfermedad celiaca, Wilson.', 'Si se sospecha resistencia a la insulina, HOMA-IR o curva de glucosa. Reevaluar con el tiempo.', seguir] };
}

/* ---------- Fibrosis: el siguiente paso ---------- */

export function fibrosisHigadoGraso(v) {
  if (!num(v.edad) || !num(v.ast) || !num(v.alt) || !num(v.plaq)) return null;
  const fib4 = (v.edad * v.ast) / (v.plaq * Math.sqrt(v.alt));
  const bajo = v.edad > 65 ? 2.0 : 1.3;
  const k = num(v.kpa) ? v.kpa : null;
  const cab = `FIB-4: ${coma(fib4, 2)}` + (k ? `. Elastografía: ${coma(k, 1)} kPa.` : '.');
  const out = (clave, titulo, color, detalle) => ({ clave, titulo, color, fib4, detalle: [cab, ...detalle] });
  if (v.agudo) return out('agudo', 'FIB-4 no valorable en el paciente agudo', C_AMBAR, ['Una hepatitis o una enfermedad aguda altera la AST, la ALT y las plaquetas.', 'Repetirlo cuando se recupere.']);
  if (k !== null) {
    if (k >= 20) return out('cirrosis', 'Compatible con cirrosis', C_ROJO, ['Hepatología. Confirmar con otro dato: ultrasonido, plaquetas o resonancia.', 'Endoscopia para buscar varices, salvo que ya tome betabloqueador. Ultrasonido cada 6 meses.', 'No dar resmetirom ni semaglutida como tratamiento de la MASH.']);
    if (k > 12) return out('avanzada', 'Fibrosis avanzada probable', C_ROJO, ['Hepatología. Descartar cirrosis con una segunda prueba.', ...(k <= 15 ? ['Hasta 15 kPa sin cirrosis, puede ser candidato a un fármaco para la MASH.'] : ['Entre 15 y 20 kPa el fármaco se individualiza.']), 'Nada de alcohol.']);
    if (k >= 8) return out('intermedia', 'Riesgo intermedio: puede ser F2 o F3', C_AMBAR, ['Hepatología. Valorar otra prueba (ELF o resonancia) y un fármaco para la MASH.', 'Tratar los factores cardiometabólicos.']);
    if (fib4 > 2.67) return out('discordante', 'Resultados discordantes', C_AMBAR, ['El FIB-4 es alto y la rigidez es baja.', 'Hepatología: buscar otra causa de plaquetas bajas o de AST alta, y repetir o añadir otra prueba.']);
    return out('descartada', 'Fibrosis avanzada poco probable', C_VERDE, ['Seguir en primer nivel y tratar los factores cardiometabólicos.', 'Repetir el FIB-4 cada 1 a 2 años con prediabetes, diabetes o dos o más factores; cada 2 a 3 en los demás.']);
  }
  if (fib4 > 2.67) return out('alto', 'Riesgo alto', C_ROJO, ['Enviar a hepatología. El FIB-4 no confirma la fibrosis: falta una elastografía.']);
  if (fib4 >= bajo) return out('indeterminado', 'Indeterminado: falta el segundo paso', C_AMBAR, ['Elastografía o ELF.', 'Si no hay acceso, enviar a hepatología.']);
  if (v.edad < 35) return out('joven', 'FIB-4 bajo, pero poco fiable antes de los 35 años', C_AMBAR, ['Con diabetes, varios factores o enzimas altas, pedir elastografía de todos modos.']);
  return out('bajo', 'Fibrosis avanzada poco probable', C_VERDE, ['Seguir en primer nivel y tratar los factores cardiometabólicos.', 'Repetirlo cada 1 a 2 años con prediabetes, diabetes o dos o más factores; cada 2 a 3 en los demás.', ...(v.alta6 ? ['Las enzimas elevadas por más de 6 meses justifican el envío a hepatología.'] : [])]);
}

/* ---------- Hepatitis por alcohol: diagnóstico ---------- */

export function hepatitisAlcoholDx(v) {
  if (!num(v.bili) || !num(v.ast) || !num(v.alt)) return null;
  const razon = v.ast / v.alt, faltan = [];
  if (!v.ictericia) faltan.push('ictericia de menos de 8 semanas');
  if (!v.consumo) faltan.push('consumo intenso por 6 meses o más');
  if (!v.abstinencia) faltan.push('menos de 60 días sin beber antes de la ictericia');
  if (!(v.bili > 3)) faltan.push('bilirrubina mayor de 3 mg/dL');
  const enzimas = [];
  if (!(v.ast > 50)) enzimas.push('AST de 50 U/L o menos');
  if (v.ast >= 400 || v.alt >= 400) enzimas.push('AST o ALT de 400 U/L o más: buscar isquemia, fármacos o virus');
  if (!(razon > 1.5)) enzimas.push('AST/ALT de 1,5 o menos');
  const cab = `AST/ALT: ${coma(razon, 1)}.`;
  if (faltan.length) return { clave: 'no', titulo: 'No cumple los criterios clínicos', color: C_AZUL, detalle: [cab, 'Falta: ' + faltan.join('; ') + '.',
    'Buscar otra explicación: descompensación por infección o sangrado, obstrucción biliar, virus o fármacos.'] };
  if (enzimas.length || v.confusor) return { clave: 'posible', titulo: 'Hepatitis por alcohol posible', color: C_AMBAR, detalle: [cab,
    ...(enzimas.length ? ['Dato atípico: ' + enzimas.join('; ') + '.'] : []), ...(v.confusor ? ['Hay un confusor.'] : []),
    'Valorar una biopsia antes de dar corticoide, por vía transyugular si hay coagulopatía o ascitis.'] };
  return { clave: 'probable', titulo: 'Hepatitis por alcohol probable', color: C_ROJO, detalle: [cab, 'No necesita biopsia para tratarse.',
    'Ultrasonido con Doppler, cultivos, paracentesis si hay ascitis y radiografía de tórax.', 'Calcular Maddrey y MELD.'] };
}

/* ---------- Hepatitis por alcohol: gravedad y corticoide ---------- */

export function meldClasico(bili, inr, creat) {
  const b = Math.max(bili, 1), i = Math.max(inr, 1), c = Math.min(Math.max(creat, 1), 4);
  return Math.max(Math.round(3.78 * Math.log(b) + 11.2 * Math.log(i) + 9.57 * Math.log(c) + 6.43), 6);
}
// Aquí el MELD va sin el tope de 40 que usan las listas de trasplante (y la calculadora de cirrosis), porque la ACG separa de 40 a 50 y
// más de 50 para el beneficio del corticoide.
export function hepatitisAlcoholGravedad(v) {
  if (!num(v.bili) || !num(v.inr) || !num(v.creat) || !num(v.tp) || !num(v.tpc)) return null;
  const maddrey = 4.6 * (v.tp - v.tpc) + v.bili, meld = meldClasico(v.bili, v.inr, v.creat);
  const cab = `Maddrey: ${coma(maddrey, 0)}. MELD: ${meld}.`;
  const r = (clave, titulo, color, detalle) => ({ clave, titulo, color, maddrey, meld, detalle: [cab, ...detalle] });
  const siempre = 'Abstinencia, tiamina y nutrición: 35 kcal/kg y 1,2 a 1,5 g/kg de proteína al día.';
  if (maddrey < 32 && meld <= 20) return r('no-grave', 'No es grave: sin corticoide', C_VERDE, [siempre, 'Repetir el cálculo si empeora: la mortalidad al año es de 10 a 20 %.', 'Tratar el consumo.']);
  const contra = [];
  if (v.infeccion) contra.push('infección sin controlar');
  if (v.sangrado) contra.push('sangrado digestivo activo');
  if (v.creat > 2.5) contra.push('creatinina mayor de 2,5 mg/dL');
  if (v.vhb) contra.push('hepatitis B sin tratar');
  if (v.falla) contra.push('choque o falla de varios órganos');
  if (contra.length) return r('contra', 'Grave, con contraindicación para el corticoide', C_ROJO, ['Contraindicación: ' + contra.join('; ') + '.',
    'Controlada la infección o el sangrado, reconsiderarlo.', siempre, 'Hablar con un centro de trasplante.']);
  if (meld >= 40) return r('muy-alto', meld > 50 ? 'Grave: sin beneficio esperado del corticoide' : 'Grave: beneficio limitado del corticoide', C_ROJO, ['Entre 40 y 50 el beneficio es limitado, y por encima de 50 no lo hay.',
    'Decidirlo con hepatología y hablar ya con un centro de trasplante.', siempre]);
  if (meld <= 20) return r('zona-gris', 'Maddrey alto con MELD de 20 o menos', C_AMBAR, ['La guía AASLD lo considera grave por el Maddrey. La ACG usa el MELD, y no lo sería.',
    'Decidirlo de forma individual y repetir el cálculo.', siempre]);
  return r('corticoide', 'Grave: candidato a corticoide', C_ROJO, ['Prednisolona 40 mg al día por vía oral, o metilprednisolona 32 mg al día intravenosa.',
    meld >= 25 ? 'Está en el rango de mayor beneficio (MELD de 25 a 39).' : 'El beneficio es mayor con un MELD de 25 a 39.',
    'La N-acetilcisteína intravenosa puede añadirse.', 'Lille al día 7: de 0,45 o más, suspender.', siempre]);
}

/* ---------- Lille ---------- */

export function lille(v) {
  if (!num(v.edad) || !num(v.alb) || !num(v.tp) || !num(v.creat) || !num(v.bili0) || !num(v.bili7)) return null;
  const U = 17.1, renal = v.creat > 1.3 ? 1 : 0;
  const R = 3.19 - 0.101 * v.edad + 0.147 * v.alb * 10 + 0.0165 * (v.bili0 - v.bili7) * U - 0.206 * renal - 0.0065 * v.bili0 * U - 0.0096 * v.tp;
  const valor = Math.exp(-R) / (1 + Math.exp(-R));
  const cambio = Math.round((v.bili7 - v.bili0) / v.bili0 * 100);
  const cab = `Lille: ${coma(valor, 2)}. La bilirrubina ${cambio < 0 ? 'bajó ' + (-cambio) + ' %' : cambio > 0 ? 'subió ' + cambio + ' %' : 'no cambió'}.`;
  if (valor < 0.45) return { clave: 'responde', titulo: 'Responde al corticoide', color: C_VERDE, valor, detalle: [cab,
    'Completar 28 días de prednisolona.', 'Seguir buscando infección cada día.', 'Asegurar el tratamiento del consumo antes del alta.'] };
  return { clave: 'no-responde', titulo: 'No responde: suspender el corticoide', color: C_ROJO, valor, detalle: [cab,
    'Buscar una infección otra vez.', 'Llamar al centro de trasplante: no hay un plazo fijo de abstinencia.', 'Con cuatro o más órganos en falla y sin opción de trasplante, cuidados paliativos.'] };
}

/* ---------- Fármacos para la MASH ---------- */

export function farmacoMash(v) {
  if (!num(v.kpa) || !num(v.peso)) return null;
  const cab = `Elastografía: ${coma(v.kpa, 1)} kPa.`;
  const r = (clave, titulo, color, detalle) => ({ clave, titulo, color, detalle: [cab, ...detalle] });
  if (v.cirrosis || v.kpa >= 20) return r('cirrosis', 'No: cirrosis conocida o probable', C_ROJO, ['Ninguno de los dos está aprobado para la MASH con cirrosis.', 'Hepatología: varices, ultrasonido cada 6 meses y valoración de trasplante si se descompensa.']);
  if (v.alcohol) return r('alcohol', 'Todavía no: primero el alcohol', C_AMBAR, ['El fármaco se estudió con consumo bajo: menos de 20 g al día en la mujer y de 30 g en el varón.', 'Dejar el alcohol y repetir la medición.']);
  if (v.kpa < 8) return r('baja', 'No: fibrosis significativa poco probable', C_VERDE, ['Estilo de vida y control de los factores cardiometabólicos.', 'La semaglutida puede estar indicada por la obesidad o la diabetes.']);
  const dosis = v.peso >= 100 ? '100' : '80', dosisRed = v.peso >= 100 ? '80' : '60';
  const res = v.gemfibrozilo ? 'Resmetirom: no con gemfibrozilo. Cambiarlo antes.'
    : v.tiroides ? 'Resmetirom: corregir primero la función tiroidea.'
    : v.clopidogrel ? `Resmetirom con clopidogrel: ${dosisRed} mg al día en lugar de ${dosis}.` : `Resmetirom: ${dosis} mg al día por vía oral.`;
  const det = [res, ...(v.estatina ? ['Tope de estatina con resmetirom: 20 mg de rosuvastatina o simvastatina, 40 mg de atorvastatina o pravastatina.'] : []),
    'Semaglutida: hasta 2,4 mg por semana, subcutánea, con aumento gradual. Orientan a ella la obesidad y la diabetes.',
    'No iniciar los dos a la vez: falta un ensayo de la combinación. Quien ya toma un agonista de GLP-1 en dosis estable y conserva fibrosis F2 a F3 puede recibir resmetirom.', 'Revisar la aprobación y la disponibilidad local.', 'Repetir la elastografía al año.'];
  if (v.kpa > 15) return r('individualizar', 'Individualizar: descartar cirrosis antes', C_AMBAR, ['Confirmar con resonancia, ELF o biopsia, y revisar plaquetas, INR y albúmina.', ...det]);
  if (v.kpa < 10) return r('limite', 'Candidato en el límite inferior', C_AMBAR, ['La AASLD acepta desde 8 kPa. La guía europea y un panel de expertos piden 10 kPa para el resmetirom: apoyarse en otra prueba.', ...det]);
  return r('candidato', 'Candidato a un fármaco para la MASH', C_AZUL, ['Antes, descartar cirrosis: plaquetas, INR, albúmina y ultrasonido.', ...det]);
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row, step = '0.1') => ({ name, id, type: 'number', step, label, placeholder, row });

export const calculators = [
  {
    key: 'nombreHigadoGraso', title: 'Qué nombre lleva el hígado graso', accent: C_TEMA,
    subtitle: 'MASLD, MetALD o hepatopatía por alcohol',
    incompleteMsg: 'Elige el sexo y escribe el consumo (0 si no bebe).',
    fields: [
      { name: 'sexo', id: 'nhg-sexo', type: 'select', label: 'Sexo', options: SEXO },
      { ...n('gramos', 'nhg-gramos', 'Alcohol (g al día)', 'ej. 25', 'a', '1'), required: false },
      { ...n('bebidas', 'nhg-bebidas', 'O bebidas por semana', 'ej. 12', 'a', '1'), required: false },
      { type: 'note', text: 'Una bebida estándar tiene 14 g: 350 mL de cerveza, 150 mL de vino o 45 mL de destilado. Si se llenan las dos casillas, se usan los gramos.' },
      chk('peso', 'nhg-peso', 'IMC ≥25, o cintura ≥94 cm (varón) o ≥80 cm (mujer)'),
      chk('glucosa', 'nhg-glucosa', 'Glucosa en ayuno ≥100, HbA1c ≥5,7 %, diabetes o tratamiento'),
      chk('presion', 'nhg-presion', 'Presión ≥130/85 o tratamiento'),
      chk('trigliceridos', 'nhg-tg', 'Triglicéridos ≥150 mg/dL o tratamiento'),
      chk('hdl', 'nhg-hdl', 'HDL ≤39 (varón) o ≤50 mg/dL (mujer), o tratamiento'),
      chk('otra', 'nhg-otra', 'Otra causa: hepatitis C, fármaco, Wilson, enfermedad celiaca')
    ],
    compute: v => nombreHigadoGraso(v),
    format: r => formatear(r, 'Consenso Delphi 2023 y EASL-EASD-EASO 2024. Solo para quien ya tiene esteatosis demostrada.'),
    fragment: r => r.titulo
  },
  {
    key: 'fibrosisHigadoGraso', title: 'Fibrosis en el hígado graso', accent: C_TEMA,
    subtitle: 'FIB-4, elastografía y el siguiente paso',
    incompleteMsg: 'Escribe edad, AST, ALT y plaquetas.',
    fields: [
      n('edad', 'fhg-edad', 'Edad (años)', 'ej. 58', 'a', '1'), n('plaq', 'fhg-plaq', 'Plaquetas (×10³/µL)', 'ej. 190', 'a', '1'),
      n('ast', 'fhg-ast', 'AST (U/L)', 'ej. 48', 'b', '1'), n('alt', 'fhg-alt', 'ALT (U/L)', 'ej. 52', 'b', '1'),
      { ...n('kpa', 'fhg-kpa', 'Elastografía (kPa), si la hay', 'ej. 9,5'), required: false },
      chk('alta6', 'fhg-alta6', 'Enzimas elevadas por más de 6 meses'),
      chk('agudo', 'fhg-agudo', 'Enfermedad aguda en este momento')
    ],
    compute: v => fibrosisHigadoGraso(v),
    format: r => formatear(r, 'AASLD 2023. Para MASLD. En la hepatopatía por alcohol la elastografía usa otro corte: 12,1 kPa para F3 a F4.'),
    fragment: r => `FIB-4 ${coma(r.fib4, 2)}: ${r.titulo}`
  },
  {
    key: 'hepatitisAlcoholDx', title: 'Hepatitis por alcohol: diagnóstico', accent: C_ROJO,
    subtitle: 'Probable, posible o no cumple',
    incompleteMsg: 'Escribe bilirrubina, AST y ALT.',
    fields: [
      chk('ictericia', 'had-ict', 'Ictericia de menos de 8 semanas'),
      chk('consumo', 'had-cons', 'Más de 40 g al día (mujer) o 60 g (varón) por 6 meses o más'),
      chk('abstinencia', 'had-abst', 'Bebía, o llevaba menos de 60 días sin beber, al aparecer la ictericia'),
      n('bili', 'had-bili', 'Bilirrubina total (mg/dL)', 'ej. 12'),
      n('ast', 'had-ast', 'AST (U/L)', 'ej. 160', 'a', '1'), n('alt', 'had-alt', 'ALT (U/L)', 'ej. 62', 'a', '1'),
      chk('confusor', 'had-conf', 'Confusor: choque, sangrado grave o cocaína en 7 días; fármaco sospechoso en 30 días; consumo dudoso; Wilson o déficit de alfa-1 antitripsina; ANA >1:160 o músculo liso >1:80')
    ],
    compute: v => hepatitisAlcoholDx(v),
    format: r => formatear(r, 'AASLD 2020, figura 2. La ACG 2024 usa más de 50 g al día en ambos sexos.'),
    fragment: r => r.titulo
  },
  {
    key: 'hepatitisAlcoholGravedad', title: 'Hepatitis por alcohol: gravedad y corticoide', accent: C_ROJO,
    subtitle: 'Maddrey, MELD y contraindicaciones',
    incompleteMsg: 'Escribe los cinco valores de laboratorio.',
    fields: [
      n('tp', 'hag-tp', 'TP del paciente (s)', 'ej. 21', 'a'), n('tpc', 'hag-tpc', 'TP control (s)', 'ej. 12', 'a'),
      n('bili', 'hag-bili', 'Bilirrubina total (mg/dL)', 'ej. 14', 'b'), n('inr', 'hag-inr', 'INR', 'ej. 1,9', 'b'),
      n('creat', 'hag-creat', 'Creatinina (mg/dL)', 'ej. 1,0'),
      chk('infeccion', 'hag-inf', 'Infección sin controlar'),
      chk('sangrado', 'hag-sang', 'Sangrado digestivo activo'),
      chk('vhb', 'hag-vhb', 'Hepatitis B sin tratar'),
      chk('falla', 'hag-falla', 'Choque o falla de varios órganos (ACLF grado 3)'),
      { type: 'note', text: 'Otras que se valoran una por una: hepatitis C, VIH, tuberculosis, carcinoma hepatocelular, pancreatitis aguda y diabetes sin control.' }
    ],
    compute: v => hepatitisAlcoholGravedad(v),
    format: r => formatear(r, 'AASLD 2020, figura 3, y ACG 2024. MELD sin tope de 40. Solo después de confirmar que es una hepatitis por alcohol.'),
    fragment: r => `Maddrey ${coma(r.maddrey, 0)}, MELD ${r.meld}: ${r.titulo}`
  },
  {
    key: 'lille', title: 'Lille: ¿sirvió el corticoide?', accent: C_ROJO,
    subtitle: 'Al día 7 (o al día 4) de prednisolona',
    incompleteMsg: 'Completa los seis valores.',
    fields: [
      n('edad', 'lil-edad', 'Edad (años)', 'ej. 49', 'a', '1'), n('alb', 'lil-alb', 'Albúmina del día 0 (g/dL)', 'ej. 2,8', 'a'),
      n('tp', 'lil-tp', 'TP del día 0 (s)', 'ej. 21', 'b'), n('creat', 'lil-creat', 'Creatinina del día 0 (mg/dL)', 'ej. 0,9', 'b'),
      n('bili0', 'lil-b0', 'Bilirrubina del día 0 (mg/dL)', 'ej. 18', 'c'), n('bili7', 'lil-b7', 'Bilirrubina del día 7 (mg/dL)', 'ej. 11', 'c')
    ],
    compute: v => lille(v),
    format: r => formatear(r, 'Louvet 2007, según Papastergiou 2014. Falla renal: creatinina mayor de 1,3 mg/dL. Con la bilirrubina del día 4, escribirla en la última casilla.'),
    fragment: r => `Lille ${coma(r.valor, 2)}: ${r.titulo}`
  },
  {
    key: 'farmacoMash', title: 'Fármacos para la MASH', accent: C_TEMA,
    subtitle: 'Quién es candidato y con qué dosis',
    incompleteMsg: 'Escribe la elastografía y el peso.',
    fields: [
      n('kpa', 'fma-kpa', 'Elastografía (kPa)', 'ej. 11', 'a'), n('peso', 'fma-peso', 'Peso (kg)', 'ej. 92', 'a'),
      chk('cirrosis', 'fma-cir', 'Cirrosis conocida, ascitis, varices o nodularidad en la imagen'),
      chk('alcohol', 'fma-alc', 'Alcohol: 20 g al día o más (mujer) o 30 g o más (varón)'),
      chk('clopidogrel', 'fma-clo', 'Toma clopidogrel'),
      chk('gemfibrozilo', 'fma-gem', 'Toma gemfibrozilo'),
      chk('estatina', 'fma-est', 'Toma una estatina'),
      chk('tiroides', 'fma-tir', 'Hipotiroidismo sin tratar o hipertiroidismo activo')
    ],
    compute: v => farmacoMash(v),
    format: r => formatear(r, 'EASL-EASD-EASO 2024, resumen de la AASLD 2025, van Kleef 2026 y ficha técnica de la FDA. Para MASH sin cirrosis; la decisión es de hepatología.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
