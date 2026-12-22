// topics/parasitosis-intestinales-tisulares/calculators.js - Neurocisticercosis (forma y tratamiento), triquinosis
// (esquema diagnóstico y tratamiento), Strongyloides (cribado, tratamiento e hiperinfección) y amibiasis (tratamiento
// y drenaje del absceso).
// Fuentes:
//   [6] White 2018, guía IDSA/ASTMH. neurocisticercosis: las recomendaciones por forma con su grado, albendazol
//       15 mg/kg/día (máximo 1200 mg) y praziquantel 50 mg/kg/día, corticoide antes del antiparasitario (dosis "has
//       not been defined": se dan las de los ensayos que cita, 0,1 mg/kg/día o 6 a 8 mg/día de dexametasona, y
//       0,2 mg/kg/día en la subaracnoidea), fondo de ojo, cribado de tuberculosis y Strongyloides, embarazo. Para la
//       subaracnoidea la guía dice que las dosis "are not well standardized, but may include dexamethasone 0.2 mg/kg/day
//       with albendazole 15 mg/kg/day", y así lo dice la pantalla.
//   [7] Mitic 2026. triquinosis: tabla 2 (esquema diagnóstico) y las dosis de la guía FAO/OMS/OIE de 2007 que cita,
//       sin cruzar con la primaria. La fuente no da alternativa para el embarazo ni para el menor de 2 años.
//   [5] Czeresnia 2022 y [6] (recomendación 6). Strongyloides: ivermectina 200 µg/kg/día, 2 días en la no complicada
//       y al menos 14 en la hiperinfección, rendimiento de las heces y la serología, loiasis.
//   [1] Haque 2003. amibiasis: tabla 2 (metronidazol, paromomicina, diloxanida), criterios de drenaje, datos que
//       separan el absceso amebiano del piógeno y cirugía de la colitis fulminante. No da tope para la dosis
//       pediátrica del metronidazol, y la pantalla lo dice cuando el cálculo pasa la dosis del adulto.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_TIERRA = '#4f6b3a';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const juntar = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const pesoOk = p => typeof p === 'number' && p > 0 && p < 300;
const num = x => {
  const r = Math.round(x * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1).replace('.', ',');
};
const mg = x => {
  const r = Math.round(x);
  return r < 10000 ? String(r) : String(r).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};

/* ---------- Neurocisticercosis ---------- */

const FORMAS_NCC = ['viable', 'sel', 'calcificada', 'ventLat', 'ventCuarto', 'subaracnoidea', 'espinal', 'ocular'];

function albendazolNcc(peso) {
  if (!pesoOk(peso)) return 'albendazol 15 mg/kg/día en 2 dosis con comida, máximo 1200 mg al día';
  const dia = Math.min(15 * peso, 1200);
  const tope = 15 * peso > 1200 ? ', el máximo' : '';
  return 'albendazol 15 mg/kg/día en 2 dosis con comida: ' + mg(dia) + ' mg al día con ' + num(peso) + ' kg (' + mg(dia / 2) + ' mg cada 12 horas' + tope + ')';
}

function corticoideNcc(peso, dosisAlta) {
  if (dosisAlta) {
    return pesoOk(peso)
      ? 'Corticoide en dosis altas, iniciado antes del antiparasitario (fuerte, moderada): por ejemplo dexametasona 0,2 mg/kg/día, ' + num(0.2 * peso) + ' mg al día con ' + num(peso) + ' kg.'
      : 'Corticoide en dosis altas, iniciado antes del antiparasitario (fuerte, moderada): por ejemplo dexametasona 0,2 mg/kg/día.';
  }
  return (pesoOk(peso)
    ? 'Corticoide iniciado antes del antiparasitario (fuerte, moderada). La guía no define la dosis; en los ensayos, dexametasona 0,1 mg/kg/día (' + num(0.1 * peso) + ' mg con ' + num(peso) + ' kg) o 6 a 8 mg al día'
    : 'Corticoide iniciado antes del antiparasitario (fuerte, moderada). La guía no define la dosis; en los ensayos, dexametasona 0,1 mg/kg/día o 6 a 8 mg al día')
    + ', y un ensayo sugiere que las dosis mayores son preferibles.';
}

