// topics/candidosis/calculators.js - Tratamiento de la candidemia, antifúngico empírico en la UCI y candiduria.
// Fuente: [1] Pappas 2016, guía de la IDSA de candidiasis (Clin Infect Dis 2016;62(4):e1-50).
//   - candidemia: recomendaciones 1 a 13 (sin neutropenia) y 17 a 25 (con neutropenia), con el resumen de la
//     evidencia de la pregunta I: el fluconazol de primera línea solo en el paciente "hemodynamically stable, who
//     have had no previous exposure to azoles, and who do not belong in a group at high risk for C. glabrata
//     infection, including those who are elderly, have underlying malignancy, or are diabetic". El paso a oral:
//     fluconazol si la especie es sensible (C. albicans, C. parapsilosis, C. tropicalis) y voriconazol si es
//     C. krusei, habitualmente a los 5 a 7 días (mismo resumen). C. glabrata solo pasa con antibiograma (rec. 5).
//     Sensibilidad a equinocandinas tras una equinocandina previa o con C. glabrata o C. parapsilosis (rec. 3).
//   - empiricoUci: recomendaciones 28 a 33 y el resumen de la evidencia: "Preference should be given to an
//     echinocandin in hemodynamically unstable patients, those previously exposed to an azole, and in those
//     colonized with azole-resistant Candida species." Una prueba sin cultivo negativa de alto valor predictivo
//     negativo pesa en contra de seguir (rec. 33) y, según el mismo resumen, puede ayudar a descartar.
//   - candiduria: recomendaciones 97 a 114 y el resumen de la evidencia sobre qué fármacos llegan a la orina. El
//     paso de la manipulación urológica con una especie resistente a fluconazol (anfotericina B desoxicolato) sale
//     de la rec. 100, que da las dos opciones, y de que el fluconazol no cubre esas especies; la pantalla lo dice.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';
const C_OLIVA = '#5e6b2e';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const juntar = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;

const EQUINO = 'caspofungina 70 mg de carga y 50 mg al día, micafungina 100 mg al día o anidulafungina 200 mg de carga y 100 mg al día';
const FLUCO_CARGA = 'fluconazol 800 mg (12 mg/kg) de carga y 400 mg (6 mg/kg) al día';
const ANFO_LIP = 'anfotericina B lipídica 3 a 5 mg/kg al día';

