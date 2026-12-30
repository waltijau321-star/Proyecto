// topics/neoplasias-digestivas/calculators.js - nueve ayudas para decidir. Las funciones son puras y se exportan para probarlas.
// Umbrales: SEOM colon 2023 y recto 2025, JSCCR 2024 (pT1), ACPGBI/BSG 2022 (FIT), SEOM esófago 2021 y Corea 2024 (tempranos),
// WSES 2017 y Dinamarca 2024 (urgencias), ASCO y ESMO-Asia 2023 (metástasis), consenso de dumping 2020, MANUEL 2021 (LARS).

const C_ROJO = '#8c3a34', C_NARANJA = '#a8562a', C_AMBAR = '#8a6a2e', C_VERDE = '#3f6b52', C_AZUL = '#3d5a73', C_MORADO = '#5a4a7a';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle: detalle.filter(Boolean), ...extra });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const op = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder, required: false });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });
const selOp = (...a) => ({ ...sel(...a), required: false });
const o = (value, label) => ({ value, label });

// 1. Estadio TNM (8.ª edición) y quimioterapia posterior en colon.
export function estadioColon(t, n, m) {
  if (m && m !== 'm0') return { m1a: 'IVA', m1b: 'IVB', m1c: 'IVC' }[m] || null;
  const T = { t1: 1, t2: 2, t3: 3, t4a: 4, t4b: 5 }[t], N = { n0: 0, n1: 1, n2a: 2, n2b: 3 }[n];
  if (!T || N === undefined) return null;
  if (N === 0) return ['I', 'I', 'IIA', 'IIB', 'IIC'][T - 1];
  if (T === 5) return 'IIIC';
  if (N === 1) return T <= 2 ? 'IIIA' : 'IIIB';
  if (N === 2) return T === 1 ? 'IIIA' : T <= 3 ? 'IIIB' : 'IIIC';
  return T <= 2 ? 'IIIB' : 'IIIC';
}
export function colon(v) {
  const e = estadioColon(v.t, v.n, v.m);
  if (!e) return null;
  const pocos = num(v.ganglios) && v.ganglios < 12;
  const mmr = !v.mmr && 'Falta el resultado de MMR: pedirlo.';
  const lynch = v.mmr === 'def' && 'MMR deficiente: buscar síndrome de Lynch.';
  if (e.startsWith('IV')) return R('iv', `Estadio ${e}`, C_ROJO, ['Con metástasis: usar la calculadora «Colon-recto con metástasis».', mmr, lynch], { estadio: e });
  if (e.startsWith('III')) {
    const alto = v.t === 't4a' || v.t === 't4b' || v.n === 'n2a' || v.n === 'n2b';
    return R(alto ? 'iii-alto' : 'iii-bajo', `Estadio ${e}: quimioterapia tras la cirugía`, C_NARANJA, [
      alto ? 'T4 o N2: 6 meses de CAPOX o FOLFOX.' : 'T1 a T3 con N1: CAPOX 3 meses. Si se usa FOLFOX, 6 meses.',
      'Empezar antes de 8 semanas.', 'DPD antes de la primera dosis.',
      v.mayor && '70 años o más: la fluoropirimidina sola da beneficio. El oxaliplatino se decide caso por caso.', mmr, lynch], { estadio: e });
  }
  if (e === 'I') return R('i', 'Estadio I: cirugía sola', C_VERDE, ['Sin quimioterapia.', pocos && 'Menos de 12 ganglios revisados: el estadio puede estar mal.', mmr, lynch], { estadio: e });
  const mayor = [v.t !== 't3' && 'T4', v.perfora && 'perforación', pocos && 'menos de 12 ganglios'].filter(Boolean);
  const menor = [v.obstruye && 'obstrucción', v.vasos && 'invasión de vasos o nervios', v.mal && 'mal diferenciado', v.yemas && 'muchas yemas tumorales'].filter(Boolean);
  const def = v.mmr === 'def' && 'MMR deficiente: no dar fluoropirimidina sola. Si se decide tratar, que lleve oxaliplatino.';
  if (mayor.length) return R('ii-alto', `Estadio ${e}: ofrecer quimioterapia`, C_NARANJA, [`Riesgo alto: ${mayor.join(', ')}.`, 'Hablar del beneficio, que es pequeño, y de los daños.', def, mmr, lynch], { estadio: e });
  if (menor.length) return R('ii-medio', `Estadio ${e}: considerar quimioterapia`, C_AMBAR, [`Datos de riesgo: ${menor.join(', ')}.`, 'Decidir con el paciente.', def, mmr, lynch], { estadio: e });
  return R('ii-bajo', `Estadio ${e}: sin quimioterapia de rutina`, C_VERDE, ['Sin datos de riesgo marcados.', !num(v.ganglios) && 'Confirmar que se revisaron 12 ganglios o más.', def, mmr, lynch], { estadio: e });
}

