// topics/salud-mujer-climaterio/calculators.js - etapa de la transición, elegibilidad anticonceptiva,
// ventana de la terapia hormonal, riesgo absoluto y arranque de un método.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] NAMS 2022: la ventana, las contraindicaciones y los eventos por 10 000 mujeres al año del WHI.
//   [2] STRAW+10: los criterios de cada etapa.
//   [3] US MEC 2024 (CDC): tabla K1, categorías por condición y método.
//   [4] US SPR 2024 (CDC): tabla B1, cuándo iniciar y cuántos días de respaldo.
// Ninguna de las cinco inventa un umbral: las cuatro primeras leen tablas y recomendaciones publicadas,
// y la quinta reproduce la tabla del CDC tal como está.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#2e5c7a';
const C_ROSA = '#b05070';

const lista = xs => xs.map(x => '&bull; ' + x.charAt(0).toUpperCase() + x.slice(1)).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const dec = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

/* ---------- 1. Etapa de la transición (STRAW+10) ---------- */

const PATRONES_STRAW = ['regular', 'varia7', 'amenorrea60', 'amenorrea12', 'posmeno2'];

export function etapaSTRAW(v) {
  if (!v.patron || !PATRONES_STRAW.includes(v.patron)) return null;
  const edad = num(v.edad) && v.edad > 0 ? v.edad : null;
  const fsh = num(v.fsh) && v.fsh > 0 ? v.fsh : null;

  if (v.hormonal) {
    return R('hormonal', 'Bajo hormonal: la etapa no se puede establecer', C_AZUL, [
      'Con anticonceptivo hormonal o terapia hormonal, el patrón de sangrado es el del fármaco y la FSH <strong>no es interpretable</strong>.',
      'Si lo que se necesita es decidir cuándo suspender la anticoncepción, se usa la edad como criterio práctico, no una determinación hormonal.',
      'La estadificación de STRAW+10 se construyó sobre el patrón menstrual espontáneo y los marcadores endocrinos, y por eso no se aplica en esta situación.'
    ], { etapa: 'No aplicable' });
  }

  let etapa, titulo, color, detalle;

  if (v.patron === 'regular') {
    etapa = 'Etapa −3';
    titulo = 'Etapa −3: reproductiva tardía';
    color = C_VERDE;
    detalle = [
      'Ciclos todavía regulares. La FSH de fase folicular temprana sube y se vuelve variable, con hormona antimülleriana y conteo folicular bajos.',
      'Conducta: ninguna intervención por la etapa. Anticoncepción si la desea, y cribado por edad.'
    ];
  } else if (v.patron === 'varia7') {
    etapa = 'Etapa −2';
    titulo = 'Etapa −2: transición menopáusica temprana';
    color = C_AMBAR;
    detalle = [
      'El criterio es una <strong>diferencia persistente de 7 días o más</strong> en la duración de ciclos consecutivos, y la persistencia se define como recurrencia dentro de los 10 ciclos siguientes.',
      'Puede haber bochornos, sangrado abundante y síntomas del ánimo. La fertilidad baja pero no desaparece: sigue haciendo falta anticoncepción.',
      'Conducta: tratar lo que molesta, no la etapa. Descartar causas uterinas si el sangrado es abundante.'
    ];
  } else if (v.patron === 'amenorrea60') {
    etapa = 'Etapa −1';
    titulo = 'Etapa −1: transición menopáusica tardía';
    color = C_NARANJA;
    detalle = [
      'El criterio es una <strong>amenorrea de 60 días o más</strong>, con ciclos saltados. Dura de 1 a 3 años en promedio.',
      'Es la etapa en la que con más probabilidad aparecen los síntomas vasomotores.',
      fsh === null
        ? 'Una FSH mayor de 25 UI/L en muestra aleatoria es característica de esta etapa, pero no hace falta pedirla si el patrón ya es claro y la mujer tiene más de 45 años.'
        : (fsh > 25
          ? `FSH de ${dec(fsh, 0)} UI/L: <strong>por encima de 25 UI/L</strong>, lo característico de la transición tardía.`
          : `FSH de ${dec(fsh, 0)} UI/L: por debajo de 25 UI/L. En esta etapa la FSH oscila, así que un valor bajo aislado no reclasifica a la paciente.`)
    ];
  } else if (v.patron === 'amenorrea12') {
    etapa = 'Etapa +1';
    titulo = 'Menopausia establecida (etapa +1)';
    color = C_ROSA;
    detalle = [
      'Doce meses consecutivos sin menstruación: la menopausia se reconoce <strong>hacia atrás</strong>, y la fecha de la última regla es la etapa 0.',
      'La posmenopausia temprana se divide en +1a, +1b y +1c porque la FSH sigue subiendo y el estradiol bajando hasta unos <strong>2 años</strong> después de la última regla, cuando ambos se estabilizan.',
      'Conducta: valorar síntomas vasomotores y genitourinarios, y revisar que el cribado por edad esté al día.'
    ];
  } else {
    etapa = 'Etapa +2';
    titulo = 'Posmenopausia tardía (etapa +2)';
    color = C_AZUL;
    detalle = [
      'Más de 2 años desde la última menstruación, con niveles hormonales ya estables.',
      'Lo que domina es el <strong>síndrome genitourinario</strong>, que a diferencia de los bochornos no mejora con el tiempo: progresa.',
      'Conducta: preguntar de forma dirigida por sequedad, dispareunia y síntomas urinarios, que no se cuentan solos.'
    ];
  }

  if (edad !== null && edad < 40 && (v.patron === 'amenorrea60' || v.patron === 'amenorrea12')) {
    detalle.push('<strong>Menos de 40 años con amenorrea: esto no se llama menopausia.</strong> Hay que descartar embarazo y estudiar insuficiencia ovárica primaria con FSH en rango menopáusico en dos determinaciones separadas, más tirotropina, cariotipo y premutación FMR1 según el caso.');
    titulo = 'Posible insuficiencia ovárica primaria';
    color = C_ROJO;
  } else if (edad !== null && edad < 45 && (v.patron === 'amenorrea60' || v.patron === 'amenorrea12')) {
    detalle.push('Entre los 40 y los 45 años conviene confirmar con FSH y descartar otras causas antes de etiquetar la menopausia como temprana: esa etiqueta cambia la conducta, porque la reposición hormonal se mantiene al menos hasta los 52 años.');
  } else if (edad !== null && edad >= 45) {
    detalle.push('Más de 45 años: el diagnóstico es clínico y <strong>no hace falta ninguna prueba hormonal</strong>.');
  }

  return R(v.patron, titulo, color, detalle, { etapa });
}

