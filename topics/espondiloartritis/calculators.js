// topics/espondiloartritis/calculators.js - Las tres herramientas del tema.
// Fuentes: [1] ASAS-EULAR 2022 (Ramiro, Ann Rheum Dis 2023), figuras 2 y 3 y recomendación 9;
// [2] Rudwaleit 2009 parte II (resumen); [4] Sieper 2009 (resumen); [5] Hamilton 2015, tabla 1;
// [6] Dubreuil 2017; [7] Chen 2022.
//   - asasAxSpA: requisito de dolor lumbar de 3 meses o más con inicio antes de los 45 años, los dos brazos de
//     [2] y la lista de rasgos de la tabla 1 de [5]. El brazo clínico puede cumplirse sin conocer la imagen ([6]).
//   - dolorInflamatorioAsas: 4 de los 5 parámetros de [4].
//   - biologicoAxSpA: los cuatro pasos de la figura 2 de [1] y la continuación de la figura 3; los estados de
//     actividad con los cortes del ASDAS de [7]. NO calcula el ASDAS: sus coeficientes no están en ninguna
//     fuente abierta encontrada, así que se pide el valor ya calculado.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';
const C_VINO = '#7a3b4f';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const dec = x => String(x).replace('.', ',');
const num = x => (x === '' || x === undefined || x === null || isNaN(Number(x))) ? null : Number(x);

const RASGOS = [
  ['dolorInflamatorio', 'Dolor lumbar inflamatorio'],
  ['artritis', 'Artritis'],
  ['entesitis', 'Entesitis del talón'],
  ['uveitis', 'Uveítis'],
  ['dactilitis', 'Dactilitis'],
  ['psoriasis', 'Psoriasis'],
  ['eii', 'Enfermedad de Crohn o colitis'],
  ['aine', 'Buena respuesta a los AINE'],
  ['familia', 'Historia familiar de espondiloartritis'],
  ['pcr', 'PCR elevada']
];

export function asasAxSpA(v) {
  if (!v.cronico || !v.inicio45) {
    return { aplica: false, color: C_AZUL, titulo: 'No se aplican los criterios',
      detalle: ['Hace falta dolor lumbar de 3 meses o más que empezó antes de los 45 años.'] };
  }
  if (!v.sacroiliitis || !v.hlab27) return null;
  const rasgos = RASGOS.filter(([k]) => v[k]).map(([, t]) => t);
  const b27 = v.hlab27 === 'pos';
  const imagenPos = v.sacroiliitis === 'rx' || v.sacroiliitis === 'rm';
  const totalRasgos = rasgos.length + (b27 ? 1 : 0);
  const brazoImagen = imagenPos && totalRasgos >= 1;
  const brazoClinico = b27 && rasgos.length >= 2;
  const detalle = [`Rasgos de espondiloartritis: ${totalRasgos} (${b27 ? 'contando el HLA-B27' : 'sin HLA-B27'}).`];
  if (brazoImagen) detalle.push(`Brazo de imagen: sacroiliitis en la ${v.sacroiliitis === 'rx' ? 'radiografía' : 'resonancia'} y al menos 1 rasgo.`);
  if (brazoClinico) detalle.push('Brazo clínico: HLA-B27 y al menos 2 rasgos más.');
  if (!brazoImagen && !brazoClinico) {
    if (imagenPos) detalle.push('Hay sacroiliitis pero falta al menos 1 rasgo de espondiloartritis.');
    else if (b27) detalle.push(`HLA-B27 positivo: faltan ${2 - rasgos.length} rasgo(s) para el brazo clínico.`);
    else detalle.push('Sin sacroiliitis en la imagen ni HLA-B27 positivo, no se puede cumplir ningún brazo.');
  }
  if (brazoClinico && !brazoImagen) {
    detalle.push('Solo el brazo clínico: es el menos específico (83% frente a 97% del de imagen).');
  }
  if (v.sacroiliitis === 'rm') detalle.push('Un edema óseo parecido aparece también con los cambios degenerativos y en personas sanas.');
  const clasifica = brazoImagen || brazoClinico;
  return {
    aplica: true, clasifica, brazoImagen, brazoClinico,
    color: clasifica ? C_VINO : C_AZUL,
    titulo: clasifica ? 'Cumple los criterios ASAS de espondiloartritis axial' : 'No cumple los criterios ASAS',
    detalle
  };
}

