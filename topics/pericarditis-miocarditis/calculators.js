// topics/pericarditis-miocarditis/calculators.js - Las cinco herramientas del tema de pericarditis y
// miocarditis. Fuente unica: ESC 2025 de miocarditis y pericarditis (Schulz-Menger, Eur Heart J 2025,
// doi 10.1093/eurheartj/ehaf192). Las tablas se leyeron como imagen.
//   - certezaMiopericardica: Tabla 4 (criterios diagnosticos del sindrome miopericardico) y las
//     categorias de resonancia de su pie (Lake Louise actualizados, Figura 4).
//   - riesgoMiopericardico: Tabla 7 (estratificacion del riesgo, con su nota "a": esos criterios no
//     llevan directamente a la biopsia), Tabla de recomendaciones 1 (ingreso y biopsia) y Figura 7
//     (triaje de la pericarditis).
//   - triajeTaponamiento: Figura 12. La figura dice "cumulative score >=6"; su leyenda, ">6 points from
//     at least two categories"; el texto de 6.3.2.1, ">6 ... urgent pericardiocentesis". La
//     calculadora muestra las dos lecturas y no elige. 11.8.3: sin demora en el inestable.
//   - dosisPericarditis: Tabla 13 y Figura 16, con la Tabla de recomendaciones 10.
//   - descensoCorticoidePericarditis: Tabla 14. Los 25 mg/dia aparecen en dos filas (50-25 y 25-15);
//     la nota "a" manda un descenso rapido "to 25 mg/day", asi que en 25 se aplica ya el escalon lento.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const coma = n => String(n).replace('.', ',');
const redondeo = n => Math.round(n * 10) / 10;

/* ---------- Tabla 4: certeza diagnostica ---------- */

// Pericarditis: definitiva con mas de un criterio adicional, posible con uno, improbable sin ninguno.
export function certezaPericarditis(n) {
  return n > 1 ? 'definitiva' : n === 1 ? 'posible' : 'improbable';
}

// Miocarditis: definitiva si la resonancia o la biopsia la prueban; posible con al menos un criterio
// adicional y resonancia o biopsia inciertas o no disponibles. Una resonancia negativa es la categoria
// "rechazada" del pie de la tabla, salvo que la biopsia la pruebe.
export function certezaMiocarditis(n, rm, bx) {
  if (rm === 'probada' || bx === 'probada') return 'definitiva';
  if (rm === 'negativa' || bx === 'rechazada') return 'rechazada';
  return n >= 1 ? 'posible' : 'improbable';
}

const COLOR_CERTEZA = { definitiva: C_ROJO, posible: C_AMBAR, improbable: C_VERDE, rechazada: C_VERDE };

/* ---------- Tabla 7: riesgo ---------- */

export function riesgoMiocarditis(v) {
  if (v.mChoque || v.mNyha || v.mParada || v.mTv || v.mBav || v.mFevi40 || v.mRealceExt) return 'alto';
  if (v.mDisnea || v.mTvns || v.mTropo || v.mFevi4149 || v.mRealce2) return 'intermedio';
  return 'bajo';
}

export function riesgoPericarditis(v) {
  if (v.pTapon || v.pFiebre || v.pEfusivo || v.pFracaso || v.pIncesante || v.pDerrame20 || v.pRealceExt) return 'alto';
  if (v.pIcd || v.pDerrame1020 || v.pConstrictiva) return 'intermedio';
  return 'bajo';
}

const COLOR_RIESGO = { alto: C_ROJO, intermedio: C_AMBAR, bajo: C_VERDE };

/* ---------- Figura 12: triaje del taponamiento ---------- */

const PESOS_ETIOLOGIA = { maligno: 2, tb: 2, radio: 1, viral: 1, recurrente: 1, renal: 1, inmuno: 1, tiroides: -1, autoinmune: -1 };
const PESOS_CLINICA = { disnea: 1, ortopnea: 3, hipotension: 0.5, taquicardia: 1, oliguria: 1, paradojico: 2, dolor: 0.5, roce: 0.5 };
const PESOS_IMAGEN = { cardiomegalia: 1, alternancia: 0.5, microvoltaje: 1, colapsoAd: 1, cava: 1.5, colapsoVd: 1.5, colapsoAi: 2, flujos: 1, bamboleo: 1 };
const PESO_EVOLUCION = { rapida: 2, lenta: -1, ninguna: 0 };
const PESO_DERRAME = { grande: 3, moderado: 1, pequeno: -1, ninguno: 0 };

