// topics/infecciones-herpesvirus/content.js - Infecciones por herpesvirus: herpes simple, herpes zóster y mononucleosis (Infectología, módulo 127).
// Fuentes, leídas en los pasajes que se citan (los números son los de bibliografia[]):
//   [1] Cohen, NEJM 2013: zóster completo, con las tablas 2 a 4 (a quién tratar, antivirales y analgésicos).
//   [2] Guía alemana S2k de zóster, 2020: texto completo y tablas 7, 8, 9, 11, 12, 14 a 16, 19, 21, 22 y 29 vistas en la página.
//   [3] Guía NIH/HIVMA/IDSA de oportunistas: capítulos de herpes simple y varicela zóster, y la tabla 6 (dosis según la función renal).
//   [4] Guía de ITS de los CDC, 2021: capítulo de herpes genital, con hepatitis, meningitis y embarazo.
//   [5] Cunningham 2012 y [6] Modi 2008: herpes labial, esquemas de un día. [7] Gopinath 2023: panorama del herpes labial. [14] Cochrane 2015, solo el resumen.
//   [8] Sibley 2020: queratitis herpética. [11] IDSA 2008: encefalitis. [12] Cockcroft-Gault.
//   [9] Luzuriaga, NEJM 2010 y [10] Dunmire 2015: mononucleosis. [13] Cochrane 2016, antivirales en la mononucleosis, solo el resumen.
// Lo que el tema resuelve así:
//   - Famciclovir en el zóster: 500 mg cada 8 horas en [1] y [3]; 250 mg cada 8 horas en [2]. Se usa la primera y se dice la segunda.
//   - Zóster oftálmico: [2] pide aciclovir intravenoso en todos; [1] y [3] no lo exigen si no hay complicación. Se dicen las dos posturas.
//   - Inmunodeprimido con zóster localizado: [3] admite la vía oral en el VIH; [2] prefiere la intravenosa. Decide la extensión.
//   - [1] es de 2013 y habla de la vacuna viva. La vacuna vigente es la recombinante: las cifras son las de `vacunacion-adulto`.
//   - Herpes genital completo en `infecciones-transmision-sexual`; encefalitis en `meningoencefalitis-infecciosa`; profilaxis en `infecciones-neutropenico-trasplantado`.

export const meta = {
  id: 'infecciones-herpesvirus',
  titulo: 'Infecciones por herpesvirus',
  accent: '#7a3f63'
};

export const definicionText = `<p style="margin:0 0 14px;">Los herpesvirus comparten una regla: <strong>infectan una vez y se quedan para siempre</strong>. Después de la primera infección permanecen latentes y pueden reactivarse, sobre todo cuando baja la inmunidad celular.</p>
<p style="margin:0 0 14px;">Este tema reúne tres: el <strong>herpes simple</strong> (VHS-1 y VHS-2), latente en los ganglios sensitivos, que recurre en boca, genitales u ojo; el <strong>virus varicela zóster</strong>, que causa varicela primero y <strong>herpes zóster</strong> al reactivarse; y el <strong>virus de Epstein-Barr</strong>, que se queda en los linfocitos B y causa la <strong>mononucleosis infecciosa</strong>.</p>
<p style="margin:0;">Tres ideas guían la conducta. En el herpes simple y el zóster el antiviral sirve <strong>si se da pronto</strong>. El <strong>ojo, el oído y el sistema nervioso</strong> cambian la urgencia. Y en la mononucleosis <strong>no hay antiviral que ayude</strong>: se cuida el bazo y la vía aérea.</p>`;
export const definicionCite = [1, 4, 9];