const PARAM_DI = [
  ['ejercicio', 'Mejora con el ejercicio'],
  ['nocturno', 'Dolor nocturno'],
  ['insidioso', 'Inicio insidioso'],
  ['menor40', 'Inicio antes de los 40 años'],
  ['reposo', 'No mejora con el reposo']
];

export function dolorInflamatorioAsas(v) {
  if (!v.cronico) {
    return { cumple: false, n: 0, color: C_AZUL, titulo: 'Se aplica al dolor lumbar crónico',
      detalle: ['Los criterios se hicieron en pacientes con dolor lumbar de 3 meses o más.'] };
  }
  const si = PARAM_DI.filter(([k]) => v[k]);
  const n = si.length;
  const cumple = n >= 4;
  return {
    cumple, n,
    color: cumple ? C_VINO : C_AZUL,
    titulo: cumple ? `${n} de 5: dolor lumbar inflamatorio` : `${n} de 5: no cumple (hacen falta 4)`,
    detalle: [cumple
      ? 'Siguiente paso: buscar los demás rasgos de espondiloartritis, el HLA-B27, la PCR y la imagen de sacroilíacas.'
      : 'El dolor no reúne los rasgos inflamatorios; aun así, la espondiloartritis no se descarta solo con esto.']
  };
}

function estadoAsdas(a) {
  if (a < 1.3) return { t: 'inactiva', c: C_VERDE };
  if (a < 2.1) return { t: 'baja', c: C_AZUL };
  if (a <= 3.5) return { t: 'alta', c: C_AMBAR };
  return { t: 'muy alta', c: C_ROJO };
}

export function biologicoAxSpA(v) {
  const momento = v.momento || 'inicio';
  const asdas = num(v.asdas);
  if (momento === 'continuar') {
    const previo = num(v.asdasPrevio);
    if (asdas === null || previo === null) return null;
    if (asdas < 0 || previo < 0) return null;
    const baja = Math.round((previo - asdas) * 10) / 10;
    const e = estadoAsdas(asdas);
    const ok = baja >= 1.1 && !!v.semanas12;
    const detalle = [`ASDAS actual ${dec(asdas)} (actividad ${e.t}); ${baja >= 0 ? 'bajó ' + dec(baja) : 'subió ' + dec(-baja)} desde ${dec(previo)}.`];
    if (!v.semanas12) detalle.push('La respuesta se juzga tras al menos 12 semanas de tratamiento.');
    else if (ok) detalle.push('Mejoría clínicamente importante (1,1 o más): continuar si el reumatólogo es favorable.');
    else detalle.push('Sin mejoría de 1,1: replantear el diagnóstico y buscar comorbilidades (fibromialgia, depresión, osteoartritis); si la espondiloartritis activa se confirma, cambiar a otro biológico o a un inhibidor de JAK.');
    return { momento, ok, color: ok ? C_VERDE : (v.semanas12 ? C_ROJO : C_AMBAR),
      titulo: ok ? 'Continuar el tratamiento' : (v.semanas12 ? 'Respuesta insuficiente' : 'Aún pronto para juzgar'), detalle };
  }
  const basdai = num(v.basdai);
  if (asdas === null && basdai === null) return null;
  const faltan = [];
  if (!v.diagnostico) faltan.push('Diagnóstico clínico de espondiloartritis axial por el reumatólogo');
  if (!v.pcrElevada && !v.rmSij && !v.rxSacro) faltan.push('PCR elevada, inflamación en la resonancia de sacroilíacas o sacroiliitis radiográfica');
  if (!v.fracasoAine) faltan.push('Fracaso de al menos 2 AINE a dosis máxima durante 4 semanas en total, con tratamiento no farmacológico');
  if (v.periferica && !v.fracasoPeriferico) faltan.push('Forma periférica: además una infiltración (si procede) y sulfasalazina');
  let alta;
  const detalle = [];
  if (asdas !== null) {
    const e = estadoAsdas(asdas);
    alta = asdas >= 2.1;
    detalle.push(`ASDAS ${dec(asdas)}: actividad ${e.t}.`);
  } else {
    alta = basdai >= 4;
    detalle.push(`BASDAI ${dec(basdai)}: ${alta ? 'cumple el criterio alternativo (4 o más)' : 'por debajo de 4'}. Se prefiere el ASDAS.`);
  }
  if (!alta) faltan.push(asdas !== null ? 'ASDAS de 2,1 o más' : 'BASDAI de 4 o más');
  const ok = faltan.length === 0;
  if (ok) {
    detalle.push('Considerar un inhibidor del TNF o de la IL-17 (práctica actual) o un inhibidor de JAK, con la opinión favorable del reumatólogo.');
    if (v.uveitis || v.eii) detalle.push('Uveítis recurrente o enfermedad intestinal activa: preferir un anticuerpo monoclonal contra el TNF; con enfermedad intestinal activa, los inhibidores de la IL-17 están contraindicados.');
    else if (v.psoriasis) detalle.push('Psoriasis importante: puede preferirse un inhibidor de la IL-17.');
    detalle.push('Inhibidor de JAK: ser restrictivo por encima de 65 años, o de 50 con otro factor de riesgo cardiovascular.');
  }
  return {
    momento, ok, faltan, detalle,
    color: ok ? C_VINO : C_AZUL,
    titulo: ok ? 'Cumple los requisitos para escalar' : 'Aún no cumple los requisitos'
  };
}

