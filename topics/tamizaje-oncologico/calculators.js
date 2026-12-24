// topics/tamizaje-oncologico/calculators.js - calendario de tamizajes, PSA, vigilancia de pólipos, salida del tamizaje cervical
// y pronóstico a 10 años. Los números entre corchetes son los de bibliografia[] en content.js.
//   tamizajesTocan: [1] colon, [2] y [7] mama, [4] y [21] cuello uterino, [3] y [18] pulmón, [5] próstata; México: [7] [8] [10] [11] [20].
//   psaTamizaje: [5] umbrales, factor 2 con inhibidores de la 5-alfa reductasa y plazos de la muestra; [10] umbral mexicano.
//   vigilanciaPolipos: [12], tablas 4 y 5. salidaCervical: [4], tabla 2 con su corrección, y [21] para la histerectomía.
//   schonbergDiez: puntos de [16], tabla 2; mortalidad a 10 años de [17], tabla 1, cohorte de desarrollo.
//   Tiempos hasta evitar 1 muerte por cada 1000: [14] mama 10,7 y colon 10,3 años; [15] pulmón 3,4.
// El criterio de tomografía con el motivo de cada exclusión está en `cribado-pulmon` (nodulo-cancer-pulmon); aquí va en una línea.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_TEMA = '#3d5f7a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const cero = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const num = x => cero(x) && x > 0;
const coma = (x, d) => x.toFixed(d).replace('.', ',');
const adulto = e => num(e) && e >= 18 && e <= 115;

/* ---------- ¿Qué tamizajes le tocan? ---------- */

