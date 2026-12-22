// topics/parasitosis-intestinales-tisulares/content.js - Parasitosis intestinales y tisulares (módulo 132,
// Infectología, "Infecciones tropicales, zoonosis y parasitosis"); cubre el ítem del temario "Parasitosis intestinales y
// tisulares (amibiasis, giardiasis, helmintiasis, cisticercosis, triquinosis)".
//
// Fuentes, leídas antes de escribir. Solo [6] es una guía con grados (GRADE, "fuerte/débil, alta/moderada/baja"), y
// [4] gradúa sus tres recomendaciones de salud pública; lo demás son revisiones y el texto no inventa grados.
//   [1] Haque 2003, revisión de amibiasis (N Engl J Med), en el repo, 9 págs., leída entera. Es de 2003: la conducta
//       que da (nitroimidazol y después un amebicida luminal) es la misma que se usa hoy, pero sus cifras son de esa
//       época. Pasajes:
//         - "Asymptomatic infection should be treated because of its potential to progress to invasive disease."
//         - "Parasites persist in the intestine in as many as 40 to 60 percent of patients who receive nitroimidazole."
//         - "Metronidazole and paromomycin should not be given at the same time".
//         - Drenaje: "no clinical response to drug therapy within five to seven days or ... a cavity with a diameter
//           of more than 5 cm or ... lesions in the left lobe."
//         - Tabla 2: metronidazol "750 mg orally 3 times a day for 7-10 days"; paromomicina "25-35 mg/kg/day in 3
//           divided doses for 7 days". La misma tabla da el tinidazol como "800 mg orally 3 times a day for 5 days",
//           con la Medical Letter de 2002 como fuente, que no se pudo leer; el tema nombra el tinidazol sin dosis.
//   [2] Hemphill 2019, revisión de Giardia, E. histolytica y Cryptosporidium (Pathogens, CC BY), leída entera en
//       PMC6789772. Sostiene la fisiopatología y el diagnóstico de la giardiasis y la prevención. Su tabla 2 da para la
//       giardiasis "Metronidazole (500 to 750 mg p.o. t.i.d., 10 d)", una dosis de amibiasis que no coincide con [3]
//       y que la tabla atribuye a una referencia general; no se usa.
//   [3] Lalle y Hanevik 2018, giardiasis refractaria (Infect Drug Resist), leída entera en PMC6207226. Pasajes:
//         - Cochrane 2012: "MTZ and ABZ have similar effectiveness, with ABZ having less side effects and a simpler
//           drug regimen."
//         - "ABZ, when administered as a single dose of 400 mg/day for 5-10 days, is comparable to MTZ".
//         - Definición: "stool samples remain positive for Giardia more than 1 week after treatment completion and
//           when other reasons for treatment failure have been excluded and the risk of reinfection is very low."
//         - Ensayo italiano: "400 mg ABZ x2 for 7 days or combination therapy of the same ABZ regimen and 250 mg MTZ
//           x3 for 7 days ... 9 of 10 responded in the combination therapy group, only 2 of 10 responded to ABZ alone".
//       Su dosis de metronidazol para la giardiasis ("500 mg MTZ every 8 hours for 7-10 days (or 2 g for 3-5 days)")
//       tampoco coincide con la de [2]; con dos fuentes que discrepan, el tema nombra el metronidazol sin dosis.
//   [4] OMS 2017, guía de quimioprevención de los geohelmintos (CC BY-NC-SA), en el repo, 87 págs.; leídos el resumen,
//       las recomendaciones, el fondo y la morbilidad. Es una guía de SALUD PÚBLICA: la dosis única de albendazol 400 mg
//       o mebendazol 500 mg es la de sus programas, y el tema la usa porque es la que la guía da. Se contradice en las
//       cifras por especie (el resumen dice 460 millones con tricocéfalo y 440 con uncinarias; el fondo, al revés):
//       solo se usa la de áscaris, 820 millones, que coincide en los dos lugares.
//   [5] Czeresnia y Weiss 2022, revisión de Strongyloides (Lung), leída entera en PMC8994069. Lo que sostiene, en
//       paráfrasis (las notas de lectura no guardaron la frase literal): mortalidad de la hiperinfección sin
//       tratamiento de 85 a 100 %; desencadenada por cursos de corticoide de apenas 6 días y dosis de 20 mg de
//       prednisona al día; ivermectina 200 µg/kg/día dos días seguidos en la infección no complicada, y en la
//       hiperinfección al menos dos semanas, idealmente hasta que no haya larvas en las heces.
//   [6] White 2018, guía IDSA/ASTMH de neurocisticercosis (Am J Trop Med Hyg, CC BY), en el repo, 22 págs.; leídos el
//       resumen ejecutivo con las 48 recomendaciones y las evidencias del diagnóstico, el albendazol, los corticoides y
//       cada forma. Los grados se escriben como los da la guía. La dosis del corticoide "has not been defined".
//   [7] Mitic 2026, revisión de triquinosis (PLoS Negl Trop Dis, CC BY), en el repo, 16 págs., leída entera. Su tabla 2
//       es el esquema diagnóstico que usa la calculadora. Las dosis ("albendazole 400 mg twice a day per orally for
//       8-14 days, mebendazole 200-400 mg three times a day for 3 days, then 400-500 mg three times a day for 10
//       days", más prednisona de 30 a 60 mg al día de 10 a 15 días) las toma de la guía FAO/OMS/OIE de 2007, que no se
//       pudo leer, y
//       la revisión de Gottstein 2009 que las repite no tiene texto completo en PMC: quedan sin cruzar con la primaria.

export const meta = {
  id: 'parasitosis-intestinales-tisulares',
  titulo: 'Parasitosis intestinales y tisulares',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#4f6b3a'
};

