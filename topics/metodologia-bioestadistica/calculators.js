// topics/metodologia-bioestadistica/calculators.js - pruebas, efecto de un tratamiento, intervalos, muestra y elección de prueba.
// Números: ver bibliografia[] de content.js.
//   estTabla y estBayes: [39, 40]. estEfecto y estNnt: [33, 34, 35]. estIntervalo: [11, 27]. estMuestra: [11, 30]. estPrueba: [26, 42].
// Los intervalos de estEfecto usan las fórmulas habituales de muestra grande (Wald para la diferencia, logaritmo para RR y RM).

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
const entero = x => Number.isInteger(x) && x >= 0;
const pc = x => { const v = Math.round(x * 1000) / 10; return (Object.is(v, -0) ? 0 : v) + ' %'; };
const dos = x => (x >= 100 ? String(Math.round(x)) : x < 0.1 ? x.toFixed(3) : x.toFixed(2));
// Redondeo hacia arriba sin que 1/0.2 = 5.000000001 suba a 6.
const arriba = x => Math.ceil(x - 1e-9);
const post = (p, lr) => (lr === Infinity ? 1 : (p * lr) / (1 - p + p * lr));

export const calculators = [
  {
    key: 'estTabla',
    title: 'Tabla de 2 × 2 de una prueba',
    accent: '#4a5a8a',
    subtitle: 'Sensibilidad, especificidad y más',
    incompleteMsg: 'Llena las cuatro casillas.',
    fields: [
      { type: 'note', text: '<strong>Enfermos</strong>, según el estándar de referencia' },
      { row: 'e', name: 'vp', id: 'esTaA', label: 'Prueba positiva', type: 'number', min: 0, step: 1, placeholder: 'p. ej. 7' },
      { row: 'e', name: 'fn', id: 'esTaC', label: 'Prueba negativa', type: 'number', min: 0, step: 1, placeholder: 'p. ej. 3' },
      { type: 'note', text: '<strong>Sanos</strong>' },
      { row: 's', name: 'fp', id: 'esTaB', label: 'Prueba positiva', type: 'number', min: 0, step: 1, placeholder: 'p. ej. 13' },
      { row: 's', name: 'vn', id: 'esTaD', label: 'Prueba negativa', type: 'number', min: 0, step: 1, placeholder: 'p. ej. 77' }
    ],
    compute: v => {
      const [a, b, c, d] = [v.vp, v.fp, v.fn, v.vn].map(num);
      if ([a, b, c, d].some(x => x == null)) return null;
      if (![a, b, c, d].every(entero)) return revisa('Revisa las casillas', 'Van números enteros de personas, sin negativos.');
      if (a + c === 0 || b + d === 0) return revisa('Faltan personas', 'Se necesita al menos un enfermo y un sano.');
      const se = a / (a + c), es = d / (b + d);
      const lrp = es === 1 ? (se === 0 ? null : Infinity) : se / (1 - es);
      const lrn = es === 0 ? null : (1 - se) / es;
      const det = [`Sensibilidad: ${pc(se)}. Especificidad: ${pc(es)}.`];
      det.push(`Valor predictivo positivo: ${a + b ? pc(a / (a + b)) : 'no se puede calcular, no hubo positivos'}.`);
      det.push(`Valor predictivo negativo: ${c + d ? pc(d / (c + d)) : 'no se puede calcular, no hubo negativos'}.`);
      det.push(`Cociente positivo: ${lrp == null ? 'no se puede calcular' : lrp === Infinity ? 'infinito, no hubo falsos positivos' : dos(lrp)}. Cociente negativo: ${lrn == null ? 'no se puede calcular' : dos(lrn)}.`);
      const fuerteP = lrp != null && lrp > 10, fuerteN = lrn != null && lrn < 0.1;
      const titulo = fuerteP && fuerteN ? 'Ayuda a confirmar y a descartar' : fuerteP ? 'Ayuda a confirmar si sale positiva' : fuerteN ? 'Ayuda a descartar si sale negativa' : 'Cambia poco la sospecha por sí sola';
      det.push(`Los valores predictivos solo valen si la enfermedad es tan frecuente como aquí: ${pc((a + c) / (a + b + c + d))}.`);
      return { nivel: fuerteP && fuerteN ? 'ambas' : fuerteP ? 'confirma' : fuerteN ? 'descarta' : 'debil', se, es, lrp, lrn, titulo, color: fuerteP || fuerteN ? C_VERDE : C_AMBAR, detalle: det };
    },
    format: r => formatear(r, 'Con pocas personas, estos porcentajes son muy imprecisos.')
  },
  {
    key: 'estBayes',
    title: 'Probabilidad después de la prueba',
    accent: '#2f6f73',
    subtitle: '¿Cuánto cambia mi sospecha?',
    incompleteMsg: 'Anota tu probabilidad previa, la sensibilidad y la especificidad.',
    fields: [
      { name: 'pre', id: 'esBaP', label: 'Probabilidad antes de la prueba (%)', type: 'number', min: 0.1, max: 99.9, step: 0.1, placeholder: 'p. ej. 10' },
      { row: 's', name: 'se', id: 'esBaS', label: 'Sensibilidad (%)', type: 'number', min: 0, max: 100, step: 0.1, placeholder: 'p. ej. 70' },
      { row: 's', name: 'es', id: 'esBaE', label: 'Especificidad (%)', type: 'number', min: 0, max: 100, step: 0.1, placeholder: 'p. ej. 85.6' }
    ],
    compute: v => {
      const p = num(v.pre), se = num(v.se), es = num(v.es);
      if (p == null || se == null || es == null) return null;
      if (p <= 0 || p >= 100) return revisa('Revisa la probabilidad previa', 'Debe ser mayor de 0 y menor de 100 %. Si ya estás seguro, la prueba sobra.');
      if (se < 0 || se > 100 || es < 0 || es > 100) return revisa('Revisa los porcentajes', 'Sensibilidad y especificidad van de 0 a 100.');
      const s = se / 100, e = es / 100, q = p / 100;
      if (s + e <= 1) return revisa('Esa prueba no distingue', 'Si sensibilidad y especificidad suman 100 o menos, la prueba no ayuda. Revisa que no estén cambiadas.');
      const pos = post(q, e === 1 ? Infinity : s / (1 - e)), neg = post(q, (1 - s) / e);
      return { nivel: 'calculada', pos, neg, titulo: `Positiva: ${pc(pos)}. Negativa: ${pc(neg)}`, color: C_AZUL, detalle: [`Antes de la prueba: ${pc(q)}.`, `De cada 100 positivos como este, cerca de ${Math.round(pos * 100)} están enfermos.`, 'Si haces lo mismo con cualquiera de los dos resultados, no pidas la prueba.'] };
    },
    format: r => formatear(r, 'La probabilidad previa sale de tu juicio, de una escala o de la frecuencia en tu hospital.')
  },
  {
    key: 'estEfecto',
    title: '¿Cuánto sirve el tratamiento? RR, RRA y NNT',
    accent: '#3f6b52',
    subtitle: 'Con los números del artículo',
    incompleteMsg: 'Anota eventos y total de los dos grupos.',
    fields: [
      { type: 'note', text: '<strong>Grupo tratado</strong>' },
      { row: 't', name: 'a', id: 'esEfA', label: 'Con el evento', type: 'number', min: 0, step: 1, placeholder: 'p. ej. 18' },
      { row: 't', name: 'n1', id: 'esEfN', label: 'Total', type: 'number', min: 1, step: 1, placeholder: 'p. ej. 64' },
      { type: 'note', text: '<strong>Grupo control</strong>' },
      { row: 'c', name: 'c', id: 'esEfC', label: 'Con el evento', type: 'number', min: 0, step: 1, placeholder: 'p. ej. 29' },
      { row: 'c', name: 'n0', id: 'esEfM', label: 'Total', type: 'number', min: 1, step: 1, placeholder: 'p. ej. 65' },
      { name: 'bueno', id: 'esEfB', label: 'El evento es algo bueno (curación, alta)', type: 'checkbox' }
    ],
    compute: v => {
      const [a, n1, c, n0] = [v.a, v.n1, v.c, v.n0].map(num);
      if ([a, n1, c, n0].some(x => x == null)) return null;
      if (![a, n1, c, n0].every(entero) || n1 < 1 || n0 < 1) return revisa('Revisa los números', 'Van enteros, y cada grupo necesita al menos una persona.');
      if (a > n1 || c > n0) return revisa('Revisa los números', 'Los eventos no pueden ser más que el total del grupo.');
      const r1 = a / n1, r0 = c / n0, dif = r1 - r0;
      const ee = Math.sqrt(r1 * (1 - r1) / n1 + r0 * (1 - r0) / n0);
      const lo = dif - 1.96 * ee, hi = dif + 1.96 * ee;
      const det = [`Riesgo: ${pc(r1)} con tratamiento y ${pc(r0)} sin él.`];
      const extremo = a === 0 || c === 0 || a === n1 || c === n0;
      let rr = null, rm = null;
      if (!extremo) {
        rr = r1 / r0; rm = (a * (n0 - c)) / (c * (n1 - a));
        const sr = Math.sqrt(1 / a - 1 / n1 + 1 / c - 1 / n0);
        det.push(`Riesgo relativo: ${dos(rr)} (IC 95 % ${dos(rr * Math.exp(-1.96 * sr))} a ${dos(rr * Math.exp(1.96 * sr))}). Razón de momios: ${dos(rm)}.`);
      } else if (c > 0) { rr = r1 / r0; det.push(`Riesgo relativo: ${dos(rr)}, sin intervalo por haber una casilla en cero.`); }
      det.push(`Diferencia absoluta: ${pc(Math.abs(dif))}` + (extremo ? '.' : `, IC 95 % de ${pc(lo)} a ${pc(hi)}.`));
      if (dif === 0) return { nivel: 'igual', rr, dif, titulo: 'Sin diferencia entre los grupos', color: C_AZUL, detalle: det };
      const mejora = v.bueno ? dif > 0 : dif < 0;
      const n = arriba(1 / Math.abs(dif));
      const signif = !extremo && (lo > 0 || hi < 0);
      const chico = Math.min(a, n1 - a, c, n0 - c) < 5;
      if (chico) det.push('Alguna casilla tiene menos de 5 personas: estos intervalos no son confiables. Pedir una prueba exacta de Fisher.');
      if (!signif && !extremo) det.push('El intervalo de la diferencia incluye el 0: no se demostró diferencia, así que este número es solo orientador.');
      const n1r = v.bueno ? 'lograr uno más' : 'evitar uno';
      return { nivel: (mejora ? 'beneficio' : 'dano') + (signif ? '' : '-incierto'), rr, rm, dif, n, lo, hi, titulo: mejora ? `NNT ${n}: tratar a ${n} para ${n1r}` : `NND ${n}: por cada ${n} tratados, uno ${v.bueno ? 'menos lo logra' : 'más con el evento'}`, color: !signif ? C_AMBAR : mejora ? C_VERDE : C_ROJO, detalle: det };
    },
    format: r => formatear(r, 'Agrega siempre el tiempo de seguimiento. Para casos y controles solo vale la razón de momios.')
  },
  {
    key: 'estNnt',
    title: 'NNT para mi paciente',
    accent: '#3f6b52',
    subtitle: 'Del estudio a la cama',
    incompleteMsg: 'Anota el riesgo de tu paciente y el riesgo relativo.',
    fields: [
      { name: 'base', id: 'esNnB', label: 'Riesgo de tu paciente sin tratamiento (%)', type: 'number', min: 0.1, max: 100, step: 0.1, placeholder: 'p. ej. 10' },
      { name: 'rr', id: 'esNnR', label: 'Riesgo relativo del estudio', type: 'number', min: 0, max: 10, step: 0.01, placeholder: 'p. ej. 0.75' }
    ],
    compute: v => {
      const b = num(v.base), rr = num(v.rr);
      if (b == null || rr == null) return null;
      if (b <= 0 || b > 100 || rr < 0 || rr > 10) return revisa('Revisa los datos', 'Riesgo de más de 0 y hasta 100 %. Riesgo relativo de 0 a 10, no en porcentaje.');
      if (rr === 1) return { nivel: 'igual', titulo: 'Sin efecto', color: C_AZUL, detalle: ['Un riesgo relativo de 1 no cambia nada.'] };
      const r0 = b / 100, r1 = r0 * rr;
      if (r1 > 1) return revisa('El resultado pasa de 100 %', 'Con ese riesgo de base, el riesgo relativo no puede ser tan alto. Revisa si es una razón de momios.');
      const d = Math.abs(r0 - r1), n = arriba(1 / d), bien = rr < 1;
      return { nivel: bien ? 'beneficio' : 'dano', n, titulo: bien ? `NNT ${n}` : `NND ${n}`, color: bien ? C_VERDE : C_ROJO, detalle: [`El riesgo pasa de ${pc(r0)} a ${pc(r1)}.`, bien ? `De ${n} pacientes como este, uno evita el evento.` : `De ${n} pacientes como este, uno más tiene el evento.`, 'Vale para el mismo tiempo de seguimiento que el riesgo que anotaste.'] };
    },
    format: r => formatear(r, 'Supone que el riesgo relativo es igual en tu paciente que en el estudio. No uses razón de momios si el evento es frecuente.')
  },
  {
    key: 'estIntervalo',
    title: '¿Qué dice este intervalo de confianza?',
    accent: '#4a5a8a',
    subtitle: 'Superioridad y no inferioridad',
    incompleteMsg: 'Elige la medida, si es un evento malo o bueno, y anota los límites.',
    fields: [
      { name: 'tipo', id: 'esInT', label: 'Medida, tratamiento nuevo contra control', type: 'select', options: ops([['', 'Elegir'], ['razon', 'Razón: RR, RM o HR'], ['dif', 'Diferencia: nuevo menos control']]) },
      { name: 'dir', id: 'esInD', label: 'Lo que se mide es', type: 'select', options: ops([['', 'Elegir'], ['malo', 'Malo: muerte, recaída, dolor'], ['bueno', 'Bueno: curación, función']]) },
      { row: 'l', name: 'lo', id: 'esInL', label: 'Límite inferior', type: 'number', step: 0.01, placeholder: 'p. ej. 0.70' },
      { row: 'l', name: 'hi', id: 'esInH', label: 'Límite superior', type: 'number', step: 0.01, placeholder: 'p. ej. 0.95' },
      { name: 'margen', id: 'esInM', label: 'Margen de no inferioridad, si lo hay', type: 'number', step: 0.01, placeholder: 'p. ej. 1.25', required: false }
    ],
    compute: v => {
      const lo = num(v.lo), hi = num(v.hi), m = num(v.margen);
      if (!v.tipo || !v.dir || lo == null || hi == null) return null;
      if (lo > hi) return revisa('Revisa los límites', 'El inferior no puede ser mayor que el superior.');
      const raz = v.tipo === 'razon', nulo = raz ? 1 : 0, malo = v.dir === 'malo';
      if (raz && lo <= 0) return revisa('Revisa los límites', 'Una razón siempre es mayor de 0. Si tu intervalo tiene negativos, es una diferencia.');
      if (m != null && (raz && m <= 0 || (malo ? m <= nulo : m >= nulo))) return revisa('Revisa el margen', `El margen marca cuánto peor aceptas. Aquí debe ser ${malo ? 'mayor' : 'menor'} de ${nulo}${raz ? ' y positivo' : ''}.`);
      const mejor = malo ? hi < nulo : lo > nulo, peor = malo ? lo > nulo : hi < nulo;
      const noInf = m != null && (malo ? hi < m : lo > m);
      const base = `La línea de no efecto es ${nulo}.`;
      if (mejor) return { nivel: 'superior', titulo: 'A favor del tratamiento nuevo', color: C_VERDE, detalle: [base + ' El intervalo queda completo del lado bueno.', 'Falta ver si la diferencia importa: mira el extremo más cercano a la línea.'] };
      if (peor) return { nivel: noInf ? 'peor-dentro' : 'peor', titulo: noInf ? 'Peor, pero dentro del margen' : 'En contra del tratamiento nuevo', color: C_ROJO, detalle: [base + ' El intervalo queda completo del lado malo.', noInf ? 'Cumple el margen y aun así es peor. Preguntar si el margen era razonable.' : 'El nuevo dio peor resultado.'] };
      if (noInf) return { nivel: 'noinferior', titulo: 'No inferior', color: C_VERDE, detalle: ['El intervalo incluye la línea de no efecto, pero no alcanza el margen.', 'No se demostró que sea mejor.', 'Confirmar que el análisis por protocolo diga lo mismo.'] };
      return { nivel: 'incierto', titulo: m != null ? 'No se demostró la no inferioridad' : 'No se demostró diferencia', color: C_AMBAR, detalle: [base + ' El intervalo la incluye.', 'Esto no prueba que sean iguales.', 'Mira los dos extremos: si caben un beneficio grande y un daño, faltan pacientes.'] };
    },
    format: r => formatear(r, 'El intervalo no corrige un estudio mal hecho: primero se revisan los métodos.')
  },
  {
    key: 'estMuestra',
    title: 'Tamaño de muestra',
    accent: '#8a6a2e',
    subtitle: 'Para proporciones, primer cálculo',
    incompleteMsg: 'Elige el tipo de estudio y completa sus porcentajes.',
    fields: [
      { name: 'tipo', id: 'esMuT', label: '¿Qué quieres hacer?', type: 'select', options: ops([['', 'Elegir'], ['una', 'Medir una frecuencia'], ['dos', 'Comparar dos grupos iguales']]) },
      { type: 'note', text: '<strong>Medir una frecuencia</strong>' },
      { row: 'u', name: 'p', id: 'esMuP', label: 'Frecuencia esperada (%)', type: 'number', min: 0.1, max: 99.9, step: 0.1, placeholder: 'p. ej. 20', required: false },
      { row: 'u', name: 'd', id: 'esMuD', label: 'Margen, ± puntos', type: 'number', min: 0.1, max: 50, step: 0.1, placeholder: 'p. ej. 5', required: false },
      { type: 'note', text: '<strong>Comparar dos grupos</strong>' },
      { row: 'g', name: 'p1', id: 'esMuA', label: 'Evento, grupo 1 (%)', type: 'number', min: 0.1, max: 99.9, step: 0.1, placeholder: 'p. ej. 25', required: false },
      { row: 'g', name: 'p2', id: 'esMuB', label: 'Evento, grupo 2 (%)', type: 'number', min: 0.1, max: 99.9, step: 0.1, placeholder: 'p. ej. 60', required: false },
      { name: 'poder', id: 'esMuW', label: 'Poder', type: 'select', options: ops([['80', '80 %'], ['90', '90 %']]), required: false },
      { type: 'note', text: '<strong>En los dos casos</strong>' },
      { name: 'perd', id: 'esMuL', label: 'Pérdidas esperadas (%)', type: 'number', min: 0, max: 80, step: 1, placeholder: 'p. ej. 10', required: false }
    ],
    compute: v => {
      const L = num(v.perd) ?? 0;
      if (L < 0 || L > 80) return revisa('Revisa las pérdidas', 'Van de 0 a 80 %. Con más de 20 % conviene cambiar el plan.');
      const mal = x => x <= 0 || x >= 100;
      if (v.tipo === 'una') {
        const p = num(v.p), d = num(v.d);
        if (p == null || d == null) return null;
        if (mal(p) || d <= 0 || d > 50) return revisa('Revisa los porcentajes', 'Frecuencia de más de 0 y menos de 100 %. Margen de más de 0 y hasta 50 puntos.');
        const bruto = 1.96 ** 2 * (p / 100) * (1 - p / 100) / (d / 100) ** 2;
        const n = arriba(bruto), t = arriba(n / (1 - L / 100));
        const det = [`Mínimo de ${n} personas para el análisis, con confianza de 95 %.`];
        if (L) det.push(`Con ${L} % de pérdidas: ${t}.`);
        if (d >= p || d >= 100 - p) det.push('El margen es tan grande como la frecuencia: el resultado casi no informaría. Usa uno menor.');
        return { nivel: 'una', n, total: t, titulo: `Reunir ${t} personas`, color: C_AZUL, detalle: det };
      }
      if (v.tipo === 'dos') {
        const a = num(v.p1), b = num(v.p2);
        if (a == null || b == null) return null;
        if (mal(a) || mal(b)) return revisa('Revisa los porcentajes', 'Cada uno debe ser mayor de 0 y menor de 100 %.');
        if (a === b) return revisa('Los grupos son iguales', 'Sin diferencia esperada no hay nada que calcular. Anota la diferencia mínima que cambiaría tu conducta.');
        const z = 1.96 + (v.poder === '90' ? 1.28 : 0.84), p = a / 100, q = b / 100;
        const n = arriba(z * z * (p * (1 - p) + q * (1 - q)) / (p - q) ** 2), t = arriba(n / (1 - L / 100));
        const det = [`Mínimo de ${n} por grupo para el análisis, con error alfa de 5 % y poder de ${v.poder === '90' ? 90 : 80} %.`];
        if (L) det.push(`Con ${L} % de pérdidas: ${t} por grupo.`);
        det.push('Si la diferencia real es la mitad, necesitarás cerca de cuatro veces más.');
        return { nivel: 'dos', n, total: 2 * t, titulo: `${t} por grupo, ${2 * t} en total`, color: C_AZUL, detalle: det };
      }
      return null;
    },
    format: r => formatear(r, 'Sirve para planear. No aplica a no inferioridad, datos pareados ni conglomerados. El cálculo final lo revisa un estadístico.')
  },
  {
    key: 'estPrueba',
    title: '¿Qué prueba estadística uso?',
    accent: '#2f6f73',
    subtitle: 'La opción más común',
    incompleteMsg: 'Contesta las tres preguntas.',
    fields: [
      { name: 'dato', id: 'esPrD', label: '¿Qué dato comparas?', type: 'select', options: ops([['', 'Elegir'], ['cat', 'Categoría: sí o no, tipo'], ['norm', 'Número con reparto simétrico'], ['sesg', 'Número cargado a un lado, o una escala'], ['tiempo', 'Tiempo hasta un evento']]) },
      { name: 'grupos', id: 'esPrG', label: 'Grupos o mediciones', type: 'select', options: ops([['', 'Elegir'], ['2', 'Dos'], ['3', 'Tres o más']]) },
      { name: 'par', id: 'esPrP', label: '¿Son los mismos pacientes medidos varias veces?', type: 'select', options: ops([['', 'Elegir'], ['no', 'No, son distintos'], ['si', 'Sí, o van emparejados']]) },
      { name: 'pocos', id: 'esPrF', label: 'Son categorías y hay casillas con muy pocos casos', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.dato || !v.grupos || !v.par) return null;
      const dos2 = v.grupos === '2', par = v.par === 'si';
      let t, d;
      if (v.dato === 'tiempo') {
        if (par) return revisa('Pide asesoría', 'Tiempo hasta un evento en datos emparejados necesita un modelo especial.');
        t = 'Kaplan-Meier con log-rank'; d = 'Para ajustar por otras variables: modelo de Cox, que da el HR.';
      } else if (v.dato === 'cat') {
        t = par ? (dos2 ? 'McNemar' : 'Q de Cochran') : v.pocos ? 'Prueba exacta de Fisher' : 'Chi cuadrada';
        d = par ? 'Sirve si el dato es de sí o no.' : 'Para ajustar por otras variables: regresión logística, que da razón de momios.';
      } else if (v.dato === 'norm') {
        t = par ? (dos2 ? 't de Student pareada' : 'ANOVA de medidas repetidas') : dos2 ? 't de Student' : 'ANOVA';
        d = dos2 ? 'Reportar la diferencia de medias con su intervalo.' : 'Si sale significativa, seguir con comparaciones ajustadas. No hacer varias t de Student.';
      } else {
        t = par ? (dos2 ? 'Wilcoxon de rangos con signo' : 'Friedman') : dos2 ? 'Mann-Whitney' : 'Kruskal-Wallis';
        d = 'Reportar mediana y cuartiles.';
      }
      return { nivel: 'prueba', prueba: t, titulo: t, color: C_VERDE, detalle: [d, 'Escríbela en el protocolo antes de ver los datos.'] };
    },
    format: r => formatear(r, 'Es una guía para empezar. Si hay ajuste, conglomerados o datos faltantes, pide asesoría.')
  }
];
