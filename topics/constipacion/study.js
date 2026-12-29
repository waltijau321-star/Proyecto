// topics/constipacion/study.js - banco de preguntas, caso guiado y tarjetas.
// Lo que se afirma sale de content.js, que lleva la cita. Los casos son propios.

export const quiz = [
  { q: '¿Qué frecuencia de evacuación se considera normal?', options: ['De 2 al día a 1 por semana', 'De 3 al día a 3 por semana', 'De 1 al día a 1 cada 2 días', 'De 1 al día a 5 por semana'], correct: 1, dificultad: 'facil', explanation: 'No evacuar a diario no es estreñimiento. Pesan más el esfuerzo y las heces duras.' },
  { q: 'Mujer de 45 años, estreñida desde hace 10 años, sin alarma y con exploración normal. ¿Qué estudio pides?', options: ['Colonoscopia completa', 'Tránsito con marcadores', 'Biometría hemática', 'Calcio y tirotropina'], correct: 2, dificultad: 'facil', explanation: 'Es lo único que se pide a todos. Lo demás, solo si un dato lo sugiere o si el tratamiento falla.' },
  { q: 'Hombre de 58 años con estreñimiento desde hace 2 meses y hemoglobina de 10 g/dL. ¿Qué sigue?', options: ['Colonoscopia', 'Psilio por 4 semanas', 'Placa de abdomen', 'Manometría del ano'], correct: 0, dificultad: 'facil', explanation: 'Cambio reciente y anemia son alarma: hay que descartar cáncer de colon.' },
  { q: 'Estreñimiento de un año con dolor cada semana que mejora al evacuar. Sin alarma. ¿Qué diagnóstico es más probable?', options: ['Defecación disinérgica', 'Tránsito lento del colon', 'Estreñimiento funcional', 'Intestino irritable'], correct: 3, dificultad: 'intermedio', explanation: 'El dolor semanal ligado a evacuar hace la diferencia. Los dos cuadros se enciman mucho.' },
  { q: 'Al pedirle que puje durante el tacto rectal, el ano se aprieta. ¿Qué sospechas?', options: ['Defecación disinérgica', 'Inercia del colon', 'Enfermedad de Hirschsprung', 'Lesión de la médula'], correct: 0, dificultad: 'facil', explanation: 'Al pujar, el ano debe relajarse. Se confirma con el balón y la manometría.' },
  { q: 'Falló el polietilenglicol con bisacodilo, bien tomados. ¿Qué prueba va primero?', options: ['Manometría y balón', 'Tránsito con marcadores', 'Colonoscopia con biopsias', 'Manometría del colon entero'], correct: 0, dificultad: 'intermedio', explanation: 'Primero se descarta disinergia: hasta la mitad de esas personas tiene además tránsito lento, y mejora al tratarla.' },
  { q: 'Se expulsa un balón comercial de 50 mL. ¿Cuál es el límite normal?', options: ['10 minutos', '1 minuto', '3 minutos', '5 minutos'], correct: 1, dificultad: 'intermedio', explanation: 'Con sonda Foley el límite sube a 2 minutos.' },
  { q: 'Mujer con pujo largo, balón de 4 minutos y manometría sin relajación del ano. ¿Qué tratamiento eliges?', options: ['Biorretroalimentación', 'Estimulador sacro', 'Resección del colon', 'Toxina en el esfínter'], correct: 0, dificultad: 'facil', explanation: 'Mejora a 70 u 80 de cada 100. La toxina y el estimulador no se recomiendan.' },
  { q: 'Placa al quinto día después de tomar 24 marcadores: quedan 14. El balón y la manometría son normales. ¿Qué tiene?', options: ['Disinergia', 'Tránsito lento', 'Pseudoobstrucción', 'Tránsito normal'], correct: 1, dificultad: 'intermedio', explanation: 'Quedar 5 o más es anormal. Sin disinergia, el problema está en el colon.' },
  { q: '¿Qué fibra tiene mejor evidencia para el estreñimiento?', options: ['Inulina', 'Metilcelulosa', 'Salvado', 'Psilio'], correct: 3, dificultad: 'facil', explanation: 'Se empieza con 5 g al día y se sube cada semana. La inulina da más gases.' },
  { q: 'La fibra soluble no bastó después de 4 semanas. ¿Qué agregas?', options: ['Polietilenglicol, 17 g al día', 'Lubiprostona, 24 µg cada 12 horas', 'Linaclotida, 290 µg al día', 'Docusato, 100 mg cada 12 horas'], correct: 0, dificultad: 'facil', explanation: 'Es eficaz, seguro y barato, con recomendación fuerte. Los de receta van después.' },
  { q: 'Hombre con depuración de creatinina de 18 mL/min y estreñimiento. ¿Qué laxante debe evitar?', options: ['Polietilenglicol', 'Bisacodilo', 'Óxido de magnesio', 'Lactulosa'], correct: 2, dificultad: 'facil', explanation: 'El riñón no elimina el magnesio y puede acumularse. Tampoco se usan fosfatos.' },
  { q: 'Anciana frágil con enfermedad renal que necesita un enema. ¿Cuál debe evitarse?', options: ['Aceite mineral', 'Solución salina tibia', 'Agua tibia', 'Fosfato de sodio'], correct: 3, dificultad: 'intermedio', explanation: 'Puede subir el fósforo, bajar el calcio y dañar el riñón.' },
  { q: 'Se indica prucaloprida a una mujer con depuración de 25 mL/min. ¿Qué dosis corresponde?', options: ['1 mg al día', '4 mg al día', '2 mg al día', '2 mg cada 12 horas'], correct: 0, dificultad: 'dificil', explanation: 'La dosis habitual es de 2 mg. Baja a 1 mg si la depuración es menor de 30 mL/min.' },
  { q: '¿En quién está contraindicada la prucaloprida?', options: ['Persona mayor de 65 años', 'Persona con hipotiroidismo tratado', 'Persona con enfermedad de Crohn', 'Persona con diabetes tipo 2'], correct: 2, dificultad: 'intermedio', explanation: 'Tampoco se da en colitis ulcerosa, obstrucción, perforación ni megacolon tóxico.' },
  { q: 'Pide algo natural en lugar de fibra en polvo. ¿Qué opción tiene respaldo en ensayos?', options: ['Kiwi, 2 a 3 al día', 'Plátano, 2 a 3 al día', 'Papaya, una taza al día', 'Yogur, dos tazas al día'], correct: 0, dificultad: 'intermedio', explanation: 'Por al menos 4 semanas. Funciona como el psilio y molesta menos. La ciruela también tiene respaldo.' },
  { q: 'Se inicia morfina por dolor crónico. ¿Qué se hace con el intestino?', options: ['Enema cada tercer día', 'Psilio si deja de evacuar', 'Polietilenglicol desde hoy', 'Naloxegol desde hoy'], correct: 2, dificultad: 'facil', explanation: 'El laxante se inicia con el opioide. El antagonista periférico es para cuando el laxante falla.' },
  { q: 'Toma oxicodona, polietilenglicol y sen a diario. Su índice de función intestinal es de 62 y no hay obstrucción. ¿Qué agregas?', options: ['Docusato', 'Loperamida', 'Psilio', 'Naldemedina'], correct: 3, dificultad: 'intermedio', explanation: 'Con 30 o más pese a laxantes, toca un antagonista periférico. Al iniciarlo, suspender o bajar el laxante.' },
  { q: 'El índice de función intestinal bajó de 60 a 52 con el nuevo laxante. ¿Cómo lo interpretas?', options: ['El problema empeoró', 'El cambio es insuficiente', 'El cambio es importante', 'El problema se controló'], correct: 1, dificultad: 'dificil', explanation: 'Se necesita bajar 12 puntos. Además sigue arriba de 30.' },
  { q: '¿Qué hallazgo prohíbe usar metilnaltrexona?', options: ['Creatinina de 1,8 mg/dL', 'Dosis alta de morfina por vía oral', 'Uso de fentanilo en parche', 'Tumor que obstruye el colon'], correct: 3, dificultad: 'intermedio', explanation: 'Puede perforar el intestino.' },
  { q: 'Hombre con Parkinson: la levodopa le tarda más en hacer efecto y evacúa cada 5 días. ¿Qué haces primero?', options: ['Metoclopramida diaria', 'Polietilenglicol diario', 'Doble dosis de levodopa', 'Trihexifenidilo cada 8 horas'], correct: 1, dificultad: 'intermedio', explanation: 'El intestino lento retrasa la absorción. Los otros fármacos empeoran el estreñimiento o el Parkinson.' },
  { q: 'Mujer de 84 años en cama, con escurrimiento de heces líquidas desde ayer. ¿Qué haces primero?', options: ['Cultivo de heces', 'Loperamida oral', 'Tacto rectal', 'Colonoscopia'], correct: 2, dificultad: 'facil', explanation: 'Puede ser rebosamiento por impactación. La loperamida lo empeoraría.' },
  { q: 'Hombre de 80 años con demencia, impactado, con fiebre y presión de 86/50. Abdomen distendido, sin dolor claro. ¿Qué estudio pides?', options: ['Colonoscopia urgente', 'Enema con bario', 'Tomografía con contraste', 'Ultrasonido de abdomen'], correct: 2, dificultad: 'intermedio', explanation: 'Sospecha de colitis estercorácea. El 60 % no refiere dolor.' },
  { q: 'La tomografía muestra masa de heces en sigmoides, pared gruesa y aire libre. ¿Qué indicas?', options: ['Extracción con el dedo', 'Cirugía urgente', 'Descompresión endoscópica', 'Enema y vigilancia'], correct: 1, dificultad: 'facil', explanation: 'El aire libre es perforación. Líquidos y antibiótico de amplio espectro mientras llega a quirófano.' },
  { q: 'Tercer día de una cirugía de cadera. Ciego de 10 cm, sin obstrucción ni peritonitis en la tomografía. ¿Qué haces hoy?', options: ['Cecostomía por endoscopia', 'Ayuno, sondas y electrolitos', 'Colonoscopia para sacar aire', 'Polietilenglicol por la sonda'], correct: 1, dificultad: 'intermedio', explanation: 'Con 12 cm o menos, medidas generales por 48 a 72 horas. Sin laxantes.' },
  { q: 'Pseudoobstrucción que no cede en 72 horas. Ciego de 11 cm. ¿Qué fármaco usas, con monitor?', options: ['Neostigmina', 'Ondansetrón', 'Metoclopramida', 'Atropina'], correct: 0, dificultad: 'intermedio', explanation: 'La atropina se tiene a la mano por la bradicardia. Descartar antes obstrucción intestinal y urinaria.' },
  { q: 'Pseudoobstrucción del colon con ciego de 13 cm y abdomen blando. ¿Qué procede?', options: ['Resección del colon derecho', 'Enemas de fosfato seriados', 'Descompresión por colonoscopia', 'Medidas generales por 72 horas'], correct: 2, dificultad: 'dificil', explanation: 'Más de 12 cm obliga a descomprimir pronto. La cirugía es para isquemia o perforación.' },
  { q: 'Vólvulo de sigmoides destorcido por endoscopia, sin isquemia. ¿Cuál es el plan?', options: ['Colonoscopia en 6 semanas', 'Alta con fibra y laxante', 'Resección en este ingreso', 'Sonda rectal por un mes'], correct: 2, dificultad: 'intermedio', explanation: 'Sin cirugía vuelve en 43 a 75 %.' },
  { q: 'Dolor como un corte al evacuar y gotas de sangre roja desde hace 10 días. Hay una herida en la línea media posterior. ¿Qué indicas?', options: ['Esfinterotomía lateral', 'Biopsia de la herida', 'Toxina en el esfínter', 'Fibra y baños de asiento'], correct: 3, dificultad: 'facil', explanation: 'Es una fisura aguda. La mayoría sana al ablandar las heces y no se opera.' },
  { q: 'Fisura de 3 meses en la línea media posterior. ¿Qué pomada se prefiere?', options: ['Diltiazem', 'Hidrocortisona', 'Lidocaína', 'Nitroglicerina'], correct: 0, dificultad: 'intermedio', explanation: 'Cicatriza al menos igual que la nitroglicerina y da mucho menos dolor de cabeza: 7 contra 56 %.' },
  { q: 'Fisura en el borde lateral del ano, casi sin dolor. ¿Cuál es el siguiente paso?', options: ['Esfinterotomía lateral', 'Pomada de diltiazem por 8 semanas', 'Fibra y revisión en un mes', 'Biopsia y buscar la causa'], correct: 3, dificultad: 'intermedio', explanation: 'Fuera de la línea media se piensa en Crohn, VIH, sífilis, tuberculosis, leucemia o cáncer.' },
  { q: 'Hemorroides que salen al evacuar y regresan solas. Sangran pese a la fibra. ¿Qué ofreces?', options: ['Esfinterotomía', 'Hemorroidectomía', 'Ligadura con banda', 'Toxina botulínica'], correct: 2, dificultad: 'intermedio', explanation: 'Son grado II. La cirugía se reserva para los grados III y IV. No poner bandas si toma warfarina.' },
  { q: 'Hemorroide externa trombosada desde hace 24 horas, con dolor intenso. ¿Qué conducta es mejor?', options: ['Abrirla y drenarla', 'Ligarla con banda', 'Citar en 2 semanas', 'Extirparla hoy'], correct: 3, dificultad: 'dificil', explanation: 'En las primeras 48 a 72 horas se extirpa. Solo abrirla favorece que vuelva.' },
  { q: 'Embarazo de 22 semanas y estreñimiento que no cede con fibra. ¿Qué laxante eliges?', options: ['Sen', 'Lactulosa', 'Linaclotida', 'Prucaloprida'], correct: 1, dificultad: 'intermedio', explanation: 'Es el osmótico que la guía señala como estudiado en el embarazo. El sen no se recomienda, aunque la evidencia es débil.' }
];

