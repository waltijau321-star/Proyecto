// topics/enfermedad-inflamatoria-intestinal-sii/calculators.js - seis ayudas para decidir. Las funciones son puras y se exportan para probarlas.
// Umbrales: ACG 2025 (colitis ulcerosa y Crohn), ACG 2021 y consenso centroamericano 2023 (intestino irritable), BSG 2025 (vigilancia).

const C_ROJO = '#8c2e3a', C_NARANJA = '#a8562a', C_AMBAR = '#8a6a2e', C_VERDE = '#3f6b52', C_AZUL = '#3d5a73';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle) => ({ clave, titulo, color, detalle: detalle.filter(Boolean) });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const op = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder, required: false });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

// 1. Diarrea crónica: a quién se le hace colonoscopia.
export function diarreaCronica(v) {
  if (!v.patron) return null;
  const alarma = [
    v.sangre && 'sangre en las heces', v.anemia && 'anemia', v.peso && 'pérdida de peso', v.fiebre && 'fiebre',
    v.nocturna && 'evacuaciones que despiertan', v.familia && 'familiar con enfermedad inflamatoria o cáncer de colon',
    num(v.edad) && v.edad > 50 && 'inicio después de los 50 años', v.masa && 'masa o enfermedad junto al ano'
  ].filter(Boolean);
  const infeccion = 'Descartar infección, con <em>C. difficile</em>. Si hay daño en íleon y ciego, pensar en tuberculosis.';
  if (alarma.length) return R('alarma', 'Hay alarma: colonoscopia', C_ROJO, [
    'Alarma: ' + alarma.join(', ') + '.',
    'Una calprotectina normal no cancela el estudio.',
    'Colonoscopia con revisión del íleon y biopsias.', infeccion
  ]);
  if (v.celiaca === 'positiva') return R('celiaca', 'Probable enfermedad celiaca', C_NARANJA, [
    'Confirmar con endoscopia alta y biopsias del duodeno.',
    'No quitar el gluten antes: las biopsias pueden salir normales.'
  ]);
  const calAlta = num(v.calpro) && v.calpro > 100, calGris = num(v.calpro) && v.calpro > 50 && v.calpro <= 100;
  const pcrAlta = num(v.pcr) && v.pcr > 5;
  if (calAlta) return R('inflamacion', 'Calprotectina alta: colonoscopia', C_NARANJA, [
    'Hay inflamación en el intestino. No dice de qué tipo.', infeccion,
    v.aine && 'Toma antiinflamatorio: puede subirla. Suspenderlo y repetirla es razonable si está bien.'
  ]);
  if (calGris) return R('gris', 'Zona gris: repetir la calprotectina', C_AMBAR, [
    'Entre 50 y 100 µg/g no se decide con una sola muestra.',
    v.aine ? 'Suspender el antiinflamatorio antes de repetirla.' : 'Revisar si hubo infección o antiinflamatorios.',
    'Si sigue alta o aparece alarma: colonoscopia.'
  ]);
  if (pcrAlta) return R('pcr', 'Proteína C reactiva alta: seguir buscando', C_AMBAR, [
    'No es exclusiva del intestino. Buscar infección u otra causa.',
    num(v.calpro) ? 'La calprotectina es normal: repetir las dos.' : 'Pedir calprotectina.'
  ]);
  const tamizaje = num(v.edad) && v.edad >= 45 && 'Tiene 45 años o más: revisar si ya se hizo su tamizaje de cáncer de colon.';
  if (v.patron === 'estrenimiento') return R('irritable', 'Sin alarma: tratar según Roma IV', C_VERDE, [
    'Con estreñimiento, no hace falta calprotectina ni prueba celiaca de rutina.',
    'Revisar fármacos y hacer tacto rectal con esfuerzo.', tamizaje
  ]);
  const faltan = [!num(v.calpro) && 'calprotectina', !num(v.pcr) && 'proteína C reactiva', !v.celiaca && 'prueba de enfermedad celiaca'].filter(Boolean);
  if (faltan.length) return R('faltan', 'Sin alarma: faltan estudios', C_AZUL, [
    'Pedir: ' + faltan.join(', ') + '.',
    'Si salen normales y cumple Roma IV, es intestino irritable. No hace falta más.', tamizaje
  ]);
  return R('irritable', 'Sin alarma y con estudios normales', C_VERDE, [
    'Si cumple Roma IV, el diagnóstico es intestino irritable.',
    'No hace falta colonoscopia para confirmarlo.', tamizaje,
    'Mujer de 60 años o más con diarrea acuosa: pensar en colitis microscópica.'
  ]);
}

