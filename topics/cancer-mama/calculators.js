// topics/cancer-mama/calculators.js - BI-RADS, subtipo, extensión, hueso, fracción de expulsión y vigilancia por fármaco.
// Números: ver bibliografia[] de content.js.
//   cmaBirads: [1] p. 12. cmaSubtipo: [1] p. 16, hibridación de [10], receptor de 1 a 9 % de [7], HER2 bajo de [6].
//   cmaExtension: [1] p. 17; el dato de etapa III es de [5]. cmaHueso: [12]. cmaFevi: [13]; frecuencia de 12 semanas de [2].
//   cmaFarmaco: [16] y [22] tamoxifeno, [12] aromatasa, [20] CDK4/6, [2] y [13] HER2, [11] y [8] deruxtecán.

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

const RIESGO_4 = { '4': 'De 2 a 95 %, según la letra', '4a': 'De 2 a 10 %', '4b': 'De 10 a 50 %', '4c': 'De 50 a 95 %' };

const FARMACOS = {
  tam: { titulo: 'Tamoxifeno: coágulos y endometrio', color: C_AMBAR, detalle: ['<strong>Antes:</strong> trombosis previa, embarazo y lista de antidepresivos.', '<strong>Evitar</strong> fluoxetina, paroxetina y bupropión. Alternativas: venlafaxina o citalopram.', '<strong>En cada visita:</strong> sangrado vaginal, pierna hinchada y si lo toma a diario.', '<strong>Urgente:</strong> falta de aire súbita o pierna hinchada.', 'Sin sangrado, no hace falta ultrasonido vaginal de rutina.'] },
  ia: { titulo: 'Inhibidor de aromatasa: hueso y articulaciones', color: C_AMBAR, detalle: ['<strong>Antes:</strong> densitometría, vitamina D y función renal.', '<strong>Control:</strong> densitometría cada 1 a 2 años.', '<strong>En cada visita:</strong> dolor articular, caídas y si lo toma a diario.', '<strong>Con ovarios activos no sirve solo:</strong> necesita supresión ovárica.', '<strong>Urgente:</strong> dolor de espalda con debilidad.'] },
  palbo: { titulo: 'Palbociclib: neutrófilos', color: C_AMBAR, detalle: ['<strong>Biometría:</strong> basal, a mitad y al inicio de los primeros ciclos.', 'Neutropenia grave en 2 de cada 3; con fiebre, en menos de 2 %.', '<strong>Interacciones:</strong> inhibidores e inductores de CYP3A.', '<strong>Urgente:</strong> fiebre, o falta de aire nueva.'] },
  ribo: { titulo: 'Ribociclib: neutrófilos, QT e hígado', color: C_ROJO, detalle: ['<strong>Electrocardiograma:</strong> basal, día 14 y al iniciar el ciclo 2. Con potasio y magnesio.', '<strong>QTc de más de 480 ms:</strong> detener y llamar a oncología. Más de 500 o arritmia: suspender.', '<strong>Hígado:</strong> cada 2 semanas los primeros 2 ciclos.', '<strong>Biometría:</strong> basal, a mitad y al inicio de los primeros ciclos.', '<strong>No sumar</strong> fármacos que alargan el QT, como ondansetrón o claritromicina.', '<strong>Urgente:</strong> síncope, palpitaciones o fiebre.'] },
  abema: { titulo: 'Abemaciclib: diarrea y coágulos', color: C_AMBAR, detalle: ['Diarrea en 86 %, desde la primera semana: loperamida pronto y líquidos.', 'Trombosis en cerca de 5 %.', '<strong>Biometría y pruebas de hígado</strong> al inicio y durante los primeros ciclos.', '<strong>Interacciones:</strong> inhibidores e inductores de CYP3A.', '<strong>Urgente:</strong> deshidratación, pierna hinchada o falta de aire.'] },
  tras: { titulo: 'Trastuzumab o pertuzumab: corazón', color: C_ROJO, detalle: ['<strong>Ecocardiograma:</strong> antes, cada 3 meses y al terminar.', 'Más riesgo si recibió antraciclina.', 'Si baja 10 puntos o queda en menos de 50 %: usar la calculadora de fracción de expulsión.', '<strong>Contraindicado en el embarazo.</strong>', '<strong>Urgente:</strong> falta de aire al acostarse o edema.'] },
  tdxd: { titulo: 'Trastuzumab deruxtecán: pulmón', color: C_ROJO, detalle: ['<strong>Tomografía de alta resolución:</strong> basal y cada 9 a 12 semanas.', 'Neumonitis en 10 a 20 %, casi siempre en el primer año.', '<strong>Tos, fiebre o falta de aire:</strong> no dar la siguiente dosis, tomografía y llamar a oncología el mismo día.', 'También ecocardiograma y prevención de la náusea.', '<strong>Urgente:</strong> saturación baja.'] }
};

