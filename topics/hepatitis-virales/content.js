// topics/hepatitis-virales/content.js - Hepatitis A, B, C, D y E: agudas, crónicas y situaciones especiales.
// Fuentes, leídas en su página o en su texto completo (los números son los de bibliografia[]):
//   [1] Ghany 2025, guía AASLD/IDSA de hepatitis B crónica (versión aceptada, sin paginar): tablas 1, 3 y 4 y figuras 2 a 5.
//       En ese PDF los pies de las figuras 4 y 5 están cruzados. El texto dice "2 veces o más" el límite de la ALT y las
//       tablas y figuras dicen "más de 2 veces": aquí se usa "más de 2 veces".
//   [2] AASLD-IDSA, hepatitis C, v2023.1. Cirrosis presunta con FIB-4 >3,25 o >12,5 kPa. La [1], para hepatitis B, usa FIB-4 >=3,25
//       y >=11 kPa: son dos cortes distintos de dos guías, cada uno se queda con su virus.
//   [3] Terrault 2018, AASLD hepatitis B: serología (tabla 4), dosis, hepatitis aguda, inmunosupresión, hepatitis D. La [1] manda
//       donde las dos hablan de lo mismo (a quién tratar en fase inmunotolerante, cuándo suspender).
//   [4] ACIP 2020, hepatitis A. [5] a [8], [10] y [11]: revisiones de StatPearls de A, E, D, B, falla hepática aguda y hepatitis virales.
//   [9] Australian Prescriber 2026, bulevirtida.
// Discrepancias: la recaída de la hepatitis A es de 10 a 15 % en [4] y de hasta 10 % en [5]. La hepatitis E crónica se define con 6 meses
// de RNA en [6], que pide sospecharla desde los 3 meses en el trasplantado.

export const meta = {
  id: 'hepatitis-virales',
  titulo: 'Hepatitis virales',
  accent: '#8a6420'
};

export const definicionText = `<p style="margin:0 0 14px;">La <strong>hepatitis viral</strong> es la inflamación del hígado por uno de cinco virus hepatotropos: A, B, C, D y E. Es <strong>aguda</strong> si dura menos de 6 meses y <strong>crónica</strong> si dura más.</p>
<p style="margin:0 0 14px;">La vía de contagio ya orienta. <strong>A y E</strong> se transmiten por vía fecal-oral y casi siempre se resuelven solas. <strong>B, C y D</strong> se transmiten por sangre, por contacto sexual o de la madre al hijo, y pueden cronificarse, con riesgo de cirrosis y de carcinoma hepatocelular. El virus D necesita al B para infectar.</p>
<p style="margin:0;">Tres preguntas ordenan el caso: ¿hay datos de <strong>falla hepática</strong> (encefalopatía o INR de 1,5 o más)?, ¿<strong>qué virus</strong> es?, y si es crónica, ¿hay <strong>cirrosis</strong>? La hepatitis C se cura con 8 a 12 semanas de tratamiento oral. La B se controla, y pocos pacientes pierden el HBsAg.</p>`;
export const definicionCite = [1, 2, 10, 11];

export const bibliografia = [
  'Ghany MG, Pan CQ, Lok AS, Feld JJ, Lim JK, Wang SH, et al. AASLD/IDSA practice guideline on treatment of chronic hepatitis B. Hepatology. 2025. doi:10.1097/HEP.0000000000001549',
  'American Association for the Study of Liver Diseases, Infectious Diseases Society of America. HCV guidance: recommendations for testing, managing, and treating hepatitis C. Version 2023.1. 2023. Disponible en: https://www.hcvguidelines.org',
  'Terrault NA, Lok ASF, McMahon BJ, Chang KM, Hwang JP, Jonas MM, et al. Update on prevention, diagnosis, and treatment of chronic hepatitis B: AASLD 2018 hepatitis B guidance. Hepatology. 2018;67(4):1560-1599. doi:10.1002/hep.29800',
  'Nelson NP, Weng MK, Hofmeister MG, Moore KL, Doshani M, Kamili S, et al. Prevention of hepatitis A virus infection in the United States: recommendations of the Advisory Committee on Immunization Practices, 2020. MMWR Recomm Rep. 2020;69(5):1-38. doi:10.15585/mmwr.rr6905a1',
  'Girish V, Grant LM, John S. Hepatitis A. En: StatPearls. Treasure Island (FL): StatPearls Publishing; 2024. NBK459290',
  'Girish V, Grant LM, Sharma B, Koirala J. Hepatitis E. En: StatPearls. Treasure Island (FL): StatPearls Publishing; 2025. NBK532278',
  'Sachdeva K, Girish V, John S. Hepatitis D. En: StatPearls. Treasure Island (FL): StatPearls Publishing; 2025. NBK470436',
  'Tripathi N, Mousa OY. Hepatitis B. En: StatPearls. Treasure Island (FL): StatPearls Publishing; 2023. NBK555945',
  'Bulevirtide for hepatitis D infection. Aust Prescr. 2026;49(3):107-108. doi:10.18773/austprescr.2026.020',
  'Girish V, Royer A, John S. Acute liver failure. En: StatPearls. Treasure Island (FL): StatPearls Publishing; 2025. NBK482374',
  'Grant LM, Purres M. Viral hepatitis. En: StatPearls. Treasure Island (FL): StatPearls Publishing; 2024. NBK554549'
];