// 2. Roma IV y subtipo.
export function romaIV(v) {
  if (!v.dolor || !v.inicio) return null;
  const n = [v.evacuar, v.frecuencia, v.forma].filter(Boolean).length;
  if (v.alarma) return R('alarma', 'Hay alarma: estudiar primero', C_ROJO, ['Roma IV no se aplica hasta aclararla.', 'Usar «Diarrea crónica: ¿irritable o inflamación?».']);
  const falla = [
    v.dolor === 'no' && 'el dolor es menos de 1 día por semana', n < 2 && 'hay menos de 2 de los 3 datos', v.inicio === 'no' && 'empezó hace menos de 6 meses'
  ].filter(Boolean);
  if (falla.length) return R('no', 'No cumple Roma IV', C_AMBAR, [
    'Porque ' + falla.join(', y ') + '.',
    v.dolor === 'no' ? 'Sin dolor frecuente: pensar en diarrea o estreñimiento funcional, u otra causa.' : 'Si no hay alarma, se puede tratar el síntoma y revisar después.'
  ]);
  const d = v.duras, b = v.blandas;
  if (!num(d) || !num(b)) return R('sin-subtipo', 'Cumple Roma IV', C_VERDE, [
    'Falta el subtipo: anotar la forma de las heces por 2 semanas, sin laxantes ni antidiarreicos.', 'Contar solo los días con heces anormales.'
  ]);
  if (d > 100 || b > 100 || d + b > 100) return R('error', 'Revisar los porcentajes', C_AMBAR, ['Duras y blandas no pueden sumar más de 100 %.']);
  if (d > 25 && b > 25) return R('mixto', 'Intestino irritable mixto', C_VERDE, ['Más de 25 % duras y más de 25 % blandas.', 'Tratar el dolor y lo que más molesta. Probar enfermedad celiaca.', 'Ojo con laxantes y antidiarreicos: pueden crear el vaivén.']);
  if (d > 25) return R('estrenimiento', 'Intestino irritable con estreñimiento', C_VERDE, ['Psyllium y después polietilenglicol.', 'Tacto rectal con esfuerzo: buscar disinergia.']);
  if (b > 25) return R('diarrea', 'Intestino irritable con diarrea', C_VERDE, ['Calprotectina, proteína C reactiva y prueba de enfermedad celiaca, si faltan.', 'Loperamida para la diarrea; rifaximina o amitriptilina si no basta.']);
  return R('sin-clasificar', 'Cumple Roma IV, sin subtipo claro', C_VERDE, ['Ni duras ni blandas pasan de 25 %.', 'Tratar el dolor y revisar más adelante.']);
}

