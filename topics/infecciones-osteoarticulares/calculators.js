// topics/infecciones-osteoarticulares/calculators.js - Osteomielitis vertebral (biopsia y antibiótico empírico),
// definición EBJIS de la infección protésica y estrategia quirúrgica en la prótesis infectada.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Berbari 2015, guía IDSA de la osteomielitis vertebral nativa: recomendaciones 14 a 17 (biopsia y cirugía),
//       21 a 23 (biopsia no diagnóstica o con contaminante), 24 y 25 (cuándo empezar el empírico), 26 y 27
//       (duración) y el pasaje "holding antibiotics when feasible for 1-2 weeks is reasonable".
//   [3] McNally 2021, definición EBJIS, tomada del texto porque su figura 1 es una imagen: los criterios que
//       confirman con uno solo, la regla de "infection likely" ("a clinical sign or raised serum C-reactive protein
//       (CRP), together with another positive test") y lo que la hace improbable. El texto valida como confirmatoria
//       la alfa-defensina de laboratorio y llama menos exacta a la de flujo lateral: la pantalla solo usa la primera,
//       y lo dice.
//   [4] Izakovicova 2019 y [5] Li 2018: criterios del desbridamiento con retención, del recambio en uno y dos tiempos
//       y de la supresión. Las dos revisiones difieren en el intervalo largo (8 semanas en [5]; 4 a 6, sin pasar de
//       8, en [4]) y la pantalla da las dos cifras.
//   [9] Bernard 2021 (DATIPO): 6 frente a 12 semanas.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_OSTEO = '#4a5d7a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);

const EMPIRICO_NVO = 'Empírico: vancomicina más cefalosporina de tercera o cuarta generación; si hay alergia, daptomicina más quinolona. Sin cobertura empírica de anaerobios, hongos, Brucella ni micobacterias.';

/* ---------- Osteomielitis vertebral: biopsia y antibiótico empírico ---------- */

