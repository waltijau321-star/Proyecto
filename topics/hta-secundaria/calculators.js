// topics/hta-secundaria/calculators.js - Las cuatro herramientas del tema de HTA secundaria.
// Fuentes (cada umbral se leyó en la página; los signos < y > se perdieron al extraer el texto de la
// Endocrine Society y se comprobaron sobre la imagen de la página):
//   - cribadoHtaSecundaria: Recommendation Tables 13 y 21 de la ESC 2024 ("Comprehensive screening for
//     the main causes of secondary hypertension is recommended in adults diagnosed with hypertension
//     before the age of 40 years, except for obese young adults where it is recommended to start with an
//     obstructive sleep apnoea evaluation", I B); Tabla 13 y Figuras 13 a 15 de la ESC; Tabla 10 y las
//     recomendaciones de las secciones 3.2.3 y 3.2.3.1 de la AHA/ACC 2025; R3.9 y R3.10 de la ESE 2023.
//     La ESC no enumera cuáles son "the main causes": aquí se toman las causas frecuentes de la Tabla 10
//     de la AHA/ACC, y la calculadora lo dice en pantalla.
//   - cocienteAldosteronaRenina: Tabla 6 de la Endocrine Society 2016 (cortes por unidad; "The most
//     commonly adopted cutoff values are 30 ... and 750 when PAC is expressed in SI units"), su Tabla 4
//     (potasio a 4,0 mmol/L, sal libre, retirada de 4 y de 2 semanas, estrógenos y concentración directa
//     de renina) y su recomendación 2.1 (sin confirmación con hipopotasemia espontánea, renina
//     indetectable y aldosterona de más de 20 ng/dL o 550 pmol/L); AHA/ACC 2025, sección 3.2.3.1
//     ("renin activity (<1 ng/mL/h)", "at least 10 ng/dL to interpret the test as positive, but
//     additional evaluation may be indicated if the renin activity is suppressed"); Tabla 12 de la ESC.
//   - confirmacionHiperaldosteronismo: Tabla 7 de la Endocrine Society 2016. Se comparan los valores
//     en la unidad que el usuario elige, con los pares que da la propia tabla (5 ng/dL = 140 pmol/L,
//     10 = 280, 6 = 170; 10 µg/24 h = 28 nmol/día, 12 = 33, 14 = 39), sin convertir.
//   - revascularizacionRenal: Recommendation Table 31 de la ESC 2024 y recomendaciones de la sección
//     3.2.3.2 de la AHA/ACC 2025.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const coma = n => String(n).replace('.', ',');
const num = x => (x === '' || x === null || x === undefined || isNaN(Number(x))) ? null : Number(x);

/* ---------- ¿A quién estudiar y con qué prueba? ---------- */

const G_PISTA = 'ESC I B; AHA/ACC 1 C-EO';

// Orden de la Tabla 10 de la AHA/ACC: primero las frecuentes, después las raras.
const CAUSAS = [
  { id: 'apnea', nombre: 'Apnea obstructiva del sueño', prueba: 'STOP-Bang, cuestionario de Berlín u oximetría nocturna; confirmar con poligrafía o polisomnografía' },
  { id: 'renal', nombre: 'Enfermedad renal parenquimatosa', prueba: 'creatinina, sodio y potasio, filtrado, tira reactiva, cociente albúmina/creatinina y ecografía renal' },
  { id: 'aldo', nombre: 'Hiperaldosteronismo primario', prueba: 'aldosterona, renina y su cociente, con el potasio corregido (calculadora siguiente)' },
  { id: 'farmacos', nombre: 'Fármacos y sustancias', prueba: 'historia farmacológica dirigida y drogas en orina; valorar la respuesta a la retirada' },
  { id: 'renovascular', nombre: 'HTA renovascular', prueba: 'eco-Doppler renal; angio-TC o angio-RM abdominal' },
  { id: 'feo', nombre: 'Feocromocitoma o paraganglioma', prueba: 'metanefrinas libres en plasma o fraccionadas en orina de 24 h' },
  { id: 'coartacion', nombre: 'Coartación de aorta', prueba: 'ecocardiograma; angio-TC o angio-RM de aorta' },
  { id: 'cushing', nombre: 'Cushing o secreción autónoma de cortisol', prueba: 'supresión con 1 mg de dexametasona, cortisol libre urinario de 24 h o cortisol salival nocturno' },
  { id: 'tiroides', nombre: 'Enfermedad tiroidea', prueba: 'TSH y T4 libre' },
  { id: 'paratiroides', nombre: 'Hiperparatiroidismo primario', prueba: 'calcio y fosfato; PTH' }
];

