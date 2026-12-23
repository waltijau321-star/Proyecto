// topics/hepatotoxicidad-farmacos/calculators.js - patrón y gravedad del DILI, RUCAM completo, evolución al suspender,
// acetilcisteína en la intoxicación por paracetamol y conducta en la hepatitis por inmunoterapia.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] ACG 2021: valor R, ley de Hy (ALT o AST >3 y bilirrubina >2 veces el límite) y plazos de mejoría (30 a 60 y 180 días).
//   [2] AASLD 2023: DILI significativo (>5 ALT, >2 fosfatasa, bilirrubina >2,5 o INR >1,5) y grados de hepatitis por inmunoterapia.
//   [3] RUCAM actualizado 2016, tablas 2 y 3. La edad de riesgo es 55 años (la tabla de [1] imprime 50).
//   [4] SITC 2021: dosis de corticoide y micofenolato. [5] Chiew 2020: nomograma, dos bolsas, tope de 110 kg, liberación prolongada.
//   La línea del nomograma se calcula como 150 × 2^(-(t-4)/4): pasa por los puntos de la gráfica impresa (150 a las 4 h, 19 a las 16 h, 5 a las 24 h).
// En cirrosis-hepatica hay un RUCAM abreviado, solo hepatocelular. Este lleva las dos tablas y los puntos negativos.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#4a7fa5';
const C_TEMA = '#8a4a2e';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;
const cero = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const coma = (x, d) => x.toFixed(d).replace('.', ',');
const miles = x => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/* ---------- Patrón y gravedad ---------- */

export function patronDili(v) {
  if (!num(v.alt) || !num(v.altLsn) || !num(v.fa) || !num(v.faLsn)) return null;
  const alt = v.alt / v.altLsn, fa = v.fa / v.faLsn, R = alt / fa;
  const ast = num(v.ast) ? v.ast / v.altLsn : 0;
  const bili = num(v.bili) ? v.bili : null, biliLsn = num(v.biliLsn) ? v.biliLsn : 1.2, inr = num(v.inr) ? v.inr : null;
  const pat = R >= 5 ? 'hepatocelular' : R <= 2 ? 'colestásico' : 'mixto';
  const enz = Math.max(alt, ast);
  const altas = alt > 1 || ast > 1 || fa > 1;
  const significativo = enz > 5 || fa > 2 || (altas && ((bili !== null && bili > 2.5) || (inr !== null && inr > 1.5)));
  // Ley de Hy: sin colestasis inicial. Se exige fosfatasa de menos de 2 veces el límite.
  const hy = enz > 3 && bili !== null && bili > 2 * biliLsn && fa < 2;
  const base = [`R = ${coma(R, 1)}: patrón ${pat}. ALT ${coma(alt, 1)} veces y fosfatasa ${coma(fa, 1)} veces su límite.`];
  const estudio = pat === 'colestásico'
    ? 'Ultrasonido primero. Si la vía biliar es normal, anticuerpos antimitocondriales.'
    : 'Hepatitis A, B y C (con RNA del VHC), ANA, músculo liso, IgG y ultrasonido.' + (pat === 'mixto' ? ' Revisar también la vía biliar.' : '');
  const out = (clave, titulo, color, d) => ({ clave, titulo, color, R, patron: pat, significativo, hy, detalle: [...base, ...d] });
  if (v.encefalopatia && inr !== null && inr >= 1.5) return out('falla', 'Falla hepática aguda', C_ROJO, [
    'INR de 1,5 o más con encefalopatía: terapia intensiva y llamada al centro de trasplante.', 'Acetilcisteína IV en el adulto. Medir paracetamol.', 'Suspender todo fármaco no esencial.', estudio]);
  if (v.encefalopatia) return out('encefalopatia', inr === null ? 'Encefalopatía: falta el INR' : 'Encefalopatía con INR menor de 1,5', C_ROJO, [
    inr === null ? 'Medir el INR ahora: con 1,5 o más es una falla hepática aguda.' : 'No cumple falla hepática aguda. Buscar otra causa: glucosa, amonio (valproato), sedantes, infección.', 'Hospital y vigilancia estrecha.', estudio]);
  if (inr !== null && inr >= 1.5) return out('grave', 'Daño grave: INR alargado', C_ROJO, [
    'Ingresar. Vigilar la conciencia y repetir el INR cada día.', ...(hy ? ['Cumple la ley de Hy: mortalidad cercana a 10 %.'] : []), 'Descartar anticoagulante o falta de vitamina K.', 'Suspender el fármaco sospechoso.', estudio]);
  if (hy) return out('hy', 'Cumple la ley de Hy', C_ROJO, [
    'Daño con ictericia: mortalidad cercana a 10 %, si no hay otra causa.', 'Suspender el fármaco hoy. ' + (inr === null ? 'Falta el INR.' : 'Repetir el INR en 24 a 48 horas.'), estudio]);
  if (significativo) return out('significativo', 'Daño clínicamente significativo', C_AMBAR, [
    'Suspender el fármaco sospechoso y los suplementos.', 'Confirmar con una segunda medición y seguir hasta la normalidad.', ...(bili === null || inr === null ? ['Faltan bilirrubina o INR para medir la gravedad.'] : []), estudio]);
  if (!altas) return out('normal', 'Enzimas dentro de su límite', C_VERDE, ['No hay daño que clasificar: el valor R no se interpreta con enzimas normales.']);
  return out('leve', 'Elevación leve: no alcanza el umbral', C_VERDE, [
    'Puede ser una adaptación pasajera. Repetir en 1 a 2 semanas y preguntar por síntomas.', 'Con síntomas, o si sigue subiendo, suspender el fármaco.', ...(bili === null || inr === null ? ['Medir bilirrubina e INR.'] : [])]);
}

