// topics/antifosfolipido-sjogren/calculators.js - Las tres herramientas del tema.
// Fuentes: [1] Tektonidou 2019, EULAR de SAF; [2] Ramos-Casals 2020, EULAR del Sjögren;
// [3] Shiboski 2017, criterios ACR/EULAR 2016 del Sjögren.
//   - tratamientoSaf: recuadro 1 de [1] ("High-risk aPL profile. The presence (in 2 or more occasions at
//     least 12 weeks apart) of lupus anticoagulant ..., or of double ... or triple ... aPL positivity, or
//     the presence of persistently high aPL titres"; bajo riesgo: "Isolated aCL or antibeta2
//     glycoprotein I antibodies at low-medium titres, particularly if transiently positive") y las
//     recomendaciones 1 a 7 de la tabla 1, con su nivel de evidencia. El embarazo (8 a 11) no entra: va
//     en su escala, sin calculadora.
//   - criteriosSjogren: tabla 3 de [3], con la entrada y las exclusiones.
//   - bocaSecaSjogren: figura 1 de [2], leída en la página renderizada: flujo no estimulado de menos de
//     0,1 ml/min, luego estimulado ("> 0.7 mL/min" leve, "0.1-0.7 mL/min" moderada, "< 0.1 mL/min"
//     grave), y el texto de la recomendación 2. Con el no estimulado de 0,1 o más, la figura no gradúa,
//     y la calculadora lo dice en lugar de inventar un grado.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const coma = n => String(n).replace('.', ',');
const num = x => (x === '' || x === null || x === undefined || isNaN(Number(x))) ? null : Number(x);

/* ---------- Perfil de antifosfolípidos y tratamiento del SAF ---------- */

export function perfilAntifosfolipido(v) {
  const positivos = ['al', 'acl', 'ab2'].filter(k => v[k]).length;
  const triple = positivos === 3;
  if (positivos === 0) return { nivel: 'ninguno', triple: false, positivos };
  if (!v.persistente) return { nivel: 'sin-confirmar', triple, positivos };
  const alto = v.al || positivos >= 2 || v.titulosAltos;
  return { nivel: alto ? 'alto' : 'bajo', triple, positivos };
}