export function cribadoHtaSecundaria(v) {
  const edad = num(v.edad);
  if (edad === null) return null;
  const motivos = {};
  const add = (id, t, g) => { (motivos[id] = motivos[id] || []).push({ t, g }); };
  const avisos = [];

  if (edad < 40) {
    const g = 'ESC I B';
    ['renal', 'aldo', 'farmacos'].forEach(id => add(id, 'menos de 40 años', g));
    if (!v.apneaConocida) add('apnea', 'menos de 40 años', g);
    add('renovascular', 'menos de 40 años (displasia fibromuscular)', g);
    avisos.push(v.obesidad
      ? 'Menos de 40 años y obesidad: empezar por la apnea del sueño, y después el resto (ESC I B).'
      : 'Menos de 40 años: cribado completo de las causas principales (ESC I B). La ESC no dice cuáles son; aquí se toman las frecuentes de la Tabla 10 de la AHA/ACC, y las raras se buscan por sus pistas.');
  }
  if (edad < 30) add('coartacion', 'menos de 30 años', 'AHA/ACC 1 C-EO');

  if (v.resistente) {
    add('aldo', 'HTA resistente (con o sin hipopotasemia)', 'AHA/ACC 1 B-NR');
    if (!v.apneaConocida) add('apnea', 'HTA resistente', G_PISTA);
    add('renovascular', 'HTA resistente', G_PISTA);
    add('feo', 'HTA resistente', G_PISTA);
  }
  if (v.hipoK) add('aldo', 'hipopotasemia espontánea o por diuréticos', 'AHA/ACC 1 C-EO');
  if (v.apneaConocida) add('aldo', 'apnea del sueño', 'AHA/ACC 1 C-EO');
  if (v.familia) add('aldo', 'familia con hiperaldosteronismo, HTA temprana o ictus antes de los 40', 'AHA/ACC 1 C-EO');
  if (v.fa) {
    add('aldo', 'fibrilación auricular', G_PISTA);
    if (!v.apneaConocida) add('apnea', 'fibrilación auricular', G_PISTA);
  }
  if (v.debilidad) add('aldo', 'calambres, debilidad o tetania', G_PISTA);
  if (v.danoDesproporcionado) add('aldo', 'daño de órgano desproporcionado', G_PISTA);
  if (v.estadio2) add('aldo', 'PA confirmada de 140/90 mmHg o más', 'ESC IIa B; AHA/ACC 2b C-EO');

  if (v.incidentaloma === 'bajo' || v.incidentaloma === 'alto') {
    add('aldo', 'incidentaloma suprarrenal', 'AHA/ACC 1 C-EO; ESE 2023');
    add('cushing', 'incidentaloma suprarrenal (a todos)', 'ESE 2023');
    if (v.incidentaloma === 'alto') add('feo', 'incidentaloma de más de 10 UH o sin densidad medida', 'ESE 2023');
    else avisos.push('Incidentaloma de 10 UH o menos sin contraste: la ESE no pide metanefrinas, porque un feocromocitoma con esa densidad es casi imposible.');
  }

  if (v.apneaSintomas && !v.apneaConocida) add('apnea', 'ronquido, apneas, somnolencia o sin descenso nocturno', G_PISTA);
  if (v.obesidad && !v.apneaConocida) add('apnea', 'obesidad', G_PISTA);
  if (v.apneaConocida) avisos.push('La apnea ya diagnosticada no se vuelve a cribar: se trata, con CPAP si es moderada o grave, y obliga a buscar un hiperaldosteronismo.');

  if (v.renal) add('renal', 'pistas de nefropatía', G_PISTA);
  if (v.farmacos) add('farmacos', 'fármacos o sustancias que suben la PA', G_PISTA);
  if (v.inicioBrusco) add('renovascular', 'inicio brusco o empeoramiento de una HTA controlada', G_PISTA);
  if (v.renovascular) add('renovascular', 'edema pulmonar súbito, soplo, asimetría renal o caída del filtrado con IECA o ARA-II', G_PISTA);
  if (v.feoCrisis) add('feo', 'crisis de cefalea, sudoración y palpitaciones, o PA lábil', G_PISTA);
  if (v.feoFamilia) add('feo', 'familia con feocromocitoma o estigmas de neurofibromatosis', G_PISTA);
  if (v.femorales) add('coartacion', 'femorales débiles o PA de brazos mayor que de piernas', G_PISTA);
  if (v.cushing) add('cushing', 'rasgos de Cushing', G_PISTA);
  if (v.tiroides) add('tiroides', 'signos de hiper- o hipotiroidismo', G_PISTA);
  if (v.hipercalcemia) add('paratiroides', 'hipercalcemia', G_PISTA);

  const causas = CAUSAS.filter(c => motivos[c.id]).map(c => {
    const ms = motivos[c.id];
    const grados = [...new Set(ms.flatMap(m => m.g.split('; ')))];
    return { id: c.id, nombre: c.nombre, prueba: c.prueba, motivos: ms.map(m => m.t), grados };
  });

  if (!causas.length) {
    return {
      titulo: 'Sin indicación de cribado dirigido', color: C_VERDE, causas, avisos,
      pasos: [
        'Ninguna pista clínica ni criterio de edad. Basta la evaluación inicial de todo hipertenso.',
        'Volver a pensar en una causa secundaria si la HTA se vuelve resistente, empieza o empeora de golpe, o aparece daño de órgano desproporcionado (AHA/ACC).'
      ]
    };
  }
  return {
    titulo: causas.length === 1 ? 'Cribar 1 causa' : `Cribar ${causas.length} causas`,
    color: causas.some(c => c.id === 'aldo') ? C_ROJO : C_AMBAR,
    causas, avisos, pasos: []
  };
}

/* ---------- Cociente aldosterona/renina ---------- */

