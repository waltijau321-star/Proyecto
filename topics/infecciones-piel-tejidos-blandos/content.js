// topics/infecciones-piel-tejidos-blandos/content.js - Infecciones de piel y tejidos blandos (módulo 124,
// Infectología, "Infecciones frecuentes por sistema"); cubre el ítem del temario "Infecciones de piel y tejidos
// blandos". El pie diabético vive en `diabetes-mellitus` (ficha "Pie diabético", con la guía IWGDF 2023); la
// neutropenia febril es un ítem propio de Oncología y aquí solo va lo que la guía de piel añade.
//
// Fuentes, leídas antes de escribir:
//   [1] Stevens 2014, guía de la IDSA de infecciones de piel y tejidos blandos (Clin Infect Dis 2014;59(2):e10-52),
//       en el repo, texto extraído entero. Leídos el resumen de las 75 recomendaciones y los capítulos de impétigo y
//       ectima, infección purulenta, absceso recurrente, celulitis y erisipela, corticoides, celulitis recurrente,
//       sitio quirúrgico, fascitis necrotizante y Fournier, piomiositis, gangrena gaseosa, mordeduras e
//       inmunodeprimido, con las figuras 1 y 2 vistas en la página y las tablas 2 a 5. Pasajes literales que
//       sostienen lo que más pesa:
//         - "Incision and drainage is the recommended treatment for inflamed epidermoid cysts, carbuncles,
//           abscesses, and large furuncles" (rec. 5, fuerte, alta).
//         - "The recommended duration of antimicrobial therapy is 5 days, but treatment should be extended if the
//           infection has not improved within this time period" (rec. 15, fuerte, alta).
//         - "Empiric antibiotic treatment should be broad (eg, vancomycin or linezolid plus piperacillin-tazobactam
//           or plus a carbapenem, or plus ceftriaxone and metronidazole)" (rec. 28).
//         - "Penicillin plus clindamycin is recommended for treatment of documented group A streptococcal
//           necrotizing fasciitis" (rec. 29).
//         - "Hyperbaric oxygen (HBO) therapy is not recommended" (rec. 39).
//         - "Preemptive early antimicrobial therapy for 3-5 days is recommended for patients who (a) are
//           immunocompromised, (b) are asplenic, (c) have advanced liver disease, (d) have preexisting or resultant
//           edema of the affected area, (e) have moderate to severe injuries, especially to the hand or face, or
//           (f) have injuries that may have penetrated the periosteum or joint capsule" (rec. 40).
//   [2] Talan 2016 (N Engl J Med 2016;374(9):823-32, PMC4851110) y [3] Daum 2017 (N Engl J Med 2017;376(26):
//       2545-55, PMC6886470): ensayos con placebo posteriores a la guía, leídos en su resumen. Tras drenar un
//       absceso no complicado, en medios con mucho SARM, el cotrimoxazol subió la curación de 73,6% a 80,5% [2], y
//       la clindamicina (83,1%) o el cotrimoxazol (81,7%) frente a placebo (68,9%) en abscesos de 5 cm o menos [3],
//       con más efectos adversos con clindamicina y beneficio limitado a la infección por S. aureus. Se citan solo
//       donde el texto da esos datos.
//
// Límite que se declara: [1] es de 2014. Su frase "The addition of systemic antibiotics to incision and drainage
// of cutaneous abscesses does not improve cure rates" quedó corregida por [2] y [3], y el texto lo dice. No se
// escribe: ántrax cutáneo, muermo, peste, tularemia, angiomatosis bacilar y erisipeloide (capítulos propios de la
// guía, exóticos aquí), las micosis de la neutropenia persistente ni las dosis pediátricas.
//
// Dos incoherencias de la propia guía y cómo se resolvieron:
//   - Leucocitos del SIRS: la figura 1 y la rec. 6 escriben "<12 000 or <400" y ">12 000 or <400 cells/µL". Es una
//     errata de la cifra baja; se escribe "menos de 4000", el umbral de la definición de SIRS que la guía nombra.
//   - Dónde cae el SIRS: la rec. 6 lo pone en la purulenta moderada (y "SIRS and hypotension" en la grave), y la
//     rec. 14 lo pone en la no purulenta grave. Se respeta cada recomendación en su tipo de infección.
//   - Sitio quirúrgico: la figura 2 usa temperatura de 38 °C y la rec. 23 y el texto, 38,5 °C con frecuencia
//     cardiaca de 110. Se usa la recomendación graduada.

export const meta = {
  id: 'infecciones-piel-tejidos-blandos',
  titulo: 'Infecciones de piel y tejidos blandos',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#7a4a35'
};