export function triajeTaponamiento(v) {
  const suma = pesos => Object.keys(pesos).reduce((s, k) => s + (v[k] ? pesos[k] : 0), 0);
  const etiologia = suma(PESOS_ETIOLOGIA);
  const clinica = suma(PESOS_CLINICA) + (PESO_EVOLUCION[v.evolucion] || 0);
  const imagen = suma(PESOS_IMAGEN) + (PESO_DERRAME[v.derrame] || 0);
  const total = etiologia + clinica + imagen;
  const categorias = [etiologia, clinica, imagen].filter(x => x > 0).length;
  return { etiologia, clinica, imagen, total, categorias };
}

/* ---------- Tabla 13: dosis ---------- */

// Colchicina: 0,5 mg una vez al dia por debajo de 70 kg o con insuficiencia renal grave; si no, cada 12 h.
export function colchicinaPericarditis(peso, renal) {
  return (peso < 70 || renal === 'grave') ? 'una' : 'dos';
}

/* ---------- Tabla 14: descenso de la prednisona ---------- */

export function escalonPrednisona(dosis) {
  if (dosis > 50) return { fila: 'Más de 50 mg', baja: '10 mg/día', cada: 'cada 1 a 2 semanas' };
  if (dosis > 25) return { fila: 'De 50 a 25 mg', baja: '5 a 10 mg/día', cada: 'cada 1 a 2 semanas' };
  if (dosis >= 15) return { fila: 'De 25 a 15 mg', baja: '2,5 mg/día', cada: 'cada 2 a 4 semanas' };
  return { fila: 'Por debajo de 15 mg', baja: '1,25 a 2,5 mg/día', cada: 'cada 2 a 6 semanas' };
}