/* ---------- 2. Elegibilidad anticonceptiva (US MEC 2024) ---------- */

const METODOS = [
  { value: 'cu', label: 'DIU de cobre', i: 0 },
  { value: 'lng', label: 'DIU de levonorgestrel', i: 1 },
  { value: 'implante', label: 'Implante de etonogestrel', i: 2 },
  { value: 'dmpa', label: 'Inyectable de depósito', i: 3 },
  { value: 'pop', label: 'Pastilla de progestágeno solo', i: 4 },
  { value: 'ahc', label: 'Combinado: pastilla, parche o anillo', i: 5 }
];

// Cada fila: las seis categorías en el orden de METODOS. '-' significa que el método no aplica a esa situación.
const CONDICIONES = {
  fuma35menos: { label: 'Fuma, menor de 35 años', cat: [1, 1, 1, 1, 1, 2] },
  fuma35leve: { label: 'Fuma menos de 15 al día, 35 años o más', cat: [1, 1, 1, 1, 1, 3] },
  fuma35fuerte: { label: 'Fuma 15 o más al día, 35 años o más', cat: [1, 1, 1, 1, 1, 4] },
  obesidad: { label: 'Obesidad (IMC 30 o más)', cat: [1, 1, 1, 1, 1, 2] },
  multiplesFR: { label: 'Múltiples factores de riesgo cardiovascular', cat: [1, 2, 2, 3, 2, '3/4'] },
  htaControlada: { label: 'Hipertensión controlada', cat: [1, 1, 1, 2, 1, 3] },
  hta140: { label: 'Presión 140-159 / 90-99 mmHg', cat: [1, 1, 1, 2, 1, 3] },
  hta160: { label: 'Presión 160 o más / 100 o más mmHg', cat: [1, 2, 2, 3, 2, 4] },
  vascular: { label: 'Enfermedad vascular establecida', cat: [1, 2, 2, 3, 2, 4] },
  htaEmbarazo: { label: 'Hipertensión en un embarazo previo, hoy normal', cat: [1, 1, 1, 1, 1, 2] },
  tevAgudo: { label: 'Trombosis o embolia actual, con anticoagulación plena', cat: [2, 2, 2, 2, 2, 3] },
  tevPrevioAlto: { label: 'Trombosis previa sin anticoagulación, alto riesgo de recurrencia', cat: [1, 2, 2, 3, 2, 4] },
  tevPrevioBajo: { label: 'Trombosis previa sin anticoagulación, bajo riesgo de recurrencia', cat: [1, 2, 2, 2, 2, 3] },
  tevFamiliar: { label: 'Antecedente familiar de trombosis en primer grado', cat: [1, 1, 1, 1, 1, 2] },
  trombofilia: { label: 'Trombofilia, incluido el síndrome antifosfolípido', cat: [1, 2, 2, 3, 2, 4] },
  varices: { label: 'Várices', cat: [1, 1, 1, 1, 1, 1] },
  valvulopatia: { label: 'Valvulopatía complicada', cat: [1, 1, 1, 2, 1, 4] },
  migranaSin: { label: 'Migraña sin aura', cat: [1, 1, 1, 1, 1, 2] },
  migranaCon: { label: 'Migraña con aura', cat: [1, 1, 1, 1, 1, 4] },
  cefaleaNoMigrana: { label: 'Cefalea no migrañosa', cat: [1, 1, 1, 1, 1, 1] },
  epilepsia: { label: 'Epilepsia (sin considerar el fármaco)', cat: [1, 1, 1, 1, 1, 1] },
  inductores: { label: 'Fenitoína, carbamazepina, barbitúricos, primidona, topiramato u oxcarbazepina', cat: [1, 1, 2, 1, 3, 3] },
  rifampicina: { label: 'Rifampicina o rifabutina', cat: [1, 1, 2, 1, 3, 3] },
  emSinInmovilidad: { label: 'Esclerosis múltiple sin inmovilidad prolongada', cat: [1, 1, 1, 2, 1, 1] },
  emConInmovilidad: { label: 'Esclerosis múltiple con inmovilidad prolongada', cat: [1, 1, 1, 2, 1, 3] },
  cirugiaInmovil: { label: 'Cirugía mayor con inmovilización prolongada', cat: [1, 1, 1, 2, 1, 4] },
  mamaActual: { label: 'Cáncer de mama actual', cat: [1, 4, 4, 4, 4, 4] },
  mamaPasado: { label: 'Cáncer de mama pasado, 5 años sin actividad', cat: [1, 3, 3, 3, 3, 3] },
  masaMama: { label: 'Masa mamaria no estudiada', cat: [1, 2, 2, 2, 2, 2] },
  dmSinVascular: { label: 'Diabetes sin complicación vascular', cat: [1, 2, 2, 2, 2, 2] },
  dmComplicada: { label: 'Diabetes con nefropatía, retinopatía o neuropatía', cat: [1, 2, 2, 3, 2, '3/4'] },
  cirrosisComp: { label: 'Cirrosis compensada', cat: [1, 1, 1, 1, 1, 1] },
  cirrosisDesc: { label: 'Cirrosis descompensada', cat: [1, 2, 2, 3, 2, 4] },
  adenomaHep: { label: 'Adenoma hepatocelular', cat: [1, 2, 2, 3, 2, 4] },
  hepatocarcinoma: { label: 'Carcinoma hepatocelular', cat: [1, 3, 3, 3, 3, 4] },
  lactanciaMenos21: { label: 'Amamanta, menos de 21 días posparto', cat: ['-', '-', 2, 2, 2, 4] },
  lactancia21a30: { label: 'Amamanta, 21 a 30 días, sin factores de riesgo de trombosis', cat: ['-', '-', 2, 2, 2, 3] },
  lactanciaMas42: { label: 'Amamanta, más de 42 días posparto', cat: ['-', '-', 1, 1, 1, 2] },
  pospartoMenos21: { label: 'No amamanta, menos de 21 días posparto', cat: ['-', '-', 1, 2, 1, 4] },
  pospartoMas42: { label: 'No amamanta, más de 42 días posparto', cat: ['-', '-', 1, 1, 1, 1] },
  sepsisPosparto: { label: 'Sepsis puerperal', cat: [4, 4, '-', '-', '-', '-'] },
  edad40: { label: 'Edad de 40 años o más, sin otra condición', cat: [1, 1, 1, 1, 1, 2] }
};