// Tabla 6 de la Endocrine Society 2016. La concentración directa de renina (mU/L) supone un factor de
// 8,2 frente a la actividad; en un ensayo automatizado reciente el factor es 12.
export const CORTES_ARR = {
  'ngdl-arp': { principal: 30, alternativos: [20, 40], unidad: 'ng/dL por ng/mL/h' },
  'ngdl-crd': { principal: 3.7, alternativos: [2.4, 4.9], unidad: 'ng/dL por mU/L' },
  'pmol-arp': { principal: 750, alternativos: [1000], unidad: 'pmol/L por ng/mL/h' },
  'pmol-crd': { principal: 91, alternativos: [122], unidad: 'pmol/L por mU/L' }
};
const ALDO_MIN = { ngdl: 10, pmol: 280 };
const ALDO_SIN_CONFIRMAR = { ngdl: 20, pmol: 550 };

export function cocienteAldosteronaRenina(v) {
  const aldo = num(v.aldo), renina = num(v.renina);
  if (aldo === null || renina === null || aldo <= 0 || renina <= 0) return null;
  const ua = v.uAldo === 'pmol' ? 'pmol' : 'ngdl';
  const tr = v.tipoRenina === 'crd' ? 'crd' : 'arp';
  const corte = CORTES_ARR[`${ua}-${tr}`];
  const arr = aldo / renina;
  const uTxt = ua === 'pmol' ? 'pmol/L' : 'ng/dL';
  const aldoOk = aldo >= ALDO_MIN[ua];
  const potasio = num(v.potasio);
  const pasos = [];
  const falsosPos = [], falsosNeg = [];

  // Factores que falsean el resultado (Tabla 12 de la ESC; Tabla 4 de la Endocrine Society).
  if (v.farmARM) falsosNeg.push('Espironolactona, eplerenona, amilorida o triamtereno: retirarlos al menos 4 semanas antes. Si no pueden suspenderse por seguridad (hipopotasemia o HTA graves), la ESC acepta que la exactitud apenas cambia.');
  if (v.farmDiur) falsosNeg.push('Diuréticos que eliminan potasio: retirarlos al menos 4 semanas.');
  if (v.farmIecaAra) falsosNeg.push('IECA, ARA-II o dihidropiridinas de acción corta: si el resultado no es diagnóstico y la PA lo permite, retirarlos 2 semanas.');
  if (v.restriccionSodio) falsosNeg.push('Restricción de sal: liberalizarla, no restringirla, antes de la prueba.');
  if (potasio !== null && potasio < 4) falsosNeg.push(`Potasio de ${coma(potasio)} mmol/L: la hipopotasemia baja la aldosterona. Suplementar hasta 4,0 mmol/L y repetir si el resultado es negativo.`);
  if (v.hipoEspontanea && potasio === null) falsosNeg.push('Hipopotasemia sin el potasio del día: si no se corrigió, baja la aldosterona. Escribe el potasio o corrígelo hasta 4,0 mmol/L.');
  if (v.farmBB) falsosPos.push('Betabloqueantes, agonistas alfa-2 (clonidina, metildopa) o AINE: si el resultado no es diagnóstico y la PA lo permite, retirarlos 2 semanas.');
  if (v.estrogenos) falsosPos.push(tr === 'crd'
    ? 'Estrógenos o drospirenona: bajan la concentración directa de renina y dan falsos positivos cuando se mide la concentración. No retirar el anticonceptivo sin otro método eficaz.'
    : 'Drospirenona: falso positivo (ESC). Los estrógenos falsean sobre todo la concentración directa de renina, no la actividad.');
  if (v.edad65) falsosPos.push('Edad de 65 años o más: la renina baja más que la aldosterona.');
  if (v.insufRenal) falsosPos.push('Insuficiencia renal.');

  let titulo, color, categoria;
  const alt = corte.alternativos.filter(a => a < corte.principal);
  if (arr >= corte.principal && aldoOk) {
    categoria = 'positivo'; titulo = 'Cribado positivo'; color = C_ROJO;
    const altaAldo = aldo > ALDO_SIN_CONFIRMAR[ua];
    if (v.hipoEspontanea && v.reninaIndetectable && altaAldo) {
      pasos.push(`Hipopotasemia espontánea, renina indetectable y aldosterona de más de ${ALDO_SIN_CONFIRMAR[ua]} ${uTxt}: puede no hacer falta prueba de confirmación (Endocrine Society, sugerencia débil).`);
      pasos.push('Siguiente paso: TC suprarrenal y, si se plantea cirugía, cateterismo de venas suprarrenales.');
    } else {
      pasos.push('Siguiente paso: una o más pruebas de confirmación (supresión) antes de buscar el subtipo (Endocrine Society, recomendación fuerte).');
    }
    pasos.push('Derivar al especialista en HTA o al endocrinólogo (AHA/ACC 1 C-EO).');
  } else if (arr >= corte.principal) {
    categoria = 'aldoBaja'; titulo = 'Cociente alto con aldosterona baja'; color = C_AMBAR;
    pasos.push(`Con aldosterona de menos de ${ALDO_MIN[ua]} ${uTxt}, el cociente alto se debe sobre todo a una renina muy baja y no se interpreta como positivo.`);
    pasos.push('Si la renina está suprimida, puede estar indicado seguir estudiando (AHA/ACC): la sospecha persistente por renina suprimida también va al especialista (1 C-EO).');
  } else if (alt.length && arr >= alt[0] && aldoOk) {
    categoria = 'gris'; titulo = 'Zona gris'; color = C_AMBAR;
    pasos.push(`Por debajo del corte más usado (${coma(corte.principal)}) pero por encima del alternativo de ${coma(alt[0])}, que algunos datos apoyan (AHA/ACC; Tabla 6 de la Endocrine Society).`);
    pasos.push('Decidir con el especialista, sobre todo si hay hipopotasemia, HTA resistente o la renina está suprimida.');
  } else {
    categoria = 'negativo'; titulo = 'Cribado negativo'; color = C_VERDE;
    pasos.push(falsosNeg.length
      ? 'Negativo con factores de falso negativo: no descarta. Corregirlos y repetir.'
      : 'Sin factores de falso negativo marcados: el cribado no apoya el hiperaldosteronismo.');
  }

  if (tr === 'arp' && renina >= 1) pasos.push(`La renina de ${coma(renina)} ng/mL/h no está suprimida, y lo típico del hiperaldosteronismo primario es menos de 1 ng/mL/h (AHA/ACC).`);
  if (tr === 'crd') pasos.push('La concentración directa de renina se correlaciona mal con la actividad justo cerca de 1 ng/mL/h, que es el rango que importa (Endocrine Society).');
  if (v.hipoEspontanea && !aldoOk && (tr === 'crd' || renina < 1)) pasos.push('Hipopotasemia con aldosterona y renina bajas: pensar en otro exceso de mineralocorticoides (regaliz, Cushing, hiperplasia suprarrenal congénita, formas monogénicas).');

  return { arr, unidad: corte.unidad, tr, categoria, titulo, color, pasos, falsosPos, falsosNeg };
}

