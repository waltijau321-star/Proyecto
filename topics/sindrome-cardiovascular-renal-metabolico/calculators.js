// topics/sindrome-cardiovascular-renal-metabolico/calculators.js
// 1 herramienta:
// - estadio-ckm: estadificación 0 a 4 del síndrome cardiovascular-renal-metabolico según la guía
//   AHA/ACC/ADA/ASN 2026 (Ndumele CE, et al. Circulation. 2026), que convirtió en guía el aviso
//   presidencial de 2023, con la conducta y el cribado que corresponden a cada estadio.
//   6/12/2026: criterios de la tabla 4 (p. 12), cribado de la p. 14, FIB-4 y apnea del sueño de la
//   p. 64-66, fármacos por estadio de las p. 30-63 y controles de las p. 69-70. La lógica de
//   compute() no cambió: lo que cambió es qué cuenta como cada criterio, y eso va en las etiquetas.
//
// Las ecuaciones PREVENT (Khan SS, et al. Circulation. 2024) NO se implementan aquí: sus
// coeficientes requieren una reproducción exacta que no se puede verificar en este entorno, y
// una calculadora de riesgo mal calibrada es peor que ninguna. Se referencia la herramienta
// oficial de la AHA. Mismo criterio que con Martin-Hopkins en `dislipidemias` y con FRAX en
// `osteoporosis`.
// Sin em dash en el archivo (ver [[feedback-no-em-dash]]).

const CONDUCTA = {
  '0': {
    titulo: 'Estadio 0: sin factores de riesgo CKM',
    que: 'Prevención primordial: mantener el estado con alimentación de patrón mediterráneo o DASH, actividad física con trabajo de fuerza, sueño suficiente y no fumar. No hay indicación de ningún fármaco.',
    cribado: 'Presión arterial, peso y cintura al menos cada año; lípidos, glucemia y filtrado glomerular al menos cada 5 años.'
  },
  '1': {
    titulo: 'Estadio 1: exceso o disfunción de la adiposidad',
    que: 'Actuar sobre la adiposidad: estilo de vida estructurado con meta de perder de un 5 a un 10% del peso; con índice de masa corporal de 27 o más puede añadirse un fármaco basado en GLP-1. La estatina la decide el riesgo PREVENT, no el estadio. Es el estadio donde la regresión es más alcanzable.',
    cribado: 'Presión arterial, peso y cintura al menos cada año; lípidos, glucemia y filtrado glomerular cada 2 a 3 años. Con prediabetes, índice FIB-4 cada 2 a 3 años; con obesidad, preguntar cada año por síntomas de apnea del sueño.'
  },
  '2': {
    titulo: 'Estadio 2: factores metabólicos o enfermedad renal crónica',
    que: 'Tratar cada factor y proteger órgano: presión arterial por debajo de 130/80, estatina según el riesgo PREVENT, control glucémico individualizado, e IECA o ARA a dosis máxima tolerada si hay enfermedad renal con diabetes o con albuminuria. Con diabetes tipo 2 y PREVENT-CVD a 10 años del 7.5% o más, inhibidor de SGLT2 o agonista de GLP-1. Con enfermedad renal, inhibidor de SGLT2 con filtrado de 20 o más y, si con diabetes persiste la albuminuria, finerenona.',
    cribado: 'Al menos anual: presión arterial, HbA1c, perfil lipídico, filtrado glomerular y cociente albúmina/creatinina; índice FIB-4 cada 1 a 2 años si hay diabetes o dos factores cardiometabólicos. Potasio y filtrado a las 2 a 4 semanas de iniciar o subir IECA, ARA o finerenona, y la albuminuria de nuevo a los 3 a 6 meses.'
  },
  '3': {
    titulo: 'Estadio 3: enfermedad cardiovascular subclínica',
    que: 'Intensificar antes del primer evento. Con calcio coronario de más de 100, iniciar o intensificar la estatina y el resto de la prevención. Con pre-insuficiencia cardiaca, estilo de vida y control de los factores intensivos, e inhibidor de SGLT2 de primera línea si además hay diabetes o enfermedad renal. Con enfermedad renal de muy alto riesgo, el esquema renal del estadio 2. Es el último estadio de prevención primaria.',
    cribado: 'Control cada 3 a 6 meses de presión, lípidos, HbA1c, función renal y albuminuria, con reevaluación de los marcadores que definieron el estadio. Valorar seguimiento compartido con cardiología o nefrología.'
  },
  '4a': {
    titulo: 'Estadio 4a: enfermedad cardiovascular clínica sin fallo renal',
    que: 'Terapia dirigida por guías de la enfermedad establecida, sin abandonar los ejes metabólico y renal. Con diabetes tipo 2 y enfermedad aterosclerótica, inhibidor de SGLT2 o agonista de GLP-1; con insuficiencia cardiaca, inhibidor de SGLT2 con filtrado de 20 o más; con aterosclerosis e índice de masa corporal de 27 o más, agonista de GLP-1, evitando naltrexona/bupropión y fentermina. Revisar la polifarmacia.',
    cribado: 'Seguimiento estrecho y multidisciplinar, con optimización del tratamiento antes de cada alta y vigilancia de la transición, que es el periodo de mayor riesgo de reingreso.'
  },
  '4b': {
    titulo: 'Estadio 4b: enfermedad cardiovascular clínica con fallo renal',
    que: 'Como el 4a, pero el fallo renal condiciona la elección y la dosis de casi todos los fármacos y ensombrece el pronóstico. Coordinación explícita con nefrología y cardiología, y valoración de tratamiento renal sustitutivo o trasplante.',
    cribado: 'Seguimiento compartido con nefrología, control del metabolismo mineral y de la anemia, y planificación anticipada de cuidados en el paciente frágil.'
  }
};

