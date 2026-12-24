// topics/biologia-envejecimiento/calculators.js - osmolaridad en el mayor, filtración y edad, ¿edad o enfermedad?, plan de ejercicio.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Osmolaridad: fórmula, corte de 295, sensibilidad y especificidad [6].   Filtración: definición de KDIGO y propuesta por edad [4].
//   ¿Edad o enfermedad?: corazón [2], riñón [3][4], pulmón [5], cognición [7], sed [11], infección [12][13].   Ejercicio: [8].

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_TEMA = '#4a6b5d';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });

/* ---------- Osmolaridad calculada ---------- */

export function osmMayor(v) {
  if (![v.sodio, v.potasio, v.glucosa, v.nitrogeno].every(num) || !v.tipo) return null;
  if (num(v.edad) && v.edad < 65) return R('edad', 'Fórmula para 65 años o más', C_AMBAR, ['Se probó solo en personas de 65 años o más.', 'En alguien más joven, usar la osmolaridad habitual y la clínica.']);
  if (v.sodio < 80 || v.sodio > 200 || v.potasio < 1 || v.potasio > 8 || v.glucosa < 20 || v.glucosa > 1500 || v.nitrogeno < 1 || v.nitrogeno > 600)
    return R('invalido', 'Revisar los valores', C_AMBAR, ['Alguno está fuera de lo posible o de lo que se estudió.', 'Sodio y potasio en mEq/L. Glucosa y urea o BUN en mg/dL.']);
  const glu = v.glucosa / 18, urea = v.tipo === 'bun' ? v.nitrogeno / 2.8 : v.nitrogeno / 6;
  const exacta = 1.86 * (v.sodio + v.potasio) + 1.15 * glu + urea + 14;
  const osm = Math.round(exacta * 10) / 10;
  // Se compara el valor que se muestra, para que el número y la conclusión nunca se contradigan.
  const alta = osm > 295;
  const d = [];
  if (alta) d.push('Tamizaje positivo: puede faltarle agua. Pedir la osmolalidad medida.', 'Medida de 295 a 300 mOsm/kg: deshidratación inminente. Más de 300: deshidratación.', ...(v.sodio >= 135 && v.glucosa < 250 ? ['Si puede beber y no tiene restricción de líquidos, ofrecer bebidas ya, sin esperar el resultado.'] : []), 'De cada 100 mayores que no están deshidratados, 41 también salen positivos: confirmar antes de tratar más.');
  else d.push('Deshidratación por falta de agua poco probable.', 'Se le escapan 15 de cada 100. Si está confuso o casi no bebe, medir la osmolalidad.');
  if (v.sodio < 135) d.push('<strong>Sodio bajo</strong>: estudiarlo aparte. No dar agua libre sin saber la causa.');
  if (v.sodio > 145) d.push('<strong>Sodio alto</strong>: ya confirma falta de agua respecto al sodio. Tratar y vigilar.');
  if (v.glucosa >= 250) d.push('La glucosa sube la osmolaridad: tratar la hiperglucemia y buscar un estado hiperosmolar.');
  d.push('No descarta pérdida de volumen por hemorragia, diarrea o diuréticos: ahí puede salir normal.');
  return R(alta ? 'alta' : 'normal', `Osmolaridad: ${osm} mOsm/L`, alta ? C_NARANJA : C_VERDE, d, { osm });
}

/* ---------- Filtración y edad ---------- */

