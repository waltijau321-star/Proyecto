// topics/enfermedades-transmitidas-vectores/calculators.js - Dengue (dónde se maneja y con qué), paludismo
// (gravedad y tratamiento inicial), cura radical de P. vivax y P. ovale, y elección del tratamiento de la
// leishmaniasis. Dosis del adulto.
// Fuentes:
//   [1] OMS 2025, guía de arbovirosis. dengue: los signos de alarma y los demás criterios que "might encourage
//       clinicians to hospitalize patients with dengue" (2.7); la hidratación oral protocolizada (4.1); el
//       paracetamol con sus ajustes renal y hepático (tablas 4-2 y 4-3); el metamizol (tabla 4-5); "WHO recommends
//       against the use of ... NSAIDs ... irrespective of severity" con la salvedad del chikungunya y el zika
//       confirmados (4.2.3); el cristaloide, el llenado capilar, el lactato, la elevación de piernas, los corticoides,
//       las inmunoglobulinas y las plaquetas (5.1 a 5.5). La guía no da volúmenes y la pantalla lo dice.
//   [2] OMS 2024, guías de paludismo. paludismo: definición de grave (5.2.2), artesunato 2,4 mg/kg y 3 mg/kg con
//       menos de 20 kg, artemeter 3,2 y 1,6 mg/kg, tabla de artemeter-lumefantrina por peso (5.2.1.1.2), primaquina
//       0,25 mg/kg en dosis única (2024), primer trimestre (2022), cloroquina 10, 10 y 5 mg/kg. curaRadical: las
//       recomendaciones de 2024 sobre la G6PD, la primaquina y la tafenoquina, y la de 2015 sobre la deficiencia
//       (0,75 mg/kg semanal 8 semanas), el embarazo y la lactancia. La dosis de la tafenoquina no está en el texto de
//       la recomendación y no se da.
//   [3] OPS 2022, guía de leishmaniasis en las Américas. leishmaniasis: tablas 2, 3, 6, 9, 10 y 11 y las
//       declaraciones de buenas prácticas de los casos especiales; [4] (guía de oportunistas en el VIH, 2024) solo
//       para el tratamiento antirretroviral y la solución salina antes de la anfotericina.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a7a';
const C_TEAL = '#2e5e6b';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const juntar = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const pesoOk = p => typeof p === 'number' && p > 0 && p < 300;
const mg = x => {
  const r = Math.round(x * 10) / 10;
  return (Number.isInteger(r) ? String(r) : r.toFixed(1).replace('.', ',')) + ' mg';
};

/* ---------- Dengue ---------- */

const ALARMA = [
  ['dolorAbd', 'dolor abdominal progresivo o intenso'],
  ['sensorio', 'alteración del sensorio'],
  ['sangrado', 'sangrado de mucosas'],
  ['hepatomegalia', 'hepatomegalia de inicio brusco'],
  ['vomitos', 'vómitos persistentes'],
  ['hto', 'hematocrito que sube']
];
const HOSP = [
  ['grave2009', 'criterios de dengue grave'],
  ['intolerancia', 'intolerancia oral'],
  ['disnea', 'dificultad respiratoria'],
  ['presionPulso', 'presión de pulso estrecha'],
  ['hipotension', 'hipotensión'],
  ['renal', 'insuficiencia renal aguda'],
  ['llenado', 'llenado capilar de más de 3 segundos'],
  ['embarazo', 'embarazo'],
  ['coagulopatia', 'coagulopatía']
];

function paracetamol(filtrado, hepatopatia) {
  let d;
  if (filtrado === 'menos10') d = '500 mg cada 8 horas';
  else if (filtrado === '10a50') d = '500 mg cada 6 horas';
  else if (hepatopatia) return 'Paracetamol a dosis menor o con intervalo más largo, sin pasar de 2 g al día.';
  else d = '500 mg a 1 g cada 4 a 6 horas, máximo 4 g al día';
  if (hepatopatia) d += ', sin pasar de 2 g al día';
  return 'Paracetamol ' + d + '.';
}