export const calculators = [
  {
    key: 'asasAxSpA', title: 'Criterios ASAS de espondiloartritis axial', accent: C_VINO,
    subtitle: 'Brazo de imagen o brazo clínico',
    incompleteMsg: 'Indica la imagen de sacroilíacas y el HLA-B27.',
    fields: [
      { name: 'cronico', id: 'ea-as-cr', type: 'checkbox', label: 'Dolor lumbar de 3 meses o más' },
      { name: 'inicio45', id: 'ea-as-45', type: 'checkbox', label: 'Empezó antes de los 45 años' },
      { name: 'sacroiliitis', id: 'ea-as-si', type: 'select', label: 'Sacroiliitis en la imagen', options: [
        { value: '', label: 'Elige' },
        { value: 'rx', label: 'Radiográfica (Nueva York modificados)' },
        { value: 'rm', label: 'Activa en la resonancia' },
        { value: 'no', label: 'No hay' },
        { value: 'nd', label: 'No se conoce' }] },
      { name: 'hlab27', id: 'ea-as-hl', type: 'select', label: 'HLA-B27', options: [
        { value: '', label: 'Elige' },
        { value: 'pos', label: 'Positivo' },
        { value: 'neg', label: 'Negativo' },
        { value: 'nd', label: 'No se conoce' }] },
      { name: 'dolorInflamatorio', id: 'ea-as-di', type: 'checkbox', label: 'Dolor lumbar inflamatorio' },
      { name: 'artritis', id: 'ea-as-ar', type: 'checkbox', label: 'Artritis' },
      { name: 'entesitis', id: 'ea-as-en', type: 'checkbox', label: 'Entesitis del talón' },
      { name: 'uveitis', id: 'ea-as-uv', type: 'checkbox', label: 'Uveítis' },
      { name: 'dactilitis', id: 'ea-as-da', type: 'checkbox', label: 'Dactilitis' },
      { name: 'psoriasis', id: 'ea-as-ps', type: 'checkbox', label: 'Psoriasis' },
      { name: 'eii', id: 'ea-as-ei', type: 'checkbox', label: 'Enfermedad de Crohn o colitis' },
      { name: 'aine', id: 'ea-as-ai', type: 'checkbox', label: 'Buena respuesta a los AINE' },
      { name: 'familia', id: 'ea-as-fa', type: 'checkbox', label: 'Historia familiar de espondiloartritis' },
      { name: 'pcr', id: 'ea-as-pc', type: 'checkbox', label: 'PCR elevada' }
    ],
    compute: v => asasAxSpA(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('Criterios de clasificación para estudios: el diagnóstico lo hace el reumatólogo con la clínica, el laboratorio y la imagen, descartando otras causas. En la cohorte de validación: sensibilidad 82,9% y especificidad 84,4%.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'dolorInflamatorioAsas', title: 'Dolor lumbar inflamatorio (ASAS)', accent: C_AZUL,
    subtitle: '4 de 5 parámetros',
    incompleteMsg: 'Marca los datos presentes.',
    fields: [
      { name: 'cronico', id: 'ea-di-cr', type: 'checkbox', label: 'Dolor lumbar de 3 meses o más' },
      { name: 'ejercicio', id: 'ea-di-ej', type: 'checkbox', label: 'Mejora con el ejercicio' },
      { name: 'nocturno', id: 'ea-di-no', type: 'checkbox', label: 'Dolor nocturno' },
      { name: 'insidioso', id: 'ea-di-in', type: 'checkbox', label: 'Inicio insidioso' },
      { name: 'menor40', id: 'ea-di-40', type: 'checkbox', label: 'Inicio antes de los 40 años' },
      { name: 'reposo', id: 'ea-di-re', type: 'checkbox', label: 'No mejora con el reposo' }
    ],
    compute: v => dolorInflamatorioAsas(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('Con 4 de 5: sensibilidad 79,6% y especificidad 72,4% en la cohorte de validación. Cumplir los criterios de dolor inflamatorio no es tener espondiloartritis.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'biologicoAxSpA', title: 'ASDAS y requisitos para un biológico o un inhibidor de JAK', accent: C_VINO,
    subtitle: 'Espondiloartritis axial: ASAS-EULAR 2022',
    incompleteMsg: 'Escribe el ASDAS (o el BASDAI); para continuar, el ASDAS inicial y el actual.',
    fields: [
      { name: 'momento', id: 'ea-bi-mo', type: 'select', label: 'Qué decides', options: [
        { value: 'inicio', label: 'Si empezar un biológico o un inhibidor de JAK' },
        { value: 'continuar', label: 'Si continuar el que ya lleva' }] },
      { name: 'asdas', id: 'ea-bi-as', type: 'number', label: 'ASDAS actual (ya calculado)', row: 'ea-bi-1' },
      { name: 'basdai', id: 'ea-bi-ba', type: 'number', label: 'BASDAI (solo si no hay ASDAS)', row: 'ea-bi-1' },
      { name: 'diagnostico', id: 'ea-bi-dx', type: 'checkbox', label: 'Diagnóstico clínico por el reumatólogo' },
      { name: 'pcrElevada', id: 'ea-bi-pc', type: 'checkbox', label: 'PCR elevada atribuible a la enfermedad' },
      { name: 'rmSij', id: 'ea-bi-rm', type: 'checkbox', label: 'Inflamación en la resonancia de sacroilíacas' },
      { name: 'rxSacro', id: 'ea-bi-rx', type: 'checkbox', label: 'Sacroiliitis radiográfica' },
      { name: 'fracasoAine', id: 'ea-bi-ai', type: 'checkbox', label: 'Sin respuesta a 2 AINE a dosis máxima en 4 semanas' },
      { name: 'periferica', id: 'ea-bi-pe', type: 'checkbox', label: 'Predominan las manifestaciones periféricas' },
      { name: 'fracasoPeriferico', id: 'ea-bi-fp', type: 'checkbox', label: 'Ya recibió infiltración y sulfasalazina' },
      { name: 'uveitis', id: 'ea-bi-uv', type: 'checkbox', label: 'Uveítis recurrente' },
      { name: 'eii', id: 'ea-bi-ei', type: 'checkbox', label: 'Enfermedad inflamatoria intestinal activa' },
      { name: 'psoriasis', id: 'ea-bi-ps', type: 'checkbox', label: 'Psoriasis importante' },
      { name: 'asdasPrevio', id: 'ea-bi-ap', type: 'number', label: 'Para continuar: ASDAS al iniciar', row: 'ea-bi-2' },
      { name: 'semanas12', id: 'ea-bi-12', type: 'checkbox', label: 'Lleva 12 semanas o más con el fármaco' }
    ],
    compute: v => biologicoAxSpA(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.faltan && r.faltan.length) html += '<br>Falta:<br>' + lista(r.faltan);
      if (r.detalle.length) html += '<br><br>' + lista(r.detalle);
      return html + '<br><br>' + nota('ASDAS: menos de 1,3 inactiva; 1,3 a 2,1 baja; 2,1 a 3,5 alta; más de 3,5 muy alta. La herramienta no calcula el ASDAS. La decisión no se basa solo en un índice: hace falta la opinión del reumatólogo y la del paciente.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