export function tfgEdad(v) {
  if (!num(v.edad) || !num(v.tfg) || !v.duracion) return null;
  if (v.edad < 18 || v.edad > 115) return R('edad', 'Solo para adultos', C_AMBAR, ['Escribir una edad de 18 a 115 años.']);
  if (v.tfg > 200) return R('invalido', 'Revisar la filtración', C_AMBAR, ['Escribirla en mL/min/1.73 m².']);
  const umbral = v.edad < 40 ? 75 : v.edad <= 65 ? 60 : 45;
  const g = v.tfg >= 90 ? 'G1' : v.tfg >= 60 ? 'G2' : v.tfg >= 45 ? 'G3a' : v.tfg >= 30 ? 'G3b' : v.tfg >= 15 ? 'G4' : 'G5';
  const alb = num(v.rac) ? (v.rac < 30 ? 'A1' : v.rac <= 300 ? 'A2' : 'A3') : null;
  const dano = (alb && alb !== 'A1') || !!v.dano;
  const kdigo = v.tfg < 60 || dano, porEdad = v.tfg < umbral || dano;
  const cat = `Categoría ${g}${alb ? ' ' + alb : ''}. Umbral propuesto para su edad: ${umbral}.`;
  if (v.duracion === 'aguda') return R('aguda', 'Cambio reciente: descartar lesión renal aguda', C_ROJO, [cat, 'Buscar deshidratación, obstrucción y fármacos hoy mismo.', 'No llamarla crónica ni «de la edad» hasta tener 3 meses de evolución.'], { umbral, g, alb });
  const d = [cat];
  if (alb === null) d.push('<strong>Falta la albuminuria.</strong> Pedirla: decide si es daño renal.');
  const cuidados = 'Ajustar fármacos a la filtración. Precaución con AINE y medios de contraste.';
  if (v.duracion === 'una') {
    d.push('Con un solo resultado no se puede llamar crónica: repetir a los 3 meses, o antes si hay síntomas.');
    if (v.tfg < 60) d.push(cuidados);
    return R('repetir', kdigo ? 'Resultado alterado: repetirlo' : 'Resultado sin alteración', kdigo ? C_AMBAR : C_VERDE, d, { umbral, g, alb });
  }
  if (!kdigo && !porEdad) return R('sin', 'Sin criterios de enfermedad renal crónica', C_VERDE, [...d, 'Con diabetes o hipertensión, repetir cada año.'], { umbral, g, alb });
  if (!kdigo) return R('joven', 'Baja para su edad, aunque KDIGO no la llame enfermedad', C_AMBAR, [...d, 'Antes de los 40 años, la mortalidad ya sube por debajo de 75.', 'Buscar una causa: riñón único, prematurez, fármacos. Repetir cada año.'], { umbral, g, alb });
  if (!porEdad) return R('esperable', 'Cumple KDIGO, pero puede ser lo esperable para su edad', C_AZUL, [...d,
    alb === 'A1' ? 'Sin albuminuria, menos de 1 % llega a diálisis en 5 años.' : 'Sin conocer la albuminuria no se puede tranquilizar todavía.',
    'Explicarlo sin alarmar. No hacer estudios de más.', cuidados, 'Repetir filtración y albuminuria cada año.'], { umbral, g, alb });
  return R('erc', 'Enfermedad renal crónica por los dos criterios', v.tfg < 30 ? C_ROJO : C_NARANJA, [...d, 'No atribuirla a la edad: buscar la causa y tratarla.', cuidados, v.tfg < 30 || alb === 'A3' ? 'Referir a nefrología.' : 'Vigilar la velocidad de caída.'], { umbral, g, alb });
}

/* ---------- ¿Edad o enfermedad? ---------- */

