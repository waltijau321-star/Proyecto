// topics/arritmias/content.js - Taquiarritmias, bradiarritmias y dispositivos. Sexto tema del bloque
// II (Sistema Cardiovascular), segun .claude/cardiovascular-fuentes.md. Cubre dos items del temario:
// "Taquiarritmias y bradiarritmias sintomaticas" y "Marcapasos y desfibriladores".
//
// FUENTES (indices de compCites, base 1):
//   [1] ESC 2021 de estimulacion cardiaca y resincronizacion (Glikson, Nielsen), en Bibliografia/I.
//       Sistema Cardiovascular/Arritmias y electrofisiologia/. Version anticipada del articulo
//       ("European Heart Journal (2021) 00, 1-94", doi 10.1093/eurheartj/ehab364).
//   [2] ESC 2022 de arritmias ventriculares y prevencion de la muerte subita (Zeppenfeld,
//       Tfelt-Hansen), misma carpeta. Eur Heart J 2022;43:3997-4126.
//   [3] AHA 2025, Parte 9: soporte vital avanzado del adulto (Wigginton), en Bibliografia/II.
//       Neumologia y Medicina Critica/Choque, sepsis y soporte vital/. Es la fuente de la bradicardia y
//       la taquicardia CON PULSO (Figuras 6 y 8, leidas como imagen), que el plan de fuentes daba por
//       huerfanas. `soporte-vital-avanzado` ya la cita, pero solo para la parada.
//   Las tres dicen "for personal and educational use only" (ESC) o nada sobre mineria; ninguna trae
//   la clausula de mineria de texto ni de IA (comprobado el 4 dic 2026; en la AHA, el unico "mining"
//   del texto es "determining").
//
// PASAJES QUE SOSTIENEN LAS CITAS MAS DELICADAS (frase de la fuente):
//   - Atropina: Figura 8 de la AHA, "First dose: 1 mg bolus. Repeat every 3-5 minutes. Maximum total
//     dose: 3 mg"; dopamina "5-20 mcg/kg per minute"; adrenalina "2-10 mcg per minute infusion".
//   - Adenosina: Figura 6 de la AHA, "First dose: 6 mg rapid IV push; follow with NS flush. Second
//     dose: 12 mg if required"; procainamida "20-50 mg/min ... maximum dose 17 mg/kg"; amiodarona
//     "150 mg over 10 minutes ... maintenance infusion of 1 mg/min for first 6 hours".
//   - FA preexcitada, AHA: "digoxin, nondihydropyridine calcium channel antagonists, b-adrenergic
//     blockers, and IV amiodarone should not be administered" (3: Harm).
//   - Magnesio en la torsade: la ESC 2022 lo recomienda (I C, Tabla 9) y la AHA 2025 lo deja en "may be
//     considered" (2b C-LD). El tema da las dos clases y no elige.
//   - Tormenta electrica, ESC 2022 3.1: "VA that occurs 3 or more times within 24 h (separated by at
//     least 5 min), each requiring termination by an intervention".
//   - QT largo, Tabla 41: "QTc >=480 ms in repeated 12-lead ECGs ... or LQTS diagnostic score >3";
//     puntuacion modificada de la Tabla 10, leida como imagen.
//   - Brugada tipo 1, 7.2.4: "J point elevation of >=2 mm [0,2 mV] with coved ST elevation and T wave
//     inversion in at least one right precordial ECG lead, V1 or V2, positioned in the second, third
//     or fourth intercostal spaces".
//   - Incompetencia cronotropica, ESC 2021 4.3.2: "failure to reach 80% of the expected heart rate
//     reserve", reserva = (220 - edad) - frecuencia en reposo.
//   - Hematoma de la bolsa: la Tabla 12 de la ESC 2021 dice 2,1-5,3% y el texto de 10.2.2 dice
//     2,1-9,5%. El tema no da la cifra.
//
// LO QUE NO SE ESCRIBE PORQUE NO HAY FUENTE EN EL REPO:
//   - El tratamiento CRONICO de la taquicardia supraventricular (ablacion de la reentrada nodal,
//     farmacos de mantenimiento): la ESC 2019 de TSV no esta. Solo se escribe el manejo agudo (AHA) y
//     lo que la ESC 2022 resume del Wolff-Parkinson-White.
//   - Formulas de correccion del QT (Bazett, Fridericia): ninguna de las tres fuentes las da, asi que
//     no hay calculadora de QTc.
//   - La tabla de modos de estimulacion y las definiciones de los trastornos de conduccion: estan en el
//     suplemento de la ESC 2021 (Tablas S1 y S2), que no esta en el repo.
//
// JERARQUIA DE LAS FICHAS, segun el esquema universal de enfermedad: las DOCE primeras son las
// arritmias, su manejo y los dispositivos (campos completos); las TRES ultimas son complicaciones, y su
// `definicion` arranca diciendo de que fichas dependen. Se enlaza en vez de repetir: la parada y la
// energia de la descarga en `soporte-vital-avanzado`, la FA y el flutter en `fibrilacion-auricular`,
// el DAI de prevencion primaria y la resincronizacion en la insuficiencia cardiaca en
// `insuficiencia-cardiaca`, las arritmias de cada miocardiopatia en `miocardiopatias` y el portador
// de dispositivo ante la cirugia en `valoracion-preoperatoria`.

export const meta = {
  id: 'arritmias',
  titulo: 'Arritmias y Dispositivos',
  subtitulo: 'Medicina Interna',
  accent: '#2f5d62'
};

export const definicionText = `<p style="margin:0 0 14px;">Una arritmia se trata primero por lo que le hace al paciente y después por su nombre. La pregunta que abre todo es la misma con bradicardia o con taquicardia: <strong>¿hay compromiso cardiopulmonar?</strong> Hipotensión, alteración aguda del estado mental, signos de choque, dolor torácico isquémico o insuficiencia cardiaca aguda. Si lo hay y la arritmia es la causa, se actúa sin esperar al diagnóstico fino: atropina y estimulación en la bradicardia, cardioversión sincronizada en la taquicardia.</p>
<p style="margin:0 0 14px;">Con el paciente estable, el electrocardiograma ordena el resto. En la <strong>bradicardia</strong>, si es disfunción sinusal o bloqueo auriculoventricular, y si hay una causa reversible (fármacos, isquemia, potasio, tiroides). En la <strong>taquicardia</strong>, si el QRS es estrecho o ancho (0,12 s o más) y si es regular: la de QRS estrecho regular cede con maniobras vagales o adenosina; la de QRS ancho se trata como ventricular mientras no se demuestre otra cosa, porque la mayoría asienta sobre una cardiopatía estructural.</p>
<p style="margin:0;">Los <strong>dispositivos</strong> cierran el tema. El marcapasos trata la bradicardia sintomática o de riesgo; el desfibrilador automático implantable (DAI) previene la muerte súbita en quien ya sobrevivió a una arritmia ventricular o tiene un riesgo alto de sufrirla. Los dos tienen indicaciones precisas, modos que se eligen y complicaciones que conviene conocer.</p>`;

// Pasajes leidos el 22 dic 2026. Inestabilidad: Wigginton 2025, p. 29 y 37; QRS ancho y estrecho, p. 25 y 28. Causas reversibles de bradicardia: Glikson 2021, p. 15. DAI: Zeppenfeld 2022, p. 42.
export const definicionCite = [1, 2, 3];

