// topics/vasculitis-sistemicas/content.js - Vasculitis sistémicas (módulo 113, Reumatología).
//
// Fuentes, leídas de punta a punta antes de escribir:
//   [1] Chung 2021, guía ACR/Vasculitis Foundation de vasculitis asociada a ANCA (GPA, MPA y EGPA).
//       Tabla 1 (definiciones y dosis), tablas 2 y 3 (recomendaciones) y el texto de cada una.
//   [2] Maz 2021, guía ACR/Vasculitis Foundation de arteritis de células gigantes y de Takayasu.
//       Tabla 1 (definiciones y dosis de glucocorticoide), tablas 2 a 5 y el texto.
//   [3] KDIGO 2021 de enfermedades glomerulares: capítulo 9 (vasculitis asociada a ANCA: diagnóstico,
//       pronóstico, inducción, recambio plasmático, mantenimiento, recaída, trasplante) y capítulo 2,
//       apartados 2.5 a 2.8 (vasculitis por IgA).
// Pasajes que sostienen las afirmaciones que más pesan:
//   - [3] 9.1: "The diagnosis of AAV relies on the combination of clinical findings and results of
//     imaging studies and laboratory tests ... MPO- and PR3-ANCA testing and, when feasible, biopsy";
//     práctica 9.1.1: no retrasar la inmunosupresión esperando la biopsia.
//   - [1] Tabla 1: enfermedad grave = "life- or organ-threatening manifestations (e.g., alveolar
//     hemorrhage, glomerulonephritis, central nervous system vasculitis, mononeuritis multiplex,
//     cardiac involvement, mesenteric ischemia, limb/digit ischemia)".
//   - [2] "Diagnosis is based on clinical presentation, pathologic abnormalities on temporal artery
//     biopsy, and/or evidence of large vessel involvement on vascular imaging".
//   - [3] 2.5.1: "there are no internationally agreed upon criteria for the diagnosis of IgAV in adults".
// El recambio plasmático es el punto donde las fuentes difieren, y se dice así en pantalla: la ACR
// recomienda (condicional) no añadirlo de rutina en la glomerulonefritis ni en la hemorragia alveolar;
// la KDIGO lo deja considerar con creatinina de más de 5,7 mg/dl, con hemorragia alveolar e hipoxemia y
// en la doble positividad con anti-MBG.
// Lo que NO se escribe por falta de fuente: los criterios de clasificación ACR/EULAR 2022 (ninguno de
// los cinco artículos está en PubMed Central ni en Bibliografia/), la poliarteritis nodosa, Behçet, la
// crioglobulinemia y las vasculitis de vaso único; el avacopán se nombra solo como lo nombra la KDIGO.

export const meta = {
  id: 'vasculitis-sistemicas',
  titulo: 'Vasculitis sistémicas',
  subtitulo: 'Reumatología e Inmunología Clínica',
  accent: '#7a3b5c'
};

