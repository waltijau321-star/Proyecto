// topics/anorexia-nerviosa/calculators.js - ingreso del adulto, riesgo en adolescentes y ganancia de peso.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Ingreso: [2], umbrales de la APA; IMC menor de 14 y realimentación en el hospital, [5].   Adolescentes: [7], tabla 2, resumen de MEED.
//   Ganancia: meta de 0.5 a 1.4 kg por semana, [2]; aumentos de 400 a 500 kcal, [5].

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const red = (x, d = 1) => Math.round((x + 1e-9) * 10 ** d) / 10 ** d;
const fuera = (x, a, b) => num(x) && (x < a || x > b);

/* ---------- Ingreso del adulto ---------- */

export function anorexiaIngreso(v) {
  if (fuera(v.peso, 15, 300) || fuera(v.previo, 20, 400) || fuera(v.talla, 100, 230) || fuera(v.fc, 15, 250) || fuera(v.pas, 40, 260) || fuera(v.pad, 20, 160) || fuera(v.temp, 25, 43) || fuera(v.glucosa, 10, 900) || fuera(v.qtc, 250, 750))
    return R('invalido', 'Revisa los números', C_AMBAR, ['Talla en centímetros, peso en kilos, temperatura en °C, glucosa en mg/dL y QTc en milisegundos.']);
  const imc = num(v.peso) && num(v.talla) ? v.peso / (v.talla / 100) ** 2 : null;
  const perdida = num(v.peso) && num(v.previo) ? (v.previo - v.peso) / v.previo * 100 : null;
  const vit = [num(v.fc), num(v.pas) && num(v.pad), num(v.temp)];
  const mal = [];
  if (num(v.fc) && v.fc < 50) mal.push(`Pulso de ${v.fc}: menor de 50.`);
  if ((num(v.pas) && v.pas < 90) || (num(v.pad) && v.pad < 60)) mal.push('Presión menor de 90/60.');
  if (num(v.temp) && v.temp < 36) mal.push(`Temperatura de ${v.temp} °C: menor de 36.`);
  if (num(v.glucosa) && v.glucosa < 60) mal.push(`Glucosa de ${v.glucosa} mg/dL: menor de 60. Tratarla ya, con tiamina antes.`);
  if (num(v.qtc) && v.qtc > 450) mal.push(`QTc de ${v.qtc} ms: mayor de 450. Buscar potasio, magnesio o un fármaco.`);
  if (perdida !== null && perdida > 10) mal.push(`Perdió ${red(perdida)} % en 6 meses: más de 10 %.`);
  if (v.electrolitos) mal.push('Electrolitos alterados.');
  const otros = [];
  if (v.ayuno) otros.push('Casi no come desde hace días.');
  if (v.fracaso) otros.push('La consulta externa no ha bastado, o no tiene apoyo en casa.');
  if (v.purgas) otros.push('Purgas o ejercicio que no puede detener.');
  const datos = [];
  if (imc !== null) datos.push(`IMC: ${red(imc)} kg/m²${imc < 15 ? ', menor de 15: extremo' : ''}.`);
  if (perdida !== null && perdida <= 10) datos.push(perdida >= 0 ? `Pérdida en 6 meses: ${red(perdida)} %.` : 'No ha bajado de peso en 6 meses.');
  const extra = { imc: imc === null ? null : red(imc), perdida: perdida === null ? null : red(perdida), umbrales: mal.length };
  const hosp = imc !== null && imc < 14 ? ['IMC menor de 14: empezar a alimentar en el hospital.'] : [];
  if (v.suicidio) return R('suicidio', 'No dejarla sola: psiquiatría hoy', C_ROJO, ['Intención de suicidio: necesita atención hoy, sin importar el peso.', ...mal, ...hosp, ...otros, ...datos], extra);
  if (mal.length) return R('ingreso', `Valorar ingreso hoy: ${mal.length} ${mal.length === 1 ? 'umbral alterado' : 'umbrales alterados'}`, C_ROJO, [...mal, ...hosp, ...otros, ...datos, 'Medir fósforo, potasio y magnesio antes de alimentar.'], extra);
  if (hosp.length) return R('imc14', 'Ingreso para realimentar', C_ROJO, [...hosp, ...otros, ...datos], extra);
  if (imc !== null && imc < 15) return R('imc15', 'IMC menor de 15: valorar ingreso con el resto', C_NARANJA, ['El IMC solo no decide. Cuentan la velocidad con que bajó, los signos vitales y el apoyo.', ...otros, ...datos], extra);
  if (otros.length) return R('otros', 'Sin umbral médico, pero hay otras razones', C_AMBAR, [...otros, 'Valorar hospital de día o ingreso con el equipo.', ...datos], extra);
  if (!vit.every(Boolean)) return null;
  const falta = [!num(v.glucosa) && 'glucosa', !num(v.qtc) && 'electrocardiograma', perdida === null && 'peso de hace 6 meses'].filter(Boolean);
  return R('externo', 'Sin umbral de ingreso con estos datos', C_VERDE, [...(falta.length ? [`Falta: ${falta.join(', ')}.`] : []), 'Consulta externa con equipo, psicoterapia y peso cada semana.', 'Revisar electrolitos, sobre todo si purga.', ...datos], extra);
}

