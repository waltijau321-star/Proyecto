// topics/citomegalovirus-toxoplasmosis/content.js - Citomegalovirus y toxoplasmosis (módulo 135, Infectología,
// "Infecciones tropicales, zoonosis y parasitosis"); cubre los ítems del temario "Infección por citomegalovirus" y
// "Toxoplasmosis". Lo que ya tiene ficha completa en otros temas se remite con texto en lugar de repetirse: la
// enfermedad por CMV y la toxoplasmosis encefálica del VIH están en `vih-oportunistas`; el CMV del trasplante
// hematopoyético y la prevención de Toxoplasma en el alogénico, en `infecciones-neutropenico-trasplantado`. Este tema
// cubre lo que faltaba: el CMV del trasplante de órgano sólido, el CMV del embarazo y congénito, la toxoplasmosis del
// embarazo y congénita, la ocular y la del trasplante.
//
// Fuentes, leídas antes de escribir:
//   [1] Kotton 2025, cuarto consenso internacional de CMV en el trasplante de órgano sólido (Transplantation;
//       PMC12180710, CC BY-NC-ND 4.0, texto completo). Leídas las secciones de diagnóstico, prevención, tratamiento y
//       resistencia, con las tablas 1, 2, 3 y 5 y el flujograma de la figura 5. Excluye de forma expresa el trasplante
//       hematopoyético. Licencia sin derivadas: aquí se resume con palabras propias, no se copia. Pasajes literales:
//         - "For D+/R– kidney recipients, we recommend prophylaxis for 6 mo (strong, high)".
//         - "Antiviral treatment should be continued for a minimum of 2 wk, until clinical resolution of disease and
//           decrease in CMV DNAemia below the institutional, laboratory-specific, threshold (strong, moderate)".
//         - "We recommend maribavir as the principal alternative therapy in cases of resistance to either
//           ganciclovir or foscarnet (strong, high)".
//         - "We do not recommend reducing the dose of valganciclovir or ganciclovir based on leukopenia alone
//           (strong, moderate)".
//   [2] Griffiths y Reeves 2021, patogenia del CMV en el inmunodeprimido (Nat Rev Microbiol). Revisión de
//       fisiopatología, solo para `fisiopatologia`, `epidemiologia` y `pronostico`: no se usa para dosis ni conductas.
//   [3] Leruez-Ville 2024, consenso europeo ECCI del CMV congénito (Lancet Reg Health Eur; PMC10999471, texto
//       completo). Una corrección posterior cambia el nombre del grupo a "European congenital cytomegalovirus
//       initiative"; la cita conserva el título publicado. Pasaje literal: "We recommend the administration of oral
//       valacyclovir at a dose of 8 g/day in cases with maternal primary infection in the periconceptional period or
//       the first trimester of pregnancy, as early as possible after the diagnosis and until the result of the CMV PCR
//       in amniocentesis. Grade A".
//   [4] Peyron 2019, recomendaciones del grupo multidisciplinario francés de toxoplasmosis materna y congénita
//       (Pathogens; PMC6470622, CC BY 4.0, texto completo). Su notación de grados ("Appendix A1B") es ambigua y no se
//       reproduce. Pasajes literales: protocolo 2 "should be avoided before 14 weeks of gestation"; la amniocentesis
//       "should not be performed before 18 weeks of gestation (WG) nor less than 4 weeks after the estimated date of
//       maternal infection".
//   [5] Kalogeropoulos 2022, revisión de la toxoplasmosis ocular (Int Ophthalmol). Tabla 3 de dosis del adulto y
//       pasajes literales: los corticoides "are usually initiated 3 days after the start of antibiotic therapy and must
//       be suspended at least 10 days before the antimicrobial drugs"; sin antimicrobiano "can lead to legal blindness".
//   [6] Daher 2021, revisión general de las enfermedades por Toxoplasma (Pathogens; CC BY). Clínica del inmunocompetente
//       y del inmunodeprimido, cohorte estadounidense del trasplante y el tratamiento de primera línea:
//       "the recommended first-line therapy remains the synergistic combination of pyrimethamine ... and sulfadiazine".
//   [7] Robert-Gangneux 2018, toxoplasmosis en el trasplante en Europa 2010 a 2014 (Emerg Infect Dis; PMC6056100,
//       dominio público). Encuesta de prácticas más 87 casos; las duraciones de la profilaxis son propuesta de los
//       autores, no recomendación graduada: "cotrimoxazole should be given for >=6 months ... In SOT patients with
//       Toxoplasma mismatch (D+/R–), cotrimoxazole prophylaxis should be given for >=1 year".
//
// Conflictos declarados:
//   - Kalogeropoulos trae esquemas para la embarazada que no coinciden con Peyron; manda Peyron [4], que es la guía.
//   - Kotton da para la profilaxis secundaria "1-3 mo" en el texto y "8-12 wk" en las recomendaciones; se usa la
//     recomendación, 8 a 12 semanas.
//   - La duración del tratamiento de la recaída ocular: 4 a 6 semanas en Kalogeropoulos (adulto) y 3 meses en Peyron
//     (cohorte de toxoplasmosis congénita); las dos se dan con su contexto.
//   - El riesgo de transmisión de Toxoplasma por trimestre de Daher (25, 54 y 65%) no se usa: se usa la tabla de
//     Peyron por semana de gestación, que es la que decide la conducta.
//
// Límites declarados: no hay una guía abierta del tratamiento de la toxoplasmosis del trasplante (la revisión de Dunay
// 2018 en Clin Microbiol Rev no fue accesible), así que sus dosis remiten a la encefalitis del VIH; la toxoplasmosis
// aguda del inmunocompetente no tiene fuente de tratamiento y no tiene ficha propia; el CMV del inmunocompetente y del
// paciente crítico no tiene fuente de manejo. La dosis de maribavir no está en el consenso leído y no se da. La guía de
// oportunistas del VIH no se usó: el tema de VIH ya la usa para el CMV y la toxoplasmosis del VIH.

export const meta = {
  id: 'citomegalovirus-toxoplasmosis',
  titulo: 'Citomegalovirus y toxoplasmosis',
  subtitulo: 'Enfermedades Infecciosas',
  accent: '#3a6b5a'
};

export const definicionText = `<p style="margin:0 0 14px;">Dos infecciones que casi nunca dan síntomas en el sano y que importan por dos huéspedes: el <strong>inmunodeprimido</strong> y el <strong>feto</strong>. El <strong>citomegalovirus</strong> (CMV) infecta a cerca de 60% de la población de los países desarrollados y a más de 90% en muchos países en desarrollo, queda latente de por vida y, si la inmunidad celular falla, se replica y daña órganos: es la infección oportunista más frecuente y grave tras el trasplante de órgano sólido y la causa más frecuente de infección congénita. <strong>Toxoplasma gondii</strong> se adquiere por carne poco cocida o por alimentos y agua contaminados con heces de gato, es asintomático en más de 80% de los inmunocompetentes y queda en quistes en el cerebro y el músculo; atraviesa la placenta en la primoinfección del embarazo, se reactiva en el ojo y, en el trasplantado, puede llegar con el órgano o reactivarse y diseminarse.</p>
<p style="margin:0;">Este tema cubre el CMV del trasplante de órgano sólido y del embarazo, y la toxoplasmosis del embarazo, ocular y del trasplante. El CMV y la toxoplasmosis encefálica del VIH están en el tema de VIH e infecciones oportunistas; el CMV del trasplante hematopoyético, en el de infecciones en el paciente neutropénico y trasplantado.</p>`;