export const definicionText = `<p style="margin:0 0 14px;">Las <strong>infecciones de piel y tejidos blandos</strong> (IPTB) van del impétigo, que no pasa de la epidermis, a la fascitis necrotizante y la mionecrosis, que destruyen la fascia y el músculo y pueden matar. Ante cualquiera, la primera pregunta es si hay <strong>pus</strong>: la infección purulenta (absceso, forúnculo, carbunco) se trata sobre todo drenándola, y la no purulenta (celulitis, erisipela, infección necrosante), con antibiótico dirigido ante todo al estreptococo.</p>
<p style="margin:0 0 14px;">La segunda pregunta es la <strong>gravedad</strong>: leve, moderada si hay signos sistémicos de infección, y grave si falló el tratamiento previo, si el paciente está inmunodeprimido o si hay datos de infección profunda. Dolor desproporcionado, induración leñosa, ampollas, necrosis o crepitación llevan al quirófano, y con urgencia. La guía que sostiene el tema es de la IDSA, de 2014; lo que cambió después sobre el antibiótico tras drenar un absceso viene de dos ensayos de 2016 y 2017. El pie diabético se trata en el tema de diabetes mellitus.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: p. 1 y 2 (división en purulentas y no purulentas y su tratamiento).
export const definicionCite = [1];
export const bibliografia = [
  'Stevens DL, Bisno AL, Chambers HF, Dellinger EP, Goldstein EJC, Gorbach SL, et al. Practice Guidelines for the Diagnosis and Management of Skin and Soft Tissue Infections: 2014 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10-52. doi:10.1093/cid/ciu296',
  'Talan DA, Mower WR, Krishnadasan A, Abrahamian FM, Lovecchio F, Karras DJ, et al. Trimethoprim-Sulfamethoxazole versus Placebo for Uncomplicated Skin Abscess. N Engl J Med. 2016;374(9):823-32. doi:10.1056/NEJMoa1507476',
  'Daum RS, Miller LG, Immergluck L, Fritz S, Creech CB, Young D, et al. A Placebo-Controlled Trial of Antibiotics for Smaller Skin Abscesses. N Engl J Med. 2017;376(26):2545-55. doi:10.1056/NEJMoa1607033'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en una infección superficial',
      tituloB: 'Lo que hace pensar en una infección profunda o necrosante',
      compensada: 'Eritema, edema, calor y dolor que se extienden rápido, a veces con linfangitis y adenopatías, sin foco de pus (celulitis y erisipela), sobre todo en la pierna; piel de naranja. Nódulo fluctuante con pus (absceso); folículo inflamado con pústula (forúnculo); masa con pus que sale por varios folículos, típica en la nuca del diabético (carbunco). Costras color miel sobre una base eritematosa (impétigo) o úlceras con costra adherida que cicatrizan (ectima).',
      descompensada: 'Dolor desproporcionado a lo que se ve; tejido subcutáneo duro y leñoso más allá de la piel afectada; edema o dolor más allá del eritema; ampollas, equimosis o necrosis de la piel; crepitación; toxicidad sistémica con alteración mental; falta de respuesta al antibiótico inicial. En la gangrena gaseosa, dolor creciente en las primeras 24 horas y piel que pasa de pálida a bronce y a rojo violáceo.'
    },
    laboratorio: [
      { prueba: 'Tinción de Gram y cultivo del pus', utilidad: 'Recomendados en el absceso y el carbunco, aunque tratar sin ellos es razonable en los casos típicos; no en el quiste epidermoide inflamado. Se piden siempre en el absceso recurrente, y temprano.' },
      { prueba: 'Hemocultivos', utilidad: 'No de rutina en la celulitis típica, donde son positivos en 5% o menos. Sí con cáncer en quimioterapia, neutropenia, inmunodeficiencia celular grave, lesiones por inmersión, mordeduras de animales o manifestaciones sistémicas graves, y en la piomiositis.' },
      { prueba: 'Tinción de Gram y cultivo de tejido profundo', utilidad: 'En la infección necrosante, la muestra de la cirugía o el hemocultivo dan el diagnóstico bacteriológico; el cultivo de la herida superficial puede engañar. Cocos grampositivos en cadenas sugieren estreptococo; en racimos, S. aureus.' },
      { prueba: 'Aspirado o biopsia de la lesión en el inmunodeprimido', utilidad: 'Paso diagnóstico temprano para histología y microbiología: bacterias, hongos, virus y parásitos, además de causas no infecciosas.' }
    ],
    no_invasivos: [
      { metodo: 'Signos de respuesta inflamatoria sistémica', interpretacion: 'Temperatura mayor de 38 °C o menor de 36 °C, frecuencia respiratoria mayor de 24, frecuencia cardiaca mayor de 90, leucocitos mayores de 12 000 o menores de 4000 por µL. Deciden la gravedad y si se añade antibiótico al drenaje.', cutoff: 'Con hipotensión: grave' },
      { metodo: 'Exploración de los espacios interdigitales', interpretacion: 'En la celulitis de la pierna, las fisuras, la descamación o la maceración entre los dedos albergan el estreptococo; tratarlas puede erradicarlo y reducir las recurrencias.', cutoff: 'Tiña del pie, eritrasma' }
    ],
    imagen: [
      { modalidad: 'Resonancia magnética', hallazgos: 'De elección en la piomiositis: muestra la inflamación del músculo y el absceso, y además osteomielitis, artritis séptica o trombosis venosa. Si no se puede, TC; la ecografía sirve en los músculos superficiales.' },
      { modalidad: 'TC o resonancia ante la sospecha de fascitis', hallazgos: 'Pueden mostrar edema a lo largo del plano fascial, pero su sensibilidad y especificidad no están bien definidas y pueden retrasar la cirugía. En la gangrena gaseosa no se retrasa el desbridamiento por pruebas de imagen.' },
      { modalidad: 'Exploración quirúrgica', hallazgos: 'Es el dato diagnóstico más importante de la fascitis: fascia hinchada y gris mate con zonas de necrosis en hebras, exudado fino parduzco sin pus verdadero, y planos que se despegan con el dedo enguantado.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La guía divide las IPTB en purulentas (forúnculo, carbunco, absceso) y no purulentas (celulitis, erisipela, infección necrosante), y cada una en leve, moderada o grave. Leve: la purulenta solo se drena y la no purulenta típica recibe antibiótico oral frente al estreptococo. Moderada: hay signos sistémicos de infección. Grave: fracaso del tratamiento previo, inmunodepresión, respuesta sistémica con hipotensión o, en la no purulenta, datos de infección profunda (ampollas, desprendimiento de la piel, hipotensión, disfunción de órganos). La grave no purulenta obliga a explorar en quirófano para descartar una infección necrosante.',
    escalas: [
      { nombre: 'Gravedad de la IPTB y tratamiento empírico (calculadora disponible)', componentes: 'Purulenta o no purulenta; signos sistémicos (temperatura mayor de 38 °C o menor de 36 °C, frecuencia cardiaca mayor de 90, frecuencia respiratoria mayor de 24, leucocitos mayores de 12 000 o menores de 4000); hipotensión; fracaso del tratamiento previo; inmunodepresión; datos de infección profunda; en la no purulenta, factores de riesgo de SARM.', formula: 'Purulenta leve: drenaje. Moderada: drenaje, cultivo y cotrimoxazol o doxiciclina oral. Grave: drenaje, cultivo y antibiótico intravenoso frente a SARM. No purulenta leve: antibiótico oral frente al estreptococo. Moderada: intravenoso (penicilina, ceftriaxona, cefazolina o clindamicina). Grave: exploración quirúrgica urgente y vancomicina más piperacilina-tazobactam.', interpretacion: 'El SARM es causa rara de la celulitis típica: se cubre con traumatismo penetrante, drogas inyectadas, SARM en otro sitio o en la nariz, o respuesta inflamatoria sistémica.' },
      { nombre: 'Datos que sugieren infección profunda o necrosante', componentes: 'Dolor desproporcionado a la exploración; falta de respuesta al antibiótico inicial; tejido subcutáneo duro y leñoso más allá de la piel afectada; toxicidad sistémica, a menudo con alteración mental; edema o dolor más allá del eritema; crepitación; ampollas; necrosis o equimosis de la piel.', formula: 'Cualquiera de ellos lleva a consulta quirúrgica inmediata. Las escalas clínicas propuestas sirven más para descartar una infección necrosante que para confirmarla.', interpretacion: 'El diagnóstico se hace viendo la fascia en quirófano; una incisión exploradora pequeña en la zona de más sospecha confirma o descarta con poco riesgo.' },
      { nombre: 'Infección del sitio quirúrgico: cuándo dar antibiótico (calculadora disponible)', componentes: 'Días desde la operación; aspecto de la herida; temperatura, frecuencia cardiaca y leucocitos; extensión del eritema y la induración; necrosis; sitio de la cirugía.', formula: 'Quitar los puntos, abrir y drenar es el tratamiento. Antibiótico breve añadido si el eritema y la induración pasan de 5 cm del borde, la temperatura de 38,5 °C, la frecuencia cardiaca de 110 o los leucocitos de 12 000, o si hay necrosis.', interpretacion: 'La fiebre de las primeras 48 horas rara vez viene de la herida; cuando sí, suele ser estreptococo o Clostridium, y se busca con tinción de Gram del drenaje.' },
      { nombre: 'Mordeduras: profilaxis antibiótica, tétanos y cierre (calculadora disponible)', componentes: 'Inmunodepresión; asplenia; hepatopatía avanzada; edema previo o causado en la zona; lesión moderada o grave, sobre todo en mano o cara; posible penetración del periostio o la cápsula articular. Además: herida infectada o no, localización y vacunación antitetánica.', formula: 'Cualquiera de los seis criterios: antibiótico temprano de 3 a 5 días. Herida infectada: antibiótico frente a aerobios y anaerobios, como amoxicilina-clavulánico. Toxoide tetánico si no hubo dosis en 10 años.', interpretacion: 'No se cierra de forma primaria salvo en la cara, con irrigación abundante, desbridamiento cuidadoso y antibiótico. La profilaxis de la rabia se decide con las autoridades de salud.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'IPTB: gravedad y primera decisión',
      color: '#7a4a35',
      definicion: 'Las IPTB se ordenan con dos preguntas que deciden el tratamiento: si hay pus y cuál es la gravedad. Con pus (forúnculo, carbunco, absceso) el tratamiento principal es el drenaje; sin pus (celulitis, erisipela, infección necrosante), el antibiótico.',
      criterios_dx: 'Leve: purulenta sin signos sistémicos, o celulitis o erisipela típica sin foco de pus. Moderada: con signos sistémicos de infección. Grave: fracaso del drenaje más antibiótico oral (purulenta) o del antibiótico oral (no purulenta), inmunodepresión, respuesta sistémica con hipotensión, o datos de infección más profunda (ampollas, desprendimiento de la piel, hipotensión, disfunción de órganos).',
      laboratorio: 'Signos sistémicos que cuentan: temperatura mayor de 38 °C o menor de 36 °C, frecuencia respiratoria mayor de 24, frecuencia cardiaca mayor de 90 y leucocitos mayores de 12 000 o menores de 4000 por µL. Cultivo y antibiograma del pus en la purulenta moderada y grave; en la celulitis típica no se piden cultivos.',
      tx_farmacologico: 'Purulenta: leve, solo drenaje; moderada, cotrimoxazol o doxiciclina oral; grave, vancomicina, daptomicina, linezolid, telavancina o ceftarolina intravenosa. Con el cultivo: SARM, cotrimoxazol oral o el intravenoso elegido; SASM, dicloxacilina o cefalexina oral, o nafcilina, cefazolina o clindamicina intravenosa. No purulenta: leve, penicilina V, una cefalosporina, dicloxacilina o clindamicina oral; moderada, penicilina, ceftriaxona, cefazolina o clindamicina intravenosa; grave, vancomicina más piperacilina-tazobactam.',
      tx_intervencionista: 'La no purulenta grave obliga a inspección quirúrgica urgente y desbridamiento para descartar un proceso necrosante. La purulenta se drena en todas las gravedades.',
      criterios_uci: 'En la celulitis, tratamiento ambulatorio si no hay respuesta inflamatoria sistémica, alteración mental ni inestabilidad hemodinámica. Hospitalizar si preocupa una infección profunda o necrosante, si la adherencia es mala, si el paciente está muy inmunodeprimido o si falla el tratamiento ambulatorio.',
      criterios_tips: 'Celulitis no es el nombre de la inflamación que rodea un foco de pus (bursitis séptica, forúnculo, absceso): la guía habla de "bursitis séptica con inflamación alrededor", porque ahí el tratamiento principal es drenar y el antibiótico sobra o es secundario.',
      algoritmo: [
        '¿Hay pus?',
        'Gravedad: leve, moderada o grave',
        'Lo purulento se drena',
        'Grave no purulenta: quirófano'
      ]
    },
    {
      nombre: 'Impétigo y ectima',
      color: '#8a6a2e',
      definicion: 'Infecciones superficiales por Staphylococcus aureus, estreptococos beta-hemolíticos o ambos. El impétigo ampolloso lo causan cepas de S. aureus con una toxina que separa la unión dermoepidérmica; el no ampolloso, cualquiera de los dos. El ectima es más profundo y, a diferencia del impétigo, deja cicatriz al curar.',
      clinica: 'Impétigo no ampolloso: pápulas eritematosas que pasan rápido a vesículas y pústulas, se rompen y dejan costras color miel sobre una base eritematosa. Ampolloso: vesiculopústulas frágiles de techo fino que se rompen y dejan erosiones con costra y un collarete del techo. Ectima: vesículas que se rompen y dejan úlceras circulares eritematosas con costra adherida y edema alrededor.',
      laboratorio: 'Tinción de Gram y cultivo del pus o del exudado recomendados para saber si es S. aureus, estreptococo o ambos, aunque tratar sin ellos es razonable en los casos típicos.',
      tx_farmacologico: 'Pocas lesiones: mupirocina o retapamulina tópica cada 12 horas durante 5 días. Oral durante 7 días si hay muchas lesiones, en brotes que afectan a varias personas y siempre en el ectima: dicloxacilina 250 mg o cefalexina 250 mg cada 6 horas, porque el S. aureus suele ser sensible a meticilina; doxiciclina, clindamicina o cotrimoxazol si se sospecha o confirma SARM; penicilina oral si el cultivo solo da estreptococo.',
      criterios_tips: 'En los brotes de glomerulonefritis postestreptocócica se da tratamiento sistémico para eliminar de la comunidad las cepas nefritógenas de Streptococcus pyogenes. El tratamiento oral en los brotes también busca cortar la transmisión.',
      algoritmo: [
        'Gram y cultivo si es posible',
        'Pocas lesiones: tópico 5 días',
        'Muchas, brote o ectima: oral 7 días',
        'SARM: doxiciclina, clindamicina o cotrimoxazol'
      ]
    },
    {
      nombre: 'Abscesos, forúnculos y carbuncos',
      color: '#8c3a34',
      definicion: 'Colecciones de pus de la dermis y el tejido subcutáneo. El forúnculo es la infección de un folículo piloso, casi siempre por S. aureus, en la que el pus atraviesa la dermis hasta el subcutáneo. El carbunco afecta a varios folículos vecinos: una masa inflamatoria que drena pus por varios orificios, más grande y profunda. El quiste epidermoide inflamado se maneja igual.',
      clinica: 'Nódulo inflamatorio con pústula por la que sale un pelo (forúnculo), que a menudo se rompe y drena solo o con calor húmedo. El carbunco aparece sobre todo en la nuca, en especial en diabéticos.',
      laboratorio: 'Tinción de Gram y cultivo del pus recomendados en el absceso y el carbunco, aunque tratar sin ellos es razonable en los casos típicos; no se piden en el quiste epidermoide inflamado.',
      tx_intervencionista: 'Incisión y drenaje: es el tratamiento recomendado del absceso, el carbunco, el forúnculo grande y el quiste epidermoide inflamado (fuerte, alta). La aspiración con aguja curó solo 25% (menos de 10% con SARM) y no se recomienda. Cubrir la incisión con un apósito seco suele bastar; en un estudio pequeño, el taponamiento dolió más y no mejoró la curación.',
      tx_farmacologico: 'Antibiótico frente a S. aureus como complemento del drenaje según la respuesta sistémica. Con signos sistémicos: cotrimoxazol 1 a 2 comprimidos de doble concentración cada 12 horas o doxiciclina 100 mg cada 12 horas. Con fracaso del antibiótico inicial, gran inmunodepresión o respuesta sistémica con hipotensión: uno intravenoso frente a SARM, como vancomicina 30 mg/kg al día en dos dosis, linezolid 600 mg cada 12 horas, daptomicina 4 mg/kg al día o ceftarolina 600 mg cada 12 horas.',
      pronostico: 'En los estudios que cita la guía, el antibiótico añadido al drenaje no mejoró la curación, ni siquiera con SARM, aunque retrasó algo nuevas recurrencias. Dos ensayos posteriores con placebo, en medios con mucho SARM, sí la mejoraron: cotrimoxazol 80,5% frente a 73,6% en el absceso no complicado (Talan 2016); clindamicina 83,1% o cotrimoxazol 81,7% frente a 68,9% en abscesos de 5 cm o menos, con beneficio limitado a la infección por S. aureus y más efectos adversos con clindamicina (Daum 2017).',
      criterios_tips: 'Además de los signos sistémicos y la inmunodepresión, la guía pide considerar el antibiótico con abscesos múltiples, en los extremos de la edad y cuando no hay respuesta al drenaje solo.',
      algoritmo: [
        'Incisión y drenaje',
        'Cultivo si es moderado o grave',
        'Signos sistémicos: antibiótico oral',
        'Hipotensión o fracaso: anti-SARM intravenoso'
      ]
    },
    {
      nombre: 'Abscesos recurrentes y descolonización',
      color: '#5a4a6b',
      definicion: 'Abscesos que vuelven a aparecer, a menudo en el sitio de una infección previa. Obligan a buscar una causa local y, si el germen es S. aureus, a considerar la descolonización.',
      criterios_dx: 'Un absceso recurrente en el sitio de una infección previa obliga a buscar una causa local: quiste pilonidal, hidradenitis supurativa o cuerpo extraño. En el adulto cuyos abscesos recurrentes empezaron en la primera infancia, estudiar trastornos de los neutrófilos.',
      laboratorio: 'Drenar y cultivar al principio de cada episodio.',
      tx_farmacologico: 'Tras el cultivo, 5 a 10 días de un antibiótico activo frente al germen aislado (débil, baja). En la infección recurrente por S. aureus, considerar una descolonización de 5 días: mupirocina nasal cada 12 horas, lavados diarios con clorhexidina y descontaminación diaria de toallas, sábanas y ropa (débil, baja).',
      pronostico: 'En el ensayo de Daum 2017, entre los curados, las infecciones nuevas al mes fueron menos con clindamicina (6,8%) que con cotrimoxazol (13,5%) o placebo (12,4%).',
      algoritmo: [
        'Causa local: pilonidal, hidradenitis, cuerpo extraño',
        'Drenar y cultivar temprano',
        '5 a 10 días según el cultivo',
        'S. aureus: descolonizar 5 días'
      ]
    },
    {
      nombre: 'Celulitis y erisipela',
      color: '#3d6470',
      definicion: 'Infecciones difusas y superficiales de la piel que se extienden. Para algunos, la erisipela se limita a la dermis superior y los linfáticos superficiales, con bordes más nítidos, y la celulitis llega a la dermis profunda y la grasa; para otros, erisipela es la celulitis de la cara, y en Europa los dos términos son sinónimos.',
      fisiopatologia: 'Los gérmenes entran por una rotura de la piel, que a menudo es pequeña e inaparente. La gran mayoría son estreptococos, casi siempre del grupo A, pero también B, C, F o G; en la celulitis de la pierna suelen vivir en espacios interdigitales macerados o fisurados, y a veces el reservorio es el canal anal o la vagina. S. aureus es menos frecuente y se asocia a herida abierta o traumatismo penetrante, incluidas las inyecciones de drogas.',
      factores_riesgo: [
        'Obesidad',
        'Edema por insuficiencia venosa o linfedema',
        'Traumatismo o cirugía previa de la zona',
        'Celulitis previa',
        'Tiña del pie, eritrasma y otras alteraciones interdigitales'
      ],
      clinica: 'Eritema, edema, dolor y calor que se extienden rápido, a veces con linfangitis e inflamación de los ganglios regionales; es más frecuente en la pierna. La piel puede parecer de naranja por el edema alrededor de los folículos, y pueden aparecer vesículas, ampollas, petequias o equimosis. Las manifestaciones sistémicas suelen ser leves, pero la fiebre, la taquicardia, la confusión, la hipotensión y la leucocitosis pueden aparecer horas antes que los cambios de la piel.',
      criterios_dx: 'El diagnóstico es clínico. Si hay un foco de pus, no es una celulitis sino un absceso, un forúnculo o una bursitis séptica con inflamación alrededor, y lo principal es drenarlo.',
      laboratorio: 'Sin cultivos de rutina: los hemocultivos son positivos en 5% o menos, el aspirado con aguja de 5% a 40% y la biopsia en 20% a 30%. Hemocultivos, y considerar aspirado o biopsia, con cáncer en quimioterapia, neutropenia, inmunodeficiencia celular grave, lesiones por inmersión, mordeduras de animales o manifestaciones sistémicas graves.',
      dx_diferencial: 'Absceso, forúnculo o bursitis séptica con inflamación alrededor, que se drenan. Fascitis necrotizante, que hay que descartar ante cualquier dato de profundidad y antes de dar corticoides.',
      tx_medico: 'Elevar la zona acelera la mejoría porque drena el edema. Tratar las condiciones predisponentes: tiña del pie, traumatismo, eczema venoso; en la celulitis de la pierna, examinar con cuidado los espacios interdigitales.',
      tx_farmacologico: 'Típica sin signos sistémicos: antibiótico frente al estreptococo, oral desde el principio en la mayoría (penicilina V 250 a 500 mg o cefalexina 500 mg cada 6 horas; también amoxicilina, amoxicilina-clavulánico, dicloxacilina o clindamicina). Con signos sistémicos: intravenoso (penicilina 2 a 4 millones de unidades cada 4 a 6 horas, cefazolina 1 g cada 8 horas, ceftriaxona o clindamicina), y muchos cubren SASM. Con traumatismo penetrante, SARM en otro sitio o en la nariz, drogas inyectadas o respuesta inflamatoria sistémica: vancomicina u otro activo frente a SARM y estreptococo; por vía oral, clindamicina sola o cotrimoxazol o doxiciclina más un betalactámico. Grave: vancomicina más piperacilina-tazobactam o imipenem o meropenem. Duración: 5 días, alargando si no ha mejorado. Puede considerarse prednisona 40 mg al día 7 días en el adulto no diabético (débil, moderada).',
      criterios_uci: 'Ambulatorio si no hay respuesta inflamatoria sistémica, alteración mental ni inestabilidad hemodinámica. Hospitalizar si se sospecha infección necrosante, si hay manifestaciones sistémicas graves (fiebre, delirio, hipotensión), inmunodepresión grave o mala adherencia, o si falla el tratamiento ambulatorio.',
      criterios_tips: 'El SARM es causa rara de la celulitis típica: en un centro con mucho SARM, los betalactámicos curaron a 96%. Cefalexina más cotrimoxazol no fue mejor que cefalexina sola en la celulitis pura. Como no se conoce la actividad de cotrimoxazol y doxiciclina frente al estreptococo, sin absceso, úlcera ni pus se usa un betalactámico solo.',
      pronostico: 'En algunos pacientes la inflamación y los signos sistémicos empeoran al empezar el antibiótico, probablemente porque la destrucción brusca de los gérmenes libera enzimas que aumentan la inflamación local. Cinco días de tratamiento son tan eficaces como diez si hubo mejoría al quinto día.',
      algoritmo: [
        'Sin pus: la diana es el estreptococo',
        'Signos sistémicos: intravenoso',
        'Riesgo de SARM o SIRS: vancomicina',
        '5 días, elevar y tratar los pies'
      ]
    },
    {
      nombre: 'Celulitis recurrente',
      color: '#3f6b52',
      definicion: 'Tras una celulitis, sobre todo en la pierna, las recurrencias son de 8% a 20% al año, casi siempre en la misma zona. El edema, en especial el linfedema, y otros factores locales las hacen más frecuentes.',
      factores_riesgo: [
        'Edema, sobre todo linfedema',
        'Insuficiencia venosa',
        'Traumatismo o cirugía previa de la zona',
        'Tiña del pie y otras alteraciones interdigitales',
        'Obesidad, tabaco, cáncer previo y falta de vivienda'
      ],
      tx_medico: 'Identificar y tratar el edema, la obesidad, el eczema, la insuficiencia venosa y las alteraciones interdigitales como parte del cuidado habitual, y ya durante la fase aguda (fuerte, moderada). La evidencia de que esto reduzca las recurrencias es escasa.',
      tx_farmacologico: 'Con 3 o 4 episodios al año pese a tratar los factores predisponentes, considerar profilaxis: penicilina o eritromicina oral cada 12 horas durante 4 a 52 semanas, o penicilina benzatínica intramuscular cada 2 a 4 semanas (débil, moderada). Se mantiene mientras persistan los factores predisponentes (fuerte, moderada).',
      pronostico: 'En un ensayo doble ciego, penicilina V 250 mg cada 12 horas durante 12 meses bajó las recurrencias de 37% a 22%. La duración es indefinida y las infecciones pueden volver al suspender la profilaxis.',
      algoritmo: [
        'Buscar edema, tiña e insuficiencia venosa',
        'Tratarlos también en la fase aguda',
        '3 o 4 episodios al año: profilaxis',
        'Mientras persistan los factores'
      ]
    },
    {
      nombre: 'Fascitis necrotizante y gangrena de Fournier',
      color: '#8c3a34',
      definicion: 'Infección agresiva del tejido subcutáneo que avanza por la fascia superficial, es decir, todo el tejido entre la piel y el músculo, no la aponeurosis muscular. Puede ser monomicrobiana (Streptococcus pyogenes; menos a menudo SARM de la comunidad, Aeromonas hydrophila o Vibrio vulnificus) o polimicrobiana, con una media de 5 gérmenes aerobios y anaerobios de origen intestinal o genitourinario. La gangrena de Fournier es la variante del escroto y el pene o la vulva.',
      epidemiologia: 'La mayoría son de la comunidad y afectan a los miembros, dos tercios a las piernas. La mortalidad de la fascitis por estreptococo del grupo A con hipotensión y fallo de órganos es de 30% a 70%. Fournier: edad media de 50 a 60 años y 80% con enfermedad de base importante, sobre todo diabetes.',
      factores_riesgo: [
        'Diabetes',
        'Enfermedad arterial o insuficiencia venosa con edema',
        'Úlceras, incluidas las de decúbito, y drogas inyectadas',
        'Absceso perianal, traumatismo abdominal o cirugía intestinal',
        'Varicela o heridas mínimas, en la estreptocócica'
      ],
      clinica: 'Empieza como una celulitis, a veces desde una lesión trivial (abrasión, picadura, inyección, forúnculo), que avanza rápido o despacio. Luego llega la toxicidad sistémica: fiebre alta, desorientación, letargo. La piel muestra inflamación, edema, cambio de color o gangrena y anestesia; el rasgo distintivo es la induración leñosa del subcutáneo, donde no se palpan los planos ni los grupos musculares. Casi la mitad de las causadas por S. pyogenes no tienen puerta de entrada y aparecen donde hubo un golpe o un tirón muscular; el dolor intenso puede ser lo primero. En Fournier suelen respetarse los testículos, el glande y el cordón, que tienen otra irrigación.',
      criterios_dx: 'Sospechar con: dolor desproporcionado a la exploración, falta de respuesta al antibiótico inicial, subcutáneo duro y leñoso más allá de la piel afectada, toxicidad sistémica con alteración mental, edema o dolor más allá del eritema, crepitación, ampollas, necrosis o equimosis. El diagnóstico es lo que se ve en quirófano: fascia hinchada y gris mate, necrosis en hebras, exudado parduzco sin pus, y planos que se despegan con el dedo. Una incisión exploradora pequeña confirma o descarta.',
      laboratorio: 'Tinción de Gram y cultivo del tejido profundo obtenido en la cirugía, y hemocultivos; el cultivo de la herida superficial puede no reflejar lo que hay en profundidad. Cocos grampositivos en cadenas: estreptococo; en racimos: S. aureus.',
      imagen: 'La TC o la resonancia pueden mostrar edema a lo largo de la fascia, pero su sensibilidad y especificidad no están bien definidas y pueden retrasar el diagnóstico y el tratamiento. En la práctica manda el juicio clínico.',
      tx_medico: 'Reposición agresiva de líquidos: aunque no suele haber pus, las heridas pierden mucho líquido tisular.',
      tx_intervencionista: 'La cirugía es el tratamiento principal y se indica con la sospecha, no solo con la confirmación. La mayoría vuelve a quirófano a las 24 a 36 horas del primer desbridamiento y cada día hasta que no haga falta más. En Fournier, desbridamiento rápido y agresivo de todo el tejido necrótico, respetando las estructuras profundas cuando se puede.',
      tx_farmacologico: 'Empírico amplio: vancomicina, linezolid o daptomicina más piperacilina-tazobactam, un carbapenémico, ceftriaxona y metronidazol, o una fluoroquinolona y metronidazol. Estreptococo del grupo A documentado: penicilina 2 a 4 millones de unidades cada 4 a 6 horas más clindamicina 600 a 900 mg cada 8 horas; la clindamicina suprime la producción de toxina y la penicilina cubre la posible resistencia a clindamicina. Aeromonas: doxiciclina más ciprofloxacino o ceftriaxona. Vibrio vulnificus: doxiciclina más ceftriaxona o cefotaxima. Se mantiene hasta que no haga falta más desbridamiento, el paciente mejore y lleve 48 a 72 horas sin fiebre.',
      criterios_tips: 'La inmunoglobulina intravenosa en el choque tóxico estreptocócico no tiene eficacia demostrada: en el único ensayo controlado no mejoró la supervivencia, y la guía no la recomienda hasta que haya más estudios.',
      algoritmo: [
        'Dolor desproporcionado o induración leñosa',
        'Cirujano de inmediato',
        'Vancomicina más piperacilina-tazobactam',
        'Reintervenir a las 24 a 36 horas'
      ]
    },
    {
      nombre: 'Gangrena gaseosa y mionecrosis por clostridios',
      color: '#5a4a6b',
      definicion: 'Infección fulminante del músculo por Clostridium perfringens, que es la causa más frecuente tras un traumatismo, o por C. novyi, C. histolyticum o C. septicum. La forma espontánea, sobre todo por C. septicum, aparece sin traumatismo, por siembra hematógena desde una lesión del colon, casi siempre un cáncer, y predomina en pacientes con neutropenia o cáncer digestivo.',
      clinica: 'El primer síntoma fiable es un dolor intenso y creciente en la zona de la herida en las primeras 24 horas. La piel pasa de pálida a bronce y luego a rojo violáceo, la zona se pone tensa y dolorosa, aparecen ampollas de líquido rojo azulado y, ya tarde, gas (crepitación o imagen). Siguen taquicardia, fiebre y sudoración, y después choque y fallo multiorgánico.',
      criterios_dx: 'Se sospecha con el dolor desproporcionado y creciente tras una herida y se confirma en la exploración quirúrgica. En la forma espontánea, una lesión inocente evoluciona en 24 horas y el diagnóstico a menudo no se plantea hasta que aparece el gas o la toxicidad.',
      laboratorio: 'La tinción de Gram del tejido muestra bacilos grandes grampositivos o gramvariables. Como otras bacterias también producen gas, la cobertura inicial es amplia hasta tener el Gram o el cultivo.',
      tx_intervencionista: 'Exploración quirúrgica urgente del sitio sospechoso y desbridamiento del tejido afectado (fuerte, moderada). No retrasar por TC ni resonancia.',
      tx_farmacologico: 'Sin diagnóstico etiológico: vancomicina más piperacilina-tazobactam, ampicilina-sulbactam o un carbapenémico (fuerte, baja). Mionecrosis por clostridios: penicilina más clindamicina; 5% de las cepas de C. perfringens resisten a clindamicina, y en los modelos la clindamicina y las tetraciclinas funcionan mejor que la penicilina.',
      criterios_uci: 'Es una infección fulminante que requiere cuidados intensivos y medidas de soporte desde el principio, además de la cirugía y el antibiótico.',
      criterios_tips: 'El oxígeno hiperbárico no se recomienda (fuerte, baja): no ha demostrado beneficio, sus datos son series sin control y puede retrasar la reanimación y el desbridamiento. Trasladar a un centro con cámara no debe retrasar una cirugía que salva la vida.',
      algoritmo: [
        'Dolor creciente tras una herida',
        'Quirófano urgente',
        'Penicilina más clindamicina',
        'Sin oxígeno hiperbárico'
      ]
    },
    {
      nombre: 'Piomiositis',
      color: '#3d6470',
      definicion: 'Pus dentro de un grupo muscular. S. aureus causa cerca de 90%, con SARM de la comunidad en muchas zonas no tropicales; otras causas son el estreptococo del grupo A, el neumococo y los bacilos gramnegativos entéricos. Se le llama tropical, pero ocurre en climas templados, sobre todo con VIH o diabetes.',
      clinica: 'Dolor localizado en un solo grupo muscular, dolor a la palpación y fiebre, casi siempre en una extremidad, aunque puede afectar al psoas o al tronco. Al principio no se palpa fluctuación sino una consistencia firme y leñosa; en fases avanzadas el absceso abomba. Puede seguir a un traumatismo local o a un ejercicio intenso.',
      laboratorio: 'Hemocultivos, que son positivos en 5% a 30%, y cultivo del pus del absceso (fuerte, moderada). La CK suele ser normal cuando hay un solo foco por siembra hematógena.',
      imagen: 'Resonancia de elección para el diagnóstico (fuerte, moderada); TC si no se puede hacer, y ecografía en los músculos superficiales. La radiografía solo muestra edema de partes blandas. Repetir la imagen si la bacteriemia persiste, para buscar focos sin drenar.',
      tx_intervencionista: 'Drenaje temprano del pus (fuerte, alta).',
      tx_farmacologico: 'Vancomicina empírica (fuerte, moderada). En el inmunodeprimido o tras traumatismo abierto del músculo, añadir cobertura de gramnegativos entéricos: vancomicina más piperacilina-tazobactam, ampicilina-sulbactam o un carbapenémico. SASM: cefazolina o una penicilina antiestafilocócica (nafcilina u oxacilina). Intravenoso al principio y oral al mejorar, si la bacteriemia se aclaró pronto y no hay endocarditis ni abscesos metastásicos; 2 a 3 semanas en total.',
      algoritmo: [
        'Dolor de un músculo con fiebre',
        'Resonancia y hemocultivos',
        'Drenar y vancomicina',
        '2 a 3 semanas'
      ]
    },
    {
      nombre: 'Infección del sitio quirúrgico',
      color: '#8a6a2e',
      definicion: 'Es el evento adverso más frecuente del paciente quirúrgico hospitalizado. Superficial: solo piel y subcutáneo, en los 30 días siguientes. Profunda: fascia y músculo, en 30 días, o en 1 año si se colocó una prótesis. De órgano o espacio: cualquier parte distinta de la incisión (peritonitis, empiema, artritis).',
      epidemiologia: 'Incidencia media de 2,6% en el registro estadounidense de infecciones nosocomiales, donde supone 38% de las infecciones del paciente quirúrgico. Es más frecuente en las cirugías contaminadas y de alto riesgo.',
      clinica: 'Dolor, edema, eritema y drenaje purulento son los datos más fiables. En el obeso mórbido o en heridas profundas de varias capas, como la toracotomía, los signos externos se retrasan. Un eritema plano alrededor de la incisión en la primera semana, sin edema ni drenaje, suele resolverse sin tratamiento.',
      criterios_dx: 'Superficial, con al menos uno de: drenaje purulento de la incisión, cultivo positivo de líquido o tejido obtenido de forma aséptica, dolor, edema y eritema tras abrir la herida (salvo cultivo negativo), o diagnóstico del cirujano. La fiebre de las primeras 48 horas rara vez viene de la herida; a los 4 días, la herida y las otras causas son igual de probables.',
      laboratorio: 'Tinción de Gram del drenaje ante fiebre precoz con signos locales, para descartar estreptococo y Clostridium; puede no haber leucocitos. Cultivo del contenido de la herida para orientar el antibiótico.',
      dx_diferencial: 'La mayoría de las fiebres posoperatorias no vienen de la herida. El eritema plano precoz, de causa desconocida y quizá por sensibilidad al esparadrapo, no se previene ni se cura con antibióticos. Una infección profunda que no evoluciona como se espera puede ser la cara superficial de una infección de órgano o espacio.',
      tx_intervencionista: 'Quitar los puntos, abrir y drenar (fuerte, baja), y curas hasta que cierre por segunda intención: es la medida más importante.',
      tx_farmacologico: 'No de rutina. Breve (24 a 48 horas) si el eritema y la induración pasan de 5 cm del borde, la temperatura de 38,5 °C, la frecuencia cardiaca de 110 o los leucocitos de 12 000 (débil, baja). Cirugía limpia de tronco, cabeza, cuello o extremidades: cefalosporina de primera generación o penicilina antiestafilocócica; vancomicina, linezolid, daptomicina, telavancina o ceftarolina si hay riesgo alto de SARM (colonización nasal, SARM previo, hospitalización o antibióticos recientes). Axila, tubo digestivo, periné o genitales femeninos: cefalosporina o fluoroquinolona más metronidazol. Estreptococo o Clostridium precoz: abrir, desbridar y penicilina más clindamicina.',
      criterios_tips: 'Síndrome de choque tóxico estafilocócico de la herida: causa rara de fiebre precoz, con herida de aspecto engañosamente benigno, eritrodermia temprana y descamación tardía, fiebre, hipotensión, alteración hepática y renal y diarrea. Se abre la incisión, se cultiva y se empieza tratamiento antiestafilocócico.',
      algoritmo: [
        'Fiebre en 48 horas: estreptococo o Clostridium',
        'Después de 4 días: mirar la herida',
        'Abrir y drenar',
        'Antibiótico si más de 5 cm o signos sistémicos'
      ]
    },
    {
      nombre: 'Mordeduras de perro, gato y humanas',
      color: '#3f6b52',
      definicion: 'Heridas con flora mixta. En las de animales, Pasteurella se aísla con frecuencia; las purulentas y los abscesos son más a menudo polimicrobianos, con aerobios y anaerobios, y las no purulentas dan sobre todo estafilococos y estreptococos. En las humanas (accidentales, intencionadas o por puñetazo contra los dientes): estreptococos, S. aureus, Eikenella corrodens y anaerobios como Fusobacterium, Peptostreptococcus, Prevotella y Porphyromonas.',
      epidemiologia: 'En un metaanálisis de 8 ensayos con mordeduras de perro, la infección fue de 16% y el antibiótico bajó el riesgo relativo a 0,56. La revisión Cochrane que cita la guía apoya limitar la profilaxis a las heridas de la mano y a las mordeduras humanas.',
      tx_medico: 'Tétanos: toxoide si no hubo dosis en 10 años, con Tdap mejor que Td si nunca la recibió (fuerte, baja); en heridas sucias, la guía añade el refuerzo si pasaron más de 5 años, y quien no completó la serie la completa. Rabia: consultar con las autoridades de salud si hay que empezar la profilaxis posexposición (fuerte, baja).',
      tx_intervencionista: 'No cerrar de forma primaria, salvo en la cara, que se maneja con irrigación abundante, desbridamiento cuidadoso y antibiótico anticipado (fuerte, baja); las demás pueden aproximarse (débil, baja). Cerrar las de la mano puede asociarse a más infección.',
      tx_farmacologico: 'Antibiótico anticipado de 3 a 5 días si hay inmunodepresión, asplenia, hepatopatía avanzada, edema previo o causado en la zona, lesión moderada o grave sobre todo en mano o cara, o posible penetración del periostio o la cápsula articular (fuerte, baja). Herida infectada: frente a aerobios y anaerobios, amoxicilina-clavulánico 875/125 mg cada 12 horas (fuerte, moderada). Alternativas: doxiciclina 100 mg cada 12 horas, muy activa frente a Pasteurella; cefuroxima 500 mg cada 12 horas u otra cefalosporina de segunda o tercera generación, más clindamicina o metronidazol; moxifloxacino 400 mg al día solo; cotrimoxazol o levofloxacino más clindamicina o metronidazol. Evitar los macrólidos. Humanas: amoxicilina-clavulánico, ampicilina-sulbactam o ertapenem; con alergia a betalactámicos, ciprofloxacino o levofloxacino más metronidazol, o moxifloxacino solo.',
      criterios_tips: 'Embarazo: tetraciclinas y fluoroquinolonas son contraindicación relativa; el cotrimoxazol puede usarse salvo en el tercer trimestre. Eikenella corrodens resiste a las cefalosporinas de primera generación, los macrólidos, la clindamicina y los aminoglucósidos, por eso la clindamicina sola no sirve en la mordedura humana.',
      algoritmo: [
        'Lavar y desbridar; cerrar solo la cara',
        'Criterio de riesgo: antibiótico 3 a 5 días',
        'Tétanos y rabia',
        'Infectada: amoxicilina-clavulánico'
      ]
    },
    {
      nombre: 'IPTB en el inmunodeprimido',
      color: '#7a3b4f',
      definicion: 'En el inmunodeprimido sin VIH, la piel y las partes blandas son sitios frecuentes de infección y un reto diagnóstico: el defecto inmunitario atenúa o cambia los hallazgos, y una lesión que parece local e inocente puede ser una infección sistémica grave. Los gérmenes dependen del defecto (neutropenia, inmunidad celular, catéteres) e incluyen oportunistas como Aspergillus, sin olvidar S. pyogenes y S. aureus.',
      dx_diferencial: 'No infecciosas: erupción por fármacos, infiltración por el tumor de base, reacciones a quimioterapia o radioterapia, síndrome de Sweet, eritema multiforme, vasculitis leucocitoclástica y enfermedad injerto contra huésped en el trasplante alogénico (fuerte, alta). Infecciosas: bacterias, hongos, virus y parásitos. Preguntar por exposiciones: marisco crudo, mascotas y viajes (Vibrio vulnificus, Bartonella henselae, leishmaniasis cutánea).',
      laboratorio: 'Biopsia o aspirado de la lesión desde el principio, para histología y microbiología (fuerte, alta). En la fiebre con neutropenia: exploración completa, hemocultivos, radiografía de tórax y más imagen, incluida la TC de tórax, según la clínica.',
      tx_farmacologico: 'Primer episodio de fiebre y neutropenia con IPTB: hospitalizar y vancomicina más un antipseudomónico, como cefepima, un carbapenémico o piperacilina-tazobactam (fuerte, alta); ajustar al antibiograma y dar 7 a 14 días en la mayoría de las bacterianas. Aciclovir si se sospecha o confirma infección cutánea o diseminada por herpes simple o varicela-zóster. En la fiebre con neutropenia persistente o recurrente, añadir antifúngico empírico.',
      tx_intervencionista: 'Drenar el absceso de partes blandas tras la recuperación de la médula; cirugía en la fascitis necrotizante o la mionecrosis polimicrobiana que progresa (fuerte, baja).',
      criterios_tips: 'Riesgo alto: neutropenia prevista de más de 7 días y profunda (menos de 100 neutrófilos por µL) o MASCC menor de 21; bajo: neutropenia breve, pocas comorbilidades o MASCC de 21 o más. Los factores estimulantes de colonias y las transfusiones de granulocitos no se recomiendan de rutina (débil, moderada).',
      algoritmo: [
        'Diferencial amplio, no solo infección',
        'Biopsia o aspirado temprano',
        'Neutropenia: vancomicina más antipseudomónico',
        'Persistente: añadir antifúngico'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La celulitis tiene que haber mejorado a los 5 días: si no, se alarga el tratamiento y se buscan datos de infección profunda, porque la falta de respuesta al antibiótico es uno de ellos. La infección necrosante se revisa en quirófano a las 24 a 36 horas, y la piomiositis con bacteriemia persistente, con una nueva imagen.',
    parametros: [
      'Extensión del eritema y signos sistémicos',
      'Dolor, induración, ampollas o crepitación nuevos',
      'Respuesta de la celulitis a los 5 días',
      'Cultivo del pus y ajuste del antibiótico',
      'Hemocultivos persistentes en la piomiositis',
      'Reintervención a las 24 a 36 horas en la fascitis',
      'Edema y espacios interdigitales de las piernas'
    ],
    criterios_uci_general: 'Sospecha de infección necrosante o de gangrena gaseosa: cirugía urgente, antibiótico amplio, líquidos y cuidados intensivos. Celulitis con respuesta inflamatoria sistémica, alteración mental, inestabilidad, inmunodepresión grave, mala adherencia o fracaso ambulatorio: hospitalizar.',
    criterios_tips_general: 'La inflamación alrededor de un absceso no es una celulitis. Lo purulento se drena; el antibiótico es secundario. El SARM rara vez causa la celulitis típica. El oxígeno hiperbárico no se recomienda en la gangrena gaseosa. Las mordeduras no se cierran salvo en la cara.',
    criterios_trasplante_general: 'Celulitis que no mejora en 5 días: alargar y buscar infección profunda. Absceso recurrente: causa local, cultivo temprano y descolonización si es S. aureus. Celulitis recurrente pese a tratar los factores: profilaxis con penicilina.',
    prevencion: 'Tratar el edema, la obesidad, el eczema, la insuficiencia venosa y las alteraciones interdigitales; profilaxis antibiótica en la celulitis recurrente; descolonización en el absceso estafilocócico recurrente; toxoide tetánico tras una mordedura y valoración de la profilaxis de la rabia.'
  }
};

export const compCites = {
  'IPTB: gravedad y primera decisión': {
    definicion: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1], criterios_tips: [1]
  },
  'Impétigo y ectima': {
    definicion: [1], clinica: [1], laboratorio: [1], tx_farmacologico: [1], criterios_tips: [1]
  },
  'Abscesos, forúnculos y carbuncos': {
    definicion: [1], clinica: [1], laboratorio: [1], tx_intervencionista: [1], tx_farmacologico: [1], pronostico: [1, 2, 3], criterios_tips: [1]
  },
  'Abscesos recurrentes y descolonización': {
    definicion: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], pronostico: [3]
  },
  'Celulitis y erisipela': {
    definicion: [1], fisiopatologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_medico: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1], pronostico: [1]
  },
  'Celulitis recurrente': {
    definicion: [1], factores_riesgo: [1], tx_medico: [1], tx_farmacologico: [1], pronostico: [1]
  },
  'Fascitis necrotizante y gangrena de Fournier': {
    definicion: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_medico: [1], tx_intervencionista: [1], tx_farmacologico: [1], criterios_tips: [1]
  },
  'Gangrena gaseosa y mionecrosis por clostridios': {
    definicion: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_intervencionista: [1], tx_farmacologico: [1], criterios_uci: [1], criterios_tips: [1]
  },
  'Piomiositis': {
    definicion: [1], clinica: [1], laboratorio: [1], imagen: [1], tx_intervencionista: [1], tx_farmacologico: [1]
  },
  'Infección del sitio quirúrgico': {
    definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_intervencionista: [1], tx_farmacologico: [1], criterios_tips: [1]
  },
  'Mordeduras de perro, gato y humanas': {
    definicion: [1], epidemiologia: [1], tx_medico: [1], tx_intervencionista: [1], tx_farmacologico: [1], criterios_tips: [1]
  },
  'IPTB en el inmunodeprimido': {
    definicion: [1], dx_diferencial: [1], laboratorio: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_tips: [1]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Costras color miel sobre una base eritematosa', p: 'Impétigo no ampolloso', desc: 'Tópico 5 días si son pocas lesiones.' },
  { s: 'Úlceras circulares con costra adherida que dejan cicatriz', p: 'Ectima', desc: 'Siempre antibiótico oral, 7 días.' },
  { s: 'Masa con pus por varios folículos en la nuca de un diabético', p: 'Carbunco', desc: 'Incisión y drenaje; cultivo del pus.' },
  { s: 'Pierna roja, caliente y con piel de naranja, sin pus', p: 'Celulitis', desc: 'Estreptococo; 5 días; mirar entre los dedos.' },
  { s: 'Dolor desproporcionado con induración leñosa más allá del eritema', p: 'Fascitis necrotizante', desc: 'Cirujano de inmediato y antibiótico amplio.' },
  { s: 'Piel bronceada con ampollas rojo azuladas tras una herida', p: 'Gangrena gaseosa', desc: 'Desbridamiento urgente; penicilina más clindamicina.' },
  { s: 'Dolor y consistencia leñosa de un solo músculo con fiebre', p: 'Piomiositis', desc: 'Resonancia, drenaje y vancomicina.' },
  { s: 'Herida en los nudillos tras un puñetazo contra los dientes', p: 'Mordedura humana', desc: 'Amoxicilina-clavulánico; Eikenella resiste a clindamicina.' }
];

export const escalaRefs = {
  'Gravedad de la IPTB y tratamiento empírico (calculadora disponible)': [1],
  'Datos que sugieren infección profunda o necrosante': [1],
  'Infección del sitio quirúrgico: cuándo dar antibiótico (calculadora disponible)': [1],
  'Mordeduras: profilaxis antibiótica, tétanos y cierre (calculadora disponible)': [1]
};

export const escalaCalc = {
  'Gravedad de la IPTB y tratamiento empírico (calculadora disponible)': 'gravedadIptb',
  'Infección del sitio quirúrgico: cuándo dar antibiótico (calculadora disponible)': 'sitioQuirurgico',
  'Mordeduras: profilaxis antibiótica, tétanos y cierre (calculadora disponible)': 'mordedura'
};

export const compGroups = [
  { title: 'La primera decisión', items: ['IPTB: gravedad y primera decisión'] },
  { title: 'Infecciones superficiales', items: ['Impétigo y ectima', 'Abscesos, forúnculos y carbuncos', 'Abscesos recurrentes y descolonización', 'Celulitis y erisipela', 'Celulitis recurrente'] },
  { title: 'Necrosantes y del músculo', items: ['Fascitis necrotizante y gangrena de Fournier', 'Gangrena gaseosa y mionecrosis por clostridios', 'Piomiositis'] },
  { title: 'Situaciones especiales', items: ['Infección del sitio quirúrgico', 'Mordeduras de perro, gato y humanas', 'IPTB en el inmunodeprimido'] }
];

export const complicacionesIntro = 'La primera ficha es la decisión que ordena todo: si hay pus y cuál es la gravedad. Las cinco siguientes son las infecciones superficiales: impétigo, absceso, absceso recurrente, celulitis y celulitis recurrente. Las tres siguientes, las que destruyen fascia y músculo: fascitis necrotizante, gangrena gaseosa y piomiositis. Las tres últimas, situaciones especiales: la herida quirúrgica, las mordeduras y el inmunodeprimido.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo hospitalizar',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El diagnóstico de las IPTB es clínico. Lo que importa es separar lo purulento, que se drena, de lo no purulento, que se trata con antibiótico, y reconocer pronto los datos de infección profunda, que llevan al quirófano. Los cultivos se piden en el absceso, en el paciente grave o inmunodeprimido y en situaciones especiales, no en la celulitis típica.';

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
  root: { title: 'INFECCIONES DE PIEL Y TEJIDOS BLANDOS', color: '#7a4a35', target: 'definicion' },
  branches: [
    { title: 'Purulentas', sub: 'Absceso, forúnculo, carbunco', color: '#8c3a34', target: 'clasificacion', leaves: [
      { title: 'Drenar', sub: 'Incisión y drenaje', color: '#8a6a2e', target: 'complicaciones' },
      { title: 'Antibiótico', sub: 'Si hay signos sistémicos', color: '#5a4a6b', target: 'complicaciones' }
    ] },
    { title: 'No purulentas', sub: 'Celulitis y erisipela', color: '#3d6470', target: 'clasificacion', leaves: [
      { title: 'Estreptococo', sub: '5 días', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Grave', sub: 'Descartar necrosis', color: '#8c3a34', target: 'complicaciones' }
    ] },
    { title: 'Necrosantes', sub: 'Fascia y músculo', color: '#5a4a6b', target: 'complicaciones', leaves: [
      { title: 'Cirugía', sub: 'Urgente y repetida', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Antibiótico amplio', sub: 'Vancomicina más piperacilina-tazobactam', color: '#3d6470', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1], no_invasivos: [1], imagen: [1] };
export const clasificacionCite = [1];
export const seguimientoCite = [1];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
