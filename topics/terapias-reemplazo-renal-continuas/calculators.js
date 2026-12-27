// topics/terapias-reemplazo-renal-continuas/calculators.js - Inicio, dosis entregada, líquido neto, acumulación de citrato y suspensión.
// Números: ver bibliografia[] de content.js.
//   trcInicio: indicaciones y límites de [1]; espera máxima de AKIKI-2, en [6]. trcDosis: metas de [2].
//   trcNeto: cortes de [7], cálculo de [8]. trcCitrato: 2.25 de [3], 2.5 de [4]. trcSuspender: [1].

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
    key: 'trcInicio',
    title: '¿Iniciar ya la terapia renal?',
    accent: '#35607a',
    subtitle: 'Lesión renal aguda en el paciente grave',
    fields: [
      { name: 'k', id: 'trcInicioK', label: 'Potasio (mmol/L)', type: 'number', min: 1.5, max: 10, step: 0.1, placeholder: 'p. ej. 5.4', row: 'a' },
      { name: 'ph', id: 'trcInicioPh', label: 'pH', type: 'number', min: 6.6, max: 7.8, step: 0.01, placeholder: 'p. ej. 7.28', row: 'a' },
      { name: 'trat', id: 'trcInicioTrat', label: '¿El potasio o el pH siguen mal pese al tratamiento?', type: 'select', options: ops([['', 'Elegir'], ['si', 'Sí, no ceden'], ['no', 'Aún no se tratan, o van mejorando'], ['na', 'Están en límites aceptables']]) },
      { name: 'liq', id: 'trcInicioLiq', label: 'Sobrecarga de líquido que no responde al diurético', type: 'checkbox' },
      { name: 'ure', id: 'trcInicioUre', label: 'Alteración de la conciencia por uremia', type: 'checkbox' },
      { name: 'hor', id: 'trcInicioHor', label: 'Horas con poca orina (opcional)', type: 'number', min: 0, max: 400, step: 1, placeholder: 'p. ej. 24', row: 'b', required: false },
      { name: 'bun', id: 'trcInicioBun', label: 'BUN en mg/dL (opcional)', type: 'number', min: 1, max: 300, step: 1, placeholder: 'p. ej. 70', row: 'b', required: false }
    ],
    compute: v => {
      const k = num(v.k), ph = num(v.ph), h = num(v.hor), b = num(v.bun);
      if (k == null || ph == null || !v.trat) return null;
      if (k < 1.5 || k > 12) return revisa('Revisa el potasio', 'Va en mmol/L. Se espera un valor entre 1.5 y 12.');
      if (ph < 6.5 || ph > 7.9) return revisa('Revisa el pH', 'Se espera un valor entre 6.5 y 7.9.');
      if (h != null && h < 0) return revisa('Revisa las horas', 'No puede ser un número negativo.');
      if (b != null && (b <= 0 || b > 400)) return revisa('Revisa el BUN', 'Va en mg/dL. Si tienes urea, divídela entre 2.14.');
      const kx = k > 6, px = ph < 7.2, m = [];
      if (kx && v.trat === 'si') m.push(`Potasio de ${k} que no cede.`);
      if (px && v.trat === 'si') m.push(`pH de ${ph} que no cede.`);
      if (v.liq) m.push('Líquido que no responde al diurético.');
      if (v.ure) m.push('Uremia con alteración de la conciencia.');
      if (m.length) return { titulo: 'Iniciar ahora', color: C_ROJO, detalle: [...m, ...(kx ? ['Electrocardiograma y calcio si hay cambios. Si amenaza la vida, preferir hemodiálisis intermitente.'] : []), 'Confirmar que va de acuerdo con las metas del paciente.'] };
      if (kx || px) return { titulo: 'Tratar ya y repetir en poco tiempo', color: C_ROJO, detalle: ['El valor es de riesgo, pero aún no se demuestra que no cede.', ...(v.trat === 'na' ? ['Marcaste límites aceptables y no lo son: revisar el dato.'] : []), 'Avisar a nefrología desde ahora. Si no mejora, iniciar.'] };
      const largo = (h != null && h > 72), alto = (b != null && b > 112);
      if (largo || alto) return { titulo: 'Sin urgencia, pero no aplazar más', color: C_AMBAR, detalle: [...(largo ? ['Más de 72 horas con poca orina.'] : []), ...(alto ? ['BUN de más de 112 mg/dL.'] : []), 'Esperar más allá de este punto se asoció con más muertes.', 'Comentar hoy con nefrología. Si la orina ya aumenta, se puede vigilar de cerca.'] };
      return { titulo: 'Esperar y vigilar', color: C_VERDE, detalle: ['No hay una indicación urgente. Iniciar antes no mejora la supervivencia.', 'Revalorar potasio, pH, líquido y orina varias veces al día.', ...(h == null && b == null ? ['Faltan las horas con poca orina y el BUN: con ellos se sabe si ya se esperó demasiado.'] : [])] };
    },
    format: r => formatear(r, 'Guía alemana y austriaca 2026, KDIGO 2012 y ensayo AKIKI-2. Es una orientación: la decisión es clínica. El pH bajo debe ser de origen metabólico. No incluye intoxicaciones.')
  },
  {
    key: 'trcDosis',
    title: 'Dosis entregada',
    accent: '#3f6b52',
    subtitle: 'Lo que de verdad recibió en 24 horas',
    fields: [
      { name: 'ef', id: 'trcDosisEf', label: 'Efluente programado (mL/h)', type: 'number', min: 100, max: 10000, step: 50, placeholder: 'p. ej. 2000' },
      { name: 'kg', id: 'trcDosisKg', label: 'Peso (kg)', type: 'number', min: 20, max: 250, step: 0.5, placeholder: 'p. ej. 70', row: 'a' },
      { name: 'h', id: 'trcDosisH', label: 'Horas que funcionó en 24', type: 'number', min: 0, max: 24, step: 0.5, placeholder: 'p. ej. 20', row: 'a' }
    ],
    compute: v => {
      const e = num(v.ef), k = num(v.kg), h = num(v.h);
      if ([e, k, h].some(x => x == null)) return null;
      if (e < 100 || e > 15000) return revisa('Revisa el efluente', 'Va en mL por hora, no en litros. Es la suma de dializante, reposición y extracción.');
      if (k < 20 || k > 300) return revisa('Revisa el peso', 'Va en kilogramos.');
      if (h <= 0 || h > 24) return revisa('Revisa las horas', 'Se espera un valor de más de 0 y hasta 24.');
      const p = Math.round(e / k * 10) / 10, d = Math.round(e / k * h / 24 * 10) / 10;
      const det = [`Prescrita: ${p} mL/kg/h. Entregada: ${d} mL/kg/h.`];
      if (h < 20) det.push(`Se perdieron ${Math.round((24 - h) * 10) / 10} horas: buscar la causa de las pausas.`);
      if (d < 20) return { titulo: `Entregada de ${d}: dosis baja`, color: C_ROJO, detalle: [...det, p >= 25 ? 'Lo prescrito es suficiente. El problema son las pausas.' : `Para prescribir 25 a 30: de ${Math.round(k * 25)} a ${Math.round(k * 30)} mL/h.`] };
      if (d <= 25) return { titulo: `Entregada de ${d}: en meta`, color: C_VERDE, detalle: [...det, 'Mantener y revisar cada día.'] };
      if (d <= 30) return { titulo: `Entregada de ${d}: algo arriba de la meta`, color: C_AZUL, detalle: [...det, 'Es aceptable. Vigilar fósforo y potasio.'] };
      return { titulo: `Entregada de ${d}: más de lo necesario`, color: C_AMBAR, detalle: [...det, 'Una dosis alta no mejora la supervivencia.', 'Vigilar fósforo y potasio, y revisar la dosis de antibióticos.', 'Puede tener motivo: potasio alto o acumulación de citrato.'] };
    },
    format: r => formatear(r, 'Meta de KDIGO 2012 y guía 2026: entregar de 20 a 25 mL/kg/h. El corte de 30 es una orientación propia. Con reposición antes del filtro, la limpieza real es menor.')
  },
  {
    key: 'trcNeto',
    title: 'Líquido neto por hora',
    accent: '#8a6a2e',
    subtitle: 'Lo que sale menos lo que entra',
    fields: [
      { name: 'uf', id: 'trcNetoUf', label: 'Extracción de la máquina (mL/h)', type: 'number', min: 0, max: 2000, step: 10, placeholder: 'p. ej. 160', row: 'a' },
      { name: 'iv', id: 'trcNetoIv', label: 'Entra por vena (mL/h)', type: 'number', min: 0, max: 2000, step: 5, placeholder: 'p. ej. 80', row: 'a' },
      { name: 'kg', id: 'trcNetoKg', label: 'Peso (kg)', type: 'number', min: 20, max: 250, step: 0.5, placeholder: 'p. ej. 80' },
      { name: 'ines', id: 'trcNetoInes', label: 'Presión que cae o vasopresor en aumento', type: 'checkbox' }
    ],
    compute: v => {
      const u = num(v.uf), i = num(v.iv), k = num(v.kg);
      if ([u, i, k].some(x => x == null)) return null;
      if (u < 0 || i < 0 || u > 3000 || i > 3000) return revisa('Revisa los volúmenes', 'Van en mL por hora.');
      if (k < 20 || k > 300) return revisa('Revisa el peso', 'Va en kilogramos.');
      const n = u - i, x = Math.round(n / k * 100) / 100, det = [`Neto: ${n} mL/h, que son ${x} mL/kg/h.`];
      if (n <= 0) return { titulo: 'No está sacando líquido', color: v.ines ? C_AZUL : C_AMBAR, detalle: [det[0], v.ines ? 'Con presión inestable, es lo prudente.' : 'Entra igual o más de lo que sale. Si le sobra líquido, revisar primero los sueros.'] };
      if (v.ines) return { titulo: 'Reducir o parar la extracción', color: C_ROJO, detalle: [...det, 'La presión manda sobre cualquier meta de líquido.', 'Valorar si aún le sobra líquido y buscar otra causa.'] };
      if (x > 1.75) return { titulo: `${x} mL/kg/h: rápido`, color: C_ROJO, detalle: [...det, 'Por arriba de 1.75 se asoció con más muertes.', `Con este peso, 1.75 son ${Math.round(k * 1.75)} mL netos por hora.`, 'Solo se justifica si no sacar el líquido es más peligroso.'] };
      if (x >= 1) return { titulo: `${x} mL/kg/h: zona de menor mortalidad`, color: C_VERDE, detalle: [...det, 'Continuar mientras tolere y le sobre líquido.'] };
      return { titulo: `${x} mL/kg/h: lento`, color: C_AMBAR, detalle: [...det, 'Está bien al empezar o si es frágil.', 'Si tolera y le sobra líquido, subir poco a poco.'] };
    },
    format: r => formatear(r, 'Cortes de un estudio observacional (JAMA Network Open, 2019). Aún no hay un ensayo que los confirme. En obesidad o edema importante, algunos autores usan el peso predicho por talla.')
  },
  {
    key: 'trcCitrato',
    title: 'Acumulación de citrato',
    accent: '#8c5a2e',
    subtitle: 'Solo si usa citrato como anticoagulante',
    fields: [
      { name: 'tot', id: 'trcCitratoTot', label: 'Calcio total', type: 'number', min: 0.5, max: 20, step: 0.01, placeholder: 'p. ej. 9.2', row: 'a' },
      { name: 'uni', id: 'trcCitratoUni', label: 'Unidad del calcio total', type: 'select', options: ops([['', 'Elegir'], ['mg', 'mg/dL'], ['mmol', 'mmol/L']]), row: 'a' },
      { name: 'ion', id: 'trcCitratoIon', label: 'Calcio iónico del paciente (mmol/L)', type: 'number', min: 0.2, max: 2.5, step: 0.01, placeholder: 'p. ej. 1.05' },
      { name: 'mas', id: 'trcCitratoMas', label: 'Cada vez necesita más calcio', type: 'checkbox' },
      { name: 'aci', id: 'trcCitratoAci', label: 'Acidosis nueva o que empeora', type: 'checkbox' },
      { name: 'lac', id: 'trcCitratoLac', label: 'Lactato de 4 mmol/L o más, o en aumento', type: 'checkbox' }
    ],
    compute: v => {
      const t = num(v.tot), i = num(v.ion);
      if (t == null || i == null || !v.uni) return null;
      const m = v.uni === 'mg' ? t * 0.2495 : t;
      if (m < 0.8 || m > 5) return revisa('Revisa el calcio total', 'El valor no corresponde a la unidad elegida.');
      if (i < 0.2 || i > 2.5) return revisa('Revisa el calcio iónico', 'Va en mmol/L y se toma del paciente, no después del filtro.');
      const r = m / i, z = Number(r.toFixed(2));
      if (z < 1) return revisa('Revisa los valores', 'El calcio iónico no puede ser mayor que el total.');
      const n = [v.mas, v.aci, i < 0.9].filter(Boolean).length, det = [];
      if (i < 0.8) det.push('Calcio iónico menor de 0.8: reponer ahora.');
      else if (i < 0.9) det.push('Calcio iónico bajo: subir la infusión de calcio.');
      if (z >= 2.5 && n) return { titulo: `Relación de ${z.toFixed(2)}: acumulación probable`, color: C_ROJO, detalle: [...det, 'Bajar el citrato: menos flujo de sangre o más efluente.', 'Mejorar la perfusión. Repetir en pocas horas.', 'Si persiste, suspender el citrato.'] };
      if (z >= 2.5) return { titulo: `Relación de ${z.toFixed(2)}: sospechar acumulación`, color: C_ROJO, detalle: [...det, 'Repetir la muestra y pedir gasometría y lactato.', 'Bajar la carga de citrato mientras se aclara.', 'La albúmina, el fósforo y el pH cambian la relación.'] };
      if (z > 2.25) return { titulo: `Relación de ${z.toFixed(2)}: aviso temprano`, color: C_AMBAR, detalle: [...det, 'Importa si va subiendo: comparar con las previas.', 'Medir total e iónico cada 6 horas.', ...(v.lac ? ['El lactato alto aumenta el riesgo: valorar bajar el citrato.'] : [])] };
      if (n || v.lac) return { titulo: `Relación de ${z.toFixed(2)}: sin acumulación por ahora`, color: C_AMBAR, detalle: [...det, ...(v.aci ? ['Acidosis con relación normal: buscar otra causa, como falta de bicarbonato o lactato.'] : []), ...(v.lac ? ['Con lactato alto, repetir cada 6 horas.'] : []), ...(v.mas ? ['Si necesita más calcio, vigilar la tendencia.'] : [])] };
      return { titulo: `Relación de ${z.toFixed(2)}: sin datos de acumulación`, color: C_VERDE, detalle: ['Medir total e iónico una vez al día si el riesgo es bajo.', ...(i > 1.2 ? ['Calcio iónico alto: revisar la infusión de calcio.'] : [])] };
    },
    format: r => formatear(r, 'Guía china 2023 (aviso con más de 2.25) y consenso internacional 2026 (2.5 o más). La relación sola no hace el diagnóstico. El total se convierte a mmol/L.')
  },
  {
    key: 'trcSuspender',
    title: '¿Se puede suspender?',
    accent: '#4b5a8a',
    subtitle: 'Antes de probar sin la máquina',
    fields: [
      { name: 'ori', id: 'trcSuspenderOri', label: 'Orina en 24 horas (mL)', type: 'number', min: 0, max: 10000, step: 50, placeholder: 'p. ej. 500', row: 'a' },
      { name: 'diu', id: 'trcSuspenderDiu', label: '¿Usa diurético?', type: 'select', options: ops([['', 'Elegir'], ['no', 'No'], ['si', 'Sí']]), row: 'a' },
      { name: 'k', id: 'trcSuspenderK', label: 'Potasio (mmol/L)', type: 'number', min: 1.5, max: 10, step: 0.1, placeholder: 'p. ej. 4.6', row: 'b' },
      { name: 'ph', id: 'trcSuspenderPh', label: 'pH', type: 'number', min: 6.6, max: 7.8, step: 0.01, placeholder: 'p. ej. 7.36', row: 'b' },
      { name: 'liq', id: 'trcSuspenderLiq', label: 'Aún tiene sobrecarga de líquido', type: 'checkbox' }
    ],
    compute: v => {
      const o = num(v.ori), k = num(v.k), ph = num(v.ph);
      if (o == null || k == null || ph == null || !v.diu) return null;
      if (o < 0 || o > 15000) return revisa('Revisa la orina', 'Va en mL en 24 horas.');
      if (k < 1.5 || k > 12) return revisa('Revisa el potasio', 'Va en mmol/L.');
      if (ph < 6.5 || ph > 7.9) return revisa('Revisa el pH', 'Se espera un valor entre 6.5 y 7.9.');
      const f = [];
      if (k > 5.5) f.push('Potasio de más de 5.5: buscar la causa.');
      if (ph < 7.3) f.push('pH menor de 7.3: buscar la causa.');
      if (v.liq) f.push('Corregir primero la sobrecarga de líquido.');
      const d = v.diu === 'si';
      const nivel = d ? (o >= 2300 ? 2 : o >= 400 ? 1 : 0) : (o >= 400 ? 2 : o >= 300 ? 1 : 0);
      if (nivel === 0) return { titulo: 'Todavía no', color: C_ROJO, detalle: ['La orina es muy poca para esperar que el riñón alcance.', ...f, 'Si la presión ya es estable, valorar pasar a intermitente.'] };
      if (f.length) return { titulo: 'Corregir antes de probar', color: C_AMBAR, detalle: ['La orina ya orienta a que se recupera, pero hay pendientes.', ...f] };
      if (nivel === 2) return { titulo: 'Buen momento para probar', color: C_VERDE, detalle: ['Con esta orina, cerca de 80 % lo logra.', 'Vigilar 7 días: orina, potasio, pH y líquido.', 'Ajustar hoy las dosis de los fármacos.'] };
      return { titulo: 'Zona intermedia', color: C_AMBAR, detalle: [d ? 'Con diurético, la orina predice menos: el corte es de unos 2,300 mL.' : 'De 300 a 400 mL ya orienta, pero con menos certeza.', 'Se puede probar con vigilancia estrecha, o esperar un día y volver a medir.'] };
    },
    format: r => formatear(r, 'Guía alemana y austriaca 2026. No existe un volumen exacto que garantice el éxito. Si seguir ya no va de acuerdo con las metas del paciente, la decisión es otra.')
  }
];

export default { calculators };
