// topics/gota-cristales/calculators.js - Las tres herramientas del tema de gota y cristales.
// Fuentes (cada umbral se leyó en la tabla):
//   - criteriosGota2015: tabla 2 de Neogi 2015 (ACR/EULAR), PMC4602275. "A threshold score of >=8
//     classifies an individual as having gout"; "The maximum possible score in the final criteria is
//     23"; "Serum urate was considered a mandatory element of the classification criteria scoring
//     system (ie, the score cannot be computed without a serum urate value)"; episodio típico: ">=2"
//     de los tres rasgos del curso (la tabla 1 imprime ">2", la tabla 2 y el texto, ">=2": se usa
//     ">=2", que es lo que puntúa la tabla de los criterios).
//   - criteriosCppd2023: tabla 2 de Abhishek 2023 (ACR/EULAR), PMC10529191. "classified as CPPD
//     disease if the sum of the criteria below is >56 points"; "If a patient fulfills >1 item in a
//     given domain, only the highest weighted item will be scored"; "Imaging of at least one
//     symptomatic joint by CR, US, CT, or DECT is required".
//   - indicacionHipouricemiante: tabla 1 de la ACR 2020 (FitzGerald). Hiperuricemia asintomática,
//     "SU concentration of >=6.8 mg/dl with no prior gout flares or subcutaneous tophi" (texto); con
//     depósitos en la imagen sigue siendo asintomática. Inicio: tabla 2 ("<=100 mg/day [and lower in
//     patients with CKD]", "e.g., <=50 mg/day" en el texto; febuxostat "<=40 mg/day"); profilaxis de
//     3 a 6 meses; HLA-B*5801, tabla 4.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_GOTA = '#7d4e24';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const coma = n => String(n).replace('.', ',');
const num = x => (x === '' || x === null || x === undefined || isNaN(Number(x))) ? null : Number(x);

/* ---------- Criterios ACR/EULAR 2015 de gota ---------- */

export function puntosUricemia(su) {
  if (su < 4) return -4;
  if (su < 6) return 0;
  if (su < 8) return 2;
  if (su < 10) return 3;
  return 4;
}

export function criteriosGota2015(v) {
  if (v.entrada !== 'si') {
    return { titulo: 'No se aplican los criterios', color: C_AMBAR, entrada: false, suficiente: false,
      avisos: ['La entrada exige al menos un episodio de hinchazón, dolor o sensibilidad de una articulación periférica o una bolsa. La hiperuricemia sin síntomas no se clasifica.'] };
  }
  if (v.cristales) {
    return { titulo: 'Se clasifica como gota', color: C_GOTA, entrada: true, suficiente: true,
      avisos: ['Cristales de urato en una articulación o bolsa sintomática o en un tofo: criterio suficiente, no hace falta puntuar.'] };
  }
  const su = num(v.uricemia);
  if (su === null) return null; // la uricemia es obligatoria para puntuar
  const detalle = [];
  let total = 0;
  const sumar = (n, p) => { if (p) { total += p; detalle.push(`${n} (${p > 0 ? '+' : ''}${p})`); } };

  sumar(v.patron === 'mtp' ? 'Primera metatarsofalángica' : 'Tobillo o mediopié sin la primera metatarsofalángica',
    v.patron === 'mtp' ? 2 : v.patron === 'tobillo' ? 1 : 0);
  const carac = ['eritema', 'roce', 'caminar'].filter(k => v[k]).length;
  sumar(`${carac} característica${carac === 1 ? '' : 's'} del episodio`, carac);
  sumar(v.curso === 'recurrentes' ? 'Episodios típicos recurrentes' : 'Un episodio típico',
    v.curso === 'recurrentes' ? 2 : v.curso === 'uno' ? 1 : 0);
  sumar('Tofo clínico', v.tofo ? 4 : 0);
  sumar(`Uricemia de ${coma(su)} mg/dl`, puntosUricemia(su));
  sumar('Líquido sinovial sin cristales de urato', v.liquido === 'negativo' ? -2 : 0);
  sumar('Doble contorno o urato en TC de doble energía', v.imagenUrato ? 4 : 0);
  sumar('Erosión gotosa en la radiografía', v.erosion ? 4 : 0);

  const clasifica = total >= 8;
  const avisos = [];
  if (su < 6 && !v.sinTratamiento) avisos.push('Para clasificar se usa la uricemia más alta sin hipouricemiante, idealmente a más de 4 semanas del inicio de un episodio: si esta se midió en tratamiento o en el brote, conviene repetirla en esas condiciones.');
  if (!clasifica && v.liquido !== 'negativo') avisos.push('Aspirar la articulación o el tofo: ver cristales de urato clasifica la gota sin más.');
  return {
    titulo: clasifica ? 'Se clasifica como gota' : 'No llega a 8 puntos',
    color: clasifica ? C_GOTA : C_AZUL, entrada: true, suficiente: false, total, detalle, avisos
  };
}

