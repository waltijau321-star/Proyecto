// topics/diarreas-invasivas/calculators.js - antibiótico empírico, tratamiento por germen, líquidos y vigilancia con toxina Shiga.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Shane 2017, recomendaciones 26 a 35, 38 a 48 y tablas 6 y 7. [2] Panel de infecciones oportunistas 2024. [3] Riddle 2017, tabla de dosis.
//   No son puntajes validados: ordenan las condiciones que las guías escriben en prosa.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#2e5c7a';

const lista = xs => xs.map(x => '&bull; ' + x.charAt(0).toUpperCase() + x.slice(1)).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const dec = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');

const AZI = 'Azitromicina 500 mg al día por 3 días, o 1 g en dosis única.';
const CEF = 'Ceftriaxona 1 a 2 g intravenosa cada 24 horas.';

/* ---------- ¿Antibiótico empírico? ---------- */

export function diarreaAntibiotico(v) {
  if (!v.tipo) return null;
  const antes = 'Heces antes de la primera dosis, con toxina Shiga.';
  if (v.sepsis) return R('sepsis', 'Sí: antibiótico intravenoso ya', C_ROJO, ['Hemocultivos y heces, sin retrasar la dosis.', CEF,
    'Si está crítico y se sospecha Shigella o Campylobacter en sangre: carbapenémico.',
    ...(v.shiga ? ['Hay sospecha de toxina Shiga: revisar el plan en cuanto llegue el resultado y suspender si se confirma y no hay otra infección.'] : [])]);
  if (v.shiga) return R('shiga', 'No: sospecha de toxina Shiga', C_ROJO, ['El antibiótico puede aumentar la toxina.', 'Tampoco loperamida.', 'Hidratar y repetir plaquetas, hemoglobina y creatinina.']);
  if (v.vih) return R('vih', 'Sí: VIH con menos de 200 CD4', C_ROJO, ['Si tiene 6 o más evacuaciones al día, sangre, fiebre o escalofríos: hospital.', 'Heces y hemocultivos.', CEF, 'Si el cuadro es leve, decidir con infectología.']);
  if (v.viaje && v.fiebre) return R('viaje', 'Sí: viaje internacional con 38,5 °C o más', C_NARANJA, [antes, AZI, 'Hemocultivos: puede ser fiebre entérica.']);
  if (v.inmuno && v.tipo === 'sangre') return R('inmuno', 'Valorar: inmunodepresión con diarrea con sangre', C_NARANJA, ['Se trata si la enfermedad es grave.', 'Heces y hemocultivos.', 'Elegir con el antibiograma local; comentar con infectología.']);
  if (v.tipo === 'larga') return R('larga', 'No: 14 días o más', C_VERDE, ['Buscar parásitos, C. difficile y causas no infecciosas.', 'El antibiótico a ciegas no se recomienda.']);
  if (v.tipo === 'sangre' && v.febril && v.dolor) return R('disenteria', 'Sí: disentería febril, sugiere Shigella', C_NARANJA, [antes, AZI, 'Ciprofloxacino solo si la sensibilidad local lo permite.']);
  if (v.tipo === 'sangre') return R('esperar', 'Todavía no: esperar el resultado', C_AMBAR, [antes, 'Hidratar y volver a valorar en 24 a 48 horas.', 'Con fiebre documentada y dolor abdominal, cambia la respuesta.']);
  return R('no', 'No: diarrea acuosa aguda', C_VERDE, ['Suero oral y dieta habitual.', 'Loperamida solo si no hay fiebre.', 'Si es un viaje y la diarrea incapacita, una dosis única es una opción.', 'Volver si hay sangre, fiebre, vómito persistente o poca orina.']);
}

/* ---------- Tratamiento por germen ---------- */

const NOMBRES = { shigella: 'Shigella', shigellaR: 'Shigella extensamente resistente', campy: 'Campylobacter', salmo: 'Salmonella no tifoidea', shiga: 'E. coli productora de toxina Shiga', yersinia: 'Yersinia enterocolitica', colera: 'Vibrio cholerae', vibrio: 'Otro Vibrio', cdiff: 'Clostridioides difficile' };