export function dengue(v) {
  const dx = v.dx;
  if (dx !== 'dengue' && dx !== 'chikzika') return null;
  const alarma = ALARMA.filter(([k]) => v[k]).map(([, t]) => t);
  const hosp = HOSP.filter(([k]) => v[k]).map(([, t]) => t);
  const choque = !!(v.presionPulso || v.hipotension || v.llenado);
  const detalle = [];
  let titulo, color;

  if (dx === 'chikzika') {
    titulo = 'Chikungunya o zika confirmados';
    color = choque ? C_ROJO : C_AMBAR;
    detalle.push('La necesidad de hospitalizar se valora en cada paciente: los signos de alarma de la guía son del dengue.');
    detalle.push(paracetamol(v.filtrado, v.hepatopatia) + ' O metamizol 500 a 1000 mg por dosis, máximo 4 g al día.');
    detalle.push('Con la infección confirmada se pueden considerar los AINE para la artralgia y la inflamación.');
    detalle.push('Sin corticoides en la enfermedad no grave; la uveítis, la miocarditis o el prurito intenso pueden justificarlos.');
    if (choque) detalle.push('Si necesita líquidos intravenosos: cristaloide guiado por el llenado capilar y el lactato. En el chikungunya, la miocarditis hace más probable el edema pulmonar, sobre todo en los extremos de edad.');
    return { titulo, color, detalle };
  }

  if (alarma.length || hosp.length) {
    const rojo = choque || v.grave2009 || v.renal || v.coagulopatia || v.disnea;
    titulo = choque ? 'Hospitalizar: signos de choque' : alarma.length ? 'Dengue con signos de alarma: hospitalizar' : 'Hospitalizar';
    color = rojo ? C_ROJO : C_AMBAR;
    if (alarma.length) detalle.push('Signos de alarma: ' + juntar(alarma) + '.');
    if (hosp.length) detalle.push('Otros criterios para hospitalizar: ' + juntar(hosp) + '.');
    detalle.push('Si necesita líquidos intravenosos, cristaloide mejor que coloide. La guía de la OMS no fija volúmenes ni ritmos: usar la guía regional o nacional.');
    if (choque) detalle.push('Guiar los líquidos con el llenado capilar estandarizado (más de 3 segundos es anormal) y con el lactato cada 2 a 4 horas. Si no está claro si dar más líquido, elevación pasiva de las piernas midiendo el gasto cardiaco.');
    else detalle.push('Vigilar presión arterial, presión de pulso, frecuencia cardiaca, diuresis, estado mental y hematocrito seriado.');
    detalle.push('Sin AINE, corticoides sistémicos ni inmunoglobulinas. Analgesia: ' + paracetamol(v.filtrado, v.hepatopatia).toLowerCase());
    detalle.push('Plaquetas: no transfundir de forma profiláctica con menos de 50 000/µL sin sangrado activo, salvo antes de un procedimiento invasivo o con anticoagulación previa.');
    if (v.coagulopatia || v.sangrado) detalle.push('Si sangra: tiempo de protrombina, TTPa y fibrinógeno.');
    if (v.cardiorrenal) detalle.push('Con insuficiencia cardiaca o enfermedad renal crónica, más riesgo de sobrecarga: ajustar el volumen.');
    return { titulo, color, detalle };
  }

  const riesgo = !!(v.extremos || v.comorbilidad);
  titulo = riesgo ? 'Sin signos de alarma: valorar hospitalizar por el riesgo' : 'Sin signos de alarma: manejo en casa';
  color = riesgo ? C_AMBAR : C_VERDE;
  if (riesgo) detalle.push('Algunos servicios hospitalizan a los extremos de edad y a quien tiene enfermedades de base de alto riesgo.');
  detalle.push('Líquidos orales con registro: un vaso de medida, anotar cada toma y sumar al final del día; tomas pequeñas y frecuentes. Agua y suero oral; evitar refrescos y bebidas con más de 5% de azúcar. Debe orinar al menos 4 a 6 veces al día.');
  detalle.push(paracetamol(v.filtrado, v.hepatopatia) + ' Alternativa donde está aprobado: metamizol 500 a 1000 mg por dosis, máximo 4 g al día, avisando del riesgo de agranulocitosis.');
  detalle.push('Nunca AINE, y sin corticoides.');
  if (v.aine) detalle.push('Ya toma AINE o aspirina: decidir caso a caso si lo sigue.');
  if (v.cardiorrenal) detalle.push('Insuficiencia cardiaca o enfermedad renal crónica: ajustar el volumen de líquidos.');
  detalle.push('Revisar el registro cada día y volver de inmediato ante cualquier signo de alarma, sobre todo cuando cede la fiebre (4.º a 6.º día).');
  return { titulo, color, detalle };
}

/* ---------- Paludismo ---------- */

const GRAVEDAD = [
  ['conciencia', 'alteración de la conciencia'],
  ['postracion', 'postración'],
  ['convulsiones', 'más de 2 convulsiones en 24 horas'],
  ['acidosis', 'acidosis'],
  ['hipoglucemia', 'hipoglucemia'],
  ['anemia', 'anemia grave'],
  ['renal', 'insuficiencia renal'],
  ['ictericia', 'ictericia'],
  ['edema', 'edema pulmonar'],
  ['sangrado', 'sangrado significativo'],
  ['choque', 'choque'],
  ['hiper', 'hiperparasitemia']
];

function dosisAL(peso) {
  if (peso < 15) return '20 + 120 mg';
  if (peso < 25) return '40 + 240 mg';
  if (peso < 35) return '60 + 360 mg';
  return '80 + 480 mg';
}