export const content = {
  diagnostico: {
    clinica: {
      tituloA: 'Hepatitis aguda',
      tituloB: 'Hepatitis crónica',
      compensada: 'Malestar, náusea, anorexia, fiebre y dolor en el cuadrante superior derecho; después, coluria e ictericia. Muchos casos no dan síntomas, sobre todo de hepatitis C y en los niños. Somnolencia, confusión o sangrado obligan a buscar falla hepática.',
      descompensada: 'Lo habitual es que no haya síntomas: se descubre por un tamizaje o por una ALT elevada. Puede debutar con ascitis, hemorragia variceal, encefalopatía o un carcinoma hepatocelular. Buscar manifestaciones extrahepáticas: púrpura, artralgias, neuropatía y proteinuria.'
    },
    laboratorio: [
      { prueba: 'ALT, AST y bilirrubinas', utilidad: 'La ALT puede subir de 10 a 100 veces en la aguda. En la crónica B, el límite superior normal es de 35 U/L en el varón y 25 U/L en la mujer.' },
      { prueba: 'INR', utilidad: 'Mide la gravedad mejor que la ALT. Con 1,5 o más y encefalopatía hay falla hepática aguda.' },
      { prueba: 'IgM anti-VHA', utilidad: 'Hepatitis A aguda. Aparece a los 5 a 10 días del inicio de los síntomas. Solo se pide a quien tiene síntomas.' },
      { prueba: 'HBsAg, anti-HBc total y anti-HBs', utilidad: 'El panel triple de la hepatitis B. Separa infección actual, infección pasada, inmunidad por vacuna y persona susceptible.' },
      { prueba: 'IgM anti-HBc', utilidad: 'Apoya una hepatitis B aguda. Puede ser el único marcador en el periodo de ventana.' },
      { prueba: 'HBeAg, anti-HBe y DNA del VHB', utilidad: 'Con la ALT, definen la fase de la hepatitis B crónica y si se trata.' },
      { prueba: 'Anti-VHC con RNA reflejo', utilidad: 'El anticuerpo indica exposición; el RNA confirma la infección activa. El RNA se pide de entrada si la exposición fue hace menos de 6 meses, si hay inmunosupresión o si ya se había curado antes.' },
      { prueba: 'Anti-VHD, y RNA del VHD si es positivo', utilidad: 'En la persona con HBsAg positivo. El RNA confirma la infección activa.' },
      { prueba: 'IgM anti-VHE o RNA del VHE', utilidad: 'La IgM en el cuadro agudo compatible, con falsos positivos y negativos. En la persona inmunosuprimida, el RNA.' }
    ],
    no_invasivos: [
      { metodo: 'FIB-4', interpretacion: 'Edad, AST, ALT y plaquetas. En hepatitis C decide si se trata como cirrosis. La ALT muy alta de una hepatitis aguda lo hace poco fiable.', cutoff: 'Cirrosis: >3,25 en C; ≥3,25 en B' },
      { metodo: 'Elastografía transitoria', interpretacion: 'Mide la rigidez hepática. Cada guía usa su propio corte.', cutoff: 'Cirrosis: >12,5 kPa en C; ≥11 kPa en B' },
      { metodo: 'Fibrosis avanzada en hepatitis B', interpretacion: 'Cortes de alta sensibilidad: sirven para no pasar por alto una fibrosis F3 o F4, no para confirmarla. Un FIB-4 alto aislado pide elastografía. Confirmada, se trata.', cutoff: 'Buscarla con FIB-4 >1,45 o ≥8 kPa' }
    ],
    imagen: [
      { modalidad: 'Ultrasonido abdominal', hallazgos: 'En la aguda descarta una obstrucción biliar. En la crónica busca nodularidad, esplenomegalia, ascitis y lesiones focales.' },
      { modalidad: 'Ultrasonido con Doppler', hallazgos: 'En la falla hepática aguda valora los vasos hepáticos, incluida la trombosis de las venas suprahepáticas.' }
    ]
  },
  clasificacion: {
    compensada_descompensada: 'La <strong>vía de contagio</strong> y la <strong>posibilidad de cronificarse</strong> separan a los cinco virus. En la hepatitis B crónica, la <strong>fase</strong> decide a quién se trata: se define con HBeAg, DNA del VHB y ALT en al menos dos mediciones. En la hepatitis C se trata a casi todos, y lo que cambia el esquema es la <strong>cirrosis</strong>, y si es compensada (Child-Pugh A) o descompensada (B o C).',
    escalas: [
      { nombre: 'Los cinco virus', componentes: 'Vía de contagio · incubación · cronicidad', formula: 'A: fecal-oral, 28 días (15 a 50), no se cronifica. E: agua o carne de cerdo o venado mal cocida, 2 a 6 semanas, crónica solo en inmunosuprimidos. B: sangre, sexual y perinatal, 30 a 180 días. C: sobre todo sangre, unas 8 semanas. D: solo con hepatitis B.', interpretacion: 'Se cronifican: C en la mayoría de los casos (el 20 a 50 % se resuelve solo), B en menos de 5 % de los adultos y en 90 % de los recién nacidos de madre HBeAg positiva, y D en 90 % de las sobreinfecciones.' },
      { nombre: 'Serología de la hepatitis B (calculadora disponible)', componentes: 'HBsAg · anti-HBc total · anti-HBs', formula: '+ / + / −: infección actual. − / + / +: infección resuelta. − / − / +: inmune por vacuna. − / + / −: infección pasada, falso positivo o ventana. − / − / −: susceptible.', interpretacion: 'El HBsAg por 6 meses o más define la hepatitis B crónica. La persona susceptible se vacuna.' },
      { nombre: 'Fase de la hepatitis B crónica (calculadora disponible)', componentes: 'HBeAg · DNA del VHB · ALT · fibrosis', formula: 'Inmunotolerante: HBeAg +, DNA >10 000 000 UI/mL, ALT normal. Inmunoactiva: ALT >2 veces el límite con DNA >20 000 (HBeAg +) o >2 000 (HBeAg −). Inactiva: HBeAg −, DNA <2 000, ALT normal.', interpretacion: 'Hasta 40 % no encaja en ninguna: es la fase indeterminada. La fase inmunoactiva se trata. La cirrosis se trata con cualquier DNA y cualquier ALT.' },
      { nombre: 'Hepatitis C: qué esquema le toca (calculadora disponible)', componentes: 'Cirrosis · Child-Pugh · genotipo · tratamiento previo', formula: 'Sin cirrosis: glecaprevir/pibrentasvir 8 semanas o sofosbuvir/velpatasvir 12 semanas.', interpretacion: 'Con Child-Pugh B o C no se usan inhibidores de la proteasa y el caso va con hepatología.' },
      { nombre: 'Hepatitis B e inmunosupresión (calculadora disponible)', componentes: 'HBsAg · anti-HBc · tipo de fármaco', formula: 'HBsAg +: profilaxis. HBsAg − con anti-HBc +: vigilancia, salvo anti-CD20 o trasplante de células madre, que llevan profilaxis.', interpretacion: 'La profilaxis sigue al menos 6 meses después de la inmunosupresión, y al menos 12 si fue con anti-CD20.' },
      { nombre: 'Exposición a hepatitis A (calculadora disponible)', componentes: 'Edad · inmunosupresión · hepatopatía · días desde la exposición', formula: 'Vacuna de 12 meses a 40 años. Después de los 40, vacuna, con o sin inmunoglobulina según el riesgo.', interpretacion: 'Cuanto antes y dentro de las 2 semanas.' }
    ]
  },
  complicaciones: [
    {
      nombre: 'Hepatitis viral aguda: los primeros pasos', color: '#8a5a1a',
      definicion: 'Inflamación hepática de menos de 6 meses, con elevación marcada de las aminotransferasas. Lo primero no es el nombre del virus: es saber si el hígado sigue funcionando.',
      fisiopatologia: 'El daño lo causa sobre todo la respuesta inmunitaria contra el hepatocito infectado, no el virus en sí. La necrosis libera ALT y AST. Cuando el INR se alarga, ya falla la síntesis.',
      epidemiologia: 'En Estados Unidos, los virus A, B y C causan 90 % de las hepatitis virales agudas. El virus E predomina donde el agua no es segura.',
      factores_riesgo: ['Agua o alimentos contaminados, viaje a zona endémica o contacto con un caso (A y E)', 'Drogas inyectadas, sexo sin protección, exposición a sangre (B, C y D)', 'Falta de vacunación contra A y B', 'Hepatopatía crónica: la hepatitis A o E puede descompensarla'],
      clinica: 'Días de malestar, náusea, anorexia y fiebre, y después coluria e ictericia. Preguntar por fármacos, paracetamol, alcohol, hierbas y suplementos. Buscar asterixis, confusión y sangrado en cada visita.',
      criterios_dx: 'ALT muy elevada con una serología que identifique el virus. En la primera muestra: IgM anti-VHA, HBsAg con IgM anti-HBc, y anti-VHC con RNA del VHC. Si hay HBsAg, anti-VHD. El anti-VHE se añade por viaje, embarazo, inmunosupresión o si lo demás es negativo.',
      laboratorio: 'ALT, AST, fosfatasa alcalina, bilirrubinas, INR, glucosa, creatinina y biometría. El INR marca la gravedad. Una ALT que baja con un INR que sube es un mal dato: indica necrosis, no mejoría.',
      imagen: 'Ultrasonido abdominal si hay colestasis o dolor, para descartar una obstrucción biliar.',
      dx_diferencial: 'Daño por fármacos (paracetamol, antituberculosos, hierbas), hepatitis isquémica, hepatitis autoinmune, enfermedad de Wilson, hepatitis por alcohol, colecistitis, colangitis y síndrome de Budd-Chiari. En el embarazo, hígado graso agudo y HELLP.',
      tx_medico: 'Soporte: hidratación, control de la náusea y suspensión del alcohol y de los fármacos hepatotóxicos. Se maneja en casa si tolera la vía oral, está alerta y el INR es normal, con control clínico y de laboratorio.',
      tx_farmacologico: 'Hepatitis A y E: no hay antiviral de rutina. Hepatitis C aguda: antiviral desde el diagnóstico, sin esperar a que se resuelva sola. Hepatitis B aguda: antiviral solo si es grave o prolongada.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Encefalopatía de cualquier grado con INR de 1,5 o más: es falla hepática aguda y se habla de inmediato con un centro de trasplante. También hipoglucemia, lesión renal o acidosis.',
      criterios_tips: 'Embarazo en el tercer trimestre con hepatitis E: mortalidad de 15 a 25 %. Hepatopatía crónica: ingresar con un umbral bajo.',
      criterios_trasplante: 'Sospecha de falla hepática aguda: no esperar a que la encefalopatía avance para llamar.',
      pronostico: 'La mayoría se recupera. Menos de 1 % de las hepatitis A y B agudas evoluciona a falla hepática.',
      algoritmo: ['¿Encefalopatía o INR de 1,5 o más? Ingreso y contacto con un centro de trasplante', 'Suspender hepatotóxicos y preguntar por el paracetamol', 'Pedir IgM anti-VHA, HBsAg, IgM anti-HBc, anti-VHC y RNA del VHC', 'HBsAg positivo: pedir anti-VHD', 'Todo negativo: anti-VHE, autoinmunidad, Wilson, isquemia y fármacos', 'Repetir INR y bilirrubinas hasta que mejoren; si es B o C, confirmar que no se hizo crónica']
    },
    {
      nombre: 'Hepatitis A', color: '#3f6b52',
      definicion: 'Infección aguda por un virus RNA que se transmite por vía fecal-oral. No se cronifica.',
      fisiopatologia: 'El virus entra por el intestino, se replica en el hepatocito y sale por la bilis a las heces. La eliminación es máxima en las 2 semanas previas a la ictericia, así que se contagia antes de saber que se está enfermo.',
      epidemiologia: 'Incubación de 28 días en promedio (15 a 50). El 70 % de los menores de 6 años no da síntomas; más de 70 % de los adultos tiene ictericia.',
      factores_riesgo: ['Contacto en casa o sexual con un caso', 'Agua o alimentos contaminados y viaje a zona endémica', 'Hombres que tienen sexo con hombres', 'Uso de drogas, inyectadas o no', 'Vivir en la calle'],
      clinica: 'Inicio brusco con fiebre, malestar, náusea y dolor abdominal; después, coluria e ictericia. Hepatomegalia dolorosa. Menos de 5 % tiene una forma colestásica, con prurito e ictericia prolongada. Las manifestaciones extrahepáticas, como el exantema y las artralgias, son poco frecuentes.',
      criterios_dx: 'IgM anti-VHA positiva en una persona con síntomas de hepatitis aguda. Aparece a los 5 a 10 días del inicio y puede durar unos 6 meses. No se pide a quien no tiene síntomas: un positivo aislado suele ser falso. La IgG indica infección pasada o vacuna, e inmunidad.',
      laboratorio: 'ALT y AST elevadas, con la ALT por encima de la AST; la bilirrubina sube después. El INR debe ser normal: si se alarga, hay daño grave.',
      imagen: 'No es necesaria en el cuadro típico. Ultrasonido si predomina la colestasis.',
      dx_diferencial: 'Las otras hepatitis virales, daño por fármacos, hepatitis autoinmune, y colangitis u obstrucción biliar en la forma colestásica.',
      tx_medico: 'Soporte en casa, sin alcohol ni hepatotóxicos. Higiene de manos y no preparar alimentos para otros durante la fase contagiosa, hasta alrededor de una semana después de la ictericia.',
      tx_farmacologico: 'No hay antiviral. Para los contactos, dentro de las 2 semanas de la exposición: vacuna en dosis única de los 12 meses a los 40 años; después de los 40, vacuna, y se puede añadir inmunoglobulina a 0,1 mL/kg IM según el riesgo; con inmunosupresión o hepatopatía crónica, vacuna más inmunoglobulina.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'INR alargado, confusión o vómito que impide la vía oral. La forma fulminante es rara (menos de 1 %) y más probable en mayores y en hepatopatía crónica.',
      criterios_tips: 'Recaída: 10 a 15 % vuelve a tener síntomas o elevación de la ALT en los 6 meses siguientes, por lo general más leve. Durante la recaída puede contagiar otra vez.',
      criterios_trasplante: 'Falla hepática aguda sin recuperación espontánea.',
      pronostico: 'Recuperación completa e inmunidad de por vida. La recaída y la forma colestásica también se resuelven.',
      algoritmo: ['Síntomas de hepatitis aguda: IgM anti-VHA', 'Confirmar que el INR es normal y que está alerta', 'Soporte en casa y medidas de higiene', 'Notificar el caso y localizar a los contactos', 'Vacunar a los contactos en las primeras 2 semanas, con inmunoglobulina si son de riesgo', 'Control clínico y de laboratorio hasta la resolución']
    },
    {
      nombre: 'Hepatitis E', color: '#2f6b5e',
      definicion: 'Infección por un virus RNA de transmisión fecal-oral o zoonótica. Suele ser aguda y leve, con dos excepciones: el embarazo, en el que puede ser mortal, y la inmunosupresión, en la que puede hacerse crónica.',
      fisiopatologia: 'Los genotipos 1 y 2 infectan solo a humanos y viajan en el agua. Los genotipos 3 y 4 son zoonóticos: se adquieren por carne de cerdo o de venado poco cocida.',
      epidemiologia: 'Brotes por agua en zonas con saneamiento deficiente (genotipos 1 y 2). Casos aislados en países industrializados (genotipos 3 y 4). Incubación de 2 a 6 semanas.',
      factores_riesgo: ['Agua no segura o viaje a zona endémica', 'Carne de cerdo o de caza poco cocida', 'Embarazo, sobre todo el tercer trimestre', 'Trasplante de órgano sólido, VIH u otra inmunosupresión', 'Hepatopatía crónica'],
      clinica: 'Indistinguible de la hepatitis A. Puede dar manifestaciones neurológicas, entre ellas el síndrome de Guillain-Barré. La forma crónica puede cursar con pocos síntomas.',
      criterios_dx: 'IgM anti-VHE positiva con un cuadro compatible. En la persona inmunosuprimida los anticuerpos pueden faltar: se pide RNA del VHE en sangre o heces. RNA persistente por 6 meses o más define la forma crónica; en el trasplantado se sospecha desde los 3 meses.',
      laboratorio: 'Patrón de hepatitis aguda. Las pruebas de anticuerpos tienen falsos positivos y negativos. Descartar siempre A, B y C.',
      imagen: 'No es necesaria en el cuadro típico.',
      dx_diferencial: 'Las otras hepatitis virales y el daño por fármacos, con el que se confunde con facilidad. En el trasplantado, rechazo. En la embarazada, hígado graso agudo y HELLP.',
      tx_medico: 'Soporte. Las pruebas se normalizan en 1 a 6 semanas. En la forma crónica del trasplantado, el primer paso es reducir la inmunosupresión, sobre todo el tacrolimus, con el equipo de trasplante.',
      tx_farmacologico: 'Aguda: no hay antiviral de rutina. Crónica: ribavirina como primera línea, con dosis y duración a cargo del especialista. La ribavirina es teratógena y está contraindicada en el embarazo.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Embarazada con hepatitis E e INR alargado o encefalopatía: terapia intensiva con obstetricia y hepatología.',
      criterios_tips: 'Embarazo: mortalidad de 15 a 25 % en el tercer trimestre. Hepatopatía crónica: falla hepática aguda sobre crónica, con mortalidad de hasta 70 %.',
      criterios_trasplante: 'Falla hepática fulminante.',
      pronostico: 'Bueno en la persona sana. La vacuna solo está disponible en China: en lo demás, la prevención es agua segura y carne bien cocida.',
      algoritmo: ['Hepatitis aguda con A, B y C negativos, viaje, embarazo o inmunosupresión: buscar hepatitis E', 'Persona inmunocompetente: IgM anti-VHE. Inmunosuprimida: RNA del VHE', 'Embarazada: ingreso y vigilancia del INR y del estado mental', 'Trasplantado con RNA más de 3 meses: sospechar la forma crónica y bajar la inmunosupresión', 'Si persiste: ribavirina con el especialista']
    },
    {
      nombre: 'Hepatitis B aguda', color: '#9a3b2f',
      definicion: 'Infección reciente por el virus B, con HBsAg e IgM anti-HBc. En el adulto casi siempre se resuelve.',
      fisiopatologia: 'La respuesta inmunitaria que daña el hígado es la misma que elimina el virus. Por eso el adulto, que responde con fuerza, da más síntomas y se cronifica menos que el recién nacido.',
      epidemiologia: 'Incubación de 30 a 180 días. Más de 95 % de los adultos inmunocompetentes se recupera sin tratamiento.',
      factores_riesgo: ['Falta de vacunación', 'Varias parejas sexuales o pareja con hepatitis B', 'Drogas inyectadas', 'Exposición laboral a sangre', 'Hemodiálisis'],
      clinica: 'Pródromo con malestar, artralgias o exantema, seguido de ictericia. Una parte cursa sin síntomas.',
      criterios_dx: 'HBsAg positivo con IgM anti-HBc positiva y un cuadro agudo. En el periodo de ventana, el HBsAg ya desapareció y el anti-HBs aún no aparece: solo queda el anti-HBc. La IgM también puede reaparecer en un brote de hepatitis B crónica: preguntar por estudios previos.',
      laboratorio: 'ALT, bilirrubinas e INR seriados. Anti-VHD y anti-VHC, y prueba de VIH. Repetir el HBsAg a los 6 meses: si persiste, es crónica.',
      imagen: 'Ultrasonido si hay dudas de una hepatopatía previa.',
      dx_diferencial: 'Brote o reactivación de una hepatitis B crónica, sobreinfección por virus D, y las otras causas de hepatitis aguda.',
      tx_medico: 'Soporte y vigilancia. Buscar, estudiar y vacunar a los contactos sexuales y de casa.',
      tx_farmacologico: 'Antiviral solo en la falla hepática aguda o en un curso prolongado y grave: bilirrubina total mayor de 3 mg/dL (o directa mayor de 1,5), INR mayor de 1,5, encefalopatía o ascitis. Entecavir, tenofovir disoproxilo o tenofovir alafenamida hasta confirmar la pérdida del HBsAg. El interferón pegilado está contraindicado.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'INR mayor de 1,5, encefalopatía o ascitis: ingreso, antiviral y contacto con un centro de trasplante.',
      criterios_tips: 'Coinfección aguda con virus D: más riesgo de falla hepática. Pensar en ella si la ALT vuelve a subir después de haber bajado.',
      criterios_trasplante: 'Falla hepática aguda. El antiviral se mantiene después del trasplante.',
      pronostico: 'Menos de 5 % de los adultos se cronifica, frente a 25 a 30 % de los niños menores de 5 años y 90 % de los recién nacidos de madre HBeAg positiva.',
      algoritmo: ['HBsAg e IgM anti-HBc positivos', '¿Fue positivo antes? Entonces es un brote de una crónica, no una aguda', 'Buscar datos de gravedad: INR, bilirrubinas, encefalopatía y ascitis', 'Sin gravedad: soporte. Con gravedad: entecavir o tenofovir, e ingreso', 'Pedir anti-VHD, anti-VHC y VIH', 'HBsAg y anti-HBs a los 6 meses']
    },
    {
      nombre: 'Hepatitis C aguda', color: '#3d5a73',
      definicion: 'Infección por el virus C en los primeros 6 meses desde la exposición.',
      fisiopatologia: 'El virus evade la respuesta inmunitaria y la mayoría se cronifica. Haberlo eliminado no protege: la reinfección es posible.',
      epidemiologia: 'Entre 20 y 50 % lo elimina de forma espontánea, casi siempre en los primeros 6 meses. El resto pasa a la forma crónica.',
      factores_riesgo: ['Compartir agujas u otro material para inyectarse', 'Hombres con VIH, o en profilaxis preexposición, que tienen sexo con hombres', 'Pinchazo con sangre contaminada', 'Nacer de madre con hepatitis C'],
      clinica: 'Casi siempre sin síntomas: menos de 25 % tiene ictericia. La falla hepática es rara (menos de 1 %).',
      criterios_dx: 'RNA del VHC positivo con un anti-VHC negativo o que se hizo positivo en los últimos 6 meses. El anti-VHC puede ser negativo en las primeras 6 semanas: ante una exposición reciente se piden los dos.',
      laboratorio: 'Anti-VHC y RNA del VHC. Un anti-VHC positivo con RNA indetectable indica una infección resuelta o curada, no una infección activa. Pedir también HBsAg, anti-HBc, anti-HBs y VIH.',
      imagen: 'No es necesaria en el cuadro típico.',
      dx_diferencial: 'Hepatitis C crónica descubierta tarde, las otras hepatitis virales y el daño por fármacos.',
      tx_medico: 'Evitar alcohol y hepatotóxicos. Consejo para no transmitirla. En quien se inyecta drogas, tratamiento de la adicción y material estéril, sin condicionar el antiviral a la abstinencia.',
      tx_farmacologico: 'Tratar desde el diagnóstico, sin esperar una resolución espontánea, con los mismos esquemas de la crónica: glecaprevir/pibrentasvir 8 semanas o sofosbuvir/velpatasvir 12 semanas. No se dan antivirales como profilaxis antes ni después de la exposición.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'INR mayor de 1,5 o encefalopatía: enviar a un centro de trasplante.',
      criterios_tips: 'Pinchazo: anti-VHC con RNA de la persona fuente y basal del expuesto; no se da profilaxis, se vigila con RNA y se trata pronto si hay infección.',
      criterios_trasplante: 'Falla hepática aguda, excepcional.',
      pronostico: 'Curación en casi todos los tratados. Como no queda inmunidad, hay que repetir el RNA cada año si el riesgo sigue.',
      algoritmo: ['Exposición reciente: anti-VHC y RNA del VHC', 'RNA positivo: revisar el INR y buscar hepatitis B y VIH', 'Iniciar el antiviral, sin esperar', 'RNA 12 semanas después de terminar', 'RNA cada año si el riesgo continúa']
    },
    {
      nombre: 'Hepatitis B crónica: fase y tratamiento', color: '#9a3b2f', figura: 'fases-hepatitis-b',
      definicion: 'HBsAg positivo por 6 meses o más. No todos necesitan tratamiento: lo deciden la fase, la fibrosis y el riesgo de carcinoma hepatocelular.',
      fisiopatologia: 'El virus persiste en el núcleo del hepatocito como DNA circular covalentemente cerrado, que los análogos no eliminan. Por eso suprimen el virus, pero rara vez lo curan.',
      epidemiologia: 'Unos 258 millones de personas en el mundo y 1,1 millones de muertes al año.',
      factores_riesgo: ['Nacer de madre con hepatitis B, o infectarse en la infancia', 'Nacer en una zona de prevalencia intermedia o alta', 'Pareja o familiar con hepatitis B', 'Drogas inyectadas', 'VIH, hemodiálisis'],
      clinica: 'Sin síntomas en la mayoría. Un brote puede parecer una hepatitis aguda, con ictericia.',
      criterios_dx: 'HBsAg por 6 meses o más. La fase se define con al menos dos mediciones de ALT y DNA. <strong>Inmunoactiva</strong>: ALT mayor de 2 veces el límite (35 U/L en varones, 25 en mujeres) con DNA mayor de 20 000 UI/mL si es HBeAg positivo, o mayor de 2 000 si es negativo. <strong>Inmunotolerante</strong>: HBeAg positivo, DNA mayor de 10 000 000 y ALT normal. <strong>Inactiva</strong>: HBeAg negativo, DNA menor de 2 000 y ALT normal. Lo demás es <strong>indeterminado</strong>.',
      laboratorio: 'HBeAg, anti-HBe, DNA del VHB, ALT, plaquetas, INR, creatinina, anti-VHD, anti-VHC, VIH y anti-VHA. Fibrosis con FIB-4 y elastografía.',
      imagen: 'Ultrasonido basal, y cada 6 meses con alfafetoproteína en los grupos con riesgo de carcinoma hepatocelular.',
      dx_diferencial: 'Otra causa de ALT elevada con DNA bajo: hígado graso, alcohol, fármacos, hepatitis C o D. No todo lo que le pasa al hígado es por el virus B.',
      tx_medico: 'Vacunar contra la hepatitis A, limitar el alcohol y estudiar a la familia y a la pareja. No compartir rasuradoras ni cepillos de dientes. El contacto casual no transmite el virus.',
      tx_farmacologico: '<strong>Se trata</strong> la fase inmunoactiva, y la fibrosis F3 o F4 confirmada. Con HBeAg positivo y DNA de 20 000 o menos, algo muy raro, se decide igual que con un DNA mayor. <strong>Se sugiere tratar</strong> la inmunotolerante y considerar el tratamiento en la indeterminada HBeAg positiva desde los 40 años o con fibrosis F2 o mayor. En la HBeAg negativa con DNA mayor de 2 000 y ALT de hasta 2 veces el límite, la decisión es compartida: pesan a favor el sexo masculino, más de 40 años y plaquetas menores de 180 000. <strong>Con qué</strong>: entecavir 0,5 mg al día en ayunas, tenofovir disoproxilo 300 mg al día o tenofovir alafenamida 25 mg al día con alimentos. Los dos primeros se ajustan a la función renal.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Brote con ictericia, INR alargado, ascitis o encefalopatía: ingreso y antiviral de inmediato.',
      criterios_tips: 'Enfermedad renal u ósea: evitar el tenofovir disoproxilo. Exposición previa a lamivudina o embarazo: evitar el entecavir. VIH: esquema antirretroviral que incluya tenofovir, no un antiviral de hepatitis B aislado. Depuración menor de 15 mL/min sin diálisis: evitar la alafenamida.',
      criterios_trasplante: 'Respuesta subóptima: primero, el apego. Si el DNA deja de bajar (1 logaritmo o menos en 6 meses) o reaparece después de ser indetectable, cambiar de antiviral.',
      pronostico: 'La cura funcional es perder el HBsAg con DNA indetectable por 6 meses o más sin tratamiento; es infrecuente. El tratamiento reduce la cirrosis y el carcinoma hepatocelular, pero no elimina el riesgo de este último.',
      algoritmo: ['Confirmar HBsAg por 6 meses o más', '¿Cirrosis? Tratar, con cualquier DNA y ALT', 'Definir la fase con HBeAg, DNA y ALT, al menos dos veces', 'Inmunoactiva: tratar', 'Inmunotolerante o indeterminada: valorar desde los 40 años o con fibrosis F2 o mayor', 'Inactiva: ALT y DNA cada 3 a 6 meses el primer año, y después cada 6 a 12', 'Tratamiento hasta perder el HBsAg, en lo habitual', 'Decidir la vigilancia del carcinoma hepatocelular aunque no se trate']
    },
    {
      nombre: 'Hepatitis C crónica sin cirrosis', color: '#3d5a73',
      definicion: 'RNA del VHC detectable por más de 6 meses, sin datos de cirrosis. Se cura en casi todos los casos con un tratamiento oral corto que puede dar el médico no especialista.',
      fisiopatologia: 'La inflamación persistente lleva a fibrosis en años o decenios. También estimula a los linfocitos B: de ahí la crioglobulinemia y el linfoma.',
      epidemiologia: 'Unos 71 millones de personas en el mundo. Es una causa principal de cirrosis y de carcinoma hepatocelular, y la mayoría no sabe que la tiene.',
      factores_riesgo: ['Drogas inyectadas, aunque haya sido una vez', 'Transfusión o cirugía antes del tamizaje de los donadores', 'Hemodiálisis', 'VIH', 'Tatuajes sin material estéril'],
      clinica: 'Fatiga o ningún síntoma. Fuera del hígado: púrpura palpable, artralgias y neuropatía por crioglobulinemia, glomerulonefritis membranoproliferativa y linfoma no Hodgkin.',
      criterios_dx: 'Anti-VHC positivo con RNA del VHC detectable. Un anti-VHC positivo con RNA indetectable no es una infección activa y no se trata. Antes de tratar, descartar cirrosis: se presume con FIB-4 mayor de 3,25, elastografía mayor de 12,5 kPa, plaquetas menores de 150 000, o nodularidad o esplenomegalia en la imagen.',
      laboratorio: 'Biometría, ALT, AST, bilirrubinas, albúmina y función renal para calcular el FIB-4. RNA del VHC, HBsAg, VIH y prueba de embarazo. El genotipo no es necesario si no hay cirrosis ni tratamiento previo y se usa un esquema pangenotípico.',
      imagen: 'La elastografía no es obligatoria. Ultrasonido si se sospecha cirrosis.',
      dx_diferencial: 'Infección resuelta (anti-VHC positivo con RNA negativo), hígado graso, alcohol, hepatitis B y hepatitis autoinmune.',
      tx_medico: 'Tratar a todos, salvo a quien tiene una esperanza de vida corta que no mejorará con el tratamiento. Revisar las interacciones de todos los fármacos. Vacunar contra A y B.',
      tx_farmacologico: 'Uno de dos: <strong>glecaprevir/pibrentasvir</strong> 300/120 mg (3 tabletas juntas) una vez al día con alimentos por 8 semanas, o <strong>sofosbuvir/velpatasvir</strong> 400/100 mg una vez al día por 12 semanas. No se ajustan por enfermedad renal. Amiodarona con sofosbuvir: contraindicada por el riesgo de bradicardia; se espera al menos 6 meses desde la última dosis. Rifampicina, carbamazepina y fenitoína: no combinarlas. Los inhibidores de la bomba de protones reducen la absorción de velpatasvir. Con warfarina, vigilar el INR; con hipoglucemiantes, la glucosa.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Durante el tratamiento, suspender si la ALT sube 10 veces o más, o si sube con síntomas, bilirrubina o INR elevados.',
      criterios_tips: 'No entran en el esquema simplificado: tratamiento previo, cirrosis, HBsAg positivo, embarazo, carcinoma hepatocelular o trasplante de hígado. No significa que no se traten, sino que necesitan otro plan. HBsAg positivo: profilaxis contra la hepatitis B hasta 12 semanas después, o DNA del VHB cada mes.',
      criterios_trasplante: 'Falla de un esquema con sofosbuvir: sofosbuvir/velpatasvir/voxilaprevir por 12 semanas, con el especialista.',
      pronostico: 'La cura es el RNA indetectable 12 semanas o más después de terminar. Reduce más de 70 % el riesgo de carcinoma hepatocelular y 90 % la muerte por causa hepática y el trasplante. Sin cirrosis, no necesita más seguimiento por hepatitis C.',
      algoritmo: ['Anti-VHC con RNA reflejo', 'Calcular el FIB-4 y buscar datos de cirrosis', 'Pedir HBsAg, VIH y prueba de embarazo, y revisar los fármacos', '¿Puede usar el esquema simplificado? Glecaprevir/pibrentasvir 8 semanas o sofosbuvir/velpatasvir 12', 'RNA 12 semanas después de terminar', 'Curado y sin cirrosis: alta. Con riesgo persistente: RNA cada año']
    },
    {
      nombre: 'Hepatitis D', color: '#6b2e4a',
      definicion: 'Infección por un virus RNA defectuoso que necesita el HBsAg del virus B. Es la hepatitis crónica viral más grave.',
      fisiopatologia: '<strong>Coinfección</strong>: B y D llegan juntos, en una hepatitis aguda que suele resolverse. <strong>Sobreinfección</strong>: el D llega a quien ya tiene hepatitis B crónica, y se cronifica en 90 % de los casos.',
      epidemiologia: 'Cerca de 5 % de las personas con hepatitis B crónica en el mundo.',
      factores_riesgo: ['HBsAg positivo, requisito indispensable', 'Drogas inyectadas', 'Origen en una zona de alta prevalencia', 'VIH o hepatitis C', 'Varias parejas sexuales; hombres que tienen sexo con hombres'],
      clinica: 'Sospecharla si una hepatitis B conocida empeora sin explicación, si hay hepatitis con DNA del VHB bajo, o si la hepatitis aguda tiene dos picos de ALT.',
      criterios_dx: 'Anti-VHD positivo en una persona con HBsAg; el RNA del VHD confirma la infección activa. La IgM anti-HBc separa las dos formas: positiva en la coinfección, negativa en la sobreinfección.',
      laboratorio: 'Anti-VHD, RNA del VHD, IgM anti-HBc, DNA del VHB (a menudo bajo), ALT, INR y plaquetas. Buscar VIH y hepatitis C.',
      imagen: 'Ultrasonido con alfafetoproteína cada 6 meses en todos los adultos, por el riesgo de carcinoma hepatocelular.',
      dx_diferencial: 'Brote de hepatitis B, resistencia o falta de apego al antiviral, y otra hepatitis añadida.',
      tx_medico: 'Envío a hepatología. Vacunar contra la hepatitis B protege también contra la D. En quien ya tiene hepatitis B, la prevención es reducir la exposición.',
      tx_farmacologico: 'Interferón pegilado alfa por 48 semanas, contraindicado en la enfermedad descompensada. Bulevirtida 2 mg subcutáneos al día en la enfermedad compensada, donde esté aprobada: la respuesta combinada a las 48 semanas fue de 45 %, frente a 2 % sin tratamiento, con recaídas frecuentes al suspenderla. Los análogos no actúan sobre el virus D: se indican según la hepatitis B.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Sobreinfección o coinfección aguda con INR alargado o encefalopatía.',
      criterios_tips: 'A quién buscarla: la AASLD de 2018 la pide por factores de riesgo o si la ALT es alta con DNA bajo; otras recomendaciones la piden en toda persona con HBsAg. Es una sola prueba y conviene no omitirla.',
      criterios_trasplante: 'Enfermedad descompensada: el trasplante es la única opción. Necesita inmunoglobulina contra la hepatitis B y un análogo para evitar la recurrencia.',
      pronostico: 'Alrededor de dos tercios de los pacientes con la forma crónica llega a la cirrosis.',
      algoritmo: ['HBsAg positivo: pedir anti-VHD', 'Anti-VHD positivo: pedir RNA del VHD', 'IgM anti-HBc: positiva, coinfección; negativa, sobreinfección', 'Valorar la fibrosis e iniciar la vigilancia del carcinoma hepatocelular', 'Hepatología: interferón pegilado o bulevirtida', 'Descompensada: evaluación para trasplante']
    },
    {
      nombre: 'Hepatitis B con cirrosis', color: '#8c3a34',
      definicion: 'Hepatitis B crónica con cualquiera de estos datos: hígado nodular con esplenomegalia o várices, elastografía de 11 kPa o más, FIB-4 de 3,25 o más, o fibrosis F4 en la biopsia.',
      fisiopatologia: 'La cirrosis multiplica el riesgo de carcinoma hepatocelular. En la hepatitis B el tumor puede aparecer también sin cirrosis, porque el DNA viral se integra en el del hepatocito.',
      epidemiologia: 'La cirrosis y el carcinoma hepatocelular explican la mayor parte de las muertes por hepatitis B.',
      factores_riesgo: ['Edad mayor de 40 años y sexo masculino', 'DNA alto durante años', 'Coinfección con virus D, C o VIH', 'Alcohol, obesidad y diabetes'],
      clinica: 'Compensada: sin síntomas o con esplenomegalia. Descompensada: ascitis, hemorragia variceal, encefalopatía o síndrome hepatorrenal.',
      criterios_dx: 'HBsAg positivo con uno de los cuatro datos de cirrosis. Ni la ALT normal ni el DNA indetectable la descartan.',
      laboratorio: 'DNA del VHB, ALT, albúmina, bilirrubinas, INR, creatinina, plaquetas y alfafetoproteína. Calcular el Child-Pugh y el MELD.',
      imagen: 'Ultrasonido con alfafetoproteína cada 6 meses. Buscar datos de hipertensión portal.',
      dx_diferencial: 'Otra hepatopatía añadida: alcohol, hígado graso, hepatitis C o D.',
      tx_medico: 'Manejo de la cirrosis y de sus complicaciones (ver el tema de Cirrosis). Sin alcohol y con vacuna contra la hepatitis A.',
      tx_farmacologico: 'Tratar con cualquier nivel de DNA y de ALT. Compensada: entecavir 0,5 mg, tenofovir disoproxilo 300 mg o tenofovir alafenamida 25 mg al día, hasta perder el HBsAg. Descompensada: de forma indefinida, con entecavir a 1 mg al día si es el elegido, y con vigilancia de la acidosis láctica. El interferón pegilado está contraindicado en la descompensada.',
      tx_intervencionista: 'Tratamiento endoscópico de las várices según el tema de Cirrosis.',
      criterios_uci: 'Hemorragia variceal, encefalopatía grave, choque o acidosis láctica.',
      criterios_tips: 'No suspender el antiviral: el brote puede descompensar y causar la muerte. Al ingresar por cualquier motivo, asegurar que lo siga tomando.',
      criterios_trasplante: 'Toda cirrosis descompensada se envía a evaluación para trasplante, al mismo tiempo que se inicia el antiviral.',
      pronostico: 'La supresión del virus puede revertir la fibrosis y mejorar la función. El riesgo de carcinoma hepatocelular baja, pero no desaparece, ni al perder el HBsAg.',
      algoritmo: ['HBsAg con un dato de cirrosis', 'Iniciar entecavir o tenofovir, sin esperar un umbral de DNA', 'Clasificar: compensada o descompensada', 'Descompensada: evaluación para trasplante', 'Ultrasonido y alfafetoproteína cada 6 meses', 'No suspender el antiviral']
    },
    {
      nombre: 'Hepatitis C con cirrosis', color: '#8c3a34',
      definicion: 'RNA del VHC positivo con datos de cirrosis. Compensada es Child-Pugh A (5 o 6 puntos). Descompensada es Child-Pugh B o C (7 o más), o una descompensación previa.',
      fisiopatologia: 'En el hígado descompensado, los inhibidores de la proteasa del virus alcanzan concentraciones altas y pueden precipitar una falla hepática. Son los que terminan en «previr».',
      epidemiologia: 'Cerca de 30 % de las personas con hepatitis C crónica llega a la cirrosis si no se trata.',
      factores_riesgo: ['Muchos años de infección', 'Alcohol', 'Coinfección con hepatitis B o VIH', 'Obesidad y diabetes'],
      clinica: 'De la ausencia de síntomas a la ascitis, la hemorragia variceal y la encefalopatía. Buscar los datos de descompensación antes de elegir el esquema.',
      criterios_dx: 'RNA del VHC positivo y cirrosis: presunta con FIB-4 mayor de 3,25, elastografía mayor de 12,5 kPa o datos clínicos o de imagen. Después, el Child-Pugh: con ascitis, encefalopatía, bilirrubina mayor de 2 mg/dL, albúmina de 3,5 g/dL o menos, o INR de 1,7 o más, sospechar que es de 7 o más.',
      laboratorio: 'Bilirrubinas, albúmina, INR, plaquetas, creatinina, HBsAg, VIH y genotipo si se piensa en sofosbuvir/velpatasvir. En el genotipo 3, buscar la sustitución Y93H de resistencia antes de usarlo.',
      imagen: 'Ultrasonido en los 6 meses previos al tratamiento, para descartar un carcinoma hepatocelular y ascitis. Después, cada 6 meses.',
      dx_diferencial: 'Otra causa de cirrosis añadida: alcohol, hígado graso o hepatitis B.',
      tx_medico: 'Compensada: puede tratarse con el esquema simplificado. Descompensada: con hepatología, de preferencia en un centro de trasplante.',
      tx_farmacologico: '<strong>Compensada</strong>: glecaprevir/pibrentasvir por 8 semanas en cualquier genotipo, o sofosbuvir/velpatasvir por 12 semanas en los genotipos 1, 2, 4, 5 y 6 (y en el 3 si no hay Y93H). <strong>Descompensada</strong>: sofosbuvir/velpatasvir con ribavirina por 12 semanas, o sin ribavirina por 24. No usar glecaprevir, grazoprevir ni voxilaprevir. La ribavirina se da a 1 000 mg al día con menos de 75 kg y 1 200 con 75 kg o más; en Child-Pugh C se empieza con 600 mg.',
      tx_intervencionista: 'Tratamiento de las várices y de la ascitis según el tema de Cirrosis.',
      criterios_uci: 'Descompensación durante el tratamiento: ictericia nueva, ascitis, encefalopatía o INR en aumento. Suspender el antiviral y hablar con hepatología.',
      criterios_tips: 'Tampoco entran en el esquema simplificado con cirrosis: tasa de filtración menor de 30, tratamiento previo, HBsAg positivo, embarazo, carcinoma hepatocelular y trasplante de hígado.',
      criterios_trasplante: 'Child-Pugh B o C: decidir con el centro si se trata antes o después del trasplante.',
      pronostico: 'Curar el virus reduce la descompensación y la muerte, pero no borra la cirrosis: el ultrasonido cada 6 meses y la vigilancia de las várices continúan.',
      algoritmo: ['RNA positivo con FIB-4 mayor de 3,25 u otro dato de cirrosis', 'Calcular el Child-Pugh y preguntar por descompensaciones previas', 'Ultrasonido para descartar un carcinoma hepatocelular', 'Child-Pugh A: glecaprevir/pibrentasvir 8 semanas o sofosbuvir/velpatasvir 12', 'Child-Pugh B o C: hepatología, sin inhibidores de la proteasa', 'RNA 12 semanas después de terminar', 'Ultrasonido cada 6 meses, aunque esté curado']
    },
    {
      nombre: 'Falla hepática aguda', color: '#8c2e3a',
      definicion: 'Encefalopatía con INR de 1,5 o más en menos de 26 semanas, en una persona sin hepatopatía previa. Es una urgencia con mortalidad alta y el tratamiento definitivo puede ser el trasplante.',
      fisiopatologia: 'La necrosis masiva suprime la síntesis y la depuración. El amonio llega al cerebro, los astrocitos lo convierten en glutamina y se edematizan: de ahí la encefalopatía y la hipertensión intracraneal.',
      epidemiologia: 'Los virus A, B y E son causas principales donde son endémicos; el paracetamol lo es en Estados Unidos y Europa. La hepatitis C casi nunca la causa.',
      factores_riesgo: ['Hepatitis B con virus D', 'Hepatitis E en el embarazo', 'Hepatitis A en mayores de 40 años', 'Reactivación de la hepatitis B por inmunosupresión', 'Paracetamol en exceso'],
      clinica: 'Ictericia seguida de cambios de conducta, somnolencia o asterixis. Buscar sangrado, hipoglucemia, hipotensión e infección. El intervalo entre la ictericia y la encefalopatía orienta el pronóstico: menos de 7 días, más edema cerebral pero mejor recuperación.',
      criterios_dx: 'Tres datos juntos: encefalopatía de cualquier grado, INR de 1,5 o más, y menos de 26 semanas de evolución sin hepatopatía previa. Con INR alargado y sin encefalopatía hay una lesión hepática aguda grave: se vigila igual de cerca.',
      laboratorio: 'INR, glucosa, lactato, gasometría, amonio arterial, creatinina, sodio, fósforo, biometría y hemocultivos. Para la causa: IgM anti-VHA, HBsAg, IgM anti-HBc, anti-VHD, anti-VHE, RNA del VHC, concentración de paracetamol, autoanticuerpos y ceruloplasmina.',
      imagen: 'Ultrasonido con Doppler de los vasos hepáticos. Tomografía de cráneo si el deterioro neurológico hace sospechar un sangrado.',
      dx_diferencial: 'Cirrosis descompensada, sepsis con disfunción hepática, hepatitis isquémica, síndrome de Budd-Chiari, enfermedad de Wilson, hígado graso agudo del embarazo y HELLP.',
      tx_medico: 'Terapia intensiva. Glucosa vigilada con frecuencia, cristaloides balanceados, cabecera elevada y pocos estímulos. Sodio de 145 a 155 mEq/L. Intubar si la encefalopatía pasa del grado 2. La lactulosa y la rifaximina no han mostrado beneficio aquí. No corregir el INR con plasma si no hay sangrado o un procedimiento: el sangrado es poco frecuente y el INR sirve para seguir la evolución.',
      tx_farmacologico: 'N-acetilcisteína IV: 150 mg/kg en 1 hora, 12,5 mg/kg/h por 4 horas y 6,25 mg/kg/h por 67 horas. Es de elección por paracetamol, y en las demás causas mejora la sobrevida sin trasplante si la encefalopatía es de grado 1 o 2. Si es por hepatitis B: entecavir o tenofovir, sin esperar el DNA.',
      tx_intervencionista: 'Terapia de reemplazo renal continua, que además depura amonio; se valora pronto si hay hiperamonemia o lesión renal.',
      criterios_uci: 'Todos los casos.',
      criterios_tips: 'Hipertensión intracraneal: solución salina hipertónica o manitol. Embarazo con hígado graso agudo o HELLP: interrupción del embarazo.',
      criterios_trasplante: 'Llamar al centro de trasplante al hacer el diagnóstico. Los criterios del King’s College son muy específicos y poco sensibles (cerca de 58 %): no cumplirlos no descarta que lo necesite.',
      pronostico: 'Se recupera sin trasplante alrededor de 75 % de los casos por paracetamol y 40 % de los debidos a otras causas.',
      algoritmo: ['Encefalopatía con INR de 1,5 o más: terapia intensiva', 'Llamar al centro de trasplante', 'N-acetilcisteína IV mientras se busca la causa', 'HBsAg positivo: entecavir o tenofovir', 'Vigilar glucosa, sodio, lactato y estado neurológico', 'Grado mayor de 2: intubar y tratar el edema cerebral', 'Usar los criterios pronósticos varias veces, no una sola']
    },
    {
      nombre: 'Reactivación de la hepatitis B', color: '#a8562a',
      definicion: 'Aumento brusco de la replicación del virus B en una persona con hepatitis B crónica o pasada, casi siempre por inmunosupresión. Se previene con tres pruebas de sangre.',
      fisiopatologia: 'El virus queda en el hepatocito aun después de «curarse». Al quitar el freno inmunitario, se replica; al recuperarse la inmunidad, ataca los hepatocitos infectados y aparece el brote.',
      epidemiologia: 'Con quimioterapia, 41 a 53 % de las personas con HBsAg positivo y 8 a 18 % de las que solo tienen anti-HBc.',
      factores_riesgo: ['HBsAg positivo', 'Anticuerpos anti-CD20, como el rituximab', 'Trasplante de células madre', 'Quimioterapia, corticoides e inhibidores del TNF', 'Antivirales de acción directa contra la hepatitis C'],
      clinica: 'Primero sube el DNA sin síntomas. Semanas después sube la ALT, y puede haber ictericia y falla hepática. Puede ocurrir meses después de terminar la inmunosupresión.',
      criterios_dx: 'Con HBsAg positivo: DNA que sube 2 logaritmos o más, 1 000 UI/mL o más si antes era indetectable, o 10 000 UI/mL o más si no hay valor previo. Con HBsAg negativo y anti-HBc positivo: DNA detectable o reaparición del HBsAg. El brote hepático es una ALT de 3 veces o más la basal y mayor de 100 U/L.',
      laboratorio: 'Antes de cualquier inmunosupresión: HBsAg y anti-HBc total en todos. Si alguno es positivo, DNA del VHB. En quien solo se vigila: ALT, DNA y HBsAg cada 1 a 3 meses.',
      imagen: 'Valorar la fibrosis antes de la inmunosupresión.',
      dx_diferencial: 'Toxicidad por la quimioterapia, hepatitis por inhibidores de puntos de control, otra hepatitis viral, infiltración tumoral e isquemia.',
      tx_medico: 'Prevenir es más eficaz que tratar. No retrasar la quimioterapia: el antiviral se inicia antes o al mismo tiempo.',
      tx_farmacologico: '<strong>Profilaxis</strong> con entecavir, tenofovir disoproxilo o tenofovir alafenamida si el HBsAg es positivo, y también con HBsAg negativo y anti-HBc positivo si va a recibir un anti-CD20 o un trasplante de células madre. Se mantiene al menos 6 meses después de terminar, y al menos 12 si fue con anti-CD20. <strong>Reactivación establecida</strong>: uno de esos antivirales, de inmediato.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Brote con INR alargado o encefalopatía.',
      criterios_tips: 'Hepatitis C que va a tratarse: HBsAg antes de iniciar. Si es positivo, profilaxis hasta 12 semanas después o DNA cada mes, y antiviral si sube más de 10 veces o pasa de 1 000 UI/mL.',
      criterios_trasplante: 'Al terminar la profilaxis, vigilar hasta 12 meses: el brote puede llegar entonces.',
      pronostico: 'Puede causar falla hepática y muerte, y obliga a interrumpir el tratamiento oncológico.',
      algoritmo: ['Antes de inmunosuprimir: HBsAg y anti-HBc total', 'Los dos negativos: valorar la vacuna', 'HBsAg positivo: profilaxis', 'Solo anti-HBc: profilaxis si es anti-CD20 o trasplante de células madre; si no, vigilar cada 1 a 3 meses', 'Continuar 6 meses después, o 12 con anti-CD20', 'Seguir vigilando después de suspenderla']
    },
    {
      nombre: 'Hepatitis B y C en el embarazo', color: '#7a4a6b',
      definicion: 'La hepatitis B se transmite sobre todo en el parto y casi siempre puede prevenirse. En la hepatitis C no hay una medida que prevenga la transmisión durante el embarazo: conviene tratar antes.',
      fisiopatologia: 'El riesgo de transmisión de la hepatitis B depende del DNA materno. Con más de 200 000 UI/mL, la vacuna y la inmunoglobulina no bastan: falla en 8 a 10 % de los recién nacidos.',
      epidemiologia: 'Hasta 90 % de los recién nacidos infectados por una madre HBeAg positiva desarrolla la forma crónica.',
      factores_riesgo: ['DNA del VHB mayor de 200 000 UI/mL', 'HBeAg positivo', 'Amniocentesis con DNA mayor de 2 000 000 UI/mL', 'Coinfección con VIH, en la hepatitis C'],
      clinica: 'La mayoría no tiene síntomas. Puede haber un brote en los meses posteriores al parto.',
      criterios_dx: 'HBsAg y anti-VHC con RNA reflejo en cada embarazo, aunque haya pruebas previas. HBsAg positivo: DNA del VHB y ALT.',
      laboratorio: 'DNA del VHB antes de la semana 28, HBeAg, ALT y función hepática. Si se suspende el antiviral tras el parto, ALT y DNA cada 1 a 3 meses hasta los 6 meses.',
      imagen: 'Ultrasonido hepático si hay cirrosis o riesgo de carcinoma hepatocelular.',
      dx_diferencial: 'Otras causas de ALT elevada en el embarazo: hiperémesis, colestasis, preeclampsia, HELLP, hígado graso agudo y hepatitis E.',
      tx_medico: 'Recién nacido de madre con HBsAg: vacuna e inmunoglobulina en las primeras 12 horas, completar el esquema, y HBsAg y anti-HBs a los 9 a 12 meses. La lactancia se permite, también con tenofovir.',
      tx_farmacologico: 'Hepatitis B con DNA mayor de 200 000 UI/mL: tenofovir disoproxilo o alafenamida desde la semana 28 (desde la 16 si no se dispone de inmunoglobulina). Puede suspenderse en el parto si no hay otra indicación. Quien toma entecavir cambia a tenofovir. Hepatitis C: los antivirales no se recomiendan de rutina en el embarazo; la ribavirina está contraindicada y exige anticoncepción hasta 6 meses después.',
      tx_intervencionista: 'No aplica',
      criterios_uci: 'Ictericia con INR alargado o encefalopatía: descartar hígado graso agudo, HELLP y hepatitis E.',
      criterios_tips: 'Amniocentesis: con DNA mayor de 2 000 000 UI/mL, comentar el riesgo de transmisión antes de hacerla.',
      criterios_trasplante: 'Reiniciar el antiviral si el brote posparto llega a una ALT de 5 veces el límite o más.',
      pronostico: 'Con tamizaje, vacuna, inmunoglobulina y tenofovir en la madre con DNA alto, la transmisión de la hepatitis B es muy baja.',
      algoritmo: ['HBsAg y anti-VHC en cada embarazo', 'HBsAg positivo: DNA, HBeAg y ALT', 'DNA mayor de 200 000 UI/mL: tenofovir desde la semana 28', 'Al nacer: vacuna e inmunoglobulina en 12 horas', 'Vigilar a la madre 6 meses después del parto', 'Hepatitis C: planear el tratamiento para después del embarazo']
    }
  ],
  seguimiento_intrahospitalario: {
    intro: 'La mayoría de las hepatitis agudas se vigila en casa, con control de la bilirrubina y del INR. Las crónicas necesitan un plan escrito: qué se mide, cada cuándo y si toca vigilar el carcinoma hepatocelular.',
    parametros: [
      'Hepatitis aguda: estado mental, tolerancia a la vía oral, INR y bilirrubinas hasta que mejoren',
      'Hepatitis B aguda: HBsAg y anti-HBs a los 6 meses',
      'Hepatitis B crónica sin tratamiento: ALT y DNA cada 3 a 6 meses el primer año; después, cada 6 a 12 en la fase inactiva y cada 6 en las demás',
      'Hepatitis B con antiviral: DNA, ALT, función renal y apego',
      'Hepatitis C: RNA 12 semanas después de terminar',
      'Ultrasonido y alfafetoproteína cada 6 meses: cirrosis por cualquier virus, hepatitis D, y los grupos de riesgo con hepatitis B',
      'Hepatitis B sin cirrosis que también se vigila: hombre mayor de 40 años o mujer mayor de 50 de zona endémica, antes si nació en África, familiar con carcinoma hepatocelular, o PAGE-B de 10 o más; con VIH, hombre desde los 18 y mujer desde los 40'
    ],
    criterios_uci_general: 'Encefalopatía con INR de 1,5 o más, hipoglucemia, hemorragia variceal, choque o lesión renal progresiva.',
    criterios_tips_general: 'Suspender el antiviral de la hepatitis B antes de perder el HBsAg solo se plantea sin cirrosis, sin VIH ni virus D, con anti-HBe por 1 año, DNA indetectable por 2 años y HBsAg menor de 100 UI/mL. Se reinicia de inmediato con DNA de 10 000 UI/mL o más, ALT de 5 veces el límite, bilirrubina mayor de 2,5 mg/dL o descompensación.',
    criterios_trasplante_general: 'Falla hepática aguda y cirrosis descompensada por cualquiera de los virus.',
    prevencion: '<strong>Tamizaje</strong>: panel triple de hepatitis B y anti-VHC al menos una vez en todo adulto desde los 18 años, y en cada embarazo. Cada año, anti-VHC o RNA en quien se inyecta drogas y en hombres que tienen sexo con hombres con VIH o en profilaxis preexposición. <strong>Vacunas</strong>: hepatitis B en todos los adultos de 19 a 59 años, y desde los 60 si hay riesgo; hepatitis A en viajeros, hepatopatía crónica, VIH, hombres que tienen sexo con hombres y uso de drogas. <strong>Exposición a hepatitis A</strong>: vacuna en las primeras 2 semanas. <strong>Hepatitis C</strong>: no hay vacuna; se previene con material estéril y tratando a quien está infectado.'
  }
};

