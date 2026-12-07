// topics/factores-riesgo-cardiovascular/calculators.js
// 4 herramientas, todas con compute() puro (se prueban con casos en tests.js). Ninguna calcula
// PREVENT: sus coeficientes no están en las fuentes del repo, y la guía remite a la calculadora
// oficial de la AHA. Lo que hacen es leer el resultado, que es donde se equivoca la consulta.
// - frcv-prevent: qué hacer con cada resultado de PREVENT (tabla 8 de la guía CKM 2026, p. 19,
//   más la presión de la p. 38 y el cLDL de la p. 63-64). Bibliografía [1] del tema.
// - frcv-calendario: qué medir y cada cuánto según el estadio (recs. 3.1.1, p. 14; FIB-4, p. 64;
//   apnea del sueño, p. 66). [1].
// - frcv-uspstf: estatina en prevención primaria según la USPSTF 2022 (p. 1-3). [2].
// - frcv-peso: respuesta a la pérdida de peso (meta de 5 a 10%, p. 26; respuesta insuficiente a
//   un GLP-1 con menos de 5% a los 3 a 6 meses, p. 69). [1].
// Sin em dash en el archivo (ver [[feedback-no-em-dash]]).

const enRango = (x, min, max) => typeof x === 'number' && isFinite(x) && x >= min && x <= max;
const pct = x => (x == null ? null : x);

/* ---------------- Qué hacer con cada resultado de PREVENT ---------------- */
// Entradas: edad (30 a 79), cvd10, ascvd10, hf10 (10 años, %), ascvd30 (30 años, %; solo de 30 a
// 59), dm2 y erc (booleanos), pas y pad (promedio de la presión, mm Hg). Todo salvo la edad es
// opcional, pero hace falta al menos una cifra de PREVENT.
// Devuelve null (incompleto), { invalido, motivo } o { acciones: [{ eje, texto }], nota }.
export function accionesPrevent({ edad, cvd10, ascvd10, hf10, ascvd30, dm2, erc, pas, pad }) {
  if (edad == null) return null;
  if (!enRango(edad, 30, 79)) return { invalido: true, motivo: 'PREVENT a 10 años se calcula de 30 a 79 años, sin enfermedad cardiovascular.' };
  const cifras = [cvd10, ascvd10, hf10, ascvd30];
  if (cifras.every(x => x == null)) return null;
  if (cifras.some(x => x != null && !enRango(x, 0, 100))) return { invalido: true, motivo: 'Los riesgos de PREVENT van de 0 a 100%.' };
  if ((pas != null && !enRango(pas, 60, 300)) || (pad != null && !enRango(pad, 30, 200))) return { invalido: true, motivo: 'Revisa la presión: sistólica de 60 a 300 y diastólica de 30 a 200 mm Hg.' };

  const acciones = [];
  let nota = '';
  const a30 = edad <= 59 ? pct(ascvd30) : null;
  if (ascvd30 != null && edad > 59) nota = 'El riesgo a 30 años se calcula de 30 a 59 años; a esta edad no se usa.';

  // Estadio
  if (cvd10 != null && cvd10 >= 20) acciones.push({ eje: 'Estadio', texto: 'PREVENT-CVD de 20% o más: equivale a enfermedad cardiovascular subclínica, estadio 3 del síndrome CKM. Intensificar la prevención.' });

  // Presión
  if (pas != null && pad != null) {
    if (pas >= 140 || pad >= 90) {
      acciones.push({ eje: 'Presión', texto: 'Promedio de 140/90 o más: fármaco y estilo de vida, con meta de menos de 130/80.' });
    } else if (pas >= 130 || pad >= 80) {
      const motivos = [];
      if (dm2) motivos.push('diabetes');
      if (erc) motivos.push('enfermedad renal crónica');
      if (cvd10 != null && cvd10 >= 7.5) motivos.push('PREVENT-CVD de 7.5% o más');
      if (motivos.length) acciones.push({ eje: 'Presión', texto: `Hipertensión de 130/80 a 139/89 con ${motivos.join(' y ')}: fármaco y estilo de vida, con meta de menos de 130/80.` });
      else if (cvd10 == null) acciones.push({ eje: 'Presión', texto: 'Hipertensión de 130/80 a 139/89: falta PREVENT-CVD para decidir si toca fármaco (el umbral es 7.5%).' });
      else acciones.push({ eje: 'Presión', texto: 'Hipertensión de 130/80 a 139/89 sin diabetes, enfermedad renal ni PREVENT-CVD de 7.5% o más: no cumple los criterios de fármaco que resume la guía; estilo de vida, y el seguimiento en el tema de Hipertensión arterial.' });
    }
  }

  // Glucosa
  if (dm2) {
    if (cvd10 != null && cvd10 >= 7.5) acciones.push({ eje: 'Diabetes', texto: 'Diabetes tipo 2 con PREVENT-CVD de 7.5% o más: el plan incluye un iSGLT2 o un fármaco basado en GLP-1 con beneficio cardiovascular demostrado.' });
    else if (cvd10 == null) acciones.push({ eje: 'Diabetes', texto: 'Diabetes tipo 2: falta PREVENT-CVD para el umbral de 7.5% de iSGLT2 o GLP-1.' });
  }

  // Lípidos
  if ((dm2 || erc) && edad >= 40) acciones.push({ eje: 'Lípidos', texto: `${dm2 && erc ? 'Diabetes tipo 2 y enfermedad renal' : dm2 ? 'Diabetes tipo 2' : 'Enfermedad renal crónica'} a partir de los 40 años: apoya la estatina por sí misma.` });
  if (ascvd10 != null) {
    if (ascvd10 >= 5) acciones.push({ eje: 'Lípidos', texto: 'PREVENT-ASCVD de 5% o más: iniciar hipolipemiante.' });
    else if (ascvd10 >= 3) acciones.push({ eje: 'Lípidos', texto: 'PREVENT-ASCVD de 3 a menos de 5%: considerar hipolipemiante tras valorar potenciadores de riesgo, riesgo a 30 años o calcio coronario.' });
    if (ascvd10 >= 3 && ascvd10 < 10) acciones.push({ eje: 'Calcio coronario', texto: 'PREVENT-ASCVD de 3 a menos de 10%: si la decisión sigue siendo incierta, el calcio coronario puede informarla.' });
  }
  if (a30 != null && a30 >= 10 && !(ascvd10 != null && ascvd10 >= 5)) acciones.push({ eje: 'Lípidos', texto: 'PREVENT-ASCVD a 30 años de 10% o más: considerar hipolipemiante.' });

  // Insuficiencia cardiaca
  if (hf10 != null && hf10 >= 5) acciones.push({ eje: 'Insuficiencia cardiaca', texto: 'PREVENT-HF de 5% o más: buscar pre-insuficiencia cardiaca con NT-proBNP o troponina ultrasensible y, según el resultado, ecocardiograma.' });

  if (!acciones.length) acciones.push({ eje: 'Sin umbral', texto: 'Con estos datos no se alcanza ningún umbral de la tabla 8: estilo de vida y repetir las mediciones con la frecuencia del estadio.' });
  return { acciones, nota };
}