export const bibliografia = [
  'Cohen JI. Herpes zoster. N Engl J Med. 2013;369(3):255-263. doi:10.1056/NEJMcp1302674',
  'Gross GE, Eisert L, Doerr HW, Fickenscher H, Knuf M, Maier P, et al. S2k-Leitlinie zur Diagnostik und Therapie des Zoster und der Postzosterneuralgie. GMS Infect Dis. 2020;8:Doc01. doi:10.3205/id000045',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents with HIV. Guidelines for the prevention and treatment of opportunistic infections in adults and adolescents with HIV: herpes simplex virus; varicella-zoster virus; table 6. National Institutes of Health, HIV Medicine Association, and Infectious Diseases Society of America. 2024',
  'Workowski KA, Bachmann LH, Chan PA, Johnston CM, Muzny CA, Park I, et al. Sexually transmitted infections treatment guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. doi:10.15585/mmwr.rr7004a1',
  'Cunningham A, Griffiths P, Leone P, Mindel A, Patel R, Stanberry L, et al. Current management and recommendations for access to antiviral therapy of herpes labialis. J Clin Virol. 2012;53(1):6-11. doi:10.1016/j.jcv.2011.08.003',
  'Modi S, Van L, Gewirtzman A, Mendoza N, Bartlett B, Tremaine AM, et al. Single-day treatment for orolabial and genital herpes: a brief review of pathogenesis and pharmacology. Ther Clin Risk Manag. 2008;4(2):409-417. doi:10.2147/tcrm.s1664',
  'Gopinath D, Koe KH, Maharajan MK, Panda S. A comprehensive overview of epidemiology, pathogenesis and the management of herpes labialis. Viruses. 2023;15(1):225. doi:10.3390/v15010225',
  'Sibley D, Larkin DFP. Update on Herpes simplex keratitis management. Eye (Lond). 2020;34(12):2219-2226. doi:10.1038/s41433-020-01153-x',
  'Luzuriaga K, Sullivan JL. Infectious mononucleosis. N Engl J Med. 2010;362(21):1993-2000. doi:10.1056/NEJMcp1001116',
  'Dunmire SK, Hogquist KA, Balfour HH Jr. Infectious mononucleosis. Curr Top Microbiol Immunol. 2015;390(Pt 1):211-240. doi:10.1007/978-3-319-22822-8_9',
  'Tunkel AR, Glaser CA, Bloch KC, Sejvar JJ, Marra CM, Roos KL, et al. The management of encephalitis: clinical practice guidelines by the Infectious Diseases Society of America. Clin Infect Dis. 2008;47(3):303-327. doi:10.1086/589747',
  'Cockcroft DW, Gault MH. Prediction of creatinine clearance from serum creatinine. Nephron. 1976;16(1):31-41. doi:10.1159/000180580',
  'De Paor M, O\'Brien K, Fahey T, Smith SM. Antiviral agents for infectious mononucleosis (glandular fever). Cochrane Database Syst Rev. 2016;12(12):CD011487. doi:10.1002/14651858.CD011487.pub2',
  'Chi CC, Wang SH, Delamere FM, Wojnarowska F, Peters MC, Kanjirath PP. Interventions for prevention of herpes simplex labialis (cold sores on the lips). Cochrane Database Syst Rev. 2015;2015(8):CD010095. doi:10.1002/14651858.CD010095.pub2'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Cómo se reconoce cada uno',
      tituloB: 'Signos de alarma',
      compensada: '<strong>Herpes simple</strong>: ardor y luego vesículas agrupadas que regresan al mismo sitio. <strong>Zóster</strong>: dolor de 2 o 3 días y después vesículas de un solo lado, en un dermatoma, que no cruzan la línea media. <strong>Mononucleosis</strong>: joven con fiebre, faringitis y ganglios, muy cansado.',
      descompensada: 'Ojo rojo, dolor ocular o visión borrosa; vesículas en la punta de la nariz; vesículas en el oído con parálisis facial o vértigo; confusión, crisis o déficit focal; lesiones en varios dermatomas o en todo el cuerpo; fiebre con transaminasas muy altas; dificultad para respirar o dolor en el hipocondrio izquierdo con mononucleosis.'
    },
    laboratorio: [
      { prueba: 'PCR del líquido o la base de la vesícula', utilidad: 'La prueba de elección en herpes simple y zóster. En el zóster: sensibilidad de 95 % y especificidad de 100 %, frente a 82 y 76 % de la inmunofluorescencia. Se pide si el cuadro es atípico, grave o hay inmunodepresión.' },
      { prueba: 'Serología de herpes simple o de varicela zóster', utilidad: 'No diagnostica un episodio agudo. La IgM de herpes simple no distingue infección nueva de recurrencia y no se recomienda.' },
      { prueba: 'Biometría con frotis', utilidad: 'En la mononucleosis: 10 % o más de linfocitos atípicos, sensibilidad de 75 % y especificidad de 92 %.' },
      { prueba: 'Anticuerpos heterófilos', utilidad: 'Sensibilidad cercana a 85 % y especificidad de 94 %. Falsos negativos: 25 % en la primera semana, y más de la mitad de los menores de 12 años. Los CDC desaconsejan su uso general.' },
      { prueba: 'Serología de Epstein-Barr (calculadora disponible)', utilidad: 'IgM e IgG contra la cápside (VCA) e IgG contra EBNA-1. Si hay IgG contra EBNA-1 al inicio del cuadro, no es una primoinfección.' },
      { prueba: 'VIH', utilidad: 'En todo zóster antes de los 50 años y en todo herpes genital. En la mononucleosis con riesgo de VIH, una prueba que detecte el <strong>ARN</strong>: los anticuerpos pueden ser aún negativos.' },
      { prueba: 'Creatinina', utilidad: 'Antes de aciclovir, valaciclovir o famciclovir si hay o se sospecha insuficiencia renal: la dosis cambia.' }
    ],
    no_invasivos: [
      { metodo: 'Tinción con fluoresceína y lámpara de hendidura', interpretacion: 'Úlcera ramificada con bulbos en las puntas: queratitis dendrítica por herpes simple.', cutoff: 'Ojo rojo con herpes' },
      { metodo: 'Signo de Hutchinson', interpretacion: 'Vesículas en la punta o el lado de la nariz: rama nasociliar. El ojo se afecta hasta en 85 % de los que lo tienen, y sin él también puede afectarse.', cutoff: 'Oftalmología hoy' }
    ],
    imagen: [
      { modalidad: 'Resonancia de cráneo con angiorresonancia', hallazgos: 'En el zóster con confusión, déficit focal o crisis: busca encefalitis y vasculopatía.' },
      { modalidad: 'Ultrasonido de abdomen', hallazgos: 'Detecta el bazo grande en la mayoría de las mononucleosis. No se usa para decidir el regreso al deporte: no hay relación establecida entre el tamaño y el riesgo de rotura. Con dolor súbito o hipotensión, es urgente.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La pregunta útil no es solo qué virus es, sino <strong>dónde está</strong> y <strong>en quién</strong>. La misma vesícula es una molestia en el labio y una urgencia en el párpado. Y lo que en una persona sana cede en días, en un inmunodeprimido puede diseminarse.',
    escalas: [
      { nombre: '¿Antiviral en este zóster? (calculadora disponible)', componentes: 'Edad · sitio · dolor · lesiones · inmunidad · horas', formula: 'Tratar: 50 años o más; cabeza o cuello; dolor moderado o intenso; lesiones hemorrágicas, necróticas, en varios dermatomas o en mucosas; inmunodepresión; complicaciones.', interpretacion: 'Lo ideal es antes de 72 horas. Después también se trata si salen vesículas nuevas, si es oftálmico u ótico, si hay diseminación o si hay inmunodepresión.' },
      { nombre: 'Dosis del antiviral según el riñón (calculadora disponible)', componentes: 'Edad · peso · sexo · creatinina', formula: 'Depuración (mL/min) = (140 − edad) × peso ÷ (72 × creatinina), × 0,85 en la mujer.', interpretacion: 'Valaciclovir cambia por debajo de 50 en el zóster, famciclovir por debajo de 60 y aciclovir intravenoso desde 50 hacia abajo.' },
      { nombre: 'Etapas de la infección por Epstein-Barr (calculadora disponible)', componentes: 'VCA IgM · VCA IgG · EBNA-1 IgG', formula: 'Aguda: IgM positiva, EBNA-1 negativa. Pasada: IgM negativa, IgG positiva, EBNA-1 positiva.', interpretacion: 'De 5 a 10 % nunca forma EBNA-1: su ausencia sola no prueba una infección reciente.' },
      { nombre: 'Esquemas para herpes simple (calculadora disponible)', componentes: 'Sitio · episodio · inmunidad', formula: 'Labial: un día con dosis alta. Genital: primer episodio de 7 a 10 días; recurrencia de 1 a 5 días; o supresión diaria.', interpretacion: 'No todo herpes labial necesita tratamiento.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Herpes labial recurrente', color: '#7a3f63',
      definicion: 'Reactivación del herpes simple, casi siempre VHS-1, en el borde del labio.',
      fisiopatologia: 'El virus queda latente en el ganglio sensitivo y baja por el nervio. La mayor cantidad de virus está en las primeras 24 horas de la lesión: por eso el tratamiento tardío no ayuda.',
      epidemiologia: 'Cerca de un tercio de quienes portan el virus tiene recurrencias.',
      factores_riesgo: ['Sol intenso', 'Fiebre o infección respiratoria', 'Estrés', 'Menstruación', 'Inmunodepresión'],
      clinica: 'Ardor u hormigueo, luego vesículas agrupadas sobre piel roja, úlcera y costra. Cura solo, en general en 7 a 14 días.',
      criterios_dx: 'Clínico: vesículas agrupadas en el labio, con pródromo y episodios previos en el mismo sitio. Confirmar con PCR si es atípico o hay inmunodepresión.',
      laboratorio: 'No hace falta en el cuadro típico.',
      dx_diferencial: 'Impétigo, aftas (dentro de la boca, sobre mucosa móvil y sin vesículas), queilitis angular, eritema multiforme.',
      tx_medico: 'Muchos no necesitan tratamiento. Protector solar labial si el sol lo provoca. No compartir vasos ni besar mientras haya lesión; lavarse las manos y no tocarse los ojos.',
      tx_farmacologico: 'Desde el primer ardor: valaciclovir 2 g cada 12 horas por <strong>un solo día</strong>, o famciclovir 1500 mg en <strong>dosis única</strong>. Acortan el episodio de 1 a 2 días. Alternativa: aciclovir 400 mg cinco veces al día por 5 días. Las cremas ayudan poco. Con recurrencias frecuentes o graves, supresión con aciclovir 400 mg cada 12 horas o valaciclovir 500 mg al día; su beneficio es pequeño.',
      criterios_uci: 'Lesiones extensas, ojo rojo, o un eccema que de pronto se llena de vesículas y erosiones con fiebre (eccema herpético).',
      criterios_tips: 'Dar la receta por adelantado, para que la use con el primer síntoma. Dos días de valaciclovir no son mejores que uno.',
      criterios_trasplante: 'Si pasa de 2 semanas sin curar, tomar PCR, buscar inmunodepresión y pensar en otro diagnóstico.',
      pronostico: 'Bueno. La resistencia al aciclovir es menor de 0,5 % en personas con inmunidad normal.',
      algoritmo: ['Pródromo y vesículas en el labio', '¿Molesta, es frecuente o grave?', 'No: medidas generales', 'Sí: un día de tratamiento, desde el ardor', 'Muchos episodios: valorar supresión', '¿Más de 2 semanas? Estudiar']
    },
    {
      nombre: 'Primoinfección oral (gingivoestomatitis)', color: '#8a4a6b',
      definicion: 'Primer contacto con el herpes simple en la boca. Suele pasar sin síntomas; cuando los da, son mucho más intensos que los de una recurrencia.',
      fisiopatologia: 'No hay anticuerpos previos, así que el virus se replica más y por más tiempo antes de quedar latente en el ganglio.',
      epidemiologia: 'Se adquiere sobre todo en la infancia y la adolescencia, por contacto con saliva o lesiones.',
      factores_riesgo: ['Contacto cercano con una lesión activa', 'Niñez y adolescencia', 'Adulto que no tuvo contacto previo'],
      clinica: 'Fiebre, malestar, ganglios del cuello y muchas vesículas que se rompen y dejan úlceras dolorosas en encías, lengua, paladar y labios. Puede impedir comer y beber.',
      criterios_dx: 'Clínico: úlceras múltiples en encías y mucosa con fiebre, sin episodios previos. PCR de una lesión si hay duda.',
      laboratorio: 'PCR en casos dudosos o graves. Electrolitos y creatinina si no puede beber.',
      dx_diferencial: 'Herpangina y enfermedad de mano, pie y boca (no afectan las encías), eritema multiforme y síndrome de Stevens-Johnson, candidosis, primoinfección por VIH, aftas.',
      tx_medico: 'Líquidos fríos, dieta blanda y analgesia. Vigilar la hidratación.',
      tx_farmacologico: 'El aciclovir oral temprano acorta la curación. La FDA no ha aprobado un esquema para este cuadro. En personas con VIH, la guía da valaciclovir 1 g cada 12 horas, famciclovir 500 mg cada 12 horas o aciclovir 400 mg cada 8 horas, de 5 a 10 días.',
      criterios_uci: 'Deshidratación, incapacidad para tragar o inmunodepresión con lesiones extensas: hospital y aciclovir intravenoso.',
      criterios_tips: 'Antibiótico y corticoide no ayudan. No confundirla con una faringitis bacteriana.',
      criterios_trasplante: 'Avisar que puede volver como herpes labial, casi siempre más leve.',
      pronostico: 'Bueno: cura sin cicatriz.',
      algoritmo: ['Úlceras en encías con fiebre', '¿Puede beber?', 'No: hospital', 'Sí: analgesia y líquidos', 'Aciclovir oral si es temprano o intenso', 'Explicar las recurrencias']
    },
    {
      nombre: 'Herpes genital: lo esencial', color: '#6b3a5a',
      definicion: 'Infección crónica por VHS-2 o VHS-1 en genitales o ano. Aquí va el tratamiento; el estudio completo de la úlcera genital está en el tema de infecciones de transmisión sexual.',
      fisiopatologia: 'Latente en los ganglios sacros. Se elimina virus aun sin lesiones, y así ocurre la mayoría de los contagios.',
      epidemiologia: 'El VHS-1 causa cada vez más primeros episodios. El VHS-2 recurre y se elimina sin síntomas con más frecuencia.',
      factores_riesgo: ['Pareja con herpes, aunque no tenga lesiones', 'Varias parejas', 'VIH'],
      clinica: 'Primer episodio: vesículas y úlceras dolorosas en ambos lados, disuria, ganglios y fiebre. Las recurrencias son más leves, de un solo lado y con pródromo.',
      criterios_dx: 'Confirmar siempre con PCR de la lesión y saber si es VHS-1 o VHS-2, porque cambia el pronóstico. Una PCR negativa sin lesión activa no lo descarta.',
      laboratorio: 'PCR tipificada. VIH y sífilis en todos. No pedir IgM. No hacer serología de rutina a quien no tiene síntomas.',
      dx_diferencial: 'Sífilis, chancroide, mpox, linfogranuloma venéreo, enfermedad de Behçet, erupción fija por fármacos.',
      tx_medico: 'Explicar que es crónico y tratable. Evitar el sexo con lesiones o pródromo, usar condón y avisar a las parejas.',
      tx_farmacologico: '<strong>Primer episodio</strong>, siempre: aciclovir 400 mg cada 8 horas, valaciclovir 1 g cada 12 horas o famciclovir 250 mg cada 8 horas, de 7 a 10 días. <strong>Recurrencia</strong>: valaciclovir 500 mg cada 12 horas por 3 días, aciclovir 800 mg cada 8 horas por 2 días o famciclovir 1 g cada 12 horas por un día. <strong>Supresión</strong>: aciclovir 400 mg cada 12 horas o valaciclovir 500 mg o 1 g al día. No usar antivirales tópicos.',
      criterios_uci: 'Meningitis, hepatitis, neumonitis, diseminación o retención urinaria: hospital y aciclovir de 5 a 10 mg/kg intravenoso cada 8 horas.',
      criterios_tips: 'La supresión reduce las recurrencias de 70 a 80 %. Valaciclovir 500 mg al día reduce el contagio a la pareja heterosexual sin VHS-2.',
      criterios_trasplante: 'Embarazo con herpes genital recurrente: supresión desde la semana 36, y cesárea si hay lesiones o pródromo al iniciar el parto.',
      pronostico: 'No se cura, pero las recurrencias bajan con los años.',
      algoritmo: ['Úlcera o vesícula genital', 'PCR tipificada, VIH y sífilis', 'Primer episodio: 7 a 10 días', '¿Muchas recurrencias o pareja sin el virus? Supresión', '¿Pocas? Tratar cada una, desde el pródromo', 'Embarazo: plan desde la semana 36']
    },
    {
      nombre: 'Queratitis por herpes simple', color: '#2e5c7a',
      figura: 'queratitis',
      definicion: 'Infección recurrente de la córnea por VHS-1. Es una causa de ceguera que se puede prevenir.',
      fisiopatologia: 'El virus latente en el ganglio del trigémino baja a la córnea. En el epitelio daña el virus; en el estroma daña sobre todo la inflamación, que deja cicatriz.',
      epidemiologia: 'De 10 a 30 casos por 100 000 al año en países desarrollados. Cerca de 40 % recae de 2 a 5 veces en la vida.',
      factores_riesgo: ['Queratitis previa', 'Atopia', 'Inmunodepresión', 'Corticoide en gotas sin antiviral'],
      clinica: 'Un solo ojo rojo, con dolor, lagrimeo, molestia con la luz y visión borrosa.',
      criterios_dx: 'Úlcera <strong>dendrítica</strong>: ramificada, con bulbos en las puntas, que tiñe con fluoresceína. Si crece, sobre todo con corticoide, se vuelve <strong>geográfica</strong>. La forma del estroma opaca la córnea y puede no tener úlcera.',
      laboratorio: 'PCR del raspado si no es típica, si es el primer episodio o si no responde. La serología casi no ayuda.',
      dx_diferencial: 'Conjuntivitis, abrasión, queratitis bacteriana, zóster oftálmico. En quien usa lentes de contacto, descartar siempre Acanthamoeba.',
      tx_medico: 'Oftalmología el mismo día. Suspender los lentes de contacto. No tapar el ojo ni recetar gotas con corticoide.',
      tx_farmacologico: 'Epitelial: aciclovir oftálmico cinco veces al día, o ganciclovir en gel. El aciclovir oral sirve si no puede aplicarse el tópico; sumarlos no mejora. Estromal: <strong>corticoide tópico con antiviral</strong>, solo por oftalmología. Prevención: aciclovir 400 mg cada 12 horas por un año reduce las recurrencias 45 %.',
      criterios_uci: 'Pérdida de visión, úlcera que crece, pus en la cámara anterior o presión ocular alta: urgencia oftalmológica.',
      criterios_tips: 'Ojo rojo doloroso en un solo ojo: teñir con fluoresceína antes de pensar en un corticoide.',
      criterios_trasplante: 'La epitelial debe curar en 2 semanas, 3 como máximo. Si no: revisar si se aplica las gotas, repetir la PCR y pensar en resistencia.',
      pronostico: 'La epitelial cura. La estromal que se repite es la que quita la vista: 11 % termina con visión menor de 20/200.',
      algoritmo: ['Un ojo rojo, con dolor', 'Fluoresceína', 'Dendrita: antiviral tópico, sin corticoide', 'Oftalmología el mismo día', 'Opacidad del estroma: corticoide con antiviral, por oftalmología', 'Recurrencias: valorar profilaxis un año']
    },
    {
      nombre: 'Herpes simple en el inmunodeprimido y resistencia', color: '#8c2e3a',
      definicion: 'Lesiones más extensas, profundas y lentas, que pueden no parecer un herpes. Es también el terreno de la resistencia al aciclovir.',
      fisiopatologia: 'Sin linfocitos T eficaces, el virus se replica por semanas. La resistencia viene de mutaciones en la timidina cinasa viral, la enzima que activa al aciclovir.',
      epidemiologia: 'La resistencia ronda 7 % en inmunodeprimidos, frente a menos de 0,5 % en los demás.',
      factores_riesgo: ['VIH con CD4 menor de 100', 'Trasplante de células madre', 'Quimioterapia', 'Uso prolongado de aciclovir'],
      clinica: 'Úlceras grandes, crónicas o de aspecto verrugoso en boca, genitales o región perianal. Puede haber esofagitis, con dolor al tragar.',
      criterios_dx: 'PCR de toda úlcera crónica en un inmunodeprimido. Sospechar <strong>resistencia</strong> si no empieza a ceder en 7 a 10 días de un tratamiento bien tomado: pedir cultivo viral con prueba de sensibilidad. Una lesión hipertrófica parece un tumor: se confirma con biopsia.',
      laboratorio: 'PCR, cultivo con sensibilidad, creatinina y VIH con CD4.',
      dx_diferencial: 'Citomegalovirus, sífilis, úlcera por presión, carcinoma, zóster crónico, candidosis esofágica.',
      tx_medico: 'Corregir la causa si se puede: antirretroviral, o bajar la inmunosupresión.',
      tx_farmacologico: 'Oral en VIH: valaciclovir 1 g cada 12 horas, famciclovir 500 mg cada 12 horas o aciclovir 400 mg cada 8 horas; labial de 5 a 10 días. <strong>Grave</strong>: aciclovir 5 mg/kg intravenoso cada 8 horas, y pasar a oral cuando mejore, hasta que cure. <strong>Resistente</strong>: foscarnet intravenoso, de 80 a 120 mg/kg al día en 2 o 3 dosis; alternativa, cidofovir.',
      criterios_uci: 'Diseminación, neumonitis, hepatitis o afectación neurológica.',
      criterios_tips: 'Si es resistente al aciclovir, también lo es al valaciclovir y casi siempre al famciclovir: cambiar entre ellos no sirve.',
      criterios_trasplante: 'La profilaxis en neutropenia y trasplante está en su propio tema. En el VIH, supresión si las recurrencias son frecuentes o graves.',
      pronostico: 'Depende de recuperar la inmunidad. El foscarnet daña el riñón y baja calcio, magnesio y potasio: vigilar.',
      algoritmo: ['Úlcera crónica e inmunodepresión', 'PCR', 'Localizada: oral. Extensa: intravenoso', '¿Sin mejoría en 7 a 10 días?', 'Cultivo con sensibilidad', 'Foscarnet', 'Recuperar la inmunidad']
    },
    {
      nombre: 'Herpes simple grave: cerebro, meninges e hígado', color: '#5a3a6b',
      definicion: 'Tres cuadros en los que el aciclovir intravenoso se empieza por sospecha: encefalitis, meningitis por VHS-2 y hepatitis.',
      fisiopatologia: 'La encefalitis del adulto es casi siempre por VHS-1 y afecta los lóbulos temporales. La meningitis suele ser por VHS-2, con o sin lesiones genitales. La hepatitis es parte de una infección diseminada.',
      epidemiologia: 'La hepatitis es rara. Se describe sobre todo en embarazadas que adquieren el virus, y muere 25 %.',
      factores_riesgo: ['Embarazo', 'Inmunodepresión', 'Primoinfección', 'Herpes genital previo, para la meningitis'],
      clinica: 'Encefalitis: fiebre, conducta extraña, falla del lenguaje o crisis. Meningitis: dolor de cabeza, luz molesta y rigidez, con la mente clara. Hepatitis: fiebre y transaminasas muy altas, muchas veces <strong>sin vesículas</strong>.',
      criterios_dx: 'Encefalitis y meningitis: PCR de herpes en líquido cefalorraquídeo. Puede ser negativa al inicio: si la sospecha sigue, se repite y no se suspende el aciclovir. Hepatitis: PCR en sangre.',
      laboratorio: 'PCR en líquido o sangre, transaminasas, coagulación y creatinina.',
      dx_diferencial: 'Meningitis bacteriana, encefalitis autoinmune, hepatitis viral, daño por paracetamol; en el embarazo, síndrome HELLP e hígado graso agudo.',
      tx_medico: 'Hospital. Hidratar bien durante el aciclovir intravenoso y vigilar la creatinina.',
      tx_farmacologico: 'Encefalitis: aciclovir <strong>10 mg/kg intravenoso cada 8 horas, de 14 a 21 días</strong>. Meningitis por VHS-2: de 5 a 10 mg/kg cada 8 horas hasta mejorar y después valaciclovir 1 g cada 8 horas, hasta completar de 10 a 14 días. Hepatitis: aciclovir intravenoso sin esperar el resultado.',
      criterios_uci: 'Baja del estado de alerta, crisis, falla hepática o choque.',
      criterios_tips: 'Embarazada con fiebre y hepatitis grave sin explicación: aciclovir ya, aunque no haya una sola vesícula.',
      criterios_trasplante: 'Si empeora semanas después de una encefalitis tratada: puede ser una encefalitis autoinmune posterior al herpes, no solo una recaída.',
      pronostico: 'En la encefalitis, cada día de retraso empeora el resultado. La meningitis por VHS-2 suele ser benigna, aunque puede repetirse.',
      algoritmo: ['Fiebre con conducta extraña, o hepatitis sin causa', 'Aciclovir intravenoso ya', 'PCR en líquido o en sangre', '¿Negativa y sigue la sospecha? Repetir', 'Completar los días según el sitio', 'Vigilar la creatinina']
    },
    {
      nombre: 'Herpes zóster agudo', color: '#7a3f63',
      figura: 'tiempo-zoster',
      definicion: 'Reactivación del virus varicela zóster en un ganglio sensitivo, con dolor y vesículas en un dermatoma.',
      fisiopatologia: 'La inmunidad celular contra el virus baja con la edad o la inmunodepresión. El virus se replica en el ganglio, lo inflama y baja por el nervio a la piel. Por eso el dolor llega antes.',
      epidemiologia: 'De 3 a 4 casos por 1000 personas al año. A los 85 años, la mitad de los no vacunados lo ha tenido. Sitios: tórax, 55 %; trigémino, 20 %; lumbar, 13 %; cervical, 11 %.',
      factores_riesgo: ['50 años o más', 'Inmunodepresión', 'VIH', 'Trasplante o quimioterapia', 'Corticoide u otros inmunosupresores'],
      clinica: 'Dolor, ardor u hormigueo de 2 a 3 días. Después, vesículas agrupadas de un solo lado. Salen nuevas durante 3 a 5 días y hacen costra en 7 a 10. El dolor sin lesiones también existe (zóster sin herpes).',
      criterios_dx: 'Clínico: dolor y vesículas en un dermatoma, sin cruzar la línea media. Confirmar con PCR si es atípico, si se repite, si hay inmunodepresión o si se sospecha una complicación.',
      laboratorio: 'PCR de una vesícula si hay duda. VIH en menores de 50 años. No buscar un cáncer solo por tener un zóster típico.',
      dx_diferencial: 'Herpes simple (recurre en el mismo sitio), dermatitis de contacto, impétigo. Antes de las vesículas: infarto, cólico biliar o renal, hernia de disco.',
      tx_medico: 'Cubrir las lesiones y mantenerlas limpias. Evitar el contacto con embarazadas sin varicela previa, recién nacidos e inmunodeprimidos hasta que todo tenga costra.',
      tx_farmacologico: '<strong>Antiviral por 7 días</strong>, antes de 72 horas: valaciclovir 1 g cada 8 horas, famciclovir 500 mg cada 8 horas (250 mg en la guía alemana) o aciclovir 800 mg cinco veces al día. Dolor leve: paracetamol o un AINE. Dolor intenso: opioide por poco tiempo. Si arde o da descargas: gabapentina o pregabalina. El corticoide es discutible: no previene la neuralgia y nunca va sin antiviral.',
      criterios_uci: 'Ojo, oído, confusión, déficit focal, varios dermatomas, neumonía o hepatitis: hospital.',
      criterios_tips: 'Después de 72 horas aún se trata si siguen saliendo vesículas. El antiviral acorta el cuadro, pero <strong>no ha demostrado prevenir la neuralgia posherpética</strong>. Las cremas antivirales no sirven.',
      criterios_trasplante: 'Vacuna recombinante, 2 dosis, una vez que pase el episodio: ver el tema de vacunación del adulto.',
      pronostico: 'La piel cura en pocas semanas. Puede repetirse: 6 % en 8 años con inmunidad normal y cerca de 30 % en inmunodeprimidos.',
      algoritmo: ['Dolor y vesículas en un dermatoma', '¿Ojo, oído, cerebro o varios dermatomas? Hospital', '¿50 o más, dolor, cabeza o inmunodepresión? Antiviral', '¿Más de 72 horas? Tratar si salen nuevas', 'Tratar el dolor desde hoy', 'Menor de 50: prueba de VIH', 'Vacunar al terminar']
    },
    {
      nombre: 'Zóster oftálmico', color: '#2e5c7a',
      figura: 'zoster-cara',
      definicion: 'Zóster de la primera rama del trigémino: frente, párpado superior y nariz. Son de 10 a 20 % de los zósteres.',
      fisiopatologia: 'La rama nasociliar inerva la córnea y también la punta de la nariz. Por eso una vesícula en la nariz avisa del ojo.',
      epidemiologia: 'En cerca de la mitad el daño va más allá de la piel: queratitis, conjuntivitis o uveítis. Con signo de Hutchinson, hasta 85 %.',
      factores_riesgo: ['Edad avanzada', 'Inmunodepresión', 'Signo de Hutchinson', 'Retraso del antiviral'],
      clinica: 'Vesículas en la frente y el párpado, ojo rojo, dolor, molestia con la luz y baja de visión. La córnea puede perder sensibilidad.',
      criterios_dx: 'Vesículas en el territorio de la primera rama. <strong>Signo de Hutchinson</strong>: en la punta o el lado de la nariz. Que falte no descarta el daño ocular.',
      laboratorio: 'No retrasa el tratamiento. PCR de humor acuoso si se sospecha necrosis retiniana.',
      dx_diferencial: 'Queratitis por herpes simple (dendrita con bulbos y sin dermatoma), celulitis periorbitaria, conjuntivitis, arteritis de células gigantes si hay dolor de cabeza sin lesiones.',
      tx_medico: 'Oftalmología el mismo día, también si ve bien. Revisiones posteriores: hay lesiones de la córnea que aparecen meses después.',
      tx_farmacologico: 'Antiviral en todos, aunque pasen de 72 horas. La guía alemana indica aciclovir intravenoso, de 8 a 10 mg/kg cada 8 horas, de 7 a 10 días; las otras fuentes admiten el esquema oral habitual si no hay complicación. Queratitis del estroma o uveítis: corticoide tópico, por oftalmología. Necrosis retiniana: aciclovir 10 mg/kg intravenoso cada 8 horas y luego oral por 3 a 4 meses.',
      criterios_uci: 'Baja rápida de visión, dolor ocular intenso o inmunodepresión: urgencia oftalmológica e ingreso.',
      criterios_tips: 'Es también una alarma vascular: el riesgo de evento cerebrovascular en el año siguiente es unas 4,5 veces mayor.',
      criterios_trasplante: 'En la necrosis retiniana puede afectarse el otro ojo: por eso el antiviral se prolonga por meses.',
      pronostico: 'El antiviral temprano reduce la frecuencia y la gravedad del daño ocular.',
      algoritmo: ['Vesículas en la frente o el párpado', 'Mirar la nariz y la visión', 'Antiviral ya', 'Oftalmología hoy', 'Baja de visión: necrosis retiniana hasta demostrar lo contrario', 'Revisar en los meses siguientes']
    },
    {
      nombre: 'Zóster ótico (Ramsay Hunt)', color: '#6b5a2e',
      figura: 'zoster-cara',
      definicion: 'Zóster del nervio facial, a menudo con el vestibulococlear: vesículas en el oído, dolor y parálisis facial del mismo lado.',
      fisiopatologia: 'El nervio inflamado se comprime dentro de su canal en el hueso temporal.',
      epidemiologia: 'Es menos frecuente que la parálisis de Bell y se recupera peor.',
      factores_riesgo: ['Edad avanzada', 'Inmunodepresión'],
      clinica: 'Dolor de oído intenso, vesículas en el pabellón, el conducto o el paladar, y parálisis de toda la mitad de la cara. Puede haber vértigo, zumbido y pérdida de audición.',
      criterios_dx: 'Clínico: parálisis facial periférica con vesículas en el oído o la boca. Las vesículas pueden salir después de la parálisis, o faltar.',
      laboratorio: 'PCR de una vesícula o de un hisopo nasofaríngeo si hay duda. Audiometría.',
      dx_diferencial: 'Parálisis de Bell, otitis externa maligna, otitis media complicada, evento cerebrovascular (respeta la frente), tumor de parótida.',
      tx_medico: 'Proteger el ojo que no cierra: lágrimas de día, ungüento y oclusión de noche. Otorrinolaringología y neurología.',
      tx_farmacologico: '<strong>Antiviral más corticoide</strong>, cuanto antes. La guía alemana indica aciclovir intravenoso con corticoide si hay parálisis facial, dolor intenso o varios nervios afectados, y seguir con antiviral oral 1 a 2 semanas. Tratar el dolor y el vértigo.',
      criterios_uci: 'Varios nervios craneales afectados, confusión o rigidez de nuca: ingreso y punción lumbar.',
      criterios_tips: 'Ante toda parálisis facial, mirar dentro del oído y en el paladar.',
      criterios_trasplante: 'Revisar la cara y la audición en las semanas siguientes. Si la recuperación es incompleta, volver con neurología y otorrinolaringología.',
      pronostico: 'Peor que en la parálisis de Bell, y mejor con el tratamiento combinado que con uno solo.',
      algoritmo: ['Parálisis de media cara', 'Mirar oído y paladar', 'Vesículas: Ramsay Hunt', 'Antiviral y corticoide hoy', 'Proteger el ojo', 'Audiometría y seguimiento']
    },
    {
      nombre: 'Zóster y sistema nervioso', color: '#5a3a6b',
      definicion: 'Encefalitis, meningitis, mielitis, debilidad del segmento afectado y vasculopatía, que puede causar un evento cerebrovascular.',
      fisiopatologia: 'El virus puede ir hacia el sistema nervioso central o infectar la pared de las arterias cerebrales, que se inflaman y se cierran.',
      epidemiologia: 'Encefalitis en cerca de 0,25 %. El riesgo de evento cerebrovascular sube 30 % en el año siguiente, y unas 4,5 veces si fue en la primera rama del trigémino.',
      factores_riesgo: ['Zóster en cabeza o cuello', 'Más de 80 años', 'Inmunodepresión', 'Varios dermatomas'],
      clinica: 'Confusión, dolor de cabeza, fiebre, crisis o debilidad. En la mielitis, piernas débiles con retención urinaria. Puede empezar semanas después de la erupción, o sin ella.',
      criterios_dx: 'Zóster reciente con síntomas neurológicos: valoración por neurología, resonancia con angiorresonancia y punción lumbar con PCR de varicela zóster. Una PCR negativa no lo excluye: en la vasculopatía ayudan los anticuerpos en el líquido.',
      laboratorio: 'Líquido cefalorraquídeo con PCR. El líquido puede ser anormal aun sin síntomas en el zóster de cabeza y cuello, hasta en 60 %.',
      dx_diferencial: 'Encefalitis por herpes simple, evento cerebrovascular aterotrombótico o embólico, delirium por opioides o por infección, neurotoxicidad por aciclovir en insuficiencia renal.',
      tx_medico: 'Hospital con vigilancia estrecha. Rehabilitación temprana.',
      tx_farmacologico: 'Encefalitis o meningitis: aciclovir <strong>10 mg/kg intravenoso cada 8 horas, de 10 a 14 días</strong>, sin corticoide. <strong>Vasculopatía</strong>: aciclovir intravenoso más corticoide, al menos 1 mg/kg al día hasta mejorar.',
      criterios_uci: 'Encefalitis: vigilancia continua hasta que mejore. Vasculopatía: al menos las primeras 24 horas en una unidad con monitoreo.',
      criterios_tips: 'Ante un evento cerebrovascular, preguntar por zóster en los meses previos, sobre todo en la cara.',
      criterios_trasplante: 'Controlar los factores de riesgo vascular después de un zóster de la cara.',
      pronostico: 'La encefalitis suele ser más leve que la del herpes simple, aunque puede dejar fallas cognitivas.',
      algoritmo: ['Zóster y confusión o déficit', 'Aciclovir intravenoso', 'Resonancia con angiorresonancia', 'Punción lumbar con PCR', '¿Arterias afectadas? Añadir corticoide', 'Rehabilitación']
    },
    {
      nombre: 'Zóster en el inmunodeprimido y diseminado', color: '#8c2e3a',
      definicion: 'Zóster que sale de su dermatoma: afecta varios segmentos, la piel a distancia o los órganos.',
      fisiopatologia: 'Sin control de los linfocitos T, el virus pasa a la sangre y llega a pulmón, hígado o cerebro.',
      epidemiologia: 'Las recurrencias son mucho más frecuentes: cerca de 30 % en 8 años.',
      factores_riesgo: ['VIH con CD4 de 200 o menos', 'Neoplasia hematológica', 'Trasplante', 'Prednisona de 20 mg o más por 2 semanas o más', 'Anti-TNF'],
      clinica: 'Lesiones en varios dermatomas, a distancia, hemorrágicas o necróticas. También formas crónicas, de aspecto verrugoso. Fiebre, tos, ictericia o confusión indican afectación de órganos.',
      criterios_dx: 'Vesículas en más de un dermatoma o a distancia, confirmadas con PCR. Si empeora el estado general, buscar neumonitis, hepatitis, coagulación intravascular y daño neurológico.',
      laboratorio: 'PCR de lesión, transaminasas, coagulación, plaquetas, creatinina y radiografía de tórax. VIH si no se conoce.',
      dx_diferencial: 'Varicela, herpes simple diseminado, mpox, foliculitis, reacción a fármacos.',
      tx_medico: 'Aislamiento <strong>aéreo y de contacto</strong> hasta que todas las lesiones tengan costra. Valorar bajar la inmunosupresión.',
      tx_farmacologico: 'Extenso o visceral: aciclovir <strong>10 mg/kg intravenoso cada 8 horas</strong>. Cuando ya no salen lesiones y mejora, pasar a oral hasta completar de 10 a 14 días. Localizado y leve en el VIH: valaciclovir o famciclovir oral, de 7 a 10 días. Resistencia: foscarnet. No usar brivudina, ni corticoide como adyuvante.',
      criterios_uci: 'Neumonitis, hepatitis grave, encefalitis o coagulación intravascular.',
      criterios_tips: 'En el inmunodeprimido se trata aunque hayan pasado más de 72 horas. Si no mejora en 7 días, o las lesiones se vuelven verrugosas, pensar en resistencia.',
      criterios_trasplante: 'Vacuna recombinante, nunca durante el episodio. La profilaxis está en el tema del paciente neutropénico y trasplantado.',
      pronostico: 'La diseminación a órganos puede matar; el aciclovir temprano la previene.',
      algoritmo: ['Inmunodepresión y vesículas', '¿Un dermatoma y leve? Oral con revisión temprana', '¿Extenso o con órganos? Intravenoso', 'Aislamiento aéreo y de contacto', 'Buscar pulmón, hígado y cerebro', '¿Sin mejoría en 7 días? Resistencia']
    },
    {
      nombre: 'Neuralgia posherpética', color: '#8a6a2e',
      definicion: 'Dolor en el sitio del zóster que persiste 90 días o más después de la erupción.',
      fisiopatologia: 'La inflamación daña el nervio y el ganglio. El nervio queda sensible y el sistema nervioso central amplifica la señal.',
      epidemiologia: 'De 10 a 50 % de los casos de zóster, más cuanto mayor es la edad.',
      factores_riesgo: ['Más de 50 años', 'Dolor intenso antes o durante la erupción', 'Más de 50 lesiones', 'Zóster en la cabeza o el sacro', 'Lesiones hemorrágicas', 'Sexo femenino', 'Inmunodepresión'],
      clinica: 'Ardor constante, descargas y dolor con el roce de la ropa (alodinia). Quita el sueño y el ánimo.',
      criterios_dx: 'Clínico: dolor de 90 días o más en el dermatoma de un zóster previo. Medirlo en una escala de 0 a 10 y buscar alodinia.',
      laboratorio: 'Creatinina para ajustar los gabapentinoides. Electrocardiograma antes de un tricíclico.',
      dx_diferencial: 'Radiculopatía por hernia o tumor, neuropatía diabética, neuralgia del trigémino.',
      tx_medico: 'Ropa suave, sueño y actividad. Explicar que puede tardar meses y que la meta es un dolor tolerable. Si no cede, clínica del dolor.',
      tx_farmacologico: 'Tópico: lidocaína 5 % en parche sobre piel sana, 12 horas al día; o capsaicina 8 %, aplicada por personal entrenado. Oral: gabapentina, desde 300 mg por la noche; pregabalina, desde 75 mg por la noche; o nortriptilina, desde 25 mg por la noche. Subir poco a poco. Los opioides, al final.',
      criterios_uci: 'Ideas de suicidio por el dolor, o somnolencia intensa por los fármacos.',
      criterios_tips: 'En el adulto mayor, un tricíclico es un anticolinérgico fuerte, y un gabapentinoide con un opioide puede deprimir la respiración. Empezar con uno tópico es razonable.',
      criterios_trasplante: 'Revisar pronto tras cada cambio de dosis. Bajar los gabapentinoides poco a poco, no de golpe.',
      pronostico: 'Muchos mejoran en meses. Lo que mejor la evita es no tener zóster: vacunar.',
      algoritmo: ['Dolor de 90 días o más', 'Medir el dolor y buscar alodinia', 'Tópico primero si es una zona pequeña', 'Gabapentinoide o tricíclico, dosis bajas', 'Ajustar a la edad y el riñón', 'Sin respuesta: clínica del dolor']
    },
    {
      nombre: 'Mononucleosis infecciosa', color: '#3f6b52',
      figura: 'serologia-veb',
      definicion: 'Síndrome de fiebre, faringitis y ganglios por la primera infección con el virus de Epstein-Barr, típica del adolescente y el adulto joven.',
      fisiopatologia: 'El virus pasa por la saliva e infecta los linfocitos B. Los síntomas vienen de la respuesta intensa de los linfocitos T CD8, que son los «atípicos» del frotis.',
      epidemiologia: 'Más de 95 % de los adultos ha tenido la infección. Incuba de 30 a 50 días. De los adultos jóvenes que se infectan, 75 % tiene el cuadro típico.',
      factores_riesgo: ['15 a 24 años', 'Besos y contacto con saliva', 'No haberse infectado en la infancia'],
      clinica: 'Dolor de garganta intenso, fiebre, ganglios cervicales (también los posteriores) y cansancio. Puede haber petequias en el paladar, edema de párpados y bazo grande (de 15 a 65 % en la exploración).',
      criterios_dx: 'Cuadro típico más linfocitos atípicos de 10 % o más y anticuerpos heterófilos. Si estos son negativos o el caso es dudoso: <strong>VCA IgM positiva con EBNA-1 IgG negativa</strong>. En el embarazo, pruebas definitivas de Epstein-Barr, citomegalovirus y VIH.',
      laboratorio: 'Linfocitosis con atípicos. Transaminasas altas en cerca de 75 %. Plaquetas algo bajas. Prueba de estreptococo si la clínica lo sugiere.',
      dx_diferencial: 'Faringitis por estreptococo, <strong>infección aguda por VIH</strong>, citomegalovirus (poca faringitis), toxoplasmosis, VHH-6, linfoma o leucemia, hepatitis viral.',
      tx_medico: 'Líquidos y descanso según se sienta: el reposo en cama no es necesario. No hace falta aislar. Sin esfuerzo intenso ni deporte al menos 3 semanas.',
      tx_farmacologico: 'Paracetamol o un AINE. <strong>Sin aciclovir</strong>: no hay beneficio demostrado (7 ensayos, 333 pacientes, evidencia muy baja). Sin corticoide en el caso simple. Evitar amoxicilina y ampicilina: causan exantema con mucha frecuencia, hasta en 95 % en las series clásicas.',
      criterios_uci: 'Dificultad para respirar o tragar la saliva, dolor en el hipocondrio izquierdo, hipotensión, sangrado, anemia intensa o confusión.',
      criterios_tips: 'Un heterófilo negativo en la primera semana no la descarta: se equivoca en 1 de cada 4. El exantema con amoxicilina no prueba una alergia a la penicilina.',
      criterios_trasplante: 'Deporte de contacto: no antes de 3 semanas, sin fiebre, sin síntomas y con energía normal. Si el cansancio o los ganglios persisten por meses, reconsiderar el diagnóstico.',
      pronostico: 'La mayor parte cede en cerca de un mes; los ganglios y el cansancio tardan más, y casi todos retoman su vida normal en 2 o 3 meses. Se asocia con un riesgo mayor de linfoma de Hodgkin y de esclerosis múltiple, bajo en términos absolutos.',
      algoritmo: ['Joven con fiebre, garganta y ganglios', 'Prueba de estreptococo si lo sugiere', 'Frotis y heterófilos', 'Negativos: serología de Epstein-Barr', '¿Riesgo de VIH? ARN viral', 'Paracetamol, sin amoxicilina', 'Sin deporte 3 semanas o más']
    },
    {
      nombre: 'Complicaciones de la mononucleosis', color: '#a8562a',
      definicion: 'Poco frecuentes. Las que cambian la conducta son la rotura del bazo, la obstrucción de la vía aérea y las citopenias graves.',
      fisiopatologia: 'El bazo y las amígdalas se llenan de linfocitos. Las citopenias son por anticuerpos o, en la forma más grave, por una activación inmunitaria sin control (síndrome hemofagocítico).',
      epidemiologia: 'Rotura del bazo: 1 % o menos. Obstrucción de la vía aérea: cerca de 1 %. Neurológicas: de 1 a 5 %.',
      factores_riesgo: ['Primeras 3 semanas, para el bazo', 'Esfuerzo o golpe en el abdomen', 'Varón con familiares afectados: enfermedad linfoproliferativa ligada al X', 'Inmunodepresión'],
      clinica: '<strong>Bazo</strong>: dolor en el hipocondrio izquierdo o en el hombro, mareo e hipotensión. <strong>Vía aérea</strong>: estridor, voz apagada, babeo. <strong>Hemofagocítico</strong>: fiebre que no cede, bazo grande y citopenias.',
      criterios_dx: 'Dolor abdominal en las primeras semanas: rotura del bazo hasta descartarla, con ultrasonido o tomografía. Fiebre persistente con citopenias y ferritina muy alta: síndrome hemofagocítico. Síntomas por más de 3 a 6 meses con mucho ADN viral: infección crónica activa.',
      laboratorio: 'Biometría seriada, Coombs directo, reticulocitos y ferritina. Carga viral de Epstein-Barr en el inmunodeprimido o en la forma crónica.',
      dx_diferencial: 'Linfoma, leucemia aguda, absceso periamigdalino, apendicitis (por ganglios mesentéricos).',
      tx_medico: 'Bazo: reanimación y cirugía general; si está estable, puede manejarse sin operar en un hospital. Vía aérea: cabecera elevada, vigilancia y otorrinolaringología.',
      tx_farmacologico: 'Corticoide <strong>solo</strong> en obstrucción de la vía aérea, anemia hemolítica o trombocitopenia grave: se apoya en la experiencia, no en ensayos. Hemofagocítico: hematología de inmediato; el etopósido se asoció con menos muertes.',
      criterios_uci: 'Estridor, choque, citopenias profundas, encefalitis o falla hepática.',
      criterios_tips: 'La rotura puede ocurrir sin golpe y hasta 7 semanas después, aunque casi todas son en las primeras 3.',
      criterios_trasplante: 'En el trasplantado, Epstein-Barr puede causar un trastorno linfoproliferativo: ganglios o masa con carga viral en ascenso obligan a tomar biopsia.',
      pronostico: 'Bueno en la mayoría. El hemofagocítico y la infección crónica activa pueden matar.',
      algoritmo: ['Mononucleosis que empeora', '¿Dolor en el hipocondrio izquierdo? Ultrasonido urgente', '¿Estridor? Vía aérea y corticoide', '¿Citopenias? Coombs y ferritina', '¿Fiebre que no cede? Hematología']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'El paciente que ingresa con un herpesvirus necesita tres cosas desde el primer día: la dosis correcta para su riñón, el aislamiento adecuado y alguien que revise el ojo y el estado neurológico.',
    parametros: [
      'Creatinina antes de empezar y durante el aciclovir intravenoso, con buena hidratación',
      'Confusión nueva con aciclovir e insuficiencia renal: puede ser toxicidad del fármaco',
      'Zóster localizado con inmunidad normal: precauciones de contacto y lesiones cubiertas',
      'Zóster diseminado, o cualquier zóster en un inmunodeprimido: aislamiento aéreo y de contacto hasta la costra',
      'Lesiones nuevas, visión, audición, fuerza facial y estado de alerta, cada día',
      'Paso a vía oral cuando no salen lesiones nuevas y mejora',
      'Foscarnet: creatinina, calcio, magnesio y potasio'
    ],
    criterios_uci_general: 'Encefalitis, neumonitis, hepatitis grave, coagulación intravascular, obstrucción de la vía aérea o rotura del bazo.',
    criterios_tips_general: 'Al alta: fecha de fin del antiviral, plan para el dolor, a quién evitar mientras haya vesículas y qué signos obligan a volver.',
    criterios_trasplante_general: 'Oftalmología si fue en la frente o el párpado. Valorar el dolor en las semanas siguientes y a los 90 días. Vacuna recombinante al resolverse el episodio.',
    prevencion: '<strong>Zóster</strong>: vacuna recombinante, 2 dosis, a los 50 años o más y desde los 19 con inmunodepresión; el detalle está en el tema de vacunación del adulto. <strong>Exposición a varicela o zóster sin inmunidad</strong> en inmunodeprimidos: inmunoglobulina específica cuanto antes, de preferencia en 96 horas y hasta 10 días después. <strong>Herpes simple</strong>: condón, evitar el contacto con lesiones y supresión en casos elegidos. <strong>Epstein-Barr</strong>: no hay vacuna.'
  }
};

export const compCites = {
  'Herpes labial recurrente': { definicion: [5], fisiopatologia: [5], epidemiologia: [6], factores_riesgo: [5, 7], clinica: [5, 7], criterios_dx: [5], laboratorio: [5], tx_medico: [5], tx_farmacologico: [5, 6, 14], criterios_tips: [6], pronostico: [5] },
  'Primoinfección oral (gingivoestomatitis)': { definicion: [5, 6], epidemiologia: [5, 6], clinica: [6], criterios_dx: [6], laboratorio: [3], tx_farmacologico: [3, 5] },
  'Herpes genital: lo esencial': { definicion: [4], fisiopatologia: [4], epidemiologia: [4], clinica: [4, 6], criterios_dx: [4], laboratorio: [4], tx_medico: [4], tx_farmacologico: [4], criterios_uci: [4], criterios_tips: [4], criterios_trasplante: [3, 4] },
  'Queratitis por herpes simple': { definicion: [8], fisiopatologia: [8], epidemiologia: [8], factores_riesgo: [8], criterios_dx: [8], laboratorio: [8], dx_diferencial: [8], tx_farmacologico: [8], criterios_trasplante: [8], pronostico: [8] },
  'Herpes simple en el inmunodeprimido y resistencia': { fisiopatologia: [8], epidemiologia: [5], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3, 4], tx_farmacologico: [3], criterios_tips: [4], criterios_trasplante: [3] },
  'Herpes simple grave: cerebro, meninges e hígado': { epidemiologia: [4], clinica: [4], criterios_dx: [4, 11], laboratorio: [4, 11], tx_farmacologico: [4, 11], criterios_tips: [4], pronostico: [11] },
  'Herpes zóster agudo': { definicion: [1, 2], fisiopatologia: [2], epidemiologia: [1, 2], factores_riesgo: [1], clinica: [1], criterios_dx: [1, 2], laboratorio: [1, 2], tx_medico: [1], tx_farmacologico: [1, 2], criterios_tips: [1, 2], pronostico: [2], algoritmo: [1, 2] },
  'Zóster oftálmico': { definicion: [2], fisiopatologia: [3], epidemiologia: [2], clinica: [1, 2], criterios_dx: [2, 3], laboratorio: [2], tx_medico: [1, 2, 3], tx_farmacologico: [1, 2, 3], criterios_tips: [2], criterios_trasplante: [2], pronostico: [3] },
  'Zóster ótico (Ramsay Hunt)': { definicion: [2], fisiopatologia: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], criterios_trasplante: [2], pronostico: [2] },
  'Zóster y sistema nervioso': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2, 11], laboratorio: [2], tx_farmacologico: [2], criterios_uci: [2], pronostico: [2] },
  'Zóster en el inmunodeprimido y diseminado': { epidemiologia: [2], factores_riesgo: [1, 2], clinica: [1, 2], criterios_dx: [2, 3], laboratorio: [2], tx_medico: [1], tx_farmacologico: [2, 3], criterios_uci: [2], criterios_tips: [2, 3], criterios_trasplante: [3] },
  'Neuralgia posherpética': { definicion: [1], epidemiologia: [1], factores_riesgo: [2], criterios_dx: [1], laboratorio: [2], tx_farmacologico: [1, 2], criterios_trasplante: [2] },
  'Mononucleosis infecciosa': { definicion: [9], fisiopatologia: [9, 10], epidemiologia: [9, 10], clinica: [9], criterios_dx: [9, 10], laboratorio: [9], dx_diferencial: [9], tx_medico: [9], tx_farmacologico: [9, 13], criterios_tips: [9], criterios_trasplante: [9, 10], pronostico: [9, 10] },
  'Complicaciones de la mononucleosis': { epidemiologia: [9, 10], criterios_dx: [9, 10], laboratorio: [10], tx_farmacologico: [9], criterios_tips: [9] }
};

