// topics/soporte-sintomas-cancer/calculators.js - Síntomas, inicio y ajuste de morfina, cambio de opioide, caquexia y obstrucción maligna.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   edmonton: [20] cortes 1 a 3, 4 a 6 y 7 a 10; cambio de 1 punto.
//   ajusteMorfina: [1] tabla 1 (inicio) y rescate de 10 a 15 %; [2] dosis de inicio en quien no toma opioides.
//   cambioOpioide: [1] tabla 2 y [2] tabla de factores. Si difieren, en cada sentido se usa el factor que da la dosis menor. Reducción de 25 a 50 %: [3].
//   caquexiaCancer: [13] tabla 1 y metas. obstruccionMaligna: [10] y [11].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const es = x => typeof x === 'number' && Number.isFinite(x);
const num = x => es(x) && x > 0;
const coma = (x, d = 0) => String(Number(x.toFixed(d))).replace('.', ',');
// Redondeo hacia abajo a una cantidad que se pueda medir.
const medible = x => x >= 20 ? Math.floor(x / 5) * 5 : x >= 5 ? Math.floor(x) : Math.floor(x * 2) / 2;
const mg = x => coma(medible(x), 1);

/* ---------- Edmonton ---------- */

const SINT = [['dolor', 'Dolor'], ['cansancio', 'Cansancio'], ['somnolencia', 'Somnolencia'], ['nausea', 'Náusea'], ['apetito', 'Falta de apetito'], ['aire', 'Falta de aire'], ['tristeza', 'Tristeza'], ['ansiedad', 'Ansiedad'], ['bienestar', 'Malestar general']];

export function edmonton(v) {
  const xs = SINT.filter(([k]) => es(v[k]));
  if (!xs.length || xs.some(([k]) => v[k] < 0 || v[k] > 10)) return null;
  const nombres = f => xs.filter(([k]) => f(v[k])).sort((a, b) => v[b[0]] - v[a[0]]).map(([k, n]) => `${n.toLowerCase()} (${coma(v[k], 1)})`).join(', ');
  const g = nombres(x => x >= 7), m = nombres(x => x >= 4 && x < 7), l = nombres(x => x > 0 && x < 4);
  const falta = SINT.length - xs.length;
  return { clave: g ? 'grave' : m ? 'moderado' : l ? 'leve' : 'ninguno', titulo: g ? 'Hay síntomas graves' : m ? 'Hay síntomas moderados' : l ? 'Síntomas leves' : 'Sin síntomas hoy', color: g ? C_ROJO : m ? C_AMBAR : C_VERDE, detalle: [
    ...(g ? [`Graves, tratar hoy: ${g}.`] : []), ...(m ? [`Moderados, ajustar el tratamiento: ${m}.`] : []), ...(l ? [`Leves: ${l}.`] : []),
    ...(v.tristeza >= 4 || v.ansiedad >= 4 ? ['Tristeza o ansiedad de 4 o más: valorar ánimo y preguntar por ideas de muerte.'] : []),
    ...(v.somnolencia >= 4 ? ['Somnolencia: revisar opioides, sedantes, calcio y creatinina.'] : []),
    ...(falta ? [`Faltan ${falta} de 9 síntomas.`] : []),
    g ? 'Repetir en 24 horas.' : 'Repetir en la siguiente visita. Un cambio de 1 punto ya cuenta.'] };
}

/* ---------- Morfina: iniciar y ajustar ---------- */