/* ---------- RUCAM actualizado ---------- */

export function rucamCompleto(v) {
  const hep = v.patron === 'hep';
  if (!v.patron || !v.latencia || !v.curso || !num(v.edad) || !v.concomitante || !v.causas || !v.previa || !v.reexp) return null;
  const p = {};
  p.latencia = { ideal: 2, compatible: 1, cese: 1 }[v.latencia];
  p.curso = (hep ? { muyrapido: 3, rapido: 2, sininfo: 0, tardio: 0, no: -2 } : { muyrapido: 2, rapido: 2, tardio: 2, sininfo: 0, no: 0, parcial: 1 })[v.curso];
  if (p.curso === undefined) return { incompatible: true, clave: 'curso', titulo: 'Esa evolución no existe en la tabla hepatocelular', color: C_AMBAR, detalle: ['«Bajó menos de 50 % en 180 días» solo puntúa en el patrón colestásico o mixto.', 'Elegir otra opción de evolución.'] };
  p.riesgo = (v.alcohol || (!hep && v.embarazo) ? 1 : 0) + (v.edad >= 55 ? 1 : 0);
  p.concomitante = { no: 0, compatible: -1, conocido: -2, probado: -3 }[v.concomitante];
  p.causas = { todas: 2, grupo1: 1, cinco: 0, pocas: -2, probable: -3 }[v.causas];
  p.previa = { ficha: 2, publicada: 1, desconocida: 0 }[v.previa];
  p.reexp = { no: 0, positiva: 3, junto: 1, negativa: -2 }[v.reexp];
  const total = Object.values(p).reduce((a, b) => a + b, 0);
  const s = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
  const g = total <= 0 ? ['excluido', 'excluido', C_VERDE] : total <= 2 ? ['improbable', 'improbable', C_VERDE] : total <= 5 ? ['posible', 'posible', C_AMBAR] : total <= 8 ? ['probable', 'probable', C_ROJO] : ['muy-probable', 'muy probable', C_ROJO];
  return { clave: g[0], titulo: `RUCAM ${total < 0 ? '−' + -total : total}: ${g[1]}`, color: g[2], total, puntos: p, detalle: [
    `Latencia ${s(p.latencia)}, evolución ${s(p.curso)}, riesgo ${s(p.riesgo)}, otros fármacos ${s(p.concomitante)}, otras causas ${s(p.causas)}, antecedente ${s(p.previa)}, reexposición ${s(p.reexp)}.`,
    ...(p.causas < 0 && v.causas === 'pocas' ? ['Faltan estudios: completar la búsqueda de otras causas puede cambiar el resultado.'] : []),
    ...(v.causas === 'probable' ? ['Hay otra causa más probable: estudiarla y tratarla primero.'] : []),
    ...(total >= 3 ? ['No reintroducir el fármaco.'] : ['Un puntaje bajo no obliga a reanudar el fármaco si el daño fue grave.']),
    'Repetir el puntaje con cada producto sospechoso.'] };
}