export function candidemia(v) {
  const neutro = v.neutro;
  if (neutro !== 'no' && neutro !== 'si') return null;
  const esNeutro = neutro === 'si';
  const grave = !!v.grave, azoles = !!v.azoles, riesgoGlabrata = !!v.glabrata, resistencia = !!v.resistencia;
  const especie = v.especie || 'pendiente';
  const fluco = v.fluco || '', vori = v.vori || '';
  const estable = !!v.estable, negativos = !!v.negativos, metastasica = !!v.metastasica;
  const cvc = v.cvc || 'no';
  const detalle = [];
  let titulo, color;

  // Tratamiento de inicio
  if (resistencia) {
    titulo = 'Anfotericina B lipídica';
    color = C_ROJO;
    detalle.push('Sospecha de resistencia a azoles y a equinocandinas: ' + ANFO_LIP + '.');
  } else if (especie === 'krusei') {
    titulo = esNeutro ? 'C. krusei: equinocandina, anfotericina B lipídica o voriconazol' : 'C. krusei: equinocandina';
    color = C_AMBAR;
    detalle.push(esNeutro
      ? 'Con neutropenia: una equinocandina (' + EQUINO + '), ' + ANFO_LIP + ' o voriconazol 400 mg cada 12 horas 2 dosis y luego 200 a 300 mg cada 12 horas.'
      : 'Equinocandina: ' + EQUINO + '.');
    detalle.push('El fluconazol no sirve: C. krusei no responde a él. La flucitosina tampoco la cubre.');
  } else {
    const contra = [];
    if (grave) contra.push('está grave o inestable');
    if (azoles) contra.push('recibió azoles');
    if (especie === 'glabrata') contra.push('es C. glabrata');
    else if (!esNeutro && riesgoGlabrata) contra.push('tiene riesgo alto de C. glabrata');
    if (fluco === 'R') contra.push('el aislado es resistente a fluconazol');
    titulo = 'Equinocandina de inicio';
    color = C_AZUL;
    detalle.push('Equinocandina: ' + EQUINO + '.');
    if (contra.length) {
      detalle.push('El fluconazol no es buena primera opción porque ' + juntar(contra) + '.');
    } else if (esNeutro) {
      detalle.push('Alternativas: ' + ANFO_LIP + ', eficaz pero más tóxica; o ' + FLUCO_CARGA + ', solo si no está grave y no recibió azoles (recomendación débil).');
    } else {
      titulo = 'Equinocandina, o fluconazol como alternativa';
      detalle.push('Alternativa aceptable, porque no está grave, no recibió azoles y no tiene riesgo alto de C. glabrata: ' + FLUCO_CARGA + '.');
    }
    if (esNeutro) detalle.push('Si además se quiere cubrir mohos: voriconazol 400 mg cada 12 horas 2 dosis y luego 200 a 300 mg cada 12 horas.');
  }

  // Antibiograma
  const piden = ['Sensibilidad a azoles en todo aislado de sangre.'];
  if (v.equinoPrevia || especie === 'glabrata' || especie === 'parapsilosis') {
    piden.push('Sensibilidad a equinocandinas, por ' + (v.equinoPrevia ? 'la equinocandina previa' : 'ser C. ' + especie) + '.');
  }
  detalle.push(piden.join(' '));

  // Paso a oral
  let paso = null;
  if (!resistencia && especie !== 'pendiente') {
    const falta = [];
    if (!estable) falta.push('estabilidad clínica');
    if (!negativos) falta.push('hemocultivos de control negativos');
    if (especie === 'krusei') {
      paso = 'voriconazol 200 a 300 mg cada 12 horas';
    } else if (especie === 'glabrata') {
      if (fluco === 'S') paso = 'fluconazol 800 mg (12 mg/kg) al día';
      else if (vori === 'S') paso = 'voriconazol 200 a 300 mg cada 12 horas';
      else falta.push(fluco === 'R' && vori === 'R' ? 'un azol al que sea sensible; no lo hay, así que se sigue con la equinocandina' : 'el antibiograma, porque C. glabrata solo pasa a un azol si es sensible');
    } else if (especie === 'otra') {
      if (fluco === 'S') paso = 'fluconazol 400 mg (6 mg/kg) al día';
      else falta.push(fluco === 'R' ? 'una especie sensible a fluconazol' : 'el antibiograma');
    } else {
      if (fluco === 'R') {
        if (vori === 'S') paso = 'voriconazol 200 a 300 mg cada 12 horas';
        else falta.push('un azol al que sea sensible, porque es resistente a fluconazol');
      } else paso = 'fluconazol 400 mg (6 mg/kg) al día';
    }
    if (paso && !falta.length) {
      detalle.push('Paso a oral, habitualmente a los 5 a 7 días: ' + paso + (esNeutro ? ', también durante la neutropenia persistente.' : '.'));
    } else if (paso) {
      detalle.push('Paso a ' + paso + ' cuando haya ' + juntar(falta) + '.');
    } else {
      detalle.push('Todavía no hay paso a oral: falta ' + juntar(falta) + '.');
    }
  } else if (!resistencia) {
    detalle.push('El paso a oral se decide con la especie y el antibiograma, cuando esté estable y los hemocultivos de control sean negativos.');
  }

  // Foco, controles y duración
  if (esNeutro) {
    detalle.push(cvc === 'no'
      ? 'En el neutropénico la fuente suele ser el tubo digestivo.'
      : 'Catéter venoso central: retirarlo se decide caso a caso, porque en el neutropénico la fuente suele ser el tubo digestivo' + (especie === 'parapsilosis' ? ', aunque C. parapsilosis se asocia con mucha frecuencia al catéter.' : '.'));
  } else if (cvc === 'fuente') {
    detalle.push('Retirar el catéter venoso central lo antes posible: se presume que es la fuente (si puede retirarse con seguridad).');
  } else if (cvc === 'otro') {
    detalle.push('Catéter venoso central: retirarlo si se llega a presumir que es la fuente; la decisión es individual' + (especie === 'parapsilosis' ? ', y C. parapsilosis se asocia con mucha frecuencia al catéter.' : '.'));
  }
  detalle.push('Hemocultivos cada 1 o 2 días hasta que se negativicen.');
  detalle.push(esNeutro
    ? 'Fondo de ojo con pupila dilatada en la primera semana después de recuperar los neutrófilos.'
    : 'Fondo de ojo con pupila dilatada en la primera semana, de preferencia por un oftalmólogo.');
  if (metastasica) {
    detalle.push('Con complicaciones metastásicas la duración la marca el foco (corazón, ojo, hueso, sistema nervioso central): ver su ficha.');
  } else if (esNeutro) {
    detalle.push('Duración mínima: 2 semanas desde la negativización de los hemocultivos, con la neutropenia y los síntomas resueltos; si la neutropenia se alarga, hasta el injerto.');
  } else {
    detalle.push('Duración: 2 semanas desde la negativización de los hemocultivos y la resolución de los síntomas.');
  }
  if (esNeutro && !negativos) detalle.push('Si la candidemia persiste y se prevé una neutropenia prolongada, pueden considerarse transfusiones de granulocitos movilizados con G-CSF.');
  if (especie === 'tropicalis') detalle.push('C. tropicalis se asocia a peor pronóstico.');

  return { titulo, color, detalle, paso: paso || null };
}