export function osteomielitisVertebral(v) {
  if (!v.neuro) return null;

  if (v.neuro === 'deficit') {
    return {
      titulo: 'Cirugía inmediata y antibiótico empírico ya',
      color: C_ROJO,
      clase: 'cirugia',
      detalle: [
        'Con compromiso neurológico, con o sin sepsis o inestabilidad, la guía recomienda cirugía inmediata e inicio del empírico (fuerte, baja).',
        'Hemocultivos antes de la primera dosis. La biopsia escisional durante la descompresión da el germen: no hace falta una biopsia guiada previa.',
        EMPIRICO_NVO,
        'Ajustar al germen y completar 6 semanas; 3 meses si es Brucella.'
      ]
    };
  }

  if (v.sepsis) {
    const detalle = [
      'Con inestabilidad hemodinámica, sepsis o choque séptico, la guía sugiere empezar el empírico a la vez que se intenta el diagnóstico microbiológico (débil, baja).',
      'Hemocultivos antes de la primera dosis.',
      EMPIRICO_NVO
    ];
    if (v.hemo !== 'asociado' && !v.bruSero && v.biopsia !== 'positiva') detalle.push('Sin germen en los hemocultivos ni en la serología de Brucella, la biopsia guiada por imagen sigue indicada.');
    return { titulo: 'Antibiótico empírico ya, sin dejar de buscar el germen', color: C_ROJO, clase: 'sepsis', detalle };
  }

  const pie = 'Valoración por infectología y por cirugía de columna (débil, baja).';

  if (v.hemo === 'asociado' || v.bruSero || v.biopsia === 'positiva') {
    const detalle = [];
    if (v.hemo === 'asociado') detalle.push('Con S. aureus, S. lugdunensis o Brucella en los hemocultivos, la guía desaconseja la biopsia (fuerte, baja).');
    if (v.bruSero) detalle.push('Con una serología de Brucella fuertemente positiva en un medio endémico, tampoco hace falta biopsia (fuerte, baja).');
    if (v.biopsia === 'positiva') detalle.push('El germen de la biopsia guía el tratamiento.');
    detalle.push('Estafilococos y otras bacterias piógenas: 6 semanas, parenteral u oral de alta biodisponibilidad (fuerte, baja). Los betalactámicos orales no sirven para empezar.');
    detalle.push('Si es Brucella: 3 meses (fuerte, moderada), con doxiciclina más estreptomicina las primeras 2 a 3 semanas, o doxiciclina más rifampicina los 3 meses.');
    detalle.push(pie);
    const sinBiopsia = v.hemo === 'asociado' || v.bruSero;
    return { titulo: sinBiopsia ? 'Ya hay germen: sin biopsia, antibiótico dirigido' : 'Germen identificado: antibiótico dirigido', color: C_VERDE, clase: 'dirigido', detalle };
  }

  if (v.biopsia === 'nodx') {
    return {
      titulo: 'Biopsia no diagnóstica: ampliar cultivos y repetir',
      color: C_AMBAR,
      clase: 'nodx',
      detalle: [
        'Descartar anaerobios, hongos, Brucella y micobacterias (fuerte, baja); con cultivos bacterianos negativos, cultivos de hongos y micobacterias y amplificación de ácidos nucleicos bacterianos (débil, baja).',
        'Repetir la biopsia guiada, hacer una biopsia percutánea endoscópica del disco o una biopsia abierta (débil, baja).',
        'Si la biopsia no aclara, pensar en mieloma: electroforesis de proteínas.',
        pie
      ]
    };
  }

  if (v.biopsia === 'contaminante') {
    return {
      titulo: 'Contaminante de la piel en la biopsia: repetirla',
      color: C_AMBAR,
      clase: 'contaminante',
      detalle: [
        'Un estafilococo coagulasa negativo distinto de S. lugdunensis, Propionibacterium o difteroides, sin bacteriemia, no basta: la guía recomienda una segunda biopsia (fuerte, baja).',
        pie
      ]
    };
  }

  const detalle = [
    'Sin un germen asociado (S. aureus, S. lugdunensis o Brucella) en los hemocultivos o la serología, la guía recomienda la biopsia por aspiración guiada por imagen (fuerte, baja).',
    'Con la exploración neurológica normal y estable y la hemodinamia estable, diferir el empírico hasta tener el germen (débil, baja).'
  ];
  if (v.hemo === 'otro') detalle.push('Un germen distinto de esos tres en los hemocultivos no exime de la biopsia según la recomendación de la guía.');
  if (!v.hemo) detalle.push('Si los hemocultivos están pendientes y dan S. aureus, S. lugdunensis o Brucella, la biopsia sobra.');
  if (v.antibPrevio) detalle.push('Si ya recibe antibiótico, suspenderlo 1 a 2 semanas antes de la biopsia es razonable cuando se puede.');
  detalle.push('Pedir cultivos de hongos, micobacterias o Brucella si hay un riesgo epidemiológico o del huésped, y patología en todo el tejido.');
  detalle.push(pie);
  return { titulo: 'Biopsia guiada por imagen antes del antibiótico', color: C_AMBAR, clase: 'biopsia', detalle };
}

/* ---------- Infección protésica: definición EBJIS ---------- */