/* ---------- Evolución al suspender ---------- */

export function evolucionDili(v) {
  if (!v.patron || !cero(v.dias) || !num(v.pico) || !num(v.actual) || !num(v.lsn)) return null;
  const hep = v.patron === 'hep';
  const pico = v.pico / v.lsn, act = v.actual / v.lsn;
  if (pico <= 1) return { clave: 'sin-dano', titulo: 'El pico no supera el límite normal', color: C_VERDE, detalle: ['Revisar los valores: no hay elevación que seguir.'] };
  // Como en el RUCAM, la caída se mide sobre lo que el pico excede al límite normal.
  const caida = Math.max(0, Math.min(1, (pico - act) / (pico - 1)));
  const enz = hep ? 'ALT' : 'fosfatasa', plazo = hep ? 60 : 180;
  const base = [act <= 1 ? `La ${enz} ya es normal, a los ${miles(v.dias)} días.` : act > pico ? `La ${enz} supera el pico anterior: ${coma(act, 1)} veces su límite.` : `La ${enz} bajó ${coma(caida * 100, 0)} % en ${miles(v.dias)} días (de ${coma(pico, 1)} a ${coma(act, 1)} veces su límite).`];
  const out = (clave, titulo, color, d) => ({ clave, titulo, color, caida, detalle: [...base, ...d] });
  if (v.empeora) return out('empeora', 'Empeora sin el fármaco: valorar biopsia ya', C_ROJO, ['Medir INR y revisar el estado mental hoy.', 'Buscar otra causa: hepatitis autoinmune, virus, obstrucción, isquemia.', 'Confirmar que no sigue tomando el producto.']);
  if (act > pico) return out('nuevo-pico', 'Las enzimas siguen subiendo', C_ROJO, ['Medir bilirrubina e INR hoy. Si la subida continúa, valorar la biopsia sin esperar el plazo.', 'Confirmar que no sigue tomando el producto.']);
  if (act <= 1) return out('normal', 'Resuelto', C_VERDE, ['Apoya el diagnóstico. No reintroducir el fármaco y dejarlo anotado.']);
  if (v.reexponer) return out('reexponer', 'Se piensa en volver a dar el fármaco: valorar biopsia', C_AMBAR, ['Solo si la enfermedad amenaza la vida y no hay alternativa.', 'La biopsia ayuda a medir el riesgo. Decidir con hepatología.']);
  if (v.dias > 180) return out('cronico', 'Alterado después de 180 días: daño crónico', C_ROJO, ['Repetir el estudio de otras hepatopatías y valorar la biopsia.', ...(hep ? [] : ['Colangiorresonancia y búsqueda de pérdida de conductos.'])]);
  if (caida > 0.5) return out('bien', 'Mejora como se espera', C_VERDE, ['Apoya el diagnóstico de daño por fármaco.', 'Seguir hasta la normalidad: la mayoría la alcanza en 6 meses.']);
  if (v.dias >= plazo) return out('lento', 'No mejoró en el plazo esperado: valorar biopsia', C_ROJO, [`Se esperaba una caída mayor de 50 % antes de ${plazo} días.`, 'Repensar el diagnóstico: hepatitis autoinmune, colangitis u otra hepatopatía.', 'Si baja lento pero de forma constante, se puede esperar.']);
  if (hep && v.dias >= 30) return out('limite', 'Mejoría lenta', C_AMBAR, ['Con menos de 50 % a los 30 días, el fármaco es menos probable.', 'Repetir en 1 a 2 semanas. A los 60 días sin mejoría, valorar la biopsia.']);
  return out('espera', 'Aún dentro del plazo', C_AZUL, [hep ? 'Reevaluar entre los 30 y los 60 días.' : 'El patrón colestásico puede tardar hasta 180 días.', 'Seguir con enzimas, bilirrubina e INR.']);
}

