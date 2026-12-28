// topics/consentimiento-confidencialidad/calculators.js - Tres guías: capacidad, quién autoriza y a quién se informa.
// No calculan un puntaje: aplican reglas de las fuentes. Los números entre corchetes son los de bibliografia[] en content.js.
//   capacidadDecidir: [1] tres criterios de incapacidad; [2] art. 51 Bis 2 (estar en un error no basta); [7] suponer capacidad y repetir.
//   quienAutoriza: [2] art. 51 Bis 2; [4] art. 81 (acuerdo de al menos dos médicos).
//   compartirInformacion: [1] excepciones; [2] arts. 136 a 138; [3] 5.5 a 5.7; [4] art. 19.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d6470';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + `<br><br><span style="opacity:.85;font-size:12.5px;">${pie}</span>`;

/* ---------- ¿Puede decidir ahora? ---------- */

const PREGUNTAS = [
  ['elige', 'No comunica una elección: probar con gestos, escritura o intérprete.'],
  ['entiende', 'No explica qué le pasa ni qué se le propone: explicar de nuevo, más sencillo.'],
  ['consecuencias', 'No reconoce lo que le pasaría: preguntarlo otra vez con un ejemplo.'],
  ['razona', 'No da una razón que se pueda seguir: preguntar qué le importa y qué teme.']
];

export function capacidadDecidir(v) {
  const r = PREGUNTAS.map(([k, t]) => [v[k], t]);
  if (r.some(([x]) => !x)) return null;
  const fallas = r.filter(([x]) => x === 'no').map(([, t]) => t);
  if (!fallas.length) return { clave: 'puede', fallas: 0, titulo: 'Puede tomar esta decisión', color: C_VERDE, detalle: ['Decide ella, aunque no estés de acuerdo.', 'Anotar sus respuestas con sus propias palabras.', 'Repetir si su estado cambia o si la decisión es otra.'] };
  if (v.reversible) return { clave: 'corregir', fallas: fallas.length, titulo: 'Hoy no se demuestra: corregir y repetir', color: C_AMBAR, detalle: [...fallas, 'Tratar lo que nubla su mente: infección, sedantes, dolor o falta de oxígeno.', 'Si la decisión puede esperar, esperar.', 'Si hay peligro inmediato, usar «¿Quién autoriza?».'] };
  return { clave: 'no', fallas: fallas.length, titulo: 'No se demuestra capacidad para esta decisión', color: C_ROJO, detalle: [...fallas, 'Repetir la valoración, con otro médico si hay duda.', 'Buscar qué dejó dicho y quién la representa.', 'Seguir hablándole y tomar en cuenta lo que expresa.'] };
}

/* ---------- ¿Quién autoriza? ---------- */

