// topics/infecciones-transmision-sexual/calculators.js - Etapa y tratamiento de la sífilis, y respuesta serológica.
// Fuente: [1] Workowski 2021, guía de los CDC de tratamiento de las ITS (MMWR Recomm Rep 2021;70(4)), capítulo de
// sífilis (págs. 39 a 51) y de alergia a la penicilina (56 a 60).
//   - etapaSifilis: decide la etapa por la clínica y la fecha de adquisición, y devuelve la pauta de penicilina, la
//     alternativa si hay alergia, si hace falta punción lumbar y el calendario de seguimiento. La afectación
//     neurológica, ocular u ótica manda sobre la etapa porque se trata como neurosífilis en cualquiera de ellas. La
//     latente sin adquisición documentada en el último año se trata como de duración desconocida, que es lo que dice
//     la guía. La embarazada alérgica se desensibiliza siempre: no hay alternativa probada.
//   - titulosSifilis: compara el título no treponémico actual con el del día del tratamiento. Un cambio de cuatro
//     veces (dos diluciones) es el mínimo significativo. Plazo para hablar de respuesta inadecuada: 12 meses en la
//     primaria y secundaria, 24 meses en la latente. Con VIH el plazo es el mismo, y la guía añade que puede
//     considerarse punción lumbar y retratamiento si el título no baja cuatro veces en 24 meses (pág. 48).

const C_VINO = '#7a3b4f';
const C_AZUL = '#3d6470';
const C_AMBAR = '#8a6a2e';
const C_ROJO = '#8c3a34';
const C_VERDE = '#3f6b52';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;

const BENZ_1 = 'Penicilina G benzatínica 2,4 millones de unidades intramuscular en dosis única.';
const BENZ_3 = 'Penicilina G benzatínica 7,2 millones de unidades en total: tres dosis de 2,4 millones intramuscular, una por semana.';
const CRISTALINA = 'Penicilina G cristalina acuosa 18 a 24 millones de unidades al día (3 a 4 millones intravenosa cada 4 horas o en infusión continua) durante 10 a 14 días.';