export function tamizajesTocan(v) {
  if (!adulto(v.edad) || !v.sexo) return null;
  const e = v.edad, mujer = v.sexo === 'mujer';
  if (v.sintomas) return { clave: 'sintomas', titulo: 'Hay un signo de alarma: no es tamizaje', color: C_ROJO, plan: {}, detalle: [
    'Pedir hoy el estudio diagnóstico del órgano que da síntomas. Meta: menos de 2 semanas.', 'Un resultado previo normal no lo descarta.'] };
  const paq = cero(v.paq) ? v.paq : null, sin = cero(v.sinfumar) ? v.sinfumar : null;
  const plan = {}, corta = !!v.corta;

  // Colon
  if (v.colonAlto && !corta) plan.colon = ['alto', 'Colon: riesgo alto. Colonoscopia, con edad e intervalo fijados por gastroenterología.'];
  else if (corta && (e >= 45 || v.colonAlto)) plan.colon = ['no', 'Colon: no, por la esperanza de vida.'];
  else if (e < 45) plan.colon = ['aun', 'Colon: desde los 45 años.'];
  else if (e <= 75) plan.colon = ['si', 'Colon: SÍ. Sangre oculta inmunológica cada año o colonoscopia cada 10.' + (e < 50 ? ' En México, la guía del IMSS empieza a los 50.' : '')];
  else if (e <= 85) plan.colon = ['caso', 'Colon: caso por caso. Ayuda más a quien nunca se hizo una prueba.'];
  else plan.colon = ['no', 'Colon: no después de los 85 años.'];

  // Mama y cuello uterino
  if (mujer) {
    if (v.mamaAlto) plan.mama = corta ? ['no', 'Mama: no, por la esperanza de vida.'] : ['alto', 'Mama: alto riesgo. Resonancia y mastografía desde los 25 a 30 años según la causa, en clínica de mama.'];
    else if (corta && e >= 40) plan.mama = ['no', 'Mama: no, por la esperanza de vida.'];
    else if (e < 40) plan.mama = ['aun', 'Mama: desde los 40 años.'];
    else if (e < 75) plan.mama = ['si', 'Mama: SÍ. Mastografía cada 2 años.' + (e >= 70 ? ' En la NOM-041, desde los 70 es por indicación médica.' : '')];
    else plan.mama = ['caso', 'Mama: evidencia insuficiente desde los 75 años. El protocolo mexicano la suspende.'];
    if (v.sinCuello) plan.cuello = ['no', 'Cuello uterino: no hace falta sin cuello, salvo lesión de alto grado o cáncer previos.'];
    else if (v.inmuno) plan.cuello = ['alto', 'Cuello uterino: inmunosupresión. Pruebas más frecuentes, sin edad de salida ni autotoma.'];
    else if (e < 25) plan.cuello = ['aun', 'Cuello uterino: desde los 25 años.'];
    else if (corta) plan.cuello = ['no', 'Cuello uterino: poco beneficio, por la esperanza de vida.'];
    else if (e < 65) plan.cuello = ['si', 'Cuello uterino: SÍ. VPH cada 5 años (3 si es autotoma), o citología cada 3.' + (e < 35 ? ' En México se usa citología hasta los 34 años.' : '')];
    else plan.cuello = ['caso', 'Cuello uterino: solo sale si tiene pruebas suficientes. Usar la calculadora de salida.'];
  } else {
    if (v.brca) plan.prostata = ['alto', 'Próstata: mutación conocida. Estas edades no aplican: urología y genética.'];
    else {
      const fuerte = v.famProstata === 'fuerte', uno = v.famProstata === 'uno', negro = !!v.negro;
      const inicio = fuerte || uno || negro ? 45 : 50, cada = fuerte || negro ? 'cada año' : 'cada 2 años';
      if (corta && e >= inicio) plan.prostata = ['no', 'Próstata: no, por la esperanza de vida.'];
      else if (e < inicio) plan.prostata = ['aun', `Próstata: hablar del PSA desde los ${inicio} años.` + (e >= 40 && (fuerte || uno) ? ' La NOM-048 valora desde los 40 con padre, abuelo o hermanos afectados.' : e >= 45 ? ' La NOM-048 valora desde los 45.' : '')];
      else if (e < 70) plan.prostata = ['decidir', `Próstata: decisión informada. Si acepta, PSA ${cada}.`];
      else if (e < 75) plan.prostata = ['caso', 'Próstata: decisión individual. Si acepta, cada 2 años; con PSA <3 se puede parar.'];
      else plan.prostata = ['no', 'Próstata: no desde los 75 años.'];
    }
  }

  // Pulmón
  if (v.tabaco === 'nunca') plan.pulmon = ['no', 'Pulmón: no, nunca fumó.'];
  else if (!v.tabaco) plan.pulmon = ['falta', 'Pulmón: falta la historia de tabaco.'];
  else if (corta) plan.pulmon = ['no', 'Pulmón: no, si la enfermedad limita la vida o impide una cirugía.'];
  else if (e < 50 || e > 80) plan.pulmon = [e < 50 ? 'aun' : 'no', e < 50 ? 'Pulmón: desde los 50 años, si suma 20 paquetes-año.' : 'Pulmón: no después de los 80 años.'];
  else if (paq === null) plan.pulmon = ['falta', 'Pulmón: faltan los paquetes-año.'];
  else if (paq < 20) plan.pulmon = ['no', 'Pulmón: no llega a 20 paquetes-año.'];
  else if (v.tabaco === 'ex' && sin === null) plan.pulmon = ['falta', 'Pulmón: faltan los años sin fumar.'];
  else if (v.tabaco === 'ex' && sin >= 15) plan.pulmon = ['caso', 'Pulmón: el USPSTF ya no lo recomienda tras 15 años sin fumar; la Sociedad Americana del Cáncer sí.'];
  else plan.pulmon = ['si', 'Pulmón: SÍ. Tomografía de baja dosis cada año, si aceptaría una cirugía.' + (v.tabaco === 'fuma' ? ' Y ofrecer tratamiento para dejar de fumar.' : '')];

  const vals = Object.values(plan), cuenta = k => vals.filter(p => k.includes(p[0])).length;
  const n = cuenta(['si', 'alto', 'decidir']), dudas = cuenta(['caso', 'falta']);
  const titulo = n ? `${n} ${n === 1 ? 'tamizaje' : 'tamizajes'} para ofrecer hoy` : dudas ? 'Nada de rutina: hay algo por decidir' : 'Hoy no le toca ningún tamizaje';
  return { clave: n ? 'ofrecer' : dudas ? 'decidir' : 'ninguno', titulo, color: n ? C_VERDE : dudas ? C_AMBAR : C_AZUL, plan, n,
    detalle: [...vals.map(p => p[1]), ...(e >= 65 && !corta ? ['Desde los 65 años, estimar el pronóstico a 10 años antes de pedir.'] : [])] };
}

/* ---------- PSA ---------- */