export const estigmasTitulo = 'Pistas a la cabecera';
export const estigmas = [
  { s: 'Vesícula en la punta de la nariz con lesiones en la frente', p: 'Zóster oftálmico', desc: 'Oftalmología hoy, aunque vea bien.' },
  { s: 'Parálisis facial con vesículas en el oído', p: 'Ramsay Hunt', desc: 'Antiviral y corticoide cuanto antes.' },
  { s: 'Ojo rojo doloroso con úlcera ramificada', p: 'Queratitis dendrítica', desc: 'Nada de corticoide en gotas.' },
  { s: 'Dolor en banda en el tórax, sin lesiones', p: 'Zóster antes de la erupción', desc: 'Descartar lo cardiaco y volver a mirar la piel en 2 o 3 días.' },
  { s: 'Exantema tras amoxicilina en un joven con faringitis', p: 'Mononucleosis', desc: 'No lo etiquetes como alergia sin más.' },
  { s: 'Embarazada con fiebre y transaminasas en miles', p: 'Hepatitis por herpes simple', desc: 'Aciclovir intravenoso sin esperar la PCR.' },
  { s: 'Zóster a los 32 años', p: 'Posible VIH', desc: 'Pedir la prueba.' },
  { s: 'Dolor en el hombro izquierdo con mononucleosis', p: 'Rotura del bazo', desc: 'Ultrasonido urgente y vía venosa.' }
];

