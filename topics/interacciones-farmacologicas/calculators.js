// topics/interacciones-farmacologicas/calculators.js - pares de fármacos, warfarina, anticoagulantes directos, QT y ritonavir.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   interaccionPar: solo pares leídos en una fuente. Un par ausente se declara ausente: nunca se dice que sea seguro.
//   warfarinaNuevo: [1] tabla 4 y [3].
//   acodNuevo: [1] tabla 5 y [2] tablas 3 a 8.
//   riesgoQt: algoritmo de [4] (figura 3 y tablas 1 y 4).
//   ritonavirCurso: [24], tabla de recomendaciones para nirmatrelvir con ritonavir (curso de 5 días).

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const C_MORADO = '#5a3a6b';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const entre = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b;
const vacio = x => x === null || x === undefined || x === '' || Number.isNaN(x);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });

/* ---------- Dos fármacos ---------- */
export const FARMACOS = {
  aine: 'AINE (ibuprofeno, naproxeno, diclofenaco)', alcohol: 'Alcohol', alopurinol: 'Alopurinol', amiodarona: 'Amiodarona', acod: 'Anticoagulante directo',
  anticonceptivo: 'Anticonceptivo hormonal', antiagregante: 'Aspirina o clopidogrel', azatioprina: 'Azatioprina', azol: 'Azol (itraconazol, ketoconazol, voriconazol)', benzodiacepina: 'Benzodiacepina', betabloqueador: 'Betabloqueador',
  calcio: 'Calcio, hierro o antiácido', carbamazepina: 'Carbamazepina o fenitoína', carbapenem: 'Carbapenémico', ciclosporina: 'Ciclosporina o tacrolimus', claritromicina: 'Claritromicina o eritromicina', colchicina: 'Colchicina',
  digoxina: 'Digoxina', diuretico: 'Diurético (tiazida o de asa)', espironolactona: 'Espironolactona', estatina: 'Estatina (simvastatina o atorvastatina)', fluconazol: 'Fluconazol', gabapentina: 'Gabapentina o pregabalina', gemfibrozilo: 'Gemfibrozilo', hierba: 'Hierba de San Juan',
  ieca: 'IECA o ARA-II', isrs: 'Antidepresivo ISRS', levotiroxina: 'Levotiroxina', linezolid: 'Linezolid', litio: 'Litio', metotrexato: 'Metotrexato', metronidazol: 'Metronidazol',
  nitrato: 'Nitrato', omeprazol: 'Omeprazol o esomeprazol', opioide: 'Opioide', quinolona: 'Quinolona (ciprofloxacino, levofloxacino)', rifampicina: 'Rifampicina',
  sildenafil: 'Sildenafil o tadalafil', sulfonilurea: 'Sulfonilurea', tmpsmx: 'Trimetoprim-sulfametoxazol', valproato: 'Valproato', verapamilo: 'Verapamilo o diltiazem', warfarina: 'Warfarina'
};
const E = 'evitar', V = 'vigilar', S = 'separar';
export const PARES = {
  'nitrato+sildenafil': [E, 'Hipotensión que puede matar', ['Preguntar siempre antes de dar un nitrato.', 'Esperar 24 horas tras sildenafil o vardenafil, y 48 tras tadalafil.']],
  'espironolactona+tmpsmx': [E, 'Potasio alto grave', ['El ingreso por potasio alto fue 12 veces más frecuente que con amoxicilina.', 'Elegir otro antibiótico.']],
  'ieca+tmpsmx': [E, 'Potasio alto y daño renal', ['Elegir otro antibiótico si lo hay.', 'Si es inevitable: potasio y creatinina en los primeros días.']],
  'espironolactona+ieca': [V, 'Potasio alto', ['La combinación tiene beneficio en insuficiencia cardiaca: no quitarla por reflejo.', 'Medir potasio y creatinina, y sobre todo si aparece diarrea o falla renal.']],
  'aine+ieca': [V, 'Daño renal y potasio alto', ['Paracetamol primero.', 'Con un diurético además, el riesgo sube más: evitar el AINE.']],
  'aine+diuretico': [V, 'Daño renal', ['Paracetamol primero.', 'Con un IECA o ARA-II además, evitar el AINE.']],
  'aine+warfarina': [E, 'Sangrado: el riesgo se duplica', ['También con los inhibidores selectivos de la COX-2.', 'Paracetamol, sin pasar de 2 g al día sin vigilar el INR.']],
  'acod+aine': [E, 'Sangrado', ['Paracetamol o tratamiento tópico.', 'Si no hay otra opción, un inhibidor de la COX-2 sangró menos que un AINE clásico.']],
  'aine+isrs': [V, 'Sangrado digestivo', ['75 % más que con el AINE solo.', 'Paracetamol si es posible; si no, proteger el estómago.']],
  'aine+litio': [E, 'Litio alto', ['El riñón elimina menos litio.', 'Si es inevitable: medir litio y quizá bajar la dosis.']],
  'aine+antiagregante': [E, 'Sangrado', ['Paracetamol primero.']],
  'ieca+litio': [V, 'Litio alto', ['Medir el litio al empezar, al cambiar la dosis y al suspender.', 'Suele hacer falta bajarlo.']],
  'diuretico+litio': [V, 'Litio alto, sobre todo con tiazidas', ['Muchos bajan el litio a la mitad y ajustan con niveles. Otros evitan la tiazida.', 'Medir el litio a los 5 a 7 días.']],
  'espironolactona+litio': [V, 'El litio puede cambiar', ['Medir el litio a los 5 a 7 días.']],
  'antiagregante+warfarina': [V, 'Sangrado', ['Solo con una razón clara y por el menor tiempo posible.', 'Valorar un inhibidor de la bomba de protones.']],
  'acod+antiagregante': [V, 'Sangrado', ['Solo con una razón clara, como una endoprótesis reciente.', 'Poner fecha de fin y proteger el estómago.']],
  'isrs+warfarina': [V, 'Sangrado', ['Fluoxetina y fluvoxamina son las que más suben el INR.', 'Mejor sertralina, citalopram o escitalopram.']],
  'acod+isrs': [V, 'Sangrado', ['No contraindica, pero suma. Revisar AINE y aspirina.']],
  'antiagregante+omeprazol': [V, 'Con clopidogrel, menos efecto en el laboratorio', ['Las agencias aconsejan evitar omeprazol y esomeprazol. Pantoprazol o rabeprazol son la salida fácil.', 'En los ensayos no hubo más infartos y sí menos sangrado: no dejarlo sin protector.', 'Con aspirina no hay problema.']],
  'tmpsmx+warfarina': [E, 'INR alto y sangrado', ['Elegir otro antibiótico.', 'Si es inevitable: bajar la warfarina 25 % y medir el INR.']],
  'metronidazol+warfarina': [V, 'INR alto', ['Bajar la warfarina un tercio y medir el INR.']],
  'fluconazol+warfarina': [E, 'INR alto', ['Usar otro antimicótico si se puede.', 'Si no, INR muy seguido.']],
  'azol+warfarina': [V, 'INR alto', ['El voriconazol es el más claro. Buscar alternativa o medir el INR muy seguido.']],
  'claritromicina+warfarina': [V, 'INR alto', ['Medir el INR más seguido.']],
  'quinolona+warfarina': [V, 'INR alto', ['Medir el INR más seguido.']],
  'amiodarona+warfarina': [V, 'INR alto', ['Bajar la warfarina 25 %.', 'La amiodarona dura meses en el cuerpo: seguir midiendo al suspenderla.']],
  'rifampicina+warfarina': [E, 'La warfarina deja de alcanzar', ['Puede necesitar más del doble de dosis.', 'Al parar la rifampicina el INR se dispara: el efecto tarda semanas en irse.']],
  'carbamazepina+warfarina': [V, 'INR bajo o inestable', ['Con carbamazepina suele hacer falta 50 % más.', 'La fenitoína primero lo sube y luego lo baja.']],
  'alcohol+warfarina': [V, 'INR inestable', ['Evitar el consumo excesivo.']],
  'hierba+warfarina': [E, 'INR bajo', ['Suspender la hierba y vigilar el INR.']],
  'acod+rifampicina': [E, 'El anticoagulante no alcanza', ['La exposición baja de 35 a 66 %.', 'Pasar a warfarina con INR, o a heparina.']],
  'acod+carbamazepina': [E, 'El anticoagulante no alcanza', ['Preguntar a neurología por otro antiepiléptico.', 'Si no se puede cambiar: warfarina con INR.']],
  'acod+hierba': [E, 'El anticoagulante no alcanza', ['Suspender la hierba.']],
  'acod+azol': [E, 'Sangrado', ['Depende del anticoagulante: ver «Anticoagulante directo y fármaco nuevo».']],
  'acod+claritromicina': [V, 'Sube el anticoagulante', ['La exposición sube cerca de la mitad.', 'Una revisión lo acepta con apixabán y rivaroxabán. Más cuidado con riñón malo o en ancianos.']],
  'acod+fluconazol': [V, 'Sube el anticoagulante', ['Rivaroxabán sube 42 %. Vigilar sangrado.']],
  'acod+verapamilo': [V, 'Sube el anticoagulante', ['Depende del anticoagulante y del riñón: ver su calculadora.']],
  'acod+amiodarona': [V, 'Sube un poco el anticoagulante', ['Se pueden usar juntos si no hay falla renal ni otro inhibidor.']],
  'claritromicina+estatina': [E, 'Rabdomiólisis', ['Pausar la estatina mientras dure el antibiótico.', 'La azitromicina casi no inhibe esta vía.']],
  'azol+estatina': [E, 'Rabdomiólisis', ['Pausar la estatina, o cambiar a pravastatina o rosuvastatina.']],
  'estatina+verapamilo': [V, 'Dolor muscular y rabdomiólisis', ['Bajar la dosis o cambiar a pravastatina o rosuvastatina.', 'Con amlodipino el riesgo es menor.']],
  'amiodarona+estatina': [V, 'Dolor muscular y rabdomiólisis', ['Dosis baja o cambiar a pravastatina o rosuvastatina.']],
  'estatina+gemfibrozilo': [E, 'Rabdomiólisis', ['Ocurre con cualquier estatina.', 'Si hace falta un fibrato, fenofibrato.']],
  'ciclosporina+estatina': [E, 'Rabdomiólisis', ['Decidir la estatina y la dosis con el equipo de trasplante.']],
  'claritromicina+colchicina': [E, 'Toxicidad por colchicina, a veces mortal', ['Empieza con diarrea en los primeros 5 días.', 'Cambiar el antibiótico o suspender la colchicina.']],
  'ciclosporina+colchicina': [E, 'Se acumula la colchicina', ['Se ha asociado con rabdomiólisis. Tratar el brote con otra opción, con el equipo de trasplante.']],
  'claritromicina+digoxina': [E, 'Intoxicación por digoxina', ['Elegir otro antibiótico, o medir digoxina y vigilar náusea y pulso.']],
  'betabloqueador+verapamilo': [E, 'Bradicardia y choque', ['También con gotas de betabloqueador para el glaucoma.', 'No dar uno por vena a quien ya toma el otro.']],
  'sulfonilurea+tmpsmx': [E, 'Hipoglucemia', ['Riesgo 2,5 veces mayor. Elegir otro antibiótico.']],
  'claritromicina+sulfonilurea': [E, 'Hipoglucemia', ['Riesgo 4 veces mayor: 1 caso por cada 71 recetas.']],
  'quinolona+sulfonilurea': [V, 'Hipoglucemia', ['Más con levofloxacino que con ciprofloxacino.', 'Medir glucosa varias veces al día y valorar pausar la sulfonilurea.']],
  'metronidazol+sulfonilurea': [V, 'Hipoglucemia', ['Riesgo del doble. Medir glucosa varias veces al día.']],
  'alcohol+sulfonilurea': [V, 'Hipoglucemia', ['Peor si no come.']],
  'rifampicina+sulfonilurea': [V, 'Glucosa alta', ['Baja el efecto. Al parar la rifampicina, riesgo de hipoglucemia.']],
  'benzodiacepina+opioide': [E, 'Respiración lenta y muerte', ['Si no hay alternativa: la dosis más baja de ambos y naloxona disponible.']],
  'gabapentina+opioide': [V, 'Respiración lenta', ['49 % más muertes por opioide; más con 900 mg al día o más de gabapentina.', 'Bajar el opioide y ajustar la gabapentina al riñón.']],
  'alcohol+opioide': [E, 'Respiración lenta y caídas', ['Decirlo claro y ofrecer ayuda.']],
  'alcohol+benzodiacepina': [E, 'Sedación, caídas y respiración lenta', ['Preguntar por el consumo antes de recetar.']],
  'metotrexato+tmpsmx': [E, 'Falla de la médula ósea', ['También con dosis baja semanal.', 'Elegir otro antibiótico.']],
  'alopurinol+azatioprina': [E, 'Falla de la médula ósea', ['Si es imprescindible: bajar la azatioprina 66 a 75 % y vigilar la biometría. El riesgo no desaparece.']],
  'ciclosporina+claritromicina': [E, 'Se acumula el inmunosupresor', ['Elegir otro antibiótico y avisar al equipo de trasplante.', 'Ver «Trasplante Renal».']],
  'azol+ciclosporina': [V, 'Se acumula el inmunosupresor', ['Bajar la dosis y medir niveles con el equipo de trasplante.', 'Ver «Trasplante Renal».']],
  'ciclosporina+rifampicina': [E, 'Rechazo del injerto', ['Puede necesitar el triple de dosis.', 'Decidir con el equipo de trasplante.']],
  'ciclosporina+hierba': [E, 'Rechazo del injerto', ['Hay casos de rechazo cardiaco. Suspender la hierba.']],
  'carbapenem+valproato': [E, 'El valproato cae y vuelven las crisis', ['El nivel baja cerca de la mitad en 24 horas y puede tardar semanas en recuperarse.', 'Otro antibiótico, o añadir otro antiepiléptico mientras dure.']],
  'calcio+levotiroxina': [S, 'La levotiroxina no se absorbe', ['Separar 4 horas.', 'Repetir la TSH a las 4 a 8 semanas.']],
  'levotiroxina+omeprazol': [V, 'Se absorbe menos levotiroxina', ['Repetir la TSH a las 4 a 8 semanas.']],
  'calcio+quinolona': [S, 'El antibiótico no se absorbe', ['Con antiácidos de aluminio y magnesio se pierde hasta 85 %.', 'Suspender el calcio, el hierro o el antiácido durante el tratamiento. Si no, dar la quinolona varias horas antes.']],
  'isrs+linezolid': [V, 'Síndrome serotoninérgico, poco frecuente', ['Ocurrió en menos de 0,5 % de 1134 pacientes. No retrasar el linezolid si hace falta.', 'Vigilar temblor, clonus y fiebre.']],
  'anticonceptivo+rifampicina': [E, 'Falla el anticonceptivo', ['Usar un método que no dependa de hormonas.']],
  'anticonceptivo+carbamazepina': [E, 'Falla el anticonceptivo', ['Usar un método que no dependa de hormonas.']],
  'anticonceptivo+hierba': [E, 'Falla el anticonceptivo', ['Suspender la hierba.']]
};
const NIVEL = { evitar: ['Evitar', C_ROJO], vigilar: ['Ajustar y vigilar', C_AMBAR], separar: ['Separar las tomas', C_AZUL] };
export function interaccionPar(v) {
  if (!Object.hasOwn(FARMACOS, v.a || '') || !Object.hasOwn(FARMACOS, v.b || '')) return null;
  if (v.a === v.b) return R('mismo', 'Elige dos fármacos distintos', C_AZUL, ['Los dos campos tienen el mismo.']);
  const par = PARES[[v.a, v.b].sort().join('+')];
  if (!par) return R('ausente', 'Este par no está en la lista', C_AZUL, ['Eso no quiere decir que sea seguro.', 'Revisarlo en un comprobador de interacciones o en la ficha técnica.', '¿Alguno alarga el QT? Usar «QT: ¿necesita electrocardiograma?».']);
  const [nivel, color] = NIVEL[par[0]];
  return R(par[0], `${nivel}: ${par[1].charAt(0).toLowerCase()}${par[1].slice(1)}`.replace(': iNR', ': INR'), color, par[2]);
}

