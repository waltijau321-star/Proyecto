// topics/nefropatia-tubulointersticial/calculators.js - Tiempo del fármaco, biopsia, corticoide, inmunoterapia, litio, mesoamericana y bicarbonato.
// Números: ver bibliografia[] de content.js.
//   ntTiempo: latencias de [2] y [5]. ntBiopsia: orientación propia a partir de [2] y [5], no validada. ntCorti: dosis de [1] y [15],
//   techo de 60 mg de [5]. ntInmuno: grados de ASCO resumidos en [5]. ntLitio: [9]. ntMeso: tabla 1 de [11]. ntBicar: [14].
// El anión gap urinario no se repite aquí: ya está en equilibrio-acido-base.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));
const ops = xs => xs.map(([value, label]) => ({ value, label }));
const SN = ops([['', 'Selecciona'], ['si', 'Sí'], ['no', 'No']]);
const f1 = x => (Math.round(x * 10) / 10).toString();

// Margen amplio y declarado: las series dan un promedio, no un intervalo.
const TIEMPOS = {
  antibiotico: { n: 'un antibiótico', t: '8 a 15 días', min: 3, max: 42 },
  aine: { n: 'un AINE', t: '76 días en promedio', min: 7, max: 540 },
  ibp: { n: 'omeprazol o similar', t: '234 días en promedio', min: 14, max: Infinity },
  inmuno: { n: 'inmunoterapia', t: 'mediana de 16 semanas', min: 14, max: 540 }
};