export function etapaSifilis(v) {
  const manif = v.manif;
  if (!manif) return null;
  const neuro = !!v.neuro, ocular = !!v.ocular, otico = !!v.otico;
  const reciente = !!v.reciente, embarazo = !!v.embarazo, vih = !!v.vih, alergia = !!v.alergia;

  let etapa, pauta, color, precoz;
  if (manif === 'primaria') { etapa = 'Sífilis primaria'; pauta = BENZ_1; precoz = true; color = C_VINO; }
  else if (manif === 'secundaria') { etapa = 'Sífilis secundaria'; pauta = BENZ_1; precoz = true; color = C_VINO; }
  else if (manif === 'latente') {
    if (reciente) { etapa = 'Sífilis latente precoz'; pauta = BENZ_1; precoz = true; color = C_AZUL; }
    else { etapa = 'Sífilis latente tardía o de duración desconocida'; pauta = BENZ_3; precoz = false; color = C_AMBAR; }
  } else if (manif === 'terciaria') {
    etapa = 'Sífilis terciaria (gomas o cardiovascular)'; precoz = false; color = C_ROJO;
    pauta = 'Punción lumbar antes de tratar. Con LCR normal: ' + BENZ_3.charAt(0).toLowerCase() + BENZ_3.slice(1) + ' Con LCR alterado: pauta de neurosífilis. Con infectología.';
  } else return null;

  const sn = neuro || ocular || otico;
  const detalle = [];
  const titulo = sn ? etapa + ' con afectación ' + [neuro && 'neurológica', ocular && 'ocular', otico && 'ótica'].filter(Boolean).join(', ') : etapa;

  if (sn) {
    detalle.push('Se trata como neurosífilis: ' + CRISTALINA.charAt(0).toLowerCase() + CRISTALINA.slice(1));
    if (neuro) detalle.push('Punción lumbar antes de tratar.');
    else if (ocular) detalle.push('Exploración ocular completa con pares craneales; punción lumbar si hay disfunción de pares. Con alteraciones oculares confirmadas y sin otra clínica neurológica, no hace falta antes de tratar. Con oftalmología.');
    else detalle.push('Exploración otológica; con exploración neurológica normal, la punción lumbar no se recomienda. Con otorrinolaringología.');
    detalle.push('Alternativa si la adherencia está asegurada: penicilina G procaína 2,4 millones intramuscular al día más probenecid 500 mg cada 6 horas, 10 a 14 días.');
  } else {
    detalle.push(pauta);
  }

  if (alergia) {
    if (embarazo) detalle.push('Alergia en el embarazo: desensibilizar y tratar con penicilina; no hay alternativas probadas.');
    else if (sn) detalle.push('Alergia: ceftriaxona 1 a 2 g al día intramuscular o intravenosa, 10 a 14 días; si preocupa, prueba cutánea y desensibilización con un especialista.');
    else if (manif === 'terciaria') detalle.push('Alergia: tratar con infectología.');
    else if (precoz) detalle.push('Alergia: doxiciclina 100 mg cada 12 horas 14 días, o ceftriaxona 1 g al día 10 días. Si no se puede asegurar la adherencia o el seguimiento, desensibilizar. La azitromicina no se usa.');
    else detalle.push('Alergia: doxiciclina 100 mg cada 12 horas 28 días, con seguimiento serológico y clínico estrecho. Si no se puede asegurar la adherencia, desensibilizar.');
  }

  if (embarazo) {
    if (precoz && !sn) detalle.push('Embarazo: puede darse una segunda dosis de 2,4 millones una semana después. En la segunda mitad, ecografía fetal sin retrasar el tratamiento.');
    else if (!precoz && !sn) detalle.push('Embarazo: el intervalo ideal entre dosis es de 7 días; más de 9 días obliga a repetir la pauta entera.');
    detalle.push('En la segunda mitad del embarazo, el Jarisch-Herxheimer puede adelantar el parto: consultar si hay fiebre, contracciones o menos movimientos fetales.');
    detalle.push('Título en el embarazo: si se trató a las 24 semanas o antes, repetirlo no antes de 8 semanas (hacia las 32) y en el parto; si se trató después, en el parto. La mayoría no baja cuatro veces antes del parto, y eso no es fracaso.');
  }

  if (manif === 'latente') detalle.push('Antes de llamarla latente, explorar boca, región perianal, periné, recto y genitales en busca de lesiones mucosas.');
  if (precoz && !embarazo) detalle.push('Avisar del Jarisch-Herxheimer: fiebre, cefalea y mialgias en las primeras 24 horas; no es alergia.');

  let seguimiento;
  if (sn) seguimiento = 'seguir el RPR sérico; si se normaliza, no hace falta repetir la punción lumbar.';
  else if (manif === 'terciaria') seguimiento = 'hay poca información sobre la respuesta clínica y el seguimiento de la terciaria.';
  else if (manif === 'primaria' || manif === 'secundaria') seguimiento = vih ? 'clínica y título a los 3, 6, 9, 12 y 24 meses.' : 'clínica y título a los 6 y 12 meses.';
  else seguimiento = vih ? 'clínica y título a los 6, 12, 18 y 24 meses.' : 'título a los 6, 12 y 24 meses.';
  detalle.push('Seguimiento: ' + seguimiento);

  detalle.push(vih ? 'Con VIH: la misma pauta, y exploración neurológica, ocular y ótica cuidadosa.' : 'Prueba de VIH; si es negativa, ofrecer profilaxis preexposición.');

  let parejas;
  if (manif === 'primaria') parejas = 'parejas de los 3 meses previos más la duración de los síntomas';
  else if (manif === 'secundaria') parejas = 'parejas de los 6 meses previos más la duración de los síntomas';
  else if (manif === 'latente' && reciente) parejas = 'parejas del último año';
  else parejas = 'parejas estables, con evaluación clínica y serológica';
  detalle.push('Avisar a las ' + parejas + '. La pareja expuesta a sífilis precoz en los últimos 90 días se trata aunque su serología sea negativa.');

  return { etapa, titulo, color: sn ? C_ROJO : color, precoz, sn, detalle };
}

const DILUCIONES = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024];