export const caseSteps = [
  { vignette: 'Rosa, de 52 años, lleva 8 años estreñida. Puja 20 minutos y a veces se ayuda con los dedos. No hay alarma. Toma hierro y amitriptilina. ¿Qué haces primero?', options: ['Tacto rectal y revisar fármacos', 'Dieta sin lácteos ni gluten', 'Colonoscopia y marcadores', 'Linaclotida y cita en un mes'], correct: 0, explanation: 'El tacto encuentra heces blandas y el ano se aprieta al pujar. La hemoglobina ya es normal: se suspende el hierro.' },
  { vignette: 'Ya probó psilio por 6 semanas. ¿Qué indicas mientras se estudia?', options: ['Enema de fosfato semanal', 'Polietilenglicol, 17 g al día', 'Docusato, 200 mg al día', 'Salvado de trigo, 30 g al día'], correct: 1, explanation: 'Evacúa más seguido, pero sigue pujando igual.' },
  { vignette: '¿Qué estudio pides ahora?', options: ['Manometría del colon entero', 'Tomografía de abdomen', 'Manometría y balón', 'Marcadores radiopacos'], correct: 2, explanation: 'El balón tarda 5 minutos y la manometría muestra que el ano no se relaja.' },
  { vignette: 'Le ofrecieron quitarle parte del colon. ¿Qué le recomiendas?', options: ['Estimulador del nervio sacro', 'Biorretroalimentación, 6 sesiones', 'Aceptar la resección del colon', 'Toxina botulínica en el esfínter'], correct: 1, explanation: 'La cirugía no corrige la disinergia. A los 3 meses puja 3 minutos y ya no usa los dedos.' },
  { vignette: 'Un año después, tras una cirugía de columna, toma tramadol y evacúa cada 5 días. ¿Qué faltó?', options: ['Naloxegol desde el inicio', 'Enema diario desde el inicio', 'Fibra en polvo desde el inicio', 'Laxante diario desde el inicio'], correct: 3, explanation: 'Todo opioide se inicia con su laxante. Mejora con polietilenglicol y bisacodilo, y al dejar el tramadol.' }
];

