// topics/paraneoplasicos-primario-desconocido/calculators.js - Estudios, citoqueratinas y plan del primario desconocido; PNS-Care y DELTA-P.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   cupEstudios: [1] tabla 4 y texto. cupQueratinas: [1] tabla 5. cupPlan: [1] tablas 1, 3 y 7 y figura 2.
//   pnsCare: [10]. La tabla 5 es una imagen; los puntos se comprobaron con los ejemplos del texto (6, 9, 5 y 7).
//   deltaP: [12]. 3 puntos o más: más de 90 % con cáncer.

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);

/* ---------- Estudios ---------- */

export function cupEstudios(v) {
  if (!v.sexo || !v.sitio || !v.histo) return null;
  const mujer = v.sexo === 'mujer', adeno = v.histo === 'adeno' || v.histo === 'indif', esc = v.histo === 'escamoso';
  const base = 'Base: exploración completa, biometría, hígado, riñón, calcio, deshidrogenasa láctica y tomografía de tórax, abdomen y pelvis.';
  if (v.histo === 'neuro') return { clave: 'neuro', titulo: 'Tratar como tumor neuroendocrino', color: C_AZUL, detalle: [base, 'Cromogranina A e imagen de receptores de somatostatina.', 'Ya no se considera primario desconocido, aunque no se vea el origen.'] };
  if (v.histo === 'otro') return { clave: 'otro', titulo: 'No es carcinoma de primario desconocido', color: C_AZUL, detalle: ['Linfoma, melanoma, sarcoma y tumor germinal tienen su propio estudio y tratamiento.', 'Referir hoy a la especialidad.'] };
  const x = [];
  if (mujer && adeno) x.push('Mamografía.');
  const S = {
    cuello: () => { x.push('Laringoscopia y exploración de boca y faringe.', 'Resonancia de cabeza y cuello.'); if (esc) x.push('Tomografía por emisión de positrones, si se piensa curar.'); },
    axila: () => { if (mujer) { if (adeno) x.push('Resonancia de mama si la mamografía es normal.'); } else x.push('Explorar mamas y piel: el hombre también tiene cáncer de mama.'); x.push('Revisar la piel del brazo y el tronco.'); },
    ingle: () => { x.push('Explorar ano, genitales y piel de las piernas.'); if (esc) x.push('Puede curarse: tomografía por emisión de positrones antes del tratamiento local.'); },
    media: () => { x.push('Alfafetoproteína y gonadotropina coriónica.'); x.push(mujer ? 'Exploración y ultrasonido ginecológicos si es retroperitoneal.' : 'Ultrasonido testicular.'); x.push('Broncoscopia si hay ganglios en el hilio o síntomas.'); },
    peritoneo: () => { if (mujer) x.push('CA-125.', 'Ultrasonido ginecológico.'); x.push('Endoscopia si hay síntomas, sangre en heces o perfil de colon.'); },
    hueso: () => { if (!mujer) x.push('Antígeno prostático: antes que lo demás.'); x.push('Electroforesis de proteínas: descartar mieloma.', 'Valorar riesgo de fractura.'); },
    higado: () => { x.push('Endoscopia según síntomas, sangre en heces o perfil de colon.', 'La alfafetoproteína no basta para decir que es del hígado.'); },
    cerebro: () => { x.push('Resonancia de cráneo.', 'Mirar con cuidado el pulmón en la tomografía.'); },
    otro: () => { x.push('Endoscopia solo con síntomas, sangre en heces o perfil de colon.'); }
  };
  S[v.sitio]();
  const fav = v.sitio === 'axila' && mujer && adeno ? 'Posible subtipo favorable: tratar como mama.' : v.sitio === 'peritoneo' && mujer && adeno ? 'Posible subtipo favorable: tratar como ovario.' : v.sitio === 'cuello' && esc ? 'Posible subtipo favorable: tratar como cabeza y cuello.' : v.sitio === 'ingle' && esc ? 'Posible subtipo favorable: tratamiento local.' : v.sitio === 'hueso' && !mujer && adeno ? 'Si el antígeno prostático está alto: tratar como próstata.' : '';
  return { clave: fav ? 'favorable' : 'dirigido', titulo: fav ? 'Estudio dirigido: puede ser favorable' : 'Estudio dirigido', color: fav ? C_VERDE : C_AMBAR, detalle: [base, ...x, ...(fav ? [fav] : []), 'Guardar tejido para secuenciación.'] };
}

