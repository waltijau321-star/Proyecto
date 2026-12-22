// topics/zoonosis-bacterianas-clasicas/calculators.js - Brucelosis (esquema según el foco y el paciente), fiebre
// tifoidea (definición de caso y elección del antibiótico según la resistencia), leptospirosis (gravedad,
// tratamiento y profilaxis) y tétanos (grado de Ablett y medidas). Dosis del adulto.
// Fuentes:
//   [1] Qureshi 2023 y [2] Ioannina 2007. brucelosis: los esquemas de la OMS de 1986 que cita [2] (doxiciclina
//       100 mg cada 12 horas 6 semanas con rifampicina 600 a 900 mg al día 6 semanas o con estreptomicina 1 g al día
//       2 a 3 semanas), la gentamicina como alternativa, la espondilitis de 3 meses o más, el embarazo; de [1], la
//       neurobrucelosis, la endocarditis y los factores de recaída. La tabla 4 de [1] trae una dosis de doxiciclina
//       equivocada (500 mg cada 6 horas) y no se usa. Ninguna fuente da la dosis de la gentamicina del adulto.
//   [3] Meiring 2023. tifoidea: definiciones de caso de la OMS (tabla 1), primera elección de 7 a 10 días, la
//       resistencia por región, la cepa XDR y la forma grave. [3] no da dosis y la pantalla lo dice.
//   [4] Lee 2026 y [5] McClain 1984. leptospirosis: tabla 2 de [4] (amoxicilina, penicilina G, ceftriaxona,
//       azitromicina, profilaxis, prednisolona en la trombocitopenia) y el manejo por órganos; la doxiciclina con el
//       esquema del ensayo [5], 100 mg cada 12 horas, porque la tabla de [4] imprime "100 mg/day".
//   [6] Sudarshan 2025 y [7] Duong 2020. tetanos: grados III y IV de Ablett y criterios de disautonomía de [7];
//       antibiótico, antitoxina, inmunoglobulina IV del Reino Unido (5000 o 10 000 UI por peso), benzodiacepinas,
//       magnesio con meta de 2 a 4 mmol/L y factores pronósticos de [6]. Sin dosis de metronidazol ni de penicilina.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_TIERRA = '#6b4e2e';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const juntar = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const pesoOk = p => typeof p === 'number' && p > 0 && p < 300;
const num = x => {
  const r = Math.round(x * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1).replace('.', ',');
};
const miles = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/* ---------- Brucelosis ---------- */

const RECAIDA = [
  ['fiebre383', 'temperatura de 38,3 °C o más'],
  ['sintomas10', 'menos de 10 días de síntomas antes del tratamiento'],
  ['hemocultivo', 'hemocultivo positivo']
];

