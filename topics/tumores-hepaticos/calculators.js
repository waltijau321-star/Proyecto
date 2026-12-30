// topics/tumores-hepaticos/calculators.js - diez ayudas para decidir. Las funciones son puras y se exportan para probarlas.
// Umbrales: AASLD 2023 y BSG 2024 (vigilancia, resultado, trasplante, sistémico), ESGAR 2024 (LR-5), BCLC 2022, ALBI (Demirtas 2021),
// PAGE-B (Ferreira da Silva 2022), Reguram 2024 (adenoma), Corea 2025 (quiste infectado), Zaoui 2026 (absceso).


const C_ROJO = '#8c3a34', C_NARANJA = '#a8562a', C_AMBAR = '#8a6a2e', C_VERDE = '#3f6b52', C_AZUL = '#3d5a73', C_MORADO = '#5a4a7a';
const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => typeof x === 'number' && Number.isFinite(x) && x >= 0;
const R = (clave, titulo, color, detalle, extra = {}) => ({ clave, titulo, color, detalle: detalle.filter(Boolean), ...extra });
const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const op = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder, required: false });
const nu = (name, id, label, placeholder, step = '1') => ({ name, id, type: 'number', step, label, placeholder });
const sel = (name, id, label, options) => ({ name, id, type: 'select', label, options: [{ value: '', label: 'Elige' }, ...options] });
const selOp = (...a) => ({ ...sel(...a), required: false });
const o = (value, label) => ({ value, label });

// 1. ¿A quién vigilar? (AASLD tabla 1; BSG tabla 2)
export function vigilar(v) {
  if (!v.hig) return null;
  const si = (t, ...m) => R('si', 'Vigilar cada 6 meses', C_NARANJA, [t, ...m, 'Ultrasonido más AFP. Dejar la próxima cita hecha.']);
  if (v.limitado) return R('no', 'No vigilar por ahora', C_AZUL, ['Otra enfermedad o su estado general no permitirían tratar el tumor.', 'Explicarlo y volver a decidir si mejora.']);
  if (v.hig === 'childc') return v.trasplante ? si('Child C que espera trasplante: encontrar un tumor cambia su lugar en la lista.') : R('no', 'No vigilar', C_AZUL, ['Child C sin opción de trasplante: hallar el tumor no le daría beneficio.', 'Si la opción de trasplante cambia, empezar.']);
  if (v.hig === 'childab') return si('Cirrosis: 1 a 8 % desarrolla carcinoma cada año.', 'Aplica aunque la hepatitis C esté curada.');
  if (v.hig === 'vhc') return R('norutina', 'No se recomienda de rutina', C_VERDE, ['Hepatitis C curada con fibrosis F3, sin cirrosis: riesgo menor de 0.2 % al año según la guía de Estados Unidos.', 'Revisar que de verdad no haya cirrosis.']);
  if (v.hig === 'grasa') return R('norutina', 'No se recomienda de rutina', C_VERDE, ['Hígado graso sin cirrosis: el riesgo individual es bajo.', 'Medir la fibrosis: si hay cirrosis, vigilar.']);
  if (v.hig === 'vhb') {
    const m = [];
    if (v.familia) m.push('Familiar con carcinoma hepatocelular.');
    if (v.africa) m.push('Origen africano: puede aparecer desde joven.');
    if (v.endemica && num(v.edad) && ((v.sexo === 'h' && v.edad > 40) || (v.sexo === 'm' && v.edad > 50))) m.push(v.sexo === 'h' ? 'Hombre de zona endémica mayor de 40 años.' : 'Mujer de zona endémica mayor de 50 años.');
    if (num(v.pageb) && v.pageb >= 10) m.push(`PAGE-B de ${v.pageb}: 10 o más.`);
    if (m.length) return si('Hepatitis B sin cirrosis, con riesgo:', ...m);
    if (!num(v.pageb) && (!num(v.edad) || !v.sexo)) return null;
    return R('bajo', 'Todavía no cumple para vigilar', C_VERDE, [num(v.pageb) ? `PAGE-B de ${v.pageb}: riesgo bajo.` : 'Calcular PAGE-B si toma antiviral: con 10 o más se vigila.', 'Volver a valorar cada año: la edad suma.']);
  }
  return null;
}

