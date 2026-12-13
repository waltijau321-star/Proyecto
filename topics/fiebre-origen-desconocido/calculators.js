// topics/fiebre-origen-desconocido/calculators.js - Las dos herramientas del tema.
// Fuentes: [1] Haidar y Singh 2022, N Engl J Med; [2] Wright y Auwaerter 2020, Open Forum Infect Dis.
//   - categoriaFod: tabla 1 de [2], adaptada de Durack y Street 1991. Todas exigen más de 38,3 °C en
//     varias ocasiones. Clásica: más de 3 semanas pese a 3 visitas ambulatorias, 3 días de hospital o
//     1 semana de estudios ambulatorios invasivos. Nosocomial: hospitalizado por un proceso agudo, sin
//     infección manifiesta ni en incubación al ingreso, con 3 días de estudio y al menos 2 días de
//     incubación de cultivos. Neutropénica: menos de 500/µL o que se espera en 1 a 2 días, con al menos
//     2 días de incubación de cultivos. VIH: más de 4 semanas ambulatorio o más de 3 días hospitalizado,
//     con 3 días de estudio y 2 de incubación de cultivos. La conducta que se añade sale de [1]: tabla 1
//     (neutropénico de alto riesgo, más de 5 días pese al antibiótico) y el apartado de neutropenia.
//   - pasoFod: figura 1 de [1] (evaluación mínima inicial, mínima y avanzada) y el apartado de manejo:
//     tratamiento empírico de entrada solo en el neutropénico, el inmunodeprimido grave o el que se
//     deteriora rápido.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;

const NOMBRES = {
  clasica: 'FOD clásica',
  nosocomial: 'FOD nosocomial',
  neutropenica: 'FOD neutropénica',
  vih: 'FOD asociada al VIH'
};

export function categoriaFod(v) {
  if (!v.categoria) return null;
  const dias = v.dias === '' || v.dias == null ? NaN : Number(v.dias);
  const faltan = [];
  if (!v.fiebre) faltan.push('Más de 38,3 °C en varias ocasiones');
  if (v.categoria === 'clasica') {
    if (!(dias > 21)) faltan.push('Más de 3 semanas de fiebre');
    if (!v.estudio) faltan.push('Estudio de 3 visitas ambulatorias, 3 días de hospital o 1 semana de estudios ambulatorios invasivos');
  } else if (v.categoria === 'nosocomial') {
    if (!v.sinInfeccionIngreso) faltan.push('Sin infección manifiesta ni en incubación al ingreso');
    if (!v.cultivos) faltan.push('3 días de estudio con al menos 2 días de incubación de cultivos');
  } else if (v.categoria === 'neutropenica') {
    if (!v.cultivos) faltan.push('Al menos 2 días de incubación de cultivos');
  } else if (v.categoria === 'vih') {
    const minimo = v.hospitalizado ? 3 : 28;
    if (!(dias > minimo)) faltan.push(v.hospitalizado ? 'Más de 3 días de fiebre en el hospitalizado' : 'Más de 4 semanas de fiebre en el ambulatorio');
    if (!v.cultivos) faltan.push('3 días de estudio con 2 días de incubación de cultivos');
  }
  const cumple = faltan.length === 0;
  const recs = [];
  if (v.categoria === 'neutropenica') {
    recs.push('Antibiótico de amplio espectro de inmediato, tras tomar los cultivos: no se espera al diagnóstico.');
    recs.push('Si la neutropenia y la fiebre duran más de 7 días: antifúngico empírico dirigido sobre todo a los mohos.');
    recs.push('En el neutropénico de alto riesgo se habla de FOD si la fiebre dura más de 5 días pese al antibiótico empírico adecuado.');
  } else if (v.categoria === 'nosocomial') {
    recs.push('Primero las infecciones nosocomiales: catéteres, orina, neumonía, abdomen, senos paranasales, C. difficile.');
    recs.push('Después, las no infecciosas: fármacos, tromboembolia, hematoma, pancreatitis, colecistitis alitiásica.');
  } else if (v.categoria === 'vih') {
    recs.push('Con TAR, supresión viral y CD4 de más de 200: estudio como una FOD clásica.');
    recs.push('Sin TAR o con sida: infecciones oportunistas (micobacterias, CMV, histoplasma, criptococo) y linfoma.');
  } else {
    recs.push('Estable y sin neutropenia: retener los antibióticos y buscar el diagnóstico primero.');
  }
  return {
    cumple, faltan, recs,
    color: cumple ? (v.categoria === 'neutropenica' ? C_ROJO : C_AZUL) : C_AMBAR,
    titulo: cumple ? 'Cumple la definición de ' + NOMBRES[v.categoria] : 'Aún no cumple la definición de ' + NOMBRES[v.categoria]
  };
}

