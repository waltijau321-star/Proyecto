// topics/oftalmologia-basica/calculators.js - Ojo rojo, pérdida súbita de visión, oclusión arterial, inflamación ocular y fármacos.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   oftRojo: [1] [2] [5] [12]. oftVision: [14] [18] [19] [21]. oftOclusion: [14] a [18] y [29]. oftInflamacion: [1] [8] [9]. oftFarmaco: [11] [26] [28].
// Son orientaciones propias, no escalas validadas.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const CORTICOIDE = 'Metilprednisolona 500 a 1000 mg intravenosos al día por 3 a 5 días, y luego prednisona oral. No esperar la biopsia.';

/* ---------- Ojo rojo ---------- */

export function oftRojo(v) {
  if (!v.pupila || !v.secrecion) return null;
  if (v.quimico) return { clave: 'quimico', titulo: 'Sustancia química: lavar ya', color: C_ROJO, detalle: ['Lavar antes de seguir preguntando, por lo menos 10 minutos y hasta que el pH sea neutro y estable.', 'Voltear los párpados y sacar partículas.', 'Después, medir la visión y llamar a oftalmología.'] };
  if (v.golpe) return { clave: 'golpe', titulo: 'Golpe o cirugía reciente: oftalmología hoy', color: C_ROJO, detalle: ['¿Pupila en gota, líquido que sale o herida? Protector rígido, sin gotas ni presión, ayuno y cirugía.', 'Sangre delante del iris: hipema. Cabeza a 30 grados y reposo.', 'Tras cirugía o inyección, con dolor o menos visión: endoftalmitis hasta demostrar lo contrario.'] };
  if (v.pupila === 'fija') return { clave: 'glaucoma', titulo: 'Sospecha de glaucoma agudo: oftalmología ya', color: C_ROJO, detalle: ['Preguntar por halos, vómito, gotas para dilatar, anticolinérgicos y topiramato.', 'Acetazolamida 500 mg si no hay contraindicación (riñón, cirrosis, potasio bajo), más timolol si no hay asma ni bloqueo.', 'Suspender el fármaco que lo provocó.'] };
  if (v.mancha || (v.lentes && (v.dolor || v.luz || v.vision))) return { clave: 'queratitis', titulo: 'Sospecha de queratitis: oftalmología hoy', color: C_ROJO, detalle: ['Quitar el lente de contacto y guardarlo con su estuche.', 'Fluoresceína. En rama: herpes, antiviral y nada de corticoide.', 'Cultivo antes del antibiótico si no retrasa el tratamiento; luego quinolona en gotas.'] };
  if (v.vesiculas) return { clave: 'zoster', titulo: 'Sospecha de zóster oftálmico: hoy', color: C_ROJO, detalle: ['Antiviral oral desde ahora, aunque pasen de 72 horas.', 'Vesículas en la nariz: más riesgo de daño en el ojo.', 'Oftalmología hoy, también si ve bien.'] };
  if (v.pupila === 'pequena') return { clave: 'uveitis', titulo: 'Sospecha de uveítis: oftalmología hoy', color: C_ROJO, detalle: ['Pedir serología de sífilis y prueba de tuberculosis.', 'Preguntar por dolor lumbar, aftas, piel, intestino y pulmones.', 'No iniciar corticoide por cuenta propia.'] };
  if (v.secrecion === 'pus') return { clave: 'gonococo', titulo: 'Pus abundante: descartar gonococo hoy', color: C_ROJO, detalle: ['Gram, cultivo y prueba de ácidos nucleicos.', 'Ceftriaxona 1 g intramuscular, dosis única, y un lavado con solución salina.', 'Oftalmología hoy: puede perforar la córnea. Estudiar a las parejas.'] };
  if (v.vision || v.dolor || v.luz) return { clave: 'alarma', titulo: 'Ojo rojo con alarma: oftalmología hoy', color: C_ROJO, detalle: [
    v.dolor ? 'Dolor que despierta o aumenta al tocar el ojo: pensar en escleritis.' : 'Menos visión o molestia con la luz: córnea o uveítis.',
    'Pintar con fluoresceína y volver a mirar las pupilas.', 'No dar gotas con corticoide ni llamarlo conjuntivitis.'] };
  const lc = v.lentes ? ['Sin lentes de contacto hasta curar. Pintar con fluoresceína y revisar en 24 horas.'] : [];
  if (v.secrecion === 'sangre') return { clave: 'hemorragia', titulo: 'Hemorragia subconjuntival', color: C_VERDE, detalle: ['Tomar la presión arterial y preguntar por anticoagulantes.', 'Se quita en 1 a 2 semanas; con anticoagulante, hasta 4.', 'Estudiar la coagulación si recurre o hay otros sangrados.'] };
  if (v.secrecion === 'comezon') return { clave: 'alergia', titulo: 'Probable conjuntivitis alérgica', color: C_VERDE, detalle: ['Frío, evitar el alérgeno y gotas de antihistamínico.', 'Buscar y tratar la rinitis.', ...lc] };
  if (v.secrecion === 'espesa') return { clave: 'bacteriana', titulo: 'Probable conjuntivitis bacteriana', color: C_AMBAR, detalle: ['Esperar 3 días o tratar desde hoy: las dos opciones son válidas.', v.lentes ? 'Con lentes de contacto, preferir una quinolona en gotas.' : 'Ofloxacino, moxifloxacino o ungüento de eritromicina, 7 días.', ...lc, 'Volver si duele, ve menos o no mejora.'] };
  if (v.secrecion === 'agua') return { clave: 'viral', titulo: 'Probable conjuntivitis viral', color: C_VERDE, detalle: ['Frío, lágrimas y lavado de manos. Sin antibiótico.', 'Dura de 2 a 4 semanas y contagia.', ...lc, 'Volver si duele, ve menos o le molesta la luz.'] };
  return { clave: 'seco', titulo: 'Sin secreción ni alarma', color: C_VERDE, detalle: ['Arenilla que empeora por la tarde: ojo seco. Lágrimas artificiales.', 'Rojo en un sector con molestia leve: epiescleritis. Suele ceder en 3 semanas.', ...lc, 'Volver si duele o ve menos.'] };
}