export const bibliografia = [
  'Glikson M, Nielsen JC, Kronborg MB, Michowitz Y, Auricchio A, Barbash IM, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Developed by the Task Force on cardiac pacing and cardiac resynchronization therapy of the European Society of Cardiology (ESC). Eur Heart J. 2021;00:1-94. doi:10.1093/eurheartj/ehab364.',
  'Zeppenfeld K, Tfelt-Hansen J, de Riva M, Winkel BG, Behr ER, Blom NA, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. Developed by the task force for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death of the European Society of Cardiology (ESC). Eur Heart J. 2022;43:3997-4126. doi:10.1093/eurheartj/ehac262.',
  'Wigginton JG, Agarwal S, Bartos JA, et al. Part 9: Adult Advanced Life Support: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(suppl 2):S538-S577. doi:10.1161/CIR.0000000000001376.'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Arritmia con el paciente estable',
      tituloB: 'Arritmia con compromiso cardiopulmonar',
      compensada: 'La bradicardia sintomática da mareo, fatiga, intolerancia al esfuerzo o síncope; la taquicardia, palpitaciones. En el estable hay tiempo para un ECG de 12 derivaciones, un acceso venoso y un diagnóstico preciso, y ese ECG de la arritmia es el documento más valioso de todo el estudio. En el anciano, la fatiga y la intolerancia al esfuerzo de un bloqueo se subestiman a menudo.',
      descompensada: 'Hipotensión, alteración aguda del estado mental, signos de choque, dolor torácico isquémico o insuficiencia cardiaca aguda. Antes de tratar la arritmia hay que decidir si es la causa de la inestabilidad o su consecuencia: una taquicardia sinusal en una sepsis no se cardiovierte. Si es la causa, el tratamiento es eléctrico o, en la bradicardia, atropina y estimulación.'
    },
    laboratorio: [
      { prueba: 'Potasio, magnesio y calcio', utilidad: 'La hipopotasemia y la hipomagnesemia favorecen la torsade de pointes; la hiperpotasemia causa bradicardia y puede ensanchar el QRS. Se corrigen en toda arritmia ventricular (I C).' },
      { prueba: 'Función tiroidea, gasometría y digoxinemia', utilidad: 'Causas reversibles de bradicardia que se buscan cuando la clínica las sugiere, junto con la serología de Lyme (I C).' },
      { prueba: 'Troponina', utilidad: 'La isquemia aguda es causa frecuente de TV polimórfica sin QT largo y del bloqueo auriculoventricular del infarto.' },
      { prueba: 'Hemograma, coagulación, creatinina y electrólitos', utilidad: 'Estudio previo al implante de un marcapasos.' },
      { prueba: 'Estudio genético', utilidad: 'En la canalopatía con diagnóstico clínico (QT largo, Brugada, TV polimórfica catecolaminérgica) y en la miocardiopatía dilatada con trastorno de conducción antes de los 50 años (I B o I C).' }
    ],
    no_invasivos: [
      { metodo: 'ECG de 12 derivaciones', interpretacion: 'Registrar la arritmia en 12 derivaciones siempre que se pueda (I C): QRS estrecho o ancho, regular o irregular, monomorfo o polimorfo, y el QT en ritmo sinusal. En la bradicardia, el grado del bloqueo y la anchura del QRS.', cutoff: 'QRS ancho: 0,12 s o más' },
      { metodo: 'Holter y monitorización ambulatoria', interpretacion: 'Correlacionar los síntomas con el ritmo en la sospecha de bradicardia (I C). Holter de 24 h o más ante una TV no sostenida hallada por casualidad (IIa C); también mide la carga de extrasístoles.', cutoff: 'Carga de extrasístoles de más del 10%: vigilar la función' },
      { metodo: 'Holter implantable', interpretacion: 'Síncope u otros síntomas infrecuentes (menos de una vez al mes) sin causa tras un estudio completo (I A); en el Brugada con síncope inexplicado (IIa C).', cutoff: 'Síntomas menos de una vez al mes' },
      { metodo: 'Prueba de esfuerzo', interpretacion: 'Síntomas durante o justo después del esfuerzo (I C), incompetencia cronotrópica (IIa B) y bloqueo de nivel incierto, que puede desenmascarar uno infranodal (IIb C). Es la prueba diagnóstica de la TV polimórfica catecolaminérgica.', cutoff: 'Incompetencia cronotrópica: menos del 80% de la reserva' },
      { metodo: 'Estudio electrofisiológico', interpretacion: 'Síncope con bloqueo bifascicular sin diagnóstico tras el estudio no invasivo (IIa B); síncope inexplicado tras un infarto (I C). En el bifascicular, un HV de 70 ms o más indica marcapasos.', cutoff: 'HV de 70 ms o más' }
    ],
    imagen: [
      { modalidad: 'Ecocardiograma', hallazgos: 'Primera prueba ante toda arritmia ventricular nueva (I C) y en la bradicardia sintomática: cardiopatía estructural, FEVI y causas reversibles. La FEVI decide el DAI y la resincronización.' },
      { modalidad: 'Resonancia cardiaca con realce tardío', hallazgos: 'Si tras la valoración inicial se sospecha una cardiopatía estructural distinta de la coronaria (IIa B), en las extrasístoles de presentación atípica aunque el ecocardiograma sea normal (IIa C) y en la miocardiopatía dilatada para estratificar el riesgo de muerte súbita (IIa B).' },
      { modalidad: 'Coronariografía', hallazgos: 'Urgente en el superviviente de una parada con IAMCEST, o con inestabilidad eléctrica e isquemia sospechada (I C); ante una TV monomórfica que sugiere cardiopatía coronaria.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Las escalas de este tema contestan preguntas distintas. <strong>¿Hay que actuar ya?</strong>: el compromiso cardiopulmonar de las Figuras 6 y 8 de la AHA. <strong>¿Qué es?</strong>: las definiciones de la ESC 2022 para las arritmias ventriculares, los grados del bloqueo, la puntuación del QT largo y el patrón de Brugada. <strong>¿Necesita un dispositivo?</strong>: la indicación de marcapasos de la ESC 2021 y las del DAI de la ESC 2022. Y <strong>¿qué se da y a qué dosis?</strong>: las calculadoras de la bradicardia y la taquicardia con pulso.',
    escalas: [
      { nombre: 'Compromiso cardiopulmonar en la arritmia con pulso', componentes: 'Hipotensión, alteración aguda del estado mental, signos de choque, dolor torácico isquémico e insuficiencia cardiaca aguda (Figuras 6 y 8 de la AHA 2025).', formula: 'Basta uno, si la arritmia persiste y es la causa.', interpretacion: 'En la bradicardia típica (por debajo de 50/min) lleva a la atropina y, si falla, a la estimulación o a la perfusión de dopamina o adrenalina. En la taquicardia típica (150/min o más) lleva a la cardioversión sincronizada, con sedación siempre que se pueda. Sin compromiso, hay tiempo para el ECG y el tratamiento dirigido.' },
      { nombre: 'Bradicardia con pulso: tratamiento urgente (calculadora disponible)', componentes: 'Figura 8 de la AHA 2025.', formula: 'Atropina; si falla, estimulación transcutánea o perfusión de dopamina o adrenalina; estimulación transvenosa si persiste.', interpretacion: 'Atropina 1 mg en bolo, repetible cada 3 a 5 minutos, hasta 3 mg (2a). Dopamina 5 a 20 mcg/kg/min o adrenalina 2 a 10 mcg/min, ajustadas a la respuesta (2b). Estimulación inmediata en el bloqueo de alto grado inestable sin acceso venoso (2b).' },
      { nombre: 'Taquicardia con pulso: primer paso (calculadora disponible)', componentes: 'Figura 6 de la AHA 2025 y Figura 9 de la ESC 2022.', formula: 'Estabilidad, anchura del QRS, regularidad y morfología.', interpretacion: 'Inestable: cardioversión sincronizada; si es polimórfica, descarga no sincronizada. QRS estrecho regular: maniobras vagales y adenosina 6 mg, después 12 mg. QRS ancho estable: adenosina solo si es regular y monomorfa; procainamida, amiodarona o sotalol; nunca verapamilo ni diltiazem.' },
      { nombre: 'Definiciones de las arritmias ventriculares', componentes: 'Sección 3.1 de la ESC 2022.', formula: 'TV: 3 latidos o más a más de 100/min de origen ventricular. No sostenida: de 3 latidos a 30 s. Sostenida: 30 s o más, o que requiere una intervención para terminar.', interpretacion: 'Monomórfica: misma morfología latido a latido. Polimórfica: cambia continuamente. Bidireccional: el eje alterna latido a latido (TV polimórfica catecolaminérgica, intoxicación digitálica). Torsade de pointes: polimórfica con QT largo que gira alrededor de la línea de base. Incesante: recurre enseguida durante horas pese a terminarla una y otra vez.' },
      { nombre: 'Grados del bloqueo auriculoventricular', componentes: 'Sección 5.2 de la ESC 2021.', formula: 'Primer grado; segundo grado tipo 1 (Wenckebach) y tipo 2 (Mobitz II); 2:1; avanzado o de alto grado, con relación P:QRS de 3:1 o más; tercer grado o completo.', interpretacion: 'Lo que pesa es el nivel: el bloqueo por encima del nodo tiene curso benigno; el infranodal progresa a bloqueo completo, síncope y muerte súbita. Mobitz II, 2:1 infranodal, avanzado y completo llevan marcapasos aunque no den síntomas, salvo causa reversible.' },
      { nombre: 'Indicación de marcapasos (calculadora disponible)', componentes: 'Tablas de recomendaciones de la ESC 2021 para la disfunción sinusal, el bloqueo auriculoventricular, el bloqueo de rama y el síncope reflejo.', formula: 'Trastorno, síntomas y causa reversible.', interpretacion: 'Clase I: disfunción sinusal con síntomas atribuibles, bradicardia-taquicardia sintomática, Mobitz II, 2:1 infranodal, avanzado y completo, bloqueo de rama alternante, bifascicular con síncope y estudio positivo, síncope reflejo de más de 40 años con pausa documentada. Clase III: bradicardia asintomática o por causa transitoria corregible y bloqueo de rama asintomático.' },
      { nombre: 'Incompetencia cronotrópica', componentes: 'Frecuencia en reposo, frecuencia máxima alcanzada y edad.', formula: 'Reserva esperada = (220 - edad) - frecuencia en reposo. Incompetencia si no se alcanza el 80% de esa reserva.', interpretacion: 'Se confirma con prueba de esfuerzo (IIa B). Con síntomas claros durante el esfuerzo, marcapasos DDD con respuesta en frecuencia (IIa B).' },
      { nombre: 'Puntuación modificada del QT largo (calculadora disponible)', componentes: 'Tabla 10 de la ESC 2022: ECG, historia clínica, antecedentes familiares y hallazgo genético.', formula: 'QTc de 480 ms o más 3,5; de 460 a 479 ms 2; de 450 a 459 ms en varones 1; 480 ms o más en el cuarto minuto de la recuperación de una ergometría 1; torsade 2; alternancia de la T 1; T con muesca en 3 derivaciones 1; frecuencia baja para la edad 0,5; síncope con estrés 2, sin estrés 1; familiar con QT largo definido 1; muerte súbita inexplicada antes de los 30 años en un familiar de primer grado 0,5; mutación patogénica 3,5.', interpretacion: 'Más de 3 puntos: diagnóstico de QT largo. También lo es un QTc de 480 ms o más en ECG repetidos (I C). Con síncope arrítmico, un QTc de 460 a 479 ms basta para considerarlo (IIa C).' },
      { nombre: 'Patrón de Brugada tipo 1', componentes: 'ECG con V1 y V2 en el segundo, tercer o cuarto espacio intercostal.', formula: 'Elevación del punto J de 2 mm (0,2 mV) o más con ST en cúpula y T negativa en al menos una derivación precordial derecha.', interpretacion: 'Espontáneo y sin otra cardiopatía: diagnóstico de síndrome de Brugada (I C). Inducido por bloqueantes del sodio o por la fiebre: diagnóstico si hubo una parada por FV o TV polimórfica (I C), y se considera con síncope arrítmico o antecedentes familiares (IIa C). Hay que descartar las fenocopias.' },
      { nombre: 'Extrasístoles ventriculares: carga y conducta (calculadora disponible)', componentes: 'Tablas de recomendaciones 26 y 27 de la ESC 2022.', formula: 'Carga en el Holter, síntomas, origen y FEVI.', interpretacion: 'Más del 10% con función normal: ecocardiograma periódico (I C). FEVI reducida sin explicación y carga de al menos 10%: miocardiopatía inducida por extrasístoles (IIa C). Sintomáticas del tracto de salida del VD o de los fascículos izquierdos: ablación de primera línea (I B). Asintomáticas con más del 20% repetidamente: puede considerarse la ablación (IIb B).' },
      { nombre: 'Morfologías de la TV idiopática', componentes: 'Figura 3 de la ESC 2022.', formula: 'Tracto de salida del VD: imagen de bloqueo de rama izquierda, eje inferior, transición en V4. Fascicular izquierda: imagen de bloqueo de rama derecha, eje superior, QRS de unos 130 ms.', interpretacion: 'Con antecedentes familiares negativos, ECG basal y ecocardiograma normales sugieren un origen idiopático de buen pronóstico. La del tracto de salida responde a betabloqueantes y la fascicular a verapamilo (I C).' },
      { nombre: 'Tormenta eléctrica', componentes: 'Sección 3.1 de la ESC 2022.', formula: 'Arritmia ventricular 3 veces o más en 24 h, separadas al menos 5 minutos, cada una terminada por una intervención (estimulación antitaquicardia o descarga).', interpretacion: 'Lo primero es interrogar el dispositivo: las descargas por FA, TSV o sobredetección del electrodo son inapropiadas y no son tormenta. Después, la hemodinámica y el tipo de arritmia deciden el tratamiento.' },
      { nombre: 'Indicaciones del DAI', componentes: 'Tablas de recomendaciones 11, 12, 24 y 28 de la ESC 2022.', formula: 'Prevención secundaria o primaria, cardiopatía de base, FEVI y clase NYHA tras al menos 3 meses de tratamiento óptimo.', interpretacion: 'Secundaria: FV o TV mal tolerada sin causa reversible (I A). Primaria coronaria: FEVI de 35% o menos con NYHA II a III (I A), de 30% o menos con NYHA I (IIa B). Primaria en la miocardiopatía dilatada: FEVI de 35% o menos con NYHA II a III (IIa A). Solo si se espera una supervivencia de calidad de más de 1 año (I C). La calculadora de resincronización y desfibrilador está en el tema de insuficiencia cardiaca.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Bradicardia con pulso: abordaje urgente',
      color: '#3d5a73',
      definicion: 'Frecuencia ventricular lenta, típicamente por debajo de 50/min, que produce síntomas. Es inestable cuando se acompaña de signos de mala perfusión: hipotensión, alteración aguda del estado mental, choque, dolor torácico isquémico o insuficiencia cardiaca aguda.',
      fisiopatologia: 'La frecuencia baja reduce el gasto cardiaco y la perfusión de los tejidos. Las causas son intrínsecas, sobre todo los cambios degenerativos de la edad en el sistema de conducción, o extrínsecas y potencialmente reversibles: fármacos, isquemia, tóxicos, infecciones, alteraciones electrolíticas y aumento del tono vagal.',
      epidemiologia: 'En un estudio de 277 pacientes que acudieron a urgencias por bradicardia, la causa fue un efecto adverso de fármacos en el 21%, un infarto agudo en el 14%, una intoxicación en el 6% y una alteración electrolítica en el 4%.',
      factores_riesgo: [
        'Isquemia o infarto de miocardio',
        'Bloqueantes de los canales del calcio, betabloqueantes y digoxina',
        'Hipoxia',
        'Hiperpotasemia y otras alteraciones electrolíticas',
        'Hipotiroidismo',
        'Infecciones',
        'Aumento del tono vagal'
      ],
      clinica: 'Mareo, alteración aguda del estado mental, dolor torácico isquémico, insuficiencia cardiaca aguda, hipotensión o síncope. La bradicardia puede ser normal en adultos sanos, en deportistas y durante el sueño, y hay que decidir si es la manifestación de otra enfermedad o el motor del cuadro.',
      criterios_dx: 'Frecuencia típicamente por debajo de 50/min con síntomas. El compromiso cardiopulmonar se define por hipotensión, alteración aguda del estado mental, signos de choque, dolor torácico isquémico o insuficiencia cardiaca aguda (Figura 8 de la AHA). El ECG de 12 derivaciones distingue la disfunción sinusal del bloqueo auriculoventricular.',
      laboratorio: 'Pruebas dirigidas a las causas reversibles cuando la clínica las sugiere: función tiroidea, digoxinemia, potasio, calcio y pH, y serología de Lyme (I C).',
      imagen: 'Ecocardiograma para la cardiopatía estructural, la función del VI y las causas reversibles del trastorno de conducción.',
      complementarios: 'Monitor cardiorrespiratorio, pulsioximetría y ECG de 12 derivaciones. Si el paciente está estable, observación y búsqueda de la causa.',
      dx_diferencial: 'Bradicardia fisiológica del deportista, del joven y del sueño. Bradicardia como consecuencia de hipoxia o de una parada inminente, que se trata por su causa.',
      tx_medico: 'Evaluar y tratar las causas reversibles (1 C-EO) mientras se estabiliza: vía aérea permeable, oxígeno, ventilación con presión positiva si hace falta, monitor y acceso venoso. Retirar los fármacos que bradicardizan.',
      tx_farmacologico: 'Atropina 1 mg en bolo, repetible cada 3 a 5 minutos hasta un máximo de 3 mg (2a B-NR, AHA). Si no responde: dopamina 5 a 20 mcg/kg/min o adrenalina 2 a 10 mcg/min, ajustadas a la respuesta, mientras se prepara la estimulación transvenosa (2b C-LD).',
      tx_intervencionista: 'Estimulación transcutánea si falla la atropina (2b), y de inmediato en el bloqueo de alto grado inestable sin acceso venoso (2b C-EO); es dolorosa y suele pedir sedación. Estimulación transvenosa transitoria en la bradicardia con compromiso refractaria a los fármacos (ESC I C; AHA 2a C-LD).',
      criterios_uci: 'Bradicardia inestable que persiste tras la atropina, necesidad de perfusión de dopamina o adrenalina, o de estimulación transitoria.',
      criterios_tips: 'Marcapasos transitorio transvenoso cuando la indicación es reversible (isquemia, miocarditis, electrólitos, tóxicos, poscirugía cardiaca) o como puente al definitivo (IIa C); electrodo de fijación activa si va a durar (IIa C). La transcutánea, solo si la transvenosa no es posible (IIa C).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Monitorización continua hasta corregir la causa. No se implanta un marcapasos definitivo por una bradicardia debida a una causa transitoria que se puede corregir y prevenir (III C).',
      seguimiento_ambulatorio: 'Monitorización ambulatoria para correlacionar los síntomas con el ritmo (I C) cuando la causa no se aclaró.',
      pronostico: 'Depende de la causa. En la estimulación transcutánea prehospitalaria, la hipoxia y un ritmo inicial que no era bradicárdico se asociaron con fracaso de la estimulación y mayor mortalidad.',
      algoritmo: [
        '¿Frecuencia típicamente por debajo de 50 con síntomas?',
        '¿Compromiso cardiopulmonar? Si no: causa, oxígeno si falta, ECG y observar',
        'Si lo hay: vía aérea, oxígeno, monitor y acceso venoso',
        'Atropina 1 mg cada 3 a 5 minutos, hasta 3 mg',
        'Si falla: estimulación transcutánea o dopamina o adrenalina',
        'Estimulación transvenosa y consulta experta'
      ]
    },
    {
      nombre: 'Disfunción del nódulo sinusal',
      color: '#3d5a73',
      definicion: 'Espectro de disfunciones sinoauriculares, también llamado enfermedad del seno: bradicardia sinusal, bloqueo sinoauricular, paro sinusal y síndrome bradicardia-taquicardia. Una manifestación más es la incompetencia cronotrópica, la respuesta inadecuada de la frecuencia al ejercicio.',
      fisiopatologia: 'Los cambios degenerativos de la edad alteran la formación y la propagación del impulso. Una miocardiopatía auricular puede producir a la vez taquiarritmias supraventriculares, disfunción sinusal y enfermedad del nodo AV, y por eso conviven la FA y las pausas: en la forma bradicardia-taquicardia, la pausa aparece al terminar la taquiarritmia.',
      epidemiologia: 'Junto con el bloqueo auriculoventricular de alto grado, es la indicación más frecuente de marcapasos; más del 80% se implantan después de los 65 años, y en las mujeres la disfunción sinusal y la FA con bradicardia pesan más que en los varones.',
      factores_riesgo: [
        'Edad avanzada',
        'Fibrilación auricular (forma bradicardia-taquicardia)',
        'Fármacos que deprimen el nodo sinusal',
        'Cirugía cardiaca con atriotomía lateral derecha o abordaje transeptal superior de la mitral',
        'Miocardiopatía auricular'
      ],
      clinica: 'Mareo, presíncope, síncope y fatiga, a menudo intermitentes. La incompetencia cronotrópica da síntomas con el esfuerzo. En la forma bradicardia-taquicardia, palpitaciones seguidas de mareo o síncope por la pausa al terminar la taquicardia.',
      criterios_dx: 'Correlación de los síntomas con la bradiarritmia documentada (ECG, Holter o monitor). La incompetencia cronotrópica se define por no alcanzar el 80% de la reserva de frecuencia esperada, (220 - edad) menos la frecuencia en reposo, y se confirma con prueba de esfuerzo (IIa B).',
      laboratorio: 'Pruebas dirigidas a las causas reversibles cuando la clínica las sugiere: función tiroidea, digoxinemia, potasio, calcio y pH (I C).',
      imagen: 'Ecocardiograma para la cardiopatía estructural y la función ventricular.',
      complementarios: 'Monitorización ambulatoria (I C); prueba de esfuerzo si los síntomas aparecen durante o justo después del esfuerzo (I C); Holter implantable si los episodios son infrecuentes (I A). Estudio electrofisiológico si el síncope con bradicardia sinusal no se aclara con las pruebas no invasivas (IIb B).',
      dx_diferencial: 'Bradicardia sinusal fisiológica del deportista entrenado, del joven y del sueño. Paro sinusal de origen vagal, que es extrínseco. FA con respuesta ventricular lenta.',
      tx_medico: 'Retirar los fármacos que bradicardizan y corregir lo reversible. No se estimula la disfunción sinusal asintomática ni la debida a causas transitorias que se pueden corregir (III C).',
      tx_farmacologico: 'Los fármacos intervienen de dos formas: retirar los que causan una bradicardia transitoria y corregible, y en la forma bradicardia-taquicardia, el marcapasos se indica precisamente para corregir la bradicardia y permitir el tratamiento farmacológico de la taquiarritmia (I B).',
      tx_intervencionista: 'Marcapasos cuando los síntomas se atribuyen con claridad a la bradiarritmia (I B) y en la forma bradicardia-taquicardia sintomática (I B), salvo que se prefiera ablacionar la taquiarritmia. Ablación de la FA para evitar el marcapasos en la bradicardia o las pausas ligadas a la FA (IIa C). Con síncope y pausas asintomáticas de más de 6 s por paro sinusal, puede considerarse (IIb C).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Marcapasos DDD con programación que minimice la estimulación ventricular innecesaria (I A). DDD con respuesta en frecuencia en la incompetencia cronotrópica sintomática (IIa B). Estimulación antitaquicardia auricular en la forma bradicardia-taquicardia (IIb B).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No suele requerir ingreso salvo síncope con lesión o pausas largas documentadas.',
      seguimiento_ambulatorio: 'Seguimiento del marcapasos, presencial o a distancia (ver la ficha de marcapasos).',
      pronostico: 'Curso impredecible. No hay pruebas de que el marcapasos mejore la supervivencia en la disfunción sinusal; lo que mejora son los síntomas y la calidad de vida.',
      algoritmo: [
        'Bradicardia sinusal, pausas o bradicardia-taquicardia',
        'Descartar causas transitorias y fármacos',
        '¿Síntomas atribuibles? Monitorización, esfuerzo o Holter implantable',
        'Síntomas claros: marcapasos DDD',
        'Bradicardia-taquicardia: marcapasos para poder tratar la taquiarritmia, o ablación'
      ]
    },
    {
      nombre: 'Bloqueo auriculoventricular',
      color: '#3d5a73',
      definicion: 'Retraso o interrupción de la conducción de las aurículas a los ventrículos: de primer grado; de segundo grado tipo 1 (Wenckebach) o tipo 2 (Mobitz II); 2:1; avanzado o de alto grado, con relación P:QRS de 3:1 o más; y de tercer grado o completo. Puede ser permanente o paroxístico.',
      fisiopatologia: 'El nivel decide el riesgo. El bloqueo por encima del nodo, típico del tipo 1, tiene un curso benigno. El infranodal, dentro o por debajo del haz de His, progresa a bloqueo completo, síncope y muerte súbita por asistolia o por una arritmia ventricular desencadenada por la bradicardia. En el infarto inferior el bloqueo suele estar por encima del His; en el anterior es infrahisiano y va precedido de trastornos de la conducción intraventricular.',
      epidemiologia: 'Con el bloqueo de alto grado, es una de las dos indicaciones más frecuentes de marcapasos. En el IAMCEST su incidencia ha bajado al 3 a 4% con la angioplastia primaria; tras la cirugía cardiaca aparece en el 14%, y en el 8% tras una reintervención valvular. Los pacientes con bloqueo de alto grado no estimulados tienen peor supervivencia.',
      factores_riesgo: [
        'Edad avanzada y degeneración del sistema de conducción',
        'Infarto, sobre todo inferior o inferolateral',
        'Cirugía cardiaca, sobre todo valvular',
        'Fármacos y tóxicos',
        'Alteraciones electrolíticas',
        'Enfermedades infiltrativas, inflamatorias y genéticas (laminopatías)'
      ],
      clinica: 'El primer grado suele ser asintomático, aunque un PR muy largo (300 ms o más) puede dar síntomas parecidos a los del síndrome de marcapasos. Síncope y mareo en el de alto grado y en el completo, sobre todo paroxísticos. Insuficiencia cardiaca en el crónico con bradicardia permanente. En el anciano, la fatiga y la intolerancia al esfuerzo se subestiman.',
      criterios_dx: 'ECG o monitorización con el patrón de conducción. Ante un 2:1 de QRS estrecho asintomático, sugieren un bloqueo suprahisiano el Wenckebach concomitante y que el bloqueo desaparezca con el ejercicio; si hace falta, el estudio electrofisiológico precisa el nivel.',
      laboratorio: 'Pruebas dirigidas a las causas reversibles: función tiroidea, serología de Lyme, digoxinemia, potasio, calcio y pH (I C).',
      imagen: 'Imagen cardiaca para la cardiopatía estructural, la función del VI y las causas reversibles del trastorno de conducción.',
      complementarios: 'Prueba de esfuerzo para desenmascarar un bloqueo infranodal cuando el nivel es incierto (IIb C). Estudio electrofisiológico para localizar el bloqueo.',
      dx_diferencial: 'Bloqueo de origen vagal (extrínseco), que puede aparecer en el sueño y en el deportista. Bloqueo por causas transitorias: fármacos, infarto, tóxicos, infecciones, cirugía y alteraciones electrolíticas.',
      tx_medico: 'Corregir las causas transitorias. Tras un infarto, revascularizar si no se hizo y esperar al menos 5 días antes del marcapasos definitivo (I C); no se estimula si el bloqueo se resuelve (III B). Tras la cirugía cardiaca se suele observar de 3 a 7 días.',
      tx_farmacologico: 'El bloqueo del infarto inferior al ingreso puede ser de mecanismo vagal y responder a la atropina. Con compromiso cardiopulmonar, atropina 1 mg cada 3 a 5 minutos hasta 3 mg, y si falla dopamina o adrenalina mientras se prepara la estimulación (ver la ficha de bradicardia con pulso).',
      tx_intervencionista: 'Marcapasos, con o sin síntomas, en ritmo sinusal con bloqueo de tercer grado, Mobitz II, 2:1 infranodal o de alto grado, permanentes o paroxísticos (I C), y en la FA con bloqueo de tercer grado o de alto grado (I C). En el tipo 1 si da síntomas o es intra o infrahisiano en el estudio (IIa C). En el primer grado con PR de más de 0,3 s y síntomas atribuibles (IIa C). No en el bloqueo por causa transitoria corregible (III C).',
      criterios_uci: 'Bloqueo completo o de alto grado con compromiso hemodinámico que precisa estimulación transitoria.',
      criterios_tips: 'DDD mejor que la estimulación ventricular aislada, para evitar el síndrome de marcapasos y mejorar la calidad de vida (IIa A). En la FA permanente, estimulación ventricular con respuesta en frecuencia (I C). Estimulación del haz de His como alternativa a la del VD con FEVI de más del 40% si se espera más de un 20% de estimulación (IIb C).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Monitorización continua. En el infarto anterior con bloqueo e insuficiencia cardiaca aguda puede considerarse un dispositivo precoz con resincronización (IIb C).',
      seguimiento_ambulatorio: 'Seguimiento del marcapasos; vigilar la función ventricular si la estimulación del VD es alta.',
      pronostico: 'La muerte en el bloqueo no tratado se debe a la insuficiencia cardiaca por bajo gasto y a la muerte súbita. Los estudios observacionales muestran que el marcapasos evita la recurrencia del síncope y mejora la supervivencia.',
      algoritmo: [
        'Identificar el grado en el ECG o la monitorización',
        'Buscar causa transitoria: fármacos, infarto, electrólitos, tiroides',
        'Inestable: atropina y estimulación',
        'Mobitz II, 2:1 infranodal, avanzado o completo: marcapasos aunque no dé síntomas',
        'Tipo 1 o primer grado: solo si da síntomas o el nivel es infrahisiano',
        'Tras un infarto: esperar al menos 5 días'
      ]
    },
    {
      nombre: 'Bloqueo de rama y síncope',
      color: '#3d5a73',
      definicion: 'Pacientes con conducción AV 1:1 y QRS anormal por retraso o bloqueo en el sistema His-Purkinje. El bloqueo bifascicular es el de rama izquierda, o el de rama derecha con hemibloqueo anterior o posterior izquierdo. Se incluye aquí el síncope reflejo cardioinhibidor, porque la pregunta es la misma: si un marcapasos evitará el siguiente síncope.',
      fisiopatologia: 'En el bloqueo bifascicular, el síncope puede deberse a un bloqueo AV paroxístico en el His-Purkinje que el ECG basal no muestra. En el síncope reflejo, la respuesta vagal produce una pausa por paro sinusal o bloqueo AV; el marcapasos solo ayuda cuando ese componente cardioinhibidor está documentado.',
      epidemiologia: 'Entre el 15 y el 20% de las caídas inexplicadas pueden ser síncopes, quizá bradiarrítmicos; la amnesia retrógrada del anciano que cae lleva a interpretarlas mal.',
      factores_riesgo: [
        'Bloqueo bifascicular o de rama alternante',
        'FEVI de 35% o menos, que cambia la vía hacia el DAI',
        'Edad de más de 40 años en el síncope reflejo cardioinhibidor',
        'Hipersensibilidad del seno carotídeo',
        'Enfermedades neuromusculares'
      ],
      clinica: 'Síncope inexplicado o caídas recurrentes. El síncope reflejo grave es impredecible y recurrente.',
      criterios_dx: 'En el bifascicular con síncope, el estudio electrofisiológico es positivo con un HV de 70 ms o más, un bloqueo de segundo o tercer grado intra o infrahisiano durante la estimulación auricular incremental o una respuesta anormal a la provocación farmacológica. En el síncope reflejo cuentan las pausas documentadas: sintomáticas de más de 3 s o asintomáticas de más de 6 s, el síndrome del seno carotídeo cardioinhibidor o el síncope con asistolia en la mesa basculante.',
      laboratorio: 'No aplica.',
      imagen: 'Ecocardiograma: con FEVI de 35% o menos, el camino es el DAI o el resincronizador con desfibrilador y no el marcapasos.',
      complementarios: 'Masaje del seno carotídeo en el síncope de origen desconocido compatible con mecanismo reflejo, tras descartar estenosis carotídea (I B); no se hace con ictus, AIT o estenosis conocidos. Mesa basculante. Holter implantable si los episodios son infrecuentes (I A). Estudio electrofisiológico en el bifascicular con síncope inexplicado (IIa B).',
      dx_diferencial: 'Arritmia ventricular en el paciente con FEVI baja. Síncope reflejo sin pausa documentada. Caída mecánica.',
      tx_medico: 'Sin diagnóstico al final del estudio convencional, Holter implantable en lugar de un marcapasos empírico. En el síncope inexplicado sin trastorno de conducción, el marcapasos es ineficaz.',
      tx_farmacologico: 'No aplica.',
      tx_intervencionista: 'Marcapasos en el bifascicular con síncope y estudio positivo (I B) y en el bloqueo de rama alternante, con o sin síntomas (I C). Puede considerarse sin estudio en ancianos frágiles con síncope de alto riesgo o recurrente (IIb B). No en el bloqueo de rama o bifascicular asintomático (III B). En el síncope reflejo de más de 40 años, grave e impredecible, con pausas documentadas, síndrome del seno carotídeo cardioinhibidor o asistolia en la mesa basculante, marcapasos bicameral (I A); nunca sin reflejo cardioinhibidor documentado (III B).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'En la bradicardia intermitente, frecuencia base baja y algoritmos que eviten la estimulación innecesaria del VD; el modo óptimo en ritmo sinusal es el DDD.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Ingreso si el síncope es de alto riesgo o se acompañó de lesión.',
      seguimiento_ambulatorio: 'Holter implantable y revisión clínica hasta documentar el mecanismo.',
      pronostico: 'En el síncope reflejo, el marcapasos reduce las recurrencias cuando hay componente cardioinhibidor documentado; en las caídas sin síncope inducible por masaje carotídeo, no las previno en un ensayo doble ciego.',
      algoritmo: [
        'Síncope con bloqueo bifascicular',
        '¿FEVI de 35% o menos? DAI o resincronizador con desfibrilador',
        'Estudio electrofisiológico, o marcapasos empírico en el anciano frágil',
        'Síncope reflejo: documentar la pausa con Holter implantable o mesa basculante',
        'Más de 40 años con reflejo cardioinhibidor: marcapasos bicameral'
      ]
    },
    {
      nombre: 'Taquicardia con pulso: abordaje urgente',
      color: '#7a3b2e',
      figura: 'taquicardia-con-pulso',
      definicion: 'Taquiarritmia, típicamente de 150/min o más, en un paciente con pulso. Se clasifica por la estabilidad, la anchura del QRS (ancho si mide 0,12 s o más), la regularidad y la morfología (monomorfa o polimorfa).',
      fisiopatologia: 'El QRS ancho tiene cuatro mecanismos: origen ventricular, bloqueo de rama, conducción por una vía accesoria y estimulación ventricular; rara vez la hiperpotasemia o el bloqueo de los canales de sodio. Por eso una taquicardia de QRS ancho puede ser ventricular o supraventricular. La de QRS ancho polimorfa sugiere torsade, FV o FA preexcitada.',
      epidemiologia: 'La mayoría de los pacientes que se presentan con una TV monomórfica sostenida tienen una cardiopatía estructural, y su mecanismo principal es la reentrada en torno a una cicatriz.',
      factores_riesgo: [
        'Cardiopatía estructural, sobre todo infarto previo',
        'Insuficiencia cardiaca con FEVI reducida',
        'Preexcitación ventricular',
        'Fármacos que alargan el QT',
        'Alteraciones electrolíticas',
        'Isquemia aguda'
      ],
      clinica: 'Palpitaciones en el estable. La taquiarritmia persistente que causa hipotensión, alteración aguda del estado mental, signos de choque, dolor torácico isquémico o insuficiencia cardiaca aguda es inestable. Un paciente con TV monomórfica tolerada puede deteriorarse rápido.',
      criterios_dx: 'Primero, la estabilidad (Figura 6 de la AHA). Después el ECG de 12 derivaciones: QRS de 0,12 s o más, regularidad y morfología. El patrón rápido, ancho e irregular sugiere una FA preexcitada que puede imitar una TV.',
      laboratorio: 'Buscar y corregir causas reversibles: alteraciones electrolíticas, isquemia, hipoxemia y fiebre (I C).',
      imagen: 'Ecocardiograma en toda arritmia ventricular nueva (I C), una vez controlada la urgencia.',
      complementarios: 'Monitorización continua del ritmo, la presión arterial y la oximetría. Registrar la taquicardia en 12 derivaciones (I C); si se da adenosina o se hacen maniobras vagales, con el ECG grabando.',
      dx_diferencial: 'Taquicardia sinusal como consecuencia de otra enfermedad (sepsis, hipovolemia), que no se cardiovierte. En la de QRS ancho: TV, TSV con bloqueo de rama, conducción por vía accesoria, ritmo de marcapasos, hiperpotasemia y bloqueo de los canales de sodio.',
      tx_medico: 'Vía aérea y ventilación si hace falta, oxígeno si hay hipoxemia, monitorización, acceso venoso y ECG de 12 derivaciones si se puede. Sedar antes de la cardioversión siempre que sea posible.',
      tx_farmacologico: 'QRS estrecho regular estable: maniobras vagales (1 B-R) y adenosina 6 mg en bolo rápido con lavado de suero, después 12 mg (1 B-R); diltiazem o verapamilo (2a) o betabloqueante (2a). QRS ancho estable: adenosina solo si es regular y monomorfa (2b); procainamida 20 a 50 mg/min hasta 17 mg/kg, o amiodarona 150 mg en 10 minutos y después 1 mg/min 6 h, o sotalol (2b). Nunca verapamilo ni diltiazem en el QRS ancho, ni adenosina si es inestable, irregular o polimorfa (3: daño).',
      tx_intervencionista: 'Cardioversión sincronizada en la taquicardia inestable, de QRS estrecho o ancho (1 B-NR), y en la estable cuando fracasan las maniobras y los fármacos (1). Energía la recomendada por el fabricante; si no se conoce, la máxima. La TV polimórfica no se puede sincronizar: descarga no sincronizada de alta energía (1 B-NR).',
      criterios_uci: 'Inestabilidad persistente, recurrencia tras la cardioversión, TV incesante o necesidad de perfusión de antiarrítmicos.',
      criterios_tips: 'Si es refractaria: buscar la causa, subir la energía de la siguiente descarga, añadir un antiarrítmico y pedir consulta experta.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Desfibrilador disponible mientras se infunde un antiarrítmico, porque cualquiera puede convertir la taquicardia en una forma más rápida e inestable; no combinar varios por su efecto proarrítmico.',
      seguimiento_ambulatorio: 'Según la arritmia identificada (ver las fichas siguientes).',
      pronostico: 'Las taquicardias de QRS estrecho se convierten con maniobras vagales, fármacos o ambos en hasta el 98% de los pacientes. El pronóstico de la de QRS ancho lo marca la cardiopatía de base.',
      algoritmo: [
        'Frecuencia típicamente de 150 o más: vía aérea, oxígeno si falta, monitor, acceso y ECG',
        '¿Compromiso cardiopulmonar por la taquicardia? Cardioversión sincronizada',
        'Estable con QRS estrecho regular: vagales y adenosina',
        'Estable con QRS ancho: adenosina solo si regular y monomorfa; antiarrítmico',
        'Polimórfica: descarga no sincronizada',
        'Refractaria: causa, más energía, antiarrítmico y experto'
      ]
    },
    {
      nombre: 'Taquicardia regular de QRS estrecho y preexcitación',
      color: '#7a3b2e',
      definicion: 'Taquicardia de QRS estrecho y regular: taquicardia sinusal, flutter auricular, reentrada intranodal, reentrada auriculoventricular por vía accesoria y otras taquicardias auriculares, antes llamadas de forma imprecisa taquicardia supraventricular. El Wolff-Parkinson-White es la preexcitación con taquiarritmias.',
      fisiopatologia: 'La adenosina bloquea el nodo AV: termina las reentradas que lo usan (intranodal y por vía accesoria) y, en el flutter o la FA, frena la respuesta y deja ver el ritmo de base. En el Wolff-Parkinson-White, la arritmia más frecuente es la reentrada auriculoventricular (80%), seguida de la FA (20 a 30%); si la FA conduce por la vía accesoria, puede degenerar en FV.',
      epidemiologia: 'En el Wolff-Parkinson-White no tratado, el riesgo de parada o FV se estima en 0,9 a 2,4 por 1000 personas-año. La mayoría de las taquicardias de QRS estrecho no producen inestabilidad.',
      factores_riesgo: [
        'Preexcitación ventricular (Wolff-Parkinson-White)',
        'Sepsis, hipovolemia y dolor, que causan taquicardia sinusal',
        'Asma, que contraindica la adenosina',
        'Insuficiencia cardiaca sistólica, que desaconseja el diltiazem y el verapamilo'
      ],
      clinica: 'Palpitaciones de inicio y fin bruscos, en general sin inestabilidad. Tras la adenosina, el rubor y la sensación de muerte inminente indican que la dosis llegó. La FA preexcitada da una taquicardia rápida, ancha e irregular.',
      criterios_dx: 'ECG de QRS estrecho y regular. La adenosina es terapéutica y diagnóstica: termina las reentradas dependientes del nodo y confirma el flutter o la FA al bloquear el nodo. La FA preexcitada se reconoce por el patrón rápido, ancho e irregular.',
      laboratorio: 'No aplica.',
      imagen: 'No aplica.',
      complementarios: 'ECG de 12 derivaciones grabando durante las maniobras vagales y la adenosina; ECG en ritmo sinusal para buscar la preexcitación.',
      dx_diferencial: 'Taquicardia sinusal secundaria (sepsis), flutter con conducción fija, FA, y taquicardia de QRS ancho por aberrancia o vía accesoria.',
      tx_medico: 'Maniobras vagales (1 B-R): la Valsalva termina el 20 a 30%, y las técnicas modificadas, como elevar las piernas en decúbito justo después, hasta el 50%. El masaje carotídeo, con precaución por el riesgo de ictus si hay aterosclerosis carotídea.',
      tx_farmacologico: 'Adenosina 6 mg en bolo IV rápido con lavado de suero, y 12 mg si hace falta (1 B-R); puede bastar 1 mg con vía central o en el trasplantado cardiaco, y está contraindicada en el asma. Diltiazem o verapamilo IV convierten el 64 a 98%, infundidos despacio por la hipotensión, y se evitan si se sospecha insuficiencia cardiaca sistólica (2a); betabloqueante IV (2a). En la FA o el flutter preexcitados no se dan digoxina, diltiazem, verapamilo, betabloqueantes ni amiodarona IV (3: daño).',
      tx_intervencionista: 'Cardioversión sincronizada si es inestable (1 B-NR) o si fracasan las maniobras y los fármacos (1 B-NR). En el Wolff-Parkinson-White con reentrada sintomática, ablación de la vía (clase I, según resume la ESC 2022 de la guía de TSV de 2019); en la preexcitación asintomática, estratificación del riesgo invasiva (IIa) o no invasiva (IIb), y ablación si la vía tiene rasgos de alto riesgo (I).',
      criterios_uci: 'Inestabilidad o FA preexcitada rápida.',
      criterios_tips: 'El tratamiento crónico de la reentrada intranodal y de las taquicardias auriculares no se escribe: la guía de TSV de la ESC no está en el repositorio.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Tras la conversión, ECG en ritmo sinusal en busca de preexcitación. Diltiazem y verapamilo son útiles si la taquicardia recurre tras la adenosina, porque duran más.',
      seguimiento_ambulatorio: 'Valoración por electrofisiología si hay preexcitación o recurrencias.',
      pronostico: 'Conversión en hasta el 98% con maniobras vagales, fármacos o ambos. El riesgo grave es el de la FA preexcitada.',
      algoritmo: [
        'QRS estrecho regular: ¿estable?',
        'Inestable: cardioversión sincronizada (adenosina si es inmediata)',
        'Estable: Valsalva modificada',
        'Adenosina 6 mg y después 12 mg',
        'Diltiazem, verapamilo o betabloqueante si recurre',
        'Rápida, ancha e irregular: FA preexcitada, sin frenadores del nodo'
      ]
    },
    {
      nombre: 'Taquicardia ventricular monomórfica sostenida',
      color: '#8c2e2e',
      definicion: 'Tres latidos o más a más de 100/min de origen ventricular, con la misma morfología latido a latido, que duran 30 s o más o requieren una intervención para terminar.',
      fisiopatologia: 'En la cardiopatía estructural se debe sobre todo a una reentrada en torno a una cicatriz, y solo a veces a una reentrada por el sistema de conducción enfermo (reentrada rama-rama) o a focos. La TV idiopática, sin cardiopatía, suele nacer en el tracto de salida del VD o en los fascículos izquierdos; si la termina la adenosina, el mecanismo es la actividad desencadenada mediada por AMP cíclico.',
      epidemiologia: 'La mayoría de los pacientes que se presentan con una TV monomórfica sostenida tienen una cardiopatía estructural.',
      factores_riesgo: [
        'Infarto previo y cardiopatía coronaria crónica',
        'Miocardiopatía dilatada o hipocinética no dilatada',
        'Miocardiopatía arritmogénica',
        'Enfermedades inflamatorias: miocarditis, sarcoidosis y Chagas',
        'FEVI reducida'
      ],
      clinica: 'Desde palpitaciones con buena tolerancia hasta síncope, choque o parada. Aunque se tolere, el deterioro hemodinámico puede ser rápido.',
      criterios_dx: 'ECG de 12 derivaciones de la TV (I C), con la historia personal y familiar, el ECG basal y el ecocardiograma (Figura 4 de la ESC 2022). Morfologías idiopáticas típicas: tracto de salida del VD con imagen de bloqueo de rama izquierda y eje inferior; fascicular izquierda con imagen de bloqueo de rama derecha y eje superior.',
      laboratorio: 'Investigar causas reversibles: alteraciones electrolíticas, isquemia, hipoxemia y fiebre (I C). Retirar los fármacos sospechosos (I B).',
      imagen: 'Ecocardiograma (I C). Resonancia si se sospecha una cardiopatía distinta de la coronaria (IIa B). Coronariografía si el cuadro sugiere cardiopatía coronaria.',
      complementarios: 'Estudio electrofisiológico, mapeo electroanatómico y biopsias guiadas por el mapeo pueden considerarse para buscar la causa (IIb C). PET-TC en la sospecha de enfermedad inflamatoria.',
      dx_diferencial: 'TSV con bloqueo de rama o aberrancia, FA preexcitada (rápida, ancha e irregular) y ritmo de marcapasos. Las rachas repetidas de TV interrumpidas por latidos sinusales no se cardiovierten.',
      tx_medico: 'Terminarla pronto aunque se tolere. Tratamiento óptimo de la cardiopatía de base.',
      tx_farmacologico: 'TV tolerada con cardiopatía estructural conocida o sospechada: procainamida IV (IIa B), a 20 a 50 mg/min hasta 17 mg/kg. Sin diagnóstico establecido, amiodarona IV (IIb B), 150 mg en 10 minutos. Sin cardiopatía significativa, flecainida, ajmalina o sotalol (IIb C). TV idiopática tolerada: betabloqueante IV la del tracto de salida y verapamilo la fascicular (I C). Nunca verapamilo IV en la taquicardia de QRS ancho de mecanismo desconocido (III B).',
      tx_intervencionista: 'Cardioversión eléctrica de primera línea si no se tolera (I B), y también si se tolera y el riesgo anestésico es bajo (I C). Ablación con catéter en la cardiopatía coronaria con TV recurrente sintomática o descargas pese a la amiodarona, mejor que escalar antiarrítmicos (I B); como alternativa al DAI con TV bien tolerada y FEVI de 40% o más, en centros con experiencia (IIa C).',
      criterios_uci: 'TV no tolerada, recurrente o incesante, o tormenta eléctrica.',
      criterios_tips: 'DAI en la TV mal tolerada sin causa reversible (I A). Con TV tolerada y FEVI de 40% o más, DAI si la ablación falla, no está disponible o no se desea (IIa C).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Monitorización continua. Si la TV recurre en un portador de DAI con betabloqueante, añadir amiodarona o cambiar el betabloqueante por sotalol (IIa B).',
      seguimiento_ambulatorio: 'Tratamiento de la cardiopatía y seguimiento del DAI y de las recurrencias.',
      pronostico: 'Lo determina la cardiopatía de base. La TV idiopática tiene buen pronóstico.',
      algoritmo: [
        'Taquicardia regular de QRS ancho: ¿se tolera?',
        'No: cardioversión eléctrica',
        'Sí: ECG de 12 derivaciones; adenosina o vagales si parece TSV',
        'Cardiopatía estructural: procainamida; si el riesgo anestésico es bajo, cardioversión',
        'Idiopática: betabloqueante (tracto de salida) o verapamilo (fascicular)',
        'Después: causa, ecocardiograma y decidir DAI o ablación'
      ]
    },
    {
      nombre: 'Taquicardia ventricular polimórfica y torsade de pointes',
      color: '#8c2e2e',
      definicion: 'TV con morfología del QRS que cambia continuamente. La torsade de pointes es la polimórfica en el contexto de un QT largo, con complejos que parecen girar en espiral alrededor de la línea de base.',
      fisiopatologia: 'Lo que decide el tratamiento no es la morfología sino el QT de base. La torsade se debe a un QT largo hereditario o adquirido por fármacos y alteraciones electrolíticas; el riesgo aumenta con un QTc de más de 500 ms y bradicardia, y suele empezar tras una pausa. La polimórfica sin QT largo se debe sobre todo a la isquemia aguda; otras causas son la TV polimórfica catecolaminérgica, el QT corto, la del tracto de salida del VD y la bidireccional de la intoxicación digitálica.',
      epidemiologia: 'No hay ensayos aleatorizados sobre su tratamiento farmacológico agudo: los datos son series y casos. La mayoría de las FV empiezan como una TV polimórfica, y la polimórfica prolongada suele degenerar en FV.',
      factores_riesgo: [
        'Fármacos que alargan el QT (por ejemplo, el sotalol)',
        'Hipopotasemia e hipomagnesemia',
        'Diuréticos tiacídicos y de asa',
        'Bradicardia y pausas',
        'QT largo congénito',
        'Isquemia aguda o infarto'
      ],
      clinica: 'Episodios recurrentes, a menudo autolimitados, de TV polimórfica con inestabilidad, síncope o parada; pueden hacerse sostenidos o degenerar en FV.',
      criterios_dx: 'ECG: TV con QRS que cambia latido a latido. Medir el QT en ritmo sinusal: largo, torsade; normal, buscar isquemia. La morfología no permite sincronizar la descarga.',
      laboratorio: 'Potasio y magnesio, que se corrigen siempre (I C). Troponina en la sospecha de isquemia.',
      imagen: 'Coronariografía en el paciente con inestabilidad eléctrica e isquemia sospechada (I C).',
      complementarios: 'ECG seriados para el QT. Revisar toda la medicación en busca de fármacos que alarguen el QT.',
      dx_diferencial: 'FV, FA preexcitada (QRS polimorfos) y TV bidireccional (intoxicación digitálica, TV polimórfica catecolaminérgica).',
      tx_medico: 'Retirar el fármaco responsable (I B) y evitar los que alargan el QT. Corregir la hipopotasemia y la hipomagnesemia. Tratar la isquemia.',
      tx_farmacologico: 'Torsade: magnesio IV con suplemento de potasio (ESC I C; la AHA lo deja en 2b); si recurre pese a corregir la causa, isoproterenol para subir la frecuencia (I C). Los betabloqueantes en agudo pueden precipitarla al causar bradicardia. Polimórfica sin QT largo: lidocaína, amiodarona y tratamiento de la isquemia (2b, AHA); en el IAMCEST con FV recurrente, betabloqueante IV (I B), después amiodarona (IIa C) y lidocaína (IIb C). Sin QT largo, el magnesio no ayuda (3: sin beneficio).',
      tx_intervencionista: 'Descarga no sincronizada inmediata a la máxima energía en la polimórfica sostenida (1 B-NR). En la torsade por QT largo adquirido, estimulación transvenosa para subir la frecuencia (I C). Revascularización urgente si es isquémica.',
      criterios_uci: 'Toda TV polimórfica sostenida o recurrente.',
      criterios_tips: 'Ablación de la extrasístole que desencadena FV o TV polimórficas recurrentes pese al tratamiento médico o la revascularización (IIa C). En el superviviente de una parada por vasoespasmo coronario, DAI (IIa C).',
      criterios_trasplante: 'Soporte circulatorio mecánico en la tormenta refractaria con choque cardiogénico (IIb C).',
      seguimiento_hospitalario: 'Monitorización hasta normalizar el QT; prevenir el QT largo por fármacos es una prioridad.',
      seguimiento_ambulatorio: 'Si el QT no se normaliza, estudiar un QT largo congénito (ver la ficha de canalopatías).',
      pronostico: 'La descarga termina la arritmia pero no evita su recurrencia, que exige tratar la causa. Sin tratamiento suele degenerar en FV.',
      algoritmo: [
        'TV polimórfica sostenida: descarga no sincronizada',
        'Medir el QT en ritmo sinusal',
        'QT largo: magnesio, potasio y retirar fármacos',
        'Si recurre: isoproterenol o estimulación',
        'QT normal: isquemia; betabloqueante, amiodarona o lidocaína',
        'Revascularizar si es isquémica'
      ]
    },
    {
      nombre: 'Extrasístoles ventriculares y TV no sostenida',
      color: '#8c2e2e',
      definicion: 'Extrasístole ventricular: QRS anormal y prematuro, típicamente de 120 ms o más, con T ancha y opuesta y sin P previa. TV no sostenida: racha de latidos ventriculares de 3 latidos a 30 s. Son idiopáticas si no hay cardiopatía estructural.',
      fisiopatologia: 'Las idiopáticas nacen sobre todo en el tracto de salida del VD o en los fascículos izquierdos. Una carga alta y mantenida puede deteriorar la función del VI y producir una miocardiopatía reversible (ver la ficha de miocardiopatía inducida por extrasístoles).',
      epidemiologia: 'La TV no sostenida es un hallazgo frecuente en revisiones rutinarias, antes de un tratamiento oncológico, en el examen previo al deporte o durante la monitorización de una sedación.',
      factores_riesgo: [
        'Cardiopatía estructural, que cambia el pronóstico',
        'Extrasístole de acoplamiento corto que inicia una TV polimórfica',
        'TV no sostenida monomórfica rápida (ciclo de menos de 300 ms)',
        'Síncope sugestivo de causa arrítmica',
        'Morfologías múltiples o carga que aumenta con el ejercicio'
      ],
      clinica: 'Palpitaciones o hallazgo casual. Un síncope reciente sospechoso de origen cardiaco es un síntoma de alto riesgo que puede justificar el ingreso.',
      criterios_dx: 'ECG de 12 derivaciones y registro de la arritmia, más ecocardiograma (I C). Sugieren un origen idiopático la morfología del tracto de salida o fascicular, los antecedentes familiares negativos y un ECG y un ecocardiograma normales (Figura 2 de la ESC 2022).',
      laboratorio: 'Investigar causas reversibles: alteraciones electrolíticas, isquemia, hipoxemia y fiebre (I C).',
      imagen: 'Ecocardiograma (I C). Resonancia si se sospecha una cardiopatía distinta de la coronaria (IIa B), y si la presentación no es típica de un origen idiopático aunque el ecocardiograma sea normal (IIa C).',
      complementarios: 'Holter de 24 h o más ante una TV no sostenida casual (IIa C), que además mide la carga. Con carga de más del 10% y función normal, ecocardiograma periódico (I C).',
      dx_diferencial: 'Cardiopatía estructural (coronaria, miocardiopatías, inflamatorias) y enfermedad eléctrica primaria (Brugada, QT largo o corto, arritmias bidireccionales con el ejercicio).',
      tx_medico: 'Se tratan si dan síntomas o deterioran la función. Las idiopáticas asintomáticas con función normal se vigilan.',
      tx_farmacologico: 'Origen distinto del tracto de salida o de los fascículos: betabloqueante o calcioantagonista no dihidropiridínico (I C). Del tracto de salida o fasciculares, si no se hace la ablación: betabloqueante, calcioantagonista o flecainida (IIa B). Betabloqueante si la carga sube con la frecuencia o el ejercicio; calcioantagonista de elección en la fascicular. Amiodarona nunca de primera línea (III C).',
      tx_intervencionista: 'Ablación con catéter de primera línea en las sintomáticas del tracto de salida del VD o de los fascículos (I B). En otros orígenes, ablación o flecainida (IIa C). Asintomáticas con más del 20% de extrasístoles al día de forma repetida: puede considerarse la ablación (IIb B).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Si hay cardiopatía estructural, la conducta la marca esa cardiopatía y su riesgo de muerte súbita.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Ingreso si se asocian a síncope de probable origen arrítmico.',
      seguimiento_ambulatorio: 'Holter y ecocardiograma periódicos si la carga supera el 10%; reevaluar si cambian los síntomas.',
      pronostico: 'Las idiopáticas tienen buen pronóstico. La carga es el principal predictor de miocardiopatía: el umbral mínimo es alrededor del 10% y el riesgo sube por encima del 20%.',
      algoritmo: [
        'Extrasístoles o TV no sostenida halladas',
        'Historia, ECG de 12 derivaciones y ecocardiograma',
        '¿Síncope arrítmico, TV rápida o extrasístole de acoplamiento corto? Estudio de alto riesgo',
        'Holter: carga',
        'Idiopáticas sintomáticas: ablación o fármacos',
        'Carga de más del 10%: vigilar la FEVI'
      ]
    },
    {
      nombre: 'Canalopatías: QT largo, Brugada y TV polimórfica catecolaminérgica',
      color: '#8c2e2e',
      definicion: 'Enfermedades eléctricas primarias, con corazón estructuralmente normal y riesgo de arritmia ventricular y muerte súbita. Síndrome de QT largo: QT prolongado y arritmias desencadenadas sobre todo por activación adrenérgica. Síndrome de Brugada: patrón tipo 1 en las precordiales derechas. TV polimórfica catecolaminérgica: TV bidireccional o polimórfica provocada por el ejercicio o la emoción.',
      fisiopatologia: 'En el QT largo, los genes indiscutidos son KCNQ1, KCNH2 y SCN5A (QT largo 1, 2 y 3), con desencadenantes distintos: el ejercicio, el estrés emocional y el sueño. El patrón de Brugada puede aparecer espontáneo o inducirlo un bloqueante de los canales de sodio o la fiebre.',
      epidemiologia: 'QT largo autosómico dominante: prevalencia de 1 por 2500, edad media de presentación de 14 años; muerte súbita anual de menos del 0,5% en el asintomático sin tratar y de alrededor del 5% con síncope previo. El estudio genético identifica una mutación en el 75%.',
      factores_riesgo: [
        'Antecedente familiar de muerte súbita o de canalopatía',
        'Fármacos que alargan el QT o que elevan el ST en V1 y V2',
        'Hipopotasemia, hipomagnesemia e hipocalcemia',
        'Fiebre en el Brugada',
        'Cocaína, cannabis y exceso de alcohol en el Brugada',
        'Natación intensa (QT largo 1) y ruidos fuertes (QT largo 2)',
        'Embarazo y primer año posparto en el QT largo, sobre todo el 2'
      ],
      clinica: 'Síncope, parada o muerte súbita, a menudo en jóvenes. Respiración agónica nocturna en el Brugada. En la catecolaminérgica, síncope con el ejercicio o la emoción.',
      criterios_dx: 'QT largo: QTc de 480 ms o más en ECG repetidos, o puntuación de más de 3 (I C); con síncope arrítmico, un QTc de 460 a 479 ms basta para considerarlo (IIa C); una mutación patogénica lo diagnostica sea cual sea el QT (I C). Brugada: patrón tipo 1 espontáneo sin otra cardiopatía (I C). Catecolaminérgica: corazón y ECG normales con TV bidireccional o polimórfica provocada por el ejercicio o la emoción, o una mutación causal (I C).',
      laboratorio: 'Estudio genético y consejo genético en el QT largo, en el probando con Brugada (gen SCN5A) y en la sospecha de catecolaminérgica (I C). Potasio, magnesio y calcio, que se corrigen.',
      imagen: 'Ecocardiograma y, si hace falta, resonancia para comprobar que no hay otra cardiopatía, condición del diagnóstico.',
      complementarios: 'Prueba de esfuerzo en la catecolaminérgica; si no se puede hacer, provocación con adrenalina o isoproterenol (IIb C). No se hace la prueba con bloqueante del sodio si ya hubo un patrón tipo 1 (III C), ni la de adrenalina de rutina en el QT largo (III C). Holter implantable en el Brugada con síncope inexplicado (IIa C).',
      dx_diferencial: 'QT largo secundario a fármacos o electrólitos. Fenocopias del Brugada, que hay que excluir. Repolarización precoz, casi siempre benigna. Miocardiopatías con arritmia ventricular.',
      tx_medico: 'QT largo: evitar los fármacos que alargan el QT, corregir los electrólitos y evitar los desencadenantes de su genotipo (I C). Brugada: evitar los fármacos que elevan el ST en V1 y V2, la cocaína, el cannabis y el exceso de alcohol, y tratar la fiebre con antitérmicos (I C). Catecolaminérgica: evitar el deporte de competición, el ejercicio intenso y el estrés (I C).',
      tx_farmacologico: 'QT largo con QT prolongado: betabloqueante, mejor no selectivo como nadolol o propranolol (I B); mexiletina en el QT largo 3 (I C). Brugada: quinidina si hay indicación de DAI pero no se puede o se rechaza, o con descargas recurrentes (IIa C); isoproterenol en la tormenta eléctrica (IIa C). Catecolaminérgica: betabloqueante no selectivo en todos (I C), y flecainida añadida tras una parada (I C).',
      tx_intervencionista: 'DAI: en el QT largo tras una parada (I B) o sintomático pese al betabloqueante (I C); en el Brugada superviviente de una parada o con TV sostenida espontánea (I C), y con síncope arrítmico (IIa C); en la catecolaminérgica tras una parada, con betabloqueante y flecainida (I C). Denervación simpática cardiaca izquierda en el QT largo sintomático si el DAI está contraindicado o hay descargas múltiples (I C). En el Brugada asintomático no se hace ablación (III C).',
      criterios_uci: 'Tormenta eléctrica o parada recuperada.',
      criterios_tips: 'En el Brugada con descargas apropiadas recurrentes refractarias a fármacos, ablación de las extrasístoles desencadenantes o del sustrato epicárdico del tracto de salida del VD (IIa C).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Monitorización y corrección de electrólitos tras un evento.',
      seguimiento_ambulatorio: 'Calcular el riesgo arrítmico del QT largo según el genotipo y la duración del QTc antes de iniciar el tratamiento (IIa C). Estudio de los familiares.',
      pronostico: 'Los supervivientes de una parada con QT largo tienen un riesgo alto de recurrencia aun con betabloqueante (14% a 5 años), lo que justifica el DAI.',
      algoritmo: [
        'Síncope o parada en un joven con corazón normal',
        'ECG: QTc, patrón tipo 1 en V1 y V2 (también altas)',
        'Prueba de esfuerzo si el síncope fue con el ejercicio',
        'Medidas generales: fármacos, electrólitos, fiebre, desencadenantes',
        'Betabloqueante no selectivo en el QT largo y la catecolaminérgica',
        'DAI tras una parada; estudio genético y familiar'
      ]
    },
    {
      nombre: 'Marcapasos: indicación, modo y tipo',
      color: '#2f5d62',
      definicion: 'Dispositivo que detecta la actividad eléctrica propia y estimula cuando falta, para restablecer la frecuencia y la secuencia AV. Puede ser endocárdico transvenoso (unicameral auricular o ventricular, VDD o bicameral DDD), epicárdico, sin cables, o de estimulación del sistema de conducción (haz de His o área de la rama izquierda). Los de respuesta en frecuencia aceleran con la actividad mediante sensores.',
      fisiopatologia: 'La estimulación del VD activa los ventrículos de forma asincrónica y puede producir insuficiencia cardiaca inducida por la estimulación; por eso se programan algoritmos que la evitan. Perder la sincronía AV, como en la estimulación ventricular aislada en ritmo sinusal, produce el síndrome de marcapasos.',
      epidemiologia: 'Se implantan alrededor de 1 millón de marcapasos al año en el mundo, más del 80% en mayores de 65 años; las tasas varían de menos de 25 a más de 1000 por millón de habitantes entre países europeos.',
      factores_riesgo: [
        'Disfunción sinusal sintomática',
        'Bloqueo AV de alto grado o completo',
        'Bloqueo de rama alternante o bifascicular con estudio positivo',
        'Síncope reflejo cardioinhibidor de más de 40 años',
        'Bloqueo tras infarto, cirugía cardiaca o TAVI que no se resuelve'
      ],
      clinica: 'El síndrome de marcapasos (por pérdida de la sincronía AV) aparece en el 1 al 20% según las series.',
      criterios_dx: 'La indicación depende del trastorno, de los síntomas y de que no haya una causa transitoria corregible (ver la calculadora de indicación y la figura de indicaciones). La decisión es compartida con el paciente.',
      laboratorio: 'Antes del implante: hemograma, tiempo de protrombina, tiempo de tromboplastina parcial, creatinina y electrólitos.',
      imagen: 'Imagen cardiaca antes del implante para la cardiopatía estructural y la función del VI.',
      complementarios: 'Seguimiento a distancia: recomendado si cuesta acudir a la consulta (I A) y con componentes bajo alerta (I C); con él, la revisión presencial puede espaciarse hasta 24 meses (IIa A). Resonancia segura con sistemas condicionales siguiendo al fabricante (I A); con sistemas no condicionales, si no hay alternativa y no hay electrodos epicárdicos, abandonados o dañados (IIa B).',
      dx_diferencial: 'No aplica.',
      tx_medico: 'No implantar con fiebre: esperar al menos 24 h sin fiebre (III B). Decisión compartida, con ayudas a la decisión.',
      tx_farmacologico: 'Profilaxis antibiótica en la hora previa a la incisión (I A). No se hace puente con heparina en el anticoagulado (III A).',
      tx_intervencionista: 'Modo: en ritmo sinusal, DDD; en el bloqueo AV, DDD mejor que el ventricular (IIa A); en la FA permanente, ventricular con respuesta en frecuencia (I C). Marcapasos sin cables si no hay acceso venoso de las extremidades superiores o el riesgo de infección de la bolsa es alto, como en la hemodiálisis o la infección previa (IIa B). Haz de His como alternativa al VD con FEVI de más del 40% y estimulación prevista de más del 20% (IIb C).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Técnica: clorhexidina alcohólica (IIa B), vena cefálica o axilar de primera elección (IIa B), lavado de la bolsa con suero (IIa C) y sobre antibiótico en las reintervenciones (IIb B).',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Vigilar el hematoma, el neumotórax y el desplazamiento del electrodo tras el implante (ver la ficha de complicaciones).',
      seguimiento_ambulatorio: 'Seguimiento presencial o a distancia, que detecta antes las arritmias, el fallo del electrodo y el agotamiento de la batería (IIa B).',
      pronostico: 'En el bloqueo AV de alto grado mejora la supervivencia; en la disfunción sinusal, los síntomas y la calidad de vida.',
      algoritmo: [
        'Indicación por trastorno y síntomas, sin causa transitoria',
        'Decisión compartida',
        'Ritmo sinusal: DDD; FA permanente: ventricular con respuesta',
        'Sin acceso venoso o alto riesgo de infección: sin cables',
        'Profilaxis antibiótica en la hora previa, sin puente de heparina',
        'Seguimiento presencial o a distancia'
      ]
    },
    {
      nombre: 'Desfibrilador automático implantable',
      color: '#2f5d62',
      definicion: 'Dispositivo que detecta la TV y la FV y las trata con estimulación antitaquicardia o descarga. Puede ser transvenoso, subcutáneo (sin capacidad de estimular salvo tras la descarga) o portátil, un chaleco externo para quien todavía no es candidato.',
      fisiopatologia: 'Previene la muerte súbita arrítmica, no la arritmia: la ablación y los fármacos reducen las descargas. Su beneficio depende de que la muerte esperable sea arrítmica y no por otras causas.',
      epidemiologia: 'La muerte súbita cardiaca causa alrededor del 50% de las muertes cardiovasculares, y en hasta la mitad es la primera manifestación de la cardiopatía. Su incidencia es de unos 50 por 100 000 personas-año en la quinta y sexta décadas y de al menos 200 por 100 000 en la octava.',
      factores_riesgo: [
        'Superviviente de FV o TV mal tolerada sin causa reversible',
        'Cardiopatía coronaria con FEVI de 35% o menos y NYHA II a III',
        'Miocardiopatía dilatada con FEVI de 35% o menos',
        'Canalopatías con parada o síncope arrítmico',
        'Miocardiopatía dilatada con mutación de LMNA de alto riesgo'
      ],
      clinica: 'Casi el 20% de los portadores sufre ansiedad o depresión, asociadas a mayor mortalidad, y la angustia se debe más al miedo a la descarga que a haberla recibido.',
      criterios_dx: 'Prevención secundaria: FV o TV mal tolerada sin causa reversible (I A). Primaria coronaria: FEVI de 35% o menos con NYHA II a III tras al menos 3 meses de tratamiento óptimo (I A); de 30% o menos con NYHA I (IIa B); de 40% o menos con TV no sostenida e inducible (IIa B). Primaria en la miocardiopatía dilatada: FEVI de 35% o menos con NYHA II a III (IIa A). Solo si se espera una supervivencia de calidad de más de 1 año (I C), y no con arritmias incesantes hasta controlarlas (III C).',
      laboratorio: 'No aplica.',
      imagen: 'FEVI antes del alta en todo infarto (I B) y, si es de 40% o menos, de nuevo a las 6 a 12 semanas para decidir el DAI (I C). Resonancia con realce tardío en la miocardiopatía dilatada para estratificar el riesgo (IIa B).',
      complementarios: 'Estimulación ventricular programada en el síncope inexplicado tras un infarto (I C). Valorar siempre si el paciente se beneficia de un resincronizador con desfibrilador (I C).',
      dx_diferencial: 'No aplica.',
      tx_medico: 'Tratamiento óptimo de la cardiopatía. Valorar las preocupaciones sobre el dispositivo antes de que llegue la primera descarga, y hablar de la desactivación antes del implante y cuando la salud empeora de forma significativa.',
      tx_farmacologico: 'Amiodarona si el DAI está indicado pero no está disponible, está contraindicado o se rechaza (IIb C). Con TV recurrente o descargas pese al betabloqueante en la cardiopatía coronaria o dilatada, añadir amiodarona o cambiar a sotalol (IIa B). En la cardiopatía coronaria no se dan antiarrítmicos profilácticos distintos de los betabloqueantes (III A).',
      tx_intervencionista: 'DAI subcutáneo como alternativa al transvenoso si no se necesita estimulación por bradicardia, resincronización ni estimulación antitaquicardia (IIa B). Unicameral mejor que bicameral en prevención primaria sin indicación de estimulación auricular (I A), y electrodo de una sola bobina (IIa C).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'DAI portátil si hay indicación de prevención secundaria pero todavía no es candidato, por ejemplo durante el tratamiento de una infección tras extraer el sistema (IIa C), y en casos seleccionados en la fase precoz del infarto (IIb B). Programación con detección prolongada y umbrales altos (188 a 200/min o más) y discriminadores de TSV hasta 230/min.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Tras el implante, vigilar las complicaciones (ver la ficha de complicaciones de los dispositivos).',
      seguimiento_ambulatorio: 'Cribado de ansiedad y depresión, información sobre la conducción, la sexualidad y qué hacer ante una descarga. La resincronización y el DAI de prevención primaria en la insuficiencia cardiaca están en el tema de insuficiencia cardiaca.',
      pronostico: 'La edad reduce el beneficio: en los estudios MADIT, los 75 años o más predijeron la muerte no arrítmica, y en el DANISH el beneficio en la miocardiopatía no isquémica cayó con la edad.',
      algoritmo: [
        '¿Sobrevivió a una FV o TV mal tolerada sin causa reversible? DAI',
        '¿FEVI de 35% o menos tras 3 meses de tratamiento óptimo?',
        'Coronaria NYHA II a III: DAI (I A); dilatada: DAI (IIa A)',
        '¿Supervivencia de calidad de más de 1 año?',
        '¿Necesita estimular? Si no, subcutáneo; valorar resincronización',
        'Mientras no es candidato: chaleco'
      ]
    },
    {
      nombre: 'Tormenta eléctrica',
      color: '#5a2e2e',
      definicion: 'Complicación de la TV monomórfica, de la polimórfica, de las canalopatías y del portador de DAI (ver esas fichas). Arritmia ventricular que aparece 3 veces o más en 24 h, separadas al menos 5 minutos, y cada una requiere una intervención para terminar (estimulación antitaquicardia o descarga). La TV incesante recurre enseguida durante horas pese a terminarla.',
      fisiopatologia: 'El tono simpático alto perpetúa la tormenta, y por eso la sedación y el betabloqueante son parte del tratamiento.',
      epidemiologia: 'Es frecuente en los portadores de DAI.',
      factores_riesgo: [
        'Cardiopatía estructural con TV monomórfica previa',
        'Isquemia aguda',
        'Alteraciones electrolíticas y fármacos que alargan el QT',
        'Insuficiencia cardiaca descompensada',
        'Síndrome de Brugada'
      ],
      clinica: 'Desde TV asintomáticas terminadas por estimulación antitaquicardia hasta una inestabilidad eléctrica con descargas múltiples. Los pacientes sufren trastornos psicológicos, descompensación de la insuficiencia cardiaca y mayor mortalidad.',
      criterios_dx: 'Primero interrogar el dispositivo: las terapias por FA, TSV o sobredetección del electrodo son inapropiadas, y las de TV no sostenidas o de rachas que se terminan y reinician solas son innecesarias; en esos casos se desactivan las terapias. Después, la hemodinámica y el tipo de arritmia (monomórfica o polimórfica).',
      laboratorio: 'Corregir las causas reversibles: alteraciones electrolíticas, isquemia, hipoxemia y fiebre (I C).',
      imagen: 'Según la causa sospechada; coronariografía si hay isquemia.',
      complementarios: 'Interrogación del DAI y ECG de 12 derivaciones de la arritmia.',
      dx_diferencial: 'Descargas inapropiadas por FA o TSV o por fallo del electrodo. Rachas repetidas de TV no sostenida.',
      tx_medico: 'Sedación leve a moderada para aliviar la angustia y bajar el tono simpático (I C); sedación profunda o intubación si es intratable (IIa C).',
      tx_farmacologico: 'Con cardiopatía estructural, betabloqueante (mejor no selectivo) con amiodarona IV (I B). Torsade: magnesio IV con potasio (I C) e isoproterenol o estimulación si es por QT largo adquirido (I C). Brugada: isoproterenol (IIa C). Cardiopatía coronaria con TV polimórfica recurrente pese a otros antiarrítmicos: quinidina (IIb C).',
      tx_intervencionista: 'Ablación con catéter en la TV incesante o la tormenta por TV monomórfica refractaria a los antiarrítmicos (I B), y en la FV o TV polimórfica recurrente desencadenada por la misma extrasístole (IIa C). Modulación autonómica si la ablación no es posible o fracasa (IIb C).',
      criterios_uci: 'Siempre: monitorización, sedación, posible intubación y soporte.',
      criterios_tips: 'Reprogramación o desactivación de las terapias inapropiadas o innecesarias.',
      criterios_trasplante: 'Soporte circulatorio mecánico en la tormenta refractaria con choque cardiogénico (IIb C).',
      seguimiento_hospitalario: 'Monitorización continua y control de la causa; no se implanta un DAI con arritmias incesantes hasta controlarlas (III C).',
      seguimiento_ambulatorio: 'Ajuste de la programación y de los antiarrítmicos; valorar la ablación programada.',
      pronostico: 'Se asocia a mayor mortalidad, a descompensación de la insuficiencia cardiaca y a trastornos psicológicos.',
      algoritmo: [
        'Descargas repetidas: interrogar el DAI',
        '¿Inapropiadas o innecesarias? Reprogramar o desactivar',
        'Tormenta: hemodinámica y sedación',
        'Monomórfica: betabloqueante y amiodarona; ablación si refractaria',
        'Polimórfica: QT, isquemia; magnesio o isoproterenol según la causa',
        'Refractaria: sedación profunda, soporte mecánico'
      ]
    },
    {
      nombre: 'Complicaciones de los marcapasos y los desfibriladores',
      color: '#5a2e2e',
      definicion: 'Complicación de los marcapasos y los DAI (ver sus fichas). La mayoría aparece en el periodo perioperatorio, pero el riesgo persiste a largo plazo: del electrodo, hematoma, infección, neumotórax, perforación, interferencia con la tricúspide, síndrome de marcapasos y descargas inapropiadas.',
      fisiopatologia: 'El riesgo crece con la complejidad del dispositivo y con las reintervenciones. El hematoma de la bolsa favorece la infección.',
      epidemiologia: 'Cualquier complicación: 5 a 15%. Reintervención por el electrodo 1,0 a 5,9%; infección en los primeros 12 meses 0,7 a 1,7%; neumotórax 0,5 a 2,2%; perforación 0,3 a 0,7%; mortalidad a 30 días 0,8 a 1,4% (Tabla 12 de la ESC 2021). Riesgo de infección del sistema a lo largo de la vida: marcapasos 1,19%, DAI 1,91%, resincronizador con marcapasos 2,18% y con desfibrilador 3,35%.',
      factores_riesgo: [
        'Recambio, ampliación o revisión del electrodo',
        'Resincronizador o DAI frente a un marcapasos simple',
        'Sexo femenino (neumotórax, derrame pericárdico y hematoma)',
        'Operadores y centros con poco volumen, y procedimientos urgentes',
        'Infección previa, diálisis, estimulación transitoria previa',
        'Falta de profilaxis antibiótica'
      ],
      clinica: 'Hematoma o tumefacción de la bolsa, signos de infección local o sistémica, disnea brusca tras el implante (neumotórax), síntomas de síndrome de marcapasos y descargas sin arritmia ventricular.',
      criterios_dx: 'Interrogación del dispositivo para los problemas del electrodo, la detección y las descargas inapropiadas. Imagen según la sospecha (radiografía para el neumotórax y la posición del electrodo).',
      laboratorio: 'No aplica.',
      imagen: 'Radiografía de tórax tras el implante para el neumotórax y la posición de los electrodos.',
      complementarios: 'Interrogación del dispositivo; seguimiento a distancia para detectar pronto el fallo del electrodo.',
      dx_diferencial: 'Descarga apropiada por TV o FV frente a inapropiada por FA, TSV o sobredetección.',
      tx_medico: 'El hematoma suele tratarse de forma conservadora; se reopera solo con dolor intenso, sangrado persistente, distensión de la sutura o necrosis cutánea inminente. Muchos se evitan con una hemostasia cuidadosa y un buen manejo de los antiagregantes y anticoagulantes.',
      tx_farmacologico: 'Prevención: profilaxis antibiótica en la hora previa a la incisión (I A) y sin puente de heparina (III A). Descargas inapropiadas por FA pese a una programación óptima: tratamiento farmacológico o ablación (I C).',
      tx_intervencionista: 'Ablación en el portador de DAI con TSV recurrente que causa terapias inapropiadas (I C). Reintervención por desplazamiento o fallo del electrodo. Evacuación del hematoma solo con las indicaciones citadas.',
      criterios_uci: 'No aplica.',
      criterios_tips: 'Prevención: unicameral en prevención primaria sin necesidad de estimular la aurícula (I A), clorhexidina, vena cefálica o axilar, sobre antibiótico en reintervenciones, y no implantar con fiebre.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'Vigilar la bolsa, la respiración y la detección en las primeras horas.',
      seguimiento_ambulatorio: 'Seguimiento presencial o a distancia.',
      pronostico: 'La evacuación del hematoma multiplica por unos 15 el riesgo de infección, y el hematoma se asocia a estancia más larga y a mayor mortalidad hospitalaria (2,0% frente a 0,7%).',
      algoritmo: [
        'Tras el implante: bolsa, respiración, detección',
        'Hematoma: conservador; reoperar solo con indicación',
        'Descargas: interrogar; ¿apropiadas o no?',
        'Inapropiadas por TSV: ablación; por FA: fármacos o ablación',
        'Prevenir: antibiótico, sin puente, sin fiebre, menos complejidad'
      ]
    },
    {
      nombre: 'Miocardiopatía inducida por extrasístoles',
      color: '#5a2e2e',
      definicion: 'Complicación de las extrasístoles ventriculares frecuentes (ver esa ficha). Disfunción del VI secundaria y reversible, en un paciente sin otra cardiopatía, o agravada por las extrasístoles en quien ya la tiene.',
      fisiopatologia: 'La carga de extrasístoles es el predictor independiente más fuerte. Predicen además el remodelado adverso el eje superior de la extrasístole, el origen epicárdico, la TV no sostenida, un intervalo de acoplamiento más corto y el sexo masculino.',
      epidemiologia: 'Una carga de al menos el 10% parece el umbral mínimo para desarrollarla, y el riesgo aumenta por encima del 20%. La carga fluctúa de un día a otro.',
      factores_riesgo: [
        'Carga de extrasístoles de 10% o más',
        'Eje superior y origen epicárdico',
        'TV no sostenida asociada',
        'Intervalo de acoplamiento corto',
        'Sexo masculino'
      ],
      clinica: 'Insuficiencia cardiaca o FEVI reducida en un paciente con extrasístoles frecuentes, a veces asintomáticas.',
      criterios_dx: 'Con FEVI reducida sin explicación y una carga de al menos el 10%, hay que considerarla (IIa C). Con una carga menor, buscar otra causa y repetir el Holter.',
      laboratorio: 'No aplica.',
      imagen: 'Resonancia en la sospecha (IIa B).',
      complementarios: 'Holter repetido por las fluctuaciones de la carga.',
      dx_diferencial: 'Otras miocardiopatías con extrasístoles secundarias.',
      tx_medico: 'Tratamiento de la insuficiencia cardiaca mientras se suprimen las extrasístoles.',
      tx_farmacologico: 'Antiarrítmicos si la ablación no se desea, es de alto riesgo o fracasa (IIa C); flecainida solo en casos seleccionados (portadores de DAI, disfunción solo moderada). Con cardiopatía estructural, amiodarona o ablación (IIa B).',
      tx_intervencionista: 'Ablación con catéter cuando la miocardiopatía se sospecha causada por extrasístoles frecuentes y sobre todo monomorfas (I C). En el no respondedor a la resincronización por extrasístoles que limitan la estimulación biventricular, ablación o antiarrítmicos (IIa C).',
      criterios_uci: 'No aplica.',
      criterios_tips: 'No aplica.',
      criterios_trasplante: 'No aplica.',
      seguimiento_hospitalario: 'No aplica.',
      seguimiento_ambulatorio: 'Ecocardiograma tras suprimir las extrasístoles para comprobar la recuperación.',
      pronostico: 'Es una causa reversible de disfunción del VI: se reconoce como secundaria y mejora al suprimir las extrasístoles.',
      algoritmo: [
        'FEVI reducida sin explicación',
        'Holter: ¿carga de 10% o más?',
        'Resonancia',
        'Ablación de las extrasístoles monomorfas',
        'Si no: antiarrítmico (amiodarona si hay cardiopatía)'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Lo que se vigila depende de la arritmia. En la bradicardia, el ritmo y la perfusión hasta corregir la causa o estimular. En la taquicardia ventricular, el ritmo, los electrólitos y el QT, con un desfibrilador al lado mientras se infunden antiarrítmicos. Tras un implante, la bolsa, la respiración y la detección.',
    parametros: [
      'Ritmo cardiaco continuo y frecuencia',
      'Presión arterial y signos de mala perfusión',
      'QT en ritmo sinusal y tras cada fármaco que lo alargue',
      'Potasio y magnesio',
      'Bolsa del dispositivo y radiografía tras el implante',
      'Interrogación del dispositivo ante descargas'
    ],
    criterios_uci_general: 'Arritmia con compromiso cardiopulmonar que no se resuelve, necesidad de estimulación transitoria o de perfusión de vasoactivos o antiarrítmicos, TV polimórfica o tormenta eléctrica.',
    criterios_tips_general: 'Estimulación transitoria, cardioversión, ablación, marcapasos y DAI según las fichas.',
    criterios_trasplante_general: 'Soporte circulatorio mecánico en la tormenta refractaria con choque cardiogénico (IIb C).',
    prevencion: 'Evitar los fármacos que alargan el QT y corregir los electrólitos en todo paciente con riesgo de torsade. Tratar la causa de la bradicardia antes de pensar en un marcapasos. Valorar la FEVI antes del alta tras un infarto y de nuevo a las 6 a 12 semanas para decidir el DAI. Profilaxis antibiótica en todo implante. Estudiar a los familiares de las canalopatías y de las muertes súbitas inexplicadas.'
  }
};

export const compCites = {
  'Bradicardia con pulso: abordaje urgente': {
    definicion: [3], fisiopatologia: [1, 3], epidemiologia: [1], factores_riesgo: [3], clinica: [3],
    criterios_dx: [3], laboratorio: [1], imagen: [1], complementarios: [3], dx_diferencial: [3],
    tx_medico: [3], tx_farmacologico: [3], tx_intervencionista: [1, 3], criterios_tips: [1],
    seguimiento_hospitalario: [1], seguimiento_ambulatorio: [1], pronostico: [3]
  },
  'Disfunción del nódulo sinusal': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], pronostico: [1]
  },
  'Bloqueo auriculoventricular': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], dx_diferencial: [1],
    tx_medico: [1], tx_farmacologico: [1, 3], tx_intervencionista: [1], criterios_uci: [1],
    criterios_tips: [1], seguimiento_hospitalario: [1], pronostico: [1]
  },
  'Bloqueo de rama y síncope': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1],
    imagen: [1], complementarios: [1], tx_medico: [1], tx_intervencionista: [1], criterios_tips: [1],
    pronostico: [1]
  },
  'Taquicardia con pulso: abordaje urgente': {
    definicion: [3], fisiopatologia: [3], epidemiologia: [2], clinica: [3, 2], criterios_dx: [3, 2],
    laboratorio: [2], imagen: [2], complementarios: [3, 2], dx_diferencial: [3], tx_medico: [3],
    tx_farmacologico: [3], tx_intervencionista: [3], criterios_tips: [3], seguimiento_hospitalario: [3],
    pronostico: [3]
  },
  'Taquicardia regular de QRS estrecho y preexcitación': {
    definicion: [3], fisiopatologia: [3, 2], epidemiologia: [2, 3], clinica: [3, 2], criterios_dx: [3, 2],
    complementarios: [3], dx_diferencial: [3], tx_medico: [3], tx_farmacologico: [3],
    tx_intervencionista: [3, 2], seguimiento_hospitalario: [3], pronostico: [3, 2]
  },
  'Taquicardia ventricular monomórfica sostenida': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2],
    criterios_dx: [2], laboratorio: [2], imagen: [2], complementarios: [2], dx_diferencial: [2],
    tx_medico: [2], tx_farmacologico: [2, 3], tx_intervencionista: [2], criterios_tips: [2],
    seguimiento_hospitalario: [2]
  },
  'Taquicardia ventricular polimórfica y torsade de pointes': {
    definicion: [2], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [2, 3], clinica: [3],
    criterios_dx: [3], laboratorio: [2], imagen: [2], dx_diferencial: [3], tx_medico: [2, 3],
    tx_farmacologico: [2, 3], tx_intervencionista: [3, 2], criterios_tips: [2], criterios_trasplante: [2],
    pronostico: [3]
  },
  'Extrasístoles ventriculares y TV no sostenida': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2],
    criterios_dx: [2], laboratorio: [2], imagen: [2], complementarios: [2], dx_diferencial: [2],
    tx_medico: [2], tx_farmacologico: [2], tx_intervencionista: [2], pronostico: [2]
  },
  'Canalopatías: QT largo, Brugada y TV polimórfica catecolaminérgica': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2],
    criterios_dx: [2], laboratorio: [2], imagen: [2], complementarios: [2], dx_diferencial: [2],
    tx_medico: [2], tx_farmacologico: [2], tx_intervencionista: [2], criterios_tips: [2],
    seguimiento_ambulatorio: [2], pronostico: [2]
  },
  'Marcapasos: indicación, modo y tipo': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1],
    criterios_dx: [1], laboratorio: [1], imagen: [1], complementarios: [1], tx_medico: [1],
    tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1], seguimiento_ambulatorio: [1],
    pronostico: [1]
  },
  'Desfibrilador automático implantable': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2],
    criterios_dx: [2], imagen: [2], complementarios: [2], tx_medico: [2], tx_farmacologico: [2],
    tx_intervencionista: [2], criterios_tips: [2], seguimiento_ambulatorio: [2], pronostico: [2]
  },
  'Tormenta eléctrica': {
    definicion: [2], epidemiologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2],
    tx_medico: [2], tx_farmacologico: [2], tx_intervencionista: [2], criterios_trasplante: [2],
    seguimiento_hospitalario: [2], pronostico: [2]
  },
  'Complicaciones de los marcapasos y los desfibriladores': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], criterios_dx: [1, 2],
    tx_medico: [1], tx_farmacologico: [1, 2], tx_intervencionista: [2, 1], criterios_tips: [2, 1],
    pronostico: [1]
  },
  'Miocardiopatía inducida por extrasístoles': {
    definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], criterios_dx: [2],
    imagen: [2], complementarios: [2], tx_farmacologico: [2], tx_intervencionista: [2]
  }
};

