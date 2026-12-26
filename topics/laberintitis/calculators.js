// topics/laberintitis/calculators.js - Ruta del vértigo con sordera, audiometría, otitis con daño del oído interno y rehabilitación.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   labRuta: [1] [3] [4] [5] [9] [16] [17] [19]. labAudio: [2] [8]. labOtitis: [9] [11] [12]. labRehab: [5] [23].
// Son orientaciones propias, no escalas validadas.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));

const ops = xs => xs.map(([value, label]) => ({ value, label }));
const FRECUENCIAS = [250, 500, 1000, 2000, 4000, 8000];

export const calculators = [
  {
    key: 'labRuta',
    title: 'Vértigo y sordera: ¿a dónde va este paciente?',
    accent: '#8c2e3a',
    subtitle: 'Qué descartar primero y dónde atenderlo',
    fields: [
      { name: 'tiempo', id: 'labRutaTiempo', label: 'Cuánto dura el vértigo', type: 'select', options: ops([['', 'Selecciona'], ['continuo', 'Continuo, horas a días'], ['crisis', 'Crisis repetidas de minutos a horas'], ['segundos', 'Segundos, al mover la cabeza']]) },
      { name: 'audicion', id: 'labRutaAudicion', label: 'Audición', type: 'select', options: ops([['', 'Selecciona'], ['igual', 'Igual que antes'], ['un', 'Peor de un oído'], ['dos', 'Peor de los dos oídos']]) },
      { name: 'oido', id: 'labRutaOido', label: 'Otoscopia y antecedente', type: 'select', options: ops([['', 'Selecciona'], ['normal', 'Normal, sin antecedente'], ['pus', 'Otitis o supuración'], ['vesiculas', 'Vesículas o cara paralizada'], ['golpe', 'Justo después de golpe, presión o esfuerzo']]) },
      { name: 'central', id: 'labRutaCentral', label: 'Dato neurológico, no camina, nistagmo vertical o que cambia', type: 'checkbox' },
      { name: 'nuca', id: 'labRutaNuca', label: 'Fiebre con rigidez de nuca o confusión', type: 'checkbox' },
      { name: 'riesgo', id: 'labRutaRiesgo', label: 'Dos o más factores de riesgo vascular', type: 'checkbox' }
    ],
    compute: v => {
      const t = v.tiempo, a = v.audicion, o = v.oido;
      if (!t || !a || !o) return null;
      const d = [];
      const extra = () => {
        if (o === 'pus') d.push('Además hay otitis: otorrinolaringología hoy.');
        if (o === 'vesiculas') d.push('Además, buscar zóster: no retrasar el antiviral.');
        if (o === 'golpe') d.push('Además hubo trauma o cambio de presión: tomografía de peñasco y de cráneo.');
      };
      if (v.nuca) {
        d.push('Hemocultivos y antibiótico sin demora, con dexametasona, como en el tema de Meningitis.');
        d.push(v.central ? 'Hay dato neurológico: imagen antes de la punción, sin retrasar el antibiótico.' : 'Punción lumbar si no hay contraindicación.');
        d.push('Audiometría antes del alta.');
        extra();
        return { titulo: 'Meningitis hasta demostrar lo contrario', color: C_ROJO, detalle: d };
      }
      if (v.central) {
        d.push('Unidad de ictus ahora. Anotar la hora de inicio.');
        d.push('Resonancia con difusión y vasos. Una imagen normal en las primeras 24 a 48 horas no lo descarta.');
        extra();
        return { titulo: 'Ictus hasta demostrar lo contrario', color: C_ROJO, detalle: d };
      }
      if (o === 'vesiculas') {
        d.push('Antiviral con corticoide hoy, y proteger el ojo si no cierra.');
        d.push('Audiometría. PCR de la vesícula si hay duda.');
        d.push('Cara paralizada sin vesículas: también puede ser zóster. Si mueve bien la frente, pensar en ictus.');
        return { titulo: 'Probable zóster del oído', color: C_ROJO, detalle: d };
      }
      if (o === 'golpe') {
        d.push('Reposo, sin esfuerzos ni sonarse. Tomografía de peñasco.');
        d.push('Otorrinolaringología hoy.');
        if (t === 'segundos') d.push('Si son segundos al mover la cabeza, puede ser vértigo posicional por el golpe.');
        if (v.riesgo) d.push('Con dolor de cuello, estudiar los vasos: un golpe o un giro puede disecar una arteria.');
        return { titulo: 'Fístula perilinfática o contusión del laberinto', color: C_ROJO, detalle: d };
      }
      if (o === 'pus') {
        d.push(a === 'igual' ? 'Confirmar con audiometría que de verdad oye igual.' : 'Audiometría con vía ósea hoy.');
        d.push('Otorrinolaringología el mismo día. La otra calculadora ayuda a graduar la gravedad.');
        if (v.riesgo && a !== 'igual') d.push('Tiene riesgo vascular: la otitis no descarta un ictus.');
        return { titulo: 'La otitis puede haber llegado al oído interno', color: C_ROJO, detalle: d };
      }
      if (t === 'crisis') {
        if (v.riesgo) d.push('Riesgo vascular con crisis recientes o nuevas: pueden ser isquemia pasajera. Valorar hoy.');
        d.push(a === 'igual' ? 'Pensar en migraña vestibular.' : 'Pensar en Ménière si la audición va y viene con cada crisis.');
        d.push('Serología de sífilis si hay sordera. Los criterios están en el tema de Vértigo.');
        return { titulo: v.riesgo ? 'Crisis: descartar isquemia pasajera' : 'No es laberintitis: vértigo por crisis', color: v.riesgo ? C_ROJO : C_AMBAR, detalle: d };
      }
      if (t === 'segundos') {
        d.push('Maniobra de Dix-Hallpike.');
        d.push(a === 'igual' ? 'No es laberintitis ni necesita sedantes.' : 'El vértigo posicional no quita la audición: estudiar la sordera aparte, y hoy si empezó en los últimos días.');
        return { titulo: 'Probable vértigo posicional', color: a === 'igual' ? C_VERDE : C_AMBAR, detalle: d };
      }
      if (a !== 'igual') {
        d.push('Resonancia con difusión y vasos, el mismo día.');
        d.push(v.riesgo ? 'Con su riesgo vascular, unidad de ictus aunque no haya otro déficit.' : 'Aunque no haya riesgo vascular, no se puede llamar laberintitis sin este paso.');
        d.push('Serología de sífilis y audiometría.');
        if (a === 'dos') d.push('Los dos oídos: pensar también en meningitis, sífilis, enfermedad autoinmune y fármacos.');
        d.push('Si todo es negativo: laberintitis idiopática. Corticoide y rehabilitación pronto.');
        return { titulo: 'Vértigo con sordera: descartar ictus hoy', color: C_ROJO, detalle: d };
      }
      if (v.riesgo) d.push('Tiene riesgo vascular: umbral bajo para resonancia y observación.');
      d.push('Hacer HINTS completo. Si todo apunta al oído, es neuritis vestibular.');
      d.push('Sedante 2 o 3 días como máximo y rehabilitación.');
      return { titulo: 'Probable neuritis vestibular, si el HINTS lo confirma', color: C_AMBAR, detalle: d };
    },
    format: r => formatear(r, 'Orientación propia basada en guías; no es una escala validada ni sustituye la exploración.')
  },
  {
    key: 'labAudio',
    title: 'Audiometría: ¿es una sordera súbita?',
    accent: '#5a3a7a',
    subtitle: 'Umbrales por vía ósea, en dB, de los dos oídos',
    incompleteMsg: 'Faltan datos: días, cómo se instaló y 3 frecuencias seguidas en los dos oídos.',
    fields: [
      { name: 'dias', id: 'labAudioDias', label: 'Días desde que empezó', type: 'number', min: 0, max: 365, step: 1 },
      { name: 'rapida', id: 'labAudioRapida', label: 'Cómo se instaló', type: 'select', options: ops([['', 'Selecciona'], ['72', 'En 72 horas o menos'], ['lenta', 'En más de 72 horas']]) },
      ...FRECUENCIAS.flatMap((f, i) => [
        { name: 'm' + f, id: 'labAudioM' + f, label: `${f} Hz, oído malo`, type: 'number', min: -10, max: 120, step: 5, required: false, row: 'f' + i },
        { name: 's' + f, id: 'labAudioS' + f, label: `${f} Hz, oído sano`, type: 'number', min: -10, max: 120, step: 5, required: false, row: 'f' + i }
      ]),
      { type: 'note', text: 'Se necesitan al menos 3 frecuencias seguidas completas. El oído sano hace de comparación si no hay un estudio previo.' }
    ],
    compute: v => {
      const dias = num(v.dias);
      if (dias == null || !v.rapida) return null;
      const dif = FRECUENCIAS.map(f => { const m = num(v['m' + f]), s = num(v['s' + f]); return m == null || s == null ? null : m - s; });
      let llenas = 0, maxLlenas = 0, malas = 0, maxMalas = 0;
      dif.forEach(x => {
        llenas = x == null ? 0 : llenas + 1;
        malas = x != null && x >= 30 ? malas + 1 : 0;
        maxLlenas = Math.max(maxLlenas, llenas);
        maxMalas = Math.max(maxMalas, malas);
      });
      if (maxLlenas < 3) return null;
      const d = [`Frecuencias seguidas con 30 dB o más de diferencia: ${maxMalas}.`];
      const cumple = maxMalas >= 3;
      let titulo, color;
      if (cumple && v.rapida === '72') {
        titulo = 'Cumple el criterio de sordera súbita'; color = C_ROJO;
        d.push('Con vértigo, primero descartar ictus.');
        d.push(dias <= 14 ? 'Está en las 2 primeras semanas: es cuando el corticoide ayuda más.' : 'Ya pasaron 2 semanas: el beneficio del corticoide es menor. Decidir con otorrinolaringología, incluido el corticoide a través del tímpano.');
        d.push('Serología de sífilis y resonancia de oído interno.');
      } else if (cumple) {
        titulo = 'Hay asimetría, pero no fue súbita'; color = C_AMBAR;
        d.push('Resonancia de oído interno: descartar schwannoma.');
        d.push('Pensar en sífilis, enfermedad autoinmune, Ménière y fármacos.');
      } else {
        titulo = 'No cumple el criterio numérico'; color = C_AZUL;
        d.push('No descarta el daño: puede haber una pérdida menor o en los dos oídos.');
        if (v.rapida === '72') d.push('Si hay vértigo o la sordera es nueva, el estudio y la prisa son los mismos.');
        d.push('Repetir la audiometría si los síntomas siguen.');
      }
      if (dif.some(x => x != null && x <= -30)) d.push('El oído marcado como sano oye peor en alguna frecuencia: revisar los datos.');
      return { titulo, color, detalle: d, seguidas: maxMalas };
    },
    format: r => formatear(r, 'Criterio de la guía de sordera súbita. Comparar contra el otro oído solo sirve si antes oía igual de los dos.')
  },
  {
    key: 'labOtitis',
    title: 'Otitis con vértigo o sordera: gravedad',
    accent: '#8a4a2e',
    subtitle: 'Decide antibiótico, drenaje, imagen y prisa',
    fields: [
      { name: 'sordera', id: 'labOtitisSordera', label: 'Audiometría, vía ósea', type: 'select', options: ops([['', 'Selecciona'], ['normal', 'Normal'], ['media', 'Pérdida leve a moderada'], ['profunda', 'Pérdida grave o profunda'], ['no', 'Todavía no se hace']]) },
      { name: 'vertigo', id: 'labOtitisVertigo', label: 'Vértigo', type: 'select', options: ops([['', 'Selecciona'], ['no', 'No'], ['leve', 'Leve o variable'], ['intenso', 'Intenso, con vómito']]) },
      { name: 'cronica', id: 'labOtitisCronica', label: 'Colesteatoma o supuración crónica', type: 'checkbox' },
      { name: 'cara', id: 'labOtitisCara', label: 'Cara paralizada o hinchazón detrás de la oreja', type: 'checkbox' },
      { name: 'cerebro', id: 'labOtitisCerebro', label: 'Cefalea intensa, nuca rígida, confusión o crisis', type: 'checkbox' },
      { name: 'peor', id: 'labOtitisPeor', label: 'Peor o igual después de 48 horas de antibiótico', type: 'checkbox' }
    ],
    compute: v => {
      const s = v.sordera, t = v.vertigo;
      if (!s || !t) return null;
      const d = [];
      if (v.cerebro) {
        d.push('Antibiótico intravenoso sin demora, con las dosis del tema de Meningitis.');
        d.push('Imagen de encéfalo con contraste y senos venosos: absceso y trombosis. Punción lumbar cuando sea segura.');
        d.push('Otorrinolaringología y neurocirugía hoy.');
        return { titulo: 'Extensión al cerebro o a las meninges', color: C_ROJO, detalle: d };
      }
      if (s === 'profunda' || t === 'intenso' || v.cronica && (s !== 'normal' || t !== 'no')) {
        d.push('Hospital, antibiótico intravenoso y otorrinolaringología hoy.');
        d.push('Tomografía de peñasco y resonancia con contraste.');
        d.push(v.cronica ? 'Colesteatoma: buscar una fístula del canal lateral. Necesita cirugía.' : 'Drenar el oído medio. Mastoidectomía si no responde.');
        if (v.cara) d.push('Hay parálisis facial o mastoiditis: refuerza la indicación de drenar u operar.');
        if (s === 'no') d.push('Audiometría hoy, o diapasón si no hay equipo.');
        return { titulo: 'Tratar como laberintitis purulenta', color: C_ROJO, detalle: d };
      }
      if (s === 'media' || t === 'leve') {
        d.push(v.cara || v.peor ? 'Hospital, antibiótico intravenoso y tomografía de peñasco.' : 'Antibiótico, de preferencia intravenoso al inicio, y otorrinolaringología el mismo día.');
        d.push(v.peor ? 'No mejoró: drenar ahora y valorar mastoidectomía.' : 'Drenar el oído medio si no mejora pronto.');
        if (v.cara) d.push('Con parálisis facial o mastoiditis no conviene esperar para drenar.');
        d.push(s === 'no' ? 'Audiometría hoy: sin ella no se conoce la gravedad.' : 'Repetir la audiometría en 24 a 48 horas.');
        return { titulo: 'Probable laberintitis serosa', color: v.cara || v.peor ? C_ROJO : C_AMBAR, detalle: d };
      }
      if (v.cara || v.peor) {
        d.push('Oído interno sin datos de daño, pero la otitis está complicada o no responde.');
        d.push('Otorrinolaringología hoy y tomografía de peñasco si hay mastoiditis o parálisis facial.');
        if (s === 'no') d.push('Hacer audiometría.');
        return { titulo: 'Otitis complicada sin laberintitis aparente', color: C_ROJO, detalle: d };
      }
      if (v.cronica) {
        d.push('Referir a otorrinolaringología: el colesteatoma se opera antes de que dañe el oído interno.');
        d.push('Si aparece vértigo o sordera, acudir el mismo día.');
        return { titulo: 'Oído crónico sin laberintitis aparente', color: C_AMBAR, detalle: d };
      }
      d.push(s === 'no' ? 'Si nota que oye menos, hacer diapasón y audiometría.' : 'Tratar la otitis como en su tema.');
      d.push('Volver el mismo día con vértigo, sordera o cara torcida.');
      return { titulo: 'Sin datos de laberintitis', color: C_VERDE, detalle: d };
    },
    format: r => formatear(r, 'Orientación propia; no es una escala validada. Los plazos de 24 a 48 horas son prácticos, no salen de un ensayo.')
  },
  {
    key: 'labRehab',
    title: 'Rehabilitación vestibular: plan por etapa',
    accent: '#3f6b52',
    subtitle: 'Cuántos minutos, por cuánto tiempo y qué lo frena',
    fields: [
      { name: 'semanas', id: 'labRehabSemanas', label: 'Semanas desde el inicio', type: 'number', min: 0, max: 520, step: 1 },
      { name: 'lado', id: 'labRehabLado', label: 'Daño vestibular', type: 'select', options: ops([['', 'Selecciona'], ['uno', 'De un lado'], ['dos', 'De los dos lados']]) },
      { name: 'sedante', id: 'labRehabSedante', label: 'Toma sedante vestibular desde hace más de 3 días', type: 'checkbox' },
      { name: 'segundos', id: 'labRehabSegundos', label: 'Crisis de segundos al girar en la cama', type: 'checkbox' },
      { name: 'diario', id: 'labRehabDiario', label: 'Mareo casi diario, peor de pie y con pantallas o multitudes', type: 'checkbox' },
      { name: 'nuevo', id: 'labRehabNuevo', label: 'Empeoró de golpe, o sordera o dato neurológico nuevo', type: 'checkbox' }
    ],
    compute: v => {
      const s = num(v.semanas);
      if (s == null || s < 0 || !v.lado) return null;
      if (v.nuevo) return { titulo: 'No empezar ejercicios: volver a valorar hoy', color: C_ROJO, detalle: ['Un empeoramiento brusco obliga a descartar ictus.', 'La rehabilitación se retoma cuando haya diagnóstico.'], etapa: 'alto' };
      const d = [];
      const cronica = s > 13;
      if (v.lado === 'dos') d.push('Fijar la vista moviendo la cabeza: 3 a 5 veces al día, 20 a 40 minutos en total, 5 a 7 semanas.');
      else if (cronica) d.push('Fijar la vista moviendo la cabeza: 3 a 5 veces al día, 20 minutos o más en total, 4 a 6 semanas.');
      else d.push('Fijar la vista moviendo la cabeza: 3 veces al día, 12 minutos o más en total.');
      d.push(cronica ? 'Equilibrio y marcha: 20 minutos o más al día, 4 a 6 semanas.' : 'Equilibrio y marcha todos los días, con apoyo al principio.');
      if (v.sedante) d.push('Retirar el sedante vestibular: frena la compensación. Una benzodiacepina de uso prolongado se baja poco a poco.');
      if (v.segundos) d.push('Primero, Dix-Hallpike y la maniobra que corresponda.');
      if (v.diario) d.push(cronica ? 'Puede ser mareo perceptual persistente: explicarlo, ejercicios graduales y terapia cognitivo-conductual.' : 'Vigilar: si pasa de 3 meses, valorar mareo perceptual persistente.');
      d.push('Marearse un poco con el ejercicio es esperable. Caerse o vomitar, no: bajar la intensidad.');
      const etapa = cronica ? 'crónica' : s <= 2 ? 'aguda' : 'subaguda';
      return { titulo: `Etapa ${etapa}${v.lado === 'dos' ? ', daño de los dos lados' : ''}`, color: cronica ? C_AZUL : C_VERDE, detalle: d, etapa };
    },
    format: r => formatear(r, 'Dosis de la guía de fisioterapia de 2022. Un fisioterapeuta la ajusta a la edad, la vista y el riesgo de caer.')
  }
];

export default { calculators };
