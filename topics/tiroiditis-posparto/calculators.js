// topics/tiroiditis-posparto/calculators.js - fase, Graves o tiroiditis, a quién vigilar, levotiroxina tras el parto, retiro y lactancia.
// Números: ver bibliografia[] de content.js.
//   tipFase: [1], [2] recomendación 97 y comentario, [12] y [13]. tipGraves: [2] secciones de diagnóstico y T4, y [6]. tipRiesgo: [4] tabla 1 y [9].
//   tipLevoPost: [5] tabla 1, [7] y [11]. tipRetiro: [1] y [3]. tipLactancia: [1], [2], [6] y [14].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));
const revisa = (titulo, d) => ({ titulo, color: C_AMBAR, detalle: [d] });

// [título, conducta, color]
const LACTANCIA = {
  prop: ['Propranolol: sí', ['Pasa muy poco a la leche. El bebé no necesita vigilancia especial.', '10 a 20 mg cada 8 horas, y ajustar a los síntomas.', 'Preguntar antes por asma.'], C_VERDE],
  meto: ['Metoprolol: sí', ['Pasa muy poco a la leche. El bebé no necesita vigilancia especial.'], C_VERDE],
  aten: ['Atenolol: no', ['Se acumula en la leche y en el recién nacido.', 'Cambiar a propranolol o metoprolol.'], C_ROJO],
  levo: ['Levotiroxina: sí', ['Lactar es una razón más para tratar la fase de hormona baja.', 'Separarla 4 horas del hierro y del calcio.'], C_VERDE],
  meti: ['Metimazol: solo si es Graves', ['Hasta 20 mg al día, en tomas divididas y después de dar pecho.', 'En la tiroiditis no sirve: no hay producción que frenar.'], C_AMBAR],
  ptu: ['Propiltiouracilo: solo si es Graves', ['Pasa menos a la leche que el metimazol.', 'Máximo al día: 250 mg según la guía europea y 450 mg según la americana.', 'En la tiroiditis no sirve.'], C_AMBAR],
  doppler: ['Ultrasonido Doppler: sí', ['Sin radiación. Mucho flujo sugiere Graves; poco flujo, tiroiditis.'], C_VERDE],
  tc: ['Gammagrafía con tecnecio: solo si no hay otra forma', ['Sacar y desechar la leche. Una fuente pide 24 horas y otra 3 días: usar 3 días.', 'Antes: anticuerpos contra el receptor de TSH y Doppler.'], C_AMBAR],
  i123: ['Captación con yodo 123: solo si no hay otra forma', ['Sacar y desechar la leche. Una fuente pide 3 a 4 días y otra 5: usar 5 días.', 'Antes: anticuerpos contra el receptor de TSH y Doppler.'], C_AMBAR],
  i131: ['Yodo 131: no mientras lacta', ['Suspender la lactancia al menos 6 semanas antes; mejor 3 meses.', 'Después del tratamiento no se reanuda la lactancia de ese bebé.'], C_ROJO]
};