export function titulosSifilis(v) {
  const basal = Number(v.basal);
  const actualRaw = v.actual;
  const etapa = v.etapa;
  const meses = v.meses === '' || v.meses == null ? NaN : Number(v.meses);
  if (!basal || !actualRaw || !etapa || !isFinite(meses) || meses < 0) return null;
  const vih = !!v.vih;
  const nr = actualRaw === 'nr';
  const actual = nr ? 0 : Number(actualRaw);
  if (!nr && !actual) return null;

  const plazo = etapa === 'precoz' ? 12 : 24;
  const calendario = etapa === 'precoz' ? (vih ? [3, 6, 9, 12, 24] : [6, 12]) : (vih ? [6, 12, 18, 24] : [6, 12, 24]);
  const pasos = nr ? null : Math.round(Math.log2(basal / actual));
  const detalle = [];
  let cat, color, clave;

  if (!nr && pasos <= -2) {
    clave = 'subida'; color = C_ROJO;
    cat = 'Subida de cuatro veces o más: reinfección o fracaso';
    detalle.push(`De 1:${basal} a 1:${actual}: ${-pasos} diluciones más.`);
    detalle.push('Si se mantiene más de 2 semanas, es reinfección o fracaso del tratamiento. Nueva prueba de VIH.');
    detalle.push('Sexualmente activo y sin hallazgos neurológicos: reinfección probable, tratar de nuevo (en la latente, 2,4 millones semanales durante 3 semanas).');
    detalle.push('Con hallazgos neurológicos, o sin exposición sexual reciente que la explique: punción lumbar y tratamiento según el LCR.');
  } else if (nr || pasos >= 2) {
    clave = 'adecuada'; color = C_VERDE;
    cat = nr ? 'Prueba no treponémica no reactiva: respuesta adecuada' : 'Bajada de cuatro veces o más: respuesta adecuada';
    detalle.push(nr ? `De 1:${basal} a no reactiva.` : `De 1:${basal} a 1:${actual}: ${pasos} diluciones menos.`);
    detalle.push('Seguir con el calendario y vigilar que no haya subidas mantenidas. La prueba treponémica seguirá positiva casi siempre.');
  } else if (meses >= plazo) {
    clave = 'inadecuada'; color = C_AMBAR;
    cat = 'Respuesta serológica inadecuada';
    detalle.push(`De 1:${basal} a 1:${actual} a los ${meses} meses: no ha bajado cuatro veces en el plazo de ${plazo} meses.`);
    detalle.push('Como mínimo: exploración neurológica, seguimiento clínico y serológico anual y nueva prueba de VIH. Con clínica neurológica, punción lumbar.');
    if (etapa === 'latente' && basal > 32) detalle.push('Título inicial mayor de 1:32 que no ha bajado cuatro veces: retratar con 2,4 millones semanales durante 3 semanas; puede considerarse punción lumbar.');
    else detalle.push('Si no se puede asegurar el seguimiento, retratar con 2,4 millones semanales durante 3 semanas; la punción lumbar puede considerarse.');
    if (vih) detalle.push('Con VIH: si a los 24 meses no ha bajado cuatro veces, puede considerarse punción lumbar y retratamiento; con LCR normal, 2,4 millones semanales durante 3 semanas.');
    detalle.push('Si el título no baja pese a un LCR normal y una segunda pauta, no suele recomendarse más tratamiento: vigilancia al menos anual.');
  } else {
    clave = 'enplazo'; color = C_AZUL;
    cat = 'Todavía dentro del plazo: seguir';
    detalle.push(pasos === 0 ? `Título igual (1:${basal}).` : (pasos === 1 ? `De 1:${basal} a 1:${actual}: una dilución menos, que no es un cambio significativo.` : `De 1:${basal} a 1:${actual}: una dilución más, que no es un cambio significativo.`));
    detalle.push(`Se habla de respuesta inadecuada si no baja cuatro veces a los ${plazo} meses.`);
  }

  if (basal < 8 && clave !== 'subida') detalle.push('Con título inicial menor de 1:8 es menos probable que baje cuatro veces.');
  const proximo = calendario.find(m => m > meses);
  if (clave !== 'subida') detalle.push(proximo ? `Próximo control a los ${proximo} meses (calendario: ${calendario.join(', ')}).` : 'Calendario completado: seguir al menos cada año si el título no se negativizó.');

  return { cat, color, clave, pasos, plazo, detalle };
}

const OPC_TITULO = [{ value: '', label: 'Elige' }, ...DILUCIONES.map(d => ({ value: String(d), label: '1:' + d }))];

