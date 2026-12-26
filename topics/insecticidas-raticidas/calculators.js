// topics/insecticidas-raticidas/calculators.js - atropinización, oximas, escala de Peradeniya e insulina en fosfuro.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [3] Eddleston 2004: dosis inicial, doblar cada 3 a 5 min, metas, infusión del 10 al 20 % y manejo de la toxicidad por atropina.
//   [1] y [2] Eddleston 2016 y 2008: dosis de pralidoxima y obidoxima, envejecimiento por grupo alquilo, carbamatos sin oxima.
//   [7] Malaviya 2023: la escala de Peradeniya con sus seis parámetros y sus tres grados.
//   [10] Juárez-Martínez 2023 y [11] Shukla 2024: insulina a dosis altas con euglucemia en fosfuro.
// La escala POP sí está publicada; las otras tres solo ordenan lo que las fuentes escriben en prosa.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#2e5c7a';

const lista = xs => xs.map(x => '&bull; ' + x.charAt(0).toUpperCase() + x.slice(1)).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const dec = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');

const METAS = 'Metas: pulmones limpios, frecuencia mayor de 80 por minuto, sistólica mayor de 80 mmHg, axilas secas y pupilas que ya no son puntiformes.';

/* ---------- Atropinización y mantenimiento ---------- */

export function atropinaCarga(v) {
  if (!v.estado) return null;
  const base = v.estado === 'inconsciente' ? 3 : v.estado === 'consciente' ? 1.8 : 0.6;
  const inicial = num(v.inicial) && v.inicial > 0 ? v.inicial : base;
  const ritmo = num(v.ritmo) && v.ritmo > 0 ? v.ritmo : null;

  if (v.toxicidad) return R('toxicidad', 'Toxicidad por atropina: suspender la infusión', C_ROJO, [
    'Confusión o fiebre con ausencia de ruidos intestinales: sobra atropina.',
    'Suspender la infusión y revalorar a los 30 minutos.',
    ritmo ? `Al ceder, reiniciar entre ${dec(ritmo * 0.7, 2)} y ${dec(ritmo * 0.8, 2)} mg/h, es decir el 70 a 80 % de ${dec(ritmo, 2)} mg/h.` : 'Al ceder, reiniciar al 70 a 80 % del ritmo previo. Escribe el ritmo actual para verlo en miligramos.',
    'Enfriamiento activo si hay fiebre y diazepam 10 mg intravenosos lentos si está agitado.',
    'La taquicardia sola no es criterio de toxicidad: también la causan hipoxia, agitación, abstinencia, neumonía, hipovolemia y la oxima pasada rápido.'
  ]);

  if (v.estado === 'dudoso' && !num(v.dobles)) return R('reto', 'Cuadro no claro: dosis de prueba', C_AMBAR, [
    `Atropina ${dec(inicial, 2)} mg intravenosos.`,
    'Si la frecuencia sube más de 20 a 25 latidos por minuto y la piel se enrojece, no hay intoxicación colinérgica significativa y no hace falta más atropina.',
    'Si hay miosis y sudor, se trata como colinérgico y se carga en serio.'
  ]);

  const dobles = num(v.dobles) ? Math.min(Math.round(v.dobles), 8) : 0;
  const serie = [];
  for (let k = 0; k <= dobles; k++) serie.push(dec(inicial * 2 ** k, 2) + ' mg');
  const total = inicial * (2 ** (dobles + 1) - 1);

  if (!v.atropinizado) return R('cargando', 'Seguir cargando: doblar la dosis', C_NARANJA, [
    `Dosis dadas: ${serie.join(' &rarr; ')}. Total acumulado ${dec(total, 2)} mg.`,
    `Siguiente dosis si a los 3 a 5 minutos no hay mejoría pareja: <strong>${dec(inicial * 2 ** (dobles + 1), 2)} mg</strong>.`,
    'En cuanto empiece a mejorar, dejar de doblar y usar dosis iguales o menores.',
    METAS,
    'Anotar los cinco parámetros en una hoja cada 3 a 5 minutos. Mandan la entrada de aire, la frecuencia y la presión.'
  ]);

  const carga = num(v.total) && v.total > 0 ? v.total : total;
  const bajo = carga * 0.1, alto = carga * 0.2;
  const detalle = [
    num(v.total) && v.total > 0
      ? `Carga total registrada: ${dec(carga, 2)} mg.`
      : `Carga total: ${dec(carga, 2)} mg (${serie.join(' + ')}).`,
    `Infusión: del 10 al 20 % de la carga por hora, es decir entre <strong>${dec(bajo, 2)} y ${dec(alto, 2)} mg/h</strong>.`,
    carga > 30 ? 'La carga pasó de 30 mg: suele bastar una proporción menor del rango.' : 'Rara vez hace falta más de 3 a 5 mg por hora; por encima de eso, revisar seguido.',
    'Revisar los cinco parámetros cada 15 minutos hasta estabilizar, luego cada hora 6 horas y después cada 2 a 3 horas.'
  ];
  if (v.recaida) detalle.push('Reaparecieron los signos: nuevo bolo hasta volver a atropinizar y subir el ritmo de la infusión.');
  if (v.recaida && ritmo) detalle.push(`Partiendo de ${dec(ritmo, 2)} mg/h, un aumento del 20 % deja la infusión en ${dec(ritmo * 1.2, 2)} mg/h.`);
  detalle.push('Vigilar confusión, fiebre y ruidos intestinales: son la señal de que sobra atropina.');
  return R('infusion', 'Atropinizado: pasar a infusión', C_VERDE, detalle);
}

