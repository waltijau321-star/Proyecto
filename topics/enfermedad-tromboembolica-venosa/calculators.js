// topics/enfermedad-tromboembolica-venosa/calculators.js - Las seis herramientas del tema de
// enfermedad tromboembolica venosa.
//   - sospechaTep: Wells y PERC de la Tabla 3 de la AHA/ACC 2026 (Creager, Circulation 2026;153), y
//     el dimero D ajustado por edad y el YEARS de su Tabla de recomendaciones 3.1.1. NO incluye la
//     escala de Ginebra: es el material adaptado de Klok 2008 (JAMA) que lleva la clausula contra la
//     mineria de texto y la IA (ver content.js).
//   - gravedadTep: PESI y sPESI de la Tabla 6 de la AHA/ACC 2026.
//   - categoriaTep: categorias clinicas A a E de la Figura 2 (leida como imagen) y manejo de la
//     Figura 3 (leida como imagen) de la AHA/ACC 2026.
//   - anticoagulanteTev: AHA/ACC 2026, 4.2.1 y 5.2, y CHEST 2021 (Stevens, Chest 2021;160:e545),
//     recomendaciones 15 a 17. Las pautas de inicio estan en la sinopsis de la seccion 5.2 de la AHA.
//   - duracionTev: AHA/ACC 2026, 5.2 y Tabla 9 (leida como imagen), y CHEST 2021, 21 a 28.
//   - trombosisSuperficial: CHEST 2021, 18 a 20, y SVS/AVF/AVLS 2023 parte II (Gloviczki, J Vasc Surg
//     Venous Lymphat Disord 2024;12:101670), 12.1.1 a 12.1.4.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const coma = n => String(n).replace('.', ',');

// Puntos del Wells para TEP (Tabla 3 de la AHA/ACC 2026).
export function wellsTep(v) {
  return (v.tvp ? 3 : 0) + (v.tepProbable ? 3 : 0) + (v.fc > 100 ? 1.5 : 0) + (v.inmovilizacion ? 1.5 : 0)
    + (v.previo ? 1.5 : 0) + (v.hemoptisis ? 1 : 0) + (v.cancer ? 1 : 0);
}

// PESI (Tabla 6): edad en anos mas los puntos de cada factor. Clases I a V.
export function pesi(v) {
  const p = v.edad + (v.sexo === 'm' ? 10 : 0) + (v.cancer ? 30 : 0) + (v.icc ? 10 : 0) + (v.pulmonar ? 10 : 0)
    + (v.fc110 ? 20 : 0) + (v.pas100 ? 30 : 0) + (v.fr30 ? 20 : 0) + (v.temp36 ? 20 : 0) + (v.mental ? 60 : 0)
    + (v.sat90 ? 20 : 0);
  const clase = p <= 65 ? 'I' : p <= 85 ? 'II' : p <= 105 ? 'III' : p <= 125 ? 'IV' : 'V';
  return { p, clase };
}
export function spesi(v) {
  return (v.edad > 80 ? 1 : 0) + (v.cancer ? 1 : 0) + (v.icc || v.pulmonar ? 1 : 0) + (v.pas100 ? 1 : 0)
    + (v.fc110 ? 1 : 0) + (v.sat90 ? 1 : 0);
}

// Categoria AHA/ACC 2026 por el indicador mas grave (Figura 2).
export function categoriaTep(v) {
  if (v.refractario) return 'E2';
  if (v.chocoPersistente) return 'E1';
  if (v.hipoperfusion) return 'D2';
  if (v.hipotTransitoria) return 'D1';
  if (v.sintomatico === 'no') return 'A';
  if (v.gravedad === 'baja') return v.subsegmentario ? 'B1' : 'B2';
  if (v.vd && v.biomarcador) return 'C3';
  if (v.vd || v.biomarcador) return 'C2';
  return 'C1';
}