/* ---------------- Qué medir y cada cuánto ---------------- */
// estadio: '0' | '1' | '2' (2 o más). prediabetes, dmOFactores (diabetes tipo 2 o 2 o más
// factores cardiometabólicos) y obesidad: booleanos.
// Devuelve null, { invalido, motivo } o { items: [string] }.
export function calendarioMediciones({ estadio, prediabetes, dmOFactores, obesidad }) {
  if (!estadio) return null;
  if (!['0', '1', '2'].includes(estadio)) return { invalido: true, motivo: 'El estadio va de 0 a 4.' };
  if (estadio === '0' && (prediabetes || dmOFactores || obesidad)) return { invalido: true, motivo: 'Con prediabetes, diabetes, factores cardiometabólicos u obesidad ya no es estadio 0.' };
  const items = [
    'Índice de masa corporal y perímetro de cintura: al menos cada año.',
    'Presión arterial: al menos cada año.'
  ];
  if (estadio === '0') items.push('Lípidos, glucemia y filtrado glomerular: al menos cada 5 años.');
  if (estadio === '1') items.push('Lípidos, glucemia y filtrado glomerular: al menos cada 2 a 3 años.');
  if (estadio === '2') {
    items.push('Lípidos y glucemia: al menos cada año.');
    items.push('Filtrado glomerular y cociente albúmina/creatinina en orina: al menos cada año.');
  }
  if (dmOFactores) items.push('FIB-4 (hígado graso): cada 1 a 2 años.');
  else if (prediabetes && estadio === '1') items.push('FIB-4 (hígado graso): es razonable cada 2 a 3 años.');
  if (obesidad) items.push('Síntomas de apnea del sueño: es razonable buscarlos cada año con una herramienta validada.');
  return { items };
}