// 2. FIT en quien ya tiene síntomas.
export function fit(v) {
  const alarma = [v.masa && 'masa', v.anemia && 'anemia ferropénica', v.sangrado && 'sangrado', v.peso && 'pérdida de peso'].filter(Boolean);
  if (v.masa) return R('masa', 'Masa: estudiar ya, sin esperar el FIT', C_ROJO, ['Colonoscopia con biopsia y TAC.', 'El FIT no cambia la decisión.']);
  if (v.joven && alarma.length) return R('joven', 'Menor de 50 con dato de alarma: colonoscopia', C_ROJO, [`Dato: ${alarma.join(', ')}.`, 'De preferencia en 30 días.', 'Un FIT negativo no la sustituye.']);
  if (!num(v.fit)) return null;
  if (v.fit >= 10) return R('alto', 'FIT de 10 o más: estudio urgente del colon', C_ROJO, [v.fit >= 100 && 'De 100 o más: el riesgo es todavía mayor.', 'Colonoscopia, o colonoscopia por TAC.']);
  return R(alarma.length || v.persiste ? 'bajo-alarma' : 'bajo', alarma.length || v.persiste ? 'FIT bajo, pero hay que estudiar' : 'FIT menor de 10: riesgo bajo', alarma.length || v.persiste ? C_NARANJA : C_VERDE, [
    alarma.length > 0 && `Dato que sigue sin explicar: ${alarma.join(', ')}.`,
    v.sangrado && 'Sangrado persistente: sigmoidoscopia como mínimo.', v.anemia && 'Anemia ferropénica: buscar la causa arriba y abajo.',
    v.persiste && 'Síntomas que siguen sin explicación: enviar a valoración.',
    !alarma.length && !v.persiste && 'Riesgo de cáncer colorrectal cercano a 0.4 %.', 'Citar de nuevo. Se escapa cerca de 1 de cada 10 cánceres.']);
}

