// topics/arritmias/calculators.js - Las cinco herramientas del tema de arritmias y dispositivos.
// Fuentes (las tablas y figuras se leyeron como imagen):
//   - bradicardiaConPulso: Figura 8 de la AHA 2025, Parte 9 (Wigginton, Circulation 2025), y su tabla de
//     recomendaciones de la bradicardia (1 C-EO, 2a B-NR, 2a C-LD, 2b C-LD, 2b C-EO).
//   - taquicardiaConPulso: Figura 6 de la AHA 2025 y sus tablas de recomendaciones del QRS estrecho
//     regular, del QRS ancho, de la TV polimorfica y de la FA o el flutter con respuesta rapida.
//     La procainamida: "20-50 mg/min until arrhythmia suppressed, hypotension ensues, QRS duration
//     increases >50%, or maximum dose 17 mg/kg given ... Avoid if prolonged QT or CHF".
//   - indicacionMarcapasos: tablas de recomendaciones de la ESC 2021 de estimulacion (Glikson) para la
//     disfuncion sinusal, el bloqueo AV (con su nota "c" del 2:1 de QRS estrecho), el bloqueo de rama
//     (con la Figura 6: FEVI de 35% o menos lleva al DAI o al resincronizador con desfibrilador), el
//     sincope reflejo y la estimulacion tras un infarto.
//   - puntuacionQtLargo: Tabla 10 de la ESC 2022 (Zeppenfeld): "Diagnosis of LQTS with a score >3". La
//     tabla no trae la nota de la puntuacion de Schwartz original que excluye sumar torsade y sincope, asi
//     que aqui se suman.
//   - extrasistolesVentriculares: Tablas de recomendaciones 26 y 27 de la ESC 2022.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const coma = n => String(n).replace('.', ',');
const num = x => (x === '' || x === null || x === undefined || isNaN(Number(x))) ? null : Number(x);

/* ---------- Figura 8: bradicardia con pulso ---------- */

export const ATROPINA_MAX_MG = 3;

// Dopamina de 5 a 20 mcg/kg/min: el rango en mcg/min para el peso dado.
export function rangoDopamina(peso) {
  if (!(peso > 0)) return null;
  return { min: Math.round(5 * peso), max: Math.round(20 * peso) };
}

/* ---------- Figura 6: taquicardia con pulso ---------- */

// Dosis maxima acumulada de procainamida: 17 mg/kg.
export function procainamidaMaxima(peso) {
  if (!(peso > 0)) return null;
  return Math.round(17 * peso);
}

/* ---------- ESC 2021: indicacion de marcapasos ---------- */

const ES_BAV = ['bavAlto', 'bavTipo1', 'bavPrimer'];

