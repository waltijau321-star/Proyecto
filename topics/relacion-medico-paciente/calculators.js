// topics/relacion-medico-paciente/calculators.js - Lista de la consulta, frases para encuentros difíciles y límites.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   revisarConsulta: funciones de la consulta [3] y comprobar lo entendido [7].
//   encuentroDificil: [12] y [13]; internet [22]; expectativas [5]. Las frases son propuesta del autor.
//   dondeLimite: regalos en institución pública, [2] arts. 7 fr. II y 40; privado [17]; redes [16] y [19]; familiares [18]; contacto [12] y [16].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#2f6b6b';
const C_MORADO = '#5a4a7d';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + `<br><br><span style="opacity:.85;font-size:12.5px;">${pie}</span>`;

/* ---------- Revisa tu consulta ---------- */

const LISTA = [
  ['saludo', 'Preséntate: nombre y puesto.'],
  ['escucha', 'Deja que termine de contar.'],
  ['motivos', 'Pregunta: «¿Algo más que quiera que veamos hoy?».'],
  ['miedo', 'Pregunta qué es lo que más le preocupa.'],
  ['explica', 'Explícale qué tiene, sin siglas.'],
  ['decide', 'Dile las opciones y pregunta qué prefiere.'],
  ['repite', 'Pídele que te cuente qué va a hacer.'],
  ['cierre', 'Dile cuándo volver y qué señales vigilar.']
];

export function revisarConsulta(v) {
  if (!LISTA.some(([k]) => v[k])) return null;
  const falta = LISTA.filter(([k]) => !v[k]).map(([, t]) => t);
  return falta.length
    ? { clave: 'falta', faltan: falta.length, titulo: falta.length === 1 ? 'Falta 1 paso' : `Faltan ${falta.length} pasos`, color: C_AMBAR, detalle: falta }
    : { clave: 'completa', faltan: 0, titulo: 'Consulta completa', color: C_VERDE, detalle: ['Pregunta final: «¿Qué duda le quedó?».', 'Anota lo que acordaron.'] };
}

/* ---------- Encuentro difícil ---------- */

const CASOS = {
  notoma: ['No toma su medicina', C_AMBAR, '«A casi todos se nos olvida. ¿A usted, como cuántas veces por semana?»', 'Busca la causa: dinero, efectos molestos, olvido o dudas.', 'Evita regañar o asustar.'],
  internet: ['Trae algo de internet', C_AZUL, '«Qué bueno que lo trae. ¿Qué le preocupó más?»', 'Véanlo juntos y recomienda un sitio confiable.', 'Evita burlarte.'],
  exige: ['Exige un estudio', C_AMBAR, '«¿Qué le preocupa que encontremos?»', 'Revisa si tiene razón. Si no, explica el porqué y da fecha de control.', 'Evita pedirlo solo para terminar.'],
  grita: ['Grita o insulta', C_ROJO, '«Quiero ayudarle, pero así no alcanzo a entenderle.»', 'Voz baja, manos visibles y distancia. Si sigue, sal y vuelve después.', 'Evita «cálmese», tocarlo o discutir.'],
  amenaza: ['Amenaza o golpea', C_ROJO, 'No hace falta decir nada. Sal.', 'Llama a seguridad, avisa a tu adscrito y reporta.', 'Evita quedarte solo o detenerlo tú.'],
  divide: ['Dice que solo tú lo atiendes bien', C_MORADO, '«Gracias. Todo el equipo tiene el mismo plan, se lo explicamos juntos.»', 'Revisa si la queja es cierta y acuerden un solo plan.', 'Evita hablar mal de un compañero.'],
  llama: ['Te llama a cada rato', C_MORADO, '«Paso a verlo todos los días a las once.»', 'Horario fijo, decisiones pequeñas y más apoyo.', 'Evita desaparecer.'],
  calla: ['Contesta que sí a todo', C_AZUL, '«¿Qué es lo que le parece más difícil de este plan?»', 'Invítalo a preguntar. Descarta delirium, sordera o que no hable bien español.', 'Evita dar por hecho que aceptó.'],
  mecae: ['Me cae mal', C_AMBAR, 'Para ti: «¿Qué me molesta y qué necesita él?»', 'Respira, sigue la misma lista que con cualquiera y coméntalo con un colega.', 'Evita saltarte la exploración.']
};

export function encuentroDificil(v) {
  const c = CASOS[v.caso];
  if (!c) return null;
  return { clave: v.caso, titulo: c[0], color: c[1], detalle: [c[2], c[3], c[4]] };
}

/* ---------- ¿Dónde está el límite? ---------- */