const TEXTO_CAT = {
  1: 'Categoría 1: sin restricción para usar el método.',
  2: 'Categoría 2: las ventajas generalmente superan a los riesgos teóricos o probados.',
  3: 'Categoría 3: los riesgos generalmente superan a las ventajas. No se recomienda salvo que no haya otro método disponible o aceptable, con juicio clínico y seguimiento.',
  4: 'Categoría 4: riesgo inaceptable para la salud. No se usa.'
};

export function elegibilidadMEC(v) {
  const c = CONDICIONES[v.condicion];
  const m = METODOS.find(x => x.value === v.metodo);
  if (!c || !m) return null;

  const cat = c.cat[m.i];
  if (cat === '-') {
    return R('na', `${m.label}: no aplica en esta situación`, C_AZUL, [
      `El US MEC no clasifica <strong>${m.label.toLowerCase()}</strong> para "${c.label.toLowerCase()}" porque esa combinación no corresponde: las recomendaciones del posparto para dispositivos se dan por el momento de la colocación, y las de los métodos hormonales por el riesgo de trombosis.`,
      'Elige otro método o la situación que corresponda.'
    ], { categoria: 'No aplica' });
  }

  const valor = cat === '3/4' ? 3.5 : cat;
  const color = valor <= 1 ? C_VERDE : valor <= 2 ? C_AMBAR : valor < 4 ? C_NARANJA : C_ROJO;
  const detalle = [];

  if (cat === '3/4') {
    detalle.push('<strong>Categoría 3 o 4 según la gravedad y la duración de la enfermedad</strong>: cuanto mayor es el daño vascular, más se acerca a 4. En la práctica, esto significa buscar un método sin estrógeno.');
  } else {
    detalle.push(TEXTO_CAT[cat]);
  }

  detalle.push(`Condición: ${c.label}. Método: ${m.label}.`);

  if (valor >= 3) {
    const alternativas = METODOS.filter(x => {
      const k = c.cat[x.i];
      return k !== '-' && k !== '3/4' && k <= 2;
    }).map(x => x.label);
    detalle.push(alternativas.length
      ? `Alternativas de categoría 1 o 2 con esta misma condición: <strong>${alternativas.join(', ')}</strong>.`
      : 'Con esta condición ningún método de la tabla queda en categoría 1 o 2: la decisión se toma con el especialista, y se valoran métodos de barrera o la esterilización.');
  }

  if (valor >= 3 && m.value === 'ahc') {
    detalle.push('El estrógeno es el problema, no la anticoncepción: los métodos de progestágeno solo y los dispositivos intrauterinos suelen quedar en categoría 1 o 2.');
  }

  if (m.value === 'ahc' && cat !== 4) {
    detalle.push('Antes de iniciar un combinado hay que <strong>medir la presión arterial</strong>: es el único estudio que el CDC exige.');
  }

  return R(v.condicion + '-' + v.metodo, `${m.label}: categoría ${cat}`, color, detalle, { categoria: `Categoría ${cat}`, valor });
}