export const estigmasTitulo = 'Lo que hay que buscar ante una arritmia';
export const estigmas = [
  { s: 'Frecuencia por debajo de 50 con hipotensión o confusión', p: 'Bradicardia inestable', desc: 'Compromiso cardiopulmonar: atropina 1 mg cada 3 a 5 minutos hasta 3 mg, y si falla estimulación o perfusión de dopamina o adrenalina.' },
  { s: 'Bradicardia en un paciente con betabloqueante, calcioantagonista o digoxina', p: 'Causa farmacológica', desc: 'Los efectos adversos de fármacos fueron la primera causa (21%) en un estudio de bradicardias en urgencias; retirarlos antes de pensar en el marcapasos.' },
  { s: 'Taquicardia de QRS ancho en un paciente con infarto previo', p: 'TV monomórfica', desc: 'La mayoría de las TV monomórficas sostenidas asientan sobre una cardiopatía estructural. Nunca verapamilo ni diltiazem en el QRS ancho de mecanismo dudoso.' },
  { s: 'Taquicardia rápida, ancha e irregular', p: 'FA preexcitada', desc: 'Puede imitar una TV. No se dan adenosina, betabloqueantes, calcioantagonistas, digoxina ni amiodarona IV, porque aceleran la conducción por la vía y pueden llevar a FV.' },
  { s: 'Rubor y sensación de muerte inminente tras la adenosina', p: 'Dosis adecuada', desc: 'Indican que la adenosina llegó; si la taquicardia no se modifica, el nodo no forma parte del circuito o la dosis fue insuficiente.' },
  { s: 'Torsade tras un fármaco que alarga el QT, con bradicardia o pausas', p: 'QT largo adquirido', desc: 'Magnesio IV con potasio y retirar el fármaco; si recurre, isoproterenol o estimulación para subir la frecuencia.' },
  { s: 'Elevación en cúpula del ST en V1 y V2 durante la fiebre', p: 'Síndrome de Brugada', desc: 'La fiebre puede desenmascarar el patrón tipo 1; tratarla con antitérmicos y evitar los fármacos que elevan el ST en las precordiales derechas.' },
  { s: 'Síncope con el ejercicio o la emoción en un joven con corazón normal', p: 'Canalopatía', desc: 'TV polimórfica catecolaminérgica o QT largo 1; la prueba de esfuerzo es diagnóstica en la catecolaminérgica.' }
];