export function empiricoUci(v) {
  const fase = v.fase;
  if (fase !== 'decidir' && fase !== 'revisar') return null;
  const factores = ['colonizacion', 'antibioticos', 'cirugia', 'pancreatitis', 'dialisis', 'parenteral', 'corticoides', 'cvc'].filter(k => v[k]);
  const n = factores.length;
  const choque = !!v.choque, fiebre = !!v.fiebre, otraCausa = !!v.otraCausa;
  const azoles = !!v.azoles, colResist = !!v.colResist;
  const marcador = v.marcador || '';
  const detalle = [];
  let titulo, color, decision;

  const farmaco = () => {
    const motivos = [];
    if (choque) motivos.push('el choque');
    if (azoles) motivos.push('los azoles recientes');
    if (colResist) motivos.push('la colonización por especies resistentes a azoles');
    if (motivos.length) {
      detalle.push('Fármaco: equinocandina (' + EQUINO + '), por ' + juntar(motivos) + '.');
    } else {
      detalle.push('Fármaco: de preferencia una equinocandina (' + EQUINO + '); ' + FLUCO_CARGA + ' es una alternativa aceptable, porque no hubo azoles recientes ni colonización por especies resistentes.');
    }
    detalle.push('Si no tolera los demás: ' + ANFO_LIP + '.');
  };

  if (fase === 'decidir') {
    if (otraCausa) {
      decision = 'no'; titulo = 'No por esta vía: la fiebre tiene otra causa conocida'; color = C_VERDE;
      detalle.push('La recomendación es para la fiebre sin otra causa conocida. Tratar la causa y volver a valorar si aparece fiebre sin explicación.');
    } else if (!n) {
      decision = 'no'; titulo = 'Sin factores de riesgo: no está indicado'; color = C_VERDE;
      detalle.push('El antifúngico empírico se apoya en los factores de riesgo de candidiasis invasiva; sin ellos, buscar otra causa.');
    } else if (choque) {
      decision = 'ya'; titulo = 'Empezar cuanto antes'; color = C_ROJO;
      detalle.push('Factores de riesgo con signos de choque séptico: el antifúngico empírico se empieza sin esperar cultivos. Con choque séptico por Candida sin control del foco ni antifúngico en 24 horas, la mortalidad se acerca a 100%.');
      farmaco();
    } else if (!fiebre) {
      decision = 'no'; titulo = 'Sin fiebre: no está indicado por ahora'; color = C_VERDE;
      detalle.push('La indicación es fiebre sin otra causa conocida en un paciente con factores de riesgo. Seguir vigilando.');
    } else if (marcador === 'neg') {
      decision = 'pesar'; titulo = 'Considerarlo, con la prueba negativa en contra'; color = C_AMBAR;
      detalle.push('Una prueba sin cultivo de alto valor predictivo negativo, como el β-D-glucano, que sale negativa ayuda a descartar la candidiasis invasiva en la UCI.');
      detalle.push('Si aun así se empieza, revisar a los 4 a 5 días.');
      farmaco();
    } else {
      decision = 'considerar'; titulo = 'Considerar el antifúngico empírico'; color = C_AMBAR;
      detalle.push('Paciente crítico con ' + n + (n === 1 ? ' factor' : ' factores') + ' de riesgo y fiebre sin otra causa conocida' + (marcador === 'pos' ? ', con una prueba sin cultivo positiva.' : '.') + ' La decisión se apoya en los factores de riesgo, las pruebas sin cultivo y los cultivos de sitios no estériles.');
      farmaco();
    }
    if (n === 1 && v.colonizacion && decision !== 'no') {
      detalle.push('El único dato es la colonización: un empírico basado solo en ella parece insuficiente.');
    }
  } else {
    const evol = v.evolucion || '';
    if (!evol) return null;
    if (v.evidencia) {
      decision = 'documentada'; titulo = 'Candidiasis documentada: tratarla según su foco'; color = C_ROJO;
      detalle.push('Con candidemia, como una candidemia: 2 semanas desde la negativización de los hemocultivos, retirar el catéter si es la fuente y fondo de ojo.');
      detalle.push('Con candidiasis intraabdominal, control del foco; la duración la marcan el control del foco y la respuesta.');
    } else if (evol === 'mejora') {
      decision = 'completar'; titulo = 'Mejora: completar 2 semanas'; color = C_VERDE;
      detalle.push('La duración del empírico en quien mejora es de 2 semanas, la misma que en la candidemia documentada (recomendación débil).');
    } else if (evol === 'sinrespuesta' || marcador === 'neg') {
      decision = 'suspender'; titulo = 'Considerar suspenderlo'; color = C_AZUL;
      detalle.push(evol === 'sinrespuesta'
        ? 'Sin respuesta clínica a los 4 a 5 días y sin prueba posterior de candidiasis invasiva: considerar suspender el antifúngico.'
        : 'Una prueba sin cultivo de alto valor predictivo negativo salió negativa: considerar suspender el antifúngico.');
      detalle.push('Buscar otra causa de la fiebre.');
    } else {
      decision = 'esperar'; titulo = 'Mantenerlo y revisar a los 4 a 5 días'; color = C_AMBAR;
      detalle.push('La respuesta se juzga a los 4 a 5 días: sin respuesta y sin prueba de candidiasis, se considera suspender; si mejora, 2 semanas.');
    }
  }
  return { titulo, color, detalle, decision, factores: n };
}

