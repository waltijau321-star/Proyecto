// topics/vasculitis-sistemicas/calculators.js - Las tres herramientas del tema.
// Fuentes: [1] Chung 2021, guía ACR/VF de vasculitis asociada a ANCA; [2] Maz 2021, guía ACR/VF de
// arteritis de células gigantes y de Takayasu; [3] KDIGO 2021 de enfermedades glomerulares, capítulo 9.
//   - induccionAnca: tabla 1 de [1] ("Severe disease: Vasculitis with life- or organ-threatening
//     manifestations (e.g., alveolar hemorrhage, glomerulonephritis, central nervous system vasculitis,
//     mononeuritis multiplex, cardiac involvement, mesenteric ischemia, limb/digit ischemia)") y las
//     recomendaciones de inducción de las tablas 2 y 3. De [3]: práctica 9.3.1.2 (creatinina de más de
//     4 mg/dl: "Cyclophosphamide and glucocorticoids are preferred"), 9.3.1.8 (recambio plasmático
//     "for patients with SCr >5.7 mg/dl (500 mmol/l) requiring dialysis or with rapidly increasing SCr,
//     and in patients with diffuse alveolar hemorrhage who have hypoxemia") y 9.3.1.9 (anti-MBG). La
//     ACR no da recomendación para la MPA no grave, y la calculadora lo dice en lugar de inventarla.
//   - fiveFactorScore: los cinco factores de 1996 tal como los enumera [1]: "proteinuria >1 gm/day,
//     renal insufficiency with serum creatinine >1.58 mg/dl, gastrointestinal tract involvement,
//     cardiomyopathy, and central nervous system involvement". [1] no da mortalidad por puntuación:
//     no se inventa.
//   - arteritisCelulasGigantes: tablas 2 y 3 de [2], con las dosis de la tabla 1.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_MORADO = '#7a3b5c';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const coma = n => String(n).replace('.', ',');
const num = x => (x === '' || x === null || x === undefined || isNaN(Number(x))) ? null : Number(x);

/* ---------- Gravedad e inducción en la vasculitis ANCA ---------- */

const GRAVES = [
  ['hemorragia', 'Hemorragia alveolar'],
  ['gn', 'Glomerulonefritis'],
  ['snc', 'Vasculitis del sistema nervioso central'],
  ['mononeuritis', 'Mononeuritis múltiple'],
  ['cardiaca', 'Afectación cardíaca'],
  ['mesenterica', 'Isquemia mesentérica'],
  ['isquemia', 'Isquemia de un miembro o de los dedos']
];