export function psaTamizaje(v) {
  if (!adulto(v.edad) || !cero(v.psa)) return null;
  const e = v.edad, psa = v.inhibidor ? v.psa * 2 : v.psa;
  const base = v.inhibidor ? [`PSA corregido: ${coma(psa, 1)} ng/mL (${coma(v.psa, 1)} × 2, por finasterida o dutasterida).`] : [];
  const out = (clave, titulo, color, d) => ({ clave, titulo, color, psa, detalle: [...base, ...d] });
  if (v.tacto) return out('tacto', 'Tacto sospechoso: urología, con cualquier PSA', C_ROJO, ['Nódulo, induración o asimetría: ya no es tamizaje.', 'Es criterio de referencia en la NOM-048.']);
  if (v.reciente) return out('momento', 'Muestra en mal momento: no interpretarla', C_AMBAR, ['Esperar 2 semanas tras una retención urinaria.', 'Esperar 6 semanas tras una biopsia, una resección o una prostatitis resuelta.', 'Después, repetir el PSA.']);
  if (e >= 75) return out('no-tamizar', 'Desde los 75 años el PSA no se pide para tamizaje', C_AZUL, [psa >= 6.5 ? 'El valor ya está alto: decidir con urología según su salud y sus preferencias.' : 'No hace falta repetirlo.', 'Si tiene síntomas, es un estudio diagnóstico.']);
  const umbral = e >= 70 ? 6.5 : 3;
  const mex = psa >= 4 && psa < umbral ? ['En la NOM-048 el corte es de 4 ng/mL: según esa norma se refiere a urología.'] : psa >= umbral && psa < 4 ? ['No alcanza el corte de la NOM-048 (4 ng/mL), pero sí el de la guía de 2026.'] : [];
  if (v.corta) return out('corta', 'Con menos de 10 años de esperanza de vida no se tamiza', C_AZUL, [psa >= umbral ? 'Ya hay un valor alto: hablar con la persona y con urología antes de más estudios.' : 'No repetir el PSA.']);
  if (psa >= umbral) {
    const u = coma(umbral, umbral % 1 ? 1 : 0);
    if (v.confirmado) return out('confirmado', 'PSA alto confirmado: urología', C_ROJO, [`Corte para su edad: ${u} ng/mL.`, 'Resonancia de próstata o biomarcador validado antes de la biopsia.', 'Si resulta un tumor de bajo riesgo, vigilancia activa.', ...mex]);
    return out('repetir', 'PSA alto: repetir antes de decidir', C_AMBAR, [`Corte para su edad: ${u} ng/mL.`, 'Segunda muestra entre 2 semanas y 3 meses. De 2 a 5 de cada 10 se normalizan.', 'No dar antibiótico sin datos de infección.', ...mex]);
  }
  return out('normal', 'PSA por debajo del corte', C_VERDE, [
    e >= 70 ? (psa < 3 ? 'Entre los 70 y 74 años, con menos de 3 ng/mL se puede dejar de medir.' : 'Si quiere seguir, repetir en 2 años, hasta los 74.')
      : 'Repetir en 2 años; en 1 año si es varón negro o tiene carga familiar fuerte.',
    ...(e < 45 ? ['Antes de los 45 años no se recomienda medirlo en riesgo promedio.'] : []), ...mex]);
}

/* ---------- Vigilancia de pólipos ---------- */

