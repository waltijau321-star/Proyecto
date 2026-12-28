// topics/razonamiento-clinico/calculators.js - resumen del caso, umbral de tratamiento, pausa diagnóstica y red de seguridad.
// Fuentes: ver bibliografia[] de content.js. razResumen: [2, 5]. razUmbral: [21]. razPausa: [11, 29]. razRed: [17].
// Las dos listas no tienen puntaje validado: solo señalan lo que falta.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#4a5a8a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));
const revisa = (titulo, d) => ({ nivel: 'revisar', titulo, color: C_AMBAR, detalle: [d] });
const pc = x => `${Math.round(x * 100)} %`;
// El texto lo escribe el usuario y acaba en innerHTML: se escapa siempre.
const limpio = x => String(x ?? '').trim().replace(/[.,;\s]+$/, '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const post = (p, lr) => (lr === Infinity ? 1 : (p * lr) / (1 - p + p * lr));

const PAUSA = [
  ['favor', '¿Puedo decir qué datos apoyan mi diagnóstico?', 'Decir qué datos lo apoyan.'],
  ['contra', '¿Busqué qué dato lo contradice?', 'Buscar el dato que no encaja.'],
  ['falta', '¿Revisé qué debería estar y no está?', 'Revisar qué debería tener el paciente si fuera cierto.'],
  ['otra', '¿Pensé al menos otras dos causas?', 'Nombrar otras dos causas.'],
  ['grave', '¿Descarté la causa más grave con un dato?', 'Descartar la causa más grave con un dato concreto.'],
  ['propio', '¿Interrogué y exploré yo mismo?', 'Interrogar y explorar de nuevo, sin la etiqueta anterior.'],
  ['paciente', '¿Pregunté al paciente o a la familia qué les preocupa?', 'Preguntar al paciente o a su familia qué les preocupa.']
];
const RED = [
  ['duda', 'Le dije qué creo que tiene y qué no es seguro', 'Decir qué es lo más probable y qué no es seguro.'],
  ['evol', 'Sabe cómo debería evolucionar', 'Explicar qué debe pasar si todo va bien.'],
  ['signos', 'Sabe qué signos concretos vigilar', 'Dar signos concretos, no «si se siente mal».'],
  ['tiempo', 'Sabe en cuánto tiempo volver si no mejora', 'Poner un plazo para volver.'],
  ['lugar', 'Sabe a dónde ir y puede llegar', 'Acordar a dónde ir y confirmar que puede llegar.'],
  ['escrito', 'Lo lleva por escrito y lo repitió con sus palabras', 'Darlo por escrito y pedir que lo repita.'],
  ['nota', 'Lo anoté en el expediente', 'Anotarlo en el expediente.']
];
const revisar = (LISTA, v) => LISTA.filter(([k]) => !v[k]).map(x => x[2]);

export const calculators = [
  {
    key: 'razResumen',
    title: 'Resumen del caso en una frase',
    accent: '#6b3f6e',
    subtitle: 'Para el pase de visita',
    incompleteMsg: 'Escribe quién es, elige el tiempo y anota el síndrome.',
    fields: [
      { type: 'note', text: 'No escribas nombre ni número de expediente.' },
      { name: 'quien', id: 'rzReQ', label: 'Quién es: edad y riesgos', type: 'text', placeholder: 'Hombre de 58 años con diabetes' },
      { name: 'tiempo', id: 'rzReT', label: 'Desde cuándo', type: 'select', options: ops([['', 'Elegir'], ['de inicio súbito', 'Súbito'], ['de horas a días', 'Agudo: horas a días'], ['de semanas', 'Subagudo: semanas'], ['de meses o años', 'Crónico: meses o años'], ['que va y viene', 'Intermitente']]) },
      { name: 'sindrome', id: 'rzReS', label: 'Síndrome, no diagnóstico', type: 'text', placeholder: 'dolor torácico opresivo' },
      { name: 'favor', id: 'rzReF', label: 'Datos clave que sí tiene', type: 'text', placeholder: 'diaforesis e irradiación al brazo', required: false },
      { name: 'contra', id: 'rzReC', label: 'Datos importantes que no tiene', type: 'text', placeholder: 'fiebre ni dolor al palpar', required: false }
    ],
    compute: v => {
      const q = limpio(v.quien), s = limpio(v.sindrome), f = limpio(v.favor), c = limpio(v.contra);
      if (!q || !s || !v.tiempo) return null;
      const frase = `${q}, con ${s} ${v.tiempo}${f ? `, con ${f}` : ''}${c ? `, sin ${c}` : ''}.`;
      const n = frase.split(/\s+/).length;
      const det = [`«${frase}»`];
      if (!/\d/.test(q)) det.push('Falta la edad.');
      if (!f) det.push('Agrega uno o dos datos que separen un diagnóstico de otro.');
      if (!c) det.push('Agrega un dato que no tiene y que baje otra causa.');
      if (n > 40) det.push(`Tiene ${n} palabras. Intenta con menos de 40.`);
      const listo = det.length === 1;
      if (listo) det.push('Dila en voz alta. ¿Un compañero podría proponer tres causas con ella?');
      return { nivel: listo ? 'listo' : 'incompleto', n, frase, titulo: listo ? 'Lista para presentar' : 'Se puede mejorar', color: listo ? C_VERDE : C_AMBAR, detalle: det };
    },
    format: r => formatear(r, 'El límite de 40 palabras es una guía práctica, no una regla publicada.')
  },
  {
    key: 'razUmbral',
    title: '¿Trato, pido la prueba o espero?',
    accent: '#a0622d',
    subtitle: 'Umbral de tratamiento',
    incompleteMsg: 'Anota la probabilidad y elige el balance entre ayuda y daño.',
    fields: [
      { name: 'p', id: 'rzUmP', label: 'Probabilidad de la enfermedad (%)', type: 'number', min: 1, max: 99, step: 1, placeholder: 'p. ej. 15' },
      { name: 'bal', id: 'rzUmB', label: 'Si está enfermo, tratar ayuda...', type: 'select', options: ops([['', 'Elegir'], ['9', 'Muchísimo más de lo que daña (9 a 1)'], ['4', 'Mucho más de lo que daña (4 a 1)'], ['1', 'Igual que lo que daña (1 a 1)'], ['0.25', 'Menos de lo que daña (1 a 4)']]) },
      { type: 'note', text: '<strong>Si hay una prueba disponible</strong> (opcional)' },
      { row: 's', name: 'se', id: 'rzUmS', label: 'Sensibilidad (%)', type: 'number', min: 0, max: 100, step: 1, placeholder: 'p. ej. 90', required: false },
      { row: 's', name: 'es', id: 'rzUmE', label: 'Especificidad (%)', type: 'number', min: 0, max: 100, step: 1, placeholder: 'p. ej. 85', required: false }
    ],
    compute: v => {
      const p = num(v.p), b = num(v.bal), se = num(v.se), es = num(v.es);
      if (p == null || b == null) return null;
      if (p <= 0 || p >= 100) return revisa('Revisa la probabilidad', 'Va de más de 0 a menos de 100 %.');
      if ((se == null) !== (es == null)) return revisa('Falta un dato de la prueba', 'Anota sensibilidad y especificidad, o deja las dos vacías.');
      const T = 1 / (1 + b), q = p / 100, sobre = q >= T;
      const base = [`Conviene tratar desde ${pc(T)} de probabilidad.`, `Tu sospecha es de ${p} %.`];
      if (se == null) return { nivel: sobre ? 'tratar' : 'esperar', T, titulo: sobre ? 'Sin prueba: tratar' : 'Sin prueba: no tratar todavía', color: sobre ? C_VERDE : C_AMBAR, detalle: [...base, sobre ? 'Tu sospecha ya alcanza el umbral.' : 'Buscar más datos: volver a explorar, esperar o pedir una prueba.'] };
      if (se < 0 || se > 100 || es < 0 || es > 100) return revisa('Revisa los porcentajes', 'Van de 0 a 100.');
      if (se + es <= 100) return revisa('Esa prueba no distingue', 'Si sensibilidad y especificidad suman 100 o menos, no ayuda.');
      const s = se / 100, e = es / 100;
      const pos = post(q, e === 1 ? Infinity : s / (1 - e)), neg = post(q, (1 - s) / e);
      const det = [...base, `Con la prueba positiva: ${pc(pos)}. Con la negativa: ${pc(neg)}.`];
      if (pos >= T && neg < T) return { nivel: 'probar', T, pos, neg, titulo: 'La prueba decide: pedirla', color: C_AZUL, detalle: [...det, 'Positiva: tratar. Negativa: no tratar.'] };
      if (sobre) return { nivel: 'tratar', T, pos, neg, titulo: 'Tratar: la prueba no lo cambia', color: C_VERDE, detalle: [...det, 'Aun negativa, seguirías por arriba del umbral.'] };
      return { nivel: 'esperar', T, pos, neg, titulo: 'No tratar: la prueba no lo cambia', color: C_AMBAR, detalle: [...det, 'Aun positiva, no alcanzaría el umbral. Pensar en otra causa o en una prueba mejor.'] };
    },
    format: r => formatear(r, 'Es un modelo para pensar, no una orden. No cuenta el riesgo ni el costo de la prueba. El balance lo decides con el paciente.')
  },
  {
    key: 'razPausa',
    title: 'Pausa diagnóstica',
    accent: '#3f6b52',
    subtitle: 'Dos minutos antes de cerrar',
    incompleteMsg: 'Elige cómo va el paciente.',
    fields: [
      { name: 'va', id: 'rzPaV', label: '¿Cómo va el paciente?', type: 'select', options: ops([['', 'Elegir'], ['bien', 'Como esperaba'], ['mal', 'No mejora, regresó o algo no cuadra']]) },
      ...PAUSA.map(([name, label], i) => ({ name, id: 'rzPa' + i, label, type: 'checkbox' }))
    ],
    compute: v => {
      if (!v.va) return null;
      const f = revisar(PAUSA, v), mal = v.va === 'mal';
      if (!f.length) return { nivel: mal ? 'reabrir' : 'completa', faltan: 0, titulo: mal ? 'Revisión completa, y no cuadra: pedir otra opinión' : 'Revisión completa', color: mal ? C_ROJO : C_VERDE, detalle: mal ? ['Presentar el caso a alguien que no lo conozca, sin decirle tu diagnóstico.', 'Repasar fármacos y resultados pendientes.'] : ['Seguir con el plan.', 'Fijar una fecha para volver a revisarlo.'] };
      return { nivel: mal ? 'reabrir' : 'faltan', faltan: f.length, titulo: mal ? 'Reabrir el diagnóstico' : f.length === 1 ? 'Falta un punto' : `Faltan ${f.length} puntos`, color: mal ? C_ROJO : C_AMBAR, detalle: f };
    },
    format: r => formatear(r, 'Lista de apoyo sin puntaje validado. Ayuda más en los casos difíciles.')
  },
  {
    key: 'razRed',
    title: 'Red de seguridad al alta',
    accent: '#2f6f73',
    subtitle: 'Cuando el diagnóstico no es seguro',
    incompleteMsg: 'Elige si puede irse a casa.',
    fields: [
      { name: 'alta', id: 'rzRdA', label: '¿Es seguro que se vaya a casa?', type: 'select', options: ops([['', 'Elegir'], ['si', 'Sí, está estable'], ['no', 'No estoy convencido']]) },
      ...RED.map(([name, label], i) => ({ name, id: 'rzRd' + i, label, type: 'checkbox' }))
    ],
    compute: v => {
      if (!v.alta) return null;
      if (v.alta === 'no') return { nivel: 'no-alta', titulo: 'No darlo de alta todavía', color: C_ROJO, detalle: ['La red de seguridad no reemplaza la observación.', 'Volver a explorar en unas horas o pedir otra opinión.'] };
      const f = revisar(RED, v);
      return f.length ? { nivel: 'faltan', faltan: f.length, titulo: f.length === 1 ? 'Falta un punto' : `Faltan ${f.length} puntos`, color: C_AMBAR, detalle: f } : { nivel: 'completa', faltan: 0, titulo: 'Red de seguridad completa', color: C_VERDE, detalle: ['El paciente sabe qué vigilar, cuándo y a dónde ir.', 'Revisar quién verá los resultados pendientes.'] };
    },
    format: r => formatear(r, 'Lista de apoyo sin puntaje validado.')
  }
];