/* ---------- Paracetamol ---------- */

export const lineaParacetamol = h => 150 * Math.pow(2, -(h - 4) / 4);

export function paracetamolNac(v) {
  if (!v.tipo || !num(v.peso)) return null;
  // [5], cuadro 7: en el adulto el peso se redondea hacia arriba a la decena, con tope de 110 kg.
  const pc = Math.min(Math.ceil(v.peso / 10) * 10, 110);
  const conc = cero(v.conc) ? v.conc : null, alt = num(v.alt) ? v.alt : null, h = cero(v.horas) ? v.horas : null, g = num(v.gramos) ? v.gramos : null;
  const toxica = g !== null && (g >= 10 || g * 1000 / v.peso >= 200);
  const masiva = g !== null && (g >= 30 || g * 1000 / v.peso >= 500);
  const linea = h !== null && h >= 4 && h <= 24 ? lineaParacetamol(h) : null;
  const doble = (linea !== null && conc !== null && conc > 2 * linea) || (v.tipo === 'prolongada' && masiva);
  const dosis = [`Bolsa 1: ${miles(200 * pc)} mg IV en 4 horas (200 mg/kg).`, doble
    ? `Bolsa 2, al doble: ${miles(200 * pc)} mg en 16 horas (200 mg/kg).` : `Bolsa 2: ${miles(100 * pc)} mg en 16 horas (100 mg/kg).`,
    ...(v.peso > 110 ? ['Dosis calculada con el tope de 110 kg.'] : pc !== v.peso ? [`Dosis calculada con ${pc} kg: el peso se redondea hacia arriba a la decena.`] : []),
    'Repetir la ALT 2 horas antes de terminar' + (doble || v.tipo === 'prolongada' ? ', junto con el paracetamol.' : '.')];
  const consulta = g !== null && (g > 50 || g * 1000 / v.peso > 1000) ? ['Más de 50 g o 1 g/kg: consultar con toxicología.'] : [];
  const cab = [];
  if (linea !== null && v.tipo === 'aguda') cab.push(`Línea a las ${coma(h, h % 1 ? 1 : 0)} horas: ${coma(linea, 0)} mg/L.` + (conc !== null ? ` Paciente: ${coma(conc, 0)} mg/L.` : ''));
  const carbon = v.tipo !== 'repetida' && h !== null && (toxica || masiva) && (h < 2 || (h < 4 && (g >= 30 || v.tipo === 'prolongada'))) ? ['Carbón activado, 50 g, si está despierto y coopera.'] : v.tipo === 'prolongada' && masiva && h !== null && h >= 4 && h <= 24 ? ['Carbón activado: puede servir aún después de 4 horas, porque la absorción dura hasta 24. Consultar con toxicología.'] : [];
  const si = (clave, titulo, d) => ({ clave, titulo, color: C_ROJO, doble, linea, detalle: [...cab, ...carbon, ...d, ...dosis, ...consulta] });
  const no = (clave, titulo, color, d) => ({ clave, titulo, color, doble: false, linea, detalle: [...cab, ...carbon, ...d, ...consulta] });
  const vuelve = 'Volver si aparece dolor abdominal, náusea o vómito. Si fue deliberada, valoración de salud mental.';
  if (v.tipo === 'repetida') {
    if (conc === null || alt === null) return no('faltan', 'Faltan la ALT y el paracetamol', C_AMBAR, ['En la toma de varios días el nomograma no sirve: deciden esos dos valores.', 'Si hay ictericia, INR alto o confusión, iniciar la acetilcisteína sin esperar.']);
    if (alt >= 50 || conc >= 20) return si('repetida-si', 'Dar acetilcisteína', ['ALT de 50 U/L o más, o paracetamol de 20 mg/L o más.', 'Repetir ambos a las 8 horas: si la ALT no sube y el paracetamol es menor de 10 mg/L, se puede suspender.']);
    return no('repetida-no', 'No necesita acetilcisteína', C_VERDE, ['ALT menor de 50 U/L y paracetamol menor de 20 mg/L.', vuelve]);
  }
  if (v.tipo === 'prolongada') {
    if (toxica) return si('prolongada-si', 'Dar el ciclo completo de acetilcisteína', ['Liberación prolongada con dosis tóxica: 20 horas sin importar la concentración.']);
    if (linea !== null && conc !== null && conc >= linea) return si('prolongada-nivel', 'Dar acetilcisteína', ['La concentración está en la línea o por encima.']);
    if (h !== null && h >= 8 && conc === null) return si('prolongada-espera', 'Iniciar acetilcisteína y medir', ['Pasaron 8 horas o más: no esperar el resultado.']);
    return no('prolongada-medir', g === null ? 'Falta la dosis' : 'Dosis menor de la tóxica: medir dos veces', C_AMBAR, ['Dos concentraciones con 4 horas de diferencia, la primera a las 4 horas o después.', 'Si alguna alcanza la línea, dar acetilcisteína.']);
  }
  if (g !== null && !toxica && conc === null && !(alt !== null && alt > 50)) return no('no-toxica', 'Dosis menor de la tóxica', C_VERDE, ['Es menor de 10 g y de 200 mg/kg.', 'Medir paracetamol y ALT si hay síntomas, o si la dosis es dudosa. Si pasaron 8 horas o más, iniciar la acetilcisteína mientras llegan.', vuelve]);
  if (h === null) return no('sin-hora', 'Hora desconocida: el nomograma no sirve', C_ROJO, ['Iniciar acetilcisteína si la dosis pudo ser tóxica, hay paracetamol en sangre o la ALT está alta.', ...dosis]);
  if (h < 4) return no('pronto', 'Medir el paracetamol a las 4 horas', C_AMBAR, ['Antes de las 4 horas la concentración no se interpreta.', ...(toxica ? [] : ['Dosis tóxica: 10 g o más, o 200 mg/kg o más.'])]);
  if (h > 24) {
    if (conc !== null && alt !== null && conc < 10 && alt <= 50) return no('tarde-no', 'Se puede suspender la acetilcisteína', C_VERDE, ['Más de 24 horas, paracetamol menor de 10 mg/L y ALT de 50 U/L o menos.', vuelve]);
    return si('tarde-si', conc === null || alt === null ? 'Iniciar acetilcisteína y medir' : 'Completar la acetilcisteína', ['Más de 24 horas: la acetilcisteína aún ayuda.']);
  }
  if (conc === null) return h >= 8 ? si('espera', 'Iniciar acetilcisteína sin esperar el resultado', ['Pasaron 8 horas o más. Medir paracetamol y ALT.']) : no('medir', 'Medir paracetamol y ALT ahora', C_AMBAR, ['Si el resultado llegará después de las 8 horas de la toma, iniciar la acetilcisteína ya.']);
  if (conc >= linea) return si('linea', doble ? 'Dar acetilcisteína con doble segunda bolsa' : 'Dar acetilcisteína', [doble ? 'La concentración es de más del doble de la línea.' : 'La concentración está en la línea o por encima.', ...(conc > 3 * linea ? ['Más del triple de la línea: consultar con toxicología.'] : [])]);
  if (h > 8 && alt === null) return si('falta-alt', 'Mantener la acetilcisteína hasta tener la ALT', ['Bajo la línea, pero pasaron más de 8 horas: se suspende solo si la ALT es de 50 U/L o menos.']);
  if (h > 8 && alt > 50) return si('alt-alta', 'Dar acetilcisteína: la ALT está alta', ['Bajo la línea, pero con ALT mayor de 50 U/L después de 8 horas.']);
  return no('no', 'No necesita acetilcisteína', C_VERDE, ['La concentración está por debajo de la línea.', ...(alt !== null && alt > 50 ? ['La ALT está alta: comprobar la hora de la toma y buscar otra causa.'] : []), vuelve]);
}