export function induccionAnca(v) {
  if (!v.tipo) return null;
  const cr = num(v.creatinina);
  const graves = GRAVES.filter(([k]) => v[k]).map(([, t]) => t);
  const grave = graves.length > 0;
  const recs = [];
  const avisos = [];

  if (v.tipo === 'gpa' || v.tipo === 'mpa') {
    if (grave) {
      recs.push('Inducción: rituximab mejor que ciclofosfamida (ACR, condicional), siempre con glucocorticoide. Rituximab 375 mg/m² semanal 4 dosis o 1000 mg los días 1 y 15.');
      if (cr !== null && cr > 4) recs.push(`Creatinina de ${coma(cr)} mg/dl, más de 4: la KDIGO señala pocos datos del rituximab y prefiere ciclofosfamida con glucocorticoide; rituximab con 2 pulsos de ciclofosfamida es una alternativa.`);
      recs.push('Glucocorticoide: pulsos de metilprednisolona o prednisona oral a dosis alta, y esquema de dosis reducida mejor que el estándar (menos infecciones, misma eficacia).');
      if (v.antiMbg) {
        recs.push('Anticuerpos anti-MBG a la vez: añadir recambio plasmático (ACR y KDIGO).');
      } else {
        const kdigoRenal = cr !== null && cr > 5.7 && v.dialisis;
        const kdigoPulmon = v.hemorragia && v.hipoxemia;
        if (kdigoRenal || kdigoPulmon) {
          recs.push('Recambio plasmático: la KDIGO lo deja considerar' + (kdigoRenal ? ' con creatinina de más de 5,7 mg/dl que requiere diálisis o sube rápido' : '') + (kdigoRenal && kdigoPulmon ? ', y' : '') + (kdigoPulmon ? ' en la hemorragia alveolar difusa con hipoxemia' : '') + '. La ACR recomienda (condicional) no añadirlo de rutina en la glomerulonefritis ni en la hemorragia alveolar: las fuentes difieren.');
        } else if (v.gn) {
          recs.push('Recambio plasmático: la ACR recomienda no añadirlo de rutina en la glomerulonefritis activa; considerarlo si el riesgo de enfermedad renal terminal es alto y el paciente acepta más riesgo de infección.');
        }
      }
    } else if (v.tipo === 'gpa') {
      recs.push('GPA no grave: metotrexato (hasta 25 mg/semana) con glucocorticoide, mejor que ciclofosfamida, rituximab, glucocorticoide solo, azatioprina, micofenolato o trimetoprima-sulfametoxazol (todas condicionales).');
      recs.push('El rituximab puede preferirse con disfunción hepática o renal, recaídas repetidas con metotrexato o dudas sobre la adherencia.');
      avisos.push('El metotrexato se usa con cautela o se evita con insuficiencia renal moderada o grave (la guía no da un umbral).');
    } else {
      avisos.push('La guía ACR da recomendaciones para la GPA no grave, pero no para la MPA no grave: no hay una pauta específica que aplicar, y la decisión se toma con un centro experto.');
    }
    if (grave) recs.push('Profilaxis de Pneumocystis con rituximab o ciclofosfamida (condicional): durante la ciclofosfamida y hasta 6 meses después del rituximab.');
  }

  if (v.tipo === 'egpa') {
    if (grave) {
      recs.push('EGPA grave: pulsos o glucocorticoide oral a dosis alta con ciclofosfamida o rituximab, mejor que mepolizumab.');
      if (v.cardiaca) recs.push('Afectación cardíaca activa: se prefiere la ciclofosfamida, por la experiencia y porque la miocardiopatía es el principal factor de muerte.');
      else if (v.ancaPos || v.gn) recs.push('ANCA positivos o glomerulonefritis: el rituximab puede considerarse (también tras ciclofosfamida previa o con riesgo de toxicidad gonadal).');
      recs.push('Profilaxis de Pneumocystis con ciclofosfamida o rituximab (condicional).');
    } else {
      recs.push('EGPA no grave: mepolizumab (300 mg subcutáneo cada 4 semanas) con glucocorticoide, mejor que metotrexato, azatioprina o micofenolato con glucocorticoide.');
      recs.push('Si se elige otro: metotrexato, azatioprina o micofenolato con glucocorticoide, mejor que glucocorticoide solo y mejor que ciclofosfamida o rituximab.');
    }
    recs.push('Ecocardiograma al diagnóstico a todos, aunque no tengan síntomas cardíacos.');
  }

  return {
    grave,
    graves,
    color: grave ? C_ROJO : C_AMBAR,
    titulo: grave ? 'Enfermedad grave: amenaza la vida o un órgano' : 'Enfermedad no grave',
    recs,
    avisos
  };
}

/* ---------- Five-Factor Score de 1996 ---------- */

const FFS = [
  ['proteinuria', 'Proteinuria de más de 1 g/día'],
  ['creatinina', 'Creatinina de más de 1,58 mg/dl'],
  ['digestivo', 'Afectación del tubo digestivo'],
  ['miocardiopatia', 'Miocardiopatía'],
  ['snc', 'Afectación del sistema nervioso central']
];

export function fiveFactorScore(v) {
  const presentes = FFS.filter(([k]) => v[k]).map(([, t]) => t);
  const n = presentes.length;
  return {
    puntos: n,
    presentes,
    color: n === 0 ? C_VERDE : n === 1 ? C_AMBAR : C_ROJO,
    titulo: `Five-Factor Score de 1996: ${n} punto${n === 1 ? '' : 's'}`
  };
}

/* ---------- Arteritis de células gigantes: biopsia y tratamiento inicial ---------- */

