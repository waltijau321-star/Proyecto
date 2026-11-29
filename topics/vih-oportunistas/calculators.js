// topics/vih-oportunistas/calculators.js - Las cinco herramientas del tema de VIH.
//   - regimenInicialVih: HHS, "What to Start" (12/09/2024), Tablas 6a y 6b, e infeccion aguda.
//   - profilaxisPrimariaVih: guia de oportunistas, Tabla 1 (16/09/2024), y capitulo de criptococo
//     (cribado de antigeno con CD4 <=100, AII).
//   - suspenderProfilaxisVih: guia de oportunistas, Tabla 3 (16/09/2024). Para reiniciar el
//     fluconazol, el capitulo de criptococo dice CD4 <=100 y la Tabla 3 dice <100: se usa el del
//     capitulo, el mas prudente, y se dice en pantalla.
//   - inicioTarOportunista: HHS, inicio del antirretroviral con oportunistas (25/09/2025) y
//     coinfeccion con tuberculosis (12/09/2024); capitulos de la guia de oportunistas.
//   - neumocistosis: capitulo de Pneumocystis (16/09/2024): gravedad, criterios de corticoide, dosis
//     de cotrimoxazol y pauta de prednisona.
// Texto sin acentos en los comentarios; todo el texto visible va acentuado.

const C_ROJO = '#8c3a34';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const falta = v => v === null || v === undefined;
const cd4Invalido = x => x < 0 || x > 3000;

/* ---------- 1. Regimen inicial ---------- */
export function regimenInicial(v) {
  const { cabPrep = 'no', hbv = 'neg', genoRT = 'disponible', cv = null, hla = 'pendiente' } = v;
  if (!falta(cv) && cv < 0) return { error: 'Revisa la carga viral.' };
  const preferidos = [], excluidos = [], alternativas = [], avisos = [];

  if (cabPrep === 'pendiente') {
    preferidos.push('Darunavir potenciado (con cobicistat o ritonavir) más tenofovir (alafenamida o disoproxilo) más emtricitabina o lamivudina (AIII), a la espera del genotipo de integrasa.');
    excluidos.push('Esquemas con inhibidor de la integrasa: con cabotegravir previo, primero el genotipo de integrasa.');
  } else if (cabPrep === 'conResistencia') {
    preferidos.push('Darunavir potenciado más dos análogos de nucleósidos, para evitar el inhibidor de la integrasa (BI).');
    excluidos.push('Esquemas con inhibidor de la integrasa mientras no los valore un experto en resistencias.');
    avisos.push('Con resistencia a la integrasa la guía no fija un esquema propio: consultar con un experto en resistencias.');
  } else {
    preferidos.push('Bictegravir/tenofovir alafenamida/emtricitabina (AI).');
    preferidos.push('Dolutegravir más tenofovir (alafenamida o disoproxilo) más emtricitabina o lamivudina (AI).');
    const motivos = [
      !falta(cv) && cv > 500000 && 'carga viral por encima de 500 000 copias/mL',
      hbv === 'pos' && 'coinfección por hepatitis B',
      hbv === 'pendiente' && 'serología de hepatitis B sin resultado',
      genoRT === 'pendiente' && 'genotipo de transcriptasa inversa sin resultado'
    ].filter(Boolean);
    if (motivos.length) excluidos.push('Dolutegravir/lamivudina: ' + motivos.join(', ') + '.');
    else if (falta(cv)) preferidos.push('Dolutegravir/lamivudina (AI), solo si se confirma una carga de 500 000 copias/mL o menos.');
    else preferidos.push('Dolutegravir/lamivudina (AI).');
  }

  if (hla === 'pos') excluidos.push('Abacavir: HLA-B*5701 positivo, no se prescribe.');
  if (cabPrep === 'no' || cabPrep === 'sinMutaciones') {
    if (hla !== 'pos') {
      if (hbv === 'pos') excluidos.push('Dolutegravir/abacavir/lamivudina: no se usa con hepatitis B sin un fármaco activo contra ella.');
      else if (hla === 'neg') alternativas.push('Dolutegravir/abacavir/lamivudina (BI) si hay que evitar el tenofovir; mejor evitar el abacavir con varios factores de riesgo cardiovascular o enfermedad cardiovascular.');
      else avisos.push('El abacavir solo se usa tras un HLA-B*5701 negativo (AI).');
    }
    alternativas.push('Darunavir potenciado más dos análogos (BI) para evitar el inhibidor de la integrasa; con abacavir y lamivudina, BII y solo si HLA-B*5701 es negativo.');
  }

  if (cabPrep === 'sinMutaciones') avisos.push('Con cabotegravir previo, estas opciones se apoyan en un genotipo de integrasa sin resistencia.');
  if (hbv === 'pos') avisos.push('Con hepatitis B el régimen debe incluir tenofovir (alafenamida o disoproxilo) con emtricitabina o lamivudina (AI).');
  if (hbv === 'pendiente') avisos.push('Mientras llega la serología, elegir un régimen activo contra el virus de la hepatitis B.');
  if (genoRT === 'pendiente') avisos.push('No retrasar el inicio esperando las resistencias; ajustar cuando lleguen (AIII).');
  return { preferidos, excluidos, alternativas, avisos };
}

