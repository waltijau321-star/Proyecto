// topics/radiografia-torax/calculators.js - calidad de la placa, índice cardiotorácico, tubo endotraqueal, sonda, mediastino y nódulo.
// Números: ver bibliografia[] de content.js.
//   rxCalidad: [1, 7, 17]. rxCardio: [1, 13]. rxTubo: [17, 18]. rxSonda: [17, 18]. rxMediastino: [14, 15]. rxNodulo: [1] (el volumen cambia con el
//   cubo del diámetro; la cuenta es geométrica y no usa la cifra de 104 % de esa revisión, que está mal calculada).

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
const PROYECCION = [['', 'Elegir'], ['pa', 'De pie, de espaldas al tubo (PA)'], ['ap', 'Portátil, sentado o acostado (AP)']];

export const calculators = [
  {
    key: 'rxCalidad',
    title: '¿Puedo confiar en esta placa?',
    accent: '#4b5a8a',
    subtitle: 'Qué hallazgos dejar en duda',
    incompleteMsg: 'Elige cómo se tomó la placa.',
    fields: [
      { name: 'proy', id: 'rxCaP', label: 'Cómo se tomó', type: 'select', options: ops([['', 'Elegir'], ['pa', 'De pie, de espaldas al tubo (PA)'], ['sent', 'Portátil, sentado (AP)'], ['acos', 'Portátil, acostado (AP)']]) },
      { name: 'vert', id: 'rxCaV', label: 'No se ven las vértebras detrás del corazón', type: 'checkbox' },
      { name: 'insp', id: 'rxCaI', label: 'Se tomó con poca inspiración', type: 'checkbox' },
      { name: 'rota', id: 'rxCaR', label: 'El paciente está rotado', type: 'checkbox' },
      { name: 'corte', id: 'rxCaC', label: 'Falta parte del tórax: un vértice o un ángulo', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.proy) return null;
      const d = [];
      if (v.proy !== 'pa') d.push('Corazón y mediastino: se ven más grandes de lo que son.');
      if (v.proy === 'acos') d.push('Neumotórax y derrame: pueden estar y no verse. Usar ultrasonido.');
      if (v.insp) d.push('Congestión: la poca inspiración la simula. No dar diurético solo por la placa.');
      if (v.vert) d.push('Lóbulos inferiores: lo que está detrás del corazón no se ve, y los vasos parecen más gruesos.');
      if (v.rota) d.push('Tráquea, mediastino y punta de los catéteres: la rotación los mueve de lugar.');
      if (v.corte) d.push('No sirve para descartar: repetirla completa.');
      if (!d.length) return { nivel: 'buena', dudas: 0, titulo: 'Placa confiable', color: C_VERDE, detalle: ['Leerla completa, en el mismo orden de siempre.', 'Aun así, una placa normal no descarta neumonía, embolia ni disección.'] };
      const fallas = [v.vert, v.insp, v.rota, v.corte].filter(Boolean).length;
      const mala = v.corte || fallas >= 2;
      return { nivel: mala ? 'repetir' : 'cautela', dudas: d.length, titulo: mala ? 'Repetirla, si el paciente lo permite' : 'Se puede leer, con estas dudas', color: mala ? C_ROJO : C_AMBAR, detalle: d };
    },
    format: r => formatear(r, 'Antes de repetir, ajustar el brillo y el contraste en la pantalla.')
  },
  {
    key: 'rxCardio',
    title: 'Índice cardiotorácico',
    accent: '#8a3d4a',
    subtitle: 'Ancho del corazón entre ancho del tórax',
    fields: [
      { name: 'cor', id: 'rxCoC', label: 'Ancho mayor del corazón (cm)', type: 'number', min: 4, max: 35, step: 0.1, placeholder: 'p. ej. 15.5', row: 'a' },
      { name: 'tor', id: 'rxCoT', label: 'Ancho mayor del tórax, por dentro de las costillas (cm)', type: 'number', min: 15, max: 50, step: 0.1, placeholder: 'p. ej. 28', row: 'a' },
      { name: 'proy', id: 'rxCoP', label: 'Cómo se tomó', type: 'select', options: ops(PROYECCION) }
    ],
    compute: v => {
      const c = num(v.cor), t = num(v.tor);
      if (c == null || t == null || !v.proy) return null;
      if (c < 4 || c > 35 || t < 15 || t > 50 || c >= t) return revisa('Revisa las medidas', 'El corazón debe medir menos que el tórax, y las dos van en centímetros.');
      const i = red(c / t, 2);
      const base = `Índice: ${i.toFixed(2)}.`;
      if (i < 0.5) return { indice: i, grande: false, titulo: 'Tamaño normal', color: C_VERDE, detalle: [base, 'No descarta insuficiencia cardiaca. Si hay sospecha, ecocardiograma.'] };
      if (v.proy === 'ap') return { indice: i, grande: null, titulo: 'No concluyente: la placa portátil agranda el corazón', color: C_AMBAR, detalle: [base, 'Comparar con una placa previa de pie, o repetirla así.', 'Si la decisión urge, ultrasonido del corazón en la cama.'] };
      return { indice: i, grande: true, titulo: 'Corazón grande', color: C_ROJO, detalle: [base, 'Descartar poca inspiración antes de darlo por bueno.', 'Buscar congestión y derrames. Pedir ecocardiograma.'] };
    },
    format: r => formatear(r, 'Medir en horizontal. Por sí solo acierta poco: es una razón para pedir el ecocardiograma, no un diagnóstico.')
  },
  {
    key: 'rxTubo',
    title: 'Tubo endotraqueal y carina',
    accent: '#3a6a5a',
    subtitle: '¿Está bien, muy abajo o muy arriba?',
    incompleteMsg: 'Anota la distancia y elige la posición del cuello.',
    fields: [
      { name: 'dist', id: 'rxTuD', label: 'De la punta a la carina (cm). Si está por debajo, anota 0', type: 'number', min: 0, max: 15, step: 0.1, placeholder: 'p. ej. 2.5' },
      { name: 'cuello', id: 'rxTuC', label: 'Cuello en la placa', type: 'select', options: ops([['', 'Elegir'], ['neutro', 'Neutro, o no se sabe'], ['flex', 'Flexionado: barbilla hacia el pecho'], ['ext', 'Extendido: cabeza hacia atrás']]) }
    ],
    compute: v => {
      const x = num(v.dist);
      if (x == null || !v.cuello) return null;
      if (x < 0 || x > 15) return revisa('Revisa la distancia', 'Se espera un valor entre 0 y 15 cm.');
      if (x === 0) return { neutra: null, mover: null, posicion: 'bronquio', titulo: 'Tubo en la carina o en un bronquio', color: C_ROJO, detalle: ['Retirarlo ahora, escuchar los dos lados y repetir la placa.', 'Casi siempre entra al derecho: el pulmón izquierdo se colapsa.', 'Buscar neumotórax del lado ventilado.'] };
      const n = red(x + (v.cuello === 'flex' ? 2 : v.cuello === 'ext' ? -2 : 0));
      const base = v.cuello === 'neutro' ? `Está a ${x} cm de la carina.` : n > 0 ? `Mide ${x} cm. Con el cuello neutro quedaría a unos ${n} cm.` : `Mide ${x} cm. Con el cuello neutro quedaría en la carina.`;
      if (n < 3) return { neutra: n, mover: red(5 - n), posicion: 'bajo', titulo: `Muy abajo: retirar unos ${red(5 - n)} cm`, color: C_ROJO, detalle: [base, 'La meta es 5 cm. Puede entrar al bronquio derecho al flexionar el cuello.', 'Anotar la nueva marca en los dientes y repetir la placa.'] };
      if (n > 7) return { neutra: n, mover: red(5 - n), posicion: 'alto', titulo: `Muy arriba: avanzar unos ${red(n - 5)} cm`, color: C_AMBAR, detalle: [base, 'Riesgo de extubación y de dañar las cuerdas vocales con el globo.', 'Avanzarlo con vigilancia, confirmar con capnografía y repetir la placa.'] };
      return { neutra: n, mover: 0, posicion: 'bien', titulo: 'Bien colocado', color: C_VERDE, detalle: [base, 'Anotar la marca en los dientes.', 'Revisar que los dos pulmones estén expandidos.'] };
    },
    format: r => formatear(r, 'Meta: 5 cm, con 2 de margen. La placa no prueba que esté en la tráquea: eso lo confirma la capnografía.')
  },
  {
    key: 'rxSonda',
    title: '¿Puedo usar la sonda nasogástrica?',
    accent: '#7a6a2f',
    subtitle: 'Cuatro cosas que ver antes de pasar la dieta',
    fields: [
      { name: 'media', id: 'rxSoM', label: 'Baja por la línea media', type: 'checkbox' },
      { name: 'carina', id: 'rxSoC', label: 'Cruza la carina sin seguir un bronquio', type: 'checkbox' },
      { name: 'diaf', id: 'rxSoD', label: 'Cruza el diafragma', type: 'checkbox' },
      { name: 'punta', id: 'rxSoP', label: 'La punta y los orificios quedan en el estómago', type: 'checkbox' },
      { name: 'bronq', id: 'rxSoB', label: 'Se desvía hacia un bronquio o hacia el pulmón', type: 'checkbox' }
    ],
    compute: v => {
      if (v.bronq) return { usar: false, faltan: null, titulo: 'No usar: está en la vía aérea', color: C_ROJO, detalle: ['Retirarla completa. No basta con jalarla unos centímetros.', 'Buscar neumotórax en esta placa y repetirla después de retirar la sonda.', 'Volver a colocarla y pedir otra placa.'] };
      const f = [];
      if (!v.media) f.push('que baje por la línea media');
      if (!v.carina) f.push('que cruce la carina sin seguir un bronquio');
      if (!v.diaf) f.push('que cruce el diafragma');
      if (!v.punta) f.push('que la punta y los orificios queden en el estómago');
      if (!f.length) return { usar: true, faltan: 0, titulo: 'Se puede usar', color: C_VERDE, detalle: ['Escribirlo en la nota, con hora y nombre.', 'Anotar la marca en la nariz: si cambia, volver a confirmar.'] };
      const alta = v.media && v.carina && v.diaf;
      return { usar: false, faltan: f.length, titulo: 'Todavía no', color: C_AMBAR, detalle: [...f.map(x => 'Falta ver ' + x + '.'), alta ? 'Avanzarla unos centímetros y repetir la placa.' : 'Pedir una placa que incluya la parte alta del abdomen, o recolocarla.'] };
    },
    format: r => formatear(r, 'Escuchar aire en el estómago no confirma. La sonda delgada para duodeno llega más lejos a propósito.')
  },
  {
    key: 'rxMediastino',
    title: 'Ancho del mediastino',
    accent: '#6b2f3a',
    subtitle: 'Cuando se sospecha disección aórtica',
    fields: [
      { name: 'cm', id: 'rxMeC', label: 'Ancho a la altura del botón aórtico (cm)', type: 'number', min: 3, max: 20, step: 0.1, placeholder: 'p. ej. 8.2' },
      { name: 'proy', id: 'rxMeP', label: 'Cómo se tomó', type: 'select', options: ops(PROYECCION) },
      { name: 'alto', id: 'rxMeA', label: 'Dolor desgarrante, pulsos distintos o déficit neurológico', type: 'checkbox' }
    ],
    compute: v => {
      const x = num(v.cm);
      if (x == null || !v.proy) return null;
      if (x < 3 || x > 20) return revisa('Revisa la medida', 'Se espera un valor entre 3 y 20 cm.');
      const corte = v.proy === 'pa' ? 7.45 : 8.65;
      const ancho = x >= corte;
      const base = ancho ? `${x} cm: por arriba del corte de ${corte} cm.` : `${x} cm: por debajo del corte de ${corte} cm.`;
      const dato = v.proy === 'pa' ? 'De pie, ese corte detectó 90 de cada 100 disecciones.' : 'En portátil, ese corte detectó solo 72 de cada 100 disecciones.';
      if (v.alto) return { ancho, corte, titulo: 'Angiotomografía de aorta, mida lo que mida', color: C_ROJO, detalle: [base, 'Con esos datos el riesgo es alto y la placa no lo quita.', 'No anticoagular ni trombolizar antes de verla.'] };
      if (ancho) return { ancho, corte, titulo: 'Mediastino ancho: buscar la causa', color: C_AMBAR, detalle: [base, dato, 'Con dolor de pecho, angiotomografía. Sin dolor, comparar con la placa previa.'] };
      return { ancho, corte, titulo: 'No está ancho, pero no descarta disección', color: C_AZUL, detalle: [base, dato, 'Si hay dolor de pecho sin explicación: escala de riesgo de disección y dímero D.'] };
    },
    format: r => formatear(r, 'Los cortes salen de un solo estudio, en disecciones ya confirmadas. En la práctica aciertan menos.')
  },
  {
    key: 'rxNodulo',
    title: 'Crecimiento de un nódulo',
    accent: '#7a4a2f',
    subtitle: 'Cuánto cambió su volumen entre dos estudios',
    fields: [
      { name: 'd1', id: 'rxNoA', label: 'Diámetro anterior (mm)', type: 'number', min: 3, max: 150, step: 0.5, placeholder: 'p. ej. 12', row: 'a' },
      { name: 'd2', id: 'rxNoB', label: 'Diámetro actual (mm)', type: 'number', min: 3, max: 150, step: 0.5, placeholder: 'p. ej. 15', row: 'a' },
      { name: 'dias', id: 'rxNoD', label: 'Días entre los dos estudios', type: 'number', min: 1, max: 7300, step: 1, placeholder: 'p. ej. 180' }
    ],
    compute: v => {
      const a = num(v.d1), b = num(v.d2), t = num(v.dias);
      if (a == null || b == null || t == null) return null;
      if (a < 3 || b < 3 || a > 150 || b > 150 || t < 1 || t > 7300) return revisa('Revisa los datos', 'Diámetros de 3 a 150 mm y de 1 a 7300 días.');
      const razon = (b / a) ** 3;
      const pct = Math.round((razon - 1) * 100);
      if (b === a) return { razon: 1, duplica: null, titulo: 'Sin cambio de tamaño', color: C_VERDE, detalle: ['La estabilidad tranquiliza más cuanto más tiempo ha pasado.', 'Decidir con el tamaño, la forma y el riesgo del paciente si aún hace falta tomografía.'] };
      if (b < a) return { razon: red(razon, 2), duplica: null, titulo: 'Más pequeño que antes', color: C_VERDE, detalle: [`El volumen bajó ${-pct} %.`, 'Apunta a algo que se está resolviendo. Confirmar que desaparezca.'] };
      const dup = Math.round(t * Math.LN2 / Math.log(razon));
      const det = [`El volumen aumentó ${pct} %.`, `A este ritmo, se duplica en unos ${dup} días.`];
      if (razon >= 2) return { razon: red(razon, 2), duplica: dup, titulo: 'Creció: al menos el doble de volumen', color: C_ROJO, detalle: [...det, 'Tomografía y referencia sin esperar otra placa.'] };
      return { razon: red(razon, 2), duplica: dup, titulo: 'Parece haber crecido', color: C_AMBAR, detalle: [...det, 'En la placa, un cambio pequeño puede ser de la medición. Confirmar con tomografía.'] };
    },
    format: r => formatear(r, 'Supone un nódulo redondo. Un 26 % más de diámetro ya es el doble de volumen.')
  }
];
