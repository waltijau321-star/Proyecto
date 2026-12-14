// topics/infecciones-piel-tejidos-blandos/calculators.js - Gravedad y tratamiento empírico de la IPTB, infección del
// sitio quirúrgico y mordeduras.
// Fuente: [1] Stevens 2014, guía de la IDSA de infecciones de piel y tejidos blandos (Clin Infect Dis
// 2014;59(2):e10-52): figura 1 y recomendaciones 3 a 6 y 12 a 19 (gravedad), figura 2 y recomendaciones 22 a 26 con
// la tabla 3 (sitio quirúrgico), recomendaciones 40 a 44 con la tabla 5 (mordeduras), y tabla 2 para las dosis.
//   - gravedadIptb: purulenta o no, y leve, moderada o grave. La guía no es coherente consigo misma sobre dónde cae
//     el SIRS: la rec. 6 lo pone en la purulenta moderada ("SIRS and hypotension" en la grave) y la rec. 14 en la no
//     purulenta grave. Se respeta cada una en su tipo. En la no purulenta, un solo signo sistémico es moderada y dos
//     o más (la definición de SIRS) llevan a cubrir SARM y estreptococo como pide la rec. 14; la nota lo dice en
//     pantalla. Los leucocitos bajos se escriben como menos de 4000 porque la guía trae la errata "<400".
//     Los datos de infección profunda mandan sobre todo lo demás: inspección quirúrgica urgente (figura 1).
//     La nota del absceso leve cita los dos ensayos posteriores a la guía (Talan 2016 y Daum 2017), que el
//     content.js lista como [2] y [3].
//   - sitioQuirurgico: la figura 2. Fiebre en los primeros 4 días: rara vez es la herida, salvo estreptococo o
//     Clostridium, que se buscan con Gram del drenaje. Después: abrir la herida y antibiótico breve con los umbrales
//     de la rec. 23 (38,5 °C, 110 lpm, 12 000 leucocitos, más de 5 cm); la figura dice 38 °C y la nota lo avisa.
//   - mordedura: los seis criterios de la rec. 40 para el antibiótico anticipado de 3 a 5 días; amoxicilina-
//     clavulánico de la tabla 5; tétanos de la rec. 43 y su texto (refuerzo a los 5 años en la herida sucia); cierre
//     de la rec. 44. La mordedura humana no tiene recomendación propia de profilaxis en la guía: se dice que la
//     revisión Cochrane que cita la apoya. La inmunoglobulina antitetánica no está en esta guía; se remite a la
//     guía local como hace el tema `vacunacion-adulto`.

const C_TIERRA = '#7a4a35';
const C_AZUL = '#3d6470';
const C_AMBAR = '#8a6a2e';
const C_ROJO = '#8c3a34';
const C_VERDE = '#3f6b52';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;

const ANTI_SARM_IV = 'vancomicina 30 mg/kg al día en dos dosis, daptomicina 4 mg/kg al día, linezolid 600 mg cada 12 horas, telavancina o ceftarolina 600 mg cada 12 horas';