export const calculators = [
  {
    key: 'ntTiempo',
    title: '¿Cuadra el tiempo con el fármaco?',
    accent: '#8a6a2e',
    subtitle: 'Nefritis intersticial por fármacos',
    fields: [
      { name: 'farmaco', id: 'ntTiempoFarmaco', label: 'Fármaco sospechoso', type: 'select', options: ops([['', 'Selecciona'], ['antibiotico', 'Antibiótico'], ['aine', 'AINE'], ['ibp', 'Omeprazol o similar'], ['inmuno', 'Inmunoterapia']]) },
      { name: 'dias', id: 'ntTiempoDias', label: 'Días desde que lo inició', type: 'number', min: 0, max: 7300, step: 1, placeholder: 'p. ej. 12' },
      { name: 'previa', id: 'ntTiempoPrevia', label: 'Ya había reaccionado a ese fármaco', type: 'checkbox' },
      { name: 'antes', id: 'ntTiempoAntes', label: 'La creatinina ya estaba alta antes de iniciarlo', type: 'checkbox' }
    ],
    compute: v => {
      const d = num(v.dias), k = TIEMPOS[v.farmaco];
      if (!k || d == null || d < 0) return null;
      if (d > 7300) return { titulo: 'Revisa los días', color: C_AMBAR, detalle: ['El número pasa de 20 años.'] };
      if (v.antes) return { titulo: 'Busca otra causa primero', color: C_AMBAR, detalle: ['Si la creatinina ya estaba alta, ese fármaco no inició el problema.', 'Revisar infección, deshidratación, obstrucción y los demás fármacos.', 'Aun así puede empeorarlo: valorar un cambio.'] };
      const base = `Con ${k.n} lo descrito es: ${k.t}.`;
      if (v.previa && d < k.min) return { titulo: 'Compatible', color: C_ROJO, detalle: [base, 'Con una reacción previa puede aparecer en pocos días.', v.farmaco === 'inmuno' ? 'Hablar hoy con oncología.' : 'Retirar hoy y no volver a darlo.'] };
      if (d >= k.min && d <= k.max) return { titulo: 'Compatible', color: C_ROJO, detalle: [base, ...(v.farmaco === 'inmuno' ? ['Hablar hoy con oncología: la pausa depende del grado (ver la calculadora de grado).', 'Quitar omeprazol y AINE. Repetir la creatinina en 2 a 3 días.'] : ['Retirar hoy y repetir la creatinina en 2 a 3 días.', 'Sustituir por otro grupo si hace falta.'])] };
      return { titulo: d < k.min ? 'Muy pronto, pero posible' : 'Más tarde de lo habitual', color: C_AMBAR, detalle: [base, 'El tiempo no lo descarta.', 'Revisar los otros fármacos iniciados en los últimos 12 meses.'] };
    },
    format: r => formatear(r, 'Los promedios vienen de series pequeñas. El margen que usa esta herramienta es una orientación propia, no una escala validada.')
  },
  {
    key: 'ntBiopsia',
    title: '¿Biopsia renal?',
    accent: '#5a6b2e',
    subtitle: 'Sospecha de nefritis intersticial aguda',
    fields: [
      { name: 'mejora', id: 'ntBiopsiaMejora', label: 'Creatinina tras retirar el fármaco', type: 'select', options: ops([['', 'Selecciona'], ['si', 'Ya va bajando'], ['no', 'Sigue igual o sube'], ['pronto', 'Aún no se retira o van menos de 3 días']]) },
      { name: 'causa', id: 'ntBiopsiaCausa', label: '¿Hay una causa clara?', type: 'select', options: SN },
      { name: 'glom', id: 'ntBiopsiaGlom', label: 'Cilindros hemáticos, hematíes deformes o proteína de rango nefrótico', type: 'checkbox' },
      { name: 'rapida', id: 'ntBiopsiaRapida', label: 'La creatinina se duplicó en días o semanas', type: 'checkbox' },
      { name: 'obstruccion', id: 'ntBiopsiaObstruccion', label: 'La ecografía muestra obstrucción', type: 'checkbox' },
      { name: 'riesgo', id: 'ntBiopsiaRiesgo', label: 'Anticoagulante, plaquetas bajas, presión sin control o riñón único', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.mejora || !v.causa) return null;
      const r = v.riesgo ? ['Corregir antes el riesgo de sangrado o valorar otra vía.'] : [];
      if (v.obstruccion) return { titulo: 'Primero, la obstrucción', color: C_ROJO, detalle: ['Urología hoy.', 'La biopsia se piensa solo si la creatinina no baja al desobstruir.'] };
      if (v.glom) return { titulo: 'Nefrología hoy: biopsia pronto', color: C_ROJO, detalle: ['Los datos son de glomérulo, no de túbulo.', 'Pedir ANCA, anticuerpos antimembrana basal, ANA y complemento.', ...r] };
      if (v.mejora === 'si') return { titulo: 'Se puede observar', color: C_VERDE, detalle: ['Si la creatinina baja, la biopsia rara vez cambia la conducta.', 'Repetir en días y a los 3 meses.', ...(v.causa === 'no' ? ['Sin causa clara: seguir buscándola y vigilar una recaída.'] : [])] };
      if (v.mejora === 'pronto' && !v.rapida) return { titulo: 'Retirar y revisar en 2 a 3 días', color: C_AZUL, detalle: ['No esperar la biopsia para quitar el fármaco.', ...(v.causa === 'no' ? ['Sin causa clara: comentarlo ya con nefrología.'] : ['Si no baja, comentar con nefrología.'])] };
      return { titulo: 'Comentar la biopsia con nefrología', color: C_AMBAR, detalle: [v.rapida ? 'La creatinina subió rápido.' : 'No mejora al retirar la causa.', 'Confirma la inflamación y dice cuánta cicatriz hay antes de pensar en corticoide.', ...r] };
    },
    format: r => formatear(r, 'Orientación propia a partir de revisiones. No es una escala validada.')
  },
  {
    key: 'ntCorti',
    title: 'Corticoide en la nefritis por fármaco',
    accent: '#6a3f73',
    subtitle: 'Cuándo valorarlo y qué dosis',
    fields: [
      { name: 'peso', id: 'ntCortiPeso', label: 'Peso (kg)', type: 'number', min: 30, max: 250, step: 1, placeholder: 'p. ej. 70' },
      { name: 'mejora', id: 'ntCortiMejora', label: '¿La creatinina baja al retirar el fármaco?', type: 'select', options: SN },
      { name: 'infeccion', id: 'ntCortiInfeccion', label: '¿Hay infección activa?', type: 'select', options: SN },
      { name: 'biopsia', id: 'ntCortiBiopsia', label: 'Biopsia', type: 'select', options: ops([['', 'Selecciona'], ['inflama', 'Inflamación, cicatriz de 50 % o menos'], ['fibrosis', 'Cicatriz mayor de 50 %'], ['sin', 'No se ha hecho']]) },
      { name: 'diabetes', id: 'ntCortiDiabetes', label: 'Tiene diabetes', type: 'checkbox' }
    ],
    compute: v => {
      const p = num(v.peso);
      if (p == null || p <= 0 || !v.mejora || !v.infeccion || !v.biopsia) return null;
      if (p < 30 || p > 250) return { titulo: 'Revisa el peso', color: C_AMBAR, detalle: ['Va en kilos, en un adulto.'] };
      if (v.infeccion === 'si') return { titulo: 'Tratar primero la infección', color: C_ROJO, detalle: ['El corticoide se difiere hasta controlarla.', 'Si el sospechoso es el antibiótico, cambiarlo por otro grupo que cubra el germen.'] };
      if (v.mejora === 'si') return { titulo: 'No hace falta', color: C_VERDE, detalle: ['La función ya se recupera sin corticoide.', 'Repetir la creatinina hasta que se estabilice.'] };
      if (v.biopsia === 'fibrosis') return { titulo: 'Poco que ganar', color: C_AMBAR, detalle: ['Con cicatriz mayor de 50 % la recuperación es peor.', 'Decidir con nefrología; no darlo de rutina.'] };
      const a = Math.min(60, Math.round(p * 0.8 / 5) * 5), b = Math.min(60, Math.round(p / 5) * 5);
      return {
        a, b, titulo: `Valorar prednisona: ${a === b ? a : a + ' a ' + b} mg al día`, color: C_AZUL,
        detalle: [
          'Decidirlo con nefrología y con la persona. La evidencia es de certeza muy baja.',
          ...(v.biopsia === 'sin' ? ['Sin biopsia: tratar de hacerla antes.'] : []),
          'Dosis alta cerca de 2 semanas y descenso. No pasar de 8 semanas en total.',
          ...(v.diabetes ? ['Diabetes: ajustar el tratamiento desde el primer día y medir glucosa a diario.'] : ['Medir glucosa y presión.'])
        ]
      };
    },
    format: r => formatear(r, '0.8 a 1 mg/kg al día, hasta 60 mg, redondeado a 5 mg. No aplica a la nefritis por inmunoterapia ni a la enfermedad por IgG4.')
  },
  {
    key: 'ntInmuno',
    title: 'Grado de daño renal por inmunoterapia',
    accent: '#3d5a73',
    subtitle: 'Nivolumab, pembrolizumab, ipilimumab y similares',
    fields: [
      { name: 'basal', id: 'ntInmunoBasal', label: 'Creatinina basal (mg/dL)', type: 'number', min: 0.2, max: 10, step: 0.1, placeholder: 'p. ej. 0.9', row: 'a' },
      { name: 'actual', id: 'ntInmunoActual', label: 'Creatinina actual (mg/dL)', type: 'number', min: 0.2, max: 25, step: 0.1, placeholder: 'p. ej. 2.1', row: 'a' },
      { name: 'dialisis', id: 'ntInmunoDialisis', label: 'Necesita diálisis', type: 'checkbox' },
      { name: 'otra', id: 'ntInmunoOtra', label: 'Hay otra causa probable: diarrea, obstrucción, contraste', type: 'checkbox' }
    ],
    compute: v => {
      const b = num(v.basal), a = num(v.actual);
      if (b == null || a == null || b <= 0 || a <= 0) return null;
      if (b > 25 || a > 25) return { titulo: 'Revisa las unidades', color: C_AMBAR, detalle: ['Va en mg/dL. Si la tienes en µmol/L, divide entre 88.4.'] };
      const x = a / b;
      const g = v.dialisis || x > 6 ? 4 : x > 3 || (a > 4 && x >= 1.5) ? 3 : x > 2 ? 2 : x >= 1.5 ? 1 : 0;
      const otra = v.otra ? ['Corregir primero la otra causa y repetir la creatinina.'] : [];
      const veces = `La creatinina es ${f1(x)} veces la basal.`;
      if (!g) return { g, titulo: 'No llega a grado 1', color: C_VERDE, detalle: [veces, 'Repetir pronto y antes de la siguiente dosis.', 'Suspender omeprazol y AINE si no son indispensables.', ...otra] };
      const c = [null,
        ['Valorar una pausa de la inmunoterapia, con oncología.', 'Suspender omeprazol, AINE y otros sospechosos.', 'Examen de orina y creatinina cada 3 a 7 días.'],
        ['Pausar la inmunoterapia.', 'Prednisona 0.5 a 1 mg/kg al día si no hay otra causa.', 'Suspender omeprazol, AINE y otros sospechosos.', 'Al volver a grado 1: descenso en al menos 4 semanas.'],
        ['Nefrología y oncología hoy.', 'Prednisona o equivalente, 1 a 2 mg/kg al día.', 'ASCO pide suspender la inmunoterapia en definitiva.', 'Valorar biopsia. Si no mejora en 3 a 5 días, otro inmunosupresor.'],
        ['Hospitalizar. Nefrología y oncología hoy.', 'Prednisona o equivalente, 1 a 2 mg/kg al día.', 'ASCO pide suspender la inmunoterapia en definitiva.', 'Si no mejora en 3 a 5 días, otro inmunosupresor.']][g];
      return { g, titulo: `Grado ${g}`, color: g > 2 ? C_ROJO : g > 1 ? C_AMBAR : C_AZUL, detalle: [v.dialisis ? 'La diálisis lo hace grado 4.' : veces, ...c, ...otra] };
    },
    format: r => formatear(r, 'Grado 1: 1.5 a 2 veces. Grado 2: más de 2 hasta 3. Grado 3: más de 3, o creatinina mayor de 4. Grado 4: más de 6 o diálisis. Conducta de ASCO, según la revisión de 2023.')
  },
  {
    key: 'ntLitio',
    title: 'Litio y riñón',
    accent: '#3d5a73',
    subtitle: 'Seguir, vigilar más o referir',
    incompleteMsg: 'Escribe el filtrado de hoy y el de hace un año.',
    fields: [
      { name: 'hoy', id: 'ntLitioHoy', label: 'Filtrado hoy (mL/min)', type: 'number', min: 3, max: 150, step: 1, placeholder: 'p. ej. 68', row: 'a', required: false },
      { name: 'antes', id: 'ntLitioAntes', label: 'Filtrado hace un año', type: 'number', min: 3, max: 150, step: 1, placeholder: 'p. ej. 75', row: 'a', required: false },
      { name: 'nivel', id: 'ntLitioNivel', label: 'Litio a las 12 horas (mEq/L), si lo tienes', type: 'number', min: 0, max: 8, step: 0.1, placeholder: 'p. ej. 0.7', required: false },
      { name: 'toxico', id: 'ntLitioToxico', label: 'Temblor grueso, vómito, marcha inestable o confusión', type: 'checkbox' },
      { name: 'poliuria', id: 'ntLitioPoliuria', label: 'Orina 3 litros o más al día, o le molesta', type: 'checkbox' }
    ],
    compute: v => {
      const h = num(v.hoy), a = num(v.antes), n = num(v.nivel);
      if (v.toxico) return { titulo: 'Posible intoxicación: urgencias', color: C_ROJO, detalle: ['Suspender la dosis de hoy.', 'Medir litio, sodio y creatinina ahora.', 'Puede ocurrir con niveles poco elevados en quien lo toma por años.'] };
      if (h == null || a == null || h <= 0 || a <= 0) return null;
      if (h > 200 || a > 200 || (n != null && n > 10)) return { titulo: 'Revisa los datos', color: C_AMBAR, detalle: ['Filtrado en mL/min y litio en mEq/L.'] };
      const extra = [];
      if (n != null) extra.push(n > 1.5 ? 'Nivel mayor de 1.5: valorar hoy mismo, aunque no haya síntomas.' : n > 0.8 ? 'Nivel mayor de 0.8: comentar una baja de dosis con psiquiatría.' : n < 0.6 ? 'Nivel menor de 0.6: revisar tomas y eficacia con psiquiatría.' : 'Nivel dentro de la meta de 0.6 a 0.8.');
      if (v.poliuria) extra.push('Poliuria: una sola toma al día y agua libre. Valorar amilorida. Con tiazida, bajar el litio.');
      const caida = a - h, alto = n != null && n > 1.5;
      const col = c => (alto ? C_ROJO : c);
      if (h < 50) return { titulo: 'Decidir juntos si continúa', color: C_ROJO, detalle: [`Filtrado de ${h}.`, 'Nefrología y psiquiatría. Pesar beneficio, edad y ritmo de caída.', 'No suspenderlo de golpe: primero ajustar el nuevo estabilizador.', ...extra] };
      if (h < 60 || caida > 5) return { titulo: 'Referir a nefrología', color: col(C_AMBAR), detalle: [caida > 5 ? `Bajó ${f1(caida)} en un año. Más de 5 es una caída importante.` : 'El filtrado es menor de 60.', 'Buscar otras causas: diabetes, hipertensión, obstrucción y AINE.', 'Repetir cada 3 a 6 meses.', ...(caida > 5 ? ['Confirmar la caída con otra muestra.'] : []), ...extra] };
      return { titulo: alto ? 'Nivel de litio alto' : 'Seguir igual', color: col(C_VERDE), detalle: [...(alto ? extra : []), 'Filtrado y litio cada 3 a 12 meses.', 'Sin AINE. Avisar si hay vómito, diarrea o ayuno.', ...(alto ? [] : extra)] };
    },
    format: r => formatear(r, 'Umbrales de una revisión de 2023, que los presenta como el mejor juicio de sus autores. Después de los 60 años un filtrado algo menor de 60 es frecuente.')
  },
  {
    key: 'ntMeso',
    title: 'Nefropatía mesoamericana: ¿caso sospechoso?',
    accent: '#8c2e3a',
    subtitle: 'Enfermedad renal crónica de causa no tradicional',
    fields: [
      { name: 'filtrado', id: 'ntMesoFiltrado', label: 'Filtrado (mL/min)', type: 'number', min: 2, max: 150, step: 1, placeholder: 'p. ej. 52', row: 'a' },
      { name: 'albumina', id: 'ntMesoAlbumina', label: 'Albúmina/creatinina en orina (mg/g)', type: 'number', min: 0, max: 20000, step: 1, placeholder: 'p. ej. 45', row: 'a' },
      { name: 'expo', id: 'ntMesoExpo', label: 'Trabajo con calor o vive en zona afectada', type: 'select', options: SN },
      { name: 'tradicional', id: 'ntMesoTradicional', label: 'Tiene diabetes, hipertensión previa o daño renal agudo ahora', type: 'checkbox' },
      { name: 'masiva', id: 'ntMesoMasiva', label: 'Proteína en orina mayor de 2 g/g', type: 'checkbox' },
      { name: 'otra', id: 'ntMesoOtra', label: 'Datos de lupus, glomérulo, obstrucción o malformación renal', type: 'checkbox' },
      { name: 'k', id: 'ntMesoK', label: 'Potasio bajo o ácido úrico alto', type: 'checkbox' }
    ],
    compute: v => {
      const f = num(v.filtrado), a = num(v.albumina);
      if (f == null || a == null || f <= 0 || a < 0 || !v.expo) return null;
      if (f > 200) return { titulo: 'Revisa el filtrado', color: C_AMBAR, detalle: ['Va en mL/min por 1.73 m².'] };
      const dano = f < 60 || a > 30;
      if (v.masiva) return { titulo: 'Busca otra enfermedad', color: C_ROJO, detalle: ['Más de 2 g/g de proteína la excluye.', 'Pensar en glomérulo: nefrología y biopsia.'] };
      if (!dano) return { titulo: 'No cumple hoy', color: C_VERDE, detalle: ['Filtrado y albúmina normales.', v.expo === 'si' ? 'Repetir cada año. Agua, sombra, descanso y nada de AINE.' : 'Seguir el control habitual.'] };
      if (v.tradicional) return { titulo: 'No se puede clasificar así', color: C_AMBAR, detalle: ['La diabetes, la hipertensión previa o el daño agudo deben resolverse o explicarse primero.', 'Pueden coexistir: conservar las medidas contra el calor.', 'La presión puede subir después, por el propio daño renal.'] };
      if (v.otra) return { titulo: 'Estudia esa otra causa', color: C_AMBAR, detalle: ['El caso probable exige descartarla.', 'Nefrología.'] };
      const expo = v.expo === 'si' ? ['Reducir el calor en el trabajo: agua, sombra y descanso.'] : ['Sin exposición al calor: buscar también hierbas, litio, fármacos y familia.'];
      if (v.k) return { titulo: 'Caso probable', color: C_ROJO, detalle: ['Repetir a las 12 semanas para confirmarlo.', 'Nefrología. Ecografía si no la tiene.', ...expo, 'Sin AINE ni diuréticos de rutina. Reponer el potasio si está bajo.'] };
      return { titulo: 'Caso sospechoso', color: C_AMBAR, detalle: ['Medir potasio y ácido úrico, y hacer ecografía.', 'Repetir filtrado y albúmina a las 12 semanas.', ...expo, 'Sin AINE.'] };
    },
    format: r => formatear(r, 'Criterios propuestos en 2020 para enfermedad renal crónica de causa indeterminada. No requieren vivir en la zona: esa pregunta es para orientar.')
  },
  {
    key: 'ntBicar',
    title: 'Bicarbonato que se pierde en la orina',
    accent: '#8a6a2e',
    subtitle: 'Excreción fraccional, para la acidosis proximal',
    fields: [
      { name: 'uB', id: 'ntBicarUB', label: 'Bicarbonato en orina (mEq/L)', type: 'number', min: 0, max: 300, step: 0.1, placeholder: 'p. ej. 80', row: 'a' },
      { name: 'sB', id: 'ntBicarSB', label: 'Bicarbonato en sangre (mEq/L)', type: 'number', min: 2, max: 45, step: 0.1, placeholder: 'p. ej. 23', row: 'a' },
      { name: 'uC', id: 'ntBicarUC', label: 'Creatinina en orina (mg/dL)', type: 'number', min: 1, max: 500, step: 1, placeholder: 'p. ej. 25', row: 'b' },
      { name: 'sC', id: 'ntBicarSC', label: 'Creatinina en sangre (mg/dL)', type: 'number', min: 0.2, max: 20, step: 0.1, placeholder: 'p. ej. 1', row: 'b' },
      { name: 'fanconi', id: 'ntBicarFanconi', label: 'Glucosa en orina con glucemia normal, o fosfato y ácido úrico bajos', type: 'checkbox' }
    ],
    compute: v => {
      const [ub, sb, uc, sc] = ['uB', 'sB', 'uC', 'sC'].map(k => num(v[k]));
      if ([ub, sb, uc, sc].some(x => x == null) || ub < 0 || sb <= 0 || uc <= 0 || sc <= 0) return null;
      const fe = 100 * (ub * sc) / (sb * uc);
      if (fe > 100) return { titulo: 'Revisa los datos', color: C_AMBAR, detalle: ['Sale más de 100 %. Las dos creatininas van en mg/dL y las muestras deben ser del mismo momento.'] };
      const fan = v.fanconi ? ['Hay datos de Fanconi: buscar fármacos y cadenas ligeras. Medir fosfato y vitamina D.'] : [];
      const bajo = sb < 20;
      const r = { fe };
      if (fe >= 15) return { ...r, titulo: `${f1(fe)} %: acidosis proximal`, color: C_ROJO, detalle: ['15 % o más: el defecto proximal es importante.', 'Revisar tenofovir, ifosfamida, acetazolamida y topiramato.', ...fan] };
      if (bajo) return { ...r, titulo: `${f1(fe)} %: no se puede descartar`, color: C_AMBAR, detalle: ['Con bicarbonato en sangre bajo, el túbulo ya no lo pierde y el resultado sale normal.', 'Repetir cuando el bicarbonato esté cerca de lo normal, con tratamiento.', ...fan] };
      if (fe >= 5) return { ...r, titulo: `${f1(fe)} %: puede ser proximal`, color: C_AMBAR, detalle: ['Entre 5 y 15 % apoya el diagnóstico si el cuadro es claro.', ...(fan.length ? fan : ['Buscar glucosa en orina, fosfato y ácido úrico.'])] };
      return { ...r, titulo: `${f1(fe)} %: poco probable`, color: C_VERDE, detalle: ['Menos de 5 % con bicarbonato normal va en contra de la acidosis proximal.', 'Pensar en distal: pH y anión gap urinarios (tema Equilibrio ácido-base).', ...fan] };
    },
    format: r => formatear(r, '(Bicarbonato en orina × creatinina en sangre) ÷ (bicarbonato en sangre × creatinina en orina) × 100. Se interpreta con el bicarbonato en sangre cerca de lo normal.')
  }
];
export default { calculators };