const LIMITES = {
  dinero: ['No lo aceptes', C_ROJO, ['«Se lo agradezco, pero no puedo recibirlo.»', 'El dinero puede cambiar tus decisiones o parecer que las cambia.']],
  caro: ['Di que no, con amabilidad', C_ROJO, ['«Me conmueve, pero no puedo recibirlo. Una carta nos ayuda más.»', 'Un regalo caro crea una deuda, aunque nadie la mencione.']],
  sencillo: ['Puedes aceptarlo', C_VERDE, ['Agradécelo y compártelo con el equipo.', 'Si lo da a mitad del tratamiento o espera algo, mejor di que no.', 'Revisa si tu hospital tiene una regla propia.']],
  redes: ['No la aceptes en tu cuenta personal', C_AMBAR, ['«No agrego pacientes, para cuidar su privacidad.»', 'Ofrece el canal del hospital o una cita.']],
  foto: ['No la publiques', C_ROJO, ['Quitar el nombre no basta: puede reconocerse.', 'El permiso para tomarla no es permiso para publicarla.']],
  familiar: ['Orienta, pero que lo atienda otro', C_AMBAR, ['«Te acompaño a que te vea alguien que te revise completo.»', 'En una urgencia, atiende y pasa el caso pronto.']],
  personal: ['Regresa la plática a la persona', C_AMBAR, ['«Esta consulta es para usted. Cuénteme cómo ha seguido.»', 'Cuenta algo tuyo solo si le va a servir.']],
  cita: ['Di que no', C_ROJO, ['«Le agradezco, pero soy su médico y solo eso.»', 'Anótalo, avisa a tu adscrito y explora con alguien presente.']],
  abrazo: ['Depende del momento', C_AMBAR, ['En un duelo puede consolar, si la persona lo busca.', 'Si hay coqueteo o duda, no. Basta la palabra.']]
};
const REGALO = ['dinero', 'caro', 'sencillo'];

export function dondeLimite(v) {
  const l = LIMITES[v.caso];
  if (!l) return null;
  if (v.publico && REGALO.includes(v.caso)) {
    return { clave: 'publico', titulo: 'No lo aceptes: lo prohíbe la ley', color: C_ROJO, detalle: [
      'En México, quien trabaja en una institución pública no puede aceptar regalos, sin importar el precio.',
      '«Se lo agradezco de corazón, pero no nos permiten recibirlo.»',
      'Si ya lo dejaron, informa de inmediato al Órgano Interno de Control y entrégalo.'
    ] };
  }
  return { clave: v.caso, titulo: l[0], color: l[1], detalle: l[2] };
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const opciones = xs => [{ value: '', label: 'Elegir' }, ...xs.map(([value, label]) => ({ value, label }))];

export const calculators = [
  {
    key: 'revisarConsulta', title: 'Revisa tu consulta', accent: '#2f6b6b',
    subtitle: 'Ocho pasos antes de que la persona salga',
    incompleteMsg: 'Marca lo que ya hiciste.',
    fields: [
      chk('saludo', 'rm-c-sal', 'Me presenté'),
      chk('escucha', 'rm-c-esc', 'Dejé que contara su motivo sin interrumpir'),
      chk('motivos', 'rm-c-mot', 'Pregunté si había algo más'),
      chk('miedo', 'rm-c-mie', 'Sé qué le preocupa'),
      chk('explica', 'rm-c-exp', 'Expliqué con palabras comunes'),
      chk('decide', 'rm-c-dec', 'Decidimos juntos'),
      chk('repite', 'rm-c-rep', 'Me contó con sus palabras qué va a hacer'),
      chk('cierre', 'rm-c-cie', 'Sabe cuándo volver y qué vigilar')
    ],
    compute: v => revisarConsulta(v),
    format: r => formatear(r, 'King y Hoppe 2013; Talevski 2020 para comprobar lo que entendió.'),
    fragment: r => r.titulo
  },
  {
    key: 'encuentroDificil', title: 'Encuentro difícil', accent: '#8c2e3a',
    subtitle: 'Una frase, qué hacer y qué evitar',
    incompleteMsg: 'Elige qué está pasando.',
    fields: [
      { name: 'caso', id: 'rm-e-cas', type: 'select', label: '¿Qué está pasando?', options: opciones(Object.entries(CASOS).map(([k, c]) => [k, c[0]])) }
    ],
    compute: v => encuentroDificil(v),
    format: r => formatear(r, 'Smith 2026 y Seiyad 2026; Arruda 2025 para internet. Dilo con tus palabras.'),
    fragment: r => r.titulo
  },
  {
    key: 'dondeLimite', title: '¿Dónde está el límite?', accent: '#5a4a7d',
    subtitle: 'Regalos, redes, familiares y trato personal',
    incompleteMsg: 'Elige la situación.',
    fields: [
      { name: 'caso', id: 'rm-l-cas', type: 'select', label: '¿Qué pasó?', options: opciones([
        ['sencillo', 'Me regala algo sencillo'], ['caro', 'Me regala algo caro'], ['dinero', 'Me ofrece dinero'],
        ['redes', 'Me manda solicitud en redes'], ['foto', 'Quiero publicar una foto del caso'], ['familiar', 'Un familiar me pide receta'],
        ['personal', 'Me pregunta por mi vida privada'], ['cita', 'Me invita a salir'], ['abrazo', 'Quiere darme un abrazo']]) },
      chk('publico', 'rm-l-pub', 'Trabajo en una institución pública')
    ],
    compute: v => dondeLimite(v),
    format: r => formatear(r, 'Ley General de Responsabilidades Administrativas de México, artículos 7 y 40 (en otro país, revisa la regla local); Lampe 2023, Zolkefli 2021, Alhamdan 2024 y Vukušić Rukavina 2021.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