// 3. Cáncer superficial de esófago o estómago: ¿basta la endoscopia?
export function temprano(v) {
  if (!v.sitio || !v.capa) return null;
  if (v.capa === 'profundo') return R('cirugia', 'No es superficial', C_ROJO, ['La resección endoscópica no basta.', 'Completar el estadio y decidir en equipo.']);
  const est = v.sitio === 'estomago', mm = num(v.mm) ? v.mm : null;
  const contra = [v.vasos && 'invasión de vasos', !est && v.ulcera && 'úlcera', !est && v.mal && 'mal diferenciado'].filter(Boolean);
  if (contra.length) return R('cirugia', 'Proponer cirugía', C_ROJO, [`En contra de la endoscopia: ${contra.join(', ')}.`, 'Si no es apto para cirugía, discutir otras opciones.']);
  if (v.capa === 'submucosa') {
    if (v.sitio === 'adeno' && mm !== null && mm < 20) return R('limite', 'Caso límite', C_AMBAR, ['Solo si invade menos de 500 µm de la submucosa.', 'El resultado es peor que en la mucosa.', 'Si pasa de 500 µm: cirugía.']);
    return R('cirugia', 'Submucosa: proponer cirugía', C_NARANJA, ['El riesgo de ganglios ya no es mínimo.', v.sitio === 'adeno' && mm === null && 'Falta el tamaño: menor de 20 mm podría ser un caso límite.']);
  }
  if (est) {
    if (mm === null) return null;
    if (v.mal) return mm <= 20 && !v.ulcera ? R('escogido', 'Endoscopia solo en casos escogidos', C_AMBAR, ['Difuso o mal diferenciado, de 2 cm o menos y sin úlcera.', 'Explicar el riesgo de ganglios. La alternativa es la cirugía.']) : R('cirugia', 'Proponer gastrectomía', C_ROJO, ['Mal diferenciado y mayor de 2 cm, o con úlcera.']);
    if (!v.ulcera && mm <= 20) return R('endoscopia', 'Cumple: resección endoscópica', C_VERDE, ['En una sola pieza.', 'Tratar H. pylori.', 'La pieza confirma si basta.']);
    if (!v.ulcera || mm <= 30) return R('ampliado', 'Criterio ampliado: disección endoscópica o cirugía', C_AMBAR, ['En un centro con experiencia.', 'Tratar H. pylori.']);
    return R('cirugia', 'Proponer gastrectomía', C_ROJO, ['Con úlcera y mayor de 3 cm.']);
  }
  return R('endoscopia', 'Cumple: resección endoscópica', C_VERDE, [v.sitio === 'adeno' ? 'Después, ablación del Barrett que queda.' : 'En el escamoso: solo capas m1 y m2. Si llega a m3: cirugía.', 'La pieza confirma si basta.']);
}

// 4. Pólipo con cáncer pT1: ¿basta con haberlo quitado?
export function polipo(v) {
  if (!v.margen) return null;
  const hist = [v.mal && 'mal diferenciado, en anillo o mucinoso', v.yemas && 'yemas tumorales grado 2 o 3', v.vasos && 'invasión de vasos'].filter(Boolean);
  const prof = num(v.micras) && v.micras >= 1000;
  if (v.margen === 'positivo') return R('margen', 'Margen profundo positivo: cirugía', C_ROJO, ['Puede quedar tumor.', hist.length > 0 && `Además: ${hist.join(', ')}.`]);
  if (hist.length) return R('riesgo', 'Con dato de riesgo: proponer cirugía', C_NARANJA, [`Dato: ${hist.join(', ')}${prof ? ', y 1,000 µm o más' : ''}.`, 'Resección con ganglios. Decidir con el paciente.']);
  if (prof) return R(v.micras >= 2000 ? 'hondo' : 'solo-prof', v.micras >= 2000 ? 'Invasión de 2,000 µm o más: considerar cirugía' : 'Solo la profundidad: decidir caso por caso', v.micras >= 2000 ? C_NARANJA : C_AMBAR, [
    v.micras >= 2000 ? 'En un estudio, 11 % tuvo ganglios.' : 'Sin otro dato, el riesgo de ganglios fue de 1.3 %.', 'Pesan la edad, el sitio y lo que quiera el paciente.']);
  if (v.margen === 'incierto') return R('incierto', 'No se puede asegurar', C_AMBAR, ['En pedazos o margen no valorable.', 'Revisar la patología y volver a ver el sitio.', 'Si no se opera: colonoscopia cerca de los 6 meses.']);
  if (!num(v.micras)) return R('falta', 'Falta la profundidad en micras', C_AMBAR, ['Pedirla a patología antes de decidir.', 'Sin otros datos de riesgo hasta ahora.']);
  return R('vigilar', 'Sin datos de riesgo: vigilar', C_VERDE, ['Endoscopia, TAC y ACE de control.', 'La mayoría de las recurrencias sale en 3 años.', 'Pedir MMR si no se hizo.']);
}