export function quienAutoriza(v) {
  if (!v.edad || !v.urgencia || !v.presente) return null;
  if (v.edad === 'adulto' && !v.capaz) return null;
  const solo = { clave: 'dos-medicos', titulo: 'Acuerdan al menos dos médicos y se actúa', color: C_ROJO, detalle: ['Buscar al familiar sin detener el tratamiento.', 'Comprobar que no haya voluntad anticipada.', 'Tratar solo lo que no puede esperar.', 'Anotar el peligro, quiénes lo acordaron y qué se hizo.', 'Informar al comité de ética y a la autoridad judicial.'] };
  if (v.edad === 'menor') {
    if (v.presente === 'si') return { clave: 'padres', titulo: 'Autoriza su madre, padre, tutor o representante', color: C_AZUL, detalle: ['Explicarle también a la niña, niño o adolescente, según su edad.', 'Preguntarle qué quiere y anotarlo.', ...(v.urgencia === 'si' ? ['Hay peligro inmediato: no esperar a que llegue otro familiar.', 'Si se niegan a algo que le salva la vida, avisar de inmediato al jefe de guardia y al área jurídica.'] : ['Si no están de acuerdo, dar tiempo y otra conversación.'])] };
    if (v.urgencia === 'si') return solo;
    return { clave: 'localizar', titulo: 'Localizar a quien lo representa', color: C_AMBAR, detalle: ['No hay peligro inmediato: esperar su autorización.', 'Mientras tanto, aliviar el dolor y acompañar.', 'Trabajo social si no aparece nadie.'] };
  }
  if (v.capaz === 'si') return { clave: 'ella', titulo: 'Decide la persona', color: C_VERDE, detalle: ['La familia puede acompañar, pero no autoriza por ella.', ...(v.urgencia === 'si' ? ['La urgencia no anula su decisión: explicar rápido y preguntar.'] : ['Darle tiempo para pensar y preguntar.']), 'Si no puede escribir, pero sí decidir: anotar cómo lo expresó y ante quién.'] };
  if (v.presente === 'si') return { clave: 'familiar', titulo: 'Autoriza el familiar que la acompaña o su representante', color: v.urgencia === 'si' ? C_ROJO : C_AZUL, detalle: ['Preguntarle qué querría ella, no qué quiere él.', 'Preguntar si dejó algo dicho o escrito.', ...(v.urgencia === 'si' ? ['No perder tiempo: explicar en pocas frases y actuar.'] : ['Si puede recuperar la capacidad, esperar.']), 'Anotar nombre completo y parentesco.'] };
  if (v.urgencia === 'si') return solo;
  return { clave: 'esperar', titulo: 'Hay tiempo: buscar a quien la represente', color: C_AMBAR, detalle: ['Corregir lo que nubla su mente y volver a preguntarle.', 'Trabajo social para localizar a la familia.', 'No hacer procedimientos que puedan esperar.'] };
}

/* ---------- ¿Puedo dar esta información? ---------- */

const QUIEN = {
  equipo: () => ({ clave: 'si', titulo: 'Sí, lo necesario para atenderla', color: C_VERDE, detalle: ['Dar solo lo que sirve para su atención.', 'En privado y por la vía que autorice el hospital.'] }),
  personal: () => ({ clave: 'no', titulo: 'No: no participa en su atención', color: C_ROJO, detalle: ['Trabajar en el hospital no da acceso.', 'Tampoco abrir su expediente por curiosidad.'] }),
  familiar: a => a ? { clave: 'si', titulo: 'Sí, porque ella lo autorizó', color: C_VERDE, detalle: ['Dar lo que ella permitió, en privado.', 'Una copia o un resumen se pide por escrito.'] } : { clave: 'preguntar', titulo: 'Todavía no: pregúntale a ella', color: C_AMBAR, detalle: ['Si puede contestar, ella dice a quién se informa.', 'Si no puede, se informa al familiar o representante que participa en las decisiones.', 'Por teléfono, no dar datos si no confirmas quién llama.'] },
  trabajo: a => a ? { clave: 'escrito', titulo: 'Solo con su solicitud por escrito', color: C_AMBAR, detalle: ['Comprobar que la firmó ella.', 'Entregar solo lo que pidió, no el expediente completo.'] } : { clave: 'no', titulo: 'No', color: C_ROJO, detalle: ['No confirmar ni que está internada.', 'Decirle a ella que preguntaron y quién.'] },
  sanitaria: () => ({ clave: 'obligatorio', titulo: 'Sí: el aviso es obligatorio', color: C_AZUL, detalle: ['Aplica a las enfermedades de notificación.', 'De inmediato: brotes, cólera y detección de VIH, entre otras.', 'Usar el formato oficial y avisarle a la persona.'] }),
  delito: () => ({ clave: 'obligatorio', titulo: 'Sí: avisar al Ministerio Público', color: C_AZUL, detalle: ['Aplica a lesiones que parecen relacionadas con un delito.', 'Llenar la hoja de notificación y firmarla.', 'Atenderla primero y decirle qué se informó.'] }),
  expediente: () => ({ clave: 'formal', titulo: 'Solo por la vía formal', color: C_AMBAR, detalle: ['Una autoridad competente lo solicita por escrito.', 'Pasar la solicitud al área jurídica y a la dirección.', 'No entregar nada de palabra ni en el pasillo.'] }),
  publicar: a => a ? { clave: 'escrito', titulo: 'Sí, si el permiso está por escrito', color: C_AMBAR, detalle: ['Quitar todo lo que pueda identificarla.', 'Usarlo solo para lo que ella autorizó.', 'Guardar el permiso en el expediente.'] } : { clave: 'no', titulo: 'No', color: C_ROJO, detalle: ['Quitar el nombre no basta: el caso o la fecha pueden identificarla.', 'Pedir su autorización por escrito antes.'] }
};