export const definicionText = `<p style="margin:0 0 14px;">Cinco grupos de parásitos que llegan a la consulta y a la sala. Dos protozoos intestinales: <strong>Entamoeba histolytica</strong>, que invade el colon y puede llegar al hígado (amibiasis), y <strong>Giardia</strong>, que se queda en el intestino delgado y da diarrea y malabsorción (giardiasis). Los <strong>helmintos intestinales</strong>: los geohelmintos (áscaris, tricocéfalo y uncinarias), que se adquieren del suelo contaminado con heces, y <strong>Strongyloides</strong>, que se reinfecta dentro del propio huésped y puede matar al inmunodeprimido. Y dos parasitosis de los tejidos: la <strong>cisticercosis</strong>, por la larva de Taenia solium, que en el cerebro (neurocisticercosis) es una causa mayor de convulsiones, y la <strong>triquinosis</strong>, por larvas de Trichinella en carne mal cocida, que invaden el músculo.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 1 (amibiasis), 4, p. 10 y 11 (geohelmintos), 5 (autoinfección e hiperinfección), 6, p. 1 (convulsiones) y 7, p. 1 (carne mal cocida, músculo). La giardiasis no se cita aquí.
export const definicionCite = [1, 4, 5, 6, 7];
export const bibliografia = [
  'Haque R, Huston CD, Hughes M, Houpt E, Petri WA Jr. Amebiasis. N Engl J Med. 2003;348(16):1565-73. doi:10.1056/NEJMra022710',
  'Hemphill A, Muller N, Muller J. Comparative pathobiology of the intestinal protozoan parasites Giardia lamblia, Entamoeba histolytica, and Cryptosporidium parvum. Pathogens. 2019;8(3):116. doi:10.3390/pathogens8030116',
  'Lalle M, Hanevik K. Treatment-refractory giardiasis: challenges and solutions. Infect Drug Resist. 2018;11:1921-33. doi:10.2147/IDR.S141468',
  'World Health Organization. Guideline: preventive chemotherapy to control soil-transmitted helminth infections in at-risk population groups. Geneva: WHO; 2017. ISBN 978-92-4-155011-6',
  'Czeresnia JM, Weiss LM. Strongyloides stercoralis. Lung. 2022;200(2):141-8. doi:10.1007/s00408-022-00528-z',
  'White AC Jr, Coyle CM, Rajshekhar V, Singh G, Hauser WA, Mohanty A, et al. Diagnosis and treatment of neurocysticercosis: 2017 clinical practice guidelines by the Infectious Diseases Society of America (IDSA) and the American Society of Tropical Medicine and Hygiene (ASTMH). Am J Trop Med Hyg. 2018;98(4):945-66. doi:10.4269/ajtmh.18-88751',
  'Mitic I, Vasilev S, Gruden-Movsesijan A. Trichinellosis: a zoonosis that still requires vigilance. PLoS Negl Trop Dis. 2026;20(1):e0013944. doi:10.1371/journal.pntd.0013944'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en una parasitosis intestinal',
      tituloB: 'Lo que hace pensar en una parasitosis de los tejidos',
      compensada: 'Diarrea de varias semanas con cólico y pérdida de peso, casi siempre sin fiebre ni sangre franca: colitis amebiana. Fiebre, tos y dolor sordo en el hipocondrio derecho en un hombre joven que viajó o emigró de una zona endémica: absceso hepático amebiano. Diarrea, cólico, náusea, fatiga y pérdida de peso en las 2 semanas siguientes a beber agua contaminada o a un viaje, que a veces se vuelve crónica: giardiasis. Anemia ferropénica en quien vive en una zona endémica: uncinarias. Eosinofilia inexplicada en quien vivió en el trópico, aunque haya sido décadas antes: Strongyloides.',
      descompensada: 'Convulsiones o hipertensión intracraneal en un paciente de Latinoamérica, África subsahariana o Asia: neurocisticercosis, con una latencia de meses a décadas entre la infección y los síntomas. Fiebre, edema palpebral o facial y mialgia con eosinofilia, 1 a 4 semanas después de comer carne de cerdo no inspeccionada, jabalí o caza, a menudo en varios miembros de una familia: triquinosis. Bacteriemias repetidas por enterobacterias o neumonía en un paciente que toma corticoides y vivió en una zona endémica: hiperinfección por Strongyloides.'
    },
    laboratorio: [
      { prueba: 'Antígeno o PCR de E. histolytica en heces', utilidad: 'Distinguen E. histolytica de E. dispar y E. moshkovskii, idénticas al microscopio y no patógenas. El antígeno detecta alrededor de 90 % de las colitis; la microscopía, 25 a 60 %, y además da falsos positivos.' },
      { prueba: 'Anticuerpos contra E. histolytica', utilidad: 'Positivos en 70 a 80 % de los abscesos hepáticos al presentarse y en más de 90 % en la convalecencia. Persisten años: en una zona endémica no distinguen la infección actual de la pasada.' },
      { prueba: 'Examen de heces para Giardia', utilidad: 'Quistes al microscopio, antígeno en heces o PCR, incluida la PCR múltiple que busca a la vez Giardia, Entamoeba y Cryptosporidium. La serología tiene un papel menor. Las técnicas de Kato-Katz de los programas de helmintos no detectan Giardia.' },
      { prueba: 'Heces seriadas y serología de Strongyloides', utilidad: 'Una sola muestra encuentra larvas en 21 %; siete muestras de días distintos se acercan a 100 %. La serología tiene un valor predictivo negativo cercano a 100 % en inmigrantes, pero de 72 % en el viajero reciente, que puede no haber seroconvertido.' },
      { prueba: 'Larvas de Strongyloides en esputo o lavado broncoalveolar', utilidad: 'En la hiperinfección las larvas abundan y se ven también en el lavado gástrico, la orina, la sangre y las biopsias.' },
      { prueba: 'Inmunoelectrotransferencia (EITB) para cisticercosis', utilidad: 'La serología confirmatoria (recomendación fuerte, evidencia moderada); el ELISA con antígenos crudos se evita (sensibilidad 41 % frente a 86 %). Cercana a 100 % con varios quistes parenquimatosos o con formas ventriculares o subaracnoideas; pobre con una lesión única o solo calcificaciones. Mejor en suero que en LCR.' },
      { prueba: 'Eosinofilia, enzimas musculares e IgE en la triquinosis', utilidad: 'Eosinofilia de más de 1000/µL o IgE total alta, y CK, LDH, aminotransferasas o aldolasa elevadas: inespecíficas, pero cuentan en el esquema diagnóstico.' },
      { prueba: 'Serología de Trichinella', utilidad: 'ELISA con antígeno excretor-secretor (ES L1), confirmado con Western blot. La seroconversión ocurre entre la segunda y la tercera semana: una serología temprana negativa se repite.' }
    ],
    no_invasivos: [
      { metodo: 'Fondo de ojo', interpretacion: 'Antes de cualquier antiparasitario en la neurocisticercosis (recomendación fuerte): un cisticerco intraocular no sospechado puede dejar ciego al paciente al tratarlo, y el papiledema delata la hipertensión intracraneal.', cutoff: 'La ecografía ocular es la alternativa para buscar el quiste' },
      { metodo: 'Electrocardiograma', interpretacion: 'En la triquinosis con dolor torácico o disnea: los cambios del electrocardiograma con dolor pericárdico sugieren miocarditis, una de las complicaciones que ponen en riesgo la vida.', cutoff: 'Ante síntomas cardiacos en la fase sistémica' }
    ],
    imagen: [
      { modalidad: 'Resonancia magnética y tomografía sin contraste de cráneo', hallazgos: 'Las dos para clasificar la neurocisticercosis recién diagnosticada: la TC ve mejor las calcificaciones; la RM, el escólex, el edema, las lesiones pequeñas o de fosa posterior y los quistes ventriculares y subaracnoideos. Un escólex, nódulo de 1 a 2 mm dentro del quiste, da el diagnóstico seguro.' },
      { modalidad: 'Resonancia con secuencias volumétricas 3D y resonancia de columna', hallazgos: 'FIESTA o CISS para encontrar quistes en los ventrículos y el espacio subaracnoideo en el paciente con hidrocefalia; resonancia de columna en toda neurocisticercosis subaracnoidea basal.' },
      { modalidad: 'Ecografía o tomografía de hígado', hallazgos: 'Excelentes para ver el absceso amebiano, casi siempre único y en el lóbulo derecho, pero no lo distinguen del absceso piógeno, el hepatocarcinoma necrótico o el quiste hidatídico.' },
      { modalidad: 'Colonoscopia', hallazgos: 'Úlceras pequeñas en la colitis amebiana, con la úlcera en matraz en la biopsia; el ameboma, en el ciego o el colon ascendente, puede simular un carcinoma.' },
      { modalidad: 'Radiografía de tórax', hallazgos: 'Hemidiafragma derecho elevado y atelectasia en el absceso hepático amebiano; infiltrados bilaterales en la hiperinfección por Strongyloides.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Amibiasis: alrededor de 90 % de las infecciones son asintomáticas y autolimitadas, 10 % invaden el colon y menos de 1 % salen del intestino, sobre todo al hígado. Giardiasis: asintomática, aguda o crónica, y refractaria al tratamiento. Geohelmintos: la enfermedad depende de la carga de gusanos; las infecciones leves suelen ser asintomáticas. Strongyloides: aguda, crónica e hiperinfección. Neurocisticercosis: según dónde está el quiste (parénquima, ventrículos, espacio subaracnoideo, médula u ojo) y su viabilidad (viable, en degeneración con realce o calcificado). Triquinosis: fase intestinal, fase sistémica, complicaciones graves y forma crónica.',
    escalas: [
      { nombre: 'Neurocisticercosis: forma y tratamiento (calculadora disponible)', componentes: 'Localización y viabilidad de los quistes, número de quistes viables, hidrocefalia o edema cerebral difuso, embarazo y peso.', formula: 'Sin hipertensión intracraneal: 1 o 2 quistes viables, albendazol 15 mg/kg/día (máximo 1200 mg) de 10 a 14 días; más de 2, albendazol con praziquantel 50 mg/kg/día; siempre con un corticoide iniciado antes. Lesión única realzante: albendazol 1 a 2 semanas con corticoide. Calcificada: sin antiparasitario. Ventrículos laterales o tercero: neuroendoscopia. Subaracnoidea: antiparasitario prolongado con corticoide en dosis altas.', interpretacion: 'Con hidrocefalia no tratada o edema difuso se trata primero la hipertensión intracraneal y no se da antiparasitario. Fondo de ojo antes del antiparasitario en todos.' },
      { nombre: 'Triquinosis: esquema diagnóstico (calculadora disponible)', componentes: 'Signos mayores (fiebre, edema palpebral o facial, mialgia), signos adicionales (diarrea, signos neurológicos o cardiológicos, conjuntivitis, hemorragias subungueales, exantema), laboratorio (eosinofilia de más de 1000/µL o IgE total alta; enzimas musculares altas) y hallazgos parasitológicos o serológicos.', formula: 'Sospechoso: 1 signo mayor o 2 adicionales, con 1 dato de laboratorio. Probable: 3 signos mayores con 1 de laboratorio. Muy probable: 3 mayores con 2 de laboratorio. Confirmado: 3 mayores, 2 de laboratorio y serología, seroconversión o biopsia positivas; o cualquier signo con 1 de laboratorio y 1 parasitológico o serológico.', interpretacion: 'El antecedente epidemiológico forma parte de los criterios del Centro Europeo para el Control de Enfermedades, junto con la clínica y el laboratorio. La serología es negativa en las primeras semanas.' },
      { nombre: 'Strongyloides: cribado, tratamiento e hiperinfección (calculadora disponible)', componentes: 'Exposición en una zona endémica, inmunosupresión actual o prevista, HTLV-1, datos de hiperinfección, posible loiasis y peso.', formula: 'Infección no complicada o serología positiva en el cribado: ivermectina 200 µg/kg al día, 1 o 2 días. Hiperinfección: ivermectina 200 µg/kg al día durante al menos 14 días, hasta que no haya larvas en las heces, y reducir la inmunosupresión.', interpretacion: 'Cribar, o tratar de forma empírica, antes de corticoides o de un trasplante a quien estuvo expuesto. Evitar la ivermectina si hay loiasis, de África occidental.' },
      { nombre: 'Amibiasis: tratamiento y drenaje del absceso (calculadora disponible)', componentes: 'Forma (colonización asintomática, colitis, colitis fulminante o absceso hepático), peso, días sin respuesta, diámetro y lóbulo del absceso, y datos que orientan al absceso piógeno.', formula: 'Enfermedad invasiva: metronidazol 750 mg cada 8 horas de 7 a 10 días y después un amebicida luminal (paromomicina 25 a 35 mg/kg/día en 3 dosis, 7 días). Colonización asintomática: solo el luminal. Drenar el absceso si no responde en 5 a 7 días, si mide más de 5 cm o si está en el lóbulo izquierdo.', interpretacion: 'No dar el metronidazol y la paromomicina a la vez: la diarrea de la paromomicina impide juzgar la respuesta.' },
      { nombre: 'Pruebas de la amibiasis: sensibilidad', componentes: 'Microscopía, antígeno en heces y en suero, y anticuerpos.', formula: 'Colitis: microscopía de heces 25 a 60 %, antígeno en heces alrededor de 90 %, anticuerpos 70 % en la fase aguda y más de 90 % en la convalecencia. Absceso hepático: microscopía de heces 10 a 40 %, antígeno en heces alrededor de 40 %, antígeno sérico cercano a 100 % antes del tratamiento, anticuerpos 70 a 80 % al inicio.', interpretacion: 'Menos de la mitad de los abscesos tiene el parásito en las heces, y el líquido del absceso muestra amebas en la minoría (20 % o menos).' },
      { nombre: 'Geohelmintos: daño y eficacia de la dosis única', componentes: 'Áscaris, uncinarias y tricocéfalo.', formula: 'Áscaris: obstrucción intestinal o biliar y síndrome de Loeffler; la dosis única de albendazol reduce los huevos 98,7 %. Uncinarias: pérdida de sangre y anemia ferropénica; 89,8 % con albendazol y 68,2 % con mebendazol. Tricocéfalo: disentería, anemia y prolapso rectal con cargas masivas; 60,7 % con albendazol y 69,0 % con mebendazol.', interpretacion: 'La enfermedad depende de la intensidad: las infecciones leves suelen ser asintomáticas. El tricocéfalo es el que peor responde.' },
      { nombre: 'Fases de la triquinosis', componentes: 'Tiempo desde la comida y manifestaciones.', formula: 'Intestinal (1 a 2 días): dolor abdominal, diarrea, náusea y vómito. Sistémica (1 a 2 semanas): fiebre alta, edema periorbitario o facial, mialgia y eosinofilia. Complicaciones graves y raras: miocarditis, neumonía y encefalitis. Crónica: fatiga, debilidad y mialgia que duran años.', interpretacion: 'Los antihelmínticos sirven sobre todo en los primeros 6 días, mientras los gusanos están en el intestino; las larvas ya enquistadas en el músculo responden poco.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Amibiasis intestinal: colonización y colitis',
      color: '#7a5a2e',
      definicion: 'Infección del colon por Entamoeba histolytica, que se adquiere al ingerir quistes en agua o comida contaminadas con heces. Va de la colonización asintomática, lo habitual, a la colitis invasiva. E. dispar y E. moshkovskii son idénticas al microscopio y no causan enfermedad.',
      fisiopatologia: 'El trofozoíto se adhiere al moco del colon mediante una lectina de galactosa y N-acetilgalactosamina, mata las células epiteliales y los neutrófilos y penetra la mucosa y la submucosa: la úlcera en matraz. En la mayoría de las infecciones los trofozoítos se enquistan y salen en las heces, que perpetúan el ciclo fecal-oral.',
      epidemiologia: 'Alrededor de 90 % de las infecciones son asintomáticas y autolimitadas, y 10 % invaden el colon. En preescolares de Daca, la disentería amebiana fue de 2,2 % frente a 5,3 % la de Shigella. En los países con saneamiento se ve sobre todo en inmigrantes y viajeros.',
      factores_riesgo: [
        'Agua o comida contaminadas con heces',
        'Haber vivido o viajado en una zona endémica',
        'Hacinamiento y saneamiento deficiente',
        'Edades extremas y corticoides: enfermedad más grave'
      ],
      clinica: 'Colitis: varias semanas de dolor abdominal cólico, pérdida de peso y diarrea acuosa o con sangre. El inicio insidioso dificulta el diagnóstico: la fiebre y la sangre franca faltan en la mayoría.',
      criterios_dx: 'Detectar en heces el antígeno o el ADN específicos de E. histolytica, idealmente junto con anticuerpos en suero. El examen en fresco es poco sensible y da falsos positivos porque no distingue E. dispar ni E. moshkovskii.',
      laboratorio: 'Antígeno en heces, PCR y cultivo rinden parecido; el antígeno detecta alrededor de 90 % de las colitis y la microscopía 25 a 60 %. Anticuerpos séricos en 70 a más de 90 % de los sintomáticos, que persisten años. La biopsia de colon muestra la úlcera en matraz, y la tinción de PAS ayuda a ver las amebas.',
      dx_diferencial: 'Diarrea con sangre: Shigella, Salmonella, Campylobacter y Escherichia coli enteroinvasiva o enterohemorrágica. Causas no infecciosas: enfermedad inflamatoria intestinal, colitis isquémica, diverticulitis y malformación arteriovenosa.',
      tx_farmacologico: 'Colitis: metronidazol 750 mg cada 8 horas de 7 a 10 días (niños, 35 a 50 mg/kg/día en 3 dosis), y después un amebicida luminal, porque el parásito persiste en el intestino en 40 a 60 % tras el nitroimidazol: paromomicina 25 a 35 mg/kg/día en 3 dosis durante 7 días, o diloxanida 500 mg cada 8 horas durante 10 días como segunda línea. Colonización asintomática: solo el luminal, porque puede progresar a enfermedad invasiva. Alrededor de 90 % de las disenterías leves o moderadas responden al nitroimidazol.',
      criterios_tips: 'No dar el metronidazol y la paromomicina al mismo tiempo: la diarrea que causa la paromomicina impide juzgar la respuesta.',
      algoritmo: [
        'Preguntar por viajes, migración y agua o comida contaminadas',
        'Antígeno o PCR de E. histolytica en heces, y anticuerpos',
        'Colitis: metronidazol de 7 a 10 días',
        'Después, paromomicina 7 días',
        'Portador asintomático: solo paromomicina'
      ]
    },
    {
      nombre: 'Colitis amebiana fulminante, megacolon tóxico y ameboma',
      color: '#8c3a34',
      definicion: 'Formas raras y graves de la colitis amebiana. La colitis necrosante aguda aparece en menos de 0,5 % de los casos y el megacolon tóxico en alrededor de 0,5 %. El ameboma es un anillo de tejido de granulación, casi siempre en el ciego o el colon ascendente, que puede simular un carcinoma.',
      epidemiologia: 'La colitis necrosante tiene una mortalidad de más de 40 %. El megacolon tóxico se asocia típicamente a los corticoides, y la amibiasis es más grave en los muy jóvenes, los ancianos y quienes los reciben.',
      clinica: 'Colitis necrosante: paciente muy enfermo, con fiebre, diarrea mucosanguinolenta, dolor abdominal con rebote y signos de irritación peritoneal. También puede haber úlceras perianales con fístula.',
      criterios_dx: 'Colitis amebiana confirmada, con antígeno o ADN en heces y anticuerpos, más signos peritoneales, dilatación del colon o una masa. El ameboma estrecha la luz en el estudio con contraste y puede confundirse con un cáncer de colon.',
      laboratorio: 'Las mismas pruebas que en la colitis: antígeno o PCR en heces y anticuerpos séricos. La biopsia va del engrosamiento difuso e inespecífico de la mucosa a la úlcera en matraz que atraviesa la muscular de la mucosa, la necrosis y la perforación.',
      tx_farmacologico: 'Metronidazol como en la colitis y, en la fulminante, antibióticos de amplio espectro contra las bacterias intestinales que pueden pasar al peritoneo; al terminar, el amebicida luminal.',
      tx_intervencionista: 'Cirugía si hay perforación o la colitis no responde al tratamiento antiamebiano, ante abdomen agudo o hemorragia digestiva, y en el megacolon tóxico, que suele no responder a los fármacos solos y obliga a reconocerlo pronto.',
      criterios_uci: 'Colitis necrosante con signos peritoneales, perforación, hemorragia digestiva o megacolon tóxico.',
      algoritmo: [
        'Colitis amebiana con dolor y signos peritoneales',
        'Metronidazol más antibióticos de amplio espectro',
        'Cirugía si hay perforación, sangrado o falta de respuesta',
        'Sospechar megacolon tóxico en quien recibe corticoides',
        'Ameboma: descartar un carcinoma'
      ]
    },
    {
      nombre: 'Absceso hepático amebiano',
      color: '#a0522d',
      definicion: 'La forma extraintestinal más frecuente de la amibiasis: E. histolytica invade la pared del colon y llega al hígado por la sangre, donde forma un absceso, casi siempre único y en el lóbulo derecho.',
      epidemiologia: 'Diez veces más frecuente en hombres que en mujeres y raro en niños. Incidencia de 21 por 100 000 habitantes en Hue, Vietnam. Menos de la mitad de los pacientes tiene el parásito en las heces.',
      factores_riesgo: [
        'Sexo masculino',
        'Edad menor de 50 años',
        'Inmigración desde una zona endémica o viaje a ella'
      ],
      clinica: 'Alrededor de 80 % consulta con síntomas de 2 a 4 semanas: fiebre, tos y dolor sordo y constante en el hipocondrio derecho o el epigastrio; si afecta el diafragma, dolor pleurítico derecho o irradiado al hombro. Síntomas digestivos en 10 a 35 %. Hepatomegalia con dolor a la presión puntual, debajo de las costillas o en los espacios intercostales.',
      criterios_dx: 'Lesión hepática en la imagen con anticuerpos contra E. histolytica y un contexto que la apoye: frente al absceso piógeno, el amebiano es más de hombres, de menores de 50 años y de inmigrantes o viajeros, y rara vez se acompaña de ictericia, enfermedad biliar o diabetes. A veces hay que aspirarlo para descartar el piógeno.',
      laboratorio: 'Leucocitosis y anemia leves a moderadas. En el agudo, fosfatasa alcalina normal con ALT elevada; en el crónico, al revés. Anticuerpos en 70 a 80 % al presentarse; antígeno sérico cercano a 100 % antes del tratamiento. El líquido del absceso muestra amebas en la minoría (20 % o menos).',
      dx_diferencial: 'Absceso hepático piógeno, hepatocarcinoma necrótico y quiste hidatídico, que suele ser un hallazgo y no explica la fiebre ni el dolor.',
      tx_farmacologico: 'Metronidazol 750 mg cada 8 horas de 7 a 10 días (niños, 35 a 50 mg/kg/día en 3 dosis), y después paromomicina 25 a 35 mg/kg/día en 3 dosis durante 7 días para eliminar los parásitos que quedan en el intestino.',
      tx_intervencionista: 'Aspiración o drenaje percutáneo guiado por imagen, que reemplazó a la cirugía, si no hay respuesta clínica en 5 a 7 días o el riesgo de rotura es alto: cavidad de más de 5 cm o lesión en el lóbulo izquierdo. Si la respuesta tarda, añadir antibióticos, drenar o ambas cosas, por la posible coinfección bacteriana.',
      criterios_uci: 'Rotura del absceso al peritoneo, la pleura o el pericardio.',
      algoritmo: [
        'Fiebre y dolor en el hipocondrio derecho con viaje o migración',
        'Ecografía o tomografía y anticuerpos',
        'Metronidazol de 7 a 10 días y luego paromomicina',
        'Drenar si no responde en 5 a 7 días, mide más de 5 cm o está en el lóbulo izquierdo',
        'Vigilar la rotura a la pleura, el peritoneo o el pericardio'
      ]
    },
    {
      nombre: 'Giardiasis',
      color: '#3d6b8a',
      definicion: 'Infección del intestino delgado proximal por Giardia duodenalis (o lamblia), un protozoo flagelado que vive adherido al epitelio del duodeno y el yeyuno. Se adquiere al ingerir quistes en agua o comida contaminadas o por contacto con heces; los genotipos A y B infectan al ser humano.',
      fisiopatologia: 'Los trofozoítos acortan las microvellosidades y abren las uniones del epitelio, con déficit de disacaridasas y malabsorción; la inflamación es mucho menor que en la amibiasis. La IgA es clave para eliminar el parásito, que la evade cambiando sus proteínas de superficie.',
      epidemiologia: 'La parasitosis diarreica más común del ser humano. Prevalencia de 20 a 30 % en los países en desarrollo y de 2 a 5 % en los industrializados, donde se asocia a viajes y brotes por agua. Más frecuente en menores de 5 años; también afecta a adultos de 30 a 40 años, viajeros, inmigrantes y refugiados y hombres que tienen sexo con hombres.',
      factores_riesgo: [
        'Agua de bebida contaminada',
        'Guarderías e instituciones',
        'Viaje a una zona endémica',
        'Déficit de inmunoglobulinas',
        'Desnutrición e inmunosupresión'
      ],
      clinica: 'Los síntomas empiezan en las 2 semanas siguientes a la ingestión, aunque la infección asintomática es frecuente. Diarrea, cólico, náusea y vómito, a menudo con fatiga y pérdida de peso; puede haber malabsorción. En algunos se vuelve crónica durante meses o años. En los niños se asocia a emaciación, retraso del crecimiento y deterioro cognitivo, y puede dejar intestino irritable posinfeccioso y fatiga crónica.',
      criterios_dx: 'Quistes o trofozoítos en las heces al microscopio, antígeno en heces o PCR; la serología tiene un papel menor. Las técnicas de Kato-Katz de los programas de helmintos no detectan Giardia.',
      laboratorio: 'Examen de heces por microscopía, antígeno o PCR, incluida la PCR múltiple que detecta a la vez Giardia, Entamoeba y Cryptosporidium. La sensibilidad de los métodos diagnósticos es variable.',
      dx_diferencial: 'Criptosporidiosis, intestino irritable y enfermedad celíaca.',
      tx_farmacologico: 'En los entornos de baja prevalencia, tratar siempre el caso confirmado. El metronidazol, de primera línea, cura 80 a 95 %; los nitroimidazoles de vida media larga (tinidazol, secnidazol, ornidazol) se toman en una dosis diaria durante 1 o pocos días, con más curaciones y menos efectos adversos. El albendazol 400 mg al día de 5 a 10 días tiene una eficacia comparable al metronidazol, con menos efectos y un esquema más simple. La nitazoxanida, 3 días, cura 71 a 85 % de los no tratados antes.',
      criterios_tips: 'Tratar también al portador asintomático que excreta quistes, para evitar la autoinfección y el contagio.',
      algoritmo: [
        'Diarrea con distensión o malabsorción tras beber agua contaminada o viajar',
        'Microscopía, antígeno o PCR en heces',
        'Nitroimidazol o albendazol',
        'Si persiste: reinfección, mala adherencia o resistencia',
        'Buscar un déficit de inmunoglobulinas si es crónica'
      ]
    },
    {
      nombre: 'Giardiasis refractaria al tratamiento',
      color: '#2e4e6b',
      definicion: 'Giardiasis que no se cura con el tratamiento de primera línea. Para la investigación se propone definirla como heces que siguen positivas más de una semana después de terminar el tratamiento, una vez excluidas otras causas de fracaso y con un riesgo de reinfección muy bajo.',
      fisiopatologia: 'La resistencia a los nitroimidazoles parece multifactorial: menos enzimas que activan el metronidazol, como la nitrorreductasa 1, y adaptaciones metabólicas amplias del parásito. Se ha demostrado in vitro resistencia cruzada entre metronidazol y tinidazol y entre metronidazol y albendazol, y algunas bacterias intestinales inactivan el metronidazol.',
      epidemiologia: 'En el Hospital de Enfermedades Tropicales de Londres, los casos refractarios a los nitroimidazoles pasaron de 15 % en 2008 a 45 % en 2013, y llegaron a 70 % en las infecciones adquiridas en el subcontinente indio. En Barcelona, alrededor de 20 % de las crónicas, también sobre todo las adquiridas en Asia.',
      factores_riesgo: [
        'Infección adquirida en Asia, sobre todo en el subcontinente indio',
        'Inmunodeficiencia común variable y otros déficits de inmunoglobulinas',
        'Neoplasias linfoproliferativas, VIH y trasplante',
        'Mala adherencia o fármaco de mala calidad',
        'Reinfección en zonas de alta prevalencia'
      ],
      clinica: 'Los síntomas de la giardiasis persisten o reaparecen tras el tratamiento; la infección puede durar meses aun en personas inmunocompetentes.',
      criterios_dx: 'Heces positivas más de una semana después de terminar el tratamiento, tras descartar la reinfección, la mala adherencia, el fármaco de mala calidad y la inmunodeficiencia.',
      laboratorio: 'Repetir el examen de heces con un método sensible después del tratamiento; ante fracasos repetidos, buscar un déficit de inmunoglobulinas.',
      tx_farmacologico: 'La monoterapia de segunda línea rinde poco: albendazol menos de 20 %, nitazoxanida 9 de 18 y paromomicina menos de 50 %. Albendazol 400 mg cada 12 horas más metronidazol 250 mg cada 8 horas, ambos 7 días, curó a 9 de 10 frente a 2 de 10 con albendazol solo en un ensayo italiano, y a 79 % en una serie noruega. La quinacrina (mepacrina) es la única que en varios estudios curó casi a todos como monoterapia, en cursos de 5 a 7 días; queda como tercera línea por sus efectos adversos.',
      criterios_tips: 'Antes de la quinacrina, advertir de sus efectos neuropsiquiátricos raros pero graves, incluida la psicosis. En niños tratados 5 días fueron frecuentes, y pasajeros, el vómito, la náusea, la cefalea y la piel amarillenta.',
      algoritmo: [
        'Heces positivas más de 1 semana después del tratamiento',
        'Excluir reinfección, mala adherencia e inmunodeficiencia',
        'Albendazol más metronidazol durante 7 días',
        'Si falla: quinacrina, advirtiendo de sus efectos',
        'La paromomicina es otra opción, menos eficaz'
      ]
    },
    {
      nombre: 'Ascariasis',
      color: '#6b5a2e',
      definicion: 'Infección por Ascaris lumbricoides, el gusano redondo, uno de los geohelmintos. Se adquiere al ingerir huevos que maduraron unas 3 semanas en el suelo contaminado con heces; el adulto vive en el yeyuno.',
      fisiopatologia: 'Las larvas migran por el hígado y el pulmón antes de quedarse en el intestino. El gusano no se multiplica dentro del huésped: la carga solo aumenta con nuevas exposiciones, y la enfermedad depende de la intensidad de la infección.',
      epidemiologia: 'Unos 820 millones de infectados en el mundo. Los geohelmintos en conjunto infectan a casi 2000 millones de personas, una cuarta parte de la población, en más de 100 países, con el mayor número en África subsahariana, las Américas y Asia.',
      factores_riesgo: [
        'Pobreza y saneamiento inadecuado',
        'Clima cálido y tropical',
        'Edad menor de 5 años, para la obstrucción',
        'Carga alta de gusanos'
      ],
      clinica: 'Las infecciones leves suelen ser asintomáticas. Con muchos gusanos, obstrucción intestinal que puede requerir hospitalización y cirugía, sobre todo en menores de 5 años, y complicaciones biliares, rara vez mortales. Durante la migración de las larvas, asma y síndrome de Loeffler.',
      criterios_dx: 'Huevos de Ascaris en el examen de heces en quien vive en una zona endémica.',
      laboratorio: 'Examen de heces por Kato-Katz, que cuenta los huevos por gramo y estima así la carga de gusanos; solo por encima de 3200 huevos por gramo podría haber malabsorción.',
      tx_farmacologico: 'Albendazol 400 mg o mebendazol 500 mg en dosis única, la de los programas de la OMS: reducen los huevos 98,7 y 98,3 %. Ambos se toleran bien: más de 6500 administraciones sin efectos graves, y efectos menores y pasajeros en 9,7 y 6,3 %.',
      tx_intervencionista: 'Hospitalización y cirugía en la obstrucción intestinal grave.',
      criterios_tips: 'Embarazo: no se prescriben en el primer trimestre por la incertidumbre, aunque los datos de exposición inadvertida no muestran más anomalías congénitas.',
      algoritmo: [
        'Zona endémica con síntomas digestivos o respiratorios',
        'Huevos en el examen de heces',
        'Albendazol 400 mg o mebendazol 500 mg en dosis única',
        'Obstrucción o cuadro biliar: hospital y cirugía',
        'Saneamiento para cortar la reinfección'
      ]
    },
    {
      nombre: 'Uncinariasis y tricocefalosis',
      color: '#8a3a3a',
      definicion: 'Dos geohelmintos que causan anemia. Las uncinarias (Necator americanus y Ancylostoma duodenale) entran por la piel desde el suelo y se fijan a la mucosa del intestino delgado para alimentarse de sangre. El tricocéfalo (Trichuris trichiura) se adquiere al ingerir huevos y se incrusta en el epitelio del ciego.',
      fisiopatologia: 'Cada uncinaria hace perder de 0,03 a 0,26 mL de sangre al día, con anticoagulantes que mantienen el sangrado entre tomas; Necator más que Ancylostoma. Cada tricocéfalo, 0,005 mL al día, y la anemia ferropénica aparece con 800 gusanos o más. La coinfección de los dos agrava la anemia.',
      epidemiologia: 'Las uncinarias suman más de la mitad de los años de vida ajustados por discapacidad de los geohelmintos (3,2 millones) y están entre las cinco primeras causas de anemia en el mundo.',
      factores_riesgo: [
        'Contacto de la piel con suelo contaminado (uncinarias)',
        'Pobreza y saneamiento inadecuado',
        'Aporte de hierro insuficiente',
        'Carga alta de gusanos'
      ],
      clinica: 'Uncinariasis: anemia cuando el aporte de hierro no compensa la pérdida, y úlceras e inflamación de la mucosa. Tricocefalosis masiva: síndrome disentérico por Trichuris, con distensión abdominal, diarrea y disentería, anemia, palidez, retraso del crecimiento y prolapso rectal.',
      criterios_dx: 'Huevos en el examen de heces en quien vive en una zona endémica, con anemia ferropénica o disentería.',
      laboratorio: 'Examen de heces por Kato-Katz y biometría con anemia ferropénica. En la tricocefalosis, la pérdida de sangre en heces es de 0,8 a 8,6 mL al día, proporcional a la carga.',
      tx_farmacologico: 'Albendazol 400 mg o mebendazol 500 mg en dosis única. Contra las uncinarias, el albendazol reduce los huevos 89,8 % y el mebendazol 68,2 %; contra el tricocéfalo, 60,7 % y 69,0 %: es el que peor responde. El síndrome disentérico por Trichuris, con cargas masivas, necesita más de un curso.',
      criterios_tips: 'La OMS recomienda desparasitar a la embarazada después del primer trimestre donde la prevalencia de uncinaria o tricocéfalo es de 20 % o más y la anemia de 40 % o más (recomendación condicional, evidencia moderada).',
      algoritmo: [
        'Anemia ferropénica en una zona endémica',
        'Huevos en el examen de heces',
        'Albendazol en dosis única, mejor contra las uncinarias',
        'Tricocéfalo masivo: repetir el curso',
        'Saneamiento para evitar la reinfección'
      ]
    },
    {
      nombre: 'Estrongiloidiasis aguda y crónica',
      color: '#5a6b2e',
      definicion: 'Infección por Strongyloides stercoralis, un nematodo cuya larva filariforme penetra la piel desde el suelo. A diferencia de los otros geohelmintos, completa el ciclo dentro del huésped (autoinfección), y eso mantiene una infección crónica, a menudo subclínica, durante décadas.',
      fisiopatologia: 'La larva llega al pulmón, asciende con la tos, se deglute y madura en el intestino delgado. Parte de la descendencia reinfecta al mismo huésped sin salir de él (autoinfección): por eso la infección persiste décadas después de dejar la zona endémica, y por eso la inmunosupresión puede disparar la carga de parásitos.',
      epidemiologia: 'Más de 600 millones de infectados, con prevalencias de más de 70 % en comunidades de Perú, Kenia, Namibia y Papúa Nueva Guinea. En Estados Unidos y Europa la mayoría de los casos son importados (en Cataluña, 59 % de Sudamérica y el Caribe), aunque hay transmisión autóctona en zonas rurales.',
      factores_riesgo: [
        'Andar descalzo en zonas tropicales o subtropicales',
        'Infección por VIH o HTLV-1',
        'Hipogammaglobulinemia',
        'Alcoholismo y desnutrición',
        'Vivir en una institución'
      ],
      clinica: 'Aguda: larva currens, un cuadro parecido al síndrome de Loeffler, pirosis, dolor abdominal y diarrea. Crónica: a menudo asintomática y descubierta al estudiar una eosinofilia, que baja con los años; puede dar náusea, diarrea o estreñimiento, dolor abdominal, prurito anal, urticaria, y tos, disnea o broncoespasmo, incluida un asma recurrente que mejora con el tratamiento antiparasitario.',
      criterios_dx: 'Larvas en el examen de heces, el estándar, o serología positiva en quien estuvo expuesto. Sospecharla en toda eosinofilia inexplicada con un antecedente epidemiológico, aunque sea remoto.',
      laboratorio: 'Una muestra de heces encuentra larvas en 21 %; siete muestras de días distintos se acercan a 100 %, y el cultivo en agar y la técnica de Baermann aumentan el rendimiento. La serología tiene un valor predictivo negativo cercano a 100 % en inmigrantes, pero de 72 % en el viajero reciente, y puede cruzar con uncinarias, áscaris y filarias. En la forma aguda, las heces se positivizan a las 3 o 4 semanas y la serología suele ser negativa.',
      tx_farmacologico: 'Ivermectina, el tratamiento de elección, más eficaz que el albendazol para eliminar las larvas. Infección no complicada o serología positiva en el cribado: 200 µg/kg al día durante 2 días seguidos; en un ensayo, la dosis única fue tan eficaz como las múltiples, y algunos expertos repiten el curso a las 2 semanas.',
      criterios_tips: 'Evitar la ivermectina en la loiasis (Loa loa, de África occidental), porque se asocia a encefalopatía; el albendazol es la alternativa. Cribar, o tratar de forma empírica, a quien estuvo expuesto antes de corticoides o de un trasplante, o si tiene HTLV-1; en la neurocisticercosis que necesitará corticoides prolongados se sugiere cribado o ivermectina empírica (recomendación débil, evidencia baja).',
      algoritmo: [
        'Eosinofilia inexplicada o asma con antecedente de zona endémica',
        'Serología y varias muestras de heces',
        'Ivermectina 200 µg/kg durante 1 o 2 días',
        'Cribar antes de corticoides o de un trasplante',
        'Evitar la ivermectina si hay loiasis'
      ]
    },
    {
      nombre: 'Síndrome de hiperinfección por Strongyloides',
      color: '#8c2e2e',
      definicion: 'Aumento explosivo de la autoinfección y de la carga parasitaria en un portador crónico que se inmunodeprime: las larvas invaden los tejidos y arrastran bacterias intestinales a la sangre, el pulmón y las meninges.',
      fisiopatologia: 'La inmunosupresión dispara la autoinfección y la carga de larvas, que atraviesan la pared intestinal y arrastran consigo la flora entérica: de ahí las bacteriemias recurrentes y polimicrobianas, la neumonía y la meningitis por enterobacterias.',
      epidemiologia: 'Los corticoides son el desencadenante más común, con cursos de apenas 6 días y dosis de 20 mg de prednisona al día; se describió tras los corticoides de la neumonía por COVID-19. En el VIH hay relativamente pocos casos, la mayoría tras corticoides por neumonía por Pneumocystis.',
      factores_riesgo: [
        'Corticoides, aun en cursos cortos',
        'Rituximab, micofenolato, timoglobulina y quimioterapia',
        'Trasplante de órgano sólido o de progenitores hematopoyéticos',
        'Infección por HTLV-1',
        'Hipogammaglobulinemia (síndrome nefrótico, mieloma) y neoplasias hematológicas'
      ],
      clinica: 'Fiebre; bacteriemias por enterobacterias, a menudo recurrentes y polimicrobianas, y meningitis por flora entérica. Neumonía con tos, sibilancias, hemoptisis e insuficiencia respiratoria. Íleo. La eosinofilia suele faltar porque la mayoría recibe corticoides.',
      criterios_dx: 'Larvas abundantes en esputo, lavado broncoalveolar o gástrico, orina, sangre o biopsias, con serología positiva. Sospecharla ante bacteriemias inexplicadas por enterobacterias en un inmunodeprimido que estuvo expuesto.',
      laboratorio: 'Larvas en el esputo o el lavado broncoalveolar; hemocultivos con enterobacterias u hongos; eosinopenia en las fases tardías, y eosinofilia solo de vez en cuando al principio. La radiografía muestra infiltrados bilaterales.',
      tx_medico: 'Reducir la inmunosupresión y aplicar precauciones de contacto.',
      tx_farmacologico: 'Ivermectina 200 µg/kg al día durante al menos 2 semanas, idealmente hasta que no haya larvas en las heces. Si no se puede dar por boca o no se absorbe, la vía rectal ha funcionado, y la subcutánea, solo en preparados veterinarios, queda como último recurso. Se ha añadido albendazol 400 mg cada 12 horas con éxito.',
      criterios_uci: 'Insuficiencia respiratoria o hemoptisis, bacteriemia por enterobacterias y meningitis.',
      pronostico: 'Mortalidad de 85 a 100 % sin tratamiento: de ahí el valor de cribar y tratar antes de inmunodeprimir.',
      algoritmo: [
        'Inmunodeprimido con antecedente de zona endémica',
        'Bacteriemia por enterobacterias, neumonía o meningitis',
        'Buscar larvas en esputo, lavado o heces',
        'Ivermectina diaria hasta heces negativas, mínimo 14 días',
        'Reducir la inmunosupresión y aislar por contacto'
      ]
    },
    {
      nombre: 'Neurocisticercosis parenquimatosa: quistes viables y lesión única realzante',
      color: '#4e3a6b',
      definicion: 'Infección del parénquima cerebral por cisticercos, la larva de Taenia solium. Se adquiere al ingerir huevos que elimina un portador de la tenia, a menudo un conviviente; la teniasis intestinal, en cambio, viene de comer carne de cerdo mal cocida. Los quistes viables son lesiones quísticas; la lesión única realzante es un quiste en degeneración, la forma más leve.',
      fisiopatologia: 'El antiparasitario mata el quiste y desata una respuesta inflamatoria que puede empeorar los síntomas, de ahí el corticoide. La evolución y el tratamiento dependen de la localización, de la viabilidad del quiste y de la respuesta del huésped.',
      epidemiologia: 'Una causa mayor de convulsiones en el mundo: alrededor de 29 % de las convulsiones en las zonas endémicas (Latinoamérica, África subsahariana y partes de Asia) y cerca de 2 % de las que llegan a urgencias en Estados Unidos, donde se diagnostican más de 2000 casos al año, sobre todo en inmigrantes.',
      factores_riesgo: [
        'Haber vivido en una zona endémica, aun años o décadas antes',
        'Convivir con un portador de la tenia',
        'Comer carne de cerdo mal cocida, que causa la teniasis'
      ],
      clinica: 'Convulsiones focales, focales con generalización o generalizadas, y cefalea. La latencia entre la infección y los síntomas es de meses a décadas. Alrededor de 7 % de las lesiones únicas realzantes se presentan solo con cefalea.',
      criterios_dx: 'Historia, exploración y neuroimagen en todos, y la inmunoelectrotransferencia (EITB) como prueba confirmatoria (recomendación fuerte, evidencia moderada). Un escólex visible da el diagnóstico seguro. Los quistes miden de 5 a 20 mm; los de más de 20 mm, de bordes irregulares o con desviación de la línea media sugieren otra causa.',
      laboratorio: 'EITB en suero, más sensible que en LCR y pobre en la lesión única; evitar el ELISA con antígenos crudos (sensibilidad 41 % frente a 86 %). Antes de tratar: fondo de ojo (fuerte, moderada) y, si se prevén corticoides prolongados, cribado de tuberculosis latente y de Strongyloides o ivermectina empírica (ambas débiles, evidencia baja).',
      dx_diferencial: 'Tuberculoma, absceso cerebral, equinococosis, paragonimosis, metástasis, tumor primario, linfoma e histiocitosis. La fiebre, la sudoración nocturna, la pérdida de peso o las adenopatías hacen menos probable la neurocisticercosis.',
      tx_medico: 'Antiepiléptico en todos los que tienen convulsiones (fuerte, baja), elegido por disponibilidad, costo, interacciones y efectos adversos.',
      tx_farmacologico: 'Sin hipertensión intracraneal, antiparasitario en todo quiste viable (fuerte, moderada). Uno o dos quistes: albendazol 15 mg/kg/día en 2 dosis con comida, máximo 1200 mg al día, de 10 a 14 días (fuerte, alta). Más de dos: albendazol con praziquantel 50 mg/kg/día de 10 a 14 días (fuerte, moderada); con tres o más quistes, la combinación los resolvió en 68 % frente a 5 % con albendazol solo. Corticoide iniciado antes del antiparasitario en todos (fuerte, moderada); la dosis no está definida, y un ensayo sugiere que las dosis mayores son preferibles. Lesión única realzante: albendazol 1 a 2 semanas (débil, moderada) con corticoide antes (fuerte, moderada).',
      criterios_tips: 'Retirar el antiepiléptico tras 24 meses sin crisis si hubo pocas y el quiste se resolvió (débil, moderada); en la lesión única, tras 6 meses sin crisis y con la lesión resuelta si no hay factores de recurrencia (residuo quístico o calcificación, crisis intercurrentes o más de dos crisis). Retratar el quiste que persiste 6 meses después (débil, baja). Embarazo: diferir el antihelmíntico hasta después del parto (débil, baja). Niños: igual que el adulto, con dosis por peso.',
      seguimiento_ambulatorio: 'Resonancia al menos cada 6 meses hasta que se resuelva el componente quístico. Si el albendazol pasa de 14 días, vigilar hepatotoxicidad y leucopenia (fuerte, moderada): aminotransferasas altas hasta en 16 % y leucopenia hasta en 10 %, que rara vez obligan a suspender. La combinación con praziquantel no exige más vigilancia que el albendazol solo (fuerte, moderada).',
      pronostico: 'Tras retirar el antiepiléptico en la lesión única, 15,1 % volvió a convulsionar en un seguimiento de 24 a 125 meses.',
      algoritmo: [
        'Convulsión con antecedente de zona endémica',
        'Resonancia y TC sin contraste; EITB',
        'Fondo de ojo y descartar hipertensión intracraneal',
        'Corticoide y después albendazol, con praziquantel si hay más de 2 quistes',
        'Antiepiléptico y resonancia cada 6 meses'
      ]
    },
    {
      nombre: 'Neurocisticercosis calcificada',
      color: '#5a5a7a',
      definicion: 'Calcificaciones del parénquima cerebral que corresponden a cisticercos muertos: no contienen parásitos viables. Muchos de estos pacientes tienen epilepsia crónica.',
      fisiopatologia: 'Alrededor de las calcificaciones que son focos de crisis aparecen, en 30 a 50 % de las veces, episodios transitorios de edema perilesional, que parecen un proceso inmunitario: la activación de la microglía persiste alrededor del granuloma después de que el edema se resuelve. Se repiten a lo largo de décadas, y la retirada brusca de un corticoide puede desencadenarlos.',
      epidemiologia: 'Las calcificaciones son frecuentes en las poblaciones rurales de las zonas endémicas. En una población urbana de Lima con convulsiones y solo calcificaciones, la mitad de quienes volvían a convulsionar tenía edema perilesional.',
      clinica: 'Convulsiones o epilepsia crónica. Los episodios de edema perilesional se acompañan de crisis y regresan sin tratamiento en 3 a 6 semanas.',
      criterios_dx: 'Calcificaciones en la TC, que las ve mejor. Si hay convulsiones o hidrocefalia y la TC solo muestra calcificaciones, se sugiere resonancia para buscar otras lesiones (débil, baja). La EITB suele ser negativa con solo calcificaciones.',
      laboratorio: 'La EITB suele ser negativa. La resonancia con FLAIR muestra el edema perilesional, casi siempre con un realce marcado.',
      tx_farmacologico: 'Solo tratamiento sintomático, sin antiparasitario (fuerte, moderada), porque no hay parásitos viables. Antiepiléptico para las crisis; el corticoide no se usa de rutina en el edema perilesional aislado (débil, baja), y la evidencia no basta para saber si los corticoides u otros inmunosupresores, como el metotrexato, hacen más bien que daño en esos episodios.',
      tx_intervencionista: 'En la epilepsia refractaria, valorar la resección quirúrgica del foco (débil, baja).',
      algoritmo: [
        'Convulsión con calcificaciones en la TC',
        'Resonancia para buscar otras lesiones',
        'Antiepiléptico, sin antiparasitario',
        'Edema perilesional: regresa solo en 3 a 6 semanas',
        'Epilepsia refractaria: valorar la cirugía'
      ]
    },
    {
      nombre: 'Neurocisticercosis extraparenquimatosa: ventricular, subaracnoidea, espinal y ocular',
      color: '#3a2e6b',
      definicion: 'Cisticercos en los ventrículos, el espacio subaracnoideo (cisternas basales y cisuras de Silvio), la médula espinal o el ojo. Las formas ventricular y subaracnoidea tienen peor pronóstico que la parenquimatosa, y en las formas mixtas se trata la más grave.',
      fisiopatologia: 'El quiste ventricular obstruye el paso del LCR y causa hidrocefalia obstructiva; el subaracnoideo provoca aracnoiditis basal, con hidrocefalia comunicante, meningitis o infartos.',
      epidemiologia: 'Alrededor de 20 % de las neurocisticercosis se presentan con hipertensión intracraneal, sobre todo por hidrocefalia obstructiva. La forma subaracnoidea basal se asocia mucho a la afectación espinal asintomática.',
      clinica: 'Ventricular: hidrocefalia obstructiva. Subaracnoidea: hidrocefalia comunicante, meningitis, ictus o déficit focal. Espinal: radiculopatía o disfunción medular, con paraparesia o incontinencia. Ocular: quistes en la cámara anterior, el vítreo o bajo la retina, o en los músculos extraoculares.',
      criterios_dx: 'Resonancia con secuencias volumétricas 3D (FIESTA, CISS) para encontrar los quistes ventriculares y subaracnoideos en el paciente con hidrocefalia (fuerte, moderada), y resonancia de columna en toda forma subaracnoidea. La EITB en suero se acerca a 100 % de sensibilidad en estas formas.',
      laboratorio: 'EITB sérica. Los antígenos del parásito en suero o LCR se correlacionan con el número de quistes viables y ayudan a seguir los casos complejos, pero se consiguen poco.',
      tx_medico: 'Hidrocefalia no tratada o edema cerebral difuso: tratar primero la hipertensión intracraneal y no dar antiparasitario (fuerte, moderada). Corticoide para el edema perioperatorio; para estabilizar antes de la cirugía se ha usado dexametasona de 8 a 24 mg al día.',
      tx_farmacologico: 'Subaracnoidea: antiparasitario (fuerte, baja) hasta la resolución en la resonancia (débil, baja), a menudo más de un año, con corticoide en dosis altas iniciado antes (fuerte, moderada), por ejemplo dexametasona 0,2 mg/kg/día; metotrexato como ahorrador de corticoide (débil, baja), de 7,5 hasta 20 mg por semana. Espinal: corticoide si hay disfunción medular o junto al antiparasitario (fuerte, moderada). Tras una derivación, si el quiste ventricular no se pudo extirpar, antiparasitario con corticoide para reducir la falla de la válvula (débil, baja).',
      tx_intervencionista: 'Ventrículos laterales y tercero: extirpación por neuroendoscopia (fuerte, moderada), sin antiparasitario antes. Cuarto ventrículo: extirpación quirúrgica (fuerte, moderada). Quiste adherido: derivación (débil, baja). Hidrocefalia por la forma subaracnoidea: derivación además del tratamiento médico (fuerte, baja). Quiste intraocular: cirugía antes que antiparasitario (débil, baja).',
      criterios_uci: 'Hipertensión intracraneal por hidrocefalia o edema cerebral difuso.',
      pronostico: 'La derivación sin antiparasitario falló en alrededor de 60 %; con antiparasitario y corticoide las fallas fueron menos.',
      algoritmo: [
        'Hidrocefalia o hipertensión intracraneal',
        'Controlar la presión: derivación o extirpación',
        'Resonancia 3D y de columna',
        'Ventricular: neuroendoscopia; cuarto ventrículo: cirugía',
        'Subaracnoidea: antiparasitario prolongado con corticoide'
      ]
    },
    {
      nombre: 'Triquinosis',
      color: '#7a2e4e',
      definicion: 'Zoonosis por nematodos del género Trichinella que se adquiere al comer carne cruda o mal cocida con larvas enquistadas: cerdo de traspatio o no inspeccionado, jabalí, caballo o caza. Evoluciona en dos fases, intestinal y sistémica o muscular.',
      fisiopatologia: 'Las larvas liberadas en el intestino maduran y producen larvas recién nacidas que migran al músculo esquelético, donde convierten la fibra en una célula nodriza. La respuesta, primero Th1 y luego Th2 con IL-5, explica la eosinofilia; la degranulación de los mastocitos causa la fuga capilar y el edema facial o periorbitario.',
      epidemiologia: 'De 1986 a 2009 se notificaron 65 818 casos y 42 muertes en el mundo, 86 % en Europa. En las Américas hay pocos casos, salvo en Argentina y Chile; en Norteamérica los brotes vienen de la carne de caza. El cerdo industrial nunca se ha encontrado infectado: los brotes familiares nacen de la carne no inspeccionada.',
      factores_riesgo: [
        'Carne de cerdo de traspatio o no inspeccionada',
        'Jabalí y otra carne de caza',
        'Embutidos caseros, ahumados, secos o fermentados',
        'Haber compartido la carne de un brote'
      ],
      clinica: 'Síntomas de 1 a 4 semanas después de la comida; incubación de 7 a 30 días, más corta cuanto mayor la carga. Fase intestinal: malestar, cefalea, diarrea, náusea, vómito y dolor abdominal, con fiebre de 39 a 40 °C durante 8 a 10 días. Fase sistémica: la tríada de fiebre, edema periorbitario y mialgia, con conjuntivitis, exantema, petequias, hemorragias subungueales y dolor de los músculos oculares. Va de asintomática a grave, y la mayoría se resuelve en unos meses.',
      criterios_dx: 'Integrar el antecedente epidemiológico (la carne compartida en un brote), la clínica y el laboratorio, incluida la serología, como pide el Centro Europeo para el Control de Enfermedades. El esquema diagnóstico clasifica el caso de muy improbable a confirmado. La biopsia muscular es definitiva, pero invasiva y negativa al principio, y se reserva para los casos graves sin conclusión.',
      laboratorio: 'Leucocitosis con eosinofilia, CK, LDH, aminotransferasas y aldolasa elevadas e IgE total alta: inespecíficos. ELISA con antígeno ES L1 confirmado con Western blot; la seroconversión ocurre entre la segunda y la tercera semana, así que una serología temprana negativa se repite. Se aconsejan dos pruebas con antígenos distintos.',
      tx_farmacologico: 'Fiebre y cefalea iniciales: antipiréticos y antiinflamatorios. Con complicaciones sistémicas: albendazol 400 mg cada 12 horas de 8 a 14 días, o mebendazol 200 a 400 mg cada 8 horas durante 3 días y luego 400 a 500 mg cada 8 horas durante 10 días, con prednisona 30 a 60 mg al día de 10 a 15 días. Los antihelmínticos rinden sobre todo en los primeros 6 días tras la comida; las larvas ya enquistadas responden poco.',
      criterios_tips: 'Albendazol y mebendazol no se consideran seguros en el embarazo ni en menores de 2 años; en los mayores de 2 años, albendazol 5 mg/kg cada 12 horas de 10 a 15 días.',
      pronostico: 'La mayoría se resuelve en unos meses, sobre todo con tratamiento temprano. Algunos quedan con fatiga, mialgia, debilidad o molestias oculares durante años o décadas (triquinosis crónica o secuela de la aguda).',
      algoritmo: [
        'Fiebre, edema palpebral y mialgia con eosinofilia',
        'Preguntar por cerdo, jabalí o caza y por otros afectados',
        'Serología, que se repite si es temprana, y enzimas musculares',
        'Albendazol y prednisona si hay afectación sistémica',
        'Buscar a quienes comieron la misma carne'
      ]
    },
    {
      nombre: 'Triquinosis complicada: miocarditis, neumonía y encefalitis',
      color: '#8c2e5a',
      definicion: 'Complicaciones raras y potencialmente mortales de la fase sistémica de la triquinosis, que afectan el corazón, el pulmón o el sistema nervioso.',
      epidemiologia: 'Aparecen sobre todo en las infecciones graves o no tratadas y en los adultos mayores.',
      clinica: 'Corazón: miocarditis, dolor pericárdico y cambios en el electrocardiograma. Pulmón: disnea, sobre todo por invasión del diafragma y los músculos respiratorios, tos e infiltrados parcheados; neumonía y pleuritis tardías por sobreinfección bacteriana. Sistema nervioso: meningitis, encefalopatía, infartos corticales y lesiones focales con hemiparesia. Músculos oculares: dolor, diplopía o parálisis.',
      criterios_dx: 'Triquinosis probable o confirmada por el esquema diagnóstico, con signos cardiacos, respiratorios o neurológicos.',
      laboratorio: 'Electrocardiograma ante dolor torácico o disnea, radiografía de tórax con infiltrados parcheados, y las pruebas de la triquinosis: eosinofilia, enzimas musculares y serología.',
      tx_farmacologico: 'Antihelmíntico (albendazol o mebendazol) con prednisona 30 a 60 mg al día de 10 a 15 días, el esquema de toda triquinosis con complicaciones sistémicas. Faltan ensayos aleatorizados que fijen el esquema óptimo de la enfermedad sistémica.',
      criterios_uci: 'La miocarditis, la neumonía y la encefalitis son las complicaciones que ponen en riesgo la vida.',
      pronostico: 'Pueden quedar fatiga, mialgia y debilidad muscular persistentes, con IgG que no desaparece, alteraciones en el electromiograma e infiltrado inflamatorio en el músculo.',
      algoritmo: [
        'Triquinosis con dolor torácico, disnea o signos neurológicos',
        'Electrocardiograma, radiografía de tórax y valoración neurológica',
        'Albendazol más prednisona',
        'Vigilar la sobreinfección pulmonar tardía',
        'Seguir la fatiga y la debilidad muscular'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La mayoría se trata en casa. Se hospitalizan el absceso hepático que no responde o amenaza con romperse, la colitis amebiana fulminante, la hiperinfección por Strongyloides, la neurocisticercosis con hipertensión intracraneal y la triquinosis complicada.',
    parametros: [
      'Absceso hepático: respuesta clínica a los 5 a 7 días, tamaño y lóbulo',
      'Colitis amebiana: signos peritoneales, sangrado y distensión del colon',
      'Hiperinfección: hemocultivos, oxigenación y larvas en heces hasta que desaparezcan',
      'Neurocisticercosis: conciencia, crisis y signos de hipertensión intracraneal',
      'Albendazol de más de 14 días: aminotransferasas y leucocitos',
      'Triquinosis: electrocardiograma, enzimas musculares y oxigenación'
    ],
    criterios_uci_general: 'Colitis necrosante, perforación o megacolon tóxico; rotura de un absceso hepático; hiperinfección por Strongyloides con insuficiencia respiratoria o meningitis; neurocisticercosis con hidrocefalia o edema cerebral difuso; triquinosis con miocarditis, neumonía o encefalitis.',
    criterios_tips_general: 'Antes de corticoides prolongados o de un trasplante, cribar Strongyloides o dar ivermectina empírica a quien estuvo expuesto. Antes del antiparasitario de la neurocisticercosis, fondo de ojo y descartar hidrocefalia. No dar el metronidazol y la paromomicina a la vez.',
    criterios_trasplante_general: 'Giardiasis que no se cura: combinar albendazol y metronidazol, y después quinacrina. Absceso amebiano sin respuesta en 5 a 7 días: drenarlo. Quiste parenquimatoso que persiste a los 6 meses: retratarlo.',
    prevencion: 'Amibiasis y giardiasis: tratamiento del agua (filtración, cloración) e higiene de manos, y tratar a quien excreta quistes aunque no tenga síntomas. Geohelmintos: donde la prevalencia es de 20 % o más, la desparasitación periódica con albendazol o mebendazol en dosis única reduce la carga, pero no corta la reinfección; la solución duradera es el agua, el saneamiento y la higiene. Cisticercosis: si se adquirió en una zona no endémica, buscar al portador de la tenia entre los convivientes (débil, baja). Triquinosis: cocer la carne a 71 °C en el centro; salar, secar o ahumar no mata las larvas, y congelar sirve para el cerdo (20 días a -15 °C en piezas de menos de 15 cm) pero no para la carne de caza, cuyas especies resisten el frío.'
  }
};

export const compCites = {
  'Amibiasis intestinal: colonización y colitis': {
    definicion: [1, 2], fisiopatologia: [1], epidemiologia: [1, 2], factores_riesgo: [1, 2], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], criterios_tips: [1]
  },
  'Colitis amebiana fulminante, megacolon tóxico y ameboma': {
    definicion: [1], epidemiologia: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1]
  },
  'Absceso hepático amebiano': {
    definicion: [1, 2], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], dx_diferencial: [1], tx_farmacologico: [1], tx_intervencionista: [1], criterios_uci: [1]
  },
  'Giardiasis': {
    definicion: [2, 3], fisiopatologia: [2, 3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [2, 4], laboratorio: [2, 3], dx_diferencial: [2], tx_farmacologico: [3], criterios_tips: [2]
  },
  'Giardiasis refractaria al tratamiento': {
    definicion: [3], fisiopatologia: [3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], tx_farmacologico: [3], criterios_tips: [3]
  },
  'Ascariasis': {
    definicion: [4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], tx_farmacologico: [4], tx_intervencionista: [4], criterios_tips: [4]
  },
  'Uncinariasis y tricocefalosis': {
    definicion: [4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [4], criterios_dx: [4], laboratorio: [4], tx_farmacologico: [4], criterios_tips: [4]
  },
  'Estrongiloidiasis aguda y crónica': {
    definicion: [5], fisiopatologia: [5], epidemiologia: [5], factores_riesgo: [5], clinica: [5], criterios_dx: [5], laboratorio: [5], tx_farmacologico: [5], criterios_tips: [5, 6]
  },
  'Síndrome de hiperinfección por Strongyloides': {
    definicion: [5], fisiopatologia: [5], epidemiologia: [5], factores_riesgo: [5], clinica: [5], criterios_dx: [5], laboratorio: [5], tx_medico: [5], tx_farmacologico: [5], criterios_uci: [5], pronostico: [5]
  },
  'Neurocisticercosis parenquimatosa: quistes viables y lesión única realzante': {
    definicion: [6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], dx_diferencial: [6], tx_medico: [6], tx_farmacologico: [6], criterios_tips: [6], seguimiento_ambulatorio: [6], pronostico: [6]
  },
  'Neurocisticercosis calcificada': {
    definicion: [6], fisiopatologia: [6], epidemiologia: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], tx_farmacologico: [6], tx_intervencionista: [6]
  },
  'Neurocisticercosis extraparenquimatosa: ventricular, subaracnoidea, espinal y ocular': {
    definicion: [6], fisiopatologia: [6], epidemiologia: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], tx_medico: [6], tx_farmacologico: [6], tx_intervencionista: [6], criterios_uci: [6], pronostico: [6]
  },
  'Triquinosis': {
    definicion: [7], fisiopatologia: [7], epidemiologia: [7], factores_riesgo: [7], clinica: [7], criterios_dx: [7], laboratorio: [7], tx_farmacologico: [7], criterios_tips: [7], pronostico: [7]
  },
  'Triquinosis complicada: miocarditis, neumonía y encefalitis': {
    definicion: [7], epidemiologia: [7], clinica: [7], criterios_dx: [7], laboratorio: [7], tx_farmacologico: [7], criterios_uci: [7], pronostico: [7]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Diarrea de semanas sin fiebre ni sangre franca en un inmigrante', p: 'Colitis amebiana', desc: 'Antígeno o PCR en heces; metronidazol y luego paromomicina.' },
  { s: 'Fiebre y dolor intercostal derecho en un hombre joven que viajó a una zona endémica', p: 'Absceso hepático amebiano', desc: 'Ecografía y anticuerpos; drenar si mide más de 5 cm o está en el lóbulo izquierdo.' },
  { s: 'Colon dilatado en una colitis amebiana tratada con corticoides', p: 'Megacolon tóxico amebiano', desc: 'Cirugía temprana: los fármacos solos no bastan.' },
  { s: 'Diarrea con distensión tras un viaje a la India que no cede con metronidazol', p: 'Giardiasis refractaria', desc: 'Albendazol más metronidazol; después, quinacrina.' },
  { s: 'Anemia ferropénica en un campesino que anda descalzo', p: 'Uncinariasis', desc: 'Examen de heces; albendazol en dosis única.' },
  { s: 'Prolapso rectal y disentería en un niño con anemia', p: 'Síndrome disentérico por Trichuris', desc: 'Puede necesitar más de un curso de antihelmíntico.' },
  { s: 'Eosinofilia inexplicada en quien vivió en el trópico hace décadas', p: 'Estrongiloidiasis crónica', desc: 'Serología y heces seriadas; ivermectina.' },
  { s: 'Bacteriemia por enterobacterias y neumonía en un paciente con corticoides', p: 'Hiperinfección por Strongyloides', desc: 'Larvas en esputo; ivermectina diaria y reducir la inmunosupresión.' },
  { s: 'Primera convulsión en un adulto de zona endémica con un quiste que muestra escólex', p: 'Neurocisticercosis parenquimatosa', desc: 'Fondo de ojo, corticoide y albendazol.' },
  { s: 'Hidrocefalia con un quiste en el cuarto ventrículo', p: 'Neurocisticercosis ventricular', desc: 'Cirugía; ningún antiparasitario con la hidrocefalia sin tratar.' },
  { s: 'Fiebre, edema palpebral y mialgia en varios que comieron el mismo embutido casero', p: 'Triquinosis', desc: 'Eosinofilia, CK y serología; albendazol y prednisona.' }
];

export const escalaRefs = {
  'Neurocisticercosis: forma y tratamiento (calculadora disponible)': [6],
  'Triquinosis: esquema diagnóstico (calculadora disponible)': [7],
  'Strongyloides: cribado, tratamiento e hiperinfección (calculadora disponible)': [5, 6],
  'Amibiasis: tratamiento y drenaje del absceso (calculadora disponible)': [1],
  'Pruebas de la amibiasis: sensibilidad': [1],
  'Geohelmintos: daño y eficacia de la dosis única': [4],
  'Fases de la triquinosis': [7]
};

export const escalaCalc = {
  'Neurocisticercosis: forma y tratamiento (calculadora disponible)': 'neurocisticercosis',
  'Triquinosis: esquema diagnóstico (calculadora disponible)': 'triquinosis',
  'Strongyloides: cribado, tratamiento e hiperinfección (calculadora disponible)': 'strongyloides',
  'Amibiasis: tratamiento y drenaje del absceso (calculadora disponible)': 'amibiasis'
};

export const compGroups = [
  { title: 'Amibiasis', items: ['Amibiasis intestinal: colonización y colitis', 'Colitis amebiana fulminante, megacolon tóxico y ameboma', 'Absceso hepático amebiano'] },
  { title: 'Giardiasis', items: ['Giardiasis', 'Giardiasis refractaria al tratamiento'] },
  { title: 'Helmintos intestinales', items: ['Ascariasis', 'Uncinariasis y tricocefalosis', 'Estrongiloidiasis aguda y crónica', 'Síndrome de hiperinfección por Strongyloides'] },
  { title: 'Neurocisticercosis', items: ['Neurocisticercosis parenquimatosa: quistes viables y lesión única realzante', 'Neurocisticercosis calcificada', 'Neurocisticercosis extraparenquimatosa: ventricular, subaracnoidea, espinal y ocular'] },
  { title: 'Triquinosis', items: ['Triquinosis', 'Triquinosis complicada: miocarditis, neumonía y encefalitis'] }
];

export const complicacionesIntro = 'Catorce fichas en cinco grupos. Amibiasis: la intestinal, la colitis fulminante y el absceso hepático. Giardiasis: la habitual y la refractaria al tratamiento. Helmintos intestinales: la ascariasis, la uncinariasis con la tricocefalosis, la estrongiloidiasis y su hiperinfección. Neurocisticercosis: la parenquimatosa viable, la calcificada y la extraparenquimatosa. Triquinosis: la habitual y la complicada.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Cuándo cambiar de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Casi todas se sospechan por la exposición: agua o comida contaminadas con heces, suelo, carne mal cocida o haber vivido en una zona endémica, a veces décadas antes. La eosinofilia orienta a los helmintos, pero falta en la hiperinfección por Strongyloides, casi siempre desencadenada por corticoides. Los exámenes de heces fallan con frecuencia: repetirlos, o recurrir al antígeno, la PCR o la serología.';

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
  root: { title: 'PARASITOSIS INTESTINALES Y TISULARES', color: '#4f6b3a', target: 'definicion' },
  branches: [
    { title: 'Amibiasis', sub: 'Agua y comida con heces', color: '#7a5a2e', target: 'complicaciones', leaves: [
      { title: 'Colitis', sub: 'Metronidazol y luego paromomicina', color: '#7a5a2e', target: 'complicaciones' },
      { title: 'Absceso hepático', sub: 'Drenar si es grande o izquierdo', color: '#a0522d', target: 'complicaciones' }
    ] },
    { title: 'Giardiasis', sub: 'Intestino delgado', color: '#3d6b8a', target: 'complicaciones', leaves: [
      { title: 'Habitual', sub: 'Nitroimidazol o albendazol', color: '#3d6b8a', target: 'complicaciones' },
      { title: 'Refractaria', sub: 'Combinar; quinacrina', color: '#2e4e6b', target: 'complicaciones' }
    ] },
    { title: 'Helmintos intestinales', sub: 'El suelo contaminado', color: '#6b5a2e', target: 'clasificacion', leaves: [
      { title: 'Geohelmintos', sub: 'Albendazol en dosis única', color: '#6b5a2e', target: 'complicaciones' },
      { title: 'Strongyloides', sub: 'Ivermectina; cribar antes de inmunodeprimir', color: '#8c2e2e', target: 'complicaciones' }
    ] },
    { title: 'Neurocisticercosis', sub: 'Larva de Taenia solium', color: '#4e3a6b', target: 'clasificacion', leaves: [
      { title: 'Parenquimatosa', sub: 'Corticoide y albendazol', color: '#4e3a6b', target: 'complicaciones' },
      { title: 'Extraparenquimatosa', sub: 'Hidrocefalia: cirugía primero', color: '#3a2e6b', target: 'complicaciones' }
    ] },
    { title: 'Triquinosis', sub: 'Carne mal cocida', color: '#7a2e4e', target: 'clasificacion', leaves: [
      { title: 'Fase sistémica', sub: 'Fiebre, edema palpebral, mialgia', color: '#7a2e4e', target: 'complicaciones' },
      { title: 'Complicada', sub: 'Miocarditis, neumonía, encefalitis', color: '#8c2e5a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 2, 5, 6, 7], no_invasivos: [6, 7], imagen: [1, 5, 6] };
export const clasificacionCite = [1, 4, 5, 6, 7];
export const seguimientoCite = [1, 2, 4, 5, 6, 7];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