// clave: [grupo, texto, esperable?, título, qué significa, qué hacer]
export const HALLAZGOS = {
  pr: ['Corazón', 'PR en el límite alto o eje a la izquierda', true, 'El PR se alarga unos 13 ms entre la juventud y la vejez, y el eje gira a la izquierda.', 'Sin síntomas, no estudiar más. Revisar si toma betabloqueador, digoxina o verapamilo.'],
  extra: ['Corazón', 'Extrasístoles aisladas, sin síntomas', true, 'Son más comunes con la edad y por sí solas no aumentan la mortalidad.', 'Revisar electrolitos, cafeína y fármacos. Estudiar si hay síncope o cardiopatía.'],
  fa: ['Corazón', 'Fibrilación auricular', false, 'Es más frecuente con la edad, pero aumenta la mortalidad.', 'Electrocardiograma, riesgo de embolia y anticoagulación.'],
  bri: ['Corazón', 'Bloqueo de rama izquierda', false, 'No es un cambio normal: anuncia más riesgo cardiovascular.', 'Ecocardiograma y búsqueda de cardiopatía.'],
  ea: ['Corazón', 'Relación E/A baja en el ecocardiograma', true, 'El ventrículo se llena más lento y depende más de la aurícula.', 'Sin disnea ni edema, no es insuficiencia cardiaca. Controlar la presión.'],
  fe: ['Corazón', 'Fracción de expulsión baja en reposo', false, 'En reposo no baja con la edad.', 'Buscar la causa y tratar la insuficiencia cardiaca.'],
  esfuerzo: ['Corazón y pulmón', 'Rinde menos en el esfuerzo máximo', true, 'El consumo máximo de oxígeno baja cerca de 10 % por década.', 'Se frena con ejercicio. Si el cambio fue en semanas, no es la edad.'],
  disnea: ['Corazón y pulmón', 'Falta de aire en reposo o al vestirse', false, 'La función alcanza de sobra para lo cotidiano toda la vida.', 'Saturación, radiografía, electrocardiograma y péptido natriurético.'],
  sat: ['Corazón y pulmón', 'Saturación baja en reposo', false, 'El intercambio de gases en reposo se conserva.', 'Es urgente aunque se vea tranquilo: percibe menos la falta de aire.'],
  tfg: ['Riñón y agua', 'Filtración de 45 a 59, sin albuminuria', true, 'Es frecuente después de los 65 años. KDIGO la llama enfermedad renal; una propuesta por edad, no.', 'Confirmar a los 3 meses, ajustar fármacos y repetir cada año.'],
  alb: ['Riñón y agua', 'Albuminuria', false, 'La edad por sí sola no la explica.', 'Repetir. Buscar diabetes, hipertensión y otras causas.'],
  quiste: ['Riñón y agua', 'Quistes renales simples', true, 'Aumentan en número y tamaño con la edad.', 'No necesitan control. Uno complejo, con tabiques o sólido, sí se estudia.'],
  sed: ['Riñón y agua', 'Tiene poca sed', true, 'La sed responde menos aunque falte agua.', 'Ofrecer bebidas por horario. Calcular la osmolaridad si bebe poco.'],
  nombre: ['Memoria', 'Tarda en recordar nombres, pero una pista le ayuda', true, 'Baja la velocidad para recuperar un recuerdo. Lo aprendido se conserva.', 'Tranquilizar. Revisar oído, ánimo y sedantes.'],
  dinero: ['Memoria', 'Ya no maneja su dinero o sus medicinas', false, 'Los cambios normales no quitan independencia.', 'Estudiar demencia, delirium, depresión y fármacos.'],
  confuso: ['Infección', 'Confusión nueva, sin fiebre', false, 'Es delirium. La fiebre típica falta en más de la mitad de las infecciones graves en residencias.', 'Buscar infección, fármacos, deshidratación y retención urinaria hoy.']
};

export function edadEnfermedad(v) {
  const h = HALLAZGOS[v.hallazgo];
  if (!h) return null;
  const [, , esperable, porque, hacer] = h;
  if (!esperable) return R('enfermedad', 'No es la edad: estudiarlo', C_ROJO, [porque, hacer]);
  if (v.rapido || v.funcion) return R('alerta', 'No atribuirlo a la edad', C_NARANJA, [
    'El hallazgo puede ser normal, pero ' + (v.rapido && v.funcion ? 'empezó rápido y le quitó independencia' : v.rapido ? 'empezó en días o semanas' : 'le quitó independencia') + '.',
    'Eso no lo hace la edad. Buscar una enfermedad o un fármaco nuevo.', 'De fondo: ' + porque.charAt(0).toLowerCase() + porque.slice(1)]);
  return R('esperable', 'Puede ser la edad', C_VERDE, [porque, hacer]);
}