export function pasoFod(v) {
  if (!v.estado) return null;
  const recs = [];
  const avisos = [];
  let titulo, color = C_AZUL;
  if (v.estado === 'neutropenia') {
    titulo = 'Neutropenia febril: tratamiento empírico de inmediato';
    color = C_ROJO;
    recs.push('Antibiótico de amplio espectro tras tomar los cultivos.');
    recs.push('Si la neutropenia y la fiebre duran más de 7 días: antifúngico empírico contra mohos.');
    recs.push('No ampliar los antimicrobianos salvo deterioro rápido; exploración diaria, cultivos e imagen.');
    return { titulo, color, recs, avisos };
  }
  if (v.estado === 'grave') {
    titulo = 'Inmunodepresión grave o deterioro rápido: no esperar al diagnóstico';
    color = C_ROJO;
    recs.push('Tratamiento empírico mientras se completa el estudio.');
    return { titulo, color, recs, avisos };
  }
  if (!v.fase) return null;
  if (v.fase === 'inicial') {
    titulo = 'Evaluación mínima inicial';
    recs.push('Confirmar la fiebre y no dar antibióticos.');
    recs.push('Historia y exploración: piel, articulaciones, ganglios, fármacos (antibióticos incluidos), viajes, leche sin pasteurizar, animales.');
    recs.push('Decidir si necesita hospitalización.');
    recs.push('Biometría, química completa, dos hemocultivos, serología de VIH, ecocardiograma y tomografía de tórax, abdomen y pelvis; VSG y PCR casi siempre.');
    recs.push('Suspender de forma temporal los fármacos nuevos que puedan causarla.');
  } else if (v.fase === 'minima') {
    titulo = 'Evaluación dirigida por las pistas';
    recs.push('Pruebas según la historia, la exploración, la epidemiología y la imagen: serologías o PCR de zoonosis y micosis endémicas, hepatitis, tuberculosis, factor reumatoide, ANA, TSH.');
    recs.push('Biopsia de lo que se encuentre: exantema, arteria temporal, ganglios, masas.');
    if (v.pistaFuerte) {
      color = C_AMBAR;
      avisos.push('Con una sospecha alta: considerar doxiciclina, antifúngico para micosis endémica o antituberculosos empíricos mientras llegan los resultados.');
    }
  } else if (v.fase === 'avanzada') {
    titulo = 'Evaluación avanzada';
    recs.push('Reevaluar el estado clínico y repetir la historia; considerar una fiebre facticia.');
    if (!v.petHecho) {
      recs.push('PET-TC con FDG si no se ha hecho.');
    } else {
      color = C_AMBAR;
      recs.push('Con la PET-TC sin resultado: secuenciación metagenómica en plasma u otros sitios, si es posible.');
      recs.push('Si no es posible: antiinflamatorio empírico si no está contraindicado.');
      recs.push('Informar de que hasta la mitad de los casos no tienen diagnóstico, y vigilar.');
    }
    if (v.pistaFuerte) avisos.push('Con una pista que apoya mucho un diagnóstico tratable, se puede considerar una prueba terapéutica mientras llegan las pruebas.');
  }
  return { titulo, color, recs, avisos };
}