// 2. PAGE-B
export function pageb(v) {
  const { edad, plaq } = v;
  if (!num(edad) || !num(plaq) || !v.sexo || edad < 16 || !plaq) return null;
  const miles = plaq >= 2000 ? plaq / 1000 : plaq;
  const e = edad < 30 ? 0 : edad < 40 ? 2 : edad < 50 ? 4 : edad < 60 ? 6 : edad < 70 ? 8 : 10;
  const s = v.sexo === 'h' ? 6 : 0, p = miles >= 200 ? 0 : miles >= 100 ? 6 : 9;
  const total = e + s + p, d = [`Edad: ${e}. Sexo: ${s}. Plaquetas: ${p}.`];
  if (total >= 18) return R('alto', `PAGE-B ${total}: riesgo alto`, C_ROJO, [...d, 'Ultrasonido y AFP cada 6 meses.', 'Buscar cirrosis que no se haya reconocido.'], { total });
  if (total >= 10) return R('medio', `PAGE-B ${total}: riesgo intermedio`, C_AMBAR, [...d, 'Ultrasonido y AFP cada 6 meses.'], { total });
  return R('bajo', `PAGE-B ${total}: riesgo bajo`, C_VERDE, [...d, 'Casi ninguno desarrolla carcinoma en 5 años con antiviral.', 'Con cirrosis, familiar con carcinoma u origen africano se vigila igual.'], { total });
}

// 3. Resultado de la vigilancia
export function resultado(v) {
  const afp = num(v.afp) ? v.afp : null;
  const estudiar = (...m) => R('estudiar', 'TAC o resonancia en varias fases', C_ROJO, [...m, 'Pedirla ahora, con cita.', 'Mientras tanto: pruebas hepáticas y carga viral si tiene hepatitis B.']);
  if (!v.nod) return null;
  if (v.nod === 'grande') return estudiar('Nódulo de 1 cm o más.', afp !== null && afp < 20 && 'La AFP normal no lo descarta.');
  if (afp !== null && afp >= 20) return estudiar(`AFP de ${afp} ng/mL: 20 o más.`, v.nod !== 'chico' && 'Un ultrasonido limpio no basta.', 'Un brote de hepatitis, un embarazo u otro tumor también la suben.');
  if (v.sube) return estudiar('La AFP va subiendo, aunque no llegue a 20.');
  if (v.nod === 'chico') return R('corto', 'Repetir en 3 a 6 meses', C_AMBAR, ['Nódulo de menos de 1 cm: casi siempre es benigno.', 'Ultrasonido y AFP.', 'Si sigue igual en dos controles: regresar a cada 6 meses.', afp === null && 'Falta la AFP.']);
  if (v.nod === 'mal') return R('mal', 'No cuenta como normal', C_AMBAR, ['El hígado no se vio bien.', 'Usar resonancia o TAC para vigilar.', afp === null && 'Falta la AFP.']);
  if (afp === null) return R('falta', 'Falta la AFP', C_AZUL, ['El ultrasonido solo pierde más carcinomas tempranos.', 'Completar y volver a calcular.']);
  return R('normal', 'Repetir en 6 meses', C_VERDE, ['Sin nódulos y AFP baja.', 'Dejar hecha la siguiente cita.']);
}