/* ---------- 3. ¿Terapia hormonal? La ventana ---------- */

export function ventanaTH(v) {
  if (!v.sintomas) return null;
  if (!num(v.edad) || v.edad <= 0) return null;
  if (!num(v.anios)) return null;

  const contras = [];
  if (v.sangrado) contras.push('sangrado vaginal no explicado, que se estudia antes de prescribir nada');
  if (v.hepatopatia) contras.push('hepatopatía');
  if (v.cancerHormonal) contras.push('cáncer sensible a estrógenos, incluido el de mama');
  if (v.eventoVascular) contras.push('cardiopatía isquémica, infarto, ictus o tromboembolismo previos');
  if (v.trombofilia) contras.push('riesgo tromboembólico personal o hereditario alto');

  const dentro = v.edad < 60 || v.anios < 10;
  const detalle = [];
  let titulo, color;

  if (contras.length) {
    titulo = 'Contraindicada: buscar alternativa';
    color = C_ROJO;
    detalle.push('Contraindicación para terapia hormonal oral y transdérmica: ' + contras.join('; ') + '.');
    detalle.push('Para síntomas vasomotores: alternativas no hormonales, como los antagonistas del receptor de neuroquinina o venlafaxina.');
    detalle.push('Para síntomas genitourinarios: humectantes y lubricantes, y se valora <strong>estrógeno vaginal en dosis baja</strong>, que es una decisión distinta de la sistémica y que en la superviviente de cáncer de mama se toma con el oncólogo.');
  } else if (v.sintomas === 'genitourinario') {
    titulo = 'Tratamiento local, no sistémico';
    color = C_AZUL;
    detalle.push('Con síntomas genitourinarios y sin indicación de terapia sistémica, lo recomendado es <strong>estrógeno vaginal en dosis baja</strong> u otras opciones locales, no la terapia hormonal sistémica.');
    detalle.push('En síntomas leves se empieza por humectantes de uso regular y lubricantes para el coito.');
  } else if (v.sintomas === 'ninguno') {
    titulo = 'Sin indicación: no se prescribe';
    color = C_AZUL;
    detalle.push('La terapia hormonal no se usa para prevenir enfermedad cardiovascular ni deterioro cognitivo, y sin síntomas ni indicación ósea no hay razón para iniciarla.');
    detalle.push('La excepción es la <strong>menopausia precoz o la insuficiencia ovárica primaria</strong>, donde se repone al menos hasta los 52 años aunque la mujer no tenga síntomas.');
  } else if (dentro) {
    titulo = 'Dentro de la ventana: candidata';
    color = C_VERDE;
    detalle.push(`Tiene ${dec(v.edad, 0)} años y ${dec(v.anios, 0)} ${v.anios === 1 ? 'año' : 'años'} desde la menopausia: ${v.edad < 60 ? 'menor de 60 años' : 'dentro de los 10 años'}, así que el balance es favorable para tratar síntomas vasomotores molestos y prevenir la pérdida ósea.`);
    detalle.push(v.utero
      ? '<strong>Tiene útero</strong>: el esquema lleva estrógeno <strong>más progestágeno</strong>, cuya única función aquí es proteger el endometrio.'
      : '<strong>Sin útero</strong>: estrógeno solo. En el WHI, el estrógeno solo tuvo mejor perfil que el combinado en este grupo de edad.');
    detalle.push('Empezar con la <strong>dosis eficaz más baja</strong>. La vía transdérmica evita el primer paso hepático y se prefiere cuando pesa el riesgo trombótico.');
    detalle.push('Reevaluar la indicación al menos una vez al año: la duración no tiene un tope fijo, pero tampoco se renueva sin pensarla.');
  } else {
    titulo = 'Fuera de la ventana';
    color = C_NARANJA;
    detalle.push(`Tiene ${dec(v.edad, 0)} años y ${dec(v.anios, 0)} años desde la menopausia: fuera de la ventana, el balance deja de ser favorable.`);
    detalle.push('Iniciarla después de los 65 años añadió <strong>23 casos de demencia por 10 000 mujeres al año</strong> en el brazo combinado del estudio de memoria del WHI.');
    detalle.push('Para los síntomas vasomotores quedan las alternativas no hormonales; para los genitourinarios, el tratamiento local, que no tiene ventana de edad.');
  }

  if (v.edad < 45 && v.sintomas !== 'ninguno' && !contras.length) {
    detalle.push('<strong>Menos de 45 años</strong>: si se trata de menopausia precoz o insuficiencia ovárica primaria, la lógica cambia por completo. Se repone al menos hasta los 52 años y pueden hacer falta dosis mayores; los resultados del WHI en mujeres mayores no se aplican.');
  }

  return R(v.sintomas + '-' + (dentro ? 'dentro' : 'fuera'), titulo, color, detalle, { veredicto: titulo });
}