/* ---------- Warfarina y fármaco nuevo ---------- */
const INR = 'Medir el INR más seguido, sobre todo la primera semana, y otra vez al terminar.';
export const WARFARINA = {
  tmpsmx: ['Trimetoprim-sulfametoxazol', 'Mejor otro antibiótico; si no, bajar 25 %', C_ROJO, ['Es de los que más hospitalizaciones por sangrado causan.', INR]],
  metronidazol: ['Metronidazol', 'Bajar la warfarina un tercio', C_AMBAR, [INR]],
  fluconazol: ['Fluconazol o voriconazol', 'Buscar otro antimicótico', C_ROJO, ['Si no se puede: INR muy seguido.']],
  macrolido: ['Claritromicina, eritromicina o azitromicina', 'Misma dosis y más INR', C_AMBAR, [INR]],
  quinolona: ['Ciprofloxacino o levofloxacino', 'Misma dosis y más INR', C_AMBAR, [INR]],
  betalactamico: ['Amoxicilina o cefalosporina', 'Misma dosis y más INR', C_VERDE, ['El riesgo es menor, pero existe, sobre todo con dosis altas de amoxicilina-clavulanato y con ceftriaxona.', INR]],
  dicloxacilina: ['Dicloxacilina', 'El INR puede bajar', C_AMBAR, ['Induce el metabolismo. El efecto tarda 2 a 4 semanas y persiste al suspender.', INR]],
  rifampicina: ['Rifampicina', 'Evitar si se puede', C_ROJO, ['Una serie pequeña necesitó 165 % más de warfarina, y tardó cerca de un mes.', 'Al suspenderla hay que bajar la warfarina: el efecto se va en 4 semanas o más.']],
  amiodarona: ['Amiodarona', 'Bajar la warfarina 25 %', C_AMBAR, ['El efecto crece durante semanas y dura meses al suspenderla.', INR]],
  carbamazepina: ['Carbamazepina', 'Suele hacer falta 50 % más', C_AMBAR, ['Subir con INR, no de golpe.', INR]],
  fenitoina: ['Fenitoína', 'Primero sube el INR y luego baja', C_AMBAR, [INR]],
  aine: ['AINE', 'Evitar', C_ROJO, ['El riesgo de sangrado se duplica, también con los de COX-2.', 'Paracetamol en su lugar.']],
  antiagregante: ['Aspirina o clopidogrel', 'Solo con una razón clara y fecha de fin', C_AMBAR, ['El INR no mide este riesgo.', 'Valorar un inhibidor de la bomba de protones.']],
  paracetamol: ['Paracetamol', 'Se puede usar', C_VERDE, ['Más de 2 g al día: medir el INR más seguido.']],
  isrs: ['Fluoxetina o fluvoxamina', 'Mejor sertralina, citalopram o escitalopram', C_AMBAR, [INR]],
  gemfibrozilo: ['Gemfibrozilo', 'Bajar la warfarina 20 %', C_AMBAR, [INR]],
  hierba: ['Hierba de San Juan', 'Evitar', C_ROJO, ['Baja el INR.', INR]]
};
export function warfarinaNuevo(v) {
  if (!Object.hasOwn(WARFARINA, v.farmaco || '') || (!vacio(v.inr) && !entre(v.inr, 0.8, 20))) return null;
  const [nombre, titulo, color, detalle] = WARFARINA[v.farmaco], d = [...detalle];
  if (v.sangra) return R('sangra', 'Sangra: tratar la hemorragia primero', C_ROJO, ['Suspender la warfarina y valorar revertirla.', 'Las dosis están en «Antídotos y su uso».']);
  if (!vacio(v.inr) && v.inr > 4.5) d.unshift('El INR de hoy ya está alto: resolverlo antes de añadir el fármaco.');
  return R(v.farmaco, `${nombre}: ${titulo.charAt(0).toLowerCase()}${titulo.slice(1)}`, color, d, { consejo: titulo });
}