export const compCites = {
  'Hepatitis viral aguda: los primeros pasos': { definicion: [11], epidemiologia: [6, 11], clinica: [5, 11], criterios_dx: [3, 5, 6, 11], laboratorio: [5, 10], tx_medico: [2, 11], tx_farmacologico: [2, 3, 5, 6], criterios_uci: [2, 10], criterios_tips: [6], pronostico: [11] },
  'Hepatitis A': { definicion: [4, 5], fisiopatologia: [4, 5], epidemiologia: [4], factores_riesgo: [4], clinica: [5], criterios_dx: [4, 5], laboratorio: [5], tx_medico: [4, 5], tx_farmacologico: [4], criterios_uci: [4, 5], criterios_tips: [4, 5], pronostico: [4, 5] },
  'Hepatitis E': { definicion: [6], fisiopatologia: [6], epidemiologia: [6], factores_riesgo: [6], clinica: [6], criterios_dx: [6], laboratorio: [6], tx_medico: [6], tx_farmacologico: [6], criterios_tips: [6], pronostico: [6] },
  'Hepatitis B aguda': { definicion: [3], epidemiologia: [3, 8], factores_riesgo: [8], criterios_dx: [3, 8], laboratorio: [3], tx_farmacologico: [3], criterios_uci: [3], criterios_tips: [7, 10], pronostico: [3] },
  'Hepatitis C aguda': { definicion: [2], fisiopatologia: [2], epidemiologia: [2], factores_riesgo: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], criterios_uci: [2], criterios_tips: [2], pronostico: [2] },
  'Hepatitis B crónica: fase y tratamiento': { definicion: [1, 3], epidemiologia: [1], factores_riesgo: [1, 8], criterios_dx: [1, 3], laboratorio: [1, 3], imagen: [1], tx_medico: [1, 3], tx_farmacologico: [1, 3], criterios_tips: [1, 3], criterios_trasplante: [1], pronostico: [1], algoritmo: [1] },
  'Hepatitis C crónica sin cirrosis': { definicion: [2], fisiopatologia: [2], epidemiologia: [11], factores_riesgo: [2], clinica: [2], criterios_dx: [2], laboratorio: [2], tx_medico: [2], tx_farmacologico: [2], criterios_uci: [2], criterios_tips: [2], criterios_trasplante: [2], pronostico: [2], algoritmo: [2] },
  'Hepatitis D': { definicion: [7], fisiopatologia: [7], epidemiologia: [11], factores_riesgo: [3, 7], clinica: [7], criterios_dx: [3, 7], laboratorio: [3, 7], imagen: [1], tx_farmacologico: [3, 7, 9], criterios_tips: [3, 9], criterios_trasplante: [7], pronostico: [7] },
  'Hepatitis B con cirrosis': { definicion: [1], criterios_dx: [1], laboratorio: [1], imagen: [1], tx_farmacologico: [1, 3], criterios_tips: [1, 3], criterios_trasplante: [1], pronostico: [1] },
  'Hepatitis C con cirrosis': { definicion: [2], fisiopatologia: [2], epidemiologia: [11], criterios_dx: [2], laboratorio: [2], imagen: [2], tx_medico: [2], tx_farmacologico: [2], criterios_tips: [2], criterios_trasplante: [2], pronostico: [2], algoritmo: [2] },
  'Falla hepática aguda': { definicion: [10], fisiopatologia: [10], epidemiologia: [10], factores_riesgo: [6, 10], clinica: [10], criterios_dx: [10], laboratorio: [10], imagen: [10], tx_medico: [10], tx_farmacologico: [3, 10], tx_intervencionista: [10], criterios_tips: [10], criterios_trasplante: [10], pronostico: [10] },
  'Reactivación de la hepatitis B': { definicion: [3], epidemiologia: [3], factores_riesgo: [2, 3], criterios_dx: [3], laboratorio: [3], tx_farmacologico: [3], criterios_tips: [2], criterios_trasplante: [3], algoritmo: [3] },
  'Hepatitis B y C en el embarazo': { definicion: [1, 2], fisiopatologia: [1], epidemiologia: [3], factores_riesgo: [1, 2], clinica: [3], criterios_dx: [1, 2], laboratorio: [1], tx_medico: [1, 3], tx_farmacologico: [1, 2], criterios_tips: [1], criterios_trasplante: [1], algoritmo: [1, 2] }
};