/* ---------- Hepatitis por inmunoterapia ---------- */

export function hepatitisInmunoterapia(v) {
  if (!num(v.enz) || !num(v.lsn)) return null;
  const x = v.enz / v.lsn, b = num(v.bili) ? v.bili / (num(v.biliLsn) ? v.biliLsn : 1.2) : 0;
  const gEnz = x > 20 ? 4 : x > 5 ? 3 : x > 3 ? 2 : x > 1 ? 1 : 0;
  const gBil = b > 10 ? 4 : b > 3 ? 3 : b > 1.5 ? 2 : b > 1 ? 1 : 0;
  const grado = Math.max(gEnz, gBil);
  const cab = [`ALT o AST ${coma(x, 1)} veces su límite` + (b ? ` y bilirrubina ${coma(b, 1)} veces.` : '. Falta la bilirrubina.')];
  const r = (titulo, color, d) => ({ clave: 'g' + grado, grado, titulo, color, detalle: [...cab, ...d] });
  const causas = 'Descartar hepatitis B y C, otros fármacos, metástasis y obstrucción biliar.';
  const peso = num(v.peso) ? v.peso : null;
  const rango = (a, z) => peso ? ` (${miles(a * peso)} a ${miles(z * peso)} mg al día)` : '';
  if (v.refractaria && grado >= 2) return r(`Grado ${grado} sin respuesta al corticoide`, C_ROJO, ['Micofenolato, 1 a 2 g al día en dos dosis.', 'No usar infliximab: es hepatotóxico.', 'Biopsia y PCR de citomegalovirus. Después, valorar tacrolimus.', causas]);
  if (grado === 0) return r('Sin hepatitis', C_VERDE, ['Seguir con enzimas y bilirrubina antes de cada ciclo.']);
  if (grado === 1) return r('Grado 1: continuar con vigilancia', C_VERDE, ['Repetir las enzimas cada semana.', causas]);
  if (grado === 2) return r('Grado 2: pausar la inmunoterapia', C_AMBAR, [`Prednisona, 0,5 a 1 mg/kg al día${rango(0.5, 1)}.`, 'Retirar en 4 a 6 semanas al volver a grado 1.', 'Reanudar solo con oncología.', causas]);
  return r(`Grado ${grado}: suspender para siempre`, C_ROJO, [`Metilprednisolona IV, 1 a 2 mg/kg al día${rango(1, 2)}.`, 'Ingresar si hay ictericia. Enzimas e INR cada 1 a 2 días.', 'Sin mejoría en 10 a 14 días: micofenolato.', causas]);
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row, step = '0.1') => ({ name, id, type: 'number', step, label, placeholder, row });
// El motor exige todo campo numérico que no diga required: false.
const op = (...a) => ({ ...n(...a), required: false });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