export function diarreaGermen(v) {
  const g = v.germen;
  if (!NOMBRES[g]) return null;
  const invasiva = !!v.sangre;
  const riesgo = !!(v.inmuno || v.vascular || v.vih);
  const cd4 = v.vih && num(v.cd4) ? v.cd4 : null;
  const bajo = cd4 !== null && cd4 < 200;
  const pideCd4 = v.vih && cd4 === null ? ['Escribe los CD4: cambian la duración.'] : [];
  const n = NOMBRES[g];
  if (g === 'shiga') return R('evitar', n + ': evitar el antibiótico', C_ROJO, ['Vale para O157, toxina 2 o toxina sin identificar.', 'Sin loperamida.', 'Hidratar y vigilar plaquetas, hemoglobina y creatinina.']);
  if (g === 'shigella') {
    if (invasiva) return R('shigSangre', n + ' en sangre: 14 días o más', C_ROJO, [CEF, 'Ciprofloxacino solo con concentración inhibitoria menor de 0,12 µg/mL.', 'No usar azitromicina ni trimetoprima-sulfametoxazol.', 'Si está grave y no hay sensibilidades: carbapenémico.']);
    return R('shig', n + ': según el antibiograma', C_NARANJA, [`Azitromicina 500 mg al día: ${v.vih ? '5 días' : '3 días'}.`, `Ciprofloxacino 500 mg cada 12 horas: ${v.vih ? 'de 5 a 10 días' : '3 días'}, solo si la concentración inhibitoria es menor de 0,12 µg/mL.`, 'Ceftriaxona si no hay opción oral o el caso es grave.', 'Leve y mejorando al llegar el resultado: puede quedarse sin antibiótico.', 'Sin loperamida.']);
  }
  if (g === 'shigellaR') return R('xdr', n + ': con infectología', C_ROJO, ['No hay un tratamiento establecido.', invasiva || riesgo ? 'Caso grave o de riesgo: carbapenémico intravenoso y pedir fosfomicina en el antibiograma.' : 'Si ya mejora, el soporte puede bastar.', 'Notificar y prevenir contagios.']);
  if (g === 'campy') {
    if (invasiva) return R('campySangre', n + ' en sangre: 14 días o más', C_ROJO, ['Fluoroquinolona si es sensible; en el VIH, más un aminoglucósido.', 'No usar azitromicina.', 'Cefalosporinas de tercera generación: no fiables. Grave: carbapenémico.', 'Buscar foco vascular u óseo.']);
    return R('campy', n + ': casi siempre líquidos', C_AMBAR, ['Tratar si hay disentería, fiebre alta, dolor intenso o inmunodepresión.', `Azitromicina 500 mg al día: ${v.vih ? '5 días' : '3 días'}.`, 'Ciprofloxacino solo con sensibilidad demostrada.']);
  }
  if (g === 'salmo') {
    if (v.vih) return R('salmoVih', n + ' con VIH: siempre se trata', C_ROJO, [CEF.slice(0, -1) + ' hasta tener sensibilidades.', ...pideCd4,
      ...(cd4 === null ? [] : [bajo ? 'CD4 menores de 200: de 2 a 6 semanas.' : invasiva ? 'CD4 de 200 o más, con bacteriemia: 14 días; más si persiste o hay foco.' : 'CD4 de 200 o más, sin bacteriemia: de 7 a 14 días.']), 'Hemocultivos si hay fiebre.']);
    if (invasiva) return R('salmoSangre', n + ' en sangre: tratar y buscar foco', C_ROJO, [CEF.slice(0, -1) + ' hasta tener sensibilidades.', 'Repetir hemocultivos y ofrecer prueba de VIH.', 'Tomografía si hay ateroesclerosis, prótesis, dolor o fiebre que persiste.', 'Duración según el foco, con infectología.']);
    if (riesgo) return R('salmoRiesgo', n + ' con riesgo: valorar tratamiento', C_NARANJA, ['Hemocultivos.', 'Ceftriaxona, o ciprofloxacino, trimetoprima-sulfametoxazol o amoxicilina si es sensible.', 'En México, no confiar en ciprofloxacino sin antibiograma.']);
    return R('salmoNo', n + ': no dar antibiótico', C_VERDE, ['Persona sana y sin sepsis: líquidos.', 'Volver si la fiebre persiste.']);
  }
  if (g === 'yersinia') return invasiva || riesgo
    ? R('yersSi', n + ': tratar', C_NARANJA, ['Trimetoprima-sulfametoxazol.', 'Alternativas: cefotaxima o ciprofloxacino.', 'Fiebre que persiste en una persona mayor: buscar aneurisma micótico.'])
    : R('yersNo', n + ': líquidos', C_VERDE, ['En la persona sana suele curar sola.', 'Si es grave: trimetoprima-sulfametoxazol.']);
  if (g === 'colera') return R('colera', n + ': líquidos y doxiciclina', C_ROJO, ['Reponer pérdidas es lo que salva la vida.', 'Alternativas: ciprofloxacino, azitromicina o ceftriaxona.', 'Notificación obligatoria.']);
  if (g === 'vibrio') return invasiva || riesgo
    ? R('vibSi', n + ' invasivo o con riesgo', C_ROJO, ['Enfermedad invasiva: ceftriaxona más doxiciclina, sin esperar.', 'Lesión de piel que avanza: cirugía urgente.', 'Solo intestinal, pero con riesgo: vigilar de cerca.'])
    : R('vibNo', n + ' solo intestinal: líquidos', C_VERDE, ['En general no necesita antibiótico.', 'Con hepatopatía, vigilar de cerca.']);
  return R('cdiff', n + ': vía oral, 10 días', C_NARANJA, ['Fidaxomicina 200 mg cada 12 horas, o vancomicina oral 125 mg cada 6 horas.', 'Suspender el antibiótico causante si se puede.', 'Metronidazol solo si no hay otra opción y no es grave.']);
}

