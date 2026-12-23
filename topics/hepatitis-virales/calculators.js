// topics/hepatitis-virales/calculators.js - serología y fase de la hepatitis B, esquema de la hepatitis C, profilaxis de la
// hepatitis B en la inmunosupresión y exposición a la hepatitis A.
// Fuentes (los números son los de bibliografia[] en content.js):
//   [1] Ghany 2025: tabla 1 y figuras 2 a 5. Límite de la ALT de 35 U/L en varones y 25 en mujeres. "Más de 2 veces" es lo que
//       dicen las tablas y figuras; el texto dice "2 veces o más". Cirrosis: >=11 kPa o FIB-4 >=3,25.
//   [2] AASLD-IDSA hepatitis C v2023.1, tratamiento simplificado. Cirrosis: FIB-4 >3,25, >12,5 kPa o plaquetas <150 000.
//   [3] Terrault 2018: tabla 4 (serología) e inmunosupresión.
//   [4] ACIP 2020: tabla de profilaxis posexposición. Entre los 40 y los 41 años la tabla deja 40 en "vacuna" y >40 en
//       "vacuna e inmunoglobulina según el riesgo".

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#4a7fa5';
const C_HV = '#8a6420';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x > 0;
const cero = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const coma = (x, d) => x.toFixed(d).replace('.', ',');

/* ---------- Serología de la hepatitis B ---------- */

export function serologiaHepatitisB(v) {
  if (!v.hbsag || !v.antihbc || !v.antihbs) return null;
  const s = v.hbsag === 'pos', c = v.antihbc === 'pos', a = v.antihbs === 'pos';
  const igm = v.igm || '';
  if (s && c && a) return { clave: 'mixta', titulo: 'HBsAg y anti-HBs positivos a la vez', color: C_AMBAR, detalle: [
    'No es un patrón habitual. Repetir la prueba y pedir el DNA del VHB.', 'Mientras se aclara, tratarlo como una infección actual.'] };
  if (s && !c) return { clave: 'hbsag-aislado', titulo: 'HBsAg aislado', color: C_AMBAR, detalle: [
    'Puede ser una infección muy reciente o un falso positivo.', 'Repetir el panel y pedir el DNA del VHB.'] };
  if (s && igm === 'pos') return { clave: 'aguda', titulo: 'Hepatitis B aguda probable', color: C_ROJO, detalle: [
    'La IgM anti-HBc también puede reaparecer en un brote de hepatitis B crónica: buscar estudios previos.',
    'Medir INR y bilirrubinas y valorar el estado mental. Antiviral solo si es grave o prolongada.',
    'Pedir anti-VHD, anti-VHC y VIH. Repetir el HBsAg a los 6 meses.'] };
  if (s) return { clave: 'actual', titulo: 'Infección actual por hepatitis B', color: C_ROJO, detalle: [
    'Es crónica si el HBsAg lleva 6 meses o más.' + (igm === 'neg' ? ' La IgM negativa la apoya.' : ' Si el cuadro es agudo, pedir IgM anti-HBc.'),
    'Pedir HBeAg, DNA del VHB y ALT para definir la fase, valorar la fibrosis y buscar virus D, virus C y VIH.',
    'Estudiar y vacunar a la pareja y a quienes viven en casa.'] };
  if (c && a) return { clave: 'resuelta', titulo: 'Infección resuelta', color: C_VERDE, detalle: [
    'No necesita tratamiento ni vacuna.', 'El virus queda latente: si va a recibir inmunosupresión, puede reactivarse.'] };
  if (c && igm === 'pos') return { clave: 'ventana', titulo: 'Periodo de ventana: hepatitis B aguda reciente', color: C_AMBAR, detalle: [
    'El HBsAg ya desapareció y el anti-HBs todavía no aparece.', 'Repetir el panel para confirmar que aparece el anti-HBs.'] };
  if (c) return { clave: 'core-aislado', titulo: 'Anti-HBc aislado', color: C_AMBAR, detalle: [
    'Las opciones: infección pasada con anti-HBs que ya no se detecta, falso positivo, periodo de ventana o infección oculta.',
    'Repetir la prueba. Si hay hepatitis aguda, IgM anti-HBc; si hay hepatopatía o inmunosupresión, DNA del VHB.'] };
  if (a) return { clave: 'vacuna', titulo: 'Inmune por vacuna', color: C_VERDE, detalle: ['Sin contacto previo con el virus. No necesita nada más.'] };
  return { clave: 'susceptible', titulo: 'Susceptible a la hepatitis B', color: C_AZUL, detalle: ['Vacunar.'] };
}

