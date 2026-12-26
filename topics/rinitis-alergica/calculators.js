// topics/rinitis-alergica/calculators.js - Clase ARIA, siguiente paso, antihistamínico oral, descongestivo e inmunoterapia.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   arClase: [3]. arPaso: [1] [2] [3]. arOral: tabla 3 de [2] y fichas técnicas [10]. arDescongestivo: [1] [3] [9]. arInmuno: [3] [7].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));

/* ---------- Clase ARIA ---------- */

const IMP = [['sueno', 'sueño'], ['actividad', 'actividades o deporte'], ['trabajo', 'trabajo o escuela'], ['molesta', 'síntomas molestos']];

export function arClase(v) {
  const d = num(v.dias), s = num(v.semanas), eva = num(v.eva);
  if (d === null || s === null || d < 1 || d > 7 || s < 1 || s > 52) return null;
  if (eva !== null && (eva < 0 || eva > 10)) return null;
  const per = d >= 4 && s >= 4, mal = IMP.filter(([k]) => v[k]).map(x => x[1]);
  const grave = mal.length > 0 || (eva !== null && eva >= 5);
  const t = `Rinitis ${per ? 'persistente' : 'intermitente'}, ${grave ? 'moderada a grave' : 'leve'}`;
  const tx = grave
    ? 'Corticoide nasal a diario. Si es intensa, combinado con antihistamínico nasal.'
    : per ? 'Corticoide nasal a diario: es el preferido en la persistente.' : 'Antihistamínico oral de segunda generación o nasal, cuando lo necesite.';
  return { clave: `${per ? 'per' : 'int'}-${grave ? 'grave' : 'leve'}`, titulo: t, color: grave ? C_AMBAR : C_VERDE, detalle: [
    ...(mal.length ? [`Afecta: ${mal.join(', ')}.`] : grave ? [`Escala de ${eva}: con 5 o más se considera moderada a grave, aunque no marque ningún aspecto. Conviene volver a preguntar.`] : []),
    tx,
    ...(!per && s >= 4 && d === 3 ? ['Con 3 días por semana durante mucho tiempo se comporta como persistente: valorar tratamiento diario.'] : []),
    'Preguntar por asma y revisar en 2 a 4 semanas.'] };
}

/* ---------- Siguiente paso ---------- */

export function arPaso(v) {
  if (!v.actual || !v.control || !v.uso) return null;
  if (v.alarma) return { clave: 'alarma', titulo: 'Primero, descartar otra causa', color: C_ROJO, detalle: ['Un solo lado, sangre, costras, o cambios en el ojo o la mejilla no son de alergia.', 'Endoscopia nasal y otorrinolaringología antes de escalar.'] };
  const notas = [
    ...(v.glaucoma ? ['Glaucoma, cataratas o sangrado con el corticoide: preferir el antihistamínico nasal, y avisar a oftalmología si usa corticoide.'] : []),
    ...(v.embarazo ? ['Embarazo: lavado nasal; budesonida, fluticasona o mometasona nasales; loratadina o cetirizina. Sin triamcinolona ni descongestivos. Hay pocos datos del antihistamínico nasal.'] : []),
    ...(v.descongestivo ? ['Suspender el descongestivo nasal: puede ser la causa de la congestión.'] : [])];
  if (v.control === 'si') return { clave: 'bajar', titulo: 'Controlada: buscar la menor dosis', color: C_VERDE, detalle: [
    v.actual === 'combinado' ? 'Pasar a corticoide nasal solo y revisar.' : v.actual === 'corticoide' ? 'Bajar a 1 disparo en cada fosa al día.' : v.actual === 'nada' ? 'Sin tratamiento por ahora. Evitar el alérgeno y lavado nasal.' : 'Seguir, a diario o cuando lo necesite.',
    'En alergia de temporada, reiniciar unas 2 semanas antes de la siguiente.', ...notas] };
  const nasal = v.actual === 'corticoide' || v.actual === 'combinado' || v.actual === 'antinasal';
  if (v.uso === 'mal' && v.actual !== 'nada') return { clave: 'tecnica', titulo: 'Corregir antes de cambiar', color: C_AZUL, detalle: [
    nasal ? 'Pedir que lo aplique en la consulta: apuntar hacia la oreja del mismo lado, cabeza un poco hacia delante, inspirar suave.' : 'Revisar por qué lo olvida: sueño, costo o falta de efecto.',
    nasal ? 'Uso diario. El corticoide tarda 2 semanas o más en dar todo su efecto.' : 'Si la rinitis es persistente o intensa, pasar a corticoide nasal.', 'Revisar en 2 a 4 semanas.', ...notas] };
  const X = {
    nada: ['inicio', 'Iniciar corticoide nasal', ['A diario: 2 disparos en cada fosa una vez al día.', 'Si solo hay molestias leves y ocasionales, basta un antihistamínico oral o nasal.', 'Si los síntomas son intensos, empezar con la combinación nasal.']],
    oral: ['nasal', 'Pasar a corticoide nasal', ['Es más eficaz que el antihistamínico oral. No hace falta sumarlos.']],
    antinasal: ['combinar', 'Sumar corticoide nasal', ['La combinación alivia más que el antihistamínico nasal solo.']],
    corticoide: ['combinar', 'Pasar a la combinación nasal', ['Azelastina con fluticasona: 1 disparo en cada fosa cada 12 h.', 'Añadir un antihistamínico oral no ha mostrado más alivio.']],
    combinado: ['referir', 'Reconsiderar y referir', ['Revisar exposición, fármacos, pólipos, tabique y rinitis no alérgica.', 'Alergología: valorar inmunoterapia.', 'Curso corto de corticoide oral (5 a 7 días) solo si es muy intensa. Nunca de depósito.']]
  };
  const [clave, titulo, det] = X[v.actual];
  const S = { goteo: 'Si domina el goteo: sumar ipratropio nasal al 0,03 %.', tapada: 'Si está tan tapada que no entra el fármaco: descongestivo nasal, menos de 5 días.', ojos: 'Ojos: el corticoide nasal también los mejora. Gotas de antihistamínico para alivio rápido.' };
  const sinDesc = v.sintoma === 'tapada' && (v.embarazo || v.descongestivo);
  return { clave, titulo, color: clave === 'referir' ? C_ROJO : C_AMBAR, detalle: [...det, ...(S[v.sintoma] && !sinDesc ? [S[v.sintoma]] : []), ...notas] };
}

