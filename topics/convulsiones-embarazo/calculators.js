// topics/convulsiones-embarazo/calculators.js - riesgo de malformación, caída del nivel sérico, riesgo de crisis,
// lista preconcepcional y elegibilidad anticonceptiva.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Guía AAN/AES/SMFM 2024: prevalencia de malformación mayor por fármaco y por tipo de defecto, folato,
//       vigilancia fetal y las recomendaciones de la consulta preconcepcional.
//   [3] MONEAD en JAMA Neurol 2022: caída de la concentración normalizada por dosis de cada fármaco.
//   [4] Voinescu 2022: los cuatro factores asociados a empeoramiento de las crisis.
//  [11] US MEC 2024: categorías de elegibilidad con antiepilépticos inductores y con lamotrigina.
// Ninguna de las cinco inventa un umbral: las dos primeras leen tablas publicadas, la tercera ordena las razones
// de momios de un estudio de cohorte, la cuarta es la lista de acciones de la guía y la quinta es la tabla del CDC.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#2e5c7a';
const C_MORADO = '#6b4f9a';

const lista = xs => xs.map(x => '&bull; ' + x.charAt(0).toUpperCase() + x.slice(1)).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const dec = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

/* ---------- Tabla de la guía: prevalencia por 1000 en monoterapia ---------- */

const FARMACOS = {
  lamotrigina: { nombre: 'Lamotrigina', por1000: 30.7, exposiciones: 'más de 1000', grupo: 'bajo', patron: 'Sin patrón específico descrito. En cohortes poblacionales grandes no mostró señal de autismo ni de discapacidad intelectual.', vigilancia: [] },
  oxcarbazepina: { nombre: 'Oxcarbazepina', por1000: 31.3, exposiciones: 'más de 1000', grupo: 'bajo', patron: 'Sin patrón específico descrito.', vigilancia: [] },
  levetiracetam: { nombre: 'Levetiracetam', por1000: 34.8, exposiciones: 'más de 1000', grupo: 'bajo', patron: 'Sin patrón específico descrito.', vigilancia: [] },
  zonisamida: { nombre: 'Zonisamida', por1000: 39.2, exposiciones: 'menos de 1000', grupo: 'intermedio', patron: 'Datos limitados. La ausencia de señal con pocas exposiciones no es evidencia de seguridad.', vigilancia: [] },
  carbamazepina: { nombre: 'Carbamazepina', por1000: 43.7, exposiciones: 'más de 1000', grupo: 'intermedio', patron: 'En cohortes poblacionales multiplicó por 1,25 el autismo y por 1,30 la discapacidad intelectual.', vigilancia: [] },
  topiramato: { nombre: 'Topiramato', por1000: 44.5, exposiciones: 'más de 1000', grupo: 'intermedio', patron: 'Hendidura oral en el 1,4 %. Riesgo de pequeño para la edad gestacional y, en cohortes poblacionales, 2,5 veces más discapacidad intelectual.', vigilancia: ['Vigilancia seriada del crecimiento fetal'] },
  fenitoina: { nombre: 'Fenitoína', por1000: 51.3, exposiciones: 'más de 1000', grupo: 'intermedio', patron: 'Sin patrón específico destacado en la guía. Circula muy unida a albúmina: en el embarazo se mide la fracción libre.', vigilancia: [] },
  fenobarbital: { nombre: 'Fenobarbital', por1000: 60.3, exposiciones: 'más de 1000', grupo: 'alto', patron: 'Cardiopatía en el 4,4 % y hendidura oral en el 2,2 %, las dos cifras más altas del grupo.', vigilancia: ['Ecocardiograma fetal'] },
  valproico: { nombre: 'Ácido valproico', por1000: 96.7, exposiciones: 'más de 1000', grupo: 'alto', patron: 'Defecto del tubo neural 1,4 %, renal 1,4 % y urogenital 1,2 %. Único con evidencia alta de autismo y cociente intelectual bajo, de forma dependiente de la dosis.', vigilancia: ['Alfafetoproteína sérica materna', 'Vigilancia seriada del crecimiento fetal'] },
  primidona: { nombre: 'Primidona', por1000: 101.5, exposiciones: 'menos de 1000', grupo: 'alto', patron: 'Se metaboliza a fenobarbital, de modo que hereda su perfil. Es la prevalencia más alta de la tabla, con menos exposiciones estudiadas.', vigilancia: ['Ecocardiograma fetal'] },
  clobazam: { nombre: 'Clobazam', por1000: 31.3, exposiciones: 'menos de 1000', grupo: 'intermedio', patron: 'Datos limitados.', vigilancia: [] },
  gabapentina: { nombre: 'Gabapentina', por1000: 30.9, exposiciones: 'menos de 1000', grupo: 'intermedio', patron: 'Datos limitados.', vigilancia: [] },
  clonazepam: { nombre: 'Clonazepam', por1000: 30.2, exposiciones: 'menos de 1000', grupo: 'intermedio', patron: 'Datos limitados.', vigilancia: [] }
};

