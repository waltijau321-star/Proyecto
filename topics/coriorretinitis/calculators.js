// topics/coriorretinitis/calculators.js - Patrón del fondo, toxoplasmosis, tuberculosis, Candida y pausa antes del corticoide.
// Los números entre corchetes son los de bibliografia[] en content.js.
//   corPatron: [1] [3] [4] [7] [10] [17] [21] a [24]. corToxo: [1] [2]. corTb: [10] [11] [12]. corCandida: [14] [16]. corPausa: [1] [4] [8] [10] [20] [24].
// Son orientaciones propias, no escalas validadas. corTb NO es la calculadora COTS: usa solo los umbrales por forma clínica de [10].

const C_ROJO = '#8c2e3a';
const C_AMBAR = '#8a6a2e';
const C_VERDE = '#3f6b52';
const C_AZUL = '#3d5a73';

const lista = xs => xs.map(x => '&bull; ' + x).join('<br>');
const nota = t => `<span style="opacity:.85;font-size:12.5px;">${t}</span>`;
const formatear = (r, pie) => `<strong style="color:${r.color};font-size:14.5px;">${r.titulo}</strong><br>` + lista(r.detalle) + '<br><br>' + nota(pie);
const num = x => (x === '' || x == null || !Number.isFinite(Number(x)) ? null : Number(x));

const BASE = 'En todos: serología de sífilis, VIH, y prueba de tuberculosis si se piensa en corticoide.';

/* ---------- Lo que describe oftalmología ---------- */