/* ---------- Adolescentes ---------- */

export function anorexiaAdolescente(v) {
  if (fuera(v.imc, 6, 60) || fuera(v.mediano, 12, 30) || fuera(v.fc, 15, 250) || fuera(v.temp, 25, 43) || fuera(v.qtc, 250, 750) || fuera(v.kilos, 0, 15))
    return R('invalido', 'Revisa los números', C_AMBAR, ['El IMC mediano sale de las tablas de crecimiento, según edad y sexo.']);
  const pct = num(v.imc) && num(v.mediano) ? v.imc / v.mediano * 100 : null;
  const datos = [];
  const suma = (n, t) => datos.push({ n, t });
  if (pct !== null) suma(pct < 70 ? 2 : pct <= 80 ? 1 : 0, `${red(pct)} % del IMC mediano.`);
  if (typeof v.kilos === 'number' && Number.isFinite(v.kilos) && v.kilos >= 0) suma(v.kilos >= 1 ? 2 : v.kilos >= 0.5 ? 1 : 0, `Pierde ${v.kilos} kg por semana.`);
  if (num(v.fc)) suma(v.fc < 40 ? 2 : v.fc <= 50 ? 1 : 0, `Pulso de ${v.fc}.`);
  if (num(v.temp)) suma(v.temp < 35.5 ? 2 : v.temp < 36 ? 1 : 0, `Temperatura de ${v.temp} °C.`);
  if (num(v.qtc) && ['mujer', 'hombre'].includes(v.sexo)) suma(v.qtc > (v.sexo === 'mujer' ? 460 : 450) ? 1 : 0, `QTc de ${v.qtc} ms.`);
  if (v.fosforo) suma(1, 'Fósforo bajo.');
  if (!datos.length) return null;
  const max = Math.max(...datos.map(d => d.n));
  const peor = datos.filter(d => d.n === max).map(d => d.t), resto = datos.filter(d => d.n !== max).map(d => d.t);
  const ex = { pct: pct === null ? null : red(pct), nivel: max };
  const sexo = num(v.qtc) && !['mujer', 'hombre'].includes(v.sexo) ? ['Elige el sexo para valorar el QTc.'] : [];
  if (max === 2) return R('alto', 'Riesgo alto', C_ROJO, [...peor.map(t => `<strong>${t}</strong>`), ...resto, 'Valoración en hospital hoy, con pediatría o medicina de adolescentes.', ...sexo], ex);
  if (max === 1) return R('preocupa', 'Riesgo que preocupa', C_NARANJA, [...peor.map(t => `<strong>${t}</strong>`), ...resto, 'Comentarlo hoy con el equipo. QTc largo o fósforo bajo también pueden ser de riesgo alto: ver el resto de los datos.', ...sexo], ex);
  return R('moderado', 'Riesgo moderado con estos datos', C_AMBAR, [...peor, 'No es «sin riesgo»: control en días, con electrolitos.', ...sexo], ex);
}

/* ---------- Ganancia de peso ---------- */

export function anorexiaGanancia(v) {
  if (!num(v.inicial) || !num(v.actual) || !num(v.dias)) return null;
  if (fuera(v.inicial, 15, 300) || fuera(v.actual, 15, 300) || v.dias > 365) return R('invalido', 'Revisa los números', C_AMBAR, ['Pesos en kilos y días entre las dos medidas.']);
  const semana = red((v.actual - v.inicial) / v.dias * 7, 2);
  const ex = { semana };
  const cab = `Cambio: ${semana > 0 ? '+' : ''}${semana} kg por semana.`;
  const corto = v.dias < 4 ? ['Con menos de 4 días, el peso refleja sobre todo agua. Repetir.'] : [];
  if (v.baja) return R('electrolitos', 'Primero, los electrolitos', C_ROJO, [cab, 'Reponer fósforo, potasio o magnesio, y no subir calorías hasta que estén estables.', 'No suspender la alimentación por completo.', ...corto], ex);
  if (semana > 1.4 || v.edema) return R('rapida', v.edema ? 'Hay edema: parte del peso es agua' : 'Más de 1.4 kg por semana: buscar edema', C_NARANJA, [cab, 'Revisar piernas, pulmones, sodio y si dejó de purgar hace poco.', 'Sin edema ni alteraciones, no hace falta quitar calorías.', ...corto], ex);
  if (semana >= 0.5) return R('meta', 'En la meta', C_VERDE, [cab, 'Meta en el hospital: de 0.5 a 1.4 kg por semana.', 'Seguir igual y vigilar electrolitos.', ...corto], ex);
  return R('lenta', semana <= 0 ? 'No está subiendo' : 'Sube menos de lo esperado', C_AMBAR, [cab, 'Hospitalizada: subir 400 a 500 kcal al día y revisar en 2 o 3 días.', 'Preguntar por comida que no termina, vómito, laxantes y ejercicio.', 'En consulta externa: si sigue bajando, revisar los criterios de ingreso.', ...corto], ex);
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options], required: false });