export function ajusteMorfina(v) {
  if (!v.situacion || !es(v.dolor) || v.dolor < 0 || v.dolor > 10) return null;
  if (v.sedado) return { clave: 'sedado', titulo: 'No subir la dosis', color: C_ROJO, detalle: ['Contar respiraciones y medir saturación ahora.', 'Si respira lento: naloxona en dosis pequeñas y repetidas.', 'Si respira bien: omitir la siguiente dosis, y buscar falla renal, calcio alto y otros sedantes.'] };
  const renal = v.renal ? ['Riñón: la morfina se acumula. Preferir buprenorfina o fentanilo; pedir apoyo.'] : [];
  const lax = 'Laxante desde hoy.';
  if (v.situacion === 'nuevo') {
    if (v.dolor < 4) return { clave: 'no-opioide', titulo: 'Dolor leve: sin opioide por ahora', color: C_VERDE, detalle: ['Paracetamol o un antiinflamatorio, si no hay contraindicación.', 'Volver a medir en 24 a 72 horas.'] };
    if (v.renal) return { clave: 'nuevo-renal', titulo: 'No iniciar con morfina de rutina', color: C_ROJO, detalle: [...renal, 'Si no hay otra opción: dosis más baja, más espaciada y con vigilancia.', lax] };
    const d = v.fragil || v.dolor <= 6 ? 2.5 : 5;
    return { clave: d === 5 ? 'nuevo-5' : 'nuevo-25', dosis: d, titulo: `Iniciar morfina oral: ${coma(d, 1)} mg cada 4 horas`, color: C_AMBAR, detalle: [`Rescate: ${coma(d, 1)} mg si duele, con al menos 1 hora entre rescates.`, 'Morfina de liberación rápida, no prolongada.', lax, 'Revisar a las 24 horas: sumar fijo y rescates, y ajustar.', ...(v.dolor >= 7 ? ['Dolor de 7 o más: considerar hospital para controlarlo en horas.'] : [])] };
  }
  if (!num(v.fija) || v.fija > 2000 || (es(v.rescates) && (v.rescates < 0 || v.rescates > 2000))) return null;
  const r = es(v.rescates) ? v.rescates : 0, total = v.fija + r;
  const rescate = t => `${mg(t * .1)} a ${mg(t * .15)} mg`;
  if (v.dolor < 4) return { clave: 'estable', total, titulo: 'Dolor controlado', color: C_VERDE, detalle: [`Mantener ${coma(v.fija, 1)} mg al día como dosis fija.`, `Rescate: ${rescate(v.fija)}.`, ...(r > v.fija * .5 ? ['Usa muchos rescates: valorar pasarlos a la dosis fija.'] : []), 'Estable por 2 a 3 días: pasar a liberación prolongada con el mismo total.', ...renal, 'Seguir con laxante.'] };
  if (v.renal) return { clave: 'subir-renal', total, titulo: 'No subir la morfina: cambiar de opioide', color: C_ROJO, detalle: [`Ayer tomó ${coma(total, 1)} mg en total.`, ...renal, 'Vigilar sueño, sacudidas y confusión.'] };
  if (r === 0) return { clave: 'sin-rescates', total, titulo: 'Dolor sin control y sin rescates', color: C_AMBAR, detalle: ['Preguntar por qué no los tomó: miedo, sueño, náusea o falta de indicación.', `Rescate: ${rescate(v.fija)}. Indicarlo hoy y sumar a las 24 horas.`, 'Buscar dolor de nervio o una causa nueva.'] };
  const tope = v.fragil ? .25 : .5, salto = r / v.fija, nueva = salto > tope ? v.fija * (1 + tope) : total;
  return { clave: salto > tope ? 'subir-tope' : 'subir', total, nueva, titulo: `Nueva dosis fija: ${mg(nueva)} mg al día`, color: C_AMBAR, detalle: [
    `Ayer tomó ${coma(v.fija, 1)} mg fijos y ${coma(r, 1)} mg de rescate: ${coma(total, 1)} mg.`,
    ...(salto > tope ? [`El aumento pasaba de ${tope * 100} %: aquí se limita a eso. Hacerlo por pasos y buscar otra causa.`] : []),
    `Cada 4 horas: ${mg(nueva / 6)} mg.`, `Rescate: ${rescate(nueva)}.`, 'Revisar sueño y respiración a las 24 horas.', 'Seguir con laxante.'] };
}

/* ---------- Cambio de opioide ---------- */