export function brucelosis(v) {
  const edad = v.edad;
  if (edad !== 'adulto' && edad !== 'nino') return null;
  const foco = ['ninguno', 'espondilitis', 'neuro', 'endocarditis'].includes(v.foco) ? v.foco : 'ninguno';
  const riesgo = RECAIDA.filter(([k]) => v[k]).map(([, t]) => t);
  const detalle = [];
  let titulo, color;

  if (v.embarazo) {
    titulo = 'Brucelosis en el embarazo';
    color = C_AMBAR;
    detalle.push('No hay ensayos aleatorizados. Las series más amplias usan TMP-SMX solo o con rifampicina.');
    if (foco === 'ninguno' && !riesgo.length) {
      detalle.push('Sin foco ni factores de recaída cabe rifampicina sola hasta el parto (al menos 45 días); si recae después del parto, el esquema estándar.');
    } else {
      detalle.push('Con ' + (foco !== 'ninguno' ? 'un foco' : 'factores de recaída (' + juntar(riesgo) + ')') + ' no se plantea la rifampicina sola; las fuentes no dan un esquema propio para este caso.');
    }
    detalle.push('La doxiciclina no forma parte de los esquemas del embarazo de estas fuentes.');
  } else if (edad === 'nino') {
    titulo = 'Niño menor de 8 años';
    color = C_AMBAR;
    detalle.push('La doxiciclina se reserva para adultos y niños de 8 años o más.');
    detalle.push('Se usan combinaciones de TMP-SMX con gentamicina o con rifampicina; las dosis pediátricas quedan fuera de este tema.');
    detalle.push('Las quinolonas en monoterapia, con cautela.');
  } else if (foco === 'ninguno') {
    titulo = 'No complicada: 6 semanas con dos fármacos';
    color = C_VERDE;
    if (v.aminoglucosido) {
      detalle.push('Doxiciclina 100 mg cada 12 horas durante 6 semanas más estreptomicina 1 g al día durante 2 a 3 semanas: algo superior en el metaanálisis.');
      detalle.push('La gentamicina en lugar de la estreptomicina es aceptable (7 días en el único ensayo aleatorizado; dosis óptima no establecida).');
      detalle.push('Alternativa toda oral, de primera línea aceptable: doxiciclina 100 mg cada 12 horas más rifampicina 600 a 900 mg al día, ambas 6 semanas.');
    } else {
      detalle.push('Sin aminoglucósido parenteral: doxiciclina 100 mg cada 12 horas más rifampicina 600 a 900 mg al día, ambas durante 6 semanas.');
    }
    if (riesgo.length) detalle.push('Factores de recaída: ' + juntar(riesgo) + '. Vigilar de cerca; las fuentes no aclaran qué esquema es mejor con ellos.');
  } else if (foco === 'espondilitis') {
    titulo = 'Espondilitis o sacroileítis: 3 meses o más';
    color = C_AMBAR;
    detalle.push('Resonancia magnética de la columna; inmovilizar si la lesión es cervical.');
    detalle.push(v.aminoglucosido
      ? 'De preferencia doxiciclina con estreptomicina (los esquemas con aminoglucósido podrían ser superiores), prolongando la doxiciclina.'
      : 'Sin aminoglucósido: doxiciclina con rifampicina, igual de prolongado.');
    detalle.push('Duración no menor de 3 meses: en el metaanálisis lo que decidió el resultado fue la duración, no el esquema.');
    detalle.push(v.absceso
      ? 'Con absceso paravertebral o epidural, el curso de 6 semanas no basta.'
      : 'Sin absceso, algunos autores curan con 6 semanas, pero los datos apoyan 3 meses o más.');
  } else if (foco === 'neuro') {
    titulo = 'Neurobrucelosis';
    color = C_ROJO;
    detalle.push('Doxiciclina con estreptomicina, añadiendo rifampicina o TMP-SMX (las tetraciclinas y los aminoglucósidos atraviesan mal la barrera hematoencefálica), mínimo 6 a 8 semanas.');
    detalle.push('El consenso de Ioannina no da recomendación por falta de datos: el esquema es el de la revisión de Qureshi.');
    detalle.push('Serología de elección: ELISA.');
  } else {
    titulo = 'Endocarditis brucelar';
    color = C_ROJO;
    detalle.push('Doxiciclina con un aminoglucósido, más rifampicina o TMP-SMX, durante 8 semanas o más.');
    detalle.push('En la mayoría de los casos publicados hizo falta cirugía.');
    detalle.push('Es la principal causa de muerte por brucelosis.');
  }

  if (v.recaida) detalle.push('Recaída: suele ser leve y responde al mismo esquema; revisar la adherencia y buscar un foco no reconocido.');
  if (!v.embarazo && edad === 'adulto') detalle.push('Ni monoterapia ni cursos cortos; la rifampicina nunca sola.');
  else if (!v.embarazo) detalle.push('Ni cursos cortos ni rifampicina sola.');
  detalle.push('Seguimiento clínico y serológico (2-mercaptoetanol) durante un año.');
  return { titulo, color, detalle };
}

/* ---------- Fiebre tifoidea ---------- */

const GRAVE_TF = [
  ['choque', 'choque'],
  ['ictericia', 'ictericia'],
  ['perforacion', 'perforación intestinal'],
  ['hemorragia', 'hemorragia intestinal'],
  ['encefalopatia', 'encefalopatía']
];

