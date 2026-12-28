// topics/diarrea-cronica-malabsorcion/calculators.js - seis ayudas para decidir. Las funciones son puras y se exportan para probarlas.
// Umbrales: ESsCD 2025 (enfermedad celiaca), BSG 2018 y Farrugia 2021 (ácidos biliares), Federación Brasileña 2025 y consenso europeo 2022
// (aliento), Lepori 2026 (brecha osmolar), guía austriaca 2025 (intestino corto).

const C_ROJO = '#8c2e3a', C_NARANJA = '#a8562a', C_AMBAR = '#8a6a2e', C_VERDE = '#3f6b52', C_AZUL = '#3d5a73';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle) => ({ clave, titulo, color, detalle: detalle.filter(Boolean) });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const op = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder, required: false });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });
const selOp = (...a) => ({ ...sel(...a), required: false });

// 1. Enfermedad celiaca: lectura de las pruebas.
export function celiacaPruebas(v) {
  if (!v.gluten || !v.ac) return null;
  const pos = v.ac !== 'negativo', atrofia = v.biopsia === 'atrofia', leve = v.biopsia === 'leve';
  if (pos && atrofia) return R('confirmada', 'Enfermedad celiaca confirmada', C_ROJO, [
    'Anticuerpos positivos y Marsh II o III.',
    'Dieta sin gluten de por vida, con dietista.',
    'Medir hierro, B12, folato, vitamina D, calcio y TSH.',
    'Ofrecer la prueba a padres, hermanos e hijos.'
  ]);
  if (v.hla === 'negativo') return R('descartada', atrofia ? 'No es enfermedad celiaca: busca otra causa' : 'Enfermedad celiaca descartada', atrofia ? C_NARANJA : C_VERDE, [
    'Sin HLA-DQ2 ni DQ8, la enfermedad no se desarrolla.',
    atrofia && 'La atrofia tiene otra causa: olmesartán y otros fármacos, <em>Giardia</em>, defensas bajas, Crohn.',
    pos && 'Los anticuerpos pueden ser un falso positivo: repetirlos en otro laboratorio.'
  ]);
  if (pos && leve) return R('potencial', 'Enfermedad celiaca potencial', C_AMBAR, [
    'Anticuerpos positivos con biopsia normal o casi normal.',
    'Revisar que fueran 4 fragmentos o más y pedir segunda lectura.',
    v.hla === 'positivo' ? null : 'Pedir HLA: si es negativo, la descarta.',
    v.gluten === 'no' ? 'Ya no come gluten: la mucosa pudo sanar. Comentarlo con gastroenterología.' : 'Sin síntomas: seguir comiendo gluten, con control. Con síntomas: repetir anticuerpos a los 3 a 6 meses.',
    'Cerca de una de cada tres desarrolla atrofia.'
  ]);
  if (pos) {
    const joven = num(v.edad) && v.edad < 45;
    if (v.ac === 'alto' && joven && v.segunda && !v.alarma) return R('sin-biopsia', 'Se puede diagnosticar sin biopsia', C_NARANJA, [
      'Cumple: 10 veces el límite o más, menos de 45 años, segunda muestra positiva y sin alarma.',
      'Lo decide gastroenterología junto con la persona.',
      'No quitar el gluten antes de esa cita.'
    ]);
    const falta = v.ac === 'alto' ? [!num(v.edad) && 'escribir la edad', num(v.edad) && !joven && 'tiene 45 años o más', !v.segunda && 'falta la segunda muestra', v.alarma && 'hay alarma'].filter(Boolean) : [];
    return R('biopsia', 'Anticuerpos positivos: endoscopia con biopsias', C_NARANJA, [
      'Al menos 4 fragmentos de la segunda porción del duodeno y, si se puede, 2 del bulbo.',
      falta.length ? 'No cumple para omitir la biopsia: ' + falta.join(', ') + '.' : null,
      v.gluten === 'no' ? 'Ya no come gluten: hacer la endoscopia pronto, antes de que la mucosa sane.' : 'Seguir comiendo gluten hasta la endoscopia.'
    ]);
  }
  if (v.gluten === 'no' && !atrofia) return R('sin-gluten', 'La prueba no vale: no come gluten', C_AMBAR, [
    v.hla === 'positivo' ? 'HLA positivo: volver a comer 3 g de gluten o más al día por 6 semanas y repetir anticuerpos y biopsia.' : 'Primero pedir HLA. Si es negativo, queda descartada.',
    v.hla === 'positivo' ? 'Si los síntomas son intensos, suspender y comentarlo con gastroenterología.' : 'Si es positivo: 3 g de gluten o más al día por 6 semanas y repetir.',
    'Sentirse mejor sin gluten no confirma el diagnóstico.'
  ]);
  if (atrofia) return R('seronegativa', 'Atrofia sin anticuerpos: busca otra causa', C_NARANJA, [
    v.gluten === 'no' && 'No comía gluten: los anticuerpos pueden ser negativos aunque sea enfermedad celiaca. Pedir HLA.',
    v.iga === 'baja' ? 'IgA baja: pedir anticuerpos IgG. Puede ser enfermedad celiaca.' : 'Revisar fármacos: olmesartán y otros «-sartanes», micofenolato, metotrexato.',
    'Buscar <em>Giardia</em>, VIH e inmunoglobulinas bajas.',
    v.iga === 'baja' && 'Revisar también fármacos como olmesartán.',
    'Sin otra causa y con HLA positivo: dieta y biopsia de control.'
  ]);
  if (v.iga === 'baja') return R('iga', 'IgA baja: la prueba no sirve', C_AMBAR, [
    'Pedir transglutaminasa o péptido de gliadina en IgG.',
    v.malabsorcion ? 'Hay malabsorción: hacer biopsia aunque salgan negativos.' : 'Si salen positivos: endoscopia con biopsias.'
  ]);
  if (v.malabsorcion && !v.biopsia) return R('biopsia-igual', 'Negativa, pero hay malabsorción: biopsia', C_AMBAR, [
    v.iga ? null : 'Medir la IgA total.',
    'Tomar biopsias de duodeno de todos modos.',
    'Pedir también elastasa fecal y <em>Giardia</em>.'
  ]);
  if (!v.iga) return R('falta-iga', 'Falta la IgA total', C_AZUL, ['Un anticuerpo IgA negativo solo vale si la IgA total es normal.', 'Menos de 7 mg/dL: pedir anticuerpos IgG.']);
  return R('improbable', 'Enfermedad celiaca poco probable', C_VERDE, [
    'Come gluten, tiene IgA normal y anticuerpos negativos: valor predictivo negativo de 98 %.',
    'Buscar otra causa. No hace falta la dieta sin gluten.',
    'Si es familiar de primer grado o tiene diabetes tipo 1, puede aparecer después.'
  ]);
}