/* ---------- Fase de la hepatitis B crónica ---------- */

// Un FIB-4 >1,45 aislado es un corte de alta sensibilidad ([1], p. 17): obliga a buscar la fibrosis avanzada, no la confirma.
export function faseHepatitisB(v) {
  if (v.fibrosis !== 'sospecha') return faseSegunFibrosis(v);
  const r = faseSegunFibrosis({ ...v, fibrosis: '' });
  if (!r) return null;
  const aviso = 'FIB-4 >1,45: no confirma la fibrosis avanzada, solo obliga a buscarla. Pedir elastografía; si confirma F3 o F4, tratar.';
  return { ...r, confirmar: true, titulo: r.tratar === 'si' ? r.titulo : r.titulo + '. Falta la elastografía', color: r.tratar === 'si' ? r.color : C_AMBAR, detalle: [aviso, ...r.detalle] };
}

function faseSegunFibrosis(v) {
  if (!v.sexo || !num(v.edad) || !v.hbeag || !cero(v.dna) || !num(v.alt)) return null;
  const lim = v.sexo === 'varon' ? 35 : 25;
  const veces = v.alt / lim;
  const pos = v.hbeag === 'pos';
  const fib = v.fibrosis || '';
  const base = `ALT de ${coma(veces, 1)} veces el límite superior (${lim} U/L).`;
  const farmacos = 'Entecavir, tenofovir disoproxilo o tenofovir alafenamida.';

  if (fib === 'descompensada') return { clave: 'descompensada', tratar: 'si', titulo: 'Cirrosis descompensada: tratar ya y enviar a trasplante', color: C_ROJO, detalle: [
    'Tratar con cualquier DNA y cualquier ALT, de forma indefinida. ' + farmacos, 'Si se elige entecavir, la dosis es de 1 mg al día. Vigilar la acidosis láctica.', 'El interferón pegilado está contraindicado.', 'Ultrasonido y alfafetoproteína cada 6 meses.'] };
  if (fib === 'cirrosis') return { clave: 'cirrosis', tratar: 'si', titulo: 'Cirrosis compensada: tratar', color: C_ROJO, detalle: [
    'Tratar con cualquier DNA y cualquier ALT, hasta perder el HBsAg. ' + farmacos, 'Ultrasonido y alfafetoproteína cada 6 meses.'] };
  if (fib === 'f3') return { clave: 'fibrosis', tratar: 'si', titulo: 'Fibrosis avanzada confirmada (F3): tratar', color: C_ROJO, detalle: [base, farmacos, 'Seguir la vigilancia del carcinoma hepatocelular según el riesgo.'] };

  const activa = veces > 2 && (pos ? v.dna > 20000 : v.dna > 2000);
  if (activa) return { clave: 'inmunoactiva', tratar: 'si', titulo: `Fase inmunoactiva, HBeAg ${pos ? 'positivo' : 'negativo'}: tratar`, color: C_ROJO, detalle: [
    base, farmacos, 'Se mantiene, en lo habitual, hasta perder el HBsAg.', 'Descartar cirrosis antes de empezar.'] };

  const valorar = v.edad >= 40 || fib === 'f2';
  const motivo = v.edad >= 40 && fib === 'f2' ? 'tiene 40 años o más y fibrosis F2' : (v.edad >= 40 ? 'tiene 40 años o más' : 'tiene fibrosis F2');
  if (pos) {
    if (v.dna >= 10000000 && veces <= 1) return { clave: 'inmunotolerante', tratar: valorar ? 'sugerido' : 'compartida', titulo: `Fase inmunotolerante: ${valorar ? 'se sugiere tratar' : 'vigilar'}`, color: valorar ? C_AMBAR : C_VERDE, detalle: [
      base, valorar ? `Se sugiere tratar porque ${motivo}. ${farmacos}` : 'Con menos de 40 años y sin fibrosis F2, tratar es una decisión compartida.',
      'Si no se trata: ALT y DNA cada 3 a 6 meses el primer año, y después cada 6 meses.', 'Confirmar la fase con al menos dos ALT normales separadas por 6 meses o más.'] };
    if (veces > 2) return { clave: 'indeterminada', tratar: 'si', titulo: 'HBeAg positivo con DNA bajo y ALT alta: tratar', color: C_ROJO, detalle: [
      base, 'Es una combinación muy rara y no cumple la definición de fase inmunoactiva, pero la guía la trata igual que con un DNA mayor de 20 000 UI/mL.', farmacos, 'Repetir HBeAg y DNA, y buscar otra causa de la ALT elevada, incluido el virus D.'] };
    return { clave: 'indeterminada', tratar: valorar ? 'considerar' : 'no', titulo: `Fase indeterminada, HBeAg positivo: ${valorar ? 'considerar el tratamiento' : 'vigilar'}`, color: C_AMBAR, detalle: [
      base, valorar ? `Se sugiere considerar el tratamiento porque ${motivo}.` : 'ALT y DNA cada 3 a 6 meses. Reconsiderar desde los 40 años o con fibrosis F2 o mayor.', 'Valorar la fibrosis con elastografía o FIB-4.'] };
  }
  if (v.dna > 2000) return { clave: 'indeterminada', tratar: 'compartida', titulo: 'Fase indeterminada, HBeAg negativo: decisión compartida', color: C_AMBAR, detalle: [
    base, 'A favor de tratar: sexo masculino, más de 40 años y plaquetas menores de 180 000.' + (fib === 'f2' ? ' Tiene además fibrosis F2.' : ''),
    'Si no se trata: ALT y DNA cada 3 meses el primer año, y después cada 6 meses.'] };
  if (veces > 1) return { clave: 'indeterminada', tratar: 'no', titulo: 'Fase indeterminada, HBeAg negativo: buscar otra causa', color: C_AMBAR, detalle: [
    base, 'Con DNA de 2 000 UI/mL o menos, la ALT alta suele tener otra explicación: hígado graso, alcohol, fármacos, virus C o virus D.', 'ALT y DNA cada 3 a 6 meses el primer año, y después cada 6 meses.'] };
  return { clave: 'inactiva', tratar: 'no', titulo: 'Fase inactiva: vigilar', color: C_VERDE, detalle: [
    base, 'ALT y DNA cada 3 a 6 meses el primer año, y después cada 6 a 12 meses.', 'La fase inactiva no quita la vigilancia del carcinoma hepatocelular si pertenece a un grupo de riesgo.', 'Si va a recibir inmunosupresión, necesita profilaxis.'] };
}