export function tifoidea(v) {
  const expo = v.exposicion;
  if (!['endemica', 'viaje', 'contacto', 'ninguna'].includes(expo)) return null;
  const confirmado = v.cultivo === 'positivo';
  const sospechoso = !confirmado && v.fiebre3 && expo !== 'ninguna';
  const detalle = [];

  if (!confirmado && !sospechoso) {
    detalle.push(expo === 'ninguna'
      ? 'Sin exposición (zona endémica, viaje o contacto con un caso) no cumple la definición de caso sospechoso de la OMS.'
      : 'Hace falta fiebre en al menos 3 de 7 días seguidos para el caso sospechoso de la OMS.');
    detalle.push('La clínica sola no basta: especificidad menor de 15 %. Pensar también en paludismo, dengue y tifus de los matorrales.');
    if (v.cultivo === 'negativo') detalle.push('Un hemocultivo negativo no descarta: su sensibilidad es de 50 a 70 %.');
    return { titulo: 'No cumple la definición de caso de la OMS', color: C_AMBAR, detalle };
  }

  const caso = confirmado ? 'Caso confirmado' : 'Caso sospechoso';
  const graves = GRAVE_TF.filter(([k]) => v[k]).map(([, t]) => t);
  const xdr = v.region === 'pakistan' || (v.resistFq && v.resistC3);
  const sinCipro = v.region === 'pakistan' || v.region === 'surasia' || v.resistFq || v.paratyphi;
  const sinCeftri = xdr || v.resistC3;
  const sinAzi = !!v.resistAzi;

  if (!confirmado && v.cultivo !== 'negativo') detalle.push('Tomar hemocultivo antes del antibiótico (sensibilidad de 50 a 70 %, mayor en la primera semana).');
  if (v.cultivo === 'negativo' && !confirmado) detalle.push('Un hemocultivo negativo no descarta la fiebre tifoidea.');
  if (xdr && sinAzi) detalle.push('Resistente a fluoroquinolonas, ceftriaxona y azitromicina: de los fármacos de la fuente solo queda el meropenem IV; decidir con infectología y el laboratorio.');
  else if (xdr) detalle.push('Cepa XDR posible o probada: resistente a cloranfenicol, ampicilina, TMP-SMX, ciprofloxacino y ceftriaxona; sensible a azitromicina oral y meropenem, sin diferencias clínicas entre ellas ni con su combinación.');
  if (v.paratyphi) detalle.push('Paratyphi A: casi siempre resistente a las fluoroquinolonas.');

  let titulo, color;
  if (graves.length) {
    titulo = caso + ': fiebre tifoidea grave';
    color = C_ROJO;
    detalle.push('Datos de gravedad: ' + juntar(graves) + '.');
    const iv = sinCeftri ? 'meropenem IV' : 'ceftriaxona IV (segura cuando la resistencia es incierta)';
    detalle.push('Antibiótico parenteral: ' + iv + (xdr && !sinAzi ? ', o azitromicina oral si la vía oral es posible' : '') + '.');
    detalle.push('Soporte en cuidados intensivos; transfusión si hay hemorragia digestiva.');
    if (v.perforacion) detalle.push('Perforación: cirugía; repetir los hemocultivos y ampliar el espectro por los gérmenes intestinales.');
    if (v.encefalopatia && v.choque) detalle.push('Un ensayo encontró menos mortalidad con un corticoide en dosis altas con alteración de la conciencia y choque, pero sus problemas metodológicos impiden recomendarlo.');
  } else {
    const opciones = [];
    const sinOral = sinAzi && sinCipro;
    const hosp = v.hospital || sinOral;
    if (!sinAzi) opciones.push('azitromicina oral');
    if (hosp) {
      if (!sinCeftri) opciones.unshift('ceftriaxona parenteral, segura cuando la resistencia es incierta');
      else opciones.push('meropenem IV');
    } else if (!sinCeftri) {
      opciones.push('ceftriaxona si necesita la vía parenteral');
    }
    if (!sinCipro) opciones.push(v.region === 'africa' ? 'ciprofloxacino solo con sensibilidad demostrada (no sirve en algunas zonas de África subsahariana)' : 'ciprofloxacino si la cepa es sensible');
    titulo = caso + ': ' + (hosp ? 'tratamiento en el hospital' : 'tratamiento oral ambulatorio');
    color = hosp ? C_AMBAR : C_VERDE;
    if (sinOral && !v.hospital) detalle.push('Sin opción oral con esta resistencia: tratamiento parenteral en el hospital.');
    if (opciones.length) detalle.push('Primera elección durante 7 a 10 días: ' + opciones.join('; o ') + '.');
    else if (!(xdr && sinAzi)) detalle.push('Ningún fármaco de primera elección sirve con este antibiograma: decidir con infectología y el laboratorio.');
    if (sinCipro && !v.paratyphi && (v.region === 'surasia' || v.region === 'pakistan')) detalle.push('El ciprofloxacino no sirve en la mayor parte del sur de Asia por la resistencia.');
    if (!sinAzi && !sinCeftri) detalle.push('La azitromicina con cefixima (ambulatorio) o con ceftriaxona (hospital) acortó la fiebre frente a la azitromicina sola en un ensayo en Nepal.');
  }
  detalle.push('Cloranfenicol, amoxicilina y TMP-SMX quedaron atrás por la multirresistencia.');
  detalle.push('Recaída: nuevo cultivo positivo dentro del mes siguiente al tratamiento.');
  return { titulo, color, detalle };
}