/* ---------- 2. Profilaxis primaria ---------- */
export function profilaxisPrimaria(v) {
  const { cd4, situacion = 'inicio', toxo = 'pendiente', ltbi = 'pendiente', contacto = false, histo = false, coccidio = false } = v;
  if (falta(cd4)) return null;
  if (cd4Invalido(cd4)) return { error: 'Revisa el recuento de CD4.' };
  const detectable = situacion !== 'suprimido';
  const sinTarEficaz = situacion === 'sin' || situacion === 'viremico' || situacion === 'sinOpcion';
  const nuevo = situacion === 'inicio' || situacion === 'sin';
  const dar = [], pedir = [], no = [];

  // Pneumocystis (Tabla 1)
  const pcpTexto = 'Pneumocystis: cotrimoxazol, 1 comprimido de doble dosis o simple al día (AI). Alternativas: doble dosis 3 veces por semana, atovacuona 1500 mg/día o dapsona con pirimetamina y leucovorina (BI); antes de la dapsona, G6PD. Si ya toma pirimetamina con sulfadiazina, no hace falta (AII).';
  if (cd4 < 100) dar.push(pcpTexto + ' Indicación: CD4 menor de 100 con cualquier carga (AIII).');
  else if (cd4 <= 200 && detectable) dar.push(pcpTexto + ' Indicación: CD4 de 100 a 200 con carga detectable (AI).');
  else if (cd4 <= 200) no.push('Pneumocystis: con 100 a 200 CD4 y carga indetectable la Tabla 1 no la pide.');
  else no.push('Pneumocystis: con más de 200 CD4 no está indicada.');

  // Toxoplasma
  if (toxo === 'pos' && cd4 < 100) dar.push('Toxoplasma: IgG positiva y CD4 menor de 100: cotrimoxazol de doble dosis diario (AII); ese mismo esquema cubre también Pneumocystis.');
  else if (toxo === 'pendiente' && cd4 < 200) pedir.push('IgG de Toxoplasma (BIII): con menos de 100 CD4 y positiva, profilaxis.');
  else if (toxo === 'neg' && cd4 < 100) no.push('Toxoplasma: IgG negativa, sin profilaxis; enseñar a evitar la exposición (BIII).');
  else if (toxo === 'pos') no.push('Toxoplasma: IgG positiva, pero la profilaxis empieza por debajo de 100 CD4.');

  // MAC
  if (cd4 < 50) {
    if (sinTarEficaz) dar.push('MAC: descartar antes la enfermedad diseminada (AI). Azitromicina 1200 mg semanales (AI), claritromicina 500 mg cada 12 h (AI) o azitromicina 600 mg 2 veces por semana (BIII).');
    else if (situacion === 'inicio') no.push('MAC: no se recomienda si el antirretroviral se inicia de inmediato (AII).');
    else no.push('MAC: con tratamiento supresor no hace falta.');
  }

  // Criptococo: cribado, no profilaxis
  if (cd4 <= 100 && nuevo) pedir.push('Antígeno criptocócico en suero (AII), sobre todo con 50 CD4 o menos: es cribado; si es positivo, estudiar el LCR (BIII). Sin antígeno positivo no se recomienda fluconazol primario en Estados Unidos (BII).');

  // Tuberculosis latente: no depende del CD4
  if (contacto) dar.push('Tuberculosis latente: contacto estrecho con una persona contagiosa: tratar sea cual sea la prueba y el CD4 (AII), tras descartar enfermedad activa.');
  else if (ltbi === 'positiva') dar.push('Tuberculosis latente: descartar enfermedad activa y, sin tratamiento previo, tratarla (AI). Elegir 3HP, 3HR, isoniazida, 4R o 1HP según el antirretroviral y las interacciones.');
  else if (ltbi === 'pendiente') pedir.push('Tuberculina o IGRA.');
  else if (cd4 < 200) pedir.push('Prueba de tuberculosis negativa con menos de 200 CD4: repetirla cuando suban a 200 o más con el antirretroviral.');
  else no.push('Tuberculosis latente: prueba negativa y sin contacto, sin tratamiento.');

  // Micosis endemicas
  if (histo) (cd4 <= 150 ? dar : no).push(cd4 <= 150
    ? 'Histoplasma: alto riesgo y CD4 de 150 o menos: itraconazol 200 mg/día (BI).'
    : 'Histoplasma: la profilaxis empieza con 150 CD4 o menos.');
  if (coccidio) (cd4 < 250 ? dar : no).push(cd4 < 250
    ? 'Coccidioides: serología nueva positiva en zona endémica con menos de 250 CD4: fluconazol 400 mg/día (BIII).'
    : 'Coccidioides: la profilaxis es para CD4 menores de 250.');

  return { cd4, dar, pedir, no };
}