/* ---------------- Estatina según la USPSTF 2022 ---------------- */
// edad (años), factores (número de: dislipidemia, diabetes, hipertensión, tabaquismo), riesgo
// (% a 10 años con las ecuaciones de cohortes agrupadas), ldl190 (cLDL de más de 190 o
// hipercolesterolemia familiar) y ecv (enfermedad cardiovascular conocida): booleanos.
// Devuelve null, { invalido, motivo } o { grado: 'B'|'C'|'I'|null, plan }.
export function estatinaUSPSTF({ edad, factores, riesgo, ldl190, ecv }) {
  if (edad == null) return null;
  if (!enRango(edad, 18, 120)) return { invalido: true, motivo: 'La edad va de 18 a 120 años.' };
  if (riesgo != null && !enRango(riesgo, 0, 100)) return { invalido: true, motivo: 'El riesgo a 10 años va de 0 a 100%.' };
  if (ecv) return { grado: null, plan: 'Ya tiene enfermedad cardiovascular: es prevención secundaria y esta recomendación no aplica.' };
  if (ldl190) return { grado: null, plan: 'No aplica con cLDL de más de 190 mg/dL ni en la hipercolesterolemia familiar: son poblaciones de riesgo muy alto que siguen otras guías (ver Dislipidemias).' };
  if (edad < 40) return { grado: null, plan: 'La recomendación es para adultos de 40 años o más.' };
  if (edad >= 76) return { grado: 'I', plan: 'A los 76 años o más, la evidencia es insuficiente para valorar beneficios y daños de iniciar una estatina en prevención primaria (declaración I).' };
  if (!factores) return { grado: null, plan: 'Sin dislipidemia, diabetes, hipertensión ni tabaquismo no entra en las recomendaciones B ni C, que exigen al menos uno de esos factores.' };
  if (riesgo == null) return null;
  if (riesgo >= 10) return { grado: 'B', plan: 'Prescribir una estatina (recomendación B), una vez explicada la razón y si el paciente acepta tomarla. La intensidad moderada parece razonable para la mayoría.' };
  if (riesgo >= 7.5) return { grado: 'C', plan: 'Ofrecerla de forma selectiva (recomendación C): el beneficio es menor que con 10% o más, y decide el valor que el paciente da al beneficio frente a los daños y la molestia de una pastilla diaria.' };
  return { grado: null, plan: 'Con riesgo menor de 7.5% no entra en las recomendaciones B ni C.' };
}

/* ---------------- Respuesta a la pérdida de peso ---------------- */
// inicial y actual (kg), meses de tratamiento, glp1 (booleano).
// Devuelve null, { invalido, motivo } o { pct, insuficiente, plan }.
export function respuestaPeso({ inicial, actual, meses, glp1 }) {
  if (inicial == null || actual == null) return null;
  if (!enRango(inicial, 20, 400) || !enRango(actual, 20, 400)) return { invalido: true, motivo: 'El peso va de 20 a 400 kg.' };
  if (meses != null && !enRango(meses, 0, 120)) return { invalido: true, motivo: 'Los meses van de 0 a 120.' };
  const p = Math.round((inicial - actual) / inicial * 1000) / 10;
  let plan;
  if (p < 0) plan = `Subió ${Math.abs(p)}% del peso inicial.`;
  else if (p >= 10) plan = `Perdió ${p}% del peso inicial: alcanzó la meta de 5 a 10%.`;
  else if (p >= 5) plan = `Perdió ${p}% del peso inicial: está dentro de la meta de 5 a 10%.`;
  else plan = `Perdió ${p}% del peso inicial: todavía por debajo de 5%.`;
  let insuficiente = null;
  if (glp1) {
    if (meses == null) plan += ' Indica los meses de tratamiento para juzgar la respuesta al fármaco.';
    else if (meses < 3) plan += ' Con el fármaco basado en GLP-1 aún es pronto: la respuesta se revisa a los 3 a 6 meses.';
    else if (p < 5) {
      insuficiente = true;
      plan += ` Respuesta insuficiente al fármaco basado en GLP-1 (menos de 5% a los ${meses} meses): subir la dosis, cambiar a otro fármaco con beneficio similar o derivar a un especialista en peso.`;
    } else {
      insuficiente = false;
      plan += ' Respuesta suficiente al fármaco; seguir con un programa de mantenimiento que insista en la actividad física.';
    }
  }
  return { pct: p, insuficiente, plan };
}