export const calculators = [
  {
    key: 'estadio-ckm', title: 'Estadio del síndrome cardiovascular-renal-metabólico', accent: '#3d6b8a',
    subtitle: 'Estadificación 0 a 4 de la guía AHA/ACC/ADA/ASN 2026, con la conducta de cada estadio',
    incompleteMsg: 'Indica si hay enfermedad cardiovascular clínica y marca lo que corresponda.',
    fields: [
      { name: 'clinica', id: 'ckm-clinica', type: 'select', label: 'Enfermedad cardiovascular clínica (cardiopatía isquémica, insuficiencia cardiaca, ictus, enfermedad arterial periférica o fibrilación auricular)', options: [
        { value: '', label: 'Selecciona' },
        { value: 'no', label: 'No' },
        { value: 'si', label: 'Sí, sin fallo renal' },
        { value: 'si-renal', label: 'Sí, con fallo renal (filtrado menor de 15 o tratamiento renal sustitutivo crónico)' } ] },
      { name: 'subclinica', id: 'ckm-subclinica', type: 'checkbox', label: 'Enfermedad cardiovascular subclínica o equivalente: calcio coronario de 100 o más, placa en la angio-TC o índice tobillo-brazo bajo; pre-insuficiencia cardiaca (NT-proBNP de 125 pg/mL o más, troponina ultrasensible elevada o eco alterada); enfermedad renal de muy alto riesgo por KDIGO (filtrado menor de 30, de 30 a 44 con cociente de 30 o más, o de 45 a 59 con cociente de 300 o más); o PREVENT-CVD a 10 años del 20% o más' },
      { name: 'metabolico', id: 'ckm-metabolico', type: 'checkbox', label: 'Factor de riesgo metabólico: diabetes, hipertensión (130/80 mmHg o más, o en tratamiento), triglicéridos de 150 mg/dL o más, o síndrome metabólico' },
      { name: 'renal', id: 'ckm-renal', type: 'checkbox', label: 'Enfermedad renal crónica de riesgo moderado o alto por KDIGO, mantenida 3 meses: cociente albúmina/creatinina de 30 mg/g o más con filtrado de 60 o más, filtrado de 45 a 59 con cociente menor de 300, o filtrado de 30 a 44 con cociente menor de 30' },
      { name: 'adiposidad', id: 'ckm-adiposidad', type: 'checkbox', label: 'Exceso de adiposidad: índice de masa corporal de 25 o más (23 o más en ascendencia asiática), o cintura de 88 cm o más en mujeres y 102 en hombres (80 y 90 en ascendencia asiática)' },
      { name: 'prediabetes', id: 'ckm-prediabetes', type: 'checkbox', label: 'Adiposidad disfuncional: prediabetes (glucemia en ayuno de 100 a 125 mg/dL o HbA1c de 5.7 a 6.4%)' },
      { type: 'note', text: 'El estadio lo determina el criterio más avanzado que se cumpla. Dos ideas del marco importan más que la clasificación: los estadios PUEDEN RETROCEDER (perder peso, remitir la diabetes o revertir la albuminuria devuelven a un estadio anterior), y los determinantes sociales de la salud forman parte explícita del marco porque condicionan la progresión y la viabilidad del tratamiento. Para cuantificar el riesgo, la guía usa las ecuaciones PREVENT, que no se reproducen aquí: usa la herramienta oficial de la AHA.' }
    ],
    compute(v) {
      if (!v.clinica) return null;
      let clave;
      if (v.clinica === 'si-renal') clave = '4b';
      else if (v.clinica === 'si') clave = '4a';
      else if (v.subclinica) clave = '3';
      else if (v.metabolico || v.renal) clave = '2';
      else if (v.adiposidad || v.prediabetes) clave = '1';
      else clave = '0';
      const criterios = [];
      if (v.adiposidad) criterios.push('exceso de adiposidad');
      if (v.prediabetes) criterios.push('prediabetes');
      if (v.metabolico) criterios.push('factor metabólico');
      if (v.renal) criterios.push('enfermedad renal crónica');
      if (v.subclinica) criterios.push('enfermedad cardiovascular subclínica');
      if (v.clinica !== 'no') criterios.push('enfermedad cardiovascular clínica');
      return { clave, info: CONDUCTA[clave], criterios, sinRenal: !v.renal && (v.metabolico || v.subclinica) };
    },
    format: r => {
      let s = `<strong>${r.info.titulo}</strong>. ${r.info.que} <strong>Cribado:</strong> ${r.info.cribado}`;
      if (r.criterios.length) s += ` Criterios presentes: ${r.criterios.join(', ')}.`;
      if (r.sinRenal) s += ' <strong>Comprueba que tienes un cociente albúmina/creatinina reciente:</strong> es la prueba que más cambia el estadio y la que más se omite.';
      if (r.clave === '2' || r.clave === '3') s += ' Los estadios pueden retroceder: la pérdida de peso, la remisión de la diabetes o la reversión de la albuminuria devuelven al paciente a un estadio anterior.';
      return s;
    },
    fragment: r => `Estadio CKM ${r.clave}`
  }
];

export const combinedNote = null;

export default { calculators, combinedNote };