export function indicacionMarcapasos(v) {
  const t = v.trastorno;
  const sint = v.sintomas || 'ninguno';
  if (!t) return null;

  if (ES_BAV.includes(t) && v.iamReciente) {
    return { clase: 'Esperar', texto: 'Tras un infarto, al menos 5 días antes del marcapasos definitivo (I C); si el bloqueo se resuelve, no se estimula (III B).' };
  }
  if (v.transitoria && t !== 'reflejo') {
    return { clase: 'III C', texto: 'No se estimula una bradicardia o un bloqueo debidos a una causa transitoria que se puede corregir y prevenir.' };
  }
  switch (t) {
    case 'sinusal':
      if (sint === 'claros') return { clase: 'I B', texto: 'Disfunción sinusal con síntomas claramente atribuibles a la bradiarritmia.' };
      if (sint === 'probables') return { clase: 'IIb C', texto: 'Síntomas probablemente debidos a la bradiarritmia, sin prueba concluyente.' };
      if (v.pausa6) return { clase: 'IIb C', texto: 'Síncope con pausas asintomáticas de más de 6 s por paro sinusal.' };
      return { clase: 'III C', texto: 'Disfunción sinusal asintomática: no se estimula.' };
    case 'bradiTaqui':
      if (sint !== 'ninguno') return { clase: 'I B', texto: 'Forma bradicardia-taquicardia sintomática: el marcapasos corrige la bradicardia y permite tratar la taquiarritmia con fármacos, salvo que se prefiera ablacionarla. La ablación de la FA para evitar el marcapasos se considera en la bradicardia o las pausas ligadas a la FA (IIa C).' };
      return { clase: 'III C', texto: 'Asintomática: no se estimula.' };
    case 'cronotropica':
      if (sint === 'claros') return { clase: 'IIa B', texto: 'Incompetencia cronotrópica con síntomas claros durante el esfuerzo: DDD con respuesta en frecuencia.' };
      return { clase: 'III C', texto: 'Sin síntomas claros con el esfuerzo no hay indicación; la incompetencia se confirma con prueba de esfuerzo (IIa B).' };
    case 'bavAlto':
      if (v.suprahisiano && sint === 'ninguno' && !v.fa) return { clase: 'Puede evitarse', texto: '2:1 de QRS estrecho asintomático con sospecha de bloqueo suprahisiano (Wenckebach concomitante o desaparece con el ejercicio): la nota de la tabla permite no estimular. Si hace falta, el estudio electrofisiológico localiza el nivel.' };
      return { clase: 'I C', texto: 'Bloqueo de tercer grado, Mobitz II, 2:1 infranodal o de alto grado, permanente o paroxístico: se estimula aunque no dé síntomas, también con FA.' };
    case 'bavTipo1':
      if (sint === 'claros' || v.infrahis) return { clase: 'IIa C', texto: 'Segundo grado tipo 1 que da síntomas o es intra o infrahisiano en el estudio electrofisiológico.' };
      return { clase: 'Sin indicación', texto: 'El tipo 1 asintomático y suprahisiano tiene curso benigno; la guía no recomienda estimularlo.' };
    case 'bavPrimer':
      if (sint === 'claros' && v.pr03) return { clase: 'IIa C', texto: 'Primer grado con PR de más de 0,3 s y síntomas persistentes parecidos al síndrome de marcapasos, claramente atribuibles.' };
      return { clase: 'Sin indicación', texto: 'El primer grado solo se estimula con PR de más de 0,3 s y síntomas claramente atribuibles.' };
    case 'alternante':
      return { clase: 'I C', texto: 'Bloqueo de rama alternante: se estimula con o sin síntomas.' };
    case 'bifascicular':
      if (v.fevi35) return { clase: 'DAI', texto: 'Síncope inexplicado con bloqueo de rama y FEVI de 35% o menos: el camino es el DAI o el resincronizador con desfibrilador (Figura 6 de la ESC 2021), no el marcapasos.' };
      if (sint === 'ninguno') return { clase: 'III B', texto: 'Bloqueo de rama o bifascicular asintomático: no se estimula.' };
      if (v.eef === 'positivo') return { clase: 'I B', texto: 'Síncope inexplicado con bifascicular y estudio positivo (HV de 70 ms o más, bloqueo intra o infrahisiano con la estimulación auricular incremental o respuesta anormal a la provocación farmacológica).' };
      if (v.eef === 'negativo') return { clase: 'Sin indicación', texto: 'Estudio sin diagnóstico: seguimiento clínico; el Holter implantable documenta la recurrencia.' };
      if (v.fragil) return { clase: 'IIb B', texto: 'Anciano frágil con síncope de alto riesgo o recurrente: puede estimularse sin estudio.' };
      return { clase: 'Estudiar', texto: 'Estudio electrofisiológico en el síncope inexplicado con bifascicular (IIa B) antes de decidir.' };
    case 'reflejo':
      if (!v.documentado) return { clase: 'III B', texto: 'Sin reflejo cardioinhibidor documentado no se estimula.' };
      if (!v.edad40) return { clase: 'Fuera de la recomendación', texto: 'La indicación de la guía se limita a mayores de 40 años con síncope grave, impredecible y recurrente.' };
      return { clase: 'I A', texto: 'Síncope reflejo de más de 40 años, grave, impredecible y recurrente, con pausa documentada, seno carotídeo cardioinhibidor o asistolia en la mesa basculante: marcapasos bicameral.' };
    default:
      return null;
  }
}

const COLOR_CLASE = c => c.startsWith('I ') ? C_ROJO : c.startsWith('IIa') ? C_AMBAR : c.startsWith('IIb') ? C_AMBAR : c === 'DAI' ? C_ROJO : c.startsWith('III') ? C_VERDE : C_AZUL;

/* ---------- Tabla 10: puntuacion modificada del QT largo ---------- */

const PUNTOS_QTC = { q480: 3.5, q460: 2, q450: 1, normal: 0 };
const PUNTOS_SINCOPE = { estres: 2, sinEstres: 1, no: 0 };

export function puntuacionQtLargo(v) {
  let qtc = PUNTOS_QTC[v.qtc] || 0;
  // 450 a 459 ms puntua solo en varones.
  if (v.qtc === 'q450' && v.sexo !== 'varon') qtc = 0;
  const extras = (v.recuperacion ? 1 : 0) + (v.torsade ? 2 : 0) + (v.alternancia ? 1 : 0) + (v.muesca ? 1 : 0)
    + (v.bradicardia ? 0.5 : 0) + (PUNTOS_SINCOPE[v.sincope] || 0) + (v.familiar ? 1 : 0) + (v.muerteSubita ? 0.5 : 0)
    + (v.mutacion ? 3.5 : 0);
  return Math.round((qtc + extras) * 10) / 10;
}

/* ---------- Tablas 26 y 27: extrasistoles ventriculares ---------- */