/* ---------- Plan de líquidos ---------- */

export function diarreaLiquidos(v) {
  if (v.choque || v.mental) return R('iv', 'Grave: cristaloide intravenoso ya', C_ROJO, [
    num(v.peso) && v.peso >= 30 ? `Bolos de hasta 20 mL/kg: ${Math.round(v.peso * 20)} mL. Revalorar después de cada uno.` : 'Bolos de hasta 20 mL/kg. Revalorar después de cada uno.',
    'Ringer lactato o solución salina isotónica.', 'Meta: pulso, perfusión y estado mental normales.', 'Con enfermedad cardiaca o renal: bolos menores y vigilancia estrecha.', 'Si no responde, pensar en sepsis.', 'Al despertar y tolerar, pasar a suero oral.']);
  if (v.ileo || v.vomito) return R('ivMod', 'La vía oral no sirve: líquidos intravenosos', C_NARANJA, ['Cristaloide isotónico hasta que tolere.', 'Con vómito y sin íleo, la sonda nasogástrica con suero oral es una opción.', 'Pedir electrolitos y creatinina.']);
  if (v.grado === 'leve') return R('oral', 'Suero oral: 2 a 4 L', C_AZUL, ['Para el adulto con deshidratación leve a moderada.', 'Tomarlo en sorbos frecuentes.', 'Después, reponer las pérdidas: hasta unos 2 L al día.', 'No sustituirlo por jugos ni refrescos.', 'Comer normal al terminar.']);
  if (v.grado === 'no') return R('mantener', 'Sin deshidratación: beber y comer normal', C_VERDE, ['Suero oral para reponer cada evacuación, hasta unos 2 L al día.', 'Vigilar la orina.']);
  return null;
}

/* ---------- Vigilancia con toxina Shiga ---------- */