// 4. LR-5
export function lirads(v) {
  if (!v.riesgo) return null;
  if (v.riesgo === 'no') return R('noaplica', 'LI-RADS no aplica', C_NARANJA, ['Sin cirrosis, hepatitis B crónica ni carcinoma previo, la misma imagen puede ser un adenoma o una metástasis.', 'Si se sospecha carcinoma: biopsia.']);
  if (v.vena) return R('tiv', 'Tumor dentro de una vena (LR-TIV)', C_ROJO, ['Es maligno, pero no siempre hepatocelular.', 'Valorar biopsia en equipo.', 'Es etapa BCLC C.']);
  if (v.borde) return R('lrm', 'Probable LR-M: biopsia', C_ROJO, ['Brilla solo el borde o parece una diana: es maligno casi siempre.', 'Puede ser colangiocarcinoma, metástasis o hepatocelular.']);
  if (!num(v.mm) || !v.mm) return null;
  const n = [v.lavado, v.capsula, v.crece].filter(Boolean).length;
  const no = (...m) => R('no5', 'No llega a LR-5', C_AMBAR, [...m, 'Radiología dirá si es LR-3 o LR-4.', 'LR-4: equipo, biopsia o imagen antes de 3 meses. LR-3: repetir en 3 a 6 meses.']);
  if (!v.realce) return no('Sin realce arterial de toda la lesión no puede ser LR-5.');
  if (v.mm < 10) return no('Mide menos de 10 mm.');
  if ((v.mm >= 20 && n >= 1) || (v.mm < 20 && (v.lavado || v.crece))) return R('lr5', 'LR-5: es carcinoma hepatocelular', C_ROJO, ['Certeza de 95 a 99 %. No hace falta biopsia para confirmarlo.', 'Ahora: etapa, función del hígado y equipo.', 'Algunas guías piden biopsia antes del tratamiento sistémico.']);
  return no(v.mm < 20 ? 'De 10 a 19 mm necesita, además del realce, lavado o crecimiento.' : 'De 20 mm o más necesita, además del realce, lavado, cápsula o crecimiento.');
}

// 5. ALBI. Albúmina en g/dL y bilirrubina en mg/dL; la fórmula usa g/L y µmol/L.
export function albi(v) {
  const { alb, bili } = v;
  if (!num(alb) || !num(bili) || !alb || !bili) return null;
  if (alb > 7) return R('unidad', 'Revisar la unidad', C_AMBAR, ['La albúmina va en g/dL: 35 g/L se escribe 3.5.']);
  const x = Math.log10(bili * 17.1) * 0.66 - alb * 10 * 0.085, p = Math.round(x * 100) / 100, t = p.toFixed(2).replace('-', '−');
  const g = p <= -2.60 ? 1 : p <= -1.39 ? 2 : 3;
  return R('g' + g, `ALBI ${t}: grado ${g}`, [C_VERDE, C_AMBAR, C_ROJO][g - 1], [
    ['Buena reserva del hígado.', 'Reserva intermedia. Es el grupo más mezclado: ver también ascitis y varices.', 'Reserva mala: casi todo tratamiento del tumor puede dañar más.'][g - 1],
    'No mide ascitis, encefalopatía ni hipertensión portal: usarlo junto con Child-Pugh.'], { valor: p, grado: g });
}

// 6. BCLC 2022
export function bclc(v) {
  if (!v.ecog || !v.hig) return null;
  if (v.ecog === 'e34') return R('D', 'Etapa D', C_MORADO, ['ECOG 3 o 4: tratar los síntomas y apoyo paliativo.', 'Antes, preguntar si algo se puede corregir.', 'Mediana de unos 3 meses.']);
  if (v.hig === 'malsin') return R('D', 'Etapa D', C_MORADO, ['Hígado muy dañado, sin opción de trasplante.', 'Tratar los síntomas: el tratamiento del tumor no alarga la vida.', 'Mediana de unos 3 meses.']);
  if (v.vasos || v.fuera) return R('C', 'Etapa C: avanzada', C_ROJO, [v.vasos ? 'Invade vasos.' : 'Hay tumor fuera del hígado.', v.hig === 'malcon' ? 'Con esto ya no es candidato a trasplante: con el hígado descompensado pasa a etapa D.' : 'Tratamiento sistémico. Ver la calculadora de primera línea.', 'Mediana de unos 2 años con tratamiento.']);
  if (v.hig === 'malcon') return R('tx', 'Valorar trasplante primero', C_NARANJA, ['Hígado descompensado con posible trasplante: el hígado manda.', 'Revisar si cumple Milán.', 'Si no lo cumple ni se puede reducir: etapa D.']);
  if (v.ecog === 'e12') return R('C', 'Etapa C: avanzada', C_ROJO, ['Los síntomas del cáncer (ECOG 1 o 2) la definen, aunque no invada vasos.', 'Si el mal estado se debe a otra enfermedad, no cuenta: volver a calcular con ECOG 0.', 'Tratamiento sistémico; Child A y ECOG 0 o 1 son quienes más ganan.']);
  if (!num(v.n) || !v.n || !num(v.cm) || !v.cm) return null;
  if (v.n === 1 && v.cm <= 2) return R('0', 'Etapa 0: muy temprana', C_VERDE, ['Un tumor de 2 cm o menos.', 'Ablación o resección.', 'Mediana mayor de 5 años.']);
  if (v.n === 1) return R('A', 'Etapa A: temprana', C_VERDE, ['Un solo tumor, de cualquier tamaño.', 'Sin hipertensión portal: resección. Con ella: valorar trasplante. Hasta 3 cm: ablación.', 'Mediana mayor de 5 años.']);
  if (v.n <= 3 && v.cm <= 3) return R('A', 'Etapa A: temprana', C_VERDE, ['Dos o tres nódulos de 3 cm o menos.', 'Trasplante primero. Si no se puede: ablación o quimioembolización.', 'Mediana mayor de 5 años.']);
  return R('B', 'Etapa B: intermedia', C_AMBAR, ['Varios nódulos que pasan de los límites de la etapa A.', 'Reducir para trasplante, tratar por la arteria o sistémico, según cuánto tumor hay.', 'Mediana de unos 2.5 años.']);
}