export const escalaRefs = {
  '¿Antiviral en este zóster? (calculadora disponible)': [1, 2],
  'Dosis del antiviral según el riñón (calculadora disponible)': [3, 12],
  'Etapas de la infección por Epstein-Barr (calculadora disponible)': [10],
  'Esquemas para herpes simple (calculadora disponible)': [3, 4, 6]
};
export const escalaCalc = {
  '¿Antiviral en este zóster? (calculadora disponible)': 'zosterAntiviral',
  'Dosis del antiviral según el riñón (calculadora disponible)': 'antiviralRinon',
  'Etapas de la infección por Epstein-Barr (calculadora disponible)': 'serologiaVEB',
  'Esquemas para herpes simple (calculadora disponible)': 'herpesSimpleEsquema'
};

export const compGroups = [
  { title: 'Herpes simple', items: ['Herpes labial recurrente', 'Primoinfección oral (gingivoestomatitis)', 'Herpes genital: lo esencial', 'Queratitis por herpes simple', 'Herpes simple en el inmunodeprimido y resistencia', 'Herpes simple grave: cerebro, meninges e hígado'] },
  { title: 'Herpes zóster', items: ['Herpes zóster agudo', 'Zóster oftálmico', 'Zóster ótico (Ramsay Hunt)', 'Zóster y sistema nervioso', 'Zóster en el inmunodeprimido y diseminado', 'Neuralgia posherpética'] },
  { title: 'Epstein-Barr', items: ['Mononucleosis infecciosa', 'Complicaciones de la mononucleosis'] }
];