export function tratamientoSaf(v) {
  if (!v.escenario) return null;
  const perfil = perfilAntifosfolipido(v);
  const recs = [];
  const avisos = [];
  let titulo;
  let color = C_AZUL;

  if (perfil.nivel === 'ninguno') {
    avisos.push('Marca qué anticuerpos son positivos: el perfil decide la profilaxis primaria y el anticoagulante.');
  } else if (perfil.nivel === 'sin-confirmar') {
    avisos.push('Sin una segunda determinación positiva separada al menos 12 semanas, el perfil no puede llamarse de alto riesgo. Repetir los anticuerpos.');
  }

  const perfilTexto = {
    ninguno: 'sin anticuerpos marcados',
    'sin-confirmar': 'sin confirmar',
    alto: 'alto riesgo',
    bajo: 'bajo riesgo'
  }[perfil.nivel];

  const sinPerfil = perfil.nivel === 'ninguno' || perfil.nivel === 'sin-confirmar';
  if (sinPerfil && (v.escenario === 'portador' || v.escenario === 'les')) {
    return {
      titulo: 'Perfil sin confirmar: repetir los anticuerpos a las 12 semanas',
      color: C_AMBAR,
      recs: ['La profilaxis con aspirina depende del perfil (alto o bajo riesgo), y el perfil exige anticuerpos persistentes.'],
      avisos, perfil: perfil.nivel, perfilTexto, triple: perfil.triple
    };
  }

  switch (v.escenario) {
    case 'portador':
      if (perfil.nivel === 'alto') {
        titulo = 'Portador con perfil de alto riesgo: aspirina a dosis baja';
        color = C_AMBAR;
        recs.push('Aspirina 75 a 100 mg/día, con o sin factores de riesgo cardiovascular (recomendada, 2a/B).');
      } else {
        titulo = 'Portador sin perfil de alto riesgo';
        recs.push('La EULAR recomienda aspirina en el portador asintomático solo con perfil de alto riesgo. Con otro perfil no da una recomendación de aspirina.');
      }
      break;
    case 'les':
      if (perfil.nivel === 'alto') {
        titulo = 'Lupus con perfil de alto riesgo: aspirina a dosis baja';
        color = C_AMBAR;
        recs.push('Aspirina a dosis baja (recomendada, 2a/B).');
      } else {
        titulo = 'Lupus sin perfil de alto riesgo: aspirina a considerar';
        recs.push('Con perfil de bajo riesgo, la aspirina a dosis baja puede considerarse (2b/C).');
      }
      break;
    case 'obstetrico':
      titulo = 'Antecedente solo de SAF obstétrico, fuera del embarazo';
      color = C_AMBAR;
      recs.push('Aspirina a dosis baja tras valorar el riesgo y el beneficio: perfil, factores de riesgo cardiovascular, intolerancia o contraindicación a la aspirina (recomendada, 2b/B).');
      avisos.push('En el embarazo la pauta es otra: aspirina con o sin heparina según el antecedente (escala «SAF y embarazo»).');
      break;
    case 'venosa':
      titulo = 'Primera trombosis venosa: antivitamina K con INR de 2 a 3';
      color = C_ROJO;
      recs.push('Heparina no fraccionada o de bajo peso, puente con antivitamina K y luego antivitamina K con INR objetivo de 2 a 3 (1b/B).');
      if (v.provocada) {
        recs.push('Provocada: la duración que se daría sin SAF, según las guías internacionales (5/D); más larga si el perfil es de alto riesgo repetido o hay otros factores de recurrencia.');
      } else {
        recs.push('No provocada: anticoagulación a largo plazo (2b/B).');
      }
      if (v.sinInr) {
        recs.push(perfil.triple
          ? 'No alcanza el INR o tiene contraindicación a la antivitamina K, pero es triple positivo: el rivaroxabán no se usa (1b/B).'
          : 'No alcanza el INR pese a buena adherencia, o tiene contraindicación a la antivitamina K: puede considerarse un anticoagulante oral directo (5/D).');
      }
      break;
    case 'arterial':
      titulo = 'Primera trombosis arterial: antivitamina K mejor que aspirina sola';
      color = C_ROJO;
      recs.push('Antivitamina K mejor que aspirina sola (2b/C).');
      recs.push('INR de 2 a 3 o de 3 a 4 según el riesgo individual de recurrencia y de hemorragia (1b/B); INR de 2 a 3 con aspirina puede considerarse (4/C).');
      recs.push('Ningún anticoagulante oral directo en el SAF con eventos arteriales (5/D).');
      break;
    case 'recurrente':
      titulo = 'Recurrencia pese a la antivitamina K';
      color = C_ROJO;
      recs.push('Primero, investigar y educar sobre la adherencia, con INR frecuentes (5/D), y en la arterial, buscar otras causas: factores de riesgo cardiovascular, cáncer, otros estados trombofílicos.');
      if (v.inrEnRango) {
        recs.push('Con el INR en rango: añadir aspirina, subir el INR objetivo a 3 a 4 o pasar a heparina de bajo peso (4 a 5/D).');
      } else {
        recs.push('Si el INR no estaba en rango, la recurrencia no es todavía un fallo del tratamiento: corregir la anticoagulación antes de cambiar de estrategia.');
      }
      break;
    default:
      return null;
  }

  if (perfil.triple && ['venosa', 'arterial', 'recurrente'].includes(v.escenario)) {
    avisos.push('Triple positividad: el rivaroxabán no se usa por el alto riesgo de recurrencia (1b/B).');
  }

  return { titulo, color, recs, avisos, perfil: perfil.nivel, perfilTexto, triple: perfil.triple };
}

/* ---------- Criterios ACR/EULAR 2016 del Sjögren ---------- */

const ITEMS_SJOGREN = [
  ['biopsia', 3, 'Sialoadenitis linfocítica focal con índice de focos de 1 o más'],
  ['antiRo', 3, 'Anti-Ro/SSA positivo'],
  ['oss', 1, 'OSS de 5 o más (o van Bijsterveld de 4 o más) en al menos un ojo'],
  ['schirmer', 1, 'Schirmer de 5 mm en 5 minutos o menos en al menos un ojo'],
  ['flujo', 1, 'Flujo salival no estimulado de 0,1 ml/min o menos']
];

export function criteriosSjogren(v) {
  const presentes = ITEMS_SJOGREN.filter(([k]) => v[k]);
  const puntos = presentes.reduce((s, [, p]) => s + p, 0);
  const entrada = !!(v.sintoma || v.essdai);
  const cumple = entrada && !v.exclusion && puntos >= 4;
  let titulo;
  let color;
  if (v.exclusion) {
    titulo = 'No se aplican: hay un criterio de exclusión';
    color = C_AMBAR;
  } else if (!entrada) {
    titulo = 'No se aplican: falta el criterio de entrada';
    color = C_AMBAR;
  } else if (cumple) {
    titulo = `${puntos} puntos: cumple los criterios de Sjögren`;
    color = C_ROJO;
  } else {
    titulo = `${puntos} punto${puntos === 1 ? '' : 's'}: no cumple los criterios`;
    color = C_VERDE;
  }
  return { puntos, cumple, entrada, titulo, color, presentes: presentes.map(([, p, t]) => `${t} (${p})`) };
}