export const estigmasTitulo = 'Hallazgos que orientan el diagnóstico';
export const estigmas = [
  { s: 'Confusión o asterixis con ictericia', p: 'Falla hepática aguda', desc: 'INR y glucosa ya, y llamada a un centro de trasplante.' },
  { s: 'ALT que baja con INR que sube', p: 'Necrosis masiva', desc: 'No es mejoría. Ingresar y vigilar el estado mental.' },
  { s: 'Púrpura palpable, artralgias y neuropatía', p: 'Crioglobulinemia por hepatitis C', desc: 'Anti-VHC con RNA, examen de orina y complemento.' },
  { s: 'ALT con dos picos, o hepatitis B que empeora', p: 'Hepatitis D', desc: 'Anti-VHD y, si es positivo, RNA del VHD.' },
  { s: 'Embarazo, ictericia e INR alargado', p: 'Hepatitis E, HELLP o hígado graso agudo', desc: 'Ingreso con obstetricia: la hepatitis E del tercer trimestre mata a 15 a 25 %.' },
  { s: 'Trasplantado con ALT alta sin explicación', p: 'Hepatitis E crónica', desc: 'Pedir RNA del VHE: los anticuerpos pueden faltar.' },
  { s: 'Ictericia tras rituximab o quimioterapia', p: 'Reactivación de la hepatitis B', desc: 'HBsAg y DNA del VHB, y antiviral sin esperar.' }
];

