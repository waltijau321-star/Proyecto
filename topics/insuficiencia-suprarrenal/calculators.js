// topics/insuficiencia-suprarrenal/calculators.js - ¿es una crisis?, lectura de cortisol y ACTH, y dosis en enfermedad o cirugía.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Crisis: tabla 9 y recomendación 3.2 de [3]; dosis de [1].   Cortisol: cortes de [1], [2] y [3], uno por contexto.   Dosis: tabla 3 de [1] y [4].
// El descenso de corticoides y su cobertura en estrés ya están en engine/general-calc.js (`descensoCorticoides`): aquí no se repiten.
// Ninguna es una escala validada: ordenan lo que piden las guías.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;

/* ---------- ¿Es una crisis? ---------- */

export function crisisSuprarrenal(v) {
  if (!['conocida', 'corticoides', 'otro', 'ninguno'].includes(v.riesgo) || !['si', 'no'].includes(v.hipotension)) return null;
  const sintomas = ['vomito', 'fatiga', 'fiebre', 'conciencia'].filter(k => v[k]).length;
  const riesgo = v.riesgo !== 'ninguno', baja = v.hipotension === 'si';
  const liquidos = v.fragil ? 'Solución salina al 0.9 % en cargas pequeñas, revisando pulmones: tiene riesgo de sobrecarga.' : 'Solución salina al 0.9 %, 1 litro en la primera hora.';
  const trata = ['Hidrocortisona 100 mg IV ya; IM si no hay vena.', liquidos, ...(v.glucosa ? ['Glucosa baja: corregirla de inmediato.'] : []), 'Cortisol y ACTH antes, solo si no retrasa.', 'Después, hidrocortisona 200 mg en 24 horas, o 50 mg cada 6.', 'Buscar el detonante.'];
  if (baja && sintomas && riesgo) return R('crisis', 'Crisis suprarrenal: tratar ya', C_ROJO, trata, { sintomas });
  if (baja && riesgo) return R('probable', 'Hipotensión con riesgo: tratar como crisis', C_ROJO, trata, { sintomas });
  if (baja && sintomas) return R('posible', 'Posible: tenerla en la lista', C_NARANJA, ['Tratar sepsis, hemorragia y demás causas de choque.', 'Tomar cortisol y ACTH.', 'Si no responde a líquidos o hay sodio bajo, potasio alto o piel oscura: hidrocortisona 100 mg IV sin esperar.', 'Preguntar por pastillas, inhaladores, cremas e inyecciones de corticoide.'], { sintomas });
  if (baja) return R('otra', 'Buscar primero otra causa de hipotensión', C_AMBAR, ['Revisar medicamentos, sangrado, corazón y deshidratación.', 'Si no se explica, cortisol y ACTH.'], { sintomas });
  if (riesgo && (v.vomito || v.conciencia)) return R('inminente', 'Aún no hay choque, pero puede venir', C_ROJO, ['Hidrocortisona 100 mg IM o IV ahora.', 'Vigilar en urgencias: la presión cae después.', ...(v.glucosa ? ['Glucosa baja: corregirla de inmediato.'] : []), 'Sodio, potasio, glucosa y creatinina.'], { sintomas });
  if (riesgo && v.fiebre) return R('subir', 'No es crisis: subir la dosis hoy', C_AMBAR, ['Con reemplazo: doble con 38 °C, triple con 39 °C.', 'Con corticoides por otra enfermedad: al menos hidrocortisona 40 mg o prednisona 10 mg al día.', 'Si vomita: 100 mg IM y urgencias.'], { sintomas });
  if (sintomas || v.glucosa) return R('estudiar', 'No parece crisis', C_AZUL, ['Cortisol y ACTH de la mañana si los síntomas no se explican.', 'Si aparece hipotensión o vómito: volver a valorar.'], { sintomas });
  return R('no', 'Sin datos de crisis', C_VERDE, [riesgo ? 'Repasar su plan para fiebre y vómito.' : 'Seguir el estudio habitual.'], { sintomas });
}

/* ---------- Cortisol y ACTH ---------- */

