// topics/enfermedades-transmitidas-vectores/content.js - Enfermedades transmitidas por vectores (módulo 130,
// Infectología, "Infecciones tropicales, zoonosis y parasitosis"); cubre el ítem del temario "Enfermedades
// transmitidas por vectores (dengue, paludismo, leishmaniasis)". El chikungunya, el zika y la fiebre amarilla
// entran porque la guía del dengue los trata juntos y al principio no se distinguen del dengue.
//
// Fuentes, leídas antes de escribir:
//   [1] OMS 2025, guía de manejo clínico de las arbovirosis (dengue, chikungunya, zika y fiebre amarilla), en el
//       repo, 125 págs., texto extraído entero. Leídos el resumen, la introducción (2.1 a 2.9) y las 16
//       recomendaciones con su justificación e información práctica. Pasajes literales que sostienen lo que más pesa:
//         - "WHO recommends against the use of non-steroidal anti-inflammatory medications (NSAIDs) in patients with
//           acute suspected or confirmed arboviral disease, irrespective of severity. [Strong recommendation, low
//           certainty evidence]" (4.2.3); con la salvedad "The recommendation does not apply in confirmed
//           chikungunya and confirmed Zika where NSAID treatment may be considered for arthralgia and inflammation."
//         - "WHO recommends the use of capillary refill time to guide intravenous fluid management ... [Strong
//           recommendation, low certainty evidence]" (5.2.2) y "A CRT longer than 3 seconds should be considered
//           abnormal."
//         - "WHO suggests against the use of prophylactic platelet transfusion in patients with suspected or
//           confirmed severe arboviral disease and platelet count of <50,000 platelets/microlitre who have no
//           active bleeding." (5.5)
//         - Los signos de alarma, copiados de la revisión de la OPS de 2022, en 2.7.
//   [2] OMS, guías de paludismo, versión del 30/11/2024, en el repo, 462 págs. Leídos el diagnóstico (5.1), el
//       tratamiento del no complicado (5.2.1 entero, con embarazo, VIH, viajeros, P. vivax, G6PD y cura radical), el
//       grave (5.2.2 con su tabla de complicaciones) y el TPIe (4.2.1). Pasajes literales:
//         - "Adults and children with severe malaria (including infants, pregnant women in all trimesters and
//           lactating women) should be treated with intravenous or intramuscular artesunate for at least 24 h and
//           until they can tolerate oral medication." (2015, fuerte, alta)
//         - "Pregnant women with uncomplicated P. falciparum malaria should be treated with artemether-lumefantrine
//           during the first trimester." (2022, fuerte, baja)
//         - "The primaquine high dose (7 mg/kg) should be provided at 1 mg/kg/day for 7 days only to patients with
//           ≥70% G6PD activity." (2024)
//   [3] OPS 2022, guía de tratamiento de la leishmaniasis en las Américas, segunda edición, en el repo, 160 págs.
//       Leídos el resumen de recomendaciones, la introducción y las tablas 2, 3, 6, 9, 10 y 11 de esquemas. La guía
//       advierte: "This guideline does not address diagnosis or follow-up of the patients."
//   [4] NIH/CDC/HIVMA-IDSA, guía de infecciones oportunistas en el VIH, capítulo "Leishmaniasis", actualizado el
//       29/07/2024, en el repo (págs. R-1 a R-7 del PDF de 742 págs.). Se usa para lo que [3] no trata: la clínica,
//       el diagnóstico ("Demonstration of Leishmania parasites by histopathology, cultures, smears, and molecular
//       methods in tissue specimens ... is the standard for diagnosing cutaneous leishmaniasis in people with HIV";
//       "bone marrow (preferred)") y la persona con VIH. Como la frase del diagnóstico cutáneo está escrita para la
//       persona con VIH, el texto de la ficha lo dice.
//
// Límites que se declaran:
//   - [1] no da volúmenes ni ritmos de líquidos para el dengue: "Clinicians are encouraged to use appropriate
//     guidelines based on Regional and national experience", y nombra los algoritmos de la OPS, que no están en el
//     repo. El tema no escribe esos volúmenes; las fichas lo dicen.
//   - [1] remite a la definición de dengue grave de la OMS de 2009 sin reproducirla. La ficha usa la definición
//     operativa de la guía (necesita hospitalización) y su lista de criterios, no los criterios de 2009.
//   - [2] da la dosis de artesunato por toma (2,4 mg/kg; 3 mg/kg con menos de 20 kg), pero el texto leído no da el
//     intervalo entre tomas. No se escribe un horario.
//   - [2] no da la dosis de la tafenoquina en el texto de la recomendación. No se escribe.
//   - No se escriben las dosis pediátricas (salvo la del artesunato con menos de 20 kg, que es la misma regla), la
//     leishmaniasis cutánea pediátrica, la quimioprofilaxis del viajero (que [2] no trata) ni el paludismo en la
//     transmisión estacional del niño (quimioprevención estacional y perenne).
//
// Una discrepancia entre fuentes y cómo se resolvió:
//   - Profilaxis secundaria de la leishmaniasis visceral en el VIH: [3] la indica con CD4 menor de 350/mm3; [4], con
//     CD4 menor de 200/mm3. Como el tema es de las Américas, se escribe el umbral de [3] y se cita [4] solo para
//     cuándo suspenderla (CD4 mayor de 350, carga viral indetectable 6 meses y sin síntomas), que [3] no da.

export const meta = {
  id: 'enfermedades-transmitidas-vectores',
  titulo: 'Enfermedades transmitidas por vectores',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#2e5e6b'
};