/* ---------- Citoqueratinas ---------- */

const PERFIL = {
  'pos-neg': 'Pulmón, mama, tiroides, endometrio, ovario, cuello uterino, glándula salival, páncreas o vía biliar.',
  'neg-pos': 'Colon y recto, o carcinoma de células de Merkel.',
  'pos-pos': 'Páncreas, vía biliar, urotelio u ovario mucinoso.',
  'neg-neg': 'Próstata, riñón, hígado, escamosos, o pulmón de células pequeñas.'
};
const MARC = {
  ttf1: ['TTF1 o napsina A', 'pulmón (adenocarcinoma). Con tiroglobulina o PAX8: tiroides', ['pos-neg']],
  gata3: ['GATA3, mamaglobina o receptor de estrógeno', 'mama', ['pos-neg']],
  cdx2: ['CDX2 o SATB2', 'colon', ['neg-pos']],
  psa: ['Antígeno prostático o NKX3.1', 'próstata', ['neg-neg']],
  wt1: ['WT1 con CA-125', 'ovario seroso', ['pos-neg']],
  higado: ['Arginasa 1 o Hep Par 1', 'hígado', ['neg-neg']],
  rinon: ['CD10 con marcador de riñón', 'riñón', ['neg-neg']],
  p63: ['p63 o CK5/6', 'carcinoma escamoso', ['neg-neg', 'pos-neg']]
};

export function cupQueratinas(v) {
  if (!v.ck7 || !v.ck20) return null;
  const k = `${v.ck7}-${v.ck20}`, m = MARC[v.marcador];
  const det = [`Por citoqueratinas: ${PERFIL[k].charAt(0).toLowerCase()}${PERFIL[k].slice(1)}`];
  if (!m) return { clave: k, titulo: k === 'neg-pos' ? 'Orienta a colon' : 'Falta un marcador de órgano', color: k === 'neg-pos' ? C_VERDE : C_AZUL, detalle: [...det, k === 'neg-pos' ? 'Pedir CDX2 o SATB2, y colonoscopia.' : 'Elegir el marcador según sexo y sitio, para no gastar tejido.', ...(k === 'pos-neg' ? ['Es el perfil más común y el que menos orienta.'] : [])] };
  const va = m[2].includes(k);
  return { clave: `${k}-${v.marcador}${va ? '' : '-discordante'}`, titulo: va ? `Orienta a ${m[1].split(' (')[0].split('.')[0]}` : 'Resultado que no concuerda', color: va ? C_VERDE : C_AMBAR, detalle: [...det, `${m[0]}: ${m[1]}.`, va ? 'Buscar ese órgano y confirmar que el cuadro concuerda.' : 'El marcador y las citoqueratinas apuntan a sitios distintos: revisar con patología.', 'Sugiere el origen. No basta para elegir el tratamiento.'] };
}

/* ---------- Pronóstico y plan ---------- */

const FAV = {
  mama: ['Ganglio axilar aislado en mujer', 'cáncer de mama'], ovario: ['Adenocarcinoma papilar en peritoneo, mujer', 'cáncer de ovario'], prostata: ['Metástasis óseas densas con antígeno prostático alto', 'cáncer de próstata'],
  cuello: ['Escamoso en ganglio del cuello', 'cáncer de cabeza y cuello'], colon: ['Perfil de colon (CK20+, CK7-, CDX2+)', 'cáncer de colon'], rinon: ['Perfil de riñón', 'cáncer de riñón'], unica: ['Lesión única o pocas y resecables', '']
};
const BLANCO = { ntrk: 'Fusión NTRK: larotrectinib o entrectinib.', msi: 'Microsatélites inestables o carga mutacional alta: inmunoterapia.', braf: 'BRAF V600E: inhibidor de BRAF con inhibidor de MEK.', ret: 'Fusión RET: inhibidor de RET.', fgfr: 'Alteración de FGFR: inhibidor de FGFR.', alk: 'Fusión ALK: inhibidor de ALK.' };