// Cada guía publica su corte en las dos unidades o en una; la conversión es 27.59.
export const CORTES = {
  suprarrenal: { ug: [5, null], nmol: [140, null] },
  hipofisis: { ug: [3, 15], nmol: [83, 414] },
  corticoides: { ug: [5, 10], nmol: [150, 300] }
};
const PICO = { ug: 18, nmol: 500 };
export function cortisolLectura(v) {
  const c = CORTES[v.contexto], u = v.unidad;
  if (!c || !['ug', 'nmol'].includes(u) || !num(v.cortisol)) return null;
  if (v.cortisol > (u === 'ug' ? 150 : 4200)) return null;
  const [lo, hi] = c[u], d = [];
  if (v.hora) return R('hora', 'La muestra no sirve para descartar', C_AMBAR, ['Se tomó a otra hora, o con hidrocortisona reciente.', 'Repetir entre las 6 y las 10, con 18 a 24 horas sin hidrocortisona.', 'Si está grave, tratar sin esperar.']);
  if (v.cbg === 'alta') d.push('Estrógenos orales o embarazo suben la cifra: puede ocultar una insuficiencia.');
  if (v.cbg === 'baja') d.push('Albúmina baja, cirrosis, nefrosis o enfermedad grave bajan la cifra: puede parecer insuficiencia sin serlo.');
  if (v.contexto === 'corticoides') {
    if (v.cortisol < lo) return R('suprimido', 'Eje todavía apagado', C_ROJO, ['Seguir con la dosis baja y repetir en meses.', 'Cobertura en enfermedad o cirugía.', 'Más de 1 año así: endocrinología.', ...d]);
    if (v.cortisol <= hi) return R('recuperando', 'Se está recuperando', C_AMBAR, ['Seguir con la dosis baja y repetir en semanas o meses.', 'Cobertura en enfermedad o cirugía.', ...d]);
    return R('recuperado', 'Eje recuperado', C_VERDE, ['Se puede suspender el corticoide.', 'Explicarle qué síntomas deben hacerlo volver.', ...d]);
  }
  if (num(v.pico)) {
    if (v.pico < v.cortisol) return null;
    if (v.pico < PICO[u]) return R('confirmada', 'Insuficiencia suprarrenal confirmada', C_ROJO, [
      v.acth === 'alta' || v.acth === 'algo' ? 'ACTH alta: falla la suprarrenal. Renina, aldosterona y anticuerpos contra 21-hidroxilasa.' : v.acth === 'baja' ? 'ACTH baja o normal: hipófisis o corticoides. Preguntar de nuevo y pedir resonancia.' : 'Medir ACTH para saber dónde falla.',
      'Iniciar reemplazo, y enseñar el plan de fiebre y vómito.', 'Usar el corte del propio laboratorio si es distinto.', ...d]);
    if (v.acth === 'alta' || v.acth === 'algo') return R('temprana', 'Respuesta normal con ACTH alta', C_AMBAR, ['Puede ser una falla suprarrenal que empieza: medir renina y aldosterona, y repetir.', ...d]);
    return R('normal', 'Respuesta normal', C_VERDE, ['Hace poco probable la insuficiencia.', 'Excepción: daño de hipófisis de hace pocas semanas. La glándula aún responde; repetir después.', ...d]);
  }
  if (v.contexto === 'suprarrenal') {
    if (v.cortisol < lo && v.acth === 'alta') return R('primaria', 'Muy sugestivo de falla suprarrenal', C_ROJO, ['Iniciar reemplazo. Si hay prueba de estímulo, confirma.', 'Renina, aldosterona y anticuerpos contra 21-hidroxilasa.', ...d]);
    if (v.cortisol < lo && v.acth === 'baja') return R('central', 'Cortisol bajo sin ACTH alta', C_NARANJA, ['No es suprarrenal: pensar en hipófisis o corticoides.', 'Leerla de nuevo con ese contexto.', ...d]);
    if (v.acth === 'alta' && v.cortisol >= lo) return R('temprana', 'Puede ser una falla que empieza', C_AMBAR, ['ACTH muy alta con cortisol aún presente.', 'Prueba de estímulo, renina y aldosterona.', ...d]);
    return R('estimulo', v.cortisol < lo ? 'Bajo: falta la prueba de estímulo' : 'No descarta: prueba de estímulo', v.cortisol < lo ? C_NARANJA : C_AMBAR, ['La guía no fija una cifra para descartar.', v.acth === 'algo' ? 'La ACTH sube, pero no llega al doble del límite.' : 'Leer junto con la ACTH de la misma muestra.', ...(v.cortisol < lo ? ['Con síntomas, tratar mientras se confirma.'] : []), ...d]);
  }
  if (v.acth === 'alta') return R('primaria', 'ACTH alta: no es la hipófisis', C_NARANJA, ['Leerla de nuevo con el contexto suprarrenal.', ...d]);
  if (v.cortisol < lo) return R('central', 'Apoya falla de la hipófisis', C_ROJO, ['Hidrocortisona 15 a 20 mg al día, sin fludrocortisona.', 'Corticoide antes que levotiroxina.', 'Resonancia y los demás ejes.', ...d]);
  if (v.cortisol > hi) return R('normal', 'Insuficiencia poco probable', C_VERDE, ['Buscar otra explicación de los síntomas.', ...d]);
  return R('estimulo', 'En medio: prueba de estímulo', C_AMBAR, ['Con síntomas importantes, tratar mientras se confirma.', ...d]);
}

