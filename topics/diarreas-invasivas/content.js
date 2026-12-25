// topics/diarreas-invasivas/content.js - Shigelosis y otras diarreas bacterianas invasivas (Infectología, módulo 137).
// Fuentes, leídas en los pasajes que se citan (los números son los de bibliografia[]):
//   [1] Shane 2017, IDSA: recomendaciones 1 a 60 y tablas 2 a 7 (exposición, complicaciones, fármaco por germen, rehidratación).
//   [2] Panel de infecciones oportunistas, capítulo "Bacterial Enteric Infections" (octubre de 2024): dosis y duraciones del adulto con VIH.
//   [3] Riddle 2017, ISTM: diarrea del viajero, definiciones por función y tabla de dosis.
//   [4] Williams y Berkley 2018: revisión de la shigelosis. [5] Logan 2026, MMWR: Shigella extensamente resistente.
//   [6] Zhang 2026: carbapenémico frente a otros en 45 adultos. [7] Palma-Díaz 2025: Salmonella invasiva, La Raza, México.
//   [8] Hernández-Cortez 2026 y [9] Otsuka 2023: Campylobacter. [10] Wang 2019: Yersinia. [11] Mühlen 2020: toxina Shiga.
// Lo que el tema resuelve así:
//   - Las dosis de adulto por germen vienen casi todas de [2], escrita para personas con VIH. [1] elige el fármaco pero no da dosis. Se avisa en pantalla.
//   - Azitromicina: [3] da 500 mg por 3 días (o 1 g en dosis única) en la disentería del viajero; [2] da 5 días en el VIH. Van las dos.
//   - Salmonella: [2] prefiere ciprofloxacino si es sensible; en México 64,8 % no lo era [7]. De inicio, ceftriaxona: en eso coinciden [2] y [7].
//   - Ciprofloxacino en Shigella: umbral de 0,12 µg/mL en [1] y [2], aunque el laboratorio informe "sensible".
//   - [7] mezcla Typhi y no Typhi (no serotipó); se dice. La fiebre tifoidea vive en zoonosis-bacterianas-clasicas.
//   - El síndrome hemolítico urémico se detalla en anemias-hemoliticas-adquiridas; aquí, cómo sospecharlo y no provocarlo.

export const meta = {
  id: 'diarreas-invasivas',
  titulo: 'Shigelosis y otras diarreas bacterianas invasivas',
  accent: '#8a5a2e'
};

export const definicionText = `<p style="margin:0 0 14px;">Una diarrea es <strong>invasiva o inflamatoria</strong> cuando la bacteria o su toxina daña la mucosa, sobre todo del colon. Se nota en la cabecera: <strong>fiebre, sangre o moco, cólico intenso o tenesmo</strong>. La <strong>disentería</strong> es su forma más típica: evacuaciones frecuentes y escasas, con sangre y moco.</p>
<p style="margin:0 0 14px;">Las causas principales son <em>Shigella</em>, <em>Campylobacter</em>, <em>Salmonella</em> no tifoidea, <em>Escherichia coli</em> productora de toxina Shiga y <em>Yersinia</em>.</p>
<p style="margin:0;">El orden importa: <strong>primero los líquidos, después las heces y al final decidir el antibiótico</strong>. La mayoría no lo necesita. En la <em>E. coli</em> productora de toxina Shiga puede hacer daño.</p>`;
export const definicionCite = [1];