export const escalaRefs = {
  'Los cinco virus': [2, 3, 4, 6, 7, 8, 11],
  'Serología de la hepatitis B (calculadora disponible)': [3, 8],
  'Fase de la hepatitis B crónica (calculadora disponible)': [1],
  'Hepatitis C: qué esquema le toca (calculadora disponible)': [2],
  'Hepatitis B e inmunosupresión (calculadora disponible)': [3],
  'Exposición a hepatitis A (calculadora disponible)': [4]
};
export const escalaCalc = {
  'Serología de la hepatitis B (calculadora disponible)': 'serologiaHepatitisB',
  'Fase de la hepatitis B crónica (calculadora disponible)': 'faseHepatitisB',
  'Hepatitis C: qué esquema le toca (calculadora disponible)': 'esquemaHepatitisC',
  'Hepatitis B e inmunosupresión (calculadora disponible)': 'profilaxisHepatitisB',
  'Exposición a hepatitis A (calculadora disponible)': 'exposicionHepatitisA'
};

export const compGroups = [
  { title: 'Hepatitis aguda', items: ['Hepatitis viral aguda: los primeros pasos', 'Hepatitis A', 'Hepatitis E', 'Hepatitis B aguda', 'Hepatitis C aguda'] },
  { title: 'Hepatitis crónica', items: ['Hepatitis B crónica: fase y tratamiento', 'Hepatitis C crónica sin cirrosis', 'Hepatitis D'] },
  { title: 'Complicaciones', items: ['Hepatitis B con cirrosis', 'Hepatitis C con cirrosis', 'Falla hepática aguda', 'Reactivación de la hepatitis B'] },
  { title: 'Embarazo', items: ['Hepatitis B y C en el embarazo'] }
];