const MANEJO = {
  A: ['Anticoagulante directo (1).', 'Hestia, PESI o sPESI para el riesgo a corto plazo (1).', 'Valorar el tratamiento ambulatorio con una herramienta de decisión (2a).'],
  B: ['Anticoagulante directo (1).', 'Hestia, PESI o sPESI para el riesgo a corto plazo (1).', 'Tratamiento ambulatorio razonable en pacientes seleccionados (2a), con el anticoagulante en la mano y seguimiento rápido.'],
  C: ['Heparina de bajo peso molecular, mejor que no fraccionada (1 B-R).', 'Al menos un biomarcador cardiaco (1), lactato (1) e imagen del VD, mejor con ecocardiograma (1).', 'Una escala validada para identificar al de mayor riesgo (2a) y el equipo de respuesta al TEP (1).'],
  D1: ['Heparina de bajo peso molecular (1), lactato (1), imagen del VD (1) y equipo de respuesta al TEP (1).', 'Si se sospecha precarga baja, puede considerarse una carga de líquidos (2b).', 'Trombólisis sistémica con riesgo hemorrágico aceptable, catéter o trombectomía en casos seleccionados (2b).'],
  D2: ['Heparina de bajo peso molecular (1), lactato (1), imagen del VD (1) y equipo de respuesta al TEP (1).', 'Buscar el choque normotenso (2a) y, si hay choque, vasopresores o inotrópicos (1).', 'Trombólisis sistémica con riesgo hemorrágico aceptable, catéter o trombectomía en casos seleccionados (2b).'],
  E1: ['Heparina de bajo peso molecular (1), vasopresores o inotrópicos (1), lactato (1), imagen del VD (1) y equipo de respuesta al TEP (1).', 'Trombólisis sistémica si el riesgo hemorrágico es aceptable, trombólisis por catéter, trombectomía mecánica o embolectomía quirúrgica (2a).', 'No trasladar antes de estabilizar (3: daño).'],
  E2: ['Heparina de bajo peso molecular o no fraccionada (1), vasopresores o inotrópicos (1) y equipo de respuesta al TEP (1).', 'Trombólisis sistémica si el riesgo hemorrágico es aceptable (2a), o ECMO venoarterial si hay recursos (2a).', 'No trasladar antes de estabilizar (3: daño).']
};