export function candiduria(v) {
  const cuadro = v.cuadro;
  if (!['asintomatica', 'cistitis', 'pielonefritis', 'bola', 'candidemia'].includes(cuadro)) return null;
  const especie = v.especie || 'pendiente';
  const detalle = [];
  let titulo, color, tratar;

  const resistente = especie === 'glabrataR' || especie === 'krusei';

  if (cuadro === 'candidemia') {
    tratar = true; titulo = 'Tratar como una candidemia'; color = C_ROJO;
    detalle.push('La infección renal por vía hematógena no suele dar síntomas urinarios y se trata como la candidemia.');
    detalle.push('La equinocandina probablemente sirve en la infección limitada al riñón, porque alcanza el tejido aunque no llegue a la orina.');
  } else if (cuadro === 'asintomatica') {
    if (v.neutro) {
      tratar = true; titulo = 'Neutropenia: tratar como una candidemia'; color = C_ROJO;
      detalle.push('El neutropénico pertenece al grupo de riesgo alto de diseminación: se trata como una candidemia.');
    } else if (v.procedimiento) {
      tratar = true; titulo = 'Manipulación urológica: tratar antes y después'; color = C_AMBAR;
      detalle.push(resistente
        ? 'Anfotericina B desoxicolato 0,3 a 0,6 mg/kg al día varios días antes y después del procedimiento: el fluconazol no cubre esta especie.'
        : 'Fluconazol oral 400 mg (6 mg/kg) al día o anfotericina B desoxicolato 0,3 a 0,6 mg/kg al día, varios días antes y después del procedimiento.');
    } else {
      tratar = false; titulo = 'No tratar'; color = C_VERDE;
      detalle.push('Sin síntomas, la candiduria casi siempre es colonización: el antifúngico no está recomendado.');
      detalle.push('Tratarla no cambia la mortalidad; la candiduria es un marcador de la gravedad de base.');
    }
  } else if (cuadro === 'cistitis') {
    tratar = true; color = C_AMBAR;
    if (especie === 'glabrataR') {
      titulo = 'Cistitis por C. glabrata resistente';
      detalle.push('Anfotericina B desoxicolato 0,3 a 0,6 mg/kg al día 1 a 7 días, o flucitosina oral 25 mg/kg cada 6 horas 7 a 10 días.');
    } else if (especie === 'krusei') {
      titulo = 'Cistitis por C. krusei';
      detalle.push('Anfotericina B desoxicolato 0,3 a 0,6 mg/kg al día 1 a 7 días. La flucitosina no cubre C. krusei.');
    } else {
      titulo = 'Cistitis: fluconazol 2 semanas';
      detalle.push('Fluconazol oral 200 mg (3 mg/kg) al día 2 semanas' + (especie === 'pendiente' ? ', ajustando si la especie resulta resistente.' : '.'));
    }
    if (resistente) detalle.push('El lavado vesical con anfotericina B desoxicolato, 50 mg/L de agua estéril al día durante 5 días, puede servir (recomendación débil).');
  } else if (cuadro === 'pielonefritis') {
    tratar = true; color = C_ROJO;
    if (especie === 'glabrataR') {
      titulo = 'Pielonefritis por C. glabrata resistente';
      detalle.push('Anfotericina B desoxicolato 0,3 a 0,6 mg/kg al día 1 a 7 días, con o sin flucitosina oral 25 mg/kg cada 6 horas; o flucitosina sola 2 semanas (recomendación débil).');
    } else if (especie === 'krusei') {
      titulo = 'Pielonefritis por C. krusei';
      detalle.push('Anfotericina B desoxicolato 0,3 a 0,6 mg/kg al día 1 a 7 días.');
    } else {
      titulo = 'Pielonefritis: fluconazol 2 semanas';
      detalle.push('Fluconazol oral 200 a 400 mg (3 a 6 mg/kg) al día 2 semanas' + (especie === 'pendiente' ? ', ajustando si la especie resulta resistente.' : '.'));
    }
  } else {
    tratar = true; titulo = 'Bola fúngica: extraerla'; color = C_ROJO;
    detalle.push('Extracción quirúrgica o endoscópica en el adulto: los antifúngicos solos no la resuelven.');
    detalle.push('Antifúngico como en la cistitis o la pielonefritis según la especie' + (resistente ? ': anfotericina B desoxicolato.' : ': fluconazol si es sensible.'));
    if (v.nefro) detalle.push('Irrigación por la nefrostomía con anfotericina B desoxicolato, 25 a 50 mg en 200 a 500 mL de agua estéril.');
  }

  if (v.sonda && cuadro !== 'candidemia') detalle.push('Retirar la sonda vesical si es posible: a menudo basta para eliminar la candiduria.');
  if (v.obstruccion) detalle.push('Eliminar la obstrucción urinaria.');
  if (v.nefro && cuadro !== 'bola') detalle.push('Nefrostomía o stent: retirarlos o cambiarlos si es posible.');

  return { titulo, color, detalle, tratar };
}

