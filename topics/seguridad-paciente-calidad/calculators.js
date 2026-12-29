// topics/seguridad-paciente-calidad/calculators.js - tipo de evento, tiempo fuera, tasa, gráfica de corridas y objetivo de mejora.
// Fuentes: ver bibliografia[] de content.js. segEvento y segFuera: [1]. segTasa: [2]. segRacha: [40]. segMeta: [38].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));
const revisa = (titulo, d) => ({ nivel: 'revisar', titulo, color: C_AMBAR, detalle: [d] });
const r1 = x => Math.round(x * 10) / 10;
// El texto lo escribe el usuario y acaba en innerHTML: se escapa siempre.
const limpio = x => String(x ?? '').trim().replace(/[.,;\s]+$/, '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const FUERA = [
  ['pac', 'Dijo su nombre completo y fecha de nacimiento', 'Confirmar identidad con dos datos.'],
  ['proc', 'Dijimos en voz alta qué se va a hacer', 'Decir el procedimiento en voz alta.'],
  ['lado', 'Lado y sitio comparados con la imagen, o no aplica', 'Comparar el lado con la imagen y marcarlo.'],
  ['cons', 'Tiene consentimiento, o es una urgencia vital', 'Obtener el consentimiento.'],
  ['ries', 'Revisamos alergias, anticoagulantes y plaquetas', 'Revisar alergias, anticoagulantes y plaquetas.'],
  ['mat', 'El material está completo y estéril', 'Revisar el material antes de empezar.'],
  ['plan', 'Sabemos qué hacer si se complica y a quién llamar', 'Acordar qué hacer si se complica.'],
  ['duda', 'Pregunté si alguien tiene dudas y nadie las tiene', 'Preguntar si alguien tiene dudas.']
];

// Percentil 5 de una binomial (n, 0.5): menos cruces que esto no son azar.
export function crucesMinimos(n) {
  let p = Math.pow(0.5, n), acum = p, k = 0;
  while (acum < 0.05) { p = p * (n - k) / (k + 1); k++; acum += p; }
  return k;
}
export function analizarSerie(xs) {
  const o = [...xs].sort((a, b) => a - b), m = o.length;
  const mediana = m % 2 ? o[(m - 1) / 2] : (o[m / 2 - 1] + o[m / 2]) / 2;
  const lados = xs.filter(x => x !== mediana).map(x => x > mediana);
  const n = lados.length;
  let racha = n ? 1 : 0, actual = 1, cruces = 0;
  for (let i = 1; i < n; i++) {
    if (lados[i] === lados[i - 1]) actual++; else { actual = 1; cruces++; }
    racha = Math.max(racha, actual);
  }
  return { mediana, n, racha, cruces, maxRacha: n ? Math.round(Math.log2(n) + 3) : 0, minCruces: n > 1 ? crucesMinimos(n - 1) : 0 };
}