export function conductaExtrasistoles(v) {
  const carga = num(v.carga);
  if (carga === null || !v.fevi || !v.origen) return null;
  const pasos = [];
  let titulo, color;
  if (v.fevi === 'reducida') {
    if (carga >= 10) {
      titulo = 'Considerar una miocardiopatía inducida por extrasístoles';
      color = C_ROJO;
      pasos.push('FEVI reducida sin explicación con una carga de al menos 10%: debe considerarse la miocardiopatía inducida por extrasístoles (IIa C).');
      pasos.push('Resonancia cardiaca (IIa B).');
      if (v.monomorfas) pasos.push('Si son frecuentes y sobre todo monomorfas: ablación con catéter (I C); antiarrítmicos si la ablación no se desea, es de alto riesgo o fracasa (IIa C).');
      else pasos.push('La ablación se recomienda cuando son predominantemente monomorfas; con extrasístoles polimorfas, la recomendación no se aplica tal cual.');
    } else {
      titulo = 'Carga por debajo del 10%: buscar otra causa';
      color = C_AMBAR;
      pasos.push('El umbral mínimo para la miocardiopatía inducida está alrededor del 10%. Buscar otra causa de la disfunción.');
      pasos.push('Repetir el Holter: la carga fluctúa de un día a otro.');
    }
  } else if (v.fevi === 'estructural') {
    titulo = 'Cardiopatía estructural';
    color = C_AMBAR;
    pasos.push('La conducta la marcan la cardiopatía y su riesgo de muerte súbita.');
    if (v.monomorfas) pasos.push('Si las extrasístoles frecuentes y sobre todo monomorfas parecen contribuir a la disfunción: amiodarona o ablación con catéter (IIa B).');
  } else {
    titulo = 'Extrasístoles idiopáticas';
    color = C_VERDE;
    const salidaOFasciculo = v.origen === 'tsvd' || v.origen === 'fascicular';
    if (v.sintomas) {
      if (salidaOFasciculo) {
        pasos.push('Sintomáticas del tracto de salida del VD o de los fascículos izquierdos: ablación con catéter de primera línea (I B).');
        pasos.push('Si la ablación no está disponible, no se desea o es de alto riesgo: betabloqueante, calcioantagonista no dihidropiridínico o flecainida (IIa B).');
      } else {
        pasos.push('Sintomáticas de otro origen: betabloqueante o calcioantagonista no dihidropiridínico (I C); ablación o flecainida (IIa C).');
      }
    } else if (carga > 20) {
      pasos.push('Asintomáticas: si la carga supera el 20% al día de forma repetida en el seguimiento, puede considerarse la ablación (IIb B).');
    } else {
      pasos.push('Asintomáticas y con función normal: vigilancia.');
    }
    if (carga > 10) {
      pasos.push('Carga de más del 10% con función normal: evaluar la función ventricular de forma periódica (I C).');
      color = C_AMBAR;
    }
    if (v.atipica) pasos.push('Presentación no típica de un origen idiopático: resonancia aunque el ecocardiograma sea normal (IIa C).');
    pasos.push('La amiodarona no es de primera línea en las idiopáticas (III C).');
  }
  return { carga, titulo, pasos, color };
}