// 7. Milán y reducción (UNOS-DS)
export function milan(v) {
  if (v.vasos || v.fuera) return R('no', 'No es candidato a trasplante', C_ROJO, [v.vasos && 'Invasión de vasos grandes.', v.fuera && 'Tumor fuera del hígado.', 'Tratamiento sistémico si el hígado y el estado general lo permiten.']);
  const { n, cm } = v;
  if (!num(n) || !n || !num(cm) || !cm) return null;
  const alta = num(v.afp) && v.afp > 1000 ? 'AFP mayor de 1,000 ng/mL: bajarla a menos de 500 antes de enlistar.' : '';
  if ((n === 1 && cm <= 5) || (n >= 2 && n <= 3 && cm <= 3)) return R(alta ? 'afp' : 'dentro', alta ? 'Dentro de Milán, pero la AFP lo frena' : 'Dentro de Milán', alta ? C_AMBAR : C_VERDE, [alta, 'Referir a un centro de trasplante.', n === 1 && cm < 2 && 'Con menos de 2 cm no recibe prioridad: tratar o vigilar de cerca.', 'Si la espera pasa de 6 meses: tratamiento local para que no crezca.']);
  const forma = n === 1 ? cm <= 8 : n <= 3 ? cm <= 5 : n <= 5 ? cm < 3 : false;
  if (forma && n > 1 && !num(v.suma)) return R('suma', 'Falta la suma de los diámetros', C_AZUL, ['Sumar el diámetro mayor de cada nódulo.', 'Hasta 8 cm se puede intentar reducir el tumor.']);
  if (forma && (n === 1 || v.suma <= 8)) return R('reducir', 'Fuera de Milán: reducir y volver a medir', C_AMBAR, ['Ablación, quimioembolización o radioembolización.', 'Si entra en Milán y se mantiene: valorar trasplante.', alta]);
  return R('fuera', 'Demasiado tumor para trasplante', C_NARANJA, ['Pasa los límites que se usan para intentar reducirlo.', 'Tratamiento por la arteria o sistémico. Si responde muy bien, un centro de trasplante puede volver a verlo.', alta]);
}

