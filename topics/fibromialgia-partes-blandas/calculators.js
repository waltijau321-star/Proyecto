// topics/fibromialgia-partes-blandas/calculators.js - Criterios de fibromialgia de 2016.
// Fuentes: [2] Wolfe 2019 (J Rheumatol), texto de los criterios de 2016, composición de la SSS y del PSD, y el
// corte de PSD 15 o más; [4] Fitzcharles 2012 (BMC Musculoskelet Disord), las 19 áreas del WPI y las preguntas de
// la SSS.
//   - fibromialgia2016: WPI (0 a 19) por las áreas marcadas, SSS (0 a 12) = fatiga + despertar cansado + síntomas
//     cognitivos (0 a 3 cada uno) + cefalea + dolor o cólico abdominal bajo + depresión (0 o 1 cada uno),
//     PSD = WPI + SSS. Cumple si (WPI >= 7 y SSS >= 5) o (WPI 4 a 6 y SSS >= 9), con dolor generalizado (4 de 5
//     regiones, sin mandíbula, tórax ni abdomen) y síntomas de 3 meses o más. Las cinco regiones no se derivan de
//     las áreas porque su agrupación no está en las fuentes abiertas leídas: se pregunta directamente.

const C_VINO = '#7a3b4f';
const C_AZUL = '#3d6470';
const C_AMBAR = '#8a6a2e';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;

export const AREAS = [
  ['hombroI', 'Cintura escapular izquierda'], ['hombroD', 'Cintura escapular derecha'],
  ['brazoI', 'Brazo izquierdo'], ['brazoD', 'Brazo derecho'],
  ['antebrazoI', 'Antebrazo izquierdo'], ['antebrazoD', 'Antebrazo derecho'],
  ['caderaI', 'Cadera izquierda'], ['caderaD', 'Cadera derecha'],
  ['musloI', 'Muslo izquierdo'], ['musloD', 'Muslo derecho'],
  ['piernaI', 'Pierna izquierda'], ['piernaD', 'Pierna derecha'],
  ['mandibulaI', 'Mandíbula izquierda'], ['mandibulaD', 'Mandíbula derecha'],
  ['torax', 'Tórax'], ['abdomen', 'Abdomen'],
  ['espaldaAlta', 'Espalda alta'], ['espaldaBaja', 'Espalda baja'], ['cuello', 'Cuello']
];

const SEV = [['fatiga', 'Fatiga'], ['sueno', 'Despertar cansado'], ['cognitivo', 'Dificultad para pensar o recordar']];
const SOM = [['cefalea', 'Cefalea'], ['abdominal', 'Dolor o cólico abdominal bajo'], ['depresion', 'Depresión']];

const sel = x => (x === '' || x === undefined || x === null) ? null : Number(x);

export function fibromialgia2016(v) {
  const sev = SEV.map(([k]) => sel(v[k]));
  if (sev.some(x => x === null || isNaN(x))) return null;
  const wpi = AREAS.filter(([k]) => v[k]).length;
  const ssS = sev.reduce((a, b) => a + b, 0) + SOM.filter(([k]) => v[k]).length;
  const psd = wpi + ssS;
  const umbral = (wpi >= 7 && ssS >= 5) || (wpi >= 4 && wpi <= 6 && ssS >= 9);
  const generalizado = !!v.generalizado;
  const tresMeses = !!v.tresMeses;
  const cumple = umbral && generalizado && tresMeses;
  const detalle = [`WPI ${wpi} de 19; SSS ${ssS} de 12; PSD ${psd} de 31.`];
  if (!umbral) {
    if (wpi >= 7) detalle.push(`Falta SSS de 5 o más (tiene ${ssS}).`);
    else if (wpi >= 4) detalle.push(`Con WPI de 4 a 6 hace falta SSS de 9 o más (tiene ${ssS}).`);
    else detalle.push('Con WPI menor de 4 no se cumple el umbral, sea cual sea la SSS.');
  }
  if (!generalizado) detalle.push('Falta el dolor generalizado: en al menos 4 de 5 regiones, sin contar mandíbula, tórax ni abdomen.');
  if (!tresMeses) detalle.push('Faltan síntomas presentes en general durante al menos 3 meses.');
  if (!cumple && psd >= 12) detalle.push('Aunque no cumpla, un PSD así refleja una carga de síntomas importante.');
  return {
    wpi, sss: ssS, psd, umbral, cumple,
    color: cumple ? C_VINO : (umbral ? C_AMBAR : C_AZUL),
    titulo: cumple ? 'Cumple los criterios de fibromialgia de 2016' : 'No cumple los criterios de 2016',
    detalle
  };
}

const opciones03 = [
  { value: '', label: 'Elige' },
  { value: '0', label: '0: sin problema' },
  { value: '1', label: '1: leve o intermitente' },
  { value: '2', label: '2: moderado, frecuente' },
  { value: '3', label: '3: grave, continuo, altera la vida' }
];

export const calculators = [
  {
    key: 'fibromialgia2016', title: 'Criterios de fibromialgia de 2016', accent: C_VINO,
    subtitle: 'WPI, SSS y escala de malestar polisintomático',
    incompleteMsg: 'Puntúa fatiga, despertar cansado y síntomas cognitivos de 0 a 3.',
    fields: [
      { type: 'note', text: 'Áreas con dolor en los últimos 7 días (WPI):' },
      ...AREAS.map(([k, t], i) => ({ name: k, id: 'fm-' + k, type: 'checkbox', label: t, row: 'fm-a' + Math.floor(i / 2) })),
      { type: 'note', text: 'Gravedad en la última semana (SSS):' },
      ...SEV.map(([k, t]) => ({ name: k, id: 'fm-' + k, type: 'select', label: t, options: opciones03 })),
      { type: 'note', text: 'En los últimos 6 meses:' },
      ...SOM.map(([k, t]) => ({ name: k, id: 'fm-' + k, type: 'checkbox', label: t })),
      { name: 'generalizado', id: 'fm-gen', type: 'checkbox', label: 'Dolor en al menos 4 de 5 regiones (sin mandíbula, tórax ni abdomen)' },
      { name: 'tresMeses', id: 'fm-3m', type: 'checkbox', label: 'Síntomas presentes en general 3 meses o más' }
    ],
    compute: v => fibromialgia2016(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('Umbral: WPI de 7 o más y SSS de 5 o más, o WPI de 4 a 6 y SSS de 9 o más. El diagnóstico es válido aunque haya otras enfermedades y no excluye ninguna. El PSD mide la gravedad: un PSD de 15 o más fue el corte que mejor separó a quienes cumplían los criterios.');
    },
    fragment: r => `${r.titulo} (PSD ${r.psd})`
  }
];

export default { calculators };
