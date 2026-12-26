// topics/coriorretinitis/content.js - Coriorretinitis para el internista: sospechar, buscar la infección antes del corticoide y tratar según las defensas.
// Temas vecinos: `citomegalovirus-toxoplasmosis` (toxoplasmosis ocular, dosis renal de ganciclovir), `vih-oportunistas` (retinitis por CMV en el VIH),
//   `candidosis` (endoftalmitis), `infecciones-herpesvirus` (zóster oftálmico), `infecciones-transmision-sexual` (sífilis), `tuberculosis`, `sarcoidosis`,
//   `oftalmologia-basica` (ojo rojo, uveítis anterior, endoftalmitis). Las cifras repetidas coinciden con esos temas.
// Fuentes (los números son los de bibliografia[]):
//   Texto completo: [1] y [2] toxoplasmosis, [3] CMV, [4] y [5] necrosis retiniana aguda, [6] S2k, [7] NIH, [8] y [9] sífilis, [10] a [13] tuberculosis,
//   [14] IDSA, [16] hongos, [17] Bartonella, [18] flavivirus, [19] sarcoidosis, [20] Behçet, [21] VKH, [22] perdigonada, [23] placoide, [24] linfoma, [25] ADVISE.
//   Solo resumen: [15] metaanálisis de Candida ocular.
// Avisos:
//   - Candidemia sin síntomas: [14] pide fondo de ojo a todos; la academia de oftalmología, citada en [16], solo con síntomas; [15] halla 1,8 % de endoftalmitis. Se dicen las tres.
//   - Toxoplasma por PCR: [1] da 30 a 40 % en humor acuoso del inmunocompetente y [2] cifras mucho mayores. Se dice que varía y que negativa no descarta.
//   - Clindamicina intravítrea: [1] la presenta como alternativa al tratamiento sistémico; [2] como complemento. En el inmunodeprimido nunca sola: las dos coinciden.
//   - Corticoide en la necrosis retiniana y en la sífilis: sin beneficio demostrado; se da solo con el antimicrobiano ya iniciado.
//   - Behçet: la tabla de [20] imprime «> 4»; el criterio ICBD original es 4 o más, y eso se escribe.
//   - VKH: [21] no da dosis de corticoide; no se escribe ninguna.

export const meta = {
  id: 'coriorretinitis',
  titulo: 'Coriorretinitis',
  accent: '#6b3d5a'
};

export const definicionText = `<p style="margin:0 0 14px;">La coriorretinitis es la inflamación de la <strong>retina</strong> y de la <strong>coroides</strong>, la capa de vasos que la nutre. La persona suele llegar con <strong>moscas y visión borrosa</strong>, muchas veces con el ojo blanco y sin dolor.</p>
<p style="margin:0 0 14px;">No es un diagnóstico final: es un hallazgo del fondo de ojo que obliga a buscar la causa. Oftalmología describe la lesión; el internista aporta tres datos: <strong>¿cómo están las defensas?</strong>, <strong>¿qué más pasa en el cuerpo?</strong> y <strong>¿hay sífilis, tuberculosis o VIH?</strong></p>
<p style="margin:0;">La regla del tema: <strong>primero se busca la infección; después se piensa en el corticoide</strong>. Dado solo, puede acelerar una toxoplasmosis o una retinitis por herpes. Y hay una prisa real: la <strong>necrosis retiniana aguda</strong> se trata el mismo día, sin esperar el resultado de la PCR.</p>`;
export const definicionCite = [1, 2, 4, 9];