/* ---------- 4. Riesgo absoluto de la terapia hormonal ---------- */

const WHI = {
  ept: {
    nombre: 'Estrógeno conjugado + medroxiprogesterona',
    riesgos: [['Trombosis venosa profunda', 10], ['Embolia pulmonar', 6], ['Cáncer de mama', 6], ['Enfermedad coronaria', 5], ['Ictus', 5]],
    beneficios: [['Fracturas', 25], ['Diabetes', 11], ['Muerte por cualquier causa', 10], ['Cáncer colorrectal', 1], ['Todos los cánceres', 1]]
  },
  et: {
    nombre: 'Estrógeno conjugado solo',
    riesgos: [['Trombosis venosa profunda', 5], ['Embolia pulmonar', 3]],
    beneficios: [['Diabetes', 26], ['Fracturas', 16], ['Enfermedad coronaria', 11], ['Muerte por cualquier causa', 11], ['Todos los cánceres', 8], ['Cáncer de mama', 5], ['Cáncer colorrectal', 3], ['Ictus', 1]]
  }
};

export function riesgoTHAbsoluto(v) {
  const e = WHI[v.esquema];
  if (!e) return null;
  const anios = num(v.anios) && v.anios > 0 ? v.anios : null;

  const sumaRiesgo = e.riesgos.reduce((a, x) => a + x[1], 0);
  const sumaBeneficio = e.beneficios.reduce((a, x) => a + x[1], 0);
  const neto = sumaBeneficio - sumaRiesgo;

  const detalle = [
    `${e.nombre}, en mujeres de 50 a 59 años, por cada <strong>10 000 mujeres al año</strong> frente a placebo.`,
    'Eventos de más: ' + (e.riesgos.length ? e.riesgos.map(x => `${x[0]} <strong>+${x[1]}</strong>`).join(', ') : 'ninguno') + '.',
    'Eventos de menos: ' + e.beneficios.map(x => `${x[0]} <strong>−${x[1]}</strong>`).join(', ') + '.',
    `Balance aritmético: ${dec(sumaBeneficio, 0)} eventos evitados frente a ${dec(sumaRiesgo, 0)} añadidos, es decir <strong>${neto >= 0 ? dec(neto, 0) + ' a favor' : dec(-neto, 0) + ' en contra'}</strong> por 10 000 mujeres al año. La suma no pesa la gravedad de cada evento, y por eso sirve para ordenar la conversación, no para sustituirla.`,
    'Menos de 10 por 10 000 al año es lo que el documento considera un <strong>evento raro</strong>: todos los riesgos de esta tabla están en ese rango o por debajo.'
  ];

  if (v.esquema === 'ept') {
    detalle.push('El riesgo de cáncer de mama es <strong>menor a un caso adicional por 1000 mujeres al año</strong>, parecido al que añaden dos copas diarias de alcohol, la obesidad o la inactividad física.');
    if (anios !== null) {
      const casos = anios * 0.6;
      detalle.push(`Con ${dec(anios, 0)} ${anios === 1 ? 'año' : 'años'} de uso, el orden de magnitud es de <strong>${dec(casos, 1)} casos adicionales de cáncer de mama por 1000 mujeres</strong>: la referencia publicada son 3 casos por 1000 a los 5 años.`);
    }
  } else {
    detalle.push('Con estrógeno solo, el WHI mostró <strong>menos</strong> cáncer de mama que con placebo en este grupo de edad, y menor mortalidad por cáncer de mama a los 20 años de seguimiento.');
  }

  if (anios !== null && anios > 5) {
    detalle.push('Más allá de 5 años, la decisión de continuar se reevalúa cada año contra la indicación que la sostiene, no por inercia de la receta.');
  }

  const color = v.esquema === 'ept' ? C_AMBAR : C_VERDE;
  return R(v.esquema, `${e.nombre}: ${neto >= 0 ? 'balance a favor' : 'balance en contra'}`, color, detalle, { neto });
}