// aMorfina: por cuánto se multiplica para llegar a morfina oral. deMorfina: entre cuánto se divide para llegar al nuevo.
const OP = {
  morfinaVO: ['Morfina oral', 'mg al día', 1, 1], morfinaSC: ['Morfina subcutánea', 'mg al día', 2, 2], morfinaIV: ['Morfina intravenosa', 'mg al día', 3, 3],
  oxicodona: ['Oxicodona oral', 'mg al día', 1.5, 2], hidromorfona: ['Hidromorfona oral', 'mg al día', 5, 5], tapentadol: ['Tapentadol oral', 'mg al día', 0.4, 0.4],
  tramadol: ['Tramadol oral', 'mg al día', 0.2, 0.2], fentanilo: ['Fentanilo en parche', 'µg por hora', 2.4, 2.4]
};
const PARCHES = [100, 75, 50, 25, 12];

export function cambioOpioide(v) {
  const a = OP[v.de], b = OP[v.a];
  if (!a || !b || !num(v.dosis) || !v.motivo) return null;
  if (v.dosis > (v.de === 'fentanilo' ? 400 : 3000)) return null;
  if (v.de === v.a) return { clave: 'igual', titulo: 'Es el mismo opioide', color: C_AZUL, detalle: ['Elige otro opioide de destino.'] };
  const ome = v.dosis * a[2];
  const red = v.motivo === 'toxicidad' || v.fragil ? .5 : .25;
  const teor = ome / b[3], d = teor * (1 - red);
  const renal = v.renal ? [/morfina|hidromorfona|tapentadol|tramadol/.test(v.a) ? 'Riñón: este opioide o sus productos se acumulan. Preferir fentanilo o buprenorfina.' : v.a === 'oxicodona' ? 'Riñón: oxicodona con cautela, dosis menor.' : 'Riñón: el fentanilo no necesita ajuste.'] : [];
  const comun = [`Equivale a ${coma(ome, 0)} mg de morfina oral al día.`, `Dosis calculada: ${coma(teor, 1)} ${b[1]}. Se baja ${red * 100} %.`];
  const alta = ome > 200 ? ['Dosis alta: hacer el cambio con un especialista, de preferencia en el hospital.'] : [];
  if (v.a === 'fentanilo') {
    if (d > 112) return { clave: 'parche-alto', ome, titulo: 'Dosis muy alta: no calcular aquí', color: C_ROJO, detalle: [...comun, 'Pasa de 100 µg por hora. Hacer el cambio con un especialista, en el hospital.', ...renal] };
    const p = PARCHES.find(x => x <= d + .5);
    if (!p) return { clave: 'parche-no', ome, titulo: 'Dosis muy baja para un parche', color: C_AMBAR, detalle: [...comun, 'El parche menor es de 12 µg por hora. Seguir con un opioide oral en dosis baja.', ...renal] };
    return { clave: 'parche', ome, parche: p, titulo: `Parche de fentanilo de ${p} µg por hora`, color: alta.length ? C_ROJO : C_AMBAR, detalle: [...comun, 'Cambiarlo cada 72 horas. Solo si el dolor está estable.', v.motivo === 'toxicidad' ? 'Suspender el opioide anterior. Mientras el parche actúa (unas 12 horas), solo rescates.' : 'Mantener el opioide anterior las primeras 12 horas.', `Rescate: morfina oral ${mg(p * 2.4 * .1)} a ${mg(p * 2.4 * .15)} mg${v.renal ? ', o mejor uno sin riesgo renal' : ''}.`, ...renal, ...alta] };
  }
  const tope = { tramadol: 400, tapentadol: 500 }[v.a];
  if (tope && d > tope) return { clave: 'tope', ome, titulo: `${b[0]} no alcanza`, color: C_ROJO, detalle: [...comun, `Pasaría de ${tope} mg al día, el máximo. Elegir un opioide potente sin techo.`, ...renal, ...alta] };
  const parche = v.de === 'fentanilo' ? ['Quitar el parche: sigue liberando de 12 a 24 horas. Iniciar el nuevo opioide fijo después de unas 12 horas; antes, solo rescates.'] : [];
  return { clave: 'cambio', ome, nueva: medible(d), titulo: `${b[0]}: ${mg(d)} ${b[1]}`, color: alta.length ? C_ROJO : C_AMBAR, detalle: [...comun, ...(tope || v.a === 'morfinaIV' || v.a === 'morfinaSC' ? [] : [`Rescate: ${mg(d * .1)} a ${mg(d * .15)} mg.`]), ...parche, 'Revisar sueño, respiración y dolor a las 24 horas.', ...renal, ...alta] };
}

