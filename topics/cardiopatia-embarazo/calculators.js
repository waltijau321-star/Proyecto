// topics/cardiopatia-embarazo/calculators.js - triaje de síntomas, clase de la OMS, CARPREG II, fármacos, válvula mecánica, aorta, periparto y heparina.
// Números: ver bibliografia[] de content.js.
//   cyeTriaje: [6] figuras 1 y 2. cyeOms: [1] tabla 47; seguimiento de [1] y [2]. cyeCarpreg: [7]. cyeFarmaco: [1] tablas 9 a 16, [2], [3], [4] y [5].
//   cyeValvula: [1] tabla 23 y sección 3.1.5, con [2] y [3]. cyeAorta: [3] tabla 1 y [1] tabla 26. cyePeriparto: [1], [2] y [5]. cyeHeparina: [1] 2.8.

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

const CLASES = {
  '1': { titulo: 'Clase I: riesgo como el de cualquier embarazo', color: C_VERDE, detalle: ['Una valoración por cardiología y seguimiento obstétrico habitual.', 'Parto en su hospital, por indicación obstétrica.'] },
  '2': { titulo: 'Clase II: riesgo un poco mayor', color: C_AZUL, detalle: ['Mortalidad poco mayor y complicaciones moderadas.', 'Cardiología cada trimestre. Parto vaginal a término si está estable.'] },
  '23': { titulo: 'Clase II a III: valorar caso por caso', color: C_AMBAR, detalle: ['Desde aquí participa un equipo de corazón y embarazo.', 'Plan de parto por escrito y ecocardiogramas de control.'] },
  '3': { titulo: 'Clase III: riesgo alto', color: C_ROJO, detalle: ['Riesgo claro de muerte o de complicación grave.', 'Hospital de tercer nivel, con equipo de corazón y embarazo.', 'Revisión cada 2 a 4 semanas.', 'Terapia intensiva de 24 a 48 horas después del parto.'] },
  '4': { titulo: 'Clase IV: embarazo contraindicado', color: C_ROJO, detalle: ['Antes: anticoncepción muy eficaz y tratar lo que se pueda corregir.', 'Ya embarazada: hablar pronto de la opción de interrumpir, con apoyo psicológico y respeto a su decisión.', 'Si continúa: tercer nivel, revisión frecuente y terapia intensiva tras el parto.'] }
};
const LESIONES = [
  ['a1', 'Prolapso mitral, estenosis pulmonar o conducto arterioso, leves', '1'], ['a2', 'CIA, CIV o conducto reparados, sin secuela', '1'], ['a3', 'Extrasístoles aisladas', '1'],
  ['b1', 'CIA o CIV sin operar, sin complicación', '2'], ['b2', 'Tetralogía de Fallot reparada', '2'], ['b3', 'La mayoría de las arritmias', '2'],
  ['c1', 'Función del ventrículo izquierdo algo baja', '23'], ['c2', 'Miocardiopatía hipertrófica', '23'], ['c3', 'Válvula nativa o biológica enferma, sin datos de clase IV', '23'], ['c4', 'Marfan sin aorta dilatada', '23'], ['c5', 'Aorta bicúspide con aorta menor de 45 mm', '23'], ['c6', 'Coartación corregida', '23'],
  ['d1', 'Válvula mecánica', '3'], ['d2', 'Ventrículo derecho sistémico', '3'], ['d3', 'Fontan sin complicación', '3'], ['d4', 'Cardiopatía con cianosis, sin reparar', '3'], ['d5', 'Marfan con aorta de 40 a 45 mm', '3'], ['d6', 'Aorta bicúspide con aorta de 45 a 50 mm', '3'],
  ['e1', 'Hipertensión arterial pulmonar', '4'], ['e2', 'Fracción de expulsión menor de 30 % o NYHA III o IV', '4'], ['e3', 'Periparto previa con función aún baja', '4'], ['e4', 'Estenosis mitral grave', '4'], ['e5', 'Estenosis aórtica grave con síntomas', '4'], ['e6', 'Marfan con aorta mayor de 45 mm', '4'], ['e7', 'Aorta bicúspide con aorta mayor de 50 mm', '4'], ['e8', 'Ehlers-Danlos vascular', '4'], ['e9', 'Fontan con alguna complicación', '4'], ['e10', 'Coartación grave sin corregir', '4']
];