export const complicacionesIntro = 'Trece fichas en cuatro grupos. La hepatitis aguda: cómo empezar, y los virus A, E, B y C. La crónica: B, C y D. Las complicaciones: la cirrosis por B y por C, la falla hepática aguda y la reactivación de la hepatitis B. Y el embarazo.';

export const modalLabels = {
  itemName: 'Ficha',
  criterios_uci: 'Cuándo es grave',
  criterios_tips: 'Situaciones especiales',
  criterios_trasplante: 'Trasplante o cambio de estrategia',
  monitorizacionTitulo: 'El seguimiento',
  prevencion: 'Prevención'
};

export const diagnosticoIntro = 'Con una ALT muy alta, primero el INR y el estado mental: dicen si hay falla hepática. Después, el virus: IgM anti-VHA, HBsAg con IgM anti-HBc, y anti-VHC con RNA. En la persona sin síntomas, el panel triple de hepatitis B y el anti-VHC con RNA reflejo encuentran la forma crónica, y el FIB-4 orienta si ya hay cirrosis.';

export const categories = [
  { id: 'definicion', label: 'Definición' },
  { id: 'diagnostico', label: 'Diagnóstico' },
  { id: 'clasificacion', label: 'Clasificación y escalas' },
  { id: 'complicaciones', label: 'Fichas' },
  { id: 'seguimiento', label: 'Seguimiento y prevención' },
  { id: 'autoevaluacion', label: 'Autoevaluación' },
  { id: 'bibliografia', label: 'Bibliografía' }
];