export function gravedadIptb(v) {
  const tipo = v.tipo;
  if (tipo !== 'purulenta' && tipo !== 'nopurulenta') return null;
  const signos = [v.temp && 'temperatura', v.fc && 'taquicardia', v.fr && 'taquipnea', v.leuco && 'leucocitos'].filter(Boolean);
  const n = signos.length;
  const hipotension = !!v.hipotension, fracaso = !!v.fracaso, inmuno = !!v.inmuno, profunda = !!v.profunda;
  const sarm = tipo === 'nopurulenta' && !!v.sarm;
  const detalle = [];
  const motivos = [];
  let nivel, titulo, color;

  if (profunda) {
    nivel = 'grave'; color = C_ROJO;
    titulo = 'Grave: sospecha de infección necrosante';
    detalle.push('Consulta quirúrgica inmediata: inspección y desbridamiento urgentes para confirmar o descartar un proceso necrosante.');
    detalle.push('Empírico: vancomicina 30 mg/kg al día en dos dosis más piperacilina-tazobactam 3,37 g cada 6 a 8 horas; alternativas a la piperacilina, un carbapenémico o ceftriaxona más metronidazol.');
    detalle.push('Gram y cultivo del tejido de la cirugía y hemocultivos. Estreptococo del grupo A o Clostridium: penicilina más clindamicina.');
    detalle.push('Hospitalizar, líquidos abundantes y revisión en quirófano a las 24 a 36 horas.');
    return { nivel, titulo, color, motivos: ['Datos de infección profunda'], detalle };
  }

  if (tipo === 'purulenta') {
    if (fracaso) motivos.push('fracaso del drenaje más antibiótico oral');
    if (inmuno) motivos.push('inmunodepresión');
    if (hipotension) motivos.push('hipotensión o disfunción de órganos');
    detalle.push('Incisión y drenaje: es el tratamiento principal en todas las gravedades.');
    if (motivos.length) {
      nivel = 'grave'; color = C_ROJO;
      titulo = 'Purulenta grave';
      detalle.push('Gram y cultivo del pus.');
      detalle.push('Empírico intravenoso frente a SARM: ' + ANTI_SARM_IV + '.');
      detalle.push('Con el cultivo: SARM, seguir con el empírico; SASM, nafcilina 1 a 2 g cada 4 horas, cefazolina 1 g cada 8 horas o clindamicina 600 mg cada 8 horas.');
    } else if (n > 0) {
      nivel = 'moderada'; color = C_AMBAR;
      titulo = 'Purulenta moderada';
      motivos.push('signos sistémicos (' + signos.join(', ') + ')');
      detalle.push('Gram y cultivo del pus.');
      detalle.push('Empírico oral: cotrimoxazol 1 a 2 comprimidos de doble concentración cada 12 horas o doxiciclina 100 mg cada 12 horas.');
      detalle.push('Con el cultivo: SARM, cotrimoxazol; SASM, dicloxacilina 500 mg o cefalexina 500 mg cada 6 horas.');
    } else {
      nivel = 'leve'; color = C_VERDE;
      titulo = 'Purulenta leve';
      detalle.push('Según la guía, sin antibiótico. Gram y cultivo recomendados, aunque tratar sin ellos es razonable en los casos típicos.');
      detalle.push('Considerar antibiótico con abscesos múltiples, en los extremos de la edad o si no responde al drenaje solo.');
      detalle.push('Dos ensayos con placebo posteriores a la guía, en medios con mucho SARM, encontraron algo más de curación con cotrimoxazol o clindamicina tras el drenaje (81% a 83% frente a 69% a 74%), con más efectos adversos con clindamicina: es una decisión que se pesa caso a caso.');
    }
    detalle.push('Cubrir la incisión con un apósito seco suele bastar; la aspiración con aguja no se recomienda.');
  } else {
    if (fracaso) motivos.push('fracaso del antibiótico oral');
    if (inmuno) motivos.push('inmunodepresión');
    if (hipotension) motivos.push('hipotensión o disfunción de órganos');
    if (motivos.length) {
      nivel = 'grave'; color = C_ROJO;
      titulo = 'No purulenta grave';
      detalle.push('Inspección quirúrgica urgente para descartar un proceso necrosante.');
      detalle.push('Empírico: vancomicina 30 mg/kg al día en dos dosis más piperacilina-tazobactam, o vancomicina más imipenem o meropenem.');
      detalle.push('Hemocultivos' + (inmuno ? ', y considerar aspirado o biopsia de la piel con Gram y cultivo.' : '.'));
      detalle.push('Hospitalizar.');
    } else if (n >= 2 || sarm) {
      nivel = 'sarm'; color = C_AMBAR;
      if (n >= 2) motivos.push('respuesta inflamatoria sistémica (' + signos.join(', ') + ')');
      if (sarm) motivos.push('riesgo de SARM');
      titulo = n >= 2 ? 'No purulenta con respuesta inflamatoria sistémica' : 'No purulenta con riesgo de SARM';
      detalle.push('Cubrir SARM y estreptococo: vancomicina 30 mg/kg al día en dos dosis u otro activo frente a los dos (linezolid 600 mg cada 12 horas, daptomicina o telavancina).');
      if (n === 0) detalle.push('Sin signos sistémicos puede ir por vía oral: clindamicina sola, o cotrimoxazol o doxiciclina más un betalactámico (penicilina, cefalexina o amoxicilina).');
      if (n >= 2) detalle.push('Con respuesta inflamatoria sistémica, hospitalizar y buscar datos de infección profunda.');
    } else if (n === 1) {
      nivel = 'moderada'; color = C_AZUL;
      titulo = 'No purulenta moderada';
      motivos.push('un signo sistémico (' + signos.join(', ') + ')');
      detalle.push('Antibiótico intravenoso frente al estreptococo: penicilina 2 a 4 millones de unidades cada 4 a 6 horas, ceftriaxona, cefazolina 1 g cada 8 horas o clindamicina 600 a 900 mg cada 8 horas. Muchos clínicos cubren también SASM.');
    } else {
      nivel = 'leve'; color = C_VERDE;
      titulo = 'No purulenta leve';
      detalle.push('Antibiótico oral frente al estreptococo: penicilina V 250 a 500 mg o cefalexina 500 mg cada 6 horas; también dicloxacilina o clindamicina. Tratamiento ambulatorio.');
    }
    if (nivel !== 'grave') {
      detalle.push('Duración: 5 días, y alargar si no ha mejorado. Sin cultivos de rutina.');
      detalle.push('Elevar la zona; tratar la tiña del pie, las fisuras o la maceración interdigital, el edema y el eczema.');
      detalle.push('Puede considerarse prednisona 40 mg al día 7 días en el adulto no diabético, descartada una infección profunda.');
    }
  }
  return { nivel, titulo, color, motivos, detalle };
}