/* ---------- Oximas ---------- */

export function oximaDosis(v) {
  if (!v.grupo) return null;
  if (v.grupo === 'carbamato') return R('carbamato', 'Carbamato: no se da oxima', C_AMBAR, [
    'La acetilcolinesterasa se reactiva sola, así que las oximas no se recomiendan.',
    'El tratamiento es atropina titulada, líquidos y soporte ventilatorio.',
    'La letalidad depende sobre todo de la formulación: el líquido concentrado es el que mata.'
  ]);
  const peso = num(v.peso) && v.peso > 0 ? v.peso : null;
  const horas = num(v.horas) ? v.horas : null;
  const detalle = [];
  if (v.oxima === 'obidoxima') {
    detalle.push('Obidoxima: carga de <strong>250 mg</strong> en 30 minutos, luego <strong>750 mg cada 24 horas</strong> en infusión.');
  } else {
    detalle.push(peso
      ? `Pralidoxima: carga de 30 mg/kg = <strong>${dec(peso * 30, 0)} mg</strong> en 10 a 20 minutos (en el adulto se usa también 2 g).`
      : 'Pralidoxima: carga de 30 mg/kg en 10 a 20 minutos, o 2 g en el adulto. Escribe el peso para verlo en miligramos.');
    detalle.push(peso
      ? `Después, infusión de 8 a 10 mg/kg por hora = <strong>${dec(peso * 8, 0)} a ${dec(peso * 10, 0)} mg/h</strong>.`
      : 'Después, infusión de 8 a 10 mg/kg por hora.');
    detalle.push('La sal cloruro rinde 1,5 veces más principio activo por gramo que la yoduro, y la yoduro en dosis altas y prolongadas da toxicidad tiroidea.');
  }
  detalle.push('Nunca en bolo rápido: provoca vómito, taquicardia e hipertensión diastólica.');
  detalle.push('Se mantiene hasta 12 a 24 horas después de la última atropina y con el paciente extubado.');

  let titulo = 'Oxima: dosis y expectativa', color = C_AZUL;
  if (v.quimica === 'salquilo') {
    titulo = 'Compuesto S-alquilo: la oxima no sirve'; color = C_ROJO;
    detalle.unshift('El envejecimiento ocurre en menos de una hora: pasado ese tiempo la enzima no se puede reactivar.');
  } else if (v.quimica === 'dimetil') {
    color = C_AMBAR;
    detalle.unshift(horas !== null && horas >= 12
      ? `Compuesto dimetil a las ${dec(horas, 0)} horas: cerca del 94 % de la enzima ya envejeció y la oxima aporta poco.`
      : 'Compuesto dimetil: el envejecimiento tiene vida media cercana a 3 horas, así que la oxima solo sirve si se da pronto.');
  } else if (v.quimica === 'dietil') {
    detalle.unshift('Compuesto dietil: el envejecimiento tarda unas 33 horas, de modo que la oxima puede servir varios días.');
  } else {
    detalle.unshift('Compuesto desconocido: se da igual, porque la recomendación de la Organización Mundial de la Salud cubre a todo paciente sintomático que necesita atropina.');
  }
  if (v.liposoluble) detalle.push('Compuesto liposoluble: puede seguir siendo útil varios días, porque el envejecimiento solo empieza tras la inhibición. Esperar recaídas.');
  detalle.push('El beneficio clínico sigue siendo incierto: una revisión Cochrane con dos ensayos no halló evidencia clara de beneficio ni de daño.');
  return R(v.quimica || 'oxima', titulo, color, detalle);
}