export const arbol = {
  root: { title: 'Hepatitis virales', color: '#8a6420', target: 'definicion' },
  branches: [
    { title: 'Aguda', sub: 'INR y estado mental', color: '#8a5a1a', target: 'complicaciones', leaves: [
      { title: 'A y E', sub: 'Fecal-oral: soporte', color: '#3f6b52', target: 'complicaciones' },
      { title: 'B aguda', sub: 'Antiviral si es grave', color: '#9a3b2f', target: 'complicaciones' },
      { title: 'C aguda', sub: 'Tratar sin esperar', color: '#3d5a73', target: 'complicaciones' }
    ] },
    { title: 'Crónica', sub: 'Más de 6 meses', color: '#3d5a73', target: 'clasificacion', leaves: [
      { title: 'B', sub: 'La fase decide', color: '#9a3b2f', target: 'clasificacion' },
      { title: 'C', sub: 'Se cura en 8 a 12 semanas', color: '#3d5a73', target: 'complicaciones' },
      { title: 'D', sub: 'Solo con HBsAg', color: '#6b2e4a', target: 'complicaciones' }
    ] },
    { title: 'Complicaciones', sub: 'Las que cambian el plan', color: '#8c3a34', target: 'complicaciones', leaves: [
      { title: 'Falla hepática', sub: 'Encefalopatía e INR ≥1,5', color: '#8c2e3a', target: 'complicaciones' },
      { title: 'Cirrosis', sub: 'Ultrasonido cada 6 meses', color: '#8c3a34', target: 'complicaciones' },
      { title: 'Reactivación', sub: 'HBsAg y anti-HBc antes', color: '#a8562a', target: 'complicaciones' }
    ] }
  ]
};