export function arteritisCelulasGigantes(v) {
  if (!v.situacion) return null;
  const recs = [];
  const avisos = [];
  let titulo;
  let color = C_MORADO;

  if (v.situacion === 'debut') {
    if (v.amenazaVisual) {
      titulo = 'Amenaza visual: pulsos de metilprednisolona';
      color = C_ROJO;
      recs.push('Pulsos de metilprednisolona (500 a 1000 mg/día de 3 a 5 días) mejor que prednisona oral a dosis alta (condicional; los estudios son contradictorios). Sin esperar la biopsia.');
    } else {
      titulo = 'Sin amenaza visual: prednisona oral a dosis alta';
      recs.push('Prednisona oral a dosis alta (1 mg/kg/día, hasta 80 mg) mejor que pulsos intravenosos y mejor que dosis moderada, en toma diaria y no en días alternos; bajar en semanas a meses.');
      if (v.riesgoToxicidad) recs.push('Con riesgo importante de toxicidad por glucocorticoide y bajo riesgo de pérdida visual, la dosis moderada (0,5 mg/kg/día, de 10 a 40 mg) es una opción.');
    }
    recs.push('Tocilizumab con glucocorticoide oral mejor que glucocorticoide solo (condicional); metotrexato o glucocorticoide solo son alternativas, y abatacept si estos fallan.');
    if (v.extracraneal) recs.push('Afectación extracraneal de grandes vasos activa: glucocorticoide con un inmunosupresor no glucocorticoide (tocilizumab, o metotrexato si no puede usarlo).');
    if (v.estenosisCritica) recs.push('Estenosis crítica o que limita el flujo en las carótidas o las vertebrales: añadir aspirina.');
    recs.push('Biopsia de la arteria temporal: unilateral al principio, de más de 1 cm, dentro de las 2 semanas de empezar el glucocorticoide. Si es negativa, imagen de los grandes vasos con la valoración clínica.');
    recs.push('Al diagnóstico, angio-TC o angio-RM de cuello, tórax, abdomen y pelvis para buscar afectación de grandes vasos.');
    avisos.push('No usar estatinas para tratar la arteritis: si están indicadas, es por el riesgo cardiovascular.');
  }

  if (v.situacion === 'recaida') {
    titulo = 'Recaída de la arteritis de células gigantes';
    if (v.isquemiaCraneal) {
      color = C_ROJO;
      recs.push('Recaída con isquemia craneal: añadir un inmunosupresor no glucocorticoide y subir el glucocorticoide, mejor que subir solo el glucocorticoide; tocilizumab mejor que metotrexato.');
    } else if (v.soloPolimialgia) {
      recs.push('Recaída con síntomas de polimialgia reumática: puede controlarse subiendo solo el glucocorticoide.');
    }
    if (v.dosisModAlta && !v.isquemiaCraneal) recs.push('Recaída con dosis moderadas o altas de glucocorticoide: añadir un inmunosupresor no glucocorticoide, porque difícilmente se podrá bajar a dosis bajas.');
    if (!recs.length) avisos.push('La guía no da una recomendación específica para una recaída sin isquemia craneal, sin polimialgia aislada y con dosis baja de glucocorticoide: se decide caso por caso.');
    if (v.estenosisCritica) recs.push('Estenosis crítica o que limita el flujo en las carótidas o las vertebrales: añadir aspirina.');
  }

  if (v.situacion === 'reactantes') {
    titulo = 'Solo suben la VSG o la PCR';
    color = C_VERDE;
    recs.push('Sin otros signos de actividad, observar y vigilar sin escalar la inmunosupresión (condicional): los reactantes son inespecíficos. Puede justificar valoraciones clínicas o de imagen más frecuentes.');
  }

  return { titulo, color, recs, avisos };
}