/* ---------- Leptospirosis ---------- */

const GRAVE_LP = [
  ['ictericia', 'ictericia o daño hepático'],
  ['renal', 'lesión renal'],
  ['pulmon', 'síndrome de dificultad respiratoria o hemorragia pulmonar'],
  ['sangrado', 'sangrado clínico'],
  ['neuro', 'meningoencefalitis'],
  ['cardio', 'disfunción cardiaca'],
  ['choque', 'choque'],
  ['pancreatitis', 'pancreatitis']
];

export function leptospirosis(v) {
  const ctx = v.contexto;
  if (ctx !== 'tratamiento' && ctx !== 'pre' && ctx !== 'post') return null;
  const detalle = [];

  if (ctx === 'pre') {
    detalle.push('Solo en exposiciones de alto riesgo definidas: trabajo agrícola o con aguas residuales, recreación en agua posiblemente contaminada, militares, respuesta a desastres, viajeros a zonas endémicas.');
    detalle.push('Doxiciclina 200 mg una vez a la semana, desde justo antes de llegar hasta salir de la zona de riesgo.');
    detalle.push('O azitromicina 500 mg una vez a la semana, desde una semana antes hasta cuatro semanas después de salir.');
    detalle.push('Condicional, certeza baja a muy baja: beneficio muy incierto y un aumento posiblemente importante de efectos adversos leves.');
    return { titulo: 'Profilaxis antes de la exposición', color: C_TIERRA, detalle };
  }
  if (ctx === 'post') {
    detalle.push('Tras un brote, un conflicto, una inundación u otro desastre: doxiciclina 200 mg en dosis única.');
    detalle.push('Condicional, certeza baja a muy baja; restringida a exposiciones de alto riesgo definidas.');
    return { titulo: 'Profilaxis después de la exposición', color: C_TIERRA, detalle };
  }

  const graves = GRAVE_LP.filter(([k]) => v[k]).map(([, t]) => t);
  const grave = graves.length > 0;
  const peso = v.peso;
  const plaq = typeof v.plaquetas === 'number' && v.plaquetas >= 0 ? v.plaquetas : null;
  let titulo, color;

  if (!grave) {
    titulo = 'Leptospirosis leve: tratamiento oral';
    color = C_VERDE;
    if (v.embarazo) detalle.push('Embarazo: amoxicilina oral 2 g al día en tomas divididas, 7 días; o azitromicina oral 1 g de inicio y después 500 mg una vez al día (3 días).');
    else if (v.alergia) detalle.push('Alergia a la penicilina: doxiciclina oral 7 días; el ensayo frente a placebo usó 100 mg cada 12 horas.');
    else detalle.push('Amoxicilina oral 2 g al día en tomas divididas, 7 días.');
    detalle.push('Vigilar la progresión: alrededor de 10 % pasa a enfermedad grave.');
  } else {
    titulo = 'Leptospirosis grave: tratamiento IV';
    color = C_ROJO;
    detalle.push('Datos de gravedad: ' + juntar(graves) + '.');
    if (v.embarazo) detalle.push('Embarazo: azitromicina oral 1 g de inicio y después 500 mg una vez al día (3 días), con ceftriaxona IV 1 g al día si hace falta.');
    else if (v.alergia) detalle.push('Alergia a la penicilina: doxiciclina IV u oral 7 días (el ensayo en la forma leve usó 100 mg cada 12 horas).');
    else detalle.push('Penicilina G IV 1,5 millones de unidades cada 6 horas, o ceftriaxona IV 1 g al día, durante 7 días.');
    if (v.renal) {
      detalle.push('Riñón: cristaloides guiados por la hemodinámica, vigilando la sobrecarga, con diuresis de al menos 0,5 mL/kg/h. Reemplazo renal oportuno ante acidosis grave, sobrecarga o uremia. Ajustar las dosis al filtrado y a la diálisis.');
    }
    if (v.pulmon) detalle.push('Pulmón: valorar en la UCI ante infiltrados bilaterales difusos, caída brusca de la hemoglobina o PaO2/FiO2 baja; ventilación protectora.');
    if (v.cardio || v.choque) detalle.push('Choque: suele ser séptico y responde a líquidos y vasopresores; si parece cardiogénico, añadir dobutamina.');
    if (v.pancreatitis) detalle.push('Pancreatitis: lipasa o amilasa de más de 3 veces el límite con ecografía compatible; buscar complicaciones con imagen.');
  }

  if (plaq !== null && plaq < 100000) {
    detalle.push('Plaquetas de ' + miles(plaq) + '/mm³: menos de 100 000 eleva el riesgo de sangrado; medir el tiempo de protrombina.');
    if (v.sangrado) detalle.push('Con sangrado: transfundir plaquetas (el consenso sugiere mantener más de 20 000) y plasma si hay coagulopatía.');
    if (v.trombo) {
      detalle.push(pesoOk(peso)
        ? 'Trombocitopenia, en centros con experiencia: prednisolona 1 mg/kg/día durante 7 días, ' + num(peso) + ' mg al día con ' + num(peso) + ' kg (condicional, certeza muy baja).'
        : 'Trombocitopenia, en centros con experiencia: prednisolona 1 mg/kg/día durante 7 días (condicional, certeza muy baja). Anota el peso para la dosis.');
    }
  }
  detalle.push('Electrocardiograma en todos.');
  detalle.push('Vigilar la reacción de Jarisch-Herxheimer en las 6 horas siguientes al antibiótico: fiebre, escalofríos, exantema y taquicardia que ceden en 24 horas.');
  return { titulo, color, detalle };
}