export const calculators = [
  {
    key: 'etapaSifilis', title: 'Etapa de la sífilis y su tratamiento', accent: C_VINO,
    subtitle: 'Pauta de penicilina, alergia, punción lumbar y seguimiento',
    incompleteMsg: 'Elige la presentación clínica.',
    fields: [
      { type: 'note', text: 'Para una persona con diagnóstico serológico de sífilis (prueba no treponémica y treponémica).' },
      { name: 'manif', id: 'sf-manif', type: 'select', label: 'Presentación clínica', options: [
        { value: '', label: 'Elige' },
        { value: 'primaria', label: 'Chancro (primaria)' },
        { value: 'secundaria', label: 'Exantema, lesiones mucocutáneas o adenopatías (secundaria)' },
        { value: 'latente', label: 'Sin manifestaciones: solo serología (latente)' },
        { value: 'terciaria', label: 'Gomas o afectación cardiovascular (terciaria)' }] },
      { name: 'reciente', id: 'sf-reciente', type: 'checkbox', label: 'Si es latente: adquisición documentada en el último año (seroconversión, subida de cuatro veces, síntomas inequívocos, pareja con sífilis precoz o única exposición en 12 meses)' },
      { type: 'note', text: 'Afectación en cualquier etapa:' },
      { name: 'neuro', id: 'sf-neuro', type: 'checkbox', label: 'Signos neurológicos (pares craneales, meningitis, ictus, alteración mental, pérdida de la sensibilidad vibratoria)' },
      { name: 'ocular', id: 'sf-ocular', type: 'checkbox', label: 'Síntomas o signos oculares (uveítis, neurorretinitis, neuritis óptica)' },
      { name: 'otico', id: 'sf-otico', type: 'checkbox', label: 'Síntomas auditivos (acúfenos, vértigo, hipoacusia)' },
      { type: 'note', text: 'Situaciones que cambian el manejo:' },
      { name: 'embarazo', id: 'sf-embarazo', type: 'checkbox', label: 'Embarazo' },
      { name: 'vih', id: 'sf-vih', type: 'checkbox', label: 'Infección por VIH' },
      { name: 'alergia', id: 'sf-alergia', type: 'checkbox', label: 'Alergia a la penicilina' }
    ],
    compute: v => etapaSifilis(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('Penicilina G parenteral en todas las etapas. No usar combinaciones de benzatínica con procaína ni penicilina oral. Las dosis extra de benzatínica no mejoran la eficacia en la sífilis precoz, con o sin VIH.');
    },
    fragment: r => r.titulo
  },
  {
    key: 'titulosSifilis', title: 'Respuesta serológica tras tratar la sífilis', accent: C_AZUL,
    subtitle: 'Compara el título actual con el del día del tratamiento',
    incompleteMsg: 'Elige los dos títulos, la etapa tratada y los meses desde el tratamiento.',
    fields: [
      { type: 'note', text: 'Usa la misma prueba (VDRL o RPR, no se comparan entre sí) y, mejor, el mismo laboratorio.' },
      { name: 'etapa', id: 'st-etapa', type: 'select', label: 'Etapa tratada', options: [
        { value: '', label: 'Elige' },
        { value: 'precoz', label: 'Primaria o secundaria' },
        { value: 'latente', label: 'Latente (precoz, tardía o de duración desconocida)' }] },
      { name: 'basal', id: 'st-basal', type: 'select', label: 'Título el día del tratamiento', options: OPC_TITULO, row: 'st-t' },
      { name: 'actual', id: 'st-actual', type: 'select', label: 'Título actual', options: [...OPC_TITULO, { value: 'nr', label: 'No reactiva' }], row: 'st-t' },
      { name: 'meses', id: 'st-meses', type: 'number', step: '1', label: 'Meses desde el tratamiento', placeholder: 'ej. 12' },
      { name: 'vih', id: 'st-vih', type: 'checkbox', label: 'Infección por VIH' }
    ],
    compute: v => titulosSifilis(v),
    format(r) {
      const html = `<strong style="color:${r.color};font-size:14.5px;">${r.cat}</strong><br>` + lista(r.detalle);
      return html + '<br><br>' + nota('Un cambio de cuatro veces (dos diluciones) es el mínimo clínicamente significativo. De 10% a 20% de las primarias y secundarias bien tratadas no bajan cuatro veces en 12 meses. En el embarazo tratado a las 24 semanas o antes, el título no se repite antes de 8 semanas; la mayoría no baja cuatro veces antes del parto, y eso no indica fracaso.');
    },
    fragment: r => r.cat
  }
];

export default { calculators };