/* ---------- Dosis en enfermedad o cirugía ---------- */

export function dosisEstres(v) {
  const oral = { f38: 2, f39: 3, local: 2 }, inyecta = ['vomito', 'colon', 'moderada', 'mayor', 'parto'];
  if (!(v.sit in oral) && !inyecta.includes(v.sit)) return null;
  if (v.alarma) return R('crisis', 'Es una urgencia, no un ajuste', C_ROJO, ['Hidrocortisona 100 mg IV o IM ya, y solución salina.', 'Trasladar a urgencias.']);
  if (v.sit === 'vomito') return R('vomito', 'Inyección ahora y a urgencias', C_ROJO, ['Hidrocortisona 100 mg IM o subcutánea.', 'Acudir aunque mejore: la inyección dura pocas horas.', 'En el hospital: 200 mg en 24 horas, IV.']);
  if (v.sit === 'colon') return R('colon', 'No basta la pastilla', C_NARANJA, ['El laxante deshidrata y arrastra el medicamento.', 'Dosis doble y líquidos con sal durante la preparación.', 'Hidrocortisona 100 mg IV o IM al empezar.', 'Dosis doble el resto del día.']);
  if (v.sit === 'moderada') return R('moderada', 'Hidrocortisona 25 a 75 mg en 24 horas', C_AMBAR, ['Por 1 o 2 días, IV o según tolere.', 'Con anestesia general o regional, muchos usan ya el esquema mayor.', 'Después, la dosis de siempre.']);
  if (v.sit === 'mayor' || v.sit === 'parto') return R(v.sit, '100 mg IV y 200 mg en 24 horas', C_ROJO, [v.sit === 'parto' ? '100 mg IV al iniciar el trabajo de parto activo. Igual en la cesárea.' : '100 mg IV en la inducción de la anestesia.', '200 mg en infusión de 24 horas, o 50 mg cada 6 horas.', v.sit === 'parto' ? 'Tras el parto, mantener 24 a 48 horas y bajar pronto.' : 'Al volver a comer, dosis oral doble por 48 horas.', 'Fludrocortisona: no hace falta mientras reciba más de 50 mg al día.']);
  if (!num(v.dosis) || v.dosis < 5 || v.dosis > 60) return null;
  const total = v.dosis * oral[v.sit];
  const x = { total };
  return R(v.sit, `Hidrocortisona ${total} mg al día`, C_AMBAR, [
    oral[v.sit] === 3 ? 'El triple de su dosis, repartido igual que siempre.' : 'El doble de su dosis, repartido igual que siempre.',
    v.sit === 'local' ? 'El día del procedimiento, con una toma antes. Al día siguiente, la de siempre si se siente bien.' : 'Hasta recuperarse, por lo común 2 o 3 días. Luego regresa a la de siempre.',
    'Más líquidos con sal.', 'Si vomita una dosis: 100 mg IM y urgencias.',
    ...(v.dosis > 30 ? ['Su dosis habitual supera lo usual (15 a 25 mg): revisar por qué.'] : [])
  ], x);
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options], required: false });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const SINO = [{ value: 'si', label: 'Sí' }, { value: 'no', label: 'No' }];

