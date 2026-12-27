// topics/hemodialisis-dialisis-peritoneal/calculators.js - Momento de iniciar, spKt/V, velocidad de extracción, peritonitis y catéter infectado.
// Números: ver bibliografia[] de content.js.
//   dlInicio: indicaciones de [1], corte sin síntomas de [2]. dlKtv: fórmula de segunda generación y metas de [3].
//   dlUf: cortes de [4]. dlPeritonitis: criterios de [12]. dlCateter: motivos de retiro de [5] y [8].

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
    key: 'dlInicio',
    title: '¿Es momento de iniciar diálisis?',
    accent: '#2f5f73',
    subtitle: 'Enfermedad renal crónica avanzada',
    fields: [
      { name: 'fg', id: 'dlInicioFg', label: 'Filtrado (mL/min/1.73 m²)', type: 'number', min: 1, max: 120, step: 1, placeholder: 'p. ej. 9' },
      { name: 'urg', id: 'dlInicioUrg', label: 'Potasio con cambios en el electrocardiograma, edema pulmonar que no cede, pericarditis o convulsiones', type: 'checkbox' },
      { name: 'sint', id: 'dlInicioSint', label: 'Náusea, comezón intensa, confusión o desnutrición sin otra causa', type: 'checkbox' },
      { name: 'med', id: 'dlInicioMed', label: 'Líquido, presión, potasio o acidosis que no se controlan con medicinas', type: 'checkbox' },
      { name: 'no', id: 'dlInicioNo', label: 'Prefiere no dializarse', type: 'checkbox' }
    ],
    compute: v => {
      const f = num(v.fg);
      if (f == null) return null;
      if (f <= 0 || f > 150) return { titulo: 'Revisa el filtrado', color: C_AMBAR, detalle: ['Se espera un valor entre 1 y 150.'] };
      if (v.no) return { titulo: 'Manejo sin diálisis', color: C_AZUL, detalle: [...(v.urg ? ['Es una urgencia: hablar hoy con la persona y su familia, y aliviar la falta de aire.'] : []), 'Confirmar que decidió con información completa.', 'Tratar los síntomas, con cuidados paliativos y nefrología.', 'Dejar un plan escrito para las crisis. Puede cambiar de opinión.'] };
      if (v.urg) return { titulo: 'Diálisis hoy', color: C_ROJO, detalle: ['Llamar a nefrología ahora.', 'Con cambios por potasio: calcio por vena sin esperar la diálisis.', ...(f >= 15 ? ['Filtrado de 15 o más: buscar una lesión renal aguda u otra causa.'] : [])] };
      if (v.sint || v.med) {
        if (f >= 15) return { titulo: 'Buscar otra causa primero', color: C_AMBAR, detalle: ['Con un filtrado de 15 o más, los síntomas pueden venir de otro lado.', 'Ajustar el tratamiento y comentarlo con nefrología.'] };
        return { titulo: 'Hay indicación: planear el inicio', color: C_ROJO, detalle: ['Nefrología en estos días.', 'Definir modalidad y acceso. Revisar si puede trasplantarse.', 'Primera sesión corta y suave si la urea es muy alta.'] };
      }
      if (f <= 7) return { titulo: 'Sin síntomas, pero considerarlo', color: C_AMBAR, detalle: ['NICE sugiere considerarlo con un filtrado de 5 a 7, aun sin síntomas.', 'Preguntar qué dejó de comer o de hacer: la uremia avanza lento.'] };
      if (f < 20) return { titulo: 'No iniciar todavía: preparar', color: C_VERDE, detalle: ['El número solo no obliga a dializar.', 'Valorar trasplante y elegir modalidad.', 'Fístula si es probable que inicie en 12 meses.'] };
      return { titulo: 'No está indicada', color: C_VERDE, detalle: [f < 30 ? 'Debe seguirlo nefrología y empezar a conocer sus opciones.' : 'Seguir el plan de la enfermedad renal crónica.'] };
    },
    format: r => formatear(r, 'KDIGO 2024 y NICE. La decisión es clínica y compartida. Para lesión renal aguda, ver ese tema.')
  },
  {
    key: 'dlKtv',
    title: 'Dosis de hemodiálisis (spKt/V)',
    accent: '#4b5a8a',
    subtitle: 'Esquema de 3 sesiones por semana',
    fields: [
      { name: 'pre', id: 'dlKtvPre', label: 'Urea o BUN antes', type: 'number', min: 1, max: 600, step: 1, placeholder: 'p. ej. 70', row: 'a' },
      { name: 'post', id: 'dlKtvPost', label: 'Urea o BUN después', type: 'number', min: 1, max: 600, step: 1, placeholder: 'p. ej. 20', row: 'a' },
      { name: 'h', id: 'dlKtvH', label: 'Duración (horas)', type: 'number', min: 1, max: 10, step: 0.25, placeholder: 'p. ej. 4', row: 'b' },
      { name: 'uf', id: 'dlKtvUf', label: 'Líquido extraído (L)', type: 'number', min: 0, max: 8, step: 0.1, placeholder: 'p. ej. 2.5', row: 'b' },
      { name: 'kg', id: 'dlKtvKg', label: 'Peso al terminar (kg)', type: 'number', min: 20, max: 250, step: 0.5, placeholder: 'p. ej. 70' }
    ],
    compute: v => {
      const a = num(v.pre), b = num(v.post), h = num(v.h), u = num(v.uf), k = num(v.kg);
      if ([a, b, h, u, k].some(x => x == null)) return null;
      if (a <= 0 || b <= 0 || b >= a) return { titulo: 'Revisa la urea', color: C_AMBAR, detalle: ['La de después debe ser menor que la de antes. Usar la misma unidad en las dos.'] };
      if (h <= 0 || h > 12) return { titulo: 'Revisa la duración', color: C_AMBAR, detalle: ['Va en horas.'] };
      if (u < 0 || u > 10) return { titulo: 'Revisa el líquido', color: C_AMBAR, detalle: ['Va en litros, no en mililitros.'] };
      if (k < 20 || k > 300) return { titulo: 'Revisa el peso', color: C_AMBAR, detalle: ['Va en kilogramos.'] };
      const R = b / a, x = R - 0.008 * h;
      if (x <= 0.02) return { titulo: 'Revisa la urea', color: C_AMBAR, detalle: ['La urea final es demasiado baja para la fórmula. Verificar cómo se tomó la muestra.'] };
      const ktv = -Math.log(x) + (4 - 3.5 * R) * u / k, t = ktv.toFixed(2), urr = Math.round((1 - R) * 100), d = [`La urea bajó ${urr} %.`];
      const z = Number(t);
      if (h < 3) d.push('Sesión menor de 3 horas: KDOQI pide al menos 3 si casi no hay función renal.');
      if (z >= 1.4) return { titulo: `spKt/V de ${t}: en meta`, color: C_VERDE, detalle: [...d, 'Mirar también peso seco, nutrición y potasio.'] };
      if (z >= 1.2) return { titulo: `spKt/V de ${t}: mínimo aceptable`, color: C_AMBAR, detalle: [...d, 'La meta es 1.4. Revisar las horas reales y el acceso.'] };
      return { titulo: `spKt/V de ${t}: dosis baja`, color: C_ROJO, detalle: [...d, 'Confirmar que completó la sesión y que la muestra se tomó bien.', 'Primero alargar la sesión. Después, revisar el flujo del acceso.', 'Con buena función renal residual puede bastar una dosis menor.'] };
    },
    format: r => formatear(r, 'Fórmula de Daugirdas y metas de KDOQI 2015. Solo para 3 sesiones por semana. El Reino Unido usa eKt/V, que da un valor más bajo con la misma sesión.')
  },
  {
    key: 'dlUf',
    title: 'Velocidad de extracción de líquido',
    accent: '#8a6a2e',
    subtitle: 'Antes de programar la sesión',
    fields: [
      { name: 'l', id: 'dlUfL', label: 'Líquido por sacar (L)', type: 'number', min: 0.1, max: 10, step: 0.1, placeholder: 'p. ej. 3' , row: 'a' },
      { name: 'h', id: 'dlUfH', label: 'Duración (horas)', type: 'number', min: 1, max: 12, step: 0.25, placeholder: 'p. ej. 4', row: 'a' },
      { name: 'kg', id: 'dlUfKg', label: 'Peso seco (kg)', type: 'number', min: 20, max: 250, step: 0.5, placeholder: 'p. ej. 70' }
    ],
    compute: v => {
      const l = num(v.l), h = num(v.h), k = num(v.kg);
      if (l == null || h == null || k == null) return null;
      if (l <= 0 || l > 15) return { titulo: 'Revisa el líquido', color: C_AMBAR, detalle: ['Va en litros, no en mililitros.'] };
      if (h <= 0 || h > 24) return { titulo: 'Revisa la duración', color: C_AMBAR, detalle: ['Va en horas.'] };
      if (k < 20 || k > 300) return { titulo: 'Revisa el peso', color: C_AMBAR, detalle: ['Va en kilogramos.'] };
      const r = Math.round(l * 10000 / h / k) / 10, horas = Math.ceil(l * 1000 / k / 10 * 4 - 1e-9) / 4, d = [];
      if (r > 10) d.push(horas <= 8 ? `Para bajar a 10 mL/kg/h: ${horas} horas.` : 'No cabe en una sola sesión: repartirlo en dos.');
      if (r <= 10) return { titulo: `${r} mL/kg/h: en meta`, color: C_VERDE, detalle: ['Vigilar la presión de todos modos.'] };
      if (r <= 13) return { titulo: `${r} mL/kg/h: riesgo intermedio`, color: C_AMBAR, detalle: [...d, 'Alargar la sesión y revisar la sal en la dieta.'] };
      return { titulo: `${r} mL/kg/h: evitar`, color: C_ROJO, detalle: [...d, 'Por arriba de 13 la mortalidad fue 59 % mayor.', 'Sesión más larga o una sesión extra. Menos sal entre sesiones.'] };
    },
    format: r => formatear(r, 'Guía del Reino Unido 2019. Los cortes vienen de estudios observacionales. Con edema pulmonar, la prioridad es sacar el líquido, con vigilancia estrecha.')
  },
  {
    key: 'dlPeritonitis',
    title: '¿Es peritonitis?',
    accent: '#8c5a2e',
    subtitle: 'Paciente en diálisis peritoneal',
    fields: [
      { name: 'sint', id: 'dlPeritonitisSint', label: 'Dolor abdominal o líquido turbio', type: 'checkbox' },
      { name: 'cel', id: 'dlPeritonitisCel', label: 'Células por µL', type: 'number', min: 0, max: 100000, step: 1, placeholder: 'p. ej. 850', row: 'a', required: false },
      { name: 'pmn', id: 'dlPeritonitisPmn', label: 'Neutrófilos (%)', type: 'number', min: 0, max: 100, step: 1, placeholder: 'p. ej. 80', row: 'a', required: false },
      { name: 'cult', id: 'dlPeritonitisCult', label: 'Cultivo', type: 'select', options: ops([['', 'Selecciona'], ['pend', 'Pendiente'], ['neg', 'Negativo'], ['pos', 'Positivo'], ['hongo', 'Positivo para hongos']]) },
      { name: 'corta', id: 'dlPeritonitisCorta', label: 'El líquido estuvo menos de 2 horas (máquina)', type: 'checkbox' },
      { name: 'sepsis', id: 'dlPeritonitisSepsis', label: 'Presión baja o datos de sepsis', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.cult) return null;
      const c = num(v.cel), p = num(v.pmn);
      if ((c != null && c < 0) || (p != null && (p < 0 || p > 100))) return { titulo: 'Revisa los números', color: C_AMBAR, detalle: ['Células por µL y neutrófilos en porcentaje.'] };
      const alto = p != null && p > 50 && ((c != null && c > 100) || v.corta), pos = v.cult === 'pos' || v.cult === 'hongo';
      const n = (v.sint ? 1 : 0) + (alto ? 1 : 0) + (pos ? 1 : 0);
      const tx = [v.sepsis ? 'Antibiótico por la vena ahora, y terapia intensiva.' : 'Dos antibióticos dentro del abdomen: uno para grampositivos y otro para gramnegativos.', 'Antifúngico preventivo mientras dure el antibiótico.', 'Revisar orificio y túnel.'];
      if (v.cult === 'hongo' && n >= 2) return { titulo: 'Peritonitis por hongos: retirar el catéter', color: C_ROJO, detalle: ['Retirarlo en las primeras 24 horas y dar antifúngico.', 'Pasar a hemodiálisis mientras tanto.'] };
      if (n >= 2) return { titulo: 'Es peritonitis: tratar ya', color: C_ROJO, detalle: [`Cumple ${n} de 3 criterios.`, ...tx, 'Si no aclara en 5 días, valorar retirar el catéter.'] };
      if (v.sint && (p == null || (c == null && !v.corta))) return { titulo: 'Tratar como peritonitis', color: C_ROJO, detalle: ['Faltan las células. No esperar para dar antibiótico.', ...tx] };
      if (v.sint) return { titulo: 'Un criterio: buscar otra causa', color: C_AMBAR, detalle: ['Dolor: pancreatitis, hernia atorada, isquemia o perforación.', 'Líquido turbio: eosinófilos, sangre, grasa o tumor.', 'Repetir las células si el líquido estuvo menos de 2 horas.'] };
      if ((c != null && c > 100 && p == null) || (p != null && p > 50 && c == null && !v.corta)) return { titulo: 'Faltan datos', color: C_AMBAR, detalle: ['Escribir las células y el porcentaje de neutrófilos.', 'Con dolor o líquido turbio, tratar sin esperarlos.'] };
      if (alto) return { titulo: 'Repetir células y cultivo hoy', color: C_AMBAR, detalle: ['Células altas sin síntomas: puede ser el inicio.', 'Vigilar de cerca y tratar si aparece un síntoma o crece algo.'] };
      if (pos) return { titulo: 'Repetir el cultivo', color: C_AMBAR, detalle: ['Sin síntomas ni células altas, uno solo no obliga a tratar.', 'Si vuelve a salir positivo: pensar en catéter colonizado o bacteriemia, y tratar.'] };
      return { titulo: 'No cumple criterios', color: C_VERDE, detalle: ['Volver el mismo día si el líquido sale turbio o hay dolor.'] };
    },
    format: r => formatear(r, 'Criterios de la ISPD, según la revisión de 2020. Dos de tres hacen el diagnóstico. Con estancias cortas vale más el porcentaje de neutrófilos.')
  },
  {
    key: 'dlCateter',
    title: 'Bacteriemia: ¿retirar el catéter?',
    accent: '#8c2e3a',
    subtitle: 'Catéter tunelizado de hemodiálisis',
    fields: [
      { name: 'germen', id: 'dlCateterGermen', label: 'Hemocultivo', type: 'select', options: ops([['', 'Selecciona'], ['pend', 'Pendiente'], ['aureus', 'S. aureus'], ['cons', 'Estafilococo coagulasa negativo'], ['pseudo', 'Pseudomonas'], ['gram', 'Otro gramnegativo'], ['candida', 'Candida'], ['otro', 'Otro']]) },
      { name: 'choque', id: 'dlCateterChoque', label: 'Choque o sepsis', type: 'checkbox' },
      { name: 'tunel', id: 'dlCateterTunel', label: 'Pus o inflamación en el túnel', type: 'checkbox' },
      { name: 'foco', id: 'dlCateterFoco', label: 'Endocarditis, hueso u otro foco', type: 'checkbox' },
      { name: 'dias', id: 'dlCateterDias', label: 'Fiebre o cultivo positivo tras 72 horas de tratamiento', type: 'checkbox' },
      { name: 'rec', id: 'dlCateterRec', label: 'Ya se había infectado antes', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.germen) return null;
      const m = [];
      if (v.choque) m.push('choque o sepsis');
      if (v.tunel) m.push('túnel infectado');
      if (v.foco) m.push('foco a distancia');
      if (v.dias) m.push('más de 72 horas sin respuesta');
      if (v.germen === 'aureus') m.push('S. aureus');
      if (v.germen === 'pseudo') m.push('Pseudomonas');
      if (v.germen === 'candida') m.push('Candida');
      const ab = { pend: 'Vancomicina más cobertura de gramnegativos.', aureus: 'Sensible a meticilina: cefazolina. Resistente: vancomicina.', cons: 'Vancomicina, o cefazolina si es sensible.', pseudo: 'Antibiótico contra Pseudomonas, según el antibiograma.', gram: 'Según el antibiograma.', candida: 'Antifúngico, e infectología.', otro: 'Según el antibiograma.' }[v.germen];
      const dur = v.foco ? 'Duración: de 4 a 6 semanas.' : v.germen === 'aureus' ? 'Duración: al menos 14 días tras el retiro. Pedir ecocardiograma.' : null;
      if (m.length) return { titulo: 'Retirar el catéter', color: C_ROJO, detalle: [`Motivo: ${m.join(', ')}.`, ab, ...(dur ? [dur] : []), 'Cambio sobre guía, o retiro con otro acceso después, según la gravedad.'] };
      if (v.rec) return { titulo: 'Retirar o cambiar', color: C_AMBAR, detalle: ['Una infección que repite obliga a cambiar el catéter.', ab, 'Acelerar la fístula.'] };
      if (v.germen === 'cons') return { titulo: 'Se puede conservar', color: C_VERDE, detalle: [ab, 'De 10 a 14 días si se conserva. De 5 a 7 si se retira.', 'Antibiótico también como sello del catéter.', 'Retirarlo si no mejora en 72 horas.'] };
      if (v.germen === 'pend') return { titulo: 'Tratar y revisar mañana', color: C_AMBAR, detalle: [ab, 'Sin choque ni túnel infectado, se decide con el germen.', 'Retirarlo si empeora.'] };
      return { titulo: 'Decidir con nefrología', color: C_AMBAR, detalle: [ab, 'La guía del Reino Unido solo sugiere conservarlo de entrada con estafilococo coagulasa negativo.', 'La revisión de 2026 permite conservarlo si el germen es de baja virulencia y mejora pronto.'] };
    },
    format: r => formatear(r, 'Guía del Reino Unido 2025 y revisión de 2026. No sustituye a infectología.')
  }
];
export default { calculators };