export function compartirInformacion(v) {
  const f = QUIEN[v.quien];
  return f ? f(!!v.autorizo) : null;
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });
const SN = [['si', 'Sí'], ['no', 'No']];

export const calculators = [
  {
    key: 'capacidadDecidir', title: '¿Puede decidir ahora?', accent: '#8a6a2e',
    subtitle: 'Cuatro preguntas para esta decisión',
    incompleteMsg: 'Contesta las cuatro preguntas.',
    fields: [
      sel('elige', 'ccf-c-eli', '¿Comunica lo que prefiere?', SN),
      sel('entiende', 'ccf-c-ent', '¿Explica qué le pasa y qué se le propone?', SN),
      sel('consecuencias', 'ccf-c-con', '¿Reconoce qué pasaría con cada opción?', SN),
      sel('razona', 'ccf-c-raz', '¿Da una razón que se pueda seguir?', SN),
      chk('reversible', 'ccf-c-rev', 'Hay algo reversible: fiebre, sedantes, dolor o falta de oxígeno')
    ],
    compute: v => capacidadDecidir(v),
    format: r => formatear(r, 'Varkey 2021, Gan 2023 y Ley General de Salud, artículo 51 Bis 2. Apoya el juicio clínico; no lo sustituye.'),
    fragment: r => r.titulo
  },
  {
    key: 'quienAutoriza', title: '¿Quién autoriza?', accent: '#8c2e3a',
    subtitle: 'Procedimiento o tratamiento, según las reglas de México',
    incompleteMsg: 'Elige edad, urgencia y si hay alguien presente. En adultos, también si puede decidir.',
    fields: [
      sel('edad', 'ccf-a-eda', 'Edad', [['adulto', '18 años o más'], ['menor', 'Menor de 18 años']]),
      sel('capaz', 'ccf-a-cap', 'Si es adulto, ¿puede decidir ahora?', SN),
      sel('urgencia', 'ccf-a-urg', '¿Peligro inmediato para su vida?', SN),
      sel('presente', 'ccf-a-pre', '¿Hay familiar, tutor o representante?', SN)
    ],
    compute: v => quienAutoriza(v),
    format: r => formatear(r, 'Ley General de Salud, artículo 51 Bis 2, y Reglamento de atención médica, artículo 81, de México. Las leyes de tu estado pueden agregar requisitos. En otro país, revisa la ley local.'),
    fragment: r => r.titulo
  },
  {
    key: 'compartirInformacion', title: '¿Puedo dar esta información?', accent: '#3f6b52',
    subtitle: 'Según quién la pide',
    incompleteMsg: 'Elige quién la pide o para qué.',
    fields: [
      sel('quien', 'ccf-i-qui', '¿Quién la pide o para qué?', [['equipo', 'Médico o equipo que la atiende'], ['personal', 'Personal que no la atiende'], ['familiar', 'Un familiar'], ['trabajo', 'Trabajo, escuela o aseguradora'], ['sanitaria', 'Aviso de enfermedad a la autoridad sanitaria'], ['delito', 'Lesiones que parecen un delito'], ['expediente', 'Policía, fiscalía o juez pide el expediente'], ['publicar', 'Clase, publicación o redes']]),
      chk('autorizo', 'ccf-i-aut', 'Ella lo autorizó')
    ],
    compute: v => compartirInformacion(v),
    format: r => formatear(r, 'NOM-004, Ley General de Salud, artículos 136 a 138, y Reglamento de atención médica, artículo 19, de México. Ante la duda, pregunta al área jurídica. En otro país, revisa la ley local.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
