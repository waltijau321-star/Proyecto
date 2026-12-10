// topics/valoracion-geriatrica-integral/calculators.js
// 3 herramientas, todas con compute() puro (se prueban con casos en tests.js):
// - vgi-indicacion: si la VGI está indicada según el escenario del hospital, con la figura 2 (p. 158)
//   y las tablas 1 y 2 (p. 159-160) de la guía S3 alemana (Kumlehn, Dtsch Arztebl Int 2025).
//   Bibliografía [1] del tema. Paciente geriátrico por definición: indicada en cualquier escenario
//   (tabla 1, n.º 2). Geriatría aguda: sin cribado. Urgencias, fractura de cadera y cirugía: cribado
//   positivo con ISAR 2 o más, CFS de 4 a 7 u otro validado con su corte (figura 2). Oncología: 70 o
//   más, o 65 a 69 con G8 de 14 o menos (tabla 2, oncología n.º 2). El texto de la p. 159 dice
//   "14 or more"; se sigue la tabla y la figura ("≤ 14"), que coinciden con [2] y [3].
// - g8: el cuestionario G8 con la puntuación de cada respuesta del apéndice S1 del estudio ONCODAGE
//   ([3]); alterado con 14 o menos ([3] métodos; [1] tabla 2; [2] tabla 3).
// - pga-asco: dominios alterados de la Valoración Geriátrica Práctica, con los umbrales y las
//   recomendaciones de la tabla 3 de la guía ASCO 2023 ([2]).
// Los valores de los select van como texto y se convierten aquí: un select con `numeric` convierte
// "Selecciona" ('') en 0, y en el G8 eso puntuaría una respuesta que nadie dio.
// Sin em dash en el archivo (ver [[feedback-no-em-dash]]).

const enRango = (x, min, max) => typeof x === 'number' && isFinite(x) && x >= min && x <= max;

