// topics/prostata-neoplasias-urologicas/calculators.js - IPSS, tratamiento de la hiperplasia, PSA tras tratamiento, masa renal e IMDC.
// Números: ver bibliografia[] de content.js.
//   proIpss: preguntas de [1], bandas de [3]. proHpb: [1] y, para el residual de 150 mL, [2]. proPsaTx: [7].
//   proMasa: [14] (vigilancia y disparadores), [12] (cirugía, biopsia, genética) y [15] (Bosniak). proImdc: [12, 13].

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

const FREC = ops([['', 'Elegir'], ['0', 'Nunca (0)'], ['1', 'Menos de 1 de cada 5 veces (1)'], ['2', 'Menos de la mitad (2)'], ['3', 'Cerca de la mitad (3)'], ['4', 'Más de la mitad (4)'], ['5', 'Casi siempre (5)']]);
const NOCHE = ops([['', 'Elegir'], ['0', 'Ninguna (0)'], ['1', '1 vez (1)'], ['2', '2 veces (2)'], ['3', '3 veces (3)'], ['4', '4 veces (4)'], ['5', '5 o más (5)']]);
const VIDA = ops([['', 'Elegir'], ['0', 'Encantado (0)'], ['1', 'Contento (1)'], ['2', 'Más bien satisfecho (2)'], ['3', 'Ni bien ni mal (3)'], ['4', 'Más bien insatisfecho (4)'], ['5', 'Mal (5)'], ['6', 'Muy mal (6)']]);
const PREG = [['p1', 'Siente que no vacía del todo'], ['p2', 'Vuelve a orinar antes de 2 horas'], ['p3', 'El chorro se corta y vuelve'], ['p4', 'Le cuesta aguantar las ganas'], ['p5', 'Chorro débil'], ['p6', 'Tiene que pujar para empezar']];
const LLENADO = ['p2', 'p4', 'p7'];