/* ---------- 5. Inicio de un método anticonceptivo ---------- */

const INICIO = {
  cu: { nombre: 'DIU de cobre', limite: null, respaldo: 0, examen: 'Exploración bimanual e inspección cervical' },
  lng: { nombre: 'DIU de levonorgestrel', limite: 7, respaldo: 7, examen: 'Exploración bimanual e inspección cervical' },
  implante: { nombre: 'Implante', limite: 5, respaldo: 7, examen: 'Ninguno' },
  dmpa: { nombre: 'Inyectable de depósito', limite: 7, respaldo: 7, examen: 'Ninguno' },
  ahc: { nombre: 'Combinado: pastilla, parche o anillo', limite: 5, respaldo: 7, examen: 'Medición de la presión arterial' },
  pop: { nombre: 'Pastilla de noretindrona o norgestrel', limite: 5, respaldo: 2, examen: 'Ninguno' },
  drsp: { nombre: 'Pastilla de drospirenona', limite: 1, respaldo: 7, examen: 'Ninguno' }
};

export function inicioMetodo(v) {
  const m = INICIO[v.metodo];
  if (!m || !num(v.dias)) return null;

  const detalle = [`Se puede iniciar <strong>hoy mismo</strong> si hay razonable certeza de que no está embarazada. Eso vale para todos los métodos.`];
  let titulo, color;

  if (m.limite === null) {
    titulo = `${m.nombre}: protege desde que se coloca`;
    color = C_VERDE;
    detalle.push('No necesita método de respaldo en ningún momento del ciclo.');
    detalle.push('Es, además, el método de anticoncepción de emergencia más eficaz.');
  } else if (v.dias <= m.limite) {
    titulo = `${m.nombre}: sin respaldo`;
    color = C_VERDE;
    detalle.push(`Han pasado ${dec(v.dias, 0)} ${v.dias === 1 ? 'día' : 'días'} desde que empezó la menstruación, dentro de los ${m.limite} que permiten iniciar sin respaldo.`);
  } else {
    titulo = `${m.nombre}: ${m.respaldo} días de respaldo`;
    color = C_AMBAR;
    detalle.push(`Han pasado ${dec(v.dias, 0)} días desde que empezó la menstruación, más de ${m.limite}: abstinencia o método de barrera durante <strong>${m.respaldo} días</strong>.`);
  }

  detalle.push(`Estudios exigidos antes de iniciar: <strong>${m.examen.toLowerCase()}</strong>.`);

  if (v.relacionReciente) {
    detalle.push('<strong>Hubo relación sin protección</strong>: valorar anticoncepción de emergencia antes de iniciar. Si se usa acetato de ulipristal, el inicio de un método hormonal se maneja según la recomendación específica, porque puede reducir su eficacia.');
  }

  return R(v.metodo, titulo, color, detalle, { respaldo: m.limite === null ? 'Sin respaldo' : `${m.respaldo} días` });
}

