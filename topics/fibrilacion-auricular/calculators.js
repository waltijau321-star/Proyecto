// topics/fibrilacion-auricular/calculators.js - Las cinco herramientas del tema de fibrilacion
// auricular.
//   - cha2ds2va: CHA2DS2-VA de la ESC 2024 (Van Gelder, Eur Heart J 2024;45:3314), Tabla 10 y Tabla
//     de recomendaciones 6, con la equivalencia de los umbrales por sexo de la ACC/AHA 2023 (Joglar,
//     Circulation 2024;149:e1), 6.3.1. No sustituye a la CHA2DS2-VASc general de engine/general-calc.js:
//     la complementa con la escala que la ESC usa desde 2024.
//   - dosisAcod: Tabla 11 de la ESC 2024, transcrita desde la imagen de la pagina. La guia imprime
//     "creatinina >=133 mmol/L": es umol/L, 1,5 mg/dL. El aclaramiento se estima con Cockcroft-Gault
//     (Cockcroft DW, Gault MH. Nephron 1976;16:31), la formula de las fichas tecnicas de las que la ESC
//     toma la tabla, igual que la calculadora de VPO. Por debajo de 15 mL/min la tabla no llega: se
//     dice y se cita a la ACC/AHA 2023 (10.15, 2b).
//   - cardioversionFa: Figura 12 y Tablas de recomendaciones 15 y 17 de la ESC 2024 (24 h), con el
//     corte de 48 h de la ACC/AHA 2023 (8.2.1) cuando difieren. Farmacos de la Tabla 13, leida como
//     imagen. FA preexcitada: ESC 9.11 y ACC/AHA 10.6.
//   - frecuenciaFa: Tabla 12 de la ESC 2024 (leida como imagen) y Tabla de recomendaciones 14;
//     embarazo, Tabla 28.
//   - terapiaCombinadaFa: Figura 14 (leida como imagen) y Tabla de recomendaciones 24 de la ESC 2024.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;

// Aclaramiento de creatinina (mL/min) por Cockcroft-Gault, redondeado: los cortes de la Tabla 11 se
// aplican sobre el numero que ve el usuario, para que nunca lea "50" y reciba la dosis de "51".
export function cockcroftGault(edad, peso, creatinina, sexo) {
  const bruto = ((140 - edad) * peso) / (72 * creatinina);
  return Math.round(sexo === 'f' ? bruto * 0.85 : bruto);
}

// Dosis segun la Tabla 11. Devuelve { dosis, motivo, contraindicado, fuera }.
export function dosisSegunTabla11(farmaco, d) {
  const { edad, peso, creatinina, crcl, verapamilo, riesgoSangrado, interaccion } = d;
  if (farmaco === 'dabigatran') {
    if (crcl < 30) return { contraindicado: true, motivo: 'el dabigatrán, que depende más de la eliminación renal que los demás, está contraindicado por debajo de 30' };
    const recomendada = [edad >= 80 && 'edad de 80 o más', verapamilo && 'toma verapamilo'].filter(Boolean);
    if (recomendada.length) return { dosis: '110 mg cada 12 h', motivo: 'reducción recomendada: ' + recomendada.join(' y ') };
    const individual = [edad >= 75 && 'edad de 75 a 80', crcl <= 50 && 'aclaramiento de 30 a 50', riesgoSangrado && 'gastritis, esofagitis, reflujo u otro riesgo hemorrágico'].filter(Boolean);
    if (individual.length) return { dosis: '150 mg o 110 mg cada 12 h', motivo: 'la reducción se valora individualmente: ' + individual.join(', ') };
    return { dosis: '150 mg cada 12 h', motivo: 'no cumple ningún criterio de reducción' };
  }
  if (crcl < 15) return { fuera: true };
  if (farmaco === 'apixaban') {
    const criterios = [edad >= 80 && 'edad de 80 o más', peso <= 60 && 'peso de 60 kg o menos', creatinina >= 1.5 && 'creatinina de 1,5 mg/dL o más'].filter(Boolean);
    if (criterios.length >= 2) return { dosis: '2,5 mg cada 12 h', motivo: `cumple ${criterios.length} de los 3 criterios: ${criterios.join(', ')}` };
    if (crcl < 30) return { dosis: '2,5 mg cada 12 h', motivo: 'aclaramiento de 15 a 29: en Europa está aprobada la dosis reducida, aunque los ensayos incluyeron pocos pacientes así' };
    return { dosis: '5 mg cada 12 h', motivo: criterios.length ? `solo cumple 1 de los 3 criterios (${criterios[0]}), y hacen falta 2` : 'no cumple ningún criterio de reducción' };
  }
  if (farmaco === 'edoxaban') {
    const criterios = [crcl <= 50 && 'aclaramiento de 15 a 50', peso <= 60 && 'peso de 60 kg o menos', interaccion && 'ciclosporina, dronedarona, eritromicina o ketoconazol'].filter(Boolean);
    if (criterios.length) return { dosis: '30 mg al día', motivo: 'basta un criterio: ' + criterios.join(', ') };
    return { dosis: '60 mg al día', motivo: 'no cumple ningún criterio de reducción' };
  }
  // rivaroxaban
  if (crcl <= 49) return { dosis: '15 mg al día', motivo: 'aclaramiento de 15 a 49' };
  return { dosis: '20 mg al día', motivo: 'aclaramiento de 50 o más' };
}