export const calculators = [
  {
    key: 'categoriaFod', title: 'Definiciones de FOD de Durack y Street', accent: C_AZUL,
    subtitle: 'Tabla 1 de Wright y Auwaerter 2020',
    incompleteMsg: 'Elige el tipo de paciente.',
    fields: [
      { name: 'categoria', id: 'fod-ca-ct', type: 'select', label: 'Tipo de paciente', options: [
        { value: '', label: 'Elige' },
        { value: 'clasica', label: 'Ambulatorio o ingresado por la fiebre (clásica)' },
        { value: 'nosocomial', label: 'Hospitalizado por un proceso agudo (nosocomial)' },
        { value: 'neutropenica', label: 'Neutrófilos de menos de 500/µL o que se esperan en 1 a 2 días' },
        { value: 'vih', label: 'Persona con VIH' }] },
      { name: 'fiebre', id: 'fod-ca-fi', type: 'checkbox', label: 'Más de 38,3 °C en varias ocasiones' },
      { name: 'dias', id: 'fod-ca-di', type: 'number', label: 'Días de fiebre (clásica y VIH)', step: 1, required: false },
      { type: 'note', text: 'ESTUDIO HECHO' },
      { name: 'estudio', id: 'fod-ca-es', type: 'checkbox', label: 'Clásica: 3 visitas ambulatorias, 3 días de hospital o 1 semana de estudios ambulatorios invasivos' },
      { name: 'cultivos', id: 'fod-ca-cu', type: 'checkbox', label: 'Nosocomial, neutropénica o VIH: 3 días de estudio con al menos 2 días de incubación de cultivos' },
      { name: 'sinInfeccionIngreso', id: 'fod-ca-si', type: 'checkbox', label: 'Nosocomial: sin infección manifiesta ni en incubación al ingreso' },
      { name: 'hospitalizado', id: 'fod-ca-ho', type: 'checkbox', label: 'VIH: está hospitalizado' }
    ],
    compute: v => categoriaFod(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.faltan.length) html += '<br>Falta:<br>' + lista(r.faltan);
      if (r.recs.length) html += '<br><br>' + lista(r.recs);
      return html + '<br><br>' + nota('No hay acuerdo universal sobre el número de días ni sobre las pruebas mínimas: lo que define la FOD es un estudio de calidad sin resultado y una fiebre que dura lo bastante para descartar las autolimitadas.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'pasoFod', title: 'Evaluación escalonada de la FOD', accent: C_AMBAR,
    subtitle: 'Figura 1 de Haidar y Singh 2022',
    incompleteMsg: 'Elige el estado del paciente y la fase del estudio.',
    fields: [
      { name: 'estado', id: 'fod-pa-es', type: 'select', label: 'Estado del paciente', options: [
        { value: '', label: 'Elige' },
        { value: 'estable', label: 'Estable, sin neutropenia' },
        { value: 'neutropenia', label: 'Neutropénico' },
        { value: 'grave', label: 'Inmunodepresión grave o deterioro rápido' }] },
      { name: 'fase', id: 'fod-pa-fa', type: 'select', label: 'Fase del estudio (paciente estable)', options: [
        { value: '', label: 'Elige' },
        { value: 'inicial', label: 'Sin estudio todavía' },
        { value: 'minima', label: 'Evaluación mínima hecha, sin diagnóstico' },
        { value: 'avanzada', label: 'Pruebas dirigidas hechas, sin diagnóstico' }] },
      { name: 'pistaFuerte', id: 'fod-pa-pi', type: 'checkbox', label: 'Una pista apoya mucho un diagnóstico tratable (tuberculosis, rickettsiosis, micosis endémica)' },
      { name: 'petHecho', id: 'fod-pa-pe', type: 'checkbox', label: 'PET-TC con FDG ya hecha, sin resultado' }
    ],
    compute: v => pasoFod(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.recs.length) html += '<br>' + lista(r.recs);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Es un algoritmo sugerido que se individualiza. En el paciente estable, los antibióticos y los antiinflamatorios de prueba retrasan el diagnóstico: los primeros impiden crecer a los microorganismos exigentes, y los dos pueden quitar la fiebre sin tratar su causa.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