/* ---------------- Indicación de la VGI por escenario ---------------- */
// escenario: 'geriatria' | 'urgencias' | 'oncologia' | 'cadera' | 'cirugia'. edad en años.
// geriatrico: cumple la definición de paciente geriátrico. Cribado, opcionales: isar (0 a 6), cfs
// ('1' a '9' o ''), g8 (0 a 17), otro (otro instrumento validado positivo con su corte).
// Devuelve null (incompleto), { invalido, motivo } o
// { estado: 'indicada' | 'no-indicada' | 'falta-cribado' | 'fuera', motivos: [string], plan, nota }.
const PLAN_ESCENARIO = {
  geriatria: 'VGI con todas las dimensiones relevantes para el tratamiento, sin cribado previo (recomendación fuerte, A): más pacientes siguen viviendo en casa y menos se institucionalizan.',
  urgencias: 'Intervenir ya en urgencias en lo que se pueda y planificar la VGI para la atención posterior, en el ingreso o en consulta.',
  oncologia: 'VGI antes de iniciar el tratamiento sistémico, para bajar la toxicidad de grado 3 o más; no retrasa el inicio.',
  cadera: 'VGI y comanejo ortogeriátrico perioperatorio interdisciplinario: menos institucionalización, mejor funcionalidad y menos complicaciones, delirium incluido.',
  cirugia: 'Tratamiento adaptado a la VGI: menos delirium posoperatorio y estancia más corta. La indicación quirúrgica y la operabilidad se deciden por el riesgo individual, no por la edad.'
};
const CFS_NOMBRE = {
  1: 'muy en forma', 2: 'en forma', 3: 'manejándose bien', 4: 'fragilidad muy leve', 5: 'fragilidad leve',
  6: 'fragilidad moderada', 7: 'fragilidad grave', 8: 'fragilidad muy grave', 9: 'enfermedad terminal'
};
export function indicacionVGI({ escenario, edad, geriatrico, isar, cfs, g8, otro }) {
  if (!PLAN_ESCENARIO[escenario] || edad == null) return null;
  if (!enRango(edad, 18, 120)) return { invalido: true, motivo: 'Revisa la edad: de 18 a 120 años.' };
  if (isar != null && !(Number.isInteger(isar) && isar >= 0 && isar <= 6)) return { invalido: true, motivo: 'El ISAR va de 0 a 6 puntos, en números enteros.' };
  if (g8 != null && !(enRango(g8, 0, 17) && Number.isInteger(g8 * 2))) return { invalido: true, motivo: 'El G8 va de 0 a 17 puntos, en pasos de medio punto.' };
  const nivel = cfs ? Number(cfs) : null;
  if (nivel != null && !(Number.isInteger(nivel) && nivel >= 1 && nivel <= 9)) return { invalido: true, motivo: 'La Escala Clínica de Fragilidad va de 1 a 9.' };

  const plan = PLAN_ESCENARIO[escenario];
  const notas = [];
  if (edad < 65 && !geriatrico) {
    return { estado: 'fuera', motivos: [`${edad} años, sin criterios de paciente geriátrico`], plan: 'La guía se dirige al paciente geriátrico, por lo general de 65 años o más, con multimorbilidad y autonomía limitada.', nota: '' };
  }
  if (escenario === 'geriatria') {
    return { estado: 'indicada', motivos: ['paciente de la unidad de geriatría aguda'], plan, nota: '' };
  }
  if (geriatrico) {
    if (escenario === 'cadera' && edad < 70) notas.push('La recomendación de la guía para la fractura de cadera se formula para 70 años o más.');
    return { estado: 'indicada', motivos: ['cumple la definición de paciente geriátrico'], plan, nota: notas.join(' ') };
  }

  if (escenario === 'oncologia') {
    if (edad >= 70) return { estado: 'indicada', motivos: [`${edad} años: todo paciente de 70 o más`], plan, nota: g8 != null && g8 > 14 ? 'Con 70 años o más la VGI se indica aunque el G8 sea normal.' : '' };
    if (g8 == null) return { estado: 'falta-cribado', motivos: [`${edad} años, menos de 70`], plan: 'Hacer el G8: con 14 o menos, VGI antes del tratamiento sistémico.', nota: '' };
    if (g8 <= 14) return { estado: 'indicada', motivos: [`G8 de ${g8} (alterado: 14 o menos)`], plan, nota: '' };
    return { estado: 'no-indicada', motivos: [`G8 de ${g8}, normal`, `${edad} años, menos de 70`], plan: 'Con 65 a 69 años y G8 normal, esta regla no indica la VGI antes del tratamiento sistémico. ASCO recomienda de todos modos valorar los dominios geriátricos en todo mayor de 65 con cáncer.', nota: '' };
  }

  // Urgencias, fractura de cadera y cirugía: cribado multidimensional (figura 2).
  const positivos = [];
  if (isar != null && isar >= 2) positivos.push(`ISAR de ${isar} (positivo con 2 o más)`);
  if (nivel != null && nivel >= 4 && nivel <= 7) positivos.push(`CFS ${nivel}, ${CFS_NOMBRE[nivel]} (positivo de 4 a 7)`);
  if (otro) positivos.push('otro instrumento validado positivo con su corte');
  if (isar === 2) notas.push('En algunas regiones se usa un ISAR de 3 o más para ganar especificidad.');
  if (nivel === 8 || nivel === 9) notas.push(`CFS ${nivel} (${CFS_NOMBRE[nivel]}): la figura de la guía cuenta como positivo de 4 a 7 y no da indicación para 8 ni 9.`);
  if (escenario === 'cadera' && edad < 70) notas.push('La recomendación de la guía para la fractura de cadera se formula para 70 años o más; para otras fracturas con cribado positivo la recomendación es abierta.');
  const medido = isar != null || nivel != null || otro;

  if (positivos.length) return { estado: 'indicada', motivos: positivos, plan, nota: notas.join(' ') };
  if (!medido) {
    const cual = escenario === 'urgencias' ? 'que cubra cognición (demencia, delirium), autocuidado, movilidad y riesgo de caídas, la polifarmacia y los valores del paciente' : 'ya en urgencias o antes de decidir';
    return { estado: 'falta-cribado', motivos: [`${edad} años`], plan: `Hacer un cribado multidimensional validado (ISAR, Escala Clínica de Fragilidad u otro), ${cual}.`, nota: notas.join(' ') };
  }
  return { estado: 'no-indicada', motivos: ['cribado negativo'], plan: escenario === 'cirugia' ? 'Cribado negativo: la VGI no queda indicada por esta vía. La operabilidad se sigue decidiendo por el riesgo individual, no por la edad.' : 'Cribado negativo: la VGI no queda indicada por esta vía. Revalorar si cambia la situación.', nota: notas.join(' ') };
}