// 3. Gravedad de la colitis ulcerosa.
export function cucGravedad(v) {
  if (!num(v.evac) || !v.sangre) return null;
  const cdiff = 'Buscar <em>C. difficile</em> en toda recaída.';
  if (v.abdomen) return R('urgencia', 'Posible megacolon o perforación', C_ROJO, ['Radiografía o tomografía y cirugía ahora mismo.', 'Líquidos, antibiótico y terapia intensiva.', 'Pocas evacuaciones no tranquilizan: el colon puede estar paralizado.']);
  const tox = [v.taqui && 'taquicardia', v.fiebre && 'fiebre', num(v.hb) && v.hb < 10.5 && 'hemoglobina menor de 10,5 g/dL', num(v.vsg) && v.vsg > 30 && 'sedimentación mayor de 30 mm/h', v.pcr && 'proteína C reactiva alta'].filter(Boolean);
  if (v.evac >= 6 && tox.length) return R('aguda-grave', 'Colitis aguda grave: hospital', C_ROJO, [
    `${v.evac} evacuaciones al día, con ${tox.join(', ')}.`,
    v.evac > 10 || v.sangre === 'continua' ? 'Más de 10 evacuaciones o sangrado continuo: forma fulminante. Avisar a cirugía hoy.' : null,
    'Esteroide por vena, heparina preventiva, radiografía y sigmoidoscopia antes de 72 horas.',
    cdiff + ' Pedir tuberculosis y hepatitis B desde hoy.', 'El día 3 se decide el rescate.'
  ]);
  const faltan = [!num(v.hb) && 'hemoglobina', !num(v.vsg) && !v.pcr && 'sedimentación o proteína C reactiva'].filter(Boolean);
  if (v.evac >= 6) return R('moderada-grave', faltan.length ? 'Seis o más: faltan datos hoy mismo' : 'Moderada a grave, sin toxicidad', C_NARANJA, [
    faltan.length ? 'Medir ' + faltan.join(' y ') + '. Un solo dato alterado la vuelve aguda grave.' : 'Tratar pronto con esteroide como puente y planear un fármaco avanzado.',
    cdiff, 'Revisar en días. Si aparece fiebre, taquicardia o anemia: hospital.'
  ]);
  if (tox.length) return R('toxicidad', 'Menos de 6, pero con datos de alarma', C_NARANJA, [
    'Tiene ' + tox.join(', ') + '.', 'No cumple la definición de colitis aguda grave, pero necesita valoración hoy.', 'Pensar en infección, absceso u otra causa.', cdiff
  ]);
  if (v.evac >= 4) return R('moderada', 'Colitis moderada', C_AMBAR, ['Mesalazina por la vía que llega, a dosis alta.', 'Sin respuesta: budesonida MMX o prednisona.', cdiff]);
  if (v.sangre === 'no') return R('sin-brote', 'Pocos datos de brote', C_VERDE, ['Confirmar con calprotectina, sobre todo si hay urgencia o dolor.', 'Si es normal: pensar en intestino irritable agregado.']);
  return R('leve', v.sangre === 'ocasional' ? 'Colitis leve' : 'Pocas evacuaciones, pero mucha sangre', v.sangre === 'ocasional' ? C_VERDE : C_AMBAR, [
    v.sangre === 'ocasional' ? 'Mesalazina: rectal si es del recto; rectal y oral si es izquierda; oral si es extensa.' : 'Clasificar como moderada, al menos. Medir hemoglobina y ver la mucosa.',
    cdiff, 'Revisar a las 8 semanas, o antes si empeora.'
  ]);
}

// 4. Día 3 del esteroide por vena (criterio de Oxford).
export function cucDiaTres(v) {
  if (v.abdomen) return R('cirugia', 'Cirugía ahora', C_ROJO, ['Megacolon, perforación o hemorragia que no cede: no dar rescate con fármacos.', 'Colectomía con ileostomía.']);
  if (!num(v.evac)) return null;
  const alb = num(v.albumina) && v.albumina < 2.5;
  const rescate = [
    'Infliximab 5 mg/kg' + (alb ? '. Albúmina menor de 2,5 g/dL: valorar 10 mg/kg.' : '.') + ' O ciclosporina 2 mg/kg al día en infusión.',
    v.azatioprina ? 'Ya falló la azatioprina: se prefiere infliximab. La ciclosporina necesita después otro fármaco que mantenga.' : null,
    v.pendiente ? 'Tuberculosis o hepatitis B sin resultado: conseguirlo hoy.' : null,
    'Revisar <em>C. difficile</em> y las biopsias para citomegalovirus.', 'Cirugía debe verlo hoy.'
  ];
  if (v.evac > 8) return R('falla', 'El esteroide falló: rescate', C_ROJO, ['Más de 8 evacuaciones al día 3: 85 % terminó en cirugía en el estudio original.', ...rescate]);
  if (v.evac >= 3) {
    if (!num(v.pcr)) return R('falta-pcr', 'Falta la proteína C reactiva', C_AMBAR, ['Con 3 a 8 evacuaciones, ella decide.', 'Mayor de 45 mg/L: el esteroide falló.']);
    if (v.pcr > 45) return R('falla', 'El esteroide falló: rescate', C_ROJO, ['De 3 a 8 evacuaciones con proteína C reactiva mayor de 45 mg/L: 85 % terminó en cirugía en el estudio original.', ...rescate]);
    return R('parcial', 'Respuesta parcial', C_AMBAR, ['Seguir el esteroide y valorar cada día.', 'Dejar listo el rescate. No pasar de 7 días solo con esteroide.', v.pendiente ? 'Conseguir hoy tuberculosis y hepatitis B.' : null, 'Avisar a cirugía.']);
  }
  return R('responde', 'Responde al esteroide', C_VERDE, ['Comprobar que el abdomen no está distendido: pocas evacuaciones también se ven en el megacolon.', 'Pasar a prednisona por boca y dejar decidido el mantenimiento antes del alta.', 'El esteroide no es mantenimiento.']);
}