const OPCIONES_FARMACO = Object.keys(FARMACOS).map(k => ({ value: k, label: FARMACOS[k].nombre }));

/* ---------- 1. Riesgo de malformación por fármaco ---------- */

export function riesgoMalformacionFAE(v) {
  const f = FARMACOS[v.farmaco];
  if (!f) return null;

  const pct = f.por1000 / 10;
  const veces = pct / 2.65;
  const color = f.grupo === 'bajo' ? C_VERDE : f.grupo === 'intermedio' ? C_AMBAR : C_ROJO;
  const etiqueta = f.grupo === 'bajo' ? 'riesgo bajo' : f.grupo === 'intermedio' ? 'riesgo intermedio' : 'riesgo alto';

  const detalle = [
    `Prevalencia de malformación mayor en monoterapia: <strong>${dec(pct)} %</strong> (${dec(f.por1000)} por 1000), frente al 2,4 a 2,9 % de la población general. Es alrededor de <strong>${dec(veces)} veces</strong> esa referencia.`,
    `Exposiciones estudiadas: ${f.exposiciones}. ${f.exposiciones === 'más de 1000' ? 'La estimación es confiable.' : 'Con menos de 1000 exposiciones la estimación es imprecisa, y la ausencia de señal no es evidencia de seguridad.'}`,
    f.patron
  ];

  if (v.terapia === 'poli') {
    detalle.push('<strong>Politerapia</strong>: el riesgo no es el de la tabla. Cada fármaco agregado suma su propio riesgo y la guía recomienda simplificar a monoterapia <em>antes</em> de concebir, no durante el embarazo.');
  }

  if (num(v.dosis) && v.dosis > 0 && (v.farmaco === 'valproico' || v.farmaco === 'topiramato')) {
    detalle.push(`El riesgo de este fármaco es <strong>dependiente de la dosis</strong>. Con ${dec(v.dosis, 0)} mg al día, la acción no es tranquilizarse con el número sino buscar la dosis eficaz más baja, o cambiar de fármaco si hay tiempo antes de concebir.`);
  }

  const vig = ['Ultrasonido anatómico detallado entre las semanas 18 y 22, que la guía recomienda a toda expuesta a cualquier antiepiléptico', ...f.vigilancia];
  detalle.push('Vigilancia que corresponde: ' + vig.join('; ') + '.');
  detalle.push('Ácido fólico de al menos 0,4 mg al día desde antes de concebir, por el neurodesarrollo. No se ha demostrado que prevenga malformaciones en esta población.');

  if (f.grupo === 'alto') {
    detalle.push('<strong>Si la paciente ya está embarazada y este fármaco controla sus crisis tónico-clónicas, no se retira ni se sustituye</strong>: la exposición ya ocurrió y retirarlo duplicó las crisis en el registro europeo.');
  }

  return R(v.farmaco, `${f.nombre}: ${etiqueta}`, color, detalle, { pct });
}

/* ---------- 2. Caída esperada del nivel sérico ---------- */