/* ---------- 3. Suspender profilaxis ---------- */
const REINICIO = {
  pcp: 'Reiniciar con CD4 menor de 100 con cualquier carga, o de 100 a 200 con carga detectable (AIII).',
  toxo1: 'Reiniciar con CD4 menor de 100, o de 100 a 200 con carga detectable (AIII).',
  toxo2: 'Reiniciar si el CD4 baja de 200 (AIII).',
  cripto: 'Reiniciar si el CD4 baja a 100 o menos (AIII, capítulo de criptococo; la Tabla 3 de la misma guía pone el corte en menos de 100).',
  mac1: 'Reiniciar con CD4 menor de 50 sin un régimen plenamente supresor (AIII).',
  mac2: 'Reiniciar si no es posible un régimen plenamente supresor y el CD4 se mantiene por debajo de 100 (BIII).',
  cmv: 'Reiniciar con CD4 menor de 100 (AIII).',
  candida: 'La Tabla 3 no fija un criterio de reinicio.'
};

export function suspenderProfilaxis(v) {
  const { tipo = 'pcp_primaria', cd4, indetectable = 'no', completado = false, sinSintomas = false, supresor = false, episodio = 'bajo' } = v;
  if (falta(cd4)) return null;
  if (cd4Invalido(cd4)) return { error: 'Revisa el recuento de CD4.' };
  const meses = falta(v.mesesCd4) ? 0 : v.mesesCd4;
  const mesesInd = indetectable === 'si' ? (falta(v.mesesIndet) ? 0 : v.mesesIndet) : 0;
  const mesesTto = falta(v.mesesTto) ? 0 : v.mesesTto;
  const si = (texto, reiniciar) => ({ decision: 'si', texto, reiniciar });
  const plantear = (texto, reiniciar) => ({ decision: 'plantear', texto, reiniciar });
  const no = (faltan, reiniciar) => ({ decision: 'no', texto: 'Mantener. Falta: ' + faltan.join('; ') + '.', reiniciar });

  if (tipo === 'pcp_primaria' || tipo === 'pcp_secundaria') {
    const sec = tipo === 'pcp_secundaria';
    if (sec && episodio === 'alto_tar') return { decision: 'siempre', texto: 'La neumocistosis ocurrió con más de 200 CD4 ya en tratamiento: profilaxis de por vida, aunque el CD4 suba (BIII).', reiniciar: '' };
    if (sec && episodio === 'alto_sin') {
      return mesesInd >= 3
        ? plantear('El episodio ocurrió con más de 200 CD4 sin tratamiento y la carga lleva 3 meses o más indetectable: puede plantearse suspender (CIII).', REINICIO.pcp)
        : no(['carga viral indetectable durante 3 a 6 meses'], REINICIO.pcp);
    }
    if (cd4 >= 200 && meses >= 3) return si(`CD4 de 200 o más durante al menos 3 meses con el antirretroviral: suspender (${sec ? 'AII' : 'AI'}).`, REINICIO.pcp);
    if (cd4 >= 100 && mesesInd >= 3) return plantear('CD4 de 100 o más con carga indetectable de 3 a 6 meses como mínimo: puede plantearse suspender (BII).', REINICIO.pcp);
    const f = cd4 >= 200 ? ['3 meses seguidos con 200 CD4 o más'] : ['CD4 de 200 o más durante 3 meses'];
    if (cd4 >= 100) f.push('o carga indetectable de 3 a 6 meses');
    return no(f, REINICIO.pcp);
  }
  if (tipo === 'toxo_primaria') {
    if (cd4 > 200 && meses > 3 && indetectable === 'si') return si('CD4 de más de 200 durante más de 3 meses y carga indetectable: suspender (AI).', REINICIO.toxo1);
    if (cd4 >= 100 && mesesInd >= 3) return plantear('CD4 de 100 o más con carga indetectable de 3 a 6 meses como mínimo: puede plantearse suspender (BII).', REINICIO.toxo1);
    return no(['CD4 de más de 200 durante más de 3 meses con carga indetectable', 'o 100 a 200 con carga indetectable de 3 a 6 meses'], REINICIO.toxo1);
  }
  if (tipo === 'toxo_secundaria') {
    const f = [];
    if (!completado) f.push('tratamiento inicial completado');
    if (!sinSintomas) f.push('estar sin síntomas ni signos');
    if (!(cd4 > 200 && meses > 6)) f.push('CD4 de más de 200 durante más de 6 meses');
    return f.length ? no(f, REINICIO.toxo2) : si('Tratamiento completado, sin síntomas y CD4 de más de 200 durante más de 6 meses: suspender el mantenimiento (BI).', REINICIO.toxo2);
  }
  if (tipo === 'cripto') {
    const f = [];
    if (!completado) f.push('inducción y consolidación completadas');
    if (mesesTto < 12) f.push('al menos 1 año de antifúngico');
    if (!sinSintomas) f.push('estar sin síntomas de criptococosis');
    if (cd4 < 100) f.push('CD4 de 100 o más');
    if (indetectable !== 'si') f.push('carga viral suprimida');
    return f.length ? no(f, REINICIO.cripto) : si('Cumple todos los criterios: puede suspenderse el fluconazol de mantenimiento (BII).', REINICIO.cripto);
  }
  if (tipo === 'mac_primaria') {
    return supresor
      ? si('Si sigue un régimen antirretroviral plenamente supresor, suspender la profilaxis primaria (AI).', REINICIO.mac1)
      : no(['un régimen antirretroviral plenamente supresor en marcha'], REINICIO.mac1);
  }
  if (tipo === 'mac_secundaria') {
    const f = [];
    if (mesesTto < 12) f.push('12 meses o más de tratamiento');
    if (!sinSintomas) f.push('estar sin signos ni síntomas de MAC');
    if (!(cd4 > 100 && meses > 6)) f.push('CD4 de más de 100 durante más de 6 meses');
    return f.length ? no(f, REINICIO.mac2) : si('Cumple los criterios: suspender el tratamiento de MAC (AI).', REINICIO.mac2);
  }
  if (tipo === 'cmv') {
    const f = [];
    if (mesesTto < 3) f.push('al menos 3 a 6 meses de tratamiento anti-citomegalovirus');
    if (!sinSintomas) f.push('lesiones inactivas');
    if (!(cd4 > 100 && meses > 3)) f.push('CD4 de más de 100 durante más de 3 a 6 meses');
    return f.length ? no(f, REINICIO.cmv) : plantear('Puede suspenderse (AII), pero solo con el oftalmólogo, según la localización de las lesiones, la visión del otro ojo y la posibilidad de revisiones; después, fondo de ojo cada 3 meses (AIII).', REINICIO.cmv);
  }
  // candida
  return cd4 > 200
    ? si('Si se usó supresión de Candida, es razonable suspenderla con más de 200 CD4 (AIII).', REINICIO.candida)
    : no(['CD4 de más de 200'], REINICIO.candida);
}