/* ---------------- Cuestionario G8 ---------------- */
// Ocho select con la puntuación como texto ('0', '1', '0.5'...). Devuelve null si falta alguno, o
// { total, alterado, items: [{ nombre, puntos }] }.
export const G8_ITEMS = [
  { name: 'ingesta', nombre: 'ingesta' },
  { name: 'peso', nombre: 'pérdida de peso' },
  { name: 'movilidad', nombre: 'movilidad' },
  { name: 'neuro', nombre: 'problemas neuropsicológicos' },
  { name: 'imc', nombre: 'índice de masa corporal' },
  { name: 'farmacos', nombre: 'más de 3 fármacos al día' },
  { name: 'salud', nombre: 'salud comparada' },
  { name: 'edad', nombre: 'edad' }
];
// Los valores exactos que puede dar cada respuesta (apéndice S1 de [3]): solo la salud comparada
// tiene medio punto ("no lo sabe", 0.5).
const G8_VALORES = { ingesta: [0, 1, 2], peso: [0, 1, 2, 3], movilidad: [0, 1, 2], neuro: [0, 1, 2], imc: [0, 1, 2, 3], farmacos: [0, 1], salud: [0, 0.5, 1, 2], edad: [0, 1, 2] };
export function cuestionarioG8(v) {
  const items = [];
  for (const it of G8_ITEMS) {
    const raw = v[it.name];
    if (raw === '' || raw == null) return null;
    const p = Number(raw);
    if (!G8_VALORES[it.name].includes(p)) return { invalido: true, motivo: `Respuesta no válida en ${it.nombre}.` };
    items.push({ nombre: it.nombre, puntos: p });
  }
  const total = items.reduce((a, b) => a + b.puntos, 0);
  return { total, alterado: total <= 14, items };
}