export const caseSummary = 'El tacto rectal dio la clave y la manometría la confirmó. Lo que resolvió el problema fue aprender a pujar, no un laxante más fuerte ni una cirugía. Y todo opioide nuevo lleva su laxante.';

export const flashcards = [
  { front: 'Frecuencia normal de evacuación', back: 'De 3 al día a 3 por semana.' },
  { front: 'Roma IV: estreñimiento funcional', back: '2 o más síntomas en más de 1 de cada 4 evacuaciones, con inicio hace 6 meses y presentes en los últimos 3.' },
  { front: 'Único análisis para todos', back: 'Biometría hemática.' },
  { front: 'Cuándo pedir colonoscopia', back: 'Sangre, anemia, pérdida de peso, cambio reciente, familiar con cáncer de colon, o tamizaje pendiente.' },
  { front: 'Las tres formas de estreñimiento crónico', back: 'Tránsito normal, tránsito lento y defecación disinérgica.' },
  { front: 'Tacto rectal: qué ver al pujar', back: 'El ano se relaja y el periné baja de 2 a 4 cm.' },
  { front: 'Expulsión del balón: límite', back: '1 minuto. Con sonda Foley, 2 minutos.' },
  { front: 'Disinergia: tratamiento', back: 'Biorretroalimentación, al menos 6 sesiones.' },
  { front: 'Marcadores: tránsito lento', back: 'Quedan 5 o más de 24 al quinto día.' },
  { front: 'Por qué la manometría va antes que el tránsito', back: 'La mitad de las personas con disinergia tiene tránsito lento, y mejora al tratarla.' },
  { front: 'Psilio: cómo iniciarlo', back: '5 g al día, subir cada semana hasta 10 a 15 g, con agua.' },
  { front: 'Polietilenglicol: dosis', back: '17 g al día.' },
  { front: 'Bisacodilo: dosis', back: '5 mg al día, máximo 10.' },
  { front: 'Fruta que funciona como el psilio', back: 'Kiwi, 2 a 3 al día por 4 semanas.' },
  { front: 'Laxantes a evitar con riñón enfermo', back: 'Magnesio y fosfato de sodio.' },
  { front: 'Prucaloprida con depuración menor de 30', back: '1 mg al día en lugar de 2.' },
  { front: 'Fármacos que más estriñen', back: 'Opioides, anticolinérgicos, calcioantagonistas, hierro y antiácidos con calcio o aluminio.' },
  { front: 'Opioide nuevo: qué se agrega', back: 'Laxante diario desde el primer día.' },
  { front: 'Índice de función intestinal', back: 'Promedio de 3 respuestas de 0 a 100. Tratar con 30 o más. Mejoría: bajar 12.' },
  { front: 'Antagonistas periféricos del opioide', back: 'Naloxegol, naldemedina y metilnaltrexona. Nunca con obstrucción.' },
  { front: 'Parkinson y estreñimiento', back: 'Puede aparecer 10 años antes y retrasa la absorción de la levodopa.' },
  { front: '«Diarrea» nueva en una persona encamada', back: 'Tacto rectal: puede ser impactación.' },
  { front: 'Colitis estercorácea: la trampa', back: 'El 60 % no refiere dolor. Tomografía con contraste.' },
  { front: 'Ogilvie: cuándo descomprimir', back: 'Ciego de más de 12 cm, más de 4 a 6 días, o falla de lo anterior.' },
  { front: 'Neostigmina: seguridad', back: 'Monitor y atropina a la mano. No con obstrucción intestinal o urinaria.' },
  { front: 'Vólvulo de sigmoides destorcido', back: 'Operar en el mismo ingreso: vuelve en 43 a 75 %.' },
  { front: 'Fisura anal típica', back: 'Línea media posterior, 85 a 90 %.' },
  { front: 'Fisura fuera de la línea media', back: 'Biopsia: Crohn, VIH, sífilis, tuberculosis, leucemia o cáncer.' },
  { front: 'Fisura crónica: primera opción', back: 'Pomada de diltiazem o nifedipino, dos veces al día por 8 semanas.' },
  { front: 'Grados de las hemorroides internas', back: 'I no sale. II regresa sola. III hay que meterla. IV no regresa.' },
  { front: 'Banda en hemorroides: a quién no', back: 'Warfarina o hipertensión portal.' },
  { front: 'Estreñimiento en el embarazo', back: 'Fibra primero, luego lactulosa. No se recomienda el sen.' }
];

export default { quiz, flashcards, caseSteps, caseSummary };