/* ---------- Escala de Peradeniya ---------- */

const POP = {
  pupila: [['2 mm o más', 0], ['Menor de 2 mm', 1], ['Puntiforme', 2]],
  fr: [['Menor de 20 por minuto', 0], ['20 o más', 1], ['20 o más con cianosis central', 2]],
  fc: [['Mayor de 60 por minuto', 0], ['De 41 a 60', 1], ['Menor de 40', 2]],
  fasci: [['No hay', 0], ['Generalizadas o continuas', 1], ['Generalizadas y continuas', 2]],
  conciencia: [['Consciente y orientado', 0], ['Responde mal a la orden verbal', 1], ['No responde a la orden verbal', 2]],
  crisis: [['Ausentes', 0], ['Presentes', 1]]
};

export function popEscala(v) {
  const claves = Object.keys(POP);
  const dadas = claves.filter(k => v[k] !== '' && v[k] !== undefined && v[k] !== null);
  if (dadas.length < claves.length) return null;
  const puntos = claves.map(k => Number(v[k]));
  if (puntos.some(p => !Number.isFinite(p))) return null;
  const score = puntos.reduce((a, b) => a + b, 0);
  const etiquetas = claves.map((k, i) => POP[k][puntos[i]] ? `${POP[k][puntos[i]][0]}: ${puntos[i]}` : null).filter(Boolean);
  const base = [`Puntaje: <strong>${score} de 11</strong>.`, etiquetas.join(' &middot; ')];
  if (score >= 8) return R('grave', `Grave (${score} de 11)`, C_ROJO, [...base,
    'Terapia intensiva y ventilación: la insuficiencia respiratoria es la causa principal de muerte.',
    'Atropinizar sin esperar nada más y asegurar la vía aérea.']);
  if (score >= 4) return R('moderada', `Moderada (${score} de 11)`, C_NARANJA, [...base,
    'En el estudio de 60 pacientes, el 100 % de los moderados necesitó ventilación y la mortalidad fue de 31 %.',
    'Cama monitorizada desde el ingreso.']);
  return R('leve', `Leve (${score} de 11)`, C_AMBAR, [...base,
    'Un puntaje bajo no tranquiliza: en ese mismo estudio, 61,7 % de los leves necesitó ventilación y murió 15 %.',
    'Vigilancia estrecha igual: volumen corriente, fuerza de cuello y los cinco parámetros de la atropinización.']);
}

/* ---------- Insulina a dosis altas en fosfuro ---------- */