/* ---------- Esquema de la hepatitis C ---------- */

export function esquemaHepatitisC(v) {
  if (!num(v.edad) || !num(v.ast) || !num(v.alt) || !num(v.plaquetas) || !v.child) return null;
  const plt = v.plaquetas > 1000 ? v.plaquetas / 1000 : v.plaquetas;
  const fib4 = (v.edad * v.ast) / (plt * Math.sqrt(v.alt));
  const motivos = [];
  if (fib4 > 3.25) motivos.push(`FIB-4 de ${coma(fib4, 2)}`);
  if (num(v.kpa) && v.kpa > 12.5) motivos.push(`elastografía de ${coma(v.kpa, 1)} kPa`);
  if (plt < 150) motivos.push('plaquetas menores de 150 000');
  if (v.signos) motivos.push('datos clínicos, de imagen o biopsia');
  const descomp = v.child === 'bc';
  const cirrosis = descomp || v.child === 'a' || motivos.length > 0;
  const cabeza = `FIB-4 de ${coma(fib4, 2)}. ` + (cirrosis ? `Se trata como cirrosis${motivos.length ? ' por: ' + motivos.join(', ') : ''}.` : 'Sin datos de cirrosis.');
  const amio = v.amiodarona ? ['Toma amiodarona: no usar sofosbuvir hasta al menos 6 meses después de suspenderla.'] : [];
  const vhb = v.hbsag ? ['HBsAg positivo: valorar si la hepatitis B cumple criterios de tratamiento. Si no, profilaxis hasta 12 semanas después del antiviral, o DNA del VHB cada mes.'] : [];
  const cierre = 'RNA del VHC 12 semanas después de terminar.' + (cirrosis ? ' Ultrasonido cada 6 meses, aunque se cure.' : '');
  const r = (clave, titulo, color, d) => ({ clave, fib4, cirrosis, titulo, color, detalle: [cabeza, ...d, ...vhb] });

  if (v.embarazo) return r('embarazo', 'Embarazo: planear el tratamiento para después', C_AMBAR, ['Los antivirales no se recomiendan de rutina en el embarazo; decisión individual con el especialista.', 'La ribavirina está contraindicada.']);
  if (descomp) return r('descompensada', 'Cirrosis descompensada: hepatología', C_ROJO, [
    'Sofosbuvir/velpatasvir con ribavirina por 12 semanas, o sin ribavirina por 24 semanas.', 'No usar inhibidores de la proteasa: glecaprevir, grazoprevir ni voxilaprevir.', ...amio, 'Valoración para trasplante antes de decidir cuándo tratar.', cierre]);
  if (v.chc || v.trasplante || v.previo) {
    const por = [v.previo && 'tratamiento previo', v.chc && 'carcinoma hepatocelular', v.trasplante && 'trasplante de hígado'].filter(Boolean).join(', ');
    return r('especialista', 'No entra en el esquema simplificado: especialista', C_AMBAR, [`Motivo: ${por}.`, ...(v.previo ? ['Si falló un esquema con sofosbuvir: sofosbuvir/velpatasvir/voxilaprevir por 12 semanas.'] : []), ...amio]);
  }
  if (cirrosis && v.child === 'no') return r('child-pendiente', 'Hay datos de cirrosis: calcular el Child-Pugh antes de elegir', C_AMBAR, [
    'Child-Pugh A: esquema para cirrosis compensada. B o C: hepatología, sin inhibidores de la proteasa.', 'Ultrasonido en los 6 meses previos al tratamiento.', ...(v.agudo ? ['En una hepatitis aguda, el FIB-4 sube por la ALT y la AST: puede no ser cirrosis.'] : [])]);
  const gp = 'Glecaprevir/pibrentasvir 300/120 mg al día (3 tabletas juntas), con alimentos, por 8 semanas.';
  const sv = 'Sofosbuvir/velpatasvir 400/100 mg al día por 12 semanas.';
  if (v.hbsag || (cirrosis && v.erc)) return r('especialista', 'No entra en el esquema simplificado: especialista', C_AMBAR, [
    `Motivo: ${[v.hbsag && 'HBsAg positivo', cirrosis && v.erc && 'cirrosis con filtración menor de 30'].filter(Boolean).join(', ')}. No es un motivo para dejar de tratar.`, ...amio]);
  if (cirrosis) {
    const g = v.genotipo || '';
    return r('compensada', 'Cirrosis compensada: esquema simplificado', C_AZUL, [
      gp, v.amiodarona ? amio[0] : (g === '3' ? 'Con genotipo 3, sofosbuvir/velpatasvir por 12 semanas solo si no hay la sustitución Y93H.' : (g === 'otro' ? 'O ' + sv.charAt(0).toLowerCase() + sv.slice(1) : 'O sofosbuvir/velpatasvir por 12 semanas, después de conocer el genotipo: en el 3 hay que buscar la sustitución Y93H.')),
      'Ultrasonido en los 6 meses previos, para descartar un carcinoma hepatocelular.', cierre]);
  }
  return r('sin-cirrosis', 'Sin cirrosis: esquema simplificado', C_VERDE, [gp, v.amiodarona ? amio[0] : 'O ' + sv.charAt(0).toLowerCase() + sv.slice(1), 'No hace falta el genotipo. No se ajusta la dosis por enfermedad renal.', 'Revisar interacciones antes de empezar.', cierre]);
}