export const calculators = [
  {
    key: 'cmaBirads',
    title: 'Reporte BI-RADS: ¿qué sigue?',
    accent: '#9a3f68',
    subtitle: 'El reporte junto con lo que ves en la paciente',
    fields: [
      { name: 'cat', id: 'cmaBiradsCat', label: 'Categoría', type: 'select', options: ops([['', 'Elegir'], ['0', '0'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4, sin letra'], ['4a', '4A'], ['4b', '4B'], ['4c', '4C'], ['5', '5'], ['6', '6']]) },
      { name: 'sig', id: 'cmaBiradsSig', label: 'Hay nódulo, piel o pezón alterado, o secreción con sangre', type: 'checkbox' }
    ],
    compute: v => {
      const c = v.cat;
      if (!c) return null;
      if (c === '6') return { titulo: 'Cáncer ya confirmado por biopsia', color: C_ROJO, detalle: ['Oncología: revisar subtipo y etapa.', 'La categoría 6 es una imagen durante el estudio o el tratamiento.'] };
      if (c === '5' || c[0] === '4') return { titulo: 'Biopsia con aguja de corte', color: C_ROJO, detalle: [`Probabilidad de cáncer: ${c === '5' ? 'más de 95 %' : RIESGO_4[c].toLowerCase()}.`, 'Referir en menos de 10 días. No repetir la imagen en unos meses.', 'Si la biopsia es benigna y la imagen es muy sospechosa, no coinciden: repetirla.'] };
      if (c === '0') return { titulo: 'Estudio incompleto', color: C_AMBAR, detalle: ['Completar en 15 días o menos: ultrasonido o proyecciones adicionales.', ...(v.sig ? ['Hay un signo: referir desde ahora, sin esperar el resultado.'] : ['No es un resultado normal ni uno malo: falta información.'])] };
      if (v.sig) return { titulo: 'El signo manda sobre el reporte', color: C_ROJO, detalle: ['Una imagen tranquilizadora no descarta el cáncer si hay un signo.', 'Ultrasonido dirigido al sitio y valorar aguja de corte.', ...(c === '3' ? ['El control a 6 meses es solo para quien no tiene signos ni síntomas.'] : []), 'Referir en menos de 10 días.'] };
      if (c === '3') return { titulo: 'Control a los 6 meses', color: C_AMBAR, detalle: ['Probabilidad de cáncer menor de 2 %.', 'Dar la cita con fecha desde hoy.', 'Volver antes si aparece un nódulo o un cambio.'] };
      return { titulo: 'Sin hallazgos sospechosos', color: C_VERDE, detalle: ['Continuar el tamizaje según su edad y riesgo.', 'Volver si aparece un cambio, aunque el reporte sea reciente.'] };
    },
    format: r => formatear(r, 'Protocolo nacional de 2026. La decisión de biopsia la confirma la clínica de mama.')
  },
  {
    key: 'cmaSubtipo',
    title: 'Subtipo por inmunohistoquímica',
    accent: '#6b4a7a',
    subtitle: 'Con el reporte de patología en la mano',
    fields: [
      { name: 're', id: 'cmaSubtipoRe', label: 'Receptor de estrógeno (%)', type: 'number', min: 0, max: 100, step: 1, placeholder: '0 a 100', row: 'a' },
      { name: 'rp', id: 'cmaSubtipoRp', label: 'Receptor de progesterona (%)', type: 'number', min: 0, max: 100, step: 1, placeholder: '0 a 100', row: 'a' },
      { name: 'her', id: 'cmaSubtipoHer', label: 'HER2', type: 'select', options: ops([['', 'Elegir'], ['0', '0'], ['1', '1+'], ['2', '2+'], ['3', '3+']]), row: 'b' },
      { name: 'ish', id: 'cmaSubtipoIsh', label: 'Hibridación, si HER2 es 2+', type: 'select', options: ops([['', 'Sin resultado'], ['pos', 'Positiva'], ['neg', 'Negativa']]), row: 'b', required: false },
      { name: 'ki', id: 'cmaSubtipoKi', label: 'Ki-67 (%)', type: 'number', min: 0, max: 100, step: 1, placeholder: 'opcional', required: false }
    ],
    compute: v => {
      const re = num(v.re), rp = num(v.rp), ki = num(v.ki), h = v.her;
      if (re == null || rp == null || !h) return null;
      if ([re, rp, ki].some(x => x != null && (x < 0 || x > 100))) return revisa('Revisa los porcentajes', 'Deben estar entre 0 y 100.');
      if (h === '2' && !v.ish) return { titulo: 'Falta la hibridación in situ', color: C_AMBAR, detalle: ['HER2 2+ es dudoso: no se puede clasificar todavía.', 'Pedir al patólogo la hibridación en el mismo tejido.', 'No iniciar tratamiento contra HER2 con este dato solo.'] };
      const her = h === '3' || (h === '2' && v.ish === 'pos');
      const horm = re >= 1 || rp >= 1;
      const bajo = !her && (h === '1' || h === '2');
      const extra = [];
      if (re >= 1 && re < 10 && rp < 10) extra.push('Receptor de estrógeno de 1 a 9 %: se comporta casi como negativo. Lo decide oncología.');
      if (re < 1 && rp >= 1) extra.push('Estrógeno negativo con progesterona positiva es raro: pedir que se confirme.');
      if (bajo) extra.push('Es HER2 bajo: cuenta si la enfermedad es metastásica.');
      if (her) return { titulo: horm ? 'HER2 positivo con receptores hormonales' : 'HER2 positivo sin receptores hormonales', color: C_AMBAR, detalle: ['Base: trastuzumab, solo o con pertuzumab, más quimioterapia, por 1 año en total.', ...(horm ? ['Se suma terapia endocrina.'] : []), 'Ecocardiograma antes de iniciar y cada 3 meses.', ...extra] };
      if (!horm) return { titulo: 'Triple negativo', color: C_ROJO, detalle: ['Base: quimioterapia, con pembrolizumab en casos elegidos.', 'Panel genético: BRCA abre la puerta a olaparib.', 'La mayoría de las recaídas ocurre en los primeros 2 a 3 años.', ...extra] };
      if (ki == null) return { titulo: 'Hormonal, HER2 negativo', color: C_AZUL, detalle: ['Falta Ki-67 para separar luminal A de luminal B.', 'Base: terapia endocrina de 5 a 10 años.', ...extra] };
      const a = ki < 20 && rp >= 20;
      return { titulo: a ? 'Hormonal, HER2 negativo: luminal A' : 'Hormonal, HER2 negativo: luminal B', color: C_AZUL, detalle: [a ? 'Crece despacio. Ki-67 menor de 20 %.' : `Crece más rápido. ${ki >= 20 ? 'Ki-67 de 20 % o más.' : 'Progesterona menor de 20 %.'}`, 'Base: terapia endocrina de 5 a 10 años.', 'La quimioterapia depende de tamaño, ganglios y prueba genómica.', 'Puede recaer muchos años después.', ...extra] };
    },
    format: r => formatear(r, 'Cortes del protocolo nacional de 2026. Cuando Ki-67 y progesterona no coinciden, se muestra luminal B. Es una aproximación a la prueba molecular.')
  },
  {
    key: 'cmaExtension',
    title: '¿Necesita estudios de extensión?',
    accent: '#2f6f73',
    subtitle: 'Con cáncer invasor confirmado, antes de tratar',
    fields: [
      { name: 'tam', id: 'cmaExtensionTam', label: 'Tamaño mayor del tumor (cm)', type: 'number', min: 0.1, max: 30, step: 0.1, placeholder: 'ej. 2.4' },
      { name: 'gan', id: 'cmaExtensionGan', label: 'Ganglios palpables o sospechosos en la axila', type: 'checkbox' },
      { name: 'piel', id: 'cmaExtensionPiel', label: 'Piel afectada, pared del tórax o cáncer inflamatorio', type: 'checkbox' },
      { name: 'sin', id: 'cmaExtensionSin', label: 'Dolor óseo, falta de aire, pérdida de peso u otro síntoma', type: 'checkbox' },
      { name: 'neu', id: 'cmaExtensionNeu', label: 'Dolor de cabeza nuevo, convulsión o déficit neurológico', type: 'checkbox' },
      { name: 'lab', id: 'cmaExtensionLab', label: 'Fosfatasa alcalina, calcio o pruebas de hígado alteradas', type: 'checkbox' },
      { name: 'car', id: 'cmaExtensionCar', label: 'Recibirá antraciclina o fármaco contra HER2', type: 'checkbox' }
    ],
    compute: v => {
      const t = num(v.tam);
      if (t == null) return null;
      if (t <= 0 || t > 30) return revisa('Revisa el tamaño', 'Se escribe en centímetros, entre 0.1 y 30.');
      const por = [];
      if (v.piel) por.push('piel, pared o cáncer inflamatorio');
      if (t > 5) por.push('tumor de más de 5 cm');
      if (v.gan) por.push('ganglios en la axila');
      if (v.sin) por.push('síntomas');
      if (v.neu) por.push('síntomas neurológicos');
      if (v.lab) por.push('laboratorio alterado');
      const cor = v.car ? ['Ecocardiograma antes de iniciar el tratamiento.'] : [];
      if (!por.length) return { titulo: 'No: sin estudios de extensión', color: C_VERDE, detalle: ['Tumor de hasta 5 cm, sin ganglios ni síntomas.', 'Pedirlos retrasa el tratamiento y encuentra falsos positivos.', 'Bastan biometría, función renal y hepática, fosfatasa alcalina y calcio.', ...cor] };
      return { titulo: 'Sí: buscar metástasis', color: C_ROJO, detalle: [`Motivo: ${por.join(', ')}.`, 'Tomografía de tórax, abdomen y pelvis con gammagrama óseo, o PET-CT.', v.neu ? 'Resonancia de cráneo con contraste, pronto.' : 'Resonancia de cráneo: no, si no hay síntomas neurológicos.', ...cor] };
    },
    format: r => formatear(r, 'Protocolo nacional de 2026. La guía española de 2025 los pide desde la etapa III. En el embarazo los estudios son otros: ver la ficha.')
  },
  {
    key: 'cmaHueso',
    title: 'Hueso con inhibidor de aromatasa',
    accent: '#5b4636',
    subtitle: 'También con supresión ovárica',
    fields: [
      { name: 't', id: 'cmaHuesoT', label: 'T más bajo de columna o cadera', type: 'number', min: -7, max: 5, step: 0.1, placeholder: 'ej. -1.8' },
      { name: 'eda', id: 'cmaHuesoEda', label: 'Más de 65 años', type: 'checkbox' },
      { name: 'men', id: 'cmaHuesoMen', label: 'Menopausia antes de los 45 años', type: 'checkbox' },
      { name: 'fam', id: 'cmaHuesoFam', label: 'Familiar con osteoporosis o fractura de cadera', type: 'checkbox' },
      { name: 'pes', id: 'cmaHuesoPes', label: 'Peso bajo', type: 'checkbox' },
      { name: 'tab', id: 'cmaHuesoTab', label: 'Fuma o bebe en exceso', type: 'checkbox' },
      { name: 'est', id: 'cmaHuesoEst', label: 'Esteroides por más de 6 meses', type: 'checkbox' },
      { name: 'fra', id: 'cmaHuesoFra', label: 'Fractura previa con un golpe leve', type: 'checkbox' },
      { name: 'ren', id: 'cmaHuesoRen', label: 'Filtrado menor de 35', type: 'checkbox' }
    ],
    compute: v => {
      const t = num(v.t);
      if (t == null) return null;
      if (t < -7 || t > 5) return revisa('Revisa el valor T', 'Suele estar entre -5 y 3. Usa el signo menos si es bajo.');
      const n = ['eda', 'men', 'fam', 'pes', 'tab', 'est', 'fra'].filter(k => v[k]).length + (t < -1.5 ? 1 : 0);
      const base = 'Ejercicio, calcio suficiente y vitamina D, de 800 a 2,000 UI al día.';
      const conteo = `Factores de riesgo: ${n}${t < -1.5 ? ', contando el T menor de -1.5' : ''}.`;
      if (t < -2 || n >= 2) return { titulo: 'Sí: iniciar antirresortivo', color: C_ROJO, detalle: [t < -2 ? 'T menor de -2.0.' : conteo, 'Ácido zoledrónico 4 mg intravenoso cada 6 meses, o denosumab 60 mg subcutáneo cada 6 meses. Hay opciones orales.', ...(v.ren ? ['Filtrado menor de 35: evitar zoledrónico. Con denosumab, vigilar el calcio. Comentar con nefrología.'] : []), 'Corregir calcio y vitamina D antes. Revisar dientes.', 'Denosumab no se suspende sin dar otro antirresortivo.', base, 'Repetir densitometría cada 2 años.'] };
      return { titulo: 'Aún no: cuidar y vigilar', color: C_VERDE, detalle: [conteo, base, 'Repetir densitometría en 1 a 2 años.', 'Si pierde 10 % o más en un año, buscar otra causa. Basta 4 a 5 % si ya tenía osteopenia.', 'En posmenopausia con alto riesgo de recaída, oncología puede indicar bisfosfonato aunque el hueso esté bien.'] };
    },
    format: r => formatear(r, 'Documento internacional de 2025. El corte de filtrado para el ácido zoledrónico es el del tema Osteoporosis.')
  },
  {
    key: 'cmaFevi',
    title: 'Fracción de expulsión con trastuzumab',
    accent: '#8c2e3a',
    subtitle: 'Vale para otros fármacos contra HER2',
    fields: [
      { name: 'bas', id: 'cmaFeviBas', label: 'Fracción antes de iniciar (%)', type: 'number', min: 10, max: 85, step: 1, placeholder: 'ej. 62', row: 'a' },
      { name: 'act', id: 'cmaFeviAct', label: 'Fracción de hoy (%)', type: 'number', min: 10, max: 85, step: 1, placeholder: 'ej. 54', row: 'a' },
      { name: 'ic', id: 'cmaFeviIc', label: 'Falta de aire, edema u otro dato de insuficiencia cardiaca', type: 'checkbox' }
    ],
    compute: v => {
      const b = num(v.bas), a = num(v.act);
      if (b == null || a == null) return null;
      if ([b, a].some(x => x < 10 || x > 85)) return revisa('Revisa la fracción de expulsión', 'Se espera un número entre 10 y 85.');
      const d = b - a, cambio = d > 0 ? `Bajó ${+d.toFixed(1)} puntos.` : 'No bajó.';
      if (v.ic || a < 40) return { titulo: 'Pausar el fármaco y tratar el corazón', color: C_ROJO, detalle: [cambio, v.ic ? 'Hay datos de insuficiencia cardiaca.' : 'Fracción menor de 40 %.', 'No dar la siguiente dosis. Avisar hoy a oncología y cardiología.', 'Tratamiento de insuficiencia cardiaca.', 'Repetir la fracción en 3 a 6 semanas y decidir en equipo si se reinicia.'] };
      if (d >= 10 || a < 50) return { titulo: 'Alerta: proteger el corazón', color: C_AMBAR, detalle: [cambio, 'Cardiología, de preferencia con experiencia en cáncer.', 'Iniciar inhibidor de la enzima convertidora o ARA-II, betabloqueador, o ambos.', 'Sin síntomas, a veces se continúa: lo deciden oncología y cardiología.', 'Si se pausa: repetir la fracción en 3 a 6 semanas.'] };
      return { titulo: 'Continuar y vigilar', color: C_VERDE, detalle: [cambio, 'Repetir ecocardiograma cada 3 meses y al terminar.', 'Cuidar presión, peso y glucosa.', 'Medir antes si hay falta de aire, edema o taquicardia.'] };
    },
    format: r => formatear(r, 'Consenso ESMO de 2020 y consenso mexicano de 2025. Comparar siempre con el mismo método y, si se puede, en el mismo laboratorio.')
  },
  {
    key: 'cmaFarmaco',
    title: '¿Qué vigilo con este fármaco?',
    accent: '#3f6b52',
    subtitle: 'Paciente en tratamiento que llega a tu consulta',
    fields: [
      { name: 'far', id: 'cmaFarmacoFar', label: 'Fármaco', type: 'select', options: ops([['', 'Elegir'], ['tam', 'Tamoxifeno'], ['ia', 'Letrozol, anastrozol o exemestano'], ['palbo', 'Palbociclib'], ['ribo', 'Ribociclib'], ['abema', 'Abemaciclib'], ['tras', 'Trastuzumab o pertuzumab'], ['tdxd', 'Trastuzumab deruxtecán']]) }
    ],
    compute: v => FARMACOS[v.far] || null,
    format: r => formatear(r, 'Resumen para la consulta. Quimioterapia, capecitabina e inmunoterapia: ver el tema Toxicidad por quimioterapia y radioterapia.')
  }
];

export default { calculators };