// 5. Recto sin metástasis, con la resonancia en la mano.
export function recto(v) {
  if (!v.t || !v.n) return null;
  const alto = [v.t === 't4' && 'T4', v.n === 'n2' && 'N2', v.fascia && 'fascia tocada', v.venas && 'venas invadidas', v.laterales && 'ganglios laterales', v.esfinter && 'esfínter amenazado'].filter(Boolean);
  if (v.mmr === 'def' && (['t3', 't4'].includes(v.t) || v.n !== 'n0')) return R('inmuno', 'MMR deficiente: inmunoterapia primero', C_MORADO, ['Dostarlimab 6 meses.', 'Con respuesta completa: observar sin operar.', 'Buscar síndrome de Lynch.']);
  const mmr = !v.mmr && 'Falta MMR: pedirlo antes de tratar, puede cambiar todo.';
  if (alto.length) return R('tnt', 'Alto riesgo: todo el tratamiento antes de operar', C_ROJO, [`Datos: ${alto.join(', ')}.`, 'Radioterapia y quimioterapia completas; después, reevaluar.', 'Respuesta completa: se puede observar sin operar.', mmr]);
  if (v.t === 't1' && v.n === 'n0') return R('local', 'T1: resección local si es favorable', C_VERDE, ['Favorable: bien diferenciado, sin vasos ni nervios invadidos, márgenes libres.', 'Si la pieza muestra riesgo: cirugía con mesorrecto.', mmr]);
  if (v.t === 't2' && v.n === 'n0') return R('tme', 'T2: cirugía con mesorrecto', C_AZUL, ['La resección local sola no basta: de 10 a 25 % tiene ganglios ocultos.', v.bajo && 'Muy bajo: discutir quimiorradioterapia para conservar el ano.', mmr]);
  if (v.t === 't3' && v.n === 'n0' && !v.bajo) return R('tme', 'T3 alto o medio sin riesgo: cirugía directa', C_AZUL, ['Vale para el T3 temprano (hasta 5 mm fuera del músculo).', 'Si es más profundo: tratamiento previo.', mmr]);
  return R('medio', 'Riesgo medio: tratamiento antes de operar', C_NARANJA, ['Opción sin radioterapia: FOLFOX, si se puede conservar el esfínter.', 'Otras: quimiorradioterapia o tratamiento completo previo.', mmr]);
}

// 6. Obstrucción o perforación por cáncer colorrectal.
export function urgencia(v) {
  if (!v.problema || !v.sitio) return null;
  const inestable = v.sepsis || (num(v.ph) && v.ph < 7.2) || (num(v.temp) && v.temp > 0 && v.temp < 35) || v.coagulo;
  if (inestable) return R('danos', 'Inestable: control de daños', C_ROJO, ['Reanimar, antibiótico y cirugía corta.', 'Quitar la fuente o descomprimir; completar después.', 'Terapia intensiva.']);
  if (v.problema === 'perforacion') return R('perfora', 'Perforación: controlar la sepsis y resecar', C_ROJO, ['Líquidos y antibiótico contra gramnegativos y anaerobios.', 'Resección oncológica, con unión o estoma según el estado.', 'Si se rompió arriba del tumor: tratar las dos lesiones.']);
  const ciego = num(v.ciego) && v.ciego >= 12 && 'Ciego de 12 cm o más: descomprimir ya.';
  if (v.sitio === 'recto') return R('estoma', 'Recto bajo: estoma, sin quitar el tumor', C_MORADO, [ciego, 'Después, resonancia y tratamiento completo.', 'El stent no se recomienda aquí.']);
  if (v.paliativo) return R('paliar', v.sitio !== 'izquierdo' ? 'Sin posibilidad de cura: derivar' : v.beva ? 'Sin posibilidad de cura: colostomía' : 'Sin posibilidad de cura: stent', C_AMBAR, [ciego, v.sitio === 'izquierdo' ? (v.beva ? 'Con bevacizumab se evita el stent: más riesgo de perforación.' : 'Preferible a la colostomía, si hay quien lo ponga.') : 'Unión del íleon al transverso, o ileostomía.', 'Paliativos desde ahora.']);
  if (v.sitio === 'derecho') return R('derecha', 'Derecho: colectomía derecha con unión', C_AZUL, [ciego, v.alto && 'Riesgo alto: resecar y dejar estoma.', 'Profilaxis antibiótica, 24 horas o menos.']);
  return R(v.alto ? 'hartmann' : 'union', v.alto ? 'Izquierdo con riesgo alto: Hartmann' : 'Izquierdo: resección con unión', v.alto ? C_NARANJA : C_AZUL, [ciego, 'Stent como puente: solo en casos escogidos y centros con experiencia.', 'Profilaxis antibiótica, 24 horas o menos.', 'Colonoscopia completa a los 3 a 6 meses.']);
}