/* ---------------- Valoración Geriátrica Práctica (ASCO 2023) ---------------- */
// Todos los campos son opcionales; con ninguno respondido devuelve null. Números: caidas (en 6
// meses), marcha4m (s), gds5 (0 a 5), promis (4 a 20), comorb (0 a 13), minicog (0 a 5). Booleanos:
// cuadra, aivd, abvd, apoyo, interfiere, diabetes, corazon, higadoRinon, audicion, vision. peso:
// la respuesta del ítem de pérdida de peso ('0' a '3' o '').
// Devuelve { alterados: [{ dominio, hallazgo, plan }], sinDato: [string], extra: [string] }.
export function pgaASCO(v) {
  const num = k => (v[k] == null ? null : v[k]);
  const checks = ['cuadra', 'aivd', 'abvd', 'apoyo', 'interfiere', 'diabetes', 'corazon', 'higadoRinon', 'audicion', 'vision'];
  const nums = ['caidas', 'marcha4m', 'gds5', 'promis', 'comorb', 'minicog'];
  const alguno = nums.some(k => num(k) != null) || checks.some(k => v[k]) || (v.peso !== '' && v.peso != null);
  if (!alguno) return null;
  if (num('caidas') != null && !(Number.isInteger(v.caidas) && v.caidas >= 0 && v.caidas <= 50)) return { invalido: true, motivo: 'Revisa las caídas: un número entero de 0 a 50.' };
  if (num('marcha4m') != null && !enRango(v.marcha4m, 1, 120)) return { invalido: true, motivo: 'Revisa el tiempo en 4 m: de 1 a 120 segundos.' };
  if (num('gds5') != null && !(Number.isInteger(v.gds5) && v.gds5 >= 0 && v.gds5 <= 5)) return { invalido: true, motivo: 'La GDS-5 va de 0 a 5, en números enteros.' };
  if (num('promis') != null && !(Number.isInteger(v.promis) && v.promis >= 4 && v.promis <= 20)) return { invalido: true, motivo: 'El PROMIS de ansiedad de 4 ítems va de 4 a 20, en números enteros.' };
  if (num('comorb') != null && !(Number.isInteger(v.comorb) && v.comorb >= 0 && v.comorb <= 13)) return { invalido: true, motivo: 'El conteo de comorbilidades OARS va de 0 a 13.' };
  if (num('minicog') != null && !(Number.isInteger(v.minicog) && v.minicog >= 0 && v.minicog <= 5)) return { invalido: true, motivo: 'El Mini-Cog va de 0 a 5, en números enteros.' };
  if (v.peso !== '' && v.peso != null && !['0', '1', '2', '3'].includes(String(v.peso))) return { invalido: true, motivo: 'Respuesta no válida en la pérdida de peso.' };

  const alterados = [];
  const sinDato = [];
  const extra = [];

  // Función física: caídas, cuadra o escaleras, marcha en 4 m.
  const fis = [];
  if (num('caidas') != null && v.caidas >= 1) fis.push(`${v.caidas} caída${v.caidas > 1 ? 's' : ''} en 6 meses`);
  if (v.cuadra) fis.push('limitación para caminar una cuadra o subir un tramo de escaleras');
  if (num('marcha4m') != null && v.marcha4m >= 4) fis.push(`4 m en ${v.marcha4m} s (${(4 / v.marcha4m).toFixed(2)} m/s)`);
  if (fis.length) {
    let plan = 'Fisioterapia (marcha, ayudas técnicas, fuerza y equilibrio) y terapia ocupacional (seguridad del hogar); pesar los riesgos y beneficios del tratamiento con este dato.';
    if (num('caidas') != null && v.caidas >= 1) plan = 'Medir la presión ortostática y ajustar los antihipertensivos si es baja o normal baja; material de prevención de caídas. ' + plan;
    alterados.push({ dominio: 'Función física y caídas', hallazgo: fis.join('; '), plan });
  } else if (num('caidas') == null && !v.cuadra && num('marcha4m') == null) sinDato.push('función física y caídas');

  // Estado funcional: AIVD y ABVD.
  if (v.aivd || v.abvd) {
    const h = [];
    if (v.aivd) h.push('alguna AIVD con ayuda');
    if (v.abvd) h.push('alguna ABVD con ayuda');
    alterados.push({ dominio: 'Estado funcional', hallazgo: h.join(' y '), plan: 'Considerar un solo fármaco en vez de doblete, reducir la dosis un 20% y escalar, o cambiar el esquema; controles de toxicidad más frecuentes; fisioterapia y terapia ocupacional.' });
  }

  // Nutrición.
  if (v.peso === '0') alterados.push({ dominio: 'Nutrición', hallazgo: 'pérdida de más de 3 kg en 3 meses', plan: 'Hablar de la nutrición y de cómo la afectará el tratamiento; suplementos, liberalizar dietas restrictivas, comidas pequeñas y frecuentes; dietista, dentista, logopedia si hay disfagia, comida a domicilio; cautela con esquemas muy emetógenos.' });
  else if (v.peso === '' || v.peso == null) sinDato.push('nutrición');

  // Apoyo social.
  if (v.apoyo) alterados.push({ dominio: 'Apoyo social', hallazgo: 'algún ítem del MOS con nunca, poco o a veces', plan: 'Hablar del apoyo en casa y de a quién llamar en una emergencia; confirmar el apoderado de salud en el expediente; trabajo social, enfermería o ayuda a domicilio, servicio de alerta personal.' });

  // Psicológico: ansiedad y GDS-5.
  const psi = [];
  if (num('promis') != null && v.promis >= 11) psi.push(`PROMIS de ansiedad de ${v.promis}`);
  if (num('gds5') != null && v.gds5 >= 2) psi.push(`GDS-5 de ${v.gds5}`);
  if (psi.length) alterados.push({ dominio: 'Psicológico', hallazgo: psi.join(' y '), plan: 'Historia de problemas del ánimo; psicooncología, psiquiatría si es grave o el tratamiento no basta, capellanía, paliativos si hay otros síntomas; considerar fármacos con el médico de atención primaria; riesgo de suicidio y maltrato si procede.' });
  else if (num('promis') == null && num('gds5') == null) sinDato.push('psicológico');

  // Comorbilidad.
  const com = [];
  if (num('comorb') != null && v.comorb >= 3) com.push(`${v.comorb} comorbilidades`);
  if (v.interfiere) com.push('una que interfiere mucho');
  if (com.length) alterados.push({ dominio: 'Comorbilidad', hallazgo: com.join(' y '), plan: 'Comunicación directa con el médico de atención primaria sobre el plan; cómo cambian las comorbilidades los riesgos y beneficios; ajustar dosis o esquema si preocupa la tolerancia.' });
  else if (num('comorb') == null && !v.interfiere) sinDato.push('comorbilidad');
  if (v.diabetes) extra.push('Diabetes: evitar los fármacos neurotóxicos si hay una opción equivalente.');
  if (v.corazon) extra.push('Cardiopatía: reducir el volumen y enlentecer la infusión.');
  if (v.higadoRinon) extra.push('Enfermedad hepática o renal crónica: ajustar las dosis para evitar la acumulación.');

  // Sentidos.
  if (v.audicion) alterados.push({ dominio: 'Audición', hallazgo: 'regular, mala o sordera', plan: 'Que use sus audífonos, amplificador de voz en la consulta y derivar al especialista.' });
  if (v.vision) alterados.push({ dominio: 'Visión', hallazgo: 'regular, mala o ceguera', plan: 'Que use sus lentes, descartar glaucoma (sobre todo con corticoides) y derivar al especialista.' });

  // Cognición.
  if (num('minicog') != null && v.minicog <= 2) alterados.push({ dominio: 'Cognición', hallazgo: `Mini-Cog de ${v.minicog} (0 a 2: alta probabilidad de deterioro)`, plan: 'Instrucciones explícitas y por escrito; información del cuidador; valorar la capacidad de decidir y el apoderado; especialista cognitivo; terapia ocupacional; evaluación neuropsicológica si se sospecha demencia.' });
  else if (num('minicog') == null) sinDato.push('cognición');

  return { alterados, sinDato, extra };
}