export const definicionText = `<p style="margin:0 0 14px;">Las vasculitis sistémicas son inflamaciones de la pared de los vasos que se clasifican por el <strong>tamaño del vaso</strong> que dañan. Las de <strong>vaso grande</strong> (arteritis de células gigantes y de Takayasu) estenosan y dilatan la aorta y sus ramas. Las de <strong>vaso pequeño asociadas a ANCA</strong> (granulomatosis con poliangitis, poliangitis microscópica y granulomatosis eosinofílica con poliangitis) producen una inflamación necrosante con poco o ningún depósito inmune, y son las que llevan a la glomerulonefritis rápidamente progresiva y a la hemorragia alveolar. La <strong>vasculitis por IgA</strong> del adulto, que la KDIGO trata junto con la nefropatía IgA, se presenta con un exantema vasculítico y puede dar nefritis.</p>
<p style="margin:0;">Lo que tienen en común decide el manejo: cada una se define como <strong>grave</strong> cuando amenaza la vida o un órgano, y esa distinción separa el tratamiento intensivo del que no lo es. Antes de los alquilantes, la granulomatosis con poliangitis tenía una supervivencia mediana de unos 5 meses; con el tratamiento actual, el problema es su toxicidad, y por eso las guías actuales buscan reducir el glucocorticoide.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1, p. 2 (vaso pequeño, ANCA); 2, p. 1 (vaso grande); 3 (vasculitis por IgA).
export const definicionCite = [1, 2, 3];
export const bibliografia = [
  'Chung SA, Langford CA, Maz M, Abril A, Gorelik M, Guyatt G, et al. 2021 American College of Rheumatology/Vasculitis Foundation Guideline for the Management of Antineutrophil Cytoplasmic Antibody-Associated Vasculitis. Arthritis Rheumatol. 2021;73(8):1366-1383. doi:10.1002/art.41773',
  'Maz M, Chung SA, Abril A, Langford CA, Gorelik M, Guyatt G, et al. 2021 American College of Rheumatology/Vasculitis Foundation Guideline for the Management of Giant Cell Arteritis and Takayasu Arteritis. Arthritis Rheumatol. 2021;73(8):1349-1365. doi:10.1002/art.41774',
  'Kidney Disease: Improving Global Outcomes (KDIGO) Glomerular Diseases Work Group. KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases. Kidney Int. 2021;100(4S):S1-S276.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cuándo pensar en una vasculitis',
      tituloB: 'Qué decide el tratamiento',
      compensada: 'Vaso grande: una persona de más de 50 años con cefalea nueva, dolor del cuero cabelludo, claudicación mandibular o pérdida visual (arteritis de células gigantes), o una mujer joven con síntomas generales, reactantes altos, pulsos ausentes y claudicación de un miembro (Takayasu). Vaso pequeño: la afectación simultánea del pulmón y el riñón, una glomerulonefritis con hematuria dismórfica y cilindros hemáticos, la sinusitis destructiva o los nódulos pulmonares, el asma con eosinofilia y neuropatía periférica, o una púrpura vasculítica en el adulto.',
      descompensada: 'Primero, si la enfermedad es grave: amenaza la vida o un órgano (hemorragia alveolar, glomerulonefritis, vasculitis del sistema nervioso central, mononeuritis múltiple, afectación cardíaca, isquemia mesentérica o de miembros y dedos; en la arteritis de células gigantes, la pérdida visual o la isquemia cerebral). Segundo, el tipo de vasculitis y, en las ANCA, si el anticuerpo es PR3 o MPO. Tercero, si es el debut, una recaída o una enfermedad refractaria.'
    },
    laboratorio: [
      { prueba: 'ANCA por inmunoensayo específico de antígeno (MPO y PR3)', utilidad: 'Cerca de 90% de las vasculitis de vaso pequeño o glomerulonefritis necrosante tienen ANCA, sobre todo contra MPO o PR3; los inmunoensayos específicos son el método de cribado preferido. La GPA se asocia sobre todo a PR3 y la MPA a MPO; solo 40% de las EGPA tienen ANCA. Un 10% es persistentemente negativo y se trata igual.' },
      { prueba: 'Anticuerpos anti-membrana basal glomerular', utilidad: 'Obligados ante un síndrome pulmón-riñón: si son positivos, recambio plasmático urgente sin esperar la biopsia. La doble positividad con ANCA es frecuente y se comporta como la enfermedad anti-MBG.' },
      { prueba: 'Sedimento urinario, proteinuria y creatinina seriada', utilidad: 'La glomerulonefritis da hematuria microscópica con hematíes dismórficos y cilindros hemáticos, proteinuria por lo general moderada (1 a 3 g/día) y caída del filtrado en días o semanas. Sin hematuria, la actividad histológica es improbable; su reaparición tras desaparecer puede ser una recaída renal.' },
      { prueba: 'VSG y PCR', utilidad: 'Forman parte del diagnóstico y del seguimiento de todas. En la arteritis de células gigantes y en Takayasu, una subida aislada de los reactantes no justifica aumentar la inmunosupresión: se vigila más de cerca.' },
      { prueba: 'IgG sérica antes del rituximab y cada 6 meses', utilidad: 'Una IgG basal de menos de 3 g/l predice más riesgo de inmunodeficiencia secundaria. Con hipogammaglobulinemia e infecciones graves recurrentes, se suplementa inmunoglobulina.' }
    ],
    no_invasivos: [
      { metodo: 'Gravedad de la enfermedad (definición de la ACR)', interpretacion: 'Grave: manifestaciones que amenazan la vida o un órgano. No grave: rinosinusitis, asma, síntomas generales leves, afectación cutánea no complicada o artritis leve. Es la primera pregunta de toda decisión de inducción.', cutoff: 'Una sola manifestación que amenace la vida o un órgano hace grave la enfermedad' },
      { metodo: 'Five-Factor Score de 1996 en la EGPA', interpretacion: 'Proteinuria de más de 1 g/día, creatinina de más de 1,58 mg/dl, afectación digestiva, miocardiopatía y afectación del sistema nervioso central. Es pronóstico (más puntos, peor evolución) y sus componentes marcan la enfermedad grave que pide un tratamiento más intensivo.', cutoff: 'Cada factor presente es un marcador de enfermedad grave' },
      { metodo: 'Presión arterial en las cuatro extremidades', interpretacion: 'Parte de la vigilancia clínica de la arteritis de células gigantes y de Takayasu, junto con los signos y síntomas de actividad y los reactantes.', cutoff: 'Se toma en cada valoración clínica, de por vida' }
    ],
    imagen: [
      { modalidad: 'Biopsia de la arteria temporal', hallazgos: 'Unilateral al principio (bilateral si los síntomas no se localizan en un lado), de más de 1 cm porque la enfermedad es focal y segmentaria, y dentro de las 2 semanas de empezar el glucocorticoide. La ACR la prefiere a la ecografía y a la RM de las arterias craneales.' },
      { modalidad: 'Angio-TC, angio-RM, PET con FDG o ecografía vascular', hallazgos: 'En la arteritis de células gigantes: para buscar afectación de los grandes vasos al diagnóstico y cuando la biopsia es negativa. En Takayasu: preferidas al angiograma con catéter para valorar la actividad, porque muestran la pared y no solo la luz, y se repiten de forma programada.' },
      { modalidad: 'Biopsia renal', hallazgos: 'Patrón oro de la glomerulonefritis pauciinmune necrosante focal y segmentaria; en la GPA su rendimiento llega a 91,5%. Da pronóstico (más de 50% de glomérulos esclerosados es mal pronóstico), pero nunca justifica negar la inducción.' },
      { modalidad: 'TC de tórax en la vasculitis con MPO en diálisis', hallazgos: 'Si una revisión completa, con TC de tórax, no encuentra manifestaciones extrarrenales, el mantenimiento puede costar más infecciones de las recaídas que previene.' },
      { modalidad: 'Ecocardiograma en la EGPA', hallazgos: 'A todo paciente al diagnóstico, aunque no tenga síntomas cardíacos: la afectación cardíaca es la principal causa de muerte de la EGPA y cambia el tratamiento.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas contestan preguntas en orden. <strong>¿Es grave y con qué induzco?</strong>: la gravedad de la vasculitis ANCA. <strong>¿Qué peso tiene cada órgano en la EGPA?</strong>: el Five-Factor Score. <strong>¿Cómo confirmo y trato una arteritis de células gigantes?</strong>: la biopsia y el tratamiento inicial. <strong>¿Añado recambio plasmático?</strong>: el punto donde la ACR y la KDIGO difieren.',
    escalas: [
      { nombre: 'Gravedad e inducción en la vasculitis ANCA (calculadora disponible)', componentes: 'Tabla 1 y tablas 2 y 3 de la ACR/VF 2021; prácticas 9.3.1.2 y 9.3.1.8 de la KDIGO 2021.', formula: 'Grave: hemorragia alveolar, glomerulonefritis, vasculitis del SNC, mononeuritis múltiple, afectación cardíaca, isquemia mesentérica o de miembros. GPA o MPA grave: rituximab mejor que ciclofosfamida, con glucocorticoide a dosis reducida (con creatinina de más de 4 mg/dl, la KDIGO prefiere ciclofosfamida). GPA no grave: metotrexato con glucocorticoide. EGPA grave: ciclofosfamida o rituximab; no grave: mepolizumab con glucocorticoide.', interpretacion: 'Todas las recomendaciones de la ACR para la vasculitis ANCA son condicionales y se deciden con el paciente. No se espera la biopsia para tratar a quien tiene clínica compatible y ANCA positivos.' },
      { nombre: 'Five-Factor Score de 1996 (calculadora disponible)', componentes: 'Descrito en la recomendación de la ACR/VF 2021 de usarlo para guiar el tratamiento de la EGPA (condicional).', formula: 'Un punto por cada uno: proteinuria de más de 1 g/día, creatinina de más de 1,58 mg/dl, afectación digestiva, miocardiopatía, afectación del sistema nervioso central. Más puntos, peor pronóstico. La versión de 2011 añade la afectación otorrinolaringológica y la edad de más de 65 años, pero la de 1996 es la más usada.', interpretacion: 'Las definiciones de grave y no grave de la ACR no se basan en el FFS, pero sus componentes sirven de marcadores de enfermedad grave que pide un tratamiento más agresivo. Su aplicación a los fármacos nuevos no se conoce.' },
      { nombre: 'Arteritis de células gigantes: biopsia y tratamiento inicial (calculadora disponible)', componentes: 'Tablas 2 y 3 de la ACR/VF 2021 de arteritis de células gigantes y de Takayasu.', formula: 'Biopsia temporal unilateral de más de 1 cm dentro de 2 semanas del glucocorticoide. Sin isquemia craneal: prednisona oral a dosis alta mejor que pulsos. Amenaza visual: pulsos intravenosos. Tocilizumab con glucocorticoide oral. Afectación extracraneal activa: añadir un inmunosupresor. Estenosis crítica carotídea o vertebral: aspirina.', interpretacion: 'Si la biopsia es negativa, la imagen de los grandes vasos ayuda al diagnóstico. Una subida aislada de los reactantes, sin otros signos de actividad, no justifica escalar el tratamiento.' },
      { nombre: 'Dosis de las guías ACR/VF', componentes: 'Tabla 1 de las dos guías ACR/VF 2021 (adultos).', formula: 'Pulsos: metilprednisolona 500 a 1000 mg/día de 3 a 5 días. Dosis alta oral: prednisona 1 mg/kg/día, hasta 80 mg. Dosis moderada: 0,5 mg/kg/día (10 a 40 mg). Dosis baja: 10 mg/día o menos. Rituximab: 375 mg/m² semanal 4 dosis, o 1000 mg los días 1 y 15; mantenimiento 500 mg cada 6 meses o 1 g cada 4 meses. Ciclofosfamida: oral hasta 2 mg/kg/día de 3 a 6 meses, o 15 mg/kg intravenosa cada 2 semanas 3 dosis y luego cada 3 semanas al menos 3. Metotrexato hasta 25 mg/semana; azatioprina hasta 2 mg/kg/día; micofenolato hasta 1500 mg cada 12 h; mepolizumab 300 mg subcutáneo cada 4 semanas.', interpretacion: 'Son las dosis de referencia de las guías para adultos; ajustar la ciclofosfamida a la edad y a la función renal, y usar el metotrexato con cautela en la insuficiencia renal.' },
      { nombre: 'Recambio plasmático en la vasculitis ANCA', componentes: 'ACR/VF 2021 y prácticas 9.3.1.8, 9.3.1.9 y 9.4.1.2 de la KDIGO 2021. Las fuentes difieren.', formula: 'ACR: no añadirlo de rutina en la glomerulonefritis activa (considerarlo si el riesgo de enfermedad renal terminal es alto y se acepta más infección) ni en la hemorragia alveolar (condicionales). KDIGO: considerarlo con creatinina de más de 5,7 mg/dl que requiere diálisis o sube rápido, y en la hemorragia alveolar difusa con hipoxemia. Las dos: añadirlo con anticuerpos anti-MBG a la vez.', interpretacion: 'Es el punto donde las dos fuentes no coinciden: la decisión se individualiza, con más peso cuanto mayor es el riesgo de enfermedad renal terminal o la hipoxemia, y aceptando más infecciones graves.' },
      { nombre: 'Vasculitis por IgA del adulto: cuándo biopsiar', componentes: 'Práctica 2.5.1 de la KDIGO 2021.', formula: 'No hay criterios diagnósticos internacionales en el adulto; se usan los del niño. Con exantema vasculítico típico, biopsia renal si hay nefritis persistente o significativa, glomerulonefritis rápidamente progresiva, proteinuria de más de 1 g/día o función renal alterada. Buscar causas secundarias y cribar neoplasias según edad y sexo.', interpretacion: 'No usar glucocorticoide para prevenir la nefritis en la enfermedad extrarrenal aislada. Con glomerulonefritis rápidamente progresiva, se trata como la vasculitis ANCA.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Vasculitis sistémicas',
      color: '#7a3b5c',
      definicion: 'Inflamación de la pared vascular que se agrupa por el tamaño del vaso. De vaso grande: la arteritis de células gigantes y la de Takayasu, que afectan la aorta y sus ramas. De vaso pequeño asociadas a ANCA: la granulomatosis con poliangitis (GPA), la poliangitis microscópica (MPA) y la granulomatosis eosinofílica con poliangitis (EGPA), con inflamación necrosante de arteriolas, capilares y vénulas y poco o ningún depósito inmune (pauciinmune). La vasculitis por IgA del adulto se presenta con un exantema vasculítico típico y puede dar nefritis.',
      fisiopatologia: 'En las de vaso grande, la inflamación de la pared lleva a estenosis y aneurismas, con pulsos ausentes, claudicación e isquemia; en Takayasu es granulomatosa. En las ANCA, la lesión renal típica es una glomerulonefritis necrosante focal y segmentaria pauciinmune; la GPA añade inflamación granulomatosa necrosante, la MPA es vasculitis sin granulomas y la EGPA añade infiltración tisular por eosinófilos.',
      epidemiologia: 'La arteritis de células gigantes es más frecuente en personas de ascendencia del norte de Europa mayores de 50 años, y Takayasu en mujeres jóvenes. En Europa, la prevalencia es de 24 a 157 casos por millón para la GPA, de 0 a 66 para la MPA (86 en Japón) y de 2 a 38 para la EGPA.',
      factores_riesgo: [
        'Edad de más de 50 años y ascendencia del norte de Europa: arteritis de células gigantes',
        'Mujer joven: arteritis de Takayasu',
        'ANCA anti-PR3: más recaídas que con anti-MPO',
        'Afectación cardiovascular o pulmonar: más recaídas en la vasculitis ANCA'
      ],
      clinica: 'Vaso grande: cefalea, dolor del cuero cabelludo, pérdida visual y claudicación mandibular en la arteritis de células gigantes; síntomas generales, pulsos ausentes y claudicación de miembros en Takayasu. Vaso pequeño: vías respiratorias altas y bajas, piel, ojos y sistema nervioso, con o sin riñón; la hemorragia pulmonar afecta a 10% de las vasculitis ANCA y aumenta la mortalidad.',
      criterios_dx: 'No se diagnostican con un solo dato. La vasculitis ANCA combina la clínica, la imagen y el laboratorio (PCR, hemograma, función renal y sedimento) con los ANCA anti-MPO y anti-PR3 y, cuando se puede, la biopsia del riñón u otro órgano afectado. La arteritis de células gigantes se basa en la clínica, la biopsia de la arteria temporal o la afectación de grandes vasos en la imagen. En la vasculitis por IgA del adulto no hay criterios internacionales.',
      laboratorio: 'ANCA anti-MPO y anti-PR3 por inmunoensayo específico, anticuerpos anti-MBG ante un síndrome pulmón-riñón, sedimento con hematíes dismórficos y cilindros, proteinuria, creatinina seriada, PCR y VSG, y hemograma.',
      imagen: 'Biopsia de la arteria temporal y angio-TC, angio-RM, PET con FDG o ecografía en las de vaso grande; biopsia renal o de otro órgano afectado en las de vaso pequeño.',
      dx_diferencial: 'Varias enfermedades no vasculíticas imitan una vasculitis de vaso pequeño, sobre todo cuando los ANCA son negativos: el lupus y otras enfermedades reumáticas sistémicas, las infecciones y las neoplasias. Ante una enfermedad refractaria, revisar si una infección la está imitando.',
      tx_medico: 'Todas las recomendaciones de vasculitis ANCA de la ACR son condicionales, y la decisión se comparte con el paciente. Se trata en centros con experiencia (diagnóstico rápido, rituximab, recambio plasmático, cuidados intensivos y hemodiálisis) y con varias especialidades: reumatología, nefrología, neumología y otorrinolaringología.',
      tx_farmacologico: 'Inducción según la gravedad y el tipo, con glucocorticoide y un fármaco ahorrador; mantenimiento tras la remisión para evitar las recaídas. En la vasculitis ANCA grave, rituximab mejor que ciclofosfamida; en la arteritis de células gigantes, glucocorticoide a dosis alta con tocilizumab; en Takayasu, glucocorticoide con un inmunosupresor no glucocorticoide.',
      criterios_uci: 'Enfermedad grave: hemorragia alveolar, glomerulonefritis rápidamente progresiva, vasculitis del SNC, mononeuritis múltiple, afectación cardíaca, isquemia mesentérica o de miembros; en las de vaso grande, pérdida visual, isquemia cerebral, cardíaca o de un miembro. Con hemorragia alveolar e hipoxemia, la mortalidad temprana es alta.',
      criterios_trasplante: 'En la vasculitis ANCA en remisión con enfermedad renal crónica estadio 5, se valora el trasplante renal: los resultados son similares a los de otras causas y la recurrencia en el injerto es rara.',
      seguimiento_ambulatorio: 'Vigilancia clínica de por vida (recomendación fuerte en la arteritis de células gigantes y en Takayasu). Las decisiones se toman por la clínica, no por los títulos de ANCA ni por los reactantes aislados. Cribado de la toxicidad del glucocorticoide, como la densitometría.',
      pronostico: 'Antes de los alquilantes, la supervivencia mediana de la GPA era de unos 5 meses. Hoy el pronóstico de la vasculitis ANCA depende sobre todo de la edad y de la función renal al diagnóstico, y el tratamiento mejora la supervivencia también en mayores de 75 años. La afectación cardíaca es la principal causa de muerte de la EGPA.',
      algoritmo: [
        'Sospecha: pulmón y riñón, cefalea con pérdida visual, pulsos ausentes',
        'ANCA MPO y PR3, anti-MBG, sedimento, creatinina, PCR',
        'Biopsia del órgano accesible, sin retrasar el tratamiento',
        '¿Amenaza la vida o un órgano? Grave o no grave',
        'Inducción con glucocorticoide y fármaco ahorrador',
        'Mantenimiento, profilaxis y vigilancia de por vida'
      ]
    },
    {
      nombre: 'Arteritis de células gigantes',
      color: '#5c3b7a',
      definicion: 'Vasculitis de vasos grandes y medianos con manifestaciones craneales (cefalea, dolor del cuero cabelludo, pérdida visual, claudicación mandibular) y extracraneales por afectación de grandes vasos (estenosis y aneurismas, con pulsos ausentes y claudicación de miembros).',
      fisiopatologia: 'Es una enfermedad focal y segmentaria de la arteria, por eso una biopsia corta puede no encontrarla. La afectación de los grandes vasos produce estenosis y aneurismas, y las lesiones pueden formar colaterales que mejoran el flujo distal.',
      epidemiologia: 'Más frecuente en personas de ascendencia del norte de Europa mayores de 50 años.',
      factores_riesgo: [
        'Edad de más de 50 años',
        'Ascendencia del norte de Europa'
      ],
      clinica: 'Craneal: cefalea, dolor del cuero cabelludo, claudicación mandibular y pérdida visual. Isquemia craneal: amaurosis fugaz, pérdida visual e ictus. Extracraneal: claudicación de miembros, pulsos ausentes, aneurismas. Pueden acompañarla síntomas de polimialgia reumática.',
      criterios_dx: 'El diagnóstico se basa en la clínica, las alteraciones de la biopsia de la arteria temporal y la afectación de grandes vasos en la imagen. La biopsia es la prueba preferida por la ACR sobre la ecografía y la RM craneales (condicional), aunque en centros entrenados la ecografía es una herramienta útil y complementaria. Si la biopsia es negativa, la imagen de los grandes vasos con la valoración clínica ayuda al diagnóstico.',
      laboratorio: 'VSG y PCR como parte de la valoración y del seguimiento. Una subida aislada de los reactantes, sin otros signos de actividad, no justifica escalar la inmunosupresión: se observa y se valora más a menudo.',
      imagen: 'Al diagnóstico, angio-RM o angio-TC de cuello, tórax, abdomen y pelvis para buscar afectación de grandes vasos (condicional), que sirve de base para comparar después. Ecografía y PET con FDG son alternativas cuando la biopsia es negativa.',
      complementarios: 'Biopsia de la arteria temporal: unilateral al principio, bilateral si los síntomas no se localizan o si la primera es negativa y se busca más evidencia; de más de 1 cm; dentro de las 2 semanas de empezar el glucocorticoide oral (los cambios pueden verse más tarde, así que una biopsia posterior todavía puede informar).',
      tx_medico: 'Vigilancia clínica a largo plazo en remisión aparente (recomendación fuerte), con anamnesis, exploración, laboratorio e imagen. Las intervenciones vasculares se deciden entre el cirujano vascular y el reumatólogo.',
      tx_farmacologico: 'Sin isquemia craneal: prednisona oral a dosis alta (1 mg/kg/día, hasta 80 mg) mejor que pulsos intravenosos y mejor que dosis moderada, en toma diaria y no en días alternos, con descenso en semanas a meses. Con amenaza visual: pulsos de metilprednisolona. Tocilizumab con glucocorticoide oral mejor que glucocorticoide solo; metotrexato o glucocorticoide solo son alternativas, y abatacept si fallan. Afectación extracraneal activa: añadir un inmunosupresor no glucocorticoide. Estenosis crítica carotídea o vertebral: aspirina. No usar estatinas para tratar la arteritis.',
      tx_intervencionista: 'Con isquemia de un miembro u órgano que empeora pese a la inmunosupresión, se escala la inmunosupresión antes que operar. La cirugía inmediata se reserva para el aneurisma aórtico con alto riesgo de rotura y el infarto tisular u orgánico inminente o progresivo. Si está activa, glucocorticoide a dosis alta alrededor del procedimiento.',
      seguimiento_ambulatorio: 'Vigilancia de por vida con síntomas, presión en las 4 extremidades y reactantes. Con afectación de grandes vasos, imagen periódica para detectar aneurismas y estenosis; sin ella, la imagen repetida puede no ser necesaria.',
      pronostico: 'La duración del glucocorticoide no está bien establecida y depende de la clínica, la toxicidad, las recaídas y las preferencias del paciente; algunos necesitan dosis bajas durante más tiempo para evitar los brotes.',
      algoritmo: [
        'Más de 50 años con cefalea nueva o claudicación mandibular',
        '¿Amenaza visual? Pulsos de metilprednisolona',
        'Sin isquemia craneal: prednisona oral a dosis alta',
        'Biopsia temporal unilateral, más de 1 cm, antes de 2 semanas',
        'Angio-TC o angio-RM de grandes vasos al diagnóstico',
        'Tocilizumab para ahorrar glucocorticoide'
      ]
    },
    {
      nombre: 'Pérdida visual e isquemia craneal en la arteritis de células gigantes',
      color: '#8c3a34',
      definicion: 'Manifestación grave de la arteritis de células gigantes: afectación visual y neurológica que incluye la amaurosis fugaz, la pérdida visual y el ictus.',
      clinica: 'Amaurosis fugaz, pérdida visual o ictus en una persona con sospecha o diagnóstico de arteritis de células gigantes; puede aparecer en el debut o en una recaída.',
      criterios_dx: 'Se define por la clínica: la isquemia craneal es la afectación visual y neurológica (amaurosis fugaz, pérdida visual, ictus), y la enfermedad con ella es grave porque amenaza un órgano.',
      laboratorio: 'Los reactantes ayudan, pero el tratamiento no espera al laboratorio ni a la biopsia cuando hay amenaza visual: la biopsia se obtiene dentro de las 2 semanas de empezar el glucocorticoide.',
      tx_medico: 'Es la situación con más riesgo de pérdida visual y también de toxicidad por glucocorticoide; la decisión de los pulsos se guía por la situación clínica y las preferencias del paciente.',
      tx_farmacologico: 'Debut con amenaza visual: pulsos de metilprednisolona (500 a 1000 mg/día de 3 a 5 días) mejor que prednisona oral a dosis alta (condicional; los estudios son contradictorios). Recaída con isquemia craneal: añadir un inmunosupresor no glucocorticoide y subir el glucocorticoide, mejor que subir solo el glucocorticoide; tocilizumab mejor que metotrexato. Estenosis crítica carotídea o vertebral: añadir aspirina.',
      criterios_uci: 'La pérdida visual, la isquemia cerebral, cardíaca o de un miembro hacen grave la enfermedad.',
      pronostico: 'Las recaídas de cualquier tipo con dosis moderadas o altas de glucocorticoide indican que difícilmente se podrá bajar a dosis bajas, y piden un fármaco ahorrador.',
      algoritmo: [
        'Amaurosis fugaz, pérdida visual o ictus',
        'Pulsos de metilprednisolona sin esperar la biopsia',
        'Biopsia temporal antes de 2 semanas',
        'Aspirina si hay estenosis crítica carotídea o vertebral',
        'En la recaída: tocilizumab y subir el glucocorticoide'
      ]
    },
    {
      nombre: 'Arteritis de Takayasu',
      color: '#3b5c7a',
      definicion: 'Inflamación granulomatosa de la aorta y sus ramas, más frecuente en mujeres jóvenes, que produce estenosis y aneurismas arteriales.',
      fisiopatologia: 'La inflamación granulomatosa de la pared lleva a estenosis y aneurismas, con claudicación y pulsos ausentes. Las lesiones pueden progresar sin actividad, por fibrosis de cicatrización tras un tratamiento eficaz, y a menudo se forman colaterales.',
      epidemiologia: 'Más frecuente en mujeres jóvenes.',
      factores_riesgo: [
        'Sexo femenino',
        'Edad joven'
      ],
      clinica: 'Síntomas generales, reactantes elevados, estenosis o aneurismas arteriales con claudicación de miembros y pulsos ausentes. Puede haber hipertensión renovascular por estenosis de la arteria renal y afectación coronaria o de los vasos craneales.',
      criterios_dx: 'La guía de manejo no da criterios diagnósticos ni de clasificación: describe la enfermedad sospechada como signos y síntomas que la sugieren y que no explica otra condición, y la activa como signos o síntomas nuevos, persistentes o que empeoran y no se deben a daño previo. La actividad se valora con la clínica, los reactantes y la imagen no invasiva de la pared.',
      laboratorio: 'Añadir los reactantes (VSG y PCR) a la vigilancia clínica (condicional): son un indicador imperfecto pero útil. En remisión clínica, una subida aislada no justifica escalar la inmunosupresión. El tocilizumab altera los reactantes y dificulta leer la actividad.',
      imagen: 'Angio-TC, angio-RM o PET con FDG mejor que el angiograma con catéter, porque muestran la inflamación de la pared y no solo la luz. Imagen no invasiva programada además de la clínica (por ejemplo, cada 3 a 6 meses o más, más a menudo al principio), porque los vasos cambian con la enfermedad clínicamente quieta. El angiograma con catéter queda para medir la presión central, planear una cirugía o si la imagen no invasiva no basta.',
      dx_diferencial: 'La progresión de una lesión conocida sin inflamación puede ser fibrosis de cicatrización y no actividad. Los hallazgos de pared en la imagen no son específicos de inflamación: se revisan con el radiólogo antes de cambiar el tratamiento.',
      tx_medico: 'Vigilancia clínica a largo plazo en remisión aparente (recomendación fuerte). Las intervenciones vasculares se deciden entre el cirujano vascular y el reumatólogo.',
      tx_farmacologico: 'Enfermedad activa grave: prednisona oral a dosis alta mejor que pulsos y mejor que dosis baja. Siempre con un inmunosupresor no glucocorticoide (metotrexato a menudo; también anti-TNF o azatioprina), mejor que glucocorticoide solo, y estos mejor que tocilizumab al principio. Refractaria al glucocorticoide: añadir un anti-TNF mejor que tocilizumab. No se recomienda abatacept. Tras 6 a 12 meses en remisión con glucocorticoide, retirarlo. Afectación crítica craneal o vertebrobasilar activa: aspirina u otro antiagregante. Inflamación en un territorio vascular nuevo en remisión clínica: tratar.',
      tx_intervencionista: 'Claudicación persistente sin actividad: no operar (se forman colaterales), salvo que limite mucho la vida diaria. Isquemia que empeora con inmunosupresión: escalar la inmunosupresión antes que operar, salvo afectación coronaria o infarto inminente. Hipertensión renovascular: tratamiento médico (antihipertensivo e inmunosupresión si está activa); intervenir si es refractaria o empeora la función renal. Estenosis craneal o cervical asintomática de un solo vaso: tratamiento médico. Operar con la enfermedad quieta cuando se pueda, con glucocorticoide a dosis alta si está activa.',
      seguimiento_ambulatorio: 'Clínica, reactantes e imagen no invasiva programada de por vida. Progresión asintomática de una lesión conocida sin inflamación: mantener el tratamiento; escalarlo si la progresión es rápida tras un periodo estable.',
      algoritmo: [
        'Mujer joven con síntomas generales y pulsos ausentes',
        'Angio-TC, angio-RM o PET: pared y luz',
        'Activa grave: prednisona oral a dosis alta',
        'Siempre con metotrexato, anti-TNF o azatioprina',
        'Refractaria: añadir anti-TNF',
        'Imagen programada y cirugía con la enfermedad quieta'
      ]
    },
    {
      nombre: 'Granulomatosis con poliangitis',
      color: '#7a5c3b',
      definicion: 'Vasculitis asociada a ANCA de vasos pequeños y medianos con inflamación granulomatosa necrosante además de la vasculitis. Se asocia sobre todo a ANCA citoplasmáticos y anti-PR3.',
      fisiopatologia: 'Inflamación granulomatosa necrosante con vasculitis, que destruye el tabique y las estructuras nasosinusales, forma nódulos pulmonares y masas (seudotumor orbitario, parótida, cerebro, pulmón) y causa la glomerulonefritis pauciinmune.',
      epidemiologia: 'En poblaciones europeas, prevalencia de 24 a 157 casos por millón, más alta en Suecia y el Reino Unido.',
      factores_riesgo: [
        'ANCA anti-PR3: más recaídas',
        'Afectación cardiovascular o pulmonar: más recaídas',
        'ANCA que se positivizan tras ser negativos: más recaídas'
      ],
      clinica: 'Lesiones nasosinusales destructivas, nódulos pulmonares y glomerulonefritis pauciinmune. Estenosis subglótica o endobronquial, deformidad del tabique o hundimiento del dorso nasal, masas orbitarias, parotídeas, cerebrales o pulmonares.',
      criterios_dx: 'Clínica compatible con ANCA anti-PR3 o anti-MPO por inmunoensayo específico y, cuando se pueda, biopsia: en la GPA, la biopsia renal llega a un rendimiento de 91,5%. Con clínica compatible y serología positiva, no se espera la biopsia para empezar el tratamiento.',
      laboratorio: 'ANCA anti-PR3 (o anti-MPO), creatinina, sedimento y proteinuria, PCR y hemograma; IgG antes del rituximab. Los títulos de ANCA no sirven para dosificar el tratamiento.',
      imagen: 'Biopsia del órgano afectado cuando se pueda: en la GPA, la renal tiene un rendimiento de hasta 91,5%, y da además pronóstico.',
      tx_medico: 'Lavados nasales y tratamientos nasales tópicos (antibiótico, lubricante, glucocorticoide) con un otorrinolaringólogo experto. Cirugía reconstructiva del tabique o del dorso nasal en remisión mantenida, si el paciente la desea.',
      tx_farmacologico: 'Grave: rituximab mejor que ciclofosfamida, con glucocorticoide a dosis reducida. No grave: metotrexato con glucocorticoide, mejor que ciclofosfamida, rituximab, glucocorticoide solo, azatioprina, micofenolato o trimetoprima-sulfametoxazol. Mantenimiento tras la remisión de la grave: rituximab mejor que metotrexato o azatioprina, y estos mejor que micofenolato o leflunomida. No añadir trimetoprima-sulfametoxazol para mantener la remisión. Estenosis subglótica o endobronquial inflamada y masas: inmunosupresión antes que cirugía.',
      tx_intervencionista: 'La dilatación con glucocorticoide intralesional se reserva para la estenosis antigua, fibrótica o que no responde, o junto con el tratamiento si el estrechamiento es crítico. La cirugía de descompresión de una masa, solo con urgencia (pérdida visual por compresión del nervio óptico).',
      dx_diferencial: 'Con ANCA negativos, el lupus y otras enfermedades reumáticas, las infecciones y las neoplasias pueden imitarla.',
      seguimiento_ambulatorio: 'Mantenimiento de al menos 18 meses y a menudo más, según las recaídas previas, los órganos afectados y el ANCA anti-PR3, que recae más. Revisión clínica con función renal, sedimento y reactantes.',
      pronostico: 'Antes de los alquilantes, la supervivencia mediana era de unos 5 meses. Es una enfermedad que tiende a recaer y que a menudo necesita varios ciclos de tratamiento.',
      algoritmo: [
        'Sinusitis destructiva, nódulos pulmonares, glomerulonefritis',
        'ANCA anti-PR3 y biopsia, sin retrasar el tratamiento',
        'Grave: rituximab y glucocorticoide a dosis reducida',
        'No grave: metotrexato con glucocorticoide',
        'Mantenimiento con rituximab al menos 18 meses',
        'Profilaxis de Pneumocystis con rituximab o ciclofosfamida'
      ]
    },
    {
      nombre: 'Poliangitis microscópica',
      color: '#3b7a6b',
      definicion: 'Vasculitis asociada a ANCA sin inflamación granulomatosa. Se asocia sobre todo a ANCA perinucleares y anti-MPO.',
      fisiopatologia: 'Vasculitis necrosante de vasos pequeños sin granulomas, con glomerulonefritis pauciinmune necrosante focal y segmentaria.',
      epidemiologia: 'Prevalencia de 0 a 66 casos por millón en Europa y de 86 en Japón.',
      factores_riesgo: [
        'Edad avanzada y función renal alterada al diagnóstico: peor supervivencia',
        'ANCA anti-MPO: menos recaídas que el anti-PR3'
      ],
      clinica: 'Glomerulonefritis pauciinmune rápidamente progresiva y hemorragia alveolar, que juntas forman el síndrome pulmón-riñón. Algunos se diagnostican con el filtrado aún normal, sobre todo si debutan con enfermedad extrarrenal.',
      criterios_dx: 'Clínica compatible con ANCA anti-MPO o anti-PR3 y, cuando se pueda, biopsia renal: glomerulonefritis necrosante pauciinmune. No esperar la biopsia para tratar a un paciente que se deteriora con serología positiva.',
      laboratorio: 'ANCA anti-MPO, anti-MBG, creatinina seriada, sedimento, proteinuria y PCR; IgG antes del rituximab.',
      imagen: 'Biopsia renal para el diagnóstico y el pronóstico: más de 50% de glomérulos normales es buen pronóstico y más de 50% esclerosados, malo.',
      tx_farmacologico: 'Grave: rituximab mejor que ciclofosfamida (ACR), con glucocorticoide a dosis reducida; con creatinina de más de 4 mg/dl, la KDIGO prefiere ciclofosfamida o considera rituximab con ciclofosfamida. Mantenimiento: rituximab o azatioprina con dosis baja de glucocorticoide (KDIGO 1C). Si sigue en diálisis a los 3 meses sin manifestaciones extrarrenales, retirar la inmunosupresión.',
      criterios_trasplante: 'Retrasar el trasplante renal hasta 6 meses o más de remisión clínica completa; la persistencia de ANCA no lo retrasa. La recurrencia en el injerto es de unos 0,02 a 0,03 por paciente y año.',
      seguimiento_ambulatorio: 'En la vasculitis con MPO en remisión completa tras rituximab, algunos expertos vigilan con ANCA seriados y tira reactiva en casa en lugar de dar mantenimiento, pero no hubo consenso en la KDIGO.',
      pronostico: 'La edad y la función renal al diagnóstico son los principales factores de supervivencia. La recuperación renal es posible aun con daño avanzado en la biopsia.',
      algoritmo: [
        'Glomerulonefritis rápidamente progresiva o hemorragia alveolar',
        'ANCA anti-MPO y anti-MBG el mismo día',
        'Inducción sin esperar la biopsia si se deteriora',
        'Creatinina de más de 4 mg/dl: ciclofosfamida (KDIGO)',
        'Mantenimiento con rituximab o azatioprina'
      ]
    },
    {
      nombre: 'Granulomatosis eosinofílica con poliangitis',
      color: '#6b7a3b',
      definicion: 'Vasculitis asociada a ANCA con infiltración tisular por eosinófilos además de la vasculitis. Asma, rinitis alérgica, eosinofilia periférica y tisular y vasculitis.',
      fisiopatologia: 'Tiene un componente asmático y alérgico y uno vasculítico que pueden responder de forma distinta al tratamiento; por eso el manejo se basa en los rasgos y la gravedad de cada paciente.',
      epidemiologia: 'Prevalencia de 2 a 38 casos por millón en poblaciones europeas. Solo 40% tiene ANCA detectables.',
      factores_riesgo: [
        'Miocardiopatía: principal factor independiente de muerte',
        'Afectación cardíaca: se asocia a ANCA negativos',
        'Five-Factor Score más alto: peor evolución'
      ],
      clinica: 'Asma, eosinofilia periférica y neuropatía periférica (mononeuritis múltiple). Rinitis y enfermedad nasosinusal. La afectación cardíaca es la principal causa de muerte.',
      criterios_dx: 'Asma, eosinofilia y manifestaciones de vasculitis, con ANCA solo en 40%. Al diagnóstico se pide ecocardiograma a todos, aunque no tengan síntomas cardíacos, y se valora la gravedad con el Five-Factor Score.',
      laboratorio: 'Eosinofilia, ANCA (positivos en 40%), creatinina y proteinuria (componentes del Five-Factor Score: proteinuria de más de 1 g/día, creatinina de más de 1,58 mg/dl) e IgE.',
      imagen: 'Ecocardiograma al diagnóstico en todos (condicional): identifica la afectación cardíaca, que cambia el tratamiento.',
      tx_medico: 'Maximizar el tratamiento inhalado del asma antes de aumentar la inmunosupresión sistémica, evitar alérgenos, y lavados y tratamientos nasales tópicos con el otorrinolaringólogo. Los antileucotrienos pueden mantenerse: no se demostró que causen la EGPA.',
      tx_farmacologico: 'Grave: pulsos o glucocorticoide oral a dosis alta con ciclofosfamida o rituximab, mejor que mepolizumab; ciclofosfamida con afectación cardíaca activa, y rituximab con ANCA positivos, glomerulonefritis o riesgo gonadal. No grave: mepolizumab (300 mg cada 4 semanas) con glucocorticoide; metotrexato, azatioprina o micofenolato con glucocorticoide mejor que glucocorticoide solo o que ciclofosfamida o rituximab. Mantenimiento tras la grave: metotrexato, azatioprina o micofenolato. Recaída no grave (asma o senos): añadir mepolizumab, también con IgE alta, mejor que omalizumab.',
      criterios_uci: 'Afectación cardíaca, del sistema nervioso central, digestiva o renal: son los componentes del Five-Factor Score y marcan la enfermedad grave.',
      seguimiento_ambulatorio: 'Muchos necesitan glucocorticoide a dosis baja para controlar el asma y la alergia: la dosis mínima eficaz. La duración se decide según la clínica.',
      pronostico: 'La miocardiopatía es el principal factor independiente de muerte. Más puntos en el Five-Factor Score, peor evolución. Puede ser monofásica, pero a menudo recae.',
      algoritmo: [
        'Asma con eosinofilia y mononeuritis o vasculitis',
        'ANCA (40%), Five-Factor Score y ecocardiograma',
        'Grave: ciclofosfamida o rituximab con glucocorticoide',
        'No grave: mepolizumab con glucocorticoide',
        'Mantenimiento con metotrexato, azatioprina o micofenolato'
      ]
    },
    {
      nombre: 'Vasculitis por IgA del adulto',
      color: '#7a6b3b',
      definicion: 'Vasculitis que se presenta con un exantema vasculítico típico y puede dar nefritis (nefritis de la vasculitis por IgA). La KDIGO la trata en el mismo capítulo que la nefropatía IgA.',
      clinica: 'Exantema vasculítico típico, con o sin nefritis. La nefritis y la glomerulonefritis rápidamente progresiva pueden acompañarse de afectación extrarrenal importante: pulmonar, digestiva y cutánea.',
      criterios_dx: 'A diferencia del niño, en el adulto no hay criterios diagnósticos internacionales; el diagnóstico clínico suele hacerse con los criterios descritos para el niño. Con un exantema típico, biopsia renal si hay nefritis persistente o significativa, glomerulonefritis rápidamente progresiva, proteinuria de más de 1 g/día o función renal alterada.',
      laboratorio: 'Sedimento, proteinuria y función renal. Buscar causas secundarias en todo adulto y cribar neoplasias con las pruebas adecuadas a la edad y el sexo.',
      tx_medico: 'Nefritis sin glomerulonefritis rápidamente progresiva: riesgo cardiovascular, dejar de fumar, peso y ejercicio, presión sistólica con objetivo de menos de 120 mm Hg, y ofrecer un ensayo clínico. Ninguna dieta específica cambia la evolución.',
      tx_farmacologico: 'No usar glucocorticoide para prevenir la nefritis en la vasculitis por IgA extrarrenal aislada (1B). IECA o ARA II a la dosis máxima tolerada si la proteinuria pasa de 0,5 g/día. Con alto riesgo de progresión pese al soporte, la inmunosupresión se discute riesgo por riesgo (más efectos adversos con filtrado de menos de 50); las semilunas no la indican por sí solas. Con glomerulonefritis rápidamente progresiva, se trata como la vasculitis ANCA.',
      criterios_uci: 'Glomerulonefritis rápidamente progresiva o afectación extrarrenal que amenaza la vida o un órgano; series no controladas describen el recambio plasmático añadido al glucocorticoide en esas complicaciones.',
      pronostico: 'En registros pequeños, la hipertensión no controlada y la proteinuria al diagnóstico, y la hipertensión y la proteinuria media en el seguimiento, predicen peor evolución renal. La clasificación de Oxford no está validada en la vasculitis por IgA.',
      algoritmo: [
        'Adulto con exantema vasculítico típico',
        'Sedimento, proteinuria y función renal',
        'Biopsia si hay proteinuria de más de 1 g/día o filtrado alterado',
        'Buscar causas secundarias y cribar neoplasias',
        'Soporte con IECA o ARA II; sin glucocorticoide preventivo',
        'Glomerulonefritis rápidamente progresiva: como la vasculitis ANCA'
      ]
    },
    {
      nombre: 'Glomerulonefritis pauciinmune y síndrome pulmón-riñón',
      color: '#8c3a34',
      definicion: 'Glomerulonefritis necrosante focal y segmentaria pauciinmune de la vasculitis ANCA, que puede presentarse con hemorragia alveolar como síndrome pulmón-riñón.',
      fisiopatologia: 'Inflamación necrosante de los capilares glomerulares con semilunas y poco depósito inmune; la caída del filtrado suele ser en días o semanas, aunque hay formas lentamente progresivas.',
      epidemiologia: 'La hemorragia pulmonar afecta a 10% de las vasculitis ANCA y aumenta el riesgo de muerte. 5% de los pacientes con ANCA tienen también anti-MBG, y 32% de los anti-MBG tienen ANCA.',
      clinica: 'Hematuria microscópica con hematíes dismórficos y cilindros hemáticos, proteinuria de 1 a 3 g/día y caída rápida del filtrado. La hemorragia alveolar puede causar hipoxemia.',
      criterios_dx: 'Un daño simultáneo de pulmón y riñón obliga a pensar en vasculitis y a pedir la serología el mismo día: los anti-MBG positivos indican enfermedad anti-MBG y recambio plasmático urgente sin esperar la biopsia; los ANCA positivos son compatibles con vasculitis ANCA. La biopsia renal es el patrón oro, pero con clínica compatible y ANCA anti-MPO o anti-PR3 no se espera para tratar.',
      laboratorio: 'ANCA anti-MPO y anti-PR3, anti-MBG, creatinina seriada, sedimento y proteinuria. Con hematuria y proteinuria persistentes (50% de los pacientes), la creatinina estable o en descenso guía la respuesta.',
      imagen: 'Biopsia renal al inicio y ante mala respuesta: más de 50% de glomérulos normales es buen pronóstico y más de 50% esclerosados, malo, pero la histología desfavorable no justifica negar la inducción.',
      tx_farmacologico: 'Glucocorticoide con rituximab o ciclofosfamida (KDIGO 1B); con creatinina de más de 4 mg/dl, la KDIGO prefiere ciclofosfamida o rituximab más 2 pulsos de ciclofosfamida. Glucocorticoide a dosis reducida (esquema del PEXIVAS). Ajustar la ciclofosfamida a la función renal y la edad.',
      tx_intervencionista: 'Recambio plasmático, donde las fuentes difieren. ACR: no de rutina en la glomerulonefritis activa (reduce probablemente la enfermedad renal terminal sin bajar la mortalidad y aumenta las infecciones graves; considerarlo si el riesgo renal es alto) ni en la hemorragia alveolar. KDIGO: considerarlo con creatinina de más de 5,7 mg/dl que requiere diálisis o sube rápido, y en la hemorragia alveolar difusa con hipoxemia. Las dos: añadirlo con anti-MBG positivos.',
      criterios_uci: 'Hemorragia alveolar con hipoxemia: mortalidad temprana alta, considerar recambio plasmático (KDIGO) y evitar la leucopenia y el exceso de glucocorticoide en la UCI, donde el riesgo de infección y muerte es mayor. Sin hipoxemia, la hemorragia alveolar tiene pronóstico benigno y responde al controlar la enfermedad.',
      criterios_trasplante: 'Si sigue en diálisis a los 3 meses sin manifestaciones extrarrenales, retirar la inmunosupresión. En remisión con enfermedad renal estadio 5, valorar el trasplante tras 6 meses o más de remisión completa.',
      pronostico: 'La histología predice la evolución renal a largo plazo, pero la recuperación es posible aun con daño avanzado. La proteinuria persistente puede ser actividad o daño crónico.',
      algoritmo: [
        'Pulmón y riñón a la vez: ANCA y anti-MBG el mismo día',
        'Anti-MBG positivo: recambio plasmático urgente',
        'ANCA positivo: inducción sin esperar la biopsia',
        'Creatinina de más de 4: ciclofosfamida (KDIGO)',
        'Recambio plasmático: las fuentes difieren',
        'En diálisis a los 3 meses sin extrarrenal: retirar'
      ]
    },
    {
      nombre: 'Recaída y enfermedad refractaria',
      color: '#5c5c7a',
      definicion: 'Recaída: vuelta de la enfermedad activa tras un periodo de remisión. Refractaria: enfermedad activa que persiste pese a un ciclo adecuado de inmunosupresión. Remisión: ausencia de signos o síntomas atribuidos a la vasculitis, con o sin tratamiento.',
      factores_riesgo: [
        'ANCA anti-PR3 frente a anti-MPO',
        'Afectación cardiovascular o pulmonar',
        'ANCA persistentes tras la inducción',
        'Paso de ANCA negativos a positivos'
      ],
      clinica: 'Signos o síntomas nuevos, persistentes o que empeoran, atribuidos a la vasculitis y no a daño previo. La reaparición de hematuria tras haber desaparecido puede indicar recaída renal.',
      criterios_dx: 'La recaída es clínica: se define por la vuelta de la enfermedad activa, no por los títulos. La persistencia, la subida o la positivización de los ANCA predicen poco la recaída y no deben guiar el tratamiento, aunque la positivización pide revisiones más frecuentes.',
      laboratorio: 'ANCA, creatinina, sedimento y PCR para la valoración clínica, sin dosificar el tratamiento por los títulos. En la arteritis de células gigantes y en Takayasu, una subida aislada de los reactantes se observa sin escalar.',
      dx_diferencial: 'Antes de llamarla refractaria: intolerancia, falta de adherencia, comorbilidad, una causa secundaria (neoplasia, fármacos, infección) y la infección que imita la vasculitis. La progresión renal puede ser daño crónico y no actividad; la biopsia renal lo aclara.',
      tx_farmacologico: 'Vasculitis ANCA, recaída grave sin rituximab de mantenimiento: rituximab mejor que ciclofosfamida; recaída grave con rituximab de mantenimiento: pasar a ciclofosfamida. Refractaria: cambiar al otro fármaco antes que combinarlos, e inmunoglobulina intravenosa (2 g/kg) como puente. Al repetir ciclofosfamida, contar la dosis acumulada: más de 36 g se asocia a neoplasias. EGPA: recaída grave tras ciclofosfamida o tras rituximab, rituximab; recaída no grave, añadir mepolizumab. Arteritis de células gigantes con dosis moderadas o altas: añadir un fármaco ahorrador; recaída con isquemia craneal, tocilizumab y subir el glucocorticoide; recaída de polimialgia, subir solo el glucocorticoide.',
      tx_intervencionista: 'En la vasculitis ANCA refractaria puede considerarse el recambio plasmático (KDIGO).',
      pronostico: 'Las recaídas responden a la inmunosupresión como el debut; con rituximab en la vasculitis ANCA recurrente, la remisión supera 90% a los 4 meses.',
      algoritmo: [
        '¿Es actividad o daño previo?',
        'Descartar infección, fármacos, neoplasia y mala adherencia',
        'Decidir por la clínica, no por los ANCA',
        'Recaída grave: reinducir, preferentemente con rituximab',
        'Refractaria: cambiar al otro fármaco, no combinarlos'
      ]
    },
    {
      nombre: 'Infecciones y toxicidad del tratamiento',
      color: '#3b6b7a',
      definicion: 'Complicaciones de la inmunosupresión de las vasculitis: neumonía por Pneumocystis jirovecii, hipogammaglobulinemia con infecciones, toxicidad acumulada del glucocorticoide y de la ciclofosfamida, y la enfermedad tromboembólica venosa asociada a la vasculitis ANCA.',
      fisiopatologia: 'El glucocorticoide es el principal contribuyente a los efectos adversos; la ciclofosfamida causa neutropenia, daño vesical, infertilidad y, en ciclos repetidos, neoplasias; el rituximab puede producir inmunodeficiencia secundaria. La vasculitis ANCA activa aumenta el riesgo de trombosis venosa y embolia pulmonar.',
      factores_riesgo: [
        'Rituximab o ciclofosfamida',
        'Glucocorticoide de más de 20 mg/día con metotrexato, azatioprina o micofenolato',
        'IgG de menos de 3 g/l antes del rituximab',
        'Dosis acumulada de ciclofosfamida de más de 36 g',
        'Pulsos de glucocorticoide, sobre todo en mayores'
      ],
      criterios_dx: 'Hipogammaglobulinemia con relevancia clínica: IgG baja (por ejemplo, de menos de 3 g/l) con infecciones graves recurrentes, o sin ellas pero con mala respuesta a las vacunas. Una trombosis venosa con enfermedad activa y sin otros factores es un evento provocado por un factor transitorio.',
      laboratorio: 'IgG antes del rituximab y cada 6 meses. Hemograma frecuente con ciclofosfamida, sobre todo por la leucopenia.',
      tx_farmacologico: 'Profilaxis de Pneumocystis con trimetoprima-sulfametoxazol a dosis baja durante la ciclofosfamida y hasta 6 meses después del rituximab (o más con rituximab repetido, enfermedad pulmonar estructural o inmunosupresión continua), también en la EGPA; considerarla con más de 20 mg/día de glucocorticoide junto con otro inmunosupresor. Vigilar la interacción con el metotrexato a dosis de 800/160 mg cada 12 h. Hipogammaglobulinemia con infecciones graves recurrentes: inmunoglobulina de reposición, 400 a 800 mg/kg al mes, con el alergólogo o inmunólogo. Trombosis venosa: la duración óptima del anticoagulante no se conoce; puede bastar un tratamiento corto si la enfermedad se controla.',
      tx_medico: 'Reducir el glucocorticoide: dosis reducida en la vasculitis ANCA grave y fármacos ahorradores en todas. Cribar la toxicidad del glucocorticoide, como la osteoporosis con densitometría.',
      seguimiento_ambulatorio: 'IgG cada 6 meses con rituximab; hemograma con ciclofosfamida; densitometría con glucocorticoide prolongado; dosis acumulada de ciclofosfamida antes de cada nuevo ciclo.',
      algoritmo: [
        'Rituximab o ciclofosfamida: profilaxis de Pneumocystis',
        'IgG basal y cada 6 meses con rituximab',
        'IgG baja e infecciones graves: inmunoglobulina',
        'Contar la ciclofosfamida acumulada',
        'Densitometría y glucocorticoide a la dosis mínima'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Las vasculitis llegan al hospital por una manifestación grave (hemorragia alveolar, glomerulonefritis rápidamente progresiva, pérdida visual, isquemia de un órgano), por una recaída o por una infección del tratamiento. El seguimiento es de por vida y se decide por la clínica.',
    parametros: [
      'Gravedad: ¿amenaza la vida o un órgano?',
      'Creatinina, sedimento y proteinuria seriados',
      'Saturación y hemorragia alveolar en la vasculitis de vaso pequeño',
      'Síntomas visuales y neurológicos en la arteritis de células gigantes',
      'Presión en las 4 extremidades y pulsos en el vaso grande',
      'IgG, hemograma y signos de infección con el tratamiento'
    ],
    criterios_uci_general: 'Hemorragia alveolar con hipoxemia, glomerulonefritis que requiere diálisis, vasculitis del SNC, isquemia mesentérica o de miembros, afectación cardíaca y pérdida visual. En la UCI, minimizar el glucocorticoide y evitar la leucopenia.',
    criterios_tips_general: 'Síndrome pulmón-riñón: ANCA y anti-MBG el mismo día, y recambio plasmático urgente si es anti-MBG. Amenaza visual: pulsos sin esperar la biopsia. Recambio plasmático en la vasculitis ANCA: la ACR y la KDIGO difieren.',
    criterios_trasplante_general: 'Vasculitis ANCA en remisión con enfermedad renal estadio 5: trasplante tras 6 meses o más de remisión completa; los ANCA persistentes no lo retrasan.',
    prevencion: 'Lo que se previene son las recaídas y la toxicidad: mantenimiento tras la inducción, profilaxis de Pneumocystis, IgG con rituximab, dosis mínima de glucocorticoide y cribado de la osteoporosis. Y la ceguera: tratar la amenaza visual en cuanto se sospecha.'
  }
};

export const compCites = {
  'Vasculitis sistémicas': {
    definicion: [1, 2, 3], fisiopatologia: [1, 2, 3], epidemiologia: [1, 2], factores_riesgo: [2, 3], clinica: [2, 3],
    criterios_dx: [2, 3], laboratorio: [3], imagen: [2, 3], dx_diferencial: [1, 3], tx_medico: [1, 3],
    tx_farmacologico: [1, 2], criterios_uci: [1, 2, 3], criterios_trasplante: [1], seguimiento_ambulatorio: [1, 2],
    pronostico: [1, 3]
  },
  'Arteritis de células gigantes': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2],
    laboratorio: [2], imagen: [2], complementarios: [2], tx_medico: [2], tx_farmacologico: [2],
    tx_intervencionista: [2], seguimiento_ambulatorio: [2], pronostico: [2]
  },
  'Pérdida visual e isquemia craneal en la arteritis de células gigantes': {
    definicion: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2],
    criterios_uci: [2], pronostico: [2]
  },
  'Arteritis de Takayasu': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2],
    laboratorio: [2], imagen: [2], dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [2],
    tx_intervencionista: [2], seguimiento_ambulatorio: [2]
  },
  'Granulomatosis con poliangitis': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [3], clinica: [1], criterios_dx: [3],
    laboratorio: [1, 3], imagen: [3], tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1],
    dx_diferencial: [3], seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Poliangitis microscópica': {
    definicion: [1], fisiopatologia: [1, 3], epidemiologia: [1], factores_riesgo: [3], clinica: [1, 3], criterios_dx: [3],
    laboratorio: [3], imagen: [3], tx_farmacologico: [1, 3], criterios_trasplante: [3], seguimiento_ambulatorio: [3],
    pronostico: [3]
  },
  'Granulomatosis eosinofílica con poliangitis': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1],
    laboratorio: [1], imagen: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1],
    seguimiento_ambulatorio: [1], pronostico: [1]
  },
  'Vasculitis por IgA del adulto': {
    definicion: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], tx_medico: [3], tx_farmacologico: [3],
    criterios_uci: [3], pronostico: [3]
  },
  'Glomerulonefritis pauciinmune y síndrome pulmón-riñón': {
    definicion: [3], fisiopatologia: [3], epidemiologia: [3], clinica: [3], criterios_dx: [3], laboratorio: [3],
    imagen: [3], tx_farmacologico: [1, 3], tx_intervencionista: [1, 3], criterios_uci: [3], criterios_trasplante: [3],
    pronostico: [3]
  },
  'Recaída y enfermedad refractaria': {
    definicion: [1, 2], factores_riesgo: [3], clinica: [1, 3], criterios_dx: [1, 3], laboratorio: [1, 2],
    dx_diferencial: [3], tx_farmacologico: [1, 2, 3], tx_intervencionista: [3], pronostico: [3]
  },
  'Infecciones y toxicidad del tratamiento': {
    definicion: [1, 3], fisiopatologia: [1, 3], factores_riesgo: [1, 3], criterios_dx: [1], laboratorio: [3],
    tx_farmacologico: [1, 3], tx_medico: [1], seguimiento_ambulatorio: [1, 3]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar ante una posible vasculitis';
export const estigmas = [
  { s: 'Cefalea nueva con dolor del cuero cabelludo y claudicación mandibular en una persona de más de 50 años', p: 'Arteritis de células gigantes', desc: 'Biopsia temporal de más de 1 cm dentro de 2 semanas del glucocorticoide; angio-TC o angio-RM de grandes vasos.' },
  { s: 'Amaurosis fugaz o pérdida visual con sospecha de arteritis de células gigantes', p: 'Isquemia craneal', desc: 'Pulsos de metilprednisolona sin esperar la biopsia; aspirina si hay estenosis crítica carotídea o vertebral.' },
  { s: 'Pulsos ausentes y claudicación de un brazo en una mujer joven con síntomas generales', p: 'Arteritis de Takayasu', desc: 'Angio-TC, angio-RM o PET; glucocorticoide con un inmunosupresor no glucocorticoide.' },
  { s: 'Hemorragia alveolar con hipoxemia y hematuria con cilindros hemáticos', p: 'Síndrome pulmón-riñón', desc: 'ANCA y anti-MBG el mismo día; recambio plasmático urgente si es anti-MBG.' },
  { s: 'Defecto del tabique nasal o hundimiento del dorso nasal', p: 'Granulomatosis con poliangitis', desc: 'ANCA anti-PR3; cirugía reconstructiva solo en remisión mantenida.' },
  { s: 'Estridor por estenosis subglótica', p: 'Granulomatosis con poliangitis', desc: 'Si está inflamada, inmunosupresión antes que dilatación; la dilatación con glucocorticoide intralesional, para la fibrótica.' },
  { s: 'Asma con eosinofilia y mononeuritis múltiple', p: 'EGPA con mononeuritis múltiple', desc: 'Enfermedad grave: ecocardiograma y ciclofosfamida o rituximab con glucocorticoide.' },
  { s: 'Exantema vasculítico típico en un adulto con proteinuria', p: 'Vasculitis por IgA del adulto', desc: 'Biopsia renal con proteinuria de más de 1 g/día o filtrado alterado; buscar causas secundarias y neoplasias.' }
];

export const escalaRefs = {
  'Gravedad e inducción en la vasculitis ANCA (calculadora disponible)': [1, 3],
  'Five-Factor Score de 1996 (calculadora disponible)': [1],
  'Arteritis de células gigantes: biopsia y tratamiento inicial (calculadora disponible)': [2],
  'Dosis de las guías ACR/VF': [1, 2],
  'Recambio plasmático en la vasculitis ANCA': [1, 3],
  'Vasculitis por IgA del adulto: cuándo biopsiar': [3]
};

export const escalaCalc = {
  'Gravedad e inducción en la vasculitis ANCA (calculadora disponible)': 'induccionAnca',
  'Five-Factor Score de 1996 (calculadora disponible)': 'fiveFactorScore',
  'Arteritis de células gigantes: biopsia y tratamiento inicial (calculadora disponible)': 'arteritisCelulasGigantes'
};

export const compGroups = [
  { title: 'La enfermedad', items: ['Vasculitis sistémicas'] },
  { title: 'Vaso grande', items: ['Arteritis de células gigantes', 'Pérdida visual e isquemia craneal en la arteritis de células gigantes', 'Arteritis de Takayasu'] },
  { title: 'Vaso pequeño asociadas a ANCA', items: ['Granulomatosis con poliangitis', 'Poliangitis microscópica', 'Granulomatosis eosinofílica con poliangitis'] },
  { title: 'Vasculitis por IgA', items: ['Vasculitis por IgA del adulto'] },
  { title: 'Complicaciones', items: ['Glomerulonefritis pauciinmune y síndrome pulmón-riñón', 'Recaída y enfermedad refractaria', 'Infecciones y toxicidad del tratamiento'] }
];

export const complicacionesIntro = 'Las fichas van por el tamaño del vaso. La primera es la vasculitis sistémica en general. Siguen las de vaso grande (la arteritis de células gigantes, con su complicación más temida, y Takayasu), las tres asociadas a ANCA y la vasculitis por IgA del adulto. Las TRES últimas atraviesan las enfermedades: el síndrome pulmón-riñón, la recaída y la toxicidad del tratamiento. Los criterios de clasificación ACR/EULAR 2022 no están: ninguna fuente abierta los reproduce. La arteritis de células gigantes como causa de cefalea secundaria está también en el tema de cefaleas.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Enfermedad grave y urgencias',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Riñón: diálisis y trasplante',
  monitorizacionTitulo: 'El seguimiento de por vida',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Ninguna vasculitis se diagnostica con un solo dato: se junta la clínica con la serología (ANCA anti-MPO y anti-PR3, anti-MBG), la imagen y, cuando se puede, la biopsia. La pregunta que decide el tratamiento es si la enfermedad amenaza la vida o un órgano, y en las urgencias (síndrome pulmón-riñón, amenaza visual) se trata sin esperar la biopsia.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y tratamiento' },
  { id: 'complicaciones', label: 'Enfermedades y complicaciones' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'VASCULITIS SISTÉMICAS', color: '#7a3b5c', target: 'definicion' },
  branches: [
    { title: 'Vaso grande', sub: 'Células gigantes y Takayasu', color: '#5c3b7a', target: 'complicaciones', leaves: [
      { title: 'Amenaza visual', sub: 'Pulsos sin esperar la biopsia', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Ahorrar glucocorticoide', sub: 'Tocilizumab; en Takayasu, metotrexato o anti-TNF', color: '#3f6b52', target: 'clasificacion' }
    ] },
    { title: 'Vaso pequeño ANCA', sub: 'GPA, MPA y EGPA', color: '#7a5c3b', target: 'complicaciones', leaves: [
      { title: 'Grave', sub: 'Rituximab o ciclofosfamida', color: '#8c3a34', target: 'clasificacion' },
      { title: 'No grave', sub: 'Metotrexato; en la EGPA, mepolizumab', color: '#8a6a2e', target: 'clasificacion' }
    ] },
    { title: 'Vasculitis por IgA', sub: 'Biopsia si hay nefritis significativa', color: '#7a6b3b', target: 'complicaciones' },
    { title: 'Pulmón y riñón', sub: 'ANCA y anti-MBG el mismo día', color: '#8c3a34', target: 'complicaciones' },
    { title: 'Mantenimiento', sub: 'Rituximab o azatioprina, 18 meses o más', color: '#3b6b7a', target: 'seguimiento' }
  ]
};

export const diagCites = { laboratorio: [1, 2, 3], no_invasivos: [1, 2], imagen: [1, 2, 3] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2, 3];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