const CAIDA = {
  lamotrigina: { nombre: 'Lamotrigina', caida: 56.1, frecuencia: 'mensual' },
  lacosamida: { nombre: 'Lacosamida', caida: 39.9, frecuencia: 'por trimestre' },
  levetiracetam: { nombre: 'Levetiracetam', caida: 36.8, frecuencia: 'mensual' },
  oxcarbazepina: { nombre: 'Oxcarbazepina', caida: 32.6, frecuencia: 'por trimestre' },
  zonisamida: { nombre: 'Zonisamida', caida: 29.8, frecuencia: 'por trimestre' },
  carbamazepina: { nombre: 'Carbamazepina', caida: 17.3, frecuencia: 'por trimestre' },
  topiramato: { nombre: 'Topiramato', caida: 0, frecuencia: 'por trimestre' }
};

export function nivelFAEEmbarazo(v) {
  const f = CAIDA[v.farmaco];
  if (!f || !num(v.basal) || v.basal <= 0 || !num(v.actual) || v.actual <= 0) return null;

  const pctBasal = (v.actual / v.basal) * 100;
  const caidaReal = 100 - pctBasal;
  const esperada = f.caida;
  const bajoUmbral = pctBasal < 65;

  const detalle = [
    `Nivel actual: <strong>${dec(pctBasal, 0)} %</strong> del nivel preconcepcional (${dec(v.actual, 2)} frente a ${dec(v.basal, 2)}). La caída es de ${dec(caidaReal, 0)} %.`,
    esperada > 0
      ? `Caída descrita para este fármaco en el embarazo: alrededor del <strong>${dec(esperada)} %</strong> respecto al posparto.`
      : 'Este fármaco <strong>no mostró</strong> cambio significativo de concentración durante el embarazo, de modo que una caída marcada obliga a buscar otra explicación.'
  ];

  let titulo, color;
  if (bajoUmbral) {
    titulo = 'Por debajo del 65 % del basal: subir la dosis';
    color = C_ROJO;
    detalle.push('Por debajo del <strong>65 % del nivel preconcepcional</strong> aumenta la frecuencia de crisis. La guía recomienda ajustar la dosis.');
    detalle.push('El ajuste es <strong>subir la dosis del fármaco que ya toma</strong> hasta recuperar el nivel basal, no agregar un segundo fármaco.');
  } else if (pctBasal < 85) {
    titulo = 'Caída moderada: vigilancia estrecha';
    color = C_AMBAR;
    detalle.push('Todavía por arriba del 65 % del basal, pero con tendencia a la baja: repetir el nivel antes de lo programado y subir la dosis si sigue cayendo o si aparece una crisis.');
  } else if (pctBasal <= 115) {
    titulo = 'Nivel sostenido cerca del basal';
    color = C_VERDE;
    detalle.push('El nivel se mantiene cerca del valor con el que la paciente estaba libre de crisis. No hace falta cambiar la dosis.');
  } else {
    titulo = 'Nivel por arriba del basal: revisar si sobra dosis';
    color = C_AZUL;
    detalle.push('Por arriba del nivel preconcepcional. En el puerperio es lo esperado si no se bajó la dosis, y es cuando aparecen mareo, diplopía, ataxia y somnolencia: el descenso se hace escalonado en las primeras 2 a 3 semanas.');
  }

  if (esperada > 0 && caidaReal > esperada + 20) {
    detalle.push('La caída <strong>supera lo esperado</strong> para este fármaco: antes de subir la dosis hay que preguntar por apego, vómito, y medicamentos o anticonceptivos nuevos que interactúen.');
  }

  detalle.push(`Frecuencia de medición recomendada: <strong>${f.frecuencia}</strong>. Con fenitoína, valproico y carbamazepina se pide además la fracción libre, porque la albúmina baja en el embarazo.`);
  detalle.push('Al nacimiento, medir de nuevo y repetir cada 4 a 5 días durante 2 a 3 semanas mientras se baja la dosis.');

  return R(v.farmaco, titulo, color, detalle, { pctBasal });
}

/* ---------- 3. Riesgo de empeoramiento de crisis ---------- */