/* ---------- Pérdida súbita de visión ---------- */

export function oftVision(v) {
  const e = num(v.edad);
  if (e === null || e < 0 || e > 120 || !v.ojos || !v.inicio) return null;
  const arteritis = e >= 50 && v.arteritis;
  if (arteritis) return { clave: 'arteritis', titulo: 'Sospecha de arteritis de células gigantes: tratar ya', color: C_ROJO, detalle: [CORTICOIDE, 'Sedimentación, proteína C reactiva y plaquetas al mismo tiempo.', 'Una sedimentación normal no la descarta.', ...(v.neuro ? ['Con signos neurológicos: activar también la vía de ictus.'] : [])] };
  if (v.ojos === 'mitad' || v.neuro) return { clave: 'cerebro', titulo: 'Origen cerebral: vía de ictus', color: C_ROJO, detalle: ['La misma mitad en los dos ojos indica lesión detrás del quiasma.', 'Anotar la hora de inicio, medir la glucosa y pedir tomografía de cráneo.', 'Buscar fuerza, lenguaje y visión doble.'] };
  if (v.rojo) return { clave: 'rojo', titulo: 'Ojo rojo que ve menos: oftalmología ya', color: C_ROJO, detalle: ['Pupila media y fija con vómito: glaucoma agudo.', 'Mancha blanca: queratitis. Pupila pequeña: uveítis.', 'Cirugía, sepsis o candidemia: endoftalmitis.'] };
  if (v.ojos === 'dos') return { clave: 'dos', titulo: 'Los dos ojos: buscar causa general', color: C_ROJO, detalle: ['Medir la presión arterial y la glucosa ahora.', 'Papila hinchada en ambos lados: imagen urgente con venografía.', 'Revisar fármacos y tóxicos: etambutol, topiramato, metanol.', 'También: neuritis atípica y lesión occipital de los dos lados.'] };
  if (v.destellos) return { clave: 'retina', titulo: 'Sospecha de desgarro o desprendimiento de retina: hoy', color: C_ROJO, detalle: ['Oftalmología hoy, para ver la retina con la pupila dilatada.', 'En la diabetes, moscas o manchas de golpe: hemorragia vítrea.', ...(e >= 50 ? ['Preguntar también por dolor al masticar y cabeza sensible.'] : [])] };
  if (v.mover) return { clave: 'neuritis', titulo: 'Sospecha de neuritis óptica', color: C_AMBAR, detalle: ['Comparar colores y pupilas.', 'Resonancia de cráneo y órbitas con gadolinio. Neurología y oftalmología pronto.', 'Los dos ojos, visión peor de 20/200 o papila muy hinchada: atípica. Pedir acuaporina 4 y MOG, y tratar sin esperar.', ...(e >= 50 ? ['Después de los 50 años es menos probable: descartar primero arteritis.'] : [])] };
  if (v.inicio === 'transitoria') return { clave: 'transitoria', titulo: 'Se fue y regresó: tratar como isquemia transitoria', color: C_ROJO, detalle: ['Estudio el mismo día: carótidas, ritmo e imagen de cráneo.', ...(e >= 50 ? ['Sedimentación y proteína C reactiva hoy: puede avisar de una arteritis.'] : ['Figuras brillantes que avanzan en los dos ojos sugieren aura de migraña.'])] };
  if (v.inicio === 'segundos') return { clave: 'arterial', titulo: 'Sospecha de oclusión arterial: vía de ictus', color: C_ROJO, detalle: ['Anotar la hora de inicio.', 'Defecto pupilar aferente y retina pálida con mancha cereza. Temprano, el fondo puede ser normal.', ...(e >= 50 ? ['Sedimentación, proteína C reactiva y plaquetas hoy.'] : ['Sin factores de riesgo: trombofilia, antifosfolípidos y autoinmunidad.'])] };
  return { clave: 'dias', titulo: 'Horas o días, sin dolor: oftalmología hoy', color: C_AMBAR, detalle: ['Oclusión venosa, neuropatía isquémica, hemorragia vítrea o enfermedad de la mácula.', 'Medir presión arterial y glucosa.', ...(e >= 50 ? ['Sedimentación y proteína C reactiva para descartar arteritis.'] : [])] };
}