export function ebjisProtesis(v) {
  const hayLeucos = v.leucos !== null && v.leucos !== undefined;
  const hayPmn = v.pmn !== null && v.pmn !== undefined;
  const algo = v.fistula || hayLeucos || hayPmn || v.alfa || v.cultivo || v.sonicacion || v.histo || v.clinico || v.pcr || v.leucoGam || v.oseaNeg;
  if (!algo) return null;

  const caderaRodilla = v.articulacion !== 'otra';
  const avisos = [];
  if (v.posop) avisos.push('En las primeras semanas tras la cirugía, la PCR y el recuento sinovial deben leerse con especial cuidado.');
  if (!caderaRodilla && (hayLeucos || hayPmn)) avisos.push('Los cortes sinoviales están validados en la cadera y la rodilla; en otras articulaciones, sobre todo del miembro superior, pueden no servir.');

  const confirma = [];
  if (v.fistula) confirma.push('fístula que comunica con la articulación o prótesis expuesta');
  if (caderaRodilla && hayLeucos && hayPmn && v.leucos > 3000 && v.pmn > 80) confirma.push('más de 3000 leucocitos sinoviales/µL con más de 80 % de polimorfonucleares');
  if (v.alfa) confirma.push('alfa-defensina de laboratorio positiva');
  if (v.cultivo === 'dos') confirma.push('el mismo germen en 2 o más muestras');
  if (v.sonicacion === 'alta') confirma.push('sonicación por encima del corte');
  if (v.histo === 'cinco') confirma.push('5 o más neutrófilos en cada uno de 5 campos de gran aumento');
  if (v.histo === 'germen') confirma.push('microorganismos visibles en la histología');

  if (confirma.length) {
    const detalle = ['Basta un criterio confirmatorio: ' + confirma.join('; ') + '.'];
    if (v.alfa) detalle.push('La alfa-defensina da falsos positivos con metalosis, gota y artritis inflamatorias, que invalidan la prueba.');
    detalle.push('La definición no indica un tratamiento: la estrategia se decide aparte.');
    return { titulo: 'Infección protésica confirmada', color: C_ROJO, clase: 'confirmada', detalle: detalle.concat(avisos) };
  }

  const sugiere = [];
  if (v.clinico) sugiere.push('signo clínico');
  if (v.pcr) sugiere.push('PCR mayor de 10 mg/L');
  if ((hayLeucos && v.leucos > 1500) || (hayPmn && v.pmn > 65)) sugiere.push('recuento sinovial por encima de 1500/µL o de 65 % de polimorfonucleares');
  if (v.cultivo === 'virulento') sugiere.push('un cultivo aislado de un germen virulento o poco común');
  if (v.sonicacion === 'baja') sugiere.push('sonicación positiva por debajo del corte');
  if (v.histo === 'uno') sugiere.push('5 o más neutrófilos en un campo');
  if (v.leucoGam) sugiere.push('gammagrafía con leucocitos positiva');

  if ((v.clinico || v.pcr) && sugiere.length >= 2) {
    return {
      titulo: 'Infección protésica probable',
      color: C_AMBAR,
      clase: 'probable',
      detalle: [
        'Un signo clínico o una PCR alta junto con otra prueba positiva: ' + sugiere.join('; ') + '.',
        'Varias pruebas sugestivas no confirman: completar el estudio con muestras de tejido, sonicación e histología.'
      ].concat(avisos)
    };
  }

  if (sugiere.length || v.cultivo === 'contaminante') {
    const detalle = [];
    if (sugiere.length) detalle.push('Prueba positiva: ' + sugiere.join('; ') + '.');
    if (sugiere.length && !(v.clinico || v.pcr)) detalle.push('Para que sea probable hace falta un signo clínico o una PCR alta junto con otra prueba positiva.');
    else if (sugiere.length === 1) detalle.push('Una sola prueba sugestiva no hace probable la infección.');
    if (v.cultivo === 'contaminante') detalle.push('Un solo cultivo de un contaminante común (estafilococo coagulasa negativo, Cutibacterium) no confirma la infección, pero obliga a seguir buscando.');
    detalle.push('No se puede llamar improbable mientras haya pruebas positivas: seguir estudiando.');
    return { titulo: 'No concluyente', color: C_AMBAR, clase: 'indeterminada', detalle: detalle.concat(avisos) };
  }

  const sinovialBajo = (hayLeucos || hayPmn) && (!hayLeucos || v.leucos <= 1500) && (!hayPmn || v.pmn <= 65);
  if (sinovialBajo || v.oseaNeg) {
    const detalle = ['Ninguna prueba sugiere ni confirma la infección.'];
    if (sinovialBajo) detalle.push('Recuento sinovial por debajo de los cortes más bajos (1500/µL y 65 %).');
    if (v.oseaNeg) detalle.push('Gammagrafía ósea trifásica negativa, en el plazo en que es fiable.');
    detalle.push('Ninguna prueba descarta del todo la infección: si la sospecha clínica persiste, reevaluar.');
    return { titulo: 'Infección protésica improbable', color: C_VERDE, clase: 'improbable', detalle: detalle.concat(avisos) };
  }

  return {
    titulo: 'Faltan pruebas para clasificarla',
    color: C_AMBAR,
    clase: 'faltan',
    detalle: [
      'Sin pruebas positivas, pero tampoco las que la hacen improbable.',
      'Pedir PCR y artrocentesis con recuento, porcentaje de polimorfonucleares y cultivo antes de cualquier revisión.'
    ].concat(avisos)
  };
}

/* ---------- Infección protésica: retener o recambiar ---------- */

