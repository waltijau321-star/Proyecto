// topics/ecografia-pocus/calculators.js - pulmón, volumen de derrame, vena cava, VExUS, trombosis y choque.
// Números: ver bibliografia[] de content.js.
//   usPulmon: [4, 5]. usDerrame: [4, 5], fórmulas de Goecke (sentado) y Balik (boca arriba). usCava: [16]; 42 %: [15].
//   usVexus: [17]. usTrombosis: [21, 22]. usChoque: [10, 35].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));
const revisa = (titulo, d) => ({ nivel: 'revisar', titulo, color: C_AMBAR, detalle: [d] });

export const calculators = [
  {
    key: 'usPulmon',
    title: '¿Qué me dice este punto del pulmón?',
    accent: '#2f6f73',
    subtitle: 'Un punto a la vez',
    incompleteMsg: 'Elige si la pleura se desliza y cuántas líneas B hay.',
    fields: [
      { name: 'desliza', id: 'usPuD', label: '¿La pleura se desliza?', type: 'select', options: ops([['', 'Elegir'], ['si', 'Sí'], ['no', 'No']]) },
      { name: 'b', id: 'usPuB', label: 'Líneas B en el mismo espacio', type: 'select', options: ops([['', 'Elegir'], ['0', 'Ninguna'], ['1', '1 o 2'], ['3', '3 o más']]) },
      { name: 'consol', id: 'usPuC', label: 'Se ve como hígado (consolidación)', type: 'checkbox' },
      { name: 'pulso', id: 'usPuP', label: 'Pulso pulmonar: la pleura late con el corazón', type: 'checkbox' },
      { name: 'punto', id: 'usPuX', label: 'Punto pulmonar: el deslizamiento aparece y desaparece en la imagen', type: 'checkbox' },
      { name: 'grave', id: 'usPuG', label: 'Paciente en choque o con falla respiratoria grave', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.desliza || !v.b) return null;
      const pegadas = v.b !== '0' || v.consol || v.pulso;
      if (v.punto && (v.desliza === 'si' || pegadas)) return revisa('Los datos no cuadran', 'El punto pulmonar real tiene un lado sin deslizamiento, sin líneas B y sin pulso. Vuelve a mirar antes de decidir.');
      if (v.punto) return { nivel: 'confirmado', titulo: 'Neumotórax confirmado', color: C_ROJO, detalle: ['El punto pulmonar lo confirma.', v.grave ? 'Está grave: descomprimir sin esperar otro estudio.' : 'La radiografía ayuda a decidir si necesita tubo.'] };
      if (v.consol) return { nivel: 'consolidacion', titulo: 'Pulmón consolidado', color: C_AMBAR, detalle: ['Aire en ramas que se mueve: apoya neumonía.', 'Aire que no se mueve o ausente: pensar en atelectasia.', 'Cuñas pequeñas pegadas a la pleura: pensar en embolia.', 'En este punto no hay neumotórax.'] };
      if (v.b === '3') return { nivel: 'intersticial', titulo: 'Patrón intersticial', color: C_AMBAR, detalle: ['En ambos lados y con pleura lisa: edema por el corazón.', 'Pleura irregular o zonas respetadas: neumonía, distrés respiratorio o fibrosis.', 'De un solo lado: pensar primero en neumonía.', 'En este punto no hay neumotórax.'] };
      if (v.desliza === 'si') return { nivel: 'aireado', titulo: 'Pulmón aireado', color: C_VERDE, detalle: ['En este punto no hay neumotórax ni líquido.', 'Si le falta oxígeno: pensar en embolia, asma o EPOC.', 'Falta mirar atrás y abajo.'] };
      if (pegadas) return { nivel: 'noventila', titulo: 'No ventila, pero no es neumotórax', color: C_AMBAR, detalle: ['El pulso o las líneas B indican que las pleuras están juntas.', 'Buscar: tubo en un solo bronquio, tapón de moco o atelectasia.'] };
      return v.grave
        ? { nivel: 'tratar', titulo: 'Neumotórax probable en un paciente grave', color: C_ROJO, detalle: ['Si el cuadro lo apoya, tratar ya.', 'No hace falta buscar el punto pulmonar.'] }
        : { nivel: 'sospecha', titulo: 'Posible neumotórax', color: C_ROJO, detalle: ['Buscar el punto pulmonar hacia el costado.', 'Si no aparece y hay duda: tomografía.', 'También pasa con bulas, pleurodesis o pulmón muy rígido.'] };
    },
    format: r => formatear(r, 'Describe solo el punto que miraste. Hay que explorar adelante, a los lados y atrás.')
  },
  {
    key: 'usDerrame',
    title: '¿Cuánto líquido hay en la pleura?',
    accent: '#3d5a73',
    subtitle: 'Volumen aproximado',
    incompleteMsg: 'Elige la posición y anota sus medidas.',
    fields: [
      { name: 'pos', id: 'usDeP', label: 'Posición', type: 'select', options: ops([['', 'Elegir'], ['sentado', 'Sentado'], ['acostado', 'Boca arriba']]) },
      { type: 'note', text: '<strong>Sentado</strong>, a un lado de la espalda' },
      { name: 'alto', id: 'usDeA', label: 'Altura del líquido (cm)', type: 'number', min: 0, max: 40, step: 0.1, placeholder: 'p. ej. 8', required: false },
      { name: 'base', id: 'usDeB', label: 'De la base del pulmón al diafragma (cm)', type: 'number', min: 0, max: 20, step: 0.1, placeholder: 'p. ej. 3', required: false },
      { type: 'note', text: '<strong>Boca arriba</strong>, en corte transversal' },
      { name: 'sep', id: 'usDeS', label: 'Mayor separación entre pulmón y pared (mm)', type: 'number', min: 0, max: 150, step: 1, placeholder: 'p. ej. 30', required: false }
    ],
    compute: v => {
      let ml;
      if (v.pos === 'sentado') {
        const a = num(v.alto), b = num(v.base);
        if (a == null || b == null) return null;
        if (a <= 0 || a > 40 || b < 0 || b > 20) return revisa('Revisa las medidas', 'Altura de más de 0 y hasta 40 cm; distancia al diafragma de 0 a 20 cm.');
        ml = (a + b) * 70;
      } else if (v.pos === 'acostado') {
        const s = num(v.sep);
        if (s == null) return null;
        if (s <= 0 || s > 150) return revisa('Revisa la medida', 'La separación va en milímetros: más de 0 y hasta 150.');
        ml = s * 20;
      } else return null;
      const red = ml < 100 ? Math.round(ml / 10) * 10 : Math.round(ml / 50) * 50;
      return { nivel: 'volumen', ml, titulo: `Cerca de ${red} mL`, color: C_AZUL, detalle: ['Es un cálculo aproximado: sirve para comparar, no para fijar cuánto drenar.', 'Se drena por los síntomas y por la sospecha de infección, no por el volumen.', 'Con tabiques, la fórmula no es confiable.'] };
    },
    format: r => formatear(r, 'No hay una fórmula aceptada por todos. Antes de puncionar: diafragma, órgano y pulmón a la vista.')
  },
  {
    key: 'usCava',
    title: 'Vena cava inferior',
    accent: '#3d5a73',
    subtitle: 'Presión del lado derecho',
    incompleteMsg: 'Anota los dos diámetros y elige cómo respira.',
    fields: [
      { row: 'd', name: 'max', id: 'usCaM', label: 'Diámetro mayor (cm)', type: 'number', min: 0.1, max: 5, step: 0.1, placeholder: 'p. ej. 1.8' },
      { row: 'd', name: 'min', id: 'usCaN', label: 'Diámetro menor (cm)', type: 'number', min: 0, max: 5, step: 0.1, placeholder: 'p. ej. 0.7' },
      { name: 'resp', id: 'usCaR', label: '¿Cómo respira?', type: 'select', options: ops([['', 'Elegir'], ['solo', 'Solo, sin apoyo'], ['vent', 'Con ventilador o ventilación no invasiva']]) },
      { name: 'choque', id: 'usCaC', label: 'Está en choque y dudo si dar líquidos', type: 'checkbox' }
    ],
    compute: v => {
      const M = num(v.max), m = num(v.min);
      if (M == null || m == null || !v.resp) return null;
      if (M <= 0 || M > 5 || m < 0) return revisa('Revisa las medidas', 'Van en centímetros. El diámetro mayor debe ser de más de 0 y hasta 5.');
      if (m > M) return revisa('Revisa las medidas', 'El diámetro menor no puede ser más grande que el mayor.');
      const col = Math.round((M - m) / M * 1000) / 10;
      const base = `Mide ${M} cm y colapsa ${Math.round(col)} %.`;
      if (v.resp === 'vent') return { nivel: 'ventilador', col, titulo: 'Con ventilador estos cortes no sirven', color: C_AMBAR, detalle: [base, 'La presión del ventilador cambia el tamaño y el movimiento de la vena.', 'Valorar corazón, pulmón y respuesta al levantar las piernas.'] };
      const extra = v.choque ? [col >= 42 ? 'Colapso de 42 % o más: es probable que responda a líquidos. Un esfuerzo respiratorio intenso puede imitarlo.' : 'Colapso de menos de 42 %: no descarta que responda a líquidos. Levantar las piernas y medir el gasto.'] : [];
      if (M < 2.1 && col > 50) return { nivel: 'normal', col, titulo: 'Presión derecha normal', color: C_VERDE, detalle: [base, 'No demuestra que le falte líquido: así se ve también en muchas personas sanas.', ...extra] };
      if (M >= 2.1 && col < 50) return { nivel: 'alta', col, titulo: 'Presión derecha alta', color: C_ROJO, detalle: [base, 'Puede ser exceso de líquido. También embolia, taponamiento o infarto derecho.', 'Mirar el corazón antes de dar diurético.', ...extra] };
      return { nivel: 'gris', col, titulo: 'Zona gris', color: C_AMBAR, detalle: [base, 'El tamaño y el colapso no apuntan a lo mismo.', 'Decidir con corazón, pulmón y exploración.', ...extra] };
    },
    format: r => formatear(r, 'Medir a 2 cm de la aurícula. Estima presión, no volumen: nunca se usa sola.')
  },
  {
    key: 'usVexus',
    title: 'VExUS: congestión venosa',
    accent: '#5a4a7a',
    subtitle: 'Vena cava más tres venas con Doppler',
    incompleteMsg: 'Anota la vena cava. Si mide más de 2 cm, completa las tres venas.',
    fields: [
      { name: 'cava', id: 'usVxC', label: 'Vena cava, diámetro mayor (cm)', type: 'number', min: 0.1, max: 5, step: 0.1, placeholder: 'p. ej. 2.4' },
      { name: 'hep', id: 'usVxH', label: 'Vena hepática', type: 'select', options: ops([['', 'Elegir'], ['0', 'S más grande que D'], ['1', 'S más pequeña que D'], ['2', 'S invertida']]), required: false },
      { type: 'note', text: '<strong>Vena porta</strong>: velocidad en cm/s' },
      { row: 'p', name: 'pmax', id: 'usVxM', label: 'Máxima', type: 'number', min: 1, max: 150, step: 0.1, placeholder: 'p. ej. 30', required: false },
      { row: 'p', name: 'pmin', id: 'usVxN', label: 'Mínima', type: 'number', min: -100, max: 150, step: 0.1, placeholder: 'p. ej. 12', required: false },
      { name: 'ren', id: 'usVxR', label: 'Vena del riñón', type: 'select', options: ops([['', 'Elegir'], ['0', 'Continua'], ['1', 'Dos ondas separadas, S y D'], ['2', 'Solo onda D']]), required: false },
      { name: 'cirr', id: 'usVxI', label: 'Tiene cirrosis o insuficiencia tricuspídea grave', type: 'checkbox' }
    ],
    compute: v => {
      const c = num(v.cava);
      if (c == null) return null;
      if (c <= 0 || c > 5) return revisa('Revisa la vena cava', 'Va en centímetros: más de 0 y hasta 5.');
      if (c <= 2) return { nivel: 0, titulo: 'Grado 0: sin congestión', color: C_VERDE, detalle: [`La vena cava mide ${c} cm.`, 'Si se ve redonda y llena aunque mida poco, completa las otras venas de todos modos y júzgalo con el paciente.'] };
      const M = num(v.pmax), m = num(v.pmin);
      if (!v.hep || !v.ren || M == null || m == null) return null;
      if (M <= 0 || m > M) return revisa('Revisa la vena porta', 'La velocidad máxima debe ser positiva y no menor que la mínima.');
      const pf = (M - m) / M * 100;
      const porta = pf >= 50 ? 2 : pf >= 30 ? 1 : 0;
      const xs = [Number(v.hep), porta, Number(v.ren)];
      const graves = xs.filter(x => x === 2).length;
      const leves = xs.filter(x => x === 1).length;
      const g = graves >= 2 ? 3 : graves === 1 ? 2 : leves ? 1 : 0;
      const d = [`Pulso de la porta: ${Math.round(pf)} % (${['normal', 'leve', 'grave'][porta]}).`, `Venas gravemente alteradas: ${graves} de 3.`];
      if (g >= 2) d.push('Buscar la causa en el corazón antes de quitar volumen: taponamiento e hipertensión pulmonar pueden empeorar.');
      if (g === 1) d.push('Congestión leve. Repetir según evolución.');
      if (v.cirr) d.push('La cirrosis y la insuficiencia tricuspídea alteran las ondas: el grado puede engañar.');
      return { nivel: g, pf, titulo: ['Grado 0: vena cava grande, sin congestión en los órganos', 'Grado 1: congestión leve', 'Grado 2: congestión moderada', 'Grado 3: congestión grave'][g], color: [C_VERDE, C_AMBAR, C_AMBAR, C_ROJO][g], detalle: d };
    },
    format: r => formatear(r, 'Mide congestión, no su causa. Sirve más para comparar antes y después que como dato único.')
  },
  {
    key: 'usTrombosis',
    title: 'Trombosis: ¿y ahora qué?',
    accent: '#2f6f73',
    subtitle: 'Después de comprimir las venas de la pierna',
    incompleteMsg: 'Completa las dos venas y la probabilidad.',
    fields: [
      { name: 'fem', id: 'usTrF', label: 'Vena femoral, en la ingle', type: 'select', options: ops([['', 'Elegir'], ['si', 'Se aplasta por completo'], ['no', 'No se aplasta'], ['nv', 'No la vi bien']]) },
      { name: 'pop', id: 'usTrP', label: 'Vena poplítea, detrás de la rodilla', type: 'select', options: ops([['', 'Elegir'], ['si', 'Se aplasta por completo'], ['no', 'No se aplasta'], ['nv', 'No la vi bien']]) },
      { name: 'muslo', id: 'usTrM', label: 'También comprimí a lo largo del muslo y se aplasta', type: 'checkbox' },
      { name: 'prob', id: 'usTrB', label: 'Probabilidad antes del estudio', type: 'select', options: ops([['', 'Elegir'], ['baja', 'Baja'], ['alta', 'Media o alta']]) },
      { name: 'dim', id: 'usTrD', label: 'Dímero D', type: 'select', options: ops([['nd', 'No lo tengo'], ['neg', 'Negativo'], ['pos', 'Positivo']]), required: false }
    ],
    compute: v => {
      if (!v.fem || !v.pop || !v.prob) return null;
      if (v.fem === 'no' || v.pop === 'no') return { nivel: 'trombo', titulo: 'Hay trombosis', color: C_ROJO, detalle: ['Una vena que no se aplasta es suficiente.', 'Valorar el riesgo de sangrado y empezar anticoagulación.', 'Si tuvo trombosis antes, puede ser un trombo viejo: comparar con el estudio previo.'] };
      if (v.fem === 'nv' || v.pop === 'nv') return { nivel: 'incompleto', titulo: 'Estudio incompleto: no descarta', color: C_AMBAR, detalle: ['Pedir ultrasonido formal.', 'No ver bien la poplítea es el error más frecuente.'] };
      const m = v.muslo ? [] : ['Falta el muslo: hasta 5.5 % de los trombos altos están solo ahí.'];
      if (v.prob === 'baja' && v.dim === 'neg') return { nivel: 'descartada', titulo: 'Trombosis descartada', color: C_VERDE, detalle: ['Probabilidad baja y dímero D negativo.', 'No hace falta repetir el estudio.'] };
      if (v.prob === 'baja' && v.dim !== 'pos') return { nivel: 'dimero', titulo: 'Falta el dímero D', color: C_AZUL, detalle: ['Negativo: se descarta.', 'Positivo: repetir en 5 a 7 días o estudiar toda la pierna.', ...m] };
      return { nivel: 'repetir', titulo: 'No hay trombo alto, pero no está descartada', color: C_AMBAR, detalle: ['Repetir en 5 a 7 días, o pedir ultrasonido de toda la pierna.', 'Puede haber un trombo en la pantorrilla que todavía no sube.', ...m] };
    },
    format: r => formatear(r, 'Vale si presionaste lo suficiente: la arteria debe empezar a deformarse.')
  },
  {
    key: 'usChoque',
    title: 'Choque: ¿qué patrón es?',
    accent: '#6b2f3a',
    subtitle: 'Marca lo que viste',
    incompleteMsg: 'Elige cómo se mueve el corazón y cómo está la vena cava.',
    fields: [
      { type: 'note', text: '<strong>Algo que obstruye</strong>' },
      { name: 'peri', id: 'usChP', label: 'Líquido en el pericardio con cavidades derechas que se hunden', type: 'checkbox' },
      { name: 'vd', id: 'usChV', label: 'Ventrículo derecho tan grande como el izquierdo', type: 'checkbox' },
      { name: 'neumo', id: 'usChN', label: 'Un pulmón que no se desliza, sin líneas B ni pulso', type: 'checkbox' },
      { type: 'note', text: '<strong>Bomba y llenado</strong>' },
      { name: 'vi', id: 'usChI', label: 'Ventrículo izquierdo', type: 'select', options: ops([['', 'Elegir'], ['debil', 'Apenas se mueve'], ['normal', 'Se mueve bien'], ['vacio', 'Pequeño y se mueve mucho']]) },
      { name: 'cava', id: 'usChC', label: 'Vena cava', type: 'select', options: ops([['', 'Elegir'], ['llena', 'Grande, casi no colapsa'], ['media', 'Intermedia o no la vi'], ['chica', 'Pequeña, colapsa']]) },
      { type: 'note', text: '<strong>¿Sangra?</strong>' },
      { name: 'libre', id: 'usChL', label: 'Líquido libre en el abdomen', type: 'checkbox' },
      { name: 'aorta', id: 'usChA', label: 'Aorta de 3 cm o más', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.vi || !v.cava) return null;
      const obs = [v.peri && 'Taponamiento: drenar.', v.neumo && 'Neumotórax a tensión: descomprimir.', v.vd && 'Ventrículo derecho grande: pensar en embolia o infarto derecho. Mirar las venas de las piernas.'].filter(Boolean);
      const san = [v.aorta && 'Aorta de 3 cm o más: aneurisma roto hasta demostrar lo contrario. Cirugía vascular.', v.libre && 'Líquido libre: sangrado hasta demostrar lo contrario. Si ya tenía ascitis, valorar infección.'].filter(Boolean);
      const debil = v.vi === 'debil';
      if (obs.length) {
        const d = [...obs, ...san];
        if (debil) d.push('Además, el corazón contrae mal: puede haber dos causas.');
        if (v.cava === 'chica') d.push('La vena cava pequeña no es lo habitual en un choque obstructivo: revisar la imagen o buscar también falta de volumen.');
        return { nivel: 'obstructivo', titulo: 'Patrón obstructivo', color: C_ROJO, detalle: d };
      }
      if (san.length) return { nivel: 'sangrado', titulo: 'Buscar sangrado ya', color: C_ROJO, detalle: [...san, ...(debil ? ['Además, el corazón contrae mal: líquidos y sangre con vigilancia estrecha.'] : [])] };
      if (debil) return { nivel: 'cardiogenico', titulo: 'Patrón cardiogénico', color: C_ROJO, detalle: ['Electrocardiograma y troponina.', 'Líneas B en ambos lados lo apoyan.', 'Un corazón débil puede ser antiguo: comparar con estudios previos.', ...(v.cava === 'chica' ? ['Con vena cava pequeña puede faltar volumen, o haber sepsis además.'] : [])] };
      if (v.vi === 'vacio' || v.cava === 'chica') return { nivel: 'vacio', titulo: 'Patrón de falta de llenado', color: C_AMBAR, detalle: ['Hipovolemia y sepsis se ven igual aquí.', 'Separarlas con la historia, la piel, la fiebre y el sangrado.', 'Mirar abdomen y aorta si no lo has hecho.'] };
      return { nivel: 'indefinido', titulo: 'Sin patrón claro', color: C_AZUL, detalle: ['No descarta nada: la sepsis temprana puede verse casi normal.', 'Repetir después de tratar y pedir ecocardiograma formal.', ...(v.cava === 'llena' ? ['Vena cava llena: volver a mirar el pericardio y el ventrículo derecho.'] : [])] };
    },
    format: r => formatear(r, 'Ayuda a ordenar lo que viste. No retrasa oxígeno, vasopresor ni antibiótico.')
  }
];