export function riesgoCrisisEmbarazo(v) {
  if (!v.tipo || !v.libre) return null;

  const factores = [];
  if (v.tipo === 'focal') factores.push({ t: 'epilepsia focal, que empeoró en el 21,1 % frente al 5,3 % de las generalizadas (razón de momios 4,70)', peso: 2 });
  if (v.tipo === 'focal' && v.lobulo === 'frontal') factores.push({ t: 'origen frontal, el de mayor asociación dentro de las focales (razón de momios 8,00)', peso: 2 });
  if (v.politerapia) factores.push({ t: 'politerapia (razón de momios 8,36)', peso: 2 });
  if (v.libre === 'no') factores.push({ t: 'crisis en los 9 meses previos a la concepción (razón de momios 6,42)', peso: 2 });
  if (v.sueno) factores.push({ t: 'sueño fragmentado, que es el desencadenante modificable más frecuente', peso: 1 });
  if (v.vomito) factores.push({ t: 'vómito que impide tomar el fármaco, que baja el nivel sin que la dosis prescrita haya cambiado', peso: 1 });

  const puntos = factores.reduce((s, f) => s + f.peso, 0);

  let titulo, color, conducta;
  if (puntos === 0) {
    titulo = 'Riesgo bajo de empeoramiento';
    color = C_VERDE;
    conducta = [
      'Nivel sérico <strong>por trimestre</strong>, comparado siempre con el nivel preconcepcional.',
      'Consulta de neurología en cada trimestre y acceso abierto ante la primera crisis nueva.',
      'Lo más probable es que siga libre de crisis: estar controlada 9 meses antes de concebir es el mejor predictor que existe.'
    ];
  } else if (puntos <= 2) {
    titulo = 'Riesgo intermedio de empeoramiento';
    color = C_AMBAR;
    conducta = [
      'Nivel sérico <strong>mensual</strong> si el fármaco es lamotrigina o levetiracetam, y por trimestre en los demás.',
      'Corregir primero lo barato: sueño, apego, vómito y medicamentos nuevos.',
      'Plan escrito de qué hacer ante una crisis, entregado a la paciente y a su acompañante.'
    ];
  } else {
    titulo = 'Riesgo alto de empeoramiento';
    color = C_ROJO;
    conducta = [
      'Nivel sérico <strong>mensual</strong> durante todo el embarazo, con ajuste de dosis en cada medición que caiga.',
      'Plan de rescate escrito, con benzodiacepina de uso domiciliario si el equipo lo considera, y criterios claros para acudir a urgencias.',
      'Valoración conjunta de neurología y medicina materno-fetal, y vigilancia reforzada en el primer trimestre y en la primera semana del puerperio, que es donde se concentran los empeoramientos.'
    ];
  }

  const detalle = [
    factores.length
      ? 'Factores presentes: ' + factores.map(f => f.t).join('; ') + '.'
      : 'Ningún factor de riesgo presente entre los descritos: no es epilepsia focal, no hay politerapia y estuvo libre de crisis antes de concebir.',
    ...conducta,
    'Nada de esto justifica cambiar el fármaco durante el embarazo: lo que se ajusta es la dosis.'
  ];

  return R('riesgo', titulo, color, detalle, { puntos });
}

/* ---------- 4. Lista preconcepcional ---------- */