export function paludismo(v) {
  const especie = v.especie;
  if (!['falciparum', 'vivax', 'malariae', 'desconocida'].includes(especie)) return null;
  const peso = v.peso;
  const conPeso = pesoOk(peso);
  const graves = GRAVEDAD.filter(([k]) => v[k]).map(([, t]) => t);
  const embarazo = v.embarazo || 'no';
  const detalle = [];
  let titulo, color;

  if (graves.length || v.noOral) {
    titulo = graves.length ? 'Paludismo grave: artesunato parenteral' : 'Sin vía oral: tratamiento inicial como el grave';
    color = C_ROJO;
    if (graves.length) detalle.push('Criterios: ' + juntar(graves) + '.');
    const porKg = conPeso && peso < 20 ? 3 : 2.4;
    detalle.push('Artesunato intravenoso o intramuscular, ' + String(porKg).replace('.', ',') + ' mg/kg por dosis' + (conPeso ? ': ' + mg(porKg * peso) + ' por dosis' : '') + '. Sin ajuste por insuficiencia renal o hepática.');
    detalle.push('Al menos 24 horas y hasta que tolere la vía oral; luego 3 días de una combinación con artemisinina' + (v.conciencia ? ', sin las que llevan mefloquina porque hubo alteración de la conciencia.' : '.'));
    if (embarazo !== 'no') detalle.push('Embarazo: artesunato en cualquier trimestre, sin demora.');
    detalle.push('Sin artesunato: artemeter intramuscular 3,2 mg/kg' + (conPeso ? ' (' + mg(3.2 * peso) + ')' : '') + ' y luego 1,6 mg/kg al día' + (conPeso ? ' (' + mg(1.6 * peso) + ')' : '') + '; si tampoco hay, quinina.');
    if (graves.length) detalle.push('Glucemia cada 4 horas, de preferencia en la UCI, y umbral bajo para antibióticos de amplio espectro.');
    if (especie === 'vivax' || especie === 'malariae') detalle.push('En P. vivax los criterios son los mismos sin umbrales de densidad; P. knowlesi tiene umbrales propios.');
    if (v.hiper) detalle.push('Hiperparasitemia: vigilar la hemólisis tardía, más de una semana después del artesunato.');
    if (especie === 'vivax') detalle.push('Después, cura radical según la G6PD.');
    return { titulo, color, detalle };
  }

  if (especie === 'falciparum' || especie === 'desconocida') {
    titulo = especie === 'desconocida' ? 'Especie desconocida: tratar como P. falciparum' : 'P. falciparum no complicado: combinación con artemisinina 3 días';
    color = C_AZUL;
    if (embarazo === 't1') {
      detalle.push('Primer trimestre: artemeter-lumefantrina. Si no hay, otra combinación con artemisinina antes que la quinina; no las que llevan sulfadoxina-pirimetamina ni artesunato-pironaridina.');
    } else {
      detalle.push('Opciones: artemeter-lumefantrina, artesunato-amodiaquina, artesunato-mefloquina, dihidroartemisinina-piperaquina, artesunato + sulfadoxina-pirimetamina o artesunato-pironaridina.');
    }
    detalle.push('Artemeter-lumefantrina: ' + (conPeso ? dosisAL(peso) : '80 + 480 mg con 35 kg o más') + ' dos veces al día 3 días (6 dosis), las dos primeras con 8 horas de separación, justo después de comer o con leche.');
    if (v.transmision === 'baja') {
      detalle.push(embarazo !== 'no'
        ? 'Zona de baja transmisión: la primaquina en dosis única no se da en el embarazo.'
        : 'Zona de baja transmisión: primaquina 0,25 mg/kg en dosis única' + (conPeso ? ' (' + mg(0.25 * peso) + ')' : '') + ' con la combinación, sin prueba de G6PD.');
    }
    detalle.push('Si vomita y no retiene la medicación o tiene más de 2 convulsiones en 24 horas: tratar como grave.');
    return { titulo, color, detalle };
  }

  titulo = especie === 'vivax' ? 'P. vivax u ovale no complicado' : 'P. malariae o knowlesi no complicado';
  color = C_AZUL;
  const cq = v.cloroquina || 'desconocida';
  if (embarazo === 't1') {
    detalle.push('Primer trimestre: entre las combinaciones con artemisinina, artemeter-lumefantrina.');
  }
  if (cq === 'sensible') {
    detalle.push('Una combinación con artemisinina o cloroquina 25 mg base/kg en 3 días' + (conPeso
      ? ': ' + mg(10 * peso) + ' el día 1, ' + mg(10 * peso) + ' el día 2 y ' + mg(5 * peso) + ' el día 3.'
      : ' (10, 10 y 5 mg/kg).'));
  } else if (cq === 'resistente') {
    detalle.push('Una combinación con artemisinina; no artesunato + sulfadoxina-pirimetamina.');
  } else {
    detalle.push('Sin datos de sensibilidad a cloroquina: una combinación con artemisinina, que sirve en las dos situaciones (no artesunato + sulfadoxina-pirimetamina).');
  }
  if (especie === 'vivax') {
    detalle.push(embarazo !== 'no'
      ? 'Embarazo: sin primaquina; cloroquina semanal hasta terminar el parto y la lactancia, y luego cura radical según la G6PD.'
      : 'Después, cura radical de los hipnozoítos con primaquina según la G6PD.');
  }
  return { titulo, color, detalle };
}

/* ---------- Cura radical ---------- */