// 5. Lista previa al biológico u otro fármaco avanzado.
export function preBiologico(v) {
  if (!v.farmaco || !v.tb || !v.hepb) return null;
  const alto = [], antes = [], ok = [];
  if (v.tb === 'activa') alto.push('Tuberculosis activa: tratarla primero. No iniciar.');
  if (v.tb === 'pendiente') antes.push('Tuberculosis: historia, IGRA o tuberculina, y radiografía de tórax.');
  if (v.tb === 'latente') antes.push('Tuberculosis latente: empezar su tratamiento varias semanas antes.');
  if (v.tb === 'negativa') ok.push('Tuberculosis negativa. Si ya toma inmunosupresor, valorar repetir la prueba.');
  if (v.hepb === 'pendiente') antes.push('Hepatitis B: antígeno de superficie, anti-HBc y anti-HBs.');
  if (v.hepb === 'hbsag') antes.push('Antígeno de hepatitis B positivo: antiviral antes de iniciar y durante el tratamiento. Hepatología.');
  if (v.hepb === 'antihbc') antes.push('Solo anti-HBc positivo: pedir ADN viral.');
  if (v.hepb === 'susceptible') antes.push('Sin inmunidad a hepatitis B: vacunar, idealmente antes.');
  if (v.hepb === 'inmune') ok.push('Inmune a hepatitis B.');
  if (v.absceso) alto.push('Absceso: drenar y dar antibiótico primero.');
  if (v.corazon && v.farmaco === 'tnf') alto.push('Insuficiencia cardiaca o enfermedad desmielinizante: evitar el anti-TNF. Elegir otra clase.');
  if (v.corazon && v.farmaco === 's1p') alto.push('Cardiopatía importante: evitar el modulador de S1P.');
  if (v.conduccion && v.farmaco === 's1p') alto.push('Trastorno de la conducción: evitar el modulador de S1P.');
  if (v.trombosis && v.farmaco === 'jak') alto.push('Trombosis o riesgo cardiovascular alto: evitar el inhibidor de JAK si hay otra opción.');
  if (v.cancer) antes.push('Cáncer o linfoma previo: decidir con oncología.');
  if (v.embarazo && (v.farmaco === 'jak' || v.farmaco === 's1p')) alto.push('Embarazo o planes de embarazo: no usar inhibidor de JAK ni modulador de S1P.');
  else if (v.embarazo) ok.push('Embarazo: esta clase se puede seguir. Avisar a pediatría sobre la BCG.');
  if (v.vacunas) antes.push('Vacunas: las vivas no se ponen ya con inmunosupresión. ' + (v.farmaco === 'jak' ? 'Zóster antes del inhibidor de JAK.' : 'Influenza, neumococo y zóster.'));
  if (alto.length) return R('alto', 'No iniciar todavía', C_ROJO, [...alto, ...antes]);
  if (antes.length) return R('pendiente', 'Quedan pendientes', C_AMBAR, [...antes, ...ok, 'Colitis aguda grave: resolver esto el mismo día, sin retrasar el rescate.']);
  return R('listo', 'Lista completa', C_VERDE, [...ok, 'Biometría y función hepática de base. Dar una cita de control.']);
}