export function planPreconcepcional(v) {
  if (!v.farmaco) return null;

  const f = FARMACOS[v.farmaco];
  const pendientes = [];
  const hechos = [];

  if (f && f.grupo === 'alto') pendientes.push(`<strong>Cambiar el fármaco</strong>: ${f.nombre} tiene una prevalencia de malformación mayor de ${dec(f.por1000 / 10)} %. Plantear el cambio a lamotrigina, levetiracetam u oxcarbazepina ahora, con traslape y confirmando el control varios meses antes de concebir.`);
  else if (f && f.grupo === 'intermedio') pendientes.push(`<strong>Revisar el fármaco</strong>: ${f.nombre} está en el escalón intermedio (${dec(f.por1000 / 10)} %). Si la epilepsia responde a uno de los tres de menor riesgo, conviene cambiarlo antes de concebir.`);
  else if (f) hechos.push(`Fármaco de riesgo bajo (${f.nombre}, ${dec(f.por1000 / 10)} %), que es el destino al que se cambia a las demás pacientes.`);

  if (v.politerapia) pendientes.push('<strong>Simplificar a monoterapia</strong>, que en el estudio de cohorte fue el factor de mayor asociación con empeoramiento de crisis (razón de momios 8,36) además de sumar riesgo teratogénico.');
  else hechos.push('Ya está en monoterapia.');

  if (!v.folato) pendientes.push('<strong>Iniciar ácido fólico</strong>, al menos 0,4 mg al día desde hoy. Iniciado después de la concepción ya no alcanza la ventana del tubo neural, y el beneficio demostrado es sobre el neurodesarrollo.');
  else hechos.push('Ácido fólico ya iniciado.');

  if (!v.nivelBasal) pendientes.push('<strong>Registrar el nivel sérico basal</strong> con la paciente libre de crisis: es la meta de todos los ajustes del embarazo, y sin él los niveles del embarazo no se pueden interpretar.');
  else hechos.push('Nivel sérico basal registrado.');

  if (num(v.meses) && v.meses >= 9) hechos.push(`Libre de crisis desde hace ${dec(v.meses, 0)} meses: nueve meses o más antes de concebir es el mejor predictor de un embarazo sin crisis.`);
  else if (num(v.meses)) pendientes.push(`<strong>Buscar el control antes de concebir</strong>: lleva ${dec(v.meses, 0)} meses libre de crisis y el objetivo son 9. No estar libre de crisis al concebir tuvo razón de momios de 6,42 para empeorar.`);

  if (v.anticoncepcion === 'ninguna') pendientes.push('<strong>Resolver la anticoncepción mientras tanto</strong>: más del 65 % de los embarazos en esta población no son planeados, y todo lo anterior necesita tiempo.');
  else if (v.anticoncepcion === 'hormonal' && f && ['carbamazepina', 'fenitoina', 'fenobarbital', 'primidona', 'topiramato', 'oxcarbazepina'].includes(v.farmaco)) {
    pendientes.push('<strong>Cambiar el método</strong>: este fármaco es inductor enzimático y baja la eficacia del anticonceptivo hormonal combinado, de la pastilla de progestina sola y del implante. El dispositivo intrauterino y el inyectable de depósito no se afectan.');
  } else if (v.anticoncepcion === 'hormonal' && v.farmaco === 'lamotrigina') {
    pendientes.push('<strong>Medir el nivel de lamotrigina</strong>: el etinilestradiol baja su concentración, y al suspender el anticonceptivo rebota. La dosis casi siempre hay que moverla en los dos sentidos.');
  } else if (v.anticoncepcion) hechos.push('Método anticonceptivo compatible con el fármaco.');

  const color = pendientes.length === 0 ? C_VERDE : pendientes.length <= 2 ? C_AMBAR : C_ROJO;
  const titulo = pendientes.length === 0 ? 'Lista completa: lista para buscar embarazo' : `${pendientes.length} ${pendientes.length === 1 ? 'punto pendiente' : 'puntos pendientes'} antes de concebir`;

  const detalle = [...pendientes];
  if (hechos.length) detalle.push('Ya resuelto: ' + hechos.join(' ').toLowerCase());
  detalle.push('Toda expuesta recibirá ultrasonido anatómico detallado entre las semanas 18 y 22, y el niño, tamizaje del neurodesarrollo.');

  return R('plan', titulo, color, detalle, { pendientes: pendientes.length });
}

/* ---------- 5. Anticoncepción con antiepilépticos ---------- */

const INDUCTORES = ['fenitoina', 'carbamazepina', 'fenobarbital', 'primidona', 'topiramato', 'oxcarbazepina'];