/* ---------- Tétanos ---------- */

const DISAUT = [
  ['fc', 'frecuencia cardiaca de más de 100 lpm'],
  ['pas', 'presión sistólica de más de 140 mmHg'],
  ['pam', 'fluctuación con presión media mínima de menos de 60 mmHg'],
  ['temp', 'temperatura de más de 38 °C sin infección']
];
const PRONOSTICO = [
  ['incub7', 'incubación menor de 7 días'],
  ['intervalo', 'intervalo corto entre el primer síntoma y el primer espasmo'],
  ['extrema', 'edad extrema o inmunodepresión']
];

export function tetanos(v) {
  const forma = v.forma;
  if (!['generalizado', 'localizado', 'cefalico'].includes(forma)) return null;
  const signos = DISAUT.filter(([k]) => v[k]).map(([, t]) => t);
  const disaut = signos.length >= 3;
  const respira = !!v.respira;
  const peso = v.peso;
  const detalle = [];
  let titulo, color;

  if (respira && disaut) { titulo = 'Ablett IV: espasmos que comprometen la respiración y disautonomía'; color = C_ROJO; }
  else if (respira) { titulo = 'Ablett III: espasmos que comprometen la respiración'; color = C_ROJO; }
  else if (disaut) { titulo = 'Disautonomía sin compromiso respiratorio'; color = C_ROJO; }
  else { titulo = 'Sin criterios de los grados III ni IV'; color = C_AMBAR; }

  if (signos.length) detalle.push('Signos de disautonomía en 12 horas: ' + signos.length + ' de 4 (' + juntar(signos) + ')' + (disaut ? ': cumple la definición.' : '; hacen falta 3.'));
  if (respira) detalle.push('Ventilación mecánica en la UCI; traqueostomía primaria de preferencia a la intubación prolongada.');
  else if (disaut) detalle.push('No encaja en la escala de Ablett, que pide el compromiso respiratorio para el grado IV: UCI y tratar la disautonomía.');
  else detalle.push('Los grados I y II no se definen en estas fuentes. Considerar la UCI temprano: la escala es subjetiva y el espasmo laríngeo puede llegar pronto, sobre todo en el anciano.');
  if (forma !== 'generalizado') detalle.push(forma === 'cefalico'
    ? 'Tétanos cefálico: examinar el cuero cabelludo; se diagnostica tarde y puede generalizarse.'
    : 'Tétanos localizado: buen pronóstico, pero puede generalizarse si no se trata pronto.');

  detalle.push('Cuarto oscuro y silencioso; sin compresión neumática, que dispara espasmos.');
  detalle.push(v.herida
    ? 'Desbridar la herida, aunque parezca banal, y mandar el tejido a PCR y cultivo.'
    : 'Hasta 30 % no tiene herida visible: buscar en el pie, en heridas ya cicatrizadas y en sitios de inyección.');
  detalle.push('Antibiótico durante 7 a 10 días: metronidazol, ligeramente preferido, o penicilina.');

  let anti = 'Antitoxina IM o IV (equina tras una prueba IM negativa, o humana): de 500 a 10 000 UI en el adulto según el centro. Tomar antes la muestra de anticuerpos. No por vía intratecal.';
  if (pesoOk(peso)) {
    if (peso < 50) anti += ' Inmunoglobulina IV, como en el Reino Unido: el equivalente a 5000 UI de antitoxina con ' + num(peso) + ' kg.';
    else if (peso > 50) anti += ' Inmunoglobulina IV, como en el Reino Unido: el equivalente a 10 000 UI de antitoxina con ' + num(peso) + ' kg.';
    else anti += ' Con 50 kg exactos la referencia del Reino Unido (5000 UI con menos de 50 kg, 10 000 UI con más) no decide.';
  }
  detalle.push(anti);

  detalle.push(pesoOk(peso)
    ? 'Espasmos: benzodiacepinas; a menudo hace falta más de 1 mg/kg/día de diazepam (más de ' + num(peso) + ' mg al día con ' + num(peso) + ' kg) y después midazolam en infusión. Bloqueo neuromuscular solo con el paciente ventilado y sedado.'
    : 'Espasmos: benzodiacepinas; a menudo hace falta más de 1 mg/kg/día de diazepam y después midazolam en infusión. Bloqueo neuromuscular solo con el paciente ventilado y sedado.');
  if (!disaut && signos.length) detalle.push('Signos aislados de disautonomía: vigilar de cerca la frecuencia, la presión y la temperatura.');
  if (disaut) detalle.push('Disautonomía: sulfato de magnesio IV en bolo e infusión hasta una semana, con meta de 2 a 4 mmol/L o ajustado al reflejo rotuliano; opioides de acción corta; labetalol para la taquicardia con hipertensión; atropina en la bradiarritmia.');

  const malos = PRONOSTICO.filter(([k]) => v[k]).map(([, t]) => t);
  if (disaut) malos.push('disautonomía');
  if (respira) malos.push('grado de Ablett alto', 'ventilación mecánica');
  if (malos.length) detalle.push('Empeoran el pronóstico: ' + juntar(malos) + '.');
  detalle.push('Al recuperarse, esquema completo de vacunación: la enfermedad no deja inmunidad.');
  return { titulo, color, detalle };
}

