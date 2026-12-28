// topics/radiografia-abdomen-tomografia/calculators.js - colon dilatado, obstrucción de delgado, cólico renal, contraste, densidad y micronódulos.
// Números: ver bibliografia[] de content.js.
//   imgColon: [8, 14]. imgDelgado: [9, 11]. imgColico: [18]; los cortes de 45 y 65 años son el punto medio entre los casos de 35, 55 y 75 del consenso.
//   imgContraste: [19, 20, 21]. imgDensidad: [22, 23]. imgMicro: [27].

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

export const calculators = [
  {
    key: 'imgColon',
    title: 'Colon dilatado',
    accent: '#6b4a2f',
    subtitle: '¿Cuánto mide y qué tan urgente es?',
    incompleteMsg: 'Elige el segmento y anota los centímetros.',
    fields: [
      { name: 'seg', id: 'imCoS', label: 'Segmento medido', type: 'select', options: ops([['', 'Elegir'], ['ciego', 'Ciego'], ['resto', 'Resto del colon']]) },
      { name: 'cm', id: 'imCoC', label: 'Diámetro (cm)', type: 'number', min: 1, max: 25, step: 0.1, placeholder: 'p. ej. 10' },
      { name: 'dias', id: 'imCoD', label: 'Lleva más de 2 días dilatado', type: 'checkbox' },
      { name: 'colitis', id: 'imCoK', label: 'Tiene colitis: diarrea con sangre, C. difficile o colitis ulcerosa', type: 'checkbox' },
      { type: 'note', text: '<strong>Datos de toxicidad</strong>' },
      { name: 'fiebre', id: 'imCoF', label: 'Temperatura de más de 38.6 °C', type: 'checkbox' },
      { name: 'pulso', id: 'imCoP', label: 'Pulso de más de 120', type: 'checkbox' },
      { name: 'leuco', id: 'imCoL', label: 'Leucocitos de más de 10 500', type: 'checkbox' },
      { name: 'anemia', id: 'imCoA', label: 'Anemia', type: 'checkbox' },
      { name: 'sist', id: 'imCoT', label: 'Presión baja, deshidratación, confusión o electrolitos alterados', type: 'checkbox' }
    ],
    compute: v => {
      const c = num(v.cm);
      if (!v.seg || c == null) return null;
      if (c < 1 || c > 25) return revisa('Revisa la medida', 'Se espera un valor entre 1 y 25 cm.');
      const corte = v.seg === 'ciego' ? 9 : 6;
      const dilatado = c > corte;
      const datos = [v.fiebre, v.pulso, v.leuco, v.anemia].filter(Boolean).length;
      const toxico = c > 6 && !!v.colitis && datos >= 3 && !!v.sist;
      const base = `Mide ${c} cm. Se considera dilatado con más de ${corte} cm.`;
      if (toxico) return { nivel: 'toxico', titulo: 'Cumple criterios de megacolon tóxico', color: C_ROJO, detalle: [`Mide ${c} cm, con ${datos} de 4 datos de inflamación y afectación general.`, 'Terapia intensiva y cirujano hoy.', 'Suspender antidiarreicos, opioides y anticolinérgicos. Sin colonoscopia completa.'] };
      if (v.seg === 'ciego' && c >= 12) return { nivel: 'perforacion', titulo: 'Ciego en riesgo de perforarse', color: C_ROJO, detalle: [base, 'Cirujano hoy.', 'Tomografía: ¿hay algo que obstruya, o es síndrome de Ogilvie?'] };
      if (!dilatado) return { nivel: 'normal', titulo: 'No está dilatado', color: C_VERDE, detalle: [base, 'No descarta obstrucción temprana ni isquemia. Volver a explorar.'] };
      const d = [base, 'Tomografía para buscar el punto de obstrucción.'];
      if (v.dias) d.push('Más de 2 días dilatado aumenta el riesgo: no solo vigilar. Comentar con cirugía.');
      if (v.colitis) d.push(`Con colitis: buscar toxicidad (tiene ${datos} de 4 datos; se necesitan 3 y afectación general).`);
      d.push('Repetir la medida cada día, en el mismo punto.');
      return { nivel: 'dilatado', titulo: 'Colon dilatado', color: C_AMBAR, detalle: d };
    },
    format: r => formatear(r, 'La medida es una parte. Peritonitis o lactato alto son motivo para llamar al cirujano con cualquier diámetro.')
  },
  {
    key: 'imgDelgado',
    title: 'Obstrucción de intestino delgado: ¿cirugía ya?',
    accent: '#a0622d',
    subtitle: 'Adherencias, con tomografía hecha',
    incompleteMsg: 'Elige qué pasó con el contraste por la sonda.',
    fields: [
      { name: 'perit', id: 'imDeP', label: 'Peritonitis en la exploración', type: 'checkbox' },
      { name: 'cerrada', id: 'imDeC', label: 'Asa cerrada en la tomografía', type: 'checkbox' },
      { name: 'isq', id: 'imDeI', label: 'Datos de isquemia: pared que capta poco o gas en la pared', type: 'checkbox' },
      { name: 'liq', id: 'imDeL', label: 'Líquido libre', type: 'checkbox' },
      { name: 'contraste', id: 'imDeX', label: 'Contraste hidrosoluble, placa a las 24 horas', type: 'select', options: ops([['', 'Elegir'], ['aun', 'Todavía no se da, o no han pasado 24 h'], ['si', 'Llegó al colon'], ['no', 'No llegó al colon']]) },
      { name: 'horas', id: 'imDeH', label: 'Horas de tratamiento sin cirugía', type: 'number', min: 0, max: 240, step: 1, placeholder: 'p. ej. 24', required: false }
    ],
    compute: v => {
      const alarma = [v.perit && 'Peritonitis.', v.cerrada && 'Asa cerrada.', v.isq && 'Datos de isquemia.', v.liq && 'Líquido libre.'].filter(Boolean);
      if (alarma.length) return { nivel: 'operar', titulo: 'Cirujano ahora: no esperar', color: C_ROJO, detalle: [...alarma, 'La guía señala estos datos como sugerentes de operar sin demora.', 'Líquidos y sonda mientras se decide.'] };
      if (!v.contraste) return null;
      const h = num(v.horas);
      if (h != null && (h < 0 || h > 240)) return revisa('Revisa las horas', 'Se espera un valor entre 0 y 240.');
      if (v.contraste === 'si') return { nivel: 'resuelve', titulo: 'Se está resolviendo', color: C_VERDE, detalle: ['El contraste llegó al colon.', 'Probar retirar la sonda e iniciar líquidos por boca.', 'Volver a explorar antes del alta.'] };
      if (v.contraste === 'no') return { nivel: 'falla', titulo: 'Probable falla del tratamiento sin cirugía', color: C_ROJO, detalle: ['El contraste no llegó al colon a las 24 horas.', 'Comentar hoy con cirugía.', h != null && h >= 72 ? `Lleva ${h} horas: ya llegó al límite de 72.` : 'No pasar de 72 horas sin decidir.'] };
      if (h != null && h >= 72) return { nivel: 'falla', titulo: 'Ya son 72 horas: decidir', color: C_ROJO, detalle: [`Lleva ${h} horas sin resolverse.`, 'Comentar hoy con cirugía.'] };
      return { nivel: 'vigilar', titulo: 'Se puede tratar sin cirugía, con vigilancia', color: C_AMBAR, detalle: ['Ayuno, sonda, líquidos y electrolitos.', 'Contraste hidrosoluble por la sonda y placa a las 24 horas.', 'Explorar varias veces al día. Límite: 72 horas.'] };
    },
    format: r => formatear(r, 'Para adherencias. Una hernia atorada o un tumor se operan con otros criterios. La tomografía puede no ver la isquemia.')
  },
  {
    key: 'imgColico',
    title: 'Cólico renal: ¿hace falta tomografía?',
    accent: '#4a7a8a',
    subtitle: 'Según edad, antecedentes y dolor',
    incompleteMsg: 'Anota la edad y elige si cedió el dolor.',
    fields: [
      { name: 'edad', id: 'imClE', label: 'Edad (años)', type: 'number', min: 1, max: 110, step: 1, placeholder: 'p. ej. 38' },
      { name: 'dolor', id: 'imClD', label: 'Dolor después del analgésico', type: 'select', options: ops([['', 'Elegir'], ['cede', 'Cedió'], ['sigue', 'Sigue']]) },
      { name: 'previo', id: 'imClP', label: 'Ya tuvo cálculos', type: 'checkbox' },
      { name: 'emb', id: 'imClM', label: 'Embarazo', type: 'checkbox' },
      { name: 'atip', id: 'imClA', label: 'Cuadro no típico: dolor al tocar el abdomen, o varios días', type: 'checkbox' },
      { name: 'fiebre', id: 'imClF', label: 'Fiebre, un solo riñón o falla renal', type: 'checkbox' }
    ],
    compute: v => {
      const e = num(v.edad);
      if (e == null || !v.dolor) return null;
      if (e < 1 || e > 110) return revisa('Revisa la edad', 'Se espera un valor entre 1 y 110 años.');
      const us = v.emb || e < 18;
      if (v.fiebre) return { estudio: 'urgente', titulo: 'Imagen urgente y urología', color: C_ROJO, detalle: ['Un cálculo que obstruye con infección, un solo riñón o falla renal es una urgencia.', us ? 'Empezar con ultrasonido.' : 'Ultrasonido inmediato o tomografía simple: lo que esté antes.', 'Si hay fiebre: cultivo y antibiótico sin esperar la imagen.'] };
      if (us) return { estudio: 'us', titulo: 'Ultrasonido', color: C_VERDE, detalle: [v.emb ? 'En el embarazo se empieza con ultrasonido.' : 'En niñez y adolescencia se empieza con ultrasonido.', v.dolor === 'sigue' ? 'El dolor sigue: valorarlo hoy con urología.' : 'Si el dolor cede, el consenso no pide más imagen aunque no se vea el cálculo.'] };
      const baja = d => ({ estudio: 'tc', titulo: 'Tomografía simple, de baja dosis', color: C_AMBAR, detalle: d });
      if (e >= 65) return baja(['A esta edad el consenso la pide con o sin cálculos previos.', 'Mirar la aorta en el mismo estudio.', ...(v.atip ? ['Cuadro no típico: valorar contraste.'] : [])]);
      if (v.dolor === 'sigue') return baja(['El dolor no cedió con el analgésico.', 'Buscar tamaño, sitio y otras causas.']);
      if (v.atip && !v.previo) return baja(['Cuadro no típico y sin cálculos previos: puede ser otra cosa.', 'Apendicitis, diverticulitis o causa ginecológica.']);
      if (e >= 45 && !v.previo) return baja(['Edad media sin cálculos previos: el consenso la recomienda.', 'Mirar la aorta en el mismo estudio.']);
      return { estudio: 'no', titulo: 'Sin tomografía por ahora', color: C_VERDE, detalle: ['Dolor controlado y bajo riesgo de otra causa.', 'Un ultrasonido en la cama es suficiente.', 'Regresar si hay fiebre, dolor que no cede o vómito.'] };
    },
    format: r => formatear(r, 'El consenso se hizo con casos de 35, 55 y 75 años. Aquí se usan 45 y 65 como punto medio: cerca de esos cortes manda tu juicio.')
  },
  {
    key: 'imgContraste',
    title: 'Antes de dar contraste',
    accent: '#2f6f73',
    subtitle: 'Riñón, metformina y alergia',
    incompleteMsg: 'Elige la función renal y si hubo una reacción previa.',
    fields: [
      { name: 'renal', id: 'imCtR', label: 'Función renal', type: 'select', options: ops([['', 'Elegir'], ['n', 'Filtrado de 45 o más'], ['m', 'Filtrado de 30 a 44'], ['b', 'Filtrado menor de 30'], ['a', 'Lesión renal aguda'], ['d', 'En diálisis'], ['x', 'No se sabe']]) },
      { name: 'reac', id: 'imCtA', label: 'Reacción previa al contraste', type: 'select', options: ops([['', 'Elegir'], ['no', 'Ninguna'], ['leve', 'Leve o moderada: ronchas, comezón, vómito'], ['grave', 'Anafilaxia, o reacción grave en la piel']]) },
      { name: 'vida', id: 'imCtV', label: 'Se busca algo que mata hoy: isquemia, disección, embolia, sangrado', type: 'checkbox' },
      { name: 'met', id: 'imCtM', label: 'Toma metformina', type: 'checkbox' },
      { name: 'ic', id: 'imCtI', label: 'Insuficiencia cardiaca o sobrecarga de líquidos', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.renal || !v.reac) return null;
      const met = { n: 'Puede seguir con metformina.', m: 'Puede seguir con metformina.', b: 'Suspender metformina: con este filtrado no debe tomarla.', a: 'Suspender metformina. Reiniciarla cuando el riñón se recupere y el filtrado sea de 30 o más.', d: 'Suspender metformina: no debe tomarla en diálisis.', x: 'Metformina: decidir cuando esté el filtrado.' };
      if (v.reac === 'grave') return { nivel: 'evitar', titulo: 'Evitar el contraste', color: C_ROJO, detalle: ['Tuvo una reacción grave: elegir ultrasonido, resonancia o tomografía simple.', v.vida ? 'Si no hay otra forma de hacer el diagnóstico, decidirlo ahora con radiología y anestesia.' : 'Referir a alergología.'] };
      const riesgo = v.renal === 'b' || v.renal === 'a';
      const d = [];
      if (v.reac === 'leve') d.push('Usar un contraste distinto al que causó la reacción y vigilarlo después.');
      if (v.renal === 'd') d.push('Diálisis: no hace falta una sesión extra.');
      if (riesgo && v.vida) d.push('El riñón no es motivo para retrasarlo: darlo ya.', v.ic ? 'Sin salina de rutina: tiene sobrecarga.' : 'Si no hubo tiempo de dar salina antes, darla después.');
      else if (riesgo) d.push(v.ic ? 'Le tocaría salina, pero tiene sobrecarga: decidirlo caso por caso.' : 'Salina: desde 1 hora antes y de 3 a 12 horas después.');
      if (v.renal === 'm') d.push('Salina solo si suma otros riesgos.');
      if (v.renal === 'n') d.push('No necesita preparación para el riñón.');
      if (v.renal === 'x') d.push(v.vida ? 'No esperar la creatinina.' : 'Pedir creatinina si tiene antecedente de enfermedad o cirugía del riñón.');
      if (v.met) d.push(met[v.renal]);
      if (riesgo) d.push('Creatinina a las 48 horas.');
      const nivel = v.vida ? 'dar' : riesgo || v.reac === 'leve' ? 'preparar' : v.renal === 'x' ? 'dato' : 'dar';
      const t = { dar: ['Se puede dar', C_VERDE], preparar: ['Se puede dar, con preparación', C_AMBAR], dato: ['Falta un dato', C_AZUL] }[nivel];
      return { nivel, titulo: t[0], color: t[1], detalle: d };
    },
    format: r => formatear(r, 'Para contraste yodado por la vena. La alergia al marisco o a la yodopovidona no cuenta como riesgo.')
  },
  {
    key: 'imgDensidad',
    title: '¿Agua o sangre?',
    accent: '#3f6b52',
    subtitle: 'Densidad del líquido libre, en tomografía simple',
    fields: [
      { name: 'uh', id: 'imDsU', label: 'Densidad (UH)', type: 'number', min: -1100, max: 1000, step: 1, placeholder: 'p. ej. 42' },
      { name: 'cont', id: 'imDsC', label: 'La imagen tiene contraste', type: 'checkbox' },
      { name: 'mal', id: 'imDsM', label: 'Presión baja, pulso rápido o peritonitis', type: 'checkbox' }
    ],
    compute: v => {
      const u = num(v.uh);
      if (u == null) return null;
      if (u < -1100 || u > 1000) return revisa('Revisa el valor', 'Se espera un valor entre −1100 y 1000 UH.');
      const f = (tipo, titulo, color, d) => ({ tipo, titulo, color, detalle: [...d, ...(v.cont ? ['Con contraste la densidad puede subir: comparar con la fase simple.'] : []), ...(v.mal ? ['Paciente grave: actuar por la clínica, no por el número.'] : [])] });
      if (u <= -200) return f('aire', 'Contiene aire', C_ROJO, ['El aire mide cerca de −1000.', 'Fuera del intestino: buscar perforación.']);
      if (u < -10) return f('grasa', 'Contiene grasa', C_AZUL, ['No es líquido simple. Medir de nuevo en el centro.']);
      if (u < 10) return f('agua', 'Líquido simple', C_AZUL, ['Ascitis u orina.', 'No descarta perforación ni isquemia.']);
      if (u <= 30) return f('duda', 'Dudoso', C_AMBAR, ['Puede ser pus, líquido con proteínas o sangre diluida.', 'Una punción lo aclara, si hace falta.']);
      if (u <= 60) return f('sangre', 'Compatible con sangre', C_ROJO, ['Buscar de dónde viene: lo más denso suele estar cerca del origen.', 'Mujer en edad fértil: prueba de embarazo.']);
      return f('coagulo', 'Compatible con coágulo', C_ROJO, ['Coágulo centinela: el sangrado está cerca.', 'Si sale contraste del vaso, sangra en este momento.']);
    },
    format: r => formatear(r, 'Poner el círculo de medición en el centro del líquido, lejos de hueso y metal. Es una orientación, no un diagnóstico.')
  },
  {
    key: 'imgMicro',
    title: 'Micronódulos: ¿qué patrón es?',
    accent: '#3f6b52',
    subtitle: 'Tomografía de tórax con cortes finos',
    incompleteMsg: 'Elige si tocan las cisuras y la pleura.',
    fields: [
      { name: 'cis', id: 'imMiC', label: '¿Tocan las cisuras y la pleura?', type: 'select', options: ops([['', 'Elegir'], ['no', 'No: las respetan'], ['si', 'Sí']]) },
      { name: 'rep', id: 'imMiR', label: 'Si las tocan, ¿cómo se reparten?', type: 'select', options: ops([['', 'Elegir'], ['par', 'Parejos por todo el pulmón'], ['agr', 'Agrupados en cisuras, pleura y bronquios']]), required: false },
      { name: 'ramas', id: 'imMiB', label: 'Hay ramitas unidas a los puntos (árbol en brote)', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.cis) return null;
      if (v.cis === 'no') return v.ramas
        ? { patron: 'brote', titulo: 'Árbol en brote', color: C_AMBAR, detalle: ['Bronquiolos llenos o inflamados.', 'Casi siempre infección, incluida la tuberculosis. Pedir muestras.', 'Pocas veces: metástasis en las arterias.'] }
        : { patron: 'centro', titulo: 'Patrón centrolobulillar', color: C_VERDE, detalle: ['Orienta a enfermedad de los bronquios pequeños.', 'Preguntar por aves, moho, humidificador y trabajo: neumonitis por hipersensibilidad.', 'También bronquiolitis.'] };
      if (!v.rep) return { patron: 'falta', titulo: 'Falta ver cómo se reparten', color: C_AZUL, detalle: ['¿Son parejos en todo el pulmón, o se juntan en cisuras y bronquios?'] };
      if (v.rep === 'par') return { patron: 'miliar', titulo: 'Patrón miliar (al azar)', color: C_ROJO, detalle: ['Llegaron por la sangre.', 'Tuberculosis miliar, hongos, virus o metástasis.', 'Si las cisuras quedan libres en alguna zona, revisar el patrón antes de tratar.'] };
      return { patron: 'linf', titulo: 'Patrón perilinfático', color: C_AZUL, detalle: ['Siguen los linfáticos.', 'Sarcoidosis, linfangitis por cáncer o silicosis.', 'Ganglios en los hilios apoyan sarcoidosis.'] };
    },
    format: r => formatear(r, 'El patrón orienta; no confirma. Cuando hay muchos nódulos, los repartos se parecen y conviene leerlo con radiología.')
  }
];