/* ---------- Antihistamínico oral ---------- */

// sueño: 0 no, 1 bajo, 2 moderado. Tabla 3 de ARIA-EAACI parte II; desloratadina y fexofenadina, además, ficha técnica.
const OAH = {
  loratadina: { n: 'Loratadina', d: '10 mg al día', s: 1, esencial: 1, higado: 1, emb: 1 },
  cetirizina: { n: 'Cetirizina', d: '10 mg al día (5 mg desde los 65 años)', s: 2, esencial: 1, rinon: 1, emb: 1 },
  fexofenadina: { n: 'Fexofenadina', d: '180 mg al día, con agua', s: 0, esencial: 1, rinonFicha: 1 },
  desloratadina: { n: 'Desloratadina', d: '5 mg al día', s: 1, rinon: 1, higado: 1 },
  levocetirizina: { n: 'Levocetirizina', d: '5 mg en la noche', s: 2, rinon: 1 },
  bilastina: { n: 'Bilastina', d: 'con agua, según su ficha local', s: 0 },
  ebastina: { n: 'Ebastina', d: 'según su ficha local', s: 0 },
  rupatadina: { n: 'Rupatadina', d: 'con agua, según su ficha local', s: 1, rinon: 1, higado: 1 }
};

export function arOral(v) {
  if (!v.edad) return null;
  let xs = Object.values(OAH);
  if (v.embarazo) xs = xs.filter(x => x.emb);
  if (v.rinon) xs = xs.filter(x => !x.rinon);
  if (v.higado) xs = xs.filter(x => !x.higado);
  if (v.maneja) xs = xs.filter(x => x.s < 2);
  if (v.costo) xs = xs.filter(x => x.esencial);
  xs = xs.slice().sort((a, b) => (v.maneja || v.edad === 'mayor' ? a.s - b.s : 0));
  const n = xs.length;
  return { clave: n ? xs.map(x => x.n.toLowerCase()).join('-') : 'ninguno', total: n, titulo: n ? `Opciones: ${xs.map(x => x.n).join(', ')}` : 'Ninguno cumple todo', color: n ? C_VERDE : C_AMBAR, detalle: [
    ...(n ? xs.map(x => `${x.n}: ${x.d}.`) : ['Quitar un requisito, o preferir el corticoide nasal.']),
    ...(v.rinon && xs.some(x => x.rinonFicha) ? ['Fexofenadina con daño renal: la guía no pide ajuste, pero su ficha técnica pide consultar la dosis.'] : []),
    ...(v.rinon || v.higado ? ['Los que no aparecen necesitan ajuste, no están prohibidos.'] : []),
    ...(v.edad === 'mayor' ? ['Desde los 65 años: evitar clorfenamina, difenhidramina e hidroxizina.'] : []),
    ...(v.tapada ? ['Si lo que más molesta es la nariz tapada, el corticoide nasal funciona mejor.'] : [])] };
}