export function corPatron(v) {
  const e = num(v.edad);
  if (e === null || e < 0 || e > 120 || !v.patron || !v.defensas) return null;
  const bajas = v.defensas === 'bajas';
  const neuro = v.neuro ? ['Hay datos neurológicos: resonancia de cráneo y punción lumbar si no hay contraindicación.'] : [];
  const sist = v.piel ? ['Erupción o úlceras: subir la sospecha de sífilis; con aftas que recurren, Behçet.'] : [];
  const fin = [...neuro, ...sist, BASE];
  if (v.patron === 'periferia') return { clave: 'necrosis', titulo: 'Sospecha de necrosis retiniana aguda: antiviral hoy', color: C_ROJO, detalle: ['Aciclovir 10 mg/kg intravenoso cada 8 h, o valaciclovir 2 g oral cada 8 h, ajustados al riñón.', 'PCR de humor acuoso, sin esperar el resultado para tratar.', bajas ? 'Defensas bajas: también citomegalovirus y necrosis retiniana externa. Evitar el corticoide sistémico.' : 'Corticoide, si se usa, de 24 a 48 h después del antiviral.', ...fin] };
  if (v.patron === 'sangre') return bajas
    ? { clave: 'cmv', titulo: 'Sospecha de retinitis por citomegalovirus: hoy', color: C_ROJO, detalle: ['CD4 y PCR de humor acuoso si hay duda.', 'Si amenaza la visión: ganciclovir intravenoso o valganciclovir 900 mg cada 12 h, ajustados al riñón.', 'Recuperar las defensas es parte del tratamiento.', ...fin] }
    : { clave: 'sangre', titulo: 'Retina blanca con sangre y defensas normales: buscar otra causa', color: C_ROJO, detalle: ['Pedir VIH hoy: puede ser la primera señal.', 'Pensar en necrosis retiniana aguda, Behçet, oclusión venosa e hipertensión grave.', 'PCR de humor acuoso para virus. Si oftalmología ve necrosis, antiviral hoy.', ...fin] };
  if (v.patron === 'cicatriz') return { clave: bajas ? 'toxo-b' : 'toxo', titulo: 'Probable toxoplasmosis ocular', color: bajas ? C_ROJO : C_AMBAR, detalle: ['IgG de Toxoplasma. Negativa con defensas normales casi la excluye.', bajas ? 'Defensas bajas: tratar siempre, por vía sistémica, 6 semanas o más.' : 'Tratar si amenaza mácula o papila, o si hay vitritis intensa.', 'Nunca corticoide sin antimicrobiano. Usar la calculadora de toxoplasmosis.', ...fin] };
  if (v.patron === 'algodon') return { clave: 'candida', titulo: 'Sospecha de Candida u otro hongo: hoy', color: C_ROJO, detalle: ['Hemocultivos y revisar catéteres, nutrición parenteral y drogas intravenosas.', 'Definir si afecta la mácula o el vítreo: cambia el tratamiento.', ...(bajas ? ['Defensas bajas: pensar también en Aspergillus.'] : []), ...fin] };
  if (v.patron === 'serpiente') return { clave: 'tb', titulo: 'Pensar en tuberculosis; antes, descartar sífilis', color: C_AMBAR, detalle: ['IGRA o tuberculina y radiografía de tórax.', 'Una IGRA negativa no la descarta en la forma serpiginosa.', 'No iniciar inmunosupresor antes de resolverlo.', ...fin] };
  if (v.patron === 'placa') return { clave: 'placa', titulo: 'Placas en el polo posterior: sífilis hasta demostrar lo contrario', color: C_AMBAR, detalle: ['Prueba treponémica y no treponémica hoy.', e <= 40 ? 'Joven tras una virosis: epiteliopatía placoide. Preguntar por cefalea y déficit.' : 'Después de los 40 años la epiteliopatía placoide es menos probable.', 'Descartar tuberculosis, sobre todo si recae.', ...fin] };
  if (v.patron === 'estrella') return { clave: 'estrella', titulo: 'Papila hinchada con estrella: neurorretinitis', color: C_AMBAR, detalle: ['Medir la presión arterial ahora: la hipertensión grave da el mismo aspecto, casi siempre en los dos ojos.', 'Preguntar por gatos. Serología de Bartonella.', bajas ? 'Defensas bajas: tratar, por 4 meses.' : 'Doxiciclina 100 mg cada 12 h por 2 a 4 semanas si amenaza la visión.', ...fin] };
  if (v.patron === 'liquido') return { clave: 'vkh', titulo: 'Líquido bajo la retina en los dos ojos: Vogt-Koyanagi-Harada', color: C_ROJO, detalle: ['Preguntar por cefalea, zumbido y cuello rígido. Si parece meningitis, punción lumbar.', 'Preguntar por cirugía o herida del ojo: oftalmía simpática.', 'Medir la presión arterial.', ...fin] };
  // vítreo turbio o manchas dispersas en los dos ojos
  if (v.patron === 'manchas') return { clave: 'manchas', titulo: 'Manchas claras dispersas en los dos ojos', color: C_AMBAR, detalle: ['HLA-A29 si se piensa en perdigonada; negativo obliga a buscar otra causa.', 'Radiografía de tórax: sarcoidosis y tuberculosis.', ...(e >= 50 ? ['Después de los 50 años, pensar también en linfoma.'] : []), ...fin] };
  return e >= 50
    ? { clave: 'linfoma', titulo: 'Vítreo turbio después de los 50 años: descartar linfoma', color: C_ROJO, detalle: ['Preguntar si mejora con corticoide y recae al bajarlo.', 'Resonancia de cráneo con contraste.', 'Muestra del vítreo, sin corticoide al menos 2 semanas antes si es posible.', 'También: sífilis, tuberculosis, sarcoidosis y toxoplasmosis.', ...fin] }
    : { clave: 'vitritis', titulo: 'Vítreo turbio sin lesión visible: falta la causa', color: C_AMBAR, detalle: ['El vítreo puede esconder una lesión: ultrasonido y nueva revisión del fondo.', 'Buscar sífilis, toxoplasmosis, tuberculosis y sarcoidosis.', ...(bajas ? ['Defensas bajas: hemocultivos y PCR del ojo; el linfoma puede dar a menor edad.'] : []), ...fin] };
}

/* ---------- Toxoplasmosis ---------- */