export function neurocisticercosis(v) {
  const forma = v.forma;
  if (!FORMAS_NCC.includes(forma)) return null;
  const n = v.quistes;
  if (forma === 'viable' && !v.hic && !v.embarazo && !(Number.isInteger(n) && n > 0)) return null;
  const peso = v.peso;
  const detalle = [];
  let titulo, color;
  let antiparasitario = !['calcificada', 'ventLat', 'ventCuarto', 'ocular'].includes(forma);
  const prolongado = !!v.corticoideProlongado || forma === 'subaracnoidea';

  if (v.hic) {
    titulo = 'Hipertensión intracraneal: tratarla primero';
    color = C_ROJO;
    detalle.push('Con hidrocefalia no tratada o edema cerebral difuso no se da antiparasitario (fuerte, moderada): el edema difuso se trata con corticoide y la hidrocefalia con cirugía.');
    if (forma === 'ventLat') detalle.push('Quiste en los ventrículos laterales o el tercero: extirpación por neuroendoscopia (fuerte, moderada), sin antiparasitario antes.');
    else if (forma === 'ventCuarto') detalle.push('Quiste en el cuarto ventrículo: extirpación quirúrgica (fuerte, moderada).');
    else if (forma === 'subaracnoidea') detalle.push('Hidrocefalia por la forma subaracnoidea: derivación además del tratamiento médico (fuerte, baja).');
    detalle.push('Con la presión intracraneal ya controlada, el antiparasitario sigue la regla de cada forma.');
    antiparasitario = false;
  } else if (v.embarazo) {
    titulo = 'Embarazo: diferir el antiparasitario';
    color = C_AMBAR;
    detalle.push('Diferir el antihelmíntico hasta después del parto (débil, baja): rara vez hace falta de urgencia.');
    detalle.push('La hipertensión intracraneal se maneja igual que fuera del embarazo, y el corticoide se da si hace falta.');
    detalle.push('Fenobarbital y ácido valproico tienen tasas altas de teratogenia; el metotrexato es teratógeno y se evita.');
    antiparasitario = false;
  } else if (forma === 'viable') {
    color = C_AMBAR;
    if (n <= 2) {
      titulo = (n === 1 ? 'Un quiste viable' : 'Dos quistes viables') + ': albendazol solo';
      detalle.push('Antiparasitario en todo quiste viable sin hipertensión intracraneal (fuerte, moderada): ' + albendazolNcc(peso) + ', de 10 a 14 días (fuerte, alta frente a no tratar).');
    } else {
      titulo = n + ' quistes viables: albendazol con praziquantel';
      detalle.push('Más de 2 quistes: ' + albendazolNcc(peso) + ', con ' + (pesoOk(peso)
        ? 'praziquantel 50 mg/kg/día (' + mg(50 * peso) + ' mg al día con ' + num(peso) + ' kg)'
        : 'praziquantel 50 mg/kg/día') + ', de 10 a 14 días (fuerte, moderada).');
      detalle.push('Con tres o más quistes, la combinación los resolvió en 68 % frente a 5 % con el albendazol en dosis estándar.');
      detalle.push('La combinación no exige más vigilancia que el albendazol solo (fuerte, moderada).');
    }
    detalle.push(corticoideNcc(peso, false));
    if (v.convulsiones) detalle.push('Antiepiléptico (fuerte, baja). Retirarlo tras 24 meses sin crisis si hubo pocas y el quiste se resolvió (débil, moderada).');
    detalle.push('Resonancia cada 6 meses hasta que se resuelva el componente quístico (fuerte, baja); si un quiste persiste a los 6 meses, retratar (débil, baja).');
  } else if (forma === 'sel') {
    titulo = 'Lesión única realzante';
    color = C_VERDE;
    detalle.push(albendazolNcc(peso).replace(/^a/, 'A') + ', de 1 a 2 semanas (débil, moderada).');
    detalle.push(corticoideNcc(peso, false));
    detalle.push(v.convulsiones
      ? 'Antiepiléptico (fuerte, moderada). Retirarlo tras 6 meses sin crisis con la lesión resuelta, si no hay residuo quístico o calcificación, crisis intercurrentes ni más de dos crisis (débil, moderada).'
      : 'Si solo tuvo cefalea, no necesita antiepiléptico.');
    detalle.push('Resonancia cada 6 meses hasta que se resuelva (débil, baja). Tras retirar el antiepiléptico volvió a convulsionar 15,1 %.');
  } else if (forma === 'calcificada') {
    titulo = 'Solo calcificaciones: sin antiparasitario';
    color = C_VERDE;
    detalle.push('Tratamiento sintomático, sin antiparasitario (fuerte, moderada): no quedan parásitos viables.');
    detalle.push('Si hay convulsiones o hidrocefalia y la TC solo muestra calcificaciones, resonancia para buscar otras lesiones (débil, baja).');
    detalle.push('Edema perilesional: aparece en 30 a 50 % y regresa solo en 3 a 6 semanas; el corticoide no se usa de rutina (débil, baja).');
    detalle.push('Epilepsia refractaria: valorar la resección del foco (débil, baja).');
  } else if (forma === 'ventLat') {
    titulo = 'Ventrículos laterales o tercero: neuroendoscopia';
    color = C_AMBAR;
    detalle.push('Extirpación por neuroendoscopia (fuerte, moderada), sin antiparasitario antes; corticoide en el perioperatorio.');
    detalle.push('Si el quiste no se puede extirpar y se coloca una derivación, antiparasitario con corticoide para reducir la falla de la válvula (débil, baja); no tras una extirpación completa.');
  } else if (forma === 'ventCuarto') {
    titulo = 'Cuarto ventrículo: cirugía';
    color = C_AMBAR;
    detalle.push('Extirpación quirúrgica (fuerte, moderada); si el quiste está adherido, derivación (débil, baja).');
    detalle.push('Si no se pudo extirpar, antiparasitario con corticoide tras la derivación (débil, baja).');
  } else if (forma === 'subaracnoidea') {
    titulo = 'Subaracnoidea: tratamiento prolongado';
    color = C_ROJO;
    detalle.push('Antiparasitario (fuerte, baja) hasta la resolución en la resonancia (débil, baja), a menudo más de un año. Las dosis no están estandarizadas; pueden incluir ' + albendazolNcc(peso) + '.');
    detalle.push(corticoideNcc(peso, true));
    detalle.push('Metotrexato como ahorrador de corticoide (débil, baja), de 7,5 hasta 20 mg por semana.');
    detalle.push('Resonancia de columna: la forma subaracnoidea basal se asocia mucho a la afectación espinal asintomática.');
  } else if (forma === 'espinal') {
    titulo = 'Neurocisticercosis espinal';
    color = C_AMBAR;
    detalle.push('Manejo individual según los síntomas, la localización, la aracnoiditis y la experiencia quirúrgica.');
    detalle.push('Corticoide si hay disfunción medular (paraparesia, incontinencia) o junto al antiparasitario (fuerte, moderada). Las dosis no están estandarizadas; pueden incluir dexametasona 0,2 mg/kg/día con ' + albendazolNcc(peso) + '.');
  } else {
    titulo = 'Quiste intraocular: cirugía';
    color = C_AMBAR;
    detalle.push('Extirpación quirúrgica antes que antiparasitario (débil, baja). Los quistes de la órbita, los músculos extraoculares o la subconjuntiva suelen responder al tratamiento médico.');
  }

  if (antiparasitario) detalle.push('Antes del antiparasitario: fondo de ojo (fuerte, moderada), por un quiste intraocular no sospechado; la ecografía ocular es la alternativa.');
  if (prolongado && !v.embarazo) detalle.push('Corticoide prolongado: cribar tuberculosis latente (débil, baja) y Strongyloides, o dar ivermectina empírica (débil, baja).');
  return { titulo, color, detalle };
}