export function sitioQuirurgico(v) {
  const diasRaw = v.dias;
  const dias = diasRaw === '' || diasRaw == null ? NaN : Number(diasRaw);
  const herida = v.herida;
  if (!isFinite(dias) || dias < 0 || (herida !== 'normal' && herida !== 'inflamada')) return null;
  const detalle = [];
  let titulo, color;

  if (dias <= 4) {
    const sistemico = !!v.sistemico;
    if (!sistemico) {
      titulo = 'Primeros días sin afectación sistémica: poco probable que sea la herida'; color = C_VERDE;
      detalle.push('Observar. La fiebre de las primeras 48 horas casi nunca viene de la herida; no manipularla.');
    } else if (herida === 'normal') {
      titulo = 'Primeros días con herida normal: buscar otras causas de fiebre'; color = C_AZUL;
      detalle.push('La mayoría de las fiebres posoperatorias tempranas no son infección de la herida.');
      detalle.push('Si la herida parece benigna pero hay eritrodermia, hipotensión, diarrea y alteración hepática y renal, pensar en choque tóxico estafilocócico de la herida: abrirla, cultivar y tratamiento antiestafilocócico.');
    } else {
      const gram = v.gram;
      detalle.push('Tinción de Gram del drenaje para descartar estreptococo y Clostridium; puede no haber leucocitos.');
      if (gram === 'positivo') {
        titulo = 'Infección temprana por estreptococo o Clostridium'; color = C_ROJO;
        detalle.push('Abrir la herida, desbridar y empezar penicilina más clindamicina.');
        detalle.push('Explorar en busca de infección necrosante o mionecrosis.');
      } else if (gram === 'negativo') {
        titulo = 'Gram sin estreptococos ni clostridios: buscar otras causas'; color = C_AZUL;
        detalle.push('Buscar otras causas de fiebre; vigilar la herida.');
      } else {
        titulo = 'Primeros días con afectación sistémica y herida inflamada'; color = C_AMBAR;
        detalle.push('Si no hay tinción disponible, abrir y desbridar cuando haya drenaje purulento.');
      }
    }
  } else if (herida === 'normal') {
    titulo = 'Herida normal: buscar otras causas de fiebre'; color = C_AZUL;
    detalle.push('Pasados 4 días la herida es una causa tan probable como las demás, pero aquí no hay signos locales.');
  } else {
    const sis = [v.temp && 'temperatura mayor de 38,5 °C', v.fc && 'frecuencia cardiaca mayor de 110', v.leuco && 'leucocitos mayores de 12 000', v.eritema && 'eritema e induración a más de 5 cm del borde', v.necrosis && 'necrosis'].filter(Boolean);
    detalle.push('Quitar los puntos, abrir y drenar, y curas hasta que cierre por segunda intención.');
    if (!sis.length) {
      titulo = 'Infección superficial sin respuesta sistémica: abrir y curar, sin antibiótico'; color = C_VERDE;
      detalle.push('Con menos de 5 cm de eritema e induración y signos sistémicos mínimos, el antibiótico no hace falta.');
    } else {
      titulo = 'Abrir la herida y antibiótico breve'; color = C_AMBAR;
      detalle.push('Motivo: ' + sis.join(', ') + '. Ciclo corto, de 24 a 48 horas, además de abrir la herida.');
      const sarm = !!v.sarm, alergia = !!v.alergia;
      if (v.sitio === 'contaminada') {
        detalle.push('Axila, tubo digestivo, periné o genitales femeninos: cubrir gramnegativos y anaerobios, por ejemplo ceftriaxona 1 g cada 24 horas más metronidazol 500 mg cada 8 horas, levofloxacino 750 mg al día más metronidazol, o un carbapenémico.');
        if (sarm) detalle.push('Riesgo de SARM: añadir vancomicina 15 mg/kg cada 12 horas (o linezolid, daptomicina, telavancina o ceftarolina).');
      } else if (v.sitio === 'limpia') {
        if (alergia) detalle.push('Cirugía limpia de tronco, cabeza, cuello o extremidades con alergia tipo 1 a betalactámicos: vancomicina 15 mg/kg cada 12 horas.');
        else detalle.push('Cirugía limpia de tronco, cabeza, cuello o extremidades: cefazolina 0,5 a 1 g cada 8 horas u oxacilina 2 g cada 6 horas intravenosa; cefalexina 500 mg cada 6 horas por vía oral.');
        if (sarm && !alergia) detalle.push('Riesgo de SARM: vancomicina, linezolid, daptomicina, telavancina o ceftarolina hasta descartarlo.');
      } else {
        detalle.push('Elige el sitio de la cirugía para ver el antibiótico.');
      }
    }
  }
  return { titulo, color, detalle };
}