export function curaRadical(v) {
  const g = v.g6pd;
  if (!['normal70', 'intermedia', 'cualitativa', 'deficiente', 'sinprueba'].includes(g)) return null;
  const peso = v.peso;
  const conPeso = pesoOk(peso);
  const dia = k => conPeso ? ' (' + mg(k * peso) + ' al día)' : '';
  const detalle = [];
  let titulo, color;

  if (v.embarazo || v.lactancia) {
    titulo = 'Sin primaquina por ahora';
    color = C_AMBAR;
    detalle.push((v.embarazo ? 'Embarazo' : 'Amamanta a un niño de menos de 1 mes') + ': cloroquina semanal como quimioprofilaxis hasta terminar el parto y la lactancia.');
    detalle.push('Después, primaquina según la G6PD. La tafenoquina tampoco se da en el embarazo ni la lactancia.');
    return { titulo, color, detalle };
  }

  if (g === 'normal70') {
    titulo = 'Primaquina a dosis total alta (7 mg/kg)';
    color = C_VERDE;
    detalle.push('1 mg/kg al día 7 días' + dia(1) + ', o 0,5 mg/kg al día 14 días' + dia(0.5) + '.');
    if (v.region === 'sudamerica') {
      detalle.push(v.fase === 'cloroquina'
        ? 'Alternativa en Sudamérica: tafenoquina en dosis única, desde los 2 años, con la actividad medida en 70% o más y junto a la cloroquina.'
        : 'Tafenoquina no: no se da con una combinación con artemisinina.');
    }
  } else if (g === 'intermedia') {
    titulo = 'Primaquina 0,5 mg/kg al día';
    color = C_AMBAR;
    detalle.push('0,5 mg/kg al día 14 días' + dia(0.5) + ', o 0,5 mg/kg al día 7 días.');
    detalle.push('No 1 mg/kg al día ni tafenoquina: hacen falta 70% o más de actividad. La mujer con actividad intermedia también corre riesgo de hemólisis, aunque menor.');
  } else if (g === 'cualitativa') {
    titulo = 'Primaquina 0,5 mg/kg al día';
    color = C_VERDE;
    detalle.push('0,5 mg/kg al día 14 días' + dia(0.5) + ', o 0,5 mg/kg al día 7 días.');
    detalle.push('Para 1 mg/kg al día o tafenoquina hay que medir la actividad con una prueba semicuantitativa o cuantitativa: la cualitativa no detecta a la mujer con actividad intermedia (30% a 70%).');
  } else if (g === 'deficiente') {
    titulo = 'Deficiencia de G6PD: primaquina semanal';
    color = C_AMBAR;
    detalle.push('0,75 mg/kg una vez a la semana 8 semanas' + (conPeso ? ' (' + mg(0.75 * peso) + ' por semana)' : '') + ', con vigilancia médica estrecha de la hemólisis.');
  } else {
    titulo = 'Sin prueba de G6PD disponible';
    color = C_AMBAR;
    detalle.push('Decidir si añadir primaquina pesando el riesgo de hemólisis frente al beneficio de evitar las recaídas.');
  }
  detalle.push('Sin primaquina en el lactante de menos de 1 mes.');
  return { titulo, color, detalle };
}

/* ---------- Leishmaniasis ---------- */

const ESPECIES = {
  braziliensis: 'L. braziliensis', amazonensis: 'L. amazonensis', panamensis: 'L. panamensis',
  guyanensis: 'L. guyanensis', mexicana: 'L. mexicana', peruviana: 'L. peruviana'
};
const sirve = (lista, esp) => esp === 'desconocida' || lista.includes(esp);
const espTexto = xs => juntar(xs.map(x => ESPECIES[x]));

function visceral(v, conPeso, peso, detalle) {
  const dosis = conPeso ? ' (' + mg(3 * peso) + ' al día)' : '';
  if (v.inmuno) {
    detalle.push('Anfotericina B liposomal 3 mg/kg al día' + dosis + ' hasta una dosis total de 20 a 40 mg/kg. Nunca antimonial.');
    detalle.push('Si no hay liposomal: complejo lipídico 3 mg/kg al día 10 días, o desoxicolato 0,7 mg/kg al día 28 días, máximo 50 mg al día.');
    detalle.push('Tratamiento antirretroviral cuanto antes, y 1 L de solución salina en la hora previa a cada infusión de anfotericina.');
    detalle.push(v.cd4bajo
      ? 'CD4 por debajo de 350/mm³: profilaxis secundaria con anfotericina B liposomal 3 mg/kg cada 2 a 3 semanas' + (conPeso ? ' (' + mg(3 * peso) + ')' : '') + ', hasta CD4 mayores de 350, carga viral indetectable 6 meses y sin síntomas.'
      : 'Con CD4 de 350/mm³ o más no se indica la profilaxis secundaria; en el trasplantado y otras inmunodepresiones sin VIH se decide caso a caso.');
    return { titulo: 'Anfotericina B liposomal; nunca antimonial', color: C_ROJO };
  }
  const motivos = [];
  if (v.edad50) motivos.push('edad mayor de 50 años');
  if (v.organo) motivos.push('enfermedad renal, hepática o cardiaca');
  if (v.ecg) motivos.push('QTc mayor de 450 ms o fármacos que alargan el QT');
  if (v.embarazo) motivos.push('embarazo');
  if (v.lactancia) motivos.push('lactancia');
  if (v.fracaso) motivos.push('fracaso o hipersensibilidad a otro tratamiento');
  detalle.push('Anfotericina B liposomal 3 mg/kg al día 7 días' + dosis + ', hasta una dosis total de 20 mg/kg. Espaciar las dosis más de 24 horas si sube la creatinina.');
  if (motivos.length) {
    detalle.push('Por ' + juntar(motivos) + ': si no hay liposomal, otra formulación lipídica, y si tampoco, desoxicolato con vigilancia estricta de la toxicidad. No antimonial.');
  } else {
    detalle.push('Alternativas: antimonial pentavalente 20 mg Sb/kg al día intravenoso 20 días' + (conPeso ? ' (' + mg(20 * peso) + ' de Sb al día)' : '') + ', o anfotericina B desoxicolato 1 mg/kg al día 14 a 21 días, máximo 50 mg al día.');
  }
  detalle.push('Nunca miltefosina en la visceral. Tratar en el hospital y vigilar la función renal.');
  return { titulo: 'Anfotericina B liposomal', color: C_ROJO };
}