export const calculators = [
  {
    key: 'induccionAnca', title: 'Gravedad e inducción en la vasculitis ANCA', accent: C_ROJO,
    subtitle: 'GPA, MPA y EGPA. ACR/VF 2021 y KDIGO 2021',
    incompleteMsg: 'Elige el tipo de vasculitis.',
    fields: [
      { name: 'tipo', id: 'va-in-ti', type: 'select', label: 'Tipo de vasculitis', options: [
        { value: '', label: 'Elige' },
        { value: 'gpa', label: 'Granulomatosis con poliangitis (GPA)' },
        { value: 'mpa', label: 'Poliangitis microscópica (MPA)' },
        { value: 'egpa', label: 'Granulomatosis eosinofílica con poliangitis (EGPA)' }] },
      { type: 'note', text: 'MANIFESTACIONES QUE LA HACEN GRAVE' },
      { name: 'hemorragia', id: 'va-in-ha', type: 'checkbox', label: 'Hemorragia alveolar' },
      { name: 'gn', id: 'va-in-gn', type: 'checkbox', label: 'Glomerulonefritis' },
      { name: 'snc', id: 'va-in-sn', type: 'checkbox', label: 'Vasculitis del sistema nervioso central' },
      { name: 'mononeuritis', id: 'va-in-mn', type: 'checkbox', label: 'Mononeuritis múltiple' },
      { name: 'cardiaca', id: 'va-in-ca', type: 'checkbox', label: 'Afectación cardíaca' },
      { name: 'mesenterica', id: 'va-in-me', type: 'checkbox', label: 'Isquemia mesentérica' },
      { name: 'isquemia', id: 'va-in-is', type: 'checkbox', label: 'Isquemia de un miembro o de los dedos' },
      { type: 'note', text: 'PARA DECIDIR EL FÁRMACO Y EL RECAMBIO PLASMÁTICO' },
      { name: 'creatinina', id: 'va-in-cr', type: 'number', label: 'Creatinina sérica (mg/dl), opcional', required: false },
      { name: 'dialisis', id: 'va-in-di', type: 'checkbox', label: 'Requiere diálisis o la creatinina sube rápido' },
      { name: 'hipoxemia', id: 'va-in-hx', type: 'checkbox', label: 'Hipoxemia con la hemorragia alveolar' },
      { name: 'antiMbg', id: 'va-in-mb', type: 'checkbox', label: 'Anticuerpos anti-MBG positivos a la vez' },
      { name: 'ancaPos', id: 'va-in-ap', type: 'checkbox', label: 'ANCA positivos (en la EGPA)' }
    ],
    compute: v => induccionAnca(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.graves.length) html += '<br>' + nota('Por: ' + r.graves.join(', ').toLowerCase() + '.');
      else html += '<br>' + nota('Sin manifestaciones que amenacen la vida o un órgano (por ejemplo, rinosinusitis, asma, síntomas generales leves, piel no complicada, artritis leve).');
      if (r.recs.length) html += '<br><br>' + lista(r.recs);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Todas las recomendaciones de la ACR para la vasculitis ANCA son condicionales: se decide con el paciente. No esperar la biopsia para tratar a quien tiene clínica compatible y ANCA anti-MPO o anti-PR3.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'fiveFactorScore', title: 'Five-Factor Score de 1996', accent: C_AMBAR,
    subtitle: 'Gravedad de la EGPA (ACR/VF 2021)',
    incompleteMsg: 'Marca los factores presentes.',
    fields: [
      { name: 'proteinuria', id: 'va-ff-pr', type: 'checkbox', label: 'Proteinuria de más de 1 g/día' },
      { name: 'creatinina', id: 'va-ff-cr', type: 'checkbox', label: 'Creatinina sérica de más de 1,58 mg/dl' },
      { name: 'digestivo', id: 'va-ff-di', type: 'checkbox', label: 'Afectación del tubo digestivo' },
      { name: 'miocardiopatia', id: 'va-ff-mi', type: 'checkbox', label: 'Miocardiopatía' },
      { name: 'snc', id: 'va-ff-sn', type: 'checkbox', label: 'Afectación del sistema nervioso central' }
    ],
    compute: v => fiveFactorScore(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.presentes.length) html += '<br>' + lista(r.presentes);
      html += '<br><br>' + (r.puntos > 0
        ? 'Cada componente es un marcador de enfermedad grave que pide un tratamiento más intensivo. Más puntos, peor pronóstico.'
        : 'Ningún componente presente. La gravedad se decide además por las manifestaciones que amenazan la vida o un órgano.');
      return html + '<br><br>' + nota('Es sobre todo una herramienta pronóstica; la ACR recomienda usarlo para guiar el tratamiento (condicional), aunque su aplicación a los fármacos nuevos no se conoce. La versión de 2011 añade la afectación otorrinolaringológica y la edad de más de 65 años.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'arteritisCelulasGigantes', title: 'Arteritis de células gigantes: biopsia y tratamiento', accent: C_MORADO,
    subtitle: 'Debut, recaída o reactantes elevados. ACR/VF 2021',
    incompleteMsg: 'Elige la situación.',
    fields: [
      { name: 'situacion', id: 'va-ac-si', type: 'select', label: 'Situación', options: [
        { value: '', label: 'Elige' },
        { value: 'debut', label: 'Diagnóstico reciente o sospecha' },
        { value: 'recaida', label: 'Recaída' },
        { value: 'reactantes', label: 'En remisión, solo suben la VSG o la PCR' }] },
      { type: 'note', text: 'EN EL DEBUT' },
      { name: 'amenazaVisual', id: 'va-ac-av', type: 'checkbox', label: 'Amenaza de pérdida visual' },
      { name: 'riesgoToxicidad', id: 'va-ac-rt', type: 'checkbox', label: 'Riesgo importante de toxicidad por glucocorticoide' },
      { name: 'extracraneal', id: 'va-ac-ex', type: 'checkbox', label: 'Afectación extracraneal de grandes vasos activa' },
      { type: 'note', text: 'EN LA RECAÍDA' },
      { name: 'isquemiaCraneal', id: 'va-ac-ic', type: 'checkbox', label: 'Con isquemia craneal (amaurosis fugaz, pérdida visual, ictus)' },
      { name: 'soloPolimialgia', id: 'va-ac-pm', type: 'checkbox', label: 'Solo síntomas de polimialgia reumática' },
      { name: 'dosisModAlta', id: 'va-ac-dm', type: 'checkbox', label: 'Recayó con dosis moderadas o altas de glucocorticoide' },
      { type: 'note', text: 'EN AMBOS' },
      { name: 'estenosisCritica', id: 'va-ac-ec', type: 'checkbox', label: 'Estenosis crítica de carótidas o vertebrales' }
    ],
    compute: v => arteritisCelulasGigantes(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.recs.length) html += '<br>' + lista(r.recs);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Vigilancia clínica de por vida en la remisión aparente (recomendación fuerte). La ACR prefiere la biopsia a la ecografía y a la RM craneales, pero en centros entrenados la ecografía es útil y complementaria.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