export const escalaRefs = {
  'Compromiso cardiopulmonar en la arritmia con pulso': [3],
  'Bradicardia con pulso: tratamiento urgente (calculadora disponible)': [3],
  'Taquicardia con pulso: primer paso (calculadora disponible)': [3, 2],
  'Definiciones de las arritmias ventriculares': [2],
  'Grados del bloqueo auriculoventricular': [1],
  'Indicación de marcapasos (calculadora disponible)': [1],
  'Incompetencia cronotrópica': [1],
  'Puntuación modificada del QT largo (calculadora disponible)': [2],
  'Patrón de Brugada tipo 1': [2],
  'Extrasístoles ventriculares: carga y conducta (calculadora disponible)': [2],
  'Morfologías de la TV idiopática': [2],
  'Tormenta eléctrica': [2],
  'Indicaciones del DAI': [2]
};

export const escalaCalc = {
  'Bradicardia con pulso: tratamiento urgente (calculadora disponible)': 'bradicardiaConPulso',
  'Taquicardia con pulso: primer paso (calculadora disponible)': 'taquicardiaConPulso',
  'Indicación de marcapasos (calculadora disponible)': 'indicacionMarcapasos',
  'Puntuación modificada del QT largo (calculadora disponible)': 'puntuacionQtLargo',
  'Extrasístoles ventriculares: carga y conducta (calculadora disponible)': 'extrasistolesVentriculares'
};