/* ---------- Anticoagulante directo y fármaco nuevo ---------- */
const EDOX = 'Edoxabán: la mitad de la dosis si trata una trombosis o si la depuración es menor de 50.';
export function acodNuevo(v) {
  const A = { apixaban: 'Apixabán', rivaroxaban: 'Rivaroxabán', dabigatran: 'Dabigatrán', edoxaban: 'Edoxabán' };
  if (!Object.hasOwn(A, v.acod || '') || !entre(v.crcl, 1, 200) || !Object.hasOwn(ACOD_FARMACOS, v.farmaco || '')) return null;
  const a = v.acod, n = A[a], cr = v.crcl, no = (t, d) => R('evitar', `${n}: ${t}`, C_ROJO, d), cu = (t, d) => R('vigilar', `${n}: ${t}`, C_AMBAR, d), ok = (t, d) => R('usar', `${n}: ${t}`, C_VERDE, d);
  const fin = r => { if (v.otro && r.clave !== 'evitar') { r.detalle.push('Ya toma otro fármaco que lo sube: juntos pesan más. Buscar una alternativa.'); r.color = C_ROJO; } if (cr < 30) r.detalle.push('Depuración menor de 30: casi no hay datos. Decidir con nefrología o hematología.'); return r; };
  switch (v.farmaco) {
    case 'inductor': return fin(no('no combinar', ['El anticoagulante deja de alcanzar y puede haber un ictus o una embolia.', 'Warfarina con INR, o heparina si es por poco tiempo.', 'Al suspender el inductor, el efecto tarda días o semanas en irse.']));
    case 'ritonavir': return fin(no('evitar la combinación', ['En un curso de 5 días para covid hay ajustes posibles: ver «Ritonavir por 5 días».', 'Si es tratamiento para el VIH: decidir con infectología.']));
    case 'azol':
      if (a === 'apixaban') return fin(cu('mejor otro; si no, la mitad de la dosis', ['Con voriconazol o posaconazol solos el riesgo es menor.', 'Vigilar sangrado.']));
      if (a === 'edoxaban') return fin(cu('se puede, con ajuste', [EDOX]));
      return fin(no('evitar itraconazol y ketoconazol', a === 'rivaroxaban' ? ['Rivaroxabán puede subir hasta 160 %.', 'Con voriconazol o posaconazol, solo si no toma otro inhibidor.'] : ['Dabigatrán sube más del doble.', 'Buscar otro anticoagulante u otro antimicótico.']));
    case 'claritromicina': return fin(cu('se puede, vigilando', ['La exposición sube cerca de la mitad.', a === 'apixaban' || a === 'rivaroxaban' ? 'Una revisión de 2022 lo considera aceptable.' : 'Hay menos datos que con apixabán.', 'Preferir otro antibiótico en ancianos o con riñón malo.']));
    case 'verapamilo':
      if (a === 'apixaban') return fin(ok('se puede', ['Si no toma otro inhibidor.', 'Con diltiazem sube 40 %: vigilar sangrado.']));
      if (a === 'rivaroxaban') return fin(cr < 80 ? cu('mejor otro', ['Con depuración menor de 80, el verapamilo sube el sangrado. Diltiazem es la alternativa.']) : ok('se puede', ['Vigilar sangrado.']));
      if (a === 'dabigatran') return fin(cu('dar el dabigatrán 2 horas antes', ['El verapamilo puede casi triplicar la exposición.', 'La dosis se revisa en «Fibrilación Auricular».']));
      return fin(cu('ajustar según el caso', [EDOX]));
    case 'amiodarona': return fin(a === 'dabigatran' ? cu('dar la amiodarona 2 horas después', ['La exposición sube de 12 a 60 %.']) : ok('se puede', ['Vigilar sangrado, más si la depuración es baja.', ...(a === 'edoxaban' ? ['Edoxabán sube 40 %.'] : [])]));
    case 'dronedarona':
      if (a === 'dabigatran') return fin(cr < 30 ? no('evitar', ['La exposición sube de 70 a 100 %.']) : cr < 50 ? no('mejor otro anticoagulante', ['Con depuración de 30 a 49 exige una dosis reducida que no existe en todos los países.']) : cu('dar la dronedarona 2 horas después', ['La exposición sube de 70 a 100 %.']));
      if (a === 'rivaroxaban') return fin(cr < 80 ? cu('mejor otro', ['Con depuración menor de 80 se busca una alternativa.', 'Se asoció con 30 a 40 % más sangrado.']) : cu('se puede, vigilando', ['Se asoció con 30 a 40 % más sangrado.']));
      return fin(cu(a === 'edoxaban' ? 'separar 2 horas y ajustar' : 'se puede, vigilando', a === 'edoxaban' ? ['Dar la dronedarona 2 horas después.', EDOX] : ['Vigilar sangrado.']));
    case 'fluconazol': return fin(cu('se puede, vigilando', [a === 'rivaroxaban' ? 'Rivaroxabán sube 42 %.' : 'Puede subir la exposición; hay pocos datos.']));
    case 'aine': return fin(no('evitar el AINE', ['Paracetamol o tratamiento tópico.', 'Si no hay otra opción: un inhibidor de la COX-2, pocos días y con protector gástrico. Sangró menos que un AINE clásico.']));
    case 'antiagregante': return fin(cu('solo con una razón clara', ['Endoprótesis reciente o infarto: decidir con cardiología y poner fecha de fin.', 'Proteger el estómago.']));
    default: return fin(cu('se puede, vigilando', ['El ISRS suma riesgo de sangrado.', 'Quitar AINE y aspirina si no hacen falta.']));
  }
}
const ACOD_FARMACOS = {
  inductor: 'Rifampicina, carbamazepina, fenitoína o hierba de San Juan', ritonavir: 'Ritonavir', azol: 'Itraconazol o ketoconazol', fluconazol: 'Fluconazol', claritromicina: 'Claritromicina', verapamilo: 'Verapamilo',
  amiodarona: 'Amiodarona', dronedarona: 'Dronedarona', aine: 'AINE', antiagregante: 'Aspirina o clopidogrel', isrs: 'Antidepresivo ISRS'
};