/* ---------- Oclusión de la arteria de la retina ---------- */

export function oftOclusion(v) {
  const h = num(v.horas), e = num(v.edad);
  if (h === null || e === null || h < 0 || e < 18 || e > 120) return null;
  const base = ['Tomografía o resonancia de cráneo, carótidas, electrocardiograma y ecocardiograma.', 'Sin masaje del ojo ni punción: no han demostrado eficacia.', 'Oftalmología en las semanas siguientes por los vasos anormales.'];
  if (e >= 50 && v.arteritis) return { clave: 'arteritis', titulo: 'Tratar como arteritis de células gigantes', color: C_ROJO, detalle: [CORTICOIDE, 'Sedimentación, proteína C reactiva y plaquetas.', 'Biopsia de arteria temporal después.', 'Los ensayos de trombólisis excluyeron la oclusión por arteritis.'] };
  const lab = e >= 50 ? 'Sedimentación, proteína C reactiva y plaquetas ahora, aunque no haya síntomas de arteritis.' : 'Menos de 50 años: añadir trombofilia, anticuerpos antifosfolípidos y autoinmunidad si no hay factores de riesgo.';
  if (h < 4.5) return { clave: 'temprana', titulo: 'Menos de 4,5 horas: vía de ictus ahora', color: C_ROJO, detalle: [
    v.contra ? 'Con contraindicación para trombólisis: no se plantea.' : 'La trombólisis la decide el equipo de ictus. La guía europea la sugiere con evidencia muy baja; dos ensayos contra aspirina no hallaron beneficio.',
    lab, ...base] };
  return { clave: 'tardia', titulo: '4,5 horas o más: estudio de ictus el mismo día', color: C_AMBAR, detalle: ['Fuera de la ventana en que se estudió la trombólisis.', 'El riesgo de ictus sigue: casi la mitad de los que ocurren llega en las primeras 4 semanas.', lab, ...base] };
}

/* ---------- Uveítis y escleritis ---------- */