export function cupPlan(v) {
  const e = v.ecog === '' || v.ecog == null ? null : Number(v.ecog);
  if (!v.subtipo || e === null || !(e >= 0 && e <= 4)) return null;
  const f = FAV[v.subtipo], pal = 'Cuidados paliativos desde ahora, junto con el resto.';
  if (f) return { clave: 'fav-' + v.subtipo, titulo: 'Subtipo favorable', color: C_VERDE, detalle: [
    v.subtipo === 'unica' ? 'Cirugía si es posible; si no, radioterapia con intención de control.' : `Tratar como ${f[1]}.`,
    v.subtipo === 'unica' ? 'Antes: tomografía por emisión de positrones, para confirmar que es la única.' : 'Referir a esa clínica, aunque el primario no aparezca.',
    ...(e > 2 ? ['Mal estado funcional: ajustar la intensidad, y revisar si es por el tumor y puede mejorar.', pal] : [])] };
  if (e > 2) return { clave: 'soporte', titulo: 'Desfavorable: cuidados de soporte', color: C_ROJO, detalle: ['Con ECOG mayor de 2, la guía sugiere no dar quimioterapia.', 'Confirmar antes que no sea linfoma, tumor germinal ni neuroendocrino: pueden responder aun con mal estado.', pal] };
  const buen = e <= 1 && v.ldh === 'normal';
  const b = BLANCO[v.blanco];
  return { clave: (b ? 'blanco' : buen ? 'mejor' : 'peor'), titulo: b ? 'Desfavorable, con un blanco tratable' : 'Desfavorable: quimioterapia y secuenciación', color: C_AMBAR, detalle: [
    'Platino con taxano, gemcitabina o irinotecán.',
    ...(b ? [b, 'Decidir en sesión con oncología y patología molecular.'] : v.blanco === 'ninguno' ? ['Sin blanco tratable: seguir con quimioterapia y valorar un ensayo clínico.'] : ['Pedir la secuenciación hoy. No esperar el resultado para iniciar.']),
    v.ldh === '' || v.ldh == null ? 'Medir la deshidrogenasa láctica: define el pronóstico.' : buen ? 'ECOG 0 a 1 y deshidrogenasa normal: el grupo con mejor evolución.' : 'Pronóstico menor por estado funcional o deshidrogenasa láctica.', pal] };
}

/* ---------- PNS-Care ---------- */

export function pnsCare(v) {
  const P = { alto: 3, intermedio: 2, otro: 0, opsoclono: 3 }, A = { alto: 3, intermedio: 2, bajo: 0 }, K = { si: 4, raro: 1, menos2: 1, mas2: 0 };
  if (!(v.cuadro in P) || !(v.anticuerpo in A) || !(v.cancer in K)) return null;
  const t = P[v.cuadro] + A[v.anticuerpo] + K[v.cancer];
  const oms = v.cuadro === 'opsoclono' && v.cancer === 'si';
  const n = t >= 8 || oms ? 'definido' : t >= 6 ? 'probable' : t >= 4 ? 'posible' : 'no';
  const T = { definido: 'síndrome paraneoplásico definido', probable: 'probable', posible: 'posible', no: 'no alcanza para el diagnóstico' };
  const sinTumor = v.cancer === 'menos2' || v.cancer === 'raro';
  return { clave: n, total: t, titulo: `${t} ${t === 1 ? 'punto' : 'puntos'}: ${T[n]}`, color: n === 'definido' ? C_ROJO : n === 'no' ? C_AZUL : C_AMBAR, detalle: [
    ...(oms && t < 8 ? ['Opsoclono con mioclonías y neuroblastoma o cáncer de pulmón de células pequeñas: se acepta como definido sin anticuerpo.'] : []),
    ...(v.cancer === 'si' ? ['Tratar el tumor cuanto antes, con neurología.'] : []),
    ...(v.cancer === 'raro' ? ['El tumor no es el habitual para ese anticuerpo: buscar un segundo tumor, o demostrar que expresa el antígeno.'] : []),
    ...(sinTumor && P[v.cuadro] === 3 && A[v.anticuerpo] === 3 ? ['Riesgo alto: repetir la búsqueda cada 4 a 6 meses durante 2 años.'] : v.cancer === 'menos2' && n !== 'no' ? ['Buscar el tumor ahora. El puntaje cambia si aparece, o si pasan 2 años sin él.'] : []),
    ...(v.cancer === 'mas2' ? ['Dos años sin tumor: es menos probable que sea paraneoplásico.'] : []),
    ...(n === 'no' ? ['Buscar otra causa: infección, metabólica, tóxica o degenerativa.'] : ['No espera: valorar inmunoterapia temprana.'])] };
}

