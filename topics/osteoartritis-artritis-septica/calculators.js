// topics/osteoartritis-artritis-septica/calculators.js - Las dos herramientas del tema.
// Fuentes: [1] OARSI 2019 (Bannuru), tablas II a IV leídas en la página renderizada y el texto de
// resultados; [3] guía SANJO 2023; [4] Thomsen 2006, N Engl J Med.
//   - oarsiTratamiento: tablas II (rodilla), III (cadera) y IV (poliarticular). Donde la tabla y el
//     texto de la guía no coinciden, manda el texto y se avisa: en la rodilla con fragilidad, el texto
//     dice que el ejercicio acuático no se recomienda y no nombra otras opciones no farmacológicas; en la
//     cadera con dolor generalizado, el texto excluye las ayudas para la marcha y la tabla las incluye.
//   - liquidoSinovial: 2000 leucocitos y 75% de polimorfonucleares ([4]); más de 50 000 sugiere, menos
//     de 25 000 baja la probabilidad, ninguno vale en el inmunodeprimido, los cristales no descartan la
//     infección ([3]).

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;

const IA = 'Infiltración: el corticoide alivia de forma aguda (1 a 2 semanas) y a corto plazo (4 a 6 semanas); el ácido hialurónico tiene efecto más allá de 12 semanas y mejor perfil a largo plazo que repetir el corticoide.';
const MITIGAR = 'Si aun así se decide un AINE oral: la dosis más baja, el menor tiempo y protección gástrica con inhibidor de bomba.';
const PROGRAMA = 'Valorar un programa multidisciplinario de dolor crónico o generalizado.';
const PESO_CADERA = 'El control dietético del peso no mejora los síntomas de la cadera, pero puede indicarse con un IMC de 30 o más como parte de un estilo de vida sano.';

