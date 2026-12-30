// topics/colestasis-via-biliar/calculators.js - riesgo de cálculo en el colédoco, pólipo vesicular, respuesta al ursodesoxicólico y vigilancia de la CEP.
// Fuentes: ver bibliografia[] de content.js. vbColedoco: [4], [3]. vbPolipo: [9], [8]. vbUrso: [6]. vbCep: [8].
// Los criterios de Tokio ya están en abdomen-agudo y no se repiten aquí.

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
const dec = x => String(Math.round(x * 100) / 100);

export const calculators = [
  {
    key: 'vbColedoco',
    title: '¿Hay un cálculo en el colédoco?',
    accent: '#8a4a2e',
    subtitle: 'CPRE, otra imagen o solo la vesícula',
    incompleteMsg: 'Contesta qué mostró la imagen, la vesícula y la edad.',
    fields: [
      { type: 'note', text: 'Para quien tiene cálculos en la vesícula o los tuvo, y se sospecha uno en el colédoco.' },
      { name: 'img', id: 'vbCoI', label: '¿Se vio un cálculo en el colédoco?', type: 'select', options: ops([['', 'Elegir'], ['no', 'No'], ['us', 'Sí, solo en el ultrasonido'], ['otra', 'Sí, en tomografía, resonancia o endosonido']]) },
      { name: 'ves', id: 'vbCoV', label: '¿Tiene vesícula?', type: 'select', options: ops([['', 'Elegir'], ['si', 'Sí'], ['no', 'No, ya se operó']]), row: 'a' },
      { name: 'edad', id: 'vbCoE', label: 'Edad (años)', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'bili', id: 'vbCoB', label: 'Bilirrubina total (mg/dL)', type: 'number', min: 0, step: 0.1, required: false, row: 'b' },
      { name: 'mm', id: 'vbCoM', label: 'Diámetro del colédoco (mm)', type: 'number', min: 0, step: 0.5, required: false, row: 'b' },
      { name: 'fiebre', id: 'vbCoF', label: 'Tiene colangitis (fiebre o leucocitos, con ictericia o pruebas alteradas)', type: 'checkbox' },
      { name: 'pfh', id: 'vbCoP', label: 'Alguna prueba hepática está alterada', type: 'checkbox' }
    ],
    compute: v => {
      const edad = num(v.edad), bili = num(v.bili), mm = num(v.mm);
      if (!v.img || !v.ves || edad == null) return null;
      if (edad < 18 || edad > 115) return revisa('Revisa la edad', 'La guía es para adultos.');
      if (bili != null && (bili < 0 || bili > 60)) return revisa('Revisa la bilirrubina', 'Va en mg/dL. Si está en µmol/L, divide entre 17.1.');
      if (mm != null && (mm < 1 || mm > 40)) return revisa('Revisa el diámetro', 'Va en milímetros.');
      const corte = v.ves === 'si' ? 6 : 8;
      const ancho = mm != null && mm > corte;
      const detDiam = mm != null ? [`Colédoco de ${dec(mm)} mm: ${ancho ? 'dilatado' : 'no dilatado'} (corte: más de ${corte} mm).`] : [];
      const cirugia = v.ves === 'si' ? ['Después, quitar la vesícula.'] : [];
      if (v.fiebre) return { nivel: 'colangitis', corte, ancho, titulo: 'Riesgo alto, y es una urgencia', color: C_ROJO, detalle: ['Colangitis: cultivos, antibiótico y CPRE para drenar.', 'Graduar la gravedad con Tokio (Abdomen Agudo).', ...detDiam, ...cirugia] };
      const porBili = bili != null && bili > 4 && ancho;
      if (v.img === 'us' && !porBili) return { nivel: 'altoUs', corte, ancho, titulo: 'Riesgo alto por el ultrasonido', color: C_ROJO, detalle: ['ASGE: CPRE.', 'La guía mundial de urgencias prefiere confirmarlo antes con endosonido o resonancia. Decidir con endoscopia.', ...detDiam, ...cirugia] };
      if (v.img !== 'no' || porBili) return { nivel: 'alto', corte, ancho, titulo: 'Riesgo alto: CPRE', color: C_ROJO, detalle: [v.img !== 'no' ? 'Ya se vio el cálculo.' : 'Bilirrubina de más de 4 con colédoco dilatado.', ...detDiam, ...cirugia] };
      const razones = [v.pfh || (bili != null && bili > 1.2) ? 'pruebas alteradas' : '', edad > 55 ? 'más de 55 años' : '', ancho ? 'colédoco dilatado' : ''].filter(Boolean);
      const falta = [];
      if (bili == null && (ancho || mm == null)) falta.push('la bilirrubina');
      if (mm == null) falta.push('el diámetro del colédoco');
      const aviso = falta.length ? [`${falta.length > 1 ? 'Faltan' : 'Falta'} ${falta.join(' y ')}: el riesgo podría ser mayor.`] : [];
      if (razones.length) return { nivel: 'intermedio', corte, ancho, falta: falta.length, titulo: 'Riesgo intermedio: confirmar antes', color: C_AMBAR, detalle: [`Por ${razones.join(', ')}.`, 'Endosonido o colangiorresonancia. También sirve la colangiografía en la cirugía.', ...detDiam, ...aviso] };
      return { nivel: falta.length ? 'bajoIncompleto' : 'bajo', corte, ancho, falta: falta.length, titulo: falta.length ? 'Riesgo bajo con lo que hay' : 'Riesgo bajo', color: falta.length ? C_AMBAR : C_VERDE, detalle: [...(v.ves === 'si' ? ['Si los cálculos dan síntomas, quitar la vesícula sin más estudios del colédoco.'] : ['Buscar otra causa del dolor.']), ...detDiam, ...aviso] };
    },
    format: r => formatear(r, 'Criterios ASGE de 2019. Tener pancreatitis biliar no sube el riesgo por sí solo.')
  },
  {
    key: 'vbPolipo',
    title: 'Pólipo en la vesícula',
    accent: '#3d5a73',
    subtitle: 'Operar, vigilar u olvidarlo',
    incompleteMsg: 'Escribe el tamaño y la edad.',
    fields: [
      { name: 'mm', id: 'vbPoM', label: 'Tamaño del mayor (mm)', type: 'number', min: 0, step: 0.5, row: 'a' },
      { name: 'edad', id: 'vbPoE', label: 'Edad (años)', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'previo', id: 'vbPoA', label: 'Tamaño en el ultrasonido anterior (mm), si hay', type: 'number', min: 0, step: 0.5, required: false },
      { name: 'dolor', id: 'vbPoD', label: 'Dolor biliar sin otra explicación', type: 'checkbox' },
      { name: 'cep', id: 'vbPoC', label: 'Colangitis esclerosante primaria', type: 'checkbox' },
      { name: 'asia', id: 'vbPoO', label: 'Origen asiático', type: 'checkbox' },
      { name: 'sesil', id: 'vbPoS', label: 'Sésil, o con la pared de más de 4 mm en ese punto', type: 'checkbox' }
    ],
    compute: v => {
      const mm = num(v.mm), edad = num(v.edad), previo = num(v.previo);
      if (mm == null || edad == null) return null;
      if (mm <= 0 || mm > 60) return revisa('Revisa el tamaño', 'Va en milímetros.');
      if (edad < 18 || edad > 115) return revisa('Revisa la edad', 'La guía es para adultos.');
      if (previo != null && (previo < 0 || previo > 60)) return revisa('Revisa el tamaño anterior', 'Va en milímetros.');
      const f = [edad > 60 ? 'más de 60 años' : '', v.cep ? 'colangitis esclerosante' : '', v.asia ? 'origen asiático' : '', v.sesil ? 'sésil o pared gruesa' : ''].filter(Boolean);
      const crece = previo != null && mm - previo >= 2;
      const factores = f.length ? [`Factores: ${f.join(', ')}.`] : ['Sin factores de riesgo.'];
      const cepNota = v.cep ? ['En la esclerosante, la AASLD considera cirugía desde más de 8 mm y pide un centro con experiencia si el hígado está avanzado.'] : [];
      const apto = 'Siempre que aguante la cirugía y la acepte.';
      if (mm >= 10) return { nivel: 'operar', titulo: 'Quitar la vesícula', color: C_ROJO, detalle: ['Mide 10 mm o más.', apto, ...cepNota] };
      if (mm > 5 && f.length) return { nivel: 'operarFactor', titulo: 'Quitar la vesícula', color: C_ROJO, detalle: ['Entre 6 y 9 mm con un factor de riesgo.', ...factores, apto, ...cepNota] };
      if (v.dolor) return { nivel: 'sintomas', titulo: 'Ofrecer cirugía por los síntomas', color: C_AMBAR, detalle: ['Explicar que el dolor puede seguir después.', ...factores, ...(crece ? ['Además creció 2 mm o más.'] : [])] };
      if (crece) return { nivel: 'crece', titulo: 'Creció: volver a valorar', color: C_AMBAR, detalle: [`De ${dec(previo)} a ${dec(mm)} mm.`, 'Discutirlo con cirugía según el tamaño y los factores.', ...factores] };
      if (mm > 5 || f.length) return { nivel: 'vigilar', titulo: 'Vigilar con ultrasonido', color: C_AZUL, detalle: ['A los 6 meses, 1 año y 2 años.', 'Si no cambia en 2 años, terminar.', 'Si llega a 10 mm, operar. Si desaparece, terminar.', ...factores, ...cepNota] };
      return { nivel: 'nada', titulo: 'No necesita seguimiento', color: C_VERDE, detalle: ['Mide 5 mm o menos y no hay factores de riesgo.', 'Tranquilizar.'] };
    },
    format: r => formatear(r, 'Guía conjunta europea de 2022. No aplica si ya parece cáncer: pared rota, ganglios o invasión.')
  },
  {
    key: 'vbUrso',
    title: 'Colangitis biliar: ¿sirve el ursodesoxicólico?',
    accent: '#3f6b52',
    subtitle: 'Respuesta y dosis por peso',
    incompleteMsg: 'Llena el tiempo de tratamiento, la fosfatasa, la AST y la bilirrubina con sus límites.',
    fields: [
      { name: 'meses', id: 'vbUrT', label: 'Tiempo tomándolo', type: 'select', options: ops([['', 'Elegir'], ['m6', 'Menos de 6 meses'], ['m12', '6 a 11 meses'], ['m13', '12 meses o más']]) },
      { name: 'fa', id: 'vbUrA', label: 'Fosfatasa alcalina (U/L)', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'faL', id: 'vbUrB', label: 'Su límite superior', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'ast', id: 'vbUrC', label: 'AST (U/L)', type: 'number', min: 0, step: 1, row: 'b' },
      { name: 'astL', id: 'vbUrD', label: 'Su límite superior', type: 'number', min: 0, step: 1, row: 'b' },
      { name: 'bil', id: 'vbUrE', label: 'Bilirrubina (mg/dL)', type: 'number', min: 0, step: 0.1, row: 'c' },
      { name: 'bilL', id: 'vbUrF', label: 'Su límite superior', type: 'number', min: 0, step: 0.1, row: 'c' },
      { name: 'peso', id: 'vbUrP', label: 'Peso (kg)', type: 'number', min: 0, step: 0.5, required: false, row: 'd' },
      { name: 'dosis', id: 'vbUrQ', label: 'Dosis al día (mg)', type: 'number', min: 0, step: 50, required: false, row: 'd' },
      { name: 'desc', id: 'vbUrG', label: 'Cirrosis descompensada (ascitis, encefalopatía o sangrado por várices)', type: 'checkbox' }
    ],
    compute: v => {
      const n = Object.fromEntries(['fa', 'faL', 'ast', 'astL', 'bil', 'bilL', 'peso', 'dosis'].map(k => [k, num(v[k])]));
      if (!v.meses || ['fa', 'faL', 'ast', 'astL', 'bil', 'bilL'].some(k => n[k] == null)) return null;
      if (n.faL < 30 || n.faL > 500 || n.astL < 10 || n.astL > 100 || n.bilL < 0.5 || n.bilL > 3) return revisa('Revisa los límites', 'Son los valores máximos normales que imprime tu laboratorio.');
      if (n.fa <= 0 || n.ast <= 0 || n.bil <= 0 || n.bil > 60) return revisa('Revisa los resultados', 'La bilirrubina va en mg/dL.');
      if (n.peso != null && (n.peso < 25 || n.peso > 300)) return revisa('Revisa el peso', 'Va en kilogramos.');
      const fa = n.fa / n.faL, ast = n.ast / n.astL, bil = n.bil / n.bilL;
      const paris = fa <= 1.5 && ast <= 1.5 && bil <= 1, toronto = fa <= 1.67, ideal = fa <= 1 && bil <= 0.6;
      const mgkg = n.peso != null && n.dosis != null && n.dosis > 0 ? n.dosis / n.peso : null;
      const corta = mgkg != null && mgkg < 13, alta = mgkg != null && mgkg > 15;
      const detDosis = [];
      if (n.peso != null) detDosis.push(`Dosis para su peso: ${Math.round(n.peso * 13)} a ${Math.round(n.peso * 15)} mg al día.`);
      if (mgkg != null) detDosis.push(`Toma ${mgkg.toFixed(1)} mg/kg: ${corta ? 'le falta dosis' : alta ? 'arriba de lo recomendado' : 'correcta'}.`);
      const base = { fa, ast, bil, paris, toronto, ideal, mgkg };
      const valores = [`Fosfatasa a ${dec(fa)}, AST a ${dec(ast)} y bilirrubina a ${dec(bil)} veces su límite.`, `Paris II: ${paris ? 'cumple' : 'no cumple'}. Toronto: ${toronto ? 'cumple' : 'no cumple'}.`];
      const trasplante = n.bil >= 3;
      if (v.desc || trasplante) return { ...base, nivel: 'trasplante', titulo: 'Enviar a un centro de trasplante', color: C_ROJO, detalle: [v.desc ? 'Cirrosis descompensada: no usar elafibranor, seladelpar ni bezafibrato.' : 'Bilirrubina de 3 mg/dL o más. Descartar obstrucción.', 'Seguir el ursodesoxicólico.', ...valores, ...detDosis] };
      if (v.meses === 'm6') return { ...base, nivel: 'pronto', titulo: 'Todavía es pronto para decidir', color: C_AZUL, detalle: [...valores, 'Repetir a los 6 meses de tratamiento.', ...detDosis] };
      if (ideal) return { ...base, nivel: 'ideal', titulo: 'Respuesta ideal', color: C_VERDE, detalle: [...valores, 'Seguir igual, de por vida.', ...detDosis] };
      if (paris) return { ...base, nivel: 'bien', titulo: 'Responde lo suficiente', color: C_VERDE, detalle: [...valores, 'Seguir. En jóvenes o con más de 10 kPa conviene buscar la fosfatasa normal.', ...detDosis] };
      if (corta) return { ...base, nivel: 'dosis', titulo: 'No alcanza, pero la dosis es corta', color: C_AMBAR, detalle: ['Subirla y volver a medir antes de agregar otro fármaco.', ...valores, ...detDosis] };
      return { ...base, nivel: 'insuficiente', titulo: 'No alcanza: agregar un segundo fármaco', color: C_AMBAR, detalle: ['Antes: ¿lo toma?, ¿lo separa de la colestiramina?, ¿hay hepatitis autoinmune?', 'Agregar elafibranor, seladelpar o bezafibrato. No quitar el ursodesoxicólico.', ...valores, ...(mgkg == null ? ['Escribe peso y dosis para saber si es la correcta.'] : []), ...detDosis] };
    },
    format: r => formatear(r, 'Paris II: fosfatasa y AST de 1.5 veces o menos y bilirrubina normal. Toronto: fosfatasa de 1.67 veces o menos. Ideal: fosfatasa normal y bilirrubina de 0.6 veces o menos.')
  },
  {
    key: 'vbCep',
    title: 'Vigilancia de la colangitis esclerosante',
    accent: '#8c2e3a',
    subtitle: 'Qué estudios tocan',
    incompleteMsg: 'Contesta la edad y si tiene enfermedad intestinal.',
    fields: [
      { name: 'edad', id: 'vbCeE', label: 'Edad (años)', type: 'number', min: 0, step: 1, row: 'a' },
      { name: 'eii', id: 'vbCeI', label: 'Colitis ulcerosa o Crohn', type: 'select', options: ops([['', 'Elegir'], ['si', 'Sí'], ['no', 'No, con colonoscopia'], ['nose', 'Nunca se ha buscado']]), row: 'a' },
      { name: 'kpa', id: 'vbCeK', label: 'Rigidez (kPa)', type: 'number', min: 0, step: 0.1, required: false, row: 'b' },
      { name: 'plaq', id: 'vbCeP', label: 'Plaquetas (por mm³)', type: 'number', min: 0, step: 1000, required: false, row: 'b' },
      { name: 'peq', id: 'vbCeQ', label: 'Es de conducto pequeño', type: 'checkbox' },
      { name: 'cirr', id: 'vbCeC', label: 'Tiene cirrosis', type: 'checkbox' },
      { name: 'cambio', id: 'vbCeN', label: 'Cambio reciente: comezón nueva, pérdida de peso, ictericia, fiebre o CA 19-9 que sube', type: 'checkbox' }
    ],
    compute: v => {
      const edad = num(v.edad), kpa = num(v.kpa), plaq = num(v.plaq);
      if (edad == null || !v.eii) return null;
      if (edad < 1 || edad > 115) return revisa('Revisa la edad', 'Va en años cumplidos.');
      if (kpa != null && (kpa < 1.5 || kpa > 75)) return revisa('Revisa la rigidez', 'El equipo mide de 1.5 a 75 kPa.');
      if (plaq != null && plaq < 1000) return revisa('Revisa las plaquetas', 'Escribe el número completo, por ejemplo 180000.');
      const d = [];
      const cancer = edad >= 18 && !v.peq;
      d.push(cancer ? 'Vía biliar y vesícula: resonancia con colangiorresonancia cada año, con o sin CA 19-9.' : edad < 18 ? 'Vía biliar: no se vigila cáncer de rutina antes de los 18 años.' : 'Vía biliar: en la de conducto pequeño no se vigila cáncer de rutina. Repetir la resonancia cada 3 a 5 años por si avanza.');
      d.push(v.eii === 'si' ? (edad >= 15 ? 'Colon: colonoscopia con biopsias cada 1 a 2 años.' : 'Colon: vigilancia con colonoscopia desde los 15 años.') : v.eii === 'no' ? 'Colon: considerar otra colonoscopia a los 5 años, o antes si hay diarrea o sangre.' : 'Colon: colonoscopia con biopsias ahora, aunque no tenga síntomas.');
      const varices = (kpa != null && kpa > 20) || (plaq != null && plaq <= 150000);
      if (varices) d.push('Várices: endoscopia.');
      else if (v.cirr && (kpa == null || plaq == null)) d.push('Várices: faltan rigidez o plaquetas para decidir la endoscopia.');
      if (v.cirr) d.push('Hígado: vigilar cáncer como en toda cirrosis.');
      d.push('Hueso: densitometría al diagnóstico y cada 2 a 3 años.');
      d.push('Nutrición: vitaminas A, D, E y tiempo de protrombina cada año.');
      if (v.cambio) return { nivel: 'cambio', cancer, varices, titulo: 'Primero estudiar el cambio', color: C_ROJO, detalle: ['Colangiorresonancia pronto. Si hay una estrechez relevante, CPRE con cepillado.', 'Con fiebre: es colangitis, tratar hoy.', ...d] };
      return { nivel: 'rutina', cancer, varices, titulo: varices || v.eii === 'nose' ? 'Hay estudios pendientes ahora' : 'Plan de vigilancia', color: varices || v.eii === 'nose' ? C_AMBAR : C_AZUL, detalle: d };
    },
    format: r => formatear(r, 'Guía AASLD de 2023. Con pólipo de vesícula, usa también la otra herramienta.')
  }
];