/* ---------- Pruebas de confirmación ---------- */

const UMBRALES_CONF = {
  conv: { u: 'ng/dL', uOrina: 'µg/24 h', min: 5, max: 10, sentado: 6, orinaNo: 10, orinaMayo: 12, orinaCleveland: 14 },
  si: { u: 'pmol/L', uOrina: 'nmol/día', min: 140, max: 280, sentado: 170, orinaNo: 28, orinaMayo: 33, orinaCleveland: 39 }
};

export function confirmacionHiperaldosteronismo(v) {
  const prueba = v.prueba;
  const valor = num(v.valor);
  if (!prueba || valor === null || valor < 0) return null;
  const U = UMBRALES_CONF[v.unidad === 'si' ? 'si' : 'conv'];
  const pasos = [];
  const r = (categoria, titulo, color) => ({ categoria, titulo, color, pasos });

  if (prueba === 'oral') {
    const sodio = num(v.sodio);
    if (sodio !== null && sodio <= 200) pasos.push(`Sodio urinario de ${coma(sodio)} mmol/24 h: la sobrecarga (más de 200 mmol al día durante 3 días) no está comprobada, y el resultado no es válido.`);
    if (sodio === null) pasos.push('Falta el sodio en orina de 24 h, que es lo que comprueba la sobrecarga.');
    pasos.push('En la enfermedad renal la aldosterona urinaria puede salir baja aunque haya hiperaldosteronismo.');
    const valido = sodio !== null && sodio > 200;
    if (valor > U.orinaCleveland) { pasos.unshift(`Aldosterona urinaria de más de ${U.orinaCleveland} ${U.uOrina} (corte de la Cleveland Clinic).`); return r(valido ? 'confirmado' : 'invalido', valido ? 'Hiperaldosteronismo muy probable' : 'Alta, pero sin sobrecarga comprobada', valido ? C_ROJO : C_AMBAR); }
    if (valor > U.orinaMayo) { pasos.unshift(`Aldosterona urinaria de más de ${U.orinaMayo} ${U.uOrina} (corte de la Clínica Mayo; la Cleveland Clinic usa ${U.orinaCleveland}).`); return r(valido ? 'confirmado' : 'invalido', valido ? 'Hiperaldosteronismo muy probable' : 'Alta, pero sin sobrecarga comprobada', valido ? C_ROJO : C_AMBAR); }
    if (valor < U.orinaNo) { pasos.unshift(`Aldosterona urinaria de menos de ${U.orinaNo} ${U.uOrina}.`); return r(valido ? 'descartado' : 'invalido', valido ? 'Hiperaldosteronismo improbable' : 'Baja, pero sin sobrecarga comprobada', valido ? C_VERDE : C_AMBAR); }
    pasos.unshift(`Entre ${U.orinaNo} y ${U.orinaMayo} ${U.uOrina}: la tabla no clasifica este tramo.`);
    return r('indeterminado', 'Indeterminado', C_AZUL);
  }

  if (prueba === 'salinaDecubito') {
    if (valor < U.min) { pasos.push(`Aldosterona tras la infusión de menos de ${U.min} ${U.u}.`); return r('descartado', 'Hiperaldosteronismo improbable', C_VERDE); }
    if (valor > U.max) { pasos.push(`Aldosterona tras la infusión de más de ${U.max} ${U.u}.`); return r('confirmado', 'Hiperaldosteronismo muy probable', C_ROJO); }
    pasos.push(`Entre ${U.min} y ${U.max} ${U.u}: indeterminado. El corte con mejor equilibrio entre sensibilidad y especificidad es ${v.unidad === 'si' ? '190 pmol/L' : '6,8 ng/dL'}.`);
    return r('indeterminado', 'Indeterminado', C_AZUL);
  }

  if (prueba === 'salinaSentado' || prueba === 'fludro') {
    const nombre = prueba === 'fludro' ? 'el día 4, a las 10 h, de pie o sentado' : 'tras la infusión en sedestación';
    if (valor <= U.sentado) { pasos.push(`Aldosterona ${nombre} de ${coma(valor)} ${U.u}: no supera ${U.sentado}.`); return r('descartado', 'No confirma el hiperaldosteronismo', C_VERDE); }
    pasos.push(`Aldosterona ${nombre} de más de ${U.sentado} ${U.u}.`);
    const faltan = [];
    if (!v.cortisolMenor) faltan.push(prueba === 'fludro' ? 'el cortisol de las 10 h es menor que el de las 7 h' : 'el cortisol final es menor que el basal');
    if (prueba === 'fludro' && !v.reninaSuprimida) faltan.push('la actividad de renina es de menos de 1 ng/mL/h');
    if (faltan.length) {
      pasos.push(`Solo confirma si ${faltan.join(' y ')}.` + (v.cortisolMenor ? '' : ' Un cortisol que no baja indica un efecto de la ACTH que falsea la prueba.'));
      return r('condicional', 'Alta, pero sin las condiciones de la prueba', C_AMBAR);
    }
    return r('confirmado', 'Confirma el hiperaldosteronismo', C_ROJO);
  }

  if (prueba === 'captopril') {
    const basal = num(v.basal);
    if (basal === null || basal <= 0) return null;
    const caida = (basal - valor) / basal * 100;
    pasos.push(caida > 0 ? `La aldosterona bajó ${coma(Math.round(caida))}% con el captopril.` : 'La aldosterona no bajó con el captopril.');
    if (v.iecaAra) pasos.push('Toma IECA o ARA-II: la AHA/ACC reserva esta prueba para quien no los toma.');
    if (caida > 30) {
      pasos.push('Lo normal es que baje más de 30%. Pero la prueba tiene bastantes falsos negativos y resultados dudosos.');
      return r('descartado', 'Supresión normal', C_VERDE);
    }
    if (v.reninaSuprimida) {
      pasos.push('La aldosterona sigue alta y la renina, suprimida: el patrón del hiperaldosteronismo.');
      return r('confirmado', 'Apoya el hiperaldosteronismo', C_ROJO);
    }
    pasos.push('La aldosterona no bajó, pero la renina no está suprimida: no es el patrón del hiperaldosteronismo. Interpretar con el especialista.');
    return r('condicional', 'Resultado discordante', C_AMBAR);
  }
  return null;
}