export function corToxo(v) {
  if (!v.defensas || !v.sitio || !v.embarazo) return null;
  const bajas = v.defensas === 'bajas', emb = v.embarazo !== 'no';
  const amenaza = v.sitio === 'centro' || !!v.vitritis;
  if (v.embarazo === 'reciente') return { clave: 'emb-reciente', titulo: 'Embarazo con infección reciente: medicina materno-fetal hoy', color: C_ROJO, detalle: ['Espiramicina 1 g cada 8 h mientras se estudia al feto.', 'Si se confirma infección fetal: pirimetamina, sulfadiazina y ácido folínico después de la semana 18.', 'Sin pirimetamina en el primer trimestre.', ...(amenaza || bajas ? ['La lesión del ojo también necesita tratamiento: decidirlo hoy con oftalmología.'] : []), ...(v.sulfa ? ['Alergia a sulfas: avisar al equipo; excluye sulfadiazina y cotrimoxazol.'] : [])] };
  if (emb) return amenaza || bajas
    ? { clave: 'emb-tratar', titulo: 'Embarazo con recaída que necesita tratamiento: decisión conjunta', color: C_ROJO, detalle: ['Una recaída casi no pone en riesgo al feto: se trata por la visión o por las defensas.', 'Clindamicina dentro del ojo es una opción para no exponer al feto a los sistémicos.', ...(bajas ? ['Defensas bajas: la inyección sola no basta; elegir el sistémico con infectología.'] : []), 'Sin pirimetamina en el primer trimestre.', ...(v.sulfa ? ['Alergia a sulfas: sin sulfadiazina ni cotrimoxazol.'] : [])] }
    : { clave: 'emb-vigilar', titulo: 'Embarazo con recaída en la periferia: se puede vigilar', color: C_VERDE, detalle: ['Una recaída casi no pone en riesgo al feto.', 'Confirmar que no sea una infección reciente: IgG, IgM y avidez.', 'Fondo de ojo de control y volver el mismo día si ve menos.'] };
  const esquema = v.sulfa
    ? ['Alergia a sulfas: sin sulfadiazina ni cotrimoxazol.', 'Azitromicina con pirimetamina y ácido folínico.', ...(bajas ? [] : ['Otra opción: clindamicina dentro del ojo.'])]
    : ['Cotrimoxazol 160/800 mg cada 12 h.', 'O el clásico: pirimetamina 100 mg el primer día y luego 25 mg cada 12 h, sulfadiazina 4 g al día y ácido folínico 15 mg al día.'];
  const recae = v.recae ? [v.sulfa ? 'Recae a menudo: hablar de profilaxis sin sulfas con infectología.' : 'Recae a menudo: al terminar, cotrimoxazol cada tercer día por al menos 12 meses.'] : [];
  if (bajas) return { clave: 'bajas', titulo: 'Defensas bajas: tratar siempre, 6 semanas o más', color: C_ROJO, detalle: [...esquema, 'Después, profilaxis secundaria.', 'Resonancia de cráneo si tiene VIH.', 'Evitar el corticoide sistémico y no dejar solo el tratamiento dentro del ojo.', 'PCR del ojo si no hay cicatriz o hay varias lesiones.'] };
  if (amenaza) return { clave: 'tratar', titulo: 'Amenaza la visión: tratar 4 a 6 semanas', color: C_AMBAR, detalle: [...esquema, 'Prednisona unos 3 días después del antimicrobiano, y retirarla antes que él.', v.sulfa ? 'Biometría si usa pirimetamina.' : 'Biometría si usa pirimetamina; potasio y creatinina con cotrimoxazol.', ...recae] };
  return { clave: 'vigilar', titulo: 'Periferia y defensas normales: se puede vigilar', color: C_VERDE, detalle: ['Suele ceder sola en 4 a 8 semanas.', 'Fondo de ojo de control. Volver el mismo día si ve menos o tiene más moscas.', 'Oftalmología puede preferir tratar para limitar la cicatriz.', ...recae] };
}

/* ---------- Tuberculosis ---------- */