/* ---------- Triquinosis ---------- */

const MAYORES = [['fiebre', 'fiebre'], ['edema', 'edema palpebral o facial'], ['mialgia', 'mialgia']];
const ADICIONALES = [['diarrea', 'diarrea'], ['neuro', 'signos neurológicos'], ['cardio', 'signos cardiológicos'], ['conjuntivitis', 'conjuntivitis'], ['subungueal', 'hemorragias subungueales'], ['exantema', 'exantema']];
const LABORATORIO = [['eosinofilia', 'eosinofilia o IgE alta'], ['enzimas', 'enzimas musculares altas']];

export function triquinosis(v) {
  const a = MAYORES.filter(([k]) => v[k]).length;
  const b = ADICIONALES.filter(([k]) => v[k]).length;
  const c = LABORATORIO.filter(([k]) => v[k]).length;
  const d = !!v.serologia;
  if (a + b + c === 0 && !d) return null;
  const detalle = [];
  let titulo, color, caso = false;

  if ((a + b) >= 1 && c >= 1 && d) { titulo = 'Caso confirmado'; color = C_ROJO; caso = true; }
  else if (a === 3 && c === 2) { titulo = 'Caso muy probable'; color = C_ROJO; caso = true; }
  else if (a === 3 && c === 1) { titulo = 'Caso probable'; color = C_AMBAR; caso = true; }
  else if ((a >= 1 || b >= 2) && c >= 1) { titulo = 'Caso sospechoso'; color = C_AMBAR; caso = true; }
  else if (a + b + c === 1 && !d) { titulo = 'Muy improbable'; color = C_VERDE; }
  else { titulo = 'No clasificable todavía'; color = C_AMBAR; }

  detalle.push('Signos mayores: ' + a + ' de 3; adicionales: ' + b + '; laboratorio: ' + c + ' de 2; serología, seroconversión o biopsia: ' + (d ? 'positiva' : 'no') + '.');
  if (!caso && c === 0 && (a + b >= 2 || d)) detalle.push('El esquema exige al menos un dato de laboratorio: eosinófilos o IgE total, y CK, LDH, aminotransferasas o aldolasa.');
  if (!caso && c > 0) detalle.push('Para sospechar hace falta 1 signo mayor o 2 adicionales con el laboratorio alterado.');
  if (caso && !d) detalle.push('Serología (ELISA con antígeno ES L1, confirmada con Western blot): la seroconversión llega en la segunda o tercera semana, así que una prueba temprana negativa se repite.');
  if (caso) detalle.push('Buscar el antecedente: carne de cerdo de traspatio o sin inspección, jabalí o caza, compartida con otros.');

  if (caso || v.complicada) {
    if (v.complicada) {
      titulo += ', con complicaciones';
      color = C_ROJO;
      detalle.push('Miocarditis, neumonía o encefalitis: las complicaciones que ponen en riesgo la vida. Electrocardiograma ante dolor torácico o disnea.');
    }
    const dias = v.dias;
    if (typeof dias === 'number' && dias >= 0) {
      detalle.push(dias <= 6
        ? 'Han pasado ' + num(dias) + ' días desde la comida: dentro de los primeros 6, cuando el antihelmíntico rinde más.'
        : 'Han pasado ' + num(dias) + ' días desde la comida: pasados 6, las larvas ya enquistadas en el músculo responden poco al antihelmíntico.');
    }
    const edad = v.edad === 'nino' || v.edad === 'menor2' ? v.edad : 'adulto';
    if (v.embarazo || edad === 'menor2') {
      detalle.push('Albendazol y mebendazol no se consideran seguros en el embarazo ni en menores de 2 años; la fuente no da alternativa.');
    } else if (edad === 'nino') {
      detalle.push(pesoOk(v.peso)
        ? 'Con complicaciones sistémicas, en mayores de 2 años: albendazol 5 mg/kg cada 12 horas, ' + mg(5 * v.peso) + ' mg cada 12 horas con ' + num(v.peso) + ' kg, de 10 a 15 días.'
        : 'Con complicaciones sistémicas, en mayores de 2 años: albendazol 5 mg/kg cada 12 horas de 10 a 15 días.');
    } else {
      detalle.push('Con complicaciones sistémicas: albendazol 400 mg cada 12 horas de 8 a 14 días, o mebendazol 200 a 400 mg cada 8 horas 3 días y luego 400 a 500 mg cada 8 horas 10 días, con prednisona 30 a 60 mg al día de 10 a 15 días.');
    }
    detalle.push('Los síntomas iniciales, como la cefalea y la fiebre, se tratan con antipiréticos y antiinflamatorios.');
  }
  return { titulo, color, detalle };
}

