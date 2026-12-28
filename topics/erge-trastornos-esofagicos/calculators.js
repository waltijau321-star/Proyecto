// topics/erge-trastornos-esofagicos/calculators.js - primer paso, ERGE demostrada, vigilancia del Barrett, Eckardt y algo atorado.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] ACG 2022, ERGE. [2] Lyon 2.0. [3] VNAGE 2026. [5] ACG 2022, Barrett (recomendación de búsqueda y tabla 5).
//   [7] ACG 2020, acalasia (más de 3 puntos: resultado insuficiente). [9] WSES 2019. [12] Tustumi 2023 (puntos de Eckardt).

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle) => ({ clave, titulo, color, detalle });

/* ---------- Primer paso ---------- */

export function ergeInicio(v) {
  const sintoma = v.tipico || v.pecho || v.extra || v.alarma;
  if (!sintoma) return null;
  // Búsqueda de Barrett: reflujo crónico y 3 factores o más [5].
  const factores = [v.varon, v.mayor50, v.obesidad, v.tabaco, v.familia, v.blanco].filter(Boolean).length;
  const barrett = !!v.cronico && factores >= 3;
  const extraB = barrett ? [`Reflujo crónico y ${factores} factores más: una endoscopia para buscar un Barrett.`] : [];
  const corazon = v.pecho ? ['Dolor de pecho: descartar primero el corazón.'] : [];
  if (v.alarma) return R('endoscopia', 'Endoscopia pronto', C_ROJO, [...corazon, 'Hay un dato de alarma: no pruebes antes un IBP.', 'Tomar biopsias del esófago si hay disfagia, aunque se vea normal.', 'Si no puede tragar la saliva, es una urgencia.']);
  if (v.pecho && !v.tipico) return R('pecho', 'Primero el corazón', C_NARANJA, ['Electrocardiograma y valoración cardiaca antes de pensar en reflujo.', 'Si el corazón está bien: endoscopia, medición del reflujo o las dos. No basta con ver si mejora con un IBP.', ...extraB]);
  if (v.tipico) {
    const dosis = v.extra ? 'IBP dos veces al día, antes de desayunar y cenar, de 8 a 12 semanas.' : 'IBP una vez al día, 30 a 60 minutos antes de comer, por 8 semanas.';
    const fin = v.extra ? 'Si la tos o la ronquera siguen: endoscopia sin IBP y medir el reflujo.' : 'Si mejora: intentar suspenderlo. Si no mejora o recae: endoscopia, tras 2 a 4 semanas sin IBP.';
    return R(barrett ? 'ibp-barrett' : 'ibp', barrett ? 'Tratar y pedir una endoscopia' : 'Tratar sin endoscopia', C_VERDE, [...corazon, dosis, 'Bajar de peso si hay sobrepeso, no cenar tarde y elevar la cabecera.', fin, ...extraB]);
  }
  return R('medir', 'Medir el reflujo antes de dar un IBP', C_AZUL, ['Buscar primero otras causas: asma, nariz, laringe, tabaco y fármacos.', 'Si no aparecen: pH o impedancia de 24 horas o más, sin IBP.', 'Verla con laringoscopia no confirma el reflujo.', ...extraB]);
}

/* ---------- ¿ERGE demostrada? ---------- */