/* ---------- Función salival y tratamiento de la boca seca ---------- */

export function bocaSecaSjogren(v) {
  const uwsf = num(v.uwsf);
  if (uwsf === null || uwsf < 0) return null;
  const swsf = num(v.swsf);
  const criterio = uwsf <= 0.1;
  const recs = [];
  const avisos = [];
  let titulo;
  let color = C_AZUL;
  let grado = null;

  if (uwsf >= 0.1) {
    titulo = `Flujo no estimulado de ${coma(uwsf)} ml/min: la figura de la EULAR no pasa al estimulado`;
    recs.push('El algoritmo mide el flujo estimulado solo cuando el no estimulado es de menos de 0,1 ml/min, y con este valor no gradúa la disfunción.');
    recs.push('Descartar otras causas de la sensación de sequedad (candidiasis, boca ardiente): la sensación subjetiva a menudo no coincide con la función.');
  } else if (swsf === null || swsf < 0) {
    titulo = `Flujo no estimulado de ${coma(uwsf)} ml/min: falta el estimulado`;
    color = C_AMBAR;
    recs.push('Medir el flujo salival total estimulado para graduar la disfunción y elegir el tratamiento.');
  } else if (swsf > 0.7) {
    grado = 'leve';
    titulo = 'Disfunción normal o leve: estimulación no farmacológica';
    color = C_VERDE;
    recs.push('Estimulantes gustativos (caramelos ácidos y pastillas sin azúcar, xilitol) o mecánicos (chicle sin azúcar).');
    recs.push('Sin respuesta o si no los quiere: pilocarpina o cevimelina; después, sustitutos de la saliva.');
  } else if (swsf >= 0.1) {
    grado = 'moderada';
    titulo = 'Disfunción moderada: estimulación farmacológica';
    color = C_AMBAR;
    recs.push('Pilocarpina o cevimelina (1b/B), junto con la estimulación no farmacológica. Subir la dosis poco a poco, hasta 15 a 20 mg/día si se puede, para reducir la sudoración.');
    recs.push('Sin respuesta o con intolerancia: N-acetilcisteína, bromhexina o anetoltritiona de rescate, o sustitutos de la saliva.');
  } else {
    grado = 'grave';
    titulo = 'Disfunción grave: sustitutos de la saliva';
    color = C_ROJO;
    recs.push('Sustitutos de la saliva de pH neutro, con flúor y electrolitos (aerosol, gel o colutorio): la glándula ya no puede estimularse.');
    recs.push('Gel de fluoruro sódico de pH neutro para todos, para prevenir la caries rampante.');
  }

  avisos.push('Ni hidroxicloroquina, ni glucocorticoide oral, ni inmunosupresores, ni rituximab para la boca seca.');
  return { titulo, color, recs, avisos, grado, criterio };
}