/* ---------- DELTA-P ---------- */

const D = [['bulbar', 'habla, deglución o cuello débiles'], ['erectil', 'disfunción eréctil'], ['peso', 'pérdida de peso'], ['tabaco', 'tabaco'], ['edad', '50 años o más'], ['karnofsky', 'Karnofsky menor de 70']];

export function deltaP(v) {
  const xs = D.filter(([k]) => v[k]), t = xs.length, alto = t >= 3;
  return { clave: alto ? 'alto' : 'bajo', total: t, titulo: `${t} de 6 puntos: ${alto ? 'más de 90 % tiene cáncer' : 'riesgo menor, pero no nulo'}`, color: alto ? C_ROJO : C_AMBAR, detalle: [
    ...(t ? [`Suma: ${xs.map(x => x[1]).join(', ')}.`] : []),
    'Tomografía de tórax a todos, sin importar el puntaje.', 'Si es normal: tomografía por emisión de positrones.',
    alto ? 'Si tampoco muestra tumor: repetir cada 3 meses, al menos 2 años.' : 'Si tampoco muestra tumor: repetir cada 6 meses, al menos 2 años.',
    ...(alto ? ['Neumología u oncología ahora.'] : [])] };
}

/* ---------- Descriptores ---------- */

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, xs) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elegir' }, ...xs.map(([value, l]) => ({ value, label: l }))] });