const OARSI = {
  rodilla: {
    nucleo: 'Educación; ejercicio terrestre estructurado (fortalecimiento, cardiovascular, equilibrio) o cuerpo y mente (tai chi, yoga), con o sin control dietético del peso.',
    ninguna: { n1a: ['AINE tópico'], n1b: ['AINE oral no selectivo', 'AINE no selectivo con inhibidor de bomba', 'Inhibidor de la COX-2', 'Corticoide intraarticular', 'Ejercicio acuático', 'Ayudas para la marcha', 'Programas de autocuidado'], n2: ['Ácido hialurónico intraarticular', 'Terapia cognitivo conductual con ejercicio'], bp: [IA] },
    gi: { n1a: ['AINE tópico'], n1b: ['Inhibidor de la COX-2', 'Corticoide intraarticular', 'Ácido hialurónico intraarticular', 'Ejercicio acuático', 'Ayudas para la marcha', 'Programas de autocuidado'], n2: ['AINE no selectivo con inhibidor de bomba', 'Terapia cognitivo conductual con ejercicio'], bp: [IA, MITIGAR] },
    cv: { n1a: ['AINE tópico'], n1b: ['Corticoide intraarticular', 'Ácido hialurónico intraarticular', 'Ejercicio acuático', 'Ayudas para la marcha', 'Programas de autocuidado'], n2: ['Terapia cognitivo conductual con ejercicio'], bp: [IA, MITIGAR], no: ['Ningún AINE oral; el inhibidor de la COX-2, fuertemente en contra'] },
    fragilidad: { n1a: ['AINE tópico'], n1b: ['Corticoide intraarticular', 'Ácido hialurónico intraarticular'], n2: [], bp: [IA, MITIGAR], no: ['Ningún AINE oral', 'Ejercicio acuático, por el riesgo de lesión'], aviso: 'El texto de la guía no nombra otras opciones no farmacológicas para este perfil además del núcleo.' },
    dolor: { n1a: [], n1b: ['AINE oral no selectivo', 'AINE no selectivo con inhibidor de bomba', 'Inhibidor de la COX-2', 'Ejercicio acuático', 'Terapia cognitivo conductual (con o sin ejercicio)', 'Programas de autocuidado', 'Ayudas para la marcha'], n2: ['Duloxetina', 'Corticoide intraarticular', 'Ácido hialurónico intraarticular', 'AINE tópico'], bp: [PROGRAMA, IA], aviso: 'Ningún tratamiento recibió recomendación fuerte en este perfil. Con AINE tópico y oral a la vez, vigilar la dosis total.' }
  },
  cadera: {
    nucleo: 'Educación y ejercicio terrestre estructurado (fortalecimiento, cardiovascular, equilibrio).',
    ninguna: { n1a: [], n1b: ['AINE oral no selectivo', 'Ejercicio cuerpo y mente', 'Programas de autocuidado', 'Ayudas para la marcha'], n2: ['AINE no selectivo con inhibidor de bomba', 'Inhibidor de la COX-2'], bp: [PESO_CADERA] },
    gi: { n1a: [], n1b: ['Inhibidor de la COX-2', 'Ejercicio cuerpo y mente', 'Programas de autocuidado', 'Ayudas para la marcha'], n2: ['AINE no selectivo con inhibidor de bomba'], bp: [PESO_CADERA, MITIGAR] },
    cv: { n1a: [], n1b: ['Ejercicio cuerpo y mente', 'Programas de autocuidado', 'Ayudas para la marcha'], n2: [], bp: [MITIGAR], no: ['Ningún AINE oral recomendado'] },
    fragilidad: { n1a: [], n1b: ['Ejercicio cuerpo y mente', 'Programas de autocuidado', 'Ayudas para la marcha'], n2: [], bp: [MITIGAR], no: ['Ningún AINE oral recomendado'] },
    dolor: { n1a: [], n1b: ['Ejercicio cuerpo y mente'], n2: ['AINE oral no selectivo', 'AINE no selectivo con inhibidor de bomba', 'Inhibidor de la COX-2', 'Terapia cognitivo conductual', 'Programas de autocuidado'], bp: [PROGRAMA, PESO_CADERA, MITIGAR], aviso: 'Sobre las ayudas para la marcha en este perfil, la tabla y el texto de la guía no coinciden: la tabla las incluye y el texto las excluye.' },
    comun: ['Ningún tratamiento recibió recomendación fuerte en la cadera.', 'Las infiltraciones intraarticulares no se recomiendan en la cadera.']
  },
  poliarticular: {
    nucleo: 'Educación y ejercicio terrestre estructurado (fortalecimiento, cardiovascular, equilibrio).',
    ninguna: { n1a: [], n1b: ['AINE oral no selectivo', 'AINE tópico', 'Ejercicio cuerpo y mente', 'Control dietético del peso (con o sin ejercicio)', 'Programas de autocuidado', 'Ayudas para la marcha'], n2: ['AINE no selectivo con inhibidor de bomba', 'Inhibidor de la COX-2'], bp: [] },
    gi: { n1a: [], n1b: ['Inhibidor de la COX-2', 'Ejercicio cuerpo y mente', 'Control dietético del peso (con o sin ejercicio)', 'Programas de autocuidado', 'Ayudas para la marcha'], n2: ['AINE no selectivo con inhibidor de bomba', 'AINE tópico'], bp: [MITIGAR] },
    cv: { n1a: [], n1b: ['Ejercicio cuerpo y mente', 'Control dietético del peso (con o sin ejercicio)', 'Programas de autocuidado', 'Ayudas para la marcha'], n2: ['AINE tópico'], bp: [MITIGAR], no: ['Ningún AINE oral recomendado'] },
    fragilidad: { n1a: [], n1b: ['Ejercicio cuerpo y mente', 'Programas de autocuidado', 'Ayudas para la marcha'], n2: ['AINE tópico'], bp: [MITIGAR], no: ['Ningún AINE oral recomendado', 'Control dietético del peso, por el riesgo de adelgazar'] },
    dolor: { n1a: [], n1b: ['Ejercicio cuerpo y mente', 'Terapia cognitivo conductual', 'Control dietético del peso (con o sin ejercicio)', 'Programas de autocuidado', 'Ayudas para la marcha'], n2: ['AINE oral no selectivo', 'AINE no selectivo con inhibidor de bomba', 'Inhibidor de la COX-2'], bp: [PROGRAMA], no: ['AINE tópico'] },
    comun: ['Ningún tratamiento recibió recomendación fuerte en la poliarticular.', 'Las infiltraciones intraarticulares en general no están indicadas.', 'Con AINE tópico en varias articulaciones, o sumado a uno oral, vigilar la dosis total.']
  }
};