/* ---------- Revascularización de la estenosis de la arteria renal ---------- */

export function revascularizacionRenal(v) {
  if (v.causa !== 'atero' && v.causa !== 'fmd') return null;
  const pasos = [];

  if (v.causa === 'fmd') {
    if (v.fmdSignificativa) {
      pasos.push('Angioplastia sin stent (ESC IIa C; AHA/ACC 2b C-LD).');
      pasos.push('Mejora la PA y puede normalizarla, sobre todo si la HTA es reciente o resistente (AHA/ACC).');
      return { indicada: true, clase: 'IIa C', titulo: 'Angioplastia sin stent', color: C_ROJO, pasos };
    }
    pasos.push('La ESC reserva la angioplastia para la estenosis por displasia hemodinámicamente significativa.');
    pasos.push('Tratamiento antihipertensivo y seguimiento.');
    return { indicada: false, clase: null, titulo: 'Sin indicación de angioplastia', color: C_VERDE, pasos };
  }

  if (!v.grado) return null;
  const significativa = v.grado === 'sig70' || v.grado === 'sig50';
  const esc = [];
  if (v.icRecurrente) esc.push('IC recurrente, angina inestable o edema pulmonar súbito pese al tratamiento máximo');
  if (v.resistente) esc.push('HTA resistente');
  if (v.rinonPequeno) esc.push('riñón pequeño unilateral sin explicación, o ERC');
  if (v.bilateral) esc.push('estenosis bilateral o de un riñón único funcionante');
  const fracasoAha = v.resistente || v.deterioroRenal || v.icRecurrente;

  pasos.push('Tratamiento médico para reducir la morbimortalidad renal y cardiovascular (AHA/ACC 1 A), haya o no revascularización.');
  if (significativa && esc.length) {
    pasos.push(`Estenosis significativa con ${esc.join('; ')}: angioplastia con stent (ESC IIb C).`);
    if (fracasoAha) pasos.push('Ha fracasado el tratamiento médico: es razonable derivar para revascularizar (AHA/ACC 2a C-EO).');
    return { indicada: true, clase: 'IIb C', titulo: 'Stent: puede considerarse', color: C_AMBAR, pasos };
  }
  if (significativa && fracasoAha) {
    pasos.push('Ninguna de las situaciones de la ESC, pero la función renal empeora pese al tratamiento médico: la AHA/ACC considera razonable derivar para revascularizar (2a C-EO).');
    return { indicada: true, clase: '2a C-EO', titulo: 'Derivar: razonable según la AHA/ACC', color: C_AMBAR, pasos };
  }
  if (significativa) {
    pasos.push('Estenosis significativa sin ninguna de las situaciones que justifican el stent: solo tratamiento médico.');
    return { indicada: false, clase: null, titulo: 'Tratamiento médico', color: C_VERDE, pasos };
  }
  pasos.push('No es hemodinámicamente significativa (70 a 99%, o 50 a 69% con dilatación posestenótica o gradiente): la ESC no contempla el stent.');
  if (fracasoAha) pasos.push('La AHA/ACC no fija un grado para derivar tras el fracaso del tratamiento médico, pero la ESC limita el stent a la estenosis significativa.');
  return { indicada: false, clase: null, titulo: 'Tratamiento médico', color: C_VERDE, pasos };
}