export function oftInflamacion(v) {
  if (!v.sitio) return null;
  const necEpi = v.sitio === 'epi' && v.necrosis;
  if (v.sitio === 'epi' && !necEpi) return v.recurre || v.articular || v.espalda || v.aftas || v.intestino
    ? { clave: 'epirec', titulo: 'Epiescleritis con pistas de enfermedad sistémica', color: C_AMBAR, detalle: ['Hasta un tercio tiene enfermedad autoinmune.', 'Factor reumatoide, anti-CCP, ANA y examen de orina, según los síntomas. Dolor lumbar inflamatorio, aftas o diarrea crónica: buscar su causa.', 'Oftalmología en consulta.'] }
    : { clave: 'epi', titulo: 'Epiescleritis aislada: no hace falta estudiar', color: C_VERDE, detalle: ['Frío, lágrimas y, si molesta, un AINE por pocos días.', 'Cede en unas 3 semanas.', 'Estudiar si recurre, duele de verdad o hay síntomas generales.'] };
  const est = ['Sífilis (treponémica y no treponémica) y VIH, siempre.', 'Prueba de tuberculosis.'];
  if (v.sitio === 'escleritis' || necEpi) est.push('ANCA, factor reumatoide, anti-CCP y ANA.', 'Creatinina y examen de orina.');
  if (v.sitio === 'anterior') est.push('HLA-B27 si es aguda y de un ojo o alterna.');
  if (v.sitio === 'anterior' || v.sitio === 'posterior') est.push('Radiografía de tórax: sarcoidosis y tuberculosis.');
  if (v.espalda) est.push('Dolor lumbar inflamatorio: sacroilíacas y reumatología.');
  if (v.aftas) est.push('Aftas orales o genitales: pensar en Behçet.');
  if (v.intestino) est.push('Diarrea crónica o sangre: calprotectina fecal y gastroenterología.');
  if (v.articular) est.push('Artritis: reumatología. Con artritis reumatoide de años, vigilar una escleritis necrosante.');
  const grave = v.necrosis;
  return { clave: grave ? 'grave' : v.sitio, titulo: grave ? 'Grave: oftalmología y reumatología hoy' : v.sitio === 'escleritis' ? 'Escleritis: oftalmología en 24 horas y estudio completo' : v.sitio === 'anterior' ? 'Uveítis anterior: oftalmología hoy y estudio dirigido' : 'Uveítis posterior o de todo el ojo: oftalmología hoy', color: grave || v.sitio === 'posterior' ? C_ROJO : C_AMBAR,
    detalle: [...(necEpi ? ['Una zona blanca sin vasos no es epiescleritis: tratarla como escleritis necrosante.'] : []), ...(grave ? ['Zona blanca sin vasos o córnea adelgazada: buscar vasculitis activa.'] : []), ...est, ...(v.inmuno ? ['Defensas bajas: descartar citomegalovirus, herpes, toxoplasma y hongos antes de inmunosuprimir.'] : []), 'No iniciar anti-TNF sin descartar tuberculosis; si la uveítis lo requiere, un anticuerpo monoclonal y no etanercept.'] };
}

/* ---------- Fármacos ---------- */

export function oftFarmaco(v) {
  if (!v.farmaco) return null;
  const s = v.sintomas;
  if (v.farmaco === 'hcq') return { clave: s ? 'hcq-s' : v.riesgo || v.cinco ? 'hcq-r' : 'hcq', titulo: s ? 'Hidroxicloroquina con síntomas: retina pronto' : v.riesgo || v.cinco ? 'Hidroxicloroquina: revisión cada año' : 'Hidroxicloroquina: revisión basal y anual desde el quinto año', color: s ? C_ROJO : v.riesgo || v.cinco ? C_AMBAR : C_VERDE, detalle: [
    'Máximo 5 mg/kg de peso real al día. La calculadora de dosis está en el tema de Lupus.', 'Tomografía de la mácula y campo visual, no solo fondo de ojo.', ...(v.riesgo ? ['Con filtrado menor de 60, tamoxifeno o enfermedad de la mácula, cada año desde el inicio.'] : []), 'No suspender por una sola prueba dudosa: confirmar con una segunda y decidir con reumatología.'] };
  if (v.farmaco === 'etambutol') return { clave: s ? 'emb-s' : 'emb', titulo: s ? 'Etambutol con síntomas: suspender y referir hoy' : 'Etambutol: vigilar visión y color', color: s ? C_ROJO : C_AMBAR, detalle: [s ? 'Avisar al programa de tuberculosis para ajustar el esquema sin interrumpirlo.' : 'Agudeza visual y color al inicio, y preguntar en cada visita.', 'El riesgo depende de la dosis y del tiempo.', ...(v.riesgo ? ['Si el filtrado está bajo, ajustar la dosis: se acumula.'] : []), 'Suele revertir si se suspende pronto; hay casos permanentes.'] };
  if (v.farmaco === 'topiramato') return { clave: s ? 'tpm-s' : 'tpm', titulo: s ? 'Posible cierre angular por topiramato: urgencia' : 'Topiramato: explicar los datos de alarma', color: s ? C_ROJO : C_VERDE, detalle: s ? ['Suspender hoy y coordinar el cambio con quien lo indicó, por el riesgo de crisis o de migraña.', 'Oftalmología ya. La pilocarpina empeora este tipo de cierre.', 'Se trata con ciclopléjico, corticoide en gotas y manitol. El láser no lo resuelve.'] : ['Volver de inmediato si hay dolor de ojo, halos o visión borrosa.', 'Otras sulfonamidas pueden causar lo mismo.'] };
  if (v.farmaco === 'corticoide') return { clave: s ? 'cort-s' : 'cort', titulo: s ? 'Corticoide con visión borrosa: oftalmología' : 'Corticoide prolongado: medir la presión del ojo', color: s ? C_AMBAR : C_VERDE, detalle: ['Causa catarata y presión alta del ojo.', 'Cuenta también en gotas, inhalado, o en crema cerca del ojo.', s ? 'Medir también la glucosa: la hiperglucemia borra la visión.' : 'Revisión con oftalmología si el uso es prolongado.', 'No suspender de golpe un tratamiento largo.'] };
  return { clave: s ? 'ang-s' : 'ang', titulo: s ? 'Posible cierre angular: oftalmología ya' : 'Riesgo solo si el ángulo es estrecho', color: s ? C_ROJO : C_VERDE, detalle: s ? ['Mirar la pupila: media y fija lo apoya.', 'Suspender el fármaco.', 'Acetazolamida si no hay contraindicación, y láser.'] : ['Preguntar por hipermetropía, ángulo estrecho conocido o un ataque previo.', 'El glaucoma de ángulo abierto en tratamiento no lo impide.', 'Volver de inmediato con dolor, halos o vómito.'] };
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, ops) => ({ name, id, type: 'select', label, options: [['', 'Selecciona'], ...ops].map(([value, l]) => ({ value, label: l })) });