/* ---------- Descriptores ---------- */

export const calculators = [
  {
    key: 'etapaSTRAW', title: 'Etapa de la transición (STRAW+10)', accent: C_ROSA,
    subtitle: 'Qué etapa es y qué hacer en ella',
    incompleteMsg: 'Elige el patrón menstrual.',
    fields: [
      sel('patron', 'straw-pat', 'Patrón menstrual', [
        { value: 'regular', label: 'Ciclos regulares' },
        { value: 'varia7', label: 'Varían 7 días o más entre ciclos consecutivos' },
        { value: 'amenorrea60', label: 'Ciclos saltados o 60 días o más sin regla' },
        { value: 'amenorrea12', label: '12 meses o más sin regla, hasta 2 años' },
        { value: 'posmeno2', label: 'Más de 2 años sin regla' }
      ]),
      n('edad', 'straw-edad', 'Edad en años', 'ej. 49', 'a'),
      n('fsh', 'straw-fsh', 'FSH en UI/L (opcional)', 'ej. 32', 'a'),
      chk('hormonal', 'straw-horm', 'Usa anticonceptivo hormonal o terapia hormonal')
    ],
    compute: v => etapaSTRAW(v),
    format: r => formatear(r, 'Criterios de STRAW+10: variación de 7 días o más entre ciclos consecutivos para la transición temprana, amenorrea de 60 días o más y FSH mayor de 25 UI/L para la tardía, y 12 meses de amenorrea para la menopausia. Después de los 45 años el diagnóstico es clínico y no requiere pruebas.'),
    fragment: r => r.etapa
  },
  {
    key: 'elegibilidadMEC', title: 'Elegibilidad anticonceptiva (US MEC 2024)', accent: C_AZUL,
    subtitle: 'Categoría 1 a 4 por condición y método',
    incompleteMsg: 'Elige la condición y el método.',
    fields: [
      sel('condicion', 'mec-con', 'Condición de la paciente', Object.keys(CONDICIONES).map(k => ({ value: k, label: CONDICIONES[k].label }))),
      sel('metodo', 'mec-met', 'Método considerado', METODOS.map(m => ({ value: m.value, label: m.label })))
    ],
    compute: v => elegibilidadMEC(v),
    format: r => formatear(r, 'US Medical Eligibility Criteria for Contraceptive Use 2024 (CDC). Categoría 1: sin restricción. Categoría 2: las ventajas superan a los riesgos. Categoría 3: los riesgos superan a las ventajas y el método se evita salvo que no haya alternativa. Categoría 4: riesgo inaceptable.'),
    fragment: r => r.categoria
  },
  {
    key: 'ventanaTH', title: '¿Terapia hormonal? La ventana', accent: C_VERDE,
    subtitle: 'Edad, tiempo y contraindicaciones',
    incompleteMsg: 'Elige el síntoma principal y completa la edad y los años desde la menopausia.',
    fields: [
      sel('sintomas', 'th-sin', 'Síntoma principal', [
        { value: 'vasomotor', label: 'Bochornos moderados a graves' },
        { value: 'genitourinario', label: 'Solo síntomas genitourinarios' },
        { value: 'ninguno', label: 'Sin síntomas molestos' }
      ]),
      n('edad', 'th-edad', 'Edad en años', 'ej. 53', 'a'),
      n('anios', 'th-anios', 'Años desde la menopausia', 'ej. 2', 'a'),
      chk('utero', 'th-ute', 'Conserva el útero'),
      chk('sangrado', 'th-san', 'Sangrado vaginal no explicado'),
      chk('hepatopatia', 'th-hep', 'Hepatopatía'),
      chk('cancerHormonal', 'th-can', 'Cáncer sensible a estrógenos, incluido el de mama'),
      chk('eventoVascular', 'th-vas', 'Cardiopatía isquémica, infarto, ictus o trombosis previos'),
      chk('trombofilia', 'th-tro', 'Riesgo tromboembólico personal o hereditario alto')
    ],
    compute: v => ventanaTH(v),
    format: r => formatear(r, 'NAMS 2022: en mujeres menores de 60 años o dentro de los 10 años del inicio de la menopausia y sin contraindicaciones, el balance favorece el tratamiento de los síntomas vasomotores molestos y la prevención de la pérdida ósea. Con útero se añade progestágeno para proteger el endometrio.'),
    fragment: r => r.veredicto
  },
  {
    key: 'riesgoTHAbsoluto', title: 'Riesgo absoluto de la terapia hormonal', accent: C_AMBAR,
    subtitle: 'Eventos por 10 000 mujeres al año',
    incompleteMsg: 'Elige el esquema.',
    fields: [
      sel('esquema', 'rth-esq', 'Esquema', [
        { value: 'et', label: 'Estrógeno solo (sin útero)' },
        { value: 'ept', label: 'Estrógeno + progestágeno (con útero)' }
      ]),
      n('anios', 'rth-anios', 'Años de uso previstos (opcional)', 'ej. 5')
    ],
    compute: v => riesgoTHAbsoluto(v),
    format: r => formatear(r, 'Diferencias de eventos entre el grupo tratado y el placebo en el WHI, en mujeres de 50 a 59 años, por 10 000 mujeres al año. Menos de 10 por 10 000 al año se considera un evento raro. Las cifras provienen de ensayos con estrógeno conjugado y medroxiprogesterona por vía oral, y no se trasladan sin más a otras formulaciones ni a la vía transdérmica.'),
    fragment: r => r.titulo
  },
  {
    key: 'inicioMetodo', title: 'Iniciar un método hoy', accent: C_AZUL,
    subtitle: 'Desde cuándo protege y qué respaldo hace falta',
    incompleteMsg: 'Elige el método y los días desde el inicio de la menstruación.',
    fields: [
      sel('metodo', 'ini-met', 'Método que se va a iniciar', Object.keys(INICIO).map(k => ({ value: k, label: INICIO[k].nombre }))),
      n('dias', 'ini-dias', 'Días desde que empezó la menstruación', 'ej. 9'),
      chk('relacionReciente', 'ini-rel', 'Relación sin protección en los días previos')
    ],
    compute: v => inicioMetodo(v),
    format: r => formatear(r, 'US Selected Practice Recommendations for Contraceptive Use 2024 (CDC): cualquier método puede iniciarse en cualquier momento si hay razonable certeza de que la mujer no está embarazada. El respaldo necesario depende del método y de los días transcurridos desde el inicio de la menstruación.'),
    fragment: r => r.respaldo
  }
];