/* ---------- Strongyloides ---------- */

const RIESGO_HIPER = [
  ['corticoides', 'corticoides (aun 6 días o 20 mg de prednisona al día)'],
  ['trasplante', 'trasplante'],
  ['htlv', 'HTLV-1'],
  ['otros', 'otra inmunosupresión o neoplasia hematológica']
];

function ivermectina(peso) {
  return pesoOk(peso)
    ? 'ivermectina 200 µg/kg, ' + num(0.2 * peso) + ' mg por dosis con ' + num(peso) + ' kg'
    : 'ivermectina 200 µg/kg por dosis';
}

export function strongyloides(v) {
  const ctx = v.contexto;
  if (!['cribado', 'cronica', 'hiper'].includes(ctx)) return null;
  const riesgos = RIESGO_HIPER.filter(([k]) => v[k]).map(([, t]) => t);
  const detalle = [];
  let titulo, color;

  if (ctx === 'cribado') {
    if (!v.exposicion) {
      titulo = 'Sin exposición: no hace falta cribar';
      color = C_VERDE;
      detalle.push('El cribado se dirige a quien vivió o estuvo en una zona endémica, aunque sea décadas antes: la autoinfección mantiene la infección toda la vida.');
      return { titulo, color, detalle };
    }
    titulo = 'Cribar antes de inmunodeprimir';
    color = C_AMBAR;
    detalle.push('Serología y varias muestras de heces: una muestra encuentra larvas en 21 %, siete se acercan a 100 %.');
    detalle.push(v.viajero
      ? 'Viajero reciente: la serología negativa no basta (valor predictivo negativo de 72 %), porque puede no haber seroconvertido.'
      : 'En el inmigrante, la serología negativa casi descarta la infección (valor predictivo negativo cercano a 100 %).');
    detalle.push('Si es positiva, o en alto riesgo como tratamiento empírico: ' + ivermectina(v.peso) + ', al día durante 2 días seguidos.');
    detalle.push('En la neurocisticercosis que necesitará corticoide prolongado se sugiere cribado o ivermectina empírica (débil, baja).');
  } else if (ctx === 'cronica') {
    titulo = 'Infección no complicada';
    color = C_VERDE;
    detalle.push(ivermectina(v.peso).replace(/^i/, 'I') + ', al día durante 2 días seguidos; en un ensayo, la dosis única fue tan eficaz como las múltiples. Algunos expertos repiten el curso a las 2 semanas.');
    detalle.push('La ivermectina elimina las larvas mejor que el albendazol.');
  } else {
    titulo = 'Hiperinfección: tratamiento urgente';
    color = C_ROJO;
    detalle.push(ivermectina(v.peso).replace(/^i/, 'I') + ', al día durante al menos 14 días, idealmente hasta que no haya larvas en las heces.');
    detalle.push('Reducir la inmunosupresión y aplicar precauciones de contacto.');
    detalle.push('Si no se puede dar por boca: la vía rectal ha funcionado; la subcutánea, solo en preparados veterinarios, queda como último recurso. Se ha añadido albendazol 400 mg cada 12 horas con éxito.');
    detalle.push('Buscar larvas en esputo, lavado broncoalveolar o heces, y hemocultivos: las bacteriemias por enterobacterias son recurrentes y la eosinofilia suele faltar.');
    detalle.push('Mortalidad de 85 a 100 % sin tratamiento.');
  }

  if (riesgos.length) detalle.push('Riesgo de hiperinfección: ' + juntar(riesgos) + '.');
  if (v.loa) {
    detalle.unshift(ctx === 'hiper'
      ? 'Posible loiasis (África occidental): la ivermectina se asocia a encefalopatía y la fuente propone el albendazol como alternativa, pero no aborda este conflicto en la hiperinfección.'
      : 'Posible loiasis (África occidental): evitar la ivermectina, que se asocia a encefalopatía; el albendazol es la alternativa. Lo que sigue sobre la ivermectina no aplica.');
    color = C_ROJO;
  }
  return { titulo, color, detalle };
}