export function toxinaShigaVigilancia(v) {
  const hayPlaq = num(v.plaqHoy), hayPrev = num(v.plaqPrev) && v.plaqPrev > 0;
  if (!hayPlaq && !v.hb && !v.creat && !v.frotis && !v.oliguria) return null;
  // Corte práctico propio, no de la guía: una variación menor de 10 % se toma como ruido del laboratorio.
  const baja = hayPlaq && hayPrev && v.plaqHoy <= v.plaqPrev * 0.9;
  const datos = [];
  if (hayPlaq && hayPrev) {
    const c = (v.plaqHoy - v.plaqPrev) / v.plaqPrev * 100;
    datos.push(`Plaquetas: ${v.plaqPrev} a ${v.plaqHoy} mil/µL (${c > 0 ? '+' : c < 0 ? '-' : ''}${dec(Math.abs(c), 0)} %).`);
  } else if (hayPlaq) datos.push(`Plaquetas: ${v.plaqHoy} mil/µL. Falta el valor previo para ver la tendencia.`);
  const pocas = hayPlaq && v.plaqHoy < 150;
  const hemolisis = !!(v.frotis || v.hb);
  const rinon = !!(v.creat || v.oliguria);
  if ((pocas || baja) && hemolisis && rinon) return R('shu', 'Probable síndrome hemolítico urémico', C_ROJO, [...datos, 'Plaquetas, hemólisis y riñón afectados a la vez.', 'Hospital, nefrología y frotis si falta.', 'Medir ADAMTS13 si la causa no está clara.', 'Sin antibiótico para la diarrea ni loperamida.']);
  if (pocas || baja || hemolisis || rinon) return R('alarma', 'Señal de alarma: vigilar en el hospital', C_NARANJA, [...datos, 'Repetir biometría, electrolitos y creatinina en 24 horas o antes.', 'Pedir frotis para buscar esquistocitos.', 'Mantener buena hidratación y medir la orina.']);
  return R('estable', 'Sin datos de alarma hoy', C_VERDE, [...datos, 'Repetir el laboratorio: un valor normal no descarta.', 'Se puede dejar de vigilar cuando las plaquetas son estables y los síntomas ceden.']);
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

export const calculators = [
  {
    key: 'diarreaAntibiotico', title: '¿Antibiótico empírico en la diarrea?', accent: C_NARANJA,
    subtitle: 'Antes de tener el resultado de las heces',
    incompleteMsg: 'Elige el tipo de diarrea.',
    fields: [
      sel('tipo', 'dab-tip', 'Tipo de diarrea', [{ value: 'acuosa', label: 'Acuosa, menos de 14 días' }, { value: 'sangre', label: 'Con sangre o moco' }, { value: 'larga', label: 'Dura 14 días o más' }]),
      chk('febril', 'dab-feb', 'Fiebre medida en la consulta'),
      chk('dolor', 'dab-dol', 'Dolor abdominal o pujo'),
      chk('viaje', 'dab-via', 'Viaje internacional reciente'),
      chk('fiebre', 'dab-385', 'Temperatura de 38,5 °C o más'),
      { type: 'note', text: 'Lo que cambia la conducta' },
      chk('sepsis', 'dab-sep', 'Datos de sepsis'),
      chk('shiga', 'dab-shi', 'Sospecha de toxina Shiga: mucha sangre y poca fiebre, brote, o prueba positiva'),
      chk('vih', 'dab-vih', 'VIH con menos de 200 CD4'),
      chk('inmuno', 'dab-inm', 'Otra inmunodepresión')
    ],
    compute: v => diarreaAntibiotico(v),
    format: r => formatear(r, 'IDSA 2017, ISTM 2017 y guía de infecciones oportunistas 2024. En adultos.'),
    fragment: r => r.titulo
  },
  {
    key: 'diarreaGermen', title: 'Diarrea bacteriana: tratamiento por germen', accent: C_ROJO,
    subtitle: 'Con el resultado en la mano',
    incompleteMsg: 'Elige el germen.',
    fields: [
      sel('germen', 'dge-ger', 'Germen', Object.entries(NOMBRES).map(([value, label]) => ({ value, label }))),
      chk('sangre', 'dge-san', 'También en sangre u otro sitio estéril'),
      chk('vih', 'dge-vih', 'Vive con VIH'),
      n('cd4', 'dge-cd4', 'CD4, si vive con VIH (células/µL)', 'ej. 180'),
      chk('inmuno', 'dge-inm', 'Otra inmunodepresión, cirrosis o sobrecarga de hierro'),
      chk('vascular', 'dge-vas', 'Más de 50 años con ateroesclerosis, valvulopatía, prótesis o enfermedad articular importante')
    ],
    compute: v => diarreaGermen(v),
    format: r => formatear(r, 'IDSA 2017 y guía de infecciones oportunistas 2024. Muchas dosis vienen de la guía de VIH. Función renal normal; ajustar al antibiograma.'),
    fragment: r => r.titulo
  },
  {
    key: 'diarreaLiquidos', title: 'Diarrea: plan de líquidos', accent: C_AZUL,
    subtitle: 'Vía y cantidad en el adulto',
    incompleteMsg: 'Elige el grado o marca un dato de gravedad.',
    fields: [
      sel('grado', 'dli-gra', 'Deshidratación', [{ value: 'no', label: 'No hay' }, { value: 'leve', label: 'Leve a moderada' }]),
      { type: 'note', text: 'Datos de gravedad' },
      chk('choque', 'dli-cho', 'Hipotensión, pulso débil o mala perfusión'),
      chk('mental', 'dli-men', 'Estado mental alterado'),
      chk('ileo', 'dli-ile', 'Íleo'),
      chk('vomito', 'dli-vom', 'No tolera la vía oral'),
      n('peso', 'dli-pes', 'Peso (kg), opcional', 'ej. 70')
    ],
    compute: v => diarreaLiquidos(v),
    format: r => formatear(r, 'IDSA 2017, tabla de rehidratación. Para adultos de 30 kg o más.'),
    fragment: r => r.titulo
  },
  {
    key: 'toxinaShigaVigilancia', title: 'Toxina Shiga: vigilancia', accent: C_ROJO,
    subtitle: '¿Empieza un síndrome hemolítico urémico?',
    incompleteMsg: 'Escribe las plaquetas de hoy o marca un dato.',
    fields: [
      n('plaqPrev', 'dsv-ppr', 'Plaquetas previas (mil/µL)', 'ej. 240', 'p'),
      n('plaqHoy', 'dsv-pho', 'Plaquetas de hoy (mil/µL)', 'ej. 130', 'p'),
      chk('hb', 'dsv-hb', 'La hemoglobina baja sin sangrado que lo explique'),
      chk('frotis', 'dsv-fro', 'Esquistocitos en el frotis'),
      chk('creat', 'dsv-cre', 'La creatinina sube'),
      chk('oliguria', 'dsv-oli', 'Orina poco')
    ],
    compute: v => toxinaShigaVigilancia(v),
    format: r => formatear(r, 'Basada en la vigilancia que pide IDSA 2017. No es una escala validada. Avisa si las plaquetas están por debajo de 150 mil/µL o caen 10 % o más: es un corte práctico, no de la guía.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
