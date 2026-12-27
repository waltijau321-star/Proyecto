// topics/litiasis-obstructiva/calculators.js - Imagen en el cólico, paso del cálculo, retención, poliuria posobstructiva y orina de 24 horas.
// Números: ver bibliografia[] de content.js.
//   ltImagen: consenso [3]; la guía de Brasil añade las alarmas. ltPaso: porcentajes de [1], cortes de [2] y [4].
//   ltSonda: umbrales de [11]. ltPoliuria: definición de [4] y [5], reposición a la mitad de [5]. ltOrina: niveles de acción de [1].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));

export const calculators = [
  {
    key: 'ltImagen',
    title: '¿Qué imagen pido en el cólico?',
    accent: '#3d5a73',
    subtitle: 'Sospecha de cólico renal en adultos',
    fields: [
      { name: 'edad', id: 'ltImagenEdad', label: 'Edad (años)', type: 'number', min: 18, max: 110, step: 1, placeholder: 'p. ej. 35' },
      { name: 'previo', id: 'ltImagenPrevio', label: 'Ya tuvo cálculos', type: 'checkbox' },
      { name: 'atipico', id: 'ltImagenAtipico', label: 'Dolor poco típico', type: 'checkbox' },
      { name: 'dolor', id: 'ltImagenDolor', label: 'El dolor no cede con tratamiento', type: 'checkbox' },
      { name: 'alarma', id: 'ltImagenAlarma', label: 'Fiebre, riñón único o creatinina alta', type: 'checkbox' },
      { name: 'embarazo', id: 'ltImagenEmbarazo', label: 'Embarazo', type: 'checkbox' }
    ],
    compute: v => {
      const e = num(v.edad);
      if (e == null) return null;
      if (e < 18 || e > 115) return { titulo: 'Solo para adultos', color: C_AMBAR, detalle: ['En niños se empieza con ecografía.'] };
      if (v.embarazo) return { titulo: 'Ecografía', color: v.alarma ? C_ROJO : C_AZUL, detalle: ['La dilatación puede ser normal en el embarazo.', 'Si no aclara: resonancia. Tomografía de dosis baja solo si cambia la conducta.', ...(v.alarma ? ['Hay alarma: urología y obstetricia ahora.'] : [])] };
      if (v.alarma) return { titulo: 'Imagen inmediata', color: C_ROJO, detalle: ['Tomografía de dosis baja, o ecografía si es lo más rápido.', 'Llamar a urología sin esperar el informe: puede necesitar drenaje.'] };
      if (v.dolor || e >= 65) return { titulo: 'Tomografía de dosis baja', color: C_AMBAR, detalle: [v.dolor ? 'El dolor que no cede la justifica a cualquier edad.' : 'En mayores se pide aunque ya haya tenido cálculos.', ...(e >= 50 ? ['Ver también la aorta.'] : [])] };
      if (e >= 45) {
        if (v.previo && !v.atipico) return { titulo: 'Ecografía, o ninguna imagen', color: C_VERDE, detalle: ['Ya tuvo cálculos y el cuadro es típico.', 'Tomografía si no expulsa el cálculo.'] };
        return { titulo: 'Tomografía de dosis baja', color: C_AMBAR, detalle: [v.atipico ? 'El cuadro no es típico: buscar otras causas.' : 'Primer cólico en esta edad.', ...(e >= 50 ? ['Ver también la aorta.'] : [])] };
      }
      return { titulo: v.previo && !v.atipico ? 'Sin imagen, o ecografía' : 'Ecografía', color: C_VERDE, detalle: ['Joven y con dolor controlado: no necesita tomografía de entrada.', ...(v.atipico ? ['Si no hay dilatación, buscar otro diagnóstico y valorar tomografía.'] : []), 'Explicar que puede necesitarla si el cálculo no sale.'] };
    },
    format: r => formatear(r, 'Consenso de 2019, que votó casos de 35, 55 y 75 años. Los cortes de 45 y 65 años son una orientación propia para las edades intermedias. La guía de Arabia Saudita prefiere tomografía de entrada; la de Brasil, ecografía con radiografía.')
  },
  {
    key: 'ltPaso',
    title: '¿Pasará solo el cálculo?',
    accent: '#3f6b52',
    subtitle: 'Cálculo en el uréter',
    fields: [
      { name: 'mm', id: 'ltPasoMm', label: 'Tamaño (mm)', type: 'number', min: 1, max: 60, step: 0.5, placeholder: 'p. ej. 6', row: 'a' },
      { name: 'lugar', id: 'ltPasoLugar', label: 'Lugar', type: 'select', row: 'a', options: ops([['', 'Selecciona'], ['alto', 'Uréter alto'], ['medio', 'Uréter medio'], ['bajo', 'Uréter bajo']]) },
      { name: 'fiebre', id: 'ltPasoFiebre', label: 'Fiebre o datos de infección', type: 'checkbox' },
      { name: 'unico', id: 'ltPasoUnico', label: 'Riñón único, trasplante o los dos lados', type: 'checkbox' },
      { name: 'creat', id: 'ltPasoCreat', label: 'Creatinina que sube, potasio alto o no orina', type: 'checkbox' },
      { name: 'dolor', id: 'ltPasoDolor', label: 'Dolor que no cede', type: 'checkbox' },
      { name: 'semanas', id: 'ltPasoSemanas', label: 'Lleva más de 4 semanas', type: 'checkbox' }
    ],
    compute: v => {
      const m = num(v.mm);
      if (m == null || m <= 0 || !v.lugar) return null;
      if (m > 60) return { titulo: 'Revisa el tamaño', color: C_AMBAR, detalle: ['Va en milímetros.'] };
      if (v.fiebre) return { titulo: 'Drenar hoy', color: C_ROJO, detalle: ['Cultivos y antibiótico ya, y llamar a urología al mismo tiempo.', 'Doble J o nefrostomía, lo que se consiga antes.', 'El cálculo se trata después de curar la infección.'] };
      if (v.unico || v.creat) return { titulo: 'Urología hoy: valorar drenaje', color: C_ROJO, detalle: ['No hay margen para esperar, sin importar el tamaño.', 'Medir potasio y suspender AINE.'] };
      const p = m < 5 ? 'Menor de 5 mm: sale solo hasta en 80 %.' : m > 7 ? `Mayor de 7 mm en ese lugar: sale solo en ${{ alto: 25, medio: 45, bajo: 70 }[v.lugar]} %.` : 'De 5 a 7 mm: la probabilidad es intermedia.';
      if (v.dolor || v.semanas) return { titulo: 'Urología en estos días', color: C_AMBAR, detalle: [...(v.semanas || m >= 10 ? [] : [p]), v.semanas ? 'Después de 4 a 6 semanas es poco probable que salga.' : 'El dolor que no cede es motivo para intervenir.'] };
      if (m >= 10) return { titulo: 'Poco probable: enviar a urología', color: C_AMBAR, detalle: ['Con 10 mm o más casi nunca sale solo.', 'Mientras tanto: controlar el dolor y volver con fiebre o si no orina.'] };
      if (m > 7 || (m >= 5 && v.lugar !== 'bajo')) return { titulo: 'Cita pronta con urología', color: C_AMBAR, detalle: [p, 'Con este tamaño y lugar, tratarlo pronto evitó regresos a urgencias.', ...(v.lugar === 'bajo' ? ['Tamsulosina 0.4 mg al día: opcional mientras tanto.'] : [])] };
      return { titulo: 'Se puede esperar', color: C_VERDE, detalle: [p, ...(m > 5 ? ['Tamsulosina 0.4 mg al día: opcional, el beneficio es incierto.'] : []), 'Colar la orina y guardar el cálculo.', 'Control en 4 semanas. Volver con fiebre, dolor que no cede o si no orina.'] };
    },
    format: r => formatear(r, 'Porcentajes de la guía de Brasil 2025. Los cortes para enviar a urología unen la guía de Arabia Saudita y una cohorte canadiense. No sustituye la decisión de urología.')
  },
  {
    key: 'ltSonda',
    title: 'Retención de orina: ¿poner sonda?',
    accent: '#2f6f73',
    subtitle: 'Volumen por ecografía de vejiga, adulto hospitalizado',
    fields: [
      { name: 'ml', id: 'ltSondaMl', label: 'Volumen en la vejiga (mL)', type: 'number', min: 0, max: 5000, step: 10, placeholder: 'p. ej. 620' },
      { name: 'sint', id: 'ltSondaSint', label: 'Dolor, urgencia o agitación', type: 'checkbox' },
      { name: 'falla', id: 'ltSondaFalla', label: 'Creatinina alta o riñones dilatados', type: 'checkbox' },
      { name: 'nervio', id: 'ltSondaNervio', label: 'Debilidad de piernas o anestesia en silla de montar', type: 'checkbox' }
    ],
    compute: v => {
      const m = num(v.ml);
      if (m == null || m < 0) return null;
      const nerv = v.nervio ? ['Resonancia de columna urgente: puede ser cauda equina.'] : [];
      const mucho = m > 1500 ? ['Más de 1500 mL: vigilar poliuria cada hora.'] : [];
      if (v.falla && m >= 300) return { titulo: 'Sonda fija ahora', color: C_ROJO, detalle: ['La retención puede estar dañando al riñón.', 'Vaciar completo, sin pinzar. Medir potasio.', ...mucho, ...nerv] };
      if (m >= 500 || (v.sint && m >= 300)) return { titulo: 'Vaciar la vejiga', color: C_AMBAR, detalle: ['Entrada por salida si será breve. Fija si hay obstrucción o necesita medir la orina.', 'Vaciar completo, sin pinzar.', 'Buscar la causa: fármacos, próstata, estreñimiento.', ...mucho, ...nerv] };
      return { titulo: 'Aún no', color: v.nervio ? C_ROJO : C_VERDE, detalle: ['Ayudarle a orinar: de pie, con privacidad.', 'Repetir la ecografía en pocas horas.', ...(v.sint ? ['Buscar otra causa de los síntomas.'] : []), ...(v.falla ? ['La falla renal no se explica por la vejiga: ver los uréteres.'] : []), ...nerv] };
    },
    format: r => formatear(r, 'Umbrales de un panel de expertos de 2024: 300 mL con síntomas y 500 mL sin ellos. La conducta con falla renal es una orientación propia.')
  },
  {
    key: 'ltPoliuria',
    title: 'Poliuria después de desobstruir',
    accent: '#4b6a7d',
    subtitle: 'Cuánto líquido reponer',
    incompleteMsg: 'Escribe la orina de la última hora y el estado de volumen.',
    fields: [
      { name: 'hora', id: 'ltPoliuriaHora', label: 'Orina de la última hora (mL)', type: 'number', min: 0, max: 3000, step: 10, placeholder: 'p. ej. 400', row: 'a' },
      { name: 'dia', id: 'ltPoliuriaDia', label: 'Orina en 24 horas (mL), si se tiene', type: 'number', min: 0, max: 30000, step: 50, placeholder: 'opcional', row: 'a', required: false },
      { name: 'dos', id: 'ltPoliuriaDos', label: 'Más de 200 mL por hora en 2 horas seguidas', type: 'checkbox' },
      { name: 'vol', id: 'ltPoliuriaVol', label: 'Estado de volumen', type: 'select', options: ops([['', 'Selecciona'], ['exceso', 'Edema o presión alta'], ['normal', 'Normal'], ['seco', 'Deshidratado o presión baja']]) },
      { name: 'bebe', id: 'ltPoliuriaBebe', label: 'Alerta y puede beber', type: 'checkbox' }
    ],
    compute: v => {
      const h = num(v.hora), d = num(v.dia);
      if (h == null || h < 0 || !v.vol) return null;
      const si = v.dos || (d != null && d > 3000);
      const mitad = Math.round(h / 2 / 10) * 10;
      const lab = 'Sodio, potasio y magnesio seriados. Peso diario.';
      if (v.vol === 'seco') return { mitad, titulo: 'Reponer volumen ahora', color: C_ROJO, detalle: ['Cristaloide hasta corregir la presión: aquí la regla de la mitad no alcanza.', 'Después, volver a la mitad de la orina por hora.', 'Revisar el sodio: si es alto, necesita agua libre.', lab] };
      if (!si) return { titulo: 'Aún no es poliuria posobstructiva', color: C_VERDE, detalle: ['Seguir midiendo la orina cada hora.', v.bebe ? 'Beber según la sed.' : 'Líquidos de mantenimiento si no puede beber.'] };
      if (v.bebe) return { titulo: 'Poliuria: beber según la sed', color: C_AZUL, detalle: ['Si está estable, la vía oral basta.', ...(v.vol === 'exceso' ? ['Está eliminando lo que le sobra: no hay que alcanzarlo.'] : []), 'Vigilar en el hospital: orina por hora y presión de pie.', lab] };
      return { mitad, titulo: `Poliuria: cerca de ${mitad} mL en la siguiente hora`, color: C_AMBAR, detalle: ['Es la mitad de lo que orinó en la última hora, con cristaloide.', ...(v.vol === 'exceso' ? ['Con edema se puede reponer menos.'] : []), 'Recalcular cada hora. No reponer todo: la poliuria se perpetúa.', lab] };
    },
    format: r => formatear(r, 'No hay ensayos que definan la mejor reposición. La mitad de la orina previa es la pauta de dos revisiones. Rara vez dura más de 48 horas.')
  },
  {
    key: 'ltOrina',
    title: 'Orina de 24 horas',
    accent: '#7a4a2e',
    subtitle: 'Qué corregir para que no repita',
    incompleteMsg: 'Elige el sexo y escribe al menos un resultado.',
    fields: [
      { name: 'sexo', id: 'ltOrinaSexo', label: 'Sexo', type: 'select', options: ops([['', 'Selecciona'], ['f', 'Mujer'], ['m', 'Hombre']]) },
      { name: 'vol', id: 'ltOrinaVol', label: 'Volumen (L)', type: 'number', min: 0.1, max: 12, step: 0.1, placeholder: 'p. ej. 1.3', row: 'a', required: false },
      { name: 'ph', id: 'ltOrinaPh', label: 'pH', type: 'number', min: 4, max: 9, step: 0.1, placeholder: 'p. ej. 5.4', row: 'a', required: false },
      { name: 'ca', id: 'ltOrinaCa', label: 'Calcio (mg)', type: 'number', min: 0, max: 1500, step: 1, placeholder: 'p. ej. 320', row: 'b', required: false },
      { name: 'na', id: 'ltOrinaNa', label: 'Sodio (mEq)', type: 'number', min: 0, max: 800, step: 1, placeholder: 'p. ej. 210', row: 'b', required: false },
      { name: 'cit', id: 'ltOrinaCit', label: 'Citrato (mg)', type: 'number', min: 0, max: 3000, step: 1, placeholder: 'p. ej. 280', row: 'c', required: false },
      { name: 'ox', id: 'ltOrinaOx', label: 'Oxalato (mg)', type: 'number', min: 0, max: 500, step: 1, placeholder: 'p. ej. 38', row: 'c', required: false },
      { name: 'ur', id: 'ltOrinaUr', label: 'Ácido úrico (mg)', type: 'number', min: 0, max: 3000, step: 1, placeholder: 'p. ej. 700', required: false }
    ],
    compute: v => {
      const x = Object.fromEntries(['vol', 'ph', 'ca', 'na', 'cit', 'ox', 'ur'].map(k => [k, num(v[k])]));
      if (!v.sexo || Object.values(x).every(y => y == null)) return null;
      if (x.vol != null && x.vol > 15) return { titulo: 'Revisa el volumen', color: C_AMBAR, detalle: ['Va en litros, no en mililitros.'] };
      const f = v.sexo === 'f', d = [];
      if (x.vol != null && x.vol < 2) d.push(`Volumen ${x.vol < 1 ? 'muy bajo' : 'bajo'}: beber más, hasta orinar de 2 a 2.5 L.`);
      if (x.na != null && x.na > 100) d.push(`Sodio ${x.na >= 150 ? 'alto' : 'en el límite'}: menos sal.${x.ca != null && x.ca > (f ? 250 : 300) ? ' Puede ser la causa del calcio alto.' : ''}`);
      if (x.ca != null && x.ca > (f ? 250 : 300)) d.push('Calcio alto: medir calcio en sangre. Menos sal, sin quitar el calcio de la dieta.');
      else if (x.ca != null && x.ca > 150) d.push('Calcio intermedio: el riesgo sube de forma continua. Cuidar la sal.');
      if (x.cit != null && x.cit < 320) d.push('Citrato bajo: cítricos, frutas y verduras, y valorar citrato de potasio. Medir bicarbonato y potasio.');
      else if (x.cit != null && x.cit <= 450) d.push('Citrato en el límite: más cítricos, frutas y verduras.');
      if (x.ox != null && x.ox > 90) d.push('Oxalato muy alto: descartar hiperoxaluria primaria con nefrología.');
      else if (x.ox != null && x.ox > (f ? 40 : 45)) d.push('Oxalato alto: calcio con las comidas, menos alimentos con oxalato y sin vitamina C. Preguntar por diarrea o cirugía bariátrica.');
      if (x.ur != null && x.ur > (f ? 750 : 800)) d.push('Ácido úrico alto: menos proteína animal. Alopurinol si repite.');
      if (x.ph != null && x.ph < 5.5) d.push('pH ácido: favorece el ácido úrico. Valorar citrato de potasio.');
      if (x.ph != null && x.ph > 7) d.push('pH alto: pensar en infección, fosfato de calcio o acidosis tubular distal. No alcalinizar.');
      if (!d.length) return { titulo: 'Sin alteraciones en lo que escribiste', color: C_VERDE, detalle: ['Mantener agua, poca sal y calcio normal en la dieta.', 'Confirmar que la recolección fue completa.'] };
      return { titulo: d.length === 1 ? 'Un punto que corregir' : `${d.length} puntos que corregir`, color: d.length > 2 ? C_ROJO : C_AMBAR, detalle: d };
    },
    format: r => formatear(r, 'Niveles de la guía de Brasil 2025. Los valores cambian entre laboratorios. Conviene confirmar con una segunda recolección, y que la creatinina en orina muestre que está completa.')
  }
];
export default { calculators };