// 2. Enfermedad celiaca que no mejora.
export function celiacaNoMejora(v) {
  if (!v.dx || !num(v.meses)) return null;
  if (v.alarma) return R('alarma', 'Alarma: descartar linfoma ya', C_ROJO, ['Endoscopia con biopsias, y tomografía o resonancia.', 'No dar esteroide antes de las biopsias.', 'Enviar a un centro con experiencia.']);
  if (v.dx === 'no') return R('dx', 'Revisa primero el diagnóstico', C_AMBAR, ['Buscar los anticuerpos y la biopsia originales.', 'Si no existen: HLA. Negativo la descarta.', 'Puede que nunca haya sido enfermedad celiaca.']);
  if (v.ac === 'alto') return v.meses < 12
    ? R('bajando', 'Anticuerpos altos: pueden seguir bajando', C_AZUL, ['Se normalizan cerca de los 12 meses. Compararlos con los iniciales.', 'Si no bajan, está entrando gluten: dietista.', 'Revisar lactosa y carencias.'])
    : R('gluten', 'Sigue entrando gluten', C_NARANJA, ['Anticuerpos altos después de 12 meses: gluten hasta demostrar lo contrario.', 'Dietista: salsas, embutidos, avena sin certificar, fármacos y utensilios.', 'Repetir anticuerpos después de corregirlo.']);
  if (!v.dietista) return R('dietista', 'Falta la revisión con dietista', C_AMBAR, ['Anticuerpos normales no descartan gluten en la dieta.', 'El gluten escondido explica hasta 80 % de los casos.', v.meses < 12 ? 'La mejoría puede tardar hasta 5 meses.' : 'Después de la revisión: repetir biopsias.']);
  if (v.biopsia === 'normal') return R('otra', 'La mucosa sanó: busca otra causa', C_AZUL, ['Intestino irritable, lactosa, colitis microscópica, sobrecrecimiento, páncreas y ácidos biliares.', 'Diarrea acuosa: colonoscopia con biopsias. Elastasa fecal.', 'Aquí sí se puede probar una dieta baja en FODMAP.']);
  if (v.meses < 12) return R('esperar', 'Todavía puede ser lenta', C_VERDE, ['La mucosa tarda cerca de un año, o más.', 'Buscar lactosa, colitis microscópica y páncreas mientras tanto.', 'Repetir biopsias a los 12 meses, o antes si baja de peso.']);
  if (!v.biopsia) return R('biopsia', 'Toca repetir las biopsias', C_NARANJA, ['Dieta estricta por 12 meses y sigue con síntomas.', 'Mandar muestras en formol y muestras frescas para citometría de flujo.']);
  if (!num(v.aberrantes)) return R('refractaria', 'Posible enfermedad refractaria', C_ROJO, ['Atrofia tras 12 meses de dieta estricta.', 'Descartar otras causas de atrofia, como el olmesartán.', 'Falta la citometría de flujo: separa el tipo 1 del tipo 2.', 'Centro de referencia.']);
  if (v.aberrantes > 100) return R('error', 'Revisar el porcentaje', C_AMBAR, ['No puede pasar de 100 %.']);
  if (v.aberrantes >= 20) return R('tipo2', 'Refractaria tipo 2', C_ROJO, ['20 % o más de linfocitos anormales.', 'Buscar linfoma con imagen y enteroscopia antes de tratar.', 'Forma leve: budesonida con cápsula abierta. No dar azatioprina.', 'Supervivencia a 5 años: 44 a 58 %.']);
  return R('tipo1', 'Refractaria tipo 1', C_NARANJA, ['Menos de 20 % de linfocitos anormales.', 'Budesonida con cápsula abierta: 9 mg al día por 6 semanas, 6 mg por 6 semanas y después 3 mg.', 'Supervivencia a 5 años: más de 90 %.']);
}