export function vigilanciaPolipos(v) {
  if (v.especial) return { clave: 'especial', titulo: 'Estos intervalos no aplican', color: C_AMBAR, detalle: ['Cáncer previo, síndrome hereditario, enfermedad inflamatoria intestinal o familia con cáncer de colon: lo decide gastroenterología.', 'Si los pólipos indican un plazo más corto, manda el más corto.'] };
  if (v.mala) return { clave: 'mala', titulo: 'Colonoscopia incompleta o mal preparada: repetir', color: C_ROJO, detalle: ['El intervalo solo vale si llegó al ciego y se veían lesiones de más de 5 mm.', 'Repetir con mejor preparación, sin esperar años.'] };
  if (!cero(v.adenomas) || !cero(v.serradas)) return null;
  const a = Math.round(v.adenomas), s = Math.round(v.serradas);
  // [mínimo en años, máximo, texto, motivo]. Gana el plazo más corto.
  const reglas = [];
  if (v.fragmentos) reglas.push([0.5, 0.5, '6 meses', 'Resección por fragmentos de una lesión de 20 mm o más.']);
  if (a > 10) reglas.push([1, 1, '1 año', 'Más de 10 adenomas: valorar estudio genético.']);
  if (a >= 5 && a <= 10) reglas.push([3, 3, '3 años', 'De 5 a 10 adenomas.']);
  if (v.avanzado) reglas.push([3, 3, '3 años', 'Adenoma de 10 mm o más, velloso o con displasia de alto grado.']);
  if (v.serradaAvanzada) reglas.push([3, 3, '3 años', 'Lesión serrada de 10 mm o más, con displasia, o adenoma serrado tradicional.']);
  if (s >= 5) reglas.push([3, 3, '3 años', '5 o más lesiones serradas sésiles.']);
  if (a === 3 || a === 4) reglas.push([3, 5, '3 a 5 años', '3 o 4 adenomas menores de 10 mm.']);
  if (s === 3 || s === 4) reglas.push([3, 5, '3 a 5 años', '3 o 4 lesiones serradas sésiles menores de 10 mm.']);
  if (v.hiperplasico) reglas.push([3, 5, '3 a 5 años', 'Pólipo hiperplásico de 10 mm o más.']);
  if (s === 1 || s === 2) reglas.push([5, 10, '5 a 10 años', '1 o 2 lesiones serradas sésiles menores de 10 mm.']);
  if (a === 1 || a === 2) reglas.push([7, 10, '7 a 10 años', '1 o 2 adenomas menores de 10 mm.']);
  if (!reglas.length) reglas.push([10, 10, '10 años', 'Colonoscopia normal, o solo pólipos hiperplásicos pequeños (hasta 20).']);
  reglas.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  const g = reglas[0];
  return { clave: g[2], titulo: `Repetir la colonoscopia en ${g[2]}`, color: g[0] <= 1 ? C_ROJO : g[0] <= 3 ? C_AMBAR : C_VERDE, plazo: g[2], detalle: [
    ...reglas.filter(r => r[0] === g[0] && r[1] === g[1]).map(r => r[3]),
    ...(reglas.length > 1 && reglas.some(r => r[0] !== g[0] || r[1] !== g[1]) ? ['Hay varios hallazgos: manda el plazo más corto.'] : []),
    'Dar la fecha por escrito. Después de los 75 años, decidir caso por caso.'] };
}

/* ---------- Salida del tamizaje cervical ---------- */

export function salidaCervical(v) {
  if (!adulto(v.edad) || !v.antecedente) return null;
  const e = v.edad, a = v.antecedente, an = cero(v.anios) ? v.anios : null;
  const out = (clave, titulo, color, d) => ({ clave, titulo, color, detalle: d });
  if (v.sangrado) return out('sangrado', 'Sangrado anormal: estudiar, no tamizar', C_ROJO, ['Descartar cáncer de cuello uterino y de endometrio.', 'Una prueba previa normal no lo excluye.']);
  if (a === 'cancer') return out('cancer', 'Cáncer cervical previo: decide oncología ginecológica', C_ROJO, ['No aplica la salida por edad.']);
  if (a === 'inmuno') return out('inmuno', 'No sale del tamizaje', C_ROJO, ['Con VIH o inmunosupresión se continúa sin límite de edad.', 'La autotoma no es válida en este grupo.']);
  if (a === 'histerectomia') return out('histerectomia', 'Puede dejarlo ya, a cualquier edad', C_VERDE, ['Sin cuello uterino y sin lesión de alto grado previa, no hay qué buscar.', 'Confirmar en el informe quirúrgico que se retiró el cuello.']);
  if (e < 65) return out('joven', `Aún no: tiene ${Math.floor(e)} años`, C_AZUL, ['Seguir con VPH cada 5 años (3 si es autotoma), o citología cada 3.', 'Para salir necesitará VPH negativo a los 60 y a los 65.']);
  const sigue = (m, d) => out(m, 'Todavía no puede salir', C_AMBAR, d);
  if (a === 'alto' || a === 'bajo') {
    const meta = a === 'alto' ? 25 : 10, tras = a === 'alto' ? 'tratar la lesión de alto grado' : 'el resultado anormal';
    if (an === null) return sigue('faltan-anios', [`Falta el dato: años de pruebas normales después de ${tras}.`, `Necesita ${meta}.`]);
    if (an < meta) return sigue('pocos-anios', [`Lleva ${coma(an, an % 1 ? 1 : 0)} de ${meta} años de pruebas normales después de ${tras}.`, 'Seguir con la vigilancia, aunque pase de los 65 años.']);
    return out('sale-antecedente', 'Se puede considerar la salida', C_VERDE, [`Cumple ${meta} años de pruebas normales después de ${tras}.`, 'Confirmarlo con los informes en la mano.']);
  }
  if (a === 'des') return out('des', 'Dietilestilbestrol: salida posible, con pocos datos', C_AMBAR, ['Decidir con ginecología.', 'La autotoma no es válida: esos tumores vaginales no dependen del VPH.']);
  if (!v.pruebas) return null;
  if (v.pruebas === 'insuf') return sigue('insuficientes', ['Faltan pruebas o no hay constancia.', 'Hacer ahora una prueba de VPH, aunque pase de los 65 años.']);
  return out('sale', 'Puede salir del tamizaje', C_VERDE, [
    { vph: 'VPH negativo a los 60 y a los 65: es el criterio preferido.', co: 'VPH con citología negativas a los 60 y a los 65.', cito: 'Tres citologías seguidas negativas, la última a los 65.' }[v.pruebas],
    'No se reanuda por una pareja nueva.', 'Si aparece sangrado, se estudia.']);
}