/* ---------- Caquexia ---------- */

export function caquexiaCancer(v) {
  if (!num(v.peso) || !num(v.talla) || !num(v.previo)) return null;
  const m = v.talla > 3 ? v.talla / 100 : v.talla;
  if (m < 1 || m > 2.3 || v.peso > 350 || v.previo > 350 || v.peso < 20) return null;
  const imc = v.peso / (m * m), pierde = (v.previo - v.peso) / v.previo * 100;
  const cambio = pierde > .05 ? `Perdió ${coma(pierde, 1)} % en 6 meses.` : 'No ha perdido peso en 6 meses.';
  const datos = `${cambio} Índice de masa corporal: ${coma(imc, 1)}.`;
  const fen = pierde > 5 || imc < 20 || v.musculo;
  const edema = v.edema ? ['Edema o ascitis: el peso real es menor. Medir músculo.'] : [];
  if (!fen) return { clave: 'no', titulo: 'No cumple criterios de caquexia', color: C_VERDE, detalle: [datos, ...edema, ...(v.inflamacion || v.pocaComida ? ['Hay riesgo: consejo de nutrición ahora.'] : []), 'Repetir el peso cada mes durante el tratamiento.'] };
  const kcal = [25, 30].map(x => Math.round(v.peso * x / 50) * 50), prot = Math.round(v.peso * 1.2);
  const metas = v.semanas ? ['Pronóstico de semanas: comer por gusto, sin metas ni sondas. Alivio primero.'] : [`Meta: ${kcal[0]} a ${kcal[1]} kcal y al menos ${prot} g de proteína al día.`, 'Consejo de nutrición, ejercicio de fuerza y tratar lo que impide comer.', 'Apetito: olanzapina 2,5 mg por la noche. Corticoide, 2 a 3 semanas como máximo.'];
  if (v.inflamacion) return { clave: v.semanas ? 'caquexia-semanas' : 'caquexia', titulo: 'Caquexia por cáncer', color: C_ROJO, detalle: [datos, ...edema, ...metas] };
  if (v.pocaComida) return { clave: 'ayuno', titulo: 'Desnutrición por comer poco', color: C_AMBAR, detalle: [datos, ...edema, 'Sin inflamación: suele responder a la comida.', ...metas.slice(0, v.semanas ? 1 : 2), ...(v.semanas ? [] : ['Vigilar fósforo y potasio al volver a comer si lleva días sin hacerlo.'])] };
  return { clave: 'falta-causa', titulo: 'Bajo peso o pérdida: falta la causa', color: C_AMBAR, detalle: [datos, ...edema, 'Medir proteína C reactiva y preguntar cuánto come.', 'Con inflamación es caquexia. Con poca comida, desnutrición por ayuno.', ...metas.slice(0, 1)] };
}

/* ---------- Obstrucción maligna ---------- */