export function anticoncepcionFAE(v) {
  if (!v.farmaco || !v.metodo) return null;

  const inductor = INDUCTORES.includes(v.farmaco);
  const esLamotrigina = v.farmaco === 'lamotrigina';
  const nombre = FARMACOS[v.farmaco] ? FARMACOS[v.farmaco].nombre : 'El fármaco';

  const metodos = {
    combinado: 'Anticonceptivo hormonal combinado (pastilla, parche o anillo)',
    pop: 'Pastilla de progestina sola',
    implante: 'Implante de etonogestrel',
    inyectable: 'Inyectable de depósito',
    diuLng: 'DIU de levonorgestrel',
    diuCu: 'DIU de cobre',
    emergencia: 'Anticoncepción de emergencia'
  };

  let categoria, color, texto;

  if (v.metodo === 'diuCu' || v.metodo === 'diuLng') {
    categoria = 'Categoría 1: úsese sin restricción';
    color = C_VERDE;
    texto = ['El dispositivo intrauterino no depende del metabolismo hepático, de modo que ningún antiepiléptico le baja la eficacia. Es el <strong>método de elección</strong> en la mujer que toma un inductor.'];
    if (esLamotrigina) texto.push('Tampoco hay interacción en el otro sentido: no se han reportado cambios del nivel de lamotrigina con el dispositivo de levonorgestrel.');
  } else if (v.metodo === 'inyectable') {
    categoria = 'Categoría 1: úsese sin restricción';
    color = C_VERDE;
    texto = ['El inyectable de depósito mantiene su eficacia aun con fármacos inductores, por la dosis que maneja. Es la alternativa cuando el dispositivo intrauterino no es una opción.'];
  } else if (v.metodo === 'combinado') {
    if (inductor) {
      categoria = 'Categoría 3: los riesgos suelen superar a los beneficios';
      color = C_ROJO;
      texto = [
        `${nombre} es inductor enzimático y <strong>baja la eficacia</strong> del método combinado. Se recomienda otro método.`,
        'Si pese a todo se elige uno, debe contener al menos <strong>30 microgramos de etinilestradiol</strong>.',
        'La falla se presenta como un embarazo no planeado en una paciente con buen apego: no es falta de disciplina, es interacción.'
      ];
    } else if (esLamotrigina) {
      categoria = 'Categoría 3: los riesgos suelen superar a los beneficios';
      color = C_ROJO;
      texto = [
        'La interacción va <strong>en el otro sentido</strong>: el etinilestradiol induce la glucuronidación de la lamotrigina y baja su concentración, con riesgo de crisis al iniciarlo y de intoxicación en la semana de descanso.',
        'La restricción aplica solo a la <strong>monoterapia</strong> con lamotrigina. Si además toma valproico u otro no inductor, no hay interacción con el combinado.',
        'Si se decide usarlo, hay que medir el nivel de lamotrigina y subir la dosis, y bajarla al suspenderlo.'
      ];
    } else {
      categoria = 'Categoría 1: úsese sin restricción';
      color = C_VERDE;
      texto = [`${nombre} no es inductor relevante de los anticonceptivos hormonales y no sufre el efecto del estrógeno. El método combinado puede usarse como en cualquier otra mujer.`];
    }
  } else if (v.metodo === 'pop' || v.metodo === 'implante') {
    if (inductor) {
      categoria = 'Eficacia reducida: elegir otro método';
      color = C_NARANJA;
      texto = [
        `La interacción no es dañina, pero <strong>baja la eficacia</strong> de ${v.metodo === 'pop' ? 'la pastilla de progestina sola' : 'el implante de etonogestrel'}, y no está claro que subir la dosis hormonal lo resuelva.`,
        'La guía recomienda preferir otro método en quien usará el inductor de forma prolongada: dispositivo intrauterino o inyectable de depósito, que son categoría 1.'
      ];
    } else {
      categoria = 'Categoría 1: úsese sin restricción';
      color = C_VERDE;
      texto = [`${nombre} no reduce la eficacia de los métodos de progestina sola, y no se han reportado interacciones con la lamotrigina en este caso.`];
    }
  } else {
    if (inductor) {
      categoria = 'Eficacia reducida con progestina: preferir el DIU de cobre';
      color = C_NARANJA;
      texto = [
        'La anticoncepción de emergencia con progestina pierde eficacia con fármacos inductores.',
        'La opción más confiable en esa situación es la <strong>colocación del dispositivo de cobre</strong> dentro del plazo establecido.',
        'El acetato de ulipristal no se recomienda con inductores enzimáticos.'
      ];
    } else {
      categoria = 'Sin interacción relevante';
      color = C_VERDE;
      texto = [`${nombre} no reduce la eficacia de la anticoncepción de emergencia.`];
    }
  }

  const detalle = [
    `${metodos[v.metodo]} con ${nombre.toLowerCase()}.`,
    ...texto,
    inductor
      ? 'Los inductores que importan aquí son fenitoína, carbamazepina, barbitúricos, primidona, topiramato y oxcarbazepina.'
      : 'Levetiracetam, lamotrigina y valproico no son inductores relevantes de los anticonceptivos; la lamotrigina sí sufre el efecto del estrógeno.'
  ];

  return R(v.metodo, categoria, color, detalle, { categoria });
}