export const calculators = [
  {
    key: 'anorexiaIngreso', title: 'Anorexia: ¿valorar ingreso?', accent: C_ROJO,
    subtitle: 'Adultos, forma típica o atípica',
    incompleteMsg: 'Escribe al menos pulso, presión y temperatura, o marca un dato de alarma.',
    fields: [
      chk('suicidio', 'anx-sui', 'Intención de suicidio'),
      n('fc', 'anx-fc', 'Pulso en reposo', 'ej. 46', 'anx1'),
      n('temp', 'anx-tem', 'Temperatura (°C)', 'ej. 36.2', 'anx1', '0.1'),
      n('pas', 'anx-pas', 'Presión sistólica', 'ej. 88', 'anx2'),
      n('pad', 'anx-pad', 'Presión diastólica', 'ej. 58', 'anx2'),
      n('glucosa', 'anx-glu', 'Glucosa (mg/dL)', 'ej. 72', 'anx3'),
      n('qtc', 'anx-qtc', 'QTc (ms)', 'ej. 430', 'anx3'),
      n('peso', 'anx-pes', 'Peso actual (kg)', 'ej. 44', 'anx4', '0.1'),
      n('previo', 'anx-pre', 'Peso hace 6 meses (kg)', 'ej. 55', 'anx4', '0.1'),
      n('talla', 'anx-tal', 'Talla (cm)', 'ej. 163'),
      chk('electrolitos', 'anx-ele', 'Sodio, potasio, magnesio o fósforo alterados'),
      chk('ayuno', 'anx-ayu', 'Casi no come desde hace días'),
      chk('purgas', 'anx-pur', 'Purgas o ejercicio que no puede detener'),
      chk('fracaso', 'anx-fra', 'La consulta externa no ha bastado, o no hay apoyo')
    ],
    compute: v => anorexiaIngreso(v),
    format: r => formatear(r, 'Umbrales de la APA, citados por Toppino y colaboradores, 2024. Orientan: la decisión es clínica.'),
    fragment: r => r.titulo
  },
  {
    key: 'anorexiaAdolescente', title: 'Anorexia en adolescentes: riesgo médico', accent: C_NARANJA,
    subtitle: 'De 10 a 18 años. Manda el dato peor',
    incompleteMsg: 'Escribe por lo menos un dato. Para el QTc, elige también el sexo.',
    fields: [
      n('imc', 'anj-imc', 'IMC actual', 'ej. 15.2', 'anj1', '0.1'),
      n('mediano', 'anj-med', 'IMC mediano de su edad', 'ej. 20', 'anj1', '0.1'),
      n('kilos', 'anj-kil', 'Kilos que pierde por semana', 'ej. 0.6', null, '0.1'),
      n('fc', 'anj-fc', 'Pulso en reposo', 'ej. 44', 'anj2'),
      n('temp', 'anj-tem', 'Temperatura (°C)', 'ej. 35.8', 'anj2', '0.1'),
      sel('sexo', 'anj-sex', 'Sexo', [{ value: 'mujer', label: 'Mujer' }, { value: 'hombre', label: 'Hombre' }]),
      n('qtc', 'anj-qtc', 'QTc (ms)', 'ej. 440'),
      chk('fosforo', 'anj-fos', 'Fósforo bajo')
    ],
    compute: v => anorexiaAdolescente(v),
    format: r => formatear(r, 'Resumen de la guía británica MEED, en Brennan y colaboradores, 2023. No incluye todos sus apartados.'),
    fragment: r => r.titulo
  },
  {
    key: 'anorexiaGanancia', title: 'Ganancia de peso al realimentar', accent: C_VERDE,
    subtitle: 'Kilos por semana y qué hacer',
    incompleteMsg: 'Escribe los dos pesos y los días.',
    fields: [
      n('inicial', 'ang-ini', 'Peso inicial (kg)', 'ej. 40', 'ang1', '0.1'),
      n('actual', 'ang-act', 'Peso actual (kg)', 'ej. 41.2', 'ang1', '0.1'),
      n('dias', 'ang-dia', 'Días entre los dos pesos', 'ej. 7'),
      chk('edema', 'ang-ede', 'Tiene edema'),
      chk('baja', 'ang-baj', 'Fósforo, potasio o magnesio están cayendo')
    ],
    compute: v => anorexiaGanancia(v),
    format: r => formatear(r, 'Toppino y colaboradores, 2024, y Gibson y colaboradores, 2024.'),
    fragment: r => r.titulo
  }
];