export function obstruccionMaligna(v) {
  if (v.alarma) return { clave: 'alarma', titulo: 'Posible perforación o isquemia', color: C_ROJO, detalle: ['Cirugía ahora, según los objetivos de la persona.', 'Antibiótico, líquidos y analgesia.', 'No dar metoclopramida ni laxantes.'] };
  if (!v.grado || !v.nivel) return null;
  const parcial = v.grado === 'parcial';
  const anti = parcial && !v.colico ? 'Antiemético: metoclopramida. Suspender si aparece cólico.' : 'Antiemético: haloperidol. No dar metoclopramida.';
  const plan = v.nivel === 'desconocido' ? 'Tomografía para contar los niveles.' : v.nivel === 'varios' ? 'Varios niveles: tratamiento médico. Cirugía solo en casos muy seleccionados.' : v.nivel === 'colon' ? 'Un nivel en colon: valorar endoprótesis.' : 'Un nivel en intestino delgado: valorar cirugía si el estado general lo permite.';
  const debil = v.fragil && (v.nivel === 'colon' || v.nivel === 'delgado') ? [v.nivel === 'colon' ? 'Un nivel en colon, con mal estado general: endoprótesis, no cirugía.' : 'Un nivel en intestino delgado, con mal estado general: tratamiento médico. La cirugía tiene riesgo alto.'] : [];
  return { clave: `${v.grado}-${v.nivel}`, titulo: `Obstrucción ${parcial ? 'parcial' : 'completa'}`, color: parcial ? C_AMBAR : C_ROJO, detalle: [
    'Octreótida para reducir secreciones y vómito. Si no hay, butilhioscina.', anti, ...(v.colico ? ['Cólico: butilhioscina y opioide.'] : ['Opioide si hay dolor.']), ...(debil.length ? debil : [plan]),
    ...(v.vomito ? ['Vómito que no cede: sonda por pocos días y valorar gastrostomía.'] : []),
    parcial ? 'Laxante osmótico: solo si evacúa y sin cólico.' : 'Sin laxantes.', 'Descartar adherencias, hernia y tapón de heces: se curan.'] };
}

/* ---------- Descriptores ---------- */

const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', label, placeholder, step, min: '0', ...(row ? { row } : {}) });
// El motor exige todo campo numérico que no diga required: false.
const op = (...a) => ({ ...n(...a), required: false });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });
const OPCIONES = Object.entries(OP).map(([k, o]) => [k, `${o[0]} (${o[1]})`]);