// 8. Sistémico, primera línea
export function sistemico(v) {
  if (!v.child || !v.ecog) return null;
  if (v.child === 'c' || v.ecog === 'e34') return R('sintomas', 'Tratar los síntomas', C_MORADO, ['Con Child B avanzado (9), Child C o ECOG 3 o 4 el tratamiento daña más de lo que ayuda.', 'Apoyo paliativo. Preguntar si algo se puede corregir.']);
  const inm = v.trasplante || v.autoinmune;
  const tki = [v.trasplante && 'Trasplante previo: la inmunoterapia puede hacer que se pierda el injerto.', v.autoinmune && 'Enfermedad autoinmune moderada o grave: riesgo de brote.'];
  if (v.child === 'b' || v.ecog === 'e2') return R('caso', 'Decidir caso por caso', C_AMBAR, [...tki, 'Los estudios incluyeron casi solo a Child A con ECOG 0 o 1.', inm ? 'Opciones: sorafenib o lenvatinib, con dosis cuidadosa.' : 'Opciones: sorafenib, lenvatinib o un anti-PD-1 solo.', 'Hablar de lo que se espera ganar. Paliativos desde ahora.']);
  if (inm) return R('tki', 'Sorafenib o lenvatinib', C_AMBAR, [...tki, 'Vigilar presión, proteína en orina y piel de manos y pies.']);
  if (v.vegf) return R('dt', 'Durvalumab con tremelimumab', C_AZUL, ['Bevacizumab no conviene: proteína en orina, presión sin control, trombosis arterial o cirugía reciente.', 'Vigilar inflamación por inmunoterapia: piel, intestino, hígado, pulmón y tiroides.']);
  if (!v.endo) return null;
  if (v.endo === 'no') return R('endoscopia', 'Primero, endoscopia', C_NARANJA, ['Bevacizumab aumenta el sangrado: se necesita una endoscopia de los últimos 6 meses.', 'Varices grandes: ligadura o carvedilol antes de empezar.', 'Si no se puede hacer pronto: durvalumab con tremelimumab.']);
  if (v.endo === 'riesgo') return R('dt', 'Durvalumab con tremelimumab', C_AZUL, ['Varices de alto riesgo o sangrado reciente: evitar bevacizumab.', 'Tratar las varices de todos modos.']);
  return R('ab', 'Atezolizumab con bevacizumab', C_VERDE, ['También es válido durvalumab con tremelimumab.', 'Vigilar presión, proteína en orina y sangrado.', 'HBsAg positivo: antiviral antes de empezar.']);
}

// 9. Adenoma
export function adenoma(v) {
  if (v.sangra) return R('sangra', 'Está sangrando: embolizar', C_ROJO, ['Estabilizar, cruzar sangre y avisar a radiología intervencionista.', 'Cirugía de urgencia solo si no se controla.', 'Nueva imagen a los 3 a 6 meses para decidir si se quita.']);
  if (!v.sexo) return null;
  if (v.sexo === 'h') return R('operar', 'Operar a cualquier tamaño', C_ROJO, ['En un hombre el riesgo de cáncer es mayor.', 'Preguntar por anabólicos y suspenderlos.']);
  if (v.bcat) return R('operar', 'Operar', C_ROJO, ['β-catenina con mutación en el exón 3: el subtipo que más se vuelve cáncer.', v.embarazo && 'Embarazo: planear en equipo; si hay que intervenir, mejor en el segundo trimestre.']);
  if (!num(v.cm) || !v.cm) return null;
  if (v.embarazo) return R('embarazo', 'Vigilar en cada trimestre', C_AMBAR, ['Ultrasonido por trimestre.', v.cm > 5 ? 'Mide más de 5 cm: equipo de hígado y obstetricia ahora. Si hay que intervenir, mejor en el segundo trimestre.' : 'Con 5 cm o menos no hay que interrumpir el embarazo.', 'Dolor súbito: urgencias.']);
  if (!v.cambios) return R('cambios', 'Primero, quitar las hormonas', C_AMBAR, ['Suspender estrógenos o andrógenos y bajar de peso.', 'Resonancia a los 6 meses.', v.cm > 5 && 'Mide más de 5 cm: que la vea cirugía desde ahora.']);
  if (v.cm > 5 || v.crece) return R('operar', 'Operar', C_ROJO, [v.cm > 5 && 'Sigue por arriba de 5 cm después de 6 meses.', v.crece && 'Creció más de 20 %.', 'Si no se puede operar: embolización o ablación.']);
  return R('vigilar', 'Vigilar con resonancia', C_VERDE, ['5 cm o menos y estable.', 'Resonancia al año y luego cada año.', 'Seguir sin estrógenos.']);
}

