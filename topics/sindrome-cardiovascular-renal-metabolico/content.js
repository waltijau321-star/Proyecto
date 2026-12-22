// topics/sindrome-cardiovascular-renal-metabolico/content.js
// Cubre el ítem "Síndrome cardiovascular-renal-metabolico (CKM)" del cluster Metabolismo
// (bloque VII) del temario. Es el tema que UNE a `obesidad`, `diabetes-mellitus`,
// `hipertensión-arterial` y `dislipidemias`: aquí no se repite el detalle de cada enfermedad,
// que vive en su tema, sino el marco que explica por qué van juntas y cómo se estadifica y se
// trata el conjunto.
//
// Fuente principal: Ndumele CE, Rangaswami J, Chow SL, et al. "Cardiovascular-Kidney-Metabolic
// Health: A Presidential Advisory From the American Heart Association". Circulation. 2023.
// Complementada con el aviso científico de síndromes CKM y con las ecuaciones PREVENT (Khan,
// Circulation 2024), que son las que la AHA propone para estimar el riesgo en este marco.
//
// ACTUALIZADO el 6 dic 2026 a la guia AHA/ACC/ADA/ASN 2026 del síndrome CKM (Ndumele CE,
// Rodriguez F, et al. Circulation 2026;153), fuente [20], añadida AL FINAL de `bibliografia` para
// no desplazar las citas anteriores. Lo que la guia cambio respecto del aviso de 2023: el corte de
// trigliceridos del estadio 2 sube de 135 a 150 mg/dL; el estadio 2 pide enfermedad renal de riesgo
// MODERADO A ALTO por KDIGO (la de riesgo muy alto es equivalente de estadio 3); el estadio 3 se
// define con calcio coronario de 100 o mas, pre-insuficiencia cardiaca con cifras de biomarcadores
// y PREVENT-CVD de 20% o mas; el 4b es filtrado menor de 15 o tratamiento renal sustitutivo
// cronico (tabla 4, p. 12); el cribado pasa a cada 5 años en el estadio 0 y cada 2 a 3 en el 1
// (p. 14); y los fármacos llevan umbrales por estadio (p. 30-63). Las paginas son las del PDF, que
// coinciden con las eN de la revista. La consulta de prevencion con esos umbrales vive en
// `factores-riesgo-cardiovascular`; aquí queda el marco y sus estadios.
//
// IMPORTANTE (ver memoria del proyecto): solo `diagnostico`, `clasificacion`, `complicaciones` y
// `seguimiento_intrahospitalario` van ANIDADOS dentro de `export const content = {...}`. Todo lo
// demás es un `export const` de nivel superior, HERMANO de `content`. `factores_riesgo` y
// `algoritmo` de cada ficha son ARRAY de strings (ver [[feedback-factores-riesgo-array]]).
//
// Estructura (estilo monografía, como `ventilacion-mecanica`): `modalLabels` global reetiqueta
// los campos genéricos porque las fichas son ESTADIOS, no complicaciones. 5 fichas de estadio
// (0 a 4) + 1 ficha transversal de los fármacos que actúan en los tres ejes, esta última con
// `c.modalLabels` propio. 1 calculadora, 1 figura. Sin em dash (ver [[feedback-no-em-dash]]).

export const meta = {
  id: 'sindrome-cardiovascular-renal-metabolico',
  titulo: 'Síndrome Cardiovascular-Renal-Metabólico',
  subtitulo: 'Módulo 41 · Medicina Interna',
  accent: '#3d6b8a',
  accentDim: '#9db8c9'
};

export const modalLabels = {
  itemName: 'Estadio',
  definicion: 'Qué define este estadio',
  fisiopatologia: 'Qué está ocurriendo',
  epidemiologia: 'A quién afecta',
  factores_riesgo: 'Qué hay que buscar',
  clinica: 'Cómo se detecta',
  criterios_dx: 'Criterios operativos',
  laboratorio: 'Estudios',
  imagen: 'Imagen',
  complementarios: 'Consideraciones',
  dx_diferencial: 'Cómo se distingue de los estadios vecinos',
  tx_medico: 'Objetivo y medidas',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Intervenciones',
  criterios_uci: 'Cuándo intensificar',
  criterios_tips: 'Consideraciones adicionales',
  seguimiento_hospitalario: 'Periodicidad del cribado',
  seguimiento_ambulatorio: 'Seguimiento',
  pronostico: 'Qué se gana aquí',
  algoritmo: 'Puntos clave'
};

const LABELS_ESTANDAR = {
  itemName: 'Tratamiento transversal',
  definicion: 'Definición',
  fisiopatologia: 'Por qué actúan en los tres ejes',
  epidemiologia: 'Evidencia',
  factores_riesgo: 'Precauciones y contraindicaciones',
  clinica: 'A quién se le indica',
  criterios_dx: 'Cómo se elige',
  laboratorio: 'Monitorización',
  imagen: 'Imagen',
  complementarios: 'Consideraciones',
  dx_diferencial: 'Alternativas',
  tx_medico: 'Medidas de base',
  tx_farmacologico: 'Fármacos y dosis',
  tx_intervencionista: 'Intervenciones',
  criterios_uci: 'Cuándo suspender',
  criterios_tips: 'Consideraciones adicionales',
  seguimiento_hospitalario: 'En el ingreso',
  seguimiento_ambulatorio: 'Seguimiento ambulatorio',
  pronostico: 'Beneficio esperable',
  algoritmo: 'Puntos clave'
};

// Cita en linea dentro de definicionText, igual que en `factores-riesgo-cardiovascular`.
function cite(...nums) {
  return '<sup class="cite">' + nums.map(n => '<a class="cite-link" onclick="highlightBib(' + n + ')">' + n + '</a>').join(',') + '</sup>';
}

function figBlock(label, titulo, html) {
  return `<div class="modal-field modal-figure" style="margin:10px 0 4px;">
    <span class="flabel">${label} · ${titulo}</span>
    <div class="figure-body">${html}</div>
  </div>`;
}

const estadiosHtml = `
<div style="max-width:640px;margin:0 auto;font-size:9.5px;color:var(--ink);">
  <div style="display:flex;flex-direction:column;gap:5px;">
    <div style="display:grid;grid-template-columns:64px 1fr 1fr;gap:6px;align-items:stretch;">
      <div style="font-weight:700;background:var(--panel2);padding:5px;border-radius:6px;text-align:center;">Estadio</div>
      <div style="font-weight:700;background:var(--panel2);padding:5px 8px;border-radius:6px;">Qué lo define</div>
      <div style="font-weight:700;background:var(--panel2);padding:5px 8px;border-radius:6px;">Qué se hace</div>
    </div>
    <div style="display:grid;grid-template-columns:64px 1fr 1fr;gap:6px;align-items:stretch;">
      <div style="background:#3f6b5222;border:1px solid #3f6b52;border-radius:6px;padding:5px;text-align:center;font-weight:700;color:#3f6b52;">0</div>
      <div style="border:1px solid var(--line);border-radius:6px;padding:5px 8px;">Sin factores de riesgo CKM: peso y cintura normales, glucemia, presión y lípidos normales, sin enfermedad renal ni cardiovascular</div>
      <div style="border:1px solid var(--line);border-radius:6px;padding:5px 8px;color:var(--ink-dim);"><strong>Prevención primordial.</strong> Mantener el estado: alimentación, actividad física, sueño y no fumar. Lípidos, glucemia y filtrado al menos cada 5 años; presión cada año</div>
    </div>
    <div style="display:grid;grid-template-columns:64px 1fr 1fr;gap:6px;align-items:stretch;">
      <div style="background:#5f7a4a22;border:1px solid #5f7a4a;border-radius:6px;padding:5px;text-align:center;font-weight:700;color:#5f7a4a;">1</div>
      <div style="border:1px solid var(--line);border-radius:6px;padding:5px 8px;">Exceso o disfunción de la adiposidad: sobrepeso u obesidad, adiposidad abdominal, o prediabetes, <strong>sin</strong> otros factores metabólicos ni enfermedad renal</div>
      <div style="border:1px solid var(--line);border-radius:6px;padding:5px 8px;color:var(--ink-dim);"><strong>Actuar sobre la adiposidad.</strong> Estilo de vida estructurado con meta de 5 a 10% del peso; con IMC de 27 o más, valorar un fármaco basado en GLP-1. Aquí la regresión de estadio es más fácil</div>
    </div>
    <div style="display:grid;grid-template-columns:64px 1fr 1fr;gap:6px;align-items:stretch;">
      <div style="background:#8a6a1f22;border:1px solid #8a6a1f;border-radius:6px;padding:5px;text-align:center;font-weight:700;color:#8a6a1f;">2</div>
      <div style="border:1px solid var(--line);border-radius:6px;padding:5px 8px;">Factores de riesgo metabólicos o enfermedad renal: diabetes tipo 2, hipertensión, triglicéridos de 150 mg/dL o más, síndrome metabólico, o enfermedad renal crónica de riesgo moderado a alto (KDIGO)</div>
      <div style="border:1px solid var(--line);border-radius:6px;padding:5px 8px;color:var(--ink-dim);"><strong>Tratar cada factor y proteger órgano.</strong> Inhibidor de SGLT2, fármaco basado en GLP-1, finerenona, IECA o ARA II y estatina, cada uno con su umbral. Cribado anual con cociente albúmina/creatinina</div>
    </div>
    <div style="display:grid;grid-template-columns:64px 1fr 1fr;gap:6px;align-items:stretch;">
      <div style="background:#8c3a3422;border:1px solid #8c3a34;border-radius:6px;padding:5px;text-align:center;font-weight:700;color:#8c3a34;">3</div>
      <div style="border:1px solid var(--line);border-radius:6px;padding:5px 8px;">Enfermedad cardiovascular <strong>subclínica</strong>: calcio coronario de 100 o más, o pre-insuficiencia cardiaca (NT-proBNP de 125 pg/mL o más, troponina ultrasensible elevada o alteraciones ecocardiográficas); o equivalentes: ERC de riesgo muy alto o PREVENT-CVD de 20% o más</div>
      <div style="border:1px solid var(--line);border-radius:6px;padding:5px 8px;color:var(--ink-dim);"><strong>Intensificar antes del evento.</strong> Con calcio coronario, iniciar o intensificar la prevención; con pre-insuficiencia cardiaca y diabetes o ERC, iSGLT2 de primera línea</div>
    </div>
    <div style="display:grid;grid-template-columns:64px 1fr 1fr;gap:6px;align-items:stretch;">
      <div style="background:#7a1f3d22;border:1px solid #7a1f3d;border-radius:6px;padding:5px;text-align:center;font-weight:700;color:#7a1f3d;">4</div>
      <div style="border:1px solid var(--line);border-radius:6px;padding:5px 8px;">Enfermedad cardiovascular <strong>clínica</strong>: cardiopatía isquémica, insuficiencia cardiaca, ictus, enfermedad arterial periférica o fibrilación auricular. <strong>4a</strong> sin fallo renal, <strong>4b</strong> con fallo renal (filtrado menor de 15 o tratamiento renal sustitutivo crónico)</div>
      <div style="border:1px solid var(--line);border-radius:6px;padding:5px 8px;color:var(--ink-dim);"><strong>Tratamiento dirigido por guías</strong> de cada enfermedad, sin abandonar el control de los ejes metabólico y renal, que siguen determinando el pronóstico</div>
    </div>
  </div>
  <div style="color:var(--ink-dim);margin-top:5px;">La progresión <strong>no es inevitable y los estadios pueden retroceder</strong>: perder peso, remitir la diabetes o revertir la albuminuria devuelven al paciente a un estadio anterior. Los determinantes sociales de la salud atraviesan todos los estadios y forman parte del marco, no son un añadido.</div>
</div>`;