export const calculators = [
  {
    key: 'patronDili', title: 'Patrón y gravedad del daño', accent: C_TEMA,
    subtitle: 'Valor R, ley de Hy y falla hepática aguda',
    incompleteMsg: 'Escribe la ALT, la fosfatasa y sus límites.',
    fields: [
      n('alt', 'pd-alt', 'ALT (U/L)', 'ej. 620', 'a', '1'), n('altLsn', 'pd-altl', 'Límite superior de ALT', 'ej. 40', 'a', '1'),
      n('fa', 'pd-fa', 'Fosfatasa alcalina (U/L)', 'ej. 150', 'b', '1'), n('faLsn', 'pd-fal', 'Límite superior de fosfatasa', 'ej. 120', 'b', '1'),
      op('bili', 'pd-bili', 'Bilirrubina total (mg/dL)', 'ej. 4,2', 'c'), op('biliLsn', 'pd-bilil', 'Límite de bilirrubina', '1,2 si se deja vacío', 'c'),
      op('ast', 'pd-ast', 'AST (U/L), opcional', 'ej. 540', 'd', '1'), op('inr', 'pd-inr', 'INR', 'ej. 1,3', 'd'),
      chk('encefalopatia', 'pd-enc', 'Somnolencia, confusión o asterixis')
    ],
    compute: v => patronDili(v),
    format: r => formatear(r, 'ACG 2021 y AASLD 2023. R se calcula con el primer laboratorio alterado. La ley de Hy exige descartar otra causa. Para la AST se usa el límite de la ALT.'),
    fragment: r => `R ${coma(r.R, 1)} (${r.patron}): ${r.titulo}`
  },
  {
    key: 'rucamCompleto', title: 'RUCAM actualizado', accent: C_TEMA,
    subtitle: 'Las dos tablas, con sus puntos negativos',
    incompleteMsg: 'Completa los ocho datos.',
    fields: [
      sel('patron', 'ru-pat', 'Patrón según el valor R', [{ value: 'hep', label: 'Hepatocelular (R ≥5)' }, { value: 'col', label: 'Colestásico o mixto (R <5)' }]),
      sel('latencia', 'ru-lat', 'Inicio del daño', [{ value: 'ideal', label: 'De 5 a 90 días desde el inicio del fármaco' }, { value: 'compatible', label: 'Menos de 5 o más de 90 días' }, { value: 'cese', label: 'Tras suspenderlo: ≤15 días (≤30 si es colestásico)' }]),
      sel('curso', 'ru-cur', 'Evolución de la ALT (o de la fosfatasa) al suspender', [{ value: 'muyrapido', label: 'Bajó ≥50 % en 8 días' }, { value: 'rapido', label: 'Bajó ≥50 % entre 9 y 30 días' }, { value: 'tardio', label: 'Bajó ≥50 % después de 30 días (y antes de 180)' }, { value: 'parcial', label: 'Colestásico: bajó <50 % en 180 días' }, { value: 'sininfo', label: 'Sin información, o sigue tomándolo' }, { value: 'no', label: 'No bajó 50 % tras 30 días, o volvió a subir' }]),
      n('edad', 'ru-edad', 'Edad (años)', 'ej. 62', null, '1'),
      chk('alcohol', 'ru-alc', 'Alcohol: más de 2 bebidas al día (mujer) o más de 3 (varón)'),
      chk('embarazo', 'ru-emb', 'Embarazo (solo cuenta en el colestásico o mixto)'),
      sel('concomitante', 'ru-con', 'Otros fármacos o hierbas', [{ value: 'no', label: 'Ninguno, o con fechas incompatibles' }, { value: 'compatible', label: 'Uno con fechas compatibles' }, { value: 'conocido', label: 'Hepatotóxico conocido con fechas compatibles' }, { value: 'probado', label: 'Uno con prueba de que causó el daño' }]),
      { type: 'note', text: 'Grupo I, siete causas: hepatitis A, hepatitis B, hepatitis C, hepatitis E, vía biliar y vasos por imagen, alcohol (AST/ALT ≥2) e hipotensión reciente. Grupo II: complicación de otra enfermedad (sepsis, tumor, hepatitis autoinmune, colangitis), citomegalovirus, Epstein-Barr, herpes simple y varicela zóster.' },
      sel('causas', 'ru-cau', 'Otras causas descartadas', [{ value: 'todas', label: 'Todas: grupos I y II' }, { value: 'grupo1', label: 'Las 7 del grupo I' }, { value: 'cinco', label: '5 o 6 del grupo I' }, { value: 'pocas', label: 'Menos de 5 del grupo I' }, { value: 'probable', label: 'Hay otra causa muy probable' }]),
      sel('previa', 'ru-pre', 'Hepatotoxicidad conocida del producto', [{ value: 'ficha', label: 'Está en la ficha técnica' }, { value: 'publicada', label: 'Publicada, pero no en la ficha' }, { value: 'desconocida', label: 'Desconocida' }]),
      sel('reexp', 'ru-ree', 'Reexposición no intencionada', [{ value: 'no', label: 'No hubo, o no se puede valorar' }, { value: 'positiva', label: 'La enzima se duplicó con el fármaco solo' }, { value: 'junto', label: 'Se duplicó junto con los otros fármacos' }, { value: 'negativa', label: 'Subió, pero sin pasar del límite normal' }])
    ],
    compute: v => rucamCompleto(v),
    format: r => formatear(r, 'Danan y Teschke 2016. Ordena la sospecha; no sustituye el juicio clínico ni sirve para el daño crónico.'),
    fragment: r => r.titulo
  },
  {
    key: 'evolucionDili', title: 'Evolución al suspender el fármaco', accent: C_AZUL,
    subtitle: '¿Mejora como se espera o hay que dudar?',
    incompleteMsg: 'Elige el patrón y escribe días, pico, valor actual y límite.',
    fields: [
      sel('patron', 'ev-pat', 'Patrón', [{ value: 'hep', label: 'Hepatocelular: seguir la ALT' }, { value: 'col', label: 'Colestásico o mixto: seguir la fosfatasa' }]),
      n('dias', 'ev-dias', 'Días sin el fármaco', 'ej. 35', 'a', '1'), n('lsn', 'ev-lsn', 'Límite superior normal', 'ej. 40', 'a', '1'),
      n('pico', 'ev-pico', 'Valor más alto (U/L)', 'ej. 900', 'b', '1'), n('actual', 'ev-act', 'Valor actual (U/L)', 'ej. 300', 'b', '1'),
      chk('empeora', 'ev-emp', 'Bilirrubina o INR en ascenso'),
      chk('reexponer', 'ev-ree', 'Se piensa en volver a dar el fármaco')
    ],
    compute: v => evolucionDili(v),
    format: r => formatear(r, 'ACG 2021. La caída se mide sobre lo que el pico excede al límite normal, como en el RUCAM.'),
    fragment: r => r.titulo
  },
  {
    key: 'paracetamolNac', title: 'Paracetamol: ¿acetilcisteína?', accent: C_ROJO,
    subtitle: 'Nomograma, dosis en dos bolsas y carbón',
    incompleteMsg: 'Elige el tipo de toma y escribe el peso.',
    fields: [
      sel('tipo', 'pn-tipo', 'Tipo de toma', [{ value: 'aguda', label: 'Aguda, liberación inmediata' }, { value: 'prolongada', label: 'Aguda, liberación prolongada' }, { value: 'repetida', label: 'Varios días, por dolor o fiebre' }]),
      n('peso', 'pn-peso', 'Peso (kg)', 'ej. 64', 'a'), op('gramos', 'pn-g', 'Dosis total (g)', 'ej. 15', 'a'),
      op('horas', 'pn-h', 'Horas desde la primera toma', 'ej. 6', 'b'), op('conc', 'pn-c', 'Paracetamol en sangre (mg/L)', 'ej. 130', 'b', '1'),
      op('alt', 'pn-alt', 'ALT (U/L)', 'ej. 28', null, '1'),
      { type: 'note', text: '1 mg/L equivale a 1 µg/mL y a 6,6 µmol/L. La concentración se mide 4 horas después de la toma o más tarde. En tomas repartidas en más de 2 horas, contar desde la primera.' }
    ],
    compute: v => paracetamolNac(v),
    format: r => formatear(r, 'Guía de Australia y Nueva Zelanda, 2020. Para adultos. Otros centros usan tres bolsas: 150, 50 y 100 mg/kg.'),
    fragment: r => r.titulo
  },
  {
    key: 'hepatitisInmunoterapia', title: 'Hepatitis por inmunoterapia', accent: '#4a5a8c',
    subtitle: 'Grado y conducta',
    incompleteMsg: 'Escribe la ALT o la AST y su límite.',
    fields: [
      n('enz', 'hi-enz', 'ALT o AST, la mayor (U/L)', 'ej. 260', 'a', '1'), n('lsn', 'hi-lsn', 'Su límite superior', 'ej. 40', 'a', '1'),
      op('bili', 'hi-bili', 'Bilirrubina total (mg/dL)', 'ej. 1,0', 'b'), op('biliLsn', 'hi-bilil', 'Límite de bilirrubina', '1,2 si se deja vacío', 'b'),
      op('peso', 'hi-peso', 'Peso (kg), para la dosis', 'ej. 70'),
      chk('refractaria', 'hi-ref', 'Sin mejoría tras 10 a 14 días de corticoide')
    ],
    compute: v => hepatitisInmunoterapia(v),
    format: r => formatear(r, 'SITC 2021 y AASLD 2023, que en el grado 3 usa 1 a 1,5 mg/kg. Si las enzimas ya estaban altas antes, comparar con el valor basal.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
