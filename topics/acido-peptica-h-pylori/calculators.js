// topics/acido-peptica-h-pylori/calculators.js - dispepsia, esquema y curación de H. pylori, gastroprotección, metaplasia y profilaxis de estrés.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] ACG 2024, H. pylori. [2] JSGE 2026. [3] Brasil 2026 y [12] su errata (anti-H2, 72 horas). [4] BSG 2022.
//   [6] ACG 2025, lesiones premalignas (recomendaciones 9 a 14). [8] Profilaxis de úlcera por estrés 2026. [9] JSGE 2020.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle) => ({ clave, titulo, color, detalle: detalle.filter(Boolean) });

/* ---------- Dispepsia ---------- */

export function dispepsiaInicio(v) {
  if (v.alarma) return R('endoscopia', 'Endoscopia pronto', C_ROJO, ['Hay un dato de alarma: no basta con un IBP ni con una prueba de H. pylori.', 'Biopsias para H. pylori en el mismo estudio.', v.aine && 'Suspender el antiinflamatorio si se puede.', num(v.edad) && v.edad >= 60 && 'Dolor con pérdida de peso desde los 60 años: también tomografía, por el páncreas.']);
  if (!num(v.edad)) return null;
  const aine = v.aine && 'Suspender el antiinflamatorio si se puede: puede ser toda la causa.';
  const hb = v.edad >= 55 && 'Pedir biometría.';
  if (v.edad >= 60 || (v.familia && v.edad >= 30)) return R('endoscopia-edad', 'Endoscopia', C_NARANJA, [v.edad >= 60 ? 'Desde los 60 años, la endoscopia va primero.' : 'Un familiar con cáncer gástrico: Brasil recomienda endoscopia desde los 30 años.', 'Biopsias para H. pylori en el mismo estudio.', hb, aine]);
  const prueba = ['Antígeno fecal o prueba del aliento.', 'Positiva: tratar 14 días y comprobar la curación.', 'Negativa: IBP a la dosis más baja que controle los síntomas.'];
  if (v.edad >= 40) return R('intermedia', 'Buscar H. pylori o hacer endoscopia', C_AMBAR, ['Las guías no coinciden a esta edad. En Estados Unidos se busca H. pylori sin endoscopia hasta los 60, o hasta los 45 a 50 si el riesgo de cáncer gástrico es alto. En Brasil se hace endoscopia desde los 40.', 'Decide según el riesgo de tu región y el acceso.', ...prueba, hb, aine]);
  return R('probar', 'Buscar H. pylori, sin endoscopia', C_VERDE, [...prueba, 'Si nada funciona y lleva más de 8 semanas: tratar como dispepsia funcional.', aine]);
}

/* ---------- Esquema de H. pylori ---------- */

const CUADRUPLE = sal => [
  'IBP dos veces al día, 30 a 60 minutos antes de comer.',
  sal ? 'Subcitrato de bismuto, 120 a 300 mg cuatro veces al día. No usar subsalicilato: es alérgico a los salicilatos.' : 'Subcitrato de bismuto, 120 a 300 mg, o subsalicilato, 300 mg, cuatro veces al día.',
  'Tetraciclina, 500 mg cuatro veces al día. No cambiarla por doxiciclina.',
  'Metronidazol, 500 mg tres o cuatro veces al día.'
];