export const diagCites = { clinica: [2, 5, 11], laboratorio: [1, 2, 3, 4, 6, 7, 10], no_invasivos: [1, 2], imagen: [2, 10, 11] };
export const clasificacionCite = [1, 2, 3, 11];
export const seguimientoCite = [1, 2, 3, 4];
export const figurasDefinicion = [];
export const figurasClasificacion = ['serologia-hepatitis-b'];

// Figura 1: tabla 4 de la AASLD 2018 [3]. En tarjetas y no en tabla: a 390 px las cinco columnas partían las palabras.
const filaSero = (nombre, a, b, c, haz, color) => {
  const s = (rotulo, x) => `<span style="white-space:nowrap;margin-right:14px;">${rotulo} <strong style="font-size:17px;color:${x === '+' ? 'var(--accent-fg)' : 'var(--ink-dim)'};">${x === '+' ? '+' : '−'}</strong></span>`;
  return `<div style="border:1px solid var(--line);border-left:5px solid ${color};border-radius:7px;background:var(--panel);padding:10px 14px;margin:0 0 8px;">
    <div style="font-weight:700;color:var(--ink);">${nombre}</div>
    <div style="color:var(--ink);margin:2px 0;">${s('HBsAg', a)}${s('Anti-HBc', b)}${s('Anti-HBs', c)}</div>
    <div style="color:var(--ink-dim);">${haz}</div></div>`;
};

// Figura 2: figuras 2 y 3 de la guía AASLD/IDSA 2025 [1]. Cada panel es un HBeAg; la columna, la ALT; la fila, el DNA.
const celda = (x, y, w, h, t1, t2, color) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="${x}" y="${y}" width="5" height="${h}" rx="2" fill="${color}"/>
  <text x="${x + 14}" y="${y + h / 2 - 4}" font-size="14.5" font-weight="700" fill="var(--ink)">${t1}</text>
  <text x="${x + 14}" y="${y + h / 2 + 15}" font-size="13" fill="var(--ink-dim)">${t2}</text>`;
const TRATAR = '#8c3a34', VALORAR = '#8a5a1a', VIGILAR = '#3f6b52';

export const figuras = {
  'serologia-hepatitis-b': {
    titulo: 'Cómo leer el panel triple de la hepatitis B',
    fuente: 'Terrault et al. AASLD 2018, tabla 4. La vacuna solo produce anti-HBs: el anti-HBc indica siempre contacto con el virus, o un falso positivo.',
    html: `<div>
        ${filaSero('Infección actual', '+', '+', '-', 'IgM anti-HBc si el cuadro es agudo. Por 6 meses o más es crónica: definir la fase.', '#8c3a34')}
        ${filaSero('Infección resuelta', '-', '+', '+', 'Sin tratamiento. Avisar si va a recibir inmunosupresión.', '#8a5a1a')}
        ${filaSero('Anti-HBc aislado', '-', '+', '-', 'Infección pasada, falso positivo o ventana. Si hay hepatitis aguda, IgM anti-HBc.', '#8a5a1a')}
        ${filaSero('Inmune por vacuna', '-', '-', '+', 'No necesita nada más.', '#3f6b52')}
        ${filaSero('Susceptible', '-', '-', '-', 'Vacunar.', '#3d5a73')}
      </div>`
  },
  'fases-hepatitis-b': {
    titulo: 'Hepatitis B crónica sin cirrosis: a quién se trata',
    fuente: 'Ghany et al. AASLD/IDSA 2025, figuras 2 y 3 (dibujo propio). ALT: límite de 35 U/L en varones y 25 U/L en mujeres. Con cirrosis se trata con cualquier DNA y ALT.',
    html: `<svg viewBox="0 0 480 560" role="img" aria-labelledby="fhb-title fhb-desc">
      <title id="fhb-title">A quién se trata en la hepatitis B crónica sin cirrosis</title>
      <desc id="fhb-desc">Con HBeAg positivo se trata si el DNA es mayor de 20 000 y la ALT mayor de 2 veces el límite; en lo demás se vigila, y se valora tratar desde los 40 años o con fibrosis F2. Con DNA de 20 000 o menos, muy raro, se decide igual. Con HBeAg negativo se trata si el DNA es mayor de 2 000 y la ALT mayor de 2 veces el límite; con DNA mayor de 2 000 y ALT menor, la decisión es compartida; con DNA menor de 2 000 se vigila, y si la ALT es alta se busca otra causa.</desc>
      <text x="6" y="22" font-size="16" font-weight="700" fill="var(--accent-fg)">HBeAg positivo</text>
      <text x="6" y="43" font-size="13" fill="var(--ink-dim)">DNA (UI/mL) y ALT. Con 20 000 o menos, muy raro, se decide igual.</text>
      ${celda(6, 54, 468, 52, 'Más de 20 000, con ALT más de 2 veces el límite', 'Inmunoactiva: tratar', TRATAR)}
      ${celda(6, 114, 468, 52, '10 000 000 o más, con ALT normal', 'Inmunotolerante: vigilar; tratar desde los 40 años o con F2', VALORAR)}
      ${celda(6, 174, 468, 52, 'Otra combinación, con ALT de hasta 2 veces el límite', 'Indeterminada: vigilar; valorar desde los 40 años o con F2', VALORAR)}
      <line x1="6" y1="248" x2="474" y2="248" stroke="var(--line)"/>
      <text x="6" y="276" font-size="16" font-weight="700" fill="var(--accent-fg)">HBeAg negativo</text>
      <text x="6" y="297" font-size="13" fill="var(--ink-dim)">DNA del VHB (UI/mL) y ALT</text>
      ${celda(6, 308, 468, 52, 'Más de 2 000, con ALT más de 2 veces el límite', 'Inmunoactiva: tratar', TRATAR)}
      ${celda(6, 368, 468, 52, 'Más de 2 000, con ALT de hasta 2 veces el límite', 'Indeterminada: decisión compartida', VALORAR)}
      ${celda(6, 428, 468, 52, 'Menos de 2 000, con ALT alta', 'Indeterminada: buscar otra causa y vigilar', VIGILAR)}
      ${celda(6, 488, 468, 52, 'Menos de 2 000, con ALT normal', 'Inactiva: vigilar', VIGILAR)}
    </svg>`
  }
};