export function estrategiaProtesis(v) {
  if (!v.cirugia) return null;

  const total12 = 'Antibiótico 12 semanas en total, de ordinario 2 IV y luego por vía oral; en el ensayo DATIPO, 6 semanas dieron más infección persistente (18,1 % frente a 9,4 %).';

  if (v.cirugia === 'no') {
    return {
      titulo: 'Supresión antibiótica, no curación',
      color: C_AMBAR,
      clase: 'supresion',
      detalle: [
        'El antibiótico sin cirugía solo se acepta si el paciente rechaza la operación o el riesgo quirúrgico es vital.',
        'Conviene con un germen conocido y la prótesis sin aflojar. Al suspender la supresión, la recaída pasa de 80 %.',
        'Elegir un fármaco oral según el antibiograma; en los gérmenes difíciles de tratar, suprimir 1 año o más.',
        'En el paciente multimórbido sin necesidad funcional, el retiro definitivo o una fístula estable son alternativas.'
      ]
    };
  }

  if (!v.origen || v.semanas === null || v.semanas === undefined || !v.germen) return null;

  const aguda = v.origen === 'posop' ? v.semanas < 4 : v.semanas < 3;
  const limite = v.origen === 'posop' ? 'menos de 4 semanas tras la cirugía' : 'menos de 3 semanas de síntomas';

  if (aguda && !v.aflojada && !v.fistula && v.germen !== 'dificil') {
    const detalle = [
      'Infección aguda (' + limite + '), prótesis estable y sin fístula: biopelícula todavía inmadura.',
      'Desbridamiento radical, sinovectomía, lavado y recambio de las piezas móviles; no por artroscopia.'
    ];
    if (v.germen === 'tratable') detalle.push('El éxito pasa de 80 %, y llega a 90 % si el germen es sensible a rifampicina (grampositivos) o a ciprofloxacino (gramnegativos).');
    else detalle.push('El éxito depende de que el germen resulte sensible a un antibiótico activo frente a la biopelícula; si resulta difícil de tratar, el riesgo de fracaso es alto.');
    detalle.push('Rifampicina (estafilococos) o ciprofloxacino (gramnegativos) cuando la herida esté seca y sin drenajes; la rifampicina nunca sola.');
    if (v.origen === 'hemat') detalle.push('Buscar y eliminar el foco de la bacteriemia.');
    detalle.push(total12);
    return { titulo: 'Desbridamiento con retención de la prótesis (DAIR)', color: v.germen === 'tratable' ? C_VERDE : C_AMBAR, clase: 'dair', detalle };
  }

  const motivos = [];
  if (!aguda) motivos.push('infección crónica (' + (v.origen === 'posop' ? '4 semanas o más tras la cirugía' : '3 semanas o más de síntomas') + ')');
  if (v.aflojada) motivos.push('prótesis aflojada');
  if (v.fistula) motivos.push('fístula o partes blandas comprometidas');
  if (v.germen === 'dificil') motivos.push('germen difícil de tratar');
  const porque = 'No es candidata a DAIR: ' + motivos.join(', ') + '.';

  if (v.germen === 'dificil' || v.germen === 'desconocido') {
    const detalle = [
      porque,
      v.germen === 'dificil' ? 'Sin un antibiótico activo frente a la biopelícula, no conviene dejar material durante el tratamiento.' : 'Con el germen desconocido, el intervalo largo da tiempo a identificarlo antes de reimplantar.',
      'Intervalo de 8 semanas según una revisión; de 4 a 6 según otra, que aconseja no pasar de 8.',
      'Entre los dos tiempos, sin "vacaciones" de antibiótico ni punción antes de reimplantar.',
      total12
    ];
    if (v.germen === 'dificil') detalle.push('Si no se puede curar, supresión prolongada según el antibiograma.');
    return { titulo: 'Recambio en dos tiempos con intervalo largo', color: C_ROJO, clase: 'dos-largo', detalle };
  }

  if (v.fistula || v.revisiones) {
    const detalle = [
      porque,
      v.fistula ? 'Con fístula o partes blandas comprometidas y un germen conocido y tratable, el recambio va en dos tiempos.' : 'Con revisiones previas o hueso de mala calidad, el recambio en un tiempo no se aconseja.',
      'Intervalo corto, de 2 a 4 semanas.',
      'Tras la reimplantación, 6 semanas más de antibiótico, 12 en total desde la explantación.',
      total12
    ];
    return { titulo: 'Recambio en dos tiempos con intervalo corto', color: C_AMBAR, clase: 'dos-corto', detalle };
  }

  return {
    titulo: 'Recambio en un tiempo',
    color: C_VERDE,
    clase: 'un-tiempo',
    detalle: [
      porque,
      'Partes blandas intactas, sin fístula, sin revisiones previas y con un germen conocido y tratable: un solo tiempo, con éxito de 85 a 90 %.',
      'La reinfección es parecida en uno y en dos tiempos (8,2 % y 7,9 %).',
      'Rifampicina o ciprofloxacino tras colocar la prótesis definitiva, con la herida seca y sin drenajes.',
      total12
    ]
  };
}

