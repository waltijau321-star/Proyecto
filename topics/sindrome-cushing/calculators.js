// topics/sindrome-cushing/calculators.js - prueba inicial (elegir y leer) y origen según la ACTH.
// Fuentes (los números son los de bibliografia[] en content.js):
//   Prueba según la persona y cortes: [1] y [3]; embarazo: [1] y [14].   ACTH: cortes de [4], en pg/mL y pmol/L.   Tamaño de la lesión: [3].
// Ninguna es una escala validada: ordenan lo que piden las guías.

const C_ROJO = '#8c2e3a';
const C_NARANJA = '#a8562a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<span style="color:${r.color};">&#9679;</span> <strong style="color:var(--ink);font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle, ...extra });
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;

/* ---------- Prueba inicial ---------- */

const NOMBRE = { dex: 'dexametasona 1 mg', saliva: 'cortisol salival nocturno', orina: 'cortisol en orina de 24 horas' };
const ELEGIR = {
  ninguna: ['Cualquiera de las tres sirve', 'Dexametasona 1 mg, cortisol salival nocturno u orina de 24 horas.'],
  estrogenos: ['Saliva u orina', 'Los estrógenos orales dan falso positivo con dexametasona en la mitad. Para usarla, 6 semanas sin ellos.'],
  inductor: ['Saliva u orina', 'Fenitoína, carbamazepina, fenobarbital y rifampicina destruyen la dexametasona. La carbamazepina puede elevar falsamente el de orina.'],
  renal: ['Dexametasona 1 mg', 'La orina sale falsamente baja con depuración menor de 60 mL/min.'],
  nocturno: ['Dexametasona 1 mg', 'La saliva supone un horario de sueño normal.'],
  embarazo: ['Orina de 24 horas', 'No usar dexametasona. La saliva requiere límites propios del trimestre.'],
  adenoma: ['Dexametasona 1 mg', 'Es la que mejor detecta la secreción autónoma del adenoma suprarrenal.'],
  ciclico: ['Orina o saliva, repetidas', 'Tomar la muestra cuando haya síntomas. La dexametasona puede salir normal entre episodios.']
};
export function pruebaCushing(v) {
  const s = ELEGIR[v.sit];
  if (!s || !['ninguna', 'dex', 'saliva', 'orina'].includes(v.prueba)) return null;
  if (v.corticoides) return R('fuera', 'Primero: corticoides', C_AMBAR, ['Las pruebas de exceso no se interpretan mientras los usa.', 'Pedir cortisol de la mañana y ACTH: bajos apuntan a que vienen de fuera.', 'No suspender de golpe si lleva más de 3 a 4 semanas.']);
  if (v.prueba === 'ninguna') return R('elegir', 'Prueba sugerida: ' + s[0].charAt(0).toLowerCase() + s[0].slice(1), C_AZUL, [s[1], 'Saliva y orina: al menos dos muestras. Dexametasona: una sola noche.']);
  if (v.prueba === 'dex' && v.sit === 'embarazo') return R('noSirve', 'No usar dexametasona en el embarazo', C_NARANJA, ['El embarazo frena la supresión y da falsos positivos.', 'Pedir cortisol en orina de 24 horas.']);
  if (v.prueba === 'saliva' && v.sit === 'nocturno') return R('noSirve', 'La saliva no es confiable aquí', C_NARANJA, ['Trabaja de noche: su cortisol no baja a la hora esperada.', 'Pedir dexametasona 1 mg.']);
  if (v.prueba === 'saliva' && v.sit === 'embarazo') return R('noSirve', 'Leer con el límite de su trimestre', C_NARANJA, ['El límite habitual da falsos positivos.', 'Si el laboratorio no lo tiene: orina de 24 horas.']);
  const dex = v.prueba === 'dex', x = dex ? v.cortisol : v.veces;
  if (!num(x) || (dex && !['ug', 'nmol'].includes(v.unidad)) || x > (dex ? (v.unidad === 'ug' ? 150 : 4200) : 500)) return null;
  if (!['no', 'alta', 'normal'].includes(v.otra)) return null;
  const corte = dex ? (v.unidad === 'ug' ? 1.8 : 50) : (v.sit === 'embarazo' ? 3 : 1);
  const alta = x > corte, d = [];
  if (alta && dex && (v.sit === 'estrogenos' || v.sit === 'inductor')) return R('falso', 'Alterada, pero puede ser falsa', C_AMBAR, [s[1], 'Confirmar con saliva u orina antes de seguir.'], { alta });
  if (alta && dex && v.sit === 'renal') return R('falso', 'Alterada, pero no confirma', C_AMBAR, ['Con enfermedad renal avanzada, solo una dexametasona normal ayuda: descarta.', 'Valorar cortisol salival o a medianoche, con endocrinología.'], { alta });
  if (!alta && v.prueba === 'orina' && v.sit === 'renal') return R('noDescarta', 'Normal, pero no descarta', C_AMBAR, [s[1], 'Pedir dexametasona 1 mg.'], { alta });
  if (v.prueba === 'orina') d.push('Comprobar creatinina y volumen: incompleta engaña hacia abajo; más de 5 litros, hacia arriba.');
  if (v.sit === 'embarazo') d.push('En el segundo y tercer trimestre se toma como alterado más de 3 veces el límite.');
  if (v.prueba !== 'dex') d.push('Debe repetirse en al menos dos muestras.');
  if (alta && v.otra === 'alta') return R('confirmado', 'Dos pruebas distintas alteradas', C_ROJO, ['Con clínica compatible, hay exceso de cortisol.', 'Siguiente paso: ACTH. La imagen va después.', 'Si la alteración es leve: depresión, alcohol, obesidad grave y diabetes también lo hacen.', ...d], { alta });
  if (alta) return R('repetir', v.otra === 'normal' ? 'No concuerdan: repetir' : 'Alterada: falta una prueba distinta', C_NARANJA, [v.otra === 'normal' ? 'Repetir ambas y revisar fármacos, técnica y causas de seudo-Cushing.' : 'Sugerida: ' + (dex ? NOMBRE.saliva + ' o ' + NOMBRE.orina : v.sit === 'embarazo' ? 'repetir la orina y valorar saliva con límites del trimestre' : NOMBRE.dex) + '.', 'Todavía no pedir ACTH ni resonancia.', ...d], { alta });
  if (v.otra === 'alta') return R('repetir', 'No concuerdan: repetir', C_NARANJA, ['Repetir ambas y revisar fármacos, técnica y causas de seudo-Cushing.', ...d], { alta });
  if (v.sit === 'ciclico') return R('noDescarta', 'Normal, pero no descarta', C_AMBAR, ['Entre episodios todo puede salir normal.', 'Repetir en el momento de los síntomas.', ...d], { alta });
  return R('normal', 'Cushing poco probable', C_VERDE, ['Si la sospecha es baja: volver a valorar en 6 meses si algo avanza.', 'Si la sospecha es alta: hacer otra prueba distinta.', ...d], { alta });
}