/* ---------- Plan de ejercicio ---------- */

export function ejercicioMayor(v) {
  if (v.inestable) return R('detener', 'Todavía no: estabilizar primero', C_ROJO, ['Isquemia inestable, arritmia sin control o sepsis contraindican el ejercicio por ahora.', 'Retomar en cuanto esté estable. En el hospital, a diario.']);
  if (![v.moderado, v.intenso, v.fuerza].every(num)) return null;
  if (v.fuerza > 7 || v.moderado + v.intenso > 3000) return R('invalido', 'Revisar los datos', C_AMBAR, ['Minutos por semana, y días de fuerza de 0 a 7.']);
  const eq = v.moderado + 2 * v.intenso, falta = Math.max(0, 150 - eq);
  const okA = eq >= 150, okF = v.fuerza >= 2;
  const d = [];
  if (v.enfermedad) d.push('<strong>Antes de aumentar la carga</strong>: valoración médica, por la enfermedad cardiaca, renal o diabetes, o por los síntomas.');
  if (v.caidas) d.push('<strong>Equilibrio primero</strong>, y con apoyo cerca: pararse en un pie, caminar en línea, levantarse de la silla. De 1 a 7 días por semana.');
  d.push(okA ? `Aeróbico: cumple (${eq} minutos equivalentes de 150).` : `Aeróbico: faltan ${falta} minutos moderados por semana (lleva ${eq} de 150). ` + (eq < 60 ? 'Empezar con 5 a 10 minutos al día.' : 'Sumar unos minutos cada semana.'));
  d.push(okF ? `Fuerza: cumple (${v.fuerza} días). Subir la carga cada 2 a 4 semanas.` : `Fuerza: ${v.fuerza === 0 ? 'no hace' : 'hace 1 día'}. Meta: 2 o 3 días, de 1 a 3 series de 8 a 12 repeticiones, desde 50 % de su máximo.`);
  if (v.fragil) d.push('Fragilidad: es quien más gana con la fuerza. Empezar por levantarse de la silla, con supervisión.');
  if (!v.caidas) d.push('Añadir equilibrio al menos 1 día por semana.');
  const clave = okA && okF ? 'cumple' : okA ? 'faltaFuerza' : okF ? 'faltaAerobico' : 'faltan';
  const t = { cumple: 'Cumple la meta de la OMS', faltaFuerza: 'Falta fuerza', faltaAerobico: 'Falta ejercicio aeróbico', faltan: 'Faltan fuerza y ejercicio aeróbico' }[clave];
  return R(clave, t, clave === 'cumple' ? C_VERDE : C_AMBAR, d, { eq, falta });
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, ...(row ? { row } : {}) });
const sel = (name, id, label, options, row = null) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options], ...(row ? { row } : {}) });