export const bibliografia = [
  'Shane AL, Mody RK, Crump JA, et al. 2017 Infectious Diseases Society of America clinical practice guidelines for the diagnosis and management of infectious diarrhea. Clin Infect Dis. 2017;65(12):e45-e80. doi:10.1093/cid/cix669',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Bacterial enteric infections. NIH, CDC, HIVMA/IDSA. Updated October 8, 2024. https://clinicalinfo.hiv.gov/',
  'Riddle MS, Connor BA, Beeching NJ, et al. Guidelines for the prevention and treatment of travelers\' diarrhea: a graded expert panel report. J Travel Med. 2017;24(Suppl 1):S57-S74. doi:10.1093/jtm/tax026',
  'Williams PCM, Berkley JA. Guidelines for the treatment of dysentery (shigellosis): a systematic review of the evidence. Paediatr Int Child Health. 2018;38(Suppl 1):S50-S65. doi:10.1080/20469047.2017.1409454',
  'Logan N, Birhane MG, McDonald SL, et al. Emergence of extensively drug-resistant shigellosis - United States, 2011-2023. MMWR Morb Mortal Wkly Rep. 2026;75(13):173-178. doi:10.15585/mmwr.mm7513a1',
  'Zhang Z, Tallman GB, Kendall B, Fox E. Clinical outcomes of carbapenem vs. non-carbapenem therapy in hospitalized adults with shigellosis. Antimicrob Steward Healthc Epidemiol. 2026;6(1):e238. doi:10.1017/ash.2026.10820',
  'Palma-Díaz EJ, Domínguez-Hermosillo JC, Tondopó-Guerrero J, et al. Clinical and microbiological profile of invasive Salmonella disease in Mexico: a single-center retrospective study. BMC Infect Dis. 2025;26(1):113. doi:10.1186/s12879-025-12373-5',
  'Hernández-Cortez C, Saldaña-Padilla A, Muñoz-Mateo LF, et al. Infections and syndromes caused by Campylobacter. Microorganisms. 2026;14(6):1226. doi:10.3390/microorganisms14061226',
  'Otsuka Y, Hagiya H, Takahashi M, et al. Clinical characteristics of Campylobacter bacteremia: a multicenter retrospective study. Sci Rep. 2023;13(1):647. doi:10.1038/s41598-022-27330-4',
  'Wang EW, Bhatti M, Cantu S, Okhuysen PC. Diagnosis of Yersinia enterocolitica infection in cancer patients with diarrhea in the era of molecular diagnostics for gastrointestinal infections. Open Forum Infect Dis. 2019;6(4):ofz116. doi:10.1093/ofid/ofz116',
  'Mühlen S, Dersch P. Treatment strategies for infections with Shiga toxin-producing Escherichia coli. Front Cell Infect Microbiol. 2020;10:169. doi:10.3389/fcimb.2020.00169'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'No necesita estudio de heces',
      tituloB: 'Sí hay que estudiar',
      compensada: 'Diarrea líquida de pocos días, sin fiebre ni sangre, en una persona sana e hidratada: líquidos, dieta habitual y señales de alarma.',
      descompensada: '<strong>Fiebre, sangre o moco, cólico o dolor intenso, o sepsis.</strong> También con inmunodepresión, en un brote, o si dura 14 días o más. Preguntar siempre: comida, viaje, animales, contacto sexual oral-anal, antibióticos recientes y trabajo con alimentos.'
    },
    laboratorio: [
      { prueba: 'Heces: cultivo o panel molecular', utilidad: 'Buscar <em>Salmonella</em>, <em>Shigella</em>, <em>Campylobacter</em>, <em>Yersinia</em>, <em>E. coli</em> productora de toxina Shiga y <em>C. difficile</em>. Tomarlas antes del antibiótico.' },
      { prueba: 'Cultivo si el panel es positivo', utilidad: 'El panel detecta ADN, no bacterias vivas, y no da sensibilidades. Sin cultivo no hay antibiograma.' },
      { prueba: 'Toxina Shiga y <em>E. coli</em> O157', utilidad: 'En toda diarrea con sangre. El cultivo busca O157; la prueba de toxina o de sus genes encuentra las demás. Si se puede, distinguir la toxina 2, que es la más potente.' },
      { prueba: 'Hemocultivos', utilidad: 'Sepsis, sospecha de fiebre entérica, inmunodepresión, anemia hemolítica, o fiebre sin explicación tras un viaje a zona de tifoidea. En la persona con VIH: toda diarrea con fiebre.' },
      { prueba: 'Biometría, electrolitos, urea y creatinina', utilidad: 'Valoran la deshidratación. Con <em>E. coli</em> productora de toxina Shiga se repiten: hemoglobina y plaquetas que bajan avisan antes que el riñón.' },
      { prueba: 'Frotis de sangre', utilidad: 'Si se sospecha síndrome hemolítico urémico: buscar esquistocitos.' },
      { prueba: 'Leucocitos fecales y lactoferrina', utilidad: '<strong>No</strong> sirven para decidir la causa de una diarrea aguda. Tampoco la serología.' }
    ],
    no_invasivos: [
      { metodo: 'Valoración de la hidratación', interpretacion: 'Pulso, presión, llenado capilar, mucosas, estado mental y diuresis. Es lo primero, antes de cualquier prueba.', cutoff: 'A todos' },
      { metodo: 'Duración', interpretacion: 'Aguda: menos de 7 días. Prolongada: de 7 a 13. Persistente: de 14 a 29. Crónica: 30 o más. Desde 14 días cambian las causas: parásitos y enfermedad no infecciosa.', cutoff: '14 días' }
    ],
    imagen: [
      { modalidad: 'Tomografía o ultrasonido', hallazgos: 'No es rutina. Se pide si se sospecha peritonitis, aire libre, megacolon tóxico o un foco fuera del intestino. En la persona mayor con <em>Salmonella</em> o <em>Yersinia</em> invasiva y fiebre que persiste, buscar <strong>aortitis o aneurisma micótico</strong>.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Tres patrones orientan antes del laboratorio. <strong>Disentería con fiebre</strong>: <em>Shigella</em>, <em>Campylobacter</em>, <em>Salmonella</em>. <strong>Sangre con poca o ninguna fiebre y mucho cólico</strong>: <em>E. coli</em> productora de toxina Shiga. <strong>Fiebre con dolor en la fosa iliaca derecha</strong>: <em>Yersinia</em>, que imita una apendicitis. Ningún patrón confirma el germen.',
    escalas: [
      { nombre: '¿Antibiótico empírico? (calculadora disponible)', componentes: 'Sangre · fiebre · viaje · sepsis · inmunodepresión · sospecha de toxina Shiga', formula: 'Disentería con fiebre documentada y dolor, viaje con 38,5 °C o más, sepsis, o enfermedad grave con inmunodepresión.', interpretacion: 'Fuera de esos casos, líquidos y esperar el resultado. Con sospecha de toxina Shiga, evitarlo.' },
      { nombre: 'Tratamiento por germen (calculadora disponible)', componentes: 'Germen · VIH avanzado · bacteriemia · resistencia', formula: 'Shigella y Campylobacter: azitromicina o según sensibilidad. Salmonella: solo si hay riesgo. Toxina Shiga 2: no dar antibiótico.', interpretacion: 'Se ajusta siempre al antibiograma.' },
      { nombre: 'Plan de líquidos (calculadora disponible)', componentes: 'Grado de deshidratación · tolerancia oral · peso', formula: 'Leve a moderada: suero oral, 2 a 4 L en el adulto. Grave: cristaloide isotónico intravenoso hasta recuperar pulso, perfusión y estado mental.', interpretacion: 'Después, reponer lo que se sigue perdiendo.' },
      { nombre: 'Vigilancia con toxina Shiga (calculadora disponible)', componentes: 'Plaquetas · hemoglobina · creatinina · frotis', formula: 'Plaquetas o hemoglobina que bajan, creatinina que sube o esquistocitos: sospechar síndrome hemolítico urémico.', interpretacion: 'La tendencia importa más que un valor aislado.' }
    ]
  },
  complicaciones: [
    {
      nombre: '¿Es una diarrea invasiva?', color: '#8a5a2e',
      definicion: 'Diarrea es tener 3 o más evacuaciones sueltas en 24 horas. Es invasiva si hay datos de inflamación del colon.',
      fisiopatologia: 'La diarrea acuosa viene sobre todo del intestino delgado: mucho volumen y poca inflamación. La invasiva viene del colon: poco volumen, urgencia, sangre y moco.',
      factores_riesgo: ['Pollo mal cocido: <em>Campylobacter</em> y <em>Salmonella</em>', 'Carne de res mal cocida o visita a una granja: toxina Shiga', 'Cerdo mal cocido: <em>Yersinia</em>', 'Huevo, reptiles y aves de corral: <em>Salmonella</em>', 'Contacto oral-anal: <em>Shigella</em>, <em>Salmonella</em> y <em>Campylobacter</em>', 'Mariscos crudos: <em>Vibrio</em>'],
      clinica: 'Fiebre, sangre visible, moco, tenesmo y cólico. La sangre con poca fiebre obliga a pensar en toxina Shiga. El vómito que domina y dura un día apunta a una toxina en el alimento.',
      criterios_dx: '<strong>Estudiar las heces</strong> si hay fiebre, sangre o moco, cólico o dolor intenso, o sepsis. También en un brote y en inmunodepresión. La diarrea acuosa, breve y sin fiebre no lo necesita.',
      laboratorio: 'Cultivo o panel molecular con toxina Shiga. Cultivo dirigido si el panel es positivo, para tener sensibilidades. <em>C. difficile</em> si hubo antibióticos en las últimas 8 a 12 semanas.',
      dx_diferencial: 'Colitis por <em>C. difficile</em>, amebiasis, colitis isquémica, enfermedad inflamatoria intestinal, citomegalovirus en inmunodepresión y proctitis por infección de transmisión sexual.',
      tx_medico: 'Hidratar mientras se estudia. Preguntar por otros enfermos: dos casos o más con la misma comida son un posible brote y se notifican.',
      tx_farmacologico: 'No todos lo necesitan: ver la ficha de antibiótico empírico.',
      criterios_uci: 'Choque, alteración del estado mental, vientre rígido o distendido, u oliguria.',
      criterios_tips: 'Preguntar «¿cuánto y cómo?» distingue más que contar las evacuaciones: muchas y escasas, con pujo, son del colon.',
      criterios_trasplante: 'Si dura 14 días o más, buscar parásitos y causas no infecciosas.',
      algoritmo: ['¿Está deshidratado? Líquidos ya', '¿Fiebre, sangre, moco, dolor intenso?', 'No: tratar en casa con señales de alarma', 'Sí: heces con toxina Shiga', '¿Sepsis o inmunodepresión? Hemocultivos', 'Decidir el antibiótico']
    },
    {
      nombre: 'Líquidos, dieta y síntomas', color: '#2e5c7a',
      definicion: 'Rehidratar es el tratamiento principal de toda diarrea. La mayoría de las muertes son por deshidratación.',
      fisiopatologia: 'El intestino inflamado conserva el transporte de sodio acoplado a glucosa. Por eso el suero oral funciona aunque la diarrea siga.',
      factores_riesgo: ['Edad avanzada', 'Diuréticos, inhibidores de la enzima convertidora y metformina', 'Enfermedad renal o cardiaca', 'Vómito persistente'],
      clinica: '<strong>Grave</strong>: choque, estado mental alterado o pulso débil. <strong>Leve a moderada</strong>: sed, boca seca, taquicardia y poca orina, pero alerta y capaz de beber.',
      criterios_dx: 'La vía la decide el paciente: alerta, sin íleo y capaz de beber, <strong>oral</strong>. Choque, estado mental alterado, íleo o fracaso de la vía oral, <strong>intravenosa</strong>.',
      laboratorio: 'Electrolitos y creatinina en la deshidratación moderada o grave, en la persona mayor y con enfermedad renal.',
      dx_diferencial: 'Choque séptico: si no responde a líquidos, no era solo deshidratación.',
      tx_medico: '<strong>Suero oral de osmolaridad baja</strong>: 2 a 4 L en el adulto con deshidratación leve a moderada; después, reponer las pérdidas. <strong>Grave</strong>: cristaloide isotónico en bolos, hasta normalizar pulso, perfusión y estado mental. Comer normal en cuanto se rehidrata.',
      tx_farmacologico: '<strong>Loperamida</strong>: 4 mg y luego 2 mg tras cada evacuación, máximo 16 mg al día. Solo en el adulto sano con diarrea <strong>acuosa</strong>. Se evita con fiebre o sangre: riesgo de megacolon tóxico. Los probióticos se pueden ofrecer en el inmunocompetente (recomendación débil).',
      criterios_uci: 'Hipotensión que no cede con los bolos, acidosis o lesión renal que progresa.',
      criterios_tips: 'Jugos, refrescos y bebidas deportivas no sustituyen al suero oral.',
      criterios_trasplante: 'Pausar diuréticos, inhibidores de la enzima convertidora y metformina mientras haya deshidratación, y escribir cuándo se reinician.',
      algoritmo: ['Valorar pulso, perfusión y estado mental', 'Grave: cristaloide intravenoso en bolos', 'Alerta y bebe: suero oral, 2 a 4 L', 'Reponer lo que se siga perdiendo', 'Dieta habitual', 'Loperamida solo si no hay fiebre ni sangre']
    },
    {
      nombre: '¿Antibiótico empírico?', color: '#8c2e3a',
      definicion: 'Decidir si se trata antes de tener el resultado. En el adulto sano, la regla con diarrea con sangre es <strong>no</strong>, con excepciones claras.',
      fisiopatologia: 'El beneficio es modesto: cerca de un día menos de síntomas. El riesgo es real: resistencia, <em>C. difficile</em> y, con toxina Shiga, más producción de toxina.',
      epidemiologia: 'En viajeros a México, 56 % de los <em>Campylobacter</em> eran resistentes a fluoroquinolonas; en Tailandia, más de 92 %.',
      factores_riesgo: ['Viaje reciente a Asia o África: resistencia a fluoroquinolonas', 'Hombres que tienen sexo con hombres: <em>Shigella</em> resistente', 'Antibiótico reciente'],
      clinica: 'Medir la temperatura en la consulta: la fiebre documentada pesa en la decisión.',
      criterios_dx: '<strong>Sí</strong>: disentería con fiebre documentada en consulta y dolor abdominal, sugestiva de <em>Shigella</em>; viaje internacional con 38,5 °C o más, o con sepsis. <strong>Valorar</strong>: inmunodepresión con enfermedad grave y diarrea con sangre. <strong>No</strong>: diarrea acuosa aguda del adulto sano, diarrea de 14 días o más, y sospecha de toxina Shiga.',
      laboratorio: 'Heces antes de la primera dosis. Hemocultivos si hay sepsis o inmunodepresión.',
      dx_diferencial: 'Sangre abundante, casi sin fiebre, tras comer carne mal cocida: pensar en toxina Shiga y no dar antibiótico.',
      tx_medico: 'Explicar por qué se espera. No tratar a los contactos sin síntomas.',
      tx_farmacologico: '<strong>Azitromicina</strong> 500 mg al día por 3 días, o 1 g en dosis única: es la preferida en la disentería del viajero. <strong>Ciprofloxacino</strong> solo si la sensibilidad local lo permite. <strong>Sepsis o VIH avanzado con diarrea grave</strong>: ceftriaxona 1 a 2 g cada 24 horas intravenosa.',
      criterios_uci: 'En la enfermedad crítica con sospecha de bacteriemia por <em>Shigella</em> o <em>Campylobacter</em>, la guía de VIH prefiere un carbapenémico.',
      criterios_tips: 'Rifaximina no sirve si hay fiebre o sangre: casi no se absorbe y no trata la enfermedad invasiva.',
      criterios_trasplante: 'Con el germen identificado, ajustar o suspender. Si es toxina Shiga, suspender.',
      algoritmo: ['Líquidos y heces', '¿Sospecha de toxina Shiga? No dar', '¿Sepsis? Ceftriaxona y hemocultivos', '¿Disentería con fiebre y dolor? Azitromicina', '¿Viaje con 38,5 °C o más? Azitromicina', 'El resto: esperar el resultado']
    },
    {
      nombre: 'Shigelosis', color: '#a8562a',
      definicion: 'Infección del colon por <em>Shigella</em>: <em>S. sonnei</em>, <em>S. flexneri</em>, <em>S. boydii</em> y <em>S. dysenteriae</em>. Es la causa clásica de disentería.',
      fisiopatologia: 'Invade el epitelio del colon y pasa de célula a célula. Resiste el ácido gástrico: bastan de <strong>10 a 100 bacterias</strong>. Por eso pasa con tanta facilidad de una persona a otra. <em>S. dysenteriae</em> tipo 1 produce toxina Shiga.',
      epidemiologia: 'Unos 165 millones de episodios al año, casi todos en países de ingresos bajos y medios. En los de ingresos altos se ve en viajeros, en brotes y en hombres que tienen sexo con hombres.',
      factores_riesgo: ['Contacto con un caso en casa', 'Contacto oral-anal', 'Viaje a zona con mal saneamiento', 'Falta de vivienda', 'VIH con menos de 200 CD4'],
      clinica: 'Fiebre, cólico y diarrea que empieza acuosa y se vuelve escasa, con sangre, moco y tenesmo. Complicaciones: sepsis, perforación, megacolon tóxico, convulsiones y reacción leucemoide. Es más grave después de los 50 años.',
      criterios_dx: 'Se confirma con <strong>cultivo o prueba molecular en heces</strong>. Todo resultado positivo necesita antibiograma, que incluya azitromicina si el laboratorio puede hacerlo.',
      laboratorio: 'Concentración inhibitoria de ciprofloxacino: con <strong>0,12 µg/mL o más, evitar las fluoroquinolonas</strong>, aunque el informe diga «sensible». Hemocultivos si hay sepsis o inmunodepresión.',
      dx_diferencial: '<em>Campylobacter</em>, <em>Salmonella</em>, <em>E. coli</em> enteroinvasiva, amebiasis (más lenta, de semanas) y enfermedad inflamatoria intestinal.',
      tx_medico: 'Hidratar y evitar la loperamida: puede prolongar o agravar el cuadro. El caso leve que ya mejora al llegar el cultivo puede quedarse sin antibiótico.',
      tx_farmacologico: 'Según sensibilidad. <strong>Azitromicina</strong> 500 mg al día (3 días en el viajero, 5 en el VIH), <strong>ciprofloxacino</strong> 500 mg cada 12 horas (3 días en el sano; 5 a 10 en el VIH) o <strong>ceftriaxona</strong> 1 a 2 g cada 24 horas. Bacteriemia: al menos 14 días y <strong>sin</strong> azitromicina ni trimetoprima-sulfametoxazol.',
      criterios_uci: 'Distensión, dolor que aumenta, convulsión o choque.',
      criterios_tips: 'Ampicilina y trimetoprima-sulfametoxazol solo valen con sensibilidad demostrada. Amoxicilina, nitrofuranos y cefalosporinas de primera y segunda generación no sirven.',
      criterios_trasplante: 'Con un antibiótico eficaz mejora en 48 horas. Si no, sospechar resistencia y repetir el cultivo.',
      pronostico: 'El adulto sano suele recuperarse. El antibiótico acorta la fiebre y la diarrea, y la eliminación en heces baja de unas 4 semanas a unos 3 días.',
      algoritmo: ['Disentería con fiebre', 'Líquidos, heces y antibiograma', 'Grave o de riesgo: tratar ya', 'Leve y mejorando: puede esperar', 'Ajustar al antibiograma', 'Sin mejoría a las 48 horas: ¿resistente?']
    },
    {
      nombre: 'Shigella extensamente resistente', color: '#8c2e3a',
      definicion: 'La que resiste a la vez <strong>ampicilina, azitromicina, ceftriaxona, ciprofloxacino y trimetoprima-sulfametoxazol</strong>. No queda un oral habitual que sirva.',
      fisiopatologia: 'Acumula genes de resistencia que comparte con otras enterobacterias, y se extiende por contacto directo entre personas.',
      epidemiologia: 'Estados Unidos: de 0 % en 2011 a 2015 a <strong>8,5 % en 2023</strong>. Mediana de edad de 41 años y 86 % hombres. De los que tenían el dato, 47 % vivía con VIH. Más de 80 % <strong>no había viajado</strong> fuera del país. Aquí no hay un dato mexicano.',
      factores_riesgo: ['Hombres que tienen sexo con hombres', 'VIH', 'Falta de vivienda', 'Contacto con un caso'],
      clinica: 'Igual que la shigelosis común, pero no mejora con azitromicina, ciprofloxacino ni ceftriaxona. Más de un tercio se hospitalizó.',
      criterios_dx: 'Antibiograma con resistencia a los cinco. Sospecharla si no mejora a las 48 horas con un fármaco habitual.',
      laboratorio: 'Pedir cultivo aunque el panel ya sea positivo. En una serie de 45 adultos solo se probó la sensibilidad en 26 %.',
      dx_diferencial: 'Diagnóstico equivocado, otra infección a la vez o una complicación del colon.',
      tx_medico: 'Hidratar. Si ya mejora, el soporte puede bastar. Infectología y aviso a epidemiología.',
      tx_farmacologico: '<strong>No hay un tratamiento establecido.</strong> En la enfermedad grave se inicia un <strong>carbapenémico</strong> intravenoso hasta tener sensibilidades. La fosfomicina, el pivmecilinam y los carbapenémicos orales podrían servir, con pocos datos. En ese reporte no hubo resistencia a meropenem ni a fosfomicina.',
      criterios_uci: 'Sepsis, bacteriemia o inmunodepresión avanzada.',
      criterios_tips: 'En la serie de 45 adultos con shigelosis, el carbapenémico no acortó los síntomas: 18 frente a 29 horas, sin diferencia estadística. Conviene reservarlo para el caso grave o resistente.',
      criterios_trasplante: 'Buscar VIH y otras infecciones de transmisión sexual si el contagio pudo ser sexual.',
      algoritmo: ['Shigella sin mejoría a las 48 horas', 'Cultivo y antibiograma completo', '¿Mejora solo? Soporte', '¿Grave? Carbapenémico intravenoso', 'Infectología y notificación', 'Prevenir contagios']
    },
    {
      nombre: 'Campylobacter', color: '#6a5a2e',
      definicion: 'Enteritis por <em>Campylobacter jejuni</em> (80 a 90 %) o <em>C. coli</em>. El reservorio principal son las aves.',
      fisiopatologia: 'Coloniza el moco e invade la mucosa. Los azúcares de su superficie se parecen a los gangliósidos del nervio: de ahí el Guillain-Barré posterior.',
      epidemiologia: 'En Estados Unidos, en 2018, 29 % de <em>C. jejuni</em> resistía ciprofloxacino y 2 % azitromicina. En <em>C. coli</em>: 41 y 13 %.',
      factores_riesgo: ['Pollo crudo o mal cocido', 'Tabla o cuchillo contaminados', 'Leche sin pasteurizar', 'Viaje', 'VIH u otra inmunodepresión'],
      clinica: 'Incuba de 2 a 5 días. Fiebre, cólico intenso y diarrea, a veces con sangre. El dolor puede imitar un abdomen agudo. Se resuelve en 5 a 7 días.',
      criterios_dx: 'Panel molecular o cultivo en medio especial y ambiente con poco oxígeno: hay que <strong>pedirlo</strong> si el laboratorio no lo hace de rutina.',
      laboratorio: 'Antibiograma si se va a tratar. Hemocultivos con inmunodepresión o fiebre persistente: en una serie de 39 bacteriemias, 46 % tuvo <strong>fiebre sin gastroenteritis</strong>.',
      dx_diferencial: 'Apendicitis, <em>Yersinia</em>, enfermedad inflamatoria intestinal.',
      tx_medico: 'Líquidos. La mayoría cura sin antibiótico.',
      tx_farmacologico: 'Tratar la disentería, la fiebre alta, el dolor intenso o la inmunodepresión. <strong>Azitromicina</strong> 500 mg al día (3 días en el viajero, 5 en el VIH). Ciprofloxacino solo si es sensible. <strong>Bacteriemia</strong>: no usar azitromicina; en el VIH, fluoroquinolona sensible más un aminoglucósido, al menos 14 días.',
      criterios_uci: 'Las cefalosporinas de tercera generación no son fiables contra <em>Campylobacter</em>. En el grave, carbapenémico hasta tener sensibilidades.',
      criterios_tips: '<em>C. fetus</em> da más fiebre y bacteriemia que diarrea, y puede sembrar aneurismas, piel y hueso.',
      criterios_trasplante: 'Debilidad que asciende en las semanas siguientes: urgencias, por posible Guillain-Barré.',
      algoritmo: ['Fiebre, cólico y diarrea', 'Heces con panel o cultivo especial', 'Leve: líquidos', 'Disentería o fiebre alta: azitromicina', 'Bacteriemia: antibiograma e infectología']
    },
    {
      nombre: 'Salmonella no tifoidea', color: '#a8562a',
      definicion: 'Gastroenteritis por <em>Salmonella enterica</em> de serotipos distintos de Typhi y Paratyphi. La fiebre tifoidea se explica en el tema de zoonosis bacterianas.',
      fisiopatologia: 'Entra por las placas de Peyer y vive dentro del macrófago. Por eso, con la inmunidad celular dañada, pasa a la sangre.',
      factores_riesgo: ['Huevo o pollo mal cocidos', 'Reptiles y aves de corral', 'Antiácidos', 'Células falciformes y otras hemoglobinopatías', 'VIH con menos de 200 CD4'],
      clinica: 'Fiebre, náusea, cólico y diarrea, a veces con sangre. Cede sola en pocos días.',
      criterios_dx: 'Cultivo o panel en heces. Preguntar por los <strong>factores que cambian la conducta</strong>: más de 50 años con ateroesclerosis, inmunodepresión, valvulopatía, prótesis vascular o enfermedad articular importante.',
      laboratorio: 'Hemocultivos con inmunodepresión, sepsis o fiebre que persiste.',
      dx_diferencial: 'Las otras diarreas invasivas y la fiebre entérica: fiebre de más de una semana, con poca diarrea.',
      tx_medico: 'En el adulto sano, <strong>solo líquidos</strong>.',
      tx_farmacologico: 'El caso no complicado <strong>no se trata con antibiótico</strong>. Con factores de riesgo, tratar según sensibilidad: ceftriaxona, ciprofloxacino, trimetoprima-sulfametoxazol o amoxicilina. En la persona con VIH <strong>siempre</strong> se trata (ver su ficha).',
      criterios_uci: 'Sepsis, bacteriemia o dolor nuevo en tórax, espalda o abdomen en una persona con ateroesclerosis.',
      criterios_tips: 'Es el ejemplo clásico de germen identificado que no obliga a tratar: se trata al paciente, no al cultivo.',
      criterios_trasplante: 'No repetir el cultivo de rutina si se recuperó. Quien maneja alimentos sigue la norma sanitaria local.',
      algoritmo: ['Salmonella en heces', '¿Sano y sin sepsis? Líquidos', '¿Riesgo o VIH? Hemocultivos y tratar', '¿Bacteriemia? Buscar foco']
    },
    {
      nombre: 'E. coli productora de toxina Shiga', color: '#8c2e3a',
      definicion: 'Colitis hemorrágica por <em>E. coli</em> O157:H7 y otros serotipos. Su complicación temida es el <strong>síndrome hemolítico urémico</strong>.',
      fisiopatologia: 'La bacteria no invade: se adhiere y libera la toxina. Esta daña el endotelio del riñón y del cerebro. Algunos antibióticos, sobre todo las quinolonas, activan el virus que lleva el gen y <strong>aumentan la toxina</strong>.',
      factores_riesgo: ['Carne de res molida mal cocida', 'Verdura cruda y germinados', 'Leche sin pasteurizar', 'Granjas y zoológicos de contacto', 'Edades extremas'],
      clinica: 'Cólico intenso y diarrea que se vuelve francamente sanguinolenta, <strong>con poca o ninguna fiebre</strong>. Cerca de 10 % de los síndromes hemolíticos urémicos ocurre sin diarrea con sangre.',
      criterios_dx: 'Cultivo para O157 <strong>y</strong> prueba de toxina Shiga o de sus genes. Con la prueba positiva y anemia, plaquetas bajas y lesión renal: síndrome hemolítico urémico.',
      laboratorio: 'Hemoglobina, plaquetas, electrolitos, urea y creatinina <strong>de forma seriada</strong>. Frotis si se sospecha hemólisis. Las plaquetas bajan antes de que falle el riñón.',
      dx_diferencial: 'Colitis isquémica, <em>Shigella</em>, púrpura trombocitopénica trombótica (ADAMTS13) y síndrome hemolítico urémico atípico.',
      tx_medico: 'Soporte y buena hidratación. Diálisis si hace falta. No hay un tratamiento específico probado.',
      tx_farmacologico: '<strong>Evitar los antibióticos</strong> si es O157, si produce toxina 2 o si no se sabe qué toxina es. Evitar la loperamida. Si solo produce toxina 1, el beneficio y el daño son inciertos.',
      criterios_uci: 'Oliguria, confusión, convulsión, plaquetas que caen o creatinina que sube.',
      criterios_tips: 'Diarrea con sangre y casi sin fiebre: antes de escribir «ciprofloxacino», pedir la toxina.',
      criterios_trasplante: 'Vigilar laboratorio hasta que las plaquetas se estabilicen y los síntomas cedan. El detalle del síndrome está en el tema de anemias hemolíticas adquiridas.',
      algoritmo: ['Sangre, cólico y poca fiebre', 'Cultivo O157 y toxina Shiga', 'Sin antibiótico ni loperamida', 'Hidratar', 'Laboratorio seriado', 'Plaquetas bajan: hospital y nefrología']
    },
    {
      nombre: 'Yersinia enterocolitica', color: '#5a4a7a',
      definicion: 'Enterocolitis por una enterobacteria que se multiplica en frío. Se asocia al cerdo y a los lácteos.',
      fisiopatologia: 'Invade el íleon terminal y los ganglios del mesenterio. Necesita hierro: la sobrecarga la favorece.',
      factores_riesgo: ['Cerdo crudo o mal cocido', 'Hemocromatosis y otras sobrecargas de hierro', 'Hemoglobinopatías', 'Cáncer e inmunodepresión'],
      clinica: 'Diarrea con o sin sangre, fiebre y <strong>dolor en la fosa iliaca derecha que imita una apendicitis</strong>. En 14 pacientes con cáncer, 79 % tuvo diarrea.',
      criterios_dx: 'Panel molecular o cultivo dirigido. Pensarla con dolor abdominal persistente y fiebre tras comer cerdo mal cocido.',
      laboratorio: 'Avisar al laboratorio: el cultivo habitual puede pasarla por alto. Antibiograma: suele resistir amoxicilina-clavulanato.',
      dx_diferencial: 'Apendicitis, enfermedad de Crohn, tuberculosis intestinal, <em>Campylobacter</em>.',
      tx_medico: 'En la persona sana suele curar sola, con líquidos.',
      tx_farmacologico: 'Enfermedad grave, bacteriemia o inmunodepresión: <strong>trimetoprima-sulfametoxazol</strong>. Alternativas: cefotaxima o ciprofloxacino. Los ensayos no han mostrado beneficio en el cuadro leve.',
      criterios_uci: 'Sepsis en una persona con sobrecarga de hierro.',
      criterios_tips: 'El eritema nudoso o la artritis semanas después de una diarrea febril la hacen sospechar.',
      criterios_trasplante: 'En la persona mayor con fiebre que persiste, buscar aneurisma micótico.',
      algoritmo: ['Fiebre y dolor en fosa iliaca derecha', 'Imagen: ¿apéndice normal?', 'Panel o cultivo dirigido', 'Sano: líquidos', 'Grave o con riesgo: tratar']
    },
    {
      nombre: 'Vibrio: marisco, agua de mar y cólera', color: '#2e5c7a',
      definicion: 'Bacterias del agua de mar y salobre. <em>V. cholerae</em> da diarrea acuosa masiva, que <strong>no es invasiva</strong>. Otros, como <em>V. vulnificus</em>, pueden invadir la sangre.',
      fisiopatologia: 'El cólera actúa por toxina, sin dañar la mucosa. <em>V. vulnificus</em> crece rápido con hierro alto y con el hígado enfermo.',
      factores_riesgo: ['Ostiones y mariscos crudos', 'Herida expuesta a agua de mar', '<strong>Cirrosis</strong> y otra hepatopatía crónica', 'Hemocromatosis e insuficiencia renal crónica'],
      clinica: '<strong>Cólera</strong>: evacuaciones como agua de arroz, sin fiebre, con choque en horas. <strong><em>V. vulnificus</em></strong>: sepsis en la persona con cirrosis que comió ostiones.',
      criterios_dx: 'Pedir <em>Vibrio</em> de forma expresa si hay evacuaciones en agua de arroz de gran volumen, exposición a agua salada o salobre, consumo de marisco crudo, o viaje a zona de cólera.',
      laboratorio: 'Cultivo en medio especial. Electrolitos y creatinina en el cólera. Hemocultivos si hay sepsis.',
      dx_diferencial: 'Otras diarreas acuosas; en la sepsis con lesiones de piel, fascitis necrosante de otra causa.',
      tx_medico: 'Cólera: líquidos en gran cantidad, primero por la vena si hay choque. Es de notificación obligatoria.',
      tx_farmacologico: '<strong>Cólera</strong>: doxiciclina; alternativas, ciprofloxacino, azitromicina o ceftriaxona. <strong>Otro <em>Vibrio</em>, solo intestinal</strong>: en general nada. <strong>Invasivo</strong>: ceftriaxona <strong>más</strong> doxiciclina, sin esperar el cultivo.',
      criterios_uci: 'Sepsis en la persona con hepatopatía: ingreso y antibiótico inmediato.',
      criterios_tips: 'A toda persona con cirrosis: no comer mariscos crudos.',
      criterios_trasplante: 'Lesión de piel que crece rápido o duele en exceso: valoración quirúrgica urgente.',
      algoritmo: ['¿Marisco crudo o agua de mar?', 'Agua de arroz: líquidos y pensar en cólera', 'Sepsis y hepatopatía: V. vulnificus', 'Ceftriaxona más doxiciclina', 'Avisar al laboratorio']
    },
    {
      nombre: 'Diarrea del viajero', color: '#3f6b52',
      definicion: 'Diarrea durante un viaje o poco después. La gravedad se mide por <strong>lo que impide hacer</strong>, no por el número de evacuaciones.',
      fisiopatologia: 'Casi siempre bacteriana y breve. Cerca de 10 % es por parásitos y puede durar semanas; <em>Giardia</em> es el más frecuente.',
      factores_riesgo: ['Destino y tipo de viaje', 'Comida de calle y agua no tratada', 'Edad joven', 'Antiácidos'],
      clinica: '<strong>Leve</strong>: tolerable, no cambia los planes. <strong>Moderada</strong>: molesta e interfiere. <strong>Grave</strong>: incapacita. <strong>Toda disentería es grave</strong>.',
      criterios_dx: 'Es clínico. Se estudia si es grave, si persiste o si falló el tratamiento. Desde los 14 días, buscar parásitos. Con antibióticos en las 8 a 12 semanas previas, <em>C. difficile</em>.',
      laboratorio: 'Panel molecular o cultivo en esos casos. Hemocultivos si hay fiebre sin explicación: puede ser fiebre entérica.',
      dx_diferencial: 'Fiebre tifoidea, paludismo (en quien vuelve con fiebre de zona endémica) y giardiasis.',
      tx_medico: 'Suero oral. En la leve, loperamida sin antibiótico.',
      tx_farmacologico: '<strong>Grave, con fiebre o con sangre</strong>: azitromicina 1 g en dosis única, o 500 mg al día por 3 días. <strong>Grave sin disentería</strong>: también levofloxacino 500 mg o ciprofloxacino 750 mg en dosis única, según la zona. <strong>Rifaximina</strong> 200 mg tres veces al día por 3 días, solo si no es invasiva.',
      criterios_uci: 'Sepsis o deshidratación grave.',
      criterios_tips: 'Tras la dosis única, si no se resuelve en 24 horas se completa hasta 3 días. Azitromicina alarga el QT: revisar otros fármacos.',
      criterios_trasplante: 'Tomar antibiótico en el viaje aumenta la colonización por enterobacterias resistentes: otra razón para no usarlo en la diarrea leve.',
      algoritmo: ['¿Fiebre o sangre? Azitromicina', '¿Incapacita? Antibiótico de dosis única', '¿Molesta? Loperamida, con o sin antibiótico', '¿Tolerable? Suero oral y loperamida', '14 días o más: buscar parásitos']
    },
    {
      nombre: 'Diarrea invasiva en la persona con VIH', color: '#5a4a7a',
      definicion: 'Los mismos gérmenes, con más bacteriemia, más recaídas y tratamientos más largos. El riesgo sube cuando los CD4 bajan de 200.',
      fisiopatologia: 'La mucosa pierde linfocitos CD4 y deja pasar la bacteria. El antirretroviral reduce la frecuencia, la gravedad y las recaídas.',
      epidemiologia: 'Las infecciones entéricas por gramnegativos son al menos 10 veces más frecuentes que en la población general. La bacteriemia por <em>Salmonella</em>, de 20 a 100 veces.',
      factores_riesgo: ['CD4 menores de 200', 'Sin antirretroviral', 'Contacto oral-anal', 'Antiácidos'],
      clinica: 'Diarrea breve, diarrea grave y prolongada con pérdida de peso, o <strong>bacteriemia sin diarrea</strong>. Con dolor rectal y secreción, pensar en proctitis por gonorrea, clamidia, herpes, sífilis o mpox.',
      criterios_dx: '<strong>Diarrea clínicamente grave</strong>: 6 o más evacuaciones líquidas al día, o sangre, o fiebre o escalofríos. Con CD4 menores de 200 se ingresa y se trata por la vena.',
      laboratorio: 'Heces con antibiograma y <strong>hemocultivos en toda diarrea con fiebre</strong>. Si todo sale negativo, endoscopia con biopsia: citomegalovirus, micobacterias, criptosporidios.',
      dx_diferencial: 'Citomegalovirus, <em>Mycobacterium avium</em>, criptosporidiosis, <em>C. difficile</em> y diarrea por antirretrovirales.',
      tx_medico: 'Con más de 500 CD4 y 1 a 2 días de diarrea sin fiebre ni sangre: solo hidratación. Iniciar o mantener el antirretroviral.',
      tx_farmacologico: '<strong>CD4 200 a 500 con diarrea que limita</strong>: azitromicina 500 mg al día o ciprofloxacino 500 a 750 mg cada 12 horas, 5 días. <strong>CD4 menores de 200 con cuadro grave</strong>: ceftriaxona 1 a 2 g cada 24 horas. <strong><em>Salmonella</em></strong>: siempre se trata; 7 a 14 días con CD4 de 200 o más y de 2 a 6 semanas con menos.',
      criterios_uci: 'Si se sospecha bacteriemia por <em>Shigella</em> o <em>Campylobacter</em>, carbapenémico en lugar de ceftriaxona.',
      criterios_tips: 'La azitromicina no trata una bacteriemia, sea cual sea el germen entérico.',
      criterios_trasplante: 'Bacteriemia por <em>Salmonella</em> que recurre: define sida. Valorar profilaxis secundaria, que suele retirarse con carga viral suprimida y más de 200 CD4.',
      algoritmo: ['CD4 y antirretroviral', 'Heces y hemocultivos', 'CD4 menor de 200 y grave: ingreso', 'Ceftriaxona', 'Ajustar a germen y sensibilidad', 'Duración según CD4 y bacteriemia']
    },
    {
      nombre: 'Salmonella invasiva y focos a distancia', color: '#8c2e3a', figura: 'salmonella-mexico',
      definicion: '<em>Salmonella</em> en sangre o en otro sitio estéril. A menudo llega sin diarrea.',
      fisiopatologia: 'Se adhiere al endotelio dañado: placa de ateroma, aneurisma, prótesis o válvula. También siembra hueso, articulación y médula ósea.',
      epidemiologia: 'Hospital La Raza, Ciudad de México: 77 casos, 80,5 % con VIH, casi todos con menos de 200 CD4. Mortalidad de 13 % y recurrencia de 7,8 %. La serie no separó Typhi de no Typhi.',
      factores_riesgo: ['VIH avanzado', 'Más de 50 años con ateroesclerosis', 'Células falciformes', 'Prótesis vascular o valvular', 'Corticoide y otros inmunosupresores'],
      clinica: 'Fiebre en 85,7 % y <strong>diarrea solo en 41,6 %</strong> de la serie mexicana. Dolor de espalda, tórax o abdomen con fiebre en una persona mayor: aortitis hasta demostrar lo contrario.',
      criterios_dx: 'Cultivo de sangre, médula ósea u otro sitio estéril. En la serie mexicana, una cuarta parte de los aislamientos vino de <strong>médula ósea</strong>.',
      laboratorio: 'Antibiograma con ciprofloxacino medido. En la serie mexicana: <strong>64,8 % no sensible a ciprofloxacino</strong>, 52,3 % resistente a trimetoprima-sulfametoxazol, 6 % a ceftriaxona y ninguno a carbapenémicos.',
      dx_diferencial: 'Fiebre tifoidea, endocarditis, tuberculosis diseminada, histoplasmosis.',
      tx_medico: 'Tomografía si hay fiebre o bacteriemia persistente, o dolor con ateroesclerosis. El aneurisma infectado se valora con cirugía vascular. Repetir hemocultivos hasta que sean negativos.',
      tx_farmacologico: '<strong>Ceftriaxona</strong> 1 a 2 g cada 24 horas hasta tener sensibilidades. Después, el fármaco más estrecho que sirva. En el VIH, 14 días con CD4 de 200 o más y de 2 a 6 semanas con menos. Un foco a distancia alarga el tratamiento.',
      criterios_uci: 'Choque, rotura de aneurisma o meningitis.',
      criterios_tips: 'En México una fluoroquinolona empírica falla en más de la mitad. Los aminoglucósidos no sirven, aunque el informe diga «sensible».',
      criterios_trasplante: 'Vigilar recurrencia en los meses siguientes, sobre todo sin antirretroviral.',
      algoritmo: ['Salmonella en sangre', 'Ceftriaxona', '¿VIH conocido? Si no, prueba', '¿Dolor, prótesis o ateroesclerosis? Tomografía', 'Repetir hemocultivos', 'Duración según foco e inmunidad']
    },
    {
      nombre: 'Si no mejora: qué más puede ser', color: '#8a6a2e',
      definicion: 'Diarrea que sigue pese al tratamiento, o que pasa de 14 días.',
      fisiopatologia: 'Hay cuatro explicaciones: germen resistente, otro germen, una complicación del colon o una enfermedad que no es infección.',
      factores_riesgo: ['Antibióticos en las últimas 8 a 12 semanas', 'Hospitalización reciente', 'Inmunodepresión', 'Antecedente familiar de enfermedad inflamatoria intestinal'],
      clinica: 'Distensión, dolor que crece y menos evacuaciones: megacolon tóxico. Sangre de varias semanas, pérdida de peso y anemia: enfermedad inflamatoria intestinal o amebiasis.',
      criterios_dx: 'Volver a valorar sin respuesta a las <strong>48 a 72 horas</strong>. Con 14 días o más: parásitos, intolerancia a la lactosa, síndrome de intestino irritable y enfermedad inflamatoria intestinal.',
      laboratorio: '<em>C. difficile</em>: solo en heces con diarrea y con antecedente. Repetir heces con antibiograma. No hacen falta heces de control si ya mejoró.',
      imagen: 'Radiografía o tomografía si hay distensión o signos peritoneales. Colonoscopia si la causa no aparece.',
      dx_diferencial: '<em>C. difficile</em>, amebiasis, giardiasis, citomegalovirus, colitis isquémica, enfermedad inflamatoria intestinal y colitis por fármacos.',
      tx_medico: 'Suspender lo que no sea necesario: antibiótico, antiácido, laxante. Corregir electrolitos.',
      tx_farmacologico: '<strong><em>C. difficile</em></strong>: fidaxomicina 200 mg cada 12 horas o vancomicina oral 125 mg cada 6 horas, 10 días. Metronidazol solo si no hay otra opción y no es grave. En la diarrea acuosa de 14 días o más, <strong>no</strong> dar antibiótico empírico.',
      criterios_uci: 'Megacolon, perforación o choque: cirugía de inmediato.',
      criterios_tips: 'Antes de iniciar un corticoide por «colitis ulcerosa nueva», descartar infección, amebas incluidas.',
      criterios_trasplante: 'Colonoscopia con biopsia si los estudios de heces son negativos y la sangre sigue.',
      algoritmo: ['48 a 72 horas sin mejoría', '¿Distensión o rigidez? Imagen y cirugía', 'Antibiograma: ¿resistente?', '¿Antibiótico previo? C. difficile', '14 días o más: parásitos y no infecciosas', 'Colonoscopia']
    },
    {
      nombre: 'Después de la infección', color: '#3f6b52',
      definicion: 'Complicaciones que aparecen cuando la diarrea ya pasó. No son recaída: son respuesta inmunitaria o secuela del intestino.',
      fisiopatologia: 'Anticuerpos contra la bacteria que reconocen tejido propio, o inflamación de bajo grado que cambia el movimiento y la sensibilidad del intestino.',
      factores_riesgo: ['Infección grave o prolongada', 'Germen: cada uno tiene su complicación', 'Predisposición genética, en la artritis'],
      clinica: '<strong>Debilidad que asciende</strong>: Guillain-Barré, por <em>Campylobacter</em>. <strong>Artritis de rodilla o tobillo</strong>: reactiva, por <em>Salmonella</em>, <em>Shigella</em>, <em>Campylobacter</em> o <em>Yersinia</em>. <strong>Nódulos dolorosos en las piernas</strong>: eritema nudoso.',
      criterios_dx: 'Relación en el tiempo con una diarrea reciente. La artritis reactiva es de exclusión: con una sola articulación caliente, <strong>puncionar</strong> para descartar artritis séptica.',
      laboratorio: 'Según el cuadro: líquido articular; biometría, frotis y creatinina si hay palidez u oliguria. El coprocultivo puede ya ser negativo.',
      dx_diferencial: 'Artritis séptica por <em>Salmonella</em>, gota, enfermedad inflamatoria intestinal con artritis.',
      tx_medico: 'Reposo relativo, rehabilitación y explicar que suele ceder. Síndrome de intestino irritable posinfeccioso: se trata igual que el habitual.',
      tx_farmacologico: 'No aplica.',
      criterios_uci: 'Debilidad que avanza, dificultad para tragar o respirar: ingreso y medir la función respiratoria.',
      criterios_tips: 'El síndrome hemolítico urémico llega cuando la diarrea ya mejora: palidez, poca orina o moretones obligan a volver.',
      criterios_trasplante: 'Dar por escrito estas señales de alarma al alta.',
      algoritmo: ['Síntoma nuevo tras una diarrea', 'Debilidad: urgencias', 'Oliguria o palidez: laboratorio hoy', 'Una articulación caliente: puncionar', 'Diarrea que alterna: intestino irritable']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Cada día, tres preguntas: ¿está hidratado?, ¿el vientre está mejor o peor?, ¿qué dice el laboratorio de microbiología?',
    parametros: [
      'Presión, pulso, llenado capilar y estado mental',
      'Diuresis y balance de líquidos',
      'Número y aspecto de las evacuaciones',
      'Temperatura',
      'Exploración del abdomen: distensión, rigidez, peristalsis',
      'Sodio, potasio y creatinina',
      'Hemoglobina y plaquetas seriadas si hay toxina Shiga',
      'Resultado de heces, hemocultivos y antibiograma'
    ],
    criterios_uci_general: 'Choque que no cede con líquidos, megacolon tóxico, perforación, síndrome hemolítico urémico con confusión u oliguria, o sepsis en inmunodepresión.',
    criterios_tips_general: 'Al alta: tolera la vía oral, no tiene fiebre y orina bien. Llevar por escrito el fármaco, los días que faltan y las señales de alarma: poca orina, palidez, moretones, debilidad en las piernas o sangre que vuelve.',
    criterios_trasplante_general: 'Infectología: bacteriemia, <em>Shigella</em> extensamente resistente, recaída o inmunodepresión. Nefrología: creatinina que sube con toxina Shiga. Cirugía: distensión, peritonitis o aneurisma.',
    prevencion: '<strong>Manos</strong>: lavarlas con agua y jabón después de ir al baño, de cambiar pañales y de tocar animales, y antes de cocinar. El alcohol en gel no elimina las esporas de <em>C. difficile</em>. <strong>Cocina</strong>: cocer bien pollo, carne molida, huevo y cerdo; separar lo crudo; evitar leche sin pasteurizar. <strong>Mientras haya diarrea</strong>: no preparar comida para otros, no nadar y no tener relaciones sexuales. Quien trabaja con alimentos, niños o pacientes sigue la norma sanitaria local para volver. <strong>Viaje</strong>: vacuna contra la tifoidea si el destino lo pide; el antibiótico preventivo no es rutina.'
  }
};

export const compCites = {
  '¿Es una diarrea invasiva?': { definicion: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1], criterios_trasplante: [1] },
  'Líquidos, dieta y síntomas': { definicion: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1, 3], criterios_tips: [1] },
  '¿Antibiótico empírico?': { definicion: [1], fisiopatologia: [1, 11], epidemiologia: [1], criterios_dx: [1], laboratorio: [1, 2], tx_medico: [1], tx_farmacologico: [1, 2, 3], criterios_uci: [2], criterios_tips: [3], criterios_trasplante: [1] },
  'Shigelosis': { definicion: [4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [1, 2, 5], clinica: [4], criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [1, 2], tx_farmacologico: [1, 2, 3, 4], criterios_tips: [1, 4], criterios_trasplante: [4], pronostico: [4] },
  'Shigella extensamente resistente': { definicion: [5], epidemiologia: [5], factores_riesgo: [2, 5], clinica: [5], criterios_dx: [4, 5], laboratorio: [2, 6], tx_medico: [5], tx_farmacologico: [2, 5], criterios_tips: [6] },
  'Campylobacter': { definicion: [8], epidemiologia: [2], factores_riesgo: [1, 8], clinica: [8], criterios_dx: [1, 8], laboratorio: [2, 9], tx_medico: [2, 8], tx_farmacologico: [1, 2, 3, 8], criterios_uci: [2], criterios_tips: [9], criterios_trasplante: [1] },
  'Salmonella no tifoidea': { factores_riesgo: [1, 2], criterios_dx: [1], laboratorio: [1, 2], tx_medico: [1], tx_farmacologico: [1, 2], criterios_uci: [1], criterios_trasplante: [1] },
  'E. coli productora de toxina Shiga': { definicion: [11], fisiopatologia: [11], factores_riesgo: [1, 11], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [11], tx_farmacologico: [1, 11] },
  'Yersinia enterocolitica': { factores_riesgo: [1, 10], clinica: [1, 10], criterios_dx: [1], laboratorio: [10], tx_medico: [10], tx_farmacologico: [1, 10], criterios_tips: [1], criterios_trasplante: [1] },
  'Vibrio: marisco, agua de mar y cólera': { factores_riesgo: [1], criterios_dx: [1], laboratorio: [1], tx_medico: [1], tx_farmacologico: [1] },
  'Diarrea del viajero': { definicion: [3], fisiopatologia: [1], clinica: [3], criterios_dx: [1, 3], laboratorio: [1, 3], tx_medico: [3], tx_farmacologico: [3], criterios_tips: [3], criterios_trasplante: [3] },
  'Diarrea invasiva en la persona con VIH': { definicion: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], dx_diferencial: [2], tx_medico: [2], tx_farmacologico: [2], criterios_uci: [2], criterios_tips: [2], criterios_trasplante: [2] },
  'Salmonella invasiva y focos a distancia': { epidemiologia: [7], factores_riesgo: [1, 2, 7], clinica: [1, 7], criterios_dx: [7], laboratorio: [7], tx_medico: [1, 2], tx_farmacologico: [2, 7], criterios_tips: [7], criterios_trasplante: [2] },
  'Si no mejora: qué más puede ser': { factores_riesgo: [1], criterios_dx: [1], laboratorio: [1, 2], imagen: [1, 2], tx_farmacologico: [1, 2] },
  'Después de la infección': { clinica: [1], criterios_dx: [1], laboratorio: [1] }
};