export const calculators = [
  {
    key: 'crisisSuprarrenal', title: '¿Es una crisis suprarrenal?', accent: C_ROJO,
    subtitle: 'Se decide con la clínica, sin laboratorio',
    incompleteMsg: 'Elige el riesgo previo y si hay hipotensión.',
    fields: [
      sel('riesgo', 'isc-rie', '¿Tiene riesgo previo?', [{ value: 'conocida', label: 'Insuficiencia ya conocida' }, { value: 'corticoides', label: 'Corticoides actuales o recientes, por cualquier vía' }, { value: 'otro', label: 'Hipófisis, inmunoterapia, tuberculosis u opioides' }, { value: 'ninguno', label: 'Ninguno conocido' }]),
      sel('hipotension', 'isc-hip', '¿Hipotensión o choque?', SINO),
      chk('vomito', 'isc-vom', 'Náusea, vómito o diarrea'),
      chk('fatiga', 'isc-fat', 'Fatiga intensa'),
      chk('fiebre', 'isc-fie', 'Fiebre'),
      chk('conciencia', 'isc-con', 'Somnolencia, confusión o convulsiones'),
      chk('glucosa', 'isc-glu', 'Glucosa baja'),
      chk('fragil', 'isc-fra', 'Insuficiencia cardiaca o renal, o edad avanzada')
    ],
    compute: v => crisisSuprarrenal(v),
    format: r => formatear(r, 'ESE/Endocrine Society 2024 y Endocrine Society 2016. Adultos.'),
    fragment: r => r.titulo
  },
  {
    key: 'cortisolLectura', title: 'Leer cortisol y ACTH', accent: C_AZUL,
    subtitle: 'Muestra de la mañana, en persona estable',
    incompleteMsg: 'Elige qué sospechas y la unidad, y escribe el cortisol. El pico no puede ser menor que el basal.',
    fields: [
      sel('contexto', 'isl-con', '¿Qué sospechas?', [{ value: 'suprarrenal', label: 'Falla de la suprarrenal' }, { value: 'hipofisis', label: 'Hipófisis, inmunoterapia u opioides' }, { value: 'corticoides', label: 'Está retirando corticoides' }]),
      sel('unidad', 'isl-uni', 'Unidad del laboratorio', [{ value: 'ug', label: 'µg/dL' }, { value: 'nmol', label: 'nmol/L' }]),
      n('cortisol', 'isl-cor', 'Cortisol de la mañana', '4.2', 'isl1', '0.1'),
      n('pico', 'isl-pic', 'Pico tras estímulo (si se hizo)', '', 'isl1', '0.1'),
      sel('acth', 'isl-act', 'ACTH de la misma muestra', [{ value: 'alta', label: 'Más del doble del límite alto' }, { value: 'algo', label: 'Alta, sin llegar al doble' }, { value: 'baja', label: 'Baja o normal' }, { value: 'nd', label: 'No la tengo' }]),
      sel('cbg', 'isl-cbg', '¿Algo que altere la cifra?', [{ value: 'no', label: 'No' }, { value: 'alta', label: 'Estrógenos orales o embarazo' }, { value: 'baja', label: 'Albúmina baja, cirrosis, nefrosis o enfermedad grave' }]),
      chk('hora', 'isl-hor', 'Se tomó a otra hora o con hidrocortisona reciente')
    ],
    compute: v => cortisolLectura(v),
    format: r => formatear(r, 'Endocrine Society 2016 (dos guías) y ESE/Endocrine Society 2024. Los cortes cambian según el método del laboratorio. No usar en crisis ni para el choque séptico.'),
    fragment: r => r.titulo
  },
  {
    key: 'dosisEstres', title: 'Dosis en enfermedad o cirugía', accent: C_NARANJA,
    subtitle: 'Adulto que ya recibe hidrocortisona de reemplazo',
    incompleteMsg: 'Elige la situación. Para fiebre o procedimiento menor, escribe la dosis diaria (5 a 60 mg).',
    fields: [
      sel('sit', 'isd-sit', 'Situación', [{ value: 'f38', label: 'Fiebre de 38 °C o infección en casa' }, { value: 'f39', label: 'Fiebre de 39 °C o más' }, { value: 'vomito', label: 'Vómito o diarrea que no deja absorber' }, { value: 'local', label: 'Dentista o anestesia local' }, { value: 'colon', label: 'Colonoscopia' }, { value: 'moderada', label: 'Cirugía menor o moderada' }, { value: 'mayor', label: 'Cirugía mayor o trauma' }, { value: 'parto', label: 'Parto o cesárea' }]),
      n('dosis', 'isd-dos', 'Hidrocortisona diaria habitual (mg)', '20', null, '2.5'),
      chk('alarma', 'isd-ala', 'Hipotensión, desmayo, confusión o somnolencia')
    ],
    compute: v => dosisEstres(v),
    format: r => formatear(r, 'Endocrine Society, 2016, y revisión de 2019. Quien toma prednisona u otro corticoide por otra enfermedad: usar «Descenso de corticoides», en las calculadoras generales.'),
    fragment: r => r.titulo
  }
];