export const calculators = [
  {
    key: 'edadEnfermedad', title: '¿Edad o enfermedad?', accent: C_TEMA,
    subtitle: 'Qué hallazgos son esperables y cuáles se estudian',
    incompleteMsg: 'Elige un hallazgo.',
    fields: [
      sel('hallazgo', 'eoe-hal', 'Hallazgo', Object.entries(HALLAZGOS).map(([value, h]) => ({ value, label: `${h[0]}: ${h[1].charAt(0).toLowerCase() + h[1].slice(1)}`.replace('pR en', 'PR en') }))),
      chk('rapido', 'eoe-rap', 'Empezó en días o semanas'),
      chk('funcion', 'eoe-fun', 'Dejó de hacer algo que antes hacía solo')
    ],
    compute: v => edadEnfermedad(v),
    format: r => formatear(r, 'Strait 2012, Denic 2016, Sharma 2006 y Harada 2013. Orienta la conversación; no sustituye la valoración.'),
    fragment: r => r.titulo
  },
  {
    key: 'osmMayor', title: 'Osmolaridad en el mayor', accent: C_AZUL,
    subtitle: 'Tamizaje de deshidratación desde los 65 años',
    incompleteMsg: 'Escribe los cuatro valores y elige urea o BUN.',
    fields: [
      { ...n('edad', 'osy-eda', 'Edad (opcional)', 'ej. 82'), required: false },
      n('sodio', 'osy-na', 'Sodio (mEq/L)', 'ej. 143', 'a'),
      n('potasio', 'osy-k', 'Potasio (mEq/L)', 'ej. 4.2', 'a', '0.1'),
      n('glucosa', 'osy-glu', 'Glucosa (mg/dL)', 'ej. 108'),
      sel('tipo', 'osy-tip', 'Tu laboratorio reporta', [{ value: 'bun', label: 'BUN' }, { value: 'urea', label: 'Urea' }], 'b'),
      n('nitrogeno', 'osy-nit', 'BUN o urea (mg/dL)', 'ej. 28', 'b')
    ],
    compute: v => osmMayor(v),
    format: r => formatear(r, 'Hooper 2015: sensibilidad de 85 % y especificidad de 59 % con más de 295.'),
    fragment: r => r.titulo
  },
  {
    key: 'tfgEdad', title: 'Filtración y edad', accent: '#6b4a7c',
    subtitle: 'KDIGO frente a la propuesta de umbrales por edad',
    incompleteMsg: 'Escribe la edad y la filtración, y elige la duración.',
    fields: [
      { type: 'note', text: 'La filtración se calcula antes, con la calculadora CKD-EPI.' },
      n('edad', 'tfe-eda', 'Edad', 'ej. 78', 'a'),
      n('tfg', 'tfe-tfg', 'Filtración (mL/min/1.73 m²)', 'ej. 52', 'a'),
      { ...n('rac', 'tfe-rac', 'Albúmina/creatinina en orina (mg/g)', 'ej. 12'), required: false },
      sel('duracion', 'tfe-dur', 'Tiempo', [{ value: 'cronica', label: '3 meses o más' }, { value: 'una', label: 'Es el primer resultado' }, { value: 'aguda', label: 'Bajó en días o semanas' }]),
      chk('dano', 'tfe-dan', 'Otro dato de daño: hematuria glomerular, imagen o biopsia alterada')
    ],
    compute: v => tfgEdad(v),
    format: r => formatear(r, 'KDIGO es la definición vigente. Los umbrales por edad son una propuesta de Delanaye y otros, 2019.'),
    fragment: r => r.titulo
  },
  {
    key: 'ejercicioMayor', title: 'Plan de ejercicio', accent: C_VERDE,
    subtitle: 'Qué le falta para llegar a la meta semanal',
    incompleteMsg: 'Escribe los minutos y los días por semana. Si no hace, pon 0.',
    fields: [
      chk('inestable', 'ejm-ine', 'Isquemia inestable, arritmia sin control o sepsis'),
      { ...n('moderado', 'ejm-mod', 'Minutos moderados por semana', 'ej. 60', 'a'), required: false },
      { ...n('intenso', 'ejm-int', 'Minutos intensos por semana', 'ej. 0', 'a'), required: false },
      { ...n('fuerza', 'ejm-fue', 'Días de fuerza por semana', 'ej. 0'), required: false },
      chk('caidas', 'ejm-cai', 'Se ha caído o se siente inestable'),
      chk('fragil', 'ejm-fra', 'Es frágil'),
      chk('enfermedad', 'ejm-enf', 'Enfermedad cardiaca o renal, diabetes, o síntomas al esfuerzo')
    ],
    compute: v => ejercicioMayor(v),
    format: r => formatear(r, 'Consenso ICFSR 2025 y OMS. Moderado: de 12 a 14 en la escala de Borg. Un minuto intenso cuenta como dos.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