export function mordedura(v) {
  const tipo = v.tipo, estado = v.estado;
  if ((tipo !== 'animal' && tipo !== 'humana') || (estado !== 'reciente' && estado !== 'infectada')) return null;
  const criterios = [
    v.inmuno && 'inmunodepresión', v.asplenia && 'asplenia', v.hepato && 'hepatopatía avanzada',
    v.edema && 'edema previo o causado en la zona', v.grave && 'lesión moderada o grave',
    v.periostio && 'posible penetración del periostio o la cápsula articular'
  ].filter(Boolean);
  const cara = !!v.cara, alergia = !!v.alergia, embarazo = !!v.embarazo;
  const detalle = [];
  let titulo, color;

  if (estado === 'reciente') {
    if (tipo === 'animal') {
      if (criterios.length || cara) {
        titulo = 'Antibiótico anticipado de 3 a 5 días'; color = C_AMBAR;
        detalle.push('Motivo: ' + (criterios.length ? criterios.join(', ') : 'herida en la cara') + '.');
        if (alergia) detalle.push(embarazo ? 'Alergia en el embarazo: cotrimoxazol (salvo en el tercer trimestre) más metronidazol o clindamicina; doxiciclina y fluoroquinolonas son contraindicación relativa.' : 'Alergia: las alternativas de la guía para la mordedura de animal, como doxiciclina 100 mg cada 12 horas o moxifloxacino 400 mg al día.');
        else detalle.push('Amoxicilina-clavulánico 875/125 mg cada 12 horas.');
      } else {
        titulo = 'Sin criterios de antibiótico anticipado'; color = C_VERDE;
        detalle.push('En las heridas de bajo riesgo el antibiótico anticipado aporta un beneficio marginal: limpiar, desbridar y vigilar.');
      }
    } else {
      titulo = 'Mordedura humana reciente'; color = C_AMBAR;
      detalle.push('La guía no tiene una recomendación propia de profilaxis en la mordedura humana; la revisión Cochrane que cita apoya darla.');
      detalle.push(alergia ? 'Alergia a betalactámicos: ciprofloxacino o levofloxacino más metronidazol, o moxifloxacino solo.' : 'Amoxicilina-clavulánico 875/125 mg cada 12 horas.');
    }
    if (tipo === 'animal') detalle.push(cara ? 'Cara: puede cerrarse, con irrigación abundante, desbridamiento cuidadoso y antibiótico anticipado.' : 'No cerrar de forma primaria; puede aproximarse. Cerrar las de la mano puede asociarse a más infección.');
  } else {
    titulo = tipo === 'animal' ? 'Mordedura de animal infectada' : 'Mordedura humana infectada'; color = C_ROJO;
    if (tipo === 'animal') {
      if (!alergia) detalle.push('Amoxicilina-clavulánico 875/125 mg cada 12 horas. Intravenoso: ampicilina-sulbactam 1,5 a 3 g cada 6 a 8 horas, piperacilina-tazobactam o un carbapenémico.');
      else if (embarazo) detalle.push('Alergia en el embarazo: cotrimoxazol (salvo en el tercer trimestre) más metronidazol o clindamicina; doxiciclina y fluoroquinolonas son contraindicación relativa.');
      else detalle.push('Alergia: doxiciclina 100 mg cada 12 horas, muy activa frente a Pasteurella; o moxifloxacino 400 mg al día solo; o cotrimoxazol 160/800 mg cada 12 horas o levofloxacino 750 mg al día, más metronidazol o clindamicina.');
      detalle.push('Evitar los macrólidos: actividad variable frente a Pasteurella multocida y las fusobacterias.');
    } else {
      if (!alergia) detalle.push('Amoxicilina-clavulánico 875/125 mg cada 12 horas. Intravenoso: ampicilina-sulbactam 1,5 a 3 g cada 6 horas o ertapenem.');
      else if (embarazo) detalle.push('Alergia en el embarazo: las alternativas de la guía son fluoroquinolonas o doxiciclina, las dos contraindicación relativa; valorar riesgo y beneficio con infectología.');
      else detalle.push('Alergia a betalactámicos: ciprofloxacino o levofloxacino más metronidazol, o moxifloxacino solo.');
      detalle.push('Eikenella corrodens resiste a cefalosporinas de primera generación, macrólidos, clindamicina y aminoglucósidos.');
    }
    detalle.push('Abscesos o pus: drenar; suelen ser polimicrobianos.');
  }

  const tet = v.tetanos;
  const tdap = v.tdap ? 'Td o Tdap' : 'Tdap mejor que Td, porque nunca la recibió';
  if (tet === 'menos5') detalle.push('Tétanos: última dosis hace menos de 5 años, no necesita refuerzo.');
  else if (tet === '5a10') detalle.push('Tétanos: la recomendación pide toxoide a los 10 años; en heridas sucias la guía añade el refuerzo pasados 5 años (' + tdap + ').');
  else if (tet === 'mas10') detalle.push('Tétanos: toxoide ahora (' + tdap + ').');
  else if (tet === 'incompleta') detalle.push('Tétanos: completar la serie (' + tdap + '). La inmunoglobulina antitetánica en el no protegido con herida de riesgo se decide con la guía local.');
  else detalle.push('Tétanos: toxoide si no hubo dosis en 10 años; elige la vacunación para precisar.');

  if (tipo === 'animal') detalle.push('Rabia: consultar con las autoridades de salud si hay que empezar la profilaxis posexposición.');
  if (embarazo) detalle.push('Embarazo: tetraciclinas y fluoroquinolonas son contraindicación relativa; el cotrimoxazol puede usarse salvo en el tercer trimestre.');

  return { titulo, color, detalle };
}

