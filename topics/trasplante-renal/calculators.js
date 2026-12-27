// topics/trasplante-renal/calculators.js - Referencia, creatinina que sube, interacciones, virus BK y vacunas.
// Números: ver bibliografia[] de content.js.
//   txrReferir: [2]. txrCreatinina: causas por tiempo de [1, 3, 9, 10]; el corte de 20 % o 0.3 mg/dL es orientación propia.
//   txrInteraccion: [17] para antimicrobianos, [19] macrólidos, [18] nirmatrelvir, [1] azatioprina, AINE y simvastatina.
//   txrBk: [3]. txrVacuna: [1, 2, 8].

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

// Interacciones. Clases del fármaco nuevo sobre los inmunosupresores que pasan por CYP3A.
const NOMBRE = { tac: 'tacrolimus', csa: 'ciclosporina', mtor: 'sirolimus o everolimus', mmf: 'micofenolato', aza: 'azatioprina' };
const NIVEL = 'Medir el nivel antes y seguido después. Repetir al suspender el fármaco nuevo.';
const EQUIPO = 'La dosis la ajusta el equipo de trasplante.';
const sube = (d, color = C_ROJO) => ({ dir: 'sube el nivel', color, d });
const baja = d => ({ dir: 'baja el nivel', color: C_ROJO, d });
const suma = (dir, d, color = C_AMBAR) => ({ dir, color, d });
const REN = 'Vigilar creatinina y potasio. Buscar otra opción si el filtrado ya está bajo.';
const CYP = {
  macro: () => sube(['Evitar. Preferir azitromicina, si el cuadro lo permite.', 'Si es indispensable, suele requerir bajar la dosis de 35 a 50 %, con nivel diario.']),
  azi: () => suma('interacción pequeña', ['Es el macrólido preferido.', 'Hay casos aislados de nivel alto: medirlo durante el tratamiento.'], C_VERDE),
  vori: i => sube(i === 'mtor' ? ['Puede subir el nivel hasta 10 veces.', 'Evitar la combinación, o usarla solo con un protocolo del centro.'] : [i === 'tac' ? 'Suele requerir bajar el tacrolimus a cerca de un tercio de la dosis.' : 'Suele requerir bajar la ciclosporina: a la mitad con voriconazol, a tres cuartos con posaconazol.', 'Ajustar desde el primer día, no cuando ya hay toxicidad.']),
  flu: i => sube([i === 'mtor' ? 'Suele requerir bajar la dosis.' : 'Depende de la dosis: con 400 mg al día suele requerir bajar cerca de un tercio.', ...(i === 'tac' ? ['El tacrolimus sube aun con 100 a 200 mg al día.'] : [])], C_AMBAR),
  rifa: () => baja(['Riesgo de rechazo. Evitar si hay otra opción.', 'Si no la hay, puede requerir el doble de la dosis o más, con nivel diario.', 'Al terminar la rifampicina, bajar la dosis con niveles.', 'También acorta el efecto de la prednisona.']),
  induc: () => baja(['Riesgo de rechazo.', 'Hierba de San Juan: suspenderla. Fenitoína: pedir a neurología una opción que no interactúe.']),
  rito: i => sube([...(i === 'tac' ? ['En un estudio se suspendió el tacrolimus 12 horas antes de la primera dosis.', 'Se reinició 48 horas después de terminar: con 20 a 25 % de la dosis previa, y otro tanto cada día.'] : ['No hay una pauta estudiada para este fármaco en las fuentes usadas.']), 'No recetarlo sin hablar antes con el centro. Preguntar por otro antiviral.']),
  dilt: () => sube(['Si el objetivo es la presión, preferir amlodipino.', 'Si es indispensable, ajustar con niveles.'], C_AMBAR)
};
const RINON = {
  aine: () => suma('suma daño renal', ['Evitar los AINE en el trasplantado.', 'Dolor: paracetamol. Gota: preferir prednisona corta. La colchicina puede acumularse con ciclosporina o con filtrado bajo.'], C_ROJO),
  amino: () => suma('suma daño renal', ['Evitar si hay otra opción.', REN]),
  anfo: () => suma('suma daño renal', ['Si es indispensable, preferir la forma lipídica.', REN]),
  tmp: i => suma(i === 'mmf' || i === 'aza' ? 'suma daño a la médula ósea' : 'suma daño renal', ['La dosis de profilaxis se usa de rutina.', 'La dosis alta exige vigilar creatinina, potasio y biometría.'])
};
const buscar = (i, f) => {
  const cyp = i === 'tac' || i === 'csa' || i === 'mtor';
  if (f === 'alo') return i === 'aza' ? suma('puede destruir la médula ósea', ['No combinar alopurinol ni febuxostat con azatioprina.', 'Comentar con el centro: cambiar la azatioprina o elegir otro tratamiento de la gota.'], C_ROJO) : null;
  if (f === 'aine') return RINON.aine();
  if (f === 'tmp') return i === 'mtor' ? null : RINON.tmp(i);
  if (f === 'amino' || f === 'anfo') return i === 'tac' || i === 'csa' ? RINON[f]() : null;
  if (f === 'simva') return i === 'csa' ? suma('sube la estatina: riesgo de daño muscular', ['No usar simvastatina de 40 mg o más.', 'Preferir pravastatina o fluvastatina.'], C_ROJO) : null;
  if (i === 'mmf') {
    if (f === 'rifa') return baja(['Baja el micofenolato activo. Evitar si hay otra opción.']);
    if (f === 'cipro') return suma('puede bajar el nivel', ['Efecto por la flora intestinal. Tratamiento corto y vigilar creatinina.']);
    return null;
  }
  if (!cyp) return null;
  if (f === 'cipro') return i === 'mtor' ? null : suma('puede subir un poco el nivel', ['No suele requerir ajuste. Considerar medir el nivel.'], C_VERDE);
  return CYP[f] ? CYP[f](i) : null;
};