const VGI_TITULO = { indicada: 'VGI indicada', 'no-indicada': 'VGI no indicada por esta regla', 'falta-cribado': 'Falta el cribado', fuera: 'Fuera de la población de la guía' };
const ESCENARIO_OPC = [
  { value: '', label: 'Selecciona' },
  { value: 'geriatria', label: 'Unidad de geriatría aguda' },
  { value: 'urgencias', label: 'Urgencias' },
  { value: 'oncologia', label: 'Antes de un tratamiento oncológico sistémico' },
  { value: 'cadera', label: 'Fractura de cadera u otra fractura' },
  { value: 'cirugia', label: 'Cirugía general o visceral' }
];

export const calculators = [
  {
    key: 'vgi-indicacion', title: 'Indicación de la VGI por escenario', accent: '#5a4e7c',
    subtitle: 'Guía S3 alemana de valoración geriátrica integral en el hospital (2024)',
    incompleteMsg: 'Indica el escenario y la edad.',
    fields: [
      { name: 'escenario', id: 'vgi-ind-esc', type: 'select', label: 'Escenario', options: ESCENARIO_OPC },
      { name: 'edad', id: 'vgi-ind-edad', type: 'number', label: 'Edad (años)', placeholder: 'ej. 78' },
      { name: 'geriatrico', id: 'vgi-ind-ger', type: 'checkbox', label: 'Ya cumple la definición de paciente geriátrico (edad, multimorbilidad geriátrica y autonomía limitada)' },
      { type: 'note', text: 'Resultado del cribado, si se hizo. En urgencias, fractura y cirugía cuentan el ISAR, la CFS u otro; en oncología, el G8.' },
      { name: 'isar', id: 'vgi-ind-isar', type: 'number', required: false, label: 'ISAR (0 a 6)', placeholder: 'ej. 2', row: 'r1' },
      { name: 'g8', id: 'vgi-ind-g8', type: 'number', required: false, label: 'G8 (0 a 17)', placeholder: 'ej. 13', row: 'r1' },
      { name: 'cfs', id: 'vgi-ind-cfs', type: 'select', label: 'Escala Clínica de Fragilidad (estado basal)', options: [
        { value: '', label: 'No medida' },
        { value: '1', label: '1. Muy en forma' },
        { value: '2', label: '2. En forma' },
        { value: '3', label: '3. Manejándose bien' },
        { value: '4', label: '4. Fragilidad muy leve' },
        { value: '5', label: '5. Fragilidad leve' },
        { value: '6', label: '6. Fragilidad moderada' },
        { value: '7', label: '7. Fragilidad grave' },
        { value: '8', label: '8. Fragilidad muy grave' },
        { value: '9', label: '9. Enfermedad terminal' } ] },
      { name: 'otro', id: 'vgi-ind-otro', type: 'checkbox', label: 'Otro instrumento validado positivo con su propio corte (Geri-Check, GeriNOT, GSK/AFGiB, Lachs)' },
      { type: 'note', text: 'La VGI mínima recorre autocuidado, movilidad, cognición con delirium, afecto, nutrición y situación social, durante al menos 15 minutos y con un equipo interprofesional.' }
    ],
    compute(v) {
      return indicacionVGI(v);
    },
    format: r => {
      if (r.invalido) return r.motivo;
      let s = `<strong>${VGI_TITULO[r.estado]}.</strong> ${r.plan}`;
      if (r.motivos.length) s += ` Motivo: ${r.motivos.join('; ')}.`;
      if (r.nota) s += ` ${r.nota}`;
      return s;
    },
    fragment: r => r.invalido ? 'VGI: datos no válidos' : VGI_TITULO[r.estado]
  },
  {
    key: 'g8', title: 'Cuestionario G8', accent: '#6b4a7a',
    subtitle: 'Cribado geriátrico del mayor con cáncer antes del tratamiento sistémico',
    incompleteMsg: 'Responde las 8 preguntas.',
    fields: [
      { name: 'ingesta', id: 'vgi-g8-ing', type: 'select', label: '¿Disminuyó la ingesta en los últimos 3 meses por falta de apetito, problemas digestivos o dificultad para masticar o tragar?', options: [
        { value: '', label: 'Selecciona' },
        { value: '0', label: 'Disminución grave (0)' },
        { value: '1', label: 'Disminución moderada (1)' },
        { value: '2', label: 'Sin disminución (2)' } ] },
      { name: 'peso', id: 'vgi-g8-peso', type: 'select', label: 'Pérdida de peso en los últimos 3 meses', options: [
        { value: '', label: 'Selecciona' },
        { value: '0', label: 'Más de 3 kg (0)' },
        { value: '1', label: 'No lo sabe (1)' },
        { value: '2', label: 'Entre 1 y 3 kg (2)' },
        { value: '3', label: 'Sin pérdida de peso (3)' } ] },
      { name: 'movilidad', id: 'vgi-g8-mov', type: 'select', label: 'Movilidad', options: [
        { value: '', label: 'Selecciona' },
        { value: '0', label: 'De la cama al sillón (0)' },
        { value: '1', label: 'Se levanta de la cama o el sillón pero no sale (1)' },
        { value: '2', label: 'Sale de casa (2)' } ] },
      { name: 'neuro', id: 'vgi-g8-neuro', type: 'select', label: 'Problemas neuropsicológicos', options: [
        { value: '', label: 'Selecciona' },
        { value: '0', label: 'Demencia o depresión grave (0)' },
        { value: '1', label: 'Demencia o depresión leve (1)' },
        { value: '2', label: 'Sin problemas psicológicos (2)' } ] },
      { name: 'imc', id: 'vgi-g8-imc', type: 'select', label: 'Índice de masa corporal (kg/m²)', options: [
        { value: '', label: 'Selecciona' },
        { value: '0', label: 'Menos de 19 (0)' },
        { value: '1', label: 'De 19 a menos de 21 (1)' },
        { value: '2', label: 'De 21 a menos de 23 (2)' },
        { value: '3', label: '23 o más (3)' } ] },
      { name: 'farmacos', id: 'vgi-g8-farm', type: 'select', label: '¿Toma más de 3 fármacos al día?', options: [
        { value: '', label: 'Selecciona' },
        { value: '0', label: 'Sí (0)' },
        { value: '1', label: 'No (1)' } ] },
      { name: 'salud', id: 'vgi-g8-salud', type: 'select', label: 'Comparado con otras personas de su edad, ¿cómo considera su salud?', options: [
        { value: '', label: 'Selecciona' },
        { value: '0', label: 'No tan buena (0)' },
        { value: '0.5', label: 'No lo sabe (0.5)' },
        { value: '1', label: 'Igual de buena (1)' },
        { value: '2', label: 'Mejor (2)' } ] },
      { name: 'edad', id: 'vgi-g8-edad', type: 'select', label: 'Edad', options: [
        { value: '', label: 'Selecciona' },
        { value: '2', label: 'Menos de 80 (2)' },
        { value: '1', label: 'De 80 a 85 (1)' },
        { value: '0', label: 'Más de 85 (0)' } ] },
      { type: 'note', text: 'De 0 a 17: cuanto más bajo, más riesgo. En la guía S3, todo paciente de 70 años o más recibe la VGI antes del tratamiento sistémico, sea cual sea su G8.' }
    ],
    compute(v) {
      return cuestionarioG8(v);
    },
    format: r => {
      if (r.invalido) return r.motivo;
      let s = `<strong>G8 de ${r.total} sobre 17: ${r.alterado ? 'alterado' : 'normal'}.</strong> `;
      s += r.alterado
        ? 'Con 14 o menos, VGI completa antes de iniciar el tratamiento oncológico sistémico, para atender los déficits y ajustar el tratamiento.'
        : 'Con más de 14, el cribado no pide la VGI por sí mismo; si tiene 70 años o más o ya es paciente geriátrico, la VGI sigue indicada.';
      const bajos = r.items.filter(i => i.puntos === 0).map(i => i.nombre);
      if (bajos.length) s += ` Puntuaron 0: ${bajos.join(', ')}.`;
      return s;
    },
    fragment: r => r.invalido ? 'G8: datos no válidos' : `G8 ${r.total}/17: ${r.alterado ? 'alterado' : 'normal'}`
  },
  {
    key: 'pga-asco', title: 'Valoración Geriátrica Práctica (ASCO)', accent: '#3f6b52',
    subtitle: 'Dominios alterados y qué hacer con cada uno, en el mayor con cáncer',
    incompleteMsg: 'Responde al menos un dominio.',
    fields: [
      { name: 'caidas', id: 'vgi-pga-caidas', type: 'number', required: false, label: 'Caídas en los últimos 6 meses', placeholder: 'ej. 1', row: 'r1' },
      { name: 'marcha4m', id: 'vgi-pga-4m', type: 'number', required: false, label: 'Tiempo para caminar 4 m (s)', placeholder: 'ej. 4.5', row: 'r1' },
      { name: 'cuadra', id: 'vgi-pga-cuadra', type: 'checkbox', label: 'Alguna limitación (poca o mucha) para caminar una cuadra o subir un tramo de escaleras' },
      { name: 'aivd', id: 'vgi-pga-aivd', type: 'checkbox', label: 'Necesita algo de ayuda o no puede en alguna AIVD (caminar fuera, transporte, comidas, casa, medicinas, dinero)' },
      { name: 'abvd', id: 'vgi-pga-abvd', type: 'checkbox', label: 'Necesita algo de ayuda o no puede en alguna ABVD (levantarse de la cama, vestirse, bañarse)' },
      { name: 'peso', id: 'vgi-pga-peso', type: 'select', label: 'Pérdida de peso en los últimos 3 meses', options: [
        { value: '', label: 'Sin dato' },
        { value: '0', label: 'Más de 3 kg (0)' },
        { value: '1', label: 'No lo sabe (1)' },
        { value: '2', label: 'Entre 1 y 3 kg (2)' },
        { value: '3', label: 'Sin pérdida de peso (3)' } ] },
      { name: 'apoyo', id: 'vgi-pga-apoyo', type: 'checkbox', label: 'Apoyo social MOS: algún ítem respondido con nunca, poco o a veces' },
      { name: 'gds5', id: 'vgi-pga-gds', type: 'number', required: false, label: 'GDS-5 (0 a 5)', placeholder: 'ej. 2', row: 'r2' },
      { name: 'promis', id: 'vgi-pga-promis', type: 'number', required: false, label: 'PROMIS de ansiedad, 4 ítems (4 a 20)', placeholder: 'ej. 9', row: 'r2' },
      { name: 'comorb', id: 'vgi-pga-comorb', type: 'number', required: false, label: 'Comorbilidades OARS (0 a 13)', placeholder: 'ej. 3', row: 'r3' },
      { name: 'minicog', id: 'vgi-pga-minicog', type: 'number', required: false, label: 'Mini-Cog (0 a 5)', placeholder: 'ej. 3', row: 'r3' },
      { name: 'interfiere', id: 'vgi-pga-interf', type: 'checkbox', label: 'Alguna comorbilidad interfiere mucho' },
      { name: 'diabetes', id: 'vgi-pga-dm', type: 'checkbox', label: 'Diabetes (de cualquier grado)' },
      { name: 'corazon', id: 'vgi-pga-corazon', type: 'checkbox', label: 'Cardiopatía (de cualquier grado)' },
      { name: 'higadoRinon', id: 'vgi-pga-hr', type: 'checkbox', label: 'Enfermedad hepática o renal crónica' },
      { name: 'audicion', id: 'vgi-pga-aud', type: 'checkbox', label: 'Audición regular, mala o sordera' },
      { name: 'vision', id: 'vgi-pga-vis', type: 'checkbox', label: 'Visión regular, mala o ceguera' },
      { type: 'note', text: 'Umbrales de ASCO 2023, pensados para el mayor con cáncer que va a recibir tratamiento sistémico. Los números y la lista que quedan vacíos salen como sin dato; las casillas sin marcar se leen como no alteradas.' }
    ],
    compute(v) {
      return pgaASCO(v);
    },
    format: r => {
      if (r.invalido) return r.motivo;
      const n = r.alterados.length;
      let s = `<strong>${n ? n + (n === 1 ? ' dominio alterado' : ' dominios alterados') : 'Sin dominios alterados en lo respondido'}.</strong>`;
      for (const a of r.alterados) s += `<br><strong>${a.dominio}</strong> (${a.hallazgo}): ${a.plan}`;
      if (r.extra.length) s += '<br>' + r.extra.join(' ');
      if (r.sinDato.length) s += `<br>Sin dato: ${r.sinDato.join(', ')}.`;
      return s;
    },
    fragment: r => r.invalido ? 'PGA: datos no válidos' : `PGA: ${r.alterados.length} dominio${r.alterados.length === 1 ? '' : 's'} alterado${r.alterados.length === 1 ? '' : 's'}`
  }
];

export const combinedNote = null;

export default { calculators, combinedNote };