export const bibliografia = [
  'Patel A, Pavesio C. Ocular toxoplasmosis: a comprehensive review. Saudi J Ophthalmol. 2026;40(4):422-432. doi:10.4103/sjopt.sjopt_150_26',
  'Kalogeropoulos D, Sakkas H, Mohammed B, Vartholomatos G, Malamos K, Sreekantam S, et al. Ocular toxoplasmosis: a review of the current diagnostic and therapeutic approaches. Int Ophthalmol. 2022;42(1):295-321. doi:10.1007/s10792-021-01994-9',
  'Zhang J, Kamoi K, Zong Y, Yang M, Zou Y, Miyagaki M, et al. Cytomegalovirus retinitis: clinical manifestations, diagnosis and treatment. Viruses. 2024;16(9):1427. doi:10.3390/v16091427',
  'Kalogeropoulos D, Afshar F, Kalogeropoulos C, Vartholomatos G, Lotery AJ. Diagnostic and therapeutic challenges in acute retinal necrosis; an update. Eye (Lond). 2024;38(10):1816-1826. doi:10.1038/s41433-024-03028-x',
  'Hoogewoud F, Rossi DC, Stappler T, Guex-Crosier Y. Acute retinal necrosis: a mini review. Front Ophthalmol (Lausanne). 2022;2:916113. doi:10.3389/fopht.2022.916113',
  'Gross GE, Eisert L, Doerr HW, Fickenscher H, Knuf M, Maier P, et al. S2k-Leitlinie zur Diagnostik und Therapie des Zoster und der Postzosterneuralgie. GMS Infect Dis. 2020;8:Doc01. doi:10.3205/id000045',
  'Panel on Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV. Cytomegalovirus disease. NIH, CDC, HIVMA/IDSA. Updated July 1, 2021 (reviewed January 10, 2024). https://clinicalinfo.hiv.gov/',
  'Ye Z, Yang M, Zou Y, Zhang J, Deng J, Zong Y, et al. Syphilis and the eye: clinical features, diagnostic challenges, and evolving therapeutic paradigms. Pathogens. 2025;14(9):852. doi:10.3390/pathogens14090852',
  'Workowski KA, Bachmann LH, Chan PA, Johnston CM, Muzny CA, Park I, et al. Sexually transmitted infections treatment guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1-187. doi:10.15585/mmwr.rr7004a1',
  'Sawal RT, Mehfooz S, Basu S. Ocular tuberculosis: a differential diagnosis-based review. Saudi J Ophthalmol. 2026;40(4):373-382. doi:10.4103/sjopt.sjopt_273_26',
  'Standardization of Uveitis Nomenclature (SUN) Working Group. Classification criteria for tubercular uveitis. Am J Ophthalmol. 2021;228:142-151. doi:10.1016/j.ajo.2021.03.040',
  'Alabed ST, Finkel D. Ocular TB as the only manifestation of TB: diagnostic uncertainty and treatment thresholds. Int Ophthalmol. 2026;46(1). doi:10.1007/s10792-026-04134-3',
  'Bansal R, Gupta V. Tubercular serpiginous choroiditis. J Ophthalmic Inflamm Infect. 2022;12(1):37. doi:10.1186/s12348-022-00312-3',
  'Pappas PG, Kauffman CA, Andes DR, Clancy CJ, Marr KA, Ostrosky-Zeichner L, et al. Clinical Practice Guideline for the Management of Candidiasis: 2016 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2016;62(4):e1-50. doi:10.1093/cid/civ933',
  'Phongkhun K, Pothikamjorn T, Srisurapanont K, Manothummetha K, Sanguankeo A, Thongkam A, et al. Prevalence of ocular candidiasis and Candida endophthalmitis in patients with candidemia: a systematic review and meta-analysis. Clin Infect Dis. 2023;76(10):1738-1749. doi:10.1093/cid/ciad064',
  'Danielescu C, Stanca HT, Iorga RE, Darabus DM, Potop V. The diagnosis and treatment of fungal endophthalmitis: an update. Diagnostics (Basel). 2022;12(3):679. doi:10.3390/diagnostics12030679',
  'Ksiaa I, Abroug N, Mahmoud A, Zina S, Hedayatfar A, Attia S, et al. Update on Bartonella neuroretinitis. J Curr Ophthalmol. 2019;31(3):254-261. doi:10.1016/j.joco.2019.03.005',
  'Zina SM, Hoarau G, Labetoulle M, Khairallah M, Rousseau A. Ocular manifestations of flavivirus infections. Pathogens. 2023;12(12):1457. doi:10.3390/pathogens12121457',
  'Bazewicz M, Heissigerova J, Pavesio C, Willermain F, Skrzypecki J. Ocular sarcoidosis in adults and children: update on clinical manifestation and diagnosis. J Ophthalmic Inflamm Infect. 2023;13(1):41. doi:10.1186/s12348-023-00364-z',
  "Joubert M, Desbois AC, Domont F, Ghembaza A, Le Joncour A, Mirouse A, et al. Behçet's disease uveitis. J Clin Med. 2023;12(11):3648. doi:10.3390/jcm12113648",
  'Tayal A, Daigavane S, Gupta N. Vogt-Koyanagi-Harada disease: a narrative review. Cureus. 2024;16(4):e58867. doi:10.7759/cureus.58867',
  'Bousquet E, Duraffour P, Debillon L, Somisetty S, Monnet D, Brézin AP. Birdshot chorioretinopathy: a review. J Clin Med. 2022;11(16):4772. doi:10.3390/jcm11164772',
  'Testi I, Vermeirsch S, Pavesio C. Acute posterior multifocal placoid pigment epitheliopathy (APMPPE). J Ophthalmic Inflamm Infect. 2021;11(1):31. doi:10.1186/s12348-021-00263-1',
  'Sobolewska B, Chee SP, Zaguia F, Goldstein DA, Smith JR, Fend F, et al. Vitreoretinal lymphoma. Cancers (Basel). 2021;13(16):3921. doi:10.3390/cancers13163921',
  'Adalimumab versus Conventional Immunosuppression for Uveitis Trial Research Group, Jabs DA, Sugar EA, Burke AE, Altaweel M, Thorne JE, et al. Adalimumab versus Conventional Immunosuppression for Uveitis (ADVISE) Trial. Ophthalmology. 2026;133(3):310-325. doi:10.1016/j.ophtha.2025.10.004'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Puede esperar unos días',
      tituloB: 'Se atiende hoy',
      compensada: 'Cicatriz pigmentada antigua que se halla por casualidad, sin síntomas ni inflamación. Moscas de años que no cambian. Manchas claras en los dos ojos de evolución lenta, con visión conservada. Aun así, oftalmología debe revisar el fondo.',
      descompensada: 'Baja de visión nueva. Moscas nuevas en alguien con las defensas bajas. Antecedente reciente de zóster, herpes o encefalitis. Fiebre, catéter o candidemia. Lesión cerca de la mácula o de la papila. Dolor de cabeza, zumbido o déficit neurológico. Único ojo útil.'
    },
    laboratorio: [
      { prueba: 'Prueba treponémica y no treponémica', utilidad: 'En toda coriorretinitis. La sífilis imita a todas las demás y tiene cura.' },
      { prueba: 'VIH', utilidad: 'En todos. Con menos de 50 CD4, la retinitis por citomegalovirus pasa al primer lugar.' },
      { prueba: 'IGRA o prueba de tuberculina', utilidad: 'Apoya la tuberculosis, pero no la confirma: positiva indica contacto, y negativa no la descarta.' },
      { prueba: 'IgG de Toxoplasma', utilidad: 'Negativa en una persona con defensas normales casi la excluye. Positiva sola no confirma, porque es frecuente en la población.' },
      { prueba: 'PCR de humor acuoso', utilidad: 'Herpes simple, varicela-zóster, citomegalovirus y Toxoplasma. Se pide si el cuadro es atípico, si hay necrosis o si las defensas están bajas.' },
      { prueba: 'Hemocultivos', utilidad: 'Con fiebre, catéter, nutrición parenteral o drogas intravenosas.' }
    ],
    no_invasivos: [
      { metodo: 'Agudeza visual de cada ojo', interpretacion: 'Mide el daño y permite comparar después. Una lesión en la periferia puede no bajarla.', cutoff: 'Visión normal no descarta' },
      { metodo: 'Fondo de ojo con pupila dilatada', interpretacion: 'Es el estudio que hace el diagnóstico. Importan el sitio, el borde, la hemorragia, la cicatriz vecina y la turbidez del vítreo.', cutoff: 'Oftalmología, hoy si hay alarma' },
      { metodo: 'Tomografía de la retina y angiografía', interpretacion: 'Muestran qué capa está inflamada, si hay líquido y si los vasos están tapados.', cutoff: 'Las elige oftalmología' },
      { metodo: 'Revisión del cuerpo', interpretacion: 'Piel y palmas, boca, genitales, ganglios, audición, pares craneales y pulmones.', cutoff: 'Incluye una pregunta por gatos, carne cruda y viajes' }
    ],
    imagen: [
      { modalidad: 'Radiografía de tórax, y tomografía si hay duda', hallazgos: 'Tuberculosis y sarcoidosis.' },
      { modalidad: 'Resonancia de cráneo con contraste', hallazgos: 'VIH con toxoplasmosis ocular, sospecha de linfoma, epiteliopatía placoide con cefalea o déficit, y necrosis retiniana con datos de encefalitis.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'Se ordena por dos preguntas. <strong>¿Qué capa se ve afectada?</strong> La retina se ve blanca, borrosa y a veces con sangre; la coroides se ve amarilla y profunda. <strong>¿Cómo están las defensas?</strong> Normales: toxoplasmosis, necrosis retiniana aguda, sífilis, tuberculosis y causas inmunes. Bajas: citomegalovirus, formas graves de toxoplasmosis, hongos y linfoma.',
    escalas: [
      { nombre: 'Lo que describe oftalmología: ¿en qué pensar? (calculadora disponible)', componentes: 'Aspecto del fondo · defensas · datos del cuerpo', formula: 'Un patrón orienta; no confirma.', interpretacion: 'Da la causa probable, el estudio que la confirma y la prisa.' },
      { nombre: 'Toxoplasmosis ocular: ¿tratar u observar? (calculadora disponible)', componentes: 'Defensas · sitio · vitritis · embarazo · alergia a sulfas', formula: 'Amenaza a la visión o defensas bajas: se trata.', interpretacion: 'Propone el esquema y avisa qué evitar.' },
      { nombre: 'Tuberculosis ocular: umbral para tratar (calculadora disponible)', componentes: 'Forma en el ojo · IGRA o tuberculina · tórax · exposición', formula: 'Umbral bajo, intermedio o alto según la forma.', interpretacion: 'Ordena la discusión; la decisión es conjunta.' },
      { nombre: 'Candida en el ojo: ¿basta el antifúngico sistémico? (calculadora disponible)', componentes: 'Mácula · vítreo · sensibilidad', formula: 'Mácula o vítreo afectados: se suma inyección intravítrea.', interpretacion: 'Resume fármaco, vía y duración.' },
      { nombre: 'Antes del corticoide o el inmunosupresor (calculadora disponible)', componentes: 'Sífilis · tuberculosis · VIH · necrosis · edad', formula: 'Un pendiente basta para detenerse.', interpretacion: 'Lista de lo que falta por revisar.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Primer contacto: moscas y visión borrosa', color: '#6b3d5a',
      figura: 'patrones',
      definicion: 'El momento en que se sospecha una inflamación de la parte de atrás del ojo. El internista no necesita ver el fondo para actuar bien.',
      clinica: 'Moscas, visión borrosa, manchas ciegas o destellos. A menudo no hay ojo rojo ni dolor. Preguntar por defensas bajas, zóster o herpes reciente, úlceras o erupción, gatos y carne cruda, tos, catéteres, drogas intravenosas y viajes.',
      criterios_dx: 'Se confirma con el fondo de ojo dilatado. La IgG de Toxoplasma negativa la aleja; la sífilis se busca siempre, porque puede dar cualquier aspecto.',
      dx_diferencial: 'Desprendimiento de retina, hemorragia vítrea de la diabetes, retinopatía hipertensiva y manchas algodonosas del VIH. Una metástasis en la coroides también se ve como una lesión amarilla.',
      tx_medico: 'Medir la visión de cada ojo, tomar serologías el mismo día y llamar a oftalmología con los datos de defensas y de exposición. No iniciar tratamiento a ciegas, salvo sospecha de necrosis retiniana aguda.',
      criterios_uci: 'Baja de visión nueva, defensas bajas, herpes reciente, candidemia o datos neurológicos: fondo de ojo hoy.',
      criterios_tips: 'No dar prednisona «para desinflamar» sin fondo de ojo ni serologías.',
      algoritmo: ['Visión de cada ojo', '¿Defensas bajas o herpes reciente?', 'Sífilis, VIH, Toxoplasma e IGRA', 'Fondo de ojo dilatado', '¿Necrosis? Antiviral hoy', 'Revisar juntos el resultado']
    },
    {
      nombre: 'Antes del corticoide o del inmunosupresor', color: '#8a6a2e',
      figura: 'corticoide',
      definicion: 'La mayoría de las causas inmunes necesita corticoide, y varias infecciones empeoran con él. Esta ficha es la pausa entre las dos.',
      criterios_dx: 'Antes del corticoide sistémico deben estar resueltos cuatro puntos: serología de sífilis, VIH, prueba de tuberculosis con radiografía de tórax, y la palabra de oftalmología de que no hay necrosis ni una lesión que parezca Toxoplasma.',
      dx_diferencial: 'Persona mayor de 50 años con vítreo turbio que mejora con corticoide y recae al bajarlo: linfoma hasta demostrar lo contrario.',
      tx_medico: 'Meta del tratamiento de las formas inmunes: ojo inactivo con prednisona de 7,5 mg al día o menos, o sin ella. Si no se logra, se agrega un ahorrador.',
      tx_farmacologico: 'Uveítis intermedia, posterior o panuveítis no infecciosa que necesita inmunosupresor: adalimumab logró la meta a los 6 meses en 69 %, contra 54 % con antimetabolitos o inhibidores de calcineurina. A los 12 meses la diferencia ya no fue significativa (86 y 77 %), pero más personas habían dejado la prednisona (55 y 40 %).',
      criterios_tips: 'No inyectar corticoide alrededor del ojo ni dentro de él sin descartar infección: en la toxoplasmosis está contraindicado sin antimicrobiano, y el de larga duración dentro del ojo no se usa.',
      seguimiento_ambulatorio: 'Presión arterial, glucosa, hueso y presión del ojo mientras dure el corticoide. La prueba de tuberculosis se resuelve antes de un anti-TNF.',
      algoritmo: ['¿Sífilis?', '¿VIH?', '¿Tuberculosis?', '¿Necrosis o Toxoplasma?', '¿Mayor de 50 y recae? Linfoma', 'Entonces sí: corticoide y plan de descenso']
    },
    {
      nombre: 'Toxoplasmosis ocular', color: '#3f6b52',
      figura: 'toxo',
      definicion: 'Es la causa más frecuente de uveítis posterior infecciosa. El parásito queda enquistado en la retina y se reactiva junto a una cicatriz antigua.',
      epidemiologia: 'Cerca de 79 % recae en 5 años. La mayoría de las recaídas ocurre en el primer año y en el borde de la cicatriz del mismo ojo.',
      factores_riesgo: ['Cicatriz retiniana previa', 'Carne poco cocida', 'Agua sin tratar y verduras sin lavar', 'Contacto con heces de gato', 'Edad avanzada', 'Defensas bajas'],
      clinica: 'Moscas y visión borrosa en un ojo. En el fondo, una lesión blanca de bordes borrosos junto a una cicatriz oscura. Con mucha turbidez del vítreo se ve como un faro en la niebla.',
      criterios_dx: 'El diagnóstico es clínico: lesión activa junto a cicatriz, con inflamación del vítreo. La serología lo apoya. Una IgG negativa con defensas normales casi lo excluye.',
      laboratorio: 'IgG e IgM. Si el cuadro es atípico, PCR de humor acuoso: su sensibilidad varía mucho entre estudios, así que negativa no descarta. El siguiente paso es comparar anticuerpos del ojo y de la sangre (coeficiente de Goldmann-Witmer).',
      dx_diferencial: 'Necrosis retiniana aguda, sífilis, tuberculosis, sarcoidosis y linfoma.',
      tx_medico: 'No todas se tratan. Sí: lesión que amenaza la mácula, la papila o el haz que las une, vitritis intensa o defensas bajas. Una lesión pequeña en la periferia con defensas normales puede vigilarse: suele ceder sola en 4 a 8 semanas.',
      tx_farmacologico: 'Cotrimoxazol 160/800 mg cada 12 h por 4 a 6 semanas; en un ensayo dio resultados iguales al esquema clásico. Clásico: pirimetamina 100 mg el primer día y luego 25 mg cada 12 h, sulfadiazina 4 g al día en 4 tomas y ácido folínico 15 mg al día. Alergia a sulfas: azitromicina con pirimetamina. Prednisona solo con defensas normales, unos 3 días después del antimicrobiano, y se retira antes que él.',
      tx_intervencionista: 'Clindamicina 1 mg con o sin dexametasona 400 µg dentro del ojo: opción si la lesión está junto a la mácula o la papila, o si no se tolera el tratamiento sistémico.',
      criterios_tips: 'No dar corticoide sin antimicrobiano. Ningún fármaco elimina los quistes: se avisa desde el inicio que puede volver.',
      seguimiento_ambulatorio: 'Con recaídas frecuentes o cerca de la mácula, cotrimoxazol 160/800 mg cada tercer día por al menos 12 meses: en un ensayo hubo recaída en 6,6 % contra 23,8 % sin él, y el efecto se pierde al suspenderlo. Enseñar a volver el mismo día si reaparecen las moscas.',
      pronostico: 'Depende del sitio de la cicatriz. En la mácula, la pérdida central queda.',
      algoritmo: ['Lesión blanca junto a cicatriz', 'IgG y sífilis', '¿Mácula, papila, vitritis o defensas bajas?', 'Antimicrobiano 4 a 6 semanas', 'Prednisona después, nunca sola', '¿Recae? Profilaxis']
    },
    {
      nombre: 'Toxoplasmosis con defensas bajas o embarazo', color: '#4a7a5c',
      definicion: 'Dos situaciones en las que cambian la decisión, la duración y los fármacos.',
      clinica: 'Con defensas bajas las lesiones son grandes, en los dos ojos o en varios sitios, con poca turbidez del vítreo y a veces sin cicatriz. Pueden confundirse con una retinitis por virus.',
      criterios_dx: 'Defensas bajas: lesión compatible con PCR del ojo temprana, porque los anticuerpos fallan más. Embarazo: distinguir una recaída, que casi no pone en riesgo al feto, de una infección reciente, que sí.',
      laboratorio: 'VIH y CD4. En el embarazo, IgG, IgM y avidez para fechar la infección.',
      imagen: 'En el VIH, resonancia de cráneo para buscar toxoplasmosis cerebral.',
      tx_medico: 'Con defensas bajas se trata siempre y por vía sistémica, para proteger también el otro ojo y el cerebro. En el embarazo, decidir con medicina materno-fetal.',
      tx_farmacologico: 'Defensas bajas: los mismos antimicrobianos por 6 semanas o más y luego profilaxis secundaria, que en el VIH puede suspenderse con más de 200 CD4 por 6 meses. Embarazo con infección reciente sin afectación fetal: espiramicina 1 g cada 8 h. Con infección fetal confirmada: pirimetamina, sulfadiazina y ácido folínico después de la semana 18.',
      criterios_tips: 'Defensas bajas: evitar el corticoide sistémico y no dejar solo el tratamiento dentro del ojo. Embarazo: sin pirimetamina en el primer trimestre.',
      criterios_trasplante: 'Infectología con defensas bajas; medicina materno-fetal en toda infección reciente del embarazo.',
      algoritmo: ['¿Defensas bajas? Tratar siempre', 'Resonancia en el VIH', '6 semanas o más', 'Profilaxis', '¿Embarazo? Fechar la infección', 'Materno-fetal']
    },
    {
      nombre: 'Necrosis retiniana aguda', color: '#8c2e3a',
      figura: 'necrosis',
      definicion: 'Retinitis por varicela-zóster o herpes simple que destruye la retina en días. Es la urgencia del tema.',
      epidemiologia: 'Rara: un caso por cada 1,6 a 2 millones de habitantes al año. Suele dar en personas con defensas normales. Al inicio afecta los dos ojos en 10 a 15 %, y hasta en 33 % con el tiempo.',
      factores_riesgo: ['Zóster o varicela recientes', 'Herpes previo', 'Encefalitis o meningitis por herpes, aun años antes'],
      clinica: 'Baja de visión, moscas, ojo rojo y molestia con la luz. En el fondo, zonas blancas en la periferia que se juntan y avanzan en círculo, con arterias tapadas y vítreo turbio.',
      criterios_dx: 'Retinitis necrosante de la periferia, más una de dos: PCR positiva para herpes simple o varicela-zóster, o el cuadro típico completo (avance circular, vasos envainados o tapados y vitritis). La serología de sífilis debe ser negativa.',
      laboratorio: 'PCR de humor acuoso para herpes simple, varicela-zóster, citomegalovirus y Toxoplasma. Detecta el virus en 79 a 100 %. Creatinina antes y durante el antiviral. Punción lumbar si hay datos de encefalitis.',
      dx_diferencial: 'Citomegalovirus, toxoplasmosis grave, sífilis, linfoma y Behçet. Con defensas muy bajas hay una forma sin casi inflamación y de peor evolución: la necrosis retiniana externa progresiva.',
      tx_medico: 'Tratar hoy, sin esperar la PCR. Hidratar y ajustar la dosis al riñón.',
      tx_farmacologico: 'Aciclovir 10 mg/kg intravenoso cada 8 h, o valaciclovir 2 g oral cada 8 h, que alcanza niveles parecidos. Después, antiviral oral por 3 a 4 meses para proteger el otro ojo. La prednisona, 0,5 mg/kg al día, puede agregarse de 24 a 48 h después del antiviral; no hay ensayos que demuestren su beneficio.',
      tx_intervencionista: 'Foscarnet 2,4 mg dentro del ojo, además del sistémico y nunca en su lugar. El láser preventivo es discutido. El desprendimiento se opera.',
      criterios_uci: 'Todo caso. Si hay fiebre, confusión o convulsiones, tratar también como encefalitis herpética.',
      criterios_tips: 'No dar corticoide antes del antiviral. No confiar solo en la inyección: deja sin protección al otro ojo.',
      seguimiento_ambulatorio: 'Fondo de ojo frecuente y función renal. El desprendimiento suele llegar entre las 3 semanas y los 5 meses. El otro ojo se afecta casi siempre en los primeros 5 meses.',
      pronostico: 'Malo si se retrasa: el desprendimiento de retina ocurre en 20 a 85 % de los ojos tratados.',
      algoritmo: ['Zonas blancas en la periferia', 'PCR del ojo', 'Antiviral hoy', 'Foscarnet en el ojo', 'Corticoide 24 a 48 h después', 'Oral 3 a 4 meses']
    },
    {
      nombre: 'Retinitis por citomegalovirus', color: '#a8553a',
      figura: 'necrosis',
      definicion: 'Retinitis lenta de las personas con defensas muy bajas. Quita la visión sin doler.',
      factores_riesgo: ['VIH con menos de 50 CD4', 'Trasplante de médula o de órgano', 'Quimioterapia o linfoma', 'Inmunosupresores', 'Corticoide dentro del ojo'],
      clinica: 'Al inicio no hay síntomas. Después, moscas, destellos y manchas ciegas. En el fondo, zonas blancas con hemorragia que siguen los vasos, o un borde granular en la periferia, con el vítreo casi claro.',
      criterios_dx: 'En el VIH basta el aspecto visto por oftalmología. La poca turbidez del vítreo la separa de la necrosis retiniana aguda y de la toxoplasmosis.',
      laboratorio: 'CD4 y carga viral del VIH. Si hay duda, PCR de humor acuoso. La PCR en sangre no confirma ni descarta la enfermedad del ojo. Biometría y creatinina durante el tratamiento.',
      dx_diferencial: 'Herpes simple, varicela-zóster, toxoplasmosis, sífilis y manchas algodonosas del VIH.',
      tx_medico: 'Recuperar las defensas es parte del tratamiento. En el VIH, los antirretrovirales se inician a más tardar 1 a 2 semanas después del antiviral. Sin VIH, revisar con el tratante si se puede bajar la inmunosupresión.',
      tx_farmacologico: 'Lesión que amenaza la visión: ganciclovir 5 mg/kg intravenoso cada 12 h, o valganciclovir 900 mg oral cada 12 h, de 14 a 21 días; luego valganciclovir 900 mg al día. Puede sumarse inyección intravítrea. Lesión de la periferia: valganciclovir oral. Las dosis por función renal están en la calculadora de Citomegalovirus y toxoplasmosis.',
      criterios_uci: 'Lesión cerca de la mácula o de la papila: iniciar hoy.',
      criterios_tips: 'No dar valganciclovir para prevenirla en el VIH: la prevención son los antirretrovirales.',
      seguimiento_ambulatorio: 'Con VIH, el mantenimiento se suspende con 3 a 6 meses de tratamiento, lesiones inactivas y más de 100 CD4 por 3 a 6 meses, de acuerdo con oftalmología. Si la visión baja al subir las defensas, pensar en uveítis por recuperación inmune.',
      pronostico: 'Sin tratamiento destruye la retina en no más de 6 meses.',
      algoritmo: ['CD4 menor de 50 o trasplante', 'Fondo de ojo aun con pocas moscas', '¿Amenaza la mácula?', 'Ganciclovir o valganciclovir', 'Recuperar defensas', 'Mantenimiento']
    },
    {
      nombre: 'Coriorretinitis por sífilis', color: '#7a4a2e',
      definicion: 'La gran imitadora del fondo de ojo. Puede dar uveítis posterior, panuveítis, retinitis, vasculitis o neurorretinitis en cualquier etapa.',
      epidemiologia: 'De 2 a 3 % de las personas con sífilis tiene síntomas en el ojo. Es más frecuente con VIH.',
      clinica: 'Moscas y visión borrosa, con o sin erupción en palmas y plantas. Una placa amarillenta grande en el polo posterior, o puntos blancos sobre la retina, la sugieren mucho.',
      criterios_dx: 'Inflamación del ojo con pruebas treponémica y no treponémica positivas, sin otra causa. Ningún aspecto del fondo la descarta: por eso se busca en todos.',
      laboratorio: 'Las dos pruebas serológicas, con títulos, y VIH. Punción lumbar si hay datos neurológicos o de pares craneales; con el ojo como único sitio afectado y confirmado, no es necesaria antes de tratar.',
      tx_farmacologico: 'Penicilina G cristalina, 18 a 24 millones de unidades intravenosas al día, de 10 a 14 días, aunque el líquido cefalorraquídeo sea normal. Con alergia, ceftriaxona 1 a 2 g al día por 10 a 14 días. El corticoide no ha demostrado beneficio; si oftalmología lo pide, va junto con el antibiótico.',
      criterios_uci: 'Baja de visión, sordera nueva o datos neurológicos: hospital hoy.',
      criterios_tips: 'No tratar con penicilina benzatínica sola.',
      seguimiento_ambulatorio: 'Avisar que puede haber fiebre y peor visión en las primeras 24 h por la reacción de Jarisch-Herxheimer. El título no treponémico debe bajar al menos 4 veces. Estudiar a las parejas.',
      algoritmo: ['Serología en toda coriorretinitis', 'VIH', '¿Datos neurológicos? Punción', 'Penicilina intravenosa', 'Parejas y notificación', 'Títulos']
    },
    {
      nombre: 'Tuberculosis en la retina y la coroides', color: '#8a6a2e',
      figura: 'tb',
      definicion: 'Inflamación relacionada con la tuberculosis, casi siempre sin enfermedad pulmonar activa ni bacilo demostrado. Es un diagnóstico de probabilidad.',
      clinica: 'Tres formas típicas: lesiones amarillas que avanzan como serpiente (coroiditis serpiginosa), un nódulo en la coroides (tuberculoma) y una vasculitis que tapa venas y sangra. Preguntar por contacto, tos, fiebre y pérdida de peso.',
      criterios_dx: 'Una forma típica en el ojo, más prueba de tuberculosis: histología o microbiología, IGRA positiva o tuberculina positiva. La coroiditis de varios focos solo cuenta si hay tuberculosis activa en otro sitio. Antes, descartar sífilis y sarcoidosis.',
      laboratorio: 'IGRA o tuberculina: indican contacto, no enfermedad del ojo, y pueden ser negativas hasta en 30 % de la tuberculosis fuera del pulmón. VIH siempre. Muestras respiratorias si el tórax es anormal.',
      imagen: 'Radiografía de tórax; tomografía si es normal y la sospecha sigue.',
      dx_diferencial: 'Placa por sífilis, epiteliopatía placoide, sarcoidosis, Behçet y metástasis en la coroides.',
      tx_medico: 'El umbral para tratar depende de la forma: bajo en la serpiginosa y el tuberculoma, intermedio en la vasculitis y alto si solo hay uveítis intermedia. Decidirlo entre oftalmología e infectología.',
      tx_farmacologico: 'Esquema habitual de 6 meses: isoniazida, rifampicina, pirazinamida y etambutol por 2 meses, y luego isoniazida y rifampicina por 4. Un ensayo halló que 6 meses no son inferiores a 9, aunque la enfermedad de la coroides pareció favorecerse con más tiempo. El corticoide se agrega según la inflamación.',
      criterios_tips: 'No tratar solo por una IGRA positiva. No empezar inmunosupresor en una lesión serpiginosa sin haber buscado tuberculosis.',
      seguimiento_ambulatorio: 'Puede empeorar al inicio sin que sea fracaso: es una reacción paradójica, y se maneja con corticoide. Con etambutol, revisar visión y colores. Un tuberculoma que no mejora en 1 a 3 meses obliga a buscar un tumor.',
      pronostico: 'En un ensayo de 2025 con 76 adultos de una zona endémica, con uveítis activa e IGRA positiva, 81 % resolvió la inflamación con tratamiento antituberculoso y corticoide, contra 51 % con corticoide solo. Recayó 6 % contra 29 %. Es un estudio pequeño y no se puede trasladar sin más a zonas con pocos casos.',
      algoritmo: ['Forma típica en el ojo', 'Sífilis y VIH', 'IGRA y tórax', '¿Umbral bajo, medio o alto?', 'Decisión conjunta', '6 meses o más']
    },
    {
      nombre: 'Candida en el ojo', color: '#3d5a73',
      definicion: 'Siembra de Candida desde la sangre. Empieza en la coroides y la retina y puede pasar al vítreo; entonces es endoftalmitis.',
      epidemiologia: 'En un metanálisis de 8599 personas con candidemia, 10,7 % tuvo alguna lesión en el ojo y 1,8 % endoftalmitis confirmada por la forma de la lesión.',
      factores_riesgo: ['Candidemia por C. albicans', 'Nutrición parenteral', 'Catéter central que no se retira', 'Drogas intravenosas', 'Cáncer'],
      clinica: 'Moscas, visión borrosa o ningún síntoma, sobre todo si está intubado. En el fondo, lesiones blancas y algodonosas que pueden crecer hacia el vítreo como bolas de algodón.',
      criterios_dx: 'Lesión típica en una persona con candidemia. La guía de infectología pide fondo de ojo dilatado a todos en la primera semana de tratamiento, y en el neutropénico al recuperar neutrófilos. La academia estadounidense de oftalmología lo limita a quien tiene síntomas o datos en el ojo. Quien no puede referir síntomas debe revisarse.',
      laboratorio: 'Hemocultivos, especie y sensibilidad a azoles. Sin candidemia demostrada, la muestra del vítreo por vitrectomía rinde más que la punción.',
      tx_farmacologico: 'Sin afectar el vítreo y con aislado sensible: fluconazol 800 mg de carga y luego 400 a 800 mg al día, o voriconazol 400 mg intravenoso cada 12 h por 2 dosis y luego 300 mg cada 12 h. Resistente a azoles: anfotericina B liposomal 3 a 5 mg/kg al día, con o sin flucitosina. Mácula o vítreo afectados: además, anfotericina B 5 a 10 µg o voriconazol 100 µg dentro del ojo. Al menos 4 a 6 semanas.',
      tx_intervencionista: 'Vitrectomía si hay vitritis. Retirar el catéter cuando sea posible.',
      criterios_uci: 'Mácula o vítreo afectados: tratamiento dentro del ojo hoy.',
      criterios_tips: 'No dejar una equinocandina como único fármaco: casi no entra al vítreo.',
      seguimiento_ambulatorio: 'Fondo de ojo repetido: la duración se decide por la resolución de las lesiones. Niveles de voriconazol y pruebas hepáticas.',
      algoritmo: ['Candidemia', 'Fondo de ojo', '¿Mácula o vítreo?', 'Azol si es sensible', 'Inyección y vitrectomía si hace falta', '4 a 6 semanas o más']
    },
    {
      nombre: 'Bartonella: papila hinchada con estrella', color: '#5a6b2e',
      definicion: 'La enfermedad por arañazo de gato puede inflamar la papila y la retina vecina. Se llama neurorretinitis.',
      clinica: 'Baja de visión en un ojo, 2 a 3 semanas después de fiebre y ganglios. Primero se ve la papila hinchada; la estrella de exudados en la mácula aparece 1 a 2 semanas después.',
      criterios_dx: 'Persona joven con contacto con gatos, neurorretinitis y serología positiva para Bartonella henselae. La falta de estrella en la primera visita no la descarta.',
      laboratorio: 'IgG e IgM por inmunofluorescencia. Puede cruzar con Coxiella, Chlamydophila y Brucella. Serología de sífilis en todos.',
      dx_diferencial: 'Sífilis, toxoplasmosis, tuberculosis, sarcoidosis, Lyme, rickettsiosis, dengue y Behçet. Si es en los dos ojos, medir la presión arterial: la hipertensión grave también da papila hinchada y estrella.',
      tx_medico: 'En personas con defensas normales suele ceder sola. Se tratan los casos con amenaza a la visión, la enfermedad sistémica grave y las defensas bajas.',
      tx_farmacologico: 'Doxiciclina 100 mg oral cada 12 h por 2 a 4 semanas. En casos graves, sumar rifampicina 300 mg cada 12 h. Con defensas bajas, 4 meses. El corticoide oral puede sumarse al antibiótico si hay mucha inflamación.',
      criterios_tips: 'No llamarla neuritis óptica sin mirar la mácula.',
      seguimiento_ambulatorio: 'Los exudados desaparecen en 8 a 12 semanas; a veces tardan un año.',
      pronostico: 'Bueno: la mayoría recupera la visión en semanas o meses.',
      algoritmo: ['Papila hinchada en un ojo', '¿Gatos, fiebre, ganglios?', 'Presión arterial y sífilis', 'Serología de Bartonella', '¿Amenaza la visión? Doxiciclina', 'Revisar la mácula en 2 semanas']
    },
    {
      nombre: 'Dengue, Nilo occidental y otros virus de mosquito', color: '#2f6673',
      definicion: 'Los flavivirus pueden inflamar la mácula o la coroides al ceder la fiebre.',
      epidemiologia: 'La maculopatía por dengue se informó en 10 % de los hospitalizados en algunas epidemias; depende del serotipo.',
      clinica: 'Dengue: mancha central o visión borrosa entre 3 y 11 días después de iniciar la fiebre, a menudo en los dos ojos, con hemorragias en la mácula. Nilo occidental: moscas y manchas redondas en línea en los dos ojos, sobre todo en mayores de 50 años o con diabetes y con datos neurológicos.',
      criterios_dx: 'Síntomas del ojo en los días que siguen a una fiebre compatible, con prueba positiva para el virus y sin otra causa.',
      laboratorio: 'Dengue: antígeno NS1 o PCR en los primeros 5 días; después, IgM. Nilo occidental: IgM en suero o líquido cefalorraquídeo. Puede haber reacción cruzada entre estos virus. Plaquetas en el dengue.',
      dx_diferencial: 'Sífilis, tuberculosis y retinopatía diabética, que puede coexistir en el Nilo occidental.',
      tx_medico: 'De sostén. La mayoría de los casos por dengue mejora en 2 a 4 semanas. El corticoide se ha usado en casos graves, sin ensayos que lo respalden; lo decide oftalmología.',
      criterios_uci: 'Mancha ciega nueva o baja de visión tras un dengue: fondo de ojo pronto y cuenta de plaquetas.',
      criterios_tips: 'No dar aspirina ni otros antiinflamatorios en el dengue.',
      seguimiento_ambulatorio: 'Zika en el embarazo: el recién nacido necesita revisión de la retina.',
      algoritmo: ['Fiebre reciente y mancha ciega', 'Plaquetas', 'Prueba del virus', 'Descartar sífilis', 'Fondo de ojo', 'Revisar en 2 a 4 semanas']
    },
    {
      nombre: 'Sarcoidosis en el fondo del ojo', color: '#7a5a3a',
      definicion: 'Inflamación con granulomas en vítreo, venas y coroides. El ojo puede avisar antes que el pulmón.',
      clinica: 'Moscas en los dos ojos, de evolución lenta. En el fondo, bolas en el vítreo, venas con manchas en gota de cera y muchos focos pequeños en la periferia. Preguntar por tos, nódulos en la piel y parálisis facial.',
      criterios_dx: 'Definida: biopsia compatible y uveítis típica. Presunta: sin biopsia, con adenopatías hiliares en los dos lados y dos signos típicos del ojo. Antes hay que descartar las demás causas con granulomas, sobre todo tuberculosis y sífilis.',
      laboratorio: 'Calcio, creatinina y pruebas hepáticas. IGRA o tuberculina, que suelen ser negativas. La enzima convertidora y la lisozima apoyan, pero no confirman.',
      imagen: 'Radiografía de tórax y, si es normal con sospecha alta, tomografía.',
      dx_diferencial: 'Tuberculosis, sífilis, coriorretinopatía en perdigonada y linfoma.',
      tx_medico: 'Corticoide local o sistémico según el sitio y la gravedad, con ahorrador si se prolonga. El manejo completo está en el tema de Sarcoidosis.',
      criterios_tips: 'Tuberculina positiva: no llamarla sarcoidosis sin descartar tuberculosis.',
      criterios_trasplante: 'Neumología, y cardiología si el electrocardiograma es anormal.',
      algoritmo: ['Moscas en los dos ojos', 'Tórax', 'Sífilis y tuberculosis', 'Biopsia del sitio más accesible', 'Buscar corazón, nervios y calcio', 'Tratar']
    },
    {
      nombre: 'Behçet en la retina', color: '#a83a5a',
      definicion: 'Vasculitis que tapa arterias y venas de la retina en brotes. Cada brote deja daño.',
      epidemiologia: 'La inflamación del ojo empieza entre los 20 y los 30 años y es el primer dato de la enfermedad en 20 %. Es más grave en hombres.',
      clinica: 'Brotes de visión borrosa que terminan afectando los dos ojos. Aftas en la boca, úlceras genitales, lesiones de la piel y trombosis.',
      criterios_dx: 'Criterios internacionales: lesión del ojo, aftas orales y aftas genitales valen 2 puntos cada una; piel, vasos, sistema nervioso y prueba de patergia, 1 cada una. Se clasifica con 4 o más. En el fondo, retinitis blanca que se resuelve y vasos tapados, sin cicatriz vecina. Pus delante del iris que se mueve con la posición lo apoya mucho.',
      dx_diferencial: 'Necrosis retiniana aguda, sífilis, tuberculosis y lupus.',
      tx_medico: 'Panuveítis o retina afectada: siempre inmunosupresor con el corticoide, no corticoide solo.',
      tx_farmacologico: 'Con amenaza a la visión: corticoide en dosis altas más un anti-TNF, infliximab 5 mg/kg intravenoso o adalimumab 80 mg y luego 40 mg cada 14 días. El interferón alfa es una opción. Azatioprina 2,5 mg/kg al día en formas menos graves.',
      criterios_uci: 'Baja súbita de visión, o cefalea intensa que sugiera trombosis venosa cerebral.',
      criterios_tips: 'Antes del anti-TNF, tuberculosis. No usar ciclofosfamida: es más tóxica y menos eficaz que los biológicos.',
      algoritmo: ['Aftas y visión borrosa', 'Fondo de ojo', 'Sífilis y tuberculosis', 'Corticoide y anti-TNF', 'Reumatología', 'Prevenir el siguiente brote']
    },
    {
      nombre: 'Vogt-Koyanagi-Harada', color: '#5a3a7a',
      definicion: 'Ataque inmune contra las células con pigmento: ojo, meninges, oído y piel.',
      clinica: 'Cefalea, cuello rígido y zumbido; días después, visión borrosa en los dos ojos por líquido bajo la retina. El vitiligo, las canas en mechón y la caída del pelo llegan a los 2 o 3 meses.',
      criterios_dx: 'Coroiditis difusa en los dos ojos con líquido bajo la retina, sin cirugía ni golpe penetrante previos y sin otra causa. Los datos de meninges, oído y piel completan el cuadro.',
      laboratorio: 'Serología de sífilis y prueba de tuberculosis. Si se hace punción lumbar por la cefalea, puede haber pleocitosis.',
      dx_diferencial: 'Oftalmía simpática (hay cirugía o herida previa), escleritis posterior, sífilis, linfoma y meningitis infecciosa.',
      tx_medico: 'Corticoide sistémico desde el inicio, con descenso lento durante 6 meses o más: con menos de 6 meses recayó 58,8 %, contra 11,1 % con más tiempo. A menudo se suma un ahorrador, como azatioprina, metotrexato, micofenolato o ciclosporina.',
      criterios_uci: 'Baja de visión en los dos ojos con cefalea: hospital hoy, para separar meningitis de este síndrome.',
      criterios_tips: 'No suspender el corticoide cuando mejora la visión.',
      pronostico: 'Sin control pasa a una fase crónica con recaídas, y el fondo pierde color.',
      algoritmo: ['Cefalea, zumbido y visión borrosa', '¿Herida o cirugía previa?', 'Punción si parece meningitis', 'Sífilis y tuberculosis', 'Corticoide', '6 meses o más']
    },
    {
      nombre: 'Coriorretinopatía en perdigonada', color: '#8a7a3a',
      definicion: 'Inflamación crónica de los dos ojos, sin enfermedad en el resto del cuerpo. Recibe el nombre por sus manchas claras dispersas.',
      epidemiologia: 'Empieza en promedio a los 53 años. Más de 95 % tiene HLA-A29.',
      clinica: 'Moscas, visión borrosa y mala visión de noche, con ojo blanco y sin dolor. La agudeza puede ser normal mientras se pierde el campo visual.',
      criterios_dx: 'Manchas claras en los dos ojos, vitritis leve y HLA-A29 positivo. El HLA solo no basta: lo tiene de 7 a 9 % de la población de origen europeo.',
      laboratorio: 'HLA-A29, serología de sífilis e IGRA. Un HLA-A29 negativo obliga a buscar otra causa.',
      imagen: 'Radiografía de tórax para descartar sarcoidosis.',
      dx_diferencial: 'Sarcoidosis, tuberculosis, sífilis y linfoma.',
      tx_medico: 'El corticoide solo ayuda al inicio. Casi todos necesitan un ahorrador o un biológico; no hay ensayos clínicos propios de esta enfermedad que definan cuál.',
      criterios_tips: 'No dar de alta por tener agudeza 20/20.',
      seguimiento_ambulatorio: 'Campo visual y electrorretinograma: detectan el daño antes que la agudeza.',
      algoritmo: ['Moscas en los dos ojos, sin dolor', 'HLA-A29', 'Sífilis, IGRA y tórax', 'Ahorrador de corticoide', 'Campo visual periódico']
    },
    {
      nombre: 'Epiteliopatía placoide multifocal aguda', color: '#4a5a7a',
      definicion: 'Placas claras en el polo posterior de los dos ojos en una persona joven, a menudo después de una virosis.',
      epidemiologia: 'Edad media de 27 años; tres de cada cuatro casos aparecen entre los 16 y los 40.',
      clinica: 'Visión borrosa y manchas ciegas en días, casi sin moscas ni dolor. La pregunta que importa es por cefalea, debilidad, visión doble o convulsiones.',
      criterios_dx: 'Placas planas de color crema en los dos ojos, casi sin vitritis y con un patrón típico en la angiografía, tras descartar sífilis y tuberculosis.',
      laboratorio: 'Serología de sífilis e IGRA. Líquido cefalorraquídeo si hay cefalea intensa o déficit.',
      imagen: 'Resonancia de cráneo con cefalea o déficit; angiorresonancia si se sospecha vasculitis cerebral.',
      dx_diferencial: 'Placa por sífilis, coroiditis serpiginosa por tuberculosis y Vogt-Koyanagi-Harada.',
      tx_medico: 'Muchos casos ceden solos en semanas. Oftalmología decide si trata, según la mácula.',
      tx_farmacologico: 'En la fase aguda se recomienda prednisolona 1 mg/kg al día, con descenso en semanas. Con déficit neurológico, metilprednisolona intravenosa y luego corticoide oral por al menos 3 meses.',
      criterios_uci: 'Cefalea intensa o déficit neurológico: puede haber vasculitis cerebral e ictus.',
      criterios_tips: 'Una recaída no es lo habitual: repetir la búsqueda de tuberculosis.',
      algoritmo: ['Joven con manchas ciegas', '¿Cefalea o déficit?', 'Resonancia', 'Sífilis e IGRA', 'Corticoide según el caso', '¿Recae? Tuberculosis']
    },
    {
      nombre: 'Linfoma que parece uveítis', color: '#6b2e2e',
      definicion: 'Linfoma de células B grandes en el vítreo y la retina. Es una forma de linfoma del sistema nervioso.',
      epidemiologia: 'Edad media de 60 años. Un tercio ya tiene el cerebro afectado al diagnóstico, y de 50 a 90 % lo tendrá en el primer año. El diagnóstico suele tardar más de 12 meses.',
      clinica: 'Moscas y visión borrosa con ojo blanco y sin dolor. Mejora con corticoide y regresa al bajarlo. Preguntar por cambios de conducta, memoria, marcha y cefalea.',
      criterios_dx: 'Uveítis crónica con vítreo turbio después de los 50 años, con lesiones amarillas bajo la retina. Se confirma con células del vítreo, casi siempre por vitrectomía.',
      laboratorio: 'En el líquido del ojo: citología, citometría de flujo, relación entre interleucina 10 y 6, y mutación de MYD88. Una muestra negativa puede tener que repetirse. VIH.',
      imagen: 'Resonancia de cráneo con contraste en todos. Tomografía por emisión de positrones para buscar otros sitios.',
      dx_diferencial: 'Sarcoidosis, tuberculosis, sífilis, toxoplasmosis y perdigonada.',
      tx_medico: 'Si es posible, suspender el corticoide al menos 2 semanas antes de la vitrectomía, porque borra las células. El tratamiento es de hematología con oftalmología: metotrexato o rituximab dentro del ojo, metotrexato sistémico en dosis altas o radioterapia, según la extensión.',
      criterios_tips: 'No aceptar como prueba de uveítis que haya mejorado con corticoide.',
      criterios_trasplante: 'Hematología desde la sospecha firme, aunque la resonancia sea normal.',
      seguimiento_ambulatorio: 'Resonancia y exploración neurológica periódicas.',
      algoritmo: ['Mayor de 50 y vítreo turbio', '¿Mejora y recae?', 'Resonancia', 'Suspender corticoide si se puede', 'Vitrectomía', 'Hematología']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'Escribe en la nota la agudeza de cada ojo, qué causas ya se descartaron y quién revisa el fondo y cuándo. La mitad de los errores de este tema son resultados que nadie recogió.',
    parametros: [
      'Necrosis retiniana: fondo de ojo frecuente, creatinina e hidratación con aciclovir',
      'Citomegalovirus: biometría y creatinina con ganciclovir o valganciclovir',
      'Toxoplasmosis: biometría con pirimetamina; erupción, potasio y creatinina con cotrimoxazol',
      'Tuberculosis: pruebas hepáticas; visión y colores con etambutol',
      'Candida: hemocultivos hasta que sean negativos y fondo de ojo hasta la resolución',
      'Corticoide: presión arterial, glucosa, presión del ojo y plan de descenso escrito',
      'Anti-TNF: tuberculosis resuelta antes de la primera dosis'
    ],
    criterios_uci_general: 'Zonas blancas de retina que avanzan, lesión junto a la mácula o la papila, vítreo turbio con candidemia, baja de visión en los dos ojos con cefalea, o cualquier déficit neurológico.',
    criterios_tips_general: 'No dar corticoide sin serología de sífilis ni fondo de ojo. No tratar una IGRA o una IgG de Toxoplasma positivas sin una lesión compatible. No descartar la enfermedad porque el ojo esté blanco y no duela.',
    criterios_trasplante_general: 'Hoy: necrosis retiniana, defensas bajas con síntomas, candidemia con síntomas, sospecha de Vogt-Koyanagi-Harada. En 24 a 72 horas: toxoplasmosis con visión estable, neurorretinitis. En semanas: cicatriz antigua sin síntomas, sospecha de perdigonada.',
    prevencion: '<strong>Toxoplasma:</strong> carne bien cocida, verduras lavadas, guantes para tierra y arena de gato. <strong>VIH:</strong> prueba a tiempo y antirretrovirales. <strong>Bartonella:</strong> lavar los arañazos y evitar gatos callejeros. <strong>Candida:</strong> retirar el catéter que no hace falta. <strong>Sífilis:</strong> estudio de las parejas.'
  }
};

export const compCites = {
  'Primer contacto: moscas y visión borrosa': { criterios_dx: [1, 9, 10], dx_diferencial: [10], criterios_tips: [1, 4] },
  'Antes del corticoide o del inmunosupresor': { criterios_dx: [1, 8, 10], dx_diferencial: [24], tx_medico: [25], tx_farmacologico: [25], criterios_tips: [1], seguimiento_ambulatorio: [20] },
  'Toxoplasmosis ocular': { definicion: [1, 2], epidemiologia: [1], factores_riesgo: [1, 2], clinica: [1, 2], criterios_dx: [1, 2], laboratorio: [1, 2], dx_diferencial: [1, 2], tx_medico: [1], tx_farmacologico: [1, 2], tx_intervencionista: [1, 2], criterios_tips: [1, 2], seguimiento_ambulatorio: [1] },
  'Toxoplasmosis con defensas bajas o embarazo': { clinica: [1], criterios_dx: [1, 2], laboratorio: [2], imagen: [2], tx_medico: [1], tx_farmacologico: [1, 2], criterios_tips: [1, 2] },
  'Necrosis retiniana aguda': { definicion: [4], epidemiologia: [4, 5], factores_riesgo: [4, 5], clinica: [4], criterios_dx: [4], laboratorio: [4], dx_diferencial: [4], tx_medico: [4], tx_farmacologico: [4, 5, 6], tx_intervencionista: [4, 5], criterios_tips: [4], seguimiento_ambulatorio: [5], pronostico: [5] },
  'Retinitis por citomegalovirus': { factores_riesgo: [3], clinica: [3], criterios_dx: [3, 7], laboratorio: [3, 7], dx_diferencial: [3, 7], tx_medico: [7], tx_farmacologico: [7], criterios_tips: [7], seguimiento_ambulatorio: [3, 7], pronostico: [7] },
  'Coriorretinitis por sífilis': { definicion: [8], epidemiologia: [8], clinica: [8, 10], criterios_dx: [8, 9], laboratorio: [8, 9], tx_farmacologico: [8, 9], seguimiento_ambulatorio: [8, 9] },
  'Tuberculosis en la retina y la coroides': { definicion: [10], clinica: [10, 11], criterios_dx: [10, 11], laboratorio: [10, 12], dx_diferencial: [10], tx_medico: [10], tx_farmacologico: [10, 12], criterios_tips: [10, 12], seguimiento_ambulatorio: [10, 13], pronostico: [12] },
  'Candida en el ojo': { definicion: [14, 16], epidemiologia: [15], factores_riesgo: [15, 16], criterios_dx: [14, 16], laboratorio: [14], tx_farmacologico: [14], tx_intervencionista: [14], criterios_tips: [14, 16], seguimiento_ambulatorio: [14, 16] },
  'Bartonella: papila hinchada con estrella': { definicion: [17], clinica: [17], criterios_dx: [17], laboratorio: [17], dx_diferencial: [17], tx_medico: [17], tx_farmacologico: [17], seguimiento_ambulatorio: [17], pronostico: [17] },
  'Dengue, Nilo occidental y otros virus de mosquito': { definicion: [18], epidemiologia: [18], clinica: [18], criterios_dx: [18], laboratorio: [18], tx_medico: [18] },
  'Sarcoidosis en el fondo del ojo': { clinica: [10, 19], criterios_dx: [19], laboratorio: [19], imagen: [19] },
  'Behçet en la retina': { epidemiologia: [20], clinica: [20], criterios_dx: [10, 20], tx_medico: [20], tx_farmacologico: [20], criterios_tips: [20] },
  'Vogt-Koyanagi-Harada': { definicion: [21], clinica: [21], criterios_dx: [21], laboratorio: [21], dx_diferencial: [21], tx_medico: [21], pronostico: [21] },
  'Coriorretinopatía en perdigonada': { epidemiologia: [22], clinica: [22], criterios_dx: [22], laboratorio: [22], imagen: [22], dx_diferencial: [22], tx_medico: [22], seguimiento_ambulatorio: [22] },
  'Epiteliopatía placoide multifocal aguda': { definicion: [10, 23], epidemiologia: [23], criterios_dx: [10, 23], laboratorio: [10, 23], imagen: [23], dx_diferencial: [10], tx_medico: [10], tx_farmacologico: [23], criterios_uci: [23], criterios_tips: [10] },
  'Linfoma que parece uveítis': { definicion: [24], epidemiologia: [24], clinica: [24], criterios_dx: [24], laboratorio: [24], imagen: [24], tx_medico: [24] }
};

export const estigmasTitulo = 'Frases que orientan';
export const estigmas = [
  { s: '«Veo moscas, y ya me habían dicho que tenía una cicatriz en ese ojo»', p: 'Toxoplasmosis ocular', desc: 'Recaída junto a la cicatriz. Fondo de ojo pronto y nada de prednisona sola.' },
  { s: '«Tuve zóster hace un mes y ahora veo borroso»', p: 'Necrosis retiniana aguda', desc: 'Antiviral hoy, antes del resultado de la PCR.' },
  { s: '«No me duele, solo veo manchitas» en una persona con VIH avanzado', p: 'Retinitis por citomegalovirus', desc: 'Con menos de 50 CD4, fondo de ojo hoy.' },
  { s: '«Me salieron manchas en las palmas y veo borroso»', p: 'Sífilis', desc: 'Dos pruebas serológicas, VIH y penicilina intravenosa.' },
  { s: '«Me arañó un gatito, tuve fiebre y se me nubló un ojo»', p: 'Bartonella', desc: 'La estrella en la mácula puede tardar 2 semanas.' },
  { s: '«Me duele la cabeza, me zumban los oídos y veo borroso con los dos ojos»', p: 'Vogt-Koyanagi-Harada', desc: 'Descartar meningitis y preguntar por cirugía del ojo.' },
  { s: '«Con la cortisona mejoro, pero cada vez que la bajan regresa» después de los 50 años', p: 'Linfoma', desc: 'Resonancia y muestra del vítreo.' }
];

export const escalaRefs = {
  'Lo que describe oftalmología: ¿en qué pensar? (calculadora disponible)': [1, 3, 4, 10, 17, 21, 22, 23, 24],
  'Toxoplasmosis ocular: ¿tratar u observar? (calculadora disponible)': [1, 2],
  'Tuberculosis ocular: umbral para tratar (calculadora disponible)': [10, 11, 12],
  'Candida en el ojo: ¿basta el antifúngico sistémico? (calculadora disponible)': [14, 16],
  'Antes del corticoide o el inmunosupresor (calculadora disponible)': [1, 4, 8, 10, 20, 24]
};
export const escalaCalc = {
  'Lo que describe oftalmología: ¿en qué pensar? (calculadora disponible)': 'corPatron',
  'Toxoplasmosis ocular: ¿tratar u observar? (calculadora disponible)': 'corToxo',
  'Tuberculosis ocular: umbral para tratar (calculadora disponible)': 'corTb',
  'Candida en el ojo: ¿basta el antifúngico sistémico? (calculadora disponible)': 'corCandida',
  'Antes del corticoide o el inmunosupresor (calculadora disponible)': 'corPausa'
};

export const compGroups = [
  { title: 'Decidir', items: ['Primer contacto: moscas y visión borrosa', 'Antes del corticoide o del inmunosupresor'] },
  { title: 'Infecciones de la retina', items: ['Toxoplasmosis ocular', 'Toxoplasmosis con defensas bajas o embarazo', 'Necrosis retiniana aguda', 'Retinitis por citomegalovirus', 'Bartonella: papila hinchada con estrella', 'Dengue, Nilo occidental y otros virus de mosquito'] },
  { title: 'Infecciones que llegan por la sangre', items: ['Coriorretinitis por sífilis', 'Tuberculosis en la retina y la coroides', 'Candida en el ojo'] },
  { title: 'Causas inmunes', items: ['Sarcoidosis en el fondo del ojo', 'Behçet en la retina', 'Vogt-Koyanagi-Harada', 'Coriorretinopatía en perdigonada', 'Epiteliopatía placoide multifocal aguda'] },
  { title: 'Lo que se disfraza', items: ['Linfoma que parece uveítis'] }
];

export const complicacionesIntro = 'Diecisiete fichas en cinco grupos. Las dos primeras sirven para cualquier paciente; las demás, para cuando ya hay una descripción del fondo de ojo.';

export const modalLabels = {
  itemName: 'Ficha',
  definicion: 'De qué se trata',
  epidemiologia: 'Datos que orientan',
  factores_riesgo: 'Quién tiene más riesgo',
  clinica: 'Qué preguntar y buscar',
  criterios_dx: 'Cómo se reconoce',
  laboratorio: 'Laboratorio',
  imagen: 'Imagen',
  complementarios: 'Otros estudios y medidas',
  dx_diferencial: 'No confundir',
  tx_medico: 'Qué hacer',
  tx_farmacologico: 'Fármacos',
  tx_intervencionista: 'Procedimientos',
  criterios_uci: 'Cuándo es urgente',
  criterios_tips: 'Lo que no se hace',
  criterios_trasplante: 'A quién referir',
  seguimiento_ambulatorio: 'Seguimiento',
  pronostico: 'Qué esperar',
  algoritmo: 'Pasos clave',
  monitorizacionTitulo: 'Qué vigilar',
  prevencion: 'Prevenir'
};

export const diagnosticoIntro = 'Oftalmología ve la lesión; el internista encuentra la causa. Las serologías se toman el mismo día, sin esperar la cita.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Clasificación' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: '¿Cómo están las defensas?', color: '#6b3d5a', target: 'definicion' },
  branches: [
    { title: 'Normales, una lesión', sub: 'Retina blanca', color: '#3f6b52', target: 'complicaciones', leaves: [
      { title: 'Junto a cicatriz', sub: 'Toxoplasmosis', color: '#3f6b52', target: 'complicaciones' },
      { title: 'Periferia que avanza', sub: 'Necrosis: hoy', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Papila y estrella', sub: 'Bartonella', color: '#5a6b2e', target: 'complicaciones' }
    ] },
    { title: 'Normales, varias lesiones', sub: 'Coroides amarilla', color: '#8a6a2e', target: 'complicaciones', leaves: [
      { title: 'Placas o serpiente', sub: 'Sífilis, tuberculosis', color: '#7a4a2e', target: 'complicaciones' },
      { title: 'Líquido, cefalea', sub: 'Vogt-Koyanagi-Harada', color: '#5a3a7a', target: 'complicaciones' },
      { title: 'Perdigones', sub: 'HLA-A29', color: '#8a7a3a', target: 'complicaciones' }
    ] },
    { title: 'Bajas o mayor de 50', sub: 'Más prisa', color: '#8c2e3a', target: 'complicaciones', leaves: [
      { title: 'Blanco y sangre', sub: 'Citomegalovirus', color: '#a8553a', target: 'complicaciones' },
      { title: 'Bolas de algodón', sub: 'Candida', color: '#3d5a73', target: 'complicaciones' },
      { title: 'Vítreo turbio que recae', sub: 'Linfoma', color: '#6b2e2e', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [1, 3, 4], laboratorio: [1, 4, 9, 10], no_invasivos: [1, 22], imagen: [2, 4, 23, 24] };
export const clasificacionCite = [1, 3, 10];
export const seguimientoCite = [5, 7, 10, 14];
export const figurasDefinicion = ['patrones'];
export const figurasClasificacion = ['necrosis'];

// Figuras: dibujo propio, 480 de ancho para que a 390 px el texto siga siendo legible.
const VERDE = '#3f6b52', AMBAR = '#8a6a2e', ROJO = '#8c2e3a', AZUL = '#3d5a73', MORADO = '#5a3a7a', CMV = '#a8553a';
const caja = (y, h, t1, t2, color, x = 6, w = 468) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 16}" y="${y + h / 2 - 5}" font-size="15" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 16}" y="${y + h / 2 + 15}" font-size="13.5" fill="var(--ink-dim)">${t2}</text>`;
const fila = (y, t, a, b, c) => `
  <line x1="6" y1="${y + 30}" x2="474" y2="${y + 30}" stroke="var(--line)"/>
  <text x="8" y="${y + 20}" font-size="13.5" font-weight="700" fill="var(--ink)">${t}</text>
  <text x="96" y="${y + 20}" font-size="13" fill="var(--ink)">${a}</text>
  <text x="226" y="${y + 20}" font-size="13" fill="var(--ink)">${b}</text>
  <text x="354" y="${y + 20}" font-size="13" fill="var(--ink)">${c}</text>`;
// Fondo de ojo: disco anaranjado, papila, mácula y cuatro arcadas; encima va la lesión.
const fondo = (cx, cy, lesion) => `
  <circle cx="${cx}" cy="${cy}" r="62" fill="#c8683a" stroke="var(--ink-dim)" stroke-width="1.5"/>
  ${[-1, 1].map(s => `<path d="M${cx + 26} ${cy} Q${cx + 12} ${cy + s * 34} ${cx - 34} ${cy + s * 40}" fill="none" stroke="#8c1f1f" stroke-width="2.4"/><path d="M${cx + 26} ${cy} Q${cx + 34} ${cy + s * 26} ${cx + 50} ${cy + s * 32}" fill="none" stroke="#8c1f1f" stroke-width="2"/>`).join('')}
  <circle cx="${cx - 14}" cy="${cy + 2}" r="7" fill="#9c4524"/>
  <circle cx="${cx + 26}" cy="${cy}" r="9" fill="#f3d79a"/>${lesion(cx, cy)}`;
const blob = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`;
const L = {
  toxo: (x, y) => blob(x - 30, y - 20, 11, '#fff8ec', 0.55) + blob(x - 30, y - 20, 8, '#fff8ec') + blob(x - 42, y - 12, 7, '#2a1a14') + blob(x - 43, y - 13, 3, '#e8d9b8'),
  necro: (x, y) => `<path d="M${x - 58} ${y - 14} A60 60 0 0 1 ${x + 30} ${y - 52} L${x + 22} ${y - 40} Q${x - 8} ${y - 50} ${x - 28} ${y - 34} Q${x - 42} ${y - 22} ${x - 44} ${y - 6} Z" fill="#fff8ec"/>` + blob(x - 44, y + 26, 7, '#fff8ec') + blob(x - 34, y + 42, 6, '#fff8ec'),
  cmv: (x, y) => `<path d="M${x - 48} ${y + 32} Q${x - 24} ${y + 22} ${x} ${y + 24} Q${x + 14} ${y + 26} ${x + 10} ${y + 38} Q${x - 14} ${y + 48} ${x - 40} ${y + 46} Z" fill="#fff3dc"/>` + [[-38, 36], [-26, 34], [-14, 40], [-4, 32], [4, 36], [-30, 43]].map(([a, b]) => blob(x + a, y + b, 3.6, '#8c1414')).join(''),
  tb: (x, y) => `<path d="M${x + 22} ${y + 16} Q${x + 6} ${y + 34} ${x - 10} ${y + 22} Q${x - 26} ${y + 10} ${x - 36} ${y + 24} Q${x - 46} ${y + 34} ${x - 50} ${y + 20}" fill="none" stroke="#f2dc8a" stroke-width="10" stroke-linecap="round"/><path d="M${x + 22} ${y + 16} Q${x + 6} ${y + 34} ${x - 10} ${y + 22}" fill="none" stroke="#7a5230" stroke-width="4" stroke-linecap="round"/>`,
  candida: (x, y) => [[-30, -16, 7], [-6, -30, 6], [-22, 26, 8], [6, 24, 5]].map(([a, b, r]) => blob(x + a, y + b, r + 4, '#ffffff', 0.4) + blob(x + a, y + b, r, '#ffffff')).join(''),
  perdigon: (x, y) => [[0, -28], [14, -34], [36, -26], [44, -8], [46, 12], [34, 28], [16, 30], [0, 26], [-16, 34], [-26, -26], [28, -44], [30, 46]].map(([a, b]) => `<ellipse cx="${x + a}" cy="${y + b}" rx="5.5" ry="4" fill="#f7e3b0"/>`).join('')
};

export const figuras = {
  'patrones': {
    titulo: 'Seis fondos de ojo que conviene reconocer',
    fuente: 'Revisiones de 2022 a 2026 (dibujo propio, esquemático).',
    html: `<svg viewBox="0 0 480 416" role="img" aria-labelledby="cor-p-t cor-p-d">
      <title id="cor-p-t">Seis patrones de coriorretinitis</title>
      <desc id="cor-p-d">Toxoplasmosis: lesión blanca junto a una cicatriz oscura. Necrosis retiniana aguda: zonas blancas de la periferia que se juntan. Citomegalovirus: blanco con sangre a lo largo de los vasos. Tuberculosis: lesión amarilla que avanza como serpiente. Candida: focos blancos algodonosos. Perdigonada: manchas claras dispersas alrededor de la papila.</desc>
      ${[['toxo', 'Toxoplasmosis', 'Junto a cicatriz'], ['necro', 'Necrosis aguda', 'Periferia: hoy'], ['cmv', 'Citomegalovirus', 'Blanco con sangre'], ['tb', 'Tuberculosis', 'Como serpiente'], ['candida', 'Candida', 'Bolas de algodón'], ['perdigon', 'Perdigonada', 'Manchas dispersas']].map(([k, a, b], i) => { const x = 82 + (i % 3) * 158, y = 70 + Math.floor(i / 3) * 206; return fondo(x, y, L[k]) + `<text x="${x}" y="${y + 86}" font-size="15" font-weight="700" fill="var(--ink)" text-anchor="middle">${a}</text><text x="${x}" y="${y + 105}" font-size="13.5" fill="var(--ink-dim)" text-anchor="middle">${b}</text>`; }).join('')}
    </svg>`
  },
  'necrosis': {
    titulo: 'Tres retinas blancas: cómo separarlas',
    fuente: 'Revisiones de 2024 y 2026 y guía NIH, CDC, IDSA (dibujo propio).',
    html: `<svg viewBox="0 0 480 244" role="img" aria-labelledby="cor-n-t cor-n-d">
      <title id="cor-n-t">Necrosis retiniana aguda, citomegalovirus y toxoplasmosis</title>
      <desc id="cor-n-d">Necrosis aguda por herpes: defensas normales, avanza en días, periferia, vítreo turbio, poca sangre, aciclovir o valaciclovir hoy. Citomegalovirus: menos de 50 CD4, avanza en semanas, sigue los vasos, vítreo casi claro, con sangre, valganciclovir. Toxoplasmosis: cualquiera, semanas, junto a cicatriz, vítreo turbio, sin sangre, cotrimoxazol.</desc>
      ${[['Necrosis aguda', 90, 124, ROJO], ['Citomegalovirus', 220, 122, CMV], ['Toxoplasmosis', 348, 126, VERDE]].map(([t, x, w, c]) => `<rect x="${x}" y="4" width="${w}" height="32" rx="6" fill="${c}"/><text x="${x + w / 2}" y="25" font-size="13.5" font-weight="700" fill="#fff" text-anchor="middle">${t}</text>`).join('')}
      ${fila(40, 'Defensas', 'Normales', 'CD4 menos de 50', 'Cualquiera')}
      ${fila(72, 'Avanza', 'En días', 'En semanas', 'En semanas')}
      ${fila(104, 'Dónde', 'Periferia', 'Sigue los vasos', 'Junto a cicatriz')}
      ${fila(136, 'Vítreo', 'Turbio', 'Casi claro', 'Turbio')}
      ${fila(168, 'Sangre', 'Poca', 'Mucha o granular', 'Rara')}
      ${fila(200, 'Fármaco', 'Aciclovir hoy', 'Valganciclovir', 'Cotrimoxazol')}
    </svg>`
  },
  'corticoide': {
    titulo: 'Cinco preguntas antes del corticoide',
    fuente: 'Revisiones de 2021 a 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 348" role="img" aria-labelledby="cor-c-t cor-c-d">
      <title id="cor-c-t">Revisión previa al corticoide sistémico</title>
      <desc id="cor-c-d">Uno, sífilis: dos pruebas serológicas. Dos, VIH. Tres, tuberculosis: IGRA o tuberculina y tórax. Cuatro, necrosis o Toxoplasma en el fondo de ojo: antimicrobiano primero. Cinco, más de 50 años y recae: resonancia y vítreo por linfoma. Con todo resuelto, corticoide con plan de descenso.</desc>
      ${caja(4, 50, '1. ¿Sífilis?', 'Prueba treponémica y no treponémica', '#7a4a2e')}
      ${caja(60, 50, '2. ¿VIH?', 'Cambia la lista de causas', AZUL)}
      ${caja(116, 50, '3. ¿Tuberculosis?', 'IGRA o tuberculina, y tórax', AMBAR)}
      ${caja(172, 50, '4. ¿Necrosis o Toxoplasma en el fondo?', 'Primero el antimicrobiano', ROJO)}
      ${caja(228, 50, '5. ¿Más de 50 años, mejora y recae?', 'Resonancia y muestra del vítreo: linfoma', MORADO)}
      <path d="M240 280 v14 m-6 -7 l6 8 l6 -8" stroke="var(--ink-dim)" stroke-width="2" fill="none"/>
      <rect x="6" y="300" width="468" height="42" rx="7" fill="${VERDE}"/><text x="240" y="326" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Corticoide con plan de descenso escrito</text>
    </svg>`
  },
  'toxo': {
    titulo: 'Toxoplasmosis ocular: ¿a quién se trata?',
    fuente: 'Revisiones de 2022 y 2026 (dibujo propio).',
    html: `<svg viewBox="0 0 480 290" role="img" aria-labelledby="cor-x-t cor-x-d">
      <title id="cor-x-t">Decidir el tratamiento de la toxoplasmosis ocular</title>
      <desc id="cor-x-d">Defensas bajas: tratar siempre, sistémico, 6 semanas o más y profilaxis. Lesión junto a mácula o papila, o vitritis intensa: tratar 4 a 6 semanas y prednisona después. Lesión periférica pequeña con defensas normales: se puede vigilar, cede en 4 a 8 semanas.</desc>
      <rect x="86" y="4" width="308" height="40" rx="8" fill="${MORADO}"/><text x="240" y="30" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">Lesión activa junto a cicatriz</text>
      ${caja(58, 68, 'Defensas bajas: tratar siempre', 'Sistémico, 6 semanas o más, y luego profilaxis', ROJO)}
      ${caja(134, 68, 'Mácula, papila o vitritis intensa: tratar', 'De 4 a 6 semanas. Prednisona después', AMBAR)}
      ${caja(210, 68, 'Periferia, defensas normales: se puede vigilar', 'Suele ceder sola en 4 a 8 semanas', VERDE)}
    </svg>`
  },
  'tb': {
    titulo: 'Tuberculosis ocular: la forma mueve el umbral',
    fuente: 'Revisiones de 2026 y criterios SUN 2021 (dibujo propio).',
    html: `<svg viewBox="0 0 480 300" role="img" aria-labelledby="cor-b-t cor-b-d">
      <title id="cor-b-t">Umbral para iniciar tratamiento antituberculoso</title>
      <desc id="cor-b-d">Umbral bajo: coroiditis serpiginosa, tuberculoma y uveítis anterior granulomatosa. Umbral intermedio: vasculitis que tapa venas. Umbral alto: uveítis intermedia aislada o no granulomatosa. En todas: sífilis descartada, IGRA o tuberculina, tórax y decisión conjunta.</desc>
      ${caja(4, 68, 'Umbral bajo', 'Serpiginosa, tuberculoma, anterior con granulomas', VERDE)}
      ${caja(80, 68, 'Umbral intermedio', 'Vasculitis que tapa venas', AMBAR)}
      ${caja(156, 68, 'Umbral alto', 'Uveítis intermedia sola, o sin granulomas', ROJO)}
      <rect x="6" y="236" width="468" height="58" rx="7" fill="${AZUL}"/><text x="240" y="260" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">En todas: sin sífilis, IGRA o tuberculina y tórax</text><text x="240" y="281" font-size="13.5" fill="#fff" text-anchor="middle">Decide oftalmología junto con infectología</text>
    </svg>`
  }
};