export const estigmasTitulo = 'Pistas en la historia';
export const estigmas = [
  { s: 'Evacuaciones escasas, con sangre, moco y pujo', p: 'Disentería', desc: 'Shigella es la causa clásica.' },
  { s: 'Mucha sangre y casi sin fiebre', p: 'Toxina Shiga', desc: 'Pedir la toxina y no dar antibiótico.' },
  { s: 'Fiebre y dolor en fosa iliaca derecha tras comer cerdo', p: 'Yersinia', desc: 'Imita una apendicitis.' },
  { s: 'Pollo mal cocido y debilidad dos semanas después', p: 'Campylobacter y Guillain-Barré', desc: 'Urgencias.' },
  { s: 'Cirrosis, ostiones crudos y sepsis', p: 'Vibrio vulnificus', desc: 'Ceftriaxona más doxiciclina, ya.' },
  { s: 'Fiebre y dolor de espalda en una persona mayor con Salmonella', p: 'Aortitis', desc: 'Tomografía.' },
  { s: 'Fiebre prolongada sin diarrea y menos de 200 CD4', p: 'Salmonella en sangre', desc: 'Hemocultivos y ceftriaxona.' },
  { s: 'La diarrea cede, pero orina poco y está pálido', p: 'Síndrome hemolítico urémico', desc: 'Plaquetas, frotis y creatinina hoy.' }
];