export const calculators = [
  {
    key: 'edmonton', title: 'Escala de síntomas de Edmonton', accent: '#3d6b6b',
    subtitle: 'Nueve síntomas del 0 al 10, en este momento',
    incompleteMsg: 'Escribe al menos un síntoma, de 0 a 10.',
    fields: SINT.map(([k, l], i) => op(k, 'ssc-e-' + k, l, '0 a 10', i < 8 ? 'e' + Math.floor(i / 2) : undefined)),
    compute: v => edmonton(v),
    format: r => formatear(r, '0 es nada y 10 lo peor posible. Los contesta la persona; si no puede, quien la cuida. Hui y Bruera 2017.'),
    fragment: r => r.titulo
  },
  {
    key: 'ajusteMorfina', title: 'Morfina oral: iniciar y ajustar', accent: '#6b3a6b',
    subtitle: 'Dosis fija y rescate, en adultos con cáncer',
    incompleteMsg: 'Elige la situación y escribe el dolor. Si ya toma morfina, también la dosis fija de 24 horas.',
    fields: [
      sel('situacion', 'ssc-m-sit', 'Situación', [['nuevo', 'No toma opioides'], ['toma', 'Ya toma morfina oral']]),
      n('dolor', 'ssc-m-dol', 'Dolor ahora (0 a 10)', 'ej. 7'),
      op('fija', 'ssc-m-fij', 'Dosis fija de 24 horas (mg)', 'ej. 60', 'a'), op('rescates', 'ssc-m-res', 'Rescates de 24 horas (mg)', 'ej. 20', 'a'),
      chk('fragil', 'ssc-m-fra', 'Persona mayor, frágil o con falla hepática'), chk('renal', 'ssc-m-ren', 'Depuración menor de 30 mL/min'), chk('sedado', 'ssc-m-sed', 'Cuesta despertarla o respira lento')
    ],
    compute: v => ajusteMorfina(v),
    format: r => formatear(r, 'Rescate de 10 a 15 %: SEOM 2017. El tope por aumento (50 %, o 25 % en personas frágiles) es una medida de seguridad de esta calculadora. No sustituye la revisión de la persona.'),
    fragment: r => r.titulo
  },
  {
    key: 'cambioOpioide', title: 'Cambio de opioide', accent: '#5a4a7a',
    subtitle: 'Equivalencia con reducción de seguridad',
    incompleteMsg: 'Elige los dos opioides y el motivo, y escribe la dosis.',
    fields: [
      sel('de', 'ssc-c-de', 'Opioide actual', OPCIONES), n('dosis', 'ssc-c-dos', 'Dosis de 24 horas, o µg por hora si es parche', 'ej. 90', undefined, '0.1'),
      sel('a', 'ssc-c-a', 'Opioide nuevo', OPCIONES), sel('motivo', 'ssc-c-mot', 'Motivo del cambio', [['dolor', 'No alivia'], ['toxicidad', 'Efectos que no tolera'], ['via', 'No puede tragar u otro']]),
      chk('fragil', 'ssc-c-fra', 'Persona mayor o frágil'), chk('renal', 'ssc-c-ren', 'Depuración menor de 30 mL/min')
    ],
    compute: v => cambioOpioide(v),
    format: r => formatear(r, 'Sumar los rescates a la dosis de 24 horas. SEOM 2017, CDC 2022 y Treillet 2018. Si las tablas difieren, se usa la que da la dosis menor. No incluye metadona ni buprenorfina: referir. Que otro médico revise la cuenta.'),
    fragment: r => r.titulo
  },
  {
    key: 'caquexiaCancer', title: 'Pérdida de peso en cáncer', accent: '#8c5a2e',
    subtitle: 'Caquexia o ayuno, y metas de nutrición',
    incompleteMsg: 'Escribe el peso actual, el de hace 6 meses y la talla.',
    fields: [
      n('peso', 'ssc-q-pes', 'Peso actual (kg)', 'ej. 54', 'a', '0.1'), n('previo', 'ssc-q-pre', 'Peso hace 6 meses (kg)', 'ej. 62', 'a', '0.1'), n('talla', 'ssc-q-tal', 'Talla (cm)', 'ej. 162'),
      chk('musculo', 'ssc-q-mus', 'Músculo bajo al medirlo o al explorar'), chk('inflamacion', 'ssc-q-inf', 'Proteína C reactiva alta o tumor activo con inflamación'), chk('pocaComida', 'ssc-q-com', 'Come la mitad o menos desde hace más de una semana'), chk('edema', 'ssc-q-ede', 'Edema o ascitis'), chk('semanas', 'ssc-q-sem', 'Pronóstico de semanas')
    ],
    compute: v => caquexiaCancer(v),
    format: r => formatear(r, 'ESMO 2021 y Sandhya 2023. Para el diagnóstico GLIM completo, ver el tema de desnutrición.'),
    fragment: r => r.titulo
  },
  {
    key: 'obstruccionMaligna', title: 'Obstrucción intestinal maligna', accent: '#7a3d2e',
    subtitle: 'Qué dar y qué evitar',
    incompleteMsg: 'Elige si es parcial o completa y cuántos niveles hay.',
    fields: [
      sel('grado', 'ssc-o-gra', 'Tipo', [['parcial', 'Parcial: aún pasa gas o heces'], ['completa', 'Completa: no pasa nada']]),
      sel('nivel', 'ssc-o-niv', 'Niveles en la tomografía', [['colon', 'Uno, en el colon'], ['delgado', 'Uno, en intestino delgado'], ['varios', 'Varios'], ['desconocido', 'Aún sin tomografía']]),
      chk('alarma', 'ssc-o-ala', 'Fiebre, vientre rígido, choque o aire libre'), chk('colico', 'ssc-o-col', 'Dolor tipo cólico'), chk('vomito', 'ssc-o-vom', 'Vómito que no cede'), chk('fragil', 'ssc-o-fra', 'Mal estado general')
    ],
    compute: v => obstruccionMaligna(v),
    format: r => formatear(r, 'MASCC 2021 y 2022. La mayor parte se apoya en estudios pequeños. Definir antes los objetivos de la persona.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