function mucosa(v, conPeso, peso, detalle) {
  if (v.embarazo) {
    detalle.push('Embarazo: anfotericina B liposomal u otra formulación, en un centro de referencia. Contraindicados el antimonial, la miltefosina y la pentamidina.');
    return { titulo: 'Anfotericina B', color: C_AMBAR };
  }
  if (v.ecg) {
    detalle.push('ECG alterado: miltefosina o anfotericina B. No antimonial ni pentamidina.');
    return { titulo: 'Miltefosina o anfotericina B', color: C_AMBAR };
  }
  if (v.organo || v.inmuno) {
    detalle.push(v.inmuno ? 'VIH u otra inmunodepresión: anfotericina B liposomal u otra formulación.' : 'Enfermedad renal, hepática o cardiaca: anfotericina B liposomal.');
    return { titulo: 'Anfotericina B liposomal', color: C_AMBAR };
  }
  if (v.edad50) {
    detalle.push('Mayor de 50 años: evitar el antimonial y valorar cada caso con sus comorbilidades y la toxicidad posible.');
    return { titulo: 'Evitar el antimonial', color: C_AMBAR };
  }
  detalle.push('Antimonial pentavalente 20 mg Sb/kg al día en una dosis' + (conPeso ? ' (' + mg(20 * peso) + ' de Sb)' : '') + ', 30 días seguidos, de preferencia intravenoso, con o sin pentoxifilina oral 400 mg cada 8 horas 30 días.');
  if (v.lactancia) detalle.push('Lactancia: anfotericina B liposomal o antimonial, con anticoncepción.');
  return { titulo: 'Antimonial 30 días, con o sin pentoxifilina', color: C_TEAL };
}

function cutanea(v, conPeso, peso, detalle) {
  const esp = v.especie || 'desconocida';
  if (v.embarazo) {
    detalle.push('Embarazo: termoterapia, o anfotericina B liposomal en un centro de referencia si necesita tratamiento sistémico. Contraindicados el antimonial, la miltefosina y la pentamidina.');
    return { titulo: 'Termoterapia o anfotericina B', color: C_AMBAR };
  }
  if (v.inmuno) {
    detalle.push('VIH u otra inmunodepresión: anfotericina B liposomal o desoxicolato, en un centro de referencia.');
    return { titulo: 'Anfotericina B en un centro de referencia', color: C_AMBAR };
  }
  if (v.forma === 'diseminada' || v.forma === 'difusa') {
    detalle.push(v.forma === 'diseminada'
      ? 'Diseminada: anfotericina B liposomal, miltefosina o antimonial, en un centro de referencia.'
      : 'Difusa: antimonial, pentamidina o miltefosina, en un centro de referencia.');
    if (v.ecg) detalle.push('Con el ECG alterado, no antimonial sistémico ni pentamidina.');
    if (v.edad50) detalle.push('Mayor de 50 años: evitar el antimonial.');
    return { titulo: v.forma === 'diseminada' ? 'Forma diseminada' : 'Forma difusa', color: C_AMBAR };
  }

  const falta = [];
  if (!v.lesiones) falta.push('1 a 3 lesiones');
  if (!v.tamano) falta.push('ninguna de más de 900 mm²');
  if (!v.sitio) falta.push('fuera de la cabeza y las zonas periarticulares');
  if (!v.seguimiento) falta.push('seguimiento posible');
  const localOk = falta.length === 0;

  // Opciones locales y sistémicas, filtradas por especie y por el paciente.
  const local = [];
  if (sirve(['braziliensis', 'amazonensis'], esp) && !v.ecg)
    local.push('antimonial intralesional, 3 a 5 infiltraciones de 1 a 5 mL por lesión cada 3 a 7 días, sin pasar de 15 mL al día' + (esp === 'desconocida' ? ' (L. braziliensis, L. amazonensis)' : '') + (v.organo ? '; con cardiopatía, con precaución y vigilancia' : ''));
  if (sirve(['braziliensis', 'panamensis', 'mexicana'], esp))
    local.push('termoterapia a 50 °C, 30 segundos por aplicación, en una sesión' + (esp === 'desconocida' ? ' (L. braziliensis, L. panamensis, L. mexicana)' : ''));
  if (sirve(['panamensis', 'braziliensis', 'mexicana'], esp) && !v.ecg && !v.lactancia)
    local.push('paromomicina en crema al 15% una vez al día 20 días' + (esp === 'desconocida' ? ' (L. panamensis, L. braziliensis, L. mexicana)' : ''));

  const sist = [];
  const milte = conPeso ? ' (' + mg(Math.min(2.5 * peso, 150)) + ' al día)' : '';
  if (v.organo) {
    sist.push('anfotericina B liposomal');
  } else if (v.lactancia) {
    sist.push('anfotericina B, con anticoncepción');
  } else {
    if (sirve(['panamensis', 'guyanensis', 'mexicana', 'braziliensis'], esp))
      sist.push('miltefosina 2,5 mg/kg al día, máximo 150 mg' + milte + ', 28 días, en tomas tras las comidas' + (esp === 'desconocida' ? ' (L. panamensis, L. guyanensis, L. mexicana, L. braziliensis)' : ''));
    if (sirve(['guyanensis'], esp) && !v.ecg)
      sist.push('pentamidina, 3 dosis intramusculares de 4 a 7 mg/kg cada 72 horas' + (esp === 'desconocida' ? ' (L. guyanensis)' : ''));
    if (sirve(['braziliensis', 'panamensis', 'amazonensis', 'peruviana', 'mexicana'], esp) && !v.ecg && !v.edad50)
      sist.push('antimonial pentavalente 20 mg Sb/kg al día' + (conPeso ? ' (' + mg(20 * peso) + ' de Sb)' : '') + ' intravenoso o intramuscular 20 días' + (esp === 'desconocida' ? ' (L. braziliensis, L. panamensis, L. amazonensis, L. peruviana, L. mexicana)' : ''));
    if (v.ecg) sist.push('anfotericina B liposomal');
  }

  let titulo, color;
  if (localOk && local.length) {
    titulo = 'Cumple los criterios de tratamiento local';
    color = C_VERDE;
    detalle.push('Local: ' + local.join('; o ') + '.');
    if (sist.length) detalle.push('Sistémico, si se prefiere o no responde: ' + sist.join('; o ') + '.');
  } else {
    titulo = 'Tratamiento sistémico';
    color = C_TEAL;
    if (!localOk) detalle.push('No cumple los criterios de tratamiento local: falta ' + juntar(falta) + '.');
    else if (!local.length) detalle.push('Ningún tratamiento local recomendado para ' + (ESPECIES[esp] || 'esta especie') + ' en este paciente.');
    if (sist.length) detalle.push('Sistémico: ' + sist.join('; o ') + '.');
    else detalle.push('Ningún tratamiento sistémico de la guía encaja con ' + (ESPECIES[esp] || 'esta especie') + ' en este paciente: centro de referencia.');
  }
  if (v.ecg) detalle.push('ECG alterado: no antimonial sistémico ni pentamidina.');
  if (v.edad50) detalle.push('Mayor de 50 años: evitar el antimonial.');
  if (v.lactancia) detalle.push('Lactancia: antimonial intralesional, termoterapia o anfotericina B, con anticoncepción.');
  if (esp === 'desconocida') detalle.push('No hace falta identificar la especie para empezar: si se conoce la que predomina en la región, elegir según ella.');
  return { titulo, color };
}