const NOMBRE_ART = { rodilla: 'rodilla', cadera: 'cadera', poliarticular: 'poliarticular' };
const NOMBRE_COM = { ninguna: 'sin comorbilidad', gi: 'con comorbilidad gastrointestinal', cv: 'con comorbilidad cardiovascular', fragilidad: 'con fragilidad', dolor: 'con dolor generalizado o depresión' };

export function oarsiTratamiento(v) {
  const art = OARSI[v.articulacion];
  if (!art) return null;
  const p = art[v.comorbilidad];
  if (!p) return null;
  const no = ['Paracetamol (niveles 4A y 4B)', 'Opioides orales y transdérmicos (nivel 5)'].concat(p.no || []);
  return {
    titulo: 'Osteoartritis de ' + NOMBRE_ART[v.articulacion] + ', ' + NOMBRE_COM[v.comorbilidad],
    nucleo: art.nucleo,
    n1a: p.n1a, n1b: p.n1b, n2: p.n2, bp: p.bp, no,
    avisos: (art.comun || []).concat(p.aviso ? [p.aviso] : []),
    color: p.n1a.length ? C_VERDE : C_AZUL
  };
}

export function liquidoSinovial(v) {
  const leu = v.leucocitos === '' || v.leucocitos == null ? NaN : Number(v.leucocitos);
  if (!(leu >= 0)) return null;
  const pmn = v.pmn === '' || v.pmn == null ? NaN : Number(v.pmn);
  const recs = [];
  const avisos = [];
  let titulo, color;
  if (v.germen) {
    titulo = 'Germen en el Gram o el cultivo: artritis séptica';
    color = C_ROJO;
    recs.push('La identificación del germen en el líquido sinovial es la base del diagnóstico.');
    recs.push('Antibiótico empírico según el Gram y el riesgo de resistencia; lavado y desbridamiento.');
  } else if (leu < 2000 && !(pmn >= 75)) {
    titulo = 'Líquido no inflamatorio';
    color = C_VERDE;
    recs.push('Menos de 2000 leucocitos y de 75% de polimorfonucleares: osteoartritis, trauma.');
  } else {
    titulo = 'Líquido inflamatorio';
    color = C_AMBAR;
    recs.push('Por encima de 2000 leucocitos o de 75% de polimorfonucleares: séptico, por cristales u otra artritis inflamatoria. El recuento no separa con fiabilidad entre ellas.');
    if (leu > 50000) {
      color = C_ROJO;
      recs.push('Más de 50 000 leucocitos/µL: sugiere artritis séptica, pero no basta para el diagnóstico.');
    } else if (leu < 25000) {
      recs.push('Menos de 25 000 leucocitos/µL: baja la probabilidad de artritis séptica, pero no la descarta.');
    } else {
      recs.push('Entre 25 000 y 50 000 leucocitos/µL: zona sin punto de corte; decide la sospecha clínica y el cultivo.');
    }
    if (pmn >= 75) recs.push('Cuanto más alto el porcentaje de polimorfonucleares, más probable la infección, aunque ningún porcentaje la confirma ni la descarta.');
  }
  if (v.cristales) avisos.push('Hay cristales, pero eso no descarta la artritis séptica: pueden coexistir.');
  if (v.inmuno) avisos.push('En el inmunodeprimido estos puntos de corte pueden no valer.');
  if (!v.germen) avisos.push('Lo que confirma la infección es el germen: Gram y cultivo siempre, y PCR molecular si ya tomaba antibiótico o el cultivo sale negativo con sospecha alta.');
  return { titulo, color, recs, avisos };
}