export const compGroups = [
  { title: 'Bradiarritmias', items: ['Bradicardia con pulso: abordaje urgente', 'Disfunción del nódulo sinusal', 'Bloqueo auriculoventricular', 'Bloqueo de rama y síncope'] },
  { title: 'Taquicardias con pulso', items: ['Taquicardia con pulso: abordaje urgente', 'Taquicardia regular de QRS estrecho y preexcitación'] },
  { title: 'Arritmias ventriculares', items: ['Taquicardia ventricular monomórfica sostenida', 'Taquicardia ventricular polimórfica y torsade de pointes', 'Extrasístoles ventriculares y TV no sostenida', 'Canalopatías: QT largo, Brugada y TV polimórfica catecolaminérgica'] },
  { title: 'Dispositivos', items: ['Marcapasos: indicación, modo y tipo', 'Desfibrilador automático implantable'] },
  { title: 'Complicaciones', items: ['Tormenta eléctrica', 'Complicaciones de los marcapasos y los desfibriladores', 'Miocardiopatía inducida por extrasístoles'] }
];

export const complicacionesIntro = 'Las fichas van en dos niveles. Las DOCE primeras son las arritmias, su manejo urgente y los dispositivos, con los campos completos. Las TRES últimas son complicaciones: su definición dice de qué fichas dependen. Este tema no repite lo que ya está en otros: la parada y la energía de la descarga en Soporte vital avanzado, la fibrilación auricular y el flutter en Fibrilación auricular, el DAI de prevención primaria y la resincronización en la insuficiencia cardiaca en Insuficiencia cardiaca, las arritmias de cada miocardiopatía en Miocardiopatías y el portador de un dispositivo ante la cirugía en Valoración preoperatoria. El tratamiento crónico de la taquicardia supraventricular no se escribe porque su guía no está en el repositorio.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_tips: 'Procedimientos y dispositivos',
  criterios_trasplante: 'Soporte avanzado',
  monitorizacionTitulo: 'Vigilancia en el hospital',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Ante una arritmia, la primera pregunta no es cuál es, sino si está comprometiendo la perfusión y si es la causa de ese compromiso. Después, el ECG de 12 derivaciones dice casi todo: en la bradicardia, si es sinusal o un bloqueo y de qué grado; en la taquicardia, la anchura del QRS, la regularidad y la morfología. Y en todas, las causas reversibles: fármacos, electrólitos, isquemia, hipoxemia y tiroides.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Escalas y criterios' },
  { id: 'complicaciones', label: 'Arritmias, dispositivos y complicaciones' },
  { id: 'seguimiento', label: 'Vigilancia y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'ARRITMIAS', color: '#2f5d62', target: 'definicion' },
  branches: [
    { title: 'Bradicardia', sub: 'Menos de 50 con síntomas', color: '#3d5a73', target: 'diagnostico', leaves: [
      { title: 'Inestable', sub: 'Atropina y estimulación', color: '#8c2e2e', target: 'complicaciones' },
      { title: 'Estable', sub: 'Causa y marcapasos', color: '#3f6b52', target: 'complicaciones' }
    ] },
    { title: 'Taquicardia', sub: 'Estabilidad y QRS', color: '#7a3b2e', target: 'diagnostico', leaves: [
      { title: 'QRS estrecho', sub: 'Vagales y adenosina', color: '#3f6b52', target: 'complicaciones' },
      { title: 'QRS ancho', sub: 'Antiarrítmico o choque', color: '#8c2e2e', target: 'complicaciones' }
    ] },
    { title: 'Polimórfica', sub: 'Descarga; mirar el QT', color: '#8c2e2e', target: 'complicaciones' },
    { title: 'Canalopatías', sub: 'QT, Brugada, ejercicio', color: '#6b2e45', target: 'clasificacion' },
    { title: 'Dispositivos', sub: 'Marcapasos y DAI', color: '#2f5d62', target: 'complicaciones' },
    { title: 'Prevención', sub: 'QT, causa, FEVI', color: '#3d5a73', target: 'seguimiento' }
  ]
};