/* ---------- ACTH ---------- */

export const CORTE_ACTH = { pg: [10, 20], pmol: [2.2, 4.4] };
export function origenCushing(v) {
  if (!['si', 'no', 'bajo'].includes(v.exceso)) return null;
  if (v.exceso === 'no') return R('antes', 'Todavía no toca la ACTH', C_AMBAR, ['Primero, dos pruebas distintas de exceso.', 'Sin exceso confirmado, la cifra confunde.']);
  const c = CORTE_ACTH[v.unidad];
  if (!c || !num(v.acth) || v.acth > (v.unidad === 'pg' ? 5000 : 1100)) return null;
  const baja = v.acth < c[0], alta = v.acth > c[1];
  if (v.exceso === 'bajo') return baja ? R('fuera', 'Los dos bajos: corticoide de fuera', C_AMBAR, ['Revisar pastillas, cremas, inyecciones y suplementos.', 'El eje está apagado: no suspender de golpe.', 'Si no aparece, detección por espectrometría de masas.']) : R('incongruente', 'No concuerda', C_NARANJA, ['Cortisol bajo sin ACTH baja no es Cushing activo.', 'Repetir la toma y pensar en insuficiencia suprarrenal.']);
  if (v.embarazo && !alta) return R('embarazo', 'En el embarazo no se puede separar con la ACTH', C_AMBAR, ['Puede no bajar aunque la causa sea suprarrenal, que es la más común.', 'Imagen suprarrenal sin radiación y equipo con experiencia.']);
  if (baja) return R('suprarrenal', 'Viene de la suprarrenal', C_NARANJA, ['Tomografía de suprarrenales sin contraste.', 'Densidad mayor de 20 unidades o 4 cm y heterogénea: riesgo de cáncer.', 'Metanefrinas antes de operar si no parece un adenoma típico.']);
  if (!alta) return R('gris', 'Zona intermedia: repetir', C_AMBAR, ['Repetir ACTH y cortisol en la misma toma.', 'Considerar imagen de suprarrenales.', 'No decidir cirugía con esta cifra.']);
  const d = [...(v.embarazo ? ['En el embarazo, una ACTH así no descarta causa suprarrenal.'] : []), ...(v.rapido ? ['Avance rápido o potasio bajo: buscar ACTH ectópica con tomografía de cuello a pelvis.'] : [])];
  if (v.lesion === 'nd') return R('dependiente', 'Depende de la ACTH: hipófisis o ectópica', C_AZUL, ['Resonancia de hipófisis.', ...d]);
  const petro = v.embarazo ? 'El cateterismo de senos petrosos no se recomienda en el embarazo.' : null;
  if (v.lesion === 'grande') return R('hipofisis', v.rapido ? 'Lesión grande, pero el cuadro no encaja del todo' : 'Probable enfermedad de Cushing', v.rapido ? C_NARANJA : C_AZUL, ['Lesión de 10 mm o más con pruebas dinámicas concordantes: no necesita cateterismo.', ...d, 'Neurocirujano con experiencia en hipófisis.']);
  if (v.lesion === 'media') return R('petrosos', petro ? 'Lesión intermedia: decidir en equipo' : 'Lesión intermedia: considerar senos petrosos', C_NARANJA, [petro || 'De 6 a 9 mm: la mayoría de los expertos pide el cateterismo.', ...d]);
  if (v.lesion === 'chica') return R('petrosos', petro ? 'Sin lesión clara: decidir en equipo' : 'Falta el cateterismo de senos petrosos', C_NARANJA, [petro || 'Lesión menor de 6 mm o resonancia normal: no basta para operar.', ...(petro ? [] : ['Hacerlo con el cortisol alto. Mayor de 2 en reposo o de 3 tras estímulo: hipófisis.']), ...d]);
  return null;
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options], required: false });
const n = (name, id, label, placeholder, row = null, step = '1') => ({ name, id, type: 'number', label, placeholder, min: 0, step, required: false, ...(row ? { row } : {}) });

