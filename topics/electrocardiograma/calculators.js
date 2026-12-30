// topics/electrocardiograma/calculators.js - frecuencia, eje, QT corregido, ST elevado, infarto con rama izquierda e hipertrofia.
// Fuentes: ver bibliografia[] de content.js. ecgFrec y ecgEje: [1]. ecgQtc: [8], [33], [35], [43]. ecgSt: [15], [16]. ecgRama: [24], [15]. ecgHvi: [29], [30].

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
const SEXO = ops([['', 'Elegir'], ['h', 'Hombre'], ['m', 'Mujer']]);

export function qtCorregido(qt, fc) {
  const rr = 60 / fc;
  return { bazett: qt / Math.sqrt(rr), fridericia: qt / Math.cbrt(rr), hodges: qt + 1.75 * (fc - 60) };
}

export const calculators = [
  {
    key: 'ecgFrec',
    title: 'Frecuencia en el ECG',
    accent: '#3d5a73',
    subtitle: 'Con cuadros o contando latidos',
    incompleteMsg: 'Elige el método y escribe el número.',
    fields: [
      { name: 'modo', id: 'ecFrM', label: '¿Qué contaste?', type: 'select', options: ops([['', 'Elegir'], ['grande', 'Cuadros grandes entre dos R'], ['chico', 'Cuadros chicos entre dos R'], ['diez', 'QRS en 10 segundos (ritmo irregular)']]) },
      { name: 'n', id: 'ecFrN', label: 'Número', type: 'number', min: 0, step: 0.1 },
      { name: 'vel', id: 'ecFrV', label: 'Velocidad del papel', type: 'select', options: ops([['25', '25 mm/s (la habitual)'], ['50', '50 mm/s']]) }
    ],
    compute: v => {
      const n = num(v.n), modo = v.modo;
      if (!modo || n == null || n <= 0) return null;
      const k = String(v.vel) === '50' && modo !== 'diez' ? 2 : 1;
      const fc = Math.round((modo === 'grande' ? 300 / n : modo === 'chico' ? 1500 / n : n * 6) * k);
      if (fc < 15 || fc > 350) return revisa('Revisa el número', `Saldría una frecuencia de ${fc}. ¿Contaste el tipo de cuadro que elegiste?`);
      const medio = modo === 'diez' ? 'Es un promedio: sirve aunque el ritmo sea irregular.' : 'Solo vale si el ritmo es regular.';
      if (fc > 100) return { nivel: 'alta', fc, titulo: `${fc} por minuto: taquicardia`, color: C_ROJO, detalle: ['Mira el ancho del QRS y si es regular.', '¿Hipotensión, dolor, síncope o confusión? Es una urgencia.', medio] };
      if (fc < 60) return { nivel: 'baja', fc, titulo: `${fc} por minuto: bradicardia`, color: C_AMBAR, detalle: ['Marca las P: ¿alguna no pasa?', 'Pregunta por betabloqueadores, digoxina y potasio.', 'Sin síntomas puede ser normal en jóvenes y durante el sueño.', medio] };
      return { nivel: 'normal', fc, titulo: `${fc} por minuto`, color: C_VERDE, detalle: ['Entre 60 y 100.', medio] };
    },
    format: r => formatear(r, 'Meek y Morris, 2002.')
  },
  {
    key: 'ecgEje',
    title: 'Eje eléctrico',
    accent: '#4a5a8a',
    subtitle: 'Con I, II y III',
    incompleteMsg: 'Contesta las tres derivaciones.',
    fields: [
      { type: 'note', text: 'Positivo: el QRS sube más de lo que baja.' },
      ...[['d1', 'I'], ['d2', 'II'], ['d3', 'III']].map(([name, l], i) => ({ name, id: 'ecEj' + i, label: `QRS en ${l}`, type: 'select', options: ops([['', 'Elegir'], ['p', 'Positivo'], ['n', 'Negativo']]) }))
    ],
    compute: v => {
      const { d1, d2, d3 } = v;
      if (!d1 || !d2 || !d3) return null;
      // II = I + III: si I y III van para el mismo lado, II no puede ir al contrario.
      if (d1 === d3 && d2 !== d1) return revisa('Esa combinación no puede ser', 'II es la suma de I y III. Si las dos van hacia el mismo lado, II también. Vuelve a mirar el trazo.');
      if (d1 === 'p' && d2 === 'p') return { nivel: 'normal', titulo: 'Eje normal', color: C_VERDE, detalle: ['Entre -30° y 90°.', 'Compáralo con el anterior: que haya cambiado también importa.'] };
      if (d1 === 'p') return { nivel: 'izquierdo', titulo: 'Eje a la izquierda', color: C_AMBAR, detalle: ['Más allá de -30°.', 'QRS angosto con rS en II, III y aVF: hemibloqueo anterior.', 'Q en II, III y aVF: infarto inferior previo.'] };
      if (d3 === 'p') return { nivel: 'derecho', titulo: 'Eje a la derecha', color: C_AZUL, detalle: ['Más de 90°.', 'Descarta brazos cambiados: ¿aVR está positiva?', 'Ventrículo derecho cargado: embolia, hipertensión pulmonar, enfermedad pulmonar.', 'Hemibloqueo posterior, solo si no hay otra causa.'] };
      return { nivel: 'extremo', titulo: 'Eje extremo', color: C_ROJO, detalle: ['Entre -90° y 180°.', 'Con QRS ancho y rápido apoya taquicardia ventricular.', 'También marcapasos, potasio muy alto o cables cambiados.'] };
    },
    format: r => formatear(r, 'Meek y Morris, 2002. Si I o II sube y baja lo mismo, el eje está en el límite.')
  },
  {
    key: 'ecgQtc',
    title: 'QT corregido',
    accent: '#8a3d5a',
    subtitle: 'Bazett, Fridericia y Hodges',
    incompleteMsg: 'Escribe QT, frecuencia y QRS, y elige el sexo.',
    fields: [
      { name: 'qt', id: 'ecQtQ', label: 'QT medido (ms)', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'fc', id: 'ecQtF', label: 'Frecuencia (por minuto)', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'qrs', id: 'ecQtR', label: 'QRS (ms)', type: 'number', min: 0, step: 1, row: 'b' },
      { name: 'sexo', id: 'ecQtS', label: 'Sexo', type: 'select', options: SEXO, row: 'b' }
    ],
    compute: v => {
      const qt = num(v.qt), fc = num(v.fc), qrs = num(v.qrs), sexo = v.sexo;
      if (qt == null || fc == null || qrs == null || !sexo) return null;
      if (qt < 150 || qt > 900) return revisa('Revisa el QT', 'Va en milisegundos. Un cuadrito son 40 ms.');
      if (fc < 20 || fc > 250) return revisa('Revisa la frecuencia', 'Escribe latidos por minuto.');
      if (qrs < 40 || qrs > 300 || qrs >= qt) return revisa('Revisa el QRS', 'Va en milisegundos y es más corto que el QT.');
      const c = qtCorregido(qt, fc), ancho = qrs >= 120, resta = ancho ? qrs - 100 : 0;
      const [b, f, h] = [c.bazett, c.fridericia, c.hodges].map(x => Math.round(x - resta));
      const [normal, corte] = sexo === 'h' ? [450, 470] : [460, 480];
      const detalle = [`Fridericia ${f} ms · Hodges ${h} ms · Bazett ${b} ms.`];
      if (ancho) detalle.push(`Ya se restaron ${resta} ms por el QRS ancho. Es una estimación.`);
      if (fc > 100) detalle.push('Con frecuencia alta, Bazett exagera.');
      if (fc < 50) detalle.push('Con frecuencia muy baja las fórmulas se separan: repetir cuando suba.');
      const base = { qtc: f, bazett: b, hodges: h };
      if (f > 500) return { ...base, nivel: 'peligro', titulo: `QTc ${f} ms: riesgo alto`, color: C_ROJO, detalle: [...detalle, 'Suspender el fármaco que lo alarga.', 'Potasio, magnesio y calcio. Monitor.', 'Torsade: magnesio intravenoso.'] };
      if (f >= corte) return { ...base, nivel: 'largo', titulo: `QTc ${f} ms: largo`, color: C_AMBAR, detalle: [...detalle, 'Revisar fármacos, potasio y magnesio.', 'Repetir. Si sigue en 480 o más sin otra causa, estudiar QT largo congénito.'] };
      if (f >= normal) return { ...base, nivel: 'prolongado', titulo: `QTc ${f} ms: prolongado`, color: C_AMBAR, detalle: [...detalle, 'Revisar fármacos, potasio, magnesio y calcio.', 'No sumar otro fármaco que lo alargue sin repetir el trazo.'] };
      if (Math.max(b, h) >= normal) return { ...base, nivel: 'limite', titulo: `QTc ${f} ms: las fórmulas no coinciden`, color: C_AMBAR, detalle: [...detalle, `Al menos una llega a ${normal} ms. Repetir con frecuencia más cercana a 60.`] };
      if (f < 340) return { ...base, nivel: 'corto', titulo: `QTc ${f} ms: corto`, color: C_AMBAR, detalle: [...detalle, 'Volver a medir y pedir calcio.'] };
      return { ...base, nivel: 'normal', titulo: `QTc ${f} ms: normal`, color: C_VERDE, detalle };
    },
    format: r => formatear(r, 'El título usa Fridericia. Prolongado desde 450 ms (hombres) y 460 (mujeres); largo desde 470 y 480; riesgo alto con más de 500. En fibrilación auricular, promediar varios latidos.')
  },
  {
    key: 'ecgSt',
    title: '¿El ST está elevado?',
    accent: '#8c2e3a',
    subtitle: 'Cortes en el punto J',
    incompleteMsg: 'Contesta sexo, edad y dónde lo ves.',
    fields: [
      { name: 'sexo', id: 'ecStS', label: 'Sexo', type: 'select', options: SEXO, row: 'a' },
      { name: 'edad', id: 'ecStE', label: 'Edad (años)', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'zona', id: 'ecStZ', label: '¿Dónde está elevado, en al menos dos vecinas?', type: 'select', options: ops([['', 'Elegir'], ['v23', 'V2 y V3'], ['inf', 'II, III y aVF'], ['lat', 'I, aVL, V5 o V6'], ['otra', 'V1 y V2, o V4 con V3 o V5'], ['no', 'En ninguna']]) },
      { name: 'mm', id: 'ecStM', label: 'Milímetros de elevación (en la menor de las dos)', type: 'number', min: 0, step: 0.5, required: false },
      { name: 'dolor', id: 'ecStD', label: 'Tiene dolor de pecho o síntomas de isquemia', type: 'checkbox' },
      { name: 'rama', id: 'ecStR', label: 'Bloqueo de rama o marcapasos', type: 'checkbox' },
      { name: 'hvi', id: 'ecStH', label: 'Hipertrofia del ventrículo izquierdo', type: 'checkbox' },
      { name: 'post', id: 'ecStP', label: 'ST descendido en V1 a V3 o V4', type: 'checkbox' },
      { name: 'seis', id: 'ecStX', label: 'ST descendido 1 mm o más en 6 derivaciones, con aVR o V1 elevada', type: 'checkbox' }
    ],
    compute: v => {
      const edad = num(v.edad), mm = num(v.mm), { sexo, zona } = v;
      if (!sexo || edad == null || !zona) return null;
      if (edad < 18 || edad > 115) return revisa('Revisa la edad', 'Los cortes son para adultos.');
      if (zona !== 'no' && mm == null) return revisa('Faltan los milímetros', 'Mídelos en el punto J, no en la punta de la T.');
      if (mm != null && (mm < 0 || mm > 20)) return revisa('Revisa los milímetros', 'Un cuadrito de alto es 1 mm.');
      const corte = zona === 'v23' ? (sexo === 'm' ? 1.5 : edad < 40 ? 2.5 : 2) : 1;
      const cumple = zona !== 'no' && mm >= corte;
      if (v.rama) return { nivel: v.dolor ? 'rama' : 'ramaSin', titulo: v.dolor ? 'Los cortes no sirven: decide por la sospecha' : 'Con este QRS los cortes no aplican', color: v.dolor ? C_ROJO : C_AZUL, detalle: v.dolor ? ['Si la sospecha es alta, se maneja como infarto con ST elevado.', 'Con rama izquierda, usa la otra herramienta.', 'Pedir ecocardiograma no debe retrasar la reperfusión.'] : ['Compara con el ECG previo.'] };
      if (cumple && v.hvi) return { nivel: 'hvi', corte, titulo: 'Llega al corte, pero hay hipertrofia', color: v.dolor ? C_ROJO : C_AMBAR, detalle: ['El corte no está pensado para la hipertrofia.', v.dolor ? 'Con dolor: llamar a hemodinamia, comparar con el previo y repetir.' : 'Comparar con el previo.'] };
      const extra = [];
      if (v.post) extra.push('ST descendido en V1 a V4: tomar V7 a V9. Puede ser un infarto posterior.');
      if (v.seis) extra.push('Descenso difuso con aVR: tronco o varios vasos, o un corazón que pide más de lo que recibe.');
      if (zona === 'inf' && mm > 0) extra.push('Tomar V3R y V4R.');
      if (cumple) return { nivel: v.dolor ? 'si' : 'siSin', corte, titulo: v.dolor ? 'Cumple: activar la reperfusión' : 'Llega al corte, sin síntomas', color: v.dolor ? C_ROJO : C_AMBAR, detalle: [`Corte para este caso: ${corte} mm.`, ...(v.dolor ? ['No esperar la troponina.'] : ['Preguntar otra vez por molestias, disnea o sudor.', 'Comparar con el previo. Pensar en pericarditis o repolarización temprana.']), ...extra] };
      if (v.dolor && (v.post || v.seis)) return { nivel: 'equivalente', corte, titulo: 'No llega al corte, pero es una alarma', color: C_ROJO, detalle: [...extra, 'Llamar a hemodinamia ahora.'] };
      return { nivel: v.dolor ? 'noDolor' : 'no', corte, titulo: 'No llega al corte', color: v.dolor ? C_AMBAR : C_VERDE, detalle: [...(zona !== 'no' ? [`Corte para este caso: ${corte} mm.`] : []), ...(v.dolor ? ['Esto no descarta infarto.', 'Buscar T hiperagudas, de Winter y Wellens.', 'Si el dolor sigue, repetir el ECG y hablar con hemodinamia.'] : ['Comparar con el previo.']), ...extra] };
    },
    format: r => formatear(r, 'Cortes de la guía europea de 2023 y la estadounidense de 2025.')
  },
  {
    key: 'ecgRama',
    title: 'Infarto con bloqueo de rama izquierda',
    accent: '#5a4a7a',
    subtitle: 'Algoritmo BARCELONA',
    fields: [
      { type: 'note', text: 'Solo para bloqueo de rama izquierda con dolor de pecho.' },
      { name: 'conc', id: 'ecRaC', label: 'ST movido 1 mm o más hacia el mismo lado que el QRS, en cualquier derivación', type: 'checkbox' },
      { name: 'peq', id: 'ecRaP', label: 'ST movido 1 mm o más al lado contrario, donde el QRS mide 6 mm o menos', type: 'checkbox' },
      { name: 'alta', id: 'ecRaA', label: 'La sospecha es alta: dolor típico que sigue, sudor o choque', type: 'checkbox' }
    ],
    compute: v => {
      const pos = !!(v.conc || v.peq);
      if (pos) return { nivel: 'positivo', titulo: 'Positivo: tratar como infarto', color: C_ROJO, detalle: ['Llamar a hemodinamia.', 'No esperar la troponina.'] };
      if (v.alta) return { nivel: 'sospecha', titulo: 'Negativo, pero la sospecha manda', color: C_ROJO, detalle: ['La guía europea pide manejarlo como infarto con ST elevado.', 'Da igual si el bloqueo es nuevo o viejo.'] };
      return { nivel: 'negativo', titulo: 'Negativo', color: C_AMBAR, detalle: ['Hace menos probable el infarto. No lo descarta.', 'Troponinas en serie, comparar con el previo y repetir el ECG.'] };
    },
    format: r => formatear(r, 'Di Marco y colaboradores, 2020: sensibilidad de 93 a 95 % y especificidad de 89 a 94 %. No se validó en marcapasos.')
  },
  {
    key: 'ecgHvi',
    title: 'Hipertrofia del ventrículo izquierdo',
    accent: '#4a5a8a',
    subtitle: 'Tres reglas de voltaje',
    incompleteMsg: 'Elige el sexo y llena al menos una regla.',
    fields: [
      { name: 'sexo', id: 'ecHvS', label: 'Sexo', type: 'select', options: SEXO },
      { name: 'sv1', id: 'ecHvA', label: 'S en V1 (mm)', type: 'number', min: 0, step: 0.5, required: false, row: 'a' },
      { name: 'rv5', id: 'ecHvB', label: 'R en V5 o V6, la mayor (mm)', type: 'number', min: 0, step: 0.5, required: false, row: 'a' },
      { name: 'ravl', id: 'ecHvC', label: 'R en aVL (mm)', type: 'number', min: 0, step: 0.5, required: false, row: 'b' },
      { name: 'sv3', id: 'ecHvD', label: 'S en V3 (mm)', type: 'number', min: 0, step: 0.5, required: false, row: 'b' },
      { name: 'sd', id: 'ecHvE', label: 'S más profunda de todo el ECG (mm)', type: 'number', min: 0, step: 0.5, required: false, row: 'c' },
      { name: 'sv4', id: 'ecHvF', label: 'S en V4 (mm)', type: 'number', min: 0, step: 0.5, required: false, row: 'c' }
    ],
    compute: v => {
      const { sexo } = v;
      if (!sexo) return null;
      const n = Object.fromEntries(['sv1', 'rv5', 'ravl', 'sv3', 'sd', 'sv4'].map(k => [k, num(v[k])]));
      if (Object.values(n).some(x => x != null && (x < 0 || x > 80))) return revisa('Revisa las medidas', 'Van en milímetros y sin signo negativo.');
      const otras = [n.sv1, n.sv3, n.sv4].filter(x => x != null);
      if (n.sd != null && otras.some(x => x > n.sd)) return revisa('Revisa la S más profunda', 'No puede ser menor que las otras S que escribiste.');
      const h = sexo === 'h', reglas = [];
      if (n.sv1 != null && n.rv5 != null) reglas.push(['Sokolow-Lyon', n.sv1 + n.rv5, 35, n.sv1 + n.rv5 >= 35, '35 o más']);
      if (n.ravl != null && n.sv3 != null) { const c = h ? 28 : 20; reglas.push(['Cornell', n.ravl + n.sv3, c, n.ravl + n.sv3 > c, `más de ${c}`]); }
      if (n.sd != null && n.sv4 != null) { const c = h ? 28 : 23; reglas.push(['Peguero-Lo Presti', n.sd + n.sv4, c, n.sd + n.sv4 >= c, `${c} o más`]); }
      if (!reglas.length) return null;
      const pos = reglas.filter(r => r[3]).length;
      const detalle = reglas.map(([t, x, , ok, c]) => `${t}: ${x} mm (${c}). ${ok ? 'Positiva' : 'Negativa'}.`);
      return pos
        ? { nivel: 'si', pos, titulo: 'Voltaje de hipertrofia', color: C_AMBAR, detalle: [...detalle, 'Pedir ecocardiograma y revisar la presión.', 'En jóvenes delgados puede ser normal.'] }
        : { nivel: 'no', pos, titulo: 'Sin voltaje de hipertrofia', color: C_AZUL, detalle: [...detalle, 'No la descarta: el ECG deja pasar a la mitad o más.', 'Si es hipertenso, el ecocardiograma decide.'] };
    },
    format: r => formatear(r, 'Cortes de Park (2012) y Tavares (2021). No usar con bloqueo de rama.')
  }
];