// 3. Diarrea por ácidos biliares.
export function acidosBiliares(v) {
  const hay = [v.sehcat, v.c4, v.fecal].some(num);
  const fuerte = [v.ileon && 'íleon enfermo u operado', v.vesicula && 'vesícula extirpada', v.pelvis && 'radioterapia de pelvis'].filter(Boolean);
  const tx = ['Colestiramina, empezando con poco. Separarla de los demás fármacos.', 'No la tolera o no responde: colesevelam.'];
  if (num(v.sehcat)) {
    if (v.sehcat > 100) return R('error', 'Revisar el SeHCAT', C_AMBAR, ['La retención no puede pasar de 100 %.']);
    if (v.sehcat < 5) return R('grave', 'Diarrea por ácidos biliares, grave', C_ROJO, ['Retiene menos de 5 %.', 'Responde a la colestiramina cerca de 96 %.', ...tx]);
    if (v.sehcat < 10) return R('moderada', 'Diarrea por ácidos biliares, moderada', C_NARANJA, ['Retiene de 5 a menos de 10 %.', 'Con menos de 10 %, responde cerca de 80 %.', ...tx]);
    if (v.sehcat < 15) return R('leve', 'Diarrea por ácidos biliares, leve', C_AMBAR, ['Retiene de 10 a menos de 15 %.', 'Con menos de 15 %, responde cerca de 70 %.', ...tx]);
    return R('normal', 'SeHCAT normal', C_VERDE, ['Retiene 15 % o más: los ácidos biliares no explican la diarrea.', 'Revisar biopsias del colon, lactosa y fármacos.']);
  }
  const alto = [num(v.c4) && v.c4 > 48 && 'C4 alto', num(v.fecal) && v.fecal > 2300 && 'ácidos biliares altos en heces'].filter(Boolean);
  if (alto.length) return R('probable', 'Probable diarrea por ácidos biliares', C_NARANJA, [
    'Por ' + alto.join(' y ') + '.',
    alto[0] === 'C4 alto' && 'El C4 sube también con triglicéridos altos, alcohol o si no se tomó por la mañana.',
    ...tx
  ]);
  if (num(v.c4) && v.c4 >= 47) return R('limite', 'C4 en el límite', C_AMBAR, ['Las fuentes ponen el corte entre 47 y 48 ng/mL.', 'Repetirlo en ayunas por la mañana, o medir ácidos biliares en heces.']);
  if (hay) return R('poco', 'Poco probable', C_VERDE, [num(v.c4) ? 'C4 normal: valor predictivo negativo cerca de 95 %.' : 'Menos de 2300 µmol en 48 horas.', fuerte.length ? 'Pero hay riesgo (' + fuerte.join(', ') + '): comentarlo con gastroenterología.' : 'Buscar otra causa.']);
  if (fuerte.length) return R('sospecha', 'Sospecha alta: haz la prueba', C_AMBAR, ['Por ' + fuerte.join(', ') + '.', 'SeHCAT, C4 o ácidos biliares en heces de 48 horas.', 'Si no hay ninguna de las tres, se acepta probar la colestiramina.']);
  return null;
}