// 7. Colon-recto con metástasis: primera línea.
export function metastasis(v) {
  if (!v.mmr) return null;
  const res = v.resecable && '<strong>Metástasis que quizá se resequen:</strong> presentar a cirugía de hígado o tórax antes de empezar.';
  if (v.mmr === 'def') return R('pembro', 'MMR deficiente: pembrolizumab', C_MORADO, [res, 'Buscar síndrome de Lynch.', 'Vigilar efectos inmunitarios: tiroides, colon, hígado, pulmón.']);
  if (v.mmr === 'pend') return R('pendiente', 'Falta MMR: es lo primero', C_AMBAR, [res, 'Pedir también RAS, BRAF y HER2.']);
  const fr = v.fragil && 'Frágil: fluoropirimidina con o sin bevacizumab.';
  if (!v.ras || !v.lado) return null;
  if (v.ras === 'mut') return R('beva', 'RAS mutado: quimioterapia con bevacizumab', C_AZUL, [res, 'Un anti-EGFR no sirve.', fr]);
  if (v.braf) return R('braf', 'BRAF V600E: quimioterapia con bevacizumab', C_NARANJA, [res, 'Al progresar: encorafenib con cetuximab.', 'Peor pronóstico: hablar pronto de metas.', fr]);
  if (v.lado === 'izq') return R('egfr', 'Izquierdo con RAS normal: quimioterapia con anti-EGFR', C_VERDE, [res, 'Cetuximab o panitumumab, con FOLFOX o FOLFIRI.', 'Avisar del exantema. No combinar con bevacizumab.', fr]);
  return R('beva', 'Derecho: quimioterapia con bevacizumab', C_AZUL, [res, 'Aunque RAS sea normal, el anti-EGFR no es lo primero del lado derecho.', fr]);
}

// 8. Dumping.
export function dumping(v) {
  if (!v.hora) return null;
  const glu = num(v.glucosa) ? v.glucosa : null, hipo = glu !== null && glu < 50, casi = glu !== null && glu >= 50 && glu < 60;
  const temprana = (num(v.pulso) && v.pulso > 10) || (num(v.hto) && v.hto > 3);
  const dieta = ['Porciones pequeñas, sin azúcares rápidos, más fibra y proteína.', 'Líquidos 30 minutos después de comer.'];
  if (v.confuso) return R('urgente', 'Confusión o síncope: medir glucosa y tratar ya', C_ROJO, ['Si está baja: glucosa. Después, estudiar el dumping.']);
  if (v.hora === 'tardio') return R('tardio', hipo ? 'Dumping tardío' : casi ? 'Glucosa limítrofe: dumping tardío posible' : 'Parece dumping tardío: falta demostrarlo', hipo ? C_NARANJA : C_AMBAR, [
    !hipo && 'Medir la glucosa durante los síntomas.', ...dieta, v.dieta && 'La dieta falló: acarbosa 50 a 100 mg con cada alimento.', v.dieta && 'Si no basta: análogo de somatostatina.']);
  return R('temprano', temprana ? 'Dumping temprano' : 'Parece dumping temprano', temprana ? C_NARANJA : C_AMBAR, [
    !temprana && 'Prueba con 75 g de glucosa: pulso y hematocrito a los 30 minutos.', ...dieta, 'Acostarse 30 minutos si se marea.', v.dieta && 'La dieta falló: análogo de somatostatina. La acarbosa no sirve en el temprano.']);
}