export function hpEsquema(v) {
  if (!v.previo) return null;
  const fin = 'Prueba de curación 4 semanas o más después.';
  const qt = v.qt && 'QT largo: evitar claritromicina y levofloxacino.';
  if (v.embarazo) return R('embarazo', 'Detente: embarazo posible', C_ROJO, ['La tetraciclina no se da en el embarazo. En una mujer que puede embarazarse, la guía la señala como contraindicación relativa.', 'Decidir con obstetricia y gastroenterología qué fármacos y cuándo.']);
  const renal = v.renal && 'Enfermedad renal: ajustar con nefrología antes de recetar. La guía japonesa sugiere evitar la amoxicilina si no está en diálisis.';
  const varios = v.previo === 'varios';
  const sens = varios && 'Dos fracasos o más: pedir prueba de sensibilidad y enviar a gastroenterología.';
  const tuvoBQT = v.previo === 'bqt' || (varios && v.tuvoBQT);
  if (!tuvoBQT && !v.sinbismuto) return R('bqt', 'Cuádruple con bismuto, 14 días', C_VERDE, [...CUADRUPLE(v.salicilato), v.alergia && 'No lleva penicilina: sirve en la alergia.', renal, qt, sens, fin]);
  if (v.alergia) return R('alergologia', 'Valoración por alergología', C_NARANJA, ['Las otras opciones empíricas llevan amoxicilina.', 'Confirmar si la alergia es real: casi nunca lo es. Si lo es, valorar la desensibilización.', 'Con prueba de sensibilidad, gastroenterología puede armar otro esquema.', qt, renal]);
  if (tuvoBQT) return R('rifabutina', 'Rifabutina, amoxicilina e IBP, 14 días', C_AZUL, ['Rifabutina, 150 mg dos veces al día o 300 mg una vez al día.', 'Amoxicilina, 1 g dos o tres veces al día.', 'IBP dos veces al día.', 'Revisar interacciones: la rifabutina baja el nivel de muchos fármacos.', 'Levofloxacino solo con sensibilidad demostrada.', renal, sens, fin]);
  return R('sin-bismuto', 'Doble con amoxicilina, 14 días', C_AMBAR, ['Vonoprazan, 20 mg dos veces al día, con amoxicilina, 1 g tres veces al día.', 'Sin vonoprazan: amoxicilina, 3 a 4 g al día en 3 o 4 tomas, con un IBP a dosis alta en cada toma (consenso brasileño; evidencia de baja calidad).', 'No uses claritromicina sin saber si la bacteria es sensible.', renal, sens, fin]);
}

/* ---------- ¿La prueba de curación vale? ---------- */

export function hpControl(v) {
  if (!v.prueba) return null;
  if (v.prueba === 'serologia') return R('serologia', 'Esta prueba no sirve para la curación', C_ROJO, ['Los anticuerpos siguen positivos después de curarse.', 'Pedir aliento, antígeno fecal o biopsia.']);
  if (!v.resultado || !num(v.semanas) || !num(v.dias)) return null;
  const pronto = v.semanas < 4;
  const conIBP = v.dias < 14;
  const h2 = v.h2 && 'Tomó un antihistamínico H2 en las últimas 72 horas: Brasil pide suspenderlo; la guía estadounidense lo permite.';
  if (v.resultado === 'pos') {
    if (pronto) return R('pos-pronto', 'Positiva, pero muy pronto', C_AMBAR, ['Se hizo antes de 4 semanas de terminar el antibiótico o el bismuto.', 'Repetirla a tiempo antes de dar otro esquema.']);
    return R('persiste', 'La infección sigue', C_ROJO, ['Elegir otro esquema según lo que ya recibió. No repetir el mismo.', 'Un IBP puede ocultar la bacteria, pero no explica un positivo.', v.prueba === 'aliento' && 'Tras dos fracasos con solo el aliento positivo: descartar gastritis autoinmune con otra prueba.']);
  }
  if (pronto || conIBP) return R('no-vale', 'Negativa, pero no demuestra la curación', C_AMBAR, [pronto && `Pasaron ${v.semanas} semanas desde el antibiótico o el bismuto: deben ser 4 o más.`, conIBP && `Lleva ${v.dias} días sin IBP: deben ser 14 o más.`, h2, 'Repetirla en condiciones. Si la úlcera sangró, no lo dejes sin protección esos días: usa un antihistamínico H2.']);
  return R('curado', 'Curado', C_VERDE, ['La prueba se hizo a tiempo y sin fármacos que la alteren.', h2, 'No hace falta repetirla. Vuelve en cerca de 1 % al año.', 'Si la úlcera ya cerró y no toma antiinflamatorios ni aspirina, revisa si aún necesita el IBP.']);
}