/* ---------- 4. Cuando empezar el antirretroviral ---------- */
const INICIO = {
  pcp: { momento: 'En las 2 primeras semanas del diagnóstico, si es posible (AI).', detalle: 'La reconstitución inmune tras la neumocistosis es rara.' },
  tbm: { momento: 'Cuando la meningitis esté controlada y tras al menos 2 semanas de antituberculosos (AIII).', detalle: 'En la meningitis, empezar de inmediato puede aumentar el riesgo de reconstitución inmune grave.', color: C_ROJO },
  cripto_snc: { momento: 'Diferirlo 4 a 6 semanas desde el inicio del antifúngico (AI).', detalle: 'Conviene que el LCR sea estéril. En un ensayo, el inicio precoz subió la mortalidad a 6 meses del 30 al 45%.', color: C_ROJO },
  cripto_extra: { momento: 'Esperar 2 semanas de antifúngico (BIII).', detalle: 'Es criptococosis fuera del sistema nervioso central: descartarlo antes con punción lumbar si procede.', color: C_AMBAR },
  cmv: { momento: 'Como tarde 1 a 2 semanas tras empezar el tratamiento anti-citomegalovirus (CIII).', detalle: 'En la enfermedad neurológica, no retrasarlo más de 2 semanas (CIII).' },
  mac: { momento: 'Lo antes posible, preferiblemente a la vez que el tratamiento antimicobacteriano (BIII).', detalle: 'Es para quien no recibe antirretrovirales eficaces; si ya los toma, continuarlos.' },
  lmp: { momento: 'De inmediato (AII); si ya lo toma y hay viremia, optimizarlo (AIII).', detalle: 'No hay antiviral frente al virus JC: la recuperación inmunitaria es el tratamiento.' },
  sinTx: { momento: 'Sin demora.', detalle: 'Criptosporidiosis, microsporidiosis y otras sin tratamiento eficaz propio: el antirretroviral es lo único que mejora la inmunidad.' },
  toxo: { momento: 'No hay datos propios: muchos médicos lo inician 2 a 3 semanas tras el diagnóstico.', detalle: 'La reconstitución inmune por toxoplasma es rara.' },
  candida: { momento: 'No hay que diferirlo hasta terminar el antifúngico.', detalle: 'La candidiasis mucocutánea no obliga a ningún retraso.' },
  kaposi: { momento: 'Pronto.', detalle: 'En el sarcoma de Kaposi cutáneo leve o moderado, el antirretroviral solo, sin quimioterapia, se ha asociado a mejoría, aunque puede empeorar al principio por reconstitución inmune.' },
  otra: { momento: 'Tras empezar el tratamiento de la infección, tan pronto como sea viable.', detalle: 'Es la regla para las demás oportunistas.' }
};