/* ---------- QT ---------- */
export function riesgoQt(v) {
  if (!['alto', 'algun'].includes(v.farmaco) || (!vacio(v.qtc) && !entre(v.qtc, 300, 750)) || (!vacio(v.qtc) && !['f', 'm'].includes(v.sexo))) return null;
  const q = vacio(v.qtc) ? null : v.qtc, lim = v.sexo === 'm' ? 450 : 460;
  const factores = [v.edad && 'más de 65 años', v.corazon && 'corazón enfermo', v.iones && 'potasio, magnesio o calcio bajo', v.lento && 'bradicardia', v.organo && 'riñón o hígado enfermo', v.sexo === 'f' && 'sexo femenino', v.otro && 'otro fármaco que alarga el QT o lo acumula'].filter(Boolean);
  const comunes = [...(v.iones ? ['Corregir primero potasio, magnesio y calcio, hacia la parte alta de lo normal.'] : []), ...(v.otro ? ['Quitar o cambiar el otro fármaco si no es indispensable.'] : [])];
  if (v.sintomas) return R('sintomas', 'Electrocardiograma ahora', C_ROJO, ['Síncope, palpitaciones o mareo con un fármaco de estos no esperan.', 'Monitor, potasio y magnesio. No añadir otro fármaco que alargue el QT.']);
  if (q !== null && q > 500) return R('detener', 'QTc de más de 500 ms: no añadir el fármaco', C_ROJO, ['Corregir potasio, magnesio y calcio.', 'Reducir o suspender lo que lo alarga y repetir el trazo.', 'Llamar a cardiología si persiste o hay arritmia ventricular.']);
  if (v.congenito) return R('alternativa', 'Buscar otro fármaco', C_ROJO, ['Con QT largo congénito se evitan todos, también los de riesgo menor.']);
  if (q !== null && q >= lim) return R('largo', 'QTc ya alargado: buscar otro fármaco', C_ROJO, [...comunes, 'Si no hay alternativa: decidir con cardiología y repetir el trazo tras 4 a 5 vidas medias.']);
  if (factores.length) return R('dos', 'Se puede, con dos electrocardiogramas', C_AMBAR, [`Factores: ${factores.join(', ')}.`, ...comunes, 'Uno antes y otro tras 4 a 5 vidas medias del fármaco. Repetir al cambiar la dosis.', 'Parar y revisar si el QTc sube más de 50 ms o pasa de 500.', ...(v.farmaco === 'alto' ? ['Es un fármaco de riesgo alto: buscar primero una alternativa.'] : [])]);
  return v.farmaco === 'alto' ? R('uno', 'Electrocardiograma antes de empezar', C_AMBAR, ['Se puede repetir tras 4 a 5 vidas medias.', 'Avisar que consulte si hay mareo, palpitaciones o desmayo.'])
    : R('ninguno', 'Se puede dar sin electrocardiograma', C_VERDE, ['Sin factores de riesgo ni otro fármaco que sume.', 'Avisar que consulte si hay mareo, palpitaciones o desmayo.']);
}