/* ---------- Profilaxis de la hepatitis B en la inmunosupresión ---------- */

export function profilaxisHepatitisB(v) {
  if (!v.hbsag || !v.antihbc || !v.farmaco) return null;
  const alto = v.farmaco === 'cd20' || v.farmaco === 'tph';
  const meses = v.farmaco === 'cd20' ? 12 : 6;
  if (v.hbsag === 'pos') return { clave: 'profilaxis', meses, titulo: 'HBsAg positivo: profilaxis', color: C_ROJO, detalle: [
    'Medir el DNA del VHB, la ALT y la fibrosis: si cumple criterios de tratamiento, es tratamiento y no profilaxis.',
    'Entecavir, tenofovir disoproxilo o tenofovir alafenamida, antes de la inmunosupresión o al mismo tiempo. No retrasar la quimioterapia.',
    `Mantenerla al menos ${meses} meses después de terminar, y vigilar hasta 12 meses después de suspenderla.`] };
  if (v.antihbc === 'pos' && alto) return { clave: 'profilaxis', meses, titulo: 'Solo anti-HBc, pero con riesgo alto: profilaxis', color: C_ROJO, detalle: [
    (v.farmaco === 'cd20' ? 'Los anti-CD20' : 'El trasplante de células madre') + ' reactiva' + (v.farmaco === 'cd20' ? 'n' : '') + ' la hepatitis B aun con HBsAg negativo y anti-HBs positivo.',
    'Medir el DNA del VHB. Entecavir, tenofovir disoproxilo o tenofovir alafenamida.', `Mantenerla al menos ${meses} meses después de terminar, y vigilar hasta 12 meses después de suspenderla.`] };
  if (v.antihbc === 'pos') return { clave: 'vigilancia', meses: null, titulo: 'Solo anti-HBc: vigilar', color: C_AMBAR, detalle: [
    'ALT, DNA del VHB y HBsAg cada 1 a 3 meses, y hasta 12 meses después de terminar.', 'Antiviral de inmediato si el DNA se vuelve detectable o reaparece el HBsAg.', 'Si no es posible vigilarlo así, la profilaxis es la alternativa razonable.'] };
  return { clave: 'negativo', meses: null, titulo: 'Sin contacto con el virus: no hay riesgo de reactivación', color: C_VERDE, detalle: ['Si el anti-HBs también es negativo, vacunar, de preferencia antes de la inmunosupresión.'] };
}