// 6. Vigilancia de cáncer de colon (BSG 2025).
export function vigilancia(v) {
  if (!v.extension) return null;
  const edad = num(v.edad) && v.edad >= 75 && 'Tiene 75 años o más: hablar primero de si vale la pena seguir.';
  const como = 'En remisión, con equipo de alta definición y, si se puede, con tinte.';
  if (v.cep) return R('anual', 'Colonoscopia cada año', C_ROJO, ['Colangitis esclerosante: desde el diagnóstico, sin esperar los 8 años.', como, edad]);
  if (v.displasia) return R('anual', 'Colonoscopia cada año, o antes', C_ROJO, ['Displasia previa: cada año por 5 años. Si fue de alto riesgo, la primera a los 3 a 6 meses.', 'Confirmar con un segundo patólogo y hablarlo en sesión conjunta.', edad]);
  if (v.extension === 'proctitis' || v.extension === 'delgado') return R('comun', 'Tamizaje como cualquier persona', C_VERDE, [
    v.extension === 'proctitis' ? 'Solo el recto: no necesita vigilancia especial. Confirmar que no se ha extendido.' : 'Crohn sin daño en el colon: no necesita vigilancia especial.'
  ]);
  if (!num(v.anios)) return null;
  if (v.anios < 8) return R('esperar', 'Todavía no toca', C_AZUL, [`Primera colonoscopia de vigilancia a los 8 años de síntomas. Faltan ${Math.round((8 - v.anios) * 10) / 10}.`.replace(/(\d)\.(\d)/, '$1,$2'), 'Antes, solo si hay otro motivo.']);
  if (!v.inflamacion) return R('primera', 'Hacer la colonoscopia', C_AMBAR, ['Ya cumplió 8 años de síntomas.', 'Con lo que se vea se elige el intervalo: 1, 3 o 10 años.', como, edad]);
  const anual = [v.inflamacion === 'moderada' && 'inflamación moderada o grave', v.estrechez && 'estrechez del colon'].filter(Boolean);
  if (anual.length) return R('anual', 'Colonoscopia cada año', C_ROJO, ['Por ' + anual.join(' y ') + '.', 'Ajustar el tratamiento para curar la mucosa.', v.inflamacion === 'moderada' && 'Si es grave y sigue pese al mejor tratamiento: hablar de quitar el colon.', como, edad]);
  const tres = [v.inflamacion === 'leve' && 'inflamación leve', v.extension === 'extensa' && 'enfermedad extensa', v.polipos && 'pólipos inflamatorios', v.familia && 'familiar cercano con cáncer colorrectal'].filter(Boolean);
  if (tres.length) return R('tres', 'Colonoscopia cada 3 años', C_AMBAR, ['Por ' + tres.join(', ') + '.', como, edad]);
  return R('diez', 'Colonoscopia cada 10 años', C_VERDE, ['Sin inflamación ni otros factores: además, el tamizaje de la población.', 'Volver a calcular si hay un brote.', edad]);
}