export const calculators = [
  {
    key: 'cupEstudios', title: 'Primario desconocido: qué estudios pedir', accent: '#6b4a5a',
    subtitle: 'Según sexo, sitio e histología',
    incompleteMsg: 'Elige sexo, sitio de la metástasis e histología.',
    fields: [
      sel('sexo', 'pnd-e-sex', 'Sexo', [['mujer', 'Mujer'], ['hombre', 'Hombre']]),
      sel('sitio', 'pnd-e-sit', 'Sitio principal', [['cuello', 'Ganglio del cuello'], ['axila', 'Ganglio de la axila'], ['ingle', 'Ganglio de la ingle'], ['media', 'Mediastino o retroperitoneo'], ['peritoneo', 'Peritoneo'], ['hueso', 'Hueso'], ['higado', 'Hígado'], ['cerebro', 'Cerebro'], ['otro', 'Otro o varios']]),
      sel('histo', 'pnd-e-his', 'Histología', [['adeno', 'Adenocarcinoma'], ['indif', 'Carcinoma poco diferenciado'], ['escamoso', 'Carcinoma escamoso'], ['neuro', 'Neuroendocrino'], ['otro', 'Linfoma, melanoma, sarcoma o germinal']])
    ],
    compute: v => cupEstudios(v),
    format: r => formatear(r, 'SEOM-GECOD, actualización 2025. Los síntomas de la persona pueden justificar otros estudios.'),
    fragment: r => r.titulo
  },
  {
    key: 'cupQueratinas', title: 'Citoqueratinas 7 y 20', accent: '#4a5a73',
    subtitle: 'A qué órgano se parece la metástasis',
    incompleteMsg: 'Elige el resultado de CK7 y de CK20.',
    fields: [
      sel('ck7', 'pnd-q-c7', 'CK7', [['pos', 'Positiva'], ['neg', 'Negativa']]), sel('ck20', 'pnd-q-c20', 'CK20', [['pos', 'Positiva'], ['neg', 'Negativa']]),
      sel('marcador', 'pnd-q-mar', 'Marcador positivo (opcional)', Object.entries(MARC).map(([k, m]) => [k, m[0]]))
    ],
    compute: v => cupQueratinas(v),
    format: r => formatear(r, 'SEOM-GECOD, actualización 2025. Hay excepciones frecuentes: la interpretación final es del patólogo.'),
    fragment: r => r.titulo
  },
  {
    key: 'cupPlan', title: 'Primario desconocido: pronóstico y plan', accent: '#3f6b52',
    subtitle: 'Subtipo, estado funcional y blanco molecular',
    incompleteMsg: 'Elige el subtipo y el estado funcional.',
    fields: [
      sel('subtipo', 'pnd-p-sub', 'Subtipo', [...Object.entries(FAV).map(([k, f]) => [k, f[0]]), ['ninguno', 'Ninguno de los anteriores']]),
      sel('ecog', 'pnd-p-eco', 'Estado funcional (ECOG)', [['0', '0: actividad normal'], ['1', '1: trabajo ligero'], ['2', '2: se vale solo, no trabaja'], ['3', '3: más de la mitad del día en cama'], ['4', '4: en cama todo el día']]),
      sel('ldh', 'pnd-p-ldh', 'Deshidrogenasa láctica', [['normal', 'Normal'], ['alta', 'Alta']]),
      sel('blanco', 'pnd-p-bla', 'Secuenciación', [['ninguno', 'Sin blanco tratable'], ['ntrk', 'Fusión NTRK'], ['msi', 'Microsatélites inestables o carga mutacional alta'], ['braf', 'BRAF V600E'], ['ret', 'Fusión RET'], ['fgfr', 'Alteración de FGFR'], ['alk', 'Fusión ALK']])
    ],
    compute: v => cupPlan(v),
    format: r => formatear(r, 'SEOM-GECOD, actualización 2025. La decisión final es de oncología, con la persona.'),
    fragment: r => r.titulo
  },
  {
    key: 'pnsCare', title: 'PNS-Care: síndrome neurológico paraneoplásico', accent: '#5a3d7a',
    subtitle: 'Cuadro, anticuerpo y cáncer',
    incompleteMsg: 'Elige una opción en cada campo.',
    fields: [
      sel('cuadro', 'pnd-n-cua', 'Cuadro clínico', [['alto', 'Alto riesgo: límbica, cerebeloso rápido, sensitiva, Lambert-Eaton'], ['opsoclono', 'Alto riesgo: opsoclono con mioclonías'], ['intermedio', 'Riesgo intermedio: tallo, Morvan, mielopatía, persona rígida'], ['otro', 'Otro cuadro']]),
      sel('anticuerpo', 'pnd-n-ant', 'Anticuerpo', [['alto', 'Alto riesgo: Hu, Yo, Ri, Ma2, CV2, anfifisina, SOX1'], ['intermedio', 'Intermedio: canal de calcio, NMDA, AMPA, GABA-B, CASPR2'], ['bajo', 'Bajo riesgo o negativo']]),
      sel('cancer', 'pnd-n-can', 'Cáncer', [['si', 'Encontrado, compatible con el cuadro'], ['raro', 'Encontrado, no habitual para el anticuerpo'], ['menos2', 'No encontrado, menos de 2 años'], ['mas2', 'No encontrado, 2 años o más']])
    ],
    compute: v => pnsCare(v),
    format: r => formatear(r, 'Graus 2021. Antes hay que descartar otras causas. Un anticuerpo que no concuerda con el cuadro puede ser falso positivo.'),
    fragment: r => r.titulo
  },
  {
    key: 'deltaP', title: 'DELTA-P: cáncer en el Lambert-Eaton', accent: '#3d5a73',
    subtitle: 'Datos presentes en los primeros 3 meses',
    incompleteMsg: 'Marca los datos presentes.',
    fields: [chk('bulbar', 'pnd-d-bul', 'Habla, deglución o cuello débiles'), chk('erectil', 'pnd-d-ere', 'Disfunción eréctil (hombres)'), chk('peso', 'pnd-d-pes', 'Perdió 5 % o más de peso'), chk('tabaco', 'pnd-d-tab', 'Fumaba al inicio de los síntomas'), chk('edad', 'pnd-d-eda', '50 años o más'), chk('karnofsky', 'pnd-d-kar', 'Karnofsky menor de 70: necesita ayuda')],
    compute: v => deltaP(v),
    format: r => formatear(r, 'Wiendl 2023. La guía pide repetir cada 3 a 6 meses según el riesgo.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