export function ergeDemostrada(v) {
  if (!v.endo && !num(v.aet)) return null;
  const d = [];
  if (v.endo === 'cd' || v.endo === 'barrett' || v.endo === 'estenosis') {
    const t = { cd: 'Esofagitis C o D: repetir la endoscopia después del tratamiento. IBP sin fecha de fin, o cirugía.', barrett: 'Barrett con biopsia: IBP sin fecha de fin y vigilancia.', estenosis: 'Estenosis péptica: dilatar y mantener el IBP.' }[v.endo];
    return R('si', 'ERGE demostrada', C_VERDE, [t, 'No hace falta medir el reflujo para confirmarla.', 'Si está hospitalizado, un grado D puede tener otra causa.'].filter((x, i) => i < 2 || v.endo === 'cd'));
  }
  if (num(v.aet) && v.aet > 6) return R('si', 'ERGE demostrada', C_VERDE, ['Exposición ácida mayor de 6 % sin IBP.', 'Se justifica el tratamiento a largo plazo. Usar la dosis más baja que funcione.']);
  if (v.endo === 'b') return R('si-b', 'ERGE demostrada, con una reserva', C_VERDE, ['Esofagitis B: Lyon 2.0 la da por concluyente.', 'La guía estadounidense pide además síntomas típicos y que mejoren con el IBP.', 'Antes de una cirugía conviene medir el reflujo.']);
  if (!num(v.aet)) return R('falta', 'Aún no está demostrada', C_AMBAR, [v.endo === 'a' ? 'El grado A también aparece en personas sanas.' : 'Una endoscopia normal no confirma ni descarta.', 'Siguiente paso: medir el reflujo sin IBP. De preferencia, cápsula de 96 horas.']);
  const favor = [num(v.episodios) && v.episodios > 80 && 'más de 80 episodios al día', num(v.impedancia) && v.impedancia < 1500 && 'impedancia basal menor de 1 500 ohms', v.hernia && 'hernia hiatal', v.endo === 'a' && 'esofagitis A'].filter(Boolean);
  const contra = [num(v.episodios) && v.episodios < 40 && 'menos de 40 episodios al día', num(v.impedancia) && v.impedancia > 2500 && 'impedancia basal mayor de 2 500 ohms'].filter(Boolean);
  if (v.aet < 4) {
    d.push('Exposición ácida menor de 4 %: va en contra de la ERGE.');
    if (v.asocia) return R('hiper', 'Sugiere hipersensibilidad al reflujo', C_AZUL, [...d, 'Los síntomas coinciden con reflujos normales. No es para cirugía de entrada: enviar a gastroenterología.']);
    if (favor.length) d.push('Dato que no encaja: ' + favor.join(', ') + '.');
    return R('no', 'No parece ERGE', C_AZUL, [...d, 'Suspender el IBP, salvo que tenga otra indicación.', 'Pensar en pirosis funcional o en un trastorno motor: manometría si hay disfagia.']);
  }
  d.push('Exposición ácida de 4 a 6 %: no es concluyente.');
  if (favor.length) d.push('A favor: ' + favor.join(', ') + '.');
  if (contra.length) d.push('En contra: ' + contra.join(', ') + '.');
  return R('dudosa', favor.length > contra.length ? 'Dudosa, se inclina a ERGE' : 'Dudosa', C_AMBAR, [...d, 'No operar con este resultado solo. Considerar una medición más larga.']);
}

/* ---------- Vigilancia del Barrett ---------- */

export function barrettVigilancia(v) {
  if (!v.displasia) return null;
  const confirmar = 'La displasia la confirma un segundo patólogo antes de decidir.';
  if (v.limitada) return R('parar', 'Vigilar ya no ayuda', C_AZUL, ['Si no podría recibir tratamiento endoscópico, se deja de vigilar. Se decide con la persona.', 'El IBP sigue si controla los síntomas.']);
  if (v.displasia === 'alto') return R('tratar', 'Tratamiento endoscópico', C_ROJO, [confirmar, 'Resecar lo visible y después ablación, en un centro con experiencia.', 'Después sigue la vigilancia: puede volver.']);
  if (v.displasia === 'bajo') return R('bajo', 'Ablación o endoscopia a los 6 meses', C_NARANJA, [confirmar, 'Las dos opciones son válidas: se eligen con la persona.', 'Si prefiere vigilar: a los 6 meses, a los 12 y luego cada año.', 'IBP todos los días.']);
  if (v.displasia === 'indefinida') return R('indefinida', 'Repetir antes de 6 meses', C_AMBAR, [confirmar, 'Mientras tanto, IBP dos veces al día.', 'Si vuelve a salir indefinida: cada año.']);
  if (!num(v.cm)) return null;
  if (v.cm < 1) return R('no', 'No cumple para Barrett', C_VERDE, ['Mide menos de 1 cm: no se toman biopsias de rutina ni se vigila.']);
  const a = v.cm < 3 ? 5 : 3;
  return R('a' + a, `Próxima endoscopia en ${a} años`, C_VERDE, [`Sin displasia y ${a === 5 ? 'menos de 3 cm' : '3 cm o más'}.`, 'IBP al menos una vez al día, aunque no tenga síntomas.', 'Si había esofagitis C o D, repetir antes: pudo ocultar parte del segmento.']);
}

/* ---------- Eckardt ---------- */