/* ---------- Descongestivo ---------- */

const RIESGO = [['presion', 'hipertensión sin control'], ['corazon', 'arritmia, angina o enfermedad vascular cerebral'], ['glaucoma', 'glaucoma'], ['prostata', 'obstrucción de la vejiga'], ['tiroides', 'hipertiroidismo']];

export function arDescongestivo(v) {
  const dias = num(v.dias);
  if (!v.via || !v.edad || dias === null || dias < 0) return null;
  const r = RIESGO.filter(([k]) => v[k]).map(x => x[1]), alt = 'Alternativa: corticoide nasal y lavado con solución salina.';
  if (v.via === 'nasal' && dias > 5) return { clave: 'rebote', titulo: 'Suspender: puede ser la causa', color: C_ROJO, detalle: [`Lleva ${dias} días; el límite es 5.`, 'Si cada vez dura menos y la nariz se tapa al dejarlo, es rinitis medicamentosa.', 'Corticoide nasal a diario mientras lo retira. Avisar que empeora antes de mejorar.'] };
  if (v.embarazo) return { clave: 'no-embarazo', titulo: 'No usar en el embarazo', color: C_ROJO, detalle: ['Podrían causar malformaciones, sobre todo en el primer trimestre.', alt] };
  if (v.via === 'oral' && v.imao) return { clave: 'no-imao', titulo: 'No usar: interacción grave', color: C_ROJO, detalle: ['Con un inhibidor de la monoaminooxidasa puede causar una crisis hipertensiva.', alt] };
  if (v.edad === 'nino' || v.edad === 'mayor') return { clave: 'no-edad', titulo: 'Mejor no usarlo a esta edad', color: C_AMBAR, detalle: [v.edad === 'nino' ? 'La guía ARIA pide evitar el nasal en menores de 12 años.' : 'La guía ARIA desaconseja el nasal en adultos mayores, y el oral pide cautela.', alt] };
  if (v.via === 'oral') return r.length
    ? { clave: 'no-riesgo', titulo: 'Evitar el descongestivo oral', color: C_ROJO, detalle: [`Por: ${r.join(', ')}.`, alt] }
    : { clave: 'oral-corto', titulo: 'Solo por pocos días', color: C_AMBAR, detalle: ['Pseudoefedrina: vigilar presión, sueño y palpitaciones. La fenilefrina oral no ha mostrado ser eficaz.', 'No de forma regular. Es mejor el corticoide nasal.'] };
  if (r.length) return { clave: 'nasal-cautela', titulo: 'Con cautela, o mejor otra opción', color: C_AMBAR, detalle: [`Por: ${r.join(', ')}.`, 'La ficha técnica pide consultar antes en enfermedad del corazón, presión alta, tiroides o próstata.', alt] };
  const q = 5 - dias;
  return { clave: q ? 'nasal-ok' : 'nasal-fin', titulo: q ? `Se puede, ${q === 1 ? '1 día más' : `hasta ${q} días más`}` : 'Ya llegó al límite: suspender', color: q ? C_VERDE : C_AMBAR, detalle: [
    ...(q ? ['Oximetazolina: 2 o 3 disparos en cada fosa cada 10 a 12 h, máximo 2 dosis al día.'] : []),
    'La ficha técnica pone el límite en 3 días; la guía ARIA, en 5, y mejor menos.', 'Junto con corticoide nasal, que es el que controla.'] };
}

/* ---------- Inmunoterapia ---------- */