export function corTb(v) {
  if (!v.forma || !v.inmuno || !v.sifilis) return null;
  if (v.sifilis !== 'negativa') return { clave: v.sifilis === 'positiva' ? 'sifilis' : 'falta', titulo: v.sifilis === 'positiva' ? 'Serología de sífilis positiva: resolverla primero' : 'Falta la serología de sífilis', color: C_ROJO, detalle: v.sifilis === 'positiva' ? ['Puede dar cualquiera de estas formas y se trata con penicilina intravenosa.', 'Confirmar con las dos pruebas y pedir VIH.', 'Si no explica el cuadro o no mejora, volver a la tuberculosis.'] : ['Pedir prueba treponémica y no treponémica hoy, y VIH.', 'Mientras tanto, avanzar con IGRA o tuberculina y radiografía de tórax.'] };
  if (v.activa) return { clave: 'activa', titulo: 'Tuberculosis activa en otro sitio: se trata', color: C_ROJO, detalle: ['Muestras para microbiología, sensibilidad y notificación.', 'El ojo se trata con el mismo esquema; oftalmología decide el corticoide.', 'Con etambutol, visión y colores desde el inicio.'] };
  const pos = v.inmuno === 'positiva', pend = v.inmuno === 'pendiente';
  const apoyo = !!v.torax || !!v.contacto;
  const umbral = { serpiginosa: 'bajo', tuberculoma: 'bajo', granulomatosa: 'bajo', vasculitis: 'intermedio', multifocal: 'alto', otra: 'alto' }[v.forma];
  const comun = ['Decidir entre oftalmología e infectología.', 'Si se trata: 6 meses o más, y avisar que puede empeorar al inicio.'];
  if (pend) return { clave: 'pendiente-' + umbral, titulo: 'Umbral ' + umbral + ': falta la prueba de tuberculosis', color: C_AZUL, detalle: ['Pedir IGRA o tuberculina, y radiografía de tórax.', 'No iniciar inmunosupresor mientras tanto.'] };
  if (umbral === 'bajo') return pos || apoyo
    ? { clave: 'favorece', titulo: 'Umbral bajo y con apoyo: favorece tratar', color: C_ROJO, detalle: [pos ? 'Forma típica con prueba positiva: cumple la clasificación internacional de uveítis tuberculosa.' : 'Forma típica con exposición o tórax anormal, aunque la prueba sea negativa. Con defensas bajas puede ser falsa.', ...(v.torax ? ['Tórax anormal: muestras respiratorias antes de tratar.'] : []), ...(v.forma === 'tuberculoma' ? ['Si no mejora en 1 a 3 meses, buscar un tumor.'] : []), ...comun] }
    : { clave: 'bajo-neg', titulo: 'Umbral bajo, sin apoyo: no está descartada', color: C_AMBAR, detalle: [v.forma === 'serpiginosa' ? 'La forma serpiginosa ha respondido al tratamiento aun con pruebas negativas.' : 'Repetir la prueba y pedir tomografía de tórax.', v.forma === 'tuberculoma' ? 'Una metástasis se ve parecida: buscar un tumor.' : 'Revisar sarcoidosis y defensas bajas.', ...comun] };
  if (umbral === 'intermedio') return pos
    ? { clave: 'inter-pos', titulo: 'Umbral intermedio: discutir el tratamiento', color: C_AMBAR, detalle: ['Vasculitis que tapa vasos con prueba positiva: cumple la clasificación internacional si no hay otra causa.', apoyo ? 'La exposición o el tórax anormal inclinan a tratar.' : 'Antes, descartar Behçet, lupus y retinitis por virus.', ...comun] }
    : { clave: 'inter-neg', titulo: 'Umbral intermedio y prueba negativa: buscar otra causa', color: C_AMBAR, detalle: ['Behçet, lupus, sarcoidosis y retinitis por virus.', apoyo ? 'Hay exposición o tórax anormal: repetir la prueba y pedir tomografía.' : 'Repetir la prueba si las defensas están bajas.', 'Decidir entre oftalmología e infectología.'] };
  return { clave: pos ? 'alto-pos' : 'alto-neg', titulo: pos ? 'Umbral alto: la prueba positiva sola no basta' : 'Umbral alto y prueba negativa: poco probable', color: pos ? C_AMBAR : C_VERDE, detalle: [
    v.forma === 'multifocal' ? 'La coroiditis de varios focos solo cuenta como tuberculosa si hay enfermedad activa en otro sitio.' : 'La forma no es típica: hay que descartar primero las demás causas.',
    ...(apoyo ? ['Hay exposición o tórax anormal: completar el estudio de tuberculosis activa.'] : []),
    pos ? 'Si va a recibir inmunosupresor, tratar la infección latente según la norma local.' : 'Buscar sarcoidosis y otras causas.', 'Decidir entre oftalmología e infectología.'] };
}