// 10. Quiste infectado o absceso
export function drenar(v) {
  if (!v.tipo) return null;
  if (v.hidatid) return R('hidatid', 'No puncionar todavía', C_ROJO, ['Primero serología e imagen: si es hidatídico, la punción puede causar anafilaxia.', 'Ver «Parasitosis intestinales y tisulares».', v.choque && 'Choque: reanimar, antibiótico y equipo de inmediato.']);
  if (v.tipo === 'quiste') {
    const m = [num(v.cm) && v.cm > 5 && 'Mide más de 5 cm.', v.gas && 'Tiene gas.', v.fiebre && 'Fiebre mayor de 38.5 °C a las 48 horas de antibiótico.', v.defensas && 'Defensas muy bajas.', v.resistente && 'Germen resistente.', v.choque && 'Choque o falla de órganos.'].filter(Boolean);
    if (m.length) return R('drenar', 'Drenar el quiste', C_ROJO, [...m, 'Antibiótico de 4 a 6 semanas.', 'Mandar el líquido a cultivo.']);
    return R('antibiotico', 'Antibiótico y revisar a las 48 horas', C_AMBAR, ['Ciprofloxacino, cefalosporina de tercera generación o ambos.', 'De 4 a 6 semanas.', 'Si la fiebre sigue por arriba de 38.5 °C: drenar.', !num(v.cm) && 'Falta el tamaño: arriba de 5 cm se drena.']);
  }
  const base = ['Hemocultivos y empezar: cefalosporina de tercera generación con metronidazol.', v.choque && 'Choque: terapia intensiva. No retrasar el antibiótico por la punción.', v.bilis && 'Vía biliar tapada: destaparla cuanto antes.'];
  if (!num(v.cm) || !v.cm) return null;
  if (v.cm > 3) return R('cateter', 'Dejar un catéter de drenaje', C_ROJO, [...base, `Mide ${v.cm} cm: arriba de 3 cm el drenaje se ha asociado con menos muertes.`, 'El catéter funciona mejor que una sola aspiración.', 'Mandar a cultivo.']);
  return R('puncion', 'Puncionar para cultivo', C_AMBAR, [...base, 'Aunque sea chico: el cultivo guía el antibiótico.', 'Dejar catéter si no mejora.']);
}

const E3 = [o('e01', '0 o 1: hace su vida, con síntomas leves si acaso'), o('e2', '2: se cuida solo, no trabaja'), o('e34', '3 o 4: en cama más de medio día')];
const PIE = 'Apoyo para decidir. El plan lo hace un equipo de hígado.';
const calc = (key, title, accent, subtitle, incompleteMsg, fields, fn, pie, frag) => ({ key, title, accent, subtitle, incompleteMsg, fields, compute: fn, format: r => formatear(r, pie), fragment: r => (frag ? frag + ': ' : '') + r.titulo });