const VIVAS = { srp: 'triple viral', vari: 'varicela', fa: 'fiebre amarilla', bcg: 'BCG' };

export const calculators = [
  {
    key: 'txrReferir',
    title: '¿Refiero a trasplante?',
    accent: '#7a4a5e',
    subtitle: 'Persona con enfermedad renal avanzada',
    fields: [
      { name: 'tfg', id: 'txrReferirTfg', label: 'Filtrado (mL/min/1.73 m²)', type: 'number', min: 1, max: 150, step: 1, placeholder: 'p. ej. 22', row: 'a' },
      { name: 'dia', id: 'txrReferirDia', label: '¿Está en diálisis?', type: 'select', options: ops([['', 'Elegir'], ['no', 'No'], ['si', 'Sí, estable'], ['ines', 'Sí, aún inestable o podría recuperarse']]), row: 'a' },
      { name: 'grave', id: 'txrReferirGrave', label: 'Enfermedad que suele impedir el trasplante de solo riñón', type: 'select', options: ops([['', 'Elegir'], ['no', 'Ninguna'], ['cir', 'Cirrosis descompensada'], ['pul', 'Enfermedad pulmonar grave e irreversible'], ['car', 'Cardiopatía grave, sin corrección posible'], ['neu', 'Enfermedad neurodegenerativa progresiva'], ['mie', 'Mieloma o amiloidosis AL sin control']]) },
      { name: 'inf', id: 'txrReferirInf', label: 'Infección activa sin tratar', type: 'checkbox' },
      { name: 'can', id: 'txrReferirCan', label: 'Cáncer activo', type: 'checkbox' },
      { name: 'cor', id: 'txrReferirCor', label: 'Angina, arritmia o insuficiencia cardiaca con síntomas, sin valorar', type: 'checkbox' },
      { name: 'evc', id: 'txrReferirEvc', label: 'Evento cerebral reciente', type: 'checkbox' },
      { name: 'adh', id: 'txrReferirAdh', label: 'Consumo de sustancias, trastorno psiquiátrico inestable o abandono del tratamiento', type: 'checkbox' }
    ],
    compute: v => {
      const t = num(v.tfg);
      if (!v.dia || !v.grave) return null;
      if (v.dia === 'no' && t == null) return null;
      if (v.dia === 'no' && (t <= 0 || t > 200)) return revisa('Revisa el filtrado', 'Va en mL/min/1.73 m².');
      const p = [];
      if (v.inf) p.push('Infección activa: tratarla.');
      if (v.can) p.push('Cáncer activo: tratarlo. La espera después depende del tipo y la etapa.');
      if (v.cor) p.push('Corazón con síntomas: valoración por cardiología.');
      if (v.evc) p.push('Evento cerebral reciente: esperar a que se estabilice.');
      if (v.adh) p.push('Apoyo psicológico, psiquiátrico o de adicciones, y volver a valorar.');
      if (v.dia === 'no' && t >= 30) return { titulo: 'Todavía no se refiere a trasplante', color: C_AZUL, detalle: ['El punto de partida es un filtrado menor de 30.', 'Antes, si avanza rápido y se prevé diálisis en 6 a 12 meses.', 'Mientras: frenar el daño y completar vacunas.'] };
      if (v.grave !== 'no') {
        const d = { cir: 'Cirrosis descompensada: valorar trasplante combinado de hígado y riñón.', mie: 'Mieloma o amiloidosis: volver a valorar si se logra una remisión estable.' }[v.grave];
        return { titulo: 'No referir a trasplante de solo riñón por ahora', color: C_ROJO, detalle: [d || 'Con esta enfermedad, KDIGO recomienda no referir.', 'Anotar el motivo y explicárselo al paciente. Tiene derecho a una segunda opinión.', 'Hablar de las otras opciones: diálisis o manejo conservador.'] };
      }
      if (p.length) return { titulo: 'Resolver esto y referir', color: C_AMBAR, detalle: [...p, 'Son motivos para aplazar, no para descartar.', 'Avisar desde ahora al centro ayuda a no perder tiempo.'] };
      if (v.dia === 'ines') return { titulo: 'Esperar a que esté estable y referir', color: C_AMBAR, detalle: ['Se refiere cuando la falla renal se considera irreversible.', 'Fijar una fecha para volver a valorarlo.'] };
      if (v.dia === 'si') return { titulo: 'Referir ahora', color: C_VERDE, detalle: ['Ya está en diálisis: no hay nada que ganar con esperar.', 'Preguntar por donadores vivos.', 'La edad, la obesidad, el VIH controlado o la hepatitis C no lo descartan por sí solos.'] };
      return { titulo: 'Referir ahora', color: C_VERDE, detalle: ['El estudio debe empezar de 6 a 12 meses antes de la diálisis prevista.', 'Preguntar por donadores vivos: es la mejor opción.', ...(t < 10 ? ['Filtrado menor de 10: ya está en el rango para operarse sin pasar por diálisis.'] : ['La cirugía sin diálisis previa se recomienda con menos de 10, o antes si hay síntomas.'])] };
    },
    format: r => formatear(r, 'KDIGO 2020 para el candidato a trasplante. Es una orientación: la decisión final es del centro de trasplante. No cubre todas las enfermedades posibles.')
  },
  {
    key: 'txrCreatinina',
    title: 'Creatinina que sube en el trasplantado',
    accent: '#8c2e3a',
    subtitle: 'Qué buscar primero',
    fields: [
      { name: 'bas', id: 'txrCreatininaBas', label: 'Creatinina basal (mg/dL)', type: 'number', min: 0.3, max: 15, step: 0.1, placeholder: 'p. ej. 1.2', row: 'a' },
      { name: 'act', id: 'txrCreatininaAct', label: 'Creatinina actual (mg/dL)', type: 'number', min: 0.3, max: 25, step: 0.1, placeholder: 'p. ej. 1.7', row: 'a' },
      { name: 'tie', id: 'txrCreatininaTie', label: 'Tiempo desde el trasplante', type: 'select', options: ops([['', 'Elegir'], ['sem', 'Menos de 1 mes'], ['mes', 'De 1 a 12 meses'], ['ano', 'Más de 1 año']]) },
      { name: 'anu', id: 'txrCreatininaAnu', label: 'Dejó de orinar o dolor intenso sobre el injerto', type: 'checkbox' },
      { name: 'fie', id: 'txrCreatininaFie', label: 'Fiebre', type: 'checkbox' },
      { name: 'vol', id: 'txrCreatininaVol', label: 'Diarrea, vómito o poca ingesta', type: 'checkbox' },
      { name: 'far', id: 'txrCreatininaFar', label: 'Fármaco nuevo, AINE o temblor', type: 'checkbox' },
      { name: 'olv', id: 'txrCreatininaOlv', label: 'Olvidó dosis del inmunosupresor', type: 'checkbox' },
      { name: 'pre', id: 'txrCreatininaPre', label: 'Presión difícil o edema nuevo', type: 'checkbox' },
      { name: 'pro', id: 'txrCreatininaPro', label: 'Proteína nueva en orina', type: 'checkbox' }
    ],
    compute: v => {
      const b = num(v.bas), a = num(v.act);
      if (b == null || a == null || !v.tie) return null;
      if (b < 0.2 || b > 20 || a < 0.2 || a > 40) return revisa('Revisa la creatinina', 'Va en mg/dL. Si la tienes en µmol/L, divídela entre 88.4.');
      const dif = Math.round((a - b) * 100) / 100, pc = Math.round((a - b) / b * 100);
      const cab = dif > 0 ? `Aumento de ${dif} mg/dL (${pc} %).` : 'No hay aumento sobre su basal.';
      if (v.anu) return { titulo: 'Urgencia: Doppler del injerto ahora', color: C_ROJO, detalle: [cab, 'Descartar trombosis, obstrucción y fuga de orina.', 'Llamar al cirujano y al equipo de trasplante. Medir potasio.'] };
      const x = [];
      if (v.vol) x.push('Reponer volumen y medir el nivel: la diarrea también puede cambiarlo.');
      if (v.far) x.push('Nivel de tacrolimus o ciclosporina hoy. Suspender AINE y revisar interacciones.');
      if (v.olv) x.push('Dosis olvidadas: el rechazo sube en la lista.');
      if (v.fie) x.push('Cultivos, orina y citomegalovirus. La pielonefritis del injerto puede no doler.');
      if (v.pre) x.push('Doppler: buscar estenosis de la arteria del injerto.');
      if (v.pro) x.push('Proteína nueva y sostenida: valorar biopsia aunque la creatinina suba poco.');
      const sube = dif >= 0.3 || pc >= 20;
      if (!sube) return x.length ? { titulo: 'Aumento pequeño, pero hay datos que atender', color: C_AMBAR, detalle: [cab, ...x, 'Repetir la creatinina en pocos días y avisar al centro.'] } : { titulo: 'Sin aumento claro', color: C_VERDE, detalle: [cab, ...(dif > 0 ? ['Repetir en pocos días: la tendencia importa más que un valor.'] : ['Seguir su vigilancia habitual.'])] };
      const cau = { sem: 'Primer mes: función retardada, rechazo, obstrucción, fuga de orina y trombosis.', mes: 'De 1 a 12 meses: rechazo, tacrolimus alto, virus BK, estenosis de la arteria y uréter estrecho.', ano: 'Más de 1 año: rechazo tardío o crónico, toxicidad del tacrolimus, dosis olvidadas y regreso de la enfermedad original.' }[v.tie];
      return { titulo: 'Se estudia hoy, con el equipo de trasplante', color: C_ROJO, detalle: [cab, cau, ...x, 'Para todos: volumen, nivel del fármaco, orina, virus BK y ecografía con Doppler.', 'Si persiste sin explicación: biopsia. No dar esteroides a ciegas.'] };
    },
    format: r => formatear(r, 'Guía británica 2017, consenso BK 2024 y revisiones de 2015 y 2025. El corte de 0.3 mg/dL o 20 % es una orientación propia: todo aumento sin explicación merece una llamada al centro.')
  },
  {
    key: 'txrInteraccion',
    title: 'Interacción con un fármaco nuevo',
    accent: '#4b5a8a',
    subtitle: 'Antes de recetar a un trasplantado',
    fields: [
      { name: 'inm', id: 'txrInteraccionInm', label: 'Inmunosupresor que toma', type: 'select', options: ops([['', 'Elegir'], ['tac', 'Tacrolimus'], ['csa', 'Ciclosporina'], ['mtor', 'Sirolimus o everolimus'], ['mmf', 'Micofenolato'], ['aza', 'Azatioprina']]) },
      { name: 'far', id: 'txrInteraccionFar', label: 'Fármaco que quieres agregar', type: 'select', options: ops([['', 'Elegir'], ['macro', 'Claritromicina o eritromicina'], ['azi', 'Azitromicina'], ['cipro', 'Ciprofloxacino'], ['amino', 'Amikacina o gentamicina'], ['tmp', 'Trimetoprima con sulfametoxazol'], ['rifa', 'Rifampicina'], ['vori', 'Voriconazol o posaconazol'], ['flu', 'Fluconazol'], ['anfo', 'Anfotericina B'], ['rito', 'Nirmatrelvir con ritonavir'], ['dilt', 'Diltiazem o verapamilo'], ['simva', 'Simvastatina'], ['induc', 'Fenitoína o hierba de San Juan'], ['aine', 'AINE'], ['alo', 'Alopurinol o febuxostat']]) }
    ],
    compute: v => {
      if (!v.inm || !v.far) return null;
      const r = buscar(v.inm, v.far), n = NOMBRE[v.inm];
      if (!r) return { titulo: 'Sin interacción mayor en las fuentes usadas', color: C_AZUL, detalle: [`Se revisó solo con ${n}.`, 'Repetir con cada inmunosupresor que toma: casi siempre son dos o tres.', 'Confirmar en un verificador de interacciones o con farmacia.'] };
      const mide = /nivel/.test(r.dir) && v.inm !== 'mmf';
      return { titulo: `Con ${n}: ${r.dir}`, color: r.color, detalle: [...r.d, ...(mide ? [NIVEL, ...(r.color === C_VERDE ? [] : [EQUIPO])] : []), 'Repetir con cada inmunosupresor que toma.'] };
    },
    format: r => formatear(r, 'Revisión de 2021, guía británica 2017, cohorte de macrólidos 2019 y un estudio pequeño de nirmatrelvir de 2025. Los porcentajes son un punto de partida: manda el nivel. La lista no incluye todos los fármacos.')
  },
  {
    key: 'txrBk',
    title: 'Virus BK: qué hacer con la carga',
    accent: '#2f6f73',
    subtitle: 'Adulto con trasplante renal, muestra de plasma',
    fields: [
      { name: 'cv', id: 'txrBkCv', label: 'Carga en plasma (copias/mL)', type: 'number', min: 0, max: 1000000000, step: 1, placeholder: 'p. ej. 4500' },
      { name: 'rep', id: 'txrBkRep', label: '¿Hubo una muestra previa, 2 a 3 semanas antes?', type: 'select', options: ops([['', 'Elegir'], ['no', 'No, es la primera'], ['alta', 'Sí, también de más de 1,000'], ['baja', 'Sí, de 1,000 o menos']]) },
      { name: 'bio', id: 'txrBkBio', label: 'Biopsia con nefropatía por virus BK', type: 'checkbox' },
      { name: 'rec', id: 'txrBkRec', label: 'Rechazo activo o riesgo inmunológico alto', type: 'checkbox' },
      { name: 'cre', id: 'txrBkCre', label: 'Creatinina que sube, proteína o sangre en orina', type: 'checkbox' }
    ],
    compute: v => {
      const c = num(v.cv);
      if (c == null || !v.rep) return null;
      if (c < 0) return revisa('Revisa la carga', 'No puede ser un número negativo.');
      const ex = [];
      if (v.cre && !v.bio) ex.push('Con creatinina alta, proteína o sangre en orina: biopsia, también para descartar rechazo.');
      if (v.rec) ex.push('Rechazo o riesgo alto: no reducir por cuenta propia. Lo decide el centro.');
      const como = ['Dos caminos: micofenolato a la mitad, o tacrolimus de 25 a 50 % menos.', 'Repetir cada 2 a 4 semanas. A las 4 semanas debe bajar 10 veces.', 'No usar quinolonas, leflunomida ni cidofovir.'];
      if (v.bio) return { titulo: 'Reducir la inmunosupresión ya', color: C_ROJO, detalle: ['Nefropatía confirmada: no esperar la carga en plasma.', ...ex, ...como] };
      if (c > 10000) return { titulo: 'Reducir la inmunosupresión ya', color: C_ROJO, detalle: ['Más de 10,000 copias: nefropatía presunta. Basta una muestra.', ...ex, ...como] };
      if (c > 1000 && v.rep === 'alta') return { titulo: 'Carga sostenida: reducir la inmunosupresión', color: C_ROJO, detalle: ['Dos muestras de más de 1,000 copias: nefropatía probable.', ...ex, ...como] };
      if (c > 1000) return { titulo: 'Repetir en 2 a 3 semanas', color: C_AMBAR, detalle: ['De 1,000 a 10,000 copias, en una sola muestra.', 'Si sigue por arriba de 1,000: reducir la inmunosupresión.', 'Avisar desde hoy al centro y revisar el nivel de tacrolimus.', ...ex] };
      if (v.rep === 'alta') return { titulo: 'La carga va bajando', color: C_VERDE, detalle: ['Seguir cada 2 a 4 semanas hasta que desaparezca o se estabilice en menos de 1,000.', ...ex, 'Subir de nuevo la inmunosupresión es decisión del centro.'] };
      return { titulo: 'Seguir la búsqueda programada', color: C_VERDE, detalle: ['Cada mes hasta el mes 9; luego, cada 3 meses hasta los 2 años.', ...(c > 0 ? ['Se detecta en cantidad baja: vigilar la tendencia.'] : []), 'Tras tratar un rechazo: cada mes por 3 meses más.', ...ex] };
    },
    format: r => formatear(r, 'Segundo consenso internacional de virus BK, 2024. Comparar siempre cargas del mismo laboratorio. Si el resultado viene en UI/mL, usar los cortes de su laboratorio.')
  },
  {
    key: 'txrVacuna',
    title: '¿Puede recibir esta vacuna?',
    accent: '#5a6b2f',
    subtitle: 'Candidato o persona con trasplante renal',
    fields: [
      { name: 'vac', id: 'txrVacunaVac', label: 'Vacuna', type: 'select', options: ops([['', 'Elegir'], ['inf', 'Influenza inactivada'], ['neu', 'Neumococo'], ['hb', 'Hepatitis B'], ['zos', 'Zóster recombinante'], ['cov', 'COVID-19'], ['vph', 'Virus del papiloma humano'], ['srp', 'Triple viral'], ['vari', 'Varicela'], ['fa', 'Fiebre amarilla'], ['bcg', 'BCG']]) },
      { name: 'mom', id: 'txrVacunaMom', label: 'Momento', type: 'select', options: ops([['', 'Elegir'], ['antes', 'Antes del trasplante'], ['desp', 'Después del trasplante']]), row: 'a' },
      { name: 'mes', id: 'txrVacunaMes', label: 'Meses desde el trasplante', type: 'number', min: 0, max: 600, step: 1, placeholder: 'solo si ya se operó', row: 'a', required: false },
      { name: 'inm', id: 'txrVacunaInm', label: 'Ya toma inmunosupresores por otra enfermedad', type: 'checkbox' },
      { name: 'rec', id: 'txrVacunaRec', label: 'Rechazo tratado en los últimos 3 meses', type: 'checkbox' }
    ],
    compute: v => {
      if (!v.vac || !v.mom) return null;
      const viva = VIVAS[v.vac], m = num(v.mes);
      if (v.mom === 'antes') {
        if (viva && v.inm) return { titulo: 'Evitar por ahora', color: C_ROJO, detalle: ['Es una vacuna viva y ya toma inmunosupresores.', 'Medir anticuerpos y comentarlo con infectología y el centro.'] };
        if (viva) return { titulo: 'Este es el momento', color: C_VERDE, detalle: [`Es una vacuna viva (${viva}). Después del trasplante ya no se podrá.`, 'Dejar al menos 4 semanas antes de la cirugía.', 'Avisar al centro: durante ese tiempo no debe recibir el riñón.'] };
        return { titulo: 'Aplicar ya', color: C_VERDE, detalle: ['Antes del trasplante responde mejor.', 'Un esquema incompleto no debe retrasar la cirugía.', ...(v.vac === 'hb' ? ['Medir anticuerpos: meta de 10 mUI/mL o más.'] : [])] };
      }
      if (viva) return { titulo: 'No aplicar', color: C_ROJO, detalle: [`Vacuna viva (${viva}): contraindicada después del trasplante.`, 'Vacunar a quienes viven con el paciente.', 'Si hubo contacto con sarampión o varicela y no es inmune: llamar hoy al centro.'] };
      if (m == null) return { titulo: 'Faltan los meses desde el trasplante', color: C_AMBAR, detalle: ['Es una vacuna sin virus vivo y sí se puede usar.', 'El momento depende de los meses.'] };
      if (m < 0 || m > 720) return revisa('Revisa los meses', 'Se espera un número entre 0 y 720.');
      if (v.vac === 'inf' && m >= 1) return { titulo: 'Aplicar', color: C_VERDE, detalle: ['Influenza: desde el primer mes si es temporada.', ...(m < 3 || v.rec ? ['La respuesta puede ser menor, pero protege más que no vacunar.'] : []), 'Repetir cada año.'] };
      if (m < 3 || v.rec) return { titulo: 'Esperar un poco', color: C_AMBAR, detalle: [v.rec ? 'Tras tratar un rechazo conviene esperar de 3 a 6 meses.' : 'Aplicarla entre los 3 y los 6 meses, con menos inmunosupresión.', 'No es peligrosa, pero responde peor.', 'Programar la fecha desde hoy.'] };
      return { titulo: 'Aplicar', color: C_VERDE, detalle: ['Es una vacuna sin virus vivo. No se ha demostrado que cause rechazo.', ...(m < 6 ? ['De 3 a 6 meses se puede; desde los 6 suele responder mejor.'] : []), ...(v.vac === 'hb' ? ['Medir anticuerpos cada año y reforzar si bajan de 10 mUI/mL.'] : []), ...(v.vac === 'neu' ? ['Esquema y refuerzos: ver el tema Vacunación del Adulto.'] : [])] };
    },
    format: r => formatear(r, 'KDIGO 2020, guía británica 2017 y revisión de 2023. Sigue también el esquema nacional vigente. No sustituye la valoración de alergias ni de otras contraindicaciones.')
  }
];

export default { calculators };