export const calculators = [
  {
    key: 'proIpss',
    title: 'IPSS: síntomas de la próstata',
    accent: '#3d5a73',
    subtitle: 'Durante el último mes',
    fields: [
      ...PREG.map(([name, label]) => ({ name, id: 'proIpss' + name, label, type: 'select', options: FREC })),
      { name: 'p7', id: 'proIpssp7', label: 'Veces que se levanta de noche a orinar', type: 'select', options: NOCHE },
      { name: 'qol', id: 'proIpssQol', label: 'Si siguiera así toda la vida, se sentiría', type: 'select', options: VIDA },
      { name: 'previo', id: 'proIpssPrevio', required: false, label: 'IPSS anterior (opcional)', type: 'number', min: 0, max: 35, step: 1, placeholder: 'p. ej. 18' }
    ],
    compute: v => {
      const claves = [...PREG.map(p => p[0]), 'p7'];
      const xs = claves.map(k => num(v[k]));
      if (xs.some(x => x == null)) return null;
      const total = xs.reduce((a, b) => a + b, 0);
      const llen = LLENADO.reduce((a, k) => a + num(v[k]), 0);
      const vac = total - llen;
      const q = num(v.qol), pre = num(v.previo);
      const d = [`Vaciamiento: ${vac} de 20. Llenado: ${llen} de 15.`];
      const banda = total <= 7 ? ['leves', C_VERDE] : total <= 19 ? ['moderados', C_AMBAR] : ['graves', C_ROJO];
      if (total <= 7) d.push('Hábitos y vigilar. No suele requerir fármaco.');
      else if (q != null && q <= 2) d.push('No le molesta mucho: hábitos y vigilar es una opción válida.');
      else d.push('Si le molesta: ofrecer tratamiento.');
      if (total > 7 && llen / 15 > vac / 20) d.push('Predomina el llenado: diario de orina, residual, y buscar azúcar, infección, apnea o diuréticos.');
      if (num(v.p7) >= 2) d.push('Las idas nocturnas son lo que menos mejora con los fármacos.');
      if (pre != null) {
        if (pre < 0 || pre > 35) return revisa('Revisa el IPSS anterior', 'Va de 0 a 35.');
        const b = pre - total;
        d.push(b >= 8.8 ? `Bajó ${b} puntos: mejoría marcada.` : b >= 5.1 ? `Bajó ${b} puntos: mejoría moderada.` : b >= 3 ? `Bajó ${b} puntos: mejoría ligera.` : b > 0 ? `Bajó ${b}: cambio que casi no se nota.` : b === 0 ? 'Sin cambio.' : `Subió ${-b} puntos: revisar el tratamiento y el residual.`);
      }
      return { total, titulo: `IPSS de ${total}: síntomas ${banda[0]}`, color: banda[1], detalle: d };
    },
    format: r => formatear(r, 'Mide molestia, no diagnostica. No distingue hiperplasia de otras causas. Conviene revisar las respuestas con el paciente: con frecuencia entiende mal alguna pregunta.')
  },
  {
    key: 'proHpb',
    title: 'Hiperplasia: qué tratamiento elegir',
    accent: '#2f6f73',
    subtitle: 'Varón con síntomas urinarios ya estudiados',
    incompleteMsg: 'Elige si hay complicación. Si no la hay, anota el IPSS y si le molesta.',
    fields: [
      { name: 'comp', id: 'proHpbComp', label: 'Complicación por la próstata', type: 'select', options: ops([['', 'Elegir'], ['no', 'Ninguna'], ['ret', 'Retención aguda, primera vez'], ['refr', 'Retención que no se resuelve'], ['ren', 'Falla renal por la obstrucción'], ['itu', 'Infecciones repetidas'], ['cal', 'Cálculos en la vejiga'], ['san', 'Sangrado visible repetido, ya estudiado']]) },
      { name: 'ipss', id: 'proHpbIpss', required: false, label: 'IPSS', type: 'number', min: 0, max: 35, step: 1, placeholder: 'p. ej. 17', row: 'a' },
      { name: 'mol', id: 'proHpbMol', label: '¿Le molesta?', type: 'select', options: ops([['', 'Elegir'], ['si', 'Sí'], ['no', 'No']]), row: 'a' },
      { name: 'vol', id: 'proHpbVol', required: false, label: 'Próstata (g), si se conoce', type: 'number', min: 5, max: 400, step: 1, placeholder: 'p. ej. 45', row: 'b' },
      { name: 'psa', id: 'proHpbPsa', required: false, label: 'PSA (ng/mL), si se conoce', type: 'number', min: 0, max: 100, step: 0.1, placeholder: 'p. ej. 2.1', row: 'b' },
      { name: 'res', id: 'proHpbRes', required: false, label: 'Residual (mL), si se conoce', type: 'number', min: 0, max: 3000, step: 1, placeholder: 'p. ej. 60' },
      { name: 'urg', id: 'proHpbUrg', label: 'Predomina la urgencia', type: 'checkbox' },
      { name: 'ed', id: 'proHpbEd', label: 'Disfunción eréctil', type: 'checkbox' },
      { name: 'nit', id: 'proHpbNit', label: 'Usa nitratos, o tiene angina inestable o infarto reciente', type: 'checkbox' },
      { name: 'ort', id: 'proHpbOrt', label: 'Se marea al pararse o se cae', type: 'checkbox' },
      { name: 'cat', id: 'proHpbCat', label: 'Se operará de catarata', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.comp) return null;
      const quir = { refr: 'Retención que no se resuelve.', ren: 'Falla renal: drenar la vejiga y operar cuando se estabilice.', itu: 'Infecciones repetidas por la próstata.', cal: 'Cálculos en la vejiga por la obstrucción.' }[v.comp];
      if (quir) return { titulo: 'Urología: hay indicación de cirugía', color: C_ROJO, detalle: [quir, 'Mientras: bloqueador alfa si la presión lo permite, y sonda si no vacía.', 'Medir el volumen de la próstata: define la técnica.'] };
      if (v.comp === 'san') return { titulo: 'Urología. Finasterida puede ayudar', color: C_AMBAR, detalle: ['Primero, confirmar que ya se miró la vejiga y se hizo imagen.', 'Finasterida 5 mg al día reduce el sangrado de la próstata.', 'Si sigue: cirugía.'] };
      const vol = num(v.vol), psa = num(v.psa), res = num(v.res), ipss = num(v.ipss);
      const alfa = 'Bloqueador alfa: tamsulosina 0.4 mg al día.';
      const avisos = [];
      if (v.cat) avisos.push('Catarata: avisar al oftalmólogo antes de iniciar. Si se puede, empezar el bloqueador alfa después de la cirugía.');
      if (v.ort) avisos.push('Se marea: evitar doxazosina y terazosina. Medir la presión de pie al empezar.');
      if (v.comp === 'ret') return { titulo: 'Bloqueador alfa y quitar la sonda a los 3 días o más', color: C_AMBAR, detalle: [alfa, 'Quitar fármacos que cierran la vejiga y tratar el estreñimiento.', 'Avisar que la retención puede volver.', 'Si falla: urología.', ...avisos] };
      if (ipss == null || !v.mol) return null;
      if (ipss < 0 || ipss > 35) return revisa('Revisa el IPSS', 'Va de 0 a 35.');
      if (ipss < 8 || v.mol === 'no') return { titulo: 'Hábitos y vigilar', color: C_VERDE, detalle: ['Menos líquido antes de dormir. Menos café y alcohol.', 'Tratar el estreñimiento y revisar medicamentos.', 'Repetir el IPSS en la siguiente visita.', ...(res != null && res > 300 ? ['Residual mayor de 300 mL: vigilarlo de cerca aunque no moleste.'] : [])] };
      const grande = (vol != null && vol > 30) || (vol == null && psa != null && psa > 1.5);
      const d = [alfa];
      let t = 'Bloqueador alfa';
      if (grande) { t = 'Bloqueador alfa más finasterida'; d.push('Finasterida 5 mg o dutasterida 0.5 mg al día. Tarda de 3 a 6 meses.', 'Desde entonces, multiplicar el PSA por 2.'); if (vol == null) d.push('El tamaño se dedujo del PSA: confirmar que ese PSA no obliga a buscar cáncer.'); }
      else if (vol == null && psa == null) d.push('Falta saber el tamaño: tacto, ecografía o PSA. Si pasa de 30 g, agregar finasterida.');
      else d.push('Próstata pequeña: la finasterida no ayuda.');
      if (v.urg) d.push(res == null ? 'Urgencia: medir el residual antes de agregar un fármaco para la vejiga.' : res > 150 ? 'Urgencia con residual mayor de 150 mL: evitar anticolinérgicos.' : 'Si la urgencia sigue: agregar mirabegrón. En el anciano, preferirlo a un anticolinérgico.');
      if (v.ed) d.push(v.nit ? 'Disfunción eréctil: no puede usar tadalafilo.' : 'Disfunción eréctil: tadalafilo 5 mg al día es una opción. Con bloqueador alfa, vigilar la presión.');
      if (res != null && res > 300) d.push('Residual mayor de 300 mL: comentar con urología.');
      return { titulo: t, color: C_AZUL, detalle: [...d, ...avisos, 'Revisar con otro IPSS en 4 a 12 semanas.'] };
    },
    format: r => formatear(r, 'Guía AUA 2023 y guía india 2021. Parte de que ya se descartó infección, hematuria sin estudiar y sospecha de cáncer. Ajustar dosis si hay daño hepático o renal.')
  },
  {
    key: 'proPsaTx',
    title: 'PSA después de operar o radiar',
    accent: '#8a6a2e',
    subtitle: 'Cáncer de próstata ya tratado',
    incompleteMsg: 'Anota el tratamiento y el PSA actual. Si fue radiación, también el PSA más bajo.',
    fields: [
      { name: 'tx', id: 'proPsaTxTx', label: 'Tratamiento que recibió', type: 'select', options: ops([['', 'Elegir'], ['cx', 'Cirugía (prostatectomía)'], ['rt', 'Radiación, con la próstata en su lugar']]) },
      { name: 'psa', id: 'proPsaTxPsa', label: 'PSA actual (ng/mL)', type: 'number', min: 0, max: 5000, step: 0.01, placeholder: 'p. ej. 0.25', row: 'a' },
      { name: 'nadir', id: 'proPsaTxNadir', required: false, label: 'PSA más bajo, si fue radiación', type: 'number', min: 0, max: 100, step: 0.01, placeholder: 'p. ej. 0.4', row: 'a' },
      { name: 'sem', id: 'proPsaTxSem', required: false, label: 'Semanas desde el tratamiento', type: 'number', min: 0, max: 2000, step: 1, placeholder: 'p. ej. 60' },
      { name: 'dos', id: 'proPsaTxDos', label: 'Dos aumentos seguidos', type: 'checkbox' }
    ],
    compute: v => {
      const psa = num(v.psa), nadir = num(v.nadir), sem = num(v.sem);
      if (!v.tx || psa == null) return null;
      if (psa < 0) return revisa('Revisa el PSA', 'No puede ser negativo.');
      if (v.tx === 'cx') {
        if (sem != null && sem < 6) return { titulo: 'Muy pronto para interpretarlo', color: C_AZUL, detalle: ['El PSA se mide de 6 a 8 semanas después de la cirugía.'] };
        if (psa > 0.2 || (v.dos && psa >= 0.1)) return { titulo: 'Compatible con recaída', color: C_ROJO, detalle: ['Confirmar con otra muestra, en el mismo laboratorio.', psa < 0.5 ? 'Referir ya: la radiación de rescate funciona mejor con PSA menor de 0.5.' : 'Referir ya: pasó de 0.5, el punto en que conviene haber iniciado el rescate.', 'PET con PSMA si está disponible (desde 0.2), sin retrasar el tratamiento.', ...(sem != null && sem <= 12 ? ['A tan pocas semanas también puede ser enfermedad que nunca se fue.'] : [])] };
        if (psa >= 0.1) return { titulo: 'Detectable: repetir', color: C_AMBAR, detalle: ['Lo esperado es menos de 0.1 ng/mL.', 'Repetir en unas semanas y avisar a urología.', 'Recaída: más de 0.2, o dos aumentos seguidos.'] };
        return { titulo: 'Sin datos de recaída', color: C_VERDE, detalle: ['Menor de 0.1 ng/mL: es lo esperado.', ...(v.dos ? ['Marcaste dos aumentos: con valores tan bajos, confirmar en el mismo laboratorio y comentar con urología.'] : ['Seguir con el calendario de urología.'])] };
      }
      if (nadir == null) return null;
      if (nadir > psa) return revisa('Revisa los valores', 'Si el actual es menor que el nadir, el actual es el nuevo nadir.');
      const corte = Math.round((nadir + 2) * 100) / 100;
      if (psa >= corte) return { corte, titulo: 'Compatible con recaída', color: C_ROJO, detalle: [`Corte para esta persona: ${corte} ng/mL (nadir más 2).`, 'Confirmar con otra muestra y referir.', 'PET con PSMA si está disponible.'] };
      return { corte, titulo: 'No cumple recaída', color: v.dos ? C_AMBAR : C_VERDE, detalle: [`Corte para esta persona: ${corte} ng/mL (nadir más 2).`, 'Un PSA bajo pero medible es normal: queda próstata.', v.dos ? 'Va en aumento: repetir antes y avisar a radiooncología.' : 'Puede subir un poco y bajar solo: importa la tendencia.'] };
    },
    format: r => formatear(r, 'Revisión de 2025. No sirve para quien sigue en vigilancia activa ni para quien recibe terapia hormonal: en ese caso, un PSA bajo puede deberse al fármaco.')
  },
  {
    key: 'proMasa',
    title: 'Masa renal: vigilar, tratar o biopsia',
    accent: '#7a3b52',
    subtitle: 'Hallazgo en ecografía o tomografía',
    incompleteMsg: 'Elige qué es. Si es sólida o Bosniak III o IV, anota tamaño y estado general.',
    fields: [
      { name: 'tipo', id: 'proMasaTipo', label: '¿Qué es?', type: 'select', options: ops([['', 'Elegir'], ['nose', 'Aún sin estudio con contraste'], ['b2', 'Quiste Bosniak I o II'], ['b2f', 'Quiste Bosniak IIF'], ['b3', 'Quiste Bosniak III'], ['b4', 'Quiste Bosniak IV'], ['sol', 'Masa sólida que capta contraste']]) },
      { name: 'cm', id: 'proMasaCm', required: false, label: 'Tamaño (cm)', type: 'number', min: 0.1, max: 30, step: 0.1, placeholder: 'p. ej. 2.8', row: 'a' },
      { name: 'crece', id: 'proMasaCrece', required: false, label: 'Crecimiento (mm al año)', type: 'number', min: 0, max: 100, step: 1, placeholder: 'opcional', row: 'a' },
      { name: 'edad', id: 'proMasaEdad', required: false, label: 'Edad', type: 'number', min: 18, max: 110, step: 1, placeholder: 'p. ej. 68', row: 'b' },
      { name: 'frag', id: 'proMasaFrag', label: 'Estado general', type: 'select', options: ops([['', 'Elegir'], ['no', 'Puede operarse'], ['si', 'Frágil o con poca vida esperada']]), row: 'b' },
      { name: 'dif', id: 'proMasaDif', label: 'Fiebre, otro cáncer conocido o muchos ganglios', type: 'checkbox' },
      { name: 'gen', id: 'proMasaGen', label: 'Varias masas, ambos riñones o familiares con cáncer renal', type: 'checkbox' },
      { name: 'unico', id: 'proMasaUnico', label: 'Riñón único o filtrado bajo', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.tipo) return null;
      if (v.tipo === 'nose') return { titulo: 'Falta caracterizarla', color: C_AZUL, detalle: ['Tomografía sin y con contraste, en varias fases, o resonancia.', 'Excepción: un quiste homogéneo, de pared fina y lisa, de -9 a 20 unidades, ya se considera benigno.'] };
      if (v.tipo === 'b2') return { titulo: 'Benigno: no necesita seguimiento', color: C_VERDE, detalle: ['Explicarlo y no repetir ecografías por este quiste.'] };
      if (v.tipo === 'b2f') return { titulo: 'Seguir con imagen', color: C_AMBAR, detalle: ['La mayoría es benigna. Se vigila que no aparezcan nódulos ni paredes gruesas.', 'Urología define los intervalos.'] };
      const cm = num(v.cm), crece = num(v.crece), edad = num(v.edad);
      if (cm == null || !v.frag) return null;
      if (cm <= 0 || cm > 30) return revisa('Revisa el tamaño', 'Va en centímetros.');
      const fragil = v.frag === 'si';
      const extra = [];
      if ((edad != null && edad < 50) || v.gen) extra.push('Referir a genética: hay datos de forma hereditaria.');
      if (v.unico) extra.push('Riñón único o filtrado bajo: conservar todo el riñón posible.');
      if (v.tipo === 'b3' || v.tipo === 'b4') {
        const m = v.tipo === 'b3' ? 'Cerca de la mitad es maligna.' : 'Cerca de 90 % es maligno.';
        if (cm < 2 && fragil) return { titulo: 'Vigilar es una opción', color: C_AMBAR, detalle: [m, 'Mide menos de 2 cm y el riesgo de operar es alto.', ...extra] };
        return { titulo: 'Urología: lo habitual es operar', color: C_ROJO, detalle: [m, ...extra] };
      }
      if (v.dif) return { titulo: 'Biopsia antes de decidir', color: C_AMBAR, detalle: ['Puede ser absceso, linfoma o metástasis: cambia todo el tratamiento.', 'Si hay fiebre, buscar infección primero.', ...extra] };
      if (cm > 4) return { titulo: cm > 7 ? 'Urología pronto: T2 por tamaño' : 'Urología pronto: T1b', color: C_ROJO, detalle: ['Tomografía de tórax.', cm > 7 ? 'Lo habitual es quitar el riñón completo.' : 'Nefrectomía parcial si es posible.', ...(fragil ? ['Frágil: decidir con el paciente si la cirugía le conviene.'] : []), ...extra] };
      if (crece != null && crece > 5) return { titulo: 'Crece rápido: tratar', color: C_ROJO, detalle: ['Más de 5 mm al año es motivo para dejar de vigilar.', !fragil ? 'Nefrectomía parcial de preferencia.' : cm < 3 ? 'Ablación, con biopsia antes.' : 'Frágil y con más de 3 cm: decidir con urología entre ablación, cirugía parcial o solo control de síntomas.', ...extra] };
      if (fragil) return { titulo: 'Vigilar', color: C_VERDE, detalle: ['Imagen cada 3 a 6 meses el primer año; después, cada 6 a 12.', cm > 3 ? 'Ya pasa de 3 cm: la guía americana propone hablar de tratamiento. Los estudios vigilaron hasta 4 cm.' : 'Si crece y no puede operarse: ablación, con biopsia antes.', 'De 1 a 2 % da metástasis durante la vigilancia.', ...extra] };
      if (cm < 2) return { titulo: 'Vigilar o tratar: las dos son válidas', color: C_AZUL, detalle: ['Menor de 2 cm: muchas son benignas o crecen lento.', 'Si se vigila: imagen cada 3 a 6 meses el primer año.', 'Si se trata: nefrectomía parcial.', ...extra] };
      return { titulo: 'Urología: nefrectomía parcial', color: C_AMBAR, detalle: ['T1a: se quita la masa y se conserva el riñón.', 'De 20 a 30 % resulta benigna: la biopsia es una opción si cambia la decisión.', ...extra] };
    },
    format: r => formatear(r, 'Revisión de 2025, SEOM 2022 y metaanálisis de Bosniak 2019. Orienta la referencia: la decisión es de urología con el paciente. No incluye masas con grasa visible (angiomiolipoma).')
  },
  {
    key: 'proImdc',
    title: 'IMDC en cáncer renal metastásico',
    accent: '#5a4b7a',
    subtitle: 'Antes del primer tratamiento sistémico',
    fields: [
      { name: 'ok', id: 'proImdcOk', label: 'Karnofsky', type: 'select', options: ops([['', 'Elegir'], ['80', '80 o más: hace su vida, con algún síntoma'], ['70', 'Menos de 80: no puede trabajar']]) },
      { name: 't', id: 'proImdcT', label: 'Del diagnóstico al tratamiento', type: 'select', options: ops([['', 'Elegir'], ['m', 'Menos de 1 año'], ['M', '1 año o más']]) },
      { name: 'hb', id: 'proImdcHb', label: 'Hemoglobina baja para su sexo', type: 'checkbox' },
      { name: 'neu', id: 'proImdcNeu', label: 'Neutrófilos por arriba de lo normal', type: 'checkbox' },
      { name: 'plq', id: 'proImdcPlq', label: 'Plaquetas por arriba de lo normal', type: 'checkbox' },
      { name: 'ca', id: 'proImdcCa', label: 'Calcio (mg/dL)', type: 'number', min: 4, max: 20, step: 0.1, placeholder: 'p. ej. 10.1', row: 'a' },
      { name: 'alb', id: 'proImdcAlb', label: 'Albúmina (g/dL)', type: 'number', min: 1, max: 6, step: 0.1, placeholder: 'p. ej. 3.2', row: 'a' },
      { name: 'lim', id: 'proImdcLim', required: false, label: 'Límite alto de calcio de tu laboratorio', type: 'number', min: 9, max: 12, step: 0.1, placeholder: '10.2 si se deja vacío' }
    ],
    compute: v => {
      const ca = num(v.ca), alb = num(v.alb), lim = num(v.lim) ?? 10.2;
      if (!v.ok || !v.t || ca == null || alb == null) return null;
      if (ca < 4 || ca > 20 || alb < 1 || alb > 6) return revisa('Revisa calcio y albúmina', 'Calcio en mg/dL y albúmina en g/dL.');
      const cor = Math.round((ca + 0.8 * (4 - alb)) * 10) / 10;
      const p = [];
      if (v.ok === '70') p.push('Karnofsky');
      if (v.t === 'm') p.push('menos de 1 año');
      if (v.hb) p.push('hemoglobina');
      if (v.neu) p.push('neutrófilos');
      if (v.plq) p.push('plaquetas');
      if (cor > lim) p.push('calcio');
      const n = p.length;
      const g = n === 0 ? ['favorable', C_VERDE, 'Inmunoterapia con inhibidor de tirosina cinasa. Con poca enfermedad y sin síntomas, a veces se vigila primero.', '75 %'] : n <= 2 ? ['intermedio', C_AMBAR, 'Ipilimumab con nivolumab, o inmunoterapia con inhibidor de tirosina cinasa.', '53 %'] : ['malo', C_ROJO, 'Ipilimumab con nivolumab, o inmunoterapia con inhibidor de tirosina cinasa. Cuidados paliativos desde el inicio.', '7 %'];
      return { n, cor, titulo: `${n} ${n === 1 ? 'punto' : 'puntos'}: riesgo ${g[0]}`, color: g[1], detalle: [n ? 'Suman: ' + p.join(', ') + '.' : 'Ningún factor.', `Calcio corregido: ${cor.toFixed(1)} mg/dL.`, g[2], `Vivos a 2 años en la serie original: ${g[3]}. Hoy es mejor.`, ...(cor >= 12 ? ['Calcio alto que requiere tratamiento hoy.'] : []), ...(n ? ['Con riesgo intermedio o malo, quitar el riñón antes del fármaco no es obligado.'] : [])] };
    },
    format: r => formatear(r, 'SEOM 2022 y JAMA 2024. Se hizo con carcinoma renal metastásico y antes de la inmunoterapia: ordena el riesgo, no predice a una persona.')
  }
];

export default { calculators };