export const calculators = [
  {
    key: 'oarsiTratamiento', title: 'Tratamiento de la osteoartritis según la OARSI 2019', accent: C_VERDE,
    subtitle: 'Tablas II a IV: rodilla, cadera y poliarticular por comorbilidad',
    incompleteMsg: 'Elige la articulación y el perfil del paciente.',
    fields: [
      { name: 'articulacion', id: 'oa-ts-ar', type: 'select', label: 'Articulación', options: [
        { value: '', label: 'Elige' },
        { value: 'rodilla', label: 'Rodilla' },
        { value: 'cadera', label: 'Cadera' },
        { value: 'poliarticular', label: 'Poliarticular' }] },
      { name: 'comorbilidad', id: 'oa-ts-co', type: 'select', label: 'Perfil de comorbilidad', options: [
        { value: '', label: 'Elige' },
        { value: 'ninguna', label: 'Sin comorbilidad' },
        { value: 'gi', label: 'Gastrointestinal' },
        { value: 'cv', label: 'Cardiovascular' },
        { value: 'fragilidad', label: 'Fragilidad' },
        { value: 'dolor', label: 'Dolor generalizado o depresión' }] }
    ],
    compute: v => oarsiTratamiento(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      html += '<br><strong>Núcleo (para casi todos):</strong> ' + r.nucleo;
      html += '<br><br><strong>Nivel 1A, fuerte:</strong> ' + (r.n1a.length ? r.n1a.join('; ') : 'ninguno en este perfil');
      if (r.n1b.length) html += '<br><strong>Nivel 1B, condicional:</strong><br>' + lista(r.n1b);
      if (r.n2.length) html += '<br><strong>Nivel 2, condicional con menos consenso:</strong><br>' + lista(r.n2);
      if (r.bp.length) html += '<br><strong>Buena práctica:</strong><br>' + lista(r.bp);
      html += '<br><strong>No recomendado:</strong><br>' + lista(r.no);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Se empieza por el núcleo y se añade un tratamiento de nivel 1A o, si no hay, de nivel 1B. Los perfiles son representaciones conceptuales: un paciente puede caber en varios. La guía no cubre la mano, el hombro ni la columna.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'liquidoSinovial', title: 'Interpretación del líquido sinovial', accent: C_ROJO,
    subtitle: 'Thomsen 2006 y guía SANJO 2023',
    incompleteMsg: 'Escribe el recuento de leucocitos del líquido.',
    fields: [
      { name: 'leucocitos', id: 'oa-ls-le', type: 'number', label: 'Leucocitos en el líquido (/µL)', step: 100, row: 'r1' },
      { name: 'pmn', id: 'oa-ls-pm', type: 'number', label: 'Polimorfonucleares (%)', step: 1, row: 'r1', required: false },
      { name: 'germen', id: 'oa-ls-ge', type: 'checkbox', label: 'Gram o cultivo con germen' },
      { name: 'cristales', id: 'oa-ls-cr', type: 'checkbox', label: 'Cristales de urato o de pirofosfato' },
      { name: 'inmuno', id: 'oa-ls-in', type: 'checkbox', label: 'Paciente inmunodeprimido' }
    ],
    compute: v => liquidoSinovial(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.recs.length) html += '<br>' + lista(r.recs);
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Hasta 33% de las artritis sépticas tienen menos de 50 000 leucocitos, y la gota aguda puede pasar de 100 000. Ningún dato clínico ni de sangre confirma o descarta la artritis séptica.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