/* ---------- Exposición a hepatitis A ---------- */

export function exposicionHepatitisA(v) {
  if (!num(v.edad) || !cero(v.dias) || !v.vacunado) return null;
  if (v.vacunado === 'si') return { clave: 'inmune', titulo: 'Ya vacunado o con hepatitis A previa: no necesita profilaxis', color: C_VERDE, detalle: ['Si solo recibió una dosis, completar el esquema.'] };
  if (v.dias > 14) return { clave: 'tarde', titulo: 'Pasaron más de 2 semanas', color: C_AMBAR, detalle: ['La recomendación es darla dentro de las 2 semanas siguientes a la exposición.', 'Vigilar los síntomas hasta 50 días después de la exposición, y vacunar si el riesgo de exponerse continúa.'] };
  const ig = 'inmunoglobulina 0,1 mL/kg IM';
  const pronto = 'Aplicarla cuanto antes. Si se dan las dos, en sitios distintos.';
  if (v.edad < 1) return { clave: 'ig', titulo: 'Menor de 12 meses: inmunoglobulina', color: C_AZUL, detalle: [`Solo ${ig}, sin vacuna.`] };
  if (v.contra) return { clave: 'ig', titulo: 'Vacuna contraindicada: inmunoglobulina', color: C_AZUL, detalle: [`Dar ${ig}.`] };
  if (v.riesgo) return { clave: 'ambas', titulo: 'Vacuna más inmunoglobulina', color: C_AMBAR, detalle: [`Una dosis de vacuna e ${ig}, por la inmunosupresión o la hepatopatía crónica.`, pronto] };
  if (v.edad > 40) return { clave: 'vacuna-ig', titulo: 'Vacuna, con o sin inmunoglobulina', color: C_AZUL, detalle: ['Una dosis de vacuna.', `Añadir ${ig} según el riesgo: edad, otras enfermedades y tipo de exposición.`, pronto] };
  return { clave: 'vacuna', titulo: 'Vacuna, una dosis', color: C_VERDE, detalle: ['No necesita inmunoglobulina.', 'Aplicarla cuanto antes. Con una segunda dosis a los 6 meses o más, la protección es duradera.'] };
}

/* ---------- Descriptores ---------- */

const POSNEG = [{ value: '', label: 'Elige' }, { value: 'pos', label: 'Positivo' }, { value: 'neg', label: 'Negativo' }];