// [embarazo, lactancia, dato, color]
const FARMACOS = {
  meto: ['Metoprolol', 'Sí. Es de los preferidos.', 'Sí, vigilando al bebé.', 'Medir el crecimiento fetal. Vigilar bradicardia e hipoglucemia del recién nacido.', C_VERDE],
  labe: ['Labetalol', 'Sí. De primera elección para la presión.', 'Sí.', 'Oral: 100 a 200 mg cada 12 horas al inicio.', C_VERDE],
  carv: ['Carvedilol', 'Sí, si lo necesita por insuficiencia cardiaca.', 'Las fuentes difieren: valorar.', 'Vigilar bradicardia del recién nacido.', C_AMBAR],
  aten: ['Atenolol', 'No.', 'Mejor otro.', 'Frena el crecimiento fetal. Cambiar a metoprolol o labetalol.', C_ROJO],
  ieca: ['Enalapril, captopril y otros inhibidores de la enzima', 'No.', 'Sí: enalapril, captopril, benazepril o quinapril.', 'Dañan el riñón fetal. Se pueden iniciar después del parto.', C_ROJO],
  ara: ['Losartán y otros ARA-II', 'No.', 'Datos escasos: preferir enalapril o captopril.', 'Mismo daño fetal que los inhibidores de la enzima.', C_ROJO],
  arni: ['Sacubitril con valsartán', 'No.', 'No.', 'Cambiar antes del embarazo.', C_ROJO],
  espi: ['Espironolactona', 'No.', 'Las fuentes difieren: valorar.', 'Efecto antiandrógeno en el feto masculino.', C_ROJO],
  isgl: ['Empagliflozina o dapagliflozina', 'No.', 'No.', 'Faltan datos de seguridad.', C_ROJO],
  ivab: ['Ivabradina', 'No.', 'No.', 'Malformaciones en animales.', C_ROJO],
  furo: ['Furosemida', 'Sí, solo si hay congestión.', 'Sí.', 'Sin congestión, reduce el flujo a la placenta.', C_AMBAR],
  hidr: ['Hidralazina, con o sin nitrato', 'Sí.', 'Sí.', 'Ocupa el lugar del inhibidor de la enzima en la insuficiencia cardiaca.', C_VERDE],
  nife: ['Nifedipino', 'Sí. De primera elección para la presión.', 'Sí.', 'Liberación prolongada: 30 a 60 mg al día. Más hipotensión si recibe magnesio.', C_VERDE],
  metd: ['Metildopa', 'Sí.', 'Con cautela: puede empeorar la depresión posparto.', 'Después del parto conviene cambiarla.', C_AMBAR],
  digo: ['Digoxina', 'Sí.', 'Sí.', 'Segunda opción para controlar la frecuencia.', C_VERDE],
  aden: ['Adenosina', 'Sí. Primera opción tras las maniobras vagales.', 'Sin dato en estas fuentes.', '6 mg en bolo; si sigue, 12 mg.', C_VERDE],
  vera: ['Verapamilo', 'Sí. Segunda opción.', 'Sí.', 'Si fallan adenosina y betabloqueador.', C_VERDE],
  amio: ['Amiodarona', 'Solo si no hay otra salida.', 'No.', 'Daña la tiroides fetal. Se reserva para arritmia grave que no cede.', C_ROJO],
  sota: ['Sotalol', 'Las fuentes difieren: decide cardiología.', 'Evitar o usar con mucha cautela: pasa a la leche.', 'Alarga el QT.', C_AMBAR],
  warf: ['Warfarina', 'Solo con válvula mecánica, y con un plan.', 'Sí.', 'Embriopatía en el primer trimestre. Ver la calculadora de válvula mecánica.', C_ROJO],
  hbpm: ['Enoxaparina o heparina', 'Sí. No cruza la placenta.', 'Sí.', 'Con válvula mecánica, solo si se puede medir anti-Xa.', C_VERDE],
  doac: ['Apixabán, rivaroxabán o dabigatrán', 'No.', 'No.', 'Cambiar a heparina.', C_ROJO],
  aspi: ['Aspirina a dosis baja', 'Sí.', 'Sí.', 'Menos de 100 mg al día. No impide la anestesia regional.', C_VERDE],
  clop: ['Clopidogrel', 'Sí, si hay stent o infarto. El menor tiempo posible.', 'Valorar.', 'Suspender 7 días antes de la anestesia regional.', C_AMBAR],
  tica: ['Prasugrel o ticagrelor', 'Evitar: casi no hay datos.', 'Valorar.', 'Preferir clopidogrel.', C_AMBAR],
  esta: ['Estatina', 'Suspender, salvo riesgo muy alto y con cardiología.', 'No.', 'Las fuentes difieren: la de 2026 permite continuarla en riesgo muy alto.', C_AMBAR],
  erab: ['Bosentán, ambrisentán, macitentán o riociguat', 'No.', 'Sin datos.', 'Teratógenos. Exigen anticoncepción doble antes de iniciar.', C_ROJO],
  sild: ['Sildenafil o tadalafil', 'Sí, en hipertensión pulmonar.', 'Pocos datos: valorar.', 'Lo indica el centro de hipertensión pulmonar.', C_VERDE]
};

const HEPARINAS = {
  h1: { n: 'Heparina no fraccionada, 5000 U, 2 o 3 veces al día', h: 6, lab: true },
  h2: { n: 'Heparina no fraccionada, 7500 a 10 000 U, 2 veces al día', h: 12, lab: true },
  h3: { n: 'Heparina no fraccionada, más de 10 000 U por dosis o de 20 000 U al día', h: 24, lab: true },
  e1: { n: 'Enoxaparina 40 mg una vez al día', h: 12, lab: false },
  e2: { n: 'Enoxaparina 1 mg/kg cada 12 horas', h: 24, lab: false }
};