/* ---------- Descriptores ---------- */

export const calculators = [
  {
    key: 'riesgoMalformacionFAE', title: 'Riesgo de malformación por fármaco', accent: C_MORADO,
    subtitle: 'Consulta preconcepcional',
    incompleteMsg: 'Elige el fármaco.',
    fields: [
      sel('farmaco', 'mal-far', 'Antiepiléptico en monoterapia', OPCIONES_FARMACO),
      sel('terapia', 'mal-ter', 'Monoterapia o politerapia', [
        { value: 'mono', label: 'Monoterapia' },
        { value: 'poli', label: 'Politerapia' }
      ]),
      n('dosis', 'mal-dos', 'Dosis diaria (mg), opcional', 'ej. 1000')
    ],
    compute: v => riesgoMalformacionFAE(v),
    format: r => formatear(r, 'Guía AAN/AES/SMFM 2024: prevalencia de malformación mayor en monoterapia por 1000 nacimientos y prevalencias por tipo de defecto. La referencia de población general es de 2,4 a 2,9 %. El riesgo del valproico y del topiramato depende de la dosis.'),
    fragment: r => `${dec(r.pct)} %`
  },
  {
    key: 'nivelFAEEmbarazo', title: 'Caída del nivel sérico en el embarazo', accent: C_AZUL,
    subtitle: 'Ajuste de dosis',
    incompleteMsg: 'Elige el fármaco y escribe el nivel preconcepcional y el actual.',
    fields: [
      sel('farmaco', 'niv-far', 'Antiepiléptico', Object.keys(CAIDA).map(k => ({ value: k, label: CAIDA[k].nombre }))),
      n('basal', 'niv-bas', 'Nivel preconcepcional (mcg/mL)', 'ej. 8', 'a', '0.01'),
      n('actual', 'niv-act', 'Nivel actual (mcg/mL)', 'ej. 4.2', 'a', '0.01')
    ],
    compute: v => nivelFAEEmbarazo(v),
    format: r => formatear(r, 'MONEAD (JAMA Neurol 2022): caída de la concentración normalizada por dosis frente al posparto. El umbral del 65 % del nivel preconcepcional proviene de la guía AAN/AES/SMFM 2024. La meta es el nivel propio de la paciente cuando estaba libre de crisis, no un rango poblacional.'),
    fragment: r => `${dec(r.pctBasal, 0)} % del basal`
  },
  {
    key: 'riesgoCrisisEmbarazo', title: 'Riesgo de empeoramiento de crisis', accent: C_NARANJA,
    subtitle: 'A quién vigilar más de cerca',
    incompleteMsg: 'Elige el tipo de epilepsia y si estuvo libre de crisis antes de concebir.',
    fields: [
      sel('tipo', 'cri-tip', 'Tipo de epilepsia', [
        { value: 'focal', label: 'Focal' },
        { value: 'generalizada', label: 'Generalizada' },
        { value: 'desconocida', label: 'No clasificada' }
      ]),
      sel('lobulo', 'cri-lob', 'Lóbulo de origen, si es focal', [
        { value: 'frontal', label: 'Frontal' },
        { value: 'temporal', label: 'Temporal' },
        { value: 'otro', label: 'Otro o no determinado' }
      ]),
      sel('libre', 'cri-lib', 'Libre de crisis los 9 meses previos', [
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No' }
      ]),
      chk('politerapia', 'cri-pol', 'Politerapia'),
      chk('sueno', 'cri-sue', 'Sueño fragmentado'),
      chk('vomito', 'cri-vom', 'Vómito que impide tomar el fármaco')
    ],
    compute: v => riesgoCrisisEmbarazo(v),
    format: r => formatear(r, 'Voinescu 2022 (Neurology): razones de momios de empeoramiento por tipo de epilepsia, lóbulo, politerapia y control preconcepcional. En el conjunto de la cohorte MONEAD, la frecuencia de crisis no fue distinta entre embarazadas y no embarazadas: estos factores identifican a la minoría que sí empeora.'),
    fragment: r => r.titulo
  },
  {
    key: 'planPreconcepcional', title: 'Lista preconcepcional', accent: C_VERDE,
    subtitle: 'Lo que hay que cerrar antes de concebir',
    incompleteMsg: 'Elige el fármaco que toma.',
    fields: [
      sel('farmaco', 'pre-far', 'Antiepiléptico actual', OPCIONES_FARMACO),
      n('meses', 'pre-mes', 'Meses libre de crisis', 'ej. 12'),
      sel('anticoncepcion', 'pre-ant', 'Método anticonceptivo actual', [
        { value: 'ninguna', label: 'Ninguno' },
        { value: 'hormonal', label: 'Hormonal (pastilla, parche, anillo, implante)' },
        { value: 'diu', label: 'Dispositivo intrauterino' },
        { value: 'inyectable', label: 'Inyectable de depósito' },
        { value: 'barrera', label: 'Barrera o definitivo' }
      ]),
      chk('politerapia', 'pre-pol', 'Politerapia'),
      chk('folato', 'pre-fol', 'Ya toma ácido fólico'),
      chk('nivelBasal', 'pre-niv', 'Nivel sérico basal registrado')
    ],
    compute: v => planPreconcepcional(v),
    format: r => formatear(r, 'Guía AAN/AES/SMFM 2024: elección del fármaco, monoterapia a la dosis eficaz más baja, ácido fólico desde antes de concebir y balance explícito discutido con la paciente. Más del 65 % de los embarazos en esta población no son planeados, y por eso la anticoncepción forma parte de la lista.'),
    fragment: r => r.titulo
  },
  {
    key: 'anticoncepcionFAE', title: 'Anticoncepción con antiepilépticos', accent: C_AMBAR,
    subtitle: 'Elegibilidad e interacción',
    incompleteMsg: 'Elige el fármaco y el método.',
    fields: [
      sel('farmaco', 'ant-far', 'Antiepiléptico', OPCIONES_FARMACO),
      sel('metodo', 'ant-met', 'Método considerado', [
        { value: 'combinado', label: 'Combinado: pastilla, parche o anillo' },
        { value: 'pop', label: 'Pastilla de progestina sola' },
        { value: 'implante', label: 'Implante de etonogestrel' },
        { value: 'inyectable', label: 'Inyectable de depósito' },
        { value: 'diuLng', label: 'DIU de levonorgestrel' },
        { value: 'diuCu', label: 'DIU de cobre' },
        { value: 'emergencia', label: 'Anticoncepción de emergencia' }
      ])
    ],
    compute: v => anticoncepcionFAE(v),
    format: r => formatear(r, 'US Medical Eligibility Criteria for Contraceptive Use 2024 (CDC): categorías para la terapia anticonvulsiva. Categoría 1 es úsese sin restricción y categoría 3 es que los riesgos suelen superar a los beneficios. La restricción de la lamotrigina aplica solo a la monoterapia.'),
    fragment: r => r.categoria
  }
];