/* ---------- Amibiasis ---------- */

const PIOGENO = [
  ['mujer', 'sexo femenino'],
  ['mayor50', '50 años o más'],
  ['sinviaje', 'sin viaje ni migración desde una zona endémica'],
  ['ictericia', 'ictericia'],
  ['biliar', 'enfermedad biliar'],
  ['diabetes', 'diabetes']
];

const CIRUGIA = [
  ['perforacion', 'perforación o abdomen agudo'],
  ['hemorragia', 'hemorragia digestiva'],
  ['megacolon', 'megacolon tóxico'],
  ['sinrespuesta', 'falta de respuesta al tratamiento']
];

function metronidazol(edad, peso) {
  if (edad !== 'nino') return 'Metronidazol 750 mg cada 8 horas de 7 a 10 días';
  if (!pesoOk(peso)) return 'Metronidazol 35 a 50 mg/kg/día en 3 dosis de 7 a 10 días';
  const max = 50 * peso;
  const txt = 'Metronidazol 35 a 50 mg/kg/día en 3 dosis: ' + mg(35 * peso) + ' a ' + mg(max) + ' mg al día con ' + num(peso) + ' kg, de 7 a 10 días';
  return max > 2250
    ? txt + ' (el extremo alto pasa la dosis del adulto, 750 mg cada 8 horas; la fuente no da un tope pediátrico)'
    : txt;
}

function paromomicina(peso) {
  return pesoOk(peso)
    ? 'paromomicina 25 a 35 mg/kg/día en 3 dosis durante 7 días (' + mg(25 * peso) + ' a ' + mg(35 * peso) + ' mg al día con ' + num(peso) + ' kg)'
    : 'paromomicina 25 a 35 mg/kg/día en 3 dosis durante 7 días';
}