// 9. Puntaje LARS (uso libre para quien atiende pacientes, según sus autores).
export function lars(v) {
  const P = { gas: { no: 0, menos: 4, mas: 7 }, fuga: { no: 0, si: 3 }, frec: { mas7: 4, de4a7: 2, de1a3: 0, menos1: 5 }, grupo: { no: 0, menos: 9, mas: 11 }, urg: { no: 0, menos: 11, mas: 16 } };
  let total = 0;
  for (const k of Object.keys(P)) { if (!(v[k] in P[k])) return null; total += P[k][v[k]]; }
  const [clave, t, color] = total >= 30 ? ['mayor', 'LARS mayor', C_ROJO] : total >= 21 ? ['menor', 'LARS menor', C_NARANJA] : ['no', 'Sin LARS', C_VERDE];
  return R(clave, `${total} puntos: ${t}`, color, [
    clave !== 'no' && 'Descartar antes estrechez, fuga y recurrencia.', clave !== 'no' && 'Fibra soluble, loperamida y rehabilitación del piso pélvico.',
    clave === 'mayor' && 'Si no basta: irrigación transanal.', 'Preguntar cuánto le molesta: el puntaje no lo mide.'], { total });
}

const siNo = [o('no', 'No, nunca'), o('menos', 'Menos de una vez por semana'), o('mas', 'Una vez por semana o más')];