/* ---------- Schonberg ---------- */

// Mortalidad a 10 años (%) por puntaje, de 0 a 18 o más.
export const MORT10 = [7, 11, 12, 15, 18, 21, 26, 31, 36, 45, 55, 61, 64, 71, 74, 80, 84, 85, 92];

export function schonbergDiez(v) {
  if (!num(v.edad) || v.edad > 115 || !v.sexo || !v.tabaco || !v.salud || !v.hosp) return null;
  if (v.edad < 65) return { clave: 'joven', titulo: 'El índice se validó desde los 65 años', color: C_AZUL, detalle: ['Antes de esa edad, estimar el pronóstico por las enfermedades que tenga.'] };
  const e = v.edad;
  const p = (e >= 85 ? 7 : e >= 80 ? 5 : e >= 75 ? 3 : e >= 70 ? 1 : 0) + (v.sexo === 'hombre' ? 3 : 0)
    + { nunca: 0, ex: 1, actual: 3 }[v.tabaco] + { buena: 0, regular: 1, mala: 2 }[v.salud] + { cero: 0, una: 1, dos: 3 }[v.hosp]
    + (v.imc ? 2 : 0) + (v.epoc ? 2 : 0) + (v.diabetes ? 2 : 0) + (v.cancer ? 2 : 0) + (v.aivd ? 2 : 0) + (v.caminar ? 3 : 0);
  const m = MORT10[Math.min(p, 18)], corta = p >= 10;
  const cerca = p === 9;
  return { clave: corta ? 'corta' : cerca ? 'limite' : 'larga', puntos: p, mort: m, color: corta ? C_ROJO : cerca ? C_AMBAR : C_VERDE,
    titulo: `${p} ${p === 1 ? 'punto' : 'puntos'}: mortalidad a 10 años cercana a ${m} %`, detalle: corta ? [
      'Es probable que viva menos de 10 años.', 'Mama (10,7 años) y colon (10,3): la prueba tarda más en ayudar. Tampoco PSA.', 'Pulmón (3,4 años): valorarlo aparte, si cumple los criterios y toleraría una cirugía.', 'Dedicar la consulta a lo que sí le ayuda: función, caídas, presión y vacunas.']
      : [cerca ? 'Está en el límite: pesan más sus preferencias y las pruebas previas.' : 'Es probable que viva más de 10 años.', 'La esperanza de vida no impide el tamizaje de mama ni de colon, si le toca por edad.', 'El beneficio en mama tarda 10,7 años; en colon, 10,3; en pulmón, 3,4.'] };
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', step, label, placeholder, row });
// El motor exige todo campo numérico que no diga required: false.
const op = (...a) => ({ ...n(...a), required: false });
const sel = (name, id, label, options, row) => ({ name, id, type: 'select', label, row, options: [{ value: '', label: 'Elige' }, ...options] });

export const calculators = [
  {
    key: 'tamizajesTocan', title: '¿Qué tamizajes le tocan?', accent: C_TEMA,
    subtitle: 'Un plan por persona, con lo que cambia en México',
    incompleteMsg: 'Escribe la edad y elige el sexo.',
    fields: [
      n('edad', 'to-edad', 'Edad (años)', 'ej. 52', 'a'),
      sel('sexo', 'to-sexo', 'Sexo al nacer', [{ value: 'mujer', label: 'Mujer' }, { value: 'hombre', label: 'Hombre' }], 'a'),
      sel('tabaco', 'to-tab', 'Tabaco', [{ value: 'nunca', label: 'Nunca fumó' }, { value: 'fuma', label: 'Fuma' }, { value: 'ex', label: 'Dejó de fumar' }]),
      op('paq', 'to-paq', 'Paquetes-año, si fumó', 'ej. 24', 'b'), op('sinfumar', 'to-sin', 'Años sin fumar', 'ej. 6', 'b'),
      chk('sintomas', 'to-sint', 'Tiene un signo de alarma (sangrado, nódulo, hemoptisis, pérdida de peso)'),
      chk('corta', 'to-corta', 'Esperanza de vida menor de 10 años'),
      chk('colonAlto', 'to-ca', 'Colon: familiar de primer grado, síndrome hereditario, adenomas o colitis'),
      { type: 'note', text: 'Solo en la mujer' },
      chk('mamaAlto', 'to-ma', 'Mama: mutación, radioterapia de tórax, lesión atípica o riesgo de 20 % o más'),
      chk('sinCuello', 'to-sc', 'Histerectomía con retiro del cuello, sin lesión de alto grado previa'),
      chk('inmuno', 'to-in', 'VIH, trasplante o inmunosupresión'),
      { type: 'note', text: 'Solo en el hombre' },
      { ...sel('famProstata', 'to-fp', 'Familiares de primer grado con cáncer de próstata', [{ value: 'no', label: 'Ninguno' }, { value: 'uno', label: 'Uno, diagnosticado a los 65 o después' }, { value: 'fuerte', label: 'Uno antes de los 65, o varios' }]), required: false },
      chk('negro', 'to-ne', 'Varón negro'), chk('brca', 'to-br', 'Mutación conocida (BRCA2) o síndrome hereditario')
    ],
    compute: v => tamizajesTocan(v),
    format: r => formatear(r, 'USPSTF 2018 a 2024, American Cancer Society 2026, PRONAM 2026, NOM-041, NOM-048 y guía del IMSS. Falta comprobar cuándo se hizo cada prueba.'),
    fragment: r => r.titulo
  },
  {
    key: 'psaTamizaje', title: 'PSA: ¿es anormal y qué sigue?', accent: '#3d6a5a',
    subtitle: 'Corte por edad, fármacos y momento de la muestra',
    incompleteMsg: 'Escribe la edad y el PSA.',
    fields: [
      n('edad', 'ps-edad', 'Edad (años)', 'ej. 61', 'a'), n('psa', 'ps-psa', 'PSA (ng/mL)', 'ej. 3,8', 'a', '0.1'),
      chk('inhibidor', 'ps-inh', 'Toma finasterida o dutasterida'),
      chk('reciente', 'ps-rec', 'Retención en las últimas 2 semanas; o biopsia, resección o prostatitis en las últimas 6'),
      chk('confirmado', 'ps-conf', 'Es la segunda muestra alta'),
      chk('tacto', 'ps-tac', 'Tacto rectal con nódulo o induración'),
      chk('corta', 'ps-corta', 'Esperanza de vida menor de 10 años')
    ],
    compute: v => psaTamizaje(v),
    format: r => formatear(r, 'American Cancer Society 2026 y NOM-048-SSA2-2017. Para varones sin síntomas ni cáncer de próstata previo.'),
    fragment: r => r.titulo
  },
  {
    key: 'vigilanciaPolipos', title: 'Después de quitar pólipos', accent: '#8a5a2e',
    subtitle: 'Cuándo repetir la colonoscopia',
    incompleteMsg: 'Escribe cuántos adenomas y cuántas lesiones serradas (0 si ninguna).',
    fields: [
      n('adenomas', 'vp-ad', 'Número de adenomas', '0 si ninguno', 'a'), n('serradas', 'vp-se', 'Lesiones serradas sésiles', '0 si ninguna', 'a'),
      chk('avanzado', 'vp-av', 'Un adenoma de 10 mm o más, velloso o con displasia de alto grado'),
      chk('serradaAvanzada', 'vp-sa', 'Lesión serrada de 10 mm o más, con displasia, o adenoma serrado tradicional'),
      chk('hiperplasico', 'vp-hi', 'Pólipo hiperplásico de 10 mm o más'),
      chk('fragmentos', 'vp-fr', 'Lesión de 20 mm o más quitada por fragmentos'),
      chk('mala', 'vp-ma', 'No llegó al ciego o la preparación fue mala'),
      chk('especial', 'vp-es', 'Cáncer de colon previo o familiar, síndrome hereditario o colitis')
    ],
    compute: v => vigilanciaPolipos(v),
    format: r => formatear(r, 'US Multi-Society Task Force 2020, para riesgo promedio y resección completa.'),
    fragment: r => r.titulo
  },
  {
    key: 'salidaCervical', title: '¿Puede salir del tamizaje cervical?', accent: '#7a4a8c',
    subtitle: 'A los 65 años no basta la edad',
    incompleteMsg: 'Escribe la edad, el antecedente y, si es de riesgo promedio, las pruebas previas.',
    fields: [
      n('edad', 'sc-edad', 'Edad (años)', 'ej. 66'),
      sel('antecedente', 'sc-ant', 'Antecedente', [{ value: 'promedio', label: 'Riesgo promedio, siempre normales' }, { value: 'bajo', label: 'Resultado anormal, sin lesión de alto grado' }, { value: 'alto', label: 'Lesión de alto grado tratada (CIN 2, CIN 3 o AIS)' }, { value: 'inmuno', label: 'VIH o inmunosupresión' }, { value: 'des', label: 'Exposición prenatal a dietilestilbestrol' }, { value: 'histerectomia', label: 'Sin cuello uterino y sin lesión de alto grado' }, { value: 'cancer', label: 'Cáncer cervical' }]),
      { ...sel('pruebas', 'sc-pru', 'Pruebas previas, si es de riesgo promedio', [{ value: 'vph', label: 'VPH negativo a los 60 y a los 65' }, { value: 'co', label: 'VPH con citología negativas a los 60 y a los 65' }, { value: 'cito', label: 'Tres citologías seguidas negativas, la última a los 65' }, { value: 'insuf', label: 'Menos que eso, o sin constancia' }]), required: false },
      op('anios', 'sc-an', 'Años de pruebas normales tras la alteración', 'ej. 12'),
      chk('sangrado', 'sc-sa', 'Sangrado vaginal anormal')
    ],
    compute: v => salidaCervical(v),
    format: r => formatear(r, 'American Cancer Society 2026, con su corrección, y USPSTF 2018 para la histerectomía.'),
    fragment: r => r.titulo
  },
  {
    key: 'schonbergDiez', title: 'Pronóstico a 10 años (Schonberg)', accent: '#5a5a5a',
    subtitle: '¿Vivirá lo suficiente para beneficiarse?',
    incompleteMsg: 'Completa edad, sexo, tabaco, salud percibida y hospitalizaciones.',
    fields: [
      n('edad', 'sh-edad', 'Edad (años)', 'ej. 77', 'a'),
      sel('sexo', 'sh-sexo', 'Sexo', [{ value: 'mujer', label: 'Mujer' }, { value: 'hombre', label: 'Hombre' }], 'a'),
      sel('tabaco', 'sh-tab', 'Tabaco', [{ value: 'nunca', label: 'Nunca (menos de 100 cigarrillos en la vida)' }, { value: 'ex', label: 'Dejó de fumar' }, { value: 'actual', label: 'Fuma' }]),
      sel('salud', 'sh-sal', '¿Cómo diría que está su salud?', [{ value: 'buena', label: 'Excelente o muy buena' }, { value: 'regular', label: 'Buena' }, { value: 'mala', label: 'Regular o mala' }]),
      sel('hosp', 'sh-hos', 'Hospitalizaciones en el último año', [{ value: 'cero', label: 'Ninguna' }, { value: 'una', label: 'Una' }, { value: 'dos', label: 'Dos o más' }]),
      chk('imc', 'sh-imc', 'Índice de masa corporal menor de 25'), chk('epoc', 'sh-epoc', 'EPOC'), chk('diabetes', 'sh-dm', 'Diabetes'),
      chk('cancer', 'sh-ca', 'Cáncer (sin contar piel, salvo melanoma)'),
      chk('aivd', 'sh-ai', 'Necesita ayuda para tareas como compras, dinero o labores de la casa'),
      chk('caminar', 'sh-cam', 'Le cuesta caminar varias cuadras')
    ],
    compute: v => schonbergDiez(v),
    format: r => formatear(r, 'Schonberg 2009 y 2017. Adultos de la comunidad en Estados Unidos: orienta, no decide. No se aplica a quien vive en una residencia o está hospitalizado.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