export const calculators = [
  {
    key: 'oftRojo', title: 'Ojo rojo: ¿cuándo referir?', accent: '#8c2e3a',
    subtitle: 'Un solo dato de alarma cambia la conducta',
    incompleteMsg: 'Elige la pupila y la secreción.',
    fields: [
      sel('pupila', 'oft-r-pup', 'Pupila', [['normal', 'Normal'], ['pequena', 'Pequeña o irregular'], ['fija', 'Media y fija']]),
      sel('secrecion', 'oft-r-sec', 'Lo que más se ve', [['agua', 'Secreción de agua'], ['espesa', 'Secreción espesa que pega los párpados'], ['pus', 'Pus abundante que se rehace'], ['comezon', 'Comezón en los dos ojos'], ['sangre', 'Mancha de sangre, sin secreción'], ['nada', 'Solo rojo o arenilla']]),
      chk('vision', 'oft-r-vis', 'Ve menos que antes'), chk('dolor', 'oft-r-dol', 'Dolor intenso o que despierta'),
      chk('luz', 'oft-r-luz', 'Le molesta la luz'), chk('lentes', 'oft-r-len', 'Usa lentes de contacto'),
      chk('mancha', 'oft-r-man', 'Mancha blanca en la córnea o defecto con fluoresceína'), chk('vesiculas', 'oft-r-ves', 'Vesículas en la frente, el párpado o la nariz'),
      chk('golpe', 'oft-r-gol', 'Golpe, cuerpo extraño o cirugía reciente'), chk('quimico', 'oft-r-qui', 'Salpicadura de una sustancia química')
    ],
    compute: v => oftRojo(v),
    format: r => formatear(r, 'Orientación propia, con las revisiones de 2021 y 2025. No es una escala validada.'),
    fragment: r => r.titulo
  },
  {
    key: 'oftVision', title: 'Pérdida súbita de visión', accent: '#3d4a7a',
    subtitle: 'Causa probable y primer paso',
    incompleteMsg: 'Escribe la edad y elige los ojos afectados y el inicio.',
    fields: [
      { name: 'edad', id: 'oft-v-eda', type: 'number', label: 'Edad (años)', min: 0, max: 120, step: 1 },
      sel('ojos', 'oft-v-ojo', 'Qué se afecta', [['uno', 'Un ojo'], ['dos', 'Los dos ojos'], ['mitad', 'La misma mitad en los dos ojos']]),
      sel('inicio', 'oft-v-ini', 'Cómo empezó', [['segundos', 'En segundos o minutos, y sigue'], ['transitoria', 'Se fue y regresó'], ['dias', 'En horas o días']]),
      chk('arteritis', 'oft-v-art', 'Dolor al masticar, cabeza o cuero cabelludo sensible, dolor de cuello o fiebre'), chk('destellos', 'oft-v-des', 'Destellos, moscas o cortina'),
      chk('mover', 'oft-v-mov', 'Duele al mover el ojo o ve apagados los colores'), chk('rojo', 'oft-v-roj', 'Ojo rojo y doloroso'), chk('neuro', 'oft-v-neu', 'Debilidad, lenguaje alterado o visión doble')
    ],
    compute: v => oftVision(v),
    format: r => formatear(r, 'Orientación propia. Toda pérdida súbita de visión se atiende el mismo día.'),
    fragment: r => r.titulo
  },
  {
    key: 'oftOclusion', title: 'Oclusión de la arteria de la retina', accent: '#7a1f3d',
    subtitle: 'Se maneja como un ictus',
    incompleteMsg: 'Escribe las horas desde el inicio y la edad (18 años o más).',
    fields: [
      { name: 'horas', id: 'oft-o-hor', type: 'number', label: 'Horas desde el inicio', min: 0, step: 0.5 },
      { name: 'edad', id: 'oft-o-eda', type: 'number', label: 'Edad (años)', min: 18, max: 120, step: 1 },
      chk('arteritis', 'oft-o-art', 'Dolor al masticar, cabeza sensible, dolor de cuello o proteína C reactiva alta'), chk('contra', 'oft-o-con', 'Contraindicación para trombólisis')
    ],
    compute: v => oftOclusion(v),
    format: r => formatear(r, 'Guía ESO 2025 y ensayos THEIA 2025 y TenCRAOS 2026.'),
    fragment: r => r.titulo
  },
  {
    key: 'oftInflamacion', title: 'Uveítis y escleritis: qué estudiar', accent: '#5a3a7a',
    subtitle: 'De las pistas a una lista corta de estudios',
    incompleteMsg: 'Elige el sitio de la inflamación.',
    fields: [
      sel('sitio', 'oft-i-sit', 'Diagnóstico de oftalmología', [['epi', 'Epiescleritis'], ['escleritis', 'Escleritis'], ['anterior', 'Uveítis anterior'], ['posterior', 'Uveítis intermedia, posterior o panuveítis']]),
      chk('espalda', 'oft-i-esp', 'Dolor lumbar que mejora con el movimiento'), chk('articular', 'oft-i-art', 'Artritis'), chk('aftas', 'oft-i-aft', 'Aftas orales o úlceras genitales'),
      chk('intestino', 'oft-i-int', 'Diarrea crónica o sangre en heces'), chk('recurre', 'oft-i-rec', 'Ya le había dado antes'), chk('inmuno', 'oft-i-inm', 'Defensas bajas'), chk('necrosis', 'oft-i-nec', 'Zona blanca sin vasos o córnea adelgazada')
    ],
    compute: v => oftInflamacion(v),
    format: r => formatear(r, 'Orientación propia, con la revisión de ojo inflamatorio de 2023 y la de escleritis de 2022.'),
    fragment: r => r.titulo
  },
  {
    key: 'oftFarmaco', title: 'Fármacos que dañan el ojo', accent: '#55585e',
    subtitle: 'Qué vigilar y cuándo suspender',
    incompleteMsg: 'Elige el fármaco.',
    fields: [
      sel('farmaco', 'oft-f-far', 'Fármaco', [['hcq', 'Hidroxicloroquina'], ['etambutol', 'Etambutol'], ['topiramato', 'Topiramato'], ['corticoide', 'Corticoide'], ['angulo', 'Anticolinérgico, descongestivo, antidepresivo o triptán']]),
      chk('sintomas', 'oft-f-sin', 'Síntomas nuevos: visión borrosa, dolor, halos o colores apagados'), chk('riesgo', 'oft-f-rie', 'Filtrado menor de 60, tamoxifeno o enfermedad de la mácula'), chk('cinco', 'oft-f-cin', 'Lo usa desde hace 5 años o más')
    ],
    compute: v => oftFarmaco(v),
    format: r => formatear(r, 'Fichas técnicas, guía de hidroxicloroquina de 2026 y revisión de cierre angular por fármacos de 2019.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