export const definicionText = `<p style="margin:0 0 14px;">Tres grupos de enfermedades que transmite la picadura de un insecto. El <strong>dengue</strong>, el chikungunya y el zika los transmiten los mosquitos Aedes, que también pueden llevar la fiebre amarilla en las ciudades; comparten rasgos y al principio casi no se distinguen. El <strong>paludismo</strong> lo transmiten los mosquitos Anopheles y lo causan especies de Plasmodium: P. falciparum puede llegar a grave en horas, y P. vivax y P. ovale dejan formas latentes en el hígado que provocan recaídas. La <strong>leishmaniasis</strong> la transmiten los flebótomos (Lutzomyia en las Américas) y va de la lesión cutánea a la forma visceral, que sin tratamiento mata hasta 90%.</p>
<p style="margin:0 0 14px;">En el dengue, lo que salva vidas es reconocer los signos de alarma y la fase crítica, cuando cede la fiebre, y manejar los líquidos sin AINE. En el paludismo, confirmar con gota gruesa o prueba rápida, tratar con una combinación con artemisinina y no retrasar el artesunato parenteral en el grave. En la leishmaniasis, elegir el fármaco por la forma clínica, la especie y el paciente. Las fuentes son la guía de arbovirosis de la OMS de 2025, las guías de paludismo de la OMS de 2024 y la guía de la OPS de 2022 para la leishmaniasis en las Américas; la clínica y el diagnóstico de la leishmaniasis vienen de la guía de oportunistas en el VIH de 2024. Los volúmenes de líquidos del dengue, que la OMS deja a las guías regionales, no se escriben aquí.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1, p. 17 (Aedes y fiebre amarilla urbana); 2, p. 31 (Anopheles y especies); 3, p. 12 (forma visceral, hasta 90% de muerte).
export const definicionCite = [1, 2, 3];
export const bibliografia = [
  'World Health Organization. WHO guidelines for clinical management of arboviral diseases: dengue, chikungunya, Zika and yellow fever. Geneva: World Health Organization; 2025. Licence: CC BY-NC-SA 3.0 IGO.',
  'World Health Organization. WHO guidelines for malaria, 30 November 2024. Geneva: World Health Organization; 2024. doi:10.2471/B09146',
  'Pan American Health Organization. Guideline for the treatment of leishmaniasis in the Americas. Second edition. Washington, DC: PAHO; 2022. doi:10.37774/9789275125038',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Leishmaniasis. NIH, CDC, HIVMA/IDSA. Updated July 29, 2024. https://clinicalinfo.hiv.gov/'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en dengue u otra arbovirosis',
      tituloB: 'Lo que hace pensar en paludismo o leishmaniasis',
      compensada: 'Fiebre alta de inicio brusco con dolor corporal, artralgias, cefalea retroorbitaria, exantema y náuseas, 4 a 10 días después de la picadura, en alguien que vive en una zona de transmisión o viene de ella. Frente a otras fiebres orientan a una arbovirosis el exantema, la conjuntivitis, las artralgias y la mialgia, y en el dengue la cefalea, la leucopenia, la trombocitopenia y el hematocrito que sube; la tos y la rinitis hablan en contra del dengue. Las artralgias intensas y la artritis orientan al chikungunya; el prurito, al zika. Hacia el 4.º a 6.º día, cuando cede la fiebre, aparecen los signos de alarma.',
      descompensada: 'Paludismo: fiebre o antecedente de fiebre sin otra causa evidente en alguien de una zona endémica o que viajó a ella sin protección; ningún conjunto de signos lo separa de otras fiebres, así que se confirma siempre con gota gruesa o prueba rápida. Leishmaniasis: lesiones cutáneas únicas o múltiples en alguien expuesto a los flebótomos; destrucción del tabique nasal, masas nasales o lesiones del paladar meses o años después de una lesión cutánea; o fiebre con esplenomegalia, hepatomegalia y pancitopenia en la forma visceral.'
    },
    laboratorio: [
      { prueba: 'Detección directa de arbovirus', utilidad: 'ARN viral o antígeno, incluidas pruebas rápidas, en la primera semana desde el inicio. Confirma el diagnóstico y separa el dengue del chikungunya y el zika, que por la clínica no se distinguen al principio. Donde no hay pruebas, el manejo se guía por el síndrome y la epidemiología.' },
      { prueba: 'Anticuerpos IgM e IgG contra arbovirus', utilidad: 'Desde el final de la primera semana. Hay reactividad cruzada entre flavivirus, sobre todo entre zika y dengue, y entre alfavirus como el chikungunya y el Mayaro.' },
      { prueba: 'Hemograma y hematocrito seriado', utilidad: 'En el dengue, leucopenia y trombocitopenia (frecuente entre el 3.º y el 8.º día) y un hematocrito que sube en dos mediciones seguidas, que es signo de alarma. El hematocrito depende mucho de los líquidos que se den.' },
      { prueba: 'Gota gruesa y frotis', utilidad: 'Referencia del paludismo: en casi todo paludismo con síntomas un microscopista competente ve los parásitos. Da la especie y la parasitemia. Si es negativa con un cuadro grave compatible, repetir cada 6 a 12 horas o hacer una prueba rápida.' },
      { prueba: 'Prueba rápida de antígeno de Plasmodium', utilidad: 'Si no hay microscopía de calidad a mano. Las que detectan PfHRP2 sirven tras un tratamiento incompleto, cuando el frotis puede salir negativo. Son poco sensibles para P. malariae, P. ovale y P. knowlesi. La PCR no tiene papel en el manejo clínico.' },
      { prueba: 'Actividad de la G6PD', utilidad: 'Antes de la primaquina o la tafenoquina para evitar recaídas de P. vivax y P. ovale. Menos de 30% de la actividad normal es deficiencia. La prueba cualitativa no detecta a la mujer con actividad intermedia (30% a 70%), que sale normal.' },
      { prueba: 'Demostración de Leishmania en tejido', utilidad: 'Frotis, histopatología, cultivo o PCR de un raspado, aspirado o biopsia de la lesión. En la forma visceral, del aspirado de médula ósea (preferido) o de bazo (con riesgo del procedimiento). El cultivo y la PCR requieren laboratorio de referencia.' },
      { prueba: 'Serología de Leishmania', utilidad: 'Sensible en la leishmaniasis visceral del inmunocompetente, y solo con un cuadro compatible y una exposición sugestiva. En la persona con VIH es menos sensible: buscar el parásito.' }
    ],
    no_invasivos: [
      { metodo: 'Llenado capilar estandarizado', interpretacion: 'Sala templada, mano a la altura del corazón, presión firme 10 segundos en la cara ventral de la falange distal del índice y cronómetro hasta que vuelve el color. Guía los líquidos intravenosos en la arbovirosis grave.', cutoff: 'Más de 3 segundos es anormal' },
      { metodo: 'Registro de la ingesta de líquidos y de la diuresis en casa', interpretacion: 'En el dengue sin signos de alarma: un vaso de medida, anotar cada toma y sumar al final del día; revisar el registro a diario.', cutoff: 'Orinar al menos 4 a 6 veces al día' },
      { metodo: 'Elevación pasiva de las piernas', interpretacion: 'En el choque, cuando no está claro si hace falta más líquido. Mide si el gasto cardiaco sube al pasar 150 a 300 mL de sangre de las piernas a la circulación central; la presión arterial es un indicador menos fiable.', cutoff: 'Medir el gasto entre 30 y 90 segundos después' }
    ],
    imagen: [
      { modalidad: 'Ecografía o ecocardiografía', hallazgos: 'Permite medir el gasto cardiaco durante la elevación pasiva de las piernas en el choque por arbovirus.' },
      { modalidad: 'Radiografía de tórax', hallazgos: 'Confirma el edema pulmonar del paludismo grave, uno de sus criterios, y el de la sobrecarga de líquidos.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Dengue: la guía de la OMS de 2025 llama grave al paciente que necesita hospitalización y no grave al que se maneja en casa; la clasificación de 2009 distingue el dengue no grave, con o sin signos de alarma, y el dengue grave. Paludismo: no complicado es el que tiene síntomas y una prueba parasitológica positiva sin ningún criterio de gravedad; basta uno de esos criterios para tratarlo como grave. Leishmaniasis: cutánea (localizada en cerca de 90%, diseminada o difusa), mucosa y visceral, y el tratamiento cambia con la forma, la especie y la inmunodepresión.',
    escalas: [
      { nombre: 'Dengue: signos de alarma y criterios de hospitalización (calculadora disponible)', componentes: 'Signos de alarma: dolor abdominal progresivo o intenso al final de la fiebre; somnolencia, irritabilidad o letargo; sangrado de mucosas; hepatomegalia de más de 2 cm de inicio brusco; vómitos persistentes (3 o más en una hora o 4 en seis horas); hematocrito que sube en dos mediciones seguidas. Otros criterios: intolerancia oral, dificultad respiratoria, presión de pulso estrecha, hipotensión, insuficiencia renal aguda, llenado capilar prolongado, embarazo y coagulopatía.', formula: 'Cualquiera de ellos hace pensar en hospitalizar. Sin ninguno: manejo en casa con líquidos orales registrados y paracetamol.', interpretacion: 'Algunos servicios hospitalizan además a los extremos de edad y a quien tiene enfermedades de base de alto riesgo. No todos los que llegan a dengue grave tienen antes signos de alarma.' },
      { nombre: 'Paludismo: gravedad y tratamiento inicial (calculadora disponible)', componentes: 'Especie; peso; criterios de paludismo grave; tolerancia de la vía oral; embarazo y trimestre; intensidad de la transmisión; sensibilidad a cloroquina en la zona.', formula: 'Grave o sin vía oral: artesunato intravenoso o intramuscular 2,4 mg/kg por dosis (3 mg/kg con menos de 20 kg), al menos 24 horas y hasta que tolere la vía oral, y luego 3 días de una combinación con artemisinina. No complicado por P. falciparum: una combinación con artemisinina 3 días, como artemeter-lumefantrina 80 + 480 mg dos veces al día con 35 kg o más.', interpretacion: 'Especie desconocida: como P. falciparum. En la zona de baja transmisión, primaquina 0,25 mg/kg en dosis única con la combinación, salvo en el embarazo. P. vivax: combinación con artemisinina o cloroquina, y después la cura radical.' },
      { nombre: 'Cura radical de P. vivax y P. ovale según la G6PD (calculadora disponible)', componentes: 'Actividad de la G6PD (70% o más, 30% a 70%, menos de 30%, sin prueba); peso; embarazo y lactancia de un niño de menos de 1 mes; fármaco de la fase sanguínea; región.', formula: 'Primaquina a dosis total alta (7 mg/kg): 0,5 mg/kg al día 14 días, o 1 mg/kg al día 7 días solo con 70% o más. Con deficiencia: 0,75 mg/kg una vez a la semana 8 semanas con vigilancia de hemólisis.', interpretacion: 'Embarazo y lactancia de un niño de menos de 1 mes: cloroquina semanal hasta terminar el parto y la lactancia, y luego primaquina según la G6PD. Tafenoquina en dosis única solo en Sudamérica, con 70% o más de actividad medida y con cloroquina, no con una combinación con artemisinina.' },
      { nombre: 'Leishmaniasis: elección del tratamiento (calculadora disponible)', componentes: 'Forma clínica; especie; número, tamaño y sitio de las lesiones; inmunodepresión; embarazo y lactancia; ECG alterado; enfermedad renal, hepática o cardiaca; edad mayor de 50 años; fracaso previo; peso.', formula: 'Cutánea localizada que cumple los criterios: tratamiento local (antimonial intralesional, termoterapia o paromomicina según la especie). Si no: miltefosina 2,5 mg/kg al día (máximo 150 mg) 28 días, pentamidina o antimonial 20 mg Sb/kg al día 20 días. Mucosa: antimonial 20 mg Sb/kg al día 30 días con o sin pentoxifilina. Visceral: anfotericina B liposomal 3 mg/kg al día 7 días hasta 20 mg/kg.', interpretacion: 'Embarazo, VIH, ECG alterado, edad mayor de 50 años o enfermedad renal, hepática o cardiaca empujan a la anfotericina B liposomal o al tratamiento local y alejan del antimonial sistémico. Nunca miltefosina en la visceral.' },
      { nombre: 'Dengue, chikungunya y zika: qué los separa', componentes: 'Hallazgos clínicos y de laboratorio con su certeza para distinguir las tres.', formula: 'Separan con certeza alta: trombocitopenia, leucopenia y hematocrito que sube (dengue); artralgia (chikungunya); prurito (zika).', interpretacion: 'Con certeza moderada: anorexia o vómitos, dolor abdominal, escalofríos y sangrado (dengue); exantema, conjuntivitis, artritis y mialgia (chikungunya); exantema y conjuntivitis (zika). Al principio a menudo no se distinguen, y el dengue no descartado manda: sin AINE.' },
      { nombre: 'Criterios de paludismo grave', componentes: 'Con parasitemia asexual de P. falciparum y sin otra causa identificada, uno o más.', formula: 'Glasgow menor de 11; postración; más de 2 convulsiones en 24 horas; acidosis (déficit de base mayor de 8 mEq/L, bicarbonato menor de 15 mmol/L o lactato venoso de 5 mmol/L o más); glucosa menor de 40 mg/dL; hemoglobina menor de 7 g/dL o hematocrito menor de 20% en el adulto con más de 10 000 parásitos/µL; creatinina mayor de 3 mg/dL o urea mayor de 20 mmol/L; bilirrubina mayor de 3 mg/dL con más de 100 000 parásitos/µL; edema pulmonar; sangrado significativo; choque; parasitemia mayor de 10%.', interpretacion: 'P. vivax: los mismos criterios sin umbrales de densidad. P. knowlesi: hiperparasitemia con más de 100 000/µL, e ictericia con más de 20 000/µL. No preocuparse por la definición: si puede ser grave, artesunato parenteral sin demora.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Dengue sin signos de alarma',
      color: '#8a6a2e',
      definicion: 'Infección por uno de los cuatro serotipos del virus del dengue (Flaviviridae), transmitida por mosquitos Aedes aegypti y Aedes albopictus, sin signos de alarma ni otros criterios de hospitalización. La mayoría de las infecciones no da síntomas. La guía la llama enfermedad no grave: se maneja en casa.',
      fisiopatologia: 'Los síntomas empiezan 4 a 10 días después de la infección y duran 2 a 7, en una fase febril tras la que la mayoría se recupera. Otros, a menudo con aumento de la permeabilidad capilar, entran en la fase crítica hacia el 4.º o 5.º día, cuando cede la fiebre: es cuando aparecen los signos de alarma.',
      epidemiologia: 'Los casos notificados casi se duplican cada año desde 2021. En 2024 se notificaron a la OMS más de 14,2 millones, con más de 52 000 graves y más de 10 000 muertes. La mayoría viene de las Américas, donde circulan los cuatro serotipos y todos los países salvo Canadá han tenido transmisión autóctona.',
      factores_riesgo: [
        'Segunda infección por un serotipo distinto, meses o años después de la primera',
        'Enfermedades de base',
        'Embarazo',
        'Lactantes y niños pequeños',
        'Edad avanzada'
      ],
      clinica: 'Fiebre alta de inicio brusco, dolor corporal, artralgias, cefalea retroorbitaria, exantema y náuseas. Frente a otras fiebres orientan el exantema, la conjuntivitis, las artralgias, la mialgia o el dolor óseo, el sangrado de piel o mucosas y la cefalea. La tos y la rinitis hablan en contra del dengue.',
      criterios_dx: 'Sospecha clínica en alguien con fiebre que vive en una zona de transmisión o viene de ella, sin signos de alarma ni criterios de hospitalización. La confirmación es de laboratorio, porque el dengue, el chikungunya y el zika comparten rasgos inespecíficos: detección directa del virus (ARN o antígeno, incluidas pruebas rápidas) en la primera semana, y anticuerpos IgM e IgG desde el final de la primera semana. Donde no hay pruebas, el manejo se guía por el síndrome clínico y la epidemiología.',
      laboratorio: 'Hemograma: la leucopenia, la trombocitopenia y el hematocrito que sube son los datos que mejor separan el dengue. La trombocitopenia es frecuente entre el 3.º y el 8.º día. En la serología, la reactividad cruzada entre flavivirus confunde sobre todo el zika con el dengue.',
      dx_diferencial: 'Chikungunya (artralgia intensa, artritis) y zika (prurito, conjuntivitis), que al principio no se distinguen del dengue sin laboratorio, y otras causas de fiebre.',
      tx_medico: 'Hidratación oral protocolizada (condicional, baja): dar un vaso de medida, anotar cada toma, sumar al final del día y revisar el registro a diario. Tomas pequeñas y frecuentes si hay náuseas. El agua es la base; el suero oral repone los electrolitos, y si no hay, caldos, jugos sin azúcar, agua de coco o agua de cocer arroz. Evitar refrescos y bebidas con más de 5% de azúcar. Orinar al menos 4 a 6 veces al día indica que bebe lo suficiente.',
      tx_farmacologico: 'Paracetamol para el dolor y la fiebre (condicional, baja): en el adulto de más de 50 kg, 500 mg a 1 g cada 4 a 6 horas, máximo 4 g al día; con filtrado de 10 a 50 mL/min, 500 mg cada 6 horas, y con menos de 10, cada 8; con hepatopatía, no más de 2 g al día. Metamizol como alternativa donde está aprobado (condicional, baja): 500 a 1000 mg por dosis, máximo 4 g al día, avisando del riesgo de agranulocitosis. Nunca AINE (fuerte en contra, baja), por el riesgo de sangrado. Sin corticoides (condicional en contra, baja).',
      criterios_tips: 'Quien ya toma AINE, como la aspirina por cardiopatía isquémica, o corticoides: decidir caso a caso si los sigue. En la insuficiencia cardiaca y la enfermedad renal crónica el volumen de líquidos se ajusta, porque toleran peor la sobrecarga. En el embarazo, paracetamol a la menor dosis y el menor tiempo eficaces; y el embarazo está entre los criterios que hacen pensar en hospitalizar.',
      seguimiento_ambulatorio: 'Revisar a diario el registro de líquidos y la diuresis, sobre todo al ceder la fiebre, hacia el 4.º o 5.º día, que es cuando empieza la fase crítica. Volver de inmediato ante cualquier signo de alarma o si orina mucho menos.',
      pronostico: 'La mayoría se recupera tras la fase febril, en 1 a 2 semanas.',
      algoritmo: [
        'Descartar signos de alarma y criterios de hospitalización',
        'Líquidos orales con registro diario',
        'Paracetamol; nunca AINE',
        'Vigilar el día en que cede la fiebre',
        'Volver ante cualquier signo de alarma'
      ]
    },
    {
      nombre: 'Dengue con signos de alarma',
      color: '#a35a2a',
      definicion: 'Dengue con uno o más signos de alarma, que anuncian la fase crítica. En la clasificación de la OMS de 2009 sigue siendo dengue no grave, pero los signos de alarma están entre los criterios que la revisión de la OPS de 2022 identificó para hospitalizar.',
      fisiopatologia: 'Hacia el 4.º a 6.º día, a menudo cuando cede la fiebre, algunos pacientes tienen una fuga plasmática por aumento de la permeabilidad vascular: acumulan líquido fuera de los vasos y se quedan sin volumen dentro. Suele mejorar sola en 48 a 72 horas, y luego el líquido extravascular se reabsorbe.',
      clinica: 'Dolor abdominal que progresa hasta ser continuo o intenso, al final de la fiebre; irritabilidad, somnolencia o letargo; sangrado de encías, epistaxis, sangrado vaginal fuera de la menstruación o menstruación mayor de lo habitual, hematuria; hepatomegalia; vómitos persistentes.',
      criterios_dx: 'Uno o más signos de alarma: dolor abdominal progresivo hasta continuo o intenso al final de la etapa febril; alteración del sensorio (irritabilidad, somnolencia, letargo); sangrado de mucosas; hepatomegalia de más de 2 cm bajo el reborde costal y de inicio brusco; vómitos persistentes (3 o más en una hora o 4 en seis horas); hematocrito que sube en al menos dos mediciones seguidas. No todos los que llegan a dengue grave tienen antes signos de alarma.',
      laboratorio: 'Hematocrito seriado, que también refleja los líquidos que se dan, y plaquetas. Junto con la presión arterial (con la presión de pulso y la media), la frecuencia cardiaca, la diuresis y el estado mental, forma la monitorización de rutina del balance de líquidos.',
      tx_medico: 'Hospitalizar. Vigilar con frecuencia la presión arterial, la presión de pulso, la frecuencia cardiaca, la diuresis y el estado mental; la frecuencia respiratoria que sube o la saturación que baja avisan de edema pulmonar. Si tolera la vía oral, se prefiere a los líquidos intravenosos.',
      tx_farmacologico: 'Si necesita líquidos intravenosos, cristaloide mejor que coloide (condicional, baja): los coloides tuvieron más efectos adversos graves y ningún beneficio. Analgesia con paracetamol o metamizol, nunca AINE. Sin corticoides sistémicos (condicional en contra, muy baja) ni inmunoglobulinas (condicional en contra, muy baja).',
      criterios_tips: 'La guía de la OMS no fija volúmenes ni ritmos de cristaloide: remite a las guías regionales y nacionales, como los algoritmos de la OPS para el dengue, que no están en la bibliografía de este tema. El volumen se ajusta a la edad, el peso, la insuficiencia cardiaca o renal y el equilibrio ácido base.',
      pronostico: 'La fuga suele ceder en 48 a 72 horas, tras lo que el líquido extravascular se reabsorbe; la mayoría se recupera en 1 a 2 semanas. El dengue grave puede ser mortal.',
      algoritmo: [
        'Hospitalizar',
        'Hematocrito seriado, diuresis y presión de pulso',
        'Cristaloide si necesita líquidos intravenosos',
        'Sin AINE, corticoides ni inmunoglobulinas'
      ]
    },
    {
      nombre: 'Dengue grave: fuga plasmática, choque y sangrado',
      color: '#8c3a34',
      definicion: 'Para la guía de la OMS de 2025, grave es el dengue del paciente que, a juicio clínico, necesita hospitalización por signos de alarma o complicaciones. Incluye la fuga plasmática con choque, la disfunción de órganos y, a veces, el sangrado grave. La guía remite a los criterios de dengue grave de la OMS de 2009 sin reproducirlos.',
      fisiopatologia: 'La fuga plasmática de la fase crítica puede ser profunda y exigir volúmenes iniciales grandes, que luego hay que reducir para no acumular líquido intersticial. La trombocitopenia es multifactorial y rara vez causa por sí sola el sangrado. La miocarditis es rara en el dengue comparada con el choque.',
      clinica: 'Choque con presión de pulso estrecha, hipotensión y llenado capilar prolongado; dificultad respiratoria; insuficiencia renal aguda; coagulopatía y, a veces, sangrado grave; disfunción de órganos, incluida la insuficiencia hepática.',
      criterios_dx: 'Criterios que hacen pensar en hospitalizar, además de los signos de alarma: criterios de dengue grave de la OMS de 2009, intolerancia oral, dificultad respiratoria, presión de pulso estrecha, hipotensión arterial, insuficiencia renal aguda, llenado capilar prolongado, embarazo y coagulopatía. El llenado capilar medido con el método estandarizado es anormal si pasa de 3 segundos.',
      laboratorio: 'Lactato una vez empezada la reanimación, cada 2 a 4 horas, con metas como un descenso de al menos 10%; de preferencia capilar, porque las punciones arteriales sangran. No sirve con insuficiencia hepática. Hematocrito seriado. Si sangra: tiempo de protrombina, TTPa y fibrinógeno.',
      tx_medico: 'Guiar los líquidos intravenosos con el llenado capilar (fuerte, baja), que no fue inferior al lactato en mortalidad y es más accesible. Añadir el lactato al cuidado estándar (fuerte, moderada), no como vigilancia de rutina para todos. En el choque, si no está claro si dar más líquido, elevación pasiva de las piernas (condicional, baja) midiendo el gasto cardiaco en tiempo real: semisentado a 45°, gasto basal, tumbar y elevar las piernas a 45°, y medir de nuevo a los 30 a 90 segundos. Manejo lo menos invasivo posible.',
      tx_farmacologico: 'Cristaloide mejor que coloide (condicional, baja). Sin corticoides sistémicos (condicional en contra, muy baja) ni inmunoglobulinas (condicional en contra, muy baja). Sin transfusión profiláctica de plaquetas con menos de 50 000/µL si no hay sangrado activo (condicional en contra, baja): no mejora nada y añade riesgo de infección y de sobrecarga. Sí antes de una cirugía o un procedimiento invasivo y con anticoagulación previa. Nunca AINE.',
      criterios_uci: 'Frecuencia respiratoria que sube o saturación que baja: edema pulmonar por exceso de líquido. Sangrado activo: estudiar la coagulación (tiempo de protrombina, TTPa y fibrinógeno).',
      criterios_tips: 'Tras la reanimación inicial, reducir los líquidos: la fuga cede en 48 a 72 horas y luego se reabsorbe lo acumulado. Los volúmenes y ritmos no los fija la guía de la OMS: remite a las guías regionales, como los algoritmos de la OPS, que no están en la bibliografía de este tema. La elevación de piernas falla con hipovolemia grave o presión intraabdominal alta. Un umbral de 10 000 plaquetas/µL para transfundir se discutió a partir de recomendaciones anteriores.',
      pronostico: 'El dengue grave puede ser mortal y necesita atención hospitalaria con manejo cuidadoso de los líquidos. En 2024 se notificaron más de 52 000 casos graves y más de 10 000 muertes.',
      algoritmo: [
        'Cristaloide guiado por el llenado capilar',
        'Lactato cada 2 a 4 horas una vez iniciada la reanimación',
        'Elevación de piernas si hay duda de dar más líquido',
        'Reducir los líquidos al ceder la fuga',
        'Plaquetas solo si sangra o antes de un procedimiento'
      ]
    },
    {
      nombre: 'Chikungunya y zika',
      color: '#7a5a3d',
      definicion: 'Dos arbovirosis transmitidas por los mismos mosquitos Aedes que el dengue. El chikungunya lo causa un alfavirus (Togaviridae); el zika, un flavivirus. Al principio se confunden entre sí y con el dengue.',
      epidemiologia: 'El chikungunya tiene transmisión autóctona en 119 países; en 2024 hubo más de 460 000 casos sospechosos, la mayoría en las Américas. El zika ha llegado a 92 países y territorios; en 2024 se notificaron más de 30 000 casos, la mayoría en las Américas.',
      factores_riesgo: [
        'Chikungunya grave: enfermedades de base',
        'Chikungunya grave: edad avanzada',
        'Recién nacido infectado en el parto con viremia materna',
        'Zika: embarazo, por la transmisión al feto'
      ],
      clinica: 'Chikungunya: más de la mitad tiene síntomas, sobre todo fiebre y artralgias intensas, a veces incapacitantes, 4 a 8 días tras la picadura (de 2 a 12); el grave da complicaciones cardiovasculares, neurológicas y multiorgánicas, y es más propenso a la miocarditis en los extremos de edad. Zika: la mayoría no tiene síntomas; los que sí, exantema con prurito, conjuntivitis, fiebre, mialgia, artralgia y cefalea durante 2 a 7 días. Se asocia a microcefalia y a síndrome de Guillain-Barré, encefalitis y mielitis.',
      criterios_dx: 'Confirmación de laboratorio, porque la clínica no los distingue: detección directa del virus en la primera semana y anticuerpos desde el final de la primera semana. Orientan la artralgia y la artritis al chikungunya, y el prurito al zika.',
      laboratorio: 'Detección directa (ARN o antígeno) en la primera semana; IgM e IgG después. Hay reactividad cruzada entre el zika y el dengue y entre el chikungunya y otros alfavirus como el Mayaro.',
      dx_diferencial: 'Dengue, que mientras no se descarte obliga a evitar los AINE: trombocitopenia, leucopenia y hematocrito que sube. Otras causas de fiebre con exantema y artralgias.',
      tx_farmacologico: 'Paracetamol o metamizol para el dolor y la fiebre. AINE solo cuando el chikungunya o el zika están confirmados, para la artralgia y la inflamación; antes, el dengue posible los contraindica (fuerte en contra, baja). Sin corticoides en la enfermedad no grave (condicional en contra, baja), aunque la uveítis, la miocarditis o el prurito intenso pueden justificarlos a juicio clínico.',
      criterios_tips: 'Chikungunya con líquidos intravenosos: por la miocarditis, sobre todo en lactantes y ancianos, el edema pulmonar iatrogénico es más probable que en el dengue. El zika se transmite también al feto, por vía sexual, por transfusión y por trasplante. Hay una vacuna de chikungunya para viajeros y personal de laboratorio en Estados Unidos y Europa; del zika no hay vacuna ni antiviral.',
      pronostico: 'El chikungunya grave puede ser mortal, sobre todo con enfermedades de base, en ancianos y en recién nacidos infectados en el parto. Del zika, lo grave fuera del embarazo es raro, salvo los síndromes neurológicos.',
      algoritmo: [
        'Confirmar en laboratorio',
        'Paracetamol o metamizol mientras no se descarte el dengue',
        'AINE solo con chikungunya o zika confirmados',
        'Cuidado con los líquidos en el chikungunya'
      ]
    },
    {
      nombre: 'Fiebre amarilla',
      color: '#9a7a2a',
      definicion: 'Infección por el virus de la fiebre amarilla (flavivirus), transmitida por mosquitos Aedes, Haemagogus y Sabethes en tres ciclos: selvático, intermedio y urbano. El urbano, entre humanos y Aedes aegypti, puede causar grandes epidemias.',
      epidemiologia: 'En 2023, 34 países de África y 13 de Centroamérica y Sudamérica eran endémicos o tenían regiones endémicas. En los últimos años ha resurgido con brotes explosivos, por la cobertura de vacunación insuficiente, el clima, el crecimiento de la población y la urbanización.',
      clinica: 'Muchos infectados no tienen síntomas. Tras 3 a 6 días: fiebre, mialgia con dolor lumbar prominente, cefalea, anorexia, náuseas o vómitos, que ceden en 3 a 4 días. Un pequeño porcentaje entra, 24 horas después de mejorar, en una fase tóxica: fiebre alta, ictericia, orina oscura, dolor abdominal con vómitos y sangrado por boca, nariz, ojos o estómago, con coagulopatía de origen hepático e insuficiencia renal con albuminuria extrema. La confusión, las convulsiones y el coma tardíos se asocian a la muerte.',
      criterios_dx: 'La definición de caso de vigilancia incluye la disfunción hepática con ictericia, que ya implica enfermedad grave. La confirmación es de laboratorio, como en las otras arbovirosis: detección directa en la primera semana y serología después, con reactividad cruzada entre flavivirus.',
      laboratorio: 'Función hepática y coagulación (coagulopatía de origen hepático), función renal y orina (albuminuria). El lactato no sirve para guiar los líquidos en la insuficiencia hepática de la fiebre amarilla.',
      dx_diferencial: 'Paludismo grave, leptospirosis, hepatitis viral (sobre todo fulminante), otras fiebres hemorrágicas, otros flavivirus incluido el dengue, e intoxicaciones.',
      tx_farmacologico: 'N-acetilcisteína intravenosa en la insuficiencia hepática (condicional, muy baja), con la pauta de la intoxicación por paracetamol: con 41 kg o más, 150 mg/kg en 200 mL en 1 hora, luego 50 mg/kg en 500 mL en 4 horas y 100 mg/kg en 1000 mL en 16 horas. Solo si hay suficiente y no se quita a quien la necesita por intoxicación por paracetamol. El anticuerpo monoclonal TY014 y el sofosbuvir, solo en investigación. La recomendación del paracetamol para la fiebre no se aplica a la fiebre amarilla; nunca AINE.',
      criterios_tips: 'Las reacciones anafilactoides a la N-acetilcisteína obligaron a suspenderla en cerca de 2%. El lactato engaña con la insuficiencia hepática. La vacuna es la medida preventiva más eficaz y da inmunidad de por vida en la mayoría.',
      pronostico: 'La mitad de los que entran en la fase tóxica muere en 7 a 10 días. Las manifestaciones tardías del sistema nervioso central se asocian a la muerte.',
      algoritmo: [
        'Sospechar ante fiebre con ictericia y sangrado tras la remisión',
        'Confirmar en laboratorio',
        'N-acetilcisteína IV en la insuficiencia hepática',
        'Sin paracetamol ni AINE'
      ]
    },
    {
      nombre: 'Paludismo no complicado por P. falciparum',
      color: '#3d5a7a',
      definicion: 'Síntomas de paludismo con una prueba parasitológica positiva (microscopía o prueba rápida) y ningún criterio de gravedad. El objetivo es curar la infección lo antes posible, que es eliminar todos los parásitos, e impedir que progrese a grave.',
      fisiopatologia: 'El P. falciparum no complicado puede pasar a formas graves en poco tiempo, sobre todo en quien no tiene inmunidad o tiene poca, y el grave es casi siempre mortal sin tratamiento. Por eso el diagnóstico y el tratamiento deben llegar en 24 a 48 horas desde el inicio de los síntomas.',
      epidemiologia: 'Todos los países donde el P. falciparum es endémico pasaron de la monoterapia a las combinaciones con artemisinina, que han reducido mucho la morbilidad y la mortalidad. La resistencia a las artemisininas ha aparecido en el sudeste asiático.',
      factores_riesgo: [
        'Vivir en una zona endémica o viajar a ella sin protección',
        'Falta de inmunidad: el viajero',
        'Embarazo',
        'Niños pequeños',
        'VIH'
      ],
      clinica: 'Signos y síntomas inespecíficos: fiebre o antecedente de fiebre. Ninguna combinación de signos lo distingue con fiabilidad de otras fiebres. Los vómitos son frecuentes y pueden impedir el tratamiento oral.',
      criterios_dx: 'Sospecha: fiebre o temperatura de 37,5 °C o más sin otra causa evidente en una zona endémica; donde el paludismo es muy raro, además una exposición (viaje sin protección a una zona endémica). Toda sospecha se confirma con una prueba parasitológica, microscopía o prueba rápida, con resultado en menos de 2 horas. Si es negativa, buscar y tratar otras causas. En el que parece grave y en grupos de riesgo como la persona con VIH, la falta de prueba no debe retrasar el tratamiento.',
      laboratorio: 'Gota gruesa y frotis por un microscopista competente, que da la especie y la densidad. Prueba rápida si no hay microscopía de calidad; las de PfHRP2 sirven tras un tratamiento incompleto. Una parasitemia de P. falciparum mayor de 10% ya es paludismo grave. La PCR no tiene papel en el manejo clínico.',
      dx_diferencial: 'Las otras causas de fiebre, que hay que considerar siempre con cuidado, y decidir si hace falta un tratamiento distinto o añadido. Ninguna combinación de signos separa con fiabilidad el paludismo de ellas, y el diagnóstico solo por la clínica tiene muy poca especificidad y lleva a tratar de más.',
      tx_farmacologico: 'Una combinación con artemisinina 3 días (fuerte, alta): artemeter-lumefantrina, artesunato-amodiaquina, artesunato-mefloquina, dihidroartemisinina-piperaquina, artesunato + sulfadoxina-pirimetamina o artesunato-pironaridina. Artemeter-lumefantrina: dos veces al día 3 días (6 dosis), las dos primeras idealmente con 8 horas de separación; con 35 kg o más, 80 + 480 mg por dosis, justo después de comer o con una bebida grasa como la leche. En zonas de baja transmisión, primaquina 0,25 mg/kg en dosis única con la combinación (fuerte, baja), sin prueba de G6PD y no en el embarazo.',
      criterios_tips: 'Nunca monoterapia, y el curso completo aunque el paciente parezca semiinmune. No dar solo la primera dosis a la espera de la confirmación. El viajero que vuelve a una zona no endémica recibe una combinación con artemisinina; la atovacuona-proguanil sola no sirve en la hiperparasitemia. VIH: no artesunato + sulfadoxina-pirimetamina con cotrimoxazol, ni artesunato-amodiaquina con efavirenz o zidovudina (neutropenia y hepatotoxicidad). Evitar artesunato-pironaridina con hepatopatía. Especie desconocida: tratar como P. falciparum.',
      criterios_trasplante: 'No tolera la vía oral: tratamiento inicial como el grave, parenteral o rectal, y luego el curso completo de 3 días. Más de 2 convulsiones en 24 horas: tratar como grave. Hiperparasitemia: vigilancia estrecha, porque falla más el tratamiento y progresa más a grave.',
      pronostico: 'Las combinaciones recomendadas fallan en menos de 5% (corregido por PCR) donde no hay resistencia al fármaco acompañante.',
      algoritmo: [
        'Confirmar con gota gruesa o prueba rápida',
        'Combinación con artemisinina 3 días',
        'Primaquina 0,25 mg/kg en zona de baja transmisión',
        'Sin vía oral o con signos de gravedad: como grave'
      ]
    },
    {
      nombre: 'Paludismo por P. vivax y P. ovale: cura radical',
      color: '#4a5a8a',
      definicion: 'Paludismo por las únicas especies humanas que forman hipnozoítos, formas latentes en el hígado que causan recaídas semanas o años después. La cura radical tiene dos objetivos: curar la fase sanguínea y eliminar los hipnozoítos.',
      fisiopatologia: 'P. vivax invade sobre todo los reticulocitos y, con enfermedades repetidas, causa anemia crónica. Tras la cloroquina, que suprime la primera recaída, las recaídas empiezan a las 5 a 7 semanas si no se da primaquina. La primaquina causa hemólisis en la deficiencia de G6PD.',
      epidemiologia: 'P. vivax causa cerca de la mitad del paludismo fuera de África, en Oriente Medio, Asia, el Pacífico occidental, Centroamérica y Sudamérica. En África es raro por el fenotipo Duffy negativo. En las zonas de P. vivax la transmisión suele ser baja y la inmunidad, parcial.',
      factores_riesgo: [
        'Infección por P. vivax o P. ovale sin cura radical',
        'Deficiencia de G6PD, para la hemólisis por primaquina',
        'Niños pequeños, para la anemia grave',
        'Embarazo: aborto y bajo peso al nacer'
      ],
      clinica: 'Paludismo con fiebre que puede ser grave a veces, sobre todo por anemia en niños pequeños; en adultos mayores, a veces con afectación de órganos como en el P. falciparum grave. P. knowlesi puede dar un cuadro fulminante como el del P. falciparum, salvo el coma.',
      criterios_dx: 'Microscopía. Las pruebas rápidas de P. vivax existen, pero son poco sensibles para P. malariae y P. ovale; donde P. vivax es frecuente y no hay microscopía, una prueba rápida combinada que detecte P. vivax. P. knowlesi se confunde al microscopio con P. falciparum y P. malariae.',
      laboratorio: 'Actividad de la G6PD antes de la cura radical. Prueba cualitativa: separa por encima o por debajo de 30% y no detecta a la mujer heterocigota con actividad intermedia (30% a 70%), que sale normal. Prueba semicuantitativa con umbrales de 30% y 70%: necesaria para la primaquina a 1 mg/kg al día y para la tafenoquina.',
      tx_farmacologico: 'Fase sanguínea (fuerte, alta): donde es sensible a cloroquina, una combinación con artemisinina o cloroquina 25 mg base/kg en 3 días (10, 10 y 5 mg/kg); donde es resistente, una combinación con artemisinina, no artesunato + sulfadoxina-pirimetamina. Cura radical con primaquina a dosis total alta, 7 mg/kg (fuerte, moderada): 0,5 mg/kg al día 14 días con más de 30% de actividad, o 1 mg/kg al día 7 días solo con 70% o más; con una prueba cualitativa normal también cabe 0,5 mg/kg al día 7 días. Con deficiencia, 0,75 mg/kg una vez a la semana 8 semanas con vigilancia de hemólisis (condicional, muy baja). Tafenoquina en dosis única como alternativa (condicional, baja), solo en Sudamérica, desde los 2 años, con 70% o más de actividad medida y con cloroquina.',
      criterios_tips: 'Sin primaquina: embarazo, lactantes de menos de 1 mes, mujeres que amamantan a un niño de menos de 1 mes y deficiencia de G6PD a dosis alta. En el embarazo y esa lactancia, cloroquina semanal hasta terminar el parto y la lactancia, y luego primaquina según la G6PD (condicional, moderada). Tafenoquina: no en el embarazo ni la lactancia, ni con una combinación con artemisinina. Sin prueba de G6PD disponible, decidir con el riesgo y el beneficio. Especie dudosa: tratar como P. falciparum.',
      pronostico: 'Las recaídas aparecen antes tras artemeter-lumefantrina que tras dihidroartemisinina-piperaquina o artesunato-mefloquina, porque la lumefantrina se elimina más rápido. El beneficio absoluto de la dosis alta de primaquina es mayor en África, el sudeste asiático y Oceanía, y menor en el subcontinente indio y las Américas.',
      algoritmo: [
        'Tratar la fase sanguínea',
        'Medir la G6PD',
        'Primaquina según la actividad',
        'Embarazo: cloroquina semanal y primaquina después'
      ]
    },
    {
      nombre: 'Paludismo grave',
      color: '#2e3a6b',
      definicion: 'Uno o más criterios de gravedad con parasitemia asexual de P. falciparum y sin otra causa identificada. En P. vivax se usan los mismos criterios sin umbrales de densidad; en P. knowlesi, con umbrales propios. Es una urgencia médica.',
      epidemiologia: 'Sin tratamiento, la mortalidad del grave, sobre todo del cerebral, se acerca a 100%; con tratamiento antipalúdico eficaz y soporte baja a 10% a 20%. La anemia grave tiene menos mortalidad, la acidosis más, y el riesgo crece con cada complicación añadida.',
      factores_riesgo: [
        'Falta de inmunidad',
        'Embarazo en el segundo y el tercer trimestre',
        'Niños pequeños',
        'Hiperparasitemia',
        'Retraso del tratamiento'
      ],
      clinica: 'Alteración de la conciencia o coma (paludismo cerebral), postración, convulsiones, respiración rápida y profunda por acidosis, hipoglucemia, anemia grave, insuficiencia renal, ictericia, edema pulmonar, sangrado y choque.',
      criterios_dx: 'Uno o más, con parasitemia de P. falciparum y sin otra causa: Glasgow menor de 11; postración; más de 2 convulsiones en 24 horas; acidosis (déficit de base mayor de 8 mEq/L, bicarbonato menor de 15 mmol/L o lactato venoso de 5 mmol/L o más); glucosa menor de 40 mg/dL; hemoglobina menor de 7 g/dL o hematocrito menor de 20% en el adulto con más de 10 000 parásitos/µL; creatinina mayor de 3 mg/dL o urea mayor de 20 mmol/L; bilirrubina mayor de 3 mg/dL con más de 100 000 parásitos/µL; edema pulmonar radiológico o saturación menor de 92% con frecuencia respiratoria mayor de 30; sangrado significativo; choque; parasitemia mayor de 10%. Si puede ser grave, no preocuparse por la definición: tratar.',
      laboratorio: 'De inmediato: glucemia capilar, hemoglobina o hematocrito, parasitemia y función renal. Bicarbonato o lactato venoso; gasometría si está inconsciente, hiperventila o en choque. Pruebas cruzadas, hemograma con plaquetas, coagulación, hemocultivos y bioquímica. Glucemia cada 4 horas, sobre todo si está inconsciente. Punción lumbar en el inconsciente para descartar meningitis bacteriana.',
      tx_medico: 'Vía aérea, respiración y circulación; pesar o estimar el peso; vía intravenosa; de preferencia en la UCI, con signos vitales, coma y diuresis frecuentes. En el adulto, la línea entre la sobrecarga (edema pulmonar) y la falta de líquidos (choque, acidosis, daño renal) es muy fina. Coma: vía aérea, decúbito lateral, descartar hipoglucemia y meningitis. Convulsiones: benzodiazepinas intravenosas o rectales; sin anticonvulsivos profilácticos. Hipoglucemia: corregir y mantener con suero glucosado. Edema pulmonar: incorporar a 45°, oxígeno, diurético, suspender los líquidos y ventilación con PEEP o CPAP si hace falta. Insuficiencia renal: descartar causa prerrenal; hemofiltración o hemodiálisis si está establecida. Sangrado: sangre fresca o derivados y vitamina K. Umbral bajo para antibióticos de amplio espectro.',
      tx_farmacologico: 'Artesunato intravenoso o intramuscular (fuerte, alta) al menos 24 horas y hasta que tolere la vía oral, y luego 3 días de una combinación con artemisinina; si hubo alteración de la conciencia, no las que llevan mefloquina. Dosis: 2,4 mg/kg por dosis, y 3 mg/kg con menos de 20 kg; sin ajuste por insuficiencia renal o hepática. Sin artesunato, artemeter intramuscular 3,2 mg/kg y luego 1,6 mg/kg al día (condicional, baja), y si tampoco, quinina: 20 mg de sal/kg de carga y 10 mg/kg cada 8 horas en infusión lenta, reduciendo un tercio (10 mg/kg cada 12 horas) si a las 48 horas no mejora o persiste la insuficiencia renal. Si no hay combinación oral para completar: artesunato o quinina con clindamicina o doxiciclina 7 días.',
      tx_intervencionista: 'Hemofiltración o hemodiálisis en la insuficiencia renal establecida y en la acidosis grave. La exanguinotransfusión no tiene ensayos comparativos ni consenso: la guía no puede recomendarla.',
      criterios_tips: 'No sirven y muchos dañan: heparina, prostaciclina, desferroxamina, pentoxifilina, dextrano de bajo peso molecular, urea, corticoides a dosis altas, aspirina, anti-TNF, ciclosporina, dicloroacetato, adrenalina, suero hiperinmune, N-acetilcisteína y bolos de albúmina; los corticoides aumentan el sangrado digestivo y las convulsiones. El fenobarbital profiláctico a 20 mg/kg aumentó la mortalidad. Embarazo: artesunato en todos los trimestres y sin demora. Doxiciclina no en el embarazo ni en menores de 8 años: clindamicina.',
      seguimiento_ambulatorio: 'Hemólisis tardía, más de una semana después del artesunato, sobre todo en viajeros sin inmunidad con hiperparasitemia: los glóbulos rojos de los que el bazo sacó los parásitos vuelven a la circulación con la vida acortada. Vigilar la anemia tardía en todo hiperparasitémico tratado.',
      pronostico: 'Con tratamiento y soporte, la mortalidad es de 10% a 20%; la muerte suele llegar en las primeras horas del ingreso. El artesunato redujo la mortalidad frente a la quinina cerca de 40% en adultos y 25% en niños; el pequeño aumento de secuelas neurológicas al alta desaparece a los 28 días.',
      algoritmo: [
        'Artesunato parenteral sin esperar la confirmación',
        'Glucemia, hemoglobina, parasitemia y función renal',
        'Soporte de cada complicación, de preferencia en la UCI',
        'Al tolerar la vía oral tras 24 horas: combinación 3 días',
        'Vigilar la hemólisis tardía'
      ]
    },
    {
      nombre: 'Paludismo en el embarazo',
      color: '#6b4a7a',
      definicion: 'Paludismo durante la gestación, un problema prioritario: se asocia a bajo peso al nacer y anemia, y en las zonas de baja transmisión a más paludismo grave, pérdida del embarazo y muerte. P. vivax también aumenta el aborto y reduce el peso al nacer.',
      epidemiologia: 'El riesgo de infección es mayor en el primer y el segundo trimestre: en Benín, la prevalencia en el primer trimestre fue de 21,8% y se asoció a anemia materna en el tercero; un modelo estimó que más de 60% de las infecciones del embarazo en zonas de transmisión estable ocurren antes de terminar el primer trimestre.',
      clinica: 'En el segundo y el tercer trimestre el paludismo grave es más probable que en otros adultos y, en zonas de baja transmisión, se complica a menudo con edema pulmonar e hipoglucemia. Son frecuentes la muerte fetal y el parto prematuro.',
      criterios_dx: 'Como fuera del embarazo: toda sospecha se confirma con microscopía o prueba rápida antes de tratar, salvo que parezca grave, en cuyo caso no se espera.',
      laboratorio: 'Gota gruesa y frotis o prueba rápida. En el grave, glucemia frecuente, porque la hipoglucemia lo complica a menudo. Hemoglobina por la anemia materna.',
      tx_farmacologico: 'No complicado por P. falciparum en el primer trimestre: artemeter-lumefantrina (fuerte, baja); si no está disponible, otra combinación con artemisinina antes que la quinina. Contraindicadas en el primer trimestre las combinaciones con sulfadoxina-pirimetamina, y sin experiencia con artesunato-pironaridina. En el segundo y el tercer trimestre, las combinaciones con artemisinina. Grave: artesunato parenteral a dosis completas en todos los trimestres y sin demora (fuerte, alta); si no hay, artemeter intramuscular y, si tampoco, quinina hasta conseguir el artesunato. P. vivax: cloroquina semanal hasta terminar el parto y la lactancia, y luego primaquina según la G6PD.',
      criterios_tips: 'En el embarazo no se dan la primaquina en dosis única de las zonas de baja transmisión, ni la primaquina de la cura radical, ni la tafenoquina, ni la doxiciclina (la sustituye la clindamicina). Prevención en zonas endémicas: tratamiento preventivo intermitente con sulfadoxina-pirimetamina 1500/75 mg (fuerte, moderada), desde el segundo trimestre y nunca antes de la semana 13, en cada control prenatal con al menos un mes entre dosis, y al menos 3 dosis.',
      pronostico: 'En el paludismo grave del embarazo la mortalidad materna ronda 50%, más que en el adulto no embarazado. Aunque la seguridad del artesunato en el primer trimestre no está firmemente establecida, su beneficio para la madre supera el riesgo posible para el feto.',
      algoritmo: [
        'Confirmar antes de tratar, salvo si parece grave',
        'Primer trimestre: artemeter-lumefantrina',
        'Segundo y tercero: combinación con artemisinina',
        'Grave: artesunato en cualquier trimestre',
        'P. vivax: cloroquina semanal hasta el fin de la lactancia'
      ]
    },
    {
      nombre: 'Leishmaniasis cutánea',
      color: '#5e6b3d',
      definicion: 'Infección de la piel por protozoos del género Leishmania, que viven y se multiplican dentro de los macrófagos, transmitida por flebótomos (Lutzomyia en las Américas). En las Américas la causan sobre todo L. (Viannia) braziliensis, guyanensis, panamensis y peruviana, L. mexicana y L. amazonensis. Cerca de 90% son lesiones localizadas, únicas o múltiples; la forma diseminada (sobre todo L. braziliensis) y la difusa (L. amazonensis y L. mexicana) son más difíciles de tratar y recaen a menudo.',
      epidemiologia: 'Es la forma más frecuente en las Américas: endémica en 18 países, con unos 54 000 casos al año y 15 especies causales. Cerca de 76% de los casos ocurre en Brasil, Colombia, Nicaragua y Perú.',
      factores_riesgo: [
        'Exposición a flebótomos en una zona endémica',
        'Actividades al aire libre de noche',
        'VIH con CD4 bajos, para las formas diseminadas y atípicas'
      ],
      clinica: 'Lesiones cutáneas localizadas, únicas o múltiples, en 90% de los casos. En la persona con VIH bien controlada, el cuadro es igual que sin VIH, con más recaídas; con menos de 200 CD4/mm³, lesiones múltiples y atípicas, más afectación genital y diseminación a la piel, las mucosas y las vísceras.',
      criterios_dx: 'Demostrar el parásito en el tejido de la lesión (raspado, aspirado o biopsia) por frotis, histopatología, cultivo o métodos moleculares: es el estándar que da la guía de oportunistas en el VIH. La guía de la OPS, que no trata el diagnóstico, no exige identificar la especie para empezar: si se conoce la especie que predomina en la región, se trata según la clínica, la disponibilidad y el riesgo y el beneficio.',
      laboratorio: 'Frotis, histopatología, cultivo y PCR del raspado, el aspirado o la biopsia. La PCR y el cultivo requieren laboratorio de referencia.',
      tx_medico: 'Criterios para tratamiento local: 1 a 3 lesiones de hasta 900 mm² (diámetro mayor de 3 cm), en cualquier sitio salvo la cabeza y las zonas periarticulares, sin inmunodepresión y con posibilidad de seguimiento. Decidir el tratamiento con el paciente tras explicar riesgos y beneficios. Enseñar el cuidado higiénico de las lesiones y a reconocer la falta de respuesta y la toxicidad.',
      tx_farmacologico: 'Local: antimonial intralesional (fuerte, baja) en L. braziliensis y L. amazonensis, 3 a 5 infiltraciones de 1 a 5 mL por lesión cada 3 a 7 días, sin pasar de 15 mL al día; termoterapia a 50 °C 30 segundos por aplicación (condicional, muy baja) en L. braziliensis, L. panamensis y L. mexicana; paromomicina en crema al 15% una vez al día 20 días (condicional, muy baja). Sistémico: miltefosina oral 2,5 mg/kg al día, máximo 150 mg, 28 días, en tomas tras las comidas (fuerte, baja), en L. panamensis, guyanensis, mexicana y braziliensis; pentamidina en L. guyanensis, 3 dosis intramusculares de 4 a 7 mg/kg cada 72 horas (condicional, baja); antimonial pentavalente 20 mg Sb/kg al día intravenoso o intramuscular 20 días (condicional, moderada a baja).',
      criterios_tips: 'Embarazo: termoterapia, o anfotericina B liposomal en un centro de referencia; contraindicados el antimonial, la miltefosina y la pentamidina. Lactancia: antimonial intralesional, termoterapia o anfotericina B, con anticoncepción. ECG alterado: termoterapia, miltefosina o anfotericina B liposomal; no antimonial sistémico ni pentamidina. Enfermedad renal, hepática o cardiaca: tratamiento local o anfotericina B liposomal. Mayores de 50 años: evitar el antimonial. VIH u otra inmunodepresión: anfotericina B en un centro de referencia. Diseminada: anfotericina B liposomal, miltefosina o antimonial; difusa: antimonial, pentamidina o miltefosina, en un centro de referencia.',
      criterios_trasplante: 'Fracaso terapéutico: cualquiera de los tratamientos recomendados distinto del inicial.',
      pronostico: 'Las formas diseminada y difusa recaen con frecuencia. En la persona con VIH las recaídas son más frecuentes.',
      algoritmo: [
        'Demostrar el parásito en la lesión',
        'Revisar si cumple criterios de tratamiento local',
        'Elegir según la especie de la región',
        'Ajustar a embarazo, ECG, edad y comorbilidades'
      ]
    },
    {
      nombre: 'Leishmaniasis mucosa',
      color: '#6b5a3d',
      definicion: 'Afectación de las mucosas de la nariz, la boca y la laringe, causada sobre todo por L. (V.) braziliensis, panamensis y guyanensis. Puede aparecer junto a la lesión cutánea o años después de que esta se cure.',
      epidemiologia: 'Cerca de 4% de los casos de leishmaniasis cutánea de las Américas. Entre las personas con VIH de Brasil, fue 43% de las leishmaniasis.',
      clinica: 'Destrucción del tabique nasal, masas que obstruyen la nariz, erosión de la úvula, lesiones ulceradas e infiltrantes del paladar y afectación de la laringe. Es grave porque, si no se diagnostica y trata pronto, mutila y deja discapacidad.',
      criterios_dx: 'Ninguna de las fuentes del tema da criterios propios para la forma mucosa. La guía de oportunistas fija como estándar de la cutánea demostrar el parásito en un raspado, aspirado o biopsia por histopatología, cultivo, frotis o métodos moleculares, y es lo que se aplica a la biopsia de la mucosa en alguien con exposición y lesiones compatibles.',
      laboratorio: 'Biopsia con histopatología, cultivo y PCR en un laboratorio de referencia.',
      tx_farmacologico: 'Antimonial pentavalente 20 mg Sb/kg al día en una dosis, 30 días seguidos, con o sin pentoxifilina oral 400 mg cada 8 horas 30 días (fuerte, baja y muy baja). El antimonial, de preferencia intravenoso.',
      criterios_tips: 'Embarazo: anfotericina B liposomal u otra formulación en un centro de referencia; contraindicados el antimonial, la miltefosina y la pentamidina. Lactancia: anfotericina B liposomal o antimonial, con anticoncepción. ECG alterado: miltefosina o anfotericina B; no antimonial ni pentamidina. Enfermedad renal, hepática o cardiaca: anfotericina B liposomal. VIH u otra inmunodepresión: anfotericina B liposomal u otra formulación. Mayores de 50 años: evitar el antimonial. Su curso es complejo: vigilar el tratamiento y sus efectos adversos, y seguir al paciente después.',
      criterios_trasplante: 'Fracaso terapéutico: otro de los tratamientos recomendados, valorando el riesgo y el beneficio en cada paciente.',
      pronostico: 'Sin diagnóstico ni tratamiento tempranos, mutilaciones y discapacidad importantes.',
      algoritmo: [
        'Biopsia de la mucosa',
        'Antimonial 30 días, con o sin pentoxifilina',
        'Anfotericina B liposomal si el antimonial está contraindicado',
        'Seguir al paciente después del tratamiento'
      ]
    },
    {
      nombre: 'Leishmaniasis visceral',
      color: '#7a3d2e',
      definicion: 'Infección de los órganos del sistema reticuloendotelial (bazo, hígado, médula ósea) por L. infantum, la especie de la forma visceral en las Américas, junto con L. martiniquensis. Es la forma más grave: sin tratamiento mata hasta 90%.',
      epidemiologia: 'Endémica en 13 países de las Américas, con unos 3500 casos al año, 96% en Brasil. La letalidad media es de 7% (8% en 2018). La coinfección con VIH llegó a 11% de los casos en 2019.',
      factores_riesgo: [
        'Vivir en una zona endémica o viajar a ella',
        'Infección latente que se reactiva con la inmunodepresión',
        'VIH, sobre todo con menos de 200 CD4/mm³',
        'Trasplante y otras inmunodepresiones',
        'Agujas compartidas al inyectarse drogas'
      ],
      clinica: 'Fiebre, malestar, esplenomegalia, hepatomegalia, adenopatías y pancitopenia, con anemia marcada, leucopenia y trombocitopenia. Son las cifras descritas en la persona con VIH, en quien la esplenomegalia es menos llamativa que en el inmunocompetente.',
      criterios_dx: 'En el inmunocompetente, la serología es sensible y apoya el diagnóstico solo con un cuadro compatible y una exposición sugestiva. El parásito se demuestra en el aspirado de médula ósea (de preferencia) o de bazo (con riesgo del procedimiento) por frotis, histopatología o cultivo, o su ADN por PCR; la guía de oportunistas lo describe para la coinfección con VIH, en la que la serología no basta.',
      laboratorio: 'Hemograma con pancitopenia. Aspirado de médula ósea. Antes y durante el tratamiento: creatinina (la anfotericina B es nefrotóxica) y ECG con QTc (un QTc mayor de 450 ms aparta del antimonial).',
      tx_medico: 'Tratar en el hospital, con medidas de soporte y experiencia en las complicaciones y la toxicidad, para mejorar el pronóstico y evitar la muerte. El fármaco se elige pesando su toxicidad frente al riesgo de muerte de la enfermedad.',
      tx_farmacologico: 'Anfotericina B liposomal (fuerte, baja): 3 mg/kg al día 7 días, hasta una dosis total de 20 mg/kg; espaciar las dosis más de 24 horas si sube la creatinina. Alternativas (condicional, baja): antimonial pentavalente 20 mg Sb/kg al día intravenoso 20 días, o anfotericina B desoxicolato 1 mg/kg al día 14 a 21 días, máximo 50 mg al día. Nunca miltefosina en la visceral (fuerte en contra, muy baja).',
      criterios_tips: 'Anfotericina B liposomal, y si no hay, otra formulación lipídica, en: mayores de 50 años o menores de 1 año, insuficiencia renal, hepática o cardiaca, QTc mayor de 450 ms, fármacos que alargan el QT, hipersensibilidad o fracaso del antimonial u otro fármaco, embarazo y lactancia. Si no hay ninguna formulación lipídica, desoxicolato con vigilancia estricta de la toxicidad. Vigilar de cerca la función renal con cualquier anfotericina.',
      pronostico: 'Sin tratamiento, la mortalidad llega a 90%; con tratamiento, la letalidad media en las Américas es de 7%.',
      algoritmo: [
        'Aspirado de médula ósea',
        'Tratar en el hospital',
        'Anfotericina B liposomal 3 mg/kg al día 7 días',
        'Vigilar creatinina y QTc'
      ]
    },
    {
      nombre: 'Leishmaniasis visceral en la persona con VIH',
      color: '#5a3d6b',
      definicion: 'Leishmaniasis visceral en una persona con VIH, casi siempre una reactivación cuando caen los CD4. La leishmaniasis diseminada atípica en la persona con VIH es un criterio de estadio clínico 4 de la OMS.',
      epidemiologia: 'Hasta 2021, la coinfección se había notificado en 45 países, sobre todo como leishmaniasis visceral. En las Américas llegó a 11% de los casos de visceral en 2019; en Brasil, entre las personas con VIH, 43% fue mucosa, 37% visceral y 20% cutánea.',
      factores_riesgo: [
        'CD4 por debajo de 200/mm³',
        'Infección latente adquirida en una zona endémica',
        'Agujas compartidas al inyectarse drogas',
        'Episodio previo de leishmaniasis visceral'
      ],
      clinica: 'Con CD4 menores de 200/mm³, formas atípicas y más graves: masas, úlceras o mucositis del tubo digestivo (la esofagitis hay que separarla de la candidiasis; la afectación duodenal da diarrea crónica), serositis pleural y peritoneal, lesiones pulmonares y cutáneas que imitan el sarcoma de Kaposi. Las recaídas tras el tratamiento son frecuentes.',
      criterios_dx: 'La serología es menos sensible en la persona con VIH y una parte sigue seronegativa: con sospecha clínica, buscar el parásito. Médula ósea (de preferencia), frotis de sangre (sensibilidad cercana a 50%), capa leucocitaria, cultivos o PCR en sangre o tejido (más de 95%). Los amastigotes en la piel junto a un sarcoma de Kaposi no prueban que causen la lesión.',
      laboratorio: 'Aspirado de médula ósea, frotis de sangre y PCR en un laboratorio de referencia. Recuento de CD4 y carga viral, que deciden la profilaxis secundaria. Con anfotericina B, función renal y electrolitos.',
      tx_medico: 'Tratamiento antirretroviral cuanto antes (AIII): iniciarlo u optimizarlo puede evitar la reactivación. Tratar en el hospital, en un centro de referencia.',
      tx_farmacologico: 'Anfotericina B liposomal (fuerte, muy baja): 3 mg/kg al día hasta una dosis total de 20 a 40 mg/kg. Nunca antimonial pentavalente en el inmunodeprimido (fuerte en contra, muy baja). Si no hay liposomal (fuerte, muy baja): complejo lipídico de anfotericina B 3 mg/kg al día 10 días (30 mg/kg en total) o desoxicolato 0,7 mg/kg al día 28 días, máximo 50 mg al día. Profilaxis secundaria tras el primer episodio en todos con menos de 350 CD4/mm³: anfotericina B liposomal 3 mg/kg cada 2 a 3 semanas (fuerte, muy baja). Antes de cada infusión de anfotericina, 1 L de solución salina en la hora previa para proteger el riñón (BIII).',
      criterios_tips: 'Suspender la profilaxis secundaria cuando los CD4 pasen de 350/mm³, la carga viral lleve 6 meses indetectable y no haya síntomas de recaída (CIII). En el trasplantado y otras inmunodepresiones sin VIH, la profilaxis secundaria se decide caso a caso. La leishmaniasis cutánea con inmunodepresión también va con anfotericina B. Embarazo: anfotericina B liposomal de primera elección.',
      pronostico: 'Menos curación, más toxicidad, más recaídas y más mortalidad que sin VIH.',
      algoritmo: [
        'Buscar el parásito: la serología puede ser negativa',
        'Tratamiento antirretroviral cuanto antes',
        'Anfotericina B liposomal; nunca antimonial',
        'Profilaxis secundaria con menos de 350 CD4'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el dengue, la vigilancia se centra en la fase crítica, alrededor del día en que cede la fiebre: presión de pulso, llenado capilar, diuresis y hematocrito seriado, sin AINE y con los líquidos reducidos en cuanto cede la fuga. En el paludismo grave, el artesunato parenteral no se retrasa y la glucemia se mide cada 4 horas. En la leishmaniasis visceral, la anfotericina obliga a vigilar el riñón.',
    parametros: [
      'Dengue: presión arterial, presión de pulso y llenado capilar',
      'Dengue: diuresis y hematocrito seriado',
      'Dengue en choque: lactato cada 2 a 4 horas',
      'Frecuencia respiratoria y saturación por el edema pulmonar',
      'Paludismo grave: glucemia cada 4 horas y escala de coma',
      'Paludismo: hemoglobina tardía tras el artesunato',
      'Leishmaniasis: creatinina con anfotericina B y QTc con antimonial'
    ],
    criterios_uci_general: 'Dengue con choque, edema pulmonar o sangrado activo. Paludismo grave, de preferencia en la UCI: coma, acidosis, edema pulmonar, insuficiencia renal o choque.',
    criterios_tips_general: 'Ningún AINE mientras no se descarte el dengue. Las plaquetas bajas sin sangrado no se transfunden. El lactato no sirve con insuficiencia hepática (fiebre amarilla, dengue grave). En el paludismo, la especie desconocida se trata como P. falciparum. En el embarazo: paracetamol en el dengue, artemeter-lumefantrina en el primer trimestre del paludismo y anfotericina B liposomal en la leishmaniasis.',
    criterios_trasplante_general: 'Paludismo no complicado que no tolera la vía oral: tratarlo como grave. Leishmaniasis que no responde: otro de los tratamientos recomendados.',
    prevencion: 'Dengue: evitar las picaduras y reducir los mosquitos en la comunidad; hay vacunas aprobadas, de uso todavía limitado. Fiebre amarilla: la vacuna, que da inmunidad de por vida en la mayoría. Paludismo: tratamiento preventivo intermitente con sulfadoxina-pirimetamina en el embarazo en zonas endémicas, desde el segundo trimestre. Leishmaniasis: evitar las picaduras de los flebótomos (menos actividad al aire libre de noche, ropa protectora, repelente) y no compartir agujas; no hay vacuna ni quimioprofilaxis primaria.'
  }
};

export const compCites = {
  'Dengue sin signos de alarma': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Dengue con signos de alarma': {
    definicion: [1], fisiopatologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_tips: [1], pronostico: [1]
  },
  'Dengue grave: fuga plasmática, choque y sangrado': {
    definicion: [1], fisiopatologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], pronostico: [1]
  },
  'Chikungunya y zika': {
    definicion: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], criterios_tips: [1], pronostico: [1]
  },
  'Fiebre amarilla': {
    definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], criterios_tips: [1], pronostico: [1]
  },
  'Paludismo no complicado por P. falciparum': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [2], tx_farmacologico: [2], criterios_tips: [2], criterios_trasplante: [2], pronostico: [2]
  },
  'Paludismo por P. vivax y P. ovale: cura radical': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], tx_farmacologico: [2], criterios_tips: [2], pronostico: [2]
  },
  'Paludismo grave': {
    definicion: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], tx_intervencionista: [2], criterios_tips: [2], seguimiento_ambulatorio: [2], pronostico: [2]
  },
  'Paludismo en el embarazo': {
    definicion: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], tx_farmacologico: [2], criterios_tips: [2], pronostico: [2]
  },
  'Leishmaniasis cutánea': {
    definicion: [3, 4], epidemiologia: [3], factores_riesgo: [4], clinica: [3, 4], criterios_dx: [4, 3], laboratorio: [4], tx_medico: [3], tx_farmacologico: [3], criterios_tips: [3], criterios_trasplante: [3], pronostico: [3, 4]
  },
  'Leishmaniasis mucosa': {
    definicion: [3, 4], epidemiologia: [3, 4], clinica: [4, 3], criterios_dx: [4], laboratorio: [4], tx_farmacologico: [3], criterios_tips: [3], criterios_trasplante: [3], pronostico: [3]
  },
  'Leishmaniasis visceral': {
    definicion: [4, 3], epidemiologia: [3], factores_riesgo: [4], clinica: [4], criterios_dx: [4], laboratorio: [4, 3], tx_medico: [3], tx_farmacologico: [3], criterios_tips: [3], pronostico: [3]
  },
  'Leishmaniasis visceral en la persona con VIH': {
    definicion: [4], epidemiologia: [4, 3], factores_riesgo: [4], clinica: [4], criterios_dx: [4], laboratorio: [4, 3], tx_medico: [4, 3], tx_farmacologico: [3, 4], criterios_tips: [4, 3], pronostico: [4]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Dolor abdominal intenso al ceder la fiebre en un dengue', p: 'Dengue con signos de alarma', desc: 'Hospitalizar y vigilar el hematocrito.' },
  { s: 'Hematocrito que sube en dos mediciones seguidas', p: 'Fuga plasmática del dengue', desc: 'Signo de alarma: hospitalizar.' },
  { s: 'Presión de pulso estrecha y llenado capilar de más de 3 s', p: 'Choque por dengue', desc: 'Cristaloide guiado por el llenado capilar y el lactato.' },
  { s: 'Fiebre con artralgias intensas e incapacitantes', p: 'Chikungunya', desc: 'Confirmar; AINE solo una vez descartado el dengue.' },
  { s: 'Exantema pruriginoso con conjuntivitis', p: 'Zika', desc: 'Confirmar; vigilar el embarazo por la transmisión al feto.' },
  { s: 'Ictericia y sangrado tras una remisión de la fiebre', p: 'Fiebre amarilla', desc: 'Fase tóxica: la mitad muere en 7 a 10 días.' },
  { s: 'Fiebre en un viajero que vuelve de una zona endémica', p: 'Paludismo', desc: 'Gota gruesa o prueba rápida en menos de 2 horas.' },
  { s: 'Coma, acidosis o hipoglucemia con P. falciparum', p: 'Paludismo grave', desc: 'Artesunato parenteral sin demora.' },
  { s: 'Destrucción del tabique nasal años después de una úlcera cutánea', p: 'Leishmaniasis mucosa', desc: 'Biopsia; antimonial 30 días.' },
  { s: 'Fiebre, esplenomegalia y pancitopenia en una zona endémica', p: 'Leishmaniasis visceral', desc: 'Aspirado de médula ósea; anfotericina B liposomal.' }
];

export const escalaRefs = {
  'Dengue: signos de alarma y criterios de hospitalización (calculadora disponible)': [1],
  'Paludismo: gravedad y tratamiento inicial (calculadora disponible)': [2],
  'Cura radical de P. vivax y P. ovale según la G6PD (calculadora disponible)': [2],
  'Leishmaniasis: elección del tratamiento (calculadora disponible)': [3],
  'Dengue, chikungunya y zika: qué los separa': [1],
  'Criterios de paludismo grave': [2]
};

export const escalaCalc = {
  'Dengue: signos de alarma y criterios de hospitalización (calculadora disponible)': 'dengue',
  'Paludismo: gravedad y tratamiento inicial (calculadora disponible)': 'paludismo',
  'Cura radical de P. vivax y P. ovale según la G6PD (calculadora disponible)': 'curaRadical',
  'Leishmaniasis: elección del tratamiento (calculadora disponible)': 'leishmaniasis'
};

export const compGroups = [
  { title: 'Dengue y otras arbovirosis', items: ['Dengue sin signos de alarma', 'Dengue con signos de alarma', 'Dengue grave: fuga plasmática, choque y sangrado', 'Chikungunya y zika', 'Fiebre amarilla'] },
  { title: 'Paludismo', items: ['Paludismo no complicado por P. falciparum', 'Paludismo por P. vivax y P. ovale: cura radical', 'Paludismo grave', 'Paludismo en el embarazo'] },
  { title: 'Leishmaniasis', items: ['Leishmaniasis cutánea', 'Leishmaniasis mucosa', 'Leishmaniasis visceral', 'Leishmaniasis visceral en la persona con VIH'] }
];

export const complicacionesIntro = 'Las cinco primeras fichas son las arbovirosis: el dengue en sus tres escalones (sin signos de alarma, con signos de alarma y grave), el chikungunya con el zika, y la fiebre amarilla. Las cuatro siguientes, el paludismo: el no complicado por P. falciparum, la cura radical de P. vivax y P. ovale, el grave y el del embarazo. Las cuatro últimas, la leishmaniasis: cutánea, mucosa, visceral y visceral en la persona con VIH.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Las tres enfermedades se sospechan por la fiebre o la lesión en alguien expuesto, pero se confirman en el laboratorio. En las arbovirosis, la detección directa del virus en la primera semana y la serología después; mientras tanto, el manejo se guía por la clínica y por los signos de alarma. En el paludismo, la gota gruesa o la prueba rápida en menos de 2 horas, sin retrasar el tratamiento si parece grave. En la leishmaniasis, la demostración del parásito en el tejido.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Criterios y escalas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'ENFERMEDADES POR VECTORES', color: '#2e5e6b', target: 'definicion' },
  branches: [
    { title: 'Arbovirosis', sub: 'Mosquito Aedes', color: '#a35a2a', target: 'complicaciones', leaves: [
      { title: 'Dengue', sub: 'Signos de alarma, líquidos, sin AINE', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Chikungunya, zika y fiebre amarilla', sub: 'Confirmar en laboratorio', color: '#9a7a2a', target: 'complicaciones' }
    ] },
    { title: 'Paludismo', sub: 'Mosquito Anopheles', color: '#3d5a7a', target: 'clasificacion', leaves: [
      { title: 'No complicado', sub: 'Combinación con artemisinina 3 días', color: '#3d5a7a', target: 'complicaciones' },
      { title: 'Grave', sub: 'Artesunato parenteral sin demora', color: '#2e3a6b', target: 'complicaciones' },
      { title: 'P. vivax y P. ovale', sub: 'Cura radical según la G6PD', color: '#4a5a8a', target: 'complicaciones' }
    ] },
    { title: 'Leishmaniasis', sub: 'Flebótomo', color: '#5e6b3d', target: 'complicaciones', leaves: [
      { title: 'Cutánea y mucosa', sub: 'Local, miltefosina o antimonial', color: '#5e6b3d', target: 'complicaciones' },
      { title: 'Visceral', sub: 'Anfotericina B liposomal', color: '#7a3d2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 2, 4], no_invasivos: [1], imagen: [1, 2] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2, 3];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