/* ---------- Criterios ACR/EULAR 2023 de la CPPD ---------- */

const SITIOS_CPPD = [['rodilla', 9], ['muneca', 8], ['otra', 5], ['mtp', -6]];

export function criteriosCppd2023(v) {
  if (v.entrada !== 'si') {
    return { titulo: 'No se aplican los criterios', color: C_AMBAR, fase: 'entrada',
      avisos: ['La entrada exige algún episodio de dolor, hinchazón o sensibilidad articular. La CPPD asintomática no se clasifica.'] };
  }
  if (v.exclusion) {
    return { titulo: 'No se clasifica: exclusión', color: C_AMBAR, fase: 'exclusion',
      avisos: ['Todos los síntomas se explican mejor por otra enfermedad (artritis reumatoide, gota, artritis psoriásica, artrosis...). Si al menos parte de ellos puede deberse a la CPPD, los criterios sí se aplican.'] };
  }
  if (v.odontoides || v.cristales) {
    return { titulo: 'Se clasifica como CPPD', color: C_AZUL, fase: 'suficiente',
      avisos: [v.odontoides ? 'Síndrome de la odontoides coronada (clínica y TC): criterio suficiente.' : 'Cristales de pirofosfato cálcico en el líquido de una articulación sintomática: criterio suficiente.'] };
  }
  if (!v.imagenG || v.imagenG === 'ninguna') {
    return { titulo: 'Falta la imagen', color: C_AMBAR, fase: 'imagen',
      avisos: ['Sin criterio suficiente, hace falta imagen (radiografía, ecografía, TC o TC de doble energía) de al menos una articulación sintomática para puntuar.'] };
  }
  const detalle = [];
  let total = 0;
  const sumar = (n, p) => { if (p) { total += p; detalle.push(`${n} (${p > 0 ? '+' : ''}${p})`); } };

  sumar('Inicio después de los 60 años', v.mayor60 ? 4 : 0);
  const B = { persistente: 9, uno: 12, varios: 16 }[v.artritis] || 0;
  sumar({ persistente: 'Artritis inflamatoria persistente', uno: 'Un episodio agudo típico', varios: 'Más de un episodio agudo típico' }[v.artritis] || '', B);
  // Dominio C: si hubo episodios típicos en varios sitios, puntúa el de más peso.
  const sitios = SITIOS_CPPD.filter(([k]) => v['sitio_' + k]);
  if (sitios.length) {
    const [k, p] = sitios.reduce((a, b) => (b[1] > a[1] ? b : a));
    sumar({ rodilla: 'Episodio típico en la rodilla', muneca: 'Episodio típico en la muñeca', otra: 'Episodio típico en otra articulación', mtp: 'Episodio típico solo en la primera metatarsofalángica' }[k], p);
  }
  sumar('Enfermedad metabólica asociada', v.metabolica ? 6 : 0);
  sumar({ una: 'Líquido sin cristales de pirofosfato una vez', dos: 'Líquido sin cristales de pirofosfato dos veces o más' }[v.liquido] || '',
    { una: -1, dos: -7 }[v.liquido] || 0);
  sumar({ radiocarpiana: 'Artrosis radiocarpiana bilateral', patron: 'Artrosis de mano en 2 o más sitios típicos' }[v.artrosis] || '',
    { radiocarpiana: 2, patron: 7 }[v.artrosis] || 0);
  sumar({ avanzadaNeg: 'Sin CPPD en ecografía, TC o TC de doble energía', presente: 'CPPD en imagen de una articulación sintomática' }[v.imagenG] || '',
    { avanzadaNeg: -4, radiografiaNeg: 0, presente: 16 }[v.imagenG]);
  sumar({ '1': 'CPPD en 1 articulación', '23': 'CPPD en 2 o 3 articulaciones', '4': 'CPPD en 4 o más articulaciones' }[v.numArt] || '',
    { '1': 16, '23': 23, '4': 25 }[v.numArt] || 0);

  const clasifica = total > 56;
  return { titulo: clasifica ? 'Se clasifica como CPPD' : 'No pasa de 56 puntos', color: clasifica ? C_AZUL : C_AMBAR,
    fase: 'puntos', total, detalle, avisos: clasifica ? [] : ['56 puntos justos no clasifican: el umbral es de más de 56.'] };
}