/* ---------- Ritonavir por 5 días ---------- */
const VUELVE = d => `Reiniciar ${d} días después de la última dosis.`;
export const RITONAVIR = {
  apixaban: ['Apixabán', 'Bajar a la mitad por 8 días', C_AMBAR, ['Si ya toma 2,5 mg cada 12 horas: usar otro anticoagulante u otro antiviral.', 'En diálisis: evitar el ritonavir.']],
  rivaroxaban: ['Rivaroxabán', 'Cambiar de anticoagulante por 8 días', C_ROJO, ['Suspenderlo 24 a 36 horas antes y usar, por ejemplo, enoxaparina.', 'Si no se puede: otro antiviral.']],
  dabigatran: ['Dabigatrán', 'Ajustar según riñón y motivo', C_ROJO, ['Fibrilación auricular con depuración mayor de 50: 110 mg cada 12 horas por 8 días. De 30 a 50: 75 mg, donde exista.', 'Depuración menor de 30, o si trata una trombosis: cambiar de anticoagulante.']],
  edoxaban: ['Edoxabán', 'De 60 a 30 mg por 8 días', C_AMBAR, ['Si ya toma 30 mg: cambiar de anticoagulante por 8 días.']],
  warfarina: ['Warfarina', 'Seguir y medir el INR', C_AMBAR, ['Puede subir o bajar; lo más probable es que baje.']],
  clopidogrel: ['Clopidogrel', 'Evitar si tiene endoprótesis reciente', C_ROJO, ['El clopidogrel pierde efecto. Prasugrel es la alternativa.', 'Sin endoprótesis reciente: se puede seguir.']],
  ticagrelor: ['Ticagrelor', 'No combinar', C_ROJO, ['Sube el sangrado. Prasugrel u otro antiviral.']],
  simvastatina: ['Simvastatina o lovastatina', 'Suspender', C_ROJO, ['Parar 12 horas antes.', VUELVE(5)]],
  atorvastatina: ['Atorvastatina', 'Suspender', C_AMBAR, ['Se acepta seguir con 10 mg al día.', VUELVE(3)]],
  rosuvastatina: ['Rosuvastatina', 'Suspender o bajar a 10 mg', C_AMBAR, ['Reiniciar al día siguiente de la última dosis.']],
  pravastatina: ['Pravastatina', 'Seguir igual', C_VERDE, []],
  amlodipino: ['Amlodipino', 'Mitad de la dosis por 8 días', C_AMBAR, ['Vigilar presión y edema.']],
  verapamilo: ['Verapamilo o diltiazem', 'Bajar o pausar', C_AMBAR, ['Vigilar presión y pulso.', VUELVE(3)]],
  metoprolol: ['Betabloqueador', 'Seguir igual', C_VERDE, ['Con labetalol, vigilar la presión en casa.']],
  ieca: ['IECA', 'Seguir igual', C_VERDE, ['Con valsartán, vigilar la presión.']],
  digoxina: ['Digoxina', 'Pausar, o bajar con niveles', C_ROJO, ['Sube a niveles tóxicos, más con riñón malo.']],
  amiodarona: ['Amiodarona, flecainida o propafenona', 'Contraindicado, usar otro antiviral', C_ROJO, ['Arritmias graves. La amiodarona dura unos 100 días: suspenderla no basta.']],
  sildenafil: ['Sildenafil o tadalafil para hipertensión pulmonar', 'Contraindicado, usar otro antiviral', C_ROJO, ['Hipotensión.']],
  colchicina: ['Colchicina', 'Suspender', C_ROJO, ['Se acumula. Con falla renal es peor.']],
  tacrolimus: ['Tacrolimus, ciclosporina o sirolimus', 'No recomendado, usar otro antiviral', C_ROJO, ['Llamar al equipo de trasplante antes de dar nada.']],
  dexametasona: ['Dexametasona', 'Mitad de la dosis', C_AMBAR, ['Dosis completa otra vez a los 3 días de terminar.', 'La prednisolona es una alternativa.']]
};
export function ritonavirCurso(v) {
  if (!Object.hasOwn(RITONAVIR, v.farmaco || '')) return null;
  const [nombre, titulo, color, detalle] = RITONAVIR[v.farmaco];
  return R(v.farmaco, `${nombre}: ${titulo.charAt(0).toLowerCase()}${titulo.slice(1)}`, color, [...detalle, 'El efecto del ritonavir dura unos 3 días más que el tratamiento.'], { consejo: titulo });
}