export const calculators = [
  {
    key: 'pruebaCushing', title: 'Cushing: elegir y leer la prueba', accent: C_AZUL,
    subtitle: 'Adulto estable con sospecha de exceso de cortisol',
    incompleteMsg: 'Elige la situación y la prueba. Si ya hay resultado, escríbelo: dexametasona con su unidad, saliva u orina en veces el límite.',
    fields: [
      chk('corticoides', 'cup-cor', 'Usa corticoides por cualquier vía, o un suplemento dudoso'),
      sel('sit', 'cup-sit', '¿Algo que cambie la prueba?', [{ value: 'ninguna', label: 'Nada' }, { value: 'estrogenos', label: 'Estrógenos orales' }, { value: 'inductor', label: 'Antiepiléptico o rifampicina' }, { value: 'renal', label: 'Depuración menor de 60 mL/min' }, { value: 'nocturno', label: 'Trabaja de noche' }, { value: 'embarazo', label: 'Embarazo' }, { value: 'adenoma', label: 'Adenoma suprarrenal' }, { value: 'ciclico', label: 'Síntomas que van y vienen' }]),
      sel('prueba', 'cup-pru', '¿Qué prueba tienes?', [{ value: 'ninguna', label: 'Ninguna: ayúdame a elegir' }, { value: 'dex', label: 'Dexametasona 1 mg' }, { value: 'saliva', label: 'Cortisol salival nocturno' }, { value: 'orina', label: 'Cortisol en orina de 24 h' }]),
      n('cortisol', 'cup-ctl', 'Cortisol tras dexametasona', '1.2', 'cup1', '0.1'),
      sel('unidad', 'cup-uni', 'Unidad', [{ value: 'ug', label: 'µg/dL' }, { value: 'nmol', label: 'nmol/L' }]),
      n('veces', 'cup-vec', 'Saliva u orina: veces el límite', '2.5', null, '0.1'),
      sel('otra', 'cup-otr', '¿Otra prueba distinta?', [{ value: 'no', label: 'No se ha hecho' }, { value: 'alta', label: 'Sí, alterada' }, { value: 'normal', label: 'Sí, normal' }])
    ],
    compute: v => pruebaCushing(v),
    format: r => formatear(r, 'Endocrine Society 2008 y consenso de 2021. Los límites de saliva y orina son los de cada laboratorio. Si está grave, no esperar.'),
    fragment: r => r.titulo
  },
  {
    key: 'origenCushing', title: 'Cushing: ¿de dónde viene?', accent: C_ROJO,
    subtitle: 'ACTH y resonancia, con el exceso ya confirmado',
    incompleteMsg: 'Di si el exceso está confirmado y escribe la ACTH con su unidad.',
    fields: [
      sel('exceso', 'cuo-exc', '¿Exceso de cortisol confirmado?', [{ value: 'si', label: 'Sí, con dos pruebas distintas' }, { value: 'no', label: 'Todavía no' }, { value: 'bajo', label: 'Aspecto de Cushing con cortisol bajo' }]),
      n('acth', 'cuo-act', 'ACTH de la mañana', '45', 'cuo1', '0.1'),
      sel('unidad', 'cuo-uni', 'Unidad', [{ value: 'pg', label: 'pg/mL' }, { value: 'pmol', label: 'pmol/L' }]),
      sel('lesion', 'cuo-les', 'Resonancia de hipófisis', [{ value: 'nd', label: 'No se ha hecho' }, { value: 'grande', label: 'Lesión de 10 mm o más' }, { value: 'media', label: 'Lesión de 6 a 9 mm' }, { value: 'chica', label: 'Menor de 6 mm o sin lesión' }]),
      chk('rapido', 'cuo-rap', 'Avance en semanas, pérdida de peso o potasio bajo'),
      chk('embarazo', 'cuo-emb', 'Embarazo')
    ],
    compute: v => origenCushing(v),
    format: r => formatear(r, 'Savas y colaboradores, 2022, y consenso de 2021. Los cortes de ACTH varían según el método.'),
    fragment: r => r.titulo
  }
];