export const calculators = [
  {
    key: 'sospechaTep', title: 'Sospecha de TEP: Wells, PERC y dímero D', accent: '#355c7d',
    subtitle: '¿Hace falta una prueba de imagen? Según la AHA/ACC 2026',
    incompleteMsg: 'Escribe la edad y la frecuencia cardiaca.',
    fields: [
      { name: 'edad', id: 'tev-sp-ed', type: 'number', step: '1', label: 'Edad (años)', placeholder: 'ej. 46', row: 'r1' },
      { name: 'fc', id: 'tev-sp-fc', type: 'number', step: '1', label: 'Frecuencia cardiaca (lpm)', placeholder: 'ej. 104', row: 'r1' },
      { type: 'note', text: 'WELLS' },
      { name: 'tvp', id: 'tev-sp-tv', type: 'checkbox', label: 'Signos clínicos de TVP: pierna hinchada y dolorosa a la palpación (3)' },
      { name: 'tepProbable', id: 'tev-sp-tp', type: 'checkbox', label: 'El TEP es más probable que otros diagnósticos (3)' },
      { name: 'inmovilizacion', id: 'tev-sp-in', type: 'checkbox', label: 'Inmovilización de 3 días o más, o cirugía en las 4 semanas previas (1,5)' },
      { name: 'previo', id: 'tev-sp-pr', type: 'checkbox', label: 'TVP o TEP previos (1,5)' },
      { name: 'hemoptisis', id: 'tev-sp-he', type: 'checkbox', label: 'Hemoptisis (1)' },
      { name: 'cancer', id: 'tev-sp-ca', type: 'checkbox', label: 'Cáncer (1)' },
      { type: 'note', text: 'PERC (solo cuenta si el Wells es menor de 2)' },
      { name: 'sat95', id: 'tev-sp-sa', type: 'checkbox', label: 'Saturación de 95% o más' },
      { name: 'estrogenos', id: 'tev-sp-es', type: 'checkbox', label: 'Toma estrógenos' },
      { name: 'edema', id: 'tev-sp-ed2', type: 'checkbox', label: 'Edema unilateral de la pierna' },
      { name: 'cirugiaTrauma', id: 'tev-sp-ct', type: 'checkbox', label: 'Cirugía o traumatismo con ingreso en las 4 semanas previas' },
      { type: 'note', text: 'DÍMERO D' },
      { name: 'dimero', id: 'tev-sp-dd', type: 'number', step: '1', label: 'Dímero D en µg/L FEU, si se conoce', placeholder: 'ej. 620', required: false },
      { name: 'anticoagulado', id: 'tev-sp-ac', type: 'checkbox', label: 'Ya está anticoagulado' }
    ],
    compute(v) {
      if (v.edad === null || v.edad === undefined || v.fc === null || v.fc === undefined) return null;
      if (v.edad < 18 || v.edad > 120 || v.fc < 20 || v.fc > 250) return { error: 'Revisa la edad (18 a 120) y la frecuencia (20 a 250).' };
      const w = wellsTep(v);
      const nivel = w < 2 ? 'baja' : w <= 6 ? 'moderada' : 'alta';
      const dos = w > 4 ? 'TEP probable' : 'TEP improbable';
      const pasos = [];
      let color = C_AZUL;
      let perc = null;
      if (w < 2) {
        const cumple = v.edad < 50 && v.fc < 100 && v.sat95 && !v.hemoptisis && !v.estrogenos && !v.previo && !v.edema && !v.cirugiaTrauma;
        perc = cumple;
        if (cumple) {
          color = C_VERDE;
          pasos.push('PERC negativo: cumple los ocho criterios. La probabilidad de TEP es baja y no hacen falta más pruebas.');
        } else {
          pasos.push('PERC positivo: falla al menos un criterio, así que hay que seguir con el dímero D.');
        }
      }
      const criteriosYears = (v.tvp ? 1 : 0) + (v.hemoptisis ? 1 : 0) + (v.tepProbable ? 1 : 0);
      const corteEdad = v.edad > 50 ? v.edad * 10 : 500;
      const corteYears = criteriosYears >= 1 ? 500 : 1000;
      if (nivel === 'alta') {
        color = C_ROJO;
        pasos.push('Probabilidad alta: imagen directa, sin dímero D (1 A). Angio-TC pulmonar como prueba de elección (1 B-R).');
      } else if (perc !== true) {
        if (v.anticoagulado) {
          color = C_AMBAR;
          pasos.push('Ya está anticoagulado: los estudios del dímero D ajustado por edad y del YEARS excluyeron a estos pacientes, así que no deben usarse para descartar.');
        } else if (v.dimero === null || v.dimero === undefined) {
          pasos.push(`Pide un dímero D. Corte ajustado por edad: ${corteEdad} µg/L. Corte YEARS: ${corteYears} µg/L (${criteriosYears} criterio${criteriosYears === 1 ? '' : 's'} YEARS).`);
        } else if (v.dimero < corteEdad || v.dimero < corteYears) {
          color = C_VERDE;
          const por = [v.dimero < corteEdad && `del corte ajustado por edad (${corteEdad})`, v.dimero < corteYears && `del corte YEARS (${corteYears})`].filter(Boolean).join(' y ');
          pasos.push(`Dímero D de ${v.dimero} µg/L, por debajo ${por}: el TEP queda excluido sin imagen (2a B-R).`);
        } else {
          color = C_ROJO;
          pasos.push(`Dímero D de ${v.dimero} µg/L, por encima del corte ajustado por edad (${corteEdad}) y del YEARS (${corteYears}): imagen (1 A), con angio-TC como prueba de elección.`);
        }
      }
      return { w, nivel, dos, pasos, color, criteriosYears };
    },
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      return `<strong style="color:${r.color};font-size:14.5px;">Wells ${coma(r.w)}: probabilidad ${r.nivel} (${r.dos}).</strong><br>` + lista(r.pasos)
        + '<br><br>' + nota('Wells en tres niveles: baja por debajo de 2, moderada de 2 a 6, alta por encima de 6; en dos, probable con más de 4. El dímero D se interpreta en ensayos con unidades de fibrinógeno equivalente; en entornos de prevalencia alta estas estrategias podrían dejar pasar algún TEP.');
    },
    fragment: r => r.error ? 'Datos no válidos' : `Wells ${coma(r.w)} (${r.nivel})`
  },

  {
    key: 'gravedadTep', title: 'PESI y sPESI', accent: '#2e5c7a',
    subtitle: 'Gravedad del TEP: separa la categoría B de la C',
    incompleteMsg: 'Escribe la edad.',
    fields: [
      { name: 'edad', id: 'tev-gr-ed', type: 'number', step: '1', label: 'Edad (años)', placeholder: 'ej. 72', row: 'r1' },
      { name: 'sexo', id: 'tev-gr-sx', type: 'select', label: 'Sexo', row: 'r1', options: [
        { value: 'f', label: 'Mujer' }, { value: 'm', label: 'Varón' }] },
      { type: 'note', text: 'ANTECEDENTES' },
      { name: 'cancer', id: 'tev-gr-ca', type: 'checkbox', label: 'Cáncer' },
      { name: 'icc', id: 'tev-gr-ic', type: 'checkbox', label: 'Insuficiencia cardiaca' },
      { name: 'pulmonar', id: 'tev-gr-pu', type: 'checkbox', label: 'Enfermedad pulmonar crónica' },
      { type: 'note', text: 'AL LLEGAR' },
      { name: 'fc110', id: 'tev-gr-fc', type: 'checkbox', label: 'Frecuencia cardiaca de 110 o más' },
      { name: 'pas100', id: 'tev-gr-pa', type: 'checkbox', label: 'Sistólica por debajo de 100 mmHg' },
      { name: 'fr30', id: 'tev-gr-fr', type: 'checkbox', label: 'Frecuencia respiratoria de 30 o más (solo PESI)' },
      { name: 'temp36', id: 'tev-gr-te', type: 'checkbox', label: 'Temperatura por debajo de 36 °C (solo PESI)' },
      { name: 'mental', id: 'tev-gr-me', type: 'checkbox', label: 'Alteración del estado mental (solo PESI)' },
      { name: 'sat90', id: 'tev-gr-sa', type: 'checkbox', label: 'Saturación por debajo de 90%' }
    ],
    compute(v) {
      if (v.edad === null || v.edad === undefined) return null;
      if (v.edad < 18 || v.edad > 120) return { error: 'Revisa la edad (18 a 120).' };
      const { p, clase } = pesi(v);
      const s = spesi(v);
      return { p, clase, s, pesiBaja: p <= 85, spesiBaja: s === 0 };
    },
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      const baja = r.pesiBaja && r.spesiBaja;
      const discrepan = r.pesiBaja !== r.spesiBaja;
      let s = `<strong style="color:${baja ? C_VERDE : discrepan ? C_AMBAR : C_ROJO};font-size:14.5px;">PESI ${r.p} (clase ${r.clase}) y sPESI ${r.s}.</strong><br>`;
      s += lista([
        r.pesiBaja ? 'PESI de 85 o menos: gravedad baja.' : 'PESI de más de 85: gravedad elevada.',
        r.spesiBaja ? 'sPESI de 0: gravedad baja.' : 'sPESI de 1 o más: gravedad elevada.'
      ]);
      if (baja) s += '<br><br>Con gravedad baja y síntomas, es la categoría B: anticoagulante directo, y el tratamiento ambulatorio es razonable en pacientes seleccionados (2a).';
      else if (discrepan) s += '<br><br>Las dos escalas discrepan. La AHA/ACC admite cualquiera de ellas (y el Bova) para separar la B de la C, pero no dice cuál manda cuando no coinciden: decide con el juicio clínico y los demás datos del paciente.';
      else s += '<br><br>Con gravedad elevada es la categoría C o más: biomarcador cardiaco, lactato e imagen del VD (1).';
      s += '<br><br>' + nota('Clases del PESI: I hasta 65, II de 66 a 85, III de 86 a 105, IV de 106 a 125, V de 126 o más. Las escalas aciertan sobre todo al identificar el bajo riesgo; ninguna predice con fuerza quién se deteriorará.');
      return s;
    },
    fragment: r => r.error ? 'Edad no válida' : `PESI ${r.p} (clase ${r.clase}), sPESI ${r.s}`
  },

  {
    key: 'categoriaTep', title: 'Categoría clínica del TEP agudo', accent: '#8c2e2e',
    subtitle: 'Clasificación A a E de la AHA/ACC 2026 y lo que se hace en cada una',
    fields: [
      { name: 'sintomatico', id: 'tev-ct-si', type: 'select', label: 'Presentación', options: [
        { value: 'si', label: 'Sintomático' }, { value: 'no', label: 'Hallazgo incidental, asintomático' }] },
      { name: 'gravedad', id: 'tev-ct-gr', type: 'select', label: 'Escala de gravedad', options: [
        { value: 'baja', label: 'Baja: PESI de 85 o menos, sPESI de 0 o Bova de 4 o menos' },
        { value: 'elevada', label: 'Elevada: PESI de más de 85, sPESI de 1 o más o Bova de más de 4' }] },
      { name: 'subsegmentario', id: 'tev-ct-ss', type: 'checkbox', label: 'Solo subsegmentario (simple o múltiple)' },
      { type: 'note', text: 'VENTRÍCULO DERECHO Y BIOMARCADORES' },
      { name: 'vd', id: 'tev-ct-vd', type: 'checkbox', label: 'VD dilatado o disfuncionante en el ecocardiograma o la TC' },
      { name: 'biomarcador', id: 'tev-ct-bm', type: 'checkbox', label: 'Troponina o BNP elevados' },
      { type: 'note', text: 'HEMODINAMIA' },
      { name: 'hipotTransitoria', id: 'tev-ct-ht', type: 'checkbox', label: 'Hipotensión transitoria: sistólica por debajo de 90 o caída de más de 40 mmHg durante menos de 15 minutos, o que responde a líquidos' },
      { name: 'hipoperfusion', id: 'tev-ct-hp', type: 'checkbox', label: 'Hipoperfusión o daño orgánico: lactato de más de 2 mmol/L, lesión renal aguda, diuresis de menos de 0,5 mL/kg/h, alteración mental, índice cardiaco por debajo de 2,2 o PAM por debajo de 60' },
      { name: 'chocoPersistente', id: 'tev-ct-cp', type: 'checkbox', label: 'Hipotensión recurrente o persistente con choque cardiogénico' },
      { name: 'refractario', id: 'tev-ct-rf', type: 'checkbox', label: 'Choque refractario o parada cardiaca' },
      { name: 'resp', id: 'tev-ct-re', type: 'select', label: 'Compromiso respiratorio', options: [
        { value: 'no', label: 'Ninguno relevante' },
        { value: 'leve', label: 'Saturación por debajo de 90%, frecuencia de 30 o más, o necesita oxígeno' },
        { value: 'moderado', label: 'Más de 6 L por cánula nasal o mascarilla con reservorio' },
        { value: 'grave', label: 'Ventilación no invasiva o invasiva' }] }
    ],
    compute(v) {
      const cat = categoriaTep(v);
      const letra = cat[0];
      const nivelResp = { no: 0, leve: 1, moderado: 2, grave: 3 }[v.resp] || 0;
      const umbral = { C: 1, D: 2, E: 3 }[letra];
      const r = umbral !== undefined && nivelResp >= umbral;
      let avisoResp = null;
      if (nivelResp === 3 && letra !== 'E') avisoResp = 'Necesita ventilación: la AHA/ACC describe ese compromiso respiratorio en la categoría E-R. Reevalúa la categoría.';
      else if (nivelResp >= 2 && (letra === 'A' || letra === 'B' || letra === 'C')) avisoResp = 'Necesita más de 6 L de oxígeno: es el compromiso respiratorio de la categoría D-R, que incluye el que se acerca a necesitar ventilación. Reevalúa la categoría.';
      const manejo = MANEJO[cat] || MANEJO[letra];
      const color = letra === 'A' || letra === 'B' ? C_VERDE : letra === 'C' ? C_AMBAR : C_ROJO;
      return { cat: cat + (r ? 'R' : ''), letra, manejo, avisoResp, color };
    },
    format(r) {
      let s = `<strong style="color:${r.color};font-size:14.5px;">Categoría ${r.cat}</strong><br><br><strong>Qué se hace</strong><br>` + lista(r.manejo);
      if (r.letra === 'A' || r.letra === 'B' || r.letra === 'C') s += '<br>' + lista(['Sin trombólisis sistémica de la A1 a la C2 (3: daño); en la C3, su beneficio es incierto (2b).']);
      if (r.avisoResp) s += `<br><br><span style="color:${C_AMBAR};">${r.avisoResp}</span>`;
      s += '<br><br>' + nota('La categoría se elige por el indicador más grave y puede cambiar al reevaluar: las primeras 24 a 72 horas son las de más riesgo de deterioro.');
      return s;
    },
    fragment: r => `Categoría ${r.cat}`
  },

  {
    key: 'anticoagulanteTev', title: 'Anticoagulante para la TEV: cuál y cómo empezar', accent: '#3d5a73',
    subtitle: 'AHA/ACC 2026 y CHEST 2021',
    fields: [
      { name: 'escenario', id: 'tev-an-es', type: 'select', label: 'Escenario', options: [
        { value: 'ab', label: 'TVP, o TEP de las categorías A o B' },
        { value: 'ce1', label: 'TEP de las categorías C1 a E1' },
        { value: 'e2', label: 'TEP de la categoría E2' }] },
      { type: 'note', text: 'POBLACIÓN' },
      { name: 'embarazo', id: 'tev-an-em', type: 'checkbox', label: 'Embarazo' },
      { name: 'lactancia', id: 'tev-an-la', type: 'checkbox', label: 'Lactancia' },
      { name: 'saf', id: 'tev-an-sa', type: 'checkbox', label: 'Síndrome antifosfolípido trombótico confirmado' },
      { name: 'cancer', id: 'tev-an-ca', type: 'checkbox', label: 'Cáncer activo' },
      { name: 'digestivo', id: 'tev-an-di', type: 'checkbox', label: 'Tumor digestivo luminal' },
      { name: 'cerebral', id: 'tev-an-ce', type: 'checkbox', label: 'Tumor cerebral primario o metastásico' },
      { name: 'renal', id: 'tev-an-re', type: 'select', label: 'Función renal', options: [
        { value: 'normal', label: 'Normal o estadio 1' }, { value: '2-3', label: 'Enfermedad renal de estadio 2 a 3' },
        { value: '4-5', label: 'Estadio 4 a 5 o diálisis' }] },
      { name: 'child', id: 'tev-an-ch', type: 'select', label: 'Hepatopatía crónica', options: [
        { value: 'no', label: 'No' }, { value: 'A', label: 'Child-Pugh A' }, { value: 'B', label: 'Child-Pugh B' },
        { value: 'C', label: 'Child-Pugh C' }] },
      { name: 'obesidad', id: 'tev-an-ob', type: 'select', label: 'Obesidad', options: [
        { value: 'no', label: 'IMC de 30 o menos' }, { value: '30', label: 'IMC de más de 30' },
        { value: '40', label: 'IMC de más de 40' }] }
    ],
    compute(v) {
      if (v.embarazo) {
        return { color: C_AMBAR, titulo: 'Embarazo', items: [
          'Heparina de bajo peso molecular o no fraccionada (1 C-LD).',
          'Anticoagulantes directos y warfarina: potencialmente dañinos, con riesgo de aborto o malformaciones (3: daño).'
        ] };
      }
      const items = [];
      if (v.escenario === 'ce1') items.push('Para empezar, heparina de bajo peso molecular, mejor que no fraccionada (1 B-R), y paso a oral cuando el paciente se estabilice.');
      else if (v.escenario === 'e2') items.push('Para empezar, heparina de bajo peso molecular o no fraccionada (1), junto con el soporte y la reperfusión que decida el equipo de respuesta al TEP.');
      let oral;
      let directo = true;
      if (v.saf) {
        directo = false;
        oral = 'Antivitamina K antes que un directo, para prevenir la trombosis venosa y arterial (AHA/ACC 1 A); la CHEST pide un INR objetivo de 2,5 e iniciarla solapada con anticoagulación parenteral.';
      } else if (v.lactancia) {
        directo = false;
        oral = 'Heparina de bajo peso molecular, no fraccionada o warfarina antes que un directo, por el sangrado del lactante (1 C-LD).';
      } else if (v.child === 'C') {
        directo = false;
        oral = 'Con Child-Pugh C, el anticoagulante directo no se recomienda por el riesgo de sangrado (3: daño): individualizar.';
      } else if (v.cancer) {
        oral = v.digestivo
          ? 'Cáncer con tumor digestivo luminal: apixabán o heparina de bajo peso molecular, porque el edoxabán y el rivaroxabán parecen sangrar más en el tubo digestivo.'
          : 'Cáncer activo: inhibidor oral del factor Xa (apixabán, edoxabán o rivaroxabán) antes que heparina de bajo peso molecular (CHEST, fuerte).';
      } else {
        oral = 'Anticoagulante directo antes que antivitamina K (AHA/ACC 1 B-R; CHEST, fuerte).';
      }
      items.push(oral);
      if (v.cerebral && !v.saf) items.push('Tumor cerebral: el directo puede preferirse a la heparina de bajo peso molecular para reducir la hemorragia intracraneal (2b).');
      if (v.renal === '2-3' && directo) items.push('Enfermedad renal de estadio 2 a 3: el directo sangra menos que la antivitamina K (1 A).');
      if (v.renal === '4-5') items.push('Estadio 4 a 5 o diálisis: no se sabe si el apixabán sangra menos que la antivitamina K (2b).');
      if (v.child === 'A' && directo) items.push('Child-Pugh A: el directo es razonable para sangrar menos (2a).');
      if (v.child === 'B' && directo) items.push('Child-Pugh B: el directo puede ser razonable (2b).');
      if (v.obesidad === '30' && directo) items.push('IMC de más de 30: directo antes que antivitamina K (2a).');
      if (v.obesidad === '40') items.push('IMC de más de 40: directo antes que antivitamina K (2a); si recibe heparina de bajo peso molecular, reducir la dosis puede ser razonable (2b).');
      if (directo && v.cancer && v.digestivo) {
        items.push('Si se elige apixabán: 10 mg cada 12 h 7 días y después 5 mg cada 12 h.');
      } else if (directo && v.escenario === 'ab') {
        items.push('Inicio: apixabán 10 mg cada 12 h 7 días y después 5 mg cada 12 h; o rivaroxabán 15 mg cada 12 h 21 días y después 20 mg al día; dabigatrán o edoxabán solo tras al menos 5 días de anticoagulante parenteral.');
      } else if (directo) {
        items.push('Al pasar a oral: apixabán 10 mg cada 12 h 7 días o rivaroxabán 15 mg cada 12 h 21 días; dabigatrán o edoxabán tras al menos 5 días de parenteral.');
      }
      items.push('Fase de tratamiento de 3 meses en todos (CHEST, fuerte); a los 3 meses se decide la fase extendida.');
      const titulo = v.escenario !== 'ab' ? 'Parenteral primero' : directo ? 'Anticoagulante oral desde el principio' : 'Elección del anticoagulante';
      return { color: C_VERDE, titulo, items };
    },
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.items)
        + '<br><br>' + nota('Sin niveles anti-Xa de rutina con heparina de bajo peso molecular ajustada al peso (3: sin beneficio).');
    },
    fragment: r => r.titulo
  },

  {
    key: 'duracionTev', title: 'Duración de la anticoagulación', accent: '#6b4a2e',
    subtitle: 'Qué provocó el evento decide si se para a los 3 meses',
    fields: [
      { name: 'factor', id: 'tev-du-fa', type: 'select', label: 'Qué provocó la TEV', options: [
        { value: 'mayor', label: 'Factor mayor reversible: cirugía de 30 min o más, ingreso de 72 h o más encamado, cesárea, fractura de miembro inferior' },
        { value: 'menor', label: 'Factor menor reversible: cirugía corta, ingreso corto, estrógenos, embarazo o puerperio, encamamiento en casa, lesión con movilidad reducida, viaje largo' },
        { value: 'persistente', label: 'Factor persistente: cáncer activo, síndrome antifosfolípido, enfermedad autoinmune o inflamatoria intestinal, inmovilidad crónica' },
        { value: 'ninguno', label: 'Ninguno: TEV no provocada' }] },
      { name: 'cancer', id: 'tev-du-ca', type: 'checkbox', label: 'El factor persistente es un cáncer activo' },
      { name: 'saf', id: 'tev-du-sa', type: 'checkbox', label: 'Síndrome antifosfolípido trombótico' },
      { name: 'noDirecto', id: 'tev-du-nd', type: 'checkbox', label: 'No puede tomar un anticoagulante directo' },
      { name: 'rechaza', id: 'tev-du-re', type: 'checkbox', label: 'Rechaza o no puede seguir anticoagulado' }
    ],
    compute(v) {
      const items = ['Fase de tratamiento de 3 meses en todos (CHEST, fuerte).'];
      let decision, color, extendida = false;
      if (v.factor === 'mayor') {
        decision = 'Parar a los 3 a 6 meses'; color = C_VERDE;
        items.push('Con un factor mayor reversible, parar al terminar la fase inicial (AHA/ACC 1 B-NR; CHEST, fuerte contra la fase extendida): la recurrencia queda por debajo de 1% al año si el factor fue quirúrgico.');
      } else if (v.factor === 'menor') {
        decision = 'Decisión compartida, en general parar'; color = C_AMBAR;
        items.push('Con un factor menor reversible, decisión compartida entre parar y seguir (AHA/ACC 2a B-NR); la CHEST sugiere no ofrecer la fase extendida (débil).');
      } else if (v.factor === 'persistente') {
        decision = 'Fase extendida'; color = C_ROJO; extendida = true;
        items.push('Con un factor persistente, seguir en la fase extendida es razonable (AHA/ACC 1 C-LD; CHEST, fuerte con un directo).');
      } else {
        decision = 'Fase extendida'; color = C_ROJO; extendida = true;
        items.push('Sin factor identificable, fase extendida (AHA/ACC 1 A; CHEST, fuerte): la recurrencia al parar es de alrededor del 30 a 40% a 10 años y la fase extendida la reduce un 80%.');
      }
      if (extendida) {
        if (v.rechaza) {
          items.push('Si rechaza o no puede anticoagularse: aspirina a dosis baja mejor que nada (2a B-R), aunque la CHEST no la considera una alternativa para quien quiere tratamiento extendido.');
        } else if (v.saf) {
          items.push('Síndrome antifosfolípido trombótico: antivitamina K antes que un directo (1 A).');
        } else if (v.cancer && v.factor === 'persistente') {
          items.push('Con cáncer: directo o heparina de bajo peso molecular antes que antivitamina K (1 A).');
        } else if (v.noDirecto) {
          items.push('Si no puede tomar un directo: antivitamina K antes que aspirina o nada (1 B-R).');
        } else {
          items.push('Directo antes que antivitamina K (1 A), con media dosis: apixabán 2,5 mg cada 12 h o rivaroxabán 10 mg al día (AHA/ACC 1 A; CHEST, débil).');
        }
        items.push('Sin fecha de fin, pero reevaluada al menos cada año y cuando cambie la salud del paciente.');
      }
      return { decision, color, items };
    },
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.decision}</strong><br>` + lista(r.items)
        + '<br><br>' + nota('El sexo, la trombofilia hereditaria, el grupo sanguíneo, la talla o la edad no cuentan como factor persistente.');
    },
    fragment: r => r.decision
  },

  {
    key: 'trombosisSuperficial', title: 'Trombosis venosa superficial: ¿anticoagular?', accent: '#2e6b6b',
    subtitle: 'CHEST 2021 y SVS/AVF/AVLS 2023',
    incompleteMsg: 'Escribe la longitud del trombo.',
    fields: [
      { name: 'tvp', id: 'tev-ts-tv', type: 'checkbox', label: 'La ecografía muestra además una TVP' },
      { name: 'distancia', id: 'tev-ts-di', type: 'select', label: 'Distancia a la unión safenofemoral', options: [
        { value: 'lejos', label: 'Más de 3 cm' }, { value: 'cerca', label: '3 cm o menos' }] },
      { name: 'localizacion', id: 'tev-ts-lo', type: 'select', label: 'Localización', options: [
        { value: 'tronco', label: 'Tronco safeno o tributaria por encima de la rodilla' },
        { value: 'distal', label: 'Por debajo de la rodilla o tributaria varicosa limitada' }] },
      { name: 'longitud', id: 'tev-ts-ln', type: 'number', step: '0.5', label: 'Longitud del trombo (cm)', placeholder: 'ej. 8' },
      { name: 'factores', id: 'tev-ts-fa', type: 'checkbox', label: 'Síntomas intensos, TEV o trombosis superficial previas, cáncer activo o cirugía reciente' },
      { name: 'inyecciones', id: 'tev-ts-in', type: 'checkbox', label: 'No puede o no quiere inyectarse' }
    ],
    compute(v) {
      if (v.longitud === null || v.longitud === undefined) return null;
      if (v.longitud < 0 || v.longitud > 80) return { error: 'Revisa la longitud (0 a 80 cm).' };
      const farmaco = v.inyecciones ? 'rivaroxabán 10 mg al día durante 45 días' : 'fondaparinux 2,5 mg subcutáneo al día durante 45 días';
      if (v.tvp) return { color: C_ROJO, titulo: 'Tratar como TVP', items: ['Hay TVP: anticoagulación de TVP, con directo durante 3 meses (ver la ficha de TVP).'] };
      if (v.distancia === 'cerca') return { color: C_ROJO, titulo: 'Anticoagulación completa', items: ['A 3 cm o menos de la unión safenofemoral: anticoagulación a dosis plena durante al menos 6 semanas (SVS, consenso).'] };
      if (v.localizacion === 'tronco' && v.longitud >= 5) {
        return { color: C_AMBAR, titulo: 'Anticoagular 45 días', items: [
          `Tronco safeno o tributaria por encima de la rodilla, a más de 3 cm de la unión y de ${coma(v.longitud)} cm: ${farmaco}` + (v.inyecciones
            ? ', la alternativa oral cuando no puede inyectarse (CHEST, débil; la SVS también la admite).'
            : ' (SVS 1 A; CHEST, débil).'),
          'El fondaparinux es el preferido frente a la heparina de bajo peso molecular (débil); en el tronco safeno, ni heparina de bajo peso molecular ni AINE, que no previenen la TEV (SVS 1 A).'
        ] };
      }
      if (v.factores) {
        return { color: C_AMBAR, titulo: 'Anticoagular 45 días', items: [
          `Con factores de riesgo de progresar, la CHEST sugiere anticoagular 45 días (débil): ${farmaco}.`
        ] };
      }
      return { color: C_VERDE, titulo: 'Sin anticoagulación', items: [
        'Trombosis corta o distal sin factores de riesgo: tratamiento sintomático.',
        'Si se usan AINE en una trombosis distal corta, vigilar con ecografía la extensión (SVS).',
        'En la trombosis limitada a tributarias varicosas, la flebectomía es una alternativa (SVS 2 B).'
      ] };
    },
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.items)
        + '<br><br>' + nota('Por encima de la rodilla, ecografía para descartar una TVP proximal. Si hay reflujo patológico, la ablación se hace cuando se haya resuelto la inflamación.');
    },
    fragment: r => r.error ? 'Datos no válidos' : r.titulo
  }
];

export default { calculators };