// Definición, comprobada en la fuente el 22 dic 2026: 2, p. 1 (60% y más de 90%, latencia), 1 (oportunista frecuente tras el trasplante de órgano sólido), 6, p. 1 y 2 (quistes, vías de contagio, transplacentaria) y 4 (asintomática en el embarazo).
export const definicionCite = [1, 2, 4, 6];
export const bibliografia = [
  'Kotton CN, Kumar D, Manuel O, Chou S, Hayden RT, Danziger-Isakov L, et al. The Fourth International Consensus Guidelines on the Management of Cytomegalovirus in Solid Organ Transplantation. Transplantation. 2025;109(7):1066-1110. doi:10.1097/TP.0000000000005374',
  'Griffiths P, Reeves M. Pathogenesis of human cytomegalovirus in the immunocompromised host. Nat Rev Microbiol. 2021;19(12):759-773. doi:10.1038/s41579-021-00582-z',
  'Leruez-Ville M, Chatzakis C, Lilleri D, Blazquez-Gamero D, Alarcon A, Bourgon N, et al. Consensus recommendation for prenatal, neonatal and postnatal management of congenital cytomegalovirus infection from the European congenital infection initiative (ECCI). Lancet Reg Health Eur. 2024;40:100892. doi:10.1016/j.lanepe.2024.100892',
  "Peyron F, L'ollivier C, Mandelbrot L, Wallon M, Piarroux R, Kieffer F, et al. Maternal and Congenital Toxoplasmosis: Diagnosis and Treatment Recommendations of a French Multidisciplinary Working Group. Pathogens. 2019;8(1):24. doi:10.3390/pathogens8010024",
  'Kalogeropoulos D, Sakkas H, Mohammed B, Vartholomatos G, Malamos K, Sreekantam S, et al. Ocular toxoplasmosis: a review of the current diagnostic and therapeutic approaches. Int Ophthalmol. 2022;42(1):295-321. doi:10.1007/s10792-021-01994-9',
  'Daher D, Shaghlil A, Sobh E, Hamie M, Hassan ME, Moumneh MB, et al. Comprehensive Overview of Toxoplasma gondii-Induced and Associated Diseases. Pathogens. 2021;10(11):1351. doi:10.3390/pathogens10111351',
  'Robert-Gangneux F, Meroni V, Dupont D, Botterel F, Garcia JMA, Brenier-Pinchart MP, et al. Toxoplasmosis in Transplant Recipients, Europe, 2010-2014. Emerg Infect Dis. 2018;24(8):1497-1504. doi:10.3201/eid2408.180045'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Lo que hace pensar en citomegalovirus',
      tituloB: 'Lo que hace pensar en toxoplasmosis',
      compensada: 'Un trasplantado de órgano sólido con fiebre, diarrea, dolor abdominal, hepatitis o neumonitis en los primeros meses o justo después de terminar la profilaxis, sobre todo si el donante era seropositivo y el receptor seronegativo, si recibió anticuerpos depletores de linfocitos o si se le trató un rechazo. La fiebre sola es tan frecuente tras el trasplante que no orienta. En la embarazada, fiebre moderada prolongada, un síndrome mononucleósico o transaminasas altas, o una ecografía fetal con hallazgos compatibles.',
      descompensada: 'Una embarazada seronegativa que se vuelve positiva, o una mujer con adenopatías cervicales posteriores, astenia y mialgias tras comer carne poco cocida. Un adulto joven con visión borrosa y moscas volantes por una retinocoroiditis focal con vitritis junto a una cicatriz antigua. Un trasplantado de corazón con donante seropositivo y receptor seronegativo, o un alogénico seropositivo, con fiebre, neumonitis, encefalitis o fallo multiorgánico tras suspender el cotrimoxazol.'
    },
    laboratorio: [
      { prueba: 'IgG de CMV del donante y del receptor', utilidad: 'Antes de todo trasplante de órgano sólido para asignar el riesgo (fuerte, alta). No se pide IgM (fuerte, baja). Se repite al trasplante si era negativa. Un resultado dudoso cuenta como positivo en el donante, y en el receptor lo coloca en el grupo de mayor riesgo.' },
      { prueba: 'PCR cuantitativa de CMV en plasma o sangre total', utilidad: 'Calibrada al estándar de la OMS y expresada en log UI/mL (fuerte, alta). Siempre la misma técnica y el mismo tipo de muestra. Solo son significativos los cambios de más de 0,5 log (3 veces), o de más de 0,7 log (5 veces) si la carga es menor de 3 log. Cada centro fija sus umbrales. No sirven el cultivo ni la PCR en orina, heces o saliva para el adulto trasplantado.' },
      { prueba: 'IgG, IgM y avidez de CMV en la embarazada', utilidad: 'IgM con IgG para diagnosticar la primoinfección; la IgM sola tiene un valor predictivo de 16,4% en el cribado, así que toda IgM positiva pide avidez. Avidez baja o intermedia confirmada en el primer trimestre: primoinfección reciente. Avidez alta: la excluye en el primer trimestre y en el periodo periconcepcional. IgG dudosa cuenta como negativa.' },
      { prueba: 'IgG e IgM de Toxoplasma en la embarazada', utilidad: 'IgG positiva con IgM negativa: infección anterior al embarazo. IgM sin IgG: confirmar, porque la IgM puede ser inespecífica. IgG e IgM positivas: avidez, cinética y un laboratorio especializado, porque la IgM puede durar años.' },
      { prueba: 'PCR de Toxoplasma', utilidad: 'En el líquido amniótico, sensibilidad de 92% y especificidad de 100%. En el trasplantado fue la herramienta más útil: positiva en 89% de los casos, en todos los cerebrales y en 90% de los pulmonares, frente a 32% de la serología. En el ojo, más sensible en el vítreo (97,5%) que en el humor acuoso (81,5%).' },
      { prueba: 'Genotipo de resistencia de CMV', utilidad: 'UL97 y UL54 en toda sospecha; UL56 si recibió letermovir. Se pide con una carga de más de 3 log (1000 UI/mL) para que la lectura sea fiable (fuerte, alta).' }
    ],
    no_invasivos: [
      { metodo: 'Fondo de ojo', interpretacion: 'La retinitis por CMV se diagnostica por su aspecto, hemorragias en los vasos retinianos con exudado, sin biopsia. La retinocoroiditis por Toxoplasma es una lesión necrosante focal con vitritis, casi siempre junto a una cicatriz pigmentada.', cutoff: 'Diagnóstico clínico' },
      { metodo: 'Amniocentesis con PCR', interpretacion: 'Toxoplasma: desde la semana 18 y al menos 4 semanas después de la infección materna. CMV: desde la semana 17 y al menos 8 semanas después. Una PCR negativa a tiempo tranquiliza en los dos casos.', cutoff: 'Riesgo de pérdida fetal menor de 0,1%' },
      { metodo: 'Coeficiente de Goldmann-Witmer', interpretacion: 'Compara la IgG específica frente a la total en el humor acuoso y el suero; sirve cuando la PCR ocular es negativa y la duda persiste.', cutoff: 'Producción intraocular de anticuerpos' }
    ],
    imagen: [
      { modalidad: 'Ecografía fetal seriada', hallazgos: 'Toxoplasma: mensual tras la infección materna y cada 2 semanas si la amniocentesis es positiva; la hidrocefalia es el hallazgo de peor pronóstico. CMV: ecografía y RM en el tercer trimestre si la infección fetal está confirmada.' },
      { modalidad: 'Biopsia del órgano con inmunohistoquímica', hallazgos: 'Diagnóstico de la enfermedad invasiva por CMV: cuerpos de inclusión intranucleares en "ojo de búho" o células infectadas teñidas. Endoscopia con biopsia en la enfermedad digestiva, que puede darse con ADNemia baja o indetectable en el receptor seropositivo.' },
      { modalidad: 'TC o RM de cráneo y TC de tórax en el trasplantado', hallazgos: 'La imagen apoyó el diagnóstico en 92% de las toxoplasmosis cerebrales y en 70% de las pulmonares del registro europeo. En el VIH con retinocoroiditis toxoplásmica, la neuroimagen descarta lesiones del sistema nervioso central.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'El CMV se clasifica por lo que se demuestra: infección es la replicación del virus, con o sin síntomas, y enfermedad es la infección con síntomas atribuibles, sea un síndrome por CMV o una enfermedad de órgano. El riesgo en el trasplante de órgano sólido lo fija la serología: donante positivo y receptor negativo es alto; receptor positivo, intermedio; ambos negativos, bajo. En el embarazo importa si la infección materna es primaria o no primaria y en qué trimestre ocurre. La toxoplasmosis se ordena por huésped: inmunocompetente, embarazada y feto, ojo, e inmunodeprimido.',
    escalas: [
      { nombre: 'Prevención del citomegalovirus por órgano y serología (calculadora disponible)', componentes: 'IgG de CMV del donante (D) y del receptor (R); órgano trasplantado; inmunosupresión intensa (anticuerpos depletores de linfocitos, desensibilización, tratamiento del rechazo); inhibidor de mTOR en el riñón.', formula: 'D+/R−, riesgo alto: riñón 6 meses de valganciclovir o ganciclovir, o letermovir 6 meses, o terapia anticipada; hígado 3 a 6 meses o anticipada; páncreas y corazón 3 a 6 meses; pulmón 12 meses; intestino y tejido compuesto al menos 6 meses; islotes 3 meses. R+, riesgo intermedio: 3 meses o anticipada en riñón, hígado, páncreas, islotes y corazón; pulmón 6 a 12 meses; intestino y tejido compuesto 3 a 6 meses. D−/R−, riesgo bajo: vigilancia clínica.', interpretacion: 'Si hay un intervalo, la duración depende de la intensidad de la inmunosupresión. Terapia anticipada: PCR semanal 12 a 16 semanas, con un umbral más bajo en D+/R−. Riesgo alto al terminar la profilaxis: PCR semanal 8 a 12 semanas. Con letermovir, D−/R− o terapia anticipada, profilaxis contra herpes simple y varicela-zóster.' },
      { nombre: 'Ganciclovir, valganciclovir y valaciclovir según la depuración de creatinina (calculadora disponible)', componentes: 'Depuración de creatinina por Cockcroft-Gault en mL/min; fármaco; tratamiento o prevención; peso para el ganciclovir intravenoso; hemodiálisis.', formula: 'Ganciclovir intravenoso, tratamiento: 5 mg/kg c/12 h con 70 o más; 2,5 mg/kg c/12 h de 50 a 69; 2,5 mg/kg c/24 h de 25 a 49; 1,25 mg/kg c/24 h de 10 a 24; 1,25 mg/kg 3 veces por semana tras la hemodiálisis con menos de 10. Valganciclovir, tratamiento: 900 mg c/12 h con 60 o más; 450 mg c/12 h de 40 a 59; 450 mg c/24 h de 25 a 39; 450 mg c/48 h de 10 a 24; 200 mg 3 veces por semana tras la hemodiálisis. La dosis de prevención es la mitad.', interpretacion: 'Se ajusta solo por la función renal, nunca por la leucopenia sola. En hemodiálisis el valganciclovir va en solución oral, porque las tabletas no se parten. El valaciclovir a dosis alta solo sirve como profilaxis en el trasplante renal: 2 g c/6 h con más de 75 mL/min.' },
      { nombre: 'Toxoplasmosis materna: tratamiento según el trimestre y la amniocentesis (calculadora disponible)', componentes: 'Momento de la infección materna (antes de la concepción, periconcepcional o semana de gestación); resultado de la PCR del líquido amniótico; tolerancia al tratamiento.', formula: 'Primer trimestre: espiramicina hasta la amniocentesis. Segundo: espiramicina o pirimetamina con sulfadiazina y ácido folínico. Tercero: pirimetamina con sulfadiazina y ácido folínico. PCR negativa: espiramicina hasta el parto. PCR positiva: pirimetamina con sulfadiazina y ácido folínico.', interpretacion: 'La pirimetamina se evita antes de la semana 14. La amniocentesis, desde la semana 18 y al menos 4 semanas después de la infección. Infección antes de la concepción: sin riesgo fetal. Sin amniocentesis en el tercer trimestre: pirimetamina con sulfadiazina, porque el riesgo es alto.' },
      { nombre: 'Serología de CMV en el embarazo: IgG, IgM y avidez', componentes: 'IgG e IgM de CMV; avidez de la IgG; semana de gestación.', formula: 'IgG negativa o dudosa: seronegativa, repetir cada 4 semanas hasta las semanas 14 a 16. IgG positiva con IgM negativa: infección pasada. IgM positiva con IgG positiva: avidez; alta excluye la primoinfección del primer trimestre; baja o intermedia confirmada indica primoinfección reciente. IgM aislada: PCR en sangre total.', interpretacion: 'La mujer seropositiva antes del embarazo no se estudia. Primoinfección periconcepcional o del primer trimestre: valaciclovir 8 g al día hasta la amniocentesis. Después de la semana 16 no se pide serología salvo hallazgos ecográficos.' },
      { nombre: 'Citomegalovirus refractario y resistente: definiciones y umbrales', componentes: 'Exposición acumulada al antiviral; respuesta de la carga viral tras 2 semanas de dosis adecuada; evolución clínica; carga viral.', formula: 'Refractario: descenso de 1 log o menos tras 2 semanas o más de tratamiento bien dosificado, o enfermedad nueva o que empeora. Sospecha de resistencia: refractario con 4 semanas o más de exposición acumulada; la del ganciclovir rara vez aparece antes de 6 semanas.', interpretacion: 'Genotipo con más de 3 log (1000 UI/mL). Resistencia al ganciclovir o al foscarnet: maribavir. Paciente grave con 4,7 log (50 000 UI/mL) o más: foscarnet. Maribavir y ganciclovir juntos son antagónicos.' },
      { nombre: 'Probabilidad de infección fetal por Toxoplasma según la semana de la infección materna', componentes: 'Semana de gestación en la infección materna y resultado de la PCR del líquido amniótico.', formula: 'Antes de la prueba: 2,2% a las 6 semanas, 23% a las 18 y 56% a las 30. Con PCR positiva: 64%, 95,4% y 98,2%. Con PCR negativa: 1%, 10% y 22,6%.', interpretacion: 'El riesgo de infección sube con la edad gestacional y el de una toxoplasmosis congénita grave baja. Con tratamiento, 79% de los recién nacidos no se infecta y los defectos congénitos son menos de 1%.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Prevención del citomegalovirus en el trasplante de órgano sólido',
      color: '#3a6b5a',
      definicion: 'Estrategias para que el receptor de un órgano sólido no llegue a la infección ni a la enfermedad por CMV. La profilaxis universal da un antiviral a todos los receptores en riesgo desde los primeros 10 días y durante un periodo fijo, casi siempre de 3 a 12 meses. La terapia anticipada vigila la carga viral cada semana y trata cuando supera un umbral. La vigilancia tras la profilaxis combina las dos.',
      fisiopatologia: 'El CMV queda latente en las células CD34+ y mieloides, y su reactivación celular ocurre de forma continua, frenada por la respuesta inmune: la inmunosupresión suelta el freno más que disparar la reactivación. En las horas siguientes al trasplante el virus se reactiva desde el órgano donado; si la respuesta local no lo controla, pasa a la sangre y se disemina. El receptor seronegativo que recibe un órgano seropositivo no tiene inmunidad previa, y por eso es el grupo de mayor riesgo.',
      epidemiologia: 'Es una de las infecciones oportunistas más frecuentes del trasplante de órgano sólido. Con 3 meses de profilaxis, 18% de los D+/R− hizo enfermedad tardía al año. En el riñón D+/R−, 200 días de profilaxis bajaron la enfermedad a 16,1%, frente a 36,8% con 100 días. En el pulmón D+/R−, la enfermedad tardía llega a casi 50% con 6 meses de profilaxis.',
      factores_riesgo: [
        'Donante seropositivo y receptor seronegativo',
        'Trasplante de pulmón, intestino o tejido compuesto',
        'Anticuerpos depletores de linfocitos o desensibilización',
        'Tratamiento del rechazo',
        'Profilaxis corta',
        'Hipogammaglobulinemia con IgG menor de 400 mg/dL'
      ],
      clinica: 'Sin prevención, la infección aparece en los primeros meses. La profilaxis hace rara la ADNemia temprana, pero desplaza el riesgo a después de suspenderla: la enfermedad tardía es frecuente con la profilaxis y rara con la terapia anticipada, que en cambio tiene ADNemia temprana frecuente.',
      criterios_dx: 'El riesgo se asigna antes del trasplante con la IgG de CMV del donante y del receptor (fuerte, alta): D+/R− alto; receptor positivo, intermedio, salvo en el intestino y el tejido compuesto, donde es alto; D−/R− bajo. Un resultado dudoso cuenta como positivo en el donante, y en el receptor lo asigna al grupo de mayor riesgo (fuerte, baja).',
      laboratorio: 'IgG de CMV del donante y del receptor; no se pide IgM (fuerte, baja), y la del receptor se repite al trasplante si era negativa. Con profilaxis bien dosificada no se vigila la carga viral de rutina (fuerte, moderada). Con terapia anticipada, PCR cuantitativa calibrada al estándar de la OMS al menos semanal durante 12 a 16 semanas (fuerte, moderada), con el mismo tipo de muestra y la misma técnica; el umbral para tratar es más bajo en D+/R− (fuerte, moderada) y lo fija cada centro.',
      tx_farmacologico: 'Profilaxis con valganciclovir 900 mg al día o ganciclovir intravenoso 5 mg/kg al día, ajustados a la depuración. D+/R−: riñón 6 meses (fuerte, alta), o letermovir 6 meses, que no fue inferior; hígado, corazón y páncreas de 3 a 6 meses; pulmón 12 meses (fuerte, moderada); intestino y tejido compuesto al menos 6 meses. Receptor positivo: 3 meses en riñón, hígado, páncreas, islotes y corazón; pulmón de 6 a 12 meses (fuerte, moderada). Terapia anticipada: al superar el umbral, valganciclovir 900 mg c/12 h (fuerte, alta) durante al menos 2 semanas y hasta que se resuelva la ADNemia. No se recomienda la dosis baja de valganciclovir (débil, baja).',
      tx_medico: 'Hemoderivados leucorreducidos o seronegativos para CMV, sobre todo en D−/R− (fuerte, moderada). Los inhibidores de mTOR reducen el CMV: en un ensayo, 3,6% con everolimus frente a 13,3% con micofenolato; en el riñón R+ con mTOR basta la terapia anticipada o la vigilancia clínica.',
      criterios_tips: 'En el hígado y el riñón, con inmunosupresión intensa o VIH, se prefiere la profilaxis (débil, moderada); en el corazón y el pulmón, la profilaxis sobre la terapia anticipada (débil, baja). Si no tolera el valganciclovir, pasar a terapia anticipada o a letermovir (débil, baja). El letermovir se da a mitad de dosis con ciclosporina, altera los niveles de tacrolimus y no protege contra herpes simple ni varicela-zóster: se añade aciclovir. El valaciclovir a dosis alta es una alternativa solo en el riñón.',
      criterios_trasplante: 'Vigilancia tras la profilaxis en quien tiene más riesgo de enfermedad tardía (débil, baja): PCR semanal durante 8 a 12 semanas; cada 2 o 4 semanas puede no bastar. D−/R−, letermovir o terapia anticipada: profilaxis contra herpes simple y varicela-zóster con aciclovir, famciclovir o valaciclovir (fuerte, alta).',
      seguimiento_ambulatorio: 'Donde hay pruebas de inmunidad celular contra CMV: en el riñón R+, una prueba positiva permite suspender la profilaxis (fuerte, moderada con anticuerpos depletores; débil, muy baja sin ellos), y el mejor momento es hacia el día 15. No se usan de rutina en D+/R− (débil, baja), porque la mayoría no la positiviza.',
      pronostico: 'Las dos estrategias previenen la enfermedad con eficacia parecida: en el hígado, los metaanálisis no muestran diferencias en mortalidad, pérdida del injerto ni rechazo, y un metaanálisis Cochrane de terapia anticipada frente a profilaxis tampoco las encontró en rechazo ni en supervivencia del injerto o del paciente.',
      algoritmo: [
        'IgG de CMV del donante y del receptor',
        'Riesgo: D+/R− alto, R+ intermedio, D−/R− bajo',
        'Profilaxis o terapia anticipada según órgano y centro',
        'Profilaxis por órgano; anticipada con PCR semanal 12 a 16 semanas',
        'Riesgo alto: PCR semanal 8 a 12 semanas al terminar'
      ]
    },
    {
      nombre: 'Enfermedad por citomegalovirus en el trasplante de órgano sólido',
      color: '#8c3a34',
      definicion: 'Infección por CMV es la replicación demostrada del virus en cualquier líquido o tejido, con o sin síntomas. Enfermedad es la infección con síntomas atribuibles, y comprende la enfermedad de órgano y el síndrome por CMV. Se habla de ADNemia, no de viremia, porque la PCR detecta ADN aunque no sea virus que se replica.',
      fisiopatologia: 'La enfermedad depende de la carga viral de forma no lineal: es rara hasta que la carga es alta. Se produce por lisis directa (retina, hígado, tubo digestivo) y por inmunopatología, como en la neumonitis. Los corticoides para tratar el rechazo bajan la carga viral necesaria para causar enfermedad. El CMV tiene además efectos indirectos: la profilaxis con ganciclovir redujo la aterosclerosis acelerada en el trasplante cardiaco D+R−, y el valaciclovir a dosis alta redujo el rechazo agudo en el renal D+R−.',
      epidemiologia: 'La retinitis supone 85% de la enfermedad de órgano en el VIH y solo 1% en el trasplante. Tras tratar una ADNemia, 30 a 75% tiene un segundo episodio de replicación.',
      factores_riesgo: [
        'Donante seropositivo y receptor seronegativo',
        'Profilaxis corta o suspendida',
        'Inmunosupresión intensa',
        'Rechazo y su tratamiento con corticoides',
        'Hipogammaglobulinemia con IgG menor de 400 mg/dL'
      ],
      clinica: 'Enfermedad de órgano: neumonitis, hepatitis, esofagitis, gastritis o colitis, y con menos frecuencia nefritis o pancreatitis. La retinitis se manifiesta con pérdida de visión o moscas volantes, o se descubre en la exploración sin síntomas. La fiebre es tan frecuente tras el trasplante que no orienta por sí sola.',
      criterios_dx: 'La enfermedad invasiva se diagnostica con histología e inmunohistoquímica (fuerte, moderada): cuerpos de inclusión en "ojo de búho" o células infectadas teñidas, con síntomas en el órgano. La retinitis se acepta por su aspecto en el fondo de ojo. La PCR cuantitativa calibrada al estándar de la OMS es el método de diagnóstico y de seguimiento (fuerte, alta), pero la enfermedad digestiva del receptor seropositivo puede darse con ADNemia baja o indetectable.',
      laboratorio: 'PCR cuantitativa en plasma o sangre total, informada en log UI/mL, sin cambiar de técnica ni de muestra (fuerte, alta). No se recomiendan el cultivo viral de sangre, orina, heces o secreciones (fuerte, alta) ni la PCR en orina, heces o saliva (fuerte, baja). En un estudio, 4 log en plasma tuvo un valor predictivo positivo de 68% para la enfermedad digestiva. En el lavado broncoalveolar del trasplante pulmonar la PCR es más sensible que en plasma: mediana de 4,5 log en la neumonía frente a 3,1 log sin ella.',
      complementarios: 'Endoscopia con biopsia si se sospecha enfermedad digestiva; lavado broncoalveolar en la neumonitis; valoración oftalmológica en la retinitis, donde la PCR del vítreo puede confirmarla y la ADNemia rara vez la predice.',
      dx_diferencial: 'Retinitis necrosante por herpes simple, varicela-zóster o Toxoplasma.',
      tx_farmacologico: 'Primera línea con función renal normal: valganciclovir 900 mg c/12 h o ganciclovir intravenoso 5 mg/kg c/12 h (fuerte, moderada). Valganciclovir en la enfermedad leve a moderada que tolera la vía oral (fuerte, moderada); ganciclovir intravenoso en la grave o que pone en riesgo la vida (fuerte, baja), y paso a valganciclovir al mejorar. Dosis ajustada a la depuración por Cockcroft-Gault. No se tratan con ganciclovir oral, aciclovir ni valaciclovir (fuerte, moderada), ni con letermovir solo. Duración: al menos 2 semanas, hasta la curación clínica y una ADNemia por debajo del umbral del laboratorio (fuerte, moderada). Si no tolera el ganciclovir: maribavir o foscarnet (fuerte, baja).',
      tx_medico: 'Reducir la inmunosupresión si no hay rechazo y la enfermedad es grave, la respuesta es mala, la carga es alta o hay citopenia (débil, muy baja). Leucopenia: mantener el antiviral, usar factor estimulante de colonias y ajustar otros mielosupresores; no reducir la dosis por la leucopenia sola (fuerte, moderada). Inmunoglobulina intravenosa o específica contra CMV solo si es grave, refractaria, no tolera los antivirales o la IgG es menor de 400 mg/dL, sobre todo en los torácicos (débil, baja).',
      criterios_uci: 'Enfermedad grave o que pone en riesgo la vida: ganciclovir intravenoso, reducción de la inmunosupresión y valorar la inmunoglobulina coadyuvante.',
      criterios_tips: 'No cambiar de antiviral en las 2 primeras semanas si el paciente mejora aunque la ADNemia no baje o suba (fuerte, moderada): suele subir la primera semana. La dosis solo se reduce por la función renal, porque una dosis baja se asocia a fracaso y resistencia (fuerte, baja). La enfermedad digestiva invasiva, la neumonitis del trasplante pulmonar y la enfermedad del sistema nervioso central o de la retina pueden necesitar más tiempo.',
      criterios_trasplante: 'La profilaxis secundaria no es de rutina (débil, baja). Se considera en el riesgo alto: inmunosupresión intensa, linfocitos bajos, inmunidad celular baja, recaídas repetidas o imposibilidad de vigilar la carga (débil, baja), y suele durar 8 a 12 semanas. En el riñón R+ se puede cambiar el micofenolato por un inhibidor de mTOR y bajar el anticalcineurínico.',
      seguimiento_hospitalario: 'PCR semanal durante el tratamiento con una técnica calibrada a la OMS (fuerte, alta). Función renal frecuente con la depuración no normalizada (fuerte, moderada). Los niveles de ganciclovir no se miden de rutina (débil, baja), pero pueden servir en diálisis, función renal inestable o baja, fibrosis quística o mala absorción.',
      pronostico: 'En un estudio, una ADNemia de más de 3,1 log (2000 UI/mL) predijo la pérdida del injerto mejor que el método de prevención. Los efectos indirectos del CMV pueden pesar más que la enfermedad de órgano.',
      algoritmo: [
        'Trasplantado con síntomas o ADNemia sobre el umbral',
        'PCR cuantitativa; biopsia si se sospecha enfermedad invasiva',
        'Leve a moderada: valganciclovir; grave: ganciclovir IV',
        'PCR semanal; no cambiar en 2 semanas si mejora',
        'Suspender tras 2 semanas, curación y ADNemia bajo el umbral'
      ]
    },
    {
      nombre: 'Citomegalovirus refractario y resistente',
      color: '#6b3d5c',
      definicion: 'Resistencia es una alteración genética del virus que reduce su sensibilidad a uno o más antivirales. Refractaria es la infección cuya carga viral persiste o sube, o cuyos síntomas no mejoran o progresan, tras 2 semanas o más de tratamiento bien dosificado; en el flujograma de la guía, un descenso de 1 log o menos tras 2 semanas, o una enfermedad nueva o que empeora.',
      fisiopatologia: 'Con ganciclovir aparecen primero, en cerca de 90%, mutaciones de la cinasa UL97, que impiden la fosforilación del fármaco. Las de la polimerasa UL54 suelen llegar después, suben la resistencia al ganciclovir y pueden dar resistencia cruzada al cidofovir y al foscarnet. La resistencia al letermovir está en UL56. Algunas mutaciones de UL97 seleccionadas por el ganciclovir dan también resistencia al maribavir.',
      epidemiologia: 'Sin factores del huésped ni cargas altas, la resistencia al ganciclovir suele tardar más de 6 semanas de exposición acumulada, con una mediana de 5 meses en una serie; la del maribavir apareció a una mediana de 8 semanas. Refractario no es fracaso: con valganciclovir, 45% erradicó el virus a los 21 días y 67% a los 49, y en otro ensayo 83% respondió a las 8 semanas aunque fuera "refractario" a las 2.',
      factores_riesgo: [
        'Exposición antiviral acumulada de 4 semanas o más',
        'Dosis insuficientes o mala absorción',
        'Carga viral alta',
        'Inmunosupresión intensa',
        'Rebote de la carga durante el maribavir'
      ],
      clinica: 'Carga viral que no baja o sube tras 2 semanas de dosis correctas, o enfermedad de órgano nueva o que empeora. Un rebote de la carga durante el maribavir sugiere resistencia emergente.',
      criterios_dx: 'Sospechar resistencia si hay una respuesta refractaria tras al menos 2 semanas de dosis óptima y una exposición acumulada de 4 semanas o más (fuerte, moderada). Se confirma con un genotipo (fuerte, alta), en muestras de más de 3 log (1000 UI/mL) para que la lectura sea fiable (fuerte, alta).',
      laboratorio: 'Genotipo de UL97 (codones 335 a 665) y UL54 (codones 290 a 1000), y de UL56 si recibió letermovir. El fenotipo inferido de cada mutación estima el nivel de resistencia y lo que queda de utilidad al fármaco (fuerte, alta). Repetir el genotipo al retratar, porque las mutaciones seleccionadas pueden desaparecer semanas o meses después de suspender el fármaco.',
      tx_farmacologico: 'Optimizar la inmunosupresión y la dosis (fuerte, baja). Refractaria sin resistencia: seguir el tratamiento actual o cambiar a otro aprobado según la carga, la enfermedad, los efectos adversos y el costo (fuerte, moderada). Resistencia al ganciclovir o al foscarnet: maribavir como alternativa principal (fuerte, alta). Paciente grave con carga alta y resistencia sospechada o probada: foscarnet de inicio (débil, baja). Maribavir y ganciclovir juntos son antagónicos y no se combinan; el letermovir no tiene ensayos como tratamiento.',
      tx_medico: 'Reducir la inmunosupresión en lo posible. La inmunoglobulina específica contra CMV y las células T específicas pueden mejorar las defensas, con evidencia débil.',
      criterios_uci: 'Paciente grave con 4,7 log (50 000 UI/mL) o más: foscarnet, salvo disfunción renal o intolerancia metabólica.',
      criterios_tips: 'El maribavir funciona mejor con cargas bajas: respondió 67% con menos de 3,7 log (5000 UI/mL) y 30% con más de 4,7 log. Se evita en la enfermedad del sistema nervioso central y en la retinitis, y no se usa si hay mutaciones de resistencia a él. Puede servir para seguir tras la respuesta al foscarnet, con menos de 3,7 log. No retirar antes de tiempo una primera línea que el paciente tolera.',
      pronostico: 'En el ensayo del maribavir en receptores de órgano sólido o de progenitores hematopoyéticos con CMV refractario, la carga se negativizó a las 8 semanas en 56% con maribavir y en 24% con el tratamiento estándar; con resistencia basal, 63% frente a 20%. La resistencia emergente al maribavir es una causa principal de su fracaso, y suele resolverse volviendo al tratamiento estándar.',
      algoritmo: [
        'Carga que no baja 1 log a las 2 semanas o enfermedad que empeora',
        'Revisar dosis, absorción e inmunosupresión',
        '4 semanas o más de exposición: genotipo con más de 3 log',
        'Resistencia al ganciclovir: maribavir',
        'Grave con carga alta: foscarnet'
      ]
    },
    {
      nombre: 'Citomegalovirus en el embarazo y congénito',
      color: '#8a6a1f',
      definicion: 'Infección materna por CMV durante el embarazo, primaria (en la mujer seronegativa) o no primaria (reactivación o reinfección en la seropositiva), y su transmisión al feto: el CMV congénito. Su prevalencia mundial es de 0,64% de los nacimientos, y 17 a 20% de los niños infectados tiene secuelas permanentes.',
      fisiopatologia: 'El CMV es la causa más frecuente de infección congénita. Los niños pequeños infectados excretan el virus en la orina y la saliva durante mucho tiempo, y el contacto con ellos es el principal factor de riesgo de la primoinfección materna. Las secuelas graves se limitan a la infección del primer trimestre.',
      epidemiologia: 'La primoinfección materna ocurre en 1 a 2% de los embarazos, con una transmisión vertical de 32%. La seropositiva excreta virus en 21,5%, con una transmisión probablemente menor de 3,5%. El riesgo de secuelas a largo plazo es de 23% si la primoinfección ocurre en el primer trimestre, frente a 0,1% en el segundo y 0% en el tercero.',
      factores_riesgo: [
        'Seronegatividad para CMV',
        'Contacto con niños pequeños',
        'Primoinfección en el primer trimestre o periconcepcional'
      ],
      clinica: 'La mayoría no tiene síntomas. Hacen pensar en ella la fiebre moderada prolongada, un síndrome mononucleósico, las transaminasas altas o una ecografía fetal con hallazgos compatibles.',
      criterios_dx: 'Primoinfección con IgG e IgM (grado B) y avidez de la IgG si las dos son positivas (grado B): una avidez baja o intermedia confirmada con una segunda prueba indica primoinfección reciente; una alta la excluye en el primer trimestre. Una IgG dudosa cuenta como negativa. Infección fetal: PCR del líquido amniótico desde la semana 17 y al menos 8 semanas después de la infección materna (grado B). Neonato: PCR en orina o saliva en las 3 primeras semanas.',
      laboratorio: 'Serología en el primer trimestre lo antes posible, y en la seronegativa cada 4 semanas hasta las semanas 14 a 16 (grado A); después de la 16 solo si la ecografía es compatible. La IgM detecta más de 98% de las primoinfecciones del último mes, pero en el cribado su valor predictivo es de 16,4%. La PCR en sangre u orina no sirve para fechar la infección, salvo una IgM aislada. A la mujer seropositiva antes del embarazo no se le hace serología ni PCR (grado B).',
      complementarios: 'La PCR del líquido amniótico tiene una especificidad cercana a 100% y una sensibilidad de 87 a 95%. Con infección fetal confirmada, ecografía seriada y RM en el tercer trimestre (grado A).',
      tx_farmacologico: 'Primoinfección periconcepcional o del primer trimestre: valaciclovir oral 8 g al día, en 2 g c/6 h, lo antes posible y hasta el resultado de la amniocentesis (grado A); redujo la transmisión vertical 71% en el ensayo y 70% en el metaanálisis. No se recomienda la inmunoglobulina hiperinmune a 100 UI/kg cada 4 semanas (grado A); a 200 UI/kg cada 2 semanas puede considerarse en la primoinfección muy reciente del primer trimestre (grado C). Infección fetal confirmada: valaciclovir 8 g al día con un equipo experto (grado C). Neonato con síntomas importantes: valganciclovir 6 meses (grado B), empezado antes del mes de vida (grado A).',
      criterios_tips: 'Si rechaza la amniocentesis, el valaciclovir se suspende entre las semanas 17 y 18 y se sigue con ecografías. Ante una ecografía sugestiva, una serología negativa excluye la infección fetal y una IgG positiva no la excluye. El valaciclovir causó náusea o cefalea en 21% e insuficiencia renal aguda reversible en 2%.',
      criterios_trasplante: 'Medidas de higiene antes del embarazo o en cuanto se sepa, sobre todo en la seronegativa (grado B), y aconsejadas a todas: el contacto con la orina y la saliva de los niños pequeños es la vía principal. No hay vacuna disponible.',
      seguimiento_ambulatorio: 'PCR negativa a tiempo: control prenatal habitual y suspender el valaciclovir. Niño con infección del primer trimestre o de momento desconocido: seguimiento al menos hasta los 6 años y audiometrías hasta los 5. Infección del segundo o tercer trimestre sin síntomas ni hallazgos de imagen: control pediátrico habitual.',
      pronostico: 'Tras una amniocentesis negativa a tiempo, 8% de los niños nació infectado, sin secuelas a los 2 o 3 años. Con ecografía y RM normales, el valor predictivo negativo para secuelas moderadas o graves es cercano a 100%, con un riesgo residual de 17% de hipoacusia unilateral.',
      algoritmo: [
        'Serología de CMV en el primer trimestre',
        'IgM positiva: avidez de la IgG',
        'Primoinfección periconcepcional o del primer trimestre: valaciclovir 8 g al día',
        'PCR del líquido amniótico desde la semana 17 y 8 semanas después',
        'Negativa: tranquilizar; positiva: ecografía y RM fetal'
      ]
    },
    {
      nombre: 'Toxoplasmosis en el embarazo y congénita',
      color: '#7a5a2e',
      definicion: 'Primoinfección por Toxoplasma gondii durante el embarazo, que puede atravesar la placenta durante la fase de parasitemia, de unos 10 días, y causar una toxoplasmosis congénita: desde la muerte fetal o el daño neurológico y ocular grave hasta un recién nacido sin signos que hace lesiones oculares más tarde.',
      fisiopatologia: 'El gato elimina ooquistes que contaminan el suelo, las verduras y el agua; los animales de consumo los ingieren y forman quistes en el músculo. Tras la parasitemia, el parásito se enquista en el cerebro y el músculo estriado y deja una inmunidad protectora. Cuanto más madura la placenta, más fácil el paso: el riesgo de infección fetal sube con la edad gestacional, pero el de una toxoplasmosis congénita grave baja.',
      epidemiologia: 'El riesgo de infección fetal es de 2,2% si la madre se infecta a las 6 semanas, de 23% a las 18 y de 56% a las 30. En Francia, la seroprevalencia de las embarazadas bajó de 80% en los años sesenta a 31% en 2016. En más de 2000 embarazadas tratadas, 79% de los recién nacidos no se infectó y los defectos congénitos fueron menos de 1%.',
      factores_riesgo: [
        'Seronegatividad para Toxoplasma',
        'Carne poco cocida',
        'Verduras o agua contaminadas con ooquistes',
        'Contacto con tierra o heces de gato'
      ],
      clinica: 'Solo 30% de las mujeres con primoinfección tiene síntomas, y son inespecíficos: un cuadro gripal o mononucleósico con adenopatías cervicales posteriores, mialgias y astenia. La infección fetal temprana puede causar aborto o daño cerebral; la tardía es frecuente pero casi siempre subclínica.',
      criterios_dx: 'Serología IgG e IgM antes de la concepción y en la primera visita, lo antes posible. IgG positiva con IgM negativa: infección anterior al embarazo. IgM sin IgG: confirmar, porque puede ser inespecífica. IgG e IgM positivas: fechar la infección con avidez, títulos y cinética en un laboratorio especializado, porque la IgM puede durar años. Infección fetal: PCR del líquido amniótico.',
      laboratorio: 'Amniocentesis con PCR desde la semana 18 y al menos 4 semanas después de la infección materna estimada, para evitar falsos negativos; sensibilidad de 92% y especificidad de 100%, con un riesgo de pérdida fetal menor de 0,1%. Con pirimetamina y sulfamida, biometría cada 1 a 2 semanas.',
      imagen: 'Ecografía mensual, porque las anomalías pueden aparecer semanas o meses después de la infección, y cada 2 semanas si la amniocentesis es positiva, por un ecografista experto. La RM fetal no es de rutina.',
      tx_farmacologico: 'Protocolo 1: espiramicina 3 millones de unidades (1 g) c/8 h, que busca evitar la infección fetal. Protocolo 2: pirimetamina 50 mg al día más sulfadiazina 1,5 g c/12 h más ácido folínico 50 mg por semana, o sulfadoxina con pirimetamina, que busca reducir el daño fetal y se evita antes de la semana 14. Primer trimestre: protocolo 1 lo antes posible hasta la amniocentesis. Segundo: protocolo 1 o 2. Tercero: protocolo 2. PCR negativa: protocolo 1 hasta el parto. PCR positiva: protocolo 2. Sin amniocentesis en el tercer trimestre: protocolo 2. Ninguno actúa sobre los quistes.',
      tx_medico: 'Con pirimetamina y sulfamida: beber al menos 2 litros al día y alcalinizar la orina; el ácido fólico no sustituye al folínico. Un déficit de G6PD es una contraindicación: enviar a un centro de referencia.',
      criterios_tips: 'Infección antes de la concepción: sin riesgo fetal. Periconcepcional, de 1 mes antes a 1 mes después: riesgo muy bajo, y la amniocentesis se decide con la madre. Intolerancia al protocolo 2 con PCR positiva en el primer trimestre: pirimetamina con azitromicina 250 mg al día. La interrupción del embarazo solo se plantea ante anomalías ecográficas de mal pronóstico, sobre todo la hidrocefalia, y adelantar el parto no previene la transmisión.',
      seguimiento_hospitalario: 'Neutrófilos menores de 1500/mm³ con el protocolo 2: suspenderlo, seguir con el ácido folínico, repetir la biometría a la semana y reanudar según el resultado.',
      seguimiento_ambulatorio: 'Recién nacido: exploración; fondo de ojo y ecografía transfontanelar si el diagnóstico prenatal fue positivo; IgM e IgA y Western blot comparado con la madre en un laboratorio especializado, y serología al mes y cada 2 meses hasta que desaparezca la IgG materna, casi siempre antes del año. Toxoplasmosis congénita confirmada: tratamiento continuo 12 meses, por ejemplo pirimetamina 1 mg/kg al día 2 meses y luego 0,5 mg/kg, con sulfadiazina 50 mg/kg c/12 h y ácido folínico 25 mg 2 veces por semana. Control oftalmológico de por vida.',
      pronostico: 'En dos cohortes infectadas por el mismo tipo de parásito, la hidrocefalia fue de 31% sin tratamiento prenatal y de 0,8% con él. En una cohorte de adultos con toxoplasmosis congénita tratada, 58,8% tenía lesiones oculares, con una calidad de vida similar a la de la población general.',
      algoritmo: [
        'Serología IgG e IgM en la primera visita',
        'Primoinfección: fechar con avidez en un laboratorio especializado',
        'Primer trimestre espiramicina; tercero pirimetamina con sulfadiazina',
        'Amniocentesis desde la semana 18 y 4 semanas después',
        'Negativa: espiramicina al parto; positiva: pirimetamina y sulfadiazina'
      ]
    },
    {
      nombre: 'Toxoplasmosis ocular',
      color: '#3d5a73',
      definicion: 'Retinocoroiditis necrosante focal por Toxoplasma gondii, congénita o adquirida y primaria o recurrente; es una de las causas infecciosas más frecuentes de uveítis posterior.',
      fisiopatologia: 'Los quistes que quedan en la retina se reactivan junto a una cicatriz antigua y causan una retinitis necrosante con coroiditis y vitritis reactivas. Los antiparasitarios controlan la multiplicación del parásito en la fase activa, pero no eliminan los quistes. El embarazo y los traumatismos oculares pueden provocar una recaída.',
      epidemiologia: 'Más de 70% de los pacientes tiene una lesión activa y una cicatriz antigua en la primera exploración. Tras un episodio activo, hasta 79% recae en 5 años, con intervalos de 2 meses a 25 años; los episodios se concentran entre los 15 y los 45 años, con un máximo a los 25.',
      factores_riesgo: [
        'Toxoplasmosis congénita',
        'Cicatriz retiniana previa',
        'Inmunodepresión',
        'Embarazo',
        'Traumatismo ocular'
      ],
      clinica: 'La vitritis suele dar los primeros síntomas: visión borrosa y moscas volantes; la afectación macular baja mucho la agudeza visual y las lesiones periféricas pueden no notarse. En el fondo de ojo, una lesión blanca focal junto a una cicatriz pigmentada, y con vitritis intensa, el reflejo del "faro en la niebla". En el inmunocompetente la inflamación se resuelve en 1 a 2 meses y la lesión cicatriza en 2 a 4.',
      criterios_dx: 'El diagnóstico es clínico, por el aspecto de la retinocoroiditis, y la serología lo apoya: una IgG negativa en el inmunocompetente excluye casi siempre la toxoplasmosis. Si hay duda, PCR del humor acuoso o del vítreo y, si es negativa, el coeficiente de Goldmann-Witmer. En el inmunodeprimido la producción de anticuerpos oculares es impredecible.',
      laboratorio: 'IgG e IgM séricas. PCR más sensible en el vítreo (97,5%) que en el humor acuoso (81,5%). El coeficiente de Goldmann-Witmer compara la IgG específica frente a la total en el humor acuoso y el suero.',
      dx_diferencial: 'Necrosis retiniana aguda por herpes simple o varicela-zóster, sífilis, tuberculosis, sarcoidosis, toxocariasis, coroiditis serpiginosa y linfoma ocular. En el anciano con vitritis densa, el linfoma vitreorretiniano obliga a una citometría de flujo del vítreo y una RM cerebral.',
      tx_farmacologico: 'No todas las lesiones se tratan: se decide por la inmunidad, la localización y el tamaño de la lesión, la agudeza visual, la vitritis, el edema macular o del disco, la oclusión vascular y el embarazo. Esquema clásico de 4 a 6 semanas: pirimetamina 100 mg el primer día y luego 25 mg c/12 h, sulfadiazina 4 g al día en 4 tomas y ácido folínico 15 mg al día, con prednisona. El cotrimoxazol, 1 tableta c/12 h de 4 a 6 semanas, es una buena alternativa a la sulfadiazina. Clindamicina intravítrea 1 mg con o sin dexametasona 400 µg, como complemento del tratamiento sistémico, si afecta la fóvea o la zona 1. En la cohorte de toxoplasmosis congénita, la recaída activa cerca de la fóvea o del nervio óptico se trató 3 meses.',
      tx_medico: 'Los corticoides se inician 3 días después del antimicrobiano y se suspenden al menos 10 días antes que él. Sin antimicrobiano pueden llevar a la ceguera legal, y los intravítreos sin cobertura causan necrosis retiniana grave. En el inmunodeprimido los corticoides sistémicos se evitan, y las inyecciones perioculares en general se desaconsejan.',
      criterios_tips: 'Inmunodeprimido: tratar 6 semanas o más y luego profilaxis secundaria, que se suspende con CD4 de más de 200 durante 6 meses o más; en el VIH, neuroimagen para descartar lesiones cerebrales. El tratamiento local, sin el sistémico, no se recomienda en el inmunodeprimido por el riesgo de enfermedad fulminante. Embarazo: la pirimetamina se evita en los primeros meses.',
      criterios_trasplante: 'Cotrimoxazol 800/160 mg 3 veces por semana reduce las recaídas, sobre todo con recaídas múltiples que afectan la mácula o inmunodepresión persistente; su duración ideal no está definida. Evitar los traumatismos oculares, como los deportes de combate.',
      pronostico: 'En un ensayo comparativo, ningún esquema acortó la retinitis del polo posterior frente a las lesiones periféricas no tratadas ni cambió la tasa de recaídas; el clásico fue el que más redujo el tamaño de la lesión. La toxoplasmosis ocular del trasplantado aparece casi siempre después del primer año y tuvo una supervivencia de 100% en el registro europeo.',
      algoritmo: [
        'Retinocoroiditis focal con vitritis junto a una cicatriz',
        'Serología; PCR ocular si hay duda',
        'Decidir si se trata por localización, visión e inmunidad',
        'Pirimetamina, sulfadiazina y folínico 4 a 6 semanas',
        'Prednisona desde el día 3; cotrimoxazol si recae a menudo'
      ]
    },
    {
      nombre: 'Toxoplasmosis en el trasplante',
      color: '#4a5a6b',
      definicion: 'Enfermedad por Toxoplasma gondii en el receptor de un órgano sólido o de progenitores hematopoyéticos, por reactivación de quistes latentes del receptor, por quistes del órgano donado o, con menos frecuencia, por una primoinfección alimentaria tras el trasplante.',
      fisiopatologia: 'El riesgo depende de la inmunosupresión y del tipo de injerto. En el hematopoyético es máximo en el receptor seropositivo con un injerto seronegativo, por reactivación. En el órgano sólido es máximo en el receptor seronegativo de un donante seropositivo, y sobre todo en el corazón, porque los quistes se forman en el músculo estriado. También se han descrito reactivaciones cerebrales tras rituximab.',
      epidemiologia: 'El registro europeo de 2010 a 2014 reunió 87 casos, 58 hematopoyéticos y 29 de órgano sólido: 48% graves, 16% leves y 36% sin síntomas, detectados por PCR. En el receptor seropositivo apareció antes de los 4 meses, y en el seronegativo, después de 4 años. En el hematopoyético, a una media de 20,6 semanas.',
      factores_riesgo: [
        'Hematopoyético: receptor seropositivo, injerto seronegativo',
        'Órgano sólido: donante seropositivo, receptor seronegativo',
        'Trasplante cardiaco',
        'Profilaxis ausente, insuficiente o suspendida',
        'Rituximab'
      ],
      clinica: 'En el trasplante son más características la forma pulmonar y la diseminada; en el VIH predomina la encefalitis. En el hematopoyético sintomático, diseminada en 30% y cerebral en 33%. En una cohorte estadounidense: encefalitis 65%, insuficiencia respiratoria 40%, insuficiencia renal 40% y choque distributivo 40%. También fiebre aislada, y retinocoroiditis tardía.',
      criterios_dx: 'La PCR fue la herramienta más útil: positiva en 89% de los casos, en todos los cerebrales y en 90% de los pulmonares, frente a 37% de la imagen y 32% de la serología. La serología del donante y del receptor antes del trasplante define el riesgo.',
      laboratorio: 'PCR de Toxoplasma en sangre y en el tejido o líquido afectado. Serología IgG del donante y del receptor antes del trasplante, que en Europa casi todos los centros hacen. En el hematopoyético alogénico seropositivo sin profilaxis, PCR seriada en sangre, como en el tema de infecciones en el paciente neutropénico y trasplantado.',
      imagen: 'TC o RM de cráneo en la sospecha cerebral, donde la imagen fue positiva en 92%; TC de tórax en la pulmonar, positiva en 70%.',
      tx_farmacologico: 'Tratamiento: pirimetamina con sulfadiazina y ácido folínico, la primera línea de la toxoplasmosis, a las dosis de la encefalitis del tema de VIH; vigilar citopenias, creatinina, enzimas hepáticas e hipersensibilidad. Profilaxis con cotrimoxazol: los autores del registro proponen al menos 6 meses y, en el órgano sólido con donante positivo y receptor negativo, al menos 1 año. En Europa la pauta más usada fue 960 mg 3 veces por semana o 480 mg al día; las rupturas en el hematopoyético se vieron con 960 mg 2 veces por semana o 480 mg al día.',
      criterios_tips: 'Si hay intolerancia, dosis baja o suspensión del cotrimoxazol, una PCR periódica en sangre puede guiar un tratamiento anticipado. Al receptor seronegativo se le dan las mismas medidas de higiene que a la embarazada seronegativa. La toxoplasmosis puede aparecer después de suspender la profilaxis, y en el órgano sólido, años después del trasplante.',
      criterios_trasplante: 'Serología de Toxoplasma del donante y del receptor antes del trasplante; cotrimoxazol en el receptor seropositivo del hematopoyético y en el D+/R− del órgano sólido; higiene alimentaria en el seronegativo.',
      pronostico: 'Supervivencia a 6 meses de 53% en el registro europeo: 38% en el hematopoyético y 83% en el órgano sólido; 15% en la cerebral. Con profilaxis, 74% frente a 37% sin ella, y en el órgano sólido, 100% frente a 64%. En la cohorte estadounidense, la mortalidad fue de 45% a los 30 días y de 55% a los 90.',
      algoritmo: [
        'Serología de Toxoplasma del donante y del receptor',
        'Riesgo: R+ en el hematopoyético, D+/R− en el órgano sólido',
        'Cotrimoxazol al menos 6 meses, 1 año si D+/R−',
        'Fiebre, neumonitis o encefalitis: PCR en sangre y tejido',
        'Pirimetamina con sulfadiazina y ácido folínico'
      ]
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'En el trasplantado con enfermedad por CMV se sigue la carga viral cada semana con la misma técnica y la función renal para ajustar el antiviral; si la carga no baja tras 2 semanas de dosis correctas y la exposición acumulada pasa de 4, se pide un genotipo. En la embarazada con pirimetamina se vigila la biometría; en la toxoplasmosis del trasplantado, la respuesta clínica y las citopenias.',
    parametros: [
      'PCR cuantitativa de CMV semanal, misma técnica y muestra',
      'Depuración de creatinina por Cockcroft-Gault',
      'Neutrófilos con ganciclovir o valganciclovir',
      'Niveles de tacrolimus con letermovir',
      'Biometría cada 1 a 2 semanas con pirimetamina',
      'Creatinina y enzimas hepáticas con sulfadiazina'
    ],
    criterios_uci_general: 'Enfermedad por CMV grave o que pone en riesgo la vida: ganciclovir intravenoso y reducción de la inmunosupresión; con resistencia y carga de 4,7 log o más, foscarnet. Toxoplasmosis cerebral, pulmonar o diseminada del trasplantado: tratamiento inmediato, porque la mortalidad a 90 días llegó a 55%.',
    criterios_tips_general: 'Remisiones: la enfermedad por CMV y la toxoplasmosis encefálica del VIH, en el tema de VIH e infecciones oportunistas; el CMV del trasplante hematopoyético y la prevención de Toxoplasma en el alogénico, en el de infecciones en el paciente neutropénico y trasplantado; la sepsis del trasplantado de órgano sólido, también allí.',
    criterios_trasplante_general: 'CMV del trasplante de órgano sólido: la profilaxis secundaria no es de rutina y, si se da, dura 8 a 12 semanas. Toxoplasmosis ocular recurrente: cotrimoxazol 800/160 mg 3 veces por semana. Trasplantado con riesgo de toxoplasmosis: cotrimoxazol al menos 6 meses, y 1 año si D+/R−.',
    prevencion: 'Embarazada seronegativa para CMV: higiene con la orina y la saliva de los niños pequeños. Seronegativa para Toxoplasma y trasplantado seronegativo: carne bien cocida y evitar las verduras sin lavar, el agua no tratada y la tierra o las heces de gato. Trasplante: hemoderivados leucorreducidos o seronegativos para CMV en D−/R−. No hay vacuna humana para ninguna de las dos.'
  }
};

export const compCites = {
  'Prevención del citomegalovirus en el trasplante de órgano sólido': {
    definicion: [1], fisiopatologia: [2], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], tx_medico: [1], criterios_tips: [1], criterios_trasplante: [1], seguimiento_ambulatorio: [1], pronostico: [1, 2]
  },
  'Enfermedad por citomegalovirus en el trasplante de órgano sólido': {
    definicion: [1], fisiopatologia: [2], epidemiologia: [2, 1], factores_riesgo: [1, 2], clinica: [2], criterios_dx: [1, 2], laboratorio: [1], complementarios: [1], dx_diferencial: [1], tx_farmacologico: [1], tx_medico: [1], criterios_uci: [1], criterios_tips: [1], criterios_trasplante: [1], seguimiento_hospitalario: [1], pronostico: [1, 2]
  },
  'Citomegalovirus refractario y resistente': {
    definicion: [1], fisiopatologia: [1], epidemiologia: [1], factores_riesgo: [1], clinica: [1], criterios_dx: [1], laboratorio: [1], tx_farmacologico: [1], tx_medico: [1], criterios_uci: [1], criterios_tips: [1], pronostico: [1]
  },
  'Citomegalovirus en el embarazo y congénito': {
    definicion: [3], fisiopatologia: [2, 3], epidemiologia: [3], factores_riesgo: [3], clinica: [3], criterios_dx: [3], laboratorio: [3], complementarios: [3], tx_farmacologico: [3], criterios_tips: [3], criterios_trasplante: [3], seguimiento_ambulatorio: [3], pronostico: [3]
  },
  'Toxoplasmosis en el embarazo y congénita': {
    definicion: [4], fisiopatologia: [4], epidemiologia: [4], factores_riesgo: [4], clinica: [4, 6], criterios_dx: [4], laboratorio: [4], imagen: [4], tx_farmacologico: [4], tx_medico: [4], criterios_tips: [4], seguimiento_hospitalario: [4], seguimiento_ambulatorio: [4], pronostico: [4]
  },
  'Toxoplasmosis ocular': {
    definicion: [5], fisiopatologia: [5, 4], epidemiologia: [5], factores_riesgo: [5, 4], clinica: [5], criterios_dx: [5], laboratorio: [5], dx_diferencial: [5], tx_farmacologico: [5, 4], tx_medico: [5, 4], criterios_tips: [5, 6], criterios_trasplante: [5, 4], pronostico: [5, 7]
  },
  'Toxoplasmosis en el trasplante': {
    definicion: [7], fisiopatologia: [7, 6], epidemiologia: [7], factores_riesgo: [7, 6], clinica: [6, 7], criterios_dx: [7], laboratorio: [7], imagen: [7], tx_farmacologico: [6, 7], criterios_tips: [7], criterios_trasplante: [7], pronostico: [7, 6]
  }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Diarrea y fiebre semanas después de terminar el valganciclovir en un renal D+/R−', p: 'Enfermedad tardía por CMV', desc: 'PCR cuantitativa y colonoscopia con biopsia; valganciclovir.' },
  { s: 'Colitis con úlceras y ADNemia baja en un receptor seropositivo', p: 'CMV digestivo invasivo', desc: 'La biopsia con inmunohistoquímica decide, no la carga.' },
  { s: 'Carga de CMV que no baja 1 log tras 2 semanas, con 6 semanas acumuladas', p: 'Sospecha de resistencia', desc: 'Genotipo UL97 y UL54; maribavir si hay resistencia.' },
  { s: 'IgM de CMV positiva con avidez baja a las 9 semanas de embarazo', p: 'Primoinfección por CMV', desc: 'Valaciclovir 8 g al día hasta la amniocentesis.' },
  { s: 'Adenopatías cervicales posteriores y astenia en una embarazada', p: 'Primoinfección por Toxoplasma', desc: 'IgG, IgM y avidez; espiramicina mientras se aclara.' },
  { s: 'Lesión retiniana blanca con vitritis junto a una cicatriz pigmentada', p: 'Toxoplasmosis ocular', desc: 'Pirimetamina, sulfadiazina y folínico; prednisona desde el día 3.' },
  { s: 'Vitritis densa que no cede en un anciano con IgG de Toxoplasma positiva', p: 'Linfoma vitreorretiniano', desc: 'Citometría de flujo del vítreo y RM cerebral.' },
  { s: 'Fiebre y neumonitis tras suspender el cotrimoxazol en un cardiaco D+/R−', p: 'Toxoplasmosis del trasplante', desc: 'PCR de Toxoplasma en sangre y lavado.' }
];

export const escalaRefs = {
  'Prevención del citomegalovirus por órgano y serología (calculadora disponible)': [1],
  'Ganciclovir, valganciclovir y valaciclovir según la depuración de creatinina (calculadora disponible)': [1],
  'Toxoplasmosis materna: tratamiento según el trimestre y la amniocentesis (calculadora disponible)': [4],
  'Serología de CMV en el embarazo: IgG, IgM y avidez': [3],
  'Citomegalovirus refractario y resistente: definiciones y umbrales': [1],
  'Probabilidad de infección fetal por Toxoplasma según la semana de la infección materna': [4]
};

export const escalaCalc = {
  'Prevención del citomegalovirus por órgano y serología (calculadora disponible)': 'cmvPrevencionTos',
  'Ganciclovir, valganciclovir y valaciclovir según la depuración de creatinina (calculadora disponible)': 'ganciclovirRenal',
  'Toxoplasmosis materna: tratamiento según el trimestre y la amniocentesis (calculadora disponible)': 'toxoEmbarazo'
};

export const compGroups = [
  { title: 'Citomegalovirus en el trasplante de órgano sólido', items: ['Prevención del citomegalovirus en el trasplante de órgano sólido', 'Enfermedad por citomegalovirus en el trasplante de órgano sólido', 'Citomegalovirus refractario y resistente'] },
  { title: 'Citomegalovirus en el embarazo', items: ['Citomegalovirus en el embarazo y congénito'] },
  { title: 'Toxoplasmosis', items: ['Toxoplasmosis en el embarazo y congénita', 'Toxoplasmosis ocular', 'Toxoplasmosis en el trasplante'] }
];

export const complicacionesIntro = 'Las tres primeras fichas son el CMV del trasplante de órgano sólido: la prevención, la enfermedad y la infección refractaria o resistente. La cuarta, el CMV del embarazo y congénito. Las tres últimas, la toxoplasmosis del embarazo y congénita, la ocular y la del trasplante. La enfermedad por CMV y la toxoplasmosis encefálica del VIH tienen sus fichas en el tema de VIH e infecciones oportunistas, y el CMV del trasplante hematopoyético, en el de infecciones en el paciente neutropénico y trasplantado.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Prevención',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'En el CMV del trasplante, la serología antes de trasplantar decide el riesgo y la PCR cuantitativa decide el resto: cuándo tratar en la terapia anticipada, cómo va la respuesta y cuándo suspender. La enfermedad de órgano se confirma con biopsia, salvo la retinitis. En el embarazo, las dos infecciones se diagnostican igual: IgG con IgM, avidez para fechar la infección y PCR del líquido amniótico para saber si el feto se infectó, cada una con su ventana. En el ojo, el diagnóstico de la toxoplasmosis es clínico, y en el trasplantado, la PCR es lo que más rinde.';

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
  root: { title: 'CMV Y TOXOPLASMOSIS', color: '#3a6b5a', target: 'definicion' },
  branches: [
    { title: 'Citomegalovirus', sub: 'Latente de por vida', color: '#3a6b5a', target: 'complicaciones', leaves: [
      { title: 'Trasplante de órgano sólido', sub: 'Prevención, enfermedad y resistencia', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Embarazo', sub: 'Valaciclovir en el primer trimestre', color: '#8a6a1f', target: 'complicaciones' }
    ] },
    { title: 'Toxoplasmosis', sub: 'Gato, carne y quistes', color: '#7a5a2e', target: 'complicaciones', leaves: [
      { title: 'Embarazo y congénita', sub: 'Según el trimestre y la amniocentesis', color: '#7a5a2e', target: 'complicaciones' },
      { title: 'Ocular y trasplante', sub: 'Retinocoroiditis y diseminada', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: 'Fichas en otros temas', sub: 'VIH y trasplante hematopoyético', color: '#4a5a6b', target: 'definicion', leaves: [
      { title: 'CMV y toxoplasmosis del VIH', sub: 'Tema de VIH e infecciones oportunistas', color: '#4a5a6b', target: 'definicion' },
      { title: 'CMV del hematopoyético', sub: 'Tema del neutropénico y trasplantado', color: '#6b3d5c', target: 'definicion' }
    ] }
  ]
};

export const diagCites = { laboratorio: [1, 3, 4, 7, 5], no_invasivos: [2, 5, 4, 3], imagen: [4, 3, 1, 2, 7, 5] };
export const clasificacionCite = [1, 3, 4];
export const seguimientoCite = [1, 4, 5, 7, 3, 6];
export const figurasDefinicion = [];
export const figurasClasificacion = [];
export const figuras = {};