export const calculators = [
  {
    key: 'tratamientoSaf', title: 'Perfil de antifosfolípidos y tratamiento del SAF', accent: C_ROJO,
    subtitle: 'Profilaxis y anticoagulación fuera del embarazo. EULAR 2019',
    incompleteMsg: 'Elige la situación clínica.',
    fields: [
      { name: 'escenario', id: 'as-tr-es', type: 'select', label: 'Situación', options: [
        { value: '', label: 'Elige' },
        { value: 'portador', label: 'Portador asintomático de antifosfolípidos' },
        { value: 'les', label: 'Lupus sin trombosis ni complicaciones del embarazo' },
        { value: 'obstetrico', label: 'Antecedente solo de SAF obstétrico, fuera del embarazo' },
        { value: 'venosa', label: 'SAF con primera trombosis venosa' },
        { value: 'arterial', label: 'SAF con primera trombosis arterial' },
        { value: 'recurrente', label: 'Trombosis recurrente pese a la antivitamina K' }] },
      { type: 'note', text: 'ANTICUERPOS POSITIVOS' },
      { name: 'al', id: 'as-tr-al', type: 'checkbox', label: 'Anticoagulante lúpico' },
      { name: 'acl', id: 'as-tr-ac', type: 'checkbox', label: 'Anticardiolipina IgG o IgM' },
      { name: 'ab2', id: 'as-tr-ab', type: 'checkbox', label: 'Anti-β2-glicoproteína I IgG o IgM' },
      { name: 'titulosAltos', id: 'as-tr-ta', type: 'checkbox', label: 'Títulos altos (anticardiolipina de más de 40 GPL o MPL o sobre el percentil 99)' },
      { name: 'persistente', id: 'as-tr-pe', type: 'checkbox', label: 'Positivos en 2 o más ocasiones separadas 12 semanas o más' },
      { type: 'note', text: 'SEGÚN LA SITUACIÓN' },
      { name: 'provocada', id: 'as-tr-pr', type: 'checkbox', label: 'La trombosis venosa fue provocada' },
      { name: 'sinInr', id: 'as-tr-si', type: 'checkbox', label: 'No alcanza el INR pese a buena adherencia, o no puede tomar antivitamina K' },
      { name: 'inrEnRango', id: 'as-tr-ir', type: 'checkbox', label: 'En la recurrencia, el INR estaba en rango' }
    ],
    compute: v => tratamientoSaf(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      html += '<br>' + nota('Perfil: ' + r.perfilTexto + (r.triple ? ', con triple positividad' : '') + '.');
      if (r.recs.length) html += '<br><br>' + lista(r.recs);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Para todos: control estricto de los factores de riesgo cardiovascular y heparina de bajo peso en la cirugía, la hospitalización, la inmovilización y el puerperio. La evidencia de alta calidad es escasa; muchas recomendaciones son de opinión de expertos.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'criteriosSjogren', title: 'Criterios ACR/EULAR 2016 del Sjögren', accent: C_AZUL,
    subtitle: 'Clasificación del Sjögren primario. Shiboski 2017',
    incompleteMsg: 'Marca la entrada y los criterios presentes.',
    fields: [
      { type: 'note', text: 'ENTRADA (AL MENOS UNA)' },
      { name: 'sintoma', id: 'as-sj-si', type: 'checkbox', label: 'Sequedad ocular u oral (alguna de las 5 preguntas de la AECG)' },
      { name: 'essdai', id: 'as-sj-es', type: 'checkbox', label: 'Sospecha por un dominio del ESSDAI con algún ítem positivo' },
      { type: 'note', text: 'EXCLUSIÓN' },
      { name: 'exclusion', id: 'as-sj-ex', type: 'checkbox', label: 'Radioterapia de cabeza y cuello, hepatitis C con PCR positiva, sida, sarcoidosis, amiloidosis, injerto contra huésped o enfermedad por IgG4' },
      { type: 'note', text: 'CRITERIOS' },
      { name: 'biopsia', id: 'as-sj-bi', type: 'checkbox', label: 'Biopsia labial: sialoadenitis linfocítica focal con índice de 1 o más (3)' },
      { name: 'antiRo', id: 'as-sj-ro', type: 'checkbox', label: 'Anti-Ro/SSA positivo (3)' },
      { name: 'oss', id: 'as-sj-os', type: 'checkbox', label: 'OSS de 5 o más, o van Bijsterveld de 4 o más, en un ojo (1)' },
      { name: 'schirmer', id: 'as-sj-sc', type: 'checkbox', label: 'Schirmer de 5 mm en 5 minutos o menos en un ojo (1)' },
      { name: 'flujo', id: 'as-sj-fl', type: 'checkbox', label: 'Flujo salival no estimulado de 0,1 ml/min o menos (1)' }
    ],
    compute: v => criteriosSjogren(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.presentes.length) html += '<br>' + lista(r.presentes);
      return html + '<br><br>' + nota('Se clasifica con 4 puntos o más, con entrada y sin exclusiones: sensibilidad de 96% y especificidad de 95% en la validación. Son criterios de clasificación para estudios, no de diagnóstico. Los anti-La/SSB sin anti-Ro no puntúan. Quien toma anticolinérgicos debe suspenderlos el tiempo suficiente antes de medir la sequedad.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'bocaSecaSjogren', title: 'Función salival y tratamiento de la boca seca', accent: C_AMBAR,
    subtitle: 'Sjögren. Figura 1 de la EULAR 2020',
    incompleteMsg: 'Escribe el flujo salival no estimulado.',
    fields: [
      { name: 'uwsf', id: 'as-bs-uw', type: 'number', label: 'Flujo salival total no estimulado (ml/min)' },
      { name: 'swsf', id: 'as-bs-sw', type: 'number', label: 'Flujo salival total estimulado (ml/min), si el anterior es de menos de 0,1', required: false }
    ],
    compute: v => bocaSecaSjogren(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.recs.length) html += '<br>' + lista(r.recs);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      html += '<br><br>' + nota(r.criterio
        ? 'Un flujo no estimulado de 0,1 ml/min o menos suma además 1 punto en los criterios ACR/EULAR 2016.'
        : 'Este flujo no estimulado no suma el punto de los criterios ACR/EULAR 2016 (0,1 ml/min o menos).');
      return html;
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