export const calculators = [
  {
    key: 'neoColon', title: 'Cáncer de colon: estadio y qué sigue', accent: C_MORADO,
    subtitle: 'Con la pieza ya operada', incompleteMsg: 'Elige T y N, o el tipo de metástasis.',
    fields: [
      selOp('t', 'nc-t', 'Profundidad (T)', [o('t1', 'T1: submucosa'), o('t2', 'T2: músculo'), o('t3', 'T3: pasa el músculo'), o('t4a', 'T4a: atraviesa la cubierta'), o('t4b', 'T4b: invade otro órgano')]),
      selOp('n', 'nc-n', 'Ganglios (N)', [o('n0', 'N0: ninguno'), o('n1', 'N1: 1 a 3, o depósitos'), o('n2a', 'N2a: 4 a 6'), o('n2b', 'N2b: 7 o más')]),
      selOp('m', 'nc-m', 'Metástasis (M)', [o('m0', 'No'), o('m1a', 'M1a: un órgano'), o('m1b', 'M1b: dos o más'), o('m1c', 'M1c: peritoneo')]),
      selOp('mmr', 'nc-mmr', 'MMR', [o('norm', 'Normal'), o('def', 'Deficiente (MSI alta)')]),
      op('ganglios', 'nc-g', 'Ganglios revisados (opcional)', 'ej. 18'),
      chk('perfora', 'nc-p', 'Se perforó'),
      chk('obstruye', 'nc-o', 'Se obstruyó'),
      chk('vasos', 'nc-v', 'Invasión de vasos o nervios'),
      chk('mal', 'nc-d', 'Mal diferenciado'),
      chk('yemas', 'nc-y', 'Muchas yemas tumorales (BD3)'),
      chk('mayor', 'nc-e', '70 años o más')
    ],
    compute: v => colon(v), format: r => formatear(r, 'TNM 8.ª edición y SEOM 2023. La indicación final es de oncología.'), fragment: r => r.titulo
  },
  {
    key: 'neoFit', title: 'FIT en quien ya tiene síntomas', accent: C_AZUL,
    subtitle: 'No es tamizaje', incompleteMsg: 'Escribe el resultado del FIT.',
    fields: [
      op('fit', 'nf-f', 'FIT, en µg de hemoglobina por g', 'ej. 8', '0.1'),
      chk('sangrado', 'nf-s', 'Sangrado rectal'), chk('anemia', 'nf-a', 'Anemia ferropénica'), chk('peso', 'nf-p', 'Pérdida de peso sin explicación'),
      chk('masa', 'nf-m', 'Masa en abdomen o recto'), chk('persiste', 'nf-c', 'Los síntomas siguen sin explicación'), chk('joven', 'nf-j', 'Menor de 50 años')
    ],
    compute: v => fit(v), format: r => formatear(r, 'ACPGBI/BSG 2022 y DIRECt 2023. El corte cambia un poco entre equipos.'), fragment: r => r.titulo
  },
  {
    key: 'neoTemprano', title: 'Cáncer superficial de esófago o estómago', accent: C_VERDE,
    subtitle: '¿Basta la resección endoscópica?', incompleteMsg: 'Elige tumor y capa. En estómago, escribe el tamaño.',
    fields: [
      sel('sitio', 'nt-s', 'Tumor', [o('adeno', 'Adenocarcinoma de esófago'), o('escamoso', 'Escamoso de esófago'), o('estomago', 'Adenocarcinoma de estómago')]),
      sel('capa', 'nt-c', 'Hasta dónde llega', [o('mucosa', 'Mucosa (T1a)'), o('submucosa', 'Submucosa (T1b)'), o('profundo', 'Músculo o más, o ganglios')]),
      op('mm', 'nt-m', 'Tamaño, en mm', 'ej. 15'),
      chk('mal', 'nt-d', 'Mal diferenciado, difuso o en anillo'), chk('ulcera', 'nt-u', 'Úlcera'), chk('vasos', 'nt-v', 'Invasión de vasos')
    ],
    compute: v => temprano(v), format: r => formatear(r, 'SEOM 2021, ESMO-Asia 2024 y Corea 2024. Decide un endoscopista con experiencia.'), fragment: r => r.titulo
  },
  {
    key: 'neoPolipo', title: 'Pólipo con cáncer pT1: ¿basta?', accent: C_AZUL,
    subtitle: 'Con el reporte de patología', incompleteMsg: 'Elige cómo salió el margen.',
    fields: [
      sel('margen', 'np-m', 'Margen profundo', [o('libre', 'Libre'), o('positivo', 'Positivo'), o('incierto', 'En pedazos o no valorable')]),
      op('micras', 'np-p', 'Invasión de la submucosa, en µm', 'ej. 800', '50'),
      chk('mal', 'np-d', 'Mal diferenciado, en anillo o mucinoso'), chk('yemas', 'np-y', 'Yemas tumorales grado 2 o 3'), chk('vasos', 'np-v', 'Invasión de vasos')
    ],
    compute: v => polipo(v), format: r => formatear(r, 'JSCCR 2024.'), fragment: r => r.titulo
  },
  {
    key: 'neoRecto', title: 'Cáncer de recto: qué sigue tras la resonancia', accent: C_MORADO,
    subtitle: 'Sin metástasis', incompleteMsg: 'Elige T y N.',
    fields: [
      sel('t', 'nr-t', 'T en la resonancia', [o('t1', 'T1'), o('t2', 'T2'), o('t3', 'T3'), o('t4', 'T4')]),
      sel('n', 'nr-n', 'Ganglios', [o('n0', 'N0'), o('n1', 'N1'), o('n2', 'N2')]),
      selOp('mmr', 'nr-m', 'MMR', [o('norm', 'Normal'), o('def', 'Deficiente (MSI alta)')]),
      chk('fascia', 'nr-f', 'Toca o amenaza la fascia del mesorrecto'), chk('venas', 'nr-v', 'Venas invadidas (EMVI)'), chk('laterales', 'nr-l', 'Ganglios laterales de la pelvis'),
      chk('esfinter', 'nr-e', 'Amenaza el esfínter'), chk('bajo', 'nr-b', 'Tumor bajo: a 5 cm o menos')
    ],
    compute: v => recto(v), format: r => formatear(r, 'SEOM 2025. Se decide en equipo.'), fragment: r => r.titulo
  },
  {
    key: 'neoUrgencia', title: 'Obstrucción o perforación por cáncer colorrectal', accent: C_NARANJA,
    subtitle: 'La primera decisión', incompleteMsg: 'Elige el problema y el sitio.',
    fields: [
      sel('problema', 'nu-p', 'Problema', [o('obstruccion', 'Obstrucción'), o('perforacion', 'Perforación')]),
      sel('sitio', 'nu-s', 'Sitio del tumor', [o('derecho', 'Colon derecho'), o('izquierdo', 'Colon izquierdo'), o('recto', 'Recto bajo')]),
      chk('sepsis', 'nu-c', 'Sepsis, choque o vasopresor'), chk('coagulo', 'nu-k', 'Alteración de la coagulación'),
      op('ph', 'nu-h', 'pH (opcional)', 'ej. 7.32', '0.01'), op('temp', 'nu-t', 'Temperatura, en °C (opcional)', 'ej. 37', '0.1'), op('ciego', 'nu-d', 'Diámetro del ciego, en cm (opcional)', 'ej. 9', '0.5'),
      chk('alto', 'nu-a', 'Riesgo quirúrgico alto'), chk('paliativo', 'nu-l', 'Sin posibilidad de cura'), chk('beva', 'nu-b', 'Recibe o recibirá bevacizumab')
    ],
    compute: v => urgencia(v), format: r => formatear(r, 'WSES 2017 y guía danesa 2024.'), fragment: r => r.titulo
  },
  {
    key: 'neoMetastasis', title: 'Colon-recto con metástasis: primera línea', accent: C_VERDE,
    subtitle: 'Según los biomarcadores', incompleteMsg: 'Elige MMR, RAS y lado.',
    fields: [
      sel('mmr', 'nm-m', 'MMR', [o('norm', 'Normal'), o('def', 'Deficiente (MSI alta)'), o('pend', 'Pendiente')]),
      selOp('ras', 'nm-r', 'RAS (KRAS y NRAS)', [o('norm', 'Normal'), o('mut', 'Mutado')]),
      selOp('lado', 'nm-l', 'Lado del tumor', [o('izq', 'Izquierdo o recto'), o('der', 'Derecho')]),
      chk('braf', 'nm-b', 'BRAF V600E'), chk('resecable', 'nm-q', 'Pocas metástasis, quizá resecables'), chk('fragil', 'nm-f', 'Frágil o con muchas enfermedades')
    ],
    compute: v => metastasis(v), format: r => formatear(r, 'ASCO 2023 y ESMO-Asia 2023. La elección y la dosis son de oncología.'), fragment: r => r.titulo
  },
  {
    key: 'neoDumping', title: 'Dumping: temprano o tardío', accent: C_AMBAR,
    subtitle: 'Tras cirugía de esófago o estómago', incompleteMsg: 'Elige cuándo aparecen los síntomas.',
    fields: [
      sel('hora', 'nd-h', '¿Cuándo aparecen?', [o('temprano', 'En la primera hora tras comer'), o('tardio', 'De 1 a 3 horas después')]),
      op('glucosa', 'nd-g', 'Glucosa durante los síntomas, en mg/dL (opcional)', 'ej. 48'),
      op('pulso', 'nd-p', 'Aumento del pulso a los 30 min de la prueba (opcional)', 'ej. 15'), op('hto', 'nd-t', 'Aumento del hematocrito a los 30 min, en % (opcional)', 'ej. 4', '0.1'),
      chk('confuso', 'nd-c', 'Confusión o síncope ahora'), chk('dieta', 'nd-d', 'Ya hizo la dieta y no mejoró')
    ],
    compute: v => dumping(v), format: r => formatear(r, 'Consenso internacional 2020. Prueba con 75 g de glucosa.'), fragment: r => r.titulo
  },
  {
    key: 'neoLars', title: 'Puntaje LARS', accent: C_MORADO,
    subtitle: 'Función intestinal tras cirugía de recto', incompleteMsg: 'Contesta las cinco preguntas.',
    fields: [
      sel('gas', 'nl-g', '¿Se le escapan gases sin poder controlarlos?', siNo),
      sel('fuga', 'nl-f', '¿Se le escapan heces líquidas?', [o('no', 'No, nunca'), o('si', 'Sí')]),
      sel('frec', 'nl-e', '¿Cuántas veces evacúa en 24 horas?', [o('mas7', 'Más de 7'), o('de4a7', 'De 4 a 7'), o('de1a3', 'De 1 a 3'), o('menos1', 'Menos de una')]),
      sel('grupo', 'nl-r', '¿Vuelve a evacuar antes de una hora?', siNo),
      sel('urg', 'nl-u', '¿Tiene que correr al baño?', siNo)
    ],
    compute: v => lars(v), format: r => formatear(r, '0 a 20 sin LARS; 21 a 29 menor; 30 a 42 mayor. MANUEL 2021.'), fragment: r => r.titulo
  }
];

export default { calculators };