export function amibiasis(v) {
  const forma = v.forma;
  if (!['portador', 'colitis', 'fulminante', 'absceso'].includes(forma)) return null;
  const edad = v.edad === 'nino' ? 'nino' : 'adulto';
  const peso = v.peso;
  const luminal = 'Después, un amebicida luminal, porque el parásito persiste en el intestino en 40 a 60 % tras el nitroimidazol: ' + paromomicina(peso) + '; o diloxanida ' + (edad === 'nino' ? '20 mg/kg/día en 3 dosis' : '500 mg cada 8 horas') + ' durante 10 días, de segunda línea.';
  const detalle = [];
  let titulo, color;

  if (forma === 'portador') {
    titulo = 'Colonización asintomática: solo el luminal';
    color = C_VERDE;
    detalle.push('Tratarla, porque puede progresar a enfermedad invasiva: ' + paromomicina(peso) + '; o diloxanida ' + (edad === 'nino' ? '20 mg/kg/día en 3 dosis' : '500 mg cada 8 horas') + ' durante 10 días, de segunda línea.');
    detalle.push('Confirmar que es E. histolytica con antígeno o PCR: E. dispar y E. moshkovskii son idénticas al microscopio y no causan enfermedad.');
  } else if (forma === 'colitis') {
    titulo = 'Colitis amebiana';
    color = C_AMBAR;
    detalle.push(metronidazol(edad, peso) + '. Responde alrededor de 90 % de las disenterías leves o moderadas.');
    detalle.push(luminal);
    detalle.push('No dar el metronidazol y la paromomicina a la vez: la diarrea de la paromomicina impide juzgar la respuesta.');
  } else if (forma === 'fulminante') {
    const motivos = CIRUGIA.filter(([k]) => v[k]).map(([, t]) => t);
    titulo = motivos.length ? 'Colitis fulminante: indicación quirúrgica' : 'Colitis fulminante';
    color = C_ROJO;
    detalle.push(metronidazol(edad, peso) + ', más antibióticos de amplio espectro contra las bacterias intestinales que pueden pasar al peritoneo.');
    detalle.push(motivos.length
      ? 'Cirugía por ' + juntar(motivos) + '.'
      : 'Cirugía si hay perforación, abdomen agudo, hemorragia digestiva, megacolon tóxico o falta de respuesta.');
    if (v.megacolon) detalle.push('El megacolon tóxico suele no responder a los antiamebianos solos: importa reconocerlo pronto y operar.');
    if (v.corticoides) detalle.push('Los corticoides se asocian al megacolon tóxico y agravan la amibiasis.');
    detalle.push('La colitis necrosante tiene una mortalidad de más de 40 %.');
    detalle.push(luminal);
  } else {
    const drenar = [];
    if (v.sinrespuesta) drenar.push('sin respuesta clínica en 5 a 7 días');
    if (typeof v.diametro === 'number' && v.diametro > 5) drenar.push('cavidad de ' + num(v.diametro) + ' cm (más de 5)');
    if (v.izquierdo) drenar.push('lesión en el lóbulo izquierdo');
    titulo = drenar.length ? 'Absceso hepático: drenar' : 'Absceso hepático: tratamiento médico';
    color = drenar.length ? C_ROJO : C_AMBAR;
    detalle.push(metronidazol(edad, peso) + '.');
    detalle.push(luminal);
    detalle.push(drenar.length
      ? 'Aspiración o drenaje percutáneo guiado por imagen: ' + juntar(drenar) + '.'
      : 'Drenar si no responde en 5 a 7 días, si la cavidad mide más de 5 cm o si está en el lóbulo izquierdo.');
    if (v.sinrespuesta) detalle.push('Si la respuesta tarda, añadir antibióticos, drenar o ambas cosas, por una posible coinfección bacteriana.');
    const pio = PIOGENO.filter(([k]) => v[k]).map(([, t]) => t);
    if (pio.length) detalle.push('Orientan al absceso piógeno: ' + juntar(pio) + '. Considerar aspirarlo para descartarlo.');
    detalle.push('Vigilar la rotura al peritoneo, la pleura o el pericardio.');
  }
  return { titulo, color, detalle };
}

/* ---------- Descriptores ---------- */

const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);