/* ---------- Gastroprotección ---------- */

export function gastroproteccion(v) {
  if (!v.aine && !v.asa && !v.dapt && !v.anticoag) return null;
  const hp = 'Buscar H. pylori y tratarlo si lo tiene.';
  const anti = v.asa || v.dapt || v.anticoag;
  const quitar = '¿De verdad necesita el antiinflamatorio? Quitarlo protege más que cualquier pastilla.';
  const cox = 'Antes de dar celecoxib, valora corazón, presión y riñón.';
  if (v.aine && (v.sangrado || v.asa || v.dapt)) return R('coxib-ibp', 'Si no puedes quitarlo: celecoxib más IBP', C_ROJO, [quitar, v.sangrado ? 'Ya sangró: un antiinflamatorio común no es opción.' : 'Antiinflamatorio común más antiagregante: se suman los riesgos.', cox, hp]);
  if (v.aine && (v.anticoag || v.corticoide)) return R('coxib', 'Si no puedes quitarlo: celecoxib', C_NARANJA, [quitar, 'Con anticoagulante o corticoide, la guía japonesa recomienda un inhibidor selectivo de la COX-2.', (v.ulcera || v.grave || v.anticoag) && 'Agregar un IBP: tiene más de un factor de riesgo.', cox, hp]);
  if (v.aine) return R('ibp-aine', 'IBP mientras tome el antiinflamatorio', C_AMBAR, [quitar, v.ulcera ? 'Ya tuvo una úlcera: IBP, solo o con cambio a celecoxib.' : 'Con uso continuo, la guía japonesa recomienda el IBP aunque nunca haya tenido una úlcera.', 'El IBP protege mejor que un antihistamínico H2 y se tolera mejor que el misoprostol.', hp]);
  if (v.asa || v.dapt) return R('ibp-asa', 'IBP mientras dure el antiagregante', v.sangrado || v.dapt ? C_NARANJA : C_AMBAR, ['No suspender la aspirina de prevención secundaria.', v.dapt && 'Dos antiagregantes: IBP o vonoprazan.', v.sangrado && 'Ya sangró: el IBP no es opcional.', 'Si toma aspirina sin haber tenido un evento cardiovascular, revisa si la necesita.', hp]);
  const alto = v.sangrado || v.ulcera || v.grave || v.corticoide;
  return anti && alto
    ? R('ibp-anticoag', 'Se sugiere un IBP', C_AMBAR, ['Anticoagulante y riesgo alto de sangrar.', 'La recomendación es débil: revísala en cada consulta.', hp])
    : R('no', 'Sin indicación clara de IBP', C_VERDE, ['La guía lo sugiere solo si el riesgo de sangrar es alto.', 'No combinar con antiinflamatorios.', 'Preguntar por úlcera o sangrado previos.']);
}

/* ---------- Atrofia y metaplasia ---------- */