export function leishmaniasis(v) {
  const tipo = v.tipo;
  if (!['cutanea', 'mucosa', 'visceral'].includes(tipo)) return null;
  const peso = v.peso;
  const conPeso = pesoOk(peso);
  const detalle = [];
  const r = tipo === 'visceral' ? visceral(v, conPeso, peso, detalle)
    : tipo === 'mucosa' ? mucosa(v, conPeso, peso, detalle)
    : cutanea(v, conPeso, peso, detalle);
  if (v.fracaso && tipo !== 'visceral') detalle.push('Fracaso previo: usar un tratamiento recomendado distinto del inicial.');
  return { titulo: r.titulo, color: r.color, detalle };
}

/* ---------- Descriptores ---------- */

const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);

export const calculators = [
  {
    key: 'dengue', title: 'Dengue: dónde se maneja y con qué', accent: C_TEAL,
    subtitle: 'Signos de alarma, criterios de hospitalización y analgesia',
    incompleteMsg: 'Elige el diagnóstico.',
    fields: [
      { name: 'dx', id: 'dg-dx', type: 'select', label: 'Diagnóstico', options: [
        { value: '', label: 'Elige' },
        { value: 'dengue', label: 'Dengue o arbovirosis sin confirmar' },
        { value: 'chikzika', label: 'Chikungunya o zika confirmados' }] },
      { type: 'note', text: 'Signos de alarma:' },
      { name: 'dolorAbd', id: 'dg-dolorabd', type: 'checkbox', label: 'Dolor abdominal progresivo, continuo o intenso al final de la fiebre' },
      { name: 'sensorio', id: 'dg-sensorio', type: 'checkbox', label: 'Irritabilidad, somnolencia o letargo' },
      { name: 'sangrado', id: 'dg-sangrado', type: 'checkbox', label: 'Sangrado de mucosas (encías, epistaxis, vaginal anormal, hematuria)' },
      { name: 'hepatomegalia', id: 'dg-hepatomegalia', type: 'checkbox', label: 'Hepatomegalia de más de 2 cm, de inicio brusco' },
      { name: 'vomitos', id: 'dg-vomitos', type: 'checkbox', label: 'Vómitos persistentes (3 en una hora o 4 en seis horas)' },
      { name: 'hto', id: 'dg-hto', type: 'checkbox', label: 'Hematocrito que sube en dos mediciones seguidas' },
      { type: 'note', text: 'Otros criterios para hospitalizar:' },
      { name: 'grave2009', id: 'dg-grave2009', type: 'checkbox', label: 'Criterios de dengue grave (OMS 2009)' },
      { name: 'intolerancia', id: 'dg-intolerancia', type: 'checkbox', label: 'Intolerancia oral' },
      { name: 'disnea', id: 'dg-disnea', type: 'checkbox', label: 'Dificultad respiratoria' },
      { name: 'presionPulso', id: 'dg-presionpulso', type: 'checkbox', label: 'Presión de pulso estrecha' },
      { name: 'hipotension', id: 'dg-hipotension', type: 'checkbox', label: 'Hipotensión arterial' },
      { name: 'renal', id: 'dg-renal', type: 'checkbox', label: 'Insuficiencia renal aguda' },
      { name: 'llenado', id: 'dg-llenado', type: 'checkbox', label: 'Llenado capilar de más de 3 segundos' },
      { name: 'embarazo', id: 'dg-embarazo', type: 'checkbox', label: 'Embarazo' },
      { name: 'coagulopatia', id: 'dg-coagulopatia', type: 'checkbox', label: 'Coagulopatía' },
      { type: 'note', text: 'Riesgo y paciente:' },
      { name: 'extremos', id: 'dg-extremos', type: 'checkbox', label: 'Edad avanzada o recién nacido' },
      { name: 'comorbilidad', id: 'dg-comorbilidad', type: 'checkbox', label: 'Enfermedad de base de alto riesgo' },
      { name: 'aine', id: 'dg-aine', type: 'checkbox', label: 'Ya toma AINE o aspirina' },
      { name: 'cardiorrenal', id: 'dg-cardiorrenal', type: 'checkbox', label: 'Insuficiencia cardiaca o enfermedad renal crónica' },
      { name: 'filtrado', id: 'dg-filtrado', type: 'select', label: 'Filtrado glomerular', options: [
        { value: 'normal', label: 'Más de 50 mL/min' },
        { value: '10a50', label: '10 a 50 mL/min' },
        { value: 'menos10', label: 'Menos de 10 mL/min' }], row: 'dg-a' },
      { name: 'hepatopatia', id: 'dg-hepatopatia', type: 'checkbox', label: 'Hepatopatía', row: 'dg-a' }
    ],
    compute: v => dengue(v),
    format: r => formatear(r, 'Dosis del adulto de más de 50 kg. La OMS no fija volúmenes de líquidos para el dengue y remite a las guías regionales y nacionales. Los signos de alarma vienen de la revisión de la OPS de 2022.'),
    fragment: r => r.titulo
  },
  {
    key: 'paludismo', title: 'Paludismo: gravedad y tratamiento inicial', accent: C_TEAL,
    subtitle: 'Criterios de gravedad, artesunato y combinación con artemisinina',
    incompleteMsg: 'Elige la especie.',
    fields: [
      { name: 'especie', id: 'pl-especie', type: 'select', label: 'Especie', options: [
        { value: '', label: 'Elige' },
        { value: 'falciparum', label: 'P. falciparum' },
        { value: 'vivax', label: 'P. vivax o P. ovale' },
        { value: 'malariae', label: 'P. malariae o P. knowlesi' },
        { value: 'desconocida', label: 'Desconocida o mixta' }] },
      { name: 'peso', id: 'pl-peso', type: 'number', label: 'Peso (kg)', required: false, row: 'pl-a' },
      { name: 'embarazo', id: 'pl-embarazo', type: 'select', label: 'Embarazo', options: [
        { value: 'no', label: 'No' },
        { value: 't1', label: 'Primer trimestre' },
        { value: 't23', label: 'Segundo o tercer trimestre' }], row: 'pl-a' },
      { type: 'note', text: 'Criterios de gravedad:' },
      { name: 'conciencia', id: 'pl-conciencia', type: 'checkbox', label: 'Alteración de la conciencia (Glasgow menor de 11)' },
      { name: 'postracion', id: 'pl-postracion', type: 'checkbox', label: 'Postración' },
      { name: 'convulsiones', id: 'pl-convulsiones', type: 'checkbox', label: 'Más de 2 convulsiones en 24 horas' },
      { name: 'acidosis', id: 'pl-acidosis', type: 'checkbox', label: 'Acidosis (bicarbonato menor de 15 o lactato de 5 mmol/L o más)' },
      { name: 'hipoglucemia', id: 'pl-hipoglucemia', type: 'checkbox', label: 'Glucosa menor de 40 mg/dL' },
      { name: 'anemia', id: 'pl-anemia', type: 'checkbox', label: 'Hemoglobina menor de 7 g/dL con más de 10 000 parásitos/µL' },
      { name: 'renal', id: 'pl-renal', type: 'checkbox', label: 'Creatinina mayor de 3 mg/dL' },
      { name: 'ictericia', id: 'pl-ictericia', type: 'checkbox', label: 'Bilirrubina mayor de 3 mg/dL con más de 100 000 parásitos/µL' },
      { name: 'edema', id: 'pl-edema', type: 'checkbox', label: 'Edema pulmonar' },
      { name: 'sangrado', id: 'pl-sangrado', type: 'checkbox', label: 'Sangrado significativo' },
      { name: 'choque', id: 'pl-choque', type: 'checkbox', label: 'Choque' },
      { name: 'hiper', id: 'pl-hiper', type: 'checkbox', label: 'Parasitemia de P. falciparum mayor de 10%' },
      { name: 'noOral', id: 'pl-nooral', type: 'checkbox', label: 'No tolera la vía oral' },
      { type: 'note', text: 'Contexto:' },
      { name: 'transmision', id: 'pl-transmision', type: 'select', label: 'Transmisión en la zona', options: [
        { value: 'alta', label: 'Moderada o alta' },
        { value: 'baja', label: 'Baja' }], row: 'pl-b' },
      { name: 'cloroquina', id: 'pl-cloroquina', type: 'select', label: 'Cloroquina en la zona', options: [
        { value: 'desconocida', label: 'Sin datos' },
        { value: 'sensible', label: 'Sensible' },
        { value: 'resistente', label: 'Resistente' }], row: 'pl-b' }
    ],
    compute: v => paludismo(v),
    format: r => formatear(r, 'Toda sospecha se confirma con gota gruesa o prueba rápida, salvo que parezca grave, en cuyo caso no se espera. La guía da la dosis de artesunato por toma; el texto leído no da el intervalo entre tomas. No incluye la quimioprofilaxis del viajero.'),
    fragment: r => r.titulo
  },
  {
    key: 'curaRadical', title: 'Cura radical de P. vivax y P. ovale', accent: C_TEAL,
    subtitle: 'Primaquina o tafenoquina según la G6PD',
    incompleteMsg: 'Elige el resultado de la G6PD.',
    fields: [
      { name: 'g6pd', id: 'cr-g6pd', type: 'select', label: 'Actividad de la G6PD', options: [
        { value: '', label: 'Elige' },
        { value: 'normal70', label: '70% o más (prueba semicuantitativa o cuantitativa)' },
        { value: 'intermedia', label: '30% a 70%' },
        { value: 'cualitativa', label: 'No deficiente en una prueba cualitativa' },
        { value: 'deficiente', label: 'Deficiente (menos de 30%)' },
        { value: 'sinprueba', label: 'Sin prueba disponible' }] },
      { name: 'peso', id: 'cr-peso', type: 'number', label: 'Peso (kg)', required: false },
      { name: 'embarazo', id: 'cr-embarazo', type: 'checkbox', label: 'Embarazo' },
      { name: 'lactancia', id: 'cr-lactancia', type: 'checkbox', label: 'Amamanta a un niño de menos de 1 mes' },
      { name: 'fase', id: 'cr-fase', type: 'select', label: 'Fase sanguínea tratada con', options: [
        { value: 'cloroquina', label: 'Cloroquina' },
        { value: 'act', label: 'Combinación con artemisinina' }], row: 'cr-a' },
      { name: 'region', id: 'cr-region', type: 'select', label: 'Región', options: [
        { value: 'otra', label: 'Fuera de Sudamérica' },
        { value: 'sudamerica', label: 'Sudamérica' }], row: 'cr-a' }
    ],
    compute: v => curaRadical(v),
    format: r => formatear(r, 'Dosis en mg de primaquina base. La dosis total alta es 7 mg/kg; su beneficio absoluto es menor en el subcontinente indio y las Américas. La dosis de la tafenoquina no está en el texto de la recomendación.'),
    fragment: r => r.titulo
  },
  {
    key: 'leishmaniasis', title: 'Leishmaniasis: elección del tratamiento', accent: C_TEAL,
    subtitle: 'Forma clínica, especie y paciente, según la guía de la OPS',
    incompleteMsg: 'Elige la forma clínica.',
    fields: [
      { name: 'tipo', id: 'lh-tipo', type: 'select', label: 'Forma', options: [
        { value: '', label: 'Elige' },
        { value: 'cutanea', label: 'Cutánea' },
        { value: 'mucosa', label: 'Mucosa o mucocutánea' },
        { value: 'visceral', label: 'Visceral' }] },
      { name: 'peso', id: 'lh-peso', type: 'number', label: 'Peso (kg)', required: false },
      { type: 'note', text: 'Solo en la cutánea:' },
      { name: 'forma', id: 'lh-forma', type: 'select', label: 'Presentación', options: [
        { value: 'localizada', label: 'Localizada' },
        { value: 'diseminada', label: 'Diseminada' },
        { value: 'difusa', label: 'Difusa' }], row: 'lh-a' },
      { name: 'especie', id: 'lh-especie', type: 'select', label: 'Especie', options: [
        { value: 'desconocida', label: 'Desconocida' },
        { value: 'braziliensis', label: 'L. braziliensis' },
        { value: 'amazonensis', label: 'L. amazonensis' },
        { value: 'panamensis', label: 'L. panamensis' },
        { value: 'guyanensis', label: 'L. guyanensis' },
        { value: 'mexicana', label: 'L. mexicana' },
        { value: 'peruviana', label: 'L. peruviana' }], row: 'lh-a' },
      { name: 'lesiones', id: 'lh-lesiones', type: 'checkbox', label: '1 a 3 lesiones' },
      { name: 'tamano', id: 'lh-tamano', type: 'checkbox', label: 'Ninguna de más de 900 mm² (3 cm de diámetro mayor)' },
      { name: 'sitio', id: 'lh-sitio', type: 'checkbox', label: 'Fuera de la cabeza y de las zonas periarticulares' },
      { name: 'seguimiento', id: 'lh-seguimiento', type: 'checkbox', label: 'Seguimiento posible' },
      { type: 'note', text: 'Paciente:' },
      { name: 'inmuno', id: 'lh-inmuno', type: 'checkbox', label: 'VIH u otra inmunodepresión' },
      { name: 'cd4bajo', id: 'lh-cd4bajo', type: 'checkbox', label: 'VIH con CD4 por debajo de 350/mm³ (visceral)' },
      { name: 'embarazo', id: 'lh-embarazo', type: 'checkbox', label: 'Embarazo' },
      { name: 'lactancia', id: 'lh-lactancia', type: 'checkbox', label: 'Lactancia' },
      { name: 'ecg', id: 'lh-ecg', type: 'checkbox', label: 'ECG alterado, QTc mayor de 450 ms o fármacos que alargan el QT' },
      { name: 'organo', id: 'lh-organo', type: 'checkbox', label: 'Enfermedad renal, hepática o cardiaca' },
      { name: 'edad50', id: 'lh-edad50', type: 'checkbox', label: 'Mayor de 50 años' },
      { name: 'fracaso', id: 'lh-fracaso', type: 'checkbox', label: 'Fracaso o hipersensibilidad a un tratamiento previo' }
    ],
    compute: v => leishmaniasis(v),
    format: r => formatear(r, 'Esquemas de la guía de la OPS de 2022 para las Américas, del adulto. Las dosis del antimonial van en mg de antimonio pentavalente (Sb). Decidir el tratamiento con el paciente, tras explicar riesgos y beneficios.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