export const calculators = [
  {
    key: 'neurocisticercosis', title: 'Neurocisticercosis: forma y tratamiento', accent: C_TIERRA,
    subtitle: 'Antiparasitario, corticoide y cirugía según la guía IDSA/ASTMH',
    incompleteMsg: 'Elige la forma; en la parenquimatosa viable, indica cuántos quistes viables hay.',
    fields: [
      { name: 'forma', id: 'ncc-forma', type: 'select', label: 'Forma', options: [
        { value: '', label: 'Elige' },
        { value: 'viable', label: 'Parenquimatosa con quistes viables' },
        { value: 'sel', label: 'Lesión única realzante' },
        { value: 'calcificada', label: 'Solo calcificaciones' },
        { value: 'ventLat', label: 'Ventrículos laterales o tercero' },
        { value: 'ventCuarto', label: 'Cuarto ventrículo' },
        { value: 'subaracnoidea', label: 'Subaracnoidea' },
        { value: 'espinal', label: 'Espinal' },
        { value: 'ocular', label: 'Intraocular' }] },
      { name: 'quistes', id: 'ncc-quistes', type: 'number', label: 'Quistes viables (parenquimatosa)', required: false, row: 'ncc-a' },
      { name: 'peso', id: 'ncc-peso', type: 'number', label: 'Peso (kg)', required: false, row: 'ncc-a' },
      { name: 'hic', id: 'ncc-hic', type: 'checkbox', label: 'Hidrocefalia no tratada o edema cerebral difuso' },
      { name: 'convulsiones', id: 'ncc-convulsiones', type: 'checkbox', label: 'Ha tenido convulsiones' },
      { name: 'embarazo', id: 'ncc-embarazo', type: 'checkbox', label: 'Embarazo' },
      { name: 'corticoideProlongado', id: 'ncc-corticoideprolongado', type: 'checkbox', label: 'Necesitará corticoide prolongado' }
    ],
    compute: v => neurocisticercosis(v),
    format: r => formatear(r, 'Guía IDSA/ASTMH de White (2018), con sus grados (fuerza, calidad de la evidencia). Niños: igual que el adulto, con la dosis por peso (fuerte, moderada).'),
    fragment: r => r.titulo
  },
  {
    key: 'triquinosis', title: 'Triquinosis: esquema diagnóstico', accent: C_TIERRA,
    subtitle: 'De muy improbable a confirmado, y tratamiento',
    incompleteMsg: 'Marca los signos y los datos que tenga el paciente.',
    fields: [
      { type: 'note', text: 'Signos mayores:' },
      { name: 'fiebre', id: 'tri-fiebre', type: 'checkbox', label: 'Fiebre' },
      { name: 'edema', id: 'tri-edema', type: 'checkbox', label: 'Edema palpebral o facial' },
      { name: 'mialgia', id: 'tri-mialgia', type: 'checkbox', label: 'Mialgia' },
      { type: 'note', text: 'Signos adicionales:' },
      { name: 'diarrea', id: 'tri-diarrea', type: 'checkbox', label: 'Diarrea' },
      { name: 'neuro', id: 'tri-neuro', type: 'checkbox', label: 'Signos neurológicos' },
      { name: 'cardio', id: 'tri-cardio', type: 'checkbox', label: 'Signos cardiológicos' },
      { name: 'conjuntivitis', id: 'tri-conjuntivitis', type: 'checkbox', label: 'Conjuntivitis' },
      { name: 'subungueal', id: 'tri-subungueal', type: 'checkbox', label: 'Hemorragias subungueales' },
      { name: 'exantema', id: 'tri-exantema', type: 'checkbox', label: 'Exantema' },
      { type: 'note', text: 'Laboratorio:' },
      { name: 'eosinofilia', id: 'tri-eosinofilia', type: 'checkbox', label: 'Eosinófilos de más de 1000/µL o IgE total alta' },
      { name: 'enzimas', id: 'tri-enzimas', type: 'checkbox', label: 'CK, LDH, aminotransferasas o aldolasa altas' },
      { name: 'serologia', id: 'tri-serologia', type: 'checkbox', label: 'Serología positiva, seroconversión o biopsia muscular positiva' },
      { type: 'note', text: 'Paciente:' },
      { name: 'complicada', id: 'tri-complicada', type: 'checkbox', label: 'Miocarditis, neumonía o encefalitis' },
      { name: 'edad', id: 'tri-edad', type: 'select', label: 'Edad', options: [
        { value: 'adulto', label: 'Adulto' },
        { value: 'nino', label: 'Niño de 2 años o más' },
        { value: 'menor2', label: 'Menor de 2 años' }], row: 'tri-a' },
      { name: 'peso', id: 'tri-peso', type: 'number', label: 'Peso (kg)', required: false, row: 'tri-a' },
      { name: 'dias', id: 'tri-dias', type: 'number', label: 'Días desde la comida sospechosa', required: false },
      { name: 'embarazo', id: 'tri-embarazo', type: 'checkbox', label: 'Embarazo' }
    ],
    compute: v => triquinosis(v),
    format: r => formatear(r, 'Esquema diagnóstico de la tabla 2 de Mitic (2026). Las dosis las toma de la guía FAO/OMS/OIE de 2007, que no se pudo cotejar: usar el formulario local.'),
    fragment: r => r.titulo
  },
  {
    key: 'strongyloides', title: 'Strongyloides: cribado e hiperinfección', accent: C_TIERRA,
    subtitle: 'Antes de inmunodeprimir, infección crónica e hiperinfección',
    incompleteMsg: 'Elige la situación.',
    fields: [
      { name: 'contexto', id: 'str-contexto', type: 'select', label: 'Situación', options: [
        { value: '', label: 'Elige' },
        { value: 'cribado', label: 'Cribado antes de inmunodeprimir' },
        { value: 'cronica', label: 'Infección confirmada, no complicada' },
        { value: 'hiper', label: 'Sospecha de hiperinfección' }], row: 'str-a' },
      { name: 'peso', id: 'str-peso', type: 'number', label: 'Peso (kg)', required: false, row: 'str-a' },
      { name: 'exposicion', id: 'str-exposicion', type: 'checkbox', label: 'Vivió o estuvo en una zona endémica, aunque sea hace décadas' },
      { name: 'viajero', id: 'str-viajero', type: 'checkbox', label: 'Es un viajero reciente, no un inmigrante' },
      { type: 'note', text: 'Inmunosupresión actual o prevista:' },
      { name: 'corticoides', id: 'str-corticoides', type: 'checkbox', label: 'Corticoides' },
      { name: 'trasplante', id: 'str-trasplante', type: 'checkbox', label: 'Trasplante de órgano sólido o de progenitores' },
      { name: 'htlv', id: 'str-htlv', type: 'checkbox', label: 'HTLV-1' },
      { name: 'otros', id: 'str-otros', type: 'checkbox', label: 'Rituximab, quimioterapia, hipogammaglobulinemia o neoplasia hematológica' },
      { name: 'loa', id: 'str-loa', type: 'checkbox', label: 'Posible loiasis (estancia en África occidental)' }
    ],
    compute: v => strongyloides(v),
    format: r => formatear(r, 'Revisión de Czeresnia y Weiss (2022) y recomendación 6 de la guía IDSA/ASTMH de neurocisticercosis (2018). La ivermectina se dosifica a 200 µg/kg; el número de comprimidos depende de la presentación local.'),
    fragment: r => r.titulo
  },
  {
    key: 'amibiasis', title: 'Amibiasis: tratamiento y drenaje', accent: C_TIERRA,
    subtitle: 'Nitroimidazol, amebicida luminal y cuándo drenar el absceso',
    incompleteMsg: 'Elige la forma.',
    fields: [
      { name: 'forma', id: 'ami-forma', type: 'select', label: 'Forma', options: [
        { value: '', label: 'Elige' },
        { value: 'portador', label: 'Colonización asintomática' },
        { value: 'colitis', label: 'Colitis' },
        { value: 'fulminante', label: 'Colitis fulminante' },
        { value: 'absceso', label: 'Absceso hepático' }], row: 'ami-a' },
      { name: 'edad', id: 'ami-edad', type: 'select', label: 'Edad', options: [
        { value: 'adulto', label: 'Adulto' },
        { value: 'nino', label: 'Niño' }], row: 'ami-a' },
      { name: 'peso', id: 'ami-peso', type: 'number', label: 'Peso (kg)', required: false, row: 'ami-b' },
      { name: 'diametro', id: 'ami-diametro', type: 'number', label: 'Diámetro del absceso (cm)', required: false, row: 'ami-b' },
      { name: 'izquierdo', id: 'ami-izquierdo', type: 'checkbox', label: 'Absceso en el lóbulo izquierdo' },
      { name: 'sinrespuesta', id: 'ami-sinrespuesta', type: 'checkbox', label: 'Sin respuesta clínica tras 5 a 7 días de tratamiento' },
      { type: 'note', text: 'Colitis fulminante:' },
      { name: 'perforacion', id: 'ami-perforacion', type: 'checkbox', label: 'Perforación o abdomen agudo' },
      { name: 'hemorragia', id: 'ami-hemorragia', type: 'checkbox', label: 'Hemorragia digestiva' },
      { name: 'megacolon', id: 'ami-megacolon', type: 'checkbox', label: 'Megacolon tóxico' },
      { name: 'corticoides', id: 'ami-corticoides', type: 'checkbox', label: 'Recibe corticoides' },
      { type: 'note', text: 'Absceso: datos que orientan al piógeno:' },
      { name: 'mujer', id: 'ami-mujer', type: 'checkbox', label: 'Mujer' },
      { name: 'mayor50', id: 'ami-mayor50', type: 'checkbox', label: '50 años o más' },
      { name: 'sinviaje', id: 'ami-sinviaje', type: 'checkbox', label: 'Sin viaje ni migración desde una zona endémica' },
      { name: 'ictericia', id: 'ami-ictericia', type: 'checkbox', label: 'Ictericia' },
      { name: 'biliar', id: 'ami-biliar', type: 'checkbox', label: 'Enfermedad biliar' },
      { name: 'diabetes', id: 'ami-diabetes', type: 'checkbox', label: 'Diabetes' }
    ],
    compute: v => amibiasis(v),
    format: r => formatear(r, 'Tabla 2 y texto de la revisión de Haque (2003). El tinidazol y otros nitroimidazoles son alternativas, pero la dosis de esa tabla no se pudo verificar y no se da.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