/* ---------- Candida ---------- */

export function corCandida(v) {
  if (!v.extension || !v.sens) return null;
  const ojo = v.extension !== 'retina';
  const sist = v.embarazo
    ? 'Embarazo: anfotericina B intravenosa es la opción de elección. Evitar azoles y flucitosina; definir la dosis hoy con infectología y materno-fetal.'
    : v.sens === 'resistente'
    ? 'Anfotericina B liposomal 3 a 5 mg/kg intravenosa al día, con o sin flucitosina 25 mg/kg cada 6 h ajustada al riñón.'
    : v.sens === 'sensible'
      ? 'Fluconazol 800 mg de carga y luego 400 a 800 mg al día, ajustado al riñón; o voriconazol 400 mg intravenoso cada 12 h por 2 dosis y luego 300 mg cada 12 h.'
      : 'Sensibilidad pendiente: elegir hoy con infectología un fármaco que entre al ojo, según la especie y los azoles previos.';
  const det = [sist];
  if (ojo) det.push('Además, dentro del ojo: anfotericina B desoxicolato 5 a 10 µg en 0,1 mL' + (v.embarazo ? '.' : ', o voriconazol 100 µg en 0,1 mL.'));
  if (v.extension === 'vitreo') det.push('Vítreo afectado: valorar vitrectomía pronto.');
  if (v.equino) det.push('La equinocandina casi no entra al vítreo: no dejarla como único fármaco para el ojo.');
  det.push('Al menos 4 a 6 semanas, según las lesiones en revisiones repetidas.');
  if (v.cateter) det.push('Retirar el catéter central si es posible.');
  return { clave: v.extension + '-' + v.sens, titulo: ojo ? 'Sistémico más tratamiento dentro del ojo: hoy' : 'Basta el antifúngico sistémico, con revisión repetida', color: ojo ? C_ROJO : C_AMBAR, detalle: det };
}

/* ---------- Pausa antes del corticoide ---------- */

export function corPausa(v) {
  const e = num(v.edad);
  if (e === null || e < 0 || e > 120 || !v.sifilis || !v.vih || !v.tb || !v.fondo) return null;
  if (v.fondo === 'infeccion') return { clave: 'infeccion', titulo: 'Alto: primero el antimicrobiano', color: C_ROJO, detalle: ['Necrosis: aciclovir o valaciclovir hoy. El corticoide, si se usa, de 24 a 48 h después.', 'Toxoplasma: antimicrobiano primero y prednisona unos 3 días después.', 'Con defensas bajas, evitar el corticoide sistémico.'] };
  const falta = [];
  if (v.fondo === 'no') falta.push('Fondo de ojo por oftalmología.');
  if (v.sifilis === 'no') falta.push('Prueba treponémica y no treponémica.');
  if (v.vih === 'no') falta.push('Prueba de VIH.');
  if (v.tb === 'no') falta.push('IGRA o tuberculina, y radiografía de tórax.');
  const pos = [];
  if (v.sifilis === 'positiva') pos.push('Sífilis positiva: penicilina intravenosa primero. El corticoide no ha demostrado beneficio.');
  if (v.vih === 'positiva') pos.push('VIH positivo: CD4 hoy. Con menos de 50, pensar en citomegalovirus.');
  if (v.tb === 'positiva') pos.push('Prueba de tuberculosis positiva: descartar enfermedad activa y decidir tratamiento con infectología antes del inmunosupresor.');
  const linf = e >= 50 && v.recae ? ['Mejora y recae después de los 50 años: resonancia y muestra del vítreo por linfoma antes de otro ciclo.'] : [];
  if (pos.length || falta.length || linf.length) return { clave: pos.length ? 'positivo' : falta.length ? 'falta' : 'linfoma', titulo: pos.length ? 'Alto: hay un resultado que cambia la conducta' : falta.length ? 'Todavía no: falta por revisar' : 'Alto: descartar linfoma', color: pos.length || linf.length ? C_ROJO : C_AMBAR, detalle: [...pos, ...linf, ...falta, ...(v.urgente ? ['La visión está en riesgo: resolverlo hoy por teléfono con oftalmología, no en la próxima cita.'] : [])] };
  return { clave: 'libre', titulo: 'Sin pendientes: el corticoide es razonable si oftalmología lo indica', color: C_VERDE, detalle: ['Escribir dosis, plan de descenso y fecha de revisión.', 'Meta: ojo inactivo con prednisona de 7,5 mg al día o menos.', 'Si no se logra, agregar un ahorrador: adalimumab o un inmunosupresor convencional.', 'Vigilar presión arterial, glucosa, hueso y presión del ojo.'] };
}