// 4. Prueba de aliento.
export function aliento(v) {
  if (!v.azucar || !num(v.basal) || !num(v.maximo)) return null;
  if (v.maximo < v.basal) return R('error', 'Revisar los valores', C_AMBAR, ['El máximo no puede ser menor que el basal.']);
  const sube = Math.round((v.maximo - v.basal) * 10) / 10, s = String(sube).replace('.', ',');
  const mal = v.antibiotico && 'Tomó antibiótico en las últimas 4 semanas: la prueba no es confiable. Repetirla.';
  const metano = num(v.metano) && v.metano >= 10;
  if (v.azucar === 'lactosa') {
    if (sube >= 20) return v.sintomas
      ? R('intolerancia', 'Intolerancia a la lactosa', C_NARANJA, [`El hidrógeno subió ${s} ppm y hubo síntomas.`, 'Reducir la lactosa: la mayoría tolera de 12 a 15 g al día.', 'Lactasa antes de los lácteos.', 'Si subió muy pronto, puede ser sobrecrecimiento.', mal])
      : R('malabsorcion', 'Malabsorbe, pero no es intolerante', C_AZUL, [`El hidrógeno subió ${s} ppm, sin síntomas.`, 'La lactosa no explica sus molestias. No quitarle los lácteos.', mal]);
    return R('lactosa-negativa', 'No hay malabsorción de lactosa', C_VERDE, [`El hidrógeno subió ${s} ppm: menos de 20.`, metano ? 'El metano es alto: gasta el hidrógeno y puede ocultar un resultado positivo.' : 'Una de cada diez personas no produce hidrógeno: medir metano ayuda.', v.sintomas && 'Tuvo síntomas sin malabsorber: pensar en intestino irritable.', mal]);
  }
  const lact = v.azucar === 'lactulosa';
  const temprano = !num(v.minuto) || v.minuto <= 90;
  if (sube >= 20 && temprano) return R('sibo', 'Compatible con sobrecrecimiento', C_NARANJA, [
    `El hidrógeno subió ${s} ppm${num(v.minuto) ? ' a los ' + String(v.minuto).replace('.', ',') + ' minutos' : ' (anotar el minuto: debe ser antes de 90)'}.`,
    lact ? 'Con lactulosa, un tránsito rápido da el mismo resultado: ojo si la diarrea es intensa.' : 'La glucosa es más específica, pero no ve el final del intestino.',
    'Buscar la causa: cirugía, estrechez, divertículos, opioides, inhibidor de bomba.', mal
  ]);
  if (metano) return R('metano', 'Metano alto', C_AMBAR, ['10 ppm o más: exceso de microbios que producen metano.', 'Se asocia más con estreñimiento que con diarrea.', mal]);
  if (sube >= 20) return R('tarde', 'Subió tarde: no es sobrecrecimiento', C_VERDE, ['Después de 90 minutos, el azúcar ya llegó al colon.', mal]);
  if (!lact && sube >= 10) return R('gris', 'Zona gris', C_AMBAR, [`Subió ${s} ppm. Los consensos europeos aceptan de 10 a 12 ppm con glucosa; la guía brasileña pide 20.`, 'Decidir según la sospecha, no por la curva.', mal]);
  return R('negativa', 'Prueba negativa', C_VERDE, [`Subió ${s} ppm.`, 'No descarta del todo: la glucosa detecta cerca de la mitad de los casos y la lactulosa menos.', mal]);
}