export const calculators = [
  {
    key: 'segEvento',
    title: '¿Qué tipo de evento es?',
    accent: '#8c2e3a',
    subtitle: 'Cuasifalla, adverso o centinela',
    incompleteMsg: 'Contesta las tres preguntas.',
    fields: [
      { name: 'causa', id: 'sgEvC', label: '¿A qué se debió?', type: 'select', options: ops([['', 'Elegir'], ['atencion', 'A la atención'], ['enf', 'Solo a la enfermedad'], ['nose', 'Todavía no se sabe']]) },
      { name: 'dano', id: 'sgEvD', label: '¿Qué le pasó al paciente?', type: 'select', options: ops([['', 'Elegir'], ['nollego', 'No le llegó: se detuvo antes'], ['sin', 'Le llegó y no le hizo daño'], ['leve', 'Daño que no alargó su estancia'], ['mod', 'Alargó su estancia o dejó discapacidad al alta'], ['grave', 'Murió, o perdió una función o una extremidad']]) },
      { name: 'riesgo', id: 'sgEvR', label: 'Si se repite, ¿podría matar o dejar secuela grave?', type: 'select', options: ops([['', 'Elegir'], ['no', 'Es poco probable'], ['si', 'Sí, es probable']]) },
      { name: 'lista', id: 'sgEvL', label: 'Es uno de estos: cirugía en sitio o paciente equivocado, muerte materna, suicidio, violencia sexual, maltrato u homicidio, enfermedad transmitida por transfusión o trasplante, entrega equivocada de un menor o de un cadáver', type: 'checkbox' }
    ],
    compute: v => {
      const { causa, dano, riesgo } = v;
      if (!causa || !dano || !riesgo) return null;
      const centinela = !!v.lista || (causa !== 'enf' && (dano === 'grave' || riesgo === 'si'));
      if (centinela) return { nivel: 'centinela', titulo: 'Trátalo como evento centinela', color: C_ROJO, detalle: [
        ...(causa === 'nose' ? ['Aún no se sabe la causa: eso es justo lo que hay que investigar.'] : []),
        ...(dano === 'nollego' || dano === 'sin' ? ['No hubo daño, pero la próxima vez puede matar.'] : ['Primero atender al paciente y avisar al responsable.']),
        'Guardar el material que se usó.', 'Hablar con el paciente o su familia.', 'Reportar hoy.', 'En México: análisis causa raíz en un máximo de 45 días.'] };
      if (causa === 'enf') return { nivel: 'no', titulo: 'Parece una complicación de la enfermedad', color: C_AZUL, detalle: ['No cuenta como evento adverso.', 'Pregúntate si algo de la atención pudo evitarlo. Si tienes duda, repórtalo.'] };
      if (dano === 'nollego' || dano === 'sin') return { nivel: 'cuasi', titulo: 'Cuasifalla', color: C_VERDE, detalle: ['Reportarla: la próxima vez puede no detenerse.', 'Anotar qué la detuvo. Eso es lo que hay que reforzar.', ...(dano === 'sin' ? ['Como sí le llegó, vigilar al paciente y decírselo.'] : [])] };
      return { nivel: 'adverso', titulo: 'Evento adverso', color: C_AMBAR, detalle: ['Atender el daño y avisar al responsable.', 'Decírselo al paciente.', 'Anotar los hechos en el expediente.', 'Reportarlo por el sistema de tu hospital.', ...(dano === 'leve' ? ['La definición mexicana pide que alargue la estancia o deje discapacidad. Repórtalo igual.'] : [])] };
    },
    format: r => formatear(r, 'Definiciones y plazo del acuerdo mexicano de 2023. En otro país los nombres y los plazos cambian.')
  },
  {
    key: 'segFuera',
    title: 'Tiempo fuera antes de un procedimiento',
    accent: '#a0622d',
    subtitle: 'Punciones, catéteres, sondas, transfusión',
    fields: [
      { type: 'note', text: 'En voz alta, con todos presentes y antes de abrir el equipo.' },
      ...FUERA.map(([name, label], i) => ({ name, id: 'sgFu' + i, label, type: 'checkbox' }))
    ],
    compute: v => {
      const f = FUERA.filter(([k]) => !v[k]);
      if (!f.length) return { nivel: 'listo', faltan: 0, titulo: 'Pueden empezar', color: C_VERDE, detalle: ['Los ocho puntos están completos.'] };
      const alto = f.some(([k]) => k === 'pac' || k === 'proc' || k === 'lado');
      return { nivel: alto ? 'parar' : 'falta', faltan: f.length, titulo: alto ? 'No empezar todavía' : `Falta${f.length > 1 ? 'n' : ''} ${f.length}`, color: alto ? C_ROJO : C_AMBAR, detalle: f.map(x => x[2]) };
    },
    format: r => formatear(r, 'Lista propia, basada en el tiempo fuera que México exige fuera del quirófano. No sustituye la de tu hospital. En una urgencia vital se atiende primero.')
  },
  {
    key: 'segTasa',
    title: 'Tasa por 1000 días-paciente',
    accent: '#3d5a73',
    subtitle: 'Caídas, úlceras, infecciones',
    incompleteMsg: 'Anota los eventos y los días-paciente.',
    fields: [
      { type: 'note', text: '<strong>Días-paciente:</strong> suma de los pacientes que hubo cada día. 30 camas llenas por 30 días son 900.' },
      { row: 'a', name: 'e1', id: 'sgTaE', label: 'Eventos', type: 'number', min: 0, step: 1, placeholder: 'p. ej. 4' },
      { row: 'a', name: 'd1', id: 'sgTaD', label: 'Días-paciente', type: 'number', min: 1, step: 1, placeholder: 'p. ej. 900' },
      { type: 'note', text: '<strong>Otro mes u otro piso</strong> (opcional)' },
      { row: 'b', name: 'e2', id: 'sgTaF', label: 'Eventos', type: 'number', min: 0, step: 1, required: false },
      { row: 'b', name: 'd2', id: 'sgTaG', label: 'Días-paciente', type: 'number', min: 1, step: 1, required: false }
    ],
    compute: v => {
      const e1 = num(v.e1), d1 = num(v.d1), e2 = num(v.e2), d2 = num(v.d2);
      if (e1 == null || d1 == null) return null;
      if (e1 < 0 || d1 <= 0 || (e2 != null && e2 < 0) || (d2 != null && d2 <= 0)) return revisa('Revisa los números', 'Los eventos van de 0 en adelante y los días deben ser más de 0.');
      if ((e2 == null) !== (d2 == null)) return revisa('Falta un dato', 'Para comparar, anota eventos y días-paciente, o deja los dos vacíos.');
      const t1 = e1 / d1 * 1000, det = [`${e1} ÷ ${d1} × 1000 = <strong>${r1(t1)}</strong>.`];
      let t2 = null;
      if (e2 != null) {
        t2 = e2 / d2 * 1000;
        det.push(`El otro: ${e2} ÷ ${d2} × 1000 = <strong>${r1(t2)}</strong>.`, 'Dos cifras no prueban un cambio. Sigue varios meses en una gráfica.');
      }
      if (e1 < 5 || (e2 != null && e2 < 5)) det.push('Hay pocos eventos: uno más o uno menos cambia mucho la tasa.');
      return { nivel: 'tasa', t1, t2, titulo: `${r1(t1)} por cada 1000 días-paciente`, color: C_AZUL, detalle: det };
    },
    format: r => formatear(r, 'Como referencia, la OMS reporta de 3 a 5 caídas por cada 1000 días-cama. Para catéteres y sondas se usan días-dispositivo, no días-paciente.')
  },
  {
    key: 'segRacha',
    title: '¿Mejoró o fue suerte?',
    accent: '#3f6b52',
    subtitle: 'Reglas de la gráfica en el tiempo',
    incompleteMsg: 'Escribe tus mediciones en orden.',
    fields: [
      { name: 'xs', id: 'sgRaX', label: 'Mediciones, de la más vieja a la más nueva', type: 'text', placeholder: '62, 55, 66, 58, 64, 52...' },
      { type: 'note', text: 'Sepáralas con coma o espacio. Usa punto para los decimales.' },
      { name: 'dir', id: 'sgRaD', label: 'Lo bueno es que', type: 'select', options: ops([['', 'Elegir'], ['sube', 'Suba'], ['baja', 'Baje']]) }
    ],
    compute: v => {
      const t = String(v.xs ?? '').trim();
      if (!t || !v.dir) return null;
      const partes = t.split(/[\s,;]+/).filter(Boolean), xs = partes.map(Number);
      if (xs.some(x => !Number.isFinite(x))) return revisa('Hay algo que no es un número', 'Escribe solo números separados por coma o espacio, sin el signo %.');
      const a = analizarSerie(xs);
      if (a.n < 10) return revisa('Faltan mediciones', `Se necesitan al menos 10 que no caigan en la mediana. Tienes ${a.n}.`);
      const larga = a.racha > a.maxRacha, pocos = a.cruces < a.minCruces;
      const mitad = Math.floor(xs.length / 2), prom = ys => ys.reduce((p, c) => p + c, 0) / ys.length;
      const dif = prom(xs.slice(-mitad)) - prom(xs.slice(0, mitad));
      const det = [`Mediana: ${r1(a.mediana)}.`, `Racha más larga del mismo lado: ${a.racha}. Por azar, hasta ${a.maxRacha}.`, `Veces que cruza la mediana: ${a.cruces}. Por azar, al menos ${a.minCruces}.`];
      if (!larga && !pocos) return { nivel: 'azar', ...a, titulo: 'No hay señal de cambio', color: C_AZUL, detalle: [...det, 'Es el sube y baja de siempre. Sigue midiendo o prueba otro cambio.'] };
      const bien = dif !== 0 && (dif > 0) === (v.dir === 'sube');
      return { nivel: bien ? 'mejora' : 'empeora', ...a, titulo: bien ? 'Hay un cambio, y va hacia donde quieres' : 'Hay un cambio, pero no hacia donde quieres', color: bien ? C_VERDE : C_ROJO, detalle: [...det, 'La regla dice que algo cambió. No dice qué lo causó: revisa qué más pasó en esas fechas.'] };
    },
    format: r => formatear(r, 'Reglas de Anhøj y Olesen, 2014. El rumbo compara el promedio de la primera mitad con el de la segunda.')
  },
  {
    key: 'segMeta',
    title: 'Escribir el objetivo de mejora',
    accent: '#5a4a7a',
    subtitle: 'En una frase',
    incompleteMsg: 'Completa qué, dónde, los dos porcentajes y la fecha.',
    fields: [
      { name: 'que', id: 'sgMeQ', label: 'Qué se va a medir', type: 'text', placeholder: 'el lavado de manos antes de tocar al paciente' },
      { name: 'donde', id: 'sgMeD', label: 'Dónde', type: 'text', placeholder: 'medicina interna' },
      { row: 'm', name: 'de', id: 'sgMeA', label: 'Hoy (%)', type: 'number', min: 0, max: 100, step: 1, placeholder: 'p. ej. 40' },
      { row: 'm', name: 'a', id: 'sgMeB', label: 'Meta (%)', type: 'number', min: 0, max: 100, step: 1, placeholder: 'p. ej. 70' },
      { name: 'fecha', id: 'sgMeF', label: 'Para cuándo', type: 'text', placeholder: '30 de junio' },
      { name: 'quien', id: 'sgMeR', label: 'Quién seguirá cuando rotes', type: 'text', required: false }
    ],
    compute: v => {
      const q = limpio(v.que), d = limpio(v.donde), f = limpio(v.fecha), r = limpio(v.quien), a = num(v.de), b = num(v.a);
      if (!q || !d || !f || a == null || b == null) return null;
      if (a < 0 || a > 100 || b < 0 || b > 100) return revisa('Revisa los porcentajes', 'Van de 0 a 100.');
      if (a === b) return revisa('La meta es igual a lo que ya tienes', 'Cambia uno de los dos números.');
      const frase = `${b > a ? 'Subir' : 'Bajar'} ${q} en ${d}, de ${a} a ${b} %, para el ${f}.`;
      const det = [`«${frase}»`];
      if (b === 0 || b === 100) det.push('0 o 100 % casi nunca se logra. Pon una meta que se pueda alcanzar.');
      if (!/\d/.test(f)) det.push('Pon una fecha exacta.');
      if (!r) det.push('Falta decir quién seguirá cuando rotes.');
      const listo = det.length === 1;
      det.push(listo ? `Después seguirá: ${r}.` : 'Corrige eso y luego prueba el cambio en un solo turno.');
      return { nivel: listo ? 'listo' : 'incompleto', frase, titulo: listo ? 'Objetivo listo' : 'Casi listo', color: listo ? C_VERDE : C_AMBAR, detalle: det };
    },
    format: r => formatear(r, 'Específico, medible, alcanzable, realista y con fecha. No escribas datos de pacientes.')
  }
];