export const calculators = [
  {
    key: 'cyeTriaje',
    title: '¿Molestia del embarazo o corazón?',
    accent: '#8c2e3a',
    subtitle: 'Mujer embarazada o en posparto con síntomas',
    fields: [
      { name: 'dis', id: 'cyeTriajeDis', label: 'Falta de aire', type: 'select', options: ops([['', 'No, o solo con esfuerzo grande'], ['c', 'Con mínima actividad'], ['r', 'En reposo']]), required: false },
      { name: 'ort', id: 'cyeTriajeOrt', label: 'Para dormir', type: 'select', options: ops([['', 'Sin problema'], ['c', 'Usa 2 o 3 almohadas'], ['r', 'Usa 4 o más, o duerme sentada']]), required: false },
      { name: 'pal', id: 'cyeTriajePal', label: 'Palpitaciones', type: 'select', options: ops([['', 'No, o de pocos segundos'], ['c', 'Más largas, o con casi desmayo'], ['r', 'Varias veces al día']]), required: false },
      { name: 'sin', id: 'cyeTriajeSin', label: 'Desmayo', type: 'select', options: ops([['', 'No'], ['c', 'Uno, al pararse o vasovagal'], ['r', 'Sin explicación, o repetido']]), required: false },
      { name: 'dol', id: 'cyeTriajeDol', label: 'Dolor de pecho', type: 'select', options: ops([['', 'No, o reflujo que cede'], ['c', 'Con el esfuerzo'], ['r', 'En reposo']]), required: false },
      { name: 'asm', id: 'cyeTriajeAsm', label: 'Asma que no responde al tratamiento', type: 'checkbox' },
      { name: 'mar', id: 'cyeTriajeMar', label: 'Mareo que no es solo al pararse', type: 'checkbox' },
      { name: 'fat', id: 'cyeTriajeFat', label: 'Cansancio extremo: no puede con su día', type: 'checkbox' },
      { type: 'note', text: '<strong>Factores de riesgo</strong>' },
      { name: 'f1', id: 'cyeTriajeF1', label: '40 años o más', type: 'checkbox' },
      { name: 'f2', id: 'cyeTriajeF2', label: 'IMC de 35 o más', type: 'checkbox' },
      { name: 'f3', id: 'cyeTriajeF3', label: 'Hipertensión, crónica o del embarazo', type: 'checkbox' },
      { name: 'f4', id: 'cyeTriajeF4', label: 'Diabetes previa al embarazo', type: 'checkbox' },
      { name: 'f5', id: 'cyeTriajeF5', label: 'Tabaco, alcohol, cocaína o anfetamina', type: 'checkbox' },
      { name: 'f6', id: 'cyeTriajeF6', label: 'Quimioterapia previa', type: 'checkbox' },
      { name: 'f7', id: 'cyeTriajeF7', label: 'Drepanocitosis', type: 'checkbox' },
      { name: 'f8', id: 'cyeTriajeF8', label: 'Mujer negra (por racismo, según la fuente)', type: 'checkbox' },
      { name: 'fc', id: 'cyeTriajeFc', label: 'Frecuencia cardiaca (lpm)', type: 'number', min: 30, max: 260, step: 1, placeholder: 'en reposo', row: 'a' },
      { name: 'fr', id: 'cyeTriajeFr', label: 'Frecuencia respiratoria (rpm)', type: 'number', min: 6, max: 70, step: 1, placeholder: 'por minuto', row: 'a' },
      { name: 'pas', id: 'cyeTriajePas', label: 'Presión sistólica (mmHg)', type: 'number', min: 50, max: 280, step: 1, placeholder: 'mmHg', row: 'b' },
      { name: 'sat', id: 'cyeTriajeSat', label: 'Saturación (%)', type: 'number', min: 50, max: 100, step: 1, placeholder: 'aire ambiente', row: 'b' },
      { name: 'ede', id: 'cyeTriajeEde', label: 'Edema de manos o cara', type: 'checkbox' },
      { name: 'sop', id: 'cyeTriajeSop', label: 'Soplo intenso o diastólico', type: 'checkbox' },
      { name: 'est', id: 'cyeTriajeEst', label: 'Estertores en las bases', type: 'checkbox' }
    ],
    compute: v => {
      const fc = num(v.fc), fr = num(v.fr), pas = num(v.pas), sat = num(v.sat);
      const fuera = (x, a, b) => x != null && (x < a || x > b);
      if (fuera(fc, 30, 260) || fuera(fr, 6, 70) || fuera(pas, 50, 280) || fuera(sat, 50, 100)) return revisa('Revisa los signos vitales', 'Hay un número fuera de lo posible.');
      const rojas = [];
      if (v.dis === 'r') rojas.push('falta de aire en reposo');
      if (v.ort === 'r') rojas.push('duerme sentada');
      if (v.pal === 'r') rojas.push('palpitaciones varias veces al día');
      if (v.sin === 'r') rojas.push('desmayo sin explicación o repetido');
      if (v.dol === 'r') rojas.push('dolor de pecho en reposo');
      if (v.fat) rojas.push('cansancio extremo');
      if (fc != null && fc >= 120) rojas.push('frecuencia cardiaca de 120 o más');
      if (pas != null && pas >= 160) rojas.push('sistólica de 160 o más');
      if (fr != null && fr >= 30) rojas.push('frecuencia respiratoria de 30 o más');
      if (sat != null && sat <= 94) rojas.push('saturación de 94 % o menos');
      if (v.sop) rojas.push('soplo intenso o diastólico');
      if (v.est) rojas.push('estertores');
      const estudio = ['Hoy: electrocardiograma y BNP o NT-proBNP.', 'Dolor o falta de aire sin causa: troponina y radiografía.', 'Ecocardiograma si algo sale alterado, hay soplo, saturación de 94 % o menos, o sospecha de insuficiencia cardiaca.', 'Palpitaciones o desmayo: monitor Holter.'];
      if (rojas.length) return { titulo: 'Bandera roja: valorar hoy o internar', color: C_ROJO, detalle: ['Encontrado: ' + rojas.join(', ') + '.', ...estudio] };
      if ([fc, fr, pas, sat].some(x => x == null)) return null;
      const s = ['dis', 'ort', 'pal', 'sin', 'dol'].filter(k => v[k] === 'c').length + (v.asm ? 1 : 0) + (v.mar ? 1 : 0);
      const f = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8'].filter(k => v[k]).length;
      const e = (fc >= 110 ? 1 : 0) + (pas >= 140 ? 1 : 0) + (fr >= 24 ? 1 : 0) + (sat <= 96 ? 1 : 0) + (v.ede ? 1 : 0);
      const t = s + f + e, cuenta = `Síntomas: ${s}. Factores: ${f}. Exploración: ${e}. Total: ${t}.`;
      if ((s && f && e) || t >= 4) return { titulo: 'Sí necesita estudio del corazón', color: C_ROJO, detalle: [cuenta, ...estudio, 'Terminar el estudio en 1 semana o menos.'] };
      if (t === 3) return { titulo: 'Zona intermedia: decide el criterio clínico', color: C_AMBAR, detalle: [cuenta, 'La lista no define qué hacer con 3 puntos repartidos así.', 'Razonable: electrocardiograma y péptido natriurético, y verla de nuevo en días.'] };
      return { titulo: 'Sin datos de alarma por ahora', color: C_VERDE, detalle: [cuenta, 'Explicar qué síntomas obligan a volver.', 'Dar cita de control. Si el síntoma avanza, repetir la lista.'] };
    },
    format: r => formatear(r, 'Lista de la Sociedad de Medicina Materno-Fetal de 2025. No está hecha para la mujer con cardiopatía ya conocida.')
  },
  {
    key: 'cyeOms',
    title: 'Clase de riesgo de la OMS modificada',
    accent: '#6b4a7a',
    subtitle: 'Mujer con cardiopatía que planea o ya cursa un embarazo',
    fields: [
      { name: 'les', id: 'cyeOmsLes', label: 'Cardiopatía. Si hay varias, la más grave', type: 'select', options: [{ value: '', label: 'Elegir' }, ...LESIONES.map(([value, label]) => ({ value, label }))] },
      { name: 'agr', id: 'cyeOmsAgr', label: 'Ya tuvo insuficiencia cardiaca, embolia, endocarditis o arritmia compleja', type: 'checkbox' }
    ],
    compute: v => {
      const l = LESIONES.find(x => x[0] === v.les);
      if (!l) return null;
      const c = CLASES[l[2]];
      return { ...c, detalle: [...c.detalle, ...(v.agr ? ['Su antecedente sube el riesgo real por encima de esta clase.'] : [])] };
    },
    format: r => formatear(r, 'Tabla de la Sociedad Brasileña de Cardiología de 2020. En 2025 se publicó una versión nueva, más detallada: confirmar la clase con cardiología.')
  },
  {
    key: 'cyeCarpreg',
    title: 'CARPREG II',
    accent: '#3d5a73',
    subtitle: 'Probabilidad de una complicación cardiaca en el embarazo',
    fields: [
      { name: 'car', id: 'cyeCarpregCar', label: '¿Tiene una cardiopatía conocida?', type: 'select', options: ops([['', 'Elegir'], ['si', 'Sí'], ['no', 'No']]) },
      { name: 'p1', id: 'cyeCarpregP1', label: 'Evento cardiaco o arritmia previos (3)', type: 'checkbox' },
      { name: 'p2', id: 'cyeCarpregP2', label: 'NYHA III o IV, o cianosis (3)', type: 'checkbox' },
      { name: 'p3', id: 'cyeCarpregP3', label: 'Válvula mecánica (3)', type: 'checkbox' },
      { name: 'p4', id: 'cyeCarpregP4', label: 'Disfunción ventricular (2)', type: 'checkbox' },
      { name: 'p5', id: 'cyeCarpregP5', label: 'Válvula izquierda de alto riesgo u obstrucción de salida (2)', type: 'checkbox' },
      { name: 'p6', id: 'cyeCarpregP6', label: 'Hipertensión pulmonar (2)', type: 'checkbox' },
      { name: 'p7', id: 'cyeCarpregP7', label: 'Enfermedad coronaria (2)', type: 'checkbox' },
      { name: 'p8', id: 'cyeCarpregP8', label: 'Aorta de alto riesgo (2)', type: 'checkbox' },
      { name: 'p9', id: 'cyeCarpregP9', label: 'Sin intervención cardiaca previa (1)', type: 'checkbox' },
      { name: 'p10', id: 'cyeCarpregP10', label: 'Primera valoración tardía en el embarazo (1)', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.car) return null;
      if (v.car === 'no') return { titulo: 'Este puntaje no aplica', color: C_AZUL, detalle: ['Se creó para mujeres con cardiopatía conocida.', 'Si tiene síntomas, usar la calculadora «¿Molestia del embarazo o corazón?».'] };
      const pesos = { p1: 3, p2: 3, p3: 3, p4: 2, p5: 2, p6: 2, p7: 2, p8: 2, p9: 1, p10: 1 };
      const t = Object.entries(pesos).reduce((a, [k, w]) => a + (v[k] ? w : 0), 0);
      const p = t <= 1 ? 5 : t === 2 ? 10 : t === 3 ? 15 : t === 4 ? 22 : 41;
      return { titulo: `${t} ${t === 1 ? 'punto' : 'puntos'}: cerca de ${p} %`, color: t <= 1 ? C_VERDE : t <= 3 ? C_AMBAR : C_ROJO, detalle: ['Es el riesgo esperado de insuficiencia cardiaca, arritmia u otro evento.', 'En una serie de 407 partos de 2026 se observó cerca de la tercera parte de lo esperado.', 'Sirve para sumar a la clase de la OMS, no para sustituirla.', ...(v.p6 ? ['Hipertensión arterial pulmonar: el embarazo está contraindicado, sin importar los puntos.'] : [])] };
    },
    format: r => formatear(r, 'Puntaje CARPREG II según su validación externa de 2026.')
  },
  {
    key: 'cyeFarmaco',
    title: 'Fármaco del corazón: embarazo y lactancia',
    accent: '#3f6b52',
    subtitle: '¿Lo sigo, lo cambio o lo suspendo?',
    fields: [
      { name: 'far', id: 'cyeFarmacoFar', label: 'Fármaco', type: 'select', options: [{ value: '', label: 'Elegir' }, ...Object.entries(FARMACOS).map(([value, f]) => ({ value, label: f[0] })).sort((a, b) => a.label.localeCompare(b.label, 'es'))] }
    ],
    compute: v => {
      const f = FARMACOS[v.far];
      return f ? { titulo: f[0], color: f[4], detalle: [`<strong>Embarazo:</strong> ${f[1]}`, `<strong>Lactancia:</strong> ${f[2]}`, f[3]] } : null;
    },
    format: r => formatear(r, 'No suspender de golpe un fármaco del corazón al saber del embarazo: cambiarlo el mismo día. En una urgencia vital se usa lo que salve a la madre.')
  },
  {
    key: 'cyeValvula',
    title: 'Válvula mecánica: anticoagulante por etapa',
    accent: '#8a6a2e',
    subtitle: 'Propuesta para discutir con cardiología',
    fields: [
      { name: 'mom', id: 'cyeValvulaMom', label: 'Momento', type: 'select', options: ops([['', 'Elegir'], ['pre', 'Planea embarazarse'], ['t1', 'Semanas 1 a 12'], ['t2', 'Semanas 13 a 35'], ['t3', 'Semana 36 en adelante'], ['par', 'Trabajo de parto con warfarina'], ['pos', 'Después del parto']]) },
      { name: 'dos', id: 'cyeValvulaDos', label: 'Warfarina al día (mg)', type: 'number', min: 0.5, max: 25, step: 0.5, placeholder: 'solo semanas 1 a 12', required: false },
      { name: 'axa', id: 'cyeValvulaAxa', label: '¿Se puede medir anti-Xa?', type: 'select', options: ops([['', 'Elegir'], ['si', 'Sí, cada semana'], ['no', 'No']]), required: false },
      { name: 'pos', id: 'cyeValvulaPos', label: 'Posición', type: 'select', options: ops([['', 'Elegir'], ['ao', 'Aórtica'], ['mi', 'Mitral']]), required: false }
    ],
    compute: v => {
      const d = num(v.dos);
      if (!v.mom) return null;
      if (d != null && (d <= 0 || d > 25)) return revisa('Revisa la dosis de warfarina', 'Se espera un número de 0.5 a 25 mg al día.');
      const inr = v.pos === 'ao' ? 'INR de 2.5 a 3.0' : v.pos === 'mi' ? 'INR de 3.0 a 3.5' : 'INR de 2.5 a 3.0 si es aórtica y de 3.0 a 3.5 si es mitral';
      const hep = v.axa === 'no' ? 'Sin anti-Xa no se usa enoxaparina: heparina en infusión, 18 U/kg por hora, internada.' : 'Enoxaparina 1 mg/kg cada 12 horas. Anti-Xa cada semana: 0.8 a 1.2 a las 4 a 6 horas de la dosis.';
      if (v.mom === 'pre') return { titulo: 'Seguir con warfarina y planear', color: C_AZUL, detalle: ['No suspenderla al buscar el embarazo.', 'Prueba de embarazo ante el primer retraso y consulta esa misma semana.', 'Explicar los riesgos de cada esquema. Ninguno es seguro del todo.', 'Clase III de la OMS: tercer nivel.'] };
      if (v.mom === 't1') {
        if (d == null) return { titulo: 'Falta la dosis diaria de warfarina', color: C_AMBAR, detalle: ['Con ella se decide si se cambia a heparina.', 'Mientras tanto, no dejarla sin anticoagulante.'] };
        if (d <= 5) return { titulo: 'Dosis baja: puede continuar la warfarina', color: C_AMBAR, detalle: ['La guía holandesa de 2026 lo acepta; la brasileña advierte que la dosis baja no elimina el daño fetal.', 'Decidirlo con ella, por escrito.', 'Si prefiere cambiar: ' + hep, 'Meta con warfarina: ' + inr + '.'] };
        return { titulo: 'Dosis alta: cambiar a heparina en el primer trimestre', color: C_ROJO, detalle: [hep, 'El cambio es el momento de mayor riesgo de trombosis: no dejar huecos.', 'Si ya pasó la semana 6 a 9, el cambio protege menos al feto: hablarlo antes con cardiología.'] };
      }
      if (v.mom === 't2') return { titulo: 'Warfarina hasta la semana 36', color: C_AZUL, detalle: ['Meta: ' + inr + '. INR cada 1 a 2 semanas.', 'Al volver a warfarina, seguir con heparina hasta llegar a la meta.', 'Sospechar trombosis ante falta de aire, dolor de pecho o hipotensión.'] };
      if (v.mom === 't3') return { titulo: 'Internar y pasar a heparina', color: C_ROJO, detalle: [hep, 'Parto programado desde la semana 37.', 'Riesgo alto de trombosis: infusión unas 36 horas antes, y suspenderla de 4 a 6 horas antes del nacimiento.', 'Anestesia regional: ver la calculadora de heparina.'] };
      if (v.mom === 'par') return { titulo: 'Cesárea: el feto también está anticoagulado', color: C_ROJO, detalle: ['Igual si la suspendió hace menos de 15 días.', 'Riesgo de hemorragia en el cerebro del recién nacido.', 'Valorar complejo protrombínico con hematología.', 'Avisar a neonatología y a anestesia.'] };
      return { titulo: 'Reiniciar pronto', color: C_AMBAR, detalle: ['Heparina a las 6 horas del parto vaginal o a las 12 horas de la cesárea, si no sangra.', 'Warfarina a las 48 horas, junto con la heparina.', 'Alta con INR de 2.0 o más, y seguir hasta su meta de siempre.', 'Puede lactar con warfarina o con heparina.'] };
    },
    format: r => formatear(r, 'Sociedad Brasileña de 2020, revisión del JACC de 2021 y aval holandés de 2026. Con acenocumarol estas fuentes no dan un corte de dosis: preguntar a cardiología.')
  },
  {
    key: 'cyeAorta',
    title: 'Aorta dilatada y embarazo',
    accent: '#7a4a2f',
    subtitle: 'Riesgo, imagen y vía de parto',
    fields: [
      { name: 'enf', id: 'cyeAortaEnf', label: 'Enfermedad', type: 'select', options: ops([['', 'Elegir'], ['mar', 'Marfan'], ['bic', 'Aorta bicúspide'], ['loe', 'Loeys-Dietz o aneurisma familiar'], ['tur', 'Turner'], ['veh', 'Ehlers-Danlos vascular']]) },
      { name: 'dia', id: 'cyeAortaDia', label: 'Diámetro mayor (mm). En Turner, mm por m²', type: 'number', min: 10, max: 90, step: 1, placeholder: 'último estudio', required: false },
      { name: 'ant', id: 'cyeAortaAnt', label: 'Disección previa, propia o en la familia', type: 'checkbox' },
      { name: 'cre', id: 'cyeAortaCre', label: 'Creció más de 5 mm en este embarazo', type: 'checkbox' },
      { name: 'dol', id: 'cyeAortaDol', label: 'Dolor de pecho o espalda ahora', type: 'checkbox' }
    ],
    compute: v => {
      const d = num(v.dia), e = v.enf;
      if (!e) return null;
      if (v.dol) return { titulo: 'Descartar disección ahora', color: C_ROJO, detalle: ['Angiotomografía o resonancia de inmediato. El embarazo no la contraindica.', 'Tipo A: cirugía urgente en cualquier trimestre.', 'Feto viable: cesárea justo antes de reparar la aorta.', 'Controlar presión y frecuencia mientras se traslada.'] };
      if (v.cre) return { titulo: 'Crecimiento rápido: actuar esta semana', color: C_ROJO, detalle: ['Reunir a cardiología, cirugía y obstetricia.', 'Feto viable: cesárea en tercer nivel y cirugía de aorta enseguida.', 'Feto no viable: hablar de reparar la aorta o de interrumpir.'] };
      if (e === 'veh') return { titulo: 'Clase IV: embarazo contraindicado', color: C_ROJO, detalle: ['Muerte materna cercana a 5 %, y complicación que amenaza la vida en 14.5 %.', 'Ningún diámetro es seguro. También se puede romper el útero.', 'Si continúa: imagen cada 4 a 8 semanas y cesárea entre las semanas 36 y 38.'] };
      if (d == null) return null;
      if (d < 10 || d > 90) return revisa('Revisa el diámetro', 'Se espera un número entre 10 y 90.');
      if (e === 'tur') {
        const c = d > 25 ? 4 : d > 20 ? 34 : 23;
        if (c === 4) return { titulo: 'Clase IV: embarazo contraindicado', color: C_ROJO, detalle: ['Más de 25 mm/m²: valorar cirugía antes de un embarazo.', 'Imagen cada 4 a 8 semanas. Cesárea.', 'Resolver esto antes de cualquier tratamiento de fertilidad.'] };
        if (c === 34) return { titulo: 'Depende de sus otros factores', color: C_AMBAR, detalle: ['De 20 a 25 mm/m²: es clase IV si además tiene aorta bicúspide, coartación o hipertensión.', 'Sin esos factores, clase II a III.', 'Imagen cada 4 a 8 semanas. Se propone cesárea.'] };
        return { titulo: 'Clase II a III', color: C_AZUL, detalle: ['Al menos una imagen de la aorta en el embarazo.', 'Riesgo de disección cercano a 2 %, y más preeclampsia.', 'Vigilar presión y glucosa.'] };
      }
      const alto = e === 'bic' ? 50 : e === 'mar' ? 45 : 40, medio = e === 'bic' ? 45 : 40;
      const fam = v.ant ? ['La disección previa, propia o familiar, sube el riesgo: con Marfan se desaconseja el embarazo.'] : [];
      const img = d > 40 ? (e === 'bic' ? 'Imagen de la aorta cada trimestre.' : 'Imagen de la aorta cada 4 a 8 semanas.') : e === 'bic' ? 'Al menos una imagen de la aorta en el embarazo.' : 'Imagen de la aorta cada trimestre.';
      const base = ['Betabloqueador si lo tolera. Presión menor de 140/90.', 'Seguir con imagen hasta 6 meses después del parto.'];
      if (d > alto) return { titulo: 'Clase IV: embarazo contraindicado', color: C_ROJO, detalle: ['Operar la aorta antes de embarazarse.', 'Si ya está embarazada: tercer nivel con cirugía cardiaca.', img, 'Cesárea.', ...base, ...fam] };
      if (d >= medio) return { titulo: 'Clase III: riesgo alto', color: v.ant ? C_ROJO : C_AMBAR, detalle: [img, e === 'bic' ? 'Parto vaginal posible, con analgesia temprana.' : e === 'mar' ? 'Vía de parto: con más de 40 mm una fuente prefiere cesárea; otra la reserva para más de 45.' : 'Valorar la cirugía antes del embarazo.', ...base, ...fam] };
      return { titulo: e === 'loe' ? 'Clase III, aun con aorta normal' : 'Clase II a III', color: v.ant || e === 'loe' ? C_AMBAR : C_AZUL, detalle: [img, 'Parto vaginal posible, con analgesia temprana y expulsivo corto.', ...(e === 'loe' ? ['Puede disecarse sin aneurisma.'] : []), ...base, ...fam] };
    },
    format: r => formatear(r, 'Revisión del JACC de 2021 y Sociedad Brasileña de 2020. Medir siempre con el mismo método.')
  },
  {
    key: 'cyePeriparto',
    title: 'Miocardiopatía periparto: primeras decisiones',
    accent: '#a0455a',
    subtitle: 'Insuficiencia cardiaca nueva, sin otra causa',
    fields: [
      { name: 'mom', id: 'cyePeripartoMom', label: 'Momento', type: 'select', options: ops([['', 'Elegir'], ['emb', 'Embarazada'], ['pos', 'Después del parto']]) },
      { name: 'fe', id: 'cyePeripartoFe', label: 'Fracción de expulsión (%)', type: 'number', min: 5, max: 80, step: 1, placeholder: '%', row: 'a' },
      { name: 'dd', id: 'cyePeripartoDd', label: 'Diámetro diastólico (mm)', type: 'number', min: 30, max: 100, step: 1, placeholder: 'opcional', row: 'a', required: false },
      { name: 'tro', id: 'cyePeripartoTro', label: 'Trombo, embolia o fibrilación auricular', type: 'checkbox' },
      { name: 'cho', id: 'cyePeripartoCho', label: 'Sistólica menor de 90 o datos de bajo gasto', type: 'checkbox' }
    ],
    compute: v => {
      const fe = num(v.fe), dd = num(v.dd);
      if (!v.mom || fe == null) return null;
      if (fe < 5 || fe > 80 || (dd != null && (dd < 30 || dd > 100))) return revisa('Revisa los datos del ecocardiograma', 'Fracción entre 5 y 80 %. Diámetro entre 30 y 100 mm.');
      if (fe >= 45) return { titulo: 'No cumple el criterio: busca otra causa', color: C_AZUL, detalle: ['Se exige fracción menor de 45 %.', 'Pensar en preeclampsia, embolia, válvula, isquemia o exceso de líquidos.', ...(v.cho ? ['Hipotensión o bajo gasto: terapia intensiva sin esperar el diagnóstico.'] : [])] };
      const t = [];
      if (v.cho) t.push('Terapia intensiva y centro con apoyo mecánico. Noradrenalina, y levosimendán antes que dobutamina.');
      t.push(v.mom === 'emb' ? 'Furosemida si hay congestión, hidralazina con nitrato y metoprolol. <strong>Nada de</strong> inhibidor de la enzima, ARA-II ni espironolactona.' : 'Los fármacos de siempre para fracción baja. Si lacta: enalapril o captopril, y sin gliflozina.');
      t.push(v.tro ? 'Heparina a dosis plena.' : fe <= 35 ? 'Heparina, al menos profiláctica: fracción de 35 % o menos.' : 'Heparina profiláctica si recibe bromocriptina.');
      if (v.mom === 'pos') t.push('Bromocriptina: puede sumarse en casos moderados o graves. Corta la lactancia y exige heparina. La evidencia es limitada.');
      if (fe < 35) t.push('Preguntar a cardiología por un chaleco desfibrilador. El implantable espera: muchas se recuperan en 6 meses.');
      const mal = fe < 30 || (dd != null && dd >= 60);
      t.push(mal ? 'Menor probabilidad de recuperarse por fracción menor de 30 % o diámetro de 60 mm o más.' : 'Cerca de la mitad se recupera, casi siempre en 6 meses.');
      return { titulo: v.cho ? 'Forma grave: terapia intensiva' : mal ? 'Compatible, con datos de mal pronóstico' : 'Compatible con miocardiopatía periparto', color: v.cho || mal ? C_ROJO : C_AMBAR, detalle: t };
    },
    format: r => formatear(r, 'Sociedad Brasileña de 2020, revisión de 2024 y aval holandés de 2026. Es un diagnóstico de exclusión.')
  },
  {
    key: 'cyeHeparina',
    title: 'Heparina y bloqueo espinal: cuánto esperar',
    accent: '#2f6f73',
    subtitle: 'Antes de la anestesia epidural o raquídea',
    fields: [
      { name: 'esq', id: 'cyeHeparinaEsq', label: 'Esquema subcutáneo', type: 'select', options: [{ value: '', label: 'Elegir' }, ...Object.entries(HEPARINAS).map(([value, h]) => ({ value, label: h.n }))] },
      { name: 'hrs', id: 'cyeHeparinaHrs', label: 'Horas desde la última dosis', type: 'number', min: 0, max: 200, step: 1, placeholder: 'horas' },
      { name: 'esp', id: 'cyeHeparinaEsp', label: 'Pesa menos de 40 kg, falla renal u otro anticoagulante', type: 'checkbox' }
    ],
    compute: v => {
      const e = HEPARINAS[v.esq], h = num(v.hrs);
      if (!e || h == null) return null;
      if (h < 0 || h > 200) return revisa('Revisa las horas', 'Se espera un número entre 0 y 200.');
      if (v.esp) return { titulo: 'Los tiempos habituales no aplican', color: C_ROJO, detalle: ['Se calcularon para peso mayor de 40 kg, función renal normal y un solo anticoagulante.', 'Decide anestesiología, con anti-Xa o TTPa.'] };
      const lab = e.lab ? 'Además, el TTPa debe ser normal o el anti-Xa indetectable.' : 'Con función renal normal no se exige laboratorio.';
      if (h >= e.h) return { titulo: 'Ya pasó el tiempo mínimo', color: C_VERDE, detalle: [`Mínimo: ${e.h} horas. Han pasado ${h}.`, lab, 'La decisión final es de anestesiología.'] };
      if (v.esq === 'h1' && h >= 4) return { titulo: 'En el límite: depende del laboratorio', color: C_AMBAR, detalle: ['El margen es de 4 a 6 horas.', lab] };
      return { titulo: `Esperar ${+(e.h - h).toFixed(1)} ${e.h - h === 1 ? 'hora' : 'horas'} más`, color: C_ROJO, detalle: [`Mínimo: ${e.h} horas. Han pasado ${h}.`, lab, 'Si no se puede esperar, la opción es anestesia general.'] };
    },
    format: r => formatear(r, 'Sociedad Brasileña de Cardiología de 2020. El riesgo es un hematoma espinal: raro, pero deja secuelas.')
  }
];

export default { calculators };