export const calculators = [
  {
    key: 'candidemia', title: 'Tratamiento de la candidemia', accent: C_OLIVA,
    subtitle: 'Fármaco de inicio, paso a oral, catéter y duración',
    incompleteMsg: 'Elige si el paciente está neutropénico.',
    fields: [
      { name: 'neutro', id: 'cd-neutro', type: 'select', label: 'Neutropenia', options: [
        { value: '', label: 'Elige' },
        { value: 'no', label: 'No neutropénico' },
        { value: 'si', label: 'Neutropénico' }] },
      { type: 'note', text: 'Para elegir el fármaco de inicio:' },
      { name: 'grave', id: 'cd-grave', type: 'checkbox', label: 'Grave o hemodinámicamente inestable' },
      { name: 'azoles', id: 'cd-azoles', type: 'checkbox', label: 'Exposición reciente a azoles' },
      { name: 'glabrata', id: 'cd-glabrata', type: 'checkbox', label: 'Riesgo alto de C. glabrata: edad avanzada, cáncer o diabetes' },
      { name: 'resistencia', id: 'cd-resistencia', type: 'checkbox', label: 'Sospecha de resistencia a azoles y a equinocandinas' },
      { name: 'equinoPrevia', id: 'cd-equinoprevia', type: 'checkbox', label: 'Recibió antes una equinocandina' },
      { type: 'note', text: 'Con el resultado del laboratorio:' },
      { name: 'especie', id: 'cd-especie', type: 'select', label: 'Especie', options: [
        { value: 'pendiente', label: 'Pendiente' },
        { value: 'albicans', label: 'C. albicans' },
        { value: 'glabrata', label: 'C. glabrata' },
        { value: 'parapsilosis', label: 'C. parapsilosis' },
        { value: 'tropicalis', label: 'C. tropicalis' },
        { value: 'krusei', label: 'C. krusei' },
        { value: 'otra', label: 'Otra especie' }] },
      { name: 'fluco', id: 'cd-fluco', type: 'select', label: 'Fluconazol', options: [
        { value: '', label: 'Sin antibiograma' },
        { value: 'S', label: 'Sensible' },
        { value: 'R', label: 'Resistente' }], row: 'cd-a' },
      { name: 'vori', id: 'cd-vori', type: 'select', label: 'Voriconazol', options: [
        { value: '', label: 'Sin antibiograma' },
        { value: 'S', label: 'Sensible' },
        { value: 'R', label: 'Resistente' }], row: 'cd-a' },
      { name: 'estable', id: 'cd-estable', type: 'checkbox', label: 'Clínicamente estable' },
      { name: 'negativos', id: 'cd-negativos', type: 'checkbox', label: 'Hemocultivos de control negativos' },
      { type: 'note', text: 'Foco:' },
      { name: 'cvc', id: 'cd-cvc', type: 'select', label: 'Catéter venoso central', options: [
        { value: 'no', label: 'No tiene' },
        { value: 'fuente', label: 'Tiene, y se presume que es la fuente' },
        { value: 'otro', label: 'Tiene, sin que parezca la fuente' }] },
      { name: 'metastasica', id: 'cd-metastasica', type: 'checkbox', label: 'Complicaciones metastásicas: endocarditis, endoftalmitis, osteomielitis o sistema nervioso central' }
    ],
    compute: v => candidemia(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('La especie orienta mientras llega el antibiograma, pero un aislado concreto puede no seguir la regla. Dosis del adulto con función renal normal; el fluconazol se ajusta con un aclaramiento de creatinina menor de 50 mL/min. En el embarazo, la anfotericina B es de elección y se evitan los azoles.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'empiricoUci', title: 'Sospecha de candidiasis invasiva en la UCI', accent: C_AZUL,
    subtitle: 'Paciente crítico no neutropénico: empezar, elegir y revisar el empírico',
    incompleteMsg: 'Elige si vas a decidir si empezar o a revisar un empírico ya iniciado; al revisar, marca también la evolución.',
    fields: [
      { name: 'fase', id: 'uc-fase', type: 'select', label: 'Momento', options: [
        { value: '', label: 'Elige' },
        { value: 'decidir', label: 'Decidir si empezar' },
        { value: 'revisar', label: 'Revisar un empírico ya iniciado' }] },
      { type: 'note', text: 'Factores de riesgo:' },
      { name: 'colonizacion', id: 'uc-colonizacion', type: 'checkbox', label: 'Colonización por Candida' },
      { name: 'antibioticos', id: 'uc-antibioticos', type: 'checkbox', label: 'Antibióticos de amplio espectro' },
      { name: 'cirugia', id: 'uc-cirugia', type: 'checkbox', label: 'Cirugía abdominal reciente' },
      { name: 'pancreatitis', id: 'uc-pancreatitis', type: 'checkbox', label: 'Pancreatitis necrotizante' },
      { name: 'dialisis', id: 'uc-dialisis', type: 'checkbox', label: 'Diálisis' },
      { name: 'parenteral', id: 'uc-parenteral', type: 'checkbox', label: 'Nutrición parenteral' },
      { name: 'corticoides', id: 'uc-corticoides', type: 'checkbox', label: 'Corticoides' },
      { name: 'cvc', id: 'uc-cvc', type: 'checkbox', label: 'Catéter venoso central' },
      { type: 'note', text: 'Cuadro:' },
      { name: 'fiebre', id: 'uc-fiebre', type: 'checkbox', label: 'Fiebre' },
      { name: 'otraCausa', id: 'uc-otracausa', type: 'checkbox', label: 'La fiebre tiene otra causa conocida' },
      { name: 'choque', id: 'uc-choque', type: 'checkbox', label: 'Signos de choque séptico' },
      { name: 'marcador', id: 'uc-marcador', type: 'select', label: 'Prueba sin cultivo (β-D-glucano)', options: [
        { value: '', label: 'No hecha' },
        { value: 'pos', label: 'Positiva' },
        { value: 'neg', label: 'Negativa' }] },
      { type: 'note', text: 'Para elegir el fármaco:' },
      { name: 'azoles', id: 'uc-azoles', type: 'checkbox', label: 'Azoles recientes' },
      { name: 'colResist', id: 'uc-colresist', type: 'checkbox', label: 'Colonización por especies resistentes a azoles' },
      { type: 'note', text: 'Solo al revisar:' },
      { name: 'evolucion', id: 'uc-evolucion', type: 'select', label: 'Evolución', options: [
        { value: '', label: 'Elige' },
        { value: 'temprano', label: 'Menos de 4 días de tratamiento' },
        { value: 'mejora', label: 'Mejora clínica' },
        { value: 'sinrespuesta', label: 'Sin respuesta a los 4 a 5 días' }] },
      { name: 'evidencia', id: 'uc-evidencia', type: 'checkbox', label: 'Apareció prueba de candidiasis invasiva (hemocultivo o muestra estéril)' }
    ],
    compute: v => empiricoUci(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('Para el paciente crítico no neutropénico. La guía no fija cuántos factores de riesgo hacen falta: la decisión es clínica. El β-D-glucano tiene falsos positivos con bacteriemia, hemodiálisis, albúmina o inmunoglobulina, gasas quirúrgicas y mucositis.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'candiduria', title: 'Candiduria: cuándo y cómo tratar', accent: C_AMBAR,
    subtitle: 'Asintomática, cistitis, pielonefritis o bola fúngica',
    incompleteMsg: 'Elige el cuadro clínico.',
    fields: [
      { name: 'cuadro', id: 'cu-cuadro', type: 'select', label: 'Cuadro', options: [
        { value: '', label: 'Elige' },
        { value: 'asintomatica', label: 'Candiduria sin síntomas' },
        { value: 'cistitis', label: 'Cistitis sintomática' },
        { value: 'pielonefritis', label: 'Pielonefritis ascendente' },
        { value: 'bola', label: 'Bola fúngica' },
        { value: 'candidemia', label: 'Candiduria en una candidemia' }] },
      { name: 'especie', id: 'cu-especie', type: 'select', label: 'Especie', options: [
        { value: 'pendiente', label: 'Pendiente' },
        { value: 'sensible', label: 'Sensible a fluconazol (p. ej., C. albicans)' },
        { value: 'glabrataR', label: 'C. glabrata resistente a fluconazol' },
        { value: 'krusei', label: 'C. krusei' }] },
      { type: 'note', text: 'Sin síntomas, grupos de riesgo alto:' },
      { name: 'neutro', id: 'cu-neutro', type: 'checkbox', label: 'Neutropenia' },
      { name: 'procedimiento', id: 'cu-procedimiento', type: 'checkbox', label: 'Manipulación urológica prevista' },
      { type: 'note', text: 'Dispositivos y obstrucción:' },
      { name: 'sonda', id: 'cu-sonda', type: 'checkbox', label: 'Sonda vesical' },
      { name: 'nefro', id: 'cu-nefro', type: 'checkbox', label: 'Nefrostomía o stent' },
      { name: 'obstruccion', id: 'cu-obstruccion', type: 'checkbox', label: 'Obstrucción urinaria' }
    ],
    compute: v => candiduria(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('La anfotericina B lipídica no alcanza la orina y no debe usarse; los otros azoles y las equinocandinas apenas se eliminan activos por la orina. La piuria con sonda y el recuento de colonias no separan la infección de la colonización. No incluye al recién nacido de muy bajo peso.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