export const calculators = [
  {
    key: 'certezaMiopericardica', title: 'Criterios diagnósticos: pericarditis y miocarditis', accent: '#7a3b4f',
    subtitle: '¿Definitiva, posible o improbable? Tabla 4 de la ESC 2025',
    incompleteMsg: 'Marca lo que tenga el paciente.',
    fields: [
      { name: 'presentacion', id: 'pm-ce-pr', type: 'checkbox', label: 'Presentación clínica: dolor torácico o síntomas de infarto, arritmias, insuficiencia cardiaca o muerte súbita abortada' },
      { type: 'note', text: 'CRITERIOS ADICIONALES DE PERICARDITIS' },
      { name: 'roce', id: 'pm-ce-ro', type: 'checkbox', label: 'Roce pericárdico' },
      { name: 'ecgPeri', id: 'pm-ce-ep', type: 'checkbox', label: 'Descenso del PR y elevación difusa del ST' },
      { name: 'pcr', id: 'pm-ce-pc', type: 'checkbox', label: 'PCR elevada' },
      { name: 'derrame', id: 'pm-ce-de', type: 'checkbox', label: 'Derrame pericárdico nuevo o que empeora, o edema o realce pericárdico en resonancia' },
      { type: 'note', text: 'CRITERIOS ADICIONALES DE MIOCARDITIS' },
      { name: 'clinicoMio', id: 'pm-ce-cl', type: 'checkbox', label: 'Hallazgos clínicos inespecíficos' },
      { name: 'ecgMio', id: 'pm-ce-em', type: 'checkbox', label: 'Cambios del ST-T' },
      { name: 'troponina', id: 'pm-ce-tr', type: 'checkbox', label: 'Troponina elevada' },
      { name: 'imagenMio', id: 'pm-ce-im', type: 'checkbox', label: 'Strain, motilidad o FEVI alterados, o edema o realce miocárdico en resonancia' },
      { type: 'note', text: 'RESONANCIA Y BIOPSIA' },
      { name: 'rm', id: 'pm-ce-rm', type: 'select', label: 'Resonancia (Lake Louise actualizados)', row: 'r1', options: [
        { value: 'nd', label: 'No hecha o no disponible' },
        { value: 'probada', label: 'Probada: 2 de 2 (T2 y T1)' },
        { value: 'incierta', label: 'Incierta: 1 de 2' },
        { value: 'negativa', label: 'Negativa' }] },
      { name: 'bx', id: 'pm-ce-bx', type: 'select', label: 'Biopsia endomiocárdica', row: 'r1', options: [
        { value: 'nd', label: 'No hecha' },
        { value: 'probada', label: 'Probada' },
        { value: 'incierta', label: 'Incierta' },
        { value: 'rechazada', label: 'Rechazada' }] }
    ],
    compute(v) {
      if (!v.presentacion) {
        return { sinPresentacion: true, color: C_AZUL };
      }
      const nPeri = [v.roce, v.ecgPeri, v.pcr, v.derrame].filter(Boolean).length;
      const nMio = [v.clinicoMio, v.ecgMio, v.troponina, v.imagenMio].filter(Boolean).length;
      const peri = certezaPericarditis(nPeri);
      const mio = certezaMiocarditis(nMio, v.rm, v.bx);
      const pasos = [];
      pasos.push(`Pericarditis ${peri}: ${nPeri} criterio${nPeri === 1 ? '' : 's'} adicional${nPeri === 1 ? '' : 'es'}${peri === 'posible' ? '; hace falta más de uno para que sea definitiva' : ''}.`);
      if (mio === 'definitiva') pasos.push('Miocarditis definitiva: la resonancia o la biopsia la prueban.');
      else if (mio === 'rechazada') pasos.push('Miocarditis rechazada por la prueba: resonancia negativa o biopsia rechazada, sin otra que la pruebe.');
      else if (mio === 'posible') pasos.push(`Miocarditis posible: ${nMio} criterio${nMio === 1 ? '' : 's'} adicional${nMio === 1 ? '' : 'es'} con resonancia o biopsia inciertas o no disponibles. Lo que la confirma es la resonancia con los criterios de Lake Louise (I B) o la biopsia.`);
      else pasos.push('Miocarditis improbable: ningún criterio adicional.');
      if (v.ecgPeri || v.ecgMio) pasos.push('Hay cambios del ECG: según la tabla, siempre hay que considerar o descartar una miocarditis.');
      if (peri !== 'improbable' && (mio === 'definitiva' || mio === 'posible')) {
        pasos.push('Las dos pueden coexistir y una suele predominar: pericarditis con troponina elevada sin nueva disfunción del VI es una miopericarditis; con nueva disfunción, una perimiocarditis.');
      }
      const orden = ['definitiva', 'posible', 'rechazada', 'improbable'];
      const peor = orden.find(x => x === peri || x === mio);
      return { peri, mio, pasos, color: COLOR_CERTEZA[peor] };
    },
    format(r) {
      if (r.sinPresentacion) {
        return `<strong style="color:${r.color};font-size:14.5px;">Sin presentación clínica, la Tabla 4 no se aplica.</strong><br>`
          + nota('Todos los niveles de certeza parten de una presentación clínica compatible. Rara vez hay casos asintomáticos, como la miocarditis por inhibidores de puntos de control, con una historia propia.');
      }
      return `<strong style="color:${r.color};font-size:14.5px;">Pericarditis ${r.peri} · miocarditis ${r.mio}</strong><br>` + lista(r.pasos)
        + '<br><br>' + nota('Resonancia probada: los dos criterios de Lake Louise actualizados, uno T2 (edema) y uno T1 (mapeo T1, volumen extracelular o realce no isquémico); incierta, uno de los dos. Las categorías de la biopsia siguen el consenso de patólogos.');
    },
    fragment: r => r.sinPresentacion ? 'Sin presentación clínica' : `Pericarditis ${r.peri}, miocarditis ${r.mio}`
  },
  {
    key: 'riesgoMiopericardico', title: 'Riesgo en la pericarditis y la miocarditis', accent: '#8c2e2e',
    subtitle: '¿Ingreso, biopsia o casa? Tabla 7 de la ESC 2025',
    incompleteMsg: 'Elige la enfermedad y marca lo que tenga el paciente.',
    fields: [
      { name: 'enfermedad', id: 'pm-ri-en', type: 'select', label: 'Enfermedad que se estratifica', options: [
        { value: 'peri', label: 'Pericarditis' },
        { value: 'mio', label: 'Miocarditis' }] },
      { type: 'note', text: 'PERICARDITIS: RIESGO ALTO' },
      { name: 'pTapon', id: 'pm-ri-pt', type: 'checkbox', label: 'Signos y síntomas de taponamiento, o taponamiento en la imagen' },
      { name: 'pFiebre', id: 'pm-ri-pf', type: 'checkbox', label: 'Fiebre de más de 38 °C' },
      { name: 'pEfusivo', id: 'pm-ri-pe', type: 'checkbox', label: 'Pericarditis efusivo-constrictiva' },
      { name: 'pFracaso', id: 'pm-ri-pa', type: 'checkbox', label: 'Fracaso del AINE' },
      { name: 'pIncesante', id: 'pm-ri-pi', type: 'checkbox', label: 'Pericarditis incesante' },
      { name: 'pDerrame20', id: 'pm-ri-pd', type: 'checkbox', label: 'Derrame grande, de más de 20 mm en telediástole' },
      { name: 'pRealceExt', id: 'pm-ri-pr', type: 'checkbox', label: 'Realce pericárdico extenso en resonancia' },
      { type: 'note', text: 'PERICARDITIS: RIESGO INTERMEDIO' },
      { name: 'pIcd', id: 'pm-ri-pc', type: 'checkbox', label: 'Signos y síntomas de insuficiencia cardiaca derecha' },
      { name: 'pDerrame1020', id: 'pm-ri-pm', type: 'checkbox', label: 'Derrame moderado a grande, de 10 a 20 mm' },
      { name: 'pConstrictiva', id: 'pm-ri-pk', type: 'checkbox', label: 'Fisiología constrictiva, sea cual sea el derrame' },
      { type: 'note', text: 'MIOCARDITIS: RIESGO ALTO' },
      { name: 'mChoque', id: 'pm-ri-mc', type: 'checkbox', label: 'Insuficiencia cardiaca aguda o choque cardiogénico' },
      { name: 'mNyha', id: 'pm-ri-mn', type: 'checkbox', label: 'Disnea de clase III a IV refractaria al tratamiento' },
      { name: 'mParada', id: 'pm-ri-mp', type: 'checkbox', label: 'Parada cardiaca o síncope' },
      { name: 'mTv', id: 'pm-ri-mt', type: 'checkbox', label: 'Fibrilación ventricular o taquicardia ventricular sostenida' },
      { name: 'mBav', id: 'pm-ri-mb', type: 'checkbox', label: 'Bloqueo AV de alto grado' },
      { name: 'mFevi40', id: 'pm-ri-mf', type: 'checkbox', label: 'FEVI nueva por debajo de 40%' },
      { name: 'mRealceExt', id: 'pm-ri-mr', type: 'checkbox', label: 'Realce tardío extenso en resonancia' },
      { type: 'note', text: 'MIOCARDITIS: RIESGO INTERMEDIO' },
      { name: 'mDisnea', id: 'pm-ri-md', type: 'checkbox', label: 'Disnea nueva o progresiva' },
      { name: 'mTvns', id: 'pm-ri-mv', type: 'checkbox', label: 'Arritmias ventriculares no sostenidas' },
      { name: 'mTropo', id: 'pm-ri-mx', type: 'checkbox', label: 'Troponina que persiste elevada o vuelve a subir' },
      { name: 'mFevi4149', id: 'pm-ri-mg', type: 'checkbox', label: 'FEVI nueva de 41 a 49%, o alteraciones de la motilidad' },
      { name: 'mRealce2', id: 'pm-ri-ms', type: 'checkbox', label: 'FEVI de 50% o más con realce en 2 segmentos o más' }
    ],
    compute(v) {
      const pasos = [];
      if (v.enfermedad === 'mio') {
        const riesgo = riesgoMiocarditis(v);
        if (riesgo === 'alto') {
          pasos.push('Ingreso para vigilancia y tratamiento (I C).');
          pasos.push('Biopsia endomiocárdica en la de riesgo alto o con inestabilidad hemodinámica (I C), para buscar un subtipo histológico y el genoma viral.');
          if (!(v.mChoque || v.mNyha) && (v.mParada || v.mTv || v.mBav || v.mFevi40 || v.mRealceExt)) {
            pasos.push('Ojo: la parada o el síncope, las arritmias ventriculares sostenidas, el bloqueo de alto grado, la FEVI por debajo de 40% y el realce extenso no llevan directamente a la biopsia; se decide caso a caso según la causa sospechada.');
          }
        } else if (riesgo === 'intermedio') {
          pasos.push('Ingreso para vigilancia y tratamiento (I C).');
          pasos.push('Biopsia endomiocárdica si no responde al tratamiento convencional (I C).');
        } else {
          pasos.push('Bajo riesgo si está estable u oligosintomático, con FEVI de 50% o más y sin realce o con menos de 2 segmentos.');
          pasos.push('Debe considerarse el ingreso para vigilancia y tratamiento (IIa C).');
        }
        pasos.push('Resonancia de control en los 6 primeros meses (I C).');
        return { enfermedad: 'Miocarditis', riesgo, pasos, color: COLOR_RIESGO[riesgo] };
      }
      const riesgo = riesgoPericarditis(v);
      if (riesgo === 'alto') {
        pasos.push('Ingreso para vigilancia y tratamiento (I B) y búsqueda de la causa.');
        pasos.push('Tratamiento antiinflamatorio en el hospital.');
      } else if (riesgo === 'intermedio') {
        pasos.push('Ingreso o seguimiento estrecho, con búsqueda de la causa (Figura 7).');
      } else {
        pasos.push('Sin rasgos de riesgo alto ni intermedio: tratamiento ambulatorio sin búsqueda de la causa si responde al antiinflamatorio empírico.');
        pasos.push('Revisión estrecha en 1 a 2 semanas: el bajo riesgo se confirma si responde en ese plazo, sin derrame o leve y sin realce pericárdico.');
      }
      return { enfermedad: 'Pericarditis', riesgo, pasos, color: COLOR_RIESGO[riesgo] };
    },
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.enfermedad} de riesgo ${r.riesgo}</strong><br>` + lista(r.pasos)
        + '<br><br>' + nota('Gana el criterio más grave. Solo cuentan las casillas de la enfermedad elegida. ' + (r.enfermedad === 'Pericarditis'
          ? 'En la pericarditis aguda, la fiebre, el inicio subagudo, el derrame grande, el taponamiento y la falta de respuesta al AINE tras al menos 1 semana son también las señales mayores de mal pronóstico (Tabla 16).'
          : 'Alrededor de tres de cada cuatro miocarditis no seleccionadas son no complicadas y suelen remitir solas.'));
    },
    fragment: r => `${r.enfermedad}: riesgo ${r.riesgo}`
  },
  {
    key: 'triajeTaponamiento', title: 'Triaje del derrame con riesgo de taponamiento', accent: '#8c2e2e',
    subtitle: '¿Puncionar ya o posponer? Figura 12 de la ESC 2025',
    incompleteMsg: 'Marca lo que tenga el paciente.',
    fields: [
      { name: 'inestable', id: 'pm-tr-in', type: 'checkbox', label: 'Inestable hemodinámicamente' },
      { type: 'note', text: 'ETIOLOGÍA' },
      { name: 'maligno', id: 'pm-tr-ma', type: 'checkbox', label: 'Enfermedad maligna (2)' },
      { name: 'tb', id: 'pm-tr-tb', type: 'checkbox', label: 'Tuberculosis (2)' },
      { name: 'radio', id: 'pm-tr-ra', type: 'checkbox', label: 'Radioterapia reciente (1)' },
      { name: 'viral', id: 'pm-tr-vi', type: 'checkbox', label: 'Infección viral reciente (1)' },
      { name: 'recurrente', id: 'pm-tr-re', type: 'checkbox', label: 'Derrame recurrente (1)' },
      { name: 'renal', id: 'pm-tr-rn', type: 'checkbox', label: 'Insuficiencia renal crónica terminal (1)' },
      { name: 'inmuno', id: 'pm-tr-im', type: 'checkbox', label: 'Inmunosupresión (1)' },
      { name: 'tiroides', id: 'pm-tr-ti', type: 'checkbox', label: 'Disfunción tiroidea (-1)' },
      { name: 'autoinmune', id: 'pm-tr-au', type: 'checkbox', label: 'Enfermedad autoinmune sistémica (-1)' },
      { type: 'note', text: 'PRESENTACIÓN CLÍNICA' },
      { name: 'disnea', id: 'pm-tr-di', type: 'checkbox', label: 'Disnea o taquipnea (1)' },
      { name: 'ortopnea', id: 'pm-tr-or', type: 'checkbox', label: 'Ortopnea (3)' },
      { name: 'hipotension', id: 'pm-tr-hi', type: 'checkbox', label: 'Hipotensión, presión arterial central por debajo de 95 mmHg (0,5)' },
      { name: 'taquicardia', id: 'pm-tr-tq', type: 'checkbox', label: 'Taquicardia sinusal progresiva (1)' },
      { name: 'oliguria', id: 'pm-tr-ol', type: 'checkbox', label: 'Oliguria (1)' },
      { name: 'paradojico', id: 'pm-tr-pp', type: 'checkbox', label: 'Pulso paradójico de más de 10 mmHg (2)' },
      { name: 'dolor', id: 'pm-tr-do', type: 'checkbox', label: 'Dolor torácico pericárdico (0,5)' },
      { name: 'roce', id: 'pm-tr-ro', type: 'checkbox', label: 'Roce pericárdico (0,5)' },
      { name: 'evolucion', id: 'pm-tr-ev', type: 'select', label: 'Evolución', options: [
        { value: 'ninguna', label: 'Ni rápida ni lenta (0)' },
        { value: 'rapida', label: 'Empeoramiento rápido de los síntomas (2)' },
        { value: 'lenta', label: 'Evolución lenta (-1)' }] },
      { type: 'note', text: 'IMAGEN' },
      { name: 'derrame', id: 'pm-tr-de', type: 'select', label: 'Derrame pericárdico', options: [
        { value: 'ninguno', label: 'Sin dato (0)' },
        { value: 'grande', label: 'Grande y circunferencial (3)' },
        { value: 'moderado', label: 'Moderado (1)' },
        { value: 'pequeno', label: 'Pequeño (-1)' }] },
      { name: 'cardiomegalia', id: 'pm-tr-cm', type: 'checkbox', label: 'Cardiomegalia en la radiografía (1)' },
      { name: 'alternancia', id: 'pm-tr-al', type: 'checkbox', label: 'Alternancia eléctrica en el ECG (0,5)' },
      { name: 'microvoltaje', id: 'pm-tr-mv', type: 'checkbox', label: 'Microvoltaje en el ECG (1)' },
      { name: 'colapsoAd', id: 'pm-tr-ad', type: 'checkbox', label: 'Colapso de la aurícula derecha (1)' },
      { name: 'cava', id: 'pm-tr-vc', type: 'checkbox', label: 'Vena cava inferior dilatada y no colapsable (1,5)' },
      { name: 'colapsoVd', id: 'pm-tr-vd', type: 'checkbox', label: 'Colapso del ventrículo derecho (1,5)' },
      { name: 'colapsoAi', id: 'pm-tr-ai', type: 'checkbox', label: 'Colapso de la aurícula izquierda (2)' },
      { name: 'flujos', id: 'pm-tr-fl', type: 'checkbox', label: 'Variación respiratoria de los flujos mitral y tricuspídeo (1)' },
      { name: 'bamboleo', id: 'pm-tr-ba', type: 'checkbox', label: 'Corazón bamboleante (1)' }
    ],
    compute(v) {
      const t = triajeTaponamiento(v);
      const pasos = [];
      let color;
      let titulo;
      if (t.total > 6 && t.categorias >= 2) {
        color = C_ROJO;
        titulo = `${coma(t.total)} puntos: pericardiocentesis urgente`;
        pasos.push('Más de 6 puntos de al menos dos categorías: la leyenda de la figura pide considerar la pericardiocentesis inmediata, y el texto dice que más de 6 indica una pericardiocentesis urgente.');
      } else if (t.total > 6) {
        color = C_AMBAR;
        titulo = `${coma(t.total)} puntos, de una sola categoría`;
        pasos.push('Más de 6 puntos, pero de una sola categoría: la figura y el texto indican la pericardiocentesis; la leyenda pide puntos de al menos dos categorías para la inmediata.');
      } else if (t.total === 6) {
        color = C_AMBAR;
        titulo = '6 puntos justos: la guía da dos cortes';
        pasos.push('La figura lleva a la pericardiocentesis con drenaje con 6 puntos o más; la leyenda y el texto piden más de 6. La guía no resuelve la diferencia: decide la clínica.');
      } else {
        color = C_VERDE;
        titulo = `${coma(t.total)} puntos: puede posponerse`;
        pasos.push('Por debajo del corte: posponer la pericardiocentesis y dar tratamiento antiinflamatorio empírico.');
      }
      if (t.total >= 6) pasos.push('Tras la pericardiocentesis con drenaje: si mejora, seguimiento ambulatorio; si no, ventana pericárdica.');
      if (v.inestable) {
        return {
          ...t, color: C_ROJO, titulo: 'Inestable: pericardiocentesis sin demora',
          pasos: [
            'En el paciente inestable el drenaje se hace sin demora, sin esperar a ninguna puntuación (11.8.3).',
            'Mientras llega: nada de ventilación con presión positiva ni diuréticos; los líquidos pueden estabilizar temporalmente.',
            'Tras el drenaje: si mejora, seguimiento ambulatorio; si no, ventana pericárdica.'
          ]
        };
      }
      return { ...t, titulo, pasos, color };
    },
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.pasos)
        + `<br><br>${nota(`Etiología ${coma(r.etiologia)}, presentación clínica ${coma(r.clinica)}, imagen ${coma(r.imagen)}: total ${coma(r.total)}; categorías que suman, ${r.categorias}. Es un consenso de expertos. La figura parte de un taponamiento ya diagnosticado y su tabla se titula para el derrame con riesgo de progresar a taponamiento.`)}`;
    },
    fragment: r => r.titulo
  },
  {
    key: 'dosisPericarditis', title: 'Dosis y duración en la pericarditis', accent: '#8c3a4f',
    subtitle: 'Aspirina, AINE, colchicina, prednisona y anakinra. Tabla 13 de la ESC 2025',
    incompleteMsg: 'Escribe el peso.',
    fields: [
      { name: 'peso', id: 'pm-do-pe', type: 'number', step: '0.1', label: 'Peso (kg)', placeholder: 'ej. 68', row: 'r1' },
      { name: 'episodio', id: 'pm-do-ep', type: 'select', label: 'Episodio', row: 'r1', options: [
        { value: 'primero', label: 'Primer episodio' },
        { value: 'recurrencia', label: 'Incesante o recurrente' }] },
      { name: 'farmaco', id: 'pm-do-fa', type: 'select', label: 'Antiinflamatorio que acompaña a la colchicina', options: [
        { value: 'ibuprofeno', label: 'Ibuprofeno' },
        { value: 'aspirina', label: 'Aspirina' },
        { value: 'indometacina', label: 'Indometacina' },
        { value: 'prednisona', label: 'Prednisona (si los anteriores fallan o están contraindicados)' },
        { value: 'anakinra', label: 'Anakinra (solo en recurrencias)' }] },
      { name: 'renal', id: 'pm-do-rn', type: 'select', label: 'Función renal', options: [
        { value: 'normal', label: 'Normal o levemente reducida' },
        { value: 'moderada', label: 'Insuficiencia renal moderada' },
        { value: 'grave', label: 'Insuficiencia renal grave' }] },
      { name: 'isquemica', id: 'pm-do-is', type: 'checkbox', label: 'Cardiopatía isquémica, o ya toma aspirina como antiagregante' }
    ],
    compute(v) {
      if (v.peso === null || v.peso === undefined) return null;
      if (v.peso < 30 || v.peso > 250) return { error: 'Revisa el peso (30 a 250 kg).' };
      const pasos = [];
      let color = C_AZUL;
      const recurrente = v.episodio === 'recurrencia';
      const col = colchicinaPericarditis(v.peso, v.renal);
      pasos.push(`<strong>Colchicina</strong> (I A): 0,5 mg ${col === 'una' ? 'una vez al día' : 'cada 12 h'}${col === 'una' ? (v.peso < 70 ? ', por pesar menos de 70 kg' : ', por la insuficiencia renal grave') : ''}, durante al menos ${recurrente ? '6' : '3'} meses. Sin descenso: se retira la última, tras una remisión estable.`);
      pasos.push('Antes de dar la colchicina, revisar los demás fármacos: con claritromicina o ciclosporina y daño renal o hepático está contraindicada (etiqueta de Estados Unidos, 2023).');
      if (v.farmaco === 'aspirina' || v.farmaco === 'ibuprofeno' || v.farmaco === 'indometacina') {
        const d = {
          aspirina: ['Aspirina', '750 a 1000 mg cada 8 h', '250 mg'],
          ibuprofeno: ['Ibuprofeno', '600 a 800 mg cada 8 h', '200 mg'],
          indometacina: ['Indometacina', '25 a 50 mg cada 8 h', '25 mg']
        }[v.farmaco];
        pasos.push(`<strong>${d[0]}</strong> (I B): ${d[1]} durante 1 a 2 semanas, hasta que ceden los síntomas y se normaliza la PCR; después, bajar ${d[2]} cada 1 a 2 semanas. Siempre con inhibidor de la bomba de protones.`);
        if (v.farmaco === 'indometacina' && !recurrente) pasos.push('La indometacina suele reservarse para las formas incesantes o recurrentes; como primer AINE se prefiere el ibuprofeno.');
        if (v.farmaco !== 'aspirina' && v.isquemica) { color = C_AMBAR; pasos.push('Con cardiopatía isquémica se prefiere la aspirina, y es la primera opción si ya la toma como antiagregante.'); }
        if (v.renal !== 'normal') { color = C_AMBAR; pasos.push('La dosis plena de aspirina o AINE es para la función renal normal o levemente reducida: con insuficiencia moderada o grave, ajustar la dosis o usar corticoides.'); }
      } else if (v.farmaco === 'prednisona') {
        color = C_AMBAR;
        pasos.push(`<strong>Prednisona</strong> (IIa C): 0,2 a 0,5 mg/kg/día, es decir ${coma(redondeo(v.peso * 0.2))} a ${coma(redondeo(v.peso * 0.5))} mg/día, durante 2 a 4 semanas, con un descenso de varios meses (Tabla 14), lento por debajo de 15 mg/día.`);
        pasos.push('Solo si la aspirina o los AINE están contraindicados o fracasan, o hay una indicación específica; no como primera opción (III C).');
        pasos.push('Calcio de 1200 a 1500 mg/día y vitamina D de 800 a 1000 UI/día a todos; bisfosfonato en varones de 50 años o más y mujeres posmenopáusicas con un tratamiento largo de 5 a 7,5 mg/día o más.');
      } else if (v.farmaco === 'anakinra') {
        if (!recurrente) {
          color = C_ROJO;
          pasos.push('<strong>Anakinra</strong>: solo en las recurrencias, no en el primer episodio (Tabla 13).');
        } else {
          color = C_AMBAR;
          const min = Math.min(v.peso * 1, 100);
          const max = Math.min(v.peso * 2, 100);
          pasos.push(`<strong>Anakinra</strong> (I A): 1 a 2 mg/kg/día hasta 100 mg/día, es decir ${coma(redondeo(min))} a ${coma(redondeo(max))} mg/día, durante al menos 6 meses, con descenso de al menos 3 a 6 meses tras la remisión.`);
          pasos.push('Indicación: recurrencia tras fracasar la colchicina y los corticoides, con PCR elevada (I A); con inflamación en la resonancia, aunque la PCR sea normal (IIa C).');
        }
      }
      if (v.peso === 70) {
        color = C_AMBAR;
        pasos.push('Con 70 kg justos, la Tabla 13 da la colchicina cada 12 h (una vez al día es por debajo de 70 kg), pero la prevención del síndrome pospericardiotomía la da una vez al día hasta 70 kg inclusive.');
      }
      return { pasos, color };
    },
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      return lista(r.pasos)
        + '<br><br>' + nota('La dosis de ataque se mantiene hasta que ceden los síntomas y se normalizan la PCR, el ECG y el ecocardiograma. Vigilancia con hemograma, creatinina, CK, transaminasas, PCR y ecocardiograma.');
    },
    fragment: r => r.error ? 'Datos no válidos' : 'Pauta calculada'
  },
  {
    key: 'descensoCorticoidePericarditis', title: 'Descenso de la prednisona en la pericarditis', accent: '#6b2e45',
    subtitle: '¿Cuánto y cada cuánto bajar? Tabla 14 de la ESC 2025',
    incompleteMsg: 'Escribe la dosis actual de prednisona.',
    fields: [
      { name: 'dosis', id: 'pm-dc-do', type: 'number', step: '0.25', label: 'Dosis actual de prednisona (mg/día)', placeholder: 'ej. 20' },
      { name: 'asintomatico', id: 'pm-dc-as', type: 'checkbox', label: 'Está asintomático' },
      { name: 'pcrNormal', id: 'pm-dc-pc', type: 'checkbox', label: 'La PCR es normal' }
    ],
    compute(v) {
      if (v.dosis === null || v.dosis === undefined) return null;
      if (v.dosis <= 0 || v.dosis > 100) return { error: 'Revisa la dosis (más de 0 y hasta 100 mg/día).' };
      const e = escalonPrednisona(v.dosis);
      const pasos = [];
      let color = C_VERDE;
      let titulo = `Bajar ${e.baja} ${e.cada}`;
      if (!(v.asintomatico && v.pcrNormal)) {
        color = C_ROJO;
        titulo = 'No bajar todavía';
        pasos.push(`Cada bajada se hace solo con el paciente asintomático y la PCR normal, sobre todo por debajo de 25 mg/día. Cuando se cumplan, el escalón es de ${e.baja} ${e.cada}.`);
        pasos.push('Si recae durante el descenso: seguir con la colchicina y añadir un AINE, en lugar de subir el corticoide.');
      } else {
        pasos.push(`Fila de la Tabla 14: ${e.fila}.`);
      }
      if (v.dosis > 25) pasos.push('Las dosis de más de 25 mg/día se evitan salvo casos especiales, y solo unos días, con descenso rápido hasta 25 mg/día.');
      if (v.dosis === 25) pasos.push('Los 25 mg/día figuran en dos filas de la tabla; como la nota manda un descenso rápido hasta 25 mg/día, desde ahí se aplica el escalón lento.');
      if (v.dosis < 15) pasos.push('Por debajo de 15 mg/día está el umbral habitual de las recurrencias: el descenso es especialmente lento.');
      pasos.push('Calcio de 1200 a 1500 mg/día y vitamina D de 800 a 1000 UI/día a todos; bisfosfonato en varones de 50 años o más y mujeres posmenopáusicas con un tratamiento largo de 5 a 7,5 mg/día o más.');
      return { titulo, pasos, color };
    },
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.pasos)
        + '<br><br>' + nota('Prednisona 25 mg equivale a metilprednisolona 20 mg. La colchicina se retira la última, tras una remisión estable.');
    },
    fragment: r => r.error ? 'Datos no válidos' : r.titulo
  }
];

export default { calculators };
