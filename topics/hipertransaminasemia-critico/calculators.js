// topics/hipertransaminasemia-critico/calculators.js - hepatitis hipóxica, evolución, bilirrubina alta en terapia y propofol.
// Fuentes: ver bibliografia[] de content.js. tcHipoxica: [1], [2]. tcCurva: [1], [14]. tcBili: [3], [5], [8], [20]. tcPropofol: [15].
// Ninguna es una escala validada; ordenan lo que dicen las fuentes, y se dice en pantalla.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));
const uno = x => (Math.round(x * 10) / 10).toString();
const res = (nivel, titulo, color, detalle, extra = {}) => ({ nivel, titulo, color, detalle, ...extra });
const revisa = (titulo, d) => res('revisar', titulo, C_AMBAR, [d]);
const n = (name, id, label, row, extra = {}) => ({ name, id, label, type: 'number', min: 0, step: 'any', row, ...extra });

export function hipoxica(v) {
  const ast = num(v.ast), lim = num(v.lim);
  if (ast == null || lim == null || ast <= 0 || lim <= 0 || !v.ins) return null;
  if (lim < 10 || lim > 100) return revisa('Revisa el límite de la AST', 'Suele estar entre 30 y 40 U/L. Usa el que imprime tu laboratorio.');
  const x = ast / lim, extra = { x };
  const d = [`AST: ${uno(x)} × su límite.`];
  const plus = [];
  if (v.para) plus.push('<strong>Paracetamol posible: acetilcisteína ya</strong>, sin esperar el nivel.');
  if (v.ck) plus.push('CK alta: puede ser músculo, solo o además del hígado. Mira GGT y bilirrubina.');
  if (v.otra) plus.push('Hay otra causa posible. La hepatitis hipóxica solo se acepta tras descartarla.');
  if (x < 5) return res('baja', 'No llega a 5 veces: no la llames hipóxica todavía', C_AMBAR, [...d, ...plus, v.ins === 'si' ? 'Tuvo un insulto: repite en 12 a 24 horas, puede ir subiendo.' : 'Revisa fármacos, infección y nutrición.'], extra);
  if (v.ins === 'no') return res('sininsulto', 'Sin choque ni hipoxia evidentes', C_ROJO, [...d, ...plus, 'En la mitad de los casos no hubo hipotensión escrita: revisa gasto cardiaco, oxígeno y la hoja de anestesia.', 'Pide INR, paracetamol, virus, CK y ultrasonido con Doppler.'], extra);
  if (v.para || v.ck || v.otra) return res('duda', 'Puede ser hipóxica, pero falta descartar', C_ROJO, [...d, ...plus, 'Corrige presión y oxígeno mientras tanto.', 'INR, glucosa y creatinina hoy.'], extra);
  return res('hipoxica', 'Encaja con hepatitis hipóxica', C_ROJO, [...d, x >= 20 ? 'Pasa de 20 veces: cumple también el corte clásico.' : 'Entre 5 y 20 veces: cumple el corte de la serie más grande, no el clásico de 20.', 'Corrige la causa: presión, gasto, oxígeno e infección.', 'INR, glucosa, creatinina y lactato. Panel diario.', 'Debe caer a la mitad en 1 a 3 días después del pico.'], extra);
}

export function evolucion(v) {
  const [a1, a2, h, i1, i2] = [v.a1, v.a2, v.h, v.i1, v.i2].map(num);
  if ([a1, a2, h, i1, i2].some(x => x == null || x <= 0)) return null;
  if (i1 < 0.5 || i2 < 0.5 || i1 > 20 || i2 > 20) return revisa('Revisa el INR', 'Lo normal es alrededor de 1.');
  const cambio = Math.round((1 - a2 / a1) * 100), extra = { cambio };
  const d = [cambio >= 0 ? `La AST bajó ${cambio} % en ${uno(h)} horas.` : `La AST subió ${-cambio} % en ${uno(h)} horas.`, `INR de ${uno(i1)} a ${uno(i2)}.`];
  const subeInr = i2 > i1 * 1.1;
  if (v.enc && i2 >= 1.5) return res('falla', 'Falla hepática aguda, si no tenía cirrosis', C_ROJO, [...d, 'Centro de trasplante hoy.', 'Glucosa, vía aérea y cultivos.', 'Acetilcisteína si pudo ser paracetamol.', ...(cambio > 0 ? ['Que la AST baje no quiere decir que mejore.'] : [])], extra);
  if (subeInr && i2 >= 1.5) return res('peor', cambio > 0 ? 'La AST baja, pero el hígado empeora' : 'Empeora', C_ROJO, [...d, 'Puede ser que ya no queden células que dañar.', 'Llama al centro de trasplante. Repite INR en 6 a 12 horas.', '¿Anticoagulante, coagulación consumida o falta de vitamina K? También suben el INR.'], extra);
  if (v.enc) return res('confuso', 'Está somnoliento: busca la causa', C_ROJO, [...d, 'Glucosa, CO₂, sedantes, sodio, convulsiones e infección.', 'Repite el INR hoy.'], extra);
  if (cambio < 0) return res('sube', h <= 24 ? 'Todavía sube' : 'Sigue subiendo después de un día', C_AMBAR, [...d, h <= 24 ? 'El pico suele llegar cerca de las 24 horas. Repite mañana.' : 'El choque sigue o hay otra causa: paracetamol, virus, trombosis.'], extra);
  if (h >= 72 && cambio < 50) return res('lento', 'Baja más lento de lo esperado', C_AMBAR, [...d, 'Tras una hepatitis hipóxica debería haber bajado a la mitad en 1 a 3 días.', 'Revisa si el choque sigue, y busca fármacos y virus.'], extra);
  return res('mejora', 'Va mejorando', C_VERDE, [...d, 'Sigue con panel e INR diarios hasta que baje dos días seguidos.', 'La ALT tarda más que la AST en normalizarse.', ...(i2 >= 1.5 ? ['El INR sigue en 1.5 o más: vigila la conciencia.'] : [])], extra);
}