export function eckardt(v) {
  const c = ['disfagia', 'regurgitacion', 'dolor', 'peso'].map(k => (v[k] === '' || v[k] == null) ? NaN : Number(v[k]));
  if (c.some(x => !Number.isFinite(x))) return null;
  const total = c.reduce((a, b) => a + b, 0);
  const alto = total > 3;
  const d = v.tratada
    ? [alto ? 'Más de 3 después del tratamiento: resultado insuficiente. Endoscopia, bario cronometrado y manometría.' : 'De 0 a 3: buen control. Seguir con bario cronometrado.', 'Pirosis nueva tras una miotomía: puede ser reflujo.']
    : ['Mide los síntomas. No diagnostica: eso lo hace la manometría.', alto ? 'Con acalasia confirmada, ofrecer un tratamiento definitivo.' : 'Un puntaje bajo no descarta la acalasia.'];
  if (c[3] >= 2) d.push('Perdió 5 kg o más: valorar nutrición. En un adulto mayor con pérdida rápida, buscar un tumor.');
  return { ...R(alto ? 'alto' : 'bajo', `Eckardt: ${total} de 12`, alto ? C_NARANJA : C_VERDE, d), total };
}

/* ---------- Algo atorado ---------- */

export function esofagoAtorado(v) {
  if (v.perforacion) return R('perforacion', 'Sospecha de perforación', C_ROJO, ['Tomografía con contraste y cirugía ya.', 'Ayuno, líquidos, IBP y antibiótico para aerobios y anaerobios.', 'No dar bario.']);
  if (!v.objeto && !v.saliva) return null;
  const urgente = v.objeto !== 'bolo' && v.objeto !== 'romo';
  if (v.objeto === 'hueso' && !v.saliva) return R('hueso', 'Tomografía y endoscopia sin demora', C_ROJO, ['La radiografía suele fallar con huesos y espinas: tomografía.', 'Si tiene punta, extraerlo antes de 2 horas, máximo 6.']);
  if (urgente || v.saliva) return R('ya', 'Endoscopia antes de 2 horas, máximo 6', C_ROJO, [v.saliva ? 'No traga su saliva: la obstrucción es completa y puede aspirar.' : 'Puede perforar o quemar la pared en pocas horas.', 'Proteger la vía aérea: con frecuencia requiere intubación.', 'No dar bario ni comida.']);
  return R('24h', 'Endoscopia antes de 24 horas', C_AMBAR, ['Ayuno y vigilancia. Si deja de tragar la saliva, pasa a urgente.', v.objeto === 'bolo' ? 'El bolo se empuja con suavidad al estómago. Si no pasa, se extrae.' : 'Radiografía de cuello, tórax y abdomen para ubicarlo.', 'Aunque pase solo: endoscopia con biopsias para buscar la causa.']);
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
// El motor exige todo campo numérico que no diga required: false.
const op = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder, required: false });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });
const FREC = [{ value: '0', label: 'Nunca' }, { value: '1', label: 'De vez en cuando' }, { value: '2', label: 'Todos los días' }, { value: '3', label: 'En cada comida' }];