export function fosfuroInsulina(v) {
  const peso = num(v.peso) && v.peso > 0 ? v.peso : null;
  if (!peso) return null;
  const detalle = [
    `Bolo inicial: 1 UI/kg = <strong>${dec(peso, 0)} UI</strong> de insulina rápida.`,
    `Infusión: de 0,2 a 1 UI/kg por hora = <strong>${dec(peso * 0.2, 1)} a ${dec(peso, 0)} UI/h</strong>, con aumentos de 0,5 a 1 UI/kg por hora cada 15 minutos según la respuesta hemodinámica.`,
    `Glucosa: 0,5 g/kg por hora = <strong>${dec(peso * 0.5, 1)} g/h</strong>, en solución glucosada al 50 % y por una vía distinta.`,
    'Si la glucemia es menor de 200 mg/dL, dar antes 1 mL/kg de glucosa al 50 %.',
    'Metas: glucemia de 100 a 250 mg/dL y potasio de 2,8 a 4,5 mmol/L. Glucemia cada 15 a 30 minutos al inicio.',
    'Para reducir y suspender: estabilidad hemodinámica, presión media mayor de 60 a 65 mmHg, sistólica mayor de 90 mmHg, ritmo sinusal, diuresis de 1 a 2 mL/kg por hora y lactato menor de 2 mmol/L.',
    'La glucosa se retira de forma escalonada 24 a 48 horas después de suspender la insulina.'
  ];
  if (v.hipotension) detalle.push('Hipotensión que no cede: noradrenalina o adrenalina antes que dopamina o dobutamina, que son más arritmogénicas. Valorar membrana extracorpórea.');
  if (v.metahemo) detalle.push('Cianosis que no mejora con oxígeno: azul de metileno al 1 %, 2 mg/kg en 5 minutos, es decir ' + dec(peso * 2, 0) + ' mg.');
  if (v.acidosis) detalle.push('Bicarbonato solo con pH menor de 7,0: la acidosis es sobre todo por hipoperfusión.');
  detalle.push('No hay antídoto. La evidencia de la insulina son 4 estudios, con descenso de mortalidad de 22,7 a 31,5 puntos, pero sin ensayos de buena calidad.');
  return R('hiet', 'Insulina a dosis altas con euglucemia', C_ROJO, detalle);
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });
const selPop = (name, id, label) => sel(name, id, label, POP[name].map(([t], i) => ({ value: String(i), label: `${t} (${i})` })));