export const calculators = [
  {
    key: 'osteomielitisVertebral', title: 'Osteomielitis vertebral: biopsia y antibiótico empírico', accent: C_OSTEO,
    subtitle: 'Cuándo operar, cuándo empezar el antibiótico y cuándo biopsiar, según la guía IDSA 2015',
    incompleteMsg: 'Elige el estado neurológico.',
    fields: [
      { name: 'neuro', id: 'ovt-neuro', type: 'select', label: 'Exploración neurológica', options: [
        { value: '', label: 'Elige' },
        { value: 'normal', label: 'Normal y estable' },
        { value: 'deficit', label: 'Déficit motor, sensitivo o de esfínteres' }] },
      { name: 'sepsis', id: 'ovt-sepsis', type: 'checkbox', label: 'Sepsis, choque séptico o inestabilidad hemodinámica' },
      { name: 'hemo', id: 'ovt-hemo', type: 'select', label: 'Hemocultivos', options: [
        { value: '', label: 'Pendientes' },
        { value: 'negativos', label: 'Negativos' },
        { value: 'asociado', label: 'S. aureus, S. lugdunensis o Brucella' },
        { value: 'otro', label: 'Otro germen' }] },
      { name: 'bruSero', id: 'ovt-bruse', type: 'checkbox', label: 'Serología de Brucella fuertemente positiva en un medio endémico' },
      { name: 'biopsia', id: 'ovt-biopsia', type: 'select', label: 'Biopsia vertebral', options: [
        { value: '', label: 'No hecha' },
        { value: 'positiva', label: 'Dio el germen' },
        { value: 'nodx', label: 'No diagnóstica' },
        { value: 'contaminante', label: 'Contaminante de la piel, sin bacteriemia' }] },
      { name: 'antibPrevio', id: 'ovt-antib', type: 'checkbox', label: 'Ya recibe antibiótico' }
    ],
    compute: v => osteomielitisVertebral(v),
    format: r => formatear(r, 'Guía IDSA 2015 de la osteomielitis vertebral nativa del adulto. No aplica a la infección de un implante espinal ni a la posterior a un procedimiento.'),
    fragment: r => r.titulo
  },
  {
    key: 'ebjisProtesis', title: 'Infección protésica: definición EBJIS', accent: C_OSTEO,
    subtitle: 'Improbable, probable o confirmada, con las pruebas disponibles',
    incompleteMsg: 'Marca los hallazgos disponibles o escribe el recuento sinovial.',
    fields: [
      { name: 'articulacion', id: 'ebj-articulacion', type: 'select', label: 'Articulación', options: [
        { value: 'cadera-rodilla', label: 'Cadera o rodilla' },
        { value: 'otra', label: 'Otra articulación' }] },
      { name: 'fistula', id: 'ebj-fistula', type: 'checkbox', label: 'Fístula que comunica con la articulación o prótesis expuesta' },
      { name: 'clinico', id: 'ebj-clinico', type: 'checkbox', label: 'Signo clínico: problemas de cicatrización tras el implante, bacteriemia reciente, aflojamiento temprano, fiebre o eritema, pus en la cirugía' },
      { name: 'pcr', id: 'ebj-pcr', type: 'checkbox', label: 'PCR sérica mayor de 10 mg/L sin otra causa' },
      { name: 'leucos', id: 'ebj-leucos', type: 'number', label: 'Leucocitos en líquido sinovial (/µL)', required: false, row: 'ebj-sinovial' },
      { name: 'pmn', id: 'ebj-pmn', type: 'number', label: 'Polimorfonucleares en líquido sinovial (%)', required: false, row: 'ebj-sinovial' },
      { name: 'alfa', id: 'ebj-alfa', type: 'checkbox', label: 'Alfa-defensina de laboratorio (ELISA) positiva' },
      { name: 'cultivo', id: 'ebj-cultivo', type: 'select', label: 'Cultivos (líquido o tejido)', options: [
        { value: '', label: 'No hechos o negativos' },
        { value: 'contaminante', label: 'Uno solo positivo, con un contaminante común' },
        { value: 'virulento', label: 'Uno solo positivo, con un germen virulento o poco común' },
        { value: 'dos', label: 'El mismo germen en 2 o más muestras' }] },
      { name: 'sonicacion', id: 'ebj-sonicacion', type: 'select', label: 'Sonicación del implante', options: [
        { value: '', label: 'No hecha o negativa' },
        { value: 'baja', label: 'Positiva, 50 UFC/mL o menos' },
        { value: 'alta', label: 'Más de 50 UFC/mL (200 con concentración)' }] },
      { name: 'histo', id: 'ebj-histo', type: 'select', label: 'Histología', options: [
        { value: '', label: 'No hecha o negativa' },
        { value: 'uno', label: '5 o más neutrófilos en un campo' },
        { value: 'cinco', label: '5 o más neutrófilos en cada uno de 5 campos' },
        { value: 'germen', label: 'Microorganismos visibles con tinciones' }] },
      { name: 'leucoGam', id: 'ebj-leucogam', type: 'checkbox', label: 'Gammagrafía con leucocitos positiva' },
      { name: 'oseaNeg', id: 'ebj-oseaneg', type: 'checkbox', label: 'Gammagrafía ósea trifásica negativa (2 años o más tras una cadera, 5 tras una rodilla)' },
      { name: 'posop', id: 'ebj-posop', type: 'checkbox', label: 'Primeras semanas tras la cirugía' }
    ],
    compute: v => ebjisProtesis(v),
    format: r => formatear(r, 'Definición EBJIS 2021, tomada del texto del artículo. La alfa-defensina de flujo lateral es menos exacta y la pantalla no la usa. La definición no separa aguda de crónica ni indica un tratamiento.'),
    fragment: r => r.titulo
  },
  {
    key: 'estrategiaProtesis', title: 'Infección protésica: retener o recambiar', accent: C_OSTEO,
    subtitle: 'DAIR, recambio en uno o en dos tiempos, o supresión',
    incompleteMsg: 'Elige si puede operarse, el origen, las semanas y el germen.',
    fields: [
      { name: 'cirugia', id: 'epr-cirugia', type: 'select', label: '¿Puede operarse?', options: [
        { value: '', label: 'Elige' },
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'Rechaza la cirugía o el riesgo es vital' }] },
      { name: 'origen', id: 'epr-origen', type: 'select', label: 'Origen', options: [
        { value: '', label: 'Elige' },
        { value: 'posop', label: 'Posoperatoria' },
        { value: 'hemat', label: 'Hematógena' }] },
      { name: 'semanas', id: 'epr-semanas', type: 'number', label: 'Semanas desde la cirugía (posoperatoria) o desde el inicio de los síntomas (hematógena)', required: false },
      { name: 'aflojada', id: 'epr-aflojada', type: 'checkbox', label: 'Prótesis aflojada' },
      { name: 'fistula', id: 'epr-fistula', type: 'checkbox', label: 'Fístula o partes blandas comprometidas' },
      { name: 'revisiones', id: 'epr-revisiones', type: 'checkbox', label: 'Revisiones previas o hueso de mala calidad' },
      { name: 'germen', id: 'epr-germen', type: 'select', label: 'Germen', options: [
        { value: '', label: 'Elige' },
        { value: 'tratable', label: 'Conocido y sensible a un antibiótico activo frente a la biopelícula' },
        { value: 'dificil', label: 'Difícil de tratar: estafilococo resistente a rifampicina, gramnegativo resistente a ciprofloxacino, enterococo o Candida' },
        { value: 'desconocido', label: 'Todavía desconocido' }] }
    ],
    compute: v => estrategiaProtesis(v),
    format: r => formatear(r, 'Revisiones de Izakovicova 2019 y Li 2018 (Charité) y ensayo DATIPO. Es una orientación: la decide un equipo de ortopedia e infectología.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