const NOMBRE = { apixaban: 'Apixabán', dabigatran: 'Dabigatrán', edoxaban: 'Edoxabán', rivaroxaban: 'Rivaroxabán' };

export const calculators = [
  {
    key: 'cha2ds2va', title: 'CHA₂DS₂-VA y decisión de anticoagular', accent: '#8c3a34',
    subtitle: 'Escala de la ESC 2024, con la equivalencia de la ACC/AHA 2023',
    incompleteMsg: 'Escribe la edad.',
    fields: [
      { name: 'edad', id: 'fa-ch-ed', type: 'number', step: '1', label: 'Edad (años)', placeholder: 'ej. 72', row: 'r1' },
      { name: 'sexo', id: 'fa-ch-sx', type: 'select', label: 'Sexo, solo para comparar con la ACC/AHA', required: false, row: 'r1', options: [
        { value: '', label: 'Sin indicar' }, { value: 'f', label: 'Mujer' }, { value: 'm', label: 'Varón' }] },
      { type: 'note', text: 'FACTORES DE LA ESCALA' },
      { name: 'icc', id: 'fa-ch-ic', type: 'checkbox', label: 'Insuficiencia cardiaca con cualquier FEVI, o FEVI de 40% o menos asintomática' },
      { name: 'hta', id: 'fa-ch-ht', type: 'checkbox', label: 'Hipertensión: más de 140/90 en dos ocasiones, o en tratamiento' },
      { name: 'dm', id: 'fa-ch-dm', type: 'checkbox', label: 'Diabetes tipo 1 o 2' },
      { name: 'ictus', id: 'fa-ch-is', type: 'checkbox', label: 'Ictus, AIT o tromboembolia arterial previos (2 puntos)' },
      { name: 'vascular', id: 'fa-ch-va', type: 'checkbox', label: 'Enfermedad vascular: coronaria (infarto, angina, revascularización o enfermedad significativa en imagen) o periférica (claudicación, revascularización o placa aórtica compleja)' },
      { type: 'note', text: 'SITUACIONES QUE DECIDEN POR SÍ SOLAS' },
      { name: 'mch', id: 'fa-ch-mc', type: 'checkbox', label: 'Miocardiopatía hipertrófica o amiloidosis cardiaca' },
      { name: 'valvula', id: 'fa-ch-vl', type: 'checkbox', label: 'Válvula mecánica o estenosis mitral moderada o grave' }
    ],
    compute(v) {
      if (v.edad === null || v.edad === undefined) return null;
      if (v.edad < 18 || v.edad > 120) return { error: 'Revisa la edad (18 a 120 años).' };
      const puntosEdad = v.edad >= 75 ? 2 : v.edad >= 65 ? 1 : 0;
      const s = puntosEdad + (v.icc ? 1 : 0) + (v.hta ? 1 : 0) + (v.dm ? 1 : 0) + (v.ictus ? 2 : 0) + (v.vascular ? 1 : 0);
      let nivel, color, decision;
      if (v.mch) {
        nivel = 'siempre'; color = C_ROJO;
        decision = 'Anticoagulación recomendada sea cual sea la puntuación, por la miocardiopatía hipertrófica o la amiloidosis (I B).';
      } else if (s >= 2) {
        nivel = 'recomendada'; color = C_ROJO;
        decision = 'Anticoagulación oral recomendada (I C).';
      } else if (s === 1) {
        nivel = 'considerar'; color = C_AMBAR;
        decision = 'Debe considerarse la anticoagulación oral (IIa C), con una decisión compartida.';
      } else {
        nivel = 'no'; color = C_VERDE;
        decision = 'La escala no indica anticoagular. Reevaluar el riesgo periódicamente (I B) y buscar lo que la escala no recoge: cáncer, enfermedad renal crónica, etnia, troponina o BNP, dilatación auricular, hiperlipidemia, tabaquismo y obesidad.';
      }
      let farmaco = null;
      if (v.valvula) farmaco = 'Con válvula mecánica o estenosis mitral moderada o grave, el anticoagulante es la antivitamina K: los directos no se usan.';
      else if (nivel !== 'no') farmaco = 'Anticoagulante directo antes que antivitamina K (I A), a dosis completa salvo que cumpla los criterios de reducción del fármaco.';
      let acc = null;
      if (v.sexo === 'f' || v.sexo === 'm') {
        const vasc = s + (v.sexo === 'f' ? 1 : 0);
        const alto = v.sexo === 'f' ? 3 : 2;
        const tramo = vasc >= alto ? 'recomienda anticoagular (1 A)' : vasc === alto - 1 ? 'lo considera razonable (2a A)' : 'no lo indica por la escala';
        acc = `ACC/AHA 2023: CHA₂DS₂-VASc de ${vasc} en ${v.sexo === 'f' ? 'una mujer' : 'un varón'}, que ${tramo}. Los umbrales por sexo (2 y 3 para recomendar, 1 y 2 para considerar) dejan al paciente en el mismo escalón que el CHA₂DS₂-VA.`;
      }
      return { s, puntosEdad, nivel, color, decision, farmaco, acc };
    },
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      let s = `<strong style="color:${r.color};font-size:14.5px;">CHA₂DS₂-VA ${r.s} punto${r.s === 1 ? '' : 's'}.</strong> ${r.decision}`;
      if (r.farmaco) s += '<br><br>' + r.farmaco;
      if (r.acc) s += `<br><br><span style="color:${C_AZUL};">${r.acc}</span>`;
      s += '<br><br>' + nota('El tipo de FA, paroxística, persistente o permanente, no cuenta (III B). Los antiagregantes no sustituyen al anticoagulante (III A). Las escalas de sangrado no se usan para negarlo (III B): se tratan los factores de sangrado modificables.');
      return s;
    },
    fragment: r => r.error ? 'Edad no válida' : `CHA₂DS₂-VA ${r.s}`
  },

  {
    key: 'dosisAcod', title: 'Dosis del anticoagulante directo', accent: '#6a3f7a',
    subtitle: 'Tabla 11 de la ESC 2024, con el aclaramiento por Cockcroft-Gault',
    incompleteMsg: 'Escribe la edad, el peso y la creatinina.',
    fields: [
      { name: 'farmaco', id: 'fa-do-fa', type: 'select', label: 'Anticoagulante', options: [
        { value: 'apixaban', label: 'Apixabán' }, { value: 'dabigatran', label: 'Dabigatrán' },
        { value: 'edoxaban', label: 'Edoxabán' }, { value: 'rivaroxaban', label: 'Rivaroxabán' }] },
      { name: 'edad', id: 'fa-do-ed', type: 'number', step: '1', label: 'Edad (años)', placeholder: 'ej. 81', row: 'r1' },
      { name: 'peso', id: 'fa-do-pe', type: 'number', step: '0.1', label: 'Peso (kg)', placeholder: 'ej. 58', row: 'r1' },
      { name: 'creatinina', id: 'fa-do-cr', type: 'number', step: '0.01', label: 'Creatinina sérica (mg/dL)', placeholder: 'ej. 1.2', row: 'r2' },
      { name: 'sexo', id: 'fa-do-sx', type: 'select', label: 'Sexo', row: 'r2', options: [
        { value: 'f', label: 'Mujer' }, { value: 'm', label: 'Varón' }] },
      { type: 'note', text: 'SOLO CUENTAN PARA UN FÁRMACO' },
      { name: 'verapamilo', id: 'fa-do-ve', type: 'checkbox', label: 'Dabigatrán: toma verapamilo' },
      { name: 'riesgoSangrado', id: 'fa-do-rs', type: 'checkbox', label: 'Dabigatrán: gastritis, esofagitis, reflujo u otro riesgo hemorrágico aumentado' },
      { name: 'interaccion', id: 'fa-do-in', type: 'checkbox', label: 'Edoxabán: toma ciclosporina, dronedarona, eritromicina o ketoconazol' }
    ],
    compute(v) {
      if ([v.edad, v.peso, v.creatinina].some(x => x === null || x === undefined)) return null;
      if (v.edad < 18 || v.edad > 120 || v.peso < 30 || v.peso > 250 || v.creatinina < 0.2 || v.creatinina > 15) {
        return { error: 'Revisa la edad (18 a 120), el peso (30 a 250 kg) y la creatinina (0,2 a 15 mg/dL).' };
      }
      const crcl = cockcroftGault(v.edad, v.peso, v.creatinina, v.sexo);
      const r = dosisSegunTabla11(v.farmaco, { ...v, crcl });
      return { ...r, crcl, farmaco: v.farmaco };
    },
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      const nombre = NOMBRE[r.farmaco];
      let s = `Aclaramiento de creatinina estimado: <strong>${r.crcl} mL/min</strong> (Cockcroft-Gault).<br><br>`;
      if (r.contraindicado) {
        s += `<strong style="color:${C_ROJO};font-size:14.5px;">${nombre}: no.</strong> Con ese aclaramiento, ${r.motivo}. Hay que elegir otro anticoagulante.`;
      } else if (r.fuera) {
        s += `<strong style="color:${C_ROJO};font-size:14.5px;">${nombre}: fuera de la Tabla 11</strong>, que llega hasta un aclaramiento de 15. En la enfermedad renal terminal o la diálisis, la ACC/AHA 2023 considera que podría ser razonable (2b) la warfarina con INR de 2 a 3 o una dosis con evidencia de apixabán.`;
      } else {
        s += `<strong style="color:${C_VERDE};font-size:14.5px;">${nombre} ${r.dosis}.</strong> Motivo: ${r.motivo}.`;
      }
      s += '<br><br>' + nota('Una dosis reducida sin cumplir los criterios no se recomienda (III B): aumenta el ictus sin reducir el sangrado. Revisa las interacciones y repite la función renal en el seguimiento: si mejora, se vuelve a la dosis completa.');
      return s;
    },
    fragment: r => r.error ? 'Datos no válidos' : r.contraindicado ? `${NOMBRE[r.farmaco]} contraindicado` : r.fuera ? 'Fuera de la Tabla 11' : `${NOMBRE[r.farmaco]} ${r.dosis}`
  },

  {
    key: 'cardioversionFa', title: 'Cardioversión: ¿ya? ¿con qué?', accent: '#9c3a52',
    subtitle: 'Anticoagulación y fármaco según la ESC 2024, con el corte de la ACC/AHA 2023',
    fields: [
      { name: 'inestable', id: 'fa-cv-in', type: 'checkbox', label: 'Inestabilidad hemodinámica aguda o que empeora, atribuida a la FA' },
      { name: 'duracion', id: 'fa-cv-du', type: 'select', label: 'Duración del episodio', options: [
        { value: 'menos24', label: 'Menos de 24 horas, con inicio seguro' },
        { value: '24a48', label: 'De 24 a 48 horas, con inicio seguro' },
        { value: 'mas48', label: '48 horas o más, o inicio desconocido' }] },
      { name: 'anticoagulado', id: 'fa-cv-ac', type: 'checkbox', label: 'Lleva al menos 3 semanas de anticoagulación terapéutica (adherencia al anticoagulante directo, o INR de 2 o más)' },
      { name: 'riesgo', id: 'fa-cv-ri', type: 'checkbox', label: 'Tiene algún factor de riesgo tromboembólico (CHA₂DS₂-VA de 1 o más)' },
      { type: 'note', text: 'PARA ELEGIR EL FÁRMACO' },
      { name: 'cardiopatia', id: 'fa-cv-ca', type: 'select', label: 'Cardiopatía', options: [
        { value: 'no', label: 'Sin cardiopatía estructural relevante' },
        { value: 'hvi', label: 'Hipertrofia ventricular izquierda grave o enfermedad coronaria' },
        { value: 'icfer', label: 'Insuficiencia cardiaca con FEVI reducida' }] },
      { name: 'exclVk', id: 'fa-cv-ev', type: 'checkbox', label: 'Síndrome coronario en el último mes, estenosis aórtica grave, sistólica de menos de 100, NYHA III o IV, o QT largo' },
      { name: 'conduccion', id: 'fa-cv-co', type: 'checkbox', label: 'Disfunción sinusal, trastorno de la conducción auriculoventricular o QTc de más de 500 ms' },
      { name: 'preexcitada', id: 'fa-cv-pr', type: 'checkbox', label: 'FA preexcitada (vía accesoria)' }
    ],
    compute(v) {
      const ahora = [];
      let color = C_VERDE;
      if (v.inestable) {
        color = C_ROJO;
        ahora.push('Cardioversión eléctrica urgente (I C).');
        ahora.push('Comprobar la anticoagulación lo antes posible y empezarla (IIa B).');
      } else if (v.anticoagulado) {
        ahora.push('Con 3 semanas de anticoagulación terapéutica se puede cardiovertir, eléctrica o farmacológicamente (I B).');
      } else if (v.duracion === 'menos24') {
        ahora.push('Inicio seguro de menos de 24 horas: puede cardiovertirse ya, empezando la anticoagulación lo antes posible (IIa B).');
        // La espera de 48 h es para la FA sin compromiso; la preexcitada conduce rapido por la via y
        // no es candidata a esperar.
        if (!v.preexcitada) ahora.push('Alternativa sin inestabilidad: esperar hasta 48 horas la conversión espontánea (IIa B), que en la FA reciente ocurre en la mayoría.');
      } else {
        color = C_AMBAR;
        ahora.push('Más de 24 horas sin 3 semanas de anticoagulación: no cardiovertir ya (III C).');
        ahora.push('Dos caminos: ecocardiograma transesofágico para descartar trombo y cardiovertir (I B), o 3 semanas de anticoagulación terapéutica y cardioversión programada (I B). Mientras, controlar la frecuencia.');
      }
      let acc = null;
      if (!v.inestable && !v.anticoagulado && v.duracion === '24a48') {
        acc = 'La ACC/AHA 2023 pone el corte en 48 horas (1 B-R): por debajo no exige las 3 semanas, aunque con CHA₂DS₂-VASc de 2 o más admite valorar la imagen antes (2b).';
      }
      const despues = ['Anticoagulación al menos 4 semanas tras la cardioversión en todos (I B), y a largo plazo si hay factores de riesgo, se mantenga o no el ritmo sinusal (I B).'];
      if (v.duracion === 'menos24' && !v.riesgo) despues.push('Con inicio seguro de menos de 24 horas y sin factores de riesgo, la anticoagulación posterior es opcional (Figura 12).');
      let farmaco;
      if (v.preexcitada) {
        farmaco = 'FA preexcitada: nada que frene el nodo, tampoco amiodarona. Si no se hace eléctrica: ibutilida o flecainida (ESC), o ibutilida o procainamida intravenosas (ACC/AHA 1 C-LD).';
      } else if (v.conduccion) {
        farmaco = 'La cardioversión farmacológica no se recomienda (III C) salvo que se haya valorado el riesgo de proarritmia y bradicardia: mejor la eléctrica.';
      } else if (v.cardiopatia === 'icfer') {
        farmaco = 'Amiodarona intravenosa, 300 mg en 30 a 60 minutos (I A), aceptando que tarda más. Ni flecainida, ni propafenona, ni vernakalant.';
      } else if (v.cardiopatia === 'hvi') {
        farmaco = 'Amiodarona intravenosa, 300 mg en 30 a 60 minutos (I A).' + (v.exclVk ? '' : ' También vale el vernakalant, 3 mg/kg en 10 minutos con un máximo de 339 mg (I A), que solo se excluye con síndrome coronario reciente, FEVI reducida o estenosis aórtica grave.') + ' La flecainida y la propafenona no se usan con hipertrofia grave ni enfermedad coronaria.';
      } else {
        farmaco = 'Flecainida intravenosa, 1 a 2 mg/kg en 10 minutos, o propafenona, 1,5 a 2 mg/kg en 10 minutos (I A)' + (v.exclVk ? '' : '; o vernakalant, 3 mg/kg en 10 minutos con un máximo de 339 mg (I A)') + '. La flecainida no se usa con aclaramiento por debajo de 35, y con los IC conviene un frenador del nodo para evitar el flutter 1:1.';
      }
      return { ahora, color, acc, despues, farmaco, inestable: !!v.inestable };
    },
    format(r) {
      let s = `<strong style="color:${r.color};font-size:14.5px;">${r.inestable ? 'Cardioversión eléctrica urgente' : 'Antes de cardiovertir'}</strong><br>` + lista(r.ahora);
      if (r.acc) s += `<br><br><span style="color:${C_AZUL};">${r.acc}</span>`;
      if (!r.inestable) s += `<br><br><strong>${r.color === C_AMBAR ? 'Cuando se pueda cardiovertir, si es farmacológica' : 'Si se hace farmacológica'}</strong><br>` + r.farmaco;
      s += '<br><br><strong>Después</strong><br>' + lista(r.despues);
      return s;
    },
    fragment: r => r.inestable ? 'Cardioversión eléctrica urgente' : (r.color === C_AMBAR ? 'ETE o 3 semanas de anticoagulación' : 'Puede cardiovertirse')
  },

  {
    key: 'frecuenciaFa', title: 'Control de la frecuencia: ¿qué fármaco?', accent: '#2e6b6b',
    subtitle: 'Tabla 12 y Tabla de recomendaciones 14 de la ESC 2024',
    fields: [
      { name: 'fase', id: 'fa-fr-fa', type: 'select', label: 'Momento', row: 'r1', options: [
        { value: 'iv', label: 'Fase aguda, intravenoso' }, { value: 'oral', label: 'Mantenimiento oral' }] },
      { name: 'fevi', id: 'fa-fr-fe', type: 'select', label: 'FEVI', row: 'r1', options: [
        { value: 'conservada', label: 'Más de 40%' }, { value: 'reducida', label: '40% o menos' }] },
      { name: 'inestable', id: 'fa-fr-in', type: 'checkbox', label: 'Inestabilidad hemodinámica, insuficiencia cardiaca descompensada o FEVI muy deprimida' },
      { name: 'preexcitada', id: 'fa-fr-pr', type: 'checkbox', label: 'FA preexcitada (vía accesoria)' },
      { name: 'broncoespasmo', id: 'fa-fr-br', type: 'checkbox', label: 'Broncoespasmo grave previo' },
      { name: 'embarazo', id: 'fa-fr-em', type: 'checkbox', label: 'Embarazo' }
    ],
    compute(v) {
      if (v.preexcitada) {
        return { color: C_ROJO, titulo: 'Ningún frenador del nodo', sinNota: true, items: [
          'Todos los fármacos de control de la frecuencia están contraindicados en la preexcitación, también la amiodarona intravenosa.',
          'Inestable: cardioversión eléctrica. Estable: cardioversión farmacológica con ibutilida, flecainida o procainamida, y ablación de la vía.'
        ] };
      }
      const iv = v.fase === 'iv';
      const items = [];
      if (v.embarazo) {
        items.push('Betabloqueador beta-1 selectivo (I C), nunca atenolol' + (iv ? ', por vía intravenosa como primera elección' : '') + '.');
        items.push('Si falla o no se tolera, digoxina (IIa C). Verapamilo, no en el primer trimestre.');
        return { color: C_AMBAR, titulo: 'FA en el embarazo', sinNota: true, items };
      }
      if (iv && v.inestable) {
        items.push('Si la FA causa la inestabilidad, lo primero es la cardioversión eléctrica urgente (I C).');
        items.push('Para frenar: amiodarona, digoxina, esmolol o landiolol intravenosos (IIb B). El landiolol controla la FA rápida con FEVI baja e insuficiencia descompensada con poco efecto sobre la contractilidad y la presión.');
        items.push('Dosis: amiodarona 300 mg en 30 a 60 minutos y 900 a 1200 mg en 24 h; digoxina 0,5 mg (0,75 a 1,5 mg en 24 h repartidos); esmolol 500 µg/kg en 1 minuto y 50 a 300 µg/kg/min; landiolol 100 µg/kg en 1 minuto y 10 a 40 µg/kg/min.');
        return { color: C_ROJO, titulo: 'FA rápida con inestabilidad', items };
      }
      const bb = !v.broncoespasmo;
      const nodhp = v.fevi === 'conservada';
      const opciones = [bb && 'betabloqueador', nodhp && 'diltiazem', nodhp && 'verapamilo', 'digoxina'].filter(Boolean);
      items.push(`Primera elección con FEVI ${nodhp ? 'de más de 40%' : 'de 40% o menos'}: ${opciones.join(', ').replace(/, ([^,]*)$/, ' o $1')} (I B).`);
      if (!nodhp) items.push('Diltiazem y verapamilo contraindicados con FEVI de 40% o menos (ACC/AHA 3: daño).');
      if (v.broncoespasmo) items.push('Betabloqueador contraindicado con broncoespasmo grave previo; con asma, al menos se evitan los no selectivos.');
      if (iv) {
        if (bb || nodhp) items.push('En lo agudo se prefieren ' + [bb && 'el betabloqueador', nodhp && 'el diltiazem o el verapamilo'].filter(Boolean).join(' y ') + ' a la digoxina, porque actúan antes.');
        const dosis = [
          bb && 'metoprolol 2,5 a 5 mg en 2 minutos, hasta 15 mg; esmolol 500 µg/kg en 1 minuto y 50 a 300 µg/kg/min',
          nodhp && 'diltiazem 0,25 mg/kg en 5 minutos y 5 a 15 mg/h; verapamilo 2,5 a 10 mg en 5 minutos',
          'digoxina 0,5 mg (0,75 a 1,5 mg en 24 h repartidos)'
        ].filter(Boolean);
        items.push('Dosis intravenosas: ' + dosis.join('; ') + '.');
        items.push('Añadir magnesio intravenoso es razonable (ACC/AHA 2a A).');
      } else {
        const dosis = [
          bb && 'bisoprolol 1,25 a 20 mg al día; metoprolol de liberación prolongada 50 a 200 mg al día',
          nodhp && 'diltiazem de 60 mg cada 8 h a 360 mg al día; verapamilo de 40 mg cada 12 h a 480 mg al día',
          'digoxina 0,0625 a 0,25 mg al día, ajustada a la función renal'
        ].filter(Boolean);
        items.push('Dosis orales: ' + dosis.join('; ') + '.');
      }
      items.push('Objetivo inicial: menos de 110 en reposo (IIa B); más estricto si siguen los síntomas o se sospecha una miocardiopatía por taquicardia. Si uno no basta, combinar evitando la bradicardia (IIa C); betabloqueador con diltiazem o verapamilo solo en atención especializada y con Holter.');
      return { color: C_VERDE, titulo: iv ? 'Control agudo de la frecuencia' : 'Control de la frecuencia a largo plazo', items };
    },
    format(r) {
      return `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.items)
        + (r.sinNota ? '' : '<br><br>' + nota('La dronedarona no se usa para la frecuencia, y la amiodarona queda como último recurso a largo plazo.'));
    },
    fragment: r => r.titulo
  },

  {
    key: 'terapiaCombinadaFa', title: 'FA con síndrome coronario o angioplastia: duración de cada fármaco', accent: '#7d3c2a',
    subtitle: 'Figura 14 y Tabla de recomendaciones 24 de la ESC 2024',
    fields: [
      { name: 'escenario', id: 'fa-tc-es', type: 'select', label: 'Escenario', options: [
        { value: 'sca-icp', label: 'Síndrome coronario agudo con angioplastia' },
        { value: 'sca-medico', label: 'Síndrome coronario agudo sin revascularizar' },
        { value: 'scc-icp', label: 'Angioplastia en el síndrome coronario crónico' },
        { value: 'scc-estable', label: 'Síndrome coronario crónico estable, más de 12 meses' }] },
      { name: 'anticoagulante', id: 'fa-tc-ac', type: 'select', label: 'Anticoagulante', options: [
        { value: 'apixaban', label: 'Apixabán' }, { value: 'dabigatran', label: 'Dabigatrán' },
        { value: 'edoxaban', label: 'Edoxabán' }, { value: 'rivaroxaban', label: 'Rivaroxabán' },
        { value: 'avk', label: 'Antivitamina K' }] },
      { name: 'isquemico', id: 'fa-tc-is', type: 'checkbox', label: 'Riesgo isquémico alto: infarto con elevación del ST, trombosis de stent previa, procedimiento complejo o inestabilidad prolongada' },
      { name: 'diabetes', id: 'fa-tc-db', type: 'checkbox', label: 'Diabetes con stent coronario, con riesgo trombótico mayor que el hemorrágico' },
      { name: 'sangrado', id: 'fa-tc-sg', type: 'checkbox', label: 'Preocupa más el sangrado que la trombosis del stent o el ictus' }
    ],
    compute(v) {
      const fases = [];
      const conIcp = v.escenario === 'sca-icp' || v.escenario === 'scc-icp';
      if (conIcp) {
        let triple;
        // Si preocupa mas el sangrado, la triple terapia no se alarga aunque se hayan marcado el riesgo
        // isquemico o la diabetes: las dos prolongaciones exigen que el riesgo trombotico supere al
        // hemorragico, que es justo lo contrario.
        if (v.sangrado) triple = 'Triple terapia (anticoagulante, clopidogrel y aspirina) 1 semana o menos, y retirar la aspirina (I A): si preocupa más el sangrado, no se alarga aunque el riesgo isquémico sea alto.';
        else if (v.diabetes) triple ='Triple terapia (anticoagulante, clopidogrel y aspirina) hasta 3 meses, que puede ser beneficioso con diabetes y stent si el riesgo trombótico supera al hemorrágico.';
        else if (v.isquemico) triple = `Triple terapia (anticoagulante, clopidogrel y aspirina) más de 1 semana, hasta 1 mes como máximo, por el riesgo isquémico alto (${v.escenario === 'sca-icp' ? 'IIa C' : 'IIa B'}).`;
        else triple = 'Triple terapia (anticoagulante, clopidogrel y aspirina) 1 semana o menos, y retirar la aspirina (I A).';
        fases.push(triple);
        fases.push(v.escenario === 'sca-icp'
          ? 'Después, anticoagulante con clopidogrel hasta los 12 meses (I A).'
          : 'Después, anticoagulante con clopidogrel hasta los 6 meses (I A).');
        fases.push(`A partir de los ${v.escenario === 'sca-icp' ? '12' : '6'} meses, anticoagulante solo.`);
      } else if (v.escenario === 'sca-medico') {
        fases.push('Anticoagulante con un solo antiagregante, habitualmente clopidogrel, de 6 a 12 meses; sin triple terapia.');
        fases.push('Después, anticoagulante solo.');
      } else {
        fases.push('Anticoagulante solo: los antiagregantes más allá de 12 meses no se recomiendan en el paciente estable (III B).');
      }
      const extra = [];
      if (v.escenario === 'scc-estable') {
        extra.push(v.anticoagulante === 'avk'
          ? 'Antivitamina K con INR de 2,0 a 3,0 (I B) y tiempo en rango de más del 70%; si no se mantiene, cambiar a un anticoagulante directo (I B).'
          : 'Anticoagulante directo a su dosis correcta: reducirla sin cumplir los criterios no se recomienda (III B).');
      } else if (v.anticoagulante === 'avk') {
        extra.push('Con antivitamina K, INR de 2,0 a 2,5 y tiempo en rango de más del 70% (IIa C); al combinar, el anticoagulante directo se prefiere (I A) si puede usarse.');
      } else if (v.sangrado && v.anticoagulante === 'rivaroxaban') {
        extra.push('Rivaroxabán 15 mg al día en lugar de 20 mientras dure la combinación (IIa B).');
      } else if (v.sangrado && v.anticoagulante === 'dabigatran') {
        extra.push('Dabigatrán 110 mg cada 12 h en lugar de 150 mientras dure la combinación (IIa B).');
      } else {
        extra.push('Anticoagulante directo a su dosis correcta: reducirla sin cumplir los criterios no se recomienda (III B).');
      }
      if (v.escenario !== 'scc-estable') extra.push('Clopidogrel como inhibidor del P2Y12. Protector gástrico razonable si hay riesgo de sangrado digestivo.');
      const resumen = !conIcp
        ? (v.escenario === 'sca-medico' ? 'Anticoagulante y un antiagregante, 6 a 12 meses' : 'Anticoagulante solo')
        : `Triple terapia ${v.sangrado ? '1 semana o menos' : v.diabetes ? 'hasta 3 meses' : v.isquemico ? 'hasta 1 mes' : '1 semana o menos'}, luego doble hasta ${v.escenario === 'sca-icp' ? '12' : '6'} meses`;
      return { fases, extra, resumen };
    },
    format(r) {
      return `<strong style="color:${C_ROJO};font-size:14.5px;">Plan antitrombótico</strong><br>` + lista(r.fases)
        + '<br><br>' + lista(r.extra)
        + '<br><br>' + nota('Deja el plan escrito al alta, con las fechas en que se retira cada antiagregante.');
    },
    fragment: r => r.resumen
  }
];

export default { calculators };