export const calculators = [
  {
    key: 'eiiDiarreaCronica', title: 'Diarrea crónica: ¿irritable o inflamación?', accent: '#5a4a7a',
    subtitle: 'Alarma, calprotectina y qué sigue',
    incompleteMsg: 'Elige lo que predomina.',
    fields: [
      sel('patron', 'dc-pat', 'Lo que predomina', [{ value: 'diarrea', label: 'Diarrea' }, { value: 'mixto', label: 'Diarrea y estreñimiento' }, { value: 'estrenimiento', label: 'Estreñimiento' }]),
      op('edad', 'dc-eda', 'Edad en que empezó (opcional)', 'ej. 28'),
      { type: 'note', text: 'Alarma' },
      chk('sangre', 'dc-san', 'Sangre en las heces'),
      chk('anemia', 'dc-ane', 'Anemia'),
      chk('peso', 'dc-pes', 'Pérdida de peso sin buscarla'),
      chk('fiebre', 'dc-fie', 'Fiebre'),
      chk('nocturna', 'dc-noc', 'Lo despierta por la noche'),
      chk('masa', 'dc-mas', 'Masa en el abdomen, fístula o absceso junto al ano'),
      chk('familia', 'dc-fam', 'Familiar con enfermedad inflamatoria o cáncer de colon'),
      { type: 'note', text: 'Estudios' },
      op('calpro', 'dc-cal', 'Calprotectina en microgramos por gramo (opcional)', 'ej. 35'),
      op('pcr', 'dc-pcr', 'Proteína C reactiva en mg/L (opcional)', 'ej. 3', '0.1'),
      { ...sel('celiaca', 'dc-cel', 'Prueba de enfermedad celiaca', [{ value: 'negativa', label: 'Negativa' }, { value: 'positiva', label: 'Positiva' }]), required: false },
      chk('aine', 'dc-ain', 'Toma antiinflamatorios')
    ],
    compute: v => diarreaCronica(v),
    format: r => formatear(r, 'ACG 2021 y 2025. El corte de la calprotectina cambia entre laboratorios.'),
    fragment: r => r.titulo
  },
  {
    key: 'siiRomaIV', title: 'Intestino irritable: Roma IV y subtipo', accent: C_VERDE,
    subtitle: 'Diagnóstico y forma de las heces',
    incompleteMsg: 'Elige la frecuencia del dolor y cuándo empezó.',
    fields: [
      sel('dolor', 'ri-dol', 'Dolor en los últimos 3 meses', [{ value: 'si', label: '1 día por semana o más' }, { value: 'no', label: 'Menos, o sin dolor' }]),
      sel('inicio', 'ri-ini', '¿Cuándo empezó?', [{ value: 'si', label: 'Hace 6 meses o más' }, { value: 'no', label: 'Hace menos de 6 meses' }]),
      chk('evacuar', 'ri-eva', 'El dolor se relaciona con evacuar'),
      chk('frecuencia', 'ri-fre', 'Cambió la frecuencia de las evacuaciones'),
      chk('forma', 'ri-for', 'Cambió la forma de las heces'),
      chk('alarma', 'ri-ala', 'Hay alarma (sangre, anemia, pérdida de peso, fiebre)'),
      { type: 'note', text: 'De los días con heces anormales, ¿qué parte son…?' },
      op('duras', 'ri-dur', 'Duras, Bristol 1 o 2, en % (opcional)', 'ej. 40'),
      op('blandas', 'ri-bla', 'Blandas, Bristol 6 o 7, en % (opcional)', 'ej. 10')
    ],
    compute: v => romaIV(v),
    format: r => formatear(r, 'Criterios de Roma IV, en ACG 2021 y consenso centroamericano 2023.'),
    fragment: r => r.titulo
  },
  {
    key: 'cucGravedad', title: 'Colitis ulcerosa: ¿qué tan grave?', accent: C_ROJO,
    subtitle: '¿Casa u hospital?',
    incompleteMsg: 'Escribe las evacuaciones al día y elige la sangre.',
    fields: [
      { name: 'evac', id: 'cg-eva', type: 'number', step: '1', label: 'Evacuaciones en 24 horas', placeholder: 'ej. 7' },
      sel('sangre', 'cg-san', 'Sangre', [{ value: 'no', label: 'No' }, { value: 'ocasional', label: 'De vez en cuando' }, { value: 'frecuente', label: 'Casi siempre' }, { value: 'continua', label: 'Continua' }]),
      chk('taqui', 'cg-taq', 'Taquicardia'),
      chk('fiebre', 'cg-fie', 'Fiebre'),
      chk('pcr', 'cg-pcr', 'Proteína C reactiva alta'),
      op('hb', 'cg-hb', 'Hemoglobina en g/dL (opcional)', 'ej. 9,8', '0.1'),
      op('vsg', 'cg-vsg', 'Sedimentación en mm/h (opcional)', 'ej. 42'),
      chk('abdomen', 'cg-abd', 'Abdomen distendido, defensa o choque')
    ],
    compute: v => cucGravedad(v),
    format: r => formatear(r, 'Índice y definición de la ACG 2025. No sustituye la colonoscopia ni tu valoración.'),
    fragment: r => r.titulo
  },
  {
    key: 'cucDiaTres', title: 'Colitis aguda grave: día 3 de esteroide', accent: '#5a1f2e',
    subtitle: '¿Sigue, rescate o cirugía?',
    incompleteMsg: 'Escribe las evacuaciones del día 3.',
    fields: [
      op('evac', 'dt-eva', 'Evacuaciones del día 3', 'ej. 6'),
      op('pcr', 'dt-pcr', 'Proteína C reactiva en mg/L (opcional)', 'ej. 60', '0.1'),
      op('albumina', 'dt-alb', 'Albúmina en g/dL (opcional)', 'ej. 2,3', '0.1'),
      chk('azatioprina', 'dt-aza', 'Ya le había fallado la azatioprina'),
      chk('pendiente', 'dt-pen', 'Falta el resultado de tuberculosis o hepatitis B'),
      chk('abdomen', 'dt-abd', 'Megacolon, perforación o hemorragia que no cede')
    ],
    compute: v => cucDiaTres(v),
    format: r => formatear(r, 'Criterio de Oxford, citado en la ACG 2025. El estudio es anterior al uso de infliximab.'),
    fragment: r => r.titulo
  },
  {
    key: 'eiiPreBiologico', title: 'Antes de un biológico', accent: C_AZUL,
    subtitle: 'Lista de revisión de la enfermedad inflamatoria intestinal',
    incompleteMsg: 'Elige el fármaco, la prueba de tuberculosis y la de hepatitis B.',
    fields: [
      sel('farmaco', 'pb-far', 'Fármaco que se piensa usar', [{ value: 'tnf', label: 'Anti-TNF (infliximab, adalimumab)' }, { value: 'otro', label: 'Vedolizumab, ustekinumab o anti-interleucina 23' }, { value: 'jak', label: 'Inhibidor de JAK' }, { value: 's1p', label: 'Modulador de S1P (ozanimod, etrasimod)' }]),
      sel('tb', 'pb-tb', 'Tuberculosis', [{ value: 'pendiente', label: 'Sin estudiar' }, { value: 'negativa', label: 'Negativa' }, { value: 'latente', label: 'Latente' }, { value: 'activa', label: 'Activa o en duda' }]),
      sel('hepb', 'pb-hep', 'Hepatitis B', [{ value: 'pendiente', label: 'Sin estudiar' }, { value: 'inmune', label: 'Inmune' }, { value: 'susceptible', label: 'Todo negativo' }, { value: 'antihbc', label: 'Solo anti-HBc positivo' }, { value: 'hbsag', label: 'Antígeno de superficie positivo' }]),
      chk('absceso', 'pb-abs', 'Absceso sin drenar'),
      chk('corazon', 'pb-cor', 'Insuficiencia cardiaca, cardiopatía importante o enfermedad desmielinizante'),
      chk('conduccion', 'pb-con', 'Trastorno de la conducción del corazón'),
      chk('trombosis', 'pb-tro', 'Trombosis previa o riesgo cardiovascular alto'),
      chk('cancer', 'pb-can', 'Cáncer o linfoma previo'),
      chk('embarazo', 'pb-emb', 'Embarazo o planes de embarazo'),
      chk('vacunas', 'pb-vac', 'Vacunas incompletas')
    ],
    compute: v => preBiologico(v),
    format: r => formatear(r, 'ACG 2025 y, para el embarazo, la guía coreana 2026. El fármaco se elige con gastroenterología.'),
    fragment: r => r.titulo
  },
  {
    key: 'eiiVigilancia', title: 'Vigilancia de cáncer de colon', accent: '#4a5a3a',
    subtitle: 'Cada cuándo la colonoscopia en colitis ulcerosa y Crohn',
    incompleteMsg: 'Elige la extensión y escribe los años con síntomas.',
    fields: [
      sel('extension', 'vc-ext', 'Extensión máxima', [{ value: 'proctitis', label: 'Colitis ulcerosa, solo el recto' }, { value: 'parcial', label: 'Colitis izquierda, o Crohn en la mitad del colon o menos' }, { value: 'extensa', label: 'Colitis extensa, o Crohn en más de la mitad del colon o en 3 segmentos' }, { value: 'delgado', label: 'Crohn sin daño en el colon' }]),
      op('anios', 'vc-ani', 'Años desde los primeros síntomas', 'ej. 9', '0.5'),
      { ...sel('inflamacion', 'vc-inf', 'Inflamación en la última colonoscopia', [{ value: 'no', label: 'Ninguna' }, { value: 'leve', label: 'Leve' }, { value: 'moderada', label: 'Moderada o grave' }]), required: false },
      chk('cep', 'vc-cep', 'Colangitis esclerosante primaria'),
      chk('displasia', 'vc-dis', 'Displasia previa'),
      chk('estrechez', 'vc-est', 'Estrechez del colon'),
      chk('polipos', 'vc-pol', 'Pólipos inflamatorios'),
      chk('familia', 'vc-fam', 'Padre, madre o hermano con cáncer colorrectal'),
      op('edad', 'vc-eda', 'Edad (opcional)', 'ej. 40')
    ],
    compute: v => vigilancia(v),
    format: r => formatear(r, 'BSG 2025. Otras guías usan intervalos distintos: seguir la de tu hospital.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