/* ---------- Cuándo empezar el hipouricemiante (ACR 2020) ---------- */

export function indicacionHipouricemiante(v) {
  const total = num(v.brotesTotales);
  const anio = num(v.brotesAnio);
  const su = num(v.uricemia);
  if (total === null && !v.tofos) return null;
  const nTotal = total || 0;
  const nAnio = anio || 0;
  const motivos = [];
  let nivel, titulo, color;

  if (nTotal === 0 && !v.tofos) {
    nivel = 'asintomatica';
    titulo = 'Hiperuricemia asintomática: no iniciar (condicional en contra)';
    color = C_AMBAR;
    motivos.push('Sin brotes ni tofos previos no es gota, aunque haya depósitos de urato en la imagen.');
    motivos.push('Tampoco con enfermedad renal crónica, enfermedad cardiovascular, urolitiasis o hipertensión: hay que tratar 24 personas 3 años para evitar un brote.');
    if (su !== null && su < 6.8) motivos.push(`Con ${coma(su)} mg/dl ni siquiera hay hiperuricemia (6,8 mg/dl o más).`);
  } else if (v.tofos || v.dano || nAnio >= 2) {
    nivel = 'fuerte';
    titulo = 'Iniciar hipouricemiante (recomendación fuerte)';
    color = C_GOTA;
    if (v.tofos) motivos.push('1 tofo subcutáneo o más.');
    if (v.dano) motivos.push('Daño radiográfico atribuible a la gota, por cualquier técnica.');
    if (nAnio >= 2) motivos.push(`${nAnio} brotes en el último año: brotes frecuentes (2 o más al año).`);
  } else if (nTotal >= 2) {
    nivel = 'condicional';
    titulo = 'Iniciar hipouricemiante (recomendación condicional)';
    color = C_VERDE;
    motivos.push('Más de un brote previo pero menos de 2 al año: decisión compartida con el paciente.');
  } else {
    const excepciones = [];
    if (v.erc) excepciones.push('enfermedad renal crónica estadio 3 o más');
    if (su !== null && su > 9) excepciones.push(`uricemia de ${coma(su)} mg/dl (más de 9)`);
    if (v.litiasis) excepciones.push('urolitiasis');
    if (excepciones.length) {
      nivel = 'condicional';
      titulo = 'Primer brote con excepción: iniciar (condicional)';
      color = C_VERDE;
      motivos.push('Primer brote con ' + excepciones.join(', ') + '.');
    } else {
      nivel = 'contra';
      titulo = 'Primer brote: no iniciar todavía (condicional en contra)';
      color = C_AZUL;
      motivos.push('Primer brote sin enfermedad renal crónica estadio 3 o más, sin uricemia de más de 9 mg/dl y sin urolitiasis. Algunos pacientes prefieren empezar: es una decisión compartida.');
    }
  }

  const pauta = [];
  if (nivel === 'fuerte' || nivel === 'condicional') {
    pauta.push(v.erc
      ? 'Alopurinol de primera línea también con enfermedad renal crónica, empezando por debajo de 100 mg/día: considerar 50 mg/día o menos.'
      : 'Alopurinol de primera línea, empezando a 100 mg/día o menos (febuxostat, si se elige, a 40 mg/día o menos).');
    pauta.push('Profilaxis con colchicina, AINE o prednisona durante 3 a 6 meses, más si siguen los brotes.');
    pauta.push('Subir la dosis según uricemias seriadas, con una uricemia tras cada ajuste, hasta menos de 6 mg/dl; en semanas o meses, no en años. A menudo hacen falta más de 300 mg/día, hasta 800.');
    pauta.push('Puede empezarse durante el brote. Se mantiene de forma indefinida.');
    if (v.ascendencia === 'riesgo') pauta.push('Ascendencia del sudeste asiático o afroamericana: HLA-B*5801 antes del alopurinol.');
    if (v.erc) pauta.push('Con enfermedad renal crónica estadio 3 o más no se usan uricosúricos.');
  }
  return { nivel, titulo, color, motivos, pauta };
}