export function arInmuno(v) {
  if (!v.prueba || !v.asma) return null;
  const no = [
    ...(v.asma === 'mal' ? ['asma sin control'] : []), ...(v.cancer ? ['cáncer activo'] : []), ...(v.autoinmune ? ['enfermedad autoinmune sin control'] : []),
    ...(v.embarazo ? ['embarazo: no iniciar; si ya la recibía, puede seguir'] : []), ...(v.cumplir ? ['no puede cumplir de 3 a 5 años'] : [])];
  if (v.prueba !== 'concuerda') return { clave: 'prueba', titulo: 'Todavía no', color: C_AMBAR, detalle: [v.prueba === 'falta' ? 'Falta la prueba: punción en la piel o IgE específica a alérgenos del aire.' : v.prueba === 'noconcuerda' ? 'La prueba no concuerda con los síntomas: tratar ese alérgeno no ayudaría.' : 'Prueba negativa. Si la historia es muy clara, alergología puede hacer una provocación nasal.', 'Seguir con corticoide nasal bien aplicado.'] };
  if (no.length) return { clave: 'no', titulo: 'No iniciar por ahora', color: C_ROJO, detalle: [`Motivo: ${no.join('; ')}.`, ...(v.asma === 'mal' ? ['Controlar primero el asma y volver a valorar.'] : [])] };
  if (!v.sincontrol && !v.prefiere) return { clave: 'nohace', titulo: 'No hace falta todavía', color: C_AZUL, detalle: ['Está controlada y acepta el tratamiento.', 'Se puede ofrecer si más adelante no quiere fármacos a largo plazo.'] };
  return { clave: 'si', titulo: 'Buen candidato: referir a alergología', color: C_VERDE, detalle: [
    'Inyectada o bajo la lengua: eficacia parecida. La inyectada tiene más reacciones generales.',
    ...(v.esofagitis ? ['Esofagitis eosinofílica: no usar la sublingual.'] : []),
    ...(v.beta ? ['Betabloqueador o inhibidor de la enzima convertidora: valorar riesgo y beneficio, porque complican una anafilaxia.'] : []),
    ...(v.asma === 'si' ? ['Asma controlada: también puede beneficiarse. Revisar el control antes de cada inyección.'] : ['En estudios, redujo la aparición de asma.']),
    'De 3 a 5 años. Vigilar 30 minutos después de cada inyección y de la primera dosis sublingual.'] };
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });

export const calculators = [
  {
    key: 'arClase', title: 'Rinitis alérgica: clase ARIA', accent: '#3f6a63',
    subtitle: 'Frecuencia e impacto',
    incompleteMsg: 'Escribe los días por semana (1 a 7) y las semanas seguidas (1 a 52).',
    fields: [
      { name: 'dias', id: 'ral-c-dia', type: 'number', label: 'Días con síntomas por semana', min: 1, max: 7, step: 1, row: 'a' },
      { name: 'semanas', id: 'ral-c-sem', type: 'number', label: 'Semanas seguidas', min: 1, max: 52, step: 1, row: 'a' },
      chk('sueno', 'ral-c-sue', 'Duerme mal'), chk('actividad', 'ral-c-act', 'Limita actividades o deporte'), chk('trabajo', 'ral-c-tra', 'Afecta el trabajo o la escuela'), chk('molesta', 'ral-c-mol', 'Los síntomas le molestan'),
      { name: 'eva', id: 'ral-c-eva', type: 'number', label: 'Molestia del 0 al 10 (opcional)', min: 0, max: 10, step: 1, required: false }
    ],
    compute: v => arClase(v),
    format: r => formatear(r, 'Clasificación ARIA y parámetro de Estados Unidos 2020. La gravedad pesa más que la duración.'),
    fragment: r => r.titulo
  },
  {
    key: 'arPaso', title: 'Rinitis alérgica: siguiente paso', accent: '#3f6b52',
    subtitle: 'Según lo que usa hoy y cómo lo usa',
    incompleteMsg: 'Elige el tratamiento actual, el uso y el control.',
    fields: [
      sel('actual', 'ral-p-act', 'Tratamiento actual', [['nada', 'Ninguno'], ['oral', 'Antihistamínico oral'], ['antinasal', 'Antihistamínico nasal'], ['corticoide', 'Corticoide nasal'], ['combinado', 'Corticoide y antihistamínico nasales']]),
      sel('uso', 'ral-p-uso', '¿Lo usa bien?', [['bien', 'Sí: a diario y con buena técnica'], ['mal', 'No, o no estoy seguro']]),
      sel('control', 'ral-p-con', '¿Está controlada?', [['si', 'Sí'], ['no', 'No']]),
      sel('sintoma', 'ral-p-sin', 'Lo que más molesta (opcional)', [['tapada', 'Nariz tapada'], ['goteo', 'Goteo'], ['ojos', 'Ojos']]),
      chk('descongestivo', 'ral-p-des', 'Usa gotas descongestivas'), chk('glaucoma', 'ral-p-gla', 'Glaucoma, cataratas o sangrado con el corticoide'), chk('embarazo', 'ral-p-emb', 'Embarazo'), chk('alarma', 'ral-p-ala', 'Un solo lado, sangre, costras o cambios en el ojo')
    ],
    compute: v => arPaso(v),
    format: r => formatear(r, 'ARIA-EAACI 2024-2025 y parámetro de Estados Unidos 2020. Decidir junto con la persona, según costo y preferencia.'),
    fragment: r => r.titulo
  },
  {
    key: 'arOral', title: 'Qué antihistamínico oral elegir', accent: '#5a4a73',
    subtitle: 'Segunda generación, según la persona',
    incompleteMsg: 'Elige la edad.',
    fields: [
      sel('edad', 'ral-o-eda', 'Edad', [['adulto', '18 a 64 años'], ['mayor', '65 años o más']]),
      chk('maneja', 'ral-o-man', 'Maneja o necesita estar alerta'), chk('rinon', 'ral-o-rin', 'Daño renal'), chk('higado', 'ral-o-hig', 'Daño hepático'), chk('embarazo', 'ral-o-emb', 'Embarazo'), chk('costo', 'ral-o-cos', 'Preferir la lista de medicamentos esenciales'), chk('tapada', 'ral-o-tap', 'Predomina la nariz tapada')
    ],
    compute: v => arOral(v),
    format: r => formatear(r, 'ARIA-EAACI 2024-2025, parte II, y fichas técnicas. Ninguno demostró ser el mejor para todos.'),
    fragment: r => r.titulo
  },
  {
    key: 'arDescongestivo', title: 'Descongestivo: ¿se puede usar?', accent: '#7a5a2e',
    subtitle: 'Días de uso y contraindicaciones',
    incompleteMsg: 'Elige la vía y la edad, y escribe los días que lleva (0 si no ha empezado).',
    fields: [
      sel('via', 'ral-d-via', 'Vía', [['nasal', 'Nasal: oximetazolina, xilometazolina'], ['oral', 'Oral: pseudoefedrina, fenilefrina']]),
      { name: 'dias', id: 'ral-d-dia', type: 'number', label: 'Días que lleva usándolo', min: 0, step: 1 },
      sel('edad', 'ral-d-eda', 'Edad', [['nino', 'Menor de 12 años'], ['adulto', '12 a 64 años'], ['mayor', '65 años o más']]),
      chk('presion', 'ral-d-pre', 'Hipertensión sin control'), chk('corazon', 'ral-d-cor', 'Arritmia, angina o enfermedad vascular cerebral'), chk('glaucoma', 'ral-d-gla', 'Glaucoma'), chk('prostata', 'ral-d-pro', 'Próstata u obstrucción de la vejiga'), chk('tiroides', 'ral-d-tir', 'Hipertiroidismo'), chk('imao', 'ral-d-ima', 'Usa un inhibidor de la monoaminooxidasa'), chk('embarazo', 'ral-d-emb', 'Embarazo')
    ],
    compute: v => arDescongestivo(v),
    format: r => formatear(r, 'ARIA-EAACI 2024-2025, parámetro de Estados Unidos 2020 y ficha técnica de la oximetazolina.'),
    fragment: r => r.titulo
  },
  {
    key: 'arInmuno', title: 'Inmunoterapia para la alergia: ¿es candidato?', accent: '#3d5a8c',
    subtitle: 'Indicación y contraindicaciones',
    incompleteMsg: 'Elige el resultado de la prueba y el estado del asma.',
    fields: [
      sel('prueba', 'ral-i-pru', 'Prueba de alergia', [['concuerda', 'Positiva y concuerda con los síntomas'], ['noconcuerda', 'Positiva, pero no concuerda'], ['negativa', 'Negativa'], ['falta', 'No se ha hecho']]),
      sel('asma', 'ral-i-asm', 'Asma', [['no', 'No tiene'], ['si', 'Controlada'], ['mal', 'Sin control']]),
      chk('sincontrol', 'ral-i-sin', 'Moderada a grave, sin control con fármacos'), chk('prefiere', 'ral-i-pre', 'No tolera o no quiere fármacos a largo plazo'), chk('cancer', 'ral-i-can', 'Cáncer activo'), chk('autoinmune', 'ral-i-aut', 'Enfermedad autoinmune sin control'), chk('embarazo', 'ral-i-emb', 'Embarazo'), chk('cumplir', 'ral-i-cum', 'No puede cumplir de 3 a 5 años'), chk('esofagitis', 'ral-i-eso', 'Esofagitis eosinofílica'), chk('beta', 'ral-i-bet', 'Betabloqueador o inhibidor de la enzima convertidora')
    ],
    compute: v => arInmuno(v),
    format: r => formatear(r, 'Parámetro de Estados Unidos 2020 y guía de la academia europea (EAACI) 2020. La decisión final es de alergología.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