export function inicioTar(v) {
  const { oportunista = 'pcp', cd4 = null } = v;
  if (oportunista === 'tb') {
    if (falta(cd4)) return null;
    if (cd4Invalido(cd4)) return { error: 'Revisa el recuento de CD4.' };
    const base = cd4 < 50
      ? { momento: 'Lo antes posible, dentro de las 2 primeras semanas del tratamiento antituberculoso (AI).' }
      : { momento: 'Entre las 2 y las 8 semanas del tratamiento antituberculoso (AI).' };
    base.detalle = 'En el embarazo, lo antes posible (AIII).' + (cd4 <= 100 ? ' Si empieza en los 30 días del antituberculoso, responde bien y no hay resistencia a rifampicina, sarcoma de Kaposi ni hepatitis B activa, prevenir la reconstitución con prednisona 40 mg 2 semanas y 20 mg otras 2 (BI).' : '') + ' Revisar las interacciones de la rifamicina.';
    return base;
  }
  const r = INICIO[oportunista];
  return r ? { ...r } : null;
}

/* ---------- 5. Neumocistosis: gravedad, corticoide y dosis ---------- */
export function neumocistosisEval(v) {
  const { pao2 = null, gradiente = null, peso = null, tiempo = 'antes72' } = v;
  if (falta(pao2) && falta(gradiente)) return null;
  if (!falta(pao2) && (pao2 < 20 || pao2 > 600)) return { error: 'Revisa la PaO₂ (mmHg).' };
  if (!falta(gradiente) && (gradiente < -10 || gradiente > 700)) return { error: 'Revisa el gradiente (mmHg).' };
  if (!falta(peso) && (peso < 20 || peso > 300)) return { error: 'Revisa el peso (kg).' };

  const porPao2 = !falta(pao2) && pao2 < 70;
  const porGradiente = !falta(gradiente) && gradiente >= 35;
  const corticoide = porPao2 || porGradiente;
  let gravedad;
  if (!falta(gradiente) && gradiente >= 45) gravedad = 'grave';
  else if (porGradiente) gravedad = 'moderada';
  else if (porPao2) gravedad = 'moderada o grave (por la PaO₂)';
  else gravedad = falta(gradiente) ? 'leve (por la PaO₂)' : 'leve';

  let dosis = null;
  if (!falta(peso)) {
    const lo = Math.round(peso * 15), hi = Math.round(peso * 20);
    dosis = { lo, hi, q6: [Math.round(lo / 4), Math.round(hi / 4)], q8: [Math.round(lo / 3), Math.round(hi / 3)] };
  }
  return { pao2, gradiente, gravedad, corticoide, dosis, tiempo };
}