export const escalaRefs = {
  '¿Antibiótico empírico? (calculadora disponible)': [1, 2, 3],
  'Tratamiento por germen (calculadora disponible)': [1, 2, 3],
  'Plan de líquidos (calculadora disponible)': [1],
  'Vigilancia con toxina Shiga (calculadora disponible)': [1]
};
export const escalaCalc = {
  '¿Antibiótico empírico? (calculadora disponible)': 'diarreaAntibiotico',
  'Tratamiento por germen (calculadora disponible)': 'diarreaGermen',
  'Plan de líquidos (calculadora disponible)': 'diarreaLiquidos',
  'Vigilancia con toxina Shiga (calculadora disponible)': 'toxinaShigaVigilancia'
};

export const compGroups = [
  { title: 'Las primeras decisiones', items: ['¿Es una diarrea invasiva?', 'Líquidos, dieta y síntomas', '¿Antibiótico empírico?'] },
  { title: 'Germen por germen', items: ['Shigelosis', 'Shigella extensamente resistente', 'Campylobacter', 'Salmonella no tifoidea', 'E. coli productora de toxina Shiga', 'Yersinia enterocolitica', 'Vibrio: marisco, agua de mar y cólera'] },
  { title: 'Situaciones especiales', items: ['Diarrea del viajero', 'Diarrea invasiva en la persona con VIH', 'Salmonella invasiva y focos a distancia'] },
  { title: 'Después', items: ['Si no mejora: qué más puede ser', 'Después de la infección'] }
];