/* ---------- Descriptores ---------- */

const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);

export const calculators = [
  {
    key: 'brucelosis', title: 'Brucelosis: esquema de tratamiento', accent: C_TIERRA,
    subtitle: 'Según el foco y el paciente, con el consenso de Ioannina',
    incompleteMsg: 'Elige la edad.',
    fields: [
      { name: 'edad', id: 'bru-edad', type: 'select', label: 'Edad', options: [
        { value: '', label: 'Elige' },
        { value: 'adulto', label: 'Adulto o niño de 8 años o más' },
        { value: 'nino', label: 'Niño menor de 8 años' }], row: 'bru-a' },
      { name: 'foco', id: 'bru-foco', type: 'select', label: 'Foco', options: [
        { value: 'ninguno', label: 'Ninguno' },
        { value: 'espondilitis', label: 'Espondilitis o sacroileítis' },
        { value: 'neuro', label: 'Neurobrucelosis' },
        { value: 'endocarditis', label: 'Endocarditis' }], row: 'bru-a' },
      { name: 'embarazo', id: 'bru-embarazo', type: 'checkbox', label: 'Embarazo' },
      { name: 'aminoglucosido', id: 'bru-aminoglucosido', type: 'checkbox', label: 'Puede recibir un aminoglucósido parenteral a diario' },
      { name: 'absceso', id: 'bru-absceso', type: 'checkbox', label: 'Absceso paravertebral o epidural (espondilitis)' },
      { name: 'recaida', id: 'bru-recaida', type: 'checkbox', label: 'Es una recaída tras un esquema completo' },
      { type: 'note', text: 'Factores de recaída:' },
      { name: 'fiebre383', id: 'bru-fiebre383', type: 'checkbox', label: 'Temperatura de 38,3 °C o más' },
      { name: 'sintomas10', id: 'bru-sintomas10', type: 'checkbox', label: 'Menos de 10 días de síntomas antes del tratamiento' },
      { name: 'hemocultivo', id: 'bru-hemocultivo', type: 'checkbox', label: 'Hemocultivo positivo' }
    ],
    compute: v => brucelosis(v),
    format: r => formatear(r, 'Esquemas del consenso de Ioannina (2007), que recoge los de la OMS, y de la revisión de Qureshi (2023), del adulto. Ninguna de las dos fuentes da la dosis de la gentamicina del adulto ni grados de recomendación legibles.'),
    fragment: r => r.titulo
  },
  {
    key: 'tifoidea', title: 'Fiebre tifoidea: caso y antibiótico', accent: C_TIERRA,
    subtitle: 'Definición de caso de la OMS y elección según la resistencia',
    incompleteMsg: 'Elige la exposición.',
    fields: [
      { name: 'exposicion', id: 'tif-exposicion', type: 'select', label: 'Exposición', options: [
        { value: '', label: 'Elige' },
        { value: 'endemica', label: 'Vive en una zona endémica' },
        { value: 'viaje', label: 'Volvió de una zona endémica' },
        { value: 'contacto', label: 'Convivió con un caso confirmado (28 días)' },
        { value: 'ninguna', label: 'Ninguna de las anteriores' }], row: 'tif-a' },
      { name: 'cultivo', id: 'tif-cultivo', type: 'select', label: 'Cultivo', options: [
        { value: 'pendiente', label: 'Sin cultivo o pendiente' },
        { value: 'positivo', label: 'S. Typhi en sitio estéril (cultivo o PCR)' },
        { value: 'negativo', label: 'Hemocultivo negativo' }], row: 'tif-a' },
      { name: 'fiebre3', id: 'tif-fiebre3', type: 'checkbox', label: 'Fiebre en al menos 3 de 7 días seguidos' },
      { name: 'hospital', id: 'tif-hospital', type: 'checkbox', label: 'Necesita hospitalización' },
      { type: 'note', text: 'Gravedad:' },
      { name: 'choque', id: 'tif-choque', type: 'checkbox', label: 'Choque' },
      { name: 'ictericia', id: 'tif-ictericia', type: 'checkbox', label: 'Ictericia' },
      { name: 'perforacion', id: 'tif-perforacion', type: 'checkbox', label: 'Abdomen agudo o perforación' },
      { name: 'hemorragia', id: 'tif-hemorragia', type: 'checkbox', label: 'Hemorragia intestinal' },
      { name: 'encefalopatia', id: 'tif-encefalopatia', type: 'checkbox', label: 'Encefalopatía' },
      { type: 'note', text: 'Resistencia:' },
      { name: 'region', id: 'tif-region', type: 'select', label: 'Origen de la infección', options: [
        { value: 'otra', label: 'Otra o desconocida' },
        { value: 'pakistan', label: 'Pakistán o viaje desde allí' },
        { value: 'surasia', label: 'Resto del sur de Asia' },
        { value: 'africa', label: 'África subsahariana' }] },
      { name: 'resistFq', id: 'tif-resistfq', type: 'checkbox', label: 'Resistente a fluoroquinolonas' },
      { name: 'resistC3', id: 'tif-resistc3', type: 'checkbox', label: 'Resistente a ceftriaxona' },
      { name: 'resistAzi', id: 'tif-resistazi', type: 'checkbox', label: 'Resistente a azitromicina' },
      { name: 'paratyphi', id: 'tif-paratyphi', type: 'checkbox', label: 'Es Paratyphi A' }
    ],
    compute: v => tifoidea(v),
    format: r => formatear(r, 'Definiciones de caso de la OMS y primera elección de la lista de medicamentos esenciales, según el Primer de Meiring (2023). La fuente no da dosis: usar las del formulario y la guía nacional, y la resistencia local.'),
    fragment: r => r.titulo
  },
  {
    key: 'leptospirosis', title: 'Leptospirosis: gravedad y tratamiento', accent: C_TIERRA,
    subtitle: 'Leve o grave, antibiótico, manejo por órganos y profilaxis',
    incompleteMsg: 'Elige el contexto.',
    fields: [
      { name: 'contexto', id: 'lep-contexto', type: 'select', label: 'Contexto', options: [
        { value: '', label: 'Elige' },
        { value: 'tratamiento', label: 'Caso sospechoso o confirmado' },
        { value: 'pre', label: 'Profilaxis antes de la exposición' },
        { value: 'post', label: 'Profilaxis tras brote o inundación' }] },
      { type: 'note', text: 'Datos de enfermedad grave:' },
      { name: 'ictericia', id: 'lep-ictericia', type: 'checkbox', label: 'Ictericia o daño hepático' },
      { name: 'renal', id: 'lep-renal', type: 'checkbox', label: 'Lesión renal' },
      { name: 'pulmon', id: 'lep-pulmon', type: 'checkbox', label: 'Dificultad respiratoria o hemorragia pulmonar' },
      { name: 'sangrado', id: 'lep-sangrado', type: 'checkbox', label: 'Sangrado clínico' },
      { name: 'neuro', id: 'lep-neuro', type: 'checkbox', label: 'Meningoencefalitis' },
      { name: 'cardio', id: 'lep-cardio', type: 'checkbox', label: 'Disfunción cardiaca o arritmia' },
      { name: 'choque', id: 'lep-choque', type: 'checkbox', label: 'Choque' },
      { name: 'pancreatitis', id: 'lep-pancreatitis', type: 'checkbox', label: 'Pancreatitis' },
      { type: 'note', text: 'Paciente:' },
      { name: 'embarazo', id: 'lep-embarazo', type: 'checkbox', label: 'Embarazo' },
      { name: 'alergia', id: 'lep-alergia', type: 'checkbox', label: 'Alergia a la penicilina' },
      { name: 'trombo', id: 'lep-trombo', type: 'checkbox', label: 'Trombocitopenia en un centro que considera esteroides' },
      { name: 'plaquetas', id: 'lep-plaquetas', type: 'number', label: 'Plaquetas (/mm³)', required: false, row: 'lep-a' },
      { name: 'peso', id: 'lep-peso', type: 'number', label: 'Peso (kg)', required: false, row: 'lep-a' }
    ],
    compute: v => leptospirosis(v),
    format: r => formatear(r, 'Tabla 2 de la revisión de Lee (2026): recomendaciones condicionales con certeza baja o muy baja. La doxiciclina, con el esquema del ensayo de McClain (1984). Dosis del adulto.'),
    fragment: r => r.titulo
  },
  {
    key: 'tetanos', title: 'Tétanos: grado de Ablett y medidas', accent: C_TIERRA,
    subtitle: 'Grados III y IV, disautonomía y tratamiento inicial',
    incompleteMsg: 'Elige la forma clínica.',
    fields: [
      { name: 'forma', id: 'tet-forma', type: 'select', label: 'Forma', options: [
        { value: '', label: 'Elige' },
        { value: 'generalizado', label: 'Generalizado' },
        { value: 'localizado', label: 'Localizado' },
        { value: 'cefalico', label: 'Cefálico' }], row: 'tet-a' },
      { name: 'peso', id: 'tet-peso', type: 'number', label: 'Peso (kg)', required: false, row: 'tet-a' },
      { name: 'respira', id: 'tet-respira', type: 'checkbox', label: 'Espasmos graves que interfieren con la respiración' },
      { name: 'herida', id: 'tet-herida', type: 'checkbox', label: 'Herida identificada' },
      { type: 'note', text: 'Signos de disautonomía en las últimas 12 horas:' },
      { name: 'fc', id: 'tet-fc', type: 'checkbox', label: 'Frecuencia cardiaca de más de 100 lpm' },
      { name: 'pas', id: 'tet-pas', type: 'checkbox', label: 'Presión sistólica de más de 140 mmHg' },
      { name: 'pam', id: 'tet-pam', type: 'checkbox', label: 'Presión fluctuante con media mínima de menos de 60 mmHg' },
      { name: 'temp', id: 'tet-temp', type: 'checkbox', label: 'Temperatura de más de 38 °C sin infección intercurrente' },
      { type: 'note', text: 'Pronóstico:' },
      { name: 'incub7', id: 'tet-incub7', type: 'checkbox', label: 'Incubación menor de 7 días' },
      { name: 'intervalo', id: 'tet-intervalo', type: 'checkbox', label: 'Poco tiempo entre el primer síntoma y el primer espasmo' },
      { name: 'extrema', id: 'tet-extrema', type: 'checkbox', label: 'Edad extrema o inmunodepresión' }
    ],
    compute: v => tetanos(v),
    format: r => formatear(r, 'Grados III y IV de Ablett y definición de disautonomía del Hospital de Enfermedades Tropicales de Ho Chi Minh (Duong 2020); manejo de la revisión de Sudarshan (2025). Ninguna fuente da la dosis del metronidazol ni de la penicilina. La profilaxis de las heridas está en el tema de vacunación del adulto.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