// 5. Brecha osmolar de las heces.
export function brecha(v) {
  if (!num(v.na) || !num(v.k)) return null;
  const b = Math.round((290 - 2 * (v.na + v.k)) * 10) / 10, t = String(b).replace('.', ',').replace('-', '−');
  if (b < -30) return Object.assign(R('error', `Brecha de ${t}: muestra dudosa`, C_AMBAR, ['Muy negativa: la muestra puede tener orina o haberse concentrado. Repetirla.']), { brecha: b });
  if (b < 50) return Object.assign(R('secretora', `Brecha de ${t} mOsm/kg: secretora`, C_ROJO, ['Sigue aunque no coma.', 'Pensar en ácidos biliares, colitis microscópica, fármacos e hipertiroidismo.', 'Más de un litro al día con potasio bajo: VIPoma o adenoma velloso del recto.']), { brecha: b });
  if (b > 125) return Object.assign(R('osmotica', `Brecha de ${t} mOsm/kg: osmótica`, C_AZUL, ['Mejora con el ayuno.', 'Lactosa, magnesio, lactulosa, endulzantes y enfermedad celiaca.']), { brecha: b });
  return Object.assign(R('intermedia', `Brecha de ${t} mOsm/kg: no decide`, C_AMBAR, ['Entre 50 y 125 hay mezcla de mecanismos.', 'Guiarse por la clínica y por la respuesta al ayuno.']), { brecha: b });
}

// 6. Intestino corto.
export function intestinoCorto(v) {
  if (!v.tipo || !num(v.cm)) return null;
  const corte = { t1: 90, t2: 60, t3: 30 }[v.tipo];
  const nombre = { t1: 'Tipo 1, termina en estoma', t2: 'Tipo 2, yeyuno unido al colon', t3: 'Tipo 3, válvula y colon completos' }[v.tipo];
  if (v.cm >= 200) return R('no', 'No cumple: 200 cm o más', C_VERDE, ['Si hay diarrea, buscar otra causa: ácidos biliares, sobrecrecimiento, recaída de Crohn.']);
  const colon = v.tipo === 't1'
    ? 'Sin colon: sales y suero oral, no agua sola ni jugos. Preguntar si se puede reconectar.'
    : 'Con colon: poca grasa y pocos oxalatos, por los cálculos del riñón. La colestiramina puede ayudar.';
  const gasto = v.gasto && 'Estoma o heces de más de 2 litros al día: líquidos por vena, bajar lo que bebe y medir magnesio.';
  const tarde = num(v.anios) && v.anios >= 2;
  if (v.cm < corte) return R('dependiente', 'Casi seguro necesita nutrición por vena', C_ROJO, [
    `${nombre}: ${String(v.cm).replace('.', ',')} cm, menos de ${corte}.`, gasto,
    tarde ? 'Pasaron 2 años o más: 94 % seguirá dependiendo. Valorar teduglutida en centro experto.' : 'La adaptación tarda de 1 a 2 años.', colon,
    'Fiebre con catéter: cultivos y pensar en sepsis.'
  ]);
  return R('posible', 'Puede llegar a comer sin apoyo', C_AMBAR, [
    `${nombre}: ${String(v.cm).replace('.', ',')} cm. El riesgo mayor es con menos de ${corte}.`, gasto,
    'Meta: orinar más de 1000 mL al día.', colon,
    tarde && 'Si después de 2 años sigue con apoyo por vena: centro experto.'
  ]);
}