/* ---------- Descriptores ---------- */

export const calculators = [
  {
    key: 'cribadoHtaSecundaria', title: '¿A quién estudiar y con qué prueba?', accent: '#4f3d6b',
    subtitle: 'Causas de HTA secundaria a cribar, con la prueba y el grado. ESC 2024 y AHA/ACC 2025',
    incompleteMsg: 'Escribe la edad.',
    fields: [
      { name: 'edad', id: 'hs-cr-ed', type: 'number', label: 'Edad (años)', row: 'r1' },
      { name: 'incidentaloma', id: 'hs-cr-in', type: 'select', label: 'Incidentaloma suprarrenal', row: 'r1', options: [
        { value: 'no', label: 'No' },
        { value: 'bajo', label: 'Sí, de 10 UH o menos sin contraste' },
        { value: 'alto', label: 'Sí, de más de 10 UH o sin densidad medida' }] },
      { type: 'note', text: 'PA Y POTASIO' },
      { name: 'estadio2', id: 'hs-cr-e2', type: 'checkbox', label: 'PA confirmada de 140/90 mmHg o más' },
      { name: 'resistente', id: 'hs-cr-re', type: 'checkbox', label: 'HTA resistente' },
      { name: 'hipoK', id: 'hs-cr-hk', type: 'checkbox', label: 'Hipopotasemia, espontánea o por diuréticos' },
      { name: 'debilidad', id: 'hs-cr-de', type: 'checkbox', label: 'Calambres, debilidad muscular o tetania' },
      { name: 'danoDesproporcionado', id: 'hs-cr-dd', type: 'checkbox', label: 'Daño de órgano desproporcionado a la duración o la gravedad de la HTA' },
      { name: 'inicioBrusco', id: 'hs-cr-ib', type: 'checkbox', label: 'Inicio brusco, o empeoramiento de una HTA antes controlada' },
      { type: 'note', text: 'ANTECEDENTES' },
      { name: 'familia', id: 'hs-cr-fa', type: 'checkbox', label: 'Familia con hiperaldosteronismo, o con HTA de inicio temprano o ictus antes de los 40' },
      { name: 'fa', id: 'hs-cr-fb', type: 'checkbox', label: 'Fibrilación auricular' },
      { name: 'apneaConocida', id: 'hs-cr-ac', type: 'checkbox', label: 'Apnea del sueño ya diagnosticada' },
      { name: 'farmacos', id: 'hs-cr-fr', type: 'checkbox', label: 'AINE, anticonceptivos, descongestionantes, esteroides, inmunosupresores, antiangiogénicos, regaliz, alcohol o drogas' },
      { name: 'renal', id: 'hs-cr-rn', type: 'checkbox', label: 'Diabetes, hematuria, proteinuria, creatinina alta o poliquistosis en la familia' },
      { type: 'note', text: 'SÍNTOMAS Y EXPLORACIÓN' },
      { name: 'obesidad', id: 'hs-cr-ob', type: 'checkbox', label: 'Obesidad' },
      { name: 'apneaSintomas', id: 'hs-cr-as', type: 'checkbox', label: 'Ronquido, apneas observadas, somnolencia diurna o sin descenso nocturno en la MAPA' },
      { name: 'renovascular', id: 'hs-cr-rv', type: 'checkbox', label: 'Edema pulmonar súbito, soplo abdominal, asimetría renal o caída del filtrado con IECA o ARA-II' },
      { name: 'feoCrisis', id: 'hs-cr-fc', type: 'checkbox', label: 'Crisis de cefalea, sudoración y palpitaciones, o PA muy lábil' },
      { name: 'feoFamilia', id: 'hs-cr-ff', type: 'checkbox', label: 'Familia con feocromocitoma o paraganglioma, o manchas café con leche y neurofibromas' },
      { name: 'femorales', id: 'hs-cr-fe', type: 'checkbox', label: 'Pulsos femorales débiles o retrasados, o PA de brazos mayor que de piernas' },
      { name: 'cushing', id: 'hs-cr-cu', type: 'checkbox', label: 'Obesidad central, estrías violáceas anchas o debilidad proximal' },
      { name: 'tiroides', id: 'hs-cr-ti', type: 'checkbox', label: 'Signos de hipertiroidismo o de hipotiroidismo' },
      { name: 'hipercalcemia', id: 'hs-cr-ca', type: 'checkbox', label: 'Hipercalcemia' }
    ],
    compute: v => cribadoHtaSecundaria(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.avisos.length) html += '<br>' + lista(r.avisos);
      if (r.pasos.length) html += '<br>' + lista(r.pasos);
      r.causas.forEach(c => {
        html += `<br><br><strong>${c.nombre}</strong> (${c.grados.join('; ')})<br>Prueba: ${c.prueba}.<br>` + nota('Por: ' + c.motivos.join(', ') + '.');
      });
      return html + '<br><br>' + nota('Un cribado positivo va al especialista en esa causa para confirmarla y tratarla (AHA/ACC 2a C-EO; en el hiperaldosteronismo, 1 C-EO). Antes de buscar una causa, la HTA debe estar confirmada fuera de la consulta.');
    },
    fragment: r => r.causas.length ? 'Cribar: ' + r.causas.map(c => c.nombre).join(', ') : r.titulo
  },
  {
    key: 'cocienteAldosteronaRenina', title: 'Cociente aldosterona/renina', accent: '#4f3d6b',
    subtitle: 'Cribado del hiperaldosteronismo primario, con los fármacos y el potasio. Endocrine Society 2016, AHA/ACC 2025, ESC 2024',
    incompleteMsg: 'Escribe la aldosterona y la renina.',
    fields: [
      { name: 'aldo', id: 'hs-ar-al', type: 'number', label: 'Aldosterona plasmática', row: 'r1' },
      { name: 'uAldo', id: 'hs-ar-ua', type: 'select', label: 'Unidad de la aldosterona', row: 'r1', options: [
        { value: 'ngdl', label: 'ng/dL' },
        { value: 'pmol', label: 'pmol/L' }] },
      { name: 'renina', id: 'hs-ar-re', type: 'number', label: 'Renina (si es indetectable, el límite de detección)', row: 'r2' },
      { name: 'tipoRenina', id: 'hs-ar-tr', type: 'select', label: 'Tipo de renina', row: 'r2', options: [
        { value: 'arp', label: 'Actividad (ng/mL/h)' },
        { value: 'crd', label: 'Concentración directa (mU/L)' }] },
      { name: 'potasio', id: 'hs-ar-k', type: 'number', label: 'Potasio el día de la extracción (mmol/L)', required: false },
      { name: 'hipoEspontanea', id: 'hs-ar-he', type: 'checkbox', label: 'Hipopotasemia espontánea (sin diuréticos)' },
      { name: 'reninaIndetectable', id: 'hs-ar-ri', type: 'checkbox', label: 'Renina por debajo del límite de detección' },
      { type: 'note', text: 'FÁRMACOS Y FACTORES AL EXTRAER' },
      { name: 'farmARM', id: 'hs-ar-fm', type: 'checkbox', label: 'Espironolactona, eplerenona, amilorida o triamtereno' },
      { name: 'farmDiur', id: 'hs-ar-fd', type: 'checkbox', label: 'Tiazida o diurético de asa' },
      { name: 'farmIecaAra', id: 'hs-ar-fi', type: 'checkbox', label: 'IECA, ARA-II o dihidropiridina de acción corta' },
      { name: 'farmBB', id: 'hs-ar-fb', type: 'checkbox', label: 'Betabloqueante, clonidina, metildopa o AINE' },
      { name: 'estrogenos', id: 'hs-ar-es', type: 'checkbox', label: 'Anticonceptivo con estrógenos o drospirenona, o terapia hormonal' },
      { name: 'restriccionSodio', id: 'hs-ar-rs', type: 'checkbox', label: 'Dieta con restricción de sal' },
      { name: 'edad65', id: 'hs-ar-ed', type: 'checkbox', label: '65 años o más' },
      { name: 'insufRenal', id: 'hs-ar-ir', type: 'checkbox', label: 'Insuficiencia renal' }
    ],
    compute: v => cocienteAldosteronaRenina(v),
    format(r) {
      const dec = r.tr === 'crd' ? 2 : 1;
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>Cociente: <strong>${coma(r.arr.toFixed(dec))}</strong> (${r.unidad})<br>` + lista(r.pasos);
      if (r.falsosNeg.length) html += '<br><br><strong>Pueden dar un falso negativo</strong><br>' + lista(r.falsosNeg);
      if (r.falsosPos.length) html += '<br><br><strong>Pueden dar un falso positivo</strong><br>' + lista(r.falsosPos);
      return html + '<br><br>' + nota('Cortes de la Tabla 6 de la Endocrine Society: 30 (o 20 y 40) con aldosterona en ng/dL y actividad de renina; 750 (o 1000) en pmol/L; 3,7 y 91 con concentración directa de renina, que supone un factor de 8,2 (12 en un ensayo automatizado reciente). Extraer a media mañana, tras 2 horas levantado y 5 a 15 minutos sentado. No interfieren: verapamilo de liberación lenta, hidralazina, prazosina, doxazosina, terazosina.');
    },
    fragment: r => `Cociente ${coma(r.arr.toFixed(r.tr === 'crd' ? 2 : 1))}: ${r.titulo.toLowerCase()}`
  },
  {
    key: 'confirmacionHiperaldosteronismo', title: 'Pruebas de confirmación del hiperaldosteronismo', accent: '#6b4f3d',
    subtitle: 'Supresión con sodio oral, suero, fludrocortisona o captopril. Tabla 7 de la Endocrine Society 2016',
    incompleteMsg: 'Elige la prueba y escribe la aldosterona (en el captopril, también la basal).',
    fields: [
      { name: 'prueba', id: 'hs-cf-pr', type: 'select', label: 'Prueba', options: [
        { value: '', label: 'Elegir' },
        { value: 'oral', label: 'Sobrecarga oral de sodio (aldosterona en orina de 24 h)' },
        { value: 'salinaDecubito', label: 'Suero fisiológico, 2 L en 4 h, en decúbito' },
        { value: 'salinaSentado', label: 'Suero fisiológico, 2 L en 4 h, sentado' },
        { value: 'fludro', label: 'Supresión con fludrocortisona (4 días)' },
        { value: 'captopril', label: 'Captopril, 25 a 50 mg' }] },
      { name: 'unidad', id: 'hs-cf-un', type: 'select', label: 'Unidades', options: [
        { value: 'conv', label: 'Convencionales (ng/dL; µg/24 h en orina)' },
        { value: 'si', label: 'Sistema internacional (pmol/L; nmol/día en orina)' }] },
      { name: 'valor', id: 'hs-cf-va', type: 'number', label: 'Aldosterona al final de la prueba', row: 'r1' },
      { name: 'basal', id: 'hs-cf-ba', type: 'number', label: 'Aldosterona basal (captopril)', row: 'r1', required: false },
      { name: 'sodio', id: 'hs-cf-na', type: 'number', label: 'Sodio en orina de 24 h (mmol; sobrecarga oral)', required: false },
      { name: 'cortisolMenor', id: 'hs-cf-co', type: 'checkbox', label: 'El cortisol final es menor que el basal (sentado y fludrocortisona)' },
      { name: 'reninaSuprimida', id: 'hs-cf-rs', type: 'checkbox', label: 'Actividad de renina de menos de 1 ng/mL/h al final' },
      { name: 'iecaAra', id: 'hs-cf-ia', type: 'checkbox', label: 'Toma IECA o ARA-II (captopril)' }
    ],
    compute: v => confirmacionHiperaldosteronismo(v),
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.pasos)
        + '<br><br>' + nota('Ninguna prueba es el patrón de referencia. La sobrecarga oral y la infusión de suero no se hacen con HTA grave no controlada, insuficiencia renal, arritmia o hipopotasemia grave; durante la prueba se mantiene el potasio en rango normal.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'revascularizacionRenal', title: 'Revascularización de la estenosis de la arteria renal', accent: '#3d5a73',
    subtitle: '¿Angioplastia, stent o tratamiento médico? ESC 2024 y AHA/ACC 2025',
    incompleteMsg: 'Elige la causa y, en la aterosclerosis, el grado de la estenosis.',
    fields: [
      { name: 'causa', id: 'hs-rv-ca', type: 'select', label: 'Causa de la estenosis', options: [
        { value: '', label: 'Elegir' },
        { value: 'atero', label: 'Aterosclerosis' },
        { value: 'fmd', label: 'Displasia fibromuscular' }] },
      { type: 'note', text: 'DISPLASIA FIBROMUSCULAR' },
      { name: 'fmdSignificativa', id: 'hs-rv-fs', type: 'checkbox', label: 'Estenosis hemodinámicamente significativa' },
      { type: 'note', text: 'ATEROSCLEROSIS' },
      { name: 'grado', id: 'hs-rv-gr', type: 'select', label: 'Grado de la estenosis', options: [
        { value: '', label: 'Elegir' },
        { value: 'sig70', label: '70 a 99%' },
        { value: 'sig50', label: '50 a 69% con dilatación posestenótica o gradiente significativo' },
        { value: 'no50', label: '50 a 69% sin dilatación ni gradiente' },
        { value: 'menos50', label: 'Menos de 50%' }] },
      { name: 'icRecurrente', id: 'hs-rv-ic', type: 'checkbox', label: 'IC recurrente, angina inestable o edema pulmonar súbito pese al tratamiento máximo' },
      { name: 'resistente', id: 'hs-rv-re', type: 'checkbox', label: 'HTA resistente' },
      { name: 'rinonPequeno', id: 'hs-rv-rp', type: 'checkbox', label: 'Riñón pequeño unilateral sin explicación, o ERC' },
      { name: 'bilateral', id: 'hs-rv-bi', type: 'checkbox', label: 'Estenosis bilateral, o de un riñón único funcionante' },
      { name: 'deterioroRenal', id: 'hs-rv-dr', type: 'checkbox', label: 'Función renal que empeora pese al tratamiento médico' }
    ],
    compute: v => revascularizacionRenal(v),
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.pasos)
        + '<br><br>' + nota('En la aterosclerosis el stent no es la regla: la base es el tratamiento médico, y la revascularización se reserva para las situaciones de la tabla. En la displasia, la angioplastia va sin stent.');
    },
    fragment: r => r.titulo + (r.clase ? ` (${r.clase})` : '')
  }
];

export default { calculators };