export function metaplasiaVigilancia(v) {
  if (!v.biopsia) return null;
  const hp = v.hp === 'no' ? '' : 'Buscar H. pylori con una prueba que no sea serología, erradicarlo y comprobar.';
  if (v.biopsia === 'displasia') return R('displasia', v.bordes ? 'Resección por endoscopia' : 'Repetir la endoscopia con un experto', C_ROJO, [v.bordes ? 'Displasia con bordes visibles: resecar en un centro con experiencia.' : 'Displasia sin bordes visibles: repetir con alta definición y realce de imagen.', 'Un patólogo digestivo experto confirma la displasia.', hp]);
  const f = [
    v.biopsia === 'grave' && 'atrofia o metaplasia de moderada a grave',
    v.biopsia === 'incompleta' && 'metaplasia incompleta',
    v.biopsia === 'cuerpo' && 'metaplasia que llega al cuerpo',
    v.familia && 'familiar de primer grado con cáncer gástrico',
    v.hp === 'refractaria' && 'H. pylori que no se pudo erradicar',
    v.origen && 'origen con mayor riesgo'
  ].filter(Boolean);
  // La atrofia leve sin metaplasia es de bajo riesgo; el origen y la familia cuentan en la metaplasia (recomendación 9).
  const leve = v.biopsia === 'atrofia';
  if (f.length && !leve) return R('tres', 'Endoscopia cada 3 años', C_NARANJA, ['Alto riesgo: ' + f.join(', ') + '.', 'Con alta definición y biopsias por zonas.', v.familia && 'Con lesión extensa y familiar con cáncer, el consenso brasileño propone cada 1 o 2 años.', hp, 'Dejar de fumar.']);
  if (leve && (v.familia || v.hp === 'refractaria')) return R('individual', 'Decidir con gastroenterología', C_AMBAR, ['La atrofia leve sola no se vigila, pero hay otro factor: ' + f.filter(x => x !== 'origen con mayor riesgo').join(', ') + '.', hp]);
  return R('no', 'No necesita vigilancia', C_VERDE, [leve ? 'Atrofia leve: bajo riesgo.' : 'Metaplasia completa, solo en el antro y sin otros factores: bajo riesgo.', hp, 'Esto vale si las biopsias se tomaron por zonas. Si no, no se puede clasificar.', 'Dejar de fumar.']);
}

/* ---------- Profilaxis de úlcera por estrés ---------- */

export function profilaxisEstres(v) {
  if (!v.estado) return null;
  const f = [
    (v.coagulopatia || (num(v.plaquetas) && v.plaquetas < 50000) || (num(v.inr) && v.inr > 1.5)) && 'coagulopatía',
    v.choque && 'choque',
    v.higado && 'enfermedad hepática crónica'
  ].filter(Boolean);
  if (num(v.plaquetas) && v.plaquetas > 0 && v.plaquetas < 1000) return R('unidad', 'Revisa las plaquetas', C_AMBAR, ['Escribe el número completo por microlitro. Por ejemplo, 45000.']);
  if (v.estado === 'sangra') return R('sangra', 'Ya sangra: no es profilaxis', C_ROJO, ['Reanimar, IBP a dosis de tratamiento y endoscopia.', 'Ver Hemorragia digestiva alta y baja.']);
  if (v.estado === 'fuera') return R('fuera', 'Suspender la profilaxis', C_VERDE, ['Al salir de terapia intensiva se retira.', 'Déjala solo si hay otra razón, como dos antiagregantes o una úlcera reciente.', v.previo && 'Ya tomaba un IBP en casa: revisa si esa indicación sigue vigente.']);
  if (f.length) return R('si', 'Dar profilaxis a dosis baja', C_NARANJA, ['Factor de riesgo: ' + f.join(', ') + '.', 'IBP: hasta 40 mg al día de omeprazol, esomeprazol o pantoprazol. O antihistamínico H2: hasta 40 mg al día de famotidina.', 'Por vena o por sonda. No usar sucralfato.', 'Suspender cuando el factor desaparezca.']);
  return R('no', 'No dar profilaxis', C_VERDE, [v.enteral ? 'Riesgo bajo y nutrición enteral: no se sugiere.' : 'Sin coagulopatía, choque ni hepatopatía crónica: el beneficio esperado es pequeño.', !v.enteral && 'Iniciar nutrición enteral en cuanto se pueda.', v.previo && 'Ya tomaba un IBP en casa: decide según esa indicación, no por estar en terapia intensiva.', 'Volver a valorar cada día.']);
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
// El motor exige todo campo numérico que no diga required: false.
const op = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder, required: false });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });

export const calculators = [
  {
    key: 'dispepsiaInicio', title: 'Dispepsia: ¿por dónde empiezo?', accent: C_AMBAR,
    subtitle: 'Endoscopia, prueba de H. pylori o IBP',
    incompleteMsg: 'Escribe la edad o marca si hay alarma.',
    fields: [
      op('edad', 'di-eda', 'Edad (años)', 'ej. 38'),
      chk('alarma', 'di-ala', 'Vómito persistente, sangrado, anemia por falta de hierro, pérdida de peso o disfagia'),
      chk('familia', 'di-fam', 'Padre, madre o hermano con cáncer gástrico'),
      chk('aine', 'di-ain', 'Toma un antiinflamatorio')
    ],
    compute: v => dispepsiaInicio(v),
    format: r => formatear(r, 'ACG 2024, consenso brasileño 2026 y BSG 2022. No sustituye tu valoración.'),
    fragment: r => r.titulo
  },
  {
    key: 'hpEsquema', title: 'H. pylori: ¿qué esquema?', accent: '#6b5a2e',
    subtitle: 'Primera vez o rescate, siempre 14 días',
    incompleteMsg: 'Elige qué tratamiento ha recibido.',
    fields: [
      sel('previo', 'he-pre', '¿Ya recibió tratamiento?', [{ value: 'no', label: 'No, es la primera vez' }, { value: 'triple', label: 'Triple con claritromicina o levofloxacino' }, { value: 'mala', label: 'Cuádruple con bismuto, incompleta o a dosis bajas' }, { value: 'bqt', label: 'Cuádruple con bismuto, 14 días y completa' }, { value: 'varios', label: 'Dos esquemas o más' }]),
      chk('tuvoBQT', 'he-tuv', 'Si fueron dos o más: uno fue la cuádruple con bismuto completa'),
      chk('sinbismuto', 'he-sin', 'No se consigue bismuto o tetraciclina, o no los puede tomar'),
      chk('alergia', 'he-ale', 'Alergia a la penicilina'),
      chk('salicilato', 'he-sal', 'Alergia a la aspirina o a los salicilatos'),
      chk('embarazo', 'he-emb', 'Embarazo, o puede estar embarazada'),
      chk('renal', 'he-ren', 'Enfermedad renal o diálisis'),
      chk('qt', 'he-qt', 'QT largo o arritmia ventricular')
    ],
    compute: v => hpEsquema(v),
    format: r => formatear(r, 'ACG 2024. Opción sin bismuto ni vonoprazan: consenso brasileño 2026.'),
    fragment: r => r.titulo
  },
  {
    key: 'hpControl', title: 'H. pylori: ¿la prueba de curación vale?', accent: C_AZUL,
    subtitle: 'Antes de decir «ya se curó»',
    incompleteMsg: 'Elige la prueba y el resultado. Escribe las semanas y los días.',
    fields: [
      sel('prueba', 'hc-pru', 'Prueba', [{ value: 'aliento', label: 'Aliento con urea' }, { value: 'heces', label: 'Antígeno fecal' }, { value: 'biopsia', label: 'Biopsia' }, { value: 'serologia', label: 'Anticuerpos en sangre' }]),
      { ...sel('resultado', 'hc-res', 'Resultado', [{ value: 'neg', label: 'Negativa' }, { value: 'pos', label: 'Positiva' }]), required: false },
      op('semanas', 'hc-sem', 'Semanas desde el último antibiótico o bismuto', 'ej. 5'),
      op('dias', 'hc-dia', 'Días sin IBP ni vonoprazan (si no los toma, escribe 14)', 'ej. 14'),
      chk('h2', 'hc-h2', 'Tomó un antihistamínico H2 en las últimas 72 horas')
    ],
    compute: v => hpControl(v),
    format: r => formatear(r, 'ACG 2024 y consenso brasileño 2026 con su errata.'),
    fragment: r => r.titulo
  },
  {
    key: 'gastroproteccion', title: 'Antiinflamatorio o aspirina: ¿proteger el estómago?', accent: C_NARANJA,
    subtitle: 'Quitar, cambiar o agregar un IBP',
    incompleteMsg: 'Marca qué fármaco toma.',
    fields: [
      chk('aine', 'gp-ain', 'Antiinflamatorio no esteroideo'),
      chk('asa', 'gp-asa', 'Aspirina a dosis baja'),
      chk('dapt', 'gp-dap', 'Dos antiagregantes'),
      chk('anticoag', 'gp-ant', 'Anticoagulante'),
      { type: 'note', text: 'Riesgo' },
      chk('sangrado', 'gp-san', 'Sangrado digestivo alto previo'),
      chk('ulcera', 'gp-ulc', 'Úlcera previa'),
      chk('corticoide', 'gp-cor', 'Corticoide'),
      chk('grave', 'gp-gra', 'Otra enfermedad grave')
    ],
    compute: v => gastroproteccion(v),
    format: r => formatear(r, 'Guías japonesas de úlcera péptica 2026 y 2020. No sustituye tu valoración.'),
    fragment: r => r.titulo
  },
  {
    key: 'metaplasiaVigilancia', title: 'Atrofia y metaplasia: ¿vigilar?', accent: '#6b3d2e',
    subtitle: 'Según la biopsia y el riesgo',
    incompleteMsg: 'Elige lo más grave que dice la biopsia.',
    fields: [
      sel('biopsia', 'mv-bio', 'Lo más grave de la biopsia', [{ value: 'atrofia', label: 'Atrofia leve, sin metaplasia' }, { value: 'completa', label: 'Metaplasia completa, solo en el antro' }, { value: 'incompleta', label: 'Metaplasia incompleta' }, { value: 'cuerpo', label: 'Metaplasia en el antro y el cuerpo' }, { value: 'grave', label: 'Atrofia o metaplasia de moderada a grave' }, { value: 'displasia', label: 'Displasia' }]),
      { ...sel('hp', 'mv-hp', 'H. pylori', [{ value: 'no', label: 'Negativo o ya erradicado' }, { value: 'pendiente', label: 'Positivo o sin estudiar' }, { value: 'refractaria', label: 'No se pudo erradicar tras varios esquemas' }]), required: false },
      chk('familia', 'mv-fam', 'Padre, madre o hermano con cáncer gástrico'),
      chk('origen', 'mv-ori', 'Emigró de un país con mucho cáncer gástrico, o es de origen latino, asiático oriental, negro o indígena (así lo define la guía estadounidense)'),
      chk('bordes', 'mv-bor', 'Si hay displasia: los bordes se ven bien')
    ],
    compute: v => metaplasiaVigilancia(v),
    format: r => formatear(r, 'ACG 2025, con evidencia de calidad muy baja. En América Latina, el punto del origen lo cumple casi todo el mundo: decide con gastroenterología.'),
    fragment: r => r.titulo
  },
  {
    key: 'profilaxisEstres', title: 'Terapia intensiva: ¿profilaxis de úlcera por estrés?', accent: '#8a4a5e',
    subtitle: 'A quién darla y cuándo quitarla',
    incompleteMsg: 'Elige la situación.',
    fields: [
      sel('estado', 'pe-est', 'Situación', [{ value: 'uci', label: 'En terapia intensiva, sin sangrado' }, { value: 'fuera', label: 'Ya sale de terapia intensiva' }, { value: 'sangra', label: 'Tiene sangrado digestivo' }]),
      op('plaquetas', 'pe-pla', 'Plaquetas por microlitro (opcional)', 'ej. 45000'),
      op('inr', 'pe-inr', 'INR (opcional)', 'ej. 1,8', '0.1'),
      chk('coagulopatia', 'pe-coa', 'Coagulopatía por otro dato (tiempo de protrombina mayor de 20 segundos)'),
      chk('choque', 'pe-cho', 'Choque: vasopresor, presión media menor de 70 o lactato de 4 o más'),
      chk('higado', 'pe-hig', 'Enfermedad hepática crónica'),
      chk('enteral', 'pe-ent', 'Recibe nutrición enteral'),
      chk('previo', 'pe-pre', 'Ya tomaba un IBP en casa')
    ],
    compute: v => profilaxisEstres(v),
    format: r => formatear(r, 'Guía 2026 de profilaxis de úlcera por estrés en adultos críticos.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