export const calculators = [
  {
    key: 'gravedadIptb', title: 'Gravedad de la IPTB y tratamiento empírico', accent: C_TIERRA,
    subtitle: 'Purulenta o no, leve, moderada o grave',
    incompleteMsg: 'Elige si la infección es purulenta o no.',
    fields: [
      { name: 'tipo', id: 'pb-tipo', type: 'select', label: 'Tipo de infección', options: [
        { value: '', label: 'Elige' },
        { value: 'purulenta', label: 'Purulenta: absceso, forúnculo o carbunco' },
        { value: 'nopurulenta', label: 'No purulenta: celulitis o erisipela' }] },
      { type: 'note', text: 'Signos sistémicos:' },
      { name: 'temp', id: 'pb-temp', type: 'checkbox', label: 'Temperatura mayor de 38 °C o menor de 36 °C' },
      { name: 'fc', id: 'pb-fc', type: 'checkbox', label: 'Frecuencia cardiaca mayor de 90 por minuto' },
      { name: 'fr', id: 'pb-fr', type: 'checkbox', label: 'Frecuencia respiratoria mayor de 24 por minuto' },
      { name: 'leuco', id: 'pb-leuco', type: 'checkbox', label: 'Leucocitos mayores de 12 000 o menores de 4000 por µL' },
      { type: 'note', text: 'Datos de gravedad:' },
      { name: 'hipotension', id: 'pb-hipotension', type: 'checkbox', label: 'Hipotensión o disfunción de órganos' },
      { name: 'fracaso', id: 'pb-fracaso', type: 'checkbox', label: 'Fracaso del tratamiento previo (drenaje más antibiótico oral, o antibiótico oral si no es purulenta)' },
      { name: 'inmuno', id: 'pb-inmuno', type: 'checkbox', label: 'Inmunodepresión importante' },
      { name: 'profunda', id: 'pb-profunda', type: 'checkbox', label: 'Datos de infección profunda: dolor desproporcionado, induración leñosa, ampollas, desprendimiento o necrosis de la piel, crepitación' },
      { type: 'note', text: 'Solo si no es purulenta:' },
      { name: 'sarm', id: 'pb-sarm', type: 'checkbox', label: 'Traumatismo penetrante, drogas inyectadas, SARM en otro sitio o colonización nasal por SARM' }
    ],
    compute: v => gravedadIptb(v),
    format(r) {
      const mot = r.motivos.length ? `<br>${nota('Por: ' + r.motivos.join('; ') + '.')}` : '';
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong>${mot}<br>` + lista(r.detalle);
      return html + '<br><br>' + nota('La guía no fija cuántos signos definen el SIRS. En la no purulenta, esta calculadora toma un signo como moderada y dos o más, la definición clásica de SIRS, como indicación de cubrir SARM y estreptococo. El pie diabético tiene su propio manejo.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'sitioQuirurgico', title: 'Infección del sitio quirúrgico', accent: C_AMBAR,
    subtitle: 'Fiebre posoperatoria: herida, antibiótico y cuál',
    incompleteMsg: 'Escribe los días desde la operación y elige el aspecto de la herida.',
    fields: [
      { name: 'dias', id: 'sq-dias', type: 'number', step: '1', label: 'Días desde la operación', placeholder: 'ej. 6', row: 'sq-a' },
      { name: 'herida', id: 'sq-herida', type: 'select', label: 'Herida', options: [
        { value: '', label: 'Elige' },
        { value: 'normal', label: 'Normal a la exploración' },
        { value: 'inflamada', label: 'Eritema, induración o drenaje' }], row: 'sq-a' },
      { type: 'note', text: 'En los primeros 4 días:' },
      { name: 'sistemico', id: 'sq-sistemico', type: 'checkbox', label: 'Afectación sistémica' },
      { name: 'gram', id: 'sq-gram', type: 'select', label: 'Tinción de Gram del drenaje', options: [
        { value: '', label: 'No hecha' },
        { value: 'positivo', label: 'Cocos en cadenas o bacilos grandes grampositivos' },
        { value: 'negativo', label: 'Sin estreptococos ni clostridios' }] },
      { type: 'note', text: 'Pasados 4 días, con la herida abierta:' },
      { name: 'temp', id: 'sq-temp', type: 'checkbox', label: 'Temperatura mayor de 38,5 °C' },
      { name: 'fc', id: 'sq-fc', type: 'checkbox', label: 'Frecuencia cardiaca mayor de 110 por minuto' },
      { name: 'leuco', id: 'sq-leuco', type: 'checkbox', label: 'Leucocitos mayores de 12 000 por µL' },
      { name: 'eritema', id: 'sq-eritema', type: 'checkbox', label: 'Eritema e induración a más de 5 cm del borde' },
      { name: 'necrosis', id: 'sq-necrosis', type: 'checkbox', label: 'Necrosis' },
      { name: 'sitio', id: 'sq-sitio', type: 'select', label: 'Sitio de la cirugía', options: [
        { value: '', label: 'Elige' },
        { value: 'limpia', label: 'Limpia: tronco, cabeza, cuello o extremidades' },
        { value: 'contaminada', label: 'Axila, tubo digestivo, periné o genitales femeninos' }] },
      { name: 'sarm', id: 'sq-sarm', type: 'checkbox', label: 'Riesgo alto de SARM (colonización nasal, SARM previo, hospitalización o antibióticos recientes)' },
      { name: 'alergia', id: 'sq-alergia', type: 'checkbox', label: 'Alergia tipo 1 a betalactámicos (anafilaxia o urticaria)' }
    ],
    compute: v => sitioQuirurgico(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('Abrir la herida es lo más importante; el antibiótico no la sustituye. La figura de la guía usa 38 °C y la recomendación 38,5 °C con frecuencia cardiaca de 110: entre las dos, decidir con el resto de los datos. La infección de órgano o espacio se trata con sus propias guías.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'mordedura', title: 'Mordeduras de perro, gato y humanas', accent: C_VERDE,
    subtitle: 'Antibiótico, cierre, tétanos y rabia',
    incompleteMsg: 'Elige el tipo de mordedura y si está infectada.',
    fields: [
      { name: 'tipo', id: 'md-tipo', type: 'select', label: 'Mordedura', options: [
        { value: '', label: 'Elige' },
        { value: 'animal', label: 'Perro o gato' },
        { value: 'humana', label: 'Humana' }], row: 'md-a' },
      { name: 'estado', id: 'md-estado', type: 'select', label: 'Estado de la herida', options: [
        { value: '', label: 'Elige' },
        { value: 'reciente', label: 'Reciente, sin infección' },
        { value: 'infectada', label: 'Infectada' }], row: 'md-a' },
      { type: 'note', text: 'Criterios de antibiótico anticipado:' },
      { name: 'inmuno', id: 'md-inmuno', type: 'checkbox', label: 'Inmunodepresión' },
      { name: 'asplenia', id: 'md-asplenia', type: 'checkbox', label: 'Asplenia' },
      { name: 'hepato', id: 'md-hepato', type: 'checkbox', label: 'Hepatopatía avanzada' },
      { name: 'edema', id: 'md-edema', type: 'checkbox', label: 'Edema previo o causado en la zona' },
      { name: 'grave', id: 'md-grave', type: 'checkbox', label: 'Lesión moderada o grave, sobre todo en mano o cara' },
      { name: 'periostio', id: 'md-periostio', type: 'checkbox', label: 'Posible penetración del periostio o la cápsula articular' },
      { type: 'note', text: 'Otros datos:' },
      { name: 'cara', id: 'md-cara', type: 'checkbox', label: 'Herida en la cara' },
      { name: 'tetanos', id: 'md-tetanos', type: 'select', label: 'Última dosis de vacuna antitetánica', options: [
        { value: '', label: 'Elige' },
        { value: 'menos5', label: 'Hace menos de 5 años' },
        { value: '5a10', label: 'Hace 5 a 10 años' },
        { value: 'mas10', label: 'Hace más de 10 años o no se sabe' },
        { value: 'incompleta', label: 'Serie primaria incompleta o nunca vacunado' }] },
      { name: 'tdap', id: 'md-tdap', type: 'checkbox', label: 'Ya recibió Tdap alguna vez' },
      { name: 'alergia', id: 'md-alergia', type: 'checkbox', label: 'Alergia a betalactámicos' },
      { name: 'embarazo', id: 'md-embarazo', type: 'checkbox', label: 'Embarazo' }
    ],
    compute: v => mordedura(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('La infección de la mordedura de animal con pus suele ser polimicrobiana; sin pus, estafilococo y estreptococo, y Pasteurella en las dos. El antibiótico anticipado de la guía es para perro y gato.');
    },
    fragment: r => r.titulo
  }
];

export default { calculators };