export function biliEnTerapia(v) {
  if (!v.con || !v.ves || !v.pat || !v.evo) return null;
  const d = [];
  if (v.con === 'dil') return res('tapada', 'Conductos dilatados: hay que destapar', C_ROJO, ['CPRE o drenaje por la piel, según lo que haya en tu hospital.', 'Cultivos y antibiótico ahora.', 'Con sepsis, el foco se controla de preferencia en 6 horas.']);
  if (v.ves === 'mal') return res('vesicula', 'Sospecha de colecistitis', C_ROJO, ['Cirugía y radiología hoy: drenaje por la piel.', 'Gas en la pared, gangrena o perforación: cirugía.', 'Cultivos y antibiótico.', ...(v.con === 'no' ? ['Pide que revisen los conductos en el mismo ultrasonido.'] : [])]);
  if (v.con === 'no' || v.ves === 'no') return res('us', 'Falta el ultrasonido', C_AMBAR, ['Pídelo en la cama hoy: conductos y vesícula.', 'Mientras: busca infección y revisa fármacos.']);
  if (v.evo === 'mejor' && v.pat === 'fa') return res('cicatriz', 'Mejoró, pero la colestasis sigue: mira los conductos', C_ROJO, ['Sospecha de colangitis esclerosante del paciente crítico.', 'Colangiorresonancia. Un ultrasonido normal no la descarta.', 'Hepatología antes del alta.', ...(v.np ? ['Con nutrición parenteral: pasar a enteral, pero no culpar solo a la nutrición.'] : [])]);
  if (v.pat === 'directa') d.push('<strong>Sepsis</strong> es lo primero: busca y controla el foco.');
  if (v.pat === 'indirecta') d.push('<strong>Hemólisis, transfusiones o hematoma:</strong> LDH, haptoglobina y Coombs.');
  if (v.pat === 'fa') d.push('<strong>Fármacos</strong>, sepsis e infiltración. Revisa antibióticos.');
  if (v.np) d.push('<strong>Nutrición parenteral:</strong> revisa calorías y pasa a enteral en cuanto se pueda.');
  d.push('Vesícula: repite el ultrasonido mañana si sigue con fiebre o choque.');
  return res('medica', 'Conductos y vesícula normales: causa médica', C_AZUL, d);
}

export function propofol(v) {
  const ml = num(v.ml), kg = num(v.kg), h = num(v.h), c = num(v.c);
  if (ml == null || kg == null || h == null || c == null || ml <= 0 || kg <= 0) return null;
  if (kg < 30 || kg > 300) return revisa('Revisa el peso', 'La herramienta es para adultos, entre 30 y 300 kg.');
  const tasa = ml * c / kg, max = Math.floor(4 * kg / c * 10) / 10;
  const extra = { tasa, max };
  const d = [`${uno(tasa)} mg/kg/h.`, `4 mg/kg/h son ${uno(max)} mL/h en este paciente.`, `Aporta cerca de ${Math.round(ml * 24 * 1.1)} kcal al día en grasa.`];
  if (v.datos) return res('sindrome', 'Posible síndrome por infusión: suspende el propofol', C_ROJO, ['Cambia de sedante ya.', 'Gasometría, lactato, potasio, CK, triglicéridos y electrocardiograma.', ...d], extra);
  if (tasa > 4) return res('alta', h > 48 ? 'Dosis alta y más de 48 horas' : 'Pasa de 4 mg/kg/h', C_ROJO, [...d, 'Baja la dosis o agrega otro sedante.', 'CK, triglicéridos, lactato y potasio hoy.'], extra);
  if (h > 48) return res('larga', 'Dosis aceptable, pero lleva más de 48 horas', C_AMBAR, [...d, '¿Todavía necesita sedación? Intenta bajarla.', 'Vigila CK, triglicéridos, lactato y potasio.'], extra);
  return res('bien', 'Dentro del límite', C_VERDE, [...d, 'El síndrome también se ha descrito con menos dosis: acidosis sin explicación obliga a suspenderlo.'], extra);
}