/* ---------- Descriptores ---------- */
const n = (name, id, label, placeholder, row, step = '1') => ({ name, id, type: 'number', label, placeholder, step, min: '0', required: false, ...(row ? { row } : {}) });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs, row) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))], ...(row ? { row } : {}) });
const deTabla = t => Object.entries(t).map(([k, f]) => [k, Array.isArray(f) ? f[0] : f]);
const alfabetica = xs => [...xs].sort((a, b) => a[1].localeCompare(b[1], 'es'));

export const calculators = [
  {
    key: 'interaccionPar', title: '¿Se pueden dar juntos?', accent: C_ROJO,
    subtitle: 'Dos fármacos frecuentes: riesgo y qué hacer',
    incompleteMsg: 'Elige los dos fármacos.',
    fields: [sel('a', 'inf-p-a', 'Primer fármaco', alfabetica(deTabla(FARMACOS))), sel('b', 'inf-p-b', 'Segundo fármaco', alfabetica(deTabla(FARMACOS)))],
    compute: v => interaccionPar(v),
    format: r => formatear(r, 'Lista corta de pares de alto riesgo. No sustituye a un comprobador de interacciones.'),
    fragment: r => r.titulo
  },
  {
    key: 'warfarinaNuevo', title: 'Warfarina y fármaco nuevo', accent: C_AMBAR,
    subtitle: 'Cuánto mover la dosis',
    incompleteMsg: 'Elige el fármaco que vas a añadir.',
    fields: [sel('farmaco', 'inf-w-far', 'Fármaco nuevo', alfabetica(deTabla(WARFARINA))), n('inr', 'inf-w-inr', 'INR de hoy (opcional)', 'ej. 2,6', null, '0.1'), chk('sangra', 'inf-w-san', 'Está sangrando')],
    compute: v => warfarinaNuevo(v),
    format: r => formatear(r, 'Mar 2022 y Vega 2023. Los porcentajes son un punto de partida: manda el INR.'),
    fragment: r => `Warfarina. ${r.titulo}`
  },
  {
    key: 'acodNuevo', title: 'Anticoagulante directo y fármaco nuevo', accent: C_AZUL,
    subtitle: 'Seguir, ajustar o cambiar',
    incompleteMsg: 'Elige el anticoagulante, el fármaco nuevo y escribe la depuración.',
    fields: [
      sel('acod', 'inf-d-aco', 'Anticoagulante', [['apixaban', 'Apixabán'], ['rivaroxaban', 'Rivaroxabán'], ['dabigatran', 'Dabigatrán'], ['edoxaban', 'Edoxabán']]),
      sel('farmaco', 'inf-d-far', 'Fármaco nuevo', deTabla(ACOD_FARMACOS)), n('crcl', 'inf-d-crc', 'Depuración (mL/min)', 'ej. 62'), chk('otro', 'inf-d-otr', 'Ya toma otro inhibidor (azol, macrólido, verapamilo, amiodarona)')
    ],
    compute: v => acodNuevo(v),
    format: r => formatear(r, 'Mar 2022 y Ferri 2022. La dosis base está en «Fibrilación Auricular».'),
    fragment: r => r.titulo
  },
  {
    key: 'riesgoQt', title: 'QT: ¿necesita electrocardiograma?', accent: C_MORADO,
    subtitle: 'Antes de dar un fármaco que lo alarga',
    incompleteMsg: 'Elige el tipo de fármaco. Si escribes el QTc, elige también el sexo.',
    fields: [
      sel('farmaco', 'inf-q-far', 'Fármaco que vas a dar', [['alto', 'Riesgo alto: haloperidol, amiodarona, sotalol'], ['algun', 'Algún riesgo: ondansetrón, citalopram, quinolona, macrólido, metadona']]),
      n('qtc', 'inf-q-qtc', 'QTc (ms), si lo tienes', 'ej. 445', 'a'), sel('sexo', 'inf-q-sex', 'Sexo', [['f', 'Mujer'], ['m', 'Hombre']], 'a'),
      chk('edad', 'inf-q-eda', 'Más de 65 años'), chk('corazon', 'inf-q-cor', 'Insuficiencia cardiaca, infarto o hipertrofia'), chk('iones', 'inf-q-ion', 'Potasio, magnesio o calcio bajo'), chk('lento', 'inf-q-len', 'Bradicardia'),
      chk('organo', 'inf-q-org', 'Riñón o hígado enfermo'), chk('otro', 'inf-q-otr', 'Ya toma otro que alarga el QT'), chk('congenito', 'inf-q-con', 'QT largo congénito'), chk('sintomas', 'inf-q-sin', 'Síncope, palpitaciones o mareo')
    ],
    compute: v => riesgoQt(v),
    format: r => formatear(r, 'Algoritmo de Khatib 2021. El diagnóstico de QT largo congénito está en «Arritmias».'),
    fragment: r => `QT: ${r.titulo.charAt(0).toLowerCase()}${r.titulo.slice(1)}`
  },
  {
    key: 'ritonavirCurso', title: 'Ritonavir por 5 días', accent: C_VERDE,
    subtitle: 'Nirmatrelvir con ritonavir: qué pausar',
    incompleteMsg: 'Elige el fármaco que ya toma.',
    fields: [sel('farmaco', 'inf-r-far', 'Fármaco que ya toma', alfabetica(deTabla(RITONAVIR)))],
    compute: v => ritonavirCurso(v),
    format: r => formatear(r, 'Abraham 2022 (JACC). Solo para el curso corto de covid, no para el tratamiento del VIH.'),
    fragment: r => `Con ritonavir. ${r.titulo}`
  }
];

export default { calculators };