export const complicacionesIntro = 'Quince fichas: las tres decisiones del primer día, siete gérmenes o grupos, tres situaciones que cambian la conducta y lo que puede venir después.';

export const modalLabels = {
  itemName: 'Ficha',
  fisiopatologia: 'Cómo ocurre',
  epidemiologia: 'Los números',
  factores_riesgo: 'Qué lo favorece',
  clinica: 'En la cabecera',
  criterios_dx: 'Cómo se decide',
  laboratorio: 'Laboratorio',
  dx_diferencial: 'Qué más puede ser',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  criterios_uci: 'Alarma',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  algoritmo: 'Paso a paso',
  monitorizacionTitulo: 'La visita diaria',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Antes que el germen, la hidratación. Después, una pregunta: ¿hay fiebre, sangre, moco o dolor intenso? Si la respuesta es sí, las heces se toman antes del antibiótico y siempre incluyen la toxina Shiga.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'A quién estudiar' },
  { id: 'clasificacion', label: 'Decidir y tratar' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Visita diaria' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Diarrea con fiebre o sangre', color: '#8a5a2e', target: 'definicion' },
  branches: [
    { title: 'Hidratar', sub: 'Siempre lo primero', color: '#2e5c7a', target: 'clasificacion', leaves: [
      { title: 'Suero oral', sub: '2 a 4 L en el adulto', color: '#2e5c7a', target: 'complicaciones' },
      { title: 'Intravenoso', sub: 'Choque, confusión o íleo', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Estudiar', sub: 'Heces y toxina Shiga', color: '#8a5a2e', target: 'diagnostico', leaves: [
      { title: 'Toxina Shiga', sub: 'Sin antibiótico; plaquetas', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Antibiograma', sub: 'Aunque el panel ya sea positivo', color: '#8a6a2e', target: 'diagnostico' }
    ] },
    { title: 'Decidir', sub: '¿Antibiótico?', color: '#a8562a', target: 'clasificacion', leaves: [
      { title: 'Disentería con fiebre', sub: 'Azitromicina', color: '#a8562a', target: 'complicaciones' },
      { title: 'Sepsis o VIH avanzado', sub: 'Ceftriaxona y hemocultivos', color: '#8c2e3a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1], laboratorio: [1, 2], no_invasivos: [1], imagen: [1] };
export const clasificacionCite = [1];
export const seguimientoCite = [1, 2];
export const figurasDefinicion = ['patrones-diarrea'];
export const figurasClasificacion = ['antibiotico-germen'];

// Figuras propias en 480 de ancho: a 390 px el texto sigue siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#2e5c7a', NARANJA = '#a8562a', MORADO = '#5a4a7a';
const fila = (y, t, s, a, b, color) => `
  <rect x="6" y="${y}" width="468" height="54" rx="7" fill="var(--panel)" stroke="${color}" stroke-width="1.6"/>
  <rect x="6" y="${y}" width="8" height="54" rx="4" fill="${color}"/>
  <text x="24" y="${y + 23}" font-size="14.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="24" y="${y + 42}" font-size="13" fill="var(--ink-dim)">${s}</text>
  <text x="206" y="${y + 23}" font-size="13.5" font-weight="700" fill="var(--ink)">${a}</text>
  <text x="206" y="${y + 42}" font-size="13" fill="var(--ink-dim)">${b}</text>`;
const barra = (y, t, pct, color) => `
  <text x="214" y="${y + 17}" text-anchor="end" font-size="13.5" fill="var(--ink)">${t}</text>
  <rect x="224" y="${y + 2}" width="${Math.max(pct * 2.9, 2)}" height="20" rx="3" fill="${color}"/>
  <text x="${224 + Math.max(pct * 2.9, 2) + 8}" y="${y + 18}" font-size="13.5" font-weight="700" fill="var(--ink)">${String(pct).replace('.', ',')} %</text>`;

export const figuras = {
  'patrones-diarrea': {
    titulo: 'Cuatro patrones que orientan antes del resultado',
    fuente: 'IDSA 2017 (dibujo propio). Orientan, pero no confirman el germen.',
    html: `<svg viewBox="0 0 480 272" role="img" aria-labelledby="pd-title pd-desc">
      <title id="pd-title">Cuatro patrones que orientan antes del resultado</title>
      <desc id="pd-desc">Fiebre con sangre y moco: Shigella, Campylobacter o Salmonella. Sangre con poca fiebre: toxina Shiga, sin antibiótico. Fiebre y dolor en fosa iliaca derecha: Yersinia, imita apendicitis. Acuosa y sin fiebre: solo líquidos.</desc>
      <text x="24" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Lo que se ve</text>
      <text x="206" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">En qué pensar</text>
      ${fila(26, 'Fiebre y sangre', 'Moco, pujo y cólico', 'Shigella, Campylobacter', 'o Salmonella: pedir heces', NARANJA)}
      ${fila(88, 'Sangre, poca fiebre', 'Cólico muy intenso', 'Toxina Shiga', 'Sin antibiótico; vigilar plaquetas', ROJO)}
      ${fila(150, 'Fiebre y dolor', 'Fosa iliaca derecha', 'Yersinia', 'Imita una apendicitis', MORADO)}
      ${fila(212, 'Acuosa, sin fiebre', 'Menos de 7 días', 'Virus o toxinas', 'Líquidos, sin estudiar', AZUL)}
    </svg>`
  },
  'antibiotico-germen': {
    titulo: 'Del germen al tratamiento',
    fuente: 'IDSA 2017 y guía de infecciones oportunistas 2024 (dibujo propio). Ajustar siempre al antibiograma.',
    html: `<svg viewBox="0 0 480 334" role="img" aria-labelledby="ag-title ag-desc">
      <title id="ag-title">Del germen al tratamiento</title>
      <desc id="ag-desc">Toxina Shiga: evitar antibiótico y vigilar plaquetas. Salmonella en persona sana: líquidos; tratar si hay riesgo o VIH. Campylobacter: azitromicina si hay disentería o fiebre alta. Shigella: azitromicina, ciprofloxacino o ceftriaxona según antibiograma. Yersinia: trimetoprima-sulfametoxazol si es grave.</desc>
      <text x="24" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Germen</text>
      <text x="206" y="16" font-size="13.5" font-weight="700" fill="var(--ink-dim)">Conducta</text>
      ${fila(26, 'Toxina Shiga', 'E. coli O157 y otras', 'Evitar el antibiótico', 'Hidratar y vigilar plaquetas', ROJO)}
      ${fila(88, 'Salmonella', 'No tifoidea', 'Persona sana: líquidos', 'Con riesgo o VIH: ceftriaxona', AMBAR)}
      ${fila(150, 'Campylobacter', 'Pollo y viaje', 'Leve: líquidos', 'Disentería: azitromicina', AMBAR)}
      ${fila(212, 'Shigella', 'De persona a persona', 'Azitromicina, cipro o ceftriaxona', 'Según el antibiograma', NARANJA)}
      ${fila(274, 'Yersinia', 'Cerdo mal cocido', 'Leve: líquidos', 'Grave: TMP-SMX', MORADO)}
    </svg>`
  },
  'salmonella-mexico': {
    titulo: 'Salmonella invasiva en un hospital de México: resistencia',
    fuente: 'Palma-Díaz 2025, Hospital La Raza, 77 pacientes (dibujo propio). Incluye Typhi y no Typhi.',
    html: `<svg viewBox="0 0 480 152" role="img" aria-labelledby="sm-title sm-desc">
      <title id="sm-title">Salmonella invasiva en un hospital de México: resistencia</title>
      <desc id="sm-desc">Ciprofloxacino, no sensible, 64,8 por ciento. Trimetoprima-sulfametoxazol, 52,3. Ceftriaxona, 6. Carbapenémicos, 0.</desc>
      ${barra(6, 'Ciprofloxacino (no sensible)', 64.8, ROJO)}
      ${barra(38, 'TMP-SMX', 52.3, NARANJA)}
      ${barra(70, 'Ceftriaxona', 6, VERDE)}
      ${barra(102, 'Carbapenémicos', 0, VERDE)}
      <text x="6" y="146" font-size="13" fill="var(--ink-dim)">TMP-SMX: trimetoprima-sulfametoxazol.</text>
    </svg>`
  }
};