const chk = (name, id, label) => ({ name, id, type: 'checkbox', label });
const sel = (name, id, label, ops) => ({ name, id, type: 'select', label, options: [['', 'Selecciona'], ...ops].map(([value, l]) => ({ value, label: l })) });
const DEF = [['normales', 'Normales'], ['bajas', 'Bajas: VIH avanzado, trasplante, quimioterapia o inmunosupresor']];

export const calculators = [
  {
    key: 'corPatron', title: 'Lo que describe oftalmología: ¿en qué pensar?', accent: '#6b3d5a',
    subtitle: 'De la descripción del fondo al primer estudio',
    incompleteMsg: 'Escribe la edad y elige el aspecto del fondo y las defensas.',
    fields: [
      { name: 'edad', id: 'cor-p-eda', type: 'number', label: 'Edad (años)', min: 0, max: 120, step: 1 },
      sel('patron', 'cor-p-pat', 'Lo que se ve en el fondo de ojo', [['cicatriz', 'Lesión blanca junto a una cicatriz'], ['periferia', 'Zonas blancas de la periferia que se juntan'], ['sangre', 'Retina blanca con sangre que sigue los vasos'], ['algodon', 'Focos blancos como algodón'], ['serpiente', 'Lesión amarilla en serpiente o nódulo'], ['placa', 'Placas en el polo posterior'], ['estrella', 'Papila hinchada con estrella en la mácula'], ['liquido', 'Líquido bajo la retina en los dos ojos'], ['manchas', 'Manchas claras dispersas en los dos ojos'], ['vitreo', 'Vítreo turbio, sin lesión visible']]),
      sel('defensas', 'cor-p-def', 'Defensas', DEF),
      chk('neuro', 'cor-p-neu', 'Cefalea intensa, confusión o déficit neurológico'), chk('piel', 'cor-p-pie', 'Erupción, úlceras genitales o aftas')
    ],
    compute: v => corPatron(v),
    format: r => formatear(r, 'Orientación propia con las revisiones del tema. El aspecto del fondo orienta, pero no confirma.'),
    fragment: r => r.titulo
  },
  {
    key: 'corToxo', title: 'Toxoplasmosis ocular: ¿tratar u observar?', accent: '#3f6b52',
    subtitle: 'Decisión, esquema y lo que hay que evitar',
    incompleteMsg: 'Elige las defensas, el sitio de la lesión y el embarazo.',
    fields: [
      sel('defensas', 'cor-t-def', 'Defensas', DEF),
      sel('sitio', 'cor-t-sit', 'Sitio de la lesión', [['centro', 'Mácula, papila o entre las dos'], ['periferia', 'Periferia']]),
      sel('embarazo', 'cor-t-emb', 'Embarazo', [['no', 'No'], ['recaida', 'Sí, con recaída de una infección antigua'], ['reciente', 'Sí, con infección reciente']]),
      chk('vitritis', 'cor-t-vit', 'Vítreo muy turbio'), chk('sulfa', 'cor-t-sul', 'Alergia a sulfas'), chk('recae', 'cor-t-rec', 'Recaídas frecuentes o cerca de la mácula')
    ],
    compute: v => corToxo(v),
    format: r => formatear(r, 'Revisiones de 2022 y 2026. El tratamiento se decide con oftalmología.'),
    fragment: r => r.titulo
  },
  {
    key: 'corTb', title: 'Tuberculosis ocular: umbral para tratar', accent: '#8a6a2e',
    subtitle: 'Ordena los datos para la decisión conjunta',
    incompleteMsg: 'Elige la forma en el ojo, la prueba de tuberculosis y la serología de sífilis.',
    fields: [
      sel('forma', 'cor-b-for', 'Forma en el ojo', [['serpiginosa', 'Coroiditis serpiginosa'], ['tuberculoma', 'Nódulo en la coroides'], ['granulomatosa', 'Uveítis anterior con granulomas'], ['vasculitis', 'Vasculitis que tapa vasos'], ['multifocal', 'Coroiditis de varios focos'], ['otra', 'Uveítis intermedia sola, o sin granulomas']]),
      sel('inmuno', 'cor-b-inm', 'IGRA o tuberculina', [['positiva', 'Positiva'], ['negativa', 'Negativa o indeterminada'], ['pendiente', 'Sin resultado']]),
      sel('sifilis', 'cor-b-sif', 'Serología de sífilis', [['negativa', 'Negativa'], ['positiva', 'Positiva'], ['no', 'Sin resultado']]),
      chk('torax', 'cor-b-tor', 'Radiografía o tomografía de tórax con datos de tuberculosis'), chk('contacto', 'cor-b-con', 'Contacto, tuberculosis previa o zona con muchos casos'), chk('activa', 'cor-b-act', 'Tuberculosis activa confirmada en otro sitio')
    ],
    compute: v => corTb(v),
    format: r => formatear(r, 'Orientación propia con los umbrales de la revisión de 2026 y los criterios SUN 2021. No sustituye a la calculadora COTS.'),
    fragment: r => r.titulo
  },
  {
    key: 'corCandida', title: 'Candida en el ojo: ¿basta el antifúngico sistémico?', accent: '#3d5a73',
    subtitle: 'Fármaco, vía y duración',
    incompleteMsg: 'Elige hasta dónde llega la lesión y la sensibilidad a azoles.',
    fields: [
      sel('extension', 'cor-c-ext', 'Hasta dónde llega', [['retina', 'Coroides y retina, lejos de la mácula'], ['macula', 'Mácula afectada, vítreo claro'], ['vitreo', 'Vítreo turbio']]),
      sel('sens', 'cor-c-sen', 'Sensibilidad a azoles', [['sensible', 'Sensible'], ['resistente', 'Resistente'], ['pendiente', 'Sin resultado']]),
      chk('equino', 'cor-c-equ', 'Hoy recibe solo una equinocandina'), chk('cateter', 'cor-c-cat', 'Tiene catéter venoso central'), chk('embarazo', 'cor-c-emb', 'Embarazo')
    ],
    compute: v => corCandida(v),
    format: r => formatear(r, 'Guía IDSA 2016 y revisión de endoftalmitis por hongos de 2022.'),
    fragment: r => r.titulo
  },
  {
    key: 'corPausa', title: 'Antes del corticoide o el inmunosupresor', accent: '#8c2e3a',
    subtitle: 'Un pendiente basta para detenerse',
    incompleteMsg: 'Escribe la edad y elige sífilis, VIH, tuberculosis y fondo de ojo.',
    fields: [
      { name: 'edad', id: 'cor-u-eda', type: 'number', label: 'Edad (años)', min: 0, max: 120, step: 1 },
      sel('fondo', 'cor-u-fon', 'Fondo de ojo', [['inmune', 'Visto, sin necrosis ni aspecto de Toxoplasma'], ['infeccion', 'Necrosis o aspecto de Toxoplasma'], ['no', 'Todavía no se revisa']]),
      sel('sifilis', 'cor-u-sif', 'Serología de sífilis', [['negativa', 'Negativa'], ['positiva', 'Positiva'], ['no', 'Sin resultado']]),
      sel('vih', 'cor-u-vih', 'VIH', [['negativa', 'Negativo'], ['positiva', 'Positivo'], ['no', 'Sin resultado']]),
      sel('tb', 'cor-u-tub', 'Prueba de tuberculosis y tórax', [['negativa', 'Negativos'], ['positiva', 'Alguno positivo'], ['no', 'Sin resultado']]),
      chk('recae', 'cor-u-rec', 'Mejora con corticoide y recae al bajarlo'), chk('urgente', 'cor-u-urg', 'La visión está empeorando')
    ],
    compute: v => corPausa(v),
    format: r => formatear(r, 'Lista propia con las revisiones del tema y el ensayo ADVISE.'),
    fragment: r => r.titulo
  }
];

export default { calculators };