export const calculators = [
  {
    key: 'tipFase',
    title: 'TSH alterada después del parto: ¿qué fase es?',
    accent: '#3d6a7a',
    subtitle: 'Primer año después de un parto o una pérdida',
    fields: [
      { name: 'tsh', id: 'tipFaseTsh', label: 'TSH (mUI/L)', type: 'number', min: 0, max: 500, step: 0.01, placeholder: 'ej. 0.05', row: 'r1' },
      { name: 't4', id: 'tipFaseT4', label: 'T4 libre', type: 'select', options: ops([['', 'Elegir'], ['b', 'Baja'], ['n', 'Normal'], ['a', 'Alta']]), row: 'r1' },
      { name: 'mes', id: 'tipFaseMes', label: 'Meses desde el parto o la pérdida', type: 'number', min: 0, max: 36, step: 0.5, placeholder: 'meses' },
      { name: 'dol', id: 'tipFaseDol', label: 'Le duele la tiroides al tocarla', type: 'checkbox' },
      { name: 'trab', id: 'tipFaseTrab', label: 'Anticuerpos contra el receptor de TSH positivos, ojos saltones o soplo tiroideo', type: 'checkbox' },
      { name: 'hip', id: 'tipFaseHip', label: 'Hemorragia grave en el parto, sin leche, cefalea intensa o visión alterada', type: 'checkbox' },
      { name: 'sin', id: 'tipFaseSin', label: 'Tiene síntomas, lacta o busca otro embarazo', type: 'checkbox' }
    ],
    compute: v => {
      const tsh = num(v.tsh), mes = num(v.mes), t4 = v.t4;
      if (tsh == null || !t4) return null;
      if (tsh < 0 || tsh > 500) return revisa('Revisa la TSH', 'Se espera un número entre 0 y 500 mUI/L.');
      if (mes != null && (mes < 0 || mes > 36)) return revisa('Revisa los meses', 'Se espera un número entre 0 y 36.');
      const tarde = mes != null && mes > 12 ? ['Pasó más de 1 año: ya no encaja como tiroiditis posparto nueva. Pensar en Hashimoto o Graves.'] : [];
      const con = (titulo, color, d) => ({ titulo, color, detalle: [...d, ...tarde] });
      if (t4 === 'b' && tsh <= 4) {
        if (v.hip) return con('Descartar falla de la hipófisis hoy', C_ROJO, ['Cortisol y sodio antes de dar levotiroxina: sin cortisol, la levotiroxina puede causar una crisis suprarrenal.', 'Glucosa, prolactina y resonancia de hipófisis, según el caso.', 'Endocrinología hoy.']);
        return con('T4 baja sin TSH alta: transición o hipófisis', C_AMBAR, ['En la tiroiditis, la TSH tarda en subir después de la fase de hormona alta.', 'Medir cortisol y repetir TSH y T4 libre en 1 semana.', 'Si la TSH sube, es de la tiroides. Si sigue baja o normal, estudiar la hipófisis.']);
      }
      if (v.dol) return con('Con dolor no es tiroiditis posparto', C_AMBAR, ['La tiroiditis posparto no duele.', 'Pensar en tiroiditis subaguda: velocidad de sedimentación alta.', 'Con fiebre y piel roja: absceso. Hospital el mismo día.']);
      if (tsh < 0.4) {
        if (v.trab) return con('Graves es lo más probable', C_ROJO, ['Referir a endocrinología. Aquí sí sirven los antitiroideos.', 'Un anticuerpo apenas positivo también se ve en la tiroiditis: comparar con la otra calculadora.']);
        const g = mes != null && mes > 6.5 ? ['Empezar después de los 6 meses y medio sugiere Graves: pedir anticuerpos contra el receptor de TSH.'] : ['Antes de decidir: anticuerpos contra el receptor de TSH.'];
        if (t4 === 'a') return con('Fase de hormona alta', C_AMBAR, ['Propranolol 10 a 20 mg cada 8 horas si tiene síntomas. Sin antitiroideos.', ...g, 'Repetir TSH y T4 libre en 4 a 8 semanas: puede seguir la fase de hormona baja.']);
        return con('Fase de hormona alta, forma leve', C_AZUL, ['Casi siempre basta con vigilar.', ...g, 'Repetir TSH y T4 libre en 4 a 8 semanas.']);
      }
      if (tsh <= 4) return t4 === 'n' ? con('Función normal por ahora', C_VERDE, ['Si tiene riesgo alto o síntomas, repetir: la fase de hormona baja puede llegar hasta el mes 12.', 'Si los síntomas siguen, buscar anemia, depresión y falta de sueño.']) : con('Resultado que no encaja', C_AMBAR, ['T4 alta con TSH normal: repetir en otro laboratorio y preguntar por suplementos.', 'Si se confirma, endocrinología.']);
      if (t4 === 'a') return con('Resultado que no encaja', C_AMBAR, ['T4 alta con TSH alta no corresponde a tiroiditis.', 'Repetir y referir a endocrinología.']);
      if (t4 === 'b') return con('Fase de hormona baja', C_ROJO, ['Levotiroxina si tiene síntomas, lacta, busca embarazo o la TSH es mayor de 10.', 'TSH cada 4 a 8 semanas.', 'No es para siempre: planear el intento de retiro.']);
      if (tsh > 10 || v.sin) return con('Fase de hormona baja, forma leve: conviene tratar', C_AMBAR, ['Razón: TSH mayor de 10, síntomas, lactancia o deseo de embarazo.', 'Levotiroxina a dosis baja y TSH cada 4 a 8 semanas.']);
      return con('Fase de hormona baja, forma leve: vigilar', C_AZUL, ['Sin síntomas, sin lactancia, sin planes de embarazo y TSH de 10 o menos.', 'Repetir TSH y T4 libre en 4 a 8 semanas.']);
    },
    format: r => formatear(r, 'Revisión de la AAFP de 2021, guía americana de 2016 y dos casos publicados. Usa límites de TSH de 0.4 a 4: si su laboratorio da otros, valen los de su laboratorio.')
  },
  {
    key: 'tipGraves',
    title: '¿Graves o tiroiditis posparto?',
    accent: '#8c2e3a',
    subtitle: 'Solo con TSH baja y T3 o T4 altas',
    fields: [
      { name: 'mes', id: 'tipGravesMes', label: 'Inicio después del parto', type: 'select', options: ops([['', 'Elegir'], ['3', '3 meses o menos'], ['6', 'Entre 3 y 6 meses y medio'], ['7', 'Más de 6 meses y medio']]) },
      { name: 'trab', id: 'tipGravesTrab', label: 'Anticuerpos contra el receptor de TSH', type: 'select', options: ops([['', 'Sin resultado'], ['n', 'Negativos'], ['b', 'Apenas positivos'], ['p', 'Claramente positivos']]) },
      { name: 't3', id: 'tipGravesT3', label: 'T3 total (ng/dL)', type: 'number', min: 20, max: 1200, step: 1, placeholder: 'ej. 200', row: 'r1' },
      { name: 't4', id: 'tipGravesT4', label: 'T4 total (µg/dL)', type: 'number', min: 1, max: 50, step: 0.1, placeholder: 'ej. 14', row: 'r1' },
      { name: 'dop', id: 'tipGravesDop', label: 'Flujo en el Doppler', type: 'select', options: ops([['', 'Sin estudio'], ['b', 'Bajo'], ['a', 'Alto']]) },
      { name: 'ojo', id: 'tipGravesOjo', label: 'Ojos saltones o soplo sobre la tiroides', type: 'checkbox' },
      { name: 'dur', id: 'tipGravesDur', label: 'Lleva más de 3 meses con hormona alta', type: 'checkbox' }
    ],
    compute: v => {
      const t3 = num(v.t3), t4 = num(v.t4);
      if ((t3 != null && (t3 < 20 || t3 > 1200)) || (t4 != null && (t4 < 1 || t4 > 50))) return revisa('Revisa T3 y T4', 'Se esperan hormonas totales: T3 en ng/dL (20 a 1200) y T4 en µg/dL (1 a 50).');
      const g = [], t = [];
      if (v.mes === '7') g.push('inicio tardío'); if (v.mes === '3') t.push('inicio en los primeros 3 meses');
      const rz = t3 != null && t4 != null ? t3 / t4 : null;
      if (rz != null) { if (rz > 20) g.push(`razón T3/T4 de ${rz.toFixed(1)}`); else if (rz < 20) t.push(`razón T3/T4 de ${rz.toFixed(1)}`); }
      if (v.dop === 'a') g.push('flujo alto'); if (v.dop === 'b') t.push('flujo bajo');
      if (v.dur) g.push('más de 3 meses de duración');
      if (v.trab === 'n') t.push('anticuerpos negativos');
      if (!g.length && !t.length && !v.ojo && !v.trab) return null;
      const datos = [];
      if (g.length) datos.push('<strong>A favor de Graves:</strong> ' + g.join(', ') + '.');
      if (t.length) datos.push('<strong>A favor de tiroiditis:</strong> ' + t.join(', ') + '.');
      if (v.ojo) return { titulo: 'Es Graves', color: C_ROJO, detalle: ['Los ojos saltones y el soplo no se ven en la tiroiditis posparto.', ...datos, 'Endocrinología. Metimazol es compatible con lactar.'] };
      if (v.trab === 'p') return { titulo: 'Graves es lo más probable', color: C_ROJO, detalle: ['Anticuerpos claramente positivos.', ...datos, 'Endocrinología. Metimazol es compatible con lactar.'] };
      if (g.length > t.length) return { titulo: 'Más datos a favor de Graves', color: C_AMBAR, detalle: [...datos, v.trab ? 'Endocrinología antes de dar tratamiento.' : 'Pedir anticuerpos contra el receptor de TSH antes de tratar.'] };
      if (t.length > g.length) return { titulo: 'Más datos a favor de tiroiditis', color: C_VERDE, detalle: [...datos, v.trab === 'n' ? 'Propranolol si tiene síntomas. Sin antitiroideos.' : 'Confirmar con anticuerpos contra el receptor de TSH.', 'Repetir TSH y T4 libre en 4 a 8 semanas.'] };
      return { titulo: 'No alcanza para distinguir', color: C_AMBAR, detalle: [...datos, 'Anticuerpos contra el receptor de TSH y Doppler. Mientras tanto, propranolol si tiene síntomas.', 'Repetir en 4 semanas: la tiroiditis baja sola.'] };
    },
    format: r => formatear(r, 'Guía americana de 2016 y revisión de 2019. No es un puntaje validado: solo ordena los datos.')
  },
  {
    key: 'tipRiesgo',
    title: '¿A quién vigilar la tiroides tras el parto?',
    accent: '#3f6b52',
    subtitle: 'En el embarazo o en la primera consulta después del parto',
    fields: [
      { name: 'sin', id: 'tipRiesgoSin', label: 'Depresión, poca leche o síntomas de tiroides', type: 'checkbox' },
      { name: 'pre', id: 'tipRiesgoPre', label: 'Ya tuvo tiroiditis posparto', type: 'checkbox' },
      { name: 'tpo', id: 'tipRiesgoTpo', label: 'Anticuerpos antiperoxidasa positivos', type: 'checkbox' },
      { name: 'aut', id: 'tipRiesgoAut', label: 'Ella tiene diabetes tipo 1, lupus u otra enfermedad autoinmune', type: 'checkbox' },
      { name: 'faa', id: 'tipRiesgoFaa', label: 'Familiar con enfermedad autoinmune que no es de tiroides', type: 'checkbox' },
      { name: 'fat', id: 'tipRiesgoFat', label: 'Familiar con enfermedad de la tiroides', type: 'checkbox' },
      { name: 'ok', id: 'tipRiesgoOk', label: 'Ya revisé toda la lista', type: 'checkbox' }
    ],
    compute: v => {
      const alguno = v.sin || v.pre || v.tpo || v.aut || v.faa || v.fat;
      if (!alguno && !v.ok) return null;
      const d = [];
      if (v.pre) d.push('Tiroiditis posparto previa: se repite entre 42 y 70 %, según la serie.');
      if (v.tpo) d.push('Antiperoxidasa positivos: la desarrolla de un tercio a la mitad.');
      if (v.aut && v.faa) d.push('Autoinmunidad en ella y en su familia: en una cohorte italiana la tuvieron 24 de 27.');
      const plan = 'TSH entre las semanas 6 y 12 después del parto. Si es normal, repetir a los 6 y 12 meses, o antes si hay síntomas.';
      if (v.sin) return { titulo: 'TSH y T4 libre hoy', color: C_ROJO, detalle: ['No esperar a la fecha programada.', ...d, 'Con depresión, tratar la depresión al mismo tiempo.'] };
      if (v.pre || v.tpo || (v.aut && v.faa)) return { titulo: 'Riesgo alto: vigilar', color: C_AMBAR, detalle: [...d, plan] };
      if (alguno) return { titulo: 'Riesgo intermedio: una TSH programada', color: C_AZUL, detalle: ['TSH entre las semanas 6 y 12 después del parto.', 'Explicarle los síntomas de las dos fases y que vuelva si aparecen.'] };
      return { titulo: 'Sin factores: no se busca de rutina', color: C_VERDE, detalle: ['En la cohorte italiana la tuvo cerca de 10 %, aun sin antecedentes.', 'Explicarle los síntomas. TSH si aparecen.'] };
    },
    format: r => formatear(r, 'Cohorte italiana de 2020 (412 mujeres) y revisión de 2024. No hay acuerdo entre guías sobre la búsqueda en mujeres sin síntomas.')
  },
  {
    key: 'tipLevoPost',
    title: 'Levotiroxina iniciada en el embarazo: ¿qué dosis tras el parto?',
    accent: '#8a6a2e',
    subtitle: 'Para el día del parto',
    fields: [
      { name: 'dx', id: 'tipLevoPostDx', label: 'Por qué la toma', type: 'select', options: ops([['', 'Elegir'], ['fra', 'Hipotiroidismo franco descubierto en el embarazo'], ['pos', 'Subclínico, con antiperoxidasa positivos'], ['neg', 'Subclínico, con antiperoxidasa negativos'], ['hip', 'Solo T4 baja, con TSH normal'], ['pre', 'Ya la tomaba antes del embarazo']]) },
      { name: 'dos', id: 'tipLevoPostDos', label: 'Dosis al final del embarazo (µg al día)', type: 'number', min: 12.5, max: 300, step: 12.5, placeholder: 'µg' }
    ],
    compute: v => {
      const d = num(v.dos);
      if (!v.dx) return null;
      if (v.dx === 'pre') return { titulo: 'Volver a la dosis de antes del embarazo', color: C_VERDE, detalle: ['Desde el día del parto.', 'TSH a las 6 semanas.'] };
      if (v.dx === 'hip') return { titulo: 'Suspender al nacer el bebé', color: C_VERDE, detalle: ['No necesita control programado, según el autor.'] };
      if (d == null) return null;
      if (d < 12.5 || d > 300) return revisa('Revisa la dosis', 'Se espera un número entre 12.5 y 300 µg al día.');
      const r = x => Math.round(x / 12.5) * 12.5;
      const control = 'TSH a las 6 semanas.';
      const vig = 'Puede tener además tiroiditis posparto: medir también si aparecen síntomas.';
      const otra = 'Alternativa: probar a suspender al nacer el bebé, con TSH a las 6 semanas. Las guías de 2025 y 2026 aconsejan intentarlo.';
      if (v.dx === 'fra') return { titulo: `Bajar a ${r(d * 2 / 3)} µg al día`, color: C_AMBAR, detalle: ['Dos tercios de la dosis final.', control, 'Lo más probable es que la necesite por más tiempo.', vig] };
      if (v.dx === 'pos' && d <= 12.5) return { titulo: 'Suspender al nacer el bebé', color: C_VERDE, detalle: ['La mitad de 12.5 µg no se puede dar en la práctica.', control, vig] };
      if (v.dx === 'pos') return { titulo: `Bajar a ${r(d / 2)} µg al día`, color: C_AMBAR, detalle: ['La mitad de la dosis final.', control, vig, otra] };
      if (d <= 25) return { titulo: 'Suspender al nacer el bebé', color: C_VERDE, detalle: [control + ' Repetir los anticuerpos.'] };
      const n = d <= 50 ? 25 : d <= 100 ? 50 : r(d / 2);
      return { titulo: `Bajar a ${n} µg al día`, color: C_AZUL, detalle: [control + ' Repetir los anticuerpos.', otra] };
    },
    format: r => formatear(r, 'Propuesta de un experto (2015), sin ensayos que la comparen. Editorial de 2026 sobre las guías británica y americana. La dosis se redondea a 12.5 µg.')
  },
  {
    key: 'tipRetiro',
    title: '¿Ya se puede retirar la levotiroxina?',
    accent: '#6b4a7a',
    subtitle: 'Tiroiditis posparto en tratamiento',
    fields: [
      { name: 'mes', id: 'tipRetiroMes', label: 'Meses desde el parto', type: 'number', min: 0, max: 120, step: 1, placeholder: 'meses', row: 'r1' },
      { name: 'tsh', id: 'tipRetiroTsh', label: 'TSH actual (mUI/L)', type: 'number', min: 0, max: 500, step: 0.01, placeholder: 'ej. 2', row: 'r1' },
      { name: 'emb', id: 'tipRetiroEmb', label: 'Está embarazada o busca embarazo', type: 'checkbox' },
      { name: 'lac', id: 'tipRetiroLac', label: 'Está lactando', type: 'checkbox' }
    ],
    compute: v => {
      const mes = num(v.mes), tsh = num(v.tsh);
      if (mes == null || tsh == null) return null;
      if (mes < 0 || mes > 120) return revisa('Revisa los meses', 'Se espera un número entre 0 y 120.');
      if (tsh < 0 || tsh > 500) return revisa('Revisa la TSH', 'Se espera un número entre 0 y 500 mUI/L.');
      if (v.emb) return { titulo: 'No retirar ahora', color: C_ROJO, detalle: ['Embarazo actual o cercano: mantener la TSH normal.', 'Volver a pensarlo después del siguiente parto.'] };
      if (tsh > 4) return { titulo: 'Todavía no: la TSH sigue alta con tratamiento', color: C_AMBAR, detalle: ['Revisar cómo la toma: en ayunas y a 4 horas del hierro y del calcio.', 'Ajustar la dosis y repetir TSH en 4 a 8 semanas.'] };
      if (v.lac) return { titulo: 'Esperar a que termine de lactar', color: C_AMBAR, detalle: ['La revisión de 2021 aconseja no reducir durante la lactancia.', 'TSH cada 4 a 8 semanas mientras se ajusta.'] };
      if (mes < 12) return { titulo: 'Todavía no: esperar a los 12 meses del parto', color: C_AZUL, detalle: ['La fase de hormona baja puede durar todo el primer año.', 'Otra referencia permite intentarlo de 6 a 12 meses después de iniciarla.'] };
      return { titulo: 'Es momento de intentarlo', color: C_VERDE, detalle: ['Bajar poco a poco, no de golpe.', 'TSH cada 4 a 8 semanas mientras baja.', 'Si la TSH sube: ya es permanente. Si queda normal: TSH cada año.'] };
    },
    format: r => formatear(r, 'Revisión de la AAFP de 2021 y cohorte danesa de 2026. En esa cohorte, la mitad de las tratadas seguía con levotiroxina después de 3 años, y quizá a muchas nunca se les intentó retirar.')
  },
  {
    key: 'tipLactancia',
    title: 'Tiroides y lactancia: fármaco o estudio',
    accent: '#2f6f73',
    subtitle: 'Antes de suspender la lactancia',
    fields: [
      { name: 'que', id: 'tipLactanciaQue', label: 'Fármaco o estudio', type: 'select', options: ops([['', 'Elegir'], ['prop', 'Propranolol'], ['meto', 'Metoprolol'], ['aten', 'Atenolol'], ['levo', 'Levotiroxina'], ['meti', 'Metimazol'], ['ptu', 'Propiltiouracilo'], ['doppler', 'Ultrasonido Doppler'], ['tc', 'Gammagrafía con tecnecio 99m'], ['i123', 'Captación con yodo 123'], ['i131', 'Yodo 131']]) }
    ],
    compute: v => { const x = LACTANCIA[v.que]; return x ? { titulo: x[0], detalle: x[1], color: x[2] } : null; },
    format: r => formatear(r, 'Guías americanas de 2014 y 2016, revisión europea de 2019 y AAFP de 2021. Esta última contraindica toda gammagrafía durante la lactancia.')
  }
];

export default { calculators };