export const calculators = [
  {
    key: 'serologiaHepatitisB', title: 'Serología de la hepatitis B', accent: C_HV,
    subtitle: 'Qué significa el panel triple',
    incompleteMsg: 'Elige los tres resultados.',
    fields: [
      { name: 'hbsag', id: 'shb-hbsag', type: 'select', label: 'HBsAg', options: POSNEG },
      { name: 'antihbc', id: 'shb-antihbc', type: 'select', label: 'Anti-HBc total', options: POSNEG },
      { name: 'antihbs', id: 'shb-antihbs', type: 'select', label: 'Anti-HBs', options: POSNEG },
      { name: 'igm', id: 'shb-igm', type: 'select', label: 'IgM anti-HBc (si se pidió)', options: [{ value: '', label: 'No se pidió' }, { value: 'pos', label: 'Positiva' }, { value: 'neg', label: 'Negativa' }] }
    ],
    compute: v => serologiaHepatitisB(v),
    format: r => formatear(r, 'AASLD 2018, tabla 4.'),
    fragment: r => r.titulo
  },
  {
    key: 'faseHepatitisB', title: 'Fase de la hepatitis B crónica', accent: C_HV,
    subtitle: 'La fase y si toca tratar',
    incompleteMsg: 'Completa sexo, edad, HBeAg, DNA y ALT.',
    fields: [
      { name: 'sexo', id: 'fhb-sexo', type: 'select', label: 'Sexo', row: 'a', options: [{ value: '', label: 'Elige' }, { value: 'varon', label: 'Varón' }, { value: 'mujer', label: 'Mujer' }] },
      { name: 'edad', id: 'fhb-edad', type: 'number', label: 'Edad (años)', placeholder: '38', step: '1', row: 'a' },
      { name: 'hbeag', id: 'fhb-hbeag', type: 'select', label: 'HBeAg', options: POSNEG },
      { name: 'dna', id: 'fhb-dna', type: 'number', label: 'DNA del VHB (UI/mL)', placeholder: '50000', step: '1', row: 'b' },
      { name: 'alt', id: 'fhb-alt', type: 'number', label: 'ALT (U/L)', placeholder: '90', step: '1', row: 'b' },
      { name: 'fibrosis', id: 'fhb-fibrosis', type: 'select', label: 'Fibrosis', options: [
        { value: '', label: 'Sin valorar' },
        { value: 'f01', label: 'F0 a F1' },
        { value: 'f2', label: 'F2 (7 kPa o más)' },
        { value: 'sospecha', label: 'Solo un FIB-4 >1,45, sin elastografía' },
        { value: 'f3', label: 'F3 confirmada (biopsia, o 8 kPa o más y concordante)' },
        { value: 'cirrosis', label: 'Cirrosis compensada (11 kPa o más, o FIB-4 ≥3,25)' },
        { value: 'descompensada', label: 'Cirrosis descompensada' }] },
      { type: 'note', text: 'Para adultos con HBsAg por 6 meses o más, sin tratamiento ni embarazo. La fase se confirma con al menos dos mediciones de ALT y DNA. Si el DNA es indetectable, escribe 0.' }
    ],
    compute: v => faseHepatitisB(v),
    format: r => formatear(r, 'Guía AASLD/IDSA 2025, tabla 1 y figuras 2 a 5. ALT normal: hasta 35 U/L en varones y 25 en mujeres. Con VIH, el tratamiento va dentro del esquema antirretroviral.'),
    fragment: r => r.titulo
  },
  {
    key: 'esquemaHepatitisC', title: 'Hepatitis C: qué esquema le toca', accent: C_HV,
    subtitle: 'FIB-4, cirrosis y tratamiento',
    incompleteMsg: 'Completa edad, AST, ALT, plaquetas y Child-Pugh.',
    fields: [
      { name: 'edad', id: 'ehc-edad', type: 'number', label: 'Edad (años)', placeholder: '52', step: '1', row: 'a' },
      { name: 'plaquetas', id: 'ehc-plaquetas', type: 'number', label: 'Plaquetas (× 10³/µL)', placeholder: '210', step: '1', row: 'a' },
      { name: 'ast', id: 'ehc-ast', type: 'number', label: 'AST (U/L)', placeholder: '60', step: '1', row: 'b' },
      { name: 'alt', id: 'ehc-alt', type: 'number', label: 'ALT (U/L)', placeholder: '75', step: '1', row: 'b' },
      { name: 'kpa', id: 'ehc-kpa', type: 'number', label: 'Elastografía (kPa, opcional)', placeholder: '7,5', step: '0.1', required: false },
      { name: 'child', id: 'ehc-child', type: 'select', label: 'Cirrosis conocida', options: [
        { value: '', label: 'Elige' },
        { value: 'no', label: 'No se conoce cirrosis' },
        { value: 'a', label: 'Child-Pugh A (5 o 6), sin descompensación previa' },
        { value: 'bc', label: 'Child-Pugh B o C (7 o más), o descompensación previa' }] },
      { name: 'genotipo', id: 'ehc-genotipo', type: 'select', label: 'Genotipo (solo importa con cirrosis)', options: [{ value: '', label: 'No se conoce' }, { value: '3', label: '3' }, { value: 'otro', label: '1, 2, 4, 5 o 6' }] },
      { name: 'signos', id: 'ehc-signos', type: 'checkbox', label: 'Hígado nodular, esplenomegalia o biopsia con cirrosis' },
      { name: 'previo', id: 'ehc-previo', type: 'checkbox', label: 'Tratamiento previo para la hepatitis C' },
      { name: 'hbsag', id: 'ehc-hbsag', type: 'checkbox', label: 'HBsAg positivo' },
      { name: 'embarazo', id: 'ehc-embarazo', type: 'checkbox', label: 'Embarazo' },
      { name: 'chc', id: 'ehc-chc', type: 'checkbox', label: 'Carcinoma hepatocelular, confirmado o sospechado' },
      { name: 'trasplante', id: 'ehc-trasplante', type: 'checkbox', label: 'Trasplante de hígado' },
      { name: 'erc', id: 'ehc-erc', type: 'checkbox', label: 'Filtración glomerular menor de 30' },
      { name: 'amiodarona', id: 'ehc-amiodarona', type: 'checkbox', label: 'Toma amiodarona, o la dejó hace menos de 6 meses' },
      { name: 'agudo', id: 'ehc-agudo', type: 'checkbox', label: 'Hepatitis aguda en este momento' }
    ],
    compute: v => esquemaHepatitisC(v),
    format: r => formatear(r, 'Guía AASLD-IDSA, versión 2023.1, para adultos con RNA del VHC positivo. Verificar las interacciones de todos los fármacos antes de empezar.'),
    fragment: r => r.titulo
  },
  {
    key: 'profilaxisHepatitisB', title: 'Hepatitis B antes de inmunosuprimir', accent: C_HV,
    subtitle: 'Profilaxis, vigilancia o nada',
    incompleteMsg: 'Elige los dos resultados y el tratamiento.',
    fields: [
      { name: 'hbsag', id: 'phb-hbsag', type: 'select', label: 'HBsAg', options: POSNEG },
      { name: 'antihbc', id: 'phb-antihbc', type: 'select', label: 'Anti-HBc total', options: POSNEG },
      { name: 'farmaco', id: 'phb-farmaco', type: 'select', label: 'Tratamiento que va a recibir', options: [
        { value: '', label: 'Elige' },
        { value: 'cd20', label: 'Anti-CD20 (rituximab y similares)' },
        { value: 'tph', label: 'Trasplante de células madre' },
        { value: 'otro', label: 'Otra quimioterapia o inmunosupresión' }] }
    ],
    compute: v => profilaxisHepatitisB(v),
    format: r => formatear(r, 'AASLD 2018. No cubre el tratamiento de la hepatitis C ni el trasplante de órgano sólido.'),
    fragment: r => r.titulo
  },
  {
    key: 'exposicionHepatitisA', title: 'Exposición a hepatitis A', accent: C_HV,
    subtitle: 'Vacuna, inmunoglobulina o las dos',
    incompleteMsg: 'Completa la edad, los días y si está vacunado.',
    fields: [
      { name: 'edad', id: 'eha-edad', type: 'number', label: 'Edad (años)', placeholder: '34', step: '0.1', row: 'a' },
      { name: 'dias', id: 'eha-dias', type: 'number', label: 'Días desde la exposición', placeholder: '3', step: '1', row: 'a' },
      { name: 'vacunado', id: 'eha-vacunado', type: 'select', label: 'Vacunado o con hepatitis A previa', options: [{ value: '', label: 'Elige' }, { value: 'no', label: 'No, o no se sabe' }, { value: 'si', label: 'Sí' }] },
      { name: 'riesgo', id: 'eha-riesgo', type: 'checkbox', label: 'Inmunosupresión o hepatopatía crónica' },
      { name: 'contra', id: 'eha-contra', type: 'checkbox', label: 'Vacuna contraindicada' }
    ],
    compute: v => exposicionHepatitisA(v),
    format: r => formatear(r, 'ACIP 2020. Contacto en casa, sexual o por alimentos con un caso confirmado.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