export const calculators = [
  {
    key: 'bradicardiaConPulso', title: 'Bradicardia con pulso', accent: '#3d5a73',
    subtitle: '¿Atropina, estimulación o perfusión? Figura 8 de la AHA 2025',
    incompleteMsg: 'Escribe la frecuencia cardiaca.',
    fields: [
      { name: 'fc', id: 'ar-br-fc', type: 'number', label: 'Frecuencia cardiaca (lpm)', row: 'r1' },
      { name: 'peso', id: 'ar-br-pe', type: 'number', label: 'Peso en kg (para la dopamina)', row: 'r1', required: false },
      { type: 'note', text: 'COMPROMISO CARDIOPULMONAR' },
      { name: 'hipotension', id: 'ar-br-hi', type: 'checkbox', label: 'Hipotensión' },
      { name: 'mental', id: 'ar-br-me', type: 'checkbox', label: 'Alteración aguda del estado mental' },
      { name: 'choque', id: 'ar-br-ch', type: 'checkbox', label: 'Signos de choque' },
      { name: 'dolor', id: 'ar-br-do', type: 'checkbox', label: 'Dolor torácico isquémico' },
      { name: 'ic', id: 'ar-br-ic', type: 'checkbox', label: 'Insuficiencia cardiaca aguda' },
      { type: 'note', text: 'SITUACIÓN' },
      { name: 'atropina', id: 'ar-br-at', type: 'select', label: 'Atropina ya administrada', options: [
        { value: '0', label: 'Ninguna' },
        { value: '1', label: '1 mg' },
        { value: '2', label: '2 mg' },
        { value: '3', label: '3 mg (dosis máxima)' }] },
      { name: 'persiste', id: 'ar-br-ps', type: 'checkbox', label: 'La bradicardia con compromiso persiste tras la atropina' },
      { name: 'bloqueoAlto', id: 'ar-br-ba', type: 'checkbox', label: 'Bloqueo AV de alto grado' },
      { name: 'sinAcceso', id: 'ar-br-sa', type: 'checkbox', label: 'Sin acceso intravenoso ni intraóseo' }
    ],
    compute(v) {
      const fc = num(v.fc);
      if (fc === null || fc <= 0) return null;
      const compromiso = !!(v.hipotension || v.mental || v.choque || v.dolor || v.ic);
      const pasos = [];
      const avisos = [];
      if (fc >= 50) avisos.push(`La bradiarritmia suele estar por debajo de 50/min; con ${fc}/min, valorar si la frecuencia es adecuada para la situación clínica antes de atribuirle los síntomas.`);
      if (!compromiso) {
        pasos.push('Sin compromiso cardiopulmonar: identificar y tratar la causa (isquemia, fármacos y tóxicos, hipoxia, alteraciones electrolíticas como la hiperpotasemia) (1 C-EO).');
        pasos.push('Soporte de la vía aérea, la respiración y la circulación; oxígeno si hace falta; ECG de 12 derivaciones; observar.');
        return { compromiso, pasos, avisos, color: C_VERDE, titulo: 'Bradicardia sin compromiso' };
      }
      pasos.push('Vía aérea permeable, oxígeno, ventilación con presión positiva si hace falta, monitor cardiorrespiratorio y pulso.');
      pasos.push('Buscar y tratar la causa a la vez (1 C-EO).');
      if (v.bloqueoAlto && v.sinAcceso) {
        pasos.push('Bloqueo AV de alto grado inestable sin acceso venoso ni intraóseo: puede considerarse la estimulación inmediata (2b C-EO).');
      }
      const dada = Number(v.atropina || 0);
      const quedan = ATROPINA_MAX_MG - dada;
      const ineficaz = dada >= ATROPINA_MAX_MG || (dada > 0 && v.persiste);
      if (!ineficaz) {
        pasos.push(`Atropina 1 mg IV en bolo (2a B-NR); repetir cada 3 a 5 minutos si persiste. Con esta dosis, ${dada + 1} mg acumulados de un máximo de 3 mg.`);
      } else {
        pasos.push(`Atropina ineficaz${quedan > 0 ? ` (quedan ${quedan} mg hasta el máximo de 3 mg)` : ' y ya en la dosis máxima de 3 mg'}: estimulación transcutánea o perfusión de dopamina o adrenalina mientras se prepara la estimulación transvenosa (2b C-LD).`);
        const dopa = rangoDopamina(num(v.peso));
        pasos.push(dopa
          ? `Dopamina 5 a 20 mcg/kg/min: ${dopa.min} a ${dopa.max} mcg/min para ${coma(num(v.peso))} kg, ajustada a la respuesta y retirada despacio.`
          : 'Dopamina 5 a 20 mcg/kg/min (escribe el peso para el rango en mcg/min), ajustada a la respuesta y retirada despacio.');
        pasos.push('Adrenalina 2 a 10 mcg/min, ajustada a la respuesta.');
        pasos.push('Consulta experta y estimulación transvenosa si la bradicardia inestable persiste (2a C-LD).');
      }
      return { compromiso, pasos, avisos, color: C_ROJO, titulo: ineficaz ? 'Bradicardia inestable refractaria a la atropina' : 'Bradicardia con compromiso cardiopulmonar' };
    },
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.pasos)
        + (r.avisos.length ? '<br><br>' + nota(r.avisos.join(' ')) : '')
        + '<br><br>' + nota(r.compromiso
          ? 'La estimulación transcutánea es dolorosa: sedar si se puede. La estimulación transvenosa transitoria es también un puente al marcapasos definitivo.'
          : 'La bradicardia puede ser normal en adultos sanos, en deportistas y durante el sueño. No se implanta un marcapasos por una causa transitoria que se puede corregir.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'taquicardiaConPulso', title: 'Taquicardia con pulso', accent: '#7a3b2e',
    subtitle: '¿Descarga, vagales, adenosina o antiarrítmico? Figura 6 de la AHA 2025',
    incompleteMsg: 'Elige la anchura del QRS y la regularidad.',
    fields: [
      { name: 'fc', id: 'ar-tq-fc', type: 'number', label: 'Frecuencia cardiaca (lpm)', row: 'r1', required: false },
      { name: 'peso', id: 'ar-tq-pe', type: 'number', label: 'Peso en kg (para la procainamida)', row: 'r1', required: false },
      { name: 'secundaria', id: 'ar-tq-se', type: 'checkbox', label: 'La taquicardia parece secundaria a otra causa (por ejemplo, sepsis)' },
      { type: 'note', text: 'COMPROMISO CARDIOPULMONAR CAUSADO POR LA TAQUICARDIA' },
      { name: 'hipotension', id: 'ar-tq-hi', type: 'checkbox', label: 'Hipotensión' },
      { name: 'mental', id: 'ar-tq-me', type: 'checkbox', label: 'Alteración aguda del estado mental' },
      { name: 'choque', id: 'ar-tq-ch', type: 'checkbox', label: 'Signos de choque' },
      { name: 'dolor', id: 'ar-tq-do', type: 'checkbox', label: 'Dolor torácico isquémico' },
      { name: 'ic', id: 'ar-tq-ic', type: 'checkbox', label: 'Insuficiencia cardiaca aguda' },
      { type: 'note', text: 'ECG' },
      { name: 'qrs', id: 'ar-tq-qr', type: 'select', label: 'QRS', row: 'r2', options: [
        { value: '', label: 'Elegir' },
        { value: 'estrecho', label: 'Estrecho (menos de 0,12 s)' },
        { value: 'ancho', label: 'Ancho (0,12 s o más)' }] },
      { name: 'ritmo', id: 'ar-tq-ri', type: 'select', label: 'Ritmo', row: 'r2', options: [
        { value: '', label: 'Elegir' },
        { value: 'regular', label: 'Regular' },
        { value: 'irregular', label: 'Irregular' }] },
      { name: 'morfologia', id: 'ar-tq-mo', type: 'select', label: 'Morfología del QRS', options: [
        { value: 'monomorfa', label: 'Monomorfa' },
        { value: 'polimorfa', label: 'Polimorfa' }] },
      { type: 'note', text: 'ANTECEDENTES QUE CAMBIAN EL FÁRMACO' },
      { name: 'asma', id: 'ar-tq-as', type: 'checkbox', label: 'Asma' },
      { name: 'icSistolica', id: 'ar-tq-is', type: 'checkbox', label: 'Insuficiencia cardiaca sistólica sospechada o conocida' },
      { name: 'qtLargo', id: 'ar-tq-ql', type: 'checkbox', label: 'QT largo en ritmo sinusal' },
      { name: 'preexcitacion', id: 'ar-tq-px', type: 'checkbox', label: 'Preexcitación conocida (Wolff-Parkinson-White)' },
      { name: 'viaCentral', id: 'ar-tq-vc', type: 'checkbox', label: 'Vía central o trasplante cardiaco' }
    ],
    compute(v) {
      if (!v.qrs || !v.ritmo) return null;
      const fc = num(v.fc);
      const compromiso = !!(v.hipotension || v.mental || v.choque || v.dolor || v.ic);
      const ancho = v.qrs === 'ancho';
      const regular = v.ritmo === 'regular';
      const polimorfa = ancho && v.morfologia === 'polimorfa';
      const pasos = [];
      const avisos = [];
      let titulo, color;
      if (fc !== null && fc < 150) avisos.push(`La taquiarritmia suele ir a 150/min o más; con ${fc}/min, valorar si la frecuencia es adecuada para la situación clínica.`);
      if (v.secundaria) avisos.push('Si la taquicardia es consecuencia de otra causa (por ejemplo, sepsis) y no su motor, se trata esa causa: la Figura 6 pide una taquiarritmia persistente que cause el compromiso.');

      const procMax = procainamidaMaxima(num(v.peso));
      const procainamida = `procainamida 20 a 50 mg/min hasta suprimir la arritmia, hipotensión, ensanchamiento del QRS de más del 50% o la dosis máxima de 17 mg/kg${procMax ? ` (${procMax} mg para ${coma(num(v.peso))} kg)` : ''}, y después 1 a 4 mg/min`;
      const procainamidaTexto = (v.qtLargo || v.icSistolica)
        ? 'amiodarona 150 mg en 10 minutos (después 1 mg/min las primeras 6 h) o sotalol; la procainamida se evita con QT largo o insuficiencia cardiaca'
        : `${procainamida}; o amiodarona 150 mg en 10 minutos (después 1 mg/min las primeras 6 h), o sotalol`;

      if (polimorfa) {
        titulo = 'TV polimórfica';
        color = C_ROJO;
        pasos.push('TV polimórfica sostenida: descarga no sincronizada inmediata, de alta energía (1 B-NR); no se puede sincronizar.');
        if (v.qtLargo) pasos.push('Con QT largo (torsade): magnesio IV con potasio (ESC I C; AHA 2b C-LD) y retirar los fármacos que alargan el QT; si recurre, isoproterenol o estimulación para subir la frecuencia (ESC I C).');
        else pasos.push('Con QT normal: lidocaína, amiodarona y tratar la isquemia (2b C-LD). El magnesio de rutina no ayuda (3: sin beneficio).');
      } else if (compromiso) {
        titulo = 'Taquicardia inestable';
        color = C_ROJO;
        pasos.push(`Cardioversión sincronizada (1 B-NR), sedando siempre que se pueda.${!ancho && regular ? ' Si es de QRS estrecho regular, considerar adenosina mientras se prepara.' : ''}`);
        pasos.push('Energía: la recomendada por el fabricante del equipo; si no se conoce, la máxima.');
        if (ancho) pasos.push('No dar adenosina en la taquicardia de QRS ancho inestable (3: daño).');
      } else if (!ancho && regular) {
        titulo = 'QRS estrecho regular, estable';
        color = C_VERDE;
        pasos.push('Maniobras vagales (1 B-R): la Valsalva termina el 20 a 30%, y las técnicas modificadas, como elevar las piernas en decúbito justo después, hasta el 50%.');
        if (v.asma) pasos.push('Adenosina contraindicada por el asma.');
        else pasos.push(`Adenosina ${v.viaCentral ? '1 mg puede bastar con vía central o en el trasplantado cardiaco' : '6 mg en bolo IV rápido con lavado de suero; 12 mg si hace falta'} (1 B-R).`);
        if (v.icSistolica) pasos.push('Betabloqueante IV (2a C-LD). Diltiazem y verapamilo se evitan con sospecha de insuficiencia cardiaca sistólica.');
        else pasos.push('Diltiazem o verapamilo IV, infundidos despacio por la hipotensión (2a B-R), o betabloqueante IV (2a C-LD); útiles si recurre tras la adenosina.');
        pasos.push('Cardioversión sincronizada si fallan las maniobras y los fármacos (1 B-NR).');
      } else if (!ancho && !regular) {
        titulo = 'QRS estrecho irregular, estable';
        color = C_AMBAR;
        pasos.push('Probable FA o flutter con conducción variable: no se hacen maniobras vagales ni adenosina, que la Figura 6 reserva para la regular.');
        if (v.icSistolica) pasos.push('Con disfunción sistólica e insuficiencia cardiaca descompensada no se dan calcioantagonistas no dihidropiridínicos ni betabloqueantes IV (3: daño); la amiodarona IV puede servir en el paciente crítico (2a B-NR).');
        else pasos.push('Control de la frecuencia con betabloqueante o calcioantagonista no dihidropiridínico (1 B-NR).');
        pasos.push('El manejo completo está en el tema de Fibrilación auricular.');
      } else if (!regular) {
        titulo = 'QRS ancho irregular, estable';
        color = C_ROJO;
        pasos.push('Rápida, ancha e irregular: pensar en una FA preexcitada, que imita una TV, o en una FA con bloqueo de rama.');
        pasos.push('No dar adenosina en la taquicardia de QRS ancho irregular (3: daño).');
        if (v.preexcitacion) pasos.push('Con preexcitación no se dan digoxina, calcioantagonistas no dihidropiridínicos, betabloqueantes ni amiodarona IV: pueden acelerar la respuesta y llevar a FV (3: daño).');
        else pasos.push('Si hay cualquier duda de preexcitación, evitar los frenadores del nodo y la amiodarona IV.');
        pasos.push('Nunca verapamilo ni diltiazem en el QRS ancho (3: daño). Cardioversión sincronizada si los fármacos fallan o están contraindicados, y de inmediato si se vuelve inestable (1 B-NR).');
      } else {
        titulo = 'QRS ancho regular monomorfo, estable';
        color = C_AMBAR;
        pasos.push('Tratar como TV mientras no se demuestre otra cosa.');
        pasos.push('Adenosina solo si es regular y monomorfa, para tratar o aclarar el ritmo (2b B-NR).');
        pasos.push(`Antiarrítmico en perfusión (2b B-R): ${procainamidaTexto}.`);
        pasos.push('Nunca verapamilo ni diltiazem (3: daño). Cardioversión sincronizada si fallan los fármacos (1 B-NR).');
      }
      if (polimorfa) pasos.push('Si recurre: buscar la causa, revisar los electrólitos y el QT, y consulta experta.');
      else if (ancho || regular || compromiso) pasos.push('Si es refractaria: buscar la causa, subir la energía de la siguiente descarga, añadir un antiarrítmico y consulta experta.');
      return { titulo, pasos, avisos, color };
    },
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.pasos)
        + (r.avisos.length ? '<br><br>' + nota(r.avisos.join(' ')) : '')
        + '<br><br>' + nota('Con un antiarrítmico en marcha, el desfibrilador al lado; no combinar varios por su efecto proarrítmico. ECG de 12 derivaciones grabando durante las maniobras y la adenosina.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'indicacionMarcapasos', title: 'Indicación de marcapasos', accent: '#2f5d62',
    subtitle: '¿Estimular o no, y en qué modo? ESC 2021 de estimulación cardiaca',
    incompleteMsg: 'Elige el trastorno.',
    fields: [
      { name: 'trastorno', id: 'ar-mp-tr', type: 'select', label: 'Trastorno', options: [
        { value: '', label: 'Elegir' },
        { value: 'sinusal', label: 'Disfunción sinusal (bradicardia, pausas, bloqueo sinoauricular)' },
        { value: 'bradiTaqui', label: 'Forma bradicardia-taquicardia' },
        { value: 'cronotropica', label: 'Incompetencia cronotrópica' },
        { value: 'bavAlto', label: 'Bloqueo AV de tercer grado, Mobitz II, 2:1 o de alto grado' },
        { value: 'bavTipo1', label: 'Bloqueo AV de segundo grado tipo 1 (Wenckebach)' },
        { value: 'bavPrimer', label: 'Bloqueo AV de primer grado' },
        { value: 'alternante', label: 'Bloqueo de rama alternante' },
        { value: 'bifascicular', label: 'Bloqueo de rama o bifascicular' },
        { value: 'reflejo', label: 'Síncope reflejo' }] },
      { name: 'sintomas', id: 'ar-mp-si', type: 'select', label: 'Síntomas o síncope atribuibles', options: [
        { value: 'ninguno', label: 'Ninguno' },
        { value: 'probables', label: 'Probables, sin prueba concluyente' },
        { value: 'claros', label: 'Claramente atribuibles' }] },
      { name: 'transitoria', id: 'ar-mp-tc', type: 'checkbox', label: 'Causa transitoria corregible (fármacos, electrólitos, tóxicos, infección)' },
      { name: 'iamReciente', id: 'ar-mp-ia', type: 'checkbox', label: 'Bloqueo AV aparecido en un infarto de hace menos de 5 días' },
      { name: 'fa', id: 'ar-mp-fa', type: 'checkbox', label: 'FA permanente' },
      { type: 'note', text: 'SEGÚN EL TRASTORNO' },
      { name: 'pausa6', id: 'ar-mp-p6', type: 'checkbox', label: 'Disfunción sinusal: síncope con pausas asintomáticas de más de 6 s' },
      { name: 'suprahisiano', id: 'ar-mp-sh', type: 'checkbox', label: '2:1 de QRS estrecho con Wenckebach concomitante o que desaparece con el ejercicio' },
      { name: 'infrahis', id: 'ar-mp-ih', type: 'checkbox', label: 'Tipo 1: bloqueo intra o infrahisiano en el estudio' },
      { name: 'pr03', id: 'ar-mp-pr', type: 'checkbox', label: 'Primer grado: PR de más de 0,3 s' },
      { name: 'fevi35', id: 'ar-mp-fe', type: 'checkbox', label: 'Bloqueo de rama: FEVI de 35% o menos' },
      { name: 'eef', id: 'ar-mp-ee', type: 'select', label: 'Bifascicular con síncope: estudio electrofisiológico', options: [
        { value: 'nohecho', label: 'No hecho' },
        { value: 'positivo', label: 'Positivo (HV de 70 ms o más, bloqueo intra o infrahisiano)' },
        { value: 'negativo', label: 'Sin diagnóstico' }] },
      { name: 'fragil', id: 'ar-mp-fr', type: 'checkbox', label: 'Bifascicular: anciano frágil con síncope de alto riesgo o recurrente' },
      { name: 'edad40', id: 'ar-mp-40', type: 'checkbox', label: 'Síncope reflejo: más de 40 años, grave, impredecible y recurrente' },
      { name: 'documentado', id: 'ar-mp-do', type: 'checkbox', label: 'Síncope reflejo: pausa documentada, seno carotídeo cardioinhibidor o asistolia en la mesa basculante' }
    ],
    compute(v) {
      const r = indicacionMarcapasos(v);
      if (!r) return null;
      const indicado = /^(I |IIa|IIb)/.test(r.clase);
      let modo = null;
      if (indicado) {
        if (v.trastorno === 'reflejo') modo = 'Bicameral (DDD).';
        else if (v.fa) modo = 'FA permanente: estimulación ventricular con respuesta en frecuencia (I C).';
        else if (v.trastorno === 'cronotropica') modo = 'DDD con respuesta en frecuencia (IIa B).';
        else if (['sinusal', 'bradiTaqui'].includes(v.trastorno)) modo = 'DDD, programado para minimizar la estimulación ventricular innecesaria (I A).';
        else if (ES_BAV.includes(v.trastorno)) modo = 'DDD mejor que la estimulación ventricular aislada, para evitar el síndrome de marcapasos (IIa A).';
        else modo = 'En ritmo sinusal, DDD; en la bradicardia intermitente, frecuencia base baja y algoritmos que eviten estimular el VD sin necesidad.';
      }
      return { ...r, modo, color: COLOR_CLASE(r.clase) };
    },
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${/^(I|II|III)/.test(r.clase) ? 'Clase ' + r.clase : r.clase}</strong><br>` + r.texto
        + (r.modo ? '<br><br><strong>Modo:</strong> ' + r.modo : '')
        + '<br><br>' + nota('Antes del implante: profilaxis antibiótica en la hora previa (I A), sin puente de heparina (III A) y sin fiebre en las últimas 24 h (III B). La decisión es compartida con el paciente.');
    },
    fragment: r => r.clase
  },
  {
    key: 'puntuacionQtLargo', title: 'Puntuación modificada del QT largo', accent: '#6b2e45',
    subtitle: '¿Síndrome de QT largo? Tabla 10 de la ESC 2022',
    incompleteMsg: 'Elige el QTc.',
    fields: [
      { name: 'qtc', id: 'ar-qt-qt', type: 'select', label: 'QTc en reposo', row: 'r1', options: [
        { value: '', label: 'Elegir' },
        { value: 'q480', label: '480 ms o más (3,5)' },
        { value: 'q460', label: '460 a 479 ms (2)' },
        { value: 'q450', label: '450 a 459 ms, en varones (1)' },
        { value: 'normal', label: 'Menos de 450 ms (0)' }] },
      { name: 'sexo', id: 'ar-qt-sx', type: 'select', label: 'Sexo', row: 'r1', options: [
        { value: 'varon', label: 'Varón' },
        { value: 'mujer', label: 'Mujer' }] },
      { name: 'recuperacion', id: 'ar-qt-re', type: 'checkbox', label: 'QTc de 480 ms o más en el cuarto minuto de la recuperación de una ergometría (1)' },
      { name: 'torsade', id: 'ar-qt-to', type: 'checkbox', label: 'Torsade de pointes (2)' },
      { name: 'alternancia', id: 'ar-qt-al', type: 'checkbox', label: 'Alternancia de la onda T (1)' },
      { name: 'muesca', id: 'ar-qt-mu', type: 'checkbox', label: 'T con muesca en 3 derivaciones (1)' },
      { name: 'bradicardia', id: 'ar-qt-br', type: 'checkbox', label: 'Frecuencia baja para la edad (0,5)' },
      { type: 'note', text: 'HISTORIA CLÍNICA Y FAMILIAR' },
      { name: 'sincope', id: 'ar-qt-si', type: 'select', label: 'Síncope', options: [
        { value: 'no', label: 'No (0)' },
        { value: 'estres', label: 'Con estrés (2)' },
        { value: 'sinEstres', label: 'Sin estrés (1)' }] },
      { name: 'familiar', id: 'ar-qt-fa', type: 'checkbox', label: 'Familiar con QT largo definido (1)' },
      { name: 'muerteSubita', id: 'ar-qt-ms', type: 'checkbox', label: 'Muerte súbita inexplicada antes de los 30 años en un familiar de primer grado (0,5)' },
      { name: 'mutacion', id: 'ar-qt-mt', type: 'checkbox', label: 'Mutación patogénica (3,5)' }
    ],
    compute(v) {
      if (!v.qtc) return null;
      const puntos = puntuacionQtLargo(v);
      const diagnostico = puntos > 3;
      const pasos = [];
      if (v.qtc === 'q450' && v.sexo !== 'varon') pasos.push('El QTc de 450 a 459 ms solo puntúa en varones.');
      if (diagnostico) pasos.push('Más de 3 puntos: diagnóstico de síndrome de QT largo (I C).');
      else pasos.push('3 puntos o menos: la puntuación no hace el diagnóstico.');
      if (v.qtc === 'q480') pasos.push('Un QTc de 480 ms o más en ECG de 12 derivaciones repetidos basta por sí solo para el diagnóstico (I C).');
      if (v.mutacion) pasos.push('Una mutación patogénica lo diagnostica sea cual sea el QT (I C).');
      if (v.qtc === 'q460' && v.sincope !== 'no' && !diagnostico) pasos.push('Con síncope arrítmico, un QTc de 460 a 479 ms en ECG repetidos debe considerarse diagnóstico (IIa C).');
      if (diagnostico || v.qtc === 'q480' || v.mutacion) {
        pasos.push('Betabloqueante, mejor no selectivo (nadolol o propranolol) (I B); evitar los fármacos que alargan el QT y corregir los electrólitos (I C); estudio genético y consejo genético (I C).');
      }
      const color = (diagnostico || v.qtc === 'q480' || v.mutacion) ? C_ROJO : puntos >= 2 ? C_AMBAR : C_VERDE;
      return { puntos, diagnostico, pasos, color };
    },
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${coma(r.puntos)} ${r.puntos === 1 ? 'punto' : 'puntos'}</strong><br>` + lista(r.pasos)
        + '<br><br>' + nota('La tabla no dice con qué fórmula se corrige el QT; ninguna de las fuentes del tema la da, y por eso aquí se elige el intervalo del QTc ya medido.');
    },
    fragment: r => `${coma(r.puntos)} ${r.puntos === 1 ? 'punto' : 'puntos'}${r.diagnostico ? ', QT largo' : ''}`
  },
  {
    key: 'extrasistolesVentriculares', title: 'Extrasístoles ventriculares: carga y conducta', accent: '#8c2e2e',
    subtitle: '¿Vigilar, ablacionar o dar fármacos? Tablas 26 y 27 de la ESC 2022',
    incompleteMsg: 'Escribe la carga y elige el origen y la función ventricular.',
    fields: [
      { name: 'carga', id: 'ar-ev-ca', type: 'number', label: 'Carga de extrasístoles en el Holter (%)' },
      { name: 'origen', id: 'ar-ev-or', type: 'select', label: 'Origen', row: 'r1', options: [
        { value: '', label: 'Elegir' },
        { value: 'tsvd', label: 'Tracto de salida del VD' },
        { value: 'fascicular', label: 'Fascículos izquierdos' },
        { value: 'otro', label: 'Otro origen' }] },
      { name: 'fevi', id: 'ar-ev-fe', type: 'select', label: 'Corazón', row: 'r1', options: [
        { value: '', label: 'Elegir' },
        { value: 'normal', label: 'Función normal, sin cardiopatía' },
        { value: 'reducida', label: 'FEVI reducida sin explicación' },
        { value: 'estructural', label: 'Cardiopatía estructural conocida' }] },
      { name: 'sintomas', id: 'ar-ev-si', type: 'checkbox', label: 'Sintomáticas' },
      { name: 'monomorfas', id: 'ar-ev-mo', type: 'checkbox', label: 'Frecuentes y predominantemente monomorfas' },
      { name: 'atipica', id: 'ar-ev-at', type: 'checkbox', label: 'Presentación no típica de un origen idiopático' }
    ],
    compute: v => conductaExtrasistoles(v),
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${coma(r.carga)}%: ${r.titulo}</strong><br>` + lista(r.pasos)
        + '<br><br>' + nota('La carga es el principal predictor de miocardiopatía: el umbral mínimo está alrededor del 10% y el riesgo sube por encima del 20%. En el niño, las reglas de la ablación son otras.');
    },
    fragment: r => `${coma(r.carga)}%: ${r.titulo}`
  }
];

export default { calculators };