export const calculators = [
  {
    key: 'atropinaCarga', title: 'Atropina: carga doblando la dosis e infusión', accent: C_NARANJA,
    subtitle: 'Organofosforado o carbamato',
    incompleteMsg: 'Elige el estado del paciente.',
    fields: [
      sel('estado', 'atc-est', 'Estado al llegar', [
        { value: 'inconsciente', label: 'Inconsciente con signos colinérgicos (3 mg)' },
        { value: 'consciente', label: 'Consciente con signos colinérgicos (1,8 mg)' },
        { value: 'dudoso', label: 'Cuadro no claro (0,6 a 1 mg de prueba)' }
      ]),
      n('inicial', 'atc-ini', 'Dosis inicial usada (mg), si fue otra', 'ej. 2', null, '0.1'),
      n('dobles', 'atc-dob', 'Veces que se ha doblado la dosis', 'ej. 3'),
      n('total', 'atc-tot', 'Atropina total ya administrada (mg), si se llevó la cuenta', 'ej. 13.4', null, '0.1'),
      { type: 'note', text: 'Lo que cambia la conducta' },
      chk('atropinizado', 'atc-atr', 'Ya está atropinizado: pulmones limpios, frecuencia mayor de 80 y sistólica mayor de 80'),
      chk('recaida', 'atc-rec', 'Reaparecieron los signos colinérgicos con la infusión'),
      chk('toxicidad', 'atc-tox', 'Confusión o fiebre con ausencia de ruidos intestinales'),
      n('ritmo', 'atc-rit', 'Ritmo de infusión actual (mg/h)', 'ej. 2', null, '0.1')
    ],
    compute: v => atropinaCarga(v),
    format: r => formatear(r, 'Protocolo de Eddleston 2004, con la hoja de observación de los cinco parámetros. En adultos. La dosis se titula por respuesta, no por kilos.'),
    fragment: r => r.titulo
  },
  {
    key: 'oximaDosis', title: 'Oximas: ¿sirve y a qué dosis?', accent: C_AZUL,
    subtitle: 'Pralidoxima u obidoxima',
    incompleteMsg: 'Elige el grupo del plaguicida.',
    fields: [
      sel('grupo', 'oxd-gru', 'Grupo del plaguicida', [
        { value: 'organofosforado', label: 'Organofosforado' },
        { value: 'carbamato', label: 'Carbamato' },
        { value: 'desconocido', label: 'Anticolinesterásico sin identificar' }
      ]),
      sel('oxima', 'oxd-oxi', 'Oxima disponible', [{ value: 'pralidoxima', label: 'Pralidoxima' }, { value: 'obidoxima', label: 'Obidoxima' }]),
      n('peso', 'oxd-pes', 'Peso (kg)', 'ej. 70', 'p'),
      n('horas', 'oxd-hor', 'Horas desde la ingesta', 'ej. 4', 'p'),
      sel('quimica', 'oxd-qui', 'Grupo alquilo, si se sabe', [
        { value: 'dietil', label: 'Dietil: paratión, clorpirifos, quinalfos' },
        { value: 'dimetil', label: 'Dimetil: dimetoato, monocrotofos' },
        { value: 'salquilo', label: 'S-alquilo: profenofos' }
      ]),
      chk('liposoluble', 'oxd-lip', 'Compuesto liposoluble, como fentión')
    ],
    compute: v => oximaDosis(v),
    format: r => formatear(r, 'Dosis de la Organización Mundial de la Salud recogidas en Eddleston 2008 y 2016. Función renal normal. El beneficio clínico es incierto y no sustituye a la atropina.'),
    fragment: r => r.titulo
  },
  {
    key: 'popEscala', title: 'Escala de Peradeniya (POP)', accent: C_ROJO,
    subtitle: 'Gravedad al ingreso en el organofosforado',
    incompleteMsg: 'Completa los seis parámetros.',
    fields: [
      selPop('pupila', 'pop-pup', 'Tamaño pupilar'),
      selPop('fr', 'pop-fr', 'Frecuencia respiratoria'),
      selPop('fc', 'pop-fc', 'Frecuencia cardiaca'),
      selPop('fasci', 'pop-fas', 'Fasciculaciones'),
      selPop('conciencia', 'pop-con', 'Estado de conciencia'),
      selPop('crisis', 'pop-cri', 'Convulsiones')
    ],
    compute: v => popEscala(v),
    format: r => formatear(r, 'Escala de Senanayake, evaluada en 60 pacientes por Malaviya 2023. Se aplica al ingreso y orienta la necesidad de ventilación; no sustituye la vigilancia.'),
    fragment: r => r.titulo
  },
  {
    key: 'fosfuroInsulina', title: 'Fosfuro: insulina a dosis altas con euglucemia', accent: C_ROJO,
    subtitle: 'Fosfuro de zinc o de aluminio',
    incompleteMsg: 'Escribe el peso.',
    fields: [
      n('peso', 'fin-pes', 'Peso (kg)', 'ej. 70'),
      { type: 'note', text: 'Lo que se agrega' },
      chk('hipotension', 'fin-hip', 'Hipotensión que no cede a líquidos'),
      chk('metahemo', 'fin-met', 'Cianosis que no mejora con oxígeno'),
      chk('acidosis', 'fin-aci', 'Acidosis con pH menor de 7,0')
    ],
    compute: v => fosfuroInsulina(v),
    format: r => formatear(r, 'Esquema del Hospital Juárez de México (Juárez-Martínez 2023) y revisión sistemática de Shukla 2024. La evidencia son series y casos: no hay antídoto ni guía internacional.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