export const definicionText = `<p style="margin:0 0 14px;">El síndrome cardiovascular-renal-metabólico (CKM, por sus siglas en inglés) es el trastorno sistémico que resulta de la interacción entre la <strong>adiposidad disfuncional</strong>, las <strong>alteraciones metabólicas</strong> (diabetes, hipertensión, dislipidemia), la <strong>enfermedad renal crónica</strong> y la <strong>enfermedad cardiovascular</strong>. La American Heart Association lo formalizó en 2023 para dar nombre a algo que se veía todos los días en la consulta: estas enfermedades no son cuatro problemas independientes que coinciden, sino un continuo con mecanismos compartidos.${cite(1)} En 2026 la guía conjunta de la AHA, el ACC, la ADA y la ASN lo convirtió en recomendaciones con clase y nivel de evidencia, y afinó los criterios de cada estadio.${cite(20)}</p>

<p style="margin:18px 0 6px;"><strong style="color:var(--accent-fg);">Por qué hacía falta un marco común.</strong></p>
<p style="margin:0 0 12px;">Tratados por separado, cada eje se optimiza sin mirar a los otros: el internista ajusta la glucemia, el nefrólogo la albuminuria y el cardiólogo la insuficiencia cardiaca, con guías distintas y objetivos distintos. El marco CKM cambia dos cosas prácticas. La primera es que <strong>identifica el riesgo antes</strong>: la adiposidad disfuncional ya es un estadio, no un factor de riesgo difuso. La segunda es que reconoce que hoy existen <strong>fármacos que actúan sobre los tres ejes a la vez</strong> (inhibidores de SGLT2, agonistas del receptor de GLP-1, finerenona), de modo que la pregunta ya no es solo cuánto baja la HbA1c, sino qué órgano se protege.</p>

<p style="margin:18px 0 6px;"><strong style="color:var(--accent-fg);">Los mecanismos que comparten.</strong></p>
<p style="margin:0 0 12px;">El tejido adiposo disfuncional, sobre todo el visceral y el ectópico, libera ácidos grasos libres y adipoquinas proinflamatorias y produce resistencia a la insulina. Sobre ese sustrato se activan la inflamación crónica de bajo grado, el estrés oxidativo, el sistema renina-angiotensina-aldosterona y el sistema nervioso simpático. El resultado es simultáneo en tres territorios: disfunción endotelial y aterosclerosis en el árbol arterial, hiperfiltración glomerular y albuminuria en el riñón, y remodelado con fibrosis y disfunción diastólica en el miocardio. Cada órgano dañado empeora a los otros: la enfermedad renal acelera la cardiovascular, y la insuficiencia cardiaca reduce la perfusión renal.</p>

<p style="margin:18px 0 6px;"><strong style="color:var(--accent-fg);">Los cinco estadios.</strong></p>
${figBlock('Figura 1', 'Estadios 0 a 4 del síndrome cardiovascular-renal-metabólico', estadiosHtml)}
<p style="margin:0 0 12px;">La estadificación es la herramienta práctica del marco: sitúa al paciente en el continuo y dice qué hacer (calculadora disponible). Dos ideas importan más que la clasificación en sí. La primera es que <strong>los estadios pueden retroceder</strong>: no es una escalera de un solo sentido, y perder peso, remitir la diabetes o revertir la albuminuria devuelven al paciente a un estadio anterior con mejor pronóstico. La segunda es que los <strong>determinantes sociales de la salud</strong> (acceso a alimentos, a atención sanitaria y a medicamentos, entorno, educación) forman parte explícita del marco: condicionan tanto la progresión como la respuesta al tratamiento, y ignorarlos hace que el plan terapéutico fracase por motivos que no están en la analítica.</p>

<p style="margin:18px 0 6px;"><strong style="color:var(--accent-fg);">Cómo se estima el riesgo.</strong></p>
<p style="margin:0 0 12px;">La AHA propone las ecuaciones <strong>PREVENT</strong> (2024), que estiman el riesgo de enfermedad cardiovascular total, ateroesclerótica e insuficiencia cardiaca: a 10 años en adultos de 30 a 79 años, y a 30 años de 30 a 59.${cite(3, 20)} Sustituyen a las Pooled Cohort Equations, incorporan el filtrado glomerular y permiten añadir el cociente albúmina/creatinina, la HbA1c y un índice de privación social. La estimación a 30 años es especialmente útil en el paciente joven, en el que el riesgo a 10 años siempre parece bajo y hace perder décadas de prevención. La guía de 2026 les pone umbrales por desenlace: un PREVENT-CVD de 20% o más equivale a enfermedad subclínica (estadio 3), y uno de 7.5% o más indica iSGLT2 o GLP-1 en la diabetes; el PREVENT-ASCVD decide el hipolipemiante y el calcio coronario, y un PREVENT-HF de 5% o más pide biomarcadores.${cite(20)} Esa consulta de prevención, umbral por umbral, está en el tema Control de Factores de Riesgo Cardiovascular.</p>

<p style="margin:0;"><strong style="color:var(--accent-fg);">Panorama.</strong> Las fichas de este tema son los <strong>cinco estadios</strong>, cada uno con lo que lo define, cómo se detecta y qué se hace, más una ficha transversal sobre los fármacos que actúan en los tres ejes. El detalle de cada enfermedad no se repite aquí: la obesidad está en su tema, y la diabetes, la hipertensión y la dislipidemia en los suyos. Este tema es el mapa que los conecta.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 20, p. 9 (definición y guía de 2026), y 1 (definición de la AHA de 2023). Sin definicionCite a propósito: las citas ya van dentro del texto.
export const bibliografia = [
  'Ndumele CE, Rangaswami J, Chow SL, et al. Cardiovascular-kidney-metabolic health: a presidential advisory from the American Heart Association. Circulation. 2023;148(20):1606-1635.',
  'Ndumele CE, Neeland IJ, Tuttle KR, et al. A synopsis of the evidence for the science and clinical management of cardiovascular-kidney-metabolic (CKM) syndrome: a scientific statement from the American Heart Association. Circulation. 2023;148(20):1636-1664.',
  'Khan SS, Coresh J, Pencina MJ, et al. Novel prediction equations for absolute risk assessment of total cardiovascular disease incorporating cardiovascular-kidney-metabolic health (PREVENT): a scientific statement from the American Heart Association. Circulation. 2024;149(6):e1091-e1120.',
  'Kidney Disease: Improving Global Outcomes (KDIGO) CKD Work Group. KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117-S314.',
  'Kidney Disease: Improving Global Outcomes (KDIGO) Diabetes Work Group. KDIGO 2022 Clinical Practice Guideline for Diabetes Management in Chronic Kidney Disease. Kidney Int. 2022;102(5S):S1-S127.',
  'Zinman B, Wanner C, Lachin JM, et al. Empagliflozin, cardiovascular outcomes, and mortality in type 2 diabetes (EMPA-REG OUTCOME). N Engl J Med. 2015;373(22):2117-2128.',
  'Perkovic V, Jardine MJ, Neal B, et al. Canagliflozin and renal outcomes in type 2 diabetes and nephropathy (CREDENCE). N Engl J Med. 2019;380(24):2295-2306.',
  'Heerspink HJL, Stefansson BV, Correa-Rotter R, et al. Dapagliflozin in patients with chronic kidney disease (DAPA-CKD). N Engl J Med. 2020;383(15):1436-1446.',
  'The EMPA-KIDNEY Collaborative Group. Empagliflozin in patients with chronic kidney disease. N Engl J Med. 2023;388(2):117-127.',
  'Perkovic V, Tuttle KR, Rossing P, et al. Effects of semaglutide on chronic kidney disease in patients with type 2 diabetes (FLOW). N Engl J Med. 2024;391(2):109-121.',
  'Bakris GL, Agarwal R, Anker SD, et al. Effect of finerenone on chronic kidney disease outcomes in type 2 diabetes (FIDELIO-DKD). N Engl J Med. 2020;383(23):2219-2229.',
  'Pitt B, Filippatos G, Agarwal R, et al. Cardiovascular events with finerenone in kidney disease and type 2 diabetes (FIGARO-DKD). N Engl J Med. 2021;385(24):2252-2263.',
  'Solomon SD, McMurray JJV, Vaduganathan M, et al. Finerenone in heart failure with mildly reduced or preserved ejection fraction (FINEARTS-HF). N Engl J Med. 2024;391(16):1475-1485.',
  'McDonagh TA, Metra M, Adamo M, et al. 2023 Focused Update of the 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure. Eur Heart J. 2023;44(37):3627-3639.',
  'Lincoff AM, Brown-Frandsen K, Colhoun HM, et al. Semaglutide and cardiovascular outcomes in obesity without diabetes (SELECT). N Engl J Med. 2023;389(24):2221-2232.',
  'Marso SP, Daniels GH, Brown-Frandsen K, et al. Liraglutide and cardiovascular outcomes in type 2 diabetes (LEADER). N Engl J Med. 2016;375(4):311-322.',
  'Gaede P, Lund-Andersen H, Parving HH, Pedersen O. Effect of a multifactorial intervention on mortality in type 2 diabetes (Steno-2). N Engl J Med. 2008;358(6):580-591.',
  'American Diabetes Association Professional Practice Committee for Diabetes. Standards of Care in Diabetes 2026. Diabetes Care. 2026;49(Suppl 1).',
  'Powell-Wiley TM, Baumer Y, Baah FO, et al. Social determinants of cardiovascular disease. Circ Res. 2022;130(5):782-799.',
  'Ndumele CE, Rodriguez F, Dixon DL, Khan SS, Mukherjee D, Bajaj M, et al. 2026 AHA/ACC/ADA/ASN guideline for the prevention, detection, evaluation, and management of cardiovascular-kidney-metabolic syndrome: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2026;153. doi:10.1161/CIR.0000000000001453'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Paciente en estadio precoz (0 a 2): asintomático',
      tituloB: 'Paciente en estadio avanzado (3 a 4): con daño de órgano',
      compensada: 'La mayor parte del continuo CKM es asintomática. El paciente en estadio 1 o 2 se detecta midiendo, no escuchando: peso y cintura, presión arterial, glucemia y HbA1c, perfil lipídico, y filtrado glomerular con cociente albúmina/creatinina. La ausencia de síntomas es precisamente lo que permite intervenir cuando el daño todavía es reversible, y es la razón de que el cribado sistemático sea el núcleo del marco.',
      descompensada: 'En los estadios 3 y 4 aparece el daño: disnea de esfuerzo y edemas por insuficiencia cardiaca (con frecuencia con fracción de eyección preservada), angina, claudicación, palpitaciones por fibrilación auricular, focalidad neurológica por ictus, y los síntomas de la enfermedad renal avanzada. Con frecuencia el debut es el propio evento, en un paciente que llevaba años en estadio 2 sin que nadie lo hubiera nombrado.'
    },
    laboratorio: [
      { prueba: 'Glucemia en ayuno y HbA1c', utilidad: 'Distinguen el estadio 1 (prediabetes como marcador de adiposidad disfuncional) del estadio 2 (diabetes establecida). La prediabetes no es un hallazgo menor en este marco: define un estadio.' },
      { prueba: 'Perfil lipídico con colesterol no-HDL y triglicéridos', utilidad: 'La hipertrigliceridemia (150 mg/dL o más en la guía de 2026; el aviso de 2023 usaba 135) es uno de los criterios de estadio 2. El colesterol no-HDL refleja mejor la carga aterogénica en el paciente con adiposidad y resistencia a la insulina.' },
      { prueba: 'Creatinina con filtrado glomerular estimado', utilidad: 'Un filtrado por debajo de 60 mL/min/1.73 m² mantenido define enfermedad renal crónica, y junto con la albuminuria fija el riesgo según KDIGO: el riesgo moderado a alto es estadio 2, y el muy alto (G3a con A3, G3b con A2 o A3, o G4 a G5) equivale a estadio 3. Es además una variable de las ecuaciones PREVENT.' },
      { prueba: 'Cociente albúmina/creatinina en orina', utilidad: 'La prueba más infrautilizada del marco: detecta daño renal con filtrado normal y sube al paciente a estadio 2. Un cociente de 30 mg/g o más, confirmado, es criterio. Que el riesgo sea muy alto depende de la combinación con el filtrado: un cociente de 300 o más (A3) con filtrado de 60 o más sigue siendo riesgo moderado a alto, y con G3a ya es muy alto. Desde el estadio 2 se pide al menos cada año.' },
      { prueba: 'Péptidos natriuréticos (BNP o NT-proBNP)', utilidad: 'Un NT-proBNP de 125 pg/mL o más sin insuficiencia cardiaca clínica es pre-insuficiencia cardiaca y coloca al paciente en estadio 3, que es donde más cambia la conducta. Se piden cuando el PREVENT-HF a 10 años es de 5% o más.' },
      { prueba: 'Troponina de alta sensibilidad', utilidad: 'Una elevación crónica, sin síndrome coronario agudo, también define pre-insuficiencia cardiaca: troponina T ultrasensible de 14 ng/L o más en la mujer y 22 en el hombre, o troponina I ultrasensible de 10 y 12. Biomarcador y ecocardiograma alterados juntos marcan el riesgo más alto.' },
      { prueba: 'Potasio y bicarbonato', utilidad: 'Necesarios antes y durante el tratamiento con IECA o ARA, inhibidores de SGLT2 y finerenona; el potasio condiciona el inicio y la titulación de la finerenona.' }
    ],
    no_invasivos: [
      { metodo: 'Estadificación CKM 0 a 4 (calculadora disponible)', interpretacion: 'Sitúa al paciente en el continuo a partir de la adiposidad, los factores metabólicos, la función renal y la enfermedad cardiovascular subclínica o clínica.', cutoff: 'Estadio 1 desde el exceso o la disfunción de la adiposidad; estadio 2 con cualquier factor metabólico o enfermedad renal de riesgo moderado a alto; estadio 3 con enfermedad subclínica o sus equivalentes; estadio 4 con enfermedad clínica' },
      { metodo: 'Ecuaciones PREVENT (AHA 2024)', interpretacion: 'Estiman el riesgo de enfermedad cardiovascular total, ateroesclerótica e insuficiencia cardiaca a 10 años (de 30 a 79 años) y a 30 años (de 30 a 59), incorporando el filtrado glomerular y, de forma opcional, la albuminuria, la HbA1c y un índice de privación social. No se usan con enfermedad cardiovascular clínica.', cutoff: 'PREVENT-CVD de 20% o más: estadio 3; de 7.5% o más: iSGLT2 o GLP-1 en la diabetes, y fármaco en la hipertensión de 130/80 a 139/89. PREVENT-ASCVD de 5% o más: iniciar hipolipemiante; de 3 a menos de 10%: el calcio coronario puede informar la decisión. PREVENT-HF de 5% o más: biomarcadores' },
      { metodo: 'Puntuación de calcio coronario', interpretacion: 'Detecta aterosclerosis subclínica y es una de las vías de entrada al estadio 3 en el paciente sin enfermedad clínica.', cutoff: '100 o más unidades Agatston define el estadio 3. Un cero se asocia a bajo riesgo a corto y mediano plazo en la población general, pero su utilidad es limitada en el síndrome CKM, sobre todo en el joven con varios factores. Se pide con PREVENT-ASCVD de 3 a menos de 10% cuando la decisión es incierta' },
      { metodo: 'Presión arterial con medida fuera de consulta', interpretacion: 'La hipertensión es criterio de estadio 2, y la confirmación con automedida domiciliaria o monitorización ambulatoria evita clasificar mal por bata blanca (ver el tema de Hipertensión Arterial).', cutoff: 'Umbrales de consulta y fuera de consulta según el tema de Hipertensión Arterial' }
    ],
    imagen: [
      { modalidad: 'Ecocardiograma', hallazgos: 'Hipertrofia ventricular izquierda, disfunción diastólica, dilatación auricular izquierda y alteración del strain longitudinal global: todos son marcadores de enfermedad cardiaca subclínica que colocan al paciente en estadio 3.' },
      { modalidad: 'Angio-TC coronaria o índice tobillo-brazo', hallazgos: 'La aterosclerosis coronaria subclínica en la angio-TC (o en un cateterismo) y un índice tobillo-brazo bajo sin claudicación también cumplen el criterio de estadio 3. La ecografía carotídea ayuda a estimar el riesgo, pero la guía de 2026 no la usa para estadificar.' },
      { modalidad: 'Ecografía renal', hallazgos: 'Valora el tamaño y descarta uropatía obstructiva o enfermedad renovascular cuando el deterioro del filtrado no encaja con el perfil metabólico.' },
      { modalidad: 'Elastografía hepática', hallazgos: 'La enfermedad hepática esteatósica metabólica acompaña con frecuencia al continuo CKM y su estadio de fibrosis añade información pronóstica (ver el tema de Obesidad).' }
    ]
  },
  clasificacion: {
    compensada_descompensada: `La clasificación del marco CKM es su <strong>estadificación de 0 a 4</strong>, que ordena en un continuo lo que antes se veía como enfermedades separadas y traduce cada posición en una conducta concreta (ver la Figura 1 de Definición y la calculadora). Sobre ella se superponen dos elementos: la <strong>estimación cuantitativa del riesgo</strong> con las ecuaciones PREVENT, y los <strong>determinantes sociales de la salud</strong>, que el marco incorpora de forma explícita porque modifican tanto la progresión como la viabilidad del tratamiento.`,
    escalas: [
      { nombre: 'Estadios CKM de la AHA (calculadora disponible)', componentes: 'Adiposidad y su distribución, factores de riesgo metabólicos, función renal y albuminuria, y enfermedad cardiovascular subclínica o clínica.', formula: 'Estadio 0 a 4; el estadio 4 se subdivide en 4a (sin fallo renal) y 4b (con fallo renal: filtrado menor de 15 mL/min/1.73 m² o tratamiento renal sustitutivo crónico).', interpretacion: '0 sin factores; 1 exceso o disfunción de la adiposidad; 2 factores metabólicos (triglicéridos de 150 o más) o enfermedad renal de riesgo moderado a alto; 3 enfermedad cardiovascular subclínica (calcio coronario de 100 o más, pre-insuficiencia cardiaca) o equivalente (enfermedad renal de riesgo muy alto, PREVENT-CVD de 20% o más); 4 enfermedad cardiovascular clínica. Los estadios pueden retroceder.' },
      { nombre: 'Ecuaciones PREVENT (AHA 2024)', componentes: 'Edad, sexo, colesterol total y HDL, presión arterial sistólica, diabetes, tabaquismo, tratamiento antihipertensivo e hipolipemiante, y filtrado glomerular; de forma opcional, cociente albúmina/creatinina, HbA1c e índice de privación social.', formula: 'Riesgo a 10 años (de 30 a 79 años) y a 30 años (de 30 a 59) de enfermedad cardiovascular total, ateroesclerótica e insuficiencia cardiaca.', interpretacion: 'Sustituyen a las Pooled Cohort Equations. La estimación a 30 años evita infratratar al paciente joven, en el que el riesgo a 10 años siempre parece bajo.' },
      { nombre: 'Matriz de riesgo renal de KDIGO', componentes: 'Filtrado glomerular (G1 a G5) y albuminuria (A1 menor de 30, A2 de 30 a menos de 300, A3 de 300 mg/g o más).', formula: 'Matriz filtrado por albuminuria con código de color.', interpretacion: 'Riesgo moderado a alto (G1 a G2 con A2 a A3, G3a con A1 a A2, o G3b con A1): criterio de estadio 2. Riesgo muy alto (G3a con A3, G3b con A2 a A3, o G4 a G5): equivalente de enfermedad subclínica, estadio 3.' },
      { nombre: 'Criterios de síndrome metabólico', componentes: 'Cintura de 88 cm o más en la mujer y 102 en el hombre (80 y 90 en ascendencia asiática); HDL menor de 50 mg/dL en la mujer y 40 en el hombre; triglicéridos de 150 mg/dL o más; presión de 130/80 o más o tratamiento antihipertensivo; glucosa en ayunas de 100 mg/dL o más.', formula: 'Tres o más de los cinco criterios.', interpretacion: 'Es una de las formas de cumplir el estadio 2. El marco CKM lo integra pero va más allá, porque añade de forma explícita el eje renal y el cardiovascular subclínico.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Estadio 0: sin factores de riesgo',
      color: '#3f6b52',
      definicion: 'Persona sin ningún factor de riesgo cardiovascular-renal-metabólico: peso y perímetro de cintura normales, glucemia y presión arterial normales, perfil lipídico normal, sin enfermedad renal crónica y sin enfermedad cardiovascular. Es el punto de partida del continuo y el único estadio en el que el objetivo es no entrar en el siguiente.',
      fisiopatologia: 'No hay todavía adiposidad disfuncional ni resistencia a la insulina, de modo que la cascada compartida (inflamación, estrés oxidativo, activación del sistema renina-angiotensina-aldosterona y del simpático) no se ha puesto en marcha. Mantener este estado durante décadas es lo que más reduce el riesgo acumulado a lo largo de la vida.',
      epidemiologia: 'La proporción de adultos en estadio 0 disminuye con la edad y es baja en poblaciones con alta prevalencia de obesidad. En México y en buena parte de América Latina la mayoría de los adultos ya ha salido de este estadio.',
      factores_riesgo: ['Antecedente familiar de diabetes, hipertensión o enfermedad cardiovascular precoz', 'Entorno alimentario obesogénico e inseguridad alimentaria', 'Sedentarismo y sueño insuficiente', 'Determinantes sociales adversos: acceso limitado a atención, educación o alimentos saludables', 'Etnia y ascendencia con mayor riesgo cardiometabólico', 'Antecedentes obstétricos adversos (diabetes gestacional, preeclampsia, parto pretérmino)', 'Enfermedades inflamatorias crónicas y tratamientos que favorecen la ganancia de peso'],
      clinica: 'Asintomático por definición. Se identifica en la consulta de rutina o en un chequeo, midiendo peso, talla, cintura y presión arterial y solicitando glucemia y perfil lipídico.',
      criterios_dx: 'Ausencia de todos los criterios de estadios superiores: índice de masa corporal y cintura normales, glucemia en ayuno y HbA1c normales, presión arterial normal, perfil lipídico normal, filtrado glomerular normal con cociente albúmina/creatinina menor de 30 mg/g, y sin enfermedad cardiovascular conocida.',
      laboratorio: 'Lípidos, glucemia (en ayuno o HbA1c) y creatinina con filtrado glomerular al menos cada 5 años. El cociente albúmina/creatinina se pide de rutina desde el estadio 2.',
      imagen: 'No indicada en ausencia de factores de riesgo.',
      complementarios: 'Registro de los antecedentes obstétricos adversos y de las enfermedades inflamatorias crónicas, que modifican el riesgo y no aparecen en las calculadoras clásicas.',
      dx_diferencial: 'La frontera con el estadio 1 la marca la adiposidad: basta un perímetro de cintura elevado o una prediabetes para salir del estadio 0, aunque el índice de masa corporal sea normal.',
      tx_medico: 'Prevención primordial: alimentación de patrón mediterráneo o DASH, actividad física de al menos 150 minutos semanales con trabajo de fuerza, sueño suficiente y de calidad, no fumar, consumo de alcohol moderado o nulo, y mantenimiento del peso a lo largo de la vida.',
      tx_farmacologico: 'Ninguno. Prescribir fármacos en este estadio es sobretratamiento.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'No aplica. La intensificación viene definida por el paso al estadio siguiente.',
      criterios_tips: 'Este es el estadio donde las intervenciones de salud pública (entorno alimentario, urbanismo, políticas) tienen más impacto que cualquier prescripción individual.',
      seguimiento_hospitalario: 'Peso, cintura y presión arterial al menos cada año; lípidos, glucemia y filtrado glomerular al menos cada 5 años en el adulto sin factores de riesgo, y antes si aparece cualquiera de ellos.',
      seguimiento_ambulatorio: 'Reevaluar en cada contacto los cambios de peso y de hábitos, y aprovechar los momentos vitales de riesgo (embarazo, menopausia, cambio de trabajo, abandono del tabaco) para reforzar la prevención.',
      pronostico: 'Excelente. Mantenerse en estadio 0 hasta edades avanzadas es el mejor predictor de longevidad libre de enfermedad cardiovascular.',
      algoritmo: ['Confirmar la ausencia de todos los criterios de estadios superiores, incluida la cintura y la albuminuria si hay factores de riesgo', 'Prevención primordial: alimentación, actividad física con trabajo de fuerza, sueño, no fumar y mantenimiento del peso', 'No prescribir fármacos: en este estadio son sobretratamiento', 'Registrar antecedentes obstétricos adversos y enfermedades inflamatorias, que las calculadoras clásicas no recogen', 'Peso, cintura y presión cada año; lípidos, glucemia y filtrado al menos cada 5 años, y en cada momento vital de riesgo']
    },
    {
      nombre: 'Estadio 1: exceso o disfunción de la adiposidad',
      color: '#5f7a4a',
      definicion: 'Presencia de sobrepeso u obesidad, de adiposidad abdominal, o de adiposidad disfuncional manifestada como intolerancia a la glucosa o prediabetes, <strong>sin</strong> otros factores de riesgo metabólicos ni enfermedad renal crónica. Es la puerta de entrada al continuo y el estadio donde la regresión es más alcanzable.',
      fisiopatologia: 'El tejido adiposo desborda su capacidad de almacenamiento seguro y empieza a comportarse de forma disfuncional: libera ácidos grasos libres y adipoquinas proinflamatorias, y la grasa se deposita de forma ectópica. Aparece la resistencia a la insulina, que es el primer eslabón de la cascada compartida. Todavía no hay daño de órgano. El mecanismo detallado está en el tema de Obesidad.',
      epidemiologia: 'Es el estadio más prevalente en población adulta en países con alta carga de obesidad, y el que más ha crecido en las últimas décadas, también en adultos jóvenes.',
      factores_riesgo: ['Balance energético positivo mantenido y entorno obesogénico', 'Predisposición genética poligénica', 'Sueño insuficiente y trabajo por turnos', 'Fármacos que favorecen la ganancia de peso', 'Sedentarismo con pérdida de masa muscular', 'Antecedente de diabetes gestacional o de síndrome de ovario poliquístico', 'Determinantes sociales adversos e inseguridad alimentaria'],
      clinica: 'Asintomático. Se detecta midiendo el peso, la talla y sobre todo el <strong>perímetro de cintura</strong>, que identifica adiposidad central incluso con índice de masa corporal normal, y solicitando una glucemia o una HbA1c.',
      criterios_dx: 'Índice de masa corporal de 25 o más (23 o más en ascendencia asiática), o perímetro de cintura de 88 cm o más en la mujer y 102 en el hombre (80 y 90 en ascendencia asiática), o prediabetes (glucemia en ayuno de 100 a 125 mg/dL o HbA1c de 5.7 a 6.4%), sin diabetes, hipertensión, triglicéridos de 150 o más, síndrome metabólico ni enfermedad renal crónica.',
      laboratorio: 'Lípidos, glucemia (en ayuno y HbA1c) y creatinina con filtrado glomerular al menos cada 2 a 3 años, para detectar a tiempo los criterios de estadio 2. Con prediabetes, FIB-4 cada 2 a 3 años.',
      imagen: 'No necesaria de rutina. La composición corporal o la elastografía hepática se reservan a situaciones concretas (ver el tema de Obesidad).',
      complementarios: 'Con obesidad, buscar cada año los síntomas de apnea del sueño con una herramienta validada; con prediabetes, calcular el FIB-4 cada 2 a 3 años por la enfermedad hepática esteatósica metabólica. Las dos acompañan con frecuencia a este estadio y modifican el manejo.',
      dx_diferencial: 'La frontera con el estadio 2 la cruza cualquier factor metabólico establecido (diabetes, hipertensión, triglicéridos de 150 o más, síndrome metabólico) o una enfermedad renal crónica de riesgo moderado a alto, que puede ser solo albuminuria con filtrado normal: ante la duda, un cociente albúmina/creatinina evita dejar en estadio 1 a quien ya está en el 2.',
      tx_medico: 'El objetivo es actuar sobre la adiposidad: alimentación con déficit calórico moderado, actividad física con trabajo de fuerza y apoyo conductual estructurado, con una meta de perder al menos 5 a 10% del peso inicial, que ya reduce el riesgo del síndrome CKM. Es el estadio en el que la regresión a estadio 0 es realista.',
      tx_farmacologico: 'Con índice de masa corporal de 27 o más, añadir un fármaco basado en GLP-1 con beneficio probado al programa estructurado de estilo de vida puede ser beneficioso (clase 2a): baja el peso y mejora la glucemia y el perfil de riesgo; la guía advierte que, a precios de EUA de 2025, no resulta costo-efectivo. Otros fármacos para la obesidad pueden ser razonables (2b). Tras una diabetes gestacional con prediabetes posparto, estilo de vida o metformina (clase 1). El estadio por sí solo no indica estatina, IECA ni iSGLT2: la estatina la decide el PREVENT-ASCVD, como en cualquier adulto (ver Control de Factores de Riesgo Cardiovascular).',
      tx_intervencionista: 'Cirugía metabólica si se cumplen los criterios por índice de masa corporal (ver el tema de Obesidad); no la justifica el estadio CKM por si solo.',
      criterios_uci: 'No aplica. La intensificación la marca la aparición de cualquier criterio de estadio 2.',
      criterios_tips: 'Es el momento de abordar el sueño, el estrés y los determinantes sociales: intervenciones que en estadios avanzados llegan tarde.',
      seguimiento_hospitalario: 'Peso, cintura y presión arterial al menos cada año; lípidos, glucemia y filtrado glomerular al menos cada 2 a 3 años, o antes si el peso aumenta. Con obesidad, síntomas de apnea del sueño cada año.',
      seguimiento_ambulatorio: 'Vigilar de forma activa la aparición de hipertensión, diabetes, dislipidemia o albuminuria, que suponen el paso a estadio 2. Reforzar el mantenimiento del peso, que es donde se pierde el resultado.',
      pronostico: 'Bueno si se actúa: la pérdida de peso mantenida puede devolver al paciente al estadio 0. Sin intervención, la progresión a estadio 2 es la evolución habitual en pocos años.',
      algoritmo: ['Medir peso, talla y perímetro de cintura, y solicitar glucemia o HbA1c: la adiposidad abdominal define el estadio aunque el IMC sea normal', 'Pedir lípidos, glucemia y filtrado (y el cociente albúmina/creatinina si hay duda) para confirmar que no hay criterios de estadio 2', 'Objetivo: perder al menos 5 a 10% del peso con alimentación, actividad física con fuerza y apoyo conductual', 'Con IMC de 27 o más, valorar un fármaco basado en GLP-1 (2a); metformina en la prediabetes tras una diabetes gestacional', 'Apnea del sueño cada año si hay obesidad y FIB-4 cada 2 a 3 años si hay prediabetes; lípidos, glucemia y filtrado cada 2 a 3 años']
    },
    {
      nombre: 'Estadio 2: factores metabólicos y enfermedad renal',
      color: '#8a6a1f',
      definicion: 'Presencia de uno o más factores de riesgo metabólicos establecidos (diabetes tipo 2, hipertensión, triglicéridos de 150 mg/dL o más, o síndrome metabólico) o de <strong>enfermedad renal crónica de riesgo moderado a alto</strong> según KDIGO, sin enfermedad cardiovascular subclínica ni clínica. Es el estadio más numeroso en la consulta de medicina interna y donde el tratamiento cambia más el pronóstico.',
      fisiopatologia: 'La resistencia a la insulina y la inflamación crónica ya han producido consecuencias medibles en varios ejes a la vez: hiperglucemia, elevación de la presión arterial, dislipidemia aterogénica e hiperfiltración glomerular con albuminuria. El daño de órgano está comenzando pero todavía no se ha manifestado como enfermedad cardiovascular.',
      epidemiologia: 'Concentra a la mayor parte de los pacientes con diabetes tipo 2 y a una proporción muy alta de los adultos de mediana edad y mayores. La enfermedad renal crónica está especialmente infradiagnosticada en este estadio porque exige pedir el cociente albúmina/creatinina.',
      factores_riesgo: ['Progresión desde el estadio 1 sin intervención sobre la adiposidad', 'Duración de la exposición a los factores metabólicos', 'Episodios de lesión renal aguda', 'Uso de nefrotóxicos y de contraste yodado', 'Tabaquismo', 'Antecedente familiar de enfermedad renal o cardiovascular precoz', 'Determinantes sociales que dificultan la adherencia y el acceso a los fármacos'],
      clinica: 'Habitualmente asintomático. Los síntomas, cuando aparecen, corresponden a cada enfermedad por separado y suelen ser tardíos. La detección es analítica y con la medida de la presión arterial.',
      criterios_dx: 'Cualquiera de: diabetes tipo 2 (glucosa en ayunas de 126 mg/dL o más, o HbA1c de 6.5% o más), hipertensión (130/80 mm Hg o más, o tratamiento antihipertensivo), triglicéridos de 150 mg/dL o más, síndrome metabólico, o enfermedad renal crónica de riesgo moderado a alto (G1 a G2 con A2 a A3, G3a con A1 a A2, o G3b con A1). Sin enfermedad cardiovascular subclínica ni clínica, y sin sus equivalentes (enfermedad renal de riesgo muy alto o PREVENT-CVD de 20% o más).',
      laboratorio: 'Al menos cada año: lípidos (con colesterol no-HDL), glucemia o HbA1c, filtrado glomerular y cociente albúmina/creatinina; potasio con los fármacos que lo suben. NT-proBNP o troponina ultrasensible si el PREVENT-HF a 10 años es de 5% o más.',
      imagen: 'Calcio coronario con PREVENT-ASCVD de 3 a menos de 10% cuando la decisión es incierta, y ecocardiograma según los biomarcadores: un hallazgo positivo reclasifica al paciente a estadio 3.',
      complementarios: 'Estimación del riesgo con las ecuaciones PREVENT a 10 años (y a 30 años hasta los 59); revisión de la adherencia y del acceso real a los fármacos, que en este estadio determina el resultado tanto como la elección terapéutica.',
      dx_diferencial: 'La frontera con el estadio 3 la cruza cualquier marcador de enfermedad cardiovascular subclínica (calcio coronario de 100 o más, pre-insuficiencia cardiaca por biomarcadores o ecocardiograma) o un equivalente: enfermedad renal de riesgo muy alto o PREVENT-CVD de 20% o más. Por eso conviene buscarlos en el paciente con varios factores.',
      tx_medico: 'Tratar cada factor según su tema (Diabetes Mellitus, Hipertensión Arterial, Dislipidemias, Obesidad) pero con una lógica añadida: elegir, cuando sea posible, las opciones que protegen más de un eje. Abordaje multifactorial intensificado en la diabetes (clase 1), presión arterial por debajo de 130/80, estatina según el riesgo, control glucémico individualizado, abandono del tabaco y estilo de vida.',
      tx_farmacologico: 'Aquí entran los fármacos transversales (ver la ficha correspondiente), cada uno con su umbral. <strong>Diabetes tipo 2 con PREVENT-CVD de 7.5% o más</strong>: iSGLT2 o fármaco basado en GLP-1 con beneficio demostrado (clase 1); la metformina se suma si la HbA1c queda 0.5 a 1% sobre la meta. <strong>Enfermedad renal</strong> con diabetes, o sin ella con cociente albúmina/creatinina de 30 o más, y filtrado de 30 o más: <strong>IECA o ARA II</strong> a dosis máxima tolerada (clase 1); <strong>iSGLT2</strong> con filtrado de 20 o más si hay diabetes o un cociente de 200 o más (de 30 a 199 puede considerarse). Si con ambos persiste en la diabetes un cociente de 30 o más, con filtrado de 25 o más: <strong>finerenona</strong>; si persiste uno de 100 o más: <strong>fármaco basado en GLP-1</strong> (los dos, clase 1). Y estatina según el riesgo.',
      tx_intervencionista: 'No aplica de forma directa; la cirugía metabólica se valora por los criterios de la obesidad y puede producir la remisión de la diabetes y la regresión de estadio.',
      criterios_uci: 'Intensificar cuando aparezcan marcadores de enfermedad subclínica, cuando la albuminuria progrese pese al tratamiento, o cuando el riesgo estimado sea alto.',
      criterios_tips: 'La albuminuria es reversible: reducirla es un objetivo terapéutico en sí mismo y se asocia a mejor pronóstico renal y cardiovascular.',
      seguimiento_hospitalario: 'Al menos cada año: presión arterial, glucemia, lípidos, filtrado glomerular y cociente albúmina/creatinina. Potasio y filtrado a las 2 a 4 semanas de iniciar un IECA, un ARA II o un antagonista mineralocorticoide; albuminuria otra vez a los 3 a 6 meses de un tratamiento protector renal, y HbA1c cada 3 a 6 meses tras iniciar un iSGLT2 o un GLP-1 en la diabetes.',
      seguimiento_ambulatorio: 'Revisar en cada visita la adherencia, la tolerancia y el acceso a los fármacos, y reevaluar el estadio: la mejoría de la albuminuria o la remisión de la diabetes pueden significar regresión.',
      pronostico: 'Es el estadio con mayor rendimiento del tratamiento. El abordaje multifactorial intensivo reduce de forma marcada los eventos y la mortalidad (estudio Steno-2), y los fármacos cardiorrenales añaden beneficio sobre el control de los factores.',
      algoritmo: ['Confirmar el estadio: diabetes, hipertensión, triglicéridos de 150 o más, síndrome metabólico o enfermedad renal de riesgo moderado a alto', 'Pedir siempre filtrado glomerular Y cociente albúmina/creatinina: la enfermedad renal se pierde si solo se mira la creatinina', 'Buscar enfermedad subclínica con criterio (biomarcadores si PREVENT-HF de 5% o más, calcio coronario si PREVENT-ASCVD de 3 a menos de 10%) para no infraestadificar', 'Diabetes con PREVENT-CVD de 7.5% o más: iSGLT2 o GLP-1; enfermedad renal: IECA o ARA II, iSGLT2, y finerenona o GLP-1 si persiste la albuminuria', 'Estimar el riesgo con PREVENT y revisar adherencia y acceso; reevaluar el estadio, que puede retroceder']
    },
    {
      nombre: 'Estadio 3: enfermedad cardiovascular subclínica',
      color: '#8c3a34',
      definicion: 'Presencia de enfermedad cardiovascular <strong>subclínica</strong> en un paciente con factores CKM: aterosclerosis coronaria subclínica (sobre todo calcio coronario de 100 o más) o pre-insuficiencia cardiaca (biomarcadores elevados o alteraciones ecocardiográficas). Se incluyen también los <strong>equivalentes de riesgo</strong>: la enfermedad renal crónica de riesgo muy alto y un PREVENT-CVD a 10 años de 20% o más.',
      fisiopatologia: 'El daño que en el estadio 2 era funcional y reversible ya ha dejado huella estructural: placa en la pared arterial, fibrosis e hipertrofia en el miocardio, o reducción sostenida de la masa nefronal. El paciente sigue asintomático, pero su trayectoria ya no es la de alguien con factores de riesgo aislados.',
      epidemiologia: 'Es un estadio infrarreconocido porque exige buscarlo: sin péptidos natriuréticos, sin calcio coronario y sin ecocardiograma, estos pacientes se manejan como si fueran estadio 2 y se infratratan.',
      factores_riesgo: ['Varios factores metabólicos coexistentes y de larga duración', 'Albuminuria intensa o filtrado glomerular en descenso', 'Diabetes de larga evolución', 'Antecedente familiar de enfermedad cardiovascular precoz', 'Tabaquismo activo', 'Lipoproteína(a) elevada (ver el tema de Dislipidemias)', 'Inflamación crónica persistente'],
      clinica: 'Asintomático por definición: si hay síntomas de enfermedad cardiovascular, el paciente está en estadio 4. Puede haber signos indirectos como la hipertrofia ventricular en el electrocardiograma o un soplo carotídeo.',
      criterios_dx: 'Aterosclerosis coronaria subclínica: calcio coronario de 100 o más unidades Agatston (también cuentan el calcio incidental moderado a grave, la placa en angio-TC o cateterismo, y un índice tobillo-brazo bajo sin claudicación). O pre-insuficiencia cardiaca: NT-proBNP de 125 pg/mL o más, troponina T ultrasensible de 14 ng/L o más en la mujer y 22 en el hombre, troponina I ultrasensible de 10 y 12, o alteraciones ecocardiográficas; los dos juntos marcan el riesgo más alto. O un equivalente: enfermedad renal de riesgo muy alto (G3a con A3, G3b con A2 a A3, o G4 a G5) o PREVENT-CVD de 20% o más.',
      laboratorio: 'NT-proBNP o troponina ultrasensible para buscar pre-insuficiencia cardiaca cuando el PREVENT-HF es de 5% o más (2a). El resto del panel del estadio 2 al menos cada año, y filtrado y potasio a las 2 a 4 semanas de cada fármaco que actúa sobre el sistema renina-angiotensina-aldosterona.',
      imagen: 'Puntuación de calcio coronario, ecocardiograma con valoración de la hipertrofia, la función diastólica y el strain, y angio-TC coronaria según disponibilidad y contexto.',
      complementarios: 'Reevaluación del riesgo con PREVENT, y valoración de si procede derivar a cardiología o nefrología para completar el estudio o compartir el seguimiento.',
      dx_diferencial: 'La frontera con el estadio 4 la cruza la aparición de enfermedad cardiovascular clínica: un evento, un diagnóstico de insuficiencia cardiaca sintomática o una fibrilación auricular documentada.',
      tx_medico: 'El objetivo cambia: ya no es solo controlar factores, sino <strong>prevenir el primer evento</strong> en un paciente que ya tiene enfermedad. Con pre-insuficiencia cardiaca, estilo de vida intensivo y control intensivo de los factores (clase 1); objetivos más estrictos de lípidos y de presión arterial, y prioridad al abandono del tabaco.',
      tx_farmacologico: 'Con calcio coronario de más de 100, iniciar o intensificar las terapias preventivas puede ser beneficioso (2a): estatina con metas de colesterol LDL según la carga de calcio (ver el tema de Dislipidemias) y presión por debajo de 130/80. Con <strong>pre-insuficiencia cardiaca y diabetes tipo 2 o enfermedad renal</strong>, el iSGLT2 es la primera línea para prevenir la insuficiencia cardiaca (clase 1); si además hay diabetes, enfermedad renal y un cociente albúmina/creatinina de 100 o más, es razonable añadir un fármaco basado en GLP-1, y con uno de 30 o más, finerenona (2a). La antiagregación en prevención primaria se individualiza y no es sistemática.',
      tx_intervencionista: 'No indicada por el estadio en sí; la revascularización corresponde a la enfermedad clínica.',
      criterios_uci: 'Intensificar el seguimiento y el tratamiento; derivar a cardiología o nefrología cuando el estudio o la titulación lo requieran.',
      criterios_tips: 'Es el último estadio en el que se puede hablar de prevención primaria: reconocerlo es la diferencia entre prevenir el evento y tratarlo.',
      seguimiento_hospitalario: 'Al menos cada año, presión arterial, lípidos, glucemia, filtrado y cociente albúmina/creatinina; HbA1c cada 3 a 6 meses tras iniciar un iSGLT2 o un GLP-1 en la diabetes, y albuminuria a los 3 a 6 meses de un tratamiento protector renal. Reevaluar los marcadores que definieron el estadio.',
      seguimiento_ambulatorio: 'Seguimiento compartido con cardiología o nefrología según el eje dominante, con objetivos escritos y revisión sistemática de la adherencia.',
      pronostico: 'Peor que el del estadio 2 pero muy modificable: es el punto de mayor rendimiento de la intensificación terapéutica, porque el evento todavía no ha ocurrido.',
      algoritmo: ['Buscar enfermedad subclínica con criterio: biomarcadores si PREVENT-HF de 5% o más, calcio coronario si PREVENT-ASCVD de 3 a menos de 10% y la decisión es incierta', 'Incluir también los equivalentes: enfermedad renal de riesgo muy alto o PREVENT-CVD de 20% o más', 'Intensificar objetivos: colesterol LDL según la carga de calcio, presión arterial por debajo de 130/80', 'Pre-insuficiencia cardiaca con diabetes o enfermedad renal: iSGLT2 de primera línea; GLP-1 o finerenona según la albuminuria', 'Compartir el seguimiento con cardiología o nefrología; es el último estadio de prevención primaria']
    },
    {
      nombre: 'Estadio 4: enfermedad cardiovascular clínica',
      color: '#7a1f3d',
      definicion: 'Enfermedad cardiovascular <strong>clínica</strong> en un paciente con factores CKM: cardiopatía isquémica, insuficiencia cardiaca, ictus, enfermedad arterial periférica o fibrilación auricular. Se subdivide en <strong>4a</strong> (sin fallo renal) y <strong>4b</strong> (con fallo renal: filtrado glomerular menor de 15 mL/min/1.73 m² o necesidad de tratamiento renal sustitutivo crónico), porque el fallo renal cambia de forma sustancial el pronóstico y las opciones terapéuticas.',
      fisiopatologia: 'El daño acumulado en los tres ejes se ha traducido en enfermedad manifiesta. A partir de aquí los ejes se retroalimentan de forma acelerada: la insuficiencia cardiaca reduce la perfusión renal y la congestión venosa daña el riñón; la enfermedad renal genera sobrecarga, anemia y alteraciones minerales que dañan el corazón. Es el síndrome cardiorrenal en su expresión clínica.',
      epidemiologia: 'Concentra la mayor parte de la mortalidad y del gasto sanitario del continuo CKM. La coexistencia de enfermedad renal (estadio 4b) multiplica el riesgo y limita el arsenal terapéutico.',
      factores_riesgo: ['Progresión no controlada desde estadios previos', 'Enfermedad renal crónica avanzada', 'Diabetes de larga evolución con mal control', 'Edad avanzada y fragilidad', 'Falta de acceso o de adherencia al tratamiento', 'Hospitalizaciones repetidas por descompensación', 'Anemia y alteraciones del metabolismo mineral en la enfermedad renal'],
      clinica: 'La de cada enfermedad: angina o infarto, disnea y edemas por insuficiencia cardiaca (con frecuencia con fracción de eyección preservada en este perfil de paciente), focalidad neurológica por ictus, claudicación o isquemia crítica, y palpitaciones o embolia por fibrilación auricular.',
      criterios_dx: 'Diagnóstico establecido de cardiopatía isquémica, insuficiencia cardiaca, ictus, enfermedad arterial periférica o fibrilación auricular por sus propios criterios. Es 4b si hay fallo renal (filtrado menor de 15 o tratamiento renal sustitutivo crónico); una enfermedad renal G4 sin fallo sigue siendo 4a.',
      laboratorio: 'El del estadio 3 más los parámetros propios de cada enfermedad y de la enfermedad renal avanzada: hemograma, potasio, bicarbonato, calcio, fósforo y hormona paratiroidea, péptidos natriuréticos seriados.',
      imagen: 'La correspondiente a cada enfermedad: ecocardiograma, coronariografía, imagen cerebral, ecografía Doppler arterial.',
      complementarios: 'Rehabilitación cardiaca, planificación anticipada de cuidados en el paciente frágil o con fallo renal avanzado, y coordinación explícita entre medicina interna, cardiología y nefrología para evitar recomendaciones contradictorias.',
      dx_diferencial: 'La distinción clave dentro del estadio es 4a frente a 4b, porque el fallo renal condiciona la elección y la dosis de casi todos los fármacos y ensombrece el pronóstico.',
      tx_medico: 'Tratamiento dirigido por guías de cada enfermedad, <strong>sin abandonar el control de los ejes metabólico y renal</strong>, que siguen determinando el pronóstico. Rehabilitación, manejo del volumen, y atención a la fragilidad y a la carga de tratamiento.',
      tx_farmacologico: 'Terapia óptima de la enfermedad clínica (los cuatro pilares en la insuficiencia cardiaca, antiagregación y estatina de alta intensidad en la enfermedad ateroesclerótica, anticoagulación en la fibrilación auricular según el riesgo) más los fármacos transversales con indicación propia. <strong>iSGLT2</strong>: insuficiencia cardiaca con cualquier fracción de eyección y enfermedad renal con filtrado de 20 o más (clase 1), y primera línea entre los hipoglucemiantes con diabetes e insuficiencia cardiaca. <strong>iSGLT2 o GLP-1</strong>: diabetes con enfermedad ateroesclerótica (clase 1). <strong>GLP-1</strong>: sobrepeso u obesidad (IMC de 27 o más) con enfermedad ateroesclerótica, y obesidad con insuficiencia cardiaca de fracción preservada sintomática (clase 1). <strong>Finerenona</strong>: enfermedad renal con diabetes, cociente de 30 o más, filtrado de 25 o más e insuficiencia cardiaca con fracción mayor de 40% (2a). <strong>ARNI</strong> (o IECA o ARA II) en la fracción reducida con filtrado de 30 o más. Naltrexona/bupropión y los fármacos con fentermina son potencialmente dañinos con enfermedad ateroesclerótica, porque suben la presión y la frecuencia.',
      tx_intervencionista: 'Revascularización coronaria, carotídea o de miembros inferiores, dispositivos y ablación según la indicación de cada enfermedad; tratamiento renal sustitutivo y valoración de trasplante en el estadio 4b.',
      criterios_uci: 'Los del evento agudo: síndrome coronario, insuficiencia cardiaca descompensada, ictus, isquemia crítica o complicaciones de la enfermedad renal avanzada.',
      criterios_tips: 'La polifarmacia y la carga de tratamiento son un problema real en este estadio: conviene revisar de forma periódica que cada fármaco sigue aportando y desprescribir lo que no.',
      seguimiento_hospitalario: 'Aprovechar cada ingreso para optimizar la terapia dirigida por guías antes del alta, comprobar que están los fármacos con beneficio cardiorrenal, y dejar el plan y las citas por escrito.',
      seguimiento_ambulatorio: 'Seguimiento estrecho y multidisciplinar, con especial atención a la transición tras el alta, que es el periodo de mayor riesgo de reingreso.',
      pronostico: 'El peor del continuo, sobre todo en el estadio 4b. Aun así, el tratamiento óptimo y sostenido mejora de forma significativa la supervivencia y la calidad de vida, y la regresión parcial de los ejes metabólico y renal sigue aportando beneficio.',
      algoritmo: ['Confirmar la enfermedad cardiovascular clínica y determinar si hay fallo renal (4a frente a 4b)', 'Aplicar la terapia dirigida por guías de cada enfermedad, sin descuidar los ejes metabólico y renal', 'Asegurar los fármacos con beneficio cardiorrenal: iSGLT2 en insuficiencia cardiaca y enfermedad renal; GLP-1 con obesidad y enfermedad ateroesclerótica o fracción preservada; finerenona según el perfil', 'Coordinar de forma explícita con cardiología y nefrología y revisar la polifarmacia y la carga de tratamiento', 'Optimizar antes del alta y vigilar la transición, que es el periodo de mayor riesgo de reingreso']
    },
    {
      nombre: 'Fármacos que actúan en los tres ejes',
      color: '#3d6b8a',
      modalLabels: LABELS_ESTANDAR,
      definicion: 'Grupo de fármacos que, a diferencia de los tratamientos clásicos dirigidos a un solo factor, reducen eventos en más de un eje del continuo CKM a la vez: inhibidores de SGLT2, agonistas del receptor de GLP-1 y antagonistas no esteroideos del receptor mineralocorticoide (finerenona). Son la razón práctica por la que el marco CKM cambia decisiones y no solo vocabulario.',
      fisiopatologia: 'Actúan sobre mecanismos compartidos y no solo sobre el parámetro que miden. Los inhibidores de SGLT2 reducen la reabsorción tubular de sodio y glucosa, restauran la retroalimentación tubuloglomerular (baja la hiperfiltración), producen natriuresis y descongestión, y mejoran el metabolismo energético miocárdico. Los agonistas de GLP-1 reducen el peso y la inflamación vascular y mejoran la función endotelial. La finerenona bloquea la sobreactivación del receptor mineralocorticoide, que media inflamación y fibrosis en riñón y corazón, con menos efecto sobre el potasio y el eje hormonal que los esteroideos.',
      epidemiologia: 'La evidencia es amplia y consistente: EMPA-REG, CREDENCE, DAPA-CKD y EMPA-KIDNEY para los inhibidores de SGLT2; LEADER, SELECT y FLOW para los agonistas de GLP-1; FIDELIO, FIGARO y FINEARTS-HF para la finerenona. En conjunto cubren los tres ejes con y sin diabetes.',
      factores_riesgo: ['Inhibidores de SGLT2: cetoacidosis euglucémica (suspender 3 a 4 días antes de cirugía mayor o ayuno), infecciones genitales micóticas, depleción de volumen', 'Agonistas de GLP-1: efectos digestivos, contraindicados con antecedente personal o familiar de carcinoma medular de tiroides o MEN2', 'Finerenona: hiperpotasemia, por lo que no se inicia con potasio de más de 5 mmol/L ni con filtrado menor de 25, y se controla a las 2 a 4 semanas', 'Combinación con IECA o ARA: vigilar potasio y función renal', 'Descenso inicial del filtrado glomerular con los inhibidores de SGLT2, que es esperable y no obliga a suspender', 'Enfermedad renal avanzada, que limita la dosis o el uso de varios de ellos'],
      clinica: 'Inhibidor de SGLT2: enfermedad renal crónica, insuficiencia cardiaca con cualquier fracción de eyección, y diabetes tipo 2 con riesgo cardiorrenal. Agonista de GLP-1: obesidad, diabetes tipo 2 con enfermedad cardiovascular o riesgo alto, y enfermedad renal diabética con albuminuria. Finerenona: enfermedad renal crónica con albuminuria en diabetes tipo 2, e insuficiencia cardiaca con fracción de eyección levemente reducida o preservada.',
      criterios_dx: 'La elección se guía por el eje dominante y no por la HbA1c: si domina la insuficiencia cardiaca o la enfermedad renal, iSGLT2; si domina la obesidad o el riesgo ateroesclerótico, fármaco basado en GLP-1; si con IECA o ARA II e iSGLT2 persiste en la diabetes un cociente albúmina/creatinina de 30 o más (filtrado de 25 o más), finerenona, y si persiste uno de 100 o más, GLP-1 con beneficio renal. Con frecuencia se combinan.',
      laboratorio: 'Función renal y potasio antes de iniciar y a las 2 a 4 semanas de iniciar un IECA, un ARA II o la finerenona; albuminuria a los 3 a 6 meses de un tratamiento protector renal. HbA1c y peso para valorar la respuesta metabólica, sin olvidar que el beneficio cardiorrenal es independiente de ella.',
      imagen: 'No requerida para su indicación.',
      complementarios: 'Educación sobre las reglas de los días de enfermedad con inhibidores de SGLT2 (suspender ante enfermedad aguda con ayuno) y sobre el escalado lento de los agonistas de GLP-1 para limitar los efectos digestivos.',
      dx_diferencial: 'No sustituyen al tratamiento clásico: la estatina, el IECA o ARA y el control de la presión arterial siguen siendo la base. Son un añadido con beneficio propio, no un reemplazo.',
      tx_medico: 'Estilo de vida y control de los factores clásicos como base, siempre.',
      tx_farmacologico: 'Inhibidores de SGLT2 (empagliflozina, dapagliflozina, canagliflozina): se inician con filtrado glomerular de 20 o más y se mantienen aunque descienda después. Agonistas del receptor de GLP-1 (semaglutida, liraglutida, dulaglutida) y tirzepatida: escalado lento. Finerenona: iniciar con filtrado de 25 o más y potasio de 5 mmol/L o menos, y titular según el filtrado y el potasio. Si el filtrado cae después por debajo del umbral de inicio, es razonable seguir con los fármacos protectores mientras se toleren (2a). En muchos pacientes de estadio 2 o 3 se acaban combinando dos o los tres, junto con IECA o ARA II y estatina.',
      tx_intervencionista: 'No aplica.',
      criterios_uci: 'Suspender de forma transitoria el inhibidor de SGLT2 ante enfermedad aguda con ayuno, cirugía mayor o riesgo de depleción de volumen; suspender la finerenona si el potasio supera 5.5 mmol/L y reevaluar.',
      criterios_tips: 'El descenso inicial del filtrado glomerular al iniciar un inhibidor de SGLT2 o un IECA es hemodinámico y esperable: no es toxicidad y no justifica suspenderlos si es menor del 30% y se estabiliza.',
      seguimiento_hospitalario: 'Revisar en cada ingreso que el paciente con enfermedad renal o insuficiencia cardiaca tiene indicado un inhibidor de SGLT2, y reintroducir los fármacos suspendidos por el proceso agudo antes del alta.',
      seguimiento_ambulatorio: 'Control de potasio y función renal tras cada cambio, revisión de la tolerancia y del acceso real al fármaco, y no retirar por un descenso esperable del filtrado.',
      pronostico: 'Aportan reducciones consistentes de eventos renales y cardiovasculares que se suman a las del tratamiento clásico, y en varios ensayos también de mortalidad.',
      algoritmo: ['Elegir por el eje dominante, no por la HbA1c', 'Insuficiencia cardiaca o enfermedad renal crónica: inhibidor de SGLT2, con filtrado de 20 o más y manteniéndolo aunque baje después', 'Obesidad o riesgo ateroesclerótico alto: agonista del receptor de GLP-1 con beneficio probado', 'Albuminuria de 30 o más pese a IECA o ARA II e iSGLT2 en la diabetes, con filtrado de 25 o más y potasio de 5 o menos: añadir finerenona', 'Controlar potasio y función renal a las 2 a 4 semanas; no suspender por el descenso inicial esperable del filtrado']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El marco CKM no se aplica solo en la consulta. El ingreso hospitalario es donde con más frecuencia se descubre que un paciente llevaba años en estadio 2 o 3 sin que nadie lo hubiera nombrado, y es una oportunidad de reclasificar, iniciar los fármacos con beneficio cardiorrenal y dejar un plan que atraviese las tres especialidades.',
    parametros: ['Estadificar al ingreso: peso, talla, cintura, presión arterial, HbA1c, perfil lipídico, filtrado glomerular y cociente albúmina/creatinina', 'Pedir el cociente albúmina/creatinina si no hay uno reciente: es la prueba que más cambia el estadio y la que más se olvida', 'Comprobar que el paciente con insuficiencia cardiaca o enfermedad renal crónica tiene indicado un inhibidor de SGLT2, y prescribirlo antes del alta si no hay contraindicación', 'Suspender de forma transitoria el inhibidor de SGLT2 ante ayuno, cirugía mayor o enfermedad aguda con riesgo de cetoacidosis euglucémica, y reintroducirlo antes del alta', 'Vigilar potasio y función renal con cada cambio de IECA, ARA, inhibidor de SGLT2 o finerenona', 'No retirar fármacos con beneficio cardiorrenal por un descenso hemodinámico y esperable del filtrado glomerular', 'Revisar la polifarmacia y desprescribir lo que ya no aporta, sobre todo en el estadio 4 y en el paciente frágil', 'Registrar en el informe de alta el estadio CKM y un plan explícito por ejes, con las citas correspondientes', 'Buscar los determinantes sociales con una herramienta validada (clase 1): acceso a los fármacos, a la consulta y a una alimentación adecuada, sin lo cual el plan no se cumplirá'],
    criterios_uci_general: 'No los determina el marco CKM sino el evento agudo: síndrome coronario, insuficiencia cardiaca descompensada, ictus, isquemia crítica, o complicaciones de la enfermedad renal avanzada.',
    criterios_tips_general: 'No aplica a este tema.',
    criterios_trasplante_general: 'En el estadio 4b, valoración de tratamiento renal sustitutivo y de trasplante renal, o de trasplante cardiaco según el eje dominante. La obesidad grave puede ser una barrera para el trasplante y en esos casos la cirugía metabólica se usa como puente.',
    prevencion: 'El marco CKM es, en esencia, una estrategia de prevención escalonada. <strong>Primordial</strong> en el estadio 0: mantener el estado con alimentación, actividad física, sueño y no fumar, apoyado en políticas de salud pública. <strong>Primaria</strong> en los estadios 1 a 3: actuar sobre la adiposidad antes de que aparezcan los factores metabólicos, tratar cada factor cuando aparece, y buscar de forma activa la enfermedad subclínica para intensificar antes del primer evento. <strong>Secundaria</strong> en el estadio 4: terapia dirigida por guías sin abandonar los ejes metabólico y renal. En todos los estadios, atender los determinantes sociales de la salud, que el marco reconoce como parte del problema y no como contexto.'
  }
};

// Las citas de cada ficha estaban en forma PLANA (un array por ficha). El motor normaliza esa
// forma anclandola SOLO al campo `definicion` (ver openModal en engine/study-view.js), de modo
// que criterios_dx, laboratorio y tx_farmacologico no pintaban ninguna cita aunque las fuentes
// de la ficha si estuvieran declaradas. Convertido a la forma por campo el 2/11/2026: se reparten
// a esos tres campos las fuentes que la ficha ya declaraba, y `definicion` queda igual para que
// lo que ya se veía no cambie. La precisión es de FICHA, no de campo: afinar cual de las fuentes
// sostiene cada campo es una pasada posterior (ver .claude/atribución-citas.md).
// 6/12/2026: los campos reescritos con la guia de 2026 citan [20] y, donde el aviso de 2023 dice
// otra cosa (trigliceridos de 135, ERC "de cualquier grado"), dejan de citar [1]. Paginas de [20]:
//   tabla 4 (p. 12): "Stage 2 ... hypertriglyceridemia (>=150 mg/dL) ... and/or moderate-to-high
//     risk CKD per the KDIGO risk categorization"; "Stage 3 ... CAC with Agatston score >=100 ...
//     Pre-HF diagnosed by elevated cardiac biomarkers (NT-proBNP >=125 pg/mL, hs-cTnT >=14 ng/L for
//     women and >=22 ng/L for men, hs-cTnI >=10 ng/L for women, and >=12 ng/L for men) ... Very
//     high-risk CKD ... Predicted 10-y CVD risk >=20% using PREVENT-CVD"; "Stage 4b: kidney failure
//     present (eGFR <15 mL/min/1.73m2 or need for chronic kidney replacement therapy)". Ojo: la nota
//     de la misma tabla dice "CAC >100" y la recomendacion de la p. 44 tambien ">100"; la tabla dice
//     ">=100". Se escribe "100 o mas" en los criterios y "mas de 100" en el tratamiento, tal cual.
//   p. 14: "at least every 5 y" (estadio 0), "at least every 2 to 3 y" (estadio 1), "assessments
//     of both eGFR and UACR are recommended at least annually" (estadio 2 o mas).
//   p. 30: "In adults with CKM stage 1 (ie, overweight/obesity [BMI >=27 kg/m2] ...) the addition
//     of GLP-1-based therapy ... can be beneficial" (2a), "not cost effective at 2025 US prices";
//     metformina posparto tras DMG con prediabetes (p. 33).
//   p. 34: "stage 2 to 3 with T2D and increased risk for CVD (10-y PREVENT-CVD >=7.5%), the
//     treatment plan should include an SGLT2i or a GLP-1-based therapy".
//   p. 39: RASi con eGFR >=30; SGLT2i con T2D o "UACR >=200 mg/g, and with eGFR >=20"; nsMRA con
//     "UACR >=30 mg/g despite ACEi/ARB and SGLT2i ... eGFR >=25"; GLP-1 con "UACR >=100 mg/g".
//   p. 44: "CAC score >100 ... initiation or intensification of preventive therapies ... can be
//     beneficial"; "pre-HF with T2D or CKD, the use of SGLT2i is recommended as first-line therapy".
//   p. 47, 51, 55-57, 59: estadio 4 (GLP-1 con IMC >=27 y ASCVD; SGLT2i o GLP-1 con T2D y ASCVD;
//     GLP-1 con obesidad y HFpEF sintomatica; SGLT2i con eGFR >=20; nsMRA con FEVI >40%;
//     naltrexona/bupropion y fentermina "potentially harmful").
//   p. 62: finerenona no se inicia "with eGFR <25 mL/min/1.73 m2 or potassium >5 mmol/L".
//   p. 63: "it is reasonable to continue those treatments as safely tolerated".
//   p. 69-70: HbA1c "every 3 to 6 mo"; "remeasure albuminuria after 3 to 6 mo"; "recalculate eGFR
//     and measure potassium after 2 to 4 wk".
export const compCites = {
  'Estadio 0: sin factores de riesgo': { definicion: [1, 20], criterios_dx: [20], laboratorio: [20], tx_farmacologico: [1] },
  'Estadio 1: exceso o disfunción de la adiposidad': { definicion: [1, 2], criterios_dx: [20], laboratorio: [20], tx_farmacologico: [20] },
  'Estadio 2: factores metabólicos y enfermedad renal': { definicion: [20, 4], criterios_dx: [20, 4], laboratorio: [20], tx_farmacologico: [20, 4, 5] },
  'Estadio 3: enfermedad cardiovascular subclínica': { definicion: [20, 3], criterios_dx: [20], laboratorio: [20], tx_farmacologico: [20] },
  'Estadio 4: enfermedad cardiovascular clínica': { definicion: [20], criterios_dx: [20], laboratorio: [1, 14], tx_farmacologico: [20, 14] },
  'Fármacos que actúan en los tres ejes': { definicion: [6, 7, 8, 9, 10, 11, 12, 13], criterios_dx: [20, 8, 9, 10, 12, 13], laboratorio: [20], tx_farmacologico: [20, 6, 7, 8, 9, 10, 11, 12, 13] }
};
export const estigmas = [];
export const biopsia = null;
export const escalaRefs = {
  'Estadios CKM de la AHA (calculadora disponible)': [20],
  'Ecuaciones PREVENT (AHA 2024)': [3, 20],
  'Matriz de riesgo renal de KDIGO': [4, 20],
  'Criterios de síndrome metabólico': [20]
};
export const escalaCalc = {
  'Estadios CKM de la AHA (calculadora disponible)': 'estadio-ckm'
};
export const compGroups = [
  { name: 'Los cinco estadios', items: ['Estadio 0: sin factores de riesgo', 'Estadio 1: exceso o disfunción de la adiposidad', 'Estadio 2: factores metabólicos y enfermedad renal', 'Estadio 3: enfermedad cardiovascular subclínica', 'Estadio 4: enfermedad cardiovascular clínica'] },
  { name: 'Tratamiento transversal', items: ['Fármacos que actúan en los tres ejes'] }
];
export const complicacionesIntro = 'Las cinco primeras fichas son los estadios del continuo CKM, de 0 a 4, cada una con lo que la define, cómo se detecta y qué se hace en ella. La última es transversal: los fármacos que actúan sobre los tres ejes a la vez (inhibidores de SGLT2, agonistas del receptor de GLP-1 y finerenona), que son la razón práctica por la que este marco cambia decisiones. El detalle de cada enfermedad vive en su tema: Obesidad, Diabetes Mellitus, Hipertensión Arterial y Dislipidemias.';
export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Evaluación' },
  { id: 'clasificacion', label: 'Estadificación' },
  { id: 'complicaciones', label: 'Estadios y tratamiento' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];
export const arbol = {
  root: { title: 'SÍNDROME CARDIOVASCULAR-RENAL-METABÓLICO', color: '#3d6b8a', target: 'definicion' },
  branches: [
    { title: 'Los cinco estadios', sub: 'Un continuo, no cuatro enfermedades', color: '#3d6b8a', target: 'complicaciones', leaves: [
      { title: 'Estadio 0', sub: 'Sin factores; prevención primordial', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Estadio 1', sub: 'Adiposidad excesiva o disfuncional', color: '#5f7a4a', target: 'complicaciones' },
      { title: 'Estadio 2', sub: 'Factores metabólicos o enfermedad renal', color: '#8a6a1f', target: 'complicaciones' },
      { title: 'Estadio 3', sub: 'Enfermedad cardiovascular subclínica', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Estadio 4', sub: 'Enfermedad clínica; 4a y 4b', color: '#7a1f3d', target: 'complicaciones' }
    ] },
    { title: 'Lo que lo hace útil', sub: 'Por qué no es solo vocabulario', color: '#6b3a5a', target: 'complicaciones', leaves: [
      { title: 'Fármacos de los tres ejes', sub: 'iSGLT2, arGLP1 y finerenona', color: '#3d6b8a', target: 'complicaciones' },
      { title: 'Los estadios retroceden', sub: 'Perder peso o revertir albuminuria', color: '#3f6b52', target: 'definicion' },
      { title: 'Ecuaciones PREVENT', sub: 'Riesgo a 10 y a 30 años', color: '#8a6a1f', target: 'clasificacion' },
      { title: 'Determinantes sociales', sub: 'Parte del marco, no contexto', color: '#6b4a2e', target: 'seguimiento' }
    ] }
  ]
};
// [20]: tabla 4 (p. 12) para los cortes de laboratorio y de estadio; p. 19 (tabla 8) para los
// umbrales de PREVENT; p. 44 para el calcio coronario ("its utility may be limited in CKM syndrome
// patients"); p. 16 para la busqueda de determinantes sociales con herramienta validada.
export const diagCites = { laboratorio: [20, 4], no_invasivos: [20, 3], imagen: [2, 20] };
export const clasificacionCite = [20, 3, 4];
export const seguimientoCite = [1, 19, 20];
