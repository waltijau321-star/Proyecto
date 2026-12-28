// topics/paracentesis-toracocentesis-puncion-lumbar/calculators.js - albúmina, líquido ascítico, coagulación, tomografía previa y punción traumática.
// Números: ver bibliografia[] de content.js.
//   punAlbumina: [3] (8 g por litro) y [4] (6 a 8 g por litro). punAscitis: [3, 4, 5]. punCoag: [3, 5, 6] y, para la lumbar, [12, 13, 17].
//   punTc: [15] y [12]. punTrauma: fórmulas citadas por [13].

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
const red = (x, d = 1) => Number(x.toFixed(d));
const miles = x => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export const calculators = [
  {
    key: 'punAlbumina',
    title: 'Albúmina después de la paracentesis',
    accent: '#3f6b52',
    subtitle: 'Cirrosis con ascitis',
    fields: [
      { name: 'lit', id: 'punAlbL', label: 'Líquido extraído (litros)', type: 'number', min: 0.1, max: 30, step: 0.1, placeholder: 'p. ej. 7' },
      { name: 'riesgo', id: 'punAlbR', label: 'Falla hepática aguda sobre crónica o riesgo alto de lesión renal', type: 'checkbox' }
    ],
    compute: v => {
      const l = num(v.lit);
      if (l == null) return null;
      if (l <= 0 || l > 30) return revisa('Revisa los litros', 'Se espera un valor entre 0.1 y 30.');
      const g = red(l * 8), g6 = red(l * 6);
      const fr = Math.ceil(red(g / 10, 2));
      const d = [`A 8 g por litro: ${g} g. La guía estadounidense acepta de 6 a 8 g por litro: de ${g6} a ${g} g.`, `Al 20 %, un frasco de 50 mL trae 10 g: ${fr} ${fr === 1 ? 'frasco' : 'frascos'}.`];
      if (l > 8) d.push('Más de 8 litros en una sesión sube el riesgo de disfunción circulatoria. Vigilar presión, creatinina y sodio.');
      if (l > 5) return { gramos: g, frascos: fr, titulo: `Dar ${g} g de albúmina`, color: C_VERDE, detalle: d };
      if (v.riesgo) return { gramos: g, frascos: fr, titulo: `Considerar ${g} g de albúmina`, color: C_AMBAR, detalle: ['Sacó 5 litros o menos, pero tiene riesgo alto.', ...d] };
      return { gramos: 0, frascos: 0, titulo: 'No hace falta albúmina', color: C_AZUL, detalle: ['Con 5 litros o menos y sin riesgo alto, no se da de rutina.'] };
    },
    format: r => formatear(r, 'La dosis cuenta todos los litros extraídos, no solo los que pasan de 5. Se da al terminar. Es para cirrosis; en ascitis por cáncer no aplica igual.')
  },
  {
    key: 'punAscitis',
    title: 'Cómo leer el líquido ascítico',
    accent: '#8a6a2e',
    subtitle: 'Gradiente, proteína y neutrófilos',
    fields: [
      { name: 'as', id: 'punAscS', label: 'Albúmina en sangre (g/dL)', type: 'number', min: 0.5, max: 6, step: 0.1, placeholder: 'p. ej. 2.8', row: 'a' },
      { name: 'al', id: 'punAscL', label: 'Albúmina en líquido (g/dL)', type: 'number', min: 0, max: 6, step: 0.1, placeholder: 'p. ej. 0.9', row: 'a' },
      { name: 'pt', id: 'punAscP', required: false, label: 'Proteína total del líquido (g/dL)', type: 'number', min: 0, max: 10, step: 0.1, placeholder: 'p. ej. 1.2' },
      { name: 'leu', id: 'punAscW', required: false, label: 'Leucocitos por mm³', type: 'number', min: 0, max: 200000, step: 1, placeholder: 'p. ej. 600', row: 'b' },
      { name: 'neu', id: 'punAscN', required: false, label: 'Neutrófilos (%)', type: 'number', min: 0, max: 100, step: 1, placeholder: 'p. ej. 70', row: 'b' }
    ],
    compute: v => {
      const s = num(v.as), l = num(v.al), p = num(v.pt), w = num(v.leu), n = num(v.neu);
      if (s == null || l == null) return null;
      if (s < 0.5 || s > 6 || l < 0 || l > 6) return revisa('Revisa la albúmina', 'Va en g/dL. Si el laboratorio la da en g/L, divide entre 10.');
      if (n != null && (n < 0 || n > 100)) return revisa('Revisa los neutrófilos', 'Van en porcentaje, de 0 a 100.');
      const gasa = red(s - l, 2);
      if (gasa < 0) return revisa('Revisa los datos', 'La albúmina del líquido no debería ser mayor que la de la sangre.');
      const pmn = w != null && n != null ? Math.round(w * n / 100) : null;
      const d = [];
      if (gasa >= 1.1) {
        d.push(`Gradiente de ${gasa}: hipertensión portal.`);
        if (p != null) d.push(p >= 2.5 ? 'Proteína de 2.5 o más: pensar en corazón o en Budd-Chiari temprano.' : 'Proteína menor de 2.5: apoya cirrosis.');
      } else d.push(`Gradiente de ${gasa}: buscar cáncer peritoneal, tuberculosis, páncreas o síndrome nefrótico.`);
      if (p != null && p < 1.5) d.push('Proteína menor de 1.5: más riesgo de peritonitis bacteriana espontánea.');
      let titulo = gasa >= 1.1 ? 'Ascitis por hipertensión portal' : 'Ascitis sin hipertensión portal', color = gasa >= 1.1 ? C_AZUL : C_AMBAR;
      if (pmn != null) {
        if (pmn > 250) {
          titulo = 'Ascitis infectada: tratar hoy'; color = C_ROJO;
          d.unshift(`${miles(pmn)} neutrófilos por mm³: pasa de 250. Antibiótico sin esperar el cultivo.`);
          d.push('Si hay varios gérmenes, dolor localizado o no mejora: tomografía, por posible perforación.');
        } else d.unshift(`${miles(pmn)} neutrófilos por mm³: no pasa de 250.`);
      } else d.push('Falta la cuenta de neutrófilos: es lo que descarta infección.');
      return { gasa, pmn, titulo, color, detalle: d };
    },
    format: r => formatear(r, 'Las dos albúminas deben ser del mismo día. El gradiente orienta la causa; no la confirma.')
  },
  {
    key: 'punCoag',
    title: 'Plaquetas e INR antes de puncionar',
    accent: '#8c2e3a',
    subtitle: 'Cuándo seguir y cuándo corregir',
    incompleteMsg: 'Elige el procedimiento y anota las plaquetas.',
    fields: [
      { name: 'proc', id: 'punCoP', label: 'Procedimiento', type: 'select', options: ops([['', 'Elegir'], ['abd', 'Paracentesis'], ['tor', 'Toracocentesis con aguja o catéter fino'], ['lum', 'Punción lumbar']]) },
      { name: 'plq', id: 'punCoQ', label: 'Plaquetas (miles por µL)', type: 'number', min: 0, max: 1500, step: 1, placeholder: 'p. ej. 45', row: 'a' },
      { name: 'inr', id: 'punCoI', required: false, label: 'INR, si se conoce', type: 'number', min: 0.5, max: 15, step: 0.1, placeholder: 'p. ej. 1.8', row: 'a' },
      { name: 'cid', id: 'punCoC', label: 'Coagulación intravascular diseminada, o sangra por varios sitios', type: 'checkbox' },
      { name: 'aco', id: 'punCoA', label: 'Toma anticoagulante', type: 'checkbox' },
      { name: 'dual', id: 'punCoD', label: 'Toma aspirina con clopidogrel o similar', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.proc) return null;
      const q = num(v.plq), i = num(v.inr);
      if (q == null) return null;
      if (q < 0 || q > 1500) return revisa('Revisa las plaquetas', 'Van en miles: 45,000 se anota 45.');
      if (i != null && (i < 0.5 || i > 15)) return revisa('Revisa el INR', 'Se espera un valor entre 0.5 y 15.');
      const d = [];
      if (v.cid) return { nivel: 'alto', titulo: 'No puncionar todavía', color: C_ROJO, detalle: [v.proc === 'abd' ? 'En la paracentesis, la coagulación intravascular diseminada es contraindicación absoluta.' : 'El riesgo es alto aunque el procedimiento sea menor.', 'Tratar la causa y corregir lo que falte. Hablar con hematología.', 'Un sangrado por várices no cuenta aquí: en ese caso la paracentesis sí se hace.'] };
      if (v.proc === 'lum') {
        let nivel = 'ok';
        if (q < 20) { nivel = 'alto'; d.push('Menos de 20,000 plaquetas: debajo de todos los cortes publicados. Transfundir o diferir.'); }
        else if (q <= 40) { nivel = 'medio'; d.push('Entre 20,000 y 40,000: el consenso europeo pide más de 40,000. Solo si es urgente y con hematología.'); }
        else if (q < 50) { nivel = 'medio'; d.push('Entre 40,000 y 50,000: cumple el corte europeo, no el de 50,000 que usan otras guías. Decidir según la urgencia.'); }
        else d.push('50,000 o más plaquetas: cumple todos los cortes.');
        if (i != null) { if (i >= 1.5) { nivel = 'alto'; d.push('INR de 1.5 o más: corregir antes, si se puede.'); } else d.push('INR menor de 1.5: adecuado.'); }
        else d.push('Falta el INR: se pide antes de una punción lumbar.');
        if (v.aco) { nivel = 'alto'; d.push('Con anticoagulante no se punciona, salvo que el beneficio supere el riesgo. Suspenderlo antes si se puede.'); }
        if (v.dual) { if (nivel === 'ok') nivel = 'medio'; d.push('Doble antiagregante: seguir la aspirina y suspender el otro 1 a 2 semanas si no es urgente y el corazón lo permite.'); }
        const t = { ok: ['Se puede hacer la punción lumbar', C_VERDE], medio: ['Decidir según la urgencia', C_AMBAR], alto: ['Corregir antes de la punción lumbar', C_ROJO] }[nivel];
        return { nivel, titulo: t[0], color: t[1], detalle: d };
      }
      let nivel = 'ok';
      if (q < 20) { nivel = 'medio'; d.push('Menos de 20,000 plaquetas: muchos expertos transfunden o difieren si no es urgente.'); }
      else d.push('20,000 plaquetas o más: no transfundir de rutina.');
      if (i != null) {
        if (i > 3.5) { nivel = 'medio'; d.push('INR mayor de 3.5: si es por warfarina, valorar corregir. En cirrosis, el INR no predice el sangrado.'); }
        else d.push('Este INR no obliga a dar plasma.');
      }
      if (v.aco) d.push('Con anticoagulante: si es urgente, seguir. Si es programada, valorar omitir la dosis de 24 horas antes. No hacer puente con heparina.');
      if (v.dual) d.push('Con doble antiagregante: no suspender si hay stent reciente sin hablar con cardiología.');
      d.push('Usar ultrasonido y aguja fina.');
      return { nivel, titulo: nivel === 'ok' ? 'Se puede puncionar sin corregir' : 'Valorar antes de puncionar', color: nivel === 'ok' ? C_VERDE : C_AMBAR, detalle: d };
    },
    format: r => formatear(r, 'Los cortes son consenso de expertos, no ensayos. No aplica a tubo de tórax, biopsia ni catéter tunelizado, que piden más de 50,000 plaquetas.')
  },
  {
    key: 'punTc',
    title: '¿Tomografía antes de la punción lumbar?',
    accent: '#3d5a73',
    subtitle: 'Adulto con sospecha de meningitis',
    fields: [
      { name: 'inm', id: 'punTcI', label: 'Inmunosupresión: VIH, trasplante o fármacos', type: 'checkbox' },
      { name: 'snc', id: 'punTcS', label: 'Enfermedad previa del sistema nervioso: masa, infarto o infección focal', type: 'checkbox' },
      { name: 'cri', id: 'punTcC', label: 'Convulsión nueva en la última semana', type: 'checkbox' },
      { name: 'pap', id: 'punTcP', label: 'Papiledema', type: 'checkbox' },
      { name: 'con', id: 'punTcN', label: 'Alteración del estado de alerta', type: 'checkbox' },
      { name: 'foc', id: 'punTcF', label: 'Déficit neurológico focal', type: 'checkbox' },
      { name: 'mas', id: 'punTcM', label: 'La tomografía ya mostró desviación de la línea media o masa en fosa posterior', type: 'checkbox' }
    ],
    compute: v => {
      const n = ['inm', 'snc', 'cri', 'pap', 'con', 'foc'].filter(k => v[k]).length;
      if (v.mas) return { n, conducta: 'no', titulo: 'No hacer la punción lumbar', color: C_ROJO, detalle: ['Hay riesgo de herniación.', 'Seguir el antibiótico y hablar con neurocirugía.', 'Hemocultivos: pueden dar el germen.'] };
      if (n) return { n, conducta: 'tc', titulo: 'Tomografía primero', color: C_AMBAR, detalle: [`${n} ${n === 1 ? 'dato' : 'datos'} de los seis. Basta uno.`, 'No esperar para tratar: hemocultivos, dexametasona y antibiótico antes de ir a tomografía.', 'Si no hay efecto de masa, puncionar al regresar.'] };
      return { n, conducta: 'directa', titulo: 'Puncionar sin tomografía', color: C_VERDE, detalle: ['Ninguno de los seis datos.', 'Revisar plaquetas, anticoagulantes y la piel del sitio.', 'Si la punción se va a retrasar, tratar primero.'] };
    },
    format: r => formatear(r, 'Criterios de la IDSA de 2004 para meningitis bacteriana del adulto. Marcar «papiledema» solo si se vio el fondo de ojo; si no se pudo ver, tenerlo en cuenta.')
  },
  {
    key: 'punTrauma',
    title: 'Punción lumbar con sangre: leucocitos esperados',
    accent: '#6b4a6e',
    subtitle: 'Líquido cefalorraquídeo traumático',
    fields: [
      { name: 'er', id: 'punTrE', label: 'Eritrocitos en el líquido (por mm³)', type: 'number', min: 0, max: 5000000, step: 1, placeholder: 'p. ej. 10000', row: 'a' },
      { name: 'le', id: 'punTrL', label: 'Leucocitos en el líquido (por mm³)', type: 'number', min: 0, max: 200000, step: 1, placeholder: 'p. ej. 25', row: 'a' },
      { name: 'ls', id: 'punTrS', required: false, label: 'Leucocitos en sangre (miles por µL)', type: 'number', min: 0.1, max: 500, step: 0.1, placeholder: 'p. ej. 10', row: 'b' },
      { name: 'es', id: 'punTrG', required: false, label: 'Eritrocitos en sangre (millones por µL)', type: 'number', min: 0.5, max: 9, step: 0.1, placeholder: 'p. ej. 4.5', row: 'b' }
    ],
    compute: v => {
      const er = num(v.er), le = num(v.le), ls = num(v.ls), es = num(v.es);
      if (er == null || le == null) return null;
      if (er < 0 || le < 0) return revisa('Revisa los datos', 'Las cuentas no pueden ser negativas.');
      if (es != null && (es < 0.5 || es > 9)) return revisa('Revisa los eritrocitos en sangre', 'Van en millones: 4,500,000 se anota 4.5.');
      const regla = er / 1000;
      const formula = ls != null && es != null ? er * (ls * 1000) / (es * 1e6) : null;
      const esp = Math.max(regla, formula ?? 0);
      const exceso = le - esp;
      const d = [`Regla rápida, 1 leucocito por cada 1,000 eritrocitos: ${red(regla)}.`];
      if (formula != null) d.push(`Con la biometría: ${red(formula)}.`);
      d.push(`Leucocitos contados: ${miles(le)}.`);
      if (er < 2000) d.push('Menos de 2,000 eritrocitos y sin xantocromía: apoya descartar hemorragia subaracnoidea.');
      else d.push('2,000 eritrocitos o más: no basta para descartar hemorragia subaracnoidea. Buscar xantocromía.');
      const mas = exceso > 5;
      return { esperado: red(esp), titulo: mas ? 'Hay más leucocitos de los que explica la sangre' : 'La sangre puede explicar los leucocitos', color: mas ? C_ROJO : C_AZUL, detalle: d };
    },
    format: r => formatear(r, 'Ninguna corrección es confiable para decidir sola. Si se sospecha meningitis, tratar y repetir la punción en los días siguientes. El margen de 5 leucocitos es una tolerancia práctica de esta herramienta.')
  }
];