export const calculators = [
  calc('hepVigilar', 'Carcinoma hepatocelular: ¿a quién vigilar?', C_NARANJA, 'Cirrosis y hepatitis B', 'Elige cómo está el hígado. En hepatitis B, agrega edad y sexo, o el PAGE-B.', [
    sel('hig', 'hepVigHig', 'Hígado', [o('childab', 'Cirrosis, Child A o B'), o('childc', 'Cirrosis, Child C'), o('vhb', 'Hepatitis B sin cirrosis'), o('vhc', 'Hepatitis C curada, fibrosis F3'), o('grasa', 'Hígado graso sin cirrosis')]),
    chk('trasplante', 'hepVigTx', 'Es candidato a trasplante'), chk('limitado', 'hepVigLim', 'Otra enfermedad grave impediría tratarlo'),
    op('edad', 'hepVigEdad', 'Edad (solo hepatitis B)', '45'), selOp('sexo', 'hepVigSexo', 'Sexo (solo hepatitis B)', [o('h', 'Hombre'), o('m', 'Mujer')]),
    op('pageb', 'hepVigPageb', 'PAGE-B, si lo tienes', '12'), chk('endemica', 'hepVigEnd', 'Viene de zona donde la hepatitis B es común'), chk('familia', 'hepVigFam', 'Familiar con carcinoma hepatocelular'), chk('africa', 'hepVigAfr', 'Nació en África')
  ], vigilar, 'AASLD 2023 y BSG 2024.', 'Vigilancia'),
  calc('hepPageb', 'PAGE-B: riesgo con hepatitis B', C_NARANJA, 'Carcinoma a 5 años, con antiviral', 'Faltan edad (desde 16), sexo o plaquetas.', [
    nu('edad', 'hepPagEdad', 'Edad', '52'), sel('sexo', 'hepPagSexo', 'Sexo', [o('h', 'Hombre'), o('m', 'Mujer')]), nu('plaq', 'hepPagPlaq', 'Plaquetas (miles/µL)', '180')
  ], pageb, 'Hecho en personas blancas con antiviral. En otras poblaciones puede fallar.'),
  calc('hepResultado', 'Resultado de la vigilancia: qué sigue', C_NARANJA, 'Ultrasonido y AFP', 'Elige qué mostró el ultrasonido.', [
    sel('nod', 'hepResNod', 'Ultrasonido', [o('nada', 'Sin nódulos, buena imagen'), o('chico', 'Nódulo de menos de 1 cm'), o('grande', 'Nódulo de 1 cm o más'), o('mal', 'No se vio bien el hígado')]),
    op('afp', 'hepResAfp', 'AFP (ng/mL)', '8', '0.1'), chk('sube', 'hepResSube', 'La AFP viene subiendo en dos o más tomas')
  ], resultado, 'AASLD 2023; la guía británica no fija un corte de AFP.', 'Vigilancia'),
  calc('hepLirads', 'LI-RADS: ¿es LR-5?', C_ROJO, 'TAC o resonancia en varias fases', 'Elige el riesgo y escribe el tamaño en milímetros.', [
    sel('riesgo', 'hepLirRiesgo', '¿Cirrosis, hepatitis B crónica o carcinoma previo?', [o('si', 'Sí'), o('no', 'No')]), op('mm', 'hepLirMm', 'Tamaño (mm)', '18'),
    chk('realce', 'hepLirRealce', 'Brilla toda en la fase arterial'), chk('lavado', 'hepLirLav', 'Lavado: después se ve más oscura que el hígado'), chk('capsula', 'hepLirCap', 'Cápsula que brilla'),
    chk('crece', 'hepLirCrece', 'Creció 50 % o más en 6 meses o menos'), chk('borde', 'hepLirBorde', 'Brilla solo el borde o parece diana'), chk('vena', 'hepLirVena', 'Hay tumor dentro de una vena')
  ], lirads, 'Resume los criterios de LR-5. La categoría final la da radiología.'),
  calc('hepAlbi', 'ALBI: reserva del hígado', C_MORADO, 'Albúmina y bilirrubina', 'Faltan albúmina o bilirrubina.', [
    nu('alb', 'hepAlbAlb', 'Albúmina (g/dL)', '3.6', '0.1'), nu('bili', 'hepAlbBili', 'Bilirrubina total (mg/dL)', '1.2', '0.1')
  ], albi, 'Grado 1: −2.60 o menos. Grado 2: hasta −1.39. Grado 3: mayor.'),
  calc('hepBclc', 'BCLC: etapa del carcinoma hepatocelular', C_MORADO, 'Tumor, hígado y paciente', 'Elige estado general e hígado; si no invade ni salió, agrega número y tamaño.', [
    sel('ecog', 'hepBclEcog', 'Estado general por el cáncer (ECOG)', [o('e0', '0: vida normal'), o('e12', '1 o 2: con síntomas, se cuida solo'), o('e34', '3 o 4: en cama más de medio día')]),
    sel('hig', 'hepBclHig', 'Hígado', [o('bien', 'Compensado'), o('malcon', 'Descompensado, podría trasplantarse'), o('malsin', 'Descompensado, sin opción de trasplante')]),
    op('n', 'hepBclN', 'Número de nódulos', '1'), op('cm', 'hepBclCm', 'El más grande (cm)', '3.5', '0.1'), chk('vasos', 'hepBclVasos', 'Invade vasos'), chk('fuera', 'hepBclFuera', 'Metástasis o ganglios')
  ], bclc, 'BCLC 2022. ' + PIE, 'BCLC'),
  calc('hepMilan', 'Milán: ¿puede ir a trasplante?', C_MORADO, 'Número, tamaño y AFP', 'Faltan número de nódulos o tamaño.', [
    op('n', 'hepMilN', 'Número de nódulos', '2'), op('cm', 'hepMilCm', 'El más grande (cm)', '2.8', '0.1'), op('suma', 'hepMilSuma', 'Suma de los diámetros (cm)', '5', '0.1'), op('afp', 'hepMilAfp', 'AFP (ng/mL)', '120'),
    chk('vasos', 'hepMilVasos', 'Invade vasos grandes'), chk('fuera', 'hepMilFuera', 'Tumor fuera del hígado')
  ], milan, 'Milán y límites de reducción de Estados Unidos (AASLD 2023). Cada centro puede tener otros.', 'Trasplante'),
  calc('hepSistemico', 'Carcinoma avanzado: primera línea', C_ROJO, 'Qué revisar antes de elegir', 'Elige Child-Pugh, ECOG y qué mostró la endoscopia.', [
    sel('child', 'hepSisChild', 'Child-Pugh', [o('a', 'A'), o('b', 'B de 7 u 8'), o('c', 'B de 9, o C')]), sel('ecog', 'hepSisEcog', 'ECOG', E3),
    selOp('endo', 'hepSisEndo', 'Endoscopia', [o('no', 'No tiene en los últimos 6 meses'), o('bien', 'Sin riesgo, o varices ya tratadas'), o('riesgo', 'Alto riesgo, o sangró hace poco')]),
    chk('trasplante', 'hepSisTx', 'Tiene un órgano trasplantado'), chk('autoinmune', 'hepSisAuto', 'Enfermedad autoinmune moderada o grave'), chk('vegf', 'hepSisVegf', 'Otra razón para no usar bevacizumab')
  ], sistemico, 'AASLD 2023 y BSG 2024. Oncología elige el esquema y la dosis.', 'Primera línea'),
  calc('hepAdenoma', 'Adenoma: ¿operar o vigilar?', C_AMBAR, 'Sexo, tamaño y subtipo', 'Elige el sexo y escribe el tamaño.', [
    chk('sangra', 'hepAdeSangra', 'Está sangrando'), selOp('sexo', 'hepAdeSexo', 'Sexo', [o('m', 'Mujer'), o('h', 'Hombre')]), op('cm', 'hepAdeCm', 'Tamaño actual (cm)', '4', '0.1'),
    chk('bcat', 'hepAdeBcat', 'β-catenina con mutación en el exón 3'), chk('cambios', 'hepAdeCambios', 'Ya lleva 6 meses sin hormonas'), chk('crece', 'hepAdeCrece', 'Creció más de 20 %'), chk('embarazo', 'hepAdeEmb', 'Está embarazada')
  ], adenoma, 'Reguram 2024 y Poetter-Lang 2024.', 'Adenoma'),
  calc('hepDrenar', 'Absceso o quiste infectado: ¿drenar?', C_ROJO, 'Además del antibiótico', 'Elige qué es; en el absceso, escribe el tamaño.', [
    sel('tipo', 'hepDreTipo', '¿Qué es?', [o('absceso', 'Absceso piógeno'), o('quiste', 'Quiste simple infectado')]), op('cm', 'hepDreCm', 'Tamaño (cm)', '5', '0.1'),
    chk('fiebre', 'hepDreFiebre', 'Más de 38.5 °C a las 48 h de antibiótico'), chk('gas', 'hepDreGas', 'Gas en la imagen'), chk('defensas', 'hepDreDef', 'Defensas muy bajas'), chk('resistente', 'hepDreRes', 'Germen resistente'),
    chk('bilis', 'hepDreBilis', 'Vía biliar tapada'), chk('choque', 'hepDreChoque', 'Choque o falla de órganos'), chk('hidatid', 'hepDreHid', 'Podría ser hidatídico')
  ], drenar, 'Quiste: Corea 2025. Absceso: sin guía de sociedad; revisión de 2026.', 'Hígado')
];

export default { calculators };