export const calculators = [
  {
    key: 'dcmCeliacaPruebas', title: 'Enfermedad celiaca: cómo leer las pruebas', accent: '#4a6a3a',
    subtitle: 'Anticuerpos, IgA, biopsia y HLA',
    incompleteMsg: 'Elige si come gluten y el resultado de los anticuerpos.',
    fields: [
      sel('gluten', 'cp-glu', '¿Comía gluten cuando se hizo la prueba?', [{ value: 'si', label: 'Sí' }, { value: 'no', label: 'No, o muy poco' }]),
      sel('ac', 'cp-ac', 'Transglutaminasa', [{ value: 'negativo', label: 'Negativa' }, { value: 'positivo', label: 'Positiva, menos de 10 veces el límite' }, { value: 'alto', label: 'Positiva, 10 veces el límite o más' }]),
      selOp('iga', 'cp-iga', 'IgA total (opcional)', [{ value: 'normal', label: 'Normal' }, { value: 'baja', label: 'Muy baja (menos de 7 mg/dL)' }]),
      selOp('biopsia', 'cp-bio', 'Biopsia de duodeno (opcional)', [{ value: 'leve', label: 'Normal o solo más linfocitos (Marsh 0 o I)' }, { value: 'atrofia', label: 'Criptas crecidas o atrofia (Marsh II o III)' }]),
      selOp('hla', 'cp-hla', 'HLA-DQ2 y DQ8 (opcional)', [{ value: 'negativo', label: 'Los dos negativos' }, { value: 'positivo', label: 'Alguno positivo' }]),
      op('edad', 'cp-eda', 'Edad en años (opcional)', 'ej. 32'),
      chk('segunda', 'cp-seg', 'Una segunda muestra de sangre también fue positiva'),
      chk('malabsorcion', 'cp-mal', 'Hay malabsorción clara'),
      chk('alarma', 'cp-ala', 'Alarma: pérdida de peso, sangrado, dolor intenso o masa')
    ],
    compute: v => celiacaPruebas(v),
    format: r => formatear(r, 'ESsCD 2025, para adultos. La guía americana de 2019 pide biopsia siempre.'),
    fragment: r => r.titulo
  },
  {
    key: 'dcmCeliacaNoMejora', title: 'Celiaca que no mejora', accent: C_NARANJA,
    subtitle: 'Qué revisar y en qué orden',
    incompleteMsg: 'Elige si el diagnóstico es firme y escribe los meses de dieta.',
    fields: [
      sel('dx', 'cn-dx', '¿El diagnóstico original es firme?', [{ value: 'si', label: 'Sí: anticuerpos y biopsia, o criterio sin biopsia' }, { value: 'no', label: 'No, o no hay papeles' }]),
      op('meses', 'cn-mes', 'Meses de dieta sin gluten', 'ej. 14'),
      selOp('ac', 'cn-ac', 'Transglutaminasa actual (opcional)', [{ value: 'normal', label: 'Normal' }, { value: 'alto', label: 'Alta' }]),
      chk('dietista', 'cn-die', 'Un dietista revisó la dieta y es estricta'),
      selOp('biopsia', 'cn-bio', 'Biopsia de control (opcional)', [{ value: 'normal', label: 'Mucosa recuperada' }, { value: 'atrofia', label: 'Sigue la atrofia' }]),
      op('aberrantes', 'cn-abe', 'Linfocitos anormales por citometría, en % (opcional)', 'ej. 8'),
      chk('alarma', 'cn-ala', 'Fiebre, sangrado, obstrucción o pérdida rápida de peso')
    ],
    compute: v => celiacaNoMejora(v),
    format: r => formatear(r, 'ESsCD 2025. El tratamiento de la forma refractaria se decide en un centro con experiencia.'),
    fragment: r => r.titulo
  },
  {
    key: 'dcmAcidosBiliares', title: 'Diarrea por ácidos biliares', accent: '#7a6a1e',
    subtitle: 'SeHCAT, C4 o heces de 48 horas',
    incompleteMsg: 'Escribe un resultado o marca un factor de riesgo.',
    fields: [
      op('sehcat', 'ab-seh', 'SeHCAT: retención a los 7 días, en % (opcional)', 'ej. 7', '0.1'),
      op('c4', 'ab-c4', 'C4 en sangre, en ng/mL (opcional)', 'ej. 60', '0.1'),
      op('fecal', 'ab-fec', 'Ácidos biliares en heces de 48 horas, en µmol (opcional)', 'ej. 2600'),
      chk('ileon', 'ab-ile', 'Íleon enfermo u operado'),
      chk('vesicula', 'ab-ves', 'Le quitaron la vesícula'),
      chk('pelvis', 'ab-pel', 'Radioterapia de pelvis')
    ],
    compute: v => acidosBiliares(v),
    format: r => formatear(r, 'BSG 2018 y Farrugia 2021. Antes: prueba celiaca y biopsias del colon.'),
    fragment: r => r.titulo
  },
  {
    key: 'dcmAliento', title: 'Prueba de aliento', accent: '#4a6a7a',
    subtitle: 'Lactosa o sobrecrecimiento bacteriano',
    incompleteMsg: 'Elige el azúcar y escribe el hidrógeno basal y el máximo.',
    fields: [
      sel('azucar', 'pa-azu', 'Azúcar que tomó', [{ value: 'lactosa', label: 'Lactosa' }, { value: 'glucosa', label: 'Glucosa' }, { value: 'lactulosa', label: 'Lactulosa' }]),
      op('basal', 'pa-bas', 'Hidrógeno basal, en ppm', 'ej. 4'),
      op('maximo', 'pa-max', 'Hidrógeno máximo, en ppm', 'ej. 38'),
      op('minuto', 'pa-min', 'Minuto en que subió 20 ppm (opcional)', 'ej. 60'),
      op('metano', 'pa-met', 'Metano máximo, en ppm (opcional)', 'ej. 3'),
      chk('sintomas', 'pa-sin', 'Tuvo sus síntomas de siempre durante la prueba'),
      chk('antibiotico', 'pa-ant', 'Tomó antibiótico en las últimas 4 semanas')
    ],
    compute: v => aliento(v),
    format: r => formatear(r, 'Federación Brasileña 2025 y consenso europeo 2022. La guía británica no recomienda esta prueba para el sobrecrecimiento.'),
    fragment: r => r.titulo
  },
  {
    key: 'dcmBrecha', title: 'Brecha osmolar de las heces', accent: C_AZUL,
    subtitle: '¿Osmótica o secretora?',
    incompleteMsg: 'Escribe el sodio y el potasio de las heces.',
    fields: [
      op('na', 'bo-na', 'Sodio en heces, en mmol/L', 'ej. 90'),
      op('k', 'bo-k', 'Potasio en heces, en mmol/L', 'ej. 40')
    ],
    compute: v => brecha(v),
    format: r => formatear(r, 'Brecha = 290 menos 2 × (sodio + potasio). Usa 290 fijo, no la osmolaridad medida.'),
    fragment: r => r.titulo
  },
  {
    key: 'dcmIntestinoCorto', title: 'Intestino corto: tipo y pronóstico', accent: '#5a4a7a',
    subtitle: '¿Va a depender de la nutrición por vena?',
    incompleteMsg: 'Elige el tipo y escribe los centímetros de intestino delgado.',
    fields: [
      sel('tipo', 'ic-tip', '¿En qué termina el intestino delgado?', [{ value: 't1', label: 'En un estoma' }, { value: 't2', label: 'Unido al colon, sin válvula ileocecal' }, { value: 't3', label: 'Con válvula ileocecal y colon completo' }]),
      op('cm', 'ic-cm', 'Intestino delgado que queda, en cm', 'ej. 70'),
      op('anios', 'ic-ani', 'Años desde la cirugía (opcional)', 'ej. 1', '0.5'),
      chk('gasto', 'ic-gas', 'Pierde más de 2 litros al día')
    ],
    compute: v => intestinoCorto(v),
    format: r => formatear(r, 'Guía austriaca 2025. Cuenta también la salud del intestino que queda.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