export const calculators = [
  {
    key: 'frcv-prevent', title: 'Qué hacer con el resultado de PREVENT', accent: '#7a3b2e',
    subtitle: 'Tabla 8 de la guía AHA/ACC/ADA/ASN 2026: un umbral por desenlace',
    incompleteMsg: 'Indica la edad y al menos una cifra de PREVENT. Las ecuaciones se calculan con la herramienta oficial de la AHA.',
    fields: [
      { name: 'edad', id: 'frcv-pv-edad', type: 'number', label: 'Edad (años)', placeholder: 'ej. 55' },
      { name: 'cvd10', id: 'frcv-pv-cvd', type: 'number', required: false, label: 'PREVENT-CVD a 10 años (%)', placeholder: 'ej. 8.2', row: 'r1' },
      { name: 'ascvd10', id: 'frcv-pv-ascvd', type: 'number', required: false, label: 'PREVENT-ASCVD a 10 años (%)', placeholder: 'ej. 4.6', row: 'r1' },
      { name: 'hf10', id: 'frcv-pv-hf', type: 'number', required: false, label: 'PREVENT-HF a 10 años (%)', placeholder: 'ej. 3.1', row: 'r2' },
      { name: 'ascvd30', id: 'frcv-pv-ascvd30', type: 'number', required: false, label: 'PREVENT-ASCVD a 30 años (%), de 30 a 59 años', placeholder: 'ej. 12', row: 'r2' },
      { name: 'pas', id: 'frcv-pv-pas', type: 'number', required: false, label: 'Sistólica promedio (mm Hg)', placeholder: 'ej. 134', row: 'r3' },
      { name: 'pad', id: 'frcv-pv-pad', type: 'number', required: false, label: 'Diastólica promedio (mm Hg)', placeholder: 'ej. 84', row: 'r3' },
      { name: 'dm2', id: 'frcv-pv-dm2', type: 'checkbox', label: 'Diabetes tipo 2' },
      { name: 'erc', id: 'frcv-pv-erc', type: 'checkbox', label: 'Enfermedad renal crónica' },
      { type: 'note', text: 'Solo para adultos sin enfermedad cardiovascular: en el estadio 4 PREVENT no se usa. Cada umbral viene de una guía distinta (síndrome CKM 2026, presión 2025, dislipidemia 2026) y la tabla 8 los reúne.' }
    ],
    compute(v) {
      return accionesPrevent(v);
    },
    format: r => {
      if (r.invalido) return r.motivo;
      const lista = r.acciones.map(a => `<li><strong>${a.eje}.</strong> ${a.texto}</li>`).join('');
      return `<ul style="margin:0;padding-left:18px;">${lista}</ul>${r.nota ? `<p style="margin:8px 0 0;">${r.nota}</p>` : ''}`;
    },
    fragment: r => r.invalido ? 'PREVENT: datos no válidos' : 'PREVENT: ' + r.acciones.map(a => a.eje.toLowerCase()).join(', ')
  },
  {
    key: 'frcv-calendario', title: 'Qué medir y cada cuánto', accent: '#2e6b7a',
    subtitle: 'Mediciones mínimas según el estadio del síndrome CKM (guía 2026)',
    incompleteMsg: 'Elige el estadio del síndrome cardiovascular-renal-metabólico.',
    fields: [
      { name: 'estadio', id: 'frcv-cal-estadio', type: 'select', label: 'Estadio del síndrome CKM', options: [
        { value: '', label: 'Selecciona' },
        { value: '0', label: 'Estadio 0: sin factores' },
        { value: '1', label: 'Estadio 1: exceso o disfunción del tejido adiposo' },
        { value: '2', label: 'Estadio 2 a 4: factores metabólicos, enfermedad renal o más' }
      ] },
      { name: 'prediabetes', id: 'frcv-cal-pred', type: 'checkbox', label: 'Prediabetes' },
      { name: 'dmOFactores', id: 'frcv-cal-dm', type: 'checkbox', label: 'Diabetes tipo 2, o 2 o más factores cardiometabólicos' },
      { name: 'obesidad', id: 'frcv-cal-obes', type: 'checkbox', label: 'Obesidad' },
      { type: 'note', text: 'Son frecuencias mínimas ("al menos"): más seguido si algo cambia. El estadio se asigna en el tema de Síndrome cardiovascular-renal-metabólico.' }
    ],
    compute(v) {
      return calendarioMediciones(v);
    },
    format: r => {
      if (r.invalido) return r.motivo;
      return `<ul style="margin:0;padding-left:18px;">${r.items.map(i => `<li>${i}</li>`).join('')}</ul>`;
    },
    fragment: r => r.invalido ? 'calendario: datos no válidos' : `calendario: ${r.items.length} mediciones`
  },
  {
    key: 'frcv-uspstf', title: 'Estatina en prevención primaria (USPSTF 2022)', accent: '#5a4f8c',
    subtitle: 'Recomendación B, C o I según edad, factores y riesgo a 10 años',
    incompleteMsg: 'Indica la edad; de 40 a 75 años con algún factor, también el riesgo a 10 años.',
    fields: [
      { name: 'edad', id: 'frcv-us-edad', type: 'number', label: 'Edad (años)', placeholder: 'ej. 58', row: 'r1' },
      { name: 'riesgo', id: 'frcv-us-riesgo', type: 'number', required: false, label: 'Riesgo a 10 años con cohortes agrupadas (%)', placeholder: 'ej. 9', row: 'r1' },
      { name: 'dislip', id: 'frcv-us-dislip', type: 'checkbox', label: 'Dislipidemia' },
      { name: 'diabetes', id: 'frcv-us-dm', type: 'checkbox', label: 'Diabetes' },
      { name: 'hta', id: 'frcv-us-hta', type: 'checkbox', label: 'Hipertensión' },
      { name: 'tabaco', id: 'frcv-us-tab', type: 'checkbox', label: 'Tabaquismo' },
      { name: 'ldl190', id: 'frcv-us-ldl', type: 'checkbox', label: 'cLDL de más de 190 mg/dL o hipercolesterolemia familiar' },
      { name: 'ecv', id: 'frcv-us-ecv', type: 'checkbox', label: 'Enfermedad cardiovascular conocida' },
      { type: 'note', text: 'La USPSTF fijó sus umbrales con las ecuaciones de cohortes agrupadas (PCE), no con PREVENT: no se mezclan.' }
    ],
    compute(v) {
      const factores = [v.dislip, v.diabetes, v.hta, v.tabaco].filter(Boolean).length;
      return estatinaUSPSTF({ edad: v.edad, factores, riesgo: v.riesgo, ldl190: v.ldl190, ecv: v.ecv });
    },
    format: r => {
      if (r.invalido) return r.motivo;
      return `<strong>${r.grado ? 'Recomendación ' + r.grado : 'Sin recomendación B, C ni I'}.</strong> ${r.plan}`;
    },
    fragment: r => r.invalido ? 'USPSTF: datos no válidos' : (r.grado ? `estatina USPSTF: ${r.grado}` : 'estatina USPSTF: fuera de B, C e I')
  },
  {
    key: 'frcv-peso', title: 'Respuesta a la pérdida de peso', accent: '#8a6a1f',
    subtitle: 'Meta de 5 a 10% y respuesta a un fármaco basado en GLP-1 (guía CKM 2026)',
    incompleteMsg: 'Indica el peso inicial y el actual; si recibe un fármaco basado en GLP-1, también los meses.',
    fields: [
      { name: 'inicial', id: 'frcv-pe-ini', type: 'number', label: 'Peso inicial (kg)', placeholder: 'ej. 96', row: 'r1' },
      { name: 'actual', id: 'frcv-pe-act', type: 'number', label: 'Peso actual (kg)', placeholder: 'ej. 92', row: 'r1' },
      { name: 'meses', id: 'frcv-pe-meses', type: 'number', required: false, label: 'Meses de tratamiento', placeholder: 'ej. 4' },
      { name: 'glp1', id: 'frcv-pe-glp1', type: 'checkbox', label: 'Recibe un fármaco basado en GLP-1 para bajar de peso' },
      { type: 'note', text: 'Con un GLP-1, la respuesta se revisa a los 3 a 6 meses; menos de 5% es respuesta insuficiente.' }
    ],
    compute(v) {
      return respuestaPeso(v);
    },
    format: r => {
      if (r.invalido) return r.motivo;
      const titulo = r.insuficiente === true ? 'Respuesta insuficiente' : r.pct >= 5 ? 'Meta alcanzada' : r.pct < 0 ? 'Aumento de peso' : 'Por debajo de 5%';
      return `<strong>${titulo}.</strong> ${r.plan}`;
    },
    fragment: r => r.invalido ? 'peso: datos no válidos' : `pérdida de peso: ${r.pct}%`
  }
];