export const calculators = [
  {
    key: 'tcHipoxica',
    title: '¿Es hepatitis hipóxica?',
    accent: '#8c2e3a',
    subtitle: 'AST, contexto y qué descartar',
    incompleteMsg: 'Escribe la AST y su límite, y contesta si hubo choque o hipoxia.',
    fields: [
      n('ast', 'tcHiA', 'AST más alta (U/L)', 'a'), n('lim', 'tcHiL', 'Su límite', 'a'),
      { name: 'ins', id: 'tcHiI', label: 'Choque, paro, bajo gasto o hipoxia en los últimos 3 días', type: 'select', options: ops([['', 'Elegir'], ['si', 'Sí'], ['no', 'No, o no se sabe']]) },
      { name: 'para', id: 'tcHiP', label: 'Pudo tomar o recibir paracetamol de más', type: 'checkbox' },
      { name: 'ck', id: 'tcHiC', label: 'CK de más de 5 veces su límite', type: 'checkbox' },
      { name: 'otra', id: 'tcHiO', label: 'Otra causa posible: virus, fármaco, trombosis, embarazo', type: 'checkbox' }
    ],
    compute: hipoxica,
    format: r => formatear(r, 'Cortes de 20 veces (Waseem, 2016) y 5 veces (Van den Broecke, 2018). No es una escala validada.')
  },
  {
    key: 'tcCurva',
    title: '¿Mejora o empeora?',
    accent: '#8a6a2e',
    subtitle: 'AST, INR y conciencia',
    incompleteMsg: 'Escribe las dos AST, las horas entre ellas y los dos INR.',
    fields: [
      n('a1', 'tcCuA', 'AST de antes', 'a'), n('a2', 'tcCuB', 'AST de ahora', 'a'),
      n('h', 'tcCuH', 'Horas entre las dos'),
      n('i1', 'tcCuI', 'INR de antes', 'b'), n('i2', 'tcCuJ', 'INR de ahora', 'b'),
      { name: 'enc', id: 'tcCuE', label: 'Somnoliento o confuso, sin que lo expliquen los sedantes', type: 'checkbox' }
    ],
    compute: evolucion,
    format: r => formatear(r, 'Tiempos de hepatitis hipóxica: Waseem, 2016. Falla aguda: Ozturk et al., 2023. Se toma como subida del INR un aumento de más de 10 %, por convención propia.')
  },
  {
    key: 'tcBili',
    title: 'Bilirrubina alta en terapia',
    accent: '#8a6a1f',
    subtitle: 'Qué se destapa y qué se trata',
    incompleteMsg: 'Contesta las cuatro preguntas.',
    fields: [
      { name: 'con', id: 'tcBiC', label: 'Conductos en el ultrasonido', type: 'select', options: ops([['', 'Elegir'], ['dil', 'Dilatados'], ['norm', 'Normales'], ['no', 'No se han visto']]) },
      { name: 'ves', id: 'tcBiV', label: 'Vesícula', type: 'select', options: ops([['', 'Elegir'], ['mal', 'Pared gruesa, líquido o gas'], ['norm', 'Normal o ya operada'], ['no', 'No se ha visto']]) },
      { name: 'pat', id: 'tcBiP', label: 'Qué domina', type: 'select', options: ops([['', 'Elegir'], ['directa', 'Directa, enzimas casi normales'], ['indirecta', 'Indirecta'], ['fa', 'Fosfatasa y GGT muy altas']]) },
      { name: 'evo', id: 'tcBiE', label: 'El paciente', type: 'select', options: ops([['', 'Elegir'], ['grave', 'Sigue grave'], ['mejor', 'Ya mejoró de lo demás']]) },
      { name: 'np', id: 'tcBiN', label: 'Recibe nutrición parenteral', type: 'checkbox' }
    ],
    compute: biliEnTerapia,
    format: r => formatear(r, 'Orden de elaboración propia sobre Wang, 2014, Gudnason, 2017, Saragò, 2022, y la guía de sepsis de 2026.')
  },
  {
    key: 'tcPropofol',
    title: 'Velocidad del propofol',
    accent: '#5a4a7a',
    subtitle: 'De mL/h a mg/kg/h',
    incompleteMsg: 'Escribe la velocidad, el peso y las horas.',
    fields: [
      n('ml', 'tcPrM', 'Velocidad (mL/h)', 'a'), n('kg', 'tcPrK', 'Peso (kg)', 'a'),
      { name: 'c', id: 'tcPrC', label: 'Concentración', type: 'select', options: ops([['10', '1 % (10 mg/mL)'], ['20', '2 % (20 mg/mL)']]) },
      n('h', 'tcPrH', 'Horas que lleva'),
      { name: 'datos', id: 'tcPrD', label: 'Acidosis láctica, CK alta, bradicardia o arritmia sin otra causa', type: 'checkbox' }
    ],
    compute: propofol,
    format: r => formatear(r, 'Límite de 4 mg/kg/h y 48 horas: Singh, 2022. Las calorías suponen la emulsión habitual de 1.1 kcal/mL.')
  }
];