export const calculators = [
  {
    key: 'criteriosGota2015', title: 'Criterios de clasificación ACR/EULAR 2015 de gota', accent: C_GOTA,
    subtitle: 'Entrada, criterio suficiente y 8 puntos o más de 23. Neogi 2015',
    incompleteMsg: 'Escribe la uricemia: sin ella los criterios no se pueden puntuar.',
    fields: [
      { name: 'entrada', id: 'go-cr-en', type: 'select', label: 'Algún episodio de hinchazón, dolor o sensibilidad de una articulación periférica o una bolsa', options: [
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No, nunca' }] },
      { name: 'cristales', id: 'go-cr-cr', type: 'checkbox', label: 'Cristales de urato en el líquido de una articulación o bolsa sintomática, o en un tofo (suficiente)' },
      { type: 'note', text: 'Puntúa lo que haya ocurrido alguna vez; en cada dominio, la categoría más alta.' },
      { name: 'patron', id: 'go-cr-pa', type: 'select', label: 'Patrón articular de los episodios', options: [
        { value: 'otro', label: 'Otro, o el pie solo dentro de una poliartritis (0)' },
        { value: 'tobillo', label: 'Tobillo o mediopié, mono u oligo, sin la primera metatarsofalángica (1)' },
        { value: 'mtp', label: 'Primera metatarsofalángica, mono u oligo (2)' }] },
      { type: 'note', text: 'CARACTERÍSTICAS DE ALGÚN EPISODIO (1 punto cada una)' },
      { name: 'eritema', id: 'go-cr-er', type: 'checkbox', label: 'Eritema sobre la articulación' },
      { name: 'roce', id: 'go-cr-ro', type: 'checkbox', label: 'No tolera el roce ni la presión' },
      { name: 'caminar', id: 'go-cr-ca', type: 'checkbox', label: 'Gran dificultad para caminar o usar la articulación' },
      { name: 'curso', id: 'go-cr-cu', type: 'select', label: 'Curso (típico: 2 de dolor máximo en menos de 24 h, resolución en 14 días o menos, resolución completa entre episodios)', options: [
        { value: 'ninguno', label: 'Ningún episodio típico (0)' },
        { value: 'uno', label: 'Un episodio típico (1)' },
        { value: 'recurrentes', label: 'Episodios típicos recurrentes (2)' }] },
      { name: 'tofo', id: 'go-cr-to', type: 'checkbox', label: 'Tofo clínico: nódulo que drena o como tiza bajo piel transparente, en sitio típico (4)' },
      { type: 'note', text: 'LABORATORIO E IMAGEN' },
      { name: 'uricemia', id: 'go-cr-su', type: 'number', label: 'Uricemia más alta registrada (mg/dl)', row: 'r1', required: false },
      { name: 'liquido', id: 'go-cr-li', type: 'select', label: 'Líquido sinovial', row: 'r1', options: [
        { value: 'no', label: 'No analizado (0)' },
        { value: 'negativo', label: 'Sin cristales de urato (−2)' }] },
      { name: 'sinTratamiento', id: 'go-cr-st', type: 'checkbox', label: 'La uricemia se midió sin hipouricemiante y a más de 4 semanas de un episodio' },
      { name: 'imagenUrato', id: 'go-cr-im', type: 'checkbox', label: 'Doble contorno en ecografía o urato en TC de doble energía, en una articulación sintomática (4)' },
      { name: 'erosion', id: 'go-cr-ro2', type: 'checkbox', label: 'Erosión gotosa en la radiografía de manos o pies (4)' }
    ],
    compute: v => criteriosGota2015(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.total !== undefined) {
        html += `<br>Total: <strong>${r.total} puntos</strong> de 23.`;
        if (r.detalle.length) html += '<br>' + lista(r.detalle);
      }
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Criterios de clasificación para estudios: sensibilidad de 0,92 y especificidad de 0,89 (solo con datos clínicos, 0,85 y 0,78). En la práctica, aspirar la articulación o el tofo sigue siendo esencial para el diagnóstico.');
    },
    fragment: r => r.total !== undefined ? `${r.titulo} (${r.total} puntos)` : r.titulo
  },
  {
    key: 'criteriosCppd2023', title: 'Criterios de clasificación ACR/EULAR 2023 de la CPPD', accent: C_AZUL,
    subtitle: 'Entrada, exclusión, criterios suficientes y más de 56 puntos. Abhishek 2023',
    fields: [
      { name: 'entrada', id: 'cp-cr-en', type: 'select', label: 'Algún episodio de dolor, hinchazón o sensibilidad articular', options: [
        { value: 'si', label: 'Sí' },
        { value: 'no', label: 'No, nunca' }] },
      { name: 'exclusion', id: 'cp-cr-ex', type: 'checkbox', label: 'Todos los síntomas se explican mejor por otra enfermedad (exclusión)' },
      { type: 'note', text: 'CRITERIOS SUFICIENTES' },
      { name: 'odontoides', id: 'cp-cr-od', type: 'checkbox', label: 'Odontoides coronada: dolor cervical alto con reactantes altos y TC con calcificación del ligamento transverso' },
      { name: 'cristales', id: 'cp-cr-cr', type: 'checkbox', label: 'Cristales de pirofosfato cálcico en el líquido de una articulación sintomática' },
      { type: 'note', text: 'DOMINIOS (solo si no hay criterio suficiente; puntúa el nivel más alto que haya ocurrido)' },
      { name: 'mayor60', id: 'cp-cr-ed', type: 'checkbox', label: 'A. Síntomas articulares iniciados después de los 60 años (4)' },
      { name: 'artritis', id: 'cp-cr-ar', type: 'select', label: 'B. Artritis inflamatoria', options: [
        { value: 'no', label: 'Ni persistente ni episodios típicos (0)' },
        { value: 'persistente', label: 'Persistente (9)' },
        { value: 'uno', label: 'Un episodio agudo típico (12)' },
        { value: 'varios', label: 'Más de un episodio agudo típico (16)' }] },
      { type: 'note', text: 'C. Sitios de los episodios típicos (cuenta el de más peso)' },
      { name: 'sitio_rodilla', id: 'cp-cr-ro', type: 'checkbox', label: 'Rodilla (9)' },
      { name: 'sitio_muneca', id: 'cp-cr-mu', type: 'checkbox', label: 'Muñeca (8)' },
      { name: 'sitio_otra', id: 'cp-cr-ot', type: 'checkbox', label: 'Otra articulación periférica (5)' },
      { name: 'sitio_mtp', id: 'cp-cr-mt', type: 'checkbox', label: 'Primera metatarsofalángica (−6)' },
      { name: 'metabolica', id: 'cp-cr-me', type: 'checkbox', label: 'D. Hemocromatosis, hiperparatiroidismo primario, hipomagnesemia, Gitelman, hipofosfatasia o antecedente familiar (6)' },
      { name: 'liquido', id: 'cp-cr-li', type: 'select', label: 'E. Líquido sinovial de una articulación sintomática', options: [
        { value: 'no', label: 'No analizado (0)' },
        { value: 'una', label: 'Sin cristales de pirofosfato una vez (−1)' },
        { value: 'dos', label: 'Sin cristales de pirofosfato dos veces o más (−7)' }] },
      { name: 'artrosis', id: 'cp-cr-oa', type: 'select', label: 'F. Artrosis de mano o muñeca en imagen (Kellgren-Lawrence 2 o más)', options: [
        { value: 'no', label: 'Ninguna o no se hizo imagen (0)' },
        { value: 'radiocarpiana', label: 'Radiocarpianas bilaterales (2)' },
        { value: 'patron', label: '2 o más: escafotrapeciotrapezoidea sin 1.ª carpometacarpiana, 2.ª o 3.ª metacarpofalángica (7)' }] },
      { name: 'imagenG', id: 'cp-cr-ig', type: 'select', label: 'G. Imagen de CPPD en una articulación sintomática (obligatoria)', options: [
        { value: 'ninguna', label: 'No se ha hecho imagen' },
        { value: 'avanzadaNeg', label: 'Ausente en ecografía, TC o TC de doble energía (−4)' },
        { value: 'radiografiaNeg', label: 'Ausente solo en radiografía (0)' },
        { value: 'presente', label: 'Presente en cualquier técnica (16)' }] },
      { name: 'numArt', id: 'cp-cr-na', type: 'select', label: 'H. Articulaciones periféricas con CPPD en imagen, con o sin síntomas', options: [
        { value: '0', label: 'Ninguna (0)' },
        { value: '1', label: '1 (16)' },
        { value: '23', label: '2 o 3 (23)' },
        { value: '4', label: '4 o más (25)' }] }
    ],
    compute: v => criteriosCppd2023(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.fase === 'puntos') {
        html += `<br>Total: <strong>${r.total} puntos</strong>; el umbral es de más de 56.`;
        if (r.detalle.length) html += '<br>' + lista(r.detalle);
      }
      if (r.avisos.length) html += '<br><br>' + lista(r.avisos);
      return html + '<br><br>' + nota('Criterios de clasificación para estudios: sensibilidad de 99,2% y especificidad de 92,5% en la validación. La aspiración sigue siendo importante para el diagnóstico y para excluir la gota y la artritis séptica.');
    },
    fragment: r => r.fase === 'puntos' ? `${r.titulo} (${r.total} puntos)` : r.titulo
  },
  {
    key: 'indicacionHipouricemiante', title: 'Cuándo empezar el hipouricemiante', accent: C_GOTA,
    subtitle: 'Indicaciones de la ACR 2020 y la pauta de inicio',
    incompleteMsg: 'Escribe cuántos brotes ha tenido en total, contando el actual (0 si ninguno).',
    fields: [
      { name: 'brotesTotales', id: 'go-ix-bt', type: 'number', label: 'Brotes en total, contando el actual', row: 'r1' },
      { name: 'brotesAnio', id: 'go-ix-ba', type: 'number', label: 'Brotes en el último año', row: 'r1', required: false },
      { name: 'tofos', id: 'go-ix-to', type: 'checkbox', label: '1 tofo subcutáneo o más' },
      { name: 'dano', id: 'go-ix-da', type: 'checkbox', label: 'Daño radiográfico atribuible a la gota (cualquier técnica)' },
      { name: 'uricemia', id: 'go-ix-su', type: 'number', label: 'Uricemia (mg/dl)', required: false },
      { name: 'erc', id: 'go-ix-er', type: 'checkbox', label: 'Enfermedad renal crónica estadio 3 o más' },
      { name: 'litiasis', id: 'go-ix-li', type: 'checkbox', label: 'Urolitiasis' },
      { name: 'ascendencia', id: 'go-ix-as', type: 'select', label: 'Ascendencia', options: [
        { value: 'otra', label: 'Otra' },
        { value: 'riesgo', label: 'China han, coreana, tailandesa u otra del sudeste asiático, o afroamericana' }] }
    ],
    compute: v => indicacionHipouricemiante(v),
    format(r) {
      let html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>`;
      if (r.motivos.length) html += '<br>' + lista(r.motivos);
      if (r.pauta.length) html += '<br><br><strong>Cómo empezar</strong><br>' + lista(r.pauta);
      return html + '<br><br>' + nota('Tabla 1 de la ACR 2020. Las recomendaciones condicionales se deciden con el paciente.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