export const diagCites = { laboratorio: [2, 1], no_invasivos: [2, 1], imagen: [2] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = [];
export const figurasClasificacion = ['indicaciones-marcapasos'];

export const figuras = {
  'taquicardia-con-pulso': {
    titulo: 'Taquicardia con pulso: qué hacer según la estabilidad y el QRS',
    fuente: 'Wigginton JG, et al. Part 9: Adult Advanced Life Support: 2025 AHA Guidelines. Circulation 2025, Figura 6; Zeppenfeld K, et al. 2022 ESC Guidelines for ventricular arrhythmias. Eur Heart J 2022, Figura 9.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Situación</th><th>Primer paso</th><th>Qué no hacer</th></tr></thead>
          <tbody>
            <tr><td class="figure-org"><span class="figure-tag fail">Inestable</span></td><td>Cardioversión sincronizada, sedando si se puede; adenosina si es de QRS estrecho regular y no retrasa la descarga</td><td>Tratar con descarga una taquicardia sinusal secundaria</td></tr>
            <tr><td class="figure-org">QRS estrecho regular</td><td>Maniobras vagales; adenosina 6 mg en bolo rápido y después 12 mg; diltiazem, verapamilo o betabloqueante</td><td>Adenosina en el asma</td></tr>
            <tr><td class="figure-org">QRS ancho regular monomorfo</td><td>Adenosina solo si es regular y monomorfa; procainamida 20 a 50 mg/min hasta 17 mg/kg, amiodarona 150 mg en 10 minutos o sotalol</td><td><span class="figure-tag fail">Verapamilo y diltiazem</span></td></tr>
            <tr><td class="figure-org">Rápida, ancha e irregular</td><td>Pensar en FA preexcitada; cardioversión si es inestable</td><td><span class="figure-tag fail">Adenosina, betabloqueante, calcioantagonista, digoxina o amiodarona IV</span></td></tr>
            <tr><td class="figure-org"><span class="figure-tag fail">Polimórfica</span></td><td>Descarga no sincronizada a máxima energía; magnesio si el QT es largo</td><td>Magnesio de rutina con QT normal</td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">Antes de todo, una pregunta: <strong>¿la taquicardia causa el compromiso</strong> (hipotensión, alteración aguda del estado mental, choque, dolor isquémico o insuficiencia cardiaca aguda) <strong>o es consecuencia de otra cosa</strong>? Con un antiarrítmico en marcha, el desfibrilador al lado: cualquiera puede convertir la taquicardia en una forma más rápida e inestable. La energía de la descarga está en el tema de Soporte vital avanzado.</div>`
  },
  'indicaciones-marcapasos': {
    titulo: 'Indicaciones de marcapasos en la bradicardia y los trastornos de conducción',
    fuente: 'Glikson M, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J 2021, tablas de recomendaciones de las secciones 5.1 a 5.4.',
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Trastorno</th><th>Cuándo</th><th>Clase</th></tr></thead>
          <tbody>
            <tr><td class="figure-org">Disfunción sinusal</td><td>Síntomas claramente atribuibles; forma bradicardia-taquicardia sintomática</td><td><span class="figure-tag">I B</span></td></tr>
            <tr><td class="figure-org">Bloqueo AV Mobitz II, 2:1 infranodal, avanzado o completo</td><td>Aunque no dé síntomas, sin causa reversible; también con FA</td><td><span class="figure-tag">I C</span></td></tr>
            <tr><td class="figure-org">Bloqueo AV tipo 1 (Wenckebach)</td><td>Si da síntomas o es intra o infrahisiano</td><td><span class="figure-tag dys">IIa C</span></td></tr>
            <tr><td class="figure-org">Primer grado</td><td>PR de más de 0,3 s con síntomas atribuibles</td><td><span class="figure-tag dys">IIa C</span></td></tr>
            <tr><td class="figure-org">Bloqueo de rama alternante</td><td>Con o sin síntomas</td><td><span class="figure-tag">I C</span></td></tr>
            <tr><td class="figure-org">Bifascicular con síncope</td><td>HV de 70 ms o más o bloqueo intra o infrahisiano en el estudio</td><td><span class="figure-tag">I B</span></td></tr>
            <tr><td class="figure-org">Síncope reflejo, más de 40 años</td><td>Pausa documentada, seno carotídeo cardioinhibidor o asistolia en la mesa basculante: bicameral</td><td><span class="figure-tag">I A</span></td></tr>
            <tr><td class="figure-org">Bradicardia asintomática o por causa transitoria corregible; bloqueo de rama asintomático</td><td>No se estimula</td><td><span class="figure-tag fail">III</span></td></tr>
          </tbody>
        </table>
      </div>
      <div class="figure-grade-box">Tras un infarto se espera <strong>al menos 5 días</strong> antes del marcapasos definitivo (I C), y no se implanta si el bloqueo se resuelve (III B). En ritmo sinusal el modo es el <strong>DDD</strong>; en la FA permanente, el <strong>ventricular con respuesta en frecuencia</strong> (I C).</div>`
  }
};