/* ---------- Descriptores ---------- */
export const calculators = [
  {
    key: 'regimenInicialVih', title: 'Régimen antirretroviral inicial', accent: '#2e6b6b',
    subtitle: 'HHS: qué se puede usar y qué queda fuera',
    incompleteMsg: 'Completa los campos.',
    fields: [
      { name: 'cabPrep', id: 'vh-ri-ca', type: 'select', label: '¿Usó cabotegravir de acción prolongada como profilaxis preexposición?', options: [
        { value: 'no', label: 'No' },
        { value: 'pendiente', label: 'Sí, y no hay todavía genotipo de integrasa' },
        { value: 'sinMutaciones', label: 'Sí, y el genotipo de integrasa no muestra resistencia' },
        { value: 'conResistencia', label: 'Sí, y hay resistencia a la integrasa' }] },
      { name: 'hbv', id: 'vh-ri-hb', type: 'select', label: 'Hepatitis B (HBsAg)', row: 'r1', options: [
        { value: 'neg', label: 'Negativo' }, { value: 'pos', label: 'Coinfección' }, { value: 'pendiente', label: 'Sin resultado' }] },
      { name: 'genoRT', id: 'vh-ri-ge', type: 'select', label: 'Genotipo de transcriptasa inversa', row: 'r1', options: [
        { value: 'disponible', label: 'Disponible, sin problema' }, { value: 'pendiente', label: 'Sin resultado' }] },
      { name: 'cv', id: 'vh-ri-cv', type: 'number', step: '1', label: 'Carga viral (copias/mL), si se conoce', placeholder: 'ej. 85000', required: false },
      { name: 'hla', id: 'vh-ri-hl', type: 'select', label: 'HLA-B*5701', options: [
        { value: 'pendiente', label: 'No pedido o sin resultado' }, { value: 'neg', label: 'Negativo' }, { value: 'pos', label: 'Positivo' }] },
      { type: 'note', text: 'Supone un genotipo sin resistencias que obliguen a otro esquema. Con resistencias, historia de tratamientos o embarazo, no sirve esta herramienta.' }
    ],
    compute: regimenInicial,
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      let s = `<strong style="color:${C_VERDE};">Opciones de partida:</strong><br>${lista(r.preferidos)}`;
      if (r.alternativas.length) s += `<br><br><strong style="color:${C_AZUL};">Alternativas en escenarios concretos:</strong><br>${lista(r.alternativas)}`;
      if (r.excluidos.length) s += `<br><br><strong style="color:${C_ROJO};">Quedan fuera:</strong><br>${lista(r.excluidos)}`;
      if (r.avisos.length) s += `<br><br><strong style="color:${C_AMBAR};">Atención:</strong><br>${lista(r.avisos)}`;
      s += '<br><br>' + nota('Comprobar interacciones (sobre todo con rifamicinas), función renal y prueba de embarazo. En la gestación, seguir la guía perinatal. El cobicistat se evita en el embarazo.');
      return s;
    },
    fragment: r => r.error ? 'Datos no válidos' : 'Régimen inicial: ' + r.preferidos[0]
  },

  {
    key: 'profilaxisPrimariaVih', title: 'Profilaxis primaria según el CD4', accent: '#3d5a73',
    subtitle: 'Tabla 1 de la guía de oportunistas, más el cribado de antígeno criptocócico',
    incompleteMsg: 'Escribe el recuento de CD4.',
    fields: [
      { name: 'cd4', id: 'vh-pr-cd', type: 'number', step: '1', label: 'CD4 (células/mm³)', placeholder: 'ej. 80' },
      { name: 'situacion', id: 'vh-pr-si', type: 'select', label: 'Antirretroviral', options: [
        { value: 'inicio', label: 'Lo empieza ahora' },
        { value: 'suprimido', label: 'En tratamiento, carga indetectable' },
        { value: 'viremico', label: 'En tratamiento, carga detectable' },
        { value: 'sin', label: 'Sin tratamiento y no empieza de momento' },
        { value: 'sinOpcion', label: 'Sin opción de un régimen plenamente supresor' }] },
      { name: 'toxo', id: 'vh-pr-tx', type: 'select', label: 'IgG de Toxoplasma', row: 'r1', options: [
        { value: 'pendiente', label: 'Sin resultado' }, { value: 'pos', label: 'Positiva' }, { value: 'neg', label: 'Negativa' }] },
      { name: 'ltbi', id: 'vh-pr-tb', type: 'select', label: 'Tuberculina o IGRA', row: 'r1', options: [
        { value: 'pendiente', label: 'Sin resultado' }, { value: 'positiva', label: 'Positiva' }, { value: 'negativa', label: 'Negativa' }] },
      { name: 'contacto', id: 'vh-pr-co', type: 'checkbox', label: 'Contacto estrecho con una persona con tuberculosis contagiosa' },
      { name: 'histo', id: 'vh-pr-hi', type: 'checkbox', label: 'Alto riesgo de histoplasmosis (exposición laboral o comunidad hiperendémica)' },
      { name: 'coccidio', id: 'vh-pr-cc', type: 'checkbox', label: 'Serología nueva positiva de coccidioidomicosis en zona endémica' }
    ],
    compute: profilaxisPrimaria,
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      let s = `<strong style="font-size:14.5px;">CD4 ${r.cd4}</strong>`;
      s += r.dar.length ? `<br><br><strong style="color:${C_ROJO};">Dar:</strong><br>${lista(r.dar)}` : `<br><br><strong style="color:${C_VERDE};">Ninguna profilaxis indicada con estos datos.</strong>`;
      if (r.pedir.length) s += `<br><br><strong style="color:${C_AMBAR};">Pedir o buscar:</strong><br>${lista(r.pedir)}`;
      if (r.no.length) s += `<br><br><strong style="color:${C_AZUL};">No, y por qué:</strong><br>${lista(r.no)}`;
      s += '<br><br>' + nota('No hay profilaxis primaria de rutina frente a Candida (AIII), y el valganciclovir no se recomienda frente al citomegalovirus (AI). Otras exposiciones, como talaromicosis o malaria, tienen sus propias indicaciones en la Tabla 1.');
      return s;
    },
    fragment: r => r.error ? 'CD4 no válido' : `CD4 ${r.cd4}: ${r.dar.length} indicación(es) de profilaxis`
  },

  {
    key: 'suspenderProfilaxisVih', title: 'Suspender la profilaxis o el mantenimiento', accent: '#4a6b2e',
    subtitle: 'Tabla 3 de la guía de oportunistas, con el criterio para reiniciar',
    incompleteMsg: 'Escribe el recuento de CD4 actual.',
    fields: [
      { name: 'tipo', id: 'vh-su-ti', type: 'select', label: '¿Qué se quiere suspender?', options: [
        { value: 'pcp_primaria', label: 'Pneumocystis: profilaxis primaria' },
        { value: 'pcp_secundaria', label: 'Pneumocystis: profilaxis secundaria' },
        { value: 'toxo_primaria', label: 'Toxoplasma: profilaxis primaria' },
        { value: 'toxo_secundaria', label: 'Toxoplasma: mantenimiento' },
        { value: 'cripto', label: 'Criptococo: mantenimiento con fluconazol' },
        { value: 'mac_primaria', label: 'MAC: profilaxis primaria' },
        { value: 'mac_secundaria', label: 'MAC: tratamiento y mantenimiento' },
        { value: 'cmv', label: 'Citomegalovirus: mantenimiento de la retinitis' },
        { value: 'candida', label: 'Candida: supresión' }] },
      { name: 'cd4', id: 'vh-su-cd', type: 'number', step: '1', label: 'CD4 actual (células/mm³)', placeholder: 'ej. 240', row: 'r1' },
      { name: 'mesesCd4', id: 'vh-su-mc', type: 'number', step: '1', label: 'Meses con el CD4 sobre el corte', placeholder: 'ej. 4', required: false, row: 'r1' },
      { name: 'indetectable', id: 'vh-su-in', type: 'select', label: 'Carga viral indetectable', row: 'r2', options: [
        { value: 'no', label: 'No' }, { value: 'si', label: 'Sí' }] },
      { name: 'mesesIndet', id: 'vh-su-mi', type: 'number', step: '1', label: 'Meses indetectable', placeholder: 'ej. 6', required: false, row: 'r2' },
      { name: 'mesesTto', id: 'vh-su-mt', type: 'number', step: '1', label: 'Meses de tratamiento de la oportunista (criptococo, MAC, citomegalovirus)', placeholder: 'ej. 12', required: false },
      { name: 'completado', id: 'vh-su-co', type: 'checkbox', label: 'Completó el tratamiento inicial (toxoplasma o criptococo)' },
      { name: 'sinSintomas', id: 'vh-su-ss', type: 'checkbox', label: 'Sin síntomas ni signos de la enfermedad, o lesiones retinianas inactivas' },
      { name: 'supresor', id: 'vh-su-sp', type: 'checkbox', label: 'MAC primaria: sigue un régimen antirretroviral plenamente supresor' },
      { name: 'episodio', id: 'vh-su-ep', type: 'select', label: 'Pneumocystis secundaria: ¿cómo ocurrió el episodio?', options: [
        { value: 'bajo', label: 'Con 200 CD4 o menos' },
        { value: 'alto_tar', label: 'Con más de 200 CD4, ya en tratamiento' },
        { value: 'alto_sin', label: 'Con más de 200 CD4, sin tratamiento' }] }
    ],
    compute: suspenderProfilaxis,
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      const cab = { si: [C_VERDE, 'Se puede suspender'], plantear: [C_AMBAR, 'Puede plantearse'], no: [C_ROJO, 'Todavía no'], siempre: [C_ROJO, 'No se suspende'] }[r.decision];
      let s = `<strong style="color:${cab[0]};font-size:14.5px;">${cab[1]}.</strong> ${r.texto}`;
      if (r.reiniciar) s += `<br><br><span style="color:${C_AZUL};">${r.reiniciar}</span>`;
      s += '<br><br>' + nota('Los meses cuentan con el antirretroviral en marcha. Antes de suspender, confirmar la adherencia.');
      return s;
    },
    fragment: r => r.error ? 'CD4 no válido' : ({ si: 'Se puede suspender', plantear: 'Puede plantearse suspender', no: 'Mantener la profilaxis', siempre: 'Profilaxis de por vida' })[r.decision]
  },

  {
    key: 'inicioTarOportunista', title: '¿Cuándo empiezo el antirretroviral?', accent: '#8c5a2e',
    subtitle: 'Con una infección oportunista activa',
    incompleteMsg: 'En la tuberculosis no meníngea, escribe el CD4.',
    fields: [
      { name: 'oportunista', id: 'vh-in-op', type: 'select', label: 'Infección', options: [
        { value: 'pcp', label: 'Neumocistosis' },
        { value: 'tb', label: 'Tuberculosis no meníngea' },
        { value: 'tbm', label: 'Meningitis tuberculosa' },
        { value: 'cripto_snc', label: 'Meningitis criptocócica' },
        { value: 'cripto_extra', label: 'Criptococosis fuera del sistema nervioso' },
        { value: 'toxo', label: 'Toxoplasmosis encefálica' },
        { value: 'cmv', label: 'Citomegalovirus' },
        { value: 'mac', label: 'MAC diseminado' },
        { value: 'lmp', label: 'Leucoencefalopatía multifocal progresiva' },
        { value: 'candida', label: 'Candidiasis mucocutánea' },
        { value: 'sinTx', label: 'Criptosporidiosis o microsporidiosis' },
        { value: 'kaposi', label: 'Sarcoma de Kaposi cutáneo' },
        { value: 'otra', label: 'Otra oportunista' }] },
      { name: 'cd4', id: 'vh-in-cd', type: 'number', step: '1', label: 'CD4 (solo tuberculosis no meníngea)', placeholder: 'ej. 35', required: false }
    ],
    compute: inicioTar,
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      let s = `<strong style="color:${r.color || C_VERDE};font-size:14.5px;">${r.momento}</strong>`;
      if (r.detalle) s += '<br><br>' + r.detalle;
      s += '<br><br>' + nota('La regla es tratar a todos y cuanto antes. Tras empezar, vigilar el síndrome de reconstitución inmune y no suspender el antirretroviral sin descartar otras causas.');
      return s;
    },
    fragment: r => r.error ? 'CD4 no válido' : 'Antirretroviral: ' + r.momento
  },

  {
    key: 'neumocistosis', title: 'Neumocistosis: gravedad, corticoide y dosis', accent: '#3d5a73',
    subtitle: 'PaO₂ con aire ambiente y gradiente alveoloarterial',
    incompleteMsg: 'Escribe la PaO₂ con aire ambiente o el gradiente alveoloarterial.',
    fields: [
      { name: 'pao2', id: 'vh-pc-po', type: 'number', step: '1', label: 'PaO₂ con aire ambiente (mmHg)', placeholder: 'ej. 62', required: false, row: 'r1' },
      { name: 'gradiente', id: 'vh-pc-gr', type: 'number', step: '1', label: 'Gradiente A-a (mmHg)', placeholder: 'ej. 48', required: false, row: 'r1' },
      { name: 'peso', id: 'vh-pc-pe', type: 'number', step: '0.1', label: 'Peso (kg), para la dosis de cotrimoxazol', placeholder: 'ej. 60', required: false },
      { name: 'tiempo', id: 'vh-pc-ti', type: 'select', label: 'Horas desde que empezó el tratamiento antineumocystis', options: [
        { value: 'antes72', label: 'Menos de 72, o aún no empezó' }, { value: 'despues72', label: 'Más de 72' }] }
    ],
    compute: neumocistosisEval,
    format(r) {
      if (r.error) return `<span style="color:${C_ROJO};">${r.error}</span>`;
      const col = r.corticoide ? C_ROJO : C_VERDE;
      let s = `<strong style="color:${col};font-size:14.5px;">Gravedad: ${r.gravedad}.</strong> `;
      s += r.corticoide
        ? 'Cumple criterio de corticoide (PaO₂ menor de 70 o gradiente de 35 o más) (AI).'
        : 'No cumple criterio de corticoide.' + (falta(r.gradiente) ? ' Calcular el gradiente: con 35 o más sí lo llevaría.' : '');
      if (r.corticoide) {
        s += `<br><br><strong>Prednisona</strong>${r.tiempo === 'antes72' ? ', cuanto antes y a ser posible en las primeras 72 horas (AI)' : ''}:<br>` + lista([
          'Días 1 a 5: 40 mg cada 12 h', 'Días 6 a 10: 40 mg al día', 'Días 11 a 21: 20 mg al día']);
        s += '<br>' + nota('Metilprednisolona intravenosa: 80% de la dosis de prednisona.');
        if (r.tiempo === 'despues72') s += '<br>' + nota('Pasadas 72 horas el beneficio no está claro, aunque la mayoría de los médicos la da en la enfermedad moderada o grave (BIII).');
      }
      s += '<br><br><strong>Cotrimoxazol, 21 días (AII)</strong>, ajustado a la función renal. ';
      s += r.corticoide
        ? 'Intravenoso: 15 a 20 mg/kg/día de trimetoprima (75 a 100 de sulfametoxazol), repartidos cada 6 u 8 horas (AI); pasar a oral al mejorar.'
        : 'Oral a la misma dosis por kg en 3 tomas, o 2 comprimidos de doble dosis cada 8 horas (AI).';
      if (r.dosis) {
        const t = `<br>Trimetoprima: ${r.dosis.lo} a ${r.dosis.hi} mg al día.`;
        s += t + (r.corticoide
          ? ` Cada 6 h: ${r.dosis.q6[0]} a ${r.dosis.q6[1]} mg por toma. Cada 8 h: ${r.dosis.q8[0]} a ${r.dosis.q8[1]} mg por toma.`
          : ` En 3 tomas: ${r.dosis.q8[0]} a ${r.dosis.q8[1]} mg por toma.`);
      }
      s += '<br><br>' + nota('Profilaxis secundaria al terminar y antirretroviral en las 2 primeras semanas (AI).');
      return s;
    },
    fragment: r => r.error ? 'Datos no válidos' : `PCP ${r.gravedad}; ${r.corticoide ? 'con' : 'sin'} criterio de corticoide`
  }
];

export default { calculators };