export const calculators = [
  {
    key: 'ergeInicio', title: 'Reflujo: ¿por dónde empiezo?', accent: C_AMBAR,
    subtitle: 'Tratar, hacer endoscopia o medir el reflujo',
    incompleteMsg: 'Marca al menos un síntoma.',
    fields: [
      chk('tipico', 'ei-tip', 'Pirosis o regurgitación'),
      chk('extra', 'ei-ext', 'Tos, ronquera o carraspeo'),
      chk('pecho', 'ei-pec', 'Dolor de pecho'),
      chk('alarma', 'ei-ala', 'Disfagia, dolor al tragar, sangrado, anemia, pérdida de peso o vómito persistente'),
      { type: 'note', text: '¿Hay que buscar un Barrett?' },
      chk('cronico', 'ei-cro', 'Reflujo cada semana desde hace 5 años o más'),
      chk('varon', 'ei-var', 'Hombre'),
      chk('mayor50', 'ei-may', 'Más de 50 años'),
      chk('obesidad', 'ei-obe', 'Obesidad'),
      chk('tabaco', 'ei-tab', 'Fuma o fumó'),
      chk('familia', 'ei-fam', 'Padre, madre o hermano con Barrett o adenocarcinoma de esófago'),
      chk('blanco', 'ei-bla', 'Persona blanca (así lo define la guía)')
    ],
    compute: v => ergeInicio(v),
    format: r => formatear(r, 'ACG 2022 de ERGE y de Barrett. No sustituye tu valoración.'),
    fragment: r => r.titulo
  },
  {
    key: 'ergeDemostrada', title: '¿La ERGE está demostrada?', accent: C_NARANJA,
    subtitle: 'Antes de años de IBP o de una cirugía',
    incompleteMsg: 'Elige qué mostró la endoscopia o escribe la exposición ácida.',
    fields: [
      { ...sel('endo', 'ed-end', 'Endoscopia', [{ value: 'normal', label: 'Normal' }, { value: 'a', label: 'Esofagitis A' }, { value: 'b', label: 'Esofagitis B' }, { value: 'cd', label: 'Esofagitis C o D' }, { value: 'barrett', label: 'Barrett confirmado con biopsia' }, { value: 'estenosis', label: 'Estenosis péptica' }]), required: false },
      op('aet', 'ed-aet', 'Exposición ácida sin IBP (%)', 'ej. 4,8', '0.1'),
      op('episodios', 'ed-epi', 'Episodios de reflujo al día (opcional)', 'ej. 62'),
      op('impedancia', 'ed-imp', 'Impedancia basal en ohms (opcional)', 'ej. 1800'),
      chk('hernia', 'ed-her', 'Hernia hiatal'),
      chk('asocia', 'ed-aso', 'Los síntomas coinciden con los episodios de reflujo')
    ],
    compute: v => ergeDemostrada(v),
    format: r => formatear(r, 'Consenso Lyon 2.0 (2024) y ACG 2022. Los cortes son para estudios hechos sin IBP.'),
    fragment: r => r.titulo
  },
  {
    key: 'barrettVigilancia', title: 'Barrett: próxima endoscopia', accent: '#6b3d2e',
    subtitle: 'Según la longitud y la displasia',
    incompleteMsg: 'Elige la displasia. Si no hay, escribe la longitud.',
    fields: [
      sel('displasia', 'bv-dis', 'Biopsia', [{ value: 'no', label: 'Sin displasia' }, { value: 'indefinida', label: 'Indefinida para displasia' }, { value: 'bajo', label: 'Displasia de bajo grado' }, { value: 'alto', label: 'Alto grado o cáncer intramucoso' }]),
      op('cm', 'bv-cm', 'Longitud máxima (cm)', 'ej. 2', '0.1'),
      chk('limitada', 'bv-lim', 'Ya no podría tratarse por endoscopia si se hallara cáncer')
    ],
    compute: v => barrettVigilancia(v),
    format: r => formatear(r, 'Guía ACG 2022 de Barrett, tabla de intervalos.'),
    fragment: r => r.titulo
  },
  {
    key: 'eckardt', title: 'Acalasia: puntaje de Eckardt', accent: C_AZUL,
    subtitle: 'Mide síntomas, antes y después de tratar',
    incompleteMsg: 'Contesta las cuatro preguntas.',
    fields: [
      sel('disfagia', 'ek-dis', 'Disfagia', FREC),
      sel('regurgitacion', 'ek-reg', 'Regurgitación', FREC),
      sel('dolor', 'ek-dol', 'Dolor detrás del esternón', FREC),
      sel('peso', 'ek-pes', 'Peso perdido', [{ value: '0', label: 'Nada' }, { value: '1', label: 'Menos de 5 kg' }, { value: '2', label: 'De 5 a 10 kg' }, { value: '3', label: 'Más de 10 kg' }]),
      chk('tratada', 'ek-tra', 'Ya recibió tratamiento (dilatación, Heller, POEM o toxina)')
    ],
    compute: v => eckardt(v),
    format: r => formatear(r, 'Puntos según Tustumi 2023. Corte de más de 3: ACG 2020.'),
    fragment: r => r.titulo
  },
  {
    key: 'esofagoAtorado', title: 'Algo atorado en el esófago', accent: C_ROJO,
    subtitle: 'Cuánta prisa hay para la endoscopia',
    incompleteMsg: 'Elige qué se atoró o marca si no traga la saliva.',
    fields: [
      { ...sel('objeto', 'ea-obj', '¿Qué se atoró?', [{ value: 'bolo', label: 'Comida' }, { value: 'hueso', label: 'Hueso o espina' }, { value: 'pila', label: 'Pila o batería' }, { value: 'iman', label: 'Imán' }, { value: 'punta', label: 'Objeto con punta o filo' }, { value: 'romo', label: 'Objeto romo (moneda, plástico)' }]), required: false },
      chk('saliva', 'ea-sal', 'No puede tragar ni la saliva'),
      chk('perforacion', 'ea-per', 'Fiebre, enfisema en el cuello o dolor intenso')
    ],
    compute: v => esofagoAtorado(v),
    format: r => formatear(r, 'WSES 2019. Con estridor o asfixia, primero la vía aérea.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