export const complicacionesIntro = 'Catorce fichas en tres grupos, uno por virus. En el herpes simple y el zóster, primero la forma común y después las que ponen en riesgo el ojo, el sistema nervioso o la vida. En Epstein-Barr, el cuadro típico y sus complicaciones.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que conviene saber',
  criterios_trasplante: 'Seguimiento',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'El herpes labial y el zóster típicos se diagnostican mirando. La PCR de la lesión se reserva para lo atípico, lo grave y el inmunodeprimido, y siempre para el herpes genital. La mononucleosis sí necesita laboratorio, porque se parece a la infección aguda por VIH.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Criterios y dosis' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Sospecha de herpesvirus', color: '#7a3f63', target: 'definicion' },
  branches: [
    { title: 'Vesículas que vuelven', sub: 'Herpes simple', color: '#7a3f63', target: 'complicaciones', leaves: [
      { title: 'Labio o genital', sub: 'Antiviral desde el pródromo', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Ojo, cerebro, hígado', sub: 'Urgencia', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'En un dermatoma', sub: 'Herpes zóster', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Tronco, sin alarma', sub: '7 días por vía oral', color: '#3f6b52', target: 'clasificacion' },
      { title: 'Ojo, oído, diseminado', sub: 'Valoración hoy', color: '#8c2e3a', target: 'complicaciones' }
    ] },
    { title: 'Fiebre, garganta, ganglios', sub: 'Mononucleosis', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Confirmar', sub: 'Y pensar en VIH agudo', color: '#2e5c7a', target: 'diagnostico' },
      { title: 'Sin antiviral', sub: 'Cuidar el bazo', color: '#a8562a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 9], laboratorio: [1, 4, 9, 10], no_invasivos: [2, 8], imagen: [2, 9] };
export const clasificacionCite = [1, 2, 3];
export const seguimientoCite = [1, 2, 3];
export const figurasDefinicion = ['tiempo-zoster'];
export const figurasClasificacion = ['serologia-veb'];

// Figuras propias en 480 de ancho: a 390 px el texto sigue siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#2e5c7a', TEMA = '#7a3f63';
const tramo = (y, x, w, t, s, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="30" rx="5" fill="${color}"/>
  <text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">${t}</text>
  <text x="${x + w / 2}" y="${y + 47}" text-anchor="middle" font-size="13" fill="var(--ink-dim)">${s}</text>`;
const celda = (x, y, t, color) => `
  <rect x="${x}" y="${y}" width="92" height="40" rx="6" fill="var(--panel)" stroke="${color}" stroke-width="1.6"/>
  <text x="${x + 46}" y="${y + 25}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">${t}</text>`;
const filaVEB = (y, t, s, a, b, c) => `
  <text x="6" y="${y + 17}" font-size="14" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="6" y="${y + 35}" font-size="13" fill="var(--ink-dim)">${s}</text>
  ${[a, b, c].map((v, i) => celda(178 + i * 100, y, v, v === 'Positiva' ? ROJO : v === 'Negativa' ? 'var(--line)' : AMBAR)).join('')}`;

export const figuras = {
  'tiempo-zoster': {
    titulo: 'El zóster, día por día',
    fuente: 'Cohen 2013 y guía S2k 2020 (dibujo propio).',
    html: `<svg viewBox="0 0 480 254" role="img" aria-labelledby="tz-title tz-desc">
      <title id="tz-title">El zóster, día por día</title>
      <desc id="tz-desc">Primero hay dolor solo durante 2 a 3 días. Después salen vesículas nuevas durante 3 a 5 días. Las costras se forman entre 7 y 10 días. El antiviral se da de preferencia en las primeras 72 horas de la erupción. Si el dolor sigue a los 90 días es neuralgia posherpética.</desc>
      ${tramo(8, 6, 104, 'Dolor solo', '2 a 3 días', AMBAR)}
      ${tramo(8, 116, 136, 'Vesículas nuevas', '3 a 5 días', ROJO)}
      ${tramo(8, 258, 104, 'Costra', 'día 7 a 10', TEMA)}
      ${tramo(8, 368, 106, 'Piel sana', 'en semanas', VERDE)}
      <path d="M116 78 v10 h92 v-10" fill="none" stroke="${AZUL}" stroke-width="2"/>
      <text x="6" y="112" font-size="15" font-weight="700" fill="var(--ink)">Primeras 72 horas de la erupción</text>
      <text x="6" y="132" font-size="13.5" fill="var(--ink-dim)">El mejor momento para iniciar el antiviral, por 7 días</text>
      <rect x="6" y="146" width="468" height="50" rx="7" fill="var(--panel)" stroke="${AZUL}" stroke-width="1.6"/>
      <text x="20" y="167" font-size="14" font-weight="700" fill="var(--ink)">Pasadas las 72 horas, tratar si:</text>
      <text x="20" y="186" font-size="13" fill="var(--ink-dim)">salen nuevas, es ojo u oído, se disemina o hay inmunodepresión</text>
      <rect x="6" y="204" width="468" height="44" rx="7" fill="var(--panel)" stroke="${AMBAR}" stroke-width="1.6"/>
      <text x="20" y="231" font-size="14" font-weight="700" fill="var(--ink)">Dolor a los 90 días o más: neuralgia posherpética</text>
    </svg>`
  },
  'zoster-cara': {
    titulo: 'Zóster de la cabeza: dónde mirar',
    fuente: 'Guía S2k 2020 y guía NIH/HIVMA/IDSA 2024 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="zc-title zc-desc">
      <title id="zc-title">Zóster de la cabeza: dónde mirar</title>
      <desc id="zc-desc">Cara esquemática con cuatro avisos. Frente y párpado superior: primera rama del trigémino, zóster oftálmico. Punta de la nariz: signo de Hutchinson, riesgo ocular. Oído: Ramsay Hunt, con parálisis facial. El zóster no cruza la línea media.</desc>
      <path d="M118 22 C54 22 38 78 42 136 C46 200 82 254 118 262 C154 254 190 200 194 136 C198 78 182 22 118 22 Z" fill="var(--panel)" stroke="var(--ink-dim)" stroke-width="1.8"/>
      <path d="M118 22 C172 22 196 66 194 118 L132 118 L126 168 L118 168 Z" fill="${ROJO}" opacity="0.28"/>
      <path d="M194 122 q18 -8 16 18 q-2 26 -20 26" fill="${AMBAR}" fill-opacity="0.35" stroke="var(--ink-dim)" stroke-width="1.8"/>
      <path d="M42 122 q-18 -8 -16 18 q2 26 20 26" fill="var(--panel)" stroke="var(--ink-dim)" stroke-width="1.8"/>
      <path d="M66 126 q16 -12 34 0 q-18 10 -34 0 M136 126 q16 -12 34 0 q-18 10 -34 0" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
      <circle cx="83" cy="126" r="4" fill="var(--ink)"/><circle cx="153" cy="126" r="4" fill="var(--ink)"/>
      <path d="M112 128 L106 170 q12 10 24 0" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
      <path d="M92 210 q26 14 52 0" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
      <line x1="118" y1="22" x2="118" y2="262" stroke="var(--ink-dim)" stroke-dasharray="3 5"/>
      <g fill="${ROJO}"><circle cx="146" cy="58" r="4"/><circle cx="158" cy="66" r="4"/><circle cx="150" cy="76" r="4"/><circle cx="166" cy="88" r="4"/><circle cx="125" cy="164" r="4"/></g>
      <g fill="${AMBAR}"><circle cx="201" cy="136" r="3.5"/><circle cx="198" cy="148" r="3.5"/></g>
      <g stroke="var(--ink-dim)" stroke-width="1.2"><line x1="170" y1="62" x2="230" y2="40"/><line x1="131" y1="167" x2="230" y2="190"/><line x1="208" y1="140" x2="230" y2="118"/></g>
      <text x="236" y="32" font-size="15" font-weight="700" fill="var(--ink)">Frente y párpado</text>
      <text x="236" y="51" font-size="13.5" fill="var(--ink-dim)">Zóster oftálmico: antiviral</text>
      <text x="236" y="68" font-size="13.5" fill="var(--ink-dim)">y oftalmología hoy</text>
      <text x="236" y="112" font-size="15" font-weight="700" fill="var(--ink)">Oído o paladar</text>
      <text x="236" y="131" font-size="13.5" fill="var(--ink-dim)">Ramsay Hunt: antiviral más</text>
      <text x="236" y="148" font-size="13.5" fill="var(--ink-dim)">corticoide, cuidar el ojo</text>
      <text x="236" y="192" font-size="15" font-weight="700" fill="var(--ink)">Punta de la nariz</text>
      <text x="236" y="211" font-size="13.5" fill="var(--ink-dim)">Signo de Hutchinson: ojo</text>
      <text x="236" y="228" font-size="13.5" fill="var(--ink-dim)">afectado hasta en 85 %</text>
      <text x="118" y="288" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">No cruza la línea media</text>
    </svg>`
  },
  'queratitis': {
    titulo: 'Úlcera dendrítica y úlcera geográfica',
    fuente: 'Sibley y Larkin, 2020 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 254" role="img" aria-labelledby="qh-title qh-desc">
      <title id="qh-title">Úlcera dendrítica y úlcera geográfica</title>
      <desc id="qh-desc">A la izquierda, úlcera dendrítica: líneas ramificadas con bulbos en las puntas; se trata con antiviral tópico. A la derecha, úlcera geográfica: mancha amplia de bordes irregulares, favorecida por el corticoide.</desc>
      <circle cx="120" cy="92" r="84" fill="var(--panel)" stroke="var(--ink-dim)" stroke-width="1.8"/>
      <circle cx="360" cy="92" r="84" fill="var(--panel)" stroke="var(--ink-dim)" stroke-width="1.8"/>
      <g stroke="${VERDE}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M78 128 L104 100 L132 82 L162 54"/><path d="M104 100 L88 74"/><path d="M132 82 L160 102"/><path d="M132 82 L126 48"/><path d="M104 100 L122 128"/></g>
      <g fill="${VERDE}"><circle cx="78" cy="128" r="7"/><circle cx="162" cy="54" r="7"/><circle cx="88" cy="74" r="7"/><circle cx="160" cy="102" r="7"/><circle cx="126" cy="48" r="7"/><circle cx="122" cy="128" r="7"/></g>
      <path d="M318 74 q12 -26 36 -18 q18 -16 36 2 q24 6 16 28 q10 22 -14 30 q-14 20 -34 8 q-26 8 -32 -14 q-18 -14 -8 -36 Z" fill="${AMBAR}" opacity="0.8"/>
      <text x="120" y="200" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Dendrítica</text>
      <text x="120" y="220" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Ramas con bulbos</text>
      <text x="120" y="238" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Antiviral tópico</text>
      <text x="360" y="200" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">Geográfica</text>
      <text x="360" y="220" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">Más grande y ancha</text>
      <text x="360" y="238" text-anchor="middle" font-size="13.5" fill="var(--ink-dim)">La favorece el corticoide</text>
    </svg>`
  },
  'serologia-veb': {
    titulo: 'Cómo leer la serología de Epstein-Barr',
    fuente: 'Dunmire et al. 2015 (dibujo propio). VCA: antígeno de la cápside. EBNA-1: antígeno nuclear.',
    html: `<svg viewBox="0 0 480 284" role="img" aria-labelledby="sv-title sv-desc">
      <title id="sv-title">Cómo leer la serología de Epstein-Barr</title>
      <desc id="sv-desc">Nunca infectado: las tres negativas. Infección aguda, primeras 3 semanas: VCA IgM positiva, VCA IgG variable, EBNA-1 negativa. De 3 a 6 meses: VCA IgM variable, VCA IgG positiva, EBNA-1 variable. Infección pasada: VCA IgM negativa, VCA IgG positiva, EBNA-1 positiva. De 5 a 10 por ciento nunca forma EBNA-1.</desc>
      <text x="224" y="18" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink-dim)">VCA IgM</text>
      <text x="324" y="18" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink-dim)">VCA IgG</text>
      <text x="424" y="18" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink-dim)">EBNA-1 IgG</text>
      ${filaVEB(28, 'Nunca infectado', 'Puede infectarse', 'Negativa', 'Negativa', 'Negativa')}
      ${filaVEB(82, 'Aguda', 'Primeras semanas', 'Positiva', 'Variable', 'Negativa')}
      ${filaVEB(136, 'Convalecencia', 'De 3 a 6 meses', 'Variable', 'Positiva', 'Variable')}
      ${filaVEB(190, 'Pasada', 'Más de 6 meses', 'Negativa', 'Positiva', 'Positiva')}
      <text x="6" y="256" font-size="13.5" font-weight="700" fill="var(--ink)">EBNA-1 positiva al inicio del cuadro: no es primoinfección</text>
      <text x="6" y="276" font-size="13.5" fill="var(--ink-dim)">De 5 a 10 % nunca forma EBNA-1</text>
    </svg>`
  }
};
